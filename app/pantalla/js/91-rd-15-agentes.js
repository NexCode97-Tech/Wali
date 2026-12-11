/* Rediseño de Wali (maqueta «Wali en vivo», pasado a producción el 11 dic 2026): capa «agentes». */
(function(){ const s = document.createElement('style'); s.dataset.rd = "agentes"; s.textContent = "/* Agentes IA · maqueta. Resumen y pestañas los da infx (inf.css); el editor, tn-* de Plantillas. */\n#page.agx .agx-av{width:24px;height:24px;font-size:9.5px}\n.agx-de{gap:4px}\n.agx-bot{flex:none;width:40px;height:40px;border-radius:12px;display:grid;place-items:center;color:#fff}\n.agx-bot .i{width:20px;height:20px}\n/* Lista de agentes en caja con borde, como Plantillas */\n.agx-lista{border:1px solid rgba(20,20,42,.08);border-radius:16px;overflow:hidden;background:#fff}\n.agx-fila{display:grid;grid-template-columns:40px minmax(150px,1.3fr) minmax(150px,1fr) 118px repeat(3,minmax(84px,.7fr)) 44px;align-items:center;gap:14px;padding:14px 18px;border-top:1px solid rgba(20,20,42,.06);transition:background .18s,opacity .2s}\n.agx-fila:first-child{border-top:0}\n@media (hover:hover){.agx-fila:hover{background:#fcfbf8}}\n.agx-fila.apagado .agx-bot{filter:grayscale(1);opacity:.55}\n.agx-nom{display:grid;gap:2px;min-width:0}.agx-nom b{font-weight:600;color:#14142a}.agx-nom small{font-size:12.5px;color:#8a8892}\n.agx-can{display:inline-flex;align-items:center;gap:8px;font-size:13px;color:#2b2a33;min-width:0}\n.agx-can .i{width:18px;height:18px;flex:none}\n.agx-c{display:grid;gap:1px;font-variant-numeric:tabular-nums}.agx-c b{font-size:15px;font-weight:650;color:#14142a}.agx-c small{font-size:12px;color:#8a8892}\n#page.agx .vv-est{display:inline-flex;align-items:center;gap:6px;height:26px;padding:0 10px;border-radius:99px;font-size:12.5px;font-weight:600;width:max-content}\n#page.agx .vv-est .est-dot{width:7px;height:7px;border-radius:50%;background:currentColor}\n.agx-res-c{display:flex;align-items:center;gap:14px}.agx-res-c>div{flex:1;display:grid;gap:3px}.agx-res-c b{font-weight:600}.agx-res-c small{font-size:12.5px;color:#5b5a63}\n.agx-res-c .btn{flex:none}\n#page.agx .agx-tabs{max-width:100%;overflow-x:auto;scrollbar-width:none}#page.agx .agx-tabs button{white-space:nowrap}\n.agx-veces{flex:none;font-size:12px;color:#8a8892;font-variant-numeric:tabular-nums}\n.agx-de{flex:1;display:inline-flex;align-items:center;min-width:180px}.agx-de small{margin-left:8px;font-size:12px;color:#8a8892}\n#page.agx .agx-mini{height:32px;padding:0 12px;border-radius:10px;font-size:12.5px}\n.agx-hecho{display:inline-flex;align-items:center;gap:5px;font-size:12.5px;font-weight:600;color:#167a3f}.agx-hecho .i{width:15px;height:15px}.agx-hecho.no{color:#8a8892}\n.agx-op{display:flex;align-items:center;gap:14px;padding:12px 0;border-top:1px solid rgba(20,20,42,.06)}\n.agx-op:first-of-type{border-top:0}.agx-op>div{flex:1;display:grid;gap:2px}.agx-op b{font-weight:600}.agx-op small{font-size:12.5px;color:#5b5a63}\n/* Mensaje del cliente en el celular: burbuja blanca a la izquierda */\n@keyframes agxMsj{from{opacity:0;transform:translateY(6px) scale(.98)}}\n/* Entradas solo la primera vez de cada vista */\n/* Tablet: cifras debajo del nombre */\n@media (max-width:1100px){\n  .agx-fila{grid-template-columns:40px minmax(0,1fr) auto 44px;grid-template-areas:\"b n e s\" \"b c c c\";row-gap:10px}\n  .agx-fila .agx-bot{grid-area:b;align-self:start}.agx-fila .agx-nom{grid-area:n}.agx-fila .vv-est{grid-area:e}.agx-fila .tg{grid-area:s}\n  .agx-fila .agx-can,.agx-fila .agx-c{display:none}\n  .agx-fila::after{content:none}\n}\n/* Celular */\n@media (max-width:560px){\n  .agx-leer,.agx-res-c{flex-direction:column;align-items:stretch}.agx-leer .btn,.agx-res-c .btn{width:100%;justify-content:center;height:44px}\n  .agx-fila{padding:14px}\n  .agx-cuentas b{font-size:16px}\n}\n#page.agx .agx-lg{width:34px;height:34px}\n#page.agx .agx-lg svg{width:19px;height:19px}\n#page.agx .agx-can .agc-mi svg{width:13px;height:13px}\n#page .agx-pend{display:inline-flex;align-items:center;margin-left:8px;padding:2px 8px;border-radius:999px;background:#fff3c4;color:#7a5a00;font-size:11px;font-weight:600;vertical-align:middle}\n.agx-fila{grid-template-columns:40px minmax(150px,1.3fr) minmax(150px,1fr) 118px repeat(2,minmax(96px,.7fr)) 44px}\n@media (max-width:1100px){.agx-fila{grid-template-columns:40px minmax(0,1fr) auto 44px}}\n#page.agx .agx-cuerpo{display:grid;gap:16px}\n#page.agx .agx-cuerpo .kpis{grid-template-columns:repeat(3,minmax(0,1fr))}\n@media (max-width:560px){#page.agx .agx-cuerpo .kpis{grid-template-columns:1fr}}\n"; document.head.appendChild(s); })();
/* Agentes IA en producción: la lista con el diseño de la maqueta, sobre AGENTES y CONV reales. Sin cifras inventadas. */
(function(){
  const pinta = (el, h) => el.replaceChildren(document.createRange().createContextualFragment(h));
  let visto = false;
  function lista(){
    const hoy = inicioDiaColombia(0), todas = new Set(), pasadas = new Set();
    const fila = a => { const t = AG_TPL[a.tpl] || AG_TPL.cero, cs = convsAgente(a, hoy), pas = cs.filter(pasadaAsesor).length, on = agListo(a), atiende = on && agAtiende(a), ks = canalesDeAgente(a);
      cs.forEach(c => { todas.add(c.id); if (pasadaAsesor(c)) pasadas.add(c.id); });
      const can = ks.length ? agLogo(ks[0], 'agc-mi') + esc(CANALES[ks[0]].n) + (ks.length > 1 ? ' y ' + (ks.length - 1) + ' más' : '') : '<span class="gris">Sin canales conectados</span>';
      return '<div class="agx-fila' + (on ? '' : ' apagado') + '" data-rdag-abrir="' + esc(a.id) + '" role="button" tabindex="0" aria-label="Editar ' + esc(a.nombre) + '">' +
        '<span class="agx-bot" style="background:' + t.c + '">' + I(t.ic) + '</span>' +
        '<div class="agx-nom"><b>' + esc(a.nombre) + '</b><small>' + esc(t.n) + '</small></div>' +
        '<span class="agx-can">' + can + '</span>' +
        '<span class="est vv-est ' + (atiende ? 'ok' : 'off') + '"><i class="est-dot"></i>' + (atiende ? 'Atendiendo' : on ? 'Sin canal' : 'Apagado') + '</span>' +
        '<span class="agx-c"><b>' + cs.length + '</b><small>conversaciones hoy</small></span>' +
        '<span class="agx-c"><b>' + (cs.length ? Math.round(pas / cs.length * 100) + ' %' : '·') + '</b><small>pasadas a un asesor</small></span>' +
        '<button type="button" class="tg" role="switch" aria-checked="' + on + '" aria-label="' + (on ? 'Apagar ' : 'Encender ') + esc(a.nombre) + '" data-ag-onoff="' + esc(a.id) + '"></button></div>'; };
    const filas = AGENTES.map(fila).join(''), enc = AGENTES.filter(a => agListo(a) && agAtiende(a)).length;
    return '<div class="kpis">' +
        '<div class="kpi"><span>Conversaciones hoy</span><b>' + todas.size + '</b><span>' + (enc === 1 ? 'con el agente encendido' : 'entre los ' + enc + ' agentes encendidos') + '</span></div>' +
        '<div class="kpi"><span>Pasadas a un asesor</span><b>' + pasadas.size + '</b><span>' + (todas.size ? Math.round(pasadas.size / todas.size * 100) + ' % de las de hoy' : 'todavía ninguna hoy') + '</span></div>' +
        '<div class="kpi"><span>Agentes encendidos</span><b>' + enc + '</b><span>de ' + AGENTES.length + ' creados</span></div></div>' +
      '<div class="agx-lista">' + filas + '</div>';
  }
  function pintar(){
    const pg = document.getElementById('page'); if (!pg) return;
    if (st.pagina !== 'agentes' || (st.agV && st.agV !== 'lista') || !AGENTES.length) { pg.classList.remove('agx', 'agx-anim'); return; }
    const tb = pg.querySelector('table.ag-tb'), caja = tb && tb.closest('.box2'); if (!caja) return;
    pg.classList.add('infx', 'agx'); pg.classList.toggle('agx-anim', !visto); visto = true;
    const f = document.createElement('div'); f.className = 'agx-cuerpo'; pinta(f, lista()); caja.replaceWith(f);
  }
  const abrir = id => { st.agId = id; st.agV = 'editor'; st.agEdit = false; agReiniciar(); render(); };
  document.getElementById('page').addEventListener('click', e => {
    if (st.pagina !== 'agentes') return; const r = e.target.closest('[data-rdag-abrir]');
    if (!r || e.target.closest('button')) return; e.stopPropagation(); abrir(r.dataset.rdagAbrir);
  }, true);
  document.getElementById('page').addEventListener('keydown', e => {
    if (st.pagina !== 'agentes' || (e.key !== 'Enter' && e.key !== ' ')) return; const r = e.target.closest && e.target.closest('[data-rdag-abrir]');
    if (!r || e.target !== r) return; e.preventDefault(); abrir(r.dataset.rdagAbrir);
  });
  const R = render; render = function(){ const x = R.apply(this, arguments); try { pintar(); } catch (er) { console.error(er); } return x; };
})();

