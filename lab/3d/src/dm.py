# thử bản xem riêng: python3 dm.py 1280x760 tag
import sys,json,time,io,base64,threading,http.server
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory='/tmp/p3d/site',**k)
    def log_message(s,*a): pass
for port in range(8400,8440):
    try: srv=http.server.ThreadingHTTPServer(('127.0.0.1',port),Q); break
    except OSError: pass
threading.Thread(target=srv.serve_forever,daemon=True).start()
W,H=[int(x) for x in (sys.argv[1] if len(sys.argv)>1 else '1280x760').split('x')]; tag=sys.argv[2] if len(sys.argv)>2 else 'd'
src=open('/tmp/p3d/site/js/class3d.js',encoding='utf8').read(); i=src.index("return{show(){shown=true;host.style.display=''"); src=src[:i]+"window.__ev=q=>eval(q);\n"+src[i:]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); mob=min(W,H)<600; c=b.new_context(viewport={'width':W,'height':H},has_touch=mob,is_mobile=mob); pg=c.new_page(); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:400])); pg.on('console',lambda m:m.type=='error' and 'ERR_' not in m.text and er.append(m.text[:300])); nf=[]; pg.on('response',lambda r:r.status>=400 and nf.append(r.url[-60:]))
    pg.route('**/three.min.js',lambda r:r.fulfill(path='/tmp/p3d/node_modules/three/build/three.min.js',content_type='text/javascript')); pg.route('**/js/class3d.js',lambda r:r.fulfill(body=src,content_type='text/javascript')); pg.route('**/fonts.g*',lambda r:r.abort())
    pg.goto(f'http://127.0.0.1:{port}/index.html'); pg.wait_for_function("()=>window.__c&&__c.dbg&&__c.dbg.me",timeout=90000); pg.wait_for_timeout(3500); S=lambda n: pg.screenshot(path=f'/tmp/p3d/dm_{tag}{n}.png',timeout=60000); S(0); print('vào lớp',er[:4],nf[:5],flush=True)
    if 'prop' in sys.argv:
        for n,(pos,tg) in enumerate([[[-5.6,1.75,4.3],[-9.0,1.25,2.9]],[[5.9,1.6,-2.5],[8.8,1.15,-3.25]]]):
            u=pg.evaluate("""([p,t])=>{const T=THREE,S=__ev('S'),R=__ev('R'),me=__ev('me'),d=new T.PerspectiveCamera(42,16/10,.1,60);me.c.root.visible=false;d.position.set(...p);d.lookAt(...t);const w=innerWidth,h=innerHeight;R.setPixelRatio(1);R.setSize(1120,700,false);R.setViewport(0,0,1120,700);R.render(S,d);const a=R.domElement.toDataURL('image/png');R.setSize(w,h,false);me.c.root.visible=true;return a}""",[pos,tg]); open(f'/tmp/p3d/prop{n}.png','wb').write(base64.b64decode(u.split(',')[1]))
    pg.evaluate("I8_KHOQ.open('day')"); pg.wait_for_timeout(900); S(1); print('bảng nhiệm vụ',er[:4],nf[:5],flush=True); pg.keyboard.press('Escape'); pg.wait_for_timeout(300)
    pg.evaluate("I8_KHO.list('G')"); pg.wait_for_timeout(1200); S(2); print('danh sách trò chơi',er[:4],nf[:5],flush=True)
    pg.evaluate("I8_KHO.open('N01')"); pg.wait_for_timeout(2500); S(3); print('điện thoại',er[:4],nf[:5],flush=True)
    pg.evaluate("I8_KHO.open('L01')"); pg.wait_for_timeout(2500); S(4); print('bài nghe L01',er[:4],nf[:5],flush=True)
    pg.evaluate("I8_KHO.close()"); pg.wait_for_timeout(300); pg.evaluate("I8_KHO.open('B02')"); pg.wait_for_function("()=>{const r=__ev('wrap');return r.querySelector('.rbt')}",timeout=60000); pg.wait_for_timeout(1500); S(5); print('xếp phòng',er[:4],nf[:5],flush=True)
    pg.evaluate("()=>{const D=__c.dbg.FD.dbg;D.RB.I.items.forEach(q=>{D.pick(q.k);D.drop(q.k,q.sp)});D.rcheck()}"); pg.wait_for_timeout(3000); S(6); print('kết quả',pg.evaluate("__ev('wrap').querySelector('.rbr').innerText"),er[:4],flush=True)
    pg.evaluate("()=>{const w=__ev('wrap');w.querySelector('.fmt button').click()}"); pg.wait_for_function("()=>__c.dbg.rm===0",timeout=30000); pg.wait_for_timeout(1500); S(7); print('về lớp',pg.evaluate("[__c.dbg.rm,I8_LED.bal(),I8_LED.rows().map(r=>r.code).join()]"),er[:4],nf[:5]); b.close()
