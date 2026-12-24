/* Дверная фурнитура. Странице нужен только контейнер и адрес этого файла с версией. */
(() => {
 'use strict';
 const target=document.getElementById('mdp-furnitura');
 if(!target||target.dataset.ready)return;
 target.dataset.ready='loading';
 const dir=new URL('.',document.currentScript.src);
 const path=file=>new URL(file,dir).href;
 const existingUp=document.getElementById('utdoors-left-up');
 async function request(file,retry=true){
   const ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),28000);
   try{
     const r=await fetch(path(file),{credentials:'omit',signal:ctrl.signal});
     if(!r.ok)throw Error(file+' '+r.status);
     return await (file.endsWith('.html')?r.text():r.json());
   }catch(err){
     if(!retry)throw err;
     return request(file,false);
   }finally{clearTimeout(timeout);}
 }
 const css=new Promise((ok,fail)=>{
   const node=document.createElement('link');
   node.rel='stylesheet';node.href=path('catalog.css');node.onload=ok;node.onerror=fail;
   document.head.append(node);
 });
 const $=s=>target.querySelector(s),all=s=>Array.from(target.querySelectorAll(s));
 const html=Promise.all([request('catalog.html'),css]).then(([markup])=>{
   const tpl=document.createElement('template');
   tpl.innerHTML=markup;
   const firstPicture=target.querySelector('.mdp-first picture[data-mdp-first]');
   if(firstPicture)tpl.content.querySelector('picture').replaceWith(firstPicture);
   target.replaceChildren(tpl.content);
   $('#fp-count').textContent='Загружаем товары…';
   $('.fp-wrap').setAttribute('inert','');
 });
 // Conflicting fields in this source revision. Keep both raw values in the data files.
 const reviewFields=[
   ['Гарантия',new Set('35449 60787 65775 60791 60789 60771 65771 60779 60777 60493 60497 60495 60501 60499 61109 61113 61111 61117 61115 60515 60521 60519 60525 60523 61119 61123 61121 61127 61125'.split(' '))],
   ['Размер',new Set('44515 45463 31035 31041 18821 18809 18815 32639'.split(' '))],
   ['Вес двери',new Set('18167 31041 18097 40389 40387 58159'.split(' '))],
 ];
 // Сверка технических листов и чертежей TLock. Исходные словари общие для разных артикулов.
 const pending='Уточнить у менеджера';
 const verifiedFields={
   '44515':{'Размер':'120 × 27 × 33,5 мм'},
   '31035':{'Размер':'100 × 75 × 2,5 мм'},
   '31041':{'Размер':'125 × 75 × 2,5 мм','Модель':'410/BL-5','Вес двери':'40 кг на 2 петли, 65 кг на 3 петли'},
   '18821':{'Размер':'125 × 75 × 2,5 мм'},
   '18809':{'Размер':'100 × 75 × 2,5 мм'},
   '18815':{'Размер':'100 × 75 × 2,5 мм'},
   '32639':{'Размер':'100 × 75 × 2,5 мм'},
   '18167':{'Вес двери':'30 кг на 2 петли, 45 кг на 3 петли'},
   '18097':{'Вес двери':'40 кг на 2 петли, 65 кг на 3 петли'},
   '45463':{'Модель':'IN4400U-R10 INOX black'}
 };
 function review(p){
   p.description=p.description.replace('1защёлка в вверху','Одна защёлка сверху')
     .replace(/Премиальное качество, адекватная цена, актуальный дизайн\.\s*/ig,'');
   const fields=reviewFields.filter(([,ids])=>ids.has(p.id)).map(([key])=>key);
   if(!fields.length)return;
   const checked=verifiedFields[p.id]||{};
   if(checked['Модель'])p.model=checked['Модель'];
   // У 45463 три значения ширины в названии, на схеме карточки и в каталоге Fuaro.
   if(p.id==='45463'){
     p.name=p.name.replace(' 102х76х3','');
     p.description=p.description.replace(' 102х76х3 мм','');
   }
   // Поставщик сгруппировал разные по размеру и стороне петли как цветовые варианты.
   if(p.id==='31035'||p.id==='31041')p.variants=p.variants.filter(id=>id===p.id);
   if(fields.includes('Гарантия'))p.description=p.description.replace(/Гарантия(?: на продукцию)?\s*[-:]?\s*5 лет\.?\s*/gi,'');
   if(fields.includes('Размер'))p.description=p.description.replace(/Размер петли:\s*[^.]+\.\s*/gi,'');
   if(fields.includes('Вес двери'))p.description=p.description.replace(/Максимальная нагрузка на 2 петли[^.]+\.\s*/gi,'');
   const shown=new Set();
   p.specs=p.specs.flatMap(([k,v])=>{
     if(!fields.includes(k))return [[k,checked[k]||v]];
     if(shown.has(k))return [];
     shown.add(k);
     return [[k,checked[k]||pending]];
   });
   p.review=fields.filter(k=>!checked[k]).map(k=>({'Размер':'размер петли','Вес двери':'допустимую нагрузку','Гарантия':'срок гарантии'})[k]).join(' и ');
 }
 // Разделяем аналоги и рекомендованные поставщиком дополнения.
 function makeSimilar(products){
   const fixed=['Вид','Размер','Сторона','Межосевое расстояние','Квадрат',
     'Бэксет (удаление ключевого отверстия)','Размер сечения квадрата ручки',
     'Размер сечения квадрата фиксатора','Удаление квадрата под ручку'];
   const hints=[...fixed,'Тип дверей','Способ установки','Тип крепления ручки',
     'Диаметр розетки (основания)','Форма основания','Толщина двери','Материал','Модель'];
   const groups=new Map(),profiles=new Map();
   const key=p=>{
     if(p.categories[0]==='sliding_kits'){
       // Разные профили и размеры не считаем взаимозаменяемыми. Сопутствующие товары идут отдельно.
       const family=p.group>=0?'finish-'+p.group:
         ['sliding_upper','sliding_lower','sliding_rollers','sliding_systems','sliding_case'].includes(p.subs[0])?p.series:p.id;
       return [p.categories[0],p.subs[0],family,Object.fromEntries(p.specs)['Совместимость']||''].join('|');
     }
     return [p.categories[0],p.subs[0]||p.model||p.series||p.id,p.bundle,p.slidingType||''].join('|');
   };
   for(const p of products){
     if(p.review&&p.specs.some(([k,v])=>k==='Размер'&&v===pending))continue;
     const type=key(p);
     if(!groups.has(type))groups.set(type,[]);
     groups.get(type).push(p);
   }
   function clean(value){
     if(!value||value===pending||value==='Не имеет значения')return '';
     return value.toLowerCase().replace(/ё/g,'е').replace(/,/g,'.').replace(/\s+/g,' ')
       .replace(/гальваническое покрытие/g,'гальваника').trim();
   }
   function profile(p){
     if(profiles.has(p))return profiles.get(p);
     const specs=Object.fromEntries(p.specs);
     const traits=hints.map(field=>clean(specs[field]).replace(/(\d)\s*[хx×]\s*(?=\d)/g,'$1×').replace(/\s*мм$/,''));
     const depth=clean(specs['Толщина двери']).match(/^(?:от )?(\d+)(?: мм)?(?:\s*(?:-|–|до)\s*(\d+)(?: мм)?)?$/);
     const item={series:clean(p.series),brand:clean(p.brand),color:clean(p.color),finish:clean(specs['Покрытие']),
       min:depth?Number(depth[1]):0,max:depth?.[2]?Number(depth[2]):Infinity,traits};
     profiles.set(p,item);
     return item;
   }
   const same=(a,b)=>a&&a===b?1:0;
   return function similar(p,limit=3){
     const a=profile(p),ranked=[];
     if(p.review&&p.specs.some(([k,v])=>k==='Размер'&&v===pending))return [];
     for(const candidate of groups.get(key(p))){
       if(candidate.id===p.id)continue;
       const b=profile(candidate);
       if(a.max<b.min||a.min>b.max)continue;
       // Не рекомендуем изделия с явно несовместимыми монтажными параметрами.
       if(fixed.some((_,i)=>a.traits[i]&&b.traits[i]&&a.traits[i]!==b.traits[i]))continue;
       const fit=a.traits.reduce((n,value,i)=>n+same(value,b.traits[i]),0);
       ranked.push({candidate,series:same(a.brand,b.brand)&&same(a.series,b.series),
         finish:same(a.finish,b.finish),color:same(a.color,b.color),fit});
     }
     ranked.sort((a,b)=>b.series-a.series||b.finish-a.finish||b.color-a.color||b.fit-a.fit);
     return ranked.slice(0,limit).map(r=>r.candidate);
   };
 }
 const parts=names=>Promise.all(names.map(k=>request(k+'.json')));
 const core=parts(['products-0','products-1']);
 const attributes=parts(['specs','links-0','links-1']);
 const texts=parts(['text-0','text-1','text-2','text-3','text-4']);
 Promise.all([core,attributes,texts,html]).then(([[meta,second],[spec,a,b],description])=>{
   // Из словарей собираем полные данные. У каждого исполнения свой исходный артикул.
   const links=Object.assign({},a.rows,b.rows);
   const products=meta.rows.concat(second.rows).map(row=>{
     const p=Object.fromEntries(meta.columns.map((k,i)=>[k,row[i]]));
     const [[part,index],related]=links[p.id];
     p.description=description[part][index];
     p.variants=meta.groups[p.group]||[];
     p.specs=spec.rows[p.id].map(i=>spec.dictionary[i]);
     review(p);
     p.slidingType=meta.slidingTypes[p.id];
     p.fit=p.categories[0]==='sliding_kits'?Object.fromEntries(p.specs)['Совместимость']||'':'';
     p.related=related.flatMap(([n,ids])=>ids.map(id=>({label:a.labels[n],id})));
     p.gallery=p.photos.map(num=>'https://tlock.ru/photo_bank/'+p.id+'_'+num+'.jpg');
     // Суммы в копейках, ориентир не является подтверждённой ценой магазина.
     p.cents=p.publicPrice>0?Math.round(p.publicPrice*100):null;
     return p;
   });
   if(products.length!==meta.order.all.length||new Set(products.map(p=>p.id)).size!==products.length)throw Error('Неполный каталог');
   start(meta,products);
   target.dataset.ready='1';$('.fp-wrap').removeAttribute('inert');
 }).catch(err=>{
   console.error('Фурнитура',err);target.dataset.ready='error';
   const el=$('.fp-wrap')||target;el.removeAttribute('inert');
   el.innerHTML='<div style="padding:100px 5%;text-align:center">Не удалось загрузить каталог. <button type="button" class="fp-btn fp-dark">Повторить</button> или <a href="tel:+79168371959">позвонить в магазин</a>.</div>';
   el.querySelector('button').onclick=()=>location.reload();
 });

 function start(meta,products){
  const attr={'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'};
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>attr[c]);
  const icon=id=>'<svg aria-hidden="true"><use href="#fpi-'+id+'"/></svg>';
  const norm=s=>String(s).toLowerCase().replace(/ё/g,'е').replace(/[,]/g,'.').replace(/\s+/g,' ').trim();
  const collator=new Intl.Collator('ru',{numeric:true});
  const money=n=>n==null?'По запросу':(n/100).toLocaleString('ru-RU',{minimumFractionDigits:n%100?2:0,maximumFractionDigits:2})+' ₽';
  const byID=new Map(products.map(p=>[p.id,p]));
  const similar=makeSimilar(products);
  const wrap=$('.fp-wrap'),grid=$('#fp-grid'),search=$('#fp-search'),sort=$('#fp-sort'),pager=$('#fp-page');
  const saved=$('.fp-saved'),filters=all('[data-filter]'),modal=$('#fp-modal'),contact=$('#fp-contact'),view=$('#fp-view');
  const qty=$('#fp-quantity'),nav=$('.fp-top nav'),version=$('#fp-version');
  const storage='mdp-favorites-furnitura-v1';
  const tabs={all:'Все',handles:'Ручки',latches:'Защёлки',hinges:'Петли',bolts:'Задвижки',knob:'KNOB',pivot_wc:'WC',sliding_kits:meta.categories.sliding_kits};
  const titles={all:'Все товары',...meta.categories};
  const category=p=>titles[p.categories[0]];
  const label=p=>[p.brand,'Арт. '+p.id].filter(Boolean).join(' · ');
  const link=p=>location.origin+'/furnitura?item='+p.id;
  const href=p=>p?.gallery[0]||'';
  const storageRead=()=>{try{return new Set(JSON.parse(localStorage.getItem(storage)||'[]').filter(v=>byID.has(v)));}catch{return new Set();}};
  const limit=16;
  let page=1,selected='all',bundle='',onlySaved=false,current=null,photo=0,fav=storageRead();
  const history=[];
    const motion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth';
  function syncHeader(){
    document.dispatchEvent(new CustomEvent('mdp:cart:visibility',{detail:{open:!!document.querySelector('[data-mdp-cart-modal].open')}}));
  }
  document.addEventListener('close',e=>{
    if(e.target.matches?.('#mdp-tlock-store dialog,dialog#fg-chat'))syncHeader();
  },true);
  function show(d){d.showModal();d.scrollTop=0;syncHeader();}
  for(const d of [modal,contact,view]){
    d.querySelector('[data-exit]').onclick=()=>d.close();
    d.addEventListener('click',e=>{
      if(e.target!==d)return;
      const b=d.getBoundingClientRect();
      if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close();
    });
  }
  const go=()=>wrap.scrollIntoView({behavior:motion(),block:'start'});
  $('.fp-hero').onclick=$('.fp-tail a').onclick=e=>{e.preventDefault();go();};
  const up=$('#utdoors-left-up');
  if(existingUp) up.remove();
  else{
    up.onclick=()=>window.scrollTo({top:0,behavior:motion()});
    const update=()=>{up.hidden=window.scrollY<=250 || document.getElementById('mdp-global-footer-root')?.getBoundingClientRect().top<=innerHeight/2+105;};
    ['scroll','resize','pageshow'].forEach(ev=>window.addEventListener(ev,update,{passive:true}));
    update();
  }
  let toastTimer;
  function toast(msg){
    $('.fp-toast')?.remove();
    const el=document.createElement('span');
    el.className='fp-toast';el.setAttribute('role','status');el.textContent=msg;
    (contact.open?contact:modal.open?modal:$('.mdphw')).append(el);
    clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.remove(),2500);
  }

    async function copy(value){
    try{await navigator.clipboard.writeText(value);}
    catch{
      const input=document.createElement('textarea');
      input.value=value;input.style.cssText='position:fixed;top:0;left:0;opacity:0';
      (contact.open?contact:modal).append(input);input.select();
      let done=false;
      try{done=document.execCommand('copy');}catch{}
      input.remove();
      if(!done){window.prompt('Скопируйте текст',value);return;}
    }
    toast('Скопировано');
  }

  function picture(box,p,i=0,lazy=false,fallback=true){
    const urls=[...new Set([p.gallery[i],...(fallback?p.gallery:[])].filter(Boolean))];
    const img=new Image();
    img.alt=p.name;img.decoding='async';img.referrerPolicy='no-referrer';
    if(lazy)img.loading='lazy';
    box.replaceChildren(img);
    const next=()=>{
      if(!box.contains(img))return;
      if(urls.length)img.src=urls.shift();
      else if(box.classList.contains('fp-thumb'))box.hidden=true;
      else box.innerHTML='<span class="fp-missing">'+icon('chat')+(box.id==='fp-main'?'Запросить фото':'Фото по запросу')+'</span>';
    };
    img.onerror=next;next();
  }
  const shortName=p=>meta.cardNames[p.id]||p.name.replace(/\s*\(белая коробка\)\s*$/i,'').replace(/(?:The )?(?:Ajax \(Аякс\)|Armadillo \(Армадилло\)|Punto \(Пунто\)|Fuaro \(Фуаро\))\s*/ig,'').replace(/\s+/g,' ').trim();
  const types=Object.values(meta.subcategories).flat();
  const typeNames=Object.fromEntries(types.map(x=>[x.key,x.label]));
  const keyOf=f=>f.dataset.filter;
  // Артикул остаётся единственным даже при входе через несколько разделов.
  const subtypes=p=>selected==='sliding_kits'&&p.slidingType?[p.slidingType]:p.subs;
  const tone=p=>p.fit?[p.fit,p.color].filter(Boolean).join(' · '):p.color||(p.categories[0]==='sliding_kits'?p.series:category(p));
  function resetSelectors(){
    const scope=meta.order[selected].map(id=>byID.get(id));
    for(const f of filters){
      const k=keyOf(f);
      const opts=[...new Set(scope.flatMap(p=>k==='type'?subtypes(p):p[k]).filter(Boolean))];
      f.length=1;
      opts.sort((a,b)=>collator.compare(typeNames[a]||a,typeNames[b]||b));
      opts.forEach(v=>f.add(new Option(k==='type'?typeNames[v]:v,v)));
      f.disabled=opts.length===0;f.value='';
    }
    $('.fp-bundles').hidden=selected!=='latches';
    bundle='';
  }
  nav.innerHTML=Object.entries(tabs).map(([k,v])=>'<button type="button" data-category="'+k+'" title="'+esc(titles[k])+'" aria-label="'+esc(titles[k])+'">'+v+'</button>').join('');
  nav.onclick=e=>{
    const button=e.target.closest('button');
    if(!button||button.dataset.category===selected)return;
    selected=button.dataset.category;page=1;resetSelectors();render();
  };
  $('.fp-bundles').onclick=e=>{
    const button=e.target.closest('[data-bundle]');if(!button)return;
    bundle=button.dataset.bundle;page=1;render();
  };
  for(const p of products){
    p.search=norm([p.name,p.brand,p.id,p.model,p.series,p.color,...p.categories.map(k=>titles[k]),...p.subs.map(k=>typeNames[k]),
      typeNames[p.slidingType]||'',p.categories.includes('sliding_kits')?'купе':'',shortName(p),p.fit||p.description,...p.specs.flat()].join(' '));
  }
  function card(p){
    return '<article data-key="'+p.id+'"'+(p.fit?' data-fit':'')+'><button class="fp-tile" type="button" aria-label="Подробнее · '+esc(p.name)+' · '+p.id+'">'+
      '<span class="fp-stage"><span class="fp-cover"></span><span class="fp-stock">'+esc(p.brand)+'</span></span>'+
      '<span class="fp-series">Арт. '+p.id+'</span><span class="fp-name" title="'+esc(p.name)+'">'+esc(shortName(p))+'</span>'+
      '<span class="fp-tone">'+esc(tone(p))+'</span>'+
      '<span class="fp-price'+(p.cents?'':' ask')+'">'+money(p.cents)+(p.cents?'<small> / шт.</small>':'')+'</span>'+
      '<span class="fp-cta">Подробнее '+icon('next')+'</span></button>'+
      '<button class="fp-fav" type="button" aria-label="Избранное · '+esc(p.name)+'" aria-pressed="'+fav.has(p.id)+'">'+icon('heart')+'</button>'+
      '<button class="fp-chat" type="button" title="Написать" aria-label="Написать · '+esc(p.name)+'">'+icon('chat')+'</button></article>';
  }
  function render(){
    const words=norm(search.value).split(' ').filter(Boolean);
    const active=filters.filter(f=>f.value);
    const items=meta.order[selected].map(id=>byID.get(id)).filter(p=>
      (!onlySaved||fav.has(p.id))&&(!bundle||bundle===p.bundle)&&
      active.every(f=>keyOf(f)==='type'?subtypes(p).includes(f.value):f.value===p[keyOf(f)])&&
      words.every(w=>p.search.includes(w)));
    if(sort.value)items.sort((a,b)=>{
      if(sort.value==='name')return collator.compare(a.name,b.name);
      if(!a.cents||!b.cents)return Number(!a.cents)-Number(!b.cents);
      return (a.cents-b.cents)*(sort.value==='price-desc'?-1:1);
    });
    const pages=Math.ceil(items.length/limit);
    page=Math.max(1,Math.min(pages,page));
    for(const el of all('[data-category]'))el.setAttribute('aria-pressed',String(selected===el.dataset.category));
    for(const el of all('[data-bundle]'))el.setAttribute('aria-pressed',String(bundle===el.dataset.bundle));
    saved.setAttribute('aria-pressed',String(onlySaved));
    saved.querySelector('span').textContent=fav.size;
    $('#fp-count').textContent=(onlySaved?'Избранное':'Найдено')+' · '+items.length+' из '+products.length;
    $('.fp-reset').hidden=!(onlySaved||active.length||search.value||sort.value||selected!=='all'||bundle);
    const applied=[selected==='all'?'':titles[selected],...active.map(f=>f.selectedOptions[0].text)].filter(Boolean);
    $('.fp-applied').hidden=!applied.length;
    $('.fp-applied').textContent=applied.join('  ·  ');
    const rows=items.slice((page-1)*limit,page*limit);
    grid.innerHTML=rows.map(card).join('') || '<div class="fp-empty">'+(onlySaved&&!fav.size?'В избранном пока пусто':'Ничего не найдено')+'<br><button class="fp-quiet" data-clear>Показать все товары</button></div>';
    all('.fp-cover').forEach((el,i)=>picture(el,rows[i],0,i>3));
    $('.fp-tail').hidden=pages<2;
    pager.replaceChildren();
    for(let i=1;i<=pages;i++)pager.add(new Option(i+' из '+pages,i));
    pager.value=String(page);
    $('#fp-prev').disabled=page===1;$('#fp-next').disabled=page>=pages;
  }
  function reset(){
    search.value=sort.value='';onlySaved=false;selected='all';
    resetSelectors();page=1;render();
  }
  $('.fp-reset').onclick=reset;
  search.oninput=()=>{page=1;render();};
  for(const el of filters.concat(sort))el.onchange=search.oninput;
  saved.onclick=()=>{onlySaved=!onlySaved;page=1;render();};
  function turn(n){page=n;render();go();}
  pager.onchange=()=>turn(+pager.value);
  $('#fp-prev').onclick=()=>turn(page-1);$('#fp-next').onclick=()=>turn(page+1);
  function toggleFav(p){
    if(fav.has(p.id))fav.delete(p.id);else fav.add(p.id);
    try{localStorage.setItem(storage,JSON.stringify([...fav]));}catch{toast('Избранное сохранено до закрытия страницы');}
    if(onlySaved)render();else{
      $('article[data-key="'+p.id+'"] .fp-fav')?.setAttribute('aria-pressed',String(fav.has(p.id)));
      saved.querySelector('span').textContent=fav.size;
    }
    if(modal.open)$('#fp-like').setAttribute('aria-pressed',String(fav.has(p.id)));
  }
  window.addEventListener('storage',e=>{if(e.key===storage){fav=storageRead();render();if(current)$('#fp-like').setAttribute('aria-pressed',String(fav.has(current.id)));}});
  grid.onclick=e=>{
    if(e.target.closest('[data-clear]'))return reset();
    const p=byID.get(e.target.closest('article')?.dataset.key);
    if(!p)return;
    if(e.target.closest('.fp-fav'))toggleFav(p);
    else if(e.target.closest('.fp-chat'))talk(p);
    else if(e.target.closest('.fp-tile')){history.length=0;openProduct(p);}
  };

  function setPhoto(i){
    const p=current,n=p.gallery.length;
    photo=n?(i+n)%n:0;
    picture($('#fp-main'),p,photo);
    picture($('.fp-mini'),p,photo);
    if(view.open)picture($('.fp-view-image'),p,photo);
    all('.fp-thumb').forEach((el,j)=>el.setAttribute('aria-pressed',String(j===photo)));
  }
  function showPhoto(){
    if(!current.gallery.length||$('#fp-main .fp-missing'))return talk(current);
    picture($('.fp-view-image'),current,photo);
    all('[data-roll]').forEach(el=>el.hidden=current.gallery.length<2);
    show(view);
  }
  $('.fp-photo').onclick=$('.fp-peek').onclick=showPhoto;
  all('[data-roll]').forEach(el=>el.onclick=()=>setPhoto(photo+Number(el.dataset.roll)));
  view.onkeydown=e=>{
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();setPhoto(photo+(e.key==='ArrowRight'?1:-1));}
  };
  let touchStart;
  view.addEventListener('touchstart',e=>{touchStart=e.touches.length===1?e.touches[0].clientX:null;},{passive:true});
  view.addEventListener('touchend',e=>{
    if(touchStart==null||e.touches.length)return;
    const dx=e.changedTouches[0].clientX-touchStart;
    if(Math.abs(dx)>55)setPhoto(photo+(dx<0?1:-1));
    touchStart=null;
  },{passive:true});
  function pin(){
    $('.fp-peek').hidden=!modal.open||$('.fp-photo').getBoundingClientRect().bottom>modal.getBoundingClientRect().top+70;
  }
  modal.addEventListener('scroll',pin,{passive:true});
  $('.fp-summary').addEventListener('scroll',pin,{passive:true});
  window.addEventListener('resize',pin,{passive:true});
  function variants(p){
    const area=$('.fp-options');
    $('#fp-options').hidden=p.variants.length<2;
    const siblings=p.variants.map(id=>byID.get(id));
    // Не придумываем несуществующие комбинации. Каждая кнопка ведёт на реальный артикул.
    const finishes=new Map();
    for(const v of siblings){
      if(!finishes.has(v.color)||v===p)finishes.set(v.color,v);
    }
    const choices=[...finishes.values()];
    area.hidden=choices.length<2;
    area.innerHTML=choices.map(v=>'<button type="button" data-variant="'+v.id+'" aria-pressed="'+(v===p)+'" title="'+esc(v.name)+'"><span class="fp-choice"></span>'+esc(v.color||'Арт. '+v.id)+'</button>').join('');
    all('.fp-choice').forEach((el,i)=>picture(el,choices[i],0,i>5));
    const same=siblings.filter(v=>v.color===p.color);
    version.replaceChildren();
    $('.fp-versions').hidden=same.length<2;
    for(const v of same)version.add(new Option(v.id+' · '+v.name,v.id));
    version.value=p.id;
  }
  function choose(id){
    if(id===current.id)return;
    const p=byID.get(id);
    if(p&&current.variants.includes(id))openProduct(p,true);
  }
  version.onchange=()=>choose(version.value);
  $('.fp-options').onclick=e=>{
    const button=e.target.closest('button');
    if(!button)return;
    const id=button.dataset.variant;
    choose(id);
    const chosen=$('[data-variant="'+id+'"]');
    chosen?.focus({preventScroll:true});
  };
  function related(p){
    const used=new Set([p.id]);
    const render=({label,id})=>{
      const v=byID.get(id);
      if(!v||used.has(id))return '';
      used.add(id);
      return '<button type="button" data-other="'+id+'"><span class="fp-relpic"></span><span><small>'+esc(label)+' · '+money(v.cents)+'</small><b>'+esc([shortName(v),v.fit].filter(Boolean).join(' · '))+'</b></span>'+icon('next')+'</button>';
    };
    const close=similar(p).map(v=>render({id:v.id,label:'Арт. '+v.id})).join('');
    const extras=p.related.map(render).join('');
    const el=$('.fp-related');el.hidden=!close&&!extras;
    el.querySelector('[data-similar]').innerHTML=close?'<h4>Похожие товары</h4>'+close:'';
    el.querySelector('[data-extras]').innerHTML=extras?'<h4>К этой модели</h4>'+extras:'';
    all('.fp-relpic').forEach(el=>picture(el,byID.get(el.closest('[data-other]').dataset.other),0,true));
    $('#fp-back').hidden=!history.length;
  }
  $('.fp-related').onclick=e=>{
    const id=e.target.closest('[data-other]')?.dataset.other;
    if(!id)return;
    history.push([current,qty.value]);openProduct(byID.get(id));
  };
  $('#fp-back').onclick=()=>{
    const [p,count]=history.pop();openProduct(p);qty.value=count;calculate();
  };
  function openProduct(p,keep=false){
    current=p;
    $('#fp-name').textContent=p.name;
    $('#fp-category').textContent=label(p);
    $('.fp-peek b').textContent=shortName(p);
    $('.fp-peek small').textContent=label(p)+' · '+money(p.cents);
    $('.fp-cost b').textContent=money(p.cents);
    $('.fp-cost small').textContent=p.cents?'за шт. · предварительно':'';
    $('#fp-selection').textContent=[p.color,p.fit].filter(Boolean).join(' · ')||category(p);
    $('#fp-code').textContent=p.id;
    $('#fp-like').setAttribute('aria-pressed',String(fav.has(p.id)));
    $('.fp-photo').setAttribute('aria-label',p.gallery.length?'Увеличить фото':'Запросить фото');
    $('.fp-photo i').hidden=!p.gallery.length;
    const thumbs=$('.fp-thumbs');thumbs.hidden=p.gallery.length<2;
    thumbs.innerHTML=p.gallery.map((u,i)=>'<button type="button" class="fp-thumb" aria-label="Фото '+(i+1)+'"></button>').join('');
    all('.fp-thumb').forEach((el,i)=>{picture(el,p,i,false,false);el.onclick=()=>setPhoto(i);});
    setPhoto(0);
    const check=$('.fp-check-note');
    check.hidden=!p.review&&!p.fit;
    check.textContent=p.fit?p.fit+'. '+p.description:p.review?'Перед заказом уточните у менеджера '+p.review+'.':'';
    $('.fp-desc').textContent=p.description.replace(/^Описание\s+/i,'').replace(/\s*Подробнее\s*\.{2,}\s*$/i,'');
    $('.fp-description').hidden=!!p.fit||!$('.fp-desc').textContent;
    $('.fp-specs dl').innerHTML=p.specs.map(([k,v])=>'<div><dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd></div>').join('');
    $('.fp-specs').hidden=!p.specs.length;
    if(!keep){
      $('.fp-specs').open=matchMedia('(min-width:821px)').matches;
      $('.fp-description').open=false;
      qty.value='1';
    }
    variants(p);related(p);calculate();
    if(!modal.open)show(modal);
    if(!keep){modal.scrollTop=$('#fp-order').scrollTop=0;modal.querySelector('[data-exit]').focus({preventScroll:true});}
    $('.fp-summary').scrollTop=0;
    pin();
  }
  $('#fp-like').onclick=()=>toggleFav(current);
  function calculate(){
    const n=Number(qty.value);
    const ok=/^\d+$/.test(qty.value)&&Number.isSafeInteger(n)&&n>=1&&n<=100000000;
    const price=current.cents;
    const total=ok?money(price?price*n:null):'—';
    $('#fp-error').hidden=ok;
    $('#fp-error').textContent=ok?'':'Введите целое число штук, начиная с 1.';
    qty.setAttribute('aria-invalid',String(!ok));
    $('[data-step="-1"]').disabled=ok&&n===1;
    $('[data-step="1"]').disabled=ok&&n===100000000;
    $('.fp-buy strong').textContent=total;
    $('.fp-buy small').textContent=price?'Предварительно':'Стоимость';
    $('.fp-quote p').textContent=ok?(price?n+' шт. × '+money(price)+' = '+total:n+' шт. · Цена по запросу'):'Проверьте количество';
    for(const btn of all('#fp-modal :is([data-copy],[data-buy],[data-discuss])'))btn.disabled=!ok;
    return ok?{n,total}:null;
  }
  qty.oninput=calculate;
  for(const el of all('[data-step]'))el.onclick=()=>{
    const q=calculate();
    qty.value=String(q?Math.max(1,q.n+Number(el.dataset.step)):1);
    calculate();
  };
  const itemName=p=>[p.name,p.fit].filter(Boolean).join(' · ');
  function summary(p,q){
    return [itemName(p),'Арт. '+p.id+(p.color?' · '+p.color:''),q.n+' шт. · '+(p.cents?'ориентировочно '+q.total:'цена по запросу'),link(p)].join('\n');
  }
  function talk(p,withQty=false){
    const q=withQty?calculate():null;
    const ask=p.gallery.length&&!(p===current&&modal.open&&$('#fp-main .fp-missing'))?'Подскажите, пожалуйста, цену и наличие.':'Пришлите, пожалуйста, фото, цену и наличие.';
    const message='Здравствуйте! '+ask+'\n'+(q?summary(p,q):[itemName(p),'Арт. '+p.id,link(p)].join('\n'));
    $('.fp-contact-name').textContent=itemName(p)+' · Арт. '+p.id+(q?' · '+q.n+' шт.':'');
    $('#fp-contact .fp-muted').textContent='Для MAX и ВКонтакте сначала скопируйте текст, затем вставьте его в чат.';
    $('#fp-contact textarea').value=message;$('#fp-contact details').open=false;
    $('#fp-tg').href='https://t.me/Van_Aleksandr_Z?text='+encodeURIComponent(message);
    show(contact);
  }
  $('[data-share]').onclick=()=>copy(link(current));
  $('[data-talk]').onclick=()=>talk(current,true);
  $('[data-discuss]').onclick=()=>talk(current,true);
  $('#fp-contact [data-copy]').onclick=()=>copy($('#fp-contact textarea').value);
  $('#fp-modal [data-copy]').onclick=()=>{const q=calculate();if(q)copy(summary(current,q));};
  function cart(add){
    const api=window.MDPCart,opener=document.querySelector('[data-mdp-cart-open]');
    if(!api?.add||(!api.open&&!opener)){toast('Корзина недоступна. Скопируйте расчёт и отправьте менеджеру.');return;}
    if(add){
      const q=calculate(),p=current;if(!q)return;
      const options={'Артикул':p.id,'Производитель':p.brand,'Раздел':category(p)};
      if(p.review)options['Уточнить перед заказом']=p.review;
      if(p.color)options['Цвет']=p.color;
      for(const [name,value] of p.specs){
        if(p.fit&&name==='Совместимость')options[name]=value;
        if(p.categories[0]==='sliding_kits'&&['Длина','Стопоры'].includes(name))options[name]=value;
        if(/^(?:Размер|Сторона|Серия|Модель|Межосевое расстояние|Материал|Тип установки|Тип механизма|Комплектация)$/.test(name)&&value)options[name]=value;
      }
      // Сохраняем правило магазина для TLock. В общий итог попадает только подтверждённая стоимость.
      const id='furn:'+p.id;
      const row={id,sku:p.id,title:p.name,category:'Фурнитура',quantity:q.n,quantityStep:1,unit:'шт.',price:0,pricePending:true,image:href(p),options,productUrl:link(p)};
      try{
        const prior=api.getItems?.().find(x=>x.id===id);
        if(prior&&prior.pricePending===false){toast('У этого артикула уже есть согласованная цена. Измените количество в корзине.');return;}
        if(prior&&Number(prior.quantity)+q.n>100000000){toast('Уменьшите количество с учётом уже добавленного товара.');return;}
        api.add(row);
      }catch{toast('Не удалось добавить товар. Проверьте корзину.');return;}
    }
    modal.close();
    if(api.open)api.open();else opener.click();
  }
  $('[data-cart]').onclick=()=>cart(false);
  $('[data-buy]').onclick=()=>cart(true);
  resetSelectors();render();
  const requested=byID.get(new URLSearchParams(location.search).get('item'));
  if(requested)openProduct(requested);
  else if(location.hash==='#'+wrap.id)go();
 }
})();

