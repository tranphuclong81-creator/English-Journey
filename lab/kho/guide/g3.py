import sys,base64,threading,http.server
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory='/tmp/p3d/site',**k)
    def log_message(s,*a): pass
for port in range(8480,8520):
    try: srv=http.server.ThreadingHTTPServer(('127.0.0.1',port),Q); break
    except OSError: pass
threading.Thread(target=srv.serve_forever,daemon=True).start()
src=open('/tmp/p3d/site/js/class3d.js',encoding='utf8').read(); i=src.index("return{show(){shown=true;host.style.display=''"); src=src[:i]+"window.__ev=q=>eval(q);\n"+src[i:]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=b.new_page(viewport={'width':1280,'height':760})
    pg.route('**/three.min.js',lambda r:r.fulfill(path='/tmp/p3d/node_modules/three/build/three.min.js',content_type='text/javascript')); pg.route('**/js/class3d.js',lambda r:r.fulfill(body=src,content_type='text/javascript')); pg.route('**/fonts.g*',lambda r:r.abort())
    pg.goto(f'http://127.0.0.1:{port}/index.html'); pg.wait_for_function("()=>window.__c&&__c.dbg&&__c.dbg.me",timeout=90000); pg.wait_for_timeout(1500); pg.evaluate("__c.dbg.goRoom(3)"); pg.wait_for_function("()=>__c.dbg.rm===3",timeout=60000); pg.wait_for_timeout(3000)
    u=pg.evaluate("""()=>{const S=__ev('S'),R=__ev('R'),T=THREE;__c.hide();__ev('me').c.root.visible=false;const d=new T.PerspectiveCamera(50,1.5,.1,60);d.position.set(3.2,2.3,6.6);d.lookAt(-7,1.9,-1.2);R.setPixelRatio(1);R.setSize(1080,720,false);R.setViewport(0,0,1080,720);R.render(S,d);return R.domElement.toDataURL('image/png')}""")
    open('/tmp/kho/g/cine.png','wb').write(base64.b64decode(u.split(',')[1])); b.close()
