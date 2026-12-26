from playwright.sync_api import sync_playwright
M={}
with sync_playwright() as pw:
    b=pw.chromium.launch()
    for n,(w,h) in enumerate([(1200,820),(390,800)]):
        p=b.new_page(viewport={'width':w,'height':h}); er=[]; p.on('pageerror',lambda e:er.append(str(e))); p.on('console',lambda m:m.type=='error' and er.append(m.text)); p.goto('file:///home/claude/pub/map-mau.html'); p.wait_for_timeout(300)
        sh=lambda t:p.screenshot(path=f'/tmp/gate/mp_{n}_{t}.jpg',type='jpeg',quality=82); tr=lambda:p.evaluate("()=>document.documentElement.scrollWidth>innerWidth"); T=[tr()]
        p.locator('.hit[aria-label=church]').click(position={'x':10,'y':10}); print(p.inner_text('.bao'))
        for k in ['Trees','Farmland','Main road','Shops','School','Old mill','Playground']: p.locator(f'.hit[aria-label="{k}"]').click()
        sh(1); p.click('.r .b'); 
        for i in range(7):
            p.wait_for_timeout(2300 if i in(0,3) else 100)
            if i==0: sh('2a')
            A=['were cut down','was converted into','was extended','were replaced by','was enlarged','was demolished','was built'][i]; p.locator('.op button',has_text=A).filter(has_text=__import__('re').compile('^'+A+'$')).click()
            if i==0: sh('2b')
            p.click('.r .b')
        T.append(tr())
        for i,s in enumerate(['The old mill demolished.','The trees were cut down.','The trees in the north-west were cut down to make way for a car park.','The farmland was turned into a housing estate.','The main road was extended to the east.','The shops were replaced by a supermarket.','A playground was built.','A playground was built to the south of the river.','The school in the west was enlarged.','The old mill was demolished.']):
            p.fill('textarea',s); p.keyboard.press('Enter'); p.wait_for_timeout(900 if i in(0,1,5) else 60)
            if n==0: print(' ',s,'=>',p.inner_text('.bao'))
            if i in(0,1,5): sh(f'3{i}')
        T.append(tr()); p.click('.cu .b')
        p.locator('.op button',has_text='many changes').click(); p.locator('.op button',has_text='built-up').click()
        for k,g in [('Shops',1),('Trees',0),('Farmland',0),('Main road',0),('Shops',1),('School',1),('Old mill',1),('Playground',1)]:
            if p.locator('.th button:not(.d)',has_text=k).count(): p.locator('.th button:not(.d)',has_text=k).first.click(); p.locator('.nh>div').nth(g).click(position={'x':5,'y':5})
        sh(4); T.append(tr()); p.locator('#b>.r .b').click(); p.get_by_text('Lấy các câu').click(); p.get_by_text('Soát bài').click(); p.evaluate("()=>scrollTo(0,9999)"); sh('5a'); print(p.inner_text('.ds'))
        p.get_by_text('Xem bài mẫu').click(); mau='\n\n'.join(p.locator('.bm p').all_inner_texts()); p.fill('textarea',mau); p.get_by_text('Soát bài').click(); print(p.inner_text('.ds')); p.wait_for_timeout(500); sh('5b'); T.append(tr()); print('tràn',T,er, p.evaluate("()=>Object.keys(MAP_S.xg).length")); p.close()
