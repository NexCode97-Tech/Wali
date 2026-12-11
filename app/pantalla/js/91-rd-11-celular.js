/* Rediseño de Wali (maqueta «Wali en vivo», pasado a producción el 11 dic 2026): capa «celular». */
(function(){ const s = document.createElement('style'); s.dataset.rd = "celular"; s.textContent = ".mvl-ic{display:none!important}\n@media (max-width:560px){\n  #page :is(.plx-fila,.dfx-fila){display:flex!important;flex-wrap:nowrap!important;gap:clamp(4px,1.5vw,8px)!important;align-items:center;margin:16px 0 14px!important}\n  #page :is(.plx-fila,.dfx-fila)>label.search{flex:1 1 auto!important;min-width:96px!important;max-width:none!important;height:44px;padding:0 10px 0 12px;border-radius:12px!important;border:1px solid var(--mv-linea)!important;background:#fff!important;flex-basis:auto!important}\n  #page :is(.plx-fila,.dfx-fila)>label.search input{font-size:15px}\n  #page :is(.plx-fila,.dfx-fila)>.ct-tabs,#page :is(.plx-fila,.dfx-fila)>.tp-linea{display:none!important}\n  #page .mvl-ic{display:grid!important}\n  /* El botón grande de crear se queda en escritorio; en celular crea el «+» de la barra. */\n  #page .tp-cab>.btn.pri,#page #b-dif{display:none!important}\n  /* Título con el tamaño y peso de Contactos */\n  #page :is(.tp-cab,.pg-h) h2{font-size:21.7px;font-weight:700}\n  #page .tp-costos{flex-wrap:wrap!important;overflow:visible!important;margin-right:0!important;padding-right:0!important}\n  /* Lista de plantillas en caja con borde, como la de Contactos */\n  #page .tp-lista{border:1px solid var(--mv-linea)!important;border-radius:16px!important;overflow:hidden;padding:0 14px!important}\n  #page .tp-lista>.tp-fila.th{display:none}\n  #page .tp-lista>.tp-fila:not(.th):first-of-type{border-top:0}\n}\n"; document.head.appendChild(s); })();
/* ── Celular: búsqueda, filtro y «+» en una sola fila, con las piezas de Contactos (mv-bus, mv-ic, mvOpciones) ── */
(function(){
  const crear = { plx: () => document.querySelector('#page [data-tp-nueva]'), dfx: () => document.getElementById('b-dif') };
  function barra(){
    const pg = document.getElementById('page'); if (!pg) return;
    pg.querySelectorAll(':scope .plx-fila, :scope .dfx-fila').forEach(f => {
      if (f.querySelector(':scope>.mvl-ic')) { estado(f); return; }
      const tipo = f.classList.contains('vvx-fila') ? 'vvx' : f.classList.contains('plx-fila') ? 'plx' : 'dfx', tabs = f.querySelector('.ct-tabs');
      const fil = document.createElement('button'); fil.type = 'button'; fil.className = 'mv-ic mvl-ic mvl-fil'; fil.setAttribute('aria-label', 'Filtros');
      fil.insertAdjacentHTML('beforeend', mvIc('filtros'));
      fil.addEventListener('click', () => {
        if (!tabs) return;
        const bs = [...tabs.querySelectorAll('button')];
        mvOpciones({titulo: 'Filtrar', actual: String(bs.findIndex(b => b.getAttribute('aria-pressed') === 'true')),
          opciones: bs.map((b, i) => { const n = b.querySelector('.n'); return {v: String(i), t: (b.firstChild && b.firstChild.textContent || b.textContent).replace(n ? n.textContent : '', '').trim(), n: n ? n.textContent : null}; }),
          alElegir: v => { const b = bs[+v]; if (b) b.click(); }});
      });
      const mas = document.createElement('button'); mas.type = 'button'; mas.className = 'mv-ic pri mvl-ic'; mas.setAttribute('aria-label', tipo === 'plx' ? 'Nueva plantilla' : 'Nueva difusión');
      mas.insertAdjacentHTML('beforeend', '<svg class="mv-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>');
      mas.addEventListener('click', () => { const b = crear[tipo](); if (b) b.click(); });
      const q = f.querySelector('label.search'), pz = tipo === 'vvx' ? [fil] : [fil, mas]; if (q) q.after(...pz); else f.append(...pz);
      estado(f);
    });
  }
  // El filtro se marca cuando hay uno distinto de «Todas», como en Contactos.
  function estado(f){ const t = f.querySelector('.ct-tabs'), b = f.querySelector('.mvl-fil'); if (!t || !b) return; const on = [...t.querySelectorAll('button')].findIndex(x => x.getAttribute('aria-pressed') === 'true') > 0; b.classList.toggle('on', on); }
  const R = render; render = function(){ const r = R.apply(this, arguments); try { barra(); } catch (e) { console.error(e); } return r; };
  new MutationObserver(() => { try { barra(); } catch (e) {} }).observe(document.getElementById('page'), {childList: true, subtree: true});
})();

