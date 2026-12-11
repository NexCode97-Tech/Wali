/* Rediseño de Wali (maqueta «Wali en vivo», pasado a producción el 11 dic 2026): capa «informes». */
(function(){ const s = document.createElement('style'); s.dataset.rd = "informes"; s.textContent = "/* Informes · maqueta */\n:is(#page.infx,#page .infx)>h2,#page .enc-inf>h2{font-size:22px;font-weight:650;letter-spacing:-.01em;margin:0 0 14px}\n:is(#page.infx,#page .infx) .enc-tabs.ct-tabs{border:0;margin:0 0 18px;gap:4px}\n:is(#page.infx,#page .infx) .enc-tabs.ct-tabs button{border:0;margin:0;padding:0 16px!important;color:#5b5a63;font-weight:500}\n:is(#page.infx,#page .infx) .enc-tabs.ct-tabs button[aria-pressed=true]{color:#14142a;font-weight:600}\n:is(#page.infx,#page .infx)>.sub{margin:0 0 14px;font-size:13px}\n/* Cifras: una cápsula gris con las cuatro cifras en blanco, como las pestañas */\n:is(#page.infx,#page .infx) .kpis{gap:4px;padding:4px;border-radius:20px;background:#f3f2ee;margin-bottom:18px}\n:is(#page.infx,#page .infx) .kpi{border:0;border-radius:16px;background:#fff;padding:16px 18px 15px;box-shadow:0 1px 2px rgba(20,20,42,.04)}\n:is(#page.infx,#page .infx) .kpi span{font-size:12.5px;color:#76747f}\n:is(#page.infx,#page .infx) .kpi b{font-size:30px;font-weight:650;letter-spacing:-.02em;margin:8px 0 4px;line-height:1}\n:is(#page.infx,#page .infx) .kpi small{color:#8a8892}\n:is(#page.infx,#page .infx) .kpi small.ok{color:var(--green-ink)}:is(#page.infx,#page .infx) .kpi small.mal{color:var(--red-ink)}\n/* Tarjetas */\n:is(#page.infx,#page .infx) .two,:is(#page.infx,#page .infx) .enc-dos{gap:14px}\n:is(#page.infx,#page .infx) .card{border:1px solid rgba(20,20,42,.08);border-radius:20px;padding:20px 22px;background:#fff}\n:is(#page.infx,#page .infx) .card h3{font-size:15px;font-weight:600;margin:0 0 16px;display:flex;align-items:center;gap:8px}\n/* Barras con riel */\n:is(#page.infx,#page .infx) .bars{gap:12px}\n:is(#page.infx,#page .infx) .bars>div{grid-template-columns:minmax(0,170px) 1fr 36px;gap:14px;font-size:13.5px;color:#2b2a33}\n:is(#page.infx,#page .infx) .bars>div>span{display:flex;align-items:center;gap:10px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n:is(#page.infx,#page .infx) .inf-riel{display:block;height:10px;border-radius:99px;background:#f1f0ec;overflow:hidden}\n:is(#page.infx,#page .infx) .inf-riel>i{height:100%;border-radius:99px;background:#FFD21F;transform-origin:left center}\n:is(#page.infx,#page .infx) .bars em{font-weight:600;color:#14142a}\n:is(#page.infx,#page .infx) .bars>div[style*=cursor]{border-radius:10px;margin:-4px -8px;padding:4px 8px;transition:background .18s}\n@media (hover:hover){:is(#page.infx,#page .infx) .bars>div[style*=cursor]:hover{background:#faf9f6}}\n:is(#page.infx,#page .infx) .inf-av{width:28px;height:28px;font-size:10px}\n:is(#page.infx,#page .infx).inf-anim .inf-riel>i{animation:infBar .7s cubic-bezier(.23,1,.32,1) both}\n:is(#page.infx,#page .infx).inf-anim .bars>div:nth-child(2) i{animation-delay:.04s}:is(#page.infx,#page .infx).inf-anim .bars>div:nth-child(3) i{animation-delay:.08s}:is(#page.infx,#page .infx).inf-anim .bars>div:nth-child(4) i{animation-delay:.12s}:is(#page.infx,#page .infx).inf-anim .bars>div:nth-child(n+5) i{animation-delay:.16s}\n@keyframes infBar{from{transform:scaleX(.02)}to{transform:none}}\n@media (prefers-reduced-motion:reduce){:is(#page.infx,#page .infx).inf-anim .inf-riel>i{animation:infFade .2s ease both}@keyframes infFade{from{opacity:0}}}\n/* Tablas: banda gris como la de Plantillas */\n:is(#page.infx,#page .infx) table thead th{background:#f6f5f1;border:0;color:#5b5a63;font-weight:600;font-size:12px;padding:11px 12px}\n:is(#page.infx,#page .infx) table thead th:first-child{border-radius:12px 0 0 12px}:is(#page.infx,#page .infx) table thead th:last-child{border-radius:0 12px 12px 0}\n:is(#page.infx,#page .infx) table td{border-bottom:1px solid rgba(20,20,42,.06);padding:13px 12px}\n/* Filtros de Encuestas con el alto y fondo de la búsqueda */\n:is(#page.infx,#page .infx) .enc-filtros{gap:8px;margin-bottom:18px}\n:is(#page.infx,#page .infx) .enc-filtros .sel{height:42px;border-radius:14px;border:0;background:#f3f2ee;padding:0 14px;font-weight:500}\n@media (max-width:900px){:is(#page.infx,#page .infx) .two,:is(#page.infx,#page .infx) .enc-dos{grid-template-columns:minmax(0,1fr)}}\n@media (max-width:560px){\n  :is(#page.infx,#page .infx) .kpi{padding:14px}:is(#page.infx,#page .infx) .kpi b{font-size:26px}\n  :is(#page.infx,#page .infx) .card{padding:16px;border-radius:18px}\n  :is(#page.infx,#page .infx) .bars>div{grid-template-columns:minmax(0,120px) 1fr 28px;gap:10px}\n  :is(#page.infx,#page .infx) .enc-tabs.ct-tabs{display:flex}:is(#page.infx,#page .infx) .enc-tabs.ct-tabs button{flex:1;justify-content:center}\n  :is(#page.infx,#page .infx) .card:has(table){overflow-x:auto}\n}\n/* Barra segmentada (etapas) */\n.inf-seg-b{display:flex;gap:2px;height:14px;border-radius:99px;overflow:hidden;margin:4px 0 18px}\n.inf-seg-b i{min-width:6px;transform-origin:left center}\n.inf-ley{display:grid;gap:4px}\n.inf-ley-f{display:grid;grid-template-columns:10px minmax(0,1fr) auto 44px;align-items:center;gap:10px;font-size:13.5px;color:#2b2a33;padding:6px 8px;margin:0 -8px;border-radius:10px;transition:background .18s}\n@media (hover:hover){.inf-ley-f[style*=cursor]:hover{background:#faf9f6}}\n.inf-ley-f u{width:10px;height:10px;border-radius:3px}\n.inf-ley-f em{font-style:normal;font-weight:600;color:#14142a;font-variant-numeric:tabular-nums}\n.inf-ley-f small{color:#8a8892;text-align:right;font-variant-numeric:tabular-nums}\n/* Dona (pauta) */\n.inf-dona{display:grid;grid-template-columns:132px minmax(0,1fr);gap:24px;align-items:center}\n.inf-dona-g{position:relative;width:132px;height:132px}\n.inf-dona svg{width:100%;height:100%;transform:rotate(-90deg)}\n.inf-dona circle{fill:none;stroke-width:12;stroke-linecap:butt}\n.inf-dona circle.riel{stroke:#f1f0ec}\n.inf-dona-c{position:absolute;inset:0;display:grid;place-content:center;text-align:center}\n.inf-dona-c b{font-size:26px;font-weight:650;letter-spacing:-.02em;line-height:1}.inf-dona-c small{font-size:11.5px;color:#8a8892;margin-top:3px}\n/* Fichas (línea) */\n.inf-fichas{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}\n.inf-ficha{background:#faf9f6;border-radius:14px;padding:14px 16px;display:grid;gap:4px;transition:background .18s}\n@media (hover:hover){.inf-ficha[style*=cursor]:hover{background:#f3f2ee}}\n.inf-ficha span{font-size:13px;color:#5b5a63}.inf-ficha b{font-size:28px;font-weight:650;letter-spacing:-.02em;line-height:1.1}.inf-ficha small{font-size:12px;color:#8a8892}\n/* Columnas (hora de llegada) */\n.inf-cols{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:12px;align-items:end;height:170px}\n.inf-col{display:grid;grid-template-rows:auto 1fr auto;gap:6px;height:100%;text-align:center}\n.inf-col em{font-style:normal;font-weight:600;font-size:13px;color:#14142a}\n.inf-col-b{display:flex;align-items:flex-end;justify-content:center;background:#f6f5f1;border-radius:10px;overflow:hidden}\n.inf-col-b i{display:block;width:100%;background:#ffe58a;border-radius:4px 4px 0 0;transform-origin:bottom center}\n.inf-col.pico .inf-col-b i{background:#FFD21F}\n.inf-col span{font-size:12px;color:#76747f;white-space:nowrap}\n:is(#page.infx,#page .infx).inf-anim .inf-seg-b i{animation:infBar .7s cubic-bezier(.23,1,.32,1) both}\n:is(#page.infx,#page .infx).inf-anim .inf-col-b i{animation:infCol .7s cubic-bezier(.23,1,.32,1) both}\n:is(#page.infx,#page .infx).inf-anim .inf-col:nth-child(2) i{animation-delay:.05s}:is(#page.infx,#page .infx).inf-anim .inf-col:nth-child(3) i{animation-delay:.1s}:is(#page.infx,#page .infx).inf-anim .inf-col:nth-child(4) i{animation-delay:.15s}\n:is(#page.infx,#page .infx).inf-anim .inf-dona svg{animation:infDona .8s cubic-bezier(.23,1,.32,1) both}\n@keyframes infCol{from{transform:scaleY(.03)}to{transform:none}}\n@keyframes infDona{from{opacity:0;transform:rotate(-150deg) scale(.95)}to{opacity:1;transform:rotate(-90deg)}}\n@media (prefers-reduced-motion:reduce){:is(#page.infx,#page .infx).inf-anim :is(.inf-seg-b i,.inf-col-b i,.inf-dona svg){animation:infFade .2s ease both}}\n/* Celular: los parámetros de Difusiones y Plantillas. Resumen en cuadro gris con cifras en línea, secciones planas separadas por línea. */\n@media (max-width:560px){\n  :is(#page.infx,#page .infx) .kpis{display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:4px;border-radius:18px;background:#f3f2ee}\n  :is(#page.infx,#page .infx) .kpi{background:#fff;padding:12px 14px;border-radius:14px}\n  :is(#page.infx,#page .infx) .kpi b{font-size:20px;margin:4px 0 2px}\n  :is(#page.infx,#page .infx) .kpi span{font-size:12px}\n  :is(#page.infx,#page .infx) .two,:is(#page.infx,#page .infx) .enc-dos{gap:0}\n  :is(#page.infx,#page .infx) .card{border:0;border-top:1px solid rgba(20,20,42,.08);border-radius:0;padding:20px 0}\n  :is(#page.infx,#page .infx) .two>.card:first-child{border-top:0;padding-top:6px}\n  .inf-dona{grid-template-columns:104px minmax(0,1fr);gap:16px}.inf-dona-g{width:104px;height:104px}\n  .inf-cols{height:150px;gap:8px}\n}\n@media (max-width:560px){:is(#page.infx,#page .infx) .bars>div{grid-template-columns:minmax(0,148px) 1fr 26px}:is(#page.infx,#page .infx) .bars>div>span{text-overflow:ellipsis}}\n:is(#page.infx,#page .infx) .card.inf-c-cols{display:flex;flex-direction:column}:is(#page.infx,#page .infx) .inf-c-cols .inf-cols{flex:1;height:auto;min-height:170px}\n:is(#page.infx,#page .infx) .card.inf-c-fichas{display:flex;flex-direction:column}:is(#page.infx,#page .infx) .inf-c-fichas .inf-fichas{flex:1}:is(#page.infx,#page .infx) .inf-ficha{align-content:end}\n"; document.head.appendChild(s); })();
/* ── Informes · mismos componentes de Contactos y Plantillas (maqueta Wali en vivo) ── */
(function(){
  const ini = n => String(n || '?').trim().split(/\s+/).slice(0, 2).map(p => p[0]).join('').toUpperCase();
  let visto = '';
  /* Cada gráfica con la forma que pide su dato, no todas en barras. */
  const NS = 'http://www.w3.org/2000/svg';
  const filas = bs => [...bs.querySelectorAll(':scope>div')].map(f => ({n: (f.querySelector(':scope>span') || {}).textContent || '', v: +((f.querySelector('em') || {}).textContent || 0), c: (f.querySelector('i') || {style: {}}).style.background || '', f}));
  const nodo = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const pct = (v, t) => t ? Math.round(v / t * 100) + ' %' : '0 %';
  // Partes de un todo: una sola barra segmentada con su leyenda (etapas).
  function segmentada(bs){
    const d = filas(bs), t = d.reduce((a, x) => a + x.v, 0); if (!t) return;
    const w = nodo('div', 'inf-seg'), barra = nodo('div', 'inf-seg-b'), ley = nodo('div', 'inf-ley');
    d.forEach(x => {
      const s = nodo('i'); s.style.flexGrow = x.v; s.style.background = x.c || '#FFD21F'; s.title = `${x.n} · ${x.v}`; barra.append(s);
      const r = nodo('div', 'inf-ley-f'); ['data-f-etq', 'style', 'title'].forEach(a => x.f.hasAttribute(a) && r.setAttribute(a, x.f.getAttribute(a)));
      const p = nodo('u'); p.style.background = x.c || '#FFD21F'; r.append(p, nodo('span', null, x.n), nodo('em', null, String(x.v)), nodo('small', null, pct(x.v, t))); ley.append(r);
    });
    w.append(barra, ley); bs.replaceWith(w);
  }
  // Pocas categorías de un total: dona con el total al centro (pauta).
  const MARCA = n => /instagram/i.test(n) ? '#E1306C' : /facebook/i.test(n) ? '#1877F2' : null;
  function dona(bs){
    const d = filas(bs).map(x => Object.assign(x, {c: MARCA(x.n) || x.c})), t = d.reduce((a, x) => a + x.v, 0); if (!t) return;
    const w = nodo('div', 'inf-dona'), svg = document.createElementNS(NS, 'svg'), R = 42, L = 2 * Math.PI * R; svg.setAttribute('viewBox', '0 0 100 100');
    const base = document.createElementNS(NS, 'circle'); base.setAttribute('cx', 50); base.setAttribute('cy', 50); base.setAttribute('r', R); base.setAttribute('class', 'riel'); svg.append(base);
    let ac = 0; d.forEach(x => { const c = document.createElementNS(NS, 'circle'), largo = x.v / t * L, hueco = d.length > 1 ? 1.5 : 0;
      c.setAttribute('cx', 50); c.setAttribute('cy', 50); c.setAttribute('r', R); c.setAttribute('stroke', x.c || '#FFD21F');
      c.setAttribute('stroke-dasharray', `${Math.max(0, largo - hueco)} ${L}`); c.setAttribute('stroke-dashoffset', -ac); ac += largo;
      const tt = document.createElementNS(NS, 'title'); tt.textContent = `${x.n} · ${x.v}`; c.append(tt); svg.append(c); });
    const centro = nodo('div', 'inf-dona-c'); centro.append(nodo('b', null, String(t)), nodo('small', null, 'en total'));
    const g = nodo('div', 'inf-dona-g'); g.append(svg, centro);
    const ley = nodo('div', 'inf-ley'); d.forEach(x => { const r = nodo('div', 'inf-ley-f'), p = nodo('u'); p.style.background = x.c || '#FFD21F'; r.append(p, nodo('span', null, x.n), nodo('em', null, String(x.v)), nodo('small', null, pct(x.v, t))); ley.append(r); });
    w.append(g, ley); bs.replaceWith(w);
  }
  // Una cifra por línea: fichas con el número grande y su parte del total.
  function fichas(bs){
    const d = filas(bs); if (!d.length) return; const t = d.reduce((a, x) => a + x.v, 0);
    const w = nodo('div', 'inf-fichas');
    d.forEach(x => { const r = nodo('div', 'inf-ficha'); ['data-f-linea', 'style', 'title'].forEach(a => x.f.hasAttribute(a) && r.setAttribute(a, x.f.getAttribute(a)));
      r.append(nodo('span', null, x.n), nodo('b', null, String(x.v)), nodo('small', null, pct(x.v, t) + ' de las abiertas')); w.append(r); });
    bs.replaceWith(w);
  }
  // Franjas del día en orden: columnas verticales (hora de llegada).
  function columnas(bs){
    const d = filas(bs); if (!d.length) return; const m = Math.max(1, ...d.map(x => x.v)), top = d.find(x => x.v === m);
    const w = nodo('div', 'inf-cols');
    d.forEach(x => { const c = nodo('div', 'inf-col' + (x === top && x.v ? ' pico' : '')); c.title = `${x.n} · ${x.v}`;
      const b = nodo('div', 'inf-col-b'), i = nodo('i'); i.style.height = Math.max(4, Math.round(x.v / m * 100)) + '%'; b.append(i);
      c.append(nodo('em', null, String(x.v)), b, nodo('span', null, x.n.replace(/^(\d+) a (\d+)$/, '$1 a $2 h'))); w.append(c); });
    bs.replaceWith(w);
  }

  // Atención por estrellas: columnas de 1 a 5 que llenan la tarjeta.
  function estrellas(el){
    const eb = el.querySelector('.enc-barras'); if (!eb) return;
    const d = [...eb.querySelectorAll(':scope>div')].map(f => ({n: (f.querySelector('span') || {}).textContent || '', v: +((f.querySelector('em') || {}).textContent || 0)})).reverse();
    const m = Math.max(1, ...d.map(x => x.v)), top = d.find(x => x.v === m), w = nodo('div', 'inf-cols inf-est');
    d.forEach(x => { const c = nodo('div', 'inf-col' + (x === top && x.v ? ' pico' : '')); c.title = `${x.n} · ${x.v}`;
      const b = nodo('div', 'inf-col-b'), i = nodo('i'); i.style.height = Math.max(4, Math.round(x.v / m * 100)) + '%'; b.append(i);
      c.append(nodo('em', null, String(x.v)), b, nodo('span', null, x.n.replace(/ estrellas?$/, ' ★'))); w.append(c); });
    eb.replaceWith(w); const card = w.closest('.card'); if (card) card.classList.add('inf-c-cols');
  }
  function graficas(el){
    const cs = [...el.querySelectorAll(':scope>.two>.card')]; if (!cs.length) return;
    const tipo = c => (c.querySelector('h3') || {}).textContent || '';
    cs.forEach(c => { const bs = c.querySelector(':scope>.bars'); if (!bs || !bs.querySelector(':scope>div')) return; const h = tipo(c);
      if (/por etapa/.test(h)) { segmentada(bs); c.classList.add('inf-c-seg'); }
      else if (/por pauta/.test(h)) { dona(bs); c.classList.add('inf-c-dona'); }
      else if (/por línea/.test(h)) { fichas(bs); c.classList.add('inf-c-fichas'); }
      else if (/Hora de llegada/.test(h)) { columnas(bs); c.classList.add('inf-c-cols'); }
    });
  }

  function ajustar(el){
    el.classList.add('infx');
    // Pestañas: la cápsula de Contactos, deslizada por fx.js.
    const t = el.querySelector('.enc-tabs');
    if (t) { t.classList.add('ct-tabs'); t.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.getAttribute('aria-selected'))); }
    // Satisfacción vive en la pestaña Encuestas; en Conversaciones se repetía.
    if (st.infTab !== 'enc') el.querySelectorAll(':scope>.card').forEach(c => { if (c.querySelector('h3 svg')) c.remove(); });
    if (st.infTab !== 'enc') graficas(el); else estrellas(el);
    // Barras con riel; las del asesor con su círculo de iniciales.
    el.querySelectorAll('.bars').forEach((bs, k) => bs.querySelectorAll(':scope>div').forEach(f => {
      const i = f.querySelector(':scope>i'); if (!i || i.parentNode.classList.contains('inf-riel')) return;
      const r = document.createElement('b'); r.className = 'inf-riel'; i.replaceWith(r); r.append(i);
      if (k === 0 && st.infTab !== 'enc') { const s = f.querySelector(':scope>span'); if (s) { const sin = /^Sin asignar$/.test(s.textContent.trim()), nm = s.textContent.trim(); const a = document.createElement('span'); a.className = 'av inf-av'; if (sin) { a.style.background = '#e5e9f0'; a.style.color = '#6b7280'; a.textContent = '–'; } else { a.style.background = colorPersona(nm); a.append(document.createRange().createContextualFragment(fotoAv(fotoDe(nm), nm))); } s.prepend(a); } }
    }));
    // Las barras crecen solo al abrir la pestaña, no cuando la página se repinta sola.
    const clave = st.infTab || 'conv';
    el.classList.toggle('inf-anim', visto !== clave); visto = clave;
  }
  const P = paginaInformes;
  paginaInformes = function(el){ const r = P.apply(this, arguments); try { ajustar(el.querySelector('.enc-inf') || el); } catch (e) { console.error(e); } return r; };
  const R = render; render = function(){ const r = R.apply(this, arguments); const pg = document.getElementById('page'); if (pg && !pg.querySelector('.enc-tabs')) { pg.classList.remove('infx', 'inf-anim'); visto = ''; } return r; };
})();

