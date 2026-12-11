/* Rediseño de Wali (maqueta «Wali en vivo», pasado a producción el 11 dic 2026): capa «variables». */
(function(){ const s = document.createElement('style'); s.dataset.rd = "variables"; s.textContent = ".tn-vars{gap:10px}\n.vx-bt{display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 12px;border-radius:999px;border:1px solid #e4e2da;background:#fff;font:inherit;font-size:12.5px;font-weight:600;color:#1a1a1f;cursor:pointer;transition:background .15s,border-color .15s,transform .12s}\n.vx-bt:hover{background:#fffbe6;border-color:#f3d64e}\n.vx-bt:active{transform:scale(.97)}\n.vx-bt[aria-expanded=\"true\"]{background:#FFD21F;border-color:#FFD21F}\n.vx-h{font-size:12px;color:#8a8880}\n.vx-menu{position:fixed;z-index:9999;display:flex;flex-direction:column;background:#fff;border:1px solid #ecebe6;border-radius:14px;box-shadow:0 18px 40px -12px rgba(20,18,10,.22),0 2px 6px rgba(20,18,10,.06);overflow:hidden;animation:vx-in .2s cubic-bezier(.23,1,.32,1)}\n.vx-menu.sale{animation:vx-out .14s ease-in forwards}\n@keyframes vx-in{from{opacity:0;transform:translateY(-4px) scale(.97)}}\n@keyframes vx-out{to{opacity:0;transform:translateY(-4px) scale(.97)}}\n.vx-q{display:flex;align-items:center;gap:8px;margin:10px;padding:0 12px;height:38px;border:1px solid #ecebe6;border-radius:10px;color:#8a8880}\n.vx-q:focus-within{border-color:#0b0b10}\n.vx-q input{flex:1;border:0;outline:0;font:inherit;font-size:13.5px;background:none;color:#1a1a1f;min-width:0}\n.vx-l{overflow-y:auto;padding:0 6px 8px;overscroll-behavior:contain}\n.vx-g{font-size:11.5px;font-weight:600;color:#8a8880;padding:10px 8px 4px}\n.vx-av{margin:0 8px 4px;font-size:11.5px;color:#b45309}\n.vx-it{display:flex;align-items:flex-start;gap:10px;width:100%;padding:8px;border:0;border-radius:9px;background:none;text-align:left;font:inherit;cursor:pointer;transition:background .12s}\n.vx-it:hover,.vx-it:focus-visible{background:#faf9f6;outline:0}\n.vx-it code{flex:none;font-size:12px;font-family:ui-monospace,monospace;background:#FFF4C2;border-radius:6px;padding:2px 6px;color:#1a1a1f}\n.vx-it span{font-size:13px;color:#1a1a1f;line-height:1.35}\n.vx-it small{display:block;font-size:11.5px;color:#8a8880}\n.vx-nada{padding:16px;font-size:13px;color:#8a8880;text-align:center}\n.vx-nota{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:12px;padding:10px 12px;border-radius:12px;background:#faf9f6;font-size:13px;color:#5b5a55}\n@media (prefers-reduced-motion:reduce){.vx-menu,.vx-menu.sale{animation-duration:.01s}}\n@media (max-width:760px){#ov-x:has(.ct-hoja){padding:0!important}.ov>.dlg,#dlg-x.ct-hoja,.ov>[role=dialog]{animation:mv-sube .32s cubic-bezier(.22,1,.36,1)!important;border-radius:22px 22px 0 0!important}.ov.sale>.dlg,.ov.sale>#dlg-x.ct-hoja{animation:mv-baja .24s cubic-bezier(.4,0,1,1) forwards!important}}\n.vx-nota .btn.vx-ir{height:30px;padding:0 10px;font-size:12.5px;gap:7px}\n.vx-nota .btn.vx-ir svg{width:14px;height:14px}\n"; document.head.appendChild(s); })();
/* Catálogo de variables en Plantillas (botón «Variables» con buscador). */
(() => {
  const VARS = [
    ['Contacto', [
      ['nombre', 'Primer nombre del contacto', 'Laura'],
      ['apellido', 'Apellido del contacto', 'Gómez'],
      ['nombre_completo', 'Nombre y apellido', 'Laura Gómez'],
      ['telefono', 'Celular del contacto', '+57 310 456 7890'],
      ['correo', 'Correo del contacto', 'laura@correo.com'],
      ['ciudad', 'Ciudad del contacto', 'Medellín'],
      ['producto', 'Producto o servicio de interés', 'Blanqueamiento dental'],
      ['etapa', 'Etapa en la que va', 'En seguimiento'],
    ]],
    ['Asesor', [
      ['asesor', 'Nombre de quien lo atiende', 'Andrés'],
      ['asesor_completo', 'Nombre y apellido del asesor', 'Andrés Ruiz'],
    ]],
    ['Empresa', [
      ['empresa', 'Nombre de la empresa', 'Clínica Sonrisa'],
    ]],
    ['Fechas', [
      ['fecha_hoy', 'Fecha del día en que se envía', 'martes 8 de diciembre'],
      ['fecha_manana', 'Fecha del día siguiente', 'miércoles 9 de diciembre'],
      ['dia_semana', 'Día de la semana del envío', 'martes'],
      ['saludo', 'Buenos días, buenas tardes o buenas noches según la hora', 'buenos días'],
    ]],
    ['Se escriben al enviar', [
      ['fecha', 'Fecha de una cita o entrega', '12 de diciembre'],
      ['enlace', 'Un enlace para esa conversación', 'wali.link/pago'],
      ['monto', 'Un valor a cobrar', '$ 180.000'],
    ], true],
  ];
  if (typeof TP_EJ === 'object') VARS.forEach(([, l]) => l.forEach(([k, , ej]) => { TP_EJ[k] = ej; }));

  const BUSCA = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>';
  const LLAVE = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4c-2 0-3 1-3 3v2c0 1.5-1 2.5-2 3 1 .5 2 1.5 2 3v2c0 2 1 3 3 3M16 4c2 0 3 1 3 3v2c0 1.5 1 2.5 2 3-1 .5-2 1.5-2 3v2c0 2-1 3-3 3"/></svg>';
  const pinta = (el, h) => el.replaceChildren(document.createRange().createContextualFragment(h));
  let menu = null, q = '';

  function lista(){
    const f = q.trim().toLowerCase();
    return VARS.map(([g, l, aviso]) => {
      const it = l.filter(([k, d]) => !f || k.includes(f) || d.toLowerCase().includes(f));
      if (!it.length) return '';
      return `<div class="vx-g">${esc(g)}</div>${aviso ? '<p class="vx-av">No sirven en difusiones, ahí llegan vacías.</p>' : ''}`
        + it.map(([k, d, ej]) => `<button type="button" class="vx-it" data-vx="${k}"><code>{{${k}}}</code><span>${esc(d)}<small>Ej. ${esc(ej)}</small></span></button>`).join('');
    }).join('') || '<p class="vx-nada">Ninguna variable con ese nombre.</p>';
  }
  function colocar(){
    const b = document.querySelector('.vx-bt'); if (!menu || !b) return;
    const r = b.getBoundingClientRect(), w = Math.min(360, innerWidth - 24);
    const abajo = innerHeight - r.bottom - 12, arriba = r.top - 12;
    menu.style.width = w + 'px';
    menu.style.left = Math.max(12, Math.min(r.left, innerWidth - w - 12)) + 'px';
    if (abajo >= 300 || abajo >= arriba) { menu.style.top = r.bottom + 6 + 'px'; menu.style.bottom = ''; menu.style.maxHeight = Math.min(420, abajo) + 'px'; menu.style.transformOrigin = 'top left'; }
    else { menu.style.bottom = innerHeight - r.top + 6 + 'px'; menu.style.top = ''; menu.style.maxHeight = Math.min(420, arriba) + 'px'; menu.style.transformOrigin = 'bottom left'; }
  }
  function abrir(){
    q = ''; menu = document.createElement('div'); menu.className = 'vx-menu'; menu.setAttribute('role', 'listbox');
    pinta(menu, `<label class="vx-q">${BUSCA}<input type="search" placeholder="Buscar variable" aria-label="Buscar variable"></label><div class="vx-l">${lista()}</div>`);
    document.body.append(menu); colocar();
    document.querySelector('.vx-bt')?.setAttribute('aria-expanded', 'true');
    const i = menu.querySelector('input'); i.addEventListener('input', () => { q = i.value; pinta(menu.querySelector('.vx-l'), lista()); });
    if (matchMedia('(pointer:fine)').matches) i.focus({preventScroll: true});
  }
  function cerrar(){
    if (!menu) return; const m = menu; menu = null;
    document.querySelector('.vx-bt')?.setAttribute('aria-expanded', 'false');
    m.classList.add('sale'); m.addEventListener('animationend', () => m.remove(), {once: true}); setTimeout(() => m.remove(), 300);
  }
  function insertar(k){
    const ta = document.getElementById('t-b'), caja = document.querySelector('.tn-vars'); if (!ta || !caja) return;
    const b = document.createElement('button'); b.type = 'button'; b.dataset.var = k; b.hidden = true; caja.append(b); b.click(); b.remove();
  }
  function montar(){
    const c = document.querySelector('.tn-vars'); if (!c || c.querySelector('.vx-bt')) return;
    const cont = c.querySelector('.cont');
    [...c.children].forEach(x => { if (x !== cont) x.remove(); });
    const b = document.createElement('button'); b.type = 'button'; b.className = 'vx-bt'; b.setAttribute('aria-haspopup', 'listbox'); b.setAttribute('aria-expanded', 'false');
    pinta(b, `${LLAVE}Variables`);
    const h = document.createElement('span'); h.className = 'vx-h'; h.textContent = 'Datos que se llenan solos al enviar';
    c.prepend(b, h);
  }
  // En «Qué mensaje» de Nueva difusión: aclarar dónde se escribe.
  function nota(){
    const s = [...document.querySelectorAll('.df-tpls')][0]; if (!s || s.previousElementSibling?.classList.contains('vx-nota')) return;
    const p = document.createElement('div'); p.className = 'vx-nota';
    pinta(p, `<span>Los mensajes se escriben y se editan en Plantillas, con sus variables.</span><button type="button" class="btn vx-ir">${I("file")}Ir a Plantillas</button>`);
    s.before(p);
  }
  const R = render; render = function(){ const r = R.apply(this, arguments); if (menu && !document.querySelector('.vx-bt')) cerrar(); montar(); nota(); return r; };
  document.addEventListener('click', e => {
    const t = e.target;
    if (t.closest('.vx-ir')) { e.stopPropagation(); irA('plantillas'); return; }
    if (t.closest('.vx-bt')) { e.stopPropagation(); menu ? cerrar() : abrir(); return; }
    const it = t.closest('[data-vx]'); if (it) { e.stopPropagation(); insertar(it.dataset.vx); cerrar(); return; }
    if (menu && !t.closest('.vx-menu')) cerrar();
  }, true);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu) cerrar(); });
  addEventListener('resize', colocar); addEventListener('scroll', colocar, true);
  new MutationObserver(() => { montar(); nota(); }).observe(document.body, {childList: true, subtree: true});
})();

