from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':420,'height':900})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
    pg.goto('file:///home/claude/game/index.html')
    pg.click('#btnStart');pg.wait_for_timeout(300)
    # wrong click then right
    ids=['dig','roll','mix','cut','dry','kilnM','kilnH','cool','pack','deliv']
    pg.evaluate("document.querySelector('[data-id=dig]').dispatchEvent(new MouseEvent('click',{bubbles:true}))")
    pg.screenshot(path='s1.png',full_page=True)
    # play through using internal cur by reading roundTxt: brute force clicking all until correct
    for r in range(10):
        for i in ids:
            if pg.is_visible('#btnNext') : break
            pg.evaluate("(i)=>document.querySelector('[data-id='+i+']').dispatchEvent(new MouseEvent('click',{bubbles:true}))",i)
        if r==3: pg.screenshot(path='s2.png',full_page=True)
        pg.click('#btnNext')
    pg.wait_for_timeout(300)
    pg.screenshot(path='s3.png',full_page=True)
    print(pg.inner_text('#endScore'),errs)
    b.close()
