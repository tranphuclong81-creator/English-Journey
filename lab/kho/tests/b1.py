# chơi trọn một căn phòng: python3 b1.py 1280x760 tag B01
import sys,json,time
sys.path.insert(0,'/tmp/kho'); from srv import start
from playwright.sync_api import sync_playwright
v,U=start(); seed=open('/tmp/mock/seed.json').read(); mock=open('/tmp/mock/mock.js').read(); ME='u_3NyhzZWpMuu9op6E7onSOg'
W,H=[int(x) for x in (sys.argv[1] if len(sys.argv)>1 else '1280x760').split('x')]; tag=sys.argv[2] if len(sys.argv)>2 else 'd'; ID=sys.argv[3] if len(sys.argv)>3 else 'B01'
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); c=b.new_context(viewport={'width':W,'height':H},has_touch=W<600,is_mobile=W<600); pg=c.new_page(); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:400])); pg.on('console',lambda m:m.type=='error' and 'ERR_' not in m.text and '404' not in m.text and er.append(m.text[:300]))
    pg.route('**/three.min.js',lambda r:r.fulfill(path='/tmp/p3d/node_modules/three/build/three.min.js',content_type='text/javascript'))
    pg.add_init_script("window.__SEED="+seed+";window.__ME='"+ME+"';window.__OWNER=false;\n"+mock); pg.goto(U+'/index.html#practice'); pg.wait_for_timeout(4000)
    S=lambda n: pg.screenshot(path=f'/tmp/kho/rb_{tag}{n}.png',timeout=60000)
    J=lambda js: pg.evaluate("()=>{const r=document.getElementById('c3dHost').shadowRoot,D=C3D.inst.dbg.FD.dbg;return ("+js+")}")
    t0=time.time(); pg.evaluate("i=>I8_KHO.open(i)",ID); pg.wait_for_function("()=>{const h=document.getElementById('c3dHost');return h&&h.shadowRoot.querySelector('.rbt')}",timeout=110000); print('mở sau',round(time.time()-t0,1),'s',er[:3],flush=True); pg.wait_for_timeout(2000); S(0)
    # nghe
    J("r.querySelector('.rba .pl').click()"); pg.wait_for_timeout(3500); print('đang nghe',J("[D.RAU.on,r.querySelector('.rbg i').style.getPropertyValue('--p')]")); J("r.querySelector('.rba .pl').click()"); print('dừng',J("[D.RAU.on,+D.RAU.t.toFixed(1)]"))
    # kéo thả bằng chuột thật: món đầu tiên trong khay vào đúng chỗ
    key=J("D.RB.I.items.map(i=>[i.k,i.sp])"); tray=J("D.RB.I.tray"); right=dict(key)
    def ctr(k): return J("(()=>{const q=[...r.querySelectorAll('.rbt button')].find(x=>x.dataset.k==="+json.dumps(k)+").getBoundingClientRect();return[q.x+q.width/2,q.y+q.height/2]})()")
    k0=tray[0]; x,y=ctr(k0); X,Y=J("D.RB.pos["+json.dumps(right[k0])+"]")
    if W>=600:
        pg.mouse.move(x,y); pg.mouse.down(); pg.mouse.move((x+X)/2,(y+Y)/2,steps=4); pg.wait_for_timeout(300); S(1); pg.mouse.move(X+8,Y+6,steps=4); pg.mouse.up()
    else:
        pg.touchscreen.tap(x,y); pg.wait_for_timeout(400); S(1); pg.touchscreen.tap(X,Y)
    pg.wait_for_timeout(700); print('đặt món 1',k0,J("JSON.stringify(D.RB.at)"),er[:2])
    # món 2: bấm rồi bấm chỗ
    k1=tray[1]; x,y=ctr(k1); (pg.mouse.click if W>=600 else pg.touchscreen.tap)(x,y); pg.wait_for_timeout(500); S(2); X,Y=J("D.RB.pos["+json.dumps(right[k1])+"]"); (pg.mouse.click if W>=600 else pg.touchscreen.tap)(X,Y); pg.wait_for_timeout(600); print('đặt món 2',k1,J("JSON.stringify(D.RB.at)"))
    # các món còn lại: 2 món cuối đổi chỗ cho nhau (sai)
    rest=tray[2:]; a,z=rest[-2],rest[-1]; m={k:right[k] for k in rest}; m[a],m[z]=m[z],m[a]
    for k in rest: J(f"(D.pick({json.dumps(k)}),D.drop({json.dumps(k)},{json.dumps(m[k])}))"); pg.wait_for_timeout(120)
    pg.wait_for_timeout(900); S(3); J("D.rcheck()"); pg.wait_for_timeout(1200); S(4); print('sau lần 1',J("[D.RB.phase,D.RB.bad,[...D.RB.lock]]"),J("r.querySelector('.rbp').innerText.replace(/\\n+/g,' | ').slice(0,420)"))
    for k in (a,z): J(f"(D.pick({json.dumps(k)}),D.drop({json.dumps(k)},{json.dumps(right[k])}))")
    pg.wait_for_timeout(600); pg.evaluate("window.__aw=[];addEventListener('i8:award',e=>__aw.push(e.detail.code+' +'+e.detail.xp))"); J("D.rcheck()"); pg.wait_for_timeout(1500); S(5); print('kết quả',J("r.querySelector('.rbp').innerText.replace(/\\n+/g,' | ').slice(0,900)"),pg.evaluate("__aw"))
    J("r.querySelector('.rbp').scrollTo(0,99999)"); pg.wait_for_timeout(500); S(6)
    J("r.querySelector('.fmt button').click()"); pg.wait_for_timeout(2500); print('sau khi đóng:',pg.evaluate("[location.hash,document.documentElement.className]")); S(7); print('lỗi',er[:8]); b.close()
