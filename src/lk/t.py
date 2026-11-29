from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':420,'height':900});errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///home/claude/lk/m.html')
    pg.click('.lk-w >> nth=1'); pg.click('.lk-w >> nth=2'); pg.click('.lk-gap >> nth=2')
    pg.click('[data-a=check]'); pg.wait_for_timeout(200)
    pg.screenshot(path='a.png',full_page=True)
    pg.click('[data-a=next]'); pg.click('.lk-tab >> nth=2'); pg.click('[data-a=check]')
    pg.screenshot(path='b.png',full_page=True)
    print(errs, pg.inner_text('.lk-sub'))
    pg.evaluate("document.getElementById('practiceHostL').hidden=true"); pg.wait_for_timeout(100)
    print(pg.is_visible('#practiceL1'))
    b.close()
