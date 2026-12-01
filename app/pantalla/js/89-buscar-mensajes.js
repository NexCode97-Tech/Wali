/* ── Buscar por palabra en los mensajes (maqueta aprobada «Buscar en los mensajes», 30-nov, como la búsqueda de
   WhatsApp). El buscador de la bandeja solo encontraba palabras del último mensaje de cada chat (la lista no trae los
   demás). Desde 3 letras, la lista muestra dos secciones: «Chats» (las tarjetas que ya coincidían por nombre, teléfono
   o número de cliente) y «Mensajes»: cada mensaje con la palabra (GET /crm/buscar, sin tildes ni mayúsculas, de los
   chats que la persona ve, también finalizadas recientes, notas y nombres de archivo), con el nombre, la fecha y el
   pedazo del mensaje con la palabra resaltada. Al tocarlo se abre el chat en ese mensaje, que brilla como al ir a un
   fijado o a una cita (crmIrAlMensaje, 89-chat-whatsapp.js). ── */
(() => {
  const MIN = 3, ESPERA = 250;
  const plano = t => String(t || '').normalize('NFC').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const cache = new Map();   // palabra → resultados (null si falló)
  let pendiente = '', tEspera = 0, elegido = null;   // elegido: {c, i} del mensaje que se tocó
  const qAct = () => st.menciones || st.pagina ? '' : st.q.trim();

  function buscar(q){
    if (cache.has(q) || pendiente === q) return;
    clearTimeout(tEspera);
    tEspera = setTimeout(() => {
      if (qAct() !== q) return;
      pendiente = q;
      crmApi('GET', '/crm/buscar?q=' + encodeURIComponent(q)).then(r => { cache.set(q, Array.isArray(r) ? r : []); })
        .catch(() => { cache.set(q, null); })
        .finally(() => { if (pendiente === q) pendiente = ''; if (qAct() === q) lista(); });
    }, ESPERA);
  }
  // Fecha como en WhatsApp: la hora si es de hoy, «Ayer», el día de la semana esta semana y si no, la fecha.
  function cuando(iso){
    const d = new Date(iso), dias = Math.round((new Date(new Date().toDateString()) - new Date(d.toDateString())) / 864e5);
    if (dias <= 0) return d.toLocaleTimeString('es-CO', {hour: 'numeric', minute: '2-digit'});
    if (dias === 1) return 'Ayer';
    if (dias < 7) { const s = d.toLocaleDateString('es-CO', {weekday: 'long'}); return s.charAt(0).toUpperCase() + s.slice(1); }
    return d.toLocaleDateString('es-CO', {day: '2-digit', month: '2-digit', year: 'numeric'});
  }
  // El pedazo del mensaje alrededor de la palabra, con la palabra resaltada (comparando sin tildes ni mayúsculas).
  function pedazo(texto, q){
    const t = String(texto || '').normalize('NFC').replace(/\s+/g, ' '), i = plano(t).indexOf(plano(q));
    if (i < 0) return esc(t);
    const desde = i > 34 ? t.lastIndexOf(' ', i - 26) + 1 : 0;
    return (desde > 0 ? '…' : '') + esc(t.slice(desde, i)) + '<mark>' + esc(t.slice(i, i + q.length)) + '</mark>' + esc(t.slice(i + q.length));
  }
  const CHECKS = '<svg class="bm-ck" viewBox="0 0 24 24" aria-hidden="true"><path d="m2 13 4 4L16 7"/><path d="m10 15 2 2L22 7"/></svg>';
  const DOC = '<svg class="bm-doc" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg>';
  const fila = (x, q) => `<button type="button" class="bm-it" data-bm-c="${esc(String(x.c))}" data-bm-i="${esc(String(x.i))}" aria-current="${!!elegido && elegido.i === x.i}">
      <span class="bm-l1"><b>${esc(x.n)}</b>${x.fin ? '<span class="bm-fin">Finalizada</span>' : ''}<time>${esc(cuando(x.t))}</time></span>
      <span class="bm-l2">${x.dir === 'out' && !x.nota ? CHECKS : ''}${x.nota ? '<span class="bm-nota">Nota</span>' : ''}<span class="bm-tx">${x.archivo ? DOC : ''}${pedazo(x.texto, q)}</span></span>
    </button>`;

  const listaBase = lista;
  lista = function(){
    const r = listaBase.apply(this, arguments);
    const q = qAct(), cont = document.getElementById('items');
    if (!cont || q.length < MIN) return r;
    const res = cache.get(q);
    if (res === undefined) buscar(q);
    const tarjetas = cont.querySelectorAll(':scope > .it').length, nada = cont.querySelector(':scope > .nothing');
    if (tarjetas) cont.insertAdjacentHTML('afterbegin', '<div class="bm-h">Chats</div>');
    let html = '';
    if (res === undefined) html = '<div class="bm-h">Mensajes</div><div class="bm-carga" role="status"><i></i><i></i><i></i>Buscando en los mensajes</div>';
    else if (res && res.length) html = '<div class="bm-h">Mensajes</div>' + res.map(x => fila(x, q)).join('');
    if (html) { if (nada) nada.remove(); cont.insertAdjacentHTML('beforeend', html); }
    return r;
  };
  document.getElementById('q').addEventListener('input', () => { elegido = null; });

  // Tocar un mensaje abre su chat aunque el nombre no coincida con la búsqueda (sigue abierto mientras dure).
  let enChat = false;
  const visiblesAntes = visibles;
  visibles = function(){
    const L = visiblesAntes.apply(this, arguments);
    if (!enChat || !elegido || L.some(c => c.id === elegido.c)) return L;
    const c = CONV.find(x => x.id === elegido.c); return c ? [...L, c] : L;
  };
  const chatAntes = chat;
  chat = function(){ enChat = true; try { return chatAntes.apply(this, arguments); } finally { enChat = false; } };

  async function abrir(x){
    // En celular las finalizadas llegan aparte (80-datos.js): si el chat no está, se traen primero.
    if (!CONV.some(c => c.id === x.c) && typeof crmTraerFinalizadas === 'function') await crmTraerFinalizadas();
    const c = CONV.find(y => y.id === x.c); if (!c) { toast('Ese chat ya no está en tu bandeja'); return; }
    elegido = {c: x.c, i: x.i};
    if (st.sel !== x.c) { quitarAdjunto(); document.getElementById('lk').hidden = true; }
    st.sel = x.c; document.getElementById('app').classList.add('open');
    render();
    // Cuando el chat trajo sus mensajes y terminó de pintarse (al cargar se repinta una vez más y se llevaría el
    // brillo), se va al encontrado; si es más viejo que lo traído, crmIrAlMensaje lo trae.
    const caja = () => document.getElementById('msgs');
    const ir = n => {
      if (st.sel !== x.c) return;
      if (!c._cargada || !document.querySelector('#msgs .rr-m')) { if (n < 40) setTimeout(() => ir(n + 1), 120); return; }
      let quieto = 0;
      const mo = new MutationObserver(() => { quieto = 0; });
      mo.observe(caja(), {childList: true});
      const revisa = k => { if (++quieto >= 3 || k > 20) { mo.disconnect(); if (st.sel === x.c && typeof crmIrAlMensaje === 'function') crmIrAlMensaje(x.i); } else setTimeout(() => revisa(k + 1), 60); };
      revisa(0);
    };
    ir(0);
  }
  document.getElementById('items').addEventListener('click', e => {
    const b = e.target.closest('[data-bm-c]'); if (!b) return;
    const x = (cache.get(qAct()) || []).find(y => String(y.c) === b.dataset.bmC && String(y.i) === b.dataset.bmI);
    if (x) abrir(x);
  });

  document.head.insertAdjacentHTML('beforeend', `<style>
#items .bm-h{padding:14px 14px 6px;font-size:12.5px;font-weight:600;color:#6b7280;letter-spacing:.01em}
#items .bm-h:first-child{padding-top:6px}
#items .bm-it{display:grid;gap:3px;width:100%;padding:10px 14px;border:0;border-radius:12px;background:none;text-align:left;font:inherit;color:inherit;cursor:pointer;animation:bm-entra .24s cubic-bezier(.23,1,.32,1) both;transition:background-color .16s cubic-bezier(.23,1,.32,1),scale .12s cubic-bezier(.23,1,.32,1)}
#items .bm-it:hover{background:#f5f6f8}
#items .bm-it:active{scale:.985}
#items .bm-it[aria-current="true"]{background:#fffbe6;box-shadow:inset 0 0 0 1px #f3e08a}
#items .bm-it + .bm-it{margin-top:2px}
@keyframes bm-entra{from{opacity:0;transform:translateY(4px)}}
.bm-l1{display:flex;align-items:baseline;gap:8px;min-width:0}
.bm-l1 b{font-size:14.5px;font-weight:600;color:#111827;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bm-l1 time{margin-left:auto;flex:none;font-size:12px;color:#6b7280}
.bm-fin{flex:none;font-size:11px;font-weight:500;color:#6b7280;background:#f1f5f9;border-radius:6px;padding:1px 6px}
.bm-l2{display:flex;align-items:center;gap:5px;min-width:0;font-size:13.5px;color:#4b5563}
.bm-tx{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bm-tx mark{background:rgba(255,210,31,.55);color:#17140F;border-radius:3px;padding:0 1px;font-weight:600}
.bm-nota{flex:none;font-size:11px;font-weight:600;color:#7a5a00;background:#fff8e1;border-radius:6px;padding:1px 6px}
.bm-ck{flex:none;width:16px;height:16px;fill:none;stroke:#9ca3af;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.bm-doc{width:14px;height:14px;vertical-align:-2px;margin-right:3px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.bm-carga{display:flex;align-items:center;gap:4px;padding:10px 14px;font-size:13px;color:#6b7280}
.bm-carga i{width:6px;height:6px;border-radius:50%;background:#c4c8cf;animation:bm-p 1s ease-in-out infinite}
.bm-carga i:nth-child(2){animation-delay:.15s}.bm-carga i:nth-child(3){animation-delay:.3s;margin-right:6px}
@keyframes bm-p{0%,100%{opacity:.35;transform:translateY(0)}50%{opacity:1;transform:translateY(-2px)}}
#q::-webkit-search-cancel-button,#q::-webkit-search-decoration{-webkit-appearance:none;appearance:none;display:none}
@media (prefers-reduced-motion:reduce){#items .bm-it,.bm-carga i{animation:none}}
</style>`);
})();
