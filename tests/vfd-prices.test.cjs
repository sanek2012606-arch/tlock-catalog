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
    // A missing second opening must block the whole order, even after a valid first opening.
    const unavailable = p.priceBySize.findIndex(s => s.size === '600*2000');
    assert.equal(p.priceBySize[unavailable].price, null);
    onRequest(calculate(p, {doors: [{}, {sizeIndex: unavailable}]}));
    const quote = calculate(p, {doors: [{noDobor: true}]});
    assert.equal(quote.ok, true, id);
    const expected = leaf + 3 * m.box[m.defaultBox].price + 5 * m.casing[m.defaultCasing].price;
    assert.equal(quote.total, expected);
    assert.equal(quote.cartItem.price, expected);
  }
});

test('Эмалекс 32 серый · есть только цена полотна, без подмены на Рефлекс', () => {
  const p = products.get('Emalex 32_Steel');
  assert.equal(p.fullName, 'Эмалекс 32 | Эмалекс серый');
  assert.equal(p.price, 7020);
  assert.equal(p.kitPrice, null);
  assert.equal(p.accessories.length, 0);
  assert.equal(p.doorTypes.length, 0);
  assert.ok(info(p).manual);
  for (const mode of ['kit', 'leaf']) {
    const result = calculate(p, {mode, doors: [{noDobor: true, sides: 0}]});
    assert.equal(result.doors[0].leafPrice, 7020);
    onRequest(result);
  }
  const reflex = products.get('emalex-32-emalex-steel-reflex');
  assert.equal(reflex.price, 10740);
  assert.equal(calculate(reflex, {doors: [{noDobor: true}]}).total, 15690);
});

test('Все размеры · сумма в корзине равна расчёту, неизвестные цены блокируют заказ', () => {
  assert.equal(rows.length, 326);
  assert.equal(products.size, 326);
  let known = 0, missing = 0, manual = 0;
  for (const p of rows) {
    assert.ok(p.price > 0, p.id);
    const m = info(p);
    if (m.manual) manual++;
    for (const [sizeIndex, s] of p.priceBySize.entries()) {
      const result = calculate(p, {doors: [{sizeIndex}]});
      assert.equal(result.doors[0].leafPrice, s.price);
      if (s.price) known++;
      else missing++;
      if (!s.price || m.manual) {
        onRequest(result);
        if (!s.price) assert.match(result.error, /цену полотна/);
      } else {
        assert.equal(result.ok, true, p.id);
        assert.equal(result.total, result.lines.reduce((sum, line) => sum + line.sum, 0));
        assert.equal(result.cartItem.price, result.total);
      }
    }
  }
  assert.deepEqual({known, missing, manual}, {known: 1251, missing: 52, manual: 10});
});
