/* Rediseño de Wali (maqueta «Wali en vivo», pasado a producción el 11 dic 2026): capa «equipo». */
(function(){ const s = document.createElement('style'); s.dataset.rd = "equipo"; s.textContent = "/* Equipo en vivo · maqueta. Cifras y títulos los da infx (inf.css). */\n#page.vvx .pg-h h2{font-size:22px;font-weight:650;letter-spacing:-.01em}\n#page.vvx table.vivo{border-collapse:separate;border-spacing:0;font-size:13.5px}\n#page.vvx table.vivo td{vertical-align:middle;font-variant-numeric:tabular-nums;color:#2b2a33}\n#page.vvx .vv-p{display:flex;align-items:center;gap:10px}\n#page.vvx .vv-p b{font-weight:600;color:#14142a}\n#page.vvx .vv-av{width:32px;height:32px;font-size:12px}\n#page.vvx .vv-dot{position:absolute;right:-1px;bottom:-1px;width:10px;height:10px;border-radius:50%;border:2px solid #fff}\n.vv-dot.ok{background:#22c55e}.vv-dot.med{background:#f59e0b}.vv-dot.off{background:#c4c8d0}\n#page.vvx .vv-est{display:inline-flex;align-items:center;gap:6px;height:26px;padding:0 10px;border-radius:99px;font-size:12.5px;font-weight:600}\n#page.vvx .vv-est .est-dot{width:7px;height:7px}\n.vv-est.ok{background:#e9f8ef;color:#167a3f}.vv-est.med{background:#fff4dd;color:#9a5b00}.vv-est.off{background:#f1f2f4;color:#6b7280}\n#page.vvx .vv-mal{color:#c0262d;font-weight:650}\n#page.vvx .vv-acc .btn{height:36px;border-radius:12px;border:1px solid rgba(20,20,42,.1);background:#fff;font-weight:500;transition:background .18s,transform .12s}\n@media (hover:hover){#page.vvx .vv-acc .btn:not([disabled]):hover{background:#faf9f6}}\n#page.vvx .vv-acc .btn:active{transform:scale(.97)}\n#page.vvx .vv-fila{transition:background .18s}\n@media (hover:hover){#page.vvx .vv-fila:hover td{background:#fcfbf8}}\n#page.vv-anim .vv-fila{animation:vvIn .4s cubic-bezier(.23,1,.32,1) both}\n#page.vv-anim .vv-fila:nth-child(2){animation-delay:.04s}#page.vv-anim .vv-fila:nth-child(3){animation-delay:.08s}#page.vv-anim .vv-fila:nth-child(n+4){animation-delay:.12s}\n@keyframes vvIn{from{opacity:0;transform:translateY(6px)}}\n@media (prefers-reduced-motion:reduce){#page.vv-anim .vv-fila{animation:infFade .2s ease both}}\n/* Celular: lista en caja con borde como Contactos, cada persona una fila con sus cifras debajo */\n@media (max-width:760px){\n  #page.vvx table.vivo,#page.vvx table.vivo tbody{display:block}\n  #page.vvx table.vivo thead{display:none}\n  #page.vvx table.vivo tbody{border:1px solid var(--mv-linea,#e5e9f0);border-radius:16px;overflow:hidden}\n  #page.vvx .vv-fila{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px 8px;padding:14px;border-top:1px solid var(--mv-linea,#e5e9f0)}\n  #page.vvx .vv-fila:first-child{border-top:0}\n  #page.vvx .vv-fila td{border:0!important;padding:0!important;background:none!important}\n  #page.vvx .vv-fila td.vv-nom{grid-column:1/3;align-self:center}\n  #page.vvx .vv-fila td:nth-child(2){grid-column:3;justify-self:end;align-self:center}\n  #page.vvx .vv-fila td:nth-child(n+3):not(.vv-acc){display:grid;gap:2px;font-weight:650;font-size:15px;color:#14142a}\n  #page.vvx .vv-fila td:nth-child(n+3):not(.vv-acc)::before{content:attr(data-t);font-size:11.5px;font-weight:400;color:#8a8892}\n  #page.vvx .vv-fila td.vv-mal{color:#c0262d}\n  #page.vvx .vv-fila td.vv-acc{grid-column:1/-1;text-align:left!important}\n  #page.vvx .vv-acc .btn{width:100%;justify-content:center;height:44px}\n}\n#page.vvx .vv-acc .btn[disabled]{opacity:.45;cursor:default}\n#page.vvx table.vivo td.vv-mal{color:#c0262d!important}\n\n"; document.head.appendChild(s); })();
/* ── Equipo en vivo · mismos componentes de Informes y Plantillas (maqueta Wali en vivo) ── */
(function(){
  const ini = n => String(n || '?').trim().split(/\s+/).slice(0, 2).map(p => p[0]).join('').toUpperCase();
  const tono = {'En línea': 'ok', 'Ocupada': 'med', 'Ausente': 'off', 'Desconectado': 'off'};
  let visto = false;

  // Barra de Contactos: búsqueda (label.search) y pestañas por estado (ct-tabs); en celular mvl.js la vuelve una fila con el botón de filtros.
  let q = '', fe = 'Todos';
  const pinta = (el, h) => el.replaceChildren(document.createRange().createContextualFragment(h));
  function filtrar(){
    const tb = document.querySelector('#page>table.vivo'); if (!tb) return; const n = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    tb.querySelectorAll('tbody tr.vv-fila').forEach(tr => { const nom = tr.querySelector('.vv-p b'), est = tr.dataset.est; tr.hidden = !((!q || n(nom ? nom.textContent : '').includes(n(q))) && (fe === 'Todos' || est === fe)); });
    document.querySelectorAll('#page .vvx-fila .ct-tabs button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.e === fe)));
  }
  function barra(){
    const pg = document.getElementById('page'), tb = pg && pg.querySelector(':scope>table.vivo'); if (!tb || pg.querySelector(':scope>.vvx-fila')) { filtrar(); return; }
    const filas = [...tb.querySelectorAll('tbody tr.vv-fila')], cuenta = e => filas.filter(t => e === 'Todos' || t.dataset.est === e).length;
    const f = document.createElement('div'); f.className = 'ct-fila plx-fila vvx-fila';
    const l = document.createElement('label'); l.className = 'search plx-q'; pinta(l, I('search'));
    const i = document.createElement('input'); i.type = 'search'; i.placeholder = 'Buscar asesor'; i.value = q; i.setAttribute('aria-label', 'Buscar asesor');
    i.addEventListener('input', () => { q = i.value; filtrar(); }); l.append(i);
    const t = document.createElement('div'); t.className = 'ct-tabs'; t.setAttribute('role', 'group');
    ['Todos', 'En línea', 'Ocupada', 'Ausente', 'Desconectado'].forEach(e => { const b = document.createElement('button'); b.type = 'button'; b.dataset.e = e; b.append(e + ' '); const s = document.createElement('span'); s.className = 'n'; s.textContent = cuenta(e); b.append(s); b.addEventListener('click', () => { fe = e; filtrar(); }); t.append(b); });
    f.append(l, t); tb.before(f); filtrar();
  }
  function ajustar(){
    const pg = document.getElementById('page'), tb = pg && pg.querySelector(':scope>table.vivo'); if (!tb || tb.dataset.vvx) return;
    tb.dataset.vvx = '1'; pg.classList.add('infx', 'vvx');
    pg.classList.toggle('vv-anim', !visto); visto = true;
    const tit = [...tb.querySelectorAll('thead th')].map(th => th.textContent);
    tb.querySelectorAll('tbody tr').forEach(tr => {
      const td = [...tr.children]; if (td.length < 8) return;
      tr.classList.add('vv-fila'); tr.dataset.est = (td[1].textContent || '').trim();
      td.forEach((c, i) => { if (tit[i]) c.dataset.t = tit[i]; });
      // Miembro con su círculo de iniciales y el punto de estado encima.
      const est = (td[1].textContent || '').trim(), nom = td[0].textContent.trim();
      const p = document.createElement('div'); p.className = 'vv-p';
      const a = document.createElement('span'); a.className = 'av vv-av'; a.style.background = colorPersona(nom); a.append(document.createRange().createContextualFragment(fotoAv(fotoDe(nom), nom)));
      const d = document.createElement('i'); d.className = 'vv-dot ' + (tono[est] || 'off'); a.append(d);
      const b = document.createElement('b'); b.textContent = nom; p.append(a, b); td[0].replaceChildren(p); td[0].classList.add('vv-nom');
      // Estado como píldora; «sin responder» alto en rojo suave.
      const s = td[1].querySelector('.est'); if (s) s.className = 'est vv-est ' + (tono[est] || 'off');
      if (td[3].getAttribute('style')) { td[3].removeAttribute('style'); td[3].classList.add('vv-mal'); }
      td[7].classList.add('vv-acc');
    });
  }
  const R = render; render = function(){ const r = R.apply(this, arguments); const pg = document.getElementById('page'); if (pg && !pg.querySelector(':scope>table.vivo')) { pg.classList.remove('vvx', 'vv-anim'); visto = false; } try { ajustar(); barra(); } catch (e) { console.error(e); } return r; };
})();

