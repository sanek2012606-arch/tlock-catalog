/* Сборка для T123 — python3 cooperation/build.py */
(() => {
 'use strict';
 const root=document.getElementById('mdp-cooperation');
 if(!root || root.dataset.ready)return;
 const local=new URL('.',document.currentScript.src),media=new URL('../home/media/',local);
 const html=/* template */'';
 const css=/* styles */'';
 if(!html || !css)return;
 const template=document.createElement('template');
 template.innerHTML=html.replaceAll('@home/',media.href).replaceAll('@local/',local.href);
 if(template.content.querySelectorAll('h1').length!==1)return;
 root.dataset.ready='loading';
 const sheet=document.createElement('style');
 sheet.textContent=css;
 document.head.append(sheet);
 root.addEventListener('error',event=>{
   const el=event.target;
   if(el.tagName!=='IMG')return;
   if(el.dataset.backup && el.src!==el.dataset.backup){
     el.closest('picture')?.querySelector('source')?.remove();
     el.removeAttribute('srcset');
     el.src=el.dataset.backup;
   }else el.hidden=true;
 },true);
 root.replaceChildren(template.content);
 const $=selector=>root.querySelector(selector);
 const photos=root.querySelectorAll('[data-media]');
 function reveal(img){
   const name=img.dataset.media,full=media.href+name+'.webp';
   img.sizes='(max-width:700px) 90vw, '+(name==='hardware'?'(max-width:1000px) 93vw, ':'')+
     (name==='interior'||name==='graphite'?'min(46vw, 600px)':'(max-width:1000px) 46vw, min(30vw, 390px)');
   img.srcset=media.href+name+'-small.webp '+(name==='entrance'?800:600)+'w, '+full+' '+((name==='interior'||name==='hardware')?1024:1672)+'w';
   img.src=full;
 }
 if('IntersectionObserver' in window){
   const observer=new IntersectionObserver(entries=>{
     for(const entry of entries){
       if(!entry.isIntersecting)continue;
       observer.unobserve(entry.target);
       reveal(entry.target);
     }
   },{rootMargin:'210px 0px'});
   photos.forEach(img=>observer.observe(img));
 }else photos.forEach(reveal);

 const dialog=$('#mc-dialog'),role=$('#mc-role'),message=$('#mc-letter');
 const copy=$('#mc-copy'),feedback=copy.querySelector('span'),tg=$('#mc-tg');
 const address=tg.href,drafts=new Map();
 function promptFor(option){return 'Здравствуйте, Александр! '+option.dataset.message;}
 function urlFor(text){return text.trim()?address+'?text='+encodeURIComponent(text):address;}
 function syncLink(){
   tg.href=urlFor(message.value);
   copy.disabled=!message.value.trim();
   feedback.textContent='Скопировать текст';
 }
 function choose(){
   message.value=drafts.get(role.value)??promptFor(role.selectedOptions[0]);
   message.scrollTop=0;syncLink();
 }
 role.onchange=choose;
 message.oninput=()=>{drafts.set(role.value,message.value);syncLink();};
 // Шапка MDP проверяет видимые окна по этому событию. Корзина не изменяется.
 function syncHeader(){
   const open=!!document.querySelector('[data-mdp-cart-modal].open');
   document.dispatchEvent(new CustomEvent('mdp:cart:visibility',{detail:{open}}));
 }
 root.querySelectorAll('[data-join]').forEach(entry=>{
   const key=entry.dataset.join;
   const option=Array.from(role.options).find(opt=>opt.value===key);
   if(!option)return;
   entry.href=urlFor(promptFor(option));
   entry.addEventListener('click',event=>{
     if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||typeof dialog.showModal!=='function')return;
     event.preventDefault();
     role.value=key;choose();
     if(!dialog.open)dialog.showModal();
     dialog.scrollTop=0;syncHeader();
   });
 });
 dialog.querySelector('.mc-x').onclick=()=>dialog.close();
 dialog.addEventListener('click',e=>{
   if(e.target!==dialog)return;
   const r=dialog.getBoundingClientRect();
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
 });
 dialog.addEventListener('close',syncHeader);
 window.addEventListener('pagehide',()=>{if(dialog.open)dialog.close();});
 copy.onclick=async()=>{
   const value=message.value;
   if(!value.trim())return;
   let copied=false;
   try{await navigator.clipboard.writeText(value);copied=true;}catch{
     if(value!==message.value||!dialog.open)return;
     message.focus();message.select();message.setSelectionRange(0,value.length);
     try{copied=document.execCommand('copy');}catch{}
   }
   if(value===message.value)feedback.textContent=copied?'Скопировано':'Текст выделен. Выберите «Скопировать»';
 };
 const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 function follow(hash,initial){
   const el=document.getElementById(hash.slice(1));
   if(!el||!root.contains(el)||el.tagName!=='SECTION')return;
   el.scrollIntoView({block:'start',behavior:initial||reduced()?'instant':'smooth'});
 }
 function jump(hash){
   if(location.hash!==hash)history.pushState(null,'',hash);
   follow(hash,false);
 }
 $('a[href="#mc-how"]').onclick=e=>{
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
   e.preventDefault();jump('#mc-how');
 };
 const up=$('#mc-top'),hero=$('.mc-hero'),join=$('#mc-join');
 up.onclick=()=>jump('#mc-start');
 let scheduled=false;
 function update(){
   scheduled=false;
   up.hidden=scrollY<hero.offsetHeight*.8||join.getBoundingClientRect().top<innerHeight*.8;
 }
 function queue(){if(!scheduled){scheduled=true;requestAnimationFrame(update);}}
 window.addEventListener('scroll',queue,{passive:true});
 window.addEventListener('resize',queue,{passive:true});
 window.addEventListener('pageshow',()=>{syncHeader();queue();});
 window.addEventListener('hashchange',()=>follow(location.hash,false));
 if(location.hash)requestAnimationFrame(()=>follow(location.hash,true));
 update();
 root.dataset.ready='1';
})();
