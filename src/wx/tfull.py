import sys
from playwright.sync_api import sync_playwright
name=sys.argv[1]
orders={'rain':['Winds approach the coast','Winds pushed upwards','Air rises and cools','Clouds form','Rain falls','Dry air crosses the mountains','Dry winds reach inland'],
 'bamboo':['Plant (spring)','Harvest (autumn)','Cut into strips','Crush the strips','Filter the pulp','Soften the fibres','Spin into yarn','Weave into fabric','Finished clothes'],
 'weather':[]}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':430,'height':900}); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///home/claude/wx/index.html?'+name)
    pg.screenshot(path=name+'_intro.png',full_page=True)
    pg.click('[data-k=go]'); pg.wait_for_timeout(200)
    n=pg.evaluate("document.querySelectorAll('.wxg .dot').length")
    for i in range(n):
        if pg.locator('[data-k=ctl] .cards').count()==0 or pg.locator('[data-k=ctl] .cards .btn').count()==0 or i<n-1:
            cards=pg.locator('[data-k=ctl] .cards .btn')
            if cards.count()>0 and i<n-1:
                for k in range(cards.count()):
                    cards.nth(k).click(); pg.wait_for_timeout(200)
                pg.wait_for_timeout(3800)
            elif cards.count()==0:
                if pg.locator('[data-k=ctl] .opts').count():
                    for qi in range(3):
                        pg.locator('[data-k=ctl] .opts .btn').nth(qi).click(); pg.wait_for_timeout(1100)
                    pg.wait_for_timeout(600)
                else:
                    pg.locator('[data-k=ctl] button').first.click(); pg.wait_for_timeout(6000)
        if i==n-1:
            for o in orders[name] if orders[name] else ['INCOMING INFORMATION','ANALYSIS & FORECASTING','PREPARING THE BROADCAST','📺 BROADCAST']:
                pg.locator('[data-k=ctl] .cards .btn',has_text=o).click(); pg.wait_for_timeout(250)
            pg.wait_for_timeout(1600)
        if i==n-2: pg.screenshot(path=name+'_last.png')
        pg.click('[data-k=next]'); pg.wait_for_timeout(250)
    pg.screenshot(path=name+'_fin.png',full_page=True)
    pg.click('[data-k=towrite]'); pg.wait_for_timeout(500)
    pg.fill('[data-k=ta]','hello world '*3)
    pg.screenshot(path=name+'_write.png',full_page=True)
    print(name,n,errs, pg.inner_text('[data-k=wc]'))
    b.close()
