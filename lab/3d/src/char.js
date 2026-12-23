/* ================= Chất liệu nhân vật: vải, len, lông, nhung, kim loại, da, tóc, đá quý, lông vũ =================
   Mỗi đỉnh mang mã chất liệu nên cả nhân vật vẫn chỉ vẽ một lần cho mỗi khớp. */
const MT={cloth:[0,.86,0],knit:[0,.93,1],fur:[0,.96,2],velvet:[0,.62,3],metal:[1,.24,4],skin:[0,.56,5],leather:[0,.42,6],hair:[0,.4,7],gem:[.15,.06,8],feather:[0,.7,9]};
const GOLDC={'#f2c14e':1,'#ffc52e':1,'#ffd34a':1,'#f2b92e':1,'#ffd84a':1,'#e0a92e':1,'#ffe27a':1,'#ffd98a':1,'#e3ebff':1};
class Cut extends Build{constructor(t){super();this.t=t||'cloth';this.m=[]}
  add(g,col,...r){return this.as(GOLDC[col]&&!this.raw?'metal':this.t,g,col,...r)}
  as(t,g,col,...r){const n=this.p.length;super.add(g,col,...r);const q=MT[t];for(let i=n;i<this.p.length;i+=3)this.m.push(q[0],q[1],q[2]);return this}
  mesh(mat=matP,c=true,v=true){const m=super.mesh(mat,c,v);m.geometry.setAttribute('mt',new T.Float32BufferAttribute(this.m,3));return m}}
const matP=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:1,metalness:1,envMapIntensity:.62});
matP.onBeforeCompile=s=>{
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 mt;varying vec3 vMt;varying vec3 vOb;').replace('#include <begin_vertex>','#include <begin_vertex>\nvMt=mt;vOb=position;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vMt;varying vec3 vOb;
float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float grain(float k){vec3 p=vOb;
  if(k<.5)return .5+.5*sin(p.x*210.+p.z*210.)*sin(p.y*230.);
  if(k<1.5){float a=atan(p.x,p.z)*26.;return .5+.5*sin(a+abs(fract(p.y*26.)-.5)*5.);}
  if(k<2.5)return n3(vec3(p.x*85.,p.y*26.,p.z*85.))*.7+n3(p*150.)*.3;
  if(k<3.5)return n3(p*120.);
  if(k<4.5)return n3(p*vec3(18.,60.,18.));
  if(k<6.5)return n3(p*90.);
  if(k<7.5)return n3(vec3(atan(p.x,p.z)*34.,p.y*3.,length(p.xz)*4.));
  if(k<8.5)return .5;
  if(k>9.5)return n3(p*60.);
  return .5+.5*sin((p.x+p.y)*150.);}`)
  .replace('#include <color_fragment>',`#include <color_fragment>
float mk=vMt.z,gr=grain(mk),far=smoothstep(3.2,9.,vViewPosition.z);gr=mix(gr,.5,far);
float am=mk<.5?.1:mk<1.5?.3:mk<2.5?.42:mk<3.5?.16:mk<4.5?.05:mk<5.5?.02:mk<6.5?.12:mk<7.5?.2:mk<8.5?0.:.16;
diffuseColor.rgb*=.9*(1.+(gr-.5)*am);`)
  .replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(vMt.y+(gr-.5)*(mk>3.5&&mk<4.5?.16:.1),.04,1.);')
  .replace('#include <metalnessmap_fragment>','float metalnessFactor=vMt.x;')
  .replace('#include <normal_fragment_maps>',`{vec3 q1=dFdx(-vViewPosition),q2=dFdy(-vViewPosition);float d1=dFdx(gr),d2=dFdy(gr);vec3 r1=cross(q2,normal),r2=cross(normal,q1);float dt=dot(q1,r1);float bp=mk<.5?.0016:mk<1.5?.007:mk<2.5?.008:mk<6.5&&mk>5.5?.002:mk>6.5&&mk<7.5?.006:.0004;normal=normalize(abs(dt)*normal-sign(dt)*(d1*r1+d2*r2)*bp*(1.-far));}`)
  .replace('#include <opaque_fragment>',`float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.6);
if(mk>1.5&&mk<2.5)outgoingLight+=diffuseColor.rgb*fr*.62;else if(mk>2.5&&mk<3.5)outgoingLight+=diffuseColor.rgb*fr*1.15+fr*.05;else if(mk>4.5&&mk<5.5)outgoingLight+=vec3(1.,.42,.28)*fr*.2;else if(mk>6.5&&mk<7.5){float sh=pow(max(0.,1.-abs(vOb.y-.55+(gr-.5)*.1)*6.5),2.);outgoingLight+=(diffuseColor.rgb*.9+.07)*sh*(.35+gr*.5)*(1.-fr);}else outgoingLight+=diffuseColor.rgb*fr*.3;
if(mk>3.5&&mk<4.5)outgoingLight+=diffuseColor.rgb*.3;
#include <opaque_fragment>`)};
/* phản chiếu: phòng đèn studio nhỏ, tính một lần */
function envInit(){const s=new T.Scene(),bx=(c,i,x,y,z,w,h,d)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);s.add(m)};bx('#a8968c',1.15,0,0,0,20,12,20);bx('#fff4e0',9,-4,5,4,3,.1,3);bx('#ffffff',7,5,3,5,.1,4,3);bx('#ffd9a0',6,0,5.4,-4,5,.1,1.5);bx('#9fc4ff',4,-8,1,-2,.1,5,4);bx('#5a3a28',.5,0,-5.5,0,20,.1,20);const g=new T.PMREMGenerator(R);matP.envMap=g.fromScene(s,.03).texture;g.dispose()}

/* ================= Khuôn mặt ================= */
function shapeHead(g){const P=g.attributes.position;for(let i=0;i<P.count;i++){let x=P.getX(i),y=P.getY(i),z=P.getZ(i);const d=Math.max(0,-y/.42),t=1-.2*d*d-.06*d;x*=t;z*=1-.1*d*d;if(z>0){const ck=Math.exp(-Math.pow((Math.abs(x)-.2)/.12,2)-Math.pow((y+.12)/.12,2));z+=ck*.012;z+=Math.exp(-Math.pow(x/.1,2)-Math.pow((y+.36)/.07,2))*.02}P.setXYZ(i,x,y,z)}g.computeVertexNormals();return g}
/* 12 kiểu mặt × 8 màu mắt. w,h: rộng, cao mắt; tl: xếch hay cụp; br: [đậm, nghiêng, cao]; mo: kiểu miệng; ex: nét riêng; la: mi dài */
const FST=[{n:'Tròn xoe',w:1,h:1,tl:0,br:[1,0,0],mo:'',ex:''},{n:'Mắt cười',w:1.04,h:.74,tl:-.05,br:[.9,-.1,-4],mo:'big',ex:'dim'},{n:'Mắt mèo',w:1.06,h:.82,tl:-.24,br:[1,.2,2],mo:'smirk',ex:'liner',la:1},{n:'Tàn nhang',w:.98,h:1,tl:0,br:[1,0,0],mo:'teeth',ex:'freck'},{n:'Kính tròn',w:.88,h:.88,tl:0,br:[1.1,0,-10],mo:'',ex:'glass'},{n:'Ngầu',w:1.05,h:.62,tl:-.13,br:[1.9,.3,14],mo:'smirk',ex:''},{n:'Long lanh',w:1.12,h:1.16,tl:.03,br:[.7,-.08,-8],mo:'small',ex:'star',la:1},{n:'Duyên',w:1,h:.92,tl:-.08,br:[.85,.05,0],mo:'lip',ex:'mole',la:1},{n:'Hiền',w:1,h:.9,tl:.2,br:[.9,-.25,-2],mo:'small',ex:'pink'},{n:'Răng khểnh',w:.96,h:.95,tl:-.04,br:[1.3,.1,2],mo:'fang',ex:''},{n:'Tinh nghịch',w:1.02,h:.96,tl:0,br:[1.6,.12,0],mo:'tongue',ex:'plast'},{n:'Má tim',w:1.06,h:1.06,tl:.05,br:[.8,-.05,-4],mo:'cat',ex:'heart',la:1}];
const EYC=[['#b97a44','#7a4524','#2f170e'],['#6b5a52','#33262a','#120c10'],['#7fc4f2','#2f7dc8','#123a74'],['#9ad67a','#3f8f4a','#174a26'],['#c9a2f2','#7a4ac0','#38206e'],['#f2c45a','#c07a1c','#5e3408'],['#ff9ab8','#d0466e','#6a1636'],['#a8bcc8','#5a7486','#243644']];
/* E: nét mặt diễn xuất cho phim: {k: mã, by: nâng mày, bt: nghiêng mày, es: mở mắt, mo: miệng ah|ee|oh|fr|ln|sm} */
function face(kind,girl,fs=0,ec=0,E0=null){if(kind==='shut'||kind==='joy')ec=0;const Z=FST[fs]||FST[0],IC=EYC[ec]||EYC[0];return M('f'+kind+girl+fs+'_'+ec+(E0?E0.k:''),()=>{
  const c=document.createElement('canvas');const FZ=E0?(mob?320:512):mob?384:640;c.width=c.height=FZ;const x=c.getContext('2d');x.scale(FZ/512,FZ/512);x.lineCap='round';x.lineJoin='round';const E=(a,b,w,h,f)=>{x.fillStyle=f;x.beginPath();x.ellipse(a,b,w,h,0,0,7);x.fill()},S=(w,cl,f)=>{x.lineWidth=w;x.strokeStyle=cl;x.beginPath();f();x.stroke()};
  for(const s of[-1,1]){const ex=256+s*92,ey=258;
    if(Z.ex==='pink'||Z.ex==='heart')E(256+s*146,332,30,17,'rgba(255,110,130,.35)');
    const bl=x.createRadialGradient(256+s*150,338,2,256+s*150,338,48);bl.addColorStop(0,'rgba(244,92,84,.42)');bl.addColorStop(1,'rgba(244,92,84,0)');x.fillStyle=bl;x.fillRect(256+s*150-60,280,120,120);
    if(Z.ex==='freck')for(let i=0;i<13;i++)E(256+s*(88+(i*37)%84),318+(i*23)%34,3,2.8,'rgba(160,82,48,.62)');else for(let i=0;i<4;i++)E(256+s*(128+i*15),322+(i%2)*9,2.1,2,'rgba(176,92,58,.33)');
    x.save();x.translate(ex,ey);x.rotate(s*Z.tl);x.scale(Z.w*(E0&&E0.es||1),Z.h*(E0&&E0.es||1));x.translate(-ex,-ey);
    if(kind==='shut'||kind==='joy'){const j=kind==='joy';S(11,'#2a1a1c',()=>x.arc(ex,j?ey+26:ey-10,40,(j?1.14:.14)*PI,(j?1.86:.86)*PI));if(!j)for(let i=0;i<3;i++)S(5,'#2a1a1c',()=>{const a=(.16+i*.1)*PI,q=s>0?a:PI-a;x.moveTo(ex+CO(q)*40,ey-10+SI(q)*40);x.lineTo(ex+CO(q)*55,ey-10+SI(q)*54)})}
    else{const W=46,H=49;x.save();x.beginPath();x.moveTo(ex-s*W,ey+6);x.quadraticCurveTo(ex-s*W*.7,ey-H,ex+s*3,ey-H);x.quadraticCurveTo(ex+s*W,ey-H+3,ex+s*(W+4),ey-4);x.quadraticCurveTo(ex+s*W*.72,ey+H,ex,ey+H-2);x.quadraticCurveTo(ex-s*W*.8,ey+H-6,ex-s*W,ey+6);x.closePath();x.fillStyle='#fffdfa';x.fill();x.clip();
        const ix=ex-s*3,iy=ey+1,g=x.createRadialGradient(ix,iy+13,4,ix,iy,33);g.addColorStop(0,IC[0]);g.addColorStop(.55,IC[1]);g.addColorStop(1,IC[2]);E(ix,iy,35,38,g);x.globalAlpha=.4;for(let i=0;i<30;i++){const q=i/30*7;S(1.5,i%2?IC[0]:IC[2],()=>{x.moveTo(ix+CO(q)*15,iy+SI(q)*16);x.lineTo(ix+CO(q)*33,iy+SI(q)*36)})}x.globalAlpha=1;E(ix,iy,16,17.5,'#120a0a');const sh=x.createLinearGradient(0,ey-H,0,ey-6);sh.addColorStop(0,'rgba(40,20,20,.55)');sh.addColorStop(1,'rgba(40,20,20,0)');x.fillStyle=sh;x.fillRect(ex-60,ey-60,120,60);E(ix+10,iy-13,9,10.5,'#fff');E(ix-11,iy+13,4.6,5,'rgba(255,255,255,.85)');x.restore();
        S(9.5,'#24161a',()=>{x.moveTo(ex-s*(W+1),ey+3);x.quadraticCurveTo(ex-s*W*.7,ey-H-1,ex+s*3,ey-H-1);x.quadraticCurveTo(ex+s*W,ey-H+2,ex+s*(W+8),ey-9)});S(3,'rgba(90,45,40,.55)',()=>{x.moveTo(ex-s*W*.6,ey+H-9);x.quadraticCurveTo(ex,ey+H+2,ex+s*W*.75,ey+H-16)});S(3.2,'rgba(140,80,62,.5)',()=>{x.moveTo(ex-s*W*.7,ey-H-4);x.quadraticCurveTo(ex+s*4,ey-H-17,ex+s*W,ey-H-1)});
        for(let i=0;i<(girl||Z.la?5:3);i++)S(girl||Z.la?5:4.2,'#24161a',()=>{const u=i/(girl||Z.la?4:2),px=ex+s*(W*.35+u*W*.72),py=ey-H+4+u*u*31;x.moveTo(px,py);x.quadraticCurveTo(px+s*7,py-5,px+s*(12+u*5),py-(girl||Z.la?17:11)+u*4)})}
    if(Z.ex==='liner')S(8,'#24161a',()=>{x.moveTo(ex+s*44,ey-14);x.quadraticCurveTo(ex+s*60,ey-22,ex+s*70,ey-40)});if(Z.ex==='star'&&kind==='open'||Z.ex==='star'&&kind==='talk'){x.fillStyle='#fff';x.beginPath();for(let i=0;i<8;i++){const q=i/8*TAU,R1=i%2?4:13;x[i?'lineTo':'moveTo'](ex-s*3+10+SI(q)*R1,ey-13-CO(q)*R1)}x.fill()}
    x.restore();
    for(let i=0;i<13;i++){const u=i/12,px=ex-s*36+s*u*78,py=ey-72+Z.br[2]+(E0&&E0.by||0)-SI(.35+u*2.5)*15*(Z.br[0]>1.8?.4:1)+u*9+(.5-u)*(Z.br[1]+(E0&&E0.bt||0))*70+(kind==='joy'?-7:0);S((5.4-u*2.2)*Z.br[0],'rgba(58,34,30,.8)',()=>{x.moveTo(px,py+5);x.quadraticCurveTo(px+s*5,py,px+s*11,py+1)})}}
  x.fillStyle='rgba(150,70,52,.4)';for(const s of[-1,1])E(256+s*10,331,4.4,2.6,'rgba(140,62,48,.5)');
  if(Z.ex==='mole')E(330,352,5,5,'#5a2c22');if(Z.ex==='dim')for(const s of[-1,1])S(4,'rgba(160,80,60,.6)',()=>x.arc(256+s*74,360,12,s>0?-.9:PI-.9,s>0?.9:PI+.9));
  if(Z.ex==='heart')for(const s of[-1,1]){const a=256+s*146,b=330;x.fillStyle='#ff4a78';x.beginPath();x.moveTo(a,b+14);x.bezierCurveTo(a-28,b-6,a-10,b-22,a,b-7);x.bezierCurveTo(a+10,b-22,a+28,b-6,a,b+14);x.fill()}
  if(Z.ex==='plast'){x.save();x.translate(398,326);x.rotate(-.5);x.fillStyle='#f2c08a';x.beginPath();x.roundRect(-32,-11,64,22,11);x.fill();x.fillStyle='#e0a066';x.fillRect(-11,-11,22,22);for(const p of[-5,5])for(const q of[-4,4])E(p,q,1.8,1.8,'#b87840');x.restore()}
  if(Z.ex==='glass'){for(const s of[-1,1]){E(256+s*92,260,64,62,'rgba(190,225,255,.16)');S(9,'#3a2430',()=>x.ellipse(256+s*92,260,65,63,0,0,7));S(5,'rgba(255,255,255,.7)',()=>x.arc(256+s*92,260,50,-2.5,-1.9));S(8,'#3a2430',()=>{x.moveTo(256+s*157,252);x.lineTo(256+s*215,240)})}S(9,'#3a2430',()=>{x.moveTo(228,250);x.quadraticCurveTo(256,234,284,250)})}
  const LP='#8a3a3a',mo=E0&&E0.mo;
  if(mo==='oh'){x.fillStyle='#7c2230';x.beginPath();x.ellipse(256,384,19,25,0,0,7);x.fill();E(256,397,12,9,'#e8707a');S(6,'#cf6a62',()=>x.ellipse(256,384,20,26,0,0,7))}
  else if(mo==='ee'){x.beginPath();x.moveTo(208,364);x.quadraticCurveTo(256,370,304,364);x.quadraticCurveTo(292,398,256,399);x.quadraticCurveTo(220,398,208,364);x.closePath();x.fillStyle='#7c2230';x.fill();x.save();x.clip();x.fillStyle='#fffaf4';x.fillRect(200,358,112,17);E(256,399,26,10,'#e8707a');x.restore();S(5,'#b4524e',()=>{x.moveTo(204,361);x.quadraticCurveTo(256,373,308,361)});S(5,'#cf6a62',()=>{x.moveTo(218,385);x.quadraticCurveTo(256,408,294,385)})}
  else if(mo==='sm'){x.beginPath();x.moveTo(228,368);x.quadraticCurveTo(256,362,284,368);x.quadraticCurveTo(276,396,256,396);x.quadraticCurveTo(236,396,228,368);x.closePath();x.fillStyle='#7c2230';x.fill();x.save();x.clip();x.fillStyle='#fffaf4';x.fillRect(220,358,72,12);x.restore();S(5,'#cf6a62',()=>{x.moveTo(231,378);x.quadraticCurveTo(238,398,256,398);x.quadraticCurveTo(274,398,281,378)});S(4,'#b4524e',()=>{x.moveTo(226,368);x.quadraticCurveTo(256,360,286,368)})}
  else if(mo==='fr'){S(7,LP,()=>{x.moveTo(222,392);x.quadraticCurveTo(256,360,290,392)});S(4,'#d9766c',()=>{x.moveTo(238,398);x.quadraticCurveTo(256,390,274,398)})}
  else if(mo==='ln'){S(6.5,LP,()=>{x.moveTo(228,378);x.quadraticCurveTo(246,370,258,378);x.quadraticCurveTo(272,386,286,376)})}
  else if(kind==='talk'||kind==='joy'){x.beginPath();x.moveTo(214,364);x.quadraticCurveTo(256,357,298,364);x.quadraticCurveTo(290,424,256,424);x.quadraticCurveTo(222,424,214,364);x.closePath();x.fillStyle='#7c2230';x.fill();x.save();x.clip();x.fillStyle='#fffaf4';x.fillRect(210,352,92,20);E(256,424,30,20,'#e8707a');x.restore();S(5,'#b4524e',()=>{x.moveTo(212,363);x.quadraticCurveTo(256,355,300,363)});S(6,'#cf6a62',()=>{x.moveTo(219,384);x.quadraticCurveTo(228,427,256,427);x.quadraticCurveTo(284,427,293,384)})}
  else if(Z.mo==='big'||Z.mo==='teeth'||Z.mo==='fang'||Z.mo==='tongue'){const w=Z.mo==='tongue'?34:44,d=Z.mo==='teeth'?26:38;x.beginPath();x.moveTo(256-w,360);x.quadraticCurveTo(256,368,256+w,360);x.quadraticCurveTo(256+w*.7,360+d,256,362+d);x.quadraticCurveTo(256-w*.7,360+d,256-w,360);x.closePath();x.fillStyle=Z.mo==='teeth'?'#fffaf4':'#7c2230';x.fill();x.save();x.clip();if(Z.mo==='big'){x.fillStyle='#fffaf4';x.fillRect(200,352,120,17);E(256,398,24,14,'#e8707a')}if(Z.mo==='fang'){E(256,398,24,13,'#e8707a');x.fillStyle='#fff';x.beginPath();x.moveTo(278,360);x.lineTo(294,360);x.lineTo(285,384);x.fill()}if(Z.mo==='teeth')for(let i=-3;i<4;i++)S(1.6,'rgba(150,110,110,.45)',()=>{x.moveTo(256+i*13,356);x.lineTo(256+i*12,392)});x.restore();S(4.5,LP,()=>{x.moveTo(256-w-6,356);x.quadraticCurveTo(256,370,256+w+6,356)});if(Z.mo==='tongue'){E(268,398,17,19,'#f0808c');S(2.5,'rgba(190,70,86,.7)',()=>{x.moveTo(268,386);x.lineTo(268,408)})}}
  else if(Z.mo==='smirk')S(6,LP,()=>{x.moveTo(222,372);x.quadraticCurveTo(268,388,304,356)});
  else if(Z.mo==='small'){x.beginPath();x.ellipse(256,372,15,9,0,0,7);x.fillStyle='#d9766c';x.fill();S(4,LP,()=>{x.moveTo(236,366);x.quadraticCurveTo(256,378,276,366)})}
  else if(Z.mo==='cat')S(5.5,LP,()=>{x.moveTo(218,362);x.quadraticCurveTo(236,386,256,366);x.quadraticCurveTo(276,386,294,362)});
  else if(Z.mo==='lip'){x.beginPath();x.moveTo(222,368);x.quadraticCurveTo(244,354,256,362);x.quadraticCurveTo(268,354,290,368);x.quadraticCurveTo(256,398,222,368);x.fillStyle='#d8485a';x.fill();S(3,'#8a2436',()=>{x.moveTo(222,368);x.quadraticCurveTo(256,378,290,368)});E(262,382,10,3,'rgba(255,255,255,.5)')}
  else{x.beginPath();x.moveTo(216,364);x.quadraticCurveTo(240,364,256,369);x.quadraticCurveTo(272,364,296,364);x.quadraticCurveTo(256,406,216,364);x.closePath();x.fillStyle='#d9766c';x.fill();S(4,'#8a3a3a',()=>{x.moveTo(206,358);x.quadraticCurveTo(256,392,306,358)});E(262,386,12,3,'rgba(255,255,255,.35)')}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return new T.MeshStandardMaterial({map:t,transparent:true,depthWrite:false,roughness:.35,envMapIntensity:.5})})}
const faceGeo=shapeHead(new T.SphereGeometry(.4235,40,30,PI/2-.86,1.72,PI/2-.72,1.5)),headGeo=()=>M('hdg',()=>shapeHead(new T.SphereGeometry(.42,44,34)));
/* đế giày theo dáng bàn chân */
const soleG=()=>M('soleG',()=>{const s=new T.Shape();s.moveTo(-.062,-.082);s.bezierCurveTo(-.06,-.122,.06,-.122,.062,-.082);s.bezierCurveTo(.066,-.03,.068,0,.084,.07);s.bezierCurveTo(.096,.15,.05,.186,0,.186);s.bezierCurveTo(-.05,.186,-.096,.15,-.084,.07);s.bezierCurveTo(-.068,0,-.066,-.03,-.062,-.082);const g=new T.ExtrudeGeometry(s,{depth:.015,bevelEnabled:true,bevelSize:.006,bevelThickness:.005,bevelSegments:2,curveSegments:14});g.rotateX(PI/2);return g});
