/* Rediseño de Wali (maqueta «Wali en vivo», pasado a producción el 11 dic 2026): capa «whop». */
(function(){ const s = document.createElement('style'); s.dataset.rd = "whop"; s.textContent = "#lk .wh-l{display:inline-grid;place-items:center;width:16px;height:16px;margin-right:6px;vertical-align:-3px}#lk .wh-l svg{width:16px;height:16px}\n#lk .wh-p{display:block;font-size:11.5px;font-weight:400;color:var(--ink3)}\n#lk .wh-sacar{display:flex;flex-direction:column;align-items:flex-start;gap:2px;text-align:left;border:1px dashed #fdba74;border-radius:10px;background:#fff7ed;padding:8px 10px;cursor:pointer;font:inherit;transition:background .15s,transform .12s}\n#lk .wh-sacar:hover{background:#ffedd5}#lk .wh-sacar:active{transform:scale(.97)}#lk .wh-sacar[disabled]{opacity:.7;cursor:progress}\n#lk .wh-s{font-style:normal;font-size:11px;font-weight:600;color:#c2410c}\n@media (prefers-reduced-motion:reduce){#lk .wh-sacar{transition:none}}\n"; document.head.appendChild(s); })();
/* Whop de cada empresa (11-dic): tarjeta en Integraciones y «Sacar mi enlace» en Mis enlaces de pago del chat.
   El servidor está en src/services/crm/whopIntegracion.ts. */
(function(){
  INTEG_UI.whop = {logo: '<svg viewBox="-1 -10 45 45" aria-hidden="true"><path fill="#FA4616" d="M6.29654 0.0205078C3.70387 0.0205078 1.92397 1.15863 0.565903 2.45194C0.565903 2.45194 0.0206171 2.96927 0.0309055 2.98996L5.71011 8.70125L11.3893 2.98996C10.309 1.50006 8.28221 0.0205078 6.29654 0.0205078Z"/><path fill="#FA4616" d="M20.3194 0.0205078C17.7267 0.0205078 15.9468 1.16897 14.5888 2.45194C14.5888 2.45194 14.0949 2.95892 14.0641 2.98996L7.04736 10.0463L12.7163 15.7472L25.4019 2.98996C24.3216 1.50006 22.2948 0.0205078 20.3194 0.0205078Z"/><path fill="#FA4616" d="M34.3738 0.0205078C31.7811 0.0205078 30.0012 1.16897 28.6431 2.45194C28.6431 2.45194 28.1287 2.95893 28.1081 2.98997L14.0645 17.1026L15.546 18.5925C17.8403 20.8998 21.6059 20.8998 23.9105 18.5925L39.4357 2.98997C38.3657 1.50006 36.3594 0.0205078 34.3738 0.0205078Z"/></svg>',
    cat: 'Pagos', ayuda: 'Con una clave de API de tu empresa en Whop', para: 'Tus asesores sacan enlaces de pago y los pagos llegan solos',
    pasos: ['En Whop, entra a tu panel, Developer, y crea una clave de API de la empresa.', 'Dale permisos de planes, pagos, configuraciones de pago y webhooks.', 'Pega aquí la clave y el id de tu empresa (empieza por biz_, lo ves en la dirección del panel).']};
  const WH = {et: ''};
  const etapas = () => { const vistos = new Set(); return (typeof ETQ !== 'undefined' ? ETQ : []).filter(e => !vistos.has(e[0]) && vistos.add(e[0])); };
  function selEtapa(){
    const ops = [['', 'Sigue en su etapa', '#cbd5e1'], ...etapas().map(e => [e[0], e[0], e[1] || '#cbd5e1'])];
    const act = ops.find(o => o[0] === WH.et) || ops[0];
    return '<div class="mc-campo" id="wh-et"><span>Al pagar, el contacto pasa a</span><div class="dd dsel mc-dd" style="position:relative"><button type="button" class="sel" data-dsel-open="1"><span class="mc-pt" style="background:' + act[2] + '"></span><span style="flex:1;text-align:left">' + esc(act[1]) + '</span>' + I('chev') + '</button><div class="menu" hidden>' +
      ops.map(([v, l, c]) => '<button type="button" data-wh-et="' + esc(v) + '" aria-selected="' + (v === WH.et) + '"><span class="mc-pt" style="background:' + c + '"></span>' + esc(l) + (v === WH.et ? I('check') : '') + '</button>').join('') + '</div></div></div>';
  }
  function dialogo(){
    const s = (INTEG.lista || []).find(x => x.id === 'whop') || {}, u = INTEG_UI.whop;
    abrirDialogo('<div class="ig-dcab"><span class="ig-logo">' + integLogo('whop') + '</span><div><h3>Conectar Whop</h3><span>' + esc(u.para) + '</span></div></div>' +
      '<div class="ig-pasos">' + u.pasos.map((p, i) => '<span class="ig-paso"><i>' + (i + 1) + '</i>' + esc(p) + '</span>').join('') + '</div>' +
      '<div class="ig-f"><label>Clave de API<input id="wh-clave" type="password" placeholder="Pégala aquí" autocomplete="new-password" spellcheck="false"></label><label>Id de la empresa<input id="wh-emp" placeholder="biz_…" autocomplete="off" spellcheck="false"></label>' + selEtapa() + '</div>' +
      '<p class="ig-nota">' + I('lock') + 'La clave se guarda cifrada y no se vuelve a mostrar. Wali crea en tu Whop el aviso de pagos para saber cuándo un contacto pagó.' + (s.conectado ? ' Volver a conectar reemplaza la clave y el aviso.' : '') + '</p>' +
      '<div class="ft2"><button type="button" class="btn" data-cerrar-dlg="1">Cancelar</button><button type="button" class="btn pri" data-wh-guardar="1">' + I('link') + 'Conectar</button></div>', 'dlg-per dlg-ig');
    setTimeout(() => { const x = document.getElementById('wh-clave'); if (x) x.focus(); }, 30);
  }
  document.getElementById('page').addEventListener('click', e => {
    if (st.pagina !== 'cfg-integraciones' || !e.target.closest('[data-integ-conectar="whop"]')) return;
    e.stopImmediatePropagation(); WH.et = ''; dialogo();
  }, true);
  document.getElementById('ov-x').addEventListener('click', e => {
    const o = e.target.closest('[data-wh-et]');
    if (o) { WH.et = o.dataset.whEt; const c = document.getElementById('wh-et'); if (c) { c.insertAdjacentHTML('beforebegin', selEtapa()); c.remove(); } return; }
    const g = e.target.closest('[data-wh-guardar]'); if (!g) return;
    const clave = (document.getElementById('wh-clave') || {}).value || '', emp = (document.getElementById('wh-emp') || {}).value || '';
    if (!clave.trim() || !emp.trim()) { toast('Escribe la clave de API y el id de la empresa'); return; }
    g.disabled = true; g.textContent = 'Conectando…';
    crmApi('POST', '/crm/integraciones/whop', {clave: clave.trim(), empresa: emp.trim(), etapa: WH.et})
      .then(r => { INTEG.lista = Array.isArray(r.integraciones) ? r.integraciones : INTEG.lista; PL.lista = null; cerrarDialogo(); render(); toast('Whop quedó conectado. Tus asesores ya ven tus planes en Mis enlaces de pago.'); })
      .catch(err => { g.disabled = false; g.innerHTML = I('link') + 'Conectar'; toast(err.message); });
  });

  /* Mis enlaces de pago: los planes de Whop arriba, cada uno con «Sacar mi enlace». */
  const PL = {lista: null, cargando: false, sinConexion: false};
  const plata = p => p.precio == null ? '' : p.moneda + ' ' + Number(p.precio).toLocaleString('es-CO', {maximumFractionDigits: 2}) + (p.tipo === 'recurrente' ? (p.dias === 365 ? ' al año' : p.dias === 30 || p.dias === 31 ? ' al mes' : ' cada ' + p.dias + ' días') : '');
  function grupo(){
    const b = document.getElementById('lk-b'); if (!b || PL.sinConexion) return;
    const viejo = b.querySelector('.wh-g'); if (viejo) viejo.remove();
    if (!PL.lista) { if (!PL.cargando) cargar(); return; }
    if (!PL.lista.length) return;
    const q = norm((document.getElementById('lk-q') || {}).value || '');
    const l = PL.lista.filter(p => !q || norm(p.titulo + ' ' + p.producto).includes(q)); if (!l.length) return;
    const d = document.createElement('div'); d.className = 'wh-g';
    d.append(document.createRange().createContextualFragment('<div class="lkg"><span class="wh-l">' + INTEG_UI.whop.logo + '</span>Whop</div>' + l.map(p =>
      '<div class="prod"><div class="pn">' + esc(p.titulo) + (p.producto && p.producto !== p.titulo ? '<small class="wh-p">' + esc(p.producto) + '</small>' : '') + '</div><div class="pm"><button type="button" class="wh-sacar" data-wh-plan="' + esc(p.id) + '"><b>' + esc(plata(p) || 'Ver precio en Whop') + '</b><em class="wh-s">Sacar mi enlace</em></button></div></div>').join('')));
    b.prepend(d);
  }
  function cargar(){
    PL.cargando = true;
    crmApi('GET', '/crm/pagos-whop/planes').then(r => { PL.lista = (r && r.planes) || []; })
      .catch(() => { PL.sinConexion = true; }).finally(() => { PL.cargando = false; grupo(); });
  }
  const AE = abrirEnlaces; abrirEnlaces = function(){ const r = AE.apply(this, arguments); try { grupo(); } catch (er) { console.error(er); } return r; };
  document.getElementById('lk').addEventListener('click', e => {
    const b = e.target.closest('[data-wh-plan]'); if (!b) return; e.stopPropagation();
    const c = CONV.find(x => x.id === st.sel), p = (PL.lista || []).find(x => x.id === b.dataset.whPlan); if (!c || !p || b.disabled) return;
    if (!c.contactoId) { toast('Guarda primero el contacto para sacar su enlace'); return; }
    b.disabled = true; const s = b.querySelector('.wh-s'); if (s) s.textContent = 'Sacando el enlace…';
    crmApi('POST', '/crm/pagos-whop/enlace', {plan: p.id, contacto: c.contactoId}).then(r => {
      st.adj = {p: p.titulo, m: 'Whop', pr: plata(p), url: r.url};
      const adj = document.getElementById('adj');
      adj.replaceChildren(document.createRange().createContextualFragment(I('link') + '<span>' + esc(p.titulo) + '<small>Whop · ' + esc(plata(p)) + ' · enlace de ' + esc(yo) + '</small></span><button type="button" id="adj-x" aria-label="Quitar enlace">' + I('x') + '</button>'));
      adj.hidden = false; document.getElementById('lk').hidden = true;
      if (!ta.value.trim()) ta.value = 'Aquí tienes el enlace de pago de ' + p.titulo + ':';
      ta.focus();
    }).catch(err => toast(err.message)).finally(() => { b.disabled = false; if (s) s.textContent = 'Sacar mi enlace'; });
  }, true);
})();

