/* ================= Khung chung ================= */
const F4='"Baloo 2",system-ui,sans-serif',G0=new T.Group();S.add(G0);G0.visible=false;
const solid=[],round=[];/* round: [x, z, bán kính] cho bục tròn */
const hs=(a,b=0,c=0)=>{const s=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5453;return s-Math.floor(s)};
const mx3=(a,b,k)=>{const c=new T.Color(a).lerp(new T.Color(b),k);return'#'+c.getHexString()},n2=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,s=t=>t*t*(3-2*t),q=(a,b)=>hs(a,b,5);return (q(i,j)*(1-s(u))+q(i+1,j)*s(u))*(1-s(v))+(q(i,j+1)*(1-s(u))+q(i+1,j+1)*s(u))*s(v)};
Cut.prototype.vc=Cut.prototype.vc||function(t,g,f,x=0,y=0,z=0,...r){const n=this.p.length;this.as(t,g,'#fff',x,y,z,...r);const c=new T.Color();for(let i=n;i<this.p.length;i+=3){c.set(f(this.p[i],this.p[i+1],this.p[i+2]));this.c[i]=c.r;this.c[i+1]=c.g;this.c[i+2]=c.b}return this};
/* mỗi khu là một nhóm riêng: khu nào khuất thì máy không phải vẽ. at(x,z) đổi chỗ trong khu ra chỗ trong cửa hàng */
const zoneG=(ry,px,pz)=>{const g=new T.Group();g.position.set(px,0,pz);g.rotation.y=ry;g.updateMatrixWorld(true);G0.add(g);const c=Math.round(CO(ry)),s=Math.round(SI(ry));return{g,ry,at:(x,z)=>[x*c+z*s+px,-x*s+z*c+pz],block(x,z,w,d){const a=this.at(x-w/2,z-d/2),b=this.at(x+w/2,z+d/2);solid.push([Math.min(a[0],b[0]),Math.max(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[1],b[1])])}}};
/* ================= Mặt bằng (đơn vị mét, z tăng về phía cửa ra) =================
   Sảnh ở giữa. Đi thẳng là Skin, rẽ trái là Skill, rẽ phải là Animal.
   Skin và Skill xếp chỗ theo dữ liệu trong js/daily-tasks.js: thêm một bộ vào GROUPS hay một chiêu vào CHL
   là món đó tự lên bục trống, hết bục trống thì gian hàng tự dài ra. Không phải sửa tệp này. */
const AX=12,AZ=18,AH=8,NX=9,NH=6.6,WZ=AZ/2,WO=4,NO=6,PZ=1.85,FX=5.45,BX=7.45,FY=.3,BY1=1.08;
const O=window.I8_OUTFIT&&I8_OUTFIT.cat?I8_OUTFIT:null,CH=window.I8_CHIEU&&I8_CHIEU.list?I8_CHIEU:null,skN=id=>(K.SK.find(s=>s.id===id)||{n:'Bộ '+id}).n;
/* bản xem thử không nối với web lớp thì tự chia nhóm theo số bộ */
const GR0=[['lv','Lên cấp cùng XP',0,6],['pd','Phe Phản Diện',65,65],['sa','Siêu Anh Hùng Thế Hệ Mới',66,75],['sh','Siêu Anh Hùng Làng Mình',60,64],['as','Ánh Sáng Việt',50,59],['dn','Độc nhất',45,49],['rr','Rực rỡ',10,12],['noel','Noel',13,17],['zd','12 con giáp',18,27],['vip','Hoàng kim',28,39],['vn','Sử Việt',41,41],['gl','Tinh thần không bỏ cuộc',42,44]];
const CAT=O?O.cat():GR0.map(([k,n,a,b])=>({k,n,L:K.SK.filter(s=>s.id>=a&&s.id<=b&&s.id!==7&&s.id!==40).map(s=>({id:s.id,n:s.n,d:'',price:0}))}));
const HUE={lv:['#c8842a','#ffe2a8'],sa:['#d3541a','#ffe0a8'],sh:['#1f6fc4','#bfe0ff'],as:['#b3202c','#ffd0a8'],dn:['#0f7f86','#b8f0ea'],rr:['#c2408c','#ffd0ea'],noel:['#b3202c','#ffd9d0'],zd:['#c25a1c','#ffdcae'],vip:['#6a3fb0','#e3d2ff'],vn:['#2f7a3f','#cfeec0'],gl:['#24407f','#c6d6ff'],pd:['#3a2350','#c9b2e6'],soon:['#8a6a3a','#f3e2bf']},HX=[['#2f6f8f','#c8e8f4'],['#8f3f6f','#f6d0e4'],['#4f7a2f','#dcefc0'],['#8f5a2f','#f4dcc0']],hue=(k,i=0)=>HUE[k]||HX[i%HX.length];
const SLOT=[],BAY=[];let NL=0,ZE=0;/* ZE: mép trước sân khấu cuối gian Skin */
(()=>{const st=CAT.find(g=>g.k==='as')||null,side=[[-1,1.7],[1,1.7]],G=CAT.filter(g=>g!==st&&g.L.length);
  /* một kệ: hàng trước f bục, hàng sau b bục đứng so le nên nhìn thấy hết */
  const len=n=>{const f=Math.ceil(n/2),b=n-f;return(f-1)*PZ+(b===f?PZ/2:0)+2.1};
  const put=(g,s,cap,i)=>{const L=len(cap),z0=-s[1],f=Math.ceil(cap/2),b=cap-f,P=[];for(let j=0;j<f;j++)P.push([z0-1.05-j*PZ,0]);for(let j=0;j<b;j++)P.push([z0-1.05-(j+.5)*PZ,1]);P.sort((a,b)=>b[0]-a[0]);
    const y={k:g.k,n:g.n,c:hue(g.k,i),s:s[0],z0,z1:z0-L};BAY.push(y);P.forEach(([z,r],j)=>{const o=g.L[j]||null;SLOT.push({kind:'skin',id:o?o.id:-1,o,g:y,row:r,x:s[0]*(r?BX:FX),y:r?BY1:FY,z,ry:s[0]*(-PI/2+.32),sp:[s[0]*3.05,z+.75]})});s[1]+=L+.55};
  G.forEach((g,i)=>put(g,side[0][1]<=side[1][1]?side[0]:side[1],Math.max(3,g.L.length),i));
  /* kệ "Sắp có": hai bên dài bằng nhau, mỗi bên ít nhất năm bục trống */
  const end=Math.max(side[0][1],side[1][1])+len(5);for(const s of side){let n=5;while(s[1]+len(n+1)<=end+.05)n++;put({k:'soon',n:'Sắp có',L:[]},s,n,0)}
  ZE=-Math.max(side[0][1],side[1][1])-.9;NL=-ZE+8.4;
  /* sân khấu cuối gian: bộ sưu tập lớn nhất, nhìn thẳng ra cửa */
  if(st){const n=st.L.length,f=Math.max(4,Math.ceil((n-1)/2)),b=f+1,w=Math.min(2.75,15.4/f),y={k:st.k,n:st.n,c:hue(st.k),s:0,z0:ZE,z1:-NL};BAY.push(y);let j=0;const one=(x,r)=>{const o=st.L[j++]||null;SLOT.push({kind:'skin',id:o?o.id:-1,o,g:y,row:r,x,y:r?1.55:.72,z:ZE-(r?5.6:2.6),ry:-x*.035,sp:[clamp(x*.8,-5,5),ZE+1.2]})};for(let i=0;i<f;i++)one((i-(f-1)/2)*w,0);for(let i=0;i<b;i++)one((i-(b-1)/2)*w,1)}
})();
const SKINS=SLOT.filter(s=>s.o),SOON=SLOT.filter(s=>!s.o);
const CHS=CH?CH.list():['Cục tuyết','Bánh kem','Vỏ chuối','Bắt nhảy','Đầu to','Tí hon','Đông đá','Lốc xoáy','Bóng bay','Sét đánh','Sách rơi','Hoá gà'].map(n=>({n,d:''}));
/* gian Skill: hai dãy bên, một dãy cuối, luôn chừa ít nhất bốn bục trống */
const KN=Math.max(16,Math.ceil((CHS.length+4)/2)*2),KS=(KN-4)/2,KP=2.55,WD=Math.max(17,KS*KP+4.4),WW=15,WH=5.8,SKL=[];
for(let i=0;i<KN;i++){let p;if(i<KS*2)p=[(i%2?1:-1)*5.7,WD/2-2.5-(i>>1)*KP,(i%2?-1:1)*(PI/2-.3)];else p=[((i-KS*2)-1.5)*2.9,-WD/2+1.7,0];SKL.push({kind:'skill',i,o:CHS[i]||null,x:p[0],z:p[1],ry:p[2]})}
/* gian Animal */
const EW=22,ED=24.2,EH=6.6;
const GA=zoneG(0,0,0),GN=zoneG(0,0,0),GW=zoneG(PI/2,-AX-WD/2,WZ),GE=zoneG(-PI/2,AX+ED/2,WZ);
SKL.forEach(s=>{[s.wx,s.wz]=GW.at(s.x,s.z);s.wr=s.ry+GW.ry;s.sp=[s.wx+SI(s.wr)*1.75,s.wz+CO(s.wr)*1.75]});
/* vùng đi lại và vùng máy quay: [x0, x1, z0, z1, cao] rồi tới ba cửa vòm */
const HALL=[[-AX,AX,0,AZ,AH],[-NX,NX,-NL,0,NH],[-AX-WD,-AX,WZ-WW/2,WZ+WW/2,WH],[AX,AX+ED,WZ-EW/2,WZ+EW/2,EH]],DOOR=[[-NO,NO,-1,1,4.7,1,0],[-AX-1,-AX+1,WZ-WO,WZ+WO,4.6,0,1],[AX-1,AX+1,WZ-WO,WZ+WO,4.6,0,1]],WALK=HALL.map(h=>[...h,1,1]).concat(DOOR);
const hallAt=(x,z)=>{for(let i=0;i<4;i++){const h=HALL[i];if(x>=h[0]&&x<=h[1]&&z>=h[2]&&z<=h[3])return i}return 0};
function bound(a,r){r=Math.max(r,.36);let bx=0,bz=0,bd=1e9;for(const q of WALK){const cx=clamp(a.x,q[0]+r*q[5],q[1]-r*q[5]),cz=clamp(a.z,q[2]+r*q[6],q[3]-r*q[6]),d=(a.x-cx)**2+(a.z-cz)**2;if(d<bd){bd=d;bx=cx;bz=cz;if(d<1e-9)break}}a.x=bx;a.z=bz;for(const[x,z,R]of round){const dx=a.x-x,dz=a.z-z,d=Math.hypot(dx,dz),m=R+r;if(d<m){if(d>1e-4){a.x=x+dx/d*m;a.z=z+dz/d*m}else a.z=z+m}}}
/* đường nhìn đi được bao xa trước khi đụng tường: đi xuyên từ gian này sang gian kia qua cửa vòm */
/* trong gian Skin máy quay chỉ đi trên lối đi, không lọt vào giữa các bộ đang trưng */const CAMB=HALL.map((h,i)=>i===1?[-4.7,4.7,.22,h[4]-.3,ZE-.2,.4]:[h[0]+.28,h[1]-.28,.22,h[4]-.3,h[2]+.28,h[3]-.28]).concat(DOOR.map(d=>[d[0]+(d[5]?1.3:0),d[1]-(d[5]?1.3:0),.22,d[4]-1,d[2]+.25*d[6],d[3]-.25*d[6]]));
/* mắt nhìn và ngón tay bấm thì tới được cả hai hàng kệ, không dừng ở lối đi như máy quay */const SEEB=CAMB.map((q,i)=>i===1?[-NX,NX,0,NH,-NL,.4]:q);
function free(o,d,L,B=CAMB){let t=0;for(let k=0;k<7;k++){let m=t;for(const q of B){let a=-1e9,b=1e9;for(let i=0;i<3;i++){const p=i?i>1?o.z:o.y:o.x,v=i?i>1?d.z:d.y:d.x;if(Math.abs(v)<1e-6){if(p<q[i*2]||p>q[i*2+1]){a=1;b=0}continue}let u=(q[i*2]-p)/v,w=(q[i*2+1]-p)/v;if(u>w)[u,w]=[w,u];if(u>a)a=u;if(w<b)b=w}if(a<=b&&a<=t+.002&&b>m)m=b}if(m<=t+.002)break;t=m;if(t>=L)break}return t}
const lim=(o,d,L)=>[[0,1,-1e9,Math.max(.25,free(o,d,L))]];
/* ================= Đồ nghề ================= */
const lathP=(k,p,n)=>lath(k,p,n),GOLD='#e8b84a',CREAM='#fbf2e2';
/* tấm phẳng gộp chung một lần vẽ: bóng đổ, vầng sáng, tường chuyển màu, chữ */
class Quads{constructor(){this.p=[];this.u=[];this.c=[];this.i=[]}
  add(x,y,z,w,h,ry=0,rx=0,uv=[0,0,1,1],col='#fff',top){const e=new T.Euler(rx,ry,0,'YXZ'),v=new T.Vector3(),b=this.p.length/3,a=new T.Color(col),q=top?new T.Color(top):a;for(const[i,j]of[[-1,-1],[1,-1],[1,1],[-1,1]]){v.set(i*w/2,j*h/2,0).applyEuler(e);this.p.push(x+v.x,y+v.y,z+v.z);this.u.push(i<0?uv[0]:uv[2],j<0?uv[1]:uv[3]);const k=j<0?a:q;this.c.push(k.r,k.g,k.b)}this.i.push(b,b+1,b+2,b,b+2,b+3);return this}
  mesh(mat){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('uv',new T.Float32BufferAttribute(this.u,2));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));g.setIndex(this.i);return new T.Mesh(g,mat)}}
/* một ảnh nhỏ dùng chung: 0 vầng sáng, 1 bóng đổ, 2 dốc sáng, 3 chùm đèn */
const FXT=canvasTex(512,128,x=>{for(let k=0;k<2;k++){const g=x.createRadialGradient(k*128+64,64,2,k*128+64,64,62);g.addColorStop(0,k?'rgba(40,18,30,.62)':'rgba(255,255,255,1)');g.addColorStop(k?.55:.35,k?'rgba(40,18,30,.34)':'rgba(255,255,255,.42)');g.addColorStop(1,k?'rgba(40,18,30,0)':'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(k*128,0,128,128)}const g=x.createLinearGradient(0,0,0,128);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(258,0,124,128);const im=x.getImageData(384,0,128,128);for(let j=0;j<128;j++)for(let i=0;i<128;i++){const w=14+j*.38,d=Math.abs(i-64)/w,a=d<1?(1-d*d)*(1-j/128)*.9:0,q=(j*128+i)*4;im.data[q]=im.data[q+1]=im.data[q+2]=255;im.data[q+3]=a*255}x.putImageData(im,384,0)});
const FU=k=>[k/4+.004,.01,(k+1)/4-.004,.99],mAdd=new T.MeshBasicMaterial({map:FXT,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide}),mSh=new T.MeshBasicMaterial({map:FXT,vertexColors:true,transparent:true,depthWrite:false}),mWall=new T.MeshBasicMaterial({vertexColors:true});
/* cổng vòm: k khoá, w nửa bề ngang tường, h cao, o nửa cửa, s chân vòm, r độ cong */
const archG=(k,w,h,o,s,r,d)=>M('arc'+k,()=>{const q=new T.Shape();q.moveTo(-w,0);q.lineTo(-o,0);q.lineTo(-o,s);q.absellipse(0,s,o,r,PI,0,true);q.lineTo(o,0);q.lineTo(w,0);q.lineTo(w,h);q.lineTo(-w,h);q.lineTo(-w,0);const g=new T.ExtrudeGeometry(q,{depth:d,bevelEnabled:false,curveSegments:26});g.translate(0,0,-d/2);return g});
const bandG=(k,o,s,r,t,d)=>M('bnd'+k,()=>{const q=new T.Shape();q.moveTo(-o-t,0);q.lineTo(-o-t,s);q.absellipse(0,s,o+t,r+t,PI,0,true);q.lineTo(o+t,0);q.lineTo(o,0);q.lineTo(o,s);q.absellipse(0,s,o,r,0,PI,false);q.lineTo(-o,0);q.lineTo(-o-t,0);const g=new T.ExtrudeGeometry(q,{depth:d,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:2,curveSegments:26});g.translate(0,0,-d/2);return g});
/* cột: đế, thân, đầu cột mạ vàng */
const col=(D,x,z,h,r,c=CREAM)=>{D.as('leather',lath('cs'+h,[[.001,.0],[1.5,0],[1.5,.1],[1.28,.16],[1.28,.24],[1.02,.34],[1,.5],[.9,h-.62],[.96,h-.55]],28),c,x,0,z,0,0,0,r,1,r);D.as('metal',lath('cc'+h,[[.95,h-.62],[1.12,h-.56],[1.05,h-.48],[1.2,h-.3],[1.55,h-.12],[1.62,h-.08],[1.62,h],[.001,h]],28),GOLD,x,0,z,0,0,0,r,1,r);D.as('metal',lath('cb',[[1.3,.14],[1.38,.19],[1.3,.25]],28),GOLD,x,0,z,0,0,0,r,1,r)};
/* đèn chùm */
const lamp=(D,L,x,y,z,s,top)=>{D.as('metal',cyl(.025,.025,1,8),GOLD,x,(y+top)/2+.2*s,z,0,0,0,1,top-y-.2*s,1);D.as('metal',lath('ch0',[[.001,.75],[.08,.7],[.05,.5],[.16,.38],[.07,.2],[.2,.05],[.1,-.12],[.13,-.3],[.001,-.42]],20),GOLD,x,y,z,0,0,0,s);for(const[R,h,n]of[[1.15,0,12],[.7,.42,8]]){D.as('metal',tor(1,.028),GOLD,x,y+h*s,z,PI/2,0,0,R*s,R*s,s);for(let i=0;i<n;i++){const a=i/n*TAU,X1=x+CO(a)*R*s,Z1=z+SI(a)*R*s;D.as('leather',cyl(.032,.032,.16,8),'#fffaf0',X1,y+(h+.1)*s,Z1,0,0,0,s);L.add(sph(.062,10,8),'#fff2c4',X1,y+(h+.24)*s,Z1,0,0,0,s,1.5*s,s);D.as('gem',M('drp',()=>new T.OctahedronGeometry(.06)),'#eaf6ff',X1,y+(h-.15)*s,Z1,0,a,0,s,1.9*s,s);if(i%2)D.as('gem',M('drp',()=>new T.OctahedronGeometry(.06)),'#ffe6b8',x+CO(a+.13)*R*.55*s,y+(h-.32)*s,z+SI(a+.13)*R*.55*s,0,a,0,s*.9,1.7*s,s*.9)}}};
/* chậu cây */
const plant=(D,x,z,s=1)=>{D.as('leather',lath('pot',[[.001,0],[.26,0],[.36,.5],[.4,.52],[.4,.6],[.33,.6],[.31,.5],[.001,.5]],26),'#ffffff',x,0,z,0,0,0,s);D.as('metal',lath('pot2',[[.402,.5],[.415,.55],[.402,.6]],26),GOLD,x,0,z,0,0,0,s);for(let i=0;i<13;i++){const a=i*2.4,t=.25+(i%5)*.2;D.vc('feather',M('lea',()=>{const g=new T.SphereGeometry(.5,8,12);g.scale(.2,1,.05);g.translate(0,.5,0);const P=g.attributes.position;for(let j=0;j<P.count;j++){const y=P.getY(j);P.setZ(j,P.getZ(j)+y*y*.55)}g.computeVertexNormals();return g}),(X0,y)=>mx3('#1f6b3a','#6fc06a',clamp((y-.5)/1.5,0,1)),x,.5*s,z,t,a,0,s*(1.25-t*.35))}};
/* cọc vàng và dây nhung */
const rope=(D,P,c='#a01c2c')=>{P.forEach(([x,z],i)=>{D.as('metal',lath('rp',[[.001,0],[.17,0],[.17,.03],[.03,.07],[.025,.86],[.05,.88],[.06,.93],[.045,.98],[.001,1]],20),GOLD,x,0,z);const q=P[i+1];if(q)D.as('velvet',M('rpc'+[x,z,q[0],q[1]].map(v=>v.toFixed(2)),()=>new T.TubeGeometry(new T.QuadraticBezierCurve3(new T.Vector3(x,.88,z),new T.Vector3((x+q[0])/2,.42,(z+q[1])/2),new T.Vector3(q[0],.88,q[1])),18,.034,8)),c)})};
/* ================= Bảng chữ: tất cả nằm trong một ảnh ================= */
const SGN=[];const sgn=(G,w,h,a,b,bg,fg,x,y,z,ry,o={})=>SGN.push({G,w,h,a,b,bg,fg,x,y,z,ry,...o});
function signs(){const W=2048,px=o=>o.px||190;let x=0,y=0,h=0;for(const o of SGN.sort((a,b)=>b.h*px(b)-a.h*px(a))){o.W=Math.min(W,Math.round(o.w*px(o)));o.H=Math.round(o.h*o.W/o.w);if(x+o.W>W){x=0;y+=h+4;h=0}o.X=x;o.Y=y;x+=o.W+4;h=Math.max(h,o.H)}const HH=y+h;
  const t=canvasTex(W,HH,c=>{for(const o of SGN){const{X:x,Y:y,W:w,H:h}=o;c.save();c.beginPath();c.rect(x,y,w,h);c.clip();if(o.f)o.f(c,x,y,w,h);else{const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,mx3(o.bg,'#ffffff',.14));g.addColorStop(1,mx3(o.bg,'#000000',.16));c.fillStyle=g;c.fillRect(x,y,w,h);if(!o.pl){c.strokeStyle='#f0c860';c.lineWidth=h*.05;c.strokeRect(x+h*.055,y+h*.055,w-h*.11,h-h*.11)}c.textAlign='center';c.textBaseline='alphabetic';let s=h*(o.b?.5:.6)*(o.k||1);c.font='800 '+s+'px '+F4;while(c.measureText(o.a).width>w*.88&&s>8){s-=2;c.font='800 '+s+'px '+F4}if(o.ls)c.letterSpacing=o.ls*s+'px';c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=h*.05;c.shadowOffsetY=h*.02;c.fillStyle=o.fg;c.fillText(o.a,x+w/2+(o.ls||0)*s/2,y+h*(o.b?.47:.5)+s*.33);if(o.ls)c.letterSpacing='0px';c.shadowColor='transparent';if(o.b){c.font='600 '+h*.2+'px '+F4;c.fillText(o.b,x+w/2,y+h*.84)}}c.restore()}}),mt=new T.MeshBasicMaterial({map:t});
  for(const G of new Set(SGN.map(o=>o.G))){const Q=new Quads();for(const o of SGN)if(o.G===G)Q.add(o.x,o.y,o.z,o.w,o.h,o.ry||0,o.rx||0,[o.X/W,1-(o.Y+o.H)/HH,(o.X+o.W)/W,1-o.Y/HH]);G.g.add(Q.mesh(mt))}}
