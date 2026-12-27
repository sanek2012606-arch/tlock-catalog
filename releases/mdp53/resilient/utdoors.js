'use strict';
MDP2.register("utdoors",async(api,target)=>{
const [products]=await api.rows([["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/catalogs/utdoors/products.json","6PMj98ULKbJsPmRMr+q1TGxwf8iSIdAtAa2nr0giYbU="]]);
;/* Розничная комплектация UTDOORS. Ширина полотна в см, погонаж и стена в мм. */
(function publishUTCalculator(target) {
  'use strict';

  // Ключ каждой позиции погонажа — ширина, значение — рубли за планку.
  const matte = {100: 595, 150: 935, 200: 1275};
  const classic = {100: 536, 120: 646, 150: 748, 200: 1054};
  const standard = {
    depth: 67, frame: 646,
    trim: {65: 340, 100: 459},
    extension: {100: 476, 120: 561, 160: 731, 215: 850}
  };
  const series = new Map([
    ['T', standard],
    ['M', standard],
    ['SOFT',          {depth: 70, frame: 825, trim: {70: 476},           extension: matte, approx: true}],
    ['ST_GRAPHITE',   {depth: 80, frame: 825, trim: {70: 476},           extension: matte}],
    ['ST_WHITE',      {depth: 70, frame: 680, trim: {70: 434, 100: 536}, extension: classic}],
    ['ST_ALU',        {depth: 80, frame: 825, trim: {70: 434},           extension: classic}],
    ['CLASSIC_WHITE', {depth: 80, frame: 825, trim: {70: 434, 100: 536}, extension: classic}],
    ['CLASSIC_COLOR', {depth: 70, frame: 680, trim: {70: 434},           extension: classic}],
    ['L_PVC', {
      depth: 70, frame: 646, trim: {70: 340}, approx: true,
      extension: {100: 476, 120: 561, 150: 731, 200: 850}
    }],
    ['L_LAM', {
      depth: 70, frame: 476, trim: {70: 241}, approx: true,
      extension: {100: 332, 120: 383, 150: 553, 200: 697}
    }]
  ]);

  function readNumber(raw, fallback) {
    if (raw === undefined) return fallback;
    if (typeof raw === 'string' && /^\s*\d+\s*$/.test(raw)) raw = Number(raw);
    return Number.isSafeInteger(raw) ? raw : null;
  }

  function options(table) {
    return Object.entries(table || {}).map(([mm, price]) => ({width: Number(mm), price}));
  }

  function info(product) {
    const hidden = Boolean(product.hidden);
    const group = hidden ? null : series.get(product.profile);
    const indicated = readNumber(product.p, null);
    const price = indicated > 0 ? indicated : null;
    const widths = [];
    if (!hidden) {
      if (product.width40) widths.push(40);
      widths.push(60, 70, 80, 90);
    }
    const casing = options(group?.trim).map(entry => ({
      ...entry, label: entry.width + ' мм'
    }));
    let manual = '';
    if (hidden) manual = 'Для скрытой двери отдельно подберём алюминиевую систему.';
    else if (!group) manual = 'Стоимость комплектующих для этой серии нужно уточнить.';
    else if (!price) manual = 'Уточните цену полотна. Стоимость комплектующих рассчитана отдельно.';

    return {
      price, hidden, manual, widths, defaultWidth: 80,
      profile: group ? product.profile : null,
      boxDepth: group?.depth ?? null,
      boxPrice: group?.frame ?? null,
      estimated: group?.approx === true,
      dobor: options(group?.extension),
      casing,
      defaultCasing: casing[0]?.width ?? null
    };
  }

  function measure(raw, spec) {
    const row = raw || {};
    const custom = Boolean(row.custom);
    const noDobor = Boolean(row.noDobor);
    const span = readNumber(row.width, spec.defaultWidth);
    const depth = readNumber(row.wall, 100);
    const faces = readNumber(row.sides, 2);
    const width = !custom && spec.widths.includes(span) ? span : null;
    const wall = depth >= 50 && depth <= 600 ? depth : null;
    const sides = [0, 1, 2].includes(faces) ? faces : null;
    const gap = wall && spec.boxDepth ? wall - spec.boxDepth : 0;
    const requiredDobor = Math.max(0, gap);
    let dobor = null;
    if (gap > 0 && !noDobor) dobor = spec.dobor.find(part => part.width >= gap) ?? null;

    let error = '';
    if (!raw || !width) error = 'Укажите нестандартный размер в комментарии.';
    else if (wall === null) error = 'Введите целое число от 50 до 600 мм для толщины стены.';
    else if (sides === null) error = 'Укажите, с каких сторон нужен наличник.';
    else if (gap > 0 && !noDobor && !dobor) error = 'Нужен добор ' + gap + ' мм под заказ.';

    let status = 'Добор не требуется.';
    if (noDobor) status = 'Выбрано без добора.';
    if (dobor) {
      const cut = gap < dobor.width ? ', подрезка до ' + gap + ' мм' : '';
      status = 'Добор ' + dobor.width + ' мм' + cut + '.';
    }
    return {
      width, wall, sides, custom, noDobor, requiredDobor, dobor, error,
      status: error || status,
      leafPrice: width ? spec.price : null
    };
  }

  function makeLines(spec, doors, casingWidth, issues) {
    const lines = [];
    function charge(label, qty, unit, detail = '') {
      if (unit && qty) lines.push({label, qty, unit, detail, sum: unit * qty});
    }
    if (spec.hidden) {
      charge('Полотно', 1, spec.price);
      return lines;
    }

    // Две стойки и половина планки на перемычку. Остатки учитываются
    // отдельно для каждого вида погонажа, одинакового по ширине.
    const sticks = qty => Math.ceil(qty * 2.5);
    const usable = doors.filter(d => d.width && d.wall && d.sides !== null &&
      (!d.error || (d.requiredDobor > 0 && !d.noDobor && !d.dobor)));
    charge('Полотно', usable.length, spec.price);
    const depth = (spec.estimated ? 'около ' : '') + spec.boxDepth + ' мм';
    charge('Коробка', sticks(usable.length), spec.boxPrice, 'Глубина ' + depth);

    const faces = usable.reduce((n, door) => n + door.sides, 0);
    if (faces) {
      const choice = spec.casing.find(c => c.width === casingWidth);
      if (choice) charge('Наличник ' + choice.label, sticks(faces), choice.price);
      else issues.push('Выберите доступную ширину наличника.');
    }

    for (const part of spec.dobor) {
      const numbers = [];
      doors.forEach((door, index) => {
        if (!door.error && door.dobor === part) numbers.push(index + 1);
      });
      const label = 'Добор ' + part.width + ' мм';
      const detail = (numbers.length > 1 ? 'Для проёмов № ' : 'Для проёма № ') + numbers.join(', ');
      charge(label, sticks(numbers.length), part.price, detail);
    }
    return lines;
  }

  const rubles = new Intl.NumberFormat('ru-RU', {
    style: 'currency', currency: 'RUB', maximumFractionDigits: 0, minimumFractionDigits: 0
  });
  const faceNames = ['без наличника', 'наличник с одной стороны', 'наличник с двух сторон'];
  const sizeText = d => d.width ? d.width + '×200 см' : 'размер по запросу';
  const displayName = product => 'UTDOORS · ' + (product.n || '').trim();
  const joinText = values => values.filter(Boolean).join('\n');

  function openingText(doors, includeSize) {
    return doors.map((door, pos) => {
      const fields = [];
      if (doors.length > 1) fields.push('№' + (pos + 1));
      if (includeSize) fields.push(sizeText(door));
      fields.push(door.wall ? 'стена ' + door.wall + ' мм' : 'толщина уточняется');
      if (door.sides !== null) fields.push(faceNames[door.sides]);
      if (includeSize && !door.error) fields.push(door.status);
      if (!includeSize && door.noDobor) fields.push('без добора');
      if (!includeSize && door.dobor) fields.push('добор ' + door.dobor.width + ' мм');
      return fields.join(', ');
    });
  }

  const offerNote='Условия акции «Третья дверь в подарок» уточняет менеджер. Сумма без скидки.';
  function writeText(product, result, note) {
    const list = result.lines.map(row => row.label + ' × ' + row.qty);
    const receipt = result.lines.map((row, i) => {
      const tail = row.detail ? ' (' + row.detail + ')' : '';
      return list[i] + ' · ' + rubles.format(row.sum) + tail;
    });
    const details = openingText(result.doors, true);
    const amount = result.ok ? 'Итого ' + rubles.format(result.total) : 'Комплект по запросу.';
    const comment = note && 'Комментарий · ' + note;
    const offer=result.doors.length>=3?offerNote:null;
    const composition = list.join(' | ');
    result.summary = joinText([
      displayName(product), product.c, ...details, ...receipt, ...result.issues, offer,
      amount, comment, 'Фурнитуру, доставку и монтаж рассчитаем отдельно.'
    ]);
    result.short = joinText([
      ...details, product.hidden ? receipt[0] : composition, ...result.issues, offer, amount, comment
    ]);
    return composition;
  }

  function toCart(product, result, comment, composition, casingWidth) {
    const sku = 'UTD-' + String(product.id).toUpperCase();
    const doors = result.doors;
    const options = {};
    options[doors.length > 1 ? 'Проёмы' : 'Проём'] = openingText(doors, false).join(' | ');
    options['Состав'] = composition;
    if(doors.length>=3)options['Акция UTDOORS']=offerNote;
    if(['784140c8','4478145f'].includes(product.id)) options['Фотография']='Общая для двух отделок. Запросите фактуру по артикулу.';
    if (comment) options['Комментарий'] = comment;

    // Один и тот же комплект узнаётся независимо от формата ввода чисел.
    const dimensions = doors.map(d => [
      d.width, d.wall, d.sides, Number(d.noDobor)
    ].join('.')).join('-');
    const trim = doors.some(d => d.sides !== 0) ? casingWidth : 0;
    const noteTag = Array.from(comment, c => c.codePointAt(0).toString(36)).join('.');
    const id = ['ut2', sku, result.total, trim, dimensions, noteTag].join('_');
    return {
      sku, id, options, title: displayName(product), category: 'Межкомнатные двери',
      image: product.i, size: doors.map(sizeText).join(', '),
      description: result.summary, price: result.total,
      pricePending: false, quantity: 1, unit: 'компл.'
    };
  }

  function calculate(product, settings = {}) {
    const spec = info(product);
    const casingWidth = readNumber(settings.casingWidth, spec.defaultCasing);
    const input = settings.doors === undefined ? [{}] : settings.doors;
    const doors = spec.hidden || !Array.isArray(input) ? [] : Array.from(input, raw => measure(raw, spec));
    const issues = [];
    if (spec.manual) issues.push(spec.manual);
    if (!product.id || !String(product.n || '').trim()) issues.push('Уточните модель двери.');
    if (!doors.length && !spec.hidden) issues.push('Добавьте проём.');
    doors.forEach((door, pos) => {
      if (door.error) issues.push('Проём ' + (pos + 1) + '. ' + door.error);
    });
    const lines = makeLines(spec, doors, casingWidth, issues);
    const subtotal = lines.reduce((value, row) => value + row.sum, 0);
    if (!subtotal && !issues.length) issues.push('Расчёт нужно согласовать с менеджером.');
    const ok = issues.length === 0;
    const result = {
      doors, lines, issues, ok, error: issues.join(' '),
      partial: subtotal || null, total: ok ? subtotal : null, cartItem: null
    };
    const note = String(settings.note ?? '').trim();
    const composition = writeText(product, result, note);
    if (ok) result.cartItem = toCart(product, result, note, composition, casingWidth);
    return result;
  }

  target.UTCalc = {info, calculate};
})(window);
;
;/* ALBERO и UTDOORS. Узлы графа выбора — только артикулы текущего каталога. */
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
;

 function render(root, products) {

 root.dataset.ready='1';
 const syncHeader=()=>document.dispatchEvent(new CustomEvent('mdp:cart:visibility',{detail:{open:!!document.querySelector('[data-mdp-cart-modal].open')}}));
 document.addEventListener('close',e=>{if(e.target?.matches?.('#utdoors6 dialog,dialog#fg-chat'))syncHeader()},true);
 document.getElementById('fg-chat')?.classList.add('ut-dialog');
 const $=(s,r=root)=>r.querySelector(s),all=(s,r=root)=>Array.from(r.querySelectorAll(s));
 const make=(tag,cls='',str='')=>{let e=document.createElement(tag);if(cls)e.className=cls;e.textContent=str;return e};
 const icon=n=>'<svg aria-hidden="true"><use href="#ui6-'+n+'"></use></svg>';
 const num=new Intl.NumberFormat('ru-RU'),rub=n=>n>0?num.format(n)+' ₽':'По запросу';
 const count=$('#ut-count'),grid=$('#ut-grid'),sort=$('#ut-sort'),query=$('#ut-search'),page=$('#ut-page'),saved=$('.ut6-saved'),reset=$('.ut6-reset');
 const calc = window.UTCalc;
 const modal=$('#ut-modal'),contact=$('#ut6-contact'),view=$('#ut6-view'),panel=$('#ut-door-calc'),rows=$('#ut6-doors'),box=$('#ut6-box'),casing=$('#ut6-case'),mode=$('#ut-mode'),note=$('#ut6-note');
 let current,info,result,toastId;
 const normalize = s => String(s).toLowerCase().replace(/ё/g,'е')
   .replace(/[^a-zа-я0-9]+/g,' ')
   .replace(/(^| )([mмtт]) *(?=\d)/g,(_,gap,ch)=>gap+('мm'.includes(ch)?'м':'т'))
   .replace(/(^| )серия ([mt])(?= |$)/g,(_,gap,ch)=>gap+'серия '+(ch==='m'?'м':'т')).trim();
 const items = products.map((p,i) => ({
   p,i,id:p.id,searchId:normalize(p.id),model:p.model,detail:p.detail,series:p.c,coat:p.coat,color:p.color,design:p.design,price:p.p,
   q:normalize(['UTDOORS',p.model,p.n,p.c,p.coat,p.detail,p.s,p.d].join(' '))
 }));
 const byId=new Map(items.map(v=>[v.id,v]));
 if(byId.size!==products.length)throw Error("UTDOORS · повтор артикула");
 window.UTDOORS_PRODUCTS=products;
 const storage='mdpUTDoorsFavorites_v1';

 function readFav(){try{return new Set(JSON.parse(localStorage.getItem(storage)||'[]').filter(x=>byId.has(x)))}catch{return new Set()}}
 let fav=readFav(),only=false,list=[],pageNo=0;
 const collator = new Intl.Collator('ru',{numeric:true});
 const prices = dir => (a,b) => a.price && b.price ? dir*(a.price-b.price) : Number(!a.price)-Number(!b.price);
 const orders={'':(a,b)=>a.i-b.i,cheap:prices(1),expensive:prices(-1),name:(a,b)=>collator.compare(a.p.n,b.p.n)};


 const filters=['series','coat','color','design'].map((key,i)=>{
  const control=$('#ut-'+(i===3?'type':key));
  for(let v of Array.from(new Set(items.map(x=>x[key]).filter(Boolean))).sort(collator.compare))control.add(new Option(v,v));
  control.onchange=filter;return {control,key}
 });
 function toast(str,parent=modal.open?modal:root){
  $('.ut6-toast')?.remove();clearTimeout(toastId);
  let t=make('div','ut6-toast',str);t.setAttribute('role','status');parent.append(t);toastId=setTimeout(()=>t.remove(),3000);
 }
 // Два разных артикула имеют одну исходную иллюстрацию. Не подменяем фактуры.
 const verifyFactory=id=>['eaf527a3','f79afd7a','90635235','31a5fa6e'].includes(id);
 function sharedPhoto(id){return id==='784140c8'||id==='4478145f'}
 function picture(im,p){
  im.alt=p.n+(sharedPhoto(p.id)?' · общая иллюстрация двух отделок':'');im.hidden=false;
  im.parentElement.querySelector('.ut-failed')?.remove();
  im.onerror=()=>{
   im.hidden=true;im.after(make('span','ut-failed ut6-sub','Фото недоступно'))
  };
  im.src=p.i;
 }
 function syncFav(){
  variants.sync();
  saved.setAttribute('aria-pressed',String(only));$('span',saved).textContent=fav.size;
  all('.ut6-fav').forEach(b=>b.setAttribute('aria-pressed',String(fav.has(b.dataset.id))))
 }
 function favorite(id){
   if(fav.has(id))fav.delete(id);else fav.add(id);
   try{localStorage.setItem(storage,JSON.stringify([...fav]))}catch{toast('Избранное доступно до обновления страницы.')}
   if(only)filter(false);else syncFav();
 }
 function card(item){
  const {p,id,price,model,detail}=item;
  const wrap=make('article'),tile=make('button','ut6-tile'),star=make('button','ut6-fav'),chat=make('button','ut-chat');
  const stage=make('span','ut6-stage'),im=make('img'),action=make('span','ut6-cta');
  im.loading='lazy';im.decoding='async';stage.append(im);picture(im,p);
  if(sharedPhoto(id))stage.append(make('span','ut6-stock','Общее фото'));
  else if(p.s==="В наличии")stage.append(make('span','ut6-stock',p.s));
  action.innerHTML=(calc.info(p).manual?'Подробнее':'Рассчитать')+icon('next');
  const reverse=model==='Скрытая дверь Reverse';
  const displaySeries=item.series.length>20?item.series.replace(/^Серия /,''):item.series;
  tile.append(stage,make('span','ut6-series',displaySeries),make('span','ut6-name',reverse?'Скрытая дверь':model),make('span','ut-tone',reverse?'Reverse · '+detail:detail),make('span','ut6-price',rub(price)),action);
  tile.dataset.id=id;tile.setAttribute('aria-label',p.n+' · '+rub(price)+' за полотно. '+(sharedPhoto(id)?'Общее фото двух отделок. ':'')+'Открыть карточку');
  tile.onclick=()=>openDoor(item);
  star.dataset.id=id;star.innerHTML=icon('heart');star.setAttribute('aria-label','Избранное · '+p.n);
  star.onclick=()=>favorite(id);
  chat.type='button';chat.title='Написать';chat.setAttribute('aria-haspopup','dialog');chat.setAttribute('aria-controls','ut6-contact');
  chat.innerHTML=icon('chat');chat.setAttribute('aria-label','Написать о модели '+p.n);
  chat.onclick=()=>talk(item,false);
  wrap.append(tile,star,chat);return wrap
 }
 const per=16;
 function draw(){
  grid.replaceChildren();
  const last=Math.max(0,Math.ceil(list.length/per)-1);
  pageNo=Math.max(0,Math.min(last,pageNo));
  let batch=list.slice(pageNo*per,(pageNo+1)*per);
  if(!batch.length)grid.append(make('div','ut6-empty',only&&!fav.size?'Нажмите на сердечко, чтобы сохранить дверь.':'Нет совпадений. Попробуйте снять фильтры.'));
  else grid.append(...batch.map(card));
  $('.ut6-tail').hidden=last===0;
  page.replaceChildren(...Array.from({length:last+1},(_,i)=>new Option((i+1)+' из '+(last+1),i)));
  page.value=String(pageNo);$('#ut-prev').disabled=!pageNo;$('#ut-next').disabled=pageNo===last;
  syncFav();
 }
 function filter(restart=true){
  if(restart!==false)pageNo=0;
  const applied=$('#ut-applied');
  applied.textContent=filters.filter(f=>f.control.value).map(f=>f.control.value).join(' · ');
  applied.hidden=!applied.textContent;
  const term=normalize(query.value).replace(/(^| )молдинг(?= |$)/g,'$1molding').replace(/(^| )ют ?дорс(?= |$)/g,'$1utdoors'),words=term.split(' ');
  const required = {stock:'В наличии',request:'Уточнить наличие'}[sort.value];
  list=items.filter(x=>(!required||x.p.s===required)&&(!only||fav.has(x.id))&&filters.every(({control,key})=>!control.value||x[key]===control.value)&&(term==='utd '+x.searchId||term===x.searchId||words.every(w=>/^(?:[мт])?\d+$/.test(w)?x.q.split(' ').includes(w):x.q.includes(w))));
  list.sort(orders[sort.value]||orders['']);
  reset.hidden=!(only||query.value||sort.value||filters.some(f=>f.control.value));
  count.textContent=(only?'В избранном ':'Найдено ')+list.length;
  draw()
 }
 function move(pageIndex){
  pageNo=pageIndex;draw();
  $('#mdp-interior-products').scrollIntoView({block:'start'});$('.ut6-tile')?.focus({preventScroll:true})
 }
 page.onchange=()=>move(+page.value);$('#ut-prev').onclick=()=>move(pageNo-1);$('#ut-next').onclick=()=>move(pageNo+1);
 saved.onclick=()=>{only=!only;filter()};
 query.oninput=sort.onchange=filter;
 reset.onclick=()=>{filters.forEach(f=>f.control.value='');only=false;sort.value=query.value='';filter()};
 window.addEventListener('storage',e=>{if(e.key===storage||e.key===null){fav=readFav();if(only)filter(false);else syncFav()}});
 function show(dialog){if(!dialog.open)dialog.showModal();dialog.scrollTop=0;syncHeader()}
 for(const d of [modal,contact,view]){
  $('[data-exit]',d).onclick=()=>d.close();
  d.addEventListener('click',e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()})
 }
 window.addEventListener('pagehide',()=>[view,contact,modal].forEach(d=>{if(d.open)d.close()}));
 const link=x=>'https://magazin-dveri-i-pola.ru/utdoors?utdoor='+encodeURIComponent(x.id);
 async function copy(s,target){
  try{await navigator.clipboard.writeText(s);toast('Скопировано',target);return}catch{}
  const field=make('textarea');field.readOnly=true;field.value=s;field.style.cssText='position:fixed;inset:0;opacity:0';target.append(field);
  field.select();let ok=false;
  try{ok=document.execCommand('copy')}catch{}
  field.remove();
  if(ok){toast('Скопировано',target);return}
  $('textarea',contact).value=s;$('details',contact).open=true;show(contact);$('textarea',contact).select();toast('Текст выделен для ручного копирования.',contact);
 }
 const variants=window.MDPInteriorOptions.mount({
   root,brand:'utdoors',products,open:(id,keep)=>openDoor(byId.get(id),keep),
   toggle:favorite,has:id=>fav.has(id),format:rub,url:id=>link(byId.get(id))
 });
 function prepareChat(x,quote=true){
  const brief='Здравствуйте, Александр! Меня интересует дверь UTDOORS '+x.model+' · '+x.detail+'.\nАртикул магазина · UTD-'+x.id.toUpperCase()+'\n'+link(x);
  const message=brief+(verifyFactory(x.id)?'\nПодтвердите, пожалуйста, фабрику и систему по указанному артикулу.':'')+(sharedPhoto(x.id)?'\nПришлите, пожалуйста, фото фактуры «'+x.p.color+'» крупным планом.':'')+(quote?'\n\n'+result.summary:'\nПодскажите, пожалуйста, цену и срок поставки.');
  const base='https://t.me/Van_Aleksandr_Z?text=',short=quote?brief+'\n'+result.short:message;
  const draft=(base+encodeURIComponent(message)).length<1950?message:short;
  const full=(base+encodeURIComponent(draft)).length<1950;
  $('#ut6-tg').href=base+encodeURIComponent(full?draft:brief);
  $('.ut6-sub',contact).textContent=full?'В Telegram откроется черновик сообщения. Для MAX и ВКонтакте скопируйте текст и вставьте в чат.':'В Telegram откроется короткое сообщение с моделью. Скопируйте полный расчёт и вставьте в чат.';
  $('textarea',contact).value=message;$('details',contact).open=false;
 }
 function talk(x,quote=true){prepareChat(x,quote);show(contact)}
 $('[data-copy]',contact).onclick=()=>copy($('textarea',contact).value,contact);
 $('[data-copy]',panel).onclick=()=>{prepareChat(current);copy(result.summary+'\nАртикул магазина · UTD-'+current.id.toUpperCase()+'\n'+link(current),modal)};
 $('[data-share]').onclick=()=>{prepareChat(current);copy(link(current),modal)};
 all('[data-talk]',modal).forEach(b=>b.onclick=()=>talk(current));
 const peek=$('.ut-peek'),pin=$('.ut-pin'),summary=$('.ut6-summary'),photo=$('.ut6-photo'),mobile=matchMedia('(max-width:820px)');
 function updatePhoto(){
  if(!modal.open)return;
  const edge=modal.getBoundingClientRect().top+(innerHeight<=450?66:92);
  const hidden=photo.getBoundingClientRect().bottom>edge;
  if(peek.hidden!==hidden)peek.hidden=hidden;
 }
 function layoutPhoto(){
  if(mobile.matches){if(pin.parentNode!==modal)modal.insertBefore(pin,$('.ut6-sheet'))}else if(pin.parentNode!==summary)summary.prepend(pin);
  updatePhoto()
 }
 layoutPhoto();
 for(const target of [summary,modal])target.addEventListener('scroll',updatePhoto,{passive:true});
 window.addEventListener('resize',layoutPhoto,{passive:true});
 if(window.ResizeObserver)new ResizeObserver(updatePhoto).observe(photo);
 peek.onclick=photo.onclick=()=>{picture($('img',view),current.p);show(view)};
 $('[data-cart]').onclick=()=>{if(!window.MDPCart?.open)return toast('Корзина недоступна. Напишите Александру.');modal.close();window.MDPCart.open()};
 function add(keep) {
 const row=$('#ut6-row').content.firstElementChild.cloneNode(true);
 const field=key=>$('[data-field='+key+']',row);
 const sizes=field('width');
 for (const w of info.widths) sizes.add(new Option(w+' × 200 см',w));
 if (keep && !info.widths.includes(Number(keep.width))) {
   sizes.add(new Option('Уточнить размер', ''));
   keep.width='';
 }
 sizes.value=String(keep?.width ?? info.defaultWidth);
 if (keep) {
   field('wall').value=keep.wall;
   field('sides').value=keep.sides;
   for (const k of ['custom','noDobor']) field(k).checked=!!keep[k];
 }
 $('[data-delete]',row).onclick=()=>{if(rows.children.length>1){row.remove();update()}};
 rows.append(row);
 return row;
}
function snapshot(raw=false) {
 const kit=!raw&&mode.value==='kit';
 return {
   casingWidth:kit?info.defaultCasing:casing.value,
   note:note.value.trim().replace(/[\uD800-\uDFFF]/gu,'�'),
   doors:Array.from(rows.children,row=>{
     const door={};
     for(const el of all('[data-field]',row)) door[el.dataset.field]=el.type==='checkbox'?el.checked:el.value;
     if(kit)door.sides=2;
     return door;
   })
 };
}
function manualItem(quote){
 if(quote.ok || !info.manual || (!info.hidden&&(!quote.doors.length || quote.doors.length>12 ||
    quote.doors.some(d=>d.error||d.custom||d.wall==null||!d.width))))return null;
 const p=current.p,sku='UTD-'+p.id.toUpperCase(),key='utdoors:'+sku;
 const params={},options={'Уточнить':quote.error};
 if(!info.hidden){
    const leaf=mode.value==='leaf';
    params.mode=mode.value;
    if(leaf)params.casingWidth=casing.value;
    params.doors=quote.doors.map(d=>({width:String(d.width),wall:d.wall,custom:false,noDobor:d.noDobor,...(leaf?{sides:String(d.sides)}:{})}));
    options['Комплектация']=leaf?'По отдельным позициям':'Стандартный комплект';
    options['Проёмы']=quote.doors.map((d,i)=>['№'+(i+1),d.width+'×200 см','стена '+d.wall+' мм',
      ['без наличника','наличник с одной стороны','наличник с двух сторон'][d.sides],d.noDobor&&'без добора'].filter(Boolean).join(' · ')).join(' | ');
    if(quote.lines.length)options['Состав']=quote.lines.map(x=>x.label+' × '+x.qty).join(' | ');
    if(quote.doors.length>=3)options['Акция UTDOORS']='Условия акции «Третья дверь в подарок» уточняет менеджер. Сумма без скидки.';
 }
 if(verifyFactory(current.id))options['Сверить перед заказом']='Фабрика и скрытая система по артикулу UTD-'+current.id.toUpperCase();
 if(note.value.trim())options['Комментарий']=note.value.trim();
 return {id:key+'-request',sku,title:'UTDOORS · '+p.n,category:'Межкомнатные двери',
   unit:'компл.',quantity:1,price:0,pricePending:true,image:p.i,options,
   description:quote.summary,selection:{key,options:params}};
}
function update() {
 const kit=mode.value==='kit', hidden=info.hidden;
 const v=result=calc.calculate(current.p,snapshot());
 $('.ut6-trim').hidden=hidden||kit;
 $('.ut6-guide:not(.ut6-shared)').textContent=hidden?(verifyFactory(current.id)?'UTDOORS · UTD-'+current.id.toUpperCase()+'. Фотография также встречается у ALBERO. Уточните фабрику и скрытую систему по полному артикулу.':'Для скрытой двери систему подбираем индивидуально.'):
   (kit?'В комплект входят полотно, коробка и наличник с двух сторон. Доборы зависят от толщины стены.':
    'Выберите размеры каждого проёма, количество сторон и ширину наличника.')+
    (info.estimated?' Для расчёта принята ориентировочная глубина коробки '+info.boxDepth+' мм.':'');
 for(const sel of [box,casing])sel.nextElementSibling.textContent=sel.selectedOptions[0]?.textContent.split(' · ').slice(1).join(' · ')||'';
 v.doors.forEach((d,i)=>{
   const row=rows.children[i];
   $('b',row).textContent='Проём '+(i+1);
   $('[data-delete]',row).hidden=v.doors.length===1;
   $('[data-field=width]',row).disabled=d.custom;
   $('.ut-sides',row).hidden=kit;
   $('.ut6-hint',row).textContent=(d.leafPrice?'Полотно '+rub(d.leafPrice)+' · ':'')+(d.status||d.error);
 });
 const lines=$('.ut6-lines');
 lines.replaceChildren();
 for(const x of v.lines){
   const line=make('p');
   line.append(make('span','',x.label+' × '+x.qty),make('b','',rub(x.sum)));lines.append(line);
   if(x.detail)lines.append(make('small','',x.detail));
 }
 lines.hidden=hidden||!v.lines.length;
 const warn=$('.ut6-warning');
 warn.hidden=v.ok||hidden;warn.textContent=v.error;
 let offer=$('.ut6-offer-note');
 if(!offer){offer=make('p','ut6-offer-note');offer.style.cssText='font-size:14px;line-height:1.45;margin:12px 0';warn.after(offer)}
 offer.hidden=v.doors.length<3;offer.textContent=offer.hidden?'':'Условия акции «Третья дверь в подарок» уточняет менеджер. Сумма без скидки.';
 $('.ut6-buy small').textContent=v.ok?'Итого за заказ':'Стоимость комплекта';
 $('.ut6-buy strong').textContent=rub(v.total);
 $('[data-buy]').innerHTML=(v.ok||manualItem(v))?icon('bag')+'В корзину':'Уточнить';
 const ref=v.doors[0];
 $('.ut6-cost b').textContent=rub(hidden?info.price:ref?.leafPrice);
 $('.ut6-cost span').textContent=ref?.custom?'нестандартный размер':'за полотно'+(v.doors.length>1?' · проём 1':'');
}
function openDoor(item,change=false) {
 const keep=change?snapshot(true):null;
 current=item;
 const p=item.p;
 info=calc.info(p);
 picture($('#ut-modal-img'),p);
 picture($('img',peek),p);
 $('b',peek).textContent=item.model;
 $('small',peek).textContent=item.detail;
 peek.setAttribute('aria-label','Увеличить фото · '+p.n);
 $('#ut-modal-name').textContent=item.model;
 $('#ut-modal-cat').textContent='UTDOORS · '+p.c;
 $('#ut-modal-status').textContent=item.detail;
 variants.update(item.id);
 if(sharedPhoto(p.id)){
   const box=$('.io-options'),notice=make('p','ut6-guide ut6-shared','Выбрано «'+p.color+'» · UTD-'+item.id.toUpperCase()+'. Снимок общий для белого ясеня и белой шагрени. Перед заказом уточните фактуру.');
   const ask=make('button','io-choice','Запросить фото фактуры');
   ask.type='button';
   ask.onclick=()=>talk(current,false);
   box.prepend(notice,ask);
 }
 const specs=$('#ut-spec');
 if(!change)specs.open=false;
 $('#ut-modal-desc').textContent=p.d||'';
 const dl=$('dl',specs);dl.replaceChildren();
 for (const [label,text] of [['Наличие',p.s],['Покрытие',p.coat],['Цвет',p.color],['Исполнение',p.design]]) {
    if(text)dl.append(make('dt','',label),make('dd','',text));
 }
 const hidden=info.hidden;
 $('h3',panel).textContent=hidden?'Скрытая дверь':'Расчёт комплекта';
 mode.parentElement.hidden=hidden;
 $('[data-add]').hidden=rows.hidden=hidden;
 if(!change){mode.value='kit';note.value='';$('.ut6-comment').open=false}
 box.replaceChildren(new Option(rub(info.boxPrice)+' · '+(info.estimated?'около ':'')+info.boxDepth+' мм','frame'));
 casing.replaceChildren(...info.casing.map(x=>new Option(rub(x.price)+' · '+x.label,x.width)));
 casing.value=String(info.casing.find(x=>x.width===Number(keep?.casingWidth))?.width??info.defaultCasing);
 rows.replaceChildren();
 if(!hidden){if(keep)keep.doors.forEach(add);else add()}
 update();
 if(!change){peek.hidden=true;show(modal);panel.scrollTop=summary.scrollTop=0;updatePhoto()}
 else updatePhoto();
}
$('[data-add]').onclick=()=>{const r=add();update();r.scrollIntoView({block:'center'});$('[data-field=width]',r).focus({preventScroll:true})};
panel.oninput=update;panel.onchange=e=>{if(e.target.dataset.field==='custom'&&e.target.checked)$('.ut6-comment').open=true;update()};
$('[data-buy]').onclick=()=>{
 update();if(!modal.open)return;
 const item=result.ok?result.cartItem:manualItem(result);
 if(!item){talk(current);return}
 if(!window.MDPCart?.add){toast('Корзина недоступна. Скопируйте расчёт или напишите Александру.');return}
 try{if(window.MDPCart.add(item)===false)throw Error()}catch{toast('Не удалось добавить. Скопируйте расчёт или напишите Александру.');return}
 modal.close();if(window.MDPCart.open)window.MDPCart.open();else toast('Комплект в корзине');
};

 filter();
 const item=byId.get(new URLSearchParams(location.search).get('utdoor'));
 if(item)openDoor(item);
 else if(location.hash==='#mdp-interior-products')$('#mdp-interior-products').scrollIntoView();

 }

async function start(){
   if (!Array.isArray(products) || !products.length || !window.UTCalc ||
     products.some(p => !p.id || !p.n || !p.model || !p.i.startsWith('https://') ||
       !(p.p === null || (Number.isSafeInteger(p.p) && p.p > 0)))) throw new Error('UTDOORS · данные');
const root=api.mount(target,"<div id=\"interior-doors-catalog\"><div id=\"utdoors6\" class=\"utx\">\n<svg style=\"position:absolute;width:0;height:0\" aria-hidden=\"true\"><symbol viewBox=\"0 0 24 24\" id=\"ui6-chat\"><path d=\"M19 3a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-6 4V5a2 2 0 0 1 2-2ZM8 9h8m-8 4h5\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"ui6-phone\"><path d=\"M7.5 3h-3A1.5 1.5 0 0 0 3 4.7 18 18 0 0 0 19.3 21a1.5 1.5 0 0 0 1.7-1.5v-3L16 14l-2.1 2.1A15 15 0 0 1 8 10.2L10 8 7.5 3Z\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"ui6-down\"><path d=\"M12 4v16m7-7-7 7-7-7\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"ui6-go\"><path d=\"M5 19 19 5M5 5h14v14\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"ui6-close\"><path d=\"M5 5l14 14M19 5 5 19\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"ui6-copy\"><path d=\"M9 9h12v12H9zM5 15H3V3h12v2\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"ui6-bag\"><path d=\"M4 8h16l1 13H3L4 8Zm4 2V6a4 4 0 0 1 8 0v4\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"ui6-link\"><path d=\"M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2m3 6a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"ui6-heart\"><path d=\"M12 21 3.8 13A6 6 0 1 1 12 4.8 6 6 0 1 1 20.2 13Z\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"ui6-plus\"><path d=\"M12 4v16M4 12h16\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"ui6-trash\"><path d=\"M3 6h18M6 6l1 15h10l1-15M9 6V3h6v3m-5 5v5m4-5v5\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"ui6-zoom\"><path d=\"M4 10V4h6m4 0h6v6m-16 4v6h6m4 0h6v-6\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"ui6-next\"><path d=\"M4 12h16m-7-7 7 7-7 7\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"ui6-search\"><path d=\"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6\"/></symbol></svg>\n<section class=\"ut6-hero\"></section>\n<section id=\"mdp-interior-products\" class=\"ut6-wrap\" aria-labelledby=\"ut6-title\">\n<div class=\"ut6-top\"><div><p class=\"ut6-k\">Восемь серий</p><h2 id=\"ut6-title\">Каталог UTDOORS</h2></div>\n<nav aria-label=\"Производители дверей\"><a href=\"https://magazin-dveri-i-pola.ru/albero\">ALBERO <svg aria-hidden=\"true\"><use href=\"#ui6-go\"></use></svg></a><a aria-current=\"page\" href=\"#mdp-interior-products\">UTDOORS</a><a href=\"https://magazin-dveri-i-pola.ru/vfd\">ВФД <svg aria-hidden=\"true\"><use href=\"#ui6-go\"></use></svg></a></nav></div>\n<div class=\"ut6-tools\">\n<label class=\"ut6-search\"><svg aria-hidden=\"true\"><use href=\"#ui6-search\"></use></svg><input id=\"ut-search\" aria-label=\"Поиск по названию или отделке\" type=\"search\" placeholder=\"Модель или цвет\" autocomplete=\"off\"></label>\n<select id=\"ut-series\" aria-label=\"Серия\"><option value=\"\">Все серии</option></select>\n<select id=\"ut-coat\" aria-label=\"Покрытие\"><option value=\"\">Покрытие</option></select>\n<select id=\"ut-color\" aria-label=\"Цвет полотна\"><option value=\"\">Цвет</option></select>\n<select id=\"ut-type\" aria-label=\"Стекло или декор\"><option value=\"\">Исполнение</option></select>\n<button class=\"ut6-saved\" aria-pressed=\"false\" aria-label=\"Избранное\" title=\"Избранное\"><svg aria-hidden=\"true\"><use href=\"#ui6-heart\"></use></svg><span>0</span></button>\n</div>\n<div class=\"ut6-meta\"><div><span id=\"ut-count\" role=\"status\">Загружаем каталог…</span></div>\n<button class=\"ut6-quiet ut6-reset\" hidden>Сбросить <svg aria-hidden=\"true\"><use href=\"#ui6-close\"></use></svg></button>\n<select aria-label=\"Сортировка\" id=\"ut-sort\"><option value=\"\">Рекомендуем</option><option value=\"stock\">В наличии</option><option value=\"request\">Уточнить наличие</option><option value=\"cheap\">Сначала дешевле</option><option value=\"expensive\">Сначала дороже</option><option value=\"name\">По названию</option></select></div>\n<p id=\"ut-applied\" hidden></p><div id=\"ut-grid\"></div>\n<div class=\"ut6-tail\" hidden><div class=\"ut-page\"><button class=\"ut6-btn ut6-dark\" id=\"ut-prev\" aria-label=\"Предыдущая страница\"><svg aria-hidden=\"true\"><use href=\"#ui6-next\"></use></svg></button><select aria-label=\"Страница каталога\" id=\"ut-page\"></select><button class=\"ut6-btn ut6-dark\" id=\"ut-next\" aria-label=\"Следующая страница\"><svg aria-hidden=\"true\"><use href=\"#ui6-next\"></use></svg></button></div><a class=\"ut6-quiet\" href=\"#mdp-interior-products\">К фильтрам <svg aria-hidden=\"true\"><use href=\"#ui6-down\"></use></svg></a></div>\n<noscript>Включите JavaScript или <a href=\"tel:+79168371959\">позвоните Александру</a>.</noscript>\n</section>\n<dialog class=\"ut-dialog\" id=\"ut-modal\" aria-labelledby=\"ut-modal-name\">\n<button class=\"ut6-x\" aria-label=\"Закрыть карточку\" autofocus data-exit><svg aria-hidden=\"true\"><use href=\"#ui6-close\"></use></svg></button>\n<div class=\"ut-pin\"><button type=\"button\" class=\"ut-peek\" aria-label=\"Увеличить фото выбранной двери\" hidden><img alt=\"\"><span><b></b><small></small></span><svg aria-hidden=\"true\"><use href=\"#ui6-zoom\"></use></svg></button></div><div class=\"ut6-sheet\"><div class=\"ut6-summary\">\n<button class=\"ut6-photo\" aria-label=\"Увеличить фотографию\"><img id=\"ut-modal-img\" alt=\"\"><i><svg aria-hidden=\"true\"><use href=\"#ui6-zoom\"></use></svg></i></button>\n<div class=\"ut6-info\"><p id=\"ut-modal-cat\" class=\"ut6-k\"></p><h2 id=\"ut-modal-name\"></h2>\n<p id=\"ut-modal-status\"></p><div class=\"ut6-cost\"><b></b> <span>за полотно</span></div><div class=\"io-line\"><span class=\"io-code\" id=\"ut-code\" aria-live=\"polite\"></span><button type=\"button\" class=\"io-like\" id=\"ut-like\" title=\"Избранное\"><svg aria-hidden=\"true\"><use href=\"#ui6-heart\"></use></svg></button></div>\n<div class=\"io-options\" id=\"ut-options\"></div>\n<details id=\"ut-spec\"><summary>Характеристики</summary><p id=\"ut-modal-desc\"></p><dl></dl></details>\n<div class=\"ut6-inline\"><button class=\"ut6-quiet\" data-share><svg aria-hidden=\"true\"><use href=\"#ui6-link\"></use></svg> Ссылка</button><a class=\"ut6-quiet\" href=\"tel:+79168371959\"><svg aria-hidden=\"true\"><use href=\"#ui6-phone\"></use></svg> Позвонить</a><button class=\"ut6-quiet\" data-talk><svg aria-hidden=\"true\"><use href=\"#ui6-chat\"></use></svg> Написать</button></div></div>\n</div>\n<section id=\"ut-door-calc\"><h3>Расчёт комплекта</h3>\n<label class=\"ut-mode\">Комплектация<select id=\"ut-mode\"><option value=\"kit\">Стандартный комплект</option><option value=\"leaf\">По отдельным позициям</option></select></label>\n<p class=\"ut6-guide\"></p>\n<div id=\"ut6-doors\"></div>\n<button class=\"ut6-btn ut6-more\" data-add><svg aria-hidden=\"true\"><use href=\"#ui6-plus\"></use></svg> Добавить проём</button>\n<div class=\"ut6-trim\">\n<label>Коробка<select id=\"ut6-box\"></select><small></small></label>\n<label>Наличник<select id=\"ut6-case\"></select><small></small></label>\n<p class=\"ut6-sub\">Цена указана за одну планку. На один проём уходит 2,5 планки коробки. Количество округляется вверх для всего заказа.</p></div>\n<div class=\"ut6-lines\"></div><p class=\"ut6-warning\" role=\"status\" hidden></p>\n<details class=\"ut6-comment\"><summary>Комментарий к расчёту</summary><textarea id=\"ut6-note\" placeholder=\"Размеры, цвет или пожелания по заказу\" aria-label=\"Комментарий к расчёту\" maxlength=\"500\"></textarea></details>\n<p class=\"ut6-sub\">В сумму входят только указанные позиции. Доставка и монтаж рассчитываются отдельно.</p>\n<div class=\"ut6-inline\"><button class=\"ut6-quiet\" data-copy><svg aria-hidden=\"true\"><use href=\"#ui6-copy\"></use></svg> Скопировать</button><button class=\"ut6-quiet\" data-talk><svg aria-hidden=\"true\"><use href=\"#ui6-chat\"></use></svg> Обсудить</button><button class=\"ut6-quiet\" data-cart><svg aria-hidden=\"true\"><use href=\"#ui6-bag\"></use></svg> Корзина</button></div>\n<div class=\"io-other\" hidden></div>\n<div class=\"ut6-buy\"><div aria-live=\"polite\"><small>Итого</small><strong></strong></div><button class=\"ut6-btn ut6-gold\" data-buy><svg aria-hidden=\"true\"><use href=\"#ui6-bag\"></use></svg> В корзину</button></div>\n</section></div></dialog>\n<template id=\"ut6-row\"><fieldset>\n<div class=\"ut6-pair\"><b></b><button aria-label=\"Удалить проём\" class=\"ut6-quiet\" data-delete><svg aria-hidden=\"true\"><use href=\"#ui6-trash\"></use></svg> Удалить</button></div>\n<div class=\"ut6-fields\">\n<label>Полотно<select data-field=\"width\"></select></label>\n<label>Толщина стены, мм<input type=\"number\" min=\"50\" max=\"600\" inputmode=\"numeric\" step=\"1\" data-field=\"wall\" value=\"100\"></label>\n<label class=\"ut-sides\">Наличник<select data-field=\"sides\"><option value=\"2\">С двух сторон</option><option value=\"1\">С одной стороны</option><option value=\"0\">Без наличника</option></select></label>\n</div>\n<div class=\"ut6-check\"><label><input type=\"checkbox\" data-field=\"custom\">Нестандартный размер</label><label><input type=\"checkbox\" data-field=\"noDobor\">Без добора</label></div>\n<div class=\"ut6-hint\"></div></fieldset></template>\n<dialog class=\"ut-dialog\" id=\"ut6-view\" aria-label=\"Увеличенное фото двери\"><button class=\"ut6-x\" data-exit aria-label=\"Закрыть фото\" autofocus><svg aria-hidden=\"true\"><use href=\"#ui6-close\"></use></svg></button><img alt=\"\"></dialog>\n<dialog class=\"ut-dialog\" id=\"ut6-contact\" aria-labelledby=\"ut6-contact-name\"><div class=\"ut-cap\">\n<button class=\"ut6-x\" data-exit aria-label=\"Закрыть контакты\" autofocus><svg aria-hidden=\"true\"><use href=\"#ui6-close\"></use></svg></button><h3 id=\"ut6-contact-name\">Чат с Александром</h3></div><p class=\"ut6-sub\"></p>\n<a id=\"ut6-tg\" target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://t.me/Van_Aleksandr_Z\">Telegram <svg aria-hidden=\"true\"><use href=\"#ui6-go\"></use></svg></a>\n<a id=\"ut6-max\" target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://max.ru/u/f9LHodD0cOJnULMDpP8cQ94MxKoKKh0OWurhBWiEcGwXCg6Bmn4XB3pjXRQ\">MAX <svg aria-hidden=\"true\"><use href=\"#ui6-go\"></use></svg></a>\n<a id=\"ut6-vk\" target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://vk.ru/van.aleksandr\">ВКонтакте <svg aria-hidden=\"true\"><use href=\"#ui6-go\"></use></svg></a>\n<a href=\"tel:+79168371959\">8 916 837-19-59 <svg aria-hidden=\"true\"><use href=\"#ui6-phone\"></use></svg></a>\n<details><summary>Текст для сообщения</summary><textarea aria-label=\"Текст сообщения\" readonly></textarea></details>\n<button class=\"ut6-btn ut6-dark\" data-copy><svg aria-hidden=\"true\"><use href=\"#ui6-copy\"></use></svg> Скопировать текст</button>\n</dialog>\n</div>\n</div>\n","@font-face{font-family: 'MDP UT';font-style: italic;font-weight: 500;font-display: swap;src: url(https://fonts.gstatic.com/s/playfairdisplay/v40/nuFRD-vYSZviVYUb_rj3ij__anPXDTnCjmHKM4nYO7KN_pqTbtY.ttf) format('truetype')}@font-face{font-family: 'MDP UT';font-style: normal;font-weight: 500;font-display: swap;src: url(https://fonts.gstatic.com/s/playfairdisplay/v40/nuFvD-vYSZviVYUb_rj3ij__anPXJzDwcbmjWBN2PKd3vUDQ.ttf) format('truetype')}#utdoors6{--ink:#110e09;--muted:#665d52;--line:#ded5c7;--ivory:#fffbf4;--h:\"MDP UT\",Georgia,serif;--gold:#ffda8b;font:16px/1.45 Arial,\"DejaVu Sans\",sans-serif;color:var(--ink);background:var(--ivory);letter-spacing:normal;text-align:left;overflow-wrap:anywhere;-webkit-text-size-adjust:100%}.utx,.utx *{box-sizing:border-box}.utx [hidden],.utx dialog:not([open]){display:none!important}.utx :is(h1,h2,h3,p,fieldset){margin:0;padding:0;border:0}#utdoors6 :is(a,button){padding:0;background:none;color:inherit;text-decoration:none!important;touch-action:manipulation;cursor:pointer;border:none;font:inherit}.utx :is(input,textarea,select){background:white;font:inherit;color:var(--ink);min-width:0;width:100%;border:1px solid var(--line);border-radius:13px;height:46px;padding:0 12px}.utx textarea{min-height:100px;padding:12px;resize:vertical}.utx select{cursor:pointer;white-space:nowrap;text-overflow:ellipsis}.utx :focus-visible{outline:3px solid #a17228;outline-offset:3px}.utx svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round;flex:none;display:block}.utx .ut6-sr{position:absolute;height:1px;width:1px;overflow:hidden;clip-path:inset(50%)}.utx .ut6-hero{position:relative;display:block;height:clamp(485px,43vw,740px);background:#201710!important;overflow:hidden}.utx .ut6-hero img{width:100%;height:100%;display:block;object-fit:cover;object-position:50% 49%}@media(min-width:1800px){.utx .ut6-hero{height:39vw}}.utx .ut6-hero:after{content:\"\";position:absolute;inset:0;background:linear-gradient(#0a07045c,transparent 28%,transparent 72%,#1009034f)}#utdoors6 :is(.ut6-btn,.ut6-quiet,.ut6-saved,.ut6-x,.ut6-fav){display:inline-flex;align-items:center;justify-content:center;gap:10px;font:600 15px/1.25 Arial,\"DejaVu Sans\",sans-serif;min-height:44px;border-radius:60px}#utdoors6 .ut6-btn{min-height:50px;padding:12px 22px;transition:filter .2s,transform .2s}#utdoors6 .ut6-dark{color:white;background:var(--ink)}#utdoors6 .ut6-gold{background:linear-gradient(115deg,#ffe6a1,#efbf65 78%,#f7d583);color:#110e09}#utdoors6 .ut6-hero .ut6-btn{position:absolute;z-index:1;bottom:10%;left:27%;transform:translateX(-50%);padding-inline:26px}.utx .ut6-wrap{width:min(1216px,90%);margin:auto;padding:clamp(40px,4.6vw,72px) 0 64px;scroll-margin-top:var(--mdp-header-height,94px)}.utx :is(.ut6-top,.ut6-tools,.ut6-meta,.ut6-pair,.ut6-buy,.ut6-inline),.utx .ut6-lines p{display:flex;align-items:center;justify-content:space-between;gap:12px}.utx .ut6-k{display:flex;align-items:center;gap:10px;font:bold 11px/1.4 Arial,\"DejaVu Sans\",sans-serif;text-transform:uppercase;letter-spacing:.14em;color:#815614}.utx .ut6-k:before{content:\"\";height:1px;width:32px;background:currentColor}.utx :is(h2,h3){font:500 clamp(40px,3.6vw,60px)/1.14 var(--h);letter-spacing:-.042em;margin-top:12px}.utx nav{display:flex;background:#f4ede0;padding:5px;border-radius:45px}#utdoors6 nav a{display:flex;align-items:center;justify-content:center;gap:6px;min-height:44px;border-radius:50px;font-weight:bold;font-size:13px;padding:8px 18px}#utdoors6 nav a[aria-current]{background:var(--ink);color:var(--gold)}.utx nav svg,.utx .ut6-meta svg{width:15px;height:15px}.utx .ut6-tools{display:grid;grid-template-columns:1.55fr 1.05fr 1fr 1.12fr 1.12fr auto;margin:32px 0 13px}.utx .ut6-search{position:relative;display:block;min-width:0}.utx .ut6-search svg{position:absolute;left:15px;top:15px;color:var(--muted)}.utx .ut6-tools :is(select,input),#utdoors6 .ut6-saved{height:50px;border-radius:32px;padding:0 15px;font-size:15px}#utdoors6 .ut6-search input{padding-left:45px}#utdoors6 .ut6-saved{border:1px solid var(--line);background:white;gap:7px;min-width:74px}#utdoors6 .ut6-saved[aria-pressed=true]{color:var(--gold);background:var(--ink)}.utx .ut6-meta{min-height:44px;margin-bottom:12px;color:var(--muted);font-size:14px}#utdoors6 .ut6-quiet{font-size:14px;color:#76490b;gap:6px}.utx #ut-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:36px 20px}.utx article{position:relative;display:flex;flex-direction:column;min-width:0}#utdoors6 .ut6-tile{position:relative;display:flex;flex-direction:column;text-align:left;flex:1;width:100%;border-radius:22px}.utx :is(.ut6-stage,.ut6-photo){display:grid;place-items:center;position:relative;isolation:isolate;overflow:hidden;width:100%;border-radius:22px;aspect-ratio:1/1.2;background:radial-gradient(ellipse at 42% 45%,#fffdfa,#eee7da 95%)!important}.utx .ut6-stage img,.utx .ut6-photo img{width:88%;height:83%;object-fit:contain;position:absolute;bottom:6%;filter:drop-shadow(7px 8px 7px #3b240f25);transition:transform .32s ease}.utx .ut6-stock{display:flex;align-items:center;gap:6px;font-size:12px;color:#503914;position:absolute;top:14px;left:15px}.utx .ut6-stock:before{content:\"\";border-radius:50%;width:7px;height:7px;background:#a17638}.utx .ut6-now:before{background:#408055}#utdoors6 .ut6-fav{position:absolute;right:7px;top:4px;width:44px;background:#fffdf6de;color:#67461a}.utx [aria-pressed=true] svg{fill:currentColor}.utx .ut6-series{color:#875812;font:bold 10px/1.4 Arial,\"DejaVu Sans\",sans-serif;letter-spacing:.14em;text-transform:uppercase;margin-top:18px}.utx .ut6-name{font:500 clamp(17px,1.22vw,20px)/1.32 Arial,\"DejaVu Sans\",sans-serif;margin:6px 0 12px;text-wrap:pretty}.utx .ut6-price{font-size:20px;font-weight:700;letter-spacing:-.025em;margin-top:auto}.utx .ut6-cta{margin-top:14px;border:1px solid #c8ae81;display:flex;align-items:center;justify-content:center;gap:12px;min-height:46px;border-radius:60px;width:100%;font-size:14px;font-weight:600;transition:background .18s}.utx .ut6-cta svg{width:17px}.utx .ut6-empty{grid-column:1/-1;text-align:center;padding:56px 10px;font-size:18px}.utx .ut6-tail{margin-top:40px;display:grid;justify-items:center;gap:10px;font-size:14px;color:var(--muted)}.utx .ut6-tail a svg{transform:rotate(180deg)}html:has(#utdoors6 dialog[open]){overflow:hidden!important}.utx dialog{position:fixed;inset:0;margin:auto;padding:0;max-width:none;max-height:92vh;max-height:92dvh;border:0;background:var(--ivory);color:inherit;border-radius:28px;overscroll-behavior:contain}.utx dialog::backdrop{background:#090704c7;backdrop-filter:blur(5px)}#utdoors6 .ut6-x{position:absolute;right:12px;top:12px;z-index:4;width:44px;background:#120d08;color:white;box-shadow:0 2px 14px #0002}.utx #ut-modal{width:min(1160px,96%)}.ut6-sheet{display:grid;grid-template-columns:.92fr 1.08fr}.utx .ut6-summary,#ut-door-calc{scroll-padding-bottom:102px;padding:32px;max-height:92vh;max-height:92dvh;overflow:auto;scrollbar-width:thin}.utx .ut6-summary{background:#f5eee3}#utdoors6 .ut6-photo{height:clamp(255px,46vh,520px);aspect-ratio:auto;cursor:zoom-in;background:radial-gradient(#fffdf9,#eae0d2)!important}.utx .ut6-photo img{height:90%}.utx .ut6-photo i{position:absolute;bottom:14px;right:14px;padding:12px;border-radius:50%;background:white}.utx .ut6-info{padding-top:23px}.utx dialog h2,.utx h3{font-size:clamp(27px,2.4vw,36px);margin:8px 0 14px}.utx #ut-modal-status,.utx .ut6-guide,.utx .ut6-sub,.utx #ut-modal-desc,.utx .ut6-hint{color:var(--muted);font-size:14px;line-height:1.5}.utx .ut6-cost{margin:8px 0 12px;font-size:14px}.utx .ut6-cost b{font-size:23px;margin-right:4px}.utx .ut6-inline{justify-content:start;flex-wrap:wrap;gap:0 20px;margin-top:10px}.utx .ut6-inline svg{width:17px}#ut-door-calc{padding-bottom:0}.utx h3{padding-right:34px}.utx fieldset{border:1px solid var(--line);background:#fffdfa;border-radius:19px;padding:18px;margin:17px 0;min-width:0}.utx .ut6-pair{height:29px;margin-bottom:14px}.utx .ut6-fields{display:grid;grid-template-columns:1fr 1fr;gap:10px}.utx #ut-modal label{display:block;font:600 13px/1.4 Arial,\"DejaVu Sans\",sans-serif;min-width:0}.utx #ut-modal :is(select,input:not([type=checkbox])){display:block;font:400 15px Arial,\"DejaVu Sans\",sans-serif;margin-top:6px;padding:0 8px}.utx .ut6-fields select:disabled{opacity:.55}.utx .ut6-check{display:flex;gap:12px 18px;flex-wrap:wrap;margin:15px 0}#utdoors6 .ut6-check label{display:flex;align-items:center;gap:8px;cursor:pointer;font-weight:400}.utx input[type=checkbox]{width:19px;height:19px;margin:0;accent-color:#6e4a18}.utx .ut6-hint{font-size:13px;color:#695021}#utdoors6 .ut6-more{border:1px dashed #ac8b52;width:100%;margin-bottom:20px;font-size:14px}.utx .ut6-trim small{display:none;margin-top:5px;font:400 13px/1.4 Arial,sans-serif;color:var(--muted)}.utx .ut6-trim{display:grid;gap:12px}.utx .ut6-sub{font-size:13px}.utx .ut6-lines{border-top:1px solid var(--line);padding-top:14px;margin:18px 0 6px}.utx .ut6-lines p{font-size:14px;padding:5px 0}.utx .ut6-lines b,.utx .ut6-price,.utx .ut6-buy strong{white-space:nowrap}.utx .ut6-warning{padding:14px;background:#ffedc7;border-radius:14px;color:#6b3906;font-size:14px}.utx details{margin:14px 0;font-size:14px}.utx summary{padding:8px 0;cursor:pointer;font-weight:bold}.utx .ut6-buy{position:sticky;bottom:0;padding:17px 0 calc(17px + env(safe-area-inset-bottom));background:var(--ivory);border-top:1px solid var(--line);margin-top:12px}.utx .ut6-buy strong{display:block;font-size:22px;line-height:1.1}.utx .ut6-buy small{display:block;color:var(--muted);margin-bottom:3px}.utx #ut6-contact{padding:32px;width:min(440px,94%)}#utdoors6 #ut6-contact a{display:flex;align-items:center;justify-content:space-between;min-height:54px;border-bottom:1px solid var(--line)}.utx #ut6-contact .ut6-btn{width:100%}.utx #ut6-view{background:#fffcf8;width:min(800px,95%)}.utx #ut6-view img{display:block;height:90vh;height:90dvh;width:100%;object-fit:contain}.utx .ut6-toast{position:fixed;bottom:12vh;left:50%;transform:translateX(-50%);z-index:20;background:#100c05;color:white;padding:13px 22px;border-radius:20px;font-size:14px;width:max-content;max-width:90%;pointer-events:none}@media(hover:hover){#utdoors6 .ut6-btn:hover{filter:brightness(1.13)}.utx .ut6-tile:hover img{transform:scale(1.045)}.utx .ut6-tile:hover .ut6-cta{background:#ffdf9a;border-color:#efbb55}#utdoors6 :is(.ut6-quiet,nav a):hover{text-decoration:underline!important;text-underline-offset:5px}}@media(max-width:1110px){.utx #ut-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.utx .ut6-tools{grid-template-columns:1.3fr 1fr 1fr 1fr 1fr 1fr auto;gap:8px}.utx .ut6-wrap{width:91%}.utx .ut6-summary,#ut-door-calc{padding-inline:20px}.utx fieldset{padding:14px}.utx .ut6-trim small{display:block}.utx .ut6-fields{grid-template-columns:1fr 1fr}.utx .ut6-fields label:last-child{grid-column:1/-1}}@media(max-width:950px){.utx .ut6-tools{grid-template-columns:1fr 1fr 1fr 1fr auto}.utx .ut6-search{grid-column:1/-1}.utx .ut6-top{align-items:start;flex-direction:column-reverse;gap:28px}.utx .ut6-top nav{align-self:center}.utx .ut6-hero img{object-position:32% 50%}}@media(max-width:820px){.utx #ut-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.utx .ut6-sheet{display:block}.utx .ut6-summary,#ut-door-calc{max-height:none;overflow:visible;padding:22px}#ut-door-calc{padding-bottom:0}#utdoors6 #ut-modal>.ut6-x{position:sticky;float:right;margin:9px 10px -54px 0;top:10px}.utx #ut-modal{scroll-padding:56px 0 94px;max-height:95vh;max-height:95dvh}.utx #ut-modal textarea{font-size:16px}.utx #ut-modal :is(input:not([type=checkbox]),select){font-size:16px!important}.utx .ut6-wrap{padding-top:22px}}@media(max-width:720px){.utx .ut6-hero{height:clamp(490px,138vw,715px)}#utdoors6 .ut6-hero .ut6-btn{display:none}.utx .ut6-hero img{object-position:50% 50%}.utx .ut6-wrap{width:90%}#utdoors6 nav a{font-size:12px;padding:8px 14px}.utx .ut6-tools{grid-template-columns:1fr 1fr;gap:8px;margin:22px 0 12px}.utx .ut6-search{grid-column:1/-1;grid-row:1;margin-right:82px}#utdoors6 .ut6-saved{grid-column:2;grid-row:1;justify-self:end;height:46px;padding:0 10px}#utdoors6 .ut6-tools :is(input,select){font-size:16px;height:46px}#utdoors6 .ut6-tools select{font-size:14px;padding:0 10px}.utx .ut6-search svg{top:13px}#utdoors6 #ut-sort{grid-column:1/-1}.utx #ut-grid{gap:26px 13px}.utx .ut6-meta{font-size:13px;gap:4px;margin-bottom:14px}#utdoors6 .ut6-meta .ut6-quiet{font-size:12px}.utx .ut6-stage{border-radius:17px;aspect-ratio:1/1.52}.utx .ut6-stage img{height:77%;bottom:5%}.utx .ut6-stock{font-size:11px;top:13px;left:10px;gap:4px}#utdoors6 .ut6-fav{right:1px;top:0;width:40px;min-height:40px;background:transparent}.utx .ut6-fav svg{width:18px}.utx .ut6-name{font-size:15px;margin-top:4px}.utx .ut6-price{font-size:clamp(15px,4.2vw,19px)}.utx .ut6-cta{font-size:13px;gap:6px}.utx .ut6-series{font-size:9px;margin-top:14px}.utx h2{font-size:clamp(31px,8.35vw,43px)}#utdoors6 .ut6-search input{padding-left:42px}.utx .ut6-summary,#ut-door-calc,.utx #ut6-contact{padding-inline:16px}#utdoors6 .ut6-photo{height:clamp(210px,35vh,300px)}.utx .ut6-info{padding-top:18px}.utx .ut6-buy strong{font-size:18px}#utdoors6 [data-buy]{font-size:14px;padding:10px 15px;gap:6px}}@media(max-width:380px){#utdoors6 nav a{padding:6px 10px}.utx .ut6-name{font-size:14px}.utx .ut6-inline{gap:0 12px}.utx .ut6-buy{gap:5px}.utx .ut6-buy strong{font-size:16px}.utx .ut6-search input::placeholder{font-size:14px}#utdoors6 [data-buy]{padding:10px 13px}.utx .ut6-buy svg{display:none}#utdoors6 .ut6-fav{width:36px}}@media(prefers-reduced-motion:reduce){.utx *{transition:none!important}}#utdoors6 .ut6-hero{isolation:isolate;--edge:var(--mdp-header-height,82px);--shift:max(0px,calc(var(--edge) + 17px - 4.2vw));background:#130e0a!important}#utdoors6 .ut6-hero img{object-position:39% var(--shift)}#utdoors6 .ut6-hero:after{background:linear-gradient(#130e0a var(--shift),transparent calc(var(--shift) + 4.1vw)),radial-gradient(ellipse 42% 42% at 38% 60%,#130905af,transparent),linear-gradient(transparent 62%,#12090357)}.ut-hero-inner{position:absolute;top:calc(var(--shift) + max(15.75vw,145px));left:38.5%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;text-align:center;z-index:1;width:54%;text-shadow:0 2px 12px #10090599}#utdoors6 h1{font:500 clamp(27px,2.88vw,78px)/1.1 var(--h);color:#fffaf0;letter-spacing:-.043em}#utdoors6 em{font-weight:500;color:#ffdd9b}#utdoors6 .ut-hero-inner p{font-size:clamp(14px,1.15vw,22px);line-height:1.45;color:#fff4e2;max-width:23em;text-wrap:balance;margin:clamp(12px,1vw,22px) 0 clamp(20px,1.7vw,34px)}#utdoors6 .ut6-hero .ut6-btn{position:static;transform:none;display:inline-flex;gap:15px;min-height:54px;text-shadow:none}#utdoors6 .ut6-tools select{padding-inline:13px;font-size:14px}#utdoors6 .ut6-meta{gap:20px}#utdoors6 .ut6-meta>div{margin-right:auto}#utdoors6 #ut-sort{width:auto;height:44px;background:transparent;border:0;padding:0 6px;font-size:14px;color:var(--ink);font-weight:600;grid-column:auto}#utdoors6 .ut6-reset{flex-shrink:0}#utdoors6 .ut6-name{font-weight:600;margin:6px 0 4px;line-height:1.28}.ut-tone{font-size:14px;line-height:1.45;margin-bottom:16px;color:#62584a}#utdoors6 .ut6-stock{border-radius:22px;font-weight:600;color:#785019;letter-spacing:.05em}#utdoors6 .ut6-stock:before{background:#c2903c}#utdoors6 .ut6-cta{width:calc(100% - 53px);margin-top:12px}#utdoors6 .ut-chat{position:absolute;right:0;bottom:0;height:46px;width:46px;border:1px solid #c8ae81;border-radius:50%;display:grid;place-items:center}#utdoors6 .ut-chat:hover,#utdoors6 .ut6-fav:hover{background:#ffe5a7}#utdoors6 .ut6-empty{font-size:16px}.ut-page{display:flex;align-items:center;gap:12px}#utdoors6 .ut-page button{min-height:46px;padding:0;width:46px}#utdoors6 .ut-page button:disabled{opacity:.35;cursor:default}#utdoors6 #ut-prev svg{transform:rotate(180deg)}#utdoors6 #ut-page{border-radius:38px;font-size:15px;width:120px;padding:0 16px}#utdoors6 .ut6-sheet{grid-template-columns:minmax(0, .92fr) minmax(0,1.08fr)}#utdoors6 #ut-modal h2{margin-bottom:6px}#utdoors6 #ut-modal-status{font-size:15px}#utdoors6 .ut6-summary{background:#f6f0e5}#utdoors6 .ut6-fields{grid-template-columns:1fr 1fr}#utdoors6 .ut6-fields label:last-child,#utdoors6 .ut-open{grid-column:1/-1}#utdoors6 .ut6-trim small{display:block;color:#675d50}#utdoors6 .ut6-guide{margin-top:10px;font-size:13px}#utdoors6 .ut-mode{margin-top:20px}#utdoors6 .ut-pick{margin-top:16px}#utdoors6 #ut-spec{margin-bottom:0}#utdoors6 #ut-spec dl{margin:8px 0}#utdoors6 #ut-spec dt{font-weight:bold;font-size:13px;margin:12px 0 3px}#utdoors6 #ut-spec dd{color:#5d5040;font-size:14px;line-height:1.45;margin:0}#utdoors6 #ut-extras{margin:0 0 14px}#utdoors6 #ut-extras summary{padding:12px 0}#utdoors6 #ut-extras>div{max-height:min(36vh,340px);overflow:auto;padding-right:6px;scrollbar-width:thin}#utdoors6 .ut-extra{padding:12px 0;display:flex;align-items:center;gap:10px;border-top:1px solid var(--line)}#utdoors6 .ut-extra label{flex:1;display:grid;align-items:center;grid-template-columns:20px 1fr;gap:3px 10px;font-weight:400;cursor:pointer}#utdoors6 .ut-extra input[type=checkbox]{grid-row:span 2}#utdoors6 .ut-extra small{display:block;font-size:13px;color:#7a5115;font-weight:bold}#utdoors6 .ut-extra input[type=number]{width:65px;margin:0}#utdoors6 .ut6-lines small{display:block;color:var(--muted);font-size:12px;padding-bottom:7px;line-height:1.4}#utdoors6 .ut6-lines b{flex-shrink:0}#utdoors6 .ut6-modal-desc{white-space:pre-line}#utdoors6 .ut6-inline{gap:0 18px}#utdoors6 .ut6-inline .ut6-quiet{font-size:13px}#utdoors6 .ut-price-note{color:var(--muted);font-size:13px}@media(min-width:951px) and (max-width:1150px){#utdoors6 .ut6-tools{grid-template-columns:1.42fr 1fr 1fr 1fr 1.15fr auto;gap:6px}#utdoors6 .ut6-tools select{padding:0 8px}#utdoors6 .ut6-search input{font-size:14px}}@media(max-width:950px){#utdoors6 .ut6-tools{grid-template-columns:1fr 1fr 1fr 1fr auto}#utdoors6 .ut6-top{gap:18px}}@media(max-width:720px){#utdoors6 .ut6-hero{--shift:calc(var(--edge) + 16px - 23vw)}#utdoors6 .ut6-hero img{object-position:50% var(--shift)}#utdoors6 .ut6-hero:after{background:linear-gradient(#130e0a max(0px,var(--shift)),transparent 16%,transparent 42%,#170b03cc 74%,#0b0703f5)}.ut-hero-inner{inset:auto 0 clamp(22px,6.6vw,34px);transform:none;width:100%;padding:0 14px}#utdoors6 .ut-hero-inner p{font-size:clamp(13px,3.6vw,17px);margin:12px 0 20px}#utdoors6 h1{font-size:clamp(27px,8.35vw,42px);text-wrap:balance}#utdoors6 .ut6-hero .ut6-btn{min-height:47px;font-size:14px}#utdoors6 .ut6-tools{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}#utdoors6 .ut6-tools select{padding:0 8px;font-size:14px}#utdoors6 .ut6-meta{gap:0 8px;display:grid;grid-template-columns:1fr auto;min-height:44px;margin-bottom:10px}#utdoors6 .ut6-meta>div{display:contents}#utdoors6 #ut-sort{grid-column:2;grid-row:1;max-width:148px;font-size:13px;padding:0}#utdoors6 .ut6-reset{grid-column:1/-1;grid-row:2;justify-self:start}#utdoors6 .ut6-cta{width:calc(100% - 48px);margin-top:9px;min-height:44px}#utdoors6 .ut-chat{width:42px;height:44px}#utdoors6 .ut-chat:hover{background:#ffdf9a}#utdoors6 .ut-chat svg{width:17px}.ut-tone{font-size:13px;margin-bottom:10px}#utdoors6 .ut6-fields{gap:8px}#utdoors6 .ut6-inline{gap:0 12px}#utdoors6 .ut6-inline .ut6-quiet{font-size:12px}#utdoors6 .ut6-stock{font-size:11px}#utdoors6 .ut6-buy small{font-size:12px}#utdoors6 .ut6-fields label{font-size:12px}}@media(max-width:420px){#utdoors6 .ut6-cta svg{display:none}}@media(max-width:375px){#utdoors6 .ut6-fields label:nth-child(2){font-size:11px}#utdoors6 .ut6-cta{font-size:12px}#utdoors6 .ut6-inline{gap:0 10px}#utdoors6 .ut6-inline svg{width:14px}}@media(min-width:660px) and (max-width:720px){.ut-hero-inner{bottom:22px}#utdoors6 .ut-hero-inner p{margin:8px 0 14px}}#utdoors6 #ut-applied{margin:0 0 16px;font-size:13px;font-weight:600;color:#74470c;line-height:1.55}#utdoors6 .ut-pin{position:sticky;top:0;height:0;z-index:3;pointer-events:none}#utdoors6 .ut6-summary>.ut-pin{margin-inline:-32px}#utdoors6 .ut-peek{display:flex;width:100%;height:78px;align-items:center;text-align:left;gap:12px;padding:8px 18px;background:#fffaf2;box-shadow:0 3px 14px #2b1c0c18;border-bottom:1px solid var(--line);pointer-events:auto}#utdoors6 .ut-peek img{height:100%;width:41px;object-fit:contain;flex:none}#utdoors6 .ut-peek span{flex:1;min-width:0}#utdoors6 .ut-peek b{display:block;font-size:15px;line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#utdoors6 .ut-peek small{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;margin-top:3px;font-size:12px;line-height:1.3;color:#665641}#utdoors6 .ut-peek svg{width:16px;color:#946d32}#utdoors6 .ut6-summary{scroll-padding-top:88px}#utdoors6 #ut6-contact{padding-top:0;scroll-padding-top:72px}#utdoors6 #ut6-contact h3{margin:0;padding:0;font-size:clamp(22px,6.7vw,28px)}#utdoors6 .ut-cap{position:sticky;top:0;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:68px;background:var(--ivory);border-bottom:1px solid var(--line);margin-bottom:16px}#utdoors6 .ut-cap .ut6-x{position:static;order:1;flex:none}#utdoors6 .ut6-photo img,#utdoors6 .ut6-stage img{object-fit:contain}#utdoors6 .ut6-buy{z-index:2}@media(max-width:1110px){#utdoors6 .ut6-summary>.ut-pin{margin-inline:-20px}}@media(max-width:820px){#utdoors6 .ut-peek{padding-right:70px}#utdoors6 #ut-modal{scroll-padding-top:88px;overflow:auto}#utdoors6 #ut-modal>.ut6-x{z-index:5;top:14px}}@media(max-height:450px){#utdoors6 .ut-peek{height:56px;padding-block:5px}#utdoors6 .ut-peek small{-webkit-line-clamp:1}#utdoors6 #ut-modal>.ut6-x{top:6px}#utdoors6 .ut6-buy{padding-block:6px}#utdoors6 #ut-modal,#utdoors6 .ut6-summary{scroll-padding-block:60px 70px}}@media(max-width:370px){#utdoors6 .ut-peek{padding-left:12px;gap:7px}#utdoors6 .ut-peek svg{display:none}}#utdoors6 #ut-modal>.ut6-toast{bottom:calc(112px + env(safe-area-inset-bottom))}@media(min-width:821px){#utdoors6 .ut6-summary>.ut-pin{top:-32px}#utdoors6 #ut-door-calc{padding-top:0;scroll-padding-top:80px}#utdoors6 #ut-door-calc>h3{display:flex;align-items:center;min-height:70px;margin:0 0 16px;position:sticky;top:0;background:var(--ivory);border-bottom:1px solid var(--line);z-index:3;padding:6px 48px 6px 0}}@media(max-height:450px){#utdoors6 #ut-modal>.ut6-toast{bottom:84px;font-size:12px;padding:8px 14px}#utdoors6 #ut-door-calc>h3{min-height:56px;font-size:23px}}\n/* На снимках UTDOORS логотип размещён в другой части кадра. */\n@media(min-width:721px){\n #utdoors6 .ut6-hero img{object-position:39% calc(var(--edge) + 10px - max(11.45vw,111px))}\n #utdoors6 .ut-hero-inner{top:calc(var(--edge) + 23px + max(14.55vw,141px))}\n}\n@media(max-width:720px){\n #utdoors6 .ut6-hero img{object-position:50% calc(var(--edge) + 1px)}\n}\n/* Единая сетка межкомнатных дверей */\n#utdoors6 .ut6-wrap{scroll-margin-top:calc(var(--mdp-header-height,86px) + 10px)}\n#utdoors6 .ut6-top nav{display:grid;grid-template-columns:1.04fr 1.18fr .84fr;width:min(100%,324px)}\n#utdoors6 .ut6-top nav a{padding:6px 4px;white-space:nowrap}\n#utdoors6 .ut6-hero h1{letter-spacing:-.043em}\n#utdoors6 #ut-sort{width:176px;max-width:100%}\n#utdoors6 .ut6-tile > span{min-width:0;max-width:100%}\n#utdoors6 .ut6-series{line-height:1.4;min-height:1.4em}\n#utdoors6 .ut6-name{line-height:1.28;min-height:1.28em}\n#utdoors6 .ut-tone{line-height:1.4;min-height:2.8em;white-space:normal;overflow-wrap:anywhere}\n#utdoors6 .ut6-stock{line-height:1.4}\n#utdoors6 .ut6-stock.ax-now:before{background:#408055}\n#utdoors6 .ut6-inline{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px}\n#utdoors6 .ut6-inline .ut6-quiet{padding:0;min-height:44px;width:100%;gap:5px;line-height:1.3}\n#utdoors6 .ut6-buy{gap:6px}\n#utdoors6 .ut6-buy [data-buy]{flex:none}\n#utdoors6 [data-buy] svg{flex:none}\n#utdoors6 .ut6-stage,#utdoors6 .ut6-cta,#utdoors6 .ut6-tile > .ut6-price{flex-shrink:0}\n#utdoors6 .ut6-cta{white-space:nowrap}\n#utdoors6 .ut6-quiet svg,#utdoors6 .ut6-fav svg,#utdoors6 .ut-chat svg{pointer-events:none}\n@media(max-width:950px){\n #utdoors6 .ut6-top{width:100%}\n #utdoors6 .ut6-top nav{max-width:100%}\n}\n@media(max-width:720px){\n #utdoors6 .ut6-hero h1{font-size:clamp(27px,8.35vw,42px)}\n #utdoors6 .ut6-top nav{width:min(100%,294px)}\n #utdoors6 .ut6-tools .ut6-search{margin-right:82px}\n #utdoors6 .ut6-tools .ut6-saved{min-width:74px;padding:0 6px}\n #utdoors6 #ut-sort{width:148px}\n #utdoors6 .ut6-inline .ut6-quiet{font-size:12px;gap:4px}\n #utdoors6 .ut6-inline .ut6-quiet svg{width:15px;height:15px}\n #utdoors6 .ut6-tile > .ut-tone{font-size:13px;line-height:1.36;min-height:4.08em;margin-bottom:10px}\n #utdoors6 .ut6-series{letter-spacing:.1em}\n #utdoors6 .ut6-meta>div{display:contents}\n #utdoors6 .ut6-modal .ut6-info{padding-top:18px}\n}\n@media(min-width:510px) and (max-width:720px){\n #utdoors6 .ut6-tile > .ut-tone{min-height:2.72em}\n}\n@media(max-width:355px){\n #utdoors6 .ut6-inline .ut6-quiet{font-size:12px;flex-direction:column;gap:3px;min-height:52px}\n #utdoors6 .ut6-cta{font-size:12px}\n #utdoors6 .ut6-top nav a{font-size:11px;gap:4px}\n #utdoors6 .ut6-tile > .ut6-name{font-size:13px}\n #utdoors6 .ut6-tile > .ut-tone{font-size:12px}\n}\n@media(max-height:450px){\n #utdoors6 .ut6-buy{padding:6px 0 calc(6px + env(safe-area-inset-bottom))}\n}\n\n/* Store controls — generated by tools/catalog_style.py */\n#utdoors6 .ut6-wrap{width:min(1216px,90%);scroll-margin-top:calc(var(--mdp-header-height,86px) + 10px)}\n#utdoors6 :is(button,a,input,select,textarea,summary):focus-visible{outline:3px solid #aa6700;outline-offset:3px;box-shadow:0 0 0 4px #fff}\n#utdoors6 svg{stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}\n#utdoors6 .ut6-hero .ut6-btn{min-height:54px;padding:0 26px;gap:14px;border-radius:48px;font:600 15px/1.25 Arial,\"DejaVu Sans\",sans-serif;background:linear-gradient(115deg,#ffe6a1,#efbf65 78%,#f7d583);color:#110e09;text-shadow:none}\n#utdoors6 .ut6-hero .ut6-btn svg{display:block;width:20px;height:20px}\n#utdoors6 .ut6-tools :is(input[type=search],select),#utdoors6 .ut6-tools .ut6-saved{height:50px;border-radius:32px}\n#utdoors6 .ut6-tools select{font-size:14px}\n#utdoors6 .ut6-top nav a[aria-current=page],#utdoors6 .ut6-saved[aria-pressed=true]{background:#110e09;color:#ffda8b}\n#utdoors6 #ut-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:36px 20px;--title-h:32px;--row:89px;--series:32px;--price:29px;--action:56px}\n#utdoors6 #ut-grid .ut6-tile{display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto var(--series) var(--title-h) calc(var(--row) - var(--title-h)) var(--price) var(--action);align-items:start;gap:0;align-content:start;min-width:0;width:100%;border-radius:22px;text-align:left}\n#utdoors6 #ut-grid .ut6-stage{width:100%;aspect-ratio:1/1.2;border-radius:22px;min-height:0}\n#utdoors6 #ut-grid .ut6-stage img{transition:transform .32s ease}\n#utdoors6 #ut-grid .ut6-fav{width:44px;height:44px;min-height:44px;top:4px;right:7px;display:grid;place-items:center;padding:0;border:0;border-radius:50%;background:#fffdf6ed;color:#67461a;box-shadow:0 2px 12px #291b0f12;transition:background .2s,color .2s}\n#utdoors6 #ut-grid .ut6-fav:after{inset:0}\n#utdoors6 #ut-grid .ut6-fav[aria-pressed=true]{background:#110e09;color:#ffda8b}\n#utdoors6 #ut-grid .ut6-fav[aria-pressed=true] svg{fill:currentColor}\n#utdoors6 #ut-grid :is(.ut6-fav,.ut-chat) svg{width:20px;height:20px;pointer-events:none}\n#utdoors6 #ut-grid .ut6-series{color:#875812;font:bold 10px/1.4 Arial,\"DejaVu Sans\",sans-serif;letter-spacing:.14em;text-transform:uppercase;align-self:end;margin:0;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#utdoors6 #ut-grid :is(.ut6-name,.ut-tone){min-height:0;min-width:0;margin:0;overflow:hidden;overflow-wrap:anywhere;white-space:normal;display:-webkit-box;-webkit-box-orient:vertical;max-height:100%}\n#utdoors6 #ut-grid .ut6-name{font:600 17px/1.25 Arial,\"DejaVu Sans\",sans-serif;letter-spacing:-.02em;padding-top:6px;-webkit-line-clamp:2}\n#utdoors6 #ut-grid .ut-tone{font:400 13px/1.29 Arial,\"DejaVu Sans\",sans-serif;color:#62584a;-webkit-line-clamp:2}\n#utdoors6 #ut-grid .ut6-price{font:700 20px/var(--price) Arial,\"DejaVu Sans\",sans-serif;letter-spacing:-.025em;white-space:nowrap;margin:0}\n#utdoors6 #ut-grid .ut6-price.ask{font-size:17px}\n#utdoors6 #ut-grid .ut6-cta{margin:0;align-self:end;min-height:46px;width:calc(100% - 53px);border:1px solid #c8ae81;border-radius:60px;gap:12px;font:600 14px/1.25 Arial,\"DejaVu Sans\",sans-serif;transition:background .2s}\n#utdoors6 #ut-grid .ut6-cta svg{display:block;width:17px;height:17px}\n#utdoors6 #ut-grid .ut-chat{width:46px;height:46px;border:1px solid #c8ae81;border-radius:50%;transition:background .2s}\n#utdoors6 .ut-page{gap:12px}\n#utdoors6 .ut-page button{min-height:46px;height:46px;width:46px;border-radius:50%;padding:0}\n#utdoors6 .ut-page :disabled{opacity:.35;cursor:default}\n#utdoors6 .ut-page select{width:120px;height:46px;border-radius:32px;font-size:15px}\n#utdoors6 dialog{border-radius:28px;overscroll-behavior:contain}\n#utdoors6 dialog::backdrop{background:#0b0804bf;backdrop-filter:blur(6px)}\n#utdoors6 dialog .ut6-x{height:44px;min-height:44px;width:44px;border-radius:50%;background:#120d08;color:white;display:grid;place-items:center;padding:0}\n#utdoors6 dialog .ut6-x svg{width:20px;height:20px}\n#utdoors6 dialog .ut6-inline .ut6-quiet{min-height:44px;border-radius:40px}\n#utdoors6 dialog [data-buy]{min-height:50px;border-radius:48px}\n#utdoors6 #ut-grid .ut6-tile:focus-visible .ut6-cta{background:#ffedc5}\n@media (hover:hover){\n #utdoors6 #ut-grid .ut6-tile:hover .ut6-cta,#utdoors6 #ut-grid :is(.ut6-fav:not([aria-pressed=true]),.ut-chat):hover{background:#ffe5a7}\n #utdoors6 #ut-grid .ut6-tile:hover .ut6-stage img{transform:scale(1.035)}\n #utdoors6 :is(.ut6-btn,.ut6-x):not(:disabled):hover{filter:brightness(1.1)}\n}\n@media(max-width:1110px){\n #utdoors6 .ut6-wrap{width:91%}\n #utdoors6 #ut-grid{grid-template-columns:repeat(3,minmax(0,1fr))}\n}\n@media(max-width:820px){\n #utdoors6 #ut-grid{grid-template-columns:repeat(2,minmax(0,1fr))}\n #utdoors6 dialog{border-radius:22px}\n}\n@media(max-width:720px){\n #utdoors6 .ut6-wrap{width:90%;padding-top:22px}\n #utdoors6 .ut6-hero .ut6-btn{min-height:48px;gap:10px;font-size:14px;padding:0 18px}\n #utdoors6 .ut6-tools :is(input[type=search],select),#utdoors6 .ut6-tools .ut6-saved{height:46px}\n #utdoors6 #ut-grid{gap:26px 13px;--series:27px;--title-h:28px;--row:91px;--price:24px;--action:51px}\n #utdoors6 #ut-grid .ut6-stage{aspect-ratio:1/1.52;border-radius:17px}\n #utdoors6 #ut-grid .ut6-fav{right:1px;top:1px;background:#fffdf6da}\n #utdoors6 #ut-grid :is(.ut6-fav,.ut-chat) svg{width:18px;height:18px}\n #utdoors6 #ut-grid .ut6-stock{max-width:calc(100% - 54px);left:8px;font-size:10px;letter-spacing:0}\n #utdoors6 #ut-grid .ut6-series{font-size:9px;letter-spacing:.08em}\n #utdoors6 #ut-grid .ut6-name{font-size:14px;letter-spacing:-.018em;line-height:1.25;-webkit-line-clamp:3}\n #utdoors6 #ut-grid .ut-tone{font-size:12px;line-height:1.28;-webkit-line-clamp:2}\n #utdoors6 #ut-grid .ut6-price{font-size:clamp(15px,4.2vw,17px)}\n #utdoors6 #ut-grid .ut6-price.ask{font-size:15px}\n #utdoors6 #ut-grid .ut6-cta{width:calc(100% - 49px);min-height:44px;gap:4px;font-size:12px}\n #utdoors6 #ut-grid .ut-chat{width:44px;height:44px}\n #utdoors6 .ut-page{gap:8px}\n #utdoors6 .ut-page button{min-height:44px;height:44px;width:44px}\n #utdoors6 dialog .ut6-inline .ut6-quiet{font-size:12px;gap:4px}\n #utdoors6 dialog [data-buy]{min-height:46px}\n}\n@media(max-width:420px){#utdoors6 #ut-grid .ut6-cta svg{display:none}}\n@media(max-width:355px){#utdoors6 #ut-grid .ut6-cta{font-size:11px}}\n@media(prefers-reduced-motion:reduce){\n #utdoors6 *{transition:none!important;animation:none!important}\n #utdoors6 #ut-grid .ut6-tile:hover .ut6-stage img{transform:none}\n}\n#utdoors6 :is(button,a,summary){-webkit-tap-highlight-color:rgba(193,143,54,.16)}\n#utdoors6 dialog .ut6-info h2:is(#ut-modal-name,#ut-name){font:500 clamp(26px,2.25vw,35px)/1.16 var(--h);letter-spacing:-.032em;overflow-wrap:anywhere;margin:8px 0 10px}\n#utdoors6 dialog .ut6-inline .ut6-quiet svg{width:17px;height:17px}\n@media(max-width:820px){\n #utdoors6 dialog .ut6-info h2:is(#ut-modal-name,#ut-name){font-size:clamp(22px,6.2vw,28px)}\n #utdoors6 dialog .ut6-inline .ut6-quiet svg{width:15px;height:15px}\n}\n#utdoors6 #ut-grid .ut6-name{-webkit-line-clamp:1}\n#utdoors6 #ut-grid .ut-tone{font-size:14px;line-height:1.4}\n@media(max-width:720px){#utdoors6 #ut-grid .ut-tone{font-size:13px;-webkit-line-clamp:3}}\n\n/* Общие элементы карточки, как в каталоге ВФД. */\n:is(#albero,#utdoors6) .io-line{display:flex;align-items:center;justify-content:space-between;gap:8px;color:#625341;font:500 13px/1.45 Arial,sans-serif;font-variant-numeric:tabular-nums;text-align:left}\n:is(#albero,#utdoors6) .io-like{display:grid;place-items:center;position:static;flex:0 0 44px;width:44px;height:44px;padding:0;border-radius:50%;background:#fffdf7;box-shadow:0 2px 12px #291b0f12;color:#67461a}\n:is(#albero,#utdoors6) .io-like svg{width:20px;height:20px;fill:none;stroke:currentColor}\n:is(#albero,#utdoors6) .io-like[aria-pressed=true]{background:#110e09;color:#ffda8b}\n:is(#albero,#utdoors6) .io-like[aria-pressed=true] svg{fill:currentColor}\n:is(#albero,#utdoors6) .io-options{margin:0 0 18px;text-align:left}\n:is(#albero,#utdoors6) .io-legend{font:600 13px/1.4 Arial,sans-serif;margin:12px 0 8px;color:#392d20}\n:is(#albero,#utdoors6) .io-choices{display:flex;gap:7px;flex-wrap:wrap}\n:is(#albero,#utdoors6) :is(.io-choice,.io-more){display:flex;align-items:center;gap:8px;max-width:100%;min-width:0;min-height:44px;color:#392d20;background:#fffdf9;border:1px solid #d6c9b8;border-radius:16px;padding:8px 13px;font:500 13px/1.25 Arial,sans-serif;text-align:left;overflow-wrap:anywhere;cursor:pointer;transition:background .16s,border-color .16s,color .16s}\n:is(#albero,#utdoors6) .io-choice[data-pick=color]{padding-left:8px}\n:is(#albero,#utdoors6) .io-choice img{display:block;flex:0 0 auto;width:26px;height:26px;object-fit:cover;object-position:50% 25%;border-radius:50%;box-shadow:0 0 0 1px #8e754655}\n:is(#albero,#utdoors6) .io-choice[aria-pressed=true]{color:#ffdc94;background:#18130e;border-color:#18130e}\n:is(#albero,#utdoors6) .io-choice[aria-pressed=true] img{box-shadow:0 0 0 1px #f4d293}\n:is(#albero,#utdoors6) .io-other{margin:18px 0;text-align:left}\n:is(#albero,#utdoors6) .io-more{margin:6px 0;text-decoration:none;padding:7px 10px;color:#392d20!important}\n:is(#albero,#utdoors6) .io-more img{width:34px;height:54px;object-fit:contain;flex:none}\n:is(#albero,#utdoors6) .io-more span{display:block;font:600 13px/1.35 Arial,sans-serif;min-width:0}\n:is(#albero,#utdoors6) .io-more small{display:block;color:#625341;font:400 12px/1.35 Arial,sans-serif;margin-top:3px}\n:is(#albero,#utdoors6) .io-more b{margin-left:auto;white-space:nowrap;font:600 13px/1.4 Arial,\"DejaVu Sans\",sans-serif}\n:is(#albero,#utdoors6) :is(.io-choice,.io-like,.io-more):focus-visible{outline:3px solid #b98939;outline-offset:2px}\n@media (hover:hover){:is(#albero,#utdoors6) :is(.io-choice[aria-pressed=false],.io-like[aria-pressed=false],.io-more):hover{border-color:#ad8039;background:#fff0d3}}\n@media(max-width:500px){\n :is(#albero,#utdoors6) .io-choice[data-pick=color]{flex:1 1 43%;padding-right:7px}\n :is(#albero,#utdoors6) .io-choice{font-size:12px}\n :is(#albero,#utdoors6) .io-choices{gap:6px}\n}\n@media(prefers-reduced-motion:reduce){:is(#albero,#utdoors6) :is(.io-choice,.io-more){transition:none}}\n",".ut6-hero");
   render(root, products);
   target.dataset.state = 'ready';
}
await start();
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
