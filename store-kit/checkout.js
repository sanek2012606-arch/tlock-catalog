/* MDP Checkout — preliminary calculation intake, v1.
 * Binds an explicitly configured native Tilda form. No direct endpoint,
 * payment, stock claims, or frontend-generated order confirmation.
 */
(function () {
  'use strict';
  if (window.MDPCheckout) return;
  const cfg = window.MDPCheckoutConfig || {};
  const MAX = 4800; // Tilda recommends <=5000 for the entire form, receivers may be stricter.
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
    if (!window.MDPCart || typeof window.MDPCart.getQuoteSnapshot!=='function') throw Error('Новая версия корзины не загрузилась. Не отправляйте пустой расчёт.');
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
    return ['Расчёт '+ref, ...lines, 'Известная сумма товаров: '+money(s.knownCents),
      'Позиций с ценой по запросу: '+s.pendingCount,
      'Не является заказом. Наличие, доставка, занос и монтаж согласовываются отдельно.'].join('\n');
  }
  function reference(s) {
    // Keep the same identifier for retries/refreshes of the same selection.
    // Only a non-personal reference and short fingerprint are kept in sessionStorage.
    const input=JSON.stringify(s); let h=2166136261;
    for(let i=0;i<input.length;i++) { h^=input.charCodeAt(i); h=Math.imul(h,16777619); }
    const key=(h>>>0).toString(16)+'-'+input.length;
    try {
      const previous=JSON.parse(sessionStorage.getItem('mdp_checkout_ref_v1')||'null');
      if(previous && previous.fingerprint===key && /^MDP-[A-F0-9]{16}$/.test(previous.ref))return previous.ref;
    }catch{}
    if(!window.crypto || typeof crypto.getRandomValues!=='function')throw Error('Не удалось создать номер расчёта.');
    const ref='MDP-'+Array.from(crypto.getRandomValues(new Uint8Array(8)),n=>n.toString(16).padStart(2,'0')).join('').toUpperCase();
    try{sessionStorage.setItem('mdp_checkout_ref_v1',JSON.stringify({fingerprint:key,ref}));}catch{}
    return ref;
  }
  // Tilda BF204N renders the phone and multiple-choice values in hidden
  // inputs. Synchronize from the visible, selected native controls before the
  // capture-phase guard; do not send stale hidden values after an edit.
  function syncNativeFields(form) {
    const phone=form.elements.namedItem('mdp_phone');
    if(phone?.type==='hidden'){
      const wrap=phone.closest('.t-input-phonemask__wrap');
      const input=wrap?.querySelector('input[type="tel"]');
      const prefix=norm(wrap?.querySelector('.t-input-phonemask__select')?.textContent).match(/^\+(\d{1,4})$/)?.[1];
      if(input && prefix){
        const raw=norm(input.value),digits=raw.replace(/\D/g,'');
        let full='';
        if(raw.startsWith('+'))full=digits;
        else if(prefix==='7' && digits.length===11 && digits[0]==='8')full='7'+digits.slice(1);
        else if(prefix==='7' && digits.length===11 && digits[0]==='7')full=digits;
        else if(digits)full=prefix+digits;
        phone.value=full?'+'+full:'';
      }
    }
    const services=form.elements.namedItem('mdp_services');
    if(services?.type==='hidden'){
      const group=services.closest('.t-input-group');
      const checks=group?[...group.querySelectorAll('input[type="checkbox"]')]:[];
      if(checks.length)services.value=checks.filter(x=>x.checked).map(x=>x.value).join(', ');
    }
  }
  function lengthOfForm(form) {
    syncNativeFields(form);
    return [...new FormData(form)].reduce((n,[k,v])=>n+String(k).length+(typeof v==='string'?v.length:0)+2,0);
  }
  function validateContact(form) {
    syncNativeFields(form);
    const fd=new FormData(form), val=k=>norm(fd.get(k));
    if(!val('mdp_name'))return 'Укажите имя.';
    const p=val('mdp_phone').replace(/\D/g,'');
    if(p.length<10 || p.length>15)return 'Проверьте номер телефона.';
    if(!val('mdp_city'))return 'Укажите город или населённый пункт.';
    if(!val('mdp_delivery'))return 'Выберите способ получения.';
    const delivery=val('mdp_delivery');
    if(delivery==='Доставка' && !val('mdp_address'))return 'Для расчёта доставки укажите район, улицу или адрес объекта.';
    const wantCarry=fd.getAll('mdp_services').some(x=>String(x).toLowerCase().includes('занос'));
    if(wantCarry && (!val('mdp_floor') || !val('mdp_elevator')))return 'Для заноса укажите этаж и лифт.';
    if(!fd.getAll('mdp_consent').some(v=>v==='yes'||v==='on'||v==='1'))return 'Подтвердите согласие на обработку данных для расчёта.';
    return '';
  }
  function e(tag,cls,t) {
    const el=document.createElement(tag);if(cls)el.className=cls;if(t!=null)el.textContent=t;return el;
  }
  function display(root) {
    if(root.dataset.mdpCheckoutReady==='1')return;
    root.dataset.mdpCheckoutReady='1';
    const style=e('style');style.textContent=`
#mdp-checkout-root{font:16px/1.5 Arial,sans-serif;color:#292620;background:#f8f6f1;padding:24px;box-sizing:border-box}
#mdp-checkout-root *{box-sizing:border-box}
#mdp-checkout-root .mcx-summary{max-width:920px;margin:auto;padding:clamp(16px,3vw,32px);background:#fff;border:1px solid #ded4bf;border-radius:18px;box-shadow:0 12px 42px #33271512;overflow-wrap:anywhere}
#mdp-checkout-root .mcx-title{font:400 clamp(26px,4vw,42px)/1.15 Georgia,serif;margin:0 0 10px}
#mdp-checkout-root .mcx-desc,#mdp-checkout-root .mcx-ref{color:#5a5245;margin:0 0 15px}
#mdp-checkout-root .mcx-ref{font-weight:700;color:#79532b}
#mdp-checkout-root .mcx-list{list-style:none;margin:0;padding:0}
#mdp-checkout-root .mcx-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(110px,200px);gap:12px;padding:14px 0;border-bottom:1px solid #eee8dd}
#mdp-checkout-root .mcx-item span{display:block;font-size:14px;color:#5e574b}
#mdp-checkout-root .mcx-price{text-align:right;font-weight:700;color:#79532b}
#mdp-checkout-root .mcx-sum{font-weight:700;font-size:19px}
#mdp-checkout-root .mcx-actions{display:flex;flex-wrap:wrap;gap:8px}
#mdp-checkout-root .mcx-secondary{min-height:44px;padding:8px 14px;border:1px solid #b39461;border-radius:9px;background:#24231f;color:#f7e0ad;cursor:pointer;font:inherit}
#mdp-checkout-root button:disabled{opacity:.5;cursor:default}
#mdp-checkout-root .mcx-status{padding:12px;border-radius:8px;background:#ece7db;color:#4d412d}
#mdp-checkout-root .mcx-error{background:#fff0e4;color:#803e21}
@media(max-width:560px){#mdp-checkout-root{padding:12px}#mdp-checkout-root .mcx-row{grid-template-columns:1fr;gap:4px}#mdp-checkout-root .mcx-price{text-align:left}#mdp-checkout-root .mcx-secondary{flex:1;min-width:150px}}
`;
    root.append(style);
    const title=e('h1','mcx-title','Двери и пол — ваш расчёт');
    const desc=e('p','mcx-desc','Отправьте выбранные товары Александру на уточнение. Никакой предоплаты: наличие, доставка, занос и монтаж согласовываются отдельно.');
    const list=e('ol','mcx-list'); const sum=e('p','mcx-sum');const ref=e('p','mcx-ref');
    const message=e('p','mcx-status');message.setAttribute('role','status');message.setAttribute('aria-live','polite');
    const actions=e('div','mcx-actions');
    const edit=e('button','mcx-secondary','Открыть корзину');edit.type='button';edit.onclick=()=>window.MDPCart?.open();
    const copy=e('button','mcx-secondary','Копировать расчёт');copy.type='button';
    const download=e('button','mcx-secondary','Скачать расчёт');download.type='button';
    actions.append(edit,copy,download);
    const summary=e('section','mcx-summary');summary.append(title,desc,ref,list,sum,actions,message);root.append(summary);
    let form=null, snapshotText='', currentRef='', lastFingerprint='', ready=false;
    // Native form stays separate from the summary. Never submit or fake the Tilda request.
    let formHost=null;
    try{if(cfg.formSelector)formHost=document.querySelector(cfg.formSelector);}catch{}
    const candidate=formHost&&(formHost.matches('form')?formHost:formHost.querySelector('form'));
    const required=['mdp_ref','mdp_calc','mdp_kind','mdp_name','mdp_phone','mdp_city','mdp_delivery','mdp_address','mdp_floor','mdp_elevator','mdp_services','mdp_consent'];
    if(candidate && required.every(n=>candidate.elements.namedItem(n)) && cfg.enableNativeQuote===true) {
      form=candidate;
      form.dataset.mdpQuoteBound='1';
      // In Metrica, these fields must not record typed text. Verify the live counter separately.
      form.querySelectorAll('input,textarea,select').forEach(x=>x.classList.add('ym-disable-keys'));
      for(const n of ['mdp_ref','mdp_calc']) form.elements.namedItem(n).readOnly=true;
      form.elements.namedItem('mdp_kind').value='quote';
    }else if(candidate){
      // Do not allow the specifically configured form to send an empty or unverified calculation.
      for(const b of candidate.querySelectorAll('button[type="submit"],input[type="submit"],button:not([type])'))b.disabled=true;
      candidate.addEventListener('submit',ev=>{ev.preventDefault();ev.stopImmediatePropagation();},true);
      candidate.addEventListener('click',ev=>{if(ev.target.closest('button[type="submit"],input[type="submit"],button:not([type])')){ev.preventDefault();ev.stopImmediatePropagation();}},true);
    }
    function setStatus(text, bad=false){message.textContent=text;message.classList.toggle('mcx-error',!!bad);}
    function render() {
      ready=false; snapshotText=''; copy.disabled=download.disabled=true;
      try{
        const s=getSnapshot();list.replaceChildren();
        if(!s.items.length)throw Error('Корзина пока пуста. Выберите товары и вернитесь сюда.');
        const newFingerprint=JSON.stringify(s);
        if(!currentRef||newFingerprint!==lastFingerprint){currentRef=reference(s);lastFingerprint=newFingerprint;}
        snapshotText=payload(s,currentRef);
        ref.textContent='Номер расчёта: '+currentRef;
        for(const x of s.items){
          const li=e('li','mcx-row');const block=e('div','mcx-item');
          block.append(e('strong','',x.title),e('span','', [x.sku,x.dimensions,x.details].filter(Boolean).join(' · ')));
          li.append(block,e('span','mcx-price',N(x.quantity)+' '+x.unit+' · '+(x.pricePending?'Цена по запросу':money(Math.round(x.lineTotal*100)))));
          list.append(li);
        }
        sum.textContent='Известная сумма товаров: '+money(s.knownCents)+(s.pendingCount?' · '+s.pendingCount+' поз. по запросу':'')+'. Дополнительные услуги уточняются.';
        download.disabled=copy.disabled=false;
        if(form){
          form.elements.namedItem('mdp_ref').value=currentRef;
          form.elements.namedItem('mdp_calc').value=snapshotText;
          form.elements.namedItem('mdp_kind').value='quote';
          const tooLong=lengthOfForm(form)>MAX;
          ready=!tooLong;
          setStatus(tooLong?'Расчёт слишком большой для формы. Скачайте целый файл или скопируйте текст; корзина сохранена.':'Проверьте товары и заполните данные для связи.',tooLong);
        }else setStatus('Онлайн-отправка пока не подключена. Можно скопировать полный расчёт или скачать его. Никакая заявка не отправлена.',true);
      }catch(err){list.replaceChildren();sum.textContent='';ref.textContent='';setStatus(err?.message||'Не удалось подготовить расчёт.',true);}
      if(form) for(const b of form.querySelectorAll('button[type="submit"],input[type="submit"],button:not([type])')){
        if(!ready){if(!b.disabled){b.disabled=true;b.dataset.mdpDisabled='1';}}
        else if(b.dataset.mdpDisabled==='1'){b.disabled=false;delete b.dataset.mdpDisabled;}
      }
    }
    function guard(event){
      const previous=lastFingerprint;
      render();
      if(!ready || lastFingerprint!==previous) {
        event.preventDefault();event.stopImmediatePropagation();
        setStatus(lastFingerprint!==previous?'Корзина изменилась. Проверьте обновлённый расчёт перед отправкой.':message.textContent,true);return;
      }
      const err=validateContact(form);
      if(err){event.preventDefault();event.stopImmediatePropagation();setStatus(err,true);}
      // Native Tilda handling continues. No success screen or cart clearing here.
    }
    if(form){
      form.addEventListener('submit',guard,true);
      form.addEventListener('click',ev=>{if(ev.target.closest('button[type="submit"],input[type="submit"],button:not([type])'))guard(ev);},true);
      form.addEventListener('input',()=>{
        if(!snapshotText)return;
        const within=lengthOfForm(form)<=MAX;
        if(ready!==within)render();
      });
    }
    copy.onclick=async()=>{try{await navigator.clipboard.writeText(snapshotText);setStatus('Расчёт скопирован. Это ещё не отправка.');}catch{setStatus('Копирование недоступно. Скачайте текст расчёта.',true)}};
    download.onclick=()=>{if(!snapshotText)return;const a=e('a');a.href=URL.createObjectURL(new Blob([snapshotText],{type:'text/plain;charset=utf-8'}));a.download=currentRef+'.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000);setStatus('Файл расчёта подготовлен. Это ещё не отправка.');};
    document.addEventListener('mdp:cart:updated',render);
    window.addEventListener('storage',ev=>{if(!ev.key||ev.key==='mdp_cart_v1')render();});
    render();
  }
  function init(){const root=document.getElementById('mdp-checkout-root');if(root)display(root);}
  window.MDPCheckout={version:'1.0.1',validSnapshot,payload,syncNativeFields,lengthOfForm,validateContact,init};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
