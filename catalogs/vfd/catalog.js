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
   if(!window.VFDCalc)throw Error('ВФД · калькулятор');
   const products = checkCatalog(data);
   const tpl = document.createElement('template');
   tpl.innerHTML = html;
   const root = tpl.content.querySelector('#vfd6');
   if (!root) throw new Error('ВФД · шаблон');
   const firstPicture=target.querySelector('.mdp-first picture[data-mdp-first]');
   if(firstPicture)tpl.content.querySelector('picture').replaceWith(firstPicture);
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
 $('[data-buy]').innerHTML=v.ok?icon('bag')+'В корзину':'Уточнить';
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
 update();if(!modal.open)return;if(!result.ok){talk(current);return}
 if(!window.MDPCart?.add){toast('Корзина недоступна. Скопируйте расчёт или напишите Александру.');return}
 try{if(window.MDPCart.add(forCart())===false)throw Error()}catch{toast('Не удалось добавить. Скопируйте расчёт или напишите Александру.');return}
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
})();
