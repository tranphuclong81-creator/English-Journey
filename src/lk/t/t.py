from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':900,'height':900});errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///home/claude/lk/t/m.html')
    print(pg.locator('.lp-book').count(), pg.locator('.lp-book').inner_text())
    pg.click('.lp-book'); pg.click('[data-a=ph]')
    pg.screenshot(path='t/a.png')
    pg.click('.lp-opt >> nth=0'); pg.wait_for_selector('.lp-next')
    pg.screenshot(path='t/b.png',full_page=True)
    pg.click('.lp-next'); pg.click('[data-a=exit]'); pg.click('[data-a=se]')
    n=0
    for i in range(23):
        pg.click('.lp-opt >> nth=1'); pg.click('.lp-next'); n+=1
    print(pg.locator('.lp-big').inner_text(), errs)
    pg.click('[data-a=menu]'); pg.click('[data-a=back]')
    print(pg.locator('.bk').first.is_visible())
    b.close()
