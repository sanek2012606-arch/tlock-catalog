/* Розничная комплектация UTDOORS. Ширина полотна в см, погонаж и стена в мм. */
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

  function writeText(product, result, note) {
    const list = result.lines.map(row => row.label + ' × ' + row.qty);
    const receipt = result.lines.map((row, i) => {
      const tail = row.detail ? ' (' + row.detail + ')' : '';
      return list[i] + ' · ' + rubles.format(row.sum) + tail;
    });
    const details = openingText(result.doors, true);
    const amount = result.ok ? 'Итого ' + rubles.format(result.total) : 'Комплект по запросу.';
    const comment = note && 'Комментарий · ' + note;
    const composition = list.join(' | ');
    result.summary = joinText([
      displayName(product), product.c, ...details, ...receipt, ...result.issues,
      amount, comment, 'Фурнитуру, доставку и монтаж рассчитаем отдельно.'
    ]);
    result.short = joinText([
      ...details, product.hidden ? receipt[0] : composition, ...result.issues, amount, comment
    ]);
    return composition;
  }

  function toCart(product, result, comment, composition, casingWidth) {
    const sku = 'UTD-' + String(product.id).toUpperCase();
    const doors = result.doors;
    const options = {};
    options[doors.length > 1 ? 'Проёмы' : 'Проём'] = openingText(doors, false).join(' | ');
    options['Состав'] = composition;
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
