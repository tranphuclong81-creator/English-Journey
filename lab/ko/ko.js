/* ================= Nốc ao: đấm nhau cho vui, ăn đủ mười cú thì bất tỉnh =================
   Tệp chạy thật là js/class3d-ko.js (chép y nguyên từ lab/ko/ko.js). js/class3d.js nạp tệp này sau khi vào web;
   thiếu tệp thì nút Đấm vẫn chạy như cũ.

   Ai quyết định: máy của người BỊ đấm. Máy đó đếm đủ 10 cú thì tự bốc 10, 15 hoặc 30 giây rồi báo cho mọi máy.
   Báo bằng một mục nhỏ trong tin vị trí: b=[1,số lượt,số giây] đang bất tỉnh, [2,n,0] đang đội nồi, [3,n,0] đang đỡ.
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
function pips(a,t){const n=a.mz&&!a.ko&&!a.mu&&!a.sit&&zone()?Math.min(MAX,a.mz.h.length):0;if(!n){if(a.kb)a.kb.visible=false;return}
 if(!a.kb||a.kb.parent!==a.c.root){a.kb=new T.Sprite(new T.SpriteMaterial({transparent:true,depthTest:false,depthWrite:false,fog:false}));a.kb.renderOrder=39;a.c.root.add(a.kb);a.kn=-1}
 if(a.kn!==n){a.kn=n;a.kbT=now();a.kb.material.map=pipTx(n);a.kb.material.needsUpdate=true}const p=now()-a.kbT,q=1+.35*Math.exp(-p*7)+(n>=8?.05*Math.sin(t*11):0);a.kb.visible=true;a.kb.scale.set(.66*q,.1155*q,1);a.kb.position.set(0,(a.y||0)+a.c.top+.02,0)}

/* ---- trò lạ ở cú thứ ba, năm, bảy; cú nào cũng thấy giống nhau trên mọi máy vì chỉ dựa vào số cú ---- */
const big=(a,b)=>a.owner||a===me()&&K.A.me.owner||zone()&&b.mz&&b.mz.h.length%5===4?.85:0;
function trick(b,k){b.tr={k,t0:now()}}
function hit(a,b,c){if(!zone()||a===b)return;const L=b.mz.h.length,p=K.head(b),m=me(),boss=a.owner||a===m&&K.A.me.owner;
 if(L===3){trick(b,'xoay');K.pop('XOAY!',p.x,p.y+.75,p.z,.95);snd('xoay',b)}
 else if(L===7){trick(b,'bep');K.pop('BẸP!',p.x,p.y+.75,p.z,.95);snd('bep',b)}
 else if(L%5===0&&L<MAX||boss){trick(b,'vang');K.pop('VĂNG!',p.x,p.y+.8,p.z,1.15);snd('bay',b);if(!b.sit)b.vy=Math.max(b.vy||0,3.4);if(b===m&&K.free()){const dx=m.x-a.x,dz=m.z-a.z,l=Math.hypot(dx,dz)||1;kv={x:dx/l*7,z:dz/l*7}}}
 else if(L===MAX-1)K.pop('SẮP GỤC!',p.x,p.y+.8,p.z,.95,1);
 if(b!==m)return;lastHit=now();
 if(L<MAX)return;
 if(K.A.me.owner){/* Thầy không gục: hết mười cú thì Thầy đấm trả một cú cho văng */K.heal(m);setTimeout(()=>{if(a.c&&!K.gone(a)&&!a.ko&&Math.hypot(a.x-m.x,a.z-m.z)<6)K.punch(a)},650);return}
 if(!busy())knock(a)}

/* ---- đỡ và nồi: găng dội lại ---- */
function block(a,b){if(b===me()&&!K.long()&&study()||b.ko)return true;if(!(b.mu||b.sh)||a===b)return false;const p=K.head(b);K.pop('KENG!',p.x,p.y+.55,p.z,1);burst(p.x,p.y+.1,p.z,G_.star,['#fff','#ffe08a','#bfe4ff'],14);snd('keng',b);b.kgT=now();if(b.mu){a.dau=.6;if(a===me())K.shake(.12)}
 if(b===me()&&b.sh){b.joyT=1.4;K.emit('do',a.peer)}return true}
/* người đỡ được báo sang: chính người đấm lãnh cú vừa rồi */
function back(b){const m=me(),p=K.head(m);K.hit(m,3);K.pop('DỘI LẠI!',p.x,p.y+.8,p.z,.95,1);K.snd('hit',m,m.mz.h.length);K.say(m,'Ouch!',1);lastHit=now();K.push(1);if(m.mz.h.length>=MAX&&zone()&&!K.A.me.owner&&!busy())knock(b)}
function guardUp(){const m=me(),t=now();if(m.ko||m.mu||t<shC||m.sit)return;shT=t+1.5;shC=t+5;m.sh=1;m.shT=t;nn++;K.push(1)}

/* ---- ngã, nằm, tỉnh ---- */
function fall(a,n,d){a.ko={n,d,t0:now(),s:0};a.act='';a.actT=0;a.shine=0;a.joyT=0;a.tr=null;a.sh=0;a.mu=0;if(!K.gone(a))snd('bay',a)}
function rise(a){if(!a.ko)return;a.ko=null;a.up=now();a.choa=0;if(!K.gone(a)){snd('day',a);const g=a.c.root.position;burst(g.x,g.y+.6,g.z,G_.star,['#fff','#ffe08a','#9fe0ff'],14)}}
function knock(a){const m=me();if(my)return;my={n:++nn,d:DUR[Math.random()*DUR.length|0],t0:now()};kv=null;K.still();fall(m,my.n,my.d);if(m.mz)m.mz.at=K.tt();wrap.classList.add('knd');box.hidden=false;sos.disabled=false;who.textContent=a&&a.name?K.ten2(a.name)+' vừa cho em đo ván':'Em bị đo ván';try{const u=navigator.userActivation;if(navigator.vibrate&&(!u||u.hasBeenActive))navigator.vibrate([60,40,120])}catch(e){}K.push(1)}
function wake(by,quiet){if(!my)return;const m=me();my=null;rise(m);K.heal(m);wrap.classList.remove('knd');box.hidden=true;if($('note').textContent.startsWith(NT))$('note').hidden=true;if(!K.A.me.owner&&!quiet){guard=now()+SAFE;m.mu=1}nn++;if(by)K.say(m,'Thank you, '+K.ten2(by)+'!',1);else if(!quiet)K.say(m,'Where am I?',1);K.push(1)}

/* ---- dội nước cứu bạn: bớt 5 giây mỗi xô ---- */
const PL=[];function pour(b){let g=PL.find(g=>!g.on);if(!g){g={o:pailMk()};S.add(g.o);PL.push(g)}g.on=1;g.t=0;g.b=b;g.w=0;g.o.visible=true}
function pourRun(dt){for(const g of PL){if(!g.on)continue;g.t+=dt;const b=g.b;if(g.t>1.05||!b.c||K.gone(b)){g.on=0;g.o.visible=false;continue}const p=K.head(b),k=ez(g.t/.16)*ez((1.05-g.t)/.14),q=ez((g.t-.22)/.24);g.o.position.set(p.x+.32,p.y+1.15,p.z);g.o.rotation.set(0,0,q*2.05);g.o.scale.setScalar(k*1.15||.001);
  if(g.t>.34&&g.t<.86){g.w+=dt;while(g.w>.012){g.w-=.012;puff(Math.random()<.75?G_.drop:0,['#8fdcff','#4fb8f5','#d8f4ff'][Math.random()*3|0],p.x+.1+rnd(-.08,.08),p.y+1.02,p.z+rnd(-.1,.1),rnd(-.9,-.1),rnd(-2.6,-1.4),rnd(-.35,.35),rnd(.5,.8),rnd(.14,.26),6)}}
  if(g.t>.52&&!g.s1){g.s1=1;snd('nuoc',b);K.pop('ÀO!',p.x,p.y+.7,p.z,1);burst(p.x,p.y+.15,p.z,G_.drop,['#8fdcff','#d8f4ff','#4fb8f5'],26);b.dau=.5}if(g.t<.1)g.s1=0}}
function help(p){const m=me(),t=now();if(t<pourT)return;pourT=t+2.2;m.act='wave';m.actT=.9;m.ry=Math.atan2(p.x-m.x,p.z-m.z);pour(p);K.emit('xo',p.peer)}
/* tin từ máy khác. to là true khi tin nhắm vào mình */
function hear(a,e,to){if(e.k==='do'){if(to)back(a);return true}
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
 if(a.up){const q=(n-a.up)/.6;if(q>=1){a.up=0;G.rotation.x=0;P.lL.rotation.z=P.mount?.75:0;P.lR.rotation.z=P.mount?-.75:0}else{const k=ez(q);G.rotation.x=LIE*(1-k);G.position.y+=.25*(1-k)+Math.sin(q*PI)*.28;G.position.z=.78*(1-k)}}
 else if(a.tr){const u=n-a.tr.t0,k=a.tr.k,r=a.c.root;if(k==='xoay'){const q=u/1.0;if(q>=1)a.tr=null;else{r.rotation.y=a.ry+(1-(1-q)**2.4)*TAU*3;G.rotation.z+=Math.sin(q*PI)*.16;P.aL.rotation.z=1.3*(1-q)+.1;P.aR.rotation.z=-1.3*(1-q)-.1}}
  else if(k==='vang'){const q=u/.7;if(q>=1){a.tr=null;G.rotation.x=0}else{G.rotation.x=-.75*Math.sin(q*PI);P.aL.rotation.x=P.aR.rotation.x=-1.9*Math.sin(q*PI);P.lL.rotation.x=P.lR.rotation.x=-.8*Math.sin(q*PI)}}
  else{if(u>1.3||a.shine>0){a.tr=null;if(!(a.shine>0))r.scale.set(1,1,1)}else{const y=u<.07?1-.72*u/.07:u<.34?.28:1+.34*Math.exp(-5*(u-.34))*Math.sin(19*(u-.34))-.72*Math.exp(-22*(u-.34)),w=1/Math.sqrt(Math.max(.25,y));r.scale.set(w,y,w)}}}
 /* nồi trên đầu, nắp vung trước ngực */
 if(a.mu){if(!a.po||a.po.parent!==a.c.av.face){a.po=potMk();a.c.av.face.add(a.po);a.poT=n}a.po.visible=true;const q=n-(a.poT||0),g=n-(a.kgT||-9);a.po.position.set(0,.06+(q<.3?(1-ez(q/.3))*.9:0),0);const s=g<.6?Math.exp(-7*g)*Math.sin(40*g):0;a.po.rotation.set(-.1+s*.25,.35,.13+s*.3)}else if(a.po){if(a.po.visible){a.po.visible=false}a.poT=n}
 if(a.sh&&!a.sit){if(!a.li||a.li.parent!==a.c.root){a.li=lidMk();a.c.root.add(a.li)}const q=n-(a.shT||0),g=n-(a.kgT||-9);a.li.visible=q<2.4;a.li.position.set(0,.98+(a.y||0),.6-(g<.4?.16*Math.exp(-9*g):0));a.li.rotation.z=t*1.2;a.li.scale.setScalar(1.12*(q<.14?ez(q/.14)*1.15:1));P.aL.rotation.set(-1.45,0,-.25);P.aR.rotation.set(-1.45,0,.25)}else if(a.li)a.li.visible=false}
function birds(a,t,u){if(!a.kc||a.kc.parent!==a.c.root){a.kc=birdMk();a.c.root.add(a.kc)}a.kc.visible=u>F+.15;if(!a.kc.visible)return;const h=a.c.root.worldToLocal(K.head(a));a.kc.position.set(h.x,h.y+.62,h.z);const s=ez((u-F-.15)/.35);a.kc.scale.setScalar(s||.001);a.kc.b.forEach((o,i)=>{const q=t*2.7+i/3*TAU;o.position.set(Math.sin(q)*.56,Math.sin(q*2+i)*.06,Math.cos(q)*.56);o.rotation.set(0,q+PI/2,-.18);const f=Math.sin(t*26+i*2)*.75;o.w[0].rotation.z=f;o.w[1].rotation.z=-f});if(u>1&&t>(a.kcT||0)){a.kcT=t+rnd(1.8,3.2);snd('chim',a)}}

/* ---- màn hình của chính mình ---- */
const css=el('style');css.textContent=`#koX{position:fixed;left:50%;bottom:26px;transform:translateX(-50%);display:flex;align-items:center;gap:16px;background:var(--paper);color:var(--ink);border-radius:24px;padding:12px 18px 12px 12px;box-shadow:0 6px 0 #2b244040;width:max-content;max-width:calc(100vw - 24px);z-index:4}
#koX[hidden]{display:none}#koX .n{position:relative;flex:none;width:78px;height:78px;display:grid;place-items:center;font:800 34px/1 "Baloo 2",sans-serif;font-variant-numeric:tabular-nums}#koX .n svg{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg)}#koX .n span{position:relative;top:2px}
#koX b{display:block;font-size:20px;line-height:1.2;font-weight:800}#koX p{margin:2px 0 8px;font-size:15px;line-height:1.35}#koX button{background:#2f8fd8;color:#fff;font-weight:800;min-height:44px;padding:4px 18px;box-shadow:0 3px 0 #1b5f94}#koX button:disabled{opacity:.55}#koX .r{display:flex;gap:8px}#koX .hoc{background:var(--sun);color:var(--ink);box-shadow:0 3px 0 #c58f16}
#wrap.knd #stick,#wrap.knd #acts,#wrap.knd #dock{visibility:hidden}#wrap.knd::after{content:"";position:fixed;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 46%,#0000 46%,#1b1336a8 100%)}
#aG{background:#2f6fd8;color:#fff;font-weight:800;box-shadow:0 4px 0 #1c4690;min-height:48px;padding:6px 17px;justify-self:end}#aG[hidden]{display:none}#aG:disabled{opacity:.5}#aG:active{transform:translateY(3px)}#aG kbd{background:#163a78;color:#fff}
#aP .xo{display:none}#aP.cu{background:#2f8fd8;box-shadow:0 4px 0 #1b5f94}#aP.cu kbd{background:#143f63}#aP.cu svg{display:none}#aP.cu svg.xo{display:block;fill:#d6f0ff}
@media(max-width:700px){#koX{gap:12px;padding:10px 14px 10px 10px}#koX .n{width:66px;height:66px;font-size:29px}#koX b{font-size:18px}#koX p{font-size:14px}}@media(max-height:480px){#koX{bottom:12px}#koX p{margin:0 0 5px}}`;
wrap.append(css);
const box=el('div');box.id='koX';box.hidden=true;box.setAttribute('role','group');box.setAttribute('aria-label','Em đang bất tỉnh');box.innerHTML='<div class="n"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="none" stroke="#2b244018" stroke-width="5"/><circle cx="20" cy="20" r="17" fill="none" stroke="#ff6a4d" stroke-width="5" stroke-linecap="round" pathLength="100" stroke-dasharray="100"/></svg><span></span></div>';
const num1=box.querySelector('span'),arc=box.querySelectorAll('circle')[1],tx=el('div'),who=el('b'),sos=el('button','','Kêu cứu'),hoc=el('button','hoc','Vào học'),row=el('div','r');sos.type=hoc.type='button';row.append(sos,hoc);hoc.onclick=()=>K.learn();tx.append(who,el('p','','Bạn dội nước thì tỉnh sớm 5 giây. Vào học thì tỉnh ngay.'),row);box.append(tx);wrap.append(box);
sos.onclick=()=>{if(!my||now()<sosT)return;sosT=now()+6;sos.disabled=true;setTimeout(()=>{sos.disabled=false},6000);K.say(me(),'Help me, please!',1);K.emit('ke','')};
const gB=el('button');gB.id='aG';gB.type='button';gB.hidden=true;gB.append(el('kbd','','G'),document.createTextNode('Đỡ'));gB.onclick=guardUp;$('aP').before(gB);
{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('class','xo');s.setAttribute('aria-hidden','true');s.innerHTML='<path d="M4 9h16l-2 12H6zM4 9a8 6 0 0 1 16 0"/>';$('aP').insertBefore(s,$('aP').lastChild)}
addEventListener('keydown',e=>{if(e.code!=='KeyG'||e.repeat||e.ctrlKey||e.metaKey||e.altKey||!K.shown()||/INPUT|TEXTAREA|SELECT/.test((e.target&&e.target.tagName)||'')||K.typing())return;if(!gB.hidden&&!gB.disabled)guardUp()});

/* nút Đấm đổi thành Dội nước khi bạn gần nhất đang nằm */
const dist=p=>Math.hypot(p.x-me().x,p.z-me().z);
function btn(p){rt=null;const b=$('aP');if(!me().ko&&zone()&&K.ok()){let d=2.9;for(const q of K.peers.values())if(q.ko&&!K.gone(q)&&dist(q)<d){d=dist(q);rt=q}if(rt&&p&&dist(p)<d-.2)rt=null}
 if(!rt){if(mode){mode=0;b.classList.remove('cu');b.dataset.k=''}return false}
 const n='Dội nước '+K.ten2(rt.name);if(!mode||b.dataset.k!==n){mode=1;b.dataset.k=n;b.classList.add('cu');b.hidden=false;b.lastChild.textContent=n}b.disabled=now()<pourT;return true}
function go(p){if(me().ko)return true;const q=p&&p.ko?p:rt;$('aP').disabled=false;if(!q)return false;help(q);return true}
/* bấm thẳng vào bạn đang nằm cũng cứu được */
function tap(ray){if(me().ko)return true;if(!zone()||!K.ok())return false;const s=new T.Sphere(V(0,0,0),.75),o=V(0,0,0);for(const p of K.peers.values()){if(!p.ko||K.gone(p)||dist(p)>3.4)continue;s.center.set(p.x,(p.g||0)+.5,p.z);if(ray.ray.intersectSphere(s,o)){help(p);return true}}return false}

function step(dt){const m=me(),n=now();pourRun(dt);
 if(kv){m.x+=kv.x*dt;m.z+=kv.z*dt;const k=Math.exp(-4.2*dt);kv.x*=k;kv.z*=k;if(Math.hypot(kv.x,kv.z)<.4||m.sit||m.ko)kv=null}
 if(my){if(m.mz)m.mz.at=K.tt();const l=my.d-(n-my.t0);if(l<=0)wake();else if(!zone()||study())wake('',1);else{const o=!$('pan').hidden;if(box.hidden!==o)box.hidden=o;const s=Math.ceil(l);if(num1.textContent!==String(s))num1.textContent=s;arc.style.strokeDashoffset=String(100-100*clamp(l/my.d,0,1));}}
 if(m.mu&&!my&&n>guard){m.mu=0;nn++;K.push(1)}if(m.sh&&n>shT){m.sh=0;K.push(1)}
 const show=!m.ko&&!m.mu&&!m.sit&&zone()&&n-lastHit<10&&K.ok();if(gB.hidden===show)gB.hidden=!show;if(show){const w=n<shC;if(gB.disabled!==w)gB.disabled=w}if(!mode&&$('aP').disabled)$('aP').disabled=false}
/* máy quay lúc em nằm: lại gần, vòng chậm quanh người để em thấy mình và mấy con chim; thân nằm ở nửa trên, chừa chỗ cho bảng đếm */
let vA=0,vT=0;function view(p,q,port){if(!my)return 0;const m=me(),u=now()-my.t0;if(vT!==my.t0){vT=my.t0;vA=m.ry+PI*.5;const c=Math.atan2(K.cam.position.x-m.x,K.cam.position.z-m.z),o=x=>Math.abs(Math.atan2(Math.sin(x-c),Math.cos(x-c)));if(o(vA+PI)<o(vA))vA+=PI}
 const a=vA+Math.sin(u*.22)*.5,d=port?4.3:3.5,g=m.g||0,bx=m.x-Math.sin(m.ry)*.35,bz=m.z-Math.cos(m.ry)*.35;p.set(bx+Math.sin(a)*d,g+(port?2.7:2.1),bz+Math.cos(a)*d);q.set(bx,g+(port?.05:.15),bz);return 1}
/* đang nằm mà mở một trang bài ra học: cảnh 3D tắt, em tỉnh ngay */
function leave(){if(my)wake('',1);const m=me();m.sh=0;kv=null}
/* đang nằm thì không đổi phòng được, trừ khi Thầy gọi vào Đấu trường */
const NT='Em đang bất tỉnh, chưa đi đâu được.';function hold(n){if(!my)return false;if(n===17){leave();return false}K.note(NT);return true}
return{st,view,leave,sync,hear,hit,block,big,pose,step,btn,go,tap,hold,lab,wake,dbg:{knock,guardUp,left,PLAY,get my(){return my},set guard(v){guard=v},set lastHit(v){lastHit=v}}}};
