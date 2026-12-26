"""Offline Playwright tests. Every URL is served by an exact local fixture or blocked."""
import subprocess, argparse, json, os, runpy
from pathlib import Path
from playwright.sync_api import sync_playwright

parser=argparse.ArgumentParser()
for key in ('catalogs','before','cart'):
    parser.add_argument('--'+key,type=Path,required=True)
parser.add_argument('--planner',type=Path,default=Path(__file__).resolve().parents[1]/'projects/door-apartment-planner.js')
parser.add_argument('--output',type=Path,default=Path('local'))
parser.add_argument('--media',type=Path)
parser.add_argument('--boot',type=Path)
parser.add_argument('--widths',default='1366,390,360,768')
args=parser.parse_args()
args.output.mkdir(exist_ok=True,parents=True)
base='https://planner.test/'
prefix='https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@18fc1bf93253e81487aff106754ea1615326cf78/catalogs/'
db=args.catalogs
sha='0'*40
planner_url='sanek2012606-arch/tlock-catalog@'+sha+'/projects/door-apartment-planner.js'
snippet=runpy.run_path(str(args.planner.with_name('build-planner.py')))['t123'](sha) if args.boot else ''
media=json.loads(args.media.read_text()) if args.media else {}
def data(key):
    return json.loads((db/key/'products.json').read_text())
specs=json.loads((db/'furnitura'/'specs.json').read_text())
only_set1=sorted(sku for sku,ids in specs['rows'].items() if ['Совместимость','Только SET1'] in [specs['dictionary'][idx] for idx in ids])
assert only_set1==['60997','61001','61005','61009']
def duplicates():
    a={p['key']:p for p in data('albero')}
    u={p['id']:p for p in data('utdoors')}
    for key in ('90635235','f79afd7a','31a5fa6e','eaf527a3'):
        assert a[key]['n']==u[key]['n'] and a[key]['i']==u[key]['i']
        print('ALBERO / UTDOORS',key,a[key]['n'],a[key]['p'],u[key]['p'])

def run(browser,w):
    mobile=w<600
    ctx=browser.new_context(viewport={'width':w,'height':845},is_mobile=mobile,has_touch=mobile,locale='ru-RU',service_workers='block')
    p=ctx.new_page()
    p.set_default_timeout(3900)
    errors=[]
    p.on('pageerror',lambda err:(print(str(err)),errors.append(str(err))))
    fails={}
    counts={}
    def intercept(route):
        url=route.request.url
        if args.boot and (url.endswith(planner_url) or url.endswith(planner_url.replace('@','/'))):
            k='planner';counts[k]=counts.get(k,0)+1
            header={'Access-Control-Allow-Origin':'*'}
            if counts[k]<=3:return route.fulfill(status=503,headers=header,body='')
            return route.fulfill(path=args.planner,headers=header,content_type='application/javascript')
        if url.startswith(base):
            if args.boot and url==base+'resilient':
                return route.fulfill(content_type='text/html',body='<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>body{margin:0}</style><body><script>'+args.boot.read_text()+'</script>'+snippet+'</body>')
            old='before' in url
            if 'planner.js' in url:
                return route.fulfill(path=args.before if old else args.planner,content_type='application/javascript')
            if 'cart.js' in url:
                return route.fulfill(path=args.cart,content_type='application/javascript')
            return route.fulfill(content_type='text/html',body='<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>body{margin:0}</style><body><main id="mdp-project-doors"></main><script src="/cart.js"></script><script src="/'+('before-' if old else '')+'planner.js"></script></body></html>')
        if url.startswith(prefix):
            key=url[len(prefix):];counts[key]=counts.get(key,0)+1
            header={'Access-Control-Allow-Origin':'*'}
            if fails.get(key):
                code=fails[key].pop(0)
                return route.fulfill(status=code,headers=header,body='') if code else route.abort()
            f=db/key
            assert f.is_file() and f.resolve().is_relative_to(db.resolve()),key
            return route.fulfill(path=f,headers=header)
        if url in media:
            f=args.media.parent.parent/media[url][1]
            if f.is_file():return route.fulfill(path=f)
        return route.abort()
    ctx.route('**/*',intercept)
    L=p.locator
    def shot(name,target):
        p.evaluate('s=>document.querySelector(s).scrollIntoView()',target)
        p.wait_for_timeout(120)
        p.screenshot(path=args.output/f'planner-{name}-{w}.png')
    def assert_width():
        assert p.evaluate('document.documentElement.scrollWidth <= innerWidth'),p.evaluate('[innerWidth,document.documentElement.scrollWidth]')
    def ready():
        p.wait_for_function('document.querySelectorAll(".pd-card select:enabled").length===3')
        return L('.pd-card .pd-total').all_text_contents()
    def saved():
        return p.evaluate("JSON.parse(localStorage.getItem('mdp-door-project-v1'))")
    def select(pos,field,val):
        item=pos.locator('[data-field="'+field+'"]')
        item.locator('option[value="'+val+'"]').wait_for(state='attached')
        item.select_option(value=val)
    def fill(pos,field,val):
        pos.locator('[data-field="'+field+'"]').fill(str(val))
    def add(kind):
        L('#pd-tools [data-kind="'+kind+'"]').click()
        return L('.pd-extra[data-kind="'+kind+'"]').last
    def cents(s):
        from decimal import Decimal
        return int(100*Decimal(''.join(i for i in s.replace(',','.') if i.isdigit() or i=='.')))
    def total():
        return cents(L('#pd-amount').inner_text())
    def start():
        p.goto(base+'before')
        orig=ready()
        L('#pd-rows input').first.fill('Спальня')
        before=saved()
        shot('before','#pd-compare')
        assert_width()
        p.goto(base+'after')
        assert orig==ready() and before==saved()
        assert L('h1').count()==1
        shot('comparison','#pd-compare')
        assert p.evaluate('''() => Array.from(document.querySelectorAll(".pd-image img")).every(x=>
          x.height<=x.parentElement.clientHeight && x.width<=x.parentElement.clientWidth &&
          getComputedStyle(x).objectFit==="contain")''')
        if w==1366:
            assert p.evaluate('new Set(Array.from(document.querySelectorAll(".pd-image")).map(x=>x.offsetTop)).size')==1
        assert_width()
        return orig
    if args.boot:
        p.goto(base+'resilient')
        p.wait_for_selector('#pd-load-status button',timeout=6500)
        assert counts['planner']==3
        heroBox=p.evaluate('''() => {window.stableH1=document.querySelector("h1");return document.querySelector(".pd-hero").offsetHeight}''')
        p.locator('#pd-load-status button').click()
        ready()
        assert L('h1').count()==1 and p.evaluate('stableH1===document.querySelector("h1")')
        assert heroBox==p.evaluate('document.querySelector(".pd-hero").offsetHeight')
        L('#pd-include').select_option('albero')
        assert L('#pd-transfer').is_disabled()
        p.add_script_tag(url=base+'cart.js')
        assert L('#pd-transfer').is_enabled()
        assert p.evaluate("document.querySelectorAll('[data-mdp-module=apartment]').length") == 1
        p.evaluate('localStorage.clear()')
        print('T123 PASS', w, heroBox,'px, retry and late cart')
    orig=start()
    print('Width',w,'before / after',orig)
    for i,br in enumerate(['albero','utdoors','vfd']):
        L('#pd-include').select_option(br)
        assert total()==cents(orig[i])
    L('#pd-include').select_option('albero')
    ct=cents(orig[0])
    first=L('#pd-rows input[type=number]').first
    first.fill('2')
    assert L('#pd-transfer').is_disabled()
    first.fill('100')
    assert total()==ct
    for _ in range(9):L('#pd-add').click()
    assert L('#pd-add').is_disabled() and L('#pd-rows .pd-row').count()==12
    t12=total()
    assert t12>ct
    p.reload();ready();assert total()==t12 and L('#pd-rows .pd-row').count()==12
    L('#pd-reset').click()
    assert total()==ct
    # Failed dependency stays local. Automatic retry then manual retry.
    fails['vhodnye-dveri/products.json']=[429,503]
    pos=add('entry')
    select(pos,'source','vhodnye-dveri')
    pos.get_by_text('Повторить загрузку').wait_for()
    assert L('#pd-txt').is_disabled() and L('#pd-pdf').is_disabled()
    assert counts['vhodnye-dveri/products.json']==2 and L('#pd-transfer').is_disabled()
    assert ready()==orig
    pos.get_by_text('Повторить загрузку').click()
    select(pos,'product','home:entrance-door-home-1')
    assert total()==ct+3525000
    select(pos,'source','vh-utdoors')
    select(pos,'product','utdoors:ut-ugnxgfp8')
    assert L('#pd-transfer').is_disabled()
    select(pos,'panel','panel-vgfo3o35')
    assert total()==ct+2655000
    select(pos,'source','cmdoors')
    select(pos,'product','smart:smart-lord')
    assert total()==ct+6000000
    select(pos,'product','smart:thermo-forte-grey')
    assert total()==ct and 'По запросу' in L('#pd-breakdown').inner_text()
    select(pos,'source','vandraft')
    select(pos,'product','apartment:vd-apartment-out-44a70b13c1')
    assert L('#pd-transfer').is_disabled()
    select(pos,'panel','vd-apartment-in-404eecfc93')
    assert total()==ct+5640000
    select(pos,'hardware','handle-5')
    assert total()==ct+5840000
    pos.locator('[data-choice="apartment-extra-1"]').check()
    assert total()==ct+6250000
    other=pos.locator('[data-field=product]').evaluate("""s=>Array.from(s.options).find(o=>o.value.startsWith("apartment:")&&o.value!==s.value).value""")
    select(pos,'product',other)
    assert pos.locator('[data-field=hardware]').input_value()=='handle-5'
    assert pos.locator('[data-field=panel]').input_value()=='vd-apartment-in-404eecfc93'
    select(pos,'product','apartment:vd-apartment-out-44a70b13c1')
    assert total()==ct+6250000
    L('[data-service="entry"]').check()
    assert L('#pd-transfer').is_disabled()
    L('[data-service="entry"]').uncheck()
    assert_width()
    shot('after','#pd-budget')
    extra=add('entry')
    select(extra,'source','cmdoors')
    select(extra,'product','smart:smart-lord')
    assert total()==ct+6250000+6000000
    extra.locator('h3 button').click()
    assert total()==ct+6250000
    assert counts['cmdoors/factory.js']==1 and p.evaluate("!window.MDPEntryFactory")
    fails['laminat/calculator.js']=[0]
    pos=add('laminat')
    select(pos,'product','lam-fa2fa962f4f5')
    fill(pos,'area','20')
    assert counts['laminat/calculator.js']==2
    pos.get_by_text('Показать ещё варианты').click()
    select(pos,'product','lam-7fd85d02229b')
    assert total()==ct+6250000+3076668
    assert 'EPL240F4CL' in pos.inner_text() and 'EPL240F4CR' in pos.inner_text()
    select(pos,'product','lam-fa2fa962f4f5')
    pos.locator('input[placeholder="Например, кухня"]').fill('Спальня')
    assert total()==ct+6250000+2666021
    select(pos,'underlay','solid-green-3')
    assert total()==ct+6250000+2666021+220000
    floor=add('linoleum')
    select(floor,'product','lin-cefdf2bf7398')
    fill(floor,'width','3')
    fill(floor,'length','31');assert L('#pd-transfer').is_disabled()
    fill(floor,'length','4')
    expected=ct+6250000+2666021+220000+1761060
    assert total()==expected
    select(floor,'roll','4')
    assert total()==expected-1761060+2012640
    select(floor,'roll','auto')
    hw=add('furnitura')
    hw.locator('[type="search"]').fill('60713')
    select(hw,'product','60713')
    fill(hw,'qty','1,5')
    assert L('#pd-transfer').is_disabled()
    fill(hw,'qty','3')
    L('[data-service=delivery]').check()
    assert total()==expected and L('#pd-transfer').is_enabled()
    assert_width()
    # TLOCK. Ограничения берём по артикулу, стоимость не входит в итог.
    assert 'От 35 мм' in hw.locator('.pd-details').inner_text()
    hw.locator('[type="search"]').fill('61001')
    select(hw,'product','61001')
    assert 'Только SET1' in hw.locator('.pd-details').inner_text() and total()==expected
    alt=add('furnitura')
    alt.locator('[type="search"]').fill('38989')
    select(alt,'product','38989')
    track=L('.pd-extra[data-kind=furnitura]').first
    for code in only_set1:
        track.locator('[type="search"]').fill(code)
        select(track,'product',code)
        assert f'Направляющая {code} подходит только к SET1. Не объединяйте с 38989' in L('#pd-info').inner_text()
    track.locator('input[placeholder="Например, кухня"]').fill('Зал')
    alt.locator('input[placeholder="Например, кухня"]').fill('Спальня')
    assert 'Не объединяйте' not in L('#pd-info').inner_text()
    track.locator('input[placeholder="Например, кухня"]').fill('')
    assert 'Не объединяйте с 38989' in L('#pd-info').inner_text()
    alt.locator('[type="search"]').fill('38987')
    select(alt,'product','38987')
    assert 'Не объединяйте' not in L('#pd-info').inner_text()
    alt.locator('h3 button').click()
    hw.locator('[type="search"]').fill('60713')
    select(hw,'product','60713')
    assert hw.locator('[data-field=qty]').input_value()=='3'
    # Один и тот же проект у старого и нового JS. Проверяем миграцию в обе стороны.
    p.goto(base+'before')
    ready()
    L('#pd-transfer:enabled').wait_for()
    assert total()==expected
    shot('before-budget','#pd-estimate')
    p.goto(base+'after')
    ready()
    L('#pd-transfer:enabled').wait_for()
    assert total()==expected
    # Панель сметы работает с клавиатуры, в том числе для отдельной подложки.
    assert L('.pd-review').count()==7
    row=L('.pd-review').nth(3)
    row.locator('summary').focus()
    p.keyboard.press('Enter')
    assert row.locator('.pd-spec').is_visible()
    row.locator('button').click()
    assert p.evaluate("document.activeElement.closest('.pd-extra').dataset.kind")=='laminat'
    # Независимая копия, откладывание с восстановлением при обновлении страницы.
    pos=L('.pd-extra[data-kind=laminat]').first
    pos.get_by_text('Копировать',exact=True).click()
    clone=L('.pd-extra[data-kind=laminat]').last
    assert clone.locator('[data-field=area]').input_value()=='20'
    assert clone.locator('[data-field=underlay]').input_value()=='solid-green-3'
    assert total()==expected+2886021
    fill(clone,'area','30')
    assert pos.locator('[data-field=area]').input_value()=='20'
    clone.get_by_text('Отложить',exact=True).click()
    assert total()==expected
    p.reload();ready();L('#pd-transfer:enabled').wait_for()
    assert total()==expected and L('.pd-extra.is-away').count()==1
    assert p.evaluate("JSON.parse(localStorage['mdp-apartment-picks-v1']).parts.length")==4
    clone.get_by_text('Вернуть в смету',exact=True).click()
    assert clone.locator('[data-field=area]').input_value()=='30' and total()>expected
    clone.locator('h3 button').click()
    assert total()==expected
    # Ни один экспорт не модифицирует общую корзину. Читаем фактические файлы.
    assert not p.evaluate('MDPCart.getItems().length')
    p.evaluate('window.realOpen=window.open;window.open=()=>null; void 0')
    L('#pd-pdf').click()
    assert 'всплывающее' in L('#pd-result').inner_text()
    p.evaluate('window.open=window.realOpen; void 0')
    def export(bucket,number):
        textfile=args.output/f'{bucket}-{w}.txt'
        pdffile=args.output/f'{bucket}-{w}.pdf'
        with p.expect_download() as downloaded:L('#pd-txt').click()
        downloaded.value.save_as(textfile)
        txt=textfile.read_text(encoding='utf-8-sig')
        with p.expect_popup() as win:L('#pd-pdf').click()
        preview=win.value
        preview.locator('h2').first.wait_for()
        assert preview.locator('h2').count()==number
        preview.evaluate('window.print=()=>window.didPrint=true;void 0')
        preview.get_by_role('button',name='Печать / Сохранить в PDF').click()
        assert preview.evaluate('window.didPrint')
        preview.pdf(path=pdffile,format='A4',prefer_css_page_size=True)
        preview.close()
        pdf=subprocess.check_output(['pdftotext','-raw',pdffile,'-'],text=True)
        normalize=lambda s:''.join(s.split())
        assert normalize(txt)==normalize(pdf), (txt[:220],pdf[:220],len(normalize(txt)),len(normalize(pdf)))
        assert normalize(L('#pd-amount').inner_text()) in normalize(txt)
        assert 'Цена по запросу' in txt and 'Доставка' in txt
        assert '60713' in txt and 'От 35 мм' in txt and 'handle-5' in txt and 'Спальня' in txt
        assert not p.evaluate('MDPCart.getItems().length')
        return txt
    txt=export('project',7)
    assert '9 пач. × 2' not in txt and '22,8843 м²' in txt
    assert '№3' in txt and '№4' not in txt
    if w==1366:
        for i in range(9):L('#pd-add').click()
        big=export('project-12',7)
        assert '№12' in big and 'Комната 12' in big
        L('#pd-reset').click()
        assert total()==expected
    L('.pd-review').nth(1).locator('summary').click()
    link=L('.pd-review').nth(1).locator('a')
    assert 'hardware=handle-5' in link.get_attribute('href')
    assert 'https://' not in L('.pd-review').nth(1).inner_text()
    shot('details','#pd-estimate')
    assert_width()
    L('.pd-review').nth(1).locator('summary').click()
    print('EXPORT PASS',w,'TXT = PDF, details, 2 pending, edit, copy, suspend/restore, no cart mutation')
    p.reload();ready()
    L('#pd-transfer:enabled').wait_for()
    assert total()==expected
    shot('estimate','#pd-estimate')
    if w<860:shot('export','#pd-amount')
    assert_width()
    p.evaluate("MDPCart.add({id:'furn:60713', sku:'60713', title:'Тест', category:'Фурнитура', price:12.34, quantity:1, unit:'шт.'})")
    L('#pd-transfer').click()
    assert p.evaluate('MDPCart.getItems().length')==1 and 'согласована' in L('#pd-result').inner_text()
    p.evaluate("MDPCart.remove('furn:60713')")
    p.evaluate("MDPCart.add({id:'existing', title:'Тест', price:12.34, quantity:1, unit:'шт.'})")
    raw=p.evaluate("localStorage.mdp_cart_v1")
    p.evaluate("window.originalSet=Storage.prototype.setItem; Storage.prototype.setItem=function(k,v){if(k==='mdp_cart_v1')throw Error('quota');return originalSet.call(this,k,v)};void 0")
    L('#pd-transfer').click()
    assert p.evaluate("localStorage.mdp_cart_v1")==raw and L('#pd-result').inner_text()
    p.evaluate("Storage.prototype.setItem=originalSet;void 0")
    L('#pd-transfer').click()
    L('[data-mdp-cart-modal].open').wait_for()
    q=p.evaluate('MDPCart.getQuoteSnapshot()')
    lines=p.evaluate('MDPCart.getItems()')
    assert len(lines)==8==len(set(x['id'] for x in lines)) and q['pendingCount']==2 and q['knownCents']==expected+1234
    assert 'aldoor=746d705d' in lines[1]['productUrl']
    assert lines[3]['options']['Помещение']=='Спальня' and 'floor=lam-fa2fa962f4f5' in lines[3]['productUrl']
    assert lines[0]['id']=='existing' and lines[2]['price']==62500
    assert lines[3]['quantity']==9 and lines[4]['quantity']==4 and lines[5]['quantity']==14.7
    assert lines[6]['sku']=='60713' and lines[6]['quantity']==3 and lines[7]['pricePending']
    assert 'hardware=handle-5' in lines[2]['productUrl']
    assert_width()
    p.keyboard.press('Escape')
    L('[data-mdp-cart-modal].open').wait_for(state='hidden')
    assert L('#pd-transfer').is_disabled()
    p.reload();ready()
    p.wait_for_function("document.getElementById('pd-result').textContent.includes('уже')")
    assert p.evaluate('MDPCart.getQuoteSnapshot()')==q
    # Одни позиции по запросу, без ложного нуля даже при недоступности характеристик.
    p.evaluate("localStorage.removeItem('mdp-apartment-picks-v1')")
    fails['furnitura/specs.json']=[503,503]
    p.reload();ready()
    hw=add('furnitura')
    hw.locator('[type="search"]').fill('61001')
    select(hw,'product','61001')
    for code in only_set1:
        hw.locator('[type="search"]').fill(code)
        select(hw,'product',code)
        assert L('#pd-amount').inner_text()=='По запросу'
        assert 'Только SET1' in hw.locator('.pd-details').inner_text()
    print('SET1 PASS',w,'with and without specs',only_set1)
    assert p.evaluate('MDPCart.getQuoteSnapshot()')==q
    assert not errors,errors
    print('PASS',w, '12 rooms',t12,'project',expected,'with existing',q['knownCents'],'pending',q['pendingCount'])
    ctx.close()

if __name__=='__main__':
    duplicates()
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--no-sandbox','--disable-background-networking'])
        for width in args.widths.split(','):run(browser,int(width))
        browser.close()
