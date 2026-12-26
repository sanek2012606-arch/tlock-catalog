window.MDPEntryFactory = function (data) {
  'use strict';
  const categories = [
    {id:'home',name:'Двери в дом'},
    {id:'apartment',name:'Двери в квартиру'},
    {id:'smart',name:'Двери со смарт-замками'}
  ];
  const models = new Map(data.models.map(m => [m.id, {...m,
    desc:m.desc.replace('подтвердить у производителя', 'уточните у менеджера')
  }]));
  const defaultPanel = list => list.find(p => p.finish === 'Белая лиственница')
    || list.find(p => p.price === 0 && p.image) || list.find(p => p.image) || list[0];
  const products = Array.from(models.values()).map(m => ({
    id:m.id, categories:m.tags, name:m.name, series:m.series, description:m.desc,
    image:m.image, image2:defaultPanel(data.panels[m.profile]).image || '',
    price:m.price, from:true, tags:[m.id,m.series,m.desc].join(' ')
  }));

  function fittingGroup(m, kit, lock) {
    if (kit?.hardwareSelectable) return kit.hardwareSelectable;
    if (kit?.hardwareName || m.lock === 'cyber' || m.lock === 'thermoCrystal' || lock?.smart) return;
    if (m.lock === 'smart' || m.lock === 'prime') return 'standard';
    if (m.lock === 'simple') return 'simple';
    if (m.lock === 'thermoSiberia' || m.lock === 'thermoSmart') return 'thermo';
    if (m.id === 'thermo-siberia-premium-graphite') return 'thermo-premium-graphite';
    if (m.id.startsWith('thermo-alaska')) return 'thermo-alaska';
  }

  function build(id, category, values = {}, changedKey = '') {
    const m = models.get(id);
    if (!m) throw new Error('Модель COMMAND DOORS не найдена.');
    const cat = categories.find(c => c.id === (m.tags.includes(category) ? category : m.tags[0]));
    // При смене модели фабрика сбрасывает комплектацию, сохраняя сторону открывания.
    const v = changedKey === 'product' ? {opening:values.opening} : values;
    const panels = data.panels[m.profile];
    const kit = data.kits[id];
    const locks = data.locks[m.lock] || [];
    const panel = panels.find(p => p.id === v.panel) || defaultPanel(panels);
    const lock = locks.find(l => l.id === v.lock)
      || (cat.id === 'smart' && locks.find(l => l.smart)) || locks[0];
    const handles = data.fittings[fittingGroup(m, kit, lock)] || [];
    const hardware = (changedKey !== 'lock' && handles.find(h => h.id === v.hardware)) || handles[0];
    const opening = v.opening === 'Левая' ? v.opening : 'Правая';
    const size = m.sizes.includes(v.size) ? v.size : m.sizes[0];
    const lockName = kit?.lockName || lock.name;
    const handleName = hardware?.name || kit?.hardwareName ||
      (lock?.smart ? 'Ручка встроена в электронный замок' : 'Заводская фурнитура');
    const fixedPanel = m.panelFixed || (panels.length === 1 && panel.group === 'Заводская комплектация');
    const fields = [];
    function add(key,label,type,value,choices,hint = '') {
      fields.push({key,label,type,value,choices,hint});
    }
    const simple = list => list.map(name => ({id:name,name}));
    add('panel','Внутренняя панель',fixedPanel ? 'fixed' : 'gallery',panel.id,
      panels.map(p => ({
        id:p.id, name:p.name, color:p.finish, image:p.image || '', group:p.group, price:p.price,
        description:p.label.includes(p.finish) ? p.note || '' : p.label
      })), fixedPanel ? 'Внутренняя отделка входит в заводской комплект.' : '');
    if (kit) {
      add('lock','Замковая группа','fixed','kit',
        [{id:'kit',name:lockName,images:kit.lockImages}], 'Замки входят в заводской комплект.');
    } else {
      add('lock','Замковая группа','gallery',lock.id,
        locks.map(l => ({id:l.id,name:l.name,images:l.images,description:l.desc?.replace('Доплата для этой модели на сайте не указана — уточняется','Доплату для этой модели уточните у менеджера'),price:l.price})));
    }
    if (hardware) {
      add('hardware','Фурнитура','gallery',hardware.id,handles);
    } else {
      add('hardware','Фурнитура','fixed','included',
        [{id:'included',name:handleName}],kit?.hardwareNote || '');
    }
    add('size','Размер дверного блока','select',size,simple(m.sizes));
    add('opening','Открывание','select',opening,simple(['Правая','Левая']));

    // Нет доплаты в прайсе — в корзину уходит только известная часть и признак уточнения.
    const parts = [[m,'цена двери'],[panel,'панель'],[lock,'замковая группа'],[hardware,'фурнитура']];
    const unknown = parts.filter(([item]) => item && item.price == null).map(([,label]) => label);
    const price = parts.reduce((sum,[item]) => sum + (item?.price ?? 0), 0);
    const pending = unknown.length > 0;
    const note = pending
      ? 'Показана известная часть стоимости. Уточните доплату у менеджера (' + unknown.join(', ') + ').'
      : 'Перед заказом подтвердите наличие и комплектацию у менеджера.';
    const inside = panel.name + ' · ' + panel.finish;
    const options = {
      'Категория двери':cat.name,'Серия':m.series,'Модель':m.name,'Внешняя сторона':m.name,
      'Внутренняя панель':inside,'Замковая группа':lockName,'Фурнитура':handleName,
      'Размер':size,'Открывание':opening,'Характеристики модели':m.desc
    };
    if (pending) {
      options['Известная часть суммы (не итог)'] = price.toLocaleString('ru-RU') + ' ₽';
      options['Примечание к расчёту'] = note;
    }
    const specs = [['Серия',m.series],['',m.desc],['Размеры',m.sizes.join(', ')]];
    return {fields, options, specs, image:m.image, image2:panel.image || '',
      outside:m.name, inside, price, pending, note};
  }
  return {categories, products, build};
};
