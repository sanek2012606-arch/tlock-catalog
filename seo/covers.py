"""Critical first-paint markup for catalog T123s. No runtime JS dependency."""
from pathlib import Path
from html import escape
from struct import unpack_from

ROOT=Path(__file__).resolve().parents[1]
INTERIOR={'albero','vfd','utdoors'}
ENTRY={'vh-utdoors','vhodnye-dveri','vandraft','cmdoors'}
CATALOGS=ENTRY|INTERIOR|{'furnitura','laminat','linoleum'}
MOBILE='(max-width:720px)'
def image(k,small,cdn):
    variant='mobile' if small else 'desktop'
    path=f'catalogs/covers/{k}-{variant}.webp'
    if k=='cmdoors':
        path='home/media/entrance'+('-small' if small else '')+'.webp'
    with (ROOT/path).open('rb') as f:
        header=f.read(32)
    assert header[8:12]==b'WEBP'
    if header[12:16]==b'VP8 ':
        w,h=unpack_from('<HH',header,26)
    elif header[12:16]==b'VP8X':
        w,h=[1+int.from_bytes(header[n:n+3],'little') for n in (24,27)]
    else:
        raise ValueError(path)
    return cdn+path,w,h

def css(k):
    # Match the crop and breakpoints of each existing hero, only while loading.
    interior=k in INTERIOR
    pos,small='50% 71%','50% 42%'
    desktop='linear-gradient(180deg,#0e0804a3,transparent 30%,transparent 53%,#130b04a8 74%,#0d0703ed)'
    mobile='linear-gradient(#100a037a,transparent 30%,transparent 73%,#110b05da)'
    if k in ENTRY:
        pos='50% 50%'
        small='50% 10%' if k=='vandraft' else '50% 36%'
        desktop='linear-gradient(180deg,#10090378,transparent 30%,transparent 62%,#120901ad 87%,#0d0703eb)'
        mobile='linear-gradient(#10090356,transparent 35%,transparent 77%,#100903 87%)'
    if k=='vh-utdoors':
        pos='50% 25%'
        desktop='linear-gradient(180deg,#10090378,transparent 30%,transparent 65%,#0d0703 84%)'
    elif k=='cmdoors':
        pos,small='50% 55%','70% 50%'
        desktop='linear-gradient(90deg,#0f0905de,#100c078a 38%,transparent 66%),linear-gradient(180deg,#1009038c,transparent 32%,transparent 57%,#0d0703ce)'
        mobile='linear-gradient(180deg,#10090391,transparent 35%,#110c0666 54%,#100903d9 78%,#100903)'
    elif k=='furnitura':
        pos='50% 45%'
        mobile=desktop='linear-gradient(180deg,#1009038c,transparent 58%,#12090117 72%,#0d0703ce)'
    elif k=='albero':
        pos='35% var(--y);--y:calc(var(--bar) + 10px)'
        small='50% var(--y);--y:calc(var(--bar) + 14px - 5.3vw)'
        desktop='linear-gradient(#130e0a var(--y),transparent calc(var(--y) + 20px)),radial-gradient(ellipse 42% 34% at 35% 74%,#0d0703bf,transparent),linear-gradient(transparent 62%,#12090357)'
        mobile='linear-gradient(#130e0a var(--y),transparent calc(var(--y) + 18px),transparent 42%,#170b03cc 74%,#0b0703f5)'
    elif interior:
        pos='39% '+('var(--y)' if k=='vfd' else 'calc(var(--bar) + 10px - max(11.45vw,111px))')+';--y:max(0px,calc(var(--bar) + 17px - 4.2vw))'
        small='50% '+('var(--y)' if k=='vfd' else 'calc(var(--bar) + 1px)')+';--y:calc(var(--bar) + 16px - 23vw)'
        desktop='linear-gradient(#130e0a var(--y),transparent calc(var(--y) + 4.1vw)),radial-gradient(ellipse 42% 42% at 38% 60%,#130905af,transparent),linear-gradient(transparent 62%,#12090357)'
        mobile='linear-gradient(#130e0a max(0px,var(--y)),transparent 16%,transparent 42%,#170b03cc 74%,#0b0703f5)'
    head=('--edge:86px;--bar:var(--mdp-header-height,calc(var(--edge) + env(safe-area-inset-top,0px)));' if interior else '')
    rules=('@media(max-width:999.98px){.mdp-first{--edge:74px}}@media(max-width:540px){.mdp-first{--edge:69px}}' if interior else '')
    if k=='vh-utdoors':rules+='@media(min-width:721px){.mdp-first img{transform:scale(1.13);transform-origin:center 25%}}'
    return ('<style>@media(min-width:980px){#allrecords.t-records{opacity:1}}.mdp-first{'+head+'position:relative;overflow:hidden;height:clamp(485px,43vw,740px);background:'+('#130e0a' if interior else '#201710')+';--crop:'+pos+'}'
            '.mdp-first img{display:block;width:100%;height:100%;object-fit:cover;object-position:var(--crop)}'
            '.mdp-first:after{content:"";position:absolute;inset:0;background:'+desktop+'}'
            '@media(min-width:1800px){.mdp-first{height:39vw}}'+rules+
            '@media'+MOBILE+'{.mdp-first{height:clamp(490px,138vw,'+('715' if interior else '998')+'px);--crop:'+small+'}.mdp-first:after{background:'+mobile+'}}</style>')

def early(k,cdn,code):
    if k not in CATALOGS:return code
    assert 'data-mdp-first' not in code
    m,mw,mh=image(k,True,cdn)
    d,dw,dh=image(k,False,cdn)
    preload=''.join(f'<link rel="preload" as="image" type="image/webp" fetchpriority="high" media="{cond}" href="{url}">' for cond,url in [(MOBILE,m),('not all and '+MOBILE,d)])
    attrs=' id="al-max-banner-img"' if k=='albero' else ''
    alt=escape({'laminat':'Ламинат EGGER','linoleum':'Линолеум'}.get(k,''))
    first=(f'<div class="mdp-first"><picture data-mdp-first><source media="{MOBILE}" srcset="{m}" width="{mw}" height="{mh}">'
           f'<img{attrs} loading="eager" fetchpriority="high" width="{dw}" height="{dh}" src="{d}" alt="{alt}"></picture></div>')
    return preload+css(k)+code.replace('<section style="padding:128px',first+'<section style="padding:24px',1)

