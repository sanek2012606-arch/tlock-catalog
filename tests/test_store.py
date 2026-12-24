"""Run from a checkout with Playwright + Chromium: python tests/test_store.py
Use STORE_SHELLS=/path/to/tilda/html to replay exported page shells offline.
Set CHECK_CHATS=1 for the complete catalog chat sweep.
Otherwise only the 10 public page documents are requested. Third party scripts,
statistics, images, and outbound navigation are blocked. No messages are sent.
"""
import os
from pathlib import Path
import re
from urllib.parse import urlparse
from urllib.request import urlopen
from playwright.sync_api import sync_playwright
from order import run, CASES
from vfd_variants import run_variants

ROOT = Path(__file__).resolve().parents[1]
SITE = 'https://magazin-dveri-i-pola.ru/'
BASE = 'https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@'
PIN = '0' * 40
LOCAL = BASE + PIN + '/catalogs/'

def shell(slug):
    directory = os.getenv('STORE_SHELLS')
    if directory:
        raw = (Path(directory) / (slug + '.html')).read_text(encoding='utf-8')
    else:
        with urlopen(SITE + slug, timeout=30) as response:
            raw = response.read().decode('utf-8')
    path = 'entrance-shared' if slug in ('vhodnye-dveri','vh-utdoors','cmdoors','vandraft') else slug
    # Keep the actual Tilda header, footer, MDPCart and containers. Replace only the catalog entry.
    replacement = '<script defer src="' + LOCAL + path + '/catalog.js"></script>'
    result, count = re.subn(r'<script\b(?:(?!</script>).)*?tlock-catalog@[a-f0-9]+/catalogs/[^"<>]+/catalog\.js"[^>]*></script>',
                            lambda _: replacement, raw, flags=re.DOTALL)
    assert count == 1, (slug, count)
    return result

def route(request, shells):
    u = request.request.url
    if u in shells:
        return request.fulfill(body=shells[u], content_type='text/html;charset=utf-8')
    if u.startswith(BASE) and u.endswith('/store-kit/cart.js'):
        return request.fulfill(path=ROOT / 'store-kit' / 'cart.js')
    if u.startswith(LOCAL):
        file = (ROOT / 'catalogs' / urlparse(u[len(LOCAL):]).path).resolve()
        if file.is_relative_to((ROOT / 'catalogs').resolve()) and file.is_file():
            return request.fulfill(path=file, headers={'Access-Control-Allow-Origin': '*'})
    return request.abort()

def test_store():
    shells = {SITE + slug: shell(slug) for slug, _, _ in CASES}
    with sync_playwright() as pp:
        browser = pp.chromium.launch(executable_path=os.getenv('CHROMIUM') or None)
        for width, height in [(360,800),(390,844),(768,1024),(1366,800)]:
            page = browser.new_page(viewport=dict(width=width,height=height), reduced_motion='reduce',
                                    has_touch=width<800, is_mobile=width<800, service_workers='block')
            page.route('**/*',lambda r:route(r,shells))
            page.set_default_timeout(10000)
            assert run(page,width) == 30_481_149
            page.close()
            # A separate storage context keeps the control order and estimate independent.
            variants = browser.new_page(viewport=dict(width=width,height=height), reduced_motion='reduce',
                                        has_touch=width<800, is_mobile=width<800, service_workers='block')
            variants.route('**/*',lambda r:route(r,shells))
            variants.set_default_timeout(12000)
            run_variants(variants, width)
            variants.close()
        if os.getenv('CHECK_CHATS') == '1':
            check = Path(__file__).with_name('card-chats.js').read_text(encoding='utf-8')
            page = browser.new_page(viewport=dict(width=1366,height=800), reduced_motion='reduce')
            page.route('**/*',lambda r:route(r,shells))
            for slug, _, _ in CASES:
                page.goto(SITE + slug, wait_until='domcontentloaded')
                page.locator('article button[title="Написать"]').first.wait_for()
                result = page.evaluate(check, dict(slug=slug, all=True))
                assert result['total'] == result['unique'] == result['drafts'] > 0
                assert not result['errors'], result['errors'][:3]
                print('Chat',slug,result['total'],flush=True)
            page.close()
        browser.close()

if __name__ == '__main__':
    test_store()
