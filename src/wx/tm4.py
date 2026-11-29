from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files'])
    pg=b.new_page(viewport={'width':420,'height':1000});errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///home/claude/wx/mock2.html')
    pg.click('#prSkW');pg.screenshot(path='o1.png')
    pg.click('text=Nhà máy gạch');pg.wait_for_timeout(800)
    fr=pg.frame_locator('iframe');fr.locator('#btnGo').click();pg.wait_for_timeout(600);pg.screenshot(path='o2.png')
    pg.click('text=Danh sách bài Writing');pg.click('text=Dự báo thời tiết');pg.wait_for_timeout(500);pg.screenshot(path='o3.png')
    print(errs)
