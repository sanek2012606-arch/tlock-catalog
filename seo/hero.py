"""Render the existing catalog hero once, without the temporary SEO cover.

Build-time only. Source markup and responsive rules come from each catalog.
The loader keeps data-mdp-shell, its hero and the floor title in the DOM.
"""
import re
from covers import CATALOGS, ENTRY, INTERIOR, MOBILE, ROOT, image

ASSETS='https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@18fc1bf93253e81487aff106754ea1615326cf78/'
FLOORS={'laminat','linoleum'}


def _critical(css, k, root):
    # Keep source order, specificity and media conditions. This extractor targets
    # these catalogs' flat rules. Do not flatten nested @media or alter calc().
    css=re.sub(r'/\*.*?\*/','',css,flags=re.S)
    tokens=iter(re.findall(r'[^{}]+|[{}]',css))
    def include(selector):
        if '[data-page=' in selector and f'[data-page="{k}"]' not in selector:
            return False
        if selector in ('@font-face',root) or re.match(r'^[.#][\w-]+(?:,\s*\.[\w-]+ \*| (?:svg|em|h1|:focus-visible))$',selector):
            return True
        if re.search(r'-hero\b|-intro\b|\.fp-hidden\b|:is\(h1,|:is\(a,button|:is\(\.[\w-]+-btn\b',selector):
            return True
        if re.fullmatch(r'#[\w-]+ \.[\w-]+-(?:btn|gold)(?::hover)?',selector):
            return True
        return k in FLOORS and re.search(r'\.fp-(?:wrap|top|k)\b',selector) and ' nav' not in selector
    def parse():
        parts=[]
        for token in tokens:
            name=token.strip()
            if not name:continue
            if name=='}':break
            if next(tokens)!='{':raise ValueError(name)
            if name.startswith(('@media','@supports','@keyframes','@-webkit-keyframes')):
                value=parse()
                if not value:continue
            else:
                value=next(tokens)
                if value=='}':continue
                if next(tokens)!='}':raise ValueError(name)
                if not include(name):continue
                value=re.sub(r'\s*([:;,])\s*',r'\1',value.strip()).rstrip(';')
            parts.append(name+'{'+value+'}')
        return ''.join(parts)
    # header.js sets the measured inline value later. Until then reserve the
    # actual fixed bar height, including the safe-area inset, at each breakpoint.
    defaults=(':root{--mdp-header-height:calc(86px + env(safe-area-inset-top,0px))}'
              '@media(max-width:999.98px){:root{--mdp-header-height:calc(74px + env(safe-area-inset-top,0px))}}'
              '@media(max-width:540px){:root{--mdp-header-height:calc(69px + env(safe-area-inset-top,0px))}}')
    return '@media(min-width:980px){#allrecords.t-records{opacity:1}}'+(defaults if k in INTERIOR else '')+parse()


def hero(k,cdn):
    """Return critical head, open HTML through hero, closing HTML and selector.

    Keep the already published image revision independent of loader upgrades.
    """
    if k not in CATALOGS:raise ValueError(k)
    src=ROOT/'catalogs'/('entrance-shared' if k in ENTRY else k)
    markup=(src/'catalog.html').read_text(encoding='utf-8')
    left,rest=markup.split('</svg>',1)
    wrapper,sprite=left.split('<svg',1)
    root='#'+re.findall(r'<div id="([^"]+)"',wrapper)[-1]
    wrapper=wrapper.rstrip()[:-1]+' data-mdp-shell>'
    end='</div>'*wrapper.count('<div ')
    match=re.match(r'\s*<(a|section) class="([\w-]+-hero)".*?</\1>',rest,re.S)
    banner=match[0].strip()
    selector='.'+match[2]
    # Inline only the arrow paths. The original sprite arrives with the grid.
    icon=re.search(r'<svg [^>]*><use href="#([^"]+)"[^>]*>(?:</use>)?</svg>',banner)
    symbol=re.search(r'<symbol viewBox="([^"]+)" id="'+re.escape(icon[1])+r'">(.*?)</symbol>',sprite,re.S)
    banner=banner.replace(icon[0],f'<svg aria-hidden="true" viewBox="{symbol[1]}">{symbol[2]}</svg>')
    if k in ENTRY:
        title={'vhodnye-dveri':'Входные двери','vh-utdoors':'Входные двери UTDOORS',
               'vandraft':'Входные двери VANDRAFT','cmdoors':'Входные двери COMMAND DOORS'}[k]
        heading=('<h1 class="fp-hero-title"><span>Входные двери</span> <strong>COMMAND DOORS</strong></h1>'
                 if k=='cmdoors' else f'<h1 class="fp-hidden">{title}</h1>')
        banner=banner.replace('<h1 class="fp-hidden"></h1>',heading)
        banner=banner.replace('href="#entrance-catalog"',f'href="#entrance-catalog" aria-label="{title}. Смотреть каталог"')
    if k in FLOORS:
        # The real floor title sits immediately under the photo.
        opening=re.match(r'\s*(<section [^>]+>).*?(<div class="fp-top">\s*<div>.*?</div>)',rest[match.end():],re.S)
        banner+=opening[1][:-1]+' data-mdp-floor-title>'+opening[2]+'</div></section>'
    m,mw,mh=image(k,True,ASSETS)
    d,dw,dh=image(k,False,ASSETS)
    preload=''.join(f'<link rel="preload" as="image" type="image/webp" fetchpriority="high" media="{cond}" href="{url}">' for cond,url in [(MOBILE,m),('not all and '+MOBILE,d)])
    attrs=' id="al-max-banner-img"' if k=='albero' else ''
    alt=re.search(r'<img\b[^>]*alt="([^"]*)"',banner)[1]
    picture=(f'<picture><source media="{MOBILE}" srcset="{m}" width="{mw}" height="{mh}">'
             f'<img{attrs} loading="eager" fetchpriority="high" width="{dw}" height="{dh}" src="{d}" alt="{alt}"></picture>')
    banner=re.sub(r'<picture>.*?</picture>',picture,banner,count=1,flags=re.S)
    assert banner.count('<h1')==1 and '</h1>' in banner
    css=_critical((src/'catalog.css').read_text(encoding='utf-8'),k,root)
    if k in INTERIOR:
        # Normal and italic are both used by the first line. Reuse the exact
        # crossorigin requests made by the catalog, without a second font copy.
        fonts=re.findall(r'@font-face\{[^}]*?url\((https://fonts\.gstatic\.com/[^)]+)\)',css)
        assert len(set(fonts))==2, k
        preload+=''.join(f'<link rel="preload" as="font" type="font/ttf" crossorigin href="{url}">' for url in dict.fromkeys(fonts))
    return preload+'<style>'+css+'</style>',wrapper+banner,end,selector
