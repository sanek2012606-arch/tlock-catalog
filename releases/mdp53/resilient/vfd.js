'use strict';
MDP2.register("vfd",async(api,target)=>{
const [data]=await api.rows([["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/catalogs/vfd/products.json","vag1GnPqoipofjPUX59007EtUCqhnXRgqZSJPvsMpB8="]]);
;(()=>{
'use strict';
const money=n=>Number.isFinite(+n)&&+n>0?+n:0;
const num=x=>typeof x==='number'?x:typeof x==='string'&&/^\d+$/.test(x.trim())?Number(x):NaN;
const text=x=>String(x??'').trim();
const bars=n=>n>0?2*n+Math.ceil(n/2):0;
const rub=n=>new Intl.NumberFormat('ru-RU').format(n)+' ₽';
function info(p){
 const sizes=(p.priceBySize||[]).map((s,index)=>{
  const [w,h]=String(s.size).split(/[*xх×]/i).map(Number);
  return {index,w,h,size:s.size,code:text(s.code),price:money(s.price)||money(s.estimate),
   estimated:!money(s.price)&&!!money(s.estimate),label:w&&h?w/10+' × '+h/10+' см':s.size}
 });
 const size=sizes.find(s=>s.w===800&&s.price&&!s.estimated)||sizes.find(s=>s.price&&!s.estimated)||sizes.find(s=>s.price)||sizes[0]||{};
 const box=[],casing=[],dobor=[],extras=[];
 (p.accessories||[]).forEach(({name,price},index)=>{
  const label=text(name);
  if(/раздвиж|^track\b|направляющ|^set\s*4\b|ролик/i.test(label))return;
  const a=/короб/i.test(label)?box:/наличник/i.test(label)?casing:/добор/i.test(label)?dobor:extras;
  const dim=label.match(/(\d{3,4})\s*[xх×*]\s*(\d{2,3})\s*[xх×*]\s*(\d{1,3})/i);
  a.push({index,label,price:money(price),width:dim?+dim[2]:0})
 });
 [box,casing,dobor].forEach(a=>a.sort((x,y)=>x.width-y.width));
 const kitPrice=money(p.kitPrice),reference=money(p.price)||sizes.find(s=>s.price&&!s.estimated)?.price;
 const hasKit=!!(reference&&kitPrice>reference&&/короб/i.test(p.kitDescription)&&/наличник/i.test(p.kitDescription));
 const openings=[{value:'',label:'Без дополнительной системы',price:0,kitCharge:0,leaves:1}];
 // Preserve the original option IDs, so a saved 1:0 or 1:1 can never become a swing door.
 const standard=money(p.doorTypes?.[0]?.options?.[0]?.setPrice);
 if(/^распаш/i.test(p.doorTypes?.[0]?.name))for(const [j,o] of p.doorTypes[0].options.entries()){
  const price=money(o.setPrice),leaves=+o.doorQuantity;
  openings.push({value:'0:'+j,leaves,label:p.doorTypes[0].name+' · '+leaves+(leaves===1?' полотно':' полотна'),price,
    kitCharge:standard&&price-standard>2?price-standard:0})
 }
 const manual=!box.length?'Коробку и наличники для этой модели нужно подобрать отдельно.':
   /серебро/i.test(p.name+' '+p.fullName)&&box.some(z=>/макоре/i.test(z.label))?'Для цвета «Эмаль серебро» нужно уточнить подходящие коробку и наличники.':'';
 const preferred=(list,key)=>list.findIndex(x=>x.price&&(!p.trim||x.index===p.trim[key]));
 return {sizes,defaultSize:size.index,price:size.price||null,hasKit,kitPrice,reference,mode:hasKit?'kit':'leaf',manual,box,casing,dobor,extras,openings,defaultOpening:openings.find(o=>o.value&&o.leaves===1)?.value||'',defaultBox:preferred(box,'box'),defaultCasing:preferred(casing,'casing')}
}
// Older cart records store the configuration as text. Never use a saved quote as form defaults.
const skuFor=p=>'VFD-'+p.id.toUpperCase().replace(/\s+/g,'-');
function retired(state){
 const opt=state.options||{};
 const values=[state.opening,state.mode,opt['Проём'],opt['Проёмы'],opt['Открывание'],opt['Состав']];
 return state.sliding===true||values.some(v=>/^1:[01]$|раздвиж|slid(?:e|ing)|^track\b|направляющ|set\s*4\b|ролик/i.test(text(v)));
}
function calculate(p,state={}){
 const m=info(p),mode=state.mode??m.mode,kit=mode==='kit'||mode==='folding';
 const fold=mode==='folding'?p.folding:null;
 const foldedSize=fold&&m.sizes.find(s=>s.size===fold.size);
 const rows=state.doors===undefined?[{}]:Array.isArray(state.doors)?state.doors:[];
 // Fail closed on old links, cart snapshots and removed extra IDs, including mixed orders.
 const stale=retired(state)||rows.some(e=>e&&(retired(e)||(e.opening!==undefined&&!m.openings.some(o=>o.value===e.opening))));
 const missingExtra=(state.extras||[]).some(e=>!m.extras.some(o=>o.index===num(e?.index)));
 if(stale||missingExtra){
  const error='Сохранённая комплектация недоступна для пересчёта. Начните новый расчёт или обратитесь к менеджеру.';
  const summary='ВФД · '+text(p.fullName||p.name)+'\nРасчёт по запросу. '+error;
  return {ok:false,error,issues:[error],total:null,estimated:false,warning:'',codes:'',partial:null,cartItem:null,summary,short:summary,doors:[],lines:[],leafCount:0}
 }
 const box=m.box[num(kit?m.defaultBox:state.box??m.defaultBox)],casing=m.casing[num(kit?m.defaultCasing:state.casing??m.defaultCasing)];
 // On individually priced factory sets match the extension profile to the frame.
 const extensions=!p.trim?m.dobor:m.dobor.filter(x=>box?.index===p.trim.box
    ?p.trim.extensions.includes(x.index):/телескоп/i.test(x.label)===/телескоп/i.test(box?.label));
 const name=text(p.fullName||p.name),note=text(state.note);
 const issues=[],lines=[],groups=new Map();
 function issue(s){if(s&&!issues.includes(s))issues.push(s)}
 function line(label,qty,sum,detail=''){if(qty&&sum>0)lines.push({label,qty,sum,detail})}
 if(!rows.length)issue('Добавьте дверной проём.');
 if((kit&&!m.hasKit)||(!kit&&mode!=='leaf')||!name||!p.id)issue('Уточните комплектацию.');
 if(mode==='folding'&&(!foldedSize||fold.leaves!==2||!money(fold.unit)||!money(fold.price)))issue('Уточните складную комплектацию.');
 issue(m.manual);
 let leafCount=0,baseSum=0,leafSum=0,qty=0,extraLeaves=0,sidesCount=0;
 const doors=rows.map((entry,i)=>{
  const e=entry||{};
  const selected=m.sizes[num(e.sizeIndex===undefined?(foldedSize?.index??m.defaultSize):e.sizeIndex)];
  const opening=m.openings.find(o=>o.value===(e.opening===undefined?m.defaultOpening:e.opening));
  const {w,h,size,label}=selected||{};
  const custom=!!e.custom,noDobor=!!e.noDobor;
  const wall=num(e.wall===undefined?100:e.wall),sides=kit?2:num(e.sides===undefined?2:e.sides);
  const validWall=Number.isInteger(wall)&&wall>=50&&wall<=600;
  const validSides=[0,1,2].includes(sides);
  // A folding offer is a pair of dedicated leaves. Its unit price never fills a regular size.
  const leafPrice=custom?0:fold?(selected&&selected===foldedSize?money(fold.unit):0):selected?.price||0;
  const op=fold?{label:'Складная ER1 · 2 створки',leaves:fold.leaves,kitCharge:0}:opening||m.openings[0],leaves=op.leaves;
  const requiredDobor=validWall&&box?.width?Math.max(0,wall-box.width):0;
  const dobor=!noDobor&&!m.manual&&requiredDobor?extensions.find(x=>x.width>=requiredDobor)||null:null;
  let error=custom?'Для нестандартного размера укажите ширину и высоту в комментарии.':
   !entry||!w||!h||!leafPrice?'Уточните цену полотна этого размера.':
   m.manual||(!validWall?'Укажите толщину стены целым числом от 50 до 600 мм.':
   !validSides?'Укажите число сторон для наличника.':
   !opening||![1,2].includes(leaves)||(op.value&&!op.price&&kit)?'Уточните стоимость системы открывания.':
   !noDobor&&!box?.width?'Уточните глубину коробки.':
   !noDobor&&requiredDobor&&!dobor?.price?'Нужен индивидуальный расчёт добора.':'');
  if(error&&error!==m.manual)issue('Проём '+(i+1)+'. '+error);
  const status=error||(noDobor?'Без добора по вашему выбору.':!dobor?'Добор не требуется.':'Добор '+dobor.width+' мм'+(dobor.width===requiredDobor?'':', подрезка до '+requiredDobor+' мм')+'.');
  const unit=leafPrice?(fold?money(fold.price):kit&&m.hasKit?m.kitPrice+leafPrice-m.reference:leafPrice):0;
  const openingCharge=kit&&!m.manual&&leafPrice?op.kitCharge:0;
  const other=fold?0:leafPrice*(leaves-1);
  if(unit){qty++;baseSum+=unit;leafCount+=leaves;extraLeaves+=leaves-1;leafSum+=other}
  if(validSides)sidesCount+=sides;
  if(dobor?.price){if(!groups.has(dobor))groups.set(dobor,[]);groups.get(dobor).push(i+1)}
  return {size,w,h,label,code:custom?'':selected?.code,estimated:!!leafPrice&&(!!fold||!!selected?.estimated),wall:validWall?wall:null,sides,custom,noDobor,leafPrice:leafPrice||null,base:unit+other,openingCharge,opening:op,requiredDobor,dobor,status,error}
 });
 line(fold?'Складной комплект ER1':kit?'Полный комплект':'Полотно',qty,baseSum,fold?'2 створки по '+rub(fold.unit)+', коробка и 5 наличников':kit?'Коробка без порога и наличник с двух сторон включены':'');
 line('Дополнительное полотно',extraLeaves,leafSum);
 doors.forEach((d,i)=>line('Доплата за открывание',1,d.openingCharge,'Проём '+(i+1)+' · '+d.opening.label));
 if(!kit&&!m.manual&&rows.length){
  if(!box?.price)issue('Уточните цену коробки.');
  else line('Коробка',bars(rows.length),box.price*bars(rows.length),box.label);
  if(sidesCount){
   if(!casing?.price)issue('Уточните цену наличника.');
   else line('Наличник',bars(sidesCount),casing.price*bars(sidesCount),casing.label)
  }
 }
 for(const [item,ns] of groups)line('Добор '+item.width+' мм',bars(ns.length),bars(ns.length)*item.price,item.label+' · № '+ns.join(', '));
 const extras=new Map();
 for(const x of state.extras||[]){
  const item=m.extras.find(z=>z.index===num(x?.index));
  const q=num(x?.qty);
  if(!item?.price||!Number.isInteger(q)||q<1||q>99||extras.has(item)){issue('Проверьте цену и количество дополнительных позиций от 1 до 99.');continue}
  extras.set(item,q)
 }
 if(!m.manual)for(const [item,q] of extras)line(item.label,q,item.price*q);
 const partial=lines.reduce((s,l)=>s+l.sum,0)||null;
 if(!partial&&!issues.length)issue('Уточните стоимость.');
 const ok=!issues.length,total=ok?partial:null,error=issues.join(' ');
 const estimated=doors.some(d=>d.estimated);
 const codes=[...new Set(doors.map(d=>d.code).filter(Boolean))].join(', ');
 const totalLabel=ok?(estimated?'Предварительно ':'Итого ')+rub(total):'Расчёт по запросу.';
 const warning=fold?'Наличие, механизм, его стоимость и итог нужно подтвердить у менеджера.':estimated?'Цену и наличие выбранного размера нужно подтвердить.':'';
 const modeName=fold?'Складная ER1 · цена предварительная':m.manual?'Подбор комплекта':kit?'Полный комплект':'По отдельным позициям';
 const measure=d=>d.custom?'нестандартный размер':d.label?(fold?'2 × ':'')+d.label:'размер уточнить';
 const desc=doors.map((d,i)=>['№ '+(i+1),measure(d),d.code&&'арт. '+d.code,d.estimated&&'цена предварительная',d.wall?'стена '+d.wall+' мм':'стену уточнить',!m.manual&&d.opening.label,!m.manual&&['без наличника','наличник с одной стороны','наличник с двух сторон'][d.sides],!m.manual&&d.status].filter(Boolean).join(' · '));
 const summary=['ВФД · '+name,modeName,...desc,...lines.map(x=>x.label+' × '+x.qty+' · '+rub(x.sum)+(x.detail?' ('+x.detail+')':'')),totalLabel,warning,...issues.filter(i=>!i.startsWith('Проём ')),note?'Комментарий · '+note:'','Доставка и монтаж рассчитываются отдельно.'].filter(Boolean).join('\n');
 const brief=doors.map((d,i)=>[doors.length>1?'№'+(i+1):'',d.wall?'стена '+d.wall+' мм':'стену уточнить',!m.manual&&d.opening.label,!kit&&!m.manual&&['без наличника','наличник с одной стороны','наличник с двух сторон'][d.sides],!m.manual&&d.noDobor?'без добора':''].filter(Boolean).join(', ')).join(' | ');
 const composition=lines.map(x=>(x.detail&&!kit&&/^(Коробка|Наличник|Добор)/.test(x.label)?x.detail:x.label)+' × '+x.qty).join(' | ');
 const short=[doors.map(measure).join(', '),codes,brief,composition,ok?totalLabel:error,warning,note?'Комментарий · '+note:'','Без доставки и монтажа.'].filter(Boolean).join('\n');
 let cartItem=null;
 if(ok){
  const options={[doors.length===1?'Проём':'Проёмы']:brief,'Состав':composition};
  if(fold)options['Исполнение']='Складная ER1 · 2 створки на проём';
  if(note)options['Комментарий']=note;
  const key=JSON.stringify([p.id,total,options,p.image,doors.map(measure)]);
  let hash=2166136261;
  for(let i=0;i<key.length;i++)hash=Math.imul(hash^key.charCodeAt(i),16777619);
  // Keep the legacy configuration ID for existing baskets. The factory code identifies the leaf, not the assembly.
  if(codes)options[doors.length===1?'Артикул полотна':'Артикулы полотен']=codes;
  if(estimated)options['Предварительный расчёт']=rub(total)+' · '+warning;
  const sku=skuFor(p);
  cartItem={id:'vfd-set-'+sku+'-'+(hash>>>0).toString(36),sku,title:'ВФД · '+name+(fold?' · складная':''),category:'Межкомнатные двери',price:total,pricePending:estimated,quantity:1,unit:'компл.',image:fold?.image||p.image,size:doors.map(measure).join(', '),options,description:summary}
 }
 return {ok,error,issues,total,estimated,warning,codes,partial,cartItem,summary,short,doors,lines,leafCount}
}
window.VFDCalc={info,calculate,skuFor,retired};
})();
;

// An ID identifies one color and finish. Factory size codes, where supplied, identify one size.
const dealerPhoto=u=>/^https:\/\/vfd-dvery\.ru\/media\/zoo\/images\/[\w-]*onyx[\w-]*\.(?:jpg|png)$/i.test(u);
function checkCatalog(col){
 const ids=col?.id?.[0],variants=new Set(),codes=new Set();
 const positive=n=>Number.isFinite(n)&&n>0;
 const valid=x=>typeof x==='string'&&x.trim()===x&&x.length>0;
 function require(ok){if(!ok)throw Error('ВФД · неполные или повторяющиеся данные')}
 require(Array.isArray(ids)&&ids.length&&ids.every(valid)&&new Set(ids).size===ids.length&&!col.id[1]);
 for(const [values,indices] of Object.values(col)){
  require(Array.isArray(values)&&(indices||values).length===ids.length);
  if(indices)require(Array.isArray(indices)&&indices.every(i=>Number.isInteger(i)&&i>=0&&i<values.length))
 }
 const products=decodeCatalog(col);
 for(const p of products){
  const key=JSON.stringify([p.covering,p.series,p.fullName]);
  require(valid(p.series)&&valid(p.covering)&&p.fullName.split('|').filter(x=>x.trim()).length>=2&&!variants.has(key));
  variants.add(key);
  require(p.image.startsWith('https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@')||dealerPhoto(p.image));
  require(!p.preview||dealerPhoto(p.preview));
  require(/^https:\/\/www\.vfd\.ru\/uploads\/catalog\/colors\//.test(p.swatch)||dealerPhoto(p.swatch));
  require(Array.isArray(p.priceBySize)&&p.priceBySize.length);
  const sizes=new Set();
  for(const s of p.priceBySize){
   require(/^\d{3,4}\*\d{4}$/.test(s.size)&&!sizes.has(s.size));
   sizes.add(s.size);
   require(s.price===null||positive(s.price));
   require(s.estimate==null||(s.price===null&&positive(s.estimate)));
   if(s.code){require(valid(s.code)&&!codes.has(s.code));codes.add(s.code)}
   else require(valid(p.modelCode))
  }
  const f=p.folding;
  if(f)require(sizes.has(f.size)&&f.leaves===2&&positive(f.unit)&&positive(f.price)&&dealerPhoto(f.image)&&dealerPhoto(f.preview));
 }
 return products
}

function decodeCatalog(col){
 const label=n=>n?String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' ₽':'Уточняйте цену';
 return col.id[0].map((id,i)=>{
  const p={};
  for(const [key,[list,index]] of Object.entries(col))p[key]=list[index?index[i]:i];
  if(!dealerPhoto(p.image)){
   if(!p.image||p.image.includes('/')||p.image.includes(':')||p.image.includes('\\')||p.image.includes('?')||p.image.includes('#'))throw Error('ВФД · фото');
   const file=p.image.length===10?id+'-1-'+p.image:p.image;
   p.image='https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@daf3631ad524f57cc5f857ad867eea006865edc2/images/'+file+'.webp'
  }
  p.images=[p.image];p.name=p.fullName.split(/\s*\|\s*/).slice(0,2).join(' | ');
  p.sizes=p.priceBySize.map(s=>s.size);
  for(const x of [p,...p.priceBySize,...p.accessories])x.priceLabel=x.estimate?'Предварительно '+label(x.estimate):label(x.price);
  return p
 })
}


 function render(root, products) {

 root.dataset.ready='1';
 const syncHeader=()=>document.dispatchEvent(new CustomEvent('mdp:cart:visibility',{detail:{open:!!document.querySelector('[data-mdp-cart-modal].open')}}));
 document.addEventListener('close',e=>{if(e.target?.matches?.('#vfd6 dialog,dialog#fg-chat'))syncHeader()},true);
 document.getElementById('fg-chat')?.classList.add('vf-dialog');
 const $=(s,r=root)=>r.querySelector(s),all=(s,r=root)=>Array.from(r.querySelectorAll(s));
 const make=(tag,cls='',str='')=>{let e=document.createElement(tag);if(cls)e.className=cls;e.textContent=str;return e};
 const icon=n=>'<svg aria-hidden="true"><use href="#vi6-'+n+'"></use></svg>';
 const num=new Intl.NumberFormat('ru-RU'),rub=n=>n>0?num.format(n)+' ₽':'Цена по запросу';
 const count=$('#vf-count'),grid=$('#vf-grid'),sort=$('#vf-sort'),query=$('#vf-search'),page=$('#vf-page'),saved=$('.vf6-saved'),reset=$('.vf6-reset');
 const calc=window.VFDCalc;
 const legacy=$('#vf-legacy'),modal=$('#vf-modal'),contact=$('#vf6-contact'),view=$('#vf6-view'),panel=$('#vf-door-calc'),rows=$('#vf6-doors'),box=$('#vf6-box'),casing=$('#vf6-case'),mode=$('#vf-mode'),note=$('#vf6-note'),extras=$('#vf-extras'),variants=$('#vf-options');
 let current,info,result,toastId;
 const normalize=s=>String(s).toLowerCase().replace(/ё/g,'е').replace(/(^|\s)[сc]\s*(?=\d)/g,'$1c').replace(/(^|\s)(?:ер|эр|er)\s*(?=\d)/g,'$1er').replace(/([а-я]{2,})(\d)/g,'$1 $2').replace(/эко[\s-]*шпон/g,'экошпон').replace(/[^a-zа-я0-9]+/g,' ').trim();
 const items=products.map((p,i)=>{
  const [model,color,...other]=p.fullName.split(/\s*\|\s*/);
  const design=other.join(' · ')||'Глухое',detail=[color,...other].join(' · ')+(p.modelCode&&!other.length?' · Глухое':'');
  const q=normalize(['ВФД VFD',p.series,p.covering,p.fullName,p.kind,p.modelCode,p.modelCode?'emalex графит':'',p.folding?'складная складной':'',...p.priceBySize.map(s=>s.code)].join(' '));
  return {p,id:p.id,i,model,detail,series:p.series,coat:p.covering==='Эко Шпон'?'Экошпон':p.covering,color,design,q,price:calc.info(p).price}
 });
 const byId=new Map(items.map(v=>[v.id,v]));
 window.INTERIOR_DOORS_PRODUCTS=products;
 // По артикулу из корзины или прямой ссылки ищем точное исполнение.
 const byShopSku=new Map(items.flatMap(x=>[[calc.skuFor(x.p).toLowerCase(),x],[x.id.toLowerCase(),x]]));
 const storage='mdpInteriorDoorsFavorites_v1';
 function readFav(){try{return new Set(JSON.parse(localStorage.getItem(storage)||'[]').filter(x=>byId.has(x)))}catch{return new Set()}}
 let fav=readFav(),only=false,list=[],pageNo=0;
 const picks=[200,65,169,119,46,102,221,110,59,137,121,86,217,96,114,223];
 const rank=i=>picks.includes(i.i)?picks.indexOf(i.i):100+(i.p.isHit?0:1000)+i.i;
 const collator=new Intl.Collator('ru',{numeric:true});
 const orders={'':(a,b)=>rank(a)-rank(b),cheap:(a,b)=>a.price-b.price,expensive:(a,b)=>b.price-a.price,name:(a,b)=>collator.compare(a.p.fullName,b.p.fullName),hit:(a,b)=>Number(b.p.isHit)-Number(a.p.isHit)||rank(a)-rank(b)};
 const filters=['series','coat','color','design'].map((key,i)=>{
  const control=$('#vf-'+(i===3?'type':key));
  for(let v of Array.from(new Set(items.map(x=>x[key]))).sort(collator.compare))control.add(new Option(v==='Эмалекс графит'?v+' (Onyx)':v,v));
  control.onchange=filter;return {control,key}
 });
 function toast(str,parent=modal.open?modal:root){
  $('.vf6-toast')?.remove();clearTimeout(toastId);
  let t=make('div','vf6-toast',str);t.setAttribute('role','status');parent.append(t);toastId=setTimeout(()=>t.remove(),3000);
 }
 function picture(im,p,thumbnail=false){
  im.dataset.offer=p.image;im.referrerPolicy='no-referrer';
  im.alt=p.fullName.replace(/\s*\|\s*/g,' · ');im.hidden=false;
  im.parentElement.querySelector('.vf-failed')?.remove();
  const source=thumbnail&&p.preview?p.preview:p.image;
  const fallback=p.preview?(thumbnail?p.image:p.preview):p.image.replace('@daf3631ad524f57cc5f857ad867eea006865edc2/','@26d22d77beefa1dae015e01b7d7002dfd1ba4023/');
  let tried=false;
  im.onerror=()=>{
   if(!tried&&source!==fallback){tried=true;im.src=fallback;return}
   im.hidden=true;im.after(make('span','vf-failed vf6-sub','Фото недоступно'))
  };
  im.src=window.__vfPreview?.[source]||source;
 }
 function bindFavorite(star,{id,p}){
  star.setAttribute('aria-pressed',String(fav.has(id)));
  star.dataset.id=id;star.innerHTML=icon('heart');star.setAttribute('aria-label','Избранное · '+p.fullName);
  star.onclick=()=>{
   if(fav.has(id))fav.delete(id);else fav.add(id);
   try{localStorage.setItem(storage,JSON.stringify([...fav]))}catch{toast('Избранное доступно до обновления страницы.')}
   if(only)filter(false);else syncFav();
  };
 }
 function syncFav(){
  saved.setAttribute('aria-pressed',String(only));$('span',saved).textContent=fav.size;
  all('.vf6-fav').forEach(b=>b.setAttribute('aria-pressed',String(fav.has(b.dataset.id))))
 }
 function card(item){
  const {p,id,price,model,detail}=item;
  const wrap=make('article'),tile=make('button','vf6-tile'),star=make('button','vf6-fav'),chat=make('button','vf-chat');
  const stage=make('span','vf6-stage'),im=make('img'),action=make('span','vf6-cta');
  im.loading='lazy';im.decoding='async';stage.append(im);picture(im,p,true);
  if(p.isHit)stage.append(make('span','vf6-stock','Хит'));
  action.innerHTML=(calc.info(p).manual?'Подробнее':'Рассчитать')+icon('next');
  tile.append(stage,make('span','vf6-series',item.series),make('span','vf6-name',model),make('span','vf-tone',detail),make('span','vf6-price',rub(price)),action);
  tile.dataset.id=id;tile.setAttribute('aria-label',p.fullName+' · '+rub(price)+' за полотно. Открыть карточку');
  tile.onclick=()=>openDoor(item);
  bindFavorite(star,item);
  chat.type='button';chat.title='Написать';chat.setAttribute('aria-haspopup','dialog');chat.setAttribute('aria-controls','vf6-contact');
  chat.innerHTML=icon('chat');chat.setAttribute('aria-label','Написать о модели '+p.fullName);
  chat.onclick=()=>talk(item,false);
  wrap.append(tile,star,chat);return wrap
 }
 const per=16;
 function draw(){
  grid.replaceChildren();
  const last=Math.max(0,Math.ceil(list.length/per)-1);
  pageNo=Math.max(0,Math.min(last,pageNo));
  let batch=list.slice(pageNo*per,(pageNo+1)*per);
  if(!batch.length)grid.append(make('div','vf6-empty',only&&!fav.size?'Нажмите на сердечко, чтобы сохранить дверь.':'Нет совпадений. Попробуйте снять фильтры.'));
  else grid.append(...batch.map(card));
  $('.vf6-tail').hidden=last===0;
  page.replaceChildren(...Array.from({length:last+1},(_,i)=>new Option((i+1)+' из '+(last+1),i)));
  page.value=String(pageNo);$('#vf-prev').disabled=!pageNo;$('#vf-next').disabled=pageNo===last;
  syncFav();
 }
 function filter(restart=true){
  if(restart!==false)pageNo=0;
  const applied=$('#vf-applied');
  applied.textContent=filters.filter(f=>f.control.value).map(f=>f.control.value).join(' · ');
  applied.hidden=!applied.textContent;
  const exact=byShopSku.get(query.value.trim().toLowerCase()),words=normalize(query.value).split(' ');
  list=items.filter(x=>(!only||fav.has(x.id))&&filters.every(({control,key})=>!control.value||x[key]===control.value)&&(exact?x===exact:words.every(w=>/^\d+$/.test(w)?x.q.split(' ').includes(w):x.q.includes(w))));
  list.sort(orders[sort.value]||orders['']);
  reset.hidden=!(only||query.value||sort.value||filters.some(f=>f.control.value));
  count.textContent=(only?'В избранном ':'Найдено ')+list.length;
  draw()
 }
 function move(pageIndex){
  pageNo=pageIndex;draw();
  $('#mdp-interior-products').scrollIntoView({block:'start'});$('.vf6-tile')?.focus({preventScroll:true})
 }
 page.onchange=()=>move(+page.value);$('#vf-prev').onclick=()=>move(pageNo-1);$('#vf-next').onclick=()=>move(pageNo+1);
 saved.onclick=()=>{only=!only;filter()};
 query.oninput=sort.onchange=filter;
 reset.onclick=()=>{filters.forEach(f=>f.control.value='');only=false;sort.value=query.value='';filter()};
 window.addEventListener('storage',e=>{if(e.key===storage||e.key===null){fav=readFav();if(only)filter(false);else syncFav()}});
 function show(dialog){if(!dialog.open)dialog.showModal();dialog.scrollTop=0}
 for(const d of [legacy,modal,contact,view]){
  $('[data-exit]',d).onclick=()=>d.close();
  d.addEventListener('click',e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()})
 }
 window.addEventListener('pagehide',()=>[legacy,view,contact,modal].forEach(d=>{if(d.open)d.close()}));
 const link=(x,quote=true)=>'https://magazin-dveri-i-pola.ru/vfd?vfdoor='+encodeURIComponent(x.id)+(quote&&x===current&&mode.value==='folding'?'&vfmode=folding':'');
 async function copy(s,target){
  try{await navigator.clipboard.writeText(s);toast('Скопировано',target);return}catch{}
  const field=make('textarea');field.readOnly=true;field.value=s;field.style.cssText='position:fixed;inset:0;opacity:0';target.append(field);
  field.select();let ok=false;
  try{ok=document.execCommand('copy')}catch{}
  field.remove();
  if(ok){toast('Скопировано',target);return}
  $('textarea',contact).value=s;$('details',contact).open=true;show(contact);$('textarea',contact).select();toast('Текст выделен для ручного копирования.',contact);
 }
 function prepareChat(x,quote=true){
  const details=calc.info(x.p);
  const codes=quote?result.codes:details.sizes[details.defaultSize]?.code;
  const brief='Здравствуйте, Александр! Меня интересует дверь ВФД '+x.model+' · '+x.detail+(quote&&mode.value==='folding'?' · складная, 2 створки · расчёт предварительный':'')+(codes?' · арт. '+codes:'')+'.\n'+link(x,quote);
  const message=brief+(quote?'\n\n'+result.summary:'\nПодскажите, пожалуйста, цену и срок поставки.');
  const base='https://t.me/Van_Aleksandr_Z?text=',short=quote?brief+'\n'+result.short:message;
  const draft=(base+encodeURIComponent(message)).length<1950?message:short;
  const full=(base+encodeURIComponent(draft)).length<1950;
  $('#vf6-tg').href=base+encodeURIComponent(full?draft:brief);
  $('.vf6-sub',contact).textContent=full?'В Telegram откроется черновик сообщения. Для MAX и ВКонтакте скопируйте текст и вставьте в чат.':'В Telegram откроется короткое сообщение с моделью. Скопируйте полный расчёт и вставьте в чат.';
  $('textarea',contact).value=message;$('details',contact).open=false;
 }
 function talk(x,quote=true){prepareChat(x,quote);show(contact)}
 $('[data-copy]',contact).onclick=()=>copy($('textarea',contact).value,contact);
 $('[data-copy]',panel).onclick=()=>{prepareChat(current);copy(result.summary+'\n'+link(current),modal)};
 $('[data-share]').onclick=()=>{prepareChat(current);copy(link(current),modal)};
 all('[data-talk]',modal).forEach(b=>b.onclick=()=>talk(current));
 const peek=$('.vf-peek'),pin=$('.vf-pin'),summary=$('.vf6-summary'),photo=$('.vf6-photo'),mobile=matchMedia('(max-width:820px)');
 function updatePhoto(){
  if(!modal.open)return;
  const edge=modal.getBoundingClientRect().top+(innerHeight<=450?66:92);
  const hidden=photo.getBoundingClientRect().bottom>edge;
  if(peek.hidden!==hidden)peek.hidden=hidden;
 }
 function layoutPhoto(){
  if(mobile.matches){if(pin.parentNode!==modal)modal.insertBefore(pin,$('.vf6-sheet'))}else if(pin.parentNode!==summary)summary.prepend(pin);
  updatePhoto()
 }
 layoutPhoto();
 for(const target of [summary,modal])target.addEventListener('scroll',updatePhoto,{passive:true});
 window.addEventListener('resize',layoutPhoto,{passive:true});
 if(window.ResizeObserver)new ResizeObserver(updatePhoto).observe(photo);
 peek.onclick=photo.onclick=()=>{picture($('img',view),selectedPhoto());show(view)};
 $('[data-cart]').onclick=()=>{if(!window.MDPCart?.open)return toast('Корзина недоступна. Напишите Александру.');modal.close();window.MDPCart.open()};
 function add(keep){
 const row=$('#vf6-row').content.firstElementChild.cloneNode(true);
 const field=k=>$('[data-field='+k+']',row);
 const sizes=field('sizeIndex'),opening=field('opening');
 for(const s of [...info.sizes].sort((a,b)=>a.w-b.w))sizes.add(new Option(sizeLabel(s),s.index));
 sizes.value=String(info.sizes.find(s=>s.size===keep?.size)?.index??info.defaultSize);
 for(const o of info.openings)opening.add(new Option(o.label,o.value));
 opening.value=info.openings.some(o=>o.value===keep?.opening)?keep.opening:info.defaultOpening;
 if(keep){
  field('wall').value=keep.wall;field('sides').value=keep.sides;
  for(let key of ['custom','noDobor'])field(key).checked=!!keep[key];
 }
 $('[data-delete]',row).onclick=()=>{if(rows.children.length>1){row.remove();update()}};
 rows.append(row);return row
}
function snapshot(){
 return {mode:mode.value,box:box.value,casing:casing.value,note:note.value.trim().replace(/[\uD800-\uDFFF]/gu,'�'),
 extras:all('.vf-extra',extras).filter(e=>$('[type=checkbox]',e).checked).map(e=>({index:e.dataset.idx,qty:$('[type=number]',e).value})),
 doors:Array.from(rows.children,row=>{
  const out={};
  all('[data-field]',row).forEach(f=>out[f.dataset.field]=f.type==='checkbox'?f.checked:f.value);
  out.size=info.sizes[out.sizeIndex]?.size;
  return out
 })}
}
function setOptions(el,values,selected){
 el.replaceChildren(...values.map((item,k)=>new Option(rub(item.price)+' · '+item.label,k)));
 el.value=String(selected)
}
// Folded ER1 uses a separate offer on the same product. Keep the ordinary choice for switching back.
function syncFolding(){
 const p=current.p, fold=mode.value==='folding'&&p.folding;
 for(const row of rows.children){
  const select=$('[data-field=sizeIndex]',row);
  if(fold&&select.dataset.regular===undefined){
   select.dataset.regular=select.value;
   select.value=String(info.sizes.find(x=>x.size===fold.size).index);
   select.selectedOptions[0].textContent=info.sizes[select.value].label.replace(/ /g,'');
  }else if(!fold&&select.dataset.regular!==undefined){
   select.selectedOptions[0].textContent=sizeLabel(info.sizes[select.value]);
   select.value=select.dataset.regular;
   delete select.dataset.regular
  }
 }
 if(!p.folding)return;
 const on=!!fold;
 const toggle=$('[data-fold]',variants);
 toggle.setAttribute('aria-pressed',String(on));
 const image=fold?fold.image:p.image;
 if($('#vf-modal-img').dataset.offer!==image){
  const selected=selectedPhoto();
  picture($('#vf-modal-img'),selected);picture($('img',peek),selected);
  $('small',peek).textContent=current.detail+(on?' · складная':'');
  $('#vf-modal-status').textContent=current.detail+(on?' · складная':'');
  peek.setAttribute('aria-label','Увеличить фото · '+selected.fullName)
 }
}
function selectedPhoto(){
 const p=current.p;
 return mode.value==='folding'&&p.folding?{...p,...p.folding,fullName:p.fullName+' · складная'}:p
}
function sizeLabel(s){return s.label+(s.estimated?' · предварительно':s.price?'':' · по запросу')}

// Только действующие размеры ручной комплектации. Устаревшие расчёты и невалидные поля не добавляем.
function manualItem(quote,state){
 if(!info.manual || quote.ok || !quote.doors.length || quote.doors.length>12 || quote.doors.some((d,i)=>
   d.custom || d.wall==null || !d.w || !d.h || info.sizes[state.doors[i].sizeIndex]?.size!==d.size))return null;
 const sku=calc.skuFor(current.p),key='vfd:'+sku;
 const doors=quote.doors.map((d,i)=>({sizeIndex:state.doors[i].sizeIndex,wall:d.wall,custom:false}));
 const options={'Проёмы':quote.doors.map((d,i)=>['№'+(i+1),d.label,d.code&&'арт. '+d.code,'стена '+d.wall+' мм'].filter(Boolean).join(' · ')).join(' | '),
   'Уточнить':quote.error};
 if(state.note)options['Комментарий']=state.note;
 return {id:key+'-request',sku,title:'ВФД · '+current.p.fullName,category:'Межкомнатные двери',
   unit:'компл.',quantity:1,price:0,pricePending:true,image:current.p.image,options,
   description:quote.summary,selection:{key,options:{doors}}};
}
function update(){
 syncFolding();
 const s=snapshot(),fold=s.mode==='folding',kit=s.mode==='kit'||fold;

 const v=result=calc.calculate(current.p,s);
 if(!v.doors.length){
  // A stale browser-restored field must not leave the previous total visible.
  modal.close();review(current,false);return
 }
 $('.vf6-trim').hidden=kit||!!info.manual;
 $('.vf6-guide').textContent=fold?'Две створки 40 × 200 см, коробка и пять наличников. Предварительно '+rub(current.p.folding.price)+' без доборов. Стоимость механизма уточнит менеджер.':
 current.p.modelCode&&v.doors.some(d=>!d.leafPrice)?'Для выбранного размера цену и возможность изготовления уточнит менеджер.':
 current.p.modelCode&&kit?'Комплект без доборов — '+rub(info.kitPrice)+' для размеров 60–90 × 200 см. Включены полотно, коробка и пять наличников. Доборы зависят от толщины стены.':
 info.manual?'Покажем цену полотна. Стоимость комплекта уточнит Александр.':kit?'В комплект входят полотно, коробка без порога и наличник с двух сторон. Доборы зависят от толщины стены.':'Цена складывается из стоимости полотна, коробки и выбранных комплектующих.';
 for(const sel of [box,casing])sel.nextElementSibling.textContent=sel.selectedOptions[0]?.textContent.split(' · ').slice(1).join(' · ')||'';
 v.doors.forEach((d,i)=>{
  const row=rows.children[i];
  $('b',row).textContent='Проём '+(i+1);
  $('[data-delete]',row).hidden=v.doors.length===1;
  $('[data-field=sizeIndex]',row).disabled=d.custom||fold;
  $('.vf-sides',row).hidden=kit||!!info.manual;
  $('.vf-open',row).hidden=fold||!!info.manual;
  $('[data-field=noDobor]',row).closest('label').hidden=!!info.manual||!info.dobor.length;
  $('.vf6-hint',row).textContent=(d.code?'Арт. '+d.code+' · ':'')+(d.estimated?'Предварительно · ':'')+(d.leafPrice?'Полотно '+rub(d.leafPrice)+(d.opening.leaves>1?' × 2':'')+' · ':'')+(d.status===info.manual?'Комплект по запросу.':d.status);
 });
 let chosen=0;
 for(const row of all('.vf-extra',extras)){
  const item=info.extras.find(x=>x.index===+row.dataset.idx);
  const c=$('[type=checkbox]',row),qty=$('[type=number]',row);
  c.disabled=!item.price;
  if(c.disabled)c.checked=false;
  qty.hidden=qty.disabled=!c.checked;
  if(c.checked)chosen++;
  $('small',row).textContent=rub(item.price);
 }
 $('summary span',extras).textContent=chosen?' · '+chosen:'';
 const lines=$('.vf6-lines');
 lines.replaceChildren();
 for(const x of v.lines){
  const line=make('p');
  line.append(make('span','',x.label+' × '+x.qty),make('b','',rub(x.sum)));lines.append(line);
  if(x.detail)lines.append(make('small','',x.detail));
 }
 lines.hidden=!v.lines.length;
 const warn=$('.vf6-warning');
 warn.hidden=v.ok&&!v.estimated;warn.textContent=[v.error,v.warning].filter(Boolean).join(' ');
 $('.vf6-buy small').textContent=v.ok?(v.estimated?'Предварительно':'Итого за заказ'):'Стоимость комплекта';
 $('.vf6-buy strong').textContent=rub(v.total);
 $('[data-buy]').innerHTML=(v.ok||manualItem(v,s))?icon('bag')+'В корзину':'Уточнить';
 const ref=v.doors[0];
 $('.vf6-cost b').textContent=rub(ref.leafPrice);
 $('#vf-code').textContent=ref.code?'Арт. '+ref.code+' · '+ref.label:
   ref.custom?'Размер по замеру':current.p.modelCode+' · '+(fold?'2 × ':'')+ref.label;
 $('.vf6-cost span').textContent=(ref.estimated?'предварительно · ':'')+(ref.leafPrice?(fold?'за створку':'за полотно'):'')+(v.doors.length>1?' · проём 1':'');
}
// One family per model, series and coating. Buttons point directly to catalog rows.
const families=new Map();
for(const x of items){
 const group=JSON.stringify([x.coat,x.series,x.model]);
 if(!families.has(group))families.set(group,new Map());
 const colors=x.colors=families.get(group);
 if(!colors.has(x.color))colors.set(x.color,[]);
 colors.get(x.color).push(x)
}
function renderChoices(item){
 const active=item.colors.get(item.color);
 const focus=variants.contains(document.activeElement)?document.activeElement.dataset.pick:'';
 function choice(x,label,kind){
  const btn=make('button','vf-choice');
  btn.type='button';btn.dataset.pick=kind;btn.dataset.variant=x.id;
  btn.setAttribute('aria-pressed',String(x===item));
  if(kind==='color'){
   const img=make('img');img.alt='';img.width=img.height=26;img.referrerPolicy='no-referrer';
   img.onerror=()=>{img.onerror=null;img.src=x.p.image;img.classList.add('vf-crop')};
   if(x.p.preview)img.style.objectPosition='50% 27%';
   img.src=x.p.swatch;
   btn.append(img)
  }
  btn.append(make('span','',label));
  btn.onclick=()=>{if(current!==x)openDoor(x,true)};
  return btn
 }
 function group(title,buttons){
  const text=make('p','vf-legend',title);
  const el=make('div','vf-choices');
  el.setAttribute('role','group');el.setAttribute('aria-label',title);
  el.append(...buttons);return [text,el]
 }
 const colors=Array.from(item.colors,([color,options])=>{
  const target=options.find(x=>x.design===item.design&&x.p.kind===item.p.kind)
     ||options.find(x=>x.p.kind==='Глухое')||options[0];
  return choice(target,color,'color')
 });
 const types=active.map(x=>choice(x,x.p.kind==='Глухое'?'Глухое':
   (x.p.kind==='Стекло'?'Стекло · ':x.p.kind==='Зеркало'?'Зеркало · ':'')+x.design,'design'));
 variants.replaceChildren(...group('Цвет полотна',colors),...group('Исполнение',types));
 if(item.p.folding){
  const fold=make('button','vf-choice','Складная ER1 · 2 створки');
  fold.type='button';fold.dataset.fold='';fold.setAttribute('aria-controls','vf-mode');
  fold.onclick=()=>{mode.value=mode.value==='folding'?'kit':'folding';update()};
  variants.append(...group('Дополнительная комплектация',[fold]))
 }
 if(focus)$('#vf-options [data-pick="'+focus+'"][aria-pressed=true]')?.focus({preventScroll:true});
 bindFavorite($('#vf-like'),item);
}
// Preserve compatible choices by their meaning, even when the manufacturer changes the order.
function restoreChoices(keep,previous){
 let reset=false;
 for(const d of keep.doors){
  if(!d.custom&&!info.sizes.some(s=>s.size===d.size))reset=true;
  const old=previous.openings.find(o=>o.value===d.opening);
  const next=info.openings.find(o=>o.label===old?.label&&o.leaves===old?.leaves);
  if(!next)reset=true;
  d.opening=next?.value??info.defaultOpening
 }
 for(const key of ['box','casing']){
  const old=previous[key][keep[key]];
  const options=info[key];
  const exact=options.findIndex(o=>o.label===old?.label);
  const shape=label=>[label.match(/\d{3,4}\s*[xх×*].*$/i)?.[0].replace(/[xх×* ]/gi,''),/телескоп/i.test(label),label.match(/«.*?»/)?.[0]].join('|');
  const same=old&&options.filter(o=>shape(o.label)===shape(old.label));
  const index=exact>=0?exact:same?.length===1?options.indexOf(same[0]):-1;
  if(index>=0)keep[key]=index;
  else{if(old&&keep.mode==='leaf')reset=true;delete keep[key]}
 }
 for(const extra of keep.extras){
  const old=previous.extras.find(x=>x.index===+extra.index);
  const next=info.extras.find(x=>x.label===old?.label&&x.price);
  if(!next||info.manual){reset=true;continue}
  const el=$('.vf-extra[data-idx="'+next.index+'"]',extras);
  $('[type=checkbox]',el).checked=true;
  $('[type=number]',el).value=extra.qty;
 }
 return reset
}
let preferredMode;
function openDoor(item,change=false){
 const previous=info,keep=change?snapshot():null;
 const designChanged=change&&item.design!==current.design&&item.color!==current.color;
 if(change&&info.hasKit)preferredMode=keep.mode==='folding'?'kit':keep.mode;
 if(keep?.mode==='folding')keep.doors.forEach((d,i)=>{
  const regular=$('[data-field=sizeIndex]',rows.children[i]).dataset.regular;
  d.size=info.sizes[regular]?.size||d.size
 });
 current=item;info=calc.info(item.p);
 if(!change)preferredMode=info.hasKit?info.mode:'kit';
 const p=item.p;
 picture($('#vf-modal-img'),p);
 picture($('img',peek),p);
 $('b',peek).textContent=item.model;
 $('small',peek).textContent=item.detail;
 peek.setAttribute('aria-label','Увеличить фото · '+p.fullName);
 $('#vf-modal-name').textContent=item.model;
 $('#vf-modal-cat').textContent='ВФД · '+p.series;
 $('#vf-modal-status').textContent=item.detail;
 renderChoices(item);
 const specs=$('#vf-spec');
 specs.hidden=!(p.description||Object.keys(p.specifications||{}).length||p.features?.length);
 if(!change)specs.open=false;
 $('#vf-modal-desc').textContent=p.description||'';
 const dl=$('dl',specs);dl.replaceChildren();
 function spec(key,text){if(text)dl.append(make('dt','',key),make('dd','',text))}
 for(const [k,v] of Object.entries(p.specifications||{}))spec(k,k==='Толщина'&&/^\d+$/.test(v)?v+' мм':v);
 spec('Особенности',(p.features||[]).join(' · '));
 mode.parentElement.hidden=!info.hasKit||!!info.manual;
 $('option[value=folding]',mode)?.remove();
 if(p.folding)mode.add(new Option('Складная ER1 · 2 створки','folding'));
 mode.value=info.hasKit?preferredMode:info.mode;
 if(!change){note.value='';$('.vf6-comment').open=false}
 const list=$('div',extras);list.replaceChildren();
 extras.hidden=!info.extras.length||!!info.manual;if(!change)extras.open=false;
 if(!extras.hidden)for(let x of info.extras){
  const r=make('div','vf-extra'),label=make('label'),c=make('input'),qty=make('input');
  r.dataset.idx=x.index;c.type='checkbox';qty.type='number';qty.min='1';qty.max='99';qty.inputMode='numeric';qty.value='1';
  qty.setAttribute('aria-label','Количество · '+x.label);
  label.append(c,make('span','',x.label),make('small'));r.append(label,qty);list.append(r)
 }
 const reset=keep&&restoreChoices(keep,previous);
 setOptions(box,info.box,keep?.box??info.defaultBox);setOptions(casing,info.casing,keep?.casing??info.defaultCasing);
 rows.replaceChildren();
 if(keep)keep.doors.forEach(add);else add();
 update();
 if(!change){peek.hidden=true;show(modal);panel.scrollTop=summary.scrollTop=0;updatePhoto()}
 else{
  updatePhoto();
  if(designChanged||reset||mode.value!==keep.mode)toast(designChanged?'Для этого цвета доступно другое исполнение. Проверьте выбор.':reset?'Часть параметров недоступна. Проверьте новые значения.':'Способ расчёта изменился. Проверьте состав.',modal)
 }
}
$('[data-add]').onclick=()=>{const r=add();update();r.scrollIntoView({block:'center'});$('[data-field=sizeIndex]',r).focus({preventScroll:true})};
panel.oninput=update;panel.onchange=e=>{if(e.target.dataset.field==='custom'&&e.target.checked)$('.vf6-comment').open=true;update()};
// Сохранённые в корзине комплекты 6.1 могли использовать прежний адрес фотографии.
// Если покупатель выбрал тот же набор, оставляем его прежний идентификатор.
function forCart() {
 const fresh=result.cartItem;
 const items=window.MDPCart.getItems?.() || [];
 if(!items.length||items.some(x=>x.id===fresh.id)) return fresh;
 const p=current.p;
 const previous=items.find(x=>x.sku===fresh.sku && x.price===fresh.price && typeof x.image==='string'
   && x.image.replace('@main/images/', '@daf3631ad524f57cc5f857ad867eea006865edc2/images/')===p.image && x.image!==p.image);
 if(!previous) return fresh;
 const legacy=calc.calculate({...p,image:previous.image},snapshot()).cartItem;
 return legacy&&items.some(x=>x.id===legacy.id && x.image===legacy.image && x.price===legacy.price) ? legacy : fresh;
}

$('[data-buy]').onclick=()=>{
 update();if(!modal.open)return;
 const request=!result.ok&&manualItem(result,snapshot());
 if(!result.ok&&!request){talk(current);return}
 if(!window.MDPCart?.add){toast('Корзина недоступна. Скопируйте расчёт или напишите Александру.');return}
 try{if(window.MDPCart.add(request||forCart())===false)throw Error()}catch{toast('Не удалось добавить. Скопируйте расчёт или напишите Александру.');return}
 modal.close();if(window.MDPCart.open)window.MDPCart.open();else toast('Комплект в корзине');
};

 filter();
 // Previous links carried only the product ID. If this SKU has a retired quote
 // in the basket, ask before starting over. Never mutate or migrate the saved row.
 function review(item,inCart){
  $('[data-retired-name]',legacy).textContent=item.p.fullName.replace(/\s*\|\s*/g,' · ');
  const button=$('[data-old-cart]',legacy);
  button.hidden=!inCart||!window.MDPCart?.open;
  button.onclick=()=>{legacy.close();window.MDPCart.open()};
  $('[data-restart]',legacy).onclick=()=>{legacy.close();openDoor(item)};
  show(legacy);
 }
 const params=new URLSearchParams(location.search);
 const item=byId.get(params.get('vfdoor'));
 if(item){
  const requested=params.get('vfmode');
  const fold=item.p.folding&&requested==='folding';
  const unavailable=['vfmode','vfopening','opening'].some(k=>params.getAll(k).some(opening=>calc.retired({opening})));
  const inCart=window.MDPCart?.getItems?.().some(i=>i.sku===calc.skuFor(item.p)&&calc.retired(i));
  if(unavailable||(!fold&&inCart))review(item,inCart);
  else{
   openDoor(item);
   if(fold){mode.value='folding';update()}
  }
 }
 else if(location.hash==='#mdp-interior-products')$('#mdp-interior-products').scrollIntoView();

 }

async function start(){
   if(!window.VFDCalc)throw Error('ВФД · калькулятор');
   const products = checkCatalog(data);
const root=api.mount(target,"<div id=\"interior-doors-catalog\"><div id=\"vfd6\" class=\"vfx\">\n<svg style=\"position:absolute;width:0;height:0\" aria-hidden=\"true\"><symbol viewBox=\"0 0 24 24\" id=\"vi6-chat\"><path d=\"M19 3a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-6 4V5a2 2 0 0 1 2-2ZM8 9h8m-8 4h5\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"vi6-phone\"><path d=\"M7.5 3h-3A1.5 1.5 0 0 0 3 4.7 18 18 0 0 0 19.3 21a1.5 1.5 0 0 0 1.7-1.5v-3L16 14l-2.1 2.1A15 15 0 0 1 8 10.2L10 8 7.5 3Z\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"vi6-down\"><path d=\"M12 4v16m7-7-7 7-7-7\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"vi6-go\"><path d=\"M5 19 19 5M5 5h14v14\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"vi6-close\"><path d=\"M5 5l14 14M19 5 5 19\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"vi6-copy\"><path d=\"M9 9h12v12H9zM5 15H3V3h12v2\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"vi6-bag\"><path d=\"M4 8h16l1 13H3L4 8Zm4 2V6a4 4 0 0 1 8 0v4\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"vi6-link\"><path d=\"M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2m3 6a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"vi6-heart\"><path d=\"M12 21 3.8 13A6 6 0 1 1 12 4.8 6 6 0 1 1 20.2 13Z\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"vi6-plus\"><path d=\"M12 4v16M4 12h16\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"vi6-trash\"><path d=\"M3 6h18M6 6l1 15h10l1-15M9 6V3h6v3m-5 5v5m4-5v5\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"vi6-zoom\"><path d=\"M4 10V4h6m4 0h6v6m-16 4v6h6m4 0h6v-6\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"vi6-next\"><path d=\"M4 12h16m-7-7 7 7-7 7\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"vi6-search\"><path d=\"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6\"/></symbol></svg>\n<section class=\"vf6-hero\"></section>\n<section id=\"mdp-interior-products\" class=\"vf6-wrap\" aria-labelledby=\"vf6-title\">\n<div class=\"vf6-top\"><div><p class=\"vf6-k\">Восемь серий</p><h2 id=\"vf6-title\">Каталог ВФД</h2></div>\n<nav aria-label=\"Производители дверей\"><a href=\"https://magazin-dveri-i-pola.ru/albero\">ALBERO <svg aria-hidden=\"true\"><use href=\"#vi6-go\"></use></svg></a><a href=\"https://magazin-dveri-i-pola.ru/utdoors\">UTDOORS <svg aria-hidden=\"true\"><use href=\"#vi6-go\"></use></svg></a><a aria-current=\"page\" href=\"#mdp-interior-products\">ВФД</a></nav></div>\n<div class=\"vf6-tools\">\n<label class=\"vf6-search\"><svg aria-hidden=\"true\"><use href=\"#vi6-search\"></use></svg><input id=\"vf-search\" aria-label=\"Поиск по названию или отделке\" type=\"search\" placeholder=\"Модель или цвет\" autocomplete=\"off\"></label>\n<select id=\"vf-series\" aria-label=\"Серия\"><option value=\"\">Все серии</option></select>\n<select id=\"vf-coat\" aria-label=\"Покрытие\"><option value=\"\">Покрытие</option></select>\n<select id=\"vf-color\" aria-label=\"Цвет полотна\"><option value=\"\">Цвет</option></select>\n<select id=\"vf-type\" aria-label=\"Стекло или декор\"><option value=\"\">Исполнение</option></select>\n<button class=\"vf6-saved\" aria-pressed=\"false\" aria-label=\"Избранное\" title=\"Избранное\"><svg aria-hidden=\"true\"><use href=\"#vi6-heart\"></use></svg><span>0</span></button>\n</div>\n<div class=\"vf6-meta\"><div><span id=\"vf-count\" role=\"status\">Загружаем каталог…</span></div>\n<button class=\"vf6-quiet vf6-reset\" hidden>Сбросить <svg aria-hidden=\"true\"><use href=\"#vi6-close\"></use></svg></button>\n<select aria-label=\"Сортировка\" id=\"vf-sort\"><option value=\"\">Рекомендуем</option><option value=\"hit\">Сначала хиты</option><option value=\"cheap\">Сначала дешевле</option><option value=\"expensive\">Сначала дороже</option><option value=\"name\">По названию</option></select></div>\n<p id=\"vf-applied\" hidden></p><div id=\"vf-grid\"></div>\n<div class=\"vf6-tail\" hidden><div class=\"vf-page\"><button class=\"vf6-btn vf6-dark\" id=\"vf-prev\" aria-label=\"Предыдущая страница\"><svg aria-hidden=\"true\"><use href=\"#vi6-next\"></use></svg></button><select aria-label=\"Страница каталога\" id=\"vf-page\"></select><button class=\"vf6-btn vf6-dark\" id=\"vf-next\" aria-label=\"Следующая страница\"><svg aria-hidden=\"true\"><use href=\"#vi6-next\"></use></svg></button></div><a class=\"vf6-quiet\" href=\"#mdp-interior-products\">К фильтрам <svg aria-hidden=\"true\"><use href=\"#vi6-down\"></use></svg></a></div>\n<noscript>Включите JavaScript или <a href=\"tel:+79168371959\">позвоните Александру</a>.</noscript>\n</section>\n<dialog class=\"vf-dialog\" id=\"vf-modal\" aria-labelledby=\"vf-modal-name\">\n<button class=\"vf6-x\" aria-label=\"Закрыть карточку\" autofocus data-exit><svg aria-hidden=\"true\"><use href=\"#vi6-close\"></use></svg></button>\n<div class=\"vf-pin\"><button type=\"button\" class=\"vf-peek\" aria-label=\"Увеличить фото выбранной двери\" hidden><img alt=\"\"><span><b></b><small></small></span><svg aria-hidden=\"true\"><use href=\"#vi6-zoom\"></use></svg></button></div><div class=\"vf6-sheet\"><div class=\"vf6-summary\">\n<button class=\"vf6-photo\" aria-label=\"Увеличить фотографию\"><img id=\"vf-modal-img\" alt=\"\"><i><svg aria-hidden=\"true\"><use href=\"#vi6-zoom\"></use></svg></i></button>\n<div class=\"vf6-info\"><p id=\"vf-modal-cat\" class=\"vf6-k\"></p><h2 id=\"vf-modal-name\"></h2>\n<p id=\"vf-modal-status\"></p><div class=\"vf6-cost\"><b></b> <span>за полотно</span></div>\n<div class=\"vf-code-line\"><span id=\"vf-code\" aria-live=\"polite\"></span><button type=\"button\" class=\"vf6-fav\" id=\"vf-like\" title=\"Избранное\"></button></div>\n<div id=\"vf-options\"></div>\n<details id=\"vf-spec\"><summary>Характеристики</summary><p id=\"vf-modal-desc\"></p><dl></dl></details>\n<div class=\"vf6-inline\"><button class=\"vf6-quiet\" data-share><svg aria-hidden=\"true\"><use href=\"#vi6-link\"></use></svg> Ссылка</button><a class=\"vf6-quiet\" href=\"tel:+79168371959\"><svg aria-hidden=\"true\"><use href=\"#vi6-phone\"></use></svg> Позвонить</a><button class=\"vf6-quiet\" data-talk><svg aria-hidden=\"true\"><use href=\"#vi6-chat\"></use></svg> Написать</button></div></div>\n</div>\n<section id=\"vf-door-calc\"><h3>Расчёт комплекта</h3>\n<label class=\"vf-mode\">Комплектация<select id=\"vf-mode\"><option value=\"kit\">Готовый комплект</option><option value=\"leaf\">По отдельным позициям</option></select></label>\n<p class=\"vf6-guide\"></p>\n<div id=\"vf6-doors\"></div>\n<button class=\"vf6-btn vf6-more\" data-add><svg aria-hidden=\"true\"><use href=\"#vi6-plus\"></use></svg> Добавить проём</button>\n<div class=\"vf6-trim\">\n<label>Коробка<select id=\"vf6-box\"></select><small></small></label>\n<label>Наличник<select id=\"vf6-case\"></select><small></small></label>\n<p class=\"vf6-sub\">Цена указана за одну планку. На один проём уходит 2,5 планки коробки. Количество округляется вверх для всего заказа.</p></div>\n<details id=\"vf-extras\"><summary>Дополнительная фурнитура <span></span></summary><div></div></details><div class=\"vf6-lines\"></div><p class=\"vf6-warning\" role=\"status\" hidden></p>\n<details class=\"vf6-comment\"><summary>Комментарий к расчёту</summary><textarea id=\"vf6-note\" placeholder=\"Размеры, цвет или пожелания по заказу\" aria-label=\"Комментарий к расчёту\" maxlength=\"500\"></textarea></details>\n<p class=\"vf6-sub\">В сумму входят только указанные позиции. Доставка и монтаж рассчитываются отдельно.</p>\n<div class=\"vf6-inline\"><button class=\"vf6-quiet\" data-copy><svg aria-hidden=\"true\"><use href=\"#vi6-copy\"></use></svg> Скопировать</button><button class=\"vf6-quiet\" data-talk><svg aria-hidden=\"true\"><use href=\"#vi6-chat\"></use></svg> Обсудить</button><button class=\"vf6-quiet\" data-cart><svg aria-hidden=\"true\"><use href=\"#vi6-bag\"></use></svg> Корзина</button></div>\n<div class=\"vf6-buy\"><div aria-live=\"polite\"><small>Итого</small><strong></strong></div><button class=\"vf6-btn vf6-gold\" data-buy><svg aria-hidden=\"true\"><use href=\"#vi6-bag\"></use></svg> В корзину</button></div>\n</section></div></dialog>\n<template id=\"vf6-row\"><fieldset>\n<div class=\"vf6-pair\"><b></b><button aria-label=\"Удалить проём\" class=\"vf6-quiet\" data-delete><svg aria-hidden=\"true\"><use href=\"#vi6-trash\"></use></svg> Удалить</button></div>\n<div class=\"vf6-fields\">\n<label>Полотно<select data-field=\"sizeIndex\"></select></label>\n<label>Толщина стены, мм<input type=\"number\" min=\"50\" max=\"600\" inputmode=\"numeric\" step=\"1\" data-field=\"wall\" value=\"100\"></label>\n<label class=\"vf-open\">Открывание<select data-field=\"opening\"></select></label><label class=\"vf-sides\">Наличник<select data-field=\"sides\"><option value=\"2\">С двух сторон</option><option value=\"1\">С одной стороны</option><option value=\"0\">Без наличника</option></select></label>\n</div>\n<div class=\"vf6-check\"><label><input type=\"checkbox\" data-field=\"custom\">Нестандартный размер</label><label><input type=\"checkbox\" data-field=\"noDobor\">Без добора</label></div>\n<div class=\"vf6-hint\"></div></fieldset></template>\n<dialog class=\"vf-dialog\" id=\"vf6-view\" aria-label=\"Увеличенное фото двери\"><button class=\"vf6-x\" data-exit aria-label=\"Закрыть фото\" autofocus><svg aria-hidden=\"true\"><use href=\"#vi6-close\"></use></svg></button><img alt=\"\"></dialog>\n<dialog class=\"vf-dialog\" id=\"vf-legacy\" aria-labelledby=\"vf-legacy-name\" aria-describedby=\"vf-legacy-note\">\n<div class=\"vf-cap\"><button type=\"button\" class=\"vf6-x\" data-exit aria-label=\"Закрыть\" autofocus><svg aria-hidden=\"true\"><use href=\"#vi6-close\"></use></svg></button><h3 id=\"vf-legacy-name\">Прежний расчёт</h3></div>\n<strong data-retired-name></strong>\n<p class=\"vf6-sub\" id=\"vf-legacy-note\">Эта комплектация больше не рассчитывается в каталоге ВФД. Сохранённые позиции в корзине не изменились. Можно начать новый расчёт для этой двери.</p>\n<button type=\"button\" class=\"vf6-btn vf6-dark\" data-restart>Начать новый расчёт</button>\n<button type=\"button\" class=\"vf6-quiet\" data-old-cart hidden>Открыть корзину</button>\n</dialog>\n<dialog class=\"vf-dialog\" id=\"vf6-contact\" aria-labelledby=\"vf6-contact-name\"><div class=\"vf-cap\">\n<button class=\"vf6-x\" data-exit aria-label=\"Закрыть контакты\" autofocus><svg aria-hidden=\"true\"><use href=\"#vi6-close\"></use></svg></button><h3 id=\"vf6-contact-name\">Чат с Александром</h3></div><p class=\"vf6-sub\"></p>\n<a id=\"vf6-tg\" target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://t.me/Van_Aleksandr_Z\">Telegram <svg aria-hidden=\"true\"><use href=\"#vi6-go\"></use></svg></a>\n<a id=\"vf6-max\" target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://max.ru/u/f9LHodD0cOJnULMDpP8cQ94MxKoKKh0OWurhBWiEcGwXCg6Bmn4XB3pjXRQ\">MAX <svg aria-hidden=\"true\"><use href=\"#vi6-go\"></use></svg></a>\n<a id=\"vf6-vk\" target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://vk.ru/van.aleksandr\">ВКонтакте <svg aria-hidden=\"true\"><use href=\"#vi6-go\"></use></svg></a>\n<a href=\"tel:+79168371959\">8 916 837-19-59 <svg aria-hidden=\"true\"><use href=\"#vi6-phone\"></use></svg></a>\n<details><summary>Текст для сообщения</summary><textarea aria-label=\"Текст сообщения\" readonly></textarea></details>\n<button class=\"vf6-btn vf6-dark\" data-copy><svg aria-hidden=\"true\"><use href=\"#vi6-copy\"></use></svg> Скопировать текст</button>\n</dialog>\n</div>\n</div>\n","@font-face{font-family: 'MDP VF';font-style: italic;font-weight: 500;font-display: swap;src: url(https://fonts.gstatic.com/s/playfairdisplay/v40/nuFRD-vYSZviVYUb_rj3ij__anPXDTnCjmHKM4nYO7KN_pqTbtY.ttf) format('truetype')}@font-face{font-family: 'MDP VF';font-style: normal;font-weight: 500;font-display: swap;src: url(https://fonts.gstatic.com/s/playfairdisplay/v40/nuFvD-vYSZviVYUb_rj3ij__anPXJzDwcbmjWBN2PKd3vUDQ.ttf) format('truetype')}#vfd6{--ink:#110e09;--muted:#665d52;--line:#ded5c7;--ivory:#fffbf4;--h:\"MDP VF\",Georgia,serif;--gold:#ffda8b;font:16px/1.45 Arial,\"DejaVu Sans\",sans-serif;color:var(--ink);background:var(--ivory);letter-spacing:normal;text-align:left;overflow-wrap:anywhere;-webkit-text-size-adjust:100%}.vfx,.vfx *{box-sizing:border-box}.vfx [hidden],.vfx dialog:not([open]){display:none!important}.vfx :is(h1,h2,h3,p,fieldset){margin:0;padding:0;border:0}#vfd6 :is(a,button){padding:0;background:none;color:inherit;text-decoration:none!important;touch-action:manipulation;cursor:pointer;border:none;font:inherit}.vfx :is(input,textarea,select){background:white;font:inherit;color:var(--ink);min-width:0;width:100%;border:1px solid var(--line);border-radius:13px;height:46px;padding:0 12px}.vfx textarea{min-height:100px;padding:12px;resize:vertical}.vfx select{cursor:pointer;white-space:nowrap;text-overflow:ellipsis}.vfx :focus-visible{outline:3px solid #a17228;outline-offset:3px}.vfx svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round;flex:none;display:block}.vfx .vf6-sr{position:absolute;height:1px;width:1px;overflow:hidden;clip-path:inset(50%)}.vfx .vf6-hero{position:relative;display:block;height:clamp(485px,43vw,740px);background:#201710!important;overflow:hidden}.vfx .vf6-hero img{width:100%;height:100%;display:block;object-fit:cover;object-position:50% 49%}@media(min-width:1800px){.vfx .vf6-hero{height:39vw}}.vfx .vf6-hero:after{content:\"\";position:absolute;inset:0;background:linear-gradient(#0a07045c,transparent 28%,transparent 72%,#1009034f)}#vfd6 :is(.vf6-btn,.vf6-quiet,.vf6-saved,.vf6-x,.vf6-fav){display:inline-flex;align-items:center;justify-content:center;gap:10px;font:600 15px/1.25 Arial,\"DejaVu Sans\",sans-serif;min-height:44px;border-radius:60px}#vfd6 .vf6-btn{min-height:50px;padding:12px 22px;transition:filter .2s,transform .2s}#vfd6 .vf6-dark{color:white;background:var(--ink)}#vfd6 .vf6-gold{background:linear-gradient(115deg,#ffe6a1,#efbf65 78%,#f7d583);color:#110e09}#vfd6 .vf6-hero .vf6-btn{position:absolute;z-index:1;bottom:10%;left:27%;transform:translateX(-50%);padding-inline:26px}.vfx .vf6-wrap{width:min(1216px,90%);margin:auto;padding:clamp(40px,4.6vw,72px) 0 64px;scroll-margin-top:var(--mdp-header-height,94px)}.vfx :is(.vf6-top,.vf6-tools,.vf6-meta,.vf6-pair,.vf6-buy,.vf6-inline),.vfx .vf6-lines p{display:flex;align-items:center;justify-content:space-between;gap:12px}.vfx .vf6-k{display:flex;align-items:center;gap:10px;font:bold 11px/1.4 Arial,\"DejaVu Sans\",sans-serif;text-transform:uppercase;letter-spacing:.14em;color:#815614}.vfx .vf6-k:before{content:\"\";height:1px;width:32px;background:currentColor}.vfx :is(h2,h3){font:500 clamp(40px,3.6vw,60px)/1.14 var(--h);letter-spacing:-.042em;margin-top:12px}.vfx nav{display:flex;background:#f4ede0;padding:5px;border-radius:45px}#vfd6 nav a{display:flex;align-items:center;justify-content:center;gap:6px;min-height:44px;border-radius:50px;font-weight:bold;font-size:13px;padding:8px 18px}#vfd6 nav a[aria-current]{background:var(--ink);color:var(--gold)}.vfx nav svg,.vfx .vf6-meta svg{width:15px;height:15px}.vfx .vf6-tools{display:grid;grid-template-columns:1.55fr 1.05fr 1fr 1.12fr 1.12fr auto;margin:32px 0 13px}.vfx .vf6-search{position:relative;display:block;min-width:0}.vfx .vf6-search svg{position:absolute;left:15px;top:15px;color:var(--muted)}.vfx .vf6-tools :is(select,input),#vfd6 .vf6-saved{height:50px;border-radius:32px;padding:0 15px;font-size:15px}#vfd6 .vf6-search input{padding-left:45px}#vfd6 .vf6-saved{border:1px solid var(--line);background:white;gap:7px;min-width:74px}#vfd6 .vf6-saved[aria-pressed=true]{color:var(--gold);background:var(--ink)}.vfx .vf6-meta{min-height:44px;margin-bottom:12px;color:var(--muted);font-size:14px}#vfd6 .vf6-quiet{font-size:14px;color:#76490b;gap:6px}.vfx #vf-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:36px 20px}.vfx article{position:relative;display:flex;flex-direction:column;min-width:0}#vfd6 .vf6-tile{position:relative;display:flex;flex-direction:column;text-align:left;flex:1;width:100%;border-radius:22px}.vfx :is(.vf6-stage,.vf6-photo){display:grid;place-items:center;position:relative;isolation:isolate;overflow:hidden;width:100%;border-radius:22px;aspect-ratio:1/1.2;background:radial-gradient(ellipse at 42% 45%,#fffdfa,#eee7da 95%)!important}.vfx .vf6-stage img,.vfx .vf6-photo img{width:88%;height:83%;object-fit:contain;position:absolute;bottom:6%;filter:drop-shadow(7px 8px 7px #3b240f25);transition:transform .32s ease}.vfx .vf6-stock{display:flex;align-items:center;gap:6px;font-size:12px;color:#503914;position:absolute;top:14px;left:15px}.vfx .vf6-stock:before{content:\"\";border-radius:50%;width:7px;height:7px;background:#a17638}.vfx .vf6-now:before{background:#408055}#vfd6 .vf6-fav{position:absolute;right:7px;top:4px;width:44px;background:#fffdf6de;color:#67461a}.vfx [aria-pressed=true] svg{fill:currentColor}.vfx .vf6-series{color:#875812;font:bold 10px/1.4 Arial,\"DejaVu Sans\",sans-serif;letter-spacing:.14em;text-transform:uppercase;margin-top:18px}.vfx .vf6-name{font:500 clamp(17px,1.22vw,20px)/1.32 Arial,\"DejaVu Sans\",sans-serif;margin:6px 0 12px;text-wrap:pretty}.vfx .vf6-price{font-size:20px;font-weight:700;letter-spacing:-.025em;margin-top:auto}.vfx .vf6-cta{margin-top:14px;border:1px solid #c8ae81;display:flex;align-items:center;justify-content:center;gap:12px;min-height:46px;border-radius:60px;width:100%;font-size:14px;font-weight:600;transition:background .18s}.vfx .vf6-cta svg{width:17px}.vfx .vf6-empty{grid-column:1/-1;text-align:center;padding:56px 10px;font-size:18px}.vfx .vf6-tail{margin-top:40px;display:grid;justify-items:center;gap:10px;font-size:14px;color:var(--muted)}.vfx .vf6-tail a svg{transform:rotate(180deg)}html:has(#vfd6 dialog[open]){overflow:hidden!important}.vfx dialog{position:fixed;inset:0;margin:auto;padding:0;max-width:none;max-height:92vh;max-height:92dvh;border:0;background:var(--ivory);color:inherit;border-radius:28px;overscroll-behavior:contain}.vfx dialog::backdrop{background:#090704c7;backdrop-filter:blur(5px)}#vfd6 .vf6-x{position:absolute;right:12px;top:12px;z-index:4;width:44px;background:#120d08;color:white;box-shadow:0 2px 14px #0002}.vfx #vf-modal{width:min(1160px,96%)}.vf6-sheet{display:grid;grid-template-columns:.92fr 1.08fr}.vfx .vf6-summary,#vf-door-calc{scroll-padding-bottom:102px;padding:32px;max-height:92vh;max-height:92dvh;overflow:auto;scrollbar-width:thin}.vfx .vf6-summary{background:#f5eee3}#vfd6 .vf6-photo{height:clamp(255px,46vh,520px);aspect-ratio:auto;cursor:zoom-in;background:radial-gradient(#fffdf9,#eae0d2)!important}.vfx .vf6-photo img{height:90%}.vfx .vf6-photo i{position:absolute;bottom:14px;right:14px;padding:12px;border-radius:50%;background:white}.vfx .vf6-info{padding-top:23px}.vfx dialog h2,.vfx h3{font-size:clamp(27px,2.4vw,36px);margin:8px 0 14px}.vfx #vf-modal-status,.vfx .vf6-guide,.vfx .vf6-sub,.vfx #vf-modal-desc,.vfx .vf6-hint{color:var(--muted);font-size:14px;line-height:1.5}.vfx .vf6-cost{margin:8px 0 12px;font-size:14px}.vfx .vf6-cost b{font-size:23px;margin-right:4px}.vfx .vf6-inline{justify-content:start;flex-wrap:wrap;gap:0 20px;margin-top:10px}.vfx .vf6-inline svg{width:17px}#vf-door-calc{padding-bottom:0}.vfx h3{padding-right:34px}.vfx fieldset{border:1px solid var(--line);background:#fffdfa;border-radius:19px;padding:18px;margin:17px 0;min-width:0}.vfx .vf6-pair{height:29px;margin-bottom:14px}.vfx .vf6-fields{display:grid;grid-template-columns:1fr 1fr;gap:10px}.vfx #vf-modal label{display:block;font:600 13px/1.4 Arial,\"DejaVu Sans\",sans-serif;min-width:0}.vfx #vf-modal :is(select,input:not([type=checkbox])){display:block;font:400 15px Arial,\"DejaVu Sans\",sans-serif;margin-top:6px;padding:0 8px}.vfx .vf6-fields select:disabled{opacity:.55}.vfx .vf6-check{display:flex;gap:12px 18px;flex-wrap:wrap;margin:15px 0}#vfd6 .vf6-check label{display:flex;align-items:center;gap:8px;cursor:pointer;font-weight:400}.vfx input[type=checkbox]{width:19px;height:19px;margin:0;accent-color:#6e4a18}.vfx .vf6-hint{font-size:13px;color:#695021}#vfd6 .vf6-more{border:1px dashed #ac8b52;width:100%;margin-bottom:20px;font-size:14px}.vfx .vf6-trim small{display:none;margin-top:5px;font:400 13px/1.4 Arial,sans-serif;color:var(--muted)}.vfx .vf6-trim{display:grid;gap:12px}.vfx .vf6-sub{font-size:13px}.vfx .vf6-lines{border-top:1px solid var(--line);padding-top:14px;margin:18px 0 6px}.vfx .vf6-lines p{font-size:14px;padding:5px 0}.vfx .vf6-lines b,.vfx .vf6-price,.vfx .vf6-buy strong{white-space:nowrap}.vfx .vf6-warning{padding:14px;background:#ffedc7;border-radius:14px;color:#6b3906;font-size:14px}.vfx details{margin:14px 0;font-size:14px}.vfx summary{padding:8px 0;cursor:pointer;font-weight:bold}.vfx .vf6-buy{position:sticky;bottom:0;padding:17px 0 calc(17px + env(safe-area-inset-bottom));background:var(--ivory);border-top:1px solid var(--line);margin-top:12px}.vfx .vf6-buy strong{display:block;font-size:22px;line-height:1.1}.vfx .vf6-buy small{display:block;color:var(--muted);margin-bottom:3px}.vfx #vf6-contact{padding:32px;width:min(440px,94%)}#vfd6 #vf6-contact a{display:flex;align-items:center;justify-content:space-between;min-height:54px;border-bottom:1px solid var(--line)}.vfx #vf6-contact .vf6-btn{width:100%}.vfx #vf6-view{background:#fffcf8;width:min(800px,95%)}.vfx #vf6-view img{display:block;height:90vh;height:90dvh;width:100%;object-fit:contain}.vfx .vf6-toast{position:fixed;bottom:12vh;left:50%;transform:translateX(-50%);z-index:20;background:#100c05;color:white;padding:13px 22px;border-radius:20px;font-size:14px;width:max-content;max-width:90%;pointer-events:none}@media(hover:hover){#vfd6 .vf6-btn:hover{filter:brightness(1.13)}.vfx .vf6-tile:hover img{transform:scale(1.045)}.vfx .vf6-tile:hover .vf6-cta{background:#ffdf9a;border-color:#efbb55}#vfd6 :is(.vf6-quiet,nav a):hover{text-decoration:underline!important;text-underline-offset:5px}}@media(max-width:1110px){.vfx #vf-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.vfx .vf6-tools{grid-template-columns:1.3fr 1fr 1fr 1fr 1fr 1fr auto;gap:8px}.vfx .vf6-wrap{width:91%}.vfx .vf6-summary,#vf-door-calc{padding-inline:20px}.vfx fieldset{padding:14px}.vfx .vf6-trim small{display:block}.vfx .vf6-fields{grid-template-columns:1fr 1fr}.vfx .vf6-fields label:last-child{grid-column:1/-1}}@media(max-width:950px){.vfx .vf6-tools{grid-template-columns:1fr 1fr 1fr 1fr auto}.vfx .vf6-search{grid-column:1/-1}.vfx .vf6-top{align-items:start;flex-direction:column-reverse;gap:28px}.vfx .vf6-top nav{align-self:center}.vfx .vf6-hero img{object-position:32% 50%}}@media(max-width:820px){.vfx #vf-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.vfx .vf6-sheet{display:block}.vfx .vf6-summary,#vf-door-calc{max-height:none;overflow:visible;padding:22px}#vf-door-calc{padding-bottom:0}#vfd6 #vf-modal>.vf6-x{position:sticky;float:right;margin:9px 10px -54px 0;top:10px}.vfx #vf-modal{scroll-padding:56px 0 94px;max-height:95vh;max-height:95dvh}.vfx #vf-modal textarea{font-size:16px}.vfx #vf-modal :is(input:not([type=checkbox]),select){font-size:16px!important}.vfx .vf6-wrap{padding-top:22px}}@media(max-width:720px){.vfx .vf6-hero{height:clamp(490px,138vw,715px)}#vfd6 .vf6-hero .vf6-btn{display:none}.vfx .vf6-hero img{object-position:50% 50%}.vfx .vf6-wrap{width:90%}#vfd6 nav a{font-size:12px;padding:8px 14px}.vfx .vf6-tools{grid-template-columns:1fr 1fr;gap:8px;margin:22px 0 12px}.vfx .vf6-search{grid-column:1/-1;grid-row:1;margin-right:82px}#vfd6 .vf6-saved{grid-column:2;grid-row:1;justify-self:end;height:46px;padding:0 10px}#vfd6 .vf6-tools :is(input,select){font-size:16px;height:46px}#vfd6 .vf6-tools select{font-size:14px;padding:0 10px}.vfx .vf6-search svg{top:13px}#vfd6 #vf-sort{grid-column:1/-1}.vfx #vf-grid{gap:26px 13px}.vfx .vf6-meta{font-size:13px;gap:4px;margin-bottom:14px}#vfd6 .vf6-meta .vf6-quiet{font-size:12px}.vfx .vf6-stage{border-radius:17px;aspect-ratio:1/1.52}.vfx .vf6-stage img{height:77%;bottom:5%}.vfx .vf6-stock{font-size:11px;top:13px;left:10px;gap:4px}#vfd6 .vf6-fav{right:1px;top:0;width:40px;min-height:40px;background:transparent}.vfx .vf6-fav svg{width:18px}.vfx .vf6-name{font-size:15px;margin-top:4px}.vfx .vf6-price{font-size:clamp(15px,4.2vw,19px)}.vfx .vf6-cta{font-size:13px;gap:6px}.vfx .vf6-series{font-size:9px;margin-top:14px}.vfx h2{font-size:clamp(31px,8.35vw,43px)}#vfd6 .vf6-search input{padding-left:42px}.vfx .vf6-summary,#vf-door-calc,.vfx #vf6-contact{padding-inline:16px}#vfd6 .vf6-photo{height:clamp(210px,35vh,300px)}.vfx .vf6-info{padding-top:18px}.vfx .vf6-buy strong{font-size:18px}#vfd6 [data-buy]{font-size:14px;padding:10px 15px;gap:6px}}@media(max-width:380px){#vfd6 nav a{padding:6px 10px}.vfx .vf6-name{font-size:14px}.vfx .vf6-inline{gap:0 12px}.vfx .vf6-buy{gap:5px}.vfx .vf6-buy strong{font-size:16px}.vfx .vf6-search input::placeholder{font-size:14px}#vfd6 [data-buy]{padding:10px 13px}.vfx .vf6-buy svg{display:none}#vfd6 .vf6-fav{width:36px}}@media(prefers-reduced-motion:reduce){.vfx *{transition:none!important}}#vfd6 .vf6-hero{isolation:isolate;--edge:var(--mdp-header-height,82px);--shift:max(0px,calc(var(--edge) + 17px - 4.2vw));background:#130e0a!important}#vfd6 .vf6-hero img{object-position:39% var(--shift)}#vfd6 .vf6-hero:after{background:linear-gradient(#130e0a var(--shift),transparent calc(var(--shift) + 4.1vw)),radial-gradient(ellipse 42% 42% at 38% 60%,#130905af,transparent),linear-gradient(transparent 62%,#12090357)}.vf-hero-inner{position:absolute;top:calc(var(--shift) + max(15.75vw,145px));left:38.5%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;text-align:center;z-index:1;width:54%;text-shadow:0 2px 12px #10090599}#vfd6 h1{font:500 clamp(27px,2.88vw,78px)/1.1 var(--h);color:#fffaf0;letter-spacing:-.043em}#vfd6 em{font-weight:500;color:#ffdd9b}#vfd6 .vf-hero-inner p{font-size:clamp(14px,1.15vw,22px);line-height:1.45;color:#fff4e2;max-width:23em;text-wrap:balance;margin:clamp(12px,1vw,22px) 0 clamp(20px,1.7vw,34px)}#vfd6 .vf6-hero .vf6-btn{position:static;transform:none;display:inline-flex;gap:15px;min-height:54px;text-shadow:none}#vfd6 .vf6-tools select{padding-inline:13px;font-size:14px}#vfd6 .vf6-meta{gap:20px}#vfd6 .vf6-meta>div{margin-right:auto}#vfd6 #vf-sort{width:auto;height:44px;background:transparent;border:0;padding:0 6px;font-size:14px;color:var(--ink);font-weight:600;grid-column:auto}#vfd6 .vf6-reset{flex-shrink:0}#vfd6 .vf6-name{font-weight:600;margin:6px 0 4px;line-height:1.28}.vf-tone{font-size:14px;line-height:1.45;margin-bottom:16px;color:#62584a}#vfd6 .vf6-stock{border-radius:22px;font-weight:600;color:#785019;letter-spacing:.05em}#vfd6 .vf6-stock:before{background:#c2903c}#vfd6 .vf6-cta{width:calc(100% - 53px);margin-top:12px}#vfd6 .vf-chat{position:absolute;right:0;bottom:0;height:46px;width:46px;border:1px solid #c8ae81;border-radius:50%;display:grid;place-items:center}#vfd6 .vf-chat:hover,#vfd6 .vf6-fav:hover{background:#ffe5a7}#vfd6 .vf6-empty{font-size:16px}.vf-page{display:flex;align-items:center;gap:12px}#vfd6 .vf-page button{min-height:46px;padding:0;width:46px}#vfd6 .vf-page button:disabled{opacity:.35;cursor:default}#vfd6 #vf-prev svg{transform:rotate(180deg)}#vfd6 #vf-page{border-radius:38px;font-size:15px;width:120px;padding:0 16px}#vfd6 .vf6-sheet{grid-template-columns:minmax(0, .92fr) minmax(0,1.08fr)}#vfd6 #vf-modal h2{margin-bottom:6px}#vfd6 #vf-modal-status{font-size:15px}#vfd6 .vf6-summary{background:#f6f0e5}#vfd6 .vf6-fields{grid-template-columns:1fr 1fr}#vfd6 .vf6-fields label:last-child,#vfd6 .vf-open{grid-column:1/-1}#vfd6 .vf6-trim small{display:block;color:#675d50}#vfd6 .vf6-guide{margin-top:10px;font-size:13px}#vfd6 .vf-mode{margin-top:20px}#vfd6 .vf-pick{margin-top:16px}#vfd6 #vf-spec{margin-bottom:0}#vfd6 #vf-spec dl{margin:8px 0}#vfd6 #vf-spec dt{font-weight:bold;font-size:13px;margin:12px 0 3px}#vfd6 #vf-spec dd{color:#5d5040;font-size:14px;line-height:1.45;margin:0}#vfd6 #vf-extras{margin:0 0 14px}#vfd6 #vf-extras summary{padding:12px 0}#vfd6 #vf-extras>div{max-height:min(36vh,340px);overflow:auto;padding-right:6px;scrollbar-width:thin}#vfd6 .vf-extra{padding:12px 0;display:flex;align-items:center;gap:10px;border-top:1px solid var(--line)}#vfd6 .vf-extra label{flex:1;display:grid;align-items:center;grid-template-columns:20px 1fr;gap:3px 10px;font-weight:400;cursor:pointer}#vfd6 .vf-extra input[type=checkbox]{grid-row:span 2}#vfd6 .vf-extra small{display:block;font-size:13px;color:#7a5115;font-weight:bold}#vfd6 .vf-extra input[type=number]{width:65px;margin:0}#vfd6 .vf6-lines small{display:block;color:var(--muted);font-size:12px;padding-bottom:7px;line-height:1.4}#vfd6 .vf6-lines b{flex-shrink:0}#vfd6 .vf6-modal-desc{white-space:pre-line}#vfd6 .vf6-inline{gap:0 18px}#vfd6 .vf6-inline .vf6-quiet{font-size:13px}#vfd6 .vf-price-note{color:var(--muted);font-size:13px}@media(min-width:951px) and (max-width:1150px){#vfd6 .vf6-tools{grid-template-columns:1.42fr 1fr 1fr 1fr 1.15fr auto;gap:6px}#vfd6 .vf6-tools select{padding:0 8px}#vfd6 .vf6-search input{font-size:14px}}@media(max-width:950px){#vfd6 .vf6-tools{grid-template-columns:1fr 1fr 1fr 1fr auto}#vfd6 .vf6-top{gap:18px}}@media(max-width:720px){#vfd6 .vf6-hero{--shift:calc(var(--edge) + 16px - 23vw)}#vfd6 .vf6-hero img{object-position:50% var(--shift)}#vfd6 .vf6-hero:after{background:linear-gradient(#130e0a max(0px,var(--shift)),transparent 16%,transparent 42%,#170b03cc 74%,#0b0703f5)}.vf-hero-inner{inset:auto 0 clamp(22px,6.6vw,34px);transform:none;width:100%;padding:0 14px}#vfd6 .vf-hero-inner p{font-size:clamp(13px,3.6vw,17px);margin:12px 0 20px}#vfd6 h1{font-size:clamp(27px,8.35vw,42px);text-wrap:balance}#vfd6 .vf6-hero .vf6-btn{min-height:47px;font-size:14px}#vfd6 .vf6-tools{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}#vfd6 .vf6-tools select{padding:0 8px;font-size:14px}#vfd6 .vf6-meta{gap:0 8px;display:grid;grid-template-columns:1fr auto;min-height:44px;margin-bottom:10px}#vfd6 .vf6-meta>div{display:contents}#vfd6 #vf-sort{grid-column:2;grid-row:1;max-width:148px;font-size:13px;padding:0}#vfd6 .vf6-reset{grid-column:1/-1;grid-row:2;justify-self:start}#vfd6 .vf6-cta{width:calc(100% - 48px);margin-top:9px;min-height:44px}#vfd6 .vf-chat{width:42px;height:44px}#vfd6 .vf-chat:hover{background:#ffdf9a}#vfd6 .vf-chat svg{width:17px}.vf-tone{font-size:13px;margin-bottom:10px}#vfd6 .vf6-fields{gap:8px}#vfd6 .vf6-inline{gap:0 12px}#vfd6 .vf6-inline .vf6-quiet{font-size:12px}#vfd6 .vf6-stock{font-size:11px}#vfd6 .vf6-buy small{font-size:12px}#vfd6 .vf6-fields label{font-size:12px}}@media(max-width:420px){#vfd6 .vf6-cta svg{display:none}}@media(max-width:375px){#vfd6 .vf6-fields label:nth-child(2){font-size:11px}#vfd6 .vf6-cta{font-size:12px}#vfd6 .vf6-inline{gap:0 10px}#vfd6 .vf6-inline svg{width:14px}}@media(min-width:660px) and (max-width:720px){.vf-hero-inner{bottom:22px}#vfd6 .vf-hero-inner p{margin:8px 0 14px}}#vfd6 #vf-applied{margin:0 0 16px;font-size:13px;font-weight:600;color:#74470c;line-height:1.55}#vfd6 .vf-pin{position:sticky;top:0;height:0;z-index:3;pointer-events:none}#vfd6 .vf6-summary>.vf-pin{margin-inline:-32px}#vfd6 .vf-peek{display:flex;width:100%;height:78px;align-items:center;text-align:left;gap:12px;padding:8px 18px;background:#fffaf2;box-shadow:0 3px 14px #2b1c0c18;border-bottom:1px solid var(--line);pointer-events:auto}#vfd6 .vf-peek img{height:100%;width:41px;object-fit:contain;flex:none}#vfd6 .vf-peek span{flex:1;min-width:0}#vfd6 .vf-peek b{display:block;font-size:15px;line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#vfd6 .vf-peek small{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;margin-top:3px;font-size:12px;line-height:1.3;color:#665641}#vfd6 .vf-peek svg{width:16px;color:#946d32}#vfd6 .vf6-summary{scroll-padding-top:88px}#vfd6 #vf6-contact{padding-top:0;scroll-padding-top:72px}#vfd6 #vf6-contact h3{margin:0;padding:0;font-size:clamp(22px,6.7vw,28px)}#vfd6 .vf-cap{position:sticky;top:0;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:68px;background:var(--ivory);border-bottom:1px solid var(--line);margin-bottom:16px}#vfd6 .vf-cap .vf6-x{position:static;order:1;flex:none}#vfd6 .vf6-photo img,#vfd6 .vf6-stage img{object-fit:contain}#vfd6 .vf6-buy{z-index:2}@media(max-width:1110px){#vfd6 .vf6-summary>.vf-pin{margin-inline:-20px}}@media(max-width:820px){#vfd6 .vf-peek{padding-right:70px}#vfd6 #vf-modal{scroll-padding-top:88px;overflow:auto}#vfd6 #vf-modal>.vf6-x{z-index:5;top:14px}}@media(max-height:450px){#vfd6 .vf-peek{height:56px;padding-block:5px}#vfd6 .vf-peek small{-webkit-line-clamp:1}#vfd6 #vf-modal>.vf6-x{top:6px}#vfd6 .vf6-buy{padding-block:6px}#vfd6 #vf-modal,#vfd6 .vf6-summary{scroll-padding-block:60px 70px}}@media(max-width:370px){#vfd6 .vf-peek{padding-left:12px;gap:7px}#vfd6 .vf-peek svg{display:none}}#vfd6 #vf-modal>.vf6-toast{bottom:calc(112px + env(safe-area-inset-bottom))}@media(min-width:821px){#vfd6 .vf6-summary>.vf-pin{top:-32px}#vfd6 #vf-door-calc{padding-top:0;scroll-padding-top:80px}#vfd6 #vf-door-calc>h3{display:flex;align-items:center;min-height:70px;margin:0 0 16px;position:sticky;top:0;background:var(--ivory);border-bottom:1px solid var(--line);z-index:3;padding:6px 48px 6px 0}}@media(max-height:450px){#vfd6 #vf-modal>.vf6-toast{bottom:84px;font-size:12px;padding:8px 14px}#vfd6 #vf-door-calc>h3{min-height:56px;font-size:23px}}\n/* Единая сетка межкомнатных дверей */\n#vfd6 .vf6-wrap{scroll-margin-top:calc(var(--mdp-header-height,86px) + 10px)}\n#vfd6 .vf6-top nav{display:grid;grid-template-columns:1.04fr 1.18fr .84fr;width:min(100%,324px)}\n#vfd6 .vf6-top nav a{padding:6px 4px;white-space:nowrap}\n#vfd6 .vf6-hero h1{letter-spacing:-.043em}\n#vfd6 #vf-sort{width:176px;max-width:100%}\n#vfd6 .vf6-tile > span{min-width:0;max-width:100%}\n#vfd6 .vf6-series{line-height:1.4;min-height:1.4em}\n#vfd6 .vf6-name{line-height:1.28;min-height:1.28em}\n#vfd6 .vf-tone{line-height:1.4;min-height:2.8em;white-space:normal;overflow-wrap:anywhere}\n#vfd6 .vf6-stock{line-height:1.4}\n#vfd6 .vf6-stock.ax-now:before{background:#408055}\n#vfd6 .vf6-inline{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px}\n#vfd6 .vf6-inline .vf6-quiet{padding:0;min-height:44px;width:100%;gap:5px;line-height:1.3}\n#vfd6 .vf6-buy{gap:6px}\n#vfd6 .vf6-buy [data-buy]{flex:none}\n#vfd6 [data-buy] svg{flex:none}\n#vfd6 .vf6-stage,#vfd6 .vf6-cta,#vfd6 .vf6-tile > .vf6-price{flex-shrink:0}\n#vfd6 .vf6-cta{white-space:nowrap}\n#vfd6 .vf6-quiet svg,#vfd6 .vf6-fav svg,#vfd6 .vf-chat svg{pointer-events:none}\n@media(max-width:950px){\n #vfd6 .vf6-top{width:100%}\n #vfd6 .vf6-top nav{max-width:100%}\n}\n@media(max-width:720px){\n #vfd6 .vf6-hero h1{font-size:clamp(27px,8.35vw,42px)}\n #vfd6 .vf6-top nav{width:min(100%,294px)}\n #vfd6 .vf6-tools .vf6-search{margin-right:82px}\n #vfd6 .vf6-tools .vf6-saved{min-width:74px;padding:0 6px}\n #vfd6 #vf-sort{width:148px}\n #vfd6 .vf6-inline .vf6-quiet{font-size:12px;gap:4px}\n #vfd6 .vf6-inline .vf6-quiet svg{width:15px;height:15px}\n #vfd6 .vf6-tile > .vf-tone{font-size:13px;line-height:1.36;min-height:4.08em;margin-bottom:10px}\n #vfd6 .vf6-series{letter-spacing:.1em}\n #vfd6 .vf6-meta>div{display:contents}\n #vfd6 .vf6-modal .vf6-info{padding-top:18px}\n}\n@media(min-width:510px) and (max-width:720px){\n #vfd6 .vf6-tile > .vf-tone{min-height:2.72em}\n}\n@media(max-width:355px){\n #vfd6 .vf6-inline .vf6-quiet{font-size:12px;flex-direction:column;gap:3px;min-height:52px}\n #vfd6 .vf6-cta{font-size:12px}\n #vfd6 .vf6-top nav a{font-size:11px;gap:4px}\n #vfd6 .vf6-tile > .vf6-name{font-size:13px}\n #vfd6 .vf6-tile > .vf-tone{font-size:12px}\n}\n@media(max-height:450px){\n #vfd6 .vf6-buy{padding:6px 0 calc(6px + env(safe-area-inset-bottom))}\n}\n\n/* Store controls — generated by tools/catalog_style.py */\n#vfd6 .vf6-wrap{width:min(1216px,90%);scroll-margin-top:calc(var(--mdp-header-height,86px) + 10px)}\n#vfd6 :is(button,a,input,select,textarea,summary):focus-visible{outline:3px solid #aa6700;outline-offset:3px;box-shadow:0 0 0 4px #fff}\n#vfd6 svg{stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}\n#vfd6 .vf6-hero .vf6-btn{min-height:54px;padding:0 26px;gap:14px;border-radius:48px;font:600 15px/1.25 Arial,\"DejaVu Sans\",sans-serif;background:linear-gradient(115deg,#ffe6a1,#efbf65 78%,#f7d583);color:#110e09;text-shadow:none}\n#vfd6 .vf6-hero .vf6-btn svg{display:block;width:20px;height:20px}\n#vfd6 .vf6-tools :is(input[type=search],select),#vfd6 .vf6-tools .vf6-saved{height:50px;border-radius:32px}\n#vfd6 .vf6-tools select{font-size:14px}\n#vfd6 .vf6-top nav a[aria-current=page],#vfd6 .vf6-saved[aria-pressed=true]{background:#110e09;color:#ffda8b}\n#vfd6 #vf-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:36px 20px;--title-h:32px;--row:89px;--series:32px;--price:29px;--action:56px}\n#vfd6 #vf-grid .vf6-tile{display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto var(--series) var(--title-h) calc(var(--row) - var(--title-h)) var(--price) var(--action);align-items:start;gap:0;align-content:start;min-width:0;width:100%;border-radius:22px;text-align:left}\n#vfd6 #vf-grid .vf6-stage{width:100%;aspect-ratio:1/1.2;border-radius:22px;min-height:0}\n#vfd6 #vf-grid .vf6-stage img{transition:transform .32s ease}\n#vfd6 #vf-grid .vf6-fav{width:44px;height:44px;min-height:44px;top:4px;right:7px;display:grid;place-items:center;padding:0;border:0;border-radius:50%;background:#fffdf6ed;color:#67461a;box-shadow:0 2px 12px #291b0f12;transition:background .2s,color .2s}\n#vfd6 #vf-grid .vf6-fav:after{inset:0}\n#vfd6 #vf-grid .vf6-fav[aria-pressed=true]{background:#110e09;color:#ffda8b}\n#vfd6 #vf-grid .vf6-fav[aria-pressed=true] svg{fill:currentColor}\n#vfd6 #vf-grid :is(.vf6-fav,.vf-chat) svg{width:20px;height:20px;pointer-events:none}\n#vfd6 #vf-grid .vf6-series{color:#875812;font:bold 10px/1.4 Arial,\"DejaVu Sans\",sans-serif;letter-spacing:.14em;text-transform:uppercase;align-self:end;margin:0;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#vfd6 #vf-grid :is(.vf6-name,.vf-tone){min-height:0;min-width:0;margin:0;overflow:hidden;overflow-wrap:anywhere;white-space:normal;display:-webkit-box;-webkit-box-orient:vertical;max-height:100%}\n#vfd6 #vf-grid .vf6-name{font:600 17px/1.25 Arial,\"DejaVu Sans\",sans-serif;letter-spacing:-.02em;padding-top:6px;-webkit-line-clamp:2}\n#vfd6 #vf-grid .vf-tone{font:400 13px/1.29 Arial,\"DejaVu Sans\",sans-serif;color:#62584a;-webkit-line-clamp:2}\n#vfd6 #vf-grid .vf6-price{font:700 20px/var(--price) Arial,\"DejaVu Sans\",sans-serif;letter-spacing:-.025em;white-space:nowrap;margin:0}\n#vfd6 #vf-grid .vf6-price.ask{font-size:17px}\n#vfd6 #vf-grid .vf6-cta{margin:0;align-self:end;min-height:46px;width:calc(100% - 53px);border:1px solid #c8ae81;border-radius:60px;gap:12px;font:600 14px/1.25 Arial,\"DejaVu Sans\",sans-serif;transition:background .2s}\n#vfd6 #vf-grid .vf6-cta svg{display:block;width:17px;height:17px}\n#vfd6 #vf-grid .vf-chat{width:46px;height:46px;border:1px solid #c8ae81;border-radius:50%;transition:background .2s}\n#vfd6 .vf-page{gap:12px}\n#vfd6 .vf-page button{min-height:46px;height:46px;width:46px;border-radius:50%;padding:0}\n#vfd6 .vf-page :disabled{opacity:.35;cursor:default}\n#vfd6 .vf-page select{width:120px;height:46px;border-radius:32px;font-size:15px}\n#vfd6 dialog{border-radius:28px;overscroll-behavior:contain}\n#vfd6 dialog::backdrop{background:#0b0804bf;backdrop-filter:blur(6px)}\n#vfd6 dialog .vf6-x{height:44px;min-height:44px;width:44px;border-radius:50%;background:#120d08;color:white;display:grid;place-items:center;padding:0}\n#vfd6 dialog .vf6-x svg{width:20px;height:20px}\n#vfd6 dialog .vf6-inline .vf6-quiet{min-height:44px;border-radius:40px}\n#vfd6 dialog [data-buy]{min-height:50px;border-radius:48px}\n#vfd6 #vf-grid .vf6-tile:focus-visible .vf6-cta{background:#ffedc5}\n@media (hover:hover){\n #vfd6 #vf-grid .vf6-tile:hover .vf6-cta,#vfd6 #vf-grid :is(.vf6-fav:not([aria-pressed=true]),.vf-chat):hover{background:#ffe5a7}\n #vfd6 #vf-grid .vf6-tile:hover .vf6-stage img{transform:scale(1.035)}\n #vfd6 :is(.vf6-btn,.vf6-x):not(:disabled):hover{filter:brightness(1.1)}\n}\n@media(max-width:1110px){\n #vfd6 .vf6-wrap{width:91%}\n #vfd6 #vf-grid{grid-template-columns:repeat(3,minmax(0,1fr))}\n}\n@media(max-width:820px){\n #vfd6 #vf-grid{grid-template-columns:repeat(2,minmax(0,1fr))}\n #vfd6 dialog{border-radius:22px}\n}\n@media(max-width:720px){\n #vfd6 .vf6-wrap{width:90%;padding-top:22px}\n #vfd6 .vf6-hero .vf6-btn{min-height:48px;gap:10px;font-size:14px;padding:0 18px}\n #vfd6 .vf6-tools :is(input[type=search],select),#vfd6 .vf6-tools .vf6-saved{height:46px}\n #vfd6 #vf-grid{gap:26px 13px;--series:27px;--title-h:28px;--row:91px;--price:24px;--action:51px}\n #vfd6 #vf-grid .vf6-stage{aspect-ratio:1/1.52;border-radius:17px}\n #vfd6 #vf-grid .vf6-fav{right:1px;top:1px;background:#fffdf6da}\n #vfd6 #vf-grid :is(.vf6-fav,.vf-chat) svg{width:18px;height:18px}\n #vfd6 #vf-grid .vf6-stock{max-width:calc(100% - 54px);left:8px;font-size:10px;letter-spacing:0}\n #vfd6 #vf-grid .vf6-series{font-size:9px;letter-spacing:.08em}\n #vfd6 #vf-grid .vf6-name{font-size:14px;letter-spacing:-.018em;line-height:1.25;-webkit-line-clamp:3}\n #vfd6 #vf-grid .vf-tone{font-size:12px;line-height:1.28;-webkit-line-clamp:2}\n #vfd6 #vf-grid .vf6-price{font-size:clamp(15px,4.2vw,17px)}\n #vfd6 #vf-grid .vf6-price.ask{font-size:15px}\n #vfd6 #vf-grid .vf6-cta{width:calc(100% - 49px);min-height:44px;gap:4px;font-size:12px}\n #vfd6 #vf-grid .vf-chat{width:44px;height:44px}\n #vfd6 .vf-page{gap:8px}\n #vfd6 .vf-page button{min-height:44px;height:44px;width:44px}\n #vfd6 dialog .vf6-inline .vf6-quiet{font-size:12px;gap:4px}\n #vfd6 dialog [data-buy]{min-height:46px}\n}\n@media(max-width:420px){#vfd6 #vf-grid .vf6-cta svg{display:none}}\n@media(max-width:355px){#vfd6 #vf-grid .vf6-cta{font-size:11px}}\n@media(prefers-reduced-motion:reduce){\n #vfd6 *{transition:none!important;animation:none!important}\n #vfd6 #vf-grid .vf6-tile:hover .vf6-stage img{transform:none}\n}\n#vfd6 :is(button,a,summary){-webkit-tap-highlight-color:rgba(193,143,54,.16)}\n#vfd6 dialog .vf6-info h2:is(#vf-modal-name,#vf-name){font:500 clamp(26px,2.25vw,35px)/1.16 var(--h);letter-spacing:-.032em;overflow-wrap:anywhere;margin:8px 0 10px}\n#vfd6 dialog .vf6-inline .vf6-quiet svg{width:17px;height:17px}\n@media(max-width:820px){\n #vfd6 dialog .vf6-info h2:is(#vf-modal-name,#vf-name){font-size:clamp(22px,6.2vw,28px)}\n #vfd6 dialog .vf6-inline .vf6-quiet svg{width:15px;height:15px}\n}\n#vfd6 #vf-grid .vf6-name{-webkit-line-clamp:1}\n#vfd6 #vf-grid .vf-tone{font-size:14px;line-height:1.4}\n@media(max-width:720px){#vfd6 #vf-grid .vf-tone{font-size:13px;-webkit-line-clamp:3}}\n\n/* Исполнение и артикул выбранного полотна */\n#vfd6 .vf-code-line{display:flex;align-items:center;justify-content:space-between;gap:8px;color:#625341;font:500 13px/1.45 Arial,sans-serif;font-variant-numeric:tabular-nums}\n#vfd6 #vf-like{position:static;flex:0 0 44px;width:44px;height:44px;border-radius:50%;background:#fffdf7;box-shadow:0 2px 12px #291b0f12;color:#67461a}\n#vfd6 #vf-like::after{content:none}\n#vfd6 #vf-like svg{width:20px;height:20px;fill:none;stroke:currentColor}\n#vfd6 #vf-like[aria-pressed=true]{background:#110e09;color:#ffda8b}\n#vfd6 #vf-like[aria-pressed=true] svg{fill:currentColor}\n#vfd6 #vf-options{margin:0 0 18px;text-align:left}\n#vfd6 #vf-options .vf-legend{font:600 13px/1.4 Arial,sans-serif;margin:12px 0 8px;color:#392d20}\n#vfd6 .vf-choices{display:flex;gap:7px;flex-wrap:wrap}\n#vfd6 .vf-choice{display:flex;align-items:center;gap:8px;max-width:100%;min-width:0;min-height:44px;color:#392d20;background:#fffdf9;border:1px solid #d6c9b8;border-radius:16px;padding:8px 13px;font:500 13px/1.25 Arial,sans-serif;text-align:left;overflow-wrap:anywhere;cursor:pointer;transition:background .16s,border-color .16s,color .16s}\n#vfd6 .vf-choice[data-pick=color]{padding-left:8px}\n#vfd6 .vf-choice img{display:block;flex:0 0 auto;width:26px;height:26px;object-fit:cover;border-radius:50%;box-shadow:0 0 0 1px #8e754655}\n#vfd6 .vf-choice .vf-crop{object-position:center;scale:1.04}\n#vfd6 .vf-choice[aria-pressed=true]{color:#ffdc94;background:#18130e;border-color:#18130e}\n#vfd6 .vf-choice[aria-pressed=true] img{box-shadow:0 0 0 1px #f4d293}\n#vfd6 :is(.vf-choice,#vf-like):focus-visible{outline:3px solid #b98939;outline-offset:2px}\n@media (hover:hover){#vfd6 .vf-choice[aria-pressed=false]:hover,#vfd6 #vf-like[aria-pressed=false]:hover{border-color:#ad8039;background:#fff0d3}}\n@media(max-width:500px){#vfd6 .vf-choice[data-pick=color]{flex:1 1 43%;padding-right:7px}#vfd6 .vf-choice{font-size:12px}#vfd6 .vf-choices{gap:6px}}\n@media(prefers-reduced-motion:reduce){#vfd6 .vf-choice{transition:none}}\n\n#vfd6 #vf-legacy{width:min(440px,94%);padding:0 clamp(16px,5vw,32px) 24px;scroll-padding-top:72px}\n#vfd6 #vf-legacy h3{margin:0;font-size:clamp(22px,6.7vw,28px)}\n#vfd6 #vf-legacy .vf6-sub{margin:12px 0 18px;font-size:15px;line-height:1.55}\n#vfd6 #vf-legacy :is(.vf6-btn,.vf6-quiet){width:100%}\n",".vf6-hero");
   render(root, products);
   target.dataset.state = 'ready';
}
await start();
;/* Короткие ссылки на подборки и на текущую страницу выдачи. */
(()=>{
 'use strict';
 const path=location.pathname.replace(/^\/|\/$/g,'');
 const box=document.getElementById('mdp-directory');
 if(!box||box.dataset.ready)return;
 const entries=box.querySelector('[data-results]');
 if(!entries)return;
 const keys={albero:'aldoor',utdoors:'utdoor',vfd:'vfdoor',laminat:'floor',linoleum:'floor'};
 const query=new URLSearchParams(location.search),key=keys[path]||'item';
 const filter={albero:'#al-filters',utdoors:'#ut-series',vfd:'#vf-series',laminat:'[data-filter=collection]',linoleum:'[data-filter=collection]'}[path];
 const host=document.getElementById(box.dataset.root);
 if(!host)return;
 box.dataset.ready='1';
 const field=query.has(key)?'':query.get('collection');
 const name=host.querySelector.bind(host);
 function start(){
   const first=name('article button[class$="-tile"]');
   if(!first)return false;
   const grid=first.closest('article').parentElement;
   if(field){
     const control=filter?name(filter):Array.from(host.querySelectorAll('button[data-category]')).find(el=>el.dataset.category===field);
     if(filter&&control&&[...control.options].some(o=>o.value===field)){
       control.value=field;
       control.dispatchEvent(new Event('change',{bubbles:true}));
     }else if(!filter&&control)control.click();
     if(control)requestAnimationFrame(()=>control.scrollIntoView({block:'center',behavior:'instant'}));
   }
   function update(){
     const list=document.createDocumentFragment();
     for(const btn of grid.querySelectorAll('article button[class$="-tile"]')){
       const id=btn.dataset.id||btn.closest('article').dataset.key;
       const label=btn.querySelector('[class$="-name"]')?.textContent;
       if(!id||!label)continue;
       const a=document.createElement('a');
       const q=new URLSearchParams({[key]:id});
       const section=name('button[data-category][aria-pressed=true]')?.dataset.category;
       if(key==='item'&&path!=='furnitura'&&section)q.set('section',section);
       a.href='/'+path+'?'+q;
       const tone=btn.querySelector('[class$="-tone"]')?.textContent;
       a.textContent=[label,tone,path==='furnitura'?'Арт. '+id:''].filter(Boolean).join(' · ');
       list.append(a);
     }
     entries.replaceChildren(list);
     entries.hidden=!entries.children.length;
   }
   update();
   new MutationObserver(update).observe(grid,{childList:true});
   return true;
 }
 if(!start()){
   const watch=new MutationObserver(()=>{if(start())watch.disconnect()});
   watch.observe(host,{childList:true,subtree:true});
   setTimeout(()=>watch.disconnect(),45000);
 }
})();

});
