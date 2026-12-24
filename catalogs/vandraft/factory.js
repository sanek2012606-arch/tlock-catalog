/* VANDRAFT. Обе панели выбираются покупателем. Цены каждой панели — отдельные розничные слагаемые. */
window.MDPEntryFactory = function (data) {
  'use strict';
  const types = ['apartment', 'home', 'glass'];
  const products = [];
  const models = new Map();
  const choice = (values, prefix) => values.map((name, i) => ({ id: prefix + (i + 1), name }));
  const sizes = choice(data.sizes, 'size-');
  const openings = choice(data.openings, 'opening-');
  const molding = choice(data.molding, 'trim-');
  const handles = data.hardware.map((h, i) => ({
    id: 'handle-' + (i + 1), name: h.name, description: h.kind, price: h.price,
    image: h.image, fallback: h.backupImage
  }));
  function panel(type, side, row) {
    // Одинаковые названия и цвета с разными фото остаются разными вариантами.
    const [uid, title, color, price, file, variant] = row;
    const name = title + (variant ? ' · вариант ' + variant : '');
    return { id: 'vd-' + type + '-' + side + '-' + uid, name, color, price, image: data.base + file };
  }
  function specifications(text) {
    const [description, technical] = text.split(' Технические характеристики ');
    return [['Описание модели', description.replace(/^Описание модели /, '')],
      ['Технические характеристики', technical]];
  }
  const categories = data.categories.map((cat, i) => {
    const id = types[i];
    const inside = cat.inside.map(row => panel(id, 'in', row));
    const extras = cat.extras.map((x, j) => ({ ...x, id: id + '-extra-' + (j + 1) }));
    const specs = specifications(cat.spec);
    for (const row of cat.out) {
      const out = panel(id, 'out', row);
      const trim = data.allowed.some(([title, color]) => title === row[1] && color === out.color);
      const item = { ...out, categories: [id], from: false, description: cat.desc, tags: cat.name + ' ' + cat.type + ' VANDRAFT' };
      models.set(out.id, { id, type: cat.type, out, inside, extras, trim, specs });
      products.push(item);
    }
    return { id, name: cat.name };
  });

  function quote(out, inside, handle, extras) {
    if (!inside) return { price: null, from: false };
    const price = extras.reduce((n, x) => n + x.price, out.price + inside.price + handle.price);
    return { price, from: extras.some(x => x.from) };
  }

  const label = p => p.name + ' · ' + p.color;
  const money = n => n.toLocaleString('ru-RU') + ' ₽';
  const charge = x => x.name + (x.price ? ' (' + (x.from ? 'от ' : '+') + money(x.price) + ')' : '');
  function build(id, category, values = {}, changedKey = '') {
    const model = models.get(id);
    if (!model || category !== model.id) throw new RangeError('Эта внешняя панель недоступна для выбранного типа двери.');
    const { type, out, inside, extras, trim, specs } = model;
    const fields = [];
    function pick(key, title, kind, choices, required = false) {
      const selected = choices.find(x => x.id === values[key]) || (required ? null : choices[0]);
      fields.push({ key, label: title, type: kind, choices, value: selected ? selected.id : '' });
      return selected;
    }
    const inner = pick('panel', 'Внутренняя панель', 'gallery', inside, true);
    const size = pick('size', 'Размер двери', 'select', sizes);
    const opening = pick('opening', 'Тип открывания', 'select', openings);
    const trimChoice = trim ? pick('molding', 'Молдинг', 'select', molding) : null;
    const handle = pick('hardware', 'Выберите ручку', 'gallery', handles);
    const selected = extras.filter(x => Array.isArray(values.extras) && values.extras.includes(x.id));
    if (extras.length) fields.push({ key: 'extras', label: 'Дополнительные опции и услуги', type: 'checks',
      choices: extras, value: selected.map(x => x.id) });

    const { price, from } = quote(out, inner, handle, selected);
    const error = inner ? '' : 'Для расчёта выберите внутреннюю панель.';
    const outside = label(out);
    const insideName = inner ? label(inner) : '';
    let note = from
      ? 'В сумму входят услуги с ценой «от». Окончательную стоимость подтвердит менеджер.'
      : 'Наличие и совместимость выбранных вариантов подтвердит менеджер.';
    // В исходном конструкторе 860 мм доступны для каждого типа, но в уличных спецификациях указано только 960 мм.
    if (category !== 'apartment' && size === sizes[1]) note += ' Уточните возможность изготовления шириной 860 мм.';
    const options = {
      'Производитель': 'VANDRAFT', 'Тип двери': type, 'Внешняя панель': outside,
      'Внутренняя панель': insideName || 'Не выбрана', 'Размер': size.name, 'Открывание': opening.name,
      'Фурнитура': charge(handle), 'Молдинг': trimChoice ? trimChoice.name : 'Не применяется',
      'Дополнительные опции': selected.length ? selected.map(charge).join(', ') : 'Не выбраны',
      'Расчёт': from ? 'Предварительная стоимость от ' + money(price) : 'Предварительная стоимость',
      'Комментарий конструктора': note
    };
    return { fields, options, specs, image: out.image, image2: inner ? inner.image : '',
      outside, inside: insideName, price, from, pending: false, note, error };
  }
  return { categories, products, build };
};
