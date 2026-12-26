"""Offline T972 link timing contract. Does not grant, store or transmit consent."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

boot = Path(__file__).resolve().parents[1] / 'resilient/boot.js'
bind = """() => document.querySelectorAll('a[href="#opencookiebanner"]').forEach(el=>{
  el.addEventListener('click',e=>{
    e.preventDefault();
    window.opens=(window.opens||0)+1;
    document.querySelector('.t972__banner').classList.add('t972__banner_show');
  });
})"""
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None)
    for timing in ('early', 'normal', 'late'):
        page=browser.new_page(service_workers='block')
        page.route('**/*',lambda route:route.abort())
        page.set_content('<section class="t972"><div class="t972__banner"></div></section>')
        page.add_script_tag(path=boot)
        page.add_script_tag(path=boot)
        if timing=='late':
            page.evaluate(bind)
        page.evaluate("""() => document.body.insertAdjacentHTML('beforeend','<a id="settings" href="#opencookiebanner">Cookie</a>')""")
        if timing=='normal':
            page.evaluate(bind)
        assert not page.evaluate('window.opens')
        page.locator('#settings').click()
        if timing=='early':
            page.wait_for_timeout(520)
            page.evaluate(bind)
        page.wait_for_selector('.t972__banner_show',state='attached',timeout=2000)
        page.wait_for_timeout(300)
        assert page.evaluate('window.opens===1 && !location.hash && !window.ym')
        print('PASS',timing)
        page.close()
    browser.close()
