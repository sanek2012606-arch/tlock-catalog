"""Run python tests/validate_static.py OUTPUT after seo/build.py --static. Requires lxml."""
from pathlib import Path as P
from lxml import html,etree as ET
from urllib.parse import urlsplit
import re,json,collections,sys,csv
base=P(sys.argv[1])
titles=[];desc=[];heads=[];refs=set();urls=set()
n=offers=products=0
floor_images={}
for slug in ('laminat','linoleum'):
 for p in json.loads((P(__file__).resolve().parents[1]/'catalogs'/slug/'products.json').read_text())['products']:
  floor_images['/model/'+slug+'/'+p['key'].lower()]=p.get('preview') or p['gallery'][0]
live={'/' if f[0]=='home' else '/'+f[0] for f in csv.reader(open(P(__file__).resolve().parents[1]/'seo/pages.tsv'),delimiter='\t')}
site='https://magazin-dveri-i-pola.ru'
for p in (base/'www').rglob('*.html'):
 raw=p.read_text()
 doc=html.fromstring(raw)
 url=doc.xpath('//link[@rel="canonical"]/@href')[0]
 assert url.startswith(site+'/') and url not in urls
 urls.add(url)
 assert p==base/('www'+url[len(site):]+('index.html' if url.endswith('/') else '.html'))
 assert len(doc.xpath('//h1'))==1 and not doc.xpath('//img[not(@alt) or @alt=""]')
 assert not any(t in raw for t in ['undefined','NaN','[object Object]','PRIVATE KEY','priceCurrency":"USD','<a href="https://tlock.ru'])
 titles+=doc.xpath('//title/text()');heads+=doc.xpath('//h1/text()');desc+=doc.xpath('//meta[@name="description"]/@content')
 for ref in doc.xpath('//a/@href'):
  if ref.startswith('tel:'):continue
  assert ref.startswith('/') and not ref.startswith('//')
  refs.add(urlsplit(ref).path);n+=1
 graph=json.loads(doc.xpath('//script[@type="application/ld+json"]/text()')[0])['@graph']
 assert graph[0]['@type']=='BreadcrumbList' and graph[0]['itemListElement'][-1]['item']==url
 if len(graph)==2:
  item=graph[1];products+=1
  assert item['@type']=='Product' and item['url']==url
  if url[len(site):] in floor_images:
   preview=floor_images.pop(url[len(site):])
   assert doc.xpath('//main//img/@src')[0]==item['image'][0]==preview
  if item.get('offers'):
   price=item['offers'];assert float(price['price'])>0 and price['priceCurrency']=='RUB'
   assert not any(x in raw for x in ['Предварительно ','Цена по запросу'])
   offers+=1
assert not floor_images
assert not refs-live-{u[len(site):] for u in urls},refs-live-{u[len(site):] for u in urls}
assert {u[len(site):] for u in urls}-refs=={'/collections/'}
assert set(ET.parse(str(base/'www/sitemap-models1.xml')).xpath('//*[local-name()="loc"]/text()'))==urls
print('pages,links,products,offers',len(urls),n,products,offers)
for name,a in [('title',titles),('desc',desc),('h1',heads)]:
 print(name,len(a),len(set(a)),[(p[:60],c) for p,c in collections.Counter(a).items() if c>1][:3])
assert all(len(x)==len(set(x))==len(urls) for x in [titles,desc,heads])
print('t123',[(p.name,len(p.read_text())) for p in (base/'t123').glob('*.html')])

