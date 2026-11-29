from playwright.sync_api import sync_playwright
errs=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':520,'height':1000},device_scale_factor=1)
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///home/claude/heart/index.html'); pg.wait_for_timeout(3500)
    pg.locator('#scene').screenshot(path='a.png')
    pg.check('#annSim'); pg.wait_for_timeout(500); pg.locator('#scene').screenshot(path='b.png')
    for d in ('back','right'):
        pg.click(f'[data-d={d}]'); pg.wait_for_timeout(300); pg.locator('#cv').screenshot(path=f'd_{d}.png')
    pg.click('[data-d=front]'); pg.locator('.card').nth(2).screenshot(path='c.png')
    pg.click('#replay'); pg.wait_for_timeout(900); pg.locator('#scene').screenshot(path='e.png')
    b.close()
print(errs)
