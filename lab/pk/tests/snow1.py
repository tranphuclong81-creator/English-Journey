import sys,json,time; sys.path.insert(0,'/tmp/kho'); from srv import start
from playwright.sync_api import sync_playwright
v,U=start(); seed=json.load(open('/tmp/mock/seed.json')); mock=open('/tmp/mock/mock2.js').read(); ME='u_3NyhzZWpMuu9op6E7onSOg'
W,H=[int(x) for x in (sys.argv[1] if len(sys.argv)>1 else '1280x720').split('x')]; tag=sys.argv[2] if len(sys.argv)>2 else 'a'; views=sys.argv[3].split(',') if len(sys.argv)>3 else ['spawn','high','west','door']
CAM={'spawn':None,'high':(0,14,30,0,1,-6),'west':(-13,3.2,13,-6,2,-2),'east':(14,3,12,6,2,-3),'tree':(5,2.6,8.5,0,3.2,0),'door':(-6,2.4,-7,-12,2,-16),'mount':(0,7,2,0,5,-37),'top':(0,34,22,0,0,-4),'south':(9,2.4,4,3.5,1.4,13)}
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); c=b.new_context(viewport={'width':W,'height':H},has_touch=W<600,is_mobile=W<600,device_scale_factor=1); pg=c.new_page(); er=[]
    pg.on('pageerror',lambda e:er.append(str(e)[:700])); pg.on('console',lambda m:m.type=='error' and 'ERR_' not in m.text and '404' not in m.text and er.append(m.text[:500]))
    c.route('**/three.min.js',lambda r:r.fulfill(path='/tmp/p3d/node_modules/three/build/three.min.js',content_type='text/javascript')); c.route('**/fonts.g*/**',lambda r:r.abort()); (len(sys.argv)>4 and c.route('**/class3d-world.js',lambda r:r.fulfill(path=sys.argv[4],content_type='text/javascript')))
    E=open('/home/claude/english-journey/js/class3d.js',encoding='utf8').read(); i=E.index('return{lite,'); open('/tmp/pk/_c3d.js','w',encoding='utf8').write(E[:i]+'window.__ev=q=>eval(q);\n'+E[i:]); c.route('**/class3d.js*',lambda r:r.fulfill(path='/tmp/pk/_c3d.js',content_type='text/javascript'))
    pg.add_init_script("window.__SEED="+json.dumps(seed)+";window.__ME='"+ME+"';window.__OWNER=false;\n"+mock); t=time.time(); pg.goto(U+'/index.html'); pg.wait_for_function("()=>window.C3D&&C3D.inst&&C3D.inst.dbg&&C3D.inst.dbg.me&&C3D.inst.dbg.rm===5",timeout=150000); print('mở',round(time.time()-t,1),er[:3],flush=True); pg.wait_for_timeout(9000)
    for n in views:
        q=CAM[n]
        if q: pg.evaluate("q=>{window.__q=q;if(!window.__h){window.__h=1;const R=__ev('R'),cam=__ev('cam'),r=R.render.bind(R);R.render=(s,c)=>{if(window.__q&&c===cam){c.position.set(q0()[0],q0()[1],q0()[2]);c.lookAt(q0()[3],q0()[4],q0()[5]);c.updateMatrixWorld()}return r(s,c)};function q0(){return window.__q}}}",list(q))
        pg.wait_for_timeout(1800); pg.screenshot(path=f'/tmp/pk/sn_{tag}_{n}.jpg',type='jpeg',quality=88,timeout=90000); print(n,er[-2:],flush=True); er.clear()
    b.close()
