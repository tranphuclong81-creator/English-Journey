import sys; sys.path.insert(0,'/home/claude/town/t'); from nen import *
W,H=int(sys.argv[1]),int(sys.argv[2]); T=sys.argv[3]; touch=len(sys.argv)>4
with sync_playwright() as p:
    b=launch(p); c=b.new_context(viewport={'width':W,'height':H},has_touch=touch,is_mobile=touch); g=c.new_page()
    g.add_init_script(FAKE); g.goto(URL); g.wait_for_function('window.TT&&TT.ready&&document.querySelector("#start")',timeout=90000); g.evaluate('TT.hold=true'); g.wait_for_timeout(300); g.screenshot(path=f't/{T}0.jpg',type='jpeg',quality=85)
    g.close(); g=c.new_page(); enter(g,'Long'); g.evaluate(FAST)
    n=[0]
    def s(js,steps=30,name=''):
        if js: g.evaluate(js)
        g.evaluate('n=>{for(let i=0;i<n;i++)TT.step(.05,false);TT.step(.02,true)}',steps); n[0]+=1; g.screenshot(path=f't/{T}{n[0]}.jpg',type='jpeg',quality=85)
    s('()=>{TT.F=1}')
    s("()=>{const m=TT.marks.flatMap(k=>k.ms).find(m=>m.id==='s1');TT.warp(-42.4,.2,Math.PI);TT.ms.start(m)}",20)
    g.evaluate("()=>{TT.ms.wm=null;TT.ms.go(0);for(let i=0;i<3;i++)TT.step(.05,false)}"); g.wait_for_timeout(300)
    s(None,60); s("()=>TT.submit(['banana'])",4); g.wait_for_timeout(900); g.evaluate("()=>TT.submit(['tomato'])"); g.wait_for_timeout(900); s('()=>TT.ms.meaning()',10)
    s("()=>{TT.ms.quit();TT.warp(12,18,1);TT.enter(TT.taxi)}",30)
    s("()=>{const c=TT.taxi;c.v=9;for(let i=0;i<20;i++){c.v=9;TT.step(.05,false)}}",1)
    s("()=>{TT.exit();TT.openPhone()}",2)
    s("()=>{document.querySelector('#phone').remove();const m=TT.marks.flatMap(k=>k.ms).find(m=>m.id==='l1');TT.ms.qz=null;const S={log:m.steps.filter(x=>x.n).map((x,i)=>({g:'Nói màu túi',b:x.s[0][0].replace('{c}','red'),x:i?'It red.':'I lose my bag',s:i%3+1,f:i==1?['It is red.','Thiếu is']:null,p:TT.me.id})),v:{}};TT.ms.report({L:[1,2,3],ok:3,m,S})}",2)
    s("()=>{document.querySelector('#end').remove();TT.warp(-3.6,10.5,Math.PI)}",20)
