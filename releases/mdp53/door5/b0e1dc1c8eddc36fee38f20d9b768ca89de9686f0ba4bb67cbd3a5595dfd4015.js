;(() => {
'use strict';
const tag=document.currentScript;
const local=tag && tag.hasAttribute('data-mdp-stage5');
if (!local && Object.hasOwn(window,'MDPDocs3')) return;
const section="utdoors",factory="UTDOORS",index={"4309dc97":["Серия М","M1 Светлый Бетон Черный Лакобель",[["Цвет","Светлый бетон"],["Тип покрытия","Экошпон"],["Конструкция","Щитовая"],["Тип двери","Остекленная"],["Толщина МДФ","10 мм"]]],"72372eb2":["Серия М","М1 Серый Бетон Черный Лакобель",[["Цвет","Серый бетон"],["Тип покрытия","Экошпон"],["Конструкция","Щитовая"],["Тип двери","Остекленная"],["Толщина МДФ","10 мм"]]],"f5b3f94c":["Серия М","M71 Светлый Бетон Черный Лакобель",[["Цвет","Светлый бетон"],["Тип покрытия","Экошпон"],["Конструкция","Щитовая"],["Тип двери","Остекленная"],["Толщина МДФ","10 мм"]]],"86d2a27f":["Серия М","M48 Светлый Бетон Черный Лакобель",[["Цвет","Светлый бетон"],["Тип покрытия","Экошпон"],["Конструкция","Щитовая"],["Тип двери","Остекленная"],["Толщина МДФ","10 мм"]]],"dd47dff7":["Серия М","M48 Темный Бетон Черный Лакобель",[["Цвет","Темный бетон"],["Тип покрытия","Экошпон"],["Конструкция","Щитовая"],["Тип двери","Остекленная"],["Толщина МДФ","10 мм"]]],"0bcbf1ca":["Серия М","M48 Серый Бетон Черный Лакобель",[["Цвет","Серый бетон"],["Тип покрытия","Экошпон"],["Конструкция","Щитовая"],["Тип двери","Остекленная"],["Толщина МДФ","10 мм"]]],"5b80941a":["Серия М","M58 Светлый Бетон Черный Лакобель",[["Цвет","Светлый бетон"],["Тип покрытия","Экошпон"],["Конструкция","Щитовая"],["Тип двери","Остекленная"],["Толщина МДФ","10 мм"]]],"6405aba0":["Серия М","M58 Серый Бетон Черный Лакобель",[["Цвет","Серый бетон"],["Тип покрытия","Экошпон"],["Конструкция","Щитовая"],["Тип двери","Остекленная"],["Толщина МДФ","10 мм"]]],"6iqg0lfa":["Серия Т","Т1, Дуб дымчатый, Белое матовое",[["Цвет","Дуб дымчатый"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Остекленная"],["Толщина МДФ","4 мм"]]],"6yk4qd13":["Серия Т","Т1, Лиственница беленая, Белое матовое",[["Цвет","Лиственница беленая"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Остекленная"],["Толщина МДФ","4 мм"]]],"q2hq8jtd":["Серия Т","Т1, Лиственница кремовая, Белое матовое",[["Цвет","Лиственница кремовая"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Остекленная"],["Толщина МДФ","4 мм"]]],"x3kxmld5":["Серия Т","Т1, Дуб корица, Белое матовое",[["Цвет","Дуб корица"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Остекленная"],["Толщина МДФ","4 мм"]]],"bm09jkmh":["Серия Т","Т1, Дуб графит, Белое матовое",[["Цвет","Дуб графит"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Остекленная"],["Толщина МДФ","4 мм"]]],"sh8462vu":["Серия Т","Т1, Дуб шале, Белое матовое",[["Цвет","Дуб шале"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Остекленная"],["Толщина МДФ","4 мм"]]],"aiv331pc":["Серия Т","Т1, Орех королевский, Белое матовое",[["Цвет","Орех королевский"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Остекленная"],["Толщина МДФ","4 мм"]]],"619ciqqw":["Серия Т","Т1, Темный орех рифленый, Белое матовое",[["Цвет","Орех темный рифленый"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Остекленная"],["Толщина МДФ","4 мм"]]],"zruiogny":["Серия Т","Т1, Дуб дымчатый, Лакобель черный",[["Цвет","Дуб дымчатый"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Остекленная"],["Толщина МДФ","4 мм"]]],"e8wth0ev":["Серия Т","Т1, Лиственница беленая, Лакобель черный",[["Цвет","Лиственница беленая"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Остекленная"],["Толщина МДФ","4 мм"]]],"d5r7iaqc":["Серия Т","Т1, Дуб корица, Лакобель черный",[["Цвет","Дуб корица"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Остекленная"],["Толщина МДФ","4 мм"]]],"y1ox9rfu":["Серия Т","Т1, Дуб графит, Лакобель черный",[["Цвет","Дуб графит"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Остекленная"],["Толщина МДФ","4 мм"]]],"8jwfrue2":["Серия Т","Т1, Дуб шале, Лакобель черный",[["Цвет","Дуб шале"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Остекленная"],["Толщина МДФ","4 мм"]]],"kmdut30g":["Серия Т","Т1, Орех королевский, Лакобель черный",[["Цвет","Орех королевский"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Остекленная"],["Толщина МДФ","4 мм"]]],"15ti9mv7":["Серия Т","Т1, Светлый бетон, Лакобель черный",[["Цвет","Светлый бетон"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Остекленная"],["Толщина МДФ","4 мм"]]],"bijud3pi":["Серия Т","Т1, Темный орех рифленый, Лакобель черный",[["Цвет","Орех темный рифленый"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Остекленная"],["Толщина МДФ","4 мм"]]],"xd61hvy9":["Серия Т","Т4, Лиственница беленая, Белое матовое",[["Цвет","Лиственница беленая"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Остекленная"],["Толщина МДФ","4 мм"]]],"nvijn9rp":["Серия Т","Т4, Лиственница кремовая, Белое матовое",[["Цвет","Лиственница кремовая"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Остекленная"],["Толщина МДФ","4 мм"]]],"q0wpn8lr":["Серия Т","Т4, Темный орех рифленый, Белое матовое",[["Цвет","Орех темный рифленый"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Остекленная"],["Толщина МДФ","4 мм"]]],"ocvn04y4":["Серия Т","Т4, Дуб дымчатый, Белое матовое",[["Цвет","Дуб дымчатый"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Остекленная"],["Толщина МДФ","4 мм"]]],"r89t2u20":["Серия Т","Т7, Дуб дымчатый",[["Цвет","Дуб дымчатый"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Глухая"],["Толщина МДФ","4 мм"]]],"bh4pnqbk":["Серия Т","Т7, Лиственница беленая",[["Цвет","Лиственница беленая"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Глухая"],["Толщина МДФ","4 мм"]]],"no60kzl4":["Серия Т","Т7, Лиственница кремовая",[["Цвет","Лиственница кремовая"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Глухая"],["Толщина МДФ","4 мм"]]],"5ktzrzv1":["Серия Т","Т7, Темный орех рифленый",[["Цвет","Орех темный рифленый"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Глухая"],["Толщина МДФ","4 мм"]]],"n56vjmuk":["Серия Т","Т18, Дуб дымчатый, Белое матовое",[["Цвет","Дуб дымчатый"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Остекленная"],["Толщина МДФ","4 мм"]]],"d69c9yo9":["Серия Т","Т18, Лиственница беленая, Белое матовое",[["Цвет","Лиственница беленая"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Остекленная"],["Толщина МДФ","4 мм"]]],"cem0rqoo":["Серия Т","Т18, Лиственница кремовая, Белое матовое",[["Цвет","Лиственница кремовая"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Остекленная"],["Толщина МДФ","4 мм"]]],"elhfvml1":["Серия Т","Т18, Темный орех рифленый, Белое матовое",[["Цвет","Орех темный рифленый"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Остекленная"],["Толщина МДФ","4 мм"]]],"byf4h8s9":["Серия Т","Т18, Дуб дымчатый, Лакобель черный",[["Цвет","Дуб дымчатый"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Остекленная"],["Толщина МДФ","4 мм"]]],"rohck88c":["Серия Т","Т18, Лиственница беленая, Лакобель черный",[["Цвет","Лиственница беленая"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Остекленная"],["Толщина МДФ","4 мм"]]],"hg4g2xlg":["Серия Т","Т18, Лиственница кремовая, Лакобель черный",[["Цвет","Лиственница кремовая"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Остекленная"],["Толщина МДФ","4 мм"]]],"f2630luq":["Серия Т","Т18, Темный орех рифленый, Лакобель черный",[["Цвет","Орех темный рифленый"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Остекленная"],["Толщина МДФ","4 мм"]]],"r95d21ef":["Серия Т","Т23, Дуб корица",[["Цвет","Дуб корица"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Глухая"],["Толщина МДФ","4 мм"]]],"dhy43ucv":["Серия Т","Т23, Лиственница беленая, Художественное остекление",[["Цвет","Лиственница беленая"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Остекленная"],["Толщина МДФ","4 мм"]]],"jzwmt9cc":["Серия Т","Т54, Дуб дымчатый, Белое матовое",[["Цвет","Дуб дымчатый"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Остекленная"],["Толщина МДФ","4 мм"]]],"nky5s68g":["Серия Т","Т54, Лиственница кремовая, Белое матовое",[["Цвет","Лиственница кремовая"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Остекленная"],["Толщина МДФ","4 мм"]]],"dyt22am4":["Серия Т","Т54, Дуб дымчатый, Лакобель черный",[["Цвет","Дуб дымчатый"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Остекленная"],["Толщина МДФ","4 мм"]]],"dyhuucq0":["Серия Т","Т65, Светлый бетон, Лакобель черный",[["Цвет","Светлый бетон"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Остекленная"],["Толщина МДФ","4 мм"]]],"9cf2oh9s":["Серия Т","Т65, Лиственница кремовая, Лакобель черный",[["Цвет","Лиственница кремовая"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Остекленная"],["Толщина МДФ","4 мм"]]],"71jwejrj":["Серия Т","Т65, Ривьера айс, Белое матовое",[["Цвет","Ривьера айс"],["Тип покрытия","Экошпон"],["Конструкция","Сборная царговая"],["Тип двери","Остекленная"],["Толщина МДФ","4 мм"]]],"5pk7cxdj":["Серия Классик ПП","Классик 241 Бежевый ПП — глухое",[["Цвет","Бежевый полипропилен"],["Тип покрытия","Полипропилен"],["Конструкция","Сборная"],["Тип двери","Глухая"]]],"7vf9giif":["Серия Классик ПП","Классик 241 Белый ПП — глухое",[["Цвет","Белый полипропилен"],["Тип покрытия","Полипропилен"],["Конструкция","Сборная"],["Тип двери","Глухая"]]],"6j7301c5":["Серия Классик ПП","Классик 241 Серый ПП — глухое",[["Цвет","Серый полипропилен"],["Тип покрытия","Полипропилен"],["Конструкция","Сборная"],["Тип двери","Глухая"]]],"mq8lew49":["Серия Классик ПП","Классик 241 Серый ПП — Сатинат белое",[["Цвет","Серый полипропилен"],["Тип покрытия","Полипропилен"],["Конструкция","Сборная"],["Тип двери","Остекленная"]]],"uk85xja4":["Серия Классик ПП","Классик 242 Белый ПП — глухое",[["Цвет","Белый полипропилен"],["Тип покрытия","Полипропилен"],["Конструкция","Сборная"],["Тип двери","Глухая"]]],"hmexpz45":["Серия Классик ПП","Классик 242 Белый ПП — Сатинат, Английская классика",[["Цвет","Белый полипропилен"],["Тип покрытия","Полипропилен"],["Конструкция","Сборная"],["Тип двери","Остекленная"]]],"balrc3oq":["Серия Классик ПП","Классик 242 Серый ПП — глухое",[["Цвет","Серый полипропилен"],["Тип покрытия","Полипропилен"],["Конструкция","Сборная"],["Тип двери","Глухая"]]],"tp84ck4h":["Серия Классик ПП","Классик 242 Серый ПП — Сатинат, Английская классика",[["Цвет","Серый полипропилен"],["Тип покрытия","Полипропилен"],["Конструкция","Сборная"],["Тип двери","Остекленная"]]],"bgae3550":["Серия Классик ПП","Классик 242 Бежевый ПП — глухое",[["Цвет","Бежевый полипропилен"],["Тип покрытия","Полипропилен"],["Конструкция","Сборная"],["Тип двери","Глухая"]]],"fcdv96fk":["Серия Классик ПП","Классик 242 Бежевый ПП — Сатинат, Английская классика",[["Цвет","Бежевый полипропилен"],["Тип покрытия","Полипропилен"],["Конструкция","Сборная"],["Тип двери","Остекленная"]]],"6t169zg2":["Серия Классик ПП","Империал Белый ПП — глухое",[["Цвет","Белый полипропилен"],["Тип покрытия","Полипропилен"],["Конструкция","Сборная"],["Тип двери","Глухая"]]],"uevohc13":["Серия Классик ПП","Империал-2 Белый ПП — глухое",[["Цвет","Белый полипропилен"],["Тип покрытия","Полипропилен"],["Конструкция","Сборная"],["Тип двери","Глухая"]]],"ndn871k8":["Серия Классик ПП","Эрмитаж 2 Белый ПП — глухое",[["Цвет","Белый полипропилен"],["Тип покрытия","Полипропилен"],["Конструкция","Сборная"],["Тип двери","Глухая"]]],"s1s6vzom":["Серия Классик ПП","Классик 221 Белый ПП — глухое",[["Цвет","Белый полипропилен"],["Тип покрытия","Полипропилен"],["Конструкция","Сборная"],["Тип двери","Глухая"]]],"c6f26933":["Серия Классик ПП","Прага 2 Серый ПП — Сатинат белое",[["Цвет","Серый полипропилен"],["Тип покрытия","Полипропилен"],["Конструкция","Сборная"],["Тип двери","Остекленная"]]],"yv9cv004":["Серия Классик ПП","Прага 2 Белый ПП — Сатинат белое",[["Цвет","Белый полипропилен"],["Тип покрытия","Полипропилен"],["Конструкция","Сборная"],["Тип двери","Остекленная"]]],"c0iiz8jr":["Серия Классик ПП","Гранд Белый ПП — Сатинат белое",[["Цвет","Белый полипропилен"],["Тип покрытия","Полипропилен"],["Конструкция","Сборная"],["Тип двери","Остекленная"]]],"784140c8":["Серия L ПВХ","L Белый Ясень",[["Цвет","Белый ясень"],["Тип покрытия","Экошпон"],["Конструкция","Щитовая"],["Тип двери","Глухая"],["Толщина МДФ","6 мм"]]],"4478145f":["Серия L ПВХ","L Белая Шагрень",[["Цвет","Шагрень белая"],["Тип покрытия","Экошпон"],["Конструкция","Щитовая"],["Тип двери","Глухая"],["Толщина МДФ","6 мм"]]],"1364b610":["Серия L Ламинированная","L Белое",[["Цвет","Белый"],["Тип покрытия","Ламинация"],["Конструкция","Щитовая"],["Тип двери","Глухая"],["Толщина МДФ","4 мм"]]],"b5d3c5ce":["Серия L Ламинированная","L Итальянский орех",[["Цвет","Миланский орех"],["Тип покрытия","Ламинация"],["Конструкция","Щитовая"],["Тип двери","Глухая"],["Толщина МДФ","4 мм"]]],"7ebead11":["Серия L Ламинированная","L Миланский орех",[["Цвет","Миланский орех"],["Тип покрытия","Ламинация"],["Конструкция","Щитовая"],["Тип двери","Глухая"],["Толщина МДФ","4 мм"]]]}, guide={"note":"Паспорт для выбранного исполнения уточняется у поставщика.","warranty":"Условия на полотно и погонаж уточняются по документам на выбранное исполнение."}, idPrefix="UTD-";
const owns=(obj,k)=>Object.prototype.hasOwnProperty.call(obj,k);
const shape=(obj,keys)=>!!obj&&typeof obj==='object'&&[null,Object.prototype].includes(Object.getPrototypeOf(obj))&&Reflect.ownKeys(obj).length===keys.length&&keys.every(k=>owns(obj,k)&&'value' in Object.getOwnPropertyDescriptor(obj,k));
const exact=(obj,keys)=>shape(obj,keys)&&keys.every(k=>typeof obj[k]==='string'&&obj[k].length>0);
const isV=section==='vfd',isC=section==='cmdoors';
const keys=['section','factory','id','sku','series','variant','mode','leaves',...(isC?['config']:[])];
function select(c) {
if(!shape(c,keys)||c.factory!==factory||c.section!==section||typeof c.id!=='string'||!owns(index,c.id))return;
const rec=index[c.id];
const sku=idPrefix+(isC?c.id:isV?c.id.toUpperCase().replace(/\s+/g,'-'):c.id.toUpperCase());
if(c.sku!==sku||c.series!==rec[0]||c.variant!==rec[1]||c.mode!==(isC?'base':'leaf'))return;
if(!Array.isArray(c.leaves)||(!isV&&c.leaves.length))return;
if(isV) {
if(!c.leaves.length||c.leaves.length>100)return;
for(const z of c.leaves)
if(!exact(z,['size','code'])||!owns(rec[3],z.size)||rec[3][z.size]!==z.code)return;
}
if(isC) {
const f=c.config,[sizes,panels,locks]=rec[3];
if(!exact(f,['panel','size','opening','lock','hardware'])||
!['Правая','Левая'].includes(f.opening)||!sizes.includes(f.size)||!panels.includes(f.panel)||
!owns(locks,f.lock)||!locks[f.lock].includes(f.hardware))return;
}
return rec;
}
const css=":host{display:block;min-width:0;width:100%;margin:12px 0;box-sizing:border-box;container-type:inline-size;color-scheme:light}:host([hidden]),[hidden]{display:none!important}*{box-sizing:border-box}.wrap{--gold:#e4c28a;--ink:#212325;--muted:#5e6062;--rule:#e4e1da;background:#fff;color:var(--ink);font:14px/1.45 Arial,Helvetica,sans-serif;letter-spacing:normal;text-align:left;border:1px solid #dcd7ce;border-radius:13px;overflow:hidden}.head{display:flex;align-items:center;gap:12px;background:linear-gradient(110deg,#1b1c1e,#2a2c2d);color:#fffdf9;cursor:pointer;padding:15px 17px;list-style:none}.head::-webkit-details-marker{display:none}.head::marker{content:''}.heading{font:600 16px/1.25 Arial,Helvetica,sans-serif;letter-spacing:-.25px}.icon{display:block;position:relative;flex:0 0 16px;width:16px;height:20px;border:1.5px solid var(--gold);border-radius:3px}.icon:before,.icon:after{content:'';position:absolute;left:3px;height:1.5px;width:8px;top:6px;background:var(--gold);border-radius:2px}.icon:after{top:11px;width:6px}.arrow{width:9px;height:9px;margin:-4px 2px 0 auto;flex:0 0 9px;border:solid var(--gold);border-width:0 1.8px 1.8px 0;transform:rotate(45deg)}.wrap[open] .arrow{transform:rotate(225deg);margin-top:5px}.body{padding:14px 17px 11px}.identity{color:#7b6032;font-size:11px;font-weight:600;overflow-wrap:anywhere;letter-spacing:.065em;margin:0 0 6px}.tabs{display:flex;gap:15px;align-items:stretch;border-bottom:1px solid var(--rule)}.tab{cursor:pointer;appearance:none;background:none;min-height:40px;padding:7px 0;color:#606163;border:0;border-bottom:2px solid transparent;font:500 14px/1.25 Arial,sans-serif;white-space:nowrap;letter-spacing:-.15px}.tab[aria-pressed=true]{color:#1f2021;font-weight:700;border-color:#a87d3a}:focus-visible{outline:2px solid #cb9447;outline-offset:-2px}.paper{margin:14px 0 4px;background:#f8f5ee;padding:13px 15px;border-radius:9px;border:1px solid #ede5d6}.kind{display:flex;justify-content:space-between;align-items:center;gap:8px}.badge{color:#765628;font-size:12px;font-weight:bold}.pages{font-size:12px;color:#68635b}.doc-title{font:600 16px/1.26 Arial,sans-serif;letter-spacing:-.16px;margin:6px 0}.note,.muted{color:#585959;font-size:13px;line-height:1.43}.pdf{color:#775522;display:inline-block;font-size:13px;font-weight:bold;padding:10px 0 2px;text-underline-offset:3px}.pair{display:grid;grid-template-columns:37% minmax(0,1fr);gap:10px;border-bottom:1px solid var(--rule);padding:10px 0;font-size:13px;overflow-wrap:anywhere}.pair:last-child,.warranty:last-child{border-bottom:none}.term{color:var(--muted)}.val{font-weight:500;white-space:normal}.warranty{padding:12px 0;border-bottom:1px solid var(--rule)}.warranty strong{font-size:14px}.warranty p{font-size:13px;margin:3px 0 0;color:#494b4c}.muted{margin:10px 0 4px}@container(max-width:365px){.head{padding:13px 12px;gap:10px}.body{padding:12px}.heading{font-size:15px}.tab{font-size:13px}.tabs{gap:12px}.paper{padding:11px}.doc-title{font-size:15px}.pair{grid-template-columns:35% minmax(0,1fr);gap:9px}}@container(max-width:275px){.tabs{display:flex;flex-wrap:wrap;gap:0 12px}.pair{grid-template-columns:1fr;gap:3px}.heading{font-size:14px}.body{padding:10px}.icon{display:none}}.help{border-bottom:1px solid var(--rule)}.help:last-child{border:0}.help .pair{display:grid;grid-template-columns:37% minmax(0,1fr) 12px;align-items:center;min-height:43px;cursor:pointer;list-style:none;border:none}.help .pair::-webkit-details-marker{display:none}.help .pair:after{content:'+';color:#795729;font:bold 17px/1 Arial}.help[open] .pair:after{content:'−'}.help .term{color:#303131;font-weight:600}.help .val{color:#686665;font-size:12px}.hint{line-height:1.5;margin:0 0 12px;font-size:13px;color:#444649}";
const roots=new WeakMap();
function el(name,cls,text){const n=document.createElement(name);if(cls)n.className=cls;if(text)n.textContent=text;return n}
function clear(slot){
if(!(slot instanceof HTMLElement))return false;
const root=roots.get(slot);if(root)root.replaceChildren();slot.hidden=true;return false;
}
function mount(slot,c){
if(!(slot instanceof HTMLElement))return false;
try {
const rec=select(c);
if(!rec)return clear(slot);
if(!roots.has(slot))roots.set(slot,slot.attachShadow({mode:'open'}));
const root=roots.get(slot);
const main=el('details','wrap'),head=el('summary','head'),icon=el('span','icon');
icon.setAttribute('aria-hidden','true');
head.append(icon,el('span','heading','Документы и характеристики'),el('span','arrow'));
main.append(head);
const body=el('div','body'),tabs=el('div','tabs'),sheets=el('div','content');
function activate(i){
Array.from(tabs.children).forEach((tab,j)=>{
tab.setAttribute('aria-pressed',String(i===j));sheets.children[j].hidden=i!==j;
});
}
function pane(title){
const i=tabs.children.length,tab=el('button','tab',title),panel=el('div','panel');
tab.type='button';tab.setAttribute('aria-controls','content-'+i);
panel.id='content-'+i;tab.addEventListener('click',()=>activate(i));tabs.append(tab);sheets.append(panel);return panel
}
function pair(panel,label,value){const row=el('div','pair');row.append(el('span','term',label),el('span','val',value));panel.append(row)}
if(guide.doc){
const doc=pane('Документы'),box=el('div','paper'),top=el('div','kind');
top.append(el('span','badge','Общий паспорт'),el('span','pages',guide.pages));
box.append(top,el('div','doc-title',guide.doc),el('div','note',guide.scope));
if(guide.pdf){
const a=el('a','pdf','Открыть PDF фабрики ↗︎');
a.href=guide.pdf;a.target='_blank';a.rel='noopener noreferrer';a.referrerPolicy='no-referrer';box.append(a)
}
doc.append(box);
for(const [a,b,msg] of guide.contents){
const line=el('details','help'),bar=el('summary','pair');
bar.append(el('span','term',a),el('span','val',b));line.append(bar,el('p','hint',msg));doc.append(line);
}
}
const facts=pane('Параметры');
pair(facts,'Фабрика',factory);pair(facts,'Серия',rec[0]);pair(facts,'Исполнение',rec[1].replace(/\s*\|\s*/g,' · '));
if(isV)for(const z of new Map(c.leaves.map(x=>[x.code,x])).values())pair(facts,z.size.replace('*',' × ')+' мм',z.code);
if(isC){pair(facts,'Блок',c.config.size);pair(facts,'Открывание',c.config.opening==='Правая'?'Правое':'Левое')}
for(const [key,val] of rec[2])pair(facts,key,val);
pair(facts,'SKU магазина',c.sku);
if(!guide.doc)facts.append(el('p','muted',guide.note));
const war=pane('Гарантия');
const factoryText=guide.cyber&&rec[0]==='CYBER'?guide.cyber:guide.warranty;
for(const [name,message] of [['Фабрика',factoryText],['Фурнитура','Для замка, петель и ручек проверьте срок по талону на каждое изделие.'],['Монтаж магазина','Если монтаж выполняет магазин, условия и срок можно уточнить по договору на работы.']]){
const a=el('div','warranty');a.append(el('strong','',name),el('p','',message));war.append(a)
}
const identity=el('div','identity',factory+'   /   '+c.sku);
body.append(identity,tabs,sheets);main.append(body);
root.replaceChildren(el('style','',css),main);activate(0);slot.hidden=false;
return true
} catch {return clear(slot)}
}
const api=Object.freeze({mount,clear});
if(local){
 if(tag.dataset.mdpStage5===section)Object.defineProperty(tag,'doorAPI',{value:api});
 return;
}
Object.defineProperty(window,'MDPDocs3',{value:api,enumerable:false});
})();

;(() => {
  'use strict';
  if(document.currentScript?.hasAttribute('data-mdp-stage5'))return;
  const api=window.MDPDocs3;
  if (!api || window.MDPDocs3Entry || typeof api.mount!=='function' || typeof api.clear!=='function') return;
  const hosts=[
    ['#mdp-utdoors','ut','utdoors','UTDOORS','UTDOORS_PRODUCTS','ut6'],
  ];
  const entries=new WeakMap(), bindings=new WeakMap();
  const valid=s=>typeof s==='string' && !!s.trim();
  const each=(a,b)=>a.length && a.every(b);
  function listen(host, selector, prefix, section, factory, source, css) {
    const modal=host.querySelector('dialog#'+prefix+'-modal');
    if (!modal || bindings.has(modal)) return;
    const get=sel=>modal.querySelector(sel);
    const field=s=>get('#'+prefix+'-'+s);
    const anchor=get('.'+css+'-info > .'+css+'-inline');
    if (!anchor || get('[data-mdp-docs3]')) return;
    const slot=document.createElement('div');
    slot.dataset.mdpDocs3=section;
    slot.hidden=true;
    anchor.before(slot);
    let sealed='';
    function read() {
      if (!modal.open || !host.matches(selector) || !modal.isConnected ||
          !slot.isConnected || !modal.contains(slot) || !host.contains(modal)) return;
      if (prefix==='fp') {
        const c=entries.get(modal);
        if (!c || field('name')?.textContent!==c.variant ||
            get('.fp-specs dl dd')?.textContent!==c.series ||
            get('[data-change="size"]')?.value!==c.config.size ||
            get('[data-change="opening"]')?.value!==c.config.opening) return;
        return c;
      }
      const al=prefix==='al', vf=prefix==='vf', key=al?'key':'id';
      const id=field('like')?.dataset[key], all=window[source];
      if (!valid(id) || !Array.isArray(all)) return;
      const rows=all.filter(x=>x[key]===id);
      if (rows.length!==1) return;
      const p=rows[0], series=vf?p.series:p.c, variant=vf?p.fullName:p.n;
      const sku=al?'ALB-'+id.toUpperCase():vf?'VFD-'+id.toUpperCase().replace(/\s+/g,'-'):'UTD-'+id.toUpperCase();
      const img=field('modal-img');
      if (!valid(series) || !valid(variant) || p.hidden || series==='Скрытые двери' ||
          !img || img.alt!==(vf?variant.replace(/\s*\|\s*/g,' · '):variant) ||
          field('modal-cat')?.textContent!==factory+' · '+series ||
          field('modal-name')?.textContent!==(vf?variant.split(/\s*\|\s*/)[0]:al?variant:p.model) ||
          (vf ? img.dataset.offer!==p.image : field('code')?.textContent.split(' · ')[1]!==sku)) return;
      const active=Array.from(field('options').querySelectorAll('[data-variant][aria-pressed="true"]'));
      if (!each(active,b=>b.dataset.variant===id) || active.filter(b=>b.dataset.pick==='color').length!==1) return;
      if (field('options').querySelector('[data-pick=design]') && active.filter(b=>b.dataset.pick==='design').length!==1) return;
      if (!al && !['kit','leaf'].includes(field('mode')?.value)) return;
      const holders=get('#'+css+'-doors'), leaves=[];
      if (!holders || holders.hidden || !holders.children.length) return;
      for (const [j,row] of Array.from(holders.children).entries()) {
        const pick=f=>row.querySelector('[data-field="'+f+'"]');
        const custom=pick('custom'), size=pick(al?'w':vf?'sizeIndex':'width');
        if (!custom || custom.checked || !size || size.disabled || !/^\d+$/.test(size.value)) return;
        if (vf) {
          const ref=p.priceBySize[size.value];
          if (!ref || !valid(ref.code) || !valid(ref.size) ||
              !row.querySelector('.vf6-hint')?.textContent.startsWith('Арт. '+ref.code+' · ') ||
              (!j && !field('code')?.textContent.startsWith('Арт. '+ref.code+' · '))) return;
          leaves.push({size:ref.size,code:ref.code});
        } else if (al ? !['600','700','800','900'].includes(size.value) :
                   !['60','70','80','90',...(p.width40?['40']:[])].includes(size.value)) return;
      }
      return {section,factory,id,sku,series,variant,mode:'leaf',leaves};
    }
    function clear() {
      sealed='';
      slot.hidden=true;
      try { api.clear(slot) } catch { slot.replaceChildren() }
    }
    function sync() {
      try {
        if (!modal.open || !host.matches(selector)) entries.delete(modal);
        const record=read();
        if (!record) { if (sealed) clear(); return }
        const stamp=JSON.stringify(record);
        if (stamp===sealed) return;
        if (sealed) clear();
        sealed=stamp;
        slot.hidden=false;
        api.mount(slot,record);
      } catch { clear() }
    }
    const observer=new MutationObserver(changes=>{
      if (changes.some(m=>!slot.contains(m.target))) sync();
    });
    observer.observe(modal,{childList:true,subtree:true,characterData:true,attributes:true,
      attributeFilter:['open','hidden','checked','disabled','selected','value','data-id','data-key','data-variant','aria-pressed','data-offer','alt']});
    for (const event of ['change','input','close']) modal.addEventListener(event,sync);
    if (prefix==='fp') new MutationObserver(sync).observe(host,{attributes:true,attributeFilter:['data-page']});
    bindings.set(modal,sync);
    sync();
  }
  window.MDPDocs3Entry=(modal,id,series,variant,config)=>{
    if (!modal?.matches?.('#mdp-entrance[data-page="cmdoors"] dialog#fp-modal')) return;
    entries.delete(modal);
    if ([id,series,variant].every(valid) && config &&
        ['panel','lock','hardware','size','opening'].every(k=>valid(config[k]))) {
      const {panel,lock,hardware,size,opening}=config;
      entries.set(modal,{section:'cmdoors',factory:'COMMAND',id,sku:'COMMAND-'+id,series,variant,mode:'base',leaves:[],
        config:{panel,lock,hardware,size,opening}});
    }
    if (modal.open) bindings.get(modal)?.();
  };
  function bindAll(){
    for (const [selector,...args] of hosts) {
      const host=document.querySelector(selector);
      if (!host) continue;
      listen(host,selector,...args);
      new MutationObserver(()=>listen(host,selector,...args)).observe(host,{childList:true});
    }
  }
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',bindAll,{once:true});
  else bindAll();
})();
