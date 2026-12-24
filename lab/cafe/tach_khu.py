# Tách Communication thành một thế giới riêng. Chạy một lần trên js/ của GitHub befd251:  python3 lab/cafe/tach_khu.py
import re,sys
def ed(f,L):
    s=open(f,encoding='utf8').read()
    for i,(a,b) in enumerate(L):
        n=s.count(a); assert n==1,(f,i,n,a[:90]); s=s.replace(a,b)
    open(f,'w',encoding='utf8').write(s)
# ---------- lõi ----------
ed('js/class3d.js',[
 # phòng mới
 ("bg:'#fff0cf',sun:'#fff1da',q:'nine',v:[],at:[0,6.4]}}","bg:'#fff0cf',sun:'#fff1da',q:'nine',v:[],at:[0,6.4]},14:{f:'class3d-cafe.js',g:'C3D_CAFE',pre:[['C3D_FOOD','class3d-food.js']],n:'Nhà hàng',t:'Đang mở cửa nhà hàng…',bg:'#ffe3c2',sun:'#fff1d8',q:'cafe',v:[],at:[0,7]},15:{f:'class3d-food-a2.js',g:'C3D_FOOD_A2',pre:[['C3D_FOOD','class3d-food.js']],n:'Phòng Food',t:'Đang bày chợ và bếp…',bg:'#f2d8a8',sun:'#fff1d8',q:'food',hi:\"I'm hungry!\",v:['w','v'],at:[.2,5.6]}}"),
 # gz: 1 khi đang ở thế giới Communication
 ("const TKN=['','IELTS','Communication','Lớp 9']","/* Communication là một thế giới riêng: sảnh riêng, tin nhắn riêng, chỉ thấy người đang ở cùng khu. gz() là 1 khi đang ở đó */\nconst gz=()=>A.world&&A.world.track&&A.world.track()==='gt'?1:0;let zn=gz(),lastR=null,MESH=null,farT=0;\nconst TKN=['','IELTS','Communication','Lớp 9']"),
 ("return{v:1,t:myTk(),","return{v:1,t:myTk(),z:gz(),h:rm===14?MESH:null,"),
 ("function onPeers(r){const seen=new Set()","/* đổi khu: người ở khu kia biến mất, sảnh dựng lại theo khu, phòng học chung đổi cửa */\nfunction zoneSwap(){const z=gz();if(z===zn)return;zn=z;for(const[k,a]of peers){peers.delete(k);kill(a)}if(lastR)onPeers(lastR);msgs=msgs0.filter(m=>m.z===z);unread=0;badge();drawChat();zoneRoom();count();sent='';push(1);(async()=>{for(let i=0;i<300&&(!ready||moving);i++)await new Promise(r=>setTimeout(r,60));if(rm===5&&RMOD[5]&&RMOD[5].z!==gz())goRoom(5);else if(!rm)quest()})()}\nif(A.world&&A.world.on)A.world.on.push(k=>{if(k==='track')zoneSwap()});\n/* Thầy đang ở khu kia thì được báo khi có em vào Communication */\nfunction farNote(s){if(!A.me.owner||s.o||gz()||Date.now()-farT<6e5||!ready||talking||!$('note').hidden)return;farT=Date.now();note(String(s.n||'Một em').slice(0,40)+' đang ở thế giới Communication.','Sang đó',()=>A.world.gate())}\nfunction onPeers(r){lastR=r;const seen=new Set()"),
 ("if(p.isMe&&!A.demo)continue;const k=A.demo?","if(p.isMe&&!A.demo)continue;{const z=s.z!=null?s.z?1:0:s.t===2?1:0;if(z!==gz()){if(z)farNote(s);continue}}const k=A.demo?"),
 ("const nr=(r=>r===10?99:r)(num(s.r,0,13)|0)","a.h=s.h&&typeof s.h==='object'?s.h:null;const nr=(r=>r===10?99:r)(num(s.r,0,15)|0)"),
 # ghế trong nhà hàng: phòng tự đặt a.ch = {x,z,ry,y}
 ("s=a.seat>=0?SE[a.seat]:null;if(s){","s=a.seat>=0?SE[a.seat]:a.ch||null;if(s){"),
 # tin nhắn theo khu
 ("let msgs=[],unread=0","let msgs=[],msgs0=[],unread=0"),
 ("t,at:new Date().toISOString()};i.value=''","t,z:gz(),at:new Date().toISOString()};i.value=''"),
 ("onSnapshot(s=>{msgs=s.docs.map(d=>","onSnapshot(s=>{msgs0=s.docs.map(d=>"),
 ("t:String(x.t||'').slice(0,200),at:String(x.at||'')}}).filter(m=>m.t).reverse();drawChat()","t:String(x.t||'').slice(0,200),z:x.z?1:0,at:String(x.at||'')}}).filter(m=>m.t).reverse();msgs=msgs0.filter(m=>m.z===gz());drawChat()"),
 # bảng nhiệm vụ là bài IELTS: Communication không dùng
 ("if(AQ){if(k){AQ.did(k)","if(AQ&&!gz()){if(k){AQ.did(k)"),
 ("if(/^(cook|speak|find)$/.test(k)){if(rm!==1)goRoom(1);return}","if(/^(cook|speak|find)$/.test(k)){const n=gz()?15:1;if(rm!==n)goRoom(n);return}"),
 ("if(AQ)t(QB.x-.35,QB.z+.75,1.35,'Xem bảng nhiệm vụ',questOpen);GPR.forEach(g=>t(g.tx,g.tz,1.3,g.n,()=>A.play.go(g.k)))","if(AQ&&!zn)t(QB.x-.35,QB.z+.75,1.35,'Xem bảng nhiệm vụ',questOpen);if(!zn)GPR.forEach(g=>t(g.tx,g.tz,1.3,g.n,()=>A.play.go(g.k)))"),
 ("if(AQ&&!A.me.owner)goalK='kq';quest();","zoneRoom();if(AQ&&!A.me.owner&&!gz())goalK='kq';quest();"),
 ("g.rotation.y=QB.ry;S.add(g);block(QB.x,QB.z,1.1,.7);","g.rotation.y=QB.ry;S.add(g);block(QB.x,QB.z,1.1,.7);ZH.push([g,solid[solid.length-1]]);"),
 ("g.rotation.y=ry;S.add(g);block(x,z,w,d);GPR.push(","g.rotation.y=ry;S.add(g);block(x,z,w,d);ZH.push([g,solid[solid.length-1]]);GPR.push("),
 ("function questStand(){","/* đồ của bài IELTS trong phòng học chung: ở Communication thì cất đi, cửa thứ tư thành cửa Nhà hàng */\nconst ZH=[];function zoneRoom(){const z=gz();for(const e of ZH){e[0].traverse(m=>m.layers.set(z?31:0));if(!e[2])e[2]=e[1].slice();const v=z?[999,999,999,999]:e[2];for(let i=0;i<4;i++)e[1][i]=v[i]}DOORS[1].go=z?15:1;Object.assign(DOORS[3],z?{n:'Nhà hàng',v:'Restaurant',go:14}:{n:'Phòng Writing',v:'Writing',go:4});if(DOORS[3].tex)doorSign(DOORS[3])}\nfunction questStand(){"),
 ("plane(canvasTex(384,384,(c,w,h)=>{c.fillStyle='#fffaf0';c.fillRect(0,0,w,h);","plane(d.tex=canvasTex(384,384,(c,w,h)=>{d.pt=()=>{c.fillStyle='#fffaf0';c.fillRect(0,0,w,h);"),
 ("c.fillText(d.go?'Vào chơi':'Sắp mở',w/2,300)})","c.fillText(d.go?'Vào chơi':'Sắp mở',w/2,300)};d.pt()})"),
 ("const anim=[];let honorTex","const doorSign=d=>{d.pt();d.tex.needsUpdate=true};\nconst anim=[];let honorTex"),
 # chuyển phòng
 ("async function goRoom(n,tx){if(moving||n===rm)return;","const old5=n=>n===5&&RMOD[5]&&RMOD[5].z!==gz();\nasync function goRoom(n,tx){if(gz())n={1:15,4:14,8:5,9:5,11:5,12:5,13:5}[n]||n;else n={14:1,15:1}[n]||n;if(moving||n===rm&&!old5(n))return;if(old5(n)&&rm!==5)drop5();"),
 ("await new Promise(r=>setTimeout(r,320));\n  try{let f=RMOD[n];if(o&&!f){","await new Promise(r=>setTimeout(r,320));if(old5(n))drop5();\n  try{let f=RMOD[n];if(o&&!f){for(const[g,p]of o.pre||[])if(!window[g])await new Promise((ok,no)=>{const s=document.createElement('script');s.src=C3D_BASE+p;s.onload=ok;s.onerror=()=>{s.remove();no(new Error(p))};document.head.append(s)});"),
 ("RMOD[n]=f;for(const[t,fn]of f.menu","f.z=zAt;RMOD[n]=f;for(const[t,fn]of f.menu"),
 ("f=window[o.g](roomKit());await f.build(","const zAt=gz();f=window[o.g](roomKit());await f.build("),
 ("let PKI=null,pkL=null;","function drop5(){const f=RMOD[5];if(!f)return;delete RMOD[5];if(f.hide)f.hide();if(f.dispose)f.dispose();S.remove(f.group);f.group.traverse(m=>{if(m.isMesh)m.geometry.dispose()});if(FD===f)FD=null}\nlet PKI=null,pkL=null;"),
 # kênh chung của nhà hàng
 ("over(o){OV=o;","mesh(h){MESH=h;push(1)},get gz(){return gz()},myUid:()=>String(A.me.id||myPeer||'me'),btn,over(o){OV=o;"),
])
s=open('js/class3d.js',encoding='utf8').read()
# phòng 4 không có ở Communication nhưng cửa thứ tư dùng số 14, nên không đổi 4 thành 14 khi đi từ cửa
s=s.replace("{1:15,4:14,8:5","{1:15,8:5"); open('js/class3d.js','w',encoding='utf8').write(s)
# ---------- sảnh ----------
ed('js/class3d-world.js',[
 ("rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(20261);","rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(20261),GZ=!!(W.track&&W.track()==='gt');let dead=false;/* GZ: đảo của Communication, mùa hoa, ít nhà hơn */"),
 ("ic:'M3 9l9-4 9 4-9 4zM7 11v5c3 2 7 2 10 0v-5M21 9v6',rm:0}];","ic:'M3 9l9-4 9 4-9 4zM7 11v5c3 2 7 2 10 0v-5M21 9v6',rm:0}];\nif(GZ){const A0={climb:0,voc:48,home:96,shop:140,film:220,food:256,class:324};for(let i=PL.length;i--;)A0[PL[i].id]==null?PL.splice(i,1):PL[i].a=A0[PL[i].id];PL.find(p=>p.id==='food').rm=15;PL.push({id:'rest',n:'Nhà hàng',a:290,w:7.4,d:5,h:5,c:'#ff7fa8',ic:'M6 3v7a2 2 0 0 0 4 0V3M8 12v9M17 3c-3 2-3 8 0 9v9',rm:14})}"),
 ("const LHO=!!window.I8_THU,","const LHO=!!window.I8_THU&&!GZ,"),
 ("const SN=(d=>location","const SN=!GZ&&(d=>location"),
 ("const p=PL[i%9],","const p=PL[i%PL.length],"),
 ("st=i=>['#dbe6fb','#c9d8f5','#e9f0ff','#bfd0f0'][i%4]","st=i=>(GZ?['#ffd3e0','#ffc0d3','#ffe6ee','#ffb1c9']:['#dbe6fb','#c9d8f5','#e9f0ff','#bfd0f0'])[i%4]"),
 ("const C=['#58b457','#6cc562','#8ad06a','#ffb3c7']","const C=GZ?['#ffb3c7','#ff9dbb','#ffd0dd','#8ad06a']:['#58b457','#6cc562','#8ad06a','#ffb3c7']"),
 ("}else{g.addColorStop(0,'#3f9be8')","}else if(GZ){g.addColorStop(0,'#4f7fe6');g.addColorStop(.26,'#8fb2f6');g.addColorStop(.4,'#ffc9dc');g.addColorStop(.475,'#ffe2cf');g.addColorStop(.5,'#fff0e4');g.addColorStop(1,'#fff0e4')}else{g.addColorStop(0,'#3f9be8')"),
 ("const FM=[{k:'last'","const FM=GZ?[]:[{k:'last'"),
 ("mm.setAttribute('aria-label','Mở bản đồ');wrap.append(mm)}","mm.setAttribute('aria-label','Mở bản đồ');wrap.append(mm);UI=[s,m,w,q,mm];UO=mo}\nlet UI=[],UO=null;function dispose(){dead=true;if(UO)UO.disconnect();UI.forEach(e=>e.remove());for(const f of FM)if(f.a){K.kill(f.a);f.a=null}}"),
 ("new MutationObserver(()=>{const o=wrap.classList.contains('w3');if(o!==(w.parentNode===wrap))(o?wrap:$('top')).append(w)}).observe(","const mo=new MutationObserver(()=>{const o=wrap.classList.contains('w3');if(o!==(w.parentNode===wrap))(o?wrap:$('top')).append(w)});mo.observe("),
 ("W.on.push(k=>{if(k==='words'||k==='reviewed')quests();","W.on.push(k=>{if(dead)return;if(k==='words'||k==='reviewed')quests();"),
 ("{lnd=true;if(W.landed)W.landed()}","{if(GZ===(tk()==='gt')){lnd=true;if(W.landed)W.landed()}}"),
 ("return{build,spawn,bound,lim,","return{build,dispose,spawn,bound,lim,"),
 (" lib(b,l,p){for(let i=0;i<3;i++)slab(b,7.4",""" /* nhà hàng của Communication: mái hiên sọc hồng, nắp đậy món khổng lồ trên mái */
 rest(b,l,p){slab(b,6.8,3.3,4.2,'#fff1e4',0,1.7,0);slab(b,7.1,.5,4.5,'#2f8f7f',0,.25,0);slab(b,7.2,.36,4.6,'#2f8f7f',0,3.42,0);awn(b,7,2.72,2.05,'#ff7fa8');door(b,0,2.14,'#2f8f7f',1.6,2.2);
  for(const k of[-1,1]){slab(b,1.8,1.5,.12,'#fff',k*2.2,1.6,2.12);l.add(box(1.6,1.3,.04),'#ffe9a8',k*2.2,1.6,2.18);b.add(cyl(.55,.55,.07,20),'#fff',k*2.5,.78,3.5);b.add(cyl(.06,.06,.7,8),'#2b2440',k*2.5,.4,3.5);b.add(cyl(.24,.28,.06,14),'#2b2440',k*2.5,.05,3.5);for(const e of[-1,1]){b.add(cyl(.22,.22,.07,14),'#ff7fa8',k*2.5+e*.85,.46,3.5);b.add(cyl(.04,.04,.44,6),'#2b2440',k*2.5+e*.85,.23,3.5)}b.add(sph(.1,8,6),'#ffc53d',k*2.5,.9,3.5)}
  b.add(cyl(2,2,.16,32),'#d9e2ee',0,3.7,.2);b.add(cyl(1.78,1.86,.14,32),'#f4f8fc',0,3.82,.2);b.add(M0('clo',()=>new T.SphereGeometry(1.66,28,12,0,TAU,0,PI/2)),'#e6edf6',0,3.88,.2);b.add(tor(1.66,.07),'#ffc53d',0,3.92,.2,PI/2);b.add(cyl(.09,.12,.2,12),'#ffc53d',0,5.6,.2);b.add(sph(.22,14,10),'#ffc53d',0,5.82,.2);
  pot(b,-3.2,2.75,'#fff');pot(b,3.2,2.75,'#fff');p.sy=3.38;p.sz=2.36},
 lib(b,l,p){for(let i=0;i<3;i++)slab(b,7.4"""),
])
# ---------- cổng: nói rõ Communication là thế giới riêng ----------
ed('js/gate.js',[
 ("Ba cổng dẫn tới cùng một sảnh, học khu nào em vẫn gặp đủ các bạn.","IELTS và Lớp 9 chung một sảnh. Communication là một thế giới riêng."),
 ("   Ba khu chung một sảnh 3D nên em nào cũng thấy nhau; chỉ bài và hoạt động trong từng phòng là khác (js/world-tracks.js).","   IELTS và Lớp 9 chung một sảnh 3D nên thấy nhau. Communication là thế giới riêng: đảo riêng, ít nơi hơn, chỉ gặp người cùng khu."),
])
ed('js/world-boot.js',[("i.go(5);","setTimeout(function(){ i.go(5); }, 0);")])
