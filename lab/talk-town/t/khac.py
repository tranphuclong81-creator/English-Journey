import sys; sys.path.insert(0,'/home/claude/town/t'); from nen import *
with sync_playwright() as p:
    b=launch(p); g=b.new_page(viewport={'width':1000,'height':600}); enter(g,'Long'); g.evaluate(FAST)
    print('đi tới được', g.evaluate('''()=>{const W=TT.world,st=.25,N=Math.round(148/st),V=new Uint8Array(N*N),ok=(i,j)=>{const q={x:-74+i*st,z:-74+j*st},a=q.x,b=q.z;for(const s of W.solids)if(a>s.x0-.33&&a<s.x1+.33&&b>s.z0-.33&&b<s.z1+.33)return false;return true},I=v=>Math.round((v+74)/st);const Q=[[I(0),I(12)]];V[Q[0][0]*N+Q[0][1]]=1;while(Q.length){const[i,j]=Q.pop();for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const x=i+a,y=j+b;if(x<0||y<0||x>=N||y>=N||V[x*N+y])continue;if(!ok(x,y))continue;V[x*N+y]=1;Q.push([x,y])}}
      const near=(x,z,r)=>{for(let i=I(x-r);i<=I(x+r);i++)for(let j=I(z-r);j<=I(z+r);j++)if(V[i*N+j]&&Math.hypot(-74+i*st-x,-74+j*st-z)<r)return true;return false};const bad=[];for(const k of TT.marks)if(!near(k.x,k.z,1.2))bad.push('mốc '+k.ms[0].id);for(const k in TT.npc){const q=TT.npc[k].g.position;if(!near(q.x,q.z,2.2))bad.push(k)}for(const d of W.doors)if(!near(d.x,d.z,1.2))bad.push('cửa '+d.n);
      for(const[n,x,z]of[['hộp giày',-42.9,-5.7],['hộp cuối',-39,-5.7],['áo khoác',-38.6,1.9],['áo khoác cuối',-35,1.9],['chìa khoá',-43.5,-47.6],['chìa cuối',-40.5,-47.6],['túi',34.6,-47.5],['túi cuối',39.4,-47.5],['quà',-6.7,36.6],['quà cuối',-.5,36.6],['phòng thử',-48.2,-3.6],['bảo tàng',0,-33.6],['ga',42,52]])if(!near(x,z,1.2))bad.push(n);return bad.length?bad:'mọi chỗ'}'''))
    print('vẽ', g.evaluate("()=>{TT.step(.02,true);return 1}"), g.evaluate("(()=>{let n=0,c=0;TT.scene.traverseVisible(o=>{if(o.isMesh){c++;n+=(o.geometry.index?o.geometry.index.count:o.geometry.attributes.position.count)/3}});return [c,Math.round(n)]})()"))
    # mic luôn mở
    st="()=>{for(let i=0;i<3;i++)TT.step(.05,false)}"
    g.evaluate("()=>{const p=TT.peds[0];p.g.position.set(1,.15,13);TT.warp(0,13,Math.PI/2);window.SAYS=[];const o=TT.say;TT.say=(k,t)=>{SAYS.push(t);return o(k,t)}}"); g.evaluate(st)
    for t in ['hello','how are you today','where is the bank please','what is your name']:
        g.evaluate("t=>HEAR(t)",t); g.wait_for_timeout(200)
    print('người đi đường',g.evaluate('SAYS'))
    g.evaluate("()=>{const M=TT.ms,k=TT.marks.flatMap(k=>k.ms).find(m=>m.id==='s1');TT.warp(-42.4,.2,Math.PI);M.start(k,true)}"); g.evaluate(st); g.wait_for_timeout(200)
    ph=lambda:g.evaluate("[TT.ms.S.i,TT.ms.S.ph,TT.ms.S.miss,TT.ms.S.hint]")
    print('lượt em',ph()); g.evaluate("()=>{HEAR('hello can I help you')}"); g.wait_for_timeout(200); print('tiếng loa vọng vào mic (phải bị bỏ)',ph())
    g.evaluate("()=>{SRS.abort()}"); g.wait_for_timeout(400); print('mic tự mở lại',g.evaluate("[TT.mic.st,!!SRS.live]"))
    g.wait_for_timeout(500); g.evaluate("()=>HEAR(\"yes I'm looking for a\",false)"); g.wait_for_timeout(300); g.evaluate("()=>HEAR(\"yes I'm looking for a t shirt\",false)"); g.wait_for_timeout(600); print('đang nói dở',ph()); g.wait_for_timeout(700); print('nói xong 0,85 giây thì nhận luôn, không đợi chốt',ph()); g.evaluate("()=>HEAR(\"yes I'm looking for a t shirt\")"); g.wait_for_timeout(300); print('câu chốt không tính lần nữa',ph())
    g.wait_for_timeout(600); g.evaluate(st); g.wait_for_timeout(300)
    print('màu',g.evaluate("TT.ms.vars().c.e"),ph()); 
    for t in ['purple','can you say that again','i do not know','elephant']:
        g.evaluate("t=>HEAR(t)",t); g.wait_for_timeout(800); print('  nói sai:',t,ph(),g.evaluate("TT.ms.S.last[0]"),'|',g.evaluate("document.querySelector('#mod').hidden?'':document.querySelector('#mod').innerText").replace('\n',' / '),'|',g.inner_text('#tools').replace('\n',' '))
    g.evaluate("TT.mic.mute(true)"); print('tắt mic',g.evaluate("TT.mic.st")); g.evaluate("TT.mic.mute(false)"); g.wait_for_timeout(300); print('bật lại',g.evaluate("TT.mic.st"))
    # gõ thay nói
    g.keyboard.press('t'); g.keyboard.type(g.evaluate("TT.ms.vars().c.e")); g.keyboard.press('Enter'); g.wait_for_timeout(700); print('gõ phím',ph())
    # đi thật bằng phím
    g.evaluate("()=>{TT.ms.quit();TT.warp(-42,12,Math.PI);document.activeElement.blur()}"); g.keyboard.down('w'); g.evaluate("()=>{for(let i=0;i<45;i++)TT.step(.05,false)}"); g.keyboard.up('w'); print('đi bằng phím W qua cửa hàng',g.evaluate("[TT.pl.g.position.x.toFixed(1),TT.pl.g.position.z.toFixed(1)]"))
    g.evaluate("()=>{TT.warp(8,16.4,0);TT.step(.05,false)}"); print(g.inner_text('#act')); g.evaluate("()=>{TT.warp(TT.taxi.g.position.x+2,TT.taxi.g.position.z+1.6);TT.step(.05,false)}"); print(g.inner_text('#act')); g.keyboard.press('e'); g.keyboard.down('w'); g.evaluate("()=>{for(let i=0;i<40;i++)TT.step(.05,false)}"); g.keyboard.up('w'); print('lái xe',g.evaluate("[TT.car&&TT.car.v.toFixed(1),TT.taxi.g.position.x.toFixed(1)]"))
    g.evaluate("()=>{for(let i=0;i<4000;i++)TT.step(.05,false)}"); print('chạy 200 giây trong game không lỗi')
