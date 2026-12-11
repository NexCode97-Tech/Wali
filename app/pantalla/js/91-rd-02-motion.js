/* Rediseño de Wali (maqueta «Wali en vivo», pasado a producción el 11 dic 2026): capa «motion». */
(function(){ const s = document.createElement('style'); s.dataset.rd = "motion"; s.textContent = "/* ── Motion de toda la plataforma · curva única, tres duraciones ── */\n:root{--m-e:cubic-bezier(.22,1,.36,1);--m-q:.18s;--m-s:.32s;--m-l:.56s}\n/* Entrada al CRM desde la bienvenida: el amarillo se cierra en círculo y deja ver la plataforma */\n#lg-boot{position:fixed;inset:0;z-index:9999;background:#FFD21F;display:grid;place-items:center;pointer-events:none;clip-path:circle(150% at 50% 50%);animation:lg-boot-cierra .9s var(--m-e) .35s forwards}\n#lg-boot img{width:96px;height:96px;animation:lg-boot-logo .9s var(--m-e) .2s forwards}\n@keyframes lg-boot-cierra{to{clip-path:circle(0% at 50% 50%)}}\n@keyframes lg-boot-logo{to{transform:scale(.6);opacity:0}}\n.lg-llega #cj-nav{animation:m-lado var(--m-l) var(--m-e) .55s backwards}\n.lg-llega section.list,.lg-llega section.page{animation:m-sube var(--m-l) var(--m-e) .65s backwards}\n.lg-llega section.chat{animation:m-sube var(--m-l) var(--m-e) .73s backwards}\n.lg-llega aside.panel{animation:m-sube var(--m-l) var(--m-e) .81s backwards}\n@keyframes m-lado{from{opacity:0;transform:translateX(-18px)}}\n@keyframes m-sube{from{opacity:0;transform:translateY(10px) scale(.99)}}\n@keyframes m-entra{from{opacity:0;transform:translateY(8px)}}\n@keyframes m-crece{from{opacity:0;transform:scale(.96) translateY(-4px)}}\n/* Cambio de pantalla y cascada de contenido */\n.m-pant{animation:m-sube var(--m-s) var(--m-e) backwards}\n.m-cas{animation:m-entra var(--m-s) var(--m-e) backwards;animation-delay:calc(min(var(--i,0),12) * 30ms + 60ms)}\n/* Menús y diálogos crecen desde su botón */\n.menu:not([hidden]),.dd .menu:not([hidden]),.menu.dd-flota{transform-origin:top left;animation:m-crece var(--m-q) var(--m-e)}\n.dlg,#ov .dlg,[role=dialog]:not(#ay-panel):not(#cj-nav):not(.mv-hoja){animation:m-crece var(--m-s) var(--m-e)}\n#ov,.ov,.velo{animation:m-fondo var(--m-s) ease-out}\n@keyframes m-fondo{from{opacity:0}}\n/* Carga: brillo en vez de texto */\n.m-carga{color:transparent!important;position:relative;border-radius:10px;background:linear-gradient(90deg,#f1f0ec 0%,#faf9f6 40%,#f1f0ec 80%);background-size:200% 100%;animation:m-brilla 1.2s ease-in-out infinite;min-height:18px}\n@keyframes m-brilla{to{background-position:-200% 0}}\n/* Microinteracciones comunes */\nbutton,.btn,a{transition:transform var(--m-q) var(--m-e),background-color var(--m-s) var(--m-e),box-shadow var(--m-s) var(--m-e),color var(--m-q) var(--m-e)}\nbutton:active,.btn:active{scale:.97}\ninput,textarea,select{transition:border-color var(--m-s) var(--m-e),box-shadow var(--m-s) var(--m-e)}\ntbody tr{transition:background-color var(--m-q) var(--m-e)}\n.n,.badge,.kb-n{transition:transform var(--m-s) var(--m-e)}\n.m-pop{animation:m-pop .4s var(--m-e)}\n@keyframes m-pop{40%{transform:scale(1.25)}}\n@media (prefers-reduced-motion:reduce){#lg-boot{display:none}.lg-llega *,.m-pant,.m-cas,.menu,.dlg,#ov,.m-pop{animation:none!important}.m-carga{animation:none}*{transition-duration:.01ms!important}}\n"; document.head.appendChild(s); })();
// Motion de toda la plataforma: entrada desde la bienvenida, pantallas, cascadas, cifras y cargas.
(function(){
  var reducir=matchMedia('(prefers-reduced-motion: reduce)').matches;
  // 1. Entrada desde la bienvenida
  if(!reducir){
    var b=document.createElement('div');b.id='lg-boot';var im=document.createElement('img');im.src='__BASE__/img/wali-512.png';im.alt='';if(!document.documentElement.classList.contains('tras-intro'))b.append(im); /* Viniendo de la bienvenida el logo ya se vio: sin la W otra vez (11-dic) */
    document.body.append(b);document.body.classList.add('lg-llega');
    setTimeout(function(){b.remove();document.body.classList.remove('lg-llega')},1700);
  }
  var SEL='.it,tbody tr,.cn-grid>*,.grid3>*,.ajg section,.kb-col,.kb-card,[class*=card],.ec-it,.rq-card,.sec,.ay-sug>*,.ay-grid>*';
  function cascada(raiz){
    if(reducir||!raiz) return;
    var xs=[].slice.call(raiz.querySelectorAll(SEL)).filter(function(e){return !e.dataset.mc&&e.offsetParent}).slice(0,40);
    xs.forEach(function(e,i){e.dataset.mc=1;e.style.setProperty('--i',i);e.classList.add('m-cas');e.addEventListener('animationend',function f(){e.classList.remove('m-cas');e.removeEventListener('animationend',f)})});
  }
  function contar(raiz){
    if(reducir||!raiz) return;
    [].slice.call(raiz.querySelectorAll('b,strong,.v,.num,[class*=valor],[class*=cifra]')).forEach(function(e){
      if(e.dataset.mn||e.children.length) return; var t=e.textContent.trim(); if(!/^\d{1,6}$/.test(t)) return;
      e.dataset.mn=1; var fin=+t, t0=performance.now(), d=700;
      (function paso(a){var k=Math.min(1,(a-t0)/d), x=1-Math.pow(1-k,3); e.textContent=Math.round(fin*x); if(k<1) requestAnimationFrame(paso)})(t0);
    });
  }
  function cargas(raiz){
    [].slice.call((raiz||document).querySelectorAll('p,div,span,td')).forEach(function(e){
      if(e.children.length) return; var on=/^(Cargando|Buscando)[^.]*…?\.?\.?\.?$/.test(e.textContent.trim()); e.classList.toggle('m-carga',on);
    });
  }
  // 2. Cambio de pantalla
  var pagina=document.getElementById('page'), app=document.getElementById('app'), ultimo='';
  function pantalla(){
    var firma=(app&&app.className.replace(/\bcj-(abierto|sale)\b/g,'').trim())+'|'+(function(){var c=pagina&&pagina.firstElementChild;while(c&&c.classList.contains('cj-pgh'))c=c.nextElementSibling;return c&&c.className})();
    if(firma===ultimo) return false; ultimo=firma;
    var vis=[].slice.call(document.querySelectorAll('section.page,section.list,section.chat,aside.panel')).filter(function(e){return e.offsetParent});
    if(!reducir) vis.forEach(function(e){e.classList.remove('m-pant');void e.offsetWidth;e.classList.add('m-pant')});
    return true;
  }
  var cola=0;
  new MutationObserver(function(){ if(cola) return; cola=requestAnimationFrame(function(){cola=0;var nueva=pantalla();if(nueva){cascada(document.getElementById('app'));contar(pagina);}else{[].slice.call(document.querySelectorAll(SEL+',b,strong,.v,.num')).forEach(function(e){e.dataset.mc=1;e.dataset.mn=1;});}cargas(document.getElementById('app'))}) })
    .observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
  // 3. Contadores que cambian saltan un poco
  new MutationObserver(function(ms){ if(reducir) return; ms.forEach(function(m){var e=m.target.nodeType===3?m.target.parentElement:m.target; if(e&&e.matches&&e.matches('.n,.badge,.kb-n')){e.classList.remove('m-pop');void e.offsetWidth;e.classList.add('m-pop')}}) })
    .observe(document.body,{characterData:true,subtree:true,childList:true});
})();

