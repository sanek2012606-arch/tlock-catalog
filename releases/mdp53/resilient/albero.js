'use strict';
MDP2.register("albero",async(api,target)=>{
const [products]=await api.rows([["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/catalogs/albero/products.json","5zZmlBcaRLkHiJtulEfuU4fu/rvm8RKGcCHcE90QLiw="]]);
;!function() {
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
;
;/* ALBERO и UTDOORS. Узлы графа выбора — только артикулы текущего каталога. */
(()=>{
 'use strict';
 const cap=s=>s.slice(0,1).toUpperCase()+s.slice(1);
 const title=s=>s.replace(/ё/g,'е').toLowerCase();
 const alberoName=name=>{
   const match=name.match(/^((?:Под покраску|Стиль Нео \d+|\S+(?: (?:\d+(?: Pro)?|[AGM]|Альфа|Бета))?)) (.+)$/);
   return match?{model:match[1],finish:match[2]}:{model:name,finish:''};
 };
 function albero(p){
   let {model,finish}=alberoName(p.n);
   let color=finish,design='',kind='';
   if(p.c==='Скрытые двери'){
     if(/^Reverse /.test(finish))model+=' Reverse';
     color='Под покраску';
     design=cap(finish.replace(/^(?:Reverse )?с /,'').replace(/ой кромкой$/,'ая кромка'));
   }else if(/^ПГ |^Глухая /.test(finish)){
     const composite=finish.endsWith(' кромка композит');
     color=finish.replace(/^(ПГ|Глухая) /,'').replace(/ кромка композит$/,'');
     kind='solid';
     design='Глухое'+(composite?' · кромка композит':'');
   }else{
     const enamel=finish.match(/^(?:(.+?) )?(эмаль .+)$/i);
     const glass=finish.match(/^(?:ПО )?(чёрное\/белое стекло|стекло|мателюкс|зеркало|ромб|квадро|галерея|гранд|лорд|рубин) (.+)$/i);
     let insert='';
     if(enamel){insert=enamel[1]||'';color=enamel[2]}
     else if(glass){insert=glass[1];color=glass[2]}
     if(/^зеркало$/i.test(insert)){
       design='Зеркало';kind='mirror';
     }else if(/^(?:бел|ч[её]рн)(?:ое|ая)$/i.test(insert)){
       // Точное наименование материала вставки в исходном каталоге не указано.
       design=insert.startsWith('б')?'Белая вставка':'Чёрная вставка';
     }else if(insert){
       const glassName=insert.replace(/^стекло\s*/i,'');
       design=glassName.includes('стекло')?cap(glassName):'Стекло'+(glassName?' · '+cap(glassName):'');
       kind='glass';
     }else if(['Классика','Классика в багете','Стиль','Неоклассика'].includes(p.c)){
       design='Глухое';kind='solid';
     }
   }
   return {model,series:p.c,color:cap(color),design,kind,id:p.key,sku:'ALB-'+p.key.toUpperCase(),image:p.i,price:p.p};
 }
 function utdoors(p){
   const raw=p.design;
   const solid=raw==='Без стекла',glass=/стекло|сатинат|лакобель|остекление/i.test(raw);
   const design=solid?'Глухое':glass&&!/стекло|остекление/i.test(raw)?'Стекло · '+raw:raw;
   return {model:p.model,series:p.c,color:p.color||p.coat,design,kind:solid?'solid':glass?'glass':'',
     id:p.id,sku:'UTD-'+p.id.toUpperCase(),image:p.i,price:p.p};
 }
 function index(products,brand){
   const byId=new Map(),families=new Map();
   for(const p of products){
     const v=brand==='albero'?albero(p):utdoors(p);
     const group=JSON.stringify([v.series,v.model]);
     if(byId.has(v.id)||!v.id||!v.model||!v.color)throw Error('Неполные данные варианта');
     if(!families.has(group))families.set(group,new Map());
     const colors=families.get(group);
     if(!colors.has(v.color))colors.set(v.color,[]);
     colors.get(v.color).push(v);
     byId.set(v.id,{...v,group});
   }
   function options(id){
     const v=byId.get(id),colors=families.get(v.group);
     const choices=Array.from(colors.values(),list=>
       list.find(x=>x.id===id)||list.find(x=>x.design===v.design)
       ||list.find(x=>v.kind&&x.kind===v.kind)||list.find(x=>x.kind==='solid')||list[0]);
     return {colors:choices,designs:colors.get(v.color)};
   }
   function similar(id){
     const v=byId.get(id),best=new Map();
     for(const x of byId.values()){
       if(x.group===v.group||x.series!==v.series)continue;
       const score=4*Number(title(x.color)===title(v.color))+2*Number(x.design===v.design)+Number(x.kind===v.kind);
       if(!best.has(x.group)||best.get(x.group).score<score)best.set(x.group,{x,score});
     }
     return Array.from(best.values()).sort((a,b)=>b.score-a.score).slice(0,3).map(o=>o.x);
   }
   return {byId,options,similar};
 }
 function node(tag,cls,text=''){
   const el=document.createElement(tag);
   el.className=cls;el.textContent=text;return el;
 }
 function mount({root,brand,products,open,toggle,has,format,url}){
   const catalog=index(products,brand);
   const choiceBox=root.querySelector('.io-options'),fav=root.querySelector('.io-like');
   const code=root.querySelector('.io-code'),related=root.querySelector('.io-other');
   const idAttr=brand==='albero'?'key':'id';
   let current;
   function sync(){
     if(!current)return;
     const yes=has(current.id);
     fav.setAttribute('aria-pressed',String(yes));
     fav.setAttribute('aria-label',(yes?'Удалить из избранного':'В избранное')+' · '+current.model+' · '+current.color+' · '+current.sku);
   }
   fav.onclick=()=>{toggle(current.id);sync()};
   function image(x){
     const img=node('img','');img.alt='';img.loading='lazy';img.decoding='async';
     const small=/^https:\/\/static\.tildacdn\.com\/.+\.jpg$/.test(x.image)
       ?x.image.replace('static.tildacdn','thumb.tildacdn').replace(/\/([^/]+\.jpg)$/i,'/-/format/webp/$1.webp')
       :x.image;
     img.onerror=()=>{if(img.src!==x.image)img.src=x.image;else img.hidden=true};
     img.src=small;return img;
   }
   function button(x,kind,label){
     const b=node('button','io-choice');
     b.type='button';b.dataset.pick=kind;b.dataset.variant=x.id;
     b.setAttribute('aria-pressed',String(x.id===current.id));
     if(kind==='color')b.append(image(x));
     b.append(node('span','',label));
     b.onclick=()=>{
       if(current.id===x.id)return;
       const changed=kind==='color'&&x.design!==current.design;
       open(x.id,true);
       if(changed)code.textContent+=' · '+(x.design||'Исполнение по фото');
     };
     return b;
   }
   function group(text,buttons){
     const list=node('div','io-choices');
     list.setAttribute('role','group');list.setAttribute('aria-label',text);
     list.append(...buttons);
     choiceBox.append(node('p','io-legend',text),list);
   }
   function update(id){
     const focus=choiceBox.contains(document.activeElement)?document.activeElement.dataset.pick:'';
     current=catalog.byId.get(id);
     const {colors,designs}=catalog.options(id);
     code.textContent='Артикул магазина · '+current.sku;
     fav.dataset[idAttr]=id;sync();
     choiceBox.replaceChildren();
     group('Цвет полотна',colors.map(x=>button(x,'color',x.color)));
     if(designs.some(x=>x.design))group('Исполнение',designs.map(x=>button(x,'design',x.design||'Как на фото')));
     if(focus)choiceBox.querySelector('[data-pick="'+focus+'"][aria-pressed=true]')?.focus({preventScroll:true});
     const hits=catalog.similar(id);
     related.hidden=!hits.length;
     related.replaceChildren();
     if(hits.length){
       related.append(node('p','io-legend','Похожие двери'));
       for(const x of hits){
         const a=node('a','io-more');
         a.href=url(x.id);a.dataset.other=x.id;
         a.append(image(x));
         const name=node('span','',x.model);
         name.append(node('small','',[x.color,x.design].filter(Boolean).join(' · ')));
         a.append(name,node('b','',format(x.price)));
         a.onclick=e=>{
           if(e.ctrlKey||e.shiftKey||e.altKey||e.metaKey||e.button)return;
           e.preventDefault();open(x.id,false);
         };
         related.append(a);
       }
     }
   }
   return {sync,update};
 }
 window.MDPInteriorOptions=Object.freeze({mount,index,alberoName});
})();
;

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
    // Скрытая система подбирается отдельно. Стоимость полотна не является ценой комплекта.
    function manualItem(quote) {
        const rows=quote.doors;
        if(!A.hidden || quote.ok || !rows.length || rows.length>12 ||
          !rows.every(row=>row.valid && row.code==='hidden')) return null;
        const sku='ALB-'+L.key.toUpperCase(), key='albero:'+sku;
        const doors=rows.map(({w,wall})=>({w:String(w),wall,custom:false}));
        const options={'Проёмы':rows.map((row,i)=>'№'+(i+1)+' · '+row.w+'×'+row.h+' мм · стена '+row.wall+' мм').join(' | '),
          'Уточнить':quote.error};
        if(verifyFactory(L.key)) options['Сверить перед заказом']='Фабрика и скрытая система по артикулу ALB-'+L.key.toUpperCase();
        if(s.value.trim()) options['Комментарий']=s.value.trim();
        return {id:key+'-request', sku, title:'ALBERO · '+(L.n.includes(L.c)?L.n:L.c+' · '+L.n),
          category:'Межкомнатные двери',unit:'компл.',quantity:1,price:0,pricePending:true,
          image:L.i,options,description:quote.summary,selection:{key,options:{doors}}};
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
        t("[data-buy]").innerHTML = (e.ok || manualItem(e)) ? o("bag") + "В корзину" : "Уточнить";
        const i = e.doors[0], f = i.custom ? null : A.prices[i.w];
        t(".ax-cost b").textContent = k(f), t(".ax-cost span").textContent = f ? "за полотно " + i.w / 10 + " × 200 см" : "нестандартный размер";
    }
    const verifyFactory=id=>['eaf527a3','f79afd7a','90635235','31a5fa6e'].includes(id);
    function Y(e,change=false) {
        const previous=change?[A.box[d.value]?.label,A.casing[u.value]?.label]:[];
        L = e, A = window.AlberoCalc.info(e), U(t("#al-modal-img"), e), t("#al-modal-name").textContent = e.n, 
        t("#al-modal-cat").textContent = "ALBERO · " + e.c, t("#al-modal-status").textContent = e.s + (e.lead ? " · ориентир " + e.lead : ""), 
        t("#al-modal-desc").textContent = (verifyFactory(e.key)?'ALBERO · ALB-'+e.key.toUpperCase()+'. Фотография также встречается у UTDOORS. Уточните фабрику и скрытую систему по полному артикулу. ':'')+N(e), J(d, A.box), J(u, A.casing), t(".ax-trim").hidden = A.hidden, 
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
        const message = brief + (verifyFactory(product.key)?'\nПодтвердите, пожалуйста, фабрику и систему по указанному артикулу.':'') + (summary ? "\n\n" + summary : "\nПодскажите, пожалуйста, цену и срок поставки.");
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
        W();
        if (!c.open) return;
        const item=R.ok ? R.cartItem : manualItem(R);
        if (item) if (window.MDPCart?.add) {
            try {
                if(window.MDPCart.add(item)===false) throw new Error("MDPCart");
            } catch {
                return void B("Не удалось добавить. Скопируйте расчёт и напишите Александру.", c);
            }
            c.close(), window.MDPCart.open ? window.MDPCart.open() : B("Комплект в корзине");
        } else B("Корзина недоступна. Скопируйте расчёт или напишите Александру.", c); else Q();
    };
    X();
  })();
 }

async function start(){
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
const root=api.mount(target,"<div id=\"albero\" class=\"alx\">\n<svg style=\"position:absolute;width:0;height:0\" aria-hidden=\"true\"><symbol viewBox=\"0 0 24 24\" id=\"axi-chat\"><path d=\"M19 3a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-6 4V5a2 2 0 0 1 2-2ZM8 9h8m-8 4h5\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"axi-phone\"><path d=\"M7.5 3h-3A1.5 1.5 0 0 0 3 4.7 18 18 0 0 0 19.3 21a1.5 1.5 0 0 0 1.7-1.5v-3L16 14l-2.1 2.1A15 15 0 0 1 8 10.2L10 8 7.5 3Z\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"axi-down\"><path d=\"M12 4v16m7-7-7 7-7-7\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"axi-go\"><path d=\"M5 19 19 5M5 5h14v14\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"axi-close\"><path d=\"M5 5l14 14M19 5 5 19\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"axi-copy\"><path d=\"M9 9h12v12H9zM5 15H3V3h12v2\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"axi-bag\"><path d=\"M4 8h16l1 13H3L4 8Zm4 2V6a4 4 0 0 1 8 0v4\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"axi-link\"><path d=\"M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2m3 6a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"axi-heart\"><path d=\"M12 21 3.8 13A6 6 0 1 1 12 4.8 6 6 0 1 1 20.2 13Z\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"axi-plus\"><path d=\"M12 4v16M4 12h16\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"axi-trash\"><path d=\"M3 6h18M6 6l1 15h10l1-15M9 6V3h6v3m-5 5v5m4-5v5\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"axi-zoom\"><path d=\"M4 10V4h6m4 0h6v6m-16 4v6h6m4 0h6v-6\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"axi-next\"><path d=\"M4 12h16m-7-7 7 7-7 7\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"axi-search\"><path d=\"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6\"/></symbol></svg><a class=\"ax-hero\"></a>\n<section id=\"al-catalog\" class=\"ax-wrap\" aria-labelledby=\"ax-title\">\n<div class=\"ax-top\"><div><p class=\"ax-k\">Межкомнатные двери</p><h2 id=\"ax-title\">Каталог ALBERO</h2></div>\n<nav aria-label=\"Производители дверей\"><a aria-current=\"page\" href=\"#al-catalog\">ALBERO</a><a href=\"https://magazin-dveri-i-pola.ru/utdoors\">UTDOORS <svg aria-hidden=\"true\"><use href=\"#axi-go\"></use></svg></a><a href=\"https://magazin-dveri-i-pola.ru/vfd\">ВФД <svg aria-hidden=\"true\"><use href=\"#axi-go\"></use></svg></a></nav></div>\n<div class=\"ax-tools\">\n<label class=\"ax-search\"><svg aria-hidden=\"true\"><use href=\"#axi-search\"></use></svg><input id=\"al-search\" aria-label=\"Поиск по названию, цвету или покрытию\" type=\"search\" placeholder=\"Модель или цвет\" autocomplete=\"off\"></label>\n<select id=\"al-filters\" aria-label=\"Коллекция\"><option value=\"\">Коллекция</option></select>\n<select id=\"al-model\" aria-label=\"Модель\"><option value=\"\">Модель</option></select>\n<select id=\"al-finish\" aria-label=\"Исполнение\"><option value=\"\">Исполнение</option></select>\n<select id=\"al-status\" aria-label=\"Наличие\"><option value=\"\">Наличие</option><option>В наличии</option><option>Под заказ</option></select>\n<button class=\"ax-saved\" aria-pressed=\"false\" aria-label=\"Избранное\" title=\"Избранное\"><svg aria-hidden=\"true\"><use href=\"#axi-heart\"></use></svg><span>0</span></button>\n</div>\n<div class=\"ax-meta\"><div><span id=\"al-count\" role=\"status\">Загружаем каталог…</span></div>\n<button class=\"ax-quiet ax-reset\" hidden>Сбросить <svg aria-hidden=\"true\"><use href=\"#axi-close\"></use></svg></button>\n<select id=\"al-sort\" aria-label=\"Сортировка\"><option value=\"\">Рекомендуем</option><option value=\"cheap\">Сначала дешевле</option><option value=\"expensive\">Сначала дороже</option><option value=\"name\">По названию</option></select></div>\n<p id=\"al-applied\" hidden></p><div id=\"al-grid\"></div>\n<div class=\"ax-tail\" hidden><div class=\"al-page\"><button class=\"ax-btn ax-dark\" id=\"al-prev\" aria-label=\"Предыдущая страница\"><svg aria-hidden=\"true\"><use href=\"#axi-next\"></use></svg></button><select aria-label=\"Страница каталога\" id=\"al-page\"></select><button class=\"ax-btn ax-dark\" id=\"al-next\" aria-label=\"Следующая страница\"><svg aria-hidden=\"true\"><use href=\"#axi-next\"></use></svg></button></div><a class=\"ax-quiet\" href=\"#al-catalog\">К фильтрам <svg aria-hidden=\"true\"><use href=\"#axi-down\"></use></svg></a></div>\n<noscript>Для просмотра каталога включите JavaScript или <a href=\"tel:+79168371959\">позвоните Александру</a>.</noscript>\n</section>\n<dialog id=\"al-modal\" aria-labelledby=\"al-modal-name\">\n<button class=\"ax-x\" aria-label=\"Закрыть карточку\" autofocus data-exit><svg aria-hidden=\"true\"><use href=\"#axi-close\"></use></svg></button>\n<div class=\"al-pin\"><button type=\"button\" class=\"al-peek\" aria-label=\"Увеличить фотографию\" hidden><img alt=\"\"><span><b></b><small></small></span><svg aria-hidden=\"true\"><use href=\"#axi-zoom\"></use></svg></button></div>\n<div class=\"ax-sheet\"><div class=\"ax-summary\">\n<button class=\"ax-photo\" aria-label=\"Увеличить фотографию\"><img id=\"al-modal-img\" alt=\"\"><i><svg aria-hidden=\"true\"><use href=\"#axi-zoom\"></use></svg></i></button>\n<div class=\"ax-info\"><p id=\"al-modal-cat\" class=\"ax-k\"></p><h2 id=\"al-modal-name\"></h2>\n<p id=\"al-modal-status\"></p><div class=\"ax-cost\"><b></b> <span>за полотно</span></div><div class=\"io-line\"><span class=\"io-code\" id=\"al-code\" aria-live=\"polite\"></span><button type=\"button\" class=\"io-like\" id=\"al-like\" title=\"Избранное\"><svg aria-hidden=\"true\"><use href=\"#axi-heart\"></use></svg></button></div>\n<div class=\"io-options\" id=\"al-options\"></div>\n<p id=\"al-modal-desc\"></p>\n<div class=\"ax-inline\"><button class=\"ax-quiet\" data-share><svg aria-hidden=\"true\"><use href=\"#axi-link\"></use></svg> Ссылка</button><a class=\"ax-quiet\" href=\"tel:+79168371959\"><svg aria-hidden=\"true\"><use href=\"#axi-phone\"></use></svg> Позвонить</a><button class=\"ax-quiet\" data-talk><svg aria-hidden=\"true\"><use href=\"#axi-chat\"></use></svg> Написать</button></div></div>\n</div>\n<section id=\"al-door-calc\"><h3>Расчёт комплекта</h3>\n<p class=\"ax-guide\">Выберите ширину полотна и укажите толщину стены для каждого проёма. Высота полотна — 200 см.</p>\n<div id=\"ax-doors\"></div>\n<button class=\"ax-btn ax-more\" data-add><svg aria-hidden=\"true\"><use href=\"#axi-plus\"></use></svg> Добавить проём</button>\n<div class=\"ax-trim\">\n<label>Коробка<select id=\"ax-box\"></select><small></small></label>\n<label>Наличник<select id=\"ax-case\"></select><small></small></label>\n<p class=\"ax-sub\">Цена указана за одну планку. При расчёте учитываем остатки от других проёмов и пропил 3 мм.</p></div>\n<div class=\"ax-lines\"></div><p class=\"ax-warning\" role=\"status\" hidden></p>\n<details class=\"ax-comment\"><summary>Комментарий к расчёту</summary><textarea id=\"ax-note\" placeholder=\"Размеры, цвет или пожелания по заказу\" aria-label=\"Комментарий к расчёту\" maxlength=\"500\"></textarea></details>\n<p class=\"ax-sub\">Фурнитуру, доставку и монтаж рассчитаем отдельно.</p>\n<div class=\"ax-inline\"><button class=\"ax-quiet\" data-copy><svg aria-hidden=\"true\"><use href=\"#axi-copy\"></use></svg> Скопировать</button><button class=\"ax-quiet\" data-talk><svg aria-hidden=\"true\"><use href=\"#axi-chat\"></use></svg> Обсудить</button><button class=\"ax-quiet\" data-cart><svg aria-hidden=\"true\"><use href=\"#axi-bag\"></use></svg> Корзина</button></div>\n<div class=\"io-other\" hidden></div>\n<div class=\"ax-buy\"><div aria-live=\"polite\"><small>Итого</small><strong></strong></div><button class=\"ax-btn ax-gold\" data-buy><svg aria-hidden=\"true\"><use href=\"#axi-bag\"></use></svg> В корзину</button></div>\n</section></div></dialog>\n<template id=\"ax-row\"><fieldset>\n<div class=\"ax-pair\"><b></b><button aria-label=\"Удалить дверь\" class=\"ax-quiet\" data-delete><svg aria-hidden=\"true\"><use href=\"#axi-trash\"></use></svg> Удалить</button></div>\n<div class=\"ax-fields\">\n<label>Ширина полотна<select data-field=\"w\"><option value=\"600\">60 см</option><option value=\"700\">70 см</option><option value=\"800\" selected>80 см</option><option value=\"900\">90 см</option></select></label>\n<label>Стена, мм<input type=\"number\" min=\"1\" max=\"1000\" inputmode=\"numeric\" step=\"1\" data-field=\"wall\" value=\"120\"></label>\n<label>Наличник<select data-field=\"sides\"><option value=\"2\">С двух сторон</option><option value=\"1\">С одной стороны</option><option value=\"0\">Без наличника</option></select></label>\n</div>\n<div class=\"ax-check\"><label><input type=\"checkbox\" data-field=\"custom\">Нестандартный размер</label><label><input type=\"checkbox\" data-field=\"noDobor\">Без добора</label></div>\n<div class=\"ax-hint\"></div></fieldset></template>\n<dialog id=\"ax-view\" aria-label=\"Увеличенное фото двери\"><button class=\"ax-x\" data-exit aria-label=\"Закрыть фото\" autofocus><svg aria-hidden=\"true\"><use href=\"#axi-close\"></use></svg></button><img alt=\"\"></dialog>\n<dialog class=\"al-dialog\" id=\"ax-contact\" aria-labelledby=\"ax-contact-name\"><div class=\"al-cap\">\n<button class=\"ax-x\" data-exit aria-label=\"Закрыть контакты\" autofocus><svg aria-hidden=\"true\"><use href=\"#axi-close\"></use></svg></button><h3 id=\"ax-contact-name\">Чат с Александром</h3></div><p class=\"ax-sub\"></p>\n<a id=\"ax-tg\" target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://t.me/Van_Aleksandr_Z\">Telegram <svg aria-hidden=\"true\"><use href=\"#axi-go\"></use></svg></a>\n<a id=\"ax-max\" target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://max.ru/u/f9LHodD0cOJnULMDpP8cQ94MxKoKKh0OWurhBWiEcGwXCg6Bmn4XB3pjXRQ\">MAX <svg aria-hidden=\"true\"><use href=\"#axi-go\"></use></svg></a>\n<a id=\"ax-vk\" target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://vk.ru/van.aleksandr\">ВКонтакте <svg aria-hidden=\"true\"><use href=\"#axi-go\"></use></svg></a>\n<a href=\"tel:+79168371959\">8 916 837-19-59 <svg aria-hidden=\"true\"><use href=\"#axi-phone\"></use></svg></a>\n<details><summary>Текст для сообщения</summary><textarea aria-label=\"Текст сообщения\" readonly></textarea></details>\n<button class=\"ax-btn ax-dark\" data-copy><svg aria-hidden=\"true\"><use href=\"#axi-copy\"></use></svg> Скопировать текст</button>\n</dialog>\n</div>\n<button id=\"albero-left-up\" type=\"button\" aria-label=\"Наверх\"> <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"> <path d=\"M12 19V5\"></path> <path d=\"M5 12l7-7 7 7\"></path> </svg></button>\n","@font-face{font-family: 'MDP AL';font-style: italic;font-weight: 500;font-display: swap;src: url(https://fonts.gstatic.com/s/playfairdisplay/v40/nuFRD-vYSZviVYUb_rj3ij__anPXDTnCjmHKM4nYO7KN_pqTbtY.ttf) format('truetype');}\n@font-face{font-family: 'MDP AL';font-style: normal;font-weight: 500;font-display: swap;src: url(https://fonts.gstatic.com/s/playfairdisplay/v40/nuFvD-vYSZviVYUb_rj3ij__anPXJzDwcbmjWBN2PKd3vUDQ.ttf) format('truetype');}\n#albero{--ink:#110e09;--muted:#665d52;--line:#ded5c7;--ivory:#fffbf4;--h:\"MDP AL\",Georgia,serif;--gold:#ffda8b;font:16px/1.45 Arial,\"DejaVu Sans\",sans-serif;color:var(--ink);background:var(--ivory);letter-spacing:normal;text-align:left;overflow-wrap:anywhere;-webkit-text-size-adjust:100%}\n.alx,.alx *{box-sizing:border-box}\n.alx [hidden],.alx dialog:not([open]){display:none!important}\n.alx :is(h1,h2,h3,p,fieldset){margin:0;padding:0;border:0}\n#albero :is(a,button){padding:0;background:none;color:inherit;text-decoration:none!important;touch-action:manipulation;cursor:pointer;border:none;font:inherit}\n.alx :is(input,textarea,select){background:white;font:inherit;color:var(--ink);min-width:0;width:100%;border:1px solid var(--line);border-radius:13px;height:46px;padding:0 12px}\n.alx textarea{min-height:100px;padding:12px;resize:vertical}\n.alx select{cursor:pointer;white-space:nowrap;text-overflow:ellipsis}\n.alx :focus-visible{outline:3px solid #a17228;outline-offset:3px}\n.alx svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round;flex:none;display:block}\n.alx .ax-sr{position:absolute;height:1px;width:1px;overflow:hidden;clip-path:inset(50%)}\n.alx .ax-hero{position:relative;display:block;height:clamp(485px,43vw,740px);background:#201710!important;overflow:hidden}\n.alx .ax-hero img{width:100%;height:100%;display:block;object-fit:cover;object-position:50% 49%}\n@media(min-width:1800px){.alx .ax-hero{height:39vw}\n}\n.alx .ax-hero:after{content:\"\";position:absolute;inset:0;background:linear-gradient(#0a07045c,transparent 28%,transparent 72%,#1009034f)}\n#albero :is(.ax-btn,.ax-quiet,.ax-saved,.ax-x,.ax-fav){display:inline-flex;align-items:center;justify-content:center;gap:10px;font:600 15px/1.25 Arial,\"DejaVu Sans\",sans-serif;min-height:44px;border-radius:60px}\n#albero .ax-btn{min-height:50px;padding:12px 22px;transition:filter .2s,transform .2s}\n#albero .ax-dark{color:white;background:var(--ink)}\n#albero .ax-gold{background:linear-gradient(115deg,#ffe6a1,#efbf65 78%,#f7d583);color:#110e09}\n#albero .ax-hero .ax-btn{position:absolute;z-index:1;bottom:10%;left:27%;transform:translateX(-50%);padding-inline:26px}\n.alx .ax-wrap{width:min(1216px,90%);margin:auto;padding:clamp(40px,4.6vw,72px) 0 64px;scroll-margin-top:calc(var(--mdp-header-height,86px) + 2px)}\n.alx :is(.ax-top,.ax-tools,.ax-meta,.ax-pair,.ax-buy,.ax-inline),.alx .ax-lines p{display:flex;align-items:center;justify-content:space-between;gap:12px}\n.alx .ax-k{display:flex;align-items:center;gap:10px;font:bold 11px/1.4 Arial,\"DejaVu Sans\",sans-serif;text-transform:uppercase;letter-spacing:.14em;color:#815614}\n.alx .ax-k:before{content:\"\";height:1px;width:32px;background:currentColor}\n.alx :is(h2,h3){font:500 clamp(40px,3.6vw,60px)/1.14 var(--h);letter-spacing:-.042em;margin-top:12px}\n.alx nav{display:flex;background:#f4ede0;padding:5px;border-radius:45px}\n#albero nav a{display:flex;align-items:center;justify-content:center;gap:6px;min-height:44px;border-radius:50px;font-weight:bold;font-size:13px;padding:8px 18px}\n#albero nav a[aria-current]{background:var(--ink);color:var(--gold)}\n.alx nav svg,.alx .ax-meta svg{width:15px;height:15px}\n.alx .ax-tools{display:grid;grid-template-columns:1.55fr 1.05fr 1fr 1.12fr 1.12fr auto;margin:32px 0 13px}\n.alx .ax-search{position:relative;display:block;min-width:0}\n.alx .ax-search svg{position:absolute;left:15px;top:15px;color:var(--muted)}\n.alx .ax-tools :is(select,input),#albero .ax-saved{height:50px;border-radius:32px;padding:0 15px;font-size:15px}\n#albero .ax-search input{padding-left:45px}\n#albero .ax-saved{border:1px solid var(--line);background:white;gap:7px;min-width:74px}\n#albero .ax-saved[aria-pressed=true]{color:var(--gold);background:var(--ink)}\n.alx .ax-meta{min-height:44px;margin-bottom:12px;color:var(--muted);font-size:14px}\n#albero .ax-quiet{font-size:14px;color:#76490b;gap:6px}\n.alx #al-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:36px 20px}\n.alx article{position:relative;display:flex;flex-direction:column;min-width:0}\n#albero .ax-tile{position:relative;display:flex;flex-direction:column;text-align:left;flex:1;width:100%;border-radius:22px}\n.alx :is(.ax-stage,.ax-photo){display:grid;place-items:center;position:relative;isolation:isolate;overflow:hidden;width:100%;border-radius:22px;aspect-ratio:1/1.2;background:radial-gradient(ellipse at 42% 45%,#fffdfa,#eee7da 95%)!important}\n.alx .ax-stage img,.alx .ax-photo img{width:88%;height:83%;object-fit:contain;position:absolute;bottom:6%;mix-blend-mode:multiply;filter:drop-shadow(7px 8px 7px #3b240f25);transition:transform .32s ease}\n.alx .ax-stock{display:flex;align-items:center;gap:6px;font-size:12px;color:#503914;position:absolute;top:14px;left:15px}\n.alx .ax-stock:before{content:\"\";border-radius:50%;width:7px;height:7px;background:#a17638}\n.alx .ax-now:before{background:#408055}\n#albero .ax-fav{position:absolute;right:7px;top:4px;width:44px;background:#fffdf6de;color:#67461a}\n.alx [aria-pressed=true] svg{fill:currentColor}\n.alx .ax-series{color:#875812;font:bold 10px/1.4 Arial,\"DejaVu Sans\",sans-serif;letter-spacing:.14em;text-transform:uppercase;margin-top:18px}\n.alx .ax-name{font:500 clamp(17px,1.22vw,20px)/1.32 Arial,\"DejaVu Sans\",sans-serif;margin:6px 0 12px;text-wrap:pretty}\n.alx .ax-price{font-size:20px;font-weight:700;letter-spacing:-.025em;margin-top:auto}\n.alx .ax-cta{margin-top:14px;border:1px solid #c8ae81;display:flex;align-items:center;justify-content:center;gap:12px;min-height:46px;border-radius:60px;width:100%;font-size:14px;font-weight:600;transition:background .18s}\n.alx .ax-cta svg{width:17px}\n.alx .ax-empty{grid-column:1/-1;text-align:center;padding:56px 10px;font-size:18px}\n.alx .ax-tail{margin-top:40px;display:grid;justify-items:center;gap:10px;font-size:14px;color:var(--muted)}\n.alx .ax-tail a svg{transform:rotate(180deg)}\n#albero-left-up{width:42px!important;height:52px!important;border-radius:0 40px 40px 0!important;background:#100e09!important;z-index:3000!important}\nhtml:has(#albero dialog[open]){overflow:hidden!important}\n.alx dialog{position:fixed;inset:0;margin:auto;padding:0;max-width:none;max-height:92vh;max-height:92dvh;border:0;background:var(--ivory);color:inherit;border-radius:28px;overscroll-behavior:contain}\n.alx dialog::backdrop{background:#090704c7;backdrop-filter:blur(5px)}\n#albero .ax-x{position:absolute;right:12px;top:12px;z-index:4;width:44px;background:#120d08;color:white;box-shadow:0 2px 14px #0002}\n.alx #al-modal{width:min(1160px,96%)}\n.ax-sheet{display:grid;grid-template-columns:.92fr 1.08fr}\n.alx .ax-summary,#al-door-calc{scroll-padding-bottom:102px;padding:32px;max-height:92vh;max-height:92dvh;overflow:auto;scrollbar-width:thin}\n.alx .ax-summary{background:#f5eee3}\n#albero .ax-photo{height:clamp(255px,46vh,520px);aspect-ratio:auto;cursor:zoom-in;background:radial-gradient(#fffdf9,#eae0d2)!important}\n.alx .ax-photo img{height:90%}\n.alx .ax-photo i{position:absolute;bottom:14px;right:14px;padding:12px;border-radius:50%;background:white}\n.alx .ax-info{padding-top:23px}\n.alx dialog h2,.alx h3{font-size:clamp(27px,2.4vw,36px);margin:8px 0 14px}\n.alx #al-modal-status,.alx .ax-guide,.alx .ax-sub,.alx #al-modal-desc,.alx .ax-hint{color:var(--muted);font-size:14px;line-height:1.5}\n.alx .ax-cost{margin:8px 0 12px;font-size:14px}\n.alx .ax-cost b{font-size:23px;margin-right:4px}\n.alx .ax-inline{justify-content:start;flex-wrap:wrap;gap:0 20px;margin-top:10px}\n.alx .ax-inline svg{width:17px}\n#al-door-calc{padding-bottom:0}\n.alx h3{padding-right:34px}\n.alx fieldset{border:1px solid var(--line);background:#fffdfa;border-radius:19px;padding:18px;margin:17px 0;min-width:0}\n.alx .ax-pair{height:29px;margin-bottom:14px}\n.alx .ax-fields{display:grid;grid-template-columns:1fr 1fr;gap:10px}\n.alx #al-modal label{display:block;font:600 13px/1.4 Arial,\"DejaVu Sans\",sans-serif;min-width:0}\n.alx #al-modal :is(select,input:not([type=checkbox])){display:block;font:400 15px Arial,\"DejaVu Sans\",sans-serif;margin-top:6px;padding:0 8px}\n.alx .ax-fields select:disabled{opacity:.55}\n.alx .ax-check{display:flex;gap:12px 18px;flex-wrap:wrap;margin:15px 0}\n#albero .ax-check label{display:flex;align-items:center;gap:8px;cursor:pointer;font-weight:400}\n.alx input[type=checkbox]{width:19px;height:19px;margin:0;accent-color:#6e4a18}\n.alx .ax-hint{font-size:13px;color:#695021}\n#albero .ax-more{border:1px dashed #ac8b52;width:100%;margin-bottom:20px;font-size:14px}\n.alx .ax-trim small{display:none;margin-top:5px;font:400 13px/1.4 Arial,sans-serif;color:var(--muted)}\n.alx .ax-trim{display:grid;gap:12px}\n.alx .ax-sub{font-size:13px}\n.alx .ax-lines{border-top:1px solid var(--line);padding-top:14px;margin:18px 0 6px}\n.alx .ax-lines p{font-size:14px;padding:5px 0}\n.alx .ax-lines b,.alx .ax-price,.alx .ax-buy strong{white-space:nowrap}\n.alx .ax-warning{padding:14px;background:#ffedc7;border-radius:14px;color:#6b3906;font-size:14px}\n.alx details{margin:14px 0;font-size:14px}\n.alx summary{padding:8px 0;cursor:pointer;font-weight:bold}\n.alx .ax-buy{position:sticky;bottom:0;padding:17px 0 calc(17px + env(safe-area-inset-bottom));background:var(--ivory);border-top:1px solid var(--line);margin-top:12px}\n.alx .ax-buy strong{display:block;font-size:22px;line-height:1.1}\n.alx .ax-buy small{display:block;color:var(--muted);margin-bottom:3px}\n.alx #ax-contact{padding:32px;width:min(440px,94%)}\n#albero #ax-contact a{display:flex;align-items:center;justify-content:space-between;min-height:54px;border-bottom:1px solid var(--line)}\n.alx #ax-contact .ax-btn{width:100%}\n.alx #ax-view{background:#fffcf8;width:min(800px,95%)}\n.alx #ax-view img{display:block;height:90vh;height:90dvh;width:100%;object-fit:contain}\n.alx .ax-toast{position:fixed;bottom:12vh;left:50%;transform:translateX(-50%);z-index:20;background:#100c05;color:white;padding:13px 22px;border-radius:20px;font-size:14px;width:max-content;max-width:90%;pointer-events:none}\n@media(max-width:950px){#albero-left-up{width:30px!important}\n}\n@media(hover:hover){#albero .ax-btn:hover{filter:brightness(1.13)}\n.alx .ax-tile:hover img{transform:scale(1.045)}\n.alx .ax-tile:hover .ax-cta{background:#ffdf9a;border-color:#efbb55}\n#albero :is(.ax-quiet,nav a):hover{text-decoration:underline!important;text-underline-offset:5px}\n}\n@media(max-width:1110px){.alx #al-grid{grid-template-columns:repeat(3,minmax(0,1fr))}\n.alx .ax-tools{grid-template-columns:1.35fr 1.1fr 1fr 1.12fr auto;gap:8px}\n.alx .ax-wrap{width:91%}\n.alx .ax-summary,#al-door-calc{padding-inline:20px}\n.alx fieldset{padding:14px}\n.alx .ax-trim small{display:block}\n.alx .ax-fields{grid-template-columns:1fr 1fr}\n.alx .ax-fields label:last-child{grid-column:1/-1}\n}\n@media(max-width:950px){.alx .ax-tools{grid-template-columns:1fr 1fr 1fr auto}\n.alx .ax-search{grid-column:1/-1}\n.alx .ax-top{align-items:start;flex-direction:column-reverse;gap:28px}\n.alx .ax-top nav{align-self:center}\n.alx .ax-hero img{object-position:32% 50%}\n}\n@media(max-width:820px){.alx #al-grid{grid-template-columns:repeat(2,minmax(0,1fr))}\n.alx .ax-sheet{display:block}\n.alx .ax-summary,#al-door-calc{max-height:none;overflow:visible;padding:22px}\n#al-door-calc{padding-bottom:0}\n#albero #al-modal>.ax-x{position:sticky;float:right;margin:9px 10px -54px 0;top:10px}\n.alx #al-modal{scroll-padding:56px 0 94px;max-height:95vh;max-height:95dvh}\n.alx #al-modal textarea{font-size:16px}\n.alx #al-modal :is(input:not([type=checkbox]),select){font-size:16px!important}\n.alx .ax-wrap{padding-top:22px}\n}\n@media(max-width:720px){.alx .ax-hero{height:clamp(490px,138vw,715px)}\n#albero .ax-hero .ax-btn{display:none}\n.alx .ax-hero img{object-position:50% 50%}\n.alx .ax-wrap{width:90%}\n#albero nav a{font-size:12px;padding:8px 14px}\n.alx .ax-tools{grid-template-columns:1fr 1fr;gap:8px;margin:22px 0 12px}\n.alx .ax-search{grid-column:1/-1;grid-row:1;margin-right:82px}\n#albero .ax-saved{grid-column:2;grid-row:1;justify-self:end;height:46px;padding:0 10px}\n#albero .ax-tools :is(input,select){font-size:16px;height:46px}\n#albero .ax-tools select{font-size:14px;padding:0 10px}\n.alx .ax-search svg{top:13px}\n#albero #al-sort{grid-column:1/-1}\n.alx #al-grid{gap:26px 13px}\n.alx .ax-meta{font-size:13px;gap:4px;margin-bottom:14px}\n#albero .ax-meta .ax-quiet{font-size:12px}\n.alx .ax-stage{border-radius:17px;aspect-ratio:1/1.52}\n.alx .ax-stage img{height:77%;bottom:5%}\n.alx .ax-stock{font-size:11px;top:13px;left:10px;gap:4px}\n#albero .ax-fav{right:1px;top:0;width:40px;min-height:40px;background:transparent}\n.alx .ax-fav svg{width:18px}\n.alx .ax-name{font-size:15px;margin-top:4px}\n.alx .ax-price{font-size:clamp(15px,4.2vw,19px)}\n.alx .ax-cta{font-size:13px;gap:6px}\n.alx .ax-series{font-size:9px;margin-top:14px}\n.alx h2{font-size:clamp(31px,8.35vw,43px)}\n#albero .ax-search input{padding-left:42px}\n.alx .ax-summary,#al-door-calc,.alx #ax-contact{padding-inline:16px}\n#albero .ax-photo{height:clamp(210px,35vh,300px)}\n.alx .ax-info{padding-top:18px}\n.alx .ax-buy strong{font-size:18px}\n#albero [data-buy]{font-size:14px;padding:10px 15px;gap:6px}\n#albero-left-up{display:none!important}\n}\n@media(max-width:380px){#albero nav a{padding:6px 10px}\n.alx .ax-name{font-size:14px}\n.alx .ax-inline{gap:0 12px}\n.alx .ax-buy{gap:5px}\n.alx .ax-buy strong{font-size:16px}\n.alx .ax-search input::placeholder{font-size:14px}\n#albero [data-buy]{padding:10px 13px}\n.alx .ax-buy svg{display:none}\n#albero .ax-fav{width:36px}\n}\n@media(prefers-reduced-motion:reduce){.alx *{transition:none!important}\n}\n/* ALBERO — левая боковая кнопка прокрутки */\n#albero-left-up {\n  position: fixed;\n  left: 0;\n  top: 50%;\n  transform: translateY(-50%);\n  z-index: 99998;\n  width: 43px;\n  height: 100px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(15, 13, 10, 0.68);\n  border: 1px solid rgba(216, 182, 110, 0.55);\n  border-left: 0;\n  border-radius: 0 5px 5px 0;\n  cursor: pointer;\n  transition: background .25s, width .25s;\n  backdrop-filter: blur(8px);\n  -webkit-backdrop-filter: blur(8px);\n  opacity: 0;\n  visibility: hidden;\n  pointer-events: none;\n}\n\n#albero-left-up.visible {\n  opacity: 1;\n  visibility: visible;\n  pointer-events: auto;\n}\n\n#albero-left-up:hover {\n  width: 50px;\n  background: rgba(181, 138, 75, 0.94);\n}\n\n#albero-left-up svg {\n  width: 23px;\n  height: 23px;\n  stroke: #f2d99d;\n  stroke-width: 2;\n  fill: none;\n  stroke-linecap: round;\n  stroke-linejoin: round;\n  transition: transform .25s, stroke .25s;\n}\n\n#albero-left-up:hover svg {\n  stroke: #090909;\n  transform: translateY(-3px);\n}\n\n@media (max-width: 640px) {\n  #albero-left-up {\n    width: 34px;\n    height: 76px;\n  }\n\n  #albero-left-up svg {\n    width: 20px;\n    height: 20px;\n  }\n\n  #albero-left-up:hover {\n    width: 39px;\n  }\n}\n/* Новые баннеры ALBERO, те же высоты и типографика, что у ВФД. */\n#albero .ax-hero{--al-nav:var(--mdp-header-height,86px);--al-top:calc(var(--al-nav) + 10px);isolation:isolate;background:#130e0a!important}\n#albero .ax-hero img{object-position:35% var(--al-top)}\n#albero .ax-hero:after{background:linear-gradient(#130e0a var(--al-top),transparent calc(var(--al-top) + 20px)),radial-gradient(ellipse 42% 34% at 35% 74%,#0d0703bf,transparent),linear-gradient(transparent 62%,#12090357)}\n#albero .al-intro{position:absolute;top:calc(var(--al-top) + max(18.65vw,181px));left:35%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;text-align:center;z-index:1;width:54%;text-shadow:0 2px 12px #10090599}\n#albero .al-intro h1{font:500 clamp(27px,2.88vw,78px)/1.1 var(--h);color:#fffaf0;letter-spacing:-.043em}\n#albero .al-intro em{font-weight:500;color:#ffdd9b}\n#albero .al-intro p{font-size:clamp(14px,1.15vw,22px);line-height:1.45;color:#fff4e2;max-width:23em;text-wrap:balance;margin:clamp(12px,1vw,22px) 0 clamp(20px,1.7vw,34px)}\n#albero .ax-hero .ax-btn{position:static;transform:none;display:inline-flex;gap:15px;min-height:54px;text-shadow:none}\n@media(max-width:720px){\n #albero .ax-hero{--al-top:calc(var(--al-nav) + 14px - 5.3vw)}\n #albero .ax-hero img{object-position:50% var(--al-top)}\n #albero .ax-hero:after{background:linear-gradient(#130e0a var(--al-top),transparent calc(var(--al-top) + 18px),transparent 42%,#170b03cc 74%,#0b0703f5)}\n #albero .al-intro{inset:auto 0 clamp(22px,6.6vw,48px);transform:none;width:100%;padding:0 14px}\n #albero .al-intro p{font-size:clamp(13px,3.6vw,17px);margin:12px 0 20px}\n #albero .al-intro h1{font-size:clamp(30px,8.35vw,48px);text-wrap:balance}\n #albero .ax-hero .ax-btn{min-height:47px;font-size:14px}\n}\n#albero .ax-buy{z-index:2}\n #albero .al-pin{display:block;position:sticky;top:0;height:0;pointer-events:none;z-index:3}\n #albero .al-peek{display:flex;width:100%;height:78px;align-items:center;text-align:left;gap:12px;padding:8px 70px 8px 18px;background:#fffaf2;box-shadow:0 3px 14px #2b1c0c18;border-bottom:1px solid var(--line);pointer-events:auto}\n #albero .al-peek img{height:100%;width:41px;object-fit:contain;flex:none}\n \n #albero .al-peek svg{width:16px;color:#946d32}\n #albero #al-modal{scroll-padding-top:88px}\n@media(min-width:821px){\n #albero .al-pin{width:46%}\n #albero .al-peek{padding-right:18px}\n #albero .ax-summary{scroll-padding-top:88px}\n}\n@media(max-height:450px){\n #albero .al-peek{height:58px;padding-block:5px}\n #albero #al-modal,#albero .ax-summary{scroll-padding-top:66px}\n}\nbody:has(dialog[open], [data-mdp-cart-modal].open, .t-popup_show) #albero-left-up{visibility:hidden;pointer-events:none}\n\n#albero .ax-tools select{padding-inline:13px;font-size:14px}\n#albero .ax-meta{gap:20px}\n#albero .ax-meta>div{margin-right:auto}\n#albero #al-sort{width:auto;height:44px;background:transparent;border:0;padding:0 6px;font-size:14px;color:var(--ink);font-weight:600;grid-column:auto}\n#albero .ax-reset{flex-shrink:0}\n#albero .ax-name{font-weight:600;margin:6px 0 4px;line-height:1.28}\n.al-tone{font-size:14px;line-height:1.45;margin-bottom:16px;color:#62584a}\n#albero .ax-stock{border-radius:22px;font-weight:600;color:#785019;letter-spacing:.05em}\n#albero .ax-stock:before{background:#c2903c}\n#albero .ax-cta{width:calc(100% - 53px);margin-top:12px}\n#albero .al-chat{position:absolute;right:0;bottom:0;height:46px;width:46px;border:1px solid #c8ae81;border-radius:50%;display:grid;place-items:center}\n#albero .al-chat:hover,#albero .ax-fav:hover{background:#ffe5a7}\n#albero .ax-empty{font-size:16px}\n.al-page{display:flex;align-items:center;gap:12px}\n#albero .al-page button{min-height:46px;padding:0;width:46px}\n#albero .al-page button:disabled{opacity:.35;cursor:default}\n#albero #al-prev svg{transform:rotate(180deg)}\n#albero #al-page{border-radius:38px;font-size:15px;width:120px;padding:0 16px}\n#albero .ax-sheet{grid-template-columns:minmax(0, .92fr) minmax(0,1.08fr)}\n#albero #al-modal h2{margin-bottom:6px}\n#albero #al-modal-status{font-size:15px}\n#albero .ax-summary{background:#f6f0e5}\n#albero .ax-fields{grid-template-columns:1fr 1fr}\n#albero .ax-fields label:last-child,#albero .al-open{grid-column:1/-1}\n#albero .ax-trim small{display:block;color:#675d50}\n#albero .ax-guide{margin-top:10px;font-size:13px}\n#albero .ax-lines small{display:block;color:var(--muted);font-size:12px;padding-bottom:7px;line-height:1.4}\n#albero .ax-lines b{flex-shrink:0}\n#albero .ax-modal-desc{white-space:pre-line}\n#albero .ax-inline{gap:0 18px}\n#albero .ax-inline .ax-quiet{font-size:13px}\n@media(min-width:951px) and (max-width:1150px){#albero .ax-tools{grid-template-columns:1.42fr 1fr 1fr 1fr 1.15fr auto;gap:6px}\n#albero .ax-tools select{padding:0 8px}\n#albero .ax-search input{font-size:14px}\n}\n@media(max-width:950px){#albero .ax-tools{grid-template-columns:1fr 1fr 1fr 1fr auto}\n#albero .ax-top{gap:18px}\n}\n@media(max-width:720px){\n#albero .ax-tools{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n#albero .ax-tools select{padding:0 8px;font-size:14px}\n#albero .ax-meta{gap:0 8px;display:grid;grid-template-columns:1fr auto;min-height:44px;margin-bottom:10px}\n#albero .ax-meta>div{display:contents}\n#albero #al-sort{grid-column:2;grid-row:1;max-width:148px;font-size:13px;padding:0}\n#albero .ax-reset{grid-column:1/-1;grid-row:2;justify-self:start}\n#albero .ax-cta{width:calc(100% - 48px);margin-top:9px;min-height:44px}\n#albero .al-chat{width:42px;height:44px}\n#albero .al-chat:hover{background:#ffdf9a}\n#albero .al-chat svg{width:17px}\n.al-tone{font-size:13px;margin-bottom:10px}\n#albero .ax-fields{gap:8px}\n#albero .ax-inline{gap:0 12px}\n#albero .ax-inline .ax-quiet{font-size:12px}\n#albero .ax-stock{font-size:11px}\n#albero .ax-buy small{font-size:12px}\n#albero .ax-fields label{font-size:12px}\n}\n@media(max-width:420px){#albero .ax-cta svg{display:none}\n}\n@media(max-width:375px){#albero .ax-fields label:nth-child(2){font-size:11px}\n#albero .ax-cta{font-size:12px}\n#albero .ax-inline{gap:0 10px}\n#albero .ax-inline svg{width:14px}\n}\n#albero #al-applied{margin:0 0 16px;font-size:13px;font-weight:600;color:#74470c;line-height:1.55}\n#albero .al-peek span{flex:1;min-width:0}\n#albero .al-peek b{display:block;font-size:15px;line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#albero .al-peek small{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;margin-top:3px;font-size:12px;line-height:1.3;color:#665641}\n#albero .al-peek svg{width:16px;color:#946d32}\n#albero #ax-contact{padding-top:0;scroll-padding-top:72px}\n#albero #ax-contact h3{margin:0;padding:0;font-size:clamp(22px,6.7vw,28px)}\n#albero .al-cap{position:sticky;top:0;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:68px;background:var(--ivory);border-bottom:1px solid var(--line);margin-bottom:16px}\n#albero .al-cap .ax-x{position:static;order:1;flex:none}\n@media(max-width:820px){#albero #al-modal>.ax-x{z-index:5;top:14px}}\n@media(max-height:450px){#albero .al-peek{height:56px;padding-block:5px}\n#albero .al-peek small{-webkit-line-clamp:1}\n#albero #al-modal>.ax-x{top:6px}\n#albero .ax-buy{padding-block:6px}\n#albero #al-modal,#albero .ax-summary{scroll-padding-block:60px 70px}\n}\n@media(max-width:370px){#albero .al-peek{padding-left:12px;gap:7px}\n#albero .al-peek svg{display:none}\n}\n#albero #al-modal>.ax-toast{bottom:calc(112px + env(safe-area-inset-bottom))}\n@media(min-width:821px){\n#albero #al-door-calc{padding-top:0;scroll-padding-top:80px}\n#albero #al-door-calc>h3{display:flex;align-items:center;min-height:70px;margin:0 0 16px;position:sticky;top:0;background:var(--ivory);border-bottom:1px solid var(--line);z-index:3;padding:6px 48px 6px 0}\n}\n@media(max-height:450px){#albero #al-modal>.ax-toast{bottom:84px;font-size:12px;padding:8px 14px}\n#albero #al-door-calc>h3{min-height:56px;font-size:23px}\n}\n/* Единая сетка межкомнатных дверей */\n#albero .ax-wrap{scroll-margin-top:calc(var(--mdp-header-height,86px) + 10px)}\n#albero .ax-top nav{display:grid;grid-template-columns:1.04fr 1.18fr .84fr;width:min(100%,324px)}\n#albero .ax-top nav a{padding:6px 4px;white-space:nowrap}\n#albero .ax-hero h1{letter-spacing:-.043em}\n#albero #al-sort{width:176px;max-width:100%}\n#albero .ax-tile > span{min-width:0;max-width:100%}\n#albero .ax-series{line-height:1.4;min-height:1.4em}\n#albero .ax-name{line-height:1.28;min-height:1.28em}\n#albero .al-tone{line-height:1.4;min-height:2.8em;white-space:normal;overflow-wrap:anywhere}\n#albero .ax-stock{line-height:1.4}\n#albero .ax-stock.ax-now:before{background:#408055}\n#albero .ax-inline{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px}\n#albero .ax-inline .ax-quiet{padding:0;min-height:44px;width:100%;gap:5px;line-height:1.3}\n#albero .ax-buy{gap:6px}\n#albero .ax-buy [data-buy]{flex:none}\n#albero [data-buy] svg{flex:none}\n#albero .ax-stage,#albero .ax-cta,#albero .ax-tile > .ax-price{flex-shrink:0}\n#albero .ax-cta{white-space:nowrap}\n#albero .ax-quiet svg,#albero .ax-fav svg,#albero .al-chat svg{pointer-events:none}\n@media(max-width:950px){\n #albero .ax-top{width:100%}\n #albero .ax-top nav{max-width:100%}\n}\n@media(max-width:720px){\n #albero .ax-hero h1{font-size:clamp(27px,8.35vw,42px)}\n #albero .ax-top nav{width:min(100%,294px)}\n #albero .ax-tools .ax-search{margin-right:82px}\n #albero .ax-tools .ax-saved{min-width:74px;padding:0 6px}\n #albero #al-sort{width:148px}\n #albero .ax-inline .ax-quiet{font-size:12px;gap:4px}\n #albero .ax-inline .ax-quiet svg{width:15px;height:15px}\n #albero .ax-tile > .al-tone{font-size:13px;line-height:1.36;min-height:4.08em;margin-bottom:10px}\n #albero .ax-series{letter-spacing:.1em}\n #albero .ax-meta>div{display:contents}\n #albero .ax-modal .ax-info{padding-top:18px}\n}\n@media(min-width:510px) and (max-width:720px){\n #albero .ax-tile > .al-tone{min-height:2.72em}\n}\n@media(max-width:355px){\n #albero .ax-inline .ax-quiet{font-size:12px;flex-direction:column;gap:3px;min-height:52px}\n #albero .ax-cta{font-size:12px}\n #albero .ax-top nav a{font-size:11px;gap:4px}\n #albero .ax-tile > .ax-name{font-size:13px}\n #albero .ax-tile > .al-tone{font-size:12px}\n}\n@media(max-height:450px){\n #albero .ax-buy{padding:6px 0 calc(6px + env(safe-area-inset-bottom))}\n}\n\n/* Store controls — generated by tools/catalog_style.py */\n#albero .ax-wrap{width:min(1216px,90%);scroll-margin-top:calc(var(--mdp-header-height,86px) + 10px)}\n#albero :is(button,a,input,select,textarea,summary):focus-visible{outline:3px solid #aa6700;outline-offset:3px;box-shadow:0 0 0 4px #fff}\n#albero svg{stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}\n#albero .ax-hero .ax-btn{min-height:54px;padding:0 26px;gap:14px;border-radius:48px;font:600 15px/1.25 Arial,\"DejaVu Sans\",sans-serif;background:linear-gradient(115deg,#ffe6a1,#efbf65 78%,#f7d583);color:#110e09;text-shadow:none}\n#albero .ax-hero .ax-btn svg{display:block;width:20px;height:20px}\n#albero .ax-tools :is(input[type=search],select),#albero .ax-tools .ax-saved{height:50px;border-radius:32px}\n#albero .ax-tools select{font-size:14px}\n#albero .ax-top nav a[aria-current=page],#albero .ax-saved[aria-pressed=true]{background:#110e09;color:#ffda8b}\n#albero #al-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:36px 20px;--title-h:32px;--row:89px;--series:32px;--price:29px;--action:56px}\n#albero #al-grid .ax-tile{display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto var(--series) var(--title-h) calc(var(--row) - var(--title-h)) var(--price) var(--action);align-items:start;gap:0;align-content:start;min-width:0;width:100%;border-radius:22px;text-align:left}\n#albero #al-grid .ax-stage{width:100%;aspect-ratio:1/1.2;border-radius:22px;min-height:0}\n#albero #al-grid .ax-stage img{transition:transform .32s ease}\n#albero #al-grid .ax-fav{width:44px;height:44px;min-height:44px;top:4px;right:7px;display:grid;place-items:center;padding:0;border:0;border-radius:50%;background:#fffdf6ed;color:#67461a;box-shadow:0 2px 12px #291b0f12;transition:background .2s,color .2s}\n#albero #al-grid .ax-fav:after{inset:0}\n#albero #al-grid .ax-fav[aria-pressed=true]{background:#110e09;color:#ffda8b}\n#albero #al-grid .ax-fav[aria-pressed=true] svg{fill:currentColor}\n#albero #al-grid :is(.ax-fav,.al-chat) svg{width:20px;height:20px;pointer-events:none}\n#albero #al-grid .ax-series{color:#875812;font:bold 10px/1.4 Arial,\"DejaVu Sans\",sans-serif;letter-spacing:.14em;text-transform:uppercase;align-self:end;margin:0;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#albero #al-grid :is(.ax-name,.al-tone){min-height:0;min-width:0;margin:0;overflow:hidden;overflow-wrap:anywhere;white-space:normal;display:-webkit-box;-webkit-box-orient:vertical;max-height:100%}\n#albero #al-grid .ax-name{font:600 17px/1.25 Arial,\"DejaVu Sans\",sans-serif;letter-spacing:-.02em;padding-top:6px;-webkit-line-clamp:2}\n#albero #al-grid .al-tone{font:400 13px/1.29 Arial,\"DejaVu Sans\",sans-serif;color:#62584a;-webkit-line-clamp:2}\n#albero #al-grid .ax-price{font:700 20px/var(--price) Arial,\"DejaVu Sans\",sans-serif;letter-spacing:-.025em;white-space:nowrap;margin:0}\n#albero #al-grid .ax-price.ask{font-size:17px}\n#albero #al-grid .ax-cta{margin:0;align-self:end;min-height:46px;width:calc(100% - 53px);border:1px solid #c8ae81;border-radius:60px;gap:12px;font:600 14px/1.25 Arial,\"DejaVu Sans\",sans-serif;transition:background .2s}\n#albero #al-grid .ax-cta svg{display:block;width:17px;height:17px}\n#albero #al-grid .al-chat{width:46px;height:46px;border:1px solid #c8ae81;border-radius:50%;transition:background .2s}\n#albero .al-page{gap:12px}\n#albero .al-page button{min-height:46px;height:46px;width:46px;border-radius:50%;padding:0}\n#albero .al-page :disabled{opacity:.35;cursor:default}\n#albero .al-page select{width:120px;height:46px;border-radius:32px;font-size:15px}\n#albero dialog{border-radius:28px;overscroll-behavior:contain}\n#albero dialog::backdrop{background:#0b0804bf;backdrop-filter:blur(6px)}\n#albero dialog .ax-x{height:44px;min-height:44px;width:44px;border-radius:50%;background:#120d08;color:white;display:grid;place-items:center;padding:0}\n#albero dialog .ax-x svg{width:20px;height:20px}\n#albero dialog .ax-inline .ax-quiet{min-height:44px;border-radius:40px}\n#albero dialog [data-buy]{min-height:50px;border-radius:48px}\n#albero #al-grid .ax-tile:focus-visible .ax-cta{background:#ffedc5}\n@media (hover:hover){\n #albero #al-grid .ax-tile:hover .ax-cta,#albero #al-grid :is(.ax-fav:not([aria-pressed=true]),.al-chat):hover{background:#ffe5a7}\n #albero #al-grid .ax-tile:hover .ax-stage img{transform:scale(1.035)}\n #albero :is(.ax-btn,.ax-x):not(:disabled):hover{filter:brightness(1.1)}\n}\n@media(max-width:1110px){\n #albero .ax-wrap{width:91%}\n #albero #al-grid{grid-template-columns:repeat(3,minmax(0,1fr))}\n}\n@media(max-width:820px){\n #albero #al-grid{grid-template-columns:repeat(2,minmax(0,1fr))}\n #albero dialog{border-radius:22px}\n}\n@media(max-width:720px){\n #albero .ax-wrap{width:90%;padding-top:22px}\n #albero .ax-hero .ax-btn{min-height:48px;gap:10px;font-size:14px;padding:0 18px}\n #albero .ax-tools :is(input[type=search],select),#albero .ax-tools .ax-saved{height:46px}\n #albero #al-grid{gap:26px 13px;--series:27px;--title-h:28px;--row:91px;--price:24px;--action:51px}\n #albero #al-grid .ax-stage{aspect-ratio:1/1.52;border-radius:17px}\n #albero #al-grid .ax-fav{right:1px;top:1px;background:#fffdf6da}\n #albero #al-grid :is(.ax-fav,.al-chat) svg{width:18px;height:18px}\n #albero #al-grid .ax-stock{max-width:calc(100% - 54px);left:8px;font-size:10px;letter-spacing:0}\n #albero #al-grid .ax-series{font-size:9px;letter-spacing:.08em}\n #albero #al-grid .ax-name{font-size:14px;letter-spacing:-.018em;line-height:1.25;-webkit-line-clamp:3}\n #albero #al-grid .al-tone{font-size:12px;line-height:1.28;-webkit-line-clamp:2}\n #albero #al-grid .ax-price{font-size:clamp(15px,4.2vw,17px)}\n #albero #al-grid .ax-price.ask{font-size:15px}\n #albero #al-grid .ax-cta{width:calc(100% - 49px);min-height:44px;gap:4px;font-size:12px}\n #albero #al-grid .al-chat{width:44px;height:44px}\n #albero .al-page{gap:8px}\n #albero .al-page button{min-height:44px;height:44px;width:44px}\n #albero dialog .ax-inline .ax-quiet{font-size:12px;gap:4px}\n #albero dialog [data-buy]{min-height:46px}\n}\n@media(max-width:420px){#albero #al-grid .ax-cta svg{display:none}}\n@media(max-width:355px){#albero #al-grid .ax-cta{font-size:11px}}\n@media(prefers-reduced-motion:reduce){\n #albero *{transition:none!important;animation:none!important}\n #albero #al-grid .ax-tile:hover .ax-stage img{transform:none}\n}\n#albero :is(button,a,summary){-webkit-tap-highlight-color:rgba(193,143,54,.16)}\n#albero dialog .ax-info h2:is(#al-modal-name,#al-name){font:500 clamp(26px,2.25vw,35px)/1.16 var(--h);letter-spacing:-.032em;overflow-wrap:anywhere;margin:8px 0 10px}\n#albero dialog .ax-inline .ax-quiet svg{width:17px;height:17px}\n@media(max-width:820px){\n #albero dialog .ax-info h2:is(#al-modal-name,#al-name){font-size:clamp(22px,6.2vw,28px)}\n #albero dialog .ax-inline .ax-quiet svg{width:15px;height:15px}\n}\n#albero #al-grid .ax-name{-webkit-line-clamp:1}\n#albero #al-grid .al-tone{font-size:14px;line-height:1.4}\n@media(max-width:720px){#albero #al-grid .al-tone{font-size:13px;-webkit-line-clamp:3}}\n\n/* Общие элементы карточки, как в каталоге ВФД. */\n:is(#albero,#utdoors6) .io-line{display:flex;align-items:center;justify-content:space-between;gap:8px;color:#625341;font:500 13px/1.45 Arial,sans-serif;font-variant-numeric:tabular-nums;text-align:left}\n:is(#albero,#utdoors6) .io-like{display:grid;place-items:center;position:static;flex:0 0 44px;width:44px;height:44px;padding:0;border-radius:50%;background:#fffdf7;box-shadow:0 2px 12px #291b0f12;color:#67461a}\n:is(#albero,#utdoors6) .io-like svg{width:20px;height:20px;fill:none;stroke:currentColor}\n:is(#albero,#utdoors6) .io-like[aria-pressed=true]{background:#110e09;color:#ffda8b}\n:is(#albero,#utdoors6) .io-like[aria-pressed=true] svg{fill:currentColor}\n:is(#albero,#utdoors6) .io-options{margin:0 0 18px;text-align:left}\n:is(#albero,#utdoors6) .io-legend{font:600 13px/1.4 Arial,sans-serif;margin:12px 0 8px;color:#392d20}\n:is(#albero,#utdoors6) .io-choices{display:flex;gap:7px;flex-wrap:wrap}\n:is(#albero,#utdoors6) :is(.io-choice,.io-more){display:flex;align-items:center;gap:8px;max-width:100%;min-width:0;min-height:44px;color:#392d20;background:#fffdf9;border:1px solid #d6c9b8;border-radius:16px;padding:8px 13px;font:500 13px/1.25 Arial,sans-serif;text-align:left;overflow-wrap:anywhere;cursor:pointer;transition:background .16s,border-color .16s,color .16s}\n:is(#albero,#utdoors6) .io-choice[data-pick=color]{padding-left:8px}\n:is(#albero,#utdoors6) .io-choice img{display:block;flex:0 0 auto;width:26px;height:26px;object-fit:cover;object-position:50% 25%;border-radius:50%;box-shadow:0 0 0 1px #8e754655}\n:is(#albero,#utdoors6) .io-choice[aria-pressed=true]{color:#ffdc94;background:#18130e;border-color:#18130e}\n:is(#albero,#utdoors6) .io-choice[aria-pressed=true] img{box-shadow:0 0 0 1px #f4d293}\n:is(#albero,#utdoors6) .io-other{margin:18px 0;text-align:left}\n:is(#albero,#utdoors6) .io-more{margin:6px 0;text-decoration:none;padding:7px 10px;color:#392d20!important}\n:is(#albero,#utdoors6) .io-more img{width:34px;height:54px;object-fit:contain;flex:none}\n:is(#albero,#utdoors6) .io-more span{display:block;font:600 13px/1.35 Arial,sans-serif;min-width:0}\n:is(#albero,#utdoors6) .io-more small{display:block;color:#625341;font:400 12px/1.35 Arial,sans-serif;margin-top:3px}\n:is(#albero,#utdoors6) .io-more b{margin-left:auto;white-space:nowrap;font:600 13px/1.4 Arial,\"DejaVu Sans\",sans-serif}\n:is(#albero,#utdoors6) :is(.io-choice,.io-like,.io-more):focus-visible{outline:3px solid #b98939;outline-offset:2px}\n@media (hover:hover){:is(#albero,#utdoors6) :is(.io-choice[aria-pressed=false],.io-like[aria-pressed=false],.io-more):hover{border-color:#ad8039;background:#fff0d3}}\n@media(max-width:500px){\n :is(#albero,#utdoors6) .io-choice[data-pick=color]{flex:1 1 43%;padding-right:7px}\n :is(#albero,#utdoors6) .io-choice{font-size:12px}\n :is(#albero,#utdoors6) .io-choices{gap:6px}\n}\n@media(prefers-reduced-motion:reduce){:is(#albero,#utdoors6) :is(.io-choice,.io-more){transition:none}}\n",".ax-hero");
   render(root);
   target.dataset.state = 'ready';
}
await start();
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
