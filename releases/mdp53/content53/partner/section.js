
(function(){
 'use strict';
 var root=document.getElementById('mdp-cooperation');
 if(!root || root.dataset.partnerReady)return;
 root.dataset.partnerReady='1';
 function find(s){return root.querySelector(s)}
 function field(k){return find('#pc-'+k)}
 function value(k){return field(k).value}
 function lower(k){return value(k).toLowerCase()}
 var buttons=root.querySelectorAll('.pc-switch button'),panels=root.querySelectorAll('.pc-detail');
 var msg=field('msg'),copy=field('copy'),status=find('.pc-status'),hint=status.textContent;
 function role(i){
  buttons.forEach(function(el,j){el.setAttribute('aria-pressed',String(j===i));panels[j].hidden=j!==i});
  field('role').selectedIndex=i;
 }
 function resize(){msg.style.height='1px';msg.style.height=(msg.scrollHeight+3)+'px'}
 function render(){
  role(field('role').selectedIndex);
  var floor=field('cover').selectedIndex!==3;
  field('area-label').hidden=!floor;
  var error='';
  ['in','out','area'].forEach(function(k){
   if(k==='area'&&!floor){field(k).setAttribute('aria-invalid','false');return}
   var e=field(k);
   var bad=!e.validity.valid || (e.value!=='' && (!Number.isFinite(e.valueAsNumber)||e.valueAsNumber>999999));
   e.setAttribute('aria-invalid',String(bad));
   if(bad&&!error)error=k==='area'?'Укажите положительную площадь до 999 999 м², не более двух знаков после запятой.':'Количество проёмов должно быть целым числом от 0 до 999 999.';
  });
  var noDoors=value('in')!==''&&value('out')!==''&&Number(value('in'))===0&&Number(value('out'))===0;
  field('install').disabled=noDoors;
  if(noDoors&&!floor)error='Добавьте проёмы или выберите покрытие.';
  copy.disabled=!!error;
  if(error){msg.value='';status.textContent=error;resize();return}
  var town=field('town').selectedIndex===9?'Московская область (город уточню)':value('town');
  var text=['Здравствуйте, Александр! Я '+lower('role')+'. Хочу обсудить сотрудничество.','Объект — '+town+', '+lower('kind')+', '+lower('stage')+'.'];
  if(!noDoors){
   if(value('in')===''||Number(value('in'))>0)text.push('Межкомнатные проёмы — '+(value('in')===''?'уточняются.':Number(value('in'))+' шт.') );
   if(value('out')===''||Number(value('out'))>0)text.push('Входные проёмы — '+(value('out')===''?'уточняются.':Number(value('out'))+' шт.') );
   text.push('Монтаж дверей '+lower('install')+'.');
  }
  if(floor)text.push((field('cover').selectedIndex===2?'Нужен подбор покрытия':value('cover'))+' — '+(value('area')?Number(value('area')).toLocaleString('ru-RU')+' м²':'площадь уточняется')+'.');
  text.push('Срок '+(field('date').selectedIndex?'— ':'')+lower('date')+'. '+(field('plan').selectedIndex?'План без личных данных могу прислать отдельно.':'Плана пока нет.'),'Какие данные нужны для расчёта и согласования условий по объекту?');
  msg.value=text.join('\n');status.textContent=hint;resize();
 }
 buttons.forEach(function(el,i){el.addEventListener('click',function(){role(i);render()})});
 find('.pc-fields').addEventListener('input',render);
 find('.pc-fields').addEventListener('change',render);
 function selectText(){msg.focus();msg.select();msg.setSelectionRange(0,msg.value.length)}
 function manual(){selectText();status.textContent='Выделенный текст можно скопировать через меню «Копировать» или клавишами Ctrl+C / ⌘C.'}
 msg.addEventListener('click',selectText);
 copy.addEventListener('click',function(){
  if(!msg.value)return;
  var current=msg.value;
  try{
   if(!navigator.clipboard||!navigator.clipboard.writeText)return manual();
   navigator.clipboard.writeText(current).then(function(){if(current===msg.value)status.textContent='Текст скопирован. Вставьте его в чат с Александром в Telegram, MAX или VK.'},manual);
  }catch(e){manual()}
 });
 find('.pc-switch').hidden=false;find('.pc-build').hidden=false;render();
 window.addEventListener('resize',resize);
 window.addEventListener('pageshow',render);
})();
