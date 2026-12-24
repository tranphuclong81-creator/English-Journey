# ---------- khuôn mặt, avatar không trùng ----------
def R1(a,b,n=1):
    global js
    assert js.count(a)==n,('js',a[:80],js.count(a)); js=js.replace(a,b)
def E1(a,b,n=1):
    global extra
    assert extra.count(a)==n,('ex',a[:80],extra.count(a)); extra=extra.replace(a,b)
R1("fm.material=face(fk,a.c.girl)","fm.material=face(fk,a.c.girl,a.c.fs,a.c.ec)")
R1("let look={skin:A.worn==null?2:A.worn,hood:A.hood||0,tone:0,hair:0,hc:0};","""/* chưa chọn mặt thì mỗi em có sẵn một gương mặt riêng tính từ mã tài khoản; bục vinh danh cũng dùng đúng gương mặt đó */
const defLook=id=>{let h=7;for(const c of String(id||'x'))h=(h*31+c.charCodeAt(0))>>>0;return{tone:h%3,hair:0,hc:(h>>>3)%3,face:(h>>>5)%12,eye:(h>>>9)%8}};
let look={skin:A.worn==null?2:A.worn,hood:A.hood||0,...defLook(A.me.id)},newFace=true;""")
R1("try{Object.assign(look,JSON.parse(localStorage.getItem(LK)||'{}'))}catch(e){}if(!SK.some","try{const q=JSON.parse(localStorage.getItem(LK)||'{}');newFace=q.face==null;Object.assign(look,q)}catch(e){}if(A.av){Object.assign(look,A.av);newFace=false}if(!SK.some")
R1("function setLook(p){Object.assign(look,p);","""const FKEY=['tone','hair','hc','face','eye'],fsig=l=>FKEY.map(k=>l[k]|0).join();
/* gương mặt này đã có bạn khác dùng chưa: xem cả lớp và người đang trong phòng */
function faceBy(l){const s=fsig(l);for(const p of peers.values())if(fsig(p.look)===s)return p.name;for(const p of(A.players()||[]))if(!p.mine&&(p.av||!A.demo)&&fsig(p.av||defLook(p.id))===s)return p.name;return''}
function freeFace(){const l={...look};for(let i=0;i<96;i++){l.face=(look.face+i)%12;l.eye=(look.eye+(i/12|0))%8;if(!faceBy(l))return{face:l.face,eye:l.eye}}return null}
function setLook(p){if(FKEY.some(k=>k in p)){const n=faceBy({...look,...p});if(n){note(n+' đang dùng đúng gương mặt này. Em đổi thêm mắt, tóc hoặc kiểu mặt nhé.');return}newFace=false}Object.assign(look,p);if(FKEY.some(k=>k in p)&&A.onFace)A.onFace(FKEY.map(k=>look[k]|0));""")
R1("w.replaceChildren(el('h3','','Kiểu tóc'),","""const fg=el('div','grid fg');FST.forEach((f,i)=>{const b=el('button',look.face===i?'on':''),c=el('canvas');b.type='button';c.width=c.height=120;const x=c.getContext('2d');x.fillStyle=SKINC[look.tone||0];x.beginPath();x.ellipse(60,60,56,54,0,0,7);x.fill();x.drawImage(face('open',look.hair>0,i,look.eye|0).map.image,-6,-6,132,132);b.append(c,el('span','',f.n));b.onclick=()=>setLook({face:i});fg.append(b)});
  w.replaceChildren(el('h3','','Khuôn mặt'),fg,el('h3','','Màu mắt'),sw(EYC.map(c=>c[1]),'eye'),el('h3','','Kiểu tóc'),""")
R1("w.querySelector('.grid')){w.querySelectorAll('.grid button')","w.querySelector('.grid:not(.fg)')){w.querySelectorAll('.grid:not(.fg) button')")
E1("look.hc,look.pet|0]","look.hc,look.pet|0,look.face|0,look.eye|0]")
E1("pet:num(l[5],0,PMAX)|0}","pet:num(l[5],0,PMAX)|0,face:num(l[6],0,11)|0,eye:num(l[7],0,7)|0}")
E1("tone:p.tone|0,hair:p.hair|0,hc:p.hcol|0})","...(A.demo?{tone:p.tone|0,hair:p.hair|0,hc:p.hcol|0,face:p.face|0,eye:p.eye|0}:defLook(p.id)),...(p.av||{})})")
E1("function closePan(){$('pan').hidden=true;panK=''}","function closePan(){$('pan').hidden=true;panK='';if(FD)FD.closed()}")
E1("  for(const[k,a]of peers)if(!seen.has(k))","""  /* hai người giống hệt nhau: người vào sau tự đổi */
  if(ready&&myPeer&&!A.me.owner)for(const[k,a]of peers)if(fsig(a.look)===fsig(look)&&(a.owner||String(k)<String(myPeer))){const f=freeFace();if(f){const nm=a.name;setLook(f);note('Avatar của em vừa đổi mặt cho khỏi trùng với '+nm+'.','Tự chọn',()=>$('bLook').click());break}}
  for(const[k,a]of peers)if(!seen.has(k))""")
R1("closePan();$('ward').hidden=false;","closePan();$('note').hidden=true;$('ward').hidden=false;")
i0=js.index("function voice(t,girl){"); j0=js.index("function say(a,t,quiet)",i0)
VJ=open('/tmp/p3d/vox.js',encoding='utf8').read().replace('/*SIL*/',__import__('base64').b64encode(open('/tmp/vx/sil.mp3','rb').read()).decode())
try: VJ=VJ.replace('/*VOX*/{p:[],k:{}}',open('/tmp/vx/vox.json',encoding='utf8').read())
except FileNotFoundError: pass
js=js[:i0]+VJ+js[j0:]
# ---------- PK với bạn thật: trạng thái trận đấu đi kèm trạng thái có mặt ----------
E1("k:A.quest?A.quest.doing():'',e:ev}}","k:A.quest?A.quest.doing():'',e:ev,q:PQ}}")
E1("let ev={n:0},sent='',","let PQ=null,ev={n:0},sent='',")
E1("a.uid=p.by||String(s.u||'');a.name=nm;","a.uid=p.by||String(s.u||'');a.name=nm;{const q=s.q&&typeof s.q==='object'?s.q:null,j=q?JSON.stringify(q):'';if(j!==(a.qj||'')){a.qj=j;a.q=q;if(q)pkHear(a)}}")
R1("function say(a,t,quiet){a.bub.textContent=t;a.bub.hidden=false;a.talkT=clamp(t.length*.065,1.4,6);a.bubT=a.talkT+2.2;if(!quiet)voice(t,a.c.girl)}","function say(a,t,quiet){a.bub.textContent=t;a.bub.hidden=false;const r=roleOf(a),v=!quiet&&snd&&vfind(t,r),L=v?v[3]/1000:clamp(t.length*.065,1.4,6);a.talkT=L;a.bubT=L+2.2;if(!quiet)voice(t,{r,who:a,start(){a.talkT=L;a.bubT=L+2.2}})}")
R1("if(!snd)try{speechSynthesis.cancel()}catch(e){}}","if(!snd)hush()}")
# ảnh chân dung của em để bảng xếp hạng ngoài web hiện đúng mặt
R1("S.add(a.c.root);fxOn(a)}\nfunction kill","S.add(a.c.root);fxOn(a);if(a.me)snapMe()}\nlet avT=0,avS='';function snapMe(){if(!A.onAvatar)return;clearTimeout(avT);avT=setTimeout(()=>{if(!me||!shown)return;const s=[look.skin,look.hood,...FKEY.map(k=>look[k]|0)].join();if(s===avS)return;avS=s;const c=document.createElement('canvas');thumb({...look,xm:0},c);A.onAvatar(c,s)},1500)}\nfunction kill")
E1("b.append(el('span','',m.t));$('more').insertBefore(b,$('bOut'))","b.append(el('span','',m.t));if(m.x)b.classList.add('am');$('more').insertBefore(b,$('bOut'))")
# ---------- hai phòng ----------
R1("{x:-1.6,n:'Quán cà phê',v:'Café',c:'#ffc94f'}","{x:-1.6,n:'Phòng Food',v:'Food',c:'#ffc94f',go:1}")
R1("{x:1.4,n:'Sân bay',v:'Airport',c:'#7cc6f2'}","{x:1.4,n:'Cửa hàng',v:'Pets & outfits',c:'#7cc6f2',go:2}")
R1("{x:-4.6,n:'Rạp phim',v:'Movies',c:'#ff8a72'}","{x:-4.6,n:'Rạp phim',v:'Dub it!',c:'#ff8a72',go:3}")
js=js.replace("c.fillText('Sắp mở',w/2,300)","c.fillText(d.go?'Vào chơi':'Sắp mở',w/2,300)")
R1("()=>say(me,d.v+' is coming soon!')","()=>d.go?goRoom(d.go):say(me,d.v+' is coming soon!')")
R1("  if(!seat){t(-.9,ZF+1.9,","  if(rm){if(FD){for(const p of peers.values())if(p.rm===rm)t(p.x,p.z,1.9,'Tương tác với '+p.name,()=>meet(p));if(!FD.focus)FD.near(t);else best=null}}else if(!seat){t(-.9,ZF+1.9,")
R1("for(const p of peers.values())t(p.x,p.z,1.6,","for(const p of peers.values())if(!p.rm)t(p.x,p.z,1.6,")
R1("for(const[x0,x1,z0,z1]of solid)","for(const[x0,x1,z0,z1]of rm&&FD?FD.solid:solid)")
R1("for(const p of[tea,santa,...pals]){if(p.sit||p.off)continue;","for(const p of rm?actors.filter(a=>a.rm===rm&&a!==me&&!a.peer):[tea,santa,...pals]){if(p.sit||p.off)continue;")
R1("const g=me.z<ZF+2.6&&Math.abs(me.x)<6.05?.2:0;me.g","const g=!rm&&me.z<ZF+2.6&&Math.abs(me.x)<6.05?.2:0;me.g")
R1("if(l>.12&&seat&&!talking)stand();","if(FD&&FD.focus){if(l>.3&&performance.now()-foT>500&&!joy.x&&!joy.y)FD.shut();else l=0}if(l>.12&&seat&&!talking)stand();")
R1("  if(seat&&seat.k==='desk'&&!FC.state().running){gp.set(","  if(rm&&FD&&FD.view(gp,gt,port)){}else if(seat&&seat.k==='desk'&&!FC.state().running){gp.set(")
R1("oz=gt.z-7.2,","oz=rm?99:gt.z-7.2,")
R1("me.c.root.visible=cp.distanceTo(ct)>.95||!!seat;","me.c.root.visible=(cp.distanceTo(ct)>.95||!!seat)&&!(FD&&FD.focus);")
R1("if(a!==me)a.c.root.visible=!a.off&&","if(a!==me)a.c.root.visible=!gone(a)&&!(FD&&FD.focus)&&")
R1("const g=p.z<ZF+2.6&&Math.abs(p.x)<6.05?.2:0,f=t*" if False else "function jump(){","function jump(){if(FD&&FD.focus)return;")
R1("  if(k==='Escape'){","  if(k==='Escape'){if(FD&&FD.focus){FD.shut();return}")
R1("else endTalkSoft" if False else "p.delete(e.pointerId);pd=0});cv.addEventListener('wheel'","const o=p.get(e.pointerId);p.delete(e.pointerId);pd=0;if(n==='pointerup'&&dn&&Math.hypot(e.clientX-dn[0],e.clientY-dn[1])<7&&performance.now()-dn[2]<400&&rm&&FD&&!talking&&$('pan').hidden&&$('ward').hidden){RC0.setFromCamera(new T.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),cam);FD.click(RC0)}});cv.addEventListener('wheel'")
js=js.replace("const o=p.get(e.pointerId);p.delete(e.pointerId)","p.delete(e.pointerId)")
R1("{const p=new Map();let pd=0;cv.addEventListener('pointerdown',e=>{","{const p=new Map(),RC0=new T.Raycaster();let pd=0,dn=null;cv.addEventListener('pointerdown',e=>{dn=p.size?null:[e.clientX,e.clientY,performance.now()];")
R1("function quest(k){if(k)qd[k]=1;","function quest(k){if(k)qd[k]=1;if(rm&&FD){FD.quests();return}")
R1("const actors=[],tags=","let awayT=0,rm=0,FD=null,RM0=[],foT=0;const gone=a=>a.off||(a.rm|0)!==rm;const actors=[],tags=")
E1("s:seat?seat.i:-1,g:0,l:","s:seat?seat.i:-1,g:0,r:rm,l:")
E1("if(!bg)a.seat=num(s.s,","const nr=num(s.r,0,4)|0;if(nr!==(a.rm|0)){a.rm=nr;a.x=tx;a.z=tz}if(!bg)a.seat=num(s.s,")
E1("if(okAct[e.k])react(","if(okAct[e.k]&&(!gone(a)||e.k==='invite'))react(")
E1("if(ready&&!s.g)say(a,'Hello everyone!',1)","if(ready&&!s.g&&!gone(a))say(a,'Hello everyone!',1)")
R1("if(a.y>.02&&!a.sit&&a.vy){lz=1.1;rz=-1.1}","const wr=a.sit&&a.peer&&(a.bg||a.fend>Date.now()/1000);if(wr){rx=-.98+Math.sin(t*7+a.x)*.05;rz=-.3+Math.sin(t*2.3+a.z)*.1}if(a.y>.02&&!a.sit&&a.vy){lz=1.1;rz=-1.1}")
R1("a.sit?-.1:0;","wr?.2:a.sit?-.1:0;")
E1("const g=a.z<ZF+2.6&&Math.abs(a.x)<6.05?.2:0;","const g=!a.rm&&a.z<ZF+2.6&&Math.abs(a.x)<6.05?.2:0;")
E1("m.root.visible=a.c.root.visible||a===me;","m.root.visible=a.c.root.visible||a===me&&!(FD&&FD.focus);")
E1("for(const a of actors)if(!a.off)pose(a,dt,tt);else a.tag.style.visibility=a.bub.style.visibility='hidden';","for(const a of actors){const h=gone(a);if(a.fx&&a.fx.g)a.fx.g.visible=!h&&!(FD&&FD.focus);if(!h)pose(a,dt,tt);else a.tag.style.visibility=a.bub.style.visibility='hidden'}")
E1("for(const f of anim)f(tt,dt);","if(rm)FD&&FD.step(dt,tt);else for(const f of anim)f(tt,dt);")
E1("for(const a of actors)if(!a.off)label(a);","for(const a of actors)if(!gone(a))label(a);")
E1("function goStudy(){","function goStudy(){if(rm){goRoom(0).then(()=>{goStudy();if(FC.state().running)closePan()});return}")
E1("buildRoom();plane(boardTex","const had=new Set(S.children);buildRoom();questStand();gameProps();plane(boardTex")
E1("ZF+.175,0,1);fxInit();","ZF+.175,0,1);RM0=S.children.filter(c=>!had.has(c));fxInit();")
E1("  let p=null,h=2.5;if(goalK==='les')","  let p=null,h=2.5;if(rm){p=FD&&FD.target();h=p?p.h:h}else if(goalK==='les')")
E1("if(A.room.onConnection)A.room.onConnection(c=>{if(c){sent='';push(1)}})}","if(A.room.onConnection)A.room.onConnection(c=>{if(c){sent='';push(1)}})}if(newFace)setTimeout(()=>{if(newFace&&$('note').hidden)note((A.me.owner?'Thầy':'Em')+' chọn khuôn mặt riêng cho mình nhé!','Chọn mặt',()=>$('bLook').click())},3500);")
E1("const dbg={get me(){return me},","const dbg={pkOpen,get PK(){return PKI},goRoom,actors,meet,voice,vfind,hush,get cur(){return cur},get au(){return au},get vlen(){return Object.keys(VOX.k).length},get FD(){return FD},get rm(){return rm},look,FST,faceBy,get me(){return me},")
E1("R.render(S,cam);\n","if(!moving&&!(AQ&&AQ.cover())&&!(rm&&FD&&FD.draw&&FD.draw(dt,tt)))R.render(S,cam);\n")
E1("  move(dt);if(faceCam&&!seat)","  if(OV){if(!OV.solo){for(const p of peers.values())peerStep(p,dt);for(const a of actors)if(a!==me){petStep(a,dt,tt);if(!gone(a))pose(a,dt,tt)}for(const f of anim)f(tt,dt);fxRun(dt);me.c.root.visible=false;if(me.fx)me.fx.g.visible=false;if(me.pt&&me.pt.m)me.pt.m.root.visible=false;if(gArr)gArr.visible=false}push();OV.draw(dt,tt,raw);fpsK(raw);return}\n  move(dt);if(faceCam&&!seat)")
E1("  acc+=raw;fr++;if(acc>.5){","  fpsK(raw)}\nlet OV=null;function fpsK(raw){if(!moving)acc+=raw,fr++;if(acc>.5){")
E1("hide(){shown=false;" if False else "addEventListener('pagehide',()=>{if(shown)leave(1)});","addEventListener('pagehide',()=>{if(shown)leave(1)});document.addEventListener('visibilitychange',()=>{clearTimeout(awayT);if(document.hidden){hush();awayT=setTimeout(()=>{if(document.hidden&&shown)leave(1)},90000)}else if(shown){sent='';push(1)}});")
extra+='''
/* ================= Đi qua các phòng khác: 1 Food, 2 Cửa hàng ================= */
const ROOM={1:{f:'class3d-food.js',g:'C3D_FOOD',n:'Phòng Food',t:'Đang bày chợ và bếp…',bg:'#f2d8a8',sun:'#fff1d8',q:'food',hi:"I'm hungry!",v:['w','v'],at:[.2,5.6]},2:{f:'class3d-shop.js',g:'C3D_SHOP',n:'Cửa hàng',t:'Đang mở cửa hàng…',bg:'#cfe9e4',sun:'#fff6e6',q:'shop',v:['z'],at:[-.3,5]},3:{f:'class3d-film.js',g:'C3D_FILM',n:'Rạp phim',t:'Đang mở rạp phim…',bg:'#2a1430',sun:'#ffdcb0',q:'film',v:[],at:[0,6.3]}},RMOD={};let moving=false;
function cover(t){let c=$('cov');if(!c){c=el('div');c.id='cov';c.append(el('b'),el('i'));wrap.append(c)}if(t===null){c.classList.remove('on');return c}c.firstChild.textContent=t;c.lastChild.style.setProperty('--p','0%');c.classList.add('on');return c}
const roomKit=()=>({R,face,T,S,Build,Cut,MT,M0:M,rb,box,cyl,cap,sph,tor,cone,matP,matS,matG,canvasTex,X,ZF,ZB,ZC,ZL,HT,el,$,note,say,talk,endTalk,tip,voice:(t,o)=>voice(t,{r:'n',...o}),hush,vprep,halt(){for(const k in key)key[k]=0;joy.x=joy.y=0;foT=performance.now()},burst,puff,G_,GOLD,RB,actor,wrap,pan,closePan:()=>{if(!$('pan').hidden)closePan()},A,PI,TAU,CO,SI,clamp,goRoom,event,mob,chibi,SK,SKL,SHN,SIG,ringT:ringTex,fxm:()=>fxPts.material,snap3,peers,toClass,get shown(){return shown},net:A.room&&A.pk&&A.pk.net?{set(q){PQ=q;push(1)},get q(){return PQ},get my(){return myPeer}}:null,over(o){OV=o;if(!o){W=0;size()}},base:C3D_BASE,PETS,PETF,petLoad,petHi,petMake,petAnim,shop,setLook,get look(){return look},cam3:cam,talking:()=>talking,snd:()=>snd,get me(){return me},cam(y,p,d){yaw=y;pitch=p;dist=d},goals(Q,now){const n=Q.filter(q=>q[2]).length,g=Q.find(q=>!q[2]);$('gn').textContent=n+'/'+Q.length;$('gn').style.setProperty('--p',n/Q.length*100+'%');$('gt').textContent=now||(g?g[1]:'Tự khám phá');$('ql').replaceChildren(...Q.map(q=>{const l=el('li',q[2]?'ok':'',q[1]);return l}));goalK=now?'x':g?g[0]:''}});
async function goRoom(n,tx){if(moving||n===rm)return;moving=true;const o=ROOM[n];$('note').hidden=true;if(seat)stand();endTalk();closePan();if(FD)FD.hide();const c=cover(tx||(o?o.t:'Về phòng học…'));await new Promise(r=>setTimeout(r,320));
  try{let f=RMOD[n];if(o&&!f){if(!window[o.g])await new Promise((ok,no)=>{const s=document.createElement('script');s.src=C3D_BASE+o.f;s.onload=ok;s.onerror=()=>{s.remove();no(new Error(o.f))};document.head.append(s)});
      f=window[o.g](roomKit());await f.build(p=>c.lastChild.style.setProperty('--p',p*100+'%'));RMOD[n]=f;for(const[t,fn]of f.menu.slice().reverse()){const b=btn('',()=>{shut('bMore','more');fn()});b.append(el('span','',t));b.className='fm fm'+n;const g=$('more').querySelectorAll('.go');g[g.length-1].after(b)}}
    if(o)vprep(o.v);const from=rm;rm=n;me.rm=n;FD=f||null;if(o)qd[o.q]=1;RM0.forEach(q=>q.visible=!n);for(const k in RMOD)RMOD[k].group.visible=+k===n;$('more').querySelectorAll('.fm').forEach(b=>b.hidden=!b.classList.contains('fm'+n));$('more').querySelectorAll('.am').forEach(b=>b.hidden=!!n);S.background.set(o?o.bg:'#24345c');sun.color.set(o?o.sun:'#ffdca8');const dr=DOORS.find(d=>d.go===from);me.x=(o?o.at[0]:dr?dr.x:0)+rnd(-.4,.4);me.z=o?o.at[1]:6.6;me.ry=PI;me.y=0;yaw=0;pitch=.26;dist=5;snap=true;if(me.pt){me.pt.x=me.x-.8;me.pt.z=me.z}quest();push(1);
    if(f&&!f.warm){f.warm=true;const L=[];FD.group.traverse(q=>{if(q.isMesh&&q.frustumCulled){q.frustumCulled=false;L.push(q)}});camera(.016);cam.updateMatrixWorld();R.render(S,cam);L.forEach(q=>q.frustumCulled=true)}
    if(o&&o.hi)say(me,o.hi,1);if(f&&!f.met){f.met=true;setTimeout(()=>{if(FD===f&&!f.focus&&$('pan').hidden&&!talking)f.greet()},1300)}}
  catch(e){console.error(e);note('Chưa mở được '+(o?o.n.toLowerCase():'phòng học')+'. Em kiểm tra mạng rồi thử lại nhé.')}
  await new Promise(r=>setTimeout(r,200));cover(null);moving=false}
{const G=[0,3,2,1].map(n=>{const b=btn('',()=>{shut('bMore','more');goRoom(n)},'go');b.append(el('span','',n?ROOM[n].n:'Về phòng học'));$('more').prepend(b);return[n,b]}),o=$('bMore').onclick;$('bMore').onclick=()=>{G.forEach(([n,b])=>b.hidden=n===rm);o()}}
$('bShop').onclick=()=>rm===2?shop():goRoom(2);
/* mở thẳng một màn trò chơi (từ trang Luyện tập hoặc bảng nhiệm vụ): vào đúng phòng rồi chạy màn đó */
async function play(id,back){const n={D:3,B:3}[id[0]],b=id[0]==='B',r0=rm;if(!ROOM[n])return;for(let i=0;i<200&&(!ready||moving);i++)await new Promise(r=>setTimeout(r,60));if(rm!==n)await goRoom(n,b?'Đang dựng căn phòng…':'');/* xếp phòng mở từ lớp thì xong lại về lớp */if(rm===n&&FD&&FD.open)FD.open(id,back||(b&&r0!==n?()=>goRoom(r0):null));else if(back)back()}
'''
html=html.replace('<div id="talk" hidden','<section id="fcd" hidden aria-label="Thẻ từ"></section>\n<div id="talk" hidden')
css+='''
.fg{grid-template-columns:repeat(4,minmax(0,1fr))!important}.fg canvas{width:100%;aspect-ratio:1}.fg button span{font-size:12px;line-height:1.15}
#cov{position:fixed;inset:0;background:#d9643f;color:#fff;display:grid;place-content:center;justify-items:center;gap:14px;opacity:0;pointer-events:none;transition:opacity .28s;z-index:9}#cov.on{opacity:1;pointer-events:auto}#cov b{font-size:30px}#cov i{width:220px;height:10px;border-radius:9px;background:linear-gradient(90deg,#fff var(--p,0%),#ffffff40 0)}
#fcd{position:fixed;right:16px;top:50%;transform:translateY(-50%);width:min(390px,44vw);max-height:calc(100vh - 32px);overflow-y:auto;touch-action:pan-y;background:var(--paper);border-radius:24px;box-shadow:0 8px 0 #2b244030;padding:16px 20px 18px;user-select:text;-webkit-user-select:text}
#fcd p{margin:0}.fh{display:flex;align-items:center;gap:8px}.fh b{font-size:33px;line-height:1.05;font-weight:800;overflow-wrap:anywhere}.fh .fx{margin-left:auto;background:none;box-shadow:none;font-size:14px;padding:4px 8px}
.spk{width:44px;height:44px;min-height:44px;padding:0;display:inline-grid;place-items:center;border-radius:50%;background:var(--teal);color:#fff;flex:none;box-shadow:none}
.spk.pl{background:#a83a1c;animation:pl .9s ease-in-out infinite alternate}@keyframes pl{to{box-shadow:0 0 0 7px #a83a1c40}}@media(prefers-reduced-motion:reduce){.spk.pl{animation:none}}.ip{color:#5d5673;font-size:16px}.fv{font-size:20px;font-weight:700;margin-bottom:10px!important}
.fc{background:#ffe9bd;border-radius:16px;padding:9px 14px 11px;margin:8px 0 12px;display:grid}.fc small,#vres small{font-size:13px;color:#6b4a12;font-weight:700}.fc b{font-size:21px;line-height:1.2}.fc span{font-size:15px}#vres small{color:#14695f}
.fs{display:flex;gap:10px;align-items:center;font-size:19px;line-height:1.35;font-weight:700}.fs span{flex:1}mark{background:#ffd86a;color:inherit;border-radius:5px;padding:0 3px}.ev{color:#5d5673;font-size:15px}
.sv{background:#fff;box-shadow:inset 0 0 0 2px var(--line);font-size:15px;margin-top:10px}.fn{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:14px}.fn span{font-size:14px;color:#5d5673;font-variant-numeric:tabular-nums}
.dt{display:flex;gap:8px;justify-content:center;margin:12px 0 10px}.dt i{width:34px;height:10px;border-radius:9px;background:#2b24401f}.dt .on{background:var(--teal)!important;outline:0!important;box-shadow:none!important;border:0!important}.rs{color:#a83a1c;font-weight:800;font-size:15px}.hint{font-size:14px;color:#5d5673}.f3{font-weight:800;margin-top:8px!important}#vgo.big{font-size:21px;min-height:56px}.nx{background:#a83a1c}
.ls{display:grid;gap:8px;margin-top:12px}.ls button{display:grid;text-align:left;background:#fff;box-shadow:inset 0 0 0 2px var(--line);padding:11px 16px}.ls b{font-size:17px;line-height:1.3}.ls span{font-size:14px;color:#5d5673}
.qs{display:flex;gap:10px;align-items:center;justify-content:space-between}.qs b{font-size:22px;line-height:1.25}.cps{display:flex;flex-wrap:wrap;gap:7px}.cps button{background:#ffe9bd;box-shadow:none;font-size:15px;line-height:1.2;text-align:left}.cps small{display:block;font-size:12.5px;color:#6b4a12}.cps.vb button{background:var(--teal);color:#fff}
.tm{display:flex;align-items:center;gap:12px;background:#fff;border-radius:16px;padding:8px 10px 8px 16px;margin-top:14px;box-shadow:inset 0 0 0 2px var(--line)}.tm>b{font-size:27px;font-variant-numeric:tabular-nums}.tm .big{margin:0;font-size:16px;width:auto;flex:1}.two{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.sa{background:#e3f4ee;border-radius:16px;padding:12px 14px;margin-top:10px;font-size:17px;line-height:1.55;display:flex;gap:10px;align-items:flex-start}.sa span{flex:1}
.cue{background:#fff;border-radius:16px;padding:12px 18px;box-shadow:inset 0 0 0 2px var(--line)}.cue b{font-size:21px;line-height:1.25}.cue ul{margin:0;padding-left:20px}.stp{margin:0;padding:0;list-style:none;display:grid;gap:8px}.stp li{display:grid;grid-template-columns:104px 1fr;gap:10px;align-items:center;font-size:16px;line-height:1.35}.stp button{background:var(--teal);color:#fff;font-size:15px;padding:4px 6px}
.cl{border-top:2px solid var(--line);padding:12px 0;margin-top:12px;display:grid;gap:3px;justify-items:start}.cl .qs{width:100%}.cl .cv{font-weight:700}.cl .ol{font-size:14px;color:#5d5673}
#top{z-index:3}#pan,#ward,#fcd,#talk,#chat{z-index:4!important}#more{max-height:calc(100vh - 84px);max-height:calc(100dvh - 84px);overflow-y:auto;touch-action:pan-y}#wrap.f #acts,#wrap.f #stick,#wrap.f #btns,#wrap.f .lf,#wrap.f #chat,#wrap.f #tags,#wrap.f #fbar{visibility:hidden}
@media(orientation:portrait){#wrap.f #note{top:14px;bottom:auto}#fcd{right:0;left:0;top:auto;bottom:0;transform:none;width:auto;max-height:56vh;border-radius:24px 24px 0 0;padding:12px 16px 16px}}
@media(max-width:700px){.fh b{font-size:28px}.fs{font-size:17px}.two{grid-template-columns:1fr}#cov b{font-size:24px}.fg{grid-template-columns:repeat(3,minmax(0,1fr))!important}}
'''
extra+='''
/* ================= Võ đài PK: nút chỉ hiện khi trang ngoài bật (A.pk). Mã nặng chỉ tải lúc bấm ================= */
let PKI=null,pkL=null;
/* về phòng học chung, đứng dậy: cổng PK mở ở đó */
async function toClass(){for(let i=0;i<80&&moving;i++)await new Promise(r=>setTimeout(r,100));if(rm)await goRoom(0);if(seat)stand();endTalk();return!rm}
/* ở sảnh thì bảng thách đấu mở ngay tại chỗ; p là bạn em vừa gặp, chọn sẵn bạn đó. Vào trận mới về phòng học, vì cổng PK mở ở đó */
async function pkOpen(p){if(OV||moving)return;if(rm!==5&&!(await toClass()))return;endTalk();if(await pkLoad())PKI.open(p&&p.peer?'u:'+(p.uid||p.peer):'')}
/* bạn cùng lớp đổi trạng thái PK (mời, trả lời, câu đã chọn). Hộp mời do js/pk-invite.js hiện, bấm OK thì gọi pkAccept */
function pkHear(a){if(PKI&&a.q)PKI.hear(a)}
async function pkAccept(m){PQ={v:1,k:'yes',id:m.id,to:m.peer,s:m.s};for(let i=0;i<300&&!(ready&&shown&&peers.has(m.peer));i++)await new Promise(r=>setTimeout(r,100));if(!(await pkLoad()))throw new Error('pk');return PKI.accept(m)}
function pkLoad(){if(PKI)return Promise.resolve(true);return pkL=pkL||(async()=>{const b=$('bPk');b.disabled=true;try{if(!window.C3D_PK)await new Promise((ok,no)=>{const s=document.createElement('script');s.src=C3D_BASE+'class3d-pk.js';s.onload=ok;s.onerror=()=>{s.remove();no(new Error('class3d-pk'))};document.head.append(s)});PKI=window.C3D_PK(roomKit());return true}catch(e){console.error(e);note('Chưa mở được võ đài. Em kiểm tra mạng rồi thử lại nhé.');return false}finally{b.disabled=false;pkL=null}})()}
if(A.pk){const b=el('button');b.id='bPk';b.type='button';b.innerHTML='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h3l10 10M20 4h-3L7 14M5 13l6 6M19 13l-6 6M7 16l-3 3M17 16l3 3"/></svg><span>PK</span>';b.onclick=pkOpen;$('btns').prepend(b);wrap.classList.add('haspk')}
'''
css+='''
#btns #bPk{background:#c8322a!important;color:#fff!important;border-radius:14px}@media(max-width:430px){.haspk #goal b{display:none}.haspk #goal{padding-right:5px!important}}
.zg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.zg button{display:grid;justify-items:center;gap:2px;background:#fff;box-shadow:inset 0 0 0 2px var(--line);padding:8px 4px;border-radius:14px}.zg i{width:76px;aspect-ratio:276/304}.zg b{font-size:14px;line-height:1.15}.zg span{font-size:13px;color:#8a4a12;font-weight:700}.zg .ok{color:#14695f}
.pb{display:flex;align-items:center;gap:10px;margin:12px 0 8px;font-size:15px;color:#5d5673}.pb b{white-space:nowrap;font-size:22px;color:#8a4a12;background:#ffe9bd;border-radius:12px;padding:3px 12px}.pb.ok b{color:#14695f;background:#dff3ec}#fcd .big[disabled]{background:#d9d4e2;color:#5d5673;box-shadow:none}#fcd .big{width:100%}
'''
fd="/* ---------- Phòng Food của phòng học 3D: chợ, bếp, góc Speaking (tệp dựng tự động) ---------- */\nwindow.C3D_FOOD=K=>{const{T,S,Build,Cut,MT,M0,rb,box,cyl,cap,sph,tor,cone,matP,matS,matG,canvasTex,X,ZF,ZB,ZC,ZL,HT,el,$,A,PI,TAU,CO,SI,clamp,wrap}=K;const M=(k,f)=>M0('F:'+k,f),lath=(k,p,n=32)=>M('la'+k,()=>new T.LatheGeometry(p.map(q=>new T.Vector2(q[0],q[1])),n));\n"+''.join(open('/tmp/p3d/'+f,encoding='utf8').read()+'\n' for f in ['foodm.js','foodm2.js','fooddata.js','foodverb.js','foodroom.js'])
open('/home/claude/english-journey/js/class3d-food.js','w',encoding='utf8').write(fd)

sd="/* ---------- Cửa hàng của phòng học 3D: thú cưng và trang phục (tệp dựng tự động) ---------- */\nwindow.C3D_SHOP=K=>{const{T,S,Build,Cut,MT,M0,rb,box,cyl,cap,sph,tor,cone,matP,matS,matG,canvasTex,X,ZF,ZB,ZC,ZL,HT,el,$,A,PI,TAU,CO,SI,clamp,wrap}=K;const M=(k,f)=>M0('Z:'+k,f),lath=(k,p,n=32)=>M('la'+k,()=>new T.LatheGeometry(p.map(q=>new T.Vector2(q[0],q[1])),n));\n"+open('/tmp/p3d/shoproom.js',encoding='utf8').read().replace('/*PETDATA*/',open('/tmp/p3d/petdata.txt',encoding='utf8').read().strip()).replace('/*PETSIZE*/{}',open('/tmp/p3d/petsize.json').read())+"\n};\n"
open('/home/claude/english-journey/js/class3d-shop.js','w',encoding='utf8').write(sd)

FS='/tmp/film/src/'
fh="/* ---------- Rạp phim của phòng học 3D: 6 phim hoạt hình để lồng tiếng, 6 căn phòng để nghe rồi xếp đồ (tệp dựng tự động) ---------- */\nwindow.C3D_FILM=K=>{const{T,S,Build,Cut,MT,M0,rb,box,cyl,cap,sph,tor,cone,matP,matS,matG,canvasTex,X,ZF,ZB,ZC,ZL,HT,el,$,A,PI,TAU,CO,SI,clamp,wrap}=K;const M=(k,f)=>M0('P:'+k,f),lath=(k,p,n=32)=>M('la'+k,()=>new T.LatheGeometry(p.map(q=>new T.Vector2(q[0],q[1])),n));\n"
open('/home/claude/english-journey/js/class3d-film.js','w',encoding='utf8').write(fh+''.join(open(FS+f,encoding='utf8').read()+'\n' for f in ['setkit.js','filmsets.js','filmsets2.js','actkit.js','useset.js','doll.js','filmshow.js','films.js','act2.js','films2.js','rooms.js','roomcore.js','mic.js','tape.js','filmui.js','boxui.js','roomui.js','filmroom.js'])+"};\n")

PS='/tmp/pk/src/'
ph="/* ---------- Võ đài PK của phòng học 3D: cổng đá, hư không, võ đài nổi, hai bạn đấu từ vựng (tệp dựng tự động) ---------- */\nwindow.C3D_PK=K=>{const{T,S,Build,Cut,MT,M0,rb,box,cyl,cap,sph,tor,cone,matP,matS,matG,canvasTex,X,ZF,ZB,ZC,ZL,HT,el,$,A,PI,TAU,CO,SI,clamp,wrap}=K;const M=(k,f)=>M0('K:'+k,f),lath=(k,p,n=32)=>M('la'+k,()=>new T.LatheGeometry(p.map(q=>new T.Vector2(q[0],q[1])),n));\n"
open('/home/claude/english-journey/js/class3d-pk.js','w',encoding='utf8').write(ph+''.join(open(f,encoding='utf8').read()+'\n' for f in [FS+'setkit.js',FS+'actkit.js',FS+'doll.js']+[PS+q for q in ['set.js','arena.js','board.js','gate.js','act.js','intro.js','cam.js','picmap.js','pics.js','draw.js','sound.js','ui.js','type.js','net.js','duel.js','watch.js','open.js']])+"};\n")
