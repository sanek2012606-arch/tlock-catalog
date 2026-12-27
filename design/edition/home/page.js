'use strict';
MDP2.register('home',async(api,root)=>{
const base=new URL(root.dataset.media53||"https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@03dae4e326ad25011bd23fa0a304ac17707cafac/releases/mdp53/home/",location.origin);
 const path=file=>new URL(file,base).href;
 const site='https://magazin-dveri-i-pola.ru/';
 const $=s=>root.querySelector(s),all=s=>Array.from(root.querySelectorAll(s));
 const mobile=()=>window.matchMedia('(max-width:700px)').matches;
const dictionariesByFile={"saved/albero.json":["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/home/saved/albero.json","haxFi9bp22/IImKcS4/lRp0BWX4BQsFKVcRQiF2jWOE="],"saved/cmdoors.json":["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/home/saved/cmdoors.json","yBwN1Oq6gfIBTvepjMe4PE/zZ4RBNSmmMftomGykyfo="],"saved/furnitura.json":["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/home/saved/furnitura.json","S70+eF202IQ520z0La3J0f3l1v53xZ4X0pigZglDe9E="],"saved/laminat.json":["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/home/saved/laminat.json","GsPD23JCHUIwbQmDDFSgSucKl4qZWBa+EJWYUiCrBxI="],"saved/linoleum.json":["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/home/saved/linoleum.json","ERKACTe2lFzJDftGXMAwblZIe5guMnPbgjz4iRuxdXs="],"saved/utdoors.json":["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/home/saved/utdoors.json","m2lWvvzOcRZq13kOLBY8kfUKVsPzcVRws44j2EGwyBo="],"saved/vandraft.json":["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/home/saved/vandraft.json","W6EFjKdTEh9bpqy/mG/ml/JXzzq86SD1kUMDXbwzQi0="],"saved/vfd.json":["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/home/saved/vfd.json","tLkcY8IwJfyyEJ1Iy5c7l/EOagrZR3rk+PMebIXjg0I="],"saved/vh-utdoors.json":["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/home/saved/vh-utdoors.json","YKUefqOxE9OpZn+5rwZfQAlZ97anYJw1lA+Mxt2fDVk="],"saved/vhodnye-dveri.json":["03dae4e326ad25011bd23fa0a304ac17707cafac","releases/mdp53/home/saved/vhodnye-dveri.json","rY2Zs2uymxCaa965NEp8HwGwUqcVs/abpC07y/poffY="]};
const saved53={"saved/vfd.json":{"emalex-er2-onyx":"ВФД · Эмалекс ER2 | Эмалекс графит","emalex-er1-onyx-dark-cloud":"ВФД · Эмалекс ER1 | Эмалекс графит | Сатин графит","elegant-1-fly-onyx":"ВФД · Элегант 1 Флай | Эмалекс графит | Сатинато графит"},"saved/furnitura.json":{"38987":"Комплект Armadillo (Армадилло) для раздвижных дверей SLD.Comfort-PRO.SET1.rollers/80","39603":"Верхняя Armadillo (Армадилло) направляющая Comfort-PRO 80/2,3/2000 track (2 м)","46703":"Нижняя Armadillo (Армадилло) направляющая Comfort 60/80/1000 bottom track","61001":"Верхняя Armadillo (Армадилло) направляющая SLD.Comfort-PRO/2000 track BL черный","38989":"Комплект Armadillo (Армадилло) для раздвижных дверей SLD.Comfort-PRO.SET2.soft close/80","38993":"Комплект Armadillo (Армадилло) для раздвижных дверей SLD.Comfort-PRO.SET3.soft close+roller/80","40147":"Верхняя Armadillo (Армадилло) направляющая Comfort-PRO 80/2,3/3000 track (3 м)","46705":"Нижняя Armadillo (Армадилло) направляющая Comfort 60/80/1500 bottom track","65407":"Раздвижная Armadillo (Армадилло) система Illusion/80/1200","40205":"Раздвижная Armadillo (Армадилло) система HIDDEN/40 с профилем","39009":"Комплект Armadillo (Армадилло) для раздвижных дверей SLD.Supervision/100","38991":"Комплект Armadillo (Армадилло) для синхронного открывания дверей SLD.Comfort-PRO.SET4.synchron/80 (Comfort - PRO SET 4)","38995":"Комплект Armadillo (Армадилло) для телескопического открывания SLD.Comfort-PRO.SET5.telescope/80 (Comfort - PRO SET 5)","34141":"Комплект роликов Armadillo (Армадилло) для раздвижных дверей SLD.Comfort.SET.rollers/80 (Comfort 80/4 kit)","38355":"Комплект роликов Punto (Пунто) для раздвижных дверей SLD.SoftLine.SET.rollers/45-4 (Soft LINE 45/4)","49569":"Комплект Armadillo (Армадилло) для раздвижных профильных дверей SLD.Comfort-PRO.SET1.PROF rollers/80","36073":"Комплект роликов Armadillo (Армадилло) для раздвижных дверей SLD.Comfort.SET.rollers/60 (DIY Comfort 60/4 kit)","38357":"Комплект роликов Punto (Пунто) для раздвижных дверей SLD.SoftLine.SET.rollers/55-4 (Soft LINE 55/4)","49571":"Комплект Armadillo (Армадилло) для раздвижных профильных дверей SLD.Comfort-PRO.SET2.PROF soft close/80","58039":"Комплект Armadillo (Армадилло) для раздвижных дверей SLD.Scope.SET3.soft close+roller/80","60997":"Верхняя Armadillo (Армадилло) направляющая SLD.Comfort-PRO/2000 track AL алюминий","61005":"Верхняя Armadillo (Армадилло) направляющая SLD.Comfort-PRO/3000 track AL алюминий","61009":"Верхняя Armadillo (Армадилло) направляющая SLD.Comfort-PRO/3000 track BL черный","43199":"Верхняя Armadillo (Армадилло) направляющая Comfort-PRO 80/2,3/4000 track (4 м)","36555":"Верхняя Armadillo (Армадилло) направляющая Comfort R 60/80/1,8/2000 track (2 м)","37083":"Верхняя Armadillo (Армадилло) направляющая Comfort R 60/80/1,8/3000 track (3 м)","46673":"Верхняя Punto (Пунто) направляющая Soft LINE 45/55/1,5/2000 track (2м)","46675":"Верхняя Punto (Пунто) направляющая Soft LINE 45/55/1,5/3000 track (3 м)","46671":"Нижняя Punto (Пунто) направляющая Soft LINE 45/55/1000 track (1 м)","46677":"Нижняя Punto (Пунто) направляющая Soft LINE 45/55/1500 track (1,5 м)","43941":"Нижний Armadillo (Армадилло) направляющий ролик SLD.Comfort/Comfort-PRO.bottom roller","59099":"Пластиковый Armadillo (Армадилло) нижний поводок SLD.Comfort/Comfort-PRO.bottom catch","62397":"Невидимый Armadillo (Армадилло) нижний ролик для SLD.Comfort-PRO.PROF/telescope invisible bottom roller","43203":"Нижний Armadillo (Армадилло) направляющий ролик SLD.Comfort-PRO/telescope.bottom roller","40207":"Раздвижная Armadillo (Армадилло) система HIDDEN/80 с профилем","59261":"Комплект Armadillo (Армадилло) для раздвижных профильных дверей SLD.Comfort-PRO.SET4.PROF synchron/80","49573":"Комплект Armadillo (Армадилло) для профильных телескопических дверей SLD.Comfort-PRO.SET5.PROF telescope/80","65359":"Комплект Armadillo (Армадилло) для телескопического открывания SLD.Scope.SET6.telescope/80","58041":"Комплект Armadillo (Армадилло) для телескопического открывания SLD.Scope.SET5.telescope/80","65361":"Комплект Armadillo (Армадилло) для стационарного полотна SLD.Scope.SET.FIX","58109":"Комплект Armadillo (Армадилло) монтажных пластин SLD.Comfort-PRO.PROF/telescope.static door plates","43201":"Комплект Armadillo (Армадилло) монтажных пластин SLD.Comfort-PRO/telescope.static door plates","60685":"Пенал для скрытой раздвижной Armadillo (Армадилло) системы SLD.Comfort-PENAL caseta 900/2300","61055":"Пенал для скрытой раздвижной Armadillo (Армадилло) системы SLD.Comfort-PENAL caseta 900/2900","61053":"Пенал для скрытой раздвижной Armadillo (Армадилло) системы SLD.Comfort-PENAL caseta 900/2600","61199":"Удлинитель Armadillo (Армадилло) для пенала SLD.Comfort-PENAL extension 100","60559":"Толкатель Armadillo (Армадилло) скрытого монтажа SLD.Comfort-PENAL K-push","63861":"Комплект Armadillo (Армадилло) для обрамления пенала SLD.Comfort-PENAL frame 1800/2300 BL","61313":"Комплект Armadillo (Армадилло) для обрамления пенала SLD.Comfort-PENAL frame 900/2900 AL","63859":"Комплект Armadillo (Армадилло) для обрамления пенала SLD.Comfort-PENAL frame 1800/2300 AL","60823":"Комплект Armadillo (Армадилло) для обрамления пенала для двухстворчатой двери SLD.Comfort-PENAL frame 1800/2900 AL","57913":"Комплект Armadillo (Армадилло) для обрамления пенала SLD.Comfort-PENAL frame 900/2300 AL","62983":"Комплект Armadillo (Армадилло) для обрамления пенала SLD.Comfort-PENAL frame 900/2300 WH","61315":"Комплект Armadillo (Армадилло) для обрамления пенала SLD.Comfort-PENAL frame 900/2900 BL","60821":"Комплект Armadillo (Армадилло) для обрамления пенала для двухстворчатой двери SLD.Comfort-PENAL frame 1800/2900 BL","57911":"Комплект Armadillo (Армадилло) для обрамления пенала SLD.Comfort-PENAL frame 900/2300 BL","63151":"Стеновой Armadillo (Армадилло) профиль SLD.Comfort-PRO/2000 bracket AL алюминий","63163":"Соединительный Armadillo (Армадилло) профиль SLD.Comfort-PRO/3000 connector AL алюминий","63157":"Стеновой Armadillo (Армадилло) профиль SLD.Comfort-PRO/3000 bracket AL алюминий","63155":"Стеновой Armadillo (Армадилло) профиль SLD.Comfort-PRO/2000 bracket BL черный","63159":"Стеновой Armadillo (Армадилло) профиль SLD.Comfort-PRO/3000 bracket BL черный","63165":"Соединительный Armadillo (Армадилло) профиль SLD.Comfort-PRO/3000 connector BL черный","43231":"Кронштейн Armadillo (Армадилло) регулировочный SLD.Comfort-PRO/telescope.tuning bracket","60649":"Соединительный Armadillo (Армадилло) кронштейн профилей SLD.Scope 9/6/30 connector (80 pcs)","62395":"Монтажная пластина Armadillo (Армадилло) для SLD.Comfort-PRO.PROF/telescope mounting plate","37493":"Монтажный уголок Armadillo (Армадилло) для верхней направляющей Comfort R","60643":"Винты Armadillo (Армадилло) для соединения профилей SLD/SWD.Scope М4/18 screw (8 pcs)","60647":"Крепеж Armadillo (Армадилло) для профиля крышки SLD.Scope 9/5/30 bracket (60 pcs)","33351":"Монтажный уголок Armadillo (Армадилло) для верхней направляющей SLD.Comfort-PRO.track bracket","60645":"Щеточный Armadillo (Армадилло) уплотнитель вертикальный SLD.Scope 5/4 seal (6,5 m)","58049":"Уплотнитель Armadillo (Армадилло) для стекла 8 мм. SLD/SWD.Scope 12/12/3500 seal","60651":"Уплотнитель Armadillo (Армадилло) направляющего трека SLD.Scope 8/4 seal BL (6,1 m)","62289":"Торцевая заглушка Armadillo (Армадилло) для верхней направляющей с крышкой SLD.Comfort-PRO.End cap AL Алюминий (2 шт.)","61007":"Декоративная Armadillo (Армадилло) планка SLD.Comfort-PRO/3000 cover AL алюминий","60999":"Декоративная Armadillo (Армадилло) планка SLD.Comfort-PRO/2000 cover AL алюминий","62291":"Торцевая заглушка Armadillo (Армадилло) для верхней направляющей с крышкой SLD.Comfort-PRO.End cap BL черный (2 шт.)","61011":"Декоративная Armadillo (Армадилло) планка SLD.Comfort-PRO/3000 cover BL черный","61003":"Декоративная Armadillo (Армадилло) планка SLD.Comfort-PRO/2000 cover BL черный","66031":"Направляющий Armadillo (Армадилло) трек SLD.Scope 45/41/4000 track (4 м)","58075":"Направляющий Armadillo (Армадилло) трек SLD.Scope 45/41/3000 track (3 м)","58065":"Шаблон Armadillo (Армадилло) для сверления рамы SWD.Scope.stencil","58063":"Шаблон Armadillo (Армадилло) для ремня синхронизации SLD.Scope 36/24/50 stencil","65367":"Рейка Armadillo (Армадилло) декоративная SWD/SLD.Scope 14/16/3200 AL","65363":"Рейка Armadillo (Армадилло) разделительная SWD/SLD.Scope 36/16/3200 AL","66023":"Декоративная Armadillo (Армадилло) соединительная крышка SLD.Scope 34/3/4000 cover AL (4 м)","66027":"Карниз Armadillo (Армадилло) горизонтальный SLD.Scope 35/3/4000 rail AL (4 м)","66033":"Карниз Armadillo (Армадилло) вертикальный SLD.Scope 5/45/4000 rail AL (4 м)","66019":"Декоративная Armadillo (Армадилло) крышка SLD.Scope 17/3/4000 cover AL (4 м)","65365":"Рейка Armadillo (Армадилло) разделительная SWD/SLD.Scope 36/16/3200 BL","65369":"Рейка Armadillo (Армадилло) декоративная SWD/SLD.Scope 14/16/3200 BL","66025":"Декоративная Armadillo (Армадилло) соединительная крышка SLD.Scope 34/3/4000 cover BL (4 м)","66035":"Карниз Armadillo (Армадилло) вертикальный SLD.Scope 5/45/4000 rail BL (4 м)","66029":"Карниз Armadillo (Армадилло) горизонтальный SLD.Scope 35/3/4000 rail BL (4 м)","66021":"Декоративная Armadillo (Армадилло) крышка SLD.Scope 17/3/4000 cover BL (4 м)","58085":"Крышка вертикальная Armadillo (Армадилло) под щетку SLD.Scope 43/16/3200 cover AL (3,2 м)","58093":"Карниз Armadillo (Армадилло) горизонтальный SLD.Scope 35/3/3200 rail AL (3,2 м)","58105":"Декоративная Armadillo (Армадилло) соединительная крышка SLD.Scope 34/3/3200 cover AL (3,2 м)","58081":"Вертикальный Armadillo (Армадилло) профиль SWD/SLD.Scope 37/13/3200 profile AL (3,2 м)","58089":"Крышка Armadillo (Армадилло) вертикальная SWD/SLD.Scope 40/16/3200 cover AL (3,2 м)","58097":"Карниз Armadillo (Армадилло) вертикальный SLD.Scope 5/45/3200 rail AL (3,2 м)","58077":"Горизонтальный Armadillo (Армадилло) профиль SWD/SLD.Scope 37/35/3200 profile AL (3,2 м)","58101":"Декоративная Armadillo (Армадилло) крышка SLD.Scope 17/3/3200 cover AL (3,2 м)","58087":"Крышка вертикальная Armadillo (Армадилло) под щетку SLD.Scope 43/16/3200 cover BL (3,2 м)","58103":"Декоративная Armadillo (Армадилло) крышка SLD.Scope 17/3/3200 cover BL (3,2 м)","58083":"Вертикальный Armadillo (Армадилло) профиль SWD/SLD.Scope 37/13/3200 profile BL (3,2 м)","58099":"Карниз Armadillo (Армадилло) вертикальный SLD.Scope 5/45/3200 rail BL (3,2 м)","58107":"Декоративная Armadillo (Армадилло) соединительная крышка SLD.Scope 34/3/3200 cover BL (3,2 м)","58095":"Карниз Armadillo (Армадилло) горизонтальный SLD.Scope 35/3/3200 rail BL (3,2 м)","58091":"Крышка Armadillo (Армадилло) вертикальная SWD/SLD.Scope 40/16/3200 cover BL (3,2 м)","58079":"Горизонтальный Armadillo (Армадилло) профиль SWD/SLD.Scope 37/35/3200 profile BL (3,2 м)","61877":"Ручка Punto (Пунто) для раздвижных дверей SH.SLQ152.010 (Soft LINE SLQ-010) SN мат.никель","26673":"Набор Armadillo (Армадилло) для раздвижных дверей SH.LD152.KIT011-BK (SH011-BK) SN-3 матовый никель","35753":"Ручка Armadillo (Армадилло) для раздвижных дверей SH.URB153.010 (SH010 URB) SN-3 матовый никель","35755":"Ручка Armadillo (Армадилло) для раздвижных дверей SH.URB153.010 (SH010 URB) АВ-7 бронза","26667":"Набор Armadillo (Армадилло) для раздвижных дверей SH.LD152.KIT011-BK (SH011-BK) AB-7 бронза","61887":"Защелка Punto (Пунто) с ручками для раздвижных дверей SH.SLQ152.011 (Soft LINE SLQ-011) SN мат.никель","35773":"Защелка Armadillo (Армадилло) с ручками для раздвижных дверей SH.URB153.KIT011-BK (SH011 URB) OB-13 античная бронза"}};async function read(file){return {...(await api.rows([dictionariesByFile[file]]))[0],...saved53[file]}}
const markup="<section id=\"mdp-estimate\" class=\"hp-width hp-calc\" aria-labelledby=\"hp-quote\">\n <div><div class=\"hp-kicker\">Расчёт стоимости</div><h2 id=\"hp-quote\">Сколько стоит <em>комплект?</em></h2></div>\n <div><p>Выберите модель и укажите размеры в карточке. Добавьте двери, покрытие и фурнитуру в общую корзину. Для нескольких комнат удобно собрать <a class=\"hp-quote-link\" href=\"/dveri-na-kvartiru\">проект квартиры</a>.</p>\n <div class=\"hp-actions\"><button type=\"button\" class=\"hp-btn hp-gold\" data-picker=\"calc\"><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-calc\"/></svg>Рассчитать стоимость</button>\n <button type=\"button\" class=\"hp-btn hp-outline\" data-basket><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-bag\"/></svg><span>Корзина</span></button></div></div>\n</section>\n<section class=\"hp-width hp-section hp-match\" id=\"mdp-why\" aria-labelledby=\"mdp-title-w\">\n <div class=\"hp-matchcopy\"><div class=\"hp-kicker\">Подбор по фото</div>\n <h2 id=\"mdp-title-w\">Двери и пол <em>в одном стиле</em></h2>\n <p>Выберите оттенок двери и посмотрите, как он сочетается с полом и ручками.</p>\n <div class=\"hp-tones\" role=\"group\" aria-label=\"Оттенок двери\"><button type=\"button\" data-tone=\"milk\" data-origin=\"https://static.tildacdn.com/tila3763-3632-4133-b332-316334383332/____-2.png\" data-tip=\"Светлая дверь со стеклом, пол под натуральный камень и латунные ручки.\" aria-pressed=\"true\"><i></i>Молочный</button><button type=\"button\" data-tone=\"walnut\" data-origin=\"https://static.tildacdn.com/tila3537-6336-4132-a335-666235386439/____-3.png\" data-tip=\"Дверь в оттенке ореха, светлый бежевый пол и бронзовые ручки.\" aria-pressed=\"false\"><i></i>Орех</button><button type=\"button\" data-tone=\"graphite\" data-origin=\"https://static.tildacdn.com/tila6534-3436-4562-a537-653033626230/___.png\" data-tip=\"Графитовая дверь, пол под тёплый дуб и чёрные матовые ручки.\" aria-pressed=\"false\"><i></i>Графит</button></div>\n <p id=\"hp-caption\" aria-live=\"polite\"></p>\n <a class=\"hp-btn hp-dark\" href=\"https://t.me/Van_Aleksandr_Z\" target=\"_blank\" rel=\"noopener noreferrer\" data-match>Обсудить в Telegram <svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-out\"/></svg></a>\n </div>\n <div class=\"hp-example\" data-mood=\"milk\"><img src=\"@asset/milk.webp\" data-origin=\"https://static.tildacdn.com/tila3763-3632-4133-b332-316334383332/____-2.png\" alt=\"Молочная дверь со стеклом и латунной ручкой\" loading=\"lazy\" decoding=\"async\" width=\"800\" height=\"450\"></div>\n</section>\n<section class=\"hp-width hp-section hp-process\" id=\"mdp-process\" aria-labelledby=\"mdp-title-p\">\n <div><div class=\"hp-kicker\">От замера до гарантии</div><h2 id=\"mdp-title-p\">Как мы работаем</h2>\n <a class=\"hp-link\" href=\"tel:+79168371959\">Обсудить заказ <svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-phone\"/></svg></a></div>\n <div class=\"hp-steps\"><details open><summary><span>01</span>Подбор по фото и размерам<svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-plus\"/></svg></summary><p>Пришлите фото комнаты или проёма и укажите город. Александр предложит двери, покрытие и ручки в подходящих оттенках и под ваш бюджет.</p></details>\n<details><summary><span>02</span>Замер<svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-plus\"/></svg></summary><p>Для первого расчёта достаточно примерных размеров. Если нужен точный замер, согласуем время выезда.</p></details>\n<details><summary><span>03</span>Расчёт комплекта<svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-plus\"/></svg></summary><p>К дверям подберём коробки, наличники и фурнитуру. Для пола рассчитаем количество материала с учётом раскладки. Отдельно укажем стоимость товаров, доставки и монтажа.</p></details>\n<details><summary><span>04</span>Доставка<svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-plus\"/></svg></summary><p>Согласуем стоимость и сроки, оформим заказ напрямую у фабрики и привезём по указанному адресу.</p></details>\n<details><summary><span>05</span>Монтаж и гарантия<svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-plus\"/></svg></summary><p>Если нужна установка, организуем монтаж. После приёмки заказа останемся на связи по вопросам гарантии.</p></details></div>\n</section>\n<section class=\"hp-width hp-section\" id=\"mdp-gallery\" aria-labelledby=\"mdp-title-g\">\n <div class=\"hp-intro\"><div><div class=\"hp-kicker\">Галерея</div><h2 id=\"mdp-title-g\">Идеи для интерьера</h2></div><button type=\"button\" class=\"hp-link\" data-chat=\"design\">Подобрать сочетание <svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-out\"/></svg></button></div>\n <div class=\"hp-wall\"><a class=\"hp-shot\" href=\"https://static.tildacdn.com/tila6366-3663-4035-a339-623434313036/______.png\" data-shot=\"kitchen\" aria-label=\"Увеличить фото. Кухня-гостиная в тёплых тонах\"><img src=\"@asset/kitchen-small.webp\" data-origin=\"https://static.tildacdn.com/tila6366-3663-4035-a339-623434313036/______.png\" alt=\"Кухня-гостиная в тёплых тонах\" loading=\"lazy\" decoding=\"async\" width=\"800\" height=\"450\"><i><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-zoom\"/></svg></i></a>\n<a class=\"hp-shot\" href=\"https://static.tildacdn.com/tila6336-6364-4833-b434-653934636261/_____.png\" data-shot=\"wood\" aria-label=\"Увеличить фото. Светлое дерево и тёмная стена\"><img src=\"@asset/wood-small.webp\" data-origin=\"https://static.tildacdn.com/tila6336-6364-4833-b434-653934636261/_____.png\" alt=\"Светлое дерево и тёмная стена\" loading=\"lazy\" decoding=\"async\" width=\"800\" height=\"450\"><i><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-zoom\"/></svg></i></a>\n<a class=\"hp-shot\" href=\"https://static.tildacdn.com/tila3265-6335-4761-b866-633539646530/____.png\" data-shot=\"bedroom\" aria-label=\"Увеличить фото. Спальня с деревянными панелями\"><img src=\"@asset/bedroom-small.webp\" data-origin=\"https://static.tildacdn.com/tila3265-6335-4761-b866-633539646530/____.png\" alt=\"Спальня с деревянными панелями\" loading=\"lazy\" decoding=\"async\" width=\"800\" height=\"450\"><i><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-zoom\"/></svg></i></a>\n<a class=\"hp-shot\" href=\"https://static.tildacdn.com/tila3531-3265-4466-a630-313830373162/___.png\" data-shot=\"office\" aria-label=\"Увеличить фото. Светлый пол и ореховая мебель в кабинете\"><img src=\"@asset/office-small.webp\" data-origin=\"https://static.tildacdn.com/tila3531-3265-4466-a630-313830373162/___.png\" alt=\"Светлый пол и ореховая мебель в кабинете\" loading=\"lazy\" decoding=\"async\" width=\"800\" height=\"450\"><i><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-zoom\"/></svg></i></a>\n<a class=\"hp-shot\" href=\"https://static.tildacdn.com/tila3132-3135-4131-b437-343334656234/_____.png\" data-shot=\"stone\" aria-label=\"Увеличить фото. Гостиная с отделкой под камень\"><img src=\"@asset/stone-small.webp\" data-origin=\"https://static.tildacdn.com/tila3132-3135-4131-b437-343334656234/_____.png\" alt=\"Гостиная с отделкой под камень\" loading=\"lazy\" decoding=\"async\" width=\"800\" height=\"450\"><i><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-zoom\"/></svg></i></a>\n<a class=\"hp-shot\" href=\"https://static.tildacdn.com/tila6534-3436-4562-a537-653033626230/___.png\" data-shot=\"graphite\" aria-label=\"Увеличить фото. Контрастная дверь и тёплая подсветка\"><img src=\"@asset/graphite-small.webp\" data-origin=\"https://static.tildacdn.com/tila6534-3436-4562-a537-653033626230/___.png\" alt=\"Контрастная дверь и тёплая подсветка\" loading=\"lazy\" decoding=\"async\" width=\"800\" height=\"450\"><i><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-zoom\"/></svg></i></a>\n</div>\n</section>\n<nav id=\"mdp-side-navigation\" aria-label=\"Разделы страницы\"><a href=\"#mdp-home\" aria-label=\"Главная\"><span>Главная</span></a><a href=\"#mdp-categories\" aria-label=\"Каталог\"><span>Каталог</span></a><a href=\"#mdp-estimate\" aria-label=\"Расчёт\"><span>Расчёт</span></a><a href=\"#mdp-why\" aria-label=\"Подбор по фото\"><span>Подбор по фото</span></a><a href=\"#mdp-process\" aria-label=\"Как работаем\"><span>Как работаем</span></a><a href=\"#mdp-gallery\" aria-label=\"Интерьеры\"><span>Интерьеры</span></a><a href=\"#mdp-personal-contacts\" aria-label=\"Контакты\"><span>Контакты</span></a></nav>\n<button type=\"button\" id=\"hp-backtop\" aria-label=\"Наверх\" hidden><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-up\"/></svg></button>\n<dialog id=\"hp-select\" class=\"hp-dialog\" aria-labelledby=\"hp-choose-title\">\n <div class=\"hp-cap\"><button type=\"button\" class=\"hp-round hp-x\" data-exit autofocus aria-label=\"Закрыть выбор\"><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-close\"/></svg></button><h3 id=\"hp-choose-title\"></h3></div>\n <div class=\"hp-tabs\" role=\"group\" aria-label=\"Категория\"></div>\n <p class=\"hp-hint\"></p><div class=\"hp-choices\"></div>\n <button type=\"button\" class=\"hp-btn hp-dark\" data-chat=\"estimate\"><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-chat\"/></svg>Помощь с расчётом</button>\n</dialog>\n<dialog id=\"hp-chat\" class=\"hp-dialog\" aria-labelledby=\"hp-chat-title\">\n <div class=\"hp-cap\"><button type=\"button\" class=\"hp-round hp-x\" data-exit autofocus aria-label=\"Закрыть контакты\"><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-close\"/></svg></button><h3 id=\"hp-chat-title\">Чат с Александром</h3></div>\n <p>Для MAX и ВКонтакте скопируйте сообщение и вставьте его в чат.</p>\n <textarea rows=\"3\" aria-label=\"Сообщение менеджеру\" maxlength=\"800\"></textarea>\n <button type=\"button\" class=\"hp-link\" data-clipboard><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-copy\"/></svg><span aria-live=\"polite\">Скопировать текст</span></button>\n <a class=\"hp-direct\" href=\"https://t.me/Van_Aleksandr_Z\" target=\"_blank\" rel=\"noopener noreferrer\">Telegram<svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-out\"/></svg></a><a class=\"hp-direct\" href=\"https://max.ru/u/f9LHodD0cOJnULMDpP8cQ94MxKoKKh0OWurhBWiEcGwXCg6Bmn4XB3pjXRQ\" target=\"_blank\" rel=\"noopener noreferrer\">MAX<svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-out\"/></svg></a><a class=\"hp-direct\" href=\"https://vk.ru/van.aleksandr\" target=\"_blank\" rel=\"noopener noreferrer\">ВКонтакте<svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-out\"/></svg></a><a class=\"hp-direct\" href=\"tel:+79168371959\">8 916 837-19-59 <svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-phone\"/></svg></a>\n</dialog>\n<dialog id=\"hp-favorites\" class=\"hp-dialog\" aria-labelledby=\"hp-fav-title\">\n <div class=\"hp-cap\"><button type=\"button\" class=\"hp-round hp-x\" data-exit autofocus aria-label=\"Закрыть избранное\"><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-close\"/></svg></button><h3 id=\"hp-fav-title\">Избранное <span data-saved-count></span></h3></div>\n <p role=\"status\"></p><div class=\"hp-choices\"></div><button type=\"button\" class=\"hp-btn hp-dark\" data-catalog>К каталогу <svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-right\"/></svg></button>\n <template id=\"hp-remove-template\"><button type=\"button\" class=\"hp-round hp-remove\" title=\"Удалить из избранного\"><svg aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 24 24\"><path d=\"M3 6h18M9 6V3h6v3M5 6l1 14a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1l1-14M10 10v7m4-7v7\"/></svg></button></template>\n</dialog>\n<dialog id=\"hp-photo\" class=\"hp-dialog\" aria-label=\"Фото интерьера\">\n <button type=\"button\" class=\"hp-round hp-x\" data-exit autofocus aria-label=\"Закрыть фото\"><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-close\"/></svg></button><img alt=\"\">\n <div class=\"hp-toolbar\"><div class=\"hp-description\"><span aria-live=\"polite\"></span><a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://t.me/Van_Aleksandr_Z\">Хочу похожий интерьер <svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-out\"/></svg></a></div><button class=\"hp-round\" type=\"button\" data-photo=\"-1\" aria-label=\"Предыдущее фото\"><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-left\"/></svg></button><button class=\"hp-round\" type=\"button\" data-photo=\"1\" aria-label=\"Следующее фото\"><svg aria-hidden=\"true\" focusable=\"false\"><use href=\"#hp-i-right\"/></svg></button></div>\n</dialog>\n";
   const template=document.createElement('template');
   template.innerHTML=markup.replaceAll('@asset/',path('media/'));
   root.addEventListener('error',e=>{
     const node=e.target;
     if(node.tagName!=='IMG'||node.id==='hp-first')return;
     const original=node.dataset.origin;
     if(original&&node.src!==original){
       node.closest('picture')?.querySelector('source')?.remove();
       node.removeAttribute('srcset');node.src=original;
     }else node.hidden=true;
   },true);
const svg=document.createElement("template");svg.innerHTML="<svg width=\"0\" height=\"0\" class=\"hp-defs\" aria-hidden=\"true\"><symbol viewBox=\"0 0 24 24\" id=\"hp-i-right\"><path d=\"M4 12h16m-7-7 7 7-7 7\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"hp-i-left\"><path d=\"M20 12H4m7-7-7 7 7 7\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"hp-i-out\"><path d=\"M5 19 19 5M5 5h14v14\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"hp-i-up\"><path d=\"M12 20V4m-7 7 7-7 7 7\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"hp-i-down\"><path d=\"M12 4v16m7-7-7 7-7-7\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"hp-i-plus\"><path d=\"M5 12h14M12 5v14\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"hp-i-close\"><path d=\"M5 5l14 14M19 5 5 19\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"hp-i-heart\"><path d=\"M12 21 3.8 13A6 6 0 1 1 12 4.8 6 6 0 1 1 20.2 13Z\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"hp-i-chat\"><path d=\"M19 3a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-6 4V5a2 2 0 0 1 2-2ZM8 9h8m-8 4h5\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"hp-i-bag\"><path d=\"M4 8h16l1 13H3L4 8Zm4 0V6a4 4 0 0 1 8 0v2\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"hp-i-phone\"><path d=\"M7.5 3h-3A1.5 1.5 0 0 0 3 4.7 18 18 0 0 0 19.3 21a1.5 1.5 0 0 0 1.7-1.5v-3L16 14l-2.1 2.1A15 15 0 0 1 8 10.2L10 8 7.5 3Z\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"hp-i-copy\"><path d=\"M9 9h12v12H9zM5 15H3V3h12v2\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"hp-i-calc\"><path d=\"M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM8 6h8v3H8zM8 13h.2M12 13h.2m3.8 0h.2M8 17h.2M12 17h.2m3.8 0h.2\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"hp-i-gift\"><path d=\"M3 9h18v4H3zM5 13v8h14v-8M12 9v12m0-12C12 3 6 1 6 5.5 6 9 10 9 12 9Zm0 0c0-6 6-8 6-3.5S14 9 12 9Z\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"hp-i-zoom\"><path d=\"M4 10V4h6m4 0h6v6m-16 4v6h6m4 0h6v-6\"/></symbol></svg>\n";
for(const sym of svg.content.querySelectorAll("symbol"))if(!document.getElementById(sym.id))$(".hp-defs").append(sym);
if(!root.querySelector('#mdp-personal-contacts')||root.dataset.ready==='1')return;root.querySelector('#mdp-personal-contacts').before(template.content);start();root.dataset.ready='1';
 function start(){
   const dialogs=all('dialog'),select=$('#hp-select'),chat=$('#hp-chat'),viewer=$('#hp-photo'),saved=$('#hp-favorites');
   const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
   const telegram=text=>'https://t.me/Van_Aleksandr_Z?text='+encodeURIComponent('Здравствуйте, Александр! '+text);
   function syncHeader(){
     document.dispatchEvent(new CustomEvent('mdp:cart:visibility',{detail:{open:!!document.querySelector('[data-mdp-cart-modal].open')}}));
   }
   function show(d){
     if(!d.open)d.showModal();
     d.scrollTop=0;syncHeader();
   }
   document.addEventListener('close',e=>{
     if(e.target.matches?.('#mdp-front dialog,dialog#fg-chat'))syncHeader();
   },true);
   for(const d of dialogs){
     d.querySelector('[data-exit]').onclick=()=>d.close();
     d.addEventListener('click',e=>{
       if(e.target!==d)return;
       const r=d.getBoundingClientRect();
       if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();
     });
   }
   window.addEventListener('pagehide',()=>dialogs.forEach(d=>{if(d.open)d.close();}));
   function controls(scope,key,fn){
     all('[data-'+key+']').forEach(el=>el.onclick=()=>fn(Number(el.dataset[key])));
     scope.addEventListener('keydown',e=>{
       if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();fn(e.key==='ArrowRight'?1:-1);}
     });
     let start;
     scope.addEventListener('touchstart',e=>{
       start=e.touches.length===1&&!e.target.closest('button,a')?e.touches[0]:null;
     },{passive:true});
     scope.addEventListener('touchend',e=>{
       if(!start||e.touches.length)return;
       const t=e.changedTouches[0],x=t.clientX-start.clientX,y=t.clientY-start.clientY;
       if(Math.abs(x)>50&&Math.abs(x)>1.65*Math.abs(y))fn(x<0?1:-1);
       start=null;
     },{passive:true});
   }
   async function loadPhoto(file,origin){
     const im=new Image();
     im.decoding='async';
     try{im.src=path('media/'+file+'.webp');await im.decode();}
     catch{im.src=origin;await im.decode();}
     return im;
   }
   const scenes=[
     ['interior','mezhkomnatnye-dveri','Межкомнатные двери','living','Светлая дверь в гостиной с панорамными окнами'],
     ['entrance','vhodnye-dveri','Входные двери','entrance','Входная дверь в загородном доме'],
     ['','laminat','Ламинат','laminate','Дубовый оттенок ламината в гостиной']
   ];
   const pin=$('[data-pin]'),layer=$('.hp-scenes');
   let frame=0,displayed=0,revision=0;
   async function slide(step){
     const n=frame=(frame+step+scenes.length)%scenes.length,ticket=++revision;
     const [kind,slug,title,file,alt]=scenes[n];
     const old=layer.querySelector('.hp-active')||layer.querySelector('picture');
     let next=layer.querySelector('picture');
     if(n&&n!==displayed){
       const origin=$('.hp-category[href="/'+slug+'"] img').dataset.origin;
       try{next=await loadPhoto(file,origin);}catch{if(ticket===revision)frame=displayed;return;}
     }
     if(ticket!==revision||displayed===n)return;
     displayed=n;
     if(n){next.alt=alt;next.dataset.origin=$('.hp-category[href="/'+slug+'"] img').dataset.origin;layer.append(next);}
     if(old!==next){
       old.classList.remove('hp-active');old.setAttribute('aria-hidden','true');
       next.classList.add('hp-active');next.setAttribute('aria-hidden','false');
       if(old.tagName==='IMG')setTimeout(()=>old.remove(),550);
     }
     pin.href=site+slug;pin.dataset.pin=kind;pin.querySelector('span').textContent=title;
     if(kind)pin.setAttribute('aria-haspopup','dialog');else pin.removeAttribute('aria-haspopup');
     $('.hp-meter b').textContent='0'+(n+1);
     $('.hp-meter').style.setProperty('--pos',(n*100)+'%');
   }
   layer.querySelector('picture').classList.add('hp-active');
   pin.dataset.pin='interior';pin.setAttribute('aria-haspopup','dialog');
   controls($('#mdp-home'),'slide',slide);

   // Для расчёта открываем соответствующий каталог сразу у выбора товара.
   const groups={
     interior:{name:'Межкомнатные',hint:'Выберите модель. Укажите размер и комплектацию в карточке, чтобы увидеть стоимость двери с погонажем.',
       items:[['albero','ALBERO','Коллекции и покрытия','al-catalog'],['utdoors','UTDOORS','Цвета и варианты остекления','mdp-interior-products'],['vfd','ВФД','Владимирская фабрика дверей','mdp-interior-products']]},
     entrance:{name:'Входные',hint:'Посмотрите цены готовых дверей или соберите свою комплектацию в конструкторе фабрики.',
       items:[['vhodnye-dveri','Готовые двери','В квартиру или загородный дом','entrance-catalog'],['vh-utdoors','UTDOORS','Полотно и сменная панель','entrance-catalog'],['cmdoors','COMMAND DOORS','Панели, замки и фурнитура','entrance-catalog'],['vandraft','VANDRAFT','Обе стороны двери, ручки и опции','entrance-catalog']]},
     floor:{name:'Пол',hint:'Выберите покрытие, откройте понравившийся декор и укажите размеры комнаты или площадь помещения.',
       items:[['laminat','Ламинат','Пачки и подложка','mdp-egger-catalog'],['linoleum','Линолеум','Ширины рулона и стоимость отреза','mdp-linoleum-catalog']]},
     hardware:{name:'Фурнитура',hint:'В карточке выберите исполнение и количество. Цену фурнитуры подтвердит менеджер.',
       items:[['furnitura','Фурнитура','Ручки, петли, защёлки и комплекты','furnitura-catalog']]}
   };
   const rows=Object.values(groups).flatMap(g=>g.items);
   const itemLink=(url,name,note)=>{
     const link=document.createElement('a'),caption=document.createElement('span');
     const b=document.createElement('b'),small=document.createElement('small');
     link.href=url;small.textContent=note;b.textContent=name;caption.append(b,small);
     link.append(caption,$('.hp-category svg').cloneNode(true));
     return link;
   };
   let active='interior',mode='doors';
   function choose(group){
     active=group;
     all('[data-group]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.group===active)));
     const current=groups[active];
     $('.hp-hint').textContent=current.hint;
     $('.hp-hint').hidden=mode!=='calc';
     $('#hp-select .hp-choices').replaceChildren(...current.items.map(([slug,label,info,anchor])=>
       itemLink(site+slug+(mode==='calc'?'#'+anchor:''),label,info)));
     select.scrollTop=0;
   }
   function openSelect(type,initial='interior'){
     mode=type;
     $('#hp-choose-title').textContent=mode==='calc'?'Что рассчитать?':'Выберите двери';
     $('.hp-tabs').replaceChildren(...Object.entries(groups).slice(0,mode==='calc'?4:2).map(([k,v])=>{
       const b=document.createElement('button');b.type='button';b.dataset.group=k;
       b.textContent=v.name;b.onclick=()=>choose(k);return b;
     }));
     choose(initial);show(select);
   }
   for(const el of all('[data-picker]'))el.onclick=e=>{
     if(el.href&&(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey))return;
     e.preventDefault();openSelect(el.dataset.picker);
   };
   pin.onclick=e=>{
     if(!pin.dataset.pin||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
     e.preventDefault();openSelect('doors',pin.dataset.pin);
   };

   const note=$('#hp-chat textarea'),send=$('#hp-chat a'),copy=$('[data-clipboard]');
   note.oninput=()=>{send.href='https://t.me/Van_Aleksandr_Z?text='+encodeURIComponent(note.value);copy.querySelector('span').textContent='Скопировать текст';};
   for(const btn of all('[data-chat]'))btn.onclick=e=>{
     if(btn.href&&(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey))return;
     e.preventDefault();
     const ask={gift:'Подскажите, пожалуйста, условия акции на межкомнатные двери UTDOORS «Третья дверь в подарок».',
       design:'Помогите подобрать двери и пол по фото интерьера.',
       estimate:'Помогите рассчитать заказ. Меня интересует раздел «'+groups[active].name+'».'};
     note.value='Здравствуйте, Александр! '+ask[btn.dataset.chat];note.oninput();show(chat);
   };
   copy.onclick=async()=>{
     let ok=false;
     try{await navigator.clipboard.writeText(note.value);ok=true;}
     catch{note.focus();note.select();try{ok=document.execCommand('copy');}catch{}}
     copy.querySelector('span').textContent=ok?'Скопировано':'Выделите и скопируйте сообщение';
   };
   const swatches=all('[data-tone]'),example=$('.hp-example'),match=$('[data-match]'),caption=$('#hp-caption');
   let toneSeq=0;
   function setTone(button){
     for(const el of swatches)el.setAttribute('aria-pressed',String(button===el));
     caption.textContent=button.dataset.tip;example.dataset.mood=button.dataset.tone;
     match.href=telegram('Подберите, пожалуйста, похожее сочетание. '+button.dataset.tip+' '+button.dataset.origin);
   }
   swatches.forEach(btn=>btn.onclick=async()=>{
     const seq=++toneSeq;
     if(btn.getAttribute('aria-pressed')==='true'){setTone(btn);return;}
     caption.textContent='Загружаем интерьер…';
     try{
       const item=await loadPhoto(btn.dataset.tone,btn.dataset.origin);
       if(seq!==toneSeq)return;
       item.alt=btn.dataset.tip;example.replaceChildren(item);setTone(btn);
     }catch{if(seq===toneSeq)caption.textContent='Не удалось загрузить фото. Попробуйте ещё раз.';}
   });
   setTone(swatches[0]);
   const shots=all('[data-shot]');
   let photo=0;
   function gallery(i){
     photo=(i+shots.length)%shots.length;
     const link=shots[photo],im=viewer.querySelector('img');
     im.hidden=false;im.alt=link.querySelector('img').alt;im.dataset.origin=link.href;
     im.src=path('media/'+link.dataset.shot+'.webp');
     $('.hp-description span').textContent=photo+1+' / '+shots.length+' · '+im.alt;
     $('.hp-description a').href=telegram('Мне понравился интерьер «'+im.alt+'». Какие двери и пол подойдут? '+link.href);
   }
   controls(viewer,'photo',step=>gallery(photo+step));
   shots.forEach((a,i)=>a.onclick=e=>{
     if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
     e.preventDefault();gallery(i);show(viewer);
   });
   function basketCount(){
     const count=window.MDPCart?.getCount?.()||0;
     $('[data-basket] span').textContent='Корзина'+(count?' · '+count:'');
   }
   $('[data-basket]').onclick=()=>{
     if(window.MDPCart?.open)window.MDPCart.open();
     else document.querySelector('[data-mdp-cart-open]')?.click();
   };
   document.addEventListener('mdp:cart:updated',basketCount);
   basketCount();

   // У каждого каталога свой ключ. Названия загружаются только при открытии списка.
   const stores={albero:['mdp-albero-fav-1','aldoor'],utdoors:['mdpUTDoorsFavorites_v1','utdoor'],vfd:['mdpInteriorDoorsFavorites_v1','vfdoor']};
   const sources=rows.map(([slug,name])=>{
     const [key,query]=stores[slug]||['mdp-favorites-'+slug+'-v1',['laminat','linoleum'].includes(slug)?'floor':'item'];
     return {slug,name,key,query};
   });
   const dictionaries=new Map();
   const box=$('#hp-favorites .hp-choices'),info=$('#hp-favorites p');
   const empty='Здесь появятся товары, которые вы отметите сердечком в каталогах на этом устройстве.';
   let requestId=0;
   function favorites(){
     const found=[];
     for(const source of sources){
       try{
         const ids=JSON.parse(localStorage.getItem(source.key)||'[]');
         if(Array.isArray(ids))for(const id of new Set(ids)){
           if(typeof id==='string'&&id.trim())found.push({...source,id});
         }
       }catch{}
     }
     return found;
   }
   function favoritesCount(count=favorites().length){
     $('#hp-saved b').textContent=count;
     $('[data-saved-count]').textContent=count;
     $('#hp-saved').setAttribute('aria-label','Избранное, сохранено '+count);
     $('#hp-saved').classList.toggle('has-items',count>0);
   }
   function removeSaved(key,id,row){
     // Фильтруем актуальный список, чтобы не потерять добавления из другой вкладки.
     try{
       const ids=JSON.parse(localStorage.getItem(key)??'[]');
       if(!Array.isArray(ids))throw Error();
       if(ids.includes(id))localStorage.setItem(key,JSON.stringify(ids.filter(value=>value!==id)));
     }catch{
       info.textContent='Не удалось удалить товар. Разрешите сохранение данных сайта и попробуйте снова.';
       info.scrollIntoView({block:'nearest'});
       return;
     }
     const next=row.nextElementSibling||row.previousElementSibling;
     row.remove();
     favoritesCount();
     info.textContent=next?'Товар удалён из избранного.':empty;
     (next?.querySelector('.hp-remove')||$('[data-catalog]')).focus();
   }
   async function showSaved(){
     const ticket=++requestId,items=favorites();
     favoritesCount(items.length);
     info.textContent=items.length?'Загружаем избранное…':empty;
     box.replaceChildren();show(saved);
     if(!items.length)return;
     await Promise.all([...new Set(items.map(x=>x.slug))].map(async slug=>{
       if(!dictionaries.has(slug)){
         try{dictionaries.set(slug,await read('saved/'+slug+'.json'));}catch{}
       }
     }));
     if(ticket!==requestId||!saved.open)return;
     const entries=[];
     for(const {slug,id,name,query,key} of items){
       const names=dictionaries.get(slug);
       const label=names&&Object.prototype.hasOwnProperty.call(names,id)?names[id]:null;
       const section=slug==='vh-utdoors'?'Входные двери UTDOORS':slug==='utdoors'?'Межкомнатные двери UTDOORS':name;
       const u=new URL(site+slug);u.searchParams.set(query,id);
       const row=document.createElement('div'),remove=$('#hp-remove-template').content.firstElementChild.cloneNode(true);
       row.className='hp-saved-row';
       remove.setAttribute('aria-label','Удалить из избранного — '+section+', '+(label||id));
       remove.onclick=()=>removeSaved(key,id,row);
       row.append(itemLink(u.href,label||section,label?section:'Код товара · '+id),remove);
       entries.push(row);
     }
     box.replaceChildren(...entries);
     info.textContent='Нажмите на название, чтобы открыть карточку товара.';
   }
   $('#hp-saved').onclick=showSaved;
   $('[data-catalog]').onclick=()=>{saved.close();jump('mdp-categories');};
   window.addEventListener('storage',e=>{
     if(e.key!==null&&!sources.some(source=>source.key===e.key))return;
     if(saved.open)showSaved();else favoritesCount();
   });
   window.addEventListener('pageshow',()=>{favoritesCount();basketCount();syncHeader();});
   favoritesCount();

   const links=all('#mdp-side-navigation a'),sections=links.map(a=>$(a.hash)),top=$('#hp-backtop');
   const hero=$('#mdp-home');
   let scheduled=false,activeIndex=-1;
   function update(){
     scheduled=false;
     let index=0;
     sections.forEach((s,i)=>{if(s.getBoundingClientRect().top<=innerHeight*.38)index=i;});
     if(index!==activeIndex){
       links.forEach((l,i)=>i===index?l.setAttribute('aria-current','location'):l.removeAttribute('aria-current'));
       activeIndex=index;
     }
     top.hidden=scrollY<hero.offsetHeight*.8||sections.at(-1).getBoundingClientRect().top<innerHeight*.8;
   }
   function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(update);}}
   window.addEventListener('scroll',schedule,{passive:true});
   window.addEventListener('resize',schedule,{passive:true});update();
   function jump(id,initial=false){
     const el=document.getElementById(id);
     if(!el||!root.contains(el))return;
     el.scrollIntoView({block:'start',behavior:initial||reduced()?'instant':'smooth'});
   }
   top.onclick=()=>jump('mdp-home');
   links.forEach(a=>a.onclick=e=>{
     if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
     e.preventDefault();if(location.hash!==a.hash)history.pushState(null,'',a.hash);jump(a.hash.slice(1));
   });
   window.addEventListener('hashchange',()=>jump(location.hash.slice(1)));
   if(location.hash)requestAnimationFrame(()=>jump(location.hash.slice(1),true));
 }

});