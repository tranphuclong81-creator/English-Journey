/* ================= Dữ liệu chung ================= */
const p2=n=>String(n).padStart(2,'0'),dk=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate()),wkS=(n=0)=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7+n*7);return d},hms=s=>{const m=Math.round(s/60);return m<60?m+' phút':(m/60|0)+' giờ'+(m%60?' '+m%60+' phút':'')},mmss=s=>p2(s/60|0)+':'+p2(Math.floor(s%60));
const FC=A.focus,peers=new Map();let myPeer=null,online=false,cfg={goal:5,slots:[]};
const nameTea=()=>[...peers.values()].some(p=>p.owner)||A.me.owner?'Trợ giảng':'Thầy Long';
function btn(t,f,c){const b=el('button',c||'',t);b.type='button';b.onclick=f;return b}
let noteT=0;function note(t,b,f){const n=$('note');n.replaceChildren(el('span','',t));if(b)n.append(btn(b,()=>{n.hidden=true;f()}));n.append(btn('Ẩn',()=>n.hidden=true));n.hidden=false;noteT=12}

/* ================= Thời gian thực: vị trí, trang phục, hành động ================= */
let ev={n:0},sent='',lastS=0,gap=110,busy=false;
const r2=v=>Math.round(v*100)/100;
function state(){const f=FC.state();return{v:1,u:A.me.id||'',n:me.name.slice(0,40),o:A.me.owner?1:0,p:[r2(me.x),r2(me.z),r2(me.ry)],w:me.walk>.1?1:0,s:seat?seat.i:-1,g:0,l:[look.skin,look.hood,look.tone,look.hair,look.hc,look.pet|0],f:f.running?Math.round((Date.now()+f.left*1000)/1000):0,k:A.quest?A.quest.doing():'',e:ev}}
function push(force){if(!A.room||!me||!shown||busy)return;const now=performance.now();if(!force&&now-lastS<gap)return;const s=state(),j=JSON.stringify(s);if(j===sent)return;lastS=now;sent=j;busy=true;
  Promise.resolve(A.room.presence(s)).then(()=>{busy=false;gap=Math.max(110,gap*.97)},()=>{busy=false;sent='';gap=Math.min(1500,gap*1.8)})}
function leave(off){const q=!off&&A.rest?A.rest():null;if(A.room)Promise.resolve(A.room.presence(q)).catch(()=>Promise.resolve(A.room.presence({v:0})).catch(()=>{}));sent=''}
function event(k,to){ev={n:ev.n+1,k,to:to||''};push(1)}
const num=(v,a,b,d=0)=>typeof v==='number'&&isFinite(v)?clamp(v,a,b):d,okAct={hand:1,wave:1,dance:1,five:1,shine:1,jump:1,invite:1};
function onPeers(r){const seen=new Set(),one=new Map(),uid=p=>p.by||String(p.presence.u||p.peer);for(const p of r.peers){if(p.sameTab){myPeer=p.peer;continue}const s=p.presence;if(!s||s.v!==1||p.kind==='agent')continue;if(p.isMe&&!A.demo)continue;const k=A.demo?p.peer:uid(p),o=one.get(k),v=q=>(q.presence.g?1:0)+String(q.peer);if(!o||v(p)<v(o))one.set(k,p)}
  for(const p of one.values()){const s=p.presence;seen.add(p.peer);let a=peers.get(p.peer);const l=Array.isArray(s.l)?s.l:[],lk={skin:SK.some(k=>k.id===l[0])?l[0]:0,hood:num(l[1],0,7)|0,tone:num(l[2],0,4)|0,hair:num(l[3],0,3)|0,hc:num(l[4],0,5)|0,pet:num(l[5],0,PMAX)|0},nm=String(s.n||'Bạn mới').slice(0,40),q=Array.isArray(s.p)?s.p:[];
    const tx=num(q[0],-X,X),tz=num(q[1],ZF,ZB),tr=num(q[2],-9,9);
    if(!a){a=actor({name:nm,x:tx,z:tz,ry:tr,look:lk});a.peer=p.peer;a.ev=s.e&&s.e.n|0;peers.set(p.peer,a);if(!s.g)burst(tx,1,tz,G_.star,['#ffd23a','#fff'],24);crowd();if(ready&&!s.g)say(a,'Hello everyone!',1)}
    else if(JSON.stringify(a.look)!==JSON.stringify(lk)){a.look=lk;dress(a)}
    a.uid=p.by||String(s.u||'');a.name=nm;const ow=!!s.o;if(ow!==!!a.owner){a.owner=ow;crowd()}a.tag.className='tag'+(ow?' t1':'');a.fend=num(s.f,0,1e11);a.kx=/^[RL]\d\d$/.test(s.k)?s.k:'';a.tp=[tx,tz,tr];a.mv=!!s.w;const bg=!!s.g;if(bg!==!!a.bg){a.bg=bg;if(!bg)a.seat=-1}
    if(!bg)a.seat=num(s.s,-1,SE.length-1,-1)|0;const e=s.e;if(e&&typeof e.n==='number'&&e.n!==a.ev){a.ev=e.n;if(okAct[e.k])react(a,e.k,e.to===myPeer&&myPeer)}}
  for(const[k,a]of peers)if(!seen.has(k)){peers.delete(k);if(!a.bg)burst(a.x,1,a.z,0,['#fff','#cfe8ff'],14);kill(a);crowd()}seatBg();count()}
function react(a,k,toMe){if(k==='shine')return doShine(a);if(k==='jump'){if(!a.sit){a.vy=4.3;a.y=.01}return}if(k==='invite'){if(toMe){a.act='wave';a.actT=2;note(a.name+' rủ em cùng tự học','Đi thôi',()=>goStudy())}return}
  a.act=k;a.actT=k==='dance'?5:2.4;if(k==='wave')say(a,'Hello!',1);if(k==='five'){fiveFx(a);if(toMe){me.act='five';me.actT=1.6;me.joyT=2;me.ry=seat?me.ry:Math.atan2(a.x-me.x,a.z-me.z);say(a,'High five!',1);note(a.name+' đập tay với em','Đập tay lại',()=>{ev.n++;event('five',a.peer);me.act='five';me.actT=1.6;fiveFx(a)})}}else if(toMe&&k==='wave')note(a.name+' vẫy chào em','Vẫy lại',()=>{emo('wave')})}
function fiveFx(a){burst((me.x+a.x)/2,1.35,(me.z+a.z)/2,G_.gold,GOLD,26)}
function peerStep(a,dt){const[x,z,r]=a.tp,s=a.seat>=0?SE[a.seat]:null;if(s){a.sit=true;a.x=s.x;a.z=s.z;a.ry=s.ry;a.y=s.y||0;a.vy=0;a.walk=0;a.g=0}else{if(a.sit){a.sit=false;a.y=0}const dx=x-a.x,dz=z-a.z,d=Math.hypot(dx,dz);if(d>4){a.x=x;a.z=z}else{const k=1-Math.pow(.00004,dt);a.x+=dx*k;a.z+=dz*k}
    a.walk+=((d>.05||a.mv?1:0)-a.walk)*Math.min(1,dt*10);let q=r-a.ry;q=Math.atan2(Math.sin(q),Math.cos(q));a.ry+=q*Math.min(1,dt*12);if(a.vy||a.y>0){a.y+=a.vy*dt;a.vy-=12.5*dt;if(a.y<=0){a.y=0;a.vy=0}}
    const g=a.z<ZF+2.6&&Math.abs(a.x)<6.05?.2:0;a.g=(a.g||0)+(g-(a.g||0))*Math.min(1,dt*14)}
  const left=a.fend-Date.now()/1000,t=a.name+(left>0?'':'');const lab=a.kx?'đang làm bài '+a.kx:left>0?'Tự học · còn '+Math.ceil(left/60)+' phút':a.bg?'đang học trên web':'';if(a.lab!==t+lab){a.lab=t+lab;a.tag.replaceChildren(document.createTextNode(t));if(lab)a.tag.append(el('i','',lab))}}
/* có người thật thì các bạn máy nhường chỗ */
function crowd(){if(tea)quest()}
const taken=i=>[...peers.values()].some(p=>p.seat===i&&!p.bg);
/* bạn đang mở web nhưng chưa vào phòng 3D: ngồi sẵn ở bàn. Chỗ ngồi tính từ mã của từng bạn nên máy nào cũng thấy giống nhau */
function seatBg(){const all=[...peers.values()],used=new Set(all.filter(p=>!p.bg&&p.seat>=0).map(p=>p.seat));if(seat)used.add(seat.i);let n=0;for(const p of all.filter(p=>p.bg).sort((a,b)=>String(a.uid)<String(b.uid)?-1:1)){let h=7;for(const c of String(p.uid))h=(h*31+c.charCodeAt(0))>>>0;let i=h%12,k=0;while(used.has(i)&&++k<12)i=(i+1)%12;if(used.has(i))i=[12,13,14,15].find(q=>!used.has(q));if(i==null){p.seat=-1;p.tp=[-3.4+(n++%8)*.95,7.9,PI];continue}used.add(i);p.seat=i}}
function count(){const n=peers.size+1;$('on').textContent=A.room?(n+' người trong phòng'):'Chưa nối được phòng chung'}
function meet(p){quest('pal');const nm=p.name;me.ry=Math.atan2(p.x-me.x,p.z-me.z);
  if(p.bg)return talk({who:nm,en:nm+' is studying on the website.',vi:'Bạn đang học ở trang khác của web, chưa vào phòng 3D. Em rủ bạn vào nhé!',o:[{t:'Rủ vào phòng 3D',go:1,f(){event('invite',p.peer);say(me,'Come and join us, '+nm+'!',1);endTalk();note('Đã gửi lời rủ tới '+nm+'.')}},{t:'Vẫy chào',f(){say(me,'Hi, '+nm+'!',1);me.act='wave';me.actT=2.4;event('wave',p.peer);endTalk()}},{t:'Nhắn tin cho cả phòng',f(){endTalk();openChat(1);$('ci').value='@'+nm+' '}}]});
  talk({who:nm,en:p.fend>Date.now()/1000?nm+' is studying.':'Say something to '+nm+'!',vi:p.fend>Date.now()/1000?'Bạn đang tự học, em nhắn nhẹ nhàng nhé.':'Em muốn làm gì cùng bạn?',o:[{t:'Vẫy chào',f(){say(me,'Hi, '+nm+'!',1);me.act='wave';me.actT=2.4;event('wave',p.peer);endTalk()}},{t:'Đập tay',f(){me.act='five';me.actT=1.6;me.joyT=1.6;event('five',p.peer);fiveFx(p);endTalk()}},{t:'Rủ cùng tự học',f(){event('invite',p.peer);say(me,'Let\'s study together!',1);endTalk()}},{t:'Nhắn tin cho cả phòng',f(){endTalk();openChat(1);$('ci').value='@'+nm+' '}}]})}

/* ================= Chat chung ================= */
let msgs=[],unread=0,t0=Date.now(),lastMsg=0,seenM={};
function openChat(foc){$('chat').hidden=false;unread=0;badge();$('cl').scrollTop=1e9;if(foc)setTimeout(()=>$('ci').focus(),30)}
function badge(){const b=$('cn');b.hidden=!unread;b.textContent=unread}
$('bChat').onclick=()=>$('chat').hidden?openChat(!mob):($('chat').hidden=true);$('cx').onclick=()=>$('chat').hidden=true;
function drawChat(){const c=$('cl');c.replaceChildren(...(msgs.length?msgs.map(m=>{const p=el('p',m.o?'t1':'');p.append(el('b','',m.n),document.createTextNode(m.t));const d=new Date(m.at);if(!isNaN(d))p.append(el('small','',p2(d.getHours())+':'+p2(d.getMinutes())));if(A.me.owner||m.u===A.me.id)p.append(btn('Xóa',()=>delMsg(m)));return p}):[el('p','sm','Chưa có tin nhắn nào. Chào cả lớp một câu đi em!')]));c.scrollTop=1e9}
function delMsg(m){if(A.db)Promise.resolve(A.db.collection('c3d_chat').doc(m.id).delete()).catch(()=>note('Chưa xóa được, thử lại nhé.'));else{msgs=msgs.filter(x=>x!==m);drawChat()}}
function gotMsg(m){if(seenM[m.id])return;seenM[m.id]=1;if(new Date(m.at).getTime()<Math.max(t0,Date.now()-15000))return;const a=m.u===A.me.id?me:[...peers.values()].find(p=>p.uid&&p.uid===m.u);if(a)say(a,m.t.slice(0,110),1);if($('chat').hidden&&m.u!==A.me.id){unread++;badge()}}
$('cf').onsubmit=e=>{e.preventDefault();const i=$('ci'),t=i.value.trim().slice(0,200);if(!t||Date.now()-lastMsg<900)return;lastMsg=Date.now();const m={u:A.me.id||'',n:me.name.slice(0,40),o:A.me.owner?1:0,t,at:new Date().toISOString()};i.value='';
  if(!A.db){m.id='l'+Date.now();msgs.push(m);drawChat();gotMsg(m);return}
  Promise.resolve(A.db.collection('c3d_chat').add(m)).catch(()=>{i.value=t;note('Tin chưa gửi được, em thử lại nhé.')})};
function chatOn(){drawChat();if(!A.db)return;A.db.collection('c3d_chat').orderBy('at','desc').limit(60).onSnapshot(s=>{msgs=s.docs.map(d=>{const x=d.data()||{};return{id:d.id,u:String(x.u||''),n:String(x.n||'Bạn').slice(0,40),o:!!x.o,t:String(x.t||'').slice(0,200),at:String(x.at||'')}}).filter(m=>m.t).reverse();drawChat();msgs.forEach(gotMsg)},()=>{});
  A.db.collection('c3d').doc('cfg').onSnapshot(s=>{const x=s&&s.data&&s.data();if(x)cfg={goal:num(x.goal,1,60,5),slots:(Array.isArray(x.slots)?x.slots:[]).filter(q=>q&&/^\d\d:\d\d$/.test(q.a)&&/^\d\d:\d\d$/.test(q.b)).slice(0,14).map(q=>({d:num(q.d,0,6)|0,a:q.a,b:q.b}))}},()=>{})}

/* ================= Bảng điều khiển nổi ================= */
let panK='';function pan(k,t){panK=k;endTalkSoft();$('pan').hidden=false;$('pt').textContent=t;const b=$('pb');b.replaceChildren();b.scrollTop=0;$('px').focus({preventScroll:true});return b}
function closePan(){$('pan').hidden=true;panK=''}$('px').onclick=closePan;function endTalkSoft(){if(talking)endTalk()}
$('bHon').onclick=()=>honorPanel();{const b=btn('',()=>{shut('bMore','more');honorPanel()},'ph');b.append(el('span','','Bảng vinh danh'));$('more').prepend(b)}const shop=(k,id)=>{if(!A.shop)return note('Bản xem thử chưa nối với cửa hàng của lớp.');A.shop(id,k)};$('bStu').onclick=()=>studyPanel();(A.menu||[]).forEach(m=>{const b=btn('',()=>{shut('bMore','more');m.f(b)});b.append(el('span','',m.t));$('more').insertBefore(b,$('bOut'))});$('bOut').onclick=()=>A.onExit?A.onExit():note('Đây là bản xem thử nên chưa có trang để quay về.');

/* ================= Bảng vinh danh ================= */
function week(p,k,n){if(k==='h'){let s=0;const d=wkS(n);for(let i=0;i<7;i++){s+=+(p.dm&&p.dm[dk(d)])||0;d.setDate(d.getDate()+1)}return s}return +(p.xp&&p.xp[dk(wkS(n))])||0}
function rank(k,n){return(A.players()||[]).map(p=>({p,v:week(p,k,n)})).filter(r=>r.v>0).sort((a,b)=>b.v-a.v)}
const val=(k,v)=>k==='h'?hms(v):v.toLocaleString('vi-VN')+' XP',lookOf=p=>({skin:SK.some(s=>s.id===p.ou)?p.ou:0,hood:num(p.hc,0,7)|0,tone:p.tone|0,hair:p.hair|0,hc:p.hcol|0});
let hk='h',hw=0;function honorPanel(){const b=pan('hon','Bảng vinh danh tuần');const s=el('div','seg');[['h','Giờ học'],['x','XP kiếm được']].forEach(([k,t])=>s.append(btn(t,()=>{hk=k;if(k==='x')hw=Math.max(hw,-1);honorPanel()},hk===k?'on':'')));
  const a=wkS(hw),z=wkS(hw);z.setDate(z.getDate()+6);const w=el('div','wk'),f=d=>p2(d.getDate())+'/'+p2(d.getMonth()+1),min=hk==='h'?-6:-1;const pb=btn('Tuần trước',()=>{hw--;honorPanel()}),nb=btn('Tuần sau',()=>{hw++;honorPanel()});pb.disabled=hw<=min;nb.disabled=hw>=0;pb.style.opacity=hw<=min?.35:1;nb.style.opacity=hw>=0?.35:1;w.append(pb,el('b','',(hw?'':'Tuần này · ')+f(a)+' – '+f(z)),nb);b.append(s,w);
  const r=rank(hk,hw);if(!r.length){b.append(el('p','','Tuần này chưa có số liệu. Ai vào học trước sẽ đứng đầu bảng!'));return}
  const pd=el('div','pod');[1,0,2].forEach(i=>{const x=r[i],d=el('div','p'+(i+1));if(!x)d.style.visibility='hidden';if(x){const c=el('canvas');thumb({...lookOf(x.p),xm:0},c);d.append(c,el('b','',(i+1)+'. '+x.p.name),document.createTextNode(val(hk,x.v)))}pd.append(d)});b.append(pd);
  const l=el('ol','rk');r.slice(3).forEach((x,i)=>{const q=el('li',x.p.mine?'me':'');q.append(el('span','',i+4),el('span','',x.p.name),el('span','',val(hk,x.v)));l.append(q)});b.append(l);
  if(A.demo)b.append(el('p','sm','Tên và số trong bảng này là số mẫu. Trên web IELTS bảng lấy giờ học và XP thật của lớp.'))}
let podA=[],podK='h',podSig='';function honorBoard(){const h=rank('h',0),x=rank('x',0),h1=h.length?h:rank('h',-1),x1=x.length?x:rank('x',-1);const c=honorTex.ctx,W=1280,H=600;c.fillStyle='#5a1020';c.fillRect(0,0,W,H);c.fillStyle='#7a1a2c';c.fillRect(24,130,604,446);c.fillRect(652,130,604,446);c.textAlign='center';c.fillStyle='#ffd23a';c.font='800 72px "Baloo 2"';c.fillText('Vinh danh tuần '+(h.length||x.length?'này':'trước'),W/2,88);
  [[h1,'h','Giờ học nhiều nhất',326],[x1,'x','XP nhiều nhất',954]].forEach(([r,k,t,cx])=>{c.textAlign='center';c.fillStyle='#fff';c.font='700 44px "Baloo 2"';c.fillText(t,cx,186);r.slice(0,5).forEach((q,i)=>{const y=252+i*70;c.fillStyle=['#ffd23a','#e6eef8','#f0ae72','#ffffffcc','#ffffffcc'][i];c.font='700 42px "Baloo 2"';c.textAlign='left';let n=q.p.name;while(c.measureText(n).width>310&&n.length>4)n=n.slice(0,-2);if(n!==q.p.name)n+='…';c.fillText(i+1+'. '+n,cx-282,y);c.textAlign='right';c.fillText(k==='h'?(q.v/3600).toFixed(1).replace('.',',')+' giờ':q.v.toLocaleString('vi-VN'),cx+282,y)});if(!r.length){c.font='600 36px "Baloo 2"';c.fillStyle='#ffffffcc';c.fillText('Chưa có số liệu',cx,300)}});honorTex.needsUpdate=true;
  const top=(podK==='h'?h1:x1).slice(0,3),sig=podK+top.map(q=>q.p.id+q.v+q.p.ou).join();if(sig===podSig)return;podSig=sig;podA.forEach(kill);podA=top.map((q,i)=>{const a=actor({name:(i+1)+'. '+q.p.name,x:-8.95,z:podZ[i],ry:PI/2,look:lookOf(q.p)});a.g=podH[i]+.03;a.tag.append(el('i','',val(podK,q.v)));a.stat=1;a.act=i?'clap':'hand';a.actT=1e9;a.joyT=1e9;return a})}
setInterval(()=>{if(shown&&ready){podK=podK==='h'?'x':'h';honorBoard()}},18000);

/* ================= Bảng nhiệm vụ: đường lên đỉnh 100 bài =================
   Nội dung và phần thưởng nằm ở js/kho-quests.js; phòng 3D chỉ dựng tấm bảng, mũi tên chỉ đường và ăn mừng */
const AQ=A.quest||null,QB={x:2.6,z:4.15,ry:-.44};let qTex=null;
function questStand(){if(!AQ)return;const B=new Build(),g=new T.Group(),w='#b9763d',tl=new T.Group(),F=new Build();qTex=canvasTex(780,960,()=>{});
  for(const k of[-1,1])B.add(rb(.09,2.2,.09,.03),w,k*.62,1.08,-.06,-.07);B.add(rb(.08,2.1,.08,.03),w,0,1,-.42,-.24);B.add(rb(1.42,.08,.16,.03),w,0,.55,.12);
  F.add(rb(1.5,1.8,.08,.04),'#c8434a',0,0,0);F.add(rb(1.62,.11,.2,.05),'#fff',0,.93,0);for(let i=0;i<7;i++)F.add(sph(.09,10,8),'#fff',-.68+i*.226,.95+(i%2)*.03,.02,0,0,0,1.35,.7,1);for(const k of[-1,1])F.add(sph(.07,10,8),'#ffc52e',k*.75,-.9,.03);
  tl.add(F.mesh(matS));const m=new T.Mesh(new T.PlaneGeometry(1.34,1.65),new T.MeshBasicMaterial({map:qTex}));m.position.set(0,-.02,.046);tl.add(m);tl.position.set(0,1.5,.12);tl.rotation.x=-.07;g.add(B.mesh(matS),tl);g.position.set(QB.x,0,QB.z);g.rotation.y=QB.ry;S.add(g);block(QB.x,QB.z,1.1,.7);questBoard();
  AQ.on(()=>{questBoard();if(!rm&&me)quest()});AQ.onGoto(k=>{if(/^(cook|speak|find)$/.test(k)){if(rm!==1)goRoom(1);return}(rm?goRoom(0):Promise.resolve()).then(()=>{goalK=k;quest();note('Đi theo mũi tên vàng nhé!')})})}
let qT=0;function questBoard(){if(!qTex)return;clearTimeout(qT);qT=setTimeout(()=>{AQ.board(qTex.ctx,780,960,'"Baloo 2",system-ui,sans-serif');qTex.needsUpdate=true},60)}
function questOpen(){if(goalK==='kq')goalK='';qSeen=true;AQ.open('day')}let qSeen=false;
/* làm xong bài, quay lại phòng: ăn mừng số XP vừa kiếm */
function cheer(n){if(!me||!shown||!(n>0))return;if(seat&&seat.k!=='study')stand();say(me,'+'+n+' XP!',1);me.joyT=3;me.act='clap';me.actT=2.6;burst(me.x,2.1,me.z,G_.gold,GOLD,46);burst(me.x,1.4,me.z,G_.star,['#fff3b0','#ffd23a'],24);doShine(me);event('shine')}

/* ================= Giờ tự học ================= */
const DN=['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'];let task='';try{task=localStorage.getItem('c3d-task')||''}catch(e){}
function slotNow(){const d=new Date(),h=p2(d.getHours())+':'+p2(d.getMinutes());return cfg.slots.find(s=>s.d===d.getDay()&&s.a<=h&&h<s.b)}
function goStudy(){if(seat&&seat.k!=='sleigh')return studyPanel();if(seat)stand();let i=[12,13,14,15].find(i=>!taken(i));if(i==null)i=[...Array(12).keys()].find(i=>!taken(i));if(i==null)return note('Hết chỗ ngồi rồi, em chờ một chút nhé.');sit(i);if(SE[i].k==='desk'){endTalk();studyPanel()}}
function studyPanel(){const f=FC.state(),b=pan('stu','Giờ tự học'),g=(cfg.goal||5)*3600,w=FC.week();
  const s0=slotNow();if(s0)b.append(el('p','','Đang giờ tự học chung của lớp đến '+s0.b+'. '+[...peers.values()].filter(p=>p.fend>Date.now()/1000).length+' bạn khác đang học.'));
  b.append(el('h3','','Mục tiêu tuần: '+hms(w)+' / '+cfg.goal+' giờ'));const br=el('div','bar'),i=el('i');i.style.width=Math.min(100,w/g*100)+'%';br.append(i);b.append(br);
  if(f.running){b.append(el('p','','Đồng hồ đang chạy, còn '+mmss(f.left)+'. Đứng dậy thì đồng hồ dừng.'),btn('Dừng đồng hồ',()=>{FC.pause();closePan()},'big'))}
  else{let m=f.min||25;b.append(el('h3','','Học bao lâu?'));const sg=el('div','seg');[15,25,45,60].forEach(v=>{const q=btn(v+' phút',()=>{m=v;sg.querySelectorAll('button').forEach(z=>z.className='');q.className='on'},v===m?'on':'');sg.append(q)});b.append(sg,el('h3','','Em sẽ học gì?'));const inp=el('input');inp.maxLength=80;inp.placeholder='Ví dụ: ôn 20 từ Week 4';inp.value=task;inp.setAttribute('aria-label','Việc sẽ học');b.append(inp,btn('Bắt đầu tự học',()=>{task=inp.value.trim();try{localStorage.setItem('c3d-task',task)}catch(e){}closePan();if(!seat||seat.k==='sleigh'){goStudy();closePan()}FC.start(m);say(me,'Let\'s focus!',1);push(1)},'big'))}
  b.append(el('h3','','Lịch tự học chung'));if(!cfg.slots.length)b.append(el('p','sm',A.me.owner?'Chưa có lịch. Thầy thêm khung giờ bên dưới.':'Thầy chưa đặt lịch tự học chung.'));
  cfg.slots.slice().sort((a,b)=>(a.d+6)%7-(b.d+6)%7||(a.a<b.a?-1:1)).forEach(s=>{const p=el('div','wk');p.append(el('b','',DN[s.d]+' · '+s.a+' – '+s.b));if(A.me.owner)p.append(btn('Xóa',()=>{cfg.slots=cfg.slots.filter(x=>x!==s);saveCfg()}));b.append(p)});
  if(A.me.owner){b.append(el('h3','','Thầy đặt lịch và mục tiêu'));const r=el('div','row'),d=el('select'),a=el('input'),z=el('input');DN.forEach((n,i)=>{const o=el('option','',n);o.value=i;d.append(o)});d.value=2;a.type=z.type='time';a.value='20:00';z.value='21:00';d.setAttribute('aria-label','Thứ');a.setAttribute('aria-label','Từ');z.setAttribute('aria-label','Đến');r.append(d,a,z,btn('Thêm',()=>{if(!a.value||!z.value||a.value>=z.value)return note('Giờ kết thúc phải sau giờ bắt đầu.');cfg.slots.push({d:+d.value,a:a.value,b:z.value});saveCfg()}));const q=el('div','wk'),gi=el('input');gi.type='number';gi.min=1;gi.max=60;gi.value=cfg.goal;gi.setAttribute('aria-label','Mục tiêu giờ mỗi tuần');q.append(el('b','','Mục tiêu giờ mỗi tuần'),gi,btn('Lưu',()=>{cfg.goal=clamp(+gi.value||5,1,60);saveCfg()}));b.append(r,q)}}
function saveCfg(){studyPanel();if(A.db)Promise.resolve(A.db.collection('c3d').doc('cfg').set({goal:cfg.goal,slots:cfg.slots})).catch(()=>note('Chưa lưu được lịch, thầy thử lại nhé.'))}
$('fp').onclick=()=>FC.pause();let wasRun=false,slotTold='';function studyTick(){const f=FC.state();$('fbar').hidden=!f.running;if(f.running){$('ft').textContent=mmss(f.left);$('fs').textContent=task?task.slice(0,34):'Đang tự học';$('arc').style.strokeDashoffset=100-100*f.left/(f.min*60)}
  if(wasRun&&!f.running){if(f.done){me.act='clap';me.actT=3;me.joyT=3;doShine(me);event('shine');note('Xong một phiên tự học '+f.min+' phút. Giỏi lắm!','Học tiếp',()=>FC.start(f.min))}push(1)}wasRun=f.running;
  const s=slotNow(),k=s?dk(new Date())+s.a:'';if(s&&slotTold!==k&&!f.running&&$('note').hidden){slotTold=k;note('Đến giờ tự học chung ('+s.a+' – '+s.b+')','Vào học',goStudy)}
  if(noteT>0&&(noteT-=.5)<=0)$('note').hidden=true}

/* ================= Ông già Noel ================= */
let santa,sq=0,sw=0;const SQ=[['What do we put on top of the Christmas tree?','Mình đặt gì trên đỉnh cây thông?',['A star','A stocking','A snowball'],0,'Yes! A bright, shining star.'],['Which animal pulls Santa\'s sleigh?','Con vật nào kéo xe của ông?',['A horse','A reindeer','A cat'],1,'Right! My reindeer are over there. You can ride the sleigh!'],['What do you say on December 25th?','Ngày 25/12 mình nói câu gì?',['Happy birthday!','Good luck!','Merry Christmas!'],2,'Merry Christmas to you too!'],['"I\'m going to ___ presents." Which word fits?','Từ nào điền vào chỗ trống?',['wrap','rap','ramp'],0,'Correct! We wrap presents in pretty paper.']];
function santaTalk(){santa.busy=8;santa.ry=Math.atan2(me.x-santa.x,me.z-santa.z);me.ry=santa.ry+PI;const q=SQ[sq++%SQ.length];say(santa,'Ho ho ho! '+q[0]);santa.act='wave';santa.actT=2;talk({who:'Câu đố Giáng sinh',en:'Ho ho ho! '+q[0],vi:q[1],o:q[2].map((t,i)=>({t,f(n,b){if(i!==q[3]){n.className='no';tip(b,'Chưa đúng, em thử câu khác nhé.');return}n.className='yes';b.querySelectorAll('.op button').forEach(e=>e.disabled=true);say(me,t);me.joyT=2;quest('san');setTimeout(()=>{say(santa,q[4]);santa.joyT=2;burst(me.x,2.2,me.z,G_.conf,RB,50);burst(me.x,1.6,me.z,G_.gold,GOLD,30);tip(b,q[4],1);b.querySelector('.op').append(btn('Câu khác',santaTalk,'go'))},1200)}}))})}
const WP=[[-5.2,5.4],[-.5,5.3],[3.1,5.6],[-.5,6.4]];function santaStep(dt){const a=santa;if(a.off)return;for(const q of[me,...peers.values()])if(!talking){const x=a.x-q.x,z=a.z-q.z,d=Math.hypot(x,z);if(d<(q.shine>0?2.2:1.1)&&d>.01){const v=dt*(q.shine>0?3:1.2);a.x=clamp(a.x+x/d*v,-6.6,4.2);a.z=clamp(a.z+z/d*v,5,7.6)}}if(a.busy>0){a.busy-=dt;a.walk+=(0-a.walk)*dt*8;return}const p=WP[sw],dx=p[0]-a.x,dz=p[1]-a.z,d=Math.hypot(dx,dz);if(d<.15){sw=(sw+1)%WP.length;a.busy=rnd(3,7);if(Math.random()<.5)say(a,'Ho ho ho! Merry Christmas!',1);return}a.x+=dx/d*dt*.95;a.z+=dz/d*dt*.95;a.walk+=(.6-a.walk)*dt*5;let q=Math.atan2(dx,dz)-a.ry;q=Math.atan2(Math.sin(q),Math.cos(q));a.ry+=q*Math.min(1,dt*5)}

/* ================= Vòng lặp ================= */
let last=0,tt=0,acc=0,fr=0,slow=0,ready=false;
function frame(now){raf=requestAnimationFrame(frame);const raw=(now-last)/1000||.016,dt=Math.min(.05,raw);last=now;tt+=dt;size();
  move(dt);if(faceCam&&!seat){const a=me.ry+.35;let d=a-yaw;d=Math.atan2(Math.sin(d),Math.cos(d));yaw+=d*Math.min(1,dt*5);pitch+=(.12-pitch)*Math.min(1,dt*5);dist+=((me.c.P.mount?4.4:3.5)-dist)*Math.min(1,dt*5)}
  if(!talking&&!seat){let d=0-tea.ry;const n=Math.hypot(me.x-tea.x,me.z-tea.z);if(n<3.5)d=Math.atan2(me.x-tea.x,me.z-tea.z)-tea.ry;d=Math.atan2(Math.sin(d),Math.cos(d));tea.ry+=d*Math.min(1,dt*4)}
  for(const a of actors)petStep(a,dt,tt);santaStep(dt);for(const p of peers.values())peerStep(p,dt);for(const a of actors)if(!a.off)pose(a,dt,tt);else a.tag.style.visibility=a.bub.style.visibility='hidden';
  for(const f of anim)f(tt,dt);guide(tt);camera(dt);findNear();cam.updateMatrixWorld();fxRun(dt);for(const a of actors)if(!a.off)label(a);push();R.render(S,cam);
  acc+=raw;fr++;if(acc>.5){seatBg();studyTick();const fps=fr/acc;acc=fr=0;if(!document.hidden&&raw<.4){slow=fps<30?slow+1:Math.max(0,slow-1);if(slow>5&&(qual>.35||pr>1)){slow=0;qual=Math.max(.35,qual*.7);if(pr>1){pr=Math.max(1,pr*.8);R.setPixelRatio(pr);W=0}}}}}

async function start(){
  try{await Promise.race([Promise.all(['800 40px "Baloo 2"','600 40px "Baloo 2"','40px "Patrick Hand"'].map(f=>document.fonts.load(f,'Aăâđ'))),new Promise(r=>setTimeout(r,3500))])}catch(e){}
  boardTex=canvasTex(1500,560,()=>{});buildRoom();plane(boardTex,7.6,2.837,-.9,2.42,ZF+.175,0,1);fxInit();
  board('Merry Christmas, class!',['Today: Let\'s talk about movies|Hôm nay: nói về phim','1. Come to the board for the lesson|Học bài trên bảng','2. Do the Christmas quiz by the tree|Câu đố Giáng sinh','3. Visit the Food room|Ghé phòng Food']);
  /* lớp chỉ có người thật. Bài trên bảng và câu đố Giáng sinh vẫn có tiếng đọc nhưng không có nhân vật */
  const ghost=o=>Object.assign({y:0,ry:0,act:'',actT:0,joyT:0,talkT:0,bubT:0,shine:0,off:true,look:{},tag:{style:{}},bub:{style:{},hidden:true},c:{root:{visible:false}}},o);
  tea=ghost({name:'Bảng đen',x:-.9,z:ZF+1,vr:'t'});santa=ghost({name:'Cây thông',x:-7.7,z:7.2,vr:'s'});
  me=actor({name:A.me.name||'Em',x:AQ?rnd(-.6,.9):rnd(-1.6,1),z:rnd(5,5.8),ry:PI,look,me:1});yaw=.12;pitch=.3;dist=5;
  if(AQ&&!A.me.owner)goalK='kq';quest();skBtn();honorBoard();crowd();count();size();chatOn();
  if(A.room){A.room.onPeers(onPeers);if(A.room.onConnection)A.room.onConnection(c=>{if(c){sent='';push(1)}})}
  $('load').remove();ready=true;last=performance.now();raf=requestAnimationFrame(frame);push(1);setTimeout(()=>vprep(['k']),300)}
addEventListener('pagehide',()=>{if(shown)leave(1)});
start().catch(e=>{console.error(e);$('lt')&&($('lt').textContent='Lớp chưa mở được trên máy này: '+e.message)});
const dbg={get me(){return me},get peers(){return peers},get S(){return S},sit,stand,ask,setLook,doShine,honorPanel,studyPanel,shine,openChat,SK,SE,info:R.info,honorBoard,petLoad,petMake,petAnim,get PETS(){return PETS},thumb,set yaw(v){yaw=v},set pitch(v){pitch=v},set dist(v){dist=v},stopIn(){walkIn=0},rank};

/* mũi tên 3D chỉ đúng chỗ cần tới */
let gArr;function guide(t){if(!gArr){gArr=new T.Group();const m=new T.Mesh(cone(.2,.42,4),new T.MeshBasicMaterial({color:'#ffc53d'}));m.rotation.x=PI;const o=new T.Mesh(cone(.27,.54,4),new T.MeshBasicMaterial({color:'#2b2440',side:T.BackSide}));o.rotation.x=PI;const r=new T.Mesh(rin(.52,.66),SM('#ffc53d'));r.rotation.x=-PI/2;gArr.add(m,o,r);gArr.u=[m,o,r];m.material.depthTest=o.material.depthTest=false;m.material.transparent=o.material.transparent=true;o.renderOrder=7;m.renderOrder=8;S.add(gArr)}
  let p=null,h=2.5;if(goalK==='les')p=seat?null:{x:-.9,z:ZF+2,g:.2};else if(goalK==='san')p={x:-6.1,z:5.8};else if(goalK==='kq')p={x:QB.x,z:QB.z+.1,g:.28};else if(goalK==='food')p={x:-1.6,z:ZB-.8};else if(goalK==='pal'){let b=1e9;for(const a of peers.values()){if(a.rm)continue;const d=Math.hypot(a.x-me.x,a.z-me.z);if(d<b){b=d;p=a}}}else if(goalK==='sit'){let b=1e9;h=1.6;SE.forEach((s,i)=>{if(s.k!=='desk'||taken(i))return;const d=Math.hypot(s.x-me.x,s.z-me.z);if(d<b){b=d;p=s}})}
  gArr.visible=!!p&&!talking&&!FC.state().running&&!(me.shine>0)&&$('ward').hidden;if(!gArr.visible)return;const y=(p.g||0);gArr.position.set(p.x,y,p.z);const q=h+Math.abs(Math.sin(t*3))*.22;gArr.u[0].position.y=gArr.u[1].position.y=q;gArr.u[0].rotation.y=gArr.u[1].rotation.y=t*2;gArr.u[2].position.y=.05;gArr.u[2].scale.setScalar(1+Math.sin(t*4)*.08)}
const fold=(b,x)=>{const o=$(x).hidden;$(x).hidden=!o;$(b).setAttribute('aria-expanded',o)},shut=(b,x)=>{$(x).hidden=true;$(b).setAttribute('aria-expanded',false)};
$('goal').onclick=()=>AQ&&!rm?questOpen():goalK?fold('goal','ql'):studyPanel();$('bMore').onclick=()=>fold('bMore','more');$('aM').onclick=()=>fold('aM','emo');
wrap.addEventListener('pointerdown',e=>{const t=e.target;if(!t.closest('.lf'))shut('goal','ql');if(!t.closest('#btns'))shut('bMore','more');if(!t.closest('#acts'))shut('aM','emo')});

/*PETGAME*/
/* web bên ngoài đổi trang phục, màu áo hoặc thú cưng: cập nhật ngay trong phòng */
function sync(o){if(!me)return;const c={};for(const k in o)if(o[k]!=null&&o[k]!==look[k])c[k]=o[k];if(!Object.keys(c).length){if(!$('ward').hidden)ward(1);return}Object.assign(look,c);try{localStorage.setItem(LK,JSON.stringify(look))}catch(e){}dress(me);skBtn();push(1);if(!$('ward').hidden)ward(1);if(FD&&FD.refresh)FD.refresh()}
