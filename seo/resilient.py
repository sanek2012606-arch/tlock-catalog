"""Build the isolated stage-3 runtime and T123 release. No access to Tilda.
Run from repo root: python seo/resilient.py OUTPUT [runtime-commit] [checkout-commit checkout-tree [unchanged-cart-commit [home-commit]]]
Python 3.11+, beautifulsoup4, tinycss2, Node and terser on PATH.
"""
import base64, gzip, hashlib, subprocess, sys, json, re, tempfile
from pathlib import Path
from release_links import quick, summary, quote_head
from hero import hero, ASSETS, FLOORS
from covers import CATALOGS, ENTRY, INTERIOR, ROOT, image

PIN=ASSETS.split('@')[1].strip('/')
ORIGINAL='6c317b47f793ed8dc011592c3eb853bb9b1edbfb'
OUT=Path(sys.argv[1]).absolute()
RELEASE=sys.argv[2] if len(sys.argv)>2 else '0'*40
QUOTE=sys.argv[3] if len(sys.argv)>3 else ''
CART=sys.argv[5] if len(sys.argv)>5 else QUOTE
HOME=sys.argv[6] if len(sys.argv)>6 else RELEASE
assert all(re.fullmatch('[a-f0-9]{40}',s) for s in (RELEASE,HOME))
JS=ROOT/'resilient'
OUT.mkdir(exist_ok=True,parents=True)
def J(v):return json.dumps(v,ensure_ascii=False,separators=(',',':'))
def digest(s):return base64.b64encode(hashlib.sha256(s).digest()).decode()
def spec(path,sha=PIN):return [sha,path,digest((ROOT/path).read_bytes())]
def lines(s,i,j=None):return '\n'.join(s.splitlines()[i-1:j])+'\n'
def mini(s):
    return subprocess.run(['terser','-c','-m'],input=s,text=True,capture_output=True,check=True).stdout.strip()
def pack(s):return base64.b64encode(gzip.compress(s.encode(),mtime=0)).decode()
def src(p):return (ROOT/p).read_text()
def template(s):
    assert s.strip().endswith('})();')
    return s.rstrip()[:-5]
def script(code):
    assert '</script' not in code.lower()
    return '<script>'+code+'</script>'
def out(k,s):
    if k in CATALOGS|{'home'}:assert '.mdp-first' not in s and s.count('<h1')==1
    print(k,len(s))
    assert len(s)<=12000,(k,len(s))
    (OUT/(k+'.html')).write_text(s)
def module(k,s):
    assert '.mdp-first' not in s and 'location.reload()' not in s
    subprocess.run(['node','--check'],input=s,text=True,check=True)
    (JS/(k+'.js')).write_text(s)
    return spec('resilient/'+k+'.js',HOME if k=='home' else RELEASE)

def build(k):
    entrance=k in ENTRY
    folder='catalogs/'+('entrance-shared' if entrance else k)+'/'
    def read(file):return src(folder+'catalog.'+file)
    raw=read('js')
    css=read('css')
    html=read('html')
    extra=''
    files=[spec('catalogs/'+k+'/products.json')] if k!='furnitura' else []
    if entrance:
        assert 'start(factory);' in lines(raw,77,80)
        files=J({name:[spec('catalogs/'+name+'/products.json'),spec('catalogs/'+name+'/factory.js')] for name in sorted(ENTRY)})+'[target.dataset.page]'
        extra='const [productFile,engineFile]='+files+';\nconst [data]=await api.rows([productFile]);\napi.execute("factory-"+target.dataset.page,await api.get(engineFile));\n'
    else:
        if k=='furnitura':
            files=[spec(folder+name+'.json') for name in ['products-0','products-1','specs','links-0','links-1',*['text-'+str(i) for i in range(5)]]]
            binding='meta,second,spec,a,b,...description'
        else:
            binding='products' if k in {'albero','utdoors'} else 'data'
        extra='const ['+binding+']=await api.rows('+J(files)+');\n'
    if k in INTERIOR|FLOORS:extra+=';'+src(folder+'calculator.js')+';\n'
    if k in {'albero','utdoors'}:
        css+='\n'+src('catalogs/interior-shared/options.css')
        extra+=';'+src('catalogs/interior-shared/options.js')+';\n'
    sel=hero(k,ASSETS)[3]
    # Drop the old hero including its remote image before it reaches any browser.
    html,n=re.subn(r'<(a|section) class="'+re.escape(sel[1:])+r'".*?</\1>',r'<\1 class="'+sel[1:]+r'"></\1>',html,flags=re.S,count=1)
    assert n==1
    mount='api.mount(target,'+J(html)+','+J(css)+','+J(sel)+');\n'
    if k in INTERIOR:
        val,stop,render,first={'albero':(32,42,50,62),'utdoors':(31,33,41,53),'vfd':(30,31,39,52)}[k]
        assert 'render(root' in lines(raw,render,render)
        # Keep validators and all original event handlers in their own lexical scope.
        app=template(lines(raw,first))+'\nasync function start(){\n'+lines(raw,val,stop)+'const root='+mount+lines(raw,render,render+1)+'}\nawait start();'
    elif k in FLOORS:
        assert 'const $=' in lines(raw,38,38)
        app='const slug='+J(k)+',lam=slug==="laminat";\n'+lines(raw,30,32)+mount+template(lines(raw,38))+'\nstart(null,data,lam?window.MDPLaminateCalc:window.MDPLinoleumCalc);'
    elif entrance:
        app=lines(raw,8,8)+lines(raw,25,28)+lines(raw,54,55)+mount+lines(raw,77,80)+template(lines(raw,88))
    else:
        assert 'function start(' in lines(raw,170,170)
        app=lines(raw,9,9)+lines(raw,26,26)+lines(raw,36,137)+lines(raw,143,160)+mount+lines(raw,161,162)+template(lines(raw,170))
    name='entrance' if entrance else k
    return module(name,"'use strict';\nMDP2.register("+J(name)+",async(api,target)=>{\n"+extra+'\n'+app+'\n;'+src('seo/nav.js')+'\n});\n')

def home():
    import tinycss2 as css
    from bs4 import BeautifulSoup
    path=ASSETS+'home/media/'
    html=src('home/home.html')
    first,rest=html.split('</section>',1)
    block,lead=first.split('<section',1)
    first='<section'+lead+'</section>'
    first=first.replace('class="hp-special"','id="mdp-promo" class="hp-special" style="scroll-margin-top:calc(var(--mdp-header-height,88px) + 32px)"')
    assert first.count('id="mdp-promo"')==1
    used=set(re.findall(r'href="#(hp-i-\w+)"',first))
    def prune(match):return '' if match[1] not in used else match[0]
    icons=re.sub(r'<symbol [^>]+id="([^"]+)"[^>]*>.*?</symbol>',prune,block)
    first=first.replace('<picture>','<picture class="hp-active">').replace('id="hp-first"','id="hp-first" loading="eager"').replace('@asset/',path)
    soup=BeautifulSoup('<div id="mdp-front">'+icons+first+'</div>','html.parser')
    def include(rules):
        output=''
        for rule in rules:
            if rule.type=='qualified-rule':
                name=css.serialize(rule.prelude).strip()
                selector=re.sub('::?(after|before|hover|focus-visible|focus|active)\\b','',name)
                try:matched=soup.select_one(selector)
                except Exception:matched=True
                if matched:output+=css.serialize([rule])
            elif rule.type=='at-rule':
                if rule.at_keyword=='font-face':output+=css.serialize([rule])
                if rule.at_keyword=='media':
                    nested=include(css.parse_rule_list(rule.content))
                    if nested:output+='@media'+css.serialize(rule.prelude)+'{'+nested+'}'
        return output
    full=src('home/home.css')
    critical=include(css.parse_stylesheet(full))
    raw=src('home/home.js')
    assert 'function start()' in lines(raw,50,50)
    app="const base=new URL("+J(ASSETS+'home/')+");\n"+lines(raw,8,11)
    app+='const dictionariesByFile='+J({'saved/'+p.name:spec('home/saved/'+p.name) for p in sorted((ROOT/'home/saved').glob('*.json'))})+';\n'
    app+='async function read(file){return (await api.rows([dictionariesByFile[file]]))[0]}\n'
    app+='const sheet=document.createElement("style");sheet.textContent='+J(full)+';document.head.append(sheet);\n'
    app+='const markup='+J(rest)+';\n'+lines(raw,30,31)+lines(raw,33,41).replace("if(node.tagName!=='IMG')","if(node.tagName!=='IMG'||node.id==='hp-first')")
    app+='const svg=document.createElement("template");svg.innerHTML='+J(block)+';\n'
    app+='for(const sym of svg.content.querySelectorAll("symbol"))if(!document.getElementById(sym.id))$(".hp-defs").append(sym);\n'
    app+="root.querySelector('[data-contact-start]')?.remove();root.append(template.content);start();root.dataset.ready='1';\n"+template(lines(raw,50))
    asset=module('home',"'use strict';\nMDP2.register('home',async(api,root)=>{\n"+app+'\n});\n')
    pics=[spec('home/media/'+f+'.webp') for f in ('living-mobile','living')]
    pre=''.join('<link rel="preload" as="image" type="image/webp" fetchpriority="high" media="'+query+'" href="'+ASSETS+p[1]+'">' for p,query in zip(pics,['(max-width:700px)','not all and (max-width:700px)']))
    return pre+'<style>@media(min-width:980px){#allrecords.t-records{opacity:1}}'+critical+'</style>',icons+first+quick(),asset,pics

def footer():
    raw=src('legal/footer.js')
    js=src('legal/common.js').split('export function style')[0].replace('export ','')+raw[raw.index('function setup'):raw.index('async function mount')]
    js+="const slot=document.getElementById('mdp-footer-slot');const sheet=document.createElement('style');sheet.textContent="+J(src('legal/footer.css'))+";document.head.append(sheet);\n"
    js+="slot.innerHTML="+J(src('legal/footer.html'))+";const root=slot.querySelector('#mdp-global-footer-root');setup(root);root.dataset.fgReady='1';"
    body="(()=>{'use strict';\n"+js+"\n})();\n"
    file=module('footer',body)
    return file,pack(body)

def globals_():
    runtime=mini(src('resilient/boot.js'))
    css='[data-mdp-recovery]:not([hidden]){display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:12px;padding:24px 12px;color:#271c0c;background:#fff9ed;font:15px/1.45 Arial,sans-serif}[data-mdp-recovery] button,[data-mdp-recovery] a{border:0;cursor:pointer;background:#211c16;color:#ffda8b!important;border-radius:28px;padding:13px 22px;font:700 14px/1.3 Arial,sans-serif}[data-mdp-recovery] :focus-visible{outline:3px solid #b1813f;outline-offset:3px}[data-mdp-status][aria-busy=true]:empty{display:block;min-height:320px}'
    def slot(id):return '<div hidden role="status" id="'+id+'" data-mdp-recovery></div>'
    # Keep the original header CSS and cart slot. A real anchor points only to the existing UTDOORS offer.
    headerJS=src('store-kit/header.js')
    promo='<a href="https://magazin-dveri-i-pola.ru/#mdp-promo">Акции UTDOORS</a>'
    sub='<a href="https://magazin-dveri-i-pola.ru/#mdp-why">'
    assert headerJS.count(sub)==1
    headerJS=headerJS.replace(sub,promo+'\n'+sub)
    idx=headerJS.index('<div class="mdp-gh-modal-foot">',headerJS.index('id="mdp-gh-pane-interior"'))
    idx=headerJS.index('</a>',idx)+4
    headerJS=headerJS[:idx]+' · '+promo+headerJS[idx:]
    headerFile=module('header',headerJS)
    header=pack(headerJS)
    a=header[:4900];b=header[4900:]
    out('header','<style>'+css+'</style>'+script(runtime+'\nwindow.MDP2Header='+J(a)+';'))
    head="MDP2.shared('header','mdp-h-status',"+J(headerFile)+",(window.MDP2Header||'')+"+J(b)+",()=>document.getElementById('mdp-global-header-root'),'Меню временно недоступно.');"
    trigger=src('resilient/compare-trigger.js').replace('MDP_COMPARE_SPEC',J(spec('resilient/compare.js',RELEASE)))
    head+='\n'+mini(trigger)
    out('header-menu',directory_css.replace('</style>','.mdp-about{width:min(90%,1216px);margin:18px auto 0;color:#50483c;font:15px/1.6 Arial,sans-serif}</style>')+slot('mdp-h-status')+script(head))
    def cart(ref,name,tag):
        code="MDP2.shared('cart','mdp-cart-status',"+J(tag)+",null,()=>window.MDPCart?.add,'Корзина временно недоступна.');"
        out(name,slot('mdp-cart-status')+script(code))
    cart(ORIGINAL,'header-cart',spec('store-kit/cart.js',ORIGINAL))
    if QUOTE:
        assert re.fullmatch('[a-f0-9]{40}',QUOTE)
        checkout=Path(sys.argv[4])/'store-kit/cart.js'
        # Keep the installed cart pin when only the checkout module has changed.
        assert re.fullmatch('[a-f0-9]{40}',CART)
        cart(CART,'header-cart-quote',[CART,'store-kit/cart.js',digest(checkout.read_bytes())])
        checkoutSpec=J([QUOTE,'store-kit/checkout.js',digest(checkout.with_name('checkout.js').read_bytes())])
        pre=quote_head(checkout.with_name('checkout.js').read_text())+slot('mdp-q-status')
        opts="window.MDPCheckoutConfig=Object.assign(window.MDPCheckoutConfig||{},{formSelector:'#rec7277798101',enableNativeQuote:false,enableCartLink:false});"
        call="MDP2.shared('quote','mdp-q-status',"+checkoutSpec+",null,()=>window.MDPCheckout?.init,'Расчёт пока недоступен.');"
        out('checkout',pre+script(opts+call))
    file,payload=footer()
    out('footer','<div id="mdp-footer-slot"></div>'+slot('mdp-f-status')+script("MDP2.shared('footer','mdp-f-status',"+J(file)+","+J(payload)+",()=>document.querySelector('#mdp-global-footer-root[data-fg-ready]'),'Подвал временно недоступен.');"))

def main():
    with tempfile.TemporaryDirectory() as tmp:
        subprocess.run([sys.executable,'-B',str(ROOT/'seo/build.py'),PIN,tmp],check=True)
        # Move the common directory rules into the shared menu slot.
        global directory_css
        directory_css=re.search(r'<style>\s*#mdp-directory\{.*?</style>',(Path(tmp)/'t123/laminat.html').read_text(),re.S)[0]
        globals_()
        for k in sorted(CATALOGS|{'home'}):
            tail=(Path(tmp)/'t123'/(k+'.html')).read_text().split('</script>',1)[1]
            tail=re.sub(r'<script defer src="[^"]+/seo/nav.js"></script>','',tail).strip()
            tail=tail.replace(directory_css,'').strip()
            if k!='home':tail=summary(k)+tail
            root='mdp-'+('front' if k=='home' else 'entrance' if k in ENTRY else k)
            name='entrance' if k in ENTRY else k
            attrs=' class="mhp"' if k=='home' else (' data-page="'+k+'"' if k in ENTRY else '')
            if k=='home':
                head,heroHTML,entry,pics=home()
                preload,style=head.split("<style>",1)
                out("home-css","<style>"+style)
                head=preload
            else:
                head,inside,end,_=hero(k,ASSETS)
                heroHTML=inside+end
                entry=build(k)
                pics=[spec(image(k,b,ASSETS)[0].split(ASSETS)[1]) for b in (True,False)]
            statuses=''.join('<div data-mdp-'+t+' data-mdp-recovery hidden role="status"></div>' for t in ('photo','status'))
            fn='MDP2.page('+J([name,root,entry,*pics])[1:-1]+');'
            if k=='home':
                fn="""(()=>{const root=document.getElementById('mdp-front');root.addEventListener('click',e=>{if(root.dataset.ready==='1')return;const b=e.target.closest('[data-picker],[data-chat]');if(!b||e.defaultPrevented)return;if(b.href&&(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey))return;e.preventDefault();location.href=b.dataset.picker==='doors'?'/mezhkomnatnye-dveri':b.dataset.chat==='gift'?'/utdoors':'/#mdp-personal-contacts';});})();"""+fn
            out(k,head+'<div id="'+root+'"'+attrs+'>'+heroHTML+statuses+'</div>'+tail+script(fn))
if __name__=='__main__':main()
