/* Каталог межкомнатных дверей ALBERO. Все модули из одного коммита. */
(() => {
 'use strict';
 const target = document.querySelector('#mdp-albero');
 if (!target || target.dataset.state) return;
 if (document.getElementById('albero')) {target.hidden=true;return;}
 const dir = new URL('./', document.currentScript.src);
 target.dataset.state = 'loading';

 async function read(file) {
   const response = await fetch(new URL(file, dir), { credentials:'omit' });
   if (!response.ok) throw new Error('ALBERO · ' + file);
   return file.endsWith('.json') ? response.json() : response.text();
 }
 function asset(tag, file) {
   return new Promise((ok, fail) => {
     const node = document.createElement(tag);
     const url = new URL(file, dir);
     if (tag === 'link') {
       node.rel = 'stylesheet';
       node.href = url;
     } else node.src = url;
     node.onload = ok;
     node.onerror = () => fail(new Error('ALBERO · ' + file));
     document.head.appendChild(node);
   });
 }
 async function start() {
   const [html, products] = await Promise.all([read('catalog.html'), read('products.json'),
     asset('link', 'catalog.css'), asset('script', 'calculator.js'),
     asset('link', '../interior-shared/options.css'), asset('script', '../interior-shared/options.js')]);
   if (!Array.isArray(products) || products.length!==853 || !window.AlberoCalc) throw new Error('ALBERO · данные');
   const retail = new Map();
   for(const p of products) {
     if (!p.n || !p.c || !Number.isInteger(p.r) || !p.i.startsWith('https://static.tildacdn.com/') ||
         p.i.split('/').pop().slice(0,8)!==p.key || !(p.p>0) || window.AlberoCalc.info(p).price!==p.p)
       throw new Error('ALBERO · карточка');
     retail.set(p.key.slice(0,6),p.r);
   }
   if(retail.size!==products.length)throw new Error('ALBERO · повтор кода');
   window.ALPriceMap=retail;
   window.ALBERO_PRODUCTS=products;
   const tpl = document.createElement('template');
   tpl.innerHTML = html;
   const root = tpl.content.querySelector('#albero');
   if (!root) throw new Error('ALBERO · шаблон');
   const firstPicture=target.querySelector('.mdp-first picture[data-mdp-first]');
   if(firstPicture)tpl.content.querySelector('picture').replaceWith(firstPicture);
   target.replaceChildren(tpl.content);
   render(root);
   target.dataset.state = 'ready';
 }
 start().catch(error => {
   target.dataset.state = 'error';
   console.error(error);
   const p = document.createElement('p');
   p.style.cssText = 'padding:140px 20px 60px;text-align:center;line-height:2';
   p.innerHTML = 'Не удалось загрузить каталог. <button type="button">Повторить</button> · <a href="tel:+79168371959">Позвонить в магазин</a>';
   p.querySelector('button').onclick = () => location.reload();
   target.replaceChildren(p);
 });
 function render(root) {

   const modal=root.querySelector('#al-modal'), photo=root.querySelector('.ax-photo');
   const image=root.querySelector('#al-modal-img'), peek=root.querySelector('.al-peek');
   const summary=root.querySelector('.ax-summary');
   function updatePeek() {
     const wide=matchMedia('(min-width:821px)').matches;
     const remaining=photo.getBoundingClientRect().bottom-modal.getBoundingClientRect().top;
     const visible=modal.open && !image.hidden && remaining<=(wide ? 128 : innerHeight<=450 ? 66 : 92);
     if(visible)peek.style.height=wide ? Math.ceil(Math.max(remaining,innerHeight<=450?58:78))+'px' : '';
     if(visible && (peek.hidden || peek.querySelector('img').src!==image.src)){
       const mini=peek.querySelector('img');
       mini.src=image.src;
       const name=root.querySelector('#al-modal-name').textContent;
       peek.setAttribute('aria-label','Увеличить фото · '+name);
     }
     if(peek.hidden===visible)peek.hidden=!visible;
   }
   function syncHeader() {
     document.dispatchEvent(new CustomEvent('mdp:cart:visibility',
       {detail:{open:!!document.querySelector('[data-mdp-cart-modal].open')}}));
   }
   peek.onclick=()=>photo.click();
   image.addEventListener('load',updatePeek);
   modal.addEventListener('scroll',updatePeek,{passive:true});
   summary.addEventListener('scroll',updatePeek,{passive:true});
   window.addEventListener('resize',updatePeek,{passive:true});
   for (const dialog of root.querySelectorAll('dialog')) {
     dialog.addEventListener('close',()=> {
       if (dialog===modal) peek.hidden=true;
       syncHeader();
     });
   }
   const up=target.querySelector('#albero-left-up');
   const updateUp=()=>up.classList.toggle('visible',window.scrollY>250);
   up.onclick=()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
   window.addEventListener('scroll',updateUp,{passive:true});
   window.addEventListener('pageshow',updateUp);
   updateUp();
   if(location.hash==='#al-catalog' && !modal.open)root.querySelector('#al-catalog').scrollIntoView();
  (() => {
    "use strict";
    const e = document.querySelector("#albero.alx");
    if (!e || e.dataset.ready) return;
    const t = (t, n = e) => n.querySelector(t), n = (t, n = e) => Array.from(n.querySelectorAll(t)), a = (e, t, n) => {
        const a = document.createElement(e);
        return t && (a.className = t), null != n && (a.textContent = n), a;
    }, o = e => '<svg aria-hidden="true"><use href="#axi-' + e + '"></use></svg>', c = t("#al-modal"), r = t("#al-door-calc"), l = t("#ax-view"), i = t("#ax-contact"), s = t("#ax-note"), d = t("#ax-box"), u = t("#ax-case"), p = t("#ax-doors"), f = t("#al-grid"), m = t("#al-filters"), h = t("#al-search"), x = t("#al-status"), g = t("#al-sort"), b = t("#al-count"), v = t(".ax-saved"), y = new Intl.NumberFormat("ru-RU", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }), k = e => null == e ? "По запросу" : y.format(e).replace(/,00$/, "") + " ₽", C = e => e.toLowerCase().replace(/ё/g, "е").replace(/цпл/g, "cpl").replace(/винил/g, "vinyl").replace(/альберо/g, "albero").replace(/[^a-zа-я0-9]+/g, " ").trim(), E = "mdp-albero-fav-1", S = () => {
        try {
            return new Set(JSON.parse(localStorage.getItem(E) || "[]"));
        } catch {
            return new Set;
        }
    };
    let L, A, R, O, T = S(), _ = !1, P = [], M = [], D = 0;
    function B(n, o = e) {
        const c = t(".ax-toast");
        c && c.remove(), clearTimeout(O);
        const r = a("div", "ax-toast", n);
        r.setAttribute("role", "status"), o.append(r), O = setTimeout(() => r.remove(), 3500);
    }
    const I = {
        graphika_vinyl: "Винил PRO",
        graphika_beton: "Отделка под бетон",
        graphika_cpl: "Покрытие CPL",
        contour_pet: "Покрытие ПЭТ",
        contour_vinyl: "Виниловое покрытие",
        contour_cpl: "Покрытие CPL",
        megapolis_ecoshpon: "Экошпон",
        vinyl_empire: "Виниловое покрытие. Полотно 37 мм, царга 100 мм",
        gallery: "Виниловое покрытие",
        trend: "Покрытие EcoTex. Полотно 37 мм, царга 100 мм",
        west: "Покрытие Soft Touch. Полотно 37 мм",
        enamel: "Матовая эмаль Renner",
        skin: "Матовая эмаль Renner, серия «Стиль» (Скин)",
        hidden: "Полотно под покраску, 44 мм. Алюминиевая система подбирается отдельно",
        status_enamel: "Матовая эмаль Renner. Полотно 44 мм. Алюминиевая кромка с четырёх сторон. Цена без врезки и фурнитуры",
        lava: "Серия Status Lava. Полотно 44 мм. Алюминиевая кромка с четырёх сторон. Цена без врезки и фурнитуры"
    };
    function N(e) {
        let t = I[e.profile] || "";
        return "Лайн" === e.c && (t += ". Полотно 40 мм, чёрная алюминиевая кромка с трёх сторон"), 
        [ "Геометрия", "Классика", "Классика в багете", "Стиль", "Неоклассика" ].includes(e.c) && (t += ". Толщина полотна 37 мм"), 
        "enamel" !== e.profile && "status_enamel" !== e.profile || (t += ". Возможна окраска по RAL и NCS"), 
        e.n.includes(" ПГ ") && (t += ". Глухое полотно"), (e.n.includes(" ПО ") || /мат[еэ]люкс|стекло/i.test(e.n)) && (t += ". Полотно с остеклением"), 
        t + ".";
    }
    function U(e, t, n = !1) {
        e.alt = t.n, e.hidden = !1;
        const o = t.i;
        e.onerror = () => {
            if (e.src !== o) return void (e.src = o);
            e.hidden = !0;
            let t = a("span", "ax-sub", "Фото недоступно");
            e.after(t);
        }, e.nextElementSibling?.classList.contains("ax-sub") && e.nextElementSibling.remove(), 
        e.src = (n ? o : o.replace("static.tildacdn", "thumb.tildacdn").replace(/\/([^/]+\.jpg)$/, "/-/format/webp/$1.webp"));
    }
    function q() {
        variants?.sync();
        v.setAttribute("aria-pressed", String(_)), t("span", v).textContent = T.size, n(".ax-fav").forEach(e => e.setAttribute("aria-pressed", String(T.has(e.dataset.key))));
    }
    const alPage = t("#al-page"), alPrev = t("#al-prev"), alNext = t("#al-next");
    const alModel = t("#al-model"), alFinish = t("#al-finish"), applied = t("#al-applied");
    const perPage = 16;
    const collator = new Intl.Collator("ru", {numeric: true});
    const labelParts=window.MDPInteriorOptions.alberoName;
    let variants;
    function favorite(key) {
        if(T.has(key))T.delete(key);else T.add(key);
        try {localStorage.setItem(E,JSON.stringify([...T]));}
        catch {B("Избранное доступно до перезагрузки страницы.",c.open?c:e);}
        if(_)F(false);else q();
    }
    function fillOptions(control, values) {
        const selected = control.value;
        const choices = [...new Set(values.filter(Boolean))].sort(collator.compare);
        control.replaceChildren(control.options[0], ...choices.map(v=>new Option(v,v)));
        control.value = choices.includes(selected) ? selected : "";
    }
    function syncFilters() {
        const series = M.filter(p=>!m.value || p.c === m.value);
        fillOptions(alModel, series.map(p=>p.model));
        fillOptions(alFinish, series.filter(p=>!alModel.value || p.model === alModel.value).map(p=>p.finish));
    }
    function makeCard(product) {
        const wrap=a("article"), tile=a("button","ax-tile"), star=a("button","ax-fav"), chat=a("button","ax-chat al-chat");
        const stage=a("span","ax-stage"), image=a("img"), action=a("span","ax-cta");
        image.loading="lazy";
        image.decoding="async";
        stage.append(image);
        U(image,product);
        stage.append(a("span", "ax-stock"+(product.s==="В наличии" ? " ax-now" : ""), product.s));
        action.innerHTML=(product.profile==="hidden"?"Подробнее":"Рассчитать")+o("next");
        tile.append(stage, a("span","ax-series",product.c), a("span","ax-name",product.model),
            a("span","al-tone",product.finish), a("span","ax-price",k(product.p)), action);
        const title=product.c+" · "+product.n;
        tile.dataset.id=product.key;
        tile.setAttribute("aria-label", title+" · "+product.s+" · "+k(product.p)+" за полотно. Открыть карточку");
        tile.onclick=()=>Y(product);
        star.dataset.key=product.key;
        star.innerHTML=o("heart");
        star.setAttribute("aria-label","В избранное · "+title);
        star.onclick=()=>favorite(product.key);
        chat.type="button";
        chat.title="Написать";
        chat.setAttribute("aria-label","Написать о модели ALBERO · "+title);
        chat.setAttribute("aria-haspopup","dialog");
        chat.setAttribute("aria-controls","ax-contact");
        chat.innerHTML=o("chat");
        chat.onclick=()=>openInquiry(product);
        wrap.append(tile,star,chat);
        return wrap;
    }
    function renderPage() {
        const pages=Math.max(1,Math.ceil(P.length/perPage));
        D=Math.max(0,Math.min(D,pages-1));
        f.replaceChildren(...P.slice(D*perPage,(D+1)*perPage).map(makeCard));
        if(!P.length) f.append(a("div","ax-empty",_ && !T.size ? "Нажмите на сердечко, чтобы сохранить дверь." : "Нет совпадений. Попробуйте снять фильтры."));
        t(".ax-tail").hidden=pages===1;
        alPage.replaceChildren(...Array.from({length:pages},(_,i)=>new Option((i+1)+" из "+pages,i)));
        alPage.value=String(D);
        alPrev.disabled=D===0;
        alNext.disabled=D===pages-1;
        q();
    }
    function movePage(page) {
        D=page;
        renderPage();
        t("#al-catalog").scrollIntoView({block:"start"});
        t(".ax-tile")?.focus({preventScroll:true});
    }
    function F(restart=true) {
        if(restart!==false) D=0;
        const query=C(h.value), words=query.split(" ");
        const active=[m,alModel,alFinish,x].map(select=>select.value).filter(Boolean);
        applied.textContent=active.join(" · ");
        applied.hidden=!active.length;
        P=M.filter(p=>(!_ || T.has(p.key)) && (!m.value || p.c===m.value)
            && (!alModel.value || p.model===alModel.value) && (!alFinish.value || p.finish===alFinish.value)
            && (!x.value || p.s===x.value) && (query==="alb "+p.key || query===p.key || words.every(word=>/^\d+$/.test(word)?p.q.split(" ").includes(word):p.q.includes(word))));
        const compare={cheap:(a,b)=>a.p-b.p, expensive:(a,b)=>b.p-a.p, name:(a,b)=>collator.compare(a.n,b.n)}[g.value];
        if(compare) P.sort(compare);
        t(".ax-reset").hidden=!(_ || h.value || active.length || g.value);
        b.textContent=(_?"В избранном ":"Найдено ")+P.length;
        renderPage();
    }
    function j() {
        [h,x,m,alModel,alFinish,g].forEach(select=>select.value="");
        _=false;
        syncFilters();
        F();
    }

    function H(e) {
        e.open || e.showModal(), e.scrollTop = 0; syncHeader();
    }
    function $() {
        const e = new Map;
        for (const t of window.ALBERO_PRODUCTS || []) {
            const n = t.i?.match(/\/([a-f0-9]{8})[a-f0-9]{24}\.jpg$/)?.[1];
            if (!n || e.has(n)) continue;
            const a = window.ALPriceMap.get(n.substring(0, 6));
            if (!Number.isInteger(a)) continue;
            const o = window.AlberoCalc.info({
                r: a
            });
            if (null == o.price) continue;
            const c = t.n.replace(/^\d+ (?:дней|день) · /, ""), r = "В наличии" === t.s ? "" : t.n !== c ? t.n.split(" · ")[0] : (t.d || "").toLowerCase().match(/\b\d+ (?:дней|день)/)?.[0] || t.lead || "", l = {
                key: n,
                r: a,
                n: c,
                lead: r,
                c: t.c,
                i: t.i,
                s: t.s,
                p: o.price,
                profile: o.profile
            }, i = N(l);
            Object.assign(l,labelParts(l.n));
            l.q = C([ "ALBERO", l.n, l.c, i, "Лайн" === l.c ? "Line" : "", "Стиль" === l.c ? "skin" : "", "Lava" === l.c ? "Статус Лава" : "", "Status" === l.c ? "Статус" : "", "Тренд" === l.c ? "trend" : "", "West" === l.c ? "вест" : "" ].join(" ")), 
            e.set(n, l), Object.assign(t, {
                r: a,
                lead: r,
                p: l.p,
                d: i,
                rrcByWidth: o.prices,
                accessoryProfile: l.profile
            });
        }
        const t = [ "86bc6abe", "1f6ca001", "bd2d4708", "f3e0a188", "a95ff644", "43714b4b", "c7bac32c", "def5c209", "7e8860a7", "95b9e964", "75ea046a", "3a218c78", "f039bcd9", "b3eb18ad", "f79afd7a", "4400b6e0", "746d705d", "9e756a44", "2af712fd", "450a8a89", "78e3d99e", "5dc44443", "20021027", "83723923", "923923fb", "a898602c", "ca575e83", "ae5d8990", "cc879e19", "0832e4f2", "b2c31832", "2499b487" ];
        M = Array.from(e.values()), M.sort((e, n) => (t.indexOf(e.key) + 1 || 1e3) - (t.indexOf(n.key) + 1 || 1e3));
        variants=window.MDPInteriorOptions.mount({
            root,brand:'albero',products:M,open:(id,keep)=>Y(e.get(id),keep),
            toggle:favorite,has:id=>T.has(id),format:k,url:id=>Z(e.get(id))
        });
        const n = m.value;
        if(c.open&&L&&e.has(L.key))Y(e.get(L.key),true);
        return m.length = 1, [ ...new Set(M.map(e => e.c)) ].sort((e, t) => e.localeCompare(t, "ru")).forEach(e => m.add(new Option(e, e))), 
        m.value = n, syncFilters(), F(), 853 !== M.length && (b.textContent = "Загрузилось " + M.length + " из 853. Проверьте блоки каталога."), 
        e;
    }
    function X() {
        if (e.dataset.ready) return;
        if (!window.AlberoCalc || !window.ALPriceMap || !window.ALBERO_PRODUCTS) return void (b.textContent = "Каталог не загрузился. Обновите страницу или позвоните Александру.");
        e.dataset.ready = "1", function() {
            for (const e of [ c, i, l ]) t("[data-exit]", e).onclick = () => e.close(), e.addEventListener("click", t => {
                if (t.target !== e) return;
                const n = e.getBoundingClientRect();
                (t.clientX < n.left || t.clientX > n.right || t.clientY < n.top || t.clientY > n.bottom) && e.close();
            });
            alPage.onchange=()=>movePage(Number(alPage.value));
            alPrev.onclick=()=>movePage(D-1);
            alNext.onclick=()=>movePage(D+1);
            v.onclick=()=>{_=!_;F();};
            h.oninput=x.onchange=g.onchange=alFinish.onchange=F;
            m.onchange=alModel.onchange=()=>{syncFilters();F();};
            t(".ax-reset").onclick=j;
            window.addEventListener("storage", e => {
                (e.key === E || e.key === null) && (T = S(), _ ? F(false) : q());
            }), window.addEventListener("pagehide", () => [ l, i, c ].forEach(e => {
                e.open && e.close();
            })), window.ALBERO_REFRESH = $;
        }();
        const n = $(), a = new URLSearchParams(location.search).get("aldoor");
        n.has(a) && Y(n.get(a));
    }
    function J(e, t) {
        e.replaceChildren(...t.map((e, t) => new Option(k(e.price) + " · " + e.label, t))), 
        e.disabled = !t.length;
    }
    function V() {
        const e = t("#ax-row").content.firstElementChild.cloneNode(!0);
        return t("[data-field=noDobor]", e).closest("label").hidden = !A.dobor.length, t("[data-field=sides]", e).closest("label").hidden = A.hidden, 
        t("[data-delete]", e).onclick = () => {
            p.children.length > 1 && (e.remove(), W());
        }, p.append(e), W(), e;
    }
    function W() {
        if (!L) return;
        const e = R = window.AlberoCalc.calculate(L, {
            box: d.value,
            casing: u.value,
            note: s.value.trim().replace(/[\uD800-\uDFFF]/gu, "�"),
            doors: Array.from(p.children, e => {
                const t = {};
                return n("[data-field]", e).forEach(e => t[e.dataset.field] = "checkbox" === e.type ? e.checked : e.value), 
                t;
            })
        });
        e.doors.forEach((n, a) => {
            const o = p.children[a];
            t("b", o).textContent = "Дверь " + (a + 1), t("[data-delete]", o).hidden = 1 === e.doors.length, 
            t("[data-field=w]", o).disabled = n.custom, t(".ax-hint", o).textContent = (n.leafPrice ? "Полотно " + k(n.leafPrice) + " · " : "") + n.status;
        });
        for (const e of [ d, u ]) e.nextElementSibling.textContent = e.selectedOptions[0]?.textContent.split(" · ")[1] || "";
        const c = t(".ax-lines");
        function r(e, t, n) {
            if (!t) return;
            const o = a("p");
            o.append(a("span", "", e + " × " + t), a("b", "", k(n))), c.append(o);
        }
        c.replaceChildren(), r("Полотно", e.standardCount, e.leafTotal), r("Коробка", e.boxSticks, e.boxTotal), 
        r("Наличник", e.casingSticks, e.casingTotal), e.doborRows.forEach(e => r("Добор " + e.item.width + " мм", e.sticks, e.total));
        const l = t(".ax-warning");
        l.hidden = e.ok, l.textContent = e.error + (e.doors.some(e => e.custom) ? " Укажите ширину и высоту в комментарии." : ""), 
        t(".ax-buy small").textContent = e.ok ? "Итого за заказ" : "Стоимость комплекта", t(".ax-buy strong").textContent = e.ok ? k(e.total) : "По запросу", 
        t("[data-buy]").innerHTML = e.ok ? o("bag") + "В корзину" : "Уточнить";
        const i = e.doors[0], f = i.custom ? null : A.prices[i.w];
        t(".ax-cost b").textContent = k(f), t(".ax-cost span").textContent = f ? "за полотно " + i.w / 10 + " × 200 см" : "нестандартный размер";
    }
    function Y(e,change=false) {
        const previous=change?[A.box[d.value]?.label,A.casing[u.value]?.label]:[];
        L = e, A = window.AlberoCalc.info(e), U(t("#al-modal-img"), e), t("#al-modal-name").textContent = e.n, 
        t("#al-modal-cat").textContent = "ALBERO · " + e.c, t("#al-modal-status").textContent = e.s + (e.lead ? " · ориентир " + e.lead : ""), 
        t("#al-modal-desc").textContent = N(e), J(d, A.box), J(u, A.casing), t(".ax-trim").hidden = A.hidden, 
        variants.update(e.key);
        if(!change){
            s.value=""; t(".ax-comment").open=false; p.replaceChildren(); V();
            H(c); r.scrollTop=t(".ax-summary").scrollTop=0;
        }else{
            let reset=false;
            for(const [select,parts,old] of [[d,A.box,previous[0]],[u,A.casing,previous[1]]]){
                if(!old)continue;
                const same=parts.findIndex(x=>x.label===old);
                if(same>=0)select.value=String(same);else reset=true;
            }
            for(const row of p.children){
                const check=t('[data-field=noDobor]',row);
                check.closest('label').hidden=!A.dobor.length;
                if(!A.dobor.length)check.checked=false;
            }
            W();
            if(reset)B('Погонаж изменился. Проверьте коробку и наличники.',c);
        }
        peek.querySelector("b").textContent=e.model;
        peek.querySelector("small").textContent=e.finish;
        updatePeek();
    }
    const Z = (product = L) => "https://magazin-dveri-i-pola.ru/albero?aldoor=" + product.key;
    async function G(e, n) {
        try {
            return await navigator.clipboard.writeText(e), void B("Скопировано", n);
        } catch {}
        const o = a("textarea");
        o.readOnly = !0, o.value = e, o.style.cssText = "position:fixed;inset:0;opacity:0", 
        n.append(o), o.select();
        let c = !1;
        try {
            c = document.execCommand("copy");
        } catch {}
        o.remove(), c ? B("Скопировано", n) : (t("textarea", i).value = e, t("details", i).open = !0, 
        H(i), t("textarea", i).select(), B("Выделенный текст можно скопировать вручную.", i));
    }
    function prepareContact(product, summary) {
        const brief = "Здравствуйте, Александр! Меня интересует дверь ALBERO · " + product.c + " · " + product.n + ".\nАртикул магазина · ALB-" + product.key.toUpperCase() + "\n" + Z(product);
        const message = brief + (summary ? "\n\n" + summary : "\nПодскажите, пожалуйста, цену и срок поставки.");
        const base = "https://t.me/Van_Aleksandr_Z?text=";
        const draft = base + encodeURIComponent(message);
        const full = draft.length < 1950;
        t("#ax-tg").href = full ? draft : base + encodeURIComponent(brief);
        const hint = summary ? "В Telegram откроется черновик с расчётом." : "В Telegram откроется черновик сообщения.";
        t(".ax-sub", i).textContent = full ? hint + " Для MAX и ВКонтакте скопируйте текст и вставьте в чат." : "Скопируйте полный расчёт и вставьте в чат. В Telegram откроется краткий черновик с моделью.";
        t("textarea", i).value = message;
        t("details", i).open = false;
    }
    function openInquiry(product) {
        prepareContact(product);
        H(i);
    }
    function K() {
        prepareContact(L, R.summary);
    }
    function Q() {
        K(), H(i);
    }
    t("[data-add]").onclick = () => {
        const e = V();
        e.scrollIntoView({
            block: "center"
        }), t("[data-field=w]", e).focus({
            preventScroll: !0
        });
    }, t(".ax-photo").onclick = () => {
        U(t("img", l), L, !0), H(l);
    }, r.oninput = W, r.onchange = e => {
        "custom" === e.target.dataset.field && e.target.checked && (t(".ax-comment").open = !0), 
        W();
    }, n("[data-talk]").forEach(e => e.onclick = Q), t("[data-copy]", i).onclick = () => G(t("textarea", i).value, i), 
    t("[data-copy]", r).onclick = () => {
        K(), G(R.summary + "\nАртикул магазина · ALB-" + L.key.toUpperCase() + "\n" + Z(), c);
    }, t("[data-share]").onclick = () => {
        K(), G(Z(), c);
    }, t("[data-cart]").onclick = () => {
        if (!window.MDPCart?.open) return B("Корзина недоступна. Напишите Александру.", c);
        c.close();
        window.MDPCart.open();
    }, t("[data-buy]").onclick = () => {
        if (W(), R.ok) if (window.MDPCart?.add) {
            try {
                if(window.MDPCart.add(R.cartItem)===false) throw new Error("MDPCart");
            } catch {
                return void B("Не удалось добавить. Скопируйте расчёт и напишите Александру.", c);
            }
            c.close(), window.MDPCart.open ? window.MDPCart.open() : B("Комплект в корзине");
        } else B("Корзина недоступна. Скопируйте расчёт или напишите Александру.", c); else Q();
    };
    X();
  })();
 }
})();
