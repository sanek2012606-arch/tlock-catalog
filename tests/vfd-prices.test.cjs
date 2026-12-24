'use strict';
// node --test tests/vfd-prices.test.cjs
// Optional argument for a staging checkout: node tests/vfd-prices.test.cjs path/to/vfd
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const dir = process.argv[2] || path.join(__dirname, '../catalogs/vfd');
const read = file => fs.readFileSync(path.join(dir, file), 'utf8');
const env = {window: {}};
vm.runInNewContext(read('calculator.js'), env, {filename: 'calculator.js'});
const {info, calculate} = env.window.VFDCalc;
const cols = JSON.parse(read('products.json'));
const rows = cols.id[0].map((id, i) => Object.fromEntries(
  Object.entries(cols).map(([field, [values, index]]) => [field, values[index ? index[i] : i]])
));
const products = new Map(rows.map(p => [p.id, p]));

test('Целостность каталога · столбцы, уникальные ID, исполнения и размеры', () => {
  assert.ok(rows.length > 0);
  assert.equal(products.size, rows.length, 'Повторяющийся ID');
  for (const [field, [values, index]] of Object.entries(cols)) {
    assert.equal((index || values).length, rows.length, field);
    if (index) assert.ok(index.every(n => Number.isInteger(n) && n >= 0 && n < values.length), field);
  }
  const combinations = new Set(), codes = new Set();
  for (const p of rows) {
    assert.ok(typeof p.id === 'string' && p.id.trim() && p.id === p.id.trim());
    assert.ok(p.fullName?.trim() && p.image?.trim() && p.series?.trim() && p.covering?.trim(), p.id);
    const key = JSON.stringify([p.covering, p.series, p.fullName]);
    assert.ok(!combinations.has(key), p.fullName);
    combinations.add(key);
    assert.ok(Array.isArray(p.priceBySize) && p.priceBySize.length, p.id);
    const sizes = new Set();
    for (const s of p.priceBySize) {
      assert.ok(s.size?.trim() && !sizes.has(s.size), p.id);
      sizes.add(s.size);
      // A dealer's model code may apply to all widths. Factory size codes are unique.
      if (s.code) {
        assert.ok(s.code.trim() && !codes.has(s.code), s.code);
        codes.add(s.code);
      } else assert.ok(p.modelCode?.trim(), p.id);
      assert.ok(s.price === null || (Number.isFinite(s.price) && s.price > 0), p.id);
      if (s.estimate != null) {
        assert.equal(s.price, null, p.id);
        assert.ok(Number.isFinite(s.estimate) && s.estimate > 0, p.id);
      }
    }
  }
});

// Retail snapshot of 2026-12-14. Columns are 800 mm leaf and swing trim only.
// The initial VFD page totals excluded the leaf because 600 mm had no price.
const checked = {
  'vesta-polar-pg': [16440, 3062],
  'vesta-polar-pg-art-cloud': [20670, 3062],
  'amalia-polar-pc': [16440, 7112],
  'vesta-polar-pc-art-cloud': [20685, 7112],
  'amalia-ivory-pc-art-cloud': [21705, 4112],
  'vesta-ivory-pc': [17280, 4112],
  'vesta-ivory-pc-art-cloud': [21710, 4112],
  'amalia-ivory-pg-art-cloud': [21705, 4688],
  'vesta-ivory-pg-art-cloud': [21705, 4688],
  'amalia-ivory-art-cloud': [19610, 6112],
  'vesta-ivory-art-cloud': [19605, 6112],
  'amalia-polar-art-cloud': [18680, 5812]
};

function onRequest(result) {
  assert.equal(result.ok, false);
  assert.equal(result.total, null);
  assert.equal(result.cartItem, null);
  assert.match(result.summary, /по запросу/i);
  assert.doesNotMatch(result.summary + result.short, /Итого\s+\d/);
}

test('Веста и Амалия · цена 800 мм, погонаж и отдельный подбор', () => {
  for (const [id, [leaf, trim]] of Object.entries(checked)) {
    const p = products.get(id);
    assert.ok(p, id);
    assert.equal(p.price, leaf, id);
    assert.equal(p.kitPrice, null, id);
    assert.equal(p.doorTypes[0].options[0].setPrice, trim, id);
    const m = info(p);
    assert.equal(m.sizes[m.defaultSize].size, '800*2000');
    assert.equal(m.price, leaf);
    assert.equal(m.hasKit, false);
    assert.equal(m.mode, 'leaf');
    onRequest(calculate(p, {mode: 'kit'}));
    // A mixed order with a preliminary size must not increase the confirmed total.
    const unavailable = p.priceBySize.findIndex(s => s.size === '600*2000');
    assert.equal(p.priceBySize[unavailable].price, null);
    const mixed = calculate(p, {doors: [{}, {sizeIndex: unavailable}]});
    if (p.priceBySize[unavailable].estimate) {
      assert.equal(mixed.cartItem.pricePending, true);
      assert.match(mixed.cartItem.options['Предварительный расчёт'], /подтвердить/);
    } else onRequest(mixed);
    const quote = calculate(p, {doors: [{noDobor: true}]});
    assert.equal(quote.ok, true, id);
    const expected = leaf + 3 * m.box[m.defaultBox].price + 5 * m.casing[m.defaultCasing].price;
    assert.equal(quote.total, expected);
    assert.equal(quote.cartItem.price, expected);
  }
});

test('Серый Эмалекс 32 · отдельные позиции, доборы, неполные системы', () => {
  const door = products.get('Emalex 32_Steel');
  const m = info(door);
  assert.equal(door.kitPrice, null);
  assert.equal(m.hasKit, false);
  assert.equal(m.manual, '');
  onRequest(calculate(door, {mode: 'kit'}));
  for (const [sizeIndex, s] of door.priceBySize.entries()) {
    assert.equal(s.price, 7020);
    const r = calculate(door, {doors: [{sizeIndex, noDobor: true}]});
    assert.equal(r.total, 12420);
    assert.equal(r.cartItem.options['Артикул полотна'], s.code);
    assert.match(r.summary, /По отдельным позициям/);
    assert.deepEqual(Array.from(r.lines, x=>[x.qty,x.sum]), [[1,7020],[3,2700],[5,2700]]);
  }
  for(const [wall, cost] of [[80,0],[100,705],[180,705],[181,930],[231,1120],[280,1120]]) {
    assert.equal(calculate(door, {doors: [{wall}]}).total, 12420 + 3 * cost);
  }
  onRequest(calculate(door, {doors:[{wall:281}]}));
  for(const opening of ["1:0","1:1"]) onRequest(calculate(door, {doors:[{opening}]}));
  const reflex = products.get('emalex-32-emalex-steel-reflex');
  assert.equal(reflex.price, 10740);
  assert.equal(calculate(reflex, {doors: [{noDobor: true}]}).total, 15690);
});

test('Отдельный погонаж · профиль коробки и добора согласованы', () => {
  const prices = {
  "vesta-polar-pg": [
    1075,
    75,
    985
  ],
  "vesta-polar-pg-art-cloud": [
    1075,
    75,
    985
  ],
  "amalia-polar-pc": [
    1075,
    885,
    985
  ],
  "vesta-polar-pc-art-cloud": [
    1075,
    885,
    985
  ],
  "amalia-ivory-pc-art-cloud": [
    1135,
    255,
    1030
  ],
  "vesta-ivory-pc": [
    1135,
    255,
    1030
  ],
  "vesta-ivory-pc-art-cloud": [
    1135,
    255,
    1030
  ],
  "amalia-ivory-pg-art-cloud": [
    1135,
    370,
    1030
  ],
  "vesta-ivory-pg-art-cloud": [
    1135,
    370,
    1030
  ],
  "amalia-ivory-art-cloud": [
    1135,
    655,
    1030
  ],
  "vesta-ivory-art-cloud": [
    1135,
    655,
    1030
  ],
  "amalia-polar-art-cloud": [
    1075,
    625,
    985
  ],
  "Emalex 32_Steel": [
    900,
    540,
    705
  ]
};
  for (const [id,[box,casing,extension]] of Object.entries(prices)) {
    const p = products.get(id), m = info(p), r = calculate(p);
    assert.equal(m.hasKit, false);
    assert.equal(m.box[m.defaultBox].price,box);
    assert.equal(m.casing[m.defaultCasing].price,casing);
    assert.equal(r.doors[0].dobor.price,extension);
    assert.match(r.doors[0].dobor.label,/телескоп/);
    assert.equal(r.total,m.price+box*3+casing*5+extension*3);
  }
});

test('Предварительные цены · только проверенные артикулы и размеры', () => {
  const expected = new Map(Object.entries({
  "Ц0000073401": 16995,
  "Ц0000076588": 16995,
  "Ц0000079583": 20685,
  "Ц0000079585": 20685,
  "Ц0000079611": 16440,
  "Ц0000079612": 16440,
  "Ц0000079614": 16440,
  "Ц0000079595": 20685,
  "Ц0000079566": 16440,
  "Ц0000079567": 16440,
  "Ц0000079587": 20685,
  "Ц0000079617": 16440,
  "Ц0000079620": 16440,
  "Ц0000079633": 20685,
  "Ц0000079636": 20685,
  "Ц0000076734": 17280,
  "Ц0000076740": 21705,
  "Ц0000076872": 17280,
  "Ц0000076873": 17280
}));
  for (const p of rows) for (const [sizeIndex,s] of p.priceBySize.entries()) {
    if (s.basis === 'provisional') {
      assert.ok(s.estimate > 0 && !expected.has(s.code), p.id);
      continue;
    }
    assert.equal(s.estimate,expected.get(s.code),p.id);
    if(!s.estimate) continue;
    assert.equal(s.price,null);
    assert.equal(s.basis,p.id==='chester-cotton-white-art'?'retail':'peer');
    const r = calculate(p, {doors:[{sizeIndex}]});
    assert.equal(r.estimated,true);
    assert.equal(r.cartItem.pricePending,true);
    assert.ok(r.short.includes(s.code) && r.summary.includes(s.code));
    assert.match(r.short,/Предварительно/);
    assert.equal(r.doors[0].leafPrice,s.estimate);
    expected.delete(s.code);
  }
  assert.equal(expected.size,0);
});

test('Все размеры · сумма в корзине равна расчёту, неизвестные цены блокируют заказ', () => {
  let tested = 0;
  for (const p of rows) {
    const priced = p.priceBySize.some(s => s.price || s.estimate);
    assert.equal(!priced, !!p.onRequest, p.id);
    if (!priced) assert.equal(p.price, null, p.id);
    else assert.ok(p.price > 0 || p.priceBySize.some(s => s.basis === 'provisional'), p.id);
    const m = info(p);
    assert.equal(m.sizes.length, p.priceBySize.length, p.id);
    for (const [sizeIndex, s] of p.priceBySize.entries()) {
      const result = calculate(p, {doors: [{sizeIndex}]});
      tested++;
      assert.equal(result.doors[0].size, s.size, p.id);
      assert.equal(result.doors[0].leafPrice, s.price || s.estimate || null);
      if ((!s.price && !s.estimate) || m.manual) {
        onRequest(result);
        if (!s.price && !p.onRequest) assert.match(result.error, /цену полотна/);
      } else {
        assert.equal(result.ok, true, p.id);
        assert.equal(result.cartItem.pricePending, !!s.estimate, p.id);
        assert.equal(result.total, result.lines.reduce((sum, line) => sum + line.sum, 0));
        assert.equal(result.cartItem.price, result.total);
      }
    }
  }
  assert.equal(tested, rows.reduce((sum, p) => sum + p.priceBySize.length, 0));
});

test('ВФД · сохранены только распашные системы, прежние раздвижные расчёты не превращаются в новые', () => {
  const hardware = /раздвиж|track\b|направляющ|set\s*4\b|ролик/i;
  for (const p of rows) {
    assert.ok(p.doorTypes.every(type => /^распаш/i.test(type.name)), p.id);
    assert.ok(p.accessories.every(x => !hardware.test(x.name)), p.id);
    const m = info(p);
    assert.equal(m.defaultOpening, '0:0', p.id);
    assert.ok(m.openings.every(o => o.value === '' || /^0:[01]$/.test(o.value)), p.id);
    for (const o of m.openings) {
      const result = calculate(p, {doors: [{opening: o.value, noDobor: true}]});
      if (result.ok) {
        assert.doesNotMatch(result.summary + result.short, hardware);
        assert.equal(result.cartItem.price, result.total);
        assert.equal(result.leafCount, o.leaves);
        if (m.hasKit) {
          const base = m.kitPrice + m.price - m.reference;
          const single = p.doorTypes[0].options[0].setPrice;
          const extra = o.leaves === 2 ? (o.price - single > 2 ? o.price - single : 0) : 0;
          assert.equal(result.total, base + (o.leaves - 1) * m.price + extra, p.id);
        }
      }
    }
    for (const opening of ['1:0','1:1']) {
      const r = calculate(p, {doors: [{opening: '0:0'}, {opening}]});
      onRequest(r);
      assert.equal(r.partial, null);
      assert.doesNotMatch(r.summary + r.short, /распаш/i);
    }
  }
});

test('ВФД · защита сохранённой комплектации, даже если пришли старые данные', () => {
  const p = products.get('atum-5-cappuccino-white-cloud');
  // Simulate an old payload without relying on or publishing its retired prices.
  const mixed = {...p, doorTypes:[...p.doorTypes, {name:'Раздвижные', options:p.doorTypes[0].options}],
    accessories:[...p.accessories, {name:'TRACK 2M Верхний направляющий профиль'}, {name:'Ручка для раздвижной двери'}]};
  const m = info(mixed);
  assert.equal(m.openings.length, info(p).openings.length);
  assert.equal(m.extras.length, info(p).extras.length);
  const old = {sku: env.window.VFDCalc.skuFor(p), options:{'Проём':'стена 100 мм, Раздвижные · 1 полотно', 'Состав':'Раздвижная система × 1'}};
  const source = JSON.stringify(old);
  for (const state of [old, {mode:'sliding'}, {sliding:true}, {doors:[{opening:'1:0'}]},
    {extras:[{index:p.accessories.length,qty:1}]}]) {
    const r = calculate(mixed,state);
    onRequest(r);
    assert.equal(r.partial,null);
    assert.equal(r.lines.length,0);
    assert.doesNotMatch(r.summary,/распаш/i);
  }
  assert.equal(JSON.stringify(old),source);
  const fresh = calculate(p, {doors:[{opening:'0:0'}]});
  assert.equal(fresh.ok,true);
  assert.equal(env.window.VFDCalc.retired(fresh.cartItem),false);
});
