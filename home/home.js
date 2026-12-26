/* Главная магазина. Код, изображения и справочники загружаются из одного коммита. */
(() => {
 'use strict';
 const root=document.getElementById('mdp-front');
 if(!root || root.dataset.ready)return;
 root.dataset.ready='loading';
 const base=new URL('.',document.currentScript.src);
 const path=file=>new URL(file,base).href;
 const site='https://magazin-dveri-i-pola.ru/';
 const $=s=>root.querySelector(s),all=s=>Array.from(root.querySelectorAll(s));
 const mobile=()=>window.matchMedia('(max-width:700px)').matches;
 const hero=document.createElement('link');
 hero.rel='preload';hero.as='image';hero.href=path('media/'+(mobile()?'living-mobile':'living')+'.webp');
 document.head.append(hero);
 async function read(file){
   const controller=new AbortController();
   const timer=setTimeout(()=>controller.abort(),19000);
   try{
     const r=await fetch(path(file),{credentials:'omit',signal:controller.signal});
     if(!r.ok)throw Error('HTTP '+r.status);
     return await (file.endsWith('.json')?r.json():r.text());
   }finally{clearTimeout(timer);}
 }
 const styles=new Promise((ok,fail)=>{
   const el=document.createElement('link');
   el.rel='stylesheet';el.href=path('home.css');el.onload=ok;el.onerror=fail;
   document.head.append(el);
 });
 Promise.all([read('home.html').catch(()=>read('home.html')),styles]).then(([markup])=>{
   const template=document.createElement('template');
   template.innerHTML=markup.replaceAll('@asset/',path('media/'));
   if(template.content.querySelectorAll('h1').length!==1)throw Error('Шаблон главной');
   root.addEventListener('error',e=>{
     const node=e.target;
     if(node.tagName!=='IMG')return;
     const original=node.dataset.origin;
     if(original&&node.src!==original){
       node.closest('picture')?.querySelector('source')?.remove();
       node.removeAttribute('srcset');node.src=original;
     }else node.hidden=true;
   },true);
   root.replaceChildren(template.content);
   start();root.dataset.ready='1';
 }).catch(e=>{
   root.dataset.ready='error';
   console.error('Главная страница',e);
   root.innerHTML='<section style="padding:140px 6% 80px;background:#fffbf4"><h1>Магазин дверей и пола</h1><p>Не удалось загрузить витрину. <a href="'+site+'mezhkomnatnye-dveri">Межкомнатные двери</a> · <a href="'+site+'vhodnye-dveri">Входные двери</a> · <a href="'+site+'laminat">Ламинат</a> · <a href="'+site+'linoleum">Линолеум</a> · <a href="'+site+'furnitura">Фурнитура</a></p><p><a href="tel:+79168371959">8 916 837-19-59</a></p><button type="button" style="padding:12px">Повторить загрузку</button></section>';
   $('button').onclick=()=>location.reload();
 });
 function start(){
   const dialogs=all('dialog'),select=$('#hp-select'),chat=$('#hp-chat'),viewer=$('#hp-photo'),saved=$('#hp-favorites');
   const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
   const telegram=text=>'https://t.me/Van_Aleksandr_Z?text='+encodeURIComponent('Здравствуйте, Александр! '+text);
   const photos=all('img[data-home-src]');
   function reveal(im){
     if(im.dataset.homeSet)im.srcset=im.dataset.homeSet;
     im.src=im.dataset.homeSrc;
   }
   if('IntersectionObserver' in window){
     const observer=new IntersectionObserver(entries=>{
       for(const entry of entries){
         if(!entry.isIntersecting)continue;
         observer.unobserve(entry.target);
         reveal(entry.target);
       }
     },{rootMargin:'210px 0px'});
     photos.forEach(im=>observer.observe(im));
   }else photos.forEach(reveal);
   function syncHeader(){
     document.dispatchEvent(new CustomEvent('mdp:cart:visibility',{detail:{open:!!document.querySelector('[data-mdp-cart-modal].open')}}));
   }
   function show(d){
     if(!d.open)d.showModal();
     d.scrollTop=0;syncHeader();
   }
   document.addEventListener('close',e=>{
     if(e.target.matches?.('#mdp-front dialog,dialog#fg-chat'))syncHeader();
   },true);
   for(const d of dialogs){
     d.querySelector('[data-exit]').onclick=()=>d.close();
     d.addEventListener('click',e=>{
       if(e.target!==d)return;
       const r=d.getBoundingClientRect();
       if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();
     });
   }
   window.addEventListener('pagehide',()=>dialogs.forEach(d=>{if(d.open)d.close();}));
   function controls(scope,key,fn){
     all('[data-'+key+']').forEach(el=>el.onclick=()=>fn(Number(el.dataset[key])));
     scope.addEventListener('keydown',e=>{
       if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();fn(e.key==='ArrowRight'?1:-1);}
     });
     let start;
     scope.addEventListener('touchstart',e=>{
       start=e.touches.length===1&&!e.target.closest('button,a')?e.touches[0]:null;
     },{passive:true});
     scope.addEventListener('touchend',e=>{
       if(!start||e.touches.length)return;
       const t=e.changedTouches[0],x=t.clientX-start.clientX,y=t.clientY-start.clientY;
       if(Math.abs(x)>50&&Math.abs(x)>1.65*Math.abs(y))fn(x<0?1:-1);
       start=null;
     },{passive:true});
   }
   async function loadPhoto(file,origin){
     const im=new Image();
     im.decoding='async';
     try{im.src=path('media/'+file+'.webp');await im.decode();}
     catch{im.src=origin;await im.decode();}
     return im;
   }
   const scenes=[
     ['interior','mezhkomnatnye-dveri','Межкомнатные двери','living','Светлая дверь в гостиной с панорамными окнами'],
     ['entrance','vhodnye-dveri','Входные двери','entrance','Входная дверь в загородном доме'],
     ['','laminat','Ламинат','laminate','Дубовый оттенок ламината в гостиной']
   ];
   const pin=$('[data-pin]'),layer=$('.hp-scenes');
   let frame=0,displayed=0,revision=0;
   async function slide(step){
     const n=frame=(frame+step+scenes.length)%scenes.length,ticket=++revision;
     const [kind,slug,title,file,alt]=scenes[n];
     const old=layer.querySelector('.hp-active')||layer.querySelector('picture');
     let next=layer.querySelector('picture');
     if(n&&n!==displayed){
       const origin=$('.hp-category[href="'+site+slug+'"] img').dataset.origin;
       try{next=await loadPhoto(file,origin);}catch{if(ticket===revision)frame=displayed;return;}
     }
     if(ticket!==revision||displayed===n)return;
     displayed=n;
     if(n){next.alt=alt;next.dataset.origin=$('.hp-category[href="'+site+slug+'"] img').dataset.origin;layer.append(next);}
     if(old!==next){
       old.classList.remove('hp-active');old.setAttribute('aria-hidden','true');
       next.classList.add('hp-active');next.setAttribute('aria-hidden','false');
       if(old.tagName==='IMG')setTimeout(()=>old.remove(),550);
     }
     pin.href=site+slug;pin.dataset.pin=kind;pin.querySelector('span').textContent=title;
     if(kind)pin.setAttribute('aria-haspopup','dialog');else pin.removeAttribute('aria-haspopup');
     $('.hp-meter b').textContent='0'+(n+1);
     $('.hp-meter').style.setProperty('--pos',(n*100)+'%');
   }
   layer.querySelector('picture').classList.add('hp-active');
   pin.dataset.pin='interior';pin.setAttribute('aria-haspopup','dialog');
   controls($('#mdp-home'),'slide',slide);

   // Для расчёта открываем соответствующий каталог сразу у выбора товара.
   const groups={
     interior:{name:'Межкомнатные',hint:'Выберите модель. Укажите размер и комплектацию в карточке, чтобы увидеть стоимость двери с погонажем.',
       items:[['albero','ALBERO','Коллекции и покрытия','al-catalog'],['utdoors','UTDOORS','Цвета и варианты остекления','mdp-interior-products'],['vfd','ВФД','Владимирская фабрика дверей','mdp-interior-products']]},
     entrance:{name:'Входные',hint:'Посмотрите цены готовых дверей или соберите свою комплектацию в конструкторе фабрики.',
       items:[['vhodnye-dveri','Готовые двери','В квартиру или загородный дом','entrance-catalog'],['vh-utdoors','UTDOORS','Полотно и сменная панель','entrance-catalog'],['cmdoors','COMMAND DOORS','Панели, замки и фурнитура','entrance-catalog'],['vandraft','VANDRAFT','Обе стороны двери, ручки и опции','entrance-catalog']]},
     floor:{name:'Пол',hint:'Выберите покрытие, откройте понравившийся декор и укажите размеры комнаты или площадь помещения.',
       items:[['laminat','Ламинат','Пачки и подложка','mdp-egger-catalog'],['linoleum','Линолеум','Ширины рулона и стоимость отреза','mdp-linoleum-catalog']]},
     hardware:{name:'Фурнитура',hint:'В карточке выберите исполнение и количество. Цену фурнитуры подтвердит менеджер.',
       items:[['furnitura','Фурнитура','Ручки, петли, защёлки и комплекты','furnitura-catalog']]}
   };
   const rows=Object.values(groups).flatMap(g=>g.items);
   const itemLink=(url,name,note)=>{
     const link=document.createElement('a'),caption=document.createElement('span');
     const b=document.createElement('b'),small=document.createElement('small');
     link.href=url;small.textContent=note;b.textContent=name;caption.append(b,small);
     link.append(caption,$('.hp-category svg').cloneNode(true));
     return link;
   };
   let active='interior',mode='doors';
   function choose(group){
     active=group;
     all('[data-group]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.group===active)));
     const current=groups[active];
     $('.hp-hint').textContent=current.hint;
     $('.hp-hint').hidden=mode!=='calc';
     $('#hp-select .hp-choices').replaceChildren(...current.items.map(([slug,label,info,anchor])=>
       itemLink(site+slug+(mode==='calc'?'#'+anchor:''),label,info)));
     select.scrollTop=0;
   }
   function openSelect(type,initial='interior'){
     mode=type;
     $('#hp-choose-title').textContent=mode==='calc'?'Что рассчитать?':'Выберите двери';
     $('.hp-tabs').replaceChildren(...Object.entries(groups).slice(0,mode==='calc'?4:2).map(([k,v])=>{
       const b=document.createElement('button');b.type='button';b.dataset.group=k;
       b.textContent=v.name;b.onclick=()=>choose(k);return b;
     }));
     choose(initial);show(select);
   }
   for(const el of all('[data-picker]'))el.onclick=e=>{
     if(el.href&&(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey))return;
     e.preventDefault();openSelect(el.dataset.picker);
   };
   for(const kind of ['interior','entrance']){
     const card=$('#mdp-'+kind+'-picker .hp-category');
     card.setAttribute('aria-haspopup','dialog');
     card.onclick=e=>{
       if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
       e.preventDefault();openSelect('doors',kind);
     };
   }
   pin.onclick=e=>{
     if(!pin.dataset.pin||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
     e.preventDefault();openSelect('doors',pin.dataset.pin);
   };

   const note=$('#hp-chat textarea'),send=$('#hp-chat a'),copy=$('[data-clipboard]');
   note.oninput=()=>{send.href='https://t.me/Van_Aleksandr_Z?text='+encodeURIComponent(note.value);copy.querySelector('span').textContent='Скопировать текст';};
   for(const btn of all('[data-chat]'))btn.onclick=()=>{
     const ask={gift:'Подскажите, пожалуйста, условия акции на межкомнатные двери UTDOORS «Третья дверь в подарок».',
       design:'Помогите подобрать двери и пол по фото интерьера.',
       estimate:'Помогите рассчитать заказ. Меня интересует раздел «'+groups[active].name+'».'};
     note.value='Здравствуйте, Александр! '+ask[btn.dataset.chat];note.oninput();show(chat);
   };
   copy.onclick=async()=>{
     let ok=false;
     try{await navigator.clipboard.writeText(note.value);ok=true;}
     catch{note.focus();note.select();try{ok=document.execCommand('copy');}catch{}}
     copy.querySelector('span').textContent=ok?'Скопировано':'Выделите и скопируйте сообщение';
   };
   const swatches=all('[data-tone]'),example=$('.hp-example'),match=$('[data-match]'),caption=$('#hp-caption');
   let toneSeq=0;
   function setTone(button){
     for(const el of swatches)el.setAttribute('aria-pressed',String(button===el));
     caption.textContent=button.dataset.tip;example.dataset.mood=button.dataset.tone;
     match.href=telegram('Подберите, пожалуйста, похожее сочетание. '+button.dataset.tip+' '+button.dataset.origin);
   }
   swatches.forEach(btn=>btn.onclick=async()=>{
     const seq=++toneSeq;
     if(btn.getAttribute('aria-pressed')==='true'){setTone(btn);return;}
     caption.textContent='Загружаем интерьер…';
     try{
       const item=await loadPhoto(btn.dataset.tone,btn.dataset.origin);
       if(seq!==toneSeq)return;
       item.alt=btn.dataset.tip;example.replaceChildren(item);setTone(btn);
     }catch{if(seq===toneSeq)caption.textContent='Не удалось загрузить фото. Попробуйте ещё раз.';}
   });
   setTone(swatches[0]);
   const shots=all('[data-shot]');
   let photo=0;
   function gallery(i){
     photo=(i+shots.length)%shots.length;
     const link=shots[photo],im=viewer.querySelector('img');
     im.hidden=false;im.alt=link.querySelector('img').alt;im.dataset.origin=link.href;
     im.src=path('media/'+link.dataset.shot+'.webp');
     $('.hp-description span').textContent=photo+1+' / '+shots.length+' · '+im.alt;
     $('.hp-description a').href=telegram('Мне понравился интерьер «'+im.alt+'». Какие двери и пол подойдут? '+link.href);
   }
   controls(viewer,'photo',step=>gallery(photo+step));
   shots.forEach((a,i)=>a.onclick=e=>{
     if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
     e.preventDefault();gallery(i);show(viewer);
   });
   function basketCount(){
     const count=window.MDPCart?.getCount?.()||0;
     $('[data-basket] span').textContent='Корзина'+(count?' · '+count:'');
   }
   $('[data-basket]').onclick=()=>{
     if(window.MDPCart?.open)window.MDPCart.open();
     else document.querySelector('[data-mdp-cart-open]')?.click();
   };
   document.addEventListener('mdp:cart:updated',basketCount);
   basketCount();

   // У каждого каталога свой ключ. Названия загружаются только при открытии списка.
   const stores={albero:['mdp-albero-fav-1','aldoor'],utdoors:['mdpUTDoorsFavorites_v1','utdoor'],vfd:['mdpInteriorDoorsFavorites_v1','vfdoor']};
   const sources=rows.map(([slug,name])=>{
     const [key,query]=stores[slug]||['mdp-favorites-'+slug+'-v1',['laminat','linoleum'].includes(slug)?'floor':'item'];
     return {slug,name,key,query};
   });
   const dictionaries=new Map();
   const box=$('#hp-favorites .hp-choices'),info=$('#hp-favorites p');
   const empty='Здесь появятся товары, которые вы отметите сердечком в каталогах на этом устройстве.';
   let requestId=0;
   function favorites(){
     const found=[];
     for(const source of sources){
       try{
         const ids=JSON.parse(localStorage.getItem(source.key)||'[]');
         if(Array.isArray(ids))for(const id of new Set(ids)){
           if(typeof id==='string'&&id.trim())found.push({...source,id});
         }
       }catch{}
     }
     return found;
   }
   function favoritesCount(count=favorites().length){
     $('#hp-saved b').textContent=count;
     $('[data-saved-count]').textContent=count;
     $('#hp-saved').setAttribute('aria-label','Избранное, сохранено '+count);
     $('#hp-saved').classList.toggle('has-items',count>0);
   }
   function removeSaved(key,id,row){
     // Фильтруем актуальный список, чтобы не потерять добавления из другой вкладки.
     try{
       const ids=JSON.parse(localStorage.getItem(key)??'[]');
       if(!Array.isArray(ids))throw Error();
       if(ids.includes(id))localStorage.setItem(key,JSON.stringify(ids.filter(value=>value!==id)));
     }catch{
       info.textContent='Не удалось удалить товар. Разрешите сохранение данных сайта и попробуйте снова.';
       info.scrollIntoView({block:'nearest'});
       return;
     }
     const next=row.nextElementSibling||row.previousElementSibling;
     row.remove();
     favoritesCount();
     info.textContent=next?'Товар удалён из избранного.':empty;
     (next?.querySelector('.hp-remove')||$('[data-catalog]')).focus();
   }
   async function showSaved(){
     const ticket=++requestId,items=favorites();
     favoritesCount(items.length);
     info.textContent=items.length?'Загружаем избранное…':empty;
     box.replaceChildren();show(saved);
     if(!items.length)return;
     await Promise.all([...new Set(items.map(x=>x.slug))].map(async slug=>{
       if(!dictionaries.has(slug)){
         try{dictionaries.set(slug,await read('saved/'+slug+'.json'));}catch{}
       }
     }));
     if(ticket!==requestId||!saved.open)return;
     const entries=[];
     for(const {slug,id,name,query,key} of items){
       const names=dictionaries.get(slug);
       const label=names&&Object.prototype.hasOwnProperty.call(names,id)?names[id]:null;
       const section=slug==='vh-utdoors'?'Входные двери UTDOORS':slug==='utdoors'?'Межкомнатные двери UTDOORS':name;
       const u=new URL(site+slug);u.searchParams.set(query,id);
       const row=document.createElement('div'),remove=$('#hp-remove-template').content.firstElementChild.cloneNode(true);
       row.className='hp-saved-row';
       remove.setAttribute('aria-label','Удалить из избранного — '+section+', '+(label||id));
       remove.onclick=()=>removeSaved(key,id,row);
       row.append(itemLink(u.href,label||section,label?section:'Код товара · '+id),remove);
       entries.push(row);
     }
     box.replaceChildren(...entries);
     info.textContent='Нажмите на название, чтобы открыть карточку товара.';
   }
   $('#hp-saved').onclick=showSaved;
   $('[data-catalog]').onclick=()=>{saved.close();jump('mdp-categories');};
   window.addEventListener('storage',e=>{
     if(e.key!==null&&!sources.some(source=>source.key===e.key))return;
     if(saved.open)showSaved();else favoritesCount();
   });
   window.addEventListener('pageshow',()=>{favoritesCount();basketCount();syncHeader();});
   favoritesCount();

   const links=all('#mdp-side-navigation a'),sections=links.map(a=>$(a.hash)),top=$('#hp-backtop');
   const hero=$('#mdp-home');
   let scheduled=false,activeIndex=-1;
   function update(){
     scheduled=false;
     let index=0;
     sections.forEach((s,i)=>{if(s.getBoundingClientRect().top<=innerHeight*.38)index=i;});
     if(index!==activeIndex){
       links.forEach((l,i)=>i===index?l.setAttribute('aria-current','location'):l.removeAttribute('aria-current'));
       activeIndex=index;
     }
     top.hidden=scrollY<hero.offsetHeight*.8||sections.at(-1).getBoundingClientRect().top<innerHeight*.8;
   }
   function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(update);}}
   window.addEventListener('scroll',schedule,{passive:true});
   window.addEventListener('resize',schedule,{passive:true});update();
   function jump(id,initial=false){
     const el=document.getElementById(id);
     if(!el||!root.contains(el))return;
     el.scrollIntoView({block:'start',behavior:initial||reduced()?'instant':'smooth'});
   }
   top.onclick=()=>jump('mdp-home');
   links.forEach(a=>a.onclick=e=>{
     if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
     e.preventDefault();if(location.hash!==a.hash)history.pushState(null,'',a.hash);jump(a.hash.slice(1));
   });
   window.addEventListener('hashchange',()=>jump(location.hash.slice(1)));
   if(location.hash)requestAnimationFrame(()=>jump(location.hash.slice(1),true));
 }
})();
