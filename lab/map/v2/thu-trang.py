import sys; from playwright.sync_api import sync_playwright
TH=open('/tmp/p3d/node_modules/three/build/three.min.js').read()
with sync_playwright() as pw:
    b=pw.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    for n,(w,h) in enumerate([(1600,860),(390,800)]):
        p=b.new_page(viewport={'width':w,'height':h}); er=[]; p.on('pageerror',lambda e:er.append(str(e)[:200])); p.on('console',lambda m:m.type=='error' and er.append(m.text[:200])); p.route('**/three.min.js',lambda r:r.fulfill(body=TH,content_type='text/javascript')); p.goto('file:///home/claude/pub/map-mau.html?s=12'); p.wait_for_timeout(1500)
        def sh(t): p.wait_for_timeout(500); p.evaluate("()=>MAP3.dbg.khung()"); p.wait_for_timeout(200); p.screenshot(path=f'/tmp/gate/mb_{n}_{t}.jpg',type='jpeg',quality=84)
        T=lambda:p.evaluate("()=>document.documentElement.scrollWidth>innerWidth"); sh('1a'); tr=[T()]
        print(p.evaluate("""()=>{let thieu=0,tong=0,ko=0;for(let s=1;s<120;s++){const a=TOWN.dau(s),z=TOWN.ve(a,s+7),B=TOWN.mau(a,z,'now','X','town');const q=TOWN.hinhDung(a,z,TOWN.bai(B.join('\\n\\n'),a,z,'now'));if(JSON.stringify(q)!==JSON.stringify(z))ko++}return 'bài không đủ để vẽ ra đúng map: '+ko+'/119'}"""))
        p.locator('button',has_text='Soát map').click(); print(p.inner_text('.doc .bao')); p.locator('button',has_text='Soát map').click(); p.wait_for_timeout(500); print(p.inner_text('.doc .bao'),'|',p.inner_text('.bm mark') if p.locator('.bm mark').count() else '-'); sh('1b')
        # mỗi chỗ đổi đều chỉ được câu
        hit=p.evaluate("""()=>{const r=MAP3.cv.getBoundingClientRect(),o={};for(let x=10;x<r.width;x+=10)for(let y=60;y<r.height;y+=10){const h=MAP3.dbg.tim({clientX:r.left+x,clientY:r.top+y});if(h)(o[h.k]=o[h.k]||[]).push([x,y])}const q={};for(const k in o)q[k]=o[k][o[k].length>>1];return q}""")
        Z=p.evaluate("()=>({z:MB.S.d.z,a:MB.S.d.a,n:Object.fromEntries(Object.entries(TOWN.T).map(([k,v])=>[k,v.n]))})")
        for step in range(12):
            k=p.evaluate("()=>{const d=MB.S.d;return TOWN.PK.concat('road','br').find(k=>JSON.stringify((d.m.p[k]||(k.length>2||k==='br'?d.m[k]:null))||null)!==JSON.stringify((d.z.p[k]||(k.length>2||k==='br'?d.z[k]:null))||null))||''}")
            if not k: break
            p.evaluate("()=>scrollTo(0,0)"); bx=p.locator('.cv').bounding_box(); p.mouse.click(bx['x']+hit[k][0],bx['y']+hit[k][1]); p.wait_for_timeout(150)
            if step==0: sh('1c')
            z=Z['z']['p'].get(k); a=Z['a']['p'].get(k)
            lab='Kéo dài' if k=='road' else 'thứ hai' if k=='br' else None if z is None else 'Mở rộng' if a and a['t']==z['t'] else Z['n'][z['t']]
            q=p.locator('.pal .ds button',has_text=lab) if lab else p.locator('.pal .ds .d'); q.first.click(); print(k,lab,end='; ')
        p.evaluate("()=>{const x=document.querySelector('.dg');x&&x.click()}"); p.locator('button',has_text='Soát map').click(); p.wait_for_timeout(300); print(p.inner_text('.doc .bao'),p.locator('mark.dt').count()); sh('1d'); tr.append(T())
        p.get_by_text('Giờ tự viết').click(); sh('2a'); tr.append(T()); p.locator('button',has_text='Sang viết bài').click(); sh('3a'); tr.append(T())
        M=p.evaluate("()=>TOWN.mau(MB.S.a,MB.S.c,'now','X','village')"); p.fill('textarea','\n\n'.join(M)); p.wait_for_timeout(900); print(p.locator('.dem').all_inner_texts()); p.get_by_text('Soát bài').click(); sh('3d'); tr.append(T()); print('tràn',tr,er); p.close()
