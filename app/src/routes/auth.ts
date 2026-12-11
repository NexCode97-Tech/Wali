import { Router, Request, Response } from 'express'
import type { User } from '@prisma/client'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import rateLimit from 'express-rate-limit'
import { z } from 'zod'
import { prisma } from '../config/prisma'
import { asyncHandler } from '../middleware/errorHandler'
import { authenticate, COOKIE_SESION, firmar, secreto, usuarioDeToken, type JwtPayload } from '../middleware/auth'
import { ApiResponse } from '../utils/response'
import { desconectar, estadoConexion } from '../services/crm/googleCalendario'
import { ConflictError, ForbiddenError, NotFoundError, UnauthorizedError, ValidationError } from '../utils/errors'
import { auditLog } from '../utils/auditLogger'
import { logger, logSecurityEvent } from '../utils/logger'
import { enEspacio, espacioDeUsuario } from '../services/crm/espacio'
import { usuariosCrm } from '../services/crm/usuarios'
import { emitirCrm } from '../services/crm/tiempoReal'
import { BASE } from '../utils/base'
import { esOperador, operadorDeSesion, sesionReciente, paseValido, darPase, quitarPase } from '../services/crm/panelAcceso'
import { resumenPanel } from '../services/crm/superadminFinanzas'
import { esUrlDeWali } from '../services/almacen'

/**
 * La cuenta de cada persona: entrar, salir, el token del API y su perfil.
 *
 * La sesión es una cookie httpOnly con un JWT de 30 días. La pantalla nunca la lee: pide con ella un token corto
 * (GET /auth/token, 1 hora) y llama al API con `Authorization: Bearer`. Así un script de la página no puede
 * robarse la sesión larga y el API no depende de cookies (los webhooks y el tiempo real tampoco las usan).
 */
const router = Router()

const DIAS_SESION = 30
/** La cookie solo viaja a las direcciones del CRM: si vive en /crm de otro sitio, el resto del sitio no la recibe. */
export const RUTA_COOKIE = BASE || '/'
const cookieOpts = () => ({
  httpOnly: true,
  sameSite: 'lax' as const,
  secure: process.env.NODE_ENV === 'production',
  path: RUTA_COOKIE,
  maxAge: DIAS_SESION * 864e5,
})

/** Contraseñas: 10 caracteres o más. Sin reglas de símbolos: la longitud es lo que protege. */
export const claveValida = z.string().min(10, 'La contraseña debe tener 10 caracteres o más').max(200)
export const cifrarClave = (clave: string) => bcrypt.hash(clave, 12)

const limiteEntrar = rateLimit({
  windowMs: 15 * 60_000, max: 20, standardHeaders: true, legacyHeaders: false,
  message: { success: false, error: 'Demasiados intentos. Espera unos minutos y vuelve a intentar.' },
})

// ─── Entrar y salir ──────────────────────────────────────────────────────────

router.post('/login', limiteEntrar, asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = z.object({ email: z.string().trim().toLowerCase().email().max(200), password: z.string().min(1).max(200) }).parse(req.body)
  const user = await prisma.user.findFirst({ where: { email: { equals: email, mode: 'insensitive' } } })
  // El mismo mensaje para «no existe» y «clave errada»: no se le dice a nadie qué correos tienen cuenta.
  const ok = !!user && await bcrypt.compare(password, user.passwordHash)
  if (!user || !ok) {
    logSecurityEvent('LOGIN_FALLIDO', { email, ip: req.ip })
    throw new UnauthorizedError('El correo o la contraseña no coinciden')
  }
  await abrirSesion(req, res, user)
  // La cuenta de operador elige después entre el CRM y el panel (panelAcceso.ts).
  return ApiResponse.success(res, { ok: true, elegir: esOperador(user) })
}))

/** Abre la sesión de una cuenta (contraseña, Google, registro o contraseña nueva): revisa que pueda entrar y deja la cookie. */
export async function abrirSesion(req: Request, res: Response, user: User) {
  if (user.suspendido) throw new ForbiddenError('Esta cuenta está suspendida. Habla con el administrador.')
  if (!(await espacioDeUsuario(user.id))) throw new ForbiddenError('Tu cuenta no pertenece a ningún espacio de trabajo. Habla con el administrador.')
  await prisma.user.update({ where: { id: user.id }, data: { ultimoIngreso: new Date() } })
  // Primer ingreso de alguien invitado (14-oct): aceptó la invitación, y los administradores se enteran.
  if (!user.ultimoIngreso) void import('../services/crm/invitaciones').then(m => m.avisarQueEntro(user.id)).catch(e => logger.warn({ evento: 'AVISO_INGRESO_FALLO', userId: user.id, err: (e as Error).message }))
  res.cookie(COOKIE_SESION, firmar({ sub: user.id, email: user.email, role: user.role }, `${DIAS_SESION}d`), cookieOpts())
  req.userId = user.id; req.userRole = user.role
  auditLog(req, 'LOGIN', 'sesion', user.id)
}

router.post('/logout', (_req: Request, res: Response) => {
  res.clearCookie(COOKIE_SESION, { path: RUTA_COOKIE })
  quitarPase(res)
  return ApiResponse.success(res, { ok: true })
})

/* ── CRM o panel (maqueta B aprobada el 31-oct): cuentas de operador, al iniciar sesión o al abrir /entrar con sesión ── */
const limitePanel = rateLimit({ windowMs: 15 * 60_000, max: 30, standardHeaders: true, legacyHeaders: false })
// Lo que se ve en cada lado de la pantalla dividida: un vistazo real del CRM de la persona y del panel.
router.get('/elegir', limitePanel, asyncHandler(async (req: Request, res: Response) => {
  res.setHeader('Cache-Control', 'no-store') // la tarjeta del panel debe reflejar el pase de ahora, no una copia vieja
  const u = await operadorDeSesion(req)
  if (!u) return res.status(404).json({ success: false, error: 'Ruta no encontrada' })
  const espacioId = await espacioDeUsuario(u.id)
  // Las cifras del panel solo con la contraseña reciente o el pase vigente: una sesión vieja ve únicamente su CRM.
  const abierto = sesionReciente(req) || paseValido(req, u.id)
  const [espacio, abiertas, recientes, empresas, soporte, cupones, r] = await Promise.all([
    espacioId ? prisma.crmEspacio.findUnique({ where: { id: espacioId }, select: { nombre: true } }) : null,
    espacioId ? prisma.crmConversacion.count({ where: { espacioId, estado: 'abiertas' } }) : 0,
    espacioId ? prisma.crmConversacion.findMany({ where: { espacioId, estado: 'abiertas', asignadoId: u.id }, orderBy: { ultimoMensajeAt: { sort: 'desc', nulls: 'last' } }, take: 3, select: { id: true, noLeidos: true, contacto: { select: { nombre: true, telefono: true } } } }) : [],
    abierto ? prisma.crmEspacio.count({ where: { cuentaId: null } }) : 0,
    abierto ? prisma.crmSolicitud.count({ where: { estado: { not: 'resuelta' } } }) : 0,
    abierto ? prisma.crmCupon.count({ where: { estado: 'activo' } }) : 0,
    abierto ? resumenPanel('12m') : null,
  ])
  return ApiResponse.success(res, {
    nombre: (u.nombre ?? u.email).split(' ')[0],
    crm: { espacio: espacio?.nombre ?? '', abiertas, recientes: recientes.map(c => ({ id: c.id, nombre: c.contacto.nombre?.trim() || c.contacto.telefono || 'Cliente', sinLeer: c.noLeidos })) },
    panel: r ? { mrr: r.mrr, mrrMesPasado: r.mrrMesPasado, mesPasadoT: r.mesPasadoT, serie: r.serie.map(p => p.mrr), empresas, soporte, cupones } : null,
  })
}))
router.post('/panel', limitePanel, asyncHandler(async (req: Request, res: Response) => {
  const u = await operadorDeSesion(req)
  if (!u) return res.status(404).json({ success: false, error: 'Ruta no encontrada' })
  // Con el pase vigente sigue derecho (sin alargarlo); sin pase y con la sesión vieja, primero la contraseña.
  if (paseValido(req, u.id)) return ApiResponse.success(res, { url: `${BASE}/admin` })
  if (!sesionReciente(req)) return ApiResponse.success(res, { url: `${BASE}/entrar?ir=panel` })
  darPase(res, u.id)
  auditLog(req, 'LOGIN', 'panel', u.id)
  return ApiResponse.success(res, { url: `${BASE}/admin` })
}))

/** El nombre de pila para la intro de bienvenida. */
router.get('/saludo', asyncHandler(async (req: Request, res: Response) => {
  const u = await sesionDePagina(req)
  if (!u) throw new UnauthorizedError('Inicia sesión')
  res.setHeader('Cache-Control', 'no-store')
  return ApiResponse.success(res, { nombre: (u.nombre ?? '').trim().split(/\s+/)[0] || '' })
}))

/** El token corto del API, a cambio de la cookie de la sesión. */
router.get('/token', asyncHandler(async (req: Request, res: Response) => {
  const cookie = (req.cookies as Record<string, string> | undefined)?.[COOKIE_SESION]
  if (!cookie) throw new UnauthorizedError('Inicia sesión')
  let user
  try { user = await usuarioDeToken(cookie) } catch (e) {
    res.clearCookie(COOKIE_SESION, { path: RUTA_COOKIE })
    if (e instanceof ForbiddenError) throw e
    throw new UnauthorizedError('Tu sesión venció. Vuelve a entrar.')
  }
  res.setHeader('Cache-Control', 'no-store')
  return res.json({ token: firmar({ sub: user.id, email: user.email, role: user.role }, '1h') })
}))

/** La sesión de una petición de página (la cookie), o null. La usan las pantallas, no el API. */
export async function sesionDePagina(req: Request) {
  const cookie = (req.cookies as Record<string, string> | undefined)?.[COOKIE_SESION]
  if (!cookie) return null
  try {
    jwt.verify(cookie, secreto()) as JwtPayload
    return await usuarioDeToken(cookie)
  } catch { return null }
}

// ─── Mi perfil ───────────────────────────────────────────────────────────────

router.get('/me', authenticate, asyncHandler(async (req: Request, res: Response) => {
  const u = await prisma.user.findUnique({ where: { id: req.userId }, select: { id: true, email: true, nombre: true, telefono: true, image: true, role: true, operador: true } })
  if (!u) throw new NotFoundError('Usuario no encontrado')
  return ApiResponse.success(res, u)
}))

router.patch('/me', authenticate, asyncHandler(async (req: Request, res: Response) => {
  const { nombre, telefono } = z.object({ nombre: z.string().trim().min(2).max(80).optional(), telefono: z.string().trim().max(30).optional() }).parse(req.body)
  await prisma.user.update({ where: { id: req.userId }, data: { ...(nombre ? { nombre } : {}), ...(telefono !== undefined ? { telefono: telefono || null } : {}) } })
  await refrescarGente(req.userId!)
  auditLog(req, 'UPDATE', 'mi_perfil', req.userId)
  return ApiResponse.success(res, { ok: true })
}))

// Google Calendar de la persona (12-nov): si está conectado y con qué correo; y desconectarlo.
router.get('/me/google-calendario', authenticate, asyncHandler(async (req: Request, res: Response) => {
  res.setHeader('Cache-Control', 'no-store')
  return ApiResponse.success(res, await estadoConexion(req.userId!))
}))

router.delete('/me/google-calendario', authenticate, asyncHandler(async (req: Request, res: Response) => {
  await desconectar(req.userId!)
  auditLog(req, 'DELETE', 'google_calendario', req.userId)
  return ApiResponse.success(res, { conectado: false, correo: null })
}))

router.patch('/me/clave', authenticate, asyncHandler(async (req: Request, res: Response) => {
  const { actual, nueva } = z.object({ actual: z.string().min(1).max(200), nueva: claveValida }).parse(req.body)
  const u = await prisma.user.findUnique({ where: { id: req.userId } })
  if (!u || !(await bcrypt.compare(actual, u.passwordHash))) throw new ValidationError('La contraseña actual no coincide')
  // Cierra las demás sesiones y deja abierta esta, con una cookie nueva.
  const nuevo = await prisma.user.update({ where: { id: u.id }, data: { passwordHash: await cifrarClave(nueva), sesionesDesde: new Date() } })
  res.cookie(COOKIE_SESION, firmar({ sub: nuevo.id, email: nuevo.email, role: nuevo.role }, `${DIAS_SESION}d`), cookieOpts())
  auditLog(req, 'UPDATE', 'mi_clave', u.id)
  return ApiResponse.success(res, { ok: true })
}))

// ─── Perfil y foto de la gente del espacio ───────────────────────────────────

/** ¿Están en el mismo espacio? Nadie ve ni cambia cuentas de otra empresa. */
export async function mismoEspacio(a: string, b: string): Promise<string | null> {
  const [ea, eb] = await Promise.all([espacioDeUsuario(a), espacioDeUsuario(b)])
  return ea && ea === eb ? ea : null
}

/** El administrador edita a cualquiera de su espacio; el líder, solo a los agentes. */
async function puedeGestionar(req: Request, id: string): Promise<boolean> {
  if (!(await mismoEspacio(req.userId!, id))) return false
  if (req.userRole === 'ADMIN') return true
  if (req.userRole !== 'LIDER') return false
  return (await prisma.user.findUnique({ where: { id }, select: { role: true } }))?.role === 'AGENTE'
}

/** La lista de personas del CRM se guarda un minuto: tras un cambio de nombre o foto se vuelve a leer. */
async function refrescarGente(userId: string) {
  try {
    const espacio = await espacioDeUsuario(userId)
    if (espacio) await enEspacio(espacio, () => usuariosCrm(true))
  } catch (e) { logger.warn(`[CRM] refrescar la gente tras cambiar a ${userId}: ${(e as Error)?.message ?? e}`) }
}

router.patch('/usuarios/:id/perfil', authenticate, asyncHandler(async (req: Request, res: Response) => {
  const { nombre, email, telefono } = z.object({
    nombre: z.string().trim().min(2).max(80).optional(),
    email: z.string().trim().toLowerCase().email().max(200).optional(),
    telefono: z.string().trim().max(30).optional(),
  }).parse(req.body)
  if (!(await puedeGestionar(req, req.params.id))) throw new ForbiddenError('No puedes editar esa cuenta')
  if (email) {
    const ocupado = await prisma.user.findFirst({ where: { email: { equals: email, mode: 'insensitive' }, id: { not: req.params.id } }, select: { id: true } })
    if (ocupado) throw new ConflictError('Ese correo ya está en uso')
  }
  await prisma.user.update({ where: { id: req.params.id }, data: { ...(nombre ? { nombre } : {}), ...(email ? { email } : {}), ...(telefono !== undefined ? { telefono: telefono || null } : {}) } })
  await refrescarGente(req.params.id)
  auditLog(req, 'UPDATE', 'perfil_usuario', req.params.id)
  return ApiResponse.success(res, { ok: true })
}))

/** Solo fotos subidas a la nube de archivos del CRM: nadie pone como foto una dirección cualquiera. */
function fotoPermitida(v: unknown): string | null {
  if (typeof v !== 'string') return null
  const s = v.trim()
  if (!s || s.length > 1000) return null
  let u: URL
  try { u = new URL(s) } catch { return null }
  if (u.protocol !== 'https:') return null
  return esUrlDeWali(s) ? s : null
}

router.patch('/usuarios/:id/foto', authenticate, asyncHandler(async (req: Request, res: Response) => {
  if (req.userId !== req.params.id && !(await puedeGestionar(req, req.params.id))) throw new ForbiddenError('No autorizado')
  const image = fotoPermitida(req.body?.image)
  if (!image) throw new ValidationError('La foto debe ser una imagen subida desde el CRM. Vuelve a subirla.')
  const user = await prisma.user.update({ where: { id: req.params.id }, data: { image } })
  auditLog(req, 'UPDATE', 'usuario_foto', req.params.id)
  // La foto nueva llega en vivo a quien tenga el CRM abierto (evento `usuario-foto`).
  try {
    const espacio = await espacioDeUsuario(user.id)
    if (espacio) await enEspacio(espacio, async () => { await usuariosCrm(true); emitirCrm({ tipo: 'usuario-foto', userId: user.id, foto: user.image }, req.userId ?? null) })
  } catch (e) { logger.warn(`[CRM] foto de ${user.id}: ${(e as Error)?.message ?? e}`) }
  return ApiResponse.success(res, { image: user.image })
}))

// No hay ingreso con Google: la pantalla pregunta por la foto de Google y se le dice que no hay.
router.get('/usuarios/:id/foto-google', authenticate, (_req: Request, res: Response) => ApiResponse.success(res, { picture: null }))
router.post('/usuarios/:id/foto-google', authenticate, () => { throw new NotFoundError('Esta cuenta no tiene foto de Google. Sube una foto desde tu equipo.') })

export default router
