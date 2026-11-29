import sys
from playwright.sync_api import sync_playwright
name=sys.argv[1]; n=int(sys.argv[2])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':430,'height':900})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///home/claude/wx/index.html?'+name)
    pg.click('[data-k=go]'); pg.wait_for_timeout(300)
    pg.screenshot(path='%s_0.png'%name)
    for i in range(n):
        st=pg.locator('.wxg [data-k=stage]')
        st.screenshot(path='%s_s%d_a.png'%(name,i))
        btns=pg.locator('[data-k=ctl] button')
        if pg.locator('[data-k=ctl] .cards').count() and i<n-1 and name=='bamboo' and i==5:
            btns.nth(0).click(); pg.wait_for_timeout(500); btns.nth(1).click()
        elif i==n-1:
            break
        else:
            btns.first.click()
        pg.wait_for_timeout(1500); st.screenshot(path='%s_s%d_b.png'%(name,i))
        pg.wait_for_timeout(4200); st.screenshot(path='%s_s%d_c.png'%(name,i))
        pg.click('[data-k=next]'); pg.wait_for_timeout(300)
    print(errs)
    b.close()
