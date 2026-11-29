from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':420,'height':900})
    errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
    pg.goto('file:///home/claude/wx/index.html')
    pg.wait_for_timeout(500)
    pg.screenshot(path='w0.png',full_page=True)
    pg.click('[data-k=go]')
    pg.wait_for_timeout(300)
    def shot(n): pg.locator('.wxg [data-k=stage]').screenshot(path=n)
    shot('a0.png')
    # step1
    pg.click('[data-k=ctl] button'); pg.wait_for_timeout(1500); shot('a1.png'); pg.wait_for_timeout(2600); shot('a2.png')
    pg.wait_for_timeout(800); pg.screenshot(path='a3.png',full_page=True)
    print(errs)
    b.close()
