/* МДП · Общая шапка. Разметка и оформление двух блоков Tilda v7.2.
   Один T123 перед подключением store-kit/cart.js. */
(()=>{
 'use strict';
 const id='mdp-global-header-root';
 function init(){
  // Повторная загрузка не создаёт второе меню, обработчики или кнопку корзины.
  if(document.getElementById(id))return;
  const style=document.createElement('style');
  style.id='mdp-gh-styles';
  style.textContent=`#mdp-global-header-root{--gh-gold:#ffda8b;--gh-edge:#efbf65;--gh-ink:#100e09;--gh-paper:#fffbf3;--gh-muted:#5a5145;--gh-bronze:#754900;position:fixed!important;inset:0 0 auto!important;width:auto!important;z-index:2147483000!important;transform:none!important;contain:none!important;font:400 16px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;letter-spacing:normal;color:#fff;isolation:isolate;pointer-events:none;text-align:left;-webkit-text-size-adjust:100%;text-size-adjust:100%}
#mdp-global-header-root,#mdp-global-header-root *,#mdp-global-header-root *:after,#mdp-global-header-root *:before{box-sizing:border-box}
#mdp-global-header-root.mdp-gh-suspended{visibility:hidden!important;opacity:0!important;pointer-events:none!important}
#mdp-global-header-root.mdp-gh-suspended *{pointer-events:none!important}
#mdp-global-header-root :where(.mdp-gh-mobile-panel,.mdp-gh-modal,.mdp-gh-nav-main) :is(a,button),#mdp-global-header-root :is(.mdp-gh-menu-trigger,.mdp-gh-logo,.mdp-gh-phone){margin:0;padding:0;color:inherit!important;text-decoration:none!important;background:transparent;border:none;border-radius:0;font:inherit;letter-spacing:inherit;text-transform:none;cursor:pointer;-webkit-appearance:none;appearance:none;text-align:left;-webkit-tap-highlight-color:transparent;transition:background .18s ease,color .18s ease,border-color .18s ease}
#mdp-global-header-root :is(a,button):focus-visible{outline:2px solid var(--gh-bronze);outline-offset:3px}
#mdp-global-header-root .mdp-gh-bar :is(a,button):focus-visible{outline-color:var(--gh-gold)}
#mdp-global-header-root .mdp-gh-icon{display:inline-block;flex:none;width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.55;stroke-linecap:round;stroke-linejoin:round;vertical-align:middle}
#mdp-global-header-root .mdp-gh-bar{--edge:24px;--rail:1240px;--side:max(var(--edge),env(safe-area-inset-left,0px),env(safe-area-inset-right,0px));display:block;width:100%;margin:0;border:0;background:transparent;pointer-events:none;padding:calc(16px + env(safe-area-inset-top,0px)) var(--side) 0}
#mdp-global-header-root .mdp-gh-line{display:flex;align-items:center;position:relative;gap:20px;white-space:nowrap;pointer-events:auto;margin:0 auto;width:100%;max-width:var(--rail);height:70px;padding:0 11px;border:1px solid transparent;border-radius:9999px;background:linear-gradient(180deg,#14110c 0%,#090806 34%,#060605 100%) padding-box,linear-gradient(115deg,#c29448 0%,#ffe8ae 8%,#876126 23%,#3e2e18 42%,#c7994e 73%,#ffe2a1 90%,#926324 100%) border-box;box-shadow:inset 0 1px 0 #fff0c309,0 12px 30px #12090038,0 2px 6px #07030022}
#mdp-global-header-root .mdp-gh-line::before{content:"";position:absolute;inset:0 15% auto 5%;height:1px;background:linear-gradient(90deg,transparent,#ffe9b349 12%,transparent 46%);pointer-events:none}
#mdp-global-header-root .mdp-gh-logo{display:grid;place-items:center;flex:none;width:48px;height:48px;border-radius:50%;color:#100d08!important;background:linear-gradient(138deg,#fff1bc 3%,#ffda88 32%,#d89f42 72%,#ffe9a7);border:1px solid #ffe4a0;box-shadow:0 2px 8px #0007,inset 0 0 0 2px #fff3cc35}
#mdp-global-header-root .mdp-gh-logo .mdp-gh-mark{width:35px;height:35px;display:block;transition:transform .24s ease}
#mdp-global-header-root .mdp-gh-brand{display:none}
#mdp-global-header-root .mdp-gh-brand.is-loaded{display:grid;place-items:center;border-radius:18px;background:var(--gh-ink);padding:11px 0;margin-top:18px}
#mdp-global-header-root .mdp-gh-logo-image{display:block;width:120px;height:64px;object-fit:contain}
#mdp-global-header-root .mdp-gh-menu-trigger,#mdp-global-header-root .mdp-gh-phone,#mdp-global-header-root .mdp-gh-nav-main>*{display:inline-flex;flex:none;align-items:center;justify-content:center;height:44px;gap:7px;border-radius:9999px;font-size:15px;line-height:1.2;font-weight:500}
#mdp-global-header-root .mdp-gh-menu-trigger{gap:10px;width:94px;position:relative;font-weight:600;color:#fffbf2!important}
#mdp-global-header-root .mdp-gh-menu-trigger svg{width:21px;height:21px;color:var(--gh-gold);stroke-width:1.75}
@media(min-width:1000px){#mdp-global-header-root .mdp-gh-menu-trigger:after,#mdp-global-header-root .mdp-gh-phone:before{content:"";position:absolute;top:10px;bottom:10px;width:1px;background:linear-gradient(transparent,#f7d1838a 30%,#f7d1838a 70%,transparent);pointer-events:none}
#mdp-global-header-root .mdp-gh-menu-trigger:after{right:-13px}
#mdp-global-header-root .mdp-gh-phone:before{left:-22px}
}
@media(min-width:1000px) and (max-width:1279.98px){#mdp-global-header-root .mdp-gh-menu-trigger:after{right:-6px}
#mdp-global-header-root .mdp-gh-phone:before{left:-11px}
}
#mdp-global-header-root .mdp-gh-phone{font-weight:600;letter-spacing:-.02em;font-size:16px;position:relative;gap:8px}
#mdp-global-header-root .mdp-gh-phone svg{color:var(--gh-gold);width:19px;height:19px}
#mdp-global-header-root .mdp-gh-nav-main{display:flex;align-items:center;justify-content:center;flex:none;gap:28px;margin:0 auto}
#mdp-global-header-root .mdp-gh-nav-main>*{position:relative;gap:6px;letter-spacing:-.012em}
#mdp-global-header-root .mdp-gh-nav-main .mdp-gh-icon{width:13px;height:13px;color:var(--gh-gold);stroke-width:2;transition:transform .2s ease}
#mdp-global-header-root .mdp-gh-nav-main>*[aria-current]{color:var(--gh-gold)!important}
#mdp-global-header-root .mdp-gh-nav-main>*:after{content:"";position:absolute;bottom:1px;left:calc(50% - 14px);width:28px;height:2px;border-radius:5px;background:var(--gh-gold);transform:scaleX(0);transition:transform .2s ease}
#mdp-global-header-root .mdp-gh-nav-main>*[aria-current]:after{transform:scaleX(1)}
@media(hover:hover){#mdp-global-header-root .mdp-gh-nav-main>*:hover:after{transform:scaleX(1)}
}
#mdp-global-header-root [data-mdp-cart-slot]{width:142px;flex:0 0 142px;display:flex;align-items:center;justify-content:center;height:44px}
#mdp-global-header-root .mdp-gh-line [data-mdp-cart-slot] button.mdp-fcart-trigger{width:100%;height:44px;border-radius:9999px!important;letter-spacing:0;background:linear-gradient(113deg,#ffe6a1 0%,#f7ce79 40%,#ebba61 78%,#f7d583 100%)!important;border:1px solid #ffdc91!important;color:#0b0802!important;box-shadow:inset 0 1px 0 #fff6e27d,0 3px 8px #0004;transition:filter .18s ease,box-shadow .18s ease}
#mdp-global-header-root .mdp-gh-line button.mdp-fcart-trigger .mdp-fcart-count{background:#100d07;color:#fff7e2}
#mdp-global-header-root .mdp-gh-line button.mdp-fcart-trigger svg{width:20px;height:20px;stroke-width:1.8}
#mdp-global-header-root .mdp-gh-menu-trigger .mdp-gh-compact,#mdp-global-header-root .mdp-gh-quick{display:none}
#mdp-global-header-root .mdp-gh-line .mdp-gh-menu-trigger:is(:active,[aria-expanded="true"]){color:var(--gh-gold)!important;background:#302211}
#mdp-global-header-root .mdp-gh-line .mdp-gh-nav-main>*:active,#mdp-global-header-root .mdp-gh-line .mdp-gh-phone:active,#mdp-global-header-root .mdp-gh-line .mdp-gh-quick:active{color:var(--gh-edge)!important}
#mdp-global-header-root .mdp-gh-line [data-mdp-cart-slot] button.mdp-fcart-trigger:active{background:var(--gh-edge)!important;box-shadow:none}
@media (max-width:540px){#mdp-global-header-root .mdp-gh-line .mdp-gh-phone:active{background:#2b1d05;border-color:var(--gh-edge)}
}
@media (hover:hover){#mdp-global-header-root .mdp-gh-line [data-mdp-cart-slot] button.mdp-fcart-trigger:hover{filter:brightness(1.07);box-shadow:0 2px 14px #f4bf5342}
#mdp-global-header-root .mdp-gh-logo:hover .mdp-gh-mark{transform:scale(1.08)}
#mdp-global-header-root .mdp-gh-nav-main button:hover .mdp-gh-icon{transform:translateY(2px)}
}
@media (max-width:1279.98px){#mdp-global-header-root .mdp-gh-bar{--edge:16px}
#mdp-global-header-root .mdp-gh-menu-trigger{width:44px}
#mdp-global-header-root .mdp-gh-menu-trigger .mdp-gh-wide{display:none}
#mdp-global-header-root .mdp-gh-nav-main{gap:16px}
#mdp-global-header-root .mdp-gh-nav-main>*{font-size:14px}
#mdp-global-header-root .mdp-gh-phone{font-size:15px}
#mdp-global-header-root .mdp-gh-line{gap:12px}
}
@media (max-width:1099.98px){#mdp-global-header-root [data-mdp-cart-slot]{width:62px;flex-basis:62px}
}
@media (max-width:999.98px){#mdp-global-header-root .mdp-gh-bar{--edge:12px;--rail:586px;padding-top:calc(12px + env(safe-area-inset-top,0px))}
#mdp-global-header-root .mdp-gh-line{height:62px;gap:10px;padding-inline:7px}
#mdp-global-header-root .mdp-gh-logo{width:44px;height:44px}
#mdp-global-header-root .mdp-gh-logo .mdp-gh-mark{width:31px;height:31px}
#mdp-global-header-root .mdp-gh-nav-main{display:none}
#mdp-global-header-root .mdp-gh-phone{margin-left:auto}
#mdp-global-header-root .mdp-gh-menu-trigger .mdp-gh-compact{display:inline}
#mdp-global-header-root .mdp-gh-menu-trigger{width:110px}
#mdp-global-header-root .mdp-gh-quick{display:inline-flex;align-items:center;min-height:44px;text-decoration:none!important;color:inherit!important;font-size:15px;padding:0 6px;margin-left:auto}
}
@media (max-width:759.98px){#mdp-global-header-root .mdp-gh-bar{--rail:480px}
#mdp-global-header-root .mdp-gh-quick{display:none}
}
@media (max-width:540px){#mdp-global-header-root .mdp-gh-bar{--rail:336px;--edge:10px;padding-top:calc(9px + env(safe-area-inset-top,0px))}
#mdp-global-header-root .mdp-gh-line{height:60px;gap:6px}
#mdp-global-header-root .mdp-gh-phone{width:44px;background:transparent}
#mdp-global-header-root .mdp-gh-phone span{display:none}
#mdp-global-header-root .mdp-gh-phone svg{width:20px;height:20px}
#mdp-global-header-root .mdp-gh-menu-trigger{width:104px;gap:9px;font-size:15px}
}
@media (max-width:350px){#mdp-global-header-root .mdp-gh-menu-trigger{width:94px;gap:6px}
#mdp-global-header-root .mdp-gh-line{gap:4px}
}
#mdp-global-header-root.mdp-gh-fit .mdp-gh-nav-main{display:none}
#mdp-global-header-root.mdp-gh-fit .mdp-gh-phone{margin-left:auto}
#mdp-global-header-root.mdp-gh-fit .mdp-gh-menu-trigger{width:108px}
#mdp-global-header-root.mdp-gh-fit .mdp-gh-menu-trigger .mdp-gh-compact{display:inline}
#mdp-global-header-root.mdp-gh-fit .mdp-gh-menu-trigger .mdp-gh-wide{display:none}
#mdp-global-header-root.mdp-gh-tight .mdp-gh-phone span,#mdp-global-header-root.mdp-gh-tight .mdp-gh-quick,#mdp-global-header-root.mdp-gh-tight .mdp-gh-menu-trigger span{display:none}
#mdp-global-header-root.mdp-gh-tight .mdp-gh-menu-trigger,#mdp-global-header-root.mdp-gh-tight .mdp-gh-phone{width:44px}
#mdp-global-header-root .mdp-gh-mobile-overlay,#mdp-global-header-root .mdp-gh-modal{display:none;position:fixed;inset:0;z-index:2;pointer-events:auto;background:rgba(4,3,1,.65);-webkit-backdrop-filter:blur(7px);backdrop-filter:blur(7px);overscroll-behavior:contain}
#mdp-global-header-root .mdp-gh-mobile-overlay.open,#mdp-global-header-root .mdp-gh-modal.open{display:flex;animation:mdpGhFade .17s ease-out}
#mdp-global-header-root .mdp-gh-mobile-panel,#mdp-global-header-root .mdp-gh-modal-box{background:var(--gh-paper);color:var(--gh-ink);box-shadow:0 24px 80px #08090747;pointer-events:auto;overflow:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;outline:none;overflow-wrap:anywhere;scrollbar-color:#b0ab9c transparent;scrollbar-width:thin}
#mdp-global-header-root .mdp-gh-mobile-panel{position:fixed;inset:0;margin:auto;z-index:3;display:none;max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));height:fit-content;width:min(430px,calc(100% - 24px));padding:0 24px 24px;border-radius:28px}
#mdp-global-header-root .mdp-gh-mobile-panel.open{display:block;animation:mdpGhMenu .23s ease-out}
#mdp-global-header-root .mdp-gh-mobile-panel-head,#mdp-global-header-root .mdp-gh-modal-head{display:flex;align-items:center;justify-content:space-between;position:sticky;z-index:2;top:0;background:var(--gh-paper);padding:12px 0 8px;gap:10px}
#mdp-global-header-root .mdp-gh-mobile-panel-head{padding-top:16px;border-bottom:1px solid #dedacd}
#mdp-global-header-root .mdp-gh-mobile-panel-title{font:400 29px/1.2 Georgia,serif}
#mdp-global-header-root .mdp-gh-mobile-close,#mdp-global-header-root .mdp-gh-modal-close{flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;border:1px solid #d6d1c5}
#mdp-global-header-root .mdp-gh-mobile-panel nav{display:grid}
#mdp-global-header-root .mdp-gh-mobile-panel .mdp-gh-mobile-category{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:53px;border-bottom:1px solid #ddd7ca;font-size:17px;font-weight:500;letter-spacing:-.01em}
#mdp-global-header-root .mdp-gh-mobile-category .mdp-gh-icon{color:var(--gh-bronze);width:18px;height:18px}
#mdp-global-header-root .mdp-gh-mobile-panel .mdp-gh-nav-sub{grid-template-columns:repeat(2,minmax(0,1fr));column-gap:12px;padding:15px 0}
#mdp-global-header-root .mdp-gh-nav-sub a,#mdp-global-header-root .mdp-gh-mobile-social a{min-height:44px;font-size:15px;display:flex;align-items:center}
#mdp-global-header-root .mdp-gh-mobile-panel .mdp-gh-mobile-contact{padding:18px;background:#f9efd8;border-radius:14px;margin:0 0 21px}
#mdp-global-header-root .mdp-gh-mobile-contact a{display:flex;align-items:center;gap:11px;font-size:20px;letter-spacing:0;font-weight:600;min-height:44px}
#mdp-global-header-root .mdp-gh-mobile-contact a.mdp-gh-personal{justify-content:space-between;font-size:15px;line-height:1.35;color:var(--gh-bronze)!important;border-top:1px solid #d8d0bf;margin:5px 0 -7px;padding-top:5px}
#mdp-global-header-root .mdp-gh-mobile-contact span{color:var(--gh-muted);font-size:14px;display:block}
#mdp-global-header-root .mdp-gh-mobile-social-label,#mdp-global-header-root .mdp-gh-modal-kicker{color:var(--gh-bronze);font-size:12px;font-weight:650;letter-spacing:.1em;text-transform:uppercase}
#mdp-global-header-root .mdp-gh-mobile-social{display:flex;align-items:stretch;gap:8px;margin-top:8px}
#mdp-global-header-root .mdp-gh-mobile-social a{border:1px solid #dad4c9;border-radius:999px;justify-content:center;flex:1}
#mdp-global-header-root .mdp-gh-modal{align-items:center;justify-content:center;padding:max(16px,env(safe-area-inset-top,0px)) max(16px,env(safe-area-inset-right,0px)) max(16px,env(safe-area-inset-bottom,0px)) max(16px,env(safe-area-inset-left,0px))}
#mdp-global-header-root .mdp-gh-modal-box{padding:0 32px 26px;max-height:100%;border-radius:28px;width:min(100%,790px);animation:mdpGhRise .2s ease-out}
#mdp-global-header-root .mdp-gh-modal-head{padding-top:18px;padding-bottom:9px}
#mdp-global-header-root .mdp-gh-modal-kicker{display:flex;align-items:center;gap:11px}
#mdp-global-header-root .mdp-gh-modal-kicker:before{content:"";height:1px;width:29px;flex:none;background:#ae8954}
#mdp-global-header-root .mdp-gh-modal h2{color:var(--gh-ink);font:400 clamp(29px,4vw,39px)/1.1 Georgia,serif;margin:0 0 9px;letter-spacing:-.025em}
#mdp-global-header-root .mdp-gh-modal-intro{font-size:16px;line-height:1.45;color:var(--gh-muted);margin:0 0 22px}
#mdp-global-header-root .mdp-gh-modal-grid{display:grid;gap:12px;grid-template-columns:repeat(2,minmax(0,1fr))}
#mdp-global-header-root .mdp-gh-modal .mdp-gh-modal-card{display:flex;flex-direction:column;align-items:stretch;gap:8px;min-width:0;padding:18px 20px;min-height:148px;background:#fff;border:1px solid #ded9cf;border-radius:14px;text-align:left;transition:transform .18s ease,background .18s ease,border-color .18s ease,box-shadow .18s ease}
#mdp-global-header-root .mdp-gh-modal .mdp-gh-modal-card--soon{background:#eee9df;border-color:#e4ddce}
#mdp-global-header-root .mdp-gh-modal-brand{font-size:19px;line-height:1.2;font-weight:650;letter-spacing:.015em}
#mdp-global-header-root .mdp-gh-modal-desc{font-size:15px;line-height:1.4;color:var(--gh-muted);margin-bottom:6px}
#mdp-global-header-root .mdp-gh-modal-bottom{display:flex;align-items:center;justify-content:space-between;margin-top:auto;font-size:14px;font-weight:600;color:var(--gh-bronze)}
#mdp-global-header-root .mdp-gh-modal-arrow{width:20px;height:20px}
#mdp-global-header-root .mdp-gh-modal-foot{margin:19px 0 0;padding-top:16px;border-top:1px solid #ddd7cb;color:var(--gh-muted);font-size:15px}
#mdp-global-header-root .mdp-gh-modal-foot a{display:inline-flex;align-items:center;font-weight:600;color:var(--gh-bronze)!important;white-space:nowrap}
#mdp-global-header-root .mdp-gh-modal [data-mdp-back]{display:flex;align-items:center;gap:6px;padding:0 14px 0 0;min-height:44px;font-size:15px;color:var(--gh-bronze)!important}
#mdp-global-header-root .mdp-gh-modal [data-mdp-back][hidden]{display:none}
#mdp-global-header-root .mdp-gh-modal [data-mdp-back]:not([hidden])+.mdp-gh-modal-kicker{display:none}
@media (max-width:630px){#mdp-global-header-root .mdp-gh-modal{padding:max(9px,env(safe-area-inset-top,0px)) max(9px,env(safe-area-inset-right,0px)) max(9px,env(safe-area-inset-bottom,0px)) max(9px,env(safe-area-inset-left,0px))}
#mdp-global-header-root .mdp-gh-modal-box{padding:0 16px 18px;border-radius:18px}
#mdp-global-header-root .mdp-gh-modal-head{padding-top:10px}
#mdp-global-header-root .mdp-gh-modal-grid{grid-template-columns:minmax(0,1fr);gap:9px}
#mdp-global-header-root .mdp-gh-modal .mdp-gh-modal-card{min-height:0;padding:14px 15px;gap:5px}
#mdp-global-header-root .mdp-gh-modal-desc{font-size:14px;margin-bottom:3px}
#mdp-global-header-root .mdp-gh-modal-brand{font-size:17px}
#mdp-global-header-root .mdp-gh-modal h2{font-size:28px}
#mdp-global-header-root .mdp-gh-modal-intro,#mdp-global-header-root .mdp-gh-modal-foot{font-size:15px}
#mdp-global-header-root .mdp-gh-modal-intro{margin-bottom:16px}
#mdp-global-header-root .mdp-gh-modal-kicker{font-size:11px}
}
@media (max-width:365px){#mdp-global-header-root .mdp-gh-mobile-panel{padding-inline:16px}
#mdp-global-header-root .mdp-gh-modal h2{font-size:25px}
#mdp-global-header-root .mdp-gh-nav-sub a{font-size:14px}
#mdp-global-header-root .mdp-gh-mobile-panel .mdp-gh-mobile-category{font-size:16px}
}
@media (hover:hover){#mdp-global-header-root .mdp-gh-nav-main>*:hover,#mdp-global-header-root .mdp-gh-phone:hover,#mdp-global-header-root .mdp-gh-quick:hover{color:var(--gh-gold)!important}
#mdp-global-header-root .mdp-gh-menu-trigger:hover{color:var(--gh-gold)!important;background:#231a0d}
#mdp-global-header-root .mdp-gh-mobile-panel nav a:hover,#mdp-global-header-root .mdp-gh-mobile-category:hover{color:var(--gh-bronze)!important}
#mdp-global-header-root .mdp-gh-mobile-close:hover,#mdp-global-header-root .mdp-gh-modal-close:hover,#mdp-global-header-root .mdp-gh-mobile-social a:hover{background:#f9ebce}
#mdp-global-header-root .mdp-gh-modal .mdp-gh-modal-card:hover{background:#fff8e6;border-color:#c2871d;transform:translateY(-2px);box-shadow:0 8px 18px #3a2f1910}
}
#mdp-floating-cart-root #mdp-cart-dialog{--paper:#fffbf3;--ink:#100e09;--gold:#ffda84;--bronze:#754900;--muted:#5a5145}
#mdp-floating-cart-root #mdp-cart-dialog .mc-main,#mdp-floating-cart-root #mdp-cart-dialog .mc-counter,#mdp-floating-cart-root #mdp-cart-dialog .mc-counter button,#mdp-floating-cart-root #mdp-cart-dialog .mc-services button,#mdp-floating-cart-root #mdp-cart-dialog .mc-actions button{border-radius:999px}
@media(min-width:661px){#mdp-floating-cart-root #mdp-cart-dialog{border-radius:29px}
}
html.mdp-gh-scroll-lock,body.mdp-gh-scroll-lock{overflow:hidden!important;overscroll-behavior:none}
:where(#mdp-home,#mdp-categories,#mdp-personal-contacts,#mdp-why,#mdp-process,#mdp-gallery){scroll-margin-block-start:calc(var(--mdp-header-height,72px) + 10px)}
@keyframes mdpGhMenu{from{transform:translateY(-8px) scale(.99);opacity:.2}
}
@keyframes mdpGhFade{from{opacity:0}
}
@keyframes mdpGhRise{from{transform:translateY(12px);opacity:.2}
}
@media(prefers-reduced-motion:reduce){#mdp-global-header-root *,#mdp-global-header-root *:before,#mdp-global-header-root *:after{animation:none!important;transition:none!important}
}
@media print{#mdp-global-header-root{display:none!important}
}
`;
  const tpl=document.createElement('template');
  tpl.innerHTML=`<div id="mdp-global-header-root">
<header class="mdp-gh-bar" aria-label="Шапка сайта">
<div class="mdp-gh-line">
<a class="mdp-gh-logo" href="https://magazin-dveri-i-pola.ru/#mdp-home" data-mdp-nav-key="home" aria-label="Магазин дверей и пола. На главную"> <svg class="mdp-gh-mark" viewBox="0 0 36 36" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="1.9" d="M2.5 29H10V5.5h16V29h7.5M19 29h7"/><path fill="currentColor" fill-rule="evenodd" d="M12.4 8.2 22.7 11v15l-10.3 4.7ZM19 18.7a1 1 0 1 0 2 0 1 1 0 1 0-2 0"/></svg> </a>
<button type="button" class="mdp-gh-menu-trigger" aria-label="Открыть меню и каталог" aria-haspopup="dialog" aria-controls="mdp-gh-mobile-panel" aria-expanded="false"><svg class="mdp-gh-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 5.5h20M2 12h20M2 18.5h13"/></svg><span class="mdp-gh-wide">Меню</span><span class="mdp-gh-compact">Каталог</span></button>
<nav class="mdp-gh-nav-main" aria-label="Каталог товаров"><button type="button" data-mdp-open="entrance" data-mdp-nav-key="entrance" aria-haspopup="dialog" aria-controls="mdp-gh-pane-entrance">Входные двери<svg class="mdp-gh-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 8.5l7 7 7-7"/></svg></button>
<button type="button" data-mdp-open="interior" data-mdp-nav-key="interior" aria-haspopup="dialog" aria-controls="mdp-gh-pane-interior">Межкомнатные двери<svg class="mdp-gh-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 8.5l7 7 7-7"/></svg></button>
<button type="button" data-mdp-open="flooring" data-mdp-nav-key="flooring" aria-haspopup="dialog" aria-controls="mdp-gh-pane-flooring">Напольные покрытия<svg class="mdp-gh-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 8.5l7 7 7-7"/></svg></button>
<a href="https://magazin-dveri-i-pola.ru/furnitura" data-mdp-nav-key="handles">Фурнитура</a></nav>
<a class="mdp-gh-quick" href="https://magazin-dveri-i-pola.ru/contacts">Контакты</a>
<a class="mdp-gh-phone" href="tel:+79168371959" aria-label="Позвонить по номеру 8 916 837-19-59"><svg class="mdp-gh-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7.2 3.5 9.1 7a1.7 1.7 0 0 1-.25 2l-1.2 1.2a14.1 14.1 0 0 0 6.15 6.15l1.2-1.2a1.7 1.7 0 0 1 2-.25l3.5 1.9a1.7 1.7 0 0 1 .85 1.9l-.35 1.55a1.7 1.7 0 0 1-1.66 1.33C10.2 21.58 2.42 13.8 2.42 4.66A1.7 1.7 0 0 1 3.75 3l1.55-.35a1.7 1.7 0 0 1 1.9.85Z"/></svg><span>8 916 837-19-59</span></a>
<div data-mdp-cart-slot></div> </div> </header>
<div class="mdp-gh-mobile-overlay" aria-hidden="true"></div>
<div class="mdp-gh-mobile-panel" id="mdp-gh-mobile-panel" role="dialog" aria-modal="true" aria-labelledby="mdp-gh-menu-title" aria-hidden="true" inert tabindex="-1">
<div class="mdp-gh-mobile-panel-head"><span class="mdp-gh-mobile-panel-title" id="mdp-gh-menu-title">Каталог</span><button class="mdp-gh-mobile-close" type="button" data-mdp-close aria-label="Закрыть меню"><svg class="mdp-gh-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 5l14 14m0-14L5 19"/></svg></button></div>
<nav aria-label="Разделы каталога"><button type="button" class="mdp-gh-mobile-category" data-mdp-open="entrance" data-mdp-nav-key="entrance" aria-haspopup="dialog" aria-controls="mdp-gh-pane-entrance">Входные двери<svg class="mdp-gh-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9 5l7 7-7 7"/></svg></button>
<button type="button" class="mdp-gh-mobile-category" data-mdp-open="interior" data-mdp-nav-key="interior" aria-haspopup="dialog" aria-controls="mdp-gh-pane-interior">Межкомнатные двери<svg class="mdp-gh-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9 5l7 7-7 7"/></svg></button>
<button type="button" class="mdp-gh-mobile-category" data-mdp-open="flooring" data-mdp-nav-key="flooring" aria-haspopup="dialog" aria-controls="mdp-gh-pane-flooring">Напольные покрытия<svg class="mdp-gh-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9 5l7 7-7 7"/></svg></button>
<a class="mdp-gh-mobile-category" href="https://magazin-dveri-i-pola.ru/furnitura" data-mdp-nav-key="handles">Фурнитура<svg class="mdp-gh-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9 5l7 7-7 7"/></svg></a></nav>
<nav class="mdp-gh-nav-sub" aria-label="Информация о магазине"><a href="https://magazin-dveri-i-pola.ru/#mdp-home">Главная</a>
<a href="https://magazin-dveri-i-pola.ru/#mdp-categories">Весь каталог</a>
<a href="https://magazin-dveri-i-pola.ru/akcii">Акции UTDOORS</a>
<a href="https://magazin-dveri-i-pola.ru/#mdp-why">Преимущества</a>
<a href="https://magazin-dveri-i-pola.ru/#mdp-process">Как работаем</a>
<a href="https://magazin-dveri-i-pola.ru/#mdp-gallery">Интерьеры</a>
<a href="https://magazin-dveri-i-pola.ru/contacts">Контакты</a>
<a href="https://magazin-dveri-i-pola.ru/mezhkomnatnye-dveri">Межкомнатные двери</a><a href="https://magazin-dveri-i-pola.ru/dveri-na-kvartiru">Проект квартиры</a><a href="https://magazin-dveri-i-pola.ru/sovety">Советы</a><a href="https://magazin-dveri-i-pola.ru/cooperation">Сотрудничество</a> </nav>
<div class="mdp-gh-mobile-contact"><span>Консультация и подбор</span><a href="tel:+79168371959"><svg class="mdp-gh-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7.2 3.5 9.1 7a1.7 1.7 0 0 1-.25 2l-1.2 1.2a14.1 14.1 0 0 0 6.15 6.15l1.2-1.2a1.7 1.7 0 0 1 2-.25l3.5 1.9a1.7 1.7 0 0 1 .85 1.9l-.35 1.55a1.7 1.7 0 0 1-1.66 1.33C10.2 21.58 2.42 13.8 2.42 4.66A1.7 1.7 0 0 1 3.75 3l1.55-.35a1.7 1.7 0 0 1 1.9.85Z"/></svg>8 916 837-19-59</a><a class="mdp-gh-personal" href="https://t.me/Van_Aleksandr_Z" target="_blank" rel="noopener noreferrer">Написать Александру в Telegram <svg class="mdp-gh-icon mdp-gh-modal-arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12h16M13 5l7 7-7 7"/></svg></a></div>
<div class="mdp-gh-mobile-social-label">Каналы и сообщества</div>
<div class="mdp-gh-mobile-social"><a href="https://vk.ru/magazin_dveri_pola" target="_blank" rel="noopener noreferrer" aria-label="Сообщество ВКонтакте">ВК</a>
<a href="https://max.ru/channel_magazin_dverei_i_pola" target="_blank" rel="noopener noreferrer" aria-label="Канал MAX">MAX</a>
<a href="https://t.me/Dveri_i_Pol" target="_blank" rel="noopener noreferrer" aria-label="Канал Telegram">Telegram</a> </div>
<div class="mdp-gh-brand"><img class="mdp-gh-logo-image" src="https://optim.tildacdn.pub/tila3666-3161-4532-b638-363239616566/-/format/webp/albero_logo_gold_tra.png.webp" alt="Магазин дверей и пола" loading="eager" decoding="async"></div> </div>
<section class="mdp-gh-modal mdp-gh-modal--entrance" id="mdp-gh-pane-entrance" data-mdp-modal="entrance" aria-hidden="true" inert>
<div class="mdp-gh-modal-box" role="dialog" aria-modal="true" aria-labelledby="mdp-gh-entrance-title" tabindex="-1">
<div class="mdp-gh-modal-head">
<button type="button" data-mdp-back hidden><svg class="mdp-gh-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 12H4M11 5l-7 7 7 7"/></svg>Назад</button>
<div class="mdp-gh-modal-kicker">Каталог и конструкторы</div>
<button type="button" class="mdp-gh-modal-close" data-mdp-close aria-label="Закрыть окно"><svg class="mdp-gh-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 5l14 14m0-14L5 19"/></svg></button> </div>
<h2 id="mdp-gh-entrance-title">Входные двери</h2> <p class="mdp-gh-modal-intro">Выберите готовую модель или соберите свою комплектацию.</p>
<div class="mdp-gh-modal-grid"><a class="mdp-gh-modal-card" href="https://magazin-dveri-i-pola.ru/vhodnye-dveri"> <span class="mdp-gh-modal-brand">Готовые модели</span> <span class="mdp-gh-modal-desc">Двери в квартиру и частный дом. Фотографии, характеристики и цены.</span> <span class="mdp-gh-modal-bottom"><span>Открыть каталог</span><svg class="mdp-gh-icon mdp-gh-modal-arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12h16M13 5l7 7-7 7"/></svg></span> </a><a class="mdp-gh-modal-card" href="https://magazin-dveri-i-pola.ru/vh-utdoors"> <span class="mdp-gh-modal-brand">UTDOORS</span> <span class="mdp-gh-modal-desc">Выбор полотна и сменной панели для внутренней отделки.</span> <span class="mdp-gh-modal-bottom"><span>Открыть конструктор</span><svg class="mdp-gh-icon mdp-gh-modal-arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12h16M13 5l7 7-7 7"/></svg></span> </a><a class="mdp-gh-modal-card" href="https://magazin-dveri-i-pola.ru/cmdoors"> <span class="mdp-gh-modal-brand">COMMAND DOORS</span> <span class="mdp-gh-modal-desc">Панели, ручки и замки, в том числе электронные.</span> <span class="mdp-gh-modal-bottom"><span>Открыть конструктор</span><svg class="mdp-gh-icon mdp-gh-modal-arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12h16M13 5l7 7-7 7"/></svg></span> </a><a class="mdp-gh-modal-card" href="https://magazin-dveri-i-pola.ru/vandraft"> <span class="mdp-gh-modal-brand">VANDRAFT</span> <span class="mdp-gh-modal-desc">Подбор внешней и внутренней отделки двери.</span> <span class="mdp-gh-modal-bottom"><span>Открыть конструктор</span><svg class="mdp-gh-icon mdp-gh-modal-arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12h16M13 5l7 7-7 7"/></svg></span> </a></div>
<div class="mdp-gh-modal-foot">Поможем с выбором и замером.
<a href="tel:+79168371959">8 916 837-19-59</a></div> </div> </section>
<section class="mdp-gh-modal mdp-gh-modal--interior" id="mdp-gh-pane-interior" data-mdp-modal="interior" aria-hidden="true" inert>
<div class="mdp-gh-modal-box" role="dialog" aria-modal="true" aria-labelledby="mdp-gh-interior-title" tabindex="-1">
<div class="mdp-gh-modal-head">
<button type="button" data-mdp-back hidden><svg class="mdp-gh-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 12H4M11 5l-7 7 7 7"/></svg>Назад</button>
<div class="mdp-gh-modal-kicker">Коллекции</div>
<button type="button" class="mdp-gh-modal-close" data-mdp-close aria-label="Закрыть окно"><svg class="mdp-gh-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 5l14 14m0-14L5 19"/></svg></button> </div>
<h2 id="mdp-gh-interior-title">Межкомнатные двери</h2> <p class="mdp-gh-modal-intro">Выберите фабрику, чтобы посмотреть модели и цены.</p>
<div class="mdp-gh-modal-grid"><a class="mdp-gh-modal-card" href="https://magazin-dveri-i-pola.ru/albero"> <span class="mdp-gh-modal-brand">ALBERO</span> <span class="mdp-gh-modal-desc">Коллекции дверей, варианты покрытий и расчёт комплекта.</span> <span class="mdp-gh-modal-bottom"><span>Открыть каталог</span><svg class="mdp-gh-icon mdp-gh-modal-arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12h16M13 5l7 7-7 7"/></svg></span> </a><a class="mdp-gh-modal-card" href="https://magazin-dveri-i-pola.ru/utdoors"> <span class="mdp-gh-modal-brand">UTDOORS</span> <span class="mdp-gh-modal-desc">Серии, оттенки полотна и варианты остекления.</span> <span class="mdp-gh-modal-bottom"><span>Открыть каталог</span><svg class="mdp-gh-icon mdp-gh-modal-arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12h16M13 5l7 7-7 7"/></svg></span> </a><a class="mdp-gh-modal-card" href="https://magazin-dveri-i-pola.ru/vfd"> <span class="mdp-gh-modal-brand">ВФД</span> <span class="mdp-gh-modal-desc">Межкомнатные двери Владимирской фабрики.</span> <span class="mdp-gh-modal-bottom"><span>Открыть каталог</span><svg class="mdp-gh-icon mdp-gh-modal-arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12h16M13 5l7 7-7 7"/></svg></span> </a><button class="mdp-gh-modal-card mdp-gh-modal-card--soon" type="button" data-mdp-open="geona" aria-controls="mdp-gh-pane-geona" aria-haspopup="dialog"> <span class="mdp-gh-modal-brand">GEONA</span> <span class="mdp-gh-modal-desc">Скоро в каталоге. Готовим подборку новых коллекций.</span> <span class="mdp-gh-modal-bottom"><span>Подробнее</span><svg class="mdp-gh-icon mdp-gh-modal-arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12h16M13 5l7 7-7 7"/></svg></span> </button></div>
<div class="mdp-gh-modal-foot">Поможем с выбором и замером.
<a href="tel:+79168371959">8 916 837-19-59</a> · <a href="https://magazin-dveri-i-pola.ru/akcii">Акции UTDOORS</a></div> </div> </section>
<section class="mdp-gh-modal mdp-gh-modal--flooring" id="mdp-gh-pane-flooring" data-mdp-modal="flooring" aria-hidden="true" inert>
<div class="mdp-gh-modal-box" role="dialog" aria-modal="true" aria-labelledby="mdp-gh-flooring-title" tabindex="-1">
<div class="mdp-gh-modal-head">
<button type="button" data-mdp-back hidden><svg class="mdp-gh-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 12H4M11 5l-7 7 7 7"/></svg>Назад</button>
<div class="mdp-gh-modal-kicker">Каталог</div>
<button type="button" class="mdp-gh-modal-close" data-mdp-close aria-label="Закрыть окно"><svg class="mdp-gh-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 5l14 14m0-14L5 19"/></svg></button> </div>
<h2 id="mdp-gh-flooring-title">Напольные покрытия</h2> <p class="mdp-gh-modal-intro">Выберите покрытие, чтобы рассчитать количество материала.</p>
<div class="mdp-gh-modal-grid"><a class="mdp-gh-modal-card" href="https://magazin-dveri-i-pola.ru/laminat"> <span class="mdp-gh-modal-brand">Ламинат</span> <span class="mdp-gh-modal-desc">Коллекции и декоры. Расчёт количества упаковок с запасом на укладку.</span> <span class="mdp-gh-modal-bottom"><span>Открыть каталог</span><svg class="mdp-gh-icon mdp-gh-modal-arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12h16M13 5l7 7-7 7"/></svg></span> </a><a class="mdp-gh-modal-card" href="https://magazin-dveri-i-pola.ru/linoleum"> <span class="mdp-gh-modal-brand">Линолеум</span> <span class="mdp-gh-modal-desc">Выбор ширины рулона и расчёт длины отреза по размерам комнаты.</span> <span class="mdp-gh-modal-bottom"><span>Открыть каталог</span><svg class="mdp-gh-icon mdp-gh-modal-arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12h16M13 5l7 7-7 7"/></svg></span> </a></div>
<div class="mdp-gh-modal-foot">Поможем с выбором и замером.
<a href="tel:+79168371959">8 916 837-19-59</a></div> </div> </section>
<section class="mdp-gh-modal mdp-gh-modal--geona" id="mdp-gh-pane-geona" data-mdp-modal="geona" aria-hidden="true" inert>
<div class="mdp-gh-modal-box" role="dialog" aria-modal="true" aria-labelledby="mdp-gh-geona-title" tabindex="-1">
<div class="mdp-gh-modal-head">
<button type="button" data-mdp-back hidden><svg class="mdp-gh-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 12H4M11 5l-7 7 7 7"/></svg>Назад</button>
<div class="mdp-gh-modal-kicker">Скоро в каталоге</div>
<button type="button" class="mdp-gh-modal-close" data-mdp-close aria-label="Закрыть окно"><svg class="mdp-gh-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 5l14 14m0-14L5 19"/></svg></button> </div>
<h2 id="mdp-gh-geona-title">GEONA</h2> <p class="mdp-gh-modal-intro">Мы готовим коллекции GEONA. Пока можно посмотреть модели других фабрик.</p>
<div class="mdp-gh-modal-grid"><a class="mdp-gh-modal-card" href="https://magazin-dveri-i-pola.ru/albero"> <span class="mdp-gh-modal-brand">ALBERO</span> <span class="mdp-gh-modal-desc">Коллекции дверей, варианты покрытий и расчёт комплекта.</span> <span class="mdp-gh-modal-bottom"><span>Открыть каталог</span><svg class="mdp-gh-icon mdp-gh-modal-arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12h16M13 5l7 7-7 7"/></svg></span> </a><a class="mdp-gh-modal-card" href="https://magazin-dveri-i-pola.ru/utdoors"> <span class="mdp-gh-modal-brand">UTDOORS</span> <span class="mdp-gh-modal-desc">Серии, оттенки полотна и варианты остекления.</span> <span class="mdp-gh-modal-bottom"><span>Открыть каталог</span><svg class="mdp-gh-icon mdp-gh-modal-arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12h16M13 5l7 7-7 7"/></svg></span> </a><a class="mdp-gh-modal-card" href="https://magazin-dveri-i-pola.ru/vfd"> <span class="mdp-gh-modal-brand">ВФД</span> <span class="mdp-gh-modal-desc">Межкомнатные двери Владимирской фабрики.</span> <span class="mdp-gh-modal-bottom"><span>Открыть каталог</span><svg class="mdp-gh-icon mdp-gh-modal-arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12h16M13 5l7 7-7 7"/></svg></span> </a></div>
<div class="mdp-gh-modal-foot">Поможем с выбором и замером.
<a href="tel:+79168371959">8 916 837-19-59</a></div> </div> </section> </div>`;
  const root=tpl.content.firstElementChild;
  root.dataset.mdpGlobalReady='1';
  document.head.append(style);
  document.body.append(root);
  const find=s=>root.querySelector(s);
  const bar=find('.mdp-gh-bar'),line=find('.mdp-gh-line'),trigger=find('.mdp-gh-menu-trigger');
  const menu=find('.mdp-gh-mobile-panel'),overlay=find('.mdp-gh-mobile-overlay'),logo=find('.mdp-gh-logo-image');
  const loaded=()=>logo.parentElement.classList.toggle('is-loaded',logo.naturalWidth>0);
  logo.addEventListener('load',loaded);
  logo.addEventListener('error',loaded);
  if(logo.complete)loaded();

  const page=location.pathname.replace(/\/+$/,'')||'/';
  const sections={'/':'home','/albero':'interior','/vfd':'interior','/utdoors':'interior',
   '/vhodnye-dveri':'entrance','/vh-utdoors':'entrance','/cmdoors':'entrance','/vandraft':'entrance',
   '/furnitura':'handles','/laminat':'flooring','/linoleum':'flooring'};
  const section=sections[page]||(page.startsWith('/albero/')?'interior':null);
  for(const el of root.querySelectorAll('[data-mdp-nav-key]')){
   if(el.dataset.mdpNavKey===section)el.setAttribute('aria-current','page');
  }
  function fit(){
   root.classList.remove('mdp-gh-fit','mdp-gh-tight');
   if(line.scrollWidth>line.clientWidth+1)root.classList.add('mdp-gh-fit');
   if(line.scrollWidth>line.clientWidth+1)root.classList.add('mdp-gh-tight');
   const height=bar.offsetHeight+'px';
   const html=document.documentElement;
   if(html.style.getPropertyValue('--mdp-header-height')!==height)html.style.setProperty('--mdp-header-height',height);
  }
  if('ResizeObserver' in window)new ResizeObserver(fit).observe(bar);
  window.addEventListener('resize',fit,{passive:true});
  fit();
  if(document.fonts)document.fonts.ready.then(fit);

  let current=null,returnTo=null;
  const stack=[];
  const box=el=>el===menu?menu:el.querySelector('.mdp-gh-modal-box');
  function focus(el){
   if(el&&el.isConnected&&el.getClientRects().length)el.focus({preventScroll:true});
  }
  function visible(el,open){
   if(!open&&el.contains(document.activeElement))document.activeElement.blur();
   el.classList.toggle('open',open);
   el.toggleAttribute('inert',!open);
   el.setAttribute('aria-hidden',String(!open));
   if(el===menu){
    overlay.classList.toggle('open',open);
    trigger.setAttribute('aria-expanded',String(open));
   }
  }
  function lock(value){
   for(const node of [document.documentElement,document.body])node.classList.toggle('mdp-gh-scroll-lock',value);
  }
  function show(el,from){
   if(!el||current===el)return;
   if(current){
    stack.push({el:current,from,y:box(current).scrollTop});
    visible(current,false);
   }else{
    returnTo=from;
    lock(true);
   }
   current=el;
   const back=el.querySelector('[data-mdp-back]');
   if(back)back.hidden=stack.length===0;
   visible(el,true);
   box(el).scrollTop=0;
   focus(el.querySelector('[data-mdp-close]'));
  }
  function close(restore){
   if(!current)return;
   visible(current,false);
   current=null;
   stack.length=0;
   lock(false);
   if(restore)focus(returnTo&&returnTo.getClientRects().length?returnTo:trigger);
   returnTo=null;
  }
  function previous(){
   if(!stack.length)return close(true);
   const p=stack.pop();
   visible(current,false);
   current=p.el;
   visible(current,true);
   box(current).scrollTop=p.y;
   focus(p.from);
  }
  trigger.addEventListener('click',()=>current?close(true):show(menu,trigger));
  root.addEventListener('click',e=>{
   const target=e.target;
   const open=target.closest('[data-mdp-open]');
   if(open){
    e.preventDefault();
    return show(find('[data-mdp-modal="'+open.dataset.mdpOpen+'"]'),open);
   }
   if(!current)return;
   if(target.closest('[data-mdp-back]'))previous();
   else if(target===overlay||(target===current&&current!==menu)||target.closest('[data-mdp-close]'))close(true);
   else if(target.closest('a[href]'))close(false);
  });
  document.addEventListener('keydown',e=>{
   if(!current||e.defaultPrevented)return;
   if(e.key==='Escape'){
    e.preventDefault();
    e.stopPropagation();
    return previous();
   }
   if(e.key!=='Tab')return;
   const list=Array.from(current.querySelectorAll('a[href],button:not([disabled])')).filter(el=>el.getClientRects().length);
   const first=list[0],last=list[list.length-1];
   if(!current.contains(document.activeElement)||document.activeElement===(e.shiftKey?first:last)){
    e.preventDefault();
    focus(e.shiftKey?last:first);
   }
  },true);

  // Уступаем место открытым карточкам, Tilda Popup, корзине и юридическим окнам.
  const dialogs='[data-mdp-cart-modal].open,.t-popup_show,.t-store__prod-popup_show,.fancybox__container,.pswp--open,.glightbox-container,.mfp-ready,dialog[open],[role="dialog"][aria-modal="true"],[role="dialog"][aria-hidden="false"],[data-modal][data-state="open"],[data-popup][data-state="open"],:is([class*="modal"],[class*="popup"],[class*="dialog"],[class*="overlay"]):is(.open,.is-open,.visible,.show,.active)';
  function blocks(el){
   if(root.contains(el)||el.closest('[hidden],[inert],[aria-hidden="true"]'))return false;
   if(el.closest('#mdp-floating-cart-root'))return el.matches('[data-mdp-cart-modal].open');
   const css=getComputedStyle(el);
   if(css.visibility!=='visible'||css.display==='none'||(css.opacity==='0'&&css.pointerEvents==='none'))return false;
   const rect=el.getBoundingClientRect();
   return rect.width>1&&rect.height>1&&rect.bottom>0&&rect.right>0&&rect.top<innerHeight&&rect.left<innerWidth;
  }
  let frame=0;
  function sync(){
   frame=0;
   const hidden=Array.prototype.some.call(document.querySelectorAll(dialogs),blocks);
   if(hidden&&current)close(false);
   root.classList.toggle('mdp-gh-suspended',hidden);
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(sync)}
  const observer=new MutationObserver(records=>{
   if(!root.isConnected)return observer.disconnect();
   for(const rec of records){
    const el=rec.target;
    if(root.contains(el))continue;
    if(rec.type==='attributes'){
     // При закрытии нативный dialog уже потерял open, поэтому он не подходит под dialog[open].
     if(el===document.documentElement||el===document.body||el.matches('dialog,[role="dialog"],[data-popup],[data-modal]')||el.matches(dialogs)
       ||/popup|modal|dialog|overlay|fancybox|pswp|mfp-|glightbox/.test(el.className+' '+rec.oldValue)
       ||(el.childElementCount&&rec.attributeName!=='class'&&el.querySelector(dialogs)))return schedule();
    }else if([...rec.addedNodes,...rec.removedNodes].some(n=>n.nodeType===1&&(n.matches(dialogs)||n.querySelector(dialogs))))return schedule();
   }
  });
  observer.observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeOldValue:true,
   attributeFilter:['class','style','aria-hidden','aria-modal','hidden','open','data-state','data-open','inert']});
  document.addEventListener('mdp:cart:visibility',sync);
  document.addEventListener('transitionend',e=>{if(!root.contains(e.target)&&e.target instanceof Element&&e.target.matches(dialogs))schedule()});
  window.addEventListener('pageshow',()=>{close(false);sync();fit()});
  window.addEventListener('pagehide',()=>close(false));
  sync();
  document.dispatchEvent(new CustomEvent('mdp:header:ready'));
 }
 if(document.body)init();
 else document.addEventListener('DOMContentLoaded',init,{once:true});
})();
