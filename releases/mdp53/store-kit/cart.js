/* МДП. Общая корзина 4.2 на основе парных пачек EGGER с реквизитами в печатном расчёте.
   HEADER, один T123 вместо блока корзины. Скрипт подключается с defer. */
(function(){
'use strict';
const ROOT='mdp-floating-cart-root',KEY='mdp_cart_v1',CONTACT='Van_Aleksandr_Z';
// The single HEADER loader may reserve the legacy lock while the integrity-checked module downloads.
const edition='53.unified.1';
if(document.getElementById(ROOT)||window.MDPCart||
   (window.__mdpCartInitV41&&window.__mdp53Reservation!==edition))return;
delete window.__mdp53Reservation;
window.__mdpCartInitV41=true;
const template=document.createElement('template');
template.innerHTML=`<style>
#mdp-floating-cart-root{font:400 15px/1.5 Arial,Helvetica,sans-serif;color:#20221f;--bronze:#79532b;--line:#dedbd2;--ink:#20221f;--muted:#65665f;--paper:#f8f6f1;--gold:#e2c28b}
#mdp-floating-cart-root>button[data-mdp-cart-open]{position:fixed;top:calc(82px + env(safe-area-inset-top,0px));right:16px;z-index:2147482500}
:is(#mdp-global-header-root,#mdp-floating-cart-root) button.mdp-fcart-trigger{box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:8px;cursor:pointer;pointer-events:auto;font:600 14px/1 Arial,sans-serif;border:1px solid #e2c28b99!important;border-radius:12px!important;background:#f9dc9e12!important;color:#ffe1ab!important;width:142px;height:44px;padding:0;margin:0;transition:background .18s ease;flex-shrink:0}
:is(#mdp-global-header-root,#mdp-floating-cart-root) button.mdp-fcart-trigger:hover{background:#e2c28b30!important}
#mdp-floating-cart-root>button[data-mdp-cart-open]{background-color:#20221f!important}
:is(#mdp-global-header-root,#mdp-floating-cart-root) button.mdp-fcart-trigger .mdp-fcart-count{display:inline-flex;align-items:center;justify-content:center;height:22px;min-width:22px;background:#e2c28b;color:#22231f;font:bold 12px/1 Arial,sans-serif;border-radius:18px;padding:0 4px;box-sizing:border-box}
:is(#mdp-global-header-root,#mdp-floating-cart-root) button.mdp-fcart-trigger svg{display:block;width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.75;flex-shrink:0}
@media(max-width:1099.98px){
:is(#mdp-global-header-root,#mdp-floating-cart-root) button.mdp-fcart-trigger{width:62px;gap:4px}
:is(#mdp-global-header-root,#mdp-floating-cart-root) button.mdp-fcart-trigger .mdp-fcart-label{display:none}
}
html.mdp-cart-lock,body.mdp-cart-modal-lock{overflow:hidden!important;overscroll-behavior:none}
#mdp-floating-cart-root [hidden]{display:none!important}
#mdp-cart-dialog,#mdp-cart-dialog *{box-sizing:border-box}
#mdp-cart-dialog :where(h2,h3,p,button,a,input,textarea,summary){letter-spacing:normal;color:inherit;font:inherit;margin:0;text-transform:none;text-decoration:none;padding:0}
#mdp-cart-dialog :where(button,a,summary){cursor:pointer;touch-action:manipulation}
#mdp-cart-dialog :where(button,a){display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;background:transparent;border:0;border-radius:10px;font-weight:600;appearance:none;transition:color .16s,background .16s}
#mdp-cart-dialog button:disabled{opacity:.42;cursor:default}
#mdp-cart-dialog :focus-visible,button[data-mdp-cart-open]:focus-visible{outline:3px solid #b68b47!important;outline-offset:2px}
#mdp-cart-dialog svg{display:block;width:19px;height:19px;stroke:currentColor;stroke-width:1.7;fill:none;flex:none}
#mdp-floating-cart-root .mdp-cart-modal{position:fixed;inset:0;display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr);place-items:center;z-index:2147483630;background:#111510ad;-webkit-backdrop-filter:blur(7px);backdrop-filter:blur(7px);visibility:hidden;opacity:0;transition:opacity .2s,visibility .2s;pointer-events:none;padding:20px}
#mdp-floating-cart-root .mdp-cart-modal.open{pointer-events:auto;visibility:visible;opacity:1;transition:opacity .2s}
#mdp-cart-dialog [data-mdp-cart-close]:focus-visible{outline:3px solid #eabb6c;outline-offset:3px}
#mdp-cart-dialog{max-height:calc(100vh - 40px);max-height:calc(100dvh - 40px);position:relative;display:flex;flex-direction:column;background:var(--paper);width:min(1090px,100%);min-width:0;border-radius:23px;overflow:hidden;box-shadow:0 26px 100px #11131065;transform:translateY(12px);transition:transform .23s;text-align:left;overflow-wrap:anywhere;line-height:1.45}
.open #mdp-cart-dialog{transform:none}
#mdp-cart-dialog .mc-top,#mdp-cart-dialog .mc-foot,#mdp-cart-dialog .mc-undo,#mdp-cart-dialog .mc-alert{display:flex;align-items:center;flex:none;gap:14px;padding:14px 30px}
#mdp-cart-dialog .mc-top{background:var(--ink);color:#fffaf0;border-bottom:1px solid #e2c28b70}
#mdp-cart-dialog .mc-top h2,#mdp-cart-dialog .mc-empty h3,#mdp-cart-dialog .mc-pbox h3{font:400 34px/1.12 Georgia,serif;letter-spacing:-.03em}
#mdp-cart-dialog .mc-top span{font-size:14px;color:#edce9b;margin-top:6px}
#mdp-cart-dialog .mc-top button{width:44px;color:#fff;background:#ffffff0b;border:1px solid #ffffff36;border-radius:50%;margin-left:auto}
#mdp-cart-dialog .mc-top button:hover{background:#ffffff26}
#mdp-cart-dialog .mc-top svg{width:22px;height:22px}
#mdp-cart-dialog .mc-alert,#mdp-cart-dialog .mc-undo{background:#f4e5ca;color:#553b1e;padding-block:5px;font-size:14px}
#mdp-cart-dialog .mc-alert{background:#feebdf;padding-block:10px}
#mdp-cart-dialog .mc-undo span{min-width:0;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
#mdp-cart-dialog .mc-undo button{flex:none;text-decoration:underline;min-height:36px}
#mdp-cart-dialog .mc-scroll{overflow:auto;overscroll-behavior:contain;min-height:0;padding:24px;scroll-padding-bottom:12px}
#mdp-cart-dialog .mc-grid{display:grid;grid-template-columns:minmax(0,1fr) 330px;gap:22px;align-items:start}
#mdp-cart-dialog .mc-left{min-width:0}
#mdp-cart-dialog .mdp-cart-item{display:grid;grid-template-columns:104px minmax(0,1fr) auto;grid-template-areas:'photo info amount' 'photo controls controls';align-items:start;gap:16px;padding:18px;background:white;border:1px solid var(--line);border-radius:16px}
#mdp-cart-dialog .mdp-cart-item+.mdp-cart-item{margin-top:12px}
#mdp-cart-dialog .mc-photo{grid-area:photo;min-width:0;width:100%;aspect-ratio:4/5;display:flex;align-items:center;justify-content:center;gap:2px;border-radius:10px;background:linear-gradient(130deg,#f7f5ef,#eae5da);overflow:hidden;color:#987b51}
#mdp-cart-dialog .mc-photo svg{width:44%;height:44%;stroke-width:1.1}
#mdp-cart-dialog .mc-photo img{width:100%;min-width:0;height:100%;object-fit:contain;flex:1}
#mdp-cart-dialog .mc-info{grid-area:info;min-width:0}
#mdp-cart-dialog .mc-info h3{font-size:17px;font-weight:600;line-height:1.28;margin:5px 0}
#mdp-cart-dialog .mc-meta{font-size:12px;color:var(--bronze);line-height:1.35}
#mdp-cart-dialog .mc-spec,#mdp-cart-dialog .mc-opts{font-size:14px;color:#565951;white-space:pre-line}
#mdp-cart-dialog .mc-opts{margin-top:5px}
#mdp-cart-dialog .mc-opts summary{font-weight:600;color:var(--bronze);padding:4px 0}
#mdp-cart-dialog .mc-price{grid-area:amount;text-align:right;font-size:17px;font-weight:700;line-height:1.35;max-width:180px;font-variant-numeric:tabular-nums}
#mdp-cart-dialog .mc-price small{display:block;font-size:13px;font-weight:400;color:var(--muted);margin-top:3px}
#mdp-cart-dialog .mc-price.mc-pending{font-size:14px;color:var(--bronze)}
#mdp-cart-dialog .mc-controls{grid-area:controls;display:flex;align-items:center;flex-wrap:wrap;gap:6px 12px;min-width:0}
#mdp-cart-dialog .mc-controls .mc-unit{font-size:13px;color:var(--muted)}
#mdp-cart-dialog .mc-counter{display:flex;border:1px solid #d5d3c9;border-radius:11px;align-items:center;flex-shrink:0}
#mdp-cart-dialog .mc-counter button{width:40px;font-size:20px;font-weight:400}
#mdp-cart-dialog .mc-counter input{border:none;background:none;min-width:0;width:56px;min-height:40px;font-size:16px;text-align:center;appearance:textfield;-moz-appearance:textfield}
#mdp-cart-dialog .mc-counter input::-webkit-inner-spin-button,#mdp-cart-dialog .mc-counter input::-webkit-outer-spin-button{-webkit-appearance:none}
#mdp-cart-dialog .mc-controls .mc-remove{margin-left:auto;width:44px;color:var(--muted)}
#mdp-cart-dialog .mc-controls .mc-cut{color:var(--bronze);font-size:14px;text-decoration:underline;text-underline-offset:3px}
#mdp-cart-dialog .mc-controls .mc-fixed{font-size:14px;max-width:calc(100% - 58px);color:var(--muted)}
#mdp-cart-dialog .mc-clear{font-size:14px;color:var(--muted);margin:8px 0 0 6px}
#mdp-cart-dialog .mc-clear:hover,#mdp-cart-dialog .mc-controls .mc-remove:hover{color:#912d22}
#mdp-cart-dialog .mc-summary{background:#eee9df;padding:24px;border:1px solid #ddd6c9;border-radius:16px}
#mdp-cart-dialog .mc-overline{font-size:11px;text-transform:uppercase;letter-spacing:.11em;font-weight:700;color:var(--bronze);margin-bottom:20px}
#mdp-cart-dialog .mc-label{font-size:14px}
#mdp-cart-dialog .mc-total{display:block;font-size:clamp(23px,2.4vw,32px);font-weight:600;line-height:1.25;letter-spacing:-.03em;margin:4px 0;font-variant-numeric:tabular-nums}
#mdp-cart-dialog .mc-note,#mdp-cart-dialog .mc-feedback{font-size:14px;color:#66451e;margin-top:7px}
#mdp-cart-dialog .mc-rule{height:1px;background:#d7cfc0;margin:16px 0}
#mdp-cart-dialog .mc-terms{font-size:14px;color:#534f45;margin-bottom:18px}
#mdp-cart-dialog .mc-main{display:flex;width:100%;min-height:50px;background:var(--ink);color:#fffaf1!important;padding:10px 12px;text-align:center;line-height:1.25;border-radius:12px}
#mdp-cart-dialog .mc-main:hover{background:#3e4138}
#mdp-cart-dialog .mc-main svg{color:var(--gold)}
#mdp-cart-dialog .mc-hint,#mdp-cart-dialog .mc-instruction{font-size:13px;color:#5e5c54;text-align:center;margin:10px 4px 12px}
#mdp-cart-dialog .mc-services,#mdp-cart-dialog .mc-actions{display:flex;gap:6px}
#mdp-cart-dialog .mc-services button,#mdp-cart-dialog .mc-actions button{flex:1;font-size:13px;gap:5px;border:1px solid #cfc7b8}
#mdp-cart-dialog .mc-services button svg{width:16px;height:16px}
#mdp-cart-dialog .mc-services button:hover,#mdp-cart-dialog .mc-actions button:hover,#mdp-cart-dialog .mc-counter button:enabled:hover,#mdp-cart-dialog .mc-remove:hover{background:#d7cfc057}
#mdp-cart-dialog .mc-call{display:flex;margin-top:12px;font-size:15px;color:#584122!important}
#mdp-cart-dialog .mc-foot{padding-block:8px;border-top:1px solid var(--line);font-size:14px;justify-content:space-between}
#mdp-cart-dialog .mc-cache{color:var(--muted);font-size:13px}
#mdp-cart-dialog .mc-foot [data-jump]{display:none}
#mdp-cart-dialog .mc-empty{text-align:center;padding:48px 0 52px;margin:auto;max-width:414px}
#mdp-cart-dialog .mc-empty>svg{display:block;width:44px;height:44px;margin:0 auto 20px;color:var(--bronze);stroke-width:1.3}
#mdp-cart-dialog .mc-empty p{margin:14px auto 24px;color:var(--muted);max-width:340px}
#mdp-cart-dialog .mc-empty .mc-main{max-width:230px;margin:auto}
#mdp-cart-dialog .mc-preview{overflow-y:auto;overscroll-behavior:contain}
#mdp-cart-dialog .mc-pbox{width:min(100%,680px);margin:auto;padding:20px 24px 24px}
#mdp-cart-dialog .mc-back{color:var(--bronze);margin-bottom:8px;font-size:14px}
#mdp-cart-dialog .mc-instruction{font-size:15px;text-align:left;margin:12px 0}
#mdp-cart-dialog .mc-pbox textarea{display:block;width:100%;font-size:16px;line-height:1.5;background:#fff;border:1px solid #ccc6bb;padding:16px;border-radius:12px;height:clamp(135px,32vh,420px);resize:vertical;white-space:pre-wrap;overflow-wrap:anywhere}
#mdp-cart-dialog .mc-actions{margin-top:14px;gap:10px}
#mdp-cart-dialog .mc-actions .mc-main{flex:1.4}
#mdp-cart-dialog .mc-actions button{font-size:15px}
#mdp-cart-dialog .mc-pbox [data-export]{color:var(--muted);font-size:13px}
#mdp-cart-dialog .mc-pbox [data-message-txt]{color:var(--bronze);font-size:14px;min-height:44px}
#mdp-cart-dialog .mc-pbox .mc-draft-foot{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0 12px;margin-top:6px}
#mdp-cart-dialog .mc-pbox .mc-feedback{border-left:2px solid #b68b47;padding:4px 10px}
#mdp-cart-dialog .mc-pbox textarea{min-width:0;word-break:break-word}
#mdp-cart-dialog .mc-preview{min-height:0}
#mdp-cart-dialog .mc-pbox .mc-instruction{line-height:1.45}
@media(min-width:901px) and (min-height:770px){
#mdp-cart-dialog .mc-summary{position:sticky;top:0}
}
@media(max-width:1040px){
#mdp-cart-dialog .mc-grid{grid-template-columns:minmax(0,1fr) 300px;gap:14px}
#mdp-cart-dialog .mdp-cart-item{grid-template-columns:78px minmax(0,1fr) auto;gap:12px;padding:14px}
#mdp-cart-dialog .mc-scroll{padding:16px}#mdp-cart-dialog .mc-summary{padding:18px}
}
@media(max-width:900px){
#mdp-cart-dialog .mc-grid{grid-template-columns:1fr}
#mdp-cart-dialog .mc-cache{display:none}
#mdp-cart-dialog .mc-foot [data-jump]{display:flex;color:var(--bronze)}
#mdp-cart-dialog .mc-actions .mc-main{min-width:0}
#mdp-cart-dialog .mc-summary{position:static}
#mdp-cart-dialog .mc-overline{margin-bottom:10px}#mdp-cart-dialog .mc-total{font-size:28px}
}
@media(max-width:660px){
#mdp-floating-cart-root .mdp-cart-modal{padding:0}
#mdp-cart-dialog{width:100%;height:100vh;height:100dvh;max-height:100vh;max-height:100dvh;border-radius:0;padding-bottom:env(safe-area-inset-bottom,0px)}
#mdp-cart-dialog .mc-top{padding:calc(10px + env(safe-area-inset-top,0px)) 15px 10px;gap:10px}
#mdp-cart-dialog .mc-top h2,#mdp-cart-dialog .mc-empty h3,#mdp-cart-dialog .mc-pbox h3{font-size:27px}
#mdp-cart-dialog .mc-top span{margin-top:3px;font-size:13px}
#mdp-cart-dialog .mc-scroll{padding:12px;flex:1 1 auto}
#mdp-cart-dialog .mc-foot{padding:6px 14px;font-size:13px;gap:6px}
#mdp-cart-dialog .mc-foot svg{width:16px}
#mdp-cart-dialog .mc-pbox{padding:10px 16px}
#mdp-cart-dialog .mc-pbox .mc-instruction{font-size:14px;margin:9px 0}
#mdp-cart-dialog .mc-pbox textarea{padding:12px;height:clamp(144px,30dvh,352px)}
#mdp-cart-dialog .mc-pbox .mc-draft-foot{justify-content:center}
#mdp-cart-dialog .mc-pbox .mc-actions{gap:8px;margin-top:10px}
#mdp-cart-dialog .mc-undo,#mdp-cart-dialog .mc-alert{padding-inline:15px}
#mdp-cart-dialog .mdp-cart-item{grid-template-columns:76px minmax(0,1fr);grid-template-areas:'photo info' 'photo amount' 'controls controls';padding:13px;gap:10px 13px}
#mdp-cart-dialog .mc-info h3{font-size:16px}
#mdp-cart-dialog .mc-price{text-align:left;max-width:100%}
#mdp-cart-dialog .mc-price small{display:inline-block;margin-left:6px}
#mdp-cart-dialog .mc-spec,#mdp-cart-dialog .mc-opts{font-size:13px}
#mdp-cart-dialog .mc-controls{padding-top:10px;border-top:1px solid #efede8}
#mdp-cart-dialog .mc-counter button{width:43px}
#mdp-cart-dialog .mc-preview{flex:1}
#mdp-cart-dialog .mc-actions{flex-direction:column-reverse}
#mdp-cart-dialog .mc-actions button{flex:auto}
#mdp-cart-dialog .mc-services button{font-size:12px}
}
@media(max-width:365px){
#mdp-cart-dialog .mc-summary,#mdp-cart-dialog .mc-scroll{padding:10px}#mdp-cart-dialog .mc-foot button{gap:4px}
#mdp-cart-dialog .mc-services button{gap:3px}#mdp-cart-dialog .mc-services button svg{display:none}
#mdp-cart-dialog .mc-controls{gap:6px}#mdp-cart-dialog .mc-counter input{width:46px}
}
@media(prefers-reduced-motion:reduce){
#mdp-floating-cart-root .mdp-cart-modal,#mdp-cart-dialog,#mdp-cart-dialog button,#mdp-cart-dialog a{transition:none!important}
}
#mdp-cart-dialog .mc-photo img~svg{display:none}
#mdp-cart-dialog .mc-pair{display:inline-block;margin:5px 0;padding:5px 10px;background:#f4e6cc;color:#59390c;border-radius:10px;font:600 13px/1.35 Arial,sans-serif}
#mdp-cart-dialog .mc-undo button{min-height:44px}
/* UX32. Contextual navigation and accessible running total. */
#mdp-cart-dialog .mc-empty{max-width:530px;padding:26px 0}
#mdp-cart-dialog .mc-empty p{margin:12px auto 20px}
#mdp-cart-dialog .mc-departments{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
#mdp-cart-dialog .mc-departments a{background:#fff;border:1px solid var(--line);justify-content:space-between;padding:10px 14px;min-height:50px;color:var(--ink)!important;text-align:left;font-size:15px;line-height:1.25}
#mdp-cart-dialog .mc-departments a:first-child{grid-column:1/-1;background:var(--ink);color:#fffaf1!important}
#mdp-cart-dialog .mc-departments a:hover{border-color:var(--bronze);box-shadow:0 2px 6px #79532b1a}
#mdp-cart-dialog .mc-departments svg{color:var(--bronze)}
#mdp-cart-dialog .mc-departments a:first-child svg{color:var(--gold)}
#mdp-cart-dialog .mc-empty a.mc-project{font-size:14px;color:var(--bronze)!important;margin-top:8px}
#mdp-cart-dialog a.mc-product{display:inline-flex;font-size:14px;line-height:1.3;font-weight:600;min-height:40px;color:var(--bronze)!important;gap:6px;justify-content:flex-start}
#mdp-cart-dialog a.mc-product svg{width:16px;height:16px}
#mdp-cart-dialog a:is(.mc-product,.mc-project):hover{text-decoration:underline;text-underline-offset:3px}
#mdp-cart-dialog .mc-opts summary{padding:9px 0;min-height:38px}
#mdp-cart-dialog .mc-pbox .mc-draft-foot [data-draft-print]{color:var(--bronze);font-size:14px}
#mdp-cart-dialog .mc-draft-foot{justify-content:flex-start;column-gap:18px}
#mdp-cart-dialog .mc-jump-copy{display:grid;gap:1px;text-align:left;min-width:0;font:600 12px/1.2 Arial,sans-serif}
#mdp-cart-dialog .mc-jump-copy b{font-size:16px;font-variant-numeric:tabular-nums;letter-spacing:-.02em;color:#ffffff}
#mdp-cart-dialog .mc-jump-copy small{font-size:11px;color:#edce9b}
#mdp-cart-dialog .mc-pbox textarea,#mdp-cart-dialog .mc-jump-copy b,#mdp-cart-dialog .mc-total,#mdp-cart-dialog .mc-price{font-family:Arial,"DejaVu Sans",sans-serif}
#mdp-cart-dialog .mc-foot [data-jump][data-up] svg{transform:rotate(180deg)}
#mdp-cart-dialog .mc-short{display:none}
@media(max-width:900px),(max-height:769px){
#mdp-cart-dialog .mc-cache{display:none}
#mdp-cart-dialog .mc-foot [data-jump]{display:flex;background:var(--ink);color:#f2d6a4;padding:6px 12px;justify-content:space-between;gap:12px;min-width:min(170px,52%);max-width:60%;min-height:49px}
#mdp-cart-dialog .mc-foot [data-jump]:hover{background:#383c33}
}
@media(max-width:660px){
#mdp-cart-dialog .mc-empty{padding:20px 2px}
#mdp-cart-dialog .mc-departments{grid-template-columns:1fr}
#mdp-cart-dialog .mc-departments a{min-height:48px}
#mdp-cart-dialog .mc-pbox .mc-draft-foot{justify-content:center;gap:0 15px}
#mdp-cart-dialog .mc-foot{padding:7px 12px}
#mdp-cart-dialog .mc-top{padding:calc(7px + env(safe-area-inset-top,0px)) 12px 7px}
}
@media(max-width:384px){
#mdp-cart-dialog .mc-short{display:inline}
#mdp-cart-dialog .mc-long{display:none}
#mdp-cart-dialog .mc-foot [data-jump]{padding:6px 9px;gap:6px}
#mdp-cart-dialog .mc-jump-copy b{font-size:15px}
#mdp-cart-dialog .mc-jump-copy small{font-size:11px}
}
@media(max-height:450px){
#mdp-cart-dialog .mc-empty{padding:5px 0}
#mdp-cart-dialog .mc-empty>svg{display:none}
#mdp-cart-dialog .mc-alert,#mdp-cart-dialog .mc-undo{max-height:20dvh;overflow-y:auto}
#mdp-cart-dialog .mc-undo span{-webkit-line-clamp:1}
#mdp-cart-dialog .mc-foot,#mdp-cart-dialog .mc-top{padding-block:3px}
}
</style>
<div id="mdp-floating-cart-root"> <button type="button" class="mdp-fcart-trigger" aria-label="Открыть корзину" aria-haspopup="dialog" aria-controls="mdp-cart-dialog" aria-expanded="false" data-mdp-cart-open> <svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 7h14l1.5 14h-17L5 7ZM8 9V6a4 4 0 0 1 8 0v3"/></svg><span class="mdp-fcart-label">Корзина</span><span class="mdp-fcart-count" data-mdp-cart-count aria-live="polite">0</span> </button> <div class="mdp-cart-modal" data-mdp-cart-modal aria-hidden="true" inert> <section class="mdp-cart-dialog" id="mdp-cart-dialog" role="dialog" aria-modal="true" aria-labelledby="mdp-cart-title" tabindex="-1"> <header class="mc-top"> <h2 id="mdp-cart-title">Корзина</h2><span data-mdp-cart-head-count>0 позиций</span> <button type="button" data-mdp-cart-close aria-label="Закрыть корзину"><svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6 6l12 12M6 18 18 6"/></svg></button> </header> <div class="mc-alert" hidden role="status"></div> <div class="mc-undo" role="status" hidden><span>Позиция удалена</span><button type="button" data-undo>Вернуть</button></div> <div class="mc-scroll"> <div class="mc-empty" data-mdp-cart-empty> <svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 7h14l1.5 14h-17L5 7ZM8 9V6a4 4 0 0 1 8 0v3"/></svg><h3>В корзине пока пусто</h3> <p>Выберите двери, фурнитуру или напольное покрытие. Здесь появится общий расчёт.</p> <nav class="mc-departments" aria-label="Каталоги магазина"><a href="/vhodnye-dveri">Входные двери<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 12h16m-7-7 7 7-7 7"/></svg></a><a href="/mezhkomnatnye-dveri">Межкомнатные двери<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 12h16m-7-7 7 7-7 7"/></svg></a><a href="/furnitura">Фурнитура<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 12h16m-7-7 7 7-7 7"/></svg></a><a href="/laminat">Ламинат<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 12h16m-7-7 7 7-7 7"/></svg></a><a href="/linoleum">Линолеум<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 12h16m-7-7 7 7-7 7"/></svg></a></nav><a class="mc-project" href="/dveri-na-kvartiru">Собрать проект квартиры <svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 12h16m-7-7 7 7-7 7"/></svg></a> </div> <div class="mc-grid" data-mdp-cart-content hidden> <div class="mc-left"><section data-mdp-cart-items aria-label="Выбранные товары"></section> <button type="button" class="mc-clear" data-mdp-cart-clear><svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 6h18M9 6V3h6v3m-9 0 1 15h10l1-15m-8 4v7m4-7v7"/></svg> Очистить корзину</button> </div> <aside class="mc-summary" id="mdp-cart-summary"> <div class="mc-overline">Предварительный расчёт</div> <div class="mc-label" data-amount-label></div> <strong class="mc-total" data-mdp-cart-total aria-live="polite"></strong> <p class="mc-note" data-pending hidden></p> <div class="mc-rule"></div> <p class="mc-terms">Замер, доставка и установка рассчитываются отдельно, если не включены в комплект.</p> <button class="mc-main" data-review type="button"><svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M2.5 10 21 3l-3.5 18-7-5-3 2v-5l10-7-8 8 1 2M2.5 10l5 3"/></svg> Обсудить в Telegram</button> <p class="mc-hint">Проверьте расчёт. Оплата не требуется.</p> <div class="mc-services"> <button type="button" data-copy><svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M9 9h12v12H9zM15 5V3H3v12h2"/></svg> Копировать</button> <button type="button" data-mdp-cart-print><svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6 8V3h12v5M6 18H3V8h18v10h-3M6 14h12v7H6zm11-3h1"/></svg> Печать / PDF</button> </div> <p class="mc-feedback" role="status" hidden></p> <a class="mc-call" href="tel:+79168371959"><svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7.2 3.5 9.1 7a1.7 1.7 0 0 1-.25 2l-1.2 1.2a14.1 14.1 0 0 0 6.15 6.15l1.2-1.2a1.7 1.7 0 0 1 2-.25l3.5 1.9a1.7 1.7 0 0 1 .85 1.9l-.35 1.55a1.7 1.7 0 0 1-1.66 1.33C10.2 21.58 2.42 13.8 2.42 4.66A1.7 1.7 0 0 1 3.75 3l1.55-.35a1.7 1.7 0 0 1 1.9.85Z"/></svg> 8 916 837-19-59</a> </aside> </div> </div> <footer class="mc-foot"> <button type="button" data-mdp-cart-continue><svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M20 12H4m7-7-7 7 7 7"/></svg> <span class="mc-long">Продолжить выбор</span><span class="mc-short">К покупкам</span></button> <span class="mc-cache">Выбор сохраняется в этом браузере</span> <button type="button" data-jump hidden><span class="mc-jump-copy"><span data-jump-label>К расчёту</span><b data-jump-total></b><small data-jump-pending hidden></small></span><svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 4v16m-7-7 7 7 7-7"/></svg></button> </footer> <div class="mc-preview" hidden> <div class="mc-pbox"> <button type="button" class="mc-back" data-back><svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M20 12H4m7-7-7 7 7 7"/></svg> К товарам</button> <h3 tabindex="-1">Сообщение Александру</h3> <p class="mc-instruction" id="mc-draft-help"></p> <textarea aria-label="Текст расчёта" aria-describedby="mc-draft-help" readonly spellcheck="false" class="ym-disable-keys" autocomplete="off"></textarea> <p class="mc-feedback" role="status" hidden></p> <div class="mc-actions"> <button type="button" data-copy><svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M9 9h12v12H9zM15 5V3H3v12h2"/></svg> Копировать</button> <a class="mc-main" data-tg target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M2.5 10 21 3l-3.5 18-7-5-3 2v-5l10-7-8 8 1 2M2.5 10l5 3"/></svg> Открыть Telegram</a> </div> <div class="mc-draft-foot"><button type="button" data-draft-print>Печать / PDF</button> <button type="button" data-message-txt>Скачать сообщение (.txt)</button> <button type="button" data-export>Скачать данные расчёта (.json)</button></div> </div> </div> </section> </div> </div>`;
const root=template.content.querySelector('#'+ROOT);
document.body.append(template.content);
root.dataset.mdpCartModalReady='1';
const $=s=>root.querySelector(s),trigger=$('[data-mdp-cart-open]'),badge=$('[data-mdp-cart-count]'),
  dialog=$('#mdp-cart-dialog'),modal=$('[data-mdp-cart-modal]'),list=$('[data-mdp-cart-items]'),
  preview=$('.mc-preview'),scroll=$('.mc-scroll'),undo=$('.mc-undo'),box=$('textarea');
let opened=false,prev=null,drawn=[],removed=null,blocked=false,localOnly=false,cache=null,ready=false;
const copy=x=>JSON.parse(JSON.stringify(x));
const fmt=(n,d=4)=>Number(n).toLocaleString('ru-RU',{maximumFractionDigits:d});
const money=n=>Number(n).toLocaleString('ru-RU',{maximumFractionDigits:2,minimumFractionDigits:Number.isInteger(n)?0:2})+' ₽';
const text=x=>x==null?'':typeof x==='object'?JSON.stringify(x):String(x).trim();
const esc=s=>text(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function num(x){
  if(typeof x==='number')return Number.isFinite(x)?x:NaN;
  if(typeof x!=='string')return NaN;
  let s=x.trim().replace(/\s*(?:₽|руб\.?)$/i,'').replace(/\s+/g,'').replace(',','.');
  return /^(?:\d+(?:\.\d+)?|\.\d+)$/.test(s)&&Number.isFinite(+s)?+s:NaN;
}
const finitePos=n=>Number.isFinite(n)&&n>0;
const round=n=>Math.round((n+Number.EPSILON)*1e6)/1e6;
function cents(p,q){
  if(!Number.isFinite(p)||!finitePos(q)||p<0)throw Error('Проверьте цену и количество.');
  const d=v=>String(v).split('.');
  const [pi,pf='']=d(p),[qi,qf='']=d(q);
  if(!/^\d+$/.test(pi+pf+qi+qf))throw Error('Проверьте точность цены и количества.');
  const scale=BigInt(10)**BigInt(pf.length+qf.length);
  const r=Number((BigInt(pi+pf)*BigInt(qi+qf)*BigInt(100)+scale/BigInt(2))/scale);
  if(!Number.isSafeInteger(r)||r<0)throw Error('Проверьте цену и количество.');
  return r;
}
const pending=x=>x.pricePending===true||x.pricePending==='true'||x.pricePending===1||x.price==null||!(num(x.price)>=0);
const amount=x=>pending(x)?0:cents(x.price,x.quantity);
const total=a=>a.reduce((s,x)=>s+amount(x),0)/100;
function lines(n){
  const f=n%10,b=n%100;
  return n+' '+(b>=11&&b<=14?'позиций':f===1?'позиция':f>=2&&f<=4?'позиции':'позиций');
}
const opts=x=>x.options||x.configuration||x.attributes;
function pairs(x){
  const o=opts(x),a=[];
  const add=(k,v)=>{
    let key=text(k).replace(/:\s*$/,'').trim(),val=text(v);
    if(!val||/наценк|передана итоговая цена|заметка менеджера|служебн.{0,3} (поле|данные)/i.test(key+' '+val))return;
    if(key&&val.toLowerCase().startsWith(key.toLowerCase()+':'))val=val.slice(key.length+1).trim();
    if(/цена полотна/i.test(key))val=val.replace(/^цена полотна\s*:\s*/i,'');
    if(val)a.push([key,val]);
  };
  if(typeof o==='string')o.split(/\s*[·;\n]\s*/).forEach(s=>add('',s));
  else if(Array.isArray(o))o.forEach(z=>{if(z&&typeof z==='object')add(z.label||z.key||z.name,z.value??z.title);else add('',z)});
  else if(o&&typeof o==='object')Object.keys(o).forEach(k=>add(k,o[k]));
  return a;
}
function isHardware(x){
  const cat=text(x.category).toLowerCase();
  if(/входн|межкомнат|напольн|ламинат|линолеум|egger/.test(cat))return false;
  return /фурнитур|ручк|петл|зам(о|к)|защ[её]л|цилиндр|накладк|зав[её]рт|глазок|доводчик|ограничител|фиксатор|шпингалет|задвижк|ответн(ая|ую)\s+планк|порог/i.test(cat+' '+x.title);
}
function kind(x){
  const s=[x.category,x.title,x.type,x.source,x.id].join(' ');
  if(/линолеум|linoleum/i.test(s)||(/м[²2]|кв\./i.test(x.unit)&&/рулон|отрез|раскро/i.test(text(opts(x)))))return 'roll';
  if(/ламинат|egger|laminat/i.test(s)||(/уп|пач|pack/i.test(x.unit)&&(/напольн/i.test(s)||finitePos(num(x.packArea)))))return 'pack';
  if(/напольн/i.test(s)&&/м[²2]|кв\./i.test(x.unit))return 'roll';
  return 'piece';
}
function packSize(x){
  const exact=[x.packArea,x.packageArea,x.areaPerPack,x.packM2,x.m2PerPack,x.m2PerPackage,x.squarePerPack,x.packAreaM2].map(num).find(finitePos);
  if(exact)return exact;
  const vals=pairs(x);
  const rate=num(x.pricePerM2??x.priceM2??x.squareMeterPrice);
  const perMeter=finitePos(rate)?rate:vals.map(([k,v])=>/цена.*(м[²2]|кв)/i.test(k)?num(v.replace(/\/.*$/,'')):NaN).find(finitePos);
  const match=vals.find(([k,v])=>/(?:площадь|м[²2]).*(?:пачк|упак)|в\s+(?:одной\s+)?(?:пачке|упаковке)/i.test(k)&&!/общая|закуп|к покуп|итого|куплен/i.test(k));
  const raw=match&&match[1].match(/[\d]+(?:[,.]\d+)?/);
  const a=raw?num(raw[0]):NaN;
  if(finitePos(perMeter)&&finitePos(x.price)){
    const ratio=Math.round(x.price/perMeter*10000)/10000;
    if(Math.abs(ratio*perMeter-x.price)<.0051&&(!finitePos(a)||Math.abs(ratio-a)<.0051))return ratio;
  }
  return finitePos(a)&&/[.,]\d{3,}/.test(raw[0])?a:0;
}
function editable(x){
  if(kind(x)==='roll')return false;
  if(kind(x)==='pack')return !!packSize(x)&&/уп|пач|pack/i.test(x.unit);
  return true;
}
function details(x){
  const k=kind(x),a=k==='pack'&&editable(x)?packSize(x):0;
  let out=[],dim=text(x.size||x.dimension||x.dimensions||x.measurement);
  if(!dim&&k==='piece'){
    const size=pairs(x).find(([key,val])=>/^(?:размер|размер полотна|габариты|size)$/i.test(key)&&val.length<65);
    if(size)dim=size[1];
  }
  if(a)out.push(fmt(a)+' м² в упаковке · '+fmt(a*x.quantity,2)+' м² к покупке');
  for(const [key,val] of pairs(x)){
    const s=key?key+' — '+val:val;
    if(val===dim&&/^(?:размер|размер полотна|габариты|size)$/i.test(key))continue;
    if(a&&(/пач(ек|к)|упак|излиш|площад.*(оплат|покуп|приобрет|фактич|постав|итог)|(?:оплач|фактич|итогов|покупаем|закупаем).*площад|(?:площадь за|общая площадь|итог|к оплате|к покупке|покупаем|всего).*(м[²2]|₽)/i.test(s))&&!/размер (пач|упак)|вес|артикул|класс/i.test(s))continue;
    if(k!=='piece'&&/^(?:сумма|итого|стоимость заказа|стоимость покупки|общая стоимость)/i.test(s))continue;
    out.push(s);
  }
  return {dimensions:dim,details:out.join(' · ')};
}
function line(x){
  return Object.assign({title:x.title,sku:text(x.sku||(x.projectId?'':x.id)),variantId:text(x.variantId),category:text(x.category),unit:x.unit,quantity:x.quantity,price:pending(x)?null:x.price,pricePending:pending(x),lineTotal:pending(x)?null:amount(x)/100,hardware:isHardware(x)},details(x));
}
// Карта идентификаторов карточек. Сторона и полное исполнение проверяются до записи.
const pairKeys=Object.freeze({
  EPL240F4CL:'lam-7fd85d02229b',EPL240F4CR:'lam-fa2806e9db0f',
  EPL241F4CL:'lam-08a10ce2b675',EPL241F4CR:'lam-624cd11a7048',
  EPL242F4CL:'lam-265fa00f68a2',EPL242F4CR:'lam-eac85fd75fff',
  EPL243F4CL:'lam-4cf74a0574ef',EPL243F4CR:'lam-13fb83e2ae85'
});
const eggerCode=x=>/^EPL24[0-3]F4C[LR]$/.test(x.sku||'');
const pairedSource=x=>/^egger:lam-/.test(x.id) ? x.id.slice(6,22) : text(x.catalogId).slice(6);
const pairHint=x=>eggerCode(x)||x.eggerPairId!=null||Object.values(pairKeys).includes(pairedSource(x))||/F4C[LR]$/.test(text(x.options?.['Артикул']));
function pairError(){throw Error('Проверьте комплект EGGER. Нужны CL и CR одного расчёта с равным целым числом пачек.')}
function pairMap(items){
  const groups=new Map(),byId=new Map(),ids=new Set();
  for(let i=0;i<items.length;i++){
    const x=items[i];
    if(ids.has(x.id))throw Error('Повтор идентификатора в корзине.');
    ids.add(x.id);
    if(!pairHint(x))continue;
    if(!eggerCode(x)||x.unit!=='пач.'||!Number.isSafeInteger(x.quantity)||x.quantity<1||x.quantity>1e8||
       x.options?.['Сторона']!==x.sku.slice(-2)||x.options?.['Артикул']!==x.sku||!editable(x)||pending(x))pairError();
    if(x.pairRole!=null&&x.pairRole!==x.sku.slice(-2))pairError();
    if(x.pairBaseQuantity!=null&&(!Number.isSafeInteger(x.pairBaseQuantity)||x.pairBaseQuantity<1))pairError();
    const src='egger:'+pairKeys[x.sku];
    const left=x.sku.endsWith('L');
    let token=x.eggerPairId;
    if(x.projectId){
      if(x.catalogId!==src)pairError();
      if(x.selectionLine!=null){
        if(!Number.isSafeInteger(x.selectionLine)||x.selectionLine<0)pairError();
        if(x.pairId!=null&&x.pairId!==x.projectId+'~'+x.selectionLine)pairError();
        if(token!=null&&token!=='p:'+x.projectId+':'+x.selectionLine)pairError();
      }
      const seq=Number(x.id.slice(x.id.lastIndexOf('-')+1));
      if(!Number.isSafeInteger(seq)||seq<1||![x.projectId+'-'+seq,'project-'+x.projectId+'-'+seq].includes(x.id))pairError();
      // У старых проектов соседние номера фиксированы в момент расчёта.
      const legacy='a:'+x.projectId+':'+(left?seq:seq-1);
      if(token==null)token=legacy;
      if(token!==legacy&&!(typeof token==='string'&&token.startsWith('p:'+x.projectId+':')&&/^[0-9]+$/.test(token.slice(3+x.projectId.length))))pairError();
    }else if(x.id.startsWith(src+'-')){
      const batch=x.id.slice(src.length+1);
      if(!/^[a-zA-Z0-9_-]{1,100}$/.test(batch))pairError();
      if(token==null)token='f:'+batch;
      if(token!=='f:'+batch)pairError();
    }else{
      // Несохранённые строки калькулятора, до присвоения ID в addMany.
      if(x.id!==src||token!=null)pairError();
      token='raw:'+(left?i:i-1);
    }
    const group=groups.get(token)||{rows:[],number:groups.size+1,token};
    groups.set(token,group);group.rows.push(x);byId.set(x.id,group);
  }
  for(const g of groups.values()){
    const [l,r]=g.rows;
    if(g.rows.length!==2||!l.sku.endsWith('CL')||r.sku!==l.sku.slice(0,-1)+'R'||
       l.projectId!==r.projectId||l.selectionLine!==r.selectionLine||l.quantity!==r.quantity||l.pairBaseQuantity!==r.pairBaseQuantity||l.packArea!==r.packArea||
       l.options['Помещение']!==r.options['Помещение']||l.options['Коллекция']!==r.options['Коллекция'])pairError();
    if(l.projectId&&Number(r.id.split('-').pop())!==Number(l.id.split('-').pop())+1)pairError();
  }
  return byId;
}
function normalize(input,adding){
  if(!input||typeof input!=='object'||!text(input.title)||!(text(input.id)||text(input.sku)))throw Error('Для товара нужны название и код.');
  const x=copy(input);
  x.id=text(x.id)||text(x.sku);x.title=text(x.title);x.unit=text(x.unit)||'шт.';
  if(x.price==null&&x.pricePending!==true)x.price=x.unitPrice??x.retailPrice??null;
  if((x.price==null||x.price==='')&&x.unitPrice!=null)x.price=x.unitPrice;
  const p=num(x.price),q=num(x.quantity??1);
  if(!finitePos(q)||q>1e8||round(q)===0)throw Error('Неверное количество.');
  if(adding&&x.price!=null&&String(x.price).trim()&&!Number.isFinite(p)&&x.pricePending!==true)throw Error('Проверьте цену товара.');
  if(p<0)throw Error('Укажите цену от нуля.');
  if(pairHint(x)&&(!Number.isSafeInteger(q)||!Number.isSafeInteger(x.quantity)))pairError();
  if(adding&&eggerCode(x)&&x.pairBaseQuantity==null)x.pairBaseQuantity=q;
  x.quantity=round(q);x.pricePending=pending(x);x.price=Number.isFinite(p)?p:0;
  if(!x.pricePending)cents(p,q);
  if(adding&&kind(x)==='pack'&&/уп|пач|pack/i.test(x.unit)&&!Number.isInteger(q))throw Error('Укажите целое число упаковок.');
  return x;
}
function status(s){const el=$('.mc-alert');el.textContent=s;el.hidden=!s}
function fallback(){
  localOnly=true;status('Браузер не сохраняет изменения. Скопируйте расчёт до ухода со страницы.');
  $('.mc-cache').textContent='Выбор доступен до закрытия страницы';
}
function showUndo(){
  undo.hidden=!removed||!preview.hidden;
  if(removed){
    const row=removed.entries[0]?.x;
    const label=removed.kind==='pair'?'комплект CL и CR':
      removed.kind==='set'?'подборка ('+removed.entries.length+' поз.)':
      text(row?.title)||text(row?.sku)||'товар';
    const name=undo.querySelector('span');
    name.textContent='Ранее удалено · '+label;
    name.title=label;
  }
}
function readItems(){
  if(localOnly)return copy(cache||[]);
  let raw;
  try{raw=localStorage.getItem(KEY)}catch(e){fallback();return copy(cache||[])}
  try{
    const data=raw===null?{items:[]}:JSON.parse(raw);
    if(!Array.isArray(data.items))throw Error();
    const rows=data.items.map(x=>normalize(x,false));
    pairMap(rows);
    cache=rows;
    removed=data.pairUndo&&Array.isArray(data.pairUndo.entries)?data.pairUndo:null;
    if(blocked)status('');blocked=false;showUndo();return copy(cache);
  }catch(e){
    blocked=true;removed=null;showUndo();
    status('Сохранённая корзина повреждена или пара CL и CR неполная. Оформление заблокировано. '+e.message);
    return [];
  }
}
let recalculating=false;
function save(items,durable=false,undoState=removed){
  if(recalculating)throw Error('Дождитесь пересчёта корзины.');
  if(blocked)throw Error('Корзина не прочитана. Данные не изменены.');
  pairMap(items);
  if(typeof window.MDPReprice==='function'){
    if(items.reduce((sum,x)=>sum+(x.projectOpenings||0)*x.quantity,0)>12)
      throw Error('В одном проекте допустимо до 12 межкомнатных проёмов.');
    if(items.length>300||snapshot(items).knownCents>9999999999)throw Error('Превышен размер или сумма расчёта.');
  }
  durable=durable||items.some(pairHint)||(cache||[]).some(pairHint)||!!removed||!!undoState;
  const fail=()=>{throw Error('Не удалось сохранить корзину. Изменения отменены. Проверьте доступное место в браузере.')};
  if(durable&&localOnly)fail();
  const next=copy(items);
  if(!localOnly){
    try{localStorage.setItem(KEY,JSON.stringify({version:1,items,updatedAt:new Date().toISOString(),...(undoState?{pairUndo:undoState}:{})}))}
    catch(e){if(durable)fail();fallback()}
  }
  cache=next;removed=undoState;showUndo();
  if(!localOnly)status('');
  const publicItems=copy(items);
  for(const row of publicItems)delete row.projectComment;
  document.dispatchEvent(new CustomEvent('mdp:cart:updated',{detail:{items:publicItems}}));
  return items;
}
// Display earlier carts from before the photo migration without rewriting their contents.
function commandPhoto33(u){
 if(typeof u!=='string'||!u.startsWith('https://cmdoors.ru/'))return u;
 const m=u.match(/^https:\/\/cmdoors\.ru\/((?:uploads\/(?:doorsfrontpreview|panels|preview)|img(?:\/zamki)?)\/[A-Za-z0-9._-]+)\.(?:jpg|jpeg|png)$/);
 if(!m)return u;
 if(m[1]==='uploads/preview/1200')return 'https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@b10e8e0fa81ec0275277e1223b3ea033c6c45669/media/command33/inside/1200.webp';
 return 'https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@9e726aaccd0703e73fd37f9bdb6e4766307e2286/media/command33/'+m[1]+'.webp';
}
function picIdentity33(x,u){
 // The configured entry ID, SKU and option values identify a particular door.
 return /^entry-cmdoors-/.test(x.mdpSourceId||x.id)&&/^COMMAND-/.test(x.sku||'')?'':u;
}
const signature=x=>JSON.stringify([x.projectId||null,x.selectionLine??null,x.mdpSourceId||x.id,x.sku||x.mdpSourceId||x.id,x.title,x.category,x.unit,x.quantityStep,opts(x)||{},x.size,x.dimension,x.dimensions,x.measurement,x.pricePending,x.price,x.variantId,picIdentity33(x,x.image),picIdentity33(x,x.image2),packSize(x)]);
function step(x){return kind(x)==='pack'?1:(finitePos(num(x.quantityStep))?num(x.quantityStep):1)}
function setQty(x,val){
  const n=num(val),s=step(x);
  if(!editable(x))throw Error('Измените параметры в калькуляторе покрытия.');
  if(!finitePos(n)||n>1e8||n<s||Math.abs(n/s-Math.round(n/s))>.00001)throw Error('Допустимый шаг — '+fmt(s)+' '+x.unit);
  cents(x.price,n);x.quantity=round(n);
}
function change(id,op){
  const items=readItems(),i=items.findIndex(x=>x.id===String(id));
  if(blocked)pairError();
  if(i<0)throw Error('Строка недоступна.');
  const current=items[i];
  if(pending(current)||current.projectId||Number.isInteger(current.selectionLine)||current.pairId!=null||/^S[0-9a-f]{24}-/.test(current.id)||pairMap(items).has(current.id))
    throw Error('Цену определяет сервер. Позиции по запросу подтверждает менеджер.');
  op(items[i],items,i);return save(items);
}
const managed=x=>/^S[0-9a-f]{24}$/.test(x.projectId)&&typeof window.MDPReprice==='function';
const projection=(items,project)=>items.filter(x=>x.projectId===project).map(({id,quantity})=>({id,quantity}));
// The server derives every field from the owned receipt. Write a single storage
// revision only after the returned projection agrees and the old cart still exists.
async function revise(items,project,undoState){
  if(recalculating)throw Error('Дождитесь пересчёта корзины.');
  if(localOnly)throw Error('Не удалось сохранить корзину. Проверьте настройки браузера.');
  const saved=localStorage.getItem(KEY), key=JSON.stringify((cache||[]));
  const rows=projection(items,project);
  const controls=[...document.querySelectorAll('#mdp-cart-dialog [data-action]:enabled,#mdp-cart-dialog [data-review]:enabled,#mdp-cart-dialog [data-undo]:enabled,#draft [type=submit]:enabled,#accept [type=submit]:enabled')];
  let result;
  recalculating=true;dialog.setAttribute('aria-busy','true');
  try{
    controls.forEach(c=>c.disabled=true);
    status('Сверяем расчёт…');
    try{result=await window.MDPReprice({action:'cart',projectId:project,request:crypto.randomUUID(),rows})}
    catch(e){throw Error(e.code||e.status?e.message:'Сервер не ответил. Корзина не изменена. Повторите действие.')}
    if(localStorage.getItem(KEY)!==saved||JSON.stringify(readItems())!==key||blocked||localOnly)
      throw Error('Корзина изменилась в другой вкладке. Проверьте новый состав.');
    const current=snapshot(items.filter(x=>x.projectId===project)),fresh=result?.snapshot;
    if(!Array.isArray(result?.items)||JSON.stringify(projection(result.items,project))!==JSON.stringify(rows)||
       JSON.stringify(current)!==JSON.stringify(fresh)||JSON.stringify(prepareBatch(result.items,[]))!==JSON.stringify(fresh))
       throw Error('Состав или стоимость изменились. Проверьте подборку ещё раз.');
  }finally{
    controls.forEach(c=>{if(c.isConnected)c.disabled=false});
    recalculating=false;dialog.removeAttribute('aria-busy');
  }
  return save(items,true,undoState);
}
function quantity(items,id,value){
  const row=items.find(x=>x.id===String(id));
  if(!row||blocked)throw Error('Строка недоступна.');
  const pair=pairMap(items).get(row.id);
  if(pair&&(!Number.isSafeInteger(num(value))||num(value)<1))throw Error('Введите целое число пачек от 1.');
  for(const x of pair?.rows||[row])setQty(x,value);
  if(managed(row))return revise(items,row.projectId,removed);
  return save(items,!!pair);
}
function confirmed(items,msg){
  if(!window.confirm(msg))return false;
  if(JSON.stringify(readItems())!==JSON.stringify(items)||blocked)throw Error('Состав корзины изменился. Обновите список.');
  return true;
}
function drop(items,id,project=false){
  if(blocked)pairError();
  const row=items.find(x=>project?x.projectId===id:x.id===String(id));
  if(!row)throw Error('Строка недоступна.');
  const group=pairMap(items).get(row.id);
  const selected=project?items.filter(x=>x.projectId===id):group?.rows||[row];
  if(project&&(!id||typeof id!=='string'))throw Error('Подборка не найдена.');
  if(project||selected.some(pairHint)){
    const msg=project?(selected.some(pairHint)?'Удалить всю подборку, включая обе стороны каждого комплекта CL и CR и связанные позиции?':'Удалить всю подборку?'):
      'Удалить комплект №'+group.number+' целиком? '+group.rows.map(x=>x.sku+' × '+x.quantity+' пач.').join(' и ')+' Другие расчёты останутся в корзине.';
    if(!confirmed(items,msg))return items;
  }
  const entries=selected.map(x=>({i:items.indexOf(x),x:copy(x)}));
  const next=items.filter(x=>!selected.includes(x));
  const undoState={kind:project?'set':group?'pair':'one',entries};
  if(managed(row)&&!project&&next.some(x=>x.projectId===row.projectId)){
    undoState.retained=projection(next,row.projectId);
    return revise(next,row.projectId,undoState);
  }
  return save(next,true,undoState);
}
function restoreLast(){
  const items=readItems();
  if(blocked)pairError();
  if(!removed)return items;
  const old=removed,project=old.entries[0]?.x?.projectId;
  const changed=old.retained&&JSON.stringify(old.retained)!==JSON.stringify(projection(items,project));
  const restored=removed.entries.map(t=>({i:t.i,x:normalize(t.x,false)}));
  pairMap(restored.map(t=>t.x));
  if(removed.kind==='pair'&&(restored.length!==2||!restored.every(t=>eggerCode(t.x))))pairError();
  for(const {i,x} of restored){
    if(!Number.isSafeInteger(i)||i<0||items.some(y=>y.id===x.id))throw Error('Не удалось вернуть строки. Проверьте состав корзины.');
    items.splice(Math.min(i,items.length),0,x);
  }
  if(changed&&managed(restored[0].x))return revise(items,project,null);
  return save(items,true,null);
}
function clearAll(explicit=false){
  const items=readItems();
  if(blocked)pairError();
  const paired=items.some(pairHint);
  if((explicit||paired)&&!confirmed(items,paired?'Очистить всю корзину, включая обе стороны всех комплектов CL и CR?':'Очистить всю корзину?'))return items;
  return save([],true,null);
}
function snapshot(items){
  pairMap(items);
  const rows=items.map(x=>Object.assign({id:x.id,variantId:text(x.variantId)},line(x)));
  const knownCents=items.reduce((sum,x)=>sum+amount(x),0);
  if(!Number.isSafeInteger(knownCents))throw Error('Сумма расчёта слишком велика.');
  return {version:1,items:rows,knownCents,pendingCount:rows.filter(x=>x.pricePending).length};
}
function append(items,input){
  const x=normalize(input,true);
  if(pairHint(x)&&items.some(y=>y.id===x.id))pairError();
  const found=kind(x)==='piece'?items.find(y=>signature(y)===signature(x)):null;
  if(found){setQty(found,round(found.quantity+x.quantity));return;}
  if(items.some(y=>y.id===x.id)){
    const id=x.id;
    x.mdpSourceId=x.mdpSourceId||id;
    if(!x.projectId)x.sku=x.sku||x.mdpSourceId;
    let suffix=2;
    do{x.id=id+'~'+suffix++;}while(items.some(y=>y.id===x.id));
  }
  items.push(x);
}
function prepareBatch(input,items){
  if(!Array.isArray(input)||!input.length)throw Error('Выберите товары для проекта.');
  for(const item of input){
    if(!item||['price','quantity','unitPrice','retailPrice'].some(k=>typeof item[k]==='number'&&!Number.isFinite(item[k])))throw Error('Проверьте цену и количество.');
    append(items,item);
  }
  return snapshot(items);
}
const api={
  get recalculating(){return recalculating},
  getItems:readItems,getCount:()=>readItems().length,getTotal:()=>total(readItems()),
  getPendingCount:()=>readItems().filter(pending).length,hasPendingPrice:()=>readItems().some(pending),
  getQuoteSnapshot(){
    const items=readItems();
    if(blocked)throw Error('Не удалось прочитать корзину. Данные не изменены.');
    return snapshot(items);
  },
  previewMany(input){return prepareBatch(input,[])},
  // Only an explicit transfer can change a note. Never infer one from a different open draft.
  setDraftComment(id,seen,note){
    const items=readItems(),rows=items.filter(x=>x.projectId===id);
    if(blocked||!/^R3[a-f0-9]{32}$/.test(id)||!rows.length||
       JSON.stringify(rows)!==JSON.stringify(seen)||typeof note!=='string'||note.length>850)
      throw Error('Проект изменился. Проверьте смету и повторите перенос.');
    const set=x=>{if(note)x.projectComment=note;else delete x.projectComment};
    rows.forEach(set);
    const undo=removed?copy(removed):null;
    for(const entry of undo?.entries||[])if(entry?.x?.projectId===id)set(entry.x);
    return save(items,true,undo);
  },
  // R3 local projects only. Keep the editor bound to its original ID, even
  // after an explicit copy. Commit all lines and pair metadata in one write.
  replaceDraftProject(id,seen,input,keepOld=false){
    const items=readItems(),previous=items.filter(x=>x.projectId===id);
    if(blocked||!/^R3[a-f0-9]{32}$/.test(id)||!previous.length||
       JSON.stringify(previous)!==JSON.stringify(seen))
      throw Error('Проект в корзине изменился. Вернитесь к смете и снова проверьте состав.');
    const belongs=x=>x?.projectId===id&&Number.isSafeInteger(x.selectionLine)&&x.selectionLine>=0&&
      x.id.startsWith(id+'-')&&/^[1-9][0-9]*$/.test(x.id.slice(id.length+1));
    if(!previous.every(belongs)||!Array.isArray(input)||!input.every(belongs))
      throw Error('Не удалось однозначно определить строки проекта. Корзина сохранена.');
    const next=[];
    prepareBatch(input,next);
    if(next.length!==input.length)throw Error('Проверьте состав проекта.');
    const retained=items.filter(x=>x.projectId!==id);
    if(keepOld){
      const archive='R3'+crypto.randomUUID().replace(/-/g,'');
      if(archive===id||retained.some(x=>x.projectId===archive))throw Error('Повторите добавление копии.');
      for(const row of previous){
        const x={...row,projectId:archive,id:archive+row.id.slice(id.length)};
        if(x.pairId!=null)x.pairId=archive+'~'+x.selectionLine;
        if(x.eggerPairId!=null)x.eggerPairId='p:'+archive+':'+x.selectionLine;
        retained.push(x);
      }
    }
    if(retained.length+next.length>300)throw Error('В одном расчёте допустимо до 300 строк.');
    retained.splice(items.indexOf(previous[0]),0,...next);
    snapshot(retained);
    const sameUndo=removed?.entries?.some(entry=>entry.x?.projectId===id);
    return save(retained,true,sameUndo?null:removed);
  },
  // All validations happen on a copy. A single storage write precedes both cache and DOM updates.
  addMany(input){
    const items=readItems();
    // A caller can pass a fresh unnumbered calculator result directly.
    if(Array.isArray(input)&&input.some(x=>x&&eggerCode(x)&&x.id==='egger:'+pairKeys[x.sku])){
      const fresh=copy(input),batches=new Map();
      for(const row of fresh){
        if(!row||!eggerCode(row)||row.id!=='egger:'+pairKeys[row.sku])continue;
        if(row.eggerPairId!=null||row.projectId)pairError();
        const key=row.sku.slice(0,-1);
        if(!batches.has(key))batches.set(key,globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2));
        row.id+='-'+batches.get(key);row.eggerPairId='f:'+batches.get(key);
      }
      input=fresh;
    }
    prepareBatch(input,items);
    return save(items,true);
  },
  add(input){
    const items=readItems();
    append(items,input);
    return save(items);
  },
  printQuote(ref,services){return printQuote(null,ref,services)},
  setPrice:(id,v)=>change(id,x=>{const p=num(v);cents(p,x.quantity);x.price=p;x.pricePending=false}),
  updateQuantity:(id,q)=>quantity(readItems(),id,q),
  remove:id=>drop(readItems(),id),removeSelection:id=>drop(readItems(),id,true),
  removeProject:id=>drop(readItems(),id,true),undoRemoval:restoreLast,
  undo:restoreLast,canUndo:()=>{readItems();return !!removed},eggerPairVersion:1,
  clear:()=>clearAll(),refresh:()=>render(),open:()=>show(),close:()=>hide()
};
Object.defineProperty(api,'mdpRelease',{value:edition,enumerable:true});
window.MDPCart=api;


// Keep the signed-off snapshot exact. Clean internal terminology only in buyer-facing copies.
function visibleLine(x){
  const row=line(x);
  row.details=row.details.replaceAll('Нет розничной цены publicPrice. Требуется уточнение.', 'Цену и состав подтвердит менеджер.');
  return row;
}
// Keep row numbers and project comments identical across print, TXT, copy and chat.
function quoteSections(a){
  const pair=pairMap(a);
  const rows=a.map((x,i)=>{
    const y=visibleLine(x),g=pair.get(x.id),bundle=g?'Комплект №'+g.number+' · CL + CR · по '+fmt(x.quantity,6)+' пач.':'';
    const spec=y.details.split(' · ').filter(item=>!y.sku||item!=='Артикул — '+y.sku).join(' · ');
    const details=[bundle,y.dimensions,spec].filter(Boolean).join(' · ');
    const service=/^(услуг[аи]?|работ[аы]?|services?)$/i.test(y.category);
    const sku=[y.sku,y.variantId!==y.sku&&y.variantId].filter(Boolean).join(' / ');
    return {...y,sku,details,service,pair:g?.number,cents:amount(x)};
  });
  const goods=rows.filter(x=>!x.pricePending&&!x.service), work=rows.filter(x=>!x.pricePending&&x.service),
    ask=rows.filter(x=>x.pricePending),parts=[['Товары',goods],['Услуги',work],['Уточнить стоимость',ask]].filter(([,v])=>v.length);
  let seq=0;
  parts.forEach(([,items])=>items.forEach(x=>x.no=String(++seq).padStart(2,'0')));
  // Bind comments to the exact raw copy being printed. Row numbers are assigned after grouping.
  const projects=new Map();
  a.forEach((item,i)=>{
    const id=item.projectId;
    if(typeof id!=='string'||!/^R3[a-f0-9]{32}$/.test(id))return;
    if(!projects.has(id))projects.set(id,{numbers:[],body:''});
    const note=projects.get(id);
    note.numbers.push(rows[i].no);
    if(!note.body&&typeof item.projectComment==='string'&&item.projectComment.trim())
      note.body=item.projectComment.trim().replace(/\r\n?/g,'\n');
  });
  const comments=[];
  for(const {numbers,body} of projects.values()){
    if(!body)continue;
    numbers.sort((x,y)=>Number(x)-Number(y));
    const links=[];
    for(let i=0;i<numbers.length;i++){
      const start=numbers[i];
      while(i+1<numbers.length&&Number(numbers[i+1])===Number(numbers[i])+1)i++;
      links.push(start===numbers[i]?start:start+'–'+numbers[i]);
    }
    const label='Комментарий к проекту · '+(numbers.length===1?'строка ':'строки ')+links.join(', ');
    comments.push({label,body});
  }
  return {rows,goods,work,ask,parts,comments};
}
// Self-contained A4. All amounts and options come from a single validated cart read.
// The generated number identifies a local copy only. Never persist it as an order.
function printQuote(event,ref,services){
  const a=event?current():readItems();
  if(blocked||!a||!a.length)return false;
  const title='Предварительный расчёт', company='Магазин дверей и пола';
  const date=new Date().toLocaleDateString('ru-RU',{timeZone:'Europe/Moscow'});
  const code=typeof ref==='string'&&/^MDP-[0-9A-F]{16}$/.test(ref)?ref:
    'Р-'+date.split('.').reverse().join('')+'-'+Array.from(crypto.getRandomValues(new Uint8Array(4)),x=>x.toString(16).padStart(2,'0')).join('').toUpperCase();
  const seller='ИП Шалимов Александр Алексеевич', inn='ИНН 503406879600', reg='ОГРНИП 326508100218236',
    phone='+7 (916) 837-19-59', email='VanAleksandrr@yandex.ru', site='magazin-dveri-i-pola.ru';
  const tg='https://t.me/'+CONTACT;
  const contactHtml='<b><a href="tel:'+phone.replace(/[^+0-9]/g,'')+'">'+phone+'</a></b>'+
    '<a href="mailto:'+email+'">'+email+'</a><br><a href="https://'+site+'/">'+site+'</a>'+
    ' · <a class="chat" href="'+tg+'">Telegram</a>';
  const snap=snapshot(a),{rows,goods,work,ask,parts,comments}=quoteSections(a);
  const rub=c=>(BigInt(c)/100n).toLocaleString('ru-RU')+','+String(c%100).padStart(2,'0');
  const sum=c=>rub(c)+' ₽';
  const unitRate=p=>Number(p).toLocaleString('ru-RU',{minimumFractionDigits:2,maximumFractionDigits:Math.max(6,Math.min(20,String(p).split('.')[1]?.length||0))});
  const subtotal=r=>sum(r.reduce((s,x)=>s+x.cents,0));
  const serviceLabel='Услуги и получение';
  const serviceLines=rows.flatMap(x=>{
    if(x.service||!/^VANDRAFT\b/i.test(x.title))return [];
    const detail=x.details.match(/Дополнительные опции — (.*?)(?: · Расчёт —| · Комментарий конструктора —|$)/)?.[1];
    if(!detail||!/монтаж|доставк|подъ[её]м|занос|замер/i.test(detail))return [];
    return [(x.pricePending?'В составе на согласовании':'В составе комплекта')+' · '+x.sku+' · '+detail];
  });
  if(text(services))serviceLines.push('Пожелания к заказу · '+text(services));
  serviceLines.push('Замер, доставка, занос и монтаж согласуются отдельно для каждой позиции, если не включены в комплект.');
  const known=goods.length||work.length;
  const totals=[];
  if(goods.length)totals.push(['Товары и комплекты',subtotal(goods)]);
  if(work.length)totals.push(['Отдельные услуги',subtotal(work)]);
  if(ask.length)totals.push(['Без цены',lines(ask.length)]);
  const finalLabel=ask.length&&known?'Итого по строкам с ценой':'Предварительный итог';
  const finalSum=known?sum(snap.knownCents):'Цена уточняется';
  const rounding=goods.concat(work).some(x=>Number((x.price).toFixed(2))!==x.price)?
    'Цена за единицу сохранена с исходной точностью. Сумма каждой строки округлена до копеек.':'';
  const disclaimer=[ask.length&&known?'Позиции без цены в сумму не включены.':'',
    'Менеджер подтвердит наличие, комплектацию, сроки и стоимость. Сохранение файла не оформляет заказ.'].filter(Boolean).join(' ');
  const plain=[company,title+' № '+code+' от '+date,phone+' · '+email+' · https://'+site+'/',tg,'',
    ...parts.flatMap(([label,items])=>[label,...items.flatMap(x=>[x.no+'. '+x.title,x.sku&&'Артикул '+x.sku+' · '+(x.category||'Позиция '+x.no),x.details,
      fmt(x.quantity,6)+' '+x.unit+(x.pricePending?' · По запросу':' × '+unitRate(x.price)+' ₽ = '+sum(x.cents)),''].filter(t=>t!==false))]),
    ...comments.flatMap(({label,body})=>[label,body.replaceAll('\n','\r\n'),'']),
    serviceLabel,...serviceLines,'',...totals.map(x=>x.join(' — ')),finalLabel+' — '+finalSum,rounding,disclaimer,'',seller,inn,reg].join('\r\n');
  const w=window.open('','_blank');if(!w){notice('Разрешите новое окно для печати или скопируйте расчёт.');return false}
  const doc=w.document;
  try{
    doc.open();doc.write(`<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} · ${esc(code)}</title>
<style>
@page{size:A4 portrait;margin:13mm 14mm 13mm 14mm}
*{box-sizing:border-box}
body{margin:0;color:#242626;background:#ecebe7;font:9.5pt/1.35 Arial,"DejaVu Sans",Helvetica,sans-serif;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
nav{display:flex;justify-content:center;flex-wrap:wrap;gap:8px;position:sticky;top:0;background:#252726;padding:12px;z-index:1}
button{color:white;background:transparent;border:1px solid #ac9a7a;border-radius:26px;cursor:pointer;min-height:44px;font:600 14px/1.25 Arial,"DejaVu Sans",sans-serif;padding:9px 18px}
#pdf{background:#e8c98c;color:#242626}button:hover,button:focus-visible{outline:2px solid #f2d89e;outline-offset:2px}
.sheet{width:181mm;height:267mm;margin:0 auto;display:flex;flex-direction:column;background:#fff;break-after:page}
.sheet:last-child{break-after:auto}
.top,.heading,.foot,.balance,.services,table{flex:none}
.top,.heading,.foot,.balance div{display:flex;justify-content:space-between;align-items:center;gap:12px}
.top{border-bottom:1pt solid #aa8748;padding:0 0 3mm}
.identity{display:flex;align-items:center;gap:11px;min-width:0}
.identity svg{width:12.5mm;height:12.5mm;color:#a27b34;border:1pt solid #b99451;border-radius:50%;padding:5px;flex-shrink:0}
.name{font:14pt/1.2 Georgia,'Times New Roman',serif}.caption{font-size:7.7pt;color:#745426;letter-spacing:1.55px;text-transform:uppercase;margin-top:3px}
.contact a{color:inherit;text-decoration:none}.contact a.chat{font-weight:bold;color:#71521d}.contact a:hover,.contact a:focus-visible{text-decoration:underline;text-underline-offset:.2em}.contact{text-align:right;font-size:8.7pt;line-height:1.37}.contact b{display:block;font-size:10pt}
.heading{padding:5mm 0 4mm;align-items:center}.heading h1{font:23pt/1.05 Georgia,'Times New Roman',serif;letter-spacing:-.7px;margin:0}
.heading small{text-align:right;font-size:8.8pt;color:#4b4c48;line-height:1.5}
.heading small b{color:#785719;display:block;font-size:9.3pt}
.compact .top{padding:1.5mm 0 6mm}.compact .identity svg{width:15.5mm;height:15.5mm}.compact .name{font-size:16pt}.compact .contact{font-size:9.5pt}
.compact .heading{padding:8mm 0}.compact .heading h1{font-size:25pt}.compact .heading small{font-size:9pt}
.compact td,.compact td strong{font-size:10.4pt}.compact td{padding-top:4mm;padding-bottom:4mm}.compact .spec,.compact .sku{font-size:9.5pt;line-height:1.5}
.compact .services,.compact .balance{font-size:10.2pt;margin-top:8mm}.compact .balance p{font-size:9.5pt;line-height:1.55}.compact .balance .big{padding:5mm 0}.compact .big b{font-size:18pt}
.sheet:not(:first-child) .heading h1{font-size:18pt}
table{width:100%;border-spacing:0;border-collapse:collapse;table-layout:fixed;margin:1.2mm 0 2.8mm}
caption{text-align:left;font-size:9pt;font-weight:bold;letter-spacing:1.3px;text-transform:uppercase;color:#76561c;padding:0 0 1.8mm}
thead{display:table-header-group}
tbody,tr{break-inside:avoid}
th,td{text-align:right;vertical-align:top;padding:2.5mm 1mm;border-bottom:.6pt solid #cecac1}
th{font-size:8.2pt;line-height:1.25;color:#363934;background:#f3f1ea;border-top:.75pt solid #b3a68a;padding:2mm 1mm}
th:first-child,td:first-child{text-align:left;width:51%;padding-left:0}
th:nth-child(2){width:8%}th:nth-child(3){width:9%}th:nth-child(4),th:nth-child(5){width:16%}
th:last-child,td:last-child{padding-right:0}
td:first-child{padding-right:2mm}
td{font-size:9.5pt}td strong{font-size:10pt}
.idx{font-size:8pt;letter-spacing:.5px;color:#805d20;margin-right:6px}
.sku{color:#6e5123;font-size:8.6pt;display:block;line-height:1.32;margin-top:2px}
.spec{display:block;font-size:8.8pt;line-height:1.36;white-space:pre-line;color:#454745;margin-top:3px}
.pending{color:#7b531c;font-weight:bold}
.services{font-size:9pt;line-height:1.45;color:#464743;border-left:2px solid #ba995f;padding-left:3.3mm;margin-top:3mm}
.services h2{color:#282a27;font-size:10pt;margin:0 0 1mm}.services p{margin:1mm 0}
.balance{margin:5mm 0 0;border-top:1pt solid #af8c49;padding-top:2mm;break-inside:avoid}
.balance div{padding:1.2mm 0}
.balance .big{padding:3mm 0;margin-top:1.5mm;border-top:.5pt solid #c8c0af;border-bottom:.6pt solid #9a9281;font:14pt/1.2 Georgia,'Times New Roman',serif}
.big b{font:700 16pt/1.25 Arial,"DejaVu Sans",sans-serif;white-space:nowrap;letter-spacing:-.4px}
.balance p{margin:2.6mm 0 0;font-size:8.7pt;color:#454745}
.foot{margin-top:auto;border-top:.8pt solid #a68d61;padding:2.6mm 0 0;align-items:flex-end;font-size:8.7pt;color:#444541}
.foot b{display:block;color:#2d302f;margin-bottom:1px}.pages{min-width:22mm;font-size:9pt;text-align:right}
@media screen and (min-width:800px){.sheet{box-shadow:0 0 0 13mm #fff,0 2px 24px 12mm #27231818;margin:24mm auto 35mm}}
@media screen and (max-width:799px){
body.ready .sheet{height:auto;min-height:0;width:100%;margin:12px auto;padding:18px 14px}
nav{gap:6px;padding:8px 5px}button{padding:7px 10px;font-size:12px}
body.ready.compact .identity svg{width:12.5mm;height:12.5mm}body.ready.compact .heading h1{font-size:17pt}body.ready .top,body.ready .heading,body.ready .foot{align-items:flex-start;flex-direction:column;gap:6px}
body.ready .name{font-size:13pt}body.ready .contact,body.ready .heading small{text-align:left}
body.ready .contact b{display:inline;margin-right:8px}body.ready .contact a{display:inline-block;padding:6px 0}body.ready .heading small b{display:inline;margin-right:8px}body.ready .heading h1{font-size:18pt}
body.ready table,body.ready tbody,body.ready tr{display:block;width:100%}body.ready thead{display:none}
body.ready caption{display:block;border-bottom:1px solid #b89a5c}
body.ready tr{border-bottom:1px solid #d5cdbe;padding:11px 0}
body.ready td{display:inline-block;border:0;padding:4px 4px 0 0;font-size:10pt}
body.ready td:first-child{display:block;width:100%;padding:0 0 6px}
body.ready td:nth-child(4):not(.pending)::before{content:'× '}body.ready td:nth-child(5)::before{content:'= '}
body.ready td:nth-child(4):not(.pending)::after,body.ready td:nth-child(5)::after{content:' ₽'}
body.ready .spec,body.ready .sku{font-size:9.5pt}
body.ready .foot{margin-top:7mm}body.ready .pages{text-align:left}
body.ready .big{font-size:12pt;flex-wrap:wrap}body.ready .big b{font-size:14pt;white-space:normal}}
@media print{body{background:white;margin:0}nav{display:none}.sheet{margin:0;box-shadow:none}}
</style></head>
<body class="${a.length<3?'compact':''}"><nav aria-label="Действия с расчётом"><button id="pdf">Печать / PDF</button><button id="txt">Сохранить TXT</button><button id="close">Закрыть</button></nav><main></main></body></html>`);doc.close();
    const main=doc.querySelector('main');
    const logo='<svg class="mdp-gh-mark" viewBox="0 0 36 36" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="1.9" d="M2.5 29H10V5.5h16V29h7.5M19 29h7"/><path fill="currentColor" fill-rule="evenodd" d="M12.4 8.2 22.7 11v15l-10.3 4.7ZM19 18.7a1 1 0 1 0 2 0 1 1 0 1 0-2 0"/></svg>';
    let sheet,foot,tbl,groupName;
    function page(){
      sheet=doc.createElement('section');sheet.className='sheet';main.append(sheet);
      sheet.innerHTML='<header class="top"><div class="identity">'+logo+'<div><div class="name">'+company+'</div><div class="caption">Москва и Московская область</div></div></div><div class="contact">'+contactHtml+'</div></header>'+
        '<div class="heading"><h1>'+title+'</h1><small><b>№ '+esc(code)+'</b>'+date+' · '+lines(a.length)+'</small></div>'+
        '<footer class="foot"><div><b>'+seller+'</b>'+inn+' · '+reg+'</div><span class="pages">Стр. 1 / 1</span></footer>';
      foot=sheet.lastElementChild;tbl=null;
    }
    const fits=()=>foot.getBoundingClientRect().bottom+3<=sheet.getBoundingClientRect().bottom||sheet.scrollHeight<=sheet.clientHeight;
    function table(){
      if(tbl)return;
      tbl=doc.createElement('table');
      tbl.innerHTML='<caption>'+groupName+'</caption><thead><tr><th>Название / артикул / комплектация</th><th>Кол-во</th><th>Ед.</th><th>Цена, ₽</th><th>Сумма, ₽</th></tr></thead>';
      foot.before(tbl);
    }
    function row(x){
      const sku=x.sku?'<span class="sku">Арт. '+esc(x.sku)+' · '+esc(x.category||'Позиция '+x.no)+'</span>':'';
      return '<tr><td><strong><span class="idx">'+x.no+'</span>'+esc(x.title)+'</strong>'+sku+
        (x.details?'<span class="spec">'+esc(x.details)+'</span>':'')+'</td>'+
        (x.cont?'<td colspan="4">Продолжение</td>':'<td>'+fmt(x.quantity,6)+'</td><td>'+esc(x.unit)+'</td>'+
         (x.pricePending?'<td class="pending" colspan="2">По запросу</td>':'<td>'+unitRate(x.price)+'</td><td><b>'+rub(x.cents)+'</b></td>'))+'</tr>';
    }
    const addRows=items=>{
      table();const box=doc.createElement('tbody');box.innerHTML=items.map(row).join('');tbl.append(box);
      if(fits())return true;
      box.remove();if(!tbl.tBodies.length){tbl.remove();tbl=null}
      return false;
    };
    // On a very long project only the expanded description may continue. Bill each item once.
    function put(items){
      if(addRows(items))return;
      if(sheet.children.length>3){page();if(addRows(items))return}
      if(items.length>1){items.forEach(x=>put([x]));return}
      const original=items[0];
      let rest=[original.title,original.sku,original.details].filter(Boolean).join(' · '),first=true;
      while(rest){
        const x={...original,title:first?'Состав позиции':'Состав позиции · продолжение',sku:'',cont:!first};
        let lo=1,hi=rest.length,cut=0;
        table();const test=doc.createElement('tbody');tbl.append(test);
        while(lo<=hi){
          const mid=(lo+hi)>>1;test.innerHTML=row({...x,details:rest.slice(0,mid)});
          if(fits()){cut=mid;lo=mid+1}else hi=mid-1;
        }
        test.remove();if(!cut)throw Error('Не удалось разместить позицию');
        const space=rest.lastIndexOf(' ',cut);
        if(cut<rest.length&&space>cut*.8)cut=space;
        if(!addRows([{...x,details:rest.slice(0,cut)}]))throw Error('Не удалось продолжить позицию');
        rest=rest.slice(cut).trimStart();first=false;if(rest)page();
      }
    }
    page();
    for(const [name,items] of parts){
      groupName=name;tbl=null;
      for(let j=0;j<items.length;j++){
        const x=items[j];
        put(x.pair&&x.pair===items[j+1]?.pair?[x,items[++j]]:[x]);
      }
    }
    // Keep an ordinary comment together. Extremely tall notes (many hard line breaks)
    // continue on a new sheet. Only text nodes are used for customer input.
    for(const note of comments){
      let rest=note.body;
      while(rest){
        const box=doc.createElement('aside'),title=doc.createElement('h2'),copy=doc.createElement('p');
        box.className='services project-note';
        title.textContent=note.label+(rest===note.body?'':' · продолжение');
        copy.style.whiteSpace='pre-wrap';copy.textContent=rest;
        box.append(title,copy);
        const occupied=sheet.children.length>3;foot.before(box);
        if(!fits()&&occupied){page();foot.before(box)}
        if(fits())break;
        const chars=Array.from(rest);
        let lo=1,hi=chars.length,cut=0;
        while(lo<=hi){
          const mid=(lo+hi)>>1;copy.textContent=chars.slice(0,mid).join('');
          if(fits()){cut=mid;lo=mid+1}else hi=mid-1;
        }
        if(!cut)throw Error('Проверьте длину комментария');
        for(let i=cut;i>cut*.8;i--)if(/\s/u.test(chars[i-1])){cut=i;break}
        copy.textContent=chars.slice(0,cut).join('');
        rest=chars.slice(cut).join('');
        if(rest)page();
      }
    }
    const service=doc.createElement('aside');service.className='services';
    service.innerHTML='<h2>'+serviceLabel+'</h2>'+serviceLines.map(t=>'<p>'+esc(t)+'</p>').join('');
    const summary=doc.createElement('aside');summary.className='balance';
    summary.innerHTML=totals.map(([k,v])=>'<div><span>'+k+'</span><b>'+v+'</b></div>').join('')+
      '<div class="big"><span>'+finalLabel+'</span><b>'+finalSum+'</b></div><p>'+esc([rounding,disclaimer].filter(Boolean).join(' '))+'</p>';
    foot.before(service,summary);
    if(!fits()){
      service.remove();summary.remove();page();foot.before(service,summary);
      if(!fits()){
        service.remove();summary.remove();
        for(const m of serviceLines){
          const sub=doc.createElement('aside');sub.className='services';sub.innerHTML='<h2>'+serviceLabel+'</h2><p>'+esc(m)+'</p>';
          foot.before(sub);if(!fits()){page();foot.before(sub)}
          if(!fits())throw Error('Слишком длинное описание услуг');
        }
        foot.before(summary);if(!fits()){page();foot.before(summary)}
      }
    }
    const pages=doc.querySelectorAll('.pages');
    pages.forEach((p,i)=>p.textContent='Стр. '+(i+1)+' / '+pages.length);
    doc.body.classList.add('ready');
    doc.getElementById('pdf').onclick=()=>w.print();
    doc.getElementById('txt').onclick=()=>{
      const link=doc.createElement('a');
      link.href=w.URL.createObjectURL(new w.Blob(['\uFEFF',plain],{type:'text/plain;charset=utf-8'}));
      link.download='MDP-'+code.replace(/^MDP-/,'')+'.txt';
      doc.body.append(link);link.click();link.remove();
      w.setTimeout(()=>w.URL.revokeObjectURL(link.href),30000);
    };
    doc.getElementById('close').onclick=()=>w.close();
    w.focus();return true;
  }catch(e){w.close();notice('Не удалось собрать печатный расчёт. Корзина сохранена. Скопируйте состав из корзины.');return false}
}

const icon={"door": "<svg viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M3 21h18M6 21V3h12v18M9 21V6h6v15m-2-7h1\"/></svg>", "handle": "<svg viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M14 12a6 6 0 1 1-5-6 6 6 0 0 1 5 6ZM9 11h12v2H9z\"/></svg>", "floor": "<svg viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"><path d=\"m2 8 10-5 10 5-10 5L2 8Zm0 4 10 5 10-5M2 16l10 5 10-5M6 10l10-5M11 12l10-5\"/></svg>", "trash": "<svg viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M3 6h18M9 6V3h6v3m-9 0 1 15h10l1-15m-8 4v7m4-7v7\"/></svg>", "arrow": "<svg viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M4 12h16m-7-7 7 7-7 7\"/></svg>"};
// Reopen only the store's product routes and known selectors. No navigation to arbitrary saved URLs.
function productPath(x){
  if(typeof x.productUrl!=='string'||!x.productUrl)return '';
  try{
    const origin='https://magazin-dveri-i-pola.ru',u=new URL(x.productUrl,origin);
    if(u.origin!==origin||!u.searchParams.get('item')||!/^\/(?:vh-utdoors|cmdoors|vandraft|vhodnye-dveri|furnitura)$/.test(u.pathname))return '';
    const p=new URLSearchParams(),door=u.pathname!=='/furnitura';
    for(const [k,v] of u.searchParams){
      if(k==='item'||(door&&['section','size','opening','panel','lock','hardware','molding','extras'].includes(k)))p.append(k,v);
    }
    if(door&&x.quantity>1)p.set('quantity',String(x.quantity));
    return u.pathname+'?'+p;
  }catch{return ''}
}
function makeCard(x,i,group){
  const caution=group&&x.quantity<x.pairBaseQuantity?' · Ниже расчёта по площади ('+x.pairBaseQuantity+' пач. на сторону)':'';
  const room=group?text(x.options?.['Помещение']):'';
  const pairLabel=group?'<div class="mc-pair">Комплект №'+group.number+' · CL + CR · по '+x.quantity+' пач.'+(room?' · '+esc(room):'')+esc(caution)+'</div>':'';
  const k=kind(x),a=visibleLine(x);
  const pictures=[...new Set([commandPhoto33(x.image),commandPhoto33(x.image2)])].filter(u=>typeof u==='string'&&/^https?:\/\//i.test(u));
  const images=pictures.map((u,j)=>'<img loading="lazy" src="'+esc(u)+'" alt="'+esc(x.title)+(pictures.length>1?' · '+(j+1):'')+'">').join('');
  const photo='<div class="mc-photo">'+images+(k==='piece'?(a.hardware?icon.handle:icon.door):icon.floor)+'</div>';
  const meta=[a.category,x.sku?'Арт. '+x.sku:''].filter(Boolean).map(esc).join(' · ');
  const info=[a.dimensions,a.details].filter(Boolean).join(' · ');
  let spec=info.length>105?'<details class="mc-opts"><summary>Комплектация и параметры</summary>'+esc(info)+'</details>':'<div class="mc-spec">'+esc(info)+'</div>';
  if(k==='roll'){
    const paid=info.match(/площадь к оплате\D*([\d.,]+)/i);
    if(paid&&Number.isFinite(num(paid[1]))&&Math.abs(num(paid[1])-x.quantity)>.005){
      spec+='<p class="mc-feedback">Ранее сохранённая площадь отличается от раскроя. Уточните отрез перед заказом.</p>';
    }
  }
  if(a.pricePending&&a.hardware&&/^\d+$/.test(x.sku)&&x.sku!=='59179'&&!x.projectId){
   spec+='<p class="mc-feedback">Сохранено без цены. <a style="color:inherit;text-decoration:underline" href="/furnitura?item='+encodeURIComponent(x.sku)+'">Сверить цену в каталоге</a></p>';
  }
  const cost=a.pricePending?'<div class="mc-price mc-pending">Цена по запросу</div>':
    '<div class="mc-price">'+money(a.lineTotal)+'<small>'+(k==='pack'?fmt(x.price,6)+' ₽':money(x.price))+' / '+esc(x.unit)+'</small></div>';
  const label=esc(x.title),path=productPath(x);
  if(path&&!localOnly)spec+='<a class="mc-product" href="'+esc(path)+'" aria-label="Посмотреть в каталоге · '+label+'">В каталоге '+icon.arrow+'</a>';
  const controls=editable(x)?'<div class="mc-counter"><button type="button" data-action="minus" aria-label="Уменьшить количество · '+label+'" '+(x.quantity<=step(x)?'disabled':'')+'>−</button>'+
    '<input type="number" inputmode="'+(step(x)%1?'decimal':'numeric')+'" step="'+step(x)+'" min="'+step(x)+'" data-action="quantity" aria-label="Количество · '+label+'" value="'+x.quantity+'">'+
    '<button type="button" data-action="plus" aria-label="Увеличить количество · '+label+'">+</button></div><span class="mc-unit">'+esc(x.unit)+'</span>':
    '<span class="mc-fixed"><b>'+fmt(x.quantity,6)+' '+esc(x.unit)+'</b> · По расчёту</span>'+
    '<a class="mc-cut" title="Добавьте новый вариант в каталоге и удалите предыдущий из корзины" href="/'+(k==='roll'?'linoleum':'laminat')+'">'+(k==='roll'?'Рассчитать другой отрез':'Пересчитать в каталоге')+' '+icon.arrow+'</a>';
  return '<article class="mdp-cart-item" data-index="'+i+'"'+(group?' data-pair-role="'+x.sku.slice(-2)+'"':'')+'>'+photo+'<div class="mc-info"><div class="mc-meta">'+meta+'</div><h3>'+label+'</h3>'+pairLabel+spec+'</div>'+cost+
    '<div class="mc-controls">'+controls+'<button type="button" data-action="remove" class="mc-remove" aria-label="Удалить '+(group?'весь комплект CL + CR · ':'· ')+label+'">'+icon.trash+'</button></div></article>';
}
function notice(msg){
  const p=$(preview.hidden?'.mc-summary .mc-feedback':'.mc-preview .mc-feedback');
  p.textContent=msg;p.hidden=!msg;
}
const jump=$('[data-jump]'),summary=$('.mc-summary'),reviewBtn=$('[data-review]');
function jumpView(){
  if(!opened||jump.hidden||!preview.hidden)return;
  const r=scroll.getBoundingClientRect(),s=summary.getBoundingClientRect(),b=reviewBtn.getBoundingClientRect();
  const up=scroll.scrollTop>1&&(s.top<=r.top+3||b.bottom<=r.bottom);
  jump.toggleAttribute('data-up',up);
  const title=up?'К товарам':'К расчёту';
  if($('[data-jump-label]').textContent!==title)$('[data-jump-label]').textContent=title;
}
function render(){
  if(!ready)return;
  const items=readItems(),n=items.length;
  badge.textContent=n>99?'99+':String(n);
  trigger.setAttribute('aria-label','Открыть корзину · '+lines(n));
  if(!opened)return;
  $('[data-cart-rescue]').hidden=!blocked;
  const changed=JSON.stringify(items)!==JSON.stringify(drawn);
  const refreshDraft=changed&&!preview.hidden;
  if(changed)copyTicket++;
  if(refreshDraft&&!n)review(false);
  const expanded=new Set([...list.querySelectorAll('details[open]')].map(e=>drawn[e.closest('article').dataset.index]?.id));
  drawn=items;
  $('[data-mdp-cart-head-count]').textContent=lines(n);
  $('[data-mdp-cart-empty]').hidden=n>0||blocked;
  $('[data-mdp-cart-content]').hidden=!n;
  $('[data-jump]').hidden=!n;
  const unknown=items.filter(pending).length;
  $('[data-amount-label]').textContent=unknown===n?'Стоимость':unknown?'Сумма позиций с ценой':'Сумма товаров';
  $('[data-mdp-cart-total]').textContent=unknown===n?'По запросу':money(total(items));
  $('[data-jump-total]').textContent=$('[data-mdp-cart-total]').textContent;
  const partial=$('[data-jump-pending]');
  partial.hidden=!unknown||unknown===n;
  partial.textContent=partial.hidden?'':'Без цены · '+unknown;
  const note=$('[data-pending]');note.hidden=unknown===0;
  note.textContent=unknown===n?'Менеджер уточнит цены и рассчитает итог.':'Цена по запросу · '+lines(unknown)+'. '+(unknown===1?'Эта позиция пока не входит':'Эти позиции пока не входят')+' в сумму.';
  if(changed||!list.children.length){
    const paired=pairMap(items);list.innerHTML=items.map((x,i)=>makeCard(x,i,paired.get(x.id))).join('');
    for(const d of list.querySelectorAll('details'))if(expanded.has(items[d.closest('article').dataset.index].id))d.open=true;
    notice('');
    if(refreshDraft&&n){
      setDraft(items);
      notice('Корзина изменилась. Проверьте обновлённый текст и скопируйте его заново.');
    }
  }
  requestAnimationFrame(jumpView);
}
function attach(){
  const slot=document.querySelector('#mdp-global-header-root [data-mdp-cart-slot]');
  if(slot&&trigger.parentNode!==slot)slot.appendChild(trigger);
}
function focus(el){if(el&&el.isConnected)el.focus({preventScroll:true})}
function lock(v){
  document.body.classList.toggle('mdp-cart-modal-lock',v);
  document.documentElement.classList.toggle('mdp-cart-lock',v);
  trigger.setAttribute('aria-expanded',String(v));
  modal.toggleAttribute('inert',!v);
  modal.setAttribute('aria-hidden',String(!v));
  modal.classList.toggle('open',v);
  document.dispatchEvent(new CustomEvent('mdp:cart:visibility',{detail:{open:v}}));
}
function show(){
  if(!ready||opened)return;
  prev=document.activeElement;opened=true;render();notice('');scroll.scrollTop=0;
  lock(true);
  const close=$('[data-mdp-cart-close]');
  const enter=()=>{if(opened&&!dialog.contains(document.activeElement)&&!document.querySelector('dialog[open]'))focus(close)};
  focus(close);
  requestAnimationFrame(()=>requestAnimationFrame(enter));
  setTimeout(enter,280);
}
function hide(){
  if(!opened)return;
  if(!preview.hidden)review(false);
  copyTicket++;opened=false;if(dialog.contains(document.activeElement))document.activeElement.blur();
  lock(false);focus(prev&&prev!==document.body?prev:trigger);
}
function current(){
  const a=readItems();
  if(blocked)return;
  if(JSON.stringify(a)!==JSON.stringify(drawn)){render();status('Корзина изменилась в другой вкладке. Проверьте обновлённый список.');return}
  return a;
}
async function update(el){
  if(recalculating)return;
  const row=el.closest('[data-index]');if(!row)return;
  const i=+row.dataset.index,action=el.dataset.action,a=current();if(!a||!a[i])return;
  const x=a[i],s=step(x),was=x.quantity;
  try{
    if(action==='remove'){
      const after=await drop(a,x.id);if(after===a)return;
      focus($('[data-undo]'));return;
    }
    const value=action==='quantity'?el.value:round(x.quantity+(action==='plus'?s:-s));
    if(num(value)===was){el.value=was;return}
    await quantity(a,x.id,value);
    const target=list.querySelector('[data-index="'+i+'"] [data-action="'+action+'"]:enabled');
    if(action!=='quantity'||document.activeElement===el)focus(target||list.querySelector('[data-index="'+i+'"] input'));
  }catch(e){if(action==='quantity')el.value=was;status(e.message)}
}
let copyTicket=0;
const chatUrl='https://t.me/'+CONTACT;
function noteText(a){
  const {parts,comments,ask}=quoteSections(a);
  const rows=parts.flatMap(([,items])=>items.map(y=>[
    y.no+'. '+y.title+(y.sku?' · '+y.sku:''),
    y.category,y.details,
    fmt(y.quantity,6)+' '+y.unit+' · '+(y.pricePending?'Цена по запросу':money(y.lineTotal))
  ].filter(Boolean).join('\n')));
  const p=ask.length;
  return ['Здравствуйте, Александр! Проверьте, пожалуйста, наличие и стоимость.',
    ...comments.map(({label,body})=>label+'\n'+body),...rows,
    p===a.length?'Все цены по запросу':(p?'Сумма позиций с ценой':'Предварительная сумма')+' — '+money(total(a))+(p?'\nУточнить стоимость · '+lines(p):'')].join('\n\n').replace(/\r\n?/g,'\n');
}
function chatLink(msg){
  // Never send a truncated query. The text area and TXT always contain the entire draft.
  if(msg.length<=1950){
    try{
      const link=chatUrl+'?text='+encodeURIComponent(msg);
      if(link.length<=1950)return link;
    }catch{} // A broken surrogate must not prevent copying the draft.
  }
  return chatUrl;
}
function setDraft(items){
  const msg=noteText(items),link=chatLink(msg);
  box.value=msg;box.scrollTop=0;box.setSelectionRange(0,0);
  $('[data-tg]').href=link;
  $('.mc-instruction').textContent=link!==chatUrl?
    'Проверьте текст и откройте Telegram. Если сообщение не появится, скопируйте его здесь и вставьте в чат.':
    'Весь расчёт ниже. Telegram откроется без текста. Скопируйте сообщение или скачайте TXT и приложите его в чате.';
}
function review(v){
  if(v){
    const a=current();if(!a||!a.length)return false;
    setDraft(a);
  }else{
    copyTicket++;box.value='';$('[data-tg]').removeAttribute('href');
  }
  scroll.hidden=v;$('.mc-foot').hidden=v;undo.hidden=v||!removed;preview.hidden=!v;
  notice('');
  if(v){preview.scrollTop=0;focus($('.mc-pbox h3'))}
  else{focus($('[data-review]'));requestAnimationFrame(jumpView)}
  return true;
}
function liveMessage(){
  const a=current();if(!a||!a.length)return;
  const msg=noteText(a);
  if(!preview.hidden&&box.value!==msg){
    setDraft(a);notice('Проверьте обновлённый текст и повторите действие.');return;
  }
  return msg;
}
async function clipboard(){
  const msg=liveMessage();if(!msg)return;
  // The original click grants clipboard permission. Show the same draft without a second gesture.
  if(preview.hidden&&(!review(true)||box.value!==msg))return;
  const ticket=++copyTicket;
  let ok=false;
  try{await navigator.clipboard.writeText(msg);ok=true}catch{}
  if(ticket!==copyTicket||!opened||liveMessage()!==msg)return;
  if(!ok){
    if(preview.hidden||box.value!==msg)return;
    box.focus();box.select();box.setSelectionRange(0,msg.length);
    try{ok=document.execCommand('copy')}catch{}
  }
  if(ticket===copyTicket)notice(ok?'Расчёт скопирован. Вставьте его в переписку.':'Выберите «Скопировать» для выделенного текста или скачайте сообщение в TXT.');
}
function saveMessage(){
  const msg=liveMessage();if(!msg)return;
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob(['\uFEFF',msg],{type:'text/plain;charset=utf-8'}));
  link.download='MDP-message.txt';document.body.appendChild(link);
  link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),30000);
}
function exportData(){
  const a=current();if(!a||!a.length)return;
  const data={version:1,source:'MDP-quote',items:a.map(visibleLine)};
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
  link.download='MDP-calculation.json';document.body.appendChild(link);
  link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),30000);
}
// A partial legacy pair cannot be repaired by guessing. Preserve the exact old bytes before a user reset.
function installRecovery(){
  const recover=document.createElement('button');
  recover.type='button';recover.className='mc-main';recover.hidden=true;recover.dataset.cartRescue='1';
  recover.textContent='Сохранить копию и начать заново';
  $('.mc-alert').after(recover);
  recover.onclick=()=>{
    try{
      readItems();if(!blocked||localOnly)return;
      const raw=localStorage.getItem(KEY);
      if(!raw||!window.confirm('Сохранить копию повреждённой корзины в этом браузере и очистить все позиции? Потребуется собрать расчёт заново.'))return;
      if(raw!==localStorage.getItem(KEY)){render();return}
      const key=KEY+'_backup_'+Date.now();
      localStorage.setItem(key,raw);
      if(localStorage.getItem(key)!==raw||localStorage.getItem(KEY)!==raw)throw Error();
      blocked=false;
      save([],true,null);
      status('Предыдущая корзина сохранена в браузере под ключом '+key+'.');
    }catch{render();status('Не удалось сохранить копию. Состав корзины не изменён.')}
  };
}
function init(){
  if(ready)return;ready=true;
  root.dataset.mdpEdition=edition;document.body.appendChild(root);installRecovery();attach();document.addEventListener('mdp:header:ready',attach);
  trigger.addEventListener('click',show);
  modal.addEventListener('click',e=>{if(e.target===modal)hide()});
  const on=(sel,fn)=>root.querySelectorAll(sel).forEach(b=>b.addEventListener('click',fn));
  on('[data-mdp-cart-close],[data-mdp-cart-continue],.mc-empty a',hide);
  list.addEventListener('click',e=>{if(e.target.closest('.mc-cut'))hide()});
  $('[data-review]').textContent='Обсудить в Telegram';
  on('[data-review]',()=>review(true));on('[data-back]',()=>review(false));
  on('[data-mdp-cart-print],[data-draft-print]',printQuote);on('[data-copy]',clipboard);on('[data-export]',exportData);
  on('[data-message-txt]',saveMessage);
  const checkChat=e=>{
    const msg=liveMessage();
    if(!msg||e.currentTarget.getAttribute('href')!==chatLink(msg))e.preventDefault();
  };
  on('[data-tg]',checkChat);
  $('[data-tg]').addEventListener('auxclick',checkChat);
  scroll.addEventListener('scroll',jumpView,{passive:true});
  window.addEventListener('resize',jumpView,{passive:true});
  if('ResizeObserver' in window){
    const changes=new ResizeObserver(jumpView);changes.observe(list);changes.observe(scroll);
  }
  on('[data-jump]',()=>{
    if(jump.hasAttribute('data-up')){
      scroll.scrollTop=0;focus($('[data-mdp-cart-close]'));
    }else{
      // Scroll only the cart. Keep the underlying catalog at its current position.
      const pane=scroll.getBoundingClientRect();
      scroll.scrollTop+=summary.getBoundingClientRect().top-pane.top-4;
      if(reviewBtn.getBoundingClientRect().bottom>pane.bottom)scroll.scrollTop+=reviewBtn.getBoundingClientRect().bottom-pane.bottom+8;
      focus(reviewBtn);
    }
    jumpView();
  });
  on('[data-undo]',async ()=>{
    if(!current()||!removed)return;
    try{await restoreLast();focus($('[data-mdp-cart-close]'))}catch(e){status(e.message)}
  });
  on('[data-mdp-cart-clear]',()=>{
    if(!current())return;
    try{clearAll(true);focus($('[data-mdp-cart-close]'))}catch(e){status(e.message)}
  });
  list.addEventListener('error',e=>{if(e.target.matches('img'))e.target.remove()},true);
  list.addEventListener('click',e=>{const b=e.target.closest('button[data-action]');if(b)update(b)});
  list.addEventListener('change',e=>{if(e.target.matches('input[data-action="quantity"]'))update(e.target)});
  document.addEventListener('keydown',e=>{
    if(!opened)return;
    if(e.key==='Escape'){e.preventDefault();e.stopPropagation();if(preview.hidden)hide();else review(false);return}
    if(e.key==='Enter'&&e.target.matches('[data-action="quantity"]')){e.preventDefault();update(e.target);return}
    if(e.key!=='Tab')return;
    const f=[...dialog.querySelectorAll('input,button:not(:disabled),a[href],textarea,summary')].filter(el=>el.getClientRects().length);
    if(!dialog.contains(document.activeElement)||document.activeElement===(e.shiftKey?f[0]:f[f.length-1])){
      e.preventDefault();focus(e.shiftKey?f[f.length-1]:f[0]);
    }
  },true);
  document.addEventListener('mdp:cart:updated',render);
  window.addEventListener('storage',e=>{if(!e.key||e.key===KEY){removed=null;undo.hidden=true;render()}});
  window.addEventListener('pageshow',render);window.addEventListener('pagehide',hide);render();
  document.dispatchEvent(new CustomEvent('mdp:cart:ready'));
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

