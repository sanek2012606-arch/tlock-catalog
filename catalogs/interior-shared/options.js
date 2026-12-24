/* ALBERO и UTDOORS. Узлы графа выбора — только артикулы текущего каталога. */
(()=>{
 'use strict';
 const cap=s=>s.slice(0,1).toUpperCase()+s.slice(1);
 const title=s=>s.replace(/ё/g,'е').toLowerCase();
 const alberoName=name=>{
   const match=name.match(/^((?:Под покраску|Стиль Нео \d+|\S+(?: (?:\d+(?: Pro)?|[AGM]|Альфа|Бета))?)) (.+)$/);
   return match?{model:match[1],finish:match[2]}:{model:name,finish:''};
 };
 function albero(p){
   let {model,finish}=alberoName(p.n);
   let color=finish,design='',kind='';
   if(p.c==='Скрытые двери'){
     if(/^Reverse /.test(finish))model+=' Reverse';
     color='Под покраску';
     design=cap(finish.replace(/^(?:Reverse )?с /,'').replace(/ой кромкой$/,'ая кромка'));
   }else if(/^ПГ |^Глухая /.test(finish)){
     const composite=finish.endsWith(' кромка композит');
     color=finish.replace(/^(ПГ|Глухая) /,'').replace(/ кромка композит$/,'');
     kind='solid';
     design='Глухое'+(composite?' · кромка композит':'');
   }else{
     const enamel=finish.match(/^(?:(.+?) )?(эмаль .+)$/i);
     const glass=finish.match(/^(?:ПО )?(чёрное\/белое стекло|стекло|мателюкс|зеркало|ромб|квадро|галерея|гранд|лорд|рубин) (.+)$/i);
     let insert='';
     if(enamel){insert=enamel[1]||'';color=enamel[2]}
     else if(glass){insert=glass[1];color=glass[2]}
     if(/^зеркало$/i.test(insert)){
       design='Зеркало';kind='mirror';
     }else if(/^(?:бел|ч[её]рн)(?:ое|ая)$/i.test(insert)){
       // Точное наименование материала вставки в исходном каталоге не указано.
       design=insert.startsWith('б')?'Белая вставка':'Чёрная вставка';
     }else if(insert){
       const glassName=insert.replace(/^стекло\s*/i,'');
       design=glassName.includes('стекло')?cap(glassName):'Стекло'+(glassName?' · '+cap(glassName):'');
       kind='glass';
     }else if(['Классика','Классика в багете','Стиль','Неоклассика'].includes(p.c)){
       design='Глухое';kind='solid';
     }
   }
   return {model,series:p.c,color:cap(color),design,kind,id:p.key,sku:'ALB-'+p.key.toUpperCase(),image:p.i,price:p.p};
 }
 function utdoors(p){
   const raw=p.design;
   const solid=raw==='Без стекла',glass=/стекло|сатинат|лакобель|остекление/i.test(raw);
   const design=solid?'Глухое':glass&&!/стекло|остекление/i.test(raw)?'Стекло · '+raw:raw;
   return {model:p.model,series:p.c,color:p.color||p.coat,design,kind:solid?'solid':glass?'glass':'',
     id:p.id,sku:'UTD-'+p.id.toUpperCase(),image:p.i,price:p.p};
 }
 function index(products,brand){
   const byId=new Map(),families=new Map();
   for(const p of products){
     const v=brand==='albero'?albero(p):utdoors(p);
     const group=JSON.stringify([v.series,v.model]);
     if(byId.has(v.id)||!v.id||!v.model||!v.color)throw Error('Неполные данные варианта');
     if(!families.has(group))families.set(group,new Map());
     const colors=families.get(group);
     if(!colors.has(v.color))colors.set(v.color,[]);
     colors.get(v.color).push(v);
     byId.set(v.id,{...v,group});
   }
   function options(id){
     const v=byId.get(id),colors=families.get(v.group);
     const choices=Array.from(colors.values(),list=>
       list.find(x=>x.id===id)||list.find(x=>x.design===v.design)
       ||list.find(x=>v.kind&&x.kind===v.kind)||list.find(x=>x.kind==='solid')||list[0]);
     return {colors:choices,designs:colors.get(v.color)};
   }
   function similar(id){
     const v=byId.get(id),best=new Map();
     for(const x of byId.values()){
       if(x.group===v.group||x.series!==v.series)continue;
       const score=4*Number(title(x.color)===title(v.color))+2*Number(x.design===v.design)+Number(x.kind===v.kind);
       if(!best.has(x.group)||best.get(x.group).score<score)best.set(x.group,{x,score});
     }
     return Array.from(best.values()).sort((a,b)=>b.score-a.score).slice(0,3).map(o=>o.x);
   }
   return {byId,options,similar};
 }
 function node(tag,cls,text=''){
   const el=document.createElement(tag);
   el.className=cls;el.textContent=text;return el;
 }
 function mount({root,brand,products,open,toggle,has,format,url}){
   const catalog=index(products,brand);
   const choiceBox=root.querySelector('.io-options'),fav=root.querySelector('.io-like');
   const code=root.querySelector('.io-code'),related=root.querySelector('.io-other');
   const idAttr=brand==='albero'?'key':'id';
   let current;
   function sync(){
     if(!current)return;
     const yes=has(current.id);
     fav.setAttribute('aria-pressed',String(yes));
     fav.setAttribute('aria-label',(yes?'Удалить из избранного':'В избранное')+' · '+current.model+' · '+current.color+' · '+current.sku);
   }
   fav.onclick=()=>{toggle(current.id);sync()};
   function image(x){
     const img=node('img','');img.alt='';img.loading='lazy';img.decoding='async';
     const small=/^https:\/\/static\.tildacdn\.com\/.+\.jpg$/.test(x.image)
       ?x.image.replace('static.tildacdn','thumb.tildacdn').replace(/\/([^/]+\.jpg)$/i,'/-/format/webp/$1.webp')
       :x.image;
     img.onerror=()=>{if(img.src!==x.image)img.src=x.image;else img.hidden=true};
     img.src=small;return img;
   }
   function button(x,kind,label){
     const b=node('button','io-choice');
     b.type='button';b.dataset.pick=kind;b.dataset.variant=x.id;
     b.setAttribute('aria-pressed',String(x.id===current.id));
     if(kind==='color')b.append(image(x));
     b.append(node('span','',label));
     b.onclick=()=>{
       if(current.id===x.id)return;
       const changed=kind==='color'&&x.design!==current.design;
       open(x.id,true);
       if(changed)code.textContent+=' · '+(x.design||'Исполнение по фото');
     };
     return b;
   }
   function group(text,buttons){
     const list=node('div','io-choices');
     list.setAttribute('role','group');list.setAttribute('aria-label',text);
     list.append(...buttons);
     choiceBox.append(node('p','io-legend',text),list);
   }
   function update(id){
     const focus=choiceBox.contains(document.activeElement)?document.activeElement.dataset.pick:'';
     current=catalog.byId.get(id);
     const {colors,designs}=catalog.options(id);
     code.textContent='Артикул магазина · '+current.sku;
     fav.dataset[idAttr]=id;sync();
     choiceBox.replaceChildren();
     group('Цвет полотна',colors.map(x=>button(x,'color',x.color)));
     if(designs.some(x=>x.design))group('Исполнение',designs.map(x=>button(x,'design',x.design||'Как на фото')));
     if(focus)choiceBox.querySelector('[data-pick="'+focus+'"][aria-pressed=true]')?.focus({preventScroll:true});
     const hits=catalog.similar(id);
     related.hidden=!hits.length;
     related.replaceChildren();
     if(hits.length){
       related.append(node('p','io-legend','Похожие двери'));
       for(const x of hits){
         const a=node('a','io-more');
         a.href=url(x.id);a.dataset.other=x.id;
         a.append(image(x));
         const name=node('span','',x.model);
         name.append(node('small','',[x.color,x.design].filter(Boolean).join(' · ')));
         a.append(name,node('b','',format(x.price)));
         a.onclick=e=>{
           if(e.ctrlKey||e.shiftKey||e.altKey||e.metaKey||e.button)return;
           e.preventDefault();open(x.id,false);
         };
         related.append(a);
       }
     }
   }
   return {sync,update};
 }
 window.MDPInteriorOptions=Object.freeze({mount,index,alberoName});
})();
