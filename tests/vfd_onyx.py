"""Run in the offline store harness with a fresh Playwright page. No messages are sent."""
import json
import re
from urllib.parse import parse_qs, urlparse


def run_onyx(page, width, check_media=False):
    site = 'https://magazin-dveri-i-pola.ru/vfd'
    loc = page.locator
    page.goto(site, wait_until='domcontentloaded')
    loc('.vf6-tile').first.wait_for()
    er1 = 'emalex-er1-onyx-dark-cloud'
    er2 = 'emalex-er2-onyx'
    fly = 'elegant-1-fly-onyx'
    choices = {er1:14540, er2:14540, fly:20175}
    products = page.evaluate('Object.fromEntries(INTERIOR_DOORS_PRODUCTS.map(p=>[p.id,p]))')
    def tap(selector):
        item=loc(selector).first
        item.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        item.tap() if width<800 else item.click()

    def photo(selector, expected):
        if not check_media:
            return
        img=loc(selector).first
        img.scroll_into_view_if_needed()
        img.evaluate('e=>e.decode()')
        assert img.evaluate('e=>e.naturalWidth>100 && e.naturalHeight>=500')
        assert img.get_attribute('src')==expected

    def total():
        return int(re.sub(r'\D','',loc('.vf6-buy strong').inner_text()) or 0)

    def verify_cart(confirmed, pending):
        assert page.evaluate('MDPCart.getTotal()')==confirmed
        assert page.evaluate('MDPCart.getPendingCount()')==pending
        return page.evaluate('MDPCart.getItems()')

    def contacts(slug, folding=False):
        loc('#vf6-contact').wait_for()
        text=loc('#vf6-contact textarea').input_value()
        href=loc('#vf6-tg').get_attribute('href')
        assert href.startswith('https://t.me/Van_Aleksandr_Z?')
        message=parse_qs(urlparse(href).query)['text'][0]
        for s in (text,message):
            assert 'vfdoor='+slug in s and 'Эмалекс графит' in s
            assert ('vfmode=folding' in s)==folding
            if folding:
                assert 'складная' in s and 'предварительн' in s.lower()
        tap('#vf6-contact [data-exit]')

    def fits():
        assert page.evaluate("""() => [...document.querySelectorAll('html,body,dialog[open],#vf-options,.vf6-sheet,.vf6-fields')]
         .every(x=>!x.clientWidth||x.scrollWidth<=x.clientWidth+1)""")

    color=loc('#vf-color')
    color.select_option('Эмалекс графит')
    assert set(loc('.vf6-tile').evaluate_all('es=>es.map(e=>e.dataset.id)'))>=set(choices)
    loc('#vf-search').fill('ЕР 1 Onyx')
    assert loc('.vf6-tile').count()==1
    loc('#vf-search').fill('складная')
    assert loc('.vf6-tile').count()==1
    loc('#vf-search').fill('Onyx')
    confirmed=0
    for slug, price in choices.items():
        p=products[slug]
        selector='.vf6-tile[data-id="'+slug+'"]'
        photo(selector+' img',p['preview'])
        tap(selector+' ~ .vf-chat')
        assert not loc('#vf-modal').is_visible()
        contacts(slug)
        tap(selector)
        photo('#vf-modal-img',p['image'])
        assert loc('#vf-like').get_attribute('data-id')==slug
        assert total()==price+3*705
        tap('[data-field=noDobor]')
        assert total()==price
        tap('#vf-like')
        assert slug in json.loads(page.evaluate('localStorage.mdpInteriorDoorsFavorites_v1'))
        if slug==er1:
            sizes=loc('[data-field=sizeIndex]')
            def index(size):
                return str(next(i for i,s in enumerate(p['priceBySize']) if s['size']==size))
            sizes.select_option(index('600*2100'))
            assert total()==0
            tap('#vf-modal [data-buy]')
            contacts(slug)
            assert verify_cart(0,0)==[]
            sizes.select_option(index('700*2000'))
            tap('[data-fold]')
            fits()
            assert total()==23230 and sizes.is_disabled()
            assert sizes.input_value()==index('400*2000')
            photo('#vf-modal-img',p['folding']['image'])
            tap('#vf-modal [data-talk]')
            contacts(slug,True)
            loc('#vf-mode').select_option('kit')
            assert sizes.input_value()==index('700*2000') and total()==14540
            tap('[data-variant="emalex-ER1-emalex-Steel"]')
            assert loc('[data-fold]').count()==0
            assert loc('#vf-like').get_attribute('aria-pressed')=='false'
            tap('[data-variant="'+er1+'"]')
            assert loc('#vf-like').get_attribute('aria-pressed')=='true'
            assert total()==14540
        tap('#vf-modal [data-talk]')
        contacts(slug)
        fits()
        tap('#vf-modal [data-buy]')
        loc('#mdp-cart-dialog').wait_for()
        confirmed+=price
        basket=verify_cart(confirmed,0)
        assert any(p['fullName'] in x['title'] and x['image']==p['image'] and x['price']==price for x in basket)
        page.keyboard.press('Escape')
        loc('#mdp-cart-dialog').wait_for(state='hidden')
    page.goto(site+'?vfdoor='+er1+'&vfmode=folding',wait_until='domcontentloaded')
    loc('#vf-modal[open]').wait_for()
    assert loc('#vf-mode').input_value()=='folding' and total()==23230+3*705
    tap('[data-field=noDobor]')
    tap('#vf-modal [data-buy]')
    loc('#mdp-cart-dialog').wait_for()
    basket=verify_cart(confirmed,1)
    pending=[x for x in basket if x['pricePending']]
    assert len(basket)==4 and len(pending)==1 and pending[0]['price']==23230
    assert pending[0]['image']==products[er1]['folding']['image']
    assert 'складная' in pending[0]['title']
    print('Onyx',width,'OK',confirmed,'+ one pending folding configuration',flush=True)



if __name__ == '__main__':
    # Same Tilda shell as test_store.py, separate sessions without third-party calls.
    import os
    from test_store import SITE, shell, route, sync_playwright
    doc = shell('vfd')
    def offline(r):
        if r.request.url.split('?')[0]==SITE+'vfd':
            return r.fulfill(body=doc,content_type='text/html;charset=utf-8')
        return route(r,{})
    with sync_playwright() as pp:
        browser=pp.chromium.launch(executable_path=os.getenv('CHROMIUM') or None)
        for width,height in [(360,800),(390,844),(768,1024),(1366,800)]:
            p=browser.new_page(viewport=dict(width=width,height=height), reduced_motion='reduce',
                               has_touch=width<800,is_mobile=width<800,service_workers='block')
            p.route('**/*',offline)
            p.set_default_timeout(10000)
            run_onyx(p,width)
            p.close()
        browser.close()
