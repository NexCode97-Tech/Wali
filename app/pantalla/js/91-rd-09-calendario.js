/* Rediseño de Wali (maqueta «Wali en vivo», pasado a producción el 11 dic 2026): capa «calendario». */
(function(){ const s = document.createElement('style'); s.dataset.rd = "calendario"; s.textContent = ".cx-dos .fld{display:grid;gap:6px}\n.cx-campo{width:100%}\n.cx-campo .chev{margin-left:auto}\n.cx-campo span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.cx-ley{margin-left:auto;color:#9ca3af}\n.rcp-capa.sale .rcp-pop{animation:cx-sale .16s ease-in forwards}\n.rcp-capa.cel.sale .rcp-pop{animation:mv-baja .24s cubic-bezier(.4,0,1,1) forwards}\n.rcp-capa.sale .rcp-velo{animation:mv-apaga .24s ease-in forwards}\n@keyframes cx-sale{to{opacity:0;transform:translateY(-6px) scale(.96)}}\n.rcp-fr button:disabled{opacity:.4;cursor:default}\n/* v90 · hora libre editable */\n.rcp-pop.hora{padding-bottom:14px}\n.cx-reloj{display:flex;align-items:center;justify-content:center;gap:6px;margin:10px 0 4px}\n.cx-num{display:flex;flex-direction:column;align-items:center;gap:2px}\n.cx-num input{width:76px;height:64px;border:1px solid rgba(0,0,0,.08);border-radius:16px;background:#f7f6f2;text-align:center;font:inherit;font-size:34px;font-weight:650;letter-spacing:-.02em;font-variant-numeric:tabular-nums;color:#1d1b16;outline:none;caret-color:#e0a800;transition:border-color .15s ease,box-shadow .15s ease,background-color .15s ease}\n.cx-num input::placeholder{color:#c9c5ba}\n.cx-num input:focus{background:#fff;border-color:#f2c200;box-shadow:0 0 0 4px rgba(242,194,0,.18)}\n.cx-paso{width:44px;height:26px;display:grid;place-items:center;border:0;border-radius:9px;background:none;color:#8a867b;cursor:pointer;transition:background-color .15s ease,color .15s ease,transform .1s ease}\n.cx-paso:hover{background:#efeee8;color:#1d1b16}\n.cx-paso:active{transform:scale(.92)}\n.cx-paso svg{width:16px;height:16px}\n.cx-arr{transform:rotate(180deg)}\n.cx-sep{font-size:30px;font-weight:600;color:#b5b1a6;margin:0 1px;transform:translateY(-2px)}\n.cx-ap{display:flex!important;flex-direction:column;gap:3px;margin-left:8px;padding:3px;width:auto}\n.cx-ap button{height:29px;padding:0 12px;font-size:13px}\n.cx-msg{margin:10px 2px 12px;font-size:12.5px;line-height:1.45;color:#6b675e;text-align:center;transition:color .15s ease}\n.cx-msg.mal{color:#c2410c}\n.cx-listo{width:100%;height:42px;border-radius:12px;font-size:14px;font-weight:600;justify-content:center}\n.cx-listo[disabled]{opacity:.45;pointer-events:none}\n@media (max-width:759.98px){.cx-num input{width:88px;height:72px;font-size:38px}.cx-listo{height:48px}}\n.cx-rit{margin-top:12px}\n.cx-dura{display:flex;align-items:center;gap:8px;margin:0;font-size:12.5px;line-height:1.4;color:#6b675e}\n.cx-dura svg{width:15px;height:15px;flex:none}\n.cx-dura b{color:#2b2922;font-weight:600}\n"; document.head.appendChild(s); })();
/* Capa de maqueta · «Cuándo y por dónde»: Día y Hora con el calendario y las casillas de Recordatorios (rcp-*). */
(() => {
  const DS = ['lu', 'ma', 'mi', 'ju', 'vi', 'sá', 'do'];
  const MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const FR = {manana: ['Mañana', 0, 720], tarde: ['Tarde', 720, 1080], noche: ['Noche', 1080, 1440]};
  const pinta = (el, h) => el.replaceChildren(document.createRange().createContextualFragment(h));
  const cel = () => matchMedia('(max-width:759.98px)').matches;
  let capa = null, pick = '', mes = null, fr = null, dir = '';

  const dias = () => diasPermitidos();
  const diaDe = k => dias().find(x => x[0] === k);
  const horaTx = mi => { const h = Math.floor(mi / 60), m = mi % 60, h12 = h % 12 || 12; return [`${h12}${m ? ':' + String(m).padStart(2, '0') : ''}`, h < 12 ? 'a. m.' : 'p. m.']; };
  const largo = k => { const x = diaDe(k); return x ? x[1] : k; };
  const frDe = mi => Object.keys(FR).find(f => mi >= FR[f][1] && mi < FR[f][2]) || 'manana';

  function htmlDia(){
    const d = st.dif, ok = new Map(dias().map(x => [x[0], x])), [y, m] = mes;
    const w0 = (new Date(y, m, 1).getDay() + 6) % 7, n = new Date(y, m + 1, 0).getDate(), hoy = new Date(), kHoy = `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, '0')}-${String(hoy.getDate()).padStart(2, '0')}`;
    const cel2 = [];
    for (let i = 0; i < w0; i++) cel2.push('<span class="rcp-d vacia"></span>');
    for (let i = 1; i <= n; i++) {
      const k = `${y}-${String(m + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`, w = (w0 + i - 1) % 7, sirve = ok.has(k);
      const cls = ['rcp-d', sirve ? '' : 'pasado', k === kHoy ? 'hoy' : '', k === d.dia ? 'sel' : '', w > 4 ? 'finde' : ''].filter(Boolean).join(' ');
      cel2.push(`<button type="button" class="${cls}" data-cx-dia="${k}"${sirve ? '' : ' disabled'} aria-label="${esc(sirve ? ok.get(k)[1] : String(i))}"${k === d.dia ? ' aria-pressed="true"' : ''}><span>${i}</span><i></i></button>`);
    }
    const L = dias(), pri = L[0][0].slice(0, 7), ult = L[L.length - 1][0].slice(0, 7), este = `${y}-${String(m + 1).padStart(2, '0')}`;
    return `<div class="rcp-h"><b>${MES[m][0].toUpperCase() + MES[m].slice(1)} ${y}</b><span class="rcp-nav"><button type="button" data-cx-mes="-1" aria-label="Mes anterior"${este <= pri ? ' disabled' : ''}>${I('back')}</button><button type="button" data-cx-mes="1" aria-label="Mes siguiente"${este >= ult ? ' disabled' : ''}>${I('back', 'i rcp-sig')}</button></span></div>
      <div class="rcp-sem">${DS.map(x => `<span>${x}</span>`).join('')}</div><div class="rcp-grid ${dir}">${cel2.join('')}</div>
      <div class="rcp-pie"><span class="rcp-hoy"><i></i>Hoy</span><span class="cx-ley">En gris, no los permite la ley</span></div>`;
  }
  let hh = null, mm = null, ap = null;
  const hMin = () => (hh == null || mm == null || ap == null) ? null : (hh % 12 + (ap === 'pm' ? 12 : 0)) * 60 + mm;
  function estadoHora(){
    const x = diaDe(st.dif.dia), v = hMin(), ok = v != null && x && v >= x[2] && v < x[3];
    const [a1, b1] = horaTx(x[2]), [a2, b2] = horaTx(x[3]);
    return {ok, v, msg: v == null ? `Ese día se puede enviar entre las ${a1} ${b1} y las ${a2} ${b2}` : ok ? `Sale el ${largo(st.dif.dia).toLowerCase()} a las ${horaTx(v).join(' ')}` : `A esa hora no lo permite la ley. Elige entre las ${a1} ${b1} y las ${a2} ${b2}`};
  }
  const num = (k, v) => `<div class="cx-num"><button type="button" class="cx-paso" data-cx-paso="${k}:1" aria-label="Subir">${I('chev', 'i cx-arr')}</button><input data-cx-in="${k}" inputmode="numeric" maxlength="2" autocomplete="off" placeholder="--" aria-label="${k === 'h' ? 'Hora' : 'Minutos'}" value="${v == null ? '' : k === 'm' ? String(v).padStart(2, '0') : v}"><button type="button" class="cx-paso" data-cx-paso="${k}:-1" aria-label="Bajar">${I('chev', 'i')}</button></div>`;
  function htmlHora(){
    const d = st.dif, x = diaDe(d.dia); if (!x) return '';
    const e = estadoHora();
    return `<div class="rcp-hh"><button type="button" class="rcp-vdia" data-cx-volver="1">${I('calendar')}${esc(largo(d.dia))}</button></div>
      <div class="cx-reloj">${num('h', hh)}<span class="cx-sep">:</span>${num('m', mm)}
      <div class="rcp-seg cx-ap">${['am', 'pm'].map(k => `<button type="button" data-cx-ap="${k}" aria-pressed="${ap === k}">${k === 'am' ? 'a. m.' : 'p. m.'}</button>`).join('')}</div></div>
      <p class="cx-msg${e.v != null && !e.ok ? ' mal' : ''}">${esc(e.msg)}</p>
      <button type="button" class="btn pri cx-listo" data-cx-listo="1"${e.ok ? '' : ' disabled'}>Listo</button>`;
  }
  function refrescarHora(menos){
    const pop = capa && capa.querySelector('.rcp-pop.hora'); if (!pop) return;
    const ih = pop.querySelector('[data-cx-in=h]'), im = pop.querySelector('[data-cx-in=m]');
    if (menos !== 'h') ih.value = hh == null ? '' : hh;
    if (menos !== 'm') im.value = mm == null ? '' : String(mm).padStart(2, '0');
    pop.querySelectorAll('[data-cx-ap]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.cxAp === ap)));
    const e = estadoHora(), p = pop.querySelector('.cx-msg'); p.textContent = e.msg; p.classList.toggle('mal', e.v != null && !e.ok);
    pop.querySelector('[data-cx-listo]').disabled = !e.ok;
  }
  document.addEventListener('input', e => {
    const t = e.target; if (!(t instanceof HTMLInputElement) || !t.dataset.cxIn) return;
    t.value = t.value.replace(/\D/g, '').slice(0, 2); const n = t.value === '' ? null : +t.value;
    if (t.dataset.cxIn === 'h') { hh = n != null && n >= 1 && n <= 12 ? n : null; if (hh != null && t.value.length === 2 || n > 1) t.closest('.cx-reloj').querySelector('[data-cx-in=m]').focus(); }
    else mm = n != null && n <= 59 ? n : null;
    refrescarHora(t.dataset.cxIn);
  });
  document.addEventListener('keydown', e => {
    const t = e.target; if (!(t instanceof HTMLInputElement) || !t.dataset.cxIn) return;
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); paso(t.dataset.cxIn, e.key === 'ArrowUp' ? 1 : -1); }
    if (e.key === 'Enter') capa.querySelector('[data-cx-listo]').click();
  });
  function paso(k, s){
    if (k === 'h') hh = hh == null ? (s > 0 ? 1 : 12) : ((hh - 1 + s + 12) % 12) + 1;
    else mm = mm == null ? (s > 0 ? 0 : 59) : (mm + s + 60) % 60;
    refrescarHora();
  }
  function ubicar(){
    if (!capa || cel()) return;
    const a = document.querySelector(`[data-cx-abrir="${pick}"]`), pop = capa.querySelector('.rcp-pop'); if (!a || !pop) return;
    const r = a.getBoundingClientRect(), w = Math.max(280, Math.min(320, innerWidth - 24));
    let left = Math.min(Math.max(12, r.left), innerWidth - w - 12), top = r.bottom + 6; const alto = pop.offsetHeight;
    if (top + alto > innerHeight - 12 && r.top - alto - 6 > 12) top = r.top - alto - 6;
    pop.style.cssText = `width:${w}px;left:${left}px;top:${top}px;transform-origin:${Math.round(r.left + r.width / 2 - left)}px ${top < r.top ? '100%' : '0'}`;
  }
  function pintarPop(){
    if (!pick || !st.dif) return cerrar();
    if (!capa) { capa = document.createElement('div'); capa.className = 'rcp-capa'; document.body.append(capa); }
    capa.classList.toggle('cel', cel());
    pinta(capa, `${cel() ? '<div class="rcp-velo" data-cx-cerrar="1"></div>' : ''}<div class="rcp-pop ${pick}" role="dialog" aria-label="${pick === 'dia' ? 'Elegir el día' : 'Elegir la hora'}">${cel() ? '<span class="rcp-asa"></span>' : ''}${pick === 'dia' ? htmlDia() : htmlHora()}</div>`);
    dir = ''; ubicar();
    document.querySelectorAll('[data-cx-abrir]').forEach(b => b.classList.toggle('on', b.dataset.cxAbrir === pick));
  }
  function abrir(k){
    pick = k; const d = st.dif; if (k === 'hora') { if (d.horaUser && d.hora != null) { const v = +d.hora; hh = Math.floor(v / 60) % 12 || 12; mm = v % 60; ap = v >= 720 ? 'pm' : 'am'; } else hh = mm = ap = null; } const p = (d.dia || dias()[0][0]).split('-'); mes = [+p[0], +p[1] - 1]; fr = null;
    if (capa) { capa.remove(); capa = null; }
    pintarPop();
  }
  function cerrar(){
    pick = ''; document.querySelectorAll('[data-cx-abrir]').forEach(b => b.classList.remove('on'));
    if (!capa) return; const c = capa; capa = null;
    c.classList.add('sale'); setTimeout(() => c.remove(), 220);
  }
  const campos = () => {
    const d = st.dif, x = diaDe(d.dia), h = d.horaUser && d.hora != null ? horaTx(+d.hora).join(' ') : 'Elige la hora';
    return `<div class="fld">Día<button type="button" class="rcp-campo cx-campo${pick === 'dia' ? ' on' : ''}" data-cx-abrir="dia" aria-haspopup="dialog">${I('calendar')}<span>${esc(x ? x[1] : 'Elige el día')}</span>${I('chev', 'i chev')}</button></div>
      <div class="fld">Hora<button type="button" class="rcp-campo cx-campo${pick === 'hora' ? ' on' : ''}" data-cx-abrir="hora" aria-haspopup="dialog">${I('clock')}<span>${esc(h)}</span>${I('chev', 'i chev')}</button></div>`;
  };
  function ritmo(){
    const n = document.querySelector('#page .df-sec.ab .df-nota'); if (!n || !n.querySelector('[data-df-rit]')) return;
    const h = (n.textContent.match(/unas (\d+) h/) || [])[1] || '1';
    const box = document.createElement('div'); box.className = 'cx-rit';
    pinta(box, `<p class="cx-dura">${I('clock')}<span>Termina en unas <b>${h} h</b>. Solo se usan las horas que permite la Ley 2300.</span></p>`);
    n.replaceWith(box);
  }
  const base = difusion;
  difusion = function(){
    if (st.dif) st.dif.ritmo = 500;
    const r = base.apply(this, arguments), d = st.dif;
    if (d && d.horaUser && d.horaLibre != null && d.hora !== d.horaLibre) {
      const de = fmtMin(+d.hora), a = fmtMin(+d.horaLibre); d.hora = d.horaLibre;
      const w = document.createTreeWalker(document.getElementById('page'), NodeFilter.SHOW_TEXT); let n;
      while (n = w.nextNode()) if (n.nodeValue.includes(de)) n.nodeValue = n.nodeValue.split(de).join(a);
    }
    const dos = d && document.querySelector('#page .df-sec.ab [data-df-dia]')?.closest('.df-dos');
    if (dos) { pinta(dos, campos()); dos.classList.add('cx-dos'); if (capa) requestAnimationFrame(ubicar); ritmo(); }
    else if (pick) cerrar();
    return r;
  };
  document.addEventListener('click', e => {
    const t = e.target instanceof Element ? e.target : null; if (!t) return; const d = st.dif;
    const ab = t.closest('[data-cx-abrir]'); if (ab) { e.stopPropagation(); pick === ab.dataset.cxAbrir ? cerrar() : abrir(ab.dataset.cxAbrir); return; }
    if (!capa) return;
    if (t.closest('[data-cx-cerrar]')) { e.stopPropagation(); cerrar(); return; }
    if (!t.closest('.rcp-pop')) { cerrar(); return; }
    e.stopPropagation();
    let b;
    if (b = t.closest('[data-cx-mes]')) { const s = +b.dataset.cxMes; let [y, m] = mes; m += s; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } mes = [y, m]; dir = s > 0 ? 'ade' : 'atr'; pintarPop(); return; }
    if (b = t.closest('[data-cx-dia]')) { d.dia = b.dataset.cxDia; d.hora = d.horaLibre = null; d.horaUser = false; render(); abrir('hora'); return; }
    if (t.closest('[data-cx-volver]')) { const p = d.dia.split('-'); mes = [+p[0], +p[1] - 1]; pick = 'dia'; pintarPop(); return; }
    if (t.closest('[data-cx-in]')) return;
    if (b = t.closest('[data-cx-paso]')) { const [k, v] = b.dataset.cxPaso.split(':'); paso(k, +v); return; }
    if (b = t.closest('[data-cx-ap]')) { ap = b.dataset.cxAp; refrescarHora(); return; }
    if (t.closest('[data-cx-listo]')) { const e = estadoHora(); if (!e.ok) return; d.hora = d.horaLibre = String(e.v); d.horaUser = true; cerrar(); render(); return; }
  }, true);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && capa) cerrar(); });
  addEventListener('resize', ubicar); document.addEventListener('scroll', () => ubicar(), true);
})();

