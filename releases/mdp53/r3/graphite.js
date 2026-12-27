'use strict';
MDP2.register('graphite',async(io,host)=>{
 // CSS is also recoverable through the pinned loader when its direct stylesheet failed.
 const css=document.getElementById('mdp53-theme');
 if(css&&!getComputedStyle(host).getPropertyValue("--wrap")&&!document.getElementById('mdp53-recovered')){
  const sheet=document.createElement('style');sheet.id='mdp53-recovered';
  sheet.textContent=io.text(await io.get(["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/r3/store.css","A7n+n/tBSLrkGULs8NudrdGHb0eJYRb+0/UdzqhmeSw="],true)).replaceAll('url(art/','url(https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@03dae4e326ad25011bd23fa0a304ac17707cafac/releases/mdp53/r3/art/');
  css.after(sheet);
 }
 const ready=()=>!!window.MDPCart?.previewMany;
 const mediaJob=io.rows([["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/r3/media.json","rTbq/NE4l8DR9iUc63qrfWIeqi4poPtniedVevUOn4Y="]]).then(x=>x[0],()=>({}));
 const docsJob=io.rows([["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/r3/docscards.json","rExiJQoY5wTnAfKuZltY4XVw2IExuUk0nAnN2PqamS8="]]).then(x=>x[0],()=>null);
 // The receipt of one factory does not depend on unrelated stock.
 const sources53=[["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/catalogs/albero/products.json","5zZmlBcaRLkHiJtulEfuU4fu/rvm8RKGcCHcE90QLiw="],["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/catalogs/utdoors/products.json","6PMj98ULKbJsPmRMr+q1TGxwf8iSIdAtAa2nr0giYbU="],["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/catalogs/vfd/products.json","vag1GnPqoipofjPUX59007EtUCqhnXRgqZSJPvsMpB8="],["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/catalogs/laminat/products.json","3ttgDR9zmfoq1AB3ZuoElzy71e9R+sixyRjckNg6Cuk="],["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/catalogs/linoleum/products.json","kyNSJlfMez0ZxA6ZUEjFYO1Tjm6OU+jQANZaRHC2u1c="],["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/catalogs/vhodnye-dveri/products.json","v6kX14js8IAaoLtRW0B3DiDEiGsyco4l4UFBGSsm5hA="],["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/catalogs/vh-utdoors/products.json","vQTTk1Q+xmOdiLtzBPyMErYPSTdDZnHjVevFYp3cW00="],["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/catalogs/cmdoors/products.json","lu5spg2Ru7LNpgnb5cLRQNteAoo7hlKBNk0+8P5i2q0="],["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/catalogs/vandraft/products.json","UbbqA6/lr5Tu4DXjXSNmQfHKDvDjFQClyLyU73kp3cA="],["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/catalogs/furnitura/products-0.json","N6Rs7aJQMG6cw/ZuPm59kWGrIXXFXXtrUSXcJEWlX40="],["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/catalogs/furnitura/products-1.json","F1dH23+vRSBDZQMA+EmNL/TgE0ajDrnuiSA7ELeJDSw="],["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/catalogs/furnitura/specs.json","OlL+oYzkCqR79cqiRS0CUP0wtelkj5yC+Q4lR3ZKUh4="]];
 const project53=host.dataset.mode==='project';
 const page53=host.dataset.slug;
 const group53=row=>row[1].split('/')[3];
 const doors53=new Set(['vhodnye-dveri','vh-utdoors','cmdoors','vandraft']);
 const needed53=sources53.map(group53).map((g,i)=>
   (project53||(page53==='vhodnye-dveri'?doors53.has(g):page53===g))?i:-1).filter(i=>i>=0);
 if(!needed53.length)throw Error('Раздел не найден');
 const payload53=[], unavailable53=new Set();
 async function read53(indices) {
  // Keep the 5.3 concurrency bound and let io.get verify every response.
  const queue=indices.values();
  await Promise.all(Array.from({length:Math.min(3,indices.length)},async()=>{
   for (const i of queue) {
    try {
     const [obj]=await io.rows([sources53[i]]);
     if(!obj||typeof obj!=='object')throw Error('Пустой каталог');
     payload53[i]=obj;unavailable53.delete(i);
    } catch {unavailable53.add(i)}
   }
  }));
 }
 await read53(needed53);
 const missing53=()=>new Set(Array.from(unavailable53,i=>group53(sources53[i])));
 function makeRetail(payload){
const source=Object.fromEntries(["albero","utdoors","vfd","laminat","linoleum","vhodnye-dveri","vh-utdoors","cmdoors","vandraft"].map((g,i)=>[g,payload[i]])),factories={"albero":(()=>{const window={};
!function() {
    "use strict";
    const e = [ "Телескопическая коробка 70×28×2070 мм", "Плоский наличник 24×70×2150 мм", "Плоский наличник 24×90×2150 мм", "Добор 10×100×2070 мм", "Добор 10×150×2070 мм", "Добор 10×200×2070 мм", "Добор 10×320×2070 мм", "Коробка с уплотнителем 80×32×2070 мм", "Коробка МДФ 70×28×2070 мм", "Коробка с уплотнителем 70×32×2070 мм", "Добор 12×100×2070 мм", "Добор 12×150×2070 мм", "Добор 12×200×2070 мм", "Коробка с уплотнителем 70×28×2070 мм", "Коробка 70×28×2070 мм", "Коробка 80×32×2070 мм", "Плоский / резной наличник 24×70×2150 мм", "Ступенчатый наличник 36×90×2150 мм", "Прямая коробка с уплотнителем 70×26×2070 мм", "Плоский наличник 8×70×2150 мм", "Телескопическая коробка с уплотнителем 70×28×2070 мм", "Телескопическая коробка с уплотнителем 80×30×2070 мм", "Коробка с уплотнителем 80×30×2070 мм (притвор 44)", "Добор 10×320×2400 мм", "Плоский наличник Vinyl 24×70×2150 мм", "Плоский наличник Vinyl 24×90×2150 мм", "Добор Vinyl 10×100×2070 мм", "Добор Vinyl 10×150×2070 мм", "Добор Vinyl 10×200×2070 мм" ], o = [ [ "megapolis_ecoshpon", "Мегаполис · эко-шпон", [ [ 0, 95e3 ] ], [ [ 1, 50100 ], [ 2, 60100 ] ], [ [ 3, 65400 ], [ 4, 79100 ], [ 5, 99300 ], [ 6, 158800 ] ] ], [ "graphika_vinyl", "Графика · Vinyl PRO", [ [ 7, 163e3 ], [ 8, 124300 ] ], [ [ 1, 68200 ], [ 2, 87700 ] ], [ [ 3, 85300 ], [ 4, 100600 ], [ 5, 124700 ], [ 6, 199400 ] ] ], [ "graphika_cpl", "Графика · ЦПЛ", [ [ 9, 95e3 ] ], [ [ 1, 53600 ] ], [ [ 10, 64300 ], [ 11, 7e4 ], [ 12, 84600 ] ] ], [ "graphika_beton", "Графика · бетон", [ [ 13, 97600 ] ], [ [ 1, 52e3 ] ], [ [ 3, 67900 ], [ 4, 81700 ], [ 5, 102900 ] ] ], [ "contour_pet", "Контур · ПЭТ", [ [ 7, 155300 ], [ 8, 118300 ] ], [ [ 1, 65e3 ], [ 2, 83500 ] ], [ [ 3, 81300 ], [ 4, 95900 ], [ 5, 118800 ], [ 6, 189900 ] ] ], [ "contour_vinyl", "Контур · Vinyl PRO", [ [ 7, 163e3 ], [ 8, 124300 ] ], [ [ 1, 68200 ], [ 2, 87700 ] ], [ [ 3, 85300 ], [ 4, 100600 ], [ 5, 124700 ], [ 6, 199400 ] ] ], [ "contour_cpl", "Контур · CPL", [ [ 9, 95e3 ], [ 7, 104500 ] ], [ [ 1, 50100 ], [ 2, 60100 ] ], [ [ 10, 65400 ], [ 11, 79100 ], [ 12, 99300 ] ] ], [ "vinyl_empire", "Виниловый погонаж · Империя / Галерея", [ [ 14, 163e3 ], [ 15, 163e3 ], [ 8, 124200 ] ], [ [ 16, 68200 ], [ 2, 87700 ], [ 17, 111e3 ] ], [ [ 3, 85300 ], [ 4, 100600 ], [ 5, 124700 ], [ 6, 199400 ] ] ], [ "trend", "Тренд · EcoTex", [ [ 18, 55400 ] ], [ [ 19, 25200 ] ], [ [ 5, 75e3 ] ] ], [ "west", "West · Soft Touch", [ [ 20, 104200 ] ], [ [ 1, 55400 ] ], [ [ 3, 72700 ], [ 4, 87100 ], [ 5, 100300 ] ] ], [ "enamel", "Эмаль · стандартный погонаж", [ [ 21, 154700 ] ], [ [ 1, 68900 ], [ 2, 90700 ], [ 17, 111e3 ] ], [ [ 3, 101100 ], [ 4, 140200 ], [ 5, 173200 ], [ 6, 277300 ] ] ], [ "skin", "Стиль · эконом-погонаж", [ [ 20, 68900 ] ], [ [ 1, 41300 ] ], [ [ 3, 52300 ], [ 4, 64800 ], [ 5, 79900 ] ] ], [ "status_enamel", "Status · эмаль", [ [ 22, 170200 ] ], [ [ 1, 68900 ] ], [ [ 3, 101100 ], [ 4, 140200 ], [ 5, 173200 ], [ 23, 415700 ] ] ], [ "lava", "Lava · Vinyl", [ [ 22, 170200 ] ], [ [ 24, 68200 ], [ 25, 87700 ] ], [ [ 26, 85300 ], [ 27, 100600 ], [ 28, 124700 ] ] ], [ "hidden", "Скрытые двери", [], [], [] ], [ "gallery", "Галерея · виниловый погонаж", [ [ 14, 163e3 ], [ 15, 163e3 ], [ 8, 124200 ] ], [ [ 16, 68200 ], [ 2, 87700 ], [ 17, 105700 ] ], [ [ 3, 85300 ], [ 4, 100600 ], [ 5, 124700 ], [ 6, 199400 ] ] ] ], t = [ [ 1, 690043, 724545 ], [ 3, 690043, 724545 ], [ 2, 690043, 724545 ], [ 1, 835790, 877580 ], [ 1, 965761, 1014049 ], [ 3, 835790, 877580 ], [ 1, 829785, 871274 ], [ 3, 829785, 871274 ], [ 3, 965761, 1014049 ], [ 5, 690150, 724658 ], [ 4, 849366, 891834 ], [ 4, 923731, 969918 ], [ 6, 954226, 1001937 ], [ 5, 829785, 871274 ], [ 4, 973165, 1021823 ], [ 4, 1047530, 1099907 ], [ 0, 589456, 618929, 1 ], [ 0, 589456, 618929 ], [ 0, 597836, 627728 ], [ 0, 606298, 636613, 1 ], [ 0, 660646, 693678 ], [ 0, 733501, 770176 ], [ 0, 795650, 835433 ], [ 0, 812549, 853177 ], [ 0, 964840, 1013082 ], [ 7, 970559, 1019087, 1 ], [ 7, 1100647, 1155679, 1 ], [ 7, 1147266, 1204629 ], [ 7, 1249749, 1312237 ], [ 7, 1625769, 1707057 ], [ 7, 1317071, 1382924 ], [ 7, 1665264, 1748527, 1 ], [ 7, 1711034, 1796586 ], [ 7, 1711787, 1797376 ], [ 7, 1749238, 1836700, 1 ], [ 7, 958369, 1006288 ], [ 7, 1127451, 1183823 ], [ 7, 1421065, 1492119 ], [ 8, 443079, 465233 ], [ 8, 493196, 517856 ], [ 9, 695304, 730069 ], [ 9, 756484, 794308 ], [ 9, 777540, 816417 ], [ 9, 734814, 771554 ], [ 14, 2242955, 2242955 ], [ 14, 2579399, 2579399 ], [ 10, 1318875, 1384818, 1 ], [ 10, 1407747, 1478134 ], [ 10, 1614458, 1695181 ], [ 10, 1762250, 1850362 ], [ 10, 2114868, 2220612 ], [ 10, 2374059, 2492762 ], [ 10, 2905602, 3050883, 1 ], [ 10, 2726059, 2862362 ], [ 10, 3381305, 3550370, 1 ], [ 10, 3065245, 3218507 ], [ 10, 3107601, 3262981 ], [ 10, 1554413, 1632134, 1 ], [ 11, 898822, 943764 ], [ 11, 1032431, 1084053 ], [ 11, 1046603, 1098933 ], [ 11, 1179687, 1238672 ], [ 11, 1432852, 1504495 ], [ 10, 1794324, 1884040 ], [ 10, 1910901, 2006446 ], [ 10, 1738458, 1825381 ], [ 15, 1634707, 1716443 ], [ 15, 2139734, 2246720 ], [ 15, 1720831, 1806872, 1 ], [ 15, 1720831, 1806872 ], [ 15, 1828025, 1919427 ], [ 15, 2417655, 2538538 ], [ 12, 1895700, 1895700 ], [ 12, 2175600, 2175600 ], [ 12, 2266900, 2266900 ], [ 12, 2297300, 2297300 ], [ 13, 4145600, 4145600 ] ], i = e => Math.round(100 * e), n = e => "number" == typeof e ? e : "string" == typeof e && /^\d+$/.test(e.trim()) ? Number(e) : NaN, r = new Intl.NumberFormat("ru-RU", {
        maximumFractionDigits: 2
    }), l = e => r.format(e) + " ₽", s = e => String(e ?? "").trim(), a = new Intl.DateTimeFormat("ru-RU", {
        timeZone: "Europe/Moscow"
    });
    function c(o, t) {
        return o.map(([o, i]) => {
            const n = e[o], r = n.match(/(\d+)×(\d+)×(\d+)/), l = {
                label: n,
                price: i / 100,
                len: +r[3]
            };
            return "box" === t && (l.depth = +r[1]), "dobor" === t && (l.width = +r[2]), l;
        });
    }
    function d(e) {
        const i = t[n(e?.r)], r = [ 600, 700, 800, 900 ];
        if (!i) return {
            price: null,
            prices: {},
            widths: r,
            profile: "",
            title: "",
            hidden: !1,
            box: [],
            casing: [],
            dobor: []
        };
        const [l, s, a, d] = i, [u, p, m, b, h] = o[l], f = s / 100, w = {
            600: f,
            700: f,
            800: f,
            900: a / 100
        };
        return d && (w[400] = f), {
            price: f,
            prices: w,
            widths: r,
            profile: u,
            title: p,
            hidden: "hidden" === u,
            box: c(m, "box"),
            casing: c(b, "casing"),
            dobor: c(h, "dobor")
        };
    }
    function u(e, o, t) {
        const n = [];
        for (const e of o) for (let o = 0; o < (t ? e.sides : 1); o++) n.push(e.h, e.h, e.w);
        if (!n.length) return {
            item: e,
            len: e?.len || 0,
            sticks: 0,
            total: 0
        };
        if (!e || !n.every(o => o <= e.len)) return {
            item: e,
            len: e?.len || 0,
            sticks: null,
            total: null
        };
        const r = [];
        for (const o of n.sort((e, o) => o - e)) {
            const t = r.findIndex(e => e >= o + 3);
            -1 === t ? r.push(e.len - o) : r[t] -= o + 3;
        }
        return {
            item: e,
            len: e.len,
            sticks: r.length,
            total: r.length * i(e.price) / 100
        };
    }
    const p = {
        invalid: "Укажите толщину стены целым числом от 1 до 1000 мм и выберите наличники.",
        width: "Размер полотна требует индивидуального расчёта.",
        custom: "Для нестандартного размера нужен индивидуальный расчёт.",
        price: "Цена полотна требует уточнения.",
        parts: "Проверьте выбранные комплектующие.",
        hidden: "Алюминиевую систему для скрытой двери нужно рассчитать отдельно.",
        dobor: "Для этой стены нужен нестандартный добор. Обратитесь к Александру."
    }, m = (e, o) => e[n(void 0 === o ? 0 : o)] || null;
    window.AlberoCalc = {
        info: d,
        calculate: function(e, o = {}) {
            const t = d(e), r = t.hidden, c = m(t.box, o.box), b = m(t.casing, o.casing), h = void 0 === o.doors ? [ {} ] : Array.isArray(o.doors) ? o.doors : [], f = s(o.note), w = s(e?.n), g = s(e?.c), k = s(e?.i), y = Array.from(h, e => {
                const o = e || {}, i = n(void 0 === o.w ? 800 : o.w), l = n(void 0 === o.h ? 2e3 : o.h), s = n(void 0 === o.wall ? 120 : o.wall), a = n(void 0 === o.sides ? 2 : o.sides), d = !!o.custom, u = !r && !!o.noDobor, m = !!e && Number.isInteger(s) && s >= 1 && s <= 1e3 && [ 0, 1, 2 ].includes(a);
                let h = d ? "custom" : m ? t.widths.includes(i) && 2e3 === l ? w && g && t.prices[i] ? r ? "hidden" : !c || a && !b ? "parts" : "ok" : "price" : "width" : "invalid";
                const f = [ "ok", "hidden", "parts" ].includes(h) ? t.prices[i] : null, k = "ok" === h ? Math.max(0, s - c.depth) : 0, y = !u && k && t.dobor.find(e => e.width >= k) || null;
                return !k || u || y || (h = "dobor"), {
                    w: i,
                    h: l,
                    wall: s,
                    sides: a,
                    custom: d,
                    noDobor: u,
                    valid: m,
                    code: h,
                    status: p[h] || (u ? "Без добора по вашему выбору." : y ? "Добор " + y.width + " мм" + (y.width > k ? ", подрезка до " + k + " мм." : ".") : "Добор не требуется."),
                    leafPrice: f,
                    requiredDobor: k,
                    dobor: y
                };
            }), x = y.filter(e => "ok" === e.code || "dobor" === e.code), v = u(c, x), D = u(b, x, !0), _ = new Map;
            for (const e of x) e.dobor && (_.has(e.dobor) || _.set(e.dobor, []), _.get(e.dobor).push(e));
            const A = Array.from(_, ([e, o]) => u(e, o)), I = e => e.reduce((e, o) => e + i(o ?? 0), 0) / 100, N = I(y.map(e => e.leafPrice)), j = I(A.map(e => e.total)), P = I([ N, v.total, D.total, j ]) || null, R = y.find(e => "ok" !== e.code), V = y.length ? R ? R.status : [ v, D, ...A ].some(e => null === e.sticks) ? "Проверьте длину погонажа с Александром." : P ? "" : p.price : "Добавьте хотя бы одну дверь.", L = !V, O = L ? P : null, T = y.filter(e => null != e.leafPrice).length, B = e => e.custom ? "нестандартный размер" : Number.isInteger(e.w) && Number.isInteger(e.h) ? e.w + "×" + e.h + " мм" : "размер уточнить", C = y.map((e, o) => {
                const t = [ "без наличника", "наличник с одной стороны", "наличник с двух сторон" ][e.sides];
                return [ "Дверь " + (o + 1), B(e), Number.isInteger(e.wall) && e.wall > 0 && e.wall <= 1e3 ? "стена " + e.wall + " мм" : "толщину уточнить", !r && t, null != e.leafPrice ? "полотно " + l(e.leafPrice) : "", e.status ].filter(Boolean).join(" · ");
            }), S = [ v, D, ...A ].filter(e => e.item && e.sticks).map(e => e.item.label + " · " + e.sticks + " шт. × " + l(e.item.price) + " = " + l(e.total)), U = w.includes(g) ? w : g + " · " + w, q = [ "ALBERO · " + a.format(new Date), U, ...C, T ? "Полотна · " + T + " шт. · " + l(N) : "", ...S, L ? "Итого за комплект · " + l(O) : P ? "Известные позиции · " + l(P) + ". Полная стоимость по запросу." : "Стоимость по запросу.", L || R ? "" : V, f ? "Комментарий · " + f : "", "Фурнитура, доставка и установка в сумму не входят." ].filter(Boolean).join("\n");
            let E = null;
            if (L) {
                const o = y.map((e, o) => [ y.length > 1 ? "№" + (o + 1) + " " + B(e) : "", "стена " + e.wall + " мм", [ "без наличника", "наличник с одной стороны", "наличник с двух сторон" ][e.sides], e.noDobor ? "добор отключён" : e.dobor ? "добор " + e.dobor.width + (e.dobor.width === e.requiredDobor ? "" : "→" + e.requiredDobor) + " мм" : "без добора" ].filter(Boolean).join(", ")), n = {
                    [y.length > 1 ? "Проёмы" : "Проём"]: o.join(" | "),
                    "Погонаж": [ v, D, ...A ].filter(e => e.sticks).map(e => e.item.label.replace("Телескопическая ", "Телескоп. ").replace("с уплотнителем", "с уплотн.") + " × " + e.sticks).join(" | ")
                };
                f && (n["Комментарий"] = f);
                const r = k.match(/\/([a-f0-9]{8})[a-f0-9]{24}\.\w+$/i), l = "ALB-" + (r ? r[1].toUpperCase() : (g + " " + w).toUpperCase().replace(/[^A-ZА-ЯЁ0-9]+/g, "-").replace(/^-|-$/g, ""));
                E = {
                    id: [ "albero-set", l, e.r, t.box.indexOf(c), t.casing.indexOf(b), ...y.map(e => [ e.w, e.wall, e.sides, +e.noDobor ].join("_")), i(O), encodeURIComponent(JSON.stringify(f)) ].join("-"),
                    sku: l,
                    title: "ALBERO · " + U,
                    category: "Межкомнатные двери",
                    unit: "компл.",
                    price: O,
                    quantity: 1,
                    image: k,
                    size: y.map(B).join(", "),
                    options: n,
                    description: q
                };
            }
            return {
                doors: y,
                box: c,
                boxLen: v.len,
                boxSticks: v.sticks,
                boxTotal: v.total,
                casing: b,
                casingLen: D.len,
                casingSticks: D.sticks,
                casingTotal: D.total,
                doborRows: A,
                doborTotal: j,
                leafTotal: N,
                standardCount: T,
                total: O,
                partial: P,
                ok: L,
                error: V,
                summary: q,
                cartItem: E
            };
        }
    };
}();

return window})(),
"utdoors":(()=>{const window={};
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

return window})(),
"vfd":(()=>{const window={};
(()=>{
'use strict';
const money=n=>Number.isFinite(+n)&&+n>0?+n:0;
const num=x=>typeof x==='number'?x:typeof x==='string'&&/^\d+$/.test(x.trim())?Number(x):NaN;
const text=x=>String(x??'').trim();
const bars=n=>n>0?2*n+Math.ceil(n/2):0;
const rub=n=>new Intl.NumberFormat('ru-RU').format(n)+' ₽';
function info(p){
 const sizes=(p.priceBySize||[]).map((s,index)=>{
  const [w,h]=String(s.size).split(/[*xх×]/i).map(Number);
  return {index,w,h,size:s.size,code:text(s.code),price:money(s.price)||money(s.estimate),
   estimated:!money(s.price)&&!!money(s.estimate),label:w&&h?w/10+' × '+h/10+' см':s.size}
 });
 const size=sizes.find(s=>s.w===800&&s.price&&!s.estimated)||sizes.find(s=>s.price&&!s.estimated)||sizes.find(s=>s.price)||sizes[0]||{};
 const box=[],casing=[],dobor=[],extras=[];
 (p.accessories||[]).forEach(({name,price},index)=>{
  const label=text(name);
  if(/раздвиж|^track\b|направляющ|^set\s*4\b|ролик/i.test(label))return;
  const a=/короб/i.test(label)?box:/наличник/i.test(label)?casing:/добор/i.test(label)?dobor:extras;
  const dim=label.match(/(\d{3,4})\s*[xх×*]\s*(\d{2,3})\s*[xх×*]\s*(\d{1,3})/i);
  a.push({index,label,price:money(price),width:dim?+dim[2]:0})
 });
 [box,casing,dobor].forEach(a=>a.sort((x,y)=>x.width-y.width));
 const kitPrice=money(p.kitPrice),reference=money(p.price)||sizes.find(s=>s.price&&!s.estimated)?.price;
 const hasKit=!!(reference&&kitPrice>reference&&/короб/i.test(p.kitDescription)&&/наличник/i.test(p.kitDescription));
 const openings=[{value:'',label:'Без дополнительной системы',price:0,kitCharge:0,leaves:1}];
 // Preserve the original option IDs, so a saved 1:0 or 1:1 can never become a swing door.
 const standard=money(p.doorTypes?.[0]?.options?.[0]?.setPrice);
 if(/^распаш/i.test(p.doorTypes?.[0]?.name))for(const [j,o] of p.doorTypes[0].options.entries()){
  const price=money(o.setPrice),leaves=+o.doorQuantity;
  openings.push({value:'0:'+j,leaves,label:p.doorTypes[0].name+' · '+leaves+(leaves===1?' полотно':' полотна'),price,
    kitCharge:standard&&price-standard>2?price-standard:0})
 }
 const manual=!box.length?'Коробку и наличники для этой модели нужно подобрать отдельно.':
   /серебро/i.test(p.name+' '+p.fullName)&&box.some(z=>/макоре/i.test(z.label))?'Для цвета «Эмаль серебро» нужно уточнить подходящие коробку и наличники.':'';
 const preferred=(list,key)=>list.findIndex(x=>x.price&&(!p.trim||x.index===p.trim[key]));
 return {sizes,defaultSize:size.index,price:size.price||null,hasKit,kitPrice,reference,mode:hasKit?'kit':'leaf',manual,box,casing,dobor,extras,openings,defaultOpening:openings.find(o=>o.value&&o.leaves===1)?.value||'',defaultBox:preferred(box,'box'),defaultCasing:preferred(casing,'casing')}
}
// Older cart records store the configuration as text. Never use a saved quote as form defaults.
const skuFor=p=>'VFD-'+p.id.toUpperCase().replace(/\s+/g,'-');
function retired(state){
 const opt=state.options||{};
 const values=[state.opening,state.mode,opt['Проём'],opt['Проёмы'],opt['Открывание'],opt['Состав']];
 return state.sliding===true||values.some(v=>/^1:[01]$|раздвиж|slid(?:e|ing)|^track\b|направляющ|set\s*4\b|ролик/i.test(text(v)));
}
function calculate(p,state={}){
 const m=info(p),mode=state.mode??m.mode,kit=mode==='kit'||mode==='folding';
 const fold=mode==='folding'?p.folding:null;
 const foldedSize=fold&&m.sizes.find(s=>s.size===fold.size);
 const rows=state.doors===undefined?[{}]:Array.isArray(state.doors)?state.doors:[];
 // Fail closed on old links, cart snapshots and removed extra IDs, including mixed orders.
 const stale=retired(state)||rows.some(e=>e&&(retired(e)||(e.opening!==undefined&&!m.openings.some(o=>o.value===e.opening))));
 const missingExtra=(state.extras||[]).some(e=>!m.extras.some(o=>o.index===num(e?.index)));
 if(stale||missingExtra){
  const error='Сохранённая комплектация недоступна для пересчёта. Начните новый расчёт или обратитесь к менеджеру.';
  const summary='ВФД · '+text(p.fullName||p.name)+'\nРасчёт по запросу. '+error;
  return {ok:false,error,issues:[error],total:null,estimated:false,warning:'',codes:'',partial:null,cartItem:null,summary,short:summary,doors:[],lines:[],leafCount:0}
 }
 const box=m.box[num(kit?m.defaultBox:state.box??m.defaultBox)],casing=m.casing[num(kit?m.defaultCasing:state.casing??m.defaultCasing)];
 // On individually priced factory sets match the extension profile to the frame.
 const extensions=!p.trim?m.dobor:m.dobor.filter(x=>box?.index===p.trim.box
    ?p.trim.extensions.includes(x.index):/телескоп/i.test(x.label)===/телескоп/i.test(box?.label));
 const name=text(p.fullName||p.name),note=text(state.note);
 const issues=[],lines=[],groups=new Map();
 function issue(s){if(s&&!issues.includes(s))issues.push(s)}
 function line(label,qty,sum,detail=''){if(qty&&sum>0)lines.push({label,qty,sum,detail})}
 if(!rows.length)issue('Добавьте дверной проём.');
 if((kit&&!m.hasKit)||(!kit&&mode!=='leaf')||!name||!p.id)issue('Уточните комплектацию.');
 if(mode==='folding'&&(!foldedSize||fold.leaves!==2||!money(fold.unit)||!money(fold.price)))issue('Уточните складную комплектацию.');
 issue(m.manual);
 let leafCount=0,baseSum=0,leafSum=0,qty=0,extraLeaves=0,sidesCount=0;
 const doors=rows.map((entry,i)=>{
  const e=entry||{};
  const selected=m.sizes[num(e.sizeIndex===undefined?(foldedSize?.index??m.defaultSize):e.sizeIndex)];
  const opening=m.openings.find(o=>o.value===(e.opening===undefined?m.defaultOpening:e.opening));
  const {w,h,size,label}=selected||{};
  const custom=!!e.custom,noDobor=!!e.noDobor;
  const wall=num(e.wall===undefined?100:e.wall),sides=kit?2:num(e.sides===undefined?2:e.sides);
  const validWall=Number.isInteger(wall)&&wall>=50&&wall<=600;
  const validSides=[0,1,2].includes(sides);
  // A folding offer is a pair of dedicated leaves. Its unit price never fills a regular size.
  const leafPrice=custom?0:fold?(selected&&selected===foldedSize?money(fold.unit):0):selected?.price||0;
  const op=fold?{label:'Складная ER1 · 2 створки',leaves:fold.leaves,kitCharge:0}:opening||m.openings[0],leaves=op.leaves;
  const requiredDobor=validWall&&box?.width?Math.max(0,wall-box.width):0;
  const dobor=!noDobor&&!m.manual&&requiredDobor?extensions.find(x=>x.width>=requiredDobor)||null:null;
  let error=custom?'Для нестандартного размера укажите ширину и высоту в комментарии.':
   !entry||!w||!h||!leafPrice?'Уточните цену полотна этого размера.':
   m.manual||(!validWall?'Укажите толщину стены целым числом от 50 до 600 мм.':
   !validSides?'Укажите число сторон для наличника.':
   !opening||![1,2].includes(leaves)||(op.value&&!op.price&&kit)?'Уточните стоимость системы открывания.':
   !noDobor&&!box?.width?'Уточните глубину коробки.':
   !noDobor&&requiredDobor&&!dobor?.price?'Нужен индивидуальный расчёт добора.':'');
  if(error&&error!==m.manual)issue('Проём '+(i+1)+'. '+error);
  const status=error||(noDobor?'Без добора по вашему выбору.':!dobor?'Добор не требуется.':'Добор '+dobor.width+' мм'+(dobor.width===requiredDobor?'':', подрезка до '+requiredDobor+' мм')+'.');
  const unit=leafPrice?(fold?money(fold.price):kit&&m.hasKit?m.kitPrice+leafPrice-m.reference:leafPrice):0;
  const openingCharge=kit&&!m.manual&&leafPrice?op.kitCharge:0;
  const other=fold?0:leafPrice*(leaves-1);
  if(unit){qty++;baseSum+=unit;leafCount+=leaves;extraLeaves+=leaves-1;leafSum+=other}
  if(validSides)sidesCount+=sides;
  if(dobor?.price){if(!groups.has(dobor))groups.set(dobor,[]);groups.get(dobor).push(i+1)}
  return {size,w,h,label,code:custom?'':selected?.code,estimated:!!leafPrice&&(!!fold||!!selected?.estimated),wall:validWall?wall:null,sides,custom,noDobor,leafPrice:leafPrice||null,base:unit+other,openingCharge,opening:op,requiredDobor,dobor,status,error}
 });
 line(fold?'Складной комплект ER1':kit?'Полный комплект':'Полотно',qty,baseSum,fold?'2 створки по '+rub(fold.unit)+', коробка и 5 наличников':kit?'Коробка без порога и наличник с двух сторон включены':'');
 line('Дополнительное полотно',extraLeaves,leafSum);
 doors.forEach((d,i)=>line('Доплата за открывание',1,d.openingCharge,'Проём '+(i+1)+' · '+d.opening.label));
 if(!kit&&!m.manual&&rows.length){
  if(!box?.price)issue('Уточните цену коробки.');
  else line('Коробка',bars(rows.length),box.price*bars(rows.length),box.label);
  if(sidesCount){
   if(!casing?.price)issue('Уточните цену наличника.');
   else line('Наличник',bars(sidesCount),casing.price*bars(sidesCount),casing.label)
  }
 }
 for(const [item,ns] of groups)line('Добор '+item.width+' мм',bars(ns.length),bars(ns.length)*item.price,item.label+' · № '+ns.join(', '));
 const extras=new Map();
 for(const x of state.extras||[]){
  const item=m.extras.find(z=>z.index===num(x?.index));
  const q=num(x?.qty);
  if(!item?.price||!Number.isInteger(q)||q<1||q>99||extras.has(item)){issue('Проверьте цену и количество дополнительных позиций от 1 до 99.');continue}
  extras.set(item,q)
 }
 if(!m.manual)for(const [item,q] of extras)line(item.label,q,item.price*q);
 const partial=lines.reduce((s,l)=>s+l.sum,0)||null;
 if(!partial&&!issues.length)issue('Уточните стоимость.');
 const ok=!issues.length,total=ok?partial:null,error=issues.join(' ');
 const estimated=doors.some(d=>d.estimated);
 const codes=[...new Set(doors.map(d=>d.code).filter(Boolean))].join(', ');
 const totalLabel=ok?(estimated?'Предварительно ':'Итого ')+rub(total):'Расчёт по запросу.';
 const warning=fold?'Наличие, механизм, его стоимость и итог нужно подтвердить у менеджера.':estimated?'Цену и наличие выбранного размера нужно подтвердить.':'';
 const modeName=fold?'Складная ER1 · цена предварительная':m.manual?'Подбор комплекта':kit?'Полный комплект':'По отдельным позициям';
 const measure=d=>d.custom?'нестандартный размер':d.label?(fold?'2 × ':'')+d.label:'размер уточнить';
 const desc=doors.map((d,i)=>['№ '+(i+1),measure(d),d.code&&'арт. '+d.code,d.estimated&&'цена предварительная',d.wall?'стена '+d.wall+' мм':'стену уточнить',!m.manual&&d.opening.label,!m.manual&&['без наличника','наличник с одной стороны','наличник с двух сторон'][d.sides],!m.manual&&d.status].filter(Boolean).join(' · '));
 const summary=['ВФД · '+name,modeName,...desc,...lines.map(x=>x.label+' × '+x.qty+' · '+rub(x.sum)+(x.detail?' ('+x.detail+')':'')),totalLabel,warning,...issues.filter(i=>!i.startsWith('Проём ')),note?'Комментарий · '+note:'','Доставка и монтаж рассчитываются отдельно.'].filter(Boolean).join('\n');
 const brief=doors.map((d,i)=>[doors.length>1?'№'+(i+1):'',d.wall?'стена '+d.wall+' мм':'стену уточнить',!m.manual&&d.opening.label,!kit&&!m.manual&&['без наличника','наличник с одной стороны','наличник с двух сторон'][d.sides],!m.manual&&d.noDobor?'без добора':''].filter(Boolean).join(', ')).join(' | ');
 const composition=lines.map(x=>(x.detail&&!kit&&/^(Коробка|Наличник|Добор)/.test(x.label)?x.detail:x.label)+' × '+x.qty).join(' | ');
 const short=[doors.map(measure).join(', '),codes,brief,composition,ok?totalLabel:error,warning,note?'Комментарий · '+note:'','Без доставки и монтажа.'].filter(Boolean).join('\n');
 let cartItem=null;
 if(ok){
  const options={[doors.length===1?'Проём':'Проёмы']:brief,'Состав':composition};
  if(fold)options['Исполнение']='Складная ER1 · 2 створки на проём';
  if(note)options['Комментарий']=note;
  const key=JSON.stringify([p.id,total,options,p.image,doors.map(measure)]);
  let hash=2166136261;
  for(let i=0;i<key.length;i++)hash=Math.imul(hash^key.charCodeAt(i),16777619);
  // Keep the legacy configuration ID for existing baskets. The factory code identifies the leaf, not the assembly.
  if(codes)options[doors.length===1?'Артикул полотна':'Артикулы полотен']=codes;
  if(estimated)options['Предварительный расчёт']=rub(total)+' · '+warning;
  const sku=skuFor(p);
  cartItem={id:'vfd-set-'+sku+'-'+(hash>>>0).toString(36),sku,title:'ВФД · '+name+(fold?' · складная':''),category:'Межкомнатные двери',price:total,pricePending:estimated,quantity:1,unit:'компл.',image:fold?.image||p.image,size:doors.map(measure).join(', '),options,description:summary}
 }
 return {ok,error,issues,total,estimated,warning,codes,partial,cartItem,summary,short,doors,lines,leafCount}
}
window.VFDCalc={info,calculate,skuFor,retired};
})();

return window})(),
"laminat":(()=>{const window={};
/* EGGER. Пачки обеих сторон и подложка передаются в MDPCart отдельными позициями. */
(() => {
  'use strict';
  const money = n => Number.isFinite(n) ? n.toLocaleString('ru-RU', {
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2
  }) + ' ₽' : 'По запросу';
  const decimal = n => n.toLocaleString('ru-RU', {useGrouping:false,maximumFractionDigits:8});
  const m2 = n => decimal(n) + ' м²';
  const collection = p => p.collections?.length ? p.collections.join(' / ') : p.collection;
  const name = p => p.name.replace(/\s*\(выведен$/i,'');
  const fail = (field,error) => ({ok:false,field,error,total:null,lines:[],summary:'',warning:''});

  // Считаем площади целыми долями м². Так точное попадание в пачку не добавляет ещё одну.
  function units(value,digits) {
    const raw=String(value ?? '').trim().replace(',','.');
    if (!/^(?:\d+\.?\d*|\.\d+)$/.test(raw)) return NaN;
    const [whole,part='']=raw.split('.');
    if (/[1-9]/.test(part.slice(digits))) return NaN;
    const n=Number(whole + part.slice(0,digits).padEnd(digits,'0'));
    return Number.isSafeInteger(n) ? n : NaN;
  }
  const paired = p => /[A-Z0-9]+F4C[LR]$/.test(p?.id || '');
  function partner(p,products) {
    if (!paired(p) || !Array.isArray(products)) return null;
    const id=p.id.slice(0,-1)+(p.id.endsWith('L')?'R':'L');
    return products.find(q => q.id===id && q.class===p.class && q.thickness===p.thickness) || null;
  }

  function calculate(p,input={},products=[],underlays=[]) {
    if (!p?.key || !p.id || !p.name) return fail('product','Выберите ламинат.');
    const other=partner(p,products);
    if (paired(p) && !other) return fail('product','Уточните наличие второй стороны для укладки ёлочкой.');
    const room=units(input.area,6), percent=units(input.reserve ?? (other ? 0.07 : 0.05),2);
    if (!(room>0 && room<=10000*1e6)) return fail('area','Укажите площадь больше нуля и не более 10 000 м².');
    if (![0,5,7,10].includes(percent)) return fail('reserve','Выберите запас на подрезку.');
    const area=room/1e6, reserve=percent/100;
    const batch=other ? [p,other].sort((a,b)=>a.id.endsWith('L')?-1:1) : [p];
    const parts=batch.map(item=>({item,rate:units(item.price,2),size:units(item.pack,4)}));
    if (parts.some(x=>!(x.rate>0 && x.size>0))) return fail('product','Уточните цену и площадь упаковки.');
    const packageUnits=parts.reduce((s,x)=>s+x.size,0);
    const targetUnits=room*(100+percent);
    const packs=Math.ceil(targetUnits/(packageUnits*10000));
    const packCount=packs*parts.length, packArea=packageUnits/1e4;
    const target=targetUnits/1e8, coverage=packs*packageUnits/1e4;
    const leftover=(packs*packageUnits*100-room)/1e6;
    const lines=[], summary=[
      ['Ламинат EGGER',name(p),collection(p)].filter(Boolean).join(' · '),
      'Площадь помещения '+m2(area)+', запас '+percent+'%, требуется '+m2(target)+'.'
    ];
    let cents=0;
    for (const {item,rate,size} of parts) {
      // Не округляем цену пачки до умножения. Корзина округляет итог каждой строки до копейки.
      const exact=rate*size*packs;
      if (!Number.isSafeInteger(exact)) return fail('product','Проверьте цену и размеры пачки.');
      const subtotal=Math.floor((exact+5000)/10000);
      cents+=subtotal;
      const options={
        'Площадь помещения':m2(area),'Площадь с запасом':m2(target),'Запас на подрезку':percent+'%',
        'Артикул':item.id, 'Коллекция':collection(item),
        'Класс':item.class+' класс','Толщина':item.thickness+' мм',
        'Площадь одной пачки':m2(item.pack),'Цена за м²':money(item.price)
      };
      if (other) {
        options['Укладка ёлочкой']=batch.map(x=>x.id).join(' + ');
        options['Сторона']=item.id.slice(-2);
      }
      if (item.id==='EPL188') {
        options['Наличие']='Уточнить у менеджера';
        summary.push('Уточните наличие '+item.id+' у менеджера.');
      }
      lines.push({id:'egger:'+item.key,sku:item.id,title:'EGGER '+item.id+' — '+name(item),
        category:'Ламинат EGGER',image:item.preview || item.gallery?.[0] || '',price:rate*size/1e6,
        quantity:packs,quantityStep:1,unit:'пач.',pricePerM2:item.price,packArea:item.pack,options});
      summary.push(item.id+' · '+item.class+' класс, '+item.thickness+' мм · '+packs+' пач. по '+m2(item.pack)+' · '+money(subtotal/100));
    }
    const laminateTotal=cents/100;
    summary.push('Покрытие '+m2(coverage)+', остаток '+m2(leftover)+'.');
    let underlay=null;
    if (input.underlay!=null && input.underlay!=='') {
      const u=underlays.find(x=>x.id===input.underlay);
      const size=units(u?.packArea,4), rate=units(u?.price,2);
      if (!u || !(size>0 && rate>0)) return fail('underlay','Проверьте выбранную подложку.');
      // Подложка рассчитывается по чистой площади помещения, без запаса ламината.
      const qty=Math.ceil(room/(size*100)), subtotal=rate*qty;
      if (!Number.isSafeInteger(subtotal)) return fail('underlay','Уточните цену подложки.');
      const unit=u.unit==='рулон'?'рул.':u.unit==='пачка'?'пач.':'упак.';
      underlay={...u,packs:qty,coverage:qty*size/1e4,leftover:(qty*size*100-room)/1e6,total:subtotal/100};
      cents+=subtotal;
      lines.push({id:'egger-underlay:'+u.id,sku:u.id,title:'Подложка EGGER — '+u.name,category:'Подложка',
        price:u.price,quantity:qty,quantityStep:1,unit,packArea:u.packArea,
        options:{'Тип':u.type,'Площадь помещения':m2(area),'Площадь одной упаковки':m2(u.packArea),'Расчёт':u.packLabel}});
      summary.push('Ламинат '+money(laminateTotal)+'.','Подложка '+u.name+' · '+qty+' '+unit+' по '+m2(u.packArea)+' · '+money(underlay.total));
    }
    const total=cents/100;
    const warning=other?'Для укладки ёлочкой нужны обе стороны CL и CR в одинаковом количестве.':'';
    summary.push('Итого '+money(total));
    return {ok:true,field:'',error:'',warning,area,reserve,target,packs,packCount,packArea,coverage,leftover,
      partner:other,laminateTotal,underlay,total,summary:summary.join('\n'),lines};
  }
  window.MDPLaminateCalc=Object.freeze({partner,calculate,money});
})();

return window})(),
"linoleum":(()=>{const window={};
/* Сравнение отрезов линолеума для прямоугольной комнаты. Длины в сантиметрах. */
(() => {
  'use strict';
  const warning='Расчёт предварительный. Перед заказом проверьте размеры по замеру, направление и подгонку рисунка, положение стыков и запас на подрезку. Ниши и выступы учитываются отдельно.';
  const money = n => Number.isFinite(n) ? n.toLocaleString('ru-RU', {
    minimumFractionDigits:Number.isInteger(n) ? 0 : 2, maximumFractionDigits:2
  }) + ' ₽' : 'По запросу';
  const decimal = n => n.toLocaleString('ru-RU',{useGrouping:false,maximumFractionDigits:4});
  const m = n => decimal(n)+' м', m2 = n => decimal(n)+' м²';
  const fail=(field,error)=>({ok:false,field,error,total:null,lines:[],summary:'',variants:[],best:null,selected:null,warning});

  function hundredths(value) {
    const raw=String(value ?? '').trim().replace(',','.');
    if (!/^(?:\d+\.?\d*|\.\d+)$/.test(raw)) return NaN;
    const [whole,part='']=raw.split('.');
    if (/[1-9]/.test(part.slice(2))) return NaN;
    const n=Number(whole + part.slice(0,2).padEnd(2,'0'));
    return Number.isSafeInteger(n) ? n : NaN;
  }

  function option(roll,span,cut,rate,layout) {
    const pieces=Math.ceil(span/roll);
    const linear=pieces*cut;
    const sqcm=linear*roll;
    const total=Math.floor((sqcm*rate+5000)/10000)/100;
    return {roll:roll/100,cut:cut/100,linear:linear/100,payable:sqcm/10000,
      pieces,joints:pieces-1,layout,total};
  }
  // При равной цене выбираем меньше стыков, затем меньшую площадь.
  function compare(a,b) { return a.total-b.total || a.joints-b.joints || a.payable-b.payable; }
  function calculate(p,input={}) {
    if (!p?.key || !p.name) return fail('product','Выберите линолеум.');
    const w=hundredths(input.width), l=hundredths(input.length), trim=hundredths(input.stock ?? 0.1);
    if (!(w>=50 && w<=3000)) return fail('width','Укажите ширину от 0,5 до 30 м с точностью до сантиметра.');
    if (!(l>=50 && l<=3000)) return fail('length','Укажите длину от 0,5 до 30 м с точностью до сантиметра.');
    if (!(trim>=0 && trim<=50)) return fail('stock','Укажите запас с каждой стороны от 0 до 0,5 м с точностью до сантиметра.');
    const widths=[...new Set((p.widths || []).map(hundredths).filter(x=>x>0))].sort((a,b)=>a-b);
    if (!widths.length) return fail('roll','Уточните доступную ширину рулона.');
    const rate=hundredths(p.price);
    if (!(rate>0)) return fail('product','Уточните цену за квадратный метр.');
    const span=w+2*trim, depth=l+2*trim;
    const variants=widths.map(roll=>{
      const along=option(roll,span,depth,rate,'Полотна вдоль длины');
      const across=option(roll,depth,span,rate,'Полотна вдоль ширины');
      return compare(along,across)<=0 ? along : across;
    });
    const best=variants.reduce((a,b)=>compare(a,b)<=0?a:b);
    const auto=input.roll==null || input.roll==='auto' || input.roll==='';
    const selected=auto?best:variants[widths.indexOf(hundredths(input.roll))];
    if (!selected) return fail('roll','Выберите доступную ширину рулона.');
    const width=w/100,length=l/100,stock=trim/100,area=w*l/10000;
    const {roll,pieces,joints,layout,cut,linear,payable,total}=selected;
    const size=decimal(width)+' × '+m(length);
    const options={
      'Размер помещения':size,'Площадь помещения':m2(area),'Запас с каждой стороны':m(stock),
      'Ширина рулона':m(roll),'Раскладка':layout,'Полотен':String(pieces),'Стыков':String(joints),
      'Длина каждого полотна':m(cut),'Погонных метров':m(linear),'Площадь к оплате':m2(payable)
    };
    const lines=[{id:p.key,sku:p.key,title:'Линолеум — '+p.name,category:'Линолеум',price:p.price,quantity:payable,
      quantityStep:0.0001,unit:'м²',image:p.gallery?.[0] || '',options}];
    const summary=[
      ['Линолеум',p.brand || p.category,p.name].filter(Boolean).join(' · '),
      'Комната '+size+' · '+m2(area)+', запас с каждой стороны '+m(stock)+'.',
      'Ширина рулона '+m(roll)+'. '+layout+'.',
      'Полотен '+pieces+' по '+m(cut)+', стыков '+joints+'. Всего '+m(linear)+' по длине рулона.',
      'К оплате '+m2(payable)+' × '+money(p.price)+'/м² = '+money(total),
      warning
    ].join('\n');
    return {ok:true,field:'',error:'',warning,width,length,stock,area,variants,best,selected,total,summary,lines};
  }
  window.MDPLinoleumCalc=Object.freeze({calculate,money});
})();

return window})(),
"vhodnye-dveri":(()=>{const window={};
// Готовые двери. Размеры из описания справочные, у готовой модели одна цена.
window.MDPEntryFactory=function(data){
  'use strict';
  const categories=[{id:'home',name:'Двери в дом'},{id:'flat',name:'Двери в квартиру'}];
  const products=data.map((p,i)=>({
    id:'entrance-door-'+p.category+'-'+(i+1),categories:[p.category],name:p.title,
    price:Number(p.price)>0?Number(p.price):null,description:p.description,
    image:p.image,image2:p.image2||''
  }));
  function build(id){
    const p=products.find(x=>x.id===id);
    const description=(p.description||'').replace(/внутрянняя/ig,'внутренняя').replace(/рамер/ig,'размер');
    const specs=description.split(';').map(s=>s.trim()).filter(Boolean).map(s=>{
      const i=s.indexOf(':');
      if(i<0)return ['',s];
      const k=s.slice(0,i).trim();
      return [k[0].toUpperCase()+k.slice(1),s.slice(i+1).trim()];
    });
    const dimensions=description.match(/\b\d{3,4}\s*(?:\/|,)\s*\d{3,4}\s*[*xх×]\s*\d{4}(?:\s*мм)?(?=\s|[;,.]|$)|\b\d{3,4}\s*[*xх×]\s*\d{4}(?:\s*мм)?(?=\s|[;,.]|$)/gi)||[];
    return {image:p.image,image2:p.image2,outside:p.name,inside:'',price:p.price,pending:!p.price,
      fields:[],specs,size:[...new Set(dimensions.map(s=>s.replace(/\s+/g,' ').trim()))].join('; '),
      options:{'Раздел':p.categories[0]==='home'?'Двери в дом · терморазрыв':'Двери в квартиру','Характеристики и комплектация':description},
      note:'Размер, наличие и сторону открывания подтвердит менеджер.'};
  }
  return {categories,products,build};
};

return window})(),
"vh-utdoors":(()=>{const window={};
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

return window})(),
"cmdoors":(()=>{const window={};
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

return window})(),
"vandraft":(()=>{const window={};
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

return window})()};
const data=g=>source[g],load=g=>factories[g];
const finitePos=n=>Number.isFinite(n)&&n>0;
const round=n=>Math.round((n+Number.EPSILON)*1e6)/1e6;
function cents(p,q){
  if(!Number.isFinite(p)||!finitePos(q)||p<0)throw Error('Проверьте цену и количество.');
  const d=v=>String(v).split('.');
  const [pi,pf='']=d(p),[qi,qf='']=d(q);
  if(!/^\d+$/.test(pi+pf+qi+qf))throw Error('Проверьте точность цены и количества.');
  const scale=BigInt(10)**BigInt(pf.length+qf.length);
  const r=Number((BigInt(pi+pf)*BigInt(qi+qf)*BigInt(100)+scale/BigInt(2))/scale);
  if(!Number.isSafeInteger(r)||r<0)throw Error('Проверьте цену и количество.');
  return r;
}
const interior=(()=>{
'use strict';
// Публичный ключ указывает на конкретное исполнение, а не только на модель.
const api={albero:load('albero').AlberoCalc,utdoors:load('utdoors').UTCalc,vfd:load('vfd').VFDCalc};
const entries=new Map();
const check=(ok,message='Проверьте параметры дверного проёма')=>{if(!ok) throw Error(message)};
const record=obj=>check(obj && typeof obj==='object' && [Object.prototype,null].includes(Object.getPrototypeOf(obj)));
const forbidUnknown=(obj,allowed)=>check(Reflect.ownKeys(obj).every(k=>allowed.includes(k)),'Лишнее поле расчёта межкомнатных дверей');
const read=(obj,key,fallback)=>Object.hasOwn(obj,key)?obj[key]:fallback;
function decode(col){
  // Та же словарная упаковка и имена изображений, что в catalogs/vfd/catalog.js.
  const ids=col.id[0];
  check(ids.length && !col.id[1]);
  return ids.map((id,i)=>{
    const p={};
    for(const [key,[list,index]] of Object.entries(col)){
      const j=index?index[i]:i;
      check((index||list).length===ids.length && Number.isInteger(j) && j>=0 && j<list.length,'Повреждён словарь ВФД');
      p[key]=list[j];
    }
    if(!/^https:\/\/vfd-dvery\.ru\/media\/zoo\/images\/[\w-]*onyx[\w-]*\.(jpg|png)$/i.test(p.image)){
      check(/^[\w-]+$/.test(p.image),'Повреждено имя изображения ВФД');
      const file=p.image.length===10?id+'-1-'+p.image:p.image;
      p.image='https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@daf3631ad524f57cc5f857ad867eea006865edc2/images/'+file+'.webp';
    }
    p.name=p.fullName.split(/\s*\|\s*/).slice(0,2).join(' | ');
    return p;
  });
}
for(const [group,calculator] of Object.entries(api)){
  const source=data(group);
  if(!source)continue;
  for(const p of group==='vfd'?decode(source):source){
    const alb=group==='albero',ut=group==='utdoors',m=calculator.info(p);
    const sku=alb?'ALB-'+p.key.toUpperCase():ut?'UTD-'+p.id.toUpperCase():calculator.skuFor(p);
    const key=group+':'+sku;
    const title=alb?'ALBERO · '+(p.n.includes(p.c)?p.n:p.c+' · '+p.n):ut?'UTDOORS · '+p.n:'ВФД · '+p.fullName;
    check(!entries.has(key) && (p.key||p.id) && (p.n||p.fullName),'Повтор или пропуск кода двери');
    if(alb||ut) check(m.price===(p.p||null),'Расхождение цены карточки и калькулятора');
    const card=Object.freeze({key,group,sku,title});
    entries.set(key,{card,calculator,m,p,alb,ut,vfd:group==='vfd'});
  }
}
const list=Object.freeze(Array.from(entries.values(),e=>e.card));
function pick(key){
  const entry=entries.get(key);
  check(entry,'Неизвестный артикул межкомнатной двери');
  return entry;
}
function select(name,label,value,pairs){
  return {name,label,type:'select',value:String(value),choices:pairs.map(([v,label])=>({value:String(v),label}))};
}
const number=(name,label,value,min,max)=>({name,label,type:'number',value,min,max,step:1});
const toggle=(name,label)=>({name,label,type:'check',value:false});
const parts=arr=>arr.map((x,i)=>[i,x.label]);
function schema(entry,opts){
  const {m,p,alb,ut,vfd}=entry,manual=vfd && !!m.manual;
  const common=[],row=[],extras=[];
  if(ut&&m.hidden) return {common,row,extras};
  const modes=[];
  if(ut||vfd&&!manual){
    if(ut||m.hasKit) modes.push(['kit','Стандартный комплект']);
    modes.push(['leaf','По отдельным позициям']);
    if(p.folding) modes.push(['folding','Складная ER1 · две створки']);
    common.push(select('mode','Комплектация',ut?'kit':m.mode,modes));
  }
  const mode=read(opts,'mode',modes[0]?.[0]),fold=mode==='folding',separate=mode==='leaf';
  if(alb){
    row.push(select('w','Ширина полотна',800,m.widths.map(w=>[w,w+' × 2000 мм'])));
  }else if(ut){
    row.push(select('width','Ширина полотна',m.defaultWidth,m.widths.map(w=>[w,w+' × 200 см'])));
    if(separate) common.push(select('casingWidth','Ширина наличника',m.defaultCasing,m.casing.map(x=>[x.width,x.label])));
  }else{
    if(!fold) row.push(select('sizeIndex','Размер полотна',m.defaultSize,m.sizes.map(s=>[s.index,
      s.label+(s.code?' · '+s.code:'')+(s.estimated?' · предварительно':!s.price?' · по запросу':'')])));
    if(!manual){
      if(!fold) row.push(select('opening','Открывание',m.defaultOpening,m.openings.map(x=>[x.value,x.label])));
      for(const x of m.extras) extras.push(number('extra_'+x.index,x.label+' · шт.',0,0,99));
    }
  }
  row.push(number('wall','Стена, мм',alb?120:100,alb?1:50,alb?1000:600));
  if(!m.hidden && (alb||separate)) {
    if(!ut) common.push(select('box','Коробка',alb?0:m.defaultBox,parts(m.box)),select('casing','Наличник',alb?0:m.defaultCasing,parts(m.casing)));
    row.push(select('sides','Наличники',2,[[2,'С двух сторон'],[1,'С одной стороны'],[0,'Без наличника']]));
  }
  if(!fold) row.push(toggle('custom','Нестандартный размер · по запросу'));
  if(!manual && m.dobor.length) row.push(toggle('noDobor','Без добора'));
  return {common,row,extras};
}
const countField=number('count','Одинаковых проёмов',1,1,12);
function value(field,obj){
  const x=read(obj,field.name,field.value);
  const ok=field.type==='check'?typeof x==='boolean':field.type==='select'?
    (typeof x==='string'||Number.isSafeInteger(x)) && field.choices.some(c=>c.value===String(x)):
    Number.isSafeInteger(x) && x>=field.min && x<=field.max;
  check(ok,'Проверьте поле «'+field.label+'»');
  return field.type==='check'?x:field.type==='select'?String(x):Number(x);
}
function describe(key,opts={}){
  record(opts);
  const {common,row,extras}=schema(pick(key),opts);
  // При смене режима UI заново запрашивает поля. Скрытые прежние значения
  // не входят в новую схему. При расчёте неизвестные ключи строго запрещены.
  return [...common,...row,...(row.length?[countField]:[]),...extras].map(f=>({...f,value:value(f,opts)}));
}
const readFields=(fields,obj)=>Object.fromEntries(fields.map(f=>[f.name,value(f,obj)]));
const keys=fields=>fields.map(f=>f.name);
function arrayOfRows(rows){
  check(Array.isArray(rows) && rows.length>=1 && rows.length<=12 && Object.keys(rows).length===rows.length,'Допустимо от 1 до 12 проёмов');
  for(const r of rows)record(r);
}
// Проект 3.1.1. Все комнаты одного артикула считаются вместе, чтобы при
// раскрое погонажа остаток предыдущего проёма не был потерян.
function project({alb,ut,m},rooms){
  arrayOfRows(rooms);
  const names=[];
  const doors=rooms.map((r,i)=>{
    forbidUnknown(r,['name','width','wall','sides','custom']);
    const {width,wall,sides,custom=false,name=''}=r;
    check([60,70,80,90].includes(width) && Number.isInteger(wall) && wall>=50 && wall<=600 && [0,1,2].includes(sides) && typeof custom==='boolean');
    check(typeof name==='string' && name.length<=48 && !/[<>\u0000-\u001f]/.test(name));
    names.push((i+1)+'. '+(name.trim()||'Комната'));
    if(alb) return {w:width*10,h:2000,wall,sides,custom};
    if(ut) return {width,wall,sides,custom};
    const size=m.sizes.find(s=>s.w===width*10 && s.h===2000);
    return {sizeIndex:size?.index??-1,opening:m.defaultOpening,wall,sides,custom:custom||!size};
  });
  const state={doors};
  if(!alb&&!ut) state.mode=m.hasKit && doors.every(d=>d.sides===2)?'kit':'leaf';
  return {state,rooms:names.join(' · ')};
}
function parse(entry,opts){
  record(opts);
  if(Object.hasOwn(opts,'rooms')){
    forbidUnknown(opts,['rooms']);
    return project(entry,opts.rooms);
  }
  const {common,row,extras}=schema(entry,opts);
  const multi=Object.hasOwn(opts,'doors');
  const allowed=[...keys(common),...keys(extras)];
  if(row.length) allowed.push(...(multi?['doors']:['count',...keys(row)]));
  forbidUnknown(opts,allowed);
  const state=readFields(common,opts);
  if(multi){
    arrayOfRows(opts.doors);
    state.doors=opts.doors.map(r=>{
      forbidUnknown(r,keys(row));
      return readFields(row,r);
    });
  }else if(row.length){
    const single=readFields(row,opts);
    state.doors=Array.from({length:value(countField,opts)},()=>({...single}));
  }
  if(extras.length) state.extras=extras.map(f=>({index:Number(f.name.slice(6)),qty:value(f,opts)})).filter(e=>e.qty>0);
  return {state};
}
function calc(key,opts={}){
  const entry=pick(key),{card,p,m,ut,calculator}=entry;
  const {state,rooms}=parse(entry,opts);
  const q=calculator.calculate(p,state);
  const pending=!q.ok||!q.cartItem||q.estimated||q.cartItem.pricePending;
  const reason=pending?(q.error||q.warning||'Уточните стоимость комплектации у менеджера'):'';
  const options={...q.cartItem?.options};
  if(rooms) options['Помещения']=rooms;
  const notes=[];
  if(ut && m.estimated) notes.push('Глубина коробки ориентировочная. Проверьте добор по замеру.');
  if(ut && state.doors?.length>=3) notes.push('UTDOORS · условия акции «Третья дверь в подарок» уточняет менеджер. Сумма без скидки.');
  if(/^(ALB|UTD)-(90635235|F79AFD7A|31A5FA6E|EAF527A3)$/.test(card.sku))
   notes.push('Скрытая дверь · перед заказом проверьте фабрику и систему по полному артикулу '+card.sku+'.');
  if(/^UTD-(784140C8|4478145F)$/.test(card.sku))notes.push('Общее фото двух отделок. Запросите фото фактуры по артикулу '+card.sku+'.');
  if(notes.length) options['Уточнения']=notes.join(' ');
  if(reason) options['Уточнить']=reason;
  let item;
  if(q.cartItem){
    const c=q.cartItem;
    check(c.sku===card.sku && c.quantity===1 && c.price===q.total && cents(c.price,1)>0,'Проверьте состав расчёта двери');
    item={...c,options,pricePending:!!pending};
  }else{
    const variant='request';
    item={id:key+'-'+variant,sku:card.sku,title:card.title,unit:'компл.',category:'Межкомнатные двери',quantity:1,price:0,pricePending:true,
      options,image:p.i||p.image,description:q.summary};
  }
  return {items:[item],...(reason?{reason}:{}),...(notes.length?{warning:notes.join(' ')}:{})};
}
return {list,describe,calc};
})();
const entry=(()=>{
'use strict';
// The four original factory.js modules own both combinability and prices.
// Field conversion and cart serialization follow entrance-shared/catalog.js.
const brands = {'vhodnye-dveri':'','vh-utdoors':'UTDOORS',cmdoors:'COMMAND DOORS',vandraft:'VANDRAFT'};
const records = new Map(), list = [];
const label = x => [x.name,x.color].filter(Boolean).join(' · ');
const charge = x => x.price > 0 ? ' ('+(x.from?'от ':'+')+x.price.toLocaleString('ru-RU')+' ₽)'
  : Object.hasOwn(x,'price') && x.price == null ? ' (по запросу)' : '';
const maxQty = 100000000; // entrance-shared/catalog.js also checks safe integer kopecks.
const serviceOf = new Map([
  ['apartment-extra-1','install'],['home-extra-1','delivery'],
  ['home-extra-2','carry'],['home-extra-4','install']
]);
function check(ok, error='Проверьте параметры входной двери.') {
  if(!ok) throw new RangeError(error);
}

for(const [group,brand] of Object.entries(brands)){
  if(!data(group))continue;
  const factory = load(group).MDPEntryFactory(data(group));
  for(const p of factory.products){
    const key = group+':'+p.id;
    check(p.id && !records.has(key) && p.categories.length===1,'Неоднозначная входная дверь. Сверьте справочник.');
    const section = p.categories[0];
    const title = [brand,label(p)].filter(Boolean).join(' — ');
    const sku = group==='cmdoors' ? 'COMMAND-'+p.id : '';
    const initial = factory.build(p.id,section);
    // Two configurators have no completed price until an inside panel is selected.
    const missing = initial.fields.find(f=>f.key==='panel' && !f.value);
    const examplePanel = missing?.choices[0]?.id;
    check(!missing || examplePanel,'Для входной двери нет внутренней панели.');
    const extras = initial.fields.find(f=>f.type==='checks')?.choices || [];
    records.set(key,{group,p,section,factory,title,sku,examplePanel,extras});
    list.push(Object.freeze({key,group,sku,title:p.series ? title+' · '+p.series : title}));
  }
}

Object.freeze(list);

function resolve(key,opts,preview){
  const rec = records.get(key);
  check(rec,'Входная дверь не найдена.');
  check(opts && typeof opts==='object' && !Array.isArray(opts)
    && [null,Object.prototype].includes(Object.getPrototypeOf(opts)));
  const {p,section,factory,examplePanel,extras}=rec;
  const keys = Reflect.ownKeys(opts);
  const values = Object.create(null);
  for(const k of keys){
    check(['string','boolean','number'].includes(typeof opts[k]));
    values[k]=opts[k];
  }
  if(examplePanel && !Object.hasOwn(values,'panel')){
    check(preview || !keys.length,'Выберите внутреннюю панель.');
    values.panel=examplePanel;
  }
  const quantity = Object.hasOwn(values,'quantity') ? values.quantity : 1;
  check(Number.isSafeInteger(quantity) && quantity>=1 && quantity<=maxQty,'Требуется целое количество входных дверей.');
  values.extras=extras.filter(x=>values[x.id]===true).map(x=>x.id);
  const config=factory.build(p.id,section,values);
  const allowed=new Set(['quantity']);
  for(const field of config.fields){
    if(field.type==='fixed') continue;
    if(field.type==='checks'){
      for(const x of field.choices){
        allowed.add(x.id);
        check(!Object.hasOwn(values,x.id) || typeof values[x.id]==='boolean');
      }
    } else {
      allowed.add(field.key);
      // A factory may silently default an invalid choice in the storefront. Reject it on the server.
      check(!Object.hasOwn(values,field.key) || values[field.key]===field.value,
        'Недоступный вариант. Проверьте поле «'+field.label+'».');
      check(field.choices.some(x=>x.id===field.value));
    }
  }
  check(keys.every(k=>allowed.has(k)),'В комплектации есть лишнее или несовместимое поле.');
  check(!config.error,config.error);
  check(Number.isSafeInteger(Math.round((config.price??0)*100)*quantity),'Проверьте сумму комплекта.');
  return {rec,config,quantity};
}

function describe(key,opts={}){
  const {config,quantity}=resolve(key,opts,true);
  const fields=[];
  for(const f of config.fields){
    if(f.type==='fixed') continue;
    if(f.type==='checks'){
      for(const x of f.choices) fields.push({name:x.id,type:'check',label:label(x)+charge(x),value:f.value.includes(x.id)});
    } else {
      fields.push({name:f.key,type:'select',label:f.label,value:f.value,
        choices:Array.from(f.choices,x=>({value:x.id,label:label(x)+charge(x)}))});
    }
  }
  fields.push({name:'quantity',label:'Количество, шт.',type:'number',min:1,max:maxQty,step:1,value:quantity});
  return fields;
}

function calc(key,opts={}){
  const {rec,config:c,quantity}=resolve(key,opts,false);
  const {group,p,section,title,sku}=rec;
  const url = new URL('/'+group,'https://magazin-dveri-i-pola.ru');
  url.searchParams.set('item',p.id);
  url.searchParams.set('section',section);
  for(const f of c.fields){
    if(f.type==='fixed') continue;
    for(const v of [].concat(f.value)) if(v) url.searchParams.append(f.key,v);
  }
  // An unpriced component or a service marked "от" is not a firm amount.
  const reason = c.pending||c.from||!(c.price>0) ? c.note||'Цена входной двери по запросу.' : '';
  const selected = c.fields.find(f=>f.type==='checks')?.value || [];
  const includedServices = Array.from(selected,id=>serviceOf.get(id)).filter(Boolean);
  const row={
    id:'entry-'+group+'-'+url.search.slice(1)+'-'+(c.pending?'ask':c.price),sku,title,
    category:'Входные двери',quantity,quantityStep:1,unit:'шт.',
    size:c.size||c.options['Размер']||'',price:c.price??0,pricePending:!!reason,
    image:c.image,image2:c.image2||'',options:c.options,productUrl:url.href
  };
  const result={items:[row],includedServices};
  if(reason)result.reason=reason;
  if(group==='vandraft' && section!=='apartment' && c.fields.find(f=>f.key==='size').value==='size-2'){
    result.warning=c.note;
  }
  return result;
}
return {list,describe,calc};
})();
const floors=(()=>{
'use strict';
// Each product.key is a particular execution. EGGER SKU alone is ambiguous.
const egger=data('laminat'), lino=data('linoleum');
const lamCalc=load('laminat').MDPLaminateCalc;
const linCalc=load('linoleum').MDPLinoleumCalc;
const entries=new Map();
for(const [group,source] of [['laminat',egger],['linoleum',lino]]){
  if(!source)continue;
  for(const p of source.products){
    const key=group+':'+p.key;
    if(!p.key || !p.name || entries.has(key)) throw Error('Некорректный ключ покрытия');
    const sku=group==='laminat'?p.id:p.key;
    const title=group==='laminat'
      ?'EGGER '+p.id+' · '+p.name+' · '+p.collection+' · '+p.pack+' м²/пач.'
      :[p.brand||p.category,p.name].filter(Boolean).join(' · ');
    entries.set(key,{product:p,card:Object.freeze({key,group,sku,title})});
  }
}
const list=Object.freeze(Array.from(entries.values(),e=>e.card));
const underlays=new Map((egger?egger.underlays:[]).map(u=>[u.id,u]));
if(egger && (underlays.size!==egger.underlays.length || egger.underlays.some(u=>!u.id)))
  throw Error('Некорректный ключ подложки');

function read(key,opts){
  const entry=entries.get(key);
  if(!entry) throw Error('Неизвестный вариант покрытия');
  if(!opts || typeof opts!=='object' || ![Object.prototype,null].includes(Object.getPrototypeOf(opts)))
    throw Error('Проверьте параметры покрытия');
  const {product:p,card}=entry;
  const fields=[];
  const params={};
  function valueOf(name,initial){
    return Object.hasOwn(opts,name)?opts[name]:initial;
  }
  function decimal(name,label,initial,min,max,digits){
    const raw=valueOf(name,initial);
    // Browser may send a JSON number or the native comma/point input.
    if(!['number','string'].includes(typeof raw) || String(raw).length>16 ||
      !/^(?:\d+(?:[,.]\d*)?|[,.]\d+)$/.test(String(raw))) throw Error('Проверьте поле «'+label+'»');
    const text=String(raw).replace(',','.');
    const value=Number(text);
    if(value<min || value>max || /[1-9]/.test((text.split('.')[1]||'').slice(digits)))
      throw Error('Недопустимое значение поля «'+label+'»');
    params[name]=value;
    fields.push({name,label,type:'number',value,min,max,step:1/(10**digits)});
  }
  function select(name,label,initial,pairs){
    const raw=valueOf(name,initial);
    const value=name==='reserve' && (raw===0.1 || raw==='0.1')?'0.10':String(raw);
    if(!['string','number'].includes(typeof raw) || !pairs.some(([v])=>v===value))
      throw Error('Недопустимый выбор в поле «'+label+'»');
    params[name]=value;
    fields.push({name,label,type:'select',value,choices:pairs.map(([value,label])=>({value,label}))});
  }
  if(card.group==='laminat'){
    decimal('area','Площадь, м²',20,0.000001,10000,6);
    select('reserve','Запас на подрезку',lamCalc.partner(p,egger.products)?'0.07':'0.05',[
      ['0','Без запаса'],['0.05','5% · прямая'],['0.07','7% · диагональ, ёлочка'],['0.10','10% · сложная']
    ]);
    select('underlay','Подложка','',[['','Без подложки'],...egger.underlays.map(u=>[u.id,u.name+' · '+lamCalc.money(u.price)])]);
  }else{
    decimal('width','Ширина комнаты, м',3,0.5,30,2);
    decimal('length','Длина комнаты, м',4,0.5,30,2);
    decimal('stock','Запас с каждой стороны, м',0.10,0,0.5,2);
    const rolls=[...new Set(p.widths||[])].sort((a,b)=>a-b);
    select('roll','Ширина рулона','auto',[['auto','Автоподбор'],...rolls.map(w=>[String(w),String(w).replace('.',',')+' м'])]);
  }
  if(Reflect.ownKeys(opts).some(k=>!Object.hasOwn(params,k))) throw Error('Лишнее поле расчёта покрытия');
  return {card,p,fields,params};
}

function describe(key,opts={}){
  return read(key,opts).fields;
}
function calc(key,opts={}){
  const {card,p,params}=read(key,opts);
  const lam=card.group==='laminat';
  const q=lam?lamCalc.calculate(p,params,egger.products,egger.underlays):linCalc.calculate(p,params);
  if(!q.ok || !q.lines?.length){
    // No browser-provided prices or cut quantities, even in a request for manual review.
    const reason=q.error||'Уточните цену и состав покрытия';
    return {reason,items:[{id:key,sku:card.sku,title:card.title,category:lam?'Ламинат EGGER':'Линолеум',
      unit:'расч.',quantity:1,price:0,pricePending:true,options:{...params,'Уточнить':reason}}]};
  }
  const items=Array.from(q.lines,line=>({...line,options:{...line.options}}));
  const sum=items.reduce((s,line)=>s+cents(line.price,line.quantity),0);
  if(!Number.isSafeInteger(sum) || sum<=0 || sum!==Math.round(q.total*100))
    throw Error('Сумма строк не совпала с расчётом покрытия');
  const underlayWarning=underlays.get(params.underlay)?.compatibility;
  const warning=[q.warning,underlayWarning].filter(Boolean).join(' ');
  if(underlayWarning)return {items,warning,underlayWarning};
  return warning?{items,warning}:{items};
}
return {list,describe,calc};
})();
const hardware=(()=>{
const [meta,second,spec]=payload.slice(9);
const confirmFinish=new Set(["23227", "23689", "23787", "29069", "29071", "31093", "36235", "38403", "38407", "39541", "39733", "39747", "40049", "40051", "40053", "41035", "41045", "41337", "41451", "41453", "41645", "41647", "42325", "42643", "43163", "44633", "45463", "45465", "45773", "45923", "46349", "47235", "59231", "60145", "61083", "61273", "61275", "61277", "61281", "61283", "61285", "61287", "63251", "65351"]),unknownFinish=new Set(["10131", "18115", "18117", "18813", "18823", "23971", "23973", "29957", "29979", "31057", "32643", "37887", "37915", "37929", "38555", "39319", "39377", "39381", "39383", "39385", "39387", "39389", "39395", "39403", "39501", "39503", "39505", "40007", "40009", "40011", "40013", "49699", "49721", "60117"]);
if(!meta||!second||!spec)return {list:[]};
const reviewFields=[
   ['Гарантия',new Set('35449 60787 65775 60791 60789 60771 65771 60779 60777 60493 60497 60495 60501 60499 61109 61113 61111 61117 61115 60515 60521 60519 60525 60523 61119 61123 61121 61127 61125'.split(' '))],
   ['Размер',new Set('44515 45463 31035 31041 18821 18809 18815 32639'.split(' '))],
   ['Вес двери',new Set('18167 31041 18097 40389 40387 58159'.split(' '))],
 ];
 // Сверка технических листов и чертежей TLock. Исходные словари общие для разных артикулов.
 const pending='Уточнить у менеджера';
 const verifiedFields={
   '44515':{'Размер':'120 × 27 × 33,5 мм'},
   '31035':{'Размер':'100 × 75 × 2,5 мм'},
   '31041':{'Размер':'125 × 75 × 2,5 мм','Модель':'410/BL-5','Вес двери':'40 кг на 2 петли, 65 кг на 3 петли'},
   '18821':{'Размер':'125 × 75 × 2,5 мм'},
   '18809':{'Размер':'100 × 75 × 2,5 мм'},
   '18815':{'Размер':'100 × 75 × 2,5 мм'},
   '32639':{'Размер':'100 × 75 × 2,5 мм'},
   '18167':{'Вес двери':'30 кг на 2 петли, 45 кг на 3 петли'},
   '18097':{'Вес двери':'40 кг на 2 петли, 65 кг на 3 петли'},
   '45463':{'Модель':'IN4400U-R10 INOX black'}
 };
 function review(p){
   p.description=p.description.replace('1защёлка в вверху','Одна защёлка сверху')
     .replace(/Премиальное качество, адекватная цена, актуальный дизайн\.\s*/ig,'');
   const fields=reviewFields.filter(([,ids])=>ids.has(p.id)).map(([key])=>key);
   if(!fields.length)return;
   const checked=verifiedFields[p.id]||{};
   if(checked['Модель'])p.model=checked['Модель'];
   // У 45463 три значения ширины в названии, на схеме карточки и в каталоге Fuaro.
   if(p.id==='45463'){
     p.name=p.name.replace(' 102х76х3','');
     p.description=p.description.replace(' 102х76х3 мм','');
   }
   // Поставщик сгруппировал разные по размеру и стороне петли как цветовые варианты.
   if(p.id==='31035'||p.id==='31041')p.variants=p.variants.filter(id=>id===p.id);
   if(fields.includes('Гарантия'))p.description=p.description.replace(/Гарантия(?: на продукцию)?\s*[-:]?\s*5 лет\.?\s*/gi,'');
   if(fields.includes('Размер'))p.description=p.description.replace(/Размер петли:\s*[^.]+\.\s*/gi,'');
   if(fields.includes('Вес двери'))p.description=p.description.replace(/Максимальная нагрузка на 2 петли[^.]+\.\s*/gi,'');
   const shown=new Set();
   p.specs=p.specs.flatMap(([k,v])=>{
     if(!fields.includes(k))return [[k,checked[k]||v]];
     if(shown.has(k))return [];
     shown.add(k);
     return [[k,checked[k]||pending]];
   });
   p.review=fields.filter(k=>!checked[k]).map(k=>({'Размер':'размер петли','Вес двери':'допустимую нагрузку','Гарантия':'срок гарантии'})[k]).join(' и ');
 }
 // Разделяем аналоги и рекомендованные поставщиком дополнения.
 
const rows=new Map();
for(const row of meta.rows.concat(second.rows)){
  const p=Object.fromEntries(meta.columns.map((k,i)=>[k,row[i]]));
  if(!p.id || rows.has('furnitura:'+p.id)) throw Error('Дублирование артикулов фурнитуры');
  p.specs=spec.rows[p.id].map(i=>spec.dictionary[i]);
  p.variants=meta.groups[p.group]||[];
  p.description='';
  review(p);
  rows.set('furnitura:'+p.id,p);
}
if(rows.size!==meta.order.all.length||meta.order.all.some(id=>!rows.has('furnitura:'+id)))throw Error('Неполная фурнитура');
const list=Array.from(rows,([key,p])=>({key,group:'furnitura',sku:p.id,title:p.name}));
function describe(key,opts={}){
  if(!rows.has(key)||!opts||Object.getPrototypeOf(opts)!==Object.prototype||Object.keys(opts).some(k=>k!=='quantity'))throw Error('Проверьте параметры фурнитуры');
  const quantity=Object.hasOwn(opts,'quantity')?opts.quantity:1;
  if(!Number.isSafeInteger(quantity)||quantity<1||quantity>1e8)throw Error('Укажите целое количество фурнитуры');
  return [{name:'quantity',label:'Количество, шт.',type:'number',min:1,max:1e8,step:1,value:quantity}];
}
function calc(key,opts={}){
  const n=describe(key,opts)[0].value,p=rows.get(key);
  const c=Number.isFinite(p.publicPrice)&&p.publicPrice>0?Math.round(p.publicPrice*100):null;
  if(c!==null&&(!Number.isSafeInteger(c*n)||c<=0))throw Error('Проверьте сумму фурнитуры');
  const options={'Артикул':p.id,'Производитель':p.brand,'Раздел':meta.categories[p.categories[0]]};
  if(p.review) options['Уточнить перед заказом']=p.review;
  if(unknownFinish.has(p.id))options['Цвет']='Уточнить у менеджера';
  else if(p.color)options['Цвет']=p.color;
  if(confirmFinish.has(p.id)||unknownFinish.has(p.id))options['Уточнить перед заказом']=[p.review,'отделку по артикулу'].filter(Boolean).join(' · ');
  for(const [k,v] of p.specs){
    if(p.categories[0]==='sliding_kits'&&['Совместимость','Длина','Стопоры'].includes(k))options[k]=v;
    if(/^(?:Размер|Сторона|Серия|Модель|Межосевое расстояние|Материал|Тип установки|Тип механизма|Комплектация)$/.test(k)&&v)options[k]=v;
  }
  const image=p.photos?.length?'https://tlock.ru/photo_bank/'+p.id+'_'+p.photos[0]+'.jpg':'';
  const item={id:'furn:'+p.id,sku:p.id,title:p.name,category:'Фурнитура',image,productUrl:'https://magazin-dveri-i-pola.ru/furnitura?item='+encodeURIComponent(p.id),quantity:n,quantityStep:1,unit:'шт.',price:c===null?0:c/100,pricePending:c===null,options};
  const result={items:[item]};
  if(c===null)result.reason='Нет розничной цены publicPrice. Требуется уточнение.';
  if(p.review || options['Совместимость'])result.warning=[p.review?'Уточните '+p.review+'.':'',options['Совместимость']].filter(Boolean).join(' ');
  return result;
}
return {list,describe,calc};

})();
const preview=items=>window.MDPCart.previewMany(items);const adapters=[interior,entry,floors,hardware];
const list=adapters.flatMap(x=>x.list);
const pairedSkus=new Map(list.filter(x=>x.group==='laminat'&&/^EPL24[0-3]F4C[LR]$/.test(x.sku)).map(x=>[x.key,x.sku]));
if(data('laminat'))check(pairedSkus.size===8,'Неверный комплект парных декоров EGGER.');
const byKey=new Map(adapters.flatMap(a=>a.list.map(s=>[s.key,a])));
if(list.length!==byKey.size)throw Error('Повтор ключа в каталоге');
function check(ok,msg='Проверьте параметры расчёта.'){if(!ok)throw Error(msg)}
function adapter(key){
 check(typeof key==='string'&&byKey.has(key),'Товар не найден в этой версии.');
 return byKey.get(key);
}
function describe(key,options={}){
 return adapter(key).describe(key,options);
}
function build(lines,id,requested=null,saved=false,revision=false){
 check(!saved||requested===null||revision);
 check(Array.isArray(lines)&&lines.length>0&&lines.length<=100);
 const owners=[],items=[],included=new Set(),warnings=new Set(),pairs=new Map();
 const servicesByOwner=[];
 const warningsByOwner=new Map(),dropped=new Set(),noUnderlay=new Set();
 let rooms=0,utdoors=0;
 for(const [index,line] of lines.entries()){
   check(line&&Object.getPrototypeOf(line)===Object.prototype&&Object.keys(line).every(k=>['key','options','room'].includes(k)||(saved&&k==='pairCount')));
   const {key,options,room=''}=line;
   check(options&&Object.getPrototypeOf(options)===Object.prototype);
   check(typeof room==='string'&&room.length<=50&&!/[\x00-\x1f\x7f]/.test(room));
   check(typeof key==='string');
   if(key.startsWith('vh-utdoors:')||key.startsWith('vandraft:'))check(Object.hasOwn(options,'panel'),'Выберите внутреннюю панель.');
   const result=adapter(key).calc(key,options);
   if(Object.hasOwn(line,'pairCount')){
     check(pairedSkus.has(key)&&Number.isSafeInteger(line.pairCount)&&line.pairCount>=1&&line.pairCount<=1e8);
   }
   if(key.startsWith('utdoors:'))utdoors+=options.rooms?.length||options.doors?.length||options.count||1;
   rooms+=options.rooms?.length||0;
   check(rooms<=12,'В одном проекте допустимо до 12 межкомнатных проёмов.');
   if(result.warning||result.reason)warningsByOwner.set(index,result);
   servicesByOwner.push(Array.from(result.includedServices||[]));
   for(const [partIndex,raw] of result.items.entries()){
     const x=JSON.parse(JSON.stringify(raw));
     // Prices, captions, component lists and business units all come from the server.
     check(x.pricePending===true||Number.isFinite(x.price)&&x.price>0,'Нужна сверка цены.');
     const source=x.id;
     x.sku=x.sku||key.slice(key.indexOf(':')+1);
     x.id=id+'-'+(items.length+1); x.projectId=id;x.catalogId=source;
     x.selectionLine=index;
     if(options.rooms?.length)x.projectOpenings=options.rooms.length;
     if(pairedSkus.has(key)){
       check(partIndex<2?source.startsWith('egger:'):partIndex===2&&source.startsWith('egger-underlay:'));
       x.pairRole=['CL','CR','underlay'][partIndex];
       x.pairId=id+'~'+index;
     }
     if(pairedSkus.has(key)&&source.startsWith('egger:')){
       const sku=pairedSkus.get('laminat:'+source.slice('egger:'.length));
       check(sku&&sku===x.sku&&sku.slice(0,-1)===pairedSkus.get(key).slice(0,-1),
         'Проверьте комплект левой и правой планок.');
       x.eggerPairId='p:'+id+':'+index;
       x.pairBaseQuantity=x.quantity;
       if(!pairs.has(index))pairs.set(index,[]);
       pairs.get(index).push(items.length);
     }
     for(const k of key.startsWith('furnitura:')?['mdpSourceId']:['image','image2','productUrl','mdpSourceId'])delete x[k];
     x.options=x.options||{};
     if(room.trim())x.options['Помещение']=room.trim();
     if(result.reason)x.options['Уточнить']=result.reason;
     items.push(x);owners.push(index);
   }
   if(pairedSkus.has(key)){
     const [a,b,...rest]=pairs.get(index)||[];
     check(b!==undefined&&!rest.length&&items[a].sku.endsWith('CL')&&items[b].sku.endsWith('CR')
       &&items[a].quantity===items[b].quantity&&Number.isSafeInteger(items[a].quantity)&&items[a].quantity>0
       &&items[a].packArea===items[b].packArea,
       'Нужны обе стороны EGGER в одинаковом количестве.');
     if(Object.hasOwn(line,'pairCount')&&line.pairCount!==items[a].quantity){
       if(line.pairCount<items[a].quantity)warnings.add(items[a].sku+' и '+items[b].sku+' · выбранное количество ниже расчёта по площади. Уточните запас.');
       for(const side of [items[a],items[b]]){
         side.quantity=line.pairCount;
         side.options['Изменение комплекта']='На сторону по расчёту '+side.pairBaseQuantity+' пач., выбрано '+side.quantity+' пач.';
       }
     }
   }
 }
 // Only quantities keyed by the original receipt row IDs can come from reconciliation.
 // Build the entire recipe first, so deleting two sides can never renumber other rows.
 if(requested!==null){
   check(Array.isArray(requested)&&requested.length>0&&requested.length<=300);
   const chosen=new Map(requested.map(r=>[r.id,r.quantity]));
   check(chosen.size===requested.length,'Повтор строки подбора.');
   const removed=new Set();
   for(const [owner,[a,b]] of pairs){
     const left=items[a],right=items[b];
     check(owners[a]===owner&&owners[b]===owner);
     if(!chosen.has(left.id)&&!chosen.has(right.id)){
       removed.add(a);removed.add(b);dropped.add(owner);
       continue;
     }
     const n=chosen.get(left.id);
     check(Number.isSafeInteger(n)&&n>=1&&n<=1e8&&chosen.get(right.id)===n,
       'Укажите одинаковое целое число пачек CL и CR в каждом расчёте.');
     if(n<left.quantity)warnings.add(left.sku+' и '+right.sku+' · выбранное количество ниже расчёта по площади. Уточните запас.');
     left.quantity=right.quantity=n;
   }
   for(let i=items.length-1;i>=0;i--){
     const row=items[i],owner=owners[i];
     if(removed.has(i)||(revision&&!chosen.has(row.id))){
       if(row.catalogId.startsWith('egger-underlay:'))noUnderlay.add(owner);
       else dropped.add(owner);
       items.splice(i,1);owners.splice(i,1);
       continue;
     }
     check(chosen.has(row.id),'Изменился обязательный состав подборки.');
     if(revision){
       // Quantity for an interior line is copies of the entire calculated set.
       // Never multiply or split an individual cut of linoleum.
       const n=chosen.get(row.id), key=lines[owner].key;
       if(key.startsWith('linoleum:'))check(n===row.quantity,'Пересчитайте отрез в калькуляторе.');
       else{
         check(Number.isSafeInteger(n)&&n>=1&&n<=1e8,'Укажите целое количество.');
         if(n<row.quantity&&key.startsWith('laminat:'))warnings.add(row.sku+' · количество ниже расчёта по площади. Уточните запас.');
         row.quantity=n;
       }
     }
   }
   check(items.length===chosen.size,'Посторонняя строка в подборке.');
 }
 if(revision){
   const active=new Set(owners);
   rooms=utdoors=0;
   for(const [i,row] of items.entries()){
     const {key,options}=lines[owners[i]];
     rooms+=(options.rooms?.length||0)*row.quantity;
     if(key.startsWith('utdoors:'))utdoors+=(options.rooms?.length||options.doors?.length||options.count||1)*row.quantity;
   }
   check(rooms<=12,'В одном проекте допустимо до 12 межкомнатных проёмов.');
   for(const owner of warningsByOwner.keys()){
     if(!active.has(owner))warningsByOwner.delete(owner);
     else if(noUnderlay.has(owner)){
       const {key,options}=lines[owner];
       warningsByOwner.set(owner,adapter(key).calc(key,{...options,underlay:''}));
     }
   }
 }
 for(const [owner,result] of warningsByOwner){
   const warning=dropped.has(owner)?result.underlayWarning:result.warning;
   if(warning)warnings.add(warning);
   if(result.reason)warnings.add(result.reason);
 }
 // Bill by recipe row, not SKU. A removed CL/CR pair leaves the independently
 // priced underlay as the new head, with its original receipt ID.
 const heads=new Map(),includedByLine={},members={};
 for(const [i,x] of items.entries()){
   const owner=owners[i];
   if(!heads.has(owner)){
     heads.set(owner,x.id);
     members[x.id]=[];
     includedByLine[x.id]=servicesByOwner[owner];
     for(const service of servicesByOwner[owner])included.add(service);
   }
   members[heads.get(owner)].push(x.id);
 }
 if(utdoors>=3&&![...warnings].some(t=>t.includes('Третья дверь в подарок')))warnings.add('UTDOORS · условия акции «Третья дверь в подарок» уточняет менеджер. Сумма без скидки.');
 const snapshot=preview(items);
 check(snapshot.items.length===items.length,'Изменилось количество составляющих проекта.');
 return {items,owners,snapshot,includedByLine,members,warnings:[...warnings],includedServices:[...included]};
}

return {list,describe,build};
 }
 // Missing records must never be treated as free or removed from a saved project.
 if(!project53 && missing53().has(page53))throw Error('Данные выбранной фабрики недоступны');
 let retail=makeRetail(payload53), catalogRows53;
 const [photos,docTable]=await Promise.all([mediaJob,docsJob]);
 for(let i=0;i<80&&!ready();i++)await new Promise(r=>setTimeout(r,110));
 if(!ready())throw Error('Корзина недоступна');
 if(host.dataset.started)return;
 
/* МДП R3. Цены, опции и состав берутся только из локального расчёта этапа 5. */
(() => {
  'use strict';
/* This code prepares retail estimates only. No account, order or authority to accept prices. */
function documentFor(lines,result,table){
 try{
   if(lines.length!==1||result.items.length!==1||result.snapshot.items.length!==1)return;
   const {key,options:o}=lines[0], info=table[key],row=result.items[0],snap=result.snapshot.items[0];
   if(!info||!o||o.custom||o.rooms?.some(r=>r.custom)||o.doors?.some(r=>r.custom))return;
   const c={...info.ctx,leaves:[]};
   if(row.sku!==c.sku||snap.sku!==c.sku||snap.title!==row.title||row.id!==snap.id||row.id!=='preview-1'||row.selectionLine!==0)return;
   if(c.section==='cmdoors'){
    const rule=info.command, lock=rule.fixed.lock||o.lock, item=rule.matrix[lock];
    if(!item||row.title+' · '+c.series!==info.title)return;
    const fixed={...rule.fixed};
    if(item.fixed)fixed.hardware=item.fixed;
    const keys=['panel','lock','hardware','size','opening'], cfg={};
    for(const k of keys){
     if(Object.hasOwn(fixed,k)===Object.hasOwn(o,k))return;
     cfg[k]=fixed[k]??o[k];
    }
    if(!rule.sizes.includes(cfg.size)||!['Правая','Левая'].includes(cfg.opening)||cfg.size!==row.size||cfg.size!==snap.dimensions)return;
    const match={'Серия':c.series,'Модель':c.variant,'Размер':cfg.size,'Открывание':cfg.opening,'Внутренняя панель':rule.panel[cfg.panel],'Замковая группа':item.name,'Фурнитура':item.hardware[cfg.hardware]};
    if(!Object.entries(match).every(([k,v])=>v&&row.options[k]===v))return;
    const dynamic=keys.filter(k=>!Object.hasOwn(fixed,k));
    if(Object.keys(o).filter(k=>k!=='quantity').length!==dynamic.length)return;
    const matchId=row.catalogId.match(/^entry-cmdoors-(.+)-(?:ask|[0-9]+(?:[.][0-9]+)?)$/);
    if(!matchId||JSON.stringify([...new URLSearchParams(matchId[1])])!==JSON.stringify([['item',c.id],['section',rule.category],...dynamic.map(k=>[k,cfg[k]])]))return;
    c.config=cfg;
   }else{
    if(info.title!==row.title||!['kit','leaf'].includes(o.mode||'leaf'))return;
    if(c.section==='vfd'){
     const leaves=o.rooms?o.rooms.map(r=>info.sizes.find(x=>x.size===r.width*10+'*2000')):(o.doors||Array(o.count||1).fill(o)).map(r=>info.sizes[r.sizeIndex]);
     if(!leaves.length||leaves.length>12||!leaves.every(x=>x?.code))return;
     const body=row.description.split('\n'),labels=leaves.map(x=>x.size.split('*').map(n=>Number(n)/10).join(' × ')+' см');
     if(body[0]!==row.title||body.filter(x=>x.startsWith('№ ')).length!==leaves.length||!leaves.every((z,i)=>body[i+2].split(' · ').slice(0,3).join(' · ')===['№ '+(i+1),labels[i],'арт. '+z.code].join(' · ')))return;
     const field=leaves.length>1?'Артикулы полотен':'Артикул полотна',codes=[...new Set(leaves.map(v=>v.code))].join(', ');
     if(row.options[field]){
      if(row.options[field]!==codes||row.size!==labels.join(', ')||row.size!==snap.dimensions||!snap.details.split(" · ").includes(field+' — '+codes))return;
     }else if(!row.pricePending||!snap.pricePending||!row.options['Уточнить']||row.size||snap.dimensions||snap.details.includes('Артикул'))return;
     c.leaves=leaves;
    }
   }
   return {key,title:info.title,ctx:c};
 }catch{return}
}
async function request(action,payload){
 if(action==='catalog')return retail.list;
 if(action==='describe')return retail.describe(payload.key,payload.options);
 if(!['build','preview'].includes(action))throw Error('Доступен только расчёт.');
 const ready=action==='build';
 const id=ready?'R3'+payload.request.replace(/-/g,''):'preview';
 if(ready&&!/^R3[a-f0-9]{32}$/.test(id))throw Error('Обновите смету.');
 const output=retail.build(payload.lines,id);
 if(!ready&&docTable)output.door5=documentFor(payload.lines,output,docTable);
 return output;
}

 
  function catalog() {
    return catalogRows53 ??= request('catalog').then(list => {
      if (!Array.isArray(list) || !list.length) throw new Error('Не удалось загрузить каталог. Повторите попытку.');
      return list;
    }).catch(error => { catalogRows53 = null; throw error; });
  }

  // Достаточно одного постоянного request на неизменную подборку, в том числе при повторе.
  // При наличии Web Locks вкладки R3 завершают проверку и запись по очереди.
  async function transfer(lines, uuid = crypto.randomUUID(), expected = null, draft = null) {
    const result = await request('build', {request: uuid, lines});
    const {items, snapshot} = result;
    const projectId = items?.[0]?.projectId;
    if (!projectId || !items.every(x => x.projectId === projectId)) {
      throw new Error('Не удалось сверить состав подборки. Корзина не изменена.');
    }
    const commit = () => {
      const cart = window.MDPCart;
      if (!cart?.addMany || !cart.previewMany || !cart.getQuoteSnapshot) {
        throw new Error('Корзина недоступна. Обновите страницу и повторите попытку.');
      }
      if (JSON.stringify(cart.previewMany(items)) !== JSON.stringify(snapshot)) {
        throw new Error('Состав корзины расходится с расчётом. Обновите смету.');
      }
      if (expected) {
        // У предпросмотра временные ID. Стоимость, количество и состав должны совпадать.
        const comparable = s => JSON.stringify([s.knownCents, s.pendingCount, s.items.map(({id,...item}) => item)]);
        if (comparable(expected.snapshot || expected) !== comparable(snapshot)) {
          throw new Error('Расчёт изменился. Проверьте обновлённую смету перед добавлением.');
        }
      }
      // Recheck the draft after waiting for the cross-tab lock.
      if (draft && !draft.current()) throw Error('Проект изменился в другой вкладке. Обновите страницу.');
      const current = cart.getQuoteSnapshot();
      const previous = cart.getItems().filter(x => x.projectId === projectId);
      // The note belongs to this project, not to the last draft in localStorage.
      // Carry it on each line so a partial deletion cannot detach the note.
      const comment = typeof draft?.notes === 'string' ? draft.notes.trim() : '';
      if (comment.length > 850) throw Error('Сократите комментарий до 850 символов.');
      if (draft && (comment || previous.some(x => x.projectComment)) && !cart.setDraftComment)
        throw Error('Обновите страницу для переноса комментария. Корзина сохранена.');
      if (comment) for (const item of items) item.projectComment = comment;
      if (previous.length) {
        const saved = cart.previewMany(previous);
        if (JSON.stringify(saved.items) === JSON.stringify(snapshot.items)) {
          if (draft && previous.some(x => (x.projectComment || '') !== comment))
            cart.setDraftComment(projectId,previous,comment);
          return result;
        }
        if (!draft || !cart.replaceDraftProject)
          throw Error('Подборка уже добавлена и изменена в корзине. Проверьте её состав.');
        if (!draft.decision) return {conflict:{previous,saved}};
        const {action,previous:seen} = draft.decision;
        if (!['update','copy'].includes(action)) throw Error('Выберите действие с проектом.');
        cart.replaceDraftProject(projectId,seen,items,action==='copy');
        return result;
      }
      if (draft?.decision) throw Error('Состав корзины изменился. Вернитесь к смете и повторите перенос.');
      if (current.items.length + items.length > 300) {
        throw new Error('В одном расчёте допустимо до 300 строк. Сократите подборку.');
      }
      cart.addMany(items);
      return result;
    };
    return navigator.locks?.request ? navigator.locks.request('mdp-r3-cart', commit) : commit();
  }
  window.R3Engine = Object.freeze({
    catalog, transfer,
    describe: (key, options = {}) => request('describe', {key, options}),
    preview: lines => request('preview', {lines})
  });
})();

/* Built from MDP 5.1 ui.js for R3 controls only. Never prices items or mounts unknown documents. */
(() => {
 'use strict';
 const doorPins=Object.freeze({"albero":["https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@03dae4e326ad25011bd23fa0a304ac17707cafac/releases/mdp53/door5/e6afdd41774d5eec26de5c44a54cfd02609236b5c714b46e5cc38e112c964784.js","sha384-ltCOBrwutNNSThRtcChuadkjQhteI8wRTknX79UmCbNnlror8meoxMcZzld7PzPG"],"utdoors":["https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@03dae4e326ad25011bd23fa0a304ac17707cafac/releases/mdp53/door5/b0e1dc1c8eddc36fee38f20d9b768ca89de9686f0ba4bb67cbd3a5595dfd4015.js","sha384-js+FysYy2aBvt7Qonw1Bme7fYm9dgk7JHu21dn+ShLDuQEnyOPapZpD5AUrnB/Oh"],"vfd":["https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@03dae4e326ad25011bd23fa0a304ac17707cafac/releases/mdp53/door5/41d2d280d55479a89ba7aaf7e8a903ed91ad082da81ee39d2ecb4c35ed6d09fd.js","sha384-bOttn1U+umED3ejNU4oqaFZhPhIqsei4BamCQQu0uZsVIk35tCggO8i6v/A7ueIg"],"cmdoors":["https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@03dae4e326ad25011bd23fa0a304ac17707cafac/releases/mdp53/door5/713b1bf57650163b42b0a8881d9d7c2bcfc5602a7fb9b7001f84b388fe998512.js","sha384-maNpRSrwtnIaz1GbwXs8c8bkk2ravL+puLSkh53BHoW3uEfETxEw1rnk4JNQRdlB"]});
const doorTasks=new Map();
function doorAPI(section){
 if(!Object.hasOwn(doorPins,section))return Promise.reject();
 if(doorTasks.has(section))return doorTasks.get(section);
 const [url,sri]=doorPins[section];
 const job=new Promise((resolve,reject)=>{
  const tag=document.createElement('script');
  tag.dataset.mdpStage5=section;
  tag.integrity=sri;tag.crossOrigin='anonymous';tag.async=true;
  const timer=setTimeout(()=>finish(null),6500);
  function finish(api){
   clearTimeout(timer);tag.onload=tag.onerror=null;tag.remove();
   if(api&&typeof api.mount==='function')resolve(api);else reject();
  }
  tag.onload=()=>finish(tag.doorAPI);tag.onerror=()=>finish(null);
  tag.src=url;document.head.append(tag);
 });
 doorTasks.set(section,job);
 job.catch(()=>{if(doorTasks.get(section)===job)doorTasks.delete(section)});
 return job;
}


 window.MDP6Documents=({wrap,opts,read,schema,key,pricing,modal,byKey})=>{
  const box=wrap.querySelector('[data-docs5]');
 let docSeq=0,live=null;
 function resetDocs(){
   docSeq++;live=null;
   if(box){box.hidden=true;box.replaceChildren()}
 }
 function validDoc(line,result,n){
   const rec=result.door5,c=rec?.ctx,x=byKey.get(line.key);
   if(!box?.isConnected||!wrap.contains(box)||!x||!c||pricing()!==n||!Object.hasOwn(doorPins,c.section)||
      x.group!==c.section||x.key!==rec.key||x.key!==key||!modal.open||!modal.contains(wrap)||
      x.sku!==c.sku||x.title!==rec.title||wrap.querySelector('h3')?.textContent!==x.title||
      wrap.dataset.sku!==x.sku||
      (c.section!=='cmdoors'&&wrap.querySelector('.muted')?.textContent!==x.sku)||
      result.items?.length!==1||result.snapshot?.items?.length!==1||
      result.items[0].sku!==c.sku||result.snapshot.items[0].sku!==c.sku||
      JSON.stringify(line)!==JSON.stringify(read()))return false;
   const o=line.options,rooms=o.rooms;
   if(o.custom||rooms?.some(r=>r.custom))return false;
   const field=(k)=>{
     const choices=schema();
     const i=choices.findIndex(f=>f.name===k);
     const el=opts.querySelector('[data-field="'+i+'"]');
     const opt=choices[i]?.choices?.[el?.selectedIndex];
     return opt&&opt.value===o[k]&&el.selectedOptions[0]?.textContent===opt.label?opt:null;
   };
   if(c.section==='cmdoors'){
     const f=c.config;
     if(!f||x.key!=='cmdoors:'+c.id||!field('size')||!field('opening'))return false;
     for(const k of ['panel','lock','hardware','size','opening']){
       if(Object.hasOwn(o,k)&&(!field(k)||f[k]!==o[k]))return false;
     }
     const row=result.items[0];
     if(row.options['Модель']!==c.variant||row.options['Серия']!==c.series||
        row.options['Открывание']!==f.opening||row.size!==f.size)return false;
     const id=row.catalogId.match(/^entry-cmdoors-(.+)-(?:ask|[0-9]+(?:\.[0-9]+)?)$/);
     if(!id)return false;
     const q=new URLSearchParams(id[1]);
     if(q.get('item')!==c.id)return false;
     for(const k of ['panel','lock','hardware','size','opening']){
       if(q.has(k)!==Object.hasOwn(o,k)||q.has(k)&&(q.getAll(k).length!==1||q.get(k)!==f[k]))return false;
     }
   }else if(c.section==='vfd'){
     const leaves=c.leaves;
     if(!Array.isArray(leaves)||leaves.length!==(rooms?.length||o.count||1))return false;
     const row=result.items[0],codes=[...new Set(leaves.map(v=>v.code))].join(', ');
     const label=leaves.length===1?'Артикул полотна':'Артикулы полотен';
     if(Object.hasOwn(row.options,label)){
       if(row.options[label]!==codes)return false;
     }else if(!row.pricePending||!Object.hasOwn(row.options,'Уточнить'))return false;
     const summary=result.items[0].description.split('\n');
     for(const [i,z] of leaves.entries()){
       const [w,h]=z.size.split('*').map(Number),dim=w/10+' × '+h/10+' см';
       if(!summary[i+2]?.startsWith('№ '+(i+1)+' · '+dim+' · арт. '+z.code+' · '))return false;
       if(rooms){if(z.size!==rooms[i].width*10+'*2000')return false}
       else{
        const label=field('sizeIndex')?.label;
        if(!label||label.split(' · ').slice(0,2).join(' · ')!==dim+' · '+z.code)return false;
       }
     }
   }
   return true;
 }
 function showDocs(line,result,n){
   const ticket=docSeq;
   try{
    if(!validDoc(line,result,n))return;
    const c=result.door5.ctx;
    doorAPI(c.section).then(api=>{
      if(ticket!==docSeq||!validDoc(line,result,n))return;
      const slot=document.createElement('div');slot.hidden=true;
      if(!api.mount(slot,c))return;
      box.replaceChildren(slot);box.hidden=false;
      live=()=>validDoc(line,result,n);
    }).catch(()=>{if(ticket===docSeq)resetDocs()});
   }catch{if(ticket===docSeq)resetDocs()}
 }
 // Invalidate a stale result even when a design update replaces a control directly.
 function confirmDocs(){try{if(live&&!live())resetDocs()}catch{resetDocs()}}

  const observe=new MutationObserver(confirmDocs);
  observe.observe(wrap,{attributes:true,attributeFilter:['data-sku']});
  for(const el of [opts,wrap.querySelector('h3'),wrap.querySelector('.muted')]) if(el)
    observe.observe(el,{subtree:true,characterData:true,childList:true,attributes:true,attributeFilter:['value','selected','checked','data-field']});
  wrap.addEventListener('change',confirmDocs,true);
  return {showDocs,resetDocs,dispose(){observe.disconnect();resetDocs();wrap.removeEventListener('change',confirmDocs,true)}};
 };
})();

const ASSETS={"269": "https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@03dae4e326ad25011bd23fa0a304ac17707cafac/releases/mdp53/r3/art/269.png", "5": "https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@03dae4e326ad25011bd23fa0a304ac17707cafac/releases/mdp53/r3/art/5.png", "12": "https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@03dae4e326ad25011bd23fa0a304ac17707cafac/releases/mdp53/r3/art/12.jpg", "al": "https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@03dae4e326ad25011bd23fa0a304ac17707cafac/releases/mdp53/r3/art/al.jpg", "ut": "https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@03dae4e326ad25011bd23fa0a304ac17707cafac/releases/mdp53/r3/art/ut.jpg", "vf": "https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@03dae4e326ad25011bd23fa0a304ac17707cafac/releases/mdp53/r3/art/vf.webp", "kitchen": "https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@03dae4e326ad25011bd23fa0a304ac17707cafac/releases/mdp53/r3/art/kitchen.webp", "bedroom": "https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@03dae4e326ad25011bd23fa0a304ac17707cafac/releases/mdp53/r3/art/bedroom.webp", "office": "https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@03dae4e326ad25011bd23fa0a304ac17707cafac/releases/mdp53/r3/art/office.webp", "stone": "https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@03dae4e326ad25011bd23fa0a304ac17707cafac/releases/mdp53/r3/art/stone.webp", "s92": "https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@03dae4e326ad25011bd23fa0a304ac17707cafac/releases/mdp53/r3/art/s92.jpg", "s94": "https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@03dae4e326ad25011bd23fa0a304ac17707cafac/releases/mdp53/r3/art/s94.jpg", "s176": "https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@03dae4e326ad25011bd23fa0a304ac17707cafac/releases/mdp53/r3/art/s176.jpg"};
const art=document.querySelector('main');
const mark='<svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20 20 4M5 4h15v15"/></svg>';
const next='<svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h19M14 5l7 7-7 7"/></svg>';
const pen='<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="m3 16 13-13 5 5L8 21l-6 1zM14 5l5 5"/></svg>';
const icons=['M2 21h20M4 21V3h10v18M14 9h6v12M7.5 7h3m-3 4h3m-3 4h3M17 13v.2m0 3v.2','M2 11 12 3l10 8M5 9v12h14V9M10 21v-7h4v7'];
const smallIcon=i=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"><path d="'+icons[i]+'"/></svg>';
const views=[
 [['269','VANDRAFT','Нуво - С','RAL8019','/vandraft'],['5','COMMAND DOORS','TERMO CRYSTAL','','/cmdoors'],['12','UTDOORS','Грани','Дуб лофт','/vh-utdoors']],
 [['bedroom','Спальня','80 × 200 см','',0],['office','Кабинет','80 × 200 см','',0],['kitchen','Кухня','70 × 200 см','',0]],
 [['al','ALBERO','Графика 1 ПГ','Белый','/albero'],['ut','UTDOORS','Т1','Орех королевский','/utdoors'],['vf','ВФД','Атум 6','Снежный','/vfd']]
];

'use strict';
const api=window.R3Engine, modal=document.querySelector('#edit'), $=(sel,root=document)=>root.querySelector(sel);
const ext=['vandraft','cmdoors','vh-utdoors'], inside=['albero','utdoors','vfd'];
const featured=['vandraft:vd-home-out-1d016e36d7','cmdoors:thermo-crystal','vh-utdoors:ut-t8o8tb5m'];
const featuredInside=['albero:ALB-746D705D','utdoors:UTD-AIV331PC','vfd:VFD-ATUM-6-SNOW'];
const labels={'vandraft':'VANDRAFT','cmdoors':'COMMAND DOORS','vh-utdoors':'UTDOORS','vhodnye-dveri':'Готовые двери',albero:'ALBERO',utdoors:'UTDOORS',vfd:'ВФД',laminat:'Ламинат',linoleum:'Линолеум',furnitura:'Фурнитура'};
const names=['Кухня','Прихожая','Спальня','Гостиная','Детская','Кабинет','Санузел','Ванная','Коридор','Душевая','Постирочная','Кладовая','Гардероб','Холл','Тамбур',...Array.from({length:12},(_,i)=>'Комната '+(i+1))];
const num=i=>String(i+1).padStart(2,'0'), pad=n=>String(n).padStart(2,'0');
const escapeMap={'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>escapeMap[c]);
const group=k=>k.split(':')[0];
const cash=cents=>(cents/100).toLocaleString('ru-RU',{minimumFractionDigits:cents%100?2:0,maximumFractionDigits:2})+' ₽';
const total=s=>s.pendingCount?s.knownCents?cash(s.knownCents)+' + по запросу':'По запросу':cash(s.knownCents);
const cost=x=>x.pricePending?'По запросу':cash(Math.round(x.lineTotal*100));
const parts=t=>t[2]+(t[3]?' · '+t[3]:'');
const navigate=(link,label,cls='')=>'<a class="'+cls+'" href="'+esc(link)+'">'+label+'</a>';
const ctl=(attr,text,cls='')=>'<button type="button" class="'+cls+'" '+attr+'>'+text+'</button>';
const opt=(values,sel)=>values.map(v=>'<option '+(v===sel?'selected':'')+' value="'+esc(v)+'">'+esc(v||'Весь проект')+'</option>').join('');
const tag=(s)=>'<span class="tag">'+esc(s)+'</span>';
const svg=(d)=>'<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="'+d+'"/></svg>';
const closeIcon=svg('M5 5l14 14m-14 0L19 5');
const plus=svg('M4 12h16M12 4v16');
const navGroup=(i,n)=>'<div class="paging"><span>'+num(i)+'</span><span class="div"></span><span>'+pad(n)+'</span>'+ctl('data-by="-1" aria-label="Назад"',next)+ctl('data-by="1" aria-label="Вперёд"',next)+'</div>';
const note='<span class="note">Визуализация</span>';
const projectURL='/dveri-na-kvartiru',entryURL='/vhodnye-dveri';
let db=[],media={},byKey=new Map(),toastTimer;
const img=(src,label='',c='')=>'<img alt="'+esc(label)+'" src="'+esc(src)+'" class="'+c+'" draggable="false">';
function photo(key,c='door'){
 const item=byKey.get(key);
 return media[key]?img(media[key],item?.title,c):'<span class="noPhoto">'+esc(item?.group==='furnitura'?'Арт. '+item.sku:'')+'<small>Фото по запросу</small></span>';
}
function plate(key,i,cl=''){
 const sw=['s176','s92','s94'][i%3];
 return '<span class="plate '+cl+'" data-i="'+i+'"><span class="wall">'+img(ASSETS[sw],'','finish')+'</span><span class="base"></span><span class="object">'+photo(key)+'</span></span>';
}
function notify(text){
 const t=$('#toast');t.hidden=false;t.textContent=text;clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.hidden=true,4600);
}
function report(err){
 const box=modal.open?$('#problem',modal):$('#failure');
 if(box){box.textContent=err.message;box.hidden=false;box.scrollIntoView({block:'nearest'})}else notify(err.message);
}
let mountedDocuments;
modal.addEventListener('close',()=>{if(!modal.open){mountedDocuments?.dispose();mountedDocuments=null}});
function show(title,content,wide=false){
 mountedDocuments?.dispose();mountedDocuments=null;
 modal.className=wide?'wide':'';
 modal.innerHTML='<header><h2 id="modalName">'+esc(title)+'</h2>'+ctl('data-close aria-label="Закрыть"',closeIcon,'circle')+'</header><p class="warning" id="problem" role="alert" hidden></p>'+content;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;
}
modal.addEventListener('click',e=>{if(e.target.closest('[data-close]'))modal.close()});
function warning(data){
 const arr=(data.warnings||[]).map(x=>String(x).replaceAll('Нет розничной цены publicPrice. Требуется уточнение.', 'Цену и состав подтвердит менеджер.'));
 if(data.snapshot.pendingCount)arr.unshift('Позиции по запросу не входят в известную сумму.');
 return arr.length?'<p class="warning">'+esc(arr.join(' '))+'</p>':'';
}
const details=x=>'<details><summary>'+esc(x.quantity.toLocaleString('ru-RU',{maximumFractionDigits:6})+' '+x.unit)+(x.dimensions?' · '+esc(x.dimensions):'')+' · Состав</summary><p>'+esc(x.title)+' · '+esc(x.sku)+'</p><p>'+esc(x.details||'')+'</p><p>'+(x.pricePending?'Цена по запросу':cash(Math.round(x.price*100))+' × '+esc(x.quantity)+' = '+cost(x))+'</p></details>';
// A partial store has its own recovery action. Never reload or recreate listeners.
let pending53=null, projectRefresh53=null;
function status53(render){
 pending53?.remove();pending53=null;
 if(!unavailable53.size)return;
 const note=document.createElement('div');pending53=note;
 note.setAttribute('role','status');note.className='wrap';note.dataset.recovery53='';
 note.style.cssText='padding:14px 18px;margin:105px auto 0;background:#292a27;color:#fff4db;border-radius:12px;scroll-margin-top:106px;display:flex;align-items:center;gap:12px;flex-wrap:wrap';
 const msg=document.createElement('span'),retry=document.createElement('button');
 msg.textContent='Временно недоступно · '+Array.from(missing53(),k=>labels[k]).join(', ');
 retry.type='button';retry.textContent='Повторить';retry.className='primary';
 retry.style.cssText='background:#efd397;color:#211d14;min-height:44px;padding:8px 18px;border:0;border-radius:24px;cursor:pointer;font:inherit';
 note.append(msg,retry);art.before(note);
 retry.onclick=async()=>{
  if(retry.disabled||modal.open)return;
  retry.disabled=true;retry.textContent='Загрузка…';
  try {
   await read53([...unavailable53]);
   const next=makeRetail(payload53);
   if(!next.list.length)throw Error('Нет данных');
   retail=next;catalogRows53=null;
   db=retail.list;byKey=new Map(db.map(x=>[x.key,x]));
   status53(render);
   // Preserve the draft, current step and handlers when only a missing department returned.
   if(render===null)return;
   await render();
  } catch(e){if(note.isConnected){msg.textContent='Не удалось восстановить каталог. Повторите ещё раз.';retry.disabled=false;retry.textContent='Повторить'}else report(e)}
 };
}
async function init(render){
 try{
   if(project53 && unavailable53.size){
     // A project with a missing selected item stays locked until the exact data returns.
     const saved=JSON.parse(localStorage.getItem('mdp6-graphite-v1')||'null');
     const incoming=JSON.parse(sessionStorage.getItem('r3-add')||'null');
     const depends=[...(saved?.extras||[]).map(e=>e.line?.key),...(saved?.rooms||[]).map(e=>e.model),incoming?.key];
     const missing=missing53();
     if(depends.some(k=>k&&missing.has(group(k)))||inside.some(k=>missing.has(k))){
       status53(()=>init(render));pending53.firstChild.textContent+=' · Для безопасного открытия проекта нужны эти данные. Черновик сохранён.';return;
     }
   }
   [db,media]=await Promise.all([api.catalog(),Promise.resolve({...photos})]);
   byKey=new Map(db.map(x=>[x.key,x]));
   [...featured,...featuredInside].forEach((key,i)=>media[key]=ASSETS[views[i<3?0:2][i%3][0]]);
   status53(project53?()=>projectRefresh53?.():render);
   await render();
 }catch(e){
   const wrap=document.createElement('div');wrap.className='wrap';wrap.innerHTML='<p class="warning">'+esc(e.message)+'</p>'+ctl('id="again"','Повторить','primary');
   art.prepend(wrap);$('#again').onclick=()=>{wrap.remove();init(render)};
 }
}
function contactCards(grid){
 if(!grid.closest('#catalog'))return;
 for(const node of grid.querySelectorAll('.rc52-item:not([data-chat])')){
  node.dataset.chat='';const card=node.querySelector('[data-key]'),item=byKey.get(card.dataset.key);
  const a=document.createElement('button');a.type='button';a.className='mdp53-mail';a.setAttribute('aria-label','Написать · '+item.title);
  a.innerHTML=svg('M3 5h18v12H9l-6 4V5m4 5h10M7 13h6');a.onclick=()=>contact53(item);node.append(a);
 }
}
function contact53(x,opt,fields){
 const summary=[];
 if(fields && opt) for (const el of fields.querySelectorAll('[data-field]')){
  const label=el.closest('label');
  const title=Array.from(label?.childNodes||[]).filter(n=>n.nodeType===3).map(n=>n.textContent).join(' ').trim()||el.getAttribute('aria-label');
  const val=el.tagName==='SELECT'?el.selectedOptions[0]?.textContent?.trim():el.type==='checkbox'?(el.checked?'Да':''):el.value;
  if(title && val && val!=='—')summary.push(el.type==='checkbox'?title:(title==='Выберите ручку'?'Ручка':title)+' — '+val);
 }
 const open=document.activeElement;
 const d=document.createElement('dialog');d.className='ask53';
 const q=new URLSearchParams({item:x.key.split(':').slice(1).join(':')});
 for(const [k,v] of Object.entries(opt||{})){
  if(typeof v==='boolean')q.set(k,v?'1':'0');
  else if(['number','string'].includes(typeof v))q.set(k,v)
 }
 const url='https://magazin-dveri-i-pola.ru/'+x.group+'?'+q;
 const question='Здравствуйте, Александр! Подскажите, пожалуйста, по модели «'+x.title+'».'+(summary.length?'\n'+summary.join('\n'):'');
 const msg=question+'\n'+url;
 d.setAttribute('aria-label','Связь с Александром');
 d.innerHTML='<button autofocus type="button" aria-label="Закрыть">×</button><h2>Написать Александру</h2><p></p><button type="button" data-copy>Скопировать вопрос</button><a target="_blank" rel="noopener noreferrer">Telegram ↗</a><a target="_blank" rel="noopener noreferrer" href="https://max.ru/u/f9LHodD0cOJnULMDpP8cQ94MxKoKKh0OWurhBWiEcGwXCg6Bmn4XB3pjXRQ">MAX ↗</a><a target="_blank" rel="noopener noreferrer" href="https://vk.ru/van.aleksandr">ВКонтакте ↗</a>';
 const body=d.querySelector('p');
 body.textContent=question;body.style.whiteSpace='pre-line';
 const link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener noreferrer';link.textContent=summary.length?'Открыть комплектацию ↗':'Открыть модель ↗';link.className='config-link';
 d.querySelector('a').href='https://t.me/Van_Aleksandr_Z?text='+encodeURIComponent(msg);
 body.after(link);
 d.querySelector('button').onclick=()=>d.close();
 d.querySelector('[data-copy]').onclick=async e=>{try{await navigator.clipboard.writeText(msg);e.target.textContent='Скопировано'}catch{let area=d.querySelector('textarea');if(!area){area=document.createElement('textarea');area.value=msg;area.setAttribute('aria-label','Вопрос со ссылкой');area.readOnly=true;area.style.cssText='display:block;width:100%;height:90px;font-size:16px';e.target.before(area)}area.focus();area.select();e.target.textContent='Скопируйте выделенный текст'}};
 d.onclose=()=>{d.remove();open?.focus({preventScroll:true})};
 host.append(d);d.showModal()
}


const defaultLine=async key=>({key,options:Object.fromEntries((await api.describe(key)).map(o=>[o.name,o.value])),room:''});
const moneyLine=async key=>api.preview([await defaultLine(key)]);
const caption=(heading,title,attr)=>ctl(attr,'<span><b>'+esc(heading)+'</b><span>'+esc(title)+'</span></span>'+mark,'caption');
function searchList(root,choices,select,query=''){
 let shown=0,list=[];
 root.innerHTML='<div class="search"><input type="search" autocomplete="off" placeholder="Найти по модели или артикулу" aria-label="Модель или артикул"><span class="count"></span></div><div class="grid"></div>'+ctl('data-more','Показать ещё','secondary more');
 const search=$('input',root),grid=$('.grid',root),more=$('[data-more]',root);
 function append(){
  const slice=list.slice(shown,shown+12);shown+=slice.length;
  const entrance=Boolean(root.closest('#catalog'));
  const start=grid.querySelectorAll('button[data-key]').length;
  grid.insertAdjacentHTML('beforeend',slice.map(x=>{
    const choose=entrance||['vandraft','vh-utdoors','cmdoors','vhodnye-dveri'].includes(x.group);
    const sub=choose?'<small class="tile-quote">Подбор комплекта</small><span class="tile-action">Рассчитать <span aria-hidden="true">→</span></span>':x.sku?'<small>'+esc(x.sku)+'</small>':'';
    return ctl('data-key="'+esc(x.key)+'"','<span class="pic">'+photo(x.key)+'</span><span class="tileName">'+esc(x.title)+'</span>'+sub,'tile');
  }).join(''));
  for(const node of Array.from(grid.querySelectorAll('button[data-key]')).slice(start)){
    const price=node.querySelector('.tile-quote');
    if(!price)continue;
    moneyLine(node.dataset.key).then(({snapshot})=>{
     if(!price.isConnected)return;
     price.textContent=snapshot.pendingCount?'Цена по запросу':cash(snapshot.knownCents);
     if(!snapshot.pendingCount){const note=document.createElement('span');note.textContent='Базовый расчёт';price.append(note)}
    }).catch(()=>{price.textContent='Уточните комплектацию'});
  }
  window.renderSavedButtons?.(grid); contactCards(grid);
  more.hidden=shown>=list.length;
 }
 function filter(){
   const q=search.value.toLowerCase().trim().split(/\s+/);
   list=choices.filter(x=>q.every(t=>(x.title+' '+x.sku+' '+x.key).toLowerCase().includes(t))).sort((a,b)=>Number(!!media[b.key])-Number(!!media[a.key]));
   $('.count',root).textContent=list.length?'Найдено '+list.length:'Ничего не найдено';shown=0;grid.replaceChildren();append();
 }
 grid.onclick=e=>{const el=e.target.closest('[data-key]');if(el)select(el.dataset.key)};
 more.onclick=append;search.value=query;search.oninput=filter;filter();
}
// Modal catalogue uses server keys even when a local image isn't present.
function choose(groups,active,select,title='Выберите модель'){
 groups=groups.filter(g=>db.some(x=>x.group===g));
 if(!groups.length)return notify('Этот раздел пока недоступен.');
 if(!groups.includes(active))active=groups[0];
 function view(g){
  show(title,'<nav class="tabs">'+groups.map(k=>ctl('data-tab="'+k+'" aria-pressed="'+(k===g)+'"',labels[k])).join('')+'</nav><div id="results"></div>',true);
  modal.querySelectorAll('[data-tab]').forEach(x=>x.onclick=()=>view(x.dataset.tab));
  searchList($('#results'),db.filter(x=>x.group===g),select);
 }
 view(active);
}
function control(f,i){
 const id=' data-field="'+i+'" data-name="'+esc(f.name)+'"',label=esc(f.label);
 if(f.type==='check')return '<label class="check"><input type="checkbox"'+id+(f.value?' checked':'')+'>'+label+'</label>';
 if(f.type==='select')return '<label class="'+(f.choices.some(o=>String(o.label).length>19)?'longChoice':'')+'">'+label+'<select'+id+'>'+f.choices.map((o,j)=>'<option value="'+j+'"'+(String(o.value)===String(f.value)?' selected':'')+'>'+esc(o.label)+'</option>').join('')+'</select></label>';
 return '<label>'+label+'<input type="number" inputmode="decimal"'+id+' required step="'+esc(f.step)+'" min="'+esc(f.min)+'" max="'+esc(f.max)+'" value="'+esc(f.value)+'"></label>';
}
function configure(key,{line,save,back,roomNames=[],direct=false,button,onCompare}={}){
 const x=byKey.get(key);
 if(!x)return notify('Артикул не найден.');
 let uuid=crypto.randomUUID();
 show(labels[x.group],'<div class="config"><div class="preview">'+photo(key)+'</div><form><h3>'+esc(x.title)+'</h3><span class="muted">'+esc(['vandraft','cmdoors','vh-utdoors','vhodnye-dveri'].includes(x.group)?'Выберите комплектацию':(x.sku||''))+'</span><div id="fields" class="fields"></div>'+
 (roomNames.length?'<label>Помещение<select id="assigned">'+opt([...new Set(['',...roomNames,line?.room||''])],line?.room||'')+'</select></label>':'')+
 '<div id="subtotal" aria-live="polite"></div><div data-docs5 hidden></div><div class="actions"><button type="submit" class="primary" disabled>'+esc(button||(direct?'В корзину':'В проект'))+'</button>'+
 (direct?ctl('id="sendToProject" disabled','В проект квартиры','secondary'):'')+(onCompare?ctl('id="applyCompare" disabled','В сравнение','secondary'):'')+(back?ctl('id="backToList"','К моделям','simple'):'')+'</div></form></div>',true);
 const form=$('form',modal),fields=$('#fields',modal),sum=$('#subtotal'),submit=$('[type=submit]',form),send=$('#sendToProject',form);
 // The entrance subtitle is instructional copy. Bind the actual SKU separately.
 form.dataset.sku=x.sku||'';
 const chat=document.createElement('button');chat.type='button';chat.className='simple';chat.innerText='Написать';chat.onclick=()=>contact53(x,chosen?.options,fields);$('.actions',form).append(chat);
 let schema=[],turn=0,timer,chosen,result,busy=false;
 const docs=mountedDocuments=window.MDP6Documents?.({wrap:form,opts:fields,read,schema:()=>schema,key,pricing:()=>turn,modal,byKey});
 const apply=$("#applyCompare",form);const lock=v=>{submit.disabled=v;chat.disabled=v;if(send)send.disabled=v;if(apply)apply.disabled=v};
 if(apply)apply.onclick=()=>{onCompare(chosen);modal.close()};
 function read(){
   const options={};
   fields.querySelectorAll('[data-field]').forEach((el,i)=>{
    const f=schema[i]; options[f.name]=f.type==='check'?el.checked:f.type==='number'?el.valueAsNumber:f.choices[el.selectedIndex].value;
   });
   return {key,options,room:$('#assigned',form)?.value||''};
 }
 function problem(e){sum.innerHTML='<p class="warning">'+esc(e.message)+'</p>'+ctl('data-retry','Повторить','simple');$('[data-retry]',sum).onclick=()=>refresh(schema.length?read().options:line?.options||{})}
 async function price(){
   const n=++turn;lock(true);docs?.resetDocs();
   if(!form.checkValidity()){sum.textContent='Проверьте значения полей.';return}
   const draft=read();
   fields.querySelectorAll('select').forEach(el=>{
     const text=el.selectedOptions[0]?.textContent||'';
     const probe=document.createElement('span');
     probe.className='selectedValue';probe.textContent=text;
     el.parentElement.querySelector('.selectedValue')?.remove();
     if(text.length*8.6>el.clientWidth-37)el.parentElement.append(probe);
   });
   try{
    const data=await api.preview([draft]);
    if(n!==turn||!form.isConnected)return;
    if(chosen&&JSON.stringify(chosen)!==JSON.stringify(draft))uuid=crypto.randomUUID();chosen=draft;result=data;sum.innerHTML='<strong class="price">'+total(data.snapshot)+'</strong>'+warning(data)+data.snapshot.items.map(details).join('');lock(false);docs?.showDocs(draft,data,n);
   }catch(e){if(n===turn)problem(e)}
 }
 async function refresh(options){
   const n=++turn;lock(true);sum.textContent='Сверяем комплектацию…';fields.inert=true;
   try{
    const fresh=await api.describe(key,options);
    if(n!==turn||!form.isConnected)return;
    schema=fresh;fields.innerHTML=schema.map(control).join('');price();
   }catch(e){if(n===turn)problem(e)}finally{fields.inert=false}
 }
 form.oninput=e=>{
  clearTimeout(timer);turn++;lock(true);docs?.resetDocs();sum.textContent='Пересчитываем…';
  const name=e.target.dataset.name;
  if(['mode','lock'].includes(name)){const o=read().options;if(name==='lock')delete o.hardware;refresh(o)}
  else timer=setTimeout(price,150);
 };
 if(back)$('#backToList').onclick=back;
 if(send)send.onclick=()=>{
  try{sessionStorage.setItem('r3-add',JSON.stringify(chosen));location.assign(projectURL+'#extras')}catch(e){report(e)}
 };
 form.onsubmit=async e=>{
   e.preventDefault();if(busy||submit.disabled)return;busy=true;lock(true);form.inert=true;
   try{
     if(direct){await api.transfer([chosen],uuid,result.snapshot);modal.close();MDPCart.open()}
     else await save(chosen,result);
   }catch(err){report(err)}finally{busy=false;lock(false);form.inert=false}
 };
 refresh(line?.options||{});
}
function footer(){
 return '<nav class="wrap j-steps"><a href="/">Разделы магазина</a><a href="'+entryURL+'">Входные двери</a><a href="'+projectURL+'">Проект квартиры</a>'+ctl('data-basket','Корзина '+mark)+'</nav>';
}
art.addEventListener('click',e=>{if(e.target.closest('[data-basket]'))MDPCart.open()});

// On a small screen the full specification opens across the whole dialog.
art.addEventListener('click',e=>{
 const summary=e.target.closest('.cmpSum summary');
 if(!summary||!matchMedia('(max-width:760px)').matches)return;
 e.preventDefault();
 const card=summary.closest('.exhibit');
 const heading=card.querySelector('.signature a,.signature strong').textContent.trim();
 show(heading,'<h3>'+esc(card.querySelector('.signature .desc').textContent)+'</h3><div class="mobileSpec"><strong>'+esc(card.querySelector('.cmpSum strong').textContent)+'</strong>'+Array.from(summary.parentNode.children).slice(1).map(x=>x.outerHTML).join('')+'</div>');
});

/* Reuse front/home.js keys. A saved item references an exact catalogue variant, never a custom price. */
(()=>{
 'use strict';
 const slug=location.pathname.split('/')[1];
 const storage=({albero:'mdp-albero-fav-1',utdoors:'mdpUTDoorsFavorites_v1',vfd:'mdpInteriorDoorsFavorites_v1'})[slug]||'mdp-favorites-'+slug+'-v1';
 const get=()=>{
  const a=JSON.parse(localStorage.getItem(storage)??'[]');
  if(!Array.isArray(a)||a.some(x=>typeof x!=='string'))throw Error();
  return new Set(a);
 };
 function reflect(btn,set){
  const on=set.has(btn.dataset.saveItem);
  btn.setAttribute('aria-pressed',String(on));
  btn.setAttribute('aria-label',(on?'Убрать из избранного · ':'В избранное · ')+btn.previousElementSibling.querySelector('.tileName').textContent);
 }
 function sync(){
  try{const values=get();document.querySelectorAll('button[data-save-item]').forEach(x=>reflect(x,values))}catch{}
 }
 addEventListener('storage',e=>{if(e.key===storage||e.key===null)sync()});
 addEventListener('pageshow',sync);
 window.renderSavedButtons=(grid)=>{
  const area=grid.closest('#items,#catalog');
  if(!area)return;
  grid.querySelectorAll(':scope > button.tile[data-key]').forEach(el=>{
   if(!el.dataset.key.startsWith(slug+':'))return;
   const box=document.createElement('div'),save=document.createElement('button');
   box.className='rc52-item';
   save.type='button';
   save.dataset.saveItem=el.dataset.key.slice(slug.length+1).toLowerCase().replace(/^(alb|utd|vfd)-/,'');
   save.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M12 21 3.9 13A5.9 5.9 0 0 1 12 4.5 5.9 5.9 0 0 1 20.1 13Z"/></svg>';
   el.replaceWith(box);box.append(el,save);reflect(save,new Set());
   save.addEventListener('click',()=>{
    try{
     const items=get(),id=save.dataset.saveItem;
     if(items.has(id))items.delete(id);else items.add(id);
     localStorage.setItem(storage,JSON.stringify([...items]));sync();
    }catch{notify('Избранное недоступно. Проверьте настройки хранения данных браузера.')}
   });
  });
  sync();
 };
})();

if(host.dataset.mode==="project"){
'use strict';
(()=>{
 const key='mdp6-graphite-v1',steps=['Комнаты','Двери','Пол и фурнитура','Смета'],hashes=['rooms','doors','extras','estimate'];
 const room=(name,width=80)=>({name,width,wall:100,sides:2,custom:false,model:'',paused:false});
 const defaults=()=>({rooms:[room('Спальня'),room('Кабинет'),room('Кухня',70)],picks:featuredInside.slice(),extras:[],id:crypto.randomUUID(),notes:''});
 let s,version=null,step=0,active=0,rev=0,estimate=null,busy=false;
 const roomData=({name,width,wall,sides,custom})=>({name,width,wall,sides,custom});
 function validate(o){
  return o&&Array.isArray(o.rooms)&&o.rooms.length>0&&o.rooms.length<=12&&o.rooms.every(r=>names.includes(r.name)&&(!r.model||byKey.has(r.model)))&&
   o.picks?.length===3&&o.picks.every((k,i)=>byKey.get(k)?.group===inside[i])&&Array.isArray(o.extras)&&o.extras.every(e=>byKey.has(e.line.key));
 }
 function save(mut){

  if(busy)throw Error('Дождитесь окончания переноса в корзину.');
  if(localStorage.getItem(key)!==version)throw Error('Проект изменён в другой вкладке. Обновите страницу перед продолжением.');
  const copy=structuredClone(s);mut(copy);
  // Only defaults() starts a new project. Edits retain the existing cart identity.
  const next=JSON.stringify(copy);
  if(next===version)return;
  localStorage.setItem(key,next);
  if(localStorage.getItem(key)!==next)throw Error('Не удалось сохранить проект.');
  version=next;s=copy;
 }
 const current=()=>s.rooms.filter(r=>!r.paused);
 const lineFor=(key,rooms)=>({key,room:'',options:{rooms:rooms.map(roomData)}});
 function selection(){
   const map=new Map(),res=[];
   for(const r of current())if(r.model){if(!map.has(r.model))map.set(r.model,[]);map.get(r.model).push(r)}
   for(const [k,rooms] of map)res.push({line:lineFor(k,rooms),rooms});
   s.extras.forEach(({line,paused},i)=>{if(!paused)res.push({line,extra:i})});return res;
 }
 function stepsNav(){
  return '<nav class="types" aria-label="Шаги проекта">'+steps.map((t,i)=>ctl('data-step="'+i+'"'+(i===step?' aria-current="step"':''),'<small>'+num(i)+'</small>'+t,i===step?'sel':'')).join('')+'</nav>';
 }
 function top(title){
  return '<div class="shell compact projectHead"><a class="crumb" href="'+projectURL+'">Проект квартиры　/　'+num(step)+'</a><div class="split"><h1>'+title+'</h1>'+stepsNav()+'</div></div>';
 }
 function go(n){
  if(busy)return;
  if(location.hash!=='#'+hashes[n])history.pushState(null,'','#'+hashes[n]);
  step=n;render();window.scrollTo(0,0);
 }
 function controls(prev,after,extra=''){
   return '<div class="wrap nextRow">'+(prev===null?extra:ctl('data-step="'+prev+'"','←　'+steps[prev],'simple')+extra)+(after===null?'':ctl('data-step="'+after+'"',(['','Выбрать двери','Пол и фурнитура','Смотреть смету'][after])+next,'primary'))+'</div>';
 }
 const roomPics={'Спальня':'bedroom','Кухня':'kitchen','Кабинет':'office'};
 const dimensions=r=>r.custom?'Нестандарт · по запросу':r.width+' × 200 см';
 function roomStage(){
  const r=s.rooms[active],imgKey=roomPics[r.name];
  const stage=imgKey?'<span class="plate large">'+img(ASSETS[imgKey],r.name,'interior')+note+'</span>':
   r.model?plate(r.model,0,'large'):'<span class="plate large measured">'+img(ASSETS.stone,'Фактура','interior')+note+'<span class="plan">'+esc(r.name)+'<small>'+dimensions(r)+'</small></span></span>';
  $('.stage').innerHTML=stage+ctl('data-editroom="'+active+'"','<span><b>'+esc(r.name)+'</b><span>'+dimensions(r)+'</span></span>'+pen,'caption');
  art.querySelectorAll('[data-room]').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===active)));
  $('.bar .paging').outerHTML=navGroup(active,s.rooms.length);
 }
 function roomPage(){
   return '<section class="feature"><div class="text"><div class="crumb">'+navigate('/','Главная')+'<b>/</b>Подбор по комнатам</div><h1>Проект квартиры</h1>'+stepsNav()+'</div><div class="stage"></div></section><div class="bar"><h2>Ваши комнаты</h2>'+navGroup(active,s.rooms.length)+'</div>'+
    '<div class="strip">'+s.rooms.map((r,i)=>'<div class="roomItem">'+ctl('data-room="'+i+'"','<span class="thumb">'+(roomPics[r.name]?img(ASSETS[roomPics[r.name]],r.name+' · визуализация','interior'):r.model?photo(r.model):num(i))+'</span><span class="copy"><strong>'+esc(r.name)+'</strong><span class="desc">'+(r.paused?'Отложено':dimensions(r)+' · стена '+r.wall+' мм')+'</span></span>','row')+ctl('data-editroom="'+i+'" aria-label="Изменить '+esc(r.name)+'"',pen,'editIcon')+'</div>').join('')+'</div>'+
    controls(null,1,ctl('data-newroom '+(s.rooms.length===12?'disabled':''),plus+'Добавить комнату','simple'))+'<p class="wrap help">Одна комната — один проём. Нажмите на карандаш, чтобы изменить размеры и наличники, скопировать или отложить проём. До 12 проёмов.</p>';
 }
 function roomEdit(i){
  const fresh=i===s.rooms.length;
  const r=fresh?room(names.find(n=>!s.rooms.some(a=>a.name===n))||'Гостиная'):s.rooms[i];
  show(fresh?'Новая комната':'Параметры проёма','<form class="roomForm"><div class="fields"><label>Помещение<select name="name">'+opt(names,r.name)+'</select></label>'+
   '<label>Ширина полотна, см<select name="width">'+opt([60,70,80,90],r.width)+'</select></label>'+
   '<label>Стена, мм<input name="wall" type="number" inputmode="numeric" min="50" max="600" required value="'+r.wall+'"></label>'+
   '<label>Наличники<select name="sides">'+[2,1,0].map((n,j)=>'<option value="'+n+'" '+(n===r.sides?'selected':'')+'>'+['С двух сторон','С одной стороны','Без наличников'][j]+'</option>').join('')+'</select></label>'+
   '<label class="check"><input name="custom" type="checkbox" '+(r.custom?'checked':'')+'>Нестандартный размер</label><label class="check"><input name="paused" type="checkbox" '+(r.paused?'checked':'')+'>Отложить проём</label></div>'+
   '<p class="muted">Высота стандартного полотна 200 см. Нестандартные размеры согласует менеджер.</p>'+
   '<div class="actions"><button type="submit" class="primary">Сохранить</button>'+(fresh?'':ctl('id="clone" '+(s.rooms.length>=12?'disabled':''),'Копировать','secondary')+ctl('id="drop" '+(s.rooms.length===1?'disabled':''),'Удалить','simple'))+'</div></form>');
  const form=$('form',modal);
  function commit(act){
   if(act!=='drop'&&!form.reportValidity())return;
   const values=new FormData(form),obj={...r,name:values.get('name'),width:+values.get('width'),wall:+values.get('wall'),sides:+values.get('sides'),custom:values.has('custom'),paused:values.has('paused')};
   try{
    save(o=>{
     if(act==='drop')o.rooms.splice(i,1);
     else if(act==='clone'){if(o.rooms.length>=12)throw Error('Максимум 12 проёмов.');o.rooms.push(obj)}
     else o.rooms[i]=obj;
     if(!fresh&&act==='save'&&r.name!==obj.name&&!o.rooms.some(a=>a.name===r.name))for(const e of o.extras)if(e.line.room===r.name)e.line.room=obj.name;
    });
    active=act==='clone'?s.rooms.length-1:Math.min(i,s.rooms.length-1);
    modal.close();render();
   }catch(e){report(e)}
  }
  form.onsubmit=e=>{e.preventDefault();commit('save')};
  if(!fresh){$('#clone').onclick=()=>commit('clone');$('#drop').onclick=()=>commit('drop')}
 }
 function doorPage(){
  const rooms=current(),common=rooms.length&&rooms.every(x=>x.model===rooms[0].model)?rooms[0].model:'';
  return top('Выберите двери')+'<div class="wrap compareIntro"><span>Сравнение на одинаковых условиях</span>'+ctl('data-step="0"','Проёмов · '+rooms.length+' '+pen,'simple')+'</div>'+
  '<div class="compare wrap">'+s.picks.map((k,i)=>{
   const x=byKey.get(k);
   return '<article class="exhibit '+(common===k?'chosen':'')+'">'+ctl('data-zoom="'+i+'" aria-label="Увеличить '+labels[x.group]+'"',plate(k,i)+'<span class="rank">'+num(i)+'</span>','exPhoto')+
    '<div class="signature"><strong>'+labels[x.group]+'</strong><span class="desc">'+esc(x.title.split(' · ').slice(1).join(' · ')||x.title)+'</span></div><div class="cmpSum" id="amount'+i+'"><strong>…</strong></div>'+
    '<div class="cardLinks">'+ctl('data-pick="'+i+'" disabled',common===k?'Выбрано ✓':'Выбрать',common===k?'primary':'secondary')+ctl('data-replace="'+i+'"','Сменить модель','simple')+'</div></article>';
  }).join('')+'</div>'+controls(0,2)+
   '<div class="wrap byRoom"><h2>Подбор по комнатам</h2><p class="muted">Кнопка «Выбрать» применяет одну модель ко всем активным проёмам. Здесь можно изменить отдельный комплект.</p>'+
   s.rooms.map((r,i)=>'<div class="split assignment"><span>'+esc(r.name)+' · '+dimensions(r)+'</span>'+ctl('data-assign="'+i+'" '+(r.paused?'disabled':''),esc(r.paused?'Отложено':byKey.get(r.model)?.title||'Выбрать отдельно')+' '+pen,'simple')+'</div>').join('')+'</div>';
 }
 async function compareDoors(i,token){
   const el=$('#amount'+i),pick=$('[data-pick="'+i+'"]');
   if(!current().length){el.textContent='Все проёмы отложены';return}
   try{
     const data=await api.preview([lineFor(s.picks[i],current())]);
     if(token!==rev)return;
     el.innerHTML='<strong>'+total(data.snapshot)+'</strong><details><summary>Состав комплекта</summary>'+data.snapshot.items.map(x=>'<p>'+esc(x.quantity)+' '+esc(x.unit)+' · '+cost(x)+'</p><p>'+esc(x.details)+'</p>').join('')+warning(data)+'</details>';
     pick.disabled=false;
   }catch(e){if(token===rev)el.innerHTML='<p class="warning">'+esc(e.message)+'</p>'+ctl('data-retry="'+i+'"','Повторить','simple')}
 }
 function extrasPage(){
   const groups=['vhodnye-dveri','laminat','linoleum','furnitura'];
   return top('Дополните проект')+'<div class="wrap"><div class="split extrasTitle"><h2>Пол, входная дверь и фурнитура</h2><span class="muted">По желанию</span></div><div class="extras">'+groups.map((g,i)=>{
    const available=db.filter(x=>(i?x.group===g:[...ext,'vhodnye-dveri'].includes(x.group)));
    if(!available.length)return '<button type="button" class="extra" disabled>'+esc(i?labels[g]:'Входная дверь')+' · временно недоступно</button>';
    const suggested=[featured[1],'laminat:lam-9079fcd12b65',db.find(x=>x.group==='linoleum'&&media[x.key])?.key,'furnitura:60713'][i];
    const hero=byKey.has(suggested)?suggested:available[0].key;
    return ctl('data-add="'+g+'"','<span class="pic">'+photo(hero)+'</span><span>'+(i?labels[g]:'Входная дверь')+plus+'</span>','extra');
   }).join('')+'</div><p class="help">Для ламината укажите площадь, запас и подложку. Для линолеума выберите ширину рулона и размеры помещения.</p><div id="picked"></div></div>'+controls(1,3);
 }
 function editExtra(g,index){
  const line=s.extras[index]?.line;
  const groups=[...ext,'vhodnye-dveri'].includes(g)?['vhodnye-dveri',...ext]:['laminat','linoleum'].includes(g)?['laminat','linoleum']:[g];
  const list=()=>choose(groups,g,open,'Выберите товар');
  function open(k){
   configure(k,{line:k===line?.key?line:undefined,roomNames:s.rooms.map(x=>x.name),back:list,button:line?'Сохранить':'В проект',save:async v=>{
     const fresh={line:v,paused:s.extras[index]?.paused||false};
     save(o=>{if(line)o.extras[index]=fresh;else o.extras.push(fresh)});
     modal.close();render();notify('Сохранено в проекте');
   }});
  }
  if(line)open(line.key);else list();
 }
 function extraButtons(i){
   return '<div class="actions">'+ctl('data-change="'+i+'"','Изменить','simple')+ctl('data-copy="'+i+'"','Копировать','simple')+ctl('data-pause="'+i+'"',s.extras[i].paused?'Вернуть':'Отложить','simple')+ctl('data-delete="'+i+'"','Удалить','simple')+'</div>';
 }
 function extraRows(onlyPaused=false){
  return s.extras.map(({line,paused},i)=>onlyPaused&&!paused?'':'<div class="item"><div class="mini">'+photo(line.key)+'</div><div><h3>'+esc(byKey.get(line.key).title)+'</h3><span class="muted">'+esc(line.room||'Весь проект')+(paused?' · отложено':'')+'</span>'+extraButtons(i)+'</div><strong data-price="'+i+'"></strong></div>').join('');
 }
 async function priceExtra({line,paused},i){
   const el=$('[data-price="'+i+'"]');if(!el||paused)return;
   try{const data=await api.preview([line]);el.textContent=total(data.snapshot)}catch(e){el.textContent=e.message}
 }
 function estimatePage(){
   const waiting=current().filter(r=>!r.model);
   return top('Смета')+'<div class="wrap">' + (waiting.length?'<div class="notice">Без межкомнатной двери · '+esc(waiting.map(x=>x.name).join(', '))+'. В смету попадают только выбранные товары. '+ctl('data-step="1"','Выбрать двери','simple')+'</div>':'')+
    '<div id="shortSum"></div><section class="bill"><div id="breakdown">Проверяем состав…</div><aside id="summary"></aside></section>'+
    (s.extras.some(e=>e.paused)||s.rooms.some(r=>r.paused)?'<h2>Отложено</h2>'+s.rooms.filter(r=>r.paused).map(r=>'<p class="help">'+esc(r.name)+' · не входит в расчёт</p>').join('')+extraRows(true):'')+
    '<label class="notes">Комментарий для менеджера<textarea maxlength="850" rows="2" placeholder="Например, уточнить толщину стены при замере">'+esc(s.notes)+'</textarea></label><p class="muted">Комментарий сохранится в проекте. Нажмите «В корзину», чтобы перенести его в общий расчёт PDF и TXT. После правок нажмите ещё раз.</p></div>'+
    controls(2,null,ctl('data-reset','Начать новый проект','simple'));
 }
 async function priceEstimate(token){
   const body=$('#breakdown'),panel=$('#summary'),rows=selection(),lines=rows.map(r=>r.line);
   if(!lines.length){body.innerHTML='<h2>В смете пока нет товаров</h2><div class="actions">'+ctl('data-step="1"','Выбрать двери','primary')+ctl('data-step="2"','Добавить другие товары','secondary')+'</div>';return}
   try{
    const data=await api.preview(lines);if(token!==rev)return;
    estimate={data,lines,id:s.id};const snap=data.snapshot;
    $('#shortSum').innerHTML=ctl('data-total','<span>'+(snap.pendingCount?'Уточнить стоимость':'К итогу')+'</span><b>'+total(snap)+'</b> '+next,'summaryLine');
    body.innerHTML=rows.map(({line,rooms,extra},i)=>{
      const part=snap.items.filter((x,j)=>data.owners[j]===i),item=byKey.get(line.key);
      return '<div class="item"><div class="mini">'+photo(line.key)+'</div><div><span class="eyebrow">'+esc(rooms?rooms.map(x=>x.name).join(' · '):line.room||labels[item.group])+'</span><h3>'+esc(item.title)+'</h3>'+
       part.map(x=>'<div class="detail"><span>'+esc(x.title===item.title?x.quantity.toLocaleString('ru-RU')+' '+x.unit+(x.dimensions?' · '+x.dimensions:''):x.title)+'</span><b>'+cost(x)+'</b></div>'+details(x).replace(/<summary>.*?<\/summary>/,'<summary>Состав и расчёт</summary>')).join('')+
       (rooms?'<div class="actions">'+ctl('data-step="1"','Изменить двери','simple')+ctl('data-step="0"','Изменить проёмы','simple')+ctl('data-clear="'+esc(line.key)+'"','Убрать комплект','simple')+'</div>':extraButtons(extra))+'</div></div>';
    }).join('');
    panel.innerHTML='<div class="total"><p>'+(snap.pendingCount?'Известная часть':'Итого за товары')+'</p><strong>'+(snap.knownCents||!snap.pendingCount?cash(snap.knownCents):'По запросу')+'</strong><p>Строк в расчёте · '+snap.items.length+'</p>'+warning(data)+
      '<p class="conditions">Сроки, наличие и стоимость дополнительных услуг подтвердит менеджер.</p>'+ctl('data-transfer','В корзину '+next,'primary')+
      '<div class="actions">'+ctl('data-print','Печать / PDF','simple')+ctl('data-txt','Скачать TXT','simple')+'</div></div>';
   }catch(e){body.innerHTML='<p class="warning">'+esc(e.message)+'</p>'+ctl('data-step="3"','Повторить','secondary')+ctl('data-step="1"','К дверям','simple')+ctl('data-step="2"','К дополнениям','simple')}
 }
 function projectText(){
  const {data}=estimate;
  const body=['Проект квартиры · Магазин дверей и пола','Предварительный расчёт',...data.snapshot.items.flatMap((x,j)=>['',x.title+' · '+x.sku,estimate.lines[data.owners[j]].room||estimate.lines[data.owners[j]].options.rooms?.map(r=>r.name).join(', ')||'',x.dimensions||'',x.details||'',x.quantity+' '+x.unit+' · '+cost(x)]),'','Товары · '+total(data.snapshot),...data.warnings.map(x=>String(x).replaceAll('Нет розничной цены publicPrice. Требуется уточнение.', 'Цену и состав подтвердит менеджер.')),'Дополнительные услуги согласуются отдельно.',s.notes];
  return body;
 }
 // Build a read-only printable copy from the same fields as the complete TXT.
 // The comment may span pages. Never depend on the scroll position of a textarea.
 function clearPrint(){
   document.getElementById('estimate-copy')?.remove();
   document.body.classList.remove('printing-estimate');
 }
 window.addEventListener('beforeprint',()=>{
   clearPrint();
   if(!estimate||step!==3||!document.querySelector('#summary [data-transfer]'))return;
   const box=document.createElement('section');box.id='estimate-copy';
   const style=document.createElement('style');
   style.textContent='@media print{body.printing-estimate>div:not(#estimate-copy){display:none!important;visibility:hidden!important;position:absolute!important;max-height:0!important;overflow:hidden!important}}';
   box.append(style);
   for (const [i,text] of projectText().entries()){
     const el=document.createElement(i<2?'h2':'p');el.textContent=text;
     if(!text)el.className='gap';
     box.append(el);
   }
   document.body.append(box);document.body.classList.add('printing-estimate');
 });
 window.addEventListener('afterprint',clearPrint);
 function download(){
  const body=projectText();
  const url=URL.createObjectURL(new Blob(['\ufeff'+body.join('\r\n')],{type:'text/plain;charset=utf-8'}));
  const a=document.createElement('a');a.href=url;a.download='MDP-project.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000);
 }
 function resolveProject(btn,{previous,saved}){
  show('Обновить проект в корзине?',
    '<p>В корзине уже есть другая версия этого проекта. При обновлении будут заменены только его товары и количества. Остальные покупки сохранятся.</p>'+
    '<p>Проект в корзине · <b>'+total(saved)+'</b><br>Текущая смета · <b>'+total(estimate.data.snapshot)+'</b></p>'+
    '<div class="actions">'+ctl('data-project-action="update"','Обновить проект в корзине','primary')+
    ctl('data-project-action="copy"','Добавить копию','secondary')+ctl('data-close','Отмена','simple')+'</div>'+
    '<p class="muted">Если добавить копию, в корзине останутся обе версии.</p>'+
    '<details><summary>Предыдущий состав · '+saved.items.length+'</summary>'+saved.items.map(details).join('')+'</details>');
  modal.querySelectorAll('[data-project-action]').forEach(el=>{
   el.onclick=()=>transfer(btn,{previous,action:el.dataset.projectAction});
  });
 }
 async function transfer(btn,decision=null){
  if(busy||!estimate||estimate.id!==s.id)return;
  if(localStorage.getItem(key)!==version)return notify('Проект изменился в другой вкладке. Обновите страницу.');
  busy=true;btn.disabled=true;btn.textContent='Сверяем состав…';
  try{
    const outcome=await api.transfer(estimate.lines,estimate.id,estimate.data.snapshot,{
      current:()=>localStorage.getItem(key)===version,decision,notes:s.notes
    });
    if(outcome.conflict)return resolveProject(btn,outcome.conflict);
    if(decision)modal.close();
    MDPCart.open();
  }catch(e){report(e)}
  finally{busy=false;btn.disabled=false;btn.innerHTML='В корзину '+next}
 }
 function render(){
  const token=++rev;estimate=null;host.classList.toggle('rooms',step===0);
  art.innerHTML=[roomPage,doorPage,extrasPage,estimatePage][step]()+'<div id="failure" class="wrap warning" role="alert" hidden></div>'+footer();
  if(step===0)roomStage();
  if(step===1)s.picks.forEach((_,i)=>compareDoors(i,token));
  if(step===2){$('#picked').innerHTML=extraRows();s.extras.forEach(priceExtra)}
  if(step===3){
   priceEstimate(token);
   $('.notes textarea',art).oninput=e=>{try{save(o=>o.notes=e.target.value,false)}catch(err){report(err)}};
  }
 }
 art.addEventListener('click',e=>{
   const el=e.target.closest('button');if(!el||busy)return;
   const d=el.dataset;
   try{
    if('step'in d)go(+d.step);
    if('room'in d||'by'in d){active='room'in d?+d.room:(active+Number(d.by)+s.rooms.length)%s.rooms.length;roomStage()}
    if('editroom'in d||'newroom'in d)roomEdit('editroom'in d?+d.editroom:s.rooms.length);
    if('retry'in d)compareDoors(+d.retry,rev);
    if('pick'in d){save(o=>o.rooms.forEach(r=>{if(!r.paused)r.model=o.picks[+d.pick]}));render();notify('Комплекты добавлены в смету')}
    if('replace'in d){
      const i=+d.replace;choose([inside[i]],inside[i],k=>{
       try{save(o=>o.picks[i]=k,false);modal.close();render();notify('Для добавления в смету нажмите «Выбрать».')}catch(err){report(err)}
      });
    }
    if('zoom'in d){const x=byKey.get(s.picks[+d.zoom]);show(x.title,'<div class="preview zoom">'+photo(x.key)+'</div>')}
    if('assign'in d){
      const i=+d.assign,r=s.rooms[i];
      choose(inside,group(r.model)||'albero',async k=>{
        try{await api.preview([lineFor(k,[r])]);save(o=>o.rooms[i].model=k);modal.close();render()}catch(err){report(err)}
      },r.name);
    }
    if('change'in d)editExtra(group(s.extras[+d.change].line.key),+d.change);
    if('add'in d)editExtra(d.add,-1);
    if('copy'in d||'pause'in d||'delete'in d||'clear'in d){
      save(o=>{
       if('copy'in d)o.extras.push(structuredClone(o.extras[+d.copy]));
       if('pause'in d)o.extras[+d.pause].paused=!o.extras[+d.pause].paused;
       if('delete'in d)o.extras.splice(+d.delete,1);
       if('clear'in d)o.rooms.forEach(r=>{if(!r.paused&&r.model===d.clear)r.model=''});
      });render();
    }
    if('total'in d)$('#summary').scrollIntoView({block:'start'});
    if('transfer'in d)transfer(el);
    if('txt'in d)download();
    if('print'in d){
      const closed=[...art.querySelectorAll('details:not([open])')];closed.forEach(x=>x.open=true);
      window.print();closed.forEach(x=>x.open=false);
    }
    if('reset'in d){
      show('Начать новый проект?','<p>Черновик будет заменён. Товары в корзине сохранятся.</p><div class="actions">'+ctl('data-close','Отмена','secondary')+ctl('id="confirmReset"','Новый проект','primary')+'</div>');
      $('#confirmReset').onclick=()=>{try{save(o=>Object.assign(o,defaults()));active=0;modal.close();go(0)}catch(err){report(err)}};
    }
   }catch(err){report(err)}
 });
 function fromUrl(){step=Math.max(0,hashes.indexOf(location.hash.slice(1)));render()}
 window.addEventListener('popstate',()=>{if(s){modal.close();fromUrl()}});
 window.addEventListener('storage',e=>{if(e.key===key&&e.newValue!==version)notify('Проект изменён в другой вкладке. Обновите страницу.')});
 projectRefresh53=()=>{if(s)render()};
 init(async()=>{
   version=localStorage.getItem(key);s=version?JSON.parse(version):defaults();
   if(!validate(s))throw Error('В черновике есть позиции из другой сборки. Откройте исходную версию.');
   if(!version)save(()=>{},false);
   const incoming=sessionStorage.getItem('r3-add');
   if(incoming){const line=JSON.parse(incoming);await api.preview([line]);save(o=>o.extras.push({line,paused:false}));sessionStorage.removeItem('r3-add');notify('Входная дверь добавлена в проект')}
   fromUrl();
 });
})();

}else{
'use strict';
(()=>{
 const path=location.pathname.replace(/\/$/,'').slice(1),query=new URLSearchParams(location.search);
 const ready='vhodnye-dveri',brand=ext.includes(path)?path:ready;
 const cards=featured.map(key=>({key}));let at=1;
 function restore(){
   try{
    const previous=JSON.parse(sessionStorage.getItem('r3-entry-compare'));
    for(let i=0;i<3;i++)if(byKey.get(previous?.[i]?.key)?.group===ext[i]&&previous[i].line?.key===previous[i].key)cards[i]=previous[i];
   }catch{}
 }
 function remember(){
   try{
    const missing=missing53(),key='r3-entry-compare';
    let prev;
    try{if(missing.size)prev=JSON.parse(sessionStorage.getItem(key))}catch{}
    // Never overwrite a saved selection with a default during partial recovery.
    const snapshot=cards.map((c,i)=>missing.has(ext[i])&&prev?.[i]?.line?.key===prev?.[i]?.key&&prev?.[i]?.key?.startsWith(ext[i]+':')?prev[i]:c);
    sessionStorage.setItem(key,JSON.stringify(snapshot));
   }catch{}
 }
 function accept(i,line){cards[i]={key:line.key,line};remember();at=i;$('#comparison').innerHTML=compare();stage();prices();notify('Комплектация обновлена в сравнении.')}
 const filter=['flat','home'].includes(query.get('collection'))?query.get('collection'):'';
 const detail=t=>parts(t)+(t[1]==='VANDRAFT'?' · наружная панель':'');
 const title=i=>cards[i].key===featured[i]?detail(views[0][i]):byKey.get(cards[i].key).title.split(' — ').pop();
 const types='<div class="types">'+['В квартиру','В частный дом'].map((q,i)=>navigate(entryURL+'?collection='+['flat','home'][i]+'#entrance-catalog',smallIcon(i)+q,'selectType')).join('')+'</div>';
 function stage(){
  $('.stage').innerHTML=plate(cards[at].key,at,'large')+(byKey.has(cards[at].key)?caption(labels[ext[at]],title(at),'data-open="'+at+'"'):navigate('/'+ext[at],labels[ext[at]]+' · Открыть раздел','caption'));
  $('.bar .paging').outerHTML=navGroup(at,3);
  art.querySelectorAll('[data-hero]').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===at)));
 }
 function compare(){
  return '<div class="compare wrap">'+cards.map((c,i)=>!byKey.has(c.key)?'<article class="exhibit"><div class="signature">'+navigate('/'+ext[i],labels[ext[i]]+' '+mark)+'</div><p id="amount'+i+'">Временно недоступно</p></article>':'<article class="exhibit">'+ctl('data-hero="'+i+'" aria-pressed="'+(i===at)+'" aria-label="Показать крупно '+labels[ext[i]]+'"',plate(c.key,i)+'<span class="rank">'+num(i)+'</span>','exPhoto')+
    '<div class="signature">'+navigate('/'+ext[i],labels[ext[i]]+' '+mark)+'<span class="desc">'+esc(title(i))+'</span></div><div class="cmpSum" id="amount'+i+'">Сверяем…</div>'+
    '<div class="cardLinks">'+ctl('data-open="'+i+'"','Комплектация','secondary')+ctl('data-replace="'+i+'"','Сменить модель','simple')+'</div></article>').join('')+'</div>';
 }
 function prices(){
  cards.forEach(async(c,i)=>{
   const node=$('#amount'+i);
   if(!byKey.has(c.key)){node.textContent='Временно недоступно';return}
   try{
    if(!c.line)c.line=await defaultLine(c.key);
    const data=await api.preview([c.line]);remember();
    node.innerHTML='<strong>'+total(data.snapshot)+'</strong>'+warning(data)+'<details><summary>Состав и размеры</summary>'+data.snapshot.items.map(x=>'<p>'+esc(x.quantity)+' '+esc(x.unit)+' · '+esc(x.dimensions)+'</p><p>'+esc(x.details||x.title)+'</p>').join('')+'</details>' ;
   }catch(e){node.innerHTML=ctl('data-refresh','Повторить расчёт','simple')}
  });
 }
 function configureEntry(key,options,back){
   configure(key,{direct:true,line:{key,options},back});
 }
 async function deep(key){
  if(!byKey.has(key))return notify('Артикул не найден. Проверьте ссылку или выберите модель.');
  const options={};
  for(let pass=0;pass<2;pass++){
    for(const f of await api.describe(key,options)){
     const val=query.get(f.name);
     if(f.type==='check')options[f.name]=query.getAll('extras').includes(f.name)||['1','true'].includes(val)||f.value;
     else if(val===null)options[f.name]=f.value;
     else if(f.type==='number')options[f.name]=Number(val);
     else options[f.name]=f.choices.find(x=>String(x.value)===val)?.value??f.value;
    }
  }
  configureEntry(key,options);
 }
 function draw(){
  restore();const branded=brand!==ready;
  const intro=branded?'<div class="shell compact"><nav class="crumb">'+navigate(entryURL,'Входные двери')+' / '+labels[brand]+'</nav><h1>Входные двери '+labels[brand]+'</h1></div>':
    '<section class="feature"><div class="text"><div class="crumb">'+navigate('/','Главная')+'<b>/</b>Каталог<a class="toProject" href="/dveri-na-kvartiru">Проект квартиры '+mark+'</a></div><h1>Входные двери</h1>'+types+'</div><div class="stage"></div></section>'+
    '<div class="bar"><h2>Сравните фабрики</h2>'+navGroup(at,3)+'</div><section id="comparison">'+compare()+'</section>'+
    '<p class="wrap help">Суммы рассчитаны для выбранных моделей в их комплектациях. Нажмите на фото, чтобы рассмотреть дверь. Название фабрики откроет весь её каталог.</p>';
  const list=db.filter(x=>x.group===brand&&(!filter||branded||x.key.includes('-'+filter+'-')));
  art.innerHTML=intro+'<section class="wrap listing" id="entrance-catalog"><div class="split"><h2>'+(branded?'Модели фабрики':'Готовые двери')+'</h2><nav class="tabs">'+
   (branded?ext.map(g=>navigate('/'+g,labels[g],g===brand?'active':'')).join(''):['Все','В квартиру','В частный дом'].map((v,i)=>{const s=['','flat','home'][i];return navigate(entryURL+(s?'?collection='+s:'')+'#entrance-catalog',v,s===filter?'active':'')}).join(''))+
   '</nav></div><div id="catalog"></div></section>'+footer();
  if(branded){
    if(!document.querySelector('meta[name=description]'))document.title='Входные двери '+labels[brand]+' · Магазин дверей и пола';
    
  }else{if(!byKey.has(cards[at].key))at=Math.max(0,cards.findIndex(c=>byKey.has(c.key)));stage();prices()}
  searchList($('#catalog'),list,k=>configureEntry(k,{}));
 $('#catalog .search').insertAdjacentHTML('beforeend','<a class="mdp-filter-link" href="?catalog=classic#fp-filters">Фильтры и комплектации →</a>');
  const input=$('#catalog input[type=search]'),link=$('#catalog .mdp-filter-link');
  const toFilters=()=>{const params=new URLSearchParams({catalog:'classic'});
   if(input.value.trim())params.set('q',input.value.trim());link.href='?'+params+'#fp-filters'};
  input.addEventListener('input',toFilters);toFilters();
  if(query.has('item'))deep(brand+':'+query.get('item')).catch(report);
  else if(filter||location.hash==='#entrance-catalog')requestAnimationFrame(()=>$('#entrance-catalog').scrollIntoView());
 }
 art.addEventListener('click',e=>{
  const el=e.target.closest('button');if(!el)return;
  const d=el.dataset;
  if('hero'in d||'by'in d){
   at='hero'in d?+d.hero:(at+Number(d.by)+3)%3;stage();
   if('hero'in d)window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  }
  if('open'in d){
    const i=+d.open,c=cards[i];
    configure(c.key,{direct:true,line:c.line,onCompare:v=>accept(i,v),back:()=>choose([ext[i]],ext[i],k=>change(i,k))});
  }
  if('replace'in d){const i=+d.replace;choose([ext[i]],ext[i],k=>change(i,k))}
  if('refresh'in d)prices();
 });
 function change(i,key){
   cards[i]={key};remember();at=i;modal.close();$('#comparison').innerHTML=compare();stage();prices();
 }
 init(draw);
})();

}
host.dataset.started="yes";
});
