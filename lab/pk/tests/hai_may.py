# Hai máy đấu PK thật với nhau qua đường truyền giả lập: đo hai máy lệch nhau bao nhiêu, kết quả có khớp không.
# python3 lab/pk/tests/hai_may.py <cổng web> <kiểu máy A> <kiểu máy B> <tình huống> [tên tệp mã]
#   kiểu máy: 3d | nhe        tình huống: thuong | giat (máy B khựng) | dut (luồng nghe đứt) | an (B che màn hình 20 giây) | tailai (B mất mạng 25 giây) | thoat | cam (sổ từ chối đường riêng) | lai (đấu lại lần hai)
import sys,json,time,random,subprocess,os
from playwright.sync_api import sync_playwright
PORT,KA,KB,TH=sys.argv[1:5]; DB=int(os.environ.get('DB','2')); NONE=int(os.environ.get('NONE','1')); D0=os.path.dirname(os.path.abspath(__file__))+'/../../on/'; RP=int(os.environ.get('RP','8791')); random.seed(int(os.environ.get('SEED','4')))
rl=subprocess.Popen(['python3',D0+'phong_relay.py',str(RP)]); time.sleep(.6); PJ=open(D0+'phong.js',encoding='utf8').read()
MP={'3d':"((C3D.inst.dbg.PK||{}).dbg||{})",'nhe':"((window.I8_NHE&&I8_NHE.pk&&I8_NHE.pk.dbg)||{})"}
TICK="""()=>{window.__L=[];let k='';setInterval(()=>{const X=%s,d=X.D;if(!d)return;const s=d.st+d.n;if(s!==k){k=s;__L.push([d.st,d.n,Date.now(),d.hp.slice()])}
 if(window.__auto&&d.st==='ask'&&d.pick[0]<0&&!d.meNo){if(d.__k!==d.n){d.__k=d.n;d.__w=1+Math.random()*4;d.__ok=Math.random()<__acc;d.__no=Math.random()<.08}if(!d.__no&&d.clk-d.t0-d.hold>d.__w)X.choose(0,d.__ok?d.ai:(d.ai+1)%%d.op.length)}},15)}"""
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-background-timer-throttling','--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding']); er={'A':[],'B':[]}
    def mo(nm,kind,ten):
        c=b.new_context(viewport={'width':520,'height':330}); g=c.new_page(); g.on('pageerror',lambda e:er[nm].append(str(e)[:300])); g.on('console',lambda m:er[nm].append(m.text[:300]) if m.type=='error' and 'ERR_' not in m.text and 'Failed to load' not in m.text and 'NaN' not in m.text else 0)
        c.route('**/*three*.js',lambda r:r.fulfill(path='/tmp/n/package/build/three.min.js',content_type='text/javascript') if 'jsdelivr' in r.request.url else r.continue_())
        pre="try{sessionStorage.setItem('i8-gate','1');localStorage.setItem('i8-ban','%s');localStorage.setItem('i8-track','ielts');localStorage.setItem('i8-muot','[0,30]')}catch(e){}"%('3d' if kind=='3d' else 'nhe')
        if kind=='nhe': pre+=";{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return/webgl/.test(t)?null:g.call(this,t,...a)}}"
        # đồng hồ hai máy cố tình lệch nhau
        if nm=='B': pre+=";{const n=Date.now.bind(Date);window.__that=n;Date.now=()=>n()+%d}"%int(os.environ.get('LECH','47000'))
        else: pre+=";window.__that=Date.now.bind(Date)"
        o=json.dumps(dict(port=RP,me=nm.lower(),by='u-'+nm+'-0123456789abcdef',name=ten,own=0,wait=0,none=NONE,lag=40,jit=60,track='ielts',gat=1,db=DB),ensure_ascii=False)
        g.add_init_script(pre+';window.PHONG='+o+';'+PJ); g.goto(f'http://127.0.0.1:{PORT}/index.html'); return g
    A=mo('A',KA,'Lan Anh'); B=mo('B',KB,'Minh Khoa'); G={'A':(A,KA),'B':(B,KB)}
    for g,k in G.values():
        if k=='3d': g.wait_for_function("()=>window.C3D&&C3D.inst&&C3D.inst.dbg&&C3D.inst.dbg.me&&C3D.inst.here&&C3D.inst.here()",timeout=150000)
        else: g.wait_for_timeout(6000); g.evaluate("()=>{if(location.hash!=='#room')location.hash='#room'}"); g.wait_for_timeout(2500)
        g.evaluate("()=>document.querySelectorAll('.ach-modal,.hn-o,.nm-modal').forEach(e=>e.remove())")
    for g,k in G.values():
        if k=='3d': g.evaluate("async()=>{const d=C3D.inst.dbg;d.pkOpen();for(let i=0;i<900&&!(d.PK&&d.PK.dbg);i++)await new Promise(r=>setTimeout(r,100));await d.PK.dbg.prepare(()=>{});const X=d.PK.dbg;X.R.render=()=>{};}")
        else: g.evaluate("async()=>{const m=await I8_NHE.pkInst();const X=I8_NHE.pk.dbg;await X.chuanBi()}")
        g.evaluate(TICK%MP[k].replace('%','%%')); g.evaluate("()=>{window.__auto=1;window.__acc=.7}")
    A.wait_for_timeout(1500)
    ask={'3d':"()=>{const X=%s,p=[...C3D.inst.dbg.peers.values()].filter(p=>!p.pal)[0];if(!p)return 'không thấy bạn';C3D.inst.dbg.me&&0;X.sendAsk(p,0,'mix');return 1}"%MP['3d'],'nhe':"()=>{const X=%s,q=I8_LINE.peers().find(p=>!p.isMe&&p.presence&&p.presence.v===1);if(!q)return 'không thấy bạn';const s=q.presence;X.sendAsk({peer:q.peer,uid:q.by,n:s.n,o:false,l:[s.l[0],s.l[1]]},0,'mix');return 1}"%MP['nhe']}
    if TH=='cam': [g.evaluate("()=>{window.KDUEL='invalid_argument'}") for g,_ in G.values()]
    t0=time.time(); print('mời',A.evaluate(ask[KA])); B.wait_for_function("()=>[...document.querySelectorAll('.pk-inv .go,.pk-inv button')].some(b=>b.offsetParent)",timeout=12000); print('lời mời tới sau %.1f giây'%(time.time()-t0)); t1=time.time(); B.evaluate("()=>(document.querySelector('.pk-inv .go')||document.querySelector('.pk-inv button')).click()")
    for g,k in G.values(): g.wait_for_function("()=>!!%s.D"%MP[k],timeout=90000)
    print('vào trận sau %.1f giây'%(time.time()-t1),flush=True)
    for g,k in G.values():
        if k=='3d': g.evaluate("()=>%s.skip()"%MP['3d']); g.evaluate("()=>%s.skip()"%MP['3d'])
    st=lambda n:G[n][0].evaluate("()=>{const d=%s.D;return d?[d.st,d.n,d.hp,d.win,d.ff||'',d.log.map(l=>l.ok?1:0).join('')]:null}"%MP[G[n][1]])
    done=0; lam=0; t=time.time()
    while time.time()-t<300:
        A.wait_for_timeout(400); a,q=st('A'),st('B')
        if a and a[1]>=3 and not lam:
            lam=1
            if TH=='giat': B.evaluate("()=>{setInterval(()=>{const e=performance.now()+1400+Math.random()*1500;while(performance.now()<e);},4200)}")
            if TH=='dut': [g.evaluate("()=>{window.KCAM=1}") for g,_ in G.values()]
            if TH=='an': B.evaluate("()=>{const r=requestAnimationFrame;window.requestAnimationFrame=f=>setTimeout(()=>r(f),20000);setTimeout(()=>{window.requestAnimationFrame=r},19000)}")
            if TH=='tailai': B.evaluate("()=>{window.KFAIL='unavailable';window.KCAM=1;setTimeout(()=>{window.KFAIL='';window.KCAM=0},25000)}")
            if TH=='thoat': B.evaluate("()=>{%s.%s()}"%(MP[KB],'quitDuel' if KB=='3d' else 'thoatTran'))
        if a and a[0]=='end' and (not q or q[0]=='end'): break
        if not a: break
    print('A',st('A')); print('B',st('B')); LA,LB=A.evaluate("()=>__L"),B.evaluate("()=>__L"); L2={(x[0],x[1]):x for x in LB}; lech=int(os.environ.get('LECH','47000')); R={}
    for x in LA:
        y=L2.get((x[0],x[1]))
        if y and x[0] in('ask','show','fin'): R.setdefault(x[0],[]).append(y[2]-lech-x[2])
    for k,v in R.items(): print({'ask':'ra câu hỏi','show':'mở đáp án','fin':'hết trận'}[k],'B lệch A (ms):',v,'| lớn nhất',max(map(abs,v)))
    if TH=='lai':
        A.evaluate("()=>{%s.D.ff='';const r=document.getElementById('c3dHost'),q=[...((r&&r.shadowRoot)||document).querySelectorAll('.pkz button'),...document.querySelectorAll('.nhe .p-e button,.p-e button')].find(b=>/Đấu lại/.test(b.textContent));q.click()}"%MP[KA]); B.wait_for_function("()=>[...document.querySelectorAll('.pk-inv button')].some(b=>b.offsetParent)",timeout=12000); B.evaluate("()=>(document.querySelector('.pk-inv .go')||document.querySelector('.pk-inv button')).click()"); A.wait_for_timeout(26000); print('đấu lại',st('A'),st('B'))
    print('dữ liệu',A.evaluate("()=>[PLOG.kho,PLOG.duel,PLOG.hoi,PLOG.dmax,window.I8_LINE.diag()]"),'giây',round(time.time()-t)); print('lỗi',er); b.close()
finally: rl.kill()
