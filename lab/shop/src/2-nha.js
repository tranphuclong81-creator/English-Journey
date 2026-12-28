/* ================= Dựng nhà ================= */
const marble=(base,vein,inlay)=>{const t=canvasTex(1024,1024,x=>{x.fillStyle=base;x.fillRect(0,0,1024,1024);const N=4,s=1024/N;for(let i=0;i<N;i++)for(let j=0;j<N;j++){x.save();x.beginPath();x.rect(i*s,j*s,s,s);x.clip();x.fillStyle=mx3(base,(i+j)%2?'#ffffff':vein,(i+j)%2?.34:.12);x.fillRect(i*s,j*s,s,s);for(let k=0;k<5;k++){x.strokeStyle=vein;x.globalAlpha=.1+hs(i,j,k)*.2;x.lineWidth=1+hs(k,i,j)*3;x.beginPath();let a=i*s+hs(i,k,j)*s,b=j*s;x.moveTo(a,b);for(let q=1;q<7;q++){a+=(hs(i+q,j,k)-.42)*90;b+=s/6;x.lineTo(a,b)}x.stroke()}x.globalAlpha=1;x.restore();x.strokeStyle=inlay;x.lineWidth=3;x.strokeRect(i*s,j*s,s,s);x.fillStyle=inlay;x.save();x.translate(i*s,j*s);x.rotate(PI/4);x.fillRect(-13,-13,26,26);x.restore()}});t.wrapS=t.wrapT=T.RepeatWrapping;return t};
const floor=(G,t,w,d,x,z,rep,o={})=>{const u=t;u.repeat.set(w/rep,d/rep);const m=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshStandardMaterial({map:u,color:o.c||'#d3c8b8',roughness:o.r==null?.3:o.r,metalness:0,envMap:matP.envMap,envMapIntensity:o.e==null?.42:o.e}));m.rotation.x=-PI/2;m.position.set(x,0,z);m.receiveShadow=true;G.g.add(m);return m};
/* thảm: viền vàng hai bên */
const rug=(D,w,l,x,z,c)=>{D.as('velvet',box(w,.03,l),c,x,.015,z);for(const s of[-1,1]){if(w<=l)D.as('metal',box(.07,.036,l-.1),GOLD,x+s*(w/2-.17),.018,z);else D.as('metal',box(w-.1,.036,.07),GOLD,x,.018,z+s*(l/2-.17))}};
const KH={n:['#a3182c','#fff1cf','SKIN','Trang phục'],w:['#5a2fb8','#f3eaff','SKILL','Chiêu chọc bạn'],e:['#1f7a46','#eafff0','ANIMAL','Thú cưng']};

/* mỗi gian một bộ đồ nghề, dựng xong gộp lại còn vài lần vẽ */
const kit=G=>{const q={D:new Cut('leather'),B:new Build(),L:new Build(),A:new Quads(),H:new Quads(),W:new Quads(),end(){const add=(m,r)=>{if(r)m.renderOrder=r;G.g.add(m)};if(q.B.p.length)add(q.B.mesh(matS,false,true));if(q.D.p.length)add(q.D.mesh(matP,false,true));if(q.L.p.length)add(q.L.mesh(matG,false,false));if(q.W.p.length)add(q.W.mesh(mWall));if(q.H.p.length)add(q.H.mesh(mSh),1);if(q.A.p.length)add(q.A.mesh(mAdd),3)}};return q};
const spot=(q,x,y,z,r,c)=>q.A.add(x,y,z,r*2,r*2,0,-PI/2,FU(0),c),blob=(q,x,y,z,r)=>q.H.add(x,y,z,r*2,r*2,0,-PI/2,FU(1),'#fff');
const pic=(G,w,h,W,H,f,x,y,z,ry=0,rx=0,o={})=>{const m=new T.Mesh(o.g||new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:canvasTex(W,H,f),transparent:!!o.t,depthWrite:!o.t}));m.position.set(x,y,z);m.rotation.set(rx,ry,0,'YXZ');if(o.t)m.renderOrder=1;G.g.add(m);return m};

/* ---- sảnh ---- */
function hallA(){const q=kit(GA),{D,B,L}=q,wall='#fff2dd',white='#fffaf0';
  floor(GA,marble('#f3e6d2','#b99a78','#d9a83f'),AX*2,AZ,0,AZ/2,8);
  B.add(archG('n',AX,AH,NO,2.6,2.0,.5),wall,0,0,0);D.as('metal',bandG('n',NO,2.6,2.0,.3,.66),GOLD,0,0,0);
  for(const s of[-1,1]){B.add(archG('s',AZ/2,AH,WO,2.8,1.8,.5),wall,s*AX,0,WZ,0,PI/2,0);D.as('metal',bandG('s',WO,2.8,1.8,.26,.66),GOLD,s*AX,0,WZ,0,PI/2,0)}
  B.add(box(AX*2,AH,.3),wall,0,AH/2,AZ+.15);
  /* chân tường, phào và dải đèn hắt trần */
  const bar=(x,z,w,d,y,h,c,t)=>t?D.as(t,box(w,h,d),c,x,y,z):B.add(box(w,h,d),c,x,y,z);
  for(const s of[-1,1]){bar(s*(NO+AX+.3)/2,.3,AX-NO-.3,.14,.5,1,'#e9d2b0');bar(s*(NO+AX+.3)/2,.33,AX-NO-.3,.12,1.02,.07,GOLD,'metal');
    for(const k of[-1,1]){const z=WZ+k*(WO+.26+(AZ/2))/2,w=AZ/2-WO-.26;bar(s*(AX-.3),z,.14,w,.5,1,'#e9d2b0');bar(s*(AX-.33),z,.12,w,1.02,.07,GOLD,'metal')}
    bar(s*(AX-.42),AZ/2,.36,AZ,AH-.42,.34,white);bar(s*(AX-.62),AZ/2,.05,AZ,AH-.42,.12,GOLD,'metal');L.add(box(.1,.05,AZ-1),'#fff0c8',s*(AX-.42),AH-.22,AZ/2)}
  for(const z of[.42,AZ-.2]){bar(0,z,AX*2,.36,AH-.42,.34,white);bar(0,z+(z<1?.2:-.2),AX*2,.05,AH-.42,.12,GOLD,'metal');L.add(box(AX*2-1,.05,.1),'#fff0c8',0,AH-.22,z)}
  /* khung vàng trên tường */{const fr=(x,y,w,h)=>{for(const k of[-1,1]){D.as('metal',box(w,.05,.04),GOLD,x,y+k*h/2,.27);D.as('metal',box(.05,h+.05,.04),GOLD,x+k*w/2,y,.27)}};for(const s of[-1,1])for(const[k,w,h]of[[0,2.5,4.7],[1,2.1,4.3]])fr(s*9.2,3.85,w,h)}
  /* trần có giếng trời tròn */
  B.add(box(AX*2,.12,AZ),'#fff6e6',0,AH+.06,AZ/2);pic(GA,0,0,512,512,c=>{const g=c.createRadialGradient(256,256,20,256,256,256);g.addColorStop(0,'#fffdf2');g.addColorStop(.55,'#cfeeff');g.addColorStop(1,'#8fd0f5');c.fillStyle=g;c.fillRect(0,0,512,512);c.fillStyle='#ffffffcc';for(let i=0;i<9;i++){const x=80+hs(i)*350,y=80+hs(i,2)*350;for(let j=0;j<5;j++){c.beginPath();c.arc(x+j*20-40,y+hs(i,j)*12,16+hs(j,i)*14,0,7);c.fill()}}c.strokeStyle='#e8b84a';c.lineWidth=9;for(let i=0;i<8;i++){c.beginPath();c.moveTo(256,256);c.lineTo(256+CO(i*PI/4)*260,256+SI(i*PI/4)*260);c.stroke()}for(const r of[90,180]){c.beginPath();c.arc(256,256,r,0,7);c.stroke()}},0,AH-.02,WZ,0,PI/2,{g:new T.CircleGeometry(4.3,48)});
  D.as('metal',tor(4.35,.12),GOLD,0,AH-.05,WZ,PI/2);D.as('leather',M('rgA',()=>new T.TorusGeometry(4.72,.2,8,56)),white,0,AH-.05,WZ,PI/2);for(let i=0;i<28;i++){const a=i/28*TAU;L.add(sph(.07,8,6),'#fff2c4',CO(a)*4.72,AH-.24,WZ+SI(a)*4.72)}
  lamp(D,L,0,6.35,WZ,1.45,AH);q.A.add(0,6.5,WZ,5.4,5.4,0,0,FU(0),'#4a3a20');
  /* cột */
  for(const s of[-1,1]){col(D,s*7.35,.95,AH-.6,.36);col(D,s*11.05,.95,AH-.6,.36);for(const k of[-1,1])col(D,s*(AX-.95),WZ+k*(WO+1.25),AH-.6,.36);col(D,s*4.2,AZ-.7,AH-.6,.32);col(D,s*(AX-.95),AZ-.8,AH-.6,.36);for(const[x,z]of[[7.35,.95],[11.05,.95],[AX-.95,WZ-WO-1.25],[AX-.95,WZ+WO+1.25],[AX-.95,AZ-.8]]){round.push([s*x,z,.5]);blob(q,s*x,.012,z,.95)}round.push([s*4.2,AZ-.7,.44])}
  /* ba tấm thảm dẫn đường, mỗi gian một màu */
  rug(D,4.4,WZ-2.1,0,(WZ-2.1)/2,KH.n[0]);for(const s of[-1,1])rug(D,AX-2.2,3.6,s*(AX+2.2)/2,WZ,s<0?KH.w[0]:KH.e[0]);rug(D,3.2,4.5,0,AZ-3.4,'#c99a4a');
  pic(GA,0,0,768,768,c=>{const o=384,ring=(r,w,s)=>{c.lineWidth=w;c.strokeStyle=s;c.beginPath();c.arc(o,o,r,0,7);c.stroke()};c.fillStyle='#fbf0dc';c.beginPath();c.arc(o,o,380,0,7);c.fill();for(let k=0;k<2;k++)for(let i=0;i<16;i++){const a=(i+(k?0:.5))*TAU/16,r=k?330:290;c.fillStyle=k?i%2?'#a3182c':'#e0a83a':'#6a4a2a';c.beginPath();c.moveTo(o+SI(a)*r,o-CO(a)*r);c.lineTo(o+SI(a+.17)*150,o-CO(a+.17)*150);c.lineTo(o+SI(a-.17)*150,o-CO(a-.17)*150);c.fill()}ring(366,20,'#d9a83f');ring(344,5,'#8a5a1a');ring(150,16,'#d9a83f')},0,.034,WZ,0,-PI/2,{g:new T.CircleGeometry(3.05,56),t:1});
  /* bục xoay giữa sảnh */
  D.as('leather',lath('fb',[[.001,0],[1.72,0],[1.72,.16],[1.5,.2],[1.5,.4],[1.36,.46],[.001,.46]],56),CREAM,0,0,WZ);D.as('metal',tor(1.72,.045),GOLD,0,.17,WZ,PI/2);D.as('metal',tor(1.5,.035),GOLD,0,.4,WZ,PI/2);for(let i=0;i<30;i++){const a=i/30*TAU;L.add(sph(.035,8,6),'#fff2c4',CO(a)*1.6,.21,WZ+SI(a)*1.6)}D.as('velvet',cyl(1.3,1.3,.03,48),KH.n[0],0,.47,WZ);round.push([0,WZ,1.78]);blob(q,0,.04,WZ,2.6);
  /* bảng tên ba gian: trên vòm và bảng treo chỉ đường nhìn thấy ngay từ cửa */
  const big=(k,w,h,x,y,z,ry)=>{sgn(GA,w,h,KH[k][2],KH[k][3],KH[k][0],KH[k][1],x,y,z,ry,{ls:.12,px:150})};
  big('n',7.2,1.5,0,5.8,.34,0);D.as('metal',rb(7.4,1.7,.12,.05),GOLD,0,5.8,.26);
  for(const s of[-1,1]){const k=s<0?'w':'e';big(k,5.6,1.5,s*(AX-.34),5.95,WZ,-s*PI/2);D.as('metal',rb(.12,1.7,5.8,.05),GOLD,s*(AX-.26),5.95,WZ);
    /* treo */const x=s*8.4,z=3.1;D.as('metal',rb(4.4,1.26,.1,.05),GOLD,x,3.55,z);sgn(GA,4.16,1.02,s<0?'← '+KH.w[2]:KH.e[2]+' →','',KH[k][0],KH[k][1],x,3.55,z+.058,0,{ls:.06,px:170});for(const j of[-1,1])D.as('metal',cyl(.022,.022,AH-4.15,8),GOLD,x+j*1.8,(AH+4.15)/2,z)
    /* chữ trên thảm */;sgn(GA,3,.9,s<0?'← Skill':'Animal →','',KH[k][0],KH[k][1],s*6.6,.042,WZ+.1,0,{rx:-PI/2,pl:1,px:130})}
  sgn(GA,2.1,.8,'↑ Skin','',KH.n[0],KH.n[1],0,.042,5.35,0,{rx:-PI/2,pl:1,px:130});
  /* dây nhung hai bên lối vào gian Skin, chậu cây, ghế tròn */
  for(const s of[-1,1]){rope(D,[[s*2.75,.9],[s*2.75,2.6],[s*3.5,4.1]]);plant(D,s*9.2,1.25,1.25);round.push([s*9.2,1.25,.5]);blob(q,s*9.2,.014,1.25,.8);plant(D,s*8.2,AZ-1,1.35);round.push([s*8.2,AZ-1,.55]);
    const x=s*7.4,z=14.1,c=s<0?KH.w[0]:KH.e[0];D.as('velvet',lath('pouf',[[.001,.0],[.86,.0],[.92,.1],[.92,.36],[.84,.46],[.36,.48],[.34,.92],[.26,.98],[.001,.98]],40),c,x,0,z);D.as('metal',tor(.93,.025),GOLD,x,.08,z,PI/2);D.as('metal',tor(.35,.022),GOLD,x,.92,z,PI/2);round.push([x,z,.98]);blob(q,x,.013,z,1.5)}
  /* cửa về và hai cửa sổ kính */
  D.as('leather',rb(2.3,3.3,.18,.06),white,0,1.65,AZ-.04);D.as('leather',rb(1.9,3.0,.12,.05),'#2f86b8',0,1.5,AZ-.12);D.as('metal',sph(.08),GOLD,-.7,1.4,AZ-.24);D.as('metal',rb(2.5,.1,.24,.03),GOLD,0,3.34,AZ-.1);sgn(GA,1.5,.62,'Về phòng học','Classroom','#fffaf0','#2b2440',0,2.35,AZ-.2,PI,{pl:1});
  for(const s of[-1,1]){pic(GA,4.2,4.6,512,560,c=>{const g=c.createLinearGradient(0,0,0,560);g.addColorStop(0,'#8fd3f5');g.addColorStop(.7,'#e8f8ff');g.addColorStop(1,'#bfe6b0');c.fillStyle=g;c.fillRect(0,0,512,560);c.fillStyle='#ffffffd0';for(let i=0;i<6;i++)for(let j=0;j<5;j++){c.beginPath();c.arc(60+hs(i,s+2)*400+j*22,60+hs(i,4)*200,18+hs(j,i)*12,0,7);c.fill()}c.fillStyle='#7cb86a';c.beginPath();c.moveTo(0,560);for(let i=0;i<=12;i++)c.lineTo(i*43,470-hs(i,s+3)*50);c.lineTo(512,560);c.fill();c.fillStyle='#fffaf0';for(const x of[0,166,334,500])c.fillRect(x-2,0,14,560);for(const y of[0,186,372,548])c.fillRect(0,y,512,12)},s*8.2,3.3,AZ-.03,PI)}
  return q}

/* ---- gian Skin ---- */
function hallN(){const q=kit(GN),{D,B,L}=q,L0=-ZE,wall='#fbe9d0';
  floor(GN,marble('#f6ead8','#c2a27e','#e0b04a'),NX*2,NL,0,-NL/2,7.2);rug(D,4.4,L0+.2,0,-L0/2+.1,KH.n[0]);
  for(const s of[-1,1])B.add(box(.24,NH,NL),wall,s*(NX+.12),NH/2,-NL/2);B.add(box(NX*2,NH,.24),wall,0,NH/2,-NL-.12);B.add(box(NX*2,.12,NL),'#fff3df',0,NH+.06,-NL/2);
  /* trần: đà ngang viền vàng, dải đèn chạy dọc */
  for(let z=-3.2;z>-NL+1;z-=4.1){B.add(box(NX*2,.26,.34),'#fffaf0',0,NH-.13,z);D.as('metal',box(NX*2,.05,.4),GOLD,0,NH-.28,z)}
  for(const s of[-1,1]){L.add(box(.16,.04,NL-1),'#fff0cc',s*4.5,NH-.03,-NL/2);B.add(box(.3,.3,NL),'#fffaf0',s*(NX-.15),NH-.4,-NL/2);D.as('metal',box(.06,.09,NL),GOLD,s*(NX-.32),NH-.52,-NL/2);L.add(box(.05,.05,NL-1),'#fff0cc',s*(NX-.2),NH-.22,-NL/2)}
  for(let z=-1;z>-L0;z-=1.25)for(const s of[-1,1])L.add(box(.1,.03,.34),'#fff2c8',s*2.38,.02,z);
  const nl=Math.max(2,Math.round(L0/13));for(let i=0;i<nl;i++){const z=-L0*(i+.5)/nl;lamp(D,L,0,5.05,z,.95,NH);q.A.add(0,5.1,z,3.6,3.6,0,0,FU(0),'#4a3a20')}
  let ed=[0,0];for(const y of BAY){if(!y.s)continue;const s=y.s,zc=(y.z0+y.z1)/2,W=y.z0-y.z1,[c,c2]=y.c,rv=-s*PI/2;ed[s<0?0:1]=y.z1;
    /* hai bậc phủ nhung, mép vàng */
    D.as('leather',box(1.95,.22,W-.06),CREAM,s*5.52,.11,zc);D.as('velvet',box(1.72,.02,W-.3),mx3(c,c2,.62),s*5.55,.222,zc);D.as('metal',box(.05,.05,W-.06),GOLD,s*4.56,.2,zc);
    D.as('velvet',box(2.5,1,W-.06),c,s*7.75,.5,zc);D.as('leather',box(2.42,.03,W-.1),mx3(c2,'#d9c8ae',.6),s*7.76,1.0,zc);D.as('metal',box(.06,.06,W-.06),GOLD,s*6.5,.99,zc);L.add(box(.02,.03,W-.3),'#ffe9b0',s*6.49,.9,zc);
    /* tường sau: chuyển màu, khung vàng, bảng tên bộ sưu tập */
    q.W.add(s*(NX-.012),3.4,zc,W-.1,4.8,rv,0,[0,0,1,1],mx3(c2,'#ffffff',.25),mx3(c,c2,.18));
    const fr=(yy,h,zz,w)=>D.as('metal',box(.05,h,w),GOLD,s*(NX-.03),yy,zz);fr(5.82,.06,zc,W-.1);fr(3.4,4.8,y.z0-.06,.06);fr(3.4,4.8,y.z1+.06,.06);
    const w=Math.min(W-.9,4.9),h=.84;D.as('metal',box(.1,h+.12,w+.12),GOLD,s*(NX-.09),4.98,zc);sgn(GN,w,h,y.n,'',c,'#fff6de',s*(NX-.15),4.98,zc,rv,{px:175});
    /* cột vuông ngăn hai bộ sưu tập */
    D.as('leather',box(.5,NH-.6,.44),'#fffaf0',s*8.76,(NH-.6)/2,y.z1-.27);D.as('metal',box(.6,.12,.54),GOLD,s*8.76,NH-.62,y.z1-.27);D.as('metal',box(.56,.1,.5),GOLD,s*8.76,1.1,y.z1-.27)}
  [0,1].forEach(i=>{const s=i?1:-1,a=-1.62,b=ed[i];GN.block(s*6.8,(a+b)/2,4.6,a-b);plant(D,s*7.6,b-.75>ZE+.2?b-.8:b+.1,.01);plant(D,s*5.9,-.95,1.15);round.push([s*5.9,-.95,.45]);blob(q,s*5.9,.013,-.95,.75)});
  /* bục từng bộ */
  for(const o of SLOT){const st=!o.g.s,y=o.y;D.as('metal',cyl(.64,.7,.08,36),GOLD,o.x,y-.045,o.z);D.as('leather',cyl(.58,.58,.012,36),'#fffaf0',o.x,y,o.z);blob(q,o.x,y+.01,o.z,.56);if(!st&&o.row){const x=o.g.s*(NX-.03);D.as('metal',bandG('nic',.74,1.35,.74,.045,.05),GOLD,x,1,o.z,0,-o.g.s*PI/2);q.A.add(x-o.g.s*.05,2.35,o.z,2.3,2.9,-o.g.s*PI/2,0,FU(0),'#5a4a30')}else if(!st)spot(q,o.x,y-.06,o.z,1.15,'#6a5430')}
  /* sân khấu cuối gian */
  const g=BAY.find(b=>!b.s),z0=ZE,c=g?g.c[0]:KH.n[0];[[.22,.55],[.43,.95],[.64,1.35]].forEach(([h,d],i)=>{const l=NL+z0-d;D.as('leather',box(NX*2-.1,.22,l),i%2?'#f4e2c6':CREAM,0,h-.11,-NL+l/2);D.as('metal',box(NX*2-.1,.04,.05),GOLD,0,h-.02,z0-d+.01);L.add(box(NX*2-.6,.02,.02),'#ffe9b0',0,h-.07,z0-d+.02)});
  D.as('velvet',box(NX*2-.4,.02,NL+z0-1.6),c,0,.645,-NL+(NL+z0-1.6)/2);{const l=NL+z0-4.25;D.as('leather',box(NX*2-.2,.84,l),mx3(c,'#000000',.18),0,1.05,-NL+l/2);D.as('leather',box(NX*2-.24,.03,l-.06),'#dcc9aa',0,1.47,-NL+l/2);D.as('metal',box(NX*2-.2,.07,.06),GOLD,0,1.45,z0-4.25+.01);for(let i=0;i<24;i++)L.add(sph(.05,8,6),'#fff2c4',(i-11.5)*.74,1.3,z0-4.2)}GN.block(0,-NL+(NL+z0-.5)/2,NX*2,NL+z0-.5);
  pic(GN,NX*2-.1,NH-1.5,2048,592,(x,w,h)=>{const g=x.createRadialGradient(w/2,h*.62,30,w/2,h*.62,w*.55);g.addColorStop(0,'#ffcf6a');g.addColorStop(.16,'#e8622e');g.addColorStop(.45,'#a3182c');g.addColorStop(1,'#4a0a1c');x.fillStyle=g;x.fillRect(0,0,w,h);x.save();x.translate(w/2,h*.62);for(let i=0;i<40;i++){x.rotate(TAU/40);x.fillStyle=i%2?'#ffd98a26':'#ffd98a12';x.beginPath();x.moveTo(0,0);x.lineTo(-w*.05,-w*.7);x.lineTo(w*.05,-w*.7);x.fill()}x.strokeStyle=x.fillStyle='#ffd77a';const ring=(r,l)=>{x.lineWidth=l;x.beginPath();x.arc(0,0,r,0,7);x.stroke()};ring(250,7);ring(236,3);ring(186,3);ring(178,6);ring(120,4);ring(70,3);for(let i=0;i<48;i++){x.save();x.rotate(i*TAU/48);x.beginPath();x.moveTo(-9,-190);x.lineTo(0,-230);x.lineTo(9,-190);x.lineWidth=3;x.stroke();x.restore()}for(let i=0;i<26;i++){x.save();x.rotate(i*TAU/26);x.beginPath();x.arc(0,-149,11,0,7);x.stroke();x.beginPath();x.arc(0,-149,3,0,7);x.fill();x.restore()}x.beginPath();for(let i=0;i<28;i++){const r=i%2?22:62,a=i*TAU/28;x[i?'lineTo':'moveTo'](SI(a)*r,-CO(a)*r)}x.fill();x.restore();for(let i=0;i<130;i++){x.globalAlpha=.3+hs(i,3)*.6;x.fillStyle='#ffe9b0';x.beginPath();x.arc(hs(i,1)*w,hs(i,2)*h,1+hs(i,5)*3,0,7);x.fill()}},0,(NH-1.5)/2+1.45,-NL+.02);
  for(const s of[-1,1])for(let j=0;j<2;j++)D.as('velvet',M('cur',()=>{const g=new T.PlaneGeometry(1.9,NH-1.5,36,1),P=g.attributes.position;for(let i=0;i<P.count;i++)P.setZ(i,SI(P.getX(i)*13)*.13);g.computeVertexNormals();return g}),j?'#8a1226':'#b3202c',s*(8.1-j*1.25),(NH-1.5)/2+1.45,-NL+.4-j*.12,0,0,0,1-j*.25,1,1);
  /* tường hai bên sân khấu */for(const s of[-1,1]){const W=NL+Math.min(ed[0],ed[1])-.55,zc=-NL+W/2;q.W.add(s*(NX-.012),3.6,zc,W-.1,4.5,-s*PI/2,0,[0,0,1,1],'#c23a44','#7a1226');for(let i=0,n=Math.round(W/2.1);i<n;i++){const z=-NL+(i+.5)*W/n;D.as('metal',bandG('ngs',.78,2.1,.78,.05,.05),GOLD,s*(NX-.03),1.6,z,0,-s*PI/2);q.A.add(s*(NX-.06),3.1,z,2.2,3.4,-s*PI/2,0,FU(0),'#6a3420')}}
  D.as('metal',cyl(.06,.06,NX*2-.2,12),GOLD,0,NH-.32,-NL+.45,0,0,PI/2);if(g){D.as('metal',rb(8.3,1.02,.12,.05),GOLD,0,NH-.95,-NL+.62);sgn(GN,8.1,.86,g.n,'',c,'#ffe9b0',0,NH-.95,-NL+.69,0,{ls:.06,px:170})}
  for(const o of SLOT)if(!o.g.s&&o.row)q.A.add(o.x,o.y+2.1,o.z,1.5,4.3,0,0,FU(3),'#7a6234');
  return q}

/* ---- gian Skill ---- */
const NEON=['#7fe3ff','#ff7ed1','#ffe15a','#b48bff','#ff8a5c','#8df08f','#9fe8ff','#c4d2e6','#ff9ecb','#ffd23a','#ff6a5a','#fff0c0'];
function hallW(){const q=kit(GW),{D,B,L}=q,w2=WW/2,d2=WD/2;
  floor(GW,(()=>{const t=canvasTex(512,512,x=>{x.fillStyle='#33207a';x.fillRect(0,0,512,512);for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.fillStyle=(i+j)%2?'#3b268c':'#2c1b6c';x.fillRect(i*128+3,j*128+3,122,122)}x.strokeStyle='#8f6bff66';x.lineWidth=4;for(let i=0;i<=4;i++){x.beginPath();x.moveTo(i*128,0);x.lineTo(i*128,512);x.moveTo(0,i*128);x.lineTo(512,i*128);x.stroke()}});t.wrapS=t.wrapT=T.RepeatWrapping;return t})(),WW,WD,0,0,5,{r:.22,e:.6,c:'#ffffff'});
  for(const s of[-1,1]){B.add(box(.24,WH,WD),'#5a36b4',s*(w2+.12),WH/2,0);q.W.add(s*(w2-.01),WH/2,0,WD,WH,-s*PI/2,0,[0,0,1,1],'#4a2aa4','#8a5cf0');for(const y of[.3,WH-.5])L.add(box(.06,.07,WD-.4),y<1?'#7fe3ff':'#ff8ed8',s*(w2-.05),y,0)}
  B.add(box(WW,WH,.24),'#5a36b4',0,WH/2,-d2-.12);q.W.add(0,WH/2,-d2+.01,WW,WH,0,0,[0,0,1,1],'#4a2aa4','#9a6cff');L.add(box(WW-.4,.07,.06),'#7fe3ff',0,.3,-d2+.05);L.add(box(WW-.4,.07,.06),'#ff8ed8',0,WH-.5,-d2+.05);
  B.add(box(WW,.12,WD),'#2a1866',0,WH+.06,0);for(let i=0;i<70;i++)L.add(sph(.03+hs(i,3)*.035,6,5),['#ffffff','#bfe8ff','#ffd0f0'][i%3],(hs(i,1)-.5)*(WW-1),WH-.05,(hs(i,2)-.5)*(WD-1));
  for(const[r,y,c]of[[2.5,WH-.35,'#7fe3ff'],[1.7,WH-.75,'#ff8ed8'],[.95,WH-1.15,'#ffe15a']]){L.add(M('nr'+r,()=>new T.TorusGeometry(r,.05,8,56)),c,0,y,.4,PI/2);for(let i=0;i<3;i++)D.as('metal',cyl(.012,.012,WH-y,6),'#c9b8ff',CO(i*TAU/3)*r,(WH+y)/2,.4+SI(i*TAU/3)*r)}
  /* sàn diễn giữa gian để thử chiêu */
  D.as('metal',cyl(3.0,3.06,.03,56),'#8a6ae0',0,.012,.4);D.as('leather',cyl(2.9,2.9,.01,56),'#4a30a8',0,.03,.4);for(const[r,c]of[[2.96,'#7fe3ff'],[1.9,'#ff8ed8']])L.add(M('nf'+r,()=>new T.TorusGeometry(r,.03,6,64)),c,0,.045,.4,PI/2);spot(q,0,.05,.4,2.8,'#4a3a90');sgn(GW,2.6,.62,'Thử chiêu','','#4a30a8','#ffe15a',0,.05,2.35,0,{rx:-PI/2,pl:1,px:130});
  D.as('metal',rb(8.6,1.5,.14,.05),GOLD,0,4.55,-d2+.12);sgn(GW,8.3,1.26,'SKILL','','#3a1f8e','#ffffff',0,4.55,-d2+.2,0,{ls:.2,px:150});
  SKL.forEach((s,i)=>{const n=s.o?NEON[i%12]:'#7a6ab8',{x,z}=s;D.as('leather',cyl(.66,.8,.16,6),'#20124e',x,.08,z,0,s.ry);D.as('leather',cyl(.5,.62,.56,6),'#3a2390',x,.42,z,0,s.ry);D.as('metal',cyl(.62,.56,.08,6),GOLD,x,.74,z,0,s.ry);L.add(M('nx',()=>new T.TorusGeometry(.72,.028,6,6)),n,x,.17,z,PI/2,0,s.ry+PI/6);if(s.o){L.add(M('nz',()=>new T.TorusGeometry(.42,.022,6,36)),n,x,.8,z,PI/2);q.A.add(x,1.6,z,1.7,1.9,s.ry,0,FU(3),mx3(n,'#000000',.45));q.A.add(x,1.35,z,1.9,1.9,s.ry,0,FU(0),mx3(n,'#000000',.6))}const[wx,wz]=[x,z];GW.block(wx,wz,1.2,1.2);blob(q,x,.02,z,1.05);
    /* khung đèn sau lưng từng bục */const b=[x-SI(s.ry)*0,z];if(Math.abs(x)>5&&i<KS*2){const S=Math.sign(x);L.add(M('nk',()=>{const g=new T.TorusGeometry(.95,.03,6,40,PI);return g}),n,S*(w2-.06),2.1,z,0,PI/2);for(const k of[-1,1])L.add(box(.05,1.8,.06),n,S*(w2-.06),1.2,z+k*.95)}});
  return q}

/* ---- gian Animal: vườn kính ---- */
function hallE(){const q=kit(GE),{D,B,L}=q,w2=EW/2,d2=ED/2;
  {const t=canvasTex(1024,1024,(x,W,H)=>{x.fillStyle='#8cc45e';x.fillRect(0,0,W,H);for(let i=0;i<2600;i++){x.fillStyle=['#7ab84e','#9fd36e','#6fae48','#b2dc80'][i%4];x.globalAlpha=.5;const a=hs(i,1)*W,b=hs(i,2)*H;x.fillRect(a,b,3,7+hs(i,3)*8)}x.globalAlpha=1;const P=(a,b)=>[(a+w2)/EW*W,(b+d2)/ED*H],pa=(L,w)=>{x.lineCap=x.lineJoin='round';for(const[k,c]of[[w+.5,'#d8c49a'],[w,'#f1e4c6']]){x.strokeStyle=c;x.lineWidth=k/EW*W;x.beginPath();L.forEach((p,i)=>x[i?'lineTo':'moveTo'](...P(...p)));x.stroke()}};
    const L1=[[[5.4,12],[5.4,-7.4]],[[-9.8,-7.2],[9.8,-7.2]],[[-9.6,.1],[5.4,.1]],[[-9.6,7.2],[5.4,7.2]],[[0,12],[0,7.2]],[[-9.6,-7.2],[-9.6,7.2]],[[-2.4,-7.2],[-2.4,7.2]]];for(const l of L1)pa(l,0);L1.forEach(l=>pa(l,1.7));/* vẽ lại lõi để chỗ giao liền mạch */x.strokeStyle='#f1e4c6';x.lineWidth=1.7/EW*W;for(const l of L1){x.beginPath();l.forEach((p,i)=>x[i?'lineTo':'moveTo'](...P(...p)));x.stroke()}L1.forEach((l,k)=>{const[A,B]=l,n=Math.hypot(B[0]-A[0],B[1]-A[1])*7;for(let i=0;i<n;i++){const u=hs(i,k,7),v=(hs(i,k,8)-.5)*1.35,h=Math.abs(A[0]-B[0])>.1,[a,b]=P(A[0]+(B[0]-A[0])*u+(h?0:v),A[1]+(B[1]-A[1])*u+(h?v:0));x.fillStyle=['#e2d0a8','#fbf2da','#d9c69c'][i%3];x.beginPath();x.ellipse(a,b,7+hs(i,9)*7,5+hs(i,4)*5,hs(i)*3,0,7);x.fill()}})});
    const m=new T.Mesh(new T.PlaneGeometry(EW,ED),new T.MeshLambertMaterial({map:t}));m.rotation.x=-PI/2;m.receiveShadow=true;GE.g.add(m)}
  for(const s of[-1,1])B.add(box(.24,EH,ED),'#e9f6ea',s*(w2+.12),EH/2,0);B.add(box(EW,EH,.24),'#e9f6ea',0,EH/2,-d2-.12);
  /* tranh rừng nhiệt đới bên trái */
  pic(GE,ED,EH-.1,2048,600,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#9fdcf2');g.addColorStop(.6,'#e2f8e4');g.addColorStop(1,'#a8d88a');c.fillStyle=g;c.fillRect(0,0,w,h);[['#bfe6c0',250,90,11],['#8fcf94',330,80,17],['#5fae6a',410,70,23],['#3f8f52',500,60,29]].forEach(([k,y,a,sd])=>{c.fillStyle=k;c.beginPath();c.moveTo(0,h);for(let i=0;i<=40;i++){const X1=i/40*w,Y=y-hs(i,sd)*a;c.quadraticCurveTo(X1-w/80,Y-24,X1,Y)}c.lineTo(w,h);c.fill()});for(let i=0;i<9;i++){const x=100+i*235+hs(i,41)*60,y=h-40,H=230+hs(i,42)*120;c.strokeStyle='#6b4a2c';c.lineWidth=16;c.beginPath();c.moveTo(x,y+40);c.quadraticCurveTo(x+14,y-H*.5,x-8,y-H);c.stroke();c.fillStyle=i%2?'#2f7a42':'#3f9450';for(let k=0;k<9;k++){const a=k/9*TAU;c.save();c.translate(x-8,y-H);c.rotate(a);c.beginPath();c.ellipse(64,0,66,15,.18,0,7);c.fill();c.restore()}}},-w2+.01,EH/2,0,PI/2);
  /* tường kính bên phải và khung sắt trắng */
  q.W.add(w2-.012,EH/2,0,ED,EH,-PI/2,0,[0,0,1,1],'#e6f8ee','#a6def5');for(let i=0;i<=8;i++){B.add(box(.1,EH,.12),'#ffffff',w2-.05,EH/2,-d2+i*ED/8);if(i%2===0)B.add(box(.1,EH,.12),'#ffffff',-w2+.05,EH/2,-d2+i*ED/8)}
  q.W.add(0,EH/2,-d2+.004,EW,EH,0,0,[0,0,1,1],'#cfeedd','#a6def5');q.W.add(0,EH-.01,0,EW,ED,0,PI/2,[0,0,1,1],'#d6f1fb','#a9dcf4');B.add(box(EW,.1,ED),'#ffffff',0,EH+.06,0);for(let i=0;i<=6;i++)B.add(box(EW,.2,.16),'#ffffff',0,EH-.1,-d2+i*ED/6);for(let i=0;i<=4;i++)B.add(box(.16,.16,ED),'#ffffff',-w2+i*EW/4,EH-.09,0);
  /* dây leo và đèn lồng */
  for(let i=0;i<34;i++){const x=(hs(i,1)-.5)*(EW-2),z=(hs(i,2)-.5)*(ED-6)+1.5,l=.5+hs(i,3)*1.1;B.add(cyl(.012,.012,l,4),'#4f9a4a',x,EH-.2-l/2,z);for(let j=0;j<4;j++)B.add(sph(.09,6,5),j%2?'#5fae52':'#7cc764',x+(hs(i,j)-.5)*.16,EH-.3-l*(j+1)/4,z+(hs(j,i)-.5)*.16,0,0,0,1,.7,1)}
  for(const x of[-6.2,1.4])for(const z of[-6.4,.2,7]){D.as('leather',cyl(.012,.012,1.5,5),'#7a5a34',x,EH-.8,z);D.as('gem',lath('lmp',[[.04,.24],[.1,.2],[.16,.1],[.36,.02],[.38,-.02],[.35,0]],26),x<0?'#ffb84a':'#7cc6f2',x,EH-1.75,z);L.add(sph(.13,10,8),'#fff6d0',x,EH-1.77,z)}
  for(const s of[-1,1]){plant(D,s*(w2-1),d2-1,1.5);const[a,b]=GE.at(s*(w2-1),d2-1);round.push([a,b,.55]);blob(q,s*(w2-1),.02,d2-1,.9)}
  return q}
