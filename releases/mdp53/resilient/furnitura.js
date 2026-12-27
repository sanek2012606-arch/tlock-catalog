'use strict';
MDP2.register("furnitura",async(api,target)=>{
const [meta,second,spec,a,b,...description]=await api.rows([["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/catalogs/furnitura/products-0.json","N6Rs7aJQMG6cw/ZuPm59kWGrIXXFXXtrUSXcJEWlX40="],["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/catalogs/furnitura/products-1.json","F1dH23+vRSBDZQMA+EmNL/TgE0ajDrnuiSA7ELeJDSw="],["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/catalogs/furnitura/specs.json","OlL+oYzkCqR79cqiRS0CUP0wtelkj5yC+Q4lR3ZKUh4="],["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/catalogs/furnitura/links-0.json","mR2Dk7naO72ZUcP54PJgUrhwCFZ5E0JsSe6BZkGyggY="],["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/catalogs/furnitura/links-1.json","zwcmfKPSXdsqAj7xK7BKMxCWTG6mgY16P4xCkrMqXMg="],["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/catalogs/furnitura/text-0.json","FsgxsbpyJOcfxeLsB7oJzBNKA98e5LYazDQoTKNAbNY="],["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/catalogs/furnitura/text-1.json","fJuTWDskaRpxJbvtHxc1S8ii46/LpZSeuKENMyI5eXU="],["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/catalogs/furnitura/text-2.json","pUL0LCQF6Kp1Oj8AmMHfhWFkCfrGMV17gUzXMfDDeRU="],["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/catalogs/furnitura/text-3.json","acHx4OuPHWvAb4GnEQFxyFZJJHCtxk0woS449CHrj/g="],["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/catalogs/furnitura/text-4.json","7qLVVi0ZDzeE3eSHzDjc/3xlE3LdbsD+oy0+Kgn52+A="]]);

 const existingUp=document.getElementById('utdoors-left-up');
 const $=s=>target.querySelector(s),all=s=>Array.from(target.querySelectorAll(s));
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
 // Только 99 строк сверки 5.3. Общий словарь, исходные записи и цены не меняем.
 const abbreviations=new Set('29539 29545 29557 29569 29597 29981 29987 30453 35565 37565 37567 37569 42743 43039 45799 49379 49801 58437 60237 62359 62371'.split(' '));
 const checkColour=new Set('23227 23689 23787 29069 29071 31093 36235 38403 38407 39541 39733 39747 40049 40051 40053 41035 41045 41337 41451 41453 41645 41647 42325 42643 43163 44633 45463 45465 45773 45923 46349 47235 59231 60145 61083 61273 61275 61277 61281 61283 61285 61287 63251 65351'.split(' '));
 const unclearColour=new Set('10131 18115 18117 18813 18823 23971 23973 29957 29979 31057 32643 37887 37915 37929 38555 39319 39377 39381 39383 39385 39387 39389 39395 39403 39501 39503 39505 40007 40009 40011 40013 49699 49721 60117'.split(' '));
 function reviewColour(p){
   if(!abbreviations.has(p.id)&&!checkColour.has(p.id)&&!unclearColour.has(p.id))return;
   // Убираем фразу о цвете из типового текста. Технические параметры остаются.
   p.description=p.description.replace(/(,\s*)?цвет:\s*(?:(?:мат|сатин)\.)?[^.]+?\.(?=\s|\.|$)/i,(_,comma)=>comma?'.':'').replace(/\s*(?:Подробнее)?\.{2,}\s*$/i,'').replace(/ {2,}/g,' ');
   if(abbreviations.has(p.id))return;
   p.finishReview=true;
   p.review=[p.review,'отделку по артикулу'].filter(Boolean).join(' и ');
   if(unclearColour.has(p.id)){
     // Название и отдельное поле не совпали. Не обещаем ни одну из отделок.
     p.unclearColour=true;
     p.specs=p.specs.map(([k,v])=>[k,k==='Цвет'?pending:v]);
   }
 }
 const colourLabel=p=>p.unclearColour?'Уточнить отделку':p.color;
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
   // Из словарей собираем полные данные. У каждого исполнения свой исходный артикул.
   const links=Object.assign({},a.rows,b.rows);
   const products=meta.rows.concat(second.rows).map(row=>{
     const p=Object.fromEntries(meta.columns.map((k,i)=>[k,row[i]]));
     const [[part,index],related]=links[p.id];
     p.description=description[part][index];
     p.variants=meta.groups[p.group]||[];
     p.specs=spec.rows[p.id].map(i=>spec.dictionary[i]);
     review(p);reviewColour(p);
     p.slidingType=meta.slidingTypes[p.id];
     p.fit=p.categories[0]==='sliding_kits'?Object.fromEntries(p.specs)['Совместимость']||'':'';
     p.related=related.flatMap(([n,ids])=>ids.map(id=>({label:a.labels[n],id})));
     p.gallery=p.photos.map(num=>'https://tlock.ru/photo_bank/'+p.id+'_'+num+'.jpg');
     // Публичная розничная цена, как в проекте квартиры. Считаем в целых копейках.
     p.cents=Number.isFinite(p.publicPrice)&&p.publicPrice>0?Math.round(p.publicPrice*100):null;
     if(p.cents!==null&&(!Number.isSafeInteger(p.cents)||p.cents<=0))throw Error('Проверьте цену фурнитуры');
     return p;
   });
   if(products.length!==meta.order.all.length||new Set(products.map(p=>p.id)).size!==products.length)throw Error('Неполный каталог');
api.mount(target,"<div id=\"mdp-tlock-store\" class=\"mdphw\">\n<svg style=\"position:absolute;width:0;height:0\" aria-hidden=\"true\"><symbol viewBox=\"0 0 24 24\" id=\"fpi-chat\"><path d=\"M19 3a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-6 4V5a2 2 0 0 1 2-2ZM8 9h8m-8 4h5\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-phone\"><path d=\"M7.5 3h-3A1.5 1.5 0 0 0 3 4.7 18 18 0 0 0 19.3 21a1.5 1.5 0 0 0 1.7-1.5v-3L16 14l-2.1 2.1A15 15 0 0 1 8 10.2L10 8 7.5 3Z\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-down\"><path d=\"M12 4v16m7-7-7 7-7-7\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-go\"><path d=\"M5 19 19 5M5 5h14v14\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-close\"><path d=\"M5 5l14 14M19 5 5 19\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-copy\"><path d=\"M9 9h12v12H9zM5 15H3V3h12v2\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-bag\"><path d=\"M4 8h16l1 13H3L4 8Zm4 2V6a4 4 0 0 1 8 0v4\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-link\"><path d=\"M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2m3 6a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-heart\"><path d=\"M12 21 3.8 13A6 6 0 1 1 12 4.8 6 6 0 1 1 20.2 13Z\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-plus\"><path d=\"M12 4v16M4 12h16\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-trash\"><path d=\"M3 6h18M6 6l1 15h10l1-15M9 6V3h6v3m-5 5v5m4-5v5\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-zoom\"><path d=\"M4 10V4h6m4 0h6v6m-16 4v6h6m4 0h6v-6\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-next\"><path d=\"M4 12h16m-7-7 7 7-7 7\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-search\"><path d=\"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6\"/></symbol></svg>\n<a class=\"fp-hero\"></a>\n<section id=\"furnitura-catalog\" class=\"fp-wrap\" aria-labelledby=\"fp-title\">\n <div class=\"fp-top\">\n  <div><p class=\"fp-k\">Дверная фурнитура</p><h2 id=\"fp-title\">Каталог</h2></div>\n  <nav aria-label=\"Категории фурнитуры\"></nav>\n </div>\n <div class=\"fp-tools\">\n  <label class=\"fp-search\"><svg aria-hidden=\"true\"><use href=\"#fpi-search\"/></svg><input type=\"search\" id=\"fp-search\" aria-label=\"Поиск по названию или артикулу\" placeholder=\"Поиск по каталогу\" autocomplete=\"off\"></label>\n  <select id=\"fp-type\" aria-label=\"Подкатегория\" data-filter=\"type\"><option value=\"\">Тип товара</option></select>\n  <select id=\"fp-brand\" aria-label=\"Производитель\" data-filter=\"brand\"><option value=\"\">Бренд</option></select>\n  <select id=\"fp-color\" aria-label=\"Цвет\" data-filter=\"color\"><option value=\"\">Цвет</option></select>\n  <select id=\"fp-series\" aria-label=\"Серия\" data-filter=\"series\"><option value=\"\">Серия</option></select>\n  <button type=\"button\" class=\"fp-saved\" type=\"button\" aria-label=\"Избранное\" aria-pressed=\"false\" title=\"Избранное\"><svg aria-hidden=\"true\"><use href=\"#fpi-heart\"/></svg><span>0</span></button>\n </div>\n <div class=\"fp-bundles\" role=\"group\" aria-label=\"Комплектация защёлки\" hidden>\n  <button type=\"button\" data-bundle=\"\" aria-pressed=\"true\">Все</button>\n  <button type=\"button\" data-bundle=\"with\" aria-pressed=\"false\">С ручками</button>\n  <button type=\"button\" data-bundle=\"without\" aria-pressed=\"false\">Без ручек</button>\n </div>\n <div class=\"fp-meta\">\n  <span id=\"fp-count\" role=\"status\"></span>\n  <button type=\"button\" class=\"fp-quiet fp-reset\" hidden>Сбросить <svg aria-hidden=\"true\"><use href=\"#fpi-close\"/></svg></button>\n  <select id=\"fp-sort\" aria-label=\"Сортировка\"><option value=\"\">Рекомендуем</option><option value=\"price-asc\">Сначала дешевле</option><option value=\"price-desc\">Сначала дороже</option><option value=\"name\">По названию</option></select>\n </div>\n <p class=\"fp-applied\" hidden></p>\n <div id=\"fp-grid\"></div>\n <div class=\"fp-tail\" hidden>\n  <div class=\"fp-page\">\n   <button type=\"button\" id=\"fp-prev\" class=\"fp-btn fp-dark\" aria-label=\"Предыдущая страница\"><svg aria-hidden=\"true\"><use href=\"#fpi-next\"/></svg></button>\n   <select id=\"fp-page\" aria-label=\"Страница каталога\"></select>\n   <button type=\"button\" id=\"fp-next\" class=\"fp-btn fp-dark\" aria-label=\"Следующая страница\"><svg aria-hidden=\"true\"><use href=\"#fpi-next\"/></svg></button>\n  </div>\n  <a class=\"fp-quiet\" href=\"#furnitura-catalog\">К фильтрам <svg aria-hidden=\"true\"><use href=\"#fpi-down\"/></svg></a>\n </div>\n<p class=\"fp-fine\">Цены в каталоге предварительные. Стоимость и наличие подтвердит менеджер.</p>\n</section>\n<dialog id=\"fp-modal\" aria-labelledby=\"fp-name\">\n <button type=\"button\" class=\"fp-x\" data-exit autofocus aria-label=\"Закрыть карточку\"><svg aria-hidden=\"true\"><use href=\"#fpi-close\"/></svg></button>\n <div class=\"fp-pin\"><button type=\"button\" class=\"fp-peek\" hidden aria-label=\"Увеличить фото\"><span class=\"fp-mini\"></span><span class=\"fp-peek-name\"><b></b><small></small></span><svg aria-hidden=\"true\"><use href=\"#fpi-zoom\"/></svg></button></div>\n <div class=\"fp-sheet\">\n  <div class=\"fp-summary\">\n   <button type=\"button\" class=\"fp-photo\" aria-label=\"Увеличить фото\"><span id=\"fp-main\"></span><i><svg aria-hidden=\"true\"><use href=\"#fpi-zoom\"/></svg></i></button>\n   <div class=\"fp-thumbs\" aria-label=\"Фотографии товара\" hidden></div>\n\n   <div class=\"fp-info\">\n    <p class=\"fp-k\" id=\"fp-category\"></p><h2 id=\"fp-name\"></h2>\n    <p class=\"fp-cost\"><b></b><small></small></p>\n    <p class=\"fp-check-note fp-muted\" hidden></p>\n    <details class=\"fp-specs\"><summary>Характеристики</summary><dl></dl></details>\n    <details class=\"fp-description\"><summary>Описание</summary><p class=\"fp-desc\"></p></details>\n    <div class=\"fp-inline\"><button type=\"button\" class=\"fp-quiet\" data-share><svg aria-hidden=\"true\"><use href=\"#fpi-link\"/></svg> Ссылка</button><a class=\"fp-quiet\" href=\"tel:+79168371959\"><svg aria-hidden=\"true\"><use href=\"#fpi-phone\"/></svg> Позвонить</a><button type=\"button\" class=\"fp-quiet\" data-talk><svg aria-hidden=\"true\"><use href=\"#fpi-chat\"/></svg> Написать</button></div>\n   </div>\n  </div>\n  <section id=\"fp-order\" aria-label=\"Варианты и количество\">\n   <h3>Ваш выбор</h3>\n   <div class=\"fp-row\"><div><p class=\"fp-muted\">Артикул <b id=\"fp-code\"></b></p><strong id=\"fp-selection\"></strong></div><button type=\"button\" id=\"fp-like\" aria-label=\"В избранное\" aria-pressed=\"false\"><svg aria-hidden=\"true\"><use href=\"#fpi-heart\"/></svg></button></div>\n   <div id=\"fp-options\" hidden><div class=\"fp-options\"></div><label class=\"fp-versions\" hidden>Исполнение<select id=\"fp-version\"></select></label></div>\n   <div class=\"fp-row fp-count-row\">\n    <label for=\"fp-quantity\">Количество, шт.</label>\n    <div class=\"fp-stepper\">\n     <button type=\"button\" data-step=\"-1\" aria-label=\"Уменьшить количество\">−</button>\n     <input id=\"fp-quantity\" inputmode=\"numeric\" type=\"text\" autocomplete=\"off\" value=\"1\" aria-describedby=\"fp-error\">\n     <button type=\"button\" data-step=\"1\" aria-label=\"Увеличить количество\">+</button>\n    </div>\n   </div>\n   <p id=\"fp-error\" class=\"fp-alert\" role=\"alert\" hidden></p>\n   <div class=\"fp-quote\"><p></p><div class=\"fp-muted\">Наличие и срок получения подтвердит менеджер.</div></div>\n   <div class=\"fp-inline\"><button type=\"button\" class=\"fp-quiet\" data-copy><svg aria-hidden=\"true\"><use href=\"#fpi-copy\"/></svg> Скопировать</button><button type=\"button\" class=\"fp-quiet\" data-discuss><svg aria-hidden=\"true\"><use href=\"#fpi-chat\"/></svg> Обсудить</button><button type=\"button\" class=\"fp-quiet\" data-cart><svg aria-hidden=\"true\"><use href=\"#fpi-bag\"/></svg> Корзина</button></div>\n   <section class=\"fp-related\" hidden>\n    <div data-similar></div>\n    <div data-extras></div>\n    <p class=\"fp-muted\">Проверьте совместимость перед заказом.</p>\n   </section>\n   <button type=\"button\" id=\"fp-back\" class=\"fp-quiet\" hidden><svg aria-hidden=\"true\"><use href=\"#fpi-next\"/></svg> Вернуться к товару</button>\n   <div class=\"fp-buy\"><div aria-live=\"polite\"><small>Предварительно</small><strong>—</strong></div><button type=\"button\" class=\"fp-btn fp-gold\" data-buy><svg aria-hidden=\"true\"><use href=\"#fpi-bag\"/></svg> В корзину</button></div>\n  </section>\n </div>\n</dialog>\n<dialog id=\"fp-view\" aria-label=\"Фотография фурнитуры\">\n <button type=\"button\" data-exit class=\"fp-x\" aria-label=\"Закрыть фото\" autofocus><svg aria-hidden=\"true\"><use href=\"#fpi-close\"/></svg></button>\n <button type=\"button\" data-roll=\"-1\" aria-label=\"Предыдущее фото\"><svg aria-hidden=\"true\"><use href=\"#fpi-next\"/></svg></button><button type=\"button\" data-roll=\"1\" aria-label=\"Следующее фото\"><svg aria-hidden=\"true\"><use href=\"#fpi-next\"/></svg></button><div class=\"fp-view-image\"></div>\n</dialog>\n<dialog id=\"fp-contact\" aria-labelledby=\"fp-contact-title\">\n <div class=\"fp-cap\"><button type=\"button\" class=\"fp-x\" data-exit aria-label=\"Закрыть контакты\" autofocus><svg aria-hidden=\"true\"><use href=\"#fpi-close\"/></svg></button><h3 id=\"fp-contact-title\">Чат с Александром</h3></div>\n <p class=\"fp-contact-name\"></p><p class=\"fp-muted\"></p>\n <a id=\"fp-tg\" target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://t.me/Van_Aleksandr_Z\">Telegram <svg aria-hidden=\"true\"><use href=\"#fpi-go\"/></svg></a>\n <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://max.ru/u/f9LHodD0cOJnULMDpP8cQ94MxKoKKh0OWurhBWiEcGwXCg6Bmn4XB3pjXRQ\">MAX <svg aria-hidden=\"true\"><use href=\"#fpi-go\"/></svg></a>\n <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://vk.ru/van.aleksandr\">ВКонтакте <svg aria-hidden=\"true\"><use href=\"#fpi-go\"/></svg></a>\n <a href=\"tel:+79168371959\">8 916 837-19-59 <svg aria-hidden=\"true\"><use href=\"#fpi-phone\"/></svg></a>\n <details><summary>Текст для сообщения</summary><textarea aria-label=\"Текст сообщения\" readonly></textarea></details>\n <button type=\"button\" class=\"fp-btn fp-dark\" data-copy><svg aria-hidden=\"true\"><use href=\"#fpi-copy\"/></svg> Скопировать текст</button>\n</dialog>\n<button type=\"button\" id=\"utdoors-left-up\" aria-label=\"Наверх\" hidden><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 19V5M5 12l7-7 7 7\"/></svg></button>\n</div>\n","@font-face{font-family: 'MDP Hardware';font-style: normal;font-weight: 500;font-display: swap;src: url(https://fonts.gstatic.com/s/playfairdisplay/v40/nuFvD-vYSZviVYUb_rj3ij__anPXJzDwcbmjWBN2PKd3vUDQ.ttf) format('truetype')}\n#mdp-tlock-store{--ink:#110e09;--muted:#665d52;--line:#ded5c7;--ivory:#fffbf4;--h:\"MDP Hardware\",Georgia,serif;--gold:#ffda8b;font:16px/1.45 Arial,\"DejaVu Sans\",sans-serif;color:var(--ink);background:var(--ivory);letter-spacing:normal;text-align:left;overflow-wrap:anywhere;-webkit-text-size-adjust:100%}\n.mdphw,.mdphw *{box-sizing:border-box}\n.mdphw [hidden],.mdphw dialog:not([open]){display:none!important}\n.mdphw :is(h1,h2,h3,p,fieldset){margin:0;padding:0;border:0}\n#mdp-tlock-store :is(a,button){padding:0;background:none;color:inherit;text-decoration:none!important;touch-action:manipulation;cursor:pointer;border:none;font:inherit}\n.mdphw :is(input,textarea,select){background:white;font:inherit;color:var(--ink);min-width:0;width:100%;border:1px solid var(--line);border-radius:13px;height:46px;padding:0 12px}\n.mdphw textarea{min-height:100px;padding:12px;resize:vertical}\n.mdphw select{cursor:pointer;white-space:nowrap;text-overflow:ellipsis}\n.mdphw :focus-visible{outline:3px solid #a17228;outline-offset:3px}\n.mdphw svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round;flex:none;display:block}\n#mdp-tlock-store :is(.fp-btn,.fp-quiet,.fp-saved,.fp-x,.fp-fav){display:inline-flex;align-items:center;justify-content:center;gap:10px;font:600 15px/1.25 Arial,\"DejaVu Sans\",sans-serif;min-height:44px;border-radius:60px}\n#mdp-tlock-store .fp-btn{min-height:50px;padding:12px 22px;transition:filter .2s,transform .2s}\n#mdp-tlock-store .fp-dark{color:white;background:var(--ink)}\n#mdp-tlock-store .fp-gold{background:linear-gradient(115deg,#ffe6a1,#efbf65 78%,#f7d583);color:#110e09}\n.mdphw .fp-wrap{width:min(1216px,90%);margin:auto;padding:clamp(40px,4.6vw,72px) 0 64px;scroll-margin-top:var(--mdp-header-height,94px)}\n.mdphw :is(.fp-top,.fp-tools,.fp-meta,.fp-pair,.fp-buy,.fp-inline){display:flex;align-items:center;justify-content:space-between;gap:12px}\n.mdphw .fp-k{display:flex;align-items:center;gap:10px;font:bold 11px/1.4 Arial,\"DejaVu Sans\",sans-serif;text-transform:uppercase;letter-spacing:.14em;color:#815614}\n.mdphw .fp-k:before{content:\"\";height:1px;width:32px;background:currentColor}\n.mdphw :is(h2,h3){font:500 clamp(40px,3.6vw,60px)/1.14 var(--h);letter-spacing:-.042em;margin-top:12px}\n.mdphw nav{display:flex;background:#f4ede0;padding:5px;border-radius:45px}\n#mdp-tlock-store nav a{display:flex;align-items:center;justify-content:center;gap:6px;min-height:44px;border-radius:50px;font-weight:bold;font-size:13px;padding:8px 18px}\n#mdp-tlock-store nav a[aria-current]{background:var(--ink);color:var(--gold)}\n.mdphw nav svg,.mdphw .fp-meta svg{width:15px;height:15px}\n.mdphw .fp-tools{display:grid;grid-template-columns:1.55fr 1.05fr 1fr 1.12fr 1.12fr auto;margin:32px 0 13px}\n.mdphw .fp-search{position:relative;display:block;min-width:0}\n.mdphw .fp-search svg{position:absolute;left:15px;top:15px;color:var(--muted)}\n.mdphw .fp-tools :is(select,input),#mdp-tlock-store .fp-saved{height:50px;border-radius:32px;padding:0 15px;font-size:15px}\n#mdp-tlock-store .fp-search input{padding-left:45px}\n#mdp-tlock-store .fp-saved{border:1px solid var(--line);background:white;gap:7px;min-width:74px}\n#mdp-tlock-store .fp-saved[aria-pressed=true]{color:var(--gold);background:var(--ink)}\n.mdphw .fp-meta{min-height:44px;margin-bottom:12px;color:var(--muted);font-size:14px}\n#mdp-tlock-store .fp-quiet{font-size:14px;color:#76490b;gap:6px}\n.mdphw #fp-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:36px 20px}\n.mdphw article{position:relative;display:flex;flex-direction:column;min-width:0}\n#mdp-tlock-store .fp-tile{position:relative;display:flex;flex-direction:column;text-align:left;flex:1;width:100%;border-radius:22px}\n#mdp-tlock-store .fp-fav{position:absolute;right:7px;top:4px;width:44px;background:#fffdf6de;color:#67461a}\n.mdphw [aria-pressed=true] svg{fill:currentColor}\n.mdphw .fp-series{color:#875812;font:bold 10px/1.4 Arial,\"DejaVu Sans\",sans-serif;letter-spacing:.14em;text-transform:uppercase;margin-top:18px}\n.mdphw .fp-name{font:500 clamp(17px,1.22vw,20px)/1.32 Arial,\"DejaVu Sans\",sans-serif;margin:6px 0 12px;text-wrap:pretty}\n.mdphw .fp-price{font-size:20px;font-weight:700;letter-spacing:-.025em;margin-top:auto}\n.mdphw .fp-cta{margin-top:14px;border:1px solid #c8ae81;display:flex;align-items:center;justify-content:center;gap:12px;min-height:46px;border-radius:60px;width:100%;font-size:14px;font-weight:600;transition:background .18s}\n.mdphw .fp-cta svg{width:17px}\n.mdphw .fp-empty{grid-column:1/-1;text-align:center;padding:56px 10px;font-size:18px}\n.mdphw .fp-tail{margin-top:40px;display:grid;justify-items:center;gap:10px;font-size:14px;color:var(--muted)}\n.mdphw .fp-tail a svg{transform:rotate(180deg)}\nhtml:has(#mdp-tlock-store dialog[open]){overflow:hidden!important}\n.mdphw dialog{position:fixed;inset:0;margin:auto;padding:0;max-width:none;max-height:92vh;max-height:92dvh;border:0;background:var(--ivory);color:inherit;border-radius:28px;overscroll-behavior:contain}\n.mdphw dialog::backdrop{background:#090704c7;backdrop-filter:blur(5px)}\n#mdp-tlock-store .fp-x{position:absolute;right:12px;top:12px;z-index:4;width:44px;background:#120d08;color:white;box-shadow:0 2px 14px #0002}\n/* Фурнитура. Базовые правила сетки и шрифты общие с каталогами дверей. */\n#mdp-tlock-store .fp-hero{position:relative;display:block;height:clamp(485px,43vw,740px);background:#201710;isolation:isolate;overflow:hidden}\n#mdp-tlock-store .fp-hero img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 71%}\n#mdp-tlock-store .fp-hero:after{content:\"\";position:absolute;inset:0;background:linear-gradient(180deg,#0e0804a3,transparent 30%,transparent 53%,#130b04a8 74%,#0d0703ed)}\n#mdp-tlock-store .fp-intro{position:absolute;z-index:1;bottom:7.6%;left:0;right:0;text-align:center;padding:0 12px}\n#mdp-tlock-store .fp-intro p{font:500 clamp(24px,2.1vw,38px)/1.28 var(--h);letter-spacing:-.03em;color:#fff4db;text-shadow:0 2px 8px #170f08;margin:0 auto 22px}\n#mdp-tlock-store .fp-hero .fp-btn{display:inline-flex;position:static;transform:none;padding:0 26px;min-height:54px;gap:16px}\n#mdp-tlock-store .fp-hero:hover .fp-btn{filter:brightness(1.09)}\n#mdp-tlock-store .fp-wrap{scroll-margin-top:calc(var(--mdp-header-height,86px) + 6px)}\n#mdp-tlock-store .fp-top h2{font:500 clamp(40px,3.6vw,60px)/1.14 var(--h);letter-spacing:-.042em;margin-top:12px}\n#mdp-tlock-store .fp-top nav{display:grid;grid-template-columns:1fr 1.1fr;width:min(100%,274px)}\n#mdp-tlock-store .fp-top nav a{white-space:nowrap;padding-inline:6px}\n#mdp-tlock-store .fp-tools select{padding-inline:13px;font-size:14px}\n#mdp-tlock-store .fp-meta{gap:20px}\n#mdp-tlock-store #fp-count{margin-right:auto}\n#mdp-tlock-store #fp-sort{width:176px;height:44px;background:transparent;border:0;padding:0 6px;font-size:14px;color:var(--ink);font-weight:600}\n#mdp-tlock-store .fp-applied{margin:0 0 16px;font-size:13px;font-weight:600;color:#74470c;line-height:1.55}\n#mdp-tlock-store .fp-saved{padding-inline:8px}\n#mdp-tlock-store .fp-reset{flex-shrink:0}\n#mdp-tlock-store .fp-stage{position:relative;display:grid;place-items:center;isolation:isolate;overflow:hidden;width:100%;border-radius:22px;aspect-ratio:1;background:#eee7da}\n#mdp-tlock-store .fp-stage img{width:100%;height:100%;position:absolute;inset:0;object-fit:cover;filter:none;transition:transform .32s ease}\n#mdp-tlock-store .fp-tile:hover img{transform:scale(1.045)}\n#mdp-tlock-store .fp-fav{right:10px;top:10px;width:42px;height:42px;min-height:42px;color:#422906;background:#fffdf6f2;box-shadow:0 2px 12px #291b0f1a}\n#mdp-tlock-store .fp-fav[aria-pressed=true]{background:var(--ink);color:var(--gold)}\n#mdp-tlock-store .fp-stock{position:absolute;top:15px;left:13px;background:#fffaf0f0;border-radius:20px;display:inline-flex;font:600 12px/1.3 Arial,sans-serif;letter-spacing:0;padding:7px 11px;color:#513820;max-width:calc(100% - 70px)}\n#mdp-tlock-store .fp-stock:before{display:none}\n#mdp-tlock-store .fp-missing{display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:6px;padding:12px;width:100%;height:100%;font-size:13px;color:#796246;background:linear-gradient(130deg,#f7f0e2,#e8dfd1)}\n#mdp-tlock-store .fp-missing svg{width:29px;height:29px}\n#mdp-tlock-store .fp-series{line-height:1.4;min-height:1.4em}\n#mdp-tlock-store .fp-name{font-weight:600;line-height:1.28;min-height:2.56em;margin:6px 0 4px;max-width:100%}\n#mdp-tlock-store .fp-tone{font-size:14px;line-height:1.4;min-height:1.4em;color:#62584a;margin:0 0 12px}\n#mdp-tlock-store .fp-price{font-weight:700;white-space:nowrap}\n#mdp-tlock-store .fp-price small{font-size:.77em;font-weight:500;letter-spacing:0;color:#685d50}\n#mdp-tlock-store .fp-cta{width:calc(100% - 53px);margin-top:12px;white-space:nowrap}\n#mdp-tlock-store .fp-chat{position:absolute;right:0;bottom:0;height:46px;width:46px;border:1px solid #c8ae81;border-radius:50%;display:grid;place-items:center}\n#mdp-tlock-store .fp-chat:hover,#mdp-tlock-store .fp-fav:not([aria-pressed=true]):hover{background:#ffe5a7}\n#mdp-tlock-store .fp-page{display:flex;align-items:center;gap:12px}\n#mdp-tlock-store .fp-page button{min-height:46px;padding:0;width:46px}\n#mdp-tlock-store .fp-page button:disabled{opacity:.35;cursor:default}\n#mdp-tlock-store #fp-prev svg{transform:rotate(180deg)}\n#mdp-tlock-store #fp-page{border-radius:38px;font-size:15px;width:120px;padding:0 16px}\n#mdp-tlock-store dialog{scrollbar-width:thin}\n#mdp-tlock-store #fp-modal{width:min(1160px,96%)}\n#mdp-tlock-store .fp-sheet{display:grid;grid-template-columns:minmax(0,.92fr) minmax(0,1.08fr)}\n#mdp-tlock-store .fp-summary,#mdp-tlock-store #fp-order{padding:32px;max-height:92vh;max-height:92dvh;overflow:auto;scrollbar-width:thin;scroll-padding:84px 0 105px}\n#mdp-tlock-store #fp-order{padding-block:0}\n#mdp-tlock-store .fp-summary{background:#f6f0e5}\n#mdp-tlock-store .fp-photo{display:block;width:100%;position:relative;cursor:zoom-in;overflow:hidden;border-radius:20px;aspect-ratio:auto;background:#ede4d6;height:min(46vh,465px);min-height:215px}\n#mdp-tlock-store #fp-main,#mdp-tlock-store .fp-mini{display:block;position:relative;overflow:hidden}\n#mdp-tlock-store #fp-main{width:100%;height:100%}\n#mdp-tlock-store .fp-photo img,#mdp-tlock-store .fp-mini img,#mdp-tlock-store .fp-thumb img{display:block;position:static;inset:auto;object-fit:cover;width:100%;height:100%;filter:none}\n#mdp-tlock-store .fp-photo i{position:absolute;bottom:13px;right:13px;padding:11px;border-radius:50%;background:#fffcf4}\n#mdp-tlock-store .fp-thumbs{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}\n#mdp-tlock-store .fp-thumb{width:58px;height:58px;border:2px solid transparent;overflow:hidden;border-radius:11px}\n#mdp-tlock-store .fp-thumb[aria-pressed=true]{border-color:#a17228;padding:2px}\n#mdp-tlock-store .fp-info{padding-top:20px}\n#mdp-tlock-store #fp-name{font-size:clamp(25px,2.25vw,35px);margin:7px 0 10px}\n#mdp-tlock-store .fp-cost{display:flex;align-items:baseline;gap:6px;color:#695c4e;font-size:14px;margin:6px 0}\n#mdp-tlock-store .fp-cost b{color:var(--ink);font-size:23px}\n#mdp-tlock-store details{margin:13px 0;font-size:14px}\n#mdp-tlock-store summary{padding:9px 0;cursor:pointer;font-weight:600}\n#mdp-tlock-store dl{margin:5px 0}\n#mdp-tlock-store dl div{display:grid;grid-template-columns: .85fr 1.2fr;gap:10px;padding:9px 0;border-bottom:1px solid var(--line);font-size:13px}\n#mdp-tlock-store dt{color:#665d52}\n#mdp-tlock-store dd{margin:0}\n#mdp-tlock-store .fp-inline{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;margin:10px 0 0}\n#mdp-tlock-store .fp-inline .fp-quiet{padding:0;min-height:44px;width:100%;gap:5px;line-height:1.3;font-size:13px}\n#mdp-tlock-store .fp-inline svg{width:17px}\n#mdp-tlock-store #fp-order h3{display:flex;align-items:center;min-height:70px;margin:0 0 18px;position:sticky;top:0;background:var(--ivory);border-bottom:1px solid var(--line);z-index:3;padding:6px 48px 6px 0;font-size:clamp(25px,2.25vw,34px)}\n#mdp-tlock-store #fp-order label{display:flex;flex-direction:column;justify-content:flex-end;min-width:0;font:600 13px/1.32 Arial,sans-serif}\n#mdp-tlock-store #fp-order :is(input,select){display:block;font:400 15px Arial,sans-serif;margin:7px 0 0;padding-inline:10px}\n#mdp-tlock-store #fp-order [aria-invalid=true]{border-color:#a5391e;background:#fff8f4}\n#mdp-tlock-store .fp-alert{color:#932f1a;background:#ffe8dd}\n#mdp-tlock-store .fp-buy{position:sticky;bottom:0;padding:16px 0 calc(16px + env(safe-area-inset-bottom));background:var(--ivory);border-top:1px solid var(--line);margin-top:12px;gap:6px;z-index:2}\n#mdp-tlock-store .fp-buy strong{display:block;line-height:1.18;font-size:clamp(17px,2vw,24px)}\n#mdp-tlock-store .fp-buy small{display:block;color:var(--muted);margin-bottom:4px}\n#mdp-tlock-store .fp-buy button{flex:none}\n#mdp-tlock-store button:disabled{cursor:default;opacity:.5}\n#mdp-tlock-store #fp-contact{padding:0 32px 28px;width:min(440px,94%);scroll-padding-top:72px}\n#mdp-tlock-store .fp-cap{position:sticky;top:0;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:68px;background:var(--ivory);border-bottom:1px solid var(--line);margin-bottom:16px}\n#mdp-tlock-store .fp-cap .fp-x{position:static;order:1;flex:none}\n#mdp-tlock-store #fp-contact h3{margin:0;padding:0;font-size:clamp(22px,6.7vw,28px)}\n#mdp-tlock-store #fp-contact .fp-contact-name{font-size:14px;font-weight:bold;margin:0 0 8px}\n#mdp-tlock-store #fp-contact a{display:flex;align-items:center;justify-content:space-between;min-height:54px;border-bottom:1px solid var(--line)}\n#mdp-tlock-store #fp-contact .fp-btn{width:100%}\n#mdp-tlock-store #fp-view{background:#fffcf8;width:min(850px,95%)}\n#mdp-tlock-store .fp-view-image img{display:block;width:100%;height:90vh;height:90dvh;object-fit:contain}\n#mdp-tlock-store .fp-view-image .fp-missing{min-height:250px}\n#mdp-tlock-store .fp-toast{position:fixed;bottom:15vh;left:50%;transform:translateX(-50%);background:#100c05;color:white;padding:13px 22px;border-radius:20px;font-size:14px;width:max-content;max-width:90%;text-align:center;z-index:10;pointer-events:none}\n#mdp-tlock-store .fp-pin{position:sticky;top:0;height:0;z-index:4;pointer-events:none}\n#mdp-tlock-store .fp-peek{display:flex;width:100%;height:78px;align-items:center;text-align:left;gap:12px;padding:8px 18px;background:#fffaf2;box-shadow:0 3px 14px #2b1c0c18;border-bottom:1px solid var(--line);pointer-events:auto}\n#mdp-tlock-store .fp-mini{height:52px;width:52px;border-radius:10px;flex:none}\n#mdp-tlock-store .fp-peek-name{flex:1;min-width:0}\n#mdp-tlock-store .fp-peek b,#mdp-tlock-store .fp-peek small{display:block;white-space:nowrap;text-overflow:ellipsis;overflow:hidden}\n#mdp-tlock-store .fp-peek b{font-size:15px}\n#mdp-tlock-store .fp-peek small{margin-top:3px;font-size:12px;color:#665641}\n#mdp-tlock-store .fp-peek svg{width:16px;color:#946d32}\n#mdp-tlock-store #utdoors-left-up{display:flex;align-items:center;justify-content:center;position:fixed;z-index:3000;left:0;top:50%;transform:translateY(-50%);width:clamp(22px,4vw,48px);height:54px;background:#100e09;color:#ffda8b;border:1px solid #c8ae81;border-left:0;border-radius:0 35px 35px 0}\n#mdp-tlock-store #utdoors-left-up:hover{background:#704c1e}\nbody:has(dialog[open],[data-mdp-cart-modal].open,.t-popup_show) #mdp-tlock-store #utdoors-left-up{visibility:hidden;pointer-events:none}\n#mdp-tlock-store .fp-tile:hover .fp-cta,#mdp-tlock-store .fp-tile:focus-visible .fp-cta{background:#ffedc5}\n#mdp-tlock-store .fp-stage{flex:none}\n#mdp-tlock-store .fp-pin{width:46%;height:78px;margin-bottom:-78px}\n#mdp-tlock-store .fp-name,#mdp-tlock-store .fp-tone,#mdp-tlock-store .fp-series{overflow-wrap:anywhere;white-space:normal}\n#mdp-tlock-store .fp-tone{min-height:1.4em}\n#mdp-tlock-store .fp-saved span{font-variant-numeric:tabular-nums}\n#mdp-tlock-store .fp-contact-name{line-height:1.55}\n#mdp-tlock-store .fp-peek .fp-missing,#mdp-tlock-store .fp-thumbs .fp-missing{font-size:0;padding:0;gap:0}\n@media(min-width:1800px){\n #mdp-tlock-store .fp-hero{height:39vw}\n}\n@media(max-width:1110px){\n #mdp-tlock-store #fp-grid{grid-template-columns:repeat(3,minmax(0,1fr))}\n #mdp-tlock-store .fp-tools{gap:9px}\n #mdp-tlock-store .fp-tools select{padding-inline:7px;font-size:13px}\n #mdp-tlock-store .fp-search input{font-size:14px;padding-left:34px}\n #mdp-tlock-store .fp-search svg{left:10px;width:17px}\n #mdp-tlock-store .fp-summary,#mdp-tlock-store #fp-order{padding-inline:18px}\n #mdp-tlock-store .fp-inline .fp-quiet{flex-direction:column;min-height:56px}\n}\n@media(max-width:900px){\n #mdp-tlock-store .fp-tools{grid-template-columns:repeat(4,minmax(0,1fr))}\n #mdp-tlock-store .fp-search{grid-area:1/1/2/-1;margin-right:85px}\n #mdp-tlock-store .fp-saved{grid-area:1/-2/2/-1;justify-self:end}\n}\n@media(max-width:820px){\n #mdp-tlock-store .fp-wrap{width:min(92%,100% - 50px);padding:36px 0 42px}\n #mdp-tlock-store .fp-top h2{font-size:36px}\n #mdp-tlock-store #fp-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:26px 14px}\n #mdp-tlock-store #fp-modal{scroll-padding:0;max-height:96vh;max-height:96dvh;border-radius:22px}\n #mdp-tlock-store .fp-sheet{display:block}\n #mdp-tlock-store .fp-summary,#mdp-tlock-store #fp-order{max-height:none;overflow:visible}\n #mdp-tlock-store .fp-summary{padding:14px 14px 12px}\n #mdp-tlock-store .fp-photo{height:auto;min-height:0;aspect-ratio:1.24;max-height:52vh}\n #mdp-tlock-store .fp-info{padding-top:16px}\n #mdp-tlock-store .fp-thumbs{gap:6px}\n #mdp-tlock-store #fp-modal>.fp-x{position:sticky;float:right;top:11px;margin:10px 11px -54px 0;z-index:6}\n #mdp-tlock-store .fp-pin{width:100%;height:67px;margin-bottom:-67px;clear:none}\n #mdp-tlock-store .fp-peek{height:67px;padding:8px 68px 8px 14px;gap:10px}\n #mdp-tlock-store .fp-mini{height:44px;width:44px}\n #mdp-tlock-store #fp-order h3{position:static;font-size:25px;padding:8px 0 6px}\n #mdp-tlock-store #fp-order :is(input,select),#mdp-tlock-store textarea,#mdp-tlock-store .fp-tools :is(input,select){font-size:16px}\n #mdp-tlock-store #fp-order{padding-inline:14px}\n #mdp-tlock-store .fp-buy{padding:12px 0 max(12px,env(safe-area-inset-bottom))}\n #mdp-tlock-store .fp-buy button{padding:11px 16px;gap:8px;font-size:14px}\n #mdp-tlock-store .fp-buy strong{font-size:clamp(16px,4.6vw,23px)}\n #mdp-tlock-store .fp-buy small{font-size:12px}\n #mdp-tlock-store .fp-inline .fp-quiet{font-size:12px;gap:3px}\n #mdp-tlock-store .fp-inline svg{width:18px}\n #mdp-tlock-store #fp-contact{padding:0 18px 22px}\n #mdp-tlock-store #utdoors-left-up{width:24px;height:48px}\n}\n@media(max-width:720px){\n #mdp-tlock-store .fp-hero{height:clamp(490px,138vw,998px)}\n #mdp-tlock-store .fp-hero img{object-position:center 42%}\n #mdp-tlock-store .fp-hero:after{background:linear-gradient(#100a037a,transparent 30%,transparent 73%,#110b05da)}\n #mdp-tlock-store .fp-intro{bottom:4.7%}\n #mdp-tlock-store .fp-intro p,#mdp-tlock-store .fp-hero .fp-btn svg{display:none}\n #mdp-tlock-store .fp-hero .fp-btn{min-height:44px;padding:0 18px;background:transparent;color:#fff4d8;text-shadow:0 1px 5px #160f09;font-size:15px}\n #mdp-tlock-store .fp-top{align-items:flex-start;flex-direction:column;gap:20px}\n #mdp-tlock-store .fp-top nav{width:100%;grid-template-columns:1fr 1fr}\n #mdp-tlock-store .fp-top h2{font-size:clamp(30px,8.8vw,40px);margin-top:9px}\n #mdp-tlock-store .fp-k{font-size:10px;letter-spacing:.11em}\n #mdp-tlock-store .fp-tools{margin:18px 0 6px;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}\n #mdp-tlock-store .fp-tools select{padding-inline:10px;height:46px}\n #mdp-tlock-store .fp-meta{display:grid;grid-template-columns:1fr auto;gap:0 4px;margin-bottom:12px;font-size:13px}\n #mdp-tlock-store .fp-reset{grid-row:2;justify-self:start}\n #mdp-tlock-store #fp-sort{grid-area:1/2;width:151px;font-size:13px;padding:0}\n #mdp-tlock-store .fp-series{font-size:10px;letter-spacing:.075em;margin-top:12px;min-height:1.4em}\n #mdp-tlock-store .fp-stage{border-radius:16px}\n #mdp-tlock-store .fp-name{font-size:15px;min-height:2.56em;margin:4px 0}\n #mdp-tlock-store .fp-tone{font-size:13px;margin:0 0 8px}\n #mdp-tlock-store .fp-price{font-size:18px}\n #mdp-tlock-store .fp-stock{font-size:10px;top:10px;left:8px;padding:6px 8px;max-width:calc(100% - 55px)}\n #mdp-tlock-store .fp-fav{width:37px;height:37px;min-height:37px;right:6px;top:6px}\n #mdp-tlock-store .fp-fav svg{width:18px}\n #mdp-tlock-store .fp-chat{width:42px;height:44px}\n #mdp-tlock-store .fp-cta{width:calc(100% - 47px);gap:5px;font-size:13px;min-height:44px}\n #mdp-tlock-store .fp-tail{margin-top:28px}\n}\n@media(max-width:480px){\n #mdp-tlock-store #fp-grid{gap:24px 12px}\n #mdp-tlock-store .fp-cta svg{display:none}\n #mdp-tlock-store .fp-search input{font-size:16px}\n #mdp-tlock-store .fp-tools select{font-size:15px}\n #mdp-tlock-store .fp-price{font-size:17px}\n #mdp-tlock-store .fp-series{font-size:9.5px}\n #mdp-tlock-store #fp-order label{font-size:12px}\n #mdp-tlock-store #fp-order :is(input,select){padding-inline:8px}\n #mdp-tlock-store .fp-buy button{padding-inline:12px}\n #mdp-tlock-store .fp-buy strong{font-size:clamp(15px,4.3vw,20px)}\n}\n@media(max-width:375px){\n #mdp-tlock-store .fp-cta{font-size:12px}\n #mdp-tlock-store .fp-name{font-size:14px}\n #mdp-tlock-store .fp-tone{font-size:12px}\n #mdp-tlock-store .fp-buy button svg{display:none}\n #mdp-tlock-store #fp-order{padding-inline:12px}\n #mdp-tlock-store .fp-inline .fp-quiet{font-size:11.5px}\n}\n@media(prefers-reduced-motion:reduce){.mdphw *{transition:none!important}}\n\n#mdp-tlock-store .fp-cover{position:absolute;inset:0;display:block;overflow:hidden}\n\n#mdp-tlock-store .fp-tone{margin-top:auto}\n#mdp-tlock-store .fp-price{margin-top:0}\n#mdp-tlock-store .fp-thumb[hidden]{display:none!important}\n#mdp-tlock-store .fp-price small{font-size:14px}\n#mdp-tlock-store #fp-order :is([name],textarea,button,summary){scroll-margin-block:80px 105px}\n#mdp-tlock-store #fp-order .fp-buy button{scroll-margin:0}\n#mdp-tlock-store .fp-missing{font-size:12px}\n#mdp-tlock-store .fp-missing svg{width:22px}\n#mdp-tlock-store .fp-fav{border:1px solid #fff9}\n@media(max-width:720px){\n #mdp-tlock-store .fp-tone{font-size:12px}\n #mdp-tlock-store .fp-price small{font-size:12px}\n #mdp-tlock-store .fp-name{margin:4px 0 7px;text-wrap:balance}\n #mdp-tlock-store .fp-fav:after{content:\"\";position:absolute;inset:-4px}\n #mdp-tlock-store .fp-inline button,#mdp-tlock-store .fp-inline a{scroll-margin-block:82px 108px}\n #mdp-tlock-store .fp-stage{border-radius:15px}\n}\n@media(max-width:350px){\n #mdp-tlock-store .fp-tools select{font-size:13px}\n #mdp-tlock-store .fp-cta{font-size:11px;width:calc(100% - 43px)}\n #mdp-tlock-store .fp-chat{width:39px}\n}\n/* На устройствах без знака рубля в Arial подключаем запасной шрифт только для цен на этих страницах. */\nbody:has(#mdp-tlock-store) #mdp-cart-dialog :is(.mc-price,.mc-total,.mc-opts){font-family:Arial,Helvetica,\"DejaVu Sans\",sans-serif}\n/* Баннер и переключатели. Размеры сетки, отступы, шрифты и кнопки общие с другими каталогами. */\n#mdp-tlock-store .fp-hero img{object-position:center 45%}\n#mdp-tlock-store .fp-hero:after{background:linear-gradient(180deg,#1009038c,transparent 58%,#12090117 72%,#0d0703ce)}\n#mdp-tlock-store .fp-hero-title{position:absolute;z-index:1;bottom:61%;width:100%;text-align:center;text-transform:uppercase;letter-spacing:-.03em;font:500 clamp(42px,5.25vw,110px)/1 var(--h);color:#fee5a5;background:linear-gradient(#fff6d7 30%,#ffdc97 65%,#c47e29);background-clip:text;-webkit-background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 4px 6px #160903)}\n#mdp-tlock-store .fp-hero-title small{display:block;font:600 clamp(12px,1vw,20px)/1.3 Arial,sans-serif;letter-spacing:.38em;margin:0 0 8px;padding-left:.38em}\n#mdp-tlock-store .fp-intro{bottom:6%}\n#mdp-tlock-store .fp-top{gap:20px}\n#mdp-tlock-store .fp-top nav{display:flex;width:auto;padding:5px;border-radius:40px;gap:2px;max-width:100%;flex-wrap:wrap}\n#mdp-tlock-store [data-category],#mdp-tlock-store [data-bundle]{padding:6px clamp(11px,1.1vw,19px);font-size:14px;min-height:44px;font-weight:600;line-height:1.2;border-radius:40px;display:grid;place-items:center;transition:background .18s ease,color .18s}\n#mdp-tlock-store [data-category][aria-pressed=true],#mdp-tlock-store [data-bundle][aria-pressed=true]{color:var(--gold);background:var(--ink)}\n#mdp-tlock-store .fp-bundles{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0}\n#mdp-tlock-store [data-bundle]{border:1px solid var(--line);font-size:13px}\n#mdp-tlock-store .fp-hero .fp-btn{background:linear-gradient(115deg,#ffe6a1,#efbf65 78%,#f7d583);color:#110e09;text-shadow:none}\n#mdp-tlock-store .fp-hero .fp-btn svg{display:block}\n#mdp-tlock-store .fp-fine{text-align:center;color:var(--muted);font-size:13px;line-height:1.5;margin:26px auto 0}\n#mdp-tlock-store .fp-stage{background:#fff;border:1px solid #e8dfd2}\n#mdp-tlock-store .fp-stage img{width:88%;height:78%;left:6%;top:14%;object-fit:contain}\n#mdp-tlock-store .fp-stock{font:600 10.5px/1.2 Arial,sans-serif;letter-spacing:.035em;background:#f9f4e9;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block}\n#mdp-tlock-store .fp-name{display:-webkit-box;overflow:hidden;-webkit-line-clamp:3;-webkit-box-orient:vertical;min-height:3.84em;overflow-wrap:anywhere;line-height:1.28;margin-bottom:8px}\n#mdp-tlock-store .fp-tone{margin-top:auto;text-overflow:ellipsis;white-space:nowrap;max-width:100%;overflow:hidden}\n#mdp-tlock-store .fp-name,#mdp-tlock-store #fp-name{text-wrap:pretty}\n#mdp-tlock-store .fp-price{font-size:20px}\n#mdp-tlock-store .fp-price small{font-size:13px}\n#mdp-tlock-store .fp-price.ask{font-size:18px}\n#mdp-tlock-store .fp-photo,#mdp-tlock-store .fp-thumb,#mdp-tlock-store .fp-mini,#mdp-tlock-store #fp-view{background:#fff}\n#mdp-tlock-store .fp-photo img,#mdp-tlock-store .fp-thumb img,#mdp-tlock-store .fp-mini img{object-fit:contain}\n#mdp-tlock-store .fp-photo img{padding:10px}\n#mdp-tlock-store .fp-photo i{box-shadow:0 3px 12px #16090019}\n#mdp-tlock-store .fp-photo:disabled{opacity:1;cursor:default}\n#mdp-tlock-store .fp-view-image img{object-fit:contain}\n#mdp-tlock-store [data-roll]{position:absolute;z-index:1;top:50%;transform:translateY(-50%);width:46px;height:46px;background:#100b06d9;color:#fff4d8;display:grid;place-items:center;border-radius:50%}\n#mdp-tlock-store [data-roll=\"-1\"]{left:10px}\n#mdp-tlock-store [data-roll=\"-1\"] svg,#mdp-tlock-store #fp-back svg{transform:rotate(180deg)}\n#mdp-tlock-store [data-roll=\"1\"]{right:10px}\n#mdp-tlock-store .fp-summary{scroll-padding-bottom:40px}\n#mdp-tlock-store #fp-name{font:600 clamp(20px,1.65vw,27px)/1.26 Arial,\"DejaVu Sans\",sans-serif;letter-spacing:-.024em}\n#mdp-tlock-store .fp-cost{flex-wrap:wrap;margin:12px 0 0}\n#mdp-tlock-store .fp-cost small{font-size:14px}\n#mdp-tlock-store .fp-row{display:flex;align-items:center;justify-content:space-between;gap:10px}\n#mdp-tlock-store #fp-like{width:44px;height:44px;border:1px solid #c8ae81;display:grid;place-items:center;border-radius:50%;flex:none}\n#mdp-tlock-store #fp-like[aria-pressed=true]{background:#110e09;color:var(--gold)}\n#mdp-tlock-store #fp-selection{display:block;font-size:17px;margin-top:3px}\n#mdp-tlock-store #fp-options{margin:14px 0}\n#mdp-tlock-store .fp-options{display:flex;gap:7px;flex-wrap:wrap;max-height:232px;overflow:auto;scrollbar-width:thin;padding:3px}\n#mdp-tlock-store [data-variant]{padding:5px 12px 5px 6px;min-height:46px;border-radius:28px;display:flex;align-items:center;gap:8px;font-size:13px;background:#fff;border:1px solid var(--line);text-align:left;line-height:1.28}\n#mdp-tlock-store [data-variant] img,#mdp-tlock-store .fp-choice{display:block;width:34px;height:34px;border-radius:50%;object-fit:contain;background:white;flex:none;overflow:hidden}\n#mdp-tlock-store [data-variant][aria-pressed=true]{border-color:#9f7020;box-shadow:0 0 0 1px #b3853c;background:#fff1cd}\n#mdp-tlock-store .fp-versions{margin:12px 0}\n#mdp-tlock-store .fp-count-row{margin-top:16px;padding:14px 0;border-block:1px solid var(--line)}\n#mdp-tlock-store #fp-order .fp-count-row label{font-size:15px}\n#mdp-tlock-store .fp-stepper{display:flex;gap:2px;align-items:center;border-radius:50px;background:#fff;border:1px solid var(--line);padding:2px}\n#mdp-tlock-store .fp-stepper button{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;font-size:22px}\n#mdp-tlock-store #fp-order #fp-quantity{margin:0;width:64px;height:42px;text-align:center;padding:0;border:0;border-radius:14px;font-size:17px;font-weight:600}\n#mdp-tlock-store .fp-quote{border-radius:16px;background:#f6efe3;padding:16px;margin-top:15px}\n#mdp-tlock-store .fp-quote p{font-size:17px;font-weight:600;margin:0 0 6px}\n#mdp-tlock-store .fp-quote .fp-muted{font-size:13px;line-height:1.4}\n#mdp-tlock-store .fp-related{margin:18px 0}\n#mdp-tlock-store .fp-related h4{margin:0 0 3px;font-size:18px}\n#mdp-tlock-store .fp-related [data-similar]:not(:empty)+[data-extras]:not(:empty){margin-top:16px}\n#mdp-tlock-store .fp-related .fp-muted{margin:8px 0 10px;font-size:13px}\n#mdp-tlock-store .fp-related button{display:grid;grid-template-columns:58px minmax(0,1fr) 18px;overflow-wrap:anywhere;gap:12px;align-items:center;width:100%;border-top:1px solid var(--line);text-align:left;padding-block:10px}\n#mdp-tlock-store .fp-related img,#mdp-tlock-store .fp-relpic{width:58px;height:58px;background:white;border-radius:10px;display:block;object-fit:contain}\n#mdp-tlock-store .fp-related small{display:block;color:#805616;font-size:12px;margin-bottom:3px}\n#mdp-tlock-store .fp-related b{font-size:13px;display:block;line-height:1.38}\n#mdp-tlock-store .fp-related svg{width:16px}\n#mdp-tlock-store #fp-back{padding:0 4px}\n#mdp-tlock-store #fp-back svg{width:15px}\n#mdp-tlock-store #fp-order{display:flex;flex-direction:column;min-width:0}\n#mdp-tlock-store #fp-order>*{flex:none}\n#mdp-tlock-store .fp-buy{margin-top:auto;box-shadow:0 -6px 12px #28180206}\n#mdp-tlock-store #fp-order>.fp-inline{margin-bottom:12px}\n#mdp-tlock-store .fp-versions select{max-width:100%}\n#mdp-tlock-store .fp-cta,#mdp-tlock-store .fp-chat{transition:background .2s,transform .2s}\n#mdp-tlock-store .fp-cta{margin-top:12px}\n#mdp-tlock-store .fp-cta span{font-size:16px}\n#mdp-tlock-store #fp-modal>.fp-x{z-index:6}\n#mdp-tlock-store .fp-pin{width:46%}\n#mdp-tlock-store .fp-mini .fp-missing,#mdp-tlock-store .fp-choice .fp-missing,#mdp-tlock-store .fp-relpic .fp-missing,#mdp-tlock-store .fp-thumb .fp-missing{font-size:0;padding:0;gap:0}\n#mdp-tlock-store .fp-stock{pointer-events:none}\n#mdp-tlock-store .fp-caption{font-size:13px}\n#mdp-tlock-store .fp-cover .fp-missing{padding-top:38px}\n#mdp-tlock-store .fp-buy strong{font-variant-numeric:tabular-nums}\n#mdp-tlock-store .fp-fav{box-shadow:0 2px 14px #48301024}\n#mdp-tlock-store details{margin:9px 0}\n#mdp-tlock-store summary{min-height:42px}\n#mdp-tlock-store .fp-options button{scroll-margin:10px}\n@media (hover:hover){\n #mdp-tlock-store [data-variant]:hover,#mdp-tlock-store #fp-like:not([aria-pressed=true]):hover,#mdp-tlock-store .fp-stepper button:enabled:hover,#mdp-tlock-store [data-category][aria-pressed=false]:hover,#mdp-tlock-store [data-bundle][aria-pressed=false]:hover{background:#ffe5a7}\n #mdp-tlock-store .fp-related button:hover{color:#865813}\n #mdp-tlock-store .fp-buy button:hover{filter:brightness(1.055)}\n}\n@media(prefers-reduced-motion:no-preference){\n .mdphw dialog[open]{animation:mdpHwOpen .19s ease-out}\n .mdphw .fp-peek:not([hidden]){animation:mdpHwOpen .15s ease-out}\n @keyframes mdpHwOpen{from{opacity:.15;transform:translateY(7px)}to{opacity:1;transform:none}}\n}\n@media(max-width:1190px){\n #mdp-tlock-store .fp-top{flex-direction:column;align-items:flex-start}\n #mdp-tlock-store .fp-top nav{width:100%;display:grid;grid-template-columns:repeat(8,auto)}\n #mdp-tlock-store [data-category]{font-size:13px;padding:6px 8px}\n #mdp-tlock-store .fp-tools{margin-top:18px}\n}\n@media(max-width:900px){\n #mdp-tlock-store .fp-top nav{grid-template-columns:repeat(4,1fr);border-radius:25px}\n}\n@media(max-width:820px){\n #mdp-tlock-store .fp-pin{width:100%}\n #mdp-tlock-store #fp-order{display:block}\n #mdp-tlock-store .fp-summary{padding-bottom:10px}\n #mdp-tlock-store .fp-photo img{padding:14px}\n #mdp-tlock-store #fp-name{font-size:20px}\n #mdp-tlock-store .fp-buy{margin-top:12px}\n #mdp-tlock-store .fp-options{max-height:none;overflow:visible}\n #mdp-tlock-store [data-variant]{padding-right:10px}\n #mdp-tlock-store .fp-quote p{font-size:15px}\n #mdp-tlock-store .fp-hero-title{bottom:59%}\n}\n@media(max-width:720px){\n #mdp-tlock-store .fp-hero img{object-position:center 42%}\n #mdp-tlock-store .fp-hero-title{bottom:66.5%;font-size:9.75vw}\n #mdp-tlock-store .fp-hero-title small{font-size:11px}\n #mdp-tlock-store .fp-top nav{border-radius:24px;padding:4px;gap:2px;grid-template-columns:repeat(4,minmax(0,1fr))}\n #mdp-tlock-store [data-category]{padding:5px 1px;line-height:1.15;font-size:12px;min-height:43px;overflow-wrap:normal}\n #mdp-tlock-store .fp-name{font-size:14px;-webkit-line-clamp:4;min-height:5.12em}\n #mdp-tlock-store .fp-price,#mdp-tlock-store .fp-price.ask{font-size:16px}\n #mdp-tlock-store .fp-price small{font-size:12px}\n #mdp-tlock-store .fp-tone{font-size:12px}\n #mdp-tlock-store .fp-stock{font-size:10px;max-width:calc(100% - 51px)}\n #mdp-tlock-store .fp-stage img{height:69%;top:25%;left:7%;width:86%}\n #mdp-tlock-store .fp-bundles{gap:4px}\n #mdp-tlock-store [data-bundle]{font-size:12px;padding:5px 10px}\n #mdp-tlock-store .fp-related b{font-size:12px}\n #mdp-tlock-store .fp-count-row{gap:5px}\n #mdp-tlock-store .fp-stepper button{width:42px}\n #mdp-tlock-store #fp-order #fp-quantity{width:55px}\n #mdp-tlock-store #fp-order .fp-count-row label{font-size:13px}\n #mdp-tlock-store .fp-quote{padding:14px}\n #mdp-tlock-store .fp-hero .fp-btn{min-height:46px}\n #mdp-tlock-store .fp-buy strong{font-size:17px}\n}\n@media(max-width:399px){\n #mdp-tlock-store [data-category]{font-size:11px}\n #mdp-tlock-store .fp-stock{font-size:9px;padding-inline:6px}\n #mdp-tlock-store .fp-name{font-size:13px}\n #mdp-tlock-store .fp-buy button svg{display:none}\n}\n@media(max-width:355px){\n #mdp-tlock-store [data-category]{font-size:10px}\n #mdp-tlock-store .fp-cta{font-size:11px}\n #mdp-tlock-store .fp-price{font-size:15px}\n}\n\n@media(max-width:720px){\n #mdp-tlock-store .fp-stage img{width:93%;height:74%;left:3.5%;top:23%}\n #mdp-tlock-store .fp-top h2{line-height:1.04}\n #mdp-tlock-store #fp-search{padding-right:7px}\n}\n@media(max-width:820px){\n #mdp-tlock-store #fp-order{display:contents}\n #mdp-tlock-store #fp-order>*{margin-inline:14px}\n #mdp-tlock-store #fp-order>.fp-buy{margin-inline:0;padding-inline:14px}\n #mdp-tlock-store #fp-order>#fp-back{margin-block:4px 12px}\n #mdp-tlock-store .fp-versions select{width:100%;min-width:0}\n}\n#mdp-tlock-store .fp-versions[hidden]{display:none!important}\n#mdp-tlock-store .fp-buy strong{overflow-wrap:normal}\n#mdp-tlock-store .fp-buy{min-height:74px}\n#mdp-tlock-store .fp-alert{padding:10px 12px;border-radius:12px;font-size:13px;margin-top:12px}\n@media(max-width:820px){\n #mdp-tlock-store #fp-order>h3{margin-inline:14px}\n #mdp-tlock-store #fp-order .fp-buy strong{font-size:clamp(15px,4.35vw,19px)}\n #mdp-tlock-store #fp-order .fp-buy{overflow-wrap:anywhere}\n}\n\n/* Store controls — generated by tools/catalog_style.py */\n#mdp-tlock-store .fp-wrap{width:min(1216px,90%);scroll-margin-top:calc(var(--mdp-header-height,86px) + 10px)}\n#mdp-tlock-store :is(button,a,input,select,textarea,summary):focus-visible{outline:3px solid #aa6700;outline-offset:3px;box-shadow:0 0 0 4px #fff}\n#mdp-tlock-store svg{stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}\n#mdp-tlock-store .fp-hero .fp-btn{min-height:54px;padding:0 26px;gap:14px;border-radius:48px;font:600 15px/1.25 Arial,\"DejaVu Sans\",sans-serif;background:linear-gradient(115deg,#ffe6a1,#efbf65 78%,#f7d583);color:#110e09;text-shadow:none}\n#mdp-tlock-store .fp-hero .fp-btn svg{display:block;width:20px;height:20px}\n#mdp-tlock-store .fp-tools :is(input[type=search],select),#mdp-tlock-store .fp-tools .fp-saved{height:50px;border-radius:32px}\n#mdp-tlock-store .fp-tools select{font-size:14px}\n#mdp-tlock-store .fp-top nav a[aria-current=page],#mdp-tlock-store .fp-saved[aria-pressed=true]{background:#110e09;color:#ffda8b}\n#mdp-tlock-store #fp-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:36px 20px;--title-h:70px;--row:89px;--series:32px;--price:29px;--action:56px}\n#mdp-tlock-store #fp-grid .fp-tile{display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto var(--series) var(--title-h) calc(var(--row) - var(--title-h)) var(--price) var(--action);align-items:start;gap:0;align-content:start;min-width:0;width:100%;border-radius:22px;text-align:left}\n#mdp-tlock-store #fp-grid .fp-stage{width:100%;aspect-ratio:1/1.2;border-radius:22px;min-height:0}\n#mdp-tlock-store #fp-grid .fp-stage img{transition:transform .32s ease}\n#mdp-tlock-store #fp-grid .fp-fav{width:44px;height:44px;min-height:44px;top:4px;right:7px;display:grid;place-items:center;padding:0;border:0;border-radius:50%;background:#fffdf6ed;color:#67461a;box-shadow:0 2px 12px #291b0f12;transition:background .2s,color .2s}\n#mdp-tlock-store #fp-grid .fp-fav:after{inset:0}\n#mdp-tlock-store #fp-grid .fp-fav[aria-pressed=true]{background:#110e09;color:#ffda8b}\n#mdp-tlock-store #fp-grid .fp-fav[aria-pressed=true] svg{fill:currentColor}\n#mdp-tlock-store #fp-grid :is(.fp-fav,.fp-chat) svg{width:20px;height:20px;pointer-events:none}\n#mdp-tlock-store #fp-grid .fp-series{color:#875812;font:bold 10px/1.4 Arial,\"DejaVu Sans\",sans-serif;letter-spacing:.14em;text-transform:uppercase;align-self:end;margin:0;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#mdp-tlock-store #fp-grid :is(.fp-name,.fp-tone){min-height:0;min-width:0;margin:0;overflow:hidden;overflow-wrap:anywhere;white-space:normal;display:-webkit-box;-webkit-box-orient:vertical;max-height:100%}\n#mdp-tlock-store #fp-grid .fp-name{font:600 17px/1.25 Arial,\"DejaVu Sans\",sans-serif;letter-spacing:-.02em;padding-top:6px;-webkit-line-clamp:2}\n#mdp-tlock-store #fp-grid .fp-tone{font:400 13px/1.29 Arial,\"DejaVu Sans\",sans-serif;color:#62584a;-webkit-line-clamp:2}\n#mdp-tlock-store #fp-grid .fp-price{font:700 20px/var(--price) Arial,\"DejaVu Sans\",sans-serif;letter-spacing:-.025em;white-space:nowrap;margin:0}\n#mdp-tlock-store #fp-grid .fp-price.ask{font-size:17px}\n#mdp-tlock-store #fp-grid .fp-cta{margin:0;align-self:end;min-height:46px;width:calc(100% - 53px);border:1px solid #c8ae81;border-radius:60px;gap:12px;font:600 14px/1.25 Arial,\"DejaVu Sans\",sans-serif;transition:background .2s}\n#mdp-tlock-store #fp-grid .fp-cta svg{display:block;width:17px;height:17px}\n#mdp-tlock-store #fp-grid .fp-chat{width:46px;height:46px;border:1px solid #c8ae81;border-radius:50%;transition:background .2s}\n#mdp-tlock-store .fp-page{gap:12px}\n#mdp-tlock-store .fp-page button{min-height:46px;height:46px;width:46px;border-radius:50%;padding:0}\n#mdp-tlock-store .fp-page :disabled{opacity:.35;cursor:default}\n#mdp-tlock-store .fp-page select{width:120px;height:46px;border-radius:32px;font-size:15px}\n#mdp-tlock-store dialog{border-radius:28px;overscroll-behavior:contain}\n#mdp-tlock-store dialog::backdrop{background:#0b0804bf;backdrop-filter:blur(6px)}\n#mdp-tlock-store dialog .fp-x{height:44px;min-height:44px;width:44px;border-radius:50%;background:#120d08;color:white;display:grid;place-items:center;padding:0}\n#mdp-tlock-store dialog .fp-x svg{width:20px;height:20px}\n#mdp-tlock-store dialog .fp-inline .fp-quiet{min-height:44px;border-radius:40px}\n#mdp-tlock-store dialog [data-buy]{min-height:50px;border-radius:48px}\n#mdp-tlock-store #fp-grid .fp-tile:focus-visible .fp-cta{background:#ffedc5}\n@media (hover:hover){\n #mdp-tlock-store #fp-grid .fp-tile:hover .fp-cta,#mdp-tlock-store #fp-grid :is(.fp-fav:not([aria-pressed=true]),.fp-chat):hover{background:#ffe5a7}\n #mdp-tlock-store #fp-grid .fp-tile:hover .fp-stage img{transform:scale(1.035)}\n #mdp-tlock-store :is(.fp-btn,.fp-x):not(:disabled):hover{filter:brightness(1.1)}\n}\n@media(max-width:1110px){\n #mdp-tlock-store .fp-wrap{width:91%}\n #mdp-tlock-store #fp-grid{grid-template-columns:repeat(3,minmax(0,1fr))}\n}\n@media(max-width:820px){\n #mdp-tlock-store #fp-grid{grid-template-columns:repeat(2,minmax(0,1fr))}\n #mdp-tlock-store dialog{border-radius:22px}\n}\n@media(max-width:720px){\n #mdp-tlock-store .fp-wrap{width:90%;padding-top:22px}\n #mdp-tlock-store .fp-hero .fp-btn{min-height:48px;gap:10px;font-size:14px;padding:0 18px}\n #mdp-tlock-store .fp-tools :is(input[type=search],select),#mdp-tlock-store .fp-tools .fp-saved{height:46px}\n #mdp-tlock-store #fp-grid{gap:26px 13px;--series:27px;--title-h:74px;--row:91px;--price:24px;--action:51px}\n #mdp-tlock-store #fp-grid .fp-stage{aspect-ratio:1/1.52;border-radius:17px}\n #mdp-tlock-store #fp-grid .fp-fav{right:1px;top:1px;background:#fffdf6da}\n #mdp-tlock-store #fp-grid :is(.fp-fav,.fp-chat) svg{width:18px;height:18px}\n #mdp-tlock-store #fp-grid .fp-stock{max-width:calc(100% - 54px);left:8px;font-size:10px;letter-spacing:0}\n #mdp-tlock-store #fp-grid .fp-series{font-size:9px;letter-spacing:.08em}\n #mdp-tlock-store #fp-grid .fp-name{font-size:14px;letter-spacing:-.018em;line-height:1.25;-webkit-line-clamp:3}\n #mdp-tlock-store #fp-grid .fp-tone{font-size:12px;line-height:1.28;-webkit-line-clamp:2}\n #mdp-tlock-store #fp-grid .fp-price{font-size:clamp(15px,4.2vw,17px)}\n #mdp-tlock-store #fp-grid .fp-price.ask{font-size:15px}\n #mdp-tlock-store #fp-grid .fp-cta{width:calc(100% - 49px);min-height:44px;gap:4px;font-size:12px}\n #mdp-tlock-store #fp-grid .fp-chat{width:44px;height:44px}\n #mdp-tlock-store .fp-page{gap:8px}\n #mdp-tlock-store .fp-page button{min-height:44px;height:44px;width:44px}\n #mdp-tlock-store dialog .fp-inline .fp-quiet{font-size:12px;gap:4px}\n #mdp-tlock-store dialog [data-buy]{min-height:46px}\n}\n@media(max-width:420px){#mdp-tlock-store #fp-grid .fp-cta svg{display:none}}\n@media(max-width:355px){#mdp-tlock-store #fp-grid .fp-cta{font-size:11px}}\n@media(prefers-reduced-motion:reduce){\n #mdp-tlock-store *{transition:none!important;animation:none!important}\n #mdp-tlock-store #fp-grid .fp-tile:hover .fp-stage img{transform:none}\n}\n#mdp-tlock-store :is(button,a,summary){-webkit-tap-highlight-color:rgba(193,143,54,.16)}\n#mdp-tlock-store dialog .fp-info h2:is(#fp-modal-name,#fp-name){font:500 clamp(26px,2.25vw,35px)/1.16 var(--h);letter-spacing:-.032em;overflow-wrap:anywhere;margin:8px 0 10px}\n#mdp-tlock-store dialog .fp-inline .fp-quiet svg{width:17px;height:17px}\n@media(max-width:820px){\n #mdp-tlock-store dialog .fp-info h2:is(#fp-modal-name,#fp-name){font-size:clamp(22px,6.2vw,28px)}\n #mdp-tlock-store dialog .fp-inline .fp-quiet svg{width:15px;height:15px}\n}\n#mdp-tlock-store #fp-grid .fp-name{-webkit-line-clamp:3}\n#mdp-tlock-store #fp-grid .fp-tone{-webkit-line-clamp:1}\n@media(max-width:720px){#mdp-tlock-store #fp-grid .fp-name{-webkit-line-clamp:4;line-height:1.2}}\n\n/* Категория раздвижной фурнитуры и ограничения по совместимости */\n#mdp-tlock-store #fp-grid [data-fit] .fp-tone{font-weight:700;color:#79511a}\n@media(max-width:520px){\n #mdp-tlock-store .fp-wrap{width:calc(100% - 52px)}\n #mdp-tlock-store #fp-grid [data-fit] .fp-tone{font-size:clamp(10px,3vw,12px)}\n}\n@media(min-width:1191px){\n #mdp-tlock-store .fp-top nav{flex-wrap:nowrap}\n #mdp-tlock-store .fp-top [data-category]{padding-inline:clamp(9px,.86vw,16px);white-space:nowrap}\n}\n@media(max-width:900px){\n #mdp-tlock-store .fp-top nav{grid-template-columns:repeat(12,minmax(0,1fr));border-radius:24px}\n #mdp-tlock-store .fp-top [data-category]{grid-column:span 3;min-width:0;padding:4px 1px}\n #mdp-tlock-store .fp-top :is([data-category=knob],[data-category=pivot_wc]){grid-column:span 2}\n #mdp-tlock-store .fp-top [data-category=sliding_kits]{grid-column:span 5;text-wrap:balance}\n}\n\n#mdp-tlock-store .fp-request{color:#f8e6bf;background:radial-gradient(ellipse at 70% 10%,#494237 0%,#292721 55%,#191813 100%);gap:10px;padding:12px;line-height:1.35}\n#mdp-tlock-store .fp-request svg{width:36px;height:36px;color:#edce8f}\n#mdp-tlock-store .fp-request-code{color:#e6c690;font:600 11px/1.3 Arial,sans-serif;letter-spacing:1px;text-transform:uppercase}\n#mdp-tlock-store .fp-request-text{font:400 18px/1.3 Georgia,serif;color:#fff9ee}\n#mdp-tlock-store .fp-request-link{display:inline-flex;align-items:center;justify-content:center;min-height:44px;background:#ffe4ad;color:#281e11;border-radius:26px;font:600 14px/1.25 Arial,sans-serif;padding:9px 20px}\n#mdp-tlock-store .fp-cover .fp-request{padding:42px 3px 6px;gap:6px}\n#mdp-tlock-store .fp-cover .fp-request-link{min-height:34px;padding:6px 12px;font-size:12px}\n#mdp-tlock-store .fp-cover .fp-request svg{width:28px;height:28px}\n#mdp-tlock-store .fp-photo:has(.fp-request){cursor:pointer}\n#mdp-tlock-store .fp-request:hover .fp-request-link{background:#ffefcf}\n@media(max-width:520px){\n #mdp-tlock-store .fp-cover .fp-request{padding:38px 2px 6px;gap:4px}\n #mdp-tlock-store .fp-cover .fp-request svg{width:21px;height:21px}\n #mdp-tlock-store .fp-cover .fp-request-code{font-size:10px}\n #mdp-tlock-store .fp-cover .fp-request-link{font-size:11px;min-height:29px;padding:6px 10px}\n #mdp-tlock-store .fp-request-text{font-size:16px}\n}\n\n#mdp-tlock-store .fp-confirm{width:min(94vw,480px);padding:16px 20px 24px;overflow:auto;line-height:1.5}\n#mdp-tlock-store .fp-confirm h3{margin:8px 0;font:500 24px/1.2 var(--h)}\n#mdp-tlock-store .fp-confirm button{min-height:44px;width:100%;font-size:14px;line-height:1.4;overflow-wrap:anywhere}\n#mdp-tlock-store .fp-confirm [data-accept]{display:block;padding:14px;text-align:left;background:#fff;border:1px solid #c8ae81;border-radius:14px;margin-top:12px}\n#mdp-tlock-store .fp-confirm [data-accept]:hover{background:#ffedc5}\n#mdp-tlock-store .fp-confirm [data-accept] b,#mdp-tlock-store .fp-confirm [data-accept] small{display:block;color:#644813;font-size:13px;margin:4px 0}\n#mdp-tlock-store [data-variant=\"\"] .fp-choice{display:grid;place-items:center;color:#584323;background:#f0e2c6}\n#mdp-tlock-store #fp-grid .fp-tile{grid-template-rows:auto var(--series) minmax(min-content,1fr) auto var(--price) var(--action)}\n#mdp-tlock-store #fp-grid :is(.fp-name,.fp-tone){display:block;max-height:none;overflow:visible;text-overflow:clip;-webkit-line-clamp:unset;min-height:var(--title-h)}\n#mdp-tlock-store #fp-grid .fp-tone{min-height:calc(var(--row) - var(--title-h))}\n#mdp-tlock-store .fp-finish-heading{margin:0 0 8px;font-size:14px;font-weight:600;line-height:1.35}\n#mdp-tlock-store .fp-options [data-variant]{max-width:100%;padding-block:7px;min-height:54px;text-align:left;border-radius:20px}\n#mdp-tlock-store .fp-options .fp-finish-text{min-width:0;line-height:1.3;overflow-wrap:anywhere}\n#mdp-tlock-store .fp-options .fp-finish-text small{display:block;color:#714812;font-weight:600;font-size:12px;line-height:1.35;margin-top:3px}\n#mdp-tlock-store .fp-options [aria-pressed=true] .fp-finish-text{font-weight:700}\n#mdp-tlock-store .fp-empty [data-lookup]{min-height:46px;line-height:1.4;padding:8px 10px;margin-top:10px;border:1px solid #c9ab74;border-radius:24px}\n",".fp-hero");
   start(meta,products);
   target.dataset.ready='1';$('.fp-wrap').removeAttribute('inert');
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

  function photoRequest(box,p){
    if(box.classList.contains('fp-thumb')){
      box.hidden=true;
      const thumbs=box.closest('.fp-thumbs');
      if(thumbs&&thumbs.querySelectorAll('.fp-thumb:not([hidden])').length<2)thumbs.hidden=true;
      return;
    }
    const main=box.id==='fp-main',card=box.classList.contains('fp-cover');
    if(main){
      $('.fp-photo i').hidden=true;
      $('.fp-photo').setAttribute('aria-label','Запросить фото · Арт. '+p.id);
    }
    if(main||card){
      box.innerHTML='<span class="fp-missing fp-request">'+
        '<svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><path d="M4 10h5l3-4h8l3 4h5a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V12a2 2 0 0 1 2-2Z"/><circle cx="16" cy="18" r="6"/><path d="M24 14h2"/></svg>'+
        '<span class="fp-request-code">Арт. '+esc(p.id)+'</span>'+
        (main?'<span class="fp-request-text">'+(!p.gallery.length?'Фото этой модели запросим по артикулу':'Фото уточним у менеджера')+'</span>':'')+
        '<span class="fp-request-link">Запросить фото</span></span>';
    }else box.innerHTML='<span class="fp-missing">'+icon('chat')+'Фото по запросу</span>';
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
      else if(box.isConnected)photoRequest(box,p);
    };
    img.onerror=next;next();
  }
  const shortName=p=>meta.cardNames[p.id]||p.name.replace(/\s*\(белая коробка\)\s*$/i,'').replace(/(?:The )?(?:Ajax \(Аякс\)|Armadillo \(Армадилло\)|Punto \(Пунто\)|Fuaro \(Фуаро\))\s*/ig,'').replace(/\s+/g,' ').trim();
  // Сохраняем полное название в поиске, подсказке и в окне исполнения.
  function cardLabel(p){
    let name=shortName(p);
    if(!p.color||p.unclearColour||meta.cardNames[p.id])return name;
    const canon=s=>norm(s).replace(/мат(?:овый|овая|овое)?\.?\s*/g,'мат').replace(/сатин(?:ированный|ированное)?\.?\s*/g,'сатин').replace(/\s/g,'');
    const words=name.split(' ');
    for(let i=1;i<=4&&i<words.length;i++){
      if(canon(words.slice(-i).join(' '))===canon(p.color)){
        name=words.slice(0,-i).join(' ');break;
      }
    }
    return name.replace(/^((?:Ручка раздельная|Ручка поворотная) \S+) \(([^()]+)\)/i,(all,front,alias)=>
      p.model&&norm(front).includes(norm(p.model))&&norm(alias).startsWith(norm(p.model)+' ')?front:all);
  }
  const types=Object.values(meta.subcategories).flat();
  const typeNames=Object.fromEntries(types.map(x=>[x.key,x.label]));
  const keyOf=f=>f.dataset.filter;
  // Артикул остаётся единственным даже при входе через несколько разделов.
  const subtypes=p=>selected==='sliding_kits'&&p.slidingType?[p.slidingType]:p.subs;
  const tone=p=>p.fit?[p.fit,colourLabel(p)].filter(Boolean).join(' · '):colourLabel(p)||(p.categories[0]==='sliding_kits'?p.series:category(p));
  function resetSelectors(){
    const scope=meta.order[selected].map(id=>byID.get(id));
    for(const f of filters){
      const k=keyOf(f);
      const opts=[...new Set(scope.flatMap(p=>k==='type'?subtypes(p):k==='color'?colourLabel(p):p[k]).filter(Boolean))];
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
  // Ищем обозначение модели и с разделителями, и слитно. Артикул с пометкой — точный.
  const compactCode=s=>norm(s).replace(/[.\-‐‑–—_/]/g,'');
  for(const p of products){
    p.modelWords=compactCode([p.name,p.model,p.series].join(' '));
    p.search=norm([p.name,p.brand,p.id,p.model,p.series,colourLabel(p),...p.categories.map(k=>titles[k]),...p.subs.map(k=>typeNames[k]),
      typeNames[p.slidingType]||'',p.categories.includes('sliding_kits')?'купе':'',shortName(p),p.fit||p.description,...p.specs.flat()].join(' '));
  }
  function card(p){
    return '<article data-key="'+p.id+'"'+(p.fit?' data-fit':'')+'><button class="fp-tile" type="button" aria-label="Подробнее · '+esc(p.name)+' · '+p.id+'">'+
      '<span class="fp-stage"><span class="fp-cover"></span><span class="fp-stock">'+esc(p.brand)+'</span></span>'+
      '<span class="fp-series">Арт. '+p.id+'</span><span class="fp-name" title="'+esc(p.name)+'">'+esc(cardLabel(p))+'</span>'+
      '<span class="fp-tone">'+esc(tone(p))+'</span>'+
      '<span class="fp-price'+(p.cents?'':' ask')+'">'+money(p.cents)+(p.cents?'<small> / шт.</small>':'')+'</span>'+
      '<span class="fp-cta">Подробнее '+icon('next')+'</span></button>'+
      '<button class="fp-fav" type="button" aria-label="Избранное · '+esc(p.name)+'" aria-pressed="'+fav.has(p.id)+'">'+icon('heart')+'</button>'+
      '<button class="fp-chat" type="button" title="Написать" aria-label="Написать · '+(p.gallery.length?'':'Запросить фото · ')+esc(p.name)+' · Арт. '+p.id+'">'+icon('chat')+'</button></article>';
  }
  function render(){
    const query=norm(search.value);
    const code=query.match(/^(?:(?:арт(?:икул)?|sku)\s*[.:]?\s*(?:№|#)?\s*|[№#]\s*)(\d+)$/);
    const exact=code?code[1]:(byID.has(query)?query:'');
    const words=query.replace(/(^|\s)(?:(?:арт(?:икул)?|sku)\s*[.:]?\s*(?:№|#)?\s*|[№#]\s*)(?=\d)/g,'$1').split(' ').filter(Boolean)
      .map(word=>({word,model:/[a-zа-я]/.test(word)&&/\d/.test(word)?compactCode(word):''}));
    const active=filters.filter(f=>f.value);
    const items=meta.order[selected].map(id=>byID.get(id)).filter(p=>
      (!onlySaved||fav.has(p.id))&&(!bundle||bundle===p.bundle)&&
      active.every(f=>keyOf(f)==='type'?subtypes(p).includes(f.value):f.value===(keyOf(f)==='color'?colourLabel(p):p[keyOf(f)]))&&
      (exact?p.id===exact:words.every(({word,model})=>p.search.includes(word)||(model&&p.modelWords.includes(model)))));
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
    if(!rows.length&&exact&&byID.has(exact)){
      const message=grid.querySelector('.fp-empty');
      message.firstChild.textContent='Артикул '+exact+' есть в каталоге, но не подходит под выбранные фильтры.';
      const action=message.querySelector('[data-clear]');
      action.textContent='Показать арт. '+exact+' без фильтров';
      action.dataset.lookup=exact;
    }
    all('.fp-cover').forEach((el,i)=>picture(el,rows[i],0,i>3));
    $('.fp-tail').hidden=pages<2;
    pager.replaceChildren();
    for(let i=1;i<=pages;i++)pager.add(new Option(i+' из '+pages,i));
    pager.value=String(page);
    $('#fp-prev').disabled=page===1;$('#fp-next').disabled=page>=pages;
  }
  function reset(text=''){
    search.value=text;sort.value='';onlySaved=false;selected='all';
    resetSelectors();page=1;render();
  }
  $('.fp-reset').onclick=()=>reset();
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
    const clear=e.target.closest('[data-clear]');
    if(clear)return reset(clear.dataset.lookup||'');
    const p=byID.get(e.target.closest('article')?.dataset.key);
    if(!p)return;
    if(e.target.closest('.fp-fav'))toggleFav(p);
    else if(e.target.closest('.fp-chat,.fp-request'))talk(p,false,!!e.target.closest('article').querySelector('.fp-request'));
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
    if(!current.gallery.length||$('#fp-main .fp-missing'))return talk(current,true,true);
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
  // Меняем только отделку. Даже одно расхождение в спецификации требует явного выбора.
  const ignoredFields=new Set(['Цвет','Цвет лицевой планки','Покрытие','Вес','Габариты инд уп-ки (ШхГхВ)',
    'Кол-во в промежуточной упаковке','Тип упаковки','Интеллектуальная собственность']);
  function differences(p,v){
    const from=Object.fromEntries(p.specs),to=Object.fromEntries(v.specs);
    return [...new Set([...Object.keys(from),...Object.keys(to)])]
      .filter(k=>!ignoredFields.has(k)&&from[k]!==to[k])
      .map(k=>k+' · '+(from[k]||'нет данных')+' → '+(to[k]||'нет данных'));
  }
  function finishOptions(p){
    const finishes=new Map();
    for(const id of p.variants){
      const v=byID.get(id);
      if(!v||!v.variants.includes(p.id))continue;
      const label=colourLabel(v);
      if(!finishes.has(label))finishes.set(label,[]);
      finishes.get(label).push(v);
    }
    return [...finishes].map(([label,rows])=>{
      const matches=rows.filter(v=>!v.unclearColour&&!p.unclearColour&&!differences(p,v).length);
      const direct=rows.includes(p)?p:(matches.length===1?matches[0]:null);
      return {label,rows,direct};
    });
  }
  let choices=[];
  function variants(p){
    const area=$('.fp-options');
    $('#fp-options').hidden=p.variants.length<2;
    choices=finishOptions(p);
    area.hidden=choices.length<2;
    let heading=$('.fp-finish-heading');
    if(!heading){
      heading=document.createElement('p');
      heading.className='fp-finish-heading';
      heading.textContent='Выберите отделку';
      area.before(heading);
    }
    heading.hidden=area.hidden;
    area.innerHTML=choices.map(({label,rows,direct},n)=>
      '<button type="button" data-choice="'+n+'" data-variant="'+(direct?.id||'')+'" aria-pressed="'+(direct===p)+'" '+
      (direct?'title="'+esc(direct.name)+'"':'aria-haspopup="dialog" title="Откройте список исполнений"')+
      '><span class="fp-choice" aria-hidden="true">'+(direct?'':'…')+'</span><span class="fp-finish-text">'+esc(label||'Арт. '+rows[0].id)+
      '<small>'+(direct?money(direct.cents)+(direct.cents?' / шт.':''):'Выбрать исполнение')+'</small></span></button>').join('');
    all('.fp-choice').forEach((el,i)=>{if(choices[i].direct)picture(el,choices[i].direct,0,i>5);});
    const same=choices.find(c=>c.direct===p)?.rows||[p];
    version.replaceChildren();
    $('.fp-versions').hidden=same.length<2;
    for(const v of same)version.add(new Option(v.id+' · '+v.name,v.id));
    version.value=p.id;
  }
  function choose(id){
    if(id===current.id)return;
    const p=byID.get(id);
    if(p&&current.variants.includes(id)&&p.variants.includes(current.id))openProduct(p,true);
  }
  version.onchange=()=>choose(version.value);
  function confirmFinish(p,option){
    const pick=document.createElement('dialog');
    pick.className='fp-confirm';
    pick.setAttribute('aria-labelledby','fp-confirm-title');
    pick.innerHTML='<button class="fp-quiet" type="button" autofocus>Вернуться без изменений</button>'+
      '<h3 id="fp-confirm-title">Выберите исполнение</h3>'+
      '<p>Для этой отделки нужно сверить параметры. Сейчас выбран артикул '+esc(p.id)+'.</p>';
    pick.querySelector('button').onclick=()=>pick.close();
    for(const v of option.rows){
      const diffs=differences(p,v),button=document.createElement('button');
      button.type='button';button.dataset.accept=v.id;
      button.innerHTML='<b>Арт. '+esc(v.id)+' · '+money(v.cents)+'</b>'+esc(v.name)+
        '<small>'+esc(diffs.join(' • ')||(v.finishReview?'Отделку уточнить у менеджера':'Сверьте артикул и комплектацию'))+'</small>';
      button.onclick=()=>{
        pick.close();
        if(current!==p||!modal.open)return;
        choose(v.id);
        $('[data-variant="'+v.id+'"]')?.focus({preventScroll:true});
      };
      pick.appendChild(button);
    }
    pick.addEventListener('close',()=>pick.remove(),{once:true});
    modal.parentElement.appendChild(pick);
    show(pick);
  }
  $('.fp-options').onclick=e=>{
    const button=e.target.closest('button[data-choice]');
    if(!button)return;
    const option=choices[Number(button.dataset.choice)];
    if(!option?.direct){if(option)confirmFinish(current,option);return;}
    choose(option.direct.id);
    $('[data-variant="'+option.direct.id+'"]')?.focus({preventScroll:true});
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
    const specs=Object.fromEntries(p.specs);
    const execution=[specs['Вид'],specs['Сторона'],specs['Межосевое расстояние']].filter(Boolean);
    $('#fp-selection').textContent=[...new Set([colourLabel(p),p.fit,...execution].filter(Boolean))].join(' · ')||category(p);
    $('#fp-code').textContent=p.id;
    $('#fp-like').setAttribute('aria-pressed',String(fav.has(p.id)));
    $('.fp-photo').setAttribute('aria-label',p.gallery.length?'Увеличить фото':'Запросить фото · Арт. '+p.id);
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
    const total=ok?money(price===null?null:price*n):'—';
    $('.fp-quote .fp-muted').textContent=price===null?'Товар попадёт в расчёт по запросу. До согласования цены он не входит в сумму.':'Цена за штуку включена в расчёт. Наличие и срок получения подтвердит менеджер.';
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
  const itemName=p=>[p.name,p.fit,p.finishReview?'Отделку уточнить по артикулу':''].filter(Boolean).join(' · ');
  function summary(p,q){
    return [itemName(p),'Арт. '+p.id+(p.color?' · '+colourLabel(p):''),q.n+' шт. · '+(p.cents?'ориентировочно '+q.total:'цена по запросу'),link(p)].join('\n');
  }
  function talk(p,withQty=false,requestPhoto=false){
    const q=withQty?calculate():null;
    const missing=requestPhoto||!p.gallery.length||(p===current&&modal.open&&$('#fp-main .fp-missing'));
    const ask=(missing?'Пришлите, пожалуйста, фото артикула '+p.id+' и уточните наличие.':'Подскажите, пожалуйста, цену и наличие.')+
      (p.finishReview?' Подтвердите, пожалуйста, точную отделку этой модели.':'');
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
      if(!modal.open)return;
      const q=calculate(),p=current;if(!q)return;
      const options={'Артикул':p.id,'Производитель':p.brand,'Раздел':category(p)};
      if(p.review)options['Уточнить перед заказом']=p.review;
      if(p.color)options['Цвет']=colourLabel(p);
      for(const [name,value] of p.specs){
        if(p.categories[0]==='sliding_kits'&&['Совместимость','Длина','Стопоры'].includes(name))options[name]=value;
        if(/^(?:Размер|Сторона|Серия|Модель|Межосевое расстояние|Материал|Тип установки|Тип механизма|Комплектация)$/.test(name)&&value)options[name]=value;
      }
      if(!p.gallery.length)options['Фото']='Запросить у менеджера по артикулу '+p.id;
      const id='furn:'+p.id,pricePending=p.cents===null;
      const row={id,sku:p.id,title:p.name,category:'Фурнитура',quantity:q.n,quantityStep:1,unit:'шт.',price:pricePending?0:p.cents/100,pricePending,image:href(p),options,productUrl:link(p)};
      try{
        const saved=(api.getItems?.()||[]).filter(x=>!x.projectId&&(x.mdpSourceId||x.id)===id);
        const same=x=>x.pricePending===pricePending&&(pricePending||Math.round(x.price*100)===p.cents);
        if(saved.filter(same).reduce((n,x)=>n+Number(x.quantity),q.n)>100000000){toast('Уменьшите количество с учётом уже добавленного товара.');return;}
        if(saved.length&&!saved.some(same)){
          if(pricePending){toast('Для артикула уже указана цена. Измените количество в корзине.');return;}
          if(!window.confirm('Арт. '+p.id+' уже в корзине с другой ценой или по запросу. Сохранить прежнюю строку и добавить ещё '+q.n+' шт. за '+q.total+' отдельной строкой?'))return;
        }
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

;/* Короткие ссылки на подборки и на текущую страницу выдачи. */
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

});
