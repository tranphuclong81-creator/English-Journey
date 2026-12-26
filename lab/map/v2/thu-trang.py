import sys; from playwright.sync_api import sync_playwright
TH=open('/tmp/p3d/node_modules/three/build/three.min.js').read()
with sync_playwright() as pw:
    b=pw.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    for n,(w,h) in enumerate([(1280,860),(390,800)]):
        p=b.new_page(viewport={'width':w,'height':h}); er=[]; p.on('pageerror',lambda e:er.append(str(e)[:200])); p.on('console',lambda m:m.type=='error' and er.append(m.text[:200])); p.route('**/three.min.js',lambda r:r.fulfill(body=TH,content_type='text/javascript')); p.goto('file:///home/claude/pub/map-mau.html?s=12'); p.wait_for_timeout(1500)
        def sh(t): p.wait_for_timeout(500); p.evaluate("()=>MAP3.dbg.khung()"); p.wait_for_timeout(200); p.screenshot(path=f'/tmp/gate/mb_{n}_{t}.jpg',type='jpeg',quality=84)
        T=lambda:p.evaluate("()=>document.documentElement.scrollWidth>innerWidth"); sh('1a'); tr=[T()]
        # bấm thật lên từng khu
        hit=p.evaluate("""()=>{const r=MAP3.cv.getBoundingClientRect(),o={};for(let x=10;x<r.width;x+=12)for(let y=60;y<r.height;y+=12){const h=MAP3.dbg.tim({clientX:r.left+x,clientY:r.top+y});if(h)(o[h.k]=o[h.k]||[]).push([x,y])}const q={};for(const k in o)q[k]=o[k][o[k].length>>1];return q}"""); print('khu bấm được',sorted(hit))
        bx=p.locator('.cv').bounding_box()
        for k,t in [('nw','Car park'),('n','Hotel'),('road','Kéo dài'),('sw','Park')]:
            if k in hit: p.mouse.click(bx['x']+hit[k][0],bx['y']+hit[k][1]); p.wait_for_timeout(100); q=p.locator('.pal .ds button',has_text=t); print(k,p.inner_text('.pal h3'),q.count()); q.count() and q.first.click()
        sh('1b'); tr.append(T()); print(p.locator('.r p').last.inner_text()); p.get_by_text('Web vẽ giúp').click(); p.evaluate("()=>{MB.S.c=TOWN.ve(MB.S.a,5);MB.di(0)}"); sh('1c')
        p.get_by_text('Xong, nhìn hai map').click(); sh('2a'); tr.append(T())
        p.fill('textarea','Overall, there were many changes.'); p.get_by_text('Xem overview').click(); print(p.inner_text('.the .bao')); p.fill('textarea','Overall, the village became much more built-up, as trees and farmland gave way to housing and commercial buildings, while the church remained unchanged.'); p.get_by_text('Xem overview').click(); print(p.inner_text('.the .bao')); sh('2b')
        p.get_by_text('Sang viết bài').click(); sh('3a'); tr.append(T())
        M=p.evaluate("()=>TOWN.mau(MB.S.a,MB.S.c,'now','X','village')"); p.fill('textarea','\n\n'.join(M[:3])+'\n\nThe school were enlarged. A hospital built in the west.'); p.wait_for_timeout(900); sh('3b'); p.get_by_text('Soát bài').click(); p.wait_for_timeout(700); sh('3c'); print(p.inner_text('.ls')); p.fill('textarea','\n\n'.join(M)); p.wait_for_timeout(900); print(p.locator('.dem').all_inner_texts()); sh('3d'); tr.append(T()); print('tràn',tr,er); p.close()
