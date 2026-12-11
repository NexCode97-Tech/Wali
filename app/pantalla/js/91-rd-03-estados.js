/* Rediseño de Wali (maqueta «Wali en vivo», pasado a producción el 11 dic 2026): capa «estados». */
// Abiertas, Pendientes y Finalizadas como opciones de «Mi bandeja» en la barra lateral
(function(){
  var IC={abiertas:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5"/><circle cx="12" cy="16" r=".6"/>',pendientes:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',finalizadas:'<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>'};
  var NOM={abiertas:'Abiertas',pendientes:'Pendientes',finalizadas:'Finalizadas'};
  function menu(){var m=document.getElementById('m-est');if(m&&!m.children.length){var be=document.getElementById('b-est');if(be){be.click();m.hidden=true;}}return m;}
  function pintar(){
    var ul=document.getElementById('principal'); if(!ul) return;
    
    var ref=ul.querySelector('[data-nav="inbox"]'); if(!ref) return; var li0=ref.closest('li');
    var m=menu(), enBandeja=ref.getAttribute('aria-current')==='true';
    var firma=['abiertas','finalizadas'].map(function(k){var o=m&&m.querySelector('[data-est="'+k+'"]');return k+(o?o.getAttribute('aria-selected')+(o.querySelector('small')||{}).textContent:'')}).join()+enBandeja+(ul.dataset.est||'');
    var ya=ul.querySelectorAll('.est-li'); if(ya.length===2){ if(ya[0].previousElementSibling!==li0||ya[1].previousElementSibling!==ya[0]) li0.after(ya[0],ya[1]); ['abiertas','finalizadas'].forEach(function(k,i){var o=m&&m.querySelector('[data-est="'+k+'"]'),b=ya[i].firstChild,v=String(enBandeja&&(ul.dataset.est||'abiertas')===k);if(b.getAttribute('aria-current')!==v)b.setAttribute('aria-current',v);var sm=o&&o.querySelector('small'),tx=sm&&sm.textContent!=='0'?sm.textContent:'',n=b.querySelector('.n');if(n.textContent!==tx)n.textContent=tx;var h=ref.getAttribute('aria-expanded')==='false';if(ya[i].hidden!==h)ya[i].hidden=h;}); return; }
    ya.forEach(function(x){x.remove();});
    var tras=li0;
    ['abiertas','finalizadas'].forEach(function(k){
      var o=m&&m.querySelector('[data-est="'+k+'"]'), li=document.createElement('li'); li.className='mb-sub est-li';
      var b=document.createElement('button'); b.type='button'; b.dataset.wbT=NOM[k];
      b.setAttribute('aria-current',String(enBandeja&&(ul.dataset.est||'abiertas')===k));
      var t=document.createElement('template'); t.innerHTML='<svg class="i" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">'+IC[k]+'</svg><span class="wb-txt">'+NOM[k]+'</span><span class="n">'+(o&&o.querySelector('small')&&o.querySelector('small').textContent!=='0'?o.querySelector('small').textContent:'')+'</span>';
      b.append(t.content);
      b.addEventListener('click',function(){ ul.dataset.est=k; pintar(); if(ref.getAttribute('aria-current')!=='true'){ try{ irA('inbox'); }catch(e){ ref.click(); } } setTimeout(function(){var x=menu();x=x&&x.querySelector('[data-est="'+k+'"]'); x&&x.click();},60); });
      li.append(b); tras.after(li); tras=li;
    });
    var exp=ref.getAttribute('aria-expanded'); ul.querySelectorAll('.est-li').forEach(function(l){l.hidden=exp==='false';});
  }
  new MutationObserver(function(){pintar();}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-selected','aria-current','aria-expanded']});
  pintar();
})();

