/* Inline, shared Tilda HEADER. No monkey-patching fetch or the browser cache. */
(()=>{
'use strict';
if(window.MDP2)return;
const repo='sanek2012606-arch/tlock-catalog', cdn='https://cdn.jsdelivr.net/gh/'+repo+'@', mirror='https://raw.githubusercontent.com/'+repo+'/';
const assets=new Map(), cooldown=new Map(), runners=new Map(), modules=new Map(), scripts=new Set();
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const text=buf=>new TextDecoder().decode(buf);
async function checked(bytes,hash){
 const actual=btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))));
 if(actual!==hash)throw Error('MDP integrity');
 return bytes;
}
async function request([sha,path,hash],alternateFirst){
 if(!/^[a-f0-9]{40}$/.test(sha)||!/^[a-zA-Z0-9_./-]+$/.test(path)||path.includes('..'))throw Error('MDP asset');
 const base=sha+'/'+path, a=cdn+base, b=mirror+base;
 const skip=new Set();
 let failure=Error('MDP retry later');
 for(const [i,url] of (alternateFirst?[b,a,b]:[a,b,a]).entries()){
   if(skip.has(url))continue;
   if(i)await wait((i===1?350:1250)+Math.random()*180);
   const host=new URL(url).origin, ms=(cooldown.get(host)||0)-Date.now();
   if(ms>3000)continue;
   if(ms>0)await wait(ms+10);
   const controller=new AbortController(), timer=setTimeout(()=>controller.abort(),15000);
   try{
     const r=await fetch(url,{signal:controller.signal,credentials:'omit',referrerPolicy:'no-referrer',cache:i?'reload':'default'});
     if(!r.ok){
       const ra=r.headers.get('Retry-After');
       if([429,503].includes(r.status)&&ra){
         const until=/^\d+$/.test(ra)?Date.now()+1000*Number(ra):Date.parse(ra);
         if(Number.isFinite(until))cooldown.set(host,Math.max(until,cooldown.get(host)||0));
       }
       if(r.status<500&&![408,425,429].includes(r.status))skip.add(url);
       throw Error('HTTP '+r.status);
     }
     return await checked(await r.arrayBuffer(),hash);
   }catch(e){failure=e}
   finally{clearTimeout(timer)}
 }
 throw failure;
}
function get(spec,alt=false){
 const key=spec.join(':');
 if(!assets.has(key))assets.set(key,request(spec,alt).catch(e=>{assets.delete(key);throw e}));
 return assets.get(key);
}
async function rows(files){
 const output=[], pending=files.entries();
 async function worker(){
   for(const [i,file] of pending)output[i]=JSON.parse(text(await get(file)));
 }
 const result=await Promise.allSettled(Array.from({length:Math.min(3,files.length)},worker));
 const fail=result.find(r=>r.status==='rejected');
 if(fail)throw fail.reason;
 return output;
}
function execute(id,buf){
 if(scripts.has(id))return;
 const s=document.createElement('script');
 s.dataset.mdpModule=id;
 s.textContent=text(buf);
 scripts.add(id);
 document.head.append(s);
}
function job(id,slot,fn,label){
 if(runners.has(id))return;
 let running=false,done=false;
 async function run(){
   if(done||running)return;
   running=true;
   slot.setAttribute('aria-busy','true');
   const btn=slot.querySelector('button');
   if(btn){btn.disabled=true;btn.textContent='Загружаем…'}
   const focused=btn&&document.activeElement===btn;
   try{
     await fn();
     done=true;
     slot.hidden=true;
     slot.replaceChildren();
     if(focused)document.querySelector('[data-mdp-shell] a, #mdp-home button, .mdp-gh-logo')?.focus({preventScroll:true});
   }catch(error){
     console.warn('MDP',id,error?.message);
     const retry=document.createElement('button');
     retry.type='button';retry.textContent='Повторить';retry.onclick=run;
     const link=document.createElement('a');link.href='tel:+79168371959';link.textContent='Позвонить';
     slot.hidden=false;
     slot.replaceChildren(document.createTextNode(label+' '),retry,link);
     if(focused)retry.focus({preventScroll:true});
   }finally{running=false;slot.setAttribute('aria-busy','false')}
 }
 runners.set(id,run);
 run();
}
function cover(root,small,large){
 const img=root.querySelector('picture img');
 if(!img||img.dataset.watched)return;
 img.dataset.watched='1';
 const source=img.closest('picture').querySelector('source'), mq=matchMedia(source.media);
 const entry=root.id==='mdp-entrance', hero=img.closest('.fp-hero');
 const slot=root.querySelector('[data-mdp-photo]');
 function display(ok){
   if(entry){
     hero.classList.toggle('has-photo',ok);
     hero.querySelector('h1').className=ok&&root.dataset.page!=='cmdoors'?'fp-hidden':'fp-hero-title';
   }
   img.style.visibility=ok?'visible':'hidden';
   if(ok)slot.hidden=true;
 }
 function recover(){
   display(false);
   const wide=!mq.matches, spec=wide?large:small;
   const dest=wide?img:source, key=wide?'src':'srcset';
   job('photo-'+spec[1],slot,async()=>{
     const blob=new Blob([await get(spec,true)],{type:'image/webp'});
     dest[key]=URL.createObjectURL(blob);
     if(wide===!mq.matches)await img.decode();
   },'Фото временно недоступно.');
 }
 img.addEventListener('error',recover);
 img.addEventListener('load',()=>display(true));
 if(img.complete){if(img.naturalWidth)display(true);else recover()}
}
function mount(target,markup,css,selector){
 const host=target.querySelector('[data-mdp-shell]');
 if(host.dataset.mounted)return host;
 const tpl=document.createElement('template');tpl.innerHTML=markup;
 const copy=tpl.content.getElementById(host.id);
 const banner=copy.querySelector(selector);
 const floor=host.querySelector('[data-mdp-floor-title]');
 if(floor){
   const wrap=copy.querySelector('.fp-wrap');
   floor.querySelector('.fp-top').append(...Array.from(wrap.querySelector('.fp-top').children).slice(1));
   wrap.querySelector('.fp-top').remove();
   floor.append(...wrap.childNodes);wrap.remove();
 }
 const style=document.createElement('style');style.textContent=css;target.before(style);
 while(copy.firstChild!==banner)host.insertBefore(copy.firstChild,host.querySelector(selector));
 banner.remove();
 host.append(...copy.childNodes);
 if(copy.parentNode===tpl.content)host.after(...Array.from(tpl.content.children).filter(el=>el!==copy));
 host.dataset.mounted='1';
 return host;
}
async function packed(spec,payload){
 if(payload&&window.DecompressionStream){
   try{
     const bytes=Uint8Array.from(atob(payload),c=>c.charCodeAt(0));
     const decoded=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
     return await checked(await new Response(decoded).arrayBuffer(),spec[2]);
   }catch{}
 }
 return get(spec);
}
function shared(id,slot,spec,payload,check,label){
 job(id,document.getElementById(slot),async()=>{
   if(!check())execute(id,await packed(spec,payload));
   if(!check())throw Error(id);
 },label);
}
function page(id,root,spec,small,large){
 const target=document.getElementById(root);
 if(!target||runners.has(id))return;
 cover(target,small,large);
 job(id,target.querySelector('[data-mdp-status]'),async()=>{
   execute(id,await get(spec));
   const render=modules.get(id);
   if(!render)throw Error('MDP entry');
   await render({mount,rows,get,text,execute},target);
   target.dataset.mdpLoaded='1';
   if(id!=='home')document.dispatchEvent(new Event('mdp:catalog'));
 },id==='home'?'Разделы пока недоступны.':'Не удалось загрузить список товаров.');
}
// T972 scans existing links only once, after its delayed initialization.
// Forward only an explicit click that T972 has not handled yet. Never set consent.
const cookieLink=document.createElement('a');
cookieLink.hidden=true;
cookieLink.href='#opencookiebanner';
cookieLink.tabIndex=-1;
document.body.append(cookieLink);
let opening=false;
document.addEventListener('click',e=>{
 const link=e.target.closest?.('a[href="#opencookiebanner"]');
 if(!link||e.defaultPrevented)return;
 e.preventDefault();
 if(link===cookieLink||opening||!document.querySelector('.t972'))return;
 opening=true;
 let left=20;
 function open(){
   if(!document.querySelector('.t972__banner_show'))cookieLink.click();
   if(document.querySelector('.t972__banner_show')){opening=false;return}
   if(--left){setTimeout(open,200);return}
   opening=false;
   const note=document.createElement('span');
   note.setAttribute('role','status');
   note.textContent='Не удалось открыть настройки. Повторите позже.';
   link.after(note);setTimeout(()=>note.remove(),5000);
 }
 open();
});
window.MDP2=Object.freeze({shared,page,register:(id,fn)=>{if(!modules.has(id))modules.set(id,fn)}});
})();
