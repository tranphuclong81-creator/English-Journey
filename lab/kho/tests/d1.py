import sys,json,time
sys.path.insert(0,'/tmp/kho'); from srv import start
from playwright.sync_api import sync_playwright
v,U=start(); seed=open('/tmp/mock/seed.json').read(); mock=open('/tmp/mock/mock.js').read(); ME='u_3NyhzZWpMuu9op6E7onSOg'
W,H=[int(x) for x in (sys.argv[1] if len(sys.argv)>1 else '1280x760').split('x')]; tag=sys.argv[2] if len(sys.argv)>2 else 'd'; ID=sys.argv[3] if len(sys.argv)>3 else 'D01'
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); c=b.new_context(viewport={'width':W,'height':H},has_touch=W<600,is_mobile=W<600); pg=c.new_page(); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:400])); pg.on('console',lambda m:m.type=='error' and 'ERR_' not in m.text and '404' not in m.text and er.append(m.text[:300]))
    pg.route('**/three.min.js',lambda r:r.fulfill(path='/tmp/p3d/node_modules/three/build/three.min.js',content_type='text/javascript'))
    pg.add_init_script("window.__SEED="+seed+";window.__ME='"+ME+"';window.__OWNER=false;\n"+mock); pg.goto(U+'/index.html#practice'); pg.wait_for_timeout(5000)
    S=lambda n: pg.screenshot(path=f'/tmp/kho/du_{tag}{n}.png',timeout=60000)
    J=lambda js: pg.evaluate("()=>{const r=document.getElementById('c3dHost').shadowRoot;return ("+js+")}")
    t0=time.time(); pg.evaluate("i=>I8_KHO.open(i)",ID); pg.wait_for_function("()=>{const h=document.getElementById('c3dHost');return h&&h.shadowRoot.getElementById('fmu')&&!h.shadowRoot.getElementById('fmu').hidden&&/Watch/.test(h.shadowRoot.getElementById('fmu').textContent)}",timeout=120000); print('mở phim sau',round(time.time()-t0,1),'s',er[:3]); pg.wait_for_timeout(2500); S(0)
    clk=lambda t: J(f"(()=>{{const b=[...r.querySelectorAll('.fmu button')].find(x=>x.textContent.includes({json.dumps(t)}));if(!b)return 'KHÔNG CÓ '+{json.dumps(t)};b.click();return b.textContent}})()")
    print(clk('Watch the film')); pg.wait_for_timeout(9000); S(1); print('phụ đề',J("r.querySelector('.fms').innerText"))
    print(clk('Choose a role')); pg.wait_for_timeout(2500); S(2)
    print(J("(()=>{r.querySelectorAll('.fmc button')[0].click();return 'chọn vai 1'})()")); pg.wait_for_timeout(6000); S(3); print(J("r.querySelector('.fmp').innerText.replace(/\\n/g,' | ')"))
    print(clk('My turn')); pg.wait_for_timeout(2200); S(4); pg.wait_for_timeout(2500); print(J("r.querySelector('.fmp').innerText.replace(/\\n/g,' | ')")); print(clk('Next line')); pg.wait_for_timeout(1500); S(5); pg.wait_for_timeout(5500); print(J("r.querySelector('.fmp').innerText.replace(/\\n/g,' | ')"))
    for i in range(3): print(clk('Next line')); pg.wait_for_timeout(700)
    print(clk('Ready to film')); pg.wait_for_timeout(1500); S(6); print(clk('Action!')); pg.wait_for_timeout(1200); S(7); pg.wait_for_timeout(8500); S(8); print('đang quay:',J("r.querySelector('.fmp').innerText.replace(/\\n/g,' | ')"))
    try: pg.wait_for_function("()=>/Which lines/.test(document.getElementById('c3dHost').shadowRoot.getElementById('fmu').textContent)",timeout=150000)
    except Exception as e: print('hết giờ',str(e)[:100])
    pg.wait_for_timeout(1200); S(9); pg.evaluate("window.__aw=[];addEventListener('i8:award',e=>__aw.push(e.detail.code+' +'+e.detail.xp))"); print(J("(()=>{const b=[...r.querySelectorAll('.fmr button')];b.forEach(x=>x.click());return b.length})()")); pg.wait_for_timeout(300); print(clk('Done')); pg.wait_for_timeout(1500); S('a'); print('kết quả',J("r.querySelector('.fmp').innerText.replace(/\\n/g,' | ')"),pg.evaluate("__aw"))
    J("r.querySelector('.fmt button:last-child').click()"); pg.wait_for_timeout(2500); print('sau khi đóng:',pg.evaluate("[location.hash,document.documentElement.className]")); S('b'); print('lỗi',er[:8]); b.close()
