# hai học sinh, hai thẻ, cùng một phòng giả: thách đấu, nhận lời, đấu tới hết, đối chiếu kết quả và sổ XP
import sys,json,time,random
sys.path.insert(0,'/tmp/kho'); from srv import start
from playwright.sync_api import sync_playwright
v,U=start(); seed=json.load(open('/tmp/mock/seed.json')); mock=open('/tmp/mock/mock2.js').read()+open('/tmp/mock/room.js').read()
MA='u_3NyhzZWpMuu9op6E7onSOg'; MB='u_Kut6pTYwqH6gTpa62Jmh9Q'
for i in range(12): seed[f'books/{MB}/xp/2026-12-{i+1:02d}_t{i}']=dict(day=f'2026-12-{i+1:02d}',code=f't{i}',xp=30,at=f'2026-12-{i+1:02d}T05:00:00.000Z')
SC=sys.argv[1] if len(sys.argv)>1 else 'full'; STK=int(sys.argv[2]) if len(sys.argv)>2 else 20; W,H=[int(x) for x in (sys.argv[3] if len(sys.argv)>3 else '1100x620').split('x')]; random.seed(int(sys.argv[4]) if len(sys.argv)>4 else 3)
Q="document.getElementById('c3dHost').shadowRoot"; D='((C3D.inst.dbg.PK||{}).dbg||{})'
FF=f"""(o)=>{{const X={D},r=X.R.render;X.R.render=()=>{{}};try{{for(let i=0;i<o.n;i++){{const d=X.D;if(!d||d.st==='end')break;if(o.play&&d.st==='ask'&&d.pick[0]<0&&!d.meNo){{const k=d.n;if(d.__k!==k){{d.__k=k;d.__w=o.t0+Math.random()*o.t1;d.__ok=Math.random()<o.acc;d.__no=Math.random()<(o.miss||0)}}if(!d.__no&&d.clk-d.t0-d.hold>d.__w)X.choose(0,d.__ok?d.ai:(d.ai+1)%d.op.length)}}X.OVR.draw(.1,0,.1)}}}}finally{{X.R.render=r}}const d=X.D;return d&&[d.st,d.n,d.hp.slice(),d.stake,d.log.map(l=>l.ok?1:0).join('')]}}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-background-timer-throttling','--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding']); c=b.new_context(viewport={'width':W,'height':H}); er={'A':[],'B':[]}
    c.route('**/three.min.js',lambda r:r.fulfill(path='/tmp/p3d/node_modules/three/build/three.min.js',content_type='text/javascript')); c.route('**/fonts.g*/**',lambda r:r.abort())
    def open_(nm,me):
        pg=c.new_page(); pg.on('pageerror',lambda e:er[nm].append(str(e)[:500])); pg.on('console',lambda m:m.type=='error' and 'ERR_' not in m.text and '404' not in m.text and er[nm].append(m.text[:400]))
        pg.add_init_script("try{sessionStorage.setItem('i8-gate','1')}catch(e){};window.__SEED="+json.dumps(seed)+";window.__ME='"+me+"';window.__OWNER=false;\n"+mock); pg.goto(U+'/index.html'); pg.wait_for_function("()=>window.C3D&&C3D.inst&&C3D.inst.dbg&&C3D.inst.dbg.me",timeout=120000); pg.evaluate("()=>{C3D.inst.lite&&C3D.inst.lite(true)}"); return pg
    A=open_('A',MA); B=open_('B',MB); P={'A':A,'B':B}; n=[0]
    def S(k): P[k].screenshot(path=f'/tmp/pk/net_{SC}_{n[0]:02d}{k}.jpg',type='jpeg',quality=86,timeout=90000); n[0]+=1
    A.wait_for_timeout(2500); print('thấy nhau',A.evaluate("()=>[...C3D.inst.dbg.peers.values()].map(p=>p.name)"),B.evaluate("()=>[...C3D.inst.dbg.peers.values()].map(p=>p.name)"),'sổ',A.evaluate("()=>[I8_PKX.ready(),I8_PKX.bal(),I8_PKX.today()]"),B.evaluate("()=>[I8_PKX.ready(),I8_PKX.bal(),I8_PKX.today()]"),er,flush=True)
    if SC=='flat': B.evaluate("()=>{location.hash='#week-2'}"); B.wait_for_timeout(1500); print('B đang ở',B.evaluate("()=>[location.hash,document.documentElement.className]"))
    ba0,bb0=A.evaluate('()=>I8_PKX.bal()'),B.evaluate('()=>I8_PKX.bal()')
    A.evaluate(f"()=>{Q}.getElementById('bPk').click()"); A.wait_for_function(f"()=>{Q}.querySelector('.pko button')",timeout=90000); A.wait_for_timeout(1500); S('A'); print('bảng',A.evaluate(f"()=>[...{Q}.querySelectorAll('.pkp button')].map(e=>(e.classList.contains('on')?'*':'')+e.textContent+(e.disabled?'(khóa)':''))"),flush=True)
    A.wait_for_function(f"()=>{D}&&{Q}.querySelector('.pkg')&&!{Q}.querySelector('.pkg').disabled",timeout=120000); A.wait_for_timeout(8000)
    if SC=='mut':
        B.evaluate(f"()=>{Q}.getElementById('bPk').click()"); B.wait_for_function(f"()=>{D}.R&&{Q}.querySelector('.pkg')&&!{Q}.querySelector('.pkg').disabled",timeout=120000); B.wait_for_timeout(8000)
    A.evaluate(f"s=>{{const L=[...{Q}.querySelectorAll('.pkr button')],b=L.find(e=>e.textContent===s);b.click()}}",f'{STK} XP' if STK else 'Đấu vui'); A.evaluate(f"()=>{Q}.querySelector('.pkg').click()"); A.wait_for_timeout(700); S('A'); print('gửi',A.evaluate(f"()=>{Q}.getElementById('pkv').innerText"),flush=True)
    if SC=='mut':
        A.evaluate(f"()=>{Q}.querySelector('.pkg')&&0"); B.evaluate(f"()=>{Q}.querySelector('.pkg').click()"); t=time.time()
        for _ in range(60):
            ma,mb=[q.evaluate(f"()=>{{const m={D}.MCH;return [m&&m.st,m&&m.host,m&&m.s,!!{D}.D,{Q}.getElementById('note').hidden?'':{Q}.getElementById('note').innerText,document.querySelector('.pk-inv')&&!document.querySelector('.pk-inv').hidden]}}") for q in (A,B)]; print(round(time.time()-t,1),ma,mb,flush=True)
            if ma[3] and mb[3]: break
            A.wait_for_timeout(2500)
        print('ví',A.evaluate('()=>[I8_PKX.bal(),I8_PKX.today()]'),B.evaluate('()=>[I8_PKX.bal(),I8_PKX.today()]'),er); b.close(); sys.exit()
    B.wait_for_function("()=>{const e=document.querySelector('.pk-inv');return e&&!e.hidden}",timeout=60000); SC in('no','re','full','quit','close','afk') or (B.wait_for_timeout(500),S('B')); print('nhận',B.evaluate("()=>[document.querySelector('.pk-inv').innerText.replace(/\\s+/g,' '),location.hash]"),flush=True)
    if SC=='no': B.evaluate("()=>document.querySelectorAll('.pk-inv button')[1].click()"); A.wait_for_timeout(1200); S('A'); print('từ chối',A.evaluate(f"()=>[{Q}.getElementById('note').innerText,!!{D}.MCH,I8_PKX.bal()]"),er); b.close(); sys.exit()
    if SC=='time': A.wait_for_timeout(11500); S('A'); print('hết giờ',B.evaluate("()=>document.querySelector('.pk-inv').hidden"),A.evaluate(f"()=>[{Q}.getElementById('note').innerText,!!{D}.MCH,I8_PKX.bal()]"),er); b.close(); sys.exit()
    B.evaluate("()=>document.querySelector('.pk-inv .go').click()"); t=time.time(); A.wait_for_timeout(1200); S('A'); S('B')
    for _ in range(40):
        ma,mb=[q.evaluate(f"()=>{{const m={D}&&{D}.MCH,x={Q}.getElementById('pkv'),nt={Q}.getElementById('note');return [m&&m.st,m&&m.opR,m&&(m.Q||[]).length,x&&!x.hidden?x.innerText.replace(/\\s+/g,' ').slice(0,60):'',nt.hidden?'':nt.innerText.slice(0,60),!!{D}.D,C3D.inst.dbg.rm]}}") for q in (A,B)]
        print(round(time.time()-t,1),ma,mb,{k:v[-2:] for k,v in er.items()},flush=True)
        if ma[5] and mb[5]: break
        A.wait_for_timeout(2500)
    A.wait_for_function(f"()=>{D}.D",timeout=150000); B.wait_for_function(f"()=>{D}.D",timeout=150000); print('vào trận sau',round(time.time()-t,1),'ví',A.evaluate('()=>[I8_PKX.bal(),I8_PKX.today()]'),B.evaluate('()=>[I8_PKX.bal(),I8_PKX.today()]'),er,flush=True)
    for q in (A,B): q.evaluate(f"()=>{{{D}.R.setPixelRatio(.35);{D}.skip()}}")
    A.wait_for_timeout(300); 
    oa=dict(n=6,play=1,t0=1,t1=6,acc=.8,miss=.05); ob=dict(n=6,play=1,t0=1,t1=8,acc=.62,miss=.1); k=0; t0=time.time(); ra=rb=None; shot=0
    while time.time()-t0<240:
        k+=1; oa['n']=random.randint(3,8); ob['n']=random.randint(3,8)
        if SC=='quit' and ra and ra[1]>=3: B.evaluate(f"()=>{{const x={D};x.quitDuel()}}"); rb=['quit']; SC2=1
        ra=A.evaluate(FF,oa) or ra
        if not (SC=='quit' and rb==['quit']): rb=(B.evaluate(FF,ob) if not (SC=='afk' and ra and ra[1]>=3) else rb) or rb
        if SC=='close' and ra and ra[1]>=3 and not B.is_closed(): B.close(); rb=['closed']; break
        if ra and ra[1]==2 and ra[0]=='ask' and not shot: shot=1; [q.evaluate(f"()=>{D}.R.setPixelRatio(1)") for q in (A,B)]; A.wait_for_timeout(500); S('A'); S('B'); [q.evaluate(f"()=>{D}.R.setPixelRatio(.35)") for q in (A,B)]
        A.wait_for_timeout(70)
        if ra[0]=='end' and (rb[0] in('end','quit') or SC=='afk'): break
    if SC=='close':
        t1=time.time()
        while time.time()-t1<60:
            ra=A.evaluate(FF,dict(oa,n=2)); A.wait_for_timeout(300)
            if ra[0]=='end': break
    print('hết',ra,rb,f'{time.time()-t0:.0f}s',er,flush=True)
    if SC=='afk': B.evaluate(FF,dict(ob,n=60,play=0)); B.wait_for_timeout(800); print('bạn vắng quay lại',B.evaluate(FF,dict(ob,n=120,play=0)))
    A.evaluate(f"()=>{D}.R.setPixelRatio(1)"); A.wait_for_timeout(1500); S('A'); print('A',A.evaluate(f"()=>[{Q}.querySelector('.pke')?.innerText.split('\\n').slice(0,3),I8_PKX.bal(),I8_PKX.today()]"),'trước',ba0,flush=True)
    if not B.is_closed(): B.wait_for_timeout(400); S('B'); print('B',B.evaluate(f"()=>[{Q}.querySelector('.pke')?.innerText.split('\\n').slice(0,3),I8_PKX.bal(),I8_PKX.today()]"),'trước',bb0,flush=True)
    st=A.evaluate("()=>Object.keys(__store).filter(k=>/^pk\\//.test(k)||/_pk_/.test(k)).map(k=>[k.slice(0,60),__store[k].r,__store[k].cost,__store[k].s])"); print('sổ chung',st); print('phòng',A.evaluate("()=>__room.stat()"),er)
    if SC=='re':
        A.evaluate(f"()=>{Q}.querySelectorAll('.pkz button')[0].click()"); B.wait_for_function("()=>{const e=document.querySelector('.pk-inv');return e&&!e.hidden}",timeout=60000); print('đấu lại',A.evaluate(f"()=>{Q}.getElementById('pkv').innerText"),'|',B.evaluate(f"()=>{Q}.getElementById('pkv').innerText"))
        print('lời mời lại',B.evaluate("()=>{const e=document.querySelector('.pk-inv');return e&&!e.hidden?e.innerText.replace(/\\s+/g,' '):null}")); B.evaluate("()=>document.querySelector('.pk-inv .go').click()"); A.wait_for_function(f"()=>{D}.D&&{D}.D.st==='intro'",timeout=60000); B.wait_for_function(f"()=>{D}.D&&{D}.D.st==='intro'",timeout=60000); print('trận hai',A.evaluate('()=>[I8_PKX.bal(),I8_PKX.today()]'),B.evaluate('()=>[I8_PKX.bal(),I8_PKX.today()]'),er); A.wait_for_timeout(600); S('A')
    b.close()
