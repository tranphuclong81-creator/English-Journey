import sys; sys.path.insert(0,'/home/claude/town/t'); from nen import *
W,H=int(sys.argv[1]),int(sys.argv[2]); T=sys.argv[3]; touch=sys.argv[4]=='1'; L=sys.argv[5:]
with sync_playwright() as p:
    b=launch(p); c=b.new_context(viewport={'width':W,'height':H},has_touch=touch,is_mobile=touch); g=c.new_page(); enter(g,'Long'); g.evaluate(FAST)
    for n,q in enumerate(L):
        m,i=q.split(':')[:2]; ph=(q.split(':')+[''])[2]
        g.evaluate("([m,i])=>{TT.F=1;const M=TT.ms;if(M.S)M.quit();if(TT.car)TT.exit();const k=TT.marks.flatMap(k=>k.ms.map(q=>[q,k])).find(q=>q[0].id===m);TT.warp(k[1].x,k[1].z,k[1].ry);M.start(k[0],true);const st=k[0].steps[i];if(st.n){const n=TT.npc[st.n];n.g.visible=true;const a=n.g.position,r=n.g.rotation.y,far=['grace','tom','dan','cole','hill'].includes(st.n)?2:1.55;if(M.S)TT.warp(a.x+Math.sin(r)*far,a.z+Math.cos(r)*far)}M.go(+i)}",[m,int(i)])
        g.wait_for_timeout(120); g.evaluate("()=>{for(let i=0;i<4;i++)TT.step(.05,false)}"); g.wait_for_timeout(500)
        if ph=='x': g.evaluate("()=>{const M=TT.ms;if(M.items){const o=M.items[2];TT.warp(o.x,o.z+3.2,Math.PI)}}")
        g.evaluate("()=>{for(let i=0;i<50;i++)TT.step(.04,false);TT.step(.02,true)}"); g.screenshot(path=f't/{T}{n}.jpg',type='jpeg',quality=85)
