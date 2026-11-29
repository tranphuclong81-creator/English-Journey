from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':420,'height':800});errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///home/claude/fc/mock.html');pg.wait_for_timeout(800)
    print('box visible before',pg.is_visible('#fcBox'))
    pg.screenshot(path='h1.png')
    pg.click('#dhFlash');pg.wait_for_timeout(500);print('open',pg.is_visible('#fcBox'));pg.screenshot(path='h2.png')
    pg.click('.fc-x');print('closed',pg.is_visible('#fcBox'),pg.inner_text('#dhFree'),errs)
