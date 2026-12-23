import sys,json; sys.path.insert(0,'/tmp/pk'); from h import *
FILES=['@setkit.js','@actkit.js','@doll.js','set.js','arena.js','board.js','gate.js','act.js','intro.js','cam.js','picmap.js','pics.js','draw.js','sound.js','ui.js','type.js','net.js','duel.js','open.js']
A2={'skin':4,'hood':0,'tone':0,'hair':3,'hc':0,'face':6,'eye':2}; B2={'skin':32,'hood':0,'tone':1,'hair':0,'hc':1,'face':5,'eye':1}
class G(H):
    def __init__(s,size=(1280,720),mobile=False):
        import subprocess; subprocess.run(['python3','/tmp/pk/mk.py','/tmp/pk/site/js/pk.js',*FILES],check=True); r=subprocess.run(['npx','eslint','--no-eslintrc','-c','/tmp/p3d/e.json','/tmp/pk/site/js/pk.js'],cwd='/tmp/p3d',capture_output=True,text=True); print(r.stdout[-1500:],r.stderr[-300:])
        prep(); s.port=serve(); s.pw=sync_playwright().start(); s.b=s.pw.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required'])
        c=s.b.new_context(viewport={'width':size[0],'height':size[1]},has_touch=mobile,is_mobile=mobile,device_scale_factor=1); s.pg=c.new_page(); s.err=[]; s.pg.on('pageerror',lambda e:s.err.append('PE '+str(e)[:900])); s.pg.on('console',lambda m:m.type in('error','warning') and not any(x in m.text for x in('Failed to load','toNonIndexed','GPU stall','deprecated with r150')) and s.err.append(m.text[:900]))
        s.pg.route('**/fonts.g*',lambda r:r.abort()); s.pg.goto(f'http://127.0.0.1:{s.port}/index.html'); s.pg.wait_for_function('()=>window.__c&&__c.dbg&&__c.dbg.me',timeout=90000); s.pg.evaluate("()=>{__c.hide();__ev('host').style.display='';return Promise.all(['800 40px \"Baloo 2\"','600 40px \"Baloo 2\"','40px \"Patrick Hand\"'].map(f=>document.fonts.load(f,'Aăâđ')))}")
        s.pg.evaluate("()=>new Promise((ok,no)=>{const s=document.createElement('script');s.src='js/pk.js';s.onload=ok;s.onerror=no;document.head.append(s)})"); s.pg.evaluate("()=>{const k=__ev('roomKit()');window.PKM=C3D_PK(k);window.G=PKM.dbg;G.AU.cap=[]}"); t=time.time(); s.pg.evaluate("()=>G.prepare(()=>{})"); print('dựng',f'{time.time()-t:.1f}s',s.err[:4],flush=True); s.err.clear()
    def start(s,**o):
        d=dict(me=dict(look=A2,name='Em'),op=dict(look=B2,name='Bảo Khang',ai=dict(acc=.7,a=2.4,b=6)),stake=20,mode='mix',seed=5); d.update(o); s.pg.evaluate("async o=>{await G.startDuel(o)}",d); s.pg.evaluate("()=>{const a=__ev('gArr');if(a)a.visible=false}")
    def step(s,n=1,dt=1/24): s.pg.evaluate("([n,dt])=>{for(let i=0;i<n;i++){window.__t=(window.__t||0)+dt;G.OVR.draw(dt,window.__t)}}",[n,dt])
    def fast(s,sec,dt=1/24):   # chạy nhanh: chỉ tính, không vẽ
        s.pg.evaluate("([n,dt])=>{const r=G.R.render;G.R.render=()=>{};for(let i=0;i<n;i++){window.__t=(window.__t||0)+dt;G.OVR.draw(dt,window.__t)}G.R.render=r}",[int(sec/dt),dt])
    def shot(s,out): s.step(1); s.pg.screenshot(path=out,type='jpeg',quality=90,timeout=60000); e=s.err[-4:]; s.err.clear(); print(out.split('/')[-1],s.pg.evaluate("()=>G.D&&[G.D.st,+G.D.t.toFixed(2),+G.D.clk.toFixed(2),G.D.n,G.D.hp.join('/')]"),e,flush=True)
