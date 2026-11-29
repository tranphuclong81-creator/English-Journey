from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':420,'height':900})
    errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///home/claude/wx/index.html')
    pg.click('[data-k=go]')
    def shot(n): pg.locator('.wxg [data-k=stage]').screenshot(path=n)
    def nxt(): pg.click('[data-k=next]'); pg.wait_for_timeout(300)
    # step1
    pg.click('[data-k=ctl] button'); pg.wait_for_timeout(5200); shot('b1.png'); nxt()
    # step2
    pg.click('[data-k=ctl] button'); pg.wait_for_timeout(1200); shot('b2a.png'); pg.wait_for_timeout(1500); shot('b2b.png'); pg.wait_for_timeout(2200); shot('b2c.png'); nxt()
    # step3
    pg.click('[data-k=ctl] button'); pg.wait_for_timeout(1000); shot('b3a.png'); pg.wait_for_timeout(3500); shot('b3b.png'); nxt()
    # step4 quiz
    for q,idx in enumerate([0,1,2]):
        pg.locator('[data-k=ctl] .opts .btn').nth(idx).click(); pg.wait_for_timeout(1100)
        shot('b4_%d.png'%q)
    pg.wait_for_timeout(500); nxt()
    pg.click('[data-k=ctl] button'); pg.wait_for_timeout(1500); shot('b5a.png'); pg.wait_for_timeout(3000); shot('b5b.png'); nxt()
    pg.click('[data-k=ctl] button'); pg.wait_for_timeout(1500); shot('b6a.png'); pg.wait_for_timeout(2500); shot('b6b.png'); nxt()
    for i in range(3):
        pg.locator('[data-k=ctl] .cards .btn').nth(i).click(); pg.wait_for_timeout(900); shot('b7_%d.png'%i)
    pg.wait_for_timeout(2000); nxt()
    order=['INCOMING INFORMATION','ANALYSIS & FORECASTING','PREPARING THE BROADCAST','📺 BROADCAST']
    for o in order:
        pg.locator('[data-k=ctl] .cards .btn', has_text=o).click(); pg.wait_for_timeout(300)
    pg.wait_for_timeout(1500); shot('b8.png'); pg.screenshot(path='b8full.png',full_page=True); nxt()
    pg.wait_for_timeout(300); pg.click('[data-k=towrite]'); pg.wait_for_timeout(500); pg.screenshot(path='bfin.png',full_page=True)
    print(errs)
    b.close()
