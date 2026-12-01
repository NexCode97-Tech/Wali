import { Prisma } from '@prisma/client'
import { prisma, prismaGlobal } from './bd'
import { enEspacio } from './espacio'
import { telDigitos } from './formas'
import { registrarEtiquetas } from './etiquetas'
import { logger } from '../../utils/logger'

/**
 * Quien se registra en Wali queda como contacto en el espacio propio de NexCode97 (30-nov, maqueta aprobada «Registro
 * con número de contacto»), para hacerle seguimiento y mandarle difusiones a quienes no pagaron. El contacto lleva la
 * etiqueta «Registro en Wali» y una de estado que se mantiene sola: En prueba, Prueba vencida, Pagó o Canceló.
 * Quien marcó la casilla de novedades lleva además «Quiere novedades».
 */
const ESPACIO_PROPIO = () => (process.env.WALI_ESPACIO_LEADS || 'principal').trim()
const REGISTRO = 'Registro en Wali', NOVEDADES = 'Quiere novedades'
const ESTADOS = ['En prueba', 'Prueba vencida', 'Pagó', 'Canceló'] as const
type Estado = typeof ESTADOS[number]

export function estadoDeCuenta(e: { estadoPlan: string; pruebaHasta: Date | null }, ahora = Date.now()): Estado {
  if (e.estadoPlan === 'activo' || e.estadoPlan === 'pago-pendiente') return 'Pagó'
  if (e.estadoPlan === 'cancelado' || e.estadoPlan === 'vencido') return 'Canceló'
  return e.pruebaHasta && e.pruebaHasta.getTime() > ahora ? 'En prueba' : 'Prueba vencida'
}

interface Lead { nombre: string; email: string; telefono: string; empresa: string; espacioId: string; novedades: boolean }

/** Crea (o completa, si el número ya estaba) el contacto del registro en el espacio propio. No tumba el registro si falla. */
export async function registrarLead(l: Lead): Promise<void> {
  const espacio = ESPACIO_PROPIO()
  if (!espacio || espacio === l.espacioId) return
  const existe = await prismaGlobal.crmEspacio.findUnique({ where: { id: espacio }, select: { id: true } })
  if (!existe) return
  const tel = telDigitos(l.telefono)
  const tags = [REGISTRO, 'En prueba', ...(l.novedades ? [NOVEDADES] : [])]
  await enEspacio(espacio, async () => {
    const ficha = { origen: 'Registro en Wali', empresa: l.empresa, espacioWali: l.espacioId }
    const previo = (tel ? await prisma.crmContacto.findFirst({ where: { telefono: tel } }) : null)
      ?? await prisma.crmContacto.findFirst({ where: { correo: l.email }, orderBy: { id: 'desc' } })
    if (previo) {
      await prisma.crmContacto.update({
        where: { id: previo.id },
        data: {
          ...(previo.nombre ? {} : { nombre: l.nombre }), ...(previo.telefono || !tel ? {} : { telefono: tel }), ...(previo.correo ? {} : { correo: l.email }),
          tags: [...new Set([...previo.tags.filter(t => !(ESTADOS as readonly string[]).includes(t)), ...tags])],
          ficha: { ...(previo.ficha as Prisma.JsonObject), ...ficha } as Prisma.InputJsonValue, guardado: true,
        },
      })
    } else {
      await prisma.crmContacto.create({
        data: { nombre: l.nombre, telefono: tel, correo: l.email, canal: 'wa', tags, ficha: ficha as Prisma.InputJsonValue, campos: { empresa: l.empresa } as Prisma.InputJsonValue, guardado: true },
      })
    }
    await registrarEtiquetas(tags)
  })
  logger.info({ evento: 'LEAD_WALI', espacioId: l.espacioId }, '[Wali leads] registro guardado como contacto')
}

/**
 * La etiqueta de estado de cada contacto que vino del registro, según el plan de su empresa. Corre cada 10 minutos
 * (procesos.ts); solo escribe los que cambiaron.
 */
export async function sincronizarEstadosLeads(): Promise<number> {
  const espacio = ESPACIO_PROPIO()
  if (!espacio || !(await prismaGlobal.crmEspacio.findUnique({ where: { id: espacio }, select: { id: true } }))) return 0
  return enEspacio(espacio, async () => {
    const ks = await prisma.crmContacto.findMany({ where: { ficha: { path: ['espacioWali'], not: Prisma.AnyNull } }, select: { id: true, tags: true, ficha: true } })
    if (!ks.length) return 0
    const ids = [...new Set(ks.map(k => String((k.ficha as Prisma.JsonObject).espacioWali || '')).filter(Boolean))]
    const planes = new Map((await prismaGlobal.crmEspacio.findMany({ where: { id: { in: ids } }, select: { id: true, estadoPlan: true, pruebaHasta: true } })).map(e => [e.id, e]))
    let n = 0
    for (const k of ks) {
      const e = planes.get(String((k.ficha as Prisma.JsonObject).espacioWali || '')); if (!e) continue
      const est = estadoDeCuenta(e)
      if (k.tags.includes(est) && !k.tags.some(t => t !== est && (ESTADOS as readonly string[]).includes(t))) continue
      await prisma.crmContacto.update({ where: { id: k.id }, data: { tags: [...k.tags.filter(t => !(ESTADOS as readonly string[]).includes(t)), est] } })
      n++
    }
    if (n) await registrarEtiquetas([...ESTADOS])
    return n
  })
}
