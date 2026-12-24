/* UTDOORS. All files resolve relative to the same pinned script. */
(() => {
  'use strict';
  const base = new URL('.', document.currentScript.src);
  const host = document.getElementById('mdp-utdoors');
  if (!host || host.dataset.state) return;
  if (document.getElementById('utdoors')) {
    host.hidden = true;
    return;
  }
  host.dataset.state = 'loading';

  async function loadText(file) {
    const response = await fetch(new URL(file, base), {credentials: 'omit'});
    if (!response.ok) throw Error(file);
    return response.text();
  }
  function loadAsset(file, css = false) {
    return new Promise((resolve, reject) => {
      const element = document.createElement(css ? 'link' : 'script');
      element.onload = resolve;
      element.onerror = () => reject(Error(file));
      if (css) {
        element.rel = 'stylesheet';
        element.href = new URL(file, base);
      } else {
        element.src = new URL(file, base);
      }
      document.head.append(element);
    });
  }
  const load = Promise.all([loadText('catalog.html'), loadText('products.json'),
    loadAsset('catalog.css', true), loadAsset('calculator.js')]);
  const timeout = setTimeout(() => {
    if (host.dataset.state === 'loading') (host.firstElementChild || host).prepend('Загрузка занимает больше времени. ');
  }, 10000);

  load.then(([html, data]) => {
    const products = JSON.parse(data);
    const template = document.createElement('template');
    template.innerHTML = html.trim();
    const root = template.content.querySelector('#utdoors');
    if (!root || !Array.isArray(products) || !products.length || !window.UTCalc || !window.UTMountCalc) throw Error('catalog');
    if (!products.every(p => p.n && p.id && p.i.startsWith('https://') &&
        (p.p === null || (Number.isSafeInteger(p.p) && p.p > 0)))) throw Error('products');
    host.replaceChildren(template.content);
    init(root, products);
    host.dataset.state = 'ready';
  }).catch(error => {
    host.dataset.state = 'failed';
    console.error('UTDOORS', error);
    const retry = document.createElement('button');
    retry.type = 'button';
    retry.textContent = 'Повторить';
    retry.onclick = () => window.location.reload();
    const phone = document.createElement('a');
    phone.href = 'tel:+79168371959';
    phone.textContent = 'Позвонить в магазин';
    host.style.cssText = 'padding:140px 20px 60px;text-align:center;line-height:2';
    host.replaceChildren('Не удалось загрузить каталог UTDOORS. ', retry, ' · ', phone);
  }).finally(() => clearTimeout(timeout));

  function init(root, products) {
    const find = (selector, node = root) => node.querySelector(selector);
    const grid = find('#al-grid'), filters = find('#al-filters'), count = find('#al-count');
    const search = find('#al-search'), status = find('#al-status'), sort = find('#al-sort');
    const modal = find('#al-modal'), panel = find('#al-door-calc'), scroll = find('.ut-scroll');
    const contacts = find('#al-contact-chooser'), zoom = find('#ut-zoom');
    const photo = find('#ut-photo'), preview = find('#ut-peek');
    const image = find('#al-modal-img'), mini = find('img', preview), expanded = find('img', zoom);
    const up = find('#utdoors-left-up'), promo = find('.mdp-promo'), tab = find('.mdp-promo-tab');
    const format = new Intl.NumberFormat('ru-RU');
    const money = n => n > 0 ? format.format(n) + ' ₽' : 'По запросу';
    const make = (tag, cls, text) => {
      const el = document.createElement(tag);
      if (cls) el.className = cls;
      if (text) el.textContent = text;
      if (tag === 'button') el.type = 'button';
      return el;
    };
    let active = 'Все', current = null, toastTimer;
    window.UTDOORS_PRODUCTS = products;

    function syncHeader() {
      document.dispatchEvent(new CustomEvent('mdp:cart:visibility',
        {detail:{open:!!document.querySelector('[data-mdp-cart-modal].open')}}));
    }
    function syncUp() {
      const visible = window.scrollY > 250 && !find('dialog[open]');
      if (up.hidden === visible) {
        up.hidden = !visible;
        up.classList.toggle('visible', visible);
      }
    }
    function offer(open) {
      promo.classList.toggle('open', open);
      tab.setAttribute('aria-expanded', String(open));
    }
    let hover = false;
    tab.onclick = () => {
      offer(hover || !promo.classList.contains('open'));
      hover = false;
    };
    promo.onpointerenter = e => {
      if (e.pointerType === 'mouse' && innerWidth > 1120) {
        hover = true;
        offer(true);
      }
    };
    promo.onpointerleave = e => { if (e.pointerType === 'mouse') offer(false); hover = false; };
    document.addEventListener('pointerdown', e => {
      if (!promo.contains(e.target)) offer(false);
    }, true);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') offer(false); });
    up.onclick = () => {
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({top:0, behavior:reduce ? 'instant' : 'smooth'});
    };
    window.addEventListener('scroll', syncUp, {passive:true});
    window.addEventListener('pageshow', syncUp);
    syncUp();

    for (const dialog of [modal, contacts, zoom]) {
      find('.modal-close, .contact-chooser-close', dialog).onclick = () => dialog.close();
      dialog.onclick = e => {
        if (e.target !== dialog) return;
        if (dialog === zoom) {
          const b = zoom.getBoundingClientRect();
          if (e.clientX >= b.left && e.clientX <= b.right && e.clientY >= b.top && e.clientY <= b.bottom) return;
        }
        dialog.close();
      };
    }
    document.addEventListener('close', e => {
      if (e.target === modal) preview.hidden = true;
      if (root.contains(e.target) || e.target.id === 'fg-chat') {
        syncUp();
        syncHeader();
      }
    }, true);
    window.addEventListener('pagehide', () => {
      for (const d of [contacts, zoom, modal]) if (d.open) d.close();
    });
    function open(dialog) {
      offer(false);
      if (!dialog.open) dialog.showModal();
      syncHeader();
      syncUp();
    }
    function toast(message) {
      const el = find('.ut-toast');
      clearTimeout(toastTimer);
      el.textContent = message;
      el.hidden = false;
      toastTimer = setTimeout(() => {el.hidden = true;}, 2700);
    }
    function chat(message) {
      const text = ('Здравствуйте, Александр! ' + message).replace(/[\uD800-\uDFFF]/gu, '�');
      const base = 'https://t.me/Van_Aleksandr_Z?text=';
      const link = base + encodeURIComponent(text);
      const short = link.length > 1900;
      const brief = 'Здравствуйте, Александр! Меня интересует дверь UTDOORS ' + (current?.n || '') + '. Отправлю расчёт отдельно.';
      find('.al-contact-tg').href = short ? base + encodeURIComponent(brief) : link;
      find('#al-contact-caption').textContent = short
        ? 'Скопируйте полный расчёт и вставьте в чат. В Telegram откроется короткое сообщение.'
        : 'В Telegram откроется черновик. Для MAX и ВКонтакте скопируйте сообщение ниже.';
      const section = find('details', contacts), field = find('textarea', section);
      field.value = text;
      section.open = short;
      const feedback = find('[role=status]', section);
      feedback.textContent = '';
      find('button', section).onclick = async () => {
        try {
          await navigator.clipboard.writeText(text);
          feedback.textContent = 'Скопировано';
        } catch {
          field.focus();
          field.select();
          feedback.textContent = 'Текст выделен. Выберите «Скопировать».';
        }
      };
      open(contacts);
      find('.ut-contact-content').scrollTop = 0;
    }
    function updatePreview() {
      const show = modal.open && !photo.hidden &&
        photo.getBoundingClientRect().bottom <= scroll.getBoundingClientRect().top + 82;
      if (preview.hidden === show) preview.hidden = !show;
    }
    scroll.addEventListener('scroll', updatePreview, {passive:true});
    window.addEventListener('resize', updatePreview, {passive:true});
    if (window.ResizeObserver) new ResizeObserver(updatePreview).observe(photo);
    photo.onclick = preview.onclick = () => {
      expanded.alt = current.n;
      expanded.src = current.i;
      open(zoom);
    };

    function openDoor(product) {
      current = product;
      const fallback = find('#al-modal-no-image');
      find('#al-modal-name').textContent = product.n;
      find('#al-modal-cat').textContent = product.c;
      find('#al-modal-status').textContent = product.s;
      find('#al-modal-price').textContent = money(product.p);
      find('#al-modal-desc').textContent = product.d;
      find('span', preview).textContent = product.n;
      preview.setAttribute('aria-label', 'Увеличить фото · ' + product.n);
      preview.hidden = true;
      find('.ut-toast').hidden = true;
      photo.hidden = false;
      fallback.hidden = true;
      image.onerror = () => {
        if (current !== product) return;
        photo.hidden = true;
        fallback.hidden = false;
        preview.hidden = true;
      };
      image.alt = product.n;
      image.src = mini.src = product.i;
      window.UTMountCalc(panel, product, {chat, close:() => modal.close(), toast});
      open(modal);
      scroll.scrollTop = 0;
      updatePreview();
    }

    function card(p) {
      const item = make('article','card');
      const pic = make('div','pic'), img = make('img');
      img.alt = p.n;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.onerror = () => {img.hidden = true; pic.classList.add('no-photo');};
      img.src = p.i;
      pic.append(img, make('span','status',p.s));
      const body = make('div','body'), actions = make('div','card-actions');
      const phone = make('a','order call','Позвонить');
      phone.href = 'tel:+79168371959';
      const write = make('button','order','Написать');
      write.onclick = () => {current = p; chat('Меня интересует дверь UTDOORS ' + p.n + '. Подскажите, пожалуйста, цену и наличие.');};
      actions.append(phone, write);
      const name = make('div','name');
      const title = make('button','ut-title',p.n);
      title.setAttribute('aria-haspopup','dialog');
      name.append(title);
      body.append(make('div','cat',p.c),name,make('div','price',money(p.p)),actions);
      item.append(pic,body);
      item.dataset.id = p.id;
      item.onclick = e => {
        if (e.target.closest('a, .card-actions button')) return;
        title.focus({preventScroll:true});
        openDoor(p);
      };
      return item;
    }
    function normalize(value) {
      return value.toLowerCase().replace(/ё/g,'е').replace(/[^а-яa-z0-9]+/g,' ')
        .replace(/(^| )([мmтt]) *(?=\d)/g, (_,gap,ch) => gap + ('мm'.includes(ch) ? 'м':'т'))
        .replace(/(^| )серия ([mt])(?= |$)/g,(_,gap,ch) => gap + 'серия ' + (ch==='m'?'м':'т')).trim();
    }
    const searchIndex = new Map(products.map(p => [p,normalize([p.n,p.c,p.d,p.s].join(' '))]));
    function render() {
      const terms = normalize(search.value).split(' ');
      const list = products.filter(p => {
        if (active !== 'Все' && p.c !== active) return false;
        if (status.value && p.s !== status.value) return false;
        const text = searchIndex.get(p);
        return terms.every(term => /^(?:[мт])?\d+$/.test(term) ? text.split(' ').includes(term) : text.includes(term));
      });
      if (sort.value === 'name') list.sort((a,b) => a.n.localeCompare(b.n,'ru',{numeric:true}));
      if (['cheap','expensive'].includes(sort.value)) {
        const direction = sort.value === 'cheap' ? 1 : -1;
        list.sort((a,b) => !a.p || !b.p ? Number(!a.p) - Number(!b.p) : (a.p-b.p)*direction);
      }
      count.textContent = 'Найдено товаров: ' + list.length + ' из ' + products.length;
      grid.replaceChildren(...list.map(card));
      if (!list.length) {
        const clear = make('button','chip','Сбросить фильтры');
        clear.onclick = () => {
          search.value = status.value = '';
          sort.value = 'default';
          find('.chip',filters).click();
        };
        const empty = make('div','empty','Ничего не найдено. ');
        empty.append(clear);
        grid.append(empty);
      }
    }
    for (const name of new Set(['Все', ...products.map(p => p.c)])) {
      const chip = make('button','chip',name);
      chip.classList.toggle('active',name===active);
      chip.setAttribute('aria-pressed',String(name===active));
      chip.onclick = () => {
        active = name;
        for (const button of filters.children) {
          button.classList.toggle('active', button===chip);
          button.setAttribute('aria-pressed',String(button===chip));
        }
        render();
      };
      filters.append(chip);
    }
    search.oninput = status.onchange = sort.onchange = render;
    window.UTDOORS_REFRESH = render;
    render();
  }
})();
