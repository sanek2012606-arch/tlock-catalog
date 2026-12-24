// UTDOORS — конструктор входных дверей со сменной панелью.
window.MDPEntryFactory = function (data) {
  'use strict';
  const categories = [{id: 'utdoors', name: data.title}];
  const products = data.doors.map(({id, name, color, price, image, sizes}) => ({
    id, name, color, price, image,
    categories: ['utdoors'],
    from: false,
    tags: ['UTDOORS', ...sizes.map(size => size.id)].join(' ')
  }));
  const label = item => item.name + ' · ' + item.color;
  const money = n => n.toLocaleString('ru-RU') + ' ₽';

  function build(id, category, values = {}) {
    const door = data.doors.find(item => item.id === id);
    if (!door || category !== 'utdoors') throw new Error('Выберите полотно UTDOORS из каталога.');
    const panel = data.panels.find(item => item.id === values.panel);
    // При смене модели сохраняем подходящий размер, иначе выбираем больший.
    const size = door.sizes.find(s => s.id === values.size) || door.sizes[door.sizes.length - 1];
    const opening = data.openings.find(o => o.id === values.opening) || data.openings[0];
    const outside = label(door);
    const inside = panel ? label(panel) : '';
    const options = {
      'Производитель': 'UTDOORS',
      'Тип двери': 'Входная дверь со сменной панелью',
      'Полотно': outside,
      'Цена полотна': money(door.price),
      'Сменная панель': inside || 'Не выбрана',
      ...(panel && {'Доплата за панель': money(panel.price)}),
      'Размер': size.name,
      'Открывание': opening.name
    };
    return {
      fields: [
        {key: 'panel', label: 'Сменная внутренняя панель', type: 'gallery',
          value: panel ? panel.id : '', choices: data.panels, hint: 'Цена панели прибавляется к стоимости полотна.'},
        {key: 'size', label: 'Размер двери', type: 'select', value: size.id, choices: door.sizes},
        {key: 'opening', label: 'Сторона открывания', type: 'select', value: opening.id, choices: data.openings}
      ],
      options,
      specs: [
        ['Конструкция', 'Стальная'],
        ['Внутренняя панель', 'Сменная, МДФ'],
        ['Доступные размеры', door.sizes.map(s => s.name).join(' / ')],
        ['', 'Для модели «Титан» указаны толщина полотна 92 мм, сталь 1,2 мм, пенополистирольное заполнение, три контура уплотнения и замки Галеон 816/817. Комплектацию выбранной модели уточните перед заказом.']
      ],
      image: door.image,
      image2: panel ? panel.image : '',
      outside, inside,
      price: panel ? door.price + panel.price : null,
      pending: false,
      from: false,
      note: panel ? 'Стоимость включает полотно и сменную внутреннюю панель.' : 'Полотно стоит ' + money(door.price) + '.',
      error: panel ? '' : 'Для расчёта выберите сменную внутреннюю панель.'
    };
  }
  return {categories, products, build};
};
