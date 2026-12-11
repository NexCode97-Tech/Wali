/* Rediseño de Wali (maqueta «Wali en vivo», pasado a producción el 11 dic 2026): capa «indicador». */
// Píldora amarilla que se desliza a la opción activa de la barra lateral
(function(){
  var ult=null,raf=0;
  function mover(){raf=0;var ul=document.getElementById('principal');if(!ul)return;
    var ind=ul.querySelector(':scope>.nav-ind');if(!ind){ind=document.createElement('li');ind.className='nav-ind';ind.setAttribute('aria-hidden','true');ul.prepend(ind);if(ult){ind.style.transition='none';ind.style.transform='translateY('+ult.y+'px)';ind.style.height=ult.h+'px';ind.style.width=ult.w+'px';ind.style.left=ult.x+'px';ind.style.opacity='1';ind.offsetHeight;ind.style.transition='';}}
    var act=[].slice.call(ul.querySelectorAll('li:not([hidden])>button[aria-current=true]')).filter(function(b){return b.offsetParent&&!(b.dataset.nav==='inbox'&&b.getAttribute('aria-expanded')==='true')}).pop();
    if(!act){ind.style.opacity='0';return;}
    var r=act.getBoundingClientRect(),u=ul.getBoundingClientRect(),p={y:r.top-u.top+ul.scrollTop,h:r.height,w:r.width,x:r.left-u.left};
    if(ult&&ult.y===p.y&&ult.h===p.h&&ult.w===p.w&&ind.style.opacity==='1')return;
    ind.style.opacity='1';ind.style.transform='translateY('+p.y+'px)';ind.style.height=p.h+'px';ind.style.width=p.w+'px';ind.style.left=p.x+'px';ult=p;}
  function pedir(){if(!raf)raf=requestAnimationFrame(mover);}
  new MutationObserver(function(){var ul=document.getElementById('principal');if(ul&&!ul.querySelector(':scope>.nav-ind')){raf&&cancelAnimationFrame(raf);mover();}else pedir();}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-current','aria-expanded','hidden','class']});
  addEventListener('resize',pedir);pedir();
})();

