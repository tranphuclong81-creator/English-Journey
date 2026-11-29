from playwright.sync_api import sync_playwright
errs=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':420,'height':900})
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
    pg.goto('file:///home/claude/game/index.html')
    pg.click('#btnGo'); pg.wait_for_timeout(300)
    def shot(n): pg.locator('#stage').screenshot(path=f's{n}.png')
    def nxt(n):
        pg.wait_for_function("!document.getElementById('btnNext').disabled",timeout=15000)
        shot(n); pg.click('#btnNext'); pg.wait_for_timeout(300)
    # 1
    for i in range(3):
        pg.click('#ctl button'); pg.wait_for_timeout(2900)
        if i==0: shot('1a')
    nxt(1)
    # 2
    pg.click('#ctl button'); pg.wait_for_timeout(3500); shot('2a'); nxt(2)
    # 3
    btns=pg.locator('#ctl button'); btns.nth(0).click(); pg.wait_for_timeout(1200); btns.nth(1).click(); pg.wait_for_timeout(1200); shot('3a'); nxt(3)
    # 4
    pg.locator('#ctl button').nth(0).click(); pg.wait_for_timeout(1500); shot('4a'); nxt(4)
    # 5
    pg.evaluate("var s=document.querySelector('#ctl input');s.value=30;s.dispatchEvent(new Event('input'))"); nxt(5)
    # 6,7 kiln
    for n,t in((6,500),(7,1000)):
        pg.evaluate(f"var s=document.querySelector('#ctl input');s.value={t};s.dispatchEvent(new Event('input'))")
        pg.click('#ctl button'); pg.wait_for_timeout(2900); nxt(n)
    # 8
    pg.evaluate("var s=document.querySelector('#ctl input');s.value=50;s.dispatchEvent(new Event('input'))"); nxt(8)
    # 9
    for i in range(4): pg.locator('#ctl button').first.click(); pg.wait_for_timeout(200)
    pg.locator('#ctl button').nth(1).click(); pg.wait_for_timeout(1000); nxt(9)
    # 10
    pg.click('#ctl button'); pg.wait_for_timeout(3200); shot(10)
    pg.click('#btnNext'); pg.wait_for_timeout(300)
    print('fin visible',pg.is_visible('#fin'))
    b.close()
print('ERR',errs)
