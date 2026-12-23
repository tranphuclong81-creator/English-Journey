/* ================= Bảng câu hỏi, hũ cược, xu vàng ================= */
const oct=r=>M('oc'+r,()=>new T.OctahedronGeometry(r));
/* màn hình dọc thì bảng cao hơn và chữ to hơn để đọc được trên điện thoại */
const BW=7.8,TW=mob?1248:1560,TK=TW/1560;let BH=innerWidth<innerHeight?5.3:3.5;const VH=()=>Math.round(1560*BH/BW),TS=()=>BH>4?1.42:1;
function board3(){const TH=Math.round(TW*BH/BW),G=new T.Group(),D=new Cut('leather'),w=BW,h=BH,g='#f2c14e',Q={G};
  D.as('leather',rb(w+.72,h+.72,.26,.1),'#2b2262',0,0,-.17);for(const s of[-1,1]){D.as('metal',rb(w+.86,.13,.4,.05),g,0,s*(h/2+.33),-.1);D.as('metal',rb(.13,h+.72,.4,.05),g,s*(w/2+.33),0,-.1);D.as('metal',rb(w+.16,.05,.1,.02),'#ffe27a',0,s*(h/2+.05),.02);D.as('metal',rb(.05,h+.12,.1,.02),'#ffe27a',s*(w/2+.05),0,.02);
    for(const t of[-1,1]){D.as('metal',rb(.62,.62,.46,.1),g,s*(w/2+.33),t*(h/2+.33),-.1,0,0,PI/4);D.as('gem',oct(.24),s<0?'#4db2ff':'#ff6a55',s*(w/2+.33),t*(h/2+.33),.16,0,0,0,1,1,.6)}
    /* cánh vàng hai bên */
    for(let i=0;i<7;i++){const a=.95-i*.3,L=1.75-i*.17;D.as('metal',sph(.5,14,10),i%2?'#ffe27a':g,s*(w/2+.55+CO(a)*L*.47),h/2-.55+SI(a)*L*.5-i*.13,-.2-i*.014,0,0,s*a,L,.27,.1)}D.as('metal',cap(.09,1.3),g,s*(w/2+.62),h/2-.75,-.12,0,0,-s*.2);
    /* xích treo */
    for(let i=0;i<60;i++)D.as('metal',M('pkch',()=>new T.TorusGeometry(.115,.03,5,10)),g,s*(w/2-1.05),h/2+.5+i*.185,-.1,0,i%2?PI/2:0,0,.8,1,1)}
  /* huy hiệu trên đỉnh: hai thanh kiếm bắt chéo sau khiên */
  const shd=M('pkshd',()=>{const s=new T.Shape();s.moveTo(0,-.72);s.bezierCurveTo(-.5,-.42,-.66,0,-.62,.52);s.quadraticCurveTo(-.3,.5,0,.7);s.quadraticCurveTo(.3,.5,.62,.52);s.bezierCurveTo(.66,0,.5,-.42,0,-.72);const e=new T.ExtrudeGeometry(s,{depth:.1,bevelSize:.05,bevelThickness:.05,bevelSegments:3,curveSegments:14});return e});
  for(const s of[-1,1]){D.as('metal',rb(.13,1.7,.05,.02),'#e8edf8',s*.52,h/2+1.06,-.02,0,0,-s*.8);D.as('metal',rb(.44,.1,.1,.03),g,-s*.02-s*.1,h/2+.53,-.02,0,0,-s*.8);D.as('leather',cap(.05,.22),s<0?'#3f8ef0':'#f0503f',-s*.25,h/2+.39,-.02,0,0,-s*.8)}
  D.as('metal',shd,g,0,h/2+.78,.02);D.as('leather',shd,'#3a2f86',0,h/2+.78,.075,0,0,0,.84,.84,1);D.as('gem',oct(.2),'#fff3c0',0,h/2+.83,.26,0,0,0,1,1.35,.5);
  D.as('metal',rb(3.9,.62,.3,.12),g,0,-h/2-.36,0);D.as('leather',rb(3.7,.46,.3,.09),'#3a2f86',0,-h/2-.36,.03);
  const m=D.mesh(matP,true,false);G.add(m);
  const t=canvasTex(TW,TH,()=>{});t.anisotropy=8;const sc=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t}));sc.position.z=.03;G.add(sc);
  const pt=canvasTex(768,96,()=>{}),pl=new T.Mesh(new T.PlaneGeometry(3.6,.45),new T.MeshBasicMaterial({map:pt,transparent:true}));pl.position.set(0,-h/2-.36,.19);G.add(pl);
  /* vạch giờ: thu từ hai đầu vào giữa */
  const bar=new T.Mesh(new T.PlaneGeometry(w-.5,.1),new T.MeshBasicMaterial({color:GLD}));bar.position.set(0,-h/2+.13,.05);const bk=new T.Mesh(new T.PlaneGeometry(w-.5,.1),new T.MeshBasicMaterial({color:'#4a4192'}));bk.position.set(0,-h/2+.13,.045);G.add(bk,bar);
  const halo=new T.Mesh(new T.PlaneGeometry(17,10),glow({G:new T.Group()},0,0,0,1,'#6a7dff',.55).material);{const m=new T.MeshBasicMaterial({map:halo.material.map,transparent:true,opacity:.6,depthWrite:false,blending:T.AdditiveBlending});halo.material=m}halo.position.z=-.75;halo.renderOrder=1;G.add(halo);
  Object.assign(Q,{t,pt,bar,bk,halo,sc,
    plate(s){const c=pt.ctx;c.clearRect(0,0,768,96);fit(c,s,384,67,58,700,'#ffe9a8');pt.needsUpdate=true},
    time(u,hot){bar.visible=bk.visible=u>=0;if(u>=0){bar.scale.x=Math.max(.001,u);bar.material.color.set(hot?'#ff5a4a':GLD)}},
    bg(){const c=t.ctx,W=1560,H=VH();c.setTransform(TK,0,0,TK,0,0);const a=c.createLinearGradient(0,0,0,H);a.addColorStop(0,'#1d1a58');a.addColorStop(1,'#120f3a');c.fillStyle=a;c.fillRect(0,0,W,H);const v=c.createRadialGradient(W/2,H*.42,60,W/2,H*.42,860);v.addColorStop(0,'#4a43b0b0');v.addColorStop(1,'#4a43b000');c.fillStyle=v;c.fillRect(0,0,W,H);c.strokeStyle='#ffffff0d';c.lineWidth=3;for(let i=-1;i<17;i++)for(let j=-1;j<14;j++){const x=i*98+(j%2)*49,y=j*85;c.beginPath();for(let q=0;q<=6;q++){const r=q*PI/3+PI/6;c[q?'lineTo':'moveTo'](x+CO(r)*56,y+SI(r)*56)}c.stroke()}return c}});return Q}
/* chia dòng: trả về mảng dòng vừa bề ngang */
function wrapT(c,s,mw){const o=[];for(const p of String(s).split('\n')){let l='';for(const w of p.split(' ')){const n=l?l+' '+w:w;if(l&&c.measureText(n.replace(/[*_]{2}/g,'')).width>mw){o.push(l);l=w}else l=n}o.push(l)}return o}
/* chữ có **đậm vàng**: vẽ từng dòng căn giữa, tự thu nhỏ cho vừa khung */
function para(c,s,x,y,mw,mh,size,col='#ffffff',hi='#ffd76a',wt=700){let z=size,L;for(;;){c.font=wt+' '+z+'px '+F4;L=wrapT(c,s,mw);if(L.length*z*1.22<=mh||z<30)break;z-=3}c.textBaseline='alphabetic';c.textAlign='left';let on=false,yy=y-(L.length*z*1.22)/2+z*.92;for(const l of L){const P=l.split('**'),w=P.reduce((a,q)=>a+c.measureText(q).width,0);let xx=x-w/2;P.forEach((q,i)=>{if(i)on=!on;c.fillStyle=on?hi:col;c.fillText(q,xx,yy);xx+=c.measureText(q).width});yy+=z*1.22}return{z,n:L.length,h:L.length*z*1.22}}
/* ---- hũ cược: bát pha lê trên bệ, xu bay vào và bay ra ---- */
const NCO=mob?44:64;
function pot(){const G=new T.Group(),D=new Cut('leather'),g='#f2c14e';D.as('leather',rb(1.25,.2,1.25,.06),'#4a4190',0,.1,0);D.as('leather',lath('pkpt',[[.001,0],[.42,0],[.36,.08],[.24,.2],[.2,.42],[.24,.62],[.38,.72],[.001,.72]],30),'#e9e4f6',0,.2,0);for(const y of[.3,.86])D.as('metal',tor(.3,.035),g,0,y,0,PI/2);D.as('metal',lath('pkpb',[[.001,0],[.2,0],[.46,.12],[.66,.36],[.71,.56],[.74,.56],[.75,.6],[.68,.6],[.6,.38],[.42,.18],[.001,.08]],40),g,0,.9,0);for(let i=0;i<10;i++)D.as('gem',oct(.07),i%2?'#4db2ff':'#ff6a55',CO(i*TAU/10)*.68,1.3,SI(i*TAU/10)*.68,0,-i*TAU/10,0,.6,1.3,1);G.add(D.mesh(matP,true,true));
  const cg=M('pkco',()=>{const B=new Cut('metal');B.as('metal',cyl(.125,.125,.03,16),g,0,0,0,PI/2);B.as('metal',cyl(.095,.095,.04,14),'#ffe27a',0,0,0,PI/2);B.as('metal',box(.05,.11,.052),g,0,0,0);return B.mesh().geometry}),co=inst(cg,matP,NCO);co.castShadow=true;const H=[];for(let i=0;i<NCO;i++){const l=i/NCO,r=Math.sqrt(hs(i,51))*.5*(1-l*.5),a=hs(i,52)*TAU;H.push([CO(a)*r,1.24+l*.42*(1-r*.9),SI(a)*r,hs(i,53)*PI,hs(i,54)*TAU])}
  const lb=canvasTex(512,176,()=>{}),ls=new T.Sprite(new T.SpriteMaterial({map:lb,transparent:true,depthTest:false}));ls.scale.set(1.5,.515,1);ls.position.set(0,.5,.75);ls.renderOrder=6;G.add(ls);const gl=glow({G},0,1.5,0,3.4,'#ffc94a',.6);
  return{G,co,H,ls,gl,label(s){const c=lb.ctx;c.clearRect(0,0,512,176);c.lineJoin='round';c.font='800 122px '+F4;c.textAlign='center';c.lineWidth=26;c.strokeStyle='#3a1f08';c.strokeText(s,256,128);c.fillStyle='#ffdd66';c.fillText(s,256,128);lb.needsUpdate=true},
    /* k: 0 xu còn trong tay hai người, 1 đã nằm trong hũ; from(i): chỗ xuất phát */
    coins(k,from,o=1){if(!coinOn)k=0;for(let i=0;i<NCO;i++){const h=H[i],u=clamp((k*1.5-i/NCO*.5)/1,0,1),f=from(i),e=u*u*(3-2*u);if(u<=0||o<=0){set3(co,i,0,-50,0,0,0,0,0);continue}set3(co,i,lerp(f[0],G.position.x+h[0],e),lerp(f[1],G.position.y+h[1],e)+SI(u*PI)*(1.3+hs(i,55)*.9),lerp(f[2],G.position.z+h[2],e),h[3]*e+(1-e)*u*22,h[4]+u*9,0,o)}}}}
