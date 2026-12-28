'use strict';
MDP2.register("laminat",async(api,target)=>{
const [data]=await api.rows([["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/catalogs/laminat/products.json","3ttgDR9zmfoq1AB3ZuoElzy71e9R+sixyRjckNg6Cuk="]]);

// Только проверенные копии главных фото EGGER. Оригиналы остаются резервом.
const decorKeys=Object.freeze({"lam-fa2fa962f4f5":0,"lam-783b7e9a4ea8":6,"lam-719106526e1c":25,"lam-c179af7c4206":26,"lam-f8a4823e2c17":27,"lam-66642158bc2a":28,"lam-129217d888c6":29,"lam-43bcbe5a6492":31,"lam-20544460f40f":32,"lam-f0999be2c7fd":33,"lam-d599a2876bff":34,"lam-774a6860f4dd":35,"lam-4c29145d8863":36,"lam-65cc696dcbe0":38,"lam-9c8ce504175d":50,"lam-211ef4eefcef":51,"lam-3e55c57b7493":52,"lam-acfd32229096":53,"lam-565830a6e195":54,"lam-9a23d9c12e59":55,"lam-0fdcaae24c76":57,"lam-ce605667f270":58,"lam-fc5d473ec833":59,"lam-f35b2a247086":75,"lam-dddfe1eef399":82,"lam-6fc9553799a5":83,"lam-d77b1fb67b0b":85,"lam-9ddfe3f69876":91,"lam-1d1cc239792a":92,"lam-bceeeb4bf242":93,"lam-dc287173bc75":94,"lam-89f94a15e245":95,"lam-6dd629d175b9":97,"lam-95425bc9d318":98,"lam-3f6e4de9f558":99,"lam-573c42ad9c17":100,"lam-57a870ab376b":102,"lam-878fc5aea14e":109,"lam-6496b551d72f":116,"lam-da6e8d6deab5":118,"lam-cb29ee9b138f":123,"lam-44235b3a3653":125,"lam-ad508fab7445":126,"lam-3d30d5307d3b":127,"lam-7717d4932606":132,"lam-51ec76335d32":133,"lam-888c8b2396f9":134});
const pool34='2c6e75b7812f67bd5428748c847124ae635a1dee/releases/mdp53/shop34/decor/';
const decorCDN='https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@'+pool34;
const decorRaw='https://raw.githubusercontent.com/sanek2012606-arch/tlock-catalog/'+pool34;
const alternates34=new Map();
for(const p of data.products){
 if(!Object.hasOwn(decorKeys,p.key))continue;
 const rel=decorKeys[p.key]+'.webp';
 const cdn=decorCDN+rel,raw=decorRaw+rel;
 alternates34.set(cdn,raw);
 alternates34.set(raw,p.preview);
 p.preview=cdn;
}
window.addEventListener('error',event=>{
 const img=event.target;
 if(!(img instanceof HTMLImageElement))return;
 const alt=alternates34.get(img.currentSrc||img.src);
 if(alt){event.stopImmediatePropagation();img.src=alt}
},true);
;/* EGGER. Пачки обеих сторон и подложка передаются в MDPCart отдельными позициями. */
(() => {
  'use strict';
  const money = n => Number.isFinite(n) ? n.toLocaleString('ru-RU', {
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2
  }) + ' ₽' : 'По запросу';
  const decimal = n => n.toLocaleString('ru-RU', {useGrouping:false,maximumFractionDigits:8});
  const m2 = n => decimal(n) + ' м²';
  const collection = p => p.collections?.length ? p.collections.join(' / ') : p.collection;
  const name = p => p.name.replace(/\s*\(выведен$/i,'');
  const fail = (field,error) => ({ok:false,field,error,total:null,lines:[],summary:'',warning:''});

  // Считаем площади целыми долями м². Так точное попадание в пачку не добавляет ещё одну.
  function units(value,digits) {
    const raw=String(value ?? '').trim().replace(',','.');
    if (!/^(?:\d+\.?\d*|\.\d+)$/.test(raw)) return NaN;
    const [whole,part='']=raw.split('.');
    if (/[1-9]/.test(part.slice(digits))) return NaN;
    const n=Number(whole + part.slice(0,digits).padEnd(digits,'0'));
    return Number.isSafeInteger(n) ? n : NaN;
  }
  const paired = p => /[A-Z0-9]+F4C[LR]$/.test(p?.id || '');
  function partner(p,products) {
    if (!paired(p) || !Array.isArray(products)) return null;
    const id=p.id.slice(0,-1)+(p.id.endsWith('L')?'R':'L');
    if(products.filter(q=>q.id===p.id).length!==1)return null;
    const matches=products.filter(q=>q.id===id);
    const q=matches[0];
    return matches.length===1 && q.key!==p.key && ['class','thickness','collection','size','pack','pieces','bevel','name'].every(k=>p[k]===q[k]) ? q : null;
  }

  function calculate(p,input={},products=[],underlays=[]) {
    if (!p?.key || !p.id || !p.name) return fail('product','Выберите ламинат.');
    const other=partner(p,products);
    if (paired(p) && !other) return fail('product','Уточните наличие второй стороны для укладки ёлочкой.');
    const room=units(input.area,6), percent=units(input.reserve ?? (other ? 0.07 : 0.05),2);
    if (!(room>0 && room<=10000*1e6)) return fail('area','Укажите площадь больше нуля и не более 10 000 м².');
    if (![0,5,7,10].includes(percent)) return fail('reserve','Выберите запас на подрезку.');
    const area=room/1e6, reserve=percent/100;
    const batch=other ? [p,other].sort((a,b)=>a.id.endsWith('L')?-1:1) : [p];
    const parts=batch.map(item=>({item,rate:units(item.price,2),size:units(item.pack,4)}));
    if (parts.some(x=>!(x.rate>0 && x.size>0))) return fail('product','Уточните цену и площадь упаковки.');
    const packageUnits=parts.reduce((s,x)=>s+x.size,0);
    const targetUnits=room*(100+percent);
    const packs=Math.ceil(targetUnits/(packageUnits*10000));
    const packCount=packs*parts.length, packArea=packageUnits/1e4;
    const target=targetUnits/1e8, coverage=packs*packageUnits/1e4;
    const leftover=(packs*packageUnits*100-room)/1e6;
    const lines=[], summary=[
      ['Ламинат EGGER',name(p),collection(p)].filter(Boolean).join(' · '),
      'Площадь помещения '+m2(area)+', запас '+percent+'%, требуется '+m2(target)+'.'
    ];
    let cents=0;
    for (const {item,rate,size} of parts) {
      // Не округляем цену пачки до умножения. Корзина округляет итог каждой строки до копейки.
      const exact=rate*size*packs;
      if (!Number.isSafeInteger(exact)) return fail('product','Проверьте цену и размеры пачки.');
      const subtotal=Math.floor((exact+5000)/10000);
      cents+=subtotal;
      const options={
        'Площадь помещения':m2(area),'Площадь с запасом':m2(target),'Запас на подрезку':percent+'%',
        'Артикул':item.id, 'Коллекция':collection(item),
        'Класс':item.class+' класс','Толщина':item.thickness+' мм',
        'Площадь одной пачки':m2(item.pack),'Цена за м²':money(item.price)
      };
      if (other) {
        options['Укладка ёлочкой']=batch.map(x=>x.id).join(' + ');
        options['Сторона']=item.id.slice(-2);
      }
      if (item.id==='EPL188') {
        options['Наличие']='Уточнить у менеджера';
        summary.push('Уточните наличие '+item.id+' у менеджера.');
      }
      lines.push({id:'egger:'+item.key,sku:item.id,title:'EGGER '+item.id+' — '+name(item),
        category:'Ламинат EGGER',image:item.preview || item.gallery?.[0] || '',price:rate*size/1e6,
        quantity:packs,quantityStep:1,unit:'пач.',pricePerM2:item.price,packArea:item.pack,options});
      summary.push(item.id+' · '+item.class+' класс, '+item.thickness+' мм · '+packs+' пач. по '+m2(item.pack)+' · '+money(subtotal/100));
    }
    const laminateTotal=cents/100;
    summary.push('Покрытие '+m2(coverage)+', остаток '+m2(leftover)+'.');
    let underlay=null;
    if (input.underlay!=null && input.underlay!=='') {
      const u=underlays.find(x=>x.id===input.underlay);
      const size=units(u?.packArea,4), rate=units(u?.price,2);
      if (!u || !(size>0 && rate>0)) return fail('underlay','Проверьте выбранную подложку.');
      // Подложка рассчитывается по чистой площади помещения, без запаса ламината.
      const qty=Math.ceil(room/(size*100)), subtotal=rate*qty;
      if (!Number.isSafeInteger(subtotal)) return fail('underlay','Уточните цену подложки.');
      const unit=u.unit==='рулон'?'рул.':u.unit==='пачка'?'пач.':'упак.';
      underlay={...u,packs:qty,coverage:qty*size/1e4,leftover:(qty*size*100-room)/1e6,total:subtotal/100};
      cents+=subtotal;
      lines.push({id:'egger-underlay:'+u.id,sku:u.id,title:'Подложка EGGER — '+u.name,category:'Подложка',
        price:u.price,quantity:qty,quantityStep:1,unit,packArea:u.packArea,
        options:{'Тип':u.type,'Площадь помещения':m2(area),'Площадь одной упаковки':m2(u.packArea),'Расчёт':u.packLabel}});
      summary.push('Ламинат '+money(laminateTotal)+'.','Подложка '+u.name+' · '+qty+' '+unit+' по '+m2(u.packArea)+' · '+money(underlay.total));
    }
    const total=cents/100;
    const warning=other?'Для укладки ёлочкой нужны обе стороны CL и CR в одинаковом количестве.':'';
    summary.push('Итого '+money(total));
    return {ok:true,field:'',error:'',warning,area,reserve,target,packs,packCount,packArea,coverage,leftover,
      partner:other,laminateTotal,underlay,total,summary:summary.join('\n'),lines};
  }
  window.MDPLaminateCalc=Object.freeze({partner,calculate,money});
})();
;

const slug="laminat",lam=slug==="laminat";
 function start(html,{products,underlays},calc) {
  if(!calc || products?.length!==140 || (lam && underlays?.length!==10)) throw Error('Неполные данные каталога');
  const existingUp=document.getElementById('utdoors-left-up');
api.mount(target,"<div id=\"mdp-egger-store\">\n<div id=\"floor-laminat\" class=\"mdpf\">\n<svg style=\"position:absolute;width:0;height:0\" aria-hidden=\"true\"><symbol viewBox=\"0 0 24 24\" id=\"fpi-chat\"><path d=\"M19 3a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-6 4V5a2 2 0 0 1 2-2ZM8 9h8m-8 4h5\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-phone\"><path d=\"M7.5 3h-3A1.5 1.5 0 0 0 3 4.7 18 18 0 0 0 19.3 21a1.5 1.5 0 0 0 1.7-1.5v-3L16 14l-2.1 2.1A15 15 0 0 1 8 10.2L10 8 7.5 3Z\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-down\"><path d=\"M12 4v16m7-7-7 7-7-7\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-go\"><path d=\"M5 19 19 5M5 5h14v14\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-close\"><path d=\"M5 5l14 14M19 5 5 19\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-copy\"><path d=\"M9 9h12v12H9zM5 15H3V3h12v2\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-bag\"><path d=\"M4 8h16l1 13H3L4 8Zm4 2V6a4 4 0 0 1 8 0v4\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-link\"><path d=\"M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2m3 6a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-heart\"><path d=\"M12 21 3.8 13A6 6 0 1 1 12 4.8 6 6 0 1 1 20.2 13Z\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-plus\"><path d=\"M12 4v16M4 12h16\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-trash\"><path d=\"M3 6h18M6 6l1 15h10l1-15M9 6V3h6v3m-5 5v5m4-5v5\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-zoom\"><path d=\"M4 10V4h6m4 0h6v6m-16 4v6h6m4 0h6v-6\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-next\"><path d=\"M4 12h16m-7-7 7 7-7 7\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-search\"><path d=\"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6\"/></symbol></svg>\n<a class=\"fp-hero\"></a>\n<section id=\"mdp-egger-catalog\" class=\"fp-wrap\" aria-labelledby=\"fp-title\">\n <div class=\"fp-top\">\n  <div><p class=\"fp-k\">Напольные покрытия</p><h1 id=\"fp-title\">Ламинат EGGER</h1></div>\n  <nav aria-label=\"Напольные покрытия\"><a href=\"https://magazin-dveri-i-pola.ru/laminat\" aria-current=\"page\">Ламинат</a><a href=\"https://magazin-dveri-i-pola.ru/linoleum\">Линолеум</a></nav>\n </div>\n <div class=\"fp-tools\">\n  <label class=\"fp-search\"><svg aria-hidden=\"true\"><use href=\"#fpi-search\"/></svg><input type=\"search\" id=\"fp-search\" aria-label=\"Поиск по ламинату\" placeholder=\"Декор или артикул\" autocomplete=\"off\"></label>\n  <select aria-label=\"Все классы\" data-filter=\"class\"><option value=\"\">Все классы</option></select>\n  <select aria-label=\"Толщина\" data-filter=\"thickness\"><option value=\"\">Толщина</option></select>\n  <select aria-label=\"Коллекция\" data-filter=\"collection\"><option value=\"\">Коллекция</option></select>\n  <select aria-label=\"Фаска\" data-filter=\"bevel\"><option value=\"\">Фаска</option></select>\n  <button class=\"fp-saved\" type=\"button\" aria-label=\"Избранное\" aria-pressed=\"false\" title=\"Избранное\"><svg aria-hidden=\"true\"><use href=\"#fpi-heart\"/></svg><span>0</span></button>\n </div>\n <div class=\"fp-meta\">\n  <span id=\"fp-count\" role=\"status\"></span>\n  <button class=\"fp-quiet fp-reset\" hidden>Сбросить <svg aria-hidden=\"true\"><use href=\"#fpi-close\"/></svg></button>\n  <select id=\"fp-sort\" aria-label=\"Сортировка\"><option value=\"\">Рекомендуем</option><option value=\"price-asc\">Сначала дешевле</option><option value=\"price-desc\">Сначала дороже</option><option value=\"name\">По названию</option></select>\n </div>\n <p class=\"fp-applied\" hidden></p>\n <div id=\"fp-grid\"></div>\n <div class=\"fp-tail\" hidden>\n  <div class=\"fp-page\">\n   <button id=\"fp-prev\" class=\"fp-btn fp-dark\" aria-label=\"Предыдущая страница\"><svg aria-hidden=\"true\"><use href=\"#fpi-next\"/></svg></button>\n   <select id=\"fp-page\" aria-label=\"Страница каталога\"></select>\n   <button id=\"fp-next\" class=\"fp-btn fp-dark\" aria-label=\"Следующая страница\"><svg aria-hidden=\"true\"><use href=\"#fpi-next\"/></svg></button>\n  </div>\n  <a class=\"fp-quiet\" href=\"#mdp-egger-catalog\">К фильтрам <svg aria-hidden=\"true\"><use href=\"#fpi-down\"/></svg></a>\n </div>\n</section>\n<dialog id=\"fp-modal\" aria-labelledby=\"fp-name\">\n <button class=\"fp-x\" data-exit autofocus aria-label=\"Закрыть карточку\"><svg aria-hidden=\"true\"><use href=\"#fpi-close\"/></svg></button>\n <div class=\"fp-pin\"><button class=\"fp-peek\" hidden aria-label=\"Увеличить фото\"><span class=\"fp-mini\"></span><span class=\"fp-peek-name\"><b></b><small></small></span><svg aria-hidden=\"true\"><use href=\"#fpi-zoom\"/></svg></button></div>\n <div class=\"fp-sheet\">\n  <div class=\"fp-summary\">\n   <button class=\"fp-photo\" aria-label=\"Увеличить фото\"><span id=\"fp-main\"></span><i><span class=\"fx-word\">Увеличить</span><svg aria-hidden=\"true\"><use href=\"#fpi-zoom\"/></svg></i></button>\n   <div class=\"fp-thumbs\" hidden></div>\n   <div class=\"fp-info\">\n    <p class=\"fp-k\" id=\"fp-category\"></p><h2 id=\"fp-name\"></h2>\n    <p class=\"fp-cost\"><b></b> за м²</p>\n    <p id=\"fp-caption\" class=\"fp-muted\"></p>\n    <p id=\"fp-photo-note\" class=\"fp-note\" hidden></p>\n    <details class=\"fp-specs\"><summary>Характеристики</summary><p class=\"fp-desc\"></p><dl></dl></details>\n    <div class=\"fp-inline\"><button class=\"fp-quiet\" data-share><svg aria-hidden=\"true\"><use href=\"#fpi-link\"/></svg> Ссылка</button><a class=\"fp-quiet\" href=\"tel:+79168371959\"><svg aria-hidden=\"true\"><use href=\"#fpi-phone\"/></svg> Позвонить</a><button class=\"fp-quiet\" data-talk><svg aria-hidden=\"true\"><use href=\"#fpi-chat\"/></svg> Написать</button></div>\n   </div>\n  </div>\n  <section id=\"fp-calc\" aria-label=\"Расчёт по пачкам\">\n   <h3>Расчёт по пачкам</h3>\n   <div class=\"fp-fields\">\n <label>Площадь, м²<input id=\"eg-room-area-input\" name=\"area\" type=\"text\" inputmode=\"decimal\" maxlength=\"14\" value=\"20\"></label>\n <label>Запас на подрезку<select name=\"reserve\" id=\"eg-waste\"><option value=\"0\">Без запаса</option><option value=\"0.05\" selected>5% · прямая</option><option value=\"0.07\">7% · диагональ, ёлочка</option><option value=\"0.10\">10% · сложная</option></select></label>\n</div>\n<div class=\"fp-lines\" id=\"fp-packs\"></div>\n<div class=\"fp-underlay\">\n <label>Подложка<select name=\"underlay\" id=\"eg-underlay-select\"><option value=\"\">Без подложки</option></select></label>\n <p class=\"fp-muted\" id=\"fp-under-info\">Считаем отдельно по площади комнаты, без запаса ламината.</p>\n <div class=\"fp-lines\" id=\"fp-under-total\" hidden></div>\n <details id=\"fp-under-details\" hidden><summary>О подложке</summary><div></div></details>\n</div>\n\n   <p id=\"fp-error\" class=\"fp-alert\" role=\"alert\" hidden></p>\n   <div class=\"fp-result\"></div>\n   <p class=\"fp-note fp-warning\" hidden></p>\n   <details class=\"fp-comment\"><summary>Комментарий к расчёту</summary><textarea maxlength=\"500\" aria-label=\"Комментарий к расчёту\" placeholder=\"Например, укажите размеры ниш и дверных проёмов\"></textarea></details>\n   <div class=\"fp-inline\"><button class=\"fp-quiet\" data-copy><svg aria-hidden=\"true\"><use href=\"#fpi-copy\"/></svg> Скопировать</button><button class=\"fp-quiet\" data-discuss><svg aria-hidden=\"true\"><use href=\"#fpi-chat\"/></svg> Обсудить</button><button class=\"fp-quiet\" data-cart><svg aria-hidden=\"true\"><use href=\"#fpi-bag\"/></svg> Корзина</button></div>\n   <div class=\"fp-buy\"><button type=\"button\" class=\"fp-measure\" aria-controls=\"fp-calc\"><small>Изменить размеры</small><strong aria-live=\"polite\">—</strong></button><button class=\"fp-btn fp-gold\" data-buy><svg aria-hidden=\"true\"><use href=\"#fpi-bag\"/></svg> В корзину</button></div>\n  </section>\n </div>\n</dialog>\n<dialog id=\"fp-view\" aria-label=\"Фотография покрытия\">\n <button data-exit class=\"fp-x\" aria-label=\"Закрыть фото\" autofocus><svg aria-hidden=\"true\"><use href=\"#fpi-close\"/></svg></button>\n  <div class=\"fx-head\"><strong class=\"fx-caption\"></strong><span class=\"fx-idx\" aria-live=\"polite\"></span></div>\n <div class=\"fp-view-image\"></div>\n <div class=\"fx-actions\" role=\"group\" aria-label=\"Управление фотографией\">\n <button data-fx=\"back\" aria-label=\"Предыдущий снимок\">‹</button>\n <button data-fx=\"minus\" aria-label=\"Уменьшить\">−</button>\n <button class=\"fx-ratio\" data-fx=\"reset\" title=\"Сбросить масштаб\" aria-label=\"Сбросить масштаб\" aria-live=\"polite\">100%</button>\n <button data-fx=\"plus\" aria-label=\"Увеличить\">+</button>\n <button data-fx=\"detail\" aria-pressed=\"false\">Фактура</button>\n <button data-fx=\"forward\" aria-label=\"Следующий снимок\">›</button>\n <button data-fx=\"retry\" hidden>Повторить</button>\n </div>\n <div class=\"fx-tip\" role=\"status\"></div>\n\n</dialog>\n<dialog id=\"fp-contact\" aria-labelledby=\"fp-contact-title\">\n <div class=\"fp-cap\"><button class=\"fp-x\" data-exit aria-label=\"Закрыть контакты\" autofocus><svg aria-hidden=\"true\"><use href=\"#fpi-close\"/></svg></button><h3 id=\"fp-contact-title\">Чат с Менеджером</h3></div>\n <p class=\"fp-contact-name\"></p><p class=\"fp-muted\"></p>\n <a id=\"fp-tg\" target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://t.me/Van_Aleksandr_Z\">Telegram <svg aria-hidden=\"true\"><use href=\"#fpi-go\"/></svg></a>\n <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://max.ru/u/f9LHodD0cOJnULMDpP8cQ94MxKoKKh0OWurhBWiEcGwXCg6Bmn4XB3pjXRQ\">MAX <svg aria-hidden=\"true\"><use href=\"#fpi-go\"/></svg></a>\n <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://vk.ru/van.aleksandr\">ВКонтакте <svg aria-hidden=\"true\"><use href=\"#fpi-go\"/></svg></a>\n <a href=\"tel:+79168371959\">8 916 837-19-59 <svg aria-hidden=\"true\"><use href=\"#fpi-phone\"/></svg></a>\n <details><summary>Текст для сообщения</summary><textarea aria-label=\"Текст сообщения\" readonly></textarea></details>\n <button class=\"fp-btn fp-dark\" data-copy><svg aria-hidden=\"true\"><use href=\"#fpi-copy\"/></svg> Скопировать текст</button>\n</dialog>\n<button type=\"button\" id=\"utdoors-left-up\" aria-label=\"Наверх\" hidden><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 19V5M5 12l7-7 7 7\"/></svg></button>\n</div>\n</div>\n","@font-face{font-family: 'MDP Floor';font-style: normal;font-weight: 500;font-display: swap;src: url(https://fonts.gstatic.com/s/playfairdisplay/v40/nuFvD-vYSZviVYUb_rj3ij__anPXJzDwcbmjWBN2PKd3vUDQ.ttf) format('truetype')}\n#floor-laminat{--ink:#110e09;--muted:#665d52;--line:#ded5c7;--ivory:#fffbf4;--h:\"MDP Floor\",Georgia,serif;--gold:#ffda8b;font:16px/1.45 Arial,\"DejaVu Sans\",sans-serif;color:var(--ink);background:var(--ivory);letter-spacing:normal;text-align:left;overflow-wrap:anywhere;-webkit-text-size-adjust:100%}\n.mdpf,.mdpf *{box-sizing:border-box}\n.mdpf [hidden],.mdpf dialog:not([open]){display:none!important}\n.mdpf :is(h1,h2,h3,p,fieldset){margin:0;padding:0;border:0}\n#floor-laminat :is(a,button){padding:0;background:none;color:inherit;text-decoration:none!important;touch-action:manipulation;cursor:pointer;border:none;font:inherit}\n.mdpf :is(input,textarea,select){background:white;font:inherit;color:var(--ink);min-width:0;width:100%;border:1px solid var(--line);border-radius:13px;height:46px;padding:0 12px}\n.mdpf textarea{min-height:100px;padding:12px;resize:vertical}\n.mdpf select{cursor:pointer;white-space:nowrap;text-overflow:ellipsis}\n.mdpf :focus-visible{outline:3px solid #a17228;outline-offset:3px}\n.mdpf svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round;flex:none;display:block}\n#floor-laminat :is(.fp-btn,.fp-quiet,.fp-saved,.fp-x,.fp-fav){display:inline-flex;align-items:center;justify-content:center;gap:10px;font:600 15px/1.25 Arial,\"DejaVu Sans\",sans-serif;min-height:44px;border-radius:60px}\n#floor-laminat .fp-btn{min-height:50px;padding:12px 22px;transition:filter .2s,transform .2s}\n#floor-laminat .fp-dark{color:white;background:var(--ink)}\n#floor-laminat .fp-gold{background:linear-gradient(115deg,#ffe6a1,#efbf65 78%,#f7d583);color:#110e09}\n.mdpf .fp-wrap{width:min(1216px,90%);margin:auto;padding:clamp(40px,4.6vw,72px) 0 64px;scroll-margin-top:var(--mdp-header-height,94px)}\n.mdpf :is(.fp-top,.fp-tools,.fp-meta,.fp-pair,.fp-buy,.fp-inline),.mdpf .fp-lines p{display:flex;align-items:center;justify-content:space-between;gap:12px}\n.mdpf .fp-k{display:flex;align-items:center;gap:10px;font:bold 11px/1.4 Arial,\"DejaVu Sans\",sans-serif;text-transform:uppercase;letter-spacing:.14em;color:#815614}\n.mdpf .fp-k:before{content:\"\";height:1px;width:32px;background:currentColor}\n.mdpf :is(h2,h3){font:500 clamp(40px,3.6vw,60px)/1.14 var(--h);letter-spacing:-.042em;margin-top:12px}\n.mdpf nav{display:flex;background:#f4ede0;padding:5px;border-radius:45px}\n#floor-laminat nav a{display:flex;align-items:center;justify-content:center;gap:6px;min-height:44px;border-radius:50px;font-weight:bold;font-size:13px;padding:8px 18px}\n#floor-laminat nav a[aria-current]{background:var(--ink);color:var(--gold)}\n.mdpf nav svg,.mdpf .fp-meta svg{width:15px;height:15px}\n.mdpf .fp-tools{display:grid;grid-template-columns:1.55fr 1.05fr 1fr 1.12fr 1.12fr auto;margin:32px 0 13px}\n.mdpf .fp-search{position:relative;display:block;min-width:0}\n.mdpf .fp-search svg{position:absolute;left:15px;top:15px;color:var(--muted)}\n.mdpf .fp-tools :is(select,input),#floor-laminat .fp-saved{height:50px;border-radius:32px;padding:0 15px;font-size:15px}\n#floor-laminat .fp-search input{padding-left:45px}\n#floor-laminat .fp-saved{border:1px solid var(--line);background:white;gap:7px;min-width:74px}\n#floor-laminat .fp-saved[aria-pressed=true]{color:var(--gold);background:var(--ink)}\n.mdpf .fp-meta{min-height:44px;margin-bottom:12px;color:var(--muted);font-size:14px}\n#floor-laminat .fp-quiet{font-size:14px;color:#76490b;gap:6px}\n.mdpf #fp-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:36px 20px}\n.mdpf article{position:relative;display:flex;flex-direction:column;min-width:0}\n#floor-laminat .fp-tile{position:relative;display:flex;flex-direction:column;text-align:left;flex:1;width:100%;border-radius:22px}\n#floor-laminat .fp-fav{position:absolute;right:7px;top:4px;width:44px;background:#fffdf6de;color:#67461a}\n.mdpf [aria-pressed=true] svg{fill:currentColor}\n.mdpf .fp-series{color:#875812;font:bold 10px/1.4 Arial,\"DejaVu Sans\",sans-serif;letter-spacing:.14em;text-transform:uppercase;margin-top:18px}\n.mdpf .fp-name{font:500 clamp(17px,1.22vw,20px)/1.32 Arial,\"DejaVu Sans\",sans-serif;margin:6px 0 12px;text-wrap:pretty}\n.mdpf .fp-price{font-size:20px;font-weight:700;letter-spacing:-.025em;margin-top:auto}\n.mdpf .fp-cta{margin-top:14px;border:1px solid #c8ae81;display:flex;align-items:center;justify-content:center;gap:12px;min-height:46px;border-radius:60px;width:100%;font-size:14px;font-weight:600;transition:background .18s}\n.mdpf .fp-cta svg{width:17px}\n.mdpf .fp-empty{grid-column:1/-1;text-align:center;padding:56px 10px;font-size:18px}\n.mdpf .fp-tail{margin-top:40px;display:grid;justify-items:center;gap:10px;font-size:14px;color:var(--muted)}\n.mdpf .fp-tail a svg{transform:rotate(180deg)}\nhtml:has(#floor-laminat dialog[open]){overflow:hidden!important}\n.mdpf dialog{position:fixed;inset:0;margin:auto;padding:0;max-width:none;max-height:92vh;max-height:92dvh;border:0;background:var(--ivory);color:inherit;border-radius:28px;overscroll-behavior:contain}\n.mdpf dialog::backdrop{background:#090704c7;backdrop-filter:blur(5px)}\n#floor-laminat .fp-x{position:absolute;right:12px;top:12px;z-index:4;width:44px;background:#120d08;color:white;box-shadow:0 2px 14px #0002}\n/* Напольные покрытия. Базовые правила сетки и шрифты общие с каталогами дверей. */\n#floor-laminat .fp-hero{position:relative;display:block;height:clamp(485px,43vw,740px);background:#201710;isolation:isolate;overflow:hidden}\n#floor-laminat .fp-hero img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 71%}\n#floor-laminat .fp-hero:after{content:\"\";position:absolute;inset:0;background:linear-gradient(180deg,#0e0804a3,transparent 30%,transparent 53%,#130b04a8 74%,#0d0703ed)}\n#floor-laminat .fp-intro{position:absolute;z-index:1;bottom:7.6%;left:0;right:0;text-align:center;padding:0 12px}\n#floor-laminat .fp-intro p{font:500 clamp(24px,2.1vw,38px)/1.28 var(--h);letter-spacing:-.03em;color:#fff4db;text-shadow:0 2px 8px #170f08;margin:0 auto 22px}\n#floor-laminat .fp-hero .fp-btn{display:inline-flex;position:static;transform:none;padding:0 26px;min-height:54px;gap:16px}\n#floor-laminat .fp-hero:hover .fp-btn{filter:brightness(1.09)}\n#floor-laminat .fp-wrap{scroll-margin-top:calc(var(--mdp-header-height,86px) + 6px)}\n#floor-laminat .fp-top h1{font:500 clamp(40px,3.6vw,60px)/1.14 var(--h);letter-spacing:-.042em;margin-top:12px}\n#floor-laminat .fp-top nav{display:grid;grid-template-columns:1fr 1.1fr;width:min(100%,274px)}\n#floor-laminat .fp-top nav a{white-space:nowrap;padding-inline:6px}\n#floor-laminat .fp-tools select{padding-inline:13px;font-size:14px}\n#floor-laminat .fp-meta{gap:20px}\n#floor-laminat #fp-count{margin-right:auto}\n#floor-laminat #fp-sort{width:176px;height:44px;background:transparent;border:0;padding:0 6px;font-size:14px;color:var(--ink);font-weight:600}\n#floor-laminat .fp-applied{margin:0 0 16px;font-size:13px;font-weight:600;color:#74470c;line-height:1.55}\n#floor-laminat .fp-saved{padding-inline:8px}\n#floor-laminat .fp-reset{flex-shrink:0}\n#floor-laminat .fp-stage{position:relative;display:grid;place-items:center;isolation:isolate;overflow:hidden;width:100%;border-radius:22px;aspect-ratio:1;background:#eee7da}\n#floor-laminat .fp-stage img{width:100%;height:100%;position:absolute;inset:0;object-fit:cover;filter:none;transition:transform .32s ease}\n#floor-laminat .fp-tile:hover img{transform:scale(1.045)}\n#floor-laminat .fp-fav{right:10px;top:10px;width:42px;height:42px;min-height:42px;color:#422906;background:#fffdf6f2;box-shadow:0 2px 12px #291b0f1a}\n#floor-laminat .fp-fav[aria-pressed=true]{background:var(--ink);color:var(--gold)}\n#floor-laminat .fp-stock{position:absolute;top:15px;left:13px;background:#fffaf0f0;border-radius:20px;display:inline-flex;font:600 12px/1.3 Arial,sans-serif;letter-spacing:0;padding:7px 11px;color:#513820;max-width:calc(100% - 70px)}\n#floor-laminat .fp-stock:before{display:none}\n#floor-laminat .fp-missing{display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:6px;padding:12px;width:100%;height:100%;font-size:13px;color:#796246;background:linear-gradient(130deg,#f7f0e2,#e8dfd1)}\n#floor-laminat .fp-missing svg{width:29px;height:29px}\n#floor-laminat .fp-series{line-height:1.4;min-height:1.4em}\n#floor-laminat .fp-name{font-weight:600;line-height:1.28;min-height:2.56em;margin:6px 0 4px;max-width:100%}\n#floor-laminat .fp-tone{font-size:14px;line-height:1.4;min-height:1.4em;color:#62584a;margin:0 0 12px}\n#floor-laminat .fp-price{font-weight:700;white-space:nowrap}\n#floor-laminat .fp-price small{font-size:.77em;font-weight:500;letter-spacing:0;color:#685d50}\n#floor-laminat .fp-cta{width:calc(100% - 53px);margin-top:12px;white-space:nowrap}\n#floor-laminat .fp-chat{position:absolute;right:0;bottom:0;height:46px;width:46px;border:1px solid #c8ae81;border-radius:50%;display:grid;place-items:center}\n#floor-laminat .fp-chat:hover,#floor-laminat .fp-fav:not([aria-pressed=true]):hover{background:#ffe5a7}\n#floor-laminat .fp-page{display:flex;align-items:center;gap:12px}\n#floor-laminat .fp-page button{min-height:46px;padding:0;width:46px}\n#floor-laminat .fp-page button:disabled{opacity:.35;cursor:default}\n#floor-laminat #fp-prev svg{transform:rotate(180deg)}\n#floor-laminat #fp-page{border-radius:38px;font-size:15px;width:120px;padding:0 16px}\n#floor-laminat dialog{scrollbar-width:thin}\n#floor-laminat #fp-modal{width:min(1160px,96%)}\n#floor-laminat .fp-sheet{display:grid;grid-template-columns:minmax(0,.92fr) minmax(0,1.08fr)}\n#floor-laminat .fp-summary,#floor-laminat #fp-calc{padding:32px;max-height:92vh;max-height:92dvh;overflow:auto;scrollbar-width:thin;scroll-padding:84px 0 105px}\n#floor-laminat #fp-calc{padding-block:0}\n#floor-laminat .fp-summary{background:#f6f0e5}\n#floor-laminat .fp-photo{display:block;width:100%;position:relative;cursor:zoom-in;overflow:hidden;border-radius:20px;aspect-ratio:auto;background:#ede4d6;height:min(46vh,465px);min-height:215px}\n#floor-laminat #fp-main,#floor-laminat .fp-mini{display:block;position:relative;overflow:hidden}\n#floor-laminat #fp-main{width:100%;height:100%}\n#floor-laminat .fp-photo img,#floor-laminat .fp-mini img,#floor-laminat .fp-thumb img{display:block;position:static;inset:auto;object-fit:cover;width:100%;height:100%;filter:none}\n#floor-laminat .fp-photo i{position:absolute;bottom:13px;right:13px;padding:11px;border-radius:50%;background:#fffcf4}\n#floor-laminat .fp-thumbs{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}\n#floor-laminat .fp-thumb{width:58px;height:58px;border:2px solid transparent;overflow:hidden;border-radius:11px}\n#floor-laminat .fp-thumb[aria-pressed=true]{border-color:#a17228;padding:2px}\n#floor-laminat .fp-info{padding-top:20px}\n#floor-laminat #fp-name{font-size:clamp(25px,2.25vw,35px);margin:7px 0 10px}\n#floor-laminat .fp-cost{display:flex;align-items:baseline;gap:6px;color:#695c4e;font-size:14px;margin:6px 0}\n#floor-laminat .fp-cost b{color:var(--ink);font-size:23px}\n#floor-laminat .fp-muted,#floor-laminat .fp-note,#floor-laminat .fp-desc,#floor-laminat #fp-under-details div{color:var(--muted);font-size:14px;line-height:1.46}\n#floor-laminat details{margin:13px 0;font-size:14px}\n#floor-laminat summary{padding:9px 0;cursor:pointer;font-weight:600}\n#floor-laminat dl{margin:5px 0}\n#floor-laminat dl div{display:grid;grid-template-columns: .85fr 1.2fr;gap:10px;padding:9px 0;border-bottom:1px solid var(--line);font-size:13px}\n#floor-laminat dt{color:#665d52}\n#floor-laminat dd{margin:0}\n#floor-laminat .fp-inline{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;margin:10px 0 0}\n#floor-laminat .fp-inline .fp-quiet{padding:0;min-height:44px;width:100%;gap:5px;line-height:1.3;font-size:13px}\n#floor-laminat .fp-inline svg{width:17px}\n#floor-laminat #fp-calc h3{display:flex;align-items:center;min-height:70px;margin:0 0 18px;position:sticky;top:0;background:var(--ivory);border-bottom:1px solid var(--line);z-index:3;padding:6px 48px 6px 0;font-size:clamp(25px,2.25vw,34px)}\n#floor-laminat #fp-calc label{display:flex;flex-direction:column;justify-content:flex-end;min-width:0;font:600 13px/1.32 Arial,sans-serif}\n#floor-laminat #fp-calc :is(input,select){display:block;font:400 15px Arial,sans-serif;margin:7px 0 0;padding-inline:10px}\n#floor-laminat #fp-calc [aria-invalid=true]{border-color:#a5391e;background:#fff8f4}\n#floor-laminat .fp-fields{display:grid;grid-template-columns:1fr 1fr;gap:15px 12px}\n#floor-laminat .fp-lines{margin:14px 0;padding:6px 0;border-block:1px solid var(--line)}\n#floor-laminat .fp-lines p{display:flex;justify-content:space-between;align-items:baseline;gap:10px;padding:5px 0;font-size:14px}\n#floor-laminat .fp-lines b{text-align:right;font-size:14px}\n#floor-laminat .fp-lines .sum b{font-size:17px}\n#floor-laminat .fp-lines .sum{padding:9px 0}\n#floor-laminat .fp-underlay{margin:18px 0}\n#floor-laminat #fp-under-info,#floor-laminat #fp-under-details p{margin:7px 0}\n#floor-laminat .fp-note,#floor-laminat .fp-best,#floor-laminat .fp-alert{padding:12px 14px;background:#f6edda;border-radius:14px;margin:14px 0;font-size:13px;line-height:1.48;color:#664310}\n#floor-laminat .fp-alert{color:#932f1a;background:#ffe8dd}\n#floor-laminat .fp-best{color:#224c3d;background:#e6eee5}\n#floor-laminat .fp-best b{display:block;font-size:15px}\n#floor-laminat .fp-layout{margin-top:12px}\n#floor-laminat .fp-table{padding:2px 0}\n#floor-laminat table{width:100%;border-spacing:0;table-layout:fixed;text-align:center}\n#floor-laminat th{padding:4px 0 8px;color:#706350;font-size:12px;font-weight:500;line-height:1.35}\n#floor-laminat th:first-child{width:18%}\n#floor-laminat th:last-child{width:29%}\n#floor-laminat th:nth-child(2){width:21%}\n#floor-laminat td{border-block:1px solid transparent;padding:8px 0;font-size:14px;line-height:1.3}\n#floor-laminat td:last-child{font-weight:600}\n#floor-laminat td:first-child{border-radius:12px 0 0 12px}\n#floor-laminat td:last-child{border-radius:0 12px 12px 0}\n#floor-laminat tbody tr{cursor:pointer;background:#fffdf9}\n#floor-laminat tbody tr:hover{background:#f6efdf}\n#floor-laminat tbody tr.selected{background:#ffedc5}\n#floor-laminat tr.optimal:not(.selected){color:#185440;background:#eff5ed}\n#floor-laminat td button{font-weight:bold;width:100%;min-height:34px;text-align:center;text-decoration:underline!important;text-decoration-color:#c49b58!important;text-underline-offset:4px}\n#floor-laminat .fp-buy{position:sticky;bottom:0;padding:16px 0 calc(16px + env(safe-area-inset-bottom));background:var(--ivory);border-top:1px solid var(--line);margin-top:12px;gap:6px;z-index:2}\n#floor-laminat .fp-buy strong{display:block;line-height:1.18;font-size:clamp(17px,2vw,24px)}\n#floor-laminat .fp-buy small{display:block;color:var(--muted);margin-bottom:4px}\n#floor-laminat .fp-buy button{flex:none}\n#floor-laminat button:disabled{cursor:default;opacity:.5}\n#floor-laminat #fp-contact{padding:0 32px 28px;width:min(440px,94%);scroll-padding-top:72px}\n#floor-laminat .fp-cap{position:sticky;top:0;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:68px;background:var(--ivory);border-bottom:1px solid var(--line);margin-bottom:16px}\n#floor-laminat .fp-cap .fp-x{position:static;order:1;flex:none}\n#floor-laminat #fp-contact h3{margin:0;padding:0;font-size:clamp(22px,6.7vw,28px)}\n#floor-laminat #fp-contact .fp-contact-name{font-size:14px;font-weight:bold;margin:0 0 8px}\n#floor-laminat #fp-contact a{display:flex;align-items:center;justify-content:space-between;min-height:54px;border-bottom:1px solid var(--line)}\n#floor-laminat #fp-contact .fp-btn{width:100%}\n#floor-laminat #fp-view{background:#fffcf8;width:min(850px,95%)}\n#floor-laminat .fp-view-image img{display:block;width:100%;height:90vh;height:90dvh;object-fit:contain}\n#floor-laminat .fp-view-image .fp-missing{min-height:250px}\n#floor-laminat .fp-toast{position:fixed;bottom:15vh;left:50%;transform:translateX(-50%);background:#100c05;color:white;padding:13px 22px;border-radius:20px;font-size:14px;width:max-content;max-width:90%;text-align:center;z-index:10;pointer-events:none}\n#floor-laminat .fp-pin{position:sticky;top:0;height:0;z-index:4;pointer-events:none}\n#floor-laminat .fp-peek{display:flex;width:100%;height:78px;align-items:center;text-align:left;gap:12px;padding:8px 18px;background:#fffaf2;box-shadow:0 3px 14px #2b1c0c18;border-bottom:1px solid var(--line);pointer-events:auto}\n#floor-laminat .fp-mini{height:52px;width:52px;border-radius:10px;flex:none}\n#floor-laminat .fp-peek-name{flex:1;min-width:0}\n#floor-laminat .fp-peek b,#floor-laminat .fp-peek small{display:block;white-space:nowrap;text-overflow:ellipsis;overflow:hidden}\n#floor-laminat .fp-peek b{font-size:15px}\n#floor-laminat .fp-peek small{margin-top:3px;font-size:12px;color:#665641}\n#floor-laminat .fp-peek svg{width:16px;color:#946d32}\n#floor-laminat #utdoors-left-up{display:flex;align-items:center;justify-content:center;position:fixed;z-index:3000;left:0;top:50%;transform:translateY(-50%);width:clamp(22px,4vw,48px);height:54px;background:#100e09;color:#ffda8b;border:1px solid #c8ae81;border-left:0;border-radius:0 35px 35px 0}\n#floor-laminat #utdoors-left-up:hover{background:#704c1e}\nbody:has(dialog[open],[data-mdp-cart-modal].open,.t-popup_show) #floor-laminat #utdoors-left-up{visibility:hidden;pointer-events:none}\n#floor-laminat .fp-tile:hover .fp-cta,#floor-laminat .fp-tile:focus-visible .fp-cta{background:#ffedc5}\n#floor-laminat .fp-stage{flex:none}\n#floor-laminat .fp-pin{width:46%;height:78px;margin-bottom:-78px}\n#floor-laminat .fp-name,#floor-laminat .fp-tone,#floor-laminat .fp-series{overflow-wrap:anywhere;white-space:normal}\n#floor-laminat .fp-tone{min-height:1.4em}\n#floor-laminat .fp-saved span{font-variant-numeric:tabular-nums}\n#floor-laminat td{overflow-wrap:normal}\n#floor-laminat :is(.fp-contact-name,.fp-desc,.fp-note,.fp-line,.fp-muted,#fp-under-details div){text-wrap:pretty}\n#floor-laminat .fp-contact-name{line-height:1.55}\n#floor-laminat .fp-currency{white-space:nowrap}\n#floor-laminat .fp-fields{grid-template-columns:repeat(2,minmax(0,1fr))}\n#floor-laminat .fp-underlay{min-width:0}\n#floor-laminat .fp-peek .fp-missing,#floor-laminat .fp-thumbs .fp-missing{font-size:0;padding:0;gap:0}\n@media(min-width:1800px){\n #floor-laminat .fp-hero{height:39vw}\n}\n@media(max-width:1110px){\n #floor-laminat #fp-grid{grid-template-columns:repeat(3,minmax(0,1fr))}\n #floor-laminat .fp-tools{gap:9px}\n #floor-laminat .fp-tools select{padding-inline:7px;font-size:13px}\n #floor-laminat .fp-search input{font-size:14px;padding-left:34px}\n #floor-laminat .fp-search svg{left:10px;width:17px}\n #floor-laminat .fp-summary,#floor-laminat #fp-calc{padding-inline:18px}\n #floor-laminat .fp-inline .fp-quiet{flex-direction:column;min-height:56px}\n #floor-laminat td{font-size:12px}\n #floor-laminat th{font-size:11px}\n}\n@media(max-width:900px){\n #floor-laminat .fp-tools{grid-template-columns:repeat(4,minmax(0,1fr))}\n #floor-laminat .fp-search{grid-area:1/1/2/-1;margin-right:85px}\n #floor-laminat .fp-saved{grid-area:1/-2/2/-1;justify-self:end}\n}\n@media(max-width:820px){\n #floor-laminat .fp-wrap{width:min(92%,100% - 50px);padding:36px 0 42px}\n #floor-laminat .fp-top h1{font-size:36px}\n #floor-laminat #fp-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:26px 14px}\n #floor-laminat #fp-modal{scroll-padding:0;max-height:96vh;max-height:96dvh;border-radius:22px}\n #floor-laminat .fp-sheet{display:block}\n #floor-laminat .fp-summary,#floor-laminat #fp-calc{max-height:none;overflow:visible}\n #floor-laminat .fp-summary{padding:14px 14px 12px}\n #floor-laminat .fp-photo{height:auto;min-height:0;aspect-ratio:1.24;max-height:52vh}\n #floor-laminat .fp-info{padding-top:16px}\n #floor-laminat .fp-thumbs{gap:6px}\n #floor-laminat #fp-modal>.fp-x{position:sticky;float:right;top:11px;margin:10px 11px -54px 0;z-index:6}\n #floor-laminat .fp-pin{width:100%;height:67px;margin-bottom:-67px;clear:none}\n #floor-laminat .fp-peek{height:67px;padding:8px 68px 8px 14px;gap:10px}\n #floor-laminat .fp-mini{height:44px;width:44px}\n #floor-laminat #fp-calc h3{position:static;font-size:25px;padding:8px 0 6px}\n #floor-laminat #fp-calc :is(input,select),#floor-laminat textarea,#floor-laminat .fp-tools :is(input,select){font-size:16px}\n #floor-laminat #fp-calc{padding-inline:14px}\n #floor-laminat .fp-buy{padding:12px 0 max(12px,env(safe-area-inset-bottom))}\n #floor-laminat .fp-buy button{padding:11px 16px;gap:8px;font-size:14px}\n #floor-laminat .fp-buy strong{font-size:clamp(16px,4.6vw,23px)}\n #floor-laminat .fp-buy small{font-size:12px}\n #floor-laminat .fp-inline .fp-quiet{font-size:12px;gap:3px}\n #floor-laminat .fp-inline svg{width:18px}\n #floor-laminat #fp-contact{padding:0 18px 22px}\n #floor-laminat #utdoors-left-up{width:24px;height:48px}\n}\n@media(max-width:720px){\n #floor-laminat .fp-hero{height:clamp(490px,138vw,998px)}\n #floor-laminat .fp-hero img{object-position:center 42%}\n #floor-laminat .fp-hero:after{background:linear-gradient(#100a037a,transparent 30%,transparent 73%,#110b05da)}\n #floor-laminat .fp-intro{bottom:4.7%}\n #floor-laminat .fp-intro p,#floor-laminat .fp-hero .fp-btn svg{display:none}\n #floor-laminat .fp-hero .fp-btn{min-height:44px;padding:0 18px;background:transparent;color:#fff4d8;text-shadow:0 1px 5px #160f09;font-size:15px}\n #floor-laminat .fp-top{align-items:flex-start;flex-direction:column;gap:20px}\n #floor-laminat .fp-top nav{width:100%;grid-template-columns:1fr 1fr}\n #floor-laminat .fp-top h1{font-size:clamp(30px,8.8vw,40px);margin-top:9px}\n #floor-laminat .fp-k{font-size:10px;letter-spacing:.11em}\n #floor-laminat .fp-tools{margin:18px 0 6px;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}\n #floor-laminat .fp-tools select{padding-inline:10px;height:46px}\n #floor-laminat .fp-meta{display:grid;grid-template-columns:1fr auto;gap:0 4px;margin-bottom:12px;font-size:13px}\n #floor-laminat .fp-reset{grid-row:2;justify-self:start}\n #floor-laminat #fp-sort{grid-area:1/2;width:151px;font-size:13px;padding:0}\n #floor-laminat .fp-series{font-size:10px;letter-spacing:.075em;margin-top:12px;min-height:1.4em}\n #floor-laminat .fp-stage{border-radius:16px}\n #floor-laminat .fp-name{font-size:15px;min-height:2.56em;margin:4px 0}\n #floor-laminat .fp-tone{font-size:13px;margin:0 0 8px}\n #floor-laminat .fp-price{font-size:18px}\n #floor-laminat .fp-stock{font-size:10px;top:10px;left:8px;padding:6px 8px;max-width:calc(100% - 55px)}\n #floor-laminat .fp-fav{width:37px;height:37px;min-height:37px;right:6px;top:6px}\n #floor-laminat .fp-fav svg{width:18px}\n #floor-laminat .fp-chat{width:42px;height:44px}\n #floor-laminat .fp-cta{width:calc(100% - 47px);gap:5px;font-size:13px;min-height:44px}\n #floor-laminat .fp-tail{margin-top:28px}\n}\n@media(max-width:480px){\n #floor-laminat #fp-grid{gap:24px 12px}\n #floor-laminat .fp-cta svg{display:none}\n #floor-laminat .fp-search input{font-size:16px}\n #floor-laminat .fp-tools select{font-size:15px}\n #floor-laminat .fp-price{font-size:17px}\n #floor-laminat .fp-series{font-size:9.5px}\n #floor-laminat .fp-fields{gap:12px 8px}\n #floor-laminat #fp-calc label{font-size:12px}\n #floor-laminat .fp-lines p,#floor-laminat .fp-lines b{font-size:13px}\n #floor-laminat th{font-size:10.5px}\n #floor-laminat td{font-size:12px}\n #floor-laminat .fp-table{margin:0 -4px}\n #floor-laminat #fp-calc :is(input,select){padding-inline:8px}\n #floor-laminat .fp-buy button{padding-inline:12px}\n #floor-laminat .fp-buy strong{font-size:clamp(15px,4.3vw,20px)}\n}\n@media(max-width:375px){\n #floor-laminat .fp-cta{font-size:12px}\n #floor-laminat .fp-name{font-size:14px}\n #floor-laminat .fp-tone{font-size:12px}\n #floor-laminat td{font-size:11px}\n #floor-laminat .fp-buy button svg{display:none}\n #floor-laminat #fp-calc{padding-inline:12px}\n #floor-laminat .fp-inline .fp-quiet{font-size:11.5px}\n}\n@media(prefers-reduced-motion:reduce){.mdpf *{transition:none!important}}\n\n#floor-laminat .fp-cover{position:absolute;inset:0;display:block;overflow:hidden}\n\n#floor-laminat .fp-short{display:block;color:#73634e;margin-bottom:2px}\n#floor-laminat .fp-tone{margin-top:auto}\n#floor-laminat .fp-price{margin-top:0}\n#floor-laminat .fp-thumb[hidden]{display:none!important}\n#floor-laminat .fp-price small{font-size:14px}\n#floor-laminat #fp-calc :is([name],textarea,button,summary){scroll-margin-block:80px 105px}\n#floor-laminat #fp-calc .fp-buy button{scroll-margin:0}\n#floor-laminat .fp-missing{font-size:12px}\n#floor-laminat .fp-missing svg{width:22px}\n#floor-laminat .fp-fav{border:1px solid #fff9}\n@media(max-width:720px){\n #floor-laminat .fp-tone{font-size:12px}\n #floor-laminat .fp-price small{font-size:12px}\n #floor-laminat .fp-name{margin:4px 0 7px;text-wrap:balance}\n #floor-laminat .fp-fav:after{content:\"\";position:absolute;inset:-4px}\n #floor-laminat .fp-inline button,#floor-laminat .fp-inline a{scroll-margin-block:82px 108px}\n #floor-laminat .fp-stage{border-radius:15px}\n}\n@media(max-width:350px){\n #floor-laminat .fp-tools select{font-size:13px}\n #floor-laminat .fp-cta{font-size:11px;width:calc(100% - 43px)}\n #floor-laminat .fp-chat{width:39px}\n}\n/* На устройствах без знака рубля в Arial подключаем запасной шрифт только для цен на этих страницах. */\nbody:has(#floor-laminat) #mdp-cart-dialog :is(.mc-price,.mc-total,.mc-opts){font-family:Arial,Helvetica,\"DejaVu Sans\",sans-serif}\n\n/* Store controls — generated by tools/catalog_style.py */\n#floor-laminat .fp-wrap{width:min(1216px,90%);scroll-margin-top:calc(var(--mdp-header-height,86px) + 10px)}\n#floor-laminat :is(button,a,input,select,textarea,summary):focus-visible{outline:3px solid #aa6700;outline-offset:3px;box-shadow:0 0 0 4px #fff}\n#floor-laminat svg{stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}\n#floor-laminat .fp-hero .fp-btn{min-height:54px;padding:0 26px;gap:14px;border-radius:48px;font:600 15px/1.25 Arial,\"DejaVu Sans\",sans-serif;background:linear-gradient(115deg,#ffe6a1,#efbf65 78%,#f7d583);color:#110e09;text-shadow:none}\n#floor-laminat .fp-hero .fp-btn svg{display:block;width:20px;height:20px}\n#floor-laminat .fp-tools :is(input[type=search],select),#floor-laminat .fp-tools .fp-saved{height:50px;border-radius:32px}\n#floor-laminat .fp-tools select{font-size:14px}\n#floor-laminat .fp-top nav a[aria-current=page],#floor-laminat .fp-saved[aria-pressed=true]{background:#110e09;color:#ffda8b}\n#floor-laminat #fp-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:36px 20px;--title-h:52px;--row:89px;--series:32px;--price:29px;--action:56px}\n#floor-laminat #fp-grid .fp-tile{display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto var(--series) var(--title-h) calc(var(--row) - var(--title-h)) var(--price) var(--action);align-items:start;gap:0;align-content:start;min-width:0;width:100%;border-radius:22px;text-align:left}\n#floor-laminat #fp-grid .fp-stage{width:100%;aspect-ratio:1/1.2;border-radius:22px;min-height:0}\n#floor-laminat #fp-grid .fp-stage img{transition:transform .32s ease}\n#floor-laminat #fp-grid .fp-fav{width:44px;height:44px;min-height:44px;top:4px;right:7px;display:grid;place-items:center;padding:0;border:0;border-radius:50%;background:#fffdf6ed;color:#67461a;box-shadow:0 2px 12px #291b0f12;transition:background .2s,color .2s}\n#floor-laminat #fp-grid .fp-fav:after{inset:0}\n#floor-laminat #fp-grid .fp-fav[aria-pressed=true]{background:#110e09;color:#ffda8b}\n#floor-laminat #fp-grid .fp-fav[aria-pressed=true] svg{fill:currentColor}\n#floor-laminat #fp-grid :is(.fp-fav,.fp-chat) svg{width:20px;height:20px;pointer-events:none}\n#floor-laminat #fp-grid .fp-series{color:#875812;font:bold 10px/1.4 Arial,\"DejaVu Sans\",sans-serif;letter-spacing:.14em;text-transform:uppercase;align-self:end;margin:0;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#floor-laminat #fp-grid :is(.fp-name,.fp-tone){min-height:0;min-width:0;margin:0;overflow:hidden;overflow-wrap:anywhere;white-space:normal;display:-webkit-box;-webkit-box-orient:vertical;max-height:100%}\n#floor-laminat #fp-grid .fp-name{font:600 17px/1.25 Arial,\"DejaVu Sans\",sans-serif;letter-spacing:-.02em;padding-top:6px;-webkit-line-clamp:2}\n#floor-laminat #fp-grid .fp-tone{font:400 13px/1.29 Arial,\"DejaVu Sans\",sans-serif;color:#62584a;-webkit-line-clamp:2}\n#floor-laminat #fp-grid .fp-price{font:700 20px/var(--price) Arial,\"DejaVu Sans\",sans-serif;letter-spacing:-.025em;white-space:nowrap;margin:0}\n#floor-laminat #fp-grid .fp-price.ask{font-size:17px}\n#floor-laminat #fp-grid .fp-cta{margin:0;align-self:end;min-height:46px;width:calc(100% - 53px);border:1px solid #c8ae81;border-radius:60px;gap:12px;font:600 14px/1.25 Arial,\"DejaVu Sans\",sans-serif;transition:background .2s}\n#floor-laminat #fp-grid .fp-cta svg{display:block;width:17px;height:17px}\n#floor-laminat #fp-grid .fp-chat{width:46px;height:46px;border:1px solid #c8ae81;border-radius:50%;transition:background .2s}\n#floor-laminat .fp-page{gap:12px}\n#floor-laminat .fp-page button{min-height:46px;height:46px;width:46px;border-radius:50%;padding:0}\n#floor-laminat .fp-page :disabled{opacity:.35;cursor:default}\n#floor-laminat .fp-page select{width:120px;height:46px;border-radius:32px;font-size:15px}\n#floor-laminat dialog{border-radius:28px;overscroll-behavior:contain}\n#floor-laminat dialog::backdrop{background:#0b0804bf;backdrop-filter:blur(6px)}\n#floor-laminat dialog .fp-x{height:44px;min-height:44px;width:44px;border-radius:50%;background:#120d08;color:white;display:grid;place-items:center;padding:0}\n#floor-laminat dialog .fp-x svg{width:20px;height:20px}\n#floor-laminat dialog .fp-inline .fp-quiet{min-height:44px;border-radius:40px}\n#floor-laminat dialog [data-buy]{min-height:50px;border-radius:48px}\n#floor-laminat #fp-grid .fp-tile:focus-visible .fp-cta{background:#ffedc5}\n@media (hover:hover){\n #floor-laminat #fp-grid .fp-tile:hover .fp-cta,#floor-laminat #fp-grid :is(.fp-fav:not([aria-pressed=true]),.fp-chat):hover{background:#ffe5a7}\n #floor-laminat #fp-grid .fp-tile:hover .fp-stage img{transform:scale(1.035)}\n #floor-laminat :is(.fp-btn,.fp-x):not(:disabled):hover{filter:brightness(1.1)}\n}\n@media(max-width:1110px){\n #floor-laminat .fp-wrap{width:91%}\n #floor-laminat #fp-grid{grid-template-columns:repeat(3,minmax(0,1fr))}\n}\n@media(max-width:820px){\n #floor-laminat #fp-grid{grid-template-columns:repeat(2,minmax(0,1fr))}\n #floor-laminat dialog{border-radius:22px}\n}\n@media(max-width:720px){\n #floor-laminat .fp-wrap{width:90%;padding-top:22px}\n #floor-laminat .fp-hero .fp-btn{min-height:48px;gap:10px;font-size:14px;padding:0 18px}\n #floor-laminat .fp-tools :is(input[type=search],select),#floor-laminat .fp-tools .fp-saved{height:46px}\n #floor-laminat #fp-grid{gap:26px 13px;--series:27px;--title-h:48px;--row:91px;--price:24px;--action:51px}\n #floor-laminat #fp-grid .fp-stage{aspect-ratio:1/1.52;border-radius:17px}\n #floor-laminat #fp-grid .fp-fav{right:1px;top:1px;background:#fffdf6da}\n #floor-laminat #fp-grid :is(.fp-fav,.fp-chat) svg{width:18px;height:18px}\n #floor-laminat #fp-grid .fp-stock{max-width:calc(100% - 54px);left:8px;font-size:10px;letter-spacing:0}\n #floor-laminat #fp-grid .fp-series{font-size:9px;letter-spacing:.08em}\n #floor-laminat #fp-grid .fp-name{font-size:14px;letter-spacing:-.018em;line-height:1.25;-webkit-line-clamp:3}\n #floor-laminat #fp-grid .fp-tone{font-size:12px;line-height:1.28;-webkit-line-clamp:2}\n #floor-laminat #fp-grid .fp-price{font-size:clamp(15px,4.2vw,17px)}\n #floor-laminat #fp-grid .fp-price.ask{font-size:15px}\n #floor-laminat #fp-grid .fp-cta{width:calc(100% - 49px);min-height:44px;gap:4px;font-size:12px}\n #floor-laminat #fp-grid .fp-chat{width:44px;height:44px}\n #floor-laminat .fp-page{gap:8px}\n #floor-laminat .fp-page button{min-height:44px;height:44px;width:44px}\n #floor-laminat dialog .fp-inline .fp-quiet{font-size:12px;gap:4px}\n #floor-laminat dialog [data-buy]{min-height:46px}\n}\n@media(max-width:420px){#floor-laminat #fp-grid .fp-cta svg{display:none}}\n@media(max-width:355px){#floor-laminat #fp-grid .fp-cta{font-size:11px}}\n@media(prefers-reduced-motion:reduce){\n #floor-laminat *{transition:none!important;animation:none!important}\n #floor-laminat #fp-grid .fp-tile:hover .fp-stage img{transform:none}\n}\n#floor-laminat :is(button,a,summary){-webkit-tap-highlight-color:rgba(193,143,54,.16)}\n#floor-laminat dialog .fp-info h2:is(#fp-modal-name,#fp-name){font:500 clamp(26px,2.25vw,35px)/1.16 var(--h);letter-spacing:-.032em;overflow-wrap:anywhere;margin:8px 0 10px}\n#floor-laminat dialog .fp-inline .fp-quiet svg{width:17px;height:17px}\n@media(max-width:820px){\n #floor-laminat dialog .fp-info h2:is(#fp-modal-name,#fp-name){font-size:clamp(22px,6.2vw,28px)}\n #floor-laminat dialog .fp-inline .fp-quiet svg{width:15px;height:15px}\n}\n@media(max-width:720px){#floor-laminat #fp-grid .fp-name{-webkit-line-clamp:2}}\n\n#floor-laminat .fp-photo #fp-main{width:100%;height:100%}\n#floor-laminat .fp-photo #fp-main img{object-fit:contain}\n#floor-laminat .fp-photo i{display:flex;align-items:center;gap:7px;border-radius:28px;padding:10px 15px;box-shadow:0 2px 18px #241d1226;font:600 13px Arial;color:#271c0c}\n#floor-laminat .fp-cover[aria-busy],#floor-laminat #fp-main[aria-busy]{background:linear-gradient(115deg,#f1e9db,#e7dece)}\n#floor-laminat #fp-view[open]{display:flex;flex-direction:column;max-width:100%;width:min(1120px,96vw);height:94vh;height:94dvh;max-height:100dvh;background:#211e19;color:#fffaf0;overflow:hidden;border:0;border-radius:22px}\n#floor-laminat #fp-view .fp-x{position:absolute;top:10px;right:12px;background:#423e37;color:white}\n#floor-laminat .fx-head{display:flex;align-items:center;padding:0 74px 0 22px;gap:12px;min-height:64px}\n#floor-laminat .fx-caption{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font:600 16px/1.35 Arial}\n#floor-laminat .fx-idx{flex:none;color:#f8d896;font:14px Arial}\n#floor-laminat #fp-view .fp-view-image{position:relative;flex:1;min-height:0;overflow:hidden;touch-action:none;user-select:none;overscroll-behavior:contain;background:#15130f;display:grid;place-items:center;cursor:zoom-in}\n#floor-laminat #fp-view .fp-view-image[data-zoom=yes]{cursor:grab}\n#floor-laminat #fp-view .fp-view-image:active{cursor:grabbing}\n#floor-laminat #fp-view .fp-view-image img{position:absolute;inset:0;display:block;width:100%;height:100%;max-width:none;object-fit:contain;touch-action:none;user-select:none;transform-origin:center}\n#floor-laminat #fp-view .fp-view-image .fp-missing{min-height:0;color:#ffe4ae}\n#floor-laminat #fp-view .fx-actions{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px;padding:12px 4px 5px}\n#floor-laminat #fp-view [data-fx]{display:inline-grid;place-items:center;min-height:44px;min-width:44px;border-radius:25px;color:white;background:#403c35;font:500 22px Arial}\n#floor-laminat #fp-view [data-fx]:disabled{opacity:.42;cursor:default}\n#floor-laminat #fp-view [data-fx=reset]{font:600 14px Arial;min-width:64px}\n#floor-laminat #fp-view [data-fx=detail],#floor-laminat #fp-view [data-fx=retry]{background:#ffda8b;color:#211e19;padding:0 18px;font:600 14px Arial}\n#floor-laminat #fp-view [data-fx=detail][aria-pressed=true]{background:#fff3d4}\n#floor-laminat #fp-view .fx-tip{text-align:center;font:13px/1.45 Arial;color:#d9d3c7;padding:3px 14px max(13px,env(safe-area-inset-bottom))}\n#floor-laminat #fp-view [data-fx=back]{margin-right:14px}\n#floor-laminat #fp-view [data-fx=forward]{margin-left:14px}\n@media(max-width:720px),(max-height:510px){\n #floor-laminat #fp-view[open]{width:100vw;height:100dvh;border-radius:0}\n #floor-laminat #fp-view .fx-actions{gap:4px}\n #floor-laminat #fp-view [data-fx=detail]{padding:0 11px;font-size:13px}\n #floor-laminat #fp-view [data-fx=back],#floor-laminat #fp-view [data-fx=forward]{margin:0}\n #floor-laminat #fp-view [data-fx=reset]{min-width:50px;font-size:12px}\n #floor-laminat .fx-caption{font-size:14px}\n #floor-laminat .fx-head{padding-left:12px}\n}\n@media(max-height:510px){#floor-laminat #fp-view .fx-tip{position:absolute;overflow:hidden;width:1px;height:1px;padding:0}#floor-laminat #fp-view .fx-actions{padding:4px}}\n@media(max-width:345px){#floor-laminat #fp-view [data-fx=detail]{padding:0 6px;font-size:12px}}\n#floor-laminat #fp-calc .fp-buy .fp-measure{display:block;min-height:44px;padding:0;text-align:left;background:none;border:0;color:inherit;min-width:0;flex:0 1 auto;overflow-wrap:anywhere}\n#floor-laminat .fp-buy .fp-measure small,#floor-laminat .fp-best button{font:600 13px/1.35 Arial,\"DejaVu Sans\",sans-serif;color:#704610;text-decoration:underline;text-underline-offset:3px}\n#floor-laminat .fp-best button{color:inherit;background:transparent;display:block;margin:4px 0 -6px;border:0;padding:6px 0;min-height:40px;text-align:left}\n#floor-laminat #fp-calc .fp-measure:focus-visible,#floor-laminat .fp-best button:focus-visible{outline:2px solid #855418;outline-offset:3px}\n",".fp-hero");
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
  // Только собственные URL текущей строки. Не подбираем по названию или коду серии.
  function picture(box,p,i=0,lazy=false,ready){
    box._stop?.();
    const images=gallery(p);
    const order=[i,...images.map((_,n)=>n).filter(n=>n!==i)];
    let img,timer,dead=false;
    let began=performance.now();
    const stop=()=>{clearTimeout(timer);box._visible=null;if(img){img.onload=img.onerror=null;}};
    box._stop=()=>{dead=true;stop();};
    box.dataset.sku=p.key;
    delete box.dataset.index;
    box.setAttribute('aria-busy','true');
    function next(){
      stop();
      if(dead||!box.isConnected)return;
      if(!order.length){
        box.removeAttribute('aria-busy');
        box.innerHTML='<span class="fp-missing">'+icon('chat')+'Фото у менеджера</span>';
        ready?.(-1);return;
      }
      const idx=order.shift();
      const frame=img=new Image();
      frame.alt=name(p)+' · '+series(p)+' · фото '+(idx+1);
      frame.referrerPolicy='no-referrer';
      frame.decoding='async';
      if(lazy)frame.loading='lazy';
      else if(box.id==='fp-main'||box.classList.contains('fp-view-image'))frame.fetchPriority='high';
      frame.draggable=false;
      frame.onload=()=>{
        if(dead||img!==frame)return;
        if(!frame.naturalWidth)return next();
        stop();box.dataset.index=idx;box.removeAttribute('aria-busy');ready?.(idx);
      };
      frame.onerror=()=>{if(!dead&&img===frame)next();};
      box.replaceChildren(frame);
      frame.src=images[idx];
      const watch=()=>{timer=setTimeout(()=>{
        if(dead||img!==frame)return;
        frame.onerror=null;
        frame.removeAttribute('src');
        if(performance.now()-began>14500)order.length=0;
        next();
      },Math.min(8500,Math.max(500,15000-performance.now()+began)));};
      if(!lazy)watch();
      else if(near){
        box._visible=()=>{lazy=false;began=performance.now();frame.loading='eager';watch();};
        near.observe(box);
      }
    }
    next();
  }

  const near='IntersectionObserver' in window?new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue;
      const el=entry.target;
      near.unobserve(el);
      if(el.isConnected)el._visible?.();
    }
  },{rootMargin:'320px'}):null;
  function showCovers(rows){
    near?.disconnect();
    all('.fp-cover').forEach((el,i)=>{
      picture(el,rows[i],0,i>3);
    });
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
    const words=norm(search.value).replace(/(^|\s)эггер(?=\s|$)/g,'$1egger')
      .replace(/(^|\s)[еe]([bp]l)[\s‐‑–—-]*(?=\d)/g,'$1e$2').split(/\s+/);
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
    showCovers(rows);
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

  const pane=$('.fp-view-image'), main=$('#fp-main');
  const label=$('.fx-caption'), indexLabel=$('.fx-idx'), ratio=$('.fx-ratio'), tip=$('.fx-tip');
  const actions=all('#fp-view [data-fx]');
  let zoom=1, dx=0, dy=0, viewed=0, available=false, lastTap=0;
  const pointers=new Map();
  const bound=(v,k)=>Math.max(-k,Math.min(k,v));
  function paint(){
    const img=pane.querySelector('img');
    if(!img||!available)return;
    const w=pane.clientWidth,h=pane.clientHeight;
    const fit=Math.min(w/img.naturalWidth,h/img.naturalHeight);
    dx=bound(dx,Math.max(0,(img.naturalWidth*fit*zoom-w)/2));
    dy=bound(dy,Math.max(0,(img.naturalHeight*fit*zoom-h)/2));
    img.style.transform='translate3d('+dx+'px,'+dy+'px,0) scale('+zoom+')';
    ratio.textContent=Math.round(zoom*100)+'%';
    pane.dataset.zoom=zoom>1?'yes':'no';
    $('[data-fx="minus"]').disabled=zoom<=1;
    $('[data-fx="plus"]').disabled=zoom>=4;
    $('[data-fx="detail"]').setAttribute('aria-pressed',String(zoom>1));
  }
  function scaleTo(value,x=0,y=0){
    if(!available)return;
    const z=Math.min(4,Math.max(1,value));
    dx=x+(dx-x)*z/zoom;dy=y+(dy-y)*z/zoom;zoom=z;paint();
  }
  function display(i){
    const p=current,n=gallery(p).length;
    viewed=(i+n)%n;
    const wanted=viewed;
    label.textContent=lam?series(p)+' · '+name(p):name(p)+' · '+series(p);
    indexLabel.textContent=(viewed+1)+' / '+n;
    tip.textContent='Загружаем фото…';
    available=false;zoom=1;dx=dy=lastTap=0;pointers.clear();ratio.textContent='100%';
    actions.forEach(b=>{b.disabled=true;b.hidden=true;});

    $('[data-fx="retry"]').hidden=true;
    picture(pane,p,wanted,false,idx=>{
      if(!view.open||current!==p)return;
      if(idx<0){
        tip.textContent='Не удалось загрузить фото. Запросите снимок у менеджера.';
        const b=$('[data-fx="retry"]');b.hidden=false;b.disabled=false;return;
      }
      available=true;viewed=idx;
      // Восстановившийся кадр возвращается только в эту же карточку.
      const cover=all(".fp-cover").find(el=>el.dataset.sku===p.key);
      if(cover?.querySelector(".fp-missing"))picture(cover,p,idx);
      indexLabel.textContent=(idx+1)+' / '+n;
      tip.textContent=idx!==wanted?'Выбранное фото недоступно. Показан другой снимок этого товара.':
        'Двойное нажатие увеличит фото. Перетащите его, чтобы рассмотреть рисунок.';
      actions.forEach(b=>{
        b.disabled=false;
        b.hidden=b.dataset.fx==='retry'||(n<2&&['back','forward'].includes(b.dataset.fx));
      });paint();
    });
  }
  function selectMain(i){
    photo=i;
    all('.fp-thumb').forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));
  }
  function setPhoto(i){
    const p=current;selectMain(i);
    const btn=$('.fp-photo'),txt=btn.querySelector('.fx-word');
    txt.textContent='Увеличить';
    picture(main,p,i,false,j=>{
      if(current!==p)return;
      if(j>=0){
        selectMain(j);
        if(j!==i)txt.textContent='Другое фото · увеличить';
      }else txt.textContent='Повторить';
    });
    picture($('.fp-mini'),p,i);
  }
  $('.fp-photo').onclick=$('.fp-peek').onclick=()=>{
    show(view);display(photo);
  };
  view.addEventListener('close',()=>{
    pane._stop?.();pointers.clear();
    if(available&&(viewed!==photo||main.querySelector('.fp-missing'))&&modal.open)setPhoto(viewed);
    available=false;pane.replaceChildren();
  });
  modal.addEventListener('close',()=>{main._stop?.();$('.fp-mini')._stop?.();});
  function stepPhoto(dir){
    const n=gallery(current).length;
    for(let d=1;d<n;d++){
      const i=(viewed+dir*d+n)%n;
      if(all('.fp-thumb')[i]?.dataset.failed!=='1'){display(i);return;}
    }
    tip.textContent='Другие снимки сейчас недоступны.';
  }
  const steps={minus:()=>scaleTo(zoom-.5),plus:()=>scaleTo(zoom+.5),reset:()=>scaleTo(1),
    detail:()=>scaleTo(zoom>1?1:2.5),back:()=>stepPhoto(-1),forward:()=>stepPhoto(1),retry:()=>display(viewed)};
  for(const b of actions)b.onclick=()=>steps[b.dataset.fx]();
  view.addEventListener('keydown',e=>{
    if(!available||e.ctrlKey||e.altKey||e.metaKey)return;
    const k=e.key;
    if(['+','=','-','0'].includes(k))steps[k==='0'?'reset':k==='-'?'minus':'plus']();
    else if(k.startsWith('Arrow')){
      if(zoom>1){
        dx+=k==='ArrowLeft'?60:k==='ArrowRight'?-60:0;
        dy+=k==='ArrowUp'?60:k==='ArrowDown'?-60:0;paint();
      }else if(gallery(current).length>1&&['ArrowLeft','ArrowRight'].includes(k))stepPhoto(k==='ArrowLeft'?-1:1);
      else return;
    }else return;
    e.preventDefault();
  });
  function point(e){
    const b=pane.getBoundingClientRect();
    return {x:e.clientX-b.left-b.width/2,y:e.clientY-b.top-b.height/2};
  }
  pane.addEventListener('wheel',e=>{
    if(!available||e.ctrlKey||!e.deltaY)return;
    e.preventDefault();const p=point(e);scaleTo(zoom-Math.sign(e.deltaY)*.25,p.x,p.y);
  },{passive:false});
  let first,moved,multi,prior;
  function distance(){const [a,b]=pointers.values();return Math.max(1,Math.hypot(a.x-b.x,a.y-b.y));}
  pane.onpointerdown=e=>{
    if(!available||e.button!==0||pointers.size>=2)return;
    pane.setPointerCapture(e.pointerId);
    const p=point(e);pointers.set(e.pointerId,p);
    if(pointers.size===1){first=p;moved=multi=false;}
    else{prior=distance();multi=true;lastTap=0;}
  };
  pane.onpointermove=e=>{
    const a=pointers.get(e.pointerId);if(!a)return;
    const b=point(e);pointers.set(e.pointerId,b);
    if(pointers.size===2){
      const d=distance(),[u,v]=pointers.values();scaleTo(zoom*d/prior,(u.x+v.x)/2,(u.y+v.y)/2);prior=d;
    }else{
      moved=moved||Math.hypot(b.x-first.x,b.y-first.y)>6;
      if(zoom>1){dx+=b.x-a.x;dy+=b.y-a.y;paint();}
    }
  };
  pane.onpointerup=e=>{
    if(!pointers.delete(e.pointerId)||multi)return;
    const p=point(e);
    if(moved){
      lastTap=0;
      if(zoom===1&&Math.abs(p.x-first.x)>58&&Math.abs(p.x-first.x)>Math.abs(p.y-first.y)*1.6&&gallery(current).length>1)
        stepPhoto(p.x<first.x?1:-1);
      return;
    }
    const t=performance.now();
    if(lastTap&&t-lastTap<350){scaleTo(zoom>1?1:2.5,p.x,p.y);lastTap=0;}else lastTap=t;
  };
  pane.onlostpointercapture=pane.onpointercancel=e=>pointers.delete(e.pointerId);
  window.addEventListener('resize',()=>{if(view.open)paint();},{passive:true});

  function pin(){
    $('.fp-peek').hidden=!modal.open||$('.fp-photo').getBoundingClientRect().bottom>modal.getBoundingClientRect().top+70;
  }
  modal.addEventListener('scroll',pin,{passive:true});
  $('.fp-summary').addEventListener('scroll',pin,{passive:true});
  window.addEventListener('resize',pin,{passive:true});
  if(lam) for(const u of underlays)field('underlay').add(new Option(u.name+' · '+money(u.price),u.id));
  // Compare finishes for the same room in this tab. Never carry over paid extras or a fixed roll.
  const roomFields=lam?['area']:['width','length','stock'];
  const measure=$('.fp-measure');
  measure.onclick=()=>{
    const f=field(quote?.field||'')||field(roomFields[0]);
    f.focus({preventScroll:true});
    if(f.tagName==='INPUT')f.select();
    f.scrollIntoView({block:'center',behavior:motion()});
  };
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
      img.onerror=()=>{if(!thumbs.contains(btn))return;btn.dataset.failed='1';btn.hidden=true;thumbs.hidden=thumbs.querySelectorAll('button:not([hidden])').length<2;};
      img.onload=()=>{if(!thumbs.contains(btn))return;btn.hidden=false;thumbs.hidden=thumbs.querySelectorAll('button:not([hidden])').length<2;};
      btn.hidden=true;btn.append(img);img.src=url;
    });
    setPhoto(0);
    const specs=lam?{'Артикул':p.id,'Коллекция':collections(p).join(' / '),'Класс':p.class,'Толщина':p.thickness+' мм','Размер доски':p.size,'Досок в пачке':p.pieces,'Площадь пачки':sq(p.pack),'Фаска':p.bevel,'Влагостойкость':p.water}:p.specs;
    $('.fp-desc').textContent=lam?(p.decorPreview?'':'Фото показывает рисунок декора. Серию и толщину смотрите в таблице.') : p.description.split('Основные параметры')[0].trim();
    $('.fp-specs dl').innerHTML=Object.entries(specs).map(([k,v])=>'<div><dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd></div>').join('');
    $('.fp-specs').open=matchMedia('(min-width:821px)').matches;
    $('.fp-comment').open=false;$('.fp-comment textarea').value='';
    if(!quote?.ok)for(const key of roomFields)field(key).value=field(key).defaultValue;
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
    const size=q.ok?(lam?sq(q.area):num(q.width)+' × '+m(q.length)):'';
    measure.querySelector('small').textContent=q.ok?size+' · Изменить':'Проверить размеры';
    measure.querySelector('strong').textContent=q.ok?money(q.total):'—';
    measure.setAttribute('aria-label',q.ok?'Изменить размеры, '+size+'. Сумма расчёта '+money(q.total):q.error);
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

  const receipt=api.floorReceipt;
  let sending=false;
  async function cart(add){
    if(sending)return;
    const api=window.MDPCart,opener=document.querySelector('[data-mdp-cart-open]');
    if(!api?.add||(!api.open&&!opener)){toast('Корзина недоступна. Скопируйте расчёт и отправьте менеджеру.');return;}
    if(add){
      const q=recalc();if(!q.ok)return;
      if(q.partner && api.eggerPairVersion!==1){toast('Для парных пачек нужна обновлённая корзина. Скопируйте расчёт.');return;}
      const batch=globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,12);
      const rows=q.lines.map(line=>({...line,id:line.id+'-'+batch,...(/^EPL24[0-3]F4C[LR]$/.test(line.sku)?{eggerPairId:'f:'+batch}:{}),
        options:{...line.options,...(comment()?{'Комментарий':comment()}:{})}}));
      try{
        if(receipt){
          sending=true;
          const buy=$('#fp-modal [data-buy]');buy.disabled=true;
          const selection=()=>({key:slug+':'+current.key,options:Object.fromEntries(fields.map(f=>[f.name,f.value])),room:comment()});
          const request=selection();
          try{
            const checked=await receipt(request,q);
            if(!modal.open||JSON.stringify(request)!==JSON.stringify(selection())){toast('Параметры изменились. Проверьте расчёт.');return;}
            api.addMany(checked);
          }finally{sending=false;if(modal.open)recalc()}
        }else if(typeof api.addMany==='function')api.addMany(rows);
        else if(rows.length===1)api.add(rows[0]);
        else {toast('Для комплекта нужна обновлённая корзина. Скопируйте расчёт.');return;}
      }catch{
        toast('Не удалось сохранить расчёт целиком. Проверьте корзину или скопируйте расчёт.');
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

start(null,data,lam?window.MDPLaminateCalc:window.MDPLinoleumCalc);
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
