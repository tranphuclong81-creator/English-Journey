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
  if(k<.5)return n3(p*64.);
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
float am=mk<.5?.05:mk<1.5?.2:mk<2.5?.42:mk<3.5?.16:mk<4.5?.05:mk<5.5?.02:mk<6.5?.12:mk<7.5?.2:mk<8.5?0.:.16;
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

/* đế giày theo dáng bàn chân */
const soleG=()=>M('soleG',()=>{const s=new T.Shape();s.moveTo(-.062,-.082);s.bezierCurveTo(-.06,-.122,.06,-.122,.062,-.082);s.bezierCurveTo(.066,-.03,.068,0,.084,.07);s.bezierCurveTo(.096,.15,.05,.186,0,.186);s.bezierCurveTo(-.05,.186,-.096,.15,-.084,.07);s.bezierCurveTo(-.068,0,-.066,-.03,-.062,-.082);const g=new T.ExtrudeGeometry(s,{depth:.015,bevelEnabled:true,bevelSize:.006,bevelThickness:.005,bevelSegments:2,curveSegments:14});g.rotateX(PI/2);return g});
