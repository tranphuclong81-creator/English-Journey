/* ================= Màn vào trận: lớp học → cổng đá → hư không → võ đài hiện ra → giới thiệu =================
   Tất cả là hàm của thời gian t nên bỏ qua, tua hay quay phim đều đúng */
const T1=6.5,T2=10.5,T3=14.5,TI=18.9,GP=[0,.2,-5.55],GV=[0,0,-8.4];
let AR=null,BD=null,PT=null,GT=null,SKY=null,TL=null,PB=null,PRD=null;
const BP=[0,2.6+BH/2,-4.6];/* đáy bảng luôn ở một độ cao */
/* đèn trong võ đài: hai đèn màu hắt từ hai góc để viền sáng nhân vật */
const LB=new T.PointLight('#4aa0ff',0,13,1.4),LR=new T.PointLight('#ff6a4a',0,13,1.4);LB.position.set(-5.4,3.4,-1.6);LR.position.set(5.4,3.4,-1.6);F.add(LB,LR);
async function buildArena(on){if(AR)return;on=on||(()=>{});if(!SKY){SKY=makeSky();F.add(SKY.g)}const a=arena();F.add(a.G);await on(.45);BD=board3();F.add(BD.G);PT=pot();F.add(PT.G,PT.co);await on(.7);GT=gate();await on(1);AR=a;
  /* gạch ánh sáng hiện dưới mỗi bước chân */
  const g=M('pkhex',()=>{const q=new T.CylinderGeometry(.52,.44,.09,6);q.rotateY(PI/6);return q});TL=inst(g,new T.MeshStandardMaterial({color:'#ffffff',emissive:'#ffffff',emissiveIntensity:.55,transparent:true,opacity:.92,roughness:.2,envMap:matP.envMap}),18,i=>i%2?'#7f9dff':'#6fd8ff');F.add(TL);PB=inst(new T.PlaneGeometry(1.9,1.9),new T.MeshBasicMaterial({map:M('pkhx',()=>canvasTex(128,128,(c,w)=>{const a=c.createRadialGradient(64,64,4,64,64,64);a.addColorStop(0,'#ffffffcc');a.addColorStop(.4,'#ffffff50');a.addColorStop(1,'#ffffff00');c.fillStyle=a;c.fillRect(0,0,w,w)})),transparent:true,depthWrite:false,blending:T.AdditiveBlending}),18,i=>i%2?'#4a6cff':'#3fbcff');F.add(PB)}
/* ánh sáng: lit 0 = hư không tối, 1 = võ đài sáng đủ */
function arenaLight(lit,hot=1){hemi.color.set('#b9c6ff');hemi.groundColor.set('#54409c');hemi.intensity=lerp(.62,1.12,lit);keyL.color.set('#fff1dc');keyL.intensity=lerp(.5,1.95,lit);keyL.position.set(2.2,9,6.5);fillL.color.set('#8fa6ff');fillL.intensity=lerp(.55,.42,lit);fillL.position.set(-4,3,-6);LB.intensity=26*hot;LR.intensity=26*hot}
/* phòng học tối dần, rồi ánh sáng đổ ra từ cổng */
const RL={};function roomLight(k,g){if(!RL.s){RL.s=K.S.children.find(c=>c.isDirectionalLight);RL.h=K.S.children.find(c=>c.isHemisphereLight);RL.k=[RL.s.color.clone(),RL.s.intensity,RL.s.position.clone(),RL.h.color.clone(),RL.h.groundColor.clone(),RL.h.intensity,RL.s.target.position.clone()]}const o=RL.k,s=RL.s,h=RL.h,n1=new T.Color('#7f8cff');h.color.copy(o[3]).lerp(n1,k*.85);h.groundColor.copy(o[4]).lerp(new T.Color('#3a2f7a'),k*.9);h.intensity=lerp(o[5],.52,k);
  if(g<=0){s.color.copy(o[0]);s.position.copy(o[2]);s.target.position.copy(o[6]);s.intensity=o[1]*(1-k*.93)}else{s.color.set('#a8e2ff');s.position.set(0,3.5,-6.95);s.target.position.set(0,.2,-1.6);s.intensity=3.1*g}s.target.updateMatrixWorld();const c=s.shadow.camera,nr=g>0?.42:1;if(c.near!==nr){c.near=nr;c.updateProjectionMatrix()}}
const roomLightOff=()=>{if(RL.s){const o=RL.k;RL.s.color.copy(o[0]);RL.s.intensity=o[1];RL.s.position.copy(o[2]);RL.h.color.copy(o[3]);RL.h.groundColor.copy(o[4]);RL.h.intensity=o[5];RL.s.target.position.copy(o[6]);RL.s.target.updateMatrixWorld();RL.s.shadow.camera.near=1;RL.s.shadow.camera.updateProjectionMatrix();RL.s=null}};
/* diễn xuất của hai bạn trong màn vào trận */
function introDolls(){return[-1,1].map(s=>{const d=new Doll();d.set(0,{x:s*.66,y:0,z:-3.25,ry:PI,g:'idle',mood:'ok',free:1,run:0,eyes:'open'});
  d.set(.42,{mood:'wow',hx:-.05});d.set(.46,{jump:.16},.13);d.set(.62,{jump:0},.13);d.set(1.2,{hx:-.22},.5);d.set(2.2,{hx:-.42},.3);d.set(2.62,{mood:'wow',hx:-.2},.3);
  d.set(3.2,{g:'shield',lean:-.2,mood:'worry',hx:0},.22);d.set(4.05,{g:'idle',lean:0,mood:'happy'},.35);d.set(4.2,{hy:s*.85},.25);d.set(4.72,{hy:0},.22);
  d.set(4.85,{z:-6.9,x:s*.52},1.75);d.set(5.32,{y:.2},.14);
  d.set(T1,{x:s*.52,y:0,z:-8.7,ry:0,mood:'wow',hy:0,hx:0},0);d.set(T1+.15,{z:-1.0,x:s*.95},3.05);d.set(T1+.9,{hy:s*.75,hx:-.34},.5);d.set(T1+2.0,{hy:-s*.55,hx:-.1},.5);d.set(T1+3.0,{hy:0,hx:.25},.4);
  d.set(T2,{mood:'wow',g:'shield',lean:-.12},.12);d.set(T2+.05,{jump:.34},.18);d.set(T2+.24,{jump:0},.22);d.set(T2+.75,{g:'idle',lean:0,hx:-.32,hy:s*.4,mood:'wow'},.35);
  d.set(T2+1.75,{ry:s*.72,hy:0,hx:0,mood:'happy'},.3);d.set(T2+1.9,{x:s*2.3,z:.6},1.15);d.set(T2+3.0,{ry:-s*1.02},.35);d.set(T2+3.3,{hy:0,hx:0},.2);
  d.set(T3-.2,{g:'guard',lean:.1,mood:'mad'},.3);const v=T3+(s<0?0:1.4);d.set(v+.1,{g:'idle',lean:0,ry:-s*.42,mood:'happy'},.3);d.set(v+.55,{g:'fist',mood:'mad'},.2);d.set(v+.55,{jump:.2},.14);d.set(v+.72,{jump:0},.16);d.set(v+1.25,{g:'guard',lean:.1,ry:-s*1.02,mood:'mad'},.3);d.set(T3+2.75,{g:'offer',lean:.05,mood:'happy'},.3);d.set(T3+3.7,{g:'guard',lean:.1,mood:'mad'},.3);return d})}
/* cảnh quay: [từ giây, vị trí, nhìn, góc mở, {tới}] */
const CUT=[[0,[0,2.5,1.9],[0,1.3,-5.6],43,{p:[0,2.2,1.1],f:42}],[1.35,[2.75,1.12,-2.75],[-.15,2.3,-5.6],52,{p:[2.35,1.2,-3.0]}],[2.5,[.12,1.18,-5.0],[0,1.02,-3.2],58,{p:[0,1.22,-5.12]}],[3.55,[0,1.6,.75],[0,1.72,-5.6],44,{p:[0,1.55,.2]}],[5.0,[0,1.42,-.85],[0,1.7,-5.6],46,{p:[0,1.62,-5.05],g:[0,1.75,-8],f:58}],
  [T1,[2.6,.9,8.6],[-.35,2.55,-8.4],41,{p:[1.6,.75,6.6],g:[-.25,1.95,-7],f:39}],[T1+2.35,[1.7,.62,2.9],[-.12,1.02,-2.2],43,{p:[1.2,.75,2.5],g:[0,1.05,-1.2]}],
  [T2-.12,[.2,1.15,3.4],[0,1.15,-1],46,{p:[.2,1.5,5.4],g:[0,.9,-1],f:50}],[T2+.75,[-4.2,2.4,8.2],[0,.6,-1.2],50,{p:[-12.5,7.8,14.6],g:[0,.8,-1.6],f:46}],[T2+2.55,[9.4,6.4,13.8],[0,1.9,-2],46,{p:[3.2,3.9,12.4],g:[0,2.4,-2],f:44}],
  [T3,[-1.15,.98,3.15],[-2.1,1.12,.6],37,{p:[-1.4,1.05,2.85],g:[-2.15,1.13,.6]}],[T3+1.4,[1.15,.98,3.15],[2.1,1.12,.6],37,{p:[1.4,1.05,2.85],g:[2.15,1.13,.6]}],[T3+2.75,[0,2.2,7.2],[0,1.5,-1.4],44,{p:[0,2.3,7.6]}]];
/* màn hình dọc: mở góc rộng thêm rồi mới lùi máy */
function aim(p,g,f,asp){const k=asp<1.5?1.5/asp:1,a=Math.min(k,1.45),b=Math.pow(k/a,.62);fcam.position.set(g[0]+(p[0]-g[0])*b,g[1]+(p[1]-g[1])*b,g[2]+(p[2]-g[2])*b);fcam.lookAt(...g);fcam.fov=2*Math.atan(Math.tan(f*PI/360)*a)*180/PI;fcam.aspect=asp;fcam.updateProjectionMatrix()}
function introCam(t,asp){let i=0;while(i<CUT.length-1&&CUT[i+1][0]<=t)i++;const a=CUT[i],e=CUT[i+1]?CUT[i+1][0]:TI,u=clamp((t-a[0])/(e-a[0]),0,1),z=i===4?iC(u)*.7+u*.3:i===8||i===9?ease(u):ease(u)*.5+u*.5,o=a[4]||{},m=(x,y)=>y?x.map((q,j)=>lerp(q,y[j],z)):x;aim(m(a[1],o.p),m(a[2],o.g),o.f?lerp(a[3],o.f,z):a[3],asp)}
/* rung máy theo từng lúc */
const shakeAt=t=>pulse3(t,.3,.6,1.5,1.9)*.03+hit3(t,2.42)*.09+pulse3(t,3.0,3.3,3.9,4.3)*.02+hit3(t,T2)*.16+pulse3(t,T2+.2,T2+.5,T2+2.6,T2+3.2)*.035+hit3(t,T2+3.05)*.08;
const pulse3=(t,a,b,c,d)=>sm(a,b,t)*(1-sm(c,d,t)),hit3=(t,a)=>t<a?0:Math.exp(-(t-a)*6);
const inRoom=t=>t<T1;
/* dựng toàn cảnh ở giây t */
function introAt(t,dt,D,L,Rr,asp){const room=inRoom(t),sc=room?K.S:F;for(const f of[L,Rr]){if(f.c.root.parent!==sc)sc.add(f.c.root);if(f.g.parent)f.g.parent.remove(f.g)}if(GT.G.parent!==sc)sc.add(GT.G);if(PTS.parent!==sc)sc.add(PTS);
  [L,Rr].forEach((f,i)=>{const s=D[i].at(t);f.c.root.rotation.set(0,0,0);f.c.root.scale.set(1,1,1);put(f.p,s,t,0);f.x=s.x;f.z=s.z;Object.assign(f.s,{aL:s.aL,aR:s.aR,ry:s.ry,lean:s.lean||0})});
  if(room){GT.G.position.set(...GP);GT.G.visible=t>.3;roomLight(sm(.15,1.5,t),t<2.5?0:clamp(sm(2.45,2.8,t)*.42+sm(3.05,3.9,t)*.58,0,1));GT.at({rise:clamp((t-.5)/1.1,0,1),arch:clamp((t-1.35)/1.1,0,1),rune:sm(2.4,3.05,t),open:clamp((t-3.1)/1.15,0,1),flash:clamp((t-2.42)*3.2,0,1),k:1+iC(clamp((t-5.4)/1.05,0,1))*2.2},t);
    /* bụi đá */
    if(t>.45&&t<1.75)for(let i=0;i<(mob?2:4);i++){const s=Math.random()<.5?-1:1;pf('glow',['#cfd3ee','#8d93bd','#b3a58c'][i%3],s*1.55+rn(-.7,.7),.28,-5.2+rn(-.4,.7),rn(-.9,.9)+s*.6,rn(.3,1.5),rn(.2,1.3),rn(.6,1.2),rn(.4,.95),.6,1.4)}
    if(t>3.1&&t<6.3)for(let i=0;i<(mob?2:5);i++)pf(i%3?'glow':'star',['#8fe4ff','#c9b2ff','#ffffff'][i%3],rn(-1,1),rn(.3,3.1),-5.4,rn(-.5,.5),rn(-.1,.5),rn(1.4,4.2),rn(.7,1.4),rn(.08,.24),0,.5);return sc}
  const lit=sm(T2+.1,T2+2.9,t);arenaLight(lit,sm(T2+2.2,T2+3.1,t));SKY.U.t.value=t;SKY.U.k.value=lerp(.92,1,lit);
  const g=clamp((t-T2+.05)/.9,0,1);GT.G.visible=g<1;GT.G.position.set(...GV);if(g<1)GT.at({rise:1,arch:1,rune:1-sm(T1+2.6,T1+3.4,t),open:1-sm(T1+2.35,T1+3.0,t),flash:1,k:1-sm(T1+2.5,T1+3.05,t),warm:1,ray:.85,fall:g},t);
  const q=(a,d)=>clamp((t-T2-a)/d,0,1);AR.at({floor:q(0,1.95),pillar:q(.85,1.6),stand:q(.6,1.75),flag:q(2.0,.95),fire:q(2.15,1.05),crowd:q(2.3,.95),beam:q(2.9,.8),rock:1},t);AR.U.j.value=t>T2+2.6?.75:0;
  const b=q(2.05,1.05);BD.G.visible=b>0;BD.G.position.set(BP[0],BP[1]+(1-oB(b))*10,BP[2]);BD.G.rotation.x=(1-b)*.2;const p=q(2.45,.7);PT.G.visible=p>0&&!!coinOn;PT.G.position.set(0,lerp(-4,0,oB(p)),-1.75);
  /* gạch sáng dưới chân: hiện ra trước mỗi bước, tan dần khi đài ghép xong */
  for(let i=0;i<18;i++){const s=i%2?1:-1,n=i>>1,z=-8.0+n*.9,x=s*lerp(.52,.95,clamp((z+8.7)/7.7,0,1)),t0=T1+.05+n*.31,u=clamp((t-t0)/.28,0,1),o=1-sm(T2+.1,T2+.9,t),k=u*o;set3(TL,i,x,-.05-(1-oC(u))*.6-(1-o)*3,z,0,0,0,k>0?oB(u)*.98:0);set3(PB,i,x,-.1-(1-o)*3,z,-PI/2,0,0,k*(1+.5*Math.exp(-Math.max(0,t-t0)*5)))}TL.visible=PB.visible=t<T2+1;
  if(t<T2)for(let i=0;i<2;i++)if(Math.random()<.5)pf('glow',['#8fe4ff','#c9b2ff'][i],rn(-5,5),rn(-1.5,.5),rn(-8,3),0,rn(.3,.9),0,rn(1.5,2.6),rn(.05,.14));
  /* sóng sáng khai mở võ đài */
  if(t>=T2&&introAt.s!==1){introAt.s=1;if(t<T2+.5){wave(0,.05,-1,'#ffffff',11,1.1,{flat:1});wave(0,.08,-1,'#7fd8ff',8,1.5,{flat:1});wave(0,1,-1,'#cfe8ff',6,.8);spray('star',['#ffffff','#8fe4ff','#ffd76a'],0,.6,-1,70,8,{l:1.6,s:1.2})}}if(t<T2)introAt.s=0;
  if(t>T2+.2&&t<T2+3)for(let i=0;i<(mob?1:3);i++){const a=rn(0,TAU),r=rn(4,7);pf('glow',['#ffd76a','#8fd0ff','#ffffff'][i%3],CO(a)*r,rn(-2,1),SI(a)*r,0,rn(1.5,4),0,rn(.6,1.2),rn(.1,.26))}
  /* xu cược bay vào hũ */
  const c=clamp((t-T3-2.95)/1.15,0,1);PT.coins(c,i=>[(i%2?1:-1)*1.75,1.15,.75],1);PT.gl.material.opacity=c*.6;PT.ls.visible=c>.6;return sc}
