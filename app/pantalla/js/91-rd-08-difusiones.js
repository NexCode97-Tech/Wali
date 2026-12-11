/* Rediseño de Wali (maqueta «Wali en vivo», pasado a producción el 11 dic 2026): capa «difusiones». */
(function(){ const s = document.createElement('style'); s.dataset.rd = "difusiones"; s.textContent = "/* ── Difusiones · lista rediseñada ── */\n.dfx-fila{padding:0 0 12px!important;overflow-x:auto;scrollbar-width:none}.dfx-fila::-webkit-scrollbar{display:none}\n.dfx-fila .ct-tabs{flex:none}.dfx-fila .ct-tabs button{white-space:nowrap}\n.df-mes{background:#f7f6f2;border:0;border-radius:14px}\n.df-tb thead th{background:#faf9f6;padding:12px 10px;font-size:12.5px;color:#8a8992}\n.df-tb thead th:first-child{border-radius:12px 0 0 12px;padding-left:16px}.df-tb thead th:last-child{border-radius:0 12px 12px 0}\n.df-tb tbody tr:first-child td{border-top:0}.df-tb td:first-child{padding-left:16px}\n.df-tb tbody tr{transition:background .15s}\n@media (hover:hover){.df-tb tbody tr:not(.df-vacia):hover{background:var(--hover)}}\n.df-tb td:first-child b{display:block;max-width:34ch;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.dfx-vivo .df-bar{position:relative}\n.dfx-vivo .df-bar b{animation:none}\n.dfx-vivo .df-bar::after{content:\"\";position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(255,255,255,.7),transparent);transform:translateX(-100%);animation:dfx-brillo 1.6s cubic-bezier(.77,0,.175,1)}\n.df-tb .est.w{position:relative;padding-left:20px}\n.df-tb .est.w::before{content:\"\";position:absolute;left:8px;top:50%;width:6px;height:6px;margin-top:-3px;border-radius:50%;background:currentColor;animation:dfx-late 1.4s ease-in-out infinite}\n.df-menu.sale{animation:dfx-menu-sale .15s cubic-bezier(.4,0,1,1) forwards;pointer-events:none}\n.df-menu{transform-origin:top right}\n.dfx-nada{display:grid;justify-items:center;gap:4px;padding:34px 10px;text-align:center;animation:df-entra .4s cubic-bezier(.16,1,.3,1) both}\n.dfx-nada svg{width:26px;height:26px;color:var(--ink4);margin-bottom:6px}\n.dfx-nada b{font-size:14px;color:var(--ink)}.dfx-nada span{font-size:12.5px}\n.dfx-vacio{display:grid;grid-template-columns:auto minmax(0,420px);gap:40px;align-items:center;justify-content:center;padding:48px 16px;animation:df-entra .5s cubic-bezier(.16,1,.3,1) both}\n.dfx-vacio h3{margin:0 0 8px;font-size:20px;line-height:1.25;letter-spacing:-.01em}\n.dfx-vacio p{margin:0 0 18px;font-size:13.5px;line-height:1.55;color:var(--ink2)}\n.dfx-cel{width:150px;height:250px;border-radius:26px;border:6px solid #0b0b10;background:#efe7dd;position:relative;padding:34px 12px;display:grid;align-content:start;gap:8px}\n.dfx-cel span{position:absolute;top:7px;left:50%;width:44px;height:10px;margin-left:-22px;border-radius:99px;background:#0b0b10}\n.dfx-cel i{display:block;height:34px;border-radius:10px;background:#fff;width:86%;animation:dfx-burb .5s cubic-bezier(.23,1,.32,1) both}\n.dfx-cel i:nth-child(3){animation-delay:.25s;width:70%}\n.dfx-cel i.c{animation-delay:.5s;justify-self:end;background:#d9fdd3;width:60%}\n@keyframes dfx-burb{from{opacity:0;transform:translateY(10px) scale(.96)}to{opacity:1;transform:none}}\n@keyframes dfx-menu-sale{to{opacity:0;transform:translateY(-4px) scale(.97)}}\n@keyframes dfx-brillo{to{transform:translateX(100%)}}\n@keyframes dfx-late{50%{opacity:.35;transform:scale(.7)}}\n\n/* Tablet y celular: cada difusión es una tarjeta. */\n@media (max-width:1000px){\n  .df-tb,.df-tb tbody{display:block}\n  .df-tb thead{display:none}\n  .df-tb tbody{display:grid;margin-top:4px;border:1px solid var(--line);border-radius:16px;overflow:hidden;background:#fff}\n  .df-tb tbody tr:not(.df-vacia){display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-areas:\"n m\" \"e e\" \"r r\" \"f f\";gap:10px 8px;padding:14px 12px 14px 16px;border-top:1px solid var(--line2)}\n  .df-tb tbody tr:first-child{border-top:0}\n  .df-tb td{display:block;padding:0;border:0}\n  .df-tb td:nth-child(1){grid-area:n;min-width:0}.df-tb td:nth-child(1) b{max-width:none;white-space:normal}\n  .df-tb td:nth-child(2){grid-area:e}\n  .df-tb td:nth-child(3){grid-area:r}.df-res{min-width:0}\n  .df-tb td:last-child{grid-area:m;width:auto;margin:-6px -4px 0 0}\n  .df-tb .df-vacia{display:block}.df-tb .df-vacia td{display:block}\n  .df-mes{gap:6px 18px}\n}\n@media (min-width:760px) and (max-width:1000px){\n  .df-tb tbody{grid-template-columns:1fr 1fr}\n  .df-tb tbody tr:nth-child(2){border-top:0}.df-tb tbody tr:nth-child(even){border-left:1px solid var(--line2)}\n}\n/* Celular: el botón de crear queda abajo, a la mano del pulgar. */\n@media (max-width:759px){\n  #b-dif{width:44px;height:44px;padding:0;justify-content:center;border-radius:12px;font-size:0;gap:0;flex:none}\n  #b-dif svg{width:20px;height:20px}\n  .df-mes .t{flex-basis:100%}\n  .dfx-vacio{grid-template-columns:1fr;justify-items:center;text-align:center;gap:24px;padding:28px 4px}\n}\n@keyframes dfx-fab{from{opacity:0;transform:translateY(16px) scale(.95)}to{opacity:1;transform:none}}\n@media (prefers-reduced-motion:reduce){\n  .dfx-ind{transition:none}.dfx-vivo .df-bar::after,.df-tb .est.w::before,.dfx-cel i,.dfx-vacio,.dfx-nada{animation:none}\n  .df-menu.sale{animation:dfx-fade .15s forwards}\n}\n@keyframes dfx-fade{to{opacity:0}}\n@media (max-width:1000px){.df-tb td:first-child{padding-left:0}}\n@media (max-width:759px){#page .pg-h:has(#b-dif){flex-wrap:nowrap;align-items:flex-start;gap:12px}}\n\n/* Columna Difusión con ancho fijo: un nombre largo se corta con puntos. */\n.df-tb{table-layout:fixed}\n.df-tb thead th:nth-child(1){width:260px}.df-tb thead th:nth-child(2){width:20%}.df-tb thead th:nth-child(4){width:130px}.df-tb thead th:nth-child(5){width:140px}.df-tb thead th:last-child{width:56px}\n.df-tb td:first-child b,.df-tb td:first-child small{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.df-tb td:nth-child(2) .est{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:inline-block;vertical-align:middle}\n.dfx-costo{font-variant-numeric:tabular-nums;white-space:nowrap}.dfx-costo b{font-weight:600}.dfx-costo small{display:block;font-size:12px;color:var(--ink3)}\n.dfx-est{font-weight:600;color:var(--ink3)}\n@media (max-width:1000px){\n  .df-tb{table-layout:auto}\n  .df-tb tbody tr:not(.df-vacia){grid-template-areas:\"n m\" \"e e\" \"r r\" \"c f\"}\n  .df-tb td:nth-child(4){grid-area:c;font-size:12.5px}.df-tb td:nth-child(4) small{display:inline;margin-left:4px}\n  .df-tb td:nth-child(5){grid-area:f;font-size:12px;text-align:right;align-self:center}\n  .df-tb td:nth-child(4)~td:nth-child(5)::before{content:none}\n}\n\n\n/* ── Nueva difusión ── */\n.df-sec{border:1px solid #ecebe6;border-radius:16px;background:#fff;transition:box-shadow .3s cubic-bezier(.23,1,.32,1),background .3s}\n.df-sec.ab{border-color:#ecebe6;box-shadow:0 12px 32px -16px rgba(20,20,42,.22)}\n.df-sec.falta,.df-sec:not(.ab){background:#faf9f6}\n.df-n.ok{background:#14142a}\n.dfx-seg{display:inline-flex;width:max-content}\n.dfx-seg button{height:34px!important;padding:0 14px!important;font-size:13px}\n.df-chips button{display:inline-flex;align-items:center;gap:7px;height:34px;border:1px solid #ecebe6;background:#fff;border-radius:99px;padding:0 13px;font-weight:500;color:#3d3c45;transition:background .25s cubic-bezier(.22,1,.36,1),border-color .25s,color .2s,transform .16s}\n.df-chips button:active{transform:scale(.96)}\n.df-chips button i{width:8px;height:8px;border-radius:99px;flex:none}\n:is(.df-chips) button[aria-pressed=\"true\"]{background:#14142a;border-color:#14142a;color:#fff}\n.df-tpls button{border-color:#ecebe6;border-radius:14px;background:#fff;transition:border-color .2s,box-shadow .25s,transform .16s}\n.df-tpls button:active{transform:scale(.98)}\n.df-tpls button[aria-pressed=\"true\"]{border-color:#14142a;box-shadow:0 0 0 3px rgba(255,210,31,.45)}\n.df-tot{background:#faf9f6;border:0;border-radius:14px}\n/* Abrir y cerrar una parte: la altura crece o se recoge, nunca salta. */\n.df-sb.dfx-abre{interpolate-size:allow-keywords;overflow:hidden;animation:dfx-abre .34s cubic-bezier(.23,1,.32,1) both}\n.df-sb.dfx-abre>*{animation:df-entra .3s cubic-bezier(.23,1,.32,1) both}\n.df-sb.dfx-abre>*:nth-child(2){animation-delay:40ms}.df-sb.dfx-abre>*:nth-child(3){animation-delay:80ms}.df-sb.dfx-abre>*:nth-child(n+4){animation-delay:120ms}\n.dfx-cierra{overflow:hidden;animation:dfx-cierra .24s cubic-bezier(.4,0,1,1) forwards}\n@keyframes dfx-abre{from{height:0;opacity:0}to{height:auto;opacity:1}}\n@keyframes dfx-cierra{to{height:0}}\n/* Barra fija de envío en tablet y celular. */\n.dfx-barra{position:fixed;z-index:30;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom, 0px) + 12px);display:flex;align-items:center;gap:12px;padding:10px 10px 10px 16px;background:rgba(255,255,255,.92);backdrop-filter:blur(16px) saturate(170%);-webkit-backdrop-filter:blur(16px) saturate(170%);border:1px solid #ecebe6;border-radius:18px;box-shadow:0 18px 40px -18px rgba(20,20,42,.35)}\n.dfx-barra.entra{animation:dfx-barra .4s cubic-bezier(.23,1,.32,1) both .1s}\n.dfx-barra .df-tot{flex:1;min-width:0;background:none;padding:0;gap:2px;font-size:12.5px}\n.dfx-barra .df-tot b{font-variant-numeric:tabular-nums}\n.dfx-barra .df-go{width:auto;flex:none;padding:0 18px;height:44px}\n@keyframes dfx-barra{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}\n@media (max-width:1000px){\n  .df-nueva{padding-bottom:96px}\n  .df-tel{height:auto;width:auto}\n  .df-tel .tn-tel{zoom:.56}\n  .df-lado{justify-items:center}\n}\n@media (max-width:759px){.df-tel .tn-tel{zoom:.5}.dfx-barra .df-go{padding:0 14px}}\n@media (prefers-reduced-motion:reduce){.df-sb.dfx-abre,.df-sb.dfx-abre>*,.dfx-cierra,.dfx-barra.entra{animation:dfx-fade .2s reverse both}}\n.dfx-bt{flex:1;min-width:0;display:grid;gap:2px}.dfx-bt b{font-size:14px;font-variant-numeric:tabular-nums}.dfx-bt small{font-size:12px;color:var(--ink3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n@media (max-width:759px){.dfx-barra .df-go{font-size:13px;max-width:62%}.dfx-barra .df-go{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}}\n\n/* Celular simulado: fondo de WhatsApp claro y la plantilla centrada con el mismo margen a los dos lados. */\n.tn-fondo{background-color:#f5f1eb!important;box-shadow:inset 0 0 0 9999px rgba(245,241,235,.55);padding:12px 14px!important}\n.tn-msj{align-self:stretch!important;max-width:none!important;margin:0 4px!important}\n\n/* Desplegable de «A quién» */\n.dfx-dd{display:flex;align-items:center;gap:10px;width:100%;max-width:520px;min-height:44px;padding:6px 12px 6px 8px;border:1px solid #ecebe6;border-radius:12px;background:#fff;text-align:left;cursor:pointer;transition:border-color .2s,box-shadow .2s}\n.dfx-dd:hover{border-color:#d9d8d2}\n.dfx-dd[aria-expanded=\"true\"]{border-color:#14142a;box-shadow:0 0 0 3px rgba(255,210,31,.35)}\n.dfx-dd>svg{flex:none;color:#8a8992;transition:transform .25s cubic-bezier(.23,1,.32,1)}\n.dfx-dd[aria-expanded=\"true\"]>svg{transform:rotate(180deg)}\n.dfx-dd .v{flex:1;min-width:0;display:flex;flex-wrap:wrap;gap:6px}\n.dfx-dd .ph{padding:5px 4px;font-size:13.5px;color:var(--ink4)}\n.dfx-pz{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 10px;border-radius:99px;background:#f3f2ee;font-size:12.5px;font-weight:500;color:#14142a}\n.dfx-pz i,.dfx-ddm i{width:8px;height:8px;border-radius:99px;flex:none}\n.dfx-ddm{position:fixed;z-index:70;max-height:min(320px,60dvh);overflow-y:auto;padding:6px;background:#fff;border:1px solid #ecebe6;border-radius:14px;box-shadow:0 20px 44px -18px rgba(20,20,42,.35);transform-origin:top center;animation:dfx-dd-in .2s cubic-bezier(.23,1,.32,1)}\n.dfx-ddm.arriba{transform-origin:bottom center}\n.dfx-ddm.sale{animation:dfx-dd-out .14s cubic-bezier(.4,0,1,1) forwards;pointer-events:none}\n.dfx-ddm button{display:flex;align-items:center;gap:10px;width:100%;min-height:40px;padding:0 10px;border:0;background:none;border-radius:9px;font:500 13.5px/1.2 inherit;color:#14142a;text-align:left;cursor:pointer;transition:background .15s}\n.dfx-ddm button:hover,.dfx-ddm button:focus-visible{background:#f6f5f1}\n.dfx-ddm .t{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.dfx-ddm em{font-style:normal;font-size:12px;color:#8a8992;font-variant-numeric:tabular-nums}\n.dfx-ck{width:18px;height:18px;flex:none;border-radius:5px;border:1.5px solid #cfcec8;display:grid;place-items:center;color:#14142a;transition:background .18s,border-color .18s}\n.dfx-ck svg{opacity:0;transform:scale(.6);transition:opacity .15s,transform .2s cubic-bezier(.23,1,.32,1)}\n.dfx-ddm [aria-selected=\"true\"] .dfx-ck{background:#FFD21F;border-color:#FFD21F}\n.dfx-ddm [aria-selected=\"true\"] .dfx-ck svg{opacity:1;transform:none}\n.dfx-ddm button>svg{color:#14142a}\n.dfx-ddv{margin:0;padding:10px;font-size:13px;color:var(--ink3)}\n@keyframes dfx-dd-in{from{opacity:0;transform:translateY(-4px) scale(.97)}to{opacity:1;transform:none}}\n@keyframes dfx-dd-out{to{opacity:0;transform:translateY(-4px) scale(.97)}}\n@media (prefers-reduced-motion:reduce){.dfx-ddm{animation:dfx-fade .15s reverse}.dfx-ddm.sale{animation:dfx-fade .14s forwards}}\n/* Parte lista: el mismo verde con chulo blanco de «Primeros pasos». */\n.df-n.ok{background:#16a34a!important;color:#fff!important;animation:dfx-ok .3s cubic-bezier(.23,1,.32,1) both}\n@keyframes dfx-ok{from{transform:scale(.8);opacity:0}to{transform:none;opacity:1}}\n\n.dfx-ddh{display:block;padding:10px 10px 4px;font-size:11.5px;font-weight:600;color:#8a8992}\n.dfx-ddh:first-child{padding-top:4px}\n.dfx-rd{width:18px;height:18px;flex:none;border-radius:99px;border:1.5px solid #cfcec8;display:grid;place-items:center;transition:border-color .18s}\n.dfx-rd::after{content:\"\";width:8px;height:8px;border-radius:99px;background:#14142a;transform:scale(0);transition:transform .2s cubic-bezier(.23,1,.32,1)}\n.dfx-ddm [aria-selected=\"true\"] .dfx-rd{border-color:#14142a}.dfx-ddm [aria-selected=\"true\"] .dfx-rd::after{transform:none}\n.dfx-pz svg{color:#5b5a63}\n\n.dfx-lab{font-size:12.5px;font-weight:600;color:#5b5a55;margin:2px 0 6px}\n\n.dfx-res{display:grid;gap:1px;padding:10px 14px;border-radius:12px;background:#faf9f6;border:1px solid #ecebe6;min-height:44px;box-sizing:border-box}\n.dfx-res b{font-size:20px;font-weight:700;color:#1a1a1f;font-variant-numeric:tabular-nums;line-height:1.1}\n.dfx-res span{font-size:12.5px;color:#5b5a55}\n.dfx-res small{font-size:11.5px;color:#8a8880}\n\n.dfx-dd .v{display:flex;flex-wrap:wrap;gap:6px;align-items:center;flex:1;min-width:0}\n.dfx-pz .x{display:inline-grid;place-items:center;width:16px;height:16px;margin-left:4px;margin-right:-3px;border-radius:50%;font-size:13px;line-height:1;color:#5b5a55;cursor:pointer;transition:background .12s,color .12s}\n.dfx-pz .x:hover{background:#ef4444;color:#fff}\n.dfx-dd .ph{font-size:13px;color:#8a8880}\n\n.dfx-fila{display:flex;align-items:center;gap:12px;flex-wrap:wrap}\n.dfx-sinq td,div.dfx-sinq{padding:28px 12px;text-align:center;font-size:13px;color:#8a8880}\n.dfx-fila>label.search{flex:1 1 280px;min-width:200px;margin:0}\n.dfx-fila>label.search svg{width:16px;height:16px;flex:none}\n@media (max-width:640px){.dfx-fila>label.search{flex-basis:100%}}\n.dfx-fila>label.search input{font-size:14px;background:transparent;border:0;outline:0}\n\n/* v80 · filtro y contador en una sola fila, el costo junto a Siguiente */\n.dfx-quien{display:flex!important;align-items:flex-end;gap:10px}\n.dfx-quien>div:first-child{flex:1;min-width:0}\n.dfx-res{display:flex!important;align-items:baseline;gap:6px;flex:none;height:44px;min-height:0;padding:0 16px;border-radius:12px;align-content:center;align-items:center;white-space:nowrap}\n.dfx-res b{font-size:16px}\n.dfx-res span{font-size:13px}\n.df-sig{display:flex;align-items:center;justify-content:flex-end;gap:14px;flex-wrap:wrap}\n.dfx-cost{font-size:12.5px;color:#8a8880;margin-right:auto}\n@media (max-width:640px){.dfx-res{display:flex!important;padding:0 12px}.dfx-res span{display:none}}\n.dfx-quien .dfx-dd{max-width:none!important}\n@media (max-width:1000px){.dfx-cost{display:none}}\n.dfx-res .ic{display:inline-flex;color:#8a8880}.dfx-res .ic svg{width:16px;height:16px}\n@media (max-width:640px){.dfx-res .ic{display:inline-flex!important}}\n@media (max-width:640px){.dfx-dd .v .ph:not(:only-child){display:none}.dfx-quien{align-items:stretch}.dfx-quien>div:first-child{display:flex;flex-direction:column;justify-content:flex-end}.dfx-res{align-self:flex-end}}\n/* Redibujo silencioso (cada 30 s y al tocar algo): nada vuelve a entrar. Solo se anima lo que de verdad cambió. */\n#page.dfx-quieto *:not(.dfx-abre):not(.dfx-cierra):not(.dfx-late):not(.dfx-brillo):not(.dfx-barra){animation:none!important}\n/* v82 · El número en el centro exacto del círculo y en la misma fila del título; la descripción debajo del título. */\n.df-sh{display:grid!important;grid-template-columns:auto minmax(0,1fr) auto;column-gap:12px;row-gap:2px;align-items:center}\n.df-sh>div{display:contents}\n.df-sh>.df-n{grid-column:1;grid-row:1;align-self:center}\n.df-sh>div>b{grid-column:2;grid-row:1;align-self:center;line-height:26px}\n.df-sh>div>small{grid-column:2;grid-row:2}\n.df-sh>.btn,.df-sh>button{grid-column:3;grid-row:1/3;align-self:center}\n.df-n{display:flex!important;align-items:center;justify-content:center;line-height:1!important;padding:0!important;font-variant-numeric:tabular-nums;text-align:center;box-sizing:border-box}\n.df-n svg{display:block}\n.df-n:not(.ok){padding-top:1px!important}\n/* v86 · Selector de plantilla con el estilo nuevo: tarjetas sobre gris claro, la elegida en blanco con chulito verde */\n.df-tpls button{background:#faf9f6!important;border:1px solid transparent!important;box-shadow:none!important;border-radius:14px!important;padding:12px 14px!important;transition:background .18s,box-shadow .22s,border-color .18s,transform .14s!important}\n.df-tpls button:hover{background:#f3f2ee!important}\n.df-tpls button[aria-pressed=\"true\"]{background:#fff!important;border-color:#ecebe6!important;box-shadow:0 1px 2px rgba(20,18,10,.05),0 8px 20px -10px rgba(20,18,10,.18)!important}\n.df-tpls span{gap:8px}\n.df-tpls b{display:flex;align-items:center;gap:8px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.df-tpls b::before{content:\"\";flex:none;width:16px;height:16px;border-radius:50%;box-sizing:border-box;border:1.5px solid #d6d4cc;background:#fff;transition:background .18s,border-color .18s}\n.df-tpls button[aria-pressed=\"true\"] b::before{border:0;background:#16a34a url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12.5l4.5 4.5L19 7.5'/%3E%3C/svg%3E\") center/10px no-repeat;animation:dfx-ok .26s cubic-bezier(.23,1,.32,1)}\n.df-tpls em,.df-tpls em.est,.df-tpls em.g,.df-tpls em.p{flex:none;background:#f3f2ee!important;color:#5b5a55!important;border:0!important;border-radius:999px!important;padding:0 9px!important;height:22px;display:inline-flex;align-items:center;font-size:11.5px;font-weight:500}\n.df-tpls button[aria-pressed=\"true\"] em{background:#FFF4C2!important;color:#1a1a1f!important}\n.df-tpls small{padding-left:24px;color:#6b6a63}\n.df-tpls small .tp-var{background:#FFF4C2;border-radius:4px;padding:0 3px;color:#1a1a1f;font-weight:500}\n@media (prefers-reduced-motion:reduce){.df-tpls button[aria-pressed=\"true\"] b::before{animation:none}}\n.df-tpls small .tp-var{display:inline!important;justify-content:initial}\n.vx-nota{align-items:center}\n"; document.head.appendChild(s); })();
/* ── Difusiones · rediseño de la lista (maqueta Wali en vivo) ── */
(function(){
  const hace = d => new Date(Date.now() - d * 864e5);
  const fmt = f => f.toLocaleString('es-CO', {day: 'numeric', month: 'short'}) + ' · ' + f.toLocaleString('es-CO', {hour: 'numeric', minute: '2-digit'});
  window.dfxCosto = function(td, d){
    const v = dfEstado(d), t = dfTarifa(d.t);
    let total = v.total; if (!total) try { total = difPublico({...d, aud: new Set(d.etapas || [])}).ids.length; } catch (e) { total = 0; }
    td.textContent = '';
    if (v.env) { const b = document.createElement('b'); b.textContent = dfUsd(v.env * t); td.append(b); if (v.curso) { const s = document.createElement('small'); s.textContent = 'de ≈ ' + dfUsd(total * t); td.append(s); } }
    else if (total) { const s = document.createElement('span'); s.className = 'dfx-est'; s.textContent = '≈ ' + dfUsd(total * t); const m = document.createElement('small'); m.textContent = 'al enviar'; td.append(s, m); }
    else td.textContent = '-';
  };

  const base = paginaDifusiones;
  let ultima = null;
  { const R = render; render = function(){ if (st.pagina !== 'difusiones' || st.dif) ultima = null; return R.apply(this, arguments); }; }
  paginaDifusiones = function(el){
    // Un redibujo del mismo estado (el refresco de cada 30 s, un evento en vivo) no repite la entrada animada.
    const llave = (st.difTab || 'todas') + '|' + DIFUSIONES.length;
    el.classList.toggle('dfx-quieto', llave === ultima && el.dataset.dfx === '1'); ultima = llave; el.dataset.dfx = '1';
    el.classList.remove('dfv-sin-cab');
    base(el);
    // Vacío: un celular recibiendo una plantilla y la salida, en vez de una línea gris.
    if (!DIFUSIONES.length) {
      el.querySelector('.df-tabs')?.remove(); el.querySelector('.df-tb')?.remove();
      dfvPintar(el);
      return;
    }
    // Costo de cada difusión en Meta: lo gastado, o lo que costaría si todavía no sale.
    const th = el.querySelector('.df-tb thead th:nth-child(3)');
    if (th) { const c = document.createElement('th'); c.textContent = 'Costo'; th.after(c); }
    el.querySelectorAll('.df-tb tbody tr[style]').forEach(tr => {
      const id = tr.querySelector('[data-df-menu]')?.dataset.dfMenu, d = DIFUSIONES.find(x => x.id === id); if (!d) return;
      const td = document.createElement('td'); td.className = 'dfx-costo'; dfxCosto(td, d); tr.children[2].after(td);
    });
    // Filas: identificador para el progreso en vivo y etiquetas para las tarjetas de tablet y celular.
    el.querySelectorAll('.df-tb tbody tr').forEach(tr => {
      const b = tr.querySelector('[data-df-menu]'); if (b) tr.dataset.dfRow = b.dataset.dfMenu;
      const c = tr.children; if (c[4]) c[4].dataset.l = 'Fecha';
    });
    const vac = el.querySelector('.df-vacia td');
    if (vac) dfPinta(vac, `<div class="dfx-nada">${I('megaphone')}<b>Nada en esta pestaña</b><span>Cuando una difusión llegue a este estado aparece aquí.</span></div>`);
    // Pestañas: el mismo componente de Contactos (cápsula gris, la elegida en blanco y se desliza con fx.js).
    const tabs = el.querySelector('.df-tabs');
    if (tabs) {
      const fila = document.createElement('div'); fila.className = 'ct-fila dfx-fila';
      tabs.className = 'ct-tabs'; tabs.setAttribute('role', 'group'); tabs.setAttribute('aria-label', 'Estado');
      tabs.querySelectorAll('button').forEach(b => { b.removeAttribute('role'); b.setAttribute('aria-pressed', b.getAttribute('aria-selected')); b.removeAttribute('aria-selected');
        const em = b.querySelector('em'); if (em) { const n = document.createElement('span'); n.className = 'n'; n.textContent = em.textContent; em.replaceWith(n); } });
      const q = document.createElement('label'); q.className = 'search dfx-q';
      dfPinta(q, `${I('search')}<input type="search" placeholder="Buscar difusión o plantilla" aria-label="Buscar difusión" autocomplete="off">`);
      const inp = q.querySelector('input'); inp.value = window.DFX_Q || '';
      inp.addEventListener('input', () => { window.DFX_Q = inp.value; dfxFiltrar(); });
      tabs.replaceWith(fila); fila.append(q, tabs);
    }
    dfxFiltrar();
  };

  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('#dfx-crear')) document.getElementById('b-dif')?.click(); });

  // El menú de cada fila sale con animación, no de golpe.
  dfCerrarMenu = function(){
    if (dfMenu.hidden || dfMenu.classList.contains('sale')) return;
    const b = document.querySelector('[data-df-menu][aria-expanded="true"]'); if (b) b.setAttribute('aria-expanded', 'false');
    dfMenuDe = null; dfMenu.classList.add('sale');
    setTimeout(() => { dfMenu.classList.remove('sale'); if (!dfMenuDe) dfMenu.hidden = true; }, 150);
  };
  const abrir = dfAbrirMenu;
  dfAbrirMenu = function(b){ dfMenu.classList.remove('sale'); abrir(b); };

})();
// Regla de nombres: la sección se llama Etapas, no Embudo.
(function(){ const base = difusion; difusion = function(){ const r = base.apply(this, arguments); const b = document.querySelector('[data-df-pub="etapas"]'); if (b) b.textContent = 'Por etapa'; return r; }; })();
/* ── Nueva difusión: mismas piezas que Contactos, partes que se abren y cierran con animación y barra de envío fija en tablet y celular ── */
(function(){
  const base = difusion;
  let prev = null, altoPrev = 0, idxPrev = 0;
  difusion = function(){
    const el = document.getElementById('page'), d = st.dif || {};
    const abierto = el.querySelector('.df-sec.ab .df-sb');
    altoPrev = abierto ? abierto.offsetHeight : 0;
    const primera = prev == null, cambia = !primera && prev !== d.abierta;
    idxPrev = prev; prev = d.abierta || 1;
    el.classList.toggle('dfx-quieto', !primera);
    const r = base.apply(this, arguments);
    // Público: la cápsula de Contactos y las etapas con su punto de color.
    const seg = el.querySelector('.df-seg'); if (seg) { seg.className = 'ct-tabs dfx-seg'; seg.setAttribute('role', 'group'); }
    el.querySelectorAll('[data-df-aud]').forEach(b => { const i = document.createElement('i'); i.style.background = (typeof COL !== 'undefined' && COL[b.dataset.dfAud]) || '#c4c3c9'; b.prepend(i); });
    const secs = el.querySelectorAll('.df-sec');
    if (cambia) {
      const nueva = el.querySelector('.df-sec.ab .df-sb'); if (nueva) nueva.classList.add('dfx-abre');
      const vieja = secs[idxPrev - 1];
      if (vieja && altoPrev) { const g = document.createElement('div'); g.className = 'dfx-cierra'; g.style.height = altoPrev + 'px'; vieja.appendChild(g); g.addEventListener('animationend', () => g.remove()); }
    }
    // Tablet y celular: personas, costo y Enviar quedan en una barra fija abajo.
    if (matchMedia('(max-width:1000px)').matches) {
      const tot = el.querySelector('.df-tot'), go = el.querySelector('#df-go');
      if (tot && go) {
        const [p, c] = [...tot.querySelectorAll('b')].map(x => x.textContent), n = +p.replace(/\D/g, '');
        const bar = document.createElement('div'); bar.className = 'dfx-barra' + (primera ? ' entra' : '');
        const t = document.createElement('div'); t.className = 'dfx-bt'; const b = document.createElement('b'); b.textContent = p + (n === 1 ? ' persona' : ' personas'); const m = document.createElement('small'); m.textContent = '≈ ' + c + ' en Meta'; t.append(b, m);
        tot.remove(); bar.append(t, go); el.appendChild(bar);
      }
    }
    return r;
  };
  const R = render; render = function(){ if (!st.dif) prev = null; return R.apply(this, arguments); };
})();
/* ── «A quién»: un solo desplegable con las etapas (varias) y los segmentos (uno), montado en el body ── */
(function(){
  const menu = document.createElement('div'); menu.className = 'dfx-ddm'; menu.hidden = true; menu.setAttribute('role', 'listbox'); menu.setAttribute('aria-multiselectable', 'true'); document.body.appendChild(menu);
  const svg = (d, w) => `<svg viewBox="0 0 24 24" width="${w}" height="${w}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const CHK = svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 13), CHEV = svg('<path d="M6 9l6 6 6-6"/>', 16);
  const FIL = svg('<path d="M4 5h16l-6 7.5V19l-4-2v-4.5z"/>', 13);
  const color = n => (typeof COL !== 'undefined' && COL[n]) || '#c4c3c9';
  const segs = () => [...SEGMENTOS, ...st.ct.propios];
  function pintarMenu(){
    const d = st.dif; if (!d) return;
    const et = d.publico !== 'sel', S = segs();
    const fila = (attr, v, on, ini, n, c) => `<button type="button" role="option" ${attr}="${esc(v)}" aria-selected="${on}">${ini}<span class="t">${esc(n)}</span>${c != null ? `<em>${dfNum(c)}</em>` : ''}</button>`;
    dfPinta(menu, `<small class="dfx-ddh">Etapas</small>${audiencia().map(([n, c]) => fila('data-df-aud', n, et && d.aud.has(n), `<span class="dfx-ck">${CHK}</span><i style="background:${color(n)}"></i>`, n, c)).join('')}
      ${S.length || d.seleccion ? `<small class="dfx-ddh">Segmentos</small>` : ''}${S.map(x => fila('data-dfx-seg', x.id, !!(d.segs && d.segs.has(x.id)), `<span class="dfx-ck">${CHK}</span>`, x.n)).join('')}
      ${d.seleccion ? fila('data-df-pub', 'sel', d.publico === 'sel', `<span class="dfx-rd"></span>`, `Los ${d.seleccion} elegidos en Contactos`) : ''}`);
  }
  function colocar(){
    const b = document.querySelector('.dfx-dd'); if (!b) return cerrar();
    const r = b.getBoundingClientRect(), h = menu.offsetHeight, w = Math.max(r.width, 260);
    menu.style.width = w + 'px'; menu.style.left = Math.min(r.left, innerWidth - w - 8) + 'px';
    const abajo = r.bottom + 6 + h <= innerHeight - 8; menu.style.top = (abajo ? r.bottom + 6 : Math.max(8, r.top - h - 6)) + 'px'; menu.classList.toggle('arriba', !abajo);
    b.setAttribute('aria-expanded', 'true');
  }
  const abierto = () => !menu.hidden && !menu.classList.contains('sale');
  function abrir(){ menu.classList.remove('sale'); pintarMenu(); menu.hidden = false; colocar(); }
  function cerrar(){
    if (!abierto()) return;
    document.querySelector('.dfx-dd')?.setAttribute('aria-expanded', 'false');
    menu.classList.add('sale'); setTimeout(() => { if (menu.classList.contains('sale')) { menu.hidden = true; menu.classList.remove('sale'); } }, 140);
  }
  const base = difusion;
  difusion = function(){
    const r = base.apply(this, arguments), el = document.getElementById('page'), d = st.dif;
    const sec = el.querySelector('.df-sec.ab .df-sb'), cap = sec && sec.querySelector('.dfx-seg, .df-seg');
    if (cap && d) {
      // Fuera la cápsula «Por etapa / Un segmento» y lo que pintaba debajo: todo queda en el desplegable.
      let x = cap.nextElementSibling; if (x && (x.classList.contains('df-chips') || (x.tagName === 'P' && !x.nextElementSibling?.classList.contains('df-sig') && x.nextElementSibling))) x.remove();
      if (d.publico.startsWith('seg:')) { d.segs = new Set([d.publico.slice(4)]); d.publico = 'etapas'; }
      if (!d.segs) d.segs = new Set();
      const X = k => `<span class="x" data-dfx-x="${esc(k)}" role="button" aria-label="Quitar">×</span>`;
      const L = d.publico === 'etapas' ? audiencia().filter(([n]) => d.aud.has(n)) : [], SG = segs().filter(x => d.segs.has(x.id));
      const fichas = d.publico === 'sel' ? `<span class="dfx-pz">Los ${d.seleccion} elegidos en Contactos</span>`
        : L.map(([n]) => `<span class="dfx-pz"><i style="background:${color(n)}"></i>${esc(n)}${X('a:' + n)}</span>`).join('') + SG.map(x => `<span class="dfx-pz">${FIL}${esc(x.n)}${X('s:' + x.id)}</span>`).join('');
      const txt = fichas + `<span class="ph">${fichas ? '+ Agregar' : 'Elige etapas o segmentos'}</span>`;
      const b = document.createElement('button'); b.type = 'button'; b.className = 'dfx-dd';
      b.setAttribute('aria-haspopup', 'listbox'); b.setAttribute('aria-expanded', String(abierto()));
      dfPinta(b, `<span class="v">${txt}</span>${CHEV}`);
      const lab = document.createElement('div'); lab.className = 'dfx-lab';
      lab.textContent = d.publico === 'sel' ? 'Contactos elegidos' : 'Etapas y segmentos';
      const fila = document.createElement('div'); fila.className = 'dfx-quien';
      const izq = document.createElement('div'); izq.append(lab, b); fila.append(izq);
      { const P = dfPartes(d), pp = dfNum(P.total), cc = 'US$ ' + P.costo.toFixed(2).replace('.', ',');
        const r = document.createElement('div'); r.className = 'dfx-res';
        const n = document.createElement('b'); n.textContent = pp || '0';
        const s1 = document.createElement('span'); s1.textContent = +String(pp).replace(/\D/g, '') === 1 ? 'persona lo recibe' : 'personas lo reciben';
        const ic = document.createElement('span'); ic.className = 'ic'; dfPinta(ic, I('users')); r.append(ic, n, s1); fila.append(r);
        const sig = b.closest('.df-sb')?.querySelector('.df-sig') || document.querySelector('.df-sec.ab .df-sig');
        if (sig && cc && !sig.querySelector('.dfx-cost')) { const c2 = document.createElement('span'); c2.className = 'dfx-cost'; c2.textContent = 'Costo estimado en Meta ≈ ' + cc; sig.prepend(c2); }
      }
      cap.replaceWith(fila);
      if (abierto()) { pintarMenu(); requestAnimationFrame(colocar); }
    } else if (abierto()) cerrar();
    return r;
  };
  document.addEventListener('click', e => {
    const t = e.target instanceof Element ? e.target : null; if (!t) return;
    const xx = t.closest('[data-dfx-x]'), d0 = st.dif;
    if (xx && d0) { e.stopPropagation(); const k = xx.dataset.dfxX; k[0] === 'a' ? d0.aud.delete(k.slice(2)) : d0.segs.delete(k.slice(2)); render(); return; }
    const sg = t.closest('[data-dfx-seg]');
    if (sg && d0) { e.stopPropagation(); if (!d0.segs) d0.segs = new Set(); const id = sg.dataset.dfxSeg; d0.segs.has(id) ? d0.segs.delete(id) : d0.segs.add(id); if (d0.publico !== 'etapas') { d0.publico = 'etapas'; d0.aud = new Set(); } render(); return; }
    if (t.closest('.dfx-dd')) { abierto() ? cerrar() : abrir(); return; }
    if (t.closest('.dfx-ddm')) {
      // Una etapa estando en un segmento: vuelve a «por etapa» empezando por esa sola.
      const a = t.closest('[data-df-aud]'), d = st.dif;
      if (a && d && d.publico !== 'etapas') { d.publico = 'etapas'; d.aud = new Set(); }
      return;
    }
    cerrar();
  }, true);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') cerrar(); });
  addEventListener('resize', () => { if (abierto()) colocar(); });
  document.addEventListener('scroll', e => { if (abierto() && !menu.contains(e.target)) colocar(); }, true);
})();

/* Público: etapas y segmentos juntos, sin repetir a nadie. */
(function(){
  const base = difPublico;
  difPublico = function(d){
    if (!d || d.publico === 'sel' || !d.segs || !d.segs.size) return base.apply(this, arguments);
    const S = [...d.segs].map(segDe).filter(Boolean);
    const en = (s, c) => c.guardado !== false && (s.f ? s.f(c) : pasaFiltros(c, s.filtros) && (!s.q || norm(c.n + ' ' + c.tel + ' ' + c.correo).includes(norm(s.q))));
    const L = ctTodos().filter(c => !c.noContactar && (d.aud.has(c.etapa) || S.some(s => en(s, c))));
    return {segD: null, ids: [...new Set(L.map(c => c.contactoId || (c.id >= 1e9 ? c.id - 1e9 : 0)).filter(x => x > 0))]};
  };
})();

/* Buscador de Difusiones: filtra las filas ya pintadas por nombre, plantilla o autor. */
function dfxFiltrar(){
  const f = (window.DFX_Q || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const filas = [...document.querySelectorAll('#page [data-df-row]')];
  let vis = 0;
  filas.forEach(tr => { const td = tr.querySelector('td'); const t = (td ? td.textContent : '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); const ok = !f || t.includes(f); tr.hidden = !ok; if (ok) vis++; });
  let n = document.querySelector('#page .dfx-sinq');
  if (f && filas.length && !vis) {
    if (!n) { const tb = document.querySelector('#page .df-tb tbody') || document.querySelector('#page .df-tb'); if (tb) { n = document.createElement(tb.tagName === 'TBODY' ? 'tr' : 'div'); n.className = 'dfx-sinq'; tb.append(n); } }
    if (n) dfPinta(n, n.tagName === 'TR' ? '<td colspan="9">Ninguna difusión con ese nombre.</td>' : 'Ninguna difusión con ese nombre.');
  } else if (n) n.remove();
}

/* Las variables del texto de cada plantilla se marcan como en Plantillas. */
new MutationObserver(() => {
  document.querySelectorAll('.df-tpls small:not([data-vx])').forEach(sm => {
    sm.dataset.vx = '1'; const t = sm.textContent; if (!/\{\{/.test(t)) return;
    const f = document.createDocumentFragment(); let i = 0; t.replace(/\{\{\s*(\w+)\s*\}\}/g, (m, k, at) => { f.append(t.slice(i, at)); const v = document.createElement('span'); v.className = 'tp-var'; v.textContent = k; f.append(v); i = at + m.length; return m; });
    f.append(t.slice(i)); sm.replaceChildren(f);
  });
}).observe(document.body, {childList: true, subtree: true});

/* ── Difusiones vacía (aprobada en «Wali en vivo», 11 dic 2026): un chat de WhatsApp real recibiendo la misma plantilla
   con el nombre de cada cliente, los tres requisitos con el estado de la cuenta y un solo botón. ── */
(function(){
  const s = document.createElement('style'); s.dataset.rd = 'difusiones-vacia';
  s.textContent = `
.dfv{min-height:calc(100% - 90px);display:grid;grid-template-columns:auto minmax(0,440px);gap:64px;align-items:center;justify-content:center;padding:24px 16px 40px}
.dfv-cel{position:relative;width:236px;height:470px;border-radius:44px;background:#17161c;padding:9px;box-shadow:inset 0 0 0 1.5px #3a3942,0 1px 2px rgba(20,20,30,.08),0 40px 70px -34px rgba(20,20,30,.45)}
.dfv-pan{position:relative;height:100%;border-radius:36px;overflow:hidden;background:#efe7dd;display:flex;flex-direction:column}
.dfv-isla{position:absolute;top:9px;left:50%;width:72px;height:21px;margin-left:-36px;border-radius:99px;background:#17161c;z-index:3}
.dfv-cab{display:flex;align-items:center;gap:8px;padding:38px 12px 9px;background:#f6f5f2;border-bottom:1px solid rgba(20,20,30,.06)}
.dfv-cab .av{width:28px;height:28px;border-radius:50%;background:#FFD21F;display:grid;place-items:center;font-size:11px;font-weight:800;color:#17161c;flex:none}
.dfv-cab b{display:block;font-size:12.5px;line-height:1.2}.dfv-cab small{display:block;font-size:10px;color:#667085}
.dfv-chat{flex:1;padding:14px 10px;display:flex;flex-direction:column;gap:8px;justify-content:flex-end}
.dfv-dia{align-self:center;font-size:9.5px;padding:3px 8px;border-radius:6px;background:rgba(255,255,255,.8);color:#54656f}
.dfv-b{max-width:86%;padding:7px 9px 5px;border-radius:9px;background:#fff;font-size:11.5px;line-height:1.38;color:#111b21;box-shadow:0 1px .5px rgba(11,20,26,.13)}
.dfv-b small{display:block;text-align:right;font-size:9px;color:#667781;margin-top:2px}
.dfv-b em{font-style:normal;font-weight:700;background:#fff3b0;border-radius:3px;padding:0 2px;transition:background .3s}
.dfv-btn{display:block;margin-top:6px;padding:6px 0 1px;border-top:1px solid #e9edef;text-align:center;color:#027eb5;font-size:11.5px}
.dfv-r{align-self:flex-end;background:#d9fdd3}
.dfv-tpl{animation:dfv-llega .5s cubic-bezier(.23,1,.32,1) both}
.dfv-r{animation:dfv-llega .45s cubic-bezier(.23,1,.32,1) 1.1s both}
@keyframes dfv-llega{from{opacity:0;transform:translateY(10px) scale(.97)}to{opacity:1;transform:none}}
.dfv-pila{position:absolute;right:-78px;top:96px;display:grid;gap:8px}
.dfv-pila span{display:flex;align-items:center;gap:7px;padding:6px 10px 6px 6px;border-radius:999px;background:#fff;font-size:11.5px;font-weight:600;box-shadow:0 10px 24px -12px rgba(20,20,30,.35);opacity:.45;transform:translateX(8px);transition:opacity .35s cubic-bezier(.23,1,.32,1),transform .35s cubic-bezier(.23,1,.32,1)}
.dfv-pila span.on{opacity:1;transform:none}
.dfv-pila i{width:20px;height:20px;border-radius:50%;display:grid;place-items:center;color:#fff;font-size:9px;font-style:normal;font-weight:700}
.dfv h3{margin:0 0 10px;font-size:28px;line-height:1.15;letter-spacing:-.025em;text-wrap:balance}
.dfv > div > p{margin:0 0 24px;font-size:14.5px;line-height:1.6;color:var(--ink2,#5b5b66)}
.dfv-pasos{list-style:none;margin:0 0 26px;padding:0;display:grid;gap:10px}
.dfv-pasos li{display:grid;grid-template-columns:28px minmax(0,1fr) auto;gap:12px;align-items:center;padding:12px 14px;border-radius:14px;background:#f7f6f2;border:1px solid rgba(20,20,30,.06)}
.dfv-pasos .ic{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-size:12px;font-weight:700;background:#fff;border:1px solid rgba(20,20,30,.12);color:#17161c}
.dfv-pasos li.ok .ic{background:#16a34a;border-color:#16a34a;color:#fff}
.dfv-pasos .ic svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.dfv-pasos b{display:block;font-size:13.5px}.dfv-pasos small{display:block;font-size:12.5px;color:#6b6b76;margin-top:1px}
.dfv-pasos button{font:inherit;font-size:12.5px;font-weight:600;color:#17161c;background:#fff;border:1px solid rgba(20,20,30,.14);border-radius:999px;padding:6px 12px;cursor:pointer;white-space:nowrap;transition:background .2s,transform .16s cubic-bezier(.23,1,.32,1)}
.dfv-pasos button:hover{background:#FFD21F;border-color:#FFD21F}.dfv-pasos button:active{transform:scale(.97)}
.pg-h:has(+ .dfv) #b-dif,.dfv-sin-cab #b-dif{display:none}
@media (max-width:1100px){.dfv{grid-template-columns:1fr;justify-items:center;gap:36px}.dfv > div{max-width:480px}.dfv-pila{right:-78px}}
@media (max-width:600px){.dfv{padding:12px 4px 28px}.dfv-cel{transform:scale(.86);margin:-30px 0}.dfv h3{font-size:23px}.dfv-pila{display:none}}
@media (prefers-reduced-motion:reduce){.dfv-tpl,.dfv-r{animation:none}.dfv-pila span{transition:none}}
`;
  document.head.appendChild(s);

  const NOMBRES = [['Camila', '#7c3aed'], ['Andrés', '#0d9488'], ['Valentina', '#db2777'], ['Mateo', '#ea580c']];
  const ok = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
  let giro = null;
  window.dfvPintar = function(el){
    clearInterval(giro);
    const tpl = TPL.length, lin = LINEAS.length, listo = tpl && lin;
    const v = el.appendChild(document.createElement('div')); v.className = 'dfv';
    el.classList.add('dfv-sin-cab');
    const pasos = [
      [lin, 'Una línea de WhatsApp conectada', lin ? (lin === 1 ? (LINEAS[0].nombre || LINEAS[0].numero || 'Conectada') : `${lin} líneas conectadas`) : 'Desde ahí salen los mensajes', lin ? '' : '<button type="button" data-dfv="cfg-lineas">Conectar</button>'],
      [tpl, 'Una plantilla aprobada por Meta', tpl ? (tpl === 1 ? '1 plantilla lista para usar' : `${tpl} plantillas listas para usar`) : 'Meta la revisa en minutos u horas', tpl ? '' : '<button type="button" data-dfv="plantillas">Crear plantilla</button>'],
      [0, 'A quién le llega', 'Eliges una o varias etapas al crearla', ''],
    ];
    const boton = listo ? `${I('plus')}Crear la primera difusión` : !lin ? 'Conectar WhatsApp' : 'Crear una plantilla';
    dfPinta(v, `<div class="dfv-cel" aria-hidden="true"><div class="dfv-pan"><span class="dfv-isla"></span>
        <div class="dfv-cab"><span class="av">W</span><span><b>Tu negocio</b><small>Cuenta de empresa</small></span></div>
        <div class="dfv-chat"><span class="dfv-dia">Hoy</span>
          <div class="dfv-b dfv-tpl">Hola, <em id="dfv-n">Camila</em>. Esta semana tienes 20 % de descuento en tu próxima cita. ¿Te la reservo?<small>9:00 a. m.</small><span class="dfv-btn">Sí, reservar</span></div>
          <div class="dfv-b dfv-r">¡Sí! El jueves en la tarde<small>9:02 a. m.</small></div></div></div>
        <div class="dfv-pila">${NOMBRES.map(([n, c], i) => `<span${i ? '' : ' class="on"'}><i style="background:${c}">${n[0]}</i>${n}</span>`).join('')}</div></div>
      <div><h3>Escribirle uno por uno a 300 clientes se lleva la tarde</h3>
        <p>Una difusión les manda la misma plantilla a todos los de una etapa, cada uno con su nombre. Las respuestas caen en la bandeja de su asesor, como cualquier chat.</p>
        <ol class="dfv-pasos">${pasos.map(([hecho, t, d, b], i) => `<li class="${hecho ? 'ok' : ''}"><span class="ic">${hecho ? ok : i + 1}</span><span><b>${t}</b><small>${esc(d)}</small></span>${b}</li>`).join('')}</ol>
        <button type="button" class="btn pri" data-dfv="${listo ? 'crear' : !lin ? 'cfg-lineas' : 'plantillas'}">${boton}</button></div>`);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let i = 0;
    giro = setInterval(() => {
      const n = document.getElementById('dfv-n'); if (!n) { clearInterval(giro); return; }
      i = (i + 1) % NOMBRES.length; n.textContent = NOMBRES[i][0];
      v.querySelectorAll('.dfv-pila span').forEach((x, k) => x.classList.toggle('on', k === i));
    }, 1800);
  };
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-dfv]'); if (!b) return;
    const a = b.dataset.dfv;
    if (a === 'crear') document.getElementById('b-dif')?.click(); else irA(a);
  });
})();
