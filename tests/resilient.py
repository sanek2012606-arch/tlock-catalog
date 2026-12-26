"""Run after seo/resilient.py: CHROMIUM=/path/to/chrome python tests/resilient.py T123_DIR
Only local files are served. Page reloads never hit a public web server.
"""
from pathlib import Path
import sys, os, re, mimetypes
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
out = Path(sys.argv[1])
pages = 'home albero utdoors vfd laminat linoleum furnitura vhodnye-dveri vh-utdoors cmdoors vandraft'.split()
origin = 'https://store.invalid/'
status = {'Access-Control-Allow-Origin': '*', 'Access-Control-Expose-Headers': 'Retry-After'}
ready = """document.querySelector('[data-mdp-loaded]') &&
 document.querySelector('#mdp-global-header-root') && document.querySelector('#mdp-floating-cart-root') &&
 document.querySelector('#mdp-global-footer-root[data-fg-ready]')"""

def run(browser, slug, width):
    blocks = ['header', 'header-menu', 'header-cart']
    if slug == 'home':
        blocks.append('home-css')
    blocks.extend([slug, 'footer'])
    html = ('<!doctype html><html lang="ru"><meta charset=utf-8><meta name=viewport content="width=device-width">'
            '<style>body{margin:0}</style><body>' +
            ''.join((out / (s+'.html')).read_text() for s in blocks) + '</body></html>')
    url = origin + slug
    page = browser.new_page(viewport={'width': width, 'height': 850}, reduced_motion='reduce',
                            is_mobile=width < 800, has_touch=width < 800, service_workers='block')
    page.set_default_timeout(10000)
    errors, requests, failures = [], [], []
    page.on('pageerror', lambda e: errors.append(str(e)))
    bad = 'home.js' if slug == 'home' else 'links-1.json' if slug == 'furnitura' else 'products.json'
    def route(r):
        u = r.request.url
        if u == url:
            return r.fulfill(body=html,content_type='text/html;charset=utf-8')
        match = re.fullmatch(r'https://(?:cdn\.jsdelivr\.net/gh/|raw\.githubusercontent\.com/)sanek2012606-arch/tlock-catalog[@/][a-f0-9]{40}/(.+)',u)
        if not match:
            return r.abort()
        rel = match[1]
        f = (root / rel).resolve()
        if not f.is_relative_to(root) or not f.is_file():
            return r.abort()
        requests.append(rel)
        if rel.endswith(bad) and len(failures)<3:
            failures.append(u)
            if len(failures) == 1:
                return r.fulfill(status=429,headers={**status,'Retry-After':'1'},body='wait')
            if len(failures) == 2:
                return r.fulfill(status=503,headers=status,body='unavailable')
            return r.fulfill(status=200,headers=status,body='window.invalid=true')
        return r.fulfill(path=f,content_type=mimetypes.guess_type(f.name)[0] or 'application/octet-stream',headers=status)
    page.context.route('**/*',route)
    try:
        page.goto(url,wait_until='domcontentloaded')
        retry = page.locator('[data-mdp-status] button')
        retry.wait_for()
        assert len(failures)==3 and 'raw.githubusercontent.com' in failures[1]
        assert page.locator('#mdp-global-footer-root').count()==1
        assert page.locator('#mdp-global-header-root').count()==1
        assert page.locator('h1').count()==1 and not page.locator('.mdp-first').count()
        page.evaluate("window.originalTitle=document.querySelector('h1')")
        retry.evaluate('(btn)=>{btn.click();btn.click()}')
        page.wait_for_function(ready)
        assert page.evaluate("window.originalTitle===document.querySelector('h1')&&!window.invalid")
        assert sum(r.endswith(bad) for r in requests)==4
        if slug=='furnitura':
            assert sum(r.endswith('products-0.json') for r in requests)==1
        for n in range(3):
            page.wait_for_function(ready)
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
            assert page.evaluate("""['#mdp-global-footer-root','#mdp-global-header-root',
                '#mdp-floating-cart-root','h1','[data-mdp-loaded]'].every(s=>document.querySelectorAll(s).length===1)""")
            if slug!='home':
                assert page.locator('[data-mdp-shell] article').count()
            if n<2:
                page.reload(wait_until='domcontentloaded')
        assert not errors,errors[:2]
        print('PASS',slug,width,flush=True)
    finally:
        page.close()

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,
      args=['--disable-background-networking','--host-resolver-rules=MAP * ~NOTFOUND'])
    for slug in pages:
        for w in [390,1366]:
            run(browser,slug,w)
    browser.close()
