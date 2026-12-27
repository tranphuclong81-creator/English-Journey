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
    # bạn rời giữa chừng
    A.evaluate("()=>{const M=TT.ms,k=TT.marks.flatMap(k=>k.ms).find(m=>m.id==='s1');TT.warp(-42.4,.3,Math.PI);M.start(k,true)}"); B.wait_for_selector('#inv'); JC(B,0); A.wait_for_function('TT.ms.S&&TT.ms.S.need',timeout=9000); A.wait_for_timeout(1500); B.evaluate("()=>{for(let i=0;i<40;i++)TT.step(.05,false);TT.step(.01,true)}"); B.screenshot(path='t/h_B2.jpg',type='jpeg'); B.evaluate("TT.net.close()"); A.wait_for_timeout(9000); print(A.evaluate('[Object.keys(TT.pals).length,TT.ms.S&&{...TT.ms.S,log:0,last:0},TT.voice.on]')); A.wait_for_function("Object.keys(TT.pals).length===0",timeout=20000); A.wait_for_function("TT.ms.S&&TT.ms.S.ph==='you'",timeout=6000); ck('bạn rời thì nhân vật máy nói tiếp',True)
