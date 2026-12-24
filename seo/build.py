"""python3 seo/build.py COMMIT OUTPUT [--static] [--linked]
Build Tilda fragments from the live catalog format. --linked requires deployed static routes.
"""
import re,json,subprocess,sys,collections,csv
from pathlib import Path
from html import escape as h
from urllib.parse import urlencode
from decimal import Decimal
from covers import early

ROOT=Path(__file__).resolve().parents[1]
SHA=sys.argv[1]
assert re.fullmatch(r'[0-9a-f]{40}',SHA)
OUT=Path(sys.argv[2])
OUT.mkdir(exist_ok=True,parents=True)
SITE='https://magazin-dveri-i-pola.ru'
CDN='https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@'+SHA+'/'
linked='--linked' in sys.argv
if '--static' in sys.argv and (OUT/'www').exists() and any((OUT/'www').iterdir()):
 raise SystemExit('Use a fresh output directory to avoid stale URLs.')
pages={r[0]:r[1:] for r in csv.reader((ROOT/'seo/pages.tsv').read_text().splitlines(),delimiter='\t')}
def write(name,value):
 f=OUT/name
 f.parent.mkdir(exist_ok=True,parents=True)
 f.write_text(value,encoding='utf-8')
def ld(items):
 return '<script type="application/ld+json">'+json.dumps({'@context':'https://schema.org','@graph':items},ensure_ascii=False,separators=(',',':')).replace('<',r'\u003c')+'</script>'
def crumbs(parts):
 return {'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':i,'name':n,'item':SITE+url} for i,(n,url) in enumerate(parts,1)]}
def path(k):return '/' if k=='home' else '/'+k
def link(url,name):return '<a href="'+h(url)+'">'+h(name)+'</a>'
def quick(p):
 k=p['k']
 return path(k)+'?'+urlencode({{'albero':'aldoor','utdoors':'utdoor','vfd':'vfdoor','linoleum':'floor','laminat':'floor'}.get(k,'item'):p['id']})
def target(p):
 if p['id']=='746d705d' and p['k']=='albero':return '/albero/grafika-1-pg-belyy'
 return '/model/'+p['k']+'/'+p['id'].lower().replace(' ','-')
def display(p):
 name= ' '.join(s for s in [p['brand'] if p['brand'].lower() not in p['name'].lower() else '',p['name']] if s)
 if names[p['k'],p['name']]>1:
  name+=' · '+p['series']
  if repeated[p['k'],p['name'],p['series']]>1:name+=' · '+p['id']
 return name
def rub(v):return (f'{v:,.2f}' if v%1 else f'{v:,.0f}').replace(',',' ').replace('.',',')+' ₽'
def price(p):
 if p['k']=='cmdoors':return 'Рассчитать стоимость в конструкторе'
 if not p['price']:return 'Цена по запросу'
 return ('Предварительно ' if p.get('pending') else '')+rub(p['price'])+' '+p['unit']
def tag(code,mod=False):return '<script '+('type="module"' if mod else 'defer')+' src="'+CDN+code+'"></script>'
org={'@type':'Organization','@id':SITE+'/#store','name':'Магазин дверей и пола','legalName':'ИП Шалимов Александр Алексеевич','url':SITE+'/','telephone':'+79168371959','email':'VanAleksandrr@yandex.ru','areaServed':['Москва','Московская область'],'sameAs':['https://vk.ru/magazin_dveri_pola','https://t.me/Dveri_i_Pol']}
home=(org['name'],'/')
rows=json.loads(subprocess.check_output(['node',str(ROOT/'seo/products.cjs')]))
names=collections.Counter((p['k'],p['name']) for p in rows)
repeated=collections.Counter((p['k'],p['name'],p['series']) for p in rows)
allurls=set()
products=collections.defaultdict(list)
groups=collections.defaultdict(dict)
for p in rows:
 u=target(p)
 assert re.fullmatch('/[a-z0-9_/-]+',u) and u not in allurls,u
 allurls.add(u)
 products[p['k']].append(p)
 for v,label in p.get('groups',[[p['series'],p['series']]]):
  assert v and label
  key=(v,label)
  groups[p['k']].setdefault(key,[]).append(p)
navstyle="""<style>
#mdp-directory{width:min(90%,1216px);margin:0 auto;padding:22px 0 32px;font:15px/1.55 Arial,sans-serif;color:#282016}
#mdp-directory summary{cursor:pointer;font-weight:600;padding:14px 0;border-top:1px solid #cdb990}
#mdp-directory a{display:inline-block;max-width:100%;overflow-wrap:anywhere;padding:8px 14px 8px 0;color:#755220!important;text-decoration:underline;text-underline-offset:.2em}
#mdp-directory a:focus-visible{outline:2px solid #755220}
</style>"""
common=['albero','utdoors','vfd','vhodnye-dveri','laminat','linoleum','furnitura']
entrance=['vhodnye-dveri','vh-utdoors','cmdoors','vandraft']
def code(k):
 title,meta,desc=pages[k]
 legal=k.startswith('legal-')
 uid='mdp-'+('front' if k=='home' else 'legal-page' if legal else 'entrance' if k in entrance else k)
 attrs=' class="mhp"' if k=='home' else (' data-page="'+k+'"' if k in entrance else ' data-doc="'+k[6:]+'"' if legal else '')
 file='legal/document.js' if legal else k+'/page.js' if k in ['home','cooperation'] else 'catalogs/'+('entrance-shared' if k in entrance else k)+'/catalog.js'
 fallback='<section style="padding:128px 6% 52px;background:#fffaf2;color:#211a13;font:16px/1.6 Arial,sans-serif"><h1 style="font:clamp(27px,5vw,52px)/1.12 Georgia,serif">'+h(title)+'</h1><p>'+h(desc)+'</p>'
 peers=[a for a in pages if a.startswith('legal-')] if legal else entrance if k in entrance else common
 if legal:
  doc=json.loads((ROOT/'legal'/(k[6:]+'.json')).read_text())
  assert title==doc['title']
  fallback+='<p>'+h(doc['lead'])+'</p>'
 fallback+='<nav aria-label="Другие разделы">'+' · '.join(link(path(other),pages[other][0])for other in peers if k!=other)+'</nav><p>'+link('tel:+79168371959','Позвонить в магазин')+'</p></section>'
 result=['<div id="'+uid+'"'+attrs+'>'+fallback+'</div>',tag(file,legal)]
 if k in products:
  n='<details id="mdp-directory" data-root="'+uid+'"><summary>Подборки и модели</summary><nav aria-label="Подборки">'
  for (val,label),items in groups[k].items():
   if len(groups[k])==1:continue
   n+=link(path(k)+'?'+urlencode({'collection':val}),label)
  if linked:n+=link('/collections/'+k+'/', 'Все коллекции и товары')
  n+='</nav>'
  if k=='albero' and not linked:n+='<p>'+link('/albero/grafika-1-pg-belyy','Графика 1 ПГ белый — фото, цена и характеристики')+'</p>'
  n+='<nav data-results aria-label="Товары на текущей странице">'
  sample=products[k][:4]
  if k=='furnitura':sample=[p for p in products[k] if p['id'] in {'60713','38987','46703','39603'}]
  for p in sample:n+=link(target(p) if linked else quick(p),p['name'])
  n+='</nav></details>'
  result+=[navstyle,n,tag('seo/nav.js')]
 if k=='home':result+=[ld([org])]
 else:result+=[ld([crumbs([home,(title,path(k))])])]
 return early(k,CDN,'\n'.join(result))
for k in pages:
 html=code(k)
 assert html.count('<h1')==1 and len(html)<12000,(k,len(html))
 write('t123/'+k+'.html',html)
write('t123/header-cart.html',tag('store-kit/cart.js'))
write('t123/footer.html','<div id="mdp-footer-slot"></div>'+tag('legal/footer.js',True))
css="""<style>
.mdp-sheet{box-sizing:border-box;width:min(1140px,92%);margin:0 auto;padding:clamp(108px,13vw,160px) 0 72px;color:#241e17;font:16px/1.6 Arial,sans-serif;overflow-wrap:anywhere}
.mdp-sheet *{box-sizing:border-box}.mdp-sheet a{color:#725324!important;text-decoration:underline;text-underline-offset:4px}
.mdp-sheet nav{font-size:14px;margin:0 0 26px}.mdp-sheet h1{font:normal clamp(27px,3.2vw,48px)/1.13 Georgia,serif;letter-spacing:-.02em;margin:12px 0 24px}
.mdp-sheet p{margin:14px 0}.mdp-sheet .mp-brand{color:#7e551b;letter-spacing:.12em;font-size:12px;text-transform:uppercase}
.mdp-sheet .mp-grid{display:grid;grid-template-columns:1fr 1.18fr;align-items:center;gap:5%}
.mdp-sheet .mp-photo{display:flex;align-items:center;justify-content:center;padding:22px;min-height:220px;border:1px solid #e6dcc9;border-radius:27px;background:linear-gradient(135deg,#fffdf8,#f9f4ec)}
.mdp-sheet img{max-width:100%;min-width:0;object-fit:contain;max-height:55vh}
.mdp-sheet .mp-price{font:600 23px/1.4 Arial,sans-serif;margin:24px 0 12px}
.mdp-sheet a.mp-button{display:inline-block;border-radius:44px;background:#17120e;color:#ffda93!important;font-weight:bold;padding:14px 21px;margin:8px 12px 8px 0;text-decoration:none}
.mdp-sheet .mp-list{display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr))}
.mdp-sheet .mp-list a{display:block;padding:18px;border:1px solid #decaa8;border-radius:18px}
.mdp-sheet a:focus-visible{outline:3px solid #a67429}
@media(max-width:740px){.mdp-sheet .mp-grid{grid-template-columns:1fr;gap:20px}.mdp-sheet img{max-height:38vh}.mdp-sheet .mp-photo{padding:14px}.mdp-sheet nav{margin-bottom:16px}}
</style>"""
def item(p):
 k=p['k'];url=target(p)
 title=display(p)
 label=pages[k][0]
 detail=p['details'] or label
 q=quick(p)
 pics=[a for a in [p.get('image'),p.get('image2')] if a and a.startswith('https://')]
 photo=''.join('<img src="'+h(img)+'" referrerpolicy="no-referrer" alt="'+h(title+(' — внутренняя сторона' if i else ''))+'">' for i,img in enumerate(dict.fromkeys(pics))) or 'Фото по запросу'
 crumbs_list=[home,(label,path(k)),(title,url)]
 product={'@type':'Product','name':title,'url':SITE+url,'category':label,'description':detail}
 if pics:product['image']=pics
 if p['brand']:product['brand']={'@type':'Brand','name':p['brand']}
 if p.get('sku'):product['sku']=p['sku']
 if p.get('offer') and p['price']:
  product['offers']={'@type':'Offer','url':SITE+url,'price':str(Decimal(str(p['price'])).quantize(Decimal('.01'))),'priceCurrency':'RUB','seller':{'@type':'Organization','name':org['legalName']}}
 action='Посмотреть комплектацию' if k=='furnitura' else 'Открыть расчёт'
 sku=' · '+('Арт. магазина ' if k in ('albero','utdoors') else 'Арт. ')+h(p['sku']) if p.get('sku') else ''
 content=f'''<main class="mdp-sheet"><nav aria-label="Путь к товару"><a href="/">Главная</a> / <a href="{path(k)}">{h(label)}</a> / {h(p['series'])}</nav>
 <div class="mp-grid"><div class="mp-photo">{photo}</div><div>
 <p class="mp-brand">{h(p['series'])}{sku}</p><h1>{h(title)}</h1><p>{h(detail)}</p>
 <p class="mp-price">{h(price(p))}</p><p>Наличие, итоговую цену и условия доставки согласуйте с менеджером до заказа.</p>
 <a class="mp-button" href="{h(q)}">{action}</a> <a href="tel:+79168371959">Позвонить Александру</a>
 <p><a href="/legal-service">Доставка, возврат и гарантия</a></p></div></div></main>'''
 return css+content+ld([crumbs(crumbs_list),product])
pilot=next(p for p in rows if target(p)=='/albero/grafika-1-pg-belyy')
write('t123/pilot.html',item(pilot))
write('routes.tsv','catalog\tid\tquick\tproposed\n'+''.join('\t'.join([p['k'],p['id'],quick(p),target(p)])+'\n' for p in rows))
print('Catalog rows',len(rows),'T123',max(len(code(k)) for k in pages))
if '--static' not in sys.argv:sys.exit()


# Publish only reviewed pages. This creates an offline staging tree, never redirects.
from hashlib import sha256
addresses=set()
def shell(url,title,desc,body):
 assert url not in addresses
 addresses.add(url)
 static='<header style="padding:16px 5%;background:#191410;color:#fae2b0;font:18px Georgia"><a style="color:inherit" href="/">Магазин дверей и пола</a></header>'
 static+=body+'<footer style="padding:32px 5%;font:15px/2 Arial;background:#201b15;color:#ffedc1"><a style="color:inherit" href="/legal-seller">Сведения о продавце</a> · <a style="color:inherit" href="/legal-privacy">Конфиденциальность</a> · <a style="color:inherit" href="/legal-order">Условия заказа</a></footer>'
 result='<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+h(title)+'</title><meta name="description" content="'+h(desc)+'"><link rel="canonical" href="'+SITE+url+'"></head><body style="margin:0;background:#fffcf7">'+static+'</body></html>'
 write('www'+url+('index.html' if url.endswith('/') else '.html'),result)
def route(k,val):
 # A stable suffix prevents similarly named collections from colliding.
 ru='абвгдеёжзийклмнопрстуфхцчшщъыьэюя'
 table=dict(zip(ru,'a b v g d e yo zh z i y k l m n o p r s t u f kh ts ch sh shch - y - e yu ya'.split()))
 slug=re.sub('[^a-z0-9]+','-',''.join(table.get(c,c) for c in val.lower())).strip('-')[:56]
 return '/collections/'+k+'/'+slug+'-'+sha256(val.encode()).hexdigest()[:8]+'/'
main=[]
for k in products:
 heading=pages[k][0]
 index='/collections/'+k+'/'
 main.append(link(index,heading))
 nav=link('/','Главная')+' / '+link(path(k),heading)
 toc=[]
 for (key,label),members in groups[k].items():
  parent=route(k,key)
  toc.append(link(parent,label+' · '+str(len(members))))
  count=(len(members)+47)//48
  def address(n):return parent if n==1 else parent+str(n)+'/'
  for n in range(1,count+1):
   url=address(n)
   title=heading+' — '+label+(' · '+str(n) if n>1 else '')
   items=''.join(link(target(p),display(p)+' · '+price(p))for p in members[48*(n-1):48*n])
   pager=' · '.join(link(address(i),str(i)) if i!=n else str(n) for i in range(1,count+1)) if count>1 else ''
   entry=css+'<main class="mdp-sheet"><nav>'+nav+' / '+link(index,'Все подборки')+'</nav><h1>'+h(title)+'</h1><p>'+link(path(k)+'?'+urlencode({'collection':key}),'Открыть фильтр в каталоге')+'</p><div class="mp-list">'+items+'</div><p>'+pager+'</p></main>'
   shell(url,title,'Модели и цены в подборке «'+title+'». Выберите товар для подробного расчёта.',entry+ld([crumbs([home,(heading,path(k)),(title,url)])]))
 body=css+'<main class="mdp-sheet"><nav>'+nav+'</nav><h1>'+h(heading)+' по разделам</h1><div class="mp-list">'+''.join(toc)+'</div></main>'
 shell(index,heading+' — подборки',pages[k][2],body+ld([crumbs([home,(heading,path(k)),('Подборки',index)])]))
shell('/collections/','Все подборки магазина дверей и пола',pages['home'][2],css+'<main class="mdp-sheet"><nav>'+link('/','Главная')+'</nav><h1>Подборки магазина</h1><div class="mp-list">'+''.join(main)+'</div></main>'+ld([crumbs([home,('Подборки','/collections/')])]))
for p in rows:
 title=display(p)
 if p.get('sku') and p['sku'] not in title:title+=' — '+p['sku']
 desc=display(p)+'. '+price(p)+'. '+p['details']
 shell(target(p),title,desc,item(p))
for n in range(0,len(addresses),50000):
 urls=sorted(addresses)[n:n+50000]
 write('www/sitemap-models'+str(n//50000+1)+'.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join('<url><loc>'+h(SITE+url)+'</loc></url>\n' for url in urls)+'</urlset>')
print('Unique proposed static routes',len(addresses))

