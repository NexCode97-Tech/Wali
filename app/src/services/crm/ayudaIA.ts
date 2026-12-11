import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import vm from 'node:vm'
import { modelosDisponibles } from '../transcriptor'
import { logger } from '../../utils/logger'

/**
 * Ayuda de Wali con Gemini Flash (11-dic, el usuario lo eligió sobre Ollama). Antes el asistente solo comparaba
 * palabras con las guías y ante un «hola wali» mostraba la primera. Ahora Gemini lee la pregunta, la conversación
 * y TODAS las guías (pantalla/js/89-ayuda-guias.js) y contesta con sus propias palabras, solo con lo que dicen las
 * guías, y elige las guías que sirven para que la pantalla muestre «Llevarme ahí». Sin GEMINI_API_KEY, o si Google
 * falla, devuelve null y la pantalla sigue con su buscador de siempre.
 */
type Guia = { id: string; a?: string; t: string; p?: string[]; rol?: string }
let catalogo: { texto: string; ids: Set<string>; bloques: { id: string; texto: string; palabras: Set<string> }[] } | null = null

function guias() {
  if (catalogo) return catalogo
  const codigo = readFileSync(join(process.cwd(), 'pantalla', 'js', '89-ayuda-guias.js'), 'utf8')
  const ctx: { G?: Guia[] } = {}
  vm.runInNewContext(`${codigo}\nthis.G = AYUDA_GUIAS;`, ctx, { timeout: 2000 })
  const gs = ctx.G ?? []
  const bloques = gs.map(g => {
    const texto = `[${g.id}] ${g.t}${g.rol === 'admin' ? ' (solo administradores)' : ''}\n${(g.p ?? []).map((x, i) => `  ${i + 1}. ${x}`).join('\n')}`
    return { id: g.id, texto, palabras: palabrasDe(`${g.t} ${g.a ?? ''} ${(g.p ?? []).join(' ')}`) }
  })
  catalogo = { texto: bloques.map(b => b.texto).join('\n'), ids: new Set(gs.map(g => g.id)), bloques }
  return catalogo
}

const palabrasDe = (t: string) => new Set(t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[^a-z0-9ñ]+/).filter(w => w.length > 3))

/** Para los respaldos con límite de tamaño (la capa gratis de Groq): solo las guías que más se parecen a la conversación. */
function guiasCercanas(consulta: string, cuantas = 25) {
  const q = palabrasDe(consulta)
  return guias().bloques.map(b => ({ b, n: [...q].filter(w => b.palabras.has(w)).length })).sort((x, y) => y.n - x.n).slice(0, cuantas).map(x => x.b.texto).join('\n')
}

const SISTEMA = (nombre: string, pantalla: string, textoGuias?: string) => `Eres Wali, el asistente dentro del CRM Wali. Hablas en español colombiano, de tú, cálido y breve (máximo 90 palabras), sin voseo.
Respondes preguntas sobre cómo usar Wali usando SOLO la información de las guías de abajo. Si la respuesta no está en las guías, dilo con honestidad y ofrece escribirle al equipo de soporte; nunca inventes botones, pantallas ni funciones.
Si te saludan o charlan, responde con naturalidad y ofrece ayuda. Si piden algo fuera de Wali, di amablemente que solo ayudas con el CRM.
Para pasos, usa una lista numerada corta. Puedes marcar nombres de botones o pantallas con **negrilla**. No uses guion largo ni emojis.
En "guias" pon los id (máximo 3, del más útil al menos) de las guías que llevan a la pantalla correcta; vacío si es charla.
Si la persona pide hablar con una persona o reportar un error, pon "soporte": true.
${nombre ? `La persona se llama ${nombre}.` : ''} ${pantalla ? `Está en la pantalla «${pantalla}».` : ''}

GUÍAS DE WALI:
${textoGuias ?? guias().texto}`

export type RespuestaIA = { texto: string; guias: string[]; soporte: boolean }
let modeloBueno: string | null = null

function leerRespuesta(crudo: string): RespuestaIA | null {
  const d = JSON.parse(crudo.replace(/^```(?:json)?\s*|\s*```$/g, '')) as Partial<RespuestaIA>
  const texto = String(d.texto ?? '').replace(/—/g, ',').trim().slice(0, 1200)
  if (!texto) return null
  return { texto, guias: (Array.isArray(d.guias) ? d.guias : []).filter(id => typeof id === 'string' && guias().ids.has(id)).slice(0, 3), soporte: d.soporte === true }
}

/** Respaldos con API compatible con OpenAI (11-dic): si Gemini no contesta (cupo agotado, saturado), contesta Groq (Ollama se quitó el 11-dic: cobra por pregunta). */
type Respaldo = { nombre: string; url: string; llave?: string; modelo: string }
const RESPALDOS = (): Respaldo[] => [
  // Groq (11-dic): capa gratis, el primero del respaldo.
  { nombre: 'Groq', url: 'https://api.groq.com/openai/v1/chat/completions', llave: process.env.GROQ_API_KEY, modelo: process.env.GROQ_MODELO || 'openai/gpt-oss-120b' },
  // OpenRouter (11-dic): respaldo de Groq con modelos «:free»; el modelo se cambia con OPENROUTER_MODELO sin tocar código.
  { nombre: 'OpenRouter', url: 'https://openrouter.ai/api/v1/chat/completions', llave: process.env.OPENROUTER_API_KEY, modelo: process.env.OPENROUTER_MODELO || 'nvidia/nemotron-3-ultra-550b-a55b:free' },
]

async function conRespaldos(q: string, previo: { yo: boolean; t: string }[], nombre: string, pantalla: string, fin: number): Promise<RespuestaIA | null> {
  for (const r of RESPALDOS()) {
    if (!r.llave) continue
    const res = await conCompatible(r, q, previo, nombre, pantalla, fin - Date.now())
    if (res) return res
  }
  return null
}

async function conCompatible(rp: Respaldo, q: string, previo: { yo: boolean; t: string }[], nombre: string, pantalla: string, ms: number): Promise<RespuestaIA | null> {
  const llave = rp.llave, modelo = rp.modelo
  if (!llave || ms < 1500) return null
  const messages = [
    { role: 'system', content: SISTEMA(nombre, pantalla, guiasCercanas([q, ...previo.slice(-4).map(m => m.t)].join(' '))) + '\n\nResponde SOLO con un objeto JSON: {"texto": string, "guias": string[], "soporte": boolean}.' },
    ...previo.slice(-8).map(m => ({ role: m.yo ? 'user' : 'assistant', content: m.t })),
    { role: 'user', content: q },
  ]
  try {
    const r = await fetch(rp.url, { method: 'POST', headers: { authorization: `Bearer ${llave}`, 'content-type': 'application/json', ...(rp.nombre === 'OpenRouter' ? { 'HTTP-Referer': 'https://walicrm.com', 'X-Title': 'Wali' } : {}) }, body: JSON.stringify({ model: modelo, messages, temperature: 0.4, max_tokens: 900, response_format: { type: 'json_object' } }), signal: AbortSignal.timeout(ms) })
    if (!r.ok) { logger.warn(`[CRM ayuda IA] ${rp.nombre} ${modelo} respondió ${r.status}`); return null }
    const j = await r.json() as { choices?: { message?: { content?: string } }[] }
    const res = leerRespuesta(j.choices?.[0]?.message?.content ?? '')
    if (res) logger.info(`[CRM ayuda IA] contestó ${rp.nombre} ${modelo}`)
    return res
  } catch (e) { logger.warn(`[CRM ayuda IA] ${rp.nombre} ${modelo} falló: ${(e as Error).message}`); return null }
}

export async function responderAyuda(q: string, previo: { yo: boolean; t: string }[], nombre: string, pantalla: string): Promise<RespuestaIA | null> {
  // Gemini queda solo para transcribir audios (11-dic, decisión del usuario): la ayuda va con Groq.
  return conRespaldos(q, previo, nombre, pantalla, Date.now() + 14000)
}

// Sin uso desde el 11-dic (la ayuda ya no usa Gemini); se deja por si se vuelve a activar.
export async function conGemini(q: string, previo: { yo: boolean; t: string }[], nombre: string, pantalla: string): Promise<RespuestaIA | null> {
  const llave = process.env.GEMINI_API_KEY
  if (!llave) return null
  const contents = [...previo.slice(-8).map(m => ({ role: m.yo ? 'user' : 'model', parts: [{ text: m.t }] })), { role: 'user', parts: [{ text: q }] }]
  const cuerpo = JSON.stringify({
    systemInstruction: { parts: [{ text: SISTEMA(nombre, pantalla) }] },
    contents,
    generationConfig: {
      temperature: 0.4, maxOutputTokens: 900, responseMimeType: 'application/json',
      responseSchema: { type: 'OBJECT', properties: { texto: { type: 'STRING' }, guias: { type: 'ARRAY', items: { type: 'STRING' } }, soporte: { type: 'BOOLEAN' } }, required: ['texto', 'guias'] },
    },
  })
  const modelos = await modelosDisponibles(llave)
  const orden = modeloBueno && modelos.includes(modeloBueno) ? [modeloBueno, ...modelos.filter(m => m !== modeloBueno)] : modelos
  const fin = Date.now() + 6000
  for (const m of orden.slice(0, 3)) {
    const resta = fin - Date.now(); if (resta < 1500) break
    try {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, { method: 'POST', headers: { 'x-goog-api-key': llave, 'content-type': 'application/json' }, body: cuerpo, signal: AbortSignal.timeout(resta) })
      if (!r.ok) { logger.warn(`[CRM ayuda IA] ${m} respondió ${r.status}`); continue }
      const j = await r.json() as { candidates?: { content?: { parts?: { text?: string }[] } }[] }
      const crudo = j.candidates?.[0]?.content?.parts?.map(p => p.text ?? '').join('') ?? ''
      const res = leerRespuesta(crudo)
      if (!res) continue
      modeloBueno = m
      logger.info(`[CRM ayuda IA] contestó ${m}`)
      return res
    } catch (e) { logger.warn(`[CRM ayuda IA] ${m} falló: ${(e as Error).message}`) }
  }
  return null
}
