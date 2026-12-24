/* Каталог межкомнатных дверей ВФД. Все модули из одного коммита. */
(() => {
 'use strict';
 const target = document.querySelector('#mdp-vfd');
 if (!target || target.dataset.state) return;
 const dir = new URL('./', document.currentScript.src);
 target.dataset.state = 'loading';

 async function read(file) {
   const response = await fetch(new URL(file, dir), { credentials:'omit' });
   if (!response.ok) throw new Error('ВФД · ' + file);
   return file.endsWith('.json') ? response.json() : response.text();
 }
 function asset(tag, file) {
   return new Promise((ok, fail) => {
     const node = document.createElement(tag);
     const url = new URL(file, dir);
     if (tag === 'link') {
       node.rel = 'stylesheet';
       node.href = url;
     } else node.src = url;
     node.onload = ok;
     node.onerror = () => fail(new Error('ВФД · ' + file));
     document.head.appendChild(node);
   });
 }
 async function start() {
   const [html, data] = await Promise.all([read('catalog.html'), read('products.json'),
     asset('link', 'catalog.css'), asset('script', 'calculator.js')]);
   const products = decodeCatalog(data);
   if (products.length!==326 || !window.VFDCalc ||
       products.some(p=>!p.id || !p.fullName || !Array.isArray(p.priceBySize) ||
         !p.image.startsWith('https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@'))) throw new Error('ВФД · данные');
   const tpl = document.createElement('template');
   tpl.innerHTML = html;
   const root = tpl.content.querySelector('#vfd6');
   if (!root) throw new Error('ВФД · шаблон');
   target.replaceChildren(tpl.content);
   render(root, products);
   target.dataset.state = 'ready';
 }
 start().catch(error => {
   target.dataset.state = 'error';
   console.error(error);
   const p = document.createElement('p');
   p.style.cssText = 'padding:140px 20px 60px;text-align:center;line-height:2';
   p.innerHTML = 'Не удалось загрузить каталог. <button type="button">Повторить</button> · <a href="tel:+79168371959">Позвонить в магазин</a>';
   p.querySelector('button').onclick = () => location.reload();
   target.replaceChildren(p);
 });

function decodeCatalog(col){
 const label=n=>n?String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' ₽':'Уточняйте цену';
 return col.id[0].map((id,i)=>{
  const p={};
  for(const [key,[list,index]] of Object.entries(col))p[key]=list[index?index[i]:i];
  const file=p.image.length===10?id+'-1-'+p.image:p.image;
  p.image='https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@daf3631ad524f57cc5f857ad867eea006865edc2/images/'+file+'.webp';
  p.images=[p.image];p.name=p.fullName.split(/\s*\|\s*/).slice(0,2).join(' | ');
  p.sizes=p.priceBySize.map(s=>s.size);
  for(const x of [p,...p.priceBySize,...p.accessories])x.priceLabel=label(x.price);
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
 const num=new Intl.NumberFormat('ru-RU'),rub=n=>n>0?num.format(n)+' ₽':'По запросу';
 const count=$('#vf-count'),grid=$('#vf-grid'),sort=$('#vf-sort'),query=$('#vf-search'),page=$('#vf-page'),saved=$('.vf6-saved'),reset=$('.vf6-reset');
 const calc=window.VFDCalc;
 const modal=$('#vf-modal'),contact=$('#vf6-contact'),view=$('#vf6-view'),panel=$('#vf-door-calc'),rows=$('#vf6-doors'),box=$('#vf6-box'),casing=$('#vf6-case'),mode=$('#vf-mode'),note=$('#vf6-note'),extras=$('#vf-extras'),variants=$('#vf-options');
 let current,info,result,toastId;
 const normalize=s=>String(s).toLowerCase().replace(/ё/g,'е').replace(/(^|\s)[сc]\s*(?=\d)/g,'$1c').replace(/(^|\s)(?:ер|er)\s*(?=\d)/g,'$1er').replace(/([а-я]{2,})(\d)/g,'$1 $2').replace(/эко[\s-]*шпон/g,'экошпон').replace(/[^a-zа-я0-9]+/g,' ').trim();
 const items=products.map((p,i)=>{
  const [model,color,...other]=p.fullName.split(/\s*\|\s*/);
  const design=other.join(' · ')||'Не указано',detail=[color,...other].join(' · ');
  const q=normalize(['ВФД VFD',p.series,p.covering,p.fullName].join(' '));
  return {p,id:p.id,i,model,detail,series:p.series,coat:p.covering==='Эко Шпон'?'Экошпон':p.covering,color,design,q,price:calc.info(p).price}
 });
 const byId=new Map(items.map(v=>[v.id,v]));
 window.INTERIOR_DOORS_PRODUCTS=products;
 const storage='mdpInteriorDoorsFavorites_v1';
 function readFav(){try{return new Set(JSON.parse(localStorage.getItem(storage)||'[]').filter(x=>byId.has(x)))}catch{return new Set()}}
 let fav=readFav(),only=false,list=[],pageNo=0;
 const picks=[200,65,169,119,46,102,221,110,59,137,121,86,217,96,114,223];
 const rank=i=>picks.includes(i.i)?picks.indexOf(i.i):100+(i.p.isHit?0:1000)+i.i;
 const collator=new Intl.Collator('ru',{numeric:true});
 const orders={'':(a,b)=>rank(a)-rank(b),cheap:(a,b)=>a.price-b.price,expensive:(a,b)=>b.price-a.price,name:(a,b)=>collator.compare(a.p.fullName,b.p.fullName),hit:(a,b)=>Number(b.p.isHit)-Number(a.p.isHit)||rank(a)-rank(b)};
 const filters=['series','coat','color','design'].map((key,i)=>{
  const control=$('#vf-'+(i===3?'type':key));
  for(let v of Array.from(new Set(items.map(x=>x[key]))).sort(collator.compare))control.add(new Option(v,v));
  control.onchange=filter;return {control,key}
 });
 function toast(str,parent=modal.open?modal:root){
  $('.vf6-toast')?.remove();clearTimeout(toastId);
  let t=make('div','vf6-toast',str);t.setAttribute('role','status');parent.append(t);toastId=setTimeout(()=>t.remove(),3000);
 }
 function picture(im,p){
  im.alt=p.fullName.replace(/\s*\|\s*/g,' · ');im.hidden=false;
  im.parentElement.querySelector('.vf-failed')?.remove();
  let tried=false;
  im.onerror=()=>{
   if(!tried){tried=true;im.src=p.image.replace('@daf3631ad524f57cc5f857ad867eea006865edc2/','@26d22d77beefa1dae015e01b7d7002dfd1ba4023/');return}
   im.hidden=true;im.after(make('span','vf-failed vf6-sub','Фото недоступно'))
  };
  im.src=window.__vfPreview?.[p.image]||p.image;
 }
 function syncFav(){
  saved.setAttribute('aria-pressed',String(only));$('span',saved).textContent=fav.size;
  all('.vf6-fav').forEach(b=>b.setAttribute('aria-pressed',String(fav.has(b.dataset.id))))
 }
 function card(item){
  const {p,id,price,model,detail}=item;
  const wrap=make('article'),tile=make('button','vf6-tile'),star=make('button','vf6-fav'),chat=make('button','vf-chat');
  const stage=make('span','vf6-stage'),im=make('img'),action=make('span','vf6-cta');
  im.loading='lazy';im.decoding='async';stage.append(im);picture(im,p);
  if(p.isHit)stage.append(make('span','vf6-stock','Хит'));
  action.innerHTML=(calc.info(p).manual?'Подробнее':'Рассчитать')+icon('next');
  tile.append(stage,make('span','vf6-series',item.series),make('span','vf6-name',model),make('span','vf-tone',detail),make('span','vf6-price',rub(price)),action);
  tile.dataset.id=id;tile.setAttribute('aria-label',p.fullName+' · '+rub(price)+' за полотно. Открыть карточку');
  tile.onclick=()=>openDoor(item);
  star.dataset.id=id;star.innerHTML=icon('heart');star.setAttribute('aria-label','Избранное · '+p.fullName);
  star.onclick=()=>{
   if(fav.has(id))fav.delete(id);else fav.add(id);
   try{localStorage.setItem(storage,JSON.stringify([...fav]))}catch{toast('Избранное доступно до обновления страницы.')}
   if(only)filter(false);else syncFav();
  };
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
  const words=normalize(query.value).split(' ');
  list=items.filter(x=>(!only||fav.has(x.id))&&filters.every(({control,key})=>!control.value||x[key]===control.value)&&words.every(w=>/^\d+$/.test(w)?x.q.split(' ').includes(w):x.q.includes(w)));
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
 for(const d of [modal,contact,view]){
  $('[data-exit]',d).onclick=()=>d.close();
  d.addEventListener('click',e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()})
 }
 window.addEventListener('pagehide',()=>[view,contact,modal].forEach(d=>{if(d.open)d.close()}));
 const link=x=>'https://magazin-dveri-i-pola.ru/vfd?vfdoor='+encodeURIComponent(x.id);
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
  const brief='Здравствуйте, Александр! Меня интересует дверь ВФД '+x.model+' · '+x.detail+'.\n'+link(x);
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
 peek.onclick=photo.onclick=()=>{picture($('img',view),current.p);show(view)};
 $('[data-cart]').onclick=()=>{if(!window.MDPCart?.open)return toast('Корзина недоступна. Напишите Александру.');modal.close();window.MDPCart.open()};
 function add(keep){
 const row=$('#vf6-row').content.firstElementChild.cloneNode(true);
 const field=k=>$('[data-field='+k+']',row);
 const sizes=field('sizeIndex'),opening=field('opening');
 for(const s of [...info.sizes].sort((a,b)=>a.w-b.w))sizes.add(new Option(s.label+(s.price?'':' · уточнить'),s.index));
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
function update(){
 const s=snapshot(),kit=s.mode==='kit';
 const v=result=calc.calculate(current.p,s);
 $('.vf6-trim').hidden=kit||!!info.manual;
 $('.vf6-guide').textContent=info.manual?'Покажем цену полотна. Стоимость комплекта уточнит Александр.':kit?'В комплект входят полотно, коробка без порога и наличник с двух сторон. Доборы зависят от толщины стены.':'Цена складывается из стоимости полотна, коробки и выбранных комплектующих.';
 for(const sel of [box,casing])sel.nextElementSibling.textContent=sel.selectedOptions[0]?.textContent.split(' · ').slice(1).join(' · ')||'';
 v.doors.forEach((d,i)=>{
  const row=rows.children[i];
  $('b',row).textContent='Проём '+(i+1);
  $('[data-delete]',row).hidden=v.doors.length===1;
  $('[data-field=sizeIndex]',row).disabled=d.custom;
  $('.vf-sides',row).hidden=kit||!!info.manual;
  $('.vf-open',row).hidden=!!info.manual;
  $('[data-field=noDobor]',row).closest('label').hidden=!!info.manual||!info.dobor.length;
  $('.vf6-hint',row).textContent=(d.leafPrice?'Полотно '+rub(d.leafPrice)+(d.opening.leaves>1?' × 2':'')+' · ':'')+(d.status===info.manual?'Комплект по запросу.':d.status);
 });
 let chosen=0;
 for(const row of all('.vf-extra',extras)){
  const item=info.extras.find(x=>x.index===+row.dataset.idx);
  const c=$('[type=checkbox]',row),qty=$('[type=number]',row);
  const included=v.sliding&&item.sliding;
  c.disabled=included||!item.price;
  if(c.disabled)c.checked=false;
  qty.hidden=qty.disabled=!c.checked;
  if(c.checked)chosen++;
  $('small',row).textContent=included?'Входит в раздвижную систему':rub(item.price);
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
 warn.hidden=v.ok;warn.textContent=v.error;
 $('.vf6-buy small').textContent=v.ok?'Итого за заказ':'Стоимость комплекта';
 $('.vf6-buy strong').textContent=rub(v.total);
 $('[data-buy]').innerHTML=v.ok?icon('bag')+'В корзину':'Уточнить';
 const ref=v.doors[0];
 $('.vf6-cost b').textContent=rub(ref.leafPrice);
 $('.vf6-cost span').textContent=ref.custom?'нестандартный размер':'за полотно'+(v.doors.length>1?' · проём 1':'');
}
let preferredMode;
function openDoor(item,change=false){
 const keep=change?snapshot():null;
 if(change){
  if(info.hasKit)preferredMode=keep.mode;
  const missing=[...new Set(keep.doors.map(d=>d.size))].filter(size=>size&&!item.p.priceBySize.some(s=>s.size===size));
  if(missing.length)item={...item,p:{...item.p,priceBySize:item.p.priceBySize.concat(missing.map(size=>({size,price:null})))}};
 }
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
 const siblings=items.filter(x=>x.series===item.series&&x.model===item.model);
 variants.replaceChildren(...siblings.map(x=>new Option(x.detail,x.id)));
 variants.value=item.id;
 variants.parentElement.hidden=siblings.length<2;
 const specs=$('#vf-spec');
 specs.hidden=!(p.description||Object.keys(p.specifications||{}).length||p.features?.length);
 specs.open=false;
 $('#vf-modal-desc').textContent=p.description||'';
 const dl=$('dl',specs);dl.replaceChildren();
 function spec(key,text){if(text)dl.append(make('dt','',key),make('dd','',text))}
 for(const [k,v] of Object.entries(p.specifications||{}))spec(k,k==='Толщина'&&/^\d+$/.test(v)?v+' мм':v);
 spec('Особенности',(p.features||[]).join(' · '));
 mode.parentElement.hidden=!info.hasKit||!!info.manual;
 mode.value=info.hasKit?preferredMode:info.mode;
 setOptions(box,info.box,info.defaultBox);setOptions(casing,info.casing,info.defaultCasing);
 if(!change){note.value='';$('.vf6-comment').open=false}
 const list=$('div',extras);list.replaceChildren();
 extras.hidden=!info.extras.length||!!info.manual;extras.open=false;
 if(!extras.hidden)for(let x of info.extras){
  const r=make('div','vf-extra'),label=make('label'),c=make('input'),qty=make('input');
  r.dataset.idx=x.index;c.type='checkbox';qty.type='number';qty.min='1';qty.max='99';qty.inputMode='numeric';qty.value='1';
  qty.setAttribute('aria-label','Количество · '+x.label);
  label.append(c,make('span','',x.label),make('small'));r.append(label,qty);list.append(r)
 }
 rows.replaceChildren();
 if(keep)keep.doors.forEach(add);else add();
 update();
 if(!change){peek.hidden=true;show(modal);panel.scrollTop=summary.scrollTop=0;updatePhoto()}
 else{panel.scrollTop=0;updatePhoto();toast(keep.extras.length?'Отделка изменена. Выберите фурнитуру заново.':'Отделка изменена, стоимость обновлена.',modal)}
}
variants.onchange=()=>openDoor(byId.get(variants.value),true);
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
 update();if(!result.ok){talk(current);return}
 if(!window.MDPCart?.add){toast('Корзина недоступна. Скопируйте расчёт или напишите Александру.');return}
 try{if(window.MDPCart.add(forCart())===false)throw Error()}catch{toast('Не удалось добавить. Скопируйте расчёт или напишите Александру.');return}
 modal.close();if(window.MDPCart.open)window.MDPCart.open();else toast('Комплект в корзине');
};

 filter();
 const item=byId.get(new URLSearchParams(location.search).get('vfdoor'));
 if(item)openDoor(item);
 else if(location.hash==='#mdp-interior-products')$('#mdp-interior-products').scrollIntoView();

 }
})();
