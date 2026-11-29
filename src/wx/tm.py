from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':420,'height':900});errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///home/claude/wx/mock.html')
    pg.click('#prSkW');pg.wait_for_timeout(800)
    print('W visible',pg.is_visible('#practiceHostW'),'R',pg.is_visible('#practiceHost'),'L',pg.is_visible('#practiceHostL'))
    pg.screenshot(path='m1.png')
    pg.click('.pr-sk[data-sk=r]');pg.wait_for_timeout(100)
    print('after R: W',pg.is_visible('#practiceHostW'),'R',pg.is_visible('#practiceHost'),'Wbtn on',pg.eval_on_selector('#prSkW','e=>e.classList.contains("on")'))
    pg.click('#prSkW');print('again W',pg.is_visible('#practiceHostW'),pg.is_visible('#practiceHost'))
    print(errs)
