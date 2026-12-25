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
ROOT.innerHTML=`
<section class="pd-hero"><div class="pd-wrap"><div class="pd-eyebrow">МАГАЗИН ДВЕРЕЙ И ПОЛА · КОЛОМНА / МОСКВА / ОБЛАСТЬ</div><h1>Межкомнатные двери на всю квартиру</h1><p>Один раз задайте размеры полотен и толщину стен — сравните комплекты ALBERO, UTDOORS и ВФД. Используем цены и калькуляторы действующих каталогов.</p><div class="pd-actions"><a class="pd-link" href="#pd-measure">Начать расчёт ↓</a><a class="pd-link secondary" href="/mezhkomnatnye-dveri">Все межкомнатные двери</a></div></div></section>
<div class="pd-wrap">
<section class="pd-section" id="pd-measure"><div class="pd-panel"><div class="pd-eyebrow">01 · Ваши комнаты</div><h2>Сколько дверей нужно?</h2><p>Введите планируемую ширину <strong>полотна</strong> (не строительного проёма), толщину стены и число сторон с наличниками. Высота стандартного полотна — 200 см. Если размер нестандартный, отметьте это.</p><div class="pd-rows" id="pd-rows"></div><div class="pd-actions"><button type="button" class="pd-btn secondary" id="pd-add">+ Добавить комнату</button><button type="button" class="pd-btn secondary" id="pd-reset">Вернуть пример замеров</button><span id="pd-count" class="pd-caption"></span></div><div class="pd-note">Если размеры пока неизвестны, согласуйте замер с Александром по телефону 8 916 837-19-59.</div></div></section>
<section class="pd-section" id="pd-compare"><div class="pd-eyebrow">02 · Три альтернативы</div><h2>Сравните двери и комплекты</h2><p>Выберите одну модель каждой фабрики для всех указанных комнат. Коробка, наличник и доборы рассчитываются штатным калькулятором, по базовому подходящему погонажу. Это три альтернативы, а не один общий заказ.</p><div class="pd-grid" id="pd-brands"></div><div class="pd-note">Цены предварительные. Фурнитура, доставка и установка рассчитываются отдельно. Акция «Третья дверь в подарок» относится только к UTDOORS; скидка не применяется автоматически — условия подтвердит менеджер.</div><div class="pd-status" id="pd-status" role="status" aria-live="polite"></div></section>
<section class="pd-section"><div class="pd-panel"><div class="pd-eyebrow">03 · Следующий шаг</div><h2>Передайте расчёт менеджеру</h2><p>Можно отправить сравнение трёх вариантов, уточнить наличие и рассчитать установку. Замеры и выбранные модели сохраняются в этом браузере; данные не отправляются, пока вы сами не откроете чат и не отправите сообщение.</p><div class="pd-actions"><button type="button" id="pd-copy-all" class="pd-btn">Скопировать сравнение</button><a class="pd-link secondary" id="pd-telegram" target="_blank" rel="noopener noreferrer" href="https://t.me/Van_Aleksandr_Z">Обсудить в Telegram</a><a class="pd-link secondary" href="tel:+79168371959">Позвонить</a></div></div></section>
<section class="pd-section"><h2>Как подобрать двери на квартиру?</h2><div class="pd-faq"><div class="pd-panel"><h3>Что входит в стоимость комплекта?</h3><p>Полотно, коробка, наличники и доборы при необходимости. Окончательный состав зависит от модели и толщины стены. Ручки, петли, доставка и монтаж отдельно.</p></div><div class="pd-panel"><h3>Как измерить дверной проём?</h3><p>Измерьте ширину и высоту проёма в нескольких местах, толщину стены с учётом отделки. Перед заказом менеджер поможет определить нужный размер полотна.</p></div><div class="pd-panel"><h3>Можно ли сравнить разные цвета?</h3><p>Да. Выберите конкретную модель и цвет каждой фабрики в списке. Если нужны разные модели по комнатам, согласуйте проект с менеджером или используйте каталоги.</p></div><div class="pd-panel"><h3>Где доступна установка?</h3><p>Работаем онлайн с выездом на замер, доставкой и установкой в Коломне, Москве и Московской области. Подтвердите условия выезда и сроки при заказе.</p></div></div></section></div>`;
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
function projectText(){
 const parts=['Расчёт межкомнатных дверей на квартиру',...rows.map((r,i)=>'№'+(i+1)+' '+(r.name||'Комната')+' · '+(r.custom?'нестандартный размер':r.width+'×200 см')+' · стена '+(Number.isFinite(r.wall)?r.wall:'уточнить')+' мм · наличники '+r.sides+' стор.')];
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
 if(totals.length>1){let min=Math.min(...totals.map(x=>x[1]));for(const[d,v] of totals)if(v===min){d.card.classList.add('pd-best');d.badge.hidden=false;d.badge.textContent='Минимум среди выбранных вариантов'}}
 refreshShare();
}
function loadScript(b){return new Promise((resolve,reject)=>{
 if(getApi(b)){resolve();return}
 const s=document.createElement('script');s.src=BASE+b.key+'/calculator.js';s.async=true;
 let t=setTimeout(()=>{s.remove();reject(Error('Таймаут калькулятора'))},12000);
 s.onload=()=>{clearTimeout(t);getApi(b)?resolve():reject(Error('Нет калькулятора'))};s.onerror=()=>{clearTimeout(t);s.remove();reject(Error('Калькулятор недоступен'))};document.head.append(s);
})}
async function loadData(b){
 const c=new AbortController(),timer=setTimeout(()=>c.abort(),12000);
 try{const r=await fetch(BASE+b.key+'/products.json',{credentials:'omit',signal:c.signal});if(!r.ok)throw Error('Каталог');const raw=await r.json();const data=b.key==='vfd'?decodeVfd(raw):raw;
 if(!Array.isArray(data)||data.length!==b.count||new Set(data.map(p=>keyOf(b,p))).size!==data.length)throw Error('Неполный каталог');
 return data
 }finally{clearTimeout(timer)}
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
  const [,products]=await Promise.all([loadScript(b),loadData(b)]);d.products=products;
  const saved=chosen[b.key],fallback=products.find(p=>keyOf(b,p)===b.defaultId)||products.find(p=>getApi(b).info(p).price>0&&!getApi(b).info(p).hidden)||products[0];
  d.selected=products.some(p=>keyOf(b,p)===saved)?saved:keyOf(b,fallback);
  chosen[b.key]=d.selected;save();populate(b,d,d.search.value);d.search.disabled=d.select.disabled=false;updateQuotes();
 }catch{d.caption.textContent='Каталог временно недоступен. Остальные фабрики работают независимо.';d.retry.hidden=false}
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
drawRows();cfg.forEach(makeCard);refreshShare();
})();