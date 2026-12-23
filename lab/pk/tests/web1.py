# chạy web lớp trên máy với dữ liệu giả, bấm PK từ trang đầu 3D
import sys,json,time
sys.path.insert(0,'/tmp/kho'); from srv import start
from playwright.sync_api import sync_playwright
v,U=start(); seed=open('/tmp/mock/seed.json').read(); mock=open('/tmp/mock/mock.js').read(); ME='u_3NyhzZWpMuu9op6E7onSOg'
W,H=[int(x) for x in (sys.argv[1] if len(sys.argv)>1 else '1280x720').split('x')]; tag=sys.argv[2] if len(sys.argv)>2 else 'w'; own=len(sys.argv)>3 and sys.argv[3]=='own'; mob=min(W,H)<600
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); c=b.new_context(viewport={'width':W,'height':H},has_touch=mob,is_mobile=mob); pg=c.new_page(); er=[]; nf=[]
    pg.on('pageerror',lambda e:er.append(str(e)[:400])); pg.on('console',lambda m:m.type=='error' and 'ERR_' not in m.text and '404' not in m.text and er.append(m.text[:300])); pg.on('response',lambda r:r.status>=400 and nf.append(r.url[-70:]))
    pg.route('**/three.min.js',lambda r:r.fulfill(path='/tmp/p3d/node_modules/three/build/three.min.js',content_type='text/javascript')); pg.route('**/fonts.g*/**',lambda r:r.abort())
    pg.add_init_script("window.__SEED="+seed+";window.__ME='"+ME+"';window.__OWNER="+('true' if own else 'false')+";\n"+mock); pg.goto(U+'/index.html'); t=time.time()
    pg.wait_for_function("()=>window.C3D&&C3D.inst&&C3D.inst.dbg&&C3D.inst.dbg.me",timeout=120000); pg.wait_for_timeout(4000); n=[0]
    def S(): pg.screenshot(path=f'/tmp/pk/web_{tag}{n[0]}.jpg',type='jpeg',quality=88,timeout=90000); n[0]+=1
    print('mở',round(time.time()-t,1),'rm',pg.evaluate('C3D.inst.dbg.rm'),er[:4],nf[:6],flush=True); S()
    q="document.getElementById('c3dHost').shadowRoot"
    print('nút PK',pg.evaluate(f"()=>{{const e={q}.getElementById('bPk');if(!e)return 0;const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height]}}"),flush=True)
    pg.evaluate(f"()=>{q}.getElementById('bPk').click()"); pg.wait_for_function(f"()=>{q}.querySelector('.pko button')",timeout=90000); pg.wait_for_timeout(1200); S(); print('bảng',round(time.time()-t,1),er[:4],nf[:6],pg.evaluate(f"()=>[...{q}.querySelectorAll('.pko b')].map(e=>e.textContent)"),flush=True)
    pg.wait_for_function(f"()=>{{const b={q}.querySelector('.pkg');return b&&!b.disabled&&b.textContent==='Vào võ đài'}}",timeout=180000); print('dựng xong',round(time.time()-t,1),er[:4],flush=True)
    pg.evaluate(f"()=>{q}.querySelector('.pkgw').scrollIntoView()"); S()
    pg.evaluate(f"()=>{q}.querySelector('.pkg').click()"); pg.wait_for_timeout(5000); S(); D='C3D.inst.dbg.PK.dbg'
    pg.evaluate(f"()=>{D}.R.setPixelRatio(.4)"); pg.wait_for_timeout(2500); pg.evaluate(f"()=>{D}.skip()"); pg.wait_for_timeout(3500); S(); print('vào trận',pg.evaluate(f"()=>{{const D={D}.D;return D&&[D.st,D.t,D.stake]}}"),er[:4],flush=True)
    # tua nhanh: tắt vẽ rồi chạy đồng hồ trận đấu từng nấc 0,1 giây
    FF=f"""(o)=>{{const X={D},r=X.R.render,L=[];X.R.render=()=>{{}};try{{for(let i=0;i<o.n;i++){{const d=X.D;if(!d)break;if(d.st==='end')break;if(d.st==='ask'&&d.pick[0]<0&&d.clk-d.t0-d.hold>1.4)X.choose(0,(d.n%5)?d.ai:(d.ai+1)%d.op.length);X.OVR.draw(.1,0,.1);if(o.q&&d.n>=o.q&&d.st==='ask'&&d.clk-d.t0>.9)break}}}}finally{{X.R.render=r}}const d=X.D;return d&&[d.st,d.n,d.hp,d.log.map(l=>l.ok?1:0).join('')]}}"""
    print(pg.evaluate(FF,dict(n=400,q=2)),flush=True); pg.wait_for_timeout(1200); S(); print(pg.evaluate(FF,dict(n=2400,q=0)),flush=True)
    pg.wait_for_timeout(1500); pg.evaluate(f"()=>{D}.R.setPixelRatio(1)"); pg.wait_for_timeout(600); S(); print('hết',er[:4],flush=True)
    pg.evaluate(f"()=>{q}.querySelectorAll('.pkz button')[1].click()"); pg.wait_for_timeout(1500); S(); print('về',pg.evaluate(f"()=>[{D}.D,C3D.inst.dbg.rm]"),er[:4],nf[:6]); b.close()
