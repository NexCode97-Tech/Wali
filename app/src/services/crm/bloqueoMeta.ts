import { Prisma } from '@prisma/client'
import { prisma, prismaGlobal } from './bd'
import { espacioActual } from './espacio'
import { avisar } from '../notificaciones'
import { correoMarca, escaparHtml } from '../../utils/correoMarca'
import { logger } from '../../utils/logger'

/**
 * Bloqueo temporal de Meta (error 368, 1-dic): Meta deja de aceptar los mensajes de una cuenta «por el uso anterior de
 * esta función». A Nacarbe le pasó el 27-nov con Instagram y su flujo de bienvenida siguió intentando con cada persona
 * nueva, lo que puede alargar el bloqueo. Ahora, con el primer 368, los mensajes automáticos de esa línea o cuenta
 * (flujos, agente de IA, reglas, difusiones) se pausan unas horas y los administradores reciben el aviso por la
 * campana, el push y el correo. Las personas pueden seguir intentando a mano.
 */
const CLAVE = '_pausaMeta'
export const HORAS_PAUSA = 6
const CANAL: Record<string, string> = { wa: 'WhatsApp', ig: 'Instagram', fb: 'Messenger' }

type Pausas = Record<string, { hasta: string; canal: string }>
interface Salida { canal: string; lineaId?: string | null; conexionId?: string | null }

const claveDe = (c: Salida): string | null => {
  if (c.canal === 'wa') return c.lineaId ? `wa:${c.lineaId}` : null
  if (c.canal === 'ig' || c.canal === 'fb') return c.conexionId ? `${c.canal}:${c.conexionId}` : null
  return null
}
export const nombreCanalMeta = (canal: string) => CANAL[canal] ?? canal
export const horaColombia = (d: Date) => d.toLocaleTimeString('es-CO', { timeZone: 'America/Bogota', hour: 'numeric', minute: '2-digit' })

async function leer(): Promise<Pausas> {
  const f = await prisma.crmAjuste.findUnique({ where: { espacioId_clave: { espacioId: espacioActual(), clave: CLAVE } } })
  return f?.valor && typeof f.valor === 'object' && !Array.isArray(f.valor) ? f.valor as unknown as Pausas : {}
}

/** Hasta cuándo están en pausa los mensajes automáticos por esta salida, o null si no lo están. */
export async function pausaMeta(c: Salida): Promise<Date | null> {
  const k = claveDe(c); if (!k) return null
  const p = (await leer())[k]
  const hasta = p ? new Date(p.hasta) : null
  return hasta && hasta.getTime() > Date.now() ? hasta : null
}

/** Meta respondió 368 a un envío de esta conversación: pausa la salida y avisa una sola vez por bloqueo. */
export async function alBloqueoMeta(convId: number): Promise<void> {
  const conv = await prisma.crmConversacion.findUnique({ where: { id: convId }, select: { canal: true, lineaId: true, conexionId: true, linea: { select: { nombre: true } }, conexion: { select: { nombre: true } } } })
  if (!conv) return
  const k = claveDe(conv); if (!k) return
  const espacio = espacioActual()
  const hasta = new Date(Date.now() + HORAS_PAUSA * 36e5)
  const nueva = await prisma.$transaction(async tx => {
    await tx.$queryRaw`SELECT 1 FROM crm_ajustes WHERE espacio_id = ${espacio} AND clave = ${CLAVE} FOR UPDATE`
    const f = await tx.crmAjuste.findUnique({ where: { espacioId_clave: { espacioId: espacio, clave: CLAVE } } })
    const p: Pausas = f?.valor && typeof f.valor === 'object' && !Array.isArray(f.valor) ? { ...(f.valor as unknown as Pausas) } : {}
    const ya = p[k] && new Date(p[k].hasta).getTime() > Date.now()
    if (ya) return false
    p[k] = { hasta: hasta.toISOString(), canal: conv.canal }
    const valor = p as unknown as Prisma.InputJsonValue
    await tx.crmAjuste.upsert({ where: { espacioId_clave: { espacioId: espacio, clave: CLAVE } }, create: { espacioId: espacio, clave: CLAVE, valor }, update: { valor } })
    return true
  })
  if (!nueva) return
  const red = nombreCanalMeta(conv.canal)
  const cual = conv.canal === 'wa' ? (conv.linea?.nombre ? `la línea «${conv.linea.nombre}»` : 'tu línea de WhatsApp') : (conv.conexion?.nombre ? `${conv.conexion.nombre}` : `tu cuenta de ${red}`)
  logger.warn({ evento: 'META_BLOQUEO', espacio, canal: conv.canal, clave: k, hasta: hasta.toISOString() }, `[CRM Meta] bloqueo temporal de ${red}: mensajes automáticos en pausa`)
  await avisarAdministradores(red, cual, hasta).catch(e => logger.warn(`[CRM Meta] aviso del bloqueo: ${(e as Error)?.message ?? e}`))
}

async function avisarAdministradores(red: string, cual: string, hasta: Date) {
  const { administradores, urlCrm, enviarCorreo } = await import('./caidas')
  const admins = await administradores()
  const titulo = `Meta bloqueó temporalmente tu ${red}`
  // «7:12 a. m.» ya cierra con punto: no se le pone otro.
  const hora = horaColombia(hasta), fin = hora.endsWith('.') ? hora : hora + '.'
  const texto = `Pausamos los mensajes automáticos de ${cual} hasta las ${fin} Revisa en la app de ${red} si Meta dejó una advertencia.`
  for (const a of admins) await avisar({ userId: a.id, autorId: null, tipo: 'CRM_META_BLOQUEO', titulo, texto, url: '/' })
  const base = urlCrm()
  if (!process.env.RESEND_API_KEY || !base) return
  const empresa = (await prismaGlobal.crmEspacio.findUnique({ where: { id: espacioActual() }, select: { nombre: true } }))?.nombre ?? 'tu empresa'
  // Maqueta aprobada el 2-dic: sin botón (lo que hay que hacer pasa en la app de Meta, no en Wali).
  const consejo = `Mientras dure, Meta tampoco recibe los mensajes escritos a mano. Abre la app de ${red}, ve a Configuración, Estado de la cuenta, y mira si Meta dejó una advertencia.`
  const asunto = `Meta pausó tu ${red} hasta las ${horaColombia(hasta)}`
  for (const a of admins) {
    if (!a.email) continue
    const nombre = a.nombre ? a.nombre.split(' ')[0] : ''
    const html = correoMarca({
      preencabezado: `Pausamos los mensajes automáticos de ${cual} hasta las ${horaColombia(hasta)}`,
      titulo: nombre ? `${nombre}, Meta pausó tu ${red}` : `Meta pausó tu ${red}`,
      parrafos: [
        `Meta bloqueó temporalmente los mensajes de <strong style="color:#0a0a0d">${escaparHtml(cual)}</strong>. Para no alargar el bloqueo, dejamos en pausa los flujos, el agente de IA y las reglas hasta las <strong style="color:#0a0a0d">${escaparHtml(horaColombia(hasta))}</strong>, hora de Colombia.`,
      ],
      aviso: escaparHtml(consejo),
      motivo: `Te escribimos porque eres administrador de ${empresa} en Wali.`,
    })
    const plano = `${nombre ? nombre + ', m' : 'M'}eta pausó tu ${red}.\n\nMeta bloqueó temporalmente los mensajes de ${cual}. Para no alargar el bloqueo, dejamos en pausa los flujos, el agente de IA y las reglas hasta las ${horaColombia(hasta)}, hora de Colombia.\n\n${consejo}\n\nTe escribimos porque eres administrador de ${empresa} en Wali.\n\nDesarrollado por NexCode97`
    try { await enviarCorreo(a.email, asunto, html, plano) } catch (e) { logger.warn(`[CRM Meta] correo a ${a.id}: ${(e as Error).message}`) }
  }
}
