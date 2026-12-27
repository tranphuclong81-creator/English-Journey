/* Nhân vật và xe */
import*as T from'three';import{Batch,MAT,rbox,cy,tex,label}from'./world.js';
const SKIN=['#ffd9bd','#f6c69c','#dc9d6d','#9a6242'],PI=Math.PI;
export const LOOKS={skin:SKIN,hair:['short','spike','curl','flat','long','pony','bun','bob'],hc:['#1b1718','#4a2a1a','#8a5a30','#d9a23a','#b0413a','#5a4a9a'],top:['#ff5d73','#2f7de0','#35a852','#ffcf2e','#ff9f45','#7a5cf0','#f4f5fa','#2b3150'],bot:['#35406b','#2b2f3d','#8a6a48','#4a7a8a','#e9e4d8'],hat:[null,'capR','capB','sun','head']};
/* mặt: bốn ô (thường, nói, nhắm mắt, cười) */
const FACE={};function face(skin,o){const k=[skin,o.girl,o.beard,o.kid].join();if(FACE[k])return FACE[k];return FACE[k]=tex(1024,256,(x)=>{for(let i=0;i<4;i++){x.save();x.translate(i*256+128,128);const eye=s=>{const X=s*42;if(i===2||i===3){x.strokeStyle='#2b2030';x.lineWidth=8;x.lineCap='round';x.beginPath();i===3?x.arc(X,8,15,PI+.35,-.35):x.arc(X,-8,15,.35,PI-.35);x.stroke();return}
   x.fillStyle='#fff';x.beginPath();x.ellipse(X,0,16,20,0,0,7);x.fill();x.fillStyle='#38241c';x.beginPath();x.ellipse(X-s*1,2,11.5,15,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(X+4,-5,4.6,0,7);x.fill();x.strokeStyle='#2b2030';x.lineWidth=o.girl?6.5:5;x.lineCap='round';x.beginPath();x.arc(X,3,20,PI+.5,-.5);x.stroke();if(o.girl){x.lineWidth=4;x.beginPath();x.moveTo(X+s*17,-9);x.lineTo(X+s*25,-16);x.stroke()}};eye(-1);eye(1);
   x.strokeStyle=o.brow||'#3a2620';x.lineWidth=o.girl?5:7.5;x.lineCap='round';for(const s of[-1,1]){x.beginPath();x.moveTo(s*28,-31);x.quadraticCurveTo(s*44,-39,s*57,-29);x.stroke()}
   x.fillStyle='rgba(255,110,100,.32)';for(const s of[-1,1]){x.beginPath();x.ellipse(s*62,34,15,10,0,0,7);x.fill()}
   if(o.beard){x.fillStyle=o.beard;x.beginPath();x.moveTo(-34,40);x.quadraticCurveTo(0,26,34,40);x.quadraticCurveTo(0,54,-34,40);x.fill()}
   x.fillStyle='#8a2f2f';x.strokeStyle='#8a3f34';x.lineWidth=5.5;if(i===1||i===2&&0){x.beginPath();x.ellipse(0,54,13,14,0,0,7);x.fill();x.fillStyle='#ff8d8d';x.beginPath();x.ellipse(0,62,8,5,0,0,7);x.fill()}else if(i===3){x.beginPath();x.moveTo(-22,44);x.quadraticCurveTo(0,82,22,44);x.closePath();x.fill();x.fillStyle='#fff';x.fillRect(-15,45,30,6)}else{x.beginPath();x.arc(0,38,19,.45,PI-.45);x.stroke()}x.restore()}})}
const HEAD=new T.SphereGeometry(.3,18,13),FG=new T.SphereGeometry(.304,18,12,PI/2-.82,1.64,PI/2-.62,1.3);
/* thân: chuỗi vòng tròn */
const lathe=(P,s=12)=>new T.LatheGeometry(P.map(p=>new T.Vector2(p[0],p[1])),s);
const TORSO=lathe([[0,-.02],[.17,-.02],[.2,.06],[.205,.22],[.2,.36],[.15,.45],[.07,.49],[0,.5]]),TG=lathe([[0,-.02],[.17,-.02],[.185,.08],[.165,.22],[.185,.36],[.14,.45],[.06,.49],[0,.5]]),SKIRT=lathe([[0,-.2],[.28,-.27],[.3,-.26],[.2,0],[.17,.1],[0,.1]]);
const capsule=(r,l)=>new T.CapsuleGeometry(r,l,3,8),UA=capsule(.066,.14),LA=capsule(.056,.13),UL=capsule(.09,.18),LL=capsule(.075,.17),S1=new T.SphereGeometry(1,12,8),SH=new T.CircleGeometry(.36,20).rotateX(-PI/2),SHM=new T.MeshBasicMaterial({color:'#1a2030',transparent:true,opacity:.22,depthWrite:false});
export class Person{
 constructor(l,o={}){this.g=new T.Group();this.look=null;this.t=Math.random()*9;this.sp=0;this.talk=0;this.emo=0;this.pose=null;this.o=o;this.build(l)}
 build(l){this.look=l;const g=this.g;for(const c of[...g.children]){g.remove(c);c.traverse(m=>{if(m.isMesh&&m.userData.own)m.geometry.dispose()})}const sk=SKIN[l.skin||0],body=this.body=new T.Group();g.add(body);const M=(f,p,own=1)=>{const b=new Batch();f(b);const m=b.mesh();m.userData.own=1;p.add(m);return m};
  const sk1=l.skirt,top=l.top,bot=l.bot,girl=l.girl;
  this.hips=new T.Group();this.hips.position.y=.62;body.add(this.hips);
  this.tor=M(b=>{b.add(girl?TG:TORSO,top,0,0,0);b.cyl(.07,.1,sk,0,.5,0,.065,10);if(sk1)b.add(SKIRT,bot,0,-.03,0);else b.add(S1,bot,0,-.02,0,0,0,0,.185,.12,.165);
   if(l.tie){b.box(.055,.26,.02,l.tie,0,.28,.2,0,-.05);b.box(.07,.05,.03,l.tie,0,.42,.165)}if(l.scarf){b.add(new T.TorusGeometry(.1,.035,8,16),l.scarf,0,.46,.01,PI/2);b.box(.07,.13,.03,l.scarf,.05,.38,.17)}if(l.apron){b.add(rbox(.27,.4,.05,.02),l.apron,0,.12,.185,-.03);b.box(.4,.03,.39,l.apron,0,.24,0)}
   if(l.hat==='police'){b.sph(.035,'#ffd23f',-.09,.34,.185);b.box(.41,.05,.4,'#10182e',0,.03,0)}if(l.bag){b.add(rbox(.3,.36,.16,.06),l.bag,0,.24,-.24);b.add(rbox(.2,.15,.07,.03),l.bag,0,.17,-.34);for(const s of[-1,1])b.box(.04,.34,.03,l.bag,s*.12,.27,.18,0,-.08)}
   if(!girl&&!l.tie&&!l.apron)b.add(new T.TorusGeometry(.085,.018,6,14),'#ffffff',0,.475,.01,PI/2)},this.hips);
  this.neck=new T.Group();this.neck.position.set(0,.53,0);this.hips.add(this.neck);
  this.head=M(b=>{b.add(HEAD,sk,0,.25,0,0,0,0,1,.97,.96);b.sph(.03,sk,0,.225,.295,1,.8,1);for(const s of[-1,1])b.sph(.055,sk,s*.295,.23,0,.6,1,.9);this.hair(b,l)},this.neck);
  const ft=face(l.skin||0,{girl,beard:l.beard,kid:l.kid});this.fm=new T.MeshBasicMaterial({map:ft.clone(),transparent:true});this.fm.map.repeat.set(.25,1);this.fm.map.needsUpdate=true;this.fc=new T.Mesh(FG,this.fm);this.fc.position.y=.235;this.neck.add(this.fc);
  const limb=(x,y,u,lo,c1,c2,end,par)=>{const a=new T.Group();a.position.set(x,y,0);par.add(a);M(b=>b.add(u,c1,0,-u.parameters.height/2-.02,0),a);const j=new T.Group();j.position.y=-u.parameters.height-.09;a.add(j);M(b=>{b.add(lo,c2,0,-lo.parameters.height/2-.02,0);end(b,-lo.parameters.height-.07)},j);a.j=j;return a};
  const hand=(b,y)=>b.sph(.068,sk,0,y,0),shoe=(b,y)=>{b.add(S1,l.shoe||(girl?'#fff':'#e9edf5'),0,y-.03,.045,0,0,0,.085,.062,.14);b.box(.13,.03,.24,'#39405a',0,y-.075,.045)};
  const lg=sk1?sk:bot;this.aL=limb(.225,.42,UA,LA,top,sk,hand,this.hips);this.aR=limb(-.225,.42,UA,LA,top,sk,hand,this.hips);this.lL=limb(.095,.02,UL,LL,lg,lg,shoe,this.hips);this.lR=limb(-.095,.02,UL,LL,lg,lg,shoe,this.hips);
  const s=(l.kid?.72:l.tall?1.14:1)*1.0;body.scale.setScalar(s);this.h=(l.hat?1.88:1.74)*s;this.sh=new T.Mesh(SH,SHM);this.sh.position.y=.03;g.add(this.sh)}
 hair(b,l){const c=l.hc,cap=(sx=1.06,sy=1.05,sz=1.06,y=.27,z=-.02,th=1.35)=>b.add(new T.SphereGeometry(.3,16,9,0,PI*2,0,th),c,0,y,z,-.28,0,0,sx,sy,sz),h=l.hair,lob=(r,x,y,z,sx=1,sy=1,sz=1)=>b.sph(r,c,x,y,z,sx,sy,sz);
  if(h==='bald'){for(const s of[-1,1])lob(.1,s*.27,.24,-.08,.6,1,1.5);lob(.2,0,.22,-.18,1.3,.6,.8)}else{cap();lob(.27,0,.27,-.07,1.08,1.02,.98)}
  if(h==='short'){for(const s of[-1,1])lob(.09,s*.26,.33,.05,.6,1.2,1.3);lob(.15,-.08,.49,.15,1.5,.6,.9);lob(.12,.12,.48,.16,1.2,.6,.8)}
  if(h==='spike')for(let i=0;i<9;i++){const a=i*2.4,r=.07+.017*i;b.add(new T.ConeGeometry(.085,.2,8),c,Math.cos(a)*r,.56-.012*i,Math.sin(a)*r+.02,Math.sin(a)*.6+.2,0,-Math.cos(a)*.6)}
  if(h==='curl')for(let i=0;i<22;i++){const y=1-i/21*1.15,r=Math.sqrt(1-y*y),a=i*2.4;const X=Math.cos(a)*r,Z=Math.sin(a)*r;if(Z>.45&&y<.55)continue;lob(.105,X*.29,.28+y*.27,Z*.28-.02)}
  if(h==='flat'){b.add(new T.CylinderGeometry(.24,.29,.16,18),c,0,.51,-.01)}
  if(h==='long'||h==='bob'||h==='pony'||h==='bun'){lob(.17,-.12,.46,.17,1.2,.6,.8);lob(.16,.13,.45,.16,1.1,.65,.8);for(const s of[-1,1])lob(.08,s*.275,h==='pony'||h==='bun'?.28:.2,.05,.7,h==='long'?2.2:1.7,1.1)}
  if(h==='long'){b.add(capsule(.2,.3),c,0,.02,-.17,.08,0,0,1.25,1,.6)}if(h==='bob'){b.add(capsule(.24,.06),c,0,.14,-.12,0,0,0,1.2,.9,.8)}
  if(h==='pony'){lob(.07,0,.42,-.33);b.add(capsule(.09,.24),c,0,.22,-.42,-.35);b.add(new T.TorusGeometry(.06,.025,6,12),'#ff5d73',0,.42,-.31,.2)}if(h==='bun')lob(.14,0,.6,-.12);
  if(l.glasses){for(const s of[-1,1])b.add(new T.TorusGeometry(.072,.011,6,18),'#2b2b36',s*.1,.245,.295,0,s*.22);b.box(.05,.012,.012,'#2b2b36',0,.25,.31)}
  if(l.beard){b.add(S1,l.beard,0,.06,.2,0,0,0,.17,.12,.1)}
  const hat=l.hat||(l.cap?'cap':0);const cp=(k,k2)=>{b.add(new T.SphereGeometry(.325,20,10,0,PI*2,0,1.35),k,0,.31,-.01,-.12);b.add(cy(.2,.2,.03,18),k2||k,0,.4,.27,.12,0,0,1,1,.85)};
  if(hat==='cap')cp(l.cap);if(hat==='capR')cp('#e2453c');if(hat==='capB')cp('#2f6fd0','#ffd23f');if(hat==='sun'){b.cyl(.52,.03,'#f6dd9a',0,.44,0,.5,24);b.cyl(.27,.2,'#f6dd9a',0,.54,0,.22,18);b.cyl(.275,.06,'#ff7a5c',0,.48,0,.27,18)}
  if(hat==='police'){b.cyl(.3,.12,'#1a2850',0,.5,0,.31,20);b.cyl(.38,.08,'#1a2850',0,.6,0,.32,20);b.add(cy(.2,.2,.02,16),'#0e1428',0,.45,.24,.2);b.sph(.045,'#ffd23f',0,.54,.33)}if(hat==='bell'){b.cyl(.2,.17,'#c23a4e',0,.6,-.02,.2,18);b.cyl(.205,.04,'#ffd23f',0,.54,-.02,.205,18)}
  if(hat==='head'){b.add(new T.TorusGeometry(.33,.03,8,24,PI),'#2b3150',0,.27,0);for(const s of[-1,1])b.cyl(.1,.08,'#ff5d73',s*.33,.25,0,.1,14,0,PI/2)}}
 setTop(c){this.build({...this.look,top:c})}
 at(x,y,z,ry){this.g.position.set(x,y,z);if(ry!=null)this.g.rotation.y=ry;return this}
 /* v: tốc độ m/s. pose: sit, drive, dance, wave, cry, hold */
 step(dt,v=0,air=false){const t=this.t+=dt*(1);this.sp+=(v-this.sp)*Math.min(1,dt*12);const run=Math.min(1,this.sp/5.6),w=Math.min(1,this.sp/1.2);this.ph=(this.ph||0)+dt*(this.sp*1.75+(w>.05?2.2:0));const s=Math.sin(this.ph),c=Math.cos(this.ph),A=(.5+.45*run)*w,P=this.pose;
  let aL=-s*A,aR=s*A,eL=-.25-run*1.1*w,eR=eL,lL=s*A*1.05,lR=-s*A*1.05,kL=Math.max(0,-c)*(.7+run*.9)*w,kR=Math.max(0,c)*(.7+run*.9)*w,oL=.1,oR=-.1,y=Math.abs(c)*.045*w,tilt=run*.16*w,hx=0,hy=0,hz=0,ty=0;
  if(w<.1){y=Math.sin(t*2.1)*.006;hy=Math.sin(t*.7)*.1;aL+=Math.sin(t*2.1)*.03}
  if(air){lL=-.7;lR=.35;kL=1;kR=.6;aL=-1.1;aR=-1.1;oL=.7;oR=-.7}
  if(this.talk>0){const k=Math.sin(t*6);aR=-.75+k*.16;eR=-1.05-k*.22;oR=-.2;if(this.talk>1){aL=-.5-k*.14;eL=-1.1}hx=Math.sin(t*5)*.05;hz=Math.sin(t*2.3)*.05}
  if(P==='sit'||P==='drive'){lL=lR=-1.5;kL=kR=1.45;y=-.32;if(P==='drive'){aL=aR=-1.15;eL=eR=-.35;oL=-.12;oR=.12}}
  if(P==='dance'){const k=t*7;y=Math.abs(Math.sin(k))*.09;aL=-2.1+Math.sin(k)*.7;aR=-2.1-Math.sin(k)*.7;eL=eR=-.7;lL=Math.sin(k)*.35;lR=-lL;kL=Math.max(0,Math.sin(k))*.8;kR=Math.max(0,-Math.sin(k))*.8;ty=Math.sin(k/2)*.5;hz=Math.sin(k)*.14}
  if(P==='wave'){aR=-2.75;eR=-.35+Math.sin(t*9)*.5;oR=-.3}if(P==='cry'){aL=aR=-1.75;eL=eR=-1.9;oL=-.32;oR=.32;hx=.28+Math.sin(t*8)*.04}if(P==='hold'){aR=-1.3;eR=-.4}
  const k=Math.min(1,dt*14),L=(o,a,v)=>o.rotation[a]+=(v-o.rotation[a])*k;L(this.aL,'x',aL);L(this.aR,'x',aR);L(this.aL,'z',oL);L(this.aR,'z',oR);L(this.aL.j,'x',eL);L(this.aR.j,'x',eR);L(this.lL,'x',lL);L(this.lR,'x',lR);L(this.lL.j,'x',kL);L(this.lR.j,'x',kR);L(this.hips,'x',tilt);L(this.hips,'y',ty);L(this.neck,'x',hx-tilt*.7);L(this.neck,'y',hy);L(this.neck,'z',hz);this.hips.position.y+=(.62+y-this.hips.position.y)*k;
  const bl=(t%3.7)<.12,f=this.emo===1||P==='dance'?3:this.talk>0&&!this.mute&&Math.sin(t*19)>-.1?1:bl||P==='cry'?2:0;if(f!==this.f){this.f=f;this.fm.map.offset.x=f*.25}}
 fade(){/* bỏ khỏi cảnh */this.g.removeFromParent()}}

/* ---------- xe ---------- */
const prof=(P,w,b=.06)=>{const s=new T.Shape();P.forEach((p,i)=>i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]));const g=new T.ExtrudeGeometry(s,{depth:w-b*2,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:2,steps:1});g.translate(0,0,-w/2+b);g.rotateY(-PI/2);return g};
const BODY=prof([[-2,.42],[-1.98,.95],[-1.2,1.04],[1.05,1.02],[1.95,.86],[2.02,.42]],1.72,.09),CAB=prof([[-1.55,1.02],[-1.15,1.62],[.25,1.62],[.95,1.0]],1.5,.08),WS=prof([[-1.42,1.08],[-1.1,1.54],[.2,1.54],[.78,1.06]],1.62,.02),VCAB=prof([[-1.95,1.0],[-1.9,1.95],[.75,1.95],[1.25,1.0]],1.62,.1),VWS=prof([[-1.75,1.15],[-1.72,1.78],[.68,1.78],[1.02,1.12]],1.74,.02);
const WG=(()=>{const b=new Batch();b.cyl(.34,.24,'#23262f',0,0,0,.34,18,0,PI/2);b.cyl(.2,.26,'#cfd5e0',0,0,0,.2,14,0,PI/2);for(let i=0;i<5;i++)b.box(.27,.05,.3,'#8d95a5',0,0,0,0,i*PI/5);return b.geo()})();
export class Car{constructor(c,o={}){this.g=new T.Group();this.v=0;this.st=0;this.o=o;const b=new Batch(),van=o.van;b.add(BODY,c);b.add(van?VCAB:CAB,o.top||c);b.add(van?VWS:WS,'#29374d');b.box(1.8,.14,.12,'#2b3040',0,.5,2.08);b.box(1.8,.14,.12,'#2b3040',0,.5,-2.08);for(const s of[-1,1]){b.sph(.14,'#fff6cf',s*.62,.78,2.02,1.2,.8,.4);b.box(.34,.14,.06,'#e23b3b',s*.62,.8,-2.07);b.box(.08,.12,.2,c,s*.98,1.08,.62);b.box(.03,.04,.2,'#e6e9f0',s*.96,.88,-.1)}b.box(.5,.13,.04,'#fff',0,.6,2.12);
  if(o.taxi){for(const s of[-1,1])for(let k=0;k<12;k++)b.box(.02,.1,.14,k%2?'#fff':'#23262f',s*.955,.72,-1.5+k*.27);b.rb(.62,.2,.26,'#fff',0,1.8,-.4)}
  this.bodyM=b.mesh();this.g.add(this.bodyM);if(o.taxi)for(const s of[0,PI]){const l=label('TAXI',.56,.17,'#fff','#23262f');l.position.set(0,1.8,-.4+(s?-.14:.14));l.rotation.y=s;this.g.add(l)}
  this.w=[];for(const[x,z]of[[.84,1.28],[-.84,1.28],[.84,-1.25],[-.84,-1.25]]){const p=new T.Group();p.position.set(x,.34,z);const m=new T.Mesh(WG,MAT);m.castShadow=true;p.add(m);p.m=m;this.g.add(p);this.w.push(p)}}
 at(x,z,ry){this.g.position.set(x,0,z);this.g.rotation.y=ry;return this}
 spin(dt){for(const p of this.w)p.m.rotation.x+=this.v*dt/.34;this.w[0].rotation.y=this.w[1].rotation.y=this.st*.5;this.bodyM.rotation.z=-this.st*Math.min(1,Math.abs(this.v)/10)*.05}}
