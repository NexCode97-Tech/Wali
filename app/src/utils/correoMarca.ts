/**
 * La plantilla de los correos de Wali (recuperar la contraseña, invitaciones, avisos de canales caídos o pausados,
 * partners). Diseño aprobado el 2-dic: fondo papel, el logo de Wali arriba, el mensaje en una burbuja amarilla como un
 * chat, el detalle en una burbuja blanca, el botón como píldora negra y al final «Desarrollado por NexCode97».
 *
 * Hecha con tablas y estilos en línea, que es lo que respetan Gmail, Outlook y Apple Mail. Cada fondo va dos veces
 * (atributo bgcolor y background-color) porque Gmail en el celular descarta uno de los dos. El logo va por URL pública
 * (CRM_CORREO_LOGO): los clientes de correo no muestran SVG ni imágenes en base64, y si la imagen no carga, el texto
 * alternativo sale con la letra y el color de la marca.
 */
export const escaparHtml = (t: string) => t.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string))

const LOGO = () => process.env.CRM_CORREO_LOGO || 'https://walicrm.com/crm/img/wali-correo-claro.png'
const INICIO = () => process.env.CRM_CORREO_INICIO || 'https://walicrm.com'
const PRIVACIDAD = () => process.env.CRM_CORREO_PRIVACIDAD || 'https://www.nexcode97.com/privacidad'
/** El nombre de la marca en el logo y el pie (CRM_CORREO_MARCA, «Wali»). */
const MARCA = () => (process.env.CRM_CORREO_MARCA ?? '').trim() || 'Wali'
/** El nombre del producto en los correos (CRM_CORREO_MARCA, «Wali»). */
export const marcaCorreo = MARCA

const TINTA = '#17140F', AMARILLO = '#FFD21F', PAPEL = '#FAF8F2', GRIS = '#6B6457', LINEA = '#E9E4D8', BLANCO = '#FFFFFF'
const TITULO = "'Bricolage Grotesque','Segoe UI',Helvetica,Arial,sans-serif"
const CUERPO = "Inter,'Segoe UI',Roboto,Helvetica,Arial,sans-serif"

export interface CorreoMarca {
  /** El texto que Gmail muestra junto al asunto, antes de abrir el correo. */
  preencabezado: string
  /** Va grande en la burbuja amarilla. */
  titulo: string
  /** Párrafos en HTML ya escapado, dentro de la burbuja amarilla. */
  parrafos: string[]
  boton?: { texto: string; url: string }
  /** HTML ya escapado para la burbuja blanca (el detalle: cómo arreglarlo, cuándo vence el enlace). */
  aviso?: string
  /** Párrafo final en gris (por ejemplo, «si no fuiste tú…»). */
  nota?: string
  /** Por qué le llega este correo (por ejemplo, «Te escribimos porque eres administrador de X en Wali.»). */
  motivo?: string
}

/** «2 dic, 9:05 a. m.» en hora de Colombia. */
const fechaCorta = (d = new Date()) => d.toLocaleString('es-CO', { timeZone: 'America/Bogota', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }).replace('.,', ',').replace(/\s+/g, ' ')

export function correoMarca(c: CorreoMarca): string {
  const p = (html: string, color: string, tam = 15) => `<p style="margin:0 0 14px;font-family:${CUERPO};font-size:${tam}px;line-height:1.6;color:${color};font-weight:400">${html}</p>`
  const aviso = c.aviso ? `
        <tr><td style="padding:8px 0 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
          <td bgcolor="${BLANCO}" style="background-color:${BLANCO};border:1px solid ${LINEA};border-radius:22px 22px 22px 6px;padding:18px 22px 6px">${p(c.aviso, GRIS, 14.5)}</td>
        </tr></table></td></tr>` : ''
  const boton = c.boton ? `
        <tr><td style="padding:18px 0 0"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
          <td bgcolor="${TINTA}" style="border-radius:999px;background-color:${TINTA}"><a href="${escaparHtml(c.boton.url)}" target="_blank" style="display:inline-block;padding:14px 26px;font-family:${CUERPO};font-size:15px;font-weight:600;color:${AMARILLO};text-decoration:none;border-radius:999px;background-color:${TINTA};border:1px solid ${TINTA}">${escaparHtml(c.boton.texto)}</a></td>
        </tr></table></td></tr>
        <tr><td style="padding:14px 4px 0;font-family:${CUERPO};font-size:12.5px;line-height:1.55;color:${GRIS}">¿El botón no funciona? Copia y pega este enlace en tu navegador:<br>
          <a href="${escaparHtml(c.boton.url)}" target="_blank" style="color:${TINTA};word-break:break-all">${escaparHtml(c.boton.url)}</a></td></tr>` : ''
  const nota = c.nota ? `
        <tr><td style="padding:18px 4px 0;font-family:${CUERPO};font-size:13px;line-height:1.55;color:${GRIS}">${c.nota}</td></tr>` : ''
  const motivo = c.motivo ? `${escaparHtml(c.motivo)} ` : ''
  const marca = escaparHtml(MARCA())
  return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light only">
<meta name="supported-color-schemes" content="light only">
<title>${escaparHtml(c.titulo)}</title>
</head>
<body bgcolor="${PAPEL}" style="margin:0;padding:0;background-color:${PAPEL}">
  <div style="display:none;max-height:0;max-width:0;overflow:hidden;opacity:0;mso-hide:all">${escaparHtml(c.preencabezado)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${PAPEL}" style="background-color:${PAPEL}">
    <tr><td align="center" bgcolor="${PAPEL}" style="padding:32px 16px 40px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px">
        <tr><td style="padding:0 4px 26px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
          <td><a href="${escaparHtml(INICIO())}" target="_blank" style="text-decoration:none"><img src="${escaparHtml(LOGO())}" width="108" height="36" alt="${marca}" style="display:block;border:0;outline:none;width:108px;height:auto;font-family:${TITULO};font-size:26px;font-weight:800;line-height:36px;color:${TINTA}"></a></td>
          <td align="right" style="font-family:${CUERPO};font-size:12.5px;color:${GRIS}">${escaparHtml(fechaCorta())}</td>
        </tr></table></td></tr>
        <tr><td bgcolor="${AMARILLO}" style="background-color:${AMARILLO};border-radius:22px 22px 22px 6px;padding:22px 24px 8px">
          <h1 style="margin:0 0 10px;font-family:${TITULO};font-size:24px;line-height:1.2;font-weight:800;letter-spacing:-.02em;color:${TINTA}">${escaparHtml(c.titulo)}</h1>
          ${c.parrafos.map(x => p(x, TINTA)).join('\n          ')}
        </td></tr>${aviso}${boton}${nota}
        <tr><td style="padding:28px 4px 0;font-family:${CUERPO};font-size:12.5px;line-height:1.6;color:${GRIS}">
          ${motivo}¿Dudas? Escríbenos desde la ayuda del CRM. <a href="${escaparHtml(PRIVACIDAD())}" target="_blank" style="color:${GRIS}">Privacidad</a>
        </td></tr>
        <tr><td style="padding:26px 4px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td style="border-top:1px solid ${LINEA};font-size:0;line-height:0;height:1px">&nbsp;</td></tr></table></td></tr>
        <tr><td align="center" style="padding:16px 4px 0;font-family:${CUERPO};font-size:11.5px;line-height:1.5;letter-spacing:.02em;color:#A39B8B">Desarrollado por <span style="font-weight:700;color:#8A8274;letter-spacing:.01em">NexCode97</span></td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`
}
