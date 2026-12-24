(()=>{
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
