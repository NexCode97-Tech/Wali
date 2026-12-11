import { logger } from '../utils/logger'
// Transcriptor de notas de voz. El modelo de Anthropic no recibe audio y Gemini sí: el audio entra, sale texto.
// Es opcional: sin GEMINI_API_KEY las notas de voz se escuchan pero no se transcriben.
//
// Google retira modelos sin aviso (gemini-2.5-flash dejó de existir el 19-nov y respondía 404) y los «flash» se saturan
// por horas (el 2-dic los cuatro respondían 503 mientras los «lite» respondían bien). Por eso la lista no es fija: se le
// pregunta a Google qué modelos tiene la clave (cada 6 horas), se prueban del más nuevo al más viejo, primero los flash
// y después los lite, y el que responda queda fijado mientras sirva. Un 404 (retirado) o un 429, 500 o 503 (saturado)
// pasa al siguiente.
const RESPALDO = ['gemini-3.8-flash', 'gemini-3.7-flash', 'gemini-3.6-flash', 'gemini-3.5-flash', 'gemini-3.5-flash-lite', 'gemini-3.1-flash-lite', 'gemini-3-flash-preview']
const SALTA = [404, 429, 500, 503]
const SEIS_HORAS = 6 * 60 * 60 * 1000
const PLAZO = 130_000
let modeloBueno: string | null = null
let lista: { modelos: string[]; hasta: number } | null = null
const BASE = 'https://generativelanguage.googleapis.com/v1beta/models'

/** Falla del servicio (sin clave, clave mala, cuota, caída), no del audio: se avisa a Sentry y al cliente no se le muestran detalles. */
export class ErrorTranscriptor extends Error {}

/** «gemini-3.8-flash» → [3, 8]; sirve para ordenar del más nuevo al más viejo. */
const version = (m: string) => (m.match(/^gemini-(\d+)(?:\.(\d+))?/) ?? []).slice(1).map(n => Number(n ?? 0))
const masNuevo = (a: string, b: string) => { const [a1 = 0, a2 = 0] = version(a), [b1 = 0, b2 = 0] = version(b); return b1 - a1 || b2 - a2 }

/** Los modelos de la clave que sirven para transcribir, en el orden en que se prueban. */
export function ordenarModelos(nombres: string[]): string[] {
  const sirve = nombres.filter(n => /^gemini-\d+(\.\d+)?-flash(-lite)?(-preview)?$/.test(n))
  const grupo = (n: string) => (n.endsWith('-preview') ? 2 : n.includes('-lite') ? 1 : 0)
  return sirve.sort((a, b) => grupo(a) - grupo(b) || masNuevo(a, b))
}

export async function modelosDisponibles(llave: string): Promise<string[]> {
  if (lista && lista.hasta > Date.now()) return lista.modelos
  try {
    const r = await fetch(`${BASE}?pageSize=200`, { headers: { 'x-goog-api-key': llave }, signal: AbortSignal.timeout(10_000) })
    if (r.ok) {
      const j = await r.json() as { models?: { name?: string; supportedGenerationMethods?: string[] }[] }
      const nombres = (j.models ?? []).filter(m => m.supportedGenerationMethods?.includes('generateContent')).map(m => String(m.name ?? '').replace(/^models\//, ''))
      const modelos = ordenarModelos(nombres)
      if (modelos.length) { lista = { modelos, hasta: Date.now() + SEIS_HORAS }; return modelos }
    }
  } catch { /* sin la lista se usa el respaldo */ }
  return RESPALDO
}

/** Notas de voz (11-dic): primero Whisper en Groq (gratis y más estable), y Gemini solo si Groq falla. */
export async function transcribirAudio(audio: Buffer, mime: string): Promise<string> {
  const llave = process.env.GROQ_API_KEY
  if (llave) {
    try {
      const tipo = mime.split(';')[0] || 'audio/webm'
      const ext = (tipo.split('/')[1] || 'webm').replace('mpeg', 'mp3').replace('x-m4a', 'm4a').replace('mp4', 'm4a')
      const fd = new FormData()
      fd.append('file', new Blob([new Uint8Array(audio)], { type: tipo }), `nota.${ext}`)
      fd.append('model', process.env.GROQ_MODELO_AUDIO || 'whisper-large-v3-turbo')
      fd.append('language', 'es')
      fd.append('response_format', 'json')
      const r = await fetch('https://api.groq.com/openai/v1/audio/transcriptions', { method: 'POST', headers: { authorization: `Bearer ${llave}` }, body: fd, signal: AbortSignal.timeout(60_000) })
      if (r.ok) {
        const texto = String(((await r.json()) as { text?: string }).text ?? '').trim()
        if (texto) return texto
        throw new Error('No se entendió el audio')
      }
      logger.warn(`[transcriptor] Groq respondió ${r.status}: ${(await r.text().catch(() => '')).slice(0, 200)}`)
    } catch (e) {
      if ((e as Error).message === 'No se entendió el audio') throw e
      logger.warn(`[transcriptor] Groq falló: ${(e as Error).message}`)
    }
  }
  return conGemini(audio, mime)
}

async function conGemini(audio: Buffer, mime: string): Promise<string> {
  const llave = process.env.GEMINI_API_KEY
  if (!llave) throw new ErrorTranscriptor('Falta GEMINI_API_KEY: las notas de voz no se pueden transcribir')
  const cuerpo = JSON.stringify({
    contents: [{ parts: [
      { text: 'Transcribe este audio en español, tal cual lo dice la persona. Devuelve solo la transcripción, sin comentarios. Si no se entiende nada, devuelve [inaudible].' },
      { inline_data: { mime_type: mime.split(';')[0] || 'audio/webm', data: audio.toString('base64') } },
    ] }],
  })
  const modelos = await modelosDisponibles(llave)
  const orden = modeloBueno && modelos.includes(modeloBueno) ? [modeloBueno, ...modelos.filter(m => m !== modeloBueno)] : modelos
  const intentos: string[] = []
  let res: Response | null = null
  // Todos los intentos juntos caben en PLAZO, para que la respuesta salga antes del límite de la ruta (180 s, con la
  // descarga del audio y la lista de modelos). Un modelo que no responde a tiempo cuenta como saturado: pasa al siguiente.
  const fin = Date.now() + PLAZO
  for (const m of orden) {
    const queda = fin - Date.now()
    if (queda < 5_000) { intentos.push('sin tiempo para más modelos'); break }
    try {
      res = await fetch(`${BASE}/${m}:generateContent`, {
        method: 'POST',
        headers: { 'x-goog-api-key': llave, 'Content-Type': 'application/json' },
        body: cuerpo,
        signal: AbortSignal.timeout(Math.min(90_000, queda)),
      })
    } catch (e) {
      if ((e as Error)?.name !== 'TimeoutError') throw e
      res = null; intentos.push(`${m} sin respuesta`)
      if (m === modeloBueno) modeloBueno = null
      continue
    }
    if (res.ok) { modeloBueno = m; break }
    intentos.push(`${m} ${res.status}`)
    if (!SALTA.includes(res.status)) break
    if (res.status === 404 && lista) lista = { ...lista, modelos: lista.modelos.filter(x => x !== m) }
    if (m === modeloBueno) modeloBueno = null
  }
  if (!res || !res.ok) throw new ErrorTranscriptor(`Gemini no transcribió (${intentos.join(', ')}): ${(await res?.text().catch(() => '') ?? '').slice(0, 200)}`)
  const datos = await res.json() as { candidates?: { content?: { parts?: { text?: string }[] } }[] }
  const texto = (datos.candidates?.[0]?.content?.parts ?? []).map(p => p.text ?? '').join('').trim()
  if (!texto || texto === '[inaudible]') throw new Error('No se entendió el audio')
  return texto
}
