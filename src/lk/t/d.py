from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page()
    pg.on('pageerror',lambda e:print('ERR',e));pg.on('console',lambda m:print('C',m.text))
    pg.goto('file:///home/claude/lk/t/m.html');pg.wait_for_timeout(500)
    print(pg.evaluate("document.getElementById('practiceHostL').innerHTML"))
    b.close()
