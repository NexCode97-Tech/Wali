-- Búsqueda por palabra en los mensajes (30-nov): el buscador de la bandeja encuentra la palabra en cualquier mensaje,
-- sin tildes ni mayúsculas. wali_texto_busqueda junta el texto que se ve de cada mensaje (lo que escribió el cliente,
-- la respuesta, la nota, el flujo, el pie de una foto y el nombre de un archivo) y el índice de trigramas hace rápido
-- el «contiene» (LIKE '%palabra%'). El índice no está en schema.prisma: Prisma no maneja índices sobre expresiones.
CREATE EXTENSION IF NOT EXISTS pg_trgm;

CREATE OR REPLACE FUNCTION wali_texto_busqueda(datos jsonb) RETURNS text
LANGUAGE sql IMMUTABLE PARALLEL SAFE AS $$
  SELECT translate(lower(concat_ws(' ',
    CASE WHEN jsonb_typeof(datos->'in') = 'string' THEN datos->>'in' END,
    datos->'in'->>'cap', datos->'in'->>'n',
    CASE WHEN jsonb_typeof(datos->'out') = 'string' THEN datos->>'out' END,
    datos->>'note', datos->>'bot', datos->>'ia', datos->>'recepcion',
    datos->'file'->>'n')),
    'áéíóúüñàèìòùâêîôûäëïöçÁÉÍÓÚÜÑ', 'aeiouunaeiouaeiouaeiocaeiouun')
$$;

CREATE INDEX IF NOT EXISTS "crm_mensajes_busqueda_idx" ON "crm_mensajes"
  USING gin (wali_texto_busqueda("datos") gin_trgm_ops)
  WHERE "tipo" IN ('in', 'out', 'note', 'bot');
