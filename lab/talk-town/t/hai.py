import sys; sys.path.insert(0,'/home/claude/town/t'); from nen import *
MODE=sys.argv[1]
NETS={'rtc':"{mqtt:['ws://127.0.0.1:8901'],peer:{host:'127.0.0.1',port:8902,path:'/p'},ice:[]}",'mqtt':"{mqtt:['ws://127.0.0.1:8901'],peer:false,ice:[]}",'pj':"{mqtt:[],peer:{host:'127.0.0.1',port:8902,path:'/p'},ice:[]}"}
ck=lambda n,v:print(('ĐƯỢC ' if v else 'HỎNG ')+n,'' if v is True else v,flush=True)
JC=lambda g,n:g.evaluate('n=>document.querySelectorAll("#inv .b")[n].click()',n)
with sync_playwright() as p:
    b=launch(p); P=[]
    for nm in ['Long','Nam']:
        c=b.new_context(viewport={'width':1000,'height':600},permissions=['microphone']); g=c.new_page(); g.add_init_script('window.TT_NET='+NETS[MODE]+(';delete window.RTCPeerConnection' if MODE=='mqtt' else '')); P.append(g)
    A,B=P; enter(A,'Long'); A.evaluate(FAST); A.evaluate("()=>{TT.net.open('ABCDE',true)}"); enter(B,'Nam','abcde'); B.evaluate(FAST)
    RUN="()=>{clearInterval(window.RI);window.RI=setInterval(()=>{for(let i=0;i<2;i++)TT.step(.05,false)},60)}"
    for g in P: g.evaluate(RUN)
    for g in P: g.wait_for_function('Object.keys(TT.pals).length===1',timeout=25000)
    ck('hai bạn thấy nhau',True)
    if MODE=='rtc':
        for g in P: g.wait_for_function('Object.values(TT.net.peers)[0].live',timeout=20000)
        A.wait_for_timeout(1500); ck('nối thẳng, nghe tiếng nhau',[g.evaluate("(async()=>{const p=Object.values(TT.net.peers)[0];const s=await p.pc.getStats();let b=0;s.forEach(x=>{if(x.type==='inbound-rtp')b+=x.bytesReceived});return [p.dc.readyState,b>500,!!p.au]})()") for g in P])
    A.evaluate("TT.warp(-5,12,0)"); B.wait_for_timeout(1800); ck('bạn thấy mình di chuyển',B.evaluate("(()=>{const q=Object.values(TT.pals)[0].p.g.position;return Math.hypot(q.x+5,q.z-12)<1})()"))
    A.evaluate("TT.submit(['hello my friend'])"); B.wait_for_timeout(600); ck('bong bóng lời',B.evaluate("Object.values(TT.pals)[0].p.tag.q&&Object.values(TT.pals)[0].p.tag.q.textContent")=='hello my friend')
    # xe
    A.evaluate("()=>{const q=TT.taxi.g.position;TT.warp(q.x,q.z-2);TT.enter(TT.taxi)}"); A.wait_for_timeout(1500); ck('bạn thấy mình lái xe',B.evaluate("Object.values(TT.pals)[0].car")==0)
    B.evaluate("()=>{const q=TT.taxi.g.position;TT.warp(q.x,q.z-2.2)}"); B.wait_for_timeout(500); t=B.inner_text('#act'); B.evaluate("()=>[...document.querySelectorAll('#act .b')].pop().click()"); A.evaluate("()=>{const q=TT.taxi.g.position;q.x-=6}"); B.wait_for_timeout(1500); ck('đi nhờ xe: '+t.replace('\n',' '),B.evaluate("Math.abs(TT.pl.g.position.x-TT.taxi.g.position.x)<.5&&!!TT.ride"))
    B.evaluate("TT.leaveRide()"); A.evaluate("TT.exit()"); B.wait_for_timeout(900); ck('xuống xe',B.evaluate("Object.values(TT.pals)[0].car")==None)
    # nhiệm vụ: Nam nhập vai Lily
    A.evaluate("()=>{const M=TT.ms,k=TT.marks.flatMap(k=>k.ms).find(m=>m.id==='s1');TT.warp(-42.4,.3,Math.PI);M.start(k,true)}")
    B.wait_for_selector('#inv',timeout=8000); ck('lời mời: '+B.inner_text('#inv').replace('\n',' | '),True); print('   chạm',B.evaluate("(()=>{const r=document.querySelector('#inv .b').getBoundingClientRect(),e=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return[r.x,r.y,e.tagName,e.id,e.textContent.slice(0,30)]})()")); JC(B,0); A.wait_for_function('TT.ms.S&&TT.ms.S.by',timeout=8000)
    seen=[]; import time; t0=time.time(); shot=0; lastA=lastB=None
    while time.time()-t0<70:
        s=A.evaluate("()=>{const M=TT.ms,S=M.S;if(!S)return null;const st=M.step,t=M.target;if(S.ph==='go'&&t){const p=TT.pl.g.position;p.x=t[0]+.3;p.z=t[1]+(st.t?0:1.5)}return{ph:S.ph,i:S.i,need:S.need,k:S.k,s:st&&st.s?M.f(st.s[0][0]):'',l:S.line&&M.f(S.line[0])}}")
        if not s: break
        if s['need'] and lastB!=s['k']:
            q=B.evaluate("()=>TT.ms.S&&TT.ms.S.need?[TT.ms.S.k,document.querySelector('.W').innerText,document.querySelector('#goal').innerText,TT.role]:null")
            if q and q[0]==s['k']:
                if shot==0: B.evaluate("()=>{for(let i=0;i<30;i++)TT.step(.05,false);TT.step(.01,true)}"); B.screenshot(path=f't/h_{MODE}_B.jpg',type='jpeg',quality=85); A.evaluate("TT.step(.01,true)"); A.screenshot(path=f't/h_{MODE}_A.jpg',type='jpeg',quality=85); shot=1
                lastB=s['k']; seen.append(('Nam',s['l'])); B.evaluate("t=>TT.submit([t])",s['l'])
        if s['ph']=='you' and lastA!=s['k']: lastA=s['k']; seen.append(('Long',s['s'])); A.evaluate("t=>TT.submit([t])",s['s'])
        A.wait_for_timeout(60)
    A.wait_for_timeout(700)
    ck('hội thoại hai người, %d câu'%len(seen),A.evaluate("!!TT.ms.qz")); ck('cả hai cùng tới phần đúc kết',B.evaluate("!!TT.ms.qz")); print('   ',seen[:6])
    ck('bảng đúc kết A',A.evaluate('QUIZ()')); ck('bảng đúc kết B',B.evaluate('QUIZ()')); print('   ',B.inner_text('#end p >> nth=0'))
    for g in P: g.evaluate("document.querySelectorAll('.pn').forEach(e=>e.remove())")
    # đi cùng, chia lượt
    A.evaluate("()=>{const M=TT.ms,k=TT.marks.flatMap(k=>k.ms).find(m=>m.id==='h1');TT.warp(-43.4,-45,Math.PI);M.start(k,true)}"); B.wait_for_selector('#inv'); JC(B,1); A.wait_for_function('TT.ms.S&&TT.ms.S.mem.length',timeout=8000); who=[]; la=None; t0=time.time()
    while time.time()-t0<50:
        s=A.evaluate("()=>{const M=TT.ms,S=M.S;if(!S)return null;const st=M.step;return{ph:S.ph,i:S.i,k:S.k,me:S.turn===TT.me.id,s:st&&st.s?M.f(st.s[0][0]):''}}")
        if not s or s['ph']=='pick': break
        if s['ph']=='you' and la!=s['k']:
            g=A if s['me'] else B
            if g.evaluate("TT.ms.S&&TT.ms.S.k")==s['k']: la=s['k']; who.append('Long' if s['me'] else 'Nam'); g.evaluate("t=>TT.submit([t])",s['s'])
        A.wait_for_timeout(60)
    ck('chia lượt: '+' '.join(who),len(set(who))==2)
    n=A.evaluate("()=>{const v=TT.ms.vars().r.v;return TT.ms.items.findIndex(x=>x.val===v)}"); B.wait_for_function('TT.ms.items'); B.evaluate('n=>TT.ms.pick(n)',n); A.wait_for_timeout(1500); print(n,[g.evaluate('(()=>{const M=TT.ms;return[M.S&&{...M.S,log:0},!!M.qz,M.mine,M.items&&M.items.map(x=>x.val)]})()') for g in P]); ck('bạn lấy đồ giúp',A.evaluate('!!TT.ms.qz'))
    for g in P: g.evaluate("()=>{TT.ms.qz=null;document.querySelector('#q').hidden=true;TT.ms.tools([])}")
    # thẻ nói chuyện
    A.evaluate("TT.warp(0,20,0)"); B.evaluate("TT.warp(1.5,20,0)"); A.wait_for_timeout(1500); ck('nút nói chuyện: '+A.inner_text('#act').replace('\n',' '),'Nói chuyện' in A.inner_text('#act')); A.evaluate("()=>TT.act()"); A.evaluate("()=>[...document.querySelectorAll('#cd .b')].find(x=>x.textContent.includes('Party')).click()")
    for r in range(5):
        for ph in ['ask','ans']:
            for g in P:
                g.wait_for_function(f"!TT.ms.cards||TT.ms.cards.i==={r}&&TT.ms.cards.ph==='{ph}'",timeout=6000)
            g=A if A.evaluate("TT.ms.cards.who===TT.me.id") else B; q=A.evaluate("document.querySelector('.W').innerText") if g is A else B.evaluate("document.querySelector('.W').innerText")
            g.evaluate("t=>TT.submit([t])",q.replace('\n',' ') if ph=='ask' else 'I like my birthday very much')
    A.wait_for_timeout(2500); ck('thẻ hỏi đáp chạy hết 5 câu',A.evaluate("TT.ms.cards===null")and B.evaluate("TT.ms.cards===null"))
    # bạn rời giữa chừng
    A.evaluate("()=>{const M=TT.ms,k=TT.marks.flatMap(k=>k.ms).find(m=>m.id==='s1');TT.warp(-42.4,.3,Math.PI);M.start(k,true)}"); B.wait_for_selector('#inv'); JC(B,0); A.wait_for_function('TT.ms.S&&TT.ms.S.by',timeout=9000); B.evaluate("TT.net.close()"); A.wait_for_function("Object.keys(TT.pals).length===0",timeout=20000); A.wait_for_function("TT.ms.S&&TT.ms.S.ph==='you'",timeout=6000); ck('bạn rời thì nhân vật máy nói tiếp',True)
