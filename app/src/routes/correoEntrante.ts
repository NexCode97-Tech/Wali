import crypto from 'crypto'
import type { Request, Response } from 'express'
import { simpleParser } from 'mailparser'
import { logger } from '../utils/logger'

/**
 * Correo entrante de walicrm.com (3-dic). Resend recibe todo lo que llega a cualquier dirección del dominio
 * (soporte@, hola@…), avisa aquí con un webhook firmado (evento email.received) y este servidor lo reenvía al correo de
 * soporte (CRM_CORREO_AYUDA, el mismo de las solicitudes del CRM), con sus adjuntos. «Responder» en Gmail le contesta
 * directo a quien escribió (reply_to). El webhook solo trae los datos del correo: el contenido se pide a Resend.
 *
 * Necesita RESEND_API_KEY y RESEND_WEBHOOK_SECRET (la clave de firma del webhook en Resend, whsec_…). Sin la clave de
 * firma no se acepta nada: cualquiera podría mandar un aviso falso.
 */

const API = 'https://api.resend.com'
const destino = () => process.env.CRM_CORREO_AYUDA || 'nexcode97@gmail.com'
const remitente = () => process.env.CORREO_ENTRANTE_DE || 'Soporte Wali <soporte@walicrm.com>'
const esc = (t: string) => t.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string))

/** Firma de Resend (Svix): HMAC-SHA256 de «id.marca.cuerpo» con la clave sin el prefijo whsec_, en base64. */
export function firmaValida(cuerpo: string, id: string, marca: string, firmas: string, secreto: string): boolean {
  if (!id || !marca || !firmas || !secreto) return false
  const segundos = Number(marca)
  if (!Number.isFinite(segundos) || Math.abs(Date.now() / 1000 - segundos) > 300) return false
  const clave = Buffer.from(secreto.replace(/^whsec_/, ''), 'base64')
  const esperada = crypto.createHmac('sha256', clave).update(`${id}.${marca}.${cuerpo}`).digest()
  return firmas.split(' ').some(f => {
    const [version, valor] = f.split(',')
    if (version !== 'v1' || !valor) return false
    const recibida = Buffer.from(valor, 'base64')
    return recibida.length === esperada.length && crypto.timingSafeEqual(recibida, esperada)
  })
}

/**
 * fetch con dos reintentos cuando lo que falla es la conexión (no una respuesta con error). El 3-dic el primer correo
 * de prueba falló con «fetch failed» y al reintentar Resend 7 s después salió bien (WALI-1R): un corte de red no debe
 * llegar a Sentry ni hacer esperar el correo. El error final dice en qué paso fue.
 */
async function pedir(paso: string, url: string, op: RequestInit, espera = [1_000, 3_000]): Promise<globalThis.Response> {
  for (let i = 0; ; i++) {
    try { return await fetch(url, op) } catch (e) {
      const causa = (e as { cause?: { code?: string } }).cause?.code
      if (i >= espera.length) throw new Error(`${paso}: ${(e as Error).message}${causa ? ` (${causa})` : ''}`)
      await new Promise(r => setTimeout(r, espera[i]))
    }
  }
}

async function resend<T>(ruta: string, cuerpo?: unknown, llave?: string): Promise<T> {
  const r = await pedir(cuerpo === undefined ? 'leer el correo en Resend' : 'reenviar el correo', `${API}${ruta}`, {
    method: cuerpo === undefined ? 'GET' : 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY ?? ''}`, ...(cuerpo === undefined ? {} : { 'Content-Type': 'application/json' }), ...(llave ? { 'Idempotency-Key': llave } : {}) },
    body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo),
    signal: AbortSignal.timeout(20_000),
  })
  const texto = await r.text()
  if (!r.ok) throw new Error(`Resend ${r.status} en ${ruta.split('/').slice(0, 3).join('/')}: ${texto.slice(0, 200)}`)
  return JSON.parse(texto) as T
}

interface Recibido {
  from?: string; to?: string[]; subject?: string
  authentication?: { dmarc?: string } | null
  raw?: { download_url?: string } | null
}

/** Ya reenviados (Resend reintenta el aviso si no le respondemos a tiempo): el mismo correo no sale dos veces. */
const hechos = new Set<string>()

async function reenviar(emailId: string) {
  const c = await resend<Recibido>(`/emails/receiving/${encodeURIComponent(emailId)}`)
  const de = c.from ?? ''
  // Lo que sale de walicrm.com no vuelve a entrar (un rebote o una respuesta automática armarían un ciclo).
  if (/@walicrm\.com>?$/i.test(de)) { logger.warn({ evento: 'CORREO_ENTRANTE_PROPIO', emailId }); return }
  // El servidor de Resend comprobó que el remitente es falso: no se reenvía (suplantación).
  if (c.authentication?.dmarc === 'fail') { logger.warn({ evento: 'CORREO_ENTRANTE_DMARC', emailId }); return }
  if (!c.raw?.download_url) throw new Error('Resend no entregó el correo original')

  const crudo = await pedir('bajar el correo original', c.raw.download_url, { signal: AbortSignal.timeout(30_000) })
  if (!crudo.ok) throw new Error(`No se pudo bajar el correo original (${crudo.status})`)
  const m = await simpleParser(Buffer.from(await crudo.arrayBuffer()), { skipImageLinks: true })

  const para = (c.to ?? []).join(', ')
  const asunto = c.subject || m.subject || '(sin asunto)'
  const cabecera = `De ${de || 'desconocido'} · para ${para || 'walicrm.com'}`
  const html = `<div style="font-family:Arial,sans-serif;font-size:13px;color:#6b7280;border-bottom:1px solid #e5e7eb;padding:0 0 10px;margin:0 0 14px">${esc(cabecera)}. Responde a este correo y le llega a quien escribió.</div>`
    + (m.html || `<pre style="font-family:inherit;white-space:pre-wrap">${esc(m.text ?? '')}</pre>`)
  const adjuntos = m.attachments.map(a => ({
    filename: a.filename || 'adjunto',
    content: a.content.toString('base64'),
    content_type: a.contentType,
    ...(a.contentId ? { content_id: a.contentId.replace(/^<|>$/g, '') } : {}),
  }))

  await resend('/emails', {
    from: remitente(), to: [destino()], subject: `[Soporte] ${asunto}`.slice(0, 250),
    ...(de ? { reply_to: de } : {}),
    html, text: `${cabecera}.\n\n${m.text ?? ''}`,
    ...(adjuntos.length ? { attachments: adjuntos } : {}),
  }, `reenvio-${emailId}`) // con reintentos de por medio, Resend no lo manda dos veces
  logger.info({ evento: 'CORREO_ENTRANTE_REENVIADO', emailId, adjuntos: adjuntos.length })
}

/** POST /api/correo/entrante: el webhook de Resend. El cuerpo llega crudo (express.raw en index.ts) para la firma. */
export async function correoEntrante(req: Request, res: Response) {
  const secreto = (process.env.RESEND_WEBHOOK_SECRET ?? '').trim()
  if (!secreto || !process.env.RESEND_API_KEY) { res.status(503).json({ success: false }); return }
  const cuerpo = Buffer.isBuffer(req.body) ? req.body.toString('utf8') : ''
  const id = String(req.headers['svix-id'] ?? '')
  if (!firmaValida(cuerpo, id, String(req.headers['svix-timestamp'] ?? ''), String(req.headers['svix-signature'] ?? ''), secreto)) {
    logger.warn({ evento: 'CORREO_ENTRANTE_FIRMA' })
    res.status(401).json({ success: false }); return
  }
  let evento: { type?: string; data?: { email_id?: string } }
  try { evento = JSON.parse(cuerpo) } catch { res.status(400).json({ success: false }); return }
  const emailId = evento.data?.email_id
  if (evento.type !== 'email.received' || !emailId || hechos.has(emailId)) { res.json({ success: true }); return }
  try {
    await reenviar(emailId)
    hechos.add(emailId)
    if (hechos.size > 500) hechos.delete(hechos.values().next().value as string)
    res.json({ success: true })
  } catch (e) {
    // Error de verdad: Resend reintenta el aviso más tarde, y queda en Sentry.
    logger.error({ evento: 'CORREO_ENTRANTE_FALLO', emailId }, `[correo entrante] ${(e as Error).message}`)
    res.status(500).json({ success: false })
  }
}
