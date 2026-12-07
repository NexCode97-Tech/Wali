/**
 * Canal de soporte de solo lectura (7-dic-2026). Deja a NexCode97 mirar la base de producción para dar soporte y arreglar
 * fallos sin entrar por SSH. Reglas:
 * - Se apaga solo: sin SOPORTE_TOKEN en el entorno, la ruta responde 404 como si no existiera.
 * - Clave larga comparada en tiempo constante, en la cabecera Authorization: Bearer.
 * - Toda consulta corre dentro de una transacción READ ONLY con límite de tiempo: Postgres rechaza cualquier escritura.
 * - La salida tapa claves, tokens y secretos por el nombre del campo, y los correos y teléfonos por su forma.
 * - Cada consulta queda en el registro (sin los resultados).
 */
import { Router, Request, Response } from 'express'
import { timingSafeEqual, createHash } from 'node:crypto'
import { prisma } from '../config/prisma'
import { logger } from '../utils/logger'

const router = Router()
const MAX_FILAS = 500
const SECRETO = /(token|secret|clave|password|contrasena|pass_?hash|api_?key|apikey|secretos|credencial|pin|cookie|sesion_?id|refresh)/i
const CORREO = /[\w.+-]+@[\w-]+\.[\w.]+/g
const TELEFONO = /\+?\d[\d\s-]{6,}\d/g

const huella = (s: string) => createHash('sha256').update(s).digest()
function autorizado(req: Request): boolean {
  const esperado = process.env.SOPORTE_TOKEN
  if (!esperado || esperado.length < 32) return false
  const dado = (req.headers.authorization || '').replace(/^Bearer\s+/i, '')
  return !!dado && timingSafeEqual(huella(esperado), huella(dado))
}

function tapar(v: unknown, campo = ''): unknown {
  if (v === null || v === undefined) return v
  if (campo && SECRETO.test(campo)) return '[oculto]'
  if (typeof v === 'string') return v.replace(CORREO, '[correo]').replace(TELEFONO, '[teléfono]')
  if (typeof v === 'bigint') return v.toString()
  if (v instanceof Date) return v.toISOString()
  if (Buffer.isBuffer(v)) return `[binario ${v.length} bytes]`
  if (Array.isArray(v)) return v.map(x => tapar(x))
  if (typeof v === 'object') return Object.fromEntries(Object.entries(v as Record<string, unknown>).map(([k, x]) => [k, tapar(x, k)]))
  return v
}

router.post('/consulta', async (req: Request, res: Response) => {
  if (!autorizado(req)) { res.status(404).end(); return }
  const sql = typeof req.body?.sql === 'string' ? req.body.sql.trim() : ''
  if (!sql || sql.length > 20_000) { res.status(400).json({ error: 'Falta la consulta (campo sql) o pasa de 20.000 caracteres' }); return }
  const inicio = Date.now()
  try {
    const filas = await prisma.$transaction(async tx => {
      await tx.$executeRawUnsafe('SET TRANSACTION READ ONLY')
      await tx.$executeRawUnsafe("SET LOCAL statement_timeout = '20s'")
      return tx.$queryRawUnsafe<Record<string, unknown>[]>(sql)
    }, { timeout: 25_000 })
    const lista = Array.isArray(filas) ? filas : []
    logger.info({ ms: Date.now() - inicio, filas: lista.length, sql: sql.slice(0, 500) }, '[soporte] consulta de solo lectura')
    res.json({ filas: lista.length, recortado: lista.length > MAX_FILAS, datos: lista.slice(0, MAX_FILAS).map(f => tapar(f)) })
  } catch (e) {
    logger.info({ ms: Date.now() - inicio, sql: sql.slice(0, 500) }, '[soporte] consulta rechazada')
    res.status(400).json({ error: (e as Error).message.slice(0, 1000) })
  }
})

export default router
