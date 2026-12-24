/* Каталог напольных покрытий. Все файлы берём из каталога того же коммита, что и этот скрипт. */
(() => {
 'use strict';
 const slug = 'linoleum', lam = slug === 'laminat', target = document.getElementById('mdp-' + slug);
 if (!target || target.dataset.started) return;
 target.dataset.started = '1';
 const dir = new URL('.',document.currentScript.src);
 target.setAttribute('aria-busy','true');
 if (!target.textContent.trim()) target.textContent = 'Загружаем каталог…';
 const asset = file => new URL(file,dir).href;
 const get = async file => {
   const r=await fetch(asset(file),{credentials:'omit'});
   if (!r.ok) throw Error(file+' '+r.status);
   return file.endsWith('.html')?r.text():r.json();
 };
 const attach = file => new Promise((ok,fail)=>{
   const css=file.endsWith('.css'), node=document.createElement(css?'link':'script');
   if(css){node.rel='stylesheet';node.href=asset(file);}
   else node.src=asset(file);
   node.onload=ok;node.onerror=()=>fail(Error(file));document.head.append(node);
 });
 Promise.all([get('catalog.html'),get('products.json'),attach('catalog.css'),attach('calculator.js')])
   .then(([html,data])=>start(html,data,lam?window.MDPLaminateCalc:window.MDPLinoleumCalc))
   .catch(err=>{
     console.error('MDP '+slug,err);
     target.innerHTML='<p style="padding:140px 6% 80px">Не удалось загрузить каталог. <button type="button">Повторить</button> или <a href="tel:+79168371959">позвонить менеджеру</a>.</p>';
     target.querySelector('button').onclick=()=>location.reload();
   }).finally(()=>target.removeAttribute('aria-busy'));

 function start(html,{products,underlays},calc) {
  if(!calc || products?.length!==71 || (lam && underlays?.length!==10)) throw Error('Неполные данные каталога');
  const existingUp=document.getElementById('utdoors-left-up');
  const tpl=document.createElement('template');
   tpl.innerHTML=html;
   const firstPicture=target.querySelector('.mdp-first picture[data-mdp-first]');
   if(firstPicture)tpl.content.querySelector('picture').replaceWith(firstPicture);
   target.replaceChildren(tpl.content);
  const $=s=>target.querySelector(s), all=s=>Array.from(target.querySelectorAll(s));
  const attr={'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'};
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>attr[c]);
  const icon=id=>'<svg aria-hidden="true"><use href="#fpi-'+id+'"/></svg>';
  const num=n=>n.toLocaleString('ru-RU',{maximumFractionDigits:8,useGrouping:false});
  const m=n=>num(n)+' м', sq=n=>num(n)+' м²', money=calc.money;
  const line=(k,v,sum=false)=>'<p'+(sum?' class="sum"':'')+'><span>'+esc(k)+'</span><b>'+esc(v)+'</b></p>';
  const order=(x,y)=>String(x).localeCompare(String(y),'ru',{numeric:true});
  const norm=s=>String(s).toLowerCase().replace(/ё/g,'е').replace(/,/g,'.').trim();
  const name=p=>p.name.replace(/\s*\(выведен$/i,'');
  const collections=p=>lam?(p.collections?.length?p.collections:[p.collection]):[p.specs['Коллекция']||''];
  const series=p=>lam?'EGGER · '+p.id:p.brand;
  const widthLabel=p=>m(Math.min(...p.widths))===m(Math.max(...p.widths))?m(p.widths[0]):num(Math.min(...p.widths))+'–'+m(Math.max(...p.widths));
  const feature=p=>lam?p.thickness+' мм · '+sq(p.pack)+' / пач.':p.type;
  const variant=p=>{
    if(!lam)return collections(p)[0];
    const format=p.collection.match(/Classic|Medium|Large|Kingsize/i)?.[0]||'';
    return format+(/AQUA\+/i.test(p.collection)?' Aqua+':'');
  };
  const details=p=>[series(p),name(p),...collections(p),feature(p)].filter(Boolean).join(' · ');
  const getProduct=new Map(products.map(p=>[p.key,p]));
  const wrap=$('.fp-wrap'), grid=$('#fp-grid'), search=$('#fp-search'), sort=$('#fp-sort'), pager=$('#fp-page');
  const saved=$('.fp-saved'), filters=all('[data-filter]'), modal=$('#fp-modal'), contact=$('#fp-contact'), view=$('#fp-view');
  const fields=all('#fp-calc [name]'), field=n=>$('#fp-calc [name="'+n+'"]');
  const storage='mdp-favorites-'+slug+'-v1';
  let page=1, onlySaved=false, current=null, photo=0, quote=null, fav=new Set();
  try{fav=new Set(JSON.parse(localStorage.getItem(storage)||'[]').filter(k=>getProduct.has(k)));}catch{}
  const motion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth';
  function syncHeader(){
    document.dispatchEvent(new CustomEvent('mdp:cart:visibility',{detail:{open:!!document.querySelector('[data-mdp-cart-modal].open')}}));
  }
  document.addEventListener('close',e=>{
    if(e.target.matches?.('#floor-'+slug+' dialog,dialog#fg-chat'))syncHeader();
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
    (contact.open?contact:modal.open?modal:$('.mdpf')).append(el);
    clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.remove(),2500);
  }
  const gallery=p=>[...new Set([p.preview,...p.gallery].filter(Boolean))];
  function picture(box,p,i=0,lazy=false){
    const images=gallery(p);
    const urls=[...new Set([images[i],images[0],p.gallery[0]].filter(Boolean))];
    const img=new Image();
    img.alt=name(p);img.decoding='async';img.referrerPolicy='no-referrer';
    if(lazy)img.loading='lazy';
    box.replaceChildren(img);
    const next=()=>{
      if(!box.contains(img))return;
      if(urls.length)img.src=urls.shift();
      else box.innerHTML='<span class="fp-missing">'+icon('chat')+'Фото у менеджера</span>';
    };
    img.onerror=next;
    next();
  }
  function choices(p,key){
    if(key==='collection')return collections(p);
    if(key==='bevel')return [p.bevel.startsWith('Без')?'Без фаски':'С фаской'];
    return [].concat(p[key]).map(String);
  }
  const optionText=(k,v)=>k==='class'?v+' класс':k==='thickness'?v+' мм':k==='widths'?m(+v):v;
  for(const select of filters){
    const key=select.dataset.filter;
    const values=[...new Set(products.flatMap(p=>choices(p,key)).filter(Boolean))].sort(order);
    for(const v of values)select.add(new Option(optionText(key,v),v));
  }
  const hay=new Map(products.map(p=>[p,norm([details(p),...(lam?[p.class+' класс',p.size,p.water,p.bevel]:[p.category,p.description,...Object.values(p.specs)])].join(' '))]));
  const limit=16;
  function render(){
    const words=norm(search.value).split(/\s+/);
    const active=filters.filter(f=>f.value);
    const items=products.filter(p=>(!onlySaved||fav.has(p.key)) && active.every(f=>choices(p,f.dataset.filter).includes(f.value)) && words.every(w=>hay.get(p).includes(w)));
    if(sort.value)items.sort(sort.value==='name'?(a,b)=>order(name(a),name(b)):(a,b)=>(a.price-b.price)*(sort.value==='price-desc'?-1:1));
    const total=Math.ceil(items.length/limit);
    page=Math.max(1,Math.min(page,total));
    saved.setAttribute('aria-pressed',String(onlySaved));
    saved.querySelector('span').textContent=fav.size;
    $('#fp-count').textContent=(onlySaved?'Избранное':'Найдено')+' · '+items.length+' из '+products.length;
    $('.fp-reset').hidden=!(onlySaved||active.length||search.value||sort.value);
    $('.fp-applied').hidden=!active.length;
    $('.fp-applied').textContent=active.map(f=>f.selectedOptions[0].text).join('  ·  ');
    const rows=items.slice((page-1)*limit,page*limit);
    grid.innerHTML=rows.map(p=>'<article data-key="'+p.key+'">'+
      '<button class="fp-tile" aria-label="Рассчитать · '+esc(details(p))+'">'+
      '<span class="fp-stage"><span class="fp-cover"></span><span class="fp-stock">'+(lam?p.class+' класс':widthLabel(p))+'</span></span>'+
      '<span class="fp-series">'+esc(series(p))+'</span><span class="fp-name">'+esc(name(p))+'</span>'+
      '<span class="fp-tone"><span class="fp-short">'+esc(variant(p))+'</span>'+esc(feature(p))+'</span><span class="fp-price">'+money(p.price)+'<small> / м²</small></span>'+
      '<span class="fp-cta">Рассчитать '+icon('next')+'</span></button>'+
      '<button class="fp-fav" aria-label="Избранное · '+esc(name(p))+'" aria-pressed="'+fav.has(p.key)+'">'+icon('heart')+'</button>'+
      '<button class="fp-chat" title="Написать" aria-label="Написать · '+esc(name(p))+'">'+icon('chat')+'</button></article>'
    ).join('') || '<div class="fp-empty">'+(onlySaved&&!fav.size?'В избранном пока пусто':'Ничего не найдено')+'<br><button class="fp-quiet" data-clear>Показать все товары</button></div>';
    all('.fp-cover').forEach((el,i)=>picture(el,rows[i],0,i>3));
    $('.fp-tail').hidden=total<2;
    pager.replaceChildren();
    for(let i=1;i<=total;i++)pager.add(new Option(i+' из '+total,i));
    pager.value=String(page);
    $('#fp-prev').disabled=page===1;$('#fp-next').disabled=page>=total;
  }
  function reset(){
    search.value=sort.value='';onlySaved=false;
    filters.forEach(f=>f.value='');page=1;render();
  }
  $('.fp-reset').onclick=reset;
  search.oninput=()=>{page=1;render();};
  for(const el of filters.concat(sort))el.onchange=search.oninput;
  saved.onclick=()=>{onlySaved=!onlySaved;page=1;render();};
  function turn(n){page=n;render();go();}
  pager.onchange=()=>turn(+pager.value);
  $('#fp-prev').onclick=()=>turn(page-1);$('#fp-next').onclick=()=>turn(page+1);
  grid.onclick=e=>{
    if(e.target.closest('[data-clear]'))return reset();
    const p=getProduct.get(e.target.closest('article')?.dataset.key);
    if(!p)return;
    const like=e.target.closest('.fp-fav');
    if(like){
      if(fav.has(p.key))fav.delete(p.key);else fav.add(p.key);
      try{localStorage.setItem(storage,JSON.stringify([...fav]));}catch{toast('Избранное сохранено до закрытия страницы');}
      if(onlySaved)render();else{
        like.setAttribute('aria-pressed',String(fav.has(p.key)));
        saved.querySelector('span').textContent=fav.size;
      }
    }else if(e.target.closest('.fp-chat'))talk(p);
    else if(e.target.closest('.fp-tile'))openProduct(p);
  };

  function setPhoto(i){
    photo=i;
    picture($('#fp-main'),current,i);
    picture($('.fp-mini'),current,i);
    all('.fp-thumb').forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));
  }
  $('.fp-photo').onclick=$('.fp-peek').onclick=()=>{
    picture($('.fp-view-image'),current,photo);show(view);
  };
  function pin(){
    $('.fp-peek').hidden=!modal.open||$('.fp-photo').getBoundingClientRect().bottom>modal.getBoundingClientRect().top+70;
  }
  modal.addEventListener('scroll',pin,{passive:true});
  $('.fp-summary').addEventListener('scroll',pin,{passive:true});
  window.addEventListener('resize',pin,{passive:true});
  if(lam) for(const u of underlays)field('underlay').add(new Option(u.name+' · '+money(u.price),u.id));
  function openProduct(p){
    current=p;
    $('#fp-name').textContent=$('.fp-peek b').textContent=name(p);
    $('#fp-category').textContent=series(p);
    $('.fp-cost b').textContent=money(p.price);
    $('.fp-peek small').textContent=series(p)+' · '+money(p.price)+'/м²';
    $('#fp-caption').textContent=lam?p.class+' класс · '+p.thickness+' мм · '+sq(p.pack)+' в пачке':p.type+' · '+widthLabel(p);
    const note=$('#fp-photo-note');
    note.textContent=[p.photoNote?'Точный рисунок не подтверждён. Перед заказом запросите фото у менеджера.':p.decorPreview?'Показан декор этого артикула. Характеристики выбранной серии указаны ниже.':'',p.id==='EPL188'?'Наличие уточняйте у менеджера.':''].filter(Boolean).join(' ');
    note.hidden=!note.textContent;
    const thumbs=$('.fp-thumbs');
    const sources=gallery(p);
    thumbs.replaceChildren();thumbs.hidden=true;
    if(sources.length>1)sources.forEach((url,i)=>{
      const btn=document.createElement('button');btn.className='fp-thumb';btn.setAttribute('aria-label','Фото '+(i+1));
      btn.onclick=()=>setPhoto(i);thumbs.append(btn);
      const img=new Image();img.alt='';img.fetchPriority='low';img.referrerPolicy='no-referrer';
      img.onerror=()=>{if(!thumbs.contains(btn))return;btn.hidden=true;thumbs.hidden=thumbs.querySelectorAll('button:not([hidden])').length<2;};
      img.onload=()=>{if(!thumbs.contains(btn))return;btn.hidden=false;thumbs.hidden=thumbs.querySelectorAll('button:not([hidden])').length<2;};
      btn.hidden=true;btn.append(img);img.src=url;
    });
    setPhoto(0);
    const specs=lam?{'Артикул':p.id,'Коллекция':collections(p).join(' / '),'Класс':p.class,'Толщина':p.thickness+' мм','Размер доски':p.size,'Досок в пачке':p.pieces,'Площадь пачки':sq(p.pack),'Фаска':p.bevel,'Влагостойкость':p.water}:p.specs;
    $('.fp-desc').textContent=lam?(p.decorPreview?'':'Фото показывает рисунок декора. Серию и толщину смотрите в таблице.') : p.description.split('Основные параметры')[0].trim();
    $('.fp-specs dl').innerHTML=Object.entries(specs)
      .filter(([k,v])=>k!=='Толщина'||!v||v!==specs['Общая толщина'])
      .map(([k,v])=>'<div><dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd></div>').join('');
    $('.fp-specs').open=matchMedia('(min-width:821px)').matches;
    $('.fp-comment').open=false;$('.fp-comment textarea').value='';
    for(const f of fields)if(f.tagName==='INPUT')f.value=f.defaultValue;
    if(lam){
      field('reserve').value=calc.partner(p,products)?'0.07':'0.05';
      field('underlay').value='';
      $('#fp-under-details').open=false;
    }else{
      field('roll').replaceChildren(new Option('Автоподбор','auto'));
      for(const w of [...p.widths].sort((a,b)=>a-b))field('roll').add(new Option(m(w),w));
    }
    recalc();show(modal);$('.fp-summary').scrollTop=$('#fp-calc').scrollTop=0;pin();
  }
  function showPacks(q){
    const u=q.underlay;
    $('#fp-packs').hidden=!q.ok;
    $('#fp-packs').innerHTML=q.ok?line('Нужно с запасом',sq(q.target))+
      line('Целых пачек',q.partner?q.packs+' CL + '+q.packs+' CR = '+q.packCount:q.packs)+
      line('Площадь в пачках',sq(q.coverage))+line('Остаток после укладки',sq(q.leftover))+
      line('Ламинат',money(q.laminateTotal),true):'';
    $('#fp-under-info').textContent=u?u.packLabel+' · '+money(u.price)+' за '+(u.unit==='рулон'?'рулон':u.unit==='пачка'?'пачку':'упаковку'):'Считаем отдельно по площади комнаты, без запаса ламината.';
    $('#fp-under-total').hidden=$('#fp-under-details').hidden=!u;
    $('#fp-under-total').innerHTML=u?line('На '+sq(q.area),u.packs+(u.unit==='рулон'?' рул.':u.unit==='пачка'?' пач.':' упак.')+' × '+sq(u.packArea))+line('Площадь подложки',sq(u.coverage))+
      line('Остаток подложки',sq(u.leftover))+line('Подложка',money(u.total),true):'';
    $('#fp-under-details div').textContent=u?u.description+' '+u.compatibility:'';
  }
  function showRolls(q){
    if(!q.ok)return;
    const {selected:s,best:b}=q;
    $('.fp-best').innerHTML='<b>Выгоднее всего · '+m(b.roll)+' · '+money(b.total)+'</b>'+sq(b.payable)+' к оплате. Полотен — '+b.pieces+', стыков — '+b.joints+'.';
    $('tbody').innerHTML=q.variants.map(v=>'<tr data-roll="'+v.roll+'" class="'+(v===s?'selected ':'')+(v===b?'optimal':'')+'">'+
      '<td><button aria-pressed="'+(v===s)+'" aria-label="Выбрать рулон '+m(v.roll)+'">'+m(v.roll)+'</button></td>'+
      '<td>'+sq(v.payable)+'</td><td>'+v.pieces+'</td><td>'+v.joints+'</td><td>'+money(v.total)+'</td></tr>').join('');
    $('.fp-layout').textContent=s.layout+'. Сравниваем два направления укладки для каждой ширины. Нажмите на строку, чтобы выбрать рулон.';
    $('#fp-cut').innerHTML=line('Площадь комнаты',sq(q.area))+line('Ширина рулона',m(s.roll))+
      line('Раскрой',s.pieces+' × '+m(s.cut))+line('Стыков',s.joints)+line('Всего по длине',m(s.linear))+
      line('Площадь к оплате',sq(s.payable),true);
  }
  function recalc(){
    const input=Object.fromEntries(fields.map(f=>[f.name,f.value]));
    const q=quote=calc.calculate(current,input,products,underlays);
    for(const f of fields)f.setAttribute('aria-invalid',String(q.field===f.name));
    $('#fp-error').hidden=q.ok;$('#fp-error').textContent=q.error;
    $('.fp-result').hidden=!q.ok||lam;
    $('.fp-warning').textContent=q.warning;$('.fp-warning').hidden=!q.warning;
    $('.fp-buy strong').textContent=q.ok?money(q.total):'—';
    for(const btn of all('#fp-modal :is([data-copy],[data-buy],[data-discuss])'))btn.disabled=!q.ok;
    if(lam)showPacks(q);else showRolls(q);
    return q;
  }
  fields.forEach(f=>f.addEventListener(f.tagName==='SELECT'?'change':'input',recalc));
  if(!lam)$('tbody').onclick=e=>{
    const row=e.target.closest('tr[data-roll]');
    if(!row)return;
    const key=row.dataset.roll;
    field('roll').value=key;recalc();
    if(e.detail===0)$('tr[data-roll="'+key+'"] button')?.focus({preventScroll:true});
  };
  const link=p=>location.origin+'/'+slug+'?floor='+p.key;
  const comment=()=>$('.fp-comment textarea').value.trim();
  const summary=()=>[quote.summary,comment()?'Комментарий — '+comment():'',link(current)].filter(Boolean).join('\n');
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
  function talk(p,withQuote=false){
    const message='Здравствуйте! '+(withQuote?'Хочу обсудить расчёт.\n'+summary():'Подскажите, пожалуйста, есть ли в наличии '+details(p)+'?\n'+link(p));
    $('.fp-contact-name').textContent=series(p)+' · '+name(p)+(withQuote?' · '+money(quote.total):'');
    $('#fp-contact .fp-muted').textContent='Для MAX и ВКонтакте сначала скопируйте текст, затем вставьте его в чат.';
    $('#fp-contact textarea').value=message;$('#fp-contact details').open=false;
    $('#fp-tg').href='https://t.me/Van_Aleksandr_Z?text='+encodeURIComponent(message);
    show(contact);
  }
  $('[data-share]').onclick=()=>copy(link(current));
  $('[data-talk]').onclick=()=>talk(current);
  $('[data-discuss]').onclick=()=>{if(recalc().ok)talk(current,true);};
  $('#fp-contact [data-copy]').onclick=()=>copy($('#fp-contact textarea').value);
  $('#fp-modal [data-copy]').onclick=()=>{if(recalc().ok)copy(summary());};

  function cart(add){
    const api=window.MDPCart,opener=document.querySelector('[data-mdp-cart-open]');
    if(!api?.add||(!api.open&&!opener)){toast('Корзина недоступна. Скопируйте расчёт и отправьте менеджеру.');return;}
    if(add){
      const q=recalc();if(!q.ok)return;
      const batch=Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8);
      const added=[];
      try{
        for(const line of q.lines){
          const id=line.id+'-'+batch;
          const options={...line.options};
          if(comment())options['Комментарий']=comment();
          api.add({...line,id,options});added.push(id);
        }
      }catch{
        let complete=true;
        for(const id of added){try{api.remove(id);}catch{complete=false;}}
        toast(complete?'Не удалось добавить расчёт. Проверьте корзину.':'Часть заказа могла сохраниться. Проверьте корзину.');
        return;
      }
    }
    modal.close();
    if(api.open)api.open();else opener.click();
  }
  $('[data-cart]').onclick=()=>cart(false);
  $('[data-buy]').onclick=()=>cart(true);
  render();
  const requested=getProduct.get(new URLSearchParams(location.search).get('floor'));
  if(requested)openProduct(requested);
  else if(location.hash==='#'+wrap.id)go();
 }
})();

