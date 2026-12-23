# bản đồ lớp 3D nhìn từ trên + bốn góc nhìn gần
import sys,json,base64,threading,http.server
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory='/tmp/p3d/site',**k)
    def log_message(s,*a): pass
for port in range(8440,8480):
    try: srv=http.server.ThreadingHTTPServer(('127.0.0.1',port),Q); break
    except OSError: pass
threading.Thread(target=srv.serve_forever,daemon=True).start()
src=open('/tmp/p3d/site/js/class3d.js',encoding='utf8').read(); i=src.index("return{show(){shown=true;host.style.display=''"); src=src[:i]+"window.__ev=q=>eval(q);\n"+src[i:]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=b.new_page(viewport={'width':1280,'height':760})
    pg.route('**/three.min.js',lambda r:r.fulfill(path='/tmp/p3d/node_modules/three/build/three.min.js',content_type='text/javascript')); pg.route('**/js/class3d.js',lambda r:r.fulfill(body=src,content_type='text/javascript')); pg.route('**/fonts.g*',lambda r:r.abort())
    pg.goto(f'http://127.0.0.1:{port}/index.html'); pg.wait_for_function("()=>window.__c&&__c.dbg&&__c.dbg.me",timeout=90000); pg.wait_for_timeout(3500)
    info=pg.evaluate("()=>({D:__ev('DOORS').map(d=>[d.n,d.x,d.go]),ZF:__ev('ZF'),ZB:__ev('ZB'),X:__ev('X'),HT:__ev('HT'),QB:__ev('QB'),G:__ev('GPR').map(g=>[g.k,g.x,g.z]),tea:[__ev('tea.x'),__ev('tea.z')],san:[__ev('santa.x'),__ev('santa.z')],SE:__ev('SE').filter(s=>s.k==='study').map(s=>[s.x,s.z])})"); print(json.dumps(info,ensure_ascii=False)); json.dump(info,open('/tmp/kho/g/map.json','w'))
    u=pg.evaluate("""()=>{const S=__ev('S'),R=__ev('R'),T=THREE;__c.hide();const c=new T.OrthographicCamera(-11,11,9.6,-9.6,.1,60);c.position.set(0,4.4,.9);c.up.set(0,0,-1);c.lookAt(0,0,.9);R.setPixelRatio(1);R.setSize(1540,1344,false);R.setViewport(0,0,1540,1344);R.render(S,c);const L=[R.domElement.toDataURL('image/png')];const me=__ev('me');me.c.root.visible=false;const d=new T.PerspectiveCamera(44,1.5,.1,60);
      for(const[p,t]of[[[2.0,1.75,7.0],[2.7,1.25,3.6]],[[-5.7,1.75,4.2],[-9.0,1.2,2.95]],[[5.9,1.6,-2.5],[8.8,1.15,-3.25]],[[__ev('DOORS').find(d=>d.go===3).x+.4,1.7,__ev('ZB')-4.4],[__ev('DOORS').find(d=>d.go===3).x,1.5,__ev('ZB')]]]){d.position.set(...p);d.lookAt(...t);R.setSize(1080,720,false);R.setViewport(0,0,1080,720);R.render(S,d);L.push(R.domElement.toDataURL('image/png'))}return L}""")
    for n,x in zip(('map','near_board','near_phone','near_house','near_cine'),u): open(f'/tmp/kho/g/{n}.png','wb').write(base64.b64decode(x.split(',')[1]))
    b.close()
