;(() => {
'use strict';
const tag=document.currentScript;
const local=tag && tag.hasAttribute('data-mdp-stage5');
if (!local && Object.hasOwn(window,'MDPDocs3')) return;
const section="cmdoors",factory="COMMAND",index={"smart-vector":["SMART LINE","VECTOR",[["Толщина полотна","100 мм"],["Петли","3 шт., на подшипниках, Securemme (Италия)"],["Утепление","Базальтовая плита Rockwool, короб утеплен минеральной ватой URSA"]],[["2050 × 860 мм","2050 × 960 мм"],["panel-1","panel-2","panel-3","panel-4","panel-5","panel-6","panel-7","panel-8","panel-9","panel-10","panel-11","panel-12","panel-13","panel-14","panel-15","panel-16","panel-17","panel-18","panel-19","panel-20","panel-21","panel-22","panel-23","panel-24","panel-25","panel-26","panel-27","panel-28","panel-29","panel-30","panel-31","panel-32","panel-33","panel-34","panel-35","panel-36"],{"smart-guardian":["std-chrome","std-black"],"smart-kale":["std-chrome","std-black"],"smart-iql":["included"],"smart-philips":["included"]}]],"smart-tetris-grey":["SMART LINE","TETRIS GREY",[["Толщина полотна","100 мм"],["Петли","3 шт., на подшипниках, Securemme (Италия)"],["Утепление","Базальтовая плита Rockwool, короб утеплен минеральной ватой URSA"]],[["2050 × 860 мм","2050 × 960 мм"],["panel-1","panel-2","panel-3","panel-4","panel-5","panel-6","panel-7","panel-8","panel-9","panel-10","panel-11","panel-12","panel-13","panel-14","panel-15","panel-16","panel-17","panel-18","panel-19","panel-20","panel-21","panel-22","panel-23","panel-24","panel-25","panel-26","panel-27","panel-28","panel-29","panel-30","panel-31","panel-32","panel-33","panel-34","panel-35","panel-36"],{"smart-guardian":["std-chrome","std-black"],"smart-kale":["std-chrome","std-black"],"smart-iql":["included"],"smart-philips":["included"]}]],"smart-tetris-black":["SMART LINE","TETRIS BLACK",[["Толщина полотна","100 мм"],["Петли","3 шт., на подшипниках, Securemme (Италия)"],["Утепление","Базальтовая плита Rockwool, короб утеплен минеральной ватой URSA"]],[["2050 × 860 мм","2050 × 960 мм"],["panel-1","panel-2","panel-3","panel-4","panel-5","panel-6","panel-7","panel-8","panel-9","panel-10","panel-11","panel-12","panel-13","panel-14","panel-15","panel-16","panel-17","panel-18","panel-19","panel-20","panel-21","panel-22","panel-23","panel-24","panel-25","panel-26","panel-27","panel-28","panel-29","panel-30","panel-31","panel-32","panel-33","panel-34","panel-35","panel-36"],{"smart-guardian":["std-chrome","std-black"],"smart-kale":["std-chrome","std-black"],"smart-iql":["included"],"smart-philips":["included"]}]],"smart-matrix-grey":["SMART LINE","MATRIX GREY",[["Толщина полотна","100 мм"],["Петли","3 шт., на подшипниках, Securemme (Италия)"],["Утепление","Базальтовая плита Rockwool, короб утеплен минеральной ватой URSA"]],[["2050 × 860 мм","2050 × 960 мм"],["panel-1","panel-2","panel-3","panel-4","panel-5","panel-6","panel-7","panel-8","panel-9","panel-10","panel-11","panel-12","panel-13","panel-14","panel-15","panel-16","panel-17","panel-18","panel-19","panel-20","panel-21","panel-22","panel-23","panel-24","panel-25","panel-26","panel-27","panel-28","panel-29","panel-30","panel-31","panel-32","panel-33","panel-34","panel-35","panel-36"],{"smart-guardian":["std-chrome","std-black"],"smart-kale":["std-chrome","std-black"],"smart-iql":["included"],"smart-philips":["included"]}]],"smart-matrix-oliva":["SMART LINE","MATRIX OLIVA",[["Толщина полотна","100 мм"],["Петли","3 шт., на подшипниках, Securemme (Италия)"],["Утепление","Базальтовая плита Rockwool, короб утеплен минеральной ватой URSA"]],[["2050 × 860 мм","2050 × 960 мм"],["panel-1","panel-2","panel-3","panel-4","panel-5","panel-6","panel-7","panel-8","panel-9","panel-10","panel-11","panel-12","panel-13","panel-14","panel-15","panel-16","panel-17","panel-18","panel-19","panel-20","panel-21","panel-22","panel-23","panel-24","panel-25","panel-26","panel-27","panel-28","panel-29","panel-30","panel-31","panel-32","panel-33","panel-34","panel-35","panel-36"],{"smart-guardian":["std-chrome","std-black"],"smart-kale":["std-chrome","std-black"],"smart-iql":["included"],"smart-philips":["included"]}]],"smart-shellwood":["SMART LINE","SHELLWOOD",[["Толщина полотна","100 мм"],["Петли","3 шт., на подшипниках, Securemme (Италия)"],["Утепление","Базальтовая плита Rockwool, короб утеплен минеральной ватой URSA"]],[["2050 × 860 мм","2050 × 960 мм"],["panel-1","panel-2","panel-3","panel-4","panel-5","panel-6","panel-7","panel-8","panel-9","panel-10","panel-11","panel-12","panel-13","panel-14","panel-15","panel-16","panel-17","panel-18","panel-19","panel-20","panel-21","panel-22","panel-23","panel-24","panel-25","panel-26","panel-27","panel-28","panel-29","panel-30","panel-31","panel-32","panel-33","panel-34","panel-35","panel-36"],{"smart-guardian":["std-chrome","std-black"],"smart-kale":["std-chrome","std-black"],"smart-iql":["included"],"smart-philips":["included"]}]],"smart-lord-white":["SMART LINE","LORD WHITE",[["Толщина полотна","100 мм"],["Петли","3 шт., на подшипниках, Securemme (Италия)"],["Утепление","Базальтовая плита Rockwool, короб утеплен минеральной ватой URSA"]],[["2050 × 860 мм","2050 × 960 мм"],["panel-1","panel-2","panel-3","panel-4","panel-5","panel-6","panel-7","panel-8","panel-9","panel-10","panel-11","panel-12","panel-13","panel-14","panel-15","panel-16","panel-17","panel-18","panel-19","panel-20","panel-21","panel-22","panel-23","panel-24","panel-25","panel-26","panel-27","panel-28","panel-29","panel-30","panel-31","panel-32","panel-33","panel-34","panel-35","panel-36"],{"smart-guardian":["std-chrome","std-black"],"smart-kale":["std-chrome","std-black"],"smart-iql":["included"],"smart-philips":["included"]}]],"prime-grafica":["PRIME LINE","GRAFICA",[["Толщина полотна","105 мм"],["Петли","3 шт., на подшипниках, Securemme (Италия)"],["Утепление","Базальтовая плита Rockwool, короб утеплен минеральной ватой URSA"]],[["2054 × 857 мм","2054 × 957 мм"],["panel-1","panel-2","panel-3","panel-4","panel-5","panel-6","panel-7","panel-8","panel-9","panel-10","panel-11","panel-12","panel-13","panel-14","panel-15","panel-16","panel-17","panel-18","panel-19","panel-20","panel-21","panel-22","panel-23","panel-24","panel-25","panel-26","panel-27","panel-28","panel-29","panel-30","panel-31","panel-32","panel-33","panel-34","panel-35","panel-36"],{"prime-guardian":["std-chrome","std-black"],"prime-kale":["std-chrome","std-black"]}]],"prime-chalet":["PRIME LINE","CHALET",[["Толщина полотна","105 мм"],["Петли","3 шт., на подшипниках, Securemme (Италия)"],["Утепление","Базальтовая плита Rockwool, короб утеплен минеральной ватой URSA"]],[["2054 × 857 мм","2054 × 957 мм"],["panel-1","panel-2","panel-3","panel-4","panel-5","panel-6","panel-7","panel-8","panel-9","panel-10","panel-11","panel-12","panel-13","panel-14","panel-15","panel-16","panel-17","panel-18","panel-19","panel-20","panel-21","panel-22","panel-23","panel-24","panel-25","panel-26","panel-27","panel-28","panel-29","panel-30","panel-31","panel-32","panel-33","panel-34","panel-35","panel-36"],{"prime-guardian":["std-chrome","std-black"],"prime-kale":["std-chrome","std-black"]}]],"prime-lord":["PRIME LINE","LORD",[["Толщина полотна","105 мм"],["Петли","3 шт., на подшипниках, Securemme (Италия)"],["Утепление","Базальтовая плита Rockwool, короб утеплен минеральной ватой URSA"]],[["2054 × 857 мм","2054 × 957 мм"],["panel-1","panel-2","panel-3","panel-4","panel-5","panel-6","panel-7","panel-8","panel-9","panel-10","panel-11","panel-12","panel-13","panel-14","panel-15","panel-16","panel-17","panel-18","panel-19","panel-20","panel-21","panel-22","panel-23","panel-24","panel-25","panel-26","panel-27","panel-28","panel-29","panel-30","panel-31","panel-32","panel-33","panel-34","panel-35","panel-36"],{"prime-guardian":["std-chrome","std-black"],"prime-kale":["std-chrome","std-black"]}]],"prime-onyx":["PRIME LINE","ONYX",[["Толщина полотна","105 мм"],["Петли","3 шт., на подшипниках, Securemme (Италия)"],["Утепление","Базальтовая плита Rockwool, короб утеплен минеральной ватой URSA"]],[["2054 × 857 мм","2054 × 957 мм"],["panel-1","panel-2","panel-3","panel-4","panel-5","panel-6","panel-7","panel-8","panel-9","panel-10","panel-11","panel-12","panel-13","panel-14","panel-15","panel-16","panel-17","panel-18","panel-19","panel-20","panel-21","panel-22","panel-23","panel-24","panel-25","panel-26","panel-27","panel-28","panel-29","panel-30","panel-31","panel-32","panel-33","panel-34","panel-35","panel-36"],{"prime-guardian":["std-chrome","std-black"],"prime-kale":["std-chrome","std-black"]}]],"prime-geometria":["PRIME LINE","GEOMETRIA",[["Толщина полотна","105 мм"],["Петли","3 шт., на подшипниках, Securemme (Италия)"],["Утепление","Базальтовая плита Rockwool, короб утеплен минеральной ватой URSA"]],[["2054 × 857 мм","2054 × 957 мм"],["panel-1","panel-2","panel-3","panel-4","panel-5","panel-6","panel-7","panel-8","panel-9","panel-10","panel-11","panel-12","panel-13","panel-14","panel-15","panel-16","panel-17","panel-18","panel-19","panel-20","panel-21","panel-22","panel-23","panel-24","panel-25","panel-26","panel-27","panel-28","panel-29","panel-30","panel-31","panel-32","panel-33","panel-34","panel-35","panel-36"],{"prime-guardian":["std-chrome","std-black"],"prime-kale":["std-chrome","std-black"]}]],"prime-classica":["PRIME LINE","CLASSICA",[["Толщина полотна","105 мм"],["Петли","3 шт., на подшипниках, Securemme (Италия)"],["Утепление","Базальтовая плита Rockwool, короб утеплен минеральной ватой URSA"]],[["2054 × 857 мм","2054 × 957 мм"],["panel-1","panel-2","panel-3","panel-4","panel-5","panel-6","panel-7","panel-8","panel-9","panel-10","panel-11","panel-12","panel-13","panel-14","panel-15","panel-16","panel-17","panel-18","panel-19","panel-20","panel-21","panel-22","panel-23","panel-24","panel-25","panel-26","panel-27","panel-28","panel-29","panel-30","panel-31","panel-32","panel-33","panel-34","panel-35","panel-36"],{"prime-guardian":["std-chrome","std-black"],"prime-kale":["std-chrome","std-black"]}]],"prime-premier":["PRIME LINE","PREMIER",[["Толщина полотна","105 мм"],["Петли","3 шт., на подшипниках, Securemme (Италия)"],["Утепление","Базальтовая плита Rockwool, короб утеплен минеральной ватой URSA"]],[["2054 × 857 мм","2054 × 957 мм"],["panel-1","panel-2","panel-3","panel-4","panel-5","panel-6","panel-7","panel-8","panel-9","panel-10","panel-11","panel-12","panel-13","panel-14","panel-15","panel-16","panel-17","panel-18","panel-19","panel-20","panel-21","panel-22","panel-23","panel-24","panel-25","panel-26","panel-27","panel-28","panel-29","panel-30","panel-31","panel-32","panel-33","panel-34","panel-35","panel-36"],{"prime-guardian":["std-chrome","std-black"],"prime-kale":["std-chrome","std-black"]}]],"prime-horizon":["PRIME LINE","HORIZON",[["Толщина полотна","105 мм"],["Петли","3 шт., на подшипниках, Securemme (Италия)"],["Утепление","Базальтовая плита Rockwool, короб утеплен минеральной ватой URSA"]],[["2054 × 857 мм","2054 × 957 мм"],["panel-1","panel-2","panel-3","panel-4","panel-5","panel-6","panel-7","panel-8","panel-9","panel-10","panel-11","panel-12","panel-13","panel-14","panel-15","panel-16","panel-17","panel-18","panel-19","panel-20","panel-21","panel-22","panel-23","panel-24","panel-25","panel-26","panel-27","panel-28","panel-29","panel-30","panel-31","panel-32","panel-33","panel-34","panel-35","panel-36"],{"prime-guardian":["std-chrome","std-black"],"prime-kale":["std-chrome","std-black"]}]],"prime-shellwood":["PRIME LINE","SHELLWOOD",[["Толщина полотна","105 мм"],["Петли","3 шт., на подшипниках, Securemme (Италия)"],["Утепление","Базальтовая плита Rockwool, короб утеплен минеральной ватой URSA"]],[["2054 × 857 мм","2054 × 957 мм"],["panel-1","panel-2","panel-3","panel-4","panel-5","panel-6","panel-7","panel-8","panel-9","panel-10","panel-11","panel-12","panel-13","panel-14","panel-15","panel-16","panel-17","panel-18","panel-19","panel-20","panel-21","panel-22","panel-23","panel-24","panel-25","panel-26","panel-27","panel-28","panel-29","panel-30","panel-31","panel-32","panel-33","panel-34","panel-35","panel-36"],{"prime-guardian":["std-chrome","std-black"],"prime-kale":["std-chrome","std-black"]}]],"cyber-loft":["CYBER","LOFT",[["Толщина полотна","105 мм"],["Петли","3 шт., на подшипниках, Securemme (Италия)"]],[["2054 × 857 мм","2054 × 957 мм"],["panel-1","panel-2","panel-3","panel-4","panel-5","panel-6","panel-7","panel-8","panel-9","panel-10","panel-11","panel-12","panel-13","panel-14","panel-15","panel-16","panel-17","panel-18","panel-19","panel-20","panel-21","panel-22","panel-23","panel-24","panel-25","panel-26","panel-27","panel-28","panel-29","panel-30","panel-31","panel-32","panel-33","panel-34","panel-35","panel-36"],{"cyber-sn-k8l":["included"],"cyber-sn-v8u":["included"],"cyber-sn-f78u":["included"],"cyber-philips":["included"]}]],"cyber-tesseract":["CYBER","TESSERACT",[["Толщина полотна","105 мм"],["Петли","3 шт., на подшипниках, Securemme (Италия)"]],[["2054 × 857 мм","2054 × 957 мм"],["panel-1","panel-2","panel-3","panel-4","panel-5","panel-6","panel-7","panel-8","panel-9","panel-10","panel-11","panel-12","panel-13","panel-14","panel-15","panel-16","panel-17","panel-18","panel-19","panel-20","panel-21","panel-22","panel-23","panel-24","panel-25","panel-26","panel-27","panel-28","panel-29","panel-30","panel-31","panel-32","panel-33","panel-34","panel-35","panel-36"],{"cyber-sn-k8l":["included"],"cyber-sn-v8u":["included"],"cyber-sn-f78u":["included"],"cyber-philips":["included"]}]],"cyber-tesseract-ash":["CYBER","TESSERACT ASH",[["Толщина полотна","105 мм"],["Петли","3 шт., на подшипниках, Securemme (Италия)"]],[["2054 × 857 мм","2054 × 957 мм"],["panel-1","panel-2","panel-3","panel-4","panel-5","panel-6","panel-7","panel-8","panel-9","panel-10","panel-11","panel-12","panel-13","panel-14","panel-15","panel-16","panel-17","panel-18","panel-19","panel-20","panel-21","panel-22","panel-23","panel-24","panel-25","panel-26","panel-27","panel-28","panel-29","panel-30","panel-31","panel-32","panel-33","panel-34","panel-35","panel-36"],{"cyber-sn-k8l":["included"],"cyber-sn-v8u":["included"],"cyber-sn-f78u":["included"],"cyber-philips":["included"]}]],"cyber-onyx":["CYBER","ONYX",[["Толщина полотна","105 мм"],["Петли","3 шт., на подшипниках, Securemme (Италия)"]],[["2054 × 857 мм","2054 × 957 мм"],["panel-1","panel-2","panel-3","panel-4","panel-5","panel-6","panel-7","panel-8","panel-9","panel-10","panel-11","panel-12","panel-13","panel-14","panel-15","panel-16","panel-17","panel-18","panel-19","panel-20","panel-21","panel-22","panel-23","panel-24","panel-25","panel-26","panel-27","panel-28","panel-29","panel-30","panel-31","panel-32","panel-33","panel-34","panel-35","panel-36"],{"cyber-sn-k8l":["included"],"cyber-sn-v8u":["included"],"cyber-sn-f78u":["included"],"cyber-philips":["included"]}]],"cyber-vector":["CYBER","VECTOR",[["Толщина полотна","105 мм"],["Петли","3 шт., на подшипниках, Securemme (Италия)"]],[["2054 × 857 мм","2054 × 957 мм"],["panel-1","panel-2","panel-3","panel-4","panel-5","panel-6","panel-7","panel-8","panel-9","panel-10","panel-11","panel-12","panel-13","panel-14","panel-15","panel-16","panel-17","panel-18","panel-19","panel-20","panel-21","panel-22","panel-23","panel-24","panel-25","panel-26","panel-27","panel-28","panel-29","panel-30","panel-31","panel-32","panel-33","panel-34","panel-35","panel-36"],{"cyber-sn-k8l":["included"],"cyber-sn-v8u":["included"],"cyber-sn-f78u":["included"],"cyber-philips":["included"]}]],"cyber-lord-white":["CYBER","LORD WHITE",[["Толщина полотна","105 мм"],["Петли","3 шт., на подшипниках, Securemme (Италия)"],["Утепление","Базальтовая плита Rockwool, короб утеплен минеральной ватой URSA"]],[["2054 × 857 мм","2054 × 957 мм"],["panel-1","panel-2","panel-3","panel-4","panel-5","panel-6","panel-7","panel-8","panel-9","panel-10","panel-11","panel-12","panel-13","panel-14","panel-15","panel-16","panel-17","panel-18","panel-19","panel-20","panel-21","panel-22","panel-23","panel-24","panel-25","panel-26","panel-27","panel-28","panel-29","panel-30","panel-31","panel-32","panel-33","panel-34","panel-35","panel-36"],{"cyber-sn-k8l":["included"],"cyber-sn-v8u":["included"],"cyber-sn-f78u":["included"],"cyber-philips":["included"]}]],"cyber-tetris-white":["CYBER","TETRIS WHITE",[["Толщина полотна","105 мм"],["Петли","3 шт., на подшипниках, Securemme (Италия)"],["Утепление","Базальтовая плита Rockwool, короб утеплен минеральной ватой URSA"]],[["2054 × 857 мм","2054 × 957 мм"],["panel-1","panel-2","panel-3","panel-4","panel-5","panel-6","panel-7","panel-8","panel-9","panel-10","panel-11","panel-12","panel-13","panel-14","panel-15","panel-16","panel-17","panel-18","panel-19","panel-20","panel-21","panel-22","panel-23","panel-24","panel-25","panel-26","panel-27","panel-28","panel-29","panel-30","panel-31","panel-32","panel-33","panel-34","panel-35","panel-36"],{"cyber-sn-k8l":["included"],"cyber-sn-v8u":["included"],"cyber-sn-f78u":["included"],"cyber-philips":["included"]}]],"optima-spec":["ОПТИМА","СПЕЦ",[["Толщина полотна","50 мм"],["Толщина короба","62 мм"],["Петли","2 шт., на подшипниках"],["Уплотнение","1 ленточный контур"],["Утепление","Минеральная вата, гофрокартон"]],[["2050 × 860 мм","2050 × 960 мм"],["steel","hdf"],{"kit":["included"]}]],"optima-profi-7-3":["ОПТИМА","ПРОФИ 7-3",[["Толщина полотна","70 мм"],["Толщина короба","90 мм"],["Петли","2 шт., на подшипниках"],["Уплотнение","2 резиновых D-образных контура"],["Утепление","Базальтовая плита"]],[["2050 × 860 мм","2050 × 960 мм"],["mdf"],{"kit":["included"]}]]}, guide={"note":"Параметры относятся к базовой модели. Паспорт собранной двери зависит от комплектации.","warranty":"Для модели указан срок 12 месяцев. Дату начала и перечень деталей уточняйте по талону.","cyber":"Для металлоконструкции CYBER указаны 12 месяцев. Дату начала уточняйте по талону."}, idPrefix="COMMAND-";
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
    ['#mdp-entrance[data-page="cmdoors"]','fp','cmdoors','COMMAND','','fp']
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
