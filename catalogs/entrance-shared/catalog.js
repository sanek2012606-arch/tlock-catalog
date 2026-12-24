(() => {
 'use strict';
 const target=document.getElementById('mdp-entrance');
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
 const slug=target.dataset.page;
 const pages={'vhodnye-dveri':'Каталог','vh-utdoors':'UTDOORS',cmdoors:'COMMAND DOORS',vandraft:'VANDRAFT'};
 if(!Object.hasOwn(pages,slug))return;
 const factoryPath='../'+slug+'/';
 const banners={
  "vhodnye-dveri": [
    "https://static.tildacdn.com/tila3037-6630-4136-b564-336166643536/______.png",
    "https://static.tildacdn.com/tila3463-3331-4537-b262-353037363665/_____.png"
  ],
  "vh-utdoors": [
    "https://static.tildacdn.com/tila3565-6336-4061-b462-346166313239/___UTDoors.png",
    "https://static.tildacdn.com/tila3033-3030-4139-a438-623132343532/____UTDoors.png"
  ],
  "cmdoors": [
    path('../../home/media/entrance-small.webp'),
    path('../../home/media/entrance.webp')
  ],
  "vandraft": [
    "https://static.tildacdn.com/tila3561-3563-4839-a437-343966646431/___.png",
    "https://static.tildacdn.com/tila6337-3563-4639-a336-653063613038/____.png"
  ]
};
 const engine=new Promise((ok,fail)=>{
   const node=document.createElement('script');
   node.src=path(factoryPath+'factory.js');node.onload=ok;node.onerror=fail;
   document.head.append(node);
 });
 Promise.all([request('catalog.html'),request(factoryPath+'products.json'),css,engine]).then(([markup,data])=>{
   const factory=window.MDPEntryFactory(data);
   if(!factory.products.length||new Set(factory.products.map(p=>p.id)).size!==factory.products.length)throw Error('Проверьте состав каталога');
   const tpl=document.createElement('template');
   tpl.innerHTML=markup;
   const firstPicture=target.querySelector('.mdp-first picture[data-mdp-first]');
   if(firstPicture)tpl.content.querySelector('picture').replaceWith(firstPicture);
   target.replaceChildren(tpl.content);
   const cover=$('.fp-hero img'), hero=$('.fp-hero'), title=$('h1');
   title.textContent='Входные двери'+(slug==='vhodnye-dveri'?'':' '+pages[slug]);
   // Three existing banners have their own lettering. Keep the HTML title until the photo loads.
   function syncCover(){
     const ok=cover.complete && cover.naturalWidth>0;
     cover.style.visibility=ok?'visible':'hidden';
     hero.classList.toggle('has-photo',ok);
     title.className=ok && slug!=='cmdoors'?'fp-hidden':'fp-hero-title';
   }
   if(slug==='cmdoors')title.innerHTML='<span>Входные двери</span> <strong>COMMAND DOORS</strong>';
   cover.onload=cover.onerror=syncCover;
   if(!firstPicture){
     $('.fp-hero source').srcset=banners[slug][0];
     cover.src=banners[slug][1];
   }
   syncCover();
   $('#fp-title').textContent=pages[slug];
   $('.fp-top nav').innerHTML=Object.entries(pages).map(([k,name])=>'<a href="https://magazin-dveri-i-pola.ru/'+k+'" data-door-path="/'+k+'"'+(slug===k?' aria-current="page"':'')+'>'+name+'</a>').join('');
   start(factory);
   target.dataset.ready='1';
 }).catch(err=>{
   console.error('Входные двери',err);target.dataset.ready='error';
   const el=$('.fp-wrap')||target;el.removeAttribute('inert');
   el.innerHTML='<div style="padding:100px 5%;text-align:center">Не удалось загрузить каталог. <button type="button" class="fp-btn fp-dark">Повторить</button> или <a href="tel:+79168371959">позвонить в магазин</a>.</div>';
   el.querySelector('button').onclick=()=>location.reload();
 });

 function start({products,categories,build}){
  const attr={'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'};
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>attr[c]);
  const icon=id=>'<svg aria-hidden="true"><use href="#fpi-'+id+'"/></svg>';
  const norm=s=>String(s).toLowerCase().replace(/ё/g,'е').replace(/[,]/g,'.').replace(/\s+/g,' ').trim();
  const collator=new Intl.Collator('ru',{numeric:true});
  const money=n=>n==null?'По запросу':n.toLocaleString('ru-RU',{maximumFractionDigits:2})+' ₽';
  const byID=new Map(products.map(p=>[p.id,p]));
  const wrap=$('.fp-wrap'),grid=$('#fp-grid'),search=$('#fp-search'),sort=$('#fp-sort'),pager=$('#fp-page');
  const saved=$('.fp-saved'),filters=all('[data-filter]'),modal=$('#fp-modal'),contact=$('#fp-contact'),view=$('#fp-view');
  const qty=$('#fp-quantity'),nav=$('#fp-categories'),picker=$('#fp-picker');
  const storage='mdp-favorites-'+slug+'-v1';
  const storageRead=()=>{try{return new Set(JSON.parse(localStorage.getItem(storage)||'[]').filter(v=>byID.has(v)));}catch{return new Set();}};
  const ready=slug==='vhodnye-dveri',cm=slug==='cmdoors',van=slug==='vandraft';
  const component=van?'Внешняя панель':cm?'Модель двери':'Дверное полотно';
  const brand=ready?'':pages[slug];
  const catName=id=>categories.find(c=>c.id===id)?.name||'';
  const label=p=>[p.name,p.color].filter(Boolean).join(' · ');
  const cardContext=p=>p.series||catName(p.categories[0]);
  const amount=p=>(p.from && p.price!=null?'от ':'')+money(p.price);
  let page=1,selected=categories[0].id,onlySaved=false,current=null,photo=0,fav=storageRead();
  let config,values={},gallery=[],picking;
  const limit=16;
  const scope=()=>onlySaved?products:products.filter(p=>p.categories.includes(selected));
  const cardCat=p=>p.categories.includes(selected)?selected:p.categories[0];
  let category=selected;
  function link(p,full=false){
    const u=new URL('/'+slug,'https://magazin-dveri-i-pola.ru');
    u.searchParams.set('item',p.id);
    u.searchParams.set('section',full?category:cardCat(p));
    if(full)for(const f of config.fields){
      if(f.type==='fixed')continue;
      for(const v of [].concat(f.value))if(v)u.searchParams.append(f.key,v);
    }
    return u.href;
  }
    const motion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth';
  function syncHeader(){
    document.dispatchEvent(new CustomEvent('mdp:cart:visibility',{detail:{open:!!document.querySelector('[data-mdp-cart-modal].open')}}));
  }
  document.addEventListener('close',e=>{
    if(e.target.matches?.('#mdp-entrance-root dialog,dialog#fg-chat'))syncHeader();
  },true);
  function show(d){d.showModal();d.scrollTop=0;syncHeader();}
  for(const d of [modal,contact,view,picker]){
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
    (contact.open?contact:modal.open?modal:$('.mdpen')).append(el);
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

  function image(url,name,lazy=true,fallback=''){
    if(!url)return '<span class="fp-missing">'+icon('chat')+'Фото по запросу</span>';
    return '<img src="'+esc(url)+'" alt="'+esc(name)+'" decoding="async" referrerpolicy="no-referrer"'+(lazy?' loading="lazy"':'')+(fallback?' data-fallback="'+esc(fallback)+'"':'')+'>';
  }
  function loadPhotos(box){
    for(const img of box.querySelectorAll('img')){
      const fail=()=>{
        if(img.dataset.fallback){
          const alt=img.dataset.fallback;delete img.dataset.fallback;img.src=alt;return;
        }
        img.outerHTML=image('');
      };
      img.onerror=fail;
      if(img.complete&&!img.naturalWidth)fail();
    }
  }
  function fillSelect(f,k,items){
    const opts=[...new Set(items.map(p=>p[k]).filter(Boolean))].sort(collator.compare);
    f.length=1;
    opts.forEach(v=>f.add(new Option(v,v)));
    f.hidden=opts.length<2;f.value='';
  }
  function resetSelectors(){
    const items=scope();
    filters.forEach(f=>fillSelect(f,f.dataset.filter,items));
    sort.querySelector('[value=color]').hidden=items.every(p=>!p.color);
  }
  nav.hidden=categories.length<2;
  nav.innerHTML=categories.map(c=>'<button type="button" data-category="'+esc(c.id)+'">'+esc(c.name)+'</button>').join('');
  nav.onclick=e=>{
    const button=e.target.closest('button');
    if(!button)return;
    selected=button.dataset.category;onlySaved=false;
    search.value='';page=1;resetSelectors();render();
  };
  function filtered(items,query,mode,selects){
    const words=norm(query).split(' ').filter(Boolean);
    const active=selects.filter(f=>f.value);
    const result=items.filter(p=>{
      if(!active.every(f=>p[f.dataset.filter||f.dataset.k]===f.value))return false;
      const text=norm([p.name,p.color,p.series,p.group,p.description,p.tags,p.id].join(' '));
      return words.every(w=>text.includes(w));
    });
    if(mode)result.sort((a,b)=>{
      if(mode==='name'||mode==='color')return collator.compare(a[mode]||'',b[mode]||'')||collator.compare(a.name,b.name);
      if(a.price==null||b.price==null)return Number(a.price==null)-Number(b.price==null);
      return (a.price-b.price)*(mode==='price-desc'?-1:1);
    });
    return result;
  }
  function card(p,i){
    const details=ready?'Подробнее':'Собрать';
    const title=ready||cm?p.name:label(p);
    const context=ready||cm?cardContext(p):component;
    const line=ready?'Готовая дверь':cm?'Базовая цена':p.color;
    return '<article data-key="'+esc(p.id)+'"><button class="fp-tile" type="button" aria-label="'+details+' · '+esc(title)+'">'+
      '<span class="fp-stage"><span class="fp-cover">'+image(p.image,title,i>3,p.fallback)+'</span></span>'+
      '<span class="fp-series">'+esc(context)+'</span><span class="fp-name" title="'+esc(title)+'">'+esc(p.name)+'</span>'+
      '<span class="fp-tone" title="'+esc(line)+'">'+esc(line)+'</span>'+
      '<span class="fp-price">'+amount(p)+'</span><span class="fp-cta">'+details+' '+icon('next')+'</span></button>'+
      '<button class="fp-fav" type="button" aria-label="Избранное · '+esc(title)+'" aria-pressed="'+fav.has(p.id)+'">'+icon('heart')+'</button>'+
      '<button class="fp-chat" type="button" title="Написать" aria-label="Написать · '+esc(title)+'">'+icon('chat')+'</button></article>';
  }
  function render(){
    const items=filtered(scope().filter(p=>!onlySaved||fav.has(p.id)),search.value,sort.value,filters);
    const pages=Math.ceil(items.length/limit);
    page=Math.max(1,Math.min(pages,page));
    for(const el of all('[data-category]'))el.setAttribute('aria-pressed',String(!onlySaved&&selected===el.dataset.category));
    saved.setAttribute('aria-pressed',String(onlySaved));
    saved.querySelector('span').textContent=fav.size;
    $('#fp-count').textContent=(onlySaved?'Избранное':'Найдено')+' · '+items.length+' из '+scope().length;
    $('.fp-reset').hidden=!(onlySaved||search.value||sort.value||filters.some(f=>f.value));
    const rows=items.slice((page-1)*limit,page*limit);
    grid.innerHTML=rows.map(card).join('') || '<div class="fp-empty">'+(onlySaved&&!fav.size?'В избранном пока пусто':'Ничего не найдено')+'<br><button class="fp-quiet" data-clear>Показать все товары</button></div>';
    loadPhotos(grid);
    $('.fp-tail').hidden=pages<2;
    pager.replaceChildren();
    for(let i=1;i<=pages;i++)pager.add(new Option(i+' из '+pages,i));
    pager.value=String(page);
    $('#fp-prev').disabled=page===1;$('#fp-next').disabled=page>=pages;
  }
  function reset(){
    search.value=sort.value='';onlySaved=false;
    resetSelectors();page=1;render();
  }
  $('.fp-reset').onclick=reset;
  search.oninput=()=>{page=1;render();};
  for(const el of filters.concat(sort))el.onchange=search.oninput;
  saved.onclick=()=>{onlySaved=!onlySaved;search.value='';resetSelectors();page=1;render();};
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
    else if(e.target.closest('.fp-tile')){openProduct(p);}
  };

  function setPhoto(i){
    const n=gallery.length;
    photo=(i+n)%n;
    const c=gallery[photo],box=$('.fp-view-image');
    box.innerHTML=image(c.url,c.name,false,c.fallback);
    loadPhotos(box);
  }
  function enlarge(photos,i=0){
    gallery=photos.filter(x=>x.url);
    if(!gallery.length)return;
    setPhoto(i);
    all('[data-roll]').forEach(el=>el.hidden=gallery.length<2);
    show(view);
  }
  function doorPhotos(){
    return [{url:config.image,name:config.outside},{url:config.image2,name:config.inside||'Внутренняя сторона'}];
  }
  function showDoor(){
    const area=$('.fp-photo'),photos=doorPhotos();
    area.innerHTML=photos.map(({url,name},i)=>{
      if(!url&&ready)return '';
      const choose=!url&&config.error;
      const title=choose?'Выбрать панель':i?'Изнутри':(ready&&!config.image2)?'Фото двери':'Снаружи';
      return '<button type="button" class="fp-side" data-side="'+i+'"><span>'+(choose?icon('plus'):image(url,name,false))+'</span><b>'+title+' '+icon(choose?'next':url?'zoom':'chat')+'</b></button>';
    }).join('');
    loadPhotos(area);
    const mini=$('.fp-mini');
    mini.innerHTML=photos.filter(p=>p.url).map(p=>image(p.url,p.name,false)).join('');
    loadPhotos(mini);
  }
  $('.fp-photo').onclick=e=>{
    const button=e.target.closest('button');
    if(!button)return;
    if(button.dataset.side==='1'&&config.error)return pick('panel');
    if(button.querySelector('.fp-missing'))return talk(current,true,true);
    enlarge(doorPhotos(),Number(button.dataset.side));
  };
  $('.fp-peek').onclick=()=>enlarge(doorPhotos());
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
    const photo=$('.fp-photo').getBoundingClientRect();
    const visible=photo.bottom-modal.getBoundingClientRect().top;
    $('.fp-peek').hidden=!modal.open||visible>Math.max(70,photo.height*.5);
  }
  modal.addEventListener('scroll',pin,{passive:true});
  $('.fp-summary').addEventListener('scroll',pin,{passive:true});
  window.addEventListener('resize',pin,{passive:true});
  const area=$('#fp-options'),list=$('#fp-list'),find=$('.fp-find input'),orders=$('#fp-pick-sort'),facets=all('#fp-picker [data-k]');
  const choicesOf=c=>[...new Set([c?.image,...(c?.images||[])].filter(Boolean))].map(url=>({url,name:label(c),fallback:c.fallback}));
  function priceText(p,main=false){
    if(p.price===undefined)return '';
    if(main)return amount(p);
    if(p.price===0)return 'Включено';
    return (p.from||p.price==null?'':'+ ')+amount(p);
  }
  function renderChoices(){
    const items=filtered(picking.choices,find.value,orders.value,facets);
    $('#fp-pick-count').textContent='Найдено · '+items.length+' из '+picking.choices.length;
    list.innerHTML=items.map((c,i)=>{
      const selected=c.id===picking.value;
      const pics=choicesOf(c);
      const thumb=pics.map(p=>image(p.url,p.name,i>3,p.fallback)).join('');
      return '<div class="fp-choice-card'+(selected?' picked':'')+'">'+
        (thumb?'<button type="button" data-zoom="'+esc(c.id)+'" aria-label="Увеличить фото · '+esc(label(c))+'">'+thumb+icon('zoom')+'</button>':'')+
        '<button type="button" data-choose="'+esc(c.id)+'"><b>'+esc(c.name)+'</b><small>'+esc(c.color||c.series||'')+'</small>'+
        (c.description&&picking.key!=='product'?'<small>'+esc(c.description)+'</small>':'')+
        '<strong>'+priceText(c,picking.key==='product')+'</strong><span>'+(selected?'Выбрано':'Выбрать')+'</span></button></div>';
    }).join('')||'<p class="fp-empty">Попробуйте изменить запрос или сбросить фильтры.</p>';
    loadPhotos(list);
  }
  function clearPicker(){
    find.value=orders.value='';
    facets.forEach(f=>f.value='');
    renderChoices();picker.scrollTop=0;
  }
  function pick(key){
    picking=key==='product'?{key,label:component,value:current.id,choices:products.filter(p=>p.categories.includes(category))}:config.fields.find(f=>f.key===key);
    if(!picking||!picking.choices?.length)return;
    $('#fp-pick-title').textContent=picking.label;
    orders.innerHTML=sort.innerHTML;
    orders.querySelector('[value=color]').hidden=!picking.choices.some(c=>c.color);
    for(const f of facets)fillSelect(f,f.dataset.k,picking.choices);
    clearPicker();show(picker);
  }
  find.oninput=renderChoices;
  facets.concat(orders).forEach(f=>f.onchange=renderChoices);
  $('#fp-clear').onclick=clearPicker;
  list.onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.hasAttribute('data-zoom'))return enlarge(choicesOf(picking.choices.find(c=>c.id===b.dataset.zoom)));
    const k=picking.key,v=b.dataset.choose;
    picker.close();
    if(v===picking.value)return;
    if(k==='product')current=byID.get(v);
    else values[k]=v;
    refresh(k);
    const el=area.querySelector('[data-pick="'+k+'"]');
    el?.focus({preventScroll:true});
  };
  function field(f){
    const k=esc(f.key),text=esc(f.label),c=f.choices?.find(o=>o.id===f.value);
    const hint=f.hint?'<p class="fp-muted">'+esc(f.hint)+'</p>':'';
    if(f.type==='select')return '<label>'+text+'<select data-change="'+k+'">'+f.choices.map(o=>'<option value="'+esc(o.id)+'"'+(f.value===o.id?' selected':'')+'>'+esc(o.name)+'</option>').join('')+'</select>'+hint+'</label>';
    if(f.type==='checks')return '<fieldset><legend>'+text+'</legend>'+f.choices.map(o=>
      '<label class="fp-check"><input type="checkbox" data-change="'+k+'" value="'+esc(o.id)+'"'+(f.value.includes(o.id)?' checked':'')+'><span>'+esc(o.name)+'</span><b>'+priceText(o)+'</b></label>').join('')+hint+'</fieldset>';
    const pics=choicesOf(c);
    const show=pics.length?'<button type="button" class="fp-component" data-show="'+k+'" aria-label="Увеличить фото · '+text+'">'+pics.map(p=>image(p.url,p.name,false,p.fallback)).join('')+'</button>':'';
    const name=esc(c?label(c):f.type==='fixed'?f.value:'Выберите вариант');
    const desc=c?.description&&k!=='product'?'<p class="fp-muted">'+esc(c.description)+'</p>':'';
    const info='<span><small>'+text+'</small><b>'+name+'</b>'+(c?'<em>'+priceText(c,k==='product')+'</em>':'')+'</span>';
    return '<div class="fp-field"><div class="fp-row">'+show+(f.type==='fixed'?'<div class="fp-fixed">'+info+'</div>':'<button type="button" data-pick="'+k+'"'+(!c?' class="fp-required"':'')+'>'+info+icon('next')+'</button>')+'</div>'+desc+hint+'</div>';
  }
  area.onclick=e=>{
    const el=e.target.closest('button');
    if(!el)return;
    if(el.dataset.pick)pick(el.dataset.pick);
    if(el.dataset.show){
      const f=config.fields.find(f=>f.key===el.dataset.show);
      enlarge(choicesOf(f?f.choices.find(c=>c.id===f.value):current));
    }
  };
  area.onchange=e=>{
    const el=e.target,k=el.dataset.change;if(!k)return;
    const check=el.type==='checkbox';
    values[k]=check?all('[data-change="'+k+'"]:checked').map(i=>i.value):el.value;
    refresh(k);
    all('[data-change="'+k+'"]').find(i=>i.value===el.value)?.focus({preventScroll:true});
  };
  function refresh(key=''){
    config=build(current.id,category,values,key);
    values=Object.fromEntries(config.fields.map(f=>[f.key,f.value]));
    const out={key:'product',type:'gallery',label:component,choices:[current],value:current.id};
    area.innerHTML=ready?'':[out,...config.fields].map(field).join('');
    area.hidden=ready;
    loadPhotos(area);
    const name=label(current);
    $('#fp-name').textContent=name;
    $('#fp-category').textContent=[brand,catName(category)].filter(Boolean).join(' · ');
    $('.fp-peek b').textContent=name;
    $('.fp-peek small').textContent=config.inside||cardContext(current);
    $('.fp-cost b').textContent=amount(current);
    $('.fp-cost small').textContent=ready?'за дверь':cm?'базовая цена':van?'за внешнюю панель':'за полотно';
    $('#fp-selection').textContent=ready?name:catName(category);
    $('#fp-code').textContent=ready?catName(category):brand;
    $('#fp-like').setAttribute('aria-pressed',String(fav.has(current.id)));
    $('.fp-specs dl').innerHTML=config.specs.map(([k,v])=>'<div'+(!k||String(v).length>210?' class="fp-long"':'')+'>'+(k?'<dt>'+esc(k)+'</dt>':'')+'<dd>'+esc(v)+'</dd></div>').join('');
    $('.fp-specs').hidden=!config.specs.length;
    showDoor();
    calculate();pin();
  }
  function openProduct(p,initial={},cat=cardCat(p)){
    category=cat;current=p;values=initial;qty.value='1';
    $('.fp-specs').open=matchMedia('(min-width:821px)').matches;
    $('#fp-order h3').textContent=ready?'Ваш выбор':'Комплектация';
    refresh();show(modal);
    $('#fp-order').scrollTop=$('.fp-summary').scrollTop=modal.scrollTop=0;
    pin();
  }
  $('#fp-like').onclick=()=>toggleFav(current);
  function calculate(){
    const n=Number(qty.value);
    const ok=/^\d+$/.test(qty.value)&&Number.isSafeInteger(n)&&n>=1&&n<=100000000&&Number.isSafeInteger(n*Math.round((config.price||0)*100));
    const total=ok&&!config.error?(config.from?'от ':'')+money(config.price>0?Math.round(config.price*100)*n/100:null):'—';
    $('#fp-error').hidden=ok;
    $('#fp-error').textContent=ok?'':'Проверьте количество. Введите целое число от 1.';
    qty.setAttribute('aria-invalid',String(!ok));
    $('[data-step="-1"]').disabled=ok&&n===1;
    $('[data-step="1"]').disabled=ok&&n>=100000000;
    $('.fp-buy strong').textContent=total;
    $('.fp-buy small').textContent=config.error?'Нужна панель':config.pending?'Известная часть':'Предварительно';
    $('.fp-quote p').textContent=config.error||(!ok?'Проверьте количество':config.price?n+' шт. × '+(config.from?'от ':'')+money(config.price)+' = '+total:'Цена по запросу');
    $('.fp-quote .fp-muted').textContent=config.note||'';
    $('[data-buy]').disabled=!ok;
    $('[data-buy]').innerHTML=config.error?'Выбрать панель':icon('bag')+' В корзину';
    $('[data-buy]').setAttribute('aria-label',config.error?'Выбрать внутреннюю панель':'В корзину');
    return ok?{n,total}:null;
  }
  qty.oninput=calculate;
  for(const el of all('[data-step]'))el.onclick=()=>{
    const q=calculate();
    qty.value=String(q?Math.max(1,q.n+Number(el.dataset.step)):1);
    calculate();
  };
  function summary(p,full=false){
    const lines=[[brand,label(p)].filter(Boolean).join(' · ')];
    if(full){
      if(!ready)for(const [k,v] of Object.entries(config.options)){
        if(!/^(?:Производитель|Характеристики|Комментарий|Расчёт|Примечание|Известная часть)/.test(k))lines.push(k+' — '+v);
      }
      const q=calculate();
      if(q)lines.push(q.n+' шт. · '+(config.error?'нужен подбор панели':(config.pending?'известная часть суммы ':'предварительно ')+q.total));
    }else if(!ready)lines.push(catName(cardCat(p)));
    lines.push(link(p,full));
    return lines.join('\n');
  }
  function talk(p,full=false,photoRequest=false){
    const msg='Здравствуйте! '+(photoRequest?'Пришлите, пожалуйста, фото двери с обеих сторон.':'Подскажите, пожалуйста, цену и наличие.')+'\n'+summary(p,full);
    $('.fp-contact-name').textContent=label(p);
    $('#fp-contact .fp-muted').textContent='Для MAX и ВКонтакте скопируйте текст и вставьте его в чат.';
    $('#fp-contact textarea').value=msg;$('#fp-contact details').open=false;
    $('#fp-tg').href='https://t.me/Van_Aleksandr_Z?text='+encodeURIComponent(msg);
    show(contact);
  }
  $('[data-share]').onclick=()=>copy(link(current,true));
  $('[data-talk]').onclick=$('[data-discuss]').onclick=()=>talk(current,true);
  $('#fp-contact [data-copy]').onclick=()=>copy($('#fp-contact textarea').value);
  $('#fp-modal [data-copy]').onclick=()=>copy(summary(current,true));
  function cart(add){
    if(add&&config.error)return pick('panel');
    const api=window.MDPCart,opener=document.querySelector('[data-mdp-cart-open]');
    if(!api?.add||(!api.open&&!opener)){toast('Корзина недоступна. Скопируйте расчёт и отправьте менеджеру.');return;}
    if(add){
      const q=calculate(),p=current;if(!q)return;
      if(!config.pending&&!(config.price>0)){toast('Проверьте стоимость у менеджера.');return;}
      const productUrl=link(p,true);
      // Корзина изменяет строку по id. Разные размеры, панели, стороны и услуги получают разные id.
      const id='entry-'+slug+'-'+productUrl.split('?')[1]+'-'+(config.pending?'ask':config.price);
      const row={id,sku:cm?'COMMAND-'+p.id:'',
        title:[brand,label(p)].filter(Boolean).join(' — '),category:'Входные двери',quantity:q.n,quantityStep:1,unit:'шт.',
        size:config.size||config.options['Размер']||'',price:config.price??0,pricePending:!!config.pending,
        image:config.image,image2:config.image2||'',options:config.options,productUrl};
      try{
        const prior=api.getItems?.().find(x=>x.id===id);
        if(prior&&(prior.price!==row.price||prior.pricePending!==row.pricePending)){toast('У этой комплектации уже есть согласованная цена. Измените количество в корзине.');return;}
        api.add(row);
      }catch{toast('Не удалось добавить дверь. Проверьте количество и корзину.');return;}
    }
    modal.close();
    if(api.open)api.open();else opener.click();
  }
  $('[data-cart]').onclick=()=>cart(false);
  $('[data-buy]').onclick=()=>cart(true);
  const params=new URLSearchParams(location.search);
  const requested=byID.get(params.get('item'));
  if(requested)selected=requested.categories.includes(params.get('section'))?params.get('section'):requested.categories[0];
  resetSelectors();render();
  if(requested){
    const initial=Object.create(null);
    for(const k of ['size','opening','panel','lock','hardware','molding'])initial[k]=params.get(k);
    initial.extras=params.getAll('extras');
    openProduct(requested,initial);
  }else if(location.hash==='#'+wrap.id)go();
 }
})();
