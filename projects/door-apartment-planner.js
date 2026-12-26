(() => {
'use strict';
const ROOT=document.querySelector('#mdp-project-doors');
if(!ROOT||ROOT.dataset.ready)return;ROOT.dataset.ready='1';
const RELEASE='18fc1bf93253e81487aff106754ea1615326cf78';
const BASE='https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@'+RELEASE+'/catalogs/';
const cfg=[
 {key:'albero',title:'ALBERO',api:'AlberoCalc',count:853,defaultId:'746d705d'},
 {key:'utdoors',title:'UTDOORS',api:'UTCalc',count:100,defaultId:'6e668d2d'},
 {key:'vfd',title:'ВФД',api:'VFDCalc',count:329,defaultId:'atum-6-snow'}
];
const styles=document.createElement('style');styles.textContent=String.raw`
#mdp-project-doors{--bg:#18120f;--panel:#251c17;--panel2:#30241d;--gold:#e5bc7b;--muted:#c7b9a6;--line:#54402e;color:#fff4e3;background:var(--bg);font:16px/1.5 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;isolation:isolate;padding:0 0 56px}
#mdp-project-doors *{box-sizing:border-box}
#mdp-project-doors [hidden]{display:none!important}
#mdp-project-doors .pd-wrap{max-width:1220px;margin:auto;padding:0 28px}
#mdp-project-doors .pd-hero{position:relative;background:radial-gradient(ellipse at 75% 15%,#77543855,transparent 58%),linear-gradient(100deg,#18120f,#352419);padding:112px 0 50px;border-bottom:1px solid var(--line)}
#mdp-project-doors h1,#mdp-project-doors h2,#mdp-project-doors h3{margin:0;color:#fff4e3;line-height:1.13}
#mdp-project-doors h1{font:500 clamp(34px,5.3vw,64px)/1.07 Georgia,serif;max-width:900px;margin:12px 0 17px}
#mdp-project-doors h2{font:500 clamp(25px,3vw,34px)/1.18 Georgia,serif;margin:8px 0 12px}
#mdp-project-doors h3{font-size:23px}
#mdp-project-doors p{margin:9px 0 16px;color:var(--muted)}
#mdp-project-doors .pd-eyebrow{font-size:12px;letter-spacing:.15em;color:var(--gold);font-weight:700}
#mdp-project-doors .pd-section{padding:30px 0 0}
#mdp-project-doors .pd-panel,#mdp-project-doors .pd-card{border:1px solid var(--line);border-radius:20px;background:var(--panel);padding:22px;min-width:0}
#mdp-project-doors .pd-rows{display:grid;gap:12px;margin:18px 0}
#mdp-project-doors .pd-row{display:grid;grid-template-columns:1.1fr 1fr 1fr 1fr auto;align-items:end;gap:10px;padding:14px;border:1px solid #594736;border-radius:14px;background:#1f1814}
#mdp-project-doors label{display:block;color:var(--muted);font-size:12px;font-weight:650}
#mdp-project-doors label input:not([type=checkbox]),#mdp-project-doors label select{display:block;width:100%;margin-top:5px;height:44px;background:#1a1410;color:#fff4e3;border:1px solid #76593e;border-radius:10px;padding:0 11px;font:inherit;font-size:15px;min-width:0}
#mdp-project-doors label select option{background:#251c17;color:#fff4e3}
#mdp-project-doors label input:focus,#mdp-project-doors label select:focus,#mdp-project-doors button:focus-visible,#mdp-project-doors a:focus-visible{outline:2px solid #f5cb91;outline-offset:2px}
#mdp-project-doors .pd-btn,#mdp-project-doors .pd-link{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:10px 18px;font:700 14px/1.3 system-ui,sans-serif;background:linear-gradient(110deg,#f6d79a,#dba661);color:#21150c!important;border:1px solid #efcd92;border-radius:50px;text-decoration:none!important;cursor:pointer;text-align:center}
#mdp-project-doors .pd-btn.secondary,#mdp-project-doors .pd-link.secondary{background:transparent;color:#f0d7b2!important;border-color:#805f43}
#mdp-project-doors .pd-btn:disabled{opacity:.5;cursor:not-allowed}
#mdp-project-doors .pd-row .pd-remove{border-radius:10px;padding:0 13px;background:#33231c;color:#f0bc9d!important;border-color:#79513e;height:44px}
#mdp-project-doors .pd-actions{display:flex;flex-wrap:wrap;gap:9px;align-items:center}
#mdp-project-doors .pd-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px;margin-top:20px}
#mdp-project-doors .pd-card{display:flex;flex-direction:column;gap:10px}
#mdp-project-doors .pd-card label{margin:0}
#mdp-project-doors .pd-image{height:220px;border-radius:12px;background:linear-gradient(135deg,#d9c6a9,#f2e7d6);display:grid;place-items:center;overflow:hidden}
#mdp-project-doors .pd-image img{max-width:100%;max-height:100%;object-fit:contain;display:block;padding:9px}
#mdp-project-doors .pd-image small{color:#513b27}
#mdp-project-doors .pd-model{font-weight:700;min-height:44px;overflow-wrap:anywhere}
#mdp-project-doors .pd-total{font:600 clamp(24px,3vw,30px)/1.2 system-ui;color:var(--gold);overflow-wrap:anywhere}
#mdp-project-doors .pd-caption{font-size:12px;color:var(--muted)}
#mdp-project-doors .pd-summary{white-space:pre-wrap;overflow-wrap:anywhere;font-size:13px;color:#e3d6c6;background:#1c1613;padding:12px;border-radius:10px;margin:6px 0;max-height:270px;overflow:auto}
#mdp-project-doors .pd-card details summary{color:#f0d7b2;cursor:pointer;padding:5px 0;font-size:14px}
#mdp-project-doors .pd-best{border-color:#d4a875;box-shadow:0 0 26px #d4a87519}
#mdp-project-doors .pd-badge{align-self:flex-start;border-radius:20px;padding:4px 10px;background:#49341f;color:#ffdd9e;font-size:12px;font-weight:750}
#mdp-project-doors .pd-note{margin-top:12px;color:#d4b28c;font-size:13px}
#mdp-project-doors .pd-status{font-size:14px;color:#f6cb90;min-height:24px}
#mdp-project-doors .pd-faq{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
#mdp-project-doors .pd-faq p{margin-bottom:0}
#mdp-project-doors .pd-faq h3{font-size:17px}
@media(max-width:850px){#mdp-project-doors .pd-grid{grid-template-columns:1fr}#mdp-project-doors .pd-row{grid-template-columns:1fr 1fr}#mdp-project-doors .pd-remove{grid-column:span 2}#mdp-project-doors .pd-image{height:230px}#mdp-project-doors .pd-faq{grid-template-columns:1fr}}
@media(max-width:480px){#mdp-project-doors .pd-wrap{padding:0 15px}#mdp-project-doors .pd-hero{padding:104px 0 34px}#mdp-project-doors .pd-panel,#mdp-project-doors .pd-card{padding:15px}#mdp-project-doors .pd-row{padding:10px}#mdp-project-doors .pd-actions>*{flex:1 1 100%}}
#mdp-project-doors .pd-layout{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);align-items:start;gap:15px}
#mdp-project-doors #pd-budget{scroll-margin-top:94px;overflow-wrap:anywhere}
#mdp-project-doors #pd-budget label{min-width:0;font-size:13px}
#mdp-project-doors #pd-budget .pd-actions{margin-top:16px}
#mdp-project-doors .pd-extra{margin-top:16px;padding:14px;background:#1f1814;border:1px solid var(--line);border-radius:14px}
#mdp-project-doors .pd-extra h3{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:18px}
#mdp-project-doors .pd-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(204px,100%),1fr));gap:10px;margin-top:12px}
#mdp-project-doors #pd-budget fieldset{margin:18px 0 0;padding:10px 0 0;border:none;border-top:1px solid var(--line);min-inline-size:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(215px,100%),1fr));gap:4px;grid-column:1/-1}
#mdp-project-doors #pd-budget legend{padding:0 12px 0 0;font-weight:650;color:var(--gold);font-size:15px}
#mdp-project-doors #pd-budget .pd-check{display:flex;align-items:center;gap:9px;min-height:44px;background:#33271e;padding:8px 11px;border:1px solid transparent;border-radius:10px;cursor:pointer;color:#f2e7d6}
#mdp-project-doors #pd-budget .pd-check:has(:checked){background:#49341f;border-color:#cd9f67}
#mdp-project-doors #pd-budget .pd-check input{flex-shrink:0;margin:0;width:18px;height:18px;accent-color:var(--gold)}
#mdp-project-doors .pd-extra a{display:inline-block;padding:10px 0;color:#ffdd9e!important}
#mdp-project-doors .pd-details{margin-top:8px;font-size:14px;white-space:pre-line;color:#e3d6c6}
#mdp-project-doors #pd-estimate{position:sticky;top:96px}
#mdp-project-doors #pd-estimate .pd-btn{width:100%}
#mdp-project-doors #pd-breakdown{margin:12px 0}
#mdp-project-doors .pd-line{display:flex;justify-content:space-between;gap:10px;align-items:baseline;font-size:14px;padding:12px 0;border-bottom:1px solid var(--line)}
#mdp-project-doors .pd-line strong{flex-shrink:0;max-width:45%;text-align:right;color:#ffe0ac}
#mdp-project-doors .pd-line small{display:block;color:var(--muted);font-size:13px}
@media(max-width:850px){#mdp-project-doors .pd-layout{grid-template-columns:1fr}#mdp-project-doors #pd-estimate{position:static}#mdp-project-doors #pd-budget label input:not([type=checkbox]),#mdp-project-doors #pd-budget label select{font-size:16px}}
#mdp-project-doors .pd-review{border-bottom:1px solid var(--line);overflow-wrap:anywhere}
#mdp-project-doors .pd-review .pd-line{border:0;cursor:pointer;min-height:44px}
#mdp-project-doors .pd-review .pd-line:before{content:'›';font:22px/1 Georgia,serif;color:var(--gold)}
#mdp-project-doors .pd-review[open] .pd-line:before{transform:rotate(90deg)}
#mdp-project-doors .pd-review .pd-line span{flex:1}
#mdp-project-doors .pd-review .pd-line:focus-visible{outline:2px solid var(--gold);outline-offset:3px}
#mdp-project-doors .pd-spec{white-space:pre-line;font-size:13px;color:#ebdecd}
#mdp-project-doors #pd-estimate .pd-review .pd-btn{margin:10px 6px 12px 0;width:auto;padding-inline:14px}
#mdp-project-doors #pd-exports{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:12px 0}
#mdp-project-doors #pd-exports .pd-btn{padding:10px 6px}
#mdp-project-doors .pd-extra.is-away{border-style:dashed}
#mdp-project-doors .pd-extra.is-away>:is(.pd-fields,.pd-details,.pd-choose){display:none}
#mdp-project-doors .pd-extra .pd-actions .pd-btn{padding-inline:13px;width:auto;flex:1 0 auto}
#mdp-project-doors .pd-extra .pd-saved{color:var(--gold);font-size:14px;margin-top:8px;overflow-wrap:anywhere}
#mdp-project-doors .pd-review .pd-link{font-size:13px;padding:8px 11px;margin:6px 6px 8px 0}
#mdp-project-doors .pd-review .pd-line small{margin-top:3px}
#mdp-project-doors #pd-tools{scroll-margin-top:135px}
@media(min-width:851px) and (min-height:730px){
 #mdp-project-doors #pd-estimate{display:flex;flex-direction:column;max-height:calc(100vh - 154px);overflow:auto;scrollbar-color:#956a47 #251c17}
 #mdp-project-doors #pd-breakdown{overflow:auto;min-height:150px;scrollbar-color:#956a47 #251c17;padding:0 10px 0 3px}
 #mdp-project-doors #pd-estimate .pd-actions{margin-top:0}
 #mdp-project-doors #pd-estimate .pd-status:empty{display:none}
}
@media(min-width:851px) and (max-height:729px){#mdp-project-doors #pd-estimate{position:static}}
#mdp-project-doors .pd-extra .pd-caption{margin-top:5px}
#mdp-project-doors .pd-extra .pd-caption+.pd-btn{margin-top:8px}
#mdp-project-doors #pd-estimate{scroll-margin-top:135px;top:135px}
#mdp-project-doors #pd-budget input::placeholder{color:#b09d8a}
#mdp-project-doors #pd-budget [aria-invalid=true]{border-color:#ff996d}
#mdp-project-doors #pd-budget :is(input,select,button){scroll-margin-block:138px 80px}
#mdp-project-doors .pd-image{grid-template:100% / 100%;place-items:center}
#mdp-project-doors .pd-image img{width:100%;height:100%;min-height:0}
#mdp-project-doors #pd-compare{scroll-margin-top:114px}
@media(min-width:851px){
 #mdp-project-doors .pd-card .pd-badge{min-height:26px}
 #mdp-project-doors .pd-card .pd-badge[hidden]{display:block!important;visibility:hidden}
 #mdp-project-doors .pd-card .pd-caption{min-height:18px}
}
`;document.head.append(styles);
const el=(tag,cls='',txt='')=>{let e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e};
const rub=v=>Number.isFinite(v)?new Intl.NumberFormat('ru-RU',{maximumFractionDigits:2}).format(v)+' ₽':'По запросу';
const norm=v=>String(v||'').toLocaleLowerCase('ru').replace(/ё/g,'е');
const keyOf=(b,p)=>b.key==='albero'?p.key:p.id;
const titleOf=(b,p)=>b.key==='vfd'?p.fullName.replace(/\s*\|\s*/g,' · '):p.n;
const photoOf=(b,p)=>b.key==='vfd'?p.image:p.i;
const decodeVfd=col=>col.id[0].map((id,i)=>{
 const p={};for(const [key,[list,index]] of Object.entries(col))p[key]=list[index?index[i]:i];
 if(!/^https:\/\/vfd-dvery\.ru\/media\/zoo\/images\/[\w-]*onyx[\w-]*\.(?:jpg|png)$/i.test(p.image)){
  if(typeof p.image!=='string'||!p.image||/[\/\\:?#]/.test(p.image))throw Error('Фото ВФД');
  const file=p.image.length===10?id+'-1-'+p.image:p.image;
  p.image='https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@daf3631ad524f57cc5f857ad867eea006865edc2/images/'+file+'.webp';
 }
 p.name=p.fullName.split(/\s*\|\s*/).slice(0,2).join(' | ');
 p.images=[p.image];p.sizes=p.priceBySize.map(s=>s.size);return p
});
const getApi=b=>window[b.api];
function quote(b,p,doors){
 const api=getApi(b),m=api.info(p);
 if(b.key==='albero')return api.calculate(p,{box:0,casing:0,doors:doors.map(d=>({w:d.width*10,h:2000,wall:d.wall,sides:d.sides,custom:d.custom}))});
 if(b.key==='utdoors')return api.calculate(p,{casingWidth:m.defaultCasing,doors:doors.map(d=>({width:d.width,wall:d.wall,sides:d.sides,custom:d.custom}))});
 // Compare single swing leaves only. A factory kit already includes two-sided casing.
 const mode=m.hasKit&&doors.every(d=>d.sides===2)?'kit':'leaf';
 return api.calculate(p,{mode,box:m.defaultBox,casing:m.defaultCasing,doors:doors.map(d=>{
   const s=m.sizes.find(s=>s.w===d.width*10&&s.h===2000);
   return {sizeIndex:s?s.index:-1,opening:m.defaultOpening,wall:d.wall,sides:d.sides,custom:d.custom||!s}
 })});
}
function isApprox(b,p,q){return !!q.estimated||(b.key==='utdoors'&&!!getApi(b).info(p).estimated)}
let rows=[{name:'Спальня',width:80,wall:100,sides:2,custom:false},{name:'Ванная',width:60,wall:100,sides:2,custom:false},{name:'Кухня',width:80,wall:100,sides:2,custom:false}];
const stateKey='mdp-door-project-v1';let chosen={};
try{const s=JSON.parse(localStorage.getItem(stateKey)||'null');if(s&&Array.isArray(s.rows)&&s.rows.length>=1&&s.rows.length<=12){rows=s.rows.map((r,i)=>({name:String(r.name||('Комната '+(i+1))).slice(0,48),width:[60,70,80,90].includes(+r.width)?+r.width:80,wall:Math.min(600,Math.max(50,Math.round(Number(r.wall)||100))),sides:[0,1,2].includes(+r.sides)?+r.sides:2,custom:!!r.custom}));chosen=s.chosen||{}}}catch{}
const save=()=>{try{localStorage.setItem(stateKey,JSON.stringify({rows,chosen}))}catch{}};
const markup=el('template');markup.innerHTML=`
<section class="pd-hero"><div class="pd-wrap"><div class="pd-eyebrow">МАГАЗИН ДВЕРЕЙ И ПОЛА · КОЛОМНА / МОСКВА / ОБЛАСТЬ</div><h1>Межкомнатные двери на всю квартиру</h1><p>Один раз задайте размеры полотен и толщину стен — сравните комплекты ALBERO, UTDOORS и ВФД. Добавьте в проект входную дверь, пол, фурнитуру и услуги.</p><div class="pd-actions"><a class="pd-link" href="#pd-measure">Начать расчёт ↓</a><a class="pd-link secondary" href="#pd-budget">Собрать проект</a><a class="pd-link secondary" href="/mezhkomnatnye-dveri">Все межкомнатные двери</a></div></div></section>
<div class="pd-wrap">
<section class="pd-section" id="pd-measure"><div class="pd-panel"><div class="pd-eyebrow">01 · Ваши комнаты</div><h2>Сколько дверей нужно?</h2><p>Введите планируемую ширину <strong>полотна</strong> (не строительного проёма), толщину стены и число сторон с наличниками. Высота стандартного полотна — 200 см. Если размер нестандартный, отметьте это.</p><div class="pd-rows" id="pd-rows"></div><div class="pd-actions"><button type="button" class="pd-btn secondary" id="pd-add">+ Добавить комнату</button><button type="button" class="pd-btn secondary" id="pd-reset">Вернуть пример замеров</button><span id="pd-count" class="pd-caption"></span></div><div class="pd-note">Если размеры пока неизвестны, согласуйте замер с Александром по телефону 8 916 837-19-59.</div></div></section>
<section class="pd-section" id="pd-compare"><div class="pd-eyebrow">02 · Три альтернативы</div><h2>Сравните двери и комплекты</h2><p>Выберите одну модель каждой фабрики для всех указанных комнат. Коробка, наличник и доборы рассчитываются штатным калькулятором, по базовому подходящему погонажу. Это три альтернативы, а не один общий заказ.</p><div class="pd-grid" id="pd-brands"></div><div class="pd-note">Цены предварительные. Фурнитура, доставка и установка рассчитываются отдельно. Акция «Третья дверь в подарок» относится только к UTDOORS; скидка не применяется автоматически — условия подтвердит менеджер.</div><div class="pd-status" id="pd-status" role="status" aria-live="polite"></div></section>
<section id="pd-budget" class="pd-section">
 <div class="pd-eyebrow">03 · Проект квартиры</div>
 <h2>Что добавить к дверям?</h2>
 <p>Выберите один из трёх расчётов или соберите проект отдельно. Для каждого помещения можно добавить своё покрытие.</p>
 <div class="pd-layout">
  <div class="pd-panel">
   <label>Межкомнатные двери из сравнения<select id="pd-include"></select></label>
   <div id="pd-lines"></div>
   <div class="pd-actions" id="pd-tools"></div>
   <fieldset id="pd-services"><legend>Услуги по запросу</legend></fieldset>
   <div class="pd-note">Условия и стоимость зависят от города и объёма работ. Согласуйте их до оформления заказа.</div>
  </div>
  <aside class="pd-panel pd-best" id="pd-estimate" tabindex="-1" aria-label="Предварительный бюджет">
   <div class="pd-eyebrow">Предварительный бюджет</div>
   <div class="pd-caption" id="pd-hint" hidden>Откройте позицию, чтобы увидеть состав или изменить выбор.</div>
   <div id="pd-breakdown" tabindex="0" role="region" aria-label="Состав сметы"></div>
   <div class="pd-total" id="pd-amount" aria-live="polite">—</div>
   <div class="pd-note" id="pd-info"></div>
   <div id="pd-exports">
    <button class="pd-btn secondary" type="button" id="pd-pdf" disabled>Печать / PDF</button>
    <button class="pd-btn secondary" type="button" id="pd-txt" disabled>Скачать TXT</button>
   </div>
   <div class="pd-actions">
    <button class="pd-btn" type="button" id="pd-transfer" disabled>Весь проект в корзину</button>
    <button class="pd-btn secondary" type="button" id="pd-open">Открыть корзину</button>
   </div>
   <div class="pd-status" id="pd-result" role="status"></div>
   <div class="pd-caption" id="pd-storage"></div>
  </aside>
 </div>
</section>
<section class="pd-section"><div class="pd-panel"><div class="pd-eyebrow">04 · Следующий шаг</div><h2>Передайте расчёт менеджеру</h2><p>Можно отправить сравнение трёх вариантов, уточнить наличие и рассчитать установку. Замеры и выбранные модели сохраняются в этом браузере; данные не отправляются, пока вы сами не откроете чат и не отправите сообщение.</p><div class="pd-actions"><button type="button" id="pd-copy-all" class="pd-btn">Скопировать сравнение</button><a class="pd-link secondary" id="pd-telegram" target="_blank" rel="noopener noreferrer" href="https://t.me/Van_Aleksandr_Z">Обсудить в Telegram</a><a class="pd-link secondary" href="tel:+79168371959">Позвонить</a></div></div></section>
<section class="pd-section"><h2>Как подобрать двери на квартиру?</h2><div class="pd-faq"><div class="pd-panel"><h3>Что входит в стоимость комплекта?</h3><p>Полотно, коробка, наличники и доборы при необходимости. Окончательный состав зависит от модели и толщины стены. Ручки, петли, доставка и монтаж отдельно.</p></div><div class="pd-panel"><h3>Как измерить дверной проём?</h3><p>Измерьте ширину и высоту проёма в нескольких местах, толщину стены с учётом отделки. Перед заказом менеджер поможет определить нужный размер полотна.</p></div><div class="pd-panel"><h3>Можно ли сравнить разные цвета?</h3><p>Да. Выберите конкретную модель и цвет каждой фабрики в списке. Если нужны разные модели по комнатам, согласуйте проект с менеджером или используйте каталоги.</p></div><div class="pd-panel"><h3>Где доступна установка?</h3><p>Работаем онлайн с выездом на замер, доставкой и установкой в Коломне, Москве и Московской области. Подтвердите условия выезда и сроки при заказе.</p></div></div></section></div>`;
const first=ROOT.querySelector(':scope > .pd-hero');
if(first){
 markup.content.querySelector('.pd-hero').remove();
 ROOT.append(markup.content);
}else ROOT.replaceChildren(markup.content);
const $=s=>ROOT.querySelector(s), status=m=>$('#pd-status').textContent=m;
const cardData=new Map();
function makeLabel(label,control){let x=el('label','',label);x.append(control);return x}
function select(items,value){const s=el('select');items.forEach(([v,t])=>s.add(new Option(t,String(v))));s.value=String(value);return s}
function readInputs(){return rows.every(r=>Number.isInteger(r.wall)&&r.wall>=50&&r.wall<=600)}
function drawRows(){
 const wrap=$('#pd-rows');wrap.replaceChildren();
 rows.forEach((r,i)=>{
  const div=el('div','pd-row');
  const room=el('input');room.type='text';room.maxLength=48;room.value=r.name;room.oninput=()=>{r.name=room.value;save();updateQuotes()};
  const width=select([[60,'60 см'],[70,'70 см'],[80,'80 см'],[90,'90 см'],['custom','Нестандарт']],r.custom?'custom':r.width);width.onchange=()=>{r.custom=width.value==='custom';if(!r.custom)r.width=+width.value;save();updateQuotes()};
  const wall=el('input');wall.type='number';wall.min=50;wall.max=600;wall.step=1;wall.value=Number.isFinite(r.wall)?r.wall:'';wall.oninput=()=>{r.wall=wall.value===''?NaN:+wall.value;save();updateQuotes()};
  const sides=select([[0,'Без наличников'],[1,'1 сторона'],[2,'2 стороны']],r.sides);sides.onchange=()=>{r.sides=+sides.value;save();updateQuotes()};
  const remove=el('button','pd-btn pd-remove','Удалить');remove.type='button';remove.disabled=rows.length===1;remove.setAttribute('aria-label','Удалить комнату '+(i+1));remove.onclick=()=>{rows.splice(i,1);save();drawRows();updateQuotes()};
  div.append(makeLabel('Комната '+(i+1),room),makeLabel('Ширина полотна',width),makeLabel('Стена, мм',wall),makeLabel('Наличники',sides),remove);wrap.append(div);
 });
 $('#pd-count').textContent='Комнат: '+rows.length+' / 12';$('#pd-add').disabled=rows.length>=12;
}
function roomList(){return rows.map((r,i)=>'№'+(i+1)+' '+(r.name||'Комната')+' · '+(r.custom?'нестандартный размер':r.width+'×200 см')+' · стена '+(Number.isFinite(r.wall)?r.wall:'уточнить')+' мм · наличники '+r.sides+' стор.')}
function projectText(){
 const parts=['Расчёт межкомнатных дверей на квартиру',...roomList()];
 for(const b of cfg){const d=cardData.get(b.key);parts.push('\n'+b.title+': '+(d?.quote?d.quote.summary:'Расчёт не готов'));if(d?.approx)parts.push('Цена предварительная, согласовать с менеджером.')}
 parts.push('\nАкция UTDOORS: условия уточнить. Установка, доставка и фурнитура отдельно.');return parts.join('\n')
}
function refreshShare(){
 const txt=projectText();const a=$('#pd-telegram');a.href='https://t.me/Van_Aleksandr_Z?text='+encodeURIComponent(txt.length<=2500?txt:'Хочу сравнить двери на всю квартиру. Скопировал(а) полный расчёт с сайта '+location.href);
}
function getProduct(b,d){return d.products?.find(p=>keyOf(b,p)===d.selected)}
function updateQuotes(){
 const totals=[];
 for(const b of cfg){const d=cardData.get(b.key);if(!d?.products)continue;
  const p=getProduct(b,d);if(!p)continue;
  d.model.textContent=titleOf(b,p);
  const imgSrc=photoOf(b,p);if(d.image.dataset.source!==imgSrc){d.image.dataset.source=imgSrc;d.image.replaceChildren();let img=el('img');img.alt=titleOf(b,p);img.loading='lazy';img.referrerPolicy='no-referrer';img.onerror=()=>{d.image.replaceChildren(el('small','','Фото недоступно'))};img.src=imgSrc;d.image.append(img)}
  let q;try{q=readInputs()?quote(b,p,rows):null}catch{q=null}
  d.quote=q;d.approx=q&&isApprox(b,p,q);d.card.classList.remove('pd-best');d.badge.hidden=true;
  const ok=!!(q?.ok&&Number.isFinite(q.total)&&q.total>0);
  d.total.textContent=ok?rub(q.total):'По запросу';
  d.caption.textContent=ok?(d.approx?'Предварительная цена комплекта':'Дверей в расчёте: '+rows.length):(readInputs()?'Нужна консультация по комплектации':'Введите толщину стены от 50 до 600 мм');
  d.summary.textContent=q?.summary||'Проверьте параметры комнат.';d.cart.disabled=!ok||!q.cartItem;
  d.copy.disabled=!q;if(ok)totals.push([d,q.total]);
 }
 if(totals.length>1){let min=Math.min(...totals.map(x=>x[1]));for(const[d,v] of totals)if(v===min){d.card.classList.add('pd-best');d.badge.hidden=false;d.badge.textContent='Самый доступный вариант'}}
 refreshShare();renderBudget();
}
function loadScript(b){return new Promise((resolve,reject)=>{
 if(getApi(b)){resolve();return}
 const s=document.createElement('script');s.src=BASE+b.key+'/calculator.js';s.async=true;
 let t=setTimeout(()=>{s.remove();reject(Error('Таймаут калькулятора'))},12000);
 s.onload=()=>{clearTimeout(t);getApi(b)?resolve():reject(Error('Нет калькулятора'))};s.onerror=()=>{clearTimeout(t);s.remove();reject(Error('Калькулятор недоступен'))};document.head.append(s);
})}
async function loadData(b){
 const raw=await json(b.key);const data=b.key==='vfd'?decodeVfd(raw):raw;
 if(!Array.isArray(data)||data.length!==b.count||new Set(data.map(p=>keyOf(b,p))).size!==data.length)throw Error('Неполный каталог');
 return data
}
function populate(b,d,filter=''){
 const terms=norm(filter).split(/\s+/).filter(Boolean);
 const result=d.products.filter(p=>terms.every(t=>norm(titleOf(b,p)+' '+(p.c||p.series||'')).includes(t)));
 const selected=getProduct(b,d);d.select.replaceChildren();
 if(selected&&!result.includes(selected))d.select.add(new Option(titleOf(b,selected)+' · выбранная модель',keyOf(b,selected)));
 for(const p of result)d.select.add(new Option(titleOf(b,p),keyOf(b,p)));
 if(!d.select.options.length)d.select.add(new Option('Нет совпадений',''));
 d.select.value=d.selected||'';d.matches.textContent=result.length+' из '+d.products.length+' моделей';
}
async function loadBrand(b){
 const d=cardData.get(b.key);if(d.loading)return;d.loading=true;d.retry.hidden=true;d.caption.textContent='Загружаем каталог…';
 try{
  const [,products]=await Promise.all([calculator(b),loadData(b)]);d.products=products;
  const saved=chosen[b.key],fallback=products.find(p=>keyOf(b,p)===b.defaultId)||products.find(p=>getApi(b).info(p).price>0&&!getApi(b).info(p).hidden)||products[0];
  d.selected=products.some(p=>keyOf(b,p)===saved)?saved:keyOf(b,fallback);
  chosen[b.key]=d.selected;save();populate(b,d,d.search.value);d.search.disabled=d.select.disabled=false;updateQuotes();
 }catch{d.caption.textContent='Каталог временно недоступен. Остальные фабрики работают независимо.';d.retry.hidden=false;renderBudget()}
 finally{d.loading=false}
}
function makeCard(b){
 const c=el('article','pd-card'),head=el('h3','',b.title),badge=el('div','pd-badge');badge.hidden=true;
 const image=el('div','pd-image');image.append(el('small','','Загрузка фото…'));
 const search=el('input');search.type='search';search.placeholder='Название или цвет';search.disabled=true;
 const sel=el('select');sel.add(new Option('Загрузка моделей…',''));sel.disabled=true;
 const matches=el('div','pd-caption'),model=el('div','pd-model','Выберите модель'),total=el('div','pd-total','—'),caption=el('div','pd-caption','Загружаем каталог…');
 const summary=el('pre','pd-summary'),details=el('details');details.append(el('summary','','Состав и расчёт'),summary);
 const cart=el('button','pd-btn','В корзину этот вариант');cart.type='button';cart.disabled=true;
 const copy=el('button','pd-btn secondary','Скопировать расчёт');copy.type='button';copy.disabled=true;
 const retry=el('button','pd-btn secondary','Повторить загрузку');retry.type='button';retry.hidden=true;
 const link=el('a','pd-link secondary','Открыть каталог');link.href='/'+b.key;
 const d={card:c,image,search,select:sel,matches,model,total,caption,summary,cart,copy,retry,badge};cardData.set(b.key,d);
 search.oninput=()=>populate(b,d,search.value);sel.onchange=()=>{if(!sel.value)return;d.selected=sel.value;chosen[b.key]=d.selected;save();updateQuotes()};
 retry.onclick=()=>loadBrand(b);
 copy.onclick=()=>copyText(d.quote?.summary||'');
 cart.onclick=()=>{if(!d.quote?.cartItem||!window.MDPCart?.add){status('Корзина недоступна. Скопируйте расчёт.');return}
  try{if(window.MDPCart.add(d.quote.cartItem)===false)throw Error();status('Комплект '+b.title+' добавлен в корзину.');window.MDPCart.open?.()}catch{status('Не удалось добавить комплект. Скопируйте расчёт.')}
 };
 c.append(head,badge,makeLabel('Поиск модели',search),makeLabel('Модель и цвет',sel),matches,image,model,total,caption,details,cart,copy,retry,link);
 $('#pd-brands').append(c);loadBrand(b)
}
async function copyText(str){if(!str)return;try{await navigator.clipboard.writeText(str);status('Расчёт скопирован.')}catch{let t=el('textarea');t.value=str;t.readOnly=true;ROOT.append(t);t.select();try{if(!document.execCommand('copy'))throw Error();t.remove();status('Расчёт скопирован.')}catch{status('Скопируйте выделенный текст вручную.')}}}
$('#pd-copy-all').onclick=()=>copyText(projectText());
$('#pd-add').onclick=()=>{if(rows.length>=12)return;rows.push({name:'Комната '+(rows.length+1),width:80,wall:100,sides:2,custom:false});save();drawRows();updateQuotes()};
$('#pd-reset').onclick=()=>{rows=[{name:'Спальня',width:80,wall:100,sides:2,custom:false},{name:'Ванная',width:60,wall:100,sides:2,custom:false},{name:'Кухня',width:80,wall:100,sides:2,custom:false}];save();drawRows();updateQuotes()};
// Проект хранит только выбор. Цены и состав заново берутся из закреплённых каталогов.
const projectKey='mdp-apartment-picks-v1';
const entrances={'vhodnye-dveri':'Готовые двери','vh-utdoors':'UTDOORS',cmdoors:'COMMAND DOORS',vandraft:'VANDRAFT'};
// Только явно помеченные в 18fc1bf направляющие. При отказе словаря ограничение остаётся в смете.
const onlySET1=new Set(['60997','61001','61005','61009']);
const sections={entry:'Входная дверь',laminat:'Ламинат',linoleum:'Линолеум',furnitura:'Фурнитура'};
const services={measure:'Замер',delivery:'Доставка',carry:'Занос',doors:'Монтаж межкомнатных дверей',entry:'Монтаж входной двери',floor:'Укладка пола'};
const budgetMoney=value=>Number.isFinite(value)?value.toLocaleString('ru-RU',{minimumFractionDigits:Number.isInteger(value)?0:2,maximumFractionDigits:2})+' ₽':'По запросу';
const origins='https://magazin-dveri-i-pola.ru/';
const memo=new Map(),editors=new Map();
const plan={brand:'',parts:[],services:[],token:Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,9)};
const budget=$('#pd-include'),submit=$('#pd-transfer'),result=$('#pd-result');
function once(key,request){
 if(!memo.has(key))memo.set(key,request().catch(e=>{memo.delete(key);throw e}));
 return memo.get(key);
}
async function retry(request){
 for(let attempt=0;;attempt++){
  try{return await request()}catch(e){
   if(attempt>=1||e.permanent)throw e;
   await new Promise(resolve=>setTimeout(resolve,Math.max(650,e.wait||0)));
  }
 }
}
function json(key,file='products'){
 const path=key+'/'+file+'.json';
 return once(path,()=>retry(async()=>{
  const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),12000);
  try{
   const r=await fetch(BASE+path,{credentials:'omit',signal:abort.signal});
   if(!r.ok){
    const header=r.headers.get('Retry-After');
    const wait=header ? (/^\d+$/.test(header)?Number(header)*1000:Date.parse(header)-Date.now()):0;
    throw Object.assign(Error('Каталог'),{wait,permanent:wait>3000||(r.status<500&&![408,429].includes(r.status))});
   }
   return await r.json();
  }finally{clearTimeout(timer)}
 }));
}
function calculator(b){return once(b.key+'/calculator',()=>retry(()=>loadScript(b)))}
// Все четыре исходных конструктора используют одно имя window.MDPEntryFactory.
// Загружаем каждый в отдельном временном контексте, без переопределения соседних фабрик.
function factory(key){
 return once(key+'/factory',()=>retry(()=>new Promise((resolve,reject)=>{
  const frame=el('iframe');frame.hidden=true;frame.title='Расчёт '+entrances[key];ROOT.append(frame);
  const doc=frame.contentDocument,s=doc.createElement('script');
  function finish(ok){
   clearTimeout(timer);s.onload=s.onerror=null;
   const api=ok&&frame.contentWindow?.MDPEntryFactory;frame.remove();
   if(typeof api==='function')resolve(api);else reject(Error('Конструктор'));
  }
  const timer=setTimeout(()=>finish(false),12000);
  s.onload=()=>finish(true);s.onerror=()=>finish(false);s.src=BASE+key+'/factory.js';
  doc.head.append(s);
 })));
}
function source(key){
 return once('catalog/'+key,async()=>{
  if(key==='furnitura'){
   const [meta,last,specs]=await Promise.all([json(key,'products-0'),json(key,'products-1'),json(key,'specs').catch(()=>null)]);
   const products=meta.rows.concat(last.rows).map(row=>{
    const p=Object.fromEntries(meta.columns.map((k,i)=>[k,row[i]]));
    // Как в furnitura/catalog.js, до сверки спорной ширины петли.
    if(p.id==='45463')p.name=p.name.replace(' 102х76х3','');
    // Только монтажные ограничения. Не переносим спорные размеры петель, гарантии или нагрузку.
    const allowed=['Совместимость','Тип дверей','Толщина двери','Тип крепления ручки','Размер сечения квадрата ручки'];
    const known=(specs?.rows?.[p.id]||[]).map(i=>specs.dictionary?.[i]).filter(pair=>pair&&allowed.includes(pair[0]));
    p.fit=Object.fromEntries(known);
    if(onlySET1.has(p.id)&&!p.fit['Совместимость'])p.fit['Совместимость']='Только SET1';
    return p;
   });
   if(products.length!==meta.order.all.length||new Set(products.map(p=>p.id)).size!==products.length)throw Error('Фурнитура');
   return {products,categories:meta.categories};
  }
  if(Object.hasOwn(entrances,key)){
   const [data,create]=await Promise.all([json(key),factory(key)]);
   return create(data);
  }
  const api=key==='laminat'?'MDPLaminateCalc':'MDPLinoleumCalc';
  const [data]=await Promise.all([json(key),calculator({key,api})]);
  return {...data,api:window[api]};
 });
}
function storePlan(){
 try{
  // В fbf6915 нет поддержки паузы. Даже при откате там появятся только активные позиции.
  const parts=[],paused=[];
  plan.parts.forEach((r,i)=>r.excluded===true?paused.push({i,r}):parts.push(r));
  localStorage.setItem(projectKey,JSON.stringify({...plan,parts,paused}));
 }
 catch{$('#pd-storage').textContent='Не удалось сохранить выбор в браузере. Оставьте страницу открытой.'}
}
function check(title,checked,change){
 const label=el('label','pd-check'),c=el('input');c.type='checkbox';c.checked=checked;
 c.onchange=()=>change(c.checked);label.append(c,el('span','',title));return label;
}
function action(text,fn){
 const b=el('button','pd-btn secondary',text);b.type='button';b.onclick=fn;return b;
}
function names(p){return [p.name,p.color].filter(Boolean).join(' · ')}
function display(kind,p){
 if(kind==='laminat')return [p.id,p.name,p.collection||p.collections?.join(' / '),p.class+' кл.',p.thickness+' мм'].filter(Boolean).join(' · ');
 if(kind==='furnitura')return p.id+' · '+p.name;
 return [p.series,names(p)].filter(Boolean).join(' · ');
}
function attachPart(r){
 const {kind}=r,entry=kind==='entry',hardware=kind==='furnitura';
 const box=el('article','pd-extra'),heading=el('h3','',sections[kind]),top=el('div','pd-fields');
 const choose=el('div','pd-choose'),fields=el('div','pd-fields'),details=el('div','pd-details');
 const state={lines:[],error:'Выберите товар.',focus:()=>box.querySelector('[data-field=product]')||room};editors.set(r,state);
 box.dataset.kind=kind;
 const remove=action('Убрать',()=>{
  plan.parts.splice(plan.parts.indexOf(r),1);editors.delete(r);box.remove();
  storePlan();renderBudget();$('#pd-tools [data-kind="'+kind+'"]').focus();
 });
 remove.setAttribute('aria-label','Убрать · '+sections[kind]);heading.append(remove);
 const tools=el('div','pd-actions'),away=el('div','pd-saved');
 const pause=action('',()=>{r.excluded=!r.excluded;storePlan();showPart();renderBudget()});
 const duplicate=action('Копировать',()=>{
  const next=JSON.parse(JSON.stringify(r));next.excluded=false;
  plan.parts.push(next);storePlan();goTo(attachPart(next));
 });
 duplicate.title='Скопировать комплект для другой комнаты';
 tools.append(pause,duplicate,action('К смете ↓',()=>goTo($('#pd-estimate'))));
 box.append(heading,away,top,choose,fields,details,tools);$('#pd-lines').append(box);
 function showPart(){
  const off=r.excluded===true;
  box.classList.toggle('is-away',off);away.hidden=!off;
  away.textContent=off?['Отложено',r.room,state.lines[0]?.title||state.error].filter(Boolean).join(' · '):'';
  pause.textContent=off?'Вернуть в смету':'Отложить';
  duplicate.hidden=off||!state.lines.length;
 }
 const room=el('input');room.value=r.room||'';room.maxLength=48;room.placeholder='Например, кухня';
 room.oninput=()=>{r.room=room.value;storePlan();renderBudget()};
 if(entry){
  const origin=select([['','Выберите каталог'],...Object.entries(entrances)],r.key);
  origin.dataset.field='source';
  origin.onchange=()=>{r.key=origin.value;r.id='';r.values={};r.section='';storePlan();load()};
  top.append(makeLabel('Каталог входных дверей',origin));
 }
 top.append(makeLabel('Помещение, если нужно',room));
 let model,db,revision=0;
 function set(lines=[],error='',text='',url='',extra=''){
  Object.assign(state,{lines,error,extra});showPart();details.textContent=error||text;
  if(url){
   const a=el('a','','Открыть товар →');a.href=url;a.target='_blank';a.rel='noopener noreferrer';
   details.append(el('br'),a);
  }
  renderBudget();
 }
 async function load(){
  const rev=++revision;choose.replaceChildren();fields.replaceChildren();
  if(!r.key)return set([],'Выберите каталог входных дверей.');
  set([],'Загрузка каталога…');
  try{
   const data=await source(r.key);if(rev!==revision||!box.isConnected)return;
   db=data;showPicker();
  }catch{
   if(rev!==revision||!box.isConnected)return;
   fields.replaceChildren();choose.replaceChildren(action('Повторить загрузку',load));
   set([],'Этот каталог временно недоступен. Повторите загрузку или уберите позицию.');
  }
 }
 function showPicker(){
  const group=el('div','pd-fields'),filter=el('input'),pick=el('select'),count=el('div','pd-caption');
  filter.type='search';filter.placeholder=hardware?'Артикул или название':'Название или артикул';
  pick.dataset.field='product';
  const id=p=>String(entry||hardware?p.id:p.key);
  let list=db.products;
  if(entry){
   list=db.products.flatMap(p=>p.categories.map(section=>({...p,section})));
  }
  const key=p=>entry?p.section+':'+id(p):id(p);
  const category=p=>entry?db.categories.find(x=>x.id===p.section)?.name:'';
  const title=p=>[category(p),display(kind,p)].filter(Boolean).join(' · ');
  model=list.find(p=>id(p)===r.id&&(!entry||p.section===r.section));
  let limit=120;
  const more=action('Показать ещё варианты',()=>{limit+=120;populatePicker();pick.focus()});
  count.setAttribute('role','status');
  const options=list.map(p=>({p,title:title(p),hay:norm(title(p)+' '+(p.brand||''))}));
  function populatePicker(){
   const terms=norm(filter.value).split(/\s+/).filter(Boolean);
   const found=options.filter(x=>terms.every(t=>x.hay.includes(t))),sample=found.slice(0,limit);
   if(model&&!sample.some(x=>x.p===model))sample.unshift(options.find(x=>x.p===model));
   pick.replaceChildren(new Option('Выберите товар',''));
   for(const opt of sample)pick.add(new Option(opt.title,key(opt.p)));
   pick.value=model?key(model):'';
   more.hidden=found.length<=limit;
   count.textContent='Найдено '+found.length+(more.hidden?'':' · Первые '+limit+' в списке. Уточните поиск или покажите ещё.')+(model&&!found.some(opt=>opt.p===model)?' Выбранный товар сохранён.':'');
  }
  filter.oninput=()=>{limit=120;populatePicker()};
  pick.onchange=()=>{
   model=list.find(p=>key(p)===pick.value);
   r.id=model?id(model):'';r.section=model?.section||'';
   if(kind==='laminat'){
    r.values.underlay=r.values.underlay||'';
    if(model&&!r.values.fixedReserve)r.values.reserve=db.api.partner(model,db.products)?'0.07':'0.05';
   }
   if(kind==='linoleum'&&!model?.widths.some(x=>String(x)===r.values.roll))r.values.roll='auto';
   // Конструктор сам проверяет допустимые панели, ручку, опции и молдинг новой модели.
   if(entry&&!model)r.values={};
   populatePicker();draw('product');
  };
  group.append(makeLabel('Поиск',filter),makeLabel('Товар и вариант',pick));
  choose.replaceChildren(group,count,more);populatePicker();draw();
 }
 function draw(changed=''){
  const previous=fields.contains(document.activeElement)?document.activeElement.dataset:null;
  fields.replaceChildren();
  if(!model){storePlan();return set([],r.id?'Товар не найден. Проверьте выбор.':'Выберите товар из списка.')}
  const v=r.values;
  function field(key,title,options,initial,inputMode='decimal'){
   if(v[key]==null)v[key]=initial;
   const input=options?select(options,v[key]):el('input');input.dataset.field=key;
   const recalc=()=>{v[key]=input.value;if(key==='reserve')v.fixedReserve=true;storePlan();calculate()};
   if(options)input.onchange=recalc;
   else{input.inputMode=inputMode;input.value=v[key];input.maxLength=14;input.oninput=recalc}
   fields.append(makeLabel(title,input));return input;
  }
  if(!hardware&&!entry){
   if(kind==='laminat'){
    field('area','Чистая площадь, м²',null,'');
    field('reserve','Запас на подрезку',[['0','Без запаса'],['0.05','5% · прямая'],['0.07','7% · диагональ, ёлочка'],['0.1','10%']],'0.05');
    field('underlay','Подложка',[['','Без подложки'],...db.underlays.map(u=>[u.id,u.name+' · '+rub(u.price)])],'');
   }else{
    field('width','Ширина комнаты, м',null,'');field('length','Длина комнаты, м',null,'');
    field('stock','Запас с каждой стороны, м',null,'0,10');
    field('roll','Ширина рулона',[['auto','Экономичный вариант'],...model.widths.map(x=>[x,x+' м'])],'auto');
   }
  }else field('qty','Количество, шт.',null,'1','numeric');
  let config;
  if(entry){
   try{config=db.build(model.id,r.section,v,changed)}
   catch{return set([],'Проверьте выбранную комплектацию.')}
   const price=c=>names(c)+(c.price>0?' · '+(c.from?'от ':'')+rub(c.price):c.price===null?' · по запросу':'');
   for(const f of config.fields){
    v[f.key]=f.value;
    if(f.type==='checks'){
     const extras=el('fieldset');extras.append(el('legend','',f.label));
     for(const c of f.choices){
      const label=check(price(c),f.value.includes(c.id),active=>{
       v[f.key]=active?[...f.value,c.id]:f.value.filter(x=>x!==c.id);draw(f.key);
      });
      label.firstChild.dataset.choice=c.id;extras.append(label);
     }
     fields.append(extras);
    }else{
     const options=f.choices.map(c=>[c.id,price(c)]);
     if(!f.value)options.unshift(['','Выберите вариант']);
     const select=field(f.key,f.label,options,f.value);
     select.disabled=f.type==='fixed';
     select.onchange=()=>{v[f.key]=select.value;draw(f.key)};
    }
   }
  }
  storePlan();calculate();
  if(previous){
   const next=Array.from(fields.querySelectorAll('input,select')).find(a=>previous.field?a.dataset.field===previous.field:a.dataset.choice===previous.choice);
   if(next&&!next.disabled)next.focus({preventScroll:true});
  }
  function calculate(){
   const url=new URL(r.key,origins),p=model;
   if(!entry&&!hardware){
    const q=db.api.calculate(p,v,db.products,db.underlays);
    for(const input of fields.querySelectorAll('[data-field]'))input.setAttribute('aria-invalid',String(q.field===input.dataset.field));
    if(!q.ok)return set([],q.error);
    url.searchParams.set('floor',p.key);
    const lines=q.lines.map(x=>{
     const prod=db.products.find(item=>x.id===item.key||x.id==='egger:'+item.key);
     return prod?{...x,productUrl:origins+r.key+'?floor='+encodeURIComponent(prod.key)}:x;
    });
    const details=[q.summary,q.warning&&!q.summary.includes(q.warning)?q.warning:'',q.underlay?.compatibility].filter(Boolean).join('\n');
    const extra=[q.warning,q.underlay?.compatibility,
     q.coverage?'Покрытие '+q.coverage.toLocaleString('ru-RU',{maximumFractionDigits:6})+' м² · остаток '+q.leftover.toLocaleString('ru-RU',{maximumFractionDigits:6})+' м²':'',
     kind==='linoleum'?'Подбор ширины — '+(v.roll==='auto'?'экономичный':'вручную'):''
    ].filter(Boolean).join('\n');
    return set(lines,'',details,url.href,extra);
   }
   if(!/^\d+$/.test(v.qty)||!(+v.qty>=1&&+v.qty<=1e8))return set([],'Введите целое количество от 1 до 100 000 000.');
   url.searchParams.set('item',p.id);
   const line={sku:p.id,quantity:+v.qty,unit:'шт.',quantityStep:1};
   if(hardware){
    const options={'Артикул':p.id,'Производитель':p.brand,'Раздел':db.categories[p.categories[0]],'Цвет':p.color};
    const note='Уточнить у менеджера по выбранной двери и креплениям';
    Object.assign(options,p.fit,{'Проверка комплекта':note});
    const limits=Object.entries(p.fit).map(([k,v])=>k+' — '+v).join(' · ');
    const image=p.photos[0]?'https://tlock.ru/photo_bank/'+p.id+'_'+p.photos[0]+'.jpg':'';
    return set([{...line,id:'furn:'+p.id,title:p.name,price:0,pricePending:true,category:'Фурнитура',options,image,productUrl:url.href}],'',[display(kind,p),limits,'Цена по запросу. '+note+'.'].filter(Boolean).join('\n'),url.href);
   }
   if(config.error)return set([],config.error);
   url.searchParams.set('section',r.section);
   for(const f of config.fields)if(f.type!=='fixed')for(const val of [].concat(f.value))if(val)url.searchParams.append(f.key,val);
   const {price,pending,options,image,image2,from,note}=config;
   if(!pending&&!(price>0))return set([],'Уточните стоимость комплектации.');
   const title=(r.key==='vhodnye-dveri'?'':entrances[r.key]+' · ')+names(p);
   const item={...line,id:'entry-'+r.key+'-'+url.search,sku:r.key==='cmdoors'?'COMMAND-'+p.id:'',title,price:price??0,pricePending:!!pending,
    category:'Входные двери',options,image,image2,size:options['Размер']||'',productUrl:url.href};
   const amount=pending?'По запросу'+(price>0?' · известная часть за шт. '+budgetMoney(price):''):(from?'от ':'')+rub(price)+' за шт.';
   set([item],'',[title,config.inside?'Внутри · '+config.inside:'',amount,note].filter(Boolean).join('\n'),url.href);
  }
 }
 load();return top.querySelector('select,input');
}
function compose(){
 const lines=[],owners=[],api=window.MDPCart;
 if(!api?.previewMany||!api?.addMany)throw Error('Для переноса проекта нужна общая корзина. Проверьте подключение и повторите.');
 if(plan.brand){
  const d=cardData.get(plan.brand),q=d?.quote;
  if(!q?.ok||!q.cartItem||!(q.total>0))throw Error('Проверьте выбранный расчёт межкомнатных дверей в разделе 02. Можно собрать проект без них.');
  const roomNames=rows.map((r,i)=>(i+1)+'. '+(r.name||'Комната')).join(' · ');
  const query={utdoors:'utdoor',vfd:'vfdoor',albero:'aldoor'}[plan.brand];
  const productUrl=origins+plan.brand+'?'+query+'='+encodeURIComponent(d.selected);
  owners.push({focus:()=>d.select,rooms:true,extra:[...roomList(),q.summary].join('\n')});
  lines.push({...q.cartItem,productUrl,options:{...q.cartItem.options,'Помещения':roomNames,...(d.approx?{'Расчёт':'Предварительная цена'}:{})}});
 }
 for(const r of plan.parts){
  if(r.excluded===true)continue;
  const part=editors.get(r);
  if(!part?.lines.length)throw Error(sections[r.kind]+' · '+(part?.error||'Ожидаем данные…'));
  for(const x of part.lines){
   owners.push({focus:part.focus,extra:x===part.lines[0]?part.extra:''});
   const room=String(r.room||'').trim();
   lines.push(room?{...x,options:{...x.options,'Помещение':room}}:{...x});
  }
 }
 if(!lines.length)throw Error('Выберите комплект или добавьте товар в проект.');
 for(const key of plan.services){
  if(key==='entry'&&lines.some(x=>/монтаж входной двери/i.test(x.options?.['Дополнительные опции']||'')))throw Error('Монтаж входной двери уже включён в комплектацию. Снимите его в блоке услуг или в конструкторе.');
  owners.push({focus:()=>$('#pd-services [data-service="'+key+'"]')});
  lines.push({id:'service-'+key,title:services[key],category:'Услуги',quantity:1,unit:'усл.',pricePending:true,options:{'Условия':'Согласовать объём и стоимость по проекту'}});
 }
 // Две позиции в проекте могут относиться к разным дверям. Уточняем только явные ограничения.
 const otherSets=lines.filter(x=>x.category==='Фурнитура'&&/Comfort-PRO\.SET[2-5]\./i.test(x.title));
 for(const track of lines){
  if(track.category!=='Фурнитура'||track.options['Совместимость']!=='Только SET1')continue;
  const pair=otherSets.filter(x=>!x.options['Помещение']||!track.options['Помещение']||
    norm(x.options['Помещение'])===norm(track.options['Помещение']));
  if(pair.length){
   const msg='Направляющая '+track.sku+' подходит только к SET1. Не объединяйте с '+pair.map(x=>x.sku).join(', ')+'. Уточните комплектацию.';
   track.options={...track.options,'Важно':msg};
  }
 }
 // Защита от слияния двух отдельных отрезов, комплектов и одинаковых артикулов для разных комнат.
 const batch=lines.map((x,i)=>({...x,id:'project-'+plan.token+'-'+(i+1),projectId:plan.token,catalogId:x.id}));
 return {batch,quote:api.previewMany(batch),owners};
}
// Карточка сметы, TXT и печать используют одну и ту же проверенную корзиной выборку.
// Не переносим в неё отложенные товары, другие фабрики из сравнения или прежнюю корзину.
function goTo(node){
 if(!node)return;
 node.focus({preventScroll:true});node.scrollIntoView({block:'start'});
}
function overview(){
 const {batch,quote:q,owners}=compose();
 const from=batch.some(x=>/стоимость от /i.test(x.options?.['Расчёт']||''));
 const total=q.knownCents?(from?'от ':'')+budgetMoney(q.knownCents/100):'По запросу';
 const count=plan.parts.filter(r=>r.excluded).length;
 const alert=[...new Set(batch.filter(x=>x.category==='Фурнитура').map(x=>x.options?.['Важно']).filter(Boolean))].join(' ');
 const note=(alert?alert+' ':'')+(q.pendingCount?'По запросу '+q.pendingCount+' поз. Их стоимость не входит в сумму. ':'')+
   (count?'Отложено и исключено из сметы: '+count+'. ':'')+'Итог, наличие и сроки подтвердит менеджер.';
 const items=q.items.map((x,i)=>{
  const raw=batch[i],o=raw.options||{},owner=owners[i];
  const qty=x.quantity.toLocaleString('ru-RU',{maximumFractionDigits:6})+' '+x.unit;
  const amount=(/стоимость от /i.test(o['Расчёт']||'')?'от ':'')+budgetMoney(x.lineTotal);
  const repeated=owner.rooms?['Проём','Проёмы','Помещения','Погонаж','Состав']:['Помещение'];
  const fields=Object.entries(o).filter(([k,v])=>v!=null&&v!==''&&!repeated.includes(k)).map(([k,v])=>k+' — '+v);
  const body=[
   x.sku&&!o['Артикул']?'Код позиции — '+x.sku:'',
   x.dimensions&&!owner.rooms&&!o['Размер']?'Размер — '+x.dimensions:'',
   // Стоимость пачки может содержать доли копейки. Не умножаем отображаемую округлённую цену.
   x.pricePending?'Цена по запросу':x.quantity!==1&&!raw.pricePerM2?qty+' × '+budgetMoney(x.price):'',
   ...fields,owner.extra
  ].filter(Boolean).join('\n');
  return {title:x.title,subtitle:[o['Помещение'],qty].filter(Boolean).join(' · '),amount,body,owner,url:raw.productUrl};
 });
 return {items,total,note};
}
function showReview(list,row){
 const details=el('details','pd-review'),summary=el('summary','pd-line');
 const name=el('span','',row.title);
 name.append(el('small','',row.subtitle));
 summary.append(name,el('strong','',row.amount));
 const edit=action('Изменить',()=>goTo(row.owner.focus()));
 edit.setAttribute('aria-label','Изменить · '+row.title);
 details.append(summary,el('div','pd-spec',row.body),edit);
 if(row.url){
  const link=el('a','pd-link secondary','Открыть товар ↗');
  link.href=row.url;link.target='_blank';link.rel='noopener noreferrer';
  details.append(link);
 }
 if(row.owner.rooms)details.append(action('Замеры',()=>goTo($('#pd-rows input'))));
 list.append(details);
}
function exportPlan(pdf){
 try{
  const {items,total,note}=overview();
  const heading='Проект квартиры · '+new Date().toLocaleDateString('ru-RU');
  const label='Предварительная сумма · '+total;
  const shop='Магазин дверей и пола · +7 916 837-19-59';
  const lines=items.map((r,i)=>({name:(i+1)+'. '+r.title,details:[r.subtitle+' · '+r.amount,r.body,r.url].filter(Boolean).join('\n')}));
  if(!pdf){
   const text=[heading,shop,label,note,...lines.map(x=>x.name+'\n'+x.details)].join('\n\n');
   const a=el('a');a.download='Проект квартиры.txt';
   a.href=URL.createObjectURL(new Blob(['\uFEFF',text],{type:'text/plain;charset=utf-8'}));
   document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);return;
  }
  const win=window.open('','_blank');
  if(!win)throw Error('Разрешите всплывающее окно для печати или сохраните TXT.');
  win.opener=null;
  const doc=win.document;doc.documentElement.lang='ru';doc.title='Проект квартиры';
  const meta=el('meta');meta.name='viewport';meta.content='width=device-width, initial-scale=1';
  const css=el('style');css.textContent=`
   body{font:15px/1.5 system-ui,sans-serif;max-width:760px;margin:32px auto;padding:0 16px;color:#271d13;overflow-wrap:anywhere}
   button{padding:14px 20px;border:0;border-radius:28px;background:#302319;color:#fce0ac;cursor:pointer;font:inherit}
   h1{font:30px Georgia,serif}h2{font-size:17px;border-top:1px solid #bc9456;padding-top:12px;break-after:avoid}
   p{white-space:pre-wrap}strong{font-size:20px}@page{size:A4;margin:16mm}
   @media print{body{margin:0;padding:0;font:10pt/1.42 Arial,sans-serif}button{display:none}h2{font-size:12pt}}
  `;doc.head.append(meta,css);
  const print=el('button','','Печать / Сохранить в PDF');print.onclick=()=>win.print();
  doc.body.append(print,el('h1','',heading),el('p','',shop),el('strong','',label),el('p','',note));
  for(const item of lines)doc.body.append(el('h2','',item.name),el('p','',item.details));
 }catch(e){result.textContent=e.message||'Не удалось открыть документ. Сохраните TXT.'}
}
function transferred(){return window.MDPCart?.getItems?.().some(x=>x.projectId===plan.token)}
function renderBudget(){
 const sum=$('#pd-amount'),list=$('#pd-breakdown'),info=$('#pd-info');
 const pdf=$('#pd-pdf'),txt=$('#pd-txt'),hint=$('#pd-hint');
 pdf.disabled=txt.disabled=hint.hidden=submit.disabled=true;
 list.replaceChildren();sum.textContent='—';result.textContent='';
 try{
  const {items,total,note}=overview();
  hint.textContent='Позиций в смете — '+items.length+'. Откройте нужную строку для просмотра или изменения.';
  for(const row of items)showReview(list,row);
  sum.textContent=total;
  info.textContent=note+' В корзине сохранятся и ранее добавленные товары.';
  pdf.disabled=txt.disabled=hint.hidden=false;
  if(transferred())result.textContent='Проект уже в корзине. Для повторного переноса сначала уберите его прежние позиции из корзины.';
  else submit.disabled=false;
 }catch(e){info.textContent=e.message}
}
function transfer(){
 if(submit.disabled)return;
 submit.disabled=true;
 try{
  const {batch}=compose(),api=window.MDPCart;
  if(transferred())return renderBudget();
  const existing=api.getItems();
  if(existing.some(x=>batch.some(y=>x.sku&&y.sku===x.sku&&x.category==='Фурнитура'&&!x.pricePending)))throw Error('Для этой фурнитуры уже согласована цена. Уберите её из проекта и измените количество в корзине.');
  if(existing.some(x=>batch.some(y=>y.catalogId===x.id&&x.category==='Межкомнатные двери')))throw Error('Этот комплект дверей уже в корзине. Выберите проект без межкомнатных дверей или удалите комплект из корзины.');
  api.addMany(batch);
 }catch(e){result.textContent=e.message||'Проверьте корзину.';submit.disabled=false;return}
 renderBudget();window.MDPCart.open?.();
}
function initBudget(){
 try{
  const saved=JSON.parse(localStorage.getItem(projectKey));
  if(Array.isArray(saved?.parts)&&Array.isArray(saved.paused)){
   for(const parked of saved.paused){
    if(parked?.r?.excluded===true&&Number.isInteger(parked.i)&&parked.i>=0&&parked.i<=saved.parts.length)saved.parts.splice(parked.i,0,parked.r);
   }
  }
  if(saved&&/^[a-z0-9]+-[a-z0-9]+$/.test(saved.token)&&Array.isArray(saved.parts)&&Array.isArray(saved.services)
   &&saved.parts.every(r=>r&&Object.hasOwn(sections,r.kind)&&(r.kind==='entry'?(!r.key||Object.hasOwn(entrances,r.key)):r.kind===r.key)&&r.values&&typeof r.values==='object')){
   plan.token=saved.token;plan.parts=saved.parts;
   plan.services=Object.keys(services).filter(k=>saved.services.includes(k));
   plan.brand=cfg.some(b=>b.key===saved.brand)?saved.brand:'';
  }
 }catch{}
 budget.add(new Option('Без межкомнатных дверей',''));
 for(const b of cfg)budget.add(new Option(b.title,b.key));
 budget.value=plan.brand;
 budget.onchange=()=>{plan.brand=budget.value;storePlan();renderBudget()};
 for(const [kind,title] of Object.entries(sections)){
  const add=action('+ '+title,()=>{
   const r={kind,key:kind==='entry'?'':kind,values:{}};
   plan.parts.push(r);storePlan();attachPart(r).focus();
  });
  add.dataset.kind=kind;$('#pd-tools').append(add);
 }
 for(const [key,title] of Object.entries(services)){
  const label=check(title,plan.services.includes(key),active=>{
   plan.services=active?[...plan.services,key]:plan.services.filter(k=>k!==key);storePlan();renderBudget();
  });
  label.firstChild.dataset.service=key;$('#pd-services').append(label);
 }
 $('#pd-pdf').onclick=()=>exportPlan(true);
 $('#pd-txt').onclick=()=>exportPlan(false);
 submit.onclick=transfer;
 $('#pd-open').onclick=()=>{if(window.MDPCart?.open)window.MDPCart.open();else renderBudget()};
 for(const r of plan.parts)attachPart(r);
 renderBudget();
 document.addEventListener('mdp:cart:ready',renderBudget);
 document.addEventListener('mdp:cart:updated',renderBudget);
 window.addEventListener('storage',e=>{if(e.key==='mdp_cart_v1')renderBudget()});
 window.addEventListener('load',renderBudget,{once:true});
}

drawRows();cfg.forEach(makeCard);refreshShare();initBudget();ROOT.dataset.mounted='1';
})();