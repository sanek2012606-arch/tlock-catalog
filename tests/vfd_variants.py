"""Switch real VFD catalog rows, then test the store's actual cart without placing an order."""
from pathlib import Path
from urllib.parse import parse_qs, urlparse
import json
import re


def run_variants(page, width):
    root = 'https://magazin-dveri-i-pola.ru/vfd'
    page.goto(root,wait_until='domcontentloaded')
    loc=page.locator
    loc('.vf6-tile').first.wait_for()
    check = Path(__file__).with_name('vfd-variants.js').read_text(encoding='utf-8')
    data = Path(__file__).resolve().parents[1] / 'catalogs' / 'vfd' / 'products.json'
    expected = json.loads(data.read_text(encoding='utf-8'))['id'][0]
    coverage = page.evaluate(check)
    assert expected and len(set(expected)) == len(expected)
    assert sorted(coverage['ids']) == sorted(expected)

    def tap(selector):
        item=loc(selector).first
        item.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        item.tap() if width<800 else item.click()

    def select(slug):
        tap('[data-variant="'+slug+'"]')
        assert loc('#vf-like').get_attribute('data-id')==slug

    def product(slug):
        return page.evaluate("id=>INTERIOR_DOORS_PRODUCTS.find(p=>p.id===id)",slug)

    def visit(slug):
        p=product(slug)
        loc('#vf-search').fill(p['priceBySize'][0].get('code') or p['modelCode'])
        tap('.vf6-tile')
        loc('#vf-modal').wait_for()
        assert loc('#vf-like').get_attribute('data-id')==slug

    def items():
        return page.evaluate("MDPCart.getItems()")

    def total():
        return int(re.sub(r'\D','',loc('.vf6-buy strong').inner_text()) or 0)

    def chat(slug,code):
        tap('#vf-modal [data-talk]')
        href=loc('#vf6-tg').get_attribute('href')
        draft=parse_qs(urlparse(href).query)['text'][0]
        assert href.startswith('https://t.me/Van_Aleksandr_Z?') and code in draft
        assert code in loc('#vf6-contact textarea').input_value()
        assert product(slug)['fullName'] in loc('#vf6-contact textarea').input_value()
        tap('#vf6-contact [data-exit]')
        assert loc('#vf-modal').is_visible()

    grey='Emalex 32_Steel'
    mirror='emalex-32-emalex-steel-reflex'
    visit('emalex-32-emalex-ice')
    loc('[data-field=sizeIndex]').select_option('1')
    loc('[data-field=wall]').fill('151')
    tap('[data-field=noDobor]')
    tap('[data-add]')
    loc('[data-field=sizeIndex]').last.select_option('3')
    select(grey)
    assert loc('[data-field=sizeIndex]').evaluate_all('els=>els.map(e=>e.value)')==['1','3']
    assert loc('[data-field=wall]').first.input_value()=='151'
    assert loc('[data-field=noDobor]').first.is_checked()
    tap('fieldset:last-child [data-delete]')
    assert total()==12420
    select(mirror)
    assert total()==15690 and loc('#vf-mode').input_value()=='kit'
    select(grey)
    assert total()==12420 and loc('#vf-mode').input_value()=='leaf'
    code=product(grey)['priceBySize'][1]['code']
    tap('#vf-like')
    assert json.loads(page.evaluate('localStorage.mdpInteriorDoorsFavorites_v1'))==[grey]
    select(mirror)
    assert loc('#vf-like').get_attribute('aria-pressed')=='false'
    select(grey)
    assert loc('#vf-like').get_attribute('aria-pressed')=='true'
    chat(grey,code)
    tap('#vf-modal [data-buy]')
    loc('#mdp-cart-dialog').wait_for()
    saved=items()[0]
    assert saved['price']==12420 and saved['options']['Артикул полотна']==code
    assert saved['image']==product(grey)['image'] and product(grey)['fullName'] in saved['title']
    page.keyboard.press('Escape')
    loc('#mdp-cart-dialog').wait_for(state='hidden')
    tap('.vf6-reset')
    tap('.vf6-saved')
    assert loc('.vf6-tile').count()==1 and loc('.vf6-tile').get_attribute('data-id')==grey
    tap('.vf6-fav')
    assert loc('.vf6-tile').count()==0
    tap('.vf6-reset')
    visit('niuta-polar-white-gloss')
    loc('[data-field=sizeIndex]').select_option('3')
    select('niuta-silver')
    assert loc('[data-field=sizeIndex] option').count()==3
    assert loc('[data-pick=design]').count()==1 and total()==0
    tap('#vf-modal [data-exit]')
    slug='vesta-polar-pg'
    visit(slug)
    loc('[data-field=sizeIndex]').select_option('0')
    approx=total()
    assert approx==16440+1075*3+75*5+985*3
    assert 'Предварительно' in loc('.vf6-buy').inner_text()
    unknown=slug+'-art-cloud'
    select(unknown)
    assert total()==0 and 'по запросу' in loc('.vf6-buy').inner_text().lower()
    tap('#vf-modal [data-buy]')
    assert loc('#vf6-contact').is_visible() and len(items())==1
    assert product(unknown)['priceBySize'][0]['code'] in loc('#vf6-contact textarea').input_value()
    tap('#vf6-contact [data-exit]')
    select(slug)
    assert total()==approx
    chat(slug,product(slug)['priceBySize'][0]['code'])
    tap('#vf-modal [data-buy]')
    loc('#mdp-cart-dialog').wait_for()
    pending=[x for x in items() if x['pricePending']]
    assert len(pending)==1 and pending[0]['price']==approx
    assert 'Предварительный расчёт' in pending[0]['options']
    assert page.evaluate('MDPCart.getTotal()')==12420
    assert page.evaluate('MDPCart.getPendingCount()')==1
    print('VFD',width,len(coverage['ids']),'variants,',coverage['families'],
          'families, cart and unknown prices OK',flush=True)
