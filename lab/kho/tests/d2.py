import sys,json,time
sys.path.insert(0,'/tmp/kho'); from srv import start
from playwright.sync_api import sync_playwright
v,U=start(); seed=open('/tmp/mock/seed.json').read(); mock=open('/tmp/mock/mock.js').read(); ME='u_3NyhzZWpMuu9op6E7onSOg'
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=b.new_page(viewport={'width':1280,'height':760}); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:400]))
    pg.route('**/three.min.js',lambda r:r.fulfill(path='/tmp/p3d/node_modules/three/build/three.min.js',content_type='text/javascript'))
    pg.add_init_script("window.__SEED="+seed+";window.__ME='"+ME+"';window.__OWNER=false;\n"+mock); pg.goto(U+'/index.html#practice'); pg.wait_for_timeout(4500); pg.evaluate("I8_KHO.open('D01')"); pg.wait_for_function("()=>{const h=document.getElementById('c3dHost');return h&&h.shadowRoot.getElementById('fmu')&&/Watch/.test(h.shadowRoot.getElementById('fmu').textContent)}",timeout=120000); pg.wait_for_timeout(1500)
    J=lambda js: pg.evaluate("()=>{const r=document.getElementById('c3dHost').shadowRoot;return ("+js+")}")
    J("[...r.querySelectorAll('.fmu button')].find(x=>x.textContent.includes('Choose')).click()"); pg.wait_for_timeout(800); J("r.querySelectorAll('.fmc button')[0].click()")
    for i in range(8):
        pg.wait_for_timeout(900); print(J("[r.getElementById('gl').getBoundingClientRect().y,r.getElementById('gl').width,r.getElementById('gl').height,r.getElementById('gl').style.cssText,r.getElementById('wrap').scrollTop,r.getElementById('wrap').getBoundingClientRect().y,JSON.stringify(C3D.inst.dbg.FD.dbg.fcam.view),C3D.inst.dbg.FD.dbg.mode]"))
    pg.screenshot(path='/tmp/kho/dz.png'); print(J("getComputedStyle(r.getElementById('wrap')).backgroundColor"),J("getComputedStyle(document.getElementById('c3dHost')).cssText.slice(0,60)"),er); b.close()
