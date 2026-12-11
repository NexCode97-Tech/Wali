/* Rediseño de Wali (maqueta «Wali en vivo», pasado a producción el 11 dic 2026): capa «nombres». */
/* Nombres que dicen lo que hacen (9-dic): Flujos pasa a «Conversación automática»; Reglas automáticas se queda, con su propio ícono. */
(function(){
  const pg = document.getElementById('page'); let ocupado = false;
  const ic = (card, id) => { const u = card && card.querySelector('use[href="#i-flow"]'); if (u) u.setAttribute('href', '#i-' + id); };
  const arreglar = () => { if (ocupado) return; ocupado = true;
    pg.querySelectorAll('b,h2,h3,small,p,button.volver,span,div').forEach(el => {
      if (el.children.length > 1) return; const t = el.childNodes.length && el.lastChild.nodeType === 3 ? el.lastChild.nodeValue.trim() : '';
      if (t === 'Flujos') { el.lastChild.nodeValue = 'Conversación automática'; ic(el.closest('button,a,[data-ir],.ac,div'), 'chat'); }
      else if (t === 'Reglas automáticas') ic(el.closest('button,a,[data-ir],.ac,div'), 'swap');
      else if (/^\d+ activos? · lo que pasa antes de que el lead llegue al asesor$/.test(t)) el.lastChild.nodeValue = t.replace(/·.*/, '· saluda, pregunta el nombre y pasa el lead al asesor');
      else if (/^\d+ activas? · «si pasa esto, haz esto»$/.test(t)) el.lastChild.nodeValue = t.replace(/·.*/, '· cuando pasa algo en el CRM, hace una acción por dentro');
    });
    ocupado = false; };
  new MutationObserver(arreglar).observe(pg, {childList: true, subtree: true}); arreglar();
})();

