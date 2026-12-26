/* ================= Nốc ao: đấm nhau cho vui, ăn đủ mười cú thì bất tỉnh =================
   Tệp chạy thật là js/class3d-ko.js (chép y nguyên từ lab/ko/ko.js). js/class3d.js nạp tệp này sau khi vào web;
   thiếu tệp thì nút Đấm vẫn chạy như cũ.

   Ai quyết định: máy của người BỊ đấm. Máy đó đếm đủ 10 cú thì tự bốc 10, 15 hoặc 30 giây rồi báo cho mọi máy.
   Báo bằng một mục nhỏ trong tin vị trí: b=[1,số lượt,số giây] đang bất tỉnh, [2,n,0] đang đội nồi, [3,n,0] đang đỡ.
   Đấm Thầy thì dính đòn ngay cú đầu: máy của người đấm tự bốc đòn rồi báo bằng tin {k:'hon',to:máy Thầy,c:số đòn}.
   Đang học (làm bài, ôn từ, xem bài, giờ tự học, ngồi bàn, phòng học, đấu trường) thì không bao giờ bất tỉnh. */
window.C3D_KO=K=>{
const{T,S,M,Cut,sph,cyl,cap,tor,keep5,G_,burst,puff,canvasTex,el,$,wrap,num,clamp,rnd}=K,PI=Math.PI,TAU=PI*2,V=(x,y,z)=>new T.Vector3(x,y,z);
const MAX=10,DUR=[10,15,30],SAFE=60,HELP=5,/* chỉ những chỗ chơi: đảo, sảnh trường, cửa hàng, rạp phim */PLAY=new Set([2,3,5,16]);
const now=()=>performance.now()/1000,me=()=>K.me,ez=u=>{u=clamp(u,0,1);return u*u*(3-2*u)};
let my=null,nn=1+Math.random()*900|0,guard=0,shT=0,shC=0,lastHit=-99,kv=null,pourT=0,rt=null,mode=0,sosT=0;
const zone=()=>PLAY.has(K.rm)&&!(K.FD&&(K.FD.lock||K.FD.hold)),busy=()=>!K.free()||!K.shown()||!$('pan').hidden||K.doing()!=='',/* đang nằm mà mở bài ra học thì tỉnh ngay; nhắn tin, thay đồ thì không */study=()=>!K.shown()||!K.free()||!['','look','chat','shop','see'].includes(K.doing());

/* ---- tiếng: o(kiểu, từ, tới, dài, to, trễ), n(tần số, độ nhọn, dài, to, trễ) ---- */
const SND={
 keng(o,n){for(const[f,v,d]of[[1180,.2,.5],[1865,.13,.42],[2710,.09,.3],[3920,.05,.2]])o('sine',f,f*.995,d,v);n(3200,2,.03,.35)},
 ko(o,n){o('sine',170,38,.34,.7);n(300,.6,.2,.6);for(const a of[.5,.68,.86]){o('sine',2093,2080,.5,.12,a);o('sine',3136,3110,.36,.06,a)}},
 bay(o){o('triangle',300,1500,.42,.1)},
 xoay(o){for(let i=0;i<4;i++)o('triangle',500+i*90,900+i*120,.12,.07,i*.13)},
 bep(o,n){o('sine',420,70,.2,.35);n(500,.8,.1,.3);o('sine',180,900,.16,.2,.3)},
 nuoc(o,n){n(1400,.5,.38,.5);n(700,.7,.5,.3,.08);for(let i=0;i<5;i++)o('sine',500+Math.random()*700,1300,.05,.05,.2+i*.07)},
 chim(o){for(let i=0;i<3;i++)o('sine',2600+i*180,3300,.06,.035,i*.09)},
 am(o,n){n(110,.5,.7,.4);n(170,.6,.4,.3,.12)},
 set(o,n){n(1900,.5,.16,.55);n(260,.4,.8,.6,.02);o('sawtooth',210,40,.45,.14)},
 sach(o,n){o('sine',140,34,.32,.8);n(420,.7,.22,.6);n(1500,1,.05,.3)},
 phup(o,n){n(900,.7,.16,.35);o('sine',280,820,.18,.2)},
 ga(o){for(let i=0;i<3;i++)o('square',760,500,.07,.05,i*.15);o('square',640,1120,.2,.06,.48);o('square',1120,760,.16,.05,.68)},
 bom(o){for(let i=0;i<5;i++)o('triangle',300+i*130,420+i*150,.15,.09,i*.2)},
 no(o,n){n(1500,.5,.12,.75);o('sine',320,55,.2,.55)},
 la(o){o('triangle',349,349,.13,.13);o('triangle',262,196,.34,.15,.17)},
 day(o){o('triangle',392,392,.1,.1);o('triangle',523,523,.1,.1,.1);o('triangle',784,784,.2,.12,.2)}};
const snd=(k,a)=>K.snd(SND[k],a);

/* ---- hình khối ---- */
const kim=()=>M('komk',()=>new T.MeshStandardMaterial({color:'#dfe5ec',roughness:.28,metalness:.7,envMap:K.matP.envMap,envMapIntensity:1.05,side:T.DoubleSide}));
const geo=(k,f)=>M('kog'+k,()=>keep5(f(new Cut('leather')).mesh().geometry));
/* nồi úp đầu: đội 60 giây sau khi tỉnh, đấm vào chỉ nghe KENG */
const lathe=(p,n=36)=>new T.LatheGeometry(p.map(q=>new T.Vector2(q[0],q[1])),n);
function potMk(){const g=new T.Group(),b=new T.Mesh(M('kopot',()=>keep5(lathe([[0,.5],[.42,.5],[.52,.47],[.56,.4],[.575,.06],[.62,.045],[.62,.015],[.575,.01],[.55,.05],[.535,.38],[.4,.46],[0,.46]]))),kim()),h=new T.Mesh(geo('ph',B=>{for(const s of[1,-1]){B.as('leather',tor(.1,.03),'#e8352c',s*.64,.2,0,0,0,0,1,1.05,1.1);B.as('leather',cyl(.03,.03,.02),'#ffc93c',s*.585,.27,0,0,0,PI/2);B.as('leather',cyl(.03,.03,.02),'#ffc93c',s*.585,.13,0,0,0,PI/2)}return B}),K.matP);b.castShadow=true;g.add(b,h);g.rotation.set(-.1,.35,.13);return g}
/* nắp vung làm khiên */
function lidMk(){const g=new T.Group(),b=new T.Mesh(M('kolid',()=>{const q=lathe([[0,.13],[.12,.125],[.3,.085],[.42,.03],[.455,.02],[.455,-.01],[.42,-.012],[0,.08]]);q.rotateX(PI/2);return keep5(q)}),kim()),h=new T.Mesh(geo('lh',B=>B.as('leather',cyl(.035,.05,.07),'#ffc93c',0,0,.16,PI/2).as('leather',sph(.075,16,12),'#e8352c',0,0,.225,0,0,0,1,1,.7)),K.matP);b.castShadow=true;g.add(b,h);return g}
/* chim bay vòng quanh đầu */
function birdMk(){const g=new T.Group();g.b=[];for(let i=0;i<3;i++){const o=new T.Group(),c=['#ffd23a','#ff8fb8','#7fd4ff'][i],d=['#ffb000','#ff6a9c','#4fb4ee'][i],bo=new T.Mesh(geo('bb'+i,B=>B.as('cloth',sph(.075,16,12),c,0,0,0,0,0,0,.92,.92,1.12).as('cloth',sph(.05,14,10),c,0,.05,.065).as('leather',new T.ConeGeometry(.02,.05,10),'#ff7a1a',0,.045,.128,PI/2).as('leather',sph(.011,8,6),'#2b2440',.028,.068,.104).as('leather',sph(.011,8,6),'#2b2440',-.028,.068,.104).as('cloth',new T.ConeGeometry(.03,.09,8),d,0,.015,-.11,-PI/2,0,0,1.4,1,.5)),K.matP);
  o.add(bo);o.w=[1,-1].map(s=>{const w=new T.Mesh(M('kowg'+i+s,()=>{const q=new T.SphereGeometry(.06,12,8);q.scale(1.15,.16,.72);q.translate(s*.062,0,0);return keep5(q)}),M('kowm'+i,()=>new T.MeshStandardMaterial({color:d,roughness:.8})));w.position.set(s*.055,.02,-.005);o.add(w);return w});g.add(o);g.b.push(o)}return g}
function pailMk(){const g=new T.Group();g.add(new T.Mesh(geo('pail',B=>B.as('leather',M('kopl',()=>keep5(lathe([[0,-.17],[.15,-.17],[.215,.16],[.235,.165],[.235,.19],[.2,.19],[.135,-.14],[0,-.14]],28))),'#2f8fd8').as('leather',tor(.222,.014),'#ffd23a',0,.17,0,PI/2).as('leather',cyl(.196,.19,.02,24),'#bfeaff',0,.1,0).as('leather',tor(.215,.012,PI),'#e9eef4',0,.17,0)),K.matP));return g}

/* ---- vạch mười cú trên đầu ---- */
const pipTx=n=>M('kopip'+n,()=>canvasTex(320,56,x=>{x.fillStyle='#2b2440';x.beginPath();x.roundRect(2,4,316,48,24);x.fill();for(let i=0;i<MAX;i++){x.fillStyle=i<n?(n>=9?'#ff4a3d':i<3?'#ffd84a':i<6?'#ffab2e':'#ff6a3d'):'#ffffff2e';x.beginPath();x.roundRect(17+i*29,15,24,26,8);x.fill()}}));
function pips(a,t){const n=a.mz&&!a.ko&&!a.mu&&!a.sit&&!a.owner&&!(a===me()&&K.A.me.owner)&&zone()?Math.min(MAX,a.mz.h.length):0;if(!n){if(a.kb)a.kb.visible=false;return}
 if(!a.kb||a.kb.parent!==a.c.root){a.kb=new T.Sprite(new T.SpriteMaterial({transparent:true,depthTest:false,depthWrite:false,fog:false}));a.kb.renderOrder=39;a.c.root.add(a.kb);a.kn=-1}
 if(a.kn!==n){a.kn=n;a.kbT=now();a.kb.material.map=pipTx(n);a.kb.material.needsUpdate=true}const p=now()-a.kbT,q=1+.35*Math.exp(-p*7)+(n>=8?.05*Math.sin(t*11):0);a.kb.visible=true;a.kb.scale.set(.66*q,.1155*q,1);a.kb.position.set(0,(a.y||0)+a.c.top+.02,0)}

/* ---- trò lạ ở cú thứ ba, năm, bảy; cú nào cũng thấy giống nhau trên mọi máy vì chỉ dựa vào số cú ---- */
const big=(a,b)=>a.owner||a===me()&&K.A.me.owner||zone()&&b.mz&&b.mz.h.length%5===4?.85:0;
function trick(b,k){b.tr={k,t0:now()}}
function hit(a,b,c){if(!zone()||a===b)return;const L=b.mz.h.length,p=K.head(b),m=me(),boss=a.owner||a===m&&K.A.me.owner;
 /* trúng Thầy: Thầy không xoay, không văng, không gục; người đấm lãnh đòn */if(b.owner||b===m&&K.A.me.owner){if(a===m&&!boss)hon(b);if(b===m){lastHit=now();if(L>=MAX)K.heal(m)}return}
 if(L===3){trick(b,'xoay');K.pop('XOAY!',p.x,p.y+.75,p.z,.95);snd('xoay',b)}
 else if(L===7){trick(b,'bep');K.pop('BẸP!',p.x,p.y+.75,p.z,.95);snd('bep',b)}
 else if(L%5===0&&L<MAX||boss){trick(b,'vang');K.pop('VĂNG!',p.x,p.y+.8,p.z,1.15);snd('bay',b);if(!b.sit)b.vy=Math.max(b.vy||0,3.4);if(b===m&&K.free()){const dx=m.x-a.x,dz=m.z-a.z,l=Math.hypot(dx,dz)||1;kv={x:dx/l*7,z:dz/l*7}}}
 else if(L===MAX-1)K.pop('SẮP GỤC!',p.x,p.y+.8,p.z,.95,1);
 if(b!==m)return;lastHit=now();
 if(L<MAX)return;
 if(!busy())knock(a)}

/* ---- đỡ và nồi: găng dội lại ---- */
function block(a,b){if(b===me()&&!K.long()&&study()||b.ko)return true;if(!(b.mu||b.sh)||a===b)return false;const p=K.head(b);K.pop('KENG!',p.x,p.y+.55,p.z,1);burst(p.x,p.y+.1,p.z,G_.star,['#fff','#ffe08a','#bfe4ff'],14);snd('keng',b);b.kgT=now();if(b.mu){a.dau=.6;if(a===me())K.shake(.12)}
 if(b===me()&&b.sh){b.joyT=1.4;K.emit('do',a.peer)}return true}
/* người đỡ được báo sang: chính người đấm lãnh cú vừa rồi */
function back(b){const m=me(),p=K.head(m);K.hit(m,3);K.pop('DỘI LẠI!',p.x,p.y+.8,p.z,.95,1);K.snd('hit',m,m.mz.h.length);K.say(m,'Ouch!',1);lastHit=now();K.push(1);if(m.mz.h.length>=MAX&&zone()&&!K.A.me.owner&&!busy())knock(b)}
function guardUp(){const m=me(),t=now();if(m.ko||m.mu||t<shC||m.sit)return;shT=t+1.5;shC=t+5;m.sh=1;m.shT=t;nn++;K.push(1)}

/* ---- ngã, nằm, tỉnh ---- */
function fall(a,n,d){safe(()=>skEnd(a));if(a.hn)honEnd(a);a.ko={n,d,t0:now(),s:0};a.act='';a.actT=0;a.shine=0;a.joyT=0;a.tr=null;a.sh=0;a.mu=0;if(!K.gone(a))snd('bay',a)}
function rise(a){if(!a.ko)return;a.ko=null;a.up=now();a.choa=0;if(!K.gone(a)){snd('day',a);const g=a.c.root.position;burst(g.x,g.y+.6,g.z,G_.star,['#fff','#ffe08a','#9fe0ff'],14)}}
function knock(a){const m=me();if(my)return;my={n:++nn,d:DUR[Math.random()*DUR.length|0],t0:now()};kv=null;K.still();fall(m,my.n,my.d);if(m.mz)m.mz.at=K.tt();wrap.classList.add('knd');box.hidden=false;sos.disabled=false;who.textContent=a&&a.name?K.ten2(a.name)+' vừa cho em đo ván':'Em bị đo ván';try{const u=navigator.userActivation;if(navigator.vibrate&&(!u||u.hasBeenActive))navigator.vibrate([60,40,120])}catch(e){}safe(()=>fine(a));K.push(1)}
function wake(by,quiet){if(!my)return;const m=me();my=null;rise(m);K.heal(m);wrap.classList.remove('knd');box.hidden=true;if($('note').textContent.startsWith(NT))$('note').hidden=true;if(!K.A.me.owner&&!quiet){guard=now()+SAFE;m.mu=1}nn++;if(by)K.say(m,'Thank you, '+K.ten2(by)+'!',1);else if(!quiet)K.say(m,sorry?'Sorry, teacher!':'Where am I?',1);sorry=0;K.push(1)}

/* ================= Đấm Thầy =================
   0 văng ba thước · 1 xỉu liền · 2 sét đánh · 3 sách rơi · 4 thành con gà · 5 bong bóng.
   Văng và xỉu ra nhiều hơn; không ra hai lần liền cùng một đòn. */
const LINE='Sao con dám hỗn với Thầy!',FAR=3,BAY=.85,CUOI=[4.2,0,4.6,4.6,10,5.2],/* đứng yên và máy quay nhìn từ bên hông trong lúc này */KHOA=[2.7,0,4.2,3,2.6,4.1],LA=[1.25,1.7,1.5,1.2,1.1,3.0];
let hl=-1,nx=-1,sorry=0;
const boc=()=>{const L=[0,0,1,1,2,3,4,5].filter(x=>x!==hl);return hl=nx>=0?nx:L[Math.random()*L.length|0]};
function hon(t){const m=me();if(my||m.hn)return;setTimeout(()=>{if(my||m.hn||!zone()||busy()||!t.c||K.gone(t))return;boc();K.emit('hon',t.peer,{c:hl});honPlay(m,hl,t)},300)}
function honPlay(a,i,t,vui){safe(()=>skEnd(a));const m=me(),p=K.head(a),tk=a.hk=(a.hk||0)+1;if(a.hn)honEnd(a);a.tr=null;a.shine=0;
 if(i===1){if(!a.ko)K.pop('XỈU!',p.x,p.y+.8,p.z,1.1);if(a===m){sorry=1;knock(t)}}
 else{const dx=a.x-t.x,dz=a.z-t.z,l=Math.hypot(dx,dz)||1;a.hn={k:i,vui,t0:now(),s:0,x:a.x,z:a.z,dx:dx/l,dz:dz/l,w:0};if(a===m){m.ry=Math.atan2(-dx,-dz);m.lk=1;kv=null;K.still();wrap.classList.add('hnd')}
  if(i===0){a.vy=BAY*6.25;K.pop('VÈO!',p.x,p.y+.7,p.z,1.15);snd('bay',a)}else if(i===2)snd('am',a);else if(i===5)snd('bom',a)}
 if(vui){if(i===4)setTimeout(()=>{if(a.hk===tk&&a.c&&!a.ko&&!K.gone(a))K.say(a,'Cluck, cluck!',1)},1500);return}
 setTimeout(()=>{if(a.hk!==tk||!t.c||K.gone(t)||!a.c)return;K.say(t,LINE,1);t.act='hand';t.actT=1.8;t.ry=Math.atan2(a.x-t.x,a.z-t.z);snd('la',t);if(a===me())scold(t)},LA[i]*1000);
 if(i!==1)setTimeout(()=>{if(a.hk===tk&&a.c&&!a.ko&&!K.gone(a))K.say(a,i===4?'Cluck, cluck!':'Sorry, teacher!',1)},LA[i]*1000+2300)}
function honEnd(a){const G=a.c.bodyG,h=a.hn;a.hn=null;if(a===me()){a.lk=0;wrap.classList.remove('hnd')}soot(a,0);G.visible=true;G.rotation.x=0;G.position.x=0;a.c.root.scale.set(1,1,1);for(const o of[a.oC,a.oB,a.oG])if(o)o.visible=false;if(h&&h.k===4&&!a.ko&&!K.gone(a)){const x=a.c.root.position;burst(x.x,x.y+.7,x.z,G_.smoke,['#fff','#f1e6d4'],20);snd('phup',a);K.say(a,h.vui?'I am back!':'Sorry, teacher!',1)}}
/* cháy đen: quần áo, tóc thành màu than, mặt sạm lại nhưng vẫn thấy mắt */
function soot(a,on){if(!on){if(a.so){for(const[m,w]of a.so.L)if(m.material===a.so.k)m.material=w;if(a.so.f)a.so.f.color.copy(a.so.c);if(a.so.h)a.so.h.scale.y=a.so.y;a.so=null}return}if(a.so)return;
 const k=M('kothan',()=>new T.MeshStandardMaterial({color:'#4a423d',roughness:1,side:T.DoubleSide})),f=a.c.av.face.material,L=[];a.c.bodyG.traverse(m=>{if(m.isMesh&&m!==a.c.av.face&&!m.material.transparent&&m.material!==k){L.push([m,m.material]);m.material=k}});const H=a.c.av.hair&&a.c.av.hair.scale?a.c.av.hair:null;a.so={L,k,f:f.color?f:null,c:f.color?f.color.clone():null,h:H,y:H?H.scale.y:1};if(f.color)f.color.multiplyScalar(.42);/* tóc dựng đứng */if(H)H.scale.y*=1.13}
const hop=(x,y,z)=>new T.BoxGeometry(x,y,z);
function cloudMk(){const g=new T.Group(),c=new T.Mesh(geo('may',B=>{for(const[x,y,z,r]of[[0,0,0,.42],[.42,-.06,.04,.31],[-.44,-.05,-.02,.33],[.16,.2,-.08,.31],[-.2,.17,.1,.29],[.72,-.12,0,.2],[-.74,-.12,.03,.21]])B.as('cloth',sph(r,14,10),'#5d6577',x,y,z,0,0,0,1,.82,1);return B}),K.matP);g.b=new T.Mesh(M('koset',()=>{const s=new T.Shape(),P=[[.1,0],[-.2,-.95],[.02,-.9],[-.17,-1.62],[.34,-.72],[.1,-.77],[.32,0]];P.forEach((p,i)=>s[i?'lineTo':'moveTo'](p[0],p[1]));const q=new T.ExtrudeGeometry(s,{depth:.07,bevelEnabled:false});q.translate(0,0,-.035);return keep5(q)}),M('kosetm',()=>new T.MeshBasicMaterial({color:'#ffe34d',side:T.DoubleSide})));g.b.position.y=-.2;g.add(c,g.b);return g}
function bookMk(){const g=new T.Group(),t=(w,h,f)=>canvasTex(w,h,x=>{x.fillStyle='#c62f27';x.fillRect(0,0,w,h);x.strokeStyle='#ffd23a';x.lineWidth=w*.02;x.strokeRect(w*.045,w*.045,w*.91,h-w*.09);x.fillStyle='#ffe9a8';x.font='800 '+f+'px "Baloo 2",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('IELTS',w/2,h/2+f*.06)}),L=(w,h,k,W,H,f)=>new T.Mesh(M('kosb'+k,()=>keep5(new T.PlaneGeometry(w,h))),M('kosm'+k,()=>new T.MeshBasicMaterial({map:t(W,H,f)})));
 const b=new T.Mesh(geo('sach',B=>B.as('leather',hop(1.7,.06,1.24),'#c62f27',0,.2,0).as('leather',hop(1.7,.06,1.24),'#c62f27',0,-.2,0).as('leather',hop(1.7,.46,.06),'#c62f27',0,0,.62).as('cloth',hop(1.62,.36,1.16),'#fff6e2',0,0,-.02)),K.matP);b.castShadow=true;const s=L(1.6,.4,'g',512,128,104),n=L(1.6,1.14,'t',512,365,150);s.position.set(0,0,.655);n.position.set(0,.233,0);n.rotation.x=-PI/2;g.add(b,s,n);return g}
function henMk(){const g=new T.Group(),b=new T.Mesh(geo('ga',B=>{const w='#fffaf0',d='#f2e4c8';B.as('cloth',sph(.34,20,14),w,0,.52,-.04,.12,0,0,.92,.88,1.12).as('cloth',sph(.22,16,12),w,0,.78,.2,-.5,0,0,.9,1.25,.9).as('cloth',sph(.235,18,14),w,0,1.02,.27);
  for(const[x,y,z,r]of[[0,1.27,.24,.075],[0,1.245,.35,.06],[0,1.235,.13,.06]])B.as('leather',sph(r,10,8),'#e8322b',x,y,z,0,0,0,.6,1.15,1);B.as('leather',new T.ConeGeometry(.075,.2,12),'#ff9a1f',0,1.0,.55,PI/2).as('leather',sph(.06,10,8),'#e8322b',0,.87,.47,0,0,0,.7,1.3,.7);
  for(const s of[1,-1])B.as('leather',sph(.05,12,10),'#2b2440',s*.115,1.07,.455).as('cloth',sph(.017,8,6),'#ffffff',s*.105,1.09,.5);for(let i=-1;i<2;i++)B.as('cloth',new T.ConeGeometry(.1,.42,10),i?d:w,i*.12,.74,-.44,-.75,0,-i*.35,1,1,.45);return B}),K.matP);b.castShadow=true;g.add(b);
 g.w=[1,-1].map(s=>{const m=new T.Mesh(geo('gaw'+s,B=>B.as('cloth',sph(.2,14,10),'#f2e4c8',s*.03,-.12,-.02,.25,0,0,.32,.95,1.15)),K.matP);m.position.set(s*.31,.66,-.04);g.add(m);return m});g.l=[1,-1].map(s=>{const m=new T.Mesh(geo('gal',B=>B.as('leather',cyl(.024,.024,.26,8),'#ff9a1f',0,-.13,0).as('leather',hop(.13,.025,.17),'#ff9a1f',0,-.255,.045)),K.matP);m.position.set(s*.12,.27,0);g.add(m);return m});return g}
/* thước dây kéo từ chỗ đứng tới chỗ rơi */
const TP=[],tapeTx=()=>M('kotape',()=>canvasTex(768,96,(x,W,H)=>{x.fillStyle='#ffd23a';x.beginPath();x.roundRect(2,2,W-4,H-4,14);x.fill();x.fillStyle='#2b2440';for(let i=0;i<=30;i++){const h=i%10?i%5?18:28:42,X=14+i*(W-28)/30;x.fillRect(X-2,0,4,h)}x.font='800 50px "Baloo 2",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('3 thước',W/2,H*.68)}));
function tape(x0,z0,x1,z1,g){const l=Math.hypot(x1-x0,z1-z0);if(l<1.6)return;let p=TP.find(p=>!p.on);if(!p){p={o:new T.Mesh(M('kotpg',()=>{const q=new T.PlaneGeometry(1,.36);q.rotateX(-PI/2);return keep5(q)}),new T.MeshBasicMaterial({map:tapeTx(),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}))};p.o.renderOrder=3;S.add(p.o);TP.push(p)}
 let r=Math.atan2(-(z1-z0),x1-x0);const c=K.cam.position,ux=-Math.sin(r),uz=-Math.cos(r);if(ux*(c.x-x0)+uz*(c.z-z0)>0)r+=PI;p.on=1;p.t=0;p.l=l;p.o.position.set((x0+x1)/2,g+.045,(z0+z1)/2);p.o.rotation.y=r;p.o.visible=true}
function tapeRun(dt){for(const p of TP){if(!p.on)continue;p.t+=dt;if(p.t>3.4){p.on=0;p.o.visible=false;continue}p.o.scale.set(p.l*ez(p.t/.3)||.001,1,1);p.o.material.opacity=clamp((3.4-p.t)/.4,0,1)}}
function honPose(a,dt,t){const h=a.hn,u=now()-h.t0,G=a.c.bodyG,P=a.c.P,r=a.c.root,x=a.x,z=a.z,g=a.g||0,own=a===me(),sm=(n,c=['#ffffff','#f1e6d4','#dfe9f2'])=>burst(x,g+.35,z,G_.smoke,c,n);if(a.sit||u>CUOI[h.k]){honEnd(a);return}if(own){const l=u<KHOA[h.k]?1:0;if(a.lk!==l){a.lk=l;wrap.classList.toggle('hnd',!!l)}}
 if(h.k===0){if(u<BAY){const q=u/BAY,th=(LIE-TAU)*q;G.rotation.x=th;G.position.y+=(.8-.8*Math.cos(th))*(1-q)+.25*q;G.position.z=-.8*Math.sin(th);P.aL.rotation.set(-.2,0,1.5);P.aR.rotation.set(-.2,0,-1.5);P.lL.rotation.x=Math.sin(t*22)*.7;P.lR.rotation.x=-P.lL.rotation.x;if(P.mount)P.mount.visible=false;h.w+=dt;if(h.w>.05){h.w=0;puff(G_.smoke,'#ffffff',x,g+a.y+.5,z,0,.3,0,.6,.3,0)}}
  else{if(!h.s){h.s=1;sm(20);snd('bep',a);K.pop('BỊCH!',x,g+1.2,z,1.05);if(own)K.shake(.3);tape(h.x,h.z,x,z,g)}if(u<1.55){G.rotation.x=LIE;G.position.y=.25;G.position.z=.78;P.lL.rotation.set(-.2,0,.2);P.lR.rotation.set(.12,0,-.2);P.aL.rotation.set(-.15,0,1.35);P.aR.rotation.set(-.15,0,-1.35);a.choa=.3}else if(h.s<2){h.s=2;a.up=now();G.rotation.x=LIE}}}
 else if(h.k===2){if(!a.oC||a.oC.parent!==r){a.oC=cloudMk();r.add(a.oC)}const c=a.oC,q=ez(u/.3)*ez((2.1-u)/.35),f=u>.6&&u<.95&&Math.sin(u*90)>-.4;c.visible=q>0;c.scale.setScalar(q||.001);c.position.set(Math.sin(t*3)*.04,a.c.top+.95,.05);c.rotation.y=Math.atan2(K.cam.position.x-x,K.cam.position.z-z)-a.ry;c.b.visible=f;
  if(u>.6&&!h.s){h.s=1;soot(a,1);snd('set',a);K.pop('ĐÙNG!',x,g+a.c.top+.5,z,1.25);burst(x,g+1.3,z,G_.bolt,['#ffe34d','#fff'],16);sm(12,['#6a6460','#8c8681']);if(own)K.shake(.34)}
  if(u>.6&&u<1.4){G.position.x=Math.sin(t*75)*.045;P.aL.rotation.set(0,0,1.2+Math.sin(t*60)*.2);P.aR.rotation.set(0,0,-1.2-Math.sin(t*60)*.2)}else G.position.x=0;if(h.s&&u<3.8){a.choa=.3;h.w+=dt;if(h.w>.09){h.w=0;puff(G_.smoke,'#7d7772',x+rnd(-.18,.18),g+a.c.top-.15,z+rnd(-.18,.18),rnd(-.1,.1),.9,rnd(-.1,.1),1,rnd(.2,.34),-.2)}}if(u>4&&h.s<2){h.s=2;soot(a,0);sm(14)}}
 else if(h.k===3){if(!a.oB){a.oB=bookMk();S.add(a.oB)}const b=a.oB,T0=.5,T1=1.55,sq=u<T0?1:u<T0+.05?1-.84*(u-T0)/.05:u<T1?.16:1+.34*Math.exp(-5*(u-T1))*Math.sin(19*(u-T1))-.84*Math.exp(-22*(u-T1)),w=1/Math.sqrt(Math.max(.25,sq)),top=a.c.top*sq;r.scale.set(w,sq,w);b.visible=u<2.2;const fy=u<T0?4.2*(1-(u/T0)**2):u<T1?0:(u-T1)*4.6-(u-T1)**2*3;b.position.set(x+(u>T1?(u-T1)*1.3:0),g+(u<T1?top:a.c.top*.16)+.25+fy,z);b.rotation.set(u>T1?(u-T1)*3:0,Math.atan2(K.cam.position.x-x,K.cam.position.z-z)*.6,u>T1?-(u-T1)*4:.05);b.scale.setScalar(u<.12?ez(u/.12)||.001:u>1.95?ez((2.2-u)/.25)||.001:1);
  if(u>=T0&&!h.s){h.s=1;snd('sach',a);K.pop('RẦM!',x,g+1.5,z,1.3);sm(24);if(own)K.shake(.4)}if(u>=T1&&h.s<2){h.s=2;snd('xoay',a)}if(u>T1)a.choa=.3}
 else if(h.k===4){if(!a.oG||a.oG.parent!==r){a.oG=henMk();r.add(a.oG)}const c=a.oG;if(!h.s&&u>.3){h.s=1;snd('phup',a);K.pop('PHỤP!',x,g+1.7,z,1.1);sm(24);h.w=now()+.5}G.rotation.y+=u<.3?u*30:0;G.visible=!h.s;if(P.mount&&h.s)P.mount.visible=false;c.visible=!!h.s;if(h.s){const q=ez((u-.3)/.25),k=a.walk,s=t*(k>.1?17:4);c.scale.setScalar((q<1?q*1.15:1)||.001);c.position.y=a.y+Math.abs(Math.sin(s))*.05*(k+.25);c.rotation.x=Math.sin(s)*.05;c.w.forEach((w,i)=>{w.rotation.z=(i?-1:1)*(.15+(k>.1||a.y>.02?Math.abs(Math.sin(t*20))*.9:Math.max(0,Math.sin(t*2.3))*.2))});c.l.forEach((l,i)=>{l.rotation.x=(i?-1:1)*Math.sin(t*17)*.8*k});if(now()>h.w){h.w=now()+rnd(1.7,2.8);snd('ga',a);puff(G_.feather,'#ffffff',x,g+.8,z,rnd(-.6,.6),1.2,rnd(-.6,.6),1.4,.28,1.2)}}}
 else{const N=2.35,F1=2.85,q=ez(u/1.5);if(u<N){r.scale.set(1+.62*q,1+.2*q,1+.62*q);G.position.y+=1.2*ez((u-.35)/1.7)+Math.sin(t*5)*.05*q;G.rotation.z+=Math.sin(t*3.2)*.16*q;P.aL.rotation.set(0,0,1.5+Math.sin(t*14)*.2);P.aR.rotation.set(0,0,-1.5-Math.sin(t*14)*.2);P.lL.rotation.z=.35*q;P.lR.rotation.z=-.35*q;if(P.mount)P.mount.visible=u<.3}
  else{if(!h.s){h.s=1;snd('no',a);K.pop('BÙM!',x,g+2.4,z,1.35);burst(x,g+2.2,z,G_.conf,['#ff5a4a','#ffd23a','#4fb4ee','#7ddc6b','#ff8fb8'],34);if(own)K.shake(.28)}P.lL.rotation.z=P.mount?.75:0;P.lR.rotation.z=P.mount?-.75:0;const k=clamp((u-N)/(F1-N),0,1);if(k<1){r.scale.set(.82,1.14,.82);G.position.y+=1.45*(1-k*k);G.rotation.y+=k*TAU*2;P.aL.rotation.set(-2.7,0,.3);P.aR.rotation.set(-2.7,0,-.3)}else{if(h.s<2){h.s=2;sm(18);snd('bep',a)}const v=u-F1,y=1+.3*Math.exp(-5*v)*Math.sin(19*v)-.5*Math.exp(-14*v),w=1/Math.sqrt(y);r.scale.set(w,y,w);if(v<1.4)a.choa=.3}}}}

/* ---- dội nước cứu bạn: bớt 5 giây mỗi xô ---- */
const PL=[];function pour(b){let g=PL.find(g=>!g.on);if(!g){g={o:pailMk()};S.add(g.o);PL.push(g)}g.on=1;g.t=0;g.b=b;g.w=0;g.o.visible=true}
function pourRun(dt){for(const g of PL){if(!g.on)continue;g.t+=dt;const b=g.b;if(g.t>1.05||!b.c||K.gone(b)){g.on=0;g.o.visible=false;continue}const p=K.head(b),k=ez(g.t/.16)*ez((1.05-g.t)/.14),q=ez((g.t-.22)/.24);g.o.position.set(p.x+.32,p.y+1.15,p.z);g.o.rotation.set(0,0,q*2.05);g.o.scale.setScalar(k*1.15||.001);
  if(g.t>.34&&g.t<.86){g.w+=dt;while(g.w>.012){g.w-=.012;puff(Math.random()<.75?G_.drop:0,['#8fdcff','#4fb8f5','#d8f4ff'][Math.random()*3|0],p.x+.1+rnd(-.08,.08),p.y+1.02,p.z+rnd(-.1,.1),rnd(-.9,-.1),rnd(-2.6,-1.4),rnd(-.35,.35),rnd(.5,.8),rnd(.14,.26),6)}}
  if(g.t>.52&&!g.s1){g.s1=1;snd('nuoc',b);K.pop('ÀO!',p.x,p.y+.7,p.z,1);burst(p.x,p.y+.15,p.z,G_.drop,['#8fdcff','#d8f4ff','#4fb8f5'],26);b.dau=.5}if(g.t<.1)g.s1=0}}
function help(p){const m=me(),t=now();if(t<pourT)return;pourT=t+2.2;m.act='wave';m.actT=.9;m.ry=Math.atan2(p.x-m.x,p.z-m.z);pour(p);K.emit('xo',p.peer)}
/* tin từ máy khác. to là true khi tin nhắm vào mình */
function hear(a,e,to){if(e.k==='sk'||e.k==='sr'){safe(()=>skHear(a,e,to));return true}
 if(e.k==='hon'){const t=to?me():K.peers.get(e.to);if(t&&!K.gone(a)&&!K.gone(t))honPlay(a,num(e.c,0,5)|0,t);return true}
 if(e.k==='do'){if(to)back(a);return true}
 if(e.k==='xo'){const b=to?me():K.peers.get(e.to);if(b&&b.ko&&!K.gone(a)){pour(b);if(to&&my){const id=my;setTimeout(()=>{if(my!==id)return;my.d-=HELP;if(now()-my.t0>=my.d-.2)wake(a.name);else{me().ko.d=my.d;K.push(1);K.say(me(),'More water, please!',1)}},560)}}return true}
 if(e.k==='ke'){if(!K.gone(a)&&a.ko){K.say(a,'Help me, please!',1);if(!me().ko&&K.doing()==='')K.note(K.ten2(a.name)+' đang bất tỉnh. Lại gần rồi bấm Dội nước để cứu bạn.')}return true}return false}
function sync(a,b){const k=Array.isArray(b)?b[0]|0:0,n=k?b[1]|0:0;if(k===1){const d=num(b[2],1,30,10);if(a.koX===n){}else if(!a.ko||a.ko.n!==n)fall(a,n,d);else a.ko.d=d}else{a.koX=0;if(a.ko)rise(a)}a.mu=k===2?1:0;if(k===3&&!a.sh)a.shT=now();a.sh=k===3?1:0}
const st=()=>my?{b:[1,my.n,Math.max(1,Math.round(my.d))]}:me().sh?{b:[3,nn,0]}:me().mu?{b:[2,nn,0]}:null;
const left=a=>a.ko?Math.max(0,Math.ceil(a.ko.d-(now()-a.ko.t0))):0,lab=a=>'đang bất tỉnh · '+left(a)+' giây';

/* ---- dáng người, chạy sau khi tư thế thường đã xong ---- */
const LIE=-PI/2+.24,F=.62;
function pose(a,dt,t){const G=a.c.bodyG,P=a.c.P,n=now();pips(a,t);
 if(a.ko){const k=a.ko,u=n-k.t0;if(u>k.d+5&&a!==me()){a.koX=k.n;rise(a);return}
  let th,y,z;if(u<F){const q=u/F;th=(LIE-TAU)*q;y=5.6*q*(1-q)+(.8-.8*Math.cos(th))*(1-q)+.25*q;z=-.8*Math.sin(th)}else{const v=u-F;th=LIE+.12*Math.exp(-7*v)*Math.sin(16*v);y=.25+.2*Math.exp(-6*v)*Math.abs(Math.sin(10*v))+Math.sin(t*2.6)*.012;z=.78}
  G.rotation.x=th;G.rotation.y=0;G.rotation.z=u<F?0:.05;G.position.y=y;G.position.z=z;if(P.mount)P.mount.visible=u<.05;
  const w=u<F?1:Math.exp(-2.2*(u-F));P.lL.rotation.x=-.2-w*.9*Math.abs(Math.sin(t*17));P.lR.rotation.x=.12-w*.9*Math.abs(Math.cos(t*17));P.lL.rotation.z=.2;P.lR.rotation.z=-.2;P.aL.rotation.set(-.15,0,1.35);P.aR.rotation.set(-.15,0,-1.35);
  a.choa=.4;if(a.mz&&a.mz.st)a.mz.st.visible=false;
  if(u>=F&&k.s<1){k.s=1;const x=a.x,g=a.g||0;K.pop('K.O.!',x,g+(a===me()?1.05:1.7),a.z,a===me()?1.05:1.7);snd('ko',a);burst(x,g+.2,a.z,G_.smoke,['#ffffff','#f1e6d4','#dfe9f2'],22);burst(x,g+.5,a.z,G_.star,['#ffd23a','#fff','#ff6a55'],18);if(a===me()||Math.hypot(me().x-x,me().z-a.z)<5)K.shake(a===me()?.4:.18)}
  /* trọng tài đếm */const c=u-1.35;if(c>0&&c<3&&k.s<2+(c|0)){k.s=2+(c|0);K.pop(String((c|0)+1),a.x,(a.g||0)+1.55,a.z,1,1)}
  if(u>5&&n>(k.z||0)){k.z=n+1.5;const p=K.head(a);K.pop('z',p.x+.25,p.y+.5,p.z,.55,1)}
  a.c.root.updateMatrixWorld(true);birds(a,t,u);return}
 if(a.kc&&a.kc.visible){a.kc.visible=false}
 if(a.hn)honPose(a,dt,t);if(a.ck)safe(()=>skPose(a,dt,t));
 if(a.up){const q=(n-a.up)/.6;if(q>=1){a.up=0;G.rotation.x=0;P.lL.rotation.z=P.mount?.75:0;P.lR.rotation.z=P.mount?-.75:0}else{const k=ez(q);G.rotation.x=LIE*(1-k);G.position.y+=.25*(1-k)+Math.sin(q*PI)*.28;G.position.z=.78*(1-k)}}
 else if(a.tr&&!a.hn){const u=n-a.tr.t0,k=a.tr.k,r=a.c.root;if(k==='xoay'){const q=u/1.0;if(q>=1)a.tr=null;else{r.rotation.y=a.ry+(1-(1-q)**2.4)*TAU*3;G.rotation.z+=Math.sin(q*PI)*.16;P.aL.rotation.z=1.3*(1-q)+.1;P.aR.rotation.z=-1.3*(1-q)-.1}}
  else if(k==='vang'){const q=u/.7;if(q>=1){a.tr=null;G.rotation.x=0}else{G.rotation.x=-.75*Math.sin(q*PI);P.aL.rotation.x=P.aR.rotation.x=-1.9*Math.sin(q*PI);P.lL.rotation.x=P.lR.rotation.x=-.8*Math.sin(q*PI)}}
  else{if(u>1.3||a.shine>0){a.tr=null;if(!(a.shine>0))r.scale.set(1,1,1)}else{const y=u<.07?1-.72*u/.07:u<.34?.28:1+.34*Math.exp(-5*(u-.34))*Math.sin(19*(u-.34))-.72*Math.exp(-22*(u-.34)),w=1/Math.sqrt(Math.max(.25,y));r.scale.set(w,y,w)}}}
 /* nồi trên đầu, nắp vung trước ngực */
 if(a.mu){if(!a.po||a.po.parent!==a.c.av.face){a.po=potMk();a.c.av.face.add(a.po);a.poT=n}a.po.visible=true;const q=n-(a.poT||0),g=n-(a.kgT||-9);a.po.position.set(0,.06+(q<.3?(1-ez(q/.3))*.9:0),0);const s=g<.6?Math.exp(-7*g)*Math.sin(40*g):0;a.po.rotation.set(-.1+s*.25,.35,.13+s*.3)}else if(a.po){if(a.po.visible){a.po.visible=false}a.poT=n}
 if(a.sh&&!a.sit){if(!a.li||a.li.parent!==a.c.root){a.li=lidMk();a.c.root.add(a.li)}const q=n-(a.shT||0),g=n-(a.kgT||-9);a.li.visible=q<2.4;a.li.position.set(0,.98+(a.y||0),.6-(g<.4?.16*Math.exp(-9*g):0));a.li.rotation.z=t*1.2;a.li.scale.setScalar(1.12*(q<.14?ez(q/.14)*1.15:1));P.aL.rotation.set(-1.45,0,-.25);P.aR.rotation.set(-1.45,0,.25)}else if(a.li)a.li.visible=false}
function birds(a,t,u){if(!a.kc||a.kc.parent!==a.c.root){a.kc=birdMk();a.c.root.add(a.kc)}a.kc.visible=u>F+.15;if(!a.kc.visible)return;const h=a.c.root.worldToLocal(K.head(a));a.kc.position.set(h.x,h.y+.62,h.z);const s=ez((u-F-.15)/.35);a.kc.scale.setScalar(s||.001);a.kc.b.forEach((o,i)=>{const q=t*2.7+i/3*TAU;o.position.set(Math.sin(q)*.56,Math.sin(q*2+i)*.06,Math.cos(q)*.56);o.rotation.set(0,q+PI/2,-.18);const f=Math.sin(t*26+i*2)*.75;o.w[0].rotation.z=f;o.w[1].rotation.z=-f});if(u>1&&t>(a.kcT||0)){a.kcT=t+rnd(1.8,3.2);snd('chim',a)}}

/* ---- màn hình của chính mình ---- */
const SKC=`#aK{background:#7a3fd0;color:#fff;font-weight:800;box-shadow:0 4px 0 #4d2390;min-height:48px;padding:6px 17px;justify-self:end}#aK[hidden]{display:none}#aK:active{transform:translateY(3px)}#aK kbd{background:#431c80;color:#fff}
#koK{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:5;background:var(--paper);color:var(--ink);border-radius:24px;padding:10px 12px 12px;box-shadow:0 6px 0 #2b244040;width:min(600px,calc(100vw - 16px));box-sizing:border-box}#koK[hidden]{display:none}
#koK .h{display:flex;align-items:center;gap:12px;margin-bottom:8px}#koK .h b{font-size:17px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:46%}#koK .e{flex:1;height:14px;border-radius:9px;background:#2b244022;overflow:hidden}#koK .e i{display:block;height:100%;border-radius:9px;background:#7a3fd0;transition:width .2s}#koK .x{min-height:44px;padding:4px 14px;font-weight:800;background:#2b244014;color:var(--ink);box-shadow:none}
#koK .l{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:7px}#koK .l button{position:relative;overflow:hidden;display:grid;justify-items:center;align-content:center;gap:1px;min-height:62px;padding:5px 2px;border-radius:16px;background:#fff;color:var(--ink);box-shadow:0 3px 0 #2b244026}#koK .l span{font-size:25px;line-height:1.1}#koK .l small{letter-spacing:-.02em;font-size:12.5px;line-height:1.15;font-weight:700;white-space:nowrap}
#koK .l button::before{content:"";position:absolute;inset:auto 0 0;height:var(--c,0%);background:#2b2440b0}#koK .l u{position:absolute;inset:0;display:grid;place-items:center;text-decoration:none;font:800 24px/1 "Baloo 2",sans-serif;color:#fff}#koK .l u:empty{display:none}#koK .l .lo{opacity:.42}#koK .l em{position:absolute;right:3px;top:3px;font:800 10.5px/1 "Baloo 2",sans-serif;padding:4px 5px 2px;border-radius:8px;background:#ffc53d;color:#2b2440}#koK .l em:empty{display:none}#koK .l .kh span,#koK .l .kh small{opacity:.45}#koK .l button:active{transform:translateY(2px)}
#wrap.skO #dock,#wrap.skO #acts,#wrap.knd #koK,#wrap.hnd #koK{visibility:hidden}@media(max-width:700px){#koK{bottom:8px;padding:8px}#koK .l{gap:5px}#koK .l small{font-size:11px}#koK .l button{min-height:58px;border-radius:13px}#wrap.skO #stick{bottom:204px}}@media(max-height:480px){#koK{left:auto;right:8px;transform:none;width:min(430px,60vw)}#koK .l button{min-height:46px}#koK .l span{font-size:19px}#koK .l small{font-size:11px}#koK .h{margin-bottom:4px}#wrap.skO #stick{bottom:16px}}`;
const css=el('style');css.textContent=`#koX{position:fixed;left:50%;bottom:26px;transform:translateX(-50%);display:flex;align-items:center;gap:16px;background:var(--paper);color:var(--ink);border-radius:24px;padding:12px 18px 12px 12px;box-shadow:0 6px 0 #2b244040;width:max-content;max-width:calc(100vw - 24px);z-index:4}
#koX[hidden]{display:none}#koX .n{position:relative;flex:none;width:78px;height:78px;display:grid;place-items:center;font:800 34px/1 "Baloo 2",sans-serif;font-variant-numeric:tabular-nums}#koX .n svg{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg)}#koX .n span{position:relative;top:2px}
#koX b{display:block;font-size:20px;line-height:1.2;font-weight:800}#koX p{margin:2px 0 8px;font-size:15px;line-height:1.35}#koX button{background:#2f8fd8;color:#fff;font-weight:800;min-height:44px;padding:4px 18px;box-shadow:0 3px 0 #1b5f94}#koX button:disabled{opacity:.55}#koX .r{display:flex;gap:8px}#koX .hoc{background:var(--sun);color:var(--ink);box-shadow:0 3px 0 #c58f16}
#wrap.knd #stick,#wrap.knd #acts,#wrap.knd #dock,#wrap.hnd #stick,#wrap.hnd #acts,#wrap.hnd #dock,#wrap.hnd #note{visibility:hidden}#wrap.knd::after{content:"";position:fixed;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 46%,#0000 46%,#1b1336a8 100%)}
#koS{position:fixed;left:50%;top:17%;transform:translateX(-50%) rotate(-2deg);background:var(--paper);color:#c8261d;border:4px solid var(--ink);border-radius:26px;padding:10px 26px 14px;font-size:32px;line-height:1.2;font-weight:800;text-align:center;box-shadow:0 7px 0 #2b244055;width:max-content;max-width:calc(100vw - 32px);pointer-events:none;z-index:5;animation:koS .38s cubic-bezier(.3,1.7,.5,1)}#koS[hidden]{display:none}#koS span{display:block;color:var(--ink);font-size:16px}#koS::after{content:"";position:absolute;left:50%;bottom:-17px;width:24px;height:24px;margin-left:-12px;background:var(--paper);border:solid var(--ink);border-width:0 4px 4px 0;transform:rotate(45deg)}#wrap.knd #koS{top:12%}@keyframes koS{from{transform:translateX(-50%) rotate(-9deg) scale(.3)}}
#aG{background:#2f6fd8;color:#fff;font-weight:800;box-shadow:0 4px 0 #1c4690;min-height:48px;padding:6px 17px;justify-self:end}#aG[hidden]{display:none}#aG:disabled{opacity:.5}#aG:active{transform:translateY(3px)}#aG kbd{background:#163a78;color:#fff}
#aP .xo{display:none}#aP.cu{background:#2f8fd8;box-shadow:0 4px 0 #1b5f94}#aP.cu kbd{background:#143f63}#aP.cu svg{display:none}#aP.cu svg.xo{display:block;fill:#d6f0ff}
@media(max-width:700px){#koS{font-size:22px;padding:8px 14px 12px;top:16%;max-width:calc(100vw - 16px)}#koX{gap:12px;padding:10px 14px 10px 10px}#koX .n{width:66px;height:66px;font-size:29px}#koX b{font-size:18px}#koX p{font-size:14px}}@media(max-height:480px){#koS{top:76px;font-size:24px}#koX{bottom:12px}#koX p{margin:0 0 5px}}`;
css.textContent+=SKC;wrap.append(css);
const box=el('div');box.id='koX';box.hidden=true;box.setAttribute('role','group');box.setAttribute('aria-label','Em đang bất tỉnh');box.innerHTML='<div class="n"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="none" stroke="#2b244018" stroke-width="5"/><circle cx="20" cy="20" r="17" fill="none" stroke="#ff6a4d" stroke-width="5" stroke-linecap="round" pathLength="100" stroke-dasharray="100"/></svg><span></span></div>';
const num1=box.querySelector('span'),arc=box.querySelectorAll('circle')[1],tx=el('div'),who=el('b'),sos=el('button','','Kêu cứu'),hoc=el('button','hoc','Vào học'),row=el('div','r');sos.type=hoc.type='button';row.append(sos,hoc);hoc.onclick=()=>K.learn();const MSG='Bạn dội nước thì tỉnh sớm 5 giây. Vào học thì tỉnh ngay.',msg=el('p','',MSG);tx.append(who,msg,row);box.append(tx);wrap.append(box);
/* câu Thầy la, hiện to trên màn hình của người vừa đấm Thầy */
const bn=el('div');bn.id='koS';bn.hidden=true;bn.setAttribute('role','status');wrap.append(bn);let bnT=0;
function scold(t){bn.replaceChildren(el('span','',K.ten2(t.name)),document.createTextNode(LINE));bn.hidden=false;bn.style.animation='none';void bn.offsetWidth;bn.style.animation='';clearTimeout(bnT);bnT=setTimeout(()=>{bn.hidden=true},3600)}
sos.onclick=()=>{if(!my||now()<sosT)return;sosT=now()+6;sos.disabled=true;setTimeout(()=>{sos.disabled=false},6000);K.say(me(),'Help me, please!',1);K.emit('ke','')};
const gB=el('button');gB.id='aG';gB.type='button';gB.hidden=true;gB.append(el('kbd','','G'),document.createTextNode('Đỡ'));gB.onclick=guardUp;$('aP').before(gB);
{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('class','xo');s.setAttribute('aria-hidden','true');s.innerHTML='<path d="M4 9h16l-2 12H6zM4 9a8 6 0 0 1 16 0"/>';$('aP').insertBefore(s,$('aP').lastChild)}
addEventListener('keydown',e=>{if(e.code!=='KeyG'||e.repeat||e.ctrlKey||e.metaKey||e.altKey||!K.shown()||/INPUT|TEXTAREA|SELECT/.test((e.target&&e.target.tagName)||'')||K.typing())return;if(!gB.hidden&&!gB.disabled)guardUp()});

/* nút Đấm đổi thành Dội nước khi bạn gần nhất đang nằm */
const dist=p=>Math.hypot(p.x-me().x,p.z-me().z);
function btn(p){rt=null;const b=$('aP');if(me().hn){b.hidden=true;if(mode){mode=0;b.classList.remove('cu');b.dataset.k=''}return true}if(!me().ko&&zone()&&K.ok()){let d=2.9;for(const q of K.peers.values())if(q.ko&&!K.gone(q)&&dist(q)<d){d=dist(q);rt=q}if(rt&&p&&dist(p)<d-.2)rt=null}
 if(!rt){if(mode){mode=0;b.classList.remove('cu');b.dataset.k=''}return false}
 const n='Dội nước '+K.ten2(rt.name);if(!mode||b.dataset.k!==n){mode=1;b.dataset.k=n;b.classList.add('cu');b.hidden=false;b.lastChild.textContent=n}b.disabled=now()<pourT;return true}
function go(p){if(me().ko||me().hn)return true;const q=p&&p.ko?p:rt;$('aP').disabled=false;if(!q)return false;help(q);return true}
/* bấm thẳng vào bạn đang nằm cũng cứu được */
function tap(ray){if(me().ko)return true;if(!zone()||!K.ok())return false;const s=new T.Sphere(V(0,0,0),.75),o=V(0,0,0);for(const p of K.peers.values()){if(!p.ko||K.gone(p)||dist(p)>3.4)continue;s.center.set(p.x,(p.g||0)+.5,p.z);if(ray.ray.intersectSphere(s,o)){help(p);return true}}return false}

/* ================= Chiêu: chọc nhau cho vui (25/12/2026) =================
   Mười hai chiêu, ai cũng dùng được. Chống spam bằng bốn lớp:
     1. thanh sức 100, hồi 2,5 mỗi giây; chiêu mạnh tốn nhiều. Làm xong một bài học thì đầy lại ngay
     2. mỗi chiêu có thời gian chờ riêng, hai chiêu bất kỳ cách nhau ít nhất 1,5 giây
     3. người vừa trúng chiêu được miễn 5 giây; vừa tỉnh dậy đội nồi thì miễn 60 giây như cũ
     4. chọc một bạn quá bốn lần trong một phút thì phải tha bạn đó 30 giây
   Tin gửi đi: {k:'sk',to,c:số chiêu}; bạn đỡ được thì máy bạn báo lại {k:'sr',to,c} và chiêu dội về người ra chiêu.
   Cả phần này nằm trong hàm safe: hỏng chỗ nào thì chỉ tắt phần Chiêu, Đấm và phần còn lại của web chạy y như cũ. */
const SK=[
 {n:'Cục tuyết',e:'❄️',c:12,cd:3,h:1,w:1},{n:'Bánh kem',e:'🍰',c:20,cd:10,h:1,w:1},{n:'Vỏ chuối',e:'🍌',c:25,cd:12,h:1,w:1},{n:'Bắt nhảy',e:'💃',c:30,cd:20,h:0},
 {n:'Đầu to',e:'🎈',c:30,cd:25,h:0},{n:'Tí hon',e:'🐜',c:30,cd:25,h:0},{n:'Đông đá',e:'🧊',c:40,cd:25,h:2,w:1},{n:'Lốc xoáy',e:'🌪️',c:45,cd:30,h:2},
 {n:'Bóng bay',e:'🫧',c:45,cd:30,h:2,o:5},{n:'Sét đánh',e:'⚡',c:50,cd:35,h:3,o:2},{n:'Sách rơi',e:'📕',c:50,cd:35,h:3,o:3},{n:'Hoá gà',e:'🐔',c:55,cd:40,h:1,o:4}],
 SKD=[.1,5,1.35,4.2,8,8,3,2.5],SKL=[0,0,1.3,3.6,0,0,2.7,2.3],SKW=['BỤP!','BẸP!','TRƯỢT!','NHẢY ĐI!','PHÌNH!','XÌU!','ĐÔNG ĐÁ!','VÙ VÙ!','','','',''],SKY=['Brr! So cold!','Yummy!','Oops!',"I can't stop dancing!",'My head is so big!','I am so small!','I am frozen!','Help! I am flying!','I am a balloon!','My poor hair!','Too many books!',''],REACH=7,EMAX=100,REG=2.5,GAP=1.5,MIEN=5;
let SKon=true,en=EMAX,enT=now(),gapT=0,cdT=SK.map(()=>0),open1=false,tgt=null,mien=0,chT=[],uiT=0,koL=[];
try{const q=JSON.parse(sessionStorage.getItem('i8-chieu')||'null');if(q){en=clamp(q.e+(Date.now()-q.t)/1000*REG,0,EMAX);cdT=SK.map((_,i)=>now()+Math.max(0,(+q.c[i]||0)-(Date.now()-q.t)/1000))}}catch(e){}
/* mỗi chiêu mua ở Cửa hàng, 500 XP một lần (I8_CHIEU trong js/daily-tasks.js); bản xem thử không có cửa hàng thì mở hết */const has=i=>!window.I8_CHIEU||!!I8_CHIEU.own(i),toShop=i=>{const g=SK[i],p=window.I8_CHIEU?I8_CHIEU.price:500;K.note('Chiêu '+g.n+' giá '+p+' XP, mua một lần dùng mãi.','Mở Cửa hàng',()=>{if(window.I8_CHIEU)I8_CHIEU.open(i)})};
const own=()=>!!K.A.me.owner,power=()=>{const n=now();en=Math.min(EMAX,en+(n-enT)*REG);enT=n;return en},saveE=()=>{try{sessionStorage.setItem('i8-chieu',JSON.stringify({e:Math.round(power()),t:Date.now(),c:cdT.map(x=>Math.max(0,Math.round(x-now())))}))}catch(e){}};
addEventListener('i8:sysact',()=>{const f=power()<EMAX;en=EMAX;if(f&&zone())K.note('Em vừa làm bài xong nên thanh sức đầy lại rồi!')});
const NOS=new Set(['web','game','st','wk','rd','ls','wr','sp','voc','word','doc','kho','mine','film','shower','cook','pk']),canHit=p=>p&&p.c&&!K.gone(p)&&!p.ko&&!p.bg&&!p.sit&&!NOS.has(p.do)&&!(p.fend>Date.now()/1000)&&!(p.fh>1.4);
function skTarget(){const m=me();if(!zone()||!K.ok()||m.ko||m.hn||m.lk||m.sit||m.fh>1.4)return null;let b=null,bd=99;for(const p of K.peers.values()){if(!canHit(p))continue;const dx=p.x-m.x,dz=p.z-m.z,d=Math.hypot(dx,dz);if(d>REACH)continue;let w=Math.atan2(dx,dz)-m.ry;w=Math.abs(Math.atan2(Math.sin(w),Math.cos(w)));const s=d+w*.8-(p===tgt?.8:0);if(s<bd){bd=s;b=p}}return b}
/* ra chiêu */
function cast(i){const m=me(),p=skTarget(),n=now(),s=SK[i];if(!p||!s)return false;if(!own()&&!has(i)){toShop(i);return false}if(!own()){if(n<gapT||n<cdT[i])return false;if(power()<s.c){K.note('Chưa đủ sức. Đợi một chút, hoặc làm một bài học là đầy lại ngay.');return false}
  chT=chT.filter(x=>n-x.t<90);const L=chT.filter(x=>x.p===p.peer&&n-x.t<60);if(L.length>=4&&n-L[L.length-1].t<30){K.note('Em chọc '+K.ten2(p.name)+' nhiều quá rồi. Tha cho bạn một chút nhé!');return false}
  if(p.owner){en-=s.c;cdT[i]=n+s.cd;gapT=n+GAP;saveE();m.act='hand';m.actT=.8;m.ry=Math.atan2(p.x-m.x,p.z-m.z);hon(p);return true}
  if(p.mu||n<(p.mi||0)){K.note(K.ten2(p.name)+(p.mu?' đang đội nồi, chiêu nào cũng dội ra.':' vừa trúng chiêu, đợi bạn tỉnh táo lại đã.'));return false}
  en-=s.c;cdT[i]=n+s.cd;chT.push({p:p.peer,t:n});/* đang đội nồi mà đi chọc bạn thì mất nồi */if(m.mu){m.mu=0;guard=0;nn++}}
 else cdT[i]=n+2;
 gapT=n+(own()?.4:GAP);saveE();m.walk=1;/* nhả cảnh nhìn cố định của đảo để thấy rõ hai người */K.emit('sk',p.peer,{c:i});throwIt(m,p,i);return true}
/* vật bay tới rồi mới dính; chiêu trên trời rơi xuống thì chỉ giơ tay */
const FLY=[];
function ballMk(i){const g=new T.Group();g.add(new T.Mesh(geo('ch'+i,B=>i===0?B.as('cloth',sph(.17,16,12),'#ffffff'):i===1?B.as('leather',cyl(.2,.15,.06,24),'#e0a868',0,-.04,0).as('cloth',sph(.17,16,10),'#fff8f0',0,.02,0,0,0,0,1,.6,1).as('leather',sph(.045,10,8),'#e8322b',0,.13,0):i===2?peel(B):B.as('leather',new T.OctahedronGeometry(.17),'#9fe4ff')),K.matP));return g}
function peel(B){for(let j=0;j<4;j++){const a=j*PI/2+.4;B.as('leather',sph(.13,14,8),'#ffd93a',Math.sin(a)*.13,.03,Math.cos(a)*.13,0,a,0,.42,.16,1.15)}return B.as('leather',cyl(.02,.035,.1,8),'#a8761e',0,.08,0,.2)}
function throwIt(a,b,i){const s=SK[i];a.act='hand';a.actT=.7;a.ry=Math.atan2(b.x-a.x,b.z-a.z);snd('nem',a);if(a===me()){const p=K.head(a);K.pop(s.n+'!',p.x,p.y+.7,p.z,.9,1)}
 if(!s.w){setTimeout(()=>safe(()=>land(a,b,i)),380);return}let f=FLY.find(q=>!q.on&&q.i===i);if(!f){f={o:ballMk(i),i};S.add(f.o);FLY.push(f)}f.on=1;f.t=0;f.a=a;f.b=b;const h=K.head(a);f.x=h.x;f.y=h.y;f.z=h.z;f.d=clamp(Math.hypot(b.x-a.x,b.z-a.z)*.09,.32,.7);f.o.visible=true;f.o.scale.setScalar(1.3)}
function flyRun(dt){for(const f of FLY){if(!f.on)continue;f.t+=dt;const u=f.t/f.d;if(u>=1||!f.b.c||K.gone(f.b)){f.on=0;f.o.visible=false;if(f.b.c&&!K.gone(f.b))land(f.a,f.b,f.i);continue}const h=f.i===2?V(f.b.x,(f.b.g||0)+.08,f.b.z):K.head(f.b);f.o.position.set(f.x+(h.x-f.x)*u,f.y+(h.y-f.y)*u+Math.sin(u*PI)*.7,f.z+(h.z-f.z)*u);f.o.rotation.x+=dt*11;f.o.rotation.z+=dt*6;if(f.i===0||f.i===6)puff(G_.smoke,f.i?'#bfeaff':'#ffffff',f.o.position.x,f.o.position.y,f.o.position.z,0,.1,0,.35,.14,0)}}
/* chạm: đang đội nồi hay đang học thì không dính, đang đỡ thì dội về */
function land(a,b,i){if(!b.c||K.gone(b)||b.ko)return;const m=me(),p=K.head(b);/* đang mở bảng nào thì cũng không bị chọc */if(b===m&&(study()||!$('pan').hidden))return;
 if(b.mu||b.sh){K.pop('KENG!',p.x,p.y+.55,p.z,1);burst(p.x,p.y+.1,p.z,G_.star,['#fff','#ffe08a','#bfe4ff'],14);snd('keng',b);b.kgT=now();if(b===m&&b.sh&&a!==m){b.joyT=1.4;K.pop('DỘI LẠI!',p.x,p.y+1,p.z,1,1);K.emit('sr',a.peer,{c:i});dinh(m,a,i)}return}
 if(b===m&&now()<mien&&!a.owner)return;dinh(a,b,i)}
function dinh(a,b,i){const m=me(),s=SK[i],p=K.head(b),n=now();if(b.ko||b.owner||b===m&&own())return;b.mi=n+MIEN;if(b===m){mien=n+MIEN;lastHit=n;m.walk=1;if(b.sit)return}if(b.hn)honEnd(b);skEnd(b);b.tr=null;
 if(SKY[i])setTimeout(()=>{if(b.c&&!b.ko&&!K.gone(b))K.say(b,SKY[i],1)},700);
 for(let j=0;j<s.h;j++)K.hit(b,[3,0,1,2][(i+j)%4],0);if(s.o){honPlay(b,s.o,a,1)}else{b.ck={k:i,t0:n,d:SKD[i],s:0};K.pop(SKW[i],p.x,p.y+.75,p.z,1.05);snd(['tuyet','kem','truot','nhac','phinh','xiu','bang','loc'][i],b);if(b===m&&SKL[i]){m.lk=1;kv=null;K.still();wrap.classList.add('hnd')}
  if(i===0){burst(p.x,p.y,p.z,G_.smoke,['#ffffff','#eaf6ff'],18);b.dau=.6}if(i===1)burst(p.x,p.y,p.z,G_.smoke,['#fff8f0','#ffe3ea'],14);if(i===6)burst(p.x,p.y-.2,p.z,G_.star,['#bfeaff','#ffffff','#8fdcff'],16);if(i===3){b.act='dance';b.actT=4.2}}
 if(a!==b)a.joyT=1.3;if(b===m){K.push(1);if(a===m)return;who1=a;/* đủ mười điểm thì gục, đợi chiêu diễn xong cho kịp thấy */if(m.mz&&m.mz.h.length>=MAX){const w=a;setTimeout(()=>safe(()=>{if(!my&&m.mz&&m.mz.h.length>=MAX&&!busy2()){if(m.hn)honEnd(m);skEnd(m);knock(w)}}),(s.o?2.2:Math.min(2.4,SKD[i]))*1000)}}}
let who1=null;const busy2=()=>!zone()||study();
function skEnd(a){const c=a.ck;if(!c)return;a.ck=null;const r=a.c.root,H=a.c.head;if(a===me()&&a.lk&&!a.hn){a.lk=0;wrap.classList.remove('hnd')}for(const k of['oK','oI','oL','oP'])if(a[k])a[k].visible=false;if(c.hs)H.scale.copy(c.hs);if(c.k===5&&!(a.shine>0))r.scale.set(1,1,1);if(c.k===2||c.k===7){a.c.bodyG.rotation.x=0;a.c.bodyG.position.x=0}if(c.k===3&&a.act==='dance'){a.act='';a.actT=0}}
const at1=(a,k,f,P)=>{if(!a[k]||a[k].parent!==P){a[k]=f();P.add(a[k])}a[k].visible=true;return a[k]};
const creamMk=()=>new T.Mesh(geo('kemm',B=>{for(let i=0;i<22;i++){const q=i*2.4,r=.33*Math.sqrt(i/22);B.as('cloth',sph(.085+.03*((i*7)%3)/2,12,9),i%5===4?'#ffd7e2':'#fffaf4',Math.sin(q)*r,Math.cos(q)*r*.85-.02,.46-r*r*.75)}return B.as('leather',sph(.05,12,9),'#e8322b',.06,.12,.58)}),K.matP),
 iceMk=()=>{const g=new T.Group(),m=new T.Mesh(M('kobg',()=>keep5(new T.BoxGeometry(1.15,1,1.05,1,1,1))),M('kobm',()=>new T.MeshStandardMaterial({color:'#a8e4ff',transparent:true,opacity:.5,roughness:.08,metalness:.1,envMap:K.matP.envMap,envMapIntensity:1.4,depthWrite:false})));m.renderOrder=6;g.add(m);g.m=m;return g},
 windMk=()=>{const g=new T.Group();for(let i=0;i<6;i++){const o=new T.Mesh(M('kolc'+i,()=>keep5(new T.TorusGeometry(.26+i*.13,.045+i*.008,8,30,5.1).rotateX(PI/2))),M('kolm'+i%2,()=>new T.MeshBasicMaterial({color:i%2?'#dfe9f2':'#b8c8d8',transparent:true,opacity:.72,depthWrite:false})));o.position.y=.08+i*.32;g.add(o)}return g},peelMk=()=>new T.Mesh(geo('vochuoi',B=>peel(B)),K.matP);
function skPose(a,dt,t){const c=a.ck;if(!c)return;const u=now()-c.t0,G=a.c.bodyG,P=a.c.P,r=a.c.root,H=a.c.head,m=a===me(),x=a.x,z=a.z,g=a.g||0,i=c.k;if(u>c.d||a.ko||a.sit&&i!==1){const k=i;skEnd(a);if(k===5||k===4){burst(x,g+1,z,G_.star,['#fff','#ffe08a'],12);snd('phup',a)}return}if(m&&SKL[i]&&a.lk&&u>SKL[i]){a.lk=0;wrap.classList.remove('hnd')}
 if(i===1){const o=at1(a,'oK',creamMk,a.c.av.face),q=ez(u/.12),k=clamp((c.d-u)/.8,0,1);o.scale.set(q*k||.001,q*k||.001,(q*k||.001)*(u<.2?.6:1));o.position.set(0,-.03-u*.022,.02)}
 else if(i===2){const o=at1(a,'oP',peelMk,r),q=u/.42;o.position.set(0,.03,q<1?.1+q*.9:1);o.rotation.y=u<.42?u*14:6;if(q<1){G.rotation.x=(LIE)*ez(q);G.position.y+=Math.sin(q*PI)*.75+.25*q;G.position.z=.78*q;P.lL.rotation.x=P.lR.rotation.x=-1.2*Math.sin(q*PI);P.aL.rotation.set(-.2,0,1.5);P.aR.rotation.set(-.2,0,-1.5)}else{if(!c.s){c.s=1;snd('bep',a);burst(x,g+.2,z,G_.smoke,['#fff','#f1e6d4'],16);if(m)K.shake(.2)}if(u<1.2){G.rotation.x=LIE;G.position.y=.25;G.position.z=.78;P.aL.rotation.set(-.15,0,1.35);P.aR.rotation.set(-.15,0,-1.35);a.choa=.3}else if(c.s<2){c.s=2;a.up=now();G.rotation.x=LIE}}}
 else if(i===3){if(a.act!=='dance'){a.act='dance';a.actT=c.d-u}c.w=(c.w||0)-dt;if(c.w<0){c.w=.42;const p=K.head(a);K.pop(['♪','♫'][Math.random()*2|0],p.x+rnd(-.5,.5),p.y+.4,p.z,.6,1)}}
 else if(i===4){if(!c.hs)c.hs=H.scale.clone();const q=ez(u/.35)*ez((c.d-u)/.3),f=1+.95*q+Math.sin(t*5)*.03*q;H.scale.copy(c.hs).multiplyScalar(f)}
 else if(i===5){if(!(a.shine>0)){const q=ez(u/.3)*ez((c.d-u)/.3);r.scale.setScalar(1-.56*q)}}
 else if(i===6){const o=at1(a,'oI',iceMk,r),h=a.c.top+.12,q=ez(u/.18),k=c.d-u;o.m.scale.set(q,h*q||.001,q);o.m.position.y=h*q/2;o.position.x=k<.7?Math.sin(t*60)*.03*(1-k/.7):0;P.lL.rotation.x=P.lR.rotation.x=0;P.aL.rotation.set(-.3,0,.9);P.aR.rotation.set(-.3,0,-.9);if(k<.08&&!c.s){c.s=1;burst(x,g+.9,z,G_.star,['#bfeaff','#fff','#8fdcff'],30);snd('vo',a);if(m)K.shake(.16)}}
 else if(i===7){const o=at1(a,'oL',windMk,r),q=ez(u/.5)*ez((c.d-u)/.35);o.scale.setScalar(q||.001);o.children.forEach((w,j)=>{w.rotation.y=-t*(13-j);w.position.x=Math.sin(t*5+j*.8)*.09;w.position.z=Math.cos(t*4+j)*.09});G.position.y+=1.05*q+Math.sin(t*9)*.06*q;G.rotation.y+=u*16*q;P.aL.rotation.set(-2.5,0,.5);P.aR.rotation.set(-2.5,0,-.5);if(c.d-u<.12&&!c.s){c.s=1;a.choa=2.2;snd('bep',a);burst(x,g+.2,z,G_.smoke,['#fff','#dfe9f2'],16)}if(Math.random()<dt*16)puff(G_.smoke,'#e6eef5',x+rnd(-.6,.6),g+rnd(.1,1.4),z+rnd(-.6,.6),rnd(-1,1),.8,rnd(-1,1),.6,.2,0)}}
Object.assign(SND,{nem(o,n){n(900,.6,.14,.25);o('triangle',320,900,.16,.08)},tuyet(o,n){n(2400,.6,.09,.5);n(700,.7,.14,.35)},kem(o,n){n(500,.6,.16,.5);o('sine',300,90,.2,.3)},truot(o){o('triangle',1400,260,.36,.12)},nhac(o){[523,659,784,659,1047,784].forEach((f,i)=>o('square',f,f,.1,.04,i*.13))},phinh(o){o('triangle',180,760,.4,.14)},xiu(o){o('triangle',900,170,.45,.13)},bang(o,n){o('sine',2600,1500,.3,.1);n(4200,2,.16,.25);o('sine',1900,2300,.2,.06,.1)},loc(o,n){n(500,.5,.38,.4);n(900,.5,.38,.35,.3);n(600,.5,.38,.35,.6);n(1000,.5,.38,.3,.9)},vo(o,n){n(3600,.9,.1,.5);n(5200,1.4,.2,.25,.05);o('triangle',2200,900,.12,.08)}});
/* tin chiêu từ máy khác */
/* đang mở thẻ khác thì chiêu diễn xong lúc không ai nhìn: giữ lại chiêu mới nhất, em quay lại (trong 5 phút) mới diễn */
let skQ=null;document.addEventListener('visibilitychange',()=>{const q=skQ;if(document.hidden||!q)return;skQ=null;if(Date.now()-q.t<3e5)setTimeout(()=>safe(()=>{const a=K.peers.get(q.p);if(a)skHear(a,q.e,q.to)}),700)});
function skHear(a,e,to){if(to&&e.k==='sk'&&document.hidden){skQ={p:a.peer,e,to,t:Date.now()};return}const i=num(e.c,0,SK.length-1)|0,b=to?me():K.peers.get(e.to);if(!b||b===a||!b.c||!a.c||K.gone(a)||K.gone(b)||!zone())return;if(e.k==='sk')throwIt(a,b,i);else dinh(a,b,i)}
/* gục liên tiếp thì mất XP: trong mười phút, lần thứ hai và thứ ba mất 1, từ lần thứ tư mất 2; mỗi ngày nhiều nhất 6. Thầy đánh gục thì không trừ */
function fine(a){try{const n=Date.now();koL=JSON.parse(localStorage.getItem('i8-guc')||'[]').filter(x=>n-x<6e5);koL.push(n);localStorage.setItem('i8-guc',JSON.stringify(koL.slice(-12)))}catch(e){koL.push(Date.now())}const L=koL.length;let x=0;if(L>1&&!own()&&!(a&&a.owner)&&window.I8_KOX)x=I8_KOX.lose(L>3?2:1);msg.textContent=(x?'Gục '+L+' lần liền nên mất '+x+' XP. ':L===1?'Gục thêm lần nữa là bắt đầu mất XP đó. ':'')+MSG;if(x){const p=K.head(me());K.pop('-'+x+' XP',p.x,p.y+1,p.z,1,1)}}
/* ---- nút Chiêu và hàng chiêu ---- */
const kB=el('button');kB.id='aK';kB.type='button';kB.hidden=true;kB.setAttribute('aria-expanded','false');kB.append(el('kbd','','X'),document.createTextNode('Chiêu'));
const kP=el('div');kP.id='koK';kP.hidden=true;kP.setAttribute('role','group');kP.setAttribute('aria-label','Chọn chiêu');const kH=el('div','h'),kN=el('b'),kE=el('i'),kX=el('button','x','Đóng'),kL=el('div','l');kX.type='button';{const b=el('span','e');b.append(kE);b.setAttribute('role','img');kH.append(kN,b,kX);kP.append(kH,kL)}
const kI=SK.map((s,i)=>{const b=el('button'),q=el('u');b.type='button';const g=el('em');b.append(el('span','',s.e),el('small','',s.n),q,g);b.q=q;b.g=g;b.onclick=()=>safe(()=>{if(!own()&&!has(i))toShop(i);else if(cast(i))skUi(1)});kL.append(b);return b});
const tog=v=>{open1=v;kB.setAttribute('aria-expanded',v);skUi(1)};kB.onclick=()=>safe(()=>tog(!open1));kX.onclick=()=>safe(()=>tog(false));
function skUi(f){const n=now();if(!f&&n<uiT)return;uiT=n+.12;const p=skTarget();tgt=p;const s=!!p||open1&&n<(kB.k||0);if(p)kB.k=n+2.5;if(kB.hidden===s)kB.hidden=!s;const o=open1&&s;if(kP.hidden===o){kP.hidden=!o;wrap.classList.toggle('skO',o)}if(!s&&open1){open1=false;kB.setAttribute('aria-expanded','false')}if(!o)return;const w=p?'Chọc '+K.ten2(p.name):'Lại gần bạn hơn';if(kN.textContent!==w)kN.textContent=w;const e=own()?EMAX:power();kE.style.width=Math.round(e)+'%';
 kI.forEach((b,i)=>{const s=SK[i],l=Math.max(cdT[i]-n,0),d=l>0||e<s.c||!p,g=l>0?Math.ceil(l)+'':'';if(b.q.textContent!==g)b.q.textContent=g;b.style.setProperty('--c',Math.round(l>0?clamp(l/(own()?2:s.cd),0,1)*100:0)+'%');const h=own()||has(i),k=h?'':'500 XP';if(b.g.textContent!==k){b.g.textContent=k;b.classList.toggle('kh',!h)}b.classList.toggle('lo',h&&l<=0&&e<s.c);if(b.getAttribute('aria-disabled')!==String(d))b.setAttribute('aria-disabled',d)})}
addEventListener('keydown',e=>{if(e.code!=='KeyX'||e.repeat||e.ctrlKey||e.metaKey||e.altKey||!K.shown()||/INPUT|TEXTAREA|SELECT/.test((e.target&&e.target.tagName)||'')||K.typing())return;if(!kB.hidden)safe(()=>tog(!open1))});
$('aP').before(kB);wrap.append(kP);
function skStep(dt){flyRun(dt);skUi()}
function skOff(){try{SKon=false;kB.remove();kP.remove();wrap.classList.remove('skO');for(const f of FLY)f.o.visible=false;const m=me();if(m){m.ck=null;if(!m.hn){m.lk=0;wrap.classList.remove('hnd')}}for(const p of K.peers.values())p.ck=null}catch(e){}}
function safe(f){if(!SKon)return;try{return f()}catch(e){console.error('chiêu',e);skOff()}}

function step(dt){safe(()=>skStep(dt));const m=me(),n=now();pourRun(dt);tapeRun(dt);if(m.hn&&m.hn.k===0&&n-m.hn.t0<BAY){m.x+=m.hn.dx*FAR/BAY*dt;m.z+=m.hn.dz*FAR/BAY*dt}
 if(kv){m.x+=kv.x*dt;m.z+=kv.z*dt;const k=Math.exp(-4.2*dt);kv.x*=k;kv.z*=k;if(Math.hypot(kv.x,kv.z)<.4||m.sit||m.ko)kv=null}
 if(my){if(m.mz)m.mz.at=K.tt();const l=my.d-(n-my.t0);if(l<=0)wake();else if(!zone()||study())wake('',1);else{const o=!$('pan').hidden;if(box.hidden!==o)box.hidden=o;const s=Math.ceil(l);if(num1.textContent!==String(s))num1.textContent=s;arc.style.strokeDashoffset=String(100-100*clamp(l/my.d,0,1));}}
 if(m.mu&&!my&&n>guard){m.mu=0;nn++;K.push(1)}if(m.sh&&n>shT){m.sh=0;K.push(1)}
 const show=!m.ko&&!m.mu&&!m.sit&&zone()&&n-lastHit<10&&K.ok();if(gB.hidden===show)gB.hidden=!show;if(show){const w=n<shC;if(gB.disabled!==w)gB.disabled=w}if(!mode&&$('aP').disabled)$('aP').disabled=false}
/* máy quay lúc em nằm: lại gần, vòng chậm quanh người để em thấy mình và mấy con chim; thân nằm ở nửa trên, chừa chỗ cho bảng đếm */
let vA=0,vT=0;function view(p,q,port){const m=me();
 /* đấm Thầy bị phạt: nhìn từ bên hông để thấy cả mình lẫn Thầy; bay đi thì máy quay theo */
 if(m.hn&&m.lk&&!my){const h=m.hn,g=m.g||0;if(h.vs==null)h.vs=(K.cam.position.x-m.x)*-h.dz+(K.cam.position.z-m.z)*h.dx>=0?1:-1;const e=port?.5:.22,d=port?6.6:5,sx=-h.dz*h.vs,sz=h.dx*h.vs,ax=sx*Math.cos(e)+h.dx*Math.sin(e),az=sz*Math.cos(e)+h.dz*Math.sin(e),f=h.k===0?.5:.75,bx=m.x-h.dx*f,bz=m.z-h.dz*f,y=h.k===5?1.75:h.k===2?1.6:1.15;p.set(bx+ax*d,g+(port?2.5:2),bz+az*d);q.set(bx,g+y-(port?.35:.1),bz);return 1}
 if(!my)return 0;const u=now()-my.t0;if(vT!==my.t0){vT=my.t0;vA=m.ry+PI*.5;const c=Math.atan2(K.cam.position.x-m.x,K.cam.position.z-m.z),o=x=>Math.abs(Math.atan2(Math.sin(x-c),Math.cos(x-c)));if(o(vA+PI)<o(vA))vA+=PI}
 const a=vA+Math.sin(u*.22)*.5,d=port?4.3:3.5,g=m.g||0,bx=m.x-Math.sin(m.ry)*.35,bz=m.z-Math.cos(m.ry)*.35;p.set(bx+Math.sin(a)*d,g+(port?2.7:2.1),bz+Math.cos(a)*d);q.set(bx,g+(port?.05:.15),bz);return 1}
/* đang nằm mà mở một trang bài ra học: cảnh 3D tắt, em tỉnh ngay */
function leave(){if(my)wake('',1);const m=me();m.hk=(m.hk||0)+1;if(m.hn)honEnd(m);safe(()=>skEnd(m));m.sh=0;kv=null;sorry=0;bn.hidden=true}
/* đang nằm thì không đổi phòng được, trừ khi Thầy gọi vào Đấu trường */
const NT='Em đang bất tỉnh, chưa đi đâu được.';function hold(n){if(!my)return false;if(n===17){leave();return false}K.note(NT);return true}
/* mẫu tô màu của mọi chiêu, dựng sẵn lúc rảnh (prepIdle trong js/class3d.js): mỗi hàm trả về một món, không gắn vào cảnh */
const warm=()=>{const G=(...o)=>{const g=new T.Group();g.add(...o.filter(Boolean));return g},sp=o=>new T.Sprite(new T.SpriteMaterial({map:tapeTx(),transparent:true,...o})),body=()=>{const g=new T.Group(),k=M('kothan',()=>new T.MeshStandardMaterial({color:'#4a423d',roughness:1,side:T.DoubleSide})),m=me();if(m&&m.c)m.c.bodyG.traverse(q=>{if(q.isMesh&&q!==m.c.av.face&&!q.material.transparent&&q.geometry)g.add(new T.Mesh(q.geometry,k))});return g};
 return [()=>G(sp({depthTest:false}),sp({depthTest:false,depthWrite:false,fog:false}),sp({fog:false}),sp({}),new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:tapeTx(),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}))),()=>G(ballMk(0),ballMk(1)),()=>G(ballMk(2),peelMk()),iceMk,windMk,creamMk,potMk,lidMk,birdMk,pailMk,cloudMk,bookMk,henMk,body]};
return{warm,sk:{SK,skEnd,cast,dinh,throwIt,tog,fine,skTarget,get en(){return power()},set en(v){en=v;enT=now()},free(){cdT.fill(0);gapT=0;chT=[];mien=0;for(const p of K.peers.values())p.mi=0},get on(){return SKon}},st,view,leave,sync,hear,hit,block,big,pose,step,btn,go,tap,hold,lab,wake,dbg:{boc,honPlay,honEnd,get hl(){return hl},set next(v){nx=v},knock,guardUp,left,PLAY,get my(){return my},set guard(v){guard=v},set lastHit(v){lastHit=v}}}};
