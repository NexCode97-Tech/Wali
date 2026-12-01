/* ── Motion en los desplegables de la barra (maqueta aprobada «Motion en los desplegables», 30-nov). Los tres desplegables de la barra lateral (Mi bandeja,
   los integrantes de cada equipo y los grupos de etapas y etiquetas por equipo) se abrían y cerraban de golpe, y la
   flecha saltaba: nav() vuelve a dibujar la barra entera, así que la transición de la flecha nunca corría. Ahora, al
   abrir, los elementos bajan uno tras otro y empujan suave lo de abajo; al cerrar, se recogen antes de quitarse; la
   flecha gira en los dos sentidos. Con «reducir movimiento», solo aparecen y desaparecen con opacidad. ── */
(() => {
  const nav0 = document.querySelector('#app > .nav'); if (!nav0) return;
  const SALIDA = 'cubic-bezier(.23,1,.32,1)', ENTRA = 'cubic-bezier(.32,.72,0,1)';
  const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SUBS = '#principal li.sub, #equipos li.sub, #etiquetas li.bl-sub, #tags li.bl-sub';
  const TOGGLES = '#principal [data-nav="inbox"] .tw, [data-mj-abrir], [data-bl-grupo]';
  const clave = li => { const b = li.querySelector('button'); return (li.closest('ul') || {}).id + '|' + (b ? [...b.attributes].filter(a => a.name.startsWith('data-') && a.name !== 'data-wb-t').map(a => a.name + '=' + a.value).join('&') : li.textContent.trim()); };
  const claveBoton = b => b.matches('[data-mj-abrir]') ? 'mj:' + b.dataset.mjAbrir : b.matches('[data-bl-grupo]') ? 'bl:' + b.dataset.blGrupo : 'mb';
  // Elementos de un grupo: los que siguen a su encabezado hasta el próximo que no es del grupo.
  function hijosDe(t){
    if (t.matches('[data-bl-grupo]')) { const out = []; let x = t.closest('li').nextElementSibling; while (x && x.matches('li.bl-sub')) { out.push(x); x = x.nextElementSibling; } return out; }
    if (t.matches('[data-mj-abrir]')) { const out = []; let x = t.closest('li').nextElementSibling; while (x && x.matches('li.sub')) { out.push(x); x = x.nextElementSibling; } return out; }
    return [...document.querySelectorAll('#principal li.sub.mb-sub')];
  }
  const abierto = t => (t.matches('.tw') ? t.closest('button') : t).getAttribute('aria-expanded') === 'true';
  const flechaDe = t => t.matches('[data-bl-grupo]') ? t.querySelector('.bl-fl') : t.matches('[data-mj-abrir]') ? t.querySelector('svg') : t.closest('button').querySelector('.tw');

  // Cerrar: los elementos se recogen (alto, opacidad y un poco hacia arriba, del último al primero) y después corre el
  // clic de verdad, que los quita. Abrir: el clic corre de una vez y nav() los anima al aparecer.
  let dejar = false, ocupado = false;
  document.addEventListener('click', e => {
    if (dejar) return;
    const t0 = e.target.closest(TOGGLES); if (!t0) return;
    const t = t0;
    giro = { k: claveBoton(t.matches('.tw') ? t.closest('button') : t) };
    if (!abierto(t) || quieto()) return;
    const hijos = hijosDe(t); if (!hijos.length) return;
    e.preventDefault(); e.stopImmediatePropagation();
    if (ocupado) return; ocupado = true;
    const n = hijos.length, dur = 170;
    const anims = hijos.map((li, i) => {
      const h = li.getBoundingClientRect().height;
      li.style.overflow = 'hidden';
      return li.animate([{ height: h + 'px', opacity: 1, transform: 'none' }, { height: '0px', opacity: 0, transform: 'translateY(-4px)', marginTop: '0px', marginBottom: '0px' }], { duration: dur, delay: Math.min(60, (n - 1 - i) * 15), easing: SALIDA, fill: 'forwards' });
    });
    // La de los grupos cambia de dibujo (arriba/abajo); las de Mi bandeja y equipos giran con CSS (180° abierta).
    const f = flechaDe(t), bl = t.matches('[data-bl-grupo]');
    if (f) anims.push(f.animate([{ transform: bl ? 'rotate(0deg)' : 'rotate(180deg)' }, { transform: bl ? 'rotate(-180deg)' : 'rotate(0deg)' }], { duration: dur + 40, easing: SALIDA, fill: 'forwards' }));
    // El clic de verdad corre cuando termina la animación (no con un temporizador aparte).
    Promise.all(anims.map(a => a.finished.catch(() => {}))).then(() => { dejar = true; try { t.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window })); } finally { dejar = false; ocupado = false; } });
  }, true);

  // Abrir: tras nav(), los elementos nuevos de un grupo crecen desde 0 uno tras otro; la flecha gira.
  let giro = null;
  const navBase = nav;
  nav = function(){
    const antes = new Set([...document.querySelectorAll(SUBS)].map(clave));
    const r = navBase.apply(this, arguments);
    const g = giro; giro = null;
    if (!antes.size) return r;   // el primer dibujo no se anima
    const nuevos = [...document.querySelectorAll(SUBS)].filter(li => !antes.has(clave(li)));
    if (!nuevos.length || quieto()) { nuevos.forEach(li => li.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160 })); return r; }
    nuevos.forEach((li, i) => {
      const h = li.getBoundingClientRect().height;
      li.style.overflow = 'hidden';
      const a = li.animate([{ height: '0px', opacity: 0, transform: 'translateY(-6px)' }, { height: h + 'px', opacity: 1, transform: 'none' }], { duration: 260, delay: Math.min(120, i * 30), easing: ENTRA, fill: 'backwards' });
      a.onfinish = () => { li.style.overflow = ''; };
    });
    if (g) {
      const b = g.k === 'mb' ? document.querySelector('#principal [data-nav="inbox"]') : g.k.startsWith('mj:') ? document.querySelector(`[data-mj-abrir="${CSS.escape(g.k.slice(3))}"]`) : document.querySelector(`[data-bl-grupo="${CSS.escape(g.k.slice(3))}"]`);
      const f = b && (g.k === 'mb' ? b.querySelector('.tw') : b.querySelector('svg.bl-fl, svg'));
      // La flecha nueva ya viene apuntando hacia arriba: arranca de donde estaba.
      if (f) f.animate([{ transform: g.k.startsWith('bl:') ? 'rotate(180deg)' : 'rotate(0deg)' }, { transform: g.k.startsWith('bl:') ? 'rotate(0deg)' : 'rotate(180deg)' }], { duration: 260, easing: ENTRA });
    }
    return r;
  };
})();
