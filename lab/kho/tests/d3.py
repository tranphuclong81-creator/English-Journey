import sys,json,time
sys.path.insert(0,'/tmp/kho'); from srv import start
from playwright.sync_api import sync_playwright
from PIL import Image; import io
v,U=start(); seed=open('/tmp/mock/seed.json').read(); mock=open('/tmp/mock/mock.js').read(); ME='u_3NyhzZWpMuu9op6E7onSOg'
W,H=[int(x) for x in sys.argv[1].split('x')]; ids=sys.argv[2].split(','); out=sys.argv[3]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); c=b.new_context(viewport={'width':W,'height':H},has_touch=W<600 or H<500,is_mobile=W<600 or H<500); pg=c.new_page(); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:400]))
    pg.route('**/three.min.js',lambda r:r.fulfill(path='/tmp/p3d/node_modules/three/build/three.min.js',content_type='text/javascript'))
    pg.add_init_script("window.__SEED="+seed+";window.__ME='"+ME+"';window.__OWNER=false;\n"+mock); pg.goto(U+'/index.html#practice'); pg.wait_for_timeout(4500); J=lambda js: pg.evaluate("()=>{const r=document.getElementById('c3dHost').shadowRoot,D=C3D.inst.dbg.FD.dbg;return ("+js+")}"); I=[]
    def S(): I.append(Image.open(io.BytesIO(pg.screenshot(timeout=60000))).convert('RGB'))
    clk=lambda t: J(f"(()=>{{const b=[...r.querySelectorAll('.fmu button')].find(x=>x.textContent.includes({json.dumps(t)}));if(!b)return 'KHÔNG CÓ '+{json.dumps(t)};b.click();return b.textContent}})()")
    for k,id in enumerate(ids):
        pg.evaluate("i=>I8_KHO.open(i)",id); pg.wait_for_function("()=>{const h=document.getElementById('c3dHost');return h&&h.shadowRoot.getElementById('fmu')&&!h.shadowRoot.getElementById('fmu').hidden&&/Watch/.test(h.shadowRoot.getElementById('fmu').textContent)}",timeout=120000); pg.wait_for_timeout(900); S()
        clk('Choose a role'); pg.wait_for_timeout(1200); S(); J("r.querySelectorAll('.fmc button')[%d].click()"%(k%2)); pg.wait_for_timeout(5200); S(); print(id,J("r.querySelector('.fmp').innerText.replace(/\\n/g,' | ')")); clk('Next line'); pg.wait_for_timeout(700)
        J("D.ready1()"); pg.wait_for_timeout(900); S(); J("(()=>{D.action();return 1})()"); pg.wait_for_timeout(9500); S(); J("(()=>{D.wrapUp();return 1})()"); pg.wait_for_timeout(900); S(); J("(()=>{[...r.querySelectorAll('.fmr button')].forEach((x,i)=>i!=1&&x.click());return 1})()"); clk('Done'); pg.wait_for_timeout(1000); S(); print('  ',J("r.querySelector('.fmp').innerText.replace(/\\n/g,' | ')")); J("(()=>{D.quit();return 1})()"); pg.wait_for_timeout(1500)
    print('lỗi',er[:6]); b.close()
n=7; w=int(W*(390/W if W<600 else 480/W)); h=int(H*w/W); o=Image.new('RGB',(n*(w+8),len(ids)*(h+8)),'#777')
for i,im in enumerate(I): o.paste(im.resize((w,h)),(i%n*(w+8),i//n*(h+8)))
o.save(out); print(o.size)
