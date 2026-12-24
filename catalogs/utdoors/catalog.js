/* Каталог межкомнатных дверей UTDOORS. Все модули из одного коммита. */
(() => {
 'use strict';
 const target = document.querySelector('#mdp-utdoors');
 if (!target || target.dataset.state) return;
 const dir = new URL('./', document.currentScript.src);
 target.dataset.state = 'loading';

 async function read(file) {
   const response = await fetch(new URL(file, dir), { credentials:'omit' });
   if (!response.ok) throw new Error('UTDOORS · ' + file);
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
     node.onerror = () => fail(new Error('UTDOORS · ' + file));
     document.head.appendChild(node);
   });
 }
 async function start() {
   const [html, products] = await Promise.all([read('catalog.html'), read('products.json'),
     asset('link', 'catalog.css'), asset('script', 'calculator.js'),
     asset('link', '../interior-shared/options.css'), asset('script', '../interior-shared/options.js')]);
   if (!Array.isArray(products) || !products.length || !window.UTCalc ||
     products.some(p => !p.id || !p.n || !p.model || !p.i.startsWith('https://') ||
       !(p.p === null || (Number.isSafeInteger(p.p) && p.p > 0)))) throw new Error('UTDOORS · данные');
   const tpl = document.createElement('template');
   tpl.innerHTML = html;
   const root = tpl.content.querySelector('#utdoors6');
   if (!root) throw new Error('UTDOORS · шаблон');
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
 function render(root, products) {

 root.dataset.ready='1';
 const syncHeader=()=>document.dispatchEvent(new CustomEvent('mdp:cart:visibility',{detail:{open:!!document.querySelector('[data-mdp-cart-modal].open')}}));
 document.addEventListener('close',e=>{if(e.target?.matches?.('#utdoors6 dialog,dialog#fg-chat'))syncHeader()},true);
 document.getElementById('fg-chat')?.classList.add('ut-dialog');
 const $=(s,r=root)=>r.querySelector(s),all=(s,r=root)=>Array.from(r.querySelectorAll(s));
 const make=(tag,cls='',str='')=>{let e=document.createElement(tag);if(cls)e.className=cls;e.textContent=str;return e};
 const icon=n=>'<svg aria-hidden="true"><use href="#ui6-'+n+'"></use></svg>';
 const num=new Intl.NumberFormat('ru-RU'),rub=n=>n>0?num.format(n)+' ₽':'По запросу';
 const count=$('#ut-count'),grid=$('#ut-grid'),sort=$('#ut-sort'),query=$('#ut-search'),page=$('#ut-page'),saved=$('.ut6-saved'),reset=$('.ut6-reset');
 const calc = window.UTCalc;
 const modal=$('#ut-modal'),contact=$('#ut6-contact'),view=$('#ut6-view'),panel=$('#ut-door-calc'),rows=$('#ut6-doors'),box=$('#ut6-box'),casing=$('#ut6-case'),mode=$('#ut-mode'),note=$('#ut6-note');
 let current,info,result,toastId;
 const normalize = s => String(s).toLowerCase().replace(/ё/g,'е')
   .replace(/[^a-zа-я0-9]+/g,' ')
   .replace(/(^| )([mмtт]) *(?=\d)/g,(_,gap,ch)=>gap+('мm'.includes(ch)?'м':'т'))
   .replace(/(^| )серия ([mt])(?= |$)/g,(_,gap,ch)=>gap+'серия '+(ch==='m'?'м':'т')).trim();
 const items = products.map((p,i) => ({
   p,i,id:p.id,model:p.model,detail:p.detail,series:p.c,coat:p.coat,color:p.color,design:p.design,price:p.p,
   q:normalize(['UTDOORS',p.model,p.n,p.c,p.coat,p.detail,p.s,p.d].join(' '))
 }));
 const byId=new Map(items.map(v=>[v.id,v]));
 if(byId.size!==products.length)throw Error("UTDOORS · повтор артикула");
 window.UTDOORS_PRODUCTS=products;
 const storage='mdpUTDoorsFavorites_v1';

 function readFav(){try{return new Set(JSON.parse(localStorage.getItem(storage)||'[]').filter(x=>byId.has(x)))}catch{return new Set()}}
 let fav=readFav(),only=false,list=[],pageNo=0;
 const collator = new Intl.Collator('ru',{numeric:true});
 const prices = dir => (a,b) => a.price && b.price ? dir*(a.price-b.price) : Number(!a.price)-Number(!b.price);
 const orders={'':(a,b)=>a.i-b.i,cheap:prices(1),expensive:prices(-1),name:(a,b)=>collator.compare(a.p.n,b.p.n)};


 const filters=['series','coat','color','design'].map((key,i)=>{
  const control=$('#ut-'+(i===3?'type':key));
  for(let v of Array.from(new Set(items.map(x=>x[key]).filter(Boolean))).sort(collator.compare))control.add(new Option(v,v));
  control.onchange=filter;return {control,key}
 });
 function toast(str,parent=modal.open?modal:root){
  $('.ut6-toast')?.remove();clearTimeout(toastId);
  let t=make('div','ut6-toast',str);t.setAttribute('role','status');parent.append(t);toastId=setTimeout(()=>t.remove(),3000);
 }
 function picture(im,p){
  im.alt=p.n;im.hidden=false;
  im.parentElement.querySelector('.ut-failed')?.remove();
  im.onerror=()=>{
   im.hidden=true;im.after(make('span','ut-failed ut6-sub','Фото недоступно'))
  };
  im.src=p.i;
 }
 function syncFav(){
  variants.sync();
  saved.setAttribute('aria-pressed',String(only));$('span',saved).textContent=fav.size;
  all('.ut6-fav').forEach(b=>b.setAttribute('aria-pressed',String(fav.has(b.dataset.id))))
 }
 function favorite(id){
   if(fav.has(id))fav.delete(id);else fav.add(id);
   try{localStorage.setItem(storage,JSON.stringify([...fav]))}catch{toast('Избранное доступно до обновления страницы.')}
   if(only)filter(false);else syncFav();
 }
 function card(item){
  const {p,id,price,model,detail}=item;
  const wrap=make('article'),tile=make('button','ut6-tile'),star=make('button','ut6-fav'),chat=make('button','ut-chat');
  const stage=make('span','ut6-stage'),im=make('img'),action=make('span','ut6-cta');
  im.loading='lazy';im.decoding='async';stage.append(im);picture(im,p);
  if(p.s==="В наличии")stage.append(make('span','ut6-stock',p.s));
  action.innerHTML=(calc.info(p).manual?'Подробнее':'Рассчитать')+icon('next');
  const reverse=model==='Скрытая дверь Reverse';
  const displaySeries=item.series.length>20?item.series.replace(/^Серия /,''):item.series;
  tile.append(stage,make('span','ut6-series',displaySeries),make('span','ut6-name',reverse?'Скрытая дверь':model),make('span','ut-tone',reverse?'Reverse · '+detail:detail),make('span','ut6-price',rub(price)),action);
  tile.dataset.id=id;tile.setAttribute('aria-label',p.n+' · '+rub(price)+' за полотно. Открыть карточку');
  tile.onclick=()=>openDoor(item);
  star.dataset.id=id;star.innerHTML=icon('heart');star.setAttribute('aria-label','Избранное · '+p.n);
  star.onclick=()=>favorite(id);
  chat.type='button';chat.title='Написать';chat.setAttribute('aria-haspopup','dialog');chat.setAttribute('aria-controls','ut6-contact');
  chat.innerHTML=icon('chat');chat.setAttribute('aria-label','Написать о модели '+p.n);
  chat.onclick=()=>talk(item,false);
  wrap.append(tile,star,chat);return wrap
 }
 const per=16;
 function draw(){
  grid.replaceChildren();
  const last=Math.max(0,Math.ceil(list.length/per)-1);
  pageNo=Math.max(0,Math.min(last,pageNo));
  let batch=list.slice(pageNo*per,(pageNo+1)*per);
  if(!batch.length)grid.append(make('div','ut6-empty',only&&!fav.size?'Нажмите на сердечко, чтобы сохранить дверь.':'Нет совпадений. Попробуйте снять фильтры.'));
  else grid.append(...batch.map(card));
  $('.ut6-tail').hidden=last===0;
  page.replaceChildren(...Array.from({length:last+1},(_,i)=>new Option((i+1)+' из '+(last+1),i)));
  page.value=String(pageNo);$('#ut-prev').disabled=!pageNo;$('#ut-next').disabled=pageNo===last;
  syncFav();
 }
 function filter(restart=true){
  if(restart!==false)pageNo=0;
  const applied=$('#ut-applied');
  applied.textContent=filters.filter(f=>f.control.value).map(f=>f.control.value).join(' · ');
  applied.hidden=!applied.textContent;
  const term=normalize(query.value),words=term.split(' ');
  const required = {stock:'В наличии',request:'Уточнить наличие'}[sort.value];
  list=items.filter(x=>(!required||x.p.s===required)&&(!only||fav.has(x.id))&&filters.every(({control,key})=>!control.value||x[key]===control.value)&&(term===normalize('UTD-'+x.id)||term===normalize(x.id)||words.every(w=>/^(?:[мт])?\d+$/.test(w)?x.q.split(' ').includes(w):x.q.includes(w))));
  list.sort(orders[sort.value]||orders['']);
  reset.hidden=!(only||query.value||sort.value||filters.some(f=>f.control.value));
  count.textContent=(only?'В избранном ':'Найдено ')+list.length;
  draw()
 }
 function move(pageIndex){
  pageNo=pageIndex;draw();
  $('#mdp-interior-products').scrollIntoView({block:'start'});$('.ut6-tile')?.focus({preventScroll:true})
 }
 page.onchange=()=>move(+page.value);$('#ut-prev').onclick=()=>move(pageNo-1);$('#ut-next').onclick=()=>move(pageNo+1);
 saved.onclick=()=>{only=!only;filter()};
 query.oninput=sort.onchange=filter;
 reset.onclick=()=>{filters.forEach(f=>f.control.value='');only=false;sort.value=query.value='';filter()};
 window.addEventListener('storage',e=>{if(e.key===storage||e.key===null){fav=readFav();if(only)filter(false);else syncFav()}});
 function show(dialog){if(!dialog.open)dialog.showModal();dialog.scrollTop=0;syncHeader()}
 for(const d of [modal,contact,view]){
  $('[data-exit]',d).onclick=()=>d.close();
  d.addEventListener('click',e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()})
 }
 window.addEventListener('pagehide',()=>[view,contact,modal].forEach(d=>{if(d.open)d.close()}));
 const link=x=>'https://magazin-dveri-i-pola.ru/utdoors?utdoor='+encodeURIComponent(x.id);
 async function copy(s,target){
  try{await navigator.clipboard.writeText(s);toast('Скопировано',target);return}catch{}
  const field=make('textarea');field.readOnly=true;field.value=s;field.style.cssText='position:fixed;inset:0;opacity:0';target.append(field);
  field.select();let ok=false;
  try{ok=document.execCommand('copy')}catch{}
  field.remove();
  if(ok){toast('Скопировано',target);return}
  $('textarea',contact).value=s;$('details',contact).open=true;show(contact);$('textarea',contact).select();toast('Текст выделен для ручного копирования.',contact);
 }
 const variants=window.MDPInteriorOptions.mount({
   root,brand:'utdoors',products,open:(id,keep)=>openDoor(byId.get(id),keep),
   toggle:favorite,has:id=>fav.has(id),format:rub,url:id=>link(byId.get(id))
 });
 function prepareChat(x,quote=true){
  const brief='Здравствуйте, Александр! Меня интересует дверь UTDOORS '+x.model+' · '+x.detail+'.\nАртикул магазина · UTD-'+x.id.toUpperCase()+'\n'+link(x);
  const message=brief+(quote?'\n\n'+result.summary:'\nПодскажите, пожалуйста, цену и срок поставки.');
  const base='https://t.me/Van_Aleksandr_Z?text=',short=quote?brief+'\n'+result.short:message;
  const draft=(base+encodeURIComponent(message)).length<1950?message:short;
  const full=(base+encodeURIComponent(draft)).length<1950;
  $('#ut6-tg').href=base+encodeURIComponent(full?draft:brief);
  $('.ut6-sub',contact).textContent=full?'В Telegram откроется черновик сообщения. Для MAX и ВКонтакте скопируйте текст и вставьте в чат.':'В Telegram откроется короткое сообщение с моделью. Скопируйте полный расчёт и вставьте в чат.';
  $('textarea',contact).value=message;$('details',contact).open=false;
 }
 function talk(x,quote=true){prepareChat(x,quote);show(contact)}
 $('[data-copy]',contact).onclick=()=>copy($('textarea',contact).value,contact);
 $('[data-copy]',panel).onclick=()=>{prepareChat(current);copy(result.summary+'\nАртикул магазина · UTD-'+current.id.toUpperCase()+'\n'+link(current),modal)};
 $('[data-share]').onclick=()=>{prepareChat(current);copy(link(current),modal)};
 all('[data-talk]',modal).forEach(b=>b.onclick=()=>talk(current));
 const peek=$('.ut-peek'),pin=$('.ut-pin'),summary=$('.ut6-summary'),photo=$('.ut6-photo'),mobile=matchMedia('(max-width:820px)');
 function updatePhoto(){
  if(!modal.open)return;
  const edge=modal.getBoundingClientRect().top+(innerHeight<=450?66:92);
  const hidden=photo.getBoundingClientRect().bottom>edge;
  if(peek.hidden!==hidden)peek.hidden=hidden;
 }
 function layoutPhoto(){
  if(mobile.matches){if(pin.parentNode!==modal)modal.insertBefore(pin,$('.ut6-sheet'))}else if(pin.parentNode!==summary)summary.prepend(pin);
  updatePhoto()
 }
 layoutPhoto();
 for(const target of [summary,modal])target.addEventListener('scroll',updatePhoto,{passive:true});
 window.addEventListener('resize',layoutPhoto,{passive:true});
 if(window.ResizeObserver)new ResizeObserver(updatePhoto).observe(photo);
 peek.onclick=photo.onclick=()=>{picture($('img',view),current.p);show(view)};
 $('[data-cart]').onclick=()=>{if(!window.MDPCart?.open)return toast('Корзина недоступна. Напишите Александру.');modal.close();window.MDPCart.open()};
 function add(keep) {
 const row=$('#ut6-row').content.firstElementChild.cloneNode(true);
 const field=key=>$('[data-field='+key+']',row);
 const sizes=field('width');
 for (const w of info.widths) sizes.add(new Option(w+' × 200 см',w));
 if (keep && !info.widths.includes(Number(keep.width))) {
   sizes.add(new Option('Уточнить размер', ''));
   keep.width='';
 }
 sizes.value=String(keep?.width ?? info.defaultWidth);
 if (keep) {
   field('wall').value=keep.wall;
   field('sides').value=keep.sides;
   for (const k of ['custom','noDobor']) field(k).checked=!!keep[k];
 }
 $('[data-delete]',row).onclick=()=>{if(rows.children.length>1){row.remove();update()}};
 rows.append(row);
 return row;
}
function snapshot(raw=false) {
 const kit=!raw&&mode.value==='kit';
 return {
   casingWidth:kit?info.defaultCasing:casing.value,
   note:note.value.trim().replace(/[\uD800-\uDFFF]/gu,'�'),
   doors:Array.from(rows.children,row=>{
     const door={};
     for(const el of all('[data-field]',row)) door[el.dataset.field]=el.type==='checkbox'?el.checked:el.value;
     if(kit)door.sides=2;
     return door;
   })
 };
}
function update() {
 const kit=mode.value==='kit', hidden=info.hidden;
 const v=result=calc.calculate(current.p,snapshot());
 $('.ut6-trim').hidden=hidden||kit;
 $('.ut6-guide').textContent=hidden?'Для скрытой двери систему подбираем индивидуально.':
   (kit?'В комплект входят полотно, коробка и наличник с двух сторон. Доборы зависят от толщины стены.':
    'Выберите размеры каждого проёма, количество сторон и ширину наличника.')+
    (info.estimated?' Для расчёта принята ориентировочная глубина коробки '+info.boxDepth+' мм.':'');
 for(const sel of [box,casing])sel.nextElementSibling.textContent=sel.selectedOptions[0]?.textContent.split(' · ').slice(1).join(' · ')||'';
 v.doors.forEach((d,i)=>{
   const row=rows.children[i];
   $('b',row).textContent='Проём '+(i+1);
   $('[data-delete]',row).hidden=v.doors.length===1;
   $('[data-field=width]',row).disabled=d.custom;
   $('.ut-sides',row).hidden=kit;
   $('.ut6-hint',row).textContent=(d.leafPrice?'Полотно '+rub(d.leafPrice)+' · ':'')+(d.status||d.error);
 });
 const lines=$('.ut6-lines');
 lines.replaceChildren();
 for(const x of v.lines){
   const line=make('p');
   line.append(make('span','',x.label+' × '+x.qty),make('b','',rub(x.sum)));lines.append(line);
   if(x.detail)lines.append(make('small','',x.detail));
 }
 lines.hidden=hidden||!v.lines.length;
 const warn=$('.ut6-warning');
 warn.hidden=v.ok||hidden;warn.textContent=v.error;
 $('.ut6-buy small').textContent=hidden?'Полотно':v.ok?'Итого за заказ':'Стоимость комплекта';
 $('.ut6-buy strong').textContent=rub(hidden?info.price:v.total);
 $('[data-buy]').innerHTML=v.ok?icon('bag')+'В корзину':'Уточнить';
 const ref=v.doors[0];
 $('.ut6-cost b').textContent=rub(hidden?info.price:ref?.leafPrice);
 $('.ut6-cost span').textContent=ref?.custom?'нестандартный размер':'за полотно'+(v.doors.length>1?' · проём 1':'');
}
function openDoor(item,change=false) {
 const keep=change?snapshot(true):null;
 current=item;
 const p=item.p;
 info=calc.info(p);
 picture($('#ut-modal-img'),p);
 picture($('img',peek),p);
 $('b',peek).textContent=item.model;
 $('small',peek).textContent=item.detail;
 peek.setAttribute('aria-label','Увеличить фото · '+p.n);
 $('#ut-modal-name').textContent=item.model;
 $('#ut-modal-cat').textContent='UTDOORS · '+p.c;
 $('#ut-modal-status').textContent=item.detail;
 variants.update(item.id);
 const specs=$('#ut-spec');
 if(!change)specs.open=false;
 $('#ut-modal-desc').textContent=p.d;
 const dl=$('dl',specs);dl.replaceChildren();
 for (const [label,text] of [['Наличие',p.s],['Покрытие',p.coat],['Цвет',p.color],['Исполнение',p.design]]) {
    if(text)dl.append(make('dt','',label),make('dd','',text));
 }
 const hidden=info.hidden;
 $('h3',panel).textContent=hidden?'Скрытая дверь':'Расчёт комплекта';
 mode.parentElement.hidden=hidden;
 $('[data-add]').hidden=rows.hidden=hidden;
 if(!change){mode.value='kit';note.value='';$('.ut6-comment').open=false}
 box.replaceChildren(new Option(rub(info.boxPrice)+' · '+(info.estimated?'около ':'')+info.boxDepth+' мм','frame'));
 casing.replaceChildren(...info.casing.map(x=>new Option(rub(x.price)+' · '+x.label,x.width)));
 casing.value=String(info.casing.find(x=>x.width===Number(keep?.casingWidth))?.width??info.defaultCasing);
 rows.replaceChildren();
 if(!hidden){if(keep)keep.doors.forEach(add);else add()}
 update();
 if(!change){peek.hidden=true;show(modal);panel.scrollTop=summary.scrollTop=0;updatePhoto()}
 else updatePhoto();
}
$('[data-add]').onclick=()=>{const r=add();update();r.scrollIntoView({block:'center'});$('[data-field=width]',r).focus({preventScroll:true})};
panel.oninput=update;panel.onchange=e=>{if(e.target.dataset.field==='custom'&&e.target.checked)$('.ut6-comment').open=true;update()};
$('[data-buy]').onclick=()=>{
 update();if(!result.ok){talk(current);return}
 if(!window.MDPCart?.add){toast('Корзина недоступна. Скопируйте расчёт или напишите Александру.');return}
 try{if(window.MDPCart.add(result.cartItem)===false)throw Error()}catch{toast('Не удалось добавить. Скопируйте расчёт или напишите Александру.');return}
 modal.close();if(window.MDPCart.open)window.MDPCart.open();else toast('Комплект в корзине');
};

 filter();
 const item=byId.get(new URLSearchParams(location.search).get('utdoor'));
 if(item)openDoor(item);
 else if(location.hash==='#mdp-interior-products')$('#mdp-interior-products').scrollIntoView();

 }
})();
