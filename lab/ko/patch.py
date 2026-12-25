# Nối phần Nốc ao vào js/class3d.js. Chạy từ thư mục gốc, sau lab/dam/patch.py: python3 lab/ko/patch.py
# Toàn bộ trò nằm ở lab/ko/ko.js (chép sang js/class3d-ko.js); ở đây chỉ có các chỗ gọi sang.
import json,sys,shutil
f='js/class3d.js'; L=[
 # nạp tệp sau khi vào web, kèm bộ đồ nghề
 ("/* ==== hết phần đấm bạn ==== */\n","""/* ==== hết phần đấm bạn ==== */
/* Nốc ao: đủ mười cú thì bất tỉnh, đỡ, dội nước… nằm ở js/class3d-ko.js. Chưa nạp xong hoặc thiếu tệp thì KO là null */
let KO=null;const koKit=()=>({T,S,M,Cut,sph,cyl,cap,tor,keep5,matP,G_,burst,puff,canvasTex,el,$,wrap,A,num,clamp,rnd,say,note,ten2,peers,gone,push,doing,hit:damHit,heal:damHeal,head:damHead,pop:damPop,snd:damSnd,ok:damOk,tt:()=>tt,shown:()=>shown,typing:()=>!!host.shadowRoot.activeElement&&/INPUT|TEXTAREA|SELECT/.test(host.shadowRoot.activeElement.tagName),free:()=>ready&&!moving&&!seat&&!talking&&!OV&&!FC.state().running,still(){walkIn=0},shake(v){dmK=Math.max(dmK,v)},cam,long:()=>damLong(),learn(){const w=A.world&&A.world.plan?A.world.plan().find(x=>x.k==='week'&&x.f):null;w?w.f():studyPanel()},emit(k,to,x){ev={n:ev.n+1,k,to:to||'',...x};push(1)},punch(p){const c=damDir(me,p);damDo(me,p,c,1);ev={n:ev.n+1,k:'dam',to:p.peer,c};push(1)},get me(){return me},get rm(){return rm},get FD(){return FD}});
function koLoad(){const s=document.createElement('script');s.src=C3D_BASE+'class3d-ko.js';s.onload=()=>{try{KO=window.C3D_KO(koKit())}catch(e){console.error(e)}};document.head.append(s)}
"""),
 ("raf=requestAnimationFrame(frame);push(1);setTimeout(()=>vprep(['k']),300)}","raf=requestAnimationFrame(frame);push(1);setTimeout(()=>vprep(['k']),300);koLoad()}"),
 # tin gửi đi, tin nhận về
 ("...(me.mz&&me.mz.h?{x:me.mz.h}:0),m:","...(me.mz&&me.mz.h?{x:me.mz.h}:0),...(KO?KO.st():0),m:"),
 ("if(x!==(a.mx||'')){a.mx=x;damSet(a,x)}}","if(x!==(a.mx||'')){a.mx=x;damSet(a,x)}if(KO)KO.sync(a,s.b)}"),
 ("damHear(a,e,!!myPeer&&e.to===myPeer);else if(okAct","damHear(a,e,!!myPeer&&e.to===myPeer);else if(KO&&KO.hear(a,e,!!myPeer&&e.to===myPeer));else if(okAct"),
 ("const lab=a.kx?","const lab=a.ko?KO.lab(a):a.kx?"),
 # cú đấm
 ("if(!b.c||gone(b))return;if(own!==2||a===b||b!==me)damHit(b,c);","if(!b.c||gone(b)||KO&&KO.block(a,b))return;if(own!==2||a===b||b!==me)damHit(b,c);if(KO)KO.hit(a,b,c);"),
 ("},1+Math.min(.5,(b.mz?b.mz.h.length:0)*.045))}","},1+Math.min(.5,(b.mz?b.mz.h.length:0)*.045)+(KO?KO.big(a,b):0))}"),
 ("const DMB=new Set(['st','wk',","const DMB=new Set(['web','game','st','wk',"),
 ("damNo=p=>gone(p)||","damNo=p=>gone(p)||p.ko||"),
 ("damOk=()=>ready&&","damOk=()=>ready&&!me.ko&&"),
 ("const DMQ=new Set([1,12,14,15]);","const DMQ=new Set([1,12,14,15,18]);"),
 ("function damBtn(){const p=damFind(),b=$('aP'),n=p?p.name:'';","function damBtn(){const p=damFind();if(KO&&KO.btn(p)){dmT=null;dmN='#';return}const b=$('aP'),n=p?p.name:'';"),
 ("function damGo(p){","function damGo(p){if(KO&&KO.go(p))return true;"),
 ("if(!damTap(RC0))FD.click(RC0)","if(!(KO&&KO.tap(RC0))&&!damTap(RC0))FD.click(RC0)"),
 ("const c=damAc();if(!c||c.state!=='running')return;","const c=damAc();if(!k||!c||c.state!=='running')return;"),
 ("  if(k==='go'){n(1500,","  if(typeof k==='function')k(o,n);else if(k==='go'){n(1500,"),
 # đang nằm thì không đi, không nhảy, không múa, không bấm gì trong phòng
 ("+joy.y,l=Math.hypot(x,y);","+joy.y,l=me.ko||me.lk?0:Math.hypot(x,y);"),
 ("function jump(){if(FD&&FD.focus)return;","function jump(){if(me.ko||me.lk||FD&&FD.focus)return;"),
 ("function shine(){if(me.shine>0)return;","function shine(){if(me.ko||me.hn||me.shine>0)return;"),
 ("function emo(a){","function emo(a){if(me.ko||me.lk)return;"),
 ("function use(){if(!near||","function use(){if(!near||me.ko||me.lk||"),
 ("if(moving||n===rm&&!old5(n))return;","if(moving||n===rm&&!old5(n)||KO&&!old5(n)&&KO.hold(n))return;"),
 # dáng nằm và nhịp chạy
 ("damStep(a,dt,t);if(a.c.s.xp)","damStep(a,dt,t);if(KO)KO.pose(a,dt,t);if(a.c.s.xp)"),
 ("fxRun(dt);damRun(dt);","fxRun(dt);damRun(dt);if(KO)KO.step(dt);"),
 ("const fv=rm&&FD&&FD.view(gp,gt,port);","const fv=KO&&KO.view(gp,gt,port)||rm&&FD&&FD.view(gp,gt,port);"),
 ("&&!A.keep)FC.pause();leave()}","&&!A.keep)FC.pause();if(KO)KO.leave();leave()}"),
 ("push();OV.draw(dt,tt,raw)","if(KO)KO.step(dt);push();OV.draw(dt,tt,raw)"),
 # nhận lời PK lúc đang nằm thì tỉnh ngay
 ("async function toClass(){","async function toClass(){if(KO)KO.leave();"),
 ("const dbg={damSet,","const dbg={get KO(){return KO},damSet,"),
]
s=open(f,encoding='utf8').read()
if 'let KO=null' in s: print('đã nối nốc ao rồi')
else:
    for i,(a,b) in enumerate(L): n=s.count(a); assert n==1,(i,n,a[:90]); s=s.replace(a,b)
    open(f,'w',encoding='utf8').write(s); print('đã nối nốc ao,',len(L),'chỗ')
shutil.copyfile('lab/ko/ko.js','js/class3d-ko.js')
if len(sys.argv)>1: json.dump([{'old_text':a,'new_text':b} for a,b in L],open(sys.argv[1],'w',encoding='utf8'),ensure_ascii=False)
