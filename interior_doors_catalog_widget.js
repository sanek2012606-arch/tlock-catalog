/* Каталог межкомнатных дверей для Tilda */
(function (window, document) {
  'use strict';

  var root = document.getElementById('interior-doors-catalog');
  if (!root || root.getAttribute('data-mdp-ready') === '1') return;
  root.setAttribute('data-mdp-ready', '1');

  var products = Array.isArray(window.INTERIOR_DOORS_PRODUCTS) ? window.INTERIOR_DOORS_PRODUCTS : [];
  if (!products.length) {
    root.innerHTML = '<div class="mdp-fallback">Каталог загружается. Обновите страницу через несколько секунд.</div>';
    return;
  }

  var pageSize = 24;
  var currentPage = 1;
  var state = { search: '', covering: '', series: '', color: '', sort: 'popular' };
  var currentProduct = null;

  var styles = [
    '.mdp-catalog{--ink:#211d19;--gold:#a9834e;--gold2:#876338;--paper:#f7f3ec;--line:#e6ded1;--muted:#776f65;color:var(--ink);font-family:Arial,Helvetica,sans-serif;max-width:1440px;margin:0 auto}',
    '.mdp-catalog *{box-sizing:border-box}',
    '.mdp-catalog button,.mdp-catalog input,.mdp-catalog select{font:inherit}',
    '.mdp-head{display:flex;align-items:flex-end;justify-content:space-between;gap:22px;margin:0 0 23px}',
    '.mdp-title{font-family:Georgia,serif;font-size:clamp(29px,4vw,43px);line-height:1.12;font-weight:600;letter-spacing:-.4px;margin:0}',
    '.mdp-subtitle{color:var(--muted);font-size:14px;line-height:1.5;margin:9px 0 0}',
    '.mdp-total{flex:0 0 auto;color:var(--gold2);font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}',
    '.mdp-filters{display:grid;grid-template-columns:minmax(210px,2fr) repeat(3,minmax(140px,1fr)) minmax(150px,1fr);gap:10px;padding:13px;background:var(--paper);border:1px solid var(--line);border-radius:14px;margin-bottom:19px}',
    '.mdp-control{width:100%;height:46px;padding:0 13px;border:1px solid #ddd3c4;border-radius:9px;background:#fff;color:var(--ink);font-size:14px;outline:none}',
    '.mdp-control:focus{border-color:var(--gold);box-shadow:0 0 0 3px rgba(169,131,78,.13)}',
    '.mdp-search{min-width:0}',
    '.mdp-bar{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 2px 14px;color:var(--muted);font-size:13px}',
    '.mdp-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}',
    '.mdp-card{min-width:0;background:#fff;border:1px solid var(--line);border-radius:13px;overflow:hidden;transition:transform .18s ease,box-shadow .18s ease,border-color .18s ease}',
    '.mdp-card:hover{transform:translateY(-3px);border-color:#d1bd9d;box-shadow:0 12px 30px rgba(34,27,19,.08)}',
    '.mdp-photo{position:relative;display:flex;align-items:center;justify-content:center;height:285px;padding:14px;background:linear-gradient(180deg,#fbfaf7 0%,#f2eee7 100%)}',
    '.mdp-photo img{width:100%;height:100%;object-fit:contain;display:block}',
    '.mdp-no-photo{font-size:12px;color:#a39a8c;text-align:center}',
    '.mdp-hit{position:absolute;top:12px;left:12px;background:var(--gold);color:#fff;padding:6px 9px;border-radius:20px;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.06em}',
    '.mdp-card-body{padding:15px 15px 16px}',
    '.mdp-series{font-size:11px;color:var(--gold2);font-weight:700;letter-spacing:.08em;text-transform:uppercase;margin-bottom:7px}',
    '.mdp-name{font-family:Georgia,serif;font-size:19px;line-height:1.25;font-weight:600;min-height:48px;margin:0 0 7px}',
    '.mdp-cover{font-size:12px;color:var(--muted);min-height:18px}',
    '.mdp-card-bottom{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:16px}',
    '.mdp-price{font-size:18px;font-weight:700;white-space:nowrap}',
    '.mdp-price small{font-size:11px;color:var(--muted);font-weight:400}',
    '.mdp-more{border:1px solid var(--gold);background:transparent;color:var(--gold2);padding:10px 12px;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap;transition:background .15s,color .15s}',
    '.mdp-more:hover{background:var(--gold);color:#fff}',
    '.mdp-empty{padding:48px 20px;text-align:center;border:1px dashed #d7c8b3;border-radius:12px;color:var(--muted)}',
    '.mdp-load-wrap{text-align:center;padding:25px 0 5px}',
    '.mdp-load{border:0;background:var(--ink);color:#fff;border-radius:9px;padding:14px 28px;font-size:13px;font-weight:700;cursor:pointer}',
    '.mdp-load:hover{background:var(--gold2)}',
    '.mdp-modal{position:fixed;inset:0;z-index:999999;display:none;align-items:center;justify-content:center;padding:20px;background:rgba(20,17,14,.72)}',
    '.mdp-modal.mdp-open{display:flex}',
    '.mdp-dialog{position:relative;width:min(1040px,100%);max-height:92vh;overflow:auto;background:#fff;border-radius:16px;box-shadow:0 25px 80px rgba(0,0,0,.25)}',
    '.mdp-close{position:sticky;top:12px;float:right;z-index:3;margin:12px 12px -48px 0;width:36px;height:36px;border:0;border-radius:50%;background:#fff;color:#2b2722;font-size:23px;line-height:1;cursor:pointer;box-shadow:0 2px 12px rgba(0,0,0,.12)}',
    '.mdp-detail{display:grid;grid-template-columns:minmax(280px,.88fr) minmax(0,1.12fr)}',
    '.mdp-detail-photo{display:flex;align-items:center;justify-content:center;min-height:500px;padding:30px;background:var(--paper)}',
    '.mdp-detail-photo img{width:100%;max-height:620px;object-fit:contain}',
    '.mdp-detail-info{padding:38px 38px 32px}',
    '.mdp-kicker{color:var(--gold2);text-transform:uppercase;letter-spacing:.09em;font-size:11px;font-weight:700}',
    '.mdp-detail-title{font-family:Georgia,serif;font-size:clamp(25px,3vw,34px);line-height:1.15;margin:9px 0 10px}',
    '.mdp-desc{color:#655e54;font-size:14px;line-height:1.6;margin:0 0 17px}',
    '.mdp-detail-price{font-size:25px;font-weight:700;margin:14px 0 18px}',
    '.mdp-detail-price span{font-size:12px;color:var(--muted);font-weight:400}',
    '.mdp-section{border-top:1px solid var(--line);padding:17px 0}',
    '.mdp-section h3{margin:0 0 11px;font-size:13px;text-transform:uppercase;letter-spacing:.06em}',
    '.mdp-chips{display:flex;flex-wrap:wrap;gap:7px}',
    '.mdp-chip{display:inline-block;background:var(--paper);border:1px solid var(--line);border-radius:20px;padding:7px 10px;font-size:12px;color:#4e473f}',
    '.mdp-detail table{width:100%;border-collapse:collapse;font-size:13px}',
    '.mdp-detail td{padding:8px 0;border-bottom:1px solid #eee8df;vertical-align:top;line-height:1.45}',
    '.mdp-detail td:first-child{color:var(--muted);width:43%;padding-right:14px}',
    '.mdp-size{height:40px;max-width:220px;width:100%;border:1px solid #d9cdbb;border-radius:8px;padding:0 10px;background:#fff}',
    '.mdp-contact{display:inline-flex;align-items:center;justify-content:center;margin-top:18px;padding:13px 20px;border-radius:9px;background:var(--gold);color:#fff!important;text-decoration:none!important;font-size:13px;font-weight:700}',
    '.mdp-contact:hover{background:var(--gold2)}',
    '.mdp-note{font-size:12px;color:var(--muted);line-height:1.5;margin-top:10px}',
    '.mdp-fallback{padding:22px;border:1px solid #e6ded1;border-radius:12px;color:#5d564b}',
    '@media(max-width:1100px){.mdp-filters{grid-template-columns:repeat(3,minmax(0,1fr))}.mdp-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}',
    '@media(max-width:760px){.mdp-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.mdp-photo{height:230px;padding:9px}.mdp-card-body{padding:11px}.mdp-name{font-size:16px;min-height:40px}.mdp-card-bottom{align-items:flex-start;flex-direction:column}.mdp-more{width:100%}.mdp-price{font-size:16px}.mdp-head{align-items:flex-start;flex-direction:column;gap:8px}.mdp-filters{grid-template-columns:repeat(2,minmax(0,1fr));padding:10px;gap:8px}.mdp-search{grid-column:1/-1}.mdp-bar{font-size:12px}}',
    '@media(max-width:520px){.mdp-photo{height:195px}.mdp-title{font-size:29px}.mdp-modal{padding:8px}.mdp-dialog{max-height:96vh;border-radius:12px}.mdp-detail{grid-template-columns:1fr}.mdp-detail-photo{min-height:280px;height:300px;padding:18px}.mdp-detail-photo img{max-height:270px}.mdp-detail-info{padding:24px 18px 22px}.mdp-close{margin:8px 8px -44px 0}.mdp-filters{grid-template-columns:1fr 1fr}.mdp-control{height:43px;font-size:13px}}'
  ].join('\n');

  var style = document.createElement('style');
  style.id = 'mdp-catalog-styles';
  style.textContent = styles;
  document.head.appendChild(style);

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[ch];
    });
  }
  function price(value) {
    var n = Number(value);
    return Number.isFinite(n) && n > 0 ? new Intl.NumberFormat('ru-RU').format(n) + ' ₽' : 'Цена по запросу';
  }
  function defaultPriceSizeIndex(p) {
    var rows = p && Array.isArray(p.priceBySize) ? p.priceBySize : [];
    for (var i = 0; i < rows.length; i++) {
      var n = Number(rows[i] && rows[i].price);
      if (Number.isFinite(n) && n > 0) return i;
    }
    return 0;
  }
  function displayBasePrice(p) {
    var n = Number(p && p.price);
    if (Number.isFinite(n) && n > 0) return n;
    var rows = p && Array.isArray(p.priceBySize) ? p.priceBySize : [];
    for (var i = 0; i < rows.length; i++) {
      n = Number(rows[i] && rows[i].price);
      if (Number.isFinite(n) && n > 0) return n;
    }
    return null;
  }
  function colorsOf(p) {
    var out = [];
    (p.finishOptions || []).forEach(function (item) {
      (item.values || []).forEach(function (value) {
        if (value && out.indexOf(value) < 0) out.push(value);
      });
    });
    return out;
  }
  function uniqueValues(key) {
    var values = Array.from(new Set(products.map(function (p) { return p[key]; }).filter(Boolean)));
    return key === 'series' ? values : values.sort(function (a,b) { return String(a).localeCompare(String(b),'ru'); });
  }

  function selectOptions(values, placeholder) {
    return '<option value="">' + esc(placeholder) + '</option>' + values.map(function (v) {
      return '<option value="' + esc(v) + '">' + esc(v) + '</option>';
    }).join('');
  }

  root.innerHTML =
    '<section class="mdp-catalog">' +
      '<div class="mdp-head"><div><h2 class="mdp-title">Межкомнатные двери</h2><p class="mdp-subtitle">Подберите модель, покрытие и подходящий вариант комплектации.</p></div><div class="mdp-total" data-mdp-total></div></div>' +
      '<div class="mdp-filters">' +
        '<input class="mdp-control mdp-search" type="search" placeholder="Поиск по модели или цвету" aria-label="Поиск по каталогу" data-mdp-search>' +
        '<select class="mdp-control" aria-label="Покрытие" data-mdp-covering>' + selectOptions(uniqueValues('covering'),'Все покрытия') + '</select>' +
        '<select class="mdp-control" aria-label="Серия" data-mdp-series>' + selectOptions(uniqueValues('series'),'Все серии') + '</select>' +
        '<select class="mdp-control" aria-label="Цвет" data-mdp-color>' + selectOptions(Array.from(new Set(products.flatMap(colorsOf))).sort(function(a,b){return a.localeCompare(b,'ru');}),'Все цвета') + '</select>' +
        '<select class="mdp-control" aria-label="Сортировка" data-mdp-sort><option value="popular">Сначала популярные</option><option value="price-asc">Сначала дешевле</option><option value="price-desc">Сначала дороже</option><option value="name">По названию</option></select>' +
      '</div>' +
      '<div class="mdp-bar"><span data-mdp-result-count></span><span>Цены указаны за полотно, если не отмечено иначе</span></div>' +
      '<div class="mdp-grid" data-mdp-grid></div>' +
      '<div class="mdp-empty" data-mdp-empty hidden>По выбранным параметрам ничего не найдено. Измените фильтры или поисковый запрос.</div>' +
      '<nav class="mdp-pagination" data-mdp-pagination aria-label="Страницы каталога" hidden>' +
        '<button type="button" class="mdp-page-arrow" data-mdp-page-prev>← Назад</button>' +
        '<div class="mdp-page-list" data-mdp-page-list></div>' +
        '<button type="button" class="mdp-page-arrow" data-mdp-page-next>Вперёд →</button>' +
        '<span class="mdp-page-status" data-mdp-page-status></span>' +
      '</nav>' +
    '</section>' +
    '<div class="mdp-modal" data-mdp-modal aria-hidden="true"><div class="mdp-dialog" role="dialog" aria-modal="true" aria-label="Карточка товара"><button class="mdp-close" type="button" aria-label="Закрыть" data-mdp-close>×</button><div data-mdp-detail></div></div></div>';

  var grid = root.querySelector('[data-mdp-grid]');
  var search = root.querySelector('[data-mdp-search]');
  var covering = root.querySelector('[data-mdp-covering]');
  var series = root.querySelector('[data-mdp-series]');
  var color = root.querySelector('[data-mdp-color]');
  var sort = root.querySelector('[data-mdp-sort]');
  var total = root.querySelector('[data-mdp-total]');
  var resultCount = root.querySelector('[data-mdp-result-count]');
  var empty = root.querySelector('[data-mdp-empty]');
  var pagination = root.querySelector('[data-mdp-pagination]');
  var pageList = root.querySelector('[data-mdp-page-list]');
  var pagePrev = root.querySelector('[data-mdp-page-prev]');
  var pageNext = root.querySelector('[data-mdp-page-next]');
  var pageStatus = root.querySelector('[data-mdp-page-status]');
  var modal = root.querySelector('[data-mdp-modal]');
  var detail = root.querySelector('[data-mdp-detail]');

  function filteredProducts() {
    var query = state.search.trim().toLocaleLowerCase('ru');
    var list = products.filter(function (p) {
      if (state.covering && p.covering !== state.covering) return false;
      if (state.series && p.series !== state.series) return false;
      if (state.color && colorsOf(p).indexOf(state.color) < 0 &&
          String(p.name || '').toLocaleLowerCase('ru').indexOf(state.color.toLocaleLowerCase('ru')) < 0) return false;
      if (query) {
        var haystack = [
          p.name,p.fullName,p.series,p.covering,p.description,colorsOf(p).join(' '),
          (p.features || []).join(' '),Object.values(p.specifications || {}).join(' ')
        ].join(' ').toLocaleLowerCase('ru');
        if (haystack.indexOf(query) < 0) return false;
      }
      return true;
    });
    if (state.sort === 'price-asc') list.sort(function(a,b){
      var ap = displayBasePrice(a), bp = displayBasePrice(b);
      return (ap == null ? Infinity : ap) - (bp == null ? Infinity : bp);
    });
    else if (state.sort === 'price-desc') list.sort(function(a,b){
      var ap = displayBasePrice(a), bp = displayBasePrice(b);
      return (bp == null ? -1 : bp) - (ap == null ? -1 : ap);
    });
    else if (state.sort === 'name') list.sort(function(a,b){return String(a.name || '').localeCompare(String(b.name || ''),'ru');});
    else list.sort(function(a,b){return Number(!!b.isHit)-Number(!!a.isHit) || String(a.name || '').localeCompare(String(b.name || ''),'ru');});
    return list;
  }

  function cardHtml(p) {
    var image = p.image || (p.images && p.images[0]) || '';
    return '<article class="mdp-card" role="button" tabindex="0" data-mdp-open="' + esc(p.id) + '" aria-label="Подробнее: ' + esc(p.name || p.fullName || 'Модель') + '"><div class="mdp-photo">' +
      (p.isHit ? '<span class="mdp-hit">Хит</span>' : '') +
      (image ? '<img src="' + esc(image) + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async"><span class="mdp-no-photo" data-mdp-photo-fallback hidden>Фото временно недоступно</span>' : '<span class="mdp-no-photo">Фото скоро появится</span>') +
      '</div><div class="mdp-card-body"><div class="mdp-series">' + esc(p.series || 'Межкомнатные двери') + '</div>' +
      '<h3 class="mdp-name">' + esc(p.name || p.fullName || 'Модель') + '</h3>' +
      '<div class="mdp-cover">' + esc(p.covering || '') + '</div>' +
      '<div class="mdp-card-bottom"><div class="mdp-price">' + esc(price(displayBasePrice(p))) + '</div>' +
      '<button type="button" class="mdp-more" data-mdp-open="' + esc(p.id) + '">Подробнее</button></div></div></article>';
  }

  function render() {
    var list = filteredProducts();
    var totalPages = Math.max(1,Math.ceil(list.length / pageSize));
    currentPage = Math.max(1,Math.min(currentPage,totalPages));
    var start = (currentPage - 1) * pageSize;
    grid.innerHTML = list.slice(start,start + pageSize).map(cardHtml).join('');
    total.textContent = products.length + ' моделей';
    resultCount.textContent = 'Найдено: ' + list.length + ' из ' + products.length;
    empty.hidden = list.length !== 0;
    pagination.hidden = list.length <= pageSize;
    pageList.innerHTML = '';
    for (var pageNumber = 1; pageNumber <= totalPages; pageNumber++) {
      var pageButton = document.createElement('button');
      pageButton.type = 'button';
      pageButton.className = 'mdp-page-number' + (pageNumber === currentPage ? ' is-active' : '');
      pageButton.setAttribute('data-mdp-page',String(pageNumber));
      if (pageNumber === currentPage) pageButton.setAttribute('aria-current','page');
      pageButton.setAttribute('aria-label','Страница ' + pageNumber);
      pageButton.textContent = String(pageNumber);
      pageList.appendChild(pageButton);
    }
    pagePrev.disabled = currentPage <= 1;
    pageNext.disabled = currentPage >= totalPages;
    pageStatus.textContent = 'Страница ' + currentPage + ' из ' + totalPages;
  }

  function section(title, content) {
    if (!content) return '';
    return '<div class="mdp-section"><h3>' + esc(title) + '</h3>' + content + '</div>';
  }
  function chips(values) {
    if (!values || !values.length) return '';
    return '<div class="mdp-chips">' + values.map(function(v){return '<span class="mdp-chip">' + esc(v) + '</span>';}).join('') + '</div>';
  }
  function rowsTable(rows) {
    if (!rows || !rows.length) return '';
    return '<table><tbody>' + rows.map(function(row) {
      return '<tr><td>' + esc(row[0]) + '</td><td>' + esc(row[1]) + '</td></tr>';
    }).join('') + '</tbody></table>';
  }

  function openProduct(id) {
    var p = products.find(function(x){return String(x.id) === String(id);});
    if (!p) return;
    currentProduct = p;

    var image = p.image || (p.images && p.images[0]) || '';
    var galleryImages = Array.from(new Set((p.images || []).filter(Boolean)));
    if (!galleryImages.length && image) galleryImages = [image];
    var galleryThumbs = galleryImages.length > 1 ? '<div class="mdp-detail-thumbs">' + galleryImages.map(function(src,index){
      return '<button type="button" class="mdp-detail-thumb'+(index===0?' is-active':'')+'" data-mdp-gallery-src="'+esc(src)+'" aria-label="Фото '+(index+1)+'"><img src="'+esc(src)+'" alt="'+esc(p.name)+' — фото '+(index+1)+'" loading="lazy"></button>';
    }).join('') + '</div>' : '';

    var defaultSizeIndex = defaultPriceSizeIndex(p);
    var selectedSizeRow = p.priceBySize && p.priceBySize[defaultSizeIndex];
    var selectedPrice = selectedSizeRow && Number(selectedSizeRow.price)>0 ? Number(selectedSizeRow.price) : displayBasePrice(p);
    var sizeControl = '';
    if (p.priceBySize && p.priceBySize.length) {
      sizeControl = '<label class="mdp-size-label">Размер полотна<br><select class="mdp-size" data-mdp-size>' +
        p.priceBySize.map(function(x,i){
          return '<option value="' + i + '"' + (i===defaultSizeIndex?' selected':'') + '>' + esc(x.size) + (Number(x.price)>0 ? ' — '+esc(price(x.price)) : ' — цена уточняется') + '</option>';
        }).join('') +
        '</select></label>';
    } else if (p.sizes && p.sizes.length) {
      sizeControl = '<label class="mdp-size-label">Размер полотна<br><select class="mdp-size" data-mdp-size>' +
        p.sizes.map(function(size,i){return '<option value="' + i + '">' + esc(size) + '</option>';}).join('') +
        '</select></label>';
    }

    var accessoryRows = (p.accessories || []).map(function(x){
      return [x.name, Number(x.price)>0 ? (x.priceLabel || price(x.price)) : 'Стоимость уточняется'];
    });
    var specRows = Object.entries(p.specifications || {});
    var doorRows = [];
    (p.doorTypes || []).forEach(function(type){
      (type.options || []).forEach(function(opt){
        doorRows.push([type.name + ', ' + (opt.doorQuantity || '1') + ' шт.', Number(opt.setPrice)>0 ? price(opt.setPrice) : 'Стоимость уточняется']);
      });
    });
    var kitText = Number(p.kitPrice)>0 ? rowsTable([['Комплект двери',price(p.kitPrice)],['Состав',p.kitDescription || 'Состав уточняется перед заказом']]) : '';
    var finishHtml = (p.finishOptions || []).map(function(o){
      return '<p style="font-size:13px;margin:0 0 8px"><b>' + esc(o.type) + ':</b> ' + esc((o.values || []).join(', ')) + '</p>';
    }).join('');
    var description = String(p.description || '').trim();
    if (!description) {
      description = (p.covering ? 'Покрытие: ' + p.covering + '. ' : '') +
        'Выберите размер полотна и вариант комплектации в калькуляторе. Наличие и точную комплектацию подтвердим перед заказом.';
    }
    var pognazhGroups = {'Коробка':[],'Наличники':[],'Доборы':[],'Системы и фурнитура':[],'Другие комплектующие':[]};
    (p.accessories || []).forEach(function(item){
      var name = String(item && item.name || '');
      var lower = name.toLocaleLowerCase('ru');
      var group = /короб/.test(lower) ? 'Коробка' :
        /наличник/.test(lower) ? 'Наличники' :
        /добор/.test(lower) ? 'Доборы' :
        /track|направля|ролик|ручк|петл|замок|фиксатор/.test(lower) ? 'Системы и фурнитура' :
        'Другие комплектующие';
      pognazhGroups[group].push([name,Number(item.price)>0 ? (item.priceLabel || price(item.price)) : 'Стоимость уточняется']);
    });
    var pognazhHtml = Object.keys(pognazhGroups).map(function(group){
      var rows = pognazhGroups[group];
      return rows.length ? '<div class="mdp-pognazh-group"><h5>' + esc(group) + '</h5>' + rowsTable(rows) + '</div>' : '';
    }).join('');
    var kitDetailsHtml = p.kitDescription ?
      '<div class="mdp-left-info-card"><h4>Комплектация</h4><p>' + esc(p.kitDescription) + '</p>' +
      (Number(p.kitPrice)>0 ? '<div class="mdp-left-kit-price">Полный комплект: ' + esc(price(p.kitPrice)) + '</div>' : '') + '</div>' : '';
    var specsHtml = specRows.length ? '<div class="mdp-left-info-card"><h4>Характеристики</h4>' + rowsTable(specRows) + '</div>' : '';
    var finishesHtml = finishHtml ? '<div class="mdp-left-info-card"><h4>Варианты отделки</h4>' + finishHtml + '</div>' : '';
    var pognazhBlockHtml = pognazhHtml ? '<div class="mdp-left-info-card"><h4>Погонаж и комплектующие</h4><div class="mdp-pognazh-scroll">' + pognazhHtml + '</div></div>' : '';
    var openingHtml = doorRows.length ? '<div class="mdp-left-info-card"><h4>Варианты открывания</h4>' + rowsTable(doorRows) + '</div>' : '';
    var featuresHtml = p.features && p.features.length ? '<div class="mdp-left-features">' + chips(p.features) + '</div>' : '';

    detail.innerHTML =
      '<div class="mdp-detail">' +
        '<div class="mdp-detail-photo">' +
          (image ?
            '<div class="mdp-detail-gallery">' +
              '<div class="mdp-detail-gallery-main"><img data-mdp-main-photo src="' + esc(image) + '" alt="' + esc(p.name) + '"><span class="mdp-no-photo" data-mdp-photo-fallback hidden>Фото временно недоступно</span></div>' +
              galleryThumbs +
            '</div>' :
            '<div class="mdp-no-photo mdp-detail-no-photo">Фото скоро появится</div>') +
          '<div class="mdp-left-product-copy">' +
            '<div class="mdp-description-card"><div class="mdp-description-title">Описание модели</div><p class="mdp-desc">' + esc(description) + '</p></div>' +
            kitDetailsHtml + specsHtml + finishesHtml + featuresHtml + pognazhBlockHtml + openingHtml +
          '</div>' +
        '</div>' +
        '<div class="mdp-detail-info">' +
          '<div class="mdp-left-product-kicker">' + esc([p.series,p.covering].filter(Boolean).join(' · ') || 'Межкомнатные двери') + '</div>' +
          '<h2 class="mdp-detail-title">' + esc(p.fullName || p.name) + '</h2>' +
          '<div class="mdp-detail-price" data-mdp-detail-price>' + esc(price(selectedPrice)) + ' <span>за полотно</span></div>' +
          '<div class="mdp-modal-status">' + esc(p.availability || p.status || 'Наличие и срок поставки уточняются') + '</div>' +
          '<section class="mdp-inline-calc" data-mdp-inline-calc aria-label="Калькулятор комплектации двери"></section>' +
        '</div>' +
      '</div>';

    modal.classList.add('mdp-open');
    modal.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
    if (typeof window.MDP_INTERIOR_DOORS_ENHANCE_DETAIL === 'function') {
      window.MDP_INTERIOR_DOORS_ENHANCE_DETAIL(p);
    }
  }

  function closeModal() {
    modal.classList.remove('mdp-open');
    modal.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
    currentProduct = null;
  }

  search.addEventListener('input',function(){state.search=search.value;currentPage=1;render();});
  covering.addEventListener('change',function(){state.covering=covering.value;currentPage=1;render();});
  series.addEventListener('change',function(){state.series=series.value;currentPage=1;render();});
  color.addEventListener('change',function(){state.color=color.value;currentPage=1;render();});
  sort.addEventListener('change',function(){state.sort=sort.value;currentPage=1;render();});
  pagination.addEventListener('click',function(event){
    var target = event.target.closest('[data-mdp-page],[data-mdp-page-prev],[data-mdp-page-next]');
    if (!target || target.disabled) return;
    var totalPages = Math.max(1,Math.ceil(filteredProducts().length / pageSize));
    if (target.hasAttribute('data-mdp-page')) currentPage = Number(target.getAttribute('data-mdp-page')) || 1;
    else if (target.hasAttribute('data-mdp-page-prev')) currentPage = Math.max(1,currentPage - 1);
    else if (target.hasAttribute('data-mdp-page-next')) currentPage = Math.min(totalPages,currentPage + 1);
    render();
    var heading = root.querySelector('.mdp-head');
    if (heading && typeof heading.scrollIntoView === 'function') heading.scrollIntoView({behavior:'smooth',block:'start'});
  });
  root.addEventListener('error',function(event){
    var img = event.target;
    if (!img || String(img.tagName).toLowerCase() !== 'img') return;
    if (img.matches('[data-mdp-main-photo]')) {
      img.hidden = true;
      var detailFallback = img.parentNode && img.parentNode.querySelector('[data-mdp-photo-fallback]');
      if (detailFallback) detailFallback.hidden = false;
    } else if (img.closest('.mdp-photo')) {
      img.hidden = true;
      var cardFallback = img.parentNode && img.parentNode.querySelector('[data-mdp-photo-fallback]');
      if (cardFallback) cardFallback.hidden = false;
    } else if (img.matches('.mdp-detail-thumb img')) {
      img.hidden = true;
    }
  },true);
  root.addEventListener('click',function(event){
    if (event.target.closest('[data-mdp-card-cart],[data-mdp-favourite]')) return;
    var open = event.target.closest('[data-mdp-open]');
    if (open) openProduct(open.getAttribute('data-mdp-open'));
  });
  root.addEventListener('keydown',function(event){
    var card = event.target.closest('.mdp-card[data-mdp-open]');
    if (!card || event.target !== card) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      var openButton = card.querySelector('.mdp-more[data-mdp-open]');
      if (openButton) openButton.click();
      else openProduct(card.getAttribute('data-mdp-open'));
    }
  });
  root.querySelector('[data-mdp-close]').addEventListener('click',closeModal);
  modal.addEventListener('click',function(event){
    if(event.target===modal){closeModal();return;}
    var thumb = event.target.closest('[data-mdp-gallery-src]');
    if(thumb){
      var mainPhoto = detail.querySelector('[data-mdp-main-photo]');
      if(mainPhoto) mainPhoto.src = thumb.getAttribute('data-mdp-gallery-src');
      detail.querySelectorAll('[data-mdp-gallery-src]').forEach(function(item){item.classList.toggle('is-active',item===thumb);});
    }
  });
  modal.addEventListener('change',function(event){
    if (!currentProduct || !event.target.matches('[data-mdp-size]')) return;
    var sizeRows = Array.isArray(currentProduct.priceBySize) ? currentProduct.priceBySize : [];
    var item = sizeRows[Number(event.target.value)];
    var selectedValue = item ? (Number(item.price)>0 ? Number(item.price) : null) : displayBasePrice(currentProduct);
    var priceNode = detail.querySelector('[data-mdp-detail-price]');
    if (priceNode) priceNode.innerHTML = esc(price(selectedValue)) + ' <span>за полотно</span>';
  });
  document.addEventListener('keydown',function(event){
    if(event.key==='Escape' && modal.classList.contains('mdp-open')) closeModal();
  });
  render();
})(window, document);


/* MDP v2: hero PC/mobile, избранное, общая корзина, быстрые контакты и калькулятор */
(function (window, document) {
  'use strict';
  var root = document.getElementById('interior-doors-catalog');
  var products = Array.isArray(window.INTERIOR_DOORS_PRODUCTS) ? window.INTERIOR_DOORS_PRODUCTS : [];
  if (!root || !products.length || root.getAttribute('data-mdp-enhanced') === '1') return;
  root.setAttribute('data-mdp-enhanced', '1');

  var PHONE = '+79168371959';
  var MAX_URL = 'https://max.ru/u/f9LHodD0cOJnULMDpP8cQ94MxKoKKh0OWurhBWiEcGwXCg6Bmn4XB3pjXRQ';
  var TG_URL = 'https://t.me/Dveri_i_Pol';
  var HERO_SETTINGS = window.MDP_INTERIOR_DOORS_HERO || {};
  var DESKTOP_HERO = String(HERO_SETTINGS.desktop || '');
  var MOBILE_HERO = String(HERO_SETTINGS.mobile || '');
  var FAV_KEY = 'mdpInteriorDoorsFavorites_v1';
  var favourites = new Set();
  var favouritesOnly = false;
  var activeProduct = null;
  var calcProduct = null;
  var toastTimer = null;

  try {
    var saved = JSON.parse(window.localStorage.getItem(FAV_KEY) || '[]');
    if (Array.isArray(saved)) saved.forEach(function (id) { favourites.add(String(id)); });
  } catch (e) {}

  var extraStyle = document.createElement('style');
  extraStyle.id = 'mdp-interior-doors-enhanced-styles';
  extraStyle.textContent = [
    '#interior-doors-catalog{position:relative}',
    '#interior-doors-catalog .mdp-door-hero{position:relative;isolation:isolate;overflow:hidden;height:clamp(430px,49vw,660px);min-height:430px;background:#17120e;color:#fff;margin:0 0 0;border-bottom:1px solid rgba(198,154,91,.65)}',
    '#interior-doors-catalog .mdp-door-hero picture,#interior-doors-catalog .mdp-door-hero picture img{position:absolute;inset:0;width:100%;height:100%;display:block}',
    '#interior-doors-catalog .mdp-door-hero picture img{object-fit:cover;object-position:center 54%}',
    '#interior-doors-catalog .mdp-door-hero:before{content:"";position:absolute;z-index:1;inset:0;background:linear-gradient(90deg,rgba(8,7,6,.73),rgba(8,7,6,.35) 48%,rgba(8,7,6,.06) 100%),linear-gradient(0deg,rgba(8,7,6,.62),transparent 55%);pointer-events:none}',
    '#interior-doors-catalog .mdp-hero-copy{position:absolute;z-index:2;left:clamp(22px,6.5vw,110px);right:24px;bottom:clamp(35px,6vw,78px);max-width:760px}',
    '#interior-doors-catalog .mdp-hero-kicker{font-size:11px;font-weight:700;letter-spacing:3.3px;text-transform:uppercase;color:#e2c18b;margin:0 0 17px}',
    '#interior-doors-catalog .mdp-hero-title{font:400 clamp(38px,5.3vw,74px)/1.04 Georgia,serif;letter-spacing:-.7px;color:#fff;margin:0 0 16px;text-shadow:0 4px 24px rgba(0,0,0,.42)}',
    '#interior-doors-catalog .mdp-hero-text{max-width:570px;color:#f5eee4;font-size:15px;line-height:1.65;margin:0 0 25px}',
    '#interior-doors-catalog .mdp-hero-actions{display:flex;flex-wrap:wrap;gap:11px}',
    '#interior-doors-catalog .mdp-hero-btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 22px;border:1px solid #c69a5b;border-radius:4px;background:#c69a5b;color:#17120e!important;text-decoration:none!important;font-size:12px;font-weight:800;letter-spacing:.5px;cursor:pointer;transition:background .2s,color .2s,transform .2s}',
    '#interior-doors-catalog .mdp-hero-btn:hover{background:#e2c18b;border-color:#e2c18b;transform:translateY(-1px)}',
    '#interior-doors-catalog .mdp-hero-btn.secondary{background:rgba(9,8,7,.2);color:#fff!important;border-color:rgba(238,211,164,.8)}',
    '#interior-doors-catalog .mdp-hero-btn.secondary:hover{background:#fff;color:#211c16!important}',
    '',
    '',
    '',
    '',
    '#interior-doors-catalog .mdp-catalog{padding-top:62px;padding-bottom:78px}',
    '#interior-doors-catalog .mdp-catalog .mdp-title{color:#211c16;font-size:clamp(32px,4vw,47px)}',
    '#interior-doors-catalog .mdp-catalog .mdp-subtitle{color:#756b5e}',
    '#interior-doors-catalog .mdp-catalog .mdp-filters{background:#f4efe6;border-color:rgba(181,138,75,.3);border-radius:8px}',
    '#interior-doors-catalog .mdp-catalog .mdp-control{border-radius:4px;border-color:#d8c8b2}',
    '#interior-doors-catalog .mdp-card{border-radius:8px;border-color:rgba(181,138,75,.27);box-shadow:0 8px 24px rgba(37,27,17,.055)}',
    '#interior-doors-catalog .mdp-card:hover{border-color:#b58a4b;box-shadow:0 16px 34px rgba(37,27,17,.13)}',
    '#interior-doors-catalog .mdp-photo{background:linear-gradient(145deg,#f7f3ed,#eee7db)}',
    '#interior-doors-catalog .mdp-card-body{background:#fffdf9}',
    '#interior-doors-catalog .mdp-card .mdp-series{color:#927044}',
    '#interior-doors-catalog .mdp-card .mdp-name{color:#211c16}',
    '#interior-doors-catalog .mdp-card .mdp-price{color:#8b642f}',
    '#interior-doors-catalog .mdp-card .mdp-more{border-radius:4px;border-color:#b58a4b;color:#6b4d2c}',
    '#interior-doors-catalog .mdp-card .mdp-more:hover{background:#211c16;color:#f2d99d}',
    '#interior-doors-catalog .mdp-fav{position:absolute;z-index:2;top:10px;right:10px;width:36px;height:36px;display:grid;place-items:center;border:1px solid rgba(181,138,75,.52);border-radius:50%;background:rgba(255,253,249,.92);color:#6b4d2c;font-size:20px;line-height:1;cursor:pointer}',
    '#interior-doors-catalog .mdp-fav.is-active{background:#211c16;color:#e7c58f;border-color:#c69a5b}',
    '#interior-doors-catalog .mdp-fav-filter{border:1px solid #b58a4b;border-radius:4px;background:#fffdf9;color:#6b4d2c;padding:8px 12px;font-size:11px;font-weight:700;cursor:pointer}',
    '#interior-doors-catalog .mdp-fav-filter.is-active{background:#211c16;color:#f2d99d}',
    '#interior-doors-catalog .mdp-detail-info{background:#fffdf9}',
    '#interior-doors-catalog .mdp-detail-price{color:#8b642f;font-size:28px;font-weight:800}',
    '#interior-doors-catalog .mdp-detail-addons{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin-top:22px}',
    '#interior-doors-catalog .mdp-detail-addons button{min-height:46px;padding:11px 14px;border:1px solid #b58a4b;border-radius:4px;background:#211c16;color:#f2d99d;font-size:12px;font-weight:800;cursor:pointer}',
    '#interior-doors-catalog .mdp-detail-addons button.secondary{background:#f5ede1;color:#59432a}',
    '#interior-doors-catalog .mdp-detail-gallery{width:100%;display:flex;flex-direction:column;gap:12px}',
    '#interior-doors-catalog .mdp-detail-gallery-main{width:100%;height:100%;max-height:620px;display:grid;place-items:center}',
    '#interior-doors-catalog .mdp-detail-gallery-main img{width:100%;max-height:620px;object-fit:contain}',
    '#interior-doors-catalog .mdp-detail-thumbs{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}',
    '#interior-doors-catalog .mdp-detail-thumb{width:58px;height:72px;padding:4px;border:1px solid #d8c8b2;border-radius:4px;background:#fff;cursor:pointer}',
    '#interior-doors-catalog .mdp-detail-thumb.is-active{border:2px solid #b58a4b}',
    '#interior-doors-catalog .mdp-detail-thumb img{width:100%;height:100%;object-fit:contain}',
    '#interior-doors-catalog .mdp-brand-navigation{position:relative;z-index:4;background:#11100e;border-top:1px solid rgba(198,154,91,.35);border-bottom:1px solid rgba(198,154,91,.45);padding:0 20px}',
    '#interior-doors-catalog .mdp-brand-navigation-inner{max-width:1320px;margin:0 auto;display:flex;justify-content:center;align-items:center;gap:10px}',
    '#interior-doors-catalog .mdp-brand-tab{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 25px;color:#e8d1a9!important;text-decoration:none!important;font-size:11px;font-weight:800;letter-spacing:1.2px;border-bottom:2px solid transparent;transition:.18s}',
    '#interior-doors-catalog .mdp-brand-tab:hover,#interior-doors-catalog .mdp-brand-tab.is-current{color:#fff!important;border-bottom-color:#c69a5b;background:rgba(198,154,91,.08)}',
    '#interior-doors-catalog .mdp-collections{margin:0 0 18px;padding:17px 18px;background:#17130f;border:1px solid rgba(181,138,75,.38);border-radius:8px}',
    '#interior-doors-catalog .mdp-collections-title{margin:0 0 12px;color:#e4c995;font:600 16px Georgia,serif}',
    '#interior-doors-catalog .mdp-collections-list{display:flex;flex-wrap:wrap;gap:8px}',
    '#interior-doors-catalog .mdp-collection-btn{min-height:38px;padding:8px 13px;border:1px solid rgba(198,154,91,.48);border-radius:4px;background:#211c16;color:#ead8ba;font-size:11px;font-weight:700;cursor:pointer;transition:.18s}',
    '#interior-doors-catalog .mdp-collection-btn:hover,#interior-doors-catalog .mdp-collection-btn.is-active{background:#b58a4b;color:#17120e;border-color:#b58a4b}',
    '#interior-doors-catalog .mdp-collection-btn span{opacity:.72;margin-left:5px;font-weight:500}',
    '@media(max-width:760px){#interior-doors-catalog .mdp-brand-navigation{padding:0 8px}#interior-doors-catalog .mdp-brand-navigation-inner{justify-content:flex-start;overflow-x:auto;gap:2px;scrollbar-width:none}#interior-doors-catalog .mdp-brand-navigation-inner::-webkit-scrollbar{display:none}#interior-doors-catalog .mdp-brand-tab{flex:1 0 auto;min-height:44px;padding:0 17px;font-size:10px}#interior-doors-catalog .mdp-collections{padding:13px 11px}#interior-doors-catalog .mdp-collections-list{flex-wrap:nowrap;overflow-x:auto;padding-bottom:4px;scrollbar-width:thin}#interior-doors-catalog .mdp-collection-btn{flex:0 0 auto}#interior-doors-catalog .mdp-detail-addons{grid-template-columns:1fr}#interior-doors-catalog .mdp-detail-thumbs{justify-content:flex-start}}',
    '@media(max-width:520px){#interior-doors-catalog .mdp-detail-gallery-main{min-height:240px}#interior-doors-catalog .mdp-detail-thumb{width:50px;height:62px}}',
    '#interior-doors-catalog .mdp-detail-addons{display:flex;flex-wrap:wrap;gap:9px;margin-top:20px}',
    '#interior-doors-catalog .mdp-detail-addons button{min-height:44px;padding:10px 15px;border:1px solid #b58a4b;border-radius:4px;background:#211c16;color:#f2d99d;font-size:12px;font-weight:800;cursor:pointer}',
    '#interior-doors-catalog .mdp-detail-addons button.secondary{background:#f5ede1;color:#59432a}',
    '#interior-doors-catalog .mdp-detail-feedback{min-height:16px;margin-top:8px;color:#587044;font-size:11px;line-height:1.5}',
    '.mdp-door-quick{position:fixed;z-index:999980;right:20px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:9px}',
    '.mdp-door-quick button,.mdp-door-quick a{display:flex;width:48px;height:48px;align-items:center;justify-content:center;border:1px solid #c69a5b;border-radius:50%;background:#15120f;color:#f2d99d!important;text-decoration:none!important;font-size:17px;font-weight:800;box-shadow:0 6px 20px rgba(0,0,0,.22);cursor:pointer;transition:transform .18s,background .18s}',
    '.mdp-door-quick button:hover,.mdp-door-quick a:hover{background:#b58a4b;color:#090909!important;transform:translateY(-2px)}',
    '.mdp-door-quick svg{width:20px;height:20px;display:block;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
    '.mdp-door-quick span{display:none}',
    '.mdp-door-toast{position:fixed;z-index:1000010;left:50%;bottom:26px;transform:translate(-50%,16px);max-width:min(90vw,520px);padding:12px 17px;border:1px solid #b58a4b;border-radius:6px;background:#17130f;color:#f5e8d1;font:12px/1.45 Arial,sans-serif;box-shadow:0 10px 35px rgba(0,0,0,.28);opacity:0;visibility:hidden;transition:.2s}',
    '.mdp-door-toast.is-visible{opacity:1;visibility:visible;transform:translate(-50%,0)}',
    '.mdp-calc-modal{position:fixed;inset:0;z-index:1000005;display:none;align-items:center;justify-content:center;padding:18px;background:rgba(9,8,7,.78)}',
    '.mdp-calc-modal.is-open{display:flex}',
    '.mdp-calc-dialog{width:min(720px,96vw);max-height:92vh;overflow:auto;background:#fbf8f2;border:1px solid #b58a4b;border-radius:10px;box-shadow:0 24px 80px rgba(0,0,0,.38);padding:26px}',
    '.mdp-calc-head{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;padding-bottom:15px;border-bottom:1px solid #e5d8c6}',
    '.mdp-calc-kicker{color:#987044;font-size:10px;font-weight:800;letter-spacing:2px;text-transform:uppercase}',
    '.mdp-calc-title{font:400 29px/1.15 Georgia,serif;color:#211c16;margin:6px 0}',
    '.mdp-calc-close{flex:0 0 38px;width:38px;height:38px;border:1px solid #b58a4b;border-radius:50%;background:#211c16;color:#f2d99d;font-size:23px;cursor:pointer}',
    '.mdp-calc-fields{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:18px 0}',
    '.mdp-calc-field{display:flex;flex-direction:column;gap:6px;min-width:0}',
    '.mdp-calc-field.full{grid-column:1/-1}',
    '.mdp-calc-field label{font-size:11px;font-weight:700;color:#685741}',
    '.mdp-calc-field select,.mdp-calc-field input{width:100%;height:44px;border:1px solid #d8c8b2;border-radius:4px;padding:0 11px;background:#fff;color:#211c16;font:14px Arial,sans-serif;min-width:0}',
    '.mdp-calc-accessories{display:grid;grid-template-columns:1fr;gap:7px;max-height:210px;overflow:auto;padding:10px;border:1px solid #e3d6c5;border-radius:5px;background:#fff}',
    '.mdp-calc-extra{display:grid;grid-template-columns:minmax(0,1fr) 82px;align-items:center;gap:10px;padding:5px 0;border-bottom:1px solid #f0e9df}',
    '.mdp-calc-extra:last-child{border-bottom:0}',
    '.mdp-calc-extra label{display:flex;align-items:flex-start;gap:8px;font-size:11px;line-height:1.4;color:#44372a;font-weight:500;cursor:pointer}',
    '.mdp-calc-extra input[type=checkbox]{width:15px;height:15px;flex:0 0 15px;margin:1px 0 0;accent-color:#886333}',
    '.mdp-calc-extra-qty{height:34px!important;padding:0 6px!important;font-size:12px!important}',
    '.mdp-calc-extra.is-included{opacity:.55}',
    '.mdp-calc-extra-note{font-size:10px;color:#8a785f;display:block;margin-top:3px}',
    '.mdp-calc-result{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:16px;background:#211c16;color:#f4e4c9;border-radius:6px}',
    '.mdp-calc-result small{display:block;color:#d4bd96;font-size:10px;text-transform:uppercase;letter-spacing:1px}',
    '.mdp-calc-total{font-size:25px;font-weight:800;color:#f2d49d;text-align:right}',
    '.mdp-calc-note{font-size:11px;line-height:1.55;color:#7a6b59;margin:12px 0}',
    '.mdp-calc-actions{display:flex;flex-wrap:wrap;gap:9px;margin-top:14px}',
    '.mdp-calc-actions button{min-height:44px;padding:10px 17px;border:1px solid #b58a4b;border-radius:4px;background:#211c16;color:#f2d99d;font-size:12px;font-weight:800;cursor:pointer}',
    '.mdp-calc-actions button.secondary{background:#f4eadb;color:#4a3420}',
    '.mdp-calc-feedback{min-height:18px;margin-top:9px;color:#587044;font-size:11px;line-height:1.45}',
    '@media(max-width:760px){#interior-doors-catalog .mdp-door-hero{height:530px;min-height:530px}#interior-doors-catalog .mdp-door-hero picture img{object-position:center 47%}#interior-doors-catalog .mdp-door-hero:before{background:linear-gradient(0deg,rgba(8,7,6,.78),rgba(8,7,6,.08) 80%),linear-gradient(90deg,rgba(8,7,6,.18),transparent)}#interior-doors-catalog .mdp-hero-copy{left:18px;right:18px;bottom:30px}#interior-doors-catalog .mdp-hero-kicker{font-size:9px;letter-spacing:2px;margin-bottom:12px}#interior-doors-catalog .mdp-hero-title{font-size:clamp(35px,9vw,48px);max-width:500px}#interior-doors-catalog .mdp-hero-text{font-size:13px;line-height:1.5;margin-bottom:18px;max-width:410px}#interior-doors-catalog .mdp-hero-btn{min-height:44px;padding:0 15px;font-size:11px}#interior-doors-catalog .mdp-benefit:nth-child(odd){border-right:1px solid rgba(198,154,91,.18)}#interior-doors-catalog .mdp-benefit:nth-last-child(-n+2){border-bottom:0}#interior-doors-catalog .mdp-catalog{padding-top:42px;padding-bottom:65px}.mdp-door-quick{left:8px;right:8px;top:auto;bottom:9px;transform:none;display:grid;grid-template-columns:repeat(4,1fr);gap:7px;padding:7px;border:1px solid rgba(198,154,91,.5);border-radius:9px;background:rgba(12,10,8,.95);backdrop-filter:blur(10px)}.mdp-door-quick button,.mdp-door-quick a{width:100%;height:47px;border-radius:5px;font-size:12px;flex-direction:column;gap:2px}.mdp-door-quick svg{width:18px;height:18px}.mdp-door-quick span{display:block;font-size:8px;line-height:1;color:#e8d1a9}.mdp-door-toast{bottom:76px}.mdp-calc-dialog{padding:18px 14px;max-height:96vh}.mdp-calc-fields{grid-template-columns:1fr}.mdp-calc-field.full{grid-column:auto}.mdp-calc-title{font-size:25px}.mdp-calc-result{align-items:flex-start;flex-direction:column}.mdp-calc-total{text-align:left;font-size:23px}}',
    '@media(max-width:390px){#interior-doors-catalog .mdp-door-hero{height:500px;min-height:500px}#interior-doors-catalog .mdp-hero-title{font-size:34px}#interior-doors-catalog .mdp-hero-actions{gap:7px}#interior-doors-catalog .mdp-hero-btn{padding:0 11px}}'
  ].join('\n');
  extraStyle.textContent += '\n' + [
    '#interior-doors-catalog .mdp-photo{height:218px;padding:12px;background:linear-gradient(145deg,#f2eee5,#ded7ca)}',
    '#interior-doors-catalog .mdp-photo img{width:100%;height:100%;object-fit:contain;mix-blend-mode:multiply}',
    '#interior-doors-catalog .mdp-no-photo{font-size:11px;color:#7c7366;text-align:center;line-height:1.5}',
    '#interior-doors-catalog .mdp-dialog{width:min(1220px,100%);max-height:94vh;border:1px solid rgba(181,138,75,.48);border-radius:14px}',
    '#interior-doors-catalog .mdp-detail{grid-template-columns:minmax(0,.84fr) minmax(0,1.16fr);align-items:stretch}',
    '#interior-doors-catalog .mdp-detail-photo{min-width:0;min-height:0;height:auto;display:flex;flex-direction:column;align-items:stretch;justify-content:flex-start;gap:14px;padding:22px;background:linear-gradient(180deg,#f1ece4 0%,#eae3d8 100%);border-right:1px solid rgba(139,103,43,.16)}',
    '#interior-doors-catalog .mdp-detail-gallery{width:100%;display:flex;flex-direction:column;gap:12px}',
    '#interior-doors-catalog .mdp-detail-gallery-main{width:100%;min-height:390px;max-height:56vh;display:grid;place-items:center;position:relative}',
    '#interior-doors-catalog .mdp-detail-gallery-main img{width:100%;max-height:min(56vh,590px);object-fit:contain}',
    '#interior-doors-catalog .mdp-detail-thumbs{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}',
    '#interior-doors-catalog .mdp-detail-thumb{width:58px;height:72px;padding:4px;border:1px solid #d8c8b2;border-radius:5px;background:#fff;cursor:pointer}',
    '#interior-doors-catalog .mdp-detail-thumb.is-active{border:2px solid #b58a4b}',
    '#interior-doors-catalog .mdp-detail-thumb img{width:100%;height:100%;object-fit:contain}',
    '#interior-doors-catalog .mdp-description-card{width:100%;padding:16px 18px;background:#fffefa;border:1px solid #e4d8c8;border-radius:10px;box-shadow:0 5px 16px rgba(54,39,22,.045)}',
    '#interior-doors-catalog .mdp-description-title{margin:0 0 8px;color:#8d6a3d;font-size:10px;font-weight:800;letter-spacing:1.6px;text-transform:uppercase}',
    '#interior-doors-catalog .mdp-desc{margin:0;color:#40382f;font-size:13px;line-height:1.65;white-space:pre-line}',
    '#interior-doors-catalog .mdp-detail-info{min-width:0;padding:38px 34px 30px;background:#fbf8f2}',
    '#interior-doors-catalog .mdp-detail-title{font:600 clamp(26px,2.4vw,36px)/1.2 Georgia,serif;color:#2b2118;margin:9px 0 12px}',
    '#interior-doors-catalog .mdp-detail-price{margin:12px 0;color:#8b642f;font-size:27px;font-weight:800}',
    '#interior-doors-catalog .mdp-detail-price span{display:inline-block;margin-left:5px;color:#877967;font-size:11px;font-weight:400}',
    '#interior-doors-catalog .mdp-size-label{display:block;margin:10px 0 18px;color:#6d5b45;font-size:12px;line-height:1.8;font-weight:700}',
    '#interior-doors-catalog .mdp-size{display:block;max-width:320px;width:100%;height:44px;margin-top:5px;border:1px solid #d8c8b2;border-radius:7px;padding:0 12px;background:#fff;color:#2b2118;font:14px Arial,sans-serif}',
    '#interior-doors-catalog .mdp-inline-calc{width:100%;margin:16px 0 18px;padding:20px;border:1px solid #d8c6a9;border-radius:13px;background:linear-gradient(155deg,#fffefa 0%,#f8f1e7 100%);color:#292017;box-shadow:0 10px 30px rgba(47,32,17,.065)}',
    '#interior-doors-catalog .mdp-inline-head{padding-bottom:14px;margin-bottom:14px;border-bottom:1px solid #e6dac9}',
    '#interior-doors-catalog .mdp-inline-kicker{font-size:10px;letter-spacing:1.7px;font-weight:800;color:#967348}',
    '#interior-doors-catalog .mdp-inline-head h3{margin:6px 0 7px;color:#2b2118;font:700 23px/1.2 Georgia,serif}',
    '#interior-doors-catalog .mdp-inline-head p{margin:0;color:#6f6251;font-size:12px;line-height:1.55}',
    '#interior-doors-catalog .mdp-inline-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:11px 12px;margin:14px 0}',
    '#interior-doors-catalog .mdp-inline-fields label{display:flex;flex-direction:column;gap:6px;min-width:0;color:#594a39;font-size:11px;font-weight:700;line-height:1.4}',
    '#interior-doors-catalog .mdp-inline-fields label:first-child{grid-column:1/-1}',
    '#interior-doors-catalog .mdp-inline-fields select,#interior-doors-catalog .mdp-inline-fields input{width:100%;min-width:0;height:43px;padding:0 10px;border:1px solid #d7c7b2;border-radius:6px;background:#fff;color:#2c241c;font:13px Arial,sans-serif}',
    '#interior-doors-catalog .mdp-inline-accessories-title{margin:15px 0 8px;color:#5a4730;font-size:11px;font-weight:800;letter-spacing:.3px}',
    '#interior-doors-catalog .mdp-inline-accessories{max-height:210px;overflow:auto;padding:8px 11px;border:1px solid #e3d6c5;border-radius:7px;background:#fff}',
    '#interior-doors-catalog .mdp-inline-extra{display:grid;grid-template-columns:minmax(0,1fr) 68px;gap:9px;align-items:center;padding:8px 0;border-bottom:1px solid #f0e9df}',
    '#interior-doors-catalog .mdp-inline-extra:last-child{border-bottom:0}',
    '#interior-doors-catalog .mdp-inline-extra label{display:flex;align-items:flex-start;gap:8px;min-width:0;color:#44372a;font-size:11px;line-height:1.4;cursor:pointer}',
    '#interior-doors-catalog .mdp-inline-extra label input{width:15px;height:15px;flex:0 0 15px;margin:1px 0 0;accent-color:#886333}',
    '#interior-doors-catalog .mdp-inline-extra label span{min-width:0}',
    '#interior-doors-catalog .mdp-inline-extra label b{display:block;font-weight:600}',
    '#interior-doors-catalog .mdp-inline-extra label small{display:block;margin-top:3px;color:#8a785f;font-size:10px}',
    '#interior-doors-catalog .mdp-inline-extra>input{width:68px;height:34px;padding:0 6px;border:1px solid #d8c8b2;border-radius:5px;background:#fff;color:#2b2118}',
    '#interior-doors-catalog .mdp-inline-extra.is-included{opacity:.55}',
    '#interior-doors-catalog .mdp-inline-no-extras{padding:9px 2px;color:#827461;font-size:11px}',
    '#interior-doors-catalog .mdp-inline-total{display:flex;justify-content:space-between;align-items:center;gap:14px;margin-top:13px;padding:14px 15px;border-radius:7px;background:#211c16;color:#f4e4c9}',
    '#interior-doors-catalog .mdp-inline-total small{display:block;margin-bottom:5px;color:#d4bd96;font-size:9px;letter-spacing:.8px;text-transform:uppercase}',
    '#interior-doors-catalog .mdp-inline-total b{font-size:14px;color:#fff4df}',
    '#interior-doors-catalog .mdp-inline-total strong{display:block;color:#f2d49d;font-size:23px;text-align:right;white-space:nowrap}',
    '#interior-doors-catalog .mdp-inline-note{margin:10px 0 0;color:#7a6b59;font-size:10px;line-height:1.55}',
    '#interior-doors-catalog .mdp-inline-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:13px}',
    '#interior-doors-catalog .mdp-inline-actions button,#interior-doors-catalog .mdp-inline-actions a{display:flex;align-items:center;justify-content:center;min-height:43px;padding:9px 11px;border:1px solid #b58a4b;border-radius:6px;background:#211c16;color:#f2d99d!important;text-decoration:none!important;text-align:center;font-size:11px;font-weight:800;cursor:pointer}',
    '#interior-doors-catalog .mdp-inline-actions .secondary{background:#f4eadb;color:#4a3420!important}',
    '#interior-doors-catalog .mdp-inline-feedback{min-height:17px;margin-top:8px;color:#587044;font-size:11px;line-height:1.45}',
    '#interior-doors-catalog .mdp-section{border-top:1px solid #e4d8c8;padding:15px 0}',
    '#interior-doors-catalog .mdp-section h3{margin:0 0 10px;color:#6a4e2f;font-size:12px;letter-spacing:.07em}',
    '#interior-doors-catalog .mdp-detail table{font-size:12px}',
    '#interior-doors-catalog .mdp-detail td{padding:8px 0;border-bottom:1px solid #eee8df;line-height:1.5}',
    '#interior-doors-catalog .mdp-detail td:first-child{color:#817461}',
    '#interior-doors-catalog .mdp-detail-addons{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}',
    '#interior-doors-catalog .mdp-detail-addons button{min-height:42px;padding:9px 13px;border:1px solid #b58a4b;border-radius:6px;background:#211c16;color:#f2d99d;font-size:11px;font-weight:800;cursor:pointer}',
    '#interior-doors-catalog .mdp-detail-addons button.secondary{background:#f5ede1;color:#59432a}',
    '@media(min-width:761px) and (max-width:980px){#interior-doors-catalog .mdp-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}',
    '@media(max-width:900px){#interior-doors-catalog .mdp-detail{grid-template-columns:1fr}#interior-doors-catalog .mdp-detail-photo{border-right:0;border-bottom:1px solid rgba(139,103,43,.16);padding:17px}#interior-doors-catalog .mdp-detail-gallery-main{min-height:300px;max-height:42vh}#interior-doors-catalog .mdp-detail-gallery-main img{max-height:42vh}#interior-doors-catalog .mdp-detail-info{padding:25px 22px}}',
    '@media(max-width:760px){#interior-doors-catalog .mdp-photo{height:155px;padding:9px}#interior-doors-catalog .mdp-detail-gallery-main{min-height:245px;max-height:34vh}#interior-doors-catalog .mdp-detail-gallery-main img{max-height:34vh}#interior-doors-catalog .mdp-description-card{padding:13px 14px}#interior-doors-catalog .mdp-desc{font-size:12px}#interior-doors-catalog .mdp-inline-calc{padding:15px}#interior-doors-catalog .mdp-inline-fields{grid-template-columns:1fr}#interior-doors-catalog .mdp-inline-fields label:first-child{grid-column:auto}#interior-doors-catalog .mdp-inline-total{align-items:flex-start;flex-direction:column}#interior-doors-catalog .mdp-inline-total strong{text-align:left}#interior-doors-catalog .mdp-inline-actions{grid-template-columns:1fr}#interior-doors-catalog .mdp-detail-info{padding:21px 16px}}',
    '@media(max-width:520px){#interior-doors-catalog .mdp-photo{height:155px;padding:8px}#interior-doors-catalog .mdp-dialog{max-height:96vh;border-radius:11px}#interior-doors-catalog .mdp-modal{padding:8px}#interior-doors-catalog .mdp-detail-photo{padding:12px}#interior-doors-catalog .mdp-detail-gallery-main{min-height:225px}#interior-doors-catalog .mdp-inline-extra{grid-template-columns:minmax(0,1fr) 58px}#interior-doors-catalog .mdp-inline-extra>input{width:58px}}',
    '@media(max-width:390px){#interior-doors-catalog .mdp-photo{height:135px}}'
  ].join('\n');
  document.head.appendChild(extraStyle);

  /* Карточка товара: фото и описание слева, только калькулятор справа. */
  var modalLayoutStyle = document.createElement('style');
  modalLayoutStyle.id = 'mdp-interior-modal-layout-v2';
  modalLayoutStyle.textContent =
    '#interior-doors-catalog .mdp-modal{padding:16px!important;background:rgba(18,15,12,.78)!important}' +
    '#interior-doors-catalog .mdp-dialog{width:min(1180px,96vw)!important;max-width:1180px!important;max-height:min(92vh,940px)!important;overflow:auto!important;background:#f7f3ec!important;border:1px solid rgba(169,131,78,.42)!important;border-radius:14px!important;box-shadow:0 28px 90px rgba(0,0,0,.4)!important}' +
    '#interior-doors-catalog .mdp-detail{display:grid!important;grid-template-columns:minmax(280px,.82fr) minmax(460px,1.18fr)!important;align-items:stretch!important;min-width:0!important}' +
    '#interior-doors-catalog .mdp-detail-photo{display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:flex-start!important;gap:16px!important;min-width:0!important;min-height:0!important;height:auto!important;padding:22px!important;background:linear-gradient(180deg,#f1ece4 0%,#eae3d8 100%)!important;border-right:1px solid rgba(139,103,43,.16)!important;border-bottom:0!important}' +
    '#interior-doors-catalog .mdp-detail-gallery{display:flex!important;flex-direction:column!important;gap:12px!important;width:100%!important;min-width:0!important}' +
    '#interior-doors-catalog .mdp-detail-gallery-main{display:grid!important;place-items:center!important;width:100%!important;min-height:360px!important;max-height:min(52vh,540px)!important;overflow:hidden!important}' +
    '#interior-doors-catalog .mdp-detail-gallery-main img{display:block!important;width:100%!important;max-width:100%!important;max-height:min(52vh,540px)!important;object-fit:contain!important}' +
    '#interior-doors-catalog .mdp-detail-thumbs{display:flex!important;justify-content:center!important;flex-wrap:wrap!important;gap:8px!important}' +
    '#interior-doors-catalog .mdp-description-card{display:block!important;flex:0 0 auto!important;width:100%!important;margin:0!important;padding:16px 18px!important;background:#fffefa!important;border:1px solid #e4d8c8!important;border-radius:10px!important;box-shadow:0 5px 16px rgba(54,39,22,.045)!important}' +
    '#interior-doors-catalog .mdp-description-title{margin:0 0 8px!important;color:#8d6a3d!important;font-size:10px!important;font-weight:800!important;letter-spacing:1.6px!important;text-transform:uppercase!important}' +
    '#interior-doors-catalog .mdp-desc{margin:0!important;color:#40382f!important;font-size:14px!important;line-height:1.65!important;white-space:pre-line!important}' +
    '#interior-doors-catalog .mdp-detail-info{display:block!important;min-width:0!important;padding:44px 28px 30px!important;background:#fbf8f2!important}' +
    '#interior-doors-catalog .mdp-kicker{display:none!important}' +
    '#interior-doors-catalog .mdp-detail-title{margin:2px 0 10px!important;color:#29231d!important;font:600 clamp(25px,2.1vw,32px)/1.22 Georgia,serif!important}' +
    '#interior-doors-catalog .mdp-detail-price{margin:0 0 8px!important;color:#765a35!important;font-size:21px!important;line-height:1.35!important;font-weight:800!important}' +
    '#interior-doors-catalog .mdp-detail-price span{display:inline-block!important;margin-left:5px!important;color:#81776b!important;font-size:11px!important;font-weight:400!important}' +
    '#interior-doors-catalog .mdp-size-label{display:block!important;width:100%!important;margin:10px 0 16px!important;color:#594a39!important;font-size:12px!important;line-height:1.6!important;font-weight:700!important}' +
    '#interior-doors-catalog .mdp-size{display:block!important;width:100%!important;max-width:none!important;height:46px!important;margin-top:6px!important;padding:0 12px!important;border:1px solid #d7c7b2!important;border-radius:7px!important;background:#fff!important;color:#2c241c!important;font:15px Arial,sans-serif!important}' +
    '#interior-doors-catalog .mdp-inline-calc{width:100%!important;max-width:none!important;margin:18px 0 4px!important;padding:21px!important;border:1px solid #d8c6a9!important;border-radius:14px!important;background:linear-gradient(155deg,#fffefa 0%,#f8f1e7 100%)!important;color:#292017!important;box-shadow:0 10px 30px rgba(47,32,17,.075)!important}' +
    '#interior-doors-catalog .mdp-inline-head{padding:0 0 16px!important;margin:0 0 16px!important;border-bottom:1px solid #e6dac9!important}' +
    '#interior-doors-catalog .mdp-inline-kicker{font-size:10px!important;letter-spacing:1.8px!important;line-height:1.5!important;color:#967348!important}' +
    '#interior-doors-catalog .mdp-inline-head h3{margin:6px 0 8px!important;color:#2b2118!important;font:700 24px/1.22 Georgia,serif!important}' +
    '#interior-doors-catalog .mdp-inline-head p{margin:0!important;color:#5f554a!important;font-size:13px!important;line-height:1.6!important}' +
    '#interior-doors-catalog .mdp-inline-fields{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:12px 14px!important;margin:16px 0!important}' +
    '#interior-doors-catalog .mdp-inline-fields label{font-size:12px!important;line-height:1.4!important;color:#594a39!important}' +
    '#interior-doors-catalog .mdp-inline-fields select,#interior-doors-catalog .mdp-inline-fields input{height:46px!important;min-height:46px!important;padding:0 12px!important;border:1px solid #d7c7b2!important;border-radius:7px!important;background:#fff!important;color:#2c241c!important;font:14px Arial,sans-serif!important}' +
    '#interior-doors-catalog .mdp-inline-accessories-title{margin:17px 0 9px!important;color:#59432a!important;font-size:12px!important;font-weight:800!important}' +
    '#interior-doors-catalog .mdp-inline-accessories{max-height:230px!important;padding:10px 12px!important;border:1px solid #e3d6c5!important;border-radius:8px!important;background:#fffefa!important}' +
    '#interior-doors-catalog .mdp-inline-extra{padding:9px 0!important}' +
    '#interior-doors-catalog .mdp-inline-extra label{font-size:12px!important;line-height:1.45!important}' +
    '#interior-doors-catalog .mdp-inline-total{margin-top:15px!important;padding:16px 17px!important;border-radius:9px!important;background:#211c16!important}' +
    '#interior-doors-catalog .mdp-inline-total strong{font-size:25px!important;color:#f2d49d!important}' +
    '#interior-doors-catalog .mdp-inline-note{font-size:11px!important;line-height:1.55!important}' +
    '#interior-doors-catalog .mdp-inline-actions{gap:9px!important;margin-top:15px!important}' +
    '#interior-doors-catalog .mdp-inline-actions button,#interior-doors-catalog .mdp-inline-actions a{min-height:46px!important;padding:10px 12px!important;border-radius:7px!important;font-size:12px!important}' +
    '#interior-doors-catalog .mdp-close{position:sticky!important;top:10px!important;float:right!important;margin:10px 10px -48px 0!important;width:38px!important;height:38px!important;border:0!important;border-radius:50%!important;background:#211c16!important;color:#f2d99d!important;font-size:27px!important;line-height:1!important;z-index:20!important}' +
    '.mdp-door-quick{display:none!important}' +
    '@media(max-width:820px){#interior-doors-catalog .mdp-modal{padding:10px!important}#interior-doors-catalog .mdp-dialog{width:min(760px,96vw)!important;max-height:94vh!important}#interior-doors-catalog .mdp-detail{grid-template-columns:minmax(0,1fr)!important}#interior-doors-catalog .mdp-detail-photo{padding:16px!important;gap:12px!important;border-right:0!important;border-bottom:1px solid rgba(139,103,43,.16)!important}#interior-doors-catalog .mdp-detail-gallery-main{min-height:300px!important;max-height:40vh!important}#interior-doors-catalog .mdp-detail-gallery-main img{max-height:40vh!important}#interior-doors-catalog .mdp-detail-info{padding:25px 20px 24px!important}}' +
    '@media(max-width:520px){#interior-doors-catalog .mdp-modal{padding:7px!important}#interior-doors-catalog .mdp-dialog{width:100%!important;max-height:96vh!important;border-radius:10px!important}#interior-doors-catalog .mdp-detail-photo{padding:13px!important;gap:10px!important}#interior-doors-catalog .mdp-detail-gallery-main{min-height:225px!important;max-height:34vh!important}#interior-doors-catalog .mdp-detail-gallery-main img{max-height:34vh!important}#interior-doors-catalog .mdp-description-card{padding:13px 14px!important}#interior-doors-catalog .mdp-desc{font-size:12px!important}#interior-doors-catalog .mdp-detail-info{padding:20px 13px 18px!important}#interior-doors-catalog .mdp-inline-calc{padding:15px!important}#interior-doors-catalog .mdp-inline-fields{grid-template-columns:1fr!important}#interior-doors-catalog .mdp-inline-fields label:first-child{grid-column:auto!important}#interior-doors-catalog .mdp-inline-total{align-items:flex-start!important;flex-direction:column!important}#interior-doors-catalog .mdp-inline-total strong{text-align:left!important}#interior-doors-catalog .mdp-inline-actions{grid-template-columns:1fr!important}}';
  document.head.appendChild(modalLayoutStyle);
  var utdoorsModalStyle = document.createElement('style');
  utdoorsModalStyle.id = 'mdp-interior-doors-utdoors-modal-style';
  utdoorsModalStyle.textContent = [
    '#interior-doors-catalog .mdp-dialog{width:min(1180px,96vw)!important;max-width:1180px!important;max-height:min(92vh,940px)!important;overflow:auto!important;border-radius:14px!important;background:#fbf8f2!important;border:1px solid rgba(181,138,75,.65)!important;box-shadow:0 28px 90px rgba(0,0,0,.4)!important}',
    '#interior-doors-catalog .mdp-detail{display:grid!important;grid-template-columns:minmax(280px,.82fr) minmax(460px,1.18fr)!important;align-items:stretch!important;min-width:0!important}',
    '#interior-doors-catalog .mdp-detail-photo{display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:flex-start!important;gap:16px!important;min-width:0!important;min-height:0!important;height:auto!important;padding:22px!important;background:linear-gradient(180deg,#f1ece4 0%,#eae3d8 100%)!important;border-right:1px solid rgba(139,103,43,.16)!important;border-bottom:0!important}',
    '#interior-doors-catalog .mdp-detail-gallery{display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:12px!important;width:100%!important;min-width:0!important;flex:0 0 auto!important}',
    '#interior-doors-catalog .mdp-detail-gallery-main{display:grid!important;place-items:center!important;width:100%!important;min-height:360px!important;max-height:min(52vh,540px)!important;overflow:hidden!important;background:#fff!important}',
    '#interior-doors-catalog .mdp-detail-gallery-main img{display:block!important;width:100%!important;max-width:100%!important;max-height:min(52vh,540px)!important;object-fit:contain!important;background:#fff!important}',
    '#interior-doors-catalog .mdp-detail-thumbs{display:flex!important;justify-content:center!important;flex-wrap:wrap!important;gap:8px!important}',
    '#interior-doors-catalog .mdp-left-product-copy{display:block!important;width:100%!important;min-width:0!important;margin:0!important;padding:0!important}',
    '#interior-doors-catalog .mdp-description-card{display:block!important;flex:0 0 auto!important;width:100%!important;margin:0!important;padding:16px 18px!important;background:#fffefa!important;border:1px solid #e4d8c8!important;border-radius:10px!important;box-shadow:0 5px 16px rgba(54,39,22,.045)!important}',
    '#interior-doors-catalog .mdp-description-title{margin:0 0 8px!important;color:#8d6a3d!important;font-size:10px!important;font-weight:800!important;letter-spacing:1.6px!important;text-transform:uppercase!important}',
    '#interior-doors-catalog .mdp-description-card .mdp-desc{margin:0!important;color:#40382f!important;font:14px/1.65 Arial,sans-serif!important;white-space:pre-line!important;overflow-wrap:anywhere!important}',
    '#interior-doors-catalog .mdp-detail-info{min-width:0!important;padding:44px 28px 30px!important;background:#fbf8f2!important}',
    '#interior-doors-catalog .mdp-left-product-kicker{font-size:11px!important;line-height:1.4!important;letter-spacing:1.5px!important;color:#8d6a3d!important;text-transform:uppercase!important;font-weight:700!important}',
    '#interior-doors-catalog .mdp-detail-title{font:400 clamp(25px,2.1vw,32px)/1.22 Georgia,serif!important;color:#211c16!important;margin:10px 0 9px!important}',
    '#interior-doors-catalog .mdp-detail-price{font-size:19px!important;line-height:1.35!important;margin:0 0 5px!important;color:#8b642f!important;font-weight:800!important}',
    '#interior-doors-catalog .mdp-detail-price span{font-size:12px!important;color:#776b5c!important;font-weight:400!important}',
    '#interior-doors-catalog .mdp-modal-status{font-size:13px!important;line-height:1.45!important;margin:6px 0 18px!important;color:#77664f!important}',
    '#interior-doors-catalog .mdp-inline-calc{display:block!important;width:100%!important;max-width:none!important;margin:18px 0 4px!important;padding:21px!important;border:1px solid #d8c6a9!important;border-radius:14px!important;background:linear-gradient(155deg,#fffefa 0%,#f8f1e7 100%)!important;color:#292017!important;box-shadow:0 10px 30px rgba(47,32,17,.075)!important;font-size:14px!important}',
    '#interior-doors-catalog .alc-door-calc *{box-sizing:border-box}',
    '#interior-doors-catalog .alc-head{padding:0 0 17px!important;margin:0 0 17px!important;border-bottom:1px solid #e6dac9!important}',
    '#interior-doors-catalog .alc-kicker{font-size:10px!important;letter-spacing:1.8px!important;line-height:1.5!important;color:#967348!important;font-weight:800!important;text-transform:uppercase!important}',
    '#interior-doors-catalog .alc-title{font:700 24px/1.22 Georgia,serif!important;color:#2b2118!important;margin:6px 0 8px!important}',
    '#interior-doors-catalog .alc-sub{font-size:13px!important;line-height:1.62!important;color:#5f554a!important;max-width:66ch!important}',
    '#interior-doors-catalog .alc-section-title{display:flex!important;align-items:center!important;gap:9px!important;margin:19px 0 11px!important;padding:10px 12px!important;border-left:3px solid #b58a4b!important;border-radius:0 7px 7px 0!important;background:#f1e9dc!important;color:#43311f!important;font:700 16px/1.3 Georgia,serif!important}',
    '#interior-doors-catalog .alc-door{position:relative;margin:0 0 12px!important;padding:16px!important;border:1px solid #e2d5c4!important;border-radius:11px!important;background:#fff!important;box-shadow:0 4px 14px rgba(47,32,17,.045)!important}',
    '#interior-doors-catalog .alc-door-head{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-bottom:13px!important}',
    '#interior-doors-catalog .alc-door-title{font-size:15px!important;line-height:1.4!important;color:#2e241a!important;font-weight:700!important}',
    '#interior-doors-catalog .alc-remove{border:0!important;background:transparent!important;color:#936b4c!important;font-size:12px!important;line-height:1.4!important;white-space:nowrap!important;text-decoration:underline!important;cursor:pointer!important;padding:5px!important}',
    '#interior-doors-catalog .alc-remove:disabled{opacity:.35!important;cursor:not-allowed!important}',
    '#interior-doors-catalog .alc-fields{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:12px 14px!important}',
    '#interior-doors-catalog .alc-field{display:flex!important;flex-direction:column!important;min-width:0!important;gap:6px!important}',
    '#interior-doors-catalog .alc-field label{display:block!important;min-height:0!important;font-size:12px!important;line-height:1.4!important;color:#594a39!important;font-weight:700!important}',
    '#interior-doors-catalog .alc-field input,#interior-doors-catalog .alc-field select{width:100%!important;min-width:0!important;height:46px!important;min-height:46px!important;padding:0 12px!important;border:1px solid #d7c7b2!important;border-radius:7px!important;background:#fff!important;color:#2c241c!important;font:14px/1.2 Arial,sans-serif!important;box-shadow:none!important}',
    '#interior-doors-catalog .alc-field input:focus,#interior-doors-catalog .alc-field select:focus{border-color:#a77a3f!important;box-shadow:0 0 0 3px rgba(181,138,75,.16)!important;outline:none!important}',
    '#interior-doors-catalog .alc-fixed-value{height:46px!important;min-height:46px!important;display:flex!important;align-items:center!important;padding:0 12px!important;border:1px solid #e3d6c5!important;border-radius:7px!important;background:#f4efe7!important;color:#4e3e2d!important;font-size:13px!important;font-weight:700!important}',
    '#interior-doors-catalog .alc-custom-toggle{display:flex!important;align-items:flex-start!important;gap:10px!important;margin-top:13px!important;padding:12px 13px!important;border:1px dashed #c9ad82!important;border-radius:8px!important;background:#fcf7ed!important}',
    '#interior-doors-catalog .alc-custom-toggle input{flex:0 0 18px!important;width:18px!important;height:18px!important;margin:1px 0 0!important;accent-color:#927044!important}',
    '#interior-doors-catalog .alc-custom-toggle label{display:block!important;font-size:13px!important;line-height:1.45!important;color:#4e3a23!important;font-weight:700!important;cursor:pointer!important}',
    '#interior-doors-catalog .alc-custom-toggle small{display:block!important;margin-top:4px!important;font-size:11px!important;line-height:1.5!important;color:#776856!important;font-weight:400!important}',
    '#interior-doors-catalog .alc-door-status{margin-top:11px!important;padding:8px 10px!important;border-radius:6px!important;background:#f0f5eb!important;color:#4d6840!important;font-size:12px!important;line-height:1.5!important}',
    '#interior-doors-catalog .alc-door-status.is-custom{border-left:3px solid #b87842!important;background:#fbf0e7!important;color:#784b2d!important}',
    '#interior-doors-catalog .alc-add{width:100%!important;min-height:48px!important;margin-top:2px!important;border:1px dashed #ae824a!important;border-radius:8px!important;background:#f8f0e4!important;color:#594126!important;font-size:14px!important;line-height:1.35!important;font-weight:700!important;cursor:pointer!important;transition:background .18s ease,border-color .18s ease,transform .18s ease!important}',
    '#interior-doors-catalog .alc-add:hover{background:#efe1cb!important;border-color:#8e693c!important;transform:translateY(-1px)!important}',
    '#interior-doors-catalog .alc-selects{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:14px!important;margin-top:15px!important;padding:15px!important;border:1px solid #e4d8c8!important;border-radius:10px!important;background:#fffefa!important}',
    '#interior-doors-catalog .alc-help{margin-top:5px!important;font-size:11px!important;line-height:1.5!important;color:#756957!important}',
    '#interior-doors-catalog .alc-warning{margin:14px 0!important;padding:13px 15px!important;border-left:4px solid #bd7c42!important;border-radius:7px!important;background:#fbf0e5!important;color:#744725!important;font-size:13px!important;line-height:1.55!important}',
    '#interior-doors-catalog .alc-warning[hidden]{display:none!important}',
    '#interior-doors-catalog .alc-accessories{max-height:230px!important;overflow:auto!important;padding:8px 12px!important;border:1px solid #e3d6c5!important;border-radius:8px!important;background:#fffefa!important;overscroll-behavior:contain!important}',
    '#interior-doors-catalog .alc-extra{display:grid!important;grid-template-columns:minmax(0,1fr) 64px!important;align-items:center!important;gap:10px!important;padding:9px 0!important;border-bottom:1px solid #f0e8de!important}',
    '#interior-doors-catalog .alc-extra:last-child{border-bottom:0!important}',
    '#interior-doors-catalog .alc-extra.is-included{opacity:.55!important}',
    '#interior-doors-catalog .alc-extra.is-included small{color:#688054!important;font-weight:700!important}',
    '#interior-doors-catalog .alc-extra label{display:flex!important;align-items:flex-start!important;gap:9px!important;min-width:0!important;color:#44372a!important;font-size:12px!important;line-height:1.45!important;cursor:pointer!important}',
    '#interior-doors-catalog .alc-extra label input{flex:0 0 16px!important;width:16px!important;height:16px!important;margin:1px 0 0!important;accent-color:#927044!important}',
    '#interior-doors-catalog .alc-extra label span{min-width:0!important}',
    '#interior-doors-catalog .alc-extra label b{display:block!important;font-weight:700!important;overflow-wrap:anywhere!important}',
    '#interior-doors-catalog .alc-extra label small{display:block!important;margin-top:3px!important;color:#817360!important;font-size:11px!important}',
    '#interior-doors-catalog .alc-extra>input{width:64px!important;height:38px!important;padding:0 7px!important;border:1px solid #d8c8b2!important;border-radius:6px!important;background:#fff!important;color:#2b2118!important}',
    '#interior-doors-catalog .alc-results{margin-top:17px!important;padding-top:16px!important;border-top:1px solid #e4d8c8!important}',
    '#interior-doors-catalog .alc-result-head{margin-bottom:9px!important;font:700 19px/1.3 Georgia,serif!important;color:#3e2c1b!important}',
    '#interior-doors-catalog .alc-line{display:flex!important;justify-content:space-between!important;align-items:flex-start!important;gap:14px!important;padding:9px 0!important;border-bottom:1px solid #f0e8de!important;font-size:13px!important;line-height:1.5!important;color:#514638!important}',
    '#interior-doors-catalog .alc-line b{flex:0 0 auto!important;font-size:13px!important;line-height:1.4!important;color:#2e2419!important;text-align:right!important;white-space:nowrap!important}',
    '#interior-doors-catalog .alc-line small{display:block!important;margin-top:4px!important;font-size:11px!important;line-height:1.45!important;color:#817360!important}',
    '#interior-doors-catalog .alc-total{display:flex!important;justify-content:space-between!important;align-items:center!important;gap:12px!important;margin-top:14px!important;padding:17px 18px!important;border-radius:10px!important;background:linear-gradient(120deg,#211912,#38291b)!important}',
    '#interior-doors-catalog .alc-total span{font-size:11px!important;line-height:1.45!important;letter-spacing:1px!important;color:#e0c79f!important;text-transform:uppercase!important}',
    '#interior-doors-catalog .alc-total strong{font:700 26px/1.15 Arial,sans-serif!important;color:#f5d89d!important;text-align:right!important}',
    '#interior-doors-catalog .alc-total-note{margin-top:8px!important;font-size:11px!important;line-height:1.5!important;color:#746957!important;text-align:right!important}',
    '#interior-doors-catalog .alc-actions{display:grid!important;grid-template-columns:1fr 1fr!important;gap:10px!important;margin-top:15px!important}',
    '#interior-doors-catalog .alc-btn{min-height:47px!important;padding:11px 13px!important;border:1px solid #9d7747!important;border-radius:7px!important;background:#f4eadb!important;color:#4a3420!important;font:700 13px/1.35 Arial,sans-serif!important;cursor:pointer!important}',
    '#interior-doors-catalog .alc-btn-primary{grid-column:1/-1!important;background:#251b14!important;color:#f2d49d!important;border-color:#251b14!important;font-size:13px!important;font-weight:800!important}',
    '#interior-doors-catalog .alc-btn:disabled{opacity:.45!important;cursor:not-allowed!important}',
    '#interior-doors-catalog .alc-feedback{min-height:18px!important;margin-top:9px!important;color:#637d4d!important;font-size:12px!important;line-height:1.45!important}',
    '#interior-doors-catalog .alc-cart-note{margin-top:8px!important;color:#796b59!important;font-size:10px!important;line-height:1.45!important}',
    '#interior-doors-catalog .alc-manager{margin-top:15px!important;padding-top:12px!important;border-top:1px dashed #d9c9b5!important}',
    '#interior-doors-catalog .alc-manager summary{cursor:pointer!important;color:#80613e!important;font-size:13px!important;font-weight:700!important}',
    '#interior-doors-catalog .alc-manager-grid{display:grid!important;grid-template-columns:1fr!important;gap:8px!important;margin-top:10px!important}',
    '#interior-doors-catalog .alc-manager-note{font-size:11px!important;line-height:1.5!important;color:#8a7b6a!important;margin:0!important}',
    '#interior-doors-catalog .alc-manager-grid textarea{width:100%!important;min-height:76px!important;padding:10px!important;border:1px solid #d9c9b5!important;border-radius:7px!important;font:13px Arial,sans-serif!important;resize:vertical!important}',
    '#interior-doors-catalog .mdp-product-actions{margin:14px 0 4px!important;padding:17px!important;border:1px solid #e1d3c0!important;border-radius:11px!important;background:#fffefa!important;box-shadow:0 5px 16px rgba(54,39,22,.04)!important}',
    '#interior-doors-catalog .mdp-product-actions-heading{display:flex!important;flex-direction:column!important;gap:5px!important;margin-bottom:12px!important}',
    '#interior-doors-catalog .mdp-product-actions-heading span{color:#967348!important;font-size:10px!important;font-weight:800!important;letter-spacing:1.7px!important}',
    '#interior-doors-catalog .mdp-product-actions-heading strong{color:#2b2118!important;font:700 18px/1.3 Georgia,serif!important}',
    '#interior-doors-catalog .mdp-product-actions-buttons{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:8px!important}',
    '#interior-doors-catalog .mdp-product-actions-buttons button,#interior-doors-catalog .mdp-product-actions-buttons a{display:flex!important;align-items:center!important;justify-content:center!important;min-width:0!important;min-height:46px!important;padding:10px!important;border:1px solid #b58a4b!important;border-radius:7px!important;background:#f4eadb!important;color:#4a3420!important;font:700 12px/1.3 Arial,sans-serif!important;text-align:center!important;text-decoration:none!important;cursor:pointer!important}',
    '#interior-doors-catalog .mdp-product-actions-buttons a:first-child{background:#251b14!important;color:#f2d49d!important;border-color:#251b14!important}',
    '#interior-doors-catalog .mdp-product-actions-feedback{min-height:16px!important;margin:9px 2px 0!important;color:#5d7545!important;font:11px/1.45 Arial,sans-serif!important}',
    '@media(max-width:820px){#interior-doors-catalog .mdp-modal{padding:10px!important}#interior-doors-catalog .mdp-dialog{width:min(760px,96vw)!important;max-height:94vh!important}#interior-doors-catalog .mdp-detail{grid-template-columns:minmax(0,1fr)!important}#interior-doors-catalog .mdp-detail-photo{padding:16px!important;gap:12px!important;border-right:0!important;border-bottom:1px solid rgba(139,103,43,.16)!important}#interior-doors-catalog .mdp-detail-gallery-main{min-height:300px!important;max-height:40vh!important}#interior-doors-catalog .mdp-detail-gallery-main img{max-height:40vh!important}#interior-doors-catalog .mdp-detail-info{padding:25px 20px 24px!important}}',
    '@media(max-width:520px){#interior-doors-catalog .mdp-modal{padding:7px!important}#interior-doors-catalog .mdp-dialog{width:100%!important;max-height:96vh!important;border-radius:10px!important}#interior-doors-catalog .mdp-detail-photo{padding:13px!important;gap:10px!important}#interior-doors-catalog .mdp-detail-gallery-main{min-height:225px!important;max-height:34vh!important}#interior-doors-catalog .mdp-detail-gallery-main img{max-height:34vh!important}#interior-doors-catalog .mdp-detail-info{padding:20px 13px 18px!important}#interior-doors-catalog .mdp-inline-calc{padding:15px!important}#interior-doors-catalog .alc-fields,#interior-doors-catalog .alc-selects,#interior-doors-catalog .alc-manager-grid{grid-template-columns:1fr!important}#interior-doors-catalog .alc-total{align-items:flex-start!important;flex-direction:column!important}#interior-doors-catalog .alc-total strong{text-align:left!important;font-size:24px!important}#interior-doors-catalog .alc-total-note{text-align:left!important}#interior-doors-catalog .alc-actions{grid-template-columns:1fr!important}#interior-doors-catalog .mdp-product-actions{padding:13px!important}#interior-doors-catalog .mdp-product-actions-buttons{grid-template-columns:1fr 1fr!important}#interior-doors-catalog .mdp-product-actions-buttons a:first-child{grid-column:1/-1!important}}'
  ].join('\n');
  document.head.appendChild(utdoorsModalStyle);

  modalLayoutStyle.textContent += "\n/* Product modal: keep the calculator on the right, with actions outside the calculator card. */\n#interior-doors-catalog .mdp-detail{display:grid!important;grid-template-columns:minmax(0,.82fr) minmax(460px,1.18fr)!important;align-items:start!important;gap:0!important}\n#interior-doors-catalog .mdp-detail-info{display:block!important;visibility:visible!important;opacity:1!important;min-width:0!important;align-self:start!important}\n#interior-doors-catalog .mdp-calc-heading{display:block!important;visibility:visible!important}\n#interior-doors-catalog .mdp-inline-calc{display:block!important;visibility:visible!important;opacity:1!important;width:100%!important;min-width:0!important}\n#interior-doors-catalog .mdp-inline-fields label{display:flex!important;flex-direction:column!important;gap:7px!important;min-width:0!important}\n#interior-doors-catalog .mdp-inline-fields select,#interior-doors-catalog .mdp-inline-fields input{display:block!important;width:100%!important;max-width:100%!important}\n#interior-doors-catalog .mdp-product-actions{display:block!important;width:100%!important;margin:14px 0 0!important;padding:17px!important;background:#fffefa!important;border:1px solid #dfcfb7!important;border-radius:12px!important;box-shadow:0 7px 22px rgba(48,34,19,.055)!important}\n#interior-doors-catalog .mdp-product-actions-heading{display:flex!important;flex-direction:column!important;gap:5px!important;margin:0 0 12px!important}\n#interior-doors-catalog .mdp-product-actions-heading span{color:#987044!important;font:800 9px/1.4 Arial,sans-serif!important;letter-spacing:1.6px!important}\n#interior-doors-catalog .mdp-product-actions-heading strong{color:#29231d!important;font:600 19px/1.25 Georgia,serif!important}\n#interior-doors-catalog .mdp-product-actions-buttons{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important}\n#interior-doors-catalog .mdp-product-actions-buttons button,#interior-doors-catalog .mdp-product-actions-buttons a{display:flex!important;align-items:center!important;justify-content:center!important;min-width:0!important;min-height:46px!important;padding:10px 12px!important;border:1px solid #b58a4b!important;border-radius:7px!important;background:#f4eadb!important;color:#4a3420!important;text-decoration:none!important;text-align:center!important;font:800 12px/1.3 Arial,sans-serif!important;cursor:pointer!important;transition:background .16s,border-color .16s,color .16s,transform .16s!important}\n#interior-doors-catalog .mdp-product-actions-buttons button:hover,#interior-doors-catalog .mdp-product-actions-buttons a:hover{background:#211c16!important;color:#f2d99d!important;border-color:#211c16!important;transform:translateY(-1px)!important}\n#interior-doors-catalog .mdp-product-actions-buttons .primary{grid-column:1/-1!important;background:#211c16!important;color:#f2d99d!important;border-color:#211c16!important;font-size:13px!important}\n#interior-doors-catalog .mdp-product-actions-buttons .primary:hover{background:#b58a4b!important;color:#17120e!important;border-color:#b58a4b!important}\n#interior-doors-catalog .mdp-product-actions-feedback{min-height:15px!important;margin:9px 2px 0!important;color:#5d7545!important;font:11px/1.45 Arial,sans-serif!important}\n#interior-doors-catalog .mdp-product-actions-feedback.is-success{color:#54733d!important}\n@media(max-width:820px){#interior-doors-catalog .mdp-detail{grid-template-columns:minmax(0,1fr)!important}#interior-doors-catalog .mdp-detail-info{padding:22px 18px!important}#interior-doors-catalog .mdp-product-actions{padding:14px!important}}\n@media(max-width:520px){#interior-doors-catalog .mdp-detail-info{padding:19px 13px!important}#interior-doors-catalog .mdp-product-actions-buttons{grid-template-columns:1fr 1fr!important}#interior-doors-catalog .mdp-product-actions-buttons .primary{grid-column:1/-1!important}#interior-doors-catalog .mdp-product-actions-buttons button,#interior-doors-catalog .mdp-product-actions-buttons a{min-height:44px!important;padding:9px 8px!important;font-size:11px!important}}\n";
  modalLayoutStyle.textContent += "\n#interior-doors-catalog .mdp-collections{background:#f4efe6!important;border:1px solid rgba(181,138,75,.42)!important;box-shadow:0 7px 22px rgba(40,30,18,.055)!important}\n#interior-doors-catalog .mdp-collections-title{color:#28221b!important;font:600 17px Georgia,serif!important}\n#interior-doors-catalog .mdp-collection-btn{background:#fffdf9!important;color:#51432f!important;border:1px solid rgba(181,138,75,.52)!important;border-radius:4px!important}\n#interior-doors-catalog .mdp-collection-btn:hover,#interior-doors-catalog .mdp-collection-btn.is-active{background:#211c16!important;color:#f2d99d!important;border-color:#b58a4b!important}\n#interior-doors-catalog .mdp-collection-btn span{color:inherit!important;opacity:.72!important}\n#interior-doors-catalog .mdp-left-product-copy{display:block!important;width:100%!important;min-width:0!important;margin:0!important;padding:0!important}\n#interior-doors-catalog .mdp-left-info-card{display:block!important;width:100%!important;margin:12px 0 0!important;padding:15px 16px!important;background:#fffefa!important;border:1px solid #e4d8c8!important;border-radius:9px!important;box-shadow:0 5px 16px rgba(54,39,22,.04)!important}\n#interior-doors-catalog .mdp-left-info-card h4{margin:0 0 10px!important;color:#8d6a3d!important;font-size:10px!important;font-weight:800!important;letter-spacing:1.55px!important;text-transform:uppercase!important}\n#interior-doors-catalog .mdp-left-info-card p{margin:0!important;color:#40382f!important;font:13px/1.6 Arial,sans-serif!important;overflow-wrap:anywhere!important}\n#interior-doors-catalog .mdp-left-kit-price{margin-top:11px!important;padding-top:10px!important;border-top:1px solid #eee5d9!important;color:#765a35!important;font-size:13px!important;font-weight:800!important}\n#interior-doors-catalog .mdp-left-info-card table{width:100%!important;border-collapse:collapse!important;font-size:12px!important}\n#interior-doors-catalog .mdp-left-info-card td{padding:8px 0!important;border-bottom:1px solid #eee8df!important;vertical-align:top!important;line-height:1.45!important;overflow-wrap:anywhere!important}\n#interior-doors-catalog .mdp-left-info-card tr:last-child td{border-bottom:0!important}\n#interior-doors-catalog .mdp-left-info-card td:first-child{width:47%!important;padding-right:12px!important;color:#817461!important}\n#interior-doors-catalog .mdp-pognazh-scroll{max-height:300px!important;overflow:auto!important;padding-right:5px!important;overscroll-behavior:contain!important;scrollbar-width:thin!important;scrollbar-color:#c5a677 #f2ece2!important}\n#interior-doors-catalog .mdp-pognazh-group{margin:0 0 14px!important}\n#interior-doors-catalog .mdp-pognazh-group:last-child{margin-bottom:0!important}\n#interior-doors-catalog .mdp-pognazh-group h5{margin:0 0 5px!important;color:#5f482b!important;font-size:11px!important;font-weight:800!important}\n#interior-doors-catalog .mdp-left-features{margin-top:12px!important}\n#interior-doors-catalog .mdp-left-features .mdp-chips{gap:6px!important}\n#interior-doors-catalog .mdp-left-features .mdp-chip{background:#f4eee4!important;border-color:#e2d4c0!important;color:#5d4c37!important}\n#interior-doors-catalog .mdp-pagination{display:flex!important;align-items:center!important;justify-content:center!important;flex-wrap:wrap!important;gap:8px!important;margin:28px auto 4px!important;padding:14px!important;background:#f4efe6!important;border:1px solid rgba(181,138,75,.32)!important;border-radius:8px!important}\n#interior-doors-catalog .mdp-pagination[hidden]{display:none!important}\n#interior-doors-catalog .mdp-page-list{display:flex!important;flex-wrap:wrap!important;justify-content:center!important;gap:6px!important}\n#interior-doors-catalog .mdp-page-number,#interior-doors-catalog .mdp-page-arrow{display:inline-flex!important;align-items:center!important;justify-content:center!important;min-width:38px!important;height:38px!important;padding:0 11px!important;border:1px solid #d5c3a9!important;border-radius:5px!important;background:#fffdf9!important;color:#4c3b25!important;font:700 12px Arial,sans-serif!important;cursor:pointer!important;transition:background .16s,border-color .16s,color .16s!important}\n#interior-doors-catalog .mdp-page-number:hover,#interior-doors-catalog .mdp-page-arrow:hover:not(:disabled){background:#211c16!important;color:#f2d99d!important;border-color:#b58a4b!important}\n#interior-doors-catalog .mdp-page-number.is-active{background:#211c16!important;color:#f2d99d!important;border-color:#b58a4b!important;box-shadow:0 3px 9px rgba(33,28,22,.16)!important}\n#interior-doors-catalog .mdp-page-arrow:disabled{opacity:.42!important;cursor:not-allowed!important}\n#interior-doors-catalog .mdp-page-status{flex-basis:100%!important;text-align:center!important;color:#756b5e!important;font-size:10px!important}\n@media(max-width:820px){#interior-doors-catalog .mdp-left-info-card{margin-top:10px!important;padding:13px 14px!important}#interior-doors-catalog .mdp-pognazh-scroll{max-height:240px!important}}\n@media(max-width:520px){#interior-doors-catalog .mdp-pagination{gap:6px!important;padding:10px 6px!important}#interior-doors-catalog .mdp-page-number,#interior-doors-catalog .mdp-page-arrow{min-width:34px!important;height:35px!important;padding:0 8px!important;font-size:11px!important}#interior-doors-catalog .mdp-left-info-card td{font-size:11px!important}}\n";
  modalLayoutStyle.textContent += `
#interior-doors-catalog .mdp-dialog{width:min(1180px,96vw)!important;max-width:1180px!important;max-height:min(92vh,940px)!important;overflow:auto!important;border-radius:12px!important;background:#fbf8f2!important;border:1px solid rgba(181,138,75,.65)!important;box-shadow:0 28px 90px rgba(0,0,0,.4)!important}
#interior-doors-catalog .mdp-detail{display:grid!important;grid-template-columns:minmax(280px,.82fr) minmax(460px,1.18fr)!important;align-items:stretch!important;min-width:0!important}
#interior-doors-catalog .mdp-detail-photo{display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:flex-start!important;gap:16px!important;min-width:0!important;min-height:0!important;height:auto!important;padding:22px!important;background:linear-gradient(180deg,#f1ece4 0%,#eae3d8 100%)!important;border-right:1px solid rgba(139,103,43,.16)!important;border-bottom:0!important}
#interior-doors-catalog .mdp-detail-gallery{display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:12px!important;width:100%!important;min-width:0!important;flex:0 0 auto!important}
#interior-doors-catalog .mdp-detail-gallery-main{display:grid!important;place-items:center!important;width:100%!important;min-height:360px!important;max-height:min(52vh,540px)!important;overflow:hidden!important;background:#fff!important;border:1px solid #e7dfd4!important}
#interior-doors-catalog .mdp-detail-gallery-main img{display:block!important;width:100%!important;max-width:100%!important;max-height:min(52vh,540px)!important;object-fit:contain!important;background:#fff!important;mix-blend-mode:normal!important}
#interior-doors-catalog .mdp-detail-no-photo{display:flex!important;align-items:center!important;justify-content:center!important;min-height:300px!important;width:100%!important;background:#fff!important;color:#827461!important}
#interior-doors-catalog .mdp-detail-thumbs{display:flex!important;justify-content:flex-start!important;flex-wrap:wrap!important;gap:8px!important}
#interior-doors-catalog .mdp-left-product-copy{display:block!important;width:100%!important;min-width:0!important;padding:0!important;color:#211c16!important}
#interior-doors-catalog .mdp-left-product-kicker{display:block!important;margin:0 0 8px!important;color:#8d6a3d!important;font-size:10px!important;font-weight:800!important;letter-spacing:1.6px!important;line-height:1.5!important;text-transform:uppercase!important}
#interior-doors-catalog .mdp-detail-title{display:block!important;margin:0 0 10px!important;color:#211c16!important;font:400 clamp(25px,2.1vw,32px)/1.22 Georgia,serif!important;white-space:normal!important;overflow-wrap:anywhere!important}
#interior-doors-catalog .mdp-detail-price{display:block!important;margin:0 0 15px!important;color:#8b642f!important;font-size:21px!important;line-height:1.35!important;font-weight:800!important}
#interior-doors-catalog .mdp-detail-price span{display:inline-block!important;margin-left:5px!important;color:#776856!important;font-size:11px!important;font-weight:400!important}
#interior-doors-catalog .mdp-description-card{display:block!important;visibility:visible!important;opacity:1!important;position:relative!important;width:100%!important;height:auto!important;min-height:0!important;max-height:none!important;margin:0!important;padding:16px 18px!important;overflow:visible!important;background:#fffefa!important;border:1px solid #e4d8c8!important;border-radius:9px!important;box-shadow:0 5px 16px rgba(54,39,22,.045)!important}
#interior-doors-catalog .mdp-description-title{display:block!important;margin:0 0 8px!important;color:#8d6a3d!important;font-size:10px!important;font-weight:800!important;letter-spacing:1.6px!important;text-transform:uppercase!important}
#interior-doors-catalog .mdp-desc{display:block!important;visibility:visible!important;opacity:1!important;margin:0!important;padding:0!important;color:#40382f!important;font:14px/1.65 Arial,sans-serif!important;white-space:pre-line!important;overflow-wrap:anywhere!important}
#interior-doors-catalog .mdp-detail-info{display:block!important;min-width:0!important;padding:42px 28px 30px!important;background:#fbf8f2!important;color:#211c16!important}
#interior-doors-catalog .mdp-calc-heading{padding:0 0 17px!important;margin:0 0 17px!important;border-bottom:1px solid #e6dac9!important}
#interior-doors-catalog .mdp-calc-kicker{display:block!important;color:#967348!important;font-size:10px!important;font-weight:700!important;letter-spacing:1.8px!important;line-height:1.5!important}
#interior-doors-catalog .mdp-calc-heading h3{margin:6px 0 8px!important;color:#2b2118!important;font:700 24px/1.22 Georgia,serif!important}
#interior-doors-catalog .mdp-calc-heading p{margin:0!important;color:#5f554a!important;font:13px/1.6 Arial,sans-serif!important}
#interior-doors-catalog .mdp-size-label{display:block!important;width:100%!important;margin:0 0 15px!important;color:#594a39!important;font-size:12px!important;line-height:1.5!important;font-weight:700!important}
#interior-doors-catalog .mdp-size{display:block!important;width:100%!important;max-width:none!important;height:46px!important;margin-top:6px!important;padding:0 12px!important;border:1px solid #d7c7b2!important;border-radius:7px!important;background:#fff!important;color:#2c241c!important;font:15px Arial,sans-serif!important}
#interior-doors-catalog .mdp-inline-calc{display:block!important;width:100%!important;max-width:none!important;margin:0!important;padding:21px!important;border:1px solid #d8c6a9!important;border-radius:13px!important;background:linear-gradient(155deg,#fffefa 0%,#f8f1e7 100%)!important;color:#292017!important;box-shadow:0 10px 30px rgba(47,32,17,.075)!important}
#interior-doors-catalog .mdp-inline-head{padding:0 0 16px!important;margin:0 0 16px!important;border-bottom:1px solid #e6dac9!important}
#interior-doors-catalog .mdp-inline-kicker{color:#967348!important;font-size:10px!important;font-weight:800!important;letter-spacing:1.8px!important;line-height:1.5!important}
#interior-doors-catalog .mdp-inline-head h3{margin:6px 0 8px!important;color:#2b2118!important;font:700 24px/1.22 Georgia,serif!important}
#interior-doors-catalog .mdp-inline-head p{margin:0!important;color:#5f554a!important;font-size:13px!important;line-height:1.62!important}
#interior-doors-catalog .mdp-inline-fields{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:12px 14px!important;margin:16px 0!important}
#interior-doors-catalog .mdp-inline-fields label{min-width:0!important;font-size:12px!important;line-height:1.4!important;color:#594a39!important}
#interior-doors-catalog .mdp-inline-fields select,#interior-doors-catalog .mdp-inline-fields input{width:100%!important;min-width:0!important;height:46px!important;min-height:46px!important;padding:0 12px!important;border:1px solid #d7c7b2!important;border-radius:7px!important;background:#fff!important;color:#2c241c!important;font:14px Arial,sans-serif!important}
#interior-doors-catalog .mdp-inline-accessories-title{margin:17px 0 9px!important;color:#59432a!important;font-size:12px!important;font-weight:800!important}
#interior-doors-catalog .mdp-inline-accessories{max-height:230px!important;padding:10px 12px!important;border:1px solid #e3d6c5!important;border-radius:8px!important;background:#fffefa!important}
#interior-doors-catalog .mdp-inline-extra{padding:9px 0!important}
#interior-doors-catalog .mdp-inline-extra label{font-size:12px!important;line-height:1.45!important}
#interior-doors-catalog .mdp-inline-total{margin-top:15px!important;padding:16px 17px!important;border-radius:9px!important;background:#211c16!important}
#interior-doors-catalog .mdp-inline-total strong{font-size:25px!important;color:#f2d49d!important}
#interior-doors-catalog .mdp-inline-note{font-size:11px!important;line-height:1.55!important}
#interior-doors-catalog .mdp-inline-actions{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:9px!important;margin-top:15px!important}
#interior-doors-catalog .mdp-inline-actions button,#interior-doors-catalog .mdp-inline-actions a{display:flex!important;align-items:center!important;justify-content:center!important;min-width:0!important;min-height:46px!important;padding:10px 12px!important;border:1px solid #b58a4b!important;border-radius:7px!important;background:#211c16!important;color:#f2d99d!important;text-decoration:none!important;text-align:center!important;font-size:12px!important;font-weight:800!important;line-height:1.3!important;cursor:pointer!important}
#interior-doors-catalog .mdp-inline-actions .secondary{background:#fffaf2!important;color:#4a3420!important}
#interior-doors-catalog .mdp-inline-feedback{min-height:18px!important;margin-top:9px!important;color:#587044!important;font-size:12px!important;line-height:1.45!important}
#interior-doors-catalog .mdp-close{position:sticky!important;top:10px!important;float:right!important;margin:10px 10px -48px 0!important;width:38px!important;height:38px!important;border:0!important;border-radius:50%!important;background:#211c16!important;color:#f2d99d!important;font-size:27px!important;line-height:1!important;z-index:20!important}
#interior-doors-catalog .mdp-card{cursor:pointer!important}
#interior-doors-catalog .mdp-card:focus-visible{outline:2px solid #b58a4b!important;outline-offset:3px!important}
.mdp-door-messenger{display:none;position:fixed;inset:0;z-index:1000015;align-items:center;justify-content:center;padding:18px;background:rgba(0,0,0,.78)}
.mdp-door-messenger.open{display:flex}
.mdp-door-messenger .mdp-door-messenger-box{position:relative;width:min(390px,94vw);padding:28px 22px;background:#fbf8f2;border:1px solid #b58a4b;box-shadow:0 20px 70px #0008;text-align:center}
.mdp-door-messenger h3{font:400 25px Georgia,serif;margin:0 0 8px;color:#211c16}
.mdp-door-messenger p{font-size:13px;line-height:1.5;color:#62584d;margin:0 0 18px;overflow-wrap:anywhere}
.mdp-door-messenger .mdp-door-messenger-links{display:grid;grid-template-columns:1fr;gap:9px}
.mdp-door-messenger .mdp-door-messenger-links a{display:block;padding:13px;text-decoration:none;background:#211c16;color:#f2d99d;border:1px solid #b58a4b;font-size:13px}
.mdp-door-messenger .mdp-door-messenger-close{position:absolute;right:8px;top:7px;border:0;background:transparent;font-size:26px;color:#211c16;cursor:pointer}
@media(max-width:820px){
  #interior-doors-catalog .mdp-modal{padding:10px!important}
  #interior-doors-catalog .mdp-dialog{width:min(760px,96vw)!important;max-height:94vh!important}
  #interior-doors-catalog .mdp-detail{grid-template-columns:minmax(0,1fr)!important}
  #interior-doors-catalog .mdp-detail-photo{padding:16px!important;gap:12px!important;border-right:0!important;border-bottom:1px solid rgba(139,103,43,.16)!important}
  #interior-doors-catalog .mdp-detail-gallery-main{min-height:300px!important;max-height:40vh!important}
  #interior-doors-catalog .mdp-detail-gallery-main img{max-height:40vh!important}
  #interior-doors-catalog .mdp-detail-info{padding:25px 20px 24px!important}
}
@media(max-width:520px){
  #interior-doors-catalog .mdp-modal{padding:7px!important}
  #interior-doors-catalog .mdp-dialog{width:100%!important;max-height:96vh!important;border-radius:10px!important}
  #interior-doors-catalog .mdp-detail-photo{padding:13px!important;gap:10px!important}
  #interior-doors-catalog .mdp-detail-gallery-main{min-height:225px!important;max-height:34vh!important}
  #interior-doors-catalog .mdp-detail-gallery-main img{max-height:34vh!important}
  #interior-doors-catalog .mdp-description-card{padding:13px 14px!important}
  #interior-doors-catalog .mdp-desc{font-size:12px!important}
  #interior-doors-catalog .mdp-detail-info{padding:20px 13px 18px!important}
  #interior-doors-catalog .mdp-inline-calc{padding:15px!important}
  #interior-doors-catalog .mdp-inline-fields{grid-template-columns:1fr!important}
  #interior-doors-catalog .mdp-inline-total{align-items:flex-start!important;flex-direction:column!important}
  #interior-doors-catalog .mdp-inline-total strong{text-align:left!important}
  #interior-doors-catalog .mdp-inline-actions{grid-template-columns:repeat(2,minmax(0,1fr))!important}
}
@media(max-width:390px){#interior-doors-catalog .mdp-inline-actions{grid-template-columns:1fr!important}}
#interior-doors-catalog .mdp-door-hero{position:relative!important;overflow:hidden!important}
#mdp-interior-hub{--ih-paper:#fffdf9;--ih-gold:#b58a4b;--ih-light:#e5c98f;position:relative;z-index:90;width:100%;margin:0 auto;background:linear-gradient(180deg,#211c16 0%,#15120f 100%);border-top:1px solid rgba(229,201,143,.45);border-bottom:1px solid rgba(181,138,75,.7);color:var(--ih-paper);font-family:Arial,Helvetica,sans-serif;box-sizing:border-box}
#mdp-interior-hub *{box-sizing:border-box}
#mdp-interior-hub .mdp-interior-hub-inner{width:min(1460px,96%);min-height:78px;margin:0 auto;padding:10px 0 11px;display:grid;grid-template-columns:minmax(175px,.72fr) minmax(0,2.8fr);align-items:center;gap:22px}
#mdp-interior-hub .mdp-interior-hub-heading{display:flex;flex-direction:column;gap:2px;min-width:0}
#mdp-interior-hub .mdp-interior-hub-kicker{font-size:9px;line-height:1.3;letter-spacing:1.8px;font-weight:700;color:var(--ih-light)}
#mdp-interior-hub .mdp-interior-hub-title{font:400 22px/1.15 Georgia,serif;color:#fff}
#mdp-interior-hub .mdp-interior-hub-subtitle{font-size:10px;color:#c9b99f;letter-spacing:.4px}
#mdp-interior-hub .mdp-interior-hub-links{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;min-width:0}
#mdp-interior-hub .mdp-interior-hub-links a{min-width:0;min-height:48px;padding:8px 12px;display:flex;align-items:center;justify-content:center;gap:9px;background:rgba(255,253,249,.055);border:1px solid rgba(229,201,143,.4);color:#fff;text-decoration:none;text-align:center;font-size:12px;font-weight:700;letter-spacing:.6px;transition:background .18s,border-color .18s,color .18s,transform .18s}
#mdp-interior-hub .mdp-interior-hub-links a:hover{background:rgba(181,138,75,.24);border-color:var(--ih-light);color:#ffe4ae;transform:translateY(-1px)}
#mdp-interior-hub .mdp-interior-hub-links a.current{background:linear-gradient(145deg,rgba(181,138,75,.96),rgba(141,100,47,.96));border-color:#e4c58a;color:#17120c;box-shadow:inset 0 1px 0 rgba(255,255,255,.24),0 3px 12px rgba(0,0,0,.16)}
#mdp-interior-hub .mdp-interior-hub-index{font-size:9px;letter-spacing:1px;color:var(--ih-light);opacity:.95}
#mdp-interior-hub .current .mdp-interior-hub-index{color:#21180e}
@media(min-width:1121px){#mdp-interior-hub.mdp-interior-hub-over-photo{position:absolute!important;left:0!important;right:0!important;bottom:0!important;width:100%!important;margin:0!important;z-index:90!important;background:rgba(12,10,8,.48)!important;border-top:1px solid rgba(229,201,143,.58)!important;border-bottom:0!important;box-shadow:0 -8px 28px rgba(0,0,0,.13);-webkit-backdrop-filter:blur(15px);backdrop-filter:blur(15px)}#mdp-interior-hub.mdp-interior-hub-over-photo .mdp-interior-hub-inner{min-height:82px;padding:10px 0 11px}}
@media(max-width:1120px){#mdp-interior-hub .mdp-interior-hub-inner{width:96%;grid-template-columns:1fr;gap:9px;padding:10px 0 11px}#mdp-interior-hub .mdp-interior-hub-heading{display:grid;grid-template-columns:auto auto;align-items:baseline;justify-content:start;column-gap:9px}#mdp-interior-hub .mdp-interior-hub-kicker{grid-column:1/-1}#mdp-interior-hub .mdp-interior-hub-title{font-size:19px}#mdp-interior-hub .mdp-interior-hub-subtitle{font-size:10px}#mdp-interior-hub .mdp-interior-hub-links{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}#mdp-interior-hub .mdp-interior-hub-links a{min-height:44px;padding:7px 5px;font-size:11px;gap:5px}}
@media(max-width:600px){#mdp-interior-hub .mdp-interior-hub-inner{width:100%;padding:9px 0 10px;gap:8px}#mdp-interior-hub .mdp-interior-hub-heading{padding:0 12px}#mdp-interior-hub .mdp-interior-hub-title{font-size:18px}#mdp-interior-hub .mdp-interior-hub-links{display:flex;overflow-x:auto;overflow-y:hidden;gap:7px;padding:0 12px 4px;scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch;scrollbar-width:thin}#mdp-interior-hub .mdp-interior-hub-links a{flex:0 0 auto;min-width:120px;min-height:43px;padding:7px 10px;scroll-snap-align:start;font-size:10px}#mdp-interior-hub .mdp-interior-hub-index{font-size:8px}}
`;

  var messageDialog = make('div','mdp-door-messenger');
  messageDialog.setAttribute('aria-hidden','true');
  messageDialog.innerHTML =
    '<div class="mdp-door-messenger-backdrop" data-mdp-messenger-close></div>' +
    '<div class="mdp-door-messenger-box" role="dialog" aria-modal="true" aria-label="Выберите мессенджер">' +
      '<button class="mdp-door-messenger-close" type="button" data-mdp-messenger-close aria-label="Закрыть">×</button>' +
      '<h3>Написать нам</h3><p data-mdp-messenger-product>Выберите удобный мессенджер</p>' +
      '<div class="mdp-door-messenger-links">' +
        '<a href="https://t.me/Van_Aleksandr_Z" target="_blank" rel="noopener noreferrer">Telegram</a>' +
        '<a href="' + MAX_URL + '" target="_blank" rel="noopener noreferrer">MAX</a>' +
        '<a href="https://vk.ru/magazin_dveri_pola" target="_blank" rel="noopener noreferrer">ВКонтакте</a>' +
      '</div>' +
    '</div>';
  document.body.appendChild(messageDialog);
  function openProductMessenger(p){
    var label=messageDialog.querySelector('[data-mdp-messenger-product]');
    if(label) label.textContent=p?'Товар: '+(p.fullName||p.name||'Межкомнатная дверь'):'Выберите удобный мессенджер';
    messageDialog.classList.add('open');
    messageDialog.setAttribute('aria-hidden','false');
    document.body.style.overflow='hidden';
  }
  function closeProductMessenger(){
    messageDialog.classList.remove('open');
    messageDialog.setAttribute('aria-hidden','true');
    if(!modal.classList.contains('mdp-open')) document.body.style.overflow='';
  }
  messageDialog.addEventListener('click',function(event){
    if(event.target.closest('[data-mdp-messenger-close]')) closeProductMessenger();
  });
  document.addEventListener('keydown',function(event){
    if(event.key==='Escape'&&messageDialog.classList.contains('open')) closeProductMessenger();
  });




  function make(tag, cls, text) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text != null) el.textContent = text;
    return el;
  }
  function safeSlug(value) {
    return String(value || '').toLocaleLowerCase('ru').replace(/ё/g,'е').replace(/[^a-zа-я0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,90) || 'door';
  }
  function priceNumber(value) {
    var n = Number(String(value == null ? '' : value).replace(/\s/g,'').replace(',','.'));
    return Number.isFinite(n) && n > 0 ? n : 0;
  }
  function money(value) {
    return priceNumber(value) ? new Intl.NumberFormat('ru-RU').format(priceNumber(value)) + ' ₽' : 'Стоимость уточняется';
  }
  function productImage(p) {
    return p && (p.image || (p.images && p.images[0]) || '') || '';
  }
  function selectedLeafPrice(p, sizeIndex) {
    if (p && Array.isArray(p.priceBySize) && p.priceBySize.length) {
      var row = p.priceBySize[Math.max(0,Math.min(p.priceBySize.length - 1,Number(sizeIndex)||0))];
      return {price:row && priceNumber(row.price) ? priceNumber(row.price) : 0,size:(row && row.size) || ''};
    }
    return {price:priceNumber(p && p.price),size:(p && p.sizes && p.sizes[0]) || ''};
  }
  function notify(message) {
    var toast = document.querySelector('.mdp-door-toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function(){toast.classList.remove('is-visible');},3200);
  }
  function openSharedCart() {
    var trigger = document.querySelector('#mdp-floating-cart-root [data-mdp-cart-open]') ||
                  document.querySelector('[data-mdp-cart-open]');
    if (trigger) {
      trigger.click();
      return true;
    }
    notify('Общая корзина не найдена. Проверь, что её блок установлен в глобальной шапке сайта.');
    return false;
  }
  function addToSharedCart(p, config) {
    config = config || {};
    if (!p) return false;
    if (!window.MDPCart || typeof window.MDPCart.add !== 'function') {
      notify('Общая корзина ещё не загрузилась. Обнови страницу и попробуй снова.');
      return false;
    }
    var mode = config.mode === 'kit' ? 'kit' : 'leaf';
    var sizeIndex = Number(config.sizeIndex) || 0;
    var leaf = selectedLeafPrice(p,sizeIndex);
    var knownPrice = mode === 'kit' ? priceNumber(p.kitPrice) : leaf.price;
    var size = config.size || leaf.size || '';
    var quantity = Math.max(1,Math.min(99,Number(config.quantity)||1));
    var openingPrice = priceNumber(config.openingPrice);
    var extraPrice = priceNumber(config.extraPrice);
    var leafMultiplier = Math.max(1,Math.min(2,Number(config.leafMultiplier)||1));
    var canPriceAllLeaves = !!knownPrice && (leafMultiplier <= 1 || leaf.price > 0);
    var finalBasePrice = canPriceAllLeaves ? knownPrice + leaf.price * (leafMultiplier - 1) : 0;
    var finalUnitPrice = canPriceAllLeaves ? finalBasePrice + openingPrice + extraPrice : 0;
    var openingLabel = config.openingTypeLabel || '';
    var extraDescription = config.extraDescription || '';
    var baseName = p.fullName || p.name || 'Модель';
    var id = 'interior-' + safeSlug(p.id || baseName) + '-' + mode + '-' + safeSlug(size || 'default') +
      (openingLabel ? '-' + safeSlug(openingLabel) : '') + (extraDescription ? '-' + safeSlug(extraDescription) : '');
    var features = Array.isArray(p.features) ? p.features.join('; ') : '';
    var specs = Object.entries(p.specifications || {}).map(function(row){return row[0]+': '+row[1];}).join('; ');
    var item = {
      id:id,
      sku:'MDP-INT-'+safeSlug(p.id || baseName).toUpperCase(),
      title:(mode === 'kit' ? 'Комплект межкомнатной двери — ' : 'Межкомнатная дверь — ') + baseName,
      category:'Межкомнатные двери',
      price:finalUnitPrice || 0,
      pricePending:!canPriceAllLeaves,
      quantity:quantity,
      unit:mode === 'kit' ? 'компл.' : 'шт.',
      image:productImage(p),
      size:size,
      options:{
        'Серия':p.series || 'Не указана',
        'Покрытие':p.covering || 'Не указано',
        'Размер полотна':size || 'Уточнить',
        'Комплектация':mode === 'kit' ? (p.kitDescription || 'Полный комплект') : 'Полотно',
        'Количество полотен':String(leafMultiplier),
        'Тип открывания':openingLabel || 'Не выбран',
        'Дополнительные комплектующие':extraDescription || 'Не выбраны',
        'Характеристики':features || specs || 'Уточнить у менеджера'
      },
      description:[p.description || '',extraDescription].filter(Boolean).join(' | ') || specs || ''
    };
    try {
      window.MDPCart.add(item);
      openSharedCart();
      return true;
    } catch (error) {
      notify('Не удалось добавить дверь в корзину: '+(error && error.message ? error.message : 'ошибка'));
      return false;
    }
  }

  /* Фото-шапка: отдельный desktop и mobile файл */
  var hero = document.createElement('section');
  hero.className = 'mdp-door-hero';
  hero.setAttribute('aria-label','Межкомнатные двери в современном интерьере');
  if (DESKTOP_HERO || MOBILE_HERO) {
    var heroPicture = document.createElement('picture');
    if (MOBILE_HERO) {
      var mobileSource = document.createElement('source');
      mobileSource.media = '(max-width:760px)';
      mobileSource.srcset = MOBILE_HERO;
      heroPicture.appendChild(mobileSource);
    }
    var heroImage = document.createElement('img');
    heroImage.src = DESKTOP_HERO || MOBILE_HERO;
    heroImage.alt = 'Современная межкомнатная дверь в тёплом премиальном интерьере';
    heroImage.loading = 'eager';
    heroImage.decoding = 'async';
    heroImage.setAttribute('fetchpriority','high');
    heroPicture.appendChild(heroImage);
    hero.appendChild(heroPicture);
    hero.classList.add('mdp-has-image');
  }
  var heroCopy = document.createElement('div');
  heroCopy.className = 'mdp-hero-copy';
  heroCopy.innerHTML =
    '<div class="mdp-hero-kicker">Подбор · Комплектация · Установка</div>' +
    '<h1 class="mdp-hero-title">Межкомнатные двери</h1>' +
    '<p class="mdp-hero-text">Подберём модель под ваш интерьер, рассчитаем комплектацию и организуем доставку и установку.</p>';
  hero.appendChild(heroCopy);
  root.insertBefore(hero,root.firstChild);

  /* Панель каталогов — по образцу нижней навигации ALBERO. */
  var brandNavigation = make('nav','mdp-interior-hub');
  brandNavigation.id = 'mdp-interior-hub';
  brandNavigation.setAttribute('aria-label','Каталоги межкомнатных дверей');
  brandNavigation.innerHTML =
    '<div class="mdp-interior-hub-inner">' +
      '<div class="mdp-interior-hub-heading"><span class="mdp-interior-hub-kicker">КАТАЛОГИ И ПРОИЗВОДИТЕЛИ</span><span class="mdp-interior-hub-title">Межкомнатные двери</span><span class="mdp-interior-hub-subtitle">Выберите нужный каталог</span></div>' +
      '<div class="mdp-interior-hub-links">' +
        '<a href="/albero" data-interior-path="/albero"><span class="mdp-interior-hub-index">01</span> ALBERO</a>' +
        '<a href="/vfd#interior-doors-catalog" data-interior-path="/vfd"><span class="mdp-interior-hub-index">02</span> МЕЖКОМНАТНЫЕ</a>' +
        '<a href="/utdoors" data-interior-path="/utdoors"><span class="mdp-interior-hub-index">03</span> UTDOORS</a>' +
      '</div>' +
    '</div>';
  root.insertBefore(brandNavigation,hero.nextSibling);
  function markCurrentInteriorCatalog(){
    var currentPath=String(window.location.pathname||'/').toLowerCase();
    while(currentPath.length>1&&currentPath.charAt(currentPath.length-1)==='/')currentPath=currentPath.slice(0,-1);
    brandNavigation.querySelectorAll('[data-interior-path]').forEach(function(link){
      var active=String(link.getAttribute('data-interior-path')||'').toLowerCase()===currentPath;
      link.classList.toggle('current',active);
      if(active)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');
    });
  }
  function placeInteriorHub(){
    var desktop=window.matchMedia&&window.matchMedia('(min-width:1121px)').matches;
    if(desktop){
      if(brandNavigation.parentNode!==hero)hero.appendChild(brandNavigation);
      brandNavigation.classList.add('mdp-interior-hub-over-photo');
    }else{
      if(brandNavigation.parentNode===hero)hero.insertAdjacentElement('afterend',brandNavigation);
      brandNavigation.classList.remove('mdp-interior-hub-over-photo');
    }
    markCurrentInteriorCatalog();
  }
  placeInteriorHub();
  window.addEventListener('resize',function(){
    window.clearTimeout(brandNavigation.__resizeTimer);
    brandNavigation.__resizeTimer=window.setTimeout(placeInteriorHub,120);
  },{passive:true});


  var catalog = root.querySelector('.mdp-catalog');
  if (catalog) {
    var seriesCounts = {};
    products.forEach(function(p){ if (p.series) seriesCounts[p.series] = (seriesCounts[p.series] || 0) + 1; });
    var collectionNav = make('section','mdp-collections');
    collectionNav.setAttribute('aria-label','Коллекции межкомнатных дверей');
    var collectionButtons = '<button type="button" class="mdp-collection-btn is-active" data-mdp-series-filter="">Все коллекции <span>'+products.length+'</span></button>';
    Object.keys(seriesCounts).forEach(function(name){
      collectionButtons += '<button type="button" class="mdp-collection-btn" data-mdp-series-filter="'+name.replace(/&/g,'&amp;').replace(/"/g,'&quot;')+'">'+name.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')+' <span>'+seriesCounts[name]+'</span></button>';
    });
    collectionNav.innerHTML = '<h3 class="mdp-collections-title">Коллекции межкомнатных дверей</h3><div class="mdp-collections-list">'+collectionButtons+'</div>';
    var filterPanel = catalog.querySelector('.mdp-filters');
    if (filterPanel) catalog.insertBefore(collectionNav,filterPanel);
    function syncCollectionButtons(){
      var seriesSelect = root.querySelector('[data-mdp-series]');
      var currentSeries = seriesSelect ? seriesSelect.value : '';
      collectionNav.querySelectorAll('[data-mdp-series-filter]').forEach(function(item){
        item.classList.toggle('is-active',(item.getAttribute('data-mdp-series-filter')||'')===currentSeries);
      });
    }
    collectionNav.addEventListener('click',function(event){
      var button = event.target.closest('[data-mdp-series-filter]');
      if (!button) return;
      var seriesSelect = root.querySelector('[data-mdp-series]');
      if (!seriesSelect) return;
      seriesSelect.value = button.getAttribute('data-mdp-series-filter') || '';
      seriesSelect.dispatchEvent(new window.Event('change',{bubbles:true}));
      syncCollectionButtons();
    });
    var seriesSelectForSync = root.querySelector('[data-mdp-series]');
    if (seriesSelectForSync) seriesSelectForSync.addEventListener('change',syncCollectionButtons);
    catalog.id = 'mdp-interior-products';
    var title = catalog.querySelector('.mdp-title');
    if (title) title.textContent = 'Каталог межкомнатных дверей';
    var subtitle = catalog.querySelector('.mdp-subtitle');
    if (subtitle) subtitle.textContent = 'Выберите модель, покрытие и цвет. В карточке доступны характеристики, размеры и расчёт комплектации.';
  }

  /* Избранное + добавление в корзину в каждой карточке */
  var bar = root.querySelector('.mdp-bar');
  if (bar) {
    var favFilter = make('button','mdp-fav-filter','♡ Избранное');
    favFilter.type = 'button';
    favFilter.setAttribute('aria-pressed','false');
    bar.appendChild(favFilter);
    favFilter.addEventListener('click',function(){
      favouritesOnly = !favouritesOnly;
      favFilter.classList.toggle('is-active',favouritesOnly);
      favFilter.textContent = favouritesOnly ? '♥ Все избранные' : '♡ Избранное';
      favFilter.setAttribute('aria-pressed',favouritesOnly ? 'true' : 'false');
      enhanceCards();
    });
  }

  var grid = root.querySelector('[data-mdp-grid]');
  function persistFavourites() {
    try { window.localStorage.setItem(FAV_KEY,JSON.stringify(Array.from(favourites))); } catch (e) {}
  }
  function favouriteButton(p) {
    var button = make('button','mdp-fav',favourites.has(String(p.id)) ? '♥' : '♡');
    button.type = 'button';
    button.setAttribute('data-mdp-favourite',String(p.id));
    button.setAttribute('aria-label',favourites.has(String(p.id)) ? 'Убрать из избранного' : 'Добавить в избранное');
    button.classList.toggle('is-active',favourites.has(String(p.id)));
    return button;
  }
  function enhanceCards() {
    if (!grid) return;
    Array.from(grid.querySelectorAll('.mdp-card')).forEach(function(card){
      var openButton = card.querySelector('[data-mdp-open]');
      if (!openButton) return;
      var id = openButton.getAttribute('data-mdp-open');
      var p = products.find(function(x){return String(x.id)===String(id);});
      if (!p) return;
      card.setAttribute('data-mdp-product-id',String(p.id));
      var photo = card.querySelector('.mdp-photo');
      if (photo && !photo.querySelector('.mdp-fav')) photo.appendChild(favouriteButton(p));
      card.hidden = favouritesOnly && !favourites.has(String(p.id));
      if (photo) {
        var fav = photo.querySelector('.mdp-fav');
        if (fav) {
          var isOn = favourites.has(String(p.id));
          fav.textContent = isOn ? '♥' : '♡';
          fav.classList.toggle('is-active',isOn);
          fav.setAttribute('aria-label',isOn ? 'Убрать из избранного' : 'Добавить в избранное');
        }
      }
    });
  }
  if (grid) {
    enhanceCards();
    var gridObserver = new MutationObserver(function(){enhanceCards();});
    gridObserver.observe(grid,{childList:true});
  }

  function buildCalculator() {
    var overlay = make('div','mdp-calc-modal');
    overlay.setAttribute('aria-hidden','true');
    overlay.innerHTML =
      '<div class="mdp-calc-dialog" role="dialog" aria-modal="true" aria-label="Калькулятор межкомнатной двери">' +
        '<div class="mdp-calc-head"><div><div class="mdp-calc-kicker">Предварительный расчёт</div><h2 class="mdp-calc-title">Калькулятор двери</h2></div><button type="button" class="mdp-calc-close" data-mdp-calc-close aria-label="Закрыть">×</button></div>' +
        '<div class="mdp-calc-fields">' +
          '<div class="mdp-calc-field full"><label for="mdp-calc-product">Модель двери</label><select id="mdp-calc-product" data-mdp-calc-product></select></div>' +
          '<div class="mdp-calc-field"><label for="mdp-calc-mode">Комплектация</label><select id="mdp-calc-mode" data-mdp-calc-mode><option value="leaf">Только полотно</option><option value="kit">Полный комплект</option></select></div>' +
          '<div class="mdp-calc-field"><label for="mdp-calc-size">Размер полотна</label><select id="mdp-calc-size" data-mdp-calc-size></select></div>' +
          '<div class="mdp-calc-field"><label for="mdp-calc-door-type">Тип открывания / система</label><select id="mdp-calc-door-type" data-mdp-calc-door-type><option value="">Не добавлять</option></select></div>' +
          '<div class="mdp-calc-field"><label for="mdp-calc-quantity">Количество комплектов</label><input id="mdp-calc-quantity" data-mdp-calc-quantity type="number" min="1" max="99" step="1" value="1"></div>' +
          '<div class="mdp-calc-field full"><label>Дополнительные комплектующие</label><div data-mdp-calc-accessories class="mdp-calc-accessories"></div></div>' +
        '</div>' +
        '<div class="mdp-calc-result"><div><small>Цена за единицу</small><span data-mdp-calc-unit>—</span></div><div><small>Предварительная сумма</small><div class="mdp-calc-total" data-mdp-calc-total>—</div></div></div>' +
        '<p class="mdp-calc-note" data-mdp-calc-note>Расчёт предварительный. Замер, доставка, монтаж, доборы и дополнительная фурнитура в сумму не включены и рассчитываются отдельно.</p>' +
        '<div class="mdp-calc-actions"><button type="button" data-mdp-calc-add>Добавить расчёт в корзину</button><button type="button" class="secondary" data-mdp-calc-write>Уточнить у менеджера</button></div>' +
        '<div class="mdp-calc-feedback" data-mdp-calc-feedback aria-live="polite"></div>' +
      '</div>';
    root.appendChild(overlay);
    return overlay;
  }
  var calcModal = buildCalculator();
  var calcProductSelect = calcModal.querySelector('[data-mdp-calc-product]');
  var calcMode = calcModal.querySelector('[data-mdp-calc-mode]');
  var calcSize = calcModal.querySelector('[data-mdp-calc-size]');
  var calcDoorType = calcModal.querySelector('[data-mdp-calc-door-type]');
  var calcAccessories = calcModal.querySelector('[data-mdp-calc-accessories]');
  var calcQty = calcModal.querySelector('[data-mdp-calc-quantity]');
  var calcUnit = calcModal.querySelector('[data-mdp-calc-unit]');
  var calcTotal = calcModal.querySelector('[data-mdp-calc-total]');
  var calcNote = calcModal.querySelector('[data-mdp-calc-note]');
  var calcFeedback = calcModal.querySelector('[data-mdp-calc-feedback]');

  products.forEach(function(p){
    var option = document.createElement('option');
    option.value = String(p.id);
    option.textContent = (p.series ? p.series+' · ' : '') + (p.fullName || p.name || 'Модель');
    calcProductSelect.appendChild(option);
  });

  function calcCurrentProduct() {
    return products.find(function(p){return String(p.id)===String(calcProductSelect.value);}) || products[0];
  }
  function updateCalcSizes(p) {
    calcSize.innerHTML = '';
    var sizes = Array.isArray(p.priceBySize) && p.priceBySize.length ? p.priceBySize.map(function(x){return x.size;}) : (p.sizes || []);
    if (!sizes.length) sizes = ['Размер уточняется'];
    sizes.forEach(function(size,index){
      var op = document.createElement('option');
      op.value = String(index);
      op.textContent = size;
      calcSize.appendChild(op);
    });
    calcDoorType.innerHTML = '<option value="">Не добавлять</option>';
    (p.doorTypes || []).forEach(function(type,typeIndex){
      (type.options || []).forEach(function(option,optionIndex){
        var op = document.createElement('option');
        op.value = typeIndex + ':' + optionIndex;
        op.textContent = type.name + ' · ' + option.doorQuantity + ' шт. — ' + (priceNumber(option.setPrice) ? money(option.setPrice) : 'цена уточняется');
        op.disabled = !priceNumber(option.setPrice);
        calcDoorType.appendChild(op);
      });
    });
    calcAccessories.innerHTML = '';
    (p.accessories || []).forEach(function(accessory,index){
      var row = make('div','mdp-calc-extra');
      var label = document.createElement('label');
      var check = document.createElement('input');
      check.type = 'checkbox';
      check.disabled = !priceNumber(accessory.price);
      check.setAttribute('data-mdp-calc-extra',String(index));
      var copy = make('span','',accessory.name + ' · ' + (priceNumber(accessory.price) ? money(accessory.price) : 'цена уточняется'));
      var includeNote = make('span','mdp-calc-extra-note','');
      copy.appendChild(includeNote);
      label.append(check,copy);
      var qty = document.createElement('input');
      qty.type = 'number';
      qty.min = '1';
      qty.max = '99';
      qty.step = '1';
      qty.value = '1';
      qty.disabled = true;
      qty.className = 'mdp-calc-extra-qty';
      qty.setAttribute('data-mdp-calc-extra-qty',String(index));
      row.append(label,qty);
      calcAccessories.appendChild(row);
    });
    if (!(p.accessories || []).length) calcAccessories.textContent = 'Для этой модели дополнительные комплектующие в каталоге не указаны.';
    calcMode.querySelector('option[value="kit"]').disabled = !priceNumber(p.kitPrice);
    if (calcMode.value === 'kit' && !priceNumber(p.kitPrice)) calcMode.value = 'leaf';
  }
  function accessoryIncludedInKit(p,accessory) {
    var kitText = String(p.kitDescription || '').toLocaleLowerCase('ru');
    var itemName = String(accessory && accessory.name || '').toLocaleLowerCase('ru');
    return (itemName.indexOf('короб')>=0 && kitText.indexOf('короб')>=0) ||
           (itemName.indexOf('наличник')>=0 && kitText.indexOf('наличник')>=0) ||
           (itemName.indexOf('добор')>=0 && kitText.indexOf('добор')>=0);
  }
  function selectedCalcOpening(p) {
    if (!calcDoorType.value) return {price:0,label:''};
    var parts = calcDoorType.value.split(':');
    var type = (p.doorTypes || [])[Number(parts[0])];
    var option = type && (type.options || [])[Number(parts[1])];
    return option ? {price:priceNumber(option.setPrice),label:type.name+' · '+option.doorQuantity+' шт.',leaves:Math.max(1,Number(option.doorQuantity)||1)} : {price:0,label:'',leaves:1};
  }
  function selectedCalcAccessories(p) {
    var total = 0, lines = [];
    calcAccessories.querySelectorAll('[data-mdp-calc-extra]:checked').forEach(function(check){
      var index = Number(check.getAttribute('data-mdp-calc-extra'));
      var accessory = (p.accessories || [])[index];
      if (!accessory || (calcMode.value==='kit' && accessoryIncludedInKit(p,accessory))) return;
      var qtyInput = calcAccessories.querySelector('[data-mdp-calc-extra-qty="'+index+'"]');
      var qty = Math.max(1,Math.min(99,Number(qtyInput && qtyInput.value)||1));
      if (qtyInput) qtyInput.value = String(qty);
      var lineTotal = priceNumber(accessory.price)*qty;
      total += lineTotal;
      lines.push(accessory.name+' × '+qty+' = '+money(lineTotal));
    });
    return {price:total,description:lines.join('; ')};
  }
  function updateCalc() {
    var p = calcCurrentProduct();
    calcProduct = p;
    if (!p) return;
    var mode = calcMode.value;
    var row = selectedLeafPrice(p,calcSize.value);
    var basePrice = mode === 'kit' ? priceNumber(p.kitPrice) : row.price;
    var opening = selectedCalcOpening(p);
    var extras = selectedCalcAccessories(p);
    var leafMultiplier = opening.leaves || 1;
    var canPriceAllLeaves = !!basePrice && (leafMultiplier <= 1 || row.price > 0);
    var baseAmount = canPriceAllLeaves ? basePrice + row.price * (leafMultiplier - 1) : 0;
    var unitPrice = canPriceAllLeaves ? baseAmount + opening.price + extras.price : 0;
    var quantity = Math.max(1,Math.min(99,Number(calcQty.value)||1));
    calcQty.value = String(quantity);
    calcAccessories.querySelectorAll('[data-mdp-calc-extra]').forEach(function(check){
      var index = Number(check.getAttribute('data-mdp-calc-extra'));
      var accessory = (p.accessories || [])[index];
      var included = mode === 'kit' && accessory && accessoryIncludedInKit(p,accessory);
      var missingPrice = !accessory || !priceNumber(accessory.price);
      var qtyInput = calcAccessories.querySelector('[data-mdp-calc-extra-qty="'+index+'"]');
      check.disabled = !!included || missingPrice;
      if (included || missingPrice) check.checked = false;
      if (qtyInput) qtyInput.disabled = !check.checked || !!included || missingPrice;
      var rowNode = check.closest('.mdp-calc-extra');
      if (rowNode) {
        rowNode.classList.toggle('is-included',!!included);
        var noteNode = rowNode.querySelector('.mdp-calc-extra-note');
        if (noteNode) noteNode.textContent = included ? 'Уже включено в комплект' : '';
      }
    });
    calcUnit.textContent = unitPrice ? money(unitPrice) : 'Стоимость уточняется';
    calcTotal.textContent = unitPrice ? money(unitPrice*quantity) : 'После уточнения';
    var breakdown = [];
    if (baseAmount) breakdown.push((mode==='kit'?'Комплект':'Полотно')+(leafMultiplier>1?' + дополнительное полотно × '+(leafMultiplier-1):'')+': '+money(baseAmount));
    if (opening.price) breakdown.push(opening.label+': '+money(opening.price));
    if (extras.price) breakdown.push('Доп. позиции: '+money(extras.price));
    if (mode === 'kit' && p.kitDescription) {
      calcNote.textContent = p.kitDescription + '. Позиции, уже включённые в состав комплекта, не добавляются повторно. ' + (breakdown.length ? breakdown.join(' + ') + '. ' : '') + 'Замер, доставка и установка рассчитываются отдельно.';
    } else {
      calcNote.textContent = (breakdown.length ? breakdown.join(' + ') + '. ' : '') + 'Замер, доставка и установка рассчитываются отдельно. Дополнительные комплектующие добавляются только по вашему выбору.';
    }
    calcFeedback.textContent = canPriceAllLeaves ? '' : (basePrice ? 'Не указана цена дополнительного полотна для выбранной двухстворчатой конфигурации.' : 'Для этой модели базовая цена не указана. Можно отправить запрос менеджеру.');
  }
  function openCalculator(productId) {
    var p = products.find(function(x){return String(x.id)===String(productId);}) || activeProduct || products[0];
    if (!p) return;
    var openers = root.querySelectorAll('[data-mdp-open]');
    for (var i = 0; i < openers.length; i++) {
      if (String(openers[i].getAttribute('data-mdp-open')) === String(p.id)) {
        openers[i].click();
        return;
      }
    }
    if (openers.length) openers[0].click();
  }
  function closeCalculator() {
    calcModal.classList.remove('is-open');
    calcModal.setAttribute('aria-hidden','true');
    if (!root.querySelector('.mdp-modal.mdp-open')) document.body.style.overflow = '';
  }
  calcProductSelect.addEventListener('change',function(){updateCalcSizes(calcCurrentProduct());updateCalc();});
  calcMode.addEventListener('change',updateCalc);
  calcSize.addEventListener('change',updateCalc);
  calcDoorType.addEventListener('change',updateCalc);
  calcAccessories.addEventListener('change',updateCalc);
  calcAccessories.addEventListener('input',updateCalc);
  calcQty.addEventListener('input',updateCalc);
  calcModal.addEventListener('click',function(e){
    if (e.target === calcModal || e.target.closest('[data-mdp-calc-close]')) closeCalculator();
    if (e.target.closest('[data-mdp-calc-write]')) {
      window.open(MAX_URL,'_blank','noopener');
    }
    if (e.target.closest('[data-mdp-calc-add]')) {
      var p = calcCurrentProduct();
      var opening = selectedCalcOpening(p);
      var extras = selectedCalcAccessories(p);
      var ok = addToSharedCart(p,{
        mode:calcMode.value,
        sizeIndex:calcSize.value,
        size:(Array.isArray(p.priceBySize) && p.priceBySize[Number(calcSize.value)]) ? p.priceBySize[Number(calcSize.value)].size : calcSize.options[calcSize.selectedIndex].textContent,
        quantity:calcQty.value,
        openingPrice:opening.price,
        openingTypeLabel:opening.label,
        leafMultiplier:opening.leaves,
        extraPrice:extras.price,
        extraDescription:extras.description
      });
      if (ok) {
        calcFeedback.textContent = 'Позиция добавлена в общую корзину.';
        closeCalculator();
      } else {
        calcFeedback.textContent = 'Не удалось добавить позицию. Проверьте подключение общей корзины.';
      }
    }
  });

  /* Кнопки в карточке товара — расчёт, добавление и быстрый контакт */
  function enhanceDetail(p) {
    if (!p) return;
    var detailRoot = root.querySelector('[data-mdp-detail]');
    var info = detailRoot && detailRoot.querySelector('.mdp-detail-info');
    var panel = info && info.querySelector('[data-mdp-inline-calc]');
    if (!panel) return;
    activeProduct = p;
    if (panel.getAttribute('data-mdp-ready') === '1') return;
    panel.setAttribute('data-mdp-ready','1');

    var accessories = Array.isArray(p.accessories) ? p.accessories : [];
    function accessoryKind(item) {
      var name = String(item && item.name || '').toLocaleLowerCase('ru');
      if (/короб/.test(name)) return 'box';
      if (/наличник/.test(name)) return 'casing';
      if (/добор/.test(name)) return 'dobor';
      return 'other';
    }
    function dimensions(item) {
      var name = String(item && item.name || '');
      var match = name.match(/(\d{3,4})\s*[xх×*]\s*(\d{2,3})\s*[xх×*]\s*(\d{1,3})/i);
      return match ? {length:Number(match[1]),width:Number(match[2]),thickness:Number(match[3])} : null;
    }
    function dimensionWidth(item) {
      var d = dimensions(item);
      return d ? d.width : 0;
    }
    function sortedByWidth(items) {
      return items.slice().sort(function(a,b){return dimensionWidth(a)-dimensionWidth(b);});
    }
    var boxItems = sortedByWidth(accessories.filter(function(a){return accessoryKind(a)==='box';}));
    var casingItems = sortedByWidth(accessories.filter(function(a){return accessoryKind(a)==='casing';}));
    var doborItems = sortedByWidth(accessories.filter(function(a){return accessoryKind(a)==='dobor';}));
    var extraItems = accessories.map(function(item,index){return {item:item,index:index};}).filter(function(row){return accessoryKind(row.item)==='other';});

    var kitText = String(p.kitDescription || '').toLocaleLowerCase('ru');
    var kitPrice = priceNumber(p.kitPrice);
    var sizeRows = Array.isArray(p.priceBySize) && p.priceBySize.length ? p.priceBySize :
      (Array.isArray(p.sizes) ? p.sizes.map(function(size){return {size:size,price:p.price};}) : [{size:'Стандартный размер',price:p.price}]);
    var kitReferenceLeaf = priceNumber(p.price);
    if (!kitReferenceLeaf) {
      for (var refIndex=0;refIndex<sizeRows.length;refIndex++) {
        if (priceNumber(sizeRows[refIndex].price)) {kitReferenceLeaf=priceNumber(sizeRows[refIndex].price);break;}
      }
    }
    var kitIncludesBox = /короб/.test(kitText);
    var kitIncludesCasing = /наличник/.test(kitText);
    /* kitPrice is trustworthy only when it is above the referenced leaf price and the source describes both box and casing. */
    var hasKit = !!(kitPrice && kitReferenceLeaf && kitPrice>kitReferenceLeaf && kitIncludesBox && kitIncludesCasing);
    var standardSwingPrice = 0;
    (p.doorTypes || []).forEach(function(type) {
      if (!/распаш/i.test(String(type.name||''))) return;
      var standard = (type.options || []).find(function(option){return Number(option.doorQuantity)===1;});
      if (standard) standardSwingPrice=priceNumber(standard.setPrice);
    });

    function firstPricedIndex(items) {
      for (var i=0;i<items.length;i++) if (priceNumber(items[i].price)>0) return i;
      return items.length ? 0 : -1;
    }
    function defaultOpeningValue() {
      var types=p.doorTypes || [];
      for (var ti=0;ti<types.length;ti++) {
        if (!/распаш/i.test(String(types[ti].name||''))) continue;
        var options=types[ti].options || [];
        for (var oi=0;oi<options.length;oi++) {
          if (Number(options[oi].doorQuantity)===1) return ti+':'+oi;
        }
      }
      return '';
    }
    function defaultDoor() {
      return {sizeIndex:defaultPriceSizeIndex(p),wall:100,sides:2,noDobor:false,opening:defaultOpeningValue()};
    }
    var calcState = {
      mode:hasKit ? 'kit' : 'leaf',
      boxIndex:firstPricedIndex(boxItems),
      casingIndex:firstPricedIndex(casingItems),
      doors:[defaultDoor()]
    };
    var calcFeedback;
    var totalNode;
    var linesNode;
    var warningNode;
    var addCartButton;
    var modeSelect;
    var boxSelect;
    var casingSelect;
    var doorsHost;
    var accessoriesHost;
    var noteNode;

    function moneySafe(value) {
      return priceNumber(value) ? new Intl.NumberFormat('ru-RU').format(Math.round(Number(value)))+' ₽' : 'Стоимость уточняется';
    }
    function sizeLabel(value) {
      var text = String(value || '');
      var m = text.match(/(\d{3,4})\s*[*xх×]\s*(\d{3,4})/i);
      if (!m) return text || 'Размер уточняется';
      return Math.round(Number(m[1])/10)+' × '+Math.round(Number(m[2])/10)+' см';
    }
    function selectedSize(index) {
      return sizeRows[Math.max(0,Math.min(sizeRows.length-1,Number(index)||0))] || {size:'',price:0};
    }
    function selectedBox() {
      return boxItems[calcState.boxIndex] || boxItems[0] || null;
    }
    function selectedCasing() {
      return casingItems[calcState.casingIndex] || casingItems[0] || null;
    }
    function boxDepth() {
      var d = dimensions(selectedBox());
      return d ? d.width : 0;
    }
    function findDobor(required) {
      return doborItems.filter(function(item){return dimensionWidth(item)>=required;})
        .sort(function(a,b){return dimensionWidth(a)-dimensionWidth(b);})[0] || null;
    }
    function barCount(assemblies) {
      return assemblies>0 ? (2*assemblies+Math.ceil(assemblies/2)) : 0;
    }
    function selectedOpening(door) {
      if (!door.opening) return {price:0,label:'',leaves:1,complete:true};
      var parts = String(door.opening).split(':');
      var type = (p.doorTypes || [])[Number(parts[0])];
      var option = type && (type.options || [])[Number(parts[1])];
      if (!option) return {price:0,label:'',leaves:1,complete:false};
      var priceValue = priceNumber(option.setPrice);
      var leaves=Math.max(1,Math.min(2,Number(option.doorQuantity)||1));
      var isSwing=/распаш/i.test(String(type.name||''));
      var isSliding=/раздв/i.test(String(type.name||''));
      return {
        price:priceValue,
        label:type.name+' · '+(option.doorQuantity || '1')+' шт.',
        leaves:leaves,
        isSwing:isSwing,
        isSliding:isSliding,
        complete:isSwing ? (calcState.mode==='leaf' || (hasKit && leaves===1) || priceValue>0) : priceValue>0
      };
    }
    function slidingSystemSelected() {
      return calcState.doors.some(function(door){return selectedOpening(door).isSliding;});
    }
    function includedInSlidingSystem(item) {
      var name=String(item && item.name || '').toLocaleLowerCase('ru');
      return name.indexOf('track')>=0 || name.indexOf('направляющ')>=0 ||
        /set ?4|ролик/.test(name) ||
        (name.indexOf('ручк')>=0 && name.indexOf('раздвиж')>=0);
    }
    function refreshAccessoriesState() {
      if (!accessoriesHost) return;
      var sliding=slidingSystemSelected();
      accessoriesHost.querySelectorAll('[data-mdp-calc-extra]').forEach(function(check){
        var index=Number(check.getAttribute('data-mdp-calc-extra'));
        var item=accessories[index];
        var included=!!(sliding && includedInSlidingSystem(item));
        if (included) check.checked=false;
        check.disabled=!item || !priceNumber(item.price) || included;
        var qty=accessoriesHost.querySelector('[data-mdp-calc-extra-qty="'+index+'"]');
        if (qty) qty.disabled=!check.checked || included;
        var row=check.closest('.alc-extra');
        if (row) row.classList.toggle('is-included',included);
        var note=row && row.querySelector('small');
        if (note) note.textContent=included ? 'Входит в выбранную раздвижную систему' : moneySafe(item && item.price);
      });
    }
    function currentExtras() {
      var total = 0, rows = [];
      if (!accessoriesHost) return {price:0,description:'',rows:[]};
      var sliding=slidingSystemSelected();
      accessoriesHost.querySelectorAll('[data-mdp-calc-extra]:checked').forEach(function(check){
        var index = Number(check.getAttribute('data-mdp-calc-extra'));
        var item = accessories[index];
        if (!item || !priceNumber(item.price) || (sliding && includedInSlidingSystem(item))) return;
        var qtyInput = accessoriesHost.querySelector('[data-mdp-calc-extra-qty="'+index+'"]');
        var qty = Math.max(1,Math.min(99,Number(qtyInput && qtyInput.value)||1));
        if (qtyInput) qtyInput.value = String(qty);
        var sum = priceNumber(item.price)*qty;
        total += sum;
        rows.push({name:item.name,qty:qty,price:priceNumber(item.price),sum:sum});
      });
      return {price:total,description:rows.map(function(x){return x.name+' × '+x.qty+' — '+moneySafe(x.sum);}).join('; '),rows:rows};
    }
    function addIssue(issues,message) {
      if (issues.indexOf(message)<0) issues.push(message);
    }

    panel.innerHTML =
      '<div class="alc-head">' +
        '<div class="alc-kicker">МЕЖКОМНАТНЫЕ ДВЕРИ · РАСЧЁТ КОМПЛЕКТА</div>' +
        '<h3 class="alc-title">Рассчитать двери и комплектующие</h3>' +
        '<div class="alc-sub">Добавьте каждый проём отдельно. Укажите размер полотна, толщину стены и количество сторон наличника. Добор подбирается по толщине стены и выбранной коробке. Стоимость и состав заказа обновляются автоматически.</div>' +
      '</div>' +
      '<div class="alc-section-title">1. Размеры дверей</div>' +
      '<div class="alc-doors" data-mdp-calc-doors></div>' +
      '<button type="button" class="alc-add" data-mdp-add-door>＋ Добавить ещё дверь</button>' +
      '<div class="alc-section-title">2. Комплектующие</div>' +
      '<div class="alc-selects">' +
        '<div class="alc-field"><label for="mdp-alc-mode">Комплектация</label><select id="mdp-alc-mode" data-mdp-calc-mode>' +
          (hasKit ? '<option value="kit" selected>Полный комплект</option><option value="leaf">Только полотно</option>' : '<option value="leaf" selected>Только полотно</option>') +
        '</select><div class="alc-help">' + (hasKit ? 'Полный комплект включает полотно, коробку и наличники по исходному составу комплектации. Для размера выбранного проёма базовая цена корректируется по цене полотна.' : 'Цена полного комплекта в исходных данных не подтверждена. Коробка, наличники и доборы будут посчитаны отдельно по выбранным позициям.') + '</div></div>' +
        '<div class="alc-field"><label for="mdp-alc-box">Дверная коробка</label><select id="mdp-alc-box" data-mdp-box-select>' +
          (boxItems.length ? boxItems.map(function(item,index){return '<option value="'+index+'">'+esc(item.name)+' · '+moneySafe(item.price)+'</option>';}).join('') : '<option value="">Нет данных по коробке</option>') +
        '</select><div class="alc-help" data-mdp-box-help></div></div>' +
        '<div class="alc-field"><label for="mdp-alc-casing">Ширина наличника / вариант</label><select id="mdp-alc-casing" data-mdp-casing-select>' +
          (casingItems.length ? casingItems.map(function(item,index){return '<option value="'+index+'">'+esc(item.name)+' · '+moneySafe(item.price)+'</option>';}).join('') : '<option value="">Нет данных по наличнику</option>') +
        '</select><div class="alc-help" data-mdp-casing-help></div></div>' +
      '</div>' +
      '<div class="alc-warning" data-mdp-calc-warning hidden></div>' +
      '<div class="alc-section-title">3. Дополнительные комплектующие</div>' +
      '<div class="alc-accessories" data-mdp-calc-accessories>' +
        (extraItems.length ? extraItems.map(function(row){
          var known = priceNumber(row.item.price)>0;
          return '<div class="alc-extra"><label><input type="checkbox" data-mdp-calc-extra="'+row.index+'" '+(!known?'disabled':'')+'><span><b>'+esc(row.item.name)+'</b><small>'+moneySafe(row.item.price)+'</small></span></label>' +
            '<input type="number" min="1" max="99" step="1" value="1" data-mdp-calc-extra-qty="'+row.index+'" disabled aria-label="Количество: '+esc(row.item.name)+'"></div>';
        }).join('') : '<div class="alc-help">Для этой модели дополнительные позиции не указаны.</div>') +
      '</div>' +
      '<div class="alc-results"><div class="alc-result-head">4. Итог комплектации</div><div data-mdp-calc-lines></div>' +
        '<div class="alc-total"><span>Итого за заказ</span><strong data-mdp-calc-total>—</strong></div>' +
        '<div class="alc-total-note" data-mdp-calc-note></div></div>' +
      '<details class="alc-manager"><summary>Комментарий к заказу</summary><div class="alc-manager-grid">' +
        '<p class="alc-manager-note">Добавьте пожелания по открыванию, цвету, замеру или монтажу.</p>' +
        '<div class="alc-field"><label for="mdp-alc-comment">Комментарий</label><textarea id="mdp-alc-comment" data-mdp-calc-comment placeholder="Например: открывание на себя, петли слева, особые условия"></textarea></div>' +
      '</div></details>' +
      '<div class="alc-actions">' +
        '<button type="button" class="alc-btn alc-btn-primary" data-mdp-calc-action="cart">Добавить комплект в общую корзину</button>' +
        '<button type="button" class="alc-btn" data-mdp-calc-action="copy">Скопировать расчёт</button>' +
        '<button type="button" class="alc-btn" data-mdp-calc-action="send">Отправить расчёт менеджеру</button>' +
      '</div>' +
      '<div class="alc-cart-note">В корзину добавится один комплект с размерами всех проёмов, составом погонажа и выбранными дополнительными позициями.</div>' +
      '<div class="alc-feedback" data-mdp-calc-feedback aria-live="polite"></div>';

    doorsHost = panel.querySelector('[data-mdp-calc-doors]');
    accessoriesHost = panel.querySelector('[data-mdp-calc-accessories]');
    calcFeedback = panel.querySelector('[data-mdp-calc-feedback]');
    totalNode = panel.querySelector('[data-mdp-calc-total]');
    linesNode = panel.querySelector('[data-mdp-calc-lines]');
    warningNode = panel.querySelector('[data-mdp-calc-warning]');
    noteNode = panel.querySelector('[data-mdp-calc-note]');
    addCartButton = panel.querySelector('[data-mdp-calc-action="cart"]');
    modeSelect = panel.querySelector('[data-mdp-calc-mode]');
    boxSelect = panel.querySelector('[data-mdp-box-select]');
    casingSelect = panel.querySelector('[data-mdp-casing-select]');

    var productActions = document.createElement('section');
    productActions.className = 'mdp-product-actions';
    productActions.setAttribute('aria-label','Связь и корзина по выбранной модели');
    productActions.innerHTML =
      '<div class="mdp-product-actions-heading"><span>ОФОРМЛЕНИЕ И СВЯЗЬ</span><strong>Нужна помощь с подбором?</strong></div>' +
      '<div class="mdp-product-actions-buttons">' +
        '<a href="tel:'+PHONE+'" data-mdp-product-call>Позвонить</a>' +
        '<button type="button" data-mdp-product-write>Написать</button>' +
        '<button type="button" data-mdp-product-open-cart>Открыть корзину</button>' +
      '</div>' +
      '<div class="mdp-product-actions-feedback" data-mdp-product-feedback aria-live="polite"></div>';
    panel.insertAdjacentElement('afterend',productActions);
    var productFeedback = productActions.querySelector('[data-mdp-product-feedback]');

    function renderSelectors() {
      if (modeSelect) modeSelect.value = calcState.mode;
      if (boxSelect) {
        if (calcState.boxIndex>=0) boxSelect.value=String(calcState.boxIndex);
        boxSelect.disabled = calcState.mode==='kit' && kitIncludesBox;
      }
      if (casingSelect) {
        if (calcState.casingIndex>=0) casingSelect.value=String(calcState.casingIndex);
        casingSelect.disabled = calcState.mode==='kit' && kitIncludesCasing;
      }
      var boxHelp = panel.querySelector('[data-mdp-box-help]');
      var casingHelp = panel.querySelector('[data-mdp-casing-help]');
      if (boxHelp) boxHelp.textContent = calcState.mode==='kit' && kitIncludesBox ? 'Коробка уже входит в выбранный полный комплект.' : 'Количество коробок рассчитывается по каждому дверному проёму.';
      if (casingHelp) casingHelp.textContent = calcState.mode==='kit' && kitIncludesCasing ? 'Наличник с двух сторон уже включён в полный комплект.' : 'Количество палок зависит от выбранного числа сторон.';
    }
    function renderDoors() {
      if (!doorsHost) return;
      var openingOptions = '<option value="">Без дополнительной системы</option>';
      (p.doorTypes || []).forEach(function(type,typeIndex){
        (type.options || []).forEach(function(option,optionIndex){
          var known=priceNumber(option.setPrice)>0;
          var isSwing=/распаш/i.test(String(type.name||''));
          var leaves=Math.max(1,Number(option.doorQuantity)||1);
          var disabled=!known && !(isSwing && calcState.mode==='leaf');
          var description;
          if (isSwing && calcState.mode==='kit' && hasKit) {
            var delta=known ? Math.max(0,priceNumber(option.setPrice)-standardSwingPrice) : 0;
            description=(leaves===1 || delta<=2) ? 'входит в комплект' : 'доплата '+moneySafe(delta);
          } else if (isSwing) {
            description='коробка и наличники рассчитываются ниже';
          } else {
            description=moneySafe(option.setPrice);
          }
          openingOptions += '<option value="'+typeIndex+':'+optionIndex+'" '+(!disabled?'':'disabled')+'>'+esc(type.name+' · '+(option.doorQuantity||'1')+' шт. — '+description)+'</option>';
        });
      });
      doorsHost.innerHTML = calcState.doors.map(function(door,index){
        var idx = Math.max(0,Math.min(sizeRows.length-1,Number(door.sizeIndex)||0));
        door.sizeIndex = idx;
        var sizeOptions = sizeRows.map(function(row,sizeIndex){
          var known=priceNumber(row.price)>0;
          return '<option value="'+sizeIndex+'" '+(sizeIndex===idx?'selected':'')+' '+(!known?'disabled':'')+'>'+esc(sizeLabel(row.size))+' — '+moneySafe(row.price)+'</option>';
        }).join('');
        var sideField = calcState.mode==='kit' && kitIncludesCasing ?
          '<div class="alc-field"><label>Наличник на этой двери</label><div class="alc-fixed-value">С двух сторон — входит в комплект</div></div>' :
          '<div class="alc-field"><label>Наличник на этой двери</label><select data-mdp-door-field="sides" data-mdp-door-index="'+index+'"><option value="2" '+(Number(door.sides)===2?'selected':'')+'>С двух сторон</option><option value="1" '+(Number(door.sides)===1?'selected':'')+'>С одной стороны</option><option value="0" '+(Number(door.sides)===0?'selected':'')+'>Без наличника</option></select></div>';
        return '<div class="alc-door" data-mdp-door-index="'+index+'">' +
          '<div class="alc-door-head"><span class="alc-door-title">Дверной проём '+(index+1)+'</span>' +
            '<button type="button" class="alc-remove" data-mdp-remove-door="'+index+'" '+(calcState.doors.length===1?'disabled':'')+'>Удалить</button></div>' +
          '<div class="alc-fields">' +
            '<div class="alc-field"><label>Размер полотна</label><select data-mdp-door-field="sizeIndex" data-mdp-door-index="'+index+'">'+sizeOptions+'</select></div>' +
            '<div class="alc-field"><label>Толщина стены, мм</label><input type="number" min="50" max="600" step="1" inputmode="numeric" value="'+esc(door.wall)+'" data-mdp-door-field="wall" data-mdp-door-index="'+index+'"></div>' +
            sideField +
            '<div class="alc-field"><label>Тип открывания / система</label><select data-mdp-door-field="opening" data-mdp-door-index="'+index+'">'+openingOptions.replace('value="'+(door.opening||'')+'"','value="'+(door.opening||'')+'" selected')+'</select></div>' +
          '</div>' +
          (doborItems.length ? '<div class="alc-custom-toggle"><input type="checkbox" id="mdp-no-dobor-'+index+'" data-mdp-door-no-dobor="'+index+'" '+(door.noDobor?'checked':'')+'><label for="mdp-no-dobor-'+index+'">Без добора<small>Не добавлять добор в комплектацию и итоговую стоимость этого проёма.</small></label></div>' : '') +
          '<div class="alc-door-status" data-mdp-door-status="'+index+'"></div>' +
        '</div>';
      }).join('');
    }
    function compute() {
      var result = {doorCount:calcState.doors.length,leafCount:0,doorSum:0,openingSum:0,boxQty:0,boxUnit:null,boxSum:0,casingQty:0,casingUnit:null,casingSum:0,doborGroups:[],doborSum:0,extras:currentExtras(),issues:[],total:0,complete:true,doorLines:[]};
      calcState.doors.forEach(function(door,index){
        var leaf = selectedLeafPrice(p,door.sizeIndex);
        var opening = selectedOpening(door);
        var basePrice = calcState.mode==='kit' ? Math.max(0,kitPrice+(leaf.price-kitReferenceLeaf)) : leaf.price;
        var openingCharge = opening.price;
        if (opening.isSwing) {
          if (calcState.mode==='kit' && hasKit) {
            openingCharge=standardSwingPrice>0 ? Math.max(0,opening.price-standardSwingPrice) : 0;
            if (Math.abs(opening.price-standardSwingPrice)<=2) openingCharge=0;
          } else {
            /* In leaf-only mode swing frame and casing are priced item by item below. */
            openingCharge=0;
          }
        }
        if (!basePrice) {
          addIssue(result.issues,'Для проёма '+(index+1)+' нет подтверждённой цены '+(calcState.mode==='kit'?'полного комплекта':'полотна')+'.');
          result.complete=false;
        }
        if (!opening.complete) {
          addIssue(result.issues,'Для проёма '+(index+1)+' не указана цена выбранной системы открывания.');
          result.complete=false;
        }
        if (opening.leaves>1 && !leaf.price) {
          addIssue(result.issues,'Для проёма '+(index+1)+' не указана цена дополнительного полотна выбранного размера.');
          result.complete=false;
        }
        var canPrice = !!basePrice && (opening.leaves<=1 || leaf.price>0);
        var baseAmount = canPrice ? basePrice + leaf.price*(opening.leaves-1) : 0;
        var lineTotal = baseAmount + openingCharge;
        result.doorSum += baseAmount;
        result.openingSum += openingCharge;
        result.leafCount += opening.leaves;
        var size = selectedSize(door.sizeIndex);
        result.doorLines.push({index:index+1,size:size.size,label:sizeLabel(size.size),wall:Number(door.wall)||100,sides:Number(door.sides)||0,noDobor:!!door.noDobor,opening:opening,openingCharge:openingCharge,base:baseAmount,total:lineTotal});
      });

      var boxIncluded = calcState.mode==='kit' && kitIncludesBox;
      if (!boxIncluded && result.doorCount) {
        result.boxQty = barCount(result.doorCount);
        var box = selectedBox();
        result.boxUnit = box ? priceNumber(box.price) : 0;
        if (!box || !result.boxUnit) {
          addIssue(result.issues,'В прайсе нет подтверждённой цены дверной коробки для выбранной комплектации.');
          result.complete=false;
        } else result.boxSum = result.boxQty*result.boxUnit;
      }

      var casingIncluded = calcState.mode==='kit' && kitIncludesCasing;
      var sidesCount = casingIncluded ? 0 : calcState.doors.reduce(function(sum,door){return sum+Math.max(0,Math.min(2,Number(door.sides)||0));},0);
      if (sidesCount>0) {
        result.casingQty = barCount(sidesCount);
        var casing = selectedCasing();
        result.casingUnit = casing ? priceNumber(casing.price) : 0;
        if (!casing || !result.casingUnit) {
          addIssue(result.issues,'В прайсе нет подтверждённой цены выбранного наличника.');
          result.complete=false;
        } else result.casingSum = result.casingQty*result.casingUnit;
      }

      var groups = {};
      calcState.doors.forEach(function(door,index){
        if (door.noDobor) return;
        var depth = boxDepth();
        if (!depth) {
          addIssue(result.issues,'Не удалось определить глубину коробки по данным комплектующего. Добор для этих проёмов требует проверки менеджером.');
          result.complete=false;
          return;
        }
        var required = Math.max(0,(Number(door.wall)||100)-depth);
        if (required<=0) return;
        var chosen = findDobor(required);
        if (!chosen) {
          addIssue(result.issues,'Проём '+(index+1)+': для стены '+door.wall+' мм нет стандартного добора нужной ширины. Нужен расчёт менеджера.');
          result.complete=false;
          return;
        }
        var key = String(accessories.indexOf(chosen));
        if (!groups[key]) groups[key]={item:chosen,width:dimensionWidth(chosen),count:0,doors:[],price:priceNumber(chosen.price)};
        groups[key].count++;
        groups[key].doors.push(index+1);
      });
      Object.keys(groups).forEach(function(key){
        var group=groups[key];
        group.qty=barCount(group.count);
        group.sum=group.qty*group.price;
        if (!group.price) {
          addIssue(result.issues,'Нет подтверждённой цены добора '+group.width+' мм.');
          result.complete=false;
        } else result.doborSum += group.sum;
        result.doborGroups.push(group);
      });

      if (result.extras.rows.length) result.extras.rows.forEach(function(row){result.total+=row.sum;});
      result.total += result.doorSum + result.openingSum + result.boxSum + result.casingSum + result.doborSum;
      result.total = Math.round(result.total*100)/100;
      return result;
    }
    function renderSummary() {
      var result=compute();
      function line(label,detail,value) {
        return '<div class="alc-line"><span>'+esc(label)+(detail?'<small>'+esc(detail)+'</small>':'')+'</span><b>'+esc(value)+'</b></div>';
      }
      var lines=[];
      lines.push(line(calcState.mode==='kit'?'Полные комплекты · '+result.doorCount+' проём(а)':'Дверные полотна · '+result.leafCount+' шт.','',moneySafe(result.doorSum)));
      if (result.openingSum) lines.push(line('Системы открывания','Суммарно по выбранным проёмам',moneySafe(result.openingSum)));
      if (calcState.mode==='kit' && kitIncludesBox) lines.push(line('Коробка','Входит в полный комплект','включена'));
      else if (result.boxQty) lines.push(line('Коробка',result.boxQty+' палок × '+moneySafe(result.boxUnit),moneySafe(result.boxSum)));
      if (calcState.mode==='kit' && kitIncludesCasing) lines.push(line('Наличники','С двух сторон — входят в полный комплект','включены'));
      else if (result.casingQty) lines.push(line('Наличники · '+result.casingQty+' палок','Выбранный вариант наличника',moneySafe(result.casingSum)));
      result.doborGroups.forEach(function(group){
        lines.push(line('Добор '+group.width+' мм · '+group.qty+' палок','Подрезка по фактической толщине стены',moneySafe(group.sum)));
      });
      if (result.extras.rows.length) lines.push(line('Дополнительные позиции',result.extras.rows.map(function(x){return x.name+' × '+x.qty;}).join('; '),moneySafe(result.extras.price)));
      linesNode.innerHTML=lines.join('');
      totalNode.textContent=(result.complete?moneySafe(result.total):'От '+moneySafe(result.total));
      noteNode.textContent=result.complete ?
        'Предварительный расчёт. Замер, доставка, установка и фурнитура, не выбранная выше, рассчитываются отдельно.' :
        'Есть позиции, которые нужно дополнительно подтвердить у менеджера. Автоматическое добавление этого расчёта в корзину отключено.';
      if (result.issues.length) {
        warningNode.textContent=result.issues.join(' ');
        warningNode.hidden=false;
      } else {
        warningNode.textContent='';
        warningNode.hidden=true;
      }
      calcState.doors.forEach(function(door,index){
        var status=panel.querySelector('[data-mdp-door-status="'+index+'"]');
        if (!status) return;
        var depth=boxDepth();
        var required=depth ? Math.max(0,(Number(door.wall)||100)-depth) : null;
        var chosen=(required!==null && required>0 && !door.noDobor) ? findDobor(required) : null;
        var text='Стандартная высота и размер полотна указаны в выбранной позиции · стена '+door.wall+' мм';
        if (door.noDobor) text+=' · добор исключён по выбору клиента';
        else if (required===null) text+=' · глубина коробки не определена, расчёт добора требует проверки';
        else if (required<=0) text+=' · добор не требуется';
        else if (chosen) text+=' · добор '+dimensionWidth(chosen)+' мм, подрезка до '+required+' мм';
        else text+=' · нестандартный добор '+required+' мм, требуется расчёт менеджера';
        status.textContent=text;
        status.className='alc-door-status'+((required===null || (required>0 && !chosen && !door.noDobor))?' is-custom':'');
      });
      if (addCartButton) addCartButton.disabled=!result.complete || result.total<=0;
      var priceNode=detailRoot.querySelector('[data-mdp-detail-price]');
      if (priceNode && result.doorLines.length) {
        var firstDoor=calcState.doors[0];
        var firstLeaf=selectedLeafPrice(p,firstDoor.sizeIndex);
        priceNode.innerHTML=esc(price(firstLeaf.price))+' <span>за полотно</span>';
      }
      return result;
    }
    function quoteText() {
      var result=compute();
      var out=['РАСЧЁТ КОМПЛЕКТА МЕЖКОМНАТНЫХ ДВЕРЕЙ','Дата: '+new Date().toLocaleDateString('ru-RU'),'Модель: '+(p.fullName||p.name||'—'),'Коллекция: '+(p.series||'—'),'Покрытие: '+(p.covering||'—'),'Комплектация: '+(calcState.mode==='kit'?'Полный комплект':'Только полотно'),''];
      result.doorLines.forEach(function(row){
        out.push('Проём '+row.index+': '+row.size+'; стена '+row.wall+' мм; '+(row.noDobor?'без добора по выбору клиента':row.wall>boxDepth()?'добор с подрезкой по стене':'добор не требуется')+'; наличник: '+(row.sides===2?'с двух сторон':row.sides===1?'с одной стороны':'без наличника')+'; '+(row.opening.label||'без дополнительной системы')+'; сумма '+moneySafe(row.total)+'.');
      });
      out.push('');
      if (calcState.mode==='kit') out.push('Полные комплекты и дополнительные полотна: '+moneySafe(result.doorSum)+'.');
      else out.push('Полотна и дополнительные створки: '+moneySafe(result.doorSum));
      if (calcState.mode==='kit' && kitIncludesBox) out.push('Коробка: входит в полный комплект.');
      else if (result.boxQty) out.push('Коробка: '+result.boxQty+' палок × '+moneySafe(result.boxUnit)+' = '+moneySafe(result.boxSum));
      if (calcState.mode==='kit' && kitIncludesCasing) out.push('Наличники: входят в полный комплект, с двух сторон.');
      else if (result.casingQty) out.push('Наличники: '+result.casingQty+' палок = '+moneySafe(result.casingSum));
      result.doborGroups.forEach(function(group){out.push('Добор '+group.width+' мм: '+group.qty+' палок = '+moneySafe(group.sum)+'; проёмы: '+group.doors.join(', ')+'.');});
      if (result.extras.description) out.push('Дополнительные комплектующие: '+result.extras.description+'.');
      out.push('','ИТОГО: '+(result.complete?moneySafe(result.total):'предварительно '+moneySafe(result.total)+'; требуется уточнение'));
      var comment=panel.querySelector('[data-mdp-calc-comment]');
      if (comment && comment.value.trim()) out.push('','Комментарий: '+comment.value.trim());
      out.push('','Расчёт предварительный. Окончательная комплектация подтверждается менеджером после проверки проёмов.');
      return out.join('\n');
    }
    function copyText(textValue) {
      function fallbackCopy() {
        var area=document.createElement('textarea');
        area.value=textValue;area.style.position='fixed';area.style.opacity='0';
        document.body.appendChild(area);area.select();
        var ok=false;try{ok=document.execCommand('copy');}catch(e){}
        area.remove();return ok;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(textValue).then(function(){return true;}).catch(function(){return fallbackCopy();});
      }
      return Promise.resolve(fallbackCopy());
    }
    function buildCartItem(result) {
      if (!result.complete || !Number.isFinite(Number(result.total)) || result.total<=0) {
        return {error:'Этот комплект пока нельзя добавить автоматически: в расчёте есть позиции без подтверждённой цены. Проверьте предупреждение выше или уточните стоимость у менеджера.'};
      }
      var quote=quoteText();
      var comment=panel.querySelector('[data-mdp-calc-comment]');
      var selectedBoxItem=selectedBox();
      var selectedCasingItem=selectedCasing();
      var composition=[];
      composition.push(calcState.mode==='kit'?'Комплекты: '+result.doorCount+' шт.':'Полотна: '+result.leafCount+' шт.');
      if (calcState.mode==='kit' && kitIncludesBox) composition.push('Коробка включена в комплект');
      else if (result.boxQty) composition.push('Коробка: '+result.boxQty+' палок '+(selectedBoxItem?selectedBoxItem.name:''));
      if (calcState.mode==='kit' && kitIncludesCasing) composition.push('Наличники включены в комплект');
      else if (result.casingQty) composition.push('Наличники: '+result.casingQty+' палок '+(selectedCasingItem?selectedCasingItem.name:''));
      result.doborGroups.forEach(function(group){composition.push('Добор '+group.width+' мм: '+group.qty+' палок '+group.item.name);});
      if (result.extras.description) composition.push(result.extras.description);
      var hash=2166136261;
      for (var i=0;i<quote.length;i++){hash^=quote.charCodeAt(i);hash=Math.imul(hash,16777619);}
      var slug=safeSlug(p.id||p.name);
      var options={
        'Коллекция':p.series||'Не указана',
        'Покрытие':p.covering||'Не указано',
        'Комплектация':calcState.mode==='kit'?'Полный комплект':'Только полотно',
        'Размеры и параметры проёмов':result.doorLines.map(function(row){return 'Проём '+row.index+': '+row.size+', стена '+row.wall+' мм';}).join('; '),
        'Состав заказа':composition.join('; '),
        'Типы открывания':result.doorLines.map(function(row){return 'Проём '+row.index+': '+(row.opening.label||'не выбран');}).join('; ')
      };
      if (comment && comment.value.trim()) options['Комментарий']=comment.value.trim();
      return {
        id:'interior-set-'+slug+'-'+(hash>>>0).toString(36),
        sku:'MDP-INT-SET-'+slug.toUpperCase(),
        title:'Комплект межкомнатных дверей — '+(p.fullName||p.name||'Модель'),
        category:'Межкомнатные двери',
        price:Math.round(result.total*100)/100,
        pricePending:false,
        quantity:1,
        unit:'компл.',
        image:productImage(p),
        size:result.doorLines.map(function(row){return row.size;}).join('; '),
        options:options,
        description:quote
      };
    }
    function refresh() {
      renderSelectors();
      refreshAccessoriesState();
      renderSummary();
    }

    renderSelectors();
    if (boxSelect && calcState.boxIndex>=0) boxSelect.value=String(calcState.boxIndex);
    if (casingSelect && calcState.casingIndex>=0) casingSelect.value=String(calcState.casingIndex);
    renderDoors();
    refresh();

    panel.addEventListener('change',function(event){
      var target=event.target;
      if (target.matches('[data-mdp-calc-mode]')) {
        calcState.mode=target.value==='kit' && hasKit ? 'kit' : 'leaf';
        if (calcState.mode==='kit' && kitIncludesCasing) calcState.doors.forEach(function(door){door.sides=2;});
        renderDoors();refresh();return;
      }
      if (target.matches('[data-mdp-box-select]')) {
        calcState.boxIndex=Number(target.value);refresh();return;
      }
      if (target.matches('[data-mdp-casing-select]')) {
        calcState.casingIndex=Number(target.value);refresh();return;
      }
      if (target.matches('[data-mdp-door-field]')) {
        var index=Number(target.getAttribute('data-mdp-door-index'));
        var field=target.getAttribute('data-mdp-door-field');
        var door=calcState.doors[index];
        if (!door) return;
        if (field==='wall') {
          var wall=Number(target.value);
          if (!Number.isFinite(wall)) wall=100;
          wall=Math.max(50,Math.min(600,wall));
          door.wall=wall;target.value=String(wall);
        } else if (field==='sizeIndex') door.sizeIndex=Number(target.value)||0;
        else if (field==='sides') door.sides=Math.max(0,Math.min(2,Number(target.value)||0));
        else if (field==='opening') door.opening=target.value;
        calcFeedback.textContent='';
        refresh();return;
      }
      if (target.matches('[data-mdp-door-no-dobor]')) {
        var noIndex=Number(target.getAttribute('data-mdp-door-no-dobor'));
        if (calcState.doors[noIndex]) calcState.doors[noIndex].noDobor=!!target.checked;
        calcFeedback.textContent='';refresh();return;
      }
      if (target.matches('[data-mdp-calc-extra]')) {
        var extraIndex=Number(target.getAttribute('data-mdp-calc-extra'));
        var qty=panel.querySelector('[data-mdp-calc-extra-qty="'+extraIndex+'"]');
        if (qty) qty.disabled=!target.checked;
        calcFeedback.textContent='';renderSummary();return;
      }
    });
    panel.addEventListener('input',function(event){
      var target=event.target;
      if (target.matches('[data-mdp-door-field="wall"]')) {
        var raw=String(target.value||'').trim();
        if (!raw) return;
        var value=Number(raw);
        if (Number.isFinite(value)&&value>=50&&value<=600) {
          var idx=Number(target.getAttribute('data-mdp-door-index'));
          if (calcState.doors[idx]) calcState.doors[idx].wall=value;
          renderSummary();
        }
        return;
      }
      if (target.matches('[data-mdp-calc-extra-qty]')) renderSummary();
    });
    panel.addEventListener('click',function(event){
      var addDoor=event.target.closest('[data-mdp-add-door]');
      if (addDoor) {
        calcState.doors.push(defaultDoor());
        renderDoors();refresh();calcFeedback.textContent='';return;
      }
      var remove=event.target.closest('[data-mdp-remove-door]');
      if (remove) {
        var idx=Number(remove.getAttribute('data-mdp-remove-door'));
        if (calcState.doors.length>1) calcState.doors.splice(idx,1);
        renderDoors();refresh();return;
      }
      var action=event.target.closest('[data-mdp-calc-action]');
      if (!action) return;
      var actionName=action.getAttribute('data-mdp-calc-action');
      if (actionName==='cart') {
        var result=compute();
        var cartItem=buildCartItem(result);
        if (cartItem.error) {calcFeedback.textContent=cartItem.error;return;}
        if (!window.MDPCart || typeof window.MDPCart.add!=='function') {
          calcFeedback.textContent='Общая корзина ещё не загрузилась. Обновите страницу и повторите попытку.';return;
        }
        try {
          window.MDPCart.add(cartItem);
          calcFeedback.textContent='Комплект добавлен в общую корзину: '+moneySafe(cartItem.price)+'.';
          openSharedCart();
        } catch(error) {
          calcFeedback.textContent='Не удалось добавить комплект: '+(error&&error.message?error.message:'ошибка корзины');
        }
        return;
      }
      if (actionName==='copy') {
        copyText(quoteText()).then(function(ok){calcFeedback.textContent=ok?'Расчёт скопирован.':'Не удалось скопировать расчёт.';});
        return;
      }
      if (actionName==='send') {
        var textToSend=quoteText();
        copyText(textToSend).then(function(ok){
          openProductMessenger(p);
          calcFeedback.textContent=ok?'Расчёт скопирован. Открылся выбор мессенджера — вставьте расчёт в сообщение.':'Открылся выбор мессенджера. Не удалось скопировать расчёт автоматически.';
        });
      }
    });
    productActions.addEventListener('click',function(event){
      if (event.target.closest('[data-mdp-product-write]')) {openProductMessenger(p);return;}
      if (event.target.closest('[data-mdp-product-open-cart]')) {openSharedCart();return;}
    });
  }

  window.MDP_INTERIOR_DOORS_ENHANCE_DETAIL = enhanceDetail;

  root.addEventListener('click',function(event){
    var fav = event.target.closest('[data-mdp-favourite]');
    if (fav) {
      event.preventDefault();
      event.stopPropagation();
      var fid = String(fav.getAttribute('data-mdp-favourite'));
      if (favourites.has(fid)) favourites.delete(fid); else favourites.add(fid);
      persistFavourites();
      enhanceCards();
      return;
    }
    var opener = event.target.closest('[data-mdp-open]');
    if (opener) {
      var id = opener.getAttribute('data-mdp-open');
      var p = products.find(function(x){return String(x.id)===String(id);});
      if (p) enhanceDetail(p);
      return;
    }
    if (event.target.closest('[data-mdp-add-current]')) {
      event.preventDefault();
      var p = activeProduct;
      var sizeControl = root.querySelector('[data-mdp-size]');
      var sizeIndex = sizeControl ? Number(sizeControl.value)||0 : 0;
      var result = addToSharedCart(p,{mode:'leaf',sizeIndex:sizeIndex,quantity:1});
      var fb = root.querySelector('.mdp-detail-feedback');
      if (fb) fb.textContent = result ? 'Добавлено в общую корзину.' : 'Не удалось добавить. Проверьте блок общей корзины в шапке.';
      return;
    }
    if (event.target.closest('[data-mdp-calc-current]')) {
      openCalculator(activeProduct && activeProduct.id);
      return;
    }
    if (event.target.closest('[data-mdp-write-current]')) {
      window.open(MAX_URL,'_blank','noopener');
      return;
    }
    if (event.target.closest('[data-mdp-open-calc]')) {
      openCalculator();
      return;
    }
  });

  /* Плавающая панель справа удалена: действия доступны внутри окна выбранного товара. */
  Array.prototype.forEach.call(document.querySelectorAll('.mdp-door-quick'),function(node){
    if (node && node.parentNode) node.parentNode.removeChild(node);
  });

  var toast = make('div','mdp-door-toast','');
  toast.setAttribute('role','status');
  toast.setAttribute('aria-live','polite');
  document.body.appendChild(toast);

  /* Кнопка калькулятора в баннере обрабатывается общим делегированным обработчиком. */
  document.addEventListener('keydown',function(e){
    if (e.key === 'Escape' && calcModal.classList.contains('is-open')) closeCalculator();
  });
  enhanceCards();
  window.MDP_INTERIOR_DOORS = {
    addToCart:addToSharedCart,
    openCalculator:openCalculator,
    openCart:openSharedCart
  };
})(window, document);
