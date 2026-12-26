/* MDP Checkout — preliminary calculation intake, v1.3.
 * Binds an explicitly configured native Tilda form. No direct endpoint,
 * payment, stock claims, or frontend-generated order confirmation.
 */
(function () {
  'use strict';
  if (window.MDPCheckout) return;
  const cfg = window.MDPCheckoutConfig || {};
  const MAX = 4800; // Local preflight guard. The native service may have stricter limits.
  const N = x => Number(x).toLocaleString('ru-RU', {maximumFractionDigits: 6});
  const money = c => (c/100).toLocaleString('ru-RU', {minimumFractionDigits: 2, maximumFractionDigits: 2}) + ' ₽';
  const norm = v => v == null ? '' : String(v).trim();
  const clean = v => norm(v).replace(/[\r\n\t]+/g, ' ');
  const f = (a,b) => a ? b + a : '';
  function validSnapshot(s) {
    if (!s || s.version !== 1 || !Array.isArray(s.items)) throw Error('Корзина не загрузилась. Вернитесь к выбору.');
    if (!Number.isSafeInteger(s.knownCents) || s.knownCents < 0 || !Number.isInteger(s.pendingCount)) throw Error('Не удалось проверить сумму.');
    let total=0, pending=0;
    for (const x of s.items) {
      if (!x.id || !x.title || !x.unit || !Number.isFinite(x.quantity) || x.quantity<=0) throw Error('В корзине нет обязательных параметров позиции.');
      if (x.pricePending) { if(x.price!==null || x.lineTotal!==null) throw Error('Не удалось проверить цену по запросу.'); pending++; }
      else {
        const cents=Math.round(x.lineTotal*100);
        if (!Number.isFinite(x.price) || x.price<0 || !Number.isFinite(x.lineTotal) || !Number.isSafeInteger(cents) || cents<0) throw Error('Не удалось проверить стоимость позиции.');
        total+=cents;
      }
    }
    if (total!==s.knownCents || pending!==s.pendingCount || !Number.isSafeInteger(total)) throw Error('Итог корзины изменился. Обновите расчёт.');
    return s;
  }
  function getSnapshot() {
    if (!window.MDPCart || typeof window.MDPCart.getQuoteSnapshot!=='function') throw Error('Не удалось загрузить корзину. Обновите страницу или напишите Александру.');
    return validSnapshot(window.MDPCart.getQuoteSnapshot());
  }
  function payload(s,ref) {
    validSnapshot(s);
    if(!s.items.length) throw Error('Добавьте товары в корзину.');
    const lines = s.items.map((x,i) => [
      (i+1)+'. '+clean(x.title),
      'код '+clean(x.id),
      x.sku && x.sku!==x.id ? 'арт. '+clean(x.sku) : '',
      f(clean(x.variantId),'вариант '), clean(x.category),
      clean(x.dimensions), clean(x.details),
      N(x.quantity)+' '+clean(x.unit),
      x.pricePending ? 'Цена по запросу' : N(x.price)+' ₽/'+clean(x.unit)+' = '+money(Math.round(x.lineTotal*100))
    ].filter(Boolean).join(' | '));
    return ['Расчёт '+ref, ...lines, s.pendingCount===s.items.length?'Стоимость по запросу':'Известная сумма товаров: '+money(s.knownCents),
      'Позиций с ценой по запросу: '+s.pendingCount,
      'Не является заказом. Наличие, доставка, занос и монтаж согласовываются отдельно.'].join('\n');
  }
  function reference(s,replaceRef) {
    // Keep the same identifier for retries/refreshes of the same selection.
    // Only a non-personal reference and short fingerprint are kept in sessionStorage.
    const input=JSON.stringify(s); let h=2166136261;
    for(let i=0;i<input.length;i++) { h^=input.charCodeAt(i); h=Math.imul(h,16777619); }
    const key=(h>>>0).toString(16)+'-'+input.length;
    try {
      const previous=JSON.parse(sessionStorage.getItem('mdp_checkout_ref_v1')||'null');
      if(!replaceRef && previous && previous.fingerprint===key && /^MDP-[A-F0-9]{16}$/.test(previous.ref))return previous.ref;
    }catch{}
    if(!window.crypto || typeof crypto.getRandomValues!=='function')throw Error('Не удалось создать номер расчёта.');
    const ref='MDP-'+Array.from(crypto.getRandomValues(new Uint8Array(8)),n=>n.toString(16).padStart(2,'0')).join('').toUpperCase();
    if(ref===replaceRef)throw Error('Не удалось создать новый номер. Повторите попытку.');
    try{sessionStorage.setItem('mdp_checkout_ref_v1',JSON.stringify({fingerprint:key,ref}));}catch{}
    return ref;
  }
  // Compare the actual native fields. Do not write form values to browser storage.
  function requestTerms(form){
    syncNativeFields(form);
    return JSON.stringify(['name','phone','city','delivery','address','floor','elevator']
      .map(k=>control(form,k).disabled?'':value(form,k)).concat(checked(form).sort()));
  }
  async function termsDigest(ref,terms){
    const data=new TextEncoder().encode(ref+'\n'+terms);
    return btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.digest('SHA-256',data))));
  }
  const buttons='button[type="submit"],input[type="submit"],button:not([type])';
  const fields=['ref','calc','kind','name','phone','city','delivery','address','floor','elevator','services','consent'];
  const control=(form,name)=>form.elements.namedItem('mdp_'+name);
  const values=(form,name)=>new FormData(form).getAll('mdp_'+name).map(norm);
  const value=(form,name)=>norm(control(form,name)?.value);
  const phoneUI=f=>control(f,'phone')?.closest?.('.t-input-phonemask__wrap');
  const serviceChoices=f=>[...f.querySelectorAll('input[name="mdp_services"][type="checkbox"]')].length?
    [...f.querySelectorAll('input[name="mdp_services"][type="checkbox"]')]:
    [...(control(f,'services')?.closest?.('.t-input-group')?.querySelectorAll('input[type="checkbox"]')||[])];
  const checked=f=>serviceChoices(f).filter(c=>!c.disabled&&c.checked).map(c=>norm(c.value));
  // BF204N stores masked phone and checkbox-group values in separate hidden inputs.
  function syncNativeFields(form) {
    const phone=control(form,'phone');
    if(phone?.type==='hidden'){
      const wrap=phoneUI(form);
      const input=wrap?.querySelector('input[type="tel"]');
      const prefix=norm(wrap?.querySelector('.t-input-phonemask__select')?.textContent).match(/^\+(\d{1,4})$/)?.[1];
      phone.value='';
      if(input && prefix){
        const raw=norm(input.value),digits=raw.replace(/\D/g,'');
        let full='';
        if(raw.startsWith('+'))full=digits;
        else if(prefix==='7' && digits.length===11 && /^[78]/.test(digits))full='7'+digits.slice(1);
        else if(digits)full=prefix+digits;
        phone.value=full?'+'+full:'';
      }
    }
    const services=control(form,'services');
    if(services?.type==='hidden')services.value=checked(form).join(', ');
  }
  function lengthOfForm(form) {
    syncNativeFields(form);
    return [...new FormData(form)].reduce((n,[k,v])=>n+String(k).length+(typeof v==='string'?v.replace(/\r?\n/g,'\r\n').length:0)+2,0);
  }
  function problem(form) {
    syncNativeFields(form);
    if(!value(form,'name'))return ['name','Укажите имя.'];
    const p=value(form,'phone').replace(/\D/g,'');
    if(p.length<10||p.length>15||(p.startsWith('7')&&p.length!==11))return ['phone','Проверьте номер телефона.'];
    if(!value(form,'city'))return ['city','Укажите город или населённый пункт.'];
    if(!['Доставка','По согласованию'].includes(value(form,'delivery')))return ['delivery','Выберите вариант получения.'];
    if(checked(form).includes('Занос')){
      if(!/^-?\d{1,3}$/.test(value(form,'floor')))return ['floor','Укажите этаж цифрами.'];
      if(!value(form,'elevator'))return ['elevator','Укажите, есть ли лифт.'];
    }
    if(!control(form,'consent')?.checked||!values(form,'consent').some(v=>['yes','on','1'].includes(v)))return ['consent','Для отправки подтвердите отдельное согласие на обработку данных для расчёта.'];
  }
  const validateContact=form=>problem(form)?.[1]||'';
  function toggleField(form,name,show,reset) {
    const el=control(form,name),wrap=el.closest('.t-input-group')||el.closest('label')||el;
    if(!show||reset){el.value='';if(el.tagName==='SELECT'&&el.value)el.selectedIndex=-1;}
    el.disabled=!show;
    wrap.hidden=!show;
    if(show)wrap.removeAttribute('data-mdp-collapse');
    else wrap.setAttribute('data-mdp-collapse','');
    el.required=show&&name!=='address';
  }
  function setupDelivery(form){
    const address=control(form,'address');
    address.placeholder='Район или улица, без номера квартиры';
    address.autocomplete='off';
    const elevator=control(form,'elevator');
    if(elevator.tagName!=='SELECT')return;
    // Keep the names and values of preconfigured native options.
    for(const kind of ['Грузовой','Пассажирский','Нет']){
      if(![...elevator.options].some(o=>o.value&&norm(o.text).toLowerCase().startsWith(kind.toLowerCase())))
        elevator.add(new Option(kind,kind));
    }
    const legacy=[...elevator.options].find(o=>norm(o.text)==='Есть');
    if(legacy){if(!legacy.hasAttribute('value'))legacy.value='Есть';legacy.text='Есть, тип уточню';}
  }
  function dependent(form,reset=false) {
    const delivery=value(form,'delivery')==='Доставка';
    const carry=serviceChoices(form).find(x=>norm(x.value)==='Занос');
    if(carry){
      if(!delivery)carry.checked=false;
      carry.disabled=!delivery;
      const label=carry.closest('label')||carry;
      label.hidden=!delivery;
      if(delivery)label.removeAttribute('data-mdp-collapse');else label.setAttribute('data-mdp-collapse','');
    }
    toggleField(form,'address',delivery,reset);
    toggleField(form,'floor',!!carry?.checked,reset);
    toggleField(form,'elevator',!!carry?.checked,reset);
    syncNativeFields(form);
  }
  function e(tag,cls,t) {
    const el=document.createElement(tag);if(cls)el.className=cls;if(t!=null)el.textContent=t;return el;
  }
  const css=`
#mdp-checkout-root,form[data-mdp-quote-bound]{box-sizing:border-box;color:#20221f;font:16px/1.5 Arial,Helvetica,sans-serif;overflow-wrap:anywhere}
#mdp-checkout-root{max-width:946px;padding:106px 18px 22px;margin:auto}
#mdp-checkout-root *,form[data-mdp-quote-bound] *{box-sizing:border-box}
#mdp-checkout-root :is(h1,p,ol){margin:0;padding:0}
#mdp-checkout-root .mcx-summary{background:#f8f6f1;border-radius:20px;box-shadow:0 6px 26px #201c140f;border:1px solid #dedbd2}
#mdp-checkout-root .mcx-head{padding:30px 32px;background:linear-gradient(112deg,#1b1d1b,#30281e);border-radius:19px 19px 0 0;color:#fffbf6}
#mdp-checkout-root .mcx-kicker{font:700 11px/1.35 Arial,sans-serif;letter-spacing:1.75px;text-transform:uppercase;color:#edce9b}
#mdp-checkout-root .mcx-title{font:400 clamp(29px,4.2vw,45px)/1.07 Georgia,serif;letter-spacing:-.03em;color:#fffbf6;margin:11px 0 14px}
#mdp-checkout-root .mcx-desc{max-width:640px;font-size:16px}
#mdp-checkout-root .mcx-ref{font:14px/1.4 Arial,sans-serif;font-variant-numeric:tabular-nums;color:#edce9b;margin-top:12px}
form[data-mdp-quote-bound] [data-mcx=retry]:not([hidden]){display:block;width:100%;background:#fffaf0;color:#663c17;font:600 15px/1.35 Arial,sans-serif;cursor:pointer;margin:8px 0 16px;padding:12px;border:1px solid #af8559;border-radius:10px}
#mdp-checkout-root .mcx-flow{border-bottom:1px solid #dedbd2;background:#fff;padding:0 30px}
#mdp-checkout-root .mcx-flow summary{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:54px;padding:12px 0;cursor:pointer;color:#735022;font:600 15px/1.35 Arial,sans-serif}
#mdp-checkout-root .mcx-flow summary::-webkit-details-marker{display:none}
#mdp-checkout-root .mcx-flow summary::after{content:'';width:8px;height:8px;flex:none;border:solid #906527;border-width:0 2px 2px 0;transform:rotate(45deg);margin:0 5px 4px 0}
#mdp-checkout-root .mcx-flow[open] summary::after{transform:rotate(225deg);margin-top:7px}
#mdp-checkout-root .mcx-flow ol{display:grid;list-style:none;gap:13px;padding:3px 0 20px;counter-reset:step}
#mdp-checkout-root .mcx-flow li{display:grid;grid-template-columns:30px 1fr;column-gap:12px;align-items:start;font-size:14px;color:#57564d}
#mdp-checkout-root .mcx-flow li:before{content:counter(step);counter-increment:step;grid-row:1/3;display:grid;place-items:center;height:30px;border-radius:50%;background:#f4efe6;color:#735022;font-weight:700}
#mdp-checkout-root .mcx-flow [aria-current=step]:before{background:#24211a;color:#edce9b}
#mdp-checkout-root .mcx-flow strong{font:600 15px/1.4 Arial,sans-serif;color:#211d19}
#mdp-checkout-root .mcx-list{list-style:none;padding-inline:30px}
#mdp-checkout-root .mcx-row{display:flex;gap:14px;align-items:flex-start;justify-content:space-between;padding:18px 0;border-bottom:1px solid #dedbd2}
#mdp-checkout-root .mcx-item{min-width:0}
#mdp-checkout-root .mcx-item span{display:block;color:#57564d;font-size:14px}
#mdp-checkout-root .mcx-item summary{font-weight:bold;font-size:14px;color:#79532b;cursor:pointer;padding:9px 0;min-height:42px}
#mdp-checkout-root .mcx-price{flex:none;max-width:45%;font-weight:600;font-variant-numeric:tabular-nums}
#mdp-checkout-root .mcx-sum{padding:20px 30px 10px;font:400 clamp(23px,3vw,30px)/1.18 Georgia,serif;font-variant-numeric:tabular-nums}
#mdp-checkout-root .mcx-info{padding:0 30px;color:#565951;font-size:15px}
#mdp-checkout-root .mcx-actions{display:flex;gap:8px;flex-wrap:wrap;margin:20px 30px 0}
#mdp-checkout-root .mcx-button,form[data-mdp-quote-bound] .t-submit{display:inline-flex;align-items:center;justify-content:center;min-height:46px;border:1px solid #ae9061;border-radius:10px;font:600 14px/1.3 Arial,sans-serif;background:#fff;color:#30281e;padding:10px 15px;cursor:pointer;transition:background .16s}
#mdp-checkout-root .mcx-button:first-child,form[data-mdp-quote-bound] .t-submit{background:#20221f!important;color:#edce9b!important}
#mdp-checkout-root .mcx-button:hover:not(:disabled),form[data-mdp-quote-bound] .t-submit:hover:not(:disabled){background:#edce9b!important;color:#20221f!important}
#mdp-checkout-root .mcx-button:disabled,form[data-mdp-quote-bound] .t-submit:disabled{opacity:.55;cursor:default}
#mdp-checkout-root [data-mcx=new]{width:100%;grid-column:1/-1;background:#f9f0de;color:#52391b}
#mdp-checkout-root [data-mcx=new][hidden]{display:none!important}
#mdp-checkout-root .mcx-talk{display:inline-flex;align-items:center;min-height:46px;margin:2px 30px 18px;color:#79532b!important;font-weight:600;text-decoration:underline;text-underline-offset:4px}
#mdp-checkout-root .mcx-status,form[data-mdp-quote-bound] .mcx-status{font:15px/1.5 Arial,sans-serif;color:#55554d;margin:16px 30px 0}
form[data-mdp-quote-bound] .mcx-status{margin:0 0 14px}
#mdp-checkout-root .mcx-error,form[data-mdp-quote-bound] .mcx-error{color:#953121}
[data-mdp-quote-visible][hidden],form[data-mdp-quote-bound] [data-mdp-collapse]{display:none!important}
form[data-mdp-quote-bound]{max-width:910px;margin:0 auto 32px;padding:24px 30px;border-radius:18px;background:#fff;border:1px solid #dedbd2}
form[data-mdp-quote-bound] .t-input-group{margin-bottom:18px}
form[data-mdp-quote-bound] .t-input-title{font:600 15px/1.4 Arial,sans-serif;color:#20221f;display:block;padding-bottom:7px}
form[data-mdp-quote-bound] :is(.t-input,.t-select){width:100%;min-height:48px;border-radius:10px!important;border:1px solid #aa9b87!important;color:#20221f!important;font:16px/1.4 Arial,sans-serif}
form[data-mdp-quote-bound] input{accent-color:#79532b}
form[data-mdp-quote-bound] label:has(input[type=checkbox]){min-height:44px;display:flex;gap:8px;align-items:center;cursor:pointer}
form[data-mdp-quote-bound] a{color:#79532b!important;text-decoration:underline}
#mdp-checkout-root :focus-visible,form[data-mdp-quote-bound] :focus-visible,form[data-mdp-quote-bound] label:has(input[type=checkbox]:focus-visible){outline:3px solid #a17236!important;outline-offset:3px;scroll-margin-top:100px}
@media(max-width:680px){
#mdp-checkout-root{padding:88px 10px 14px}
#mdp-checkout-root .mcx-head{padding:23px 18px}
#mdp-checkout-root .mcx-list,#mdp-checkout-root .mcx-sum,#mdp-checkout-root .mcx-info{padding-inline:17px}
#mdp-checkout-root .mcx-flow{padding-inline:17px}
#mdp-checkout-root .mcx-row{display:block;padding:14px 0}
#mdp-checkout-root .mcx-price{display:block;max-width:none;margin-top:4px}
#mdp-checkout-root .mcx-actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));margin-inline:17px}
#mdp-checkout-root .mcx-button{padding:10px 5px}
#mdp-checkout-root .mcx-status,#mdp-checkout-root .mcx-talk{margin-inline:17px}
form[data-mdp-quote-bound]{padding:18px 14px;width:calc(100% - 20px)}
form[data-mdp-quote-bound] .t-submit{width:100%;white-space:normal;height:auto!important}
}
@media(prefers-reduced-motion:reduce){#mdp-checkout-root .mcx-button,form[data-mdp-quote-bound] .t-submit{transition:none}}
form[data-mdp-quote-bound] .t-input-phonemask__select{white-space:nowrap;flex:none}
`;
  function stages(){
    const panel=e('details','mcx-flow'),steps=e('ol');
    panel.append(e('summary','','Как перейти от расчёта к заказу'),steps);
    [
      ['Предварительный расчёт','Сейчас вы здесь. Александр проверит состав и стоимость по вашему запросу. Код расчёта нужен для сверки.'],
      ['Подтверждённый заказ','Вы согласуете с менеджером наличие, комплектацию, услуги, итоговую стоимость и срок получения. Затем обе стороны подтверждают заказ.'],
      ['Ожидание оплаты','Если согласована предоплата, менеджер сообщит, как оплатить подтверждённый заказ.'],
      ['Оплата подтверждена','Для онлайн-платежа нужно подтверждение банка. Переход по ссылке или снимок экрана оплату не подтверждает.'],
      ['Выполнен','После передачи товара и выполнения согласованных услуг.']
    ].forEach(([name,detail],i)=>{
      const step=e('li');
      if(!i)step.setAttribute('aria-current','step');
      step.append(e('strong','',name),e('span','',detail));steps.append(step);
    });
    return panel;
  }
  function display(root) {
    if(root.dataset.mdpCheckoutReady==='1')return;
    root.dataset.mdpCheckoutReady='1';
    const style=e('style','',css),summary=e('section','mcx-summary');
    const lead=e('header','mcx-head');
    const title=e('h1','mcx-title','Предварительный расчёт');
    const desc=e('p','mcx-desc','Александр проверит наличие, комплектацию и сроки. До подтверждения менеджером предоплата не нужна.');
    const list=e('ol','mcx-list');const sum=e('p','mcx-sum');const ref=e('p','mcx-ref');
    const action=e('div','mcx-actions');
    const button=(label,name)=>{
      const b=e('button','mcx-button',label);b.type='button';b.dataset.mcx=name;action.append(b);return b;
    };
    const edit=button('Открыть корзину','cart'),copy=button('Скопировать','copy'),download=button('Скачать TXT','txt'),pdf=button('Печать / PDF','pdf');
    // Outside the native form: the success screen can hide its entire input area.
    const startNew=button('Начать новый расчёт','new');
    startNew.hidden=true;
    edit.onclick=()=>window.MDPCart?.open();
    const message=e('p','mcx-status');message.setAttribute('role','status');message.setAttribute('aria-live','polite');
    const talk=e('a','mcx-talk','Написать Александру');talk.href='https://t.me/Van_Aleksandr_Z';talk.target='_blank';talk.rel='noopener noreferrer';
    const info=e('p','mcx-info','Доставка, занос, замер и монтаж зависят от города и условий на объекте. За пределами Московской области всё согласуем индивидуально.');
    lead.append(e('div','mcx-kicker','Магазин дверей и пола'),title,desc,ref);
    const defaultInfo=info.textContent;
    const retry=e('button','mcx-button','Менеджер не получил расчёт. Разрешить повтор');
    retry.type='button';retry.dataset.mcx='retry';retry.hidden=true;
    summary.append(lead,stages(),list,sum,info,action,message,talk);
    root.replaceChildren(style,summary);
    let form=null, formNote=null, snapshotText='', currentRef='', lastFingerprint='', ready=false;
    let waitForCart=true;
    let lastCity='',lastDelivery='',blockedBySize=false,clickAt=0,submitAt=0;
    // A session marker protects a repeated click or refresh. No contact data or order status.
    const receiptKey='mdp_checkout_attempt_v1';
    let attempt=null,timer=0,awaitingSignal=false;
    let retryRef='',sentTerms='',checkedTerms='',match=false;
    try{
      const a=JSON.parse(sessionStorage.getItem(receiptKey));
      if(a&&/^MDP-[0-9A-F]{16}$/.test(a.ref)&&['sending','unknown','accepted'].includes(a.state)){
        if(a.state==='sending')a.state='unknown';
        attempt=a;
      }
    }catch{}
    function remember(a){
      clearTimeout(timer);
      attempt=a;
      try{if(a)sessionStorage.setItem(receiptKey,JSON.stringify(a));else sessionStorage.removeItem(receiptKey);}catch{}
    }
    function sameRequest(){
      const terms=requestTerms(form);
      if(sentTerms)return terms===sentTerms;
      // On refresh, verify a retyped request against the saved digest. Fail closed if
      // unavailable (old versions, unavailable session storage or Web Crypto).
      if(!attempt?.digest)return false;
      if(checkedTerms!==terms){
        checkedTerms=terms;
        match=false;
        const saved=attempt;
        termsDigest(saved.ref,terms).then(digest=>{
          if(saved!==attempt||checkedTerms!==terms||retryRef!==saved.ref)return;
          match=digest===saved.digest;
          checkSize();
        }).catch(()=>{});
      }
      return match;
    }
    function receipt(){
      const busy=attempt?.state==='sending';
      const state=busy||attempt?.ref===currentRef?attempt?.state:'';
      const retrying=state==='unknown'&&retryRef===currentRef;
      startNew.hidden=!state||!snapshotText;
      startNew.disabled=busy;
      retry.hidden=state!=='unknown'||retrying;
      form.setAttribute('aria-busy',String(busy));
      if(!state)return false;
      if(retrying){
        if(!sameRequest()){
          setStatus('Для повтора нужны прежние данные и условия. Для другого города или услуг нажмите «Начать новый расчёт».',true);
          return true;
        }
        setStatus('Проверьте условия и отправьте расчёт с прежним кодом ещё раз.');
        return false;
      }
      if(state==='sending')setStatus('Ждём ответ формы по расчёту '+attempt.ref+'. Корзина сохранена.');
      if(state==='accepted')setStatus('Форма подтвердила приём расчёта '+attempt.ref+'. Заказ ещё не оформлен. Для другого города или услуг нажмите «Начать новый расчёт».');
      if(state==='unknown')setStatus('Нет подтверждения приёма '+attempt.ref+'. Корзина сохранена. Перед повтором уточните у Александра, получен ли расчёт.',true);
      return true;
    }
    function resolveAttempt(state){
      if(!awaitingSignal||!attempt||attempt.state==='accepted')return;
      if(state==='accepted'){
        awaitingSignal=false;retryRef=sentTerms=checkedTerms='';
        match=false;
        delete attempt.digest;
      }
      const previous=attempt.ref;
      remember({...attempt,state});
      form.removeAttribute('aria-busy');
      if(previous!==currentRef&&snapshotText)setStatus('Корзина изменилась. Проверьте новый расчёт.');
      checkSize();
    }
    retry.onclick=()=>{
      if(attempt?.ref!==currentRef||attempt.state!=='unknown'||!fresh())return;
      retryRef=currentRef;clickAt=submitAt=0;
      checkSize();
      if(ready)form.querySelector(buttons)?.focus();
      else control(form,'city').focus();
    };
    startNew.onclick=()=>{
      if(!form||!form.isConnected||!attempt||attempt.ref!==currentRef||
         !['unknown','accepted'].includes(attempt.state)||!fresh())return;
      let next;
      try{next=reference(getSnapshot(),currentRef);}
      catch(err){setStatus(err.message,true);return;}
      awaitingSignal=false;
      retryRef=sentTerms=checkedTerms='';
      match=false;clickAt=submitAt=0;
      remember(null);
      currentRef=next;
      clearNative();
      // BF204N may have collapsed the fields after success. Keep its original
      // controls and handlers; never submit or accept consent on this click.
      form.classList.remove('js-send-form-success');
      for(const node of form.querySelectorAll('.t-form__successbox,.js-successbox'))node.style.display='none';
      for(const node of form.querySelectorAll('.t-form__inputsbox')){
        node.style.removeProperty('display');
        node.hidden=false;
      }
      for(const b of form.querySelectorAll(buttons))b.dataset.mdpDisabled='1';
      dependent(form);
      render();
      if(ready)setStatus('Новый расчёт '+currentRef+'. Корзина сохранена. Проверьте город и услуги и подтвердите согласие заново.');
      control(form,'city').focus();
    };
    const setStatus=(msg,bad=false)=>{
      for(const node of [message,formNote])if(node){
        if(node.textContent!==msg)node.textContent=msg;
        node.classList.toggle('mcx-error',bad);
      }
    };
    function enable(v){
      ready=v;
      if(form)form.closest(cfg.formSelector).hidden=!snapshotText;
      if(form)for(const b of form.querySelectorAll(buttons)){
        if(!v&&!b.disabled){b.disabled=true;b.dataset.mdpDisabled='1';}
        if(v&&b.dataset.mdpDisabled==='1'){b.disabled=false;delete b.dataset.mdpDisabled;}
      }
    }
    function checkSize(){
      if(!form||!snapshotText)return;
      const calc=control(form,'calc'),code=control(form,'ref');
      const mismatch=calc.value!==snapshotText||code.value!==currentRef||
        [calc,code].some(n=>n.maxLength>=0&&n.value.length>n.maxLength);
      const tooLong=mismatch||lengthOfForm(form)>MAX;
      const locked=receipt();
      enable(!tooLong&&!locked);
      if(tooLong)setStatus('Расчёт не помещается в форму. Сохраните TXT или PDF целиком и передайте Александру. Корзина сохранена.',true);
      else if(blockedBySize&&!locked)setStatus('Проверьте расчёт перед отправкой.');
      blockedBySize=tooLong;
    }
    function clearNative(){
      if(!form)return;
      control(form,'ref').value=control(form,'calc').value='';
      control(form,'consent').checked=false;
    }
    function render() {
      ready=false;snapshotText='';copy.disabled=download.disabled=pdf.disabled=true;
      edit.disabled=!window.MDPCart?.open;
      info.textContent=defaultInfo;
      try{
        const s=getSnapshot();
        if(s.items.some(x=>x.category==='Услуги'))info.textContent+=' Сверьте услуги из проекта с полями доставки, заноса, замера и монтажа в форме.';list.replaceChildren();
        if(!s.items.length)throw Error('Корзина пока пуста. Добавьте товары и вернитесь к расчёту.');
        const identity=JSON.stringify(s);
        if(!currentRef||identity!==lastFingerprint){
          currentRef=reference(s);lastFingerprint=identity;clearNative();
        }
        snapshotText=payload(s,currentRef);
        ref.textContent='Код расчёта '+currentRef;
        for(const x of s.items){
          const li=e('li','mcx-row'),block=e('div','mcx-item');
          block.append(e('strong','',x.title));
          const meta=[x.sku,x.variantId,x.dimensions].filter(Boolean).join(' · ');
          if(meta)block.append(e('span','',meta));
          if(x.details){
            const details=e('details');
            details.append(e('summary','','Комплектация'),e('span','',x.details));
            block.append(details);
          }
          li.append(block,e('span','mcx-price',N(x.quantity)+' '+x.unit+' · '+(x.pricePending?'По запросу':money(Math.round(x.lineTotal*100)))));
          list.append(li);
        }
        sum.textContent=s.items.length===s.pendingCount?'Стоимость уточнит менеджер':
          (s.pendingCount?'Сумма позиций с ценой':'Сумма товаров')+' — '+money(s.knownCents)+(s.pendingCount?' · '+s.pendingCount+' по запросу':'');
        download.disabled=copy.disabled=false;pdf.disabled=!window.MDPCart?.printQuote;
        if(form){
          control(form,'ref').value=currentRef;
          control(form,'calc').value=snapshotText;
          control(form,'kind').value='quote';
          setStatus('Проверьте товары и заполните данные для связи.');
          checkSize();
        }else setStatus('Приём расчётов на сайте пока недоступен. Скачайте расчёт и передайте его Александру.');
      }catch(err){
        startNew.hidden=retry.hidden=true;clearNative();enable(false);list.replaceChildren();sum.textContent=ref.textContent='';
        lastFingerprint=currentRef='';
        if(waitForCart&&!window.MDPCart?.getQuoteSnapshot)setStatus('Загружаем товары из корзины…');
        else setStatus(err?.message||'Не удалось подготовить расчёт.',true);
      }
    }
    function fresh(){
      try{if(snapshotText&&JSON.stringify(getSnapshot())===lastFingerprint)return true;}catch{}
      render();
      if(snapshotText)setStatus('Корзина изменилась. Проверьте обновлённый расчёт.',true);
      return false;
    }
    function update(){
      const city=value(form,'city'),delivery=value(form,'delivery');
      dependent(form,city!==lastCity||delivery!==lastDelivery);
      lastCity=city;lastDelivery=delivery;
      checkSize();
    }
    function guard(event){
      const cancel=()=>{event.preventDefault();event.stopImmediatePropagation();};
      if(!form||!form.isConnected||!fresh()){cancel();return;}
      if(attempt?.state==='sending'||(attempt?.ref===currentRef&&
         !(attempt.state==='unknown'&&retryRef===currentRef))){cancel();checkSize();return;}
      if(form.method!=='post'||!form.querySelector('input[name="formservices[]"]:not([disabled])')?.value){
        cancel();enable(false);setStatus('Приём расчётов недоступен. Сохраните TXT или PDF и свяжитесь с Александром.',true);return;
      }
      control(form,'calc').value=snapshotText;
      control(form,'ref').value=currentRef;
      control(form,'kind').value='quote';
      update();
      if(!ready){cancel();return;}
      const error=problem(form);
      if(error){
        cancel();setStatus(error[1],true);
        const first=error[0]==='phone'?phoneUI(form)?.querySelector('input[type="tel"]'):null;
        (first||control(form,error[0])).focus();return;
      }
      const now=Date.now();
      if(now-submitAt<2500||(event.type==='click'&&now-clickAt<2500)){
        cancel();return;
      }
      if(event.type==='click'){clickAt=now;return;}
      submitAt=now;awaitingSignal=true;
      retryRef=checkedTerms='';match=false;
      sentTerms=requestTerms(form);
      const id=currentRef;
      const digest=attempt?.ref===id?attempt.digest:undefined;
      remember({ref:id,state:'sending',digest});
      if(!digest)termsDigest(id,sentTerms).then(result=>{
        if(attempt?.ref!==id||attempt.state==='accepted')return;
        attempt.digest=result;
        try{sessionStorage.setItem(receiptKey,JSON.stringify(attempt));}catch{}
      }).catch(()=>{});

      // Let the native form finish serializing before disabling its submit button.
      timer=setTimeout(()=>resolveAttempt('unknown'),45000);
      receipt();
      setTimeout(checkSize,0);
    }
    function exportStatus(text){
      if(form&&receipt())return;
      setStatus(text);
    }
    function serviceNote(){
      if(!form)return '';
      update();
      return [value(form,'city'),value(form,'delivery'),...checked(form),value(form,'floor')&&'Этаж '+value(form,'floor'),value(form,'elevator')&&'Лифт · '+value(form,'elevator')].filter(Boolean).map(clean).join(' · ');
    }
    function asText(){return [snapshotText,serviceNote()].filter(Boolean).join('\n');}
    copy.onclick=async()=>{
      if(!fresh())return;
      try{await navigator.clipboard.writeText(asText());exportStatus('Расчёт скопирован.');}
      catch{setStatus('Копирование недоступно. Скачайте TXT.',true);}
    };
    download.onclick=()=>{
      if(!fresh())return;
      const a=e('a');a.href=URL.createObjectURL(new Blob([asText()],{type:'text/plain;charset=utf-8'}));
      a.download=currentRef+'.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
      exportStatus('Файл подготовлен.');
    };
    pdf.onclick=()=>{if(fresh()&&!window.MDPCart.printQuote(currentRef,serviceNote()))setStatus('Разрешите новое окно для печати или скачайте TXT.',true);};
    function bind(){
      let host;
      if(!cfg.formSelector||!/^#rec\d+$/.test(cfg.formSelector))return true;
      const hosts=document.querySelectorAll(cfg.formSelector);
      if(!hosts.length)return false;
      host=hosts[0];
      const candidates=host.matches('form')?[host]:[...host.querySelectorAll('form')];
      if(!candidates.length)return false;
      const candidate=candidates[0];
      const valid=hosts.length===1&&candidates.length===1&&cfg.enableNativeQuote===true&&
        location.pathname.replace(/\/+$/,'')==='/checkout'&&candidate.method==='post'&&
        candidate.querySelector('input[name="formservices[]"]:not([disabled])')?.value&&
        fields.every(name=>control(candidate,name)&&!control(candidate,name).disabled)&&
        fields.filter(name=>name!=='services').every(name=>candidate.querySelectorAll('[name="mdp_'+name+'"]').length===1)&&
        control(candidate,'consent').type==='checkbox'&&
        control(candidate,'calc').tagName==='TEXTAREA'&&control(candidate,'delivery').tagName==='SELECT'&&
        control(candidate,'elevator').tagName==='SELECT'&&candidate.querySelector(buttons)&&
        ['Занос','Замер','Монтаж'].every(label=>serviceChoices(candidate).some(x=>norm(x.value)===label));
      if(!valid&&hosts.length===1&&candidates.length===1&&cfg.enableNativeQuote===true&&
         (!candidate.querySelector(buttons)||!candidate.querySelector('input[name="formservices[]"]:not([disabled])')?.value||
           fields.some(name=>!control(candidate,name))))return false;
      if(!valid){
        for(const group of hosts){
          group.hidden=true;
          group.querySelectorAll(buttons).forEach(b=>b.disabled=true);
          group.addEventListener('submit',ev=>{ev.preventDefault();ev.stopImmediatePropagation();},true);
        }
        return true;
      }
      form=candidate;
      form.dataset.mdpQuoteBound='1';
      setupDelivery(form);
      form.classList.add('ym-disable-keys','ym-hide-content');
      form.querySelectorAll('input,textarea,select').forEach(x=>x.classList.add('ym-disable-keys'));
      clearNative();
      for(const n of ['ref','calc','kind']){
        const el=control(form,n);
        el.readOnly=true;
        const wrap=el.closest('.t-input-group')||el;
        wrap.setAttribute('data-mdp-collapse','');
      }
      formNote=e('p','mcx-status');
      const b=form.querySelector(buttons);
      const actions=b.closest('.t-form__submit')||b;
      actions.before(formNote,retry);
      form.addEventListener('tildaform:aftersuccess',ev=>{
        if(ev.target===form&&(!ev.detail?.mdp_ref||ev.detail.mdp_ref===attempt?.ref))resolveAttempt('accepted');
      });
      form.addEventListener('tildaform:aftererror',ev=>{
        if(ev.target===form&&(!ev.detail?.mdp_ref||ev.detail.mdp_ref===attempt?.ref))resolveAttempt('unknown');
      });
      form.addEventListener('input',update,true);
      form.addEventListener('change',update,true);
      form.addEventListener('reset',()=>queueMicrotask(()=>{clearNative();update();render();}));
      // Capture before the form's own submit/click handlers. No duplicate event binding on re-init.
      document.addEventListener('click',ev=>{
        if(form.contains(ev.target)&&ev.target.closest(buttons))guard(ev);
      },true);
      document.addEventListener('submit',ev=>{if(ev.target===form)guard(ev);},true);
      // Do not fall through to a raw browser POST if the native Tilda runtime is absent.
      window.addEventListener('submit',ev=>{
        if(ev.target===form && !ev.defaultPrevented){
          ev.preventDefault();resolveAttempt('unknown');
        }
      });
      update();render();
      host.dataset.mdpQuoteVisible='1';
      return true;
    }
    if(!window.MDPCart?.getQuoteSnapshot)setTimeout(()=>{
      waitForCart=false;
      if(!window.MDPCart?.getQuoteSnapshot)render();
    },8000);
    document.addEventListener('mdp:cart:ready',render);
    document.addEventListener('mdp:cart:updated',render);
    window.addEventListener('storage',ev=>{if(!ev.key||ev.key==='mdp_cart_v1')render();});
    window.addEventListener('pageshow',()=>{if(form)update();render();});
    render();
    if(!bind()){
      // No raw browser submission from a partially mounted record.
      const blockPending=ev=>{
        const target=ev.target;
        if(!form&&target.closest?.(cfg.formSelector)&&(ev.type==='submit'||target.closest(buttons))){
          ev.preventDefault();ev.stopImmediatePropagation();
        }
      };
      for(const name of ['click','submit'])document.addEventListener(name,blockPending,true);
      const observer=new MutationObserver(()=>{
        if(bind()){
          observer.disconnect();
          for(const name of ['click','submit'])document.removeEventListener(name,blockPending,true);
        }
      });
      observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['value','disabled','name']});
      setTimeout(()=>observer.disconnect(),12000);
    }
  }
  function init(){const root=document.getElementById('mdp-checkout-root');if(root)display(root);}
  window.MDPCheckout={version:'1.3.0',validSnapshot,payload,syncNativeFields,lengthOfForm,validateContact,init};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
