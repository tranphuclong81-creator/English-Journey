# xem nhanh nhiều phòng trên một cỡ màn hình: python3 b2.py 390x844 out.png B02,B05
import sys,json,time,io
sys.path.insert(0,'/tmp/kho'); from srv import start
from playwright.sync_api import sync_playwright
from PIL import Image
v,U=start(); seed=open('/tmp/mock/seed.json').read(); mock=open('/tmp/mock/mock.js').read(); ME='u_3NyhzZWpMuu9op6E7onSOg'
W,H=[int(x) for x in sys.argv[1].split('x')]; out=sys.argv[2]; ids=sys.argv[3].split(','); I=[]; full='full' in sys.argv
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); mob=min(W,H)<600; c=b.new_context(viewport={'width':W,'height':H},has_touch=mob,is_mobile=mob); pg=c.new_page(); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:400])); pg.on('console',lambda m:m.type=='error' and 'ERR_' not in m.text and '404' not in m.text and er.append(m.text[:300]))
    pg.route('**/three.min.js',lambda r:r.fulfill(path='/tmp/p3d/node_modules/three/build/three.min.js',content_type='text/javascript'))
    pg.add_init_script("window.__SEED="+seed+";window.__ME='"+ME+"';window.__OWNER=false;\n"+mock); pg.goto(U+'/index.html#practice'); pg.wait_for_timeout(3500)
    sh=lambda: I.append(Image.open(io.BytesIO(pg.screenshot(timeout=60000))).convert('RGB'))
    J=lambda js: pg.evaluate("()=>{const r=document.getElementById('c3dHost').shadowRoot,D=C3D.inst.dbg.FD.dbg;return ("+js+")}")
    pg.evaluate("i=>I8_KHO.open(i)",ids[0]); pg.wait_for_function("()=>{const h=document.getElementById('c3dHost');return h&&h.shadowRoot.querySelector('.rbt')}",timeout=100000)
    for n,i in enumerate(ids):
        if n: J(f"D.openRoom('{i}')") if False else pg.evaluate("i=>{const d=C3D.inst.dbg.FD.dbg;d.quit(1);d.openRoom(i)}",i); pg.wait_for_function("i=>{const d=C3D.inst.dbg.FD.dbg;return d.RB&&d.RB.I.id===i&&d.RB.el&&d.RB.el.ck}",arg=i,timeout=60000)
        pg.wait_for_timeout(1300); J("(D.RB.el.nb.click(),1)"); pg.wait_for_timeout(500); sh(); J("(D.RB.el.nb.click(),1)")
        J("(D.RB.I.items.slice(0,5).forEach(q=>{D.pick(q.k);D.drop(q.k,q.sp)}),D.pick(D.RB.I.items[5].k))"); pg.wait_for_timeout(800); sh()
        if full:
            J("(D.RB.I.items.slice(5).forEach((q,i,L)=>{D.pick(q.k);D.drop(q.k,L[1-i].sp)}),D.rcheck())"); pg.wait_for_timeout(900); sh()
            J("(D.RB.I.items.slice(5).forEach(q=>{D.pick(q.k);D.drop(q.k,q.sp)}),D.rcheck())"); pg.wait_for_timeout(5600); sh()
    ov=J("(()=>{const p=r.querySelector('.rbp');return[p.scrollWidth,p.clientWidth,p.scrollHeight,p.clientHeight]})()"); print('tràn',ov,'lỗi',er[:6]); b.close()
k=4 if W<H else 2; w=min(W,480 if W<H else 800); h=int(H*w/W); o=Image.new('RGB',(k*(w+6),-(-len(I)//k)*(h+6)),'#777')
for i,im in enumerate(I): o.paste(im.resize((w,h),Image.LANCZOS),(i%k*(w+6),i//k*(h+6)))
o.save(out)
