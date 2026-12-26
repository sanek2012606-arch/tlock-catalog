'use strict';
MDP2.register("entrance",async(api,target)=>{
const [productFile,engineFile]={"cmdoors":[["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/catalogs/cmdoors/products.json","lu5spg2Ru7LNpgnb5cLRQNteAoo7hlKBNk0+8P5i2q0="],["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/catalogs/cmdoors/factory.js","AShgdyV46sGg28x+ZxvprdoeARz1iHH6f+Agrv2ufZ4="]],"vandraft":[["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/catalogs/vandraft/products.json","UbbqA6/lr5Tu4DXjXSNmQfHKDvDjFQClyLyU73kp3cA="],["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/catalogs/vandraft/factory.js","yZWY7sytN/AvT1gxvcyX+/N5hjeT8udPMT5LGwGesRc="]],"vh-utdoors":[["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/catalogs/vh-utdoors/products.json","vQTTk1Q+xmOdiLtzBPyMErYPSTdDZnHjVevFYp3cW00="],["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/catalogs/vh-utdoors/factory.js","rzVK/Qyp2fPKKhf4gQ9tExRiAPBmw6e+Z2FAtFCFeAE="]],"vhodnye-dveri":[["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/catalogs/vhodnye-dveri/products.json","v6kX14js8IAaoLtRW0B3DiDEiGsyco4l4UFBGSsm5hA="],["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/catalogs/vhodnye-dveri/factory.js","ARGBsS4HJUmMy0o1s8ezpyJ4Wn4kP/XiL0gT9OHDjDY="]]}[target.dataset.page];
const [data]=await api.rows([productFile]);
api.execute("factory-"+target.dataset.page,await api.get(engineFile));

 const existingUp=document.getElementById('utdoors-left-up');
 const $=s=>target.querySelector(s),all=s=>Array.from(target.querySelectorAll(s));
 const slug=target.dataset.page;
 const pages={'vhodnye-dveri':'Каталог','vh-utdoors':'UTDOORS',cmdoors:'COMMAND DOORS',vandraft:'VANDRAFT'};
 if(!Object.hasOwn(pages,slug))return;
   const factory=window.MDPEntryFactory(data);
   if(!factory.products.length||new Set(factory.products.map(p=>p.id)).size!==factory.products.length)throw Error('Проверьте состав каталога');
api.mount(target,"<div id=\"mdp-entrance-root\" class=\"mdpen\">\n<svg style=\"position:absolute;width:0;height:0\" aria-hidden=\"true\"><symbol viewBox=\"0 0 24 24\" id=\"fpi-chat\"><path d=\"M19 3a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-6 4V5a2 2 0 0 1 2-2ZM8 9h8m-8 4h5\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-phone\"><path d=\"M7.5 3h-3A1.5 1.5 0 0 0 3 4.7 18 18 0 0 0 19.3 21a1.5 1.5 0 0 0 1.7-1.5v-3L16 14l-2.1 2.1A15 15 0 0 1 8 10.2L10 8 7.5 3Z\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-down\"><path d=\"M12 4v16m7-7-7 7-7-7\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-go\"><path d=\"M5 19 19 5M5 5h14v14\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-close\"><path d=\"M5 5l14 14M19 5 5 19\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-copy\"><path d=\"M9 9h12v12H9zM5 15H3V3h12v2\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-bag\"><path d=\"M4 8h16l1 13H3L4 8Zm4 2V6a4 4 0 0 1 8 0v4\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-link\"><path d=\"M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2m3 6a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-heart\"><path d=\"M12 21 3.8 13A6 6 0 1 1 12 4.8 6 6 0 1 1 20.2 13Z\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-plus\"><path d=\"M12 4v16M4 12h16\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-trash\"><path d=\"M3 6h18M6 6l1 15h10l1-15M9 6V3h6v3m-5 5v5m4-5v5\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-zoom\"><path d=\"M4 10V4h6m4 0h6v6m-16 4v6h6m4 0h6v-6\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-next\"><path d=\"M4 12h16m-7-7 7 7-7 7\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"fpi-search\"><path d=\"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6\"/></symbol></svg>\n<a class=\"fp-hero\"></a>\n<section id=\"entrance-catalog\" class=\"fp-wrap\" aria-labelledby=\"fp-title\">\n <div class=\"fp-top\">\n  <div><p class=\"fp-k\">Входные двери</p><h2 id=\"fp-title\"></h2></div>\n  <nav aria-label=\"Разделы входных дверей\"></nav>\n </div>\n <div id=\"fp-categories\" role=\"group\" aria-label=\"Тип двери\"></div>\n <div class=\"fp-tools\">\n  <label class=\"fp-search\"><svg aria-hidden=\"true\"><use href=\"#fpi-search\"/></svg><input type=\"search\" id=\"fp-search\" aria-label=\"Поиск по названию и характеристикам\" placeholder=\"Поиск по каталогу\" autocomplete=\"off\"></label>\n  <select id=\"fp-color\" aria-label=\"Цвет\" data-filter=\"color\"><option value=\"\">Цвет</option></select>\n  <select id=\"fp-series\" aria-label=\"Серия\" data-filter=\"series\"><option value=\"\">Серия</option></select>\n  <button type=\"button\" class=\"fp-saved\" aria-label=\"Избранное\" aria-pressed=\"false\" title=\"Избранное\"><svg aria-hidden=\"true\"><use href=\"#fpi-heart\"/></svg><span>0</span></button>\n </div>\n <div class=\"fp-meta\">\n  <span id=\"fp-count\" role=\"status\"></span>\n  <button type=\"button\" class=\"fp-quiet fp-reset\" hidden>Сбросить <svg aria-hidden=\"true\"><use href=\"#fpi-close\"/></svg></button>\n  <select id=\"fp-sort\" aria-label=\"Сортировка\"><option value=\"\">Рекомендуем</option><option value=\"price-asc\">Сначала дешевле</option><option value=\"price-desc\">Сначала дороже</option><option value=\"name\">По названию</option><option value=\"color\">По цвету</option></select>\n </div>\n <p class=\"fp-applied\" hidden></p>\n <div id=\"fp-grid\"></div>\n <div class=\"fp-tail\" hidden>\n  <div class=\"fp-page\">\n   <button type=\"button\" id=\"fp-prev\" class=\"fp-btn fp-dark\" aria-label=\"Предыдущая страница\"><svg aria-hidden=\"true\"><use href=\"#fpi-next\"/></svg></button>\n   <select id=\"fp-page\" aria-label=\"Страница каталога\"></select>\n   <button type=\"button\" id=\"fp-next\" class=\"fp-btn fp-dark\" aria-label=\"Следующая страница\"><svg aria-hidden=\"true\"><use href=\"#fpi-next\"/></svg></button>\n  </div>\n  <a class=\"fp-quiet\" href=\"#entrance-catalog\">К фильтрам <svg aria-hidden=\"true\"><use href=\"#fpi-down\"/></svg></a>\n </div>\n<p class=\"fp-fine\">Цены в каталоге предварительные. Стоимость и наличие подтвердит менеджер.</p>\n</section>\n<dialog id=\"fp-modal\" aria-labelledby=\"fp-name\">\n <button type=\"button\" class=\"fp-x\" data-exit autofocus aria-label=\"Закрыть карточку\"><svg aria-hidden=\"true\"><use href=\"#fpi-close\"/></svg></button>\n <div class=\"fp-pin\"><button type=\"button\" class=\"fp-peek\" hidden aria-label=\"Увеличить фото\"><span class=\"fp-mini\"></span><span class=\"fp-peek-name\"><b></b><small></small></span><svg aria-hidden=\"true\"><use href=\"#fpi-zoom\"/></svg></button></div>\n <div class=\"fp-sheet\">\n  <div class=\"fp-summary\">\n   <div class=\"fp-photo\"></div>\n   <div class=\"fp-info\">\n    <p class=\"fp-k\" id=\"fp-category\"></p><h2 id=\"fp-name\"></h2>\n    <p class=\"fp-cost\"><b></b><small></small></p>\n    <details class=\"fp-specs\"><summary>Характеристики</summary><dl></dl></details>\n    <div class=\"fp-inline\"><button type=\"button\" class=\"fp-quiet\" data-share><svg aria-hidden=\"true\"><use href=\"#fpi-link\"/></svg> Ссылка</button><a class=\"fp-quiet\" href=\"tel:+79168371959\"><svg aria-hidden=\"true\"><use href=\"#fpi-phone\"/></svg> Позвонить</a><button type=\"button\" class=\"fp-quiet\" data-talk><svg aria-hidden=\"true\"><use href=\"#fpi-chat\"/></svg> Написать</button></div>\n   </div>\n  </div>\n  <section id=\"fp-order\" aria-label=\"Варианты и количество\">\n   <h3>Комплектация</h3>\n   <div class=\"fp-row\"><div><p class=\"fp-muted\" id=\"fp-code\"></p><strong id=\"fp-selection\"></strong></div><button type=\"button\" id=\"fp-like\" aria-label=\"В избранное\" aria-pressed=\"false\"><svg aria-hidden=\"true\"><use href=\"#fpi-heart\"/></svg></button></div>\n   <div id=\"fp-options\"></div>\n   <div class=\"fp-row fp-count-row\">\n    <label for=\"fp-quantity\">Количество, шт.</label>\n    <div class=\"fp-stepper\">\n     <button type=\"button\" data-step=\"-1\" aria-label=\"Уменьшить количество\">−</button>\n     <input id=\"fp-quantity\" inputmode=\"numeric\" type=\"text\" autocomplete=\"off\" value=\"1\" aria-describedby=\"fp-error\">\n     <button type=\"button\" data-step=\"1\" aria-label=\"Увеличить количество\">+</button>\n    </div>\n   </div>\n   <p id=\"fp-error\" class=\"fp-alert\" role=\"alert\" hidden></p>\n   <div class=\"fp-quote\"><p></p><div class=\"fp-muted\"></div></div>\n   <div class=\"fp-inline\"><button type=\"button\" class=\"fp-quiet\" data-copy><svg aria-hidden=\"true\"><use href=\"#fpi-copy\"/></svg> Скопировать</button><button type=\"button\" class=\"fp-quiet\" data-discuss><svg aria-hidden=\"true\"><use href=\"#fpi-chat\"/></svg> Обсудить</button><button type=\"button\" class=\"fp-quiet\" data-cart><svg aria-hidden=\"true\"><use href=\"#fpi-bag\"/></svg> Корзина</button></div>\n   <div class=\"fp-buy\"><div aria-live=\"polite\"><small>Предварительно</small><strong>—</strong></div><button type=\"button\" class=\"fp-btn fp-gold\" data-buy><svg aria-hidden=\"true\"><use href=\"#fpi-bag\"/></svg> В корзину</button></div>\n  </section>\n </div>\n</dialog>\n<dialog id=\"fp-picker\" aria-labelledby=\"fp-pick-title\">\n <div class=\"fp-cap\"><button type=\"button\" class=\"fp-x\" data-exit autofocus aria-label=\"Закрыть выбор\"><svg aria-hidden=\"true\"><use href=\"#fpi-close\"/></svg></button><h3 id=\"fp-pick-title\"></h3></div>\n <div class=\"fp-find\">\n <input type=\"search\" aria-label=\"Поиск вариантов\" placeholder=\"Поиск вариантов\">\n <select data-k=\"group\" aria-label=\"Группа\"><option value=\"\">Все группы</option></select>\n <select data-k=\"color\" aria-label=\"Цвет\"><option value=\"\">Все цвета</option></select>\n <select data-k=\"series\" aria-label=\"Серия\"><option value=\"\">Все серии</option></select>\n <select id=\"fp-pick-sort\" aria-label=\"Сортировка вариантов\"></select>\n </div>\n <div class=\"fp-row\"><p id=\"fp-pick-count\" role=\"status\"></p><button class=\"fp-quiet\" type=\"button\" id=\"fp-clear\">Сбросить</button></div>\n <div id=\"fp-list\"></div>\n</dialog>\n<dialog id=\"fp-view\" aria-label=\"Фотографии комплектации\">\n <button type=\"button\" data-exit class=\"fp-x\" aria-label=\"Закрыть фото\" autofocus><svg aria-hidden=\"true\"><use href=\"#fpi-close\"/></svg></button>\n <button type=\"button\" data-roll=\"-1\" aria-label=\"Предыдущее фото\"><svg aria-hidden=\"true\"><use href=\"#fpi-next\"/></svg></button><button type=\"button\" data-roll=\"1\" aria-label=\"Следующее фото\"><svg aria-hidden=\"true\"><use href=\"#fpi-next\"/></svg></button><div class=\"fp-view-image\"></div>\n</dialog>\n<dialog id=\"fp-contact\" aria-labelledby=\"fp-contact-title\">\n <div class=\"fp-cap\"><button type=\"button\" class=\"fp-x\" data-exit aria-label=\"Закрыть контакты\" autofocus><svg aria-hidden=\"true\"><use href=\"#fpi-close\"/></svg></button><h3 id=\"fp-contact-title\">Чат с Александром</h3></div>\n <p class=\"fp-contact-name\"></p><p class=\"fp-muted\"></p>\n <a id=\"fp-tg\" target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://t.me/Van_Aleksandr_Z\">Telegram <svg aria-hidden=\"true\"><use href=\"#fpi-go\"/></svg></a>\n <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://max.ru/u/f9LHodD0cOJnULMDpP8cQ94MxKoKKh0OWurhBWiEcGwXCg6Bmn4XB3pjXRQ\">MAX <svg aria-hidden=\"true\"><use href=\"#fpi-go\"/></svg></a>\n <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://vk.ru/van.aleksandr\">ВКонтакте <svg aria-hidden=\"true\"><use href=\"#fpi-go\"/></svg></a>\n <a href=\"tel:+79168371959\">8 916 837-19-59 <svg aria-hidden=\"true\"><use href=\"#fpi-phone\"/></svg></a>\n <details><summary>Текст для сообщения</summary><textarea aria-label=\"Текст сообщения\" readonly></textarea></details>\n <button type=\"button\" class=\"fp-btn fp-dark\" data-copy><svg aria-hidden=\"true\"><use href=\"#fpi-copy\"/></svg> Скопировать текст</button>\n</dialog>\n<button type=\"button\" id=\"utdoors-left-up\" aria-label=\"Наверх\" hidden><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 19V5M5 12l7-7 7 7\"/></svg></button>\n</div>\n","@font-face{font-family: 'MDP Entry';font-style: normal;font-weight: 500;font-display: swap;src: url(https://fonts.gstatic.com/s/playfairdisplay/v40/nuFvD-vYSZviVYUb_rj3ij__anPXJzDwcbmjWBN2PKd3vUDQ.ttf) format('truetype')}\n#mdp-entrance-root{--ink:#110e09;--muted:#665d52;--line:#ded5c7;--ivory:#fffbf4;--h:\"MDP Entry\",Georgia,serif;--gold:#ffda8b;font:16px/1.45 Arial,\"DejaVu Sans\",sans-serif;color:var(--ink);background:var(--ivory);letter-spacing:normal;text-align:left;overflow-wrap:anywhere;-webkit-text-size-adjust:100%}\n.mdpen,.mdpen *{box-sizing:border-box}\n.mdpen [hidden],.mdpen dialog:not([open]){display:none!important}\n.mdpen :is(h1,h2,h3,p,fieldset){margin:0;padding:0;border:0}\n#mdp-entrance-root :is(a,button){padding:0;background:none;color:inherit;text-decoration:none!important;touch-action:manipulation;cursor:pointer;border:none;font:inherit}\n.mdpen :is(input,textarea,select){background:white;font:inherit;color:var(--ink);min-width:0;width:100%;border:1px solid var(--line);border-radius:13px;height:46px;padding:0 12px}\n.mdpen textarea{min-height:100px;padding:12px;resize:vertical}\n.mdpen select{cursor:pointer;white-space:nowrap;text-overflow:ellipsis}\n.mdpen :focus-visible{outline:3px solid #a17228;outline-offset:3px}\n.mdpen svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round;flex:none;display:block}\n#mdp-entrance-root :is(.fp-btn,.fp-quiet,.fp-saved,.fp-x,.fp-fav){display:inline-flex;align-items:center;justify-content:center;gap:10px;font:600 15px/1.25 Arial,\"DejaVu Sans\",sans-serif;min-height:44px;border-radius:60px}\n#mdp-entrance-root .fp-btn{min-height:50px;padding:12px 22px;transition:filter .2s,transform .2s}\n#mdp-entrance-root .fp-dark{color:white;background:var(--ink)}\n#mdp-entrance-root .fp-gold{background:linear-gradient(115deg,#ffe6a1,#efbf65 78%,#f7d583);color:#110e09}\n.mdpen .fp-wrap{width:min(1216px,90%);margin:auto;padding:clamp(40px,4.6vw,72px) 0 64px;scroll-margin-top:var(--mdp-header-height,94px)}\n.mdpen :is(.fp-top,.fp-tools,.fp-meta,.fp-pair,.fp-buy,.fp-inline){display:flex;align-items:center;justify-content:space-between;gap:12px}\n.mdpen .fp-k{display:flex;align-items:center;gap:10px;font:bold 11px/1.4 Arial,\"DejaVu Sans\",sans-serif;text-transform:uppercase;letter-spacing:.14em;color:#815614}\n.mdpen .fp-k:before{content:\"\";height:1px;width:32px;background:currentColor}\n.mdpen :is(h2,h3){font:500 clamp(40px,3.6vw,60px)/1.14 var(--h);letter-spacing:-.042em;margin-top:12px}\n.mdpen nav{display:flex;background:#f4ede0;padding:5px;border-radius:45px}\n#mdp-entrance-root nav a{display:flex;align-items:center;justify-content:center;gap:6px;min-height:44px;border-radius:50px;font-weight:bold;font-size:13px;padding:8px 18px}\n#mdp-entrance-root nav a[aria-current]{background:var(--ink);color:var(--gold)}\n.mdpen nav svg,.mdpen .fp-meta svg{width:15px;height:15px}\n.mdpen .fp-tools{display:grid;grid-template-columns:1.55fr 1.05fr 1fr 1.12fr 1.12fr auto;margin:32px 0 13px}\n.mdpen .fp-search{position:relative;display:block;min-width:0}\n.mdpen .fp-search svg{position:absolute;left:15px;top:15px;color:var(--muted)}\n.mdpen .fp-tools :is(select,input),#mdp-entrance-root .fp-saved{height:50px;border-radius:32px;padding:0 15px;font-size:15px}\n#mdp-entrance-root .fp-search input{padding-left:45px}\n#mdp-entrance-root .fp-saved{border:1px solid var(--line);background:white;gap:7px;min-width:74px}\n#mdp-entrance-root .fp-saved[aria-pressed=true]{color:var(--gold);background:var(--ink)}\n.mdpen .fp-meta{min-height:44px;margin-bottom:12px;color:var(--muted);font-size:14px}\n#mdp-entrance-root .fp-quiet{font-size:14px;color:#76490b;gap:6px}\n.mdpen #fp-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:36px 20px}\n.mdpen article{position:relative;display:flex;flex-direction:column;min-width:0}\n#mdp-entrance-root .fp-tile{position:relative;display:flex;flex-direction:column;text-align:left;flex:1;width:100%;border-radius:22px}\n#mdp-entrance-root .fp-fav{position:absolute;right:7px;top:4px;width:44px;background:#fffdf6de;color:#67461a}\n.mdpen [aria-pressed=true] svg{fill:currentColor}\n.mdpen .fp-series{color:#875812;font:bold 10px/1.4 Arial,\"DejaVu Sans\",sans-serif;letter-spacing:.14em;text-transform:uppercase;margin-top:18px}\n.mdpen .fp-name{font:500 clamp(17px,1.22vw,20px)/1.32 Arial,\"DejaVu Sans\",sans-serif;margin:6px 0 12px;text-wrap:pretty}\n.mdpen .fp-price{font-size:20px;font-weight:700;letter-spacing:-.025em;margin-top:auto}\n.mdpen .fp-cta{margin-top:14px;border:1px solid #c8ae81;display:flex;align-items:center;justify-content:center;gap:12px;min-height:46px;border-radius:60px;width:100%;font-size:14px;font-weight:600;transition:background .18s}\n.mdpen .fp-cta svg{width:17px}\n.mdpen .fp-empty{grid-column:1/-1;text-align:center;padding:56px 10px;font-size:18px}\n.mdpen .fp-tail{margin-top:40px;display:grid;justify-items:center;gap:10px;font-size:14px;color:var(--muted)}\n.mdpen .fp-tail a svg{transform:rotate(180deg)}\nhtml:has(#mdp-entrance-root dialog[open]){overflow:hidden!important}\n.mdpen dialog{position:fixed;inset:0;margin:auto;padding:0;max-width:none;max-height:92vh;max-height:92dvh;border:0;background:var(--ivory);color:inherit;border-radius:28px;overscroll-behavior:contain}\n.mdpen dialog::backdrop{background:#090704c7;backdrop-filter:blur(5px)}\n#mdp-entrance-root .fp-x{position:absolute;right:12px;top:12px;z-index:4;width:44px;background:#120d08;color:white;box-shadow:0 2px 14px #0002}\n#mdp-entrance-root .fp-hero{position:relative;display:block;height:clamp(485px,43vw,740px);background:#201710;isolation:isolate;overflow:hidden}\n#mdp-entrance-root .fp-hero img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 71%}\n#mdp-entrance-root .fp-hero:after{content:\"\";position:absolute;inset:0;background:linear-gradient(180deg,#0e0804a3,transparent 30%,transparent 53%,#130b04a8 74%,#0d0703ed)}\n#mdp-entrance-root .fp-intro{position:absolute;z-index:1;bottom:7.6%;left:0;right:0;text-align:center;padding:0 12px}\n#mdp-entrance-root .fp-intro p{font:500 clamp(24px,2.1vw,38px)/1.28 var(--h);letter-spacing:-.03em;color:#fff4db;text-shadow:0 2px 8px #170f08;margin:0 auto 22px}\n#mdp-entrance-root .fp-hero .fp-btn{display:inline-flex;position:static;transform:none;padding:0 26px;min-height:54px;gap:16px}\n#mdp-entrance-root .fp-hero:hover .fp-btn{filter:brightness(1.09)}\n#mdp-entrance-root .fp-wrap{scroll-margin-top:calc(var(--mdp-header-height,86px) + 6px)}\n#mdp-entrance-root .fp-top h2{font:500 clamp(40px,3.6vw,60px)/1.14 var(--h);letter-spacing:-.042em;margin-top:12px}\n#mdp-entrance-root .fp-top nav{display:grid;grid-template-columns:1fr 1.1fr;width:min(100%,274px)}\n#mdp-entrance-root .fp-top nav a{white-space:nowrap;padding-inline:6px}\n#mdp-entrance-root .fp-tools select{padding-inline:13px;font-size:14px}\n#mdp-entrance-root .fp-meta{gap:20px}\n#mdp-entrance-root #fp-count{margin-right:auto}\n#mdp-entrance-root #fp-sort{width:176px;height:44px;background:transparent;border:0;padding:0 6px;font-size:14px;color:var(--ink);font-weight:600}\n#mdp-entrance-root .fp-applied{margin:0 0 16px;font-size:13px;font-weight:600;color:#74470c;line-height:1.55}\n#mdp-entrance-root .fp-saved{padding-inline:8px}\n#mdp-entrance-root .fp-reset{flex-shrink:0}\n#mdp-entrance-root .fp-stage{position:relative;display:grid;place-items:center;isolation:isolate;overflow:hidden;width:100%;border-radius:22px;aspect-ratio:1;background:#eee7da}\n#mdp-entrance-root .fp-stage img{width:100%;height:100%;position:absolute;inset:0;object-fit:cover;filter:none;transition:transform .32s ease}\n#mdp-entrance-root .fp-tile:hover img{transform:scale(1.045)}\n#mdp-entrance-root .fp-fav{right:10px;top:10px;width:42px;height:42px;min-height:42px;color:#422906;background:#fffdf6f2;box-shadow:0 2px 12px #291b0f1a}\n#mdp-entrance-root .fp-fav[aria-pressed=true]{background:var(--ink);color:var(--gold)}\n#mdp-entrance-root .fp-stock{position:absolute;top:15px;left:13px;background:#fffaf0f0;border-radius:20px;display:inline-flex;font:600 12px/1.3 Arial,sans-serif;letter-spacing:0;padding:7px 11px;color:#513820;max-width:calc(100% - 70px)}\n#mdp-entrance-root .fp-stock:before{display:none}\n#mdp-entrance-root .fp-missing{display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:6px;padding:12px;width:100%;height:100%;font-size:13px;color:#796246;background:linear-gradient(130deg,#f7f0e2,#e8dfd1)}\n#mdp-entrance-root .fp-missing svg{width:29px;height:29px}\n#mdp-entrance-root .fp-series{line-height:1.4;min-height:1.4em}\n#mdp-entrance-root .fp-name{font-weight:600;line-height:1.28;min-height:2.56em;margin:6px 0 4px;max-width:100%}\n#mdp-entrance-root .fp-tone{font-size:14px;line-height:1.4;min-height:1.4em;color:#62584a;margin:0 0 12px}\n#mdp-entrance-root .fp-price{font-weight:700;white-space:nowrap}\n#mdp-entrance-root .fp-price small{font-size:.77em;font-weight:500;letter-spacing:0;color:#685d50}\n#mdp-entrance-root .fp-cta{width:calc(100% - 53px);margin-top:12px;white-space:nowrap}\n#mdp-entrance-root .fp-chat{position:absolute;right:0;bottom:0;height:46px;width:46px;border:1px solid #c8ae81;border-radius:50%;display:grid;place-items:center}\n#mdp-entrance-root .fp-chat:hover,#mdp-entrance-root .fp-fav:not([aria-pressed=true]):hover{background:#ffe5a7}\n#mdp-entrance-root .fp-page{display:flex;align-items:center;gap:12px}\n#mdp-entrance-root .fp-page button{min-height:46px;padding:0;width:46px}\n#mdp-entrance-root .fp-page button:disabled{opacity:.35;cursor:default}\n#mdp-entrance-root #fp-prev svg{transform:rotate(180deg)}\n#mdp-entrance-root #fp-page{border-radius:38px;font-size:15px;width:120px;padding:0 16px}\n#mdp-entrance-root dialog{scrollbar-width:thin}\n#mdp-entrance-root #fp-modal{width:min(1160px,96%)}\n#mdp-entrance-root .fp-sheet{display:grid;grid-template-columns:minmax(0,.92fr) minmax(0,1.08fr)}\n#mdp-entrance-root .fp-summary,#mdp-entrance-root #fp-order{padding:32px;max-height:92vh;max-height:92dvh;overflow:auto;scrollbar-width:thin;scroll-padding:84px 0 105px}\n#mdp-entrance-root #fp-order{padding-block:0}\n#mdp-entrance-root .fp-summary{background:#f6f0e5}\n#mdp-entrance-root .fp-photo{display:block;width:100%;position:relative;cursor:zoom-in;overflow:hidden;border-radius:20px;aspect-ratio:auto;background:#ede4d6;height:min(46vh,465px);min-height:215px}\n#mdp-entrance-root #fp-main,#mdp-entrance-root .fp-mini{display:block;position:relative;overflow:hidden}\n#mdp-entrance-root #fp-main{width:100%;height:100%}\n#mdp-entrance-root .fp-photo img,#mdp-entrance-root .fp-mini img,#mdp-entrance-root .fp-thumb img{display:block;position:static;inset:auto;object-fit:cover;width:100%;height:100%;filter:none}\n#mdp-entrance-root .fp-photo i{position:absolute;bottom:13px;right:13px;padding:11px;border-radius:50%;background:#fffcf4}\n#mdp-entrance-root .fp-thumbs{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}\n#mdp-entrance-root .fp-thumb{width:58px;height:58px;border:2px solid transparent;overflow:hidden;border-radius:11px}\n#mdp-entrance-root .fp-thumb[aria-pressed=true]{border-color:#a17228;padding:2px}\n#mdp-entrance-root .fp-info{padding-top:20px}\n#mdp-entrance-root #fp-name{font-size:clamp(25px,2.25vw,35px);margin:7px 0 10px}\n#mdp-entrance-root .fp-cost{display:flex;align-items:baseline;gap:6px;color:#695c4e;font-size:14px;margin:6px 0}\n#mdp-entrance-root .fp-cost b{color:var(--ink);font-size:23px}\n#mdp-entrance-root details{margin:13px 0;font-size:14px}\n#mdp-entrance-root summary{padding:9px 0;cursor:pointer;font-weight:600}\n#mdp-entrance-root dl{margin:5px 0}\n#mdp-entrance-root dl div{display:grid;grid-template-columns: .85fr 1.2fr;gap:10px;padding:9px 0;border-bottom:1px solid var(--line);font-size:13px}\n#mdp-entrance-root dt{color:#665d52}\n#mdp-entrance-root dd{margin:0}\n#mdp-entrance-root .fp-inline{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;margin:10px 0 0}\n#mdp-entrance-root .fp-inline .fp-quiet{padding:0;min-height:44px;width:100%;gap:5px;line-height:1.3;font-size:13px}\n#mdp-entrance-root .fp-inline svg{width:17px}\n#mdp-entrance-root #fp-order h3{display:flex;align-items:center;min-height:70px;margin:0 0 18px;position:sticky;top:0;background:var(--ivory);border-bottom:1px solid var(--line);z-index:3;padding:6px 48px 6px 0;font-size:clamp(25px,2.25vw,34px)}\n#mdp-entrance-root #fp-order label{display:flex;flex-direction:column;justify-content:flex-end;min-width:0;font:600 13px/1.32 Arial,sans-serif}\n#mdp-entrance-root #fp-order :is(input,select){display:block;font:400 15px Arial,sans-serif;margin:7px 0 0;padding-inline:10px}\n#mdp-entrance-root #fp-order [aria-invalid=true]{border-color:#a5391e;background:#fff8f4}\n#mdp-entrance-root .fp-alert{color:#932f1a;background:#ffe8dd}\n#mdp-entrance-root .fp-buy{position:sticky;bottom:0;padding:16px 0 calc(16px + env(safe-area-inset-bottom));background:var(--ivory);border-top:1px solid var(--line);margin-top:12px;gap:6px;z-index:2}\n#mdp-entrance-root .fp-buy strong{display:block;line-height:1.18;font-size:clamp(17px,2vw,24px)}\n#mdp-entrance-root .fp-buy small{display:block;color:var(--muted);margin-bottom:4px}\n#mdp-entrance-root .fp-buy button{flex:none}\n#mdp-entrance-root button:disabled{cursor:default;opacity:.5}\n#mdp-entrance-root #fp-contact{padding:0 32px 28px;width:min(440px,94%);scroll-padding-top:72px}\n#mdp-entrance-root .fp-cap{position:sticky;top:0;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:68px;background:var(--ivory);border-bottom:1px solid var(--line);margin-bottom:16px}\n#mdp-entrance-root .fp-cap .fp-x{position:static;order:1;flex:none}\n#mdp-entrance-root #fp-contact h3{margin:0;padding:0;font-size:clamp(22px,6.7vw,28px)}\n#mdp-entrance-root #fp-contact .fp-contact-name{font-size:14px;font-weight:bold;margin:0 0 8px}\n#mdp-entrance-root #fp-contact a{display:flex;align-items:center;justify-content:space-between;min-height:54px;border-bottom:1px solid var(--line)}\n#mdp-entrance-root #fp-contact .fp-btn{width:100%}\n#mdp-entrance-root #fp-view{background:#fffcf8;width:min(850px,95%)}\n#mdp-entrance-root .fp-view-image img{display:block;width:100%;height:90vh;height:90dvh;object-fit:contain}\n#mdp-entrance-root .fp-view-image .fp-missing{min-height:250px}\n#mdp-entrance-root .fp-toast{position:fixed;bottom:15vh;left:50%;transform:translateX(-50%);background:#100c05;color:white;padding:13px 22px;border-radius:20px;font-size:14px;width:max-content;max-width:90%;text-align:center;z-index:10;pointer-events:none}\n#mdp-entrance-root .fp-pin{position:sticky;top:0;height:0;z-index:4;pointer-events:none}\n#mdp-entrance-root .fp-peek{display:flex;width:100%;height:78px;align-items:center;text-align:left;gap:12px;padding:8px 18px;background:#fffaf2;box-shadow:0 3px 14px #2b1c0c18;border-bottom:1px solid var(--line);pointer-events:auto}\n#mdp-entrance-root .fp-mini{height:52px;width:52px;border-radius:10px;flex:none}\n#mdp-entrance-root .fp-peek-name{flex:1;min-width:0}\n#mdp-entrance-root .fp-peek b,#mdp-entrance-root .fp-peek small{display:block;white-space:nowrap;text-overflow:ellipsis;overflow:hidden}\n#mdp-entrance-root .fp-peek b{font-size:15px}\n#mdp-entrance-root .fp-peek small{margin-top:3px;font-size:12px;color:#665641}\n#mdp-entrance-root .fp-peek svg{width:16px;color:#946d32}\n#mdp-entrance-root #utdoors-left-up{display:flex;align-items:center;justify-content:center;position:fixed;z-index:3000;left:0;top:50%;transform:translateY(-50%);width:clamp(22px,4vw,48px);height:54px;background:#100e09;color:#ffda8b;border:1px solid #c8ae81;border-left:0;border-radius:0 35px 35px 0}\n#mdp-entrance-root #utdoors-left-up:hover{background:#704c1e}\nbody:has(dialog[open],[data-mdp-cart-modal].open,.t-popup_show) #mdp-entrance-root #utdoors-left-up{visibility:hidden;pointer-events:none}\n#mdp-entrance-root .fp-tile:hover .fp-cta,#mdp-entrance-root .fp-tile:focus-visible .fp-cta{background:#ffedc5}\n#mdp-entrance-root .fp-stage{flex:none}\n#mdp-entrance-root .fp-pin{width:46%;height:78px;margin-bottom:-78px}\n#mdp-entrance-root .fp-name,#mdp-entrance-root .fp-tone,#mdp-entrance-root .fp-series{overflow-wrap:anywhere;white-space:normal}\n#mdp-entrance-root .fp-tone{min-height:1.4em}\n#mdp-entrance-root .fp-saved span{font-variant-numeric:tabular-nums}\n#mdp-entrance-root .fp-contact-name{line-height:1.55}\n#mdp-entrance-root .fp-peek .fp-missing,#mdp-entrance-root .fp-thumbs .fp-missing{font-size:0;padding:0;gap:0}\n@media(min-width:1800px){\n #mdp-entrance-root .fp-hero{height:39vw}\n}\n@media(max-width:1110px){\n #mdp-entrance-root #fp-grid{grid-template-columns:repeat(3,minmax(0,1fr))}\n #mdp-entrance-root .fp-tools{gap:9px}\n #mdp-entrance-root .fp-tools select{padding-inline:7px;font-size:13px}\n #mdp-entrance-root .fp-search input{font-size:14px;padding-left:34px}\n #mdp-entrance-root .fp-search svg{left:10px;width:17px}\n #mdp-entrance-root .fp-summary,#mdp-entrance-root #fp-order{padding-inline:18px}\n #mdp-entrance-root .fp-inline .fp-quiet{flex-direction:column;min-height:56px}\n}\n@media(max-width:900px){\n #mdp-entrance-root .fp-tools{grid-template-columns:repeat(4,minmax(0,1fr))}\n #mdp-entrance-root .fp-search{grid-area:1/1/2/-1;margin-right:85px}\n #mdp-entrance-root .fp-saved{grid-area:1/-2/2/-1;justify-self:end}\n}\n@media(max-width:820px){\n #mdp-entrance-root .fp-wrap{width:min(92%,100% - 50px);padding:36px 0 42px}\n #mdp-entrance-root .fp-top h2{font-size:36px}\n #mdp-entrance-root #fp-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:26px 14px}\n #mdp-entrance-root #fp-modal{scroll-padding:0;max-height:96vh;max-height:96dvh;border-radius:22px}\n #mdp-entrance-root .fp-sheet{display:block}\n #mdp-entrance-root .fp-summary,#mdp-entrance-root #fp-order{max-height:none;overflow:visible}\n #mdp-entrance-root .fp-summary{padding:14px 14px 12px}\n #mdp-entrance-root .fp-photo{height:auto;min-height:0;aspect-ratio:1.24;max-height:52vh}\n #mdp-entrance-root .fp-info{padding-top:16px}\n #mdp-entrance-root .fp-thumbs{gap:6px}\n #mdp-entrance-root #fp-modal>.fp-x{position:sticky;float:right;top:11px;margin:10px 11px -54px 0;z-index:6}\n #mdp-entrance-root .fp-pin{width:100%;height:67px;margin-bottom:-67px;clear:none}\n #mdp-entrance-root .fp-peek{height:67px;padding:8px 68px 8px 14px;gap:10px}\n #mdp-entrance-root .fp-mini{height:44px;width:44px}\n #mdp-entrance-root #fp-order h3{position:static;font-size:25px;padding:8px 0 6px}\n #mdp-entrance-root #fp-order :is(input,select),#mdp-entrance-root textarea,#mdp-entrance-root .fp-tools :is(input,select){font-size:16px}\n #mdp-entrance-root #fp-order{padding-inline:14px}\n #mdp-entrance-root .fp-buy{padding:12px 0 max(12px,env(safe-area-inset-bottom))}\n #mdp-entrance-root .fp-buy button{padding:11px 16px;gap:8px;font-size:14px}\n #mdp-entrance-root .fp-buy strong{font-size:clamp(16px,4.6vw,23px)}\n #mdp-entrance-root .fp-buy small{font-size:12px}\n #mdp-entrance-root .fp-inline .fp-quiet{font-size:12px;gap:3px}\n #mdp-entrance-root .fp-inline svg{width:18px}\n #mdp-entrance-root #fp-contact{padding:0 18px 22px}\n #mdp-entrance-root #utdoors-left-up{width:24px;height:48px}\n}\n@media(max-width:720px){\n #mdp-entrance-root .fp-hero{height:clamp(490px,138vw,998px)}\n #mdp-entrance-root .fp-hero img{object-position:center 42%}\n #mdp-entrance-root .fp-hero:after{background:linear-gradient(#100a037a,transparent 30%,transparent 73%,#110b05da)}\n #mdp-entrance-root .fp-intro{bottom:4.7%}\n #mdp-entrance-root .fp-intro p,#mdp-entrance-root .fp-hero .fp-btn svg{display:none}\n #mdp-entrance-root .fp-hero .fp-btn{min-height:44px;padding:0 18px;background:transparent;color:#fff4d8;text-shadow:0 1px 5px #160f09;font-size:15px}\n #mdp-entrance-root .fp-top{align-items:flex-start;flex-direction:column;gap:20px}\n #mdp-entrance-root .fp-top nav{width:100%;grid-template-columns:1fr 1fr}\n #mdp-entrance-root .fp-top h2{font-size:clamp(30px,8.8vw,40px);margin-top:9px}\n #mdp-entrance-root .fp-k{font-size:10px;letter-spacing:.11em}\n #mdp-entrance-root .fp-tools{margin:18px 0 6px;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}\n #mdp-entrance-root .fp-tools select{padding-inline:10px;height:46px}\n #mdp-entrance-root .fp-meta{display:grid;grid-template-columns:1fr auto;gap:0 4px;margin-bottom:12px;font-size:13px}\n #mdp-entrance-root .fp-reset{grid-row:2;justify-self:start}\n #mdp-entrance-root #fp-sort{grid-area:1/2;width:151px;font-size:13px;padding:0}\n #mdp-entrance-root .fp-series{font-size:10px;letter-spacing:.075em;margin-top:12px;min-height:1.4em}\n #mdp-entrance-root .fp-stage{border-radius:16px}\n #mdp-entrance-root .fp-name{font-size:15px;min-height:2.56em;margin:4px 0}\n #mdp-entrance-root .fp-tone{font-size:13px;margin:0 0 8px}\n #mdp-entrance-root .fp-price{font-size:18px}\n #mdp-entrance-root .fp-stock{font-size:10px;top:10px;left:8px;padding:6px 8px;max-width:calc(100% - 55px)}\n #mdp-entrance-root .fp-fav{width:37px;height:37px;min-height:37px;right:6px;top:6px}\n #mdp-entrance-root .fp-fav svg{width:18px}\n #mdp-entrance-root .fp-chat{width:42px;height:44px}\n #mdp-entrance-root .fp-cta{width:calc(100% - 47px);gap:5px;font-size:13px;min-height:44px}\n #mdp-entrance-root .fp-tail{margin-top:28px}\n}\n@media(max-width:480px){\n #mdp-entrance-root #fp-grid{gap:24px 12px}\n #mdp-entrance-root .fp-cta svg{display:none}\n #mdp-entrance-root .fp-search input{font-size:16px}\n #mdp-entrance-root .fp-tools select{font-size:15px}\n #mdp-entrance-root .fp-price{font-size:17px}\n #mdp-entrance-root .fp-series{font-size:9.5px}\n #mdp-entrance-root #fp-order label{font-size:12px}\n #mdp-entrance-root #fp-order :is(input,select){padding-inline:8px}\n #mdp-entrance-root .fp-buy button{padding-inline:12px}\n #mdp-entrance-root .fp-buy strong{font-size:clamp(15px,4.3vw,20px)}\n}\n@media(max-width:375px){\n #mdp-entrance-root .fp-cta{font-size:12px}\n #mdp-entrance-root .fp-name{font-size:14px}\n #mdp-entrance-root .fp-tone{font-size:12px}\n #mdp-entrance-root .fp-buy button svg{display:none}\n #mdp-entrance-root #fp-order{padding-inline:12px}\n #mdp-entrance-root .fp-inline .fp-quiet{font-size:11.5px}\n}\n@media(prefers-reduced-motion:reduce){.mdpen *{transition:none!important}}\n\n#mdp-entrance-root .fp-cover{position:absolute;inset:0;display:block;overflow:hidden}\n\n#mdp-entrance-root .fp-tone{margin-top:auto}\n#mdp-entrance-root .fp-price{margin-top:0}\n#mdp-entrance-root .fp-thumb[hidden]{display:none!important}\n#mdp-entrance-root .fp-price small{font-size:14px}\n#mdp-entrance-root #fp-order :is([name],textarea,button,summary){scroll-margin-block:80px 105px}\n#mdp-entrance-root #fp-order .fp-buy button{scroll-margin:0}\n#mdp-entrance-root .fp-missing{font-size:12px}\n#mdp-entrance-root .fp-missing svg{width:22px}\n#mdp-entrance-root .fp-fav{border:1px solid #fff9}\n@media(max-width:720px){\n #mdp-entrance-root .fp-tone{font-size:12px}\n #mdp-entrance-root .fp-price small{font-size:12px}\n #mdp-entrance-root .fp-name{margin:4px 0 7px;text-wrap:balance}\n #mdp-entrance-root .fp-fav:after{content:\"\";position:absolute;inset:-4px}\n #mdp-entrance-root .fp-inline button,#mdp-entrance-root .fp-inline a{scroll-margin-block:82px 108px}\n #mdp-entrance-root .fp-stage{border-radius:15px}\n}\n@media(max-width:350px){\n #mdp-entrance-root .fp-tools select{font-size:13px}\n #mdp-entrance-root .fp-cta{font-size:11px;width:calc(100% - 43px)}\n #mdp-entrance-root .fp-chat{width:39px}\n}\n/* На устройствах без знака рубля в Arial подключаем запасной шрифт только для цен на этих страницах. */\nbody:has(#mdp-entrance-root) #mdp-cart-dialog :is(.mc-price,.mc-total,.mc-opts){font-family:Arial,Helvetica,\"DejaVu Sans\",sans-serif}\n/* Баннер и переключатели. Размеры сетки, отступы, шрифты и кнопки общие с другими каталогами. */\n#mdp-entrance-root .fp-hero img{object-position:center 45%}\n#mdp-entrance-root .fp-hero:after{background:linear-gradient(180deg,#1009038c,transparent 58%,#12090117 72%,#0d0703ce)}\n#mdp-entrance-root .fp-intro{bottom:6%}\n#mdp-entrance-root .fp-top{gap:20px}\n#mdp-entrance-root .fp-top nav{display:flex;width:auto;padding:5px;border-radius:40px;gap:2px;max-width:100%;flex-wrap:wrap}\n#mdp-entrance-root [data-category],#mdp-entrance-root [data-bundle]{padding:6px clamp(11px,1.1vw,19px);font-size:14px;min-height:44px;font-weight:600;line-height:1.2;border-radius:40px;display:grid;place-items:center;transition:background .18s ease,color .18s}\n#mdp-entrance-root [data-category][aria-pressed=true],#mdp-entrance-root [data-bundle][aria-pressed=true]{color:var(--gold);background:var(--ink)}\n#mdp-entrance-root .fp-hero .fp-btn{background:linear-gradient(115deg,#ffe6a1,#efbf65 78%,#f7d583);color:#110e09;text-shadow:none}\n#mdp-entrance-root .fp-hero .fp-btn svg{display:block}\n#mdp-entrance-root .fp-fine{text-align:center;color:var(--muted);font-size:13px;line-height:1.5;margin:26px auto 0}\n#mdp-entrance-root .fp-stage{background:#fff;border:1px solid #e8dfd2}\n#mdp-entrance-root .fp-stage img{width:88%;height:78%;left:6%;top:14%;object-fit:contain}\n#mdp-entrance-root .fp-stock{font:600 10.5px/1.2 Arial,sans-serif;letter-spacing:.035em;background:#f9f4e9;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block}\n#mdp-entrance-root .fp-name{display:-webkit-box;overflow:hidden;-webkit-line-clamp:3;-webkit-box-orient:vertical;min-height:3.84em;overflow-wrap:anywhere;line-height:1.28;margin-bottom:8px}\n#mdp-entrance-root .fp-tone{margin-top:auto;text-overflow:ellipsis;white-space:nowrap;max-width:100%;overflow:hidden}\n#mdp-entrance-root .fp-name,#mdp-entrance-root #fp-name{text-wrap:pretty}\n#mdp-entrance-root .fp-price{font-size:20px}\n#mdp-entrance-root .fp-price small{font-size:13px}\n#mdp-entrance-root .fp-price.ask{font-size:18px}\n#mdp-entrance-root .fp-photo,#mdp-entrance-root .fp-thumb,#mdp-entrance-root .fp-mini,#mdp-entrance-root #fp-view{background:#fff}\n#mdp-entrance-root .fp-photo img,#mdp-entrance-root .fp-thumb img,#mdp-entrance-root .fp-mini img{object-fit:contain}\n#mdp-entrance-root .fp-photo img{padding:10px}\n#mdp-entrance-root .fp-photo i{box-shadow:0 3px 12px #16090019}\n#mdp-entrance-root .fp-photo:disabled{opacity:1;cursor:default}\n#mdp-entrance-root .fp-view-image img{object-fit:contain}\n#mdp-entrance-root [data-roll]{position:absolute;z-index:1;top:50%;transform:translateY(-50%);width:46px;height:46px;background:#100b06d9;color:#fff4d8;display:grid;place-items:center;border-radius:50%}\n#mdp-entrance-root [data-roll=\"-1\"]{left:10px}\n#mdp-entrance-root [data-roll=\"-1\"] svg,#mdp-entrance-root #fp-back svg{transform:rotate(180deg)}\n#mdp-entrance-root [data-roll=\"1\"]{right:10px}\n#mdp-entrance-root .fp-summary{scroll-padding-bottom:40px}\n#mdp-entrance-root #fp-name{font:600 clamp(20px,1.65vw,27px)/1.26 Arial,\"DejaVu Sans\",sans-serif;letter-spacing:-.024em}\n#mdp-entrance-root .fp-cost{flex-wrap:wrap;margin:12px 0 0}\n#mdp-entrance-root .fp-cost small{font-size:14px}\n#mdp-entrance-root .fp-row{display:flex;align-items:center;justify-content:space-between;gap:10px}\n#mdp-entrance-root #fp-like{width:44px;height:44px;border:1px solid #c8ae81;display:grid;place-items:center;border-radius:50%;flex:none}\n#mdp-entrance-root #fp-like[aria-pressed=true]{background:#110e09;color:var(--gold)}\n#mdp-entrance-root #fp-selection{display:block;font-size:17px;margin-top:3px}\n#mdp-entrance-root #fp-options{margin:14px 0}\n#mdp-entrance-root .fp-options{display:flex;gap:7px;flex-wrap:wrap;max-height:232px;overflow:auto;scrollbar-width:thin;padding:3px}\n#mdp-entrance-root .fp-count-row{margin-top:16px;padding:14px 0;border-block:1px solid var(--line)}\n#mdp-entrance-root #fp-order .fp-count-row label{font-size:15px}\n#mdp-entrance-root .fp-stepper{display:flex;gap:2px;align-items:center;border-radius:50px;background:#fff;border:1px solid var(--line);padding:2px}\n#mdp-entrance-root .fp-stepper button{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;font-size:22px}\n#mdp-entrance-root #fp-order #fp-quantity{margin:0;width:64px;height:42px;text-align:center;padding:0;border:0;border-radius:14px;font-size:17px;font-weight:600}\n#mdp-entrance-root .fp-quote{border-radius:16px;background:#f6efe3;padding:16px;margin-top:15px}\n#mdp-entrance-root .fp-quote p{font-size:17px;font-weight:600;margin:0 0 6px}\n#mdp-entrance-root .fp-quote .fp-muted{font-size:13px;line-height:1.4}\n#mdp-entrance-root #fp-back{padding:0 4px}\n#mdp-entrance-root #fp-back svg{width:15px}\n#mdp-entrance-root #fp-order{display:flex;flex-direction:column;min-width:0}\n#mdp-entrance-root #fp-order>*{flex:none}\n#mdp-entrance-root .fp-buy{margin-top:auto;box-shadow:0 -6px 12px #28180206}\n#mdp-entrance-root #fp-order>.fp-inline{margin-bottom:12px}\n#mdp-entrance-root .fp-cta,#mdp-entrance-root .fp-chat{transition:background .2s,transform .2s}\n#mdp-entrance-root .fp-cta{margin-top:12px}\n#mdp-entrance-root .fp-cta span{font-size:16px}\n#mdp-entrance-root #fp-modal>.fp-x{z-index:6}\n#mdp-entrance-root .fp-pin{width:46%}\n#mdp-entrance-root .fp-mini .fp-missing,#mdp-entrance-root .fp-choice .fp-missing,#mdp-entrance-root .fp-relpic .fp-missing,#mdp-entrance-root .fp-thumb .fp-missing{font-size:0;padding:0;gap:0}\n#mdp-entrance-root .fp-stock{pointer-events:none}\n#mdp-entrance-root .fp-caption{font-size:13px}\n#mdp-entrance-root .fp-cover .fp-missing{padding-top:38px}\n#mdp-entrance-root .fp-buy strong{font-variant-numeric:tabular-nums}\n#mdp-entrance-root .fp-fav{box-shadow:0 2px 14px #48301024}\n#mdp-entrance-root details{margin:9px 0}\n#mdp-entrance-root summary{min-height:42px}\n#mdp-entrance-root .fp-options button{scroll-margin:10px}\n@media (hover:hover){\n #mdp-entrance-root [data-variant]:hover,#mdp-entrance-root #fp-like:not([aria-pressed=true]):hover,#mdp-entrance-root .fp-stepper button:enabled:hover,#mdp-entrance-root [data-category][aria-pressed=false]:hover,#mdp-entrance-root [data-bundle][aria-pressed=false]:hover{background:#ffe5a7}\n #mdp-entrance-root .fp-buy button:hover{filter:brightness(1.055)}\n}\n@media(prefers-reduced-motion:no-preference){\n .mdpen dialog[open]{animation:mdpEntryOpen .19s ease-out}\n .mdpen .fp-peek:not([hidden]){animation:mdpEntryOpen .15s ease-out}\n @keyframes mdpEntryOpen{from{opacity:.15;transform:translateY(7px)}to{opacity:1;transform:none}}\n}\n@media(max-width:1190px){\n #mdp-entrance-root .fp-top{flex-direction:column;align-items:flex-start}\n #mdp-entrance-root .fp-top nav{width:100%;display:grid;grid-template-columns:repeat(8,auto)}\n #mdp-entrance-root [data-category]{font-size:13px;padding:6px 8px}\n #mdp-entrance-root .fp-tools{margin-top:18px}\n}\n@media(max-width:900px){\n #mdp-entrance-root .fp-top nav{grid-template-columns:repeat(4,1fr);border-radius:25px}\n}\n@media(max-width:820px){\n #mdp-entrance-root .fp-pin{width:100%}\n #mdp-entrance-root #fp-order{display:block}\n #mdp-entrance-root .fp-summary{padding-bottom:10px}\n #mdp-entrance-root .fp-photo img{padding:14px}\n #mdp-entrance-root #fp-name{font-size:20px}\n #mdp-entrance-root .fp-buy{margin-top:12px}\n #mdp-entrance-root .fp-options{max-height:none;overflow:visible}\n #mdp-entrance-root [data-variant]{padding-right:10px}\n #mdp-entrance-root .fp-quote p{font-size:15px}\n}\n@media(max-width:720px){\n #mdp-entrance-root .fp-hero img{object-position:center 42%}\n #mdp-entrance-root .fp-top nav{border-radius:24px;padding:4px;gap:2px;grid-template-columns:repeat(4,minmax(0,1fr))}\n #mdp-entrance-root [data-category]{padding:5px 1px;line-height:1.15;font-size:12px;min-height:43px;overflow-wrap:normal}\n #mdp-entrance-root .fp-name{font-size:14px;-webkit-line-clamp:4;min-height:5.12em}\n #mdp-entrance-root .fp-price,#mdp-entrance-root .fp-price.ask{font-size:16px}\n #mdp-entrance-root .fp-price small{font-size:12px}\n #mdp-entrance-root .fp-tone{font-size:12px}\n #mdp-entrance-root .fp-stock{font-size:10px;max-width:calc(100% - 51px)}\n #mdp-entrance-root .fp-stage img{height:69%;top:25%;left:7%;width:86%}\n #mdp-entrance-root [data-bundle]{font-size:12px;padding:5px 10px}\n #mdp-entrance-root .fp-count-row{gap:5px}\n #mdp-entrance-root .fp-stepper button{width:42px}\n #mdp-entrance-root #fp-order #fp-quantity{width:55px}\n #mdp-entrance-root #fp-order .fp-count-row label{font-size:13px}\n #mdp-entrance-root .fp-quote{padding:14px}\n #mdp-entrance-root .fp-hero .fp-btn{min-height:46px}\n #mdp-entrance-root .fp-buy strong{font-size:17px}\n}\n@media(max-width:399px){\n #mdp-entrance-root [data-category]{font-size:11px}\n #mdp-entrance-root .fp-stock{font-size:9px;padding-inline:6px}\n #mdp-entrance-root .fp-name{font-size:13px}\n #mdp-entrance-root .fp-buy button svg{display:none}\n}\n@media(max-width:355px){\n #mdp-entrance-root [data-category]{font-size:10px}\n #mdp-entrance-root .fp-cta{font-size:11px}\n #mdp-entrance-root .fp-price{font-size:15px}\n}\n\n@media(max-width:720px){\n #mdp-entrance-root .fp-stage img{width:93%;height:74%;left:3.5%;top:23%}\n #mdp-entrance-root .fp-top h2{line-height:1.04}\n #mdp-entrance-root #fp-search{padding-right:7px}\n}\n@media(max-width:820px){\n #mdp-entrance-root #fp-order{display:contents}\n #mdp-entrance-root #fp-order>*{margin-inline:14px}\n #mdp-entrance-root #fp-order>.fp-buy{margin-inline:0;padding-inline:14px}\n #mdp-entrance-root #fp-order>#fp-back{margin-block:4px 12px}\n}\n#mdp-entrance-root .fp-buy strong{overflow-wrap:normal}\n#mdp-entrance-root .fp-buy{min-height:74px}\n#mdp-entrance-root .fp-alert{padding:10px 12px;border-radius:12px;font-size:13px;margin-top:12px}\n@media(max-width:820px){\n #mdp-entrance-root #fp-order>h3{margin-inline:14px}\n #mdp-entrance-root #fp-order .fp-buy strong{font-size:clamp(15px,4.35vw,19px)}\n #mdp-entrance-root #fp-order .fp-buy{overflow-wrap:anywhere}\n}\n/* Сетка входных дверей и навигация между фабриками */\n#mdp-entrance-root .fp-hidden{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}\n#mdp-entrance-root .fp-hero img{object-position:center 50%}\n#mdp-entrance-root .fp-hero:after{background:linear-gradient(180deg,#10090378,transparent 30%,transparent 62%,#120901ad 87%,#0d0703eb)}\n#mdp-entrance-root .fp-intro{bottom:4.7%}\n#mdp-entrance-root .fp-top nav{display:grid;grid-template-columns:repeat(4,auto);width:auto;gap:4px}\n#mdp-entrance-root .fp-top nav a{padding:9px 18px;font-size:13px;font-weight:600;transition:background .18s}\n#mdp-entrance-root nav a:not([aria-current]):hover{background:#ffdf9a}\n#mdp-entrance-root #fp-categories{display:flex;flex-wrap:wrap;gap:8px;margin:26px 0 0}\n#mdp-entrance-root [data-category]{border:1px solid #d5be96;padding:8px 18px}\n#mdp-entrance-root [data-category][aria-pressed=true]{border-color:var(--ink)}\n#mdp-entrance-root .fp-tools{display:flex;gap:10px;margin-top:18px}\n#mdp-entrance-root .fp-tools select{flex:1;min-width:0;max-width:290px}\n#mdp-entrance-root .fp-search{flex:2}\n#mdp-entrance-root .fp-stage{aspect-ratio:.86;background:#fff}\n#mdp-entrance-root .fp-stage img{width:93%;height:90%;top:5%;left:3.5%}\n#mdp-entrance-root .fp-series{max-width:100%;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}\n#mdp-entrance-root .fp-name{min-height:2.56em;-webkit-line-clamp:3}\n#mdp-entrance-root .fp-tone{white-space:normal;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;min-height:1.4em}\n#mdp-entrance-root #fp-modal .fp-photo{display:flex;align-items:stretch;gap:5px;background:none;border-radius:0}\n#mdp-entrance-root .fp-photo .fp-side{display:flex;flex:1;min-width:0;align-items:center;flex-direction:column;border:1px solid var(--line);border-radius:18px;overflow:hidden;background:white;cursor:zoom-in}\n#mdp-entrance-root .fp-side span{width:100%;min-height:0;flex:1;display:grid;place-items:center;position:relative}\n#mdp-entrance-root .fp-side img{position:absolute;inset:0;height:100%;width:100%;object-fit:contain;padding:12px 6px 0}\n#mdp-entrance-root .fp-side b{display:flex;align-items:center;justify-content:center;gap:6px;min-height:42px;width:100%;font-size:13px;line-height:1.25;color:#634513}\n#mdp-entrance-root .fp-side:has(span>svg:only-child){border:1px dashed #bb9354;background:#fff9eb;cursor:pointer}\n#mdp-entrance-root .fp-side span>svg:only-child{width:46px;height:46px;border-radius:50%;background:#ffda8b;padding:12px}\n#mdp-entrance-root .fp-side b svg{width:15px;height:15px;flex-shrink:0}\n#mdp-entrance-root .fp-mini{display:flex;gap:2px;justify-content:center;flex:none;width:60px}\n#mdp-entrance-root .fp-mini img{flex:1;min-width:0;max-width:100%;height:100%;object-fit:contain}\n#mdp-entrance-root .fp-peek .fp-mini .fp-missing{flex:1;min-width:0}\n#mdp-entrance-root dl .fp-long{grid-template-columns:1fr}\n#mdp-entrance-root .fp-muted{font-size:13px;color:var(--muted);line-height:1.5}\n#mdp-entrance-root .fp-specs dl{line-height:1.55}\n#mdp-entrance-root #fp-options{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:start}\n#mdp-entrance-root #fp-options :is(.fp-field,fieldset),#mdp-entrance-root #fp-options>label:last-child:nth-child(odd){grid-column:1/-1}\n#mdp-entrance-root #fp-options label{line-height:1.35;font-size:14px}\n#mdp-entrance-root #fp-options select{border-radius:15px;padding-inline:12px}\n#mdp-entrance-root .fp-field{border:1px solid var(--line);border-radius:18px;padding:8px 13px;background:#fff}\n#mdp-entrance-root .fp-field:has(.fp-required){background:#fff3d5;border-color:#c49b4e}\n#mdp-entrance-root .fp-field:has([data-pick]):hover{border-color:#b28035}\n#mdp-entrance-root .fp-field .fp-row{gap:12px;align-items:center}\n#mdp-entrance-root .fp-field div.fp-fixed,#mdp-entrance-root [data-pick]{display:flex;align-items:center;gap:9px;justify-content:space-between;text-align:left;flex:1;min-width:0;min-height:52px;padding:3px 0;font-size:15px}\n#mdp-entrance-root .fp-field :is(b,small,em){display:block;font-style:normal}\n#mdp-entrance-root .fp-field small{color:#7b5314;font-weight:600;font-size:12px;margin-bottom:3px}\n#mdp-entrance-root .fp-field em{font-size:14px;margin-top:3px}\n#mdp-entrance-root [data-pick] svg{width:28px;height:28px;padding:5px;border-radius:50%;background:#f9f0e2;flex:none}\n#mdp-entrance-root [data-pick].fp-required svg{background:#ffda8b}\n#mdp-entrance-root .fp-field .fp-muted{margin:4px 0}\n#mdp-entrance-root .fp-component{display:flex;gap:3px;cursor:zoom-in;max-width:27%;min-width:46px}\n#mdp-entrance-root .fp-component img{width:58px;min-width:0;height:78px;object-fit:contain}\n#mdp-entrance-root .fp-component .fp-missing{font-size:0;padding:4px}\n#mdp-entrance-root fieldset{min-width:0}\n#mdp-entrance-root legend{font-weight:bold;font-size:15px;padding:10px 0 5px}\n#mdp-entrance-root #fp-order label.fp-check{display:grid;grid-template-columns:21px 1fr auto;align-items:center;gap:9px;min-height:48px;cursor:pointer;font-weight:400;padding:8px 0}\n#mdp-entrance-root #fp-order .fp-check input{width:20px;height:20px;margin:0;padding:0;accent-color:#765019}\n#mdp-entrance-root .fp-check b{font-size:13px;white-space:nowrap}\n#mdp-entrance-root [data-buy]{min-height:48px}\n#mdp-entrance-root #fp-picker{width:min(980px,96%);padding:0 24px 24px;scroll-padding-top:85px}\n#mdp-entrance-root #fp-pick-title{font-size:clamp(23px,3vw,34px);line-height:1.1;margin:0}\n#mdp-entrance-root .fp-find{display:flex;flex-wrap:wrap;gap:9px}\n#mdp-entrance-root .fp-find :is(input,select){border-radius:26px;height:45px;padding:0 12px;flex:1 1 152px;font-size:14px}\n#mdp-entrance-root .fp-find input{flex:1.5 1 185px}\n#mdp-entrance-root #fp-pick-count{color:#695a48;font-size:14px}\n#mdp-entrance-root #fp-list{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}\n#mdp-entrance-root .fp-choice-card{display:flex;flex-direction:column;min-width:0;border-radius:18px;border:1px solid var(--line);background:#fff;overflow:hidden}\n#mdp-entrance-root .fp-choice-card.picked{box-shadow:0 0 0 1px #a5752b;border-color:#a5752b;background:#fffaed}\n#mdp-entrance-root [data-zoom]{position:relative;display:flex;justify-content:center;gap:6px;height:222px;align-items:center;padding:11px;cursor:zoom-in}\n#mdp-entrance-root [data-zoom] img{flex:1;min-width:0;height:100%;object-fit:contain}\n#mdp-entrance-root [data-zoom]>svg{background:#fffdf6de;color:#67461a;position:absolute;bottom:6px;right:5px;padding:7px;width:35px;height:35px;border-radius:50%}\n#mdp-entrance-root [data-choose]{flex:1;display:flex;flex-direction:column;text-align:left;gap:4px;padding:12px;font-size:15px;line-height:1.35}\n#mdp-entrance-root [data-choose] small{font-size:13px;color:var(--muted)}\n#mdp-entrance-root [data-choose] strong{display:block;margin-top:auto;padding-top:8px}\n#mdp-entrance-root [data-choose] span{display:grid;place-items:center;border:1px solid #c8ae81;border-radius:25px;min-height:44px;width:100%;margin-top:5px;font-weight:600;font-size:14px}\n#mdp-entrance-root [data-choose]:hover span{background:#ffdf9a}\n#mdp-entrance-root .picked [data-choose] span{background:var(--ink);color:var(--gold)}\n@media(max-width:1190px){\n #mdp-entrance-root .fp-top nav{width:100%;grid-template-columns:repeat(4,minmax(0,1fr))}\n #mdp-entrance-root .fp-top nav a{padding-inline:6px}\n}\n@media(max-width:900px){\n #mdp-entrance-root .fp-tools{display:grid;grid-template-columns:minmax(0,1fr) auto}\n #mdp-entrance-root .fp-search{margin:0;grid-area:1/1}\n #mdp-entrance-root .fp-tools select{grid-column:1/-1;max-width:none}\n #mdp-entrance-root .fp-saved{grid-area:1/2}\n #mdp-entrance-root #fp-list{grid-template-columns:repeat(3,minmax(0,1fr))}\n}\n@media(max-width:820px){\n #mdp-entrance-root .fp-top nav{grid-template-columns:repeat(2,minmax(0,1fr));gap:2px;border-radius:28px}\n #mdp-entrance-root .fp-top nav a{padding:7px 3px;font-size:12px}\n #mdp-entrance-root #fp-categories{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-top:15px}\n #mdp-entrance-root [data-category]{min-height:44px;padding:5px 6px;font-size:12px}\n #mdp-entrance-root [data-category]:last-child:nth-child(odd){grid-column:1/-1}\n #mdp-entrance-root #fp-options :is(label,fieldset){min-width:0}\n #mdp-entrance-root #fp-picker{padding:0 12px 18px;width:96%}\n #mdp-entrance-root .fp-find :is(input,select){font-size:16px;flex-basis:125px}\n #mdp-entrance-root .fp-find input{flex-basis:100%}\n #mdp-entrance-root .fp-hero .fp-btn{font-size:14px}\n #mdp-entrance-root .fp-photo .fp-side{border-radius:14px}\n #mdp-entrance-root .fp-side b{font-size:12px;gap:3px}\n #mdp-entrance-root .fp-side img{padding:14px 3px 0}\n #mdp-entrance-root .fp-side span>.fp-missing{font-size:11px}\n #mdp-entrance-root #fp-modal .fp-photo{height:clamp(225px,76vw,414px);aspect-ratio:auto}\n #mdp-entrance-root .fp-field{padding:8px 10px}\n #mdp-entrance-root #fp-options{gap:9px}\n #mdp-entrance-root .fp-field div.fp-fixed,#mdp-entrance-root [data-pick]{font-size:14px}\n #mdp-entrance-root #fp-order .fp-check{font-size:13px}\n #mdp-entrance-root .fp-buy strong{font-size:16px}\n}\n@media(max-width:640px){\n #mdp-entrance-root #fp-list{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}\n #mdp-entrance-root [data-zoom]{height:185px}\n #mdp-entrance-root [data-choose]{font-size:14px;padding:10px}\n #mdp-entrance-root [data-choose] small{font-size:12px}\n #mdp-entrance-root .fp-series{font-size:9px}\n #mdp-entrance-root .fp-tone{font-size:12px}\n #mdp-entrance-root .fp-stage{aspect-ratio:.75}\n #mdp-entrance-root .fp-stage img{width:90%;height:86%;top:7%;left:5%}\n #mdp-entrance-root .fp-name{min-height:3.84em;-webkit-line-clamp:4}\n #mdp-entrance-root .fp-hero img{object-position:center 46%}\n #mdp-entrance-root .fp-hero:after{background:linear-gradient(180deg,#1009034f,transparent 32%,transparent 79%,#0d0703eb)}\n}\n@media (max-width:380px){\n #mdp-entrance-root .fp-top nav a{font-size:11px}\n #mdp-entrance-root .fp-field .fp-row{gap:6px}\n #mdp-entrance-root .fp-side b{font-size:11px}\n #mdp-entrance-root .fp-check b{font-size:12px}\n #mdp-entrance-root #fp-order .fp-buy button{padding-inline:10px;font-size:13px}\n}\n\n/* На снимках уже есть логотипы и стрелки. Оставляем место под фиксированную шапку. */\n@media(min-width:721px){\n #mdp-entrance[data-page=\"vh-utdoors\"] .fp-hero img{object-position:center 25%;transform:scale(1.13);transform-origin:center 25%}\n #mdp-entrance[data-page=\"vh-utdoors\"] .fp-hero:after{background:linear-gradient(180deg,#10090378,transparent 30%,transparent 65%,#0d0703 84%)}\n}\n@media(max-width:720px){\n #mdp-entrance-root .fp-hero img{object-position:center 36%}\n #mdp-entrance-root .fp-hero:after{background:linear-gradient(#10090356,transparent 35%,transparent 77%,#100903 87%)}\n #mdp-entrance-root .fp-hero .fp-btn{min-height:48px}\n #mdp-entrance[data-page=\"vandraft\"] .fp-hero img{object-position:center 10%}\n #mdp-entrance-root .fp-name{min-height:0}\n #mdp-entrance-root .fp-tone{margin-top:0;margin-bottom:8px}\n #mdp-entrance-root .fp-price{margin-top:auto}\n}\n#mdp-entrance-root .fp-specs a{font-size:14px;min-height:44px}\n#mdp-entrance-root .fp-find select{min-width:0}\n/* Live heading also serves as the fallback while a banner is loading. */\n#mdp-entrance-root .fp-hero-title{position:absolute;inset:50% 5% auto;transform:translateY(-50%);z-index:1;text-align:center;color:#ffda8b;font:500 clamp(32px,5vw,86px)/1.07 var(--h);letter-spacing:-.03em}\n#mdp-entrance[data-page=\"cmdoors\"] .fp-hero-title{text-align:left;left:max(5%,(100% - 1216px)/2);top:52%;right:auto;font-size:clamp(46px,6.1vw,106px);text-shadow:0 2px 20px #160f09a6}\n#mdp-entrance[data-page=\"cmdoors\"] .fp-hero-title span{display:flex;align-items:center;gap:12px;color:#ffdf9a;font:bold 12px/1.5 Arial,sans-serif;letter-spacing:.18em;text-transform:uppercase;margin-bottom:16px}\n#mdp-entrance[data-page=\"cmdoors\"] .fp-hero-title span:before{content:\"\";width:38px;height:1px;background:currentColor}\n#mdp-entrance[data-page=\"cmdoors\"] .fp-hero-title strong{display:block;max-width:6em;color:#fff9ed;font:inherit;line-height:1.04}\n#mdp-entrance[data-page=\"cmdoors\"] .fp-hero:after{background:linear-gradient(90deg,#0f0905de,#100c078a 38%,transparent 66%),linear-gradient(180deg,#1009038c,transparent 32%,transparent 57%,#0d0703ce)}\n#mdp-entrance[data-page=\"cmdoors\"] .fp-hero img{object-position:center 55%}\n@media(max-width:720px){\n #mdp-entrance[data-page=\"cmdoors\"] .fp-hero img{object-position:70% 50%}\n #mdp-entrance[data-page=\"cmdoors\"] .fp-hero:after{background:linear-gradient(180deg,#10090391,transparent 35%,#110c0666 54%,#100903d9 78%,#100903)}\n #mdp-entrance[data-page=\"cmdoors\"] .fp-hero-title{top:auto;bottom:calc(4.7% + 70px);left:0;right:0;text-align:center;transform:none;font-size:11.4vw}\n #mdp-entrance[data-page=\"cmdoors\"] .fp-hero-title strong{margin:auto}\n #mdp-entrance[data-page=\"cmdoors\"] .fp-hero-title span{justify-content:center;margin-bottom:10px;font-size:10px}\n #mdp-entrance[data-page=\"cmdoors\"] .fp-hero-title span:after{content:\"\";width:38px;height:1px;background:currentColor}\n}\n\n/* Store controls — generated by tools/catalog_style.py */\n#mdp-entrance-root .fp-wrap{width:min(1216px,90%);scroll-margin-top:calc(var(--mdp-header-height,86px) + 10px)}\n#mdp-entrance-root :is(button,a,input,select,textarea,summary):focus-visible{outline:3px solid #aa6700;outline-offset:3px;box-shadow:0 0 0 4px #fff}\n#mdp-entrance-root svg{stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}\n#mdp-entrance-root .fp-hero .fp-btn{min-height:54px;padding:0 26px;gap:14px;border-radius:48px;font:600 15px/1.25 Arial,\"DejaVu Sans\",sans-serif;background:linear-gradient(115deg,#ffe6a1,#efbf65 78%,#f7d583);color:#110e09;text-shadow:none}\n#mdp-entrance-root .fp-hero .fp-btn svg{display:block;width:20px;height:20px}\n#mdp-entrance-root .fp-tools :is(input[type=search],select),#mdp-entrance-root .fp-tools .fp-saved{height:50px;border-radius:32px}\n#mdp-entrance-root .fp-tools select{font-size:14px}\n#mdp-entrance-root .fp-top nav a[aria-current=page],#mdp-entrance-root .fp-saved[aria-pressed=true]{background:#110e09;color:#ffda8b}\n#mdp-entrance-root #fp-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:36px 20px;--title-h:53px;--row:89px;--series:32px;--price:29px;--action:56px}\n#mdp-entrance-root #fp-grid .fp-tile{display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto var(--series) var(--title-h) calc(var(--row) - var(--title-h)) var(--price) var(--action);align-items:start;gap:0;align-content:start;min-width:0;width:100%;border-radius:22px;text-align:left}\n#mdp-entrance-root #fp-grid .fp-stage{width:100%;aspect-ratio:1/1.2;border-radius:22px;min-height:0}\n#mdp-entrance-root #fp-grid .fp-stage img{transition:transform .32s ease}\n#mdp-entrance-root #fp-grid .fp-fav{width:44px;height:44px;min-height:44px;top:4px;right:7px;display:grid;place-items:center;padding:0;border:0;border-radius:50%;background:#fffdf6ed;color:#67461a;box-shadow:0 2px 12px #291b0f12;transition:background .2s,color .2s}\n#mdp-entrance-root #fp-grid .fp-fav:after{inset:0}\n#mdp-entrance-root #fp-grid .fp-fav[aria-pressed=true]{background:#110e09;color:#ffda8b}\n#mdp-entrance-root #fp-grid .fp-fav[aria-pressed=true] svg{fill:currentColor}\n#mdp-entrance-root #fp-grid :is(.fp-fav,.fp-chat) svg{width:20px;height:20px;pointer-events:none}\n#mdp-entrance-root #fp-grid .fp-series{color:#875812;font:bold 10px/1.4 Arial,\"DejaVu Sans\",sans-serif;letter-spacing:.14em;text-transform:uppercase;align-self:end;margin:0;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#mdp-entrance-root #fp-grid :is(.fp-name,.fp-tone){min-height:0;min-width:0;margin:0;overflow:hidden;overflow-wrap:anywhere;white-space:normal;display:-webkit-box;-webkit-box-orient:vertical;max-height:100%}\n#mdp-entrance-root #fp-grid .fp-name{font:600 17px/1.25 Arial,\"DejaVu Sans\",sans-serif;letter-spacing:-.02em;padding-top:6px;-webkit-line-clamp:2}\n#mdp-entrance-root #fp-grid .fp-tone{font:400 13px/1.29 Arial,\"DejaVu Sans\",sans-serif;color:#62584a;-webkit-line-clamp:2}\n#mdp-entrance-root #fp-grid .fp-price{font:700 20px/var(--price) Arial,\"DejaVu Sans\",sans-serif;letter-spacing:-.025em;white-space:nowrap;margin:0}\n#mdp-entrance-root #fp-grid .fp-price.ask{font-size:17px}\n#mdp-entrance-root #fp-grid .fp-cta{margin:0;align-self:end;min-height:46px;width:calc(100% - 53px);border:1px solid #c8ae81;border-radius:60px;gap:12px;font:600 14px/1.25 Arial,\"DejaVu Sans\",sans-serif;transition:background .2s}\n#mdp-entrance-root #fp-grid .fp-cta svg{display:block;width:17px;height:17px}\n#mdp-entrance-root #fp-grid .fp-chat{width:46px;height:46px;border:1px solid #c8ae81;border-radius:50%;transition:background .2s}\n#mdp-entrance-root .fp-page{gap:12px}\n#mdp-entrance-root .fp-page button{min-height:46px;height:46px;width:46px;border-radius:50%;padding:0}\n#mdp-entrance-root .fp-page :disabled{opacity:.35;cursor:default}\n#mdp-entrance-root .fp-page select{width:120px;height:46px;border-radius:32px;font-size:15px}\n#mdp-entrance-root dialog{border-radius:28px;overscroll-behavior:contain}\n#mdp-entrance-root dialog::backdrop{background:#0b0804bf;backdrop-filter:blur(6px)}\n#mdp-entrance-root dialog .fp-x{height:44px;min-height:44px;width:44px;border-radius:50%;background:#120d08;color:white;display:grid;place-items:center;padding:0}\n#mdp-entrance-root dialog .fp-x svg{width:20px;height:20px}\n#mdp-entrance-root dialog .fp-inline .fp-quiet{min-height:44px;border-radius:40px}\n#mdp-entrance-root dialog [data-buy]{min-height:50px;border-radius:48px}\n#mdp-entrance-root #fp-grid .fp-tile:focus-visible .fp-cta{background:#ffedc5}\n@media (hover:hover){\n #mdp-entrance-root #fp-grid .fp-tile:hover .fp-cta,#mdp-entrance-root #fp-grid :is(.fp-fav:not([aria-pressed=true]),.fp-chat):hover{background:#ffe5a7}\n #mdp-entrance-root #fp-grid .fp-tile:hover .fp-stage img{transform:scale(1.035)}\n #mdp-entrance-root :is(.fp-btn,.fp-x):not(:disabled):hover{filter:brightness(1.1)}\n}\n@media(max-width:1110px){\n #mdp-entrance-root .fp-wrap{width:91%}\n #mdp-entrance-root #fp-grid{grid-template-columns:repeat(3,minmax(0,1fr))}\n}\n@media(max-width:820px){\n #mdp-entrance-root #fp-grid{grid-template-columns:repeat(2,minmax(0,1fr))}\n #mdp-entrance-root dialog{border-radius:22px}\n}\n@media(max-width:720px){\n #mdp-entrance-root .fp-wrap{width:90%;padding-top:22px}\n #mdp-entrance-root .fp-hero .fp-btn{min-height:48px;gap:10px;font-size:14px;padding:0 18px}\n #mdp-entrance-root .fp-tools :is(input[type=search],select),#mdp-entrance-root .fp-tools .fp-saved{height:46px}\n #mdp-entrance-root #fp-grid{gap:26px 13px;--series:27px;--title-h:60px;--row:91px;--price:24px;--action:51px}\n #mdp-entrance-root #fp-grid .fp-stage{aspect-ratio:1/1.52;border-radius:17px}\n #mdp-entrance-root #fp-grid .fp-fav{right:1px;top:1px;background:#fffdf6da}\n #mdp-entrance-root #fp-grid :is(.fp-fav,.fp-chat) svg{width:18px;height:18px}\n #mdp-entrance-root #fp-grid .fp-stock{max-width:calc(100% - 54px);left:8px;font-size:10px;letter-spacing:0}\n #mdp-entrance-root #fp-grid .fp-series{font-size:9px;letter-spacing:.08em}\n #mdp-entrance-root #fp-grid .fp-name{font-size:14px;letter-spacing:-.018em;line-height:1.25;-webkit-line-clamp:3}\n #mdp-entrance-root #fp-grid .fp-tone{font-size:12px;line-height:1.28;-webkit-line-clamp:2}\n #mdp-entrance-root #fp-grid .fp-price{font-size:clamp(15px,4.2vw,17px)}\n #mdp-entrance-root #fp-grid .fp-price.ask{font-size:15px}\n #mdp-entrance-root #fp-grid .fp-cta{width:calc(100% - 49px);min-height:44px;gap:4px;font-size:12px}\n #mdp-entrance-root #fp-grid .fp-chat{width:44px;height:44px}\n #mdp-entrance-root .fp-page{gap:8px}\n #mdp-entrance-root .fp-page button{min-height:44px;height:44px;width:44px}\n #mdp-entrance-root dialog .fp-inline .fp-quiet{font-size:12px;gap:4px}\n #mdp-entrance-root dialog [data-buy]{min-height:46px}\n}\n@media(max-width:420px){#mdp-entrance-root #fp-grid .fp-cta svg{display:none}}\n@media(max-width:355px){#mdp-entrance-root #fp-grid .fp-cta{font-size:11px}}\n@media(prefers-reduced-motion:reduce){\n #mdp-entrance-root *{transition:none!important;animation:none!important}\n #mdp-entrance-root #fp-grid .fp-tile:hover .fp-stage img{transform:none}\n}\n#mdp-entrance-root :is(button,a,summary){-webkit-tap-highlight-color:rgba(193,143,54,.16)}\n#mdp-entrance-root dialog .fp-info h2:is(#fp-modal-name,#fp-name){font:500 clamp(26px,2.25vw,35px)/1.16 var(--h);letter-spacing:-.032em;overflow-wrap:anywhere;margin:8px 0 10px}\n#mdp-entrance-root dialog .fp-inline .fp-quiet svg{width:17px;height:17px}\n@media(max-width:820px){\n #mdp-entrance-root dialog .fp-info h2:is(#fp-modal-name,#fp-name){font-size:clamp(22px,6.2vw,28px)}\n #mdp-entrance-root dialog .fp-inline .fp-quiet svg{width:15px;height:15px}\n}\n\n",".fp-hero");
   $('#fp-title').textContent=pages[slug];
   $('.fp-top nav').innerHTML=Object.entries(pages).map(([k,name])=>'<a href="https://magazin-dveri-i-pola.ru/'+k+'" data-door-path="/'+k+'"'+(slug===k?' aria-current="page"':'')+'>'+name+'</a>').join('');
   start(factory);
   target.dataset.ready='1';
 function start({products,categories,build}){
  const attr={'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'};
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>attr[c]);
  const icon=id=>'<svg aria-hidden="true"><use href="#fpi-'+id+'"/></svg>';
  const norm=s=>String(s).toLowerCase().replace(/ё/g,'е').replace(/[,]/g,'.').replace(/\s+/g,' ').trim();
  const collator=new Intl.Collator('ru',{numeric:true});
  const money=n=>n==null?'По запросу':n.toLocaleString('ru-RU',{maximumFractionDigits:2})+' ₽';
  const byID=new Map(products.map(p=>[p.id,p]));
  const wrap=$('.fp-wrap'),grid=$('#fp-grid'),search=$('#fp-search'),sort=$('#fp-sort'),pager=$('#fp-page');
  const saved=$('.fp-saved'),filters=all('[data-filter]'),modal=$('#fp-modal'),contact=$('#fp-contact'),view=$('#fp-view');
  const qty=$('#fp-quantity'),nav=$('#fp-categories'),picker=$('#fp-picker');
  const storage='mdp-favorites-'+slug+'-v1';
  const storageRead=()=>{try{return new Set(JSON.parse(localStorage.getItem(storage)||'[]').filter(v=>byID.has(v)));}catch{return new Set();}};
  const ready=slug==='vhodnye-dveri',cm=slug==='cmdoors',van=slug==='vandraft';
  const component=van?'Внешняя панель':cm?'Модель двери':'Дверное полотно';
  const brand=ready?'':pages[slug];
  const catName=id=>categories.find(c=>c.id===id)?.name||'';
  const label=p=>[p.name,p.color].filter(Boolean).join(' · ');
  const cardContext=p=>p.series||catName(p.categories[0]);
  const amount=p=>(p.from && p.price!=null?'от ':'')+money(p.price);
  let page=1,selected=categories[0].id,onlySaved=false,current=null,photo=0,fav=storageRead();
  let config,values={},gallery=[],picking;
  const limit=16;
  const scope=()=>onlySaved?products:products.filter(p=>p.categories.includes(selected));
  const cardCat=p=>p.categories.includes(selected)?selected:p.categories[0];
  let category=selected;
  function link(p,full=false){
    const u=new URL('/'+slug,'https://magazin-dveri-i-pola.ru');
    u.searchParams.set('item',p.id);
    u.searchParams.set('section',full?category:cardCat(p));
    if(full)for(const f of config.fields){
      if(f.type==='fixed')continue;
      for(const v of [].concat(f.value))if(v)u.searchParams.append(f.key,v);
    }
    return u.href;
  }
    const motion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth';
  function syncHeader(){
    document.dispatchEvent(new CustomEvent('mdp:cart:visibility',{detail:{open:!!document.querySelector('[data-mdp-cart-modal].open')}}));
  }
  document.addEventListener('close',e=>{
    if(e.target.matches?.('#mdp-entrance-root dialog,dialog#fg-chat'))syncHeader();
  },true);
  function show(d){d.showModal();d.scrollTop=0;syncHeader();}
  for(const d of [modal,contact,view,picker]){
    d.querySelector('[data-exit]').onclick=()=>d.close();
    d.addEventListener('click',e=>{
      if(e.target!==d)return;
      const b=d.getBoundingClientRect();
      if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close();
    });
  }
  const go=()=>wrap.scrollIntoView({behavior:motion(),block:'start'});
  $('.fp-hero').onclick=$('.fp-tail a').onclick=e=>{e.preventDefault();go();};
  const up=$('#utdoors-left-up');
  if(existingUp) up.remove();
  else{
    up.onclick=()=>window.scrollTo({top:0,behavior:motion()});
    const update=()=>{up.hidden=window.scrollY<=250 || document.getElementById('mdp-global-footer-root')?.getBoundingClientRect().top<=innerHeight/2+105;};
    ['scroll','resize','pageshow'].forEach(ev=>window.addEventListener(ev,update,{passive:true}));
    update();
  }
  let toastTimer;
  function toast(msg){
    $('.fp-toast')?.remove();
    const el=document.createElement('span');
    el.className='fp-toast';el.setAttribute('role','status');el.textContent=msg;
    (contact.open?contact:modal.open?modal:$('.mdpen')).append(el);
    clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.remove(),2500);
  }

    async function copy(value){
    try{await navigator.clipboard.writeText(value);}
    catch{
      const input=document.createElement('textarea');
      input.value=value;input.style.cssText='position:fixed;top:0;left:0;opacity:0';
      (contact.open?contact:modal).append(input);input.select();
      let done=false;
      try{done=document.execCommand('copy');}catch{}
      input.remove();
      if(!done){window.prompt('Скопируйте текст',value);return;}
    }
    toast('Скопировано');
  }

  function image(url,name,lazy=true,fallback=''){
    if(!url)return '<span class="fp-missing">'+icon('chat')+'Фото по запросу</span>';
    return '<img src="'+esc(url)+'" alt="'+esc(name)+'" decoding="async" referrerpolicy="no-referrer"'+(lazy?' loading="lazy"':'')+(fallback?' data-fallback="'+esc(fallback)+'"':'')+'>';
  }
  function loadPhotos(box){
    for(const img of box.querySelectorAll('img')){
      const fail=()=>{
        if(img.dataset.fallback){
          const alt=img.dataset.fallback;delete img.dataset.fallback;img.src=alt;return;
        }
        img.outerHTML=image('');
      };
      img.onerror=fail;
      if(img.complete&&!img.naturalWidth)fail();
    }
  }
  function fillSelect(f,k,items){
    const opts=[...new Set(items.map(p=>p[k]).filter(Boolean))].sort(collator.compare);
    f.length=1;
    opts.forEach(v=>f.add(new Option(v,v)));
    f.hidden=opts.length<2;f.value='';
  }
  function resetSelectors(){
    const items=scope();
    filters.forEach(f=>fillSelect(f,f.dataset.filter,items));
    sort.querySelector('[value=color]').hidden=items.every(p=>!p.color);
  }
  nav.hidden=categories.length<2;
  nav.innerHTML=categories.map(c=>'<button type="button" data-category="'+esc(c.id)+'">'+esc(c.name)+'</button>').join('');
  nav.onclick=e=>{
    const button=e.target.closest('button');
    if(!button)return;
    selected=button.dataset.category;onlySaved=false;
    search.value='';page=1;resetSelectors();render();
  };
  function filtered(items,query,mode,selects){
    const words=norm(query).split(' ').filter(Boolean);
    const active=selects.filter(f=>f.value);
    const result=items.filter(p=>{
      if(!active.every(f=>p[f.dataset.filter||f.dataset.k]===f.value))return false;
      const text=norm([p.name,p.color,p.series,p.group,p.description,p.tags,p.id].join(' '));
      return words.every(w=>text.includes(w));
    });
    if(mode)result.sort((a,b)=>{
      if(mode==='name'||mode==='color')return collator.compare(a[mode]||'',b[mode]||'')||collator.compare(a.name,b.name);
      if(a.price==null||b.price==null)return Number(a.price==null)-Number(b.price==null);
      return (a.price-b.price)*(mode==='price-desc'?-1:1);
    });
    return result;
  }
  function card(p,i){
    const details=ready?'Подробнее':'Собрать';
    const title=ready||cm?p.name:label(p);
    const context=ready||cm?cardContext(p):component;
    const line=ready?'Готовая дверь':cm?'Базовая цена':p.color;
    return '<article data-key="'+esc(p.id)+'"><button class="fp-tile" type="button" aria-label="'+details+' · '+esc(title)+'">'+
      '<span class="fp-stage"><span class="fp-cover">'+image(p.image,title,i>3,p.fallback)+'</span></span>'+
      '<span class="fp-series">'+esc(context)+'</span><span class="fp-name" title="'+esc(title)+'">'+esc(p.name)+'</span>'+
      '<span class="fp-tone" title="'+esc(line)+'">'+esc(line)+'</span>'+
      '<span class="fp-price">'+amount(p)+'</span><span class="fp-cta">'+details+' '+icon('next')+'</span></button>'+
      '<button class="fp-fav" type="button" aria-label="Избранное · '+esc(title)+'" aria-pressed="'+fav.has(p.id)+'">'+icon('heart')+'</button>'+
      '<button class="fp-chat" type="button" title="Написать" aria-label="Написать · '+esc(title)+'">'+icon('chat')+'</button></article>';
  }
  function render(){
    const items=filtered(scope().filter(p=>!onlySaved||fav.has(p.id)),search.value,sort.value,filters);
    const pages=Math.ceil(items.length/limit);
    page=Math.max(1,Math.min(pages,page));
    for(const el of all('[data-category]'))el.setAttribute('aria-pressed',String(!onlySaved&&selected===el.dataset.category));
    saved.setAttribute('aria-pressed',String(onlySaved));
    saved.querySelector('span').textContent=fav.size;
    $('#fp-count').textContent=(onlySaved?'Избранное':'Найдено')+' · '+items.length+' из '+scope().length;
    $('.fp-reset').hidden=!(onlySaved||search.value||sort.value||filters.some(f=>f.value));
    const rows=items.slice((page-1)*limit,page*limit);
    grid.innerHTML=rows.map(card).join('') || '<div class="fp-empty">'+(onlySaved&&!fav.size?'В избранном пока пусто':'Ничего не найдено')+'<br><button class="fp-quiet" data-clear>Показать все товары</button></div>';
    loadPhotos(grid);
    $('.fp-tail').hidden=pages<2;
    pager.replaceChildren();
    for(let i=1;i<=pages;i++)pager.add(new Option(i+' из '+pages,i));
    pager.value=String(page);
    $('#fp-prev').disabled=page===1;$('#fp-next').disabled=page>=pages;
  }
  function reset(){
    search.value=sort.value='';onlySaved=false;
    resetSelectors();page=1;render();
  }
  $('.fp-reset').onclick=reset;
  search.oninput=()=>{page=1;render();};
  for(const el of filters.concat(sort))el.onchange=search.oninput;
  saved.onclick=()=>{onlySaved=!onlySaved;search.value='';resetSelectors();page=1;render();};
  function turn(n){page=n;render();go();}
  pager.onchange=()=>turn(+pager.value);
  $('#fp-prev').onclick=()=>turn(page-1);$('#fp-next').onclick=()=>turn(page+1);
  function toggleFav(p){
    if(fav.has(p.id))fav.delete(p.id);else fav.add(p.id);
    try{localStorage.setItem(storage,JSON.stringify([...fav]));}catch{toast('Избранное сохранено до закрытия страницы');}
    if(onlySaved)render();else{
      $('article[data-key="'+p.id+'"] .fp-fav')?.setAttribute('aria-pressed',String(fav.has(p.id)));
      saved.querySelector('span').textContent=fav.size;
    }
    if(modal.open)$('#fp-like').setAttribute('aria-pressed',String(fav.has(p.id)));
  }
  window.addEventListener('storage',e=>{if(e.key===storage){fav=storageRead();render();if(current)$('#fp-like').setAttribute('aria-pressed',String(fav.has(current.id)));}});
  grid.onclick=e=>{
    if(e.target.closest('[data-clear]'))return reset();
    const p=byID.get(e.target.closest('article')?.dataset.key);
    if(!p)return;
    if(e.target.closest('.fp-fav'))toggleFav(p);
    else if(e.target.closest('.fp-chat'))talk(p);
    else if(e.target.closest('.fp-tile')){openProduct(p);}
  };

  function setPhoto(i){
    const n=gallery.length;
    photo=(i+n)%n;
    const c=gallery[photo],box=$('.fp-view-image');
    box.innerHTML=image(c.url,c.name,false,c.fallback);
    loadPhotos(box);
  }
  function enlarge(photos,i=0){
    gallery=photos.filter(x=>x.url);
    if(!gallery.length)return;
    setPhoto(i);
    all('[data-roll]').forEach(el=>el.hidden=gallery.length<2);
    show(view);
  }
  function doorPhotos(){
    return [{url:config.image,name:config.outside},{url:config.image2,name:config.inside||'Внутренняя сторона'}];
  }
  function showDoor(){
    const area=$('.fp-photo'),photos=doorPhotos();
    area.innerHTML=photos.map(({url,name},i)=>{
      if(!url&&ready)return '';
      const choose=!url&&config.error;
      const title=choose?'Выбрать панель':i?'Изнутри':(ready&&!config.image2)?'Фото двери':'Снаружи';
      return '<button type="button" class="fp-side" data-side="'+i+'"><span>'+(choose?icon('plus'):image(url,name,false))+'</span><b>'+title+' '+icon(choose?'next':url?'zoom':'chat')+'</b></button>';
    }).join('');
    loadPhotos(area);
    const mini=$('.fp-mini');
    mini.innerHTML=photos.filter(p=>p.url).map(p=>image(p.url,p.name,false)).join('');
    loadPhotos(mini);
  }
  $('.fp-photo').onclick=e=>{
    const button=e.target.closest('button');
    if(!button)return;
    if(button.dataset.side==='1'&&config.error)return pick('panel');
    if(button.querySelector('.fp-missing'))return talk(current,true,true);
    enlarge(doorPhotos(),Number(button.dataset.side));
  };
  $('.fp-peek').onclick=()=>enlarge(doorPhotos());
  all('[data-roll]').forEach(el=>el.onclick=()=>setPhoto(photo+Number(el.dataset.roll)));
  view.onkeydown=e=>{
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();setPhoto(photo+(e.key==='ArrowRight'?1:-1));}
  };
  let touchStart;
  view.addEventListener('touchstart',e=>{touchStart=e.touches.length===1?e.touches[0].clientX:null;},{passive:true});
  view.addEventListener('touchend',e=>{
    if(touchStart==null||e.touches.length)return;
    const dx=e.changedTouches[0].clientX-touchStart;
    if(Math.abs(dx)>55)setPhoto(photo+(dx<0?1:-1));
    touchStart=null;
  },{passive:true});
  function pin(){
    const photo=$('.fp-photo').getBoundingClientRect();
    const visible=photo.bottom-modal.getBoundingClientRect().top;
    $('.fp-peek').hidden=!modal.open||visible>Math.max(70,photo.height*.5);
  }
  modal.addEventListener('scroll',pin,{passive:true});
  $('.fp-summary').addEventListener('scroll',pin,{passive:true});
  window.addEventListener('resize',pin,{passive:true});
  const area=$('#fp-options'),list=$('#fp-list'),find=$('.fp-find input'),orders=$('#fp-pick-sort'),facets=all('#fp-picker [data-k]');
  const choicesOf=c=>[...new Set([c?.image,...(c?.images||[])].filter(Boolean))].map(url=>({url,name:label(c),fallback:c.fallback}));
  function priceText(p,main=false){
    if(p.price===undefined)return '';
    if(main)return amount(p);
    if(p.price===0)return 'Включено';
    return (p.from||p.price==null?'':'+ ')+amount(p);
  }
  function renderChoices(){
    const items=filtered(picking.choices,find.value,orders.value,facets);
    $('#fp-pick-count').textContent='Найдено · '+items.length+' из '+picking.choices.length;
    list.innerHTML=items.map((c,i)=>{
      const selected=c.id===picking.value;
      const pics=choicesOf(c);
      const thumb=pics.map(p=>image(p.url,p.name,i>3,p.fallback)).join('');
      return '<div class="fp-choice-card'+(selected?' picked':'')+'">'+
        (thumb?'<button type="button" data-zoom="'+esc(c.id)+'" aria-label="Увеличить фото · '+esc(label(c))+'">'+thumb+icon('zoom')+'</button>':'')+
        '<button type="button" data-choose="'+esc(c.id)+'"><b>'+esc(c.name)+'</b><small>'+esc(c.color||c.series||'')+'</small>'+
        (c.description&&picking.key!=='product'?'<small>'+esc(c.description)+'</small>':'')+
        '<strong>'+priceText(c,picking.key==='product')+'</strong><span>'+(selected?'Выбрано':'Выбрать')+'</span></button></div>';
    }).join('')||'<p class="fp-empty">Попробуйте изменить запрос или сбросить фильтры.</p>';
    loadPhotos(list);
  }
  function clearPicker(){
    find.value=orders.value='';
    facets.forEach(f=>f.value='');
    renderChoices();picker.scrollTop=0;
  }
  function pick(key){
    picking=key==='product'?{key,label:component,value:current.id,choices:products.filter(p=>p.categories.includes(category))}:config.fields.find(f=>f.key===key);
    if(!picking||!picking.choices?.length)return;
    $('#fp-pick-title').textContent=picking.label;
    orders.innerHTML=sort.innerHTML;
    orders.querySelector('[value=color]').hidden=!picking.choices.some(c=>c.color);
    for(const f of facets)fillSelect(f,f.dataset.k,picking.choices);
    clearPicker();show(picker);
  }
  find.oninput=renderChoices;
  facets.concat(orders).forEach(f=>f.onchange=renderChoices);
  $('#fp-clear').onclick=clearPicker;
  list.onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.hasAttribute('data-zoom'))return enlarge(choicesOf(picking.choices.find(c=>c.id===b.dataset.zoom)));
    const k=picking.key,v=b.dataset.choose;
    picker.close();
    if(v===picking.value)return;
    if(k==='product')current=byID.get(v);
    else values[k]=v;
    refresh(k);
    const el=area.querySelector('[data-pick="'+k+'"]');
    el?.focus({preventScroll:true});
  };
  function field(f){
    const k=esc(f.key),text=esc(f.label),c=f.choices?.find(o=>o.id===f.value);
    const hint=f.hint?'<p class="fp-muted">'+esc(f.hint)+'</p>':'';
    if(f.type==='select')return '<label>'+text+'<select data-change="'+k+'">'+f.choices.map(o=>'<option value="'+esc(o.id)+'"'+(f.value===o.id?' selected':'')+'>'+esc(o.name)+'</option>').join('')+'</select>'+hint+'</label>';
    if(f.type==='checks')return '<fieldset><legend>'+text+'</legend>'+f.choices.map(o=>
      '<label class="fp-check"><input type="checkbox" data-change="'+k+'" value="'+esc(o.id)+'"'+(f.value.includes(o.id)?' checked':'')+'><span>'+esc(o.name)+'</span><b>'+priceText(o)+'</b></label>').join('')+hint+'</fieldset>';
    const pics=choicesOf(c);
    const show=pics.length?'<button type="button" class="fp-component" data-show="'+k+'" aria-label="Увеличить фото · '+text+'">'+pics.map(p=>image(p.url,p.name,false,p.fallback)).join('')+'</button>':'';
    const name=esc(c?label(c):f.type==='fixed'?f.value:'Выберите вариант');
    const desc=c?.description&&k!=='product'?'<p class="fp-muted">'+esc(c.description)+'</p>':'';
    const info='<span><small>'+text+'</small><b>'+name+'</b>'+(c?'<em>'+priceText(c,k==='product')+'</em>':'')+'</span>';
    return '<div class="fp-field"><div class="fp-row">'+show+(f.type==='fixed'?'<div class="fp-fixed">'+info+'</div>':'<button type="button" data-pick="'+k+'"'+(!c?' class="fp-required"':'')+'>'+info+icon('next')+'</button>')+'</div>'+desc+hint+'</div>';
  }
  area.onclick=e=>{
    const el=e.target.closest('button');
    if(!el)return;
    if(el.dataset.pick)pick(el.dataset.pick);
    if(el.dataset.show){
      const f=config.fields.find(f=>f.key===el.dataset.show);
      enlarge(choicesOf(f?f.choices.find(c=>c.id===f.value):current));
    }
  };
  area.onchange=e=>{
    const el=e.target,k=el.dataset.change;if(!k)return;
    const check=el.type==='checkbox';
    values[k]=check?all('[data-change="'+k+'"]:checked').map(i=>i.value):el.value;
    refresh(k);
    all('[data-change="'+k+'"]').find(i=>i.value===el.value)?.focus({preventScroll:true});
  };
  function refresh(key=''){
    config=build(current.id,category,values,key);
    values=Object.fromEntries(config.fields.map(f=>[f.key,f.value]));
    const out={key:'product',type:'gallery',label:component,choices:[current],value:current.id};
    area.innerHTML=ready?'':[out,...config.fields].map(field).join('');
    area.hidden=ready;
    loadPhotos(area);
    const name=label(current);
    $('#fp-name').textContent=name;
    $('#fp-category').textContent=[brand,catName(category)].filter(Boolean).join(' · ');
    $('.fp-peek b').textContent=name;
    $('.fp-peek small').textContent=config.inside||cardContext(current);
    $('.fp-cost b').textContent=amount(current);
    $('.fp-cost small').textContent=ready?'за дверь':cm?'базовая цена':van?'за внешнюю панель':'за полотно';
    $('#fp-selection').textContent=ready?name:catName(category);
    $('#fp-code').textContent=ready?catName(category):brand;
    $('#fp-like').setAttribute('aria-pressed',String(fav.has(current.id)));
    $('.fp-specs dl').innerHTML=config.specs.map(([k,v])=>'<div'+(!k||String(v).length>210?' class="fp-long"':'')+'>'+(k?'<dt>'+esc(k)+'</dt>':'')+'<dd>'+esc(v)+'</dd></div>').join('');
    $('.fp-specs').hidden=!config.specs.length;
    showDoor();
    calculate();pin();
  }
  function openProduct(p,initial={},cat=cardCat(p)){
    category=cat;current=p;values=initial;qty.value='1';
    $('.fp-specs').open=matchMedia('(min-width:821px)').matches;
    $('#fp-order h3').textContent=ready?'Ваш выбор':'Комплектация';
    refresh();show(modal);
    $('#fp-order').scrollTop=$('.fp-summary').scrollTop=modal.scrollTop=0;
    pin();
  }
  $('#fp-like').onclick=()=>toggleFav(current);
  function calculate(){
    const n=Number(qty.value);
    const ok=/^\d+$/.test(qty.value)&&Number.isSafeInteger(n)&&n>=1&&n<=100000000&&Number.isSafeInteger(n*Math.round((config.price||0)*100));
    const total=ok&&!config.error?(config.from?'от ':'')+money(config.price>0?Math.round(config.price*100)*n/100:null):'—';
    $('#fp-error').hidden=ok;
    $('#fp-error').textContent=ok?'':'Проверьте количество. Введите целое число от 1.';
    qty.setAttribute('aria-invalid',String(!ok));
    $('[data-step="-1"]').disabled=ok&&n===1;
    $('[data-step="1"]').disabled=ok&&n>=100000000;
    $('.fp-buy strong').textContent=total;
    $('.fp-buy small').textContent=config.error?'Нужна панель':config.pending?'Известная часть':'Предварительно';
    $('.fp-quote p').textContent=config.error||(!ok?'Проверьте количество':config.price?n+' шт. × '+(config.from?'от ':'')+money(config.price)+' = '+total:'Цена по запросу');
    $('.fp-quote .fp-muted').textContent=config.note||'';
    $('[data-buy]').disabled=!ok;
    $('[data-buy]').innerHTML=config.error?'Выбрать панель':icon('bag')+' В корзину';
    $('[data-buy]').setAttribute('aria-label',config.error?'Выбрать внутреннюю панель':'В корзину');
    return ok?{n,total}:null;
  }
  qty.oninput=calculate;
  for(const el of all('[data-step]'))el.onclick=()=>{
    const q=calculate();
    qty.value=String(q?Math.max(1,q.n+Number(el.dataset.step)):1);
    calculate();
  };
  function summary(p,full=false){
    const lines=[[brand,label(p)].filter(Boolean).join(' · ')];
    if(full){
      if(!ready)for(const [k,v] of Object.entries(config.options)){
        if(!/^(?:Производитель|Характеристики|Комментарий|Расчёт|Примечание|Известная часть)/.test(k))lines.push(k+' — '+v);
      }
      const q=calculate();
      if(q)lines.push(q.n+' шт. · '+(config.error?'нужен подбор панели':(config.pending?'известная часть суммы ':'предварительно ')+q.total));
    }else if(!ready)lines.push(catName(cardCat(p)));
    lines.push(link(p,full));
    return lines.join('\n');
  }
  function talk(p,full=false,photoRequest=false){
    const msg='Здравствуйте! '+(photoRequest?'Пришлите, пожалуйста, фото двери с обеих сторон.':'Подскажите, пожалуйста, цену и наличие.')+'\n'+summary(p,full);
    $('.fp-contact-name').textContent=label(p);
    $('#fp-contact .fp-muted').textContent='Для MAX и ВКонтакте скопируйте текст и вставьте его в чат.';
    $('#fp-contact textarea').value=msg;$('#fp-contact details').open=false;
    $('#fp-tg').href='https://t.me/Van_Aleksandr_Z?text='+encodeURIComponent(msg);
    show(contact);
  }
  $('[data-share]').onclick=()=>copy(link(current,true));
  $('[data-talk]').onclick=$('[data-discuss]').onclick=()=>talk(current,true);
  $('#fp-contact [data-copy]').onclick=()=>copy($('#fp-contact textarea').value);
  $('#fp-modal [data-copy]').onclick=()=>copy(summary(current,true));
  function cart(add){
    if(add&&config.error)return pick('panel');
    const api=window.MDPCart,opener=document.querySelector('[data-mdp-cart-open]');
    if(!api?.add||(!api.open&&!opener)){toast('Корзина недоступна. Скопируйте расчёт и отправьте менеджеру.');return;}
    if(add){
      const q=calculate(),p=current;if(!q)return;
      if(!config.pending&&!(config.price>0)){toast('Проверьте стоимость у менеджера.');return;}
      const productUrl=link(p,true);
      // Корзина изменяет строку по id. Разные размеры, панели, стороны и услуги получают разные id.
      const id='entry-'+slug+'-'+productUrl.split('?')[1]+'-'+(config.pending?'ask':config.price);
      const row={id,sku:cm?'COMMAND-'+p.id:'',
        title:[brand,label(p)].filter(Boolean).join(' — '),category:'Входные двери',quantity:q.n,quantityStep:1,unit:'шт.',
        size:config.size||config.options['Размер']||'',price:config.price??0,pricePending:!!config.pending,
        image:config.image,image2:config.image2||'',options:config.options,productUrl};
      try{
        const prior=api.getItems?.().find(x=>x.id===id);
        if(prior&&(prior.price!==row.price||prior.pricePending!==row.pricePending)){toast('У этой комплектации уже есть согласованная цена. Измените количество в корзине.');return;}
        api.add(row);
      }catch{toast('Не удалось добавить дверь. Проверьте количество и корзину.');return;}
    }
    modal.close();
    if(api.open)api.open();else opener.click();
  }
  $('[data-cart]').onclick=()=>cart(false);
  $('[data-buy]').onclick=()=>cart(true);
  const params=new URLSearchParams(location.search);
  const requested=byID.get(params.get('item'));
  if(requested)selected=requested.categories.includes(params.get('section'))?params.get('section'):requested.categories[0];
  resetSelectors();render();
  if(requested){
    const initial=Object.create(null);
    for(const k of ['size','opening','panel','lock','hardware','molding'])initial[k]=params.get(k);
    initial.extras=params.getAll('extras');
    openProduct(requested,initial);
  }else if(location.hash==='#'+wrap.id)go();
 }

;/* Короткие ссылки на подборки и на текущую страницу выдачи. */
(()=>{
 'use strict';
 const path=location.pathname.replace(/^\/|\/$/g,'');
 const box=document.getElementById('mdp-directory');
 if(!box||box.dataset.ready)return;
 const entries=box.querySelector('[data-results]');
 if(!entries)return;
 const keys={albero:'aldoor',utdoors:'utdoor',vfd:'vfdoor',laminat:'floor',linoleum:'floor'};
 const query=new URLSearchParams(location.search),key=keys[path]||'item';
 const filter={albero:'#al-filters',utdoors:'#ut-series',vfd:'#vf-series',laminat:'[data-filter=collection]',linoleum:'[data-filter=collection]'}[path];
 const host=document.getElementById(box.dataset.root);
 if(!host)return;
 box.dataset.ready='1';
 const field=query.has(key)?'':query.get('collection');
 const name=host.querySelector.bind(host);
 function start(){
   const first=name('article button[class$="-tile"]');
   if(!first)return false;
   const grid=first.closest('article').parentElement;
   if(field){
     const control=filter?name(filter):Array.from(host.querySelectorAll('button[data-category]')).find(el=>el.dataset.category===field);
     if(filter&&control&&[...control.options].some(o=>o.value===field)){
       control.value=field;
       control.dispatchEvent(new Event('change',{bubbles:true}));
     }else if(!filter&&control)control.click();
     if(control)requestAnimationFrame(()=>control.scrollIntoView({block:'center',behavior:'instant'}));
   }
   function update(){
     const list=document.createDocumentFragment();
     for(const btn of grid.querySelectorAll('article button[class$="-tile"]')){
       const id=btn.dataset.id||btn.closest('article').dataset.key;
       const label=btn.querySelector('[class$="-name"]')?.textContent;
       if(!id||!label)continue;
       const a=document.createElement('a');
       const q=new URLSearchParams({[key]:id});
       const section=name('button[data-category][aria-pressed=true]')?.dataset.category;
       if(key==='item'&&path!=='furnitura'&&section)q.set('section',section);
       a.href='/'+path+'?'+q;
       const tone=btn.querySelector('[class$="-tone"]')?.textContent;
       a.textContent=[label,tone,path==='furnitura'?'Арт. '+id:''].filter(Boolean).join(' · ');
       list.append(a);
     }
     entries.replaceChildren(list);
     entries.hidden=!entries.children.length;
   }
   update();
   new MutationObserver(update).observe(grid,{childList:true});
   return true;
 }
 if(!start()){
   const watch=new MutationObserver(()=>{if(start())watch.disconnect()});
   watch.observe(host,{childList:true,subtree:true});
   setTimeout(()=>watch.disconnect(),45000);
 }
})();

});
