/* A transient view of the current list. It owns neither a product database nor a price calculation. */
(()=>{
 'use strict';
 if(window.MDPCompare)return;
 const start=document.getElementById('mdp-side-by-side');
 function el(tag,name,text){
   const node=document.createElement(tag);
   if(name)node.className=name;
   if(text)node.textContent=text;
   return node;
 }
 const style=el('style');
 style.textContent=`
 #mdp-duo{box-sizing:border-box;width:min(680px,96vw);max-width:96vw;max-height:92vh;max-height:92dvh;background:#fcfaf6;border:none;border-radius:20px;padding:0;overscroll-behavior:contain;color:#241e17;font:15px/1.35 Arial,sans-serif;box-shadow:0 12px 64px #0003}
 #mdp-duo *{box-sizing:border-box;min-width:0;overflow-wrap:anywhere}
 #mdp-duo::backdrop{background:#12100dd9}
 #mdp-duo header{display:flex;align-items:center;justify-content:space-between;background:#211e18;padding:12px 18px;color:#ffe8b5;position:sticky;top:0}
 #mdp-duo h2{margin:0;font:400 clamp(22px,4vw,30px)/1.1 Georgia,serif}
 #mdp-duo p{margin:14px 18px;color:#62513b}
 #mdp-duo button,#mdp-duo select{font:600 15px/1.2 Arial,sans-serif;background:#272119;color:#ffe5ae;border:1px solid #b79b70;border-radius:24px;padding:8px;cursor:pointer;min-height:44px}
 #mdp-duo header button{font-size:23px;width:44px;flex-shrink:0}
 #mdp-duo select{width:100%;font-size:16px;background:white;color:#28231c;border-radius:12px}
 #mdp-duo :focus-visible{outline:3px solid #b77c28;outline-offset:2px}
 #mdp-duo .pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;padding:0 clamp(10px,2.4vw,20px) 20px}
 #mdp-duo .pair>div{display:grid;place-items:center;align-content:center;text-align:center;border-radius:10px;background:white;padding:8px 5px}
 #mdp-duo .pair .price{background:#f0e5ce;font-weight:700}
 #mdp-duo .pair img{width:100%;height:clamp(124px,24vh,235px);object-fit:contain}
 #mdp-duo .name{font:400 clamp(18px,3vw,23px)/1.14 Georgia,serif}
 #mdp-duo .tone{white-space:pre-line}
 #mdp-duo .family{font-size:13px;color:#74542e}
 html:has(#mdp-duo[open]){overflow:hidden}
 `;
 document.head.append(style);
 const box=el('dialog');
 box.id='mdp-duo';box.setAttribute('aria-labelledby','mdp-duo-heading');
 document.body.append(box);
 box.addEventListener('click',e=>{if(e.target===box)box.close()});
 box.addEventListener('close',()=>box.replaceChildren());
 window.MDPCompare=()=>{
   if(box.open)return;
   const items=Array.from(document.querySelectorAll('[data-mdp-shell] article button[class$="-tile"]'));
   if(items.length<2)return;
   const field=(tile,key)=>tile.querySelector('[class$="-'+key+'"]')?.innerText.trim()||'';
   const head=el('header'),title=el('h2','','Сравнение моделей'),close=el('button','','×');
   title.id='mdp-duo-heading';close.type='button';close.setAttribute('aria-label','Закрыть сравнение');
   close.onclick=()=>box.close();head.append(title,close);
   const body=el('div','pair');
   const note=el('p','','Выберите два товара с этой страницы. Сравнивайте цены в одинаковых единицах. Комплектацию и итог проверьте в карточке.');
   const picks=[0,1].map(i=>{
     const select=el('select');select.setAttribute('aria-label',i?'Вторая модель':'Первая модель');
     items.forEach((item,index)=>select.add(new Option([index+1,field(item,'name'),field(item,'tone'),field(item,'series')].filter(Boolean).join(' · '),String(index))));
     const favorites=items.filter(t=>t.closest('article').querySelector('[aria-pressed=true]'));
     select.selectedIndex=favorites.length>=2?items.indexOf(favorites[i]):i;
     select.onchange=draw;
     return select;
   });
   body.append(...picks);
   const data=el('div');data.style.display='contents';body.append(data);
   function draw(){
     for(let i=0;i<2;i++)for(const opt of picks[i].options)opt.disabled=opt.index===picks[1-i].selectedIndex;
     const duo=picks.map(n=>items[n.selectedIndex]);
     data.replaceChildren();
     for(const tile of duo){
       const cell=el('div','photo'),image=tile.querySelector('img');
       if(image){
         const preview=new Image();
         preview.alt=image.alt||field(tile,'name');preview.referrerPolicy='no-referrer';
         preview.onerror=()=>cell.textContent='Фото недоступно';
         preview.src=image.currentSrc||image.src;cell.append(preview);
       }else cell.textContent='Фото не указано';
       data.append(cell);
     }
     for(const [key,cls] of [['series','family'],['name','name'],['tone','tone'],['stock','family'],['price','price']]){
       const fields=duo.map(t=>field(t,key));
       if(fields.some(Boolean))for(const value of fields)data.append(el('div',cls,value||'—'));
     }
     duo.forEach(t=>{
       const btn=el('button','',field(t,'cta')||'Открыть');
       btn.type='button';btn.setAttribute('aria-label',btn.textContent+' · '+field(t,'name'));
       btn.onclick=()=>{box.close();if(t.isConnected)t.click();else start?.focus()};
       data.append(btn);
     });
   }
   draw();box.replaceChildren(head,note,body);box.showModal();
 };
 if(start&&(document.activeElement===start||document.getElementById('mdp-compare-notice')?.contains(document.activeElement)))window.MDPCompare();
})();
