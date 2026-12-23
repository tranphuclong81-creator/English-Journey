import sys,json
sys.path.insert(0,'/tmp/kho'); from srv import start
from playwright.sync_api import sync_playwright
v,U=start(); seed=open('/tmp/mock/seed.json').read(); mock=open('/tmp/mock/mock.js').read(); ME='u_3NyhzZWpMuu9op6E7onSOg'
W,H=(int(x) for x in (sys.argv[1] if len(sys.argv)>1 else '1280x820').split('x')); tag=sys.argv[2] if len(sys.argv)>2 else 'd'
FT="window.__dt=0;{const d0=Date.now.bind(Date),D0=Date;Date.now=()=>d0()+window.__dt;}"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']); pg=b.new_page(viewport={'width':W,'height':H},has_touch=W<600,is_mobile=W<600,device_scale_factor=2 if W<600 else 1); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:300])); pg.on('console',lambda m:m.type=='error' and 'ERR_' not in m.text and '404' not in m.text and er.append(m.text[:200]))
    pg.add_init_script(FT+"window.__SEED="+seed+";window.__ME='"+ME+"';window.__OWNER=false;window.__AW=[];window.addEventListener('i8:award',e=>__AW.push(e.detail.code+' +'+e.detail.xp));\n"+mock); pg.goto(U+'/index.html#practice'); pg.wait_for_timeout(6500); pg.add_script_tag(path='/tmp/kho/solve.js'); pg.evaluate("document.querySelectorAll('.wu-ov,.nm-modal').forEach(m=>m.remove())")
    print('sẵn sàng',pg.evaluate("[I8_LED.ready(),I8_LED.all(),I8_LED.bal(),!!I8_KHOQ.state(),I8_KHOQ.chip()]"))
    pg.evaluate("I8_KHOQ.open()"); pg.wait_for_timeout(700); pg.screenshot(path=f'/tmp/kho/q_{tag}0.png'); pg.evaluate("I8_KHOQ.close()")
    def do(i,good,dt=60000):
        pg.evaluate("i=>I8_KHO.open(i)",i); pg.wait_for_function("i=>{const c=document.querySelector('.kho-ov .kh-code');return c&&c.textContent===i&&document.querySelector('.kho-ov .kh-go')}",arg=i,timeout=8000); pg.evaluate("t=>{window.__dt+=t}",dt); a0=pg.evaluate("__AW.length")
        pg.evaluate("async a=>{await __solve(a[0],a[1]?true:(k=>k>1));document.querySelector('.kho-ov .kh-foot .kh-go').click()}",[i,good]); pg.wait_for_timeout(900)
        if not good:
            print('  lần 1',pg.evaluate("__foot().txt")[:150]); pg.evaluate("__press('Try')"); pg.wait_for_timeout(60); pg.evaluate("async i=>{await __solve(i,true);__press('Check')}",i); pg.wait_for_timeout(900)
        print(i,pg.evaluate("__foot().txt")[:230],'|',pg.evaluate("a=>__AW.slice(a)",a0))
    do('R01',True); pg.screenshot(path=f'/tmp/kho/q_{tag}1.png'); do('R02',False); do('L01',True,3000); do('L01',True); do('L05',True); do('L02',True); pg.screenshot(path=f'/tmp/kho/q_{tag}2.png')
    pg.evaluate("I8_KHO.list('R')"); pg.wait_for_timeout(500); pg.screenshot(path=f'/tmp/kho/q_{tag}3.png'); pg.evaluate("I8_KHO.close()"); pg.wait_for_timeout(400)
    for t in ('day','week','set','skill'): pg.evaluate("t=>I8_KHOQ.open(t)",t); pg.wait_for_timeout(500); pg.screenshot(path=f'/tmp/kho/q_{tag}_{t}.png')
    print('cuối',pg.evaluate("[I8_LED.all(),I8_LED.bal(),I8_KHOQ.chip().done,I8_KHO.count()]")); print('lỗi',er[:6]); b.close()
