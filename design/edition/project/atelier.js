/* Слой оформления страницы «Проект квартиры» для 5.3.
   Управление проектом, каталог, расчёт и перенос в корзину остаются в graphite.js. */
(() => {
 'use strict';
 const shop=document.querySelector('#mdp53[data-mode=project] #shop');
 if(!shop||shop.dataset.atelier) return;
 shop.dataset.atelier='1';
 const q=s=>shop.querySelector(s);
 const media='https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@802fb5589b82f8189eb8a9925cae5b6dc0ac9c6e/releases/mdp53/home/media/';
 const space={Гостиная:'graphite',Прихожая:'interior',Коридор:'interior',Холл:'interior'};
 const cash=v=>(v/100).toLocaleString('ru-RU',{minimumFractionDigits:v%100?2:0,maximumFractionDigits:2})+' ₽';
 async function budget(node){
   try {
     const project=JSON.parse(localStorage.getItem('mdp6-graphite-v1')||'null');
     const byKey=new Map();
     for(const {name,width,wall,sides,custom,model,paused} of project?.rooms||[]){
       if(!model||paused) continue;
       if(!byKey.has(model)) byKey.set(model,[]);
       byKey.get(model).push({name,width,wall,sides,custom});
     }
     const items=[...byKey].map(([key,rooms])=>({key,room:'',options:{rooms}}));
     for(const e of project?.extras||[])if(!e.paused)items.push(e.line);
     if(!items.length){node.textContent=cash(0);return}
     const {snapshot:s,owners}=await window.R3Engine.preview(items);
     if(!node.isConnected)return;
     if(owners)project.rooms.forEach((room,i)=>{
       const heading=q('[data-room="'+i+'"] .copy');
       if(!heading||!room.model||room.paused)return;
       const at=items.findIndex(line=>line.key===room.model);
       const selected=s.items[owners.indexOf(at)];
       if(!selected)return;
       const label=document.createElement('span');
       label.textContent=selected.title;
       label.className='a-choice';
       heading.append(label);
     });
     node.textContent=s.pendingCount?s.knownCents?cash(s.knownCents)+' + по запросу':'По запросу':cash(s.knownCents);
   }catch{node.textContent='К смете'}
 }
 function stages(nav,head){
   const rail=document.createElement('div');
   rail.className='a-rail';
   rail.append(nav);
   head.after(rail);
   const target=document.createElement('button');
   target.type='button';
   target.className='a-budget';
   target.innerHTML='<span>Бюджет проекта</span><strong aria-live="polite">…</strong><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 19 19 5 M6 5h13v13"/></svg>';
   target.addEventListener('click',()=>{
     const total=q('[data-total]');
     if(total){total.click();return}
     if(q('#breakdown')){q('#breakdown').scrollIntoView({block:'center'});return}
     nav.querySelector('[data-step="3"]').click();
   });
   rail.append(target);
   budget(target.querySelector('strong'));
 }
 function visual(name,suffix='-small'){
   const picture=new Image();
   picture.alt='';
   picture.className='interior';
   picture.draggable=false;
   picture.src=media+name+suffix+'.webp';
   return picture;
 }
 function stageImage(){
   const image=q('.measured img');
   const name=space[q('.stage .caption b')?.textContent];
   if(image&&name)image.src=media+name+'.webp';
   const selected=q('.stage [data-i]');
   if(selected&&!selected.querySelector('.note'))selected.insertAdjacentHTML('beforeend','<span class="note">Визуализация</span>');
 }
 function rooms(){
   q('.text').insertAdjacentHTML('beforeend','<p class="a-lead">Сравните двери трёх фабрик, подберите пол и фурнитуру для каждой комнаты.</p>');
   const next=q('.nextRow .primary').cloneNode(true);
   next.removeAttribute('data-step');
   next.classList.add('a-start');
   next.addEventListener('click',()=>q('.nextRow .primary').click());
   q('.text').append(next);
   const add=q('[data-newroom]');
   add.setAttribute('aria-label','Добавить комнату');
   add.lastChild.textContent='Добавить';
   q('.bar .paging').before(add);
   for(const room of shop.querySelectorAll('.roomItem')){
     const thumb=room.querySelector('.thumb');
     const name=space[room.querySelector('.copy strong').textContent];
     if(!thumb.firstElementChild&&name)thumb.replaceChildren(visual(name));
     if(!thumb.firstElementChild)thumb.classList.add('a-number');
     if(thumb.querySelector('.interior'))thumb.insertAdjacentHTML('beforeend','<span class="note">Визуализация</span>');
   }
   stageImage();
   stageObserver.observe(q('.stage'),{childList:true});
 }
 function compare(){
   const intro=q('.compareIntro');
   const separate=document.createElement('button');
   separate.type='button';
   separate.className='simple a-separate';
   separate.textContent='Подобрать по комнатам ↓';
   separate.addEventListener('click',()=>{
     const byRoom=q('.byRoom');
     byRoom.tabIndex=-1;
     byRoom.focus({preventScroll:true});
     byRoom.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
   });
   intro.querySelector('span').textContent='Сравнение трёх фабрик';
   intro.append(separate);
   for(const card of shop.querySelectorAll('.exhibit')){
     const pick=card.querySelector('[data-pick]');
     pick.title='Применить ко всем активным проёмам';
     pick.setAttribute('aria-pressed',String(card.classList.contains('chosen')));
   }
   q('.compare').insertAdjacentHTML('afterend','<p class="wrap help a-help">Суммы рассчитаны для всех активных проёмов. Нажмите «Выбрать», чтобы применить модель ко всем комнатам, или подберите двери отдельно.</p>');
   for(const item of shop.querySelectorAll('.assignment')){
     const name=item.firstElementChild.textContent.split(' · ')[0];
     const asset=space[name]||({Спальня:'bedroom',Кабинет:'office',Кухня:'kitchen'})[name];
     if(asset){
       const picture=visual(asset);picture.alt=name+' · визуализация';
       item.prepend(picture);
     }
   }
 }
 function extras(){
   // Это обложки разделов. В карточках, конфигураторе и смете используются оригиналы товаров.
   const categories={laminat:'laminate',linoleum:'linoleum',furnitura:'hardware'};
   for(const button of shop.querySelectorAll('.extra[data-add]')){
     const pic=button.querySelector('.pic');
     const cover=visual(categories[button.dataset.add]||'entrance');
     const photo=pic.firstElementChild;
     if(!photo)continue;
     const label=document.createElement('span');
     label.className='note';label.textContent='Визуализация';
     cover.addEventListener('load',()=>{pic.replaceChildren(cover,label);pic.classList.add('a-cover')},{once:true});
   }
 }
 const stageObserver=new MutationObserver(stageImage);
 function decorate(){
   const nav=q('.types'),head=q('.feature,.projectHead');
   if(!head||!nav||!nav.querySelector('button:not(:disabled)')||q('.a-rail'))return;
   stageObserver.disconnect();
   stages(nav,head);
   if(q('.feature'))rooms();
   else if(q('.compare'))compare();
   else if(q('.extras'))extras();
 }
 // Сбой стороннего фотохостинга не должен подменять снимок другой моделью.
 document.getElementById('mdp53').addEventListener('error',event=>{
   const img=event.target;
   if(!img.matches?.('img.door'))return;
   const notice=document.createElement('span');
   notice.className='noPhoto'; notice.textContent='Фото по запросу';
   img.replaceWith(notice);
 },true);
 new MutationObserver(decorate).observe(shop,{childList:true});
 decorate();
})();
