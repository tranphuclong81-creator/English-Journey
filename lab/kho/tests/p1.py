import sys,json,time
sys.path.insert(0,'/tmp/kho'); from srv import start
from playwright.sync_api import sync_playwright
v,U=start(); seed=open('/tmp/mock/seed.json').read(); mock=open('/tmp/mock/mock.js').read(); ME='u_3NyhzZWpMuu9op6E7onSOg'
W,H=[int(x) for x in (sys.argv[1] if len(sys.argv)>1 else '1280x820').split('x')]; tag=sys.argv[2] if len(sys.argv)>2 else 'd'; ID=sys.argv[3] if len(sys.argv)>3 else 'N01'; dark='dark' in sys.argv
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']); c=b.new_context(viewport={'width':W,'height':H},device_scale_factor=2 if W<600 else 1,has_touch=W<600,is_mobile=W<600); pg=c.new_page(); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:300])); pg.on('console',lambda m:m.type=='error' and 'ERR_' not in m.text and er.append(m.text[:200]))
    pg.add_init_script("window.__SEED="+seed+";window.__ME='"+ME+"';window.__OWNER=false;\n"+mock+(";document.addEventListener('DOMContentLoaded',()=>document.documentElement.classList.add('dk'))" if dark else "")); pg.goto(U+'/index.html#practice'); pg.wait_for_timeout(5000)
    if dark: pg.evaluate("document.documentElement.classList.add('dk')")
    pg.evaluate("i=>I8_KHO.open(i)",ID); pg.wait_for_selector('.pf-go'); pg.wait_for_timeout(1500); pg.screenshot(path=f'/tmp/kho/ph_{tag}0.png')
    pg.click('.pf-go'); pg.wait_for_timeout(2600); print(pg.evaluate("[document.querySelector('.pf').dataset.m,document.querySelector('.pf').dataset.say,document.querySelector('.pf-t').textContent]")); pg.wait_for_timeout(2200); print(pg.evaluate("[document.querySelector('.pf').dataset.m,document.querySelector('.pf').dataset.say,document.querySelector('.pf-t').textContent,document.querySelector('.pf-f').style.visibility]")); pg.screenshot(path=f'/tmp/kho/ph_{tag}1.png')
    pg.wait_for_timeout(9000); pg.click('.pf-ask >> nth=0'); pg.wait_for_timeout(1200); print(pg.evaluate("[document.querySelector('.pf').dataset.m,document.querySelector('.pf').dataset.say,document.querySelector('.pf-t').textContent]")); pg.screenshot(path=f'/tmp/kho/ph_{tag}2.png'); pg.wait_for_timeout(7500); print(pg.evaluate("[document.querySelector('.pf').dataset.m,document.querySelector('.pf').dataset.say,document.querySelector('.pf-t').textContent]"))
    if W<600: pg.focus('.kh-in >> nth=2'); pg.wait_for_timeout(300); pg.screenshot(path=f'/tmp/kho/ph_{tag}3.png')
    print('lỗi',er[:6]); b.close()
