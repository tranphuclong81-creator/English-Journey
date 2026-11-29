from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':420,'height':900});errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///home/claude/fc/mock.html');pg.wait_for_timeout(300)
    pg.screenshot(path='a.png')
    pg.click('.fc-card');pg.wait_for_timeout(700);pg.screenshot(path='b.png')
    pg.click('text=Theo số ngày');pg.click('text=1 ngày');print(pg.inner_text('.fc-prog'))
    pg.click('text=7 ngày');print(pg.inner_text('.fc-prog'))
    pg.click('text=Tiếp');pg.click('text=Tiếp');pg.screenshot(path='c.png');print(errs)
