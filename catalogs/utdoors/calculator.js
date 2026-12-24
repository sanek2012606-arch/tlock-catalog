(()=>{
'use strict';
const profiles = {
  "SOFT": [
    70,
    1,
    825,
    [
      [
        70,
        476
      ]
    ],
    [
      [
        100,
        595
      ],
      [
        150,
        935
      ],
      [
        200,
        1275
      ]
    ]
  ],
  "M": [
    67,
    0,
    646,
    [
      [
        65,
        340
      ],
      [
        100,
        459
      ]
    ],
    [
      [
        100,
        476
      ],
      [
        120,
        561
      ],
      [
        160,
        731
      ],
      [
        215,
        850
      ]
    ]
  ],
  "T": [
    67,
    0,
    646,
    [
      [
        65,
        340
      ],
      [
        100,
        459
      ]
    ],
    [
      [
        100,
        476
      ],
      [
        120,
        561
      ],
      [
        160,
        731
      ],
      [
        215,
        850
      ]
    ]
  ],
  "ST_WHITE": [
    70,
    0,
    680,
    [
      [
        70,
        434
      ],
      [
        100,
        536
      ]
    ],
    [
      [
        100,
        536
      ],
      [
        120,
        646
      ],
      [
        150,
        748
      ],
      [
        200,
        1054
      ]
    ]
  ],
  "ST_GRAPHITE": [
    80,
    0,
    825,
    [
      [
        70,
        476
      ]
    ],
    [
      [
        100,
        595
      ],
      [
        150,
        935
      ],
      [
        200,
        1275
      ]
    ]
  ],
  "ST_ALU": [
    80,
    0,
    825,
    [
      [
        70,
        434
      ]
    ],
    [
      [
        100,
        536
      ],
      [
        120,
        646
      ],
      [
        150,
        748
      ],
      [
        200,
        1054
      ]
    ]
  ],
  "CLASSIC_COLOR": [
    70,
    0,
    680,
    [
      [
        70,
        434
      ]
    ],
    [
      [
        100,
        536
      ],
      [
        120,
        646
      ],
      [
        150,
        748
      ],
      [
        200,
        1054
      ]
    ]
  ],
  "CLASSIC_WHITE": [
    80,
    0,
    825,
    [
      [
        70,
        434
      ],
      [
        100,
        536
      ]
    ],
    [
      [
        100,
        536
      ],
      [
        120,
        646
      ],
      [
        150,
        748
      ],
      [
        200,
        1054
      ]
    ]
  ],
  "L_PVC": [
    70,
    1,
    646,
    [
      [
        70,
        340
      ]
    ],
    [
      [
        100,
        476
      ],
      [
        120,
        561
      ],
      [
        150,
        731
      ],
      [
        200,
        850
      ]
    ]
  ],
  "L_LAM": [
    70,
    1,
    476,
    [
      [
        70,
        241
      ]
    ],
    [
      [
        100,
        332
      ],
      [
        120,
        383
      ],
      [
        150,
        553
      ],
      [
        200,
        697
      ]
    ]
  ]
};
const num=x=>Number.isSafeInteger(x)?x:typeof x==='string'&&/^\d+$/.test(x.trim())?Number(x):NaN;
const text=s=>String(s??'').trim();
const fmt=new Intl.NumberFormat('ru-RU');
const rub=n=>fmt.format(n)+' ₽';
const bars=n=>n>0?2*n+Math.ceil(n/2):0;
const key=p=>p.id;
function info(p){
 const {profile:id, p:price, width40:small, hidden:h}=p;
 const [boxDepth,estimated,boxPrice,trims,additions]=profiles[id]||[null,0,null,[],[]];
 const casing=trims.map(([width,price])=>({width,price,label:width+' мм'}));
 const dobor=additions.map(([width,price])=>({width,price}));
 const hidden=!!h,manual=hidden?'Для скрытой двери нужно отдельно подобрать алюминиевую систему.':!price?'Для этой модели нужно уточнить цену полотна и комплекта.':'';
 return {price,manual,hidden,widths:hidden?[]:small?[40,60,70,80,90]:[60,70,80,90],defaultWidth:80,profile:id||null,boxDepth,estimated:!!estimated,boxPrice,casing,defaultCasing:casing[0]?.width??null,dobor};
}
function calculate(p,settings={}){
 const m=info(p),note=text(settings.note),name=text(p.n);
 const raw=settings.doors===undefined?[{}]:Array.isArray(settings.doors)?settings.doors:[];
 const casingWidth=num(settings.casingWidth===undefined?m.defaultCasing:settings.casingWidth);
 const casing=m.casing.find(x=>x.width===casingWidth);
 const issues=[],lines=[],groups=new Map();
 const problem=s=>{if(s&&!issues.includes(s))issues.push(s)};
 function line(label,qty,unit,detail=''){
  if(qty&&unit)lines.push({label,qty,unit,sum:qty*unit,detail})
 }
 problem(m.manual);
 if(!name)problem('Выберите модель.');
 if(!m.hidden&&!raw.length)problem('Добавьте проём.');
 let faces=0,count=0;
 const doors=m.hidden?[]:raw.map((input,i)=>{
  const d=input||{},width=num(d.width===undefined?m.defaultWidth:d.width),wall=num(d.wall===undefined?100:d.wall),sides=num(d.sides===undefined?2:d.sides);
  const custom=!!d.custom,noDobor=!!d.noDobor;
  const validWidth=!custom&&m.widths.includes(width);
  const validWall=Number.isInteger(wall)&&wall>=50&&wall<=600;
  const validSides=[0,1,2].includes(sides);
  const leafPrice=validWidth?m.price:null;
  const requiredDobor=m.boxDepth&&validWall?Math.max(0,wall-m.boxDepth):0;
  const dobor=requiredDobor&&!noDobor?m.dobor.find(x=>x.width>=requiredDobor)||null:null;
  const error=!input||!validWidth?'Для нестандартного размера укажите ширину и высоту в комментарии.':
   !validWall?'Укажите толщину стены целым числом от 50 до 600 мм.':
   !validSides?'Укажите количество сторон для наличника.':
   !noDobor&&requiredDobor&&!dobor?'Нужен нестандартный добор на '+requiredDobor+' мм.':'';
  const status=error||(noDobor?'Без добора по вашему выбору.':!dobor?'Добор не требуется.':'Добор '+dobor.width+' мм'+(dobor.width>requiredDobor?', подрезка до '+requiredDobor+' мм':'')+'.');
  if(error)problem('Проём '+(i+1)+'. '+error);
  if(validWidth&&input&&validWall&&validSides){
   count++;faces+=sides;
   if(dobor){if(!groups.has(dobor))groups.set(dobor,[]);groups.get(dobor).push(i+1)}
  }
  return {width:validWidth?width:null,wall:validWall?wall:null,sides:validSides?sides:null,noDobor,custom,leafPrice,status,requiredDobor,dobor,error}
 });
 if(m.hidden)line('Полотно',1,m.price);
 else{
  line('Полотно',count,m.price);
  line('Коробка',bars(count),m.boxPrice,'Глубина '+(m.estimated?'около ':'')+m.boxDepth+' мм');
  if(faces&&!casing)problem('Выберите ширину наличника.');
  if(faces&&casing)line('Наличник '+casing.width+' мм',bars(faces),casing.price);
  for(const [item,ns] of [...groups].sort(([a],[b])=>a.width-b.width))line('Добор '+item.width+' мм',bars(ns.length),item.price,'Для '+(ns.length===1?'проёма':'проёмов')+' № '+ns.join(', '));
 }
 const partial=lines.reduce((s,x)=>s+x.sum,0)||null;
 if(!partial&&!issues.length)problem('Требуется уточнить стоимость комплекта.');
 const ok=!issues.length,total=ok?partial:null,error=issues.join(' ');
 const measures=doors.map(d=>d.width?d.width+'×200 см':'нестандартный размер');
 const desc=doors.map((d,i)=>[doors.length>1?'№'+(i+1):'',measures[i],d.wall?'стена '+d.wall+' мм':'толщину уточнить',['без наличника','наличник с одной стороны','наличник с двух сторон'][d.sides],d.status].filter(Boolean).join(', '));
 const final=ok?'Итого '+rub(total):'Полный расчёт по запросу.';
 const comment=note?'Комментарий · '+note:'';
 const composition=lines.map(x=>x.label+' × '+x.qty).join(' | ');
 const request=m.manual||issues.find(x=>!x.startsWith('Проём '))||'';
 const summary=['UTDOORS · '+name,text(p.c),...desc,...lines.map(x=>x.label+' × '+x.qty+' · '+rub(x.sum)+(x.detail?' ('+x.detail+')':'')),...issues.filter(x=>!x.startsWith('Проём ')),final,comment,'Без учёта фурнитуры, доставки и монтажа.'].filter(Boolean).join('\n');
 const short=[...desc,composition,m.hidden&&m.price?'Цена полотна '+rub(m.price):'',request,final,comment].filter(Boolean).join('\n');
 let cartItem=null;
 if(ok){
  const options={[count>1?'Проёмы':'Проём']:doors.map((d,i)=>[count>1?'№'+(i+1):'','стена '+d.wall+' мм',['без наличника','наличник с одной стороны','наличник с двух сторон'][d.sides],d.noDobor?'без добора':d.dobor?'добор '+d.dobor.width+' мм':''].filter(Boolean).join(', ')).join(' | '),'Состав':composition};
  if(note)options['Комментарий']=note;
  const sku='UTD-'+key(p).toUpperCase(),size=measures.join(', ');
  const token=JSON.stringify([sku,p.n,p.c,total,size,options]);
  let hash=2166136261;
  for(let i=0;i<token.length;i++)hash=Math.imul(hash^token.charCodeAt(i),16777619);
  cartItem={id:'utdoors-set-'+sku+'-'+(hash>>>0).toString(36),sku,title:'UTDOORS · '+name,category:'Межкомнатные двери',price:total,pricePending:false,quantity:1,unit:'компл.',image:p.i,size,options,description:summary}
 }
 return {ok,error,total,partial,cartItem,summary,short,doors,lines,issues}
}
window.UTCalc={info,calculate};
})();



(function () {
  'use strict';

  const format = new Intl.NumberFormat('ru-RU');
  const money = n => Number.isFinite(n) && n > 0 ? format.format(n) + ' ₽' : 'По запросу';
  const phone = '<a class="alc-btn" href="tel:+79168371959" style="display:flex;align-items:center;justify-content:center;text-align:center;text-decoration:none">Позвонить Александру</a>';

  function regularPanel() {
    return [
      '<div class="alc-head">',
        '<div class="alc-kicker">UTDOORS · РАСЧЁТ КОМПЛЕКТА</div>',
        '<h4 class="alc-title">Рассчитать двери и комплектующие</h4>',
        '<div class="alc-sub">Добавьте каждый проём отдельно. Выберите ширину полотна, укажите толщину стены и количество сторон наличника. Высота полотна — 200 см. Стоимость обновляется автоматически.</div>',
      '</div>',
      '<div class="alc-section-title">1. Размеры дверей</div>',
      '<div id="uc-doors"></div>',
      '<button type="button" class="alc-add" data-uc-action="add">＋ Добавить ещё дверь</button>',
      '<div class="alc-section-title">2. Комплектующие</div>',
      '<div class="alc-selects"><div class="alc-field">',
        '<label for="uc-casing-width">Ширина наличника</label>',
        '<select id="uc-casing-width"></select>',
        '<div class="alc-help">Количество зависит от числа сторон наличника для каждой двери.</div>',
      '</div></div>',
      '<div class="alc-help alc-general-help">Коробка и доборы подбираются по серии двери и толщине стены.</div>',
      '<div class="alc-warning" id="uc-warning" hidden></div>',
      '<div class="alc-results">',
        '<div class="alc-result-head">3. Итог комплектации</div>',
        '<div id="uc-lines"></div>',
        '<div class="alc-total"><span>Итого за заказ</span><strong id="uc-grand" aria-live="polite"></strong></div>',
        '<div class="alc-total-note" id="uc-total-note"></div>',
      '</div>',
      '<details class="alc-manager">',
        '<summary>Комментарий к заказу</summary>',
        '<div class="alc-manager-grid">',
          '<p class="alc-manager-note">Укажите пожелания к комплектации или монтажу.</p>',
          '<div class="alc-field"><label for="uc-note">Комментарий</label>',
            '<textarea id="uc-note" data-uc-note maxlength="500" placeholder="Направление открывания, особые условия"></textarea>',
          '</div>',
        '</div>',
      '</details>',
      '<div class="alc-actions">',
        '<button class="alc-btn alc-btn-primary" type="button" data-uc-action="cart">Добавить комплект в общую корзину</button>',
        '<button class="alc-btn" type="button" data-uc-action="copy">Скопировать расчёт</button>',
        '<button class="alc-btn" type="button" data-uc-action="send">Открыть чат с Александром</button>',
        phone,
      '</div>',
      '<div class="alc-cart-note"></div>',
      '<div class="alc-feedback" role="status"></div>'
    ].join('');
  }

  function hiddenPanel() {
    return [
      '<div class="alc-head">',
        '<div class="alc-kicker">UTDOORS · СКРЫТЫЕ ДВЕРИ</div>',
        '<h4 class="alc-title">Индивидуальный расчёт</h4>',
        '<div class="alc-sub">Для скрытой двери отдельно подберём алюминиевую систему под ваш проём.</div>',
      '</div>',
      '<div class="alc-total"><span>Цена полотна</span><strong></strong></div>',
      '<div class="alc-actions">',
        '<button class="alc-btn alc-btn-primary" type="button" data-uc-action="send">Обсудить с Александром</button>',
        phone,
      '</div>',
      '<div class="alc-feedback" role="status"></div>'
    ].join('');
  }

  function makeDoor() {
    const row = document.createElement('div');
    row.className = 'alc-door';
    row.innerHTML = [
      '<div class="alc-door-head">',
        '<span class="alc-door-title">Дверь <span data-door-index-label></span></span>',
        '<button type="button" class="alc-remove" data-uc-action="remove">Удалить дверь</button>',
      '</div>',
      '<div class="alc-fields">',
        '<div class="alc-field"><label>Ширина полотна</label><select data-door-field="width"></select></div>',
        '<div class="alc-field"><label>Высота полотна</label><div class="alc-fixed-value">200 см</div></div>',
        '<div class="alc-field"><label>Толщина стены, мм</label>',
          '<input type="number" min="50" max="600" step="1" inputmode="numeric" data-door-field="wall" required>',
        '</div>',
        '<div class="alc-field"><label>Наличник на этой двери</label>',
          '<select data-door-field="sides">',
            '<option value="2">С двух сторон</option>',
            '<option value="1">С одной стороны</option>',
            '<option value="0">Без наличника</option>',
          '</select>',
        '</div>',
      '</div>',
      '<div class="alc-custom-toggle alc-dobor-toggle">',
        '<input type="checkbox" data-door-no-dobor>',
        '<label>Без добора<small>Не включать добор в стоимость этой двери.</small></label>',
      '</div>',
      '<div class="alc-door-status" data-door-status></div>'
    ].join('');
    return row;
  }

  window.UTMountCalc = function (panel, product, callbacks = {}) {
    const calc = window.UTCalc;
    const info = calc.info(product);
    const initial = callbacks.initial || {};
    const one = (selector, root = panel) => root.querySelector(selector);
    const fields = (row, key) => one('[data-door-field="' + key + '"]', row);
    panel.setAttribute('aria-label', info.hidden ? 'Цена и подбор скрытой двери' : 'Калькулятор комплектации двери UTDOORS');
    panel.innerHTML = info.hidden ? hiddenPanel() : regularPanel();

    const feedback = one('.alc-feedback');
    const host = one('#uc-doors');
    const casing = one('#uc-casing-width');
    const note = one('[data-uc-note]');
    const list = one('#uc-lines');
    const cart = one('[data-uc-action="cart"]');
    const chat = one('[data-uc-action="send"]');
    const call = one('.alc-actions a');
    let copiedField = null;

    function snapshot() {
      if (info.hidden) return {};
      return {
        casingWidth: casing.value,
        note: note.value,
        doors: Array.from(host.children, row => ({
          width: fields(row, 'width').value,
          wall: fields(row, 'wall').value,
          sides: fields(row, 'sides').value,
          noDobor: one('[data-door-no-dobor]', row).checked
        }))
      };
    }

    function addDoor(value = {}) {
      const row = makeDoor();
      const width = fields(row, 'width');
      for (const w of info.widths) width.add(new Option(w === 40 ? '40 см (Т1)' : w + ' см', w));
      if (value.width != null && !info.widths.includes(Number(value.width))) {
        width.add(new Option('Уточнить ширину', ''));
        width.value = '';
      } else {
        width.value = String(value.width ?? info.defaultWidth);
      }
      fields(row, 'sides').value = String(value.sides ?? 2);
      fields(row, 'wall').value = String(value.wall ?? 100);
      one('[data-door-no-dobor]', row).checked = !!value.noDobor;
      host.append(row);
      return row;
    }

    function numberDoors() {
      Array.from(host.children).forEach((row, i) => {
        row.dataset.doorIndex = i;
        one('[data-door-index-label]', row).textContent = i + 1;
        const remove = one('[data-uc-action="remove"]', row);
        remove.dataset.doorIndex = i;
        remove.disabled = host.children.length === 1;
        remove.setAttribute('aria-label', 'Удалить дверь ' + (i + 1));
        row.querySelectorAll('[data-door-field], [data-door-no-dobor]').forEach(field => {
          field.dataset.doorIndex = i;
          field.id = 'uc-' + (field.dataset.doorField || 'no-dobor') + '-' + i;
          one('label', field.parentElement).htmlFor = field.id;
        });
      });
    }

    function line(title, detail, amount) {
      const row = document.createElement('div');
      row.className = 'alc-line';
      const label = document.createElement('span');
      label.textContent = title;
      if (detail) {
        const small = document.createElement('small');
        small.textContent = detail;
        label.append(small);
      }
      const price = document.createElement('b');
      price.textContent = amount;
      row.append(label, price);
      list.append(row);
    }

    function refresh() {
      const state = snapshot();
      const value = calc.calculate(product, state);
      feedback.textContent = '';
      copiedField?.remove();
      if (info.hidden) {
        one('.alc-total strong').textContent = money(info.price);
        return value;
      }
      const excluded = [];
      value.doors.forEach((door, i) => {
        const row = host.children[i];
        const status = one('[data-door-status]', row);
        status.textContent = (door.wall ? 'Стена ' + door.wall + ' мм · ' : '') + door.status;
        status.classList.toggle('is-custom', !!door.error);
        fields(row, 'wall').setAttribute('aria-invalid', String(!door.wall));
        if (door.noDobor) excluded.push(i + 1);
      });

      list.replaceChildren();
      if (!info.price) line('Дверные полотна · ' + state.doors.length + ' шт.', '', 'По запросу');
      for (const item of value.lines) {
        line(item.label + ' · ' + item.qty + ' шт.', item.detail, money(item.sum));
      }
      if (excluded.length) line('Добор исключён', 'Проёмы № ' + excluded.join(', '), 'Не включён');
      const warnings = value.issues.slice();
      if (info.estimated) warnings.push('Для подбора добора принята ориентировочная глубина коробки ' + info.boxDepth + ' мм.');
      const warning = one('#uc-warning');
      warning.textContent = warnings.join(' ');
      warning.hidden = !warnings.length;
      one('#uc-grand').textContent = value.ok ? money(value.total) : 'По запросу';
      one('#uc-total-note').textContent = value.ok
        ? 'Фурнитура, доставка и установка не включены.'
        : 'Стоимость комплекта уточнит Александр. В таблице показаны известные позиции.';
      cart.textContent = value.ok ? 'Добавить комплект в общую корзину' : 'Уточнить стоимость комплекта';
      chat.style.display = value.ok ? '' : 'none';
      call.style.display = value.ok ? 'none' : 'flex';
      one('.alc-cart-note').textContent = value.ok
        ? 'Комплект добавится в корзину одной позицией с размерами, погонажем и выбранными параметрами.'
        : 'В чате можно передать размеры и состав заказа для расчёта.';
      return value;
    }

    async function copy(summary) {
      let ok = false;
      try {
        await navigator.clipboard.writeText(summary);
        ok = true;
      } catch {
        if (!panel.contains(feedback)) return;
        copiedField = document.createElement('textarea');
        copiedField.readOnly = true;
        copiedField.setAttribute('aria-label', 'Текст расчёта');
        copiedField.style.cssText = 'width:100%;height:130px;display:block;margin-top:8px';
        copiedField.value = summary;
        panel.append(copiedField);
        copiedField.select();
        try { ok = document.execCommand('copy'); } catch {}
        if (ok) copiedField.remove();
      }
      feedback.textContent = ok ? 'Расчёт скопирован.' : 'Текст выделен. Скопируйте его вручную.';
    }

    function addToCart(item) {
      const api = window.MDPCart;
      if (!api || typeof api.add !== 'function') {
        feedback.textContent = 'Корзина недоступна. Скопируйте расчёт или напишите Александру.';
        return;
      }
      try {
        if (api.add(item) === false) throw new Error();
      } catch {
        feedback.textContent = 'Не удалось добавить комплект. Скопируйте расчёт или напишите Александру.';
        return;
      }
      callbacks.close?.();
      if (typeof api.open === 'function') api.open();
      else callbacks.toast?.('Комплект добавлен в корзину.');
    }

    panel.oninput = panel.onchange = event => {
      if (!info.hidden && event.target.matches('[data-door-field], [data-door-no-dobor], #uc-casing-width, [data-uc-note]')) refresh();
    };
    panel.onclick = event => {
      const button = event.target.closest('[data-uc-action]');
      if (!button || !panel.contains(button) || button.disabled) return;
      const action = button.dataset.ucAction;
      if (action === 'add') {
        const row = addDoor();
        numberDoors();
        refresh();
        fields(row, 'width').focus({preventScroll: true});
        row.scrollIntoView({block: 'center'});
      } else if (action === 'remove') {
        if (host.children.length <= 1) return;
        button.closest('.alc-door').remove();
        numberDoors();
        refresh();
      } else {
        const value = refresh();
        if (action === 'copy') copy(value.summary);
        else if (action === 'cart' && value.ok) addToCart(value.cartItem);
        else if (action === 'send' || action === 'cart') callbacks.chat(value.summary);
      }
    };

    if (!info.hidden) {
      for (const option of info.casing) casing.add(new Option(option.label + ' · ' + money(option.price) + '/шт.', option.width));
      const firstWidth = Number(initial.casingWidth);
      casing.value = String(info.casing.some(x => x.width === firstWidth) ? firstWidth : info.defaultCasing);
      note.value = initial.note || '';
      if (note.value) one('.alc-manager').open = true;
      if (Array.isArray(initial.doors) && initial.doors.length) initial.doors.forEach(addDoor);
      else addDoor();
      numberDoors();
    }
    refresh();
    const getSummary = () => calc.calculate(product, snapshot()).summary;
    getSummary.state = snapshot;
    return getSummary;
  };
})();
