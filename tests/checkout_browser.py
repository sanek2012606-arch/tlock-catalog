"""Offline BF204N DOM contract, no real leads. See store-kit/checkout-README.md."""
import argparse
import os
import re
import shutil
import subprocess
from pathlib import Path
from playwright.sync_api import sync_playwright

KIT = Path(__file__).resolve().parents[1] / 'store-kit'
ORIGIN = 'https://mdp.invalid/'
ROWS = [
    dict(id='sample-a',title='Межкомнатная дверь · образец',price=1200.45,quantity=3,
         size='800 × 2000 мм', options={'Отделка':'Белая', 'Полотно':'Глухое'}),
    dict(id='sample-b',title='Линолеум · образец',price=350.55,quantity=3.75,unit='м²'),
    dict(id='sample-c',title='Ручка · образец',pricePending=True,quantity=1)
]
PAGE = """<!doctype html><html lang="ru"><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>body{margin:0;font:16px/1.5 Arial,sans-serif}
#rec7277798101{max-width:910px;margin:auto}.t-input-group{margin:16px 0}
.t-input,.t-select,.t-submit{padding:10px;width:100%;box-sizing:border-box}
.t-input-phonemask__wrap{display:flex;align-items:center;gap:8px}
#rec7277798101:not([data-mdp-quote-visible]){display:none!important}</style>
<script>window.MDPCheckoutConfig={path:'/checkout',enableCartLink:true,enableNativeQuote:true,formSelector:'#rec7277798101'}</script>
<script defer src="/header.js"></script><script defer src="/cart.js"></script><script defer src="/cart.js"></script>
<script defer src="/checkout.js"></script><script defer src="/checkout.js"></script>
<main id="mdp-checkout-root"></main>
<section id="rec7277798101"><form class="js-form-proccess" method="post">
<div class="t-form__successbox js-successbox" style="display:none">Тестовый ответ формы</div>
<div class="t-form__inputsbox">
<input type="hidden" name="formservices[]" value="test-only">
<input type="hidden" name="mdp_kind" value="quote">
<input type="hidden" name="mdp_ref">
<div class="t-input-group"><textarea name="mdp_calc"></textarea></div>
<div class="t-input-group"><label class="t-input-title" for="who">Имя</label><input id="who" class="t-input" name="mdp_name"></div>
<div class="t-input-group"><label class="t-input-title" for="phone">Телефон</label>
<div class="t-input-phonemask__wrap"><span class="t-input-phonemask__select">+7</span>
<input id="phone" class="t-input" type="tel"><input name="mdp_phone" type="hidden"></div></div>
<div class="t-input-group"><label class="t-input-title" for="city">Город или населённый пункт</label><input id="city" class="t-input" name="mdp_city"></div>
<div class="t-input-group"><label class="t-input-title" for="how">Получение</label>
<select id="how" class="t-select" name="mdp_delivery"><option value="">Выберите вариант</option><option>Доставка</option><option>По согласованию</option></select></div>
<div class="t-input-group"><label class="t-input-title" for="where">Район или улица, по желанию</label><input id="where" class="t-input" name="mdp_address"></div>
<div class="t-input-group"><div class="t-input-title">Услуги</div>
<input type="hidden" name="mdp_services">
<label><input type="checkbox" value="Занос">Занос</label>
<label><input type="checkbox" value="Замер">Замер</label>
<label><input type="checkbox" value="Монтаж">Монтаж</label></div>
<div class="t-input-group"><label class="t-input-title" for="floor">Этаж</label><input class="t-input" id="floor" name="mdp_floor"></div>
<div class="t-input-group"><label class="t-input-title" for="lift">Лифт</label>
<select class="t-select" id="lift" name="mdp_elevator"><option value="">Выберите вариант</option><option>Есть</option><option>Нет</option></select></div>
<div class="t-input-group"><label><input type="checkbox" name="mdp_consent" value="yes">
Даю согласие на обработку данных для расчёта</label></div>
<div class="t-form__submit"><button type="submit" class="t-submit">Отправить расчёт на уточнение</button></div>
<div role="status" id="mock"></div>
</div>
</form></section>
<script>
window.received=[];window.updates=0;
document.addEventListener('mdp:cart:updated',()=>window.updates++);
document.forms[0].addEventListener('submit',ev=>{
  ev.preventDefault();received.push(Object.fromEntries(new FormData(ev.target)));
  document.querySelector('#mock').textContent='Локальный тест ошибки приёмника';
});</script></html>"""


def open_page(browser,width,source=KIT,old=False,markup=PAGE):
    ctx=browser.new_context(viewport={'width':width,'height':852},locale='ru-RU',
                            is_mobile=width<768,has_touch=width<768,service_workers='block')
    if old:
        markup=markup.replace('#rec7277798101:not([data-mdp-quote-visible]){display:none!important}','')
    issues=[]
    def route(r):
        url=r.request.url
        if r.request.method!='GET':
            issues.append('unexpected request');return r.abort()
        if url==ORIGIN+'checkout':return r.fulfill(body=markup,content_type='text/html')
        for script in ('cart.js','checkout.js','header.js'):
            path=source/script
            if script=="header.js" and not path.exists():path=KIT.parents[1]/"src"/"store-kit"/script
            if url==ORIGIN+script:
                if not path.exists():return r.fulfill(body='',content_type='application/javascript')
                return r.fulfill(path=path,content_type='application/javascript')
        if r.request.resource_type in ('xhr','fetch','ping'):issues.append('unexpected network')
        return r.abort()
    ctx.route('**/*',route)
    p=ctx.new_page()
    p.set_default_timeout(4000)
    p.on('pageerror',lambda e:issues.append(str(e)))
    p.goto(ORIGIN+'checkout')
    return p,issues


def narrow(p):
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')


def exercise(browser,width,out):
    p,errors=open_page(browser,width)
    ev=p.evaluate
    q=p.locator
    submit=q('.t-submit')
    consent=q('[name=mdp_consent]')
    carry=q('[type=checkbox][value=Занос]')
    assert submit.is_disabled() and not consent.is_checked()
    assert ev('MDPCart.previewMany([{id:"test",title:"test",price:0.1,quantity:3}]).knownCents')==30
    assert ev('localStorage.getItem("mdp_cart_v1")') is None
    ev('a=>MDPCart.addMany(a)',ROWS)
    assert ev('updates')==1
    assert q('#mdp-floating-cart-root').count()==q('h1').count()==q('[data-mdp-cart-open]').count()==1
    if q('#mdp-global-header-root').count():
        assert q('#mdp-global-header-root').count()==1 and q('[data-mdp-cart-slot] [data-mdp-cart-open]').count()==1
    assert q('[data-mdp-checkout-open]').count()==0
    assert ev('MDPCart.getQuoteSnapshot().knownCents')==491591 and ev('MDPCart.getPendingCount()')==1
    assert q('.mcx-row').count()==3 and 'По запросу' in q('.mcx-list').inner_text()
    assert not carry.is_visible() and q('#where').is_disabled() and q('#lift').is_disabled()
    ref=q('[name=mdp_ref]').input_value()
    assert re.fullmatch('MDP-[0-9A-F]{16}',ref)
    p.reload()
    assert q('[name=mdp_ref]').input_value()==ref
    narrow(p)
    p.screenshot(path=out/f'after-{width}.png',full_page=True)
    assert q('.mcx-flow [aria-current=step] strong').all_text_contents()==['Предварительный расчёт']
    assert q('.mcx-flow strong').all_text_contents()==['Предварительный расчёт','Подтверждённый заказ','Ожидание оплаты','Оплата подтверждена','Выполнен']
    q('.mcx-flow summary').focus()
    p.keyboard.press('Enter')
    assert q('.mcx-flow ol').is_visible()
    narrow(p)
    q('.mcx-flow summary').blur()
    p.screenshot(path=out/f'stages-{width}.png',full_page=True)
    q('.mcx-flow summary').focus()
    p.keyboard.press('Enter')
    if width in (390,1366):
        q('#how').select_option('Доставка')
        carry.check()
        q('#lift').select_option('Грузовой')
        q('#lift').blur()
        p.evaluate('scrollTo(0,0)')
        p.wait_for_timeout(350)
        p.screenshot(path=out/f'delivery-{width}.png',full_page=True)
        q('#how').select_option('По согласованию')
    q('[data-mcx=cart]').click()
    assert q('.mdp-cart-modal.open').count()==1
    p.keyboard.press('Escape')
    assert not q('.mdp-cart-modal.open').count()
    submit.click()
    assert ev('document.activeElement.id')=='who'
    assert q('form.ym-disable-keys.ym-hide-content').count()==1
    assert q('form :is(input,textarea,select):not(.ym-disable-keys)').count()==0
    q('#who').fill('SampleOnly')
    q('#phone').fill('0')
    submit.click()
    assert ev('document.activeElement.id')=='phone'
    q('#phone').fill('000 000-00-00')
    q('#city').fill('Коломна')
    q('#how').select_option('Доставка')
    assert carry.is_visible() and q('#where').is_visible() and not q('#floor').is_visible()
    carry.check()
    q('[type=checkbox][value=Замер]').check()
    q('[type=checkbox][value=Монтаж]').check()
    submit.click()
    assert ev('document.activeElement.id')=='floor'
    q('#where').fill('Район 1')
    q('#floor').fill('8')
    q('#lift').select_option('Есть')
    q('#lift').select_option('Грузовой')
    assert ev('new FormData(document.forms[0]).get("mdp_elevator")')=='Грузовой'
    q('#lift').select_option('Пассажирский')
    assert ev('new FormData(document.forms[0]).get("mdp_elevator")')=='Пассажирский'
    q('#city').fill('Москва')
    assert all(not q('#'+x).input_value() for x in ('floor','lift','where'))
    q('#floor').fill('3')
    q('#lift').select_option('Нет')
    q('#where').fill('Район 2')
    submit.click()
    assert ev('received.length')==0 and ev('document.activeElement.name')=='mdp_consent'
    consent.check()
    narrow(p)
    before=ev('localStorage.mdp_cart_v1')
    submit.focus()
    p.keyboard.press('Enter')
    ev('document.querySelector(".t-submit").click()')
    sent=ev('received')
    assert len(sent)==1 and sent[0]['mdp_ref']==ref and sent[0]['mdp_phone']=='+70000000000'
    assert sent[0]['mdp_services']=='Занос, Замер, Монтаж' and sent[0]['mdp_kind']=='quote'
    assert sent[0]['mdp_floor']=='3' and sent[0]['mdp_elevator']=='Нет' and '4915,91' in re.sub(r'\s','',sent[0]['mdp_calc'])
    assert 'ошибки' in q('#mock').inner_text() and ev('localStorage.mdp_cart_v1')==before
    assert not re.search('отправлен|успешн',q('form .mcx-status').inner_text())
    assert ev('![JSON.stringify(localStorage),JSON.stringify(sessionStorage)].some(x=>x.includes("SampleOnly"))')
    q('#how').select_option('По согласованию')
    data=ev('Object.fromEntries(new FormData(document.forms[0]))')
    assert data['mdp_services']=='Замер, Монтаж' and not carry.is_checked()
    assert all('mdp_'+n not in data for n in ('floor','elevator','address'))
    q('#how').select_option('Доставка')
    carry.check()
    assert not q('#floor').input_value() and not q('#lift').input_value()
    ev('MDPCart.updateQuantity("sample-a",4)')
    assert not consent.is_checked() and q('[name=mdp_ref]').input_value()!=ref
    assert ev('MDPCart.getQuoteSnapshot().knownCents')==611636
    ev('localStorage.setItem("mdp_cart_v1","bad")')
    ev("document.forms[0].dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}))")
    assert ev('received.length')==1 and submit.is_disabled() and not q('[name=mdp_calc]').input_value()
    assert ev('localStorage.mdp_cart_v1')=='bad'
    assert not errors,errors
    p.context.close()
    print('PASS',width,'layout, cents, pending, cart, ref, validation, conditional fields, consent, keyboard, error, freshness',flush=True)



def batch(browser):
    p,errors=open_page(browser,390)
    case=p.evaluate("""()=>{
      const a=MDPCart;
      const item={id:'pk',title:'Ламинат',unit:'уп.',price:1300.09,quantity:2,packArea:1.824};
      a.add(item);
      const old=localStorage.mdp_cart_v1;
      const reject=next=>{
        let bad=false;try{a.addMany(next)}catch{bad=true}
        return bad&&localStorage.mdp_cart_v1===old&&a.getCount()===1&&updates===1;
      };
      const cases=[[],[item,{}],[item,{...item,quantity:0.5}],[item,{...item,price:NaN}],
        [item,{...item,quantity:0}],[item,{...item,price:-2}]].map(reject);
      const set=Storage.prototype.setItem;
      Storage.prototype.setItem=()=>{throw new DOMException('Full','QuotaExceededError')};
      try{cases.push(reject([item,item]))}finally{Storage.prototype.setItem=set}
      const v=a.previewMany([item,item,{id:'s',title:'Услуга',pricePending:true}]);
      cases.push(v.knownCents===520036&&v.pendingCount===1&&localStorage.mdp_cart_v1===old);
      let writes=0;
      Storage.prototype.setItem=function(k,w){if(k==='mdp_cart_v1')writes++;return set.call(this,k,w)};
      try{a.addMany([item,item,{id:'s',title:'Услуга',pricePending:true}])}
      finally{Storage.prototype.setItem=set}
      cases.push(writes===1&&updates===2&&a.getCount()===4&&a.getQuoteSnapshot().knownCents===780054);
      const rows=a.getItems();
      cases.push(new Set(rows.map(x=>x.id)).size===4&&rows[1].sku==='pk');
      a.updateQuantity(rows[1].id,3);
      cases.push(a.getItems().map(x=>x.quantity).join(',')==='2,3,2,1');
      return cases;
    }""")
    assert all(case) and not errors,(case,errors)
    p.context.close()
    print('PASS batch',len(case),'checks including quota, cent totals, IDs and one storage write')


def large(browser,out):
    p,errors=open_page(browser,390)
    rows=[dict(id=f'R{i:03}',title=f'ROW{i:03} · Позиция',price=100.07,quantity=3,
               options={'Детали':('материал и отделка, '*12)+f' END{i:03}'}) for i in range(48)]
    p.evaluate('items=>MDPCart.addMany(items)',rows)
    q=p.locator
    ref=q('[name=mdp_ref]').input_value()
    stored=p.evaluate('localStorage.mdp_cart_v1')
    text=q('[name=mdp_calc]').input_value()
    assert len(text)>12000 and q('.t-submit').is_disabled()
    assert 'не помещается' in q('form .mcx-status').inner_text()
    p.evaluate("document.forms[0].dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}))")
    assert not p.evaluate('received.length')
    q('#city').fill('Москва')
    q('#how').select_option('Доставка')
    q('[type=checkbox][value=Монтаж]').check()
    with p.expect_download() as down:q('[data-mcx=txt]').click()
    dest=out/'large.txt'
    down.value.save_as(dest)
    txt=dest.read_text()
    assert txt==text+'\nМосква · Доставка · Монтаж'
    with p.expect_popup() as pop:q('[data-mcx=pdf]').click()
    tab=pop.value
    tab.locator('#pdf').wait_for()
    narrow(tab)
    pdf=tab.pdf(format='A4',prefer_css_page_size=True)
    (out/'large.pdf').write_bytes(pdf)
    raw=subprocess.check_output(['pdftotext','-layout','-','-'],input=pdf).decode()
    for doc in (txt,raw):
        flat=re.sub(r'\s','',doc)
        assert ref in flat and '14410,08' in flat and 'Москва·Доставка·Монтаж' in flat
        for i in range(len(rows)):
            for marker in ('ROW','END'):
                assert flat.count(f'{marker}{i:03}')==1,(marker,i)
    assert p.evaluate('localStorage.mdp_cart_v1')==stored
    tab.close()
    p.evaluate('window.open=()=>null')
    q('[data-mcx=pdf]').click()
    assert 'Разрешите' in q('form .mcx-status').inner_text()
    p.evaluate('MDPCart.clear()')
    assert q('.t-submit').is_disabled() and q('[data-mcx=txt]').is_disabled()
    p.evaluate('x=>MDPCart.add(x)',ROWS[-1])
    assert 'уточнит' in q('.mcx-sum').inner_text() and q('.t-submit').is_enabled()
    assert not errors,errors
    p.context.close()
    print('PASS large',len(rows),'items, TXT',len(txt),'characters, PDF',raw.count('\f'),'pages, 14410.08 RUB, blocked popup')


def locked(browser):
    for markup in (PAGE.replace('enableNativeQuote:true','enableNativeQuote:false'),
                   PAGE.replace('name="mdp_calc"','name="other"'),
                   PAGE.replace('formservices[]','other'),
                   PAGE.replace('src="/cart.js"','src="/no.js"')):
        p,errors=open_page(browser,390,markup=markup)
        if p.evaluate('!!window.MDPCart'):p.evaluate('x=>MDPCart.add(x)',ROWS[0])
        b=p.locator('.t-submit')
        assert b.is_disabled() or not b.is_visible()
        assert not errors,errors
        p.context.close()
    print('PASS disabled intake, incomplete form, missing receiver, missing cart')



def delayed(browser,out):
    disabled=PAGE.replace('<script defer src="/cart.js"></script>','')
    p,errors=open_page(browser,390,markup=disabled)
    assert p.evaluate('document.readyState')=='complete'
    assert 'Загружаем' in p.locator('#mdp-checkout-root .mcx-status').inner_text()
    q=p.locator
    assert q('.t-submit').is_disabled() and not q('form').is_visible()
    p.evaluate("document.forms[0].dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}))")
    assert not p.evaluate('received.length')
    p.screenshot(path=out/'waiting-390.png',full_page=True)
    p.evaluate('items=>localStorage.mdp_cart_v1=JSON.stringify({version:1,items})',ROWS)
    saved=p.evaluate('localStorage.mdp_cart_v1')
    p.add_script_tag(url='/cart.js')
    assert q('form').is_visible() and q('.t-submit').is_enabled()
    assert p.evaluate('localStorage.mdp_cart_v1')==saved
    assert q('.mcx-row').count()==3 and q('[name=mdp_calc]').input_value()
    p.screenshot(path=out/'ready-390.png',full_page=True)
    p.evaluate('MDPCart.clear()')
    p.evaluate("document.forms[0].dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}))")
    assert q('.t-submit').is_disabled() and not q('form').is_visible()
    assert not p.evaluate('received.length')
    assert not errors,errors
    p.context.close()
    # Insert the native record in stages after the page and cart have loaded.
    first,rest=PAGE.split('<section id="rec7277798101">')
    body=rest.split('</section>')[0]
    p,errors=open_page(browser,768,markup=first+'<section id="rec7277798101"></section></html>')
    p.evaluate('a=>MDPCart.addMany(a)',ROWS)
    p.evaluate('document.querySelector("#rec7277798101").innerHTML="<form method=post></form>"')
    p.evaluate('html=>document.querySelector("#rec7277798101").innerHTML=html',body)
    p.locator('form[data-mdp-quote-bound]').wait_for()
    assert p.locator('.t-submit').is_enabled()
    assert not errors,errors
    p.context.close()
    markup=PAGE.replace('value="test-only"','value=""')
    p,errors=open_page(browser,390,markup=markup)
    p.evaluate('a=>MDPCart.addMany(a)',ROWS)
    p.evaluate('document.forms[0].requestSubmit()')
    assert not p.evaluate('received.length') and not p.locator('form').is_visible()
    p.evaluate('document.forms[0].elements["formservices[]"].value="test-only"')
    p.locator('form[data-mdp-quote-bound]').wait_for()
    assert p.locator('.t-submit').is_enabled()
    assert not errors,errors
    p.context.close()
    print('PASS delayed cart with saved basket, blocked empty submission, later native form and receiver')



def receipt(browser):
    p,errors=open_page(browser,390)
    p.clock.install()
    p.clock.pause_at(p.evaluate("new Date(Date.now()+1000).toISOString()"))
    ev=p.evaluate
    q=p.locator
    ev('a=>MDPCart.addMany(a)',ROWS)
    data=ev('localStorage.mdp_cart_v1')
    ref=q('[name=mdp_ref]').input_value()
    send=q('.t-submit')
    status=q('form .mcx-status')
    retry=q('[data-mcx=retry]')
    def signal(state):
        ev("name=>document.forms[0].dispatchEvent(new CustomEvent('tildaform:after'+name,{bubbles:true}))",state)
    def fill():
        q('#who').fill('SampleOnly')
        q('#phone').fill('000 000-00-00')
        q('#city').fill('Коломна')
        q('#how').select_option('Доставка')
        q('[type=checkbox][value=Занос]').check()
        q('#floor').fill('5')
        q('#lift').select_option('Пассажирский')
        q('[name=mdp_consent]').check()
    signal('success')
    assert send.is_enabled() and not retry.is_visible()
    fill()
    send.click()
    ev('document.forms[0].requestSubmit()')
    assert ev('received.length')==1
    assert ev('received[0].mdp_elevator')=='Пассажирский' and q('form[aria-busy="true"]').count()==1
    p.clock.fast_forward(4000)
    assert send.is_disabled()
    ev("document.forms[0].requestSubmit()")
    assert ev('received.length')==1 and not retry.is_visible()
    signal('error')
    assert retry.is_visible() and 'Нет подтверждения' in status.inner_text()
    assert ev('localStorage.mdp_cart_v1')==data and q('#who').input_value()=='SampleOnly'
    retry.click()
    assert send.is_enabled() and ev('received.length')==1
    send.click()
    assert ev('received.length')==2 and ev('JSON.stringify(received[0])===JSON.stringify(received[1])')
    p.clock.fast_forward(46000)
    assert retry.is_visible() and send.is_disabled() and ev('received.length')==2
    p.reload()
    assert retry.is_visible() and send.is_disabled() and q('[name=mdp_ref]').input_value()==ref
    signal('success')
    assert retry.is_visible() and 'Нет подтверждения' in status.inner_text()
    retry.click()
    fill()
    send.click()
    signal('success')
    assert send.is_disabled() and not retry.is_visible()
    assert 'Форма подтвердила приём' in status.inner_text() and ref in status.inner_text()
    assert q('[aria-current=step] strong').all_text_contents()==['Предварительный расчёт']
    assert ev('localStorage.mdp_cart_v1')==data
    p.reload()
    assert send.is_disabled() and ref in status.inner_text()
    ev('document.forms[0].requestSubmit()')
    assert ev('received.length')==0
    ev('MDPCart.updateQuantity("sample-a",4)')
    assert send.is_enabled() and q('[name=mdp_ref]').input_value()!=ref and not q('[name=mdp_consent]').is_checked()
    assert not errors,errors
    p.context.close()
    # A missing submit runtime must not fall through to a raw browser POST.
    p,errors=open_page(browser,390,markup=PAGE.replace("ev.preventDefault();received.push","return;received.push"))
    q=p.locator
    ev=p.evaluate
    ev('a=>MDPCart.addMany(a)',ROWS)
    fill()
    q('.t-submit').click()
    assert q('[data-mcx=retry]').is_visible() and ev('received.length')==0
    assert ev('MDPCart.getQuoteSnapshot().knownCents')==491591 and not errors,errors
    p.context.close()
    # Changing cart during a slow request must not confirm the new composition.
    p,errors=open_page(browser,390)
    q=p.locator
    ev=p.evaluate
    ev('a=>MDPCart.addMany(a)',ROWS)
    fill()
    q('.t-submit').click()
    ev('MDPCart.updateQuantity("sample-a",4)')
    signal('success')
    assert ev('received.length')==1 and ev('MDPCart.getQuoteSnapshot().knownCents')==611636
    assert q('.t-submit').is_enabled() and not q('[name=mdp_consent]').is_checked()
    assert 'Форма подтвердила' not in q('form .mcx-status').inner_text() and not errors,errors
    p.context.close()
    print('PASS missing submit runtime blocks fallback POST, stale response ignored for modified cart')
    print('PASS mock form: duplicate after 4s blocked, error, same payload on explicit retry, timeout 45s, refresh lock, intake signal only, no order')

def new_inquiry(browser,width,out):
    """Same cart, two real user intents. Only the local form fixture receives events."""
    p,errors=open_page(browser,width)
    ev,q=p.evaluate,p.locator
    ev('a=>MDPCart.addMany(a)',ROWS)
    original=ev('localStorage.mdp_cart_v1')
    consent=q('[name=mdp_consent]')
    code=q('[name=mdp_ref]')
    calc=q('[name=mdp_calc]')
    submit=q('.t-submit')
    new=q('[data-mcx=new]')
    retry=q('[data-mcx=retry]')
    first=code.input_value()

    def signal(name):
        ev("name=>document.forms[0].dispatchEvent(new CustomEvent('tildaform:after'+name,{bubbles:true}))",name)

    def basket():
        assert ev('localStorage.mdp_cart_v1')==original
        assert ev('MDPCart.getQuoteSnapshot().knownCents')==491591
        assert ev('MDPCart.getPendingCount()')==1 and q('.mcx-row').count()==3

    def blocked(count):
        ev("document.querySelector('.t-submit').click();document.forms[0].requestSubmit()")
        assert ev('received.length')==count
        basket()

    def details(city,delivery):
        q('#who').fill('SampleOnly')
        q('#phone').fill('000 000-00-00')
        q('#city').fill(city)
        q('#how').select_option(delivery)

    details('Коломна','Доставка')
    q('[type=checkbox][value=Занос]').check()
    q('#where').fill('Район 31')
    q('#floor').fill('5')
    q('#lift').select_option('Грузовой')
    consent.check()
    submit.click()
    assert ev('received.length')==1
    assert new.count()==1 and (new.is_disabled() or not new.is_visible())
    new.evaluate('b=>b.click()')
    assert code.input_value()==first
    blocked(1)
    signal('error')
    retry.click()
    submit.click()
    assert ev('received.length')==2 and ev('received[0]')==ev('received[1]')
    signal('success')
    signal('error')
    assert new.is_visible() and new.is_enabled() and new.inner_text().strip()=='Начать новый расчёт'
    assert submit.is_disabled() and not retry.is_visible()
    blocked(2)
    # An edit or native reset must never unlock an already accepted calculation.
    ev("""()=>{const f=document.forms[0]; f.reset();
       f.elements.mdp_city.value='Москва'; f.elements.mdp_delivery.value='По согласованию';
       f.querySelector('[type=checkbox][value=Монтаж]').checked=true;
       f.dispatchEvent(new Event('change',{bubbles:true}));}""")
    assert code.input_value()==first and submit.is_disabled()
    blocked(2)
    p.reload()
    assert code.input_value()==first and submit.is_disabled() and not retry.is_visible()
    blocked(0)
    assert new.is_visible() and new.is_enabled()
    narrow(p)
    if width in (390,1366):p.screenshot(path=out/f'accepted-{width}.png',full_page=True)
    # Start deliberately, without editing the saved basket or accepting on the customer's behalf.
    new.focus()
    p.keyboard.press('Enter')
    second=code.input_value()
    assert re.fullmatch('MDP-[0-9A-F]{16}',second) and second!=first
    assert second in q('.mcx-ref').inner_text() and second in calc.input_value() and first not in calc.input_value()
    assert not consent.is_checked() and not retry.is_visible()
    assert ev('received.length')==0
    basket()
    signal('success')
    assert code.input_value()==second and submit.is_enabled()
    p.reload()
    assert code.input_value()==second and not consent.is_checked()
    details('Коломна','Доставка')
    q('[type=checkbox][value=Занос]').check()
    q('#where').fill('Район 31')
    q('#floor').fill('5')
    q('#lift').select_option('Грузовой')
    q('#city').fill('Москва')
    assert all(not q('#'+x).input_value() for x in ('floor','lift','where'))
    q('#how').select_option('По согласованию')
    assert not q('[type=checkbox][value=Занос]').is_checked()
    q('[type=checkbox][value=Монтаж]').check()
    assert not consent.is_checked() and code.input_value()==second
    blocked(0)
    consent.check()
    submit.click()
    sent=ev('received')
    assert len(sent)==1 and sent[0]['mdp_ref']==second and second in sent[0]['mdp_calc']
    assert sent[0]['mdp_city']=='Москва' and sent[0]['mdp_delivery']=='По согласованию'
    assert sent[0]['mdp_services']=='Монтаж' and sent[0]['mdp_consent']=='yes'
    assert all(k not in sent[0] for k in ('mdp_address','mdp_floor','mdp_elevator'))
    assert '4915,91' in re.sub(r'\s','',sent[0]['mdp_calc'])
    ev("""()=>{const f=document.forms[0]; f.classList.add('js-send-form-success');
        f.querySelector('.t-form__inputsbox').style.display='none';
        f.querySelector('.t-form__successbox').style.display='block';}""")
    signal('success')
    blocked(1)
    assert not submit.is_visible() and q('.t-form__successbox').is_visible()
    assert new.is_visible() and not retry.is_visible()
    assert ev('![JSON.stringify(localStorage),JSON.stringify(sessionStorage)].some(x=>["SampleOnly","Район 31","Коломна","Москва","+70000000000"].some(v=>x.includes(v)))')
    # A new request after success must reset a currently checked box, even without reload.
    new.click()
    assert code.input_value() not in (first,second) and not consent.is_checked()
    assert submit.is_enabled() and submit.is_visible() and not q('.t-form__successbox').is_visible()
    assert q('#city').is_visible() and ev('document.activeElement.id')=='city'
    assert not q('form.js-send-form-success').count()
    assert ev('received.length')==1
    basket()
    narrow(p)
    assert not errors,errors
    p.context.close()
    print('PASS',width,'new calculation, two cities, independent consent, delivery cleanup, error retry, locked success across reset and reload, cart unchanged',flush=True)


def changed_retry(browser,width):
    p,errors=open_page(browser,width)
    ev,q=p.evaluate,p.locator
    ev('a=>MDPCart.addMany(a)',ROWS)
    before=ev('localStorage.mdp_cart_v1')
    code=q('[name=mdp_ref]')
    first=code.input_value()
    submit=q('.t-submit')
    consent=q('[name=mdp_consent]')
    new=q('[data-mcx=new]')
    q('#who').fill('SampleOnly')
    q('#phone').fill('000 000-00-00')
    q('#city').fill('Коломна')
    q('#how').select_option('По согласованию')
    consent.check()
    submit.click()
    ev("document.forms[0].dispatchEvent(new CustomEvent('tildaform:aftererror',{bubbles:true}))")
    assert new.is_visible() and new.is_enabled()
    q('[data-mcx=retry]').click()
    assert new.is_visible() and submit.is_enabled()
    def reject_modified():
        consent.check()
        ev('document.forms[0].requestSubmit()')
        assert ev('received.length')==1 and code.input_value()==first and new.is_enabled()
    q('#city').fill('Москва')
    reject_modified()
    q('#city').fill('Коломна')
    q('#how').select_option('Доставка')
    reject_modified()
    q('#how').select_option('По согласованию')
    q('[type=checkbox][value=Замер]').check()
    reject_modified()
    q('[type=checkbox][value=Замер]').uncheck()
    consent.check()
    assert submit.is_enabled()
    # A refresh must not make the old code usable for a different delivery.
    p.reload()
    assert code.input_value()==first
    if q('[data-mcx=retry]').is_visible():q('[data-mcx=retry]').click()
    q('#who').fill('SampleOnly')
    q('#phone').fill('000 000-00-00')
    q('#city').fill('Москва')
    q('#how').select_option('Доставка')
    consent.check()
    ev('document.forms[0].requestSubmit()')
    assert ev('received.length')==0 and code.input_value()==first
    new.click()
    assert not consent.is_checked() and code.input_value()!=first
    assert ev('localStorage.mdp_cart_v1')==before and ev('received.length')==0
    assert not errors,errors
    p.context.close()
    print('PASS',width,'retry rejects changed city, delivery or services; refresh retains retry protection',flush=True)


def navigation(browser):
    p,errors=open_page(browser,390,markup=PAGE.replace('src="/cart.js"','src="/no.js"'))
    p.evaluate("history.replaceState(null,'','/catalog')")
    p.add_script_tag(url='/cart.js')
    p.evaluate('x=>{MDPCart.add(x);MDPCart.open()}',ROWS[0])
    q=p.locator('[data-mdp-checkout-open]')
    assert q.count()==1 and q.get_attribute('href')=='/checkout' and 'без оплаты' in q.inner_text()
    narrow(p)
    assert p.locator('[data-review]').count()>=1
    assert p.evaluate("document.querySelector('[data-mdp-cart-print]')!==null")
    assert not errors,errors
    p.context.close()
    print('PASS opt-in checkout link alongside chat and PDF')


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--before',type=Path)
    parser.add_argument('--out',type=Path,default=Path('local/qa'))
    args=parser.parse_args()
    args.out.mkdir(exist_ok=True,parents=True)
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH') or shutil.which('chromium'),
            args=['--disable-background-networking','--host-resolver-rules=MAP * ~NOTFOUND'])
        print('Chromium',browser.version,flush=True)
        batch(browser)
        large(browser,args.out)
        locked(browser)
        delayed(browser,args.out)
        navigation(browser)
        for width in (360,390,768,1366):
            if args.before:
                p,errors=open_page(browser,width,args.before,old=True)
                p.evaluate('rows=>rows.forEach(x=>MDPCart.add(x))',ROWS)
                p.screenshot(path=args.out/f'before-{width}.png',full_page=True)
                p.context.close()
            exercise(browser,width,args.out)
            new_inquiry(browser,width,args.out)
            if width in (390,1366):changed_retry(browser,width)
        receipt(browser)
        browser.close()
