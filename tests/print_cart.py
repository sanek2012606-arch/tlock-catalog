"""Run python tests/print_cart.py with Playwright Chromium and pdftotext.
Only the repository cart module is loaded. All URLs are intercepted.
"""
import os
import re
import subprocess
from pathlib import Path
from playwright.sync_api import sync_playwright

ORIGIN = 'https://mdp.invalid/'
MODULE = Path(__file__).resolve().parents[1] / 'store-kit/cart.js'
SELLER = ['ИП Шалимов Александр Алексеевич', 'ИНН 503406879600',
          'ОГРНИП 326508100218236', 'VanAleksandrr@yandex.ru']
# Fixtures only. No contacts or products from saved customer carts.
KNOWN = {'id':'qa-one','title':'Цена согласована','price':1200.45,'quantity':3}
PENDING = {'id':'qa-two','title':'Проверить стоимость','category':'Фурнитура','price':912345,'pricePending':True,'quantity':4}
ESTIMATE = {'id':'qa-three','title':'ВФД · предварительно','price':10200,'pricePending':True,
            'options':{'Предварительный расчёт':'10 200 ₽ · уточнить у менеджера'}}
FLOOR = {'id':'qa-four','title':'Отрез','unit':'м²','quantity':3.75,'price':350.55}


def verify_doc(t, width, items=None, expected_total=4915.91, pending=2, save_as=None):
    if items is not None:
        t.evaluate('items=>{MDPCart.clear();for(const item of items)MDPCart.add(item)}', items)
    before=t.evaluate('JSON.stringify(MDPCart.getItems())')
    assert t.evaluate('MDPCart.getTotal()')==expected_total
    assert t.evaluate('MDPCart.getPendingCount()')==pending
    t.evaluate('MDPCart.open()')
    trigger=t.locator('[data-mdp-cart-print]')
    with t.expect_popup() as popup:
        trigger.click()
    q=popup.value
    q.set_viewport_size({'width':width, 'height':800})
    q.locator('#pdf').wait_for()
    assert q.locator('header').count()==1 and q.locator('footer').count()==1
    assert q.evaluate('document.documentElement.scrollWidth<=innerWidth')
    assert q.evaluate('typeof document.querySelector("#pdf").onclick==="function"')
    pdf=q.pdf(format='A4', prefer_css_page_size=True)
    if save_as: Path(save_as).write_bytes(pdf)
    raw=subprocess.check_output(['pdftotext','-','-'],input=pdf).decode()
    compact=re.sub(r'\s+', '', raw)
    for key in SELLER:
        assert compact.count(key.replace(' ',''))==1, (width,key,compact[-340:])
    assert 'Печать/сохранитьPDF' not in compact and '912345' not in compact
    assert 'БИК' not in raw and 'р/с' not in raw and 'к/с' not in raw
    if expected_total:
        total=f'{expected_total:.2f}'.replace('.',',').removesuffix(',00')
        assert total in compact and total in re.sub(r'\s+', '',q.locator('footer strong').inner_text())
    else:
        assert 'Стоимостьпозапросу' in compact
    assert q.locator('td[colspan="2"]').count()==pending
    if items and ESTIMATE in items: assert '10200' in compact
    with q.expect_event('close'):
        q.evaluate("()=>{setTimeout(()=>document.getElementById('close').click(),25)}")
    assert q.is_closed()
    t.evaluate('MDPCart.close()')
    assert t.evaluate('JSON.stringify(MDPCart.getItems())')==before
    print('PASS PDF',width,expected_total,pending,len(pdf),flush=True)


def test_module(browser, width):
    t=browser.new_page(viewport={'width':width,'height':800},is_mobile=width<800,has_touch=width<800)
    parts='<div id="mdp-global-header-root"><div data-mdp-cart-slot></div></div>'
    parts+='<script defer src="/cart.js"></script>'*2
    def route(r):
        if r.request.url==ORIGIN:
            return r.fulfill(body='<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+parts,content_type='text/html')
        if r.request.url==ORIGIN+'cart.js':
            return r.fulfill(path=MODULE,content_type='application/javascript')
        return r.abort()
    errors=[]
    t.on('pageerror',lambda error:errors.append(str(error)))
    t.context.route('**/*',route)
    t.goto(ORIGIN)
    assert t.locator('#mdp-floating-cart-root').count()==1
    assert t.locator('[data-mdp-cart-slot] [data-mdp-cart-open]').count()==1
    verify_doc(t,width,[KNOWN,PENDING,ESTIMATE,FLOOR])
    verify_doc(t,width,[PENDING],0,1)
    verify_doc(t,width,[KNOWN],3601.35,0)
    assert not errors,errors
    t.context.close()


if __name__=='__main__':
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH') or None)
        for w in [360,390,768,1366]:
            test_module(b,w)
        b.close()
