# đi hết các phòng trên web lớp chạy trên máy, dò lỗi
import sys,json,time
sys.path.insert(0,'/tmp/kho'); from srv import start
from playwright.sync_api import sync_playwright
v,U=start(); seed=open('/tmp/mock/seed.json').read(); mock=open('/tmp/mock/mock.js').read(); ME='u_3NyhzZWpMuu9op6E7onSOg'; own=len(sys.argv)>1 and sys.argv[1]=='own'
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=b.new_page(viewport={'width':1280,'height':720}); er=[]; nf=[]
    pg.on('pageerror',lambda e:er.append(str(e)[:400])); pg.on('console',lambda m:m.type=='error' and 'ERR_' not in m.text and '404' not in m.text and er.append(m.text[:300])); pg.on('response',lambda r:r.status>=400 and nf.append(r.url[-70:]))
    pg.route('**/three.min.js',lambda r:r.fulfill(path='/tmp/p3d/node_modules/three/build/three.min.js',content_type='text/javascript')); pg.route('**/fonts.g*/**',lambda r:r.abort())
    pg.add_init_script("window.__SEED="+seed+";window.__ME='"+ME+"';window.__OWNER="+('true' if own else 'false')+";\n"+mock); pg.goto(U+'/index.html')
    pg.wait_for_function("()=>window.C3D&&C3D.inst&&C3D.inst.dbg&&C3D.inst.dbg.me",timeout=120000); pg.wait_for_timeout(3000)
    for r in (0,1,2,3,4,6,7,8,9,10,5):
        t=time.time(); ok=False
        while time.time()-t<80:
            if pg.evaluate("n=>{const d=C3D.inst.dbg;if(d.rm===n)return true;d.goRoom(n);return false}",r): ok=True; break
            pg.wait_for_timeout(700)
        pg.wait_for_timeout(1300); print(r,ok,round(time.time()-t,1),er[:3],nf[:4],flush=True); er.clear(); nf.clear()
    b.close()
