/* Build the public view of the existing retail catalogs. No supplier imports. */
'use strict';
const read=(k,file='products')=>require('../catalogs/'+k+'/'+file+'.json');
const rows=[];
function add(k,id,name,brand,series,image,price,unit,details,fields={}){
 if(!id||!name||!series)throw Error(k+' '+id);
 rows.push({k,id,name,brand,series,image,price:price>0?price:null,unit,details,...fields});
}
for(const k of ['albero','utdoors']){
 for(const p of read(k)){
   const id=p.key||p.id;
   add(k,id,p.n,k.toUpperCase(),p.c,p.i,p.p,'за полотно',k==='albero'?'Коллекция «'+p.c+'». Стоимость коробки, наличников и доборов зависит от параметров проёма.':p.d||p.c,
       {sku:(k==='albero'?'ALB-':'UTD-')+id.toUpperCase(),offer:true});
 }
}
global.window={};
require('../catalogs/vfd/calculator.js');
const v=read('vfd');
for(const [i,id] of v.id[0].entries()){
 const p=Object.fromEntries(Object.entries(v).map(([k,[arr,map]])=>[k,arr[map?map[i]:i]]));
 const img=p.image.startsWith('https:')?p.image:'https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@daf3631ad524f57cc5f857ad867eea006865edc2/images/'+(p.image.length===10?id+'-1-':'')+p.image+'.webp';
 const cfg=window.VFDCalc.info(p);
 const s=cfg.sizes[cfg.defaultSize];
 add('vfd',id,p.fullName.replaceAll(' | ',' · '),'ВФД',p.series,img,s?.price,s?'за полотно '+s.size.replace('*',' × ')+' мм':'за полотно',
  [p.kind,p.covering,p.series].filter(Boolean).join(' · ')+'. Выберите размер полотна для проверки цены и подбора погонажа.',{sku:s?.code||p.modelCode,offer:!s?.estimated,pending:!!s?.estimated});
}
for(const k of ['vhodnye-dveri','vh-utdoors','vandraft','cmdoors']){
 global.window={};
 require('../catalogs/'+k+'/factory.js');
 const {products,categories}=window.MDPEntryFactory(read(k));
 const label=id=>categories.find(c=>c.id===id).name;
 for(const p of products){
   const brand=({'vh-utdoors':'UTDOORS',cmdoors:'COMMAND DOORS',vandraft:'VANDRAFT'})[k]||'';
   const prefix=k==='vandraft'?'Внешняя панель ':k==='vh-utdoors'?'Полотно ':'';
   const detail=k==='vandraft'?'Выберите внутреннюю панель и ручку в конструкторе. Здесь указана стоимость только внешней панели.':
    k==='vh-utdoors'?'Выберите внутреннюю панель, размер и сторону открывания для расчёта полной комплектации.':
    k==='cmdoors'?'Серия '+p.series+'. Стоимость зависит от комплектации, панели и выбранного замка.':label(p.categories[0])+'. Проверьте размер и сторону открывания при заказе.';
   add(k,p.id,prefix+[p.name,p.color].filter(Boolean).join(' · '),brand,k==='cmdoors'?p.series:label(p.categories[0]),p.image,k==='cmdoors'?null:p.price,k==='vandraft'?'за внешнюю панель':k==='vh-utdoors'?'за полотно':'за дверь',detail,
       {image2:p.image2,groups:p.categories.map(key=>[key,label(key)]),offer:k==='vhodnye-dveri'});
 }
}
for(const k of ['laminat','linoleum']){
 const lam=k==='laminat';
 for(const p of read(k).products){
   const specs=lam?'Класс '+p.class+', толщина '+p.thickness+' мм. В пачке '+String(p.pack).replace('.',',')+' м². Количество рассчитывается целыми пачками.':
    p.type+'. Ширина рулонов в метрах — '+p.widths.map(n=>String(n).replace('.',',')).join(' / ')+'. Итог зависит от направления укладки и ширины отреза.';
   const names=lam?(p.collections||[p.collection]):[p.specs['Коллекция']];
   add(k,p.key,(lam?p.id+' · ':'')+p.name,lam?'EGGER':p.brand,names[0],p.preview||p.gallery[0],p.price,'за м²',specs,{sku:lam?p.id:null,groups:names.map(n=>[n,n])});
 }
}
const k='furnitura',meta=read(k,'products-0'),spec=read(k,'specs');
for(const r of [...meta.rows,...read(k,'products-1').rows]){
 const p=Object.fromEntries(meta.columns.map((n,i)=>[n,r[i]]));
 const series=p.categories.includes('sliding_kits')?'sliding_kits':p.categories[0];
 const fit=spec.rows[p.id].map(i=>spec.dictionary[i]).find(([name])=>name==='Совместимость');
 // Avoid copying conflicting technical claims from raw supplier records.
 const name=p.id==='45463'?p.name.replace(' 102х76х3',''):p.name;
 add(k,p.id,name,p.brand,meta.categories[series],p.photos[0]?'https://tlock.ru/photo_bank/'+p.id+'_'+p.photos[0]+'.jpg':null,
   p.publicPrice,'за шт.',[p.series,p.color,fit?.[1]].filter(Boolean).join(' · '),{sku:p.id,groups:p.categories.map(key=>[key,meta.categories[key]]),pending:true});
}
process.stdout.write(JSON.stringify(rows));
