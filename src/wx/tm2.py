from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':420,'height':1100});errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///home/claude/wx/mock.html')
    pg.click('#prSkW');pg.screenshot(path='n1.png')
    pg.click('text=Vào học');pg.wait_for_timeout(600);pg.screenshot(path='n2.png',full_page=True)
    pg.click('text=Bắt đầu chơi');pg.wait_for_timeout(500)
    pg.click('text=Danh sách bài Writing');print(pg.is_visible('text=Chọn bài Writing'),errs)
