/* Короткие ссылки на подборки и на текущую страницу выдачи. */
(()=>{
 'use strict';
 const path=location.pathname.replace(/^\/|\/$/g,'');
 const box=document.getElementById('mdp-directory');
 if(!box||box.dataset.ready)return;
 const entries=box.querySelector('[data-results]');
 if(!entries)return;
 const keys={albero:'aldoor',utdoors:'utdoor',vfd:'vfdoor',laminat:'floor',linoleum:'floor'};
 const query=new URLSearchParams(location.search),key=keys[path]||'item';
 const filter={albero:'#al-filters',utdoors:'#ut-series',vfd:'#vf-series',laminat:'[data-filter=collection]',linoleum:'[data-filter=collection]'}[path];
 const host=document.getElementById(box.dataset.root);
 if(!host)return;
 box.dataset.ready='1';
 const field=query.has(key)?'':query.get('collection');
 const name=host.querySelector.bind(host);
 function start(){
   const first=name('article button[class$="-tile"]');
   if(!first)return false;
   const grid=first.closest('article').parentElement;
   if(field){
     const control=filter?name(filter):Array.from(host.querySelectorAll('button[data-category]')).find(el=>el.dataset.category===field);
     if(filter&&control&&[...control.options].some(o=>o.value===field)){
       control.value=field;
       control.dispatchEvent(new Event('change',{bubbles:true}));
     }else if(!filter&&control)control.click();
     if(control)requestAnimationFrame(()=>control.scrollIntoView({block:'center',behavior:'instant'}));
   }
   function update(){
     const list=document.createDocumentFragment();
     for(const btn of grid.querySelectorAll('article button[class$="-tile"]')){
       const id=btn.dataset.id||btn.closest('article').dataset.key;
       const label=btn.querySelector('[class$="-name"]')?.textContent;
       if(!id||!label)continue;
       const a=document.createElement('a');
       const q=new URLSearchParams({[key]:id});
       const section=name('button[data-category][aria-pressed=true]')?.dataset.category;
       if(key==='item'&&path!=='furnitura'&&section)q.set('section',section);
       a.href='/'+path+'?'+q;
       const tone=btn.querySelector('[class$="-tone"]')?.textContent;
       a.textContent=[label,tone,path==='furnitura'?'Арт. '+id:''].filter(Boolean).join(' · ');
       list.append(a);
     }
     entries.replaceChildren(list);
     entries.hidden=!entries.children.length;
   }
   update();
   new MutationObserver(update).observe(grid,{childList:true});
   return true;
 }
 if(!start()){
   const watch=new MutationObserver(()=>{if(start())watch.disconnect()});
   watch.observe(host,{childList:true,subtree:true});
   setTimeout(()=>watch.disconnect(),45000);
 }
})();
