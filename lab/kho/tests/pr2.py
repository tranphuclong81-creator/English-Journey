import sys,json
sys.path.insert(0,'/tmp/kho'); from srv import start
from playwright.sync_api import sync_playwright
v,U=start(); seed=open('/tmp/mock/seed.json').read(); mock=open('/tmp/mock/mock.js').read(); ME='u_3NyhzZWpMuu9op6E7onSOg'
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'])
    for n,(W,H) in enumerate(((1280,860),(390,844))):
        c=b.new_context(viewport={'width':W,'height':H},has_touch=W<600,is_mobile=W<600); pg=c.new_page(); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:300]))
        pg.add_init_script("window.__SEED="+seed+";window.__ME='"+ME+"';window.__OWNER=false;\n"+mock); pg.goto(U+'/index.html#practice'); pg.wait_for_timeout(6500); pg.evaluate("document.querySelectorAll('.wu-ov,.nm-modal').forEach(m=>m.remove())")
        pg.evaluate("document.querySelector('.kho-card').scrollIntoView({block:'start'});window.scrollBy(0,-90)"); pg.wait_for_timeout(900); pg.screenshot(path=f'/tmp/kho/pr{n}.png'); pg.evaluate("I8_KHO.list('G')"); pg.wait_for_timeout(1200); pg.evaluate("(()=>{const x=document.querySelector('.kho-ov');const s=[x,...x.querySelectorAll('*')].find(e=>e.scrollHeight>e.clientHeight+40&&/auto|scroll/.test(getComputedStyle(e).overflowY));if(s)s.scrollTop=9999})()"); pg.wait_for_timeout(500); pg.screenshot(path=f'/tmp/kho/pg{n}.png'); print(W,er[:4]); c.close()
    b.close()
