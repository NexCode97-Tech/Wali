import crypto, { randomBytes } from 'crypto'
import type { Prisma } from '@prisma/client'
import { prisma, prismaGlobal } from './bd'
import { enEspacio, espacioActual } from './espacio'
import { cifrar, descifrar } from './cifrado'
import { escribirIntegracion, integracionGuardada, avisarIntegraciones, estadoIntegraciones, type EstadoSistema } from './integraciones'
import { emitirContacto } from '../../controllers/crm/_contacto'
import { logger } from '../../utils/logger'
import { AppError, ValidationError } from '../../utils/errors'

/**
 * Whop como integración de cada empresa (11-dic). No es el cobro de los planes de Wali (plan.ts): aquí cada empresa
 * conecta SU cuenta de Whop con su propia clave de API para que sus asesores saquen enlaces de pago y Wali sepa
 * cuándo un contacto pagó.
 *
 * Al conectar se crea en Whop un aviso (webhook) de `payment.succeeded` hacia /api/crm/whop/:ruta, y su secreto ws_
 * queda cifrado junto a la clave. Cada enlace es una configuración de pago de Whop con la metadata
 * {wali_espacio, wali_contacto, wali_asesor}: Whop la copia al pago, y así el aviso dice de qué contacto es.
 */

const API = 'https://api.whop.com/api/v1'
const VERSION = '2026-11-05-1'
const SISTEMA = 'whop'
type Json = Record<string, unknown>
const obj = (v: unknown): Json => (v && typeof v === 'object' && !Array.isArray(v) ? v as Json : {})
const txt = (v: unknown) => (typeof v === 'string' ? v.trim() : typeof v === 'number' ? String(v) : '')

class ErrorWhopEmpresa extends AppError { constructor(m: string, public status: number) { super(m, 502) } }

async function llamar<T>(clave: string, ruta: string, cuerpo?: unknown, metodo?: 'GET' | 'POST' | 'DELETE'): Promise<T> {
  let r: Response
  try {
    r = await fetch(`${API}${ruta}`, {
      method: metodo ?? (cuerpo === undefined ? 'GET' : 'POST'),
      headers: { Authorization: `Bearer ${clave}`, 'Api-Version-Date': VERSION, ...(cuerpo === undefined ? {} : { 'Content-Type': 'application/json' }) },
      body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo),
      signal: AbortSignal.timeout(15_000),
    })
  } catch { throw new AppError('Whop no respondió. Intenta de nuevo en un momento.', 502) }
  const texto = await r.text()
  if (!r.ok) {
    logger.warn({ evento: 'WHOP_INTEGRACION_ERROR', ruta: ruta.split('?')[0], status: r.status, cuerpo: texto.slice(0, 300) })
    throw new ErrorWhopEmpresa(r.status === 401 || r.status === 403 ? 'Whop no aceptó esa clave. Revisa que sea una clave de API de la empresa con permisos de planes, pagos y webhooks.' : 'Whop respondió con un error. Intenta de nuevo en un momento.', r.status)
  }
  return (texto ? JSON.parse(texto) : {}) as T
}

interface Guardado { clave: string; secreto: string; empresa: string; ruta: string; webhook: string; etapa: string; g: Json }
async function guardado(): Promise<Guardado> {
  const g = await integracionGuardada(SISTEMA)
  if (!txt(g.secretos)) throw new AppError('Whop no está conectado en este CRM. Un líder lo conecta en Ajustes, Integraciones.', 409)
  const s = descifrar<{ clave?: string; secreto?: string }>(txt(g.secretos))
  return { clave: txt(s.clave), secreto: txt(s.secreto), empresa: txt(g.empresa), ruta: txt(g.ruta), webhook: txt(g.webhook), etapa: txt(g.etapa), g }
}

// ─── Conectar y desconectar ─────────────────────────────────────────────────

export async function conectarWhop(entrada: { clave?: unknown; empresa?: unknown; etapa?: unknown }, por: string | null, baseApi: string): Promise<EstadoSistema[]> {
  const clave = txt(entrada.clave), empresa = txt(entrada.empresa), etapa = txt(entrada.etapa).slice(0, 60)
  if (!clave || !empresa) throw new ValidationError('Escribe la clave de API de Whop y el id de tu empresa (empieza por biz_).')
  if (clave.length > 300 || /\s/.test(clave)) throw new ValidationError('La clave no tiene la forma de una clave de API de Whop. Cópiala de nuevo desde Whop, Developer.')
  if (!/^biz_[A-Za-z0-9]{6,40}$/.test(empresa)) throw new ValidationError('El id de la empresa empieza por biz_. Lo ves en la dirección de tu panel de Whop.')
  // La clave se prueba antes de guardar: si no lee los planes de esa empresa, no queda nada guardado.
  await llamar(clave, `/plans?company_id=${encodeURIComponent(empresa)}&first=1`)
  const previa = await integracionGuardada(SISTEMA)
  const ruta = txt(previa.ruta) || randomBytes(10).toString('hex')
  // Un aviso viejo de esta misma conexión se quita antes de crear el nuevo.
  if (txt(previa.webhook) && txt(previa.secretos)) {
    const vieja = descifrar<{ clave?: string }>(txt(previa.secretos))
    await llamar(txt(vieja.clave), `/webhooks/${encodeURIComponent(txt(previa.webhook))}`, undefined, 'DELETE').catch(() => null)
  }
  const w = await llamar<{ id?: string; webhook_secret?: string }>(clave, '/webhooks', {
    url: `${baseApi}/api/crm/whop/${ruta}`, events: ['payment.succeeded'], resource_id: empresa, api_version: 'v1',
  })
  if (!txt(w.webhook_secret)) throw new AppError('Whop no entregó el secreto del aviso de pagos. Intenta conectar de nuevo.', 502)
  await escribirIntegracion(SISTEMA, {
    secretos: cifrar({ clave, secreto: txt(w.webhook_secret) }), empresa, ruta, webhook: txt(w.id), etapa,
    pagos: Number(previa.pagos) || 0, ultimo: txt(previa.ultimo) || null, desde: new Date().toISOString(), por,
  }, por)
  productosCache.delete(espacioActual())
  await avisarIntegraciones(por)
  return estadoIntegraciones()
}

/** Antes de borrar la conexión: quita el aviso que se creó en Whop (si Whop no responde, se borra igual). */
export async function soltarWhop(): Promise<void> {
  const g = await integracionGuardada(SISTEMA)
  if (!txt(g.secretos) || !txt(g.webhook)) return
  const s = descifrar<{ clave?: string }>(txt(g.secretos))
  await llamar(txt(s.clave), `/webhooks/${encodeURIComponent(txt(g.webhook))}`, undefined, 'DELETE').catch(e => logger.warn({ evento: 'WHOP_WEBHOOK_NO_BORRADO', err: (e as Error).message }))
  productosCache.delete(espacioActual())
}

export async function ajustarWhop(entrada: { etapa?: unknown }, por: string | null): Promise<EstadoSistema[]> {
  const g = await integracionGuardada(SISTEMA)
  if (!txt(g.secretos)) throw new AppError('Whop no está conectado en este CRM.', 409)
  await escribirIntegracion(SISTEMA, { ...g, etapa: txt(entrada.etapa).slice(0, 60) }, por)
  await avisarIntegraciones(por)
  return estadoIntegraciones()
}

// ─── Productos y enlaces ────────────────────────────────────────────────────

export interface PlanWhop { id: string; titulo: string; producto: string; precio: number | null; moneda: string; tipo: 'unico' | 'recurrente'; dias: number | null }
const productosCache = new Map<string, { t: number; planes: PlanWhop[] }>()
const num = (v: unknown) => { const n = typeof v === 'number' ? v : Number(txt(v)); return Number.isFinite(n) ? n : null }

/** Los planes que se pueden vender (visibles u ocultos, nunca los archivados), cinco minutos en memoria. */
export async function planesWhop(): Promise<PlanWhop[]> {
  const c = productosCache.get(espacioActual())
  if (c && Date.now() - c.t < 5 * 60_000) return c.planes
  const s = await guardado()
  const r = await llamar<{ data?: Json[] }>(s.clave, `/plans?company_id=${encodeURIComponent(s.empresa)}&first=100`)
  const planes = (r.data ?? []).filter(p => txt(p.visibility) !== 'archived').map(p => {
    const recurrente = txt(p.plan_type) === 'renewal' || txt(p.billing_type) === 'renewal'
    return {
      id: txt(p.id), titulo: txt(p.title) || txt(obj(p.product).title) || 'Plan', producto: txt(obj(p.product).title) || txt(obj(p.access_pass).title),
      precio: num(recurrente ? p.renewal_price : p.initial_price) ?? num(p.initial_price), moneda: txt(p.currency).toUpperCase() || 'USD',
      tipo: recurrente ? 'recurrente' as const : 'unico' as const, dias: recurrente ? num(p.billing_period) : null,
    }
  }).filter(p => p.id)
  productosCache.set(espacioActual(), { t: Date.now(), planes })
  return planes
}

/** Un enlace de pago de un plan para un contacto, a nombre del asesor que lo saca. */
export async function enlaceWhop(planId: string, contactoId: number, asesorId: string | null): Promise<{ url: string }> {
  if (!/^plan_[A-Za-z0-9]{4,40}$/.test(planId)) throw new ValidationError('Ese plan no es de Whop.')
  const s = await guardado()
  if (!(await planesWhop()).some(p => p.id === planId)) throw new ValidationError('Ese plan ya no está en tu Whop. Actualiza la lista.')
  const k = await prisma.crmContacto.findUnique({ where: { id: contactoId }, select: { id: true } })
  if (!k) throw new ValidationError('No se encontró el contacto.')
  const r = await llamar<{ purchase_url?: string }>(s.clave, '/checkout_configurations', {
    plan_id: planId,
    metadata: { wali_espacio: espacioActual(), wali_contacto: String(contactoId), ...(asesorId ? { wali_asesor: asesorId } : {}) },
  })
  const url = txt(r.purchase_url)
  if (!/^https:\/\//.test(url)) throw new AppError('Whop no entregó el enlace de pago. Intenta de nuevo.', 502)
  return { url }
}

// ─── El aviso de pago ───────────────────────────────────────────────────────

/** Standard Webhooks, igual que plan.ts pero con el secreto de esta empresa. */
function firmaValida(secreto: string, cuerpo: Buffer, id: string, marca: string, firmas: string): boolean {
  if (!secreto || !id || !marca || !firmas) return false
  const t = Number(marca)
  if (!Number.isFinite(t) || Math.abs(Date.now() / 1000 - t) > 300) return false
  const esperada = crypto.createHmac('sha256', Buffer.from(secreto, 'utf8')).update(`${id}.${marca}.`).update(cuerpo).digest()
  return firmas.split(' ').some(f => {
    const [v, b64] = f.split(',')
    if (v !== 'v1' || !b64) return false
    const dada = Buffer.from(b64, 'base64')
    return dada.length === esperada.length && crypto.timingSafeEqual(dada, esperada)
  })
}

/** Devuelve el código HTTP: 404 sin esa ruta, 401 con firma mala, 200 procesado o ignorado. */
export async function recibirWhop(ruta: string, cuerpo: Buffer, h: { id: string; marca: string; firma: string }): Promise<number> {
  if (!/^[0-9a-f]{20}$/.test(ruta)) return 404
  const filas = await prismaGlobal.$queryRaw<{ espacio_id: string }[]>`
    SELECT espacio_id FROM crm_ajustes WHERE clave = '_integraciones' AND valor->'whop'->>'ruta' = ${ruta} LIMIT 1`
  const espacio = filas[0]?.espacio_id
  if (!espacio) return 404
  return enEspacio(espacio, async () => {
    const s = await guardado().catch(() => null)
    if (!s || !firmaValida(s.secreto, cuerpo, h.id, h.marca, h.firma)) return 401
    let aviso: Json
    try { aviso = obj(JSON.parse(cuerpo.toString('utf8'))) } catch { return 200 }
    if (txt(aviso.type) !== 'payment.succeeded') return 200
    await pagoRecibido(obj(aviso.data), s)
    return 200
  })
}

async function pagoRecibido(p: Json, s: Guardado) {
  const id = txt(p.id), meta = obj(p.metadata)
  if (!id) return
  // La metadata la pone el enlace del asesor; sin ella, se busca por el correo de quien pagó.
  let contacto = txt(meta.wali_espacio) === espacioActual() && /^\d+$/.test(txt(meta.wali_contacto))
    ? await prisma.crmContacto.findUnique({ where: { id: Number(txt(meta.wali_contacto)) } }) : null
  const correo = (txt(obj(p.user).email) || txt(p.email)).toLowerCase()
  if (!contacto && correo) contacto = await prisma.crmContacto.findFirst({ where: { correo }, orderBy: { id: 'desc' } })
  if (!contacto) { logger.info({ evento: 'WHOP_PAGO_SIN_CONTACTO', espacio: espacioActual(), pago: id }); return }
  const ficha = obj(contacto.ficha), previos = Array.isArray(ficha.whop) ? ficha.whop as Json[] : []
  if (previos.some(x => txt(x.id) === id)) return // Whop reintenta: el mismo pago no se cuenta dos veces.
  const plan = txt(obj(p.plan).title) || txt(obj(p.product).title) || txt(obj(p.access_pass).title) || 'Compra en Whop'
  const total = num(obj(p.total).amount ?? p.total) ?? num(p.subtotal)
  const compra = { id, plan, total, moneda: txt(p.currency).toUpperCase() || 'USD', fecha: new Date().toISOString(), asesor: txt(meta.wali_asesor) || null }
  const etiqueta = plan.slice(0, 40)
  await prisma.crmContacto.update({
    where: { id: contacto.id },
    data: {
      ficha: { ...ficha, whop: [compra, ...previos].slice(0, 30) } as Prisma.InputJsonValue,
      tags: [...new Set([...contacto.tags, etiqueta])],
      ...(s.etapa ? { etapa: s.etapa } : {}),
      ...(correo && !contacto.correo ? { correo } : {}),
    },
  })
  await escribirIntegracion(SISTEMA, { ...s.g, pagos: (Number(s.g.pagos) || 0) + 1, ultimo: new Date().toISOString() }, null)
  await emitirContacto(contacto.id, null).catch(() => null)
  await avisarIntegraciones(null).catch(() => null)
  logger.info({ evento: 'WHOP_PAGO_CONTACTO', espacio: espacioActual(), contacto: contacto.id, pago: id })
}
