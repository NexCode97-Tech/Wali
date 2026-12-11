import { prismaGlobal } from './bd'
import { espacioActual } from './espacio'
import { nombreDe } from './usuarios'

/**
 * Variables de plantillas, difusiones y reglas (11-dic): un solo catálogo para todo el CRM.
 * Solo entran datos que Wali guarda de verdad. Las que dependen del momento (fecha de una cita,
 * enlace, monto) se escriben al enviar y llegan en `extra`.
 */

export const VARIABLES_CONTACTO = ['nombre', 'apellido', 'nombre_completo', 'telefono', 'correo', 'ciudad', 'producto', 'etapa'] as const
export const VARIABLES_ASESOR = ['asesor', 'asesor_completo'] as const
export const VARIABLES_EMPRESA = ['empresa'] as const
export const VARIABLES_FECHA = ['fecha_hoy', 'fecha_manana', 'dia_semana', 'saludo'] as const
/** Las que Wali llena solo, sin que nadie las escriba al enviar. */
export const VARIABLES_AUTOMATICAS = new Set<string>([...VARIABLES_CONTACTO, ...VARIABLES_ASESOR, ...VARIABLES_EMPRESA, ...VARIABLES_FECHA])

export interface ContactoVars {
  nombre?: string | null
  telefono?: string | null
  correo?: string | null
  etapa?: string | null
  campos?: unknown
}

type Json = Record<string, unknown>
const obj = (v: unknown): Json => (v && typeof v === 'object' && !Array.isArray(v) ? v as Json : {})
const txt = (v: unknown) => (typeof v === 'string' ? v.trim() : '')
const partes = (n?: string | null) => String(n ?? '').trim().split(/\s+/).filter(Boolean)

const ZONA = 'America/Bogota'
function fechaLarga(d: Date) {
  return d.toLocaleDateString('es-CO', { timeZone: ZONA, weekday: 'long', day: 'numeric', month: 'long' }).replace(',', '')
}
function saludo(d: Date) {
  const h = Number(d.toLocaleString('en-US', { timeZone: ZONA, hour: 'numeric', hour12: false })) % 24
  return h < 12 ? 'buenos días' : h < 19 ? 'buenas tardes' : 'buenas noches'
}

const empresas = new Map<string, { n: string; t: number }>()
async function nombreEmpresa(): Promise<string> {
  const id = espacioActual(), c = empresas.get(id)
  if (c && Date.now() - c.t < 5 * 60_000) return c.n
  const e = await prismaGlobal.crmEspacio.findUnique({ where: { id }, select: { nombre: true } })
  const n = txt(e?.nombre)
  empresas.set(id, { n, t: Date.now() })
  return n
}

/** Formato de un teléfono guardado en E.164 sin «+»: +57 310 456 7890 para Colombia, «+» y dígitos para lo demás. */
function telefonoLegible(t?: string | null) {
  const d = String(t ?? '').replace(/\D/g, '')
  if (!d) return ''
  if (d.length === 12 && d.startsWith('57')) return `+57 ${d.slice(2, 5)} ${d.slice(5, 8)} ${d.slice(8)}`
  return '+' + d
}

/** Valores de todas las variables automáticas para un contacto y su asesor. Las vacías no van: la plantilla avisa que faltan. */
export async function valoresVariables(c: ContactoVars | null | undefined, asesorId: string | null | undefined, extra: Record<string, string> = {}, ahora = new Date()): Promise<Record<string, string>> {
  const v: Record<string, string> = {}
  const pon = (k: string, x: string) => { if (x) v[k] = x }
  const campos = obj(c?.campos), n = partes(c?.nombre)
  pon('nombre', n[0] ?? '')
  pon('apellido', n.slice(1).join(' '))
  pon('nombre_completo', n.join(' '))
  pon('telefono', telefonoLegible(c?.telefono))
  pon('correo', txt(c?.correo) || txt(campos.correo))
  pon('ciudad', txt(campos.ciudad))
  pon('producto', txt(campos.producto))
  pon('etapa', txt(c?.etapa))
  const asesor = partes(await nombreDe(asesorId))
  pon('asesor', asesor[0] ?? '')
  pon('asesor_completo', asesor.join(' '))
  pon('empresa', await nombreEmpresa())
  pon('fecha_hoy', fechaLarga(ahora))
  pon('fecha_manana', fechaLarga(new Date(ahora.getTime() + 86_400_000)))
  pon('dia_semana', ahora.toLocaleDateString('es-CO', { timeZone: ZONA, weekday: 'long' }))
  pon('saludo', saludo(ahora))
  for (const [k, x] of Object.entries(extra)) pon(k, txt(x))
  return v
}

export const rellenarVariables = (texto: string, valores: Record<string, string>) =>
  texto.replace(/\{\{\s*([^{}\s]+)\s*\}\}/g, (todo, k: string) => valores[k] || todo)
