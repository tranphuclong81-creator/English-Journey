import sys,json
sys.path.insert(0,'/tmp/kho'); from srv import start
exec(open('/tmp/p3d/t2.py').read())
v,U=start(); seed=open('/tmp/mock/seed.json').read(); S=json.loads(seed)
stu=[k.split('/')[1] for k in S if k.startswith('books/') and k.count('/')==1 and (S[k].get('name'))]
W,H=(int(x) for x in (sys.argv[1] if len(sys.argv)>1 else '1280x760').split('x')); tag=sys.argv[2] if len(sys.argv)>2 else 'd'; own=len(sys.argv)>3
FT="window.__dt=0;{const d0=Date.now.bind(Date);Date.now=()=>d0()+window.__dt;}"
D='C3D.inst.dbg'
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']); er=[]
    c=b.new_context(viewport={'width':W,'height':H},has_touch=W<600,is_mobile=W<600); c.route('**/three.min.js',lambda r:r.fulfill(path='/tmp/p3d/node_modules/three/build/three.min.js',content_type='text/javascript')); c.route('**/fonts.g*/**',lambda r:r.abort())
    def site(me,own=False,h=''):
        g=c.new_page(); g.add_init_script(FT+"window.__SEED="+seed+";window.__ME='"+me+"';window.__OWNER="+('true' if own else 'false')+";\n"+MOCK+ROOM.replace("by:null","by:window.__ME").replace("by:'u'+m.peer","by:m.pr&&m.pr.u||'x'"))
        g.on('pageerror',lambda e:er.append(me[:6]+' PE '+str(e)[:300])); g.on('console',lambda m:m.type=='error' and 'ERR_' not in m.text and '404' not in m.text and er.append(me[:6]+' '+m.text[:200]))
        g.goto(U+'/index.html'+h); g.wait_for_timeout(5500); g.evaluate("document.querySelectorAll('.wu-ov,.nm-modal').forEach(m=>m.remove())"); g.add_script_tag(path='/tmp/kho/solve.js'); return g
    def enter(g):
        g.bring_to_front(); g.evaluate("location.hash='#room'"); g.wait_for_function("window.C3D&&C3D.inst&&C3D.inst.dbg.me",timeout=90000); g.wait_for_timeout(2500)
    R=lambda q,s:q.evaluate("s=>{const r=document.querySelector('#c3dHost').shadowRoot;return [...r.querySelectorAll(s)].filter(e=>e.offsetParent||e.getClientRects().length).map(e=>e.innerText)}",s)
    ME='u_3NyhzZWpMuu9op6E7onSOg' if not own else 'u_h5Cn8DbJ3LCvbjsTx0FCOQ'
    A=site(ME,own); enter(A); print('nút nhiệm vụ',R(A,'#goal')); A.evaluate("document.querySelector('#c3dHost').shadowRoot.getElementById('note').hidden=true"); A.evaluate(D+".me.x=.2;"+D+".me.z=5.4"); A.wait_for_timeout(1800); A.screenshot(path=f'/tmp/kho/r_{tag}0.png')
    A.evaluate(D+".me.x=2.3;"+D+".me.z=5.35;"+D+".me.ry=Math.PI-.4;"+D+".yaw=-.35;"+D+".pitch=.12;"+D+".dist=2.6"); A.wait_for_timeout(1800); print('nút gần bảng',R(A,'#acts button')); A.screenshot(path=f'/tmp/kho/r_{tag}1.png')
    if own: A.evaluate("I8_KHOQ.open()"); A.wait_for_timeout(1200); A.screenshot(path=f'/tmp/kho/r_{tag}2.png'); print(er); b.close(); sys.exit()
    B=site(stu[1]); enter(B); A.bring_to_front(); A.keyboard.press('e'); A.wait_for_timeout(900); print('mở bảng',A.evaluate("[I8_KHOQ.isOpen(),getComputedStyle(document.querySelector('.kq-ov')).visibility]")); A.screenshot(path=f'/tmp/kho/r_{tag}2.png')
    A.evaluate("document.querySelector('.kq-go').click()"); A.wait_for_function("document.querySelector('.kho-ov .kh-go')",timeout=9000); A.wait_for_timeout(500); i=A.evaluate("I8_KHO.doing()"); print('đang làm',i,A.evaluate("getComputedStyle(document.querySelector('.kho-ov')).visibility"))
    B.bring_to_front(); B.wait_for_timeout(1800); print('bạn thấy',B.evaluate("[...C3D.inst.dbg.peers.values()].map(a=>[a.name,a.lab,a.kx])")); A.bring_to_front()
    A.evaluate("window.__dt+=60000"); A.evaluate("async i=>{await __solve(i,true);document.querySelector('.kho-ov .kh-foot .kh-go').click()}",i); A.wait_for_timeout(1000); print(A.evaluate("__foot().txt")[:200]); A.screenshot(path=f'/tmp/kho/r_{tag}3.png')
    A.evaluate("I8_KHO.close();I8_KHOQ.close()"); A.wait_for_timeout(1300); A.screenshot(path=f'/tmp/kho/r_{tag}4.png'); print('sau khi đóng',R(A,'#goal'),R(A,'.bub'))
    A.evaluate("window.dispatchEvent(new CustomEvent('i8:kq-goto',{detail:'les'}))"); A.wait_for_timeout(1200); print('mũi tên',R(A,'#note span')); A.screenshot(path=f'/tmp/kho/r_{tag}5.png')
    print('lỗi',er[:8]); b.close()
