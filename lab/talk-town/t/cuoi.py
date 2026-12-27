import sys; sys.path.insert(0,'/home/claude/town/t'); from nen import *
W,H=int(sys.argv[1]),int(sys.argv[2]); T=sys.argv[3]; touch=sys.argv[4]=='1'
with sync_playwright() as p:
    b=launch(p); c=b.new_context(viewport={'width':W,'height':H},has_touch=touch,is_mobile=touch); g=c.new_page(); g.add_init_script(FAKE); g.goto(URL); g.wait_for_function('window.TT&&TT.ready&&document.querySelector("#start")',timeout=90000); g.evaluate("TT.hold=true"); g.wait_for_timeout(300); n=0
    def s(js='()=>0',k=20):
        global n
        g.evaluate(js); g.evaluate('n=>{for(let i=0;i<n;i++)TT.step(.05,false);TT.step(.02,true)}',k); g.screenshot(path=f't/{T}{n}.jpg',type='jpeg',quality=85); n+=1
    s(k=1); g.close(); g=c.new_page(); enter(g,'Long',seen=False); g.evaluate(FAST); s(k=2); g.evaluate("document.querySelectorAll('.pn').forEach(e=>e.remove())")
    s("()=>{window.mk=i=>TT.marks.flatMap(k=>k.ms).find(m=>m.id===i);TT.warp(8,16.2,0);TT.ms.brief([mk('r2')])}",2); g.evaluate("document.querySelectorAll('.pn').forEach(e=>e.remove())")
    g.evaluate("()=>{const q=TT.taxi.g;q.position.set(0,0,18.8);q.rotation.y=-Math.PI/2;TT.enter(TT.taxi);TT.ms.start(mk('r2'),true);const M=TT.ms;M.S.ride=1;M.go(4);TT.car.v=8;for(let i=0;i<12;i++)TT.step(.05,false)}"); g.wait_for_timeout(60); s(k=6)
    g.evaluate("()=>{TT.ms.quit();TT.warp(-42,41,Math.PI);TT.ms.start(mk('p3'),true);TT.ms.put({fx:'leoin',fxk:1});TT.ms.put({fx:'dance',fxk:4,ph:'x'})}"); s(k=25)
    g.evaluate("()=>{TT.ms.quit();TT.warp(0,12,0);const m=mk('r1');TT.ms.finish([null,m],{log:[],v:{}},false);TT.ms.qz.L=m.words.slice(0,3);TT.ms.quizGo()}"); s(k=5); g.evaluate("()=>{TT.ms.qz=null;document.querySelector('#q').hidden=true;TT.ms.tools([]);TT.net.code='K7MWX';TT.net.state=()=>({ok:true,live:1,n:1});TT.openFriends()}"); s(k=2)
