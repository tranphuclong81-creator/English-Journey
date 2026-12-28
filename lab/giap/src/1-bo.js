/* ---------------- 12 bộ áo và 12 linh thú sau lưng ---------------- */
const GP={18:'chuot',19:'trau',9:'ho',20:'meo',8:'rong',21:'ran',22:'ngua',23:'de',24:'khi',25:'ga',26:'cho',27:'heo'};
const GPF={rong:['rong_than','rong_dau','rong_chan','rong_may'],ran:['ran_than','ran_dau','ran_co']};
const GZ=GIAP({T,env:()=>matP.envMap}),GH=()=>window.GIAP_HINH||{},gpL={};
/* tải một tệp hình, tải rồi thì thôi; lỗi mạng thì lần sau thử lại */
/* hình nằm trong ít gói (js/giap/*.js, gom bằng lab/giap/goi.py): web lớp chỉ chứa được 512 tệp */
const gpGoi=f=>f==='lan'||/^(nho|vua)_/.test(f)?'dao':f==='ongdia'||/^(de|khi)_/.test(f)?'dao-to':['rong-ran','chuot-trau','ho-meo','ngua-de','khi-ga','cho-heo'].find(g=>g.split('-').includes(/^(?:bo_|di_|dl_)?([a-z]+)/.exec(f)[1])),gpGL={},gpGT=g=>gpGL[g]||(gpGL[g]=new Promise((ok,no)=>{const s=document.createElement('script');s.src=C3D_BASE+'giap/'+g+'.js';s.onload=ok;s.onerror=()=>{s.remove();delete gpGL[g];no(Error('không tải được '+g))};document.head.append(s)}));
const gpT=f=>gpL[f]||(gpL[f]=GH()[f]?Promise.resolve(GH()[f]):gpGT(gpGoi(f)).then(()=>{if(!GH()[f])throw Error('thiếu hình '+f);return GH()[f]}).catch(e=>{delete gpL[f];throw e}));
const gpA=n=>Promise.all((GPF[n]||[n]).map(gpT)),gpCo=n=>(GPF[n]||[n]).every(f=>GH()[f]);
/* tên, màu áo khi đang tải, áo choàng, hào quang [vàng, màu phụ] */
const GS={
 chuot:{n:'Tý · Chuột Trạng Nguyên',top:'#2f62b8',pants:'#1c3a78',gl:'#93a3bf',cape:'#c4202c',aura:'#ffd36a',hq:'#ffcf5a',tp:2.0},
 trau:{n:'Sửu · Trâu Vàng Cổ Loa',top:'#4b393c',pants:'#2b2126',gl:'#2c2228',cape:'#8a1e24',aura:'#ffb35a',hq:'#ffb84a',tp:2.32},
 ho:{n:'Dần · Chúa Sơn Lâm',top:'#d8641a',pants:'#3a1c12',gl:'#f08a24',cape:'#8f1420',aura:'#ff9a3a',hq:'#ffb03a',tp:1.95},
 meo:{n:'Mão · Miêu Vương Tam Thể',top:'#fff0da',pants:'#f0893a',gl:'#fff6e8',cape:'#1f7f74',aura:'#a8ffb0',hq:'#ffd98a',tp:2.05},
 rong:{n:'Thìn · Rồng Thăng Long',top:'#c4161f',pants:'#7a0c16',gl:'#c4161f',cape:'#8f0f1a',aura:'#ff6a3a',hq:'#ffc53d',tp:2.4},
 ran:{n:'Tỵ · Mãng Xà Vương',top:'#1f8f4a',pants:'#0c4a2c',gl:'#1f8f4a',cape:'#0f4a34',aura:'#8fff7a',hq:'#d8f06a',tp:2.05},
 ngua:{n:'Ngọ · Ngựa Ô Truy Phong',top:'#2c2c38',pants:'#b81c26',gl:'#24242e',cape:'#e0481f',aura:'#ff7a3a',hq:'#ff9a3a',tp:2.2},
 de:{n:'Mùi · Dê Núi Tràng An',top:'#f6eedd',pants:'#3f6aa8',gl:'#f3ead8',cape:'#3f6fa8',aura:'#bfe6ff',hq:'#cfe6ff',tp:2.0},
 khi:{n:'Thân · Hầu Vương Sơn Trà',top:'#8a2430',pants:'#3c424e',gl:'#2a2c34',cape:'#2f7a54',aura:'#ffb0c8',hq:'#ffc53d',tp:1.98},
 ga:{n:'Dậu · Kê Vương Gọi Nắng',top:'#c4281a',pants:'#8a1412',gl:'#ffb52e',cape:'#1f5a6a',aura:'#ffd23a',hq:'#ffd23a',tp:2.05},
 cho:{n:'Tuất · Linh Khuyển Phú Quốc',top:'#b3621f',pants:'#54281a',gl:'#e0a050',cape:'#b01e28',aura:'#ffc87a',hq:'#ffc870',tp:2.1},
 heo:{n:'Hợi · Kim Trư Đông Hồ',top:'#f0707c',pants:'#b0283c',gl:'#ff9d9a',cape:'#d8324a',aura:'#ffb6c4',hq:'#ffd76a',tp:1.95}};
/* gắn mảnh áo vào nhóm, chưa tải xong thì gắn sau */
const gpG=(n,g,part,f)=>{const on=q=>{const m=GZ.make(q[part]).m;m.castShadow=true;if(f)f(m);g.add(m)},q=GH()['bo_'+n];if(q)on(q);else gpT('bo_'+n).then(on).catch(()=>0)};
for(const id in GP){const n=GP[id],s=GS[n],i=SK.findIndex(k=>k.id===+id);delete ANIM[id];
 SK[i]={id:+id,tp:s.tp,n:s.n,top:s.top,pants:s.pants,shoe:s.pants,ty:'velvet',gl:s.gl,gm:'velvet',cov:1,aura:s.aura,cape:[s.cape,'#f2c14e'],gp:n,
  xb({bodyG}){gpG(n,bodyG,'ao')},xm(t,k,b,g){gpG(n,g,t==='a'?'tay':'ung',m=>{m.scale.x=k})},xh({head,y}){gpG(n,head,'mu',m=>{m.position.y=y})}}}
/* hào quang mặt trống đồng: ngôi sao 14 cánh, chim Lạc bay ngược chiều kim đồng hồ */
const gpHQ=()=>tx9('gphq',512,512,(x,w)=>{x.translate(256,256);x.strokeStyle=x.fillStyle='#fff';const V=(r,l,a=1)=>{x.globalAlpha=a;x.lineWidth=l;x.beginPath();x.arc(0,0,r,0,7);x.stroke()};
 x.globalAlpha=.95;x.beginPath();for(let i=0;i<28;i++){const a=i/28*TAU,r=i%2?26:78;x.lineTo(SI(a)*r,-CO(a)*r)}x.closePath();x.fill();for(let i=0;i<14;i++){x.save();x.rotate((i+.5)/14*TAU);x.lineWidth=3;x.globalAlpha=.7;for(const q of[56,66,76]){x.beginPath();x.moveTo(-7,-q);x.lineTo(0,-q+9);x.lineTo(7,-q);x.stroke()}x.restore()}
 V(88,5);V(98,2);for(let i=0;i<36;i++){const a=i/36*TAU;x.globalAlpha=.85;x.beginPath();x.arc(SI(a)*110,CO(a)*110,5.5,0,7);x.lineWidth=2.6;x.stroke();x.beginPath();x.arc(SI(a)*110,CO(a)*110,1.8,0,7);x.fill()}V(122,3);V(130,2);
 for(let i=0;i<12;i++){x.save();x.rotate(i/12*TAU);x.translate(0,-160);x.globalAlpha=.95;x.beginPath();/* chim Lạc */x.moveTo(-38,2);x.lineTo(-14,-5);x.quadraticCurveTo(-8,-13,0,-8);x.lineTo(8,-26);x.quadraticCurveTo(14,-8,10,-4);x.lineTo(36,-9);x.lineTo(20,2);x.lineTo(38,9);x.lineTo(8,6);x.quadraticCurveTo(-4,12,-13,2);x.closePath();x.fill();x.restore()}
 V(190,3);V(198,5);for(let i=0;i<60;i++){x.save();x.rotate(i/60*TAU);x.globalAlpha=.85;x.beginPath();x.moveTo(-8,-206);x.lineTo(0,-222);x.lineTo(8,-206);x.closePath();x.fill();x.restore()}V(230,3);V(240,7);V(250,2)});
const gr3=(b,x=0,y=0,z=0)=>{if(b)b.rotation.set(x,y,z)};
/* nhịp sống của từng con: b xương, t giờ, k mức ra chiêu 0..1 */
const GCD={
 chuot(b,t,k){gr3(b.dau,SI(t*1.3)*.05-.2*k,SI(t*.7)*.16,SI(t*.9)*.05);gr3(b.taiP,0,SI(t*3.1)*.12);gr3(b.taiT,0,-SI(t*3.1+.5)*.12);gr3(b.tayP,-.5*k+SI(t*1.3)*.04,0,-.12*k);gr3(b.tayT,SI(t*1.3+1)*.05-.3*k);gr3(b.duoi,0,SI(t*1.2)*.16,0);gr3(b.duoi2,0,SI(t*1.2-.8)*.2,SI(t*1.1)*.1);gr3(b.lua,0,0,SI(t*1.1)*.05)},
 trau(b,t,k){gr3(b.co,SI(t*.9)*.03);gr3(b.dau,.06+SI(t*.9)*.05-.3*k+SI(t*14)*.05*k,SI(t*.5)*.14,SI(t*.6)*.04);gr3(b.ham,.04+.05*SI(t*2)+.3*k);gr3(b.duoi,0,SI(t*1.8)*.35)},
 ho(b,t,k){gr3(b.co,SI(t*.9)*.03);gr3(b.dau,SI(t*1.1)*.05-.28*k,SI(t*.6)*.18,SI(t*.8)*.04);gr3(b.ham,.06+.07*SI(t*1.1)+.38*k);gr3(b.duoi,0,SI(t*1.4)*.3);gr3(b.duoi2,0,SI(t*1.4-.9)*.4,SI(t*1.1)*.12)},
 meo(b,t,k){gr3(b.dau,SI(t*1.0)*.04-.12*k,SI(t*.6)*.2,SI(t*.8)*.09);gr3(b.ham,.02+.35*k);gr3(b.duoi,0,SI(t*1.1)*.12);gr3(b.duoi2,SI(t*1.1-.6)*.1,0,SI(t*1.1-.6)*.24);gr3(b.chanP,-.5*Math.max(0,SI(t*1.7))*(1-k)-1.1*k);gr3(b.ca,0,SI(t*3)*.05,SI(t*2.2)*.05)},
 ngua(b,t,k){gr3(b.than,SI(t*1.2)*.03-.12*k);gr3(b.co,SI(t*1.2)*.04);gr3(b.dau,SI(t*1.2+.6)*.07-.15*k,SI(t*.7)*.1);gr3(b.chanP,SI(t*2.6)*.18-.3*k*SI(t*9));gr3(b.chanT,SI(t*2.6+1.6)*.18+.3*k*SI(t*9));gr3(b.duoi,SI(t*1.3)*.1,SI(t*1.6)*.25)},
 de(b,t,k){gr3(b.co,SI(t*.9)*.03);gr3(b.dau,SI(t*1.0)*.05+.35*k*SI(t*6),SI(t*.55)*.2,SI(t*.8)*.05);gr3(b.ham,.03+.08*Math.max(0,SI(t*4))*(SI(t*.7)>0?1:0)+.25*k);gr3(b.duoi,0,SI(t*5)*.3)},
 khi(b,t,k){gr3(b.than,0,0,SI(t*.9)*.03);gr3(b.dau,SI(t*1.3)*.05-.12*k,SI(t*.7)*.2,SI(t*1.1)*.09);gr3(b.tayP,-.35*k+SI(t*1.3)*.05,0,SI(t*.9)*.05);gr3(b.tayT,SI(t*1.1)*.06-1.2*k*wave(t,7));gr3(b.duoi,SI(t*1.1)*.08,0,SI(t*1.1)*.14);gr3(b.duoi2,SI(t*1.1-.8)*.12,0,SI(t*1.1-.8)*.22);gr3(b.dao,0,SI(t*.9)*.2,SI(t*1.3)*.08)},
 ga(b,t,k){gr3(b.co,SI(t*1.2)*.04-.22*k);gr3(b.dau,SI(t*1.2+.4)*.05-.25*k,SI(t*.8)*.2);gr3(b.ham,.04+.45*k);const f=SI(t*1.5)*.07+SI(t*13)*.28*k;gr3(b.canhP,0,0,f+.1*k);gr3(b.canhT,0,0,-f-.1*k);gr3(b.duoi,SI(t*1.1)*.05,SI(t*.9)*.06)},
 cho(b,t,k){gr3(b.co,SI(t*.9)*.03-.1*k);gr3(b.dau,SI(t*1.2)*.05-.34*k,SI(t*.6)*.2,SI(t*.9)*.07);gr3(b.ham,.05+.08*wave(t,5)+.3*k);gr3(b.duoi,0,SI(t*6)*.28)},
 heo(b,t,k){gr3(b.dau,SI(t*1.2)*.05-.16*k,SI(t*.6)*.14,SI(t*.9)*.05);gr3(b.taiP,SI(t*2.3)*.14,0,SI(t*2.3)*.08);gr3(b.taiT,SI(t*2.3+.7)*.14,0,-SI(t*2.3)*.08);gr3(b.ham,.03+.05*SI(t*3)+.28*k);gr3(b.duoi,0,SI(t*4)*.3);for(const[n,o]of[['con1',0],['con2',1.7]])if(b[n]){b[n].position.y=(b[n].p0||0).y+abs(SI(t*4.2+o))*.16;gr3(b[n],0,SI(t*1.3+o)*.3,SI(t*8.4+o)*.07)}}};
/* rồng: thân uốn quanh mây; rắn: cuộn ba vòng rồi vươn đầu. Trả về nhóm và hàm cho nó cựa mình */
const gpRod=(than,L,P,up)=>{const r=GZ.rod(than,L),c=GZ.line(P),n=GZ.NP,A=[],U=[],t=V9(0,0,0);for(let i=0;i<n;i++){const k=clamp((i-1)/(n-3),0,1),p=V9(0,0,0),u=V9(0,0,0);c.at(k,p);if(i===0||i===n-1){c.c.getTangentAt(k,t);p.addScaledVector(t,(i?1:-1)*c.K/(n-3))}c.c.getTangentAt(k,t);up(k,p,u);u.addScaledVector(t,-u.dot(t)).normalize();A.push(p);U.push(u)}return{r,A,U,L}};
const gpRong=()=>{const g=new T.Group(),H=GH(),o=gpRod(H.rong_than,12,[[.15,3.05,.35],[.1,3.2,-.15],[.75,3.15,-.6],[1.55,2.45,-.75],[1.15,1.5,-.6],[0,1.2,-.8],[-1.15,1.45,-.9],[-1.9,.95,-.75],[-1.3,.35,-.35],[0,.4,-.95],[1.35,.45,-1.0],[2.15,1.1,-1.15],[2.35,2.2,-1.25],[2.05,2.75,-1.3]],(k,p,u)=>u.set(p.x*.35,.55+(p.y-1.9)*.35,0));g.add(o.r.m);const d=GZ.make(H.rong_dau);d.m.scale.setScalar(.95);g.add(d.m,GZ.make(H.rong_may).m);const C=[[.2,1],[.2,-1],[.56,1],[.56,-1]].map(([k,s])=>{const e=new T.Group(),f=GZ.make(H.rong_chan).m;f.position.set(s*.22,-.05,0);f.scale.set(s*.95,.95,.95);e.add(f);g.add(e);return[k,s,e,f]});
 const w=(k,t)=>SI(t*1.5-k*8);return{g,run(t,k){o.r.u.rP.value.forEach((p,i)=>{const q=i/GZ.NP,a=.05+.11*q;p.copy(o.A[i]);p.x+=w(q,t)*a;p.y+=SI(t*1.2-q*7+1)*a*.8;p.z+=CO(t*1.3-q*6)*a*.6});o.r.u.rU.value.forEach((u,i)=>u.copy(o.U[i]));const h=o.r.u.rP.value[1];d.m.position.set(h.x-.02,h.y+.03,h.z-.05);d.m.rotation.set(.12+SI(t*1.1)*.05-.2*k,-.12+SI(t*.7)*.16,SI(t*.9)*.05);gr3(d.b.ham,.02+.06*SI(t*1.6)+.3*k);for(const[q,s,e,f]of C){o.r.at(q,e);f.rotation.x=SI(t*1.7+q*9+s)*.16}}}};
const gpRan=()=>{const g=new T.Group(),H=GH(),P=[[0,3.12,.5],[0,3.25,.1],[0,2.75,-.2],[0,2.05,-.35],[.12,1.45,-.65],[.7,1.05,-1.05]];for(let i=0;i<13;i++){const a=.9+i*.72,R=1.05+i*.045;P.push([CO(a)*R*1.12,.92-i*.052,-.5-SI(a)*R*.95])}P.push([1.9,.45,.5],[2.2,.75,.55]);const o=gpRod(H.ran_than,11,P,(k,p,u)=>{const q=Math.min(1,k*4.2);if(k<.02)u.set(0,1,-.2);else u.set(0,q,-(1-q)*1.2+.0001)});g.add(o.r.m);const d=GZ.make(H.ran_dau);d.m.scale.setScalar(1.12);g.add(d.m,GZ.make(H.ran_co).m);
 return{g,run(t,k){const sx=SI(t*.8)*.22,sz=SI(t*1.3)*.1+k*.45*wave(t,8);o.r.u.rP.value.forEach((p,i)=>{const q=clamp(1-(i-1)/8,0,1),e=q*q*(3-2*q);p.copy(o.A[i]);p.x+=sx*e;p.z+=sz*e;p.y+=SI(t*1.3)*.05*e+k*.25*e;if(i>9){const s=1+.012*SI(t*1.5-i*.6);p.x*=s;p.z=(p.z+.5)*s-.5}});o.r.u.rU.value.forEach((u,i)=>u.copy(o.U[i]));const h=o.r.u.rP.value[1];d.m.position.set(h.x,h.y+.02,h.z-.08);d.m.rotation.set(.1+SI(t*1.3+.5)*.05-.1*k,sx*.9+SI(t*.6)*.12,SI(t*.9)*.05);gr3(d.b.ham,.05*SI(t*1.3)+.22*k);const l=Math.pow(Math.max(0,SI(t*1.1)),3)+k;if(d.b.luoi){d.b.luoi.scale.z=.35+.75*Math.min(1,l);gr3(d.b.luoi,SI(t*17)*.12*Math.min(1,l))}}}};
/* dựng một con thú sống động theo tên */
const gpThu=n=>{if(n==='rong')return gpRong();if(n==='ran')return gpRan();const q=GZ.make(GH()[n]),g=new T.Group(),f=GCD[n];g.add(q.m);return{g,b:q.b,m:q.m,run(t,k){if(q.b.than)q.b.than.scale.setScalar(1+.012*SI(t*1.7));f(q.b,t,k)}}};
/* hạt bay quanh mỗi con */
const GHT={chuot:['gold',['#ffd23a','#fff0a0']],trau:['leaf',['#ffd23a','#c8e06a']],ho:['leaf',['#ff9a2e','#c8e06a']],meo:['drop',['#8fdcff','#ffffff']],rong:['flame',['#ff7a2e','#ffd23a']],ran:['leaf',['#8fff7a','#d8f06a']],ngua:['flame',['#ff5a1e','#ffb52e']],de:['snow',['#ffffff','#cfe6ff']],khi:['leaf',['#ff8fb8','#ffd0de']],ga:['feather',['#ffb52e','#ff6a3a','#8ff0c0']],cho:['star',['#ffd23a','#fff0c0']],heo:['heart',['#ff8fa8','#ffd23a']]};
/* Linh thú luôn ở SAU LƯNG avatar (theo hướng avatar quay), camera ở góc nào cũng vậy.
   Camera đứng phía sau thì linh thú nép sang một bên và nhỏ bớt, để không che avatar. GW: nửa bề ngang của từng con. */
const GW={chuot:1.05,trau:1.3,ho:.95,meo:1.05,rong:1.75,ran:1.55,ngua:1.0,de:1.15,khi:1.4,ga:1.55,cho:.95,heo:1.15},goc=x=>Math.atan2(SI(x),CO(x)),dong=()=>{let n=0;for(const b of actors)if(!b.stat&&!gone(b))n++;return n>=9};
const gpSIG=n=>F=>{const s=GS[n],a=F.a,D=F.addO(new T.Group()),W=new T.Group(),H=F.addO(new T.Group());D.add(W);
 const hq=F.add(pl(1,1),new T.MeshBasicMaterial({map:gpHQ(),color:s.hq,transparent:true,opacity:.8,depthWrite:false,side:T.DoubleSide}),H),gl=new T.Sprite(new T.SpriteMaterial({map:glowTex(),color:s.aura,transparent:true,opacity:.55,depthWrite:false})),gd=flat9(F.add(pl(1,1),new T.MeshBasicMaterial({map:gpHQ(),color:s.hq,transparent:true,opacity:.55,depthWrite:false})),.025);hq.renderOrder=-4;gl.renderOrder=-5;gd.renderOrder=-3;H.add(gl);
 let B=null,bong=null,ln=0,th=null,rd=0,be=1,yw=0,co9=1;const rg=ring9(F,s.hq,2);const put9=()=>{if(a.fx!==F&&a.fx)return;B=gpThu(n);bong=null;W.add(B.g)};/* chưa hiện ra thì chưa tải: lớp đông, máy yếu đỡ phải tải đủ 12 con */let xin=0;if(gpCo(n)){xin=1;put9()}
 return(t,dt,k)=>{if(!xin){xin=1;gpA(n).then(put9).catch(()=>{setTimeout(()=>xin=0,4000)})}const u=su(F),on=u>=0,sh=on?ez(sg(u,.04,.2))*(1-ez(sg(u,.86,1))):0,w=a.walk>.3&&!on,q=F.g.scale.x||1,k6=Math.min(1,dt*6);ln+=((w?1:0)-ln)*k6;
  /* c: camera ở sau lưng tới đâu (1 là ngay sau, -1 là ngay trước mặt); e: lệch sang bên nào */
  const ux=cam.position.x-a.x,uz=cam.position.z-a.z,ul=Math.hypot(ux,uz)||1,cx=ux/ul,cz=uz/ul,bx=-SI(a.ry),bz=-CO(a.ry),c=cx*bx+cz*bz,e=cx*bz-cz*bx,sau=ez(sg(c,.02,.55)),doc=cam.aspect<.8;
  const c9=1-sau*(doc?.46:.32)*(1-ln*.6);co9+=(c9-co9)*k6;const hw=GW[n]*1.12*co9*(1+.28*sh),b=Math.max((a.stat?1.6:1.95)*(1-.36*sau)+.35*sh,(a.stat?.7:.85)/q),N=hw+.4/q;
  if(e*be>.3||c<0&&e*be>0)be=-be;let y=0;if(c>0){y=(be*N+e*b)/Math.max(.25,c);y=(be>0?clamp(y,0,N):clamp(y,-N,0))*ez(sg(c,0,.3))}
  /* e>0: camera lệch về phía (bz,-bx); y đo theo đúng trục đó */
  const X=bx*b+bz*y,Z=bz*b-bx*y,ta=Math.atan2(X,Z),tr=Math.hypot(X,Z),lg=Math.atan2(bx,bz);if(th==null){th=ta;rd=tr;yw=Math.atan2(cx,cz)}th+=goc(ta-th)*Math.min(1,dt*(w?10:7));rd+=(tr-rd)*Math.min(1,dt*8);{const l=goc(th-lg);if(abs(l)>1.25)th=lg+Math.sign(l)*1.25}
  D.position.set(SI(th)*rd,0,CO(th)*rd);yw+=goc((w?a.ry:Math.atan2(cx,cz))-yw)*Math.min(1,dt*7);
  W.rotation.y=yw;W.scale.setScalar(1.12*co9*(1+.28*sh));W.position.y=(w?abs(SI(t*5))*.12:0)+EN(sg(u,.05,.45))*.5*(on?1:0);if(B){B.run(t,sh);const bg=a===me||!dong();if(bg!==bong){bong=bg;B.g.traverse(m=>{if(m.isMesh)m.castShadow=bg})}}
  /* hào quang đứng xa hơn cả linh thú lẫn avatar, nên không phủ màu lên ai */
  const xa=Math.max(.42,D.position.x*cx+D.position.z*cz+.6);H.position.set(D.position.x-cx*xa,0,D.position.z-cz*xa);H.rotation.y=Math.atan2(cx,cz);
  hq.visible=gl.visible=ln<.9;hq.position.set(0,2.15*co9+.2*sh,0);hq.scale.setScalar((4.5+.12*SI(t*1.3))*co9*(1+.32*sh)*(1-ln*.6));hq.rotation.z=t*.09;hq.material.opacity=(.62+.2*sh)*(1-ln);gl.position.set(0,2.1*co9,-.15);gl.scale.setScalar((6.6+.3*SI(t*1.7))*co9*(1+.3*sh));gl.material.opacity=(.5+.2*sh)*(1-ln);
  gd.scale.setScalar((3.3+.1*SI(t*1.5))*(1+.5*sh));gd.rotation.z=-t*.12;gd.material.opacity=.5+.25*sh;rg(t,.7,on?3.4:0);
  const h=GHT[n];F.em(dt,on?26:5,()=>{const b=rnd(0,TAU),R=rnd(.6,1.9)*co9;F.p(h[0],PK(h[1]),D.position.x*.7+CO(b)*R,rnd(.1,on?2.6:1.2),D.position.z*.7+SI(b)*R,rnd(-.2,.2),rnd(.25,on?1.6:.7),rnd(-.2,.2),rnd(1,1.9),rnd(.09,.2))})}};
for(const id in GP)SIG10[id]=gpSIG(GP[id]);
SIG.GP={tai:gpT,id:GP,s:GS,cho:id=>GP[id]&&!GH()['bo_'+GP[id]]?gpT('bo_'+GP[id]):null,can:gpA,thu:gpThu,Z:GZ,H:GH,hq:gpHQ};
