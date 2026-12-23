# ba khung mở đầu: nút PK trong lớp, bảng thách đấu, bấm vào võ đài
import sys,json,time,threading,http.server
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory='/tmp/p3d/site',**k)
    def log_message(s,*a): pass
for port in range(8740,8780):
    try: srv=http.server.ThreadingHTTPServer(('127.0.0.1',port),Q); break
    except OSError: pass
threading.Thread(target=srv.serve_forever,daemon=True).start()
FF=''.join(open('/tmp/pk/site/index.html',encoding='utf8').read().split('<style>')[1].split('html,body{')[0].splitlines()).replace('url(f/',f'url(http://127.0.0.1:{port}/f/')
import shutil,os; shutil.copytree('/tmp/pk/site/f','/tmp/p3d/site/f',dirs_exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=b.new_context(viewport={'width':1280,'height':720}).new_page(); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:300]))
    pg.route('**/three.min.js',lambda r:r.fulfill(path='/tmp/p3d/node_modules/three/build/three.min.js',content_type='text/javascript')); pg.route('**/fonts.googleapis.com/**',lambda r:r.fulfill(body=FF,content_type='text/css'))
    pg.goto(f'http://127.0.0.1:{port}/index.html'); pg.wait_for_function("()=>window.__c&&__c.dbg&&__c.dbg.me",timeout=90000); pg.evaluate("()=>{__c.dbg.setLook({skin:8,hood:0,tone:0,hair:3,hc:0,face:6,eye:2,pet:0})}"); pg.wait_for_timeout(3500)
    def ring(sel,cap,n):
        r=pg.locator(sel).bounding_box() if sel else None
        pg.evaluate("""([r,cap,left])=>{document.querySelectorAll('.zz').forEach(e=>e.remove());const m=(css,t)=>{const d=document.createElement('div');d.className='zz';d.style.cssText='position:fixed;z-index:2147483647;pointer-events:none;'+css;d.textContent=t||'';document.body.append(d)};if(r)m(`left:${r.x-9}px;top:${r.y-9}px;width:${r.width+18}px;height:${r.height+18}px;border:5px solid #e0302a;border-radius:20px;box-sizing:border-box`);m((left?'left:26px;bottom:250px;max-width:290px;text-align:center;':'left:50%;bottom:26px;transform:translateX(-50%);white-space:nowrap;')+'background:#1b1450;color:#fff;font:800 32px/1.15 "Baloo 2",sans-serif;padding:12px 26px 10px;border-radius:18px',cap)}""",[r,cap,n>0]); pg.wait_for_timeout(300); pg.screenshot(path=f'/tmp/pk/op{n}.png',timeout=60000); print(n,r,er[:2],flush=True)
    pg.evaluate("()=>{const n=__ev0('note');}") if False else None; pg.locator('#note button').last.click() if pg.locator('#note').is_visible() else None; pg.wait_for_timeout(300)
    ring('#bPk','Bấm nút PK trong lớp 3D',0); pg.evaluate("()=>document.querySelectorAll('.zz').forEach(e=>e.remove())"); pg.locator('#bPk').click(); pg.wait_for_function("()=>{const h=[...document.querySelectorAll('*')].map(e=>e.shadowRoot).filter(Boolean)[0];const b=h.querySelector('.pkg');return b&&!b.disabled&&b.textContent==='Vào võ đài'}",timeout=150000)
    pg.locator('.pko button').nth(4).click(); pg.wait_for_timeout(300); ring('.pkr >> nth=0','Chọn đối thủ, chọn số XP cược',1); ring('.pkg','Vào võ đài!',2); b.close()
