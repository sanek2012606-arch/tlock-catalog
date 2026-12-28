(()=>{
'use strict';
const ui=["8ca562f7e7c8edad9bed78dd10db0f74672cdb5f","releases/mdp53/resilient/classic.js","mhJJgHN3goq/4zgAJM5lbAz5i/bzpgIZp/IajHHTuSc="];
if(!window.MDP2 || document.querySelector('#mdp-entrance-root'))return;
const loaded=new Map(), factories=new Map();
const pages={'vhodnye-dveri':'Готовые двери','vh-utdoors':'UTDOORS',cmdoors:'COMMAND DOORS',vandraft:'VANDRAFT'};
const hub='vhodnye-dveri',groups=['vandraft','cmdoors','vh-utdoors'];
const query=new URLSearchParams(location.search);
const stream='r3-entry-compare';
const page=document.getElementById('mdp53').dataset.slug;
const onHub=page===hub;
const sep=' · ';
const normName=p=>[p.name,p.color].filter(Boolean).join(sep);
// Shop36. Only the sample uses these defaults. Regular orders remain configurable.
const sampleFiles={"https://vandraft.ru/wp-content/uploads/2025/10/galo_vneshnyaya_antraczit-soft_zoloto_rezultat.png":"galo.png","https://vandraft.ru/wp-content/uploads/2023/03/rimini_vnutrennyaya_belyj-soft-e1678540387312.jpg":"rimini.jpg","https://vhodnye-dveri-39.ru/wp-content/uploads/2024/02/pride-zoloto-red-e1707482045922.jpg":"pride.jpg"};
const storeBase="https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@d46744945ddfabb461c18f1788193cf5e39421a7/releases/mdp53/shop36/",storeMirror="https://raw.githubusercontent.com/sanek2012606-arch/tlock-catalog/d46744945ddfabb461c18f1788193cf5e39421a7/releases/mdp53/shop36/";
const storePhoto=url=>sampleFiles[url]?storeBase+sampleFiles[url]:url;
const initial=['vd-apartment-out-ddcc42c70e','thermo-crystal','ut-t8o8tb5m'];
const qurl=new URL(location.href);
function normalURL(){
 if(qurl.searchParams.get('catalog')==='classic'){
   qurl.searchParams.delete('catalog');
   if(qurl.hash==='#fp-filters')qurl.hash='#entrance-catalog';
   history.replaceState(history.state,'',qurl);
 }
}
function lineFor(g,p,c,n){
 const options={};
 for(const f of c.fields){
  if(f.type==='fixed')continue;
  if(f.type==='checks'){for(const v of f.choices)options[v.id]=f.value.includes(v.id)}
  else options[f.key]=f.value;
 }
 options.quantity=n;
 return {key:g+':'+p.id,options,room:''};
}
function fromURL(src,model,slug){
 const f=factories.get(slug),values={};
 for(const k of ['size','opening','panel','lock','hardware','molding'])if(src.has(k))values[k]=src.get(k);
 const cat=model.categories.includes(src.get('section'))?src.get('section'):model.categories[0];
 const fields=f.build(model.id,cat,values).fields;
 values.extras=(fields.find(x=>x.type==='checks')?.choices||[]).filter(o=>src.getAll('extras').includes(o.id)||['1','true'].includes(src.get(o.id))).map(o=>o.id);
 values.quantity=src.has('quantity')?src.get('quantity'):'1';
 return {values,cat};
}
MDP2.register('entryFull53',async(api,host)=>{
 // Immutable template, SVG sprite, CSS and module manifest. No remote text evaluation.
 const rows=api.text(await api.get(ui)).split('\n');
 const manifest=JSON.parse(rows[4].split('engineFile]=')[1].split('}[slug53]')[0]+'}');
 const [layout,skin]=JSON.parse('['+rows[19].slice('api.mount(target,'.length,-2)+']');
 if(!layout.includes('id="fp-modal"')||!skin.includes('#mdp-entrance-root'))throw Error('Шаблон входных дверей');
 async function acquire(slug){
  if(factories.has(slug))return factories.get(slug);
  if(!loaded.has(slug))loaded.set(slug,(async()=>{
   const [dataPin,enginePin]=manifest[slug];
   const [[data],source]=await Promise.all([api.rows([dataPin]),api.get(enginePin)]);
   // Every pinned factory defines the same global. Capture synchronously before loading the next.
   const old=window.MDPEntryFactory;
   let fac;
   try{
    api.execute('factory-'+slug,source);
    if(!window.MDPEntryFactory||window.MDPEntryFactory===old)throw Error('Конструктор недоступен');
    fac=window.MDPEntryFactory(data);
   }finally{
    if(old===undefined)delete window.MDPEntryFactory;else window.MDPEntryFactory=old;
   }
   if(!fac.products.length||new Set(fac.products.map(p=>p.id)).size!==fac.products.length)throw Error('Проверьте состав каталога');
   factories.set(slug,fac);return fac;
  })().catch(e=>{loaded.delete(slug);throw e}));
  return loaded.get(slug);
 }
 const jobs=onHub?groups.map(g=>acquire(g).catch(()=>null)):null;
 const hostFactory=await acquire(page);

 const existingUp=document.getElementById('utdoors-left-up');
 const style=document.createElement('style');style.textContent=skin;style.id='mdp-entry-original';
 const target=document.createElement('div');target.id='mdp-entrance';target.dataset.page=page;
 target.innerHTML=layout;
 const $=s=>target.querySelector(s),all=s=>Array.from(target.querySelectorAll(s));
 const art=host.querySelector('#shop');
 const shell=$('#mdp-entrance-root');shell.dataset.full='53';shell.dataset.mdpShell='';shell.dataset.mounted='1';
 $('.fp-hero').remove();
 const feature=art.querySelector('.feature');
 if(onHub)art.replaceChildren(feature);
 else{
  const header=art.querySelector('.shell');
  header.querySelector('nav.tabs')?.remove();
  for(const s of [...header.children])if(!s.matches('h1,.crumb,.ux-choice'))s.remove();
  art.replaceChildren(header);
 }
 host.before(style);host.after(target);
 const extra=host.querySelector('.mdp53-extra');if(extra)target.after(extra);
 host.querySelector('#edit')?.remove();
 $('#fp-title').textContent=onHub?'Готовые двери':'Модели фабрики';
 $('.fp-top nav').remove();
 normalURL();
 if(onHub||page==='cmdoors'){(function(){function loadDocs(){
 const host=document.querySelector('#mdp-entrance');
 if(!host||!host.querySelector('dialog')||document.getElementById('mdp-doc53'))return;
 const d=document.createElement('script');d.id='mdp-doc53';d.src="https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@03dae4e326ad25011bd23fa0a304ac17707cafac/releases/mdp53/door5/713b1bf57650163b42b0a8881d9d7c2bcfc5602a7fb9b7001f84b388fe998512.js";d.crossOrigin='anonymous';d.integrity="sha384-maNpRSrwtnIaz1GbwXs8c8bkk2ravL+puLSkh53BHoW3uEfETxEw1rnk4JNQRdlB";
 d.onload=()=>host.dispatchEvent(new Event('mdp:docsReady'));
 document.head.append(d);
 }document.addEventListener('mdp:catalog',loadDocs,{once:true});loadDocs()})();}
const slug=page;
 start(hostFactory);
 target.dataset.ready='1';host.dataset.started='yes';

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
  let page=1,selected=categories.length>1?'all':categories[0].id,onlySaved=false,current=null,photo=0,fav=storageRead();
  let config,values={},gallery=[],picking;
  const limit=16;
  const scope=()=>onlySaved||selected==='all'?products:products.filter(p=>p.categories.includes(selected));
  const cardCat=p=>p.categories.includes(selected)?selected:p.categories[0];
  let category=selected;
  function link(p,full=false){
    const u=new URL('/'+(full?active:slug),'https://magazin-dveri-i-pola.ru');
    u.searchParams.set('item',p.id);
    u.searchParams.set('section',full?category:cardCat(p));
    if(full)for(const f of config.fields){
      if(f.type==='fixed')continue;
      for(const v of [].concat(f.value))if(v)u.searchParams.append(f.key,v);
    }
    if(full&&arguments[2]&&Number(qty.value)>1)u.searchParams.set('quantity',qty.value);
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
  $('.fp-tail a').onclick=e=>{e.preventDefault();go();};
  const up=$('#utdoors-left-up');
  if(existingUp) up.remove();
  else{
    up.onclick=()=>window.scrollTo({top:0,behavior:motion()});
    const update=()=>{up.hidden=window.scrollY<=250 || (onHub&&feature.getBoundingClientRect().bottom>=innerHeight/2-32) || document.getElementById('mdp-global-footer-root')?.getBoundingClientRect().top<=innerHeight/2+105;};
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
    if(url==='https://cmdoors.ru/uploads/doorsfrontpreview/termo_crystal1.png'&&!fallback)fallback="https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@03dae4e326ad25011bd23fa0a304ac17707cafac/releases/mdp53/r3/art/5.png";
    if(sampleFiles[url]){
      const file=sampleFiles[url];
      return '<img src="'+storeBase+file+'" alt="'+esc(name)+'" decoding="async"'+(lazy?' loading="lazy"':'')+' data-fallback="'+storeMirror+file+'" data-vendor="'+esc(url)+'">';
    }
    if(!url)return '<span class="fp-missing">'+icon('chat')+'Фото по запросу</span>';
    return '<img src="'+esc(url)+'" alt="'+esc(name)+'" decoding="async" referrerpolicy="no-referrer"'+(lazy?' loading="lazy"':'')+(fallback?' data-fallback="'+esc(fallback)+'"':'')+'>';
  }
  function loadPhotos(box){
    for(const img of box.querySelectorAll('img')){
      const fail=()=>{if(!img.isConnected)return;
        if(img.dataset.fallback){
          const alt=img.dataset.fallback;delete img.dataset.fallback;img.src=alt;return;
        }
        if(img.dataset.vendor){
          const original=img.dataset.vendor;delete img.dataset.vendor;img.src=original;return;
        }
        img.onerror=null;img.outerHTML=image('');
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
  const defaultCategory=selected;
  let budget=null;
  function setListing(group,order='',jump=false){
    selected=group;onlySaved=false;page=1;
    search.value='';sort.value=order;if(budget&&jump)budget.value='';
    resetSelectors();render();
    const u=new URL(location.href);
    ['q','section','collection','sort','item','size','opening','panel','lock','hardware','molding','quantity','extras'].forEach(k=>u.searchParams.delete(k));
    if(group!==defaultCategory)u.searchParams.set('collection',group);
    if(order==='price-asc')u.searchParams.set('sort',order);
    if(jump)u.hash='entrance-catalog';
    if(u.href!==location.href)history.replaceState(history.state,'',u.href);
    if(jump){wrap.tabIndex=-1;wrap.focus({preventScroll:true});go()}
  }
  if(ready){
    budget=document.createElement('input');budget.type='text';budget.id='fp-budget';
    budget.inputMode='numeric';budget.autocomplete='off';budget.maxLength=14;
    budget.placeholder='Цена до, ₽';budget.setAttribute('aria-label','Цена до, в рублях');
    budget.oninput=()=>{page=1;render()};
    budget.onkeydown=e=>{if(e.key==='Escape'){budget.value='';budget.oninput()}};
    budget.onblur=()=>{const v=ceiling();if(v!==null&&Number.isFinite(v))budget.value=v.toLocaleString('ru-RU',{useGrouping:true})};
    saved.before(budget);
    art.querySelector('.budget')?.addEventListener('click',e=>{
      const a=e.target.closest('a[data-stock]');
      if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
      e.preventDefault();e.stopPropagation();setListing(a.dataset.stock,'price-asc',true);
    });
  }
  function ceiling(){
    if(!budget)return null;
    const s=budget.value.replace(/\s+/g,'').replace(/(?:₽|руб\.?)$/i,'');
    if(!s&&!budget.value.trim())return null;
    return /^\d+(?:[.,]\d{1,2})?$/.test(s)?Number(s.replace(',','.')):NaN;
  }
  nav.hidden=categories.length<2;
  nav.innerHTML=[...(categories.length>1?[{id:"all",name:"Все"}]:[]),...categories].map(c=>'<button type="button" data-category="'+esc(c.id)+'">'+esc(c.name)+'</button>').join('');
  nav.onclick=e=>{
    const button=e.target.closest('button');
    if(!button)return;
    setListing(button.dataset.category,sort.value);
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
  function recommend(p){
    return van&&featured&&featured.item.id===p.id&&!sort.value&&!onlySaved&&!search.value.trim()&&!filters.some(f=>f.value);
  }
  function card(p,i){
    const showSet=recommend(p);
    const details=ready?'Подробнее':'Рассчитать';
    const title=ready||cm?p.name:label(p);
    const context=showSet?'Комплект в квартиру':ready||cm?cardContext(p):component;
    const line=showSet?'С панелью «Римини»':ready?'Готовая отделка':cm?'Базовая цена':p.color;
    return '<article data-key="'+esc(p.id)+'"><button class="fp-tile" type="button" aria-label="'+details+' · '+esc(title)+'">'+
      '<span class="fp-stage"><span class="fp-cover">'+image(p.image,title,i>3,p.fallback)+'</span></span>'+
      '<span class="fp-series">'+esc(context)+'</span><span class="fp-name" title="'+esc(title)+'">'+esc(p.name)+'</span>'+
      '<span class="fp-tone" title="'+esc(line)+'">'+esc(line)+'</span>'+
      '<span class="fp-price">'+(showSet?money(featured.price):amount(p))+'</span><span class="fp-cta">'+details+' '+icon('next')+'</span></button>'+
      '<button class="fp-fav" type="button" aria-label="Избранное · '+esc(title)+'" aria-pressed="'+fav.has(p.id)+'">'+icon('heart')+'</button>'+
      '<button class="fp-chat" type="button" title="Написать" aria-label="Написать · '+esc(title)+'">'+icon('chat')+'</button></article>';
  }
  function render(){
    const max=ceiling();
    const matches=filtered(scope().filter(p=>!onlySaved||fav.has(p.id)),search.value,sort.value,filters);
    if(van&&featured&&recommend(featured.item)){
      const pos=matches.indexOf(featured.item);
      if(pos>0)matches.unshift(...matches.splice(pos,1));
    }
    const items=max===null?matches:matches.filter(p=>p.price!=null&&p.price<=max);
    budget?.setAttribute('aria-invalid',String(Number.isNaN(max)));
    const from=Math.min(...matches.map(p=>p.price??Infinity));
    const hint=Number.isNaN(max)?'Введите сумму в рублях, например 20 000':onlySaved&&!fav.size?'В избранном пока пусто':max!==null&&Number.isFinite(from)?'С такими параметрами есть двери от '+money(from):'Ничего не найдено';
    const pages=Math.ceil(items.length/limit);
    page=Math.max(1,Math.min(pages,page));
    for(const el of all('[data-category]'))el.setAttribute('aria-pressed',String(!onlySaved&&selected===el.dataset.category));
    saved.setAttribute('aria-pressed',String(onlySaved));
    saved.querySelector('span').textContent=fav.size;
    $('#fp-count').textContent=(onlySaved?'Избранное':'Найдено')+' · '+items.length+' из '+scope().length;
    $('.fp-reset').hidden=!(selected!==defaultCategory||max!==null||onlySaved||search.value||sort.value||filters.some(f=>f.value));
    const rows=items.slice((page-1)*limit,page*limit);
    grid.innerHTML=rows.map(card).join('') || '<div class="fp-empty">' +esc(hint)+'<br><button class="fp-quiet" data-clear>Показать все товары</button></div>';
    loadPhotos(grid);
    $('.fp-tail').hidden=pages<2;
    pager.replaceChildren();
    for(let i=1;i<=pages;i++)pager.add(new Option(i+' из '+pages,i));
    pager.value=String(page);
    $('#fp-prev').disabled=page===1;$('#fp-next').disabled=page>=pages;
  }
  function reset(){
    if(budget)budget.value='';setListing(defaultCategory);
  }
  $('.fp-reset').onclick=reset;
  search.oninput=()=>{page=1;render();};
  for(const el of filters.concat(sort))el.onchange=search.oninput;
  saved.onclick=()=>{if(budget)budget.value='';onlySaved=!onlySaved;search.value='';resetSelectors();page=1;render();};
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
    if(modal.open&&active===primary)$('#fp-like').setAttribute('aria-pressed',String(fav.has(p.id)));
  }
  window.addEventListener('storage',e=>{if(e.key===storage){fav=storageRead();render();if(current&&active===primary)$('#fp-like').setAttribute('aria-pressed',String(fav.has(current.id)));}});
  grid.onclick=e=>{
    if(e.target.closest('[data-clear]'))return reset();
    const p=byID.get(e.target.closest('article')?.dataset.key);
    if(!p)return;
    if(e.target.closest('.fp-fav'))toggleFav(p);
    else if(e.target.closest('.fp-chat'))talk(p);
    else if(e.target.closest('.fp-tile')){
      if(recommend(p))openProduct(p,featured.x.values,featured.x.cat);
      else openProduct(p);
    }
  };
  // Switch only the product window. The filter state of the underlying grid stays independent.
  const primary=slug;
  let active=primary,selectedIndex=-1,previousFocus=null;
  const dialogStore=g=>'mdp-favorites-'+g+'-v1';
  function modalFav(){
    if(active===primary)return fav;
    try{return new Set(JSON.parse(localStorage.getItem(dialogStore(active))||'[]'))}catch{return new Set()}
  }
  function launchProduct(g,p,initialValues={},cat=p.categories[0],slot=-1){
    const fac=factories.get(g);
    if(!fac||!fac.products.includes(p))return toast('Модель не найдена.');
    active=g;selectedIndex=slot;
    current=p;category=cat;values={...initialValues};qty.value=String(values.quantity??1);delete values.quantity;
    modal.dataset.brand=g;modal.dataset.item=p.id;previousFocus=document.activeElement;
    $('.fp-specs').open=matchMedia('(min-width:821px)').matches;
    $('#fp-order h3').textContent=g===hub?'Цена и количество':'Комплектация';
    $('.fp-compare-save').hidden=slot<0;
    $('.fp-project').hidden=false;
    refresh();show(modal);
    $('#fp-order').scrollTop=$('.fp-summary').scrollTop=modal.scrollTop=0;pin();
  }
  function openProduct(p,values={},cat=cardCat(p)){launchProduct(primary,p,values,cat)}
  modal.addEventListener('close',()=>{
    if(modal.open)return;
    const url=new URL(location.href);
    if(url.searchParams.has('item')){
     for(const k of Array.from(url.searchParams.keys()))if(['item','section','panel','hardware','lock','size','opening','quantity','molding','extras'].includes(k)||/^(apartment|home)-extra-\d+$/.test(k))url.searchParams.delete(k);
     history.replaceState(history.state,'',url);
    }
    if(!document.querySelector('dialog[open]')&&previousFocus?.isConnected)previousFocus.focus({preventScroll:true});
  });
  const actions=document.createElement('div');actions.className='fp-inline full-actions';
  actions.innerHTML='<button class="fp-quiet fp-project" type="button">В проект квартиры</button><button class="fp-quiet fp-compare-save" type="button">Сохранить в сравнении</button>';
  $('.fp-buy').before(actions);
  function transfer(toComparison){
   if(config.error)return pick('panel');
   const q=calculate();if(!q){qty.focus();return}
   const line=lineFor(active,current,config,q.n);
   if(toComparison){if(selectedIndex<0)return;rememberChoice(selectedIndex,line);modal.close();return;}
   try{
    if(sessionStorage.getItem('r3-add'))return toast('В проект уже передана дверь. Откройте проект и проверьте его состав.');
    sessionStorage.setItem('r3-add',JSON.stringify(line));location.assign('/dveri-na-kvartiru#extras');
   }catch{toast('Не удалось передать дверь. Проверьте доступ к хранилищу браузера.')}
  }
  $('.fp-project').onclick=()=>transfer(false);$('.fp-compare-save').onclick=()=>transfer(true);
  $('#fp-like').onclick=()=>{
   if(active===primary)return toggleFav(current);
   const set=modalFav();if(set.has(current.id))set.delete(current.id);else set.add(current.id);
   try{localStorage.setItem(dialogStore(active),JSON.stringify([...set]));$('#fp-like').setAttribute('aria-pressed',String(set.has(current.id)))}catch{toast('Не удалось сохранить избранное.')}
  };
  function renderDocs(){
    if(active!=='cmdoors')return;
    if(!onHub)return window.MDPDocs3Entry?.(modal,current.id,config.specs[0]?.[1],label(current),values);
    if(!window.MDPDocs3?.mount)return;
    const slot=document.createElement('div'),id=current.id;
    slot.dataset.mdpDocs3=active;
    const old=modal.querySelector('[data-mdp-docs3]');
    if(old)old.remove();
    $('.fp-info > .fp-inline').before(slot);
    const {size,opening,lock,hardware,panel}=values;
    window.MDPDocs3.mount(slot,{section:active,factory:'COMMAND',id,sku:'COMMAND-'+id,series:config.specs[0]?.[1],variant:label(current),mode:'base',leaves:[],config:{size,opening,lock,hardware,panel}});
  }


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
  // The door preview and the price editor share one factory picker.
  const panelEdit=document.createElement('button');
  panelEdit.type='button';
  panelEdit.className='fp-panel-edit';
  panelEdit.hidden=true;
  panelEdit.setAttribute('aria-haspopup','dialog');
  panelEdit.setAttribute('aria-controls','fp-picker');
  panelEdit.onclick=()=>pick('panel');
  $('.fp-photo').after(panelEdit);
  // Use only the active factory's own compatible choices and recalculation.
  const quick=document.createElement('div');
  quick.className='fp-quick29'; quick.hidden=true;
  quick.setAttribute('role','group');quick.setAttribute('aria-label','Быстрый выбор внутренней панели');
  panelEdit.after(quick);
  quick.onclick=e=>{
    const b=e.target.closest('button[data-finish]');
    if(!b||b.getAttribute('aria-pressed')==='true')return;
    const f=config.fields.find(x=>x.key==='panel'&&x.type!=='fixed');
    const item=f?.choices?.find(x=>x.id===b.dataset.finish);
    if(!item)return;
    const i=Array.from(quick.children).indexOf(b);
    values.panel=item.id;
    refresh('panel');
    quick.children[i]?.focus({preventScroll:true});
  };
  function shortcuts(panel,chosen){
    quick.replaceChildren();
    quick.hidden=!panel;
    if(!panel)return;
    const opts=panel.choices;
    const show=[],seen=new Set();
    function take(c){
      if(!c||show.includes(c)||show.length>=3)return;
      seen.add(norm(c.color||c.name));show.push(c);
    }
    const designs=new Set();
    for(const c of opts){
      if(designs.has(c.name)||seen.has(norm(c.color||c.name)))continue;
      designs.add(c.name);take(c);
    }
    for(const c of opts)if(!seen.has(norm(c.color||c.name)))take(c);
    for(const c of opts)take(c);
    if(chosen&&!show.includes(chosen))show[show.length-1]=chosen;
    for(const c of show){
      const b=document.createElement('button');
      b.type='button'; b.dataset.finish=c.id;
      b.setAttribute('aria-pressed',String(c===chosen));
      b.setAttribute('aria-label',label(c)+(priceText(c)?' · '+priceText(c):''));
      const pic=active!=='cmdoors'&&c.image?image(c.image,label(c),false,c.fallback):'';
      b.innerHTML=pic+'<span><b>'+esc(c.color||c.name)+'</b><small>'+esc(c.color?c.name:'')+'</small></span>';
      const img=b.querySelector('img');
      if(img){const fail=()=>img.remove();img.onerror=fail;if(img.complete&&!img.naturalWidth)fail()}
      quick.append(b);
    }
  }
  $('.fp-buy strong').setAttribute('aria-live','polite');
  const guide=document.createElement('p');
  guide.className='fp-guide';
  guide.hidden=true;
  $('#fp-options').before(guide);
  function guidePanel(){
    const available=key=>config.fields.find(f=>f.key===key&&f.type!=='fixed'&&f.choices?.length);
    const panel=active!==hub&&available('panel');
    const chosen=panel&&panel.choices.find(c=>c.id===panel.value);
    const editable=panel&&(!chosen||panel.choices.length>1);
    modal.toggleAttribute('data-panel-guide',!!editable);
    panelEdit.hidden=!editable;
    shortcuts(editable?panel:null,chosen);
    panelEdit.innerHTML=panelEdit.hidden?'':'<span>'+(chosen?'<small>Внутренняя панель</small><strong>'+esc(label(chosen))+'</strong>':'<strong>Выберите панель изнутри</strong>')+'</span><b>Все '+panel.choices.length+' '+icon('next')+'</b>';
    guide.hidden=!editable;
    guide.textContent='';
    if(active===hub){
      guide.hidden=false;
      guide.textContent='У этой модели фиксированная отделка. Нужна другая внутренняя панель? ';
      const pickFactory=document.createElement('button');
      pickFactory.type='button';pickFactory.textContent='Сравнить фабрики →';
      pickFactory.onclick=()=>{
        const t=art.querySelector('.bar');
        modal.addEventListener('close',()=>{t.tabIndex=-1;t.focus({preventScroll:true});t.scrollIntoView({block:'start',behavior:motion()})},{once:true});
        modal.close();
      };
      guide.appendChild(pickFactory);return;
    }
    if(!editable)return;
    const items=[active==='vandraft'?'обе панели':'внутреннюю панель'];
    if(available('lock')?.choices.length>1)items.push('замки');
    if(available('hardware')?.choices.length>1)items.push(active==='vandraft'?'ручку':'фурнитуру');
    if(available('size')?.choices.length>1)items.push('размер');
    if(available('opening')?.choices.length>1)items.push('сторону открывания');
    const last=items.pop();
    guide.textContent='Можно изменить '+(items.length?items.join(', ')+' и ':'')+last+'.';
    return panel;
  }
  function showDoor(){
    const panel=guidePanel();
    const area=$('.fp-photo'),photos=doorPhotos();
    area.innerHTML=photos.map(({url,name},i)=>{
      if(!url&&active===hub&&i>0)return '';
      const choose=!url&&config.error;
      if(i===1&&choose&&panel)return '<button type="button" class="fp-side fp-side-pick" data-side="1" aria-haspopup="dialog" aria-controls="fp-picker"><span><strong>'+icon('plus')+'Выбрать внутреннюю панель</strong></span><b>Варианты · '+panel.choices.length+' '+icon('next')+'</b></button>';
      const title=choose?'Выбрать панель':i?'Изнутри':(active===hub&&!config.image2)?'Фото двери':'Снаружи';
      return '<button type="button" class="fp-side" data-side="'+i+'"><span>'+(choose?icon('plus'):image(url,name,false))+'</span><b>'+title+' '+icon(choose?'next':url?'zoom':'chat')+'</b></button>';
    }).join('');
    loadPhotos(area);
    if(active==='cmdoors'){
      for(const img of area.querySelectorAll('.fp-side img')){
        if(img.naturalWidth)continue;
        const wait=document.createElement('span');
        wait.className='wait27';wait.hidden=true;
        wait.textContent='Запросить фото';
        img.after(wait);
        img.addEventListener('load',()=>wait.remove(),{once:true});
        setTimeout(()=>{if(img.isConnected&&!img.naturalWidth)wait.hidden=false},2500);
      }
    }
    const mini=$('.fp-mini');
    mini.innerHTML=photos.filter(p=>p.url).map(p=>image(p.url,p.name,false)).join('');
    loadPhotos(mini);
  }
  $('.fp-photo').onclick=e=>{
    const button=e.target.closest('button');
    if(!button)return;
    if(button.dataset.side==='1'&&config.error)return pick('panel');
    if(button.querySelector('.fp-missing')||(active==='cmdoors'&&!button.querySelector('img')?.naturalWidth))return talk(current,true,true);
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
        '<strong>'+priceText(c,['product','swap'].includes(picking.key))+'</strong><span>'+(selected?'Выбрано':'Выбрать')+'</span></button></div>';
    }).join('')||'<p class="fp-empty">Попробуйте изменить запрос или сбросить фильтры.</p>';
    loadPhotos(list);
  }
  function clearPicker(){
    find.value=orders.value='';
    facets.forEach(f=>f.value='');
    renderChoices();picker.scrollTop=0;
  }
  let photoPicker=false;
  function pick(key){
    photoPicker=key==='panel'&&(document.activeElement===panelEdit||document.activeElement?.classList.contains('fp-side-pick'));
    const products=factories.get(active).products,component=active==='vandraft'?'Внешняя панель':active==='cmdoors'?'Модель двери':'Дверное полотно';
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
    const fromPhoto=k==='panel'&&photoPicker;
    picker.close();
    if(k==='swap'){
      const g=groups[picking.slot],p=factories.get(g).products.find(x=>x.id===v);
      if(p)launchProduct(g,p,{},p.categories[0],picking.slot);
      return;
    }
    if(v===picking.value)return;
    if(k==='product')current=factories.get(active).products.find(p=>p.id===v);
    else values[k]=v;
    refresh(k);
    const el=fromPhoto&&!panelEdit.hidden?panelEdit:area.querySelector('[data-pick="'+k+'"]');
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
    const name=esc(c?label(c):f.type==='fixed'?f.value:k==='panel'?'Выберите панель':'Выберите вариант');
    const desc=c?.description&&k!=='product'?'<p class="fp-muted">'+esc(c.description)+'</p>':'';
    const info='<span><small>'+text+'</small><b>'+name+'</b>'+(c?'<em>'+priceText(c,k==='product')+'</em>':'')+'</span>';
    return '<div class="fp-field"><div class="fp-row">'+show+(f.type==='fixed'?'<div class="fp-fixed">'+info+'</div>':'<button type="button" aria-haspopup="dialog" aria-controls="fp-picker" data-pick="'+k+'"'+(!c?' class="fp-required"':'')+'>'+info+(k==='panel'&&c&&f.choices.length>1?'<span class="fp-edit-label">Заменить</span>':'')+icon('next')+'</button>')+'</div>'+desc+hint+'</div>';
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
    const fac=factories.get(active),ready=active===hub,van=active==='vandraft',cm=active==='cmdoors';
    const catName=id=>fac.categories.find(c=>c.id===id)?.name||'',brand=ready?'':pages[active];
    const component=van?'Внешняя панель':cm?'Модель двери':'Дверное полотно';
    modal.dataset.item=current.id;modal.dataset.brand=active;
    config=fac.build(current.id,category,values,key);
    if(active==='vh-utdoors'&&!/титан/i.test(current.name))config.specs=config.specs.filter(([k,v])=>k||!v.includes('Для модели «Титан»'));
    if(!cm)modal.querySelectorAll('[data-mdp-docs3]').forEach(x=>x.remove());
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
    $('#fp-like').setAttribute('aria-pressed',String(modalFav().has(current.id)));
    $('.fp-specs dl').innerHTML=config.specs.map(([k,v])=>'<div'+(!k||String(v).length>210?' class="fp-long"':'')+'>'+(k?'<dt>'+esc(k)+'</dt>':'')+'<dd>'+esc(v)+'</dd></div>').join('');
    $('.fp-specs').hidden=!config.specs.length;
    showDoor();
    if(cm){
     const forward=renderDocs;
     if(!target.dataset.docsHook){target.dataset.docsHook='1';target.addEventListener('mdp:docsReady',forward)}
     forward();
    }
    calculate();pin();
  }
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
    const brand=(full?active:primary)===hub?'':pages[full?active:primary];const lines=[[brand,label(p)].filter(Boolean).join(' · ')];
    if(full){
      if(active!==hub)for(const [k,v] of Object.entries(config.options)){
        if(!/^(?:Производитель|Характеристики|Комментарий|Расчёт|Примечание|Известная часть)/.test(k))lines.push(k+' — '+v);
      }
      const q=calculate();
      if(q)lines.push(q.n+' шт. · '+(config.error?'нужен подбор панели':(config.pending?'известная часть суммы ':'предварительно ')+q.total));
    }else if(!ready)lines.push(catName(cardCat(p)));
    if(!full&&recommend(p))lines.push('Внутренняя панель «Римини», ручка «Прайд золото»',money(featured.price),featured.url);
    else lines.push(link(p,full,true));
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
  $('[data-share]').onclick=()=>copy(link(current,true,true));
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
      const id='entry-'+active+'-'+productUrl.split('?')[1]+'-'+(config.pending?'ask':config.price);
      const row={id,sku:active==='cmdoors'?'COMMAND-'+p.id:p.id,
        title:[active===hub?'':pages[active],label(p)].filter(Boolean).join(' — '),category:'Входные двери',quantity:q.n,quantityStep:1,unit:'шт.',
        size:config.size||config.options['Размер']||'',price:config.price??0,pricePending:!!(config.pending||config.from||!(config.price>0)),
        image:storePhoto(config.image),image2:storePhoto(config.image2)||'',options:config.options,productUrl};
      try{
        const prior=api.getItems?.().find(x=>x.id===id);
        if(prior)row.sku=prior.sku||'';
        if(prior&&(prior.price!==row.price||prior.pricePending!==row.pricePending)){toast('У этой комплектации уже есть согласованная цена. Измените количество в корзине.');return;}
        api.add(row);
      }catch{toast('Не удалось добавить дверь. Проверьте количество и корзину.');return;}
    }
    modal.close();
    if(api.open)api.open();else opener.click();
  }
  $('[data-cart]').onclick=()=>cart(false);
  $('[data-buy]').onclick=()=>cart(true);
  // Comparison uses the same constructors as the card, including exact extras.
  const cards=[],pending=new Set(groups.map((g,i)=>i));let index=2;
  const order=[2,1,0];
  const stageEl=art.querySelector('.stage');
  function getChoice(i,p,prior){
    const g=groups[i],fac=factories.get(g);
    if(!p||!fac)return;
    const cat=p.categories[0],v=prior?.options||{};
    const fields=fac.build(p.id,cat,v).fields;
    const panel=fields.find(f=>f.key==='panel');
    const values={...v,extras:(fields.find(f=>f.type==='checks')?.choices||[]).filter(x=>v[x.id]===true).map(x=>x.id)};
    // Only the three sample quotes have an example panel. No preselection on normal stock cards.
    if(panel&&!panel.value&&!prior&&p.id===initial[i]){
      if(g==='vandraft'&&cat==='apartment'){
        values.panel='vd-apartment-in-5a5afec8ea';
        values.hardware='handle-4';
      }else values.panel=panel.choices[0].id;
    }
    const conf=fac.build(p.id,cat,values);
    const n=Number.isSafeInteger(v.quantity)&&v.quantity>0&&v.quantity<=100000000?v.quantity:1;
    const line=lineFor(g,p,conf,n);
    return {p,g,conf,n,key:line.key,line,values:{...values,quantity:n}};
  }
  function rememberChoice(i,line){
   const fac=factories.get(groups[i]),p=fac.products.find(x=>line.key===groups[i]+':'+x.id);
   cards[i]=getChoice(i,p,line);index=i;
   try{
    let prev=JSON.parse(sessionStorage.getItem(stream)||'[]');
    sessionStorage.setItem(stream,JSON.stringify(groups.map((g,i)=>cards[i]?{key:cards[i].key,line:cards[i].line}:prev?.[i])));
   }catch{}
   drawComparison();
  }
  function swap(i){
   const g=groups[i],fac=factories.get(g);
   picking={key:'swap',slot:i,label:pages[g],value:cards[i].p.id,choices:fac.products};
   $('#fp-pick-title').textContent=pages[g];orders.innerHTML=sort.innerHTML;
   for(const f of facets)fillSelect(f,f.dataset.k,picking.choices);
   clearPicker();show(picker);
  }
  function openSample(i){
    const m=cards[i];if(!m)return;
    launchProduct(m.g,m.p,m.values,m.p.categories[0],i);
  }
  function drawComparison(){
    const assets={"5": "https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@03dae4e326ad25011bd23fa0a304ac17707cafac/releases/mdp53/r3/art/5.png", "12": "https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@03dae4e326ad25011bd23fa0a304ac17707cafac/releases/mdp53/r3/art/12.jpg", "s176": "https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@03dae4e326ad25011bd23fa0a304ac17707cafac/releases/mdp53/r3/art/s176.jpg", "s92": "https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@03dae4e326ad25011bd23fa0a304ac17707cafac/releases/mdp53/r3/art/s92.jpg", "s94": "https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@03dae4e326ad25011bd23fa0a304ac17707cafac/releases/mdp53/r3/art/s94.jpg"},scale=['s176','s92','s94'],ids=[null,'5','12'];
    const next='<svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h19M14 5l7 7-7 7"/></svg>',mark='<svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20 20 4M5 4h15v15"/></svg>';
    const sample=i=>cards[i].p.id===initial[i];
    const title=i=>sample(i)?['Гало · Антрацит софт','TERMO CRYSTAL','Грани · Дуб лофт'][i]:normName(cards[i].p);
    function plate(i,big=false){
      const m=cards[i],src=i!==0&&sample(i)?assets[ids[i]]:m.conf.image;
      return '<span class="plate '+(big?'large':'')+'" data-i="'+i+'"><span class="wall"><img class="finish" alt="" src="'+assets[scale[i]]+'"></span><span class="base"></span><span class="object">'+image(src,title(i),false)+'</span></span>';
    }
    const bar=art.querySelector('.bar'),stage=art.querySelector('.stage'),comp=art.querySelector('#comparison');
    if(!cards[index]&&!pending.has(index))index=cards.findIndex(Boolean);
    let at=index;
    if(cards[at]){
      const g=groups[at];
      stage.innerHTML='<button type="button" class="fp-feature-open" data-open="'+at+'" aria-label="Рассчитать '+esc(title(at))+'">'+plate(at,true)+'</button><button type="button" class="caption" data-open="'+at+'"><span><b>'+esc(title(at))+'</b><span>Рассчитать дверь</span></span>'+mark+'</button>';
      loadPhotos(stage);
    }else if(!pending.size)stage.innerHTML='<a class="caption" href="#entrance-catalog">Готовые двери</a>';
    const switcher=art.querySelector('.view32');
    const choices=order.filter(i=>cards[i]);
    if(switcher){
      switcher.querySelectorAll('[data-slide]').forEach(b=>{
        const i=+b.dataset.slide;
        b.setAttribute('aria-pressed',String(i===at));
        b.disabled=!cards[i];
      });
      const label=switcher.querySelector('[role=status]');
      if(cards[at])label.textContent=pages[groups[at]]+' · '+title(at);
    }
    const many=choices.length>1;
    if(cards[at]&&many){
      stage.insertAdjacentHTML('beforeend','<button type="button" class="turn32" data-by="-1" aria-label="Предыдущая дверь">'+next+'</button><button type="button" class="turn32" data-by="1" aria-label="Следующая дверь">'+next+'</button>');
    }
    if(!bar.firstElementChild)bar.innerHTML='<h2>Варианты комплектации</h2>';
    comp.setAttribute('aria-busy',String(!!pending.size));
    const previous=Array.from(comp.querySelectorAll('.exhibit'));
    const expanded=previous.map(v=>v.querySelector('details')?.open);
    const focused=comp.contains(document.activeElement)?document.activeElement:null;
    const focusIndex=previous.findIndex(el=>el.contains(focused));
    const focusSelector=focused?.tagName==='A'?'a':focused?.tagName==='SUMMARY'?'summary':focused?.classList[0]?'.'+focused.classList[0]:null;
    comp.innerHTML='<div class="compare wrap">'+order.map(i=>{const g=groups[i];
      const m=cards[i],name='<a href="/'+g+'">'+pages[g]+' '+mark+'</a>';
      if(!m&&pending.has(i))return '<article class="exhibit"><div class="hold27">Загружаем модели…</div><div class="signature">'+name+'</div></article>';
      if(!m)return '<article class="exhibit"><div class="signature">'+name+'</div><p>Нет связи с каталогом</p><button class="secondary" type="button" data-retry="'+i+'">Повторить</button></article>';
      const c=m.conf,price=c.error?'Нужна панель':(c.from?'от ':'')+money(c.price*m.n)+(c.pending?' + по запросу':'');
      const body=Object.entries(c.options).filter(([k,v])=>v&&!/Характеристики|Комментарий|Расчёт/.test(k)).map(([k,v])=>'<p>'+esc(k)+' · '+esc(v)+'</p>').join('');
      return '<article class="exhibit"><button class="exPhoto" data-open="'+i+'" data-hero="'+i+'" type="button" aria-pressed="'+(i===at)+'" aria-label="Рассчитать '+esc(title(i))+'">'+plate(i)+'<span class="rank">0'+(order.indexOf(i)+1)+'</span></button><div class="signature">'+name+'<button type="button" class="desc" data-open="'+i+'">'+esc(title(i))+'</button></div><div class="cmpSum" id="amount'+i+'"><strong>'+price+'</strong><details><summary>Состав и размеры</summary><p>'+m.n+' шт.</p>'+body+'</details></div><div class="cardLinks"><button type="button" class="secondary" data-open="'+i+'">Рассчитать</button><button type="button" class="simple" data-replace="'+i+'">Сменить модель</button></div></article>'
    }).join('')+'</div>';
    loadPhotos(comp);
    const fresh=comp.querySelectorAll('.exhibit');
    fresh.forEach((v,pos)=>{v.classList.toggle('show32',order[pos]===at||!cards[order[pos]])});
    expanded.forEach((v,i)=>{const d=fresh[i]?.querySelector('details');if(v&&d)d.open=true});
    if(focusIndex>=0&&focusSelector)fresh[focusIndex]?.querySelector(focusSelector)?.focus({preventScroll:true});
  }
  function mountComparison(){
    art.insertAdjacentHTML('beforeend','<div class="bar"><h2>Варианты комплектации</h2></div><section id="comparison" aria-label="Варианты комплектации"></section><p class="wrap help">Цена зависит от выбранных панелей, фурнитуры и размера двери. Откройте расчёт, чтобы изменить комплектацию.</p>');
    stageEl.id='view-door32';
    stageEl.insertAdjacentHTML('afterend','<div class="view32" role="group" aria-label="Посмотреть дверь фабрики">'+order.map(i=>'<button type="button" data-slide="'+i+'" aria-pressed="false" aria-controls="view-door32 comparison">'+pages[groups[i]]+'</button>').join('')+'<span role="status" aria-atomic="true"></span></div>');
    function go32(dir,focus){
      let pos=order.indexOf(index);
      for(let j=0;j<3;j++){
        pos=(pos+dir+3)%3;
        if(cards[order[pos]]){index=order[pos];break}
      }
      drawComparison();
      if(focus)art.querySelector(focus)?.focus({preventScroll:true});
    }
    const keys=art.querySelector('.view32');
    keys.addEventListener('keydown',e=>{
      if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
      e.preventDefault();
      if(e.key==='Home'||e.key==='End'){
        const avail=order.filter(i=>cards[i]);
        if(!avail.length)return;
        index=e.key==='Home'?avail[0]:avail[avail.length-1];
        drawComparison();
      }else go32(e.key==='ArrowRight'?1:-1);
      keys.querySelector('[data-slide="'+index+'"]')?.focus({preventScroll:true});
    });
    let touch,swiped=0;
    function startSwipe(e){
      touch=e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null;
    }
    function endSwipe(e){
      if(!touch||!e.changedTouches.length)return;
      const dx=e.changedTouches[0].clientX-touch[0],dy=e.changedTouches[0].clientY-touch[1];
      touch=null;
      if(Math.abs(dx)>48&&Math.abs(dx)>1.5*Math.abs(dy)){
        swiped=Date.now();go32(dx<0?1:-1);
      }
    }
    for(const surface of [stageEl,art.querySelector('#comparison')]){
       surface.addEventListener('touchstart',startSwipe,{passive:true});
       surface.addEventListener('touchend',endSwipe,{passive:true});
       surface.addEventListener('touchcancel',()=>touch=null,{passive:true});
       surface.addEventListener('click',e=>{if(e.detail&&Date.now()-swiped<300){e.stopPropagation();e.preventDefault()}},true);
    }
    function chooseDefault(i,fac){
      const g=groups[i];let match;
      try{match=JSON.parse(sessionStorage.getItem(stream)||'[]')?.[i]}catch{}
      const prev=match?.key===match?.line?.key&&fac.products.find(p=>g+':'+p.id===match?.key);
      cards[i]=getChoice(i,prev||fac.products.find(p=>p.id===initial[i])||fac.products[0],prev?match.line:null);
    }
    groups.forEach((g,i)=>{
      if(factories.has(g)){pending.delete(i);chooseDefault(i,factories.get(g));return}
      jobs[i].then(fac=>{
        pending.delete(i);if(fac)chooseDefault(i,fac);
        if(index<0&&cards[i])index=i;
        drawComparison();
      });
    });
    drawComparison();
    art.addEventListener('click',async e=>{
      const b=e.target.closest('button');if(!b)return;
      const d=b.dataset;
      if('by'in d)go32(+d.by,'[data-by="'+d.by+'"]');
      if('slide'in d&&cards[+d.slide]&&index!==+d.slide){index=+d.slide;drawComparison()}
      if('open'in d)openSample(+d.open);
      if('replace'in d)swap(+d.replace);
      if('retry'in d){
        b.disabled=true;const i=+d.retry;
        try{chooseDefault(i,await acquire(groups[i]));drawComparison()}catch{b.disabled=false;toast('Не удалось получить данные. Повторите позже.')}
      }
    });
  }

  // The example is an ordinary product. A normal deep link works before the factory has loaded.
  const trial=art.querySelector('a[data-example]');
  let featured=null;
  if(trial?.querySelector('[data-set-price]')){
    const u=new URL(trial.href),g=u.pathname.slice(1),f=factories.get(g);
    const item=f?.products.find(p=>p.id===u.searchParams.get('item'));
    if(item){
      const x=fromURL(u.searchParams,item,g),quote=f.build(item.id,x.cat,x.values);
      if(van&&!quote.error&&quote.price>0)featured={item,x,price:quote.price,url:u.href};
      trial.querySelector('[data-set-price]').textContent=quote.error?'Выбрать панель':money(quote.price);
    }
  }
  if(trial)trial.addEventListener('click',event=>{
    if(event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
    const url=new URL(trial.href),g=url.pathname.slice(1);
    const sample=factories.get(g)?.products.find(p=>p.id===url.searchParams.get('item'));
    if(!sample||modal.open)return;
    event.preventDefault();
    const x=fromURL(url.searchParams,sample,g);
    launchProduct(g,sample,x.values,x.cat);
  });
  const requested=byID.get(query.get('item')),collection=query.get('collection')||query.get('section');
  if(categories.some(x=>x.id===collection))selected=collection;
  if(query.get('sort')==='price-asc')sort.value='price-asc';
  if(requested)selected=requested.categories.includes(query.get('section'))?query.get('section'):requested.categories[0];
  else if(query.has('q'))search.value=query.get('q').slice(0,180);
  resetSelectors();render();
  if(onHub)mountComparison();
  if(requested){
    const x=fromURL(query,requested,primary);
    openProduct(requested,x.values,x.cat);
  }else if(query.has('item'))toast('Модель не найдена. Проверьте ссылку или выберите дверь из каталога.');
  else if(collection||query.has('q')||['#fp-filters','#mdp-entrance-root','#entrance-catalog'].includes(location.hash))requestAnimationFrame(()=>requestAnimationFrame(()=>wrap.scrollIntoView({block:'start',behavior:'instant'})));
 }
});
MDP2.page('entryFull53','mdp53',ui,null,null);
})();

