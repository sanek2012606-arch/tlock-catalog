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
  var shownCount = pageSize;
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
    return Array.from(new Set(products.map(function (p) { return p[key]; }).filter(Boolean)))
      .sort(function (a,b) { return String(a).localeCompare(String(b),'ru'); });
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
      '<div class="mdp-load-wrap" data-mdp-load-wrap><button type="button" class="mdp-load" data-mdp-load>Показать ещё</button></div>' +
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
  var loadWrap = root.querySelector('[data-mdp-load-wrap]');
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
    if (state.sort === 'price-asc') list.sort(function(a,b){return (a.price || Infinity)-(b.price || Infinity);});
    else if (state.sort === 'price-desc') list.sort(function(a,b){return (b.price || 0)-(a.price || 0);});
    else if (state.sort === 'name') list.sort(function(a,b){return String(a.name || '').localeCompare(String(b.name || ''),'ru');});
    else list.sort(function(a,b){return Number(!!b.isHit)-Number(!!a.isHit) || String(a.name || '').localeCompare(String(b.name || ''),'ru');});
    return list;
  }

  function cardHtml(p) {
    var image = p.image || (p.images && p.images[0]) || '';
    return '<article class="mdp-card"><div class="mdp-photo">' +
      (p.isHit ? '<span class="mdp-hit">Хит</span>' : '') +
      (image ? '<img src="' + esc(image) + '" alt="' + esc(p.name) + '" loading="lazy">' : '<span class="mdp-no-photo">Фото скоро появится</span>') +
      '</div><div class="mdp-card-body"><div class="mdp-series">' + esc(p.series || 'Межкомнатные двери') + '</div>' +
      '<h3 class="mdp-name">' + esc(p.name || p.fullName || 'Модель') + '</h3>' +
      '<div class="mdp-cover">' + esc(p.covering || '') + '</div>' +
      '<div class="mdp-card-bottom"><div class="mdp-price">' + (p.price ? esc(price(p.price)) : '<small>Стоимость уточняйте</small>') + '</div>' +
      '<button type="button" class="mdp-more" data-mdp-open="' + esc(p.id) + '">Подробнее</button></div></div></article>';
  }

  function render() {
    var list = filteredProducts();
    grid.innerHTML = list.slice(0, shownCount).map(cardHtml).join('');
    total.textContent = products.length + ' моделей';
    resultCount.textContent = 'Найдено: ' + list.length + ' из ' + products.length;
    empty.hidden = list.length !== 0;
    loadWrap.hidden = list.length <= shownCount;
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
    var selectedPrice = p.price || null;
    var sizeControl = '';
    if (p.priceBySize && p.priceBySize.length) {
      selectedPrice = p.priceBySize[0].price || selectedPrice;
      sizeControl = '<label style="display:block;margin:10px 0 0;font-size:12px;color:#766f65">Размер полотна<br><select class="mdp-size" data-mdp-size>' +
        p.priceBySize.map(function(x,i){return '<option value="' + i + '">' + esc(x.size) + '</option>';}).join('') +
        '</select></label>';
    }
    var accessoryRows = (p.accessories || []).map(function(x){return [x.name, x.priceLabel || price(x.price)];});
    var specRows = Object.entries(p.specifications || {});
    var doorRows = [];
    (p.doorTypes || []).forEach(function(type){
      (type.options || []).forEach(function(opt){
        doorRows.push([type.name + ', ' + (opt.doorQuantity || '1') + ' шт.', price(opt.setPrice)]);
      });
    });
    var kitText = p.kitPrice ? rowsTable([['Комплект двери',price(p.kitPrice)],['Состав',p.kitDescription || 'Полотно, коробка и наличники']]) : '';
    var finishHtml = (p.finishOptions || []).map(function(o){
      return '<p style="font-size:13px;margin:0 0 8px"><b>' + esc(o.type) + ':</b> ' + esc((o.values || []).join(', ')) + '</p>';
    }).join('');
    detail.innerHTML = '<div class="mdp-detail"><div class="mdp-detail-photo">' +
      (image ? '<img src="' + esc(image) + '" alt="' + esc(p.name) + '">' : '<span class="mdp-no-photo">Фото скоро появится</span>') +
      '</div><div class="mdp-detail-info"><div class="mdp-kicker">' + esc([p.series,p.covering].filter(Boolean).join(' · ')) + '</div>' +
      '<h2 class="mdp-detail-title">' + esc(p.fullName || p.name) + '</h2>' +
      (p.description ? '<p class="mdp-desc">' + esc(p.description) + '</p>' : '') +
      '<div class="mdp-detail-price" data-mdp-detail-price>' + esc(price(selectedPrice)) + ' <span>за полотно</span></div>' +
      sizeControl +
      section('Варианты отделки',finishHtml) +
      section('Особенности',chips(p.features || [])) +
      section('Характеристики',rowsTable(specRows)) +
      section('Типы открывания и комплектация',rowsTable(doorRows)) +
      section('Комплект двери',kitText) +
      section('Дополнительные комплектующие',rowsTable(accessoryRows)) +
      (p.detailsLoaded === false ? '<p class="mdp-note">Часть параметров этой модели требует дополнительного уточнения.</p>' : '') +
      '<a class="mdp-contact" href="tel:+79168371959">Уточнить наличие · +7 916 837-19-59</a></div></div>';
    modal.classList.add('mdp-open');
    modal.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('mdp-open');
    modal.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
    currentProduct = null;
  }

  search.addEventListener('input',function(){state.search=search.value;shownCount=pageSize;render();});
  covering.addEventListener('change',function(){state.covering=covering.value;shownCount=pageSize;render();});
  series.addEventListener('change',function(){state.series=series.value;shownCount=pageSize;render();});
  color.addEventListener('change',function(){state.color=color.value;shownCount=pageSize;render();});
  sort.addEventListener('change',function(){state.sort=sort.value;shownCount=pageSize;render();});
  root.querySelector('[data-mdp-load]').addEventListener('click',function(){shownCount+=pageSize;render();});
  root.addEventListener('click',function(event){
    var open = event.target.closest('[data-mdp-open]');
    if (open) openProduct(open.getAttribute('data-mdp-open'));
  });
  root.querySelector('[data-mdp-close]').addEventListener('click',closeModal);
  modal.addEventListener('click',function(event){if(event.target===modal)closeModal();});
  modal.addEventListener('change',function(event){
    if (!currentProduct || !event.target.matches('[data-mdp-size]')) return;
    var item=currentProduct.priceBySize[Number(event.target.value)];
    if (item) {
      var priceNode=detail.querySelector('[data-mdp-detail-price]');
      if (priceNode) priceNode.innerHTML=esc(price(item.price))+' <span>за полотно</span>';
    }
  });
  document.addEventListener('keydown',function(event){
    if(event.key==='Escape' && modal.classList.contains('mdp-open')) closeModal();
  });
  render();
})(window, document);
