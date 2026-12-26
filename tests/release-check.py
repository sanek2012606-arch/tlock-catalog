"""python tests/release-check.py path/to/t123 <runtime SHA> <checkout SHA> <project SHA> [unchanged cart SHA [home SHA]]"""
import sys, re, json, hashlib,base64
from pathlib import Path
from bs4 import BeautifulSoup
root, runtime, quote, plan = sys.argv[1:5]
cart = sys.argv[5] if len(sys.argv)>5 else quote
home = sys.argv[6] if len(sys.argv)>6 else runtime
assert all(re.fullmatch('[a-f0-9]{40}',sha) for sha in [runtime,quote,plan,cart,home])
src=Path(__file__).resolve().parents[1]
blocks={file.stem:file.read_text() for file in Path(root).glob('*.html')}
assert len(blocks)==19
assert all(0<len(value)<=12000 and '.mdp-first' not in value for value in blocks.values())
catalogs='albero utdoors vfd laminat linoleum furnitura vhodnye-dveri vh-utdoors cmdoors vandraft'.split()
targets=set()
for k in catalogs+['home','checkout','dveri-na-kvartiru']:
    body=blocks[k]
    doc=BeautifulSoup(body,'html.parser')
    assert len(doc.select('h1'))==1 and doc.h1.get_text(strip=True)
    assert doc.h1.get_text(strip=True) not in targets
    targets.add(doc.h1.get_text(strip=True))
    ids=[n['id'] for n in doc.select('[id]')]
    assert len(ids)==len(set(ids)),k
    if k=='checkout':
        assert quote in body and "formSelector:'#rec7277798101'" in body and 'enableNativeQuote:false' in body
        assert 'enableCartLink:true' not in body
        continue
    if k=='dveri-na-kvartiru':
        assert plan in body
        continue
    assert (home if k=='home' else runtime) in body and body.count('MDP2.page(')==1
    assert len(doc.select('link[rel=preload][as=image][media]'))==2
    for node in doc.select('script[type="application/ld+json"]'):
        ld=json.loads(node.string)
        assert not any(term in node.string for term in ('AggregateRating','Review','Offer','InStock'))
    if k=='home':
        path='/mezhkomnatnye-dveri'
        absolute='https://magazin-dveri-i-pola.ru'+path
        assert doc.select_one('a[data-pin]')['href']==absolute
        assert doc.select_one('a[data-picker="doors"]')['href']==path
        assert "b.dataset.picker==='doors'?'/mezhkomnatnye-dveri'" in body
        assert '["'+home+'","resilient/home.js",' in body
        js=(src/'resilient/home.js').read_text()
        markup=json.JSONDecoder().raw_decode(js.split('const markup=',1)[1])[0]
        cards=BeautifulSoup(markup,'html.parser')
        assert cards.select_one('#mdp-interior-picker a.hp-category')['href']==absolute
        assert re.search(r"const scenes=\[\s*\['interior','mezhkomnatnye-dveri','Межкомнатные двери',",js)
        for part in (doc,cards):
            assert [a.get_text(strip=True) for a in part.select('a[href$="/albero"]')]==['ALBERO']
        assert "['albero','ALBERO'," in js
        navs=doc.select('#mdp-quick nav')
        assert len(navs)==2
        expected=[
            [('Межкомнатные двери','/mezhkomnatnye-dveri'),('Входные двери','/vhodnye-dveri'),
             ('Ламинат','/laminat'),('Линолеум','/linoleum'),('Фурнитура','/furnitura'),
             ('Акции','/akcii'),('Контакты','/contacts')],
            [('ALBERO','/albero'),('UTDOORS','/utdoors'),('ВФД','/vfd')],
        ]
        for nav,links in zip(navs,expected):
            assert [(a.get_text(strip=True),a['href']) for a in nav.select('a')]==links
        assert len({a['href'] for a in doc.select('#mdp-quick nav a')})==10
        assert doc.select_one('#mdp-promo[data-chat="gift"]')
        assert doc.select_one('#mdp-personal-contacts a[href^="tel:"]')
        assert doc.select_one('#mdp-personal-contacts a[href="https://t.me/Van_Aleksandr_Z"]')
    else:
        assert len(doc.select('.mdp-about'))==1 and len(doc.select_one('.mdp-about').text)>72
        assert len(doc.select('#mdp-directory'))==1
assert 'resilient/compare.js' in blocks['header-menu']
assert cart in blocks['header-cart-quote'] and cart not in blocks['header-cart']
assert 'store-kit/checkout.js' not in blocks['header-cart-quote']
assert 'store-kit/cart.js' not in blocks['checkout']
assert 'enableCartLink:true' not in ''.join(blocks.values())
for k in catalogs+['home','checkout','dveri-na-kvartiru']:
    page=''.join(blocks[n] for n in ['header','header-menu','header-cart-quote',k,'footer'])
    assert page.count('store-kit/cart.js')==1 and page.count('resilient/header.js')==1 and page.count('resilient/footer.js')==1
    assert 'mc.yandex.' not in page
checks=set()
for value in blocks.values():
    for sha,path,digest in re.findall(r'\["([a-f0-9]{40})","([^"]+)","([A-Za-z0-9/+]{43}=)"\]',value):
        if sha in (quote,plan,cart):continue
        assert not path.startswith('/') and '..' not in path
        assert base64.b64encode(hashlib.sha256((src/path).read_bytes()).digest()).decode()==digest,path
        checks.add((sha,path))
assert len(checks)>=30
print('PASS 19 blocks, 13 static H1, home pin, CTA, fallback, category, scene, 7 quick links + 3 direct factory links, shared loader, inactive intake, hashes',len(checks))
