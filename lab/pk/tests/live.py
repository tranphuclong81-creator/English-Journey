# chạy thật trên trang xem thử: bấm nút PK, chọn, vào trận, trả lời bằng chuột
import sys,json,time,threading,http.server
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory='/tmp/p3d/site',**k)
    def log_message(s,*a): pass
for port in range(8700,8740):
    try: srv=http.server.ThreadingHTTPServer(('127.0.0.1',port),Q); break
    except OSError: pass
threading.Thread(target=srv.serve_forever,daemon=True).start()
W,H=[int(x) for x in (sys.argv[1] if len(sys.argv)>1 else '1280x720').split('x')]; tag=sys.argv[2] if len(sys.argv)>2 else 'l'; mob=min(W,H)<600
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); c=b.new_context(viewport={'width':W,'height':H},has_touch=mob,is_mobile=mob); pg=c.new_page(); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:500])); pg.on('console',lambda m:m.type=='error' and 'ERR_' not in m.text and er.append(m.text[:300])); nf=[]; pg.on('response',lambda r:r.status>=400 and nf.append(r.url[-60:]))
    pg.route('**/three.min.js',lambda r:r.fulfill(path='/tmp/p3d/node_modules/three/build/three.min.js',content_type='text/javascript')); pg.route('**/fonts.g*',lambda r:r.abort())
    pg.goto(f'http://127.0.0.1:{port}/index.html'); pg.wait_for_function("()=>window.__c&&__c.dbg&&__c.dbg.me",timeout=90000); pg.wait_for_timeout(2500); n=[0]
    def S(): pg.screenshot(path=f'/tmp/pk/live_{tag}{n[0]}.jpg',type='jpeg',quality=90,timeout=60000); n[0]+=1
    S(); t=time.time(); pg.locator('#bPk').click(); pg.wait_for_selector('.pko button',timeout=30000); pg.wait_for_timeout(400); print('bảng mở',round(time.time()-t,1),er[:3],nf[:5],flush=True); S()
    pg.wait_for_function("()=>{const h=[...document.querySelectorAll('*')].map(e=>e.shadowRoot).filter(Boolean)[0];const b=h.querySelector('.pkg');return b&&!b.disabled&&b.textContent==='Vào võ đài'}",timeout=120000); print('dựng xong',round(time.time()-t,1),er[:3],flush=True); S()
    pg.locator('.pkr button').nth(2).click(); pg.locator('.pko button').nth(4).click(); pg.locator('.pkg').click(); t=time.time(); pg.wait_for_timeout(1500); S(); print(pg.evaluate("()=>{const D=__c.dbg.PK.dbg.D;return D&&[D.st,D.t]}"),flush=True)
    pg.wait_for_timeout(9000); S(); print(pg.evaluate("()=>{const D=__c.dbg.PK.dbg.D;return D&&[D.st,D.t]}")); pg.locator('.pks').click(); pg.wait_for_timeout(1500); S(); print('bỏ qua',pg.evaluate("()=>{const D=__c.dbg.PK.dbg.D;return D&&[D.st,D.t]}"),er[:3],flush=True)
    k=0; t0=time.time(); pg.evaluate("()=>__c.dbg.PK.dbg.R.setPixelRatio(.3)")
    while time.time()-t0<190:
        st=pg.evaluate("()=>{const D=__c.dbg.PK.dbg.D;return D&&[D.st,D.n,D.ai,D.pick?D.pick[0]:0]}")
        if st and st[0]=='ask' and st[3]<0 and st[1]!=k:
            k=st[1]; pg.wait_for_timeout(700); 
            try: pg.locator('.pka > button:not(.pkrp)').nth(st[2] if k%4 else (st[2]+1)%3).click(timeout=4000)
            except Exception as e: print('bấm hụt',str(e)[:80])
            if k in(2,): S()
        if st and st[0]=='end': break
        pg.wait_for_timeout(250)
    pg.wait_for_timeout(1500); S(); print('hết',st,er[:4],pg.evaluate("()=>{const a=__c.dbg.PK.dbg.AU;return [a.ac&&a.ac.state,Object.keys(a.b),a.src.length]}"),flush=True)
    pg.locator('.pkz button').nth(1).click(); pg.wait_for_timeout(1200); S(); print('về lớp',pg.evaluate("()=>[__c.dbg.PK.dbg.D,__c.dbg.me.c.root.visible]"),er[:4],nf[:5]); b.close()
