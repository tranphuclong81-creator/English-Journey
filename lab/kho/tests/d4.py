import sys,json,time,io
sys.path.insert(0,'/tmp/kho'); from srv import start
from playwright.sync_api import sync_playwright
from PIL import Image
v,U=start(); seed=open('/tmp/mock/seed.json').read(); mock=open('/tmp/mock/mock.js').read(); ME='u_3NyhzZWpMuu9op6E7onSOg'
W,H=[int(x) for x in sys.argv[1].split('x')]; out=sys.argv[2]; room=int(sys.argv[3]) if len(sys.argv)>3 else 3; P=json.loads(sys.argv[4]) if len(sys.argv)>4 else [[0,6.3,0,.26,5],[-6.5,-.2,1.57,.2,4.5],[0,1.5,0,.18,4.5],[6.5,3,-1.57,.2,4.5]]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); c=b.new_context(viewport={'width':W,'height':H},has_touch=W<600,is_mobile=W<600); pg=c.new_page(); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:400])); pg.on('console',lambda m:m.type=='error' and 'ERR_' not in m.text and '404' not in m.text and er.append(m.text[:300]))
    pg.route('**/three.min.js',lambda r:r.fulfill(path='/tmp/p3d/node_modules/three/build/three.min.js',content_type='text/javascript'))
    pg.add_init_script("window.__SEED="+seed+";window.__ME='"+ME+"';window.__OWNER=false;\n"+mock); pg.goto(U+'/index.html#room'); pg.wait_for_function("()=>window.C3D&&C3D.inst&&C3D.inst.dbg&&C3D.inst.dbg.me",timeout=90000); pg.wait_for_timeout(2500); I=[]
    if room: pg.evaluate("n=>C3D.inst.dbg.goRoom(n)",room); pg.wait_for_function("n=>C3D.inst.dbg.rm===n",arg=room,timeout=60000); pg.wait_for_timeout(2500)
    for x,z,yaw,pit,dist in P:
        pg.evaluate("([x,z,y,p,d])=>{const m=C3D.inst.dbg.me;m.x=x;m.z=z;m.ry=y+Math.PI;C3D.inst.dbg.cam&&C3D.inst.dbg.cam(y,p,d)}",[x,z,yaw,pit,dist]); pg.wait_for_timeout(1700); I.append(Image.open(io.BytesIO(pg.screenshot(timeout=60000))).convert('RGB'))
    print('nút',pg.evaluate("document.getElementById('c3dHost').shadowRoot.getElementById('use').textContent"),pg.evaluate("document.getElementById('c3dHost').shadowRoot.getElementById('gt').textContent"),'lỗi',er[:6]); b.close()
w=800 if W>600 else 390; h=int(H*w/W); n=2 if W>600 else 4; o=Image.new('RGB',(n*(w+6),-(-len(I)//n)*(h+6)),'#777')
for i,im in enumerate(I): o.paste(im.resize((w,h)),(i%n*(w+6),i//n*(h+6)))
o.save(out)
