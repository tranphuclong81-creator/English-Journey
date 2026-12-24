/* ================= NHÂN VẬT MỚI: đầu, mắt, tóc, cảm xúc (vẽ lại từ đầu) =================
   3 hướng: 0 hoạt hình điện ảnh (mắt, mí là khối thật) · 1 anime (tô mảng, mắt nhiều lớp sáng) · 2 bánh bao (nét đơn giản)
   Nét mặt vẽ thẳng trong shader của da theo thông số, nên đổi cảm xúc mượt, không phải thay ảnh. */
const g1=(a,b,s)=>Math.exp(-((a-b)/s)*((a-b)/s)),vS=(a,e,r)=>new T.Vector3(Math.sin(a)*Math.cos(e)*r,Math.sin(e)*r*.985,Math.cos(a)*Math.cos(e)*r),V3=(x,y,z)=>new T.Vector3(x,y,z);
function headG5(st){return M('hd5'+st,()=>{const g=new T.SphereGeometry(1,96,72),P=g.attributes.position;
  const pw=[2.36,2.2,2.75][st];
  for(let i=0;i<P.count;i++){let x=P.getX(i),y=P.getY(i),z=P.getZ(i);const lo=Math.max(0,-y);let X,Y,Z;
    /* nửa dưới đầy hơn mặt cầu: má tròn, cằm gọn */
    if(lo>0&&lo<.9999){const f=Math.pow(1-Math.pow(lo,pw),1/pw)/Math.sqrt(1-lo*lo);x*=f;z*=1+(f-1)*.6}
    if(st===0){X=x*(.945+.03*g1(y,-.35,.35)-.2*Math.pow(lo,3))*.43;Y=y*(y<0?.388:.425);Z=z*(1-.05*lo)*.415;
      if(z>0){const a=Math.abs(X),ck=g1(a,.215,.12)*g1(Y,-.185,.095);X+=Math.sign(X)*ck*.014;Z+=ck*.036;Z-=g1(a,.15,.1)*g1(Y,-.03,.105)*.036;Z+=g1(X,0,.036)*g1(Y,-.125,.033)*.062+g1(X,0,.022)*g1(Y,-.08,.05)*.012;Z+=g1(X,0,.075)*g1(Y,-.335,.05)*.022;Z+=g1(X,0,.11)*g1(Y,-.225,.055)*.014}}
    else if(st===1){X=x*(.95+.025*g1(y,-.35,.3)-.29*Math.pow(lo,2.8))*.43;Y=y*(y<0?.388:.425);Z=z*(1-.1*Math.pow(lo,1.7))*.415;
      if(z>0){const a=Math.abs(X);Z-=.032*g1(X,0,.3)*g1(Y,-.05,.2);Z+=g1(X,0,.013)*g1(Y,-.165,.018)*.013;Z+=g1(X,0,.055)*g1(Y,-.35,.045)*.024}}
    else{X=x*(.97+.07*g1(y,-.42,.4))*.43;Y=y*(y<0?.35:.415);Z=z*.41;if(z>0){const a=Math.abs(X);Z+=g1(a,.24,.12)*g1(Y,-.18,.09)*.024;Z-=.015*g1(X,0,.3)*g1(Y,-.05,.2)}}
    P.setXYZ(i,X,Y,Z)}
  g.computeVertexNormals();return g})}
/* ---------------- thông số cảm xúc ---------------- */
const E0={uo:1,lo:0,lt:0,gx:0,gy:0,ps:1,sp:0,by:0,bt:0,ba:0,mw:1,mc:.55,mo:0,mr:0,mx:0,bl:.5,tr:0,jo:0,pf:0,pt:0,hx:0,hy:0,hz:0,sw:0,wv:0};
const EMO={
 binh:{n:'Bình thường',mc:.6,bl:.45},
 vui:{n:'Vui',jo:1,uo:.0,lo:1,by:.35,mw:1.35,mc:1,mo:.72,bl:.95,hz:.09,hx:-.06},
 hao:{n:'Háo hức',uo:1.2,ps:1.1,sp:1,by:.8,mw:1.3,mc:1,mo:.95,bl:.9,hx:-.1},
 ngac:{n:'Ngạc nhiên',uo:1.17,ps:.76,by:1.1,mw:.62,mc:0,mo:.9,mr:1,bl:.3,hx:-.12},
 nghi:{n:'Suy nghĩ',uo:.82,lo:.12,gx:.7,gy:.6,by:.3,ba:.7,mw:.62,mc:-.12,mx:.55,bl:.35,hz:-.13,hy:.16},
 buon:{n:'Buồn',uo:.74,lo:.1,lt:-.8,gy:-.45,ps:1.12,by:.25,bt:-1,mw:.72,mc:-.85,bl:.55,tr:1,hx:.14,wv:.35},
 doi:{n:'Dỗi',uo:.58,lt:.75,gx:-.85,gy:.05,by:-.35,bt:.95,mw:.45,mc:-.55,pt:1,pf:1,bl:.8,hy:-.3,hz:.06},
 ngai:{n:'Ngại',uo:.7,lo:.35,lt:-.35,gx:.6,gy:-.75,by:.4,bt:-.55,mw:.6,mc:.5,bl:1.6,wv:.8,hx:.13,hz:-.14,hy:.14,sw:.6},
 quyet:{n:'Quyết tâm',uo:.8,lo:.3,lt:.62,gx:0,gy:.08,ps:1.02,sp:.45,by:-.4,bt:.95,mw:.95,mc:.75,mx:.35,bl:.45,hx:.07}};
const EKEY=Object.keys(E0);
/* ---------------- shader nét mặt ---------------- */
const FGL=`
uniform vec4 f0,f1,f2,f3,f4,f5;uniform vec3 ic0,ic1,ic2,brw,lsh;varying vec3 vFp;
float S1(float d,float a){return clamp(.5-d/a,0.,1.);}
float elp(vec2 q,vec2 r){float k=length(q/r);return (k-1.)*min(r.x,r.y);}
float seg(vec2 p,vec2 a,vec2 b,float r0,float r1){vec2 d=b-a;float h=clamp(dot(p-a,d)/dot(d,d),0.,1.);return length(p-a-d*h)-mix(r0,r1,h);}
float str4(vec2 q,float r){q=abs(q);return (pow(q.x,.55)+pow(q.y,.55))/pow(r,.55)-1.;}
`;
const FEYE1=`
/* mắt anime */
{float w=.097,h=.116;for(int i=0;i<2;i++){float s=i==0?-1.:1.;vec2 e=vec2(fp.x*s-.17,fp.y+.082);if(abs(e.x)>.17||abs(e.y)>.2)continue;
  float jo=f4.w,op=clamp(i==0?f0.x:f0.y,0.,1.35),tl=f0.w,x2=e.x/w,x=clamp(x2,-1.,1.);
  float yT=eTop(x,h,tl,op,jo),dT=(eTop(x+.02,h,tl,op,jo)-eTop(x-.02,h,tl,op,jo))/(.04*w),nT=1./sqrt(1.+dT*dT),yC=eTop(x,h,tl,0.,jo);
  float ab=pow(max(0.,1.-pow(abs(x-.04),2.5)),.7),yB=mix(yC,-h*(ab*.9-x*.03),clamp(op*1.5,0.,1.))+f0.z*(1.-jo)*h*.46*ab;yB=min(yB,yT);
  float in1=S1(max(max((e.y-yT)*nT,(yB-e.y)*.8),abs(e.x)-w),aa*1.3)*step(.02,op);
  vec3 wc=mix(vec3(1.),vec3(.72,.77,.93),smoothstep(-.075,.0,e.y-yT));
  float ps=f1.z;vec2 r=vec2(.066,.094)*ps,c=vec2(s*f1.x*.027-.006,f1.y*.03-.004),q=(e-c)/r;float d=length(q),ap=aa/r.x;
  vec3 ir=mix(ic2*1.05,ic1,smoothstep(-.95,-.2,q.y));ir=mix(ir,ic0,smoothstep(-.12,.78,q.y));
  float an=atan(q.x,q.y);ir*=.95+.09*sin(an*24.+sin(an*7.)*2.)*smoothstep(.4,.8,d)*(1.-smoothstep(.85,1.,d));
  ir+=ic2*.75*exp(-(q.x*q.x*2.6+(q.y+.66)*(q.y+.66)*7.));
  ir=mix(ir,ic0*.5,smoothstep(.84,.95,d));
  ir=mix(ir,ic0*.22,S1(length((q-vec2(0.,.08))/vec2(.4,.44))-1.,ap*2.4));
  ir+=ic2*.4*S1(abs(length((q-vec2(0.,.08))/vec2(.95,1.))-.66)-.035,ap*2.5)*smoothstep(.1,-.6,q.y);
  vec3 ey=mix(wc,ir,S1(d-1.,ap*1.4));ey*=mix(vec3(1.),vec3(.6,.55,.68),smoothstep(-.044,-.004,e.y-yT)*(1.-.5*jo));
  float tw=sin(f5.x*2.3)*.025,st=f1.w;vec2 h1=q-vec2(-s*.34,.44+tw),h2=q-vec2(s*.38,-.5-tw);
  float hh=max(S1(length(h1/vec2(.36,.28))-1.,ap*3.2),max(S1(length(h2/vec2(.17,.13))-1.,ap*6.),.85*S1(length((q-vec2(-s*.62,.02))/vec2(.09,.07))-1.,ap*9.)));
  hh=max(hh,st*max(S1(str4(h1*mat2(.98,.17,-.17,.98),.8+tw*4.),ap*3.),max(S1(str4(h2,.5-tw*3.),ap*4.),S1(str4(q-vec2(s*.52,.34),.3+tw*3.),ap*6.))));
  ey=mix(ey,vec3(1.),hh*S1(d-1.1,ap*2.));
  float wt=f4.z*S1(abs(e.y-yB-.012-.004*sin(e.x*60.+f5.x*5.))-.011,aa*2.);ey=mix(ey,vec3(.93,.98,1.),wt*.85);
  float eg=max(max((e.y-yT)*nT,(yB-e.y)*.8),abs(e.x)-w);col=mix(col,vec3(.55,.33,.33),.55*S1(abs(eg)-.0015,aa*1.6)*step(.2,op));col=mix(col,ey,in1);lit=mix(lit,0.,in1);gls=max(gls,in1*.6);
  /* hàng mi trên: dày dần ra đuôi, đuôi vểnh */
  float xe=.9,th=mix(.0036,.0135,smoothstep(-.95,.6,x2))*mix(.72,1.,op)*(1.-.3*jo);float ld=abs((e.y-yT)*nT-th*.6)-th;ld=max(ld,max(e.x-w*xe,-e.x-w*.955));
  vec2 oC=vec2(w*(xe-.03),eTop(xe-.03,h,tl,op,jo)+.004);float dy=mix(-.5,.42,clamp(op*1.25,0.,1.));dy=mix(dy,-.75,jo*(1.-min(1.,op)));
  float jw=jo*(1.-min(1.,op));ld=min(ld,seg(e,oC-vec2(.012,0.),oC+vec2(.036,.03*dy)*(1.-.75*jw),.0122*mix(.72,1.,op)*(1.-.45*jw),.0008));
  if(lsh.x>.5){vec2 b1=vec2(w*.78,eTop(.78,h,tl,op,jo)+.008),b2=vec2(w*.55,eTop(.55,h,tl,op,jo)+.01);ld=min(ld,seg(e,b1,b1+vec2(.036,.036*dy+.008),.0075,.0006));ld=min(ld,seg(e,b2,b2+vec2(.026,.04*dy+.008),.006,.0006));}
  float lm=S1(ld,aa*1.3);col=mix(col,mix(brw*.36,vec3(.12,.06,.08),.35),lm);lit=mix(lit,.2,lm);
  float lb=S1(abs((e.y-yB)*.85+.002)-.0024,aa*1.4)*smoothstep(-.35,.45,x2)*(1.-smoothstep(.72,.95,x2))*smoothstep(.15,.4,op);col=mix(col,brw*.6,lb*.7);
  float cr=S1(abs((e.y-yT)*nT-.03+.006*x2*x2)-.0019,aa*1.6)*smoothstep(-.8,-.35,x2)*(1.-smoothstep(.6,.95,x2))*smoothstep(.2,.5,op);col=mix(col,col*vec3(.78,.55,.52),cr*.8);
}}`;
const ETOP=`
float eTop(float x,float h,float tl,float op,float jo){float ar=pow(max(0.,1.-pow(abs(x+.04),2.9)),.6);float top=h*(ar+x*.08)+tl*x*h*.4*step(-2.,x);float yc=mix(-.5*h+.3*h*x*x,.26*h-.8*h*x*x,jo);return mix(yc,top,op);}
`;
const FMOUTH=`
/* miệng: đường cong, mở miệng, răng, lưỡi */
{vec2 m=vec2(fp.x-f4.x*.05-MX.x,fp.y-MX.y);float w=MX.z*f3.x,x=m.x/w,ax=min(1.,abs(x)),cv=f3.y,o=f3.z,ro=f3.w;m.y+=f4.x*.012*x;
  float wv=f5.w*.006*sin(x*7.+1.57);float yl=-cv*MX.w*(1.-ax*ax)*(1.-o*.55)+cv*MX.w*.35+wv;float hf=sqrt(max(0.,1.-ax*ax));
  float yU=yl+mix(0.,MX.z*1.05*hf,ro)*o,yD=yl-o*mix(MX.z*1.28*pow(max(0.,1.-pow(ax,2.4)),.7),MX.z*1.25*hf,ro);
  float sd=max(max(m.y-yU,yD-m.y),abs(m.x)-w),in1=S1(sd,aa*1.3)*step(.03,o);
  vec3 mc=mix(vec3(.52,.12,.16),vec3(.36,.05,.1),smoothstep(yD,yU,m.y));
  mc=mix(mc,vec3(.95,.45,.47),S1(elp(m-vec2(0.,yD+.002),vec2(w*.62,MX.z*.62*max(.3,o))),aa*1.5));
  mc=mix(mc,vec3(1.,.985,.97),S1(m.y*-1.+yU-MX.z*.34,aa*1.3)*(1.-ro)*smoothstep(.35,.6,o));
  col=mix(col,mc,in1);lit=mix(lit,.35,in1);
  float ln=S1(abs(m.y-yU)-mix(LW,LW*.7,o)*(1.-.5*ax*ax),aa*1.3)*step(abs(m.x),w);ln=max(ln,S1(length(vec2(abs(m.x)-w,m.y-yl))-LW*.95,aa*1.3));
  float l2=S1(abs(m.y-yD)-LW*.62,aa*1.3)*step(abs(m.x),w)*step(.03,o);
  col=mix(col,LC,max(ln,l2*.8)*(1.-.0*ro));
  /* mỏ chu ra khi dỗi, bóng dưới môi */
  col*=1.-.13*S1(elp(m-vec2(0.,-.034-o*MX.z*1.2),vec2(.026,.006)),aa*6.)*(1.-o);
}`;
const FBLUSH=`
{for(int i=0;i<2;i++){float s=i==0?-1.:1.;vec2 b=vec2(fp.x*s-BX.x,fp.y-BX.y);float d=length(b/BX.zw);float k=f4.y*BA;col=mix(col,vec3(1.,.42,.42),k*exp(-d*d*1.5));
  float ht=0.;for(int j=0;j<3;j++){vec2 a=vec2(-.026+float(j)*.024,-.012);ht=max(ht,S1(seg(b,a,a+vec2(.012,.026),.0024,.0018),aa*1.3));}col=mix(col,vec3(.93,.28,.33),ht*smoothstep(.8,1.3,f4.y)*HA);}}`;
const FTEAR=`
{float tt=fract(f5.x*.42),ta=f4.z;for(int i=0;i<2;i++){float s=i==0?-1.:1.,t2=fract(tt+float(i)*.45);vec2 p=vec2(fp.x*s-TX.x-.012*sin(t2*4.),fp.y-TX.y+t2*t2*.2);float r=.0125*smoothstep(0.,.18,t2)*(1.-smoothstep(.86,1.,t2));float d=length(p*vec2(1.,p.y>0.?.52:1.))-r;float k=S1(d,aa*1.4)*ta*step(.001,r);col=mix(col,vec3(.66,.87,1.),k*.86);col=mix(col,vec3(1.),k*S1(length(p-vec2(-.004,-.003))-r*.36,aa*1.5));lit=mix(lit,.2,k);gls=max(gls,k);}
 float sw=f5.y;vec2 q=vec2(fp.x-.255,fp.y-.15-.01*sin(f5.x*2.));float d=length(q*vec2(1.,q.y>0.?.5:1.))-.02;float k=S1(d,aa*1.4)*sw;col=mix(col,vec3(.7,.9,1.),k*.9);col=mix(col,vec3(1.),k*S1(length(q-vec2(-.006,-.004))-.0065,aa*1.5));}`;
const FEYE2=`
/* mắt bánh bao: hạt đậu bóng, đổi hình theo cảm xúc */
{for(int i=0;i<2;i++){float s=i==0?-1.:1.;vec2 e=vec2(fp.x*s-.152,fp.y+.088);float o=(i==0?f0.x:f0.y),jo=f4.w,ps=f1.z;vec2 g=vec2(s*f1.x*.022,f1.y*.022);vec2 q=e-g;
  float big=1.+.55*f4.z+.35*f1.w+max(0.,o-1.)*.9;vec2 r=vec2(.047,.061)*big*mix(1.,ps,.5);float cut=clamp(o,0.,1.);
  /* mí cắt ngang theo cảm xúc */
  float lidY=mix(-r.y*.2,r.y*1.05,cut)+f0.w*q.x*.75;float d=elp(q,r);d=max(d,q.y-lidY);float in1=S1(d,aa*1.2)*step(.06,o)*(1.-smoothstep(.6,1.,jo));
  vec3 ec=mix(vec3(.13,.08,.1),ic1*.55,smoothstep(.2*r.y,-r.y,q.y)*.75);
  float tw=sin(f5.x*2.3+float(i))*.04;
  vec2 h1=q/r-vec2(-s*.32,.4),h2=q/r-vec2(s*.34,-.42);float hh=max(S1(length(h1)-.33,aa/r.x*1.5),S1(length(h2)-.16-tw,aa/r.x*1.5));hh=max(hh,f1.w*S1(str4(h1,.85+tw*3.),aa/r.x*2.));hh=max(hh,f4.z*S1(length(q/r-vec2(s*.05,-.62-tw))-.2,aa/r.x*2.));
  ec=mix(ec,vec3(1.),hh);col=mix(col,ec,in1);lit=mix(lit,.1,in1);gls=max(gls,in1*.4);
  /* nhắm mắt: cong lên khi vui, cong xuống khi chớp */
  float x=e.x/.058,ya=mix(-.012+.018*x*x,.026-.042*x*x,jo),ln=S1(max(abs(e.y-ya)-.0098*(1.-.35*x*x),abs(e.x)-.06),aa*1.2)*(1.-smoothstep(.02,.16,o*(1.-jo)));col=mix(col,vec3(.16,.09,.11),ln);
  /* mí thẳng khi dỗi, quyết tâm */
  float lk=smoothstep(.96,.85,o)*(1.-jo)*step(.16,o);col=mix(col,vec3(.16,.09,.11),lk*S1(max(abs(q.y-lidY)-.0052,abs(q.x)-r.x*1.25),aa*1.2));
  /* lông mày ngắn */
  float ra=i==0?f2.x:f2.y;vec2 b=vec2(fp.x*s-.152,fp.y-.028-ra*.045);float bt=f2.z*.45;b=vec2(b.x*cos(bt)+b.y*sin(bt),-b.x*sin(bt)+b.y*cos(bt));float bm=S1(seg(b,vec2(-.03,0.),vec2(.03,-.003),.0098,.006),aa*1.3);col=mix(col,brw*.7,bm*clamp(.55+abs(f2.z)+abs(ra)*.8,0.,1.));
}}`;
const FEYE0=`
/* bóng quanh hốc mắt cho kiểu phim: khối mắt thật nằm trong hốc */
{for(int i=0;i<2;i++){float s=i==0?-1.:1.;vec2 e=vec2(fp.x*s-.155,fp.y+.03);float d=length(e/vec2(.138,.15));col*=1.-.0*d;}
 col=mix(col,vec3(1.,.5,.42),.16*exp(-dot(fp-vec2(0.,-.125),fp-vec2(0.,-.125))*520.));}`;
/* khung chung: b mã phong cách; toon: tô mảng */
function skinM5(st,tone,ic,hc,girl){const m=new T.MeshStandardMaterial({color:tone,roughness:st===1?.75:.52,metalness:0,envMap:matP.envMap,envMapIntensity:st===1?.12:.45});
  const u={f0:{value:new T.Vector4(1,1,0,0)},f1:{value:new T.Vector4(0,0,1,0)},f2:{value:new T.Vector4()},f3:{value:new T.Vector4(1,.5,0,0)},f4:{value:new T.Vector4(0,.5,0,0)},f5:{value:new T.Vector4()},pf:{value:0},ic0:{value:new T.Color(ic[2])},ic1:{value:new T.Color(ic[1])},ic2:{value:new T.Color(ic[0])},brw:{value:new T.Color(hc)},lsh:{value:new T.Vector3(girl?1:0,0,0)}};m.userData.u=u;
  const K=[`#define MX vec4(0.,-.222,.072,.052)\n#define LW .0046\n#define LC vec3(.42,.12,.13)\n#define BX vec4(.24,-.16,.075,.055)\n#define BA .42\n#define HA 0.\n#define TX vec2(.172,-.12)`,
    `#define MX vec4(0.,-.24,.056,.036)\n#define LW .0044\n#define LC vec3(.36,.1,.12)\n#define BX vec4(.232,-.2,.056,.03)\n#define BA .62\n#define HA 1.\n#define TX vec2(.185,-.19)`,
    `#define MX vec4(0.,-.146,.046,.036)\n#define LW .0066\n#define LC vec3(.3,.12,.13)\n#define BX vec4(.248,-.168,.066,.042)\n#define BA .95\n#define HA .8\n#define TX vec2(.17,-.14)`][st];
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vFp;uniform float pf;').replace('#include <begin_vertex>','#include <begin_vertex>\nvFp=position;{float ck=exp(-pow((abs(position.x)-.23)/.12,2.)-pow((position.y+.2)/.1,2.))*step(0.,position.z+.1);transformed+=normal*ck*pf*.05;}');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+K+FGL+(st===1?ETOP:'')).replace('#include <color_fragment>',`#include <color_fragment>
float lit=1.,gls=0.;vec3 col=diffuseColor.rgb;{vec2 fp=vec2(atan(vFp.x,vFp.z),atan(vFp.y,length(vFp.xz)))*.42;
 vec2 fw=fwidth(fp);float aa=max(1e-4,(fw.x+fw.y)*.62);if(vFp.z>0.){
 ${FBLUSH}
 ${st===0?FEYE0:''}
 ${FMOUTH}
 ${st===1?FEYE1:st===2?FEYE2:''}
 ${FTEAR}
 ${st===1?'col=mix(col,col*vec3(.86,.66,.62),.5*S1(seg(fp,vec2(.004,-.108),vec2(.011,-.116),.0035,.0012),aa*1.6));':''}
 }}
diffuseColor.rgb=col;`).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.12,gls);')
     .replace('#include <opaque_fragment>',(st===1?`{vec3 Ld=vec3(.35,.75,.55);
#if NUM_DIR_LIGHTS > 0
Ld=directionalLights[0].direction;
#endif
float nl=dot(normal,normalize(Ld)),rp=smoothstep(-.06,.06,nl+.12);vec3 shd=diffuseColor.rgb*vec3(.86,.68,.68);float fr=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
vec3 tn=mix(shd,diffuseColor.rgb*1.03,rp)+vec3(1.,.8,.75)*fr*.16;outgoingLight=mix(diffuseColor.rgb,tn,lit);}`
      :`{float fr=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),2.4);vec3 sss=diffuseColor.rgb*vec3(1.,.55,.42)*fr*.3;vec3 lt=outgoingLight/max(diffuseColor.rgb,vec3(.03));float L=dot(lt,vec3(.3,.55,.15));lt=mix(vec3(L),lt,.3);outgoingLight=mix(diffuseColor.rgb*1.02+reflectedLight.directSpecular*.6,diffuseColor.rgb*(lt*.62+.32)+sss,lit);}`)+'\n#include <opaque_fragment>')};
  m.customProgramCacheKey=()=>'av5'+st;return m}
/* ---------------- ống có độ dày thay đổi: lông mày, mi, râu ---------------- */
function tubeT(pts,rf,n=14,m=8,fl=1){const cv=new T.CatmullRomCurve3(pts,false,'centripetal'),P=[],ix=[],p=new T.Vector3(),tg=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3();
  for(let i=0;i<=n;i++){const t=i/n;cv.getPoint(t,p);cv.getTangent(t,tg);a.set(0,0,1).addScaledVector(tg,-tg.z).normalize();b.crossVectors(tg,a);const r=rf(t);for(let j=0;j<m;j++){const q=j/m*TAU,c=Math.cos(q)*r,s=Math.sin(q)*r*fl;P.push(p.x+b.x*c+a.x*s,p.y+b.y*c+a.y*s,p.z+b.z*c+a.z*s);if(i<n){const k=i*m+j,l=i*m+(j+1)%m;ix.push(k,l,k+m,l,l+m,k+m)}}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(ix);g.computeVertexNormals();return g}
/* ---------------- tóc: từng lọn là một dải cong thuôn đuôi ---------------- */
const prof=(t,q)=>t<.3?q+(1-q)*Math.sin(t/.3*PI/2):Math.pow(Math.max(0,1-Math.pow((t-.3)/.7,1.7)),.82);
class HairB{constructor(){this.p=[];this.n=[];this.c=[];this.h=[];this.k=0}
  geo(g,col,hl=[.9,0,0]){const q=g.index?g.toNonIndexed():g,P=q.attributes.position,N=q.attributes.normal,C=new T.Color(col);for(let i=0;i<P.count;i++){this.p.push(P.getX(i),P.getY(i),P.getZ(i));this.n.push(N.getX(i),N.getY(i),N.getZ(i));this.c.push(C.r,C.g,C.b);this.h.push(...hl)}}
  lock(pts,W,th,col,o={}){const cv=new T.CatmullRomCurve3(pts,false,'centripetal'),n=o.n||16,m=10,P=[],H=[],ix=[],p=new T.Vector3(),tg=new T.Vector3(),nr=new T.Vector3(),sd=new T.Vector3(),ct=o.c||new T.Vector3(0,-.02,0),rn=(Math.sin(++this.k*127.1)*43758.5%1+1)%1,cu=o.cu==null?.9:o.cu;
    for(let i=0;i<=n;i++){const t=i/n;cv.getPoint(t,p);cv.getTangent(t,tg);nr.copy(p).sub(ct);nr.addScaledVector(tg,-nr.dot(tg)).normalize();if(o.tw)nr.applyAxisAngle(tg,o.tw*t);sd.crossVectors(tg,nr).normalize();const f=prof(t,o.q==null?.62:o.q),w=W*f,h=th*(.4+.6*f)*(i===n?.05:1);
      for(let j=0;j<=m;j++){const a=j/m*TAU,c=Math.cos(a),s=Math.sin(a),up=(s>0?Math.pow(s,.75):s*.4)*h-c*c*w*w*cu;P.push(p.x+sd.x*c*w+nr.x*up,p.y+sd.y*c*w+nr.y*up,p.z+sd.z*c*w+nr.z*up);H.push(t,s>=-.01?c:2,rn)}}
    const M1=m+1;for(let i=0;i<n;i++)for(let j=0;j<m;j++){const k=i*M1+j;ix.push(k,k+1,k+M1,k+1,k+M1+1,k+M1)}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(ix);g.computeVertexNormals();const N=g.attributes.normal;for(let i=0;i<=n;i++){const a=i*M1,b=a+m;const x=N.getX(a)+N.getX(b),y=N.getY(a)+N.getY(b),z=N.getZ(a)+N.getZ(b),l=Math.hypot(x,y,z)||1;N.setXYZ(a,x/l,y/l,z/l);N.setXYZ(b,x/l,y/l,z/l)}
    const C=new T.Color(col),D=new T.Color(o.tip||this.tip||col);const v=1+(rn-.5)*.12;for(const k of ix){this.p.push(P[k*3],P[k*3+1],P[k*3+2]);this.n.push(N.getX(k),N.getY(k),N.getZ(k));const t=H[k*3],e=Math.pow(t,1.6),dk=(.74+.26*Math.min(1,t*3.2))*v;this.c.push((C.r+(D.r-C.r)*e)*dk,(C.g+(D.g-C.g)*e)*dk,(C.b+(D.b-C.b)*e)*dk);this.h.push(t,H[k*3+1],rn)}}
  /* đội mũ: ép phần tóc trên đỉnh xuống */
  cov(){const p=this.p;for(let i=0;i<p.length;i+=3)if(p[i+1]>.16&&Math.hypot(p[i],p[i+2])<.6){const d=p[i+1]-.16,f=Math.max(.72,1-d*.62);p[i]*=f;p[i+2]*=f;p[i+1]=.16+d*.76}}
  mesh(mat){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));g.setAttribute('hl',new T.Float32BufferAttribute(this.h,3));const m=new T.Mesh(g,mat);m.castShadow=true;m.receiveShadow=true;return m}}
const dg=PI/180,SS=(a,e,r)=>vS(a*dg,e*dg,r);
/* chỏm tóc ôm sọ; line(a): chân tóc theo góc quanh đầu (độ) */
function capG(line,r=.447){const g=new T.SphereGeometry(1,64,44),P=g.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),a=Math.atan2(x,z)/dg,e=Math.asin(clamp(y,-1,1))/dg,l=line(Math.abs(a)),q=clamp((l-e)/9,0,1),R=r-(.05+.03*q)*q;P.setXYZ(i,x*R*1.0,y*R*.985,z*R)}g.computeVertexNormals();return g}
/* lớp tóc sau: mỗi lọn đi từ xoáy xuống; eE(k): độ cao đuôi tóc, k 0 giữa gáy .. 1 sát tai */
const backH=(B,c,rows,a0,eE,o={})=>{for(let r=0;r<rows;r++){const N=o.N||13;for(let i=0;i<N;i++){const a=a0+(360-2*a0)*(i+(r%2)*.5)/(N-1+.5),k=Math.min(1,Math.abs(180-a)/(180-a0)),j=((i*37+r*11)%7-3)*1.3,e=eE(k)+r*(o.st||23)+((i*13+r*5)%5-2)*1.6,m=q=>78+(e-78)*q;B.lock([SS(a,78,.446),SS(a,m(.36),.492+r*.013),SS(a+j*.5,m(.74),.499+r*.014),SS(a+j*1.6,e,(o.tp||.474)+r*.017)],o.W||.082,.034,c,{q:.55})}}};
const HS={
 /* nam: mái lệch bồng */
 0:{n:'Mái lệch',f(B,c,c2,u0){B.geo(capG(a=>a<62?63:a<88?63-(a-62)*2.2:a<104?6:-24-Math.min(12,(a-104)*.3)),c2);
   backH(B,c,3,78,k=>-34+36*Math.pow(k,1.5));
   for(const s of[-1,1]){B.lock([SS(s*62,64,.45),SS(s*76,36,.487),SS(s*79,10,.468),SS(s*76,-9,.442)],.05,.024,c);B.lock([SS(s*78,70,.45),SS(s*92,38,.497),SS(s*95,16,.482),SS(s*93,0,.47)],.062,.028,c)}
   for(let i=0;i<6;i++){const a=-72+i*36;B.lock([SS(24+a*.12,68,.452),SS(24+a*.7,80,.53),SS(180-a*.55,68,.528),SS(180-a*.8,40,.502)],.085,.038,c,{q:.55})}
   for(let i=0;i<6;i++){const u=i/5;B.lock([SS(27-u*6,70,.45),SS(10-u*34,61-u*7,.548-u*.022),SS(-4-u*52,40-u*10,.54-u*.03),SS(-7-u*70,17+u0-u*(17+u0*.55),.478-u*.012)],.08-u*.008,.036,c,{q:.5})}
   for(let i=0;i<4;i++){const u=i/3;B.lock([SS(29+u*6,70,.45),SS(41+u*18,60-u*5,.535),SS(52+u*24,38-u*9,.518),SS(47+u*34,20+u0*.6-u*14,.476)],.068,.032,c,{q:.5})}
   B.lock([V3(.03,.44,-.03),V3(.01,.53,.0),V3(-.055,.585,.035),V3(-.125,.565,.085)],.03,.02,c,{q:.8,cu:0});B.lock([V3(.05,.44,-.05),V3(.08,.51,-.05),V3(.14,.545,-.03)],.024,.016,c,{q:.8,cu:0})}},
 /* nữ: dài, mái thưa */
 1:{n:'Dài mái thưa',f(B,c,c2,u0){B.geo(capG(a=>a<56?63:a<82?63-(a-56)*2.4:-24),c2);
   for(let r=0;r<2;r++)for(let i=0;i<11;i++){const a=102+i*15.6+(r?7:0),s=Math.sin(a*dg),k=Math.cos(a*dg),j=(i*29%5-2)*.012;B.lock([SS(a,76-r*10,.448),SS(a,38-r*12,.505),SS(a,0,.502),V3(s*.42+j,-.42,k*.35-.03),V3(s*.385+j*2,-.7-(i%3)*.03,k*.33-.05),V3(s*.32+j*4,-.88+(i%2)*.05,k*.35-.06)],.088,.032,c,{n:22,q:.7})}
   for(const s of[-1,1]){B.lock([SS(s*62,66,.45),SS(s*80,36,.5),SS(s*88,0,.5),V3(s*.42,-.34,.03),V3(s*.375,-.58,.05),V3(s*.32,-.74,.09)],.08,.032,c,{n:22,q:.6});
     B.lock([SS(s*12,76,.45),SS(s*40,56,.527),SS(s*57,20,.522),V3(s*.41,-.16,.2),V3(s*.375,-.37,.215),V3(s*.29,-.52,.24)],.064,.03,c,{n:22,q:.45});B.lock([SS(s*20,74,.45),SS(s*50,50,.515),SS(s*69,14,.512),V3(s*.44,-.2,.11),V3(s*.4,-.42,.13),V3(s*.34,-.6,.16)],.068,.03,c,{n:22,q:.45})}
   [[-34,-31,5,.042],[-23,-20,10,.038],[-11.5,-9.5,7,.038],[.5,-1.5,11,.036],[11.5,10,7,.038],[23,20.5,10,.038],[34,32,5,.042]].forEach(q=>B.lock([SS(q[0]*.35,76,.45),SS(q[0]*.75,57,.512),SS(q[0],33+u0*.6,.505),SS(q[1]*1.02,q[2]+u0,.462)],q[3],.022,c,{q:.55}));
   for(let i=0;i<5;i++){const a=-64+i*32;B.lock([SS(0,84,.45),SS(180-a*.4,82,.5),SS(180-a*.8,52,.515),SS(180-a,22,.508)],.088,.036,c)}}},
 /* nữ: bob cúp */
 2:{n:'Bob cúp',f(B,c,c2,u0){B.geo(capG(a=>a<56?63:a<82?63-(a-56)*2.4:-26),c2);
   for(let r=0;r<2;r++)for(let i=0;i<13;i++){const a=88+i*15.3+(r?7:0),s=Math.sin(a*dg),k=Math.cos(a*dg);B.lock([SS(a,76-r*12,.448),SS(a,40-r*12,.512),SS(a,2,.528),V3(s*.485,-.27,k*.44-.01),V3(s*.385,-.42,k*.36)],.092,.036,c,{n:20,q:.7})}
   for(const s of[-1,1]){B.lock([SS(s*14,76,.45),SS(s*44,55,.53),SS(s*61,16,.535),V3(s*.452,-.17,.17),V3(s*.415,-.33,.2),V3(s*.345,-.425,.215)],.076,.034,c,{n:20,q:.45});B.lock([SS(s*28,74,.45),SS(s*62,48,.522),SS(s*80,8,.532),V3(s*.48,-.22,.05),V3(s*.43,-.37,.07),V3(s*.36,-.44,.09)],.084,.034,c,{n:20,q:.5})}
   for(let i=0;i<7;i++){const a=-39+i*13;B.lock([SS(a*.4,76,.45),SS(a*.8,57,.515),SS(a,34+u0*.5,.51),SS(a*1.02,12+u0-Math.abs(a)*.12,.466)],.054,.026,c,{q:.6})}
   for(let i=0;i<5;i++){const a=-64+i*32;B.lock([SS(0,84,.45),SS(180-a*.4,82,.502),SS(180-a*.8,52,.522),SS(180-a,22,.52)],.09,.036,c)}}},
 /* nữ: đuôi ngựa cao */
 3:{n:'Đuôi ngựa',f(B,c,c2,u0){B.geo(capG(a=>a<56?62:a<84?62-(a-56)*2.3:-24),c2);
   for(let i=0;i<22;i++){const a=60+i*11.4,j=i%2;B.lock([SS(a,-22+Math.abs(180-a)*.2,.446),SS(a,14,.472),SS(a*.6+72,48,.48),SS(180,66+j*2,.495)],.07,.026,c,{q:.9})}
   for(let i=0;i<9;i++){const a=i/9*TAU,R1=.055;B.lock([V3(Math.sin(a)*R1,.42+Math.cos(a)*R1*.6,-.24),V3(Math.sin(a)*.12,.56+Math.cos(a)*.08,-.42),V3(Math.sin(a)*.17,.36+Math.cos(a)*.06,-.62),V3(Math.sin(a)*.14,.02,-.66),V3(Math.sin(a)*.08+.02,-.32+(i%3)*.05,-.56)],.082,.04,c,{n:22,q:.6,c:V3(0,.2,-.42)})}
   for(const s of[-1,1]){B.lock([SS(s*10,76,.45),SS(s*38,55,.52),SS(s*55,20,.512),V3(s*.4,-.15,.2),V3(s*.365,-.36,.225)],.052,.026,c,{q:.45});B.lock([SS(s*22,74,.45),SS(s*58,48,.5),SS(s*77,18,.488),SS(s*83,-4,.462)],.066,.028,c,{q:.55})}
   for(let i=0;i<5;i++){const a=-26+i*13;B.lock([SS(8+a*.3,76,.45),SS(6+a*.8,57,.52),SS(-4+a*1.1,34+u0*.5,.512),SS(-12+a*1.25,12+u0+Math.abs(a)*.05,.466)],.052,.026,c,{q:.5})}}}};
function hairMat5(st){return M('hm5'+st,()=>{const m=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:st===1?.7:.46,metalness:0,envMap:matP.envMap,envMapIntensity:st===1?.1:.5});
  m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 hl;varying vec3 vHl;varying vec3 vHp;').replace('#include <begin_vertex>','#include <begin_vertex>\nvHl=hl;vHp=position;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vHl;varying vec3 vHp;').replace('#include <opaque_fragment>',`{float ac=abs(vHl.y),vis=1.-step(1.5,ac);float fr=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
${st===1?`vec3 Ld=vec3(.35,.75,.55);
#if NUM_DIR_LIGHTS > 0
Ld=directionalLights[0].direction;
#endif
float nl=dot(normal,normalize(Ld)),rp=smoothstep(-.05,.07,nl);vec3 b=diffuseColor.rgb*(.95+.07*sin(vHl.y*17.+vHl.z*50.)*vis);vec3 tn=mix(b*vec3(.58,.5,.66),b*1.12,rp);
float el=asin(clamp(vHp.y/max(.2,length(vHp)),-1.,1.))+(vHl.z-.5)*.07,e1=.79-.12*ac*ac,e0=e1-.16+.13*ac;float bd=smoothstep(e0-.014,e0+.014,el)*(1.-smoothstep(e1-.014,e1+.014,el))*vis*smoothstep(-.3,.2,nl)*step(-.05,vHp.y);
tn=mix(tn,b*1.5+vec3(.32,.27,.3),bd*.62);tn+=(b*.9+.06)*fr*.4;outgoingLight=tn;`
:`float nv=dot(normal,normalize(vViewPosition));float el=asin(clamp(vHp.y/max(.2,length(vHp)),-1.,1.))+(vHl.z-.5)*.1;float fl=.78+.34*sin(vHl.y*9.+vHl.z*40.);float g=(exp(-pow((el-.74)/.15,2.))*.8+exp(-pow((el-.32)/.08,2.))*.22+exp(-pow((vHp.y+.5)/.1,2.))*.25)*vis*(1.-.75*ac*ac)*fl;outgoingLight*=.93+.12*sin(vHl.y*21.+vHl.z*60.)*vis;outgoingLight+=(diffuseColor.rgb*1.6+.05)*g*${st===0?'.85':'.45'}*max(0.,nv);outgoingLight+=diffuseColor.rgb*fr*.5;`}}
#include <opaque_fragment>`)};m.customProgramCacheKey=()=>'hr5'+st;return m})}
/* ---------------- mắt khối cho kiểu điện ảnh ---------------- */
const RE=.19,RA=.617;/* bán kính nhãn cầu, góc từ giữa mắt tới khóe */
/* rq: E0 độ cao khóe, C độ cong, T nghiêng, dấu (+1 mí trên, -1 mí dưới) */
const RIM=`uniform vec4 rq;uniform float rk;attribute vec3 ld;attribute vec2 lf;varying vec2 vLd;
float rimE(float a){float x=a/${'${RA}'};return rq.x+rq.z*x*rk+rq.y*(1.-pow(abs(x),2.5));}vec3 dirE(float a,float e){return vec3(sin(a)*cos(e),sin(e),cos(a)*cos(e));}`.replace('${RA}',RA);
const lidG5=()=>M('lidg',()=>{const n=30,m=12,P=[],L=[],ix=[];for(let i=0;i<=m;i++)for(let j=0;j<=n;j++){const a=-1.08+2.16*j/n,v=Math.pow(i/m,1.7);P.push(Math.sin(a)*RE,v*.1,Math.cos(a)*RE);L.push(a,v,0);if(i<m&&j<n){const k=i*(n+1)+j;ix.push(k,k+1,k+n+1,k+1,k+n+2,k+n+1)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(P,3));g.setAttribute('ld',new T.Float32BufferAttribute(L,3));g.setAttribute('lf',new T.Float32BufferAttribute(new Float32Array(P.length/3*2),2));g.setIndex(ix);return g});
/* nét mi: mỗi nét là chuỗi điểm [góc, nâng, nhô, dày] bám theo mép mí */
const lashG5=girl=>M('lashg'+girl,()=>{const P=[],L=[],F=[],ix=[],m=7,S1=[];const st=(n,f)=>S1.push(Array.from({length:n+1},(_,i)=>f(i/n)));
  st(26,t=>{const a=-.6+t*1.27;return[a,t>.86?(t-.86)*.075:0,.0015+(t>.86?(t-.86)*.05:0),(.0022+.0068*Math.pow(Math.sin(PI*Math.min(1,.06+t*.62)),1.1))*(t>.9?Math.max(.05,1-(t-.9)*9.5):1)*(girl?1.15:.9)]});
  if(girl)[[.56,.13,.03],[.42,.1,.031],[.27,.065,.027]].forEach(([a,da,l])=>st(7,t=>[a+da*t,l*Math.pow(t,1.35),.014*Math.sin(t*1.7),.0052*(1-t*.9)]));
  for(const q of S1){const b=P.length/3;q.forEach((r,i)=>{for(let j=0;j<m;j++){P.push(Math.sin(r[0])*RE,0,Math.cos(r[0])*RE);L.push(r[0],j/m*TAU,r[3]);F.push(r[1],r[2]);if(i<q.length-1){const k=b+i*m+j,l=b+i*m+(j+1)%m;ix.push(k,l,k+m,l,l+m,k+m)}}})}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(P,3));g.setAttribute('ld',new T.Float32BufferAttribute(L,3));g.setAttribute('lf',new T.Float32BufferAttribute(F,2));g.setIndex(ix);return g});
function rimM5(col,u,lash){const m=new T.MeshStandardMaterial({color:col,roughness:lash?.6:.52,metalness:0,envMap:matP.envMap,envMapIntensity:lash?.1:.45,side:T.DoubleSide});m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+RIM).replace('#include <beginnormal_vertex>',lash?`vec3 lp,objectNormal;{float a=ld.x*rk,e=rimE(a);vec3 d=dirE(a,e),up=normalize(vec3(-d.x*d.y,1.-d.y*d.y,-d.z*d.y));lp=d*${(RE*1.036).toFixed(4)}+up*(lf.x-.001)+d*lf.y;vec3 o=d*cos(ld.y)*.6+up*sin(ld.y);lp+=o*ld.z;objectNormal=normalize(o);vLd=vec2(0.);}`
      :`vec3 lp,objectNormal;{float a=ld.x,v=ld.y,e=rimE(a),el=e+(rq.w*1.3-e)*v;vec3 d=dirE(a,el);lp=d*${RE}*(1.002+.034*smoothstep(0.,.05,v));lp*=1.-.13*max(smoothstep(.68,1.0,abs(a)),smoothstep(.112,.165,length(lp.xy)));vec3 hn=normalize(vec3(lp.x*1.05,lp.y*1.05,.4));objectNormal=normalize(mix(d,hn,max(.72,smoothstep(.06,.105,length(lp.xy)))));vLd=vec2(v*(rq.w*1.3-e),a);}`).replace('#include <begin_vertex>','vec3 transformed=lp;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vLd;');
    if(!lash)s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n{float k=abs(vLd.x);if(vLd.x>0.){float cr=exp(-pow((k-.17)/.022,2.))*smoothstep(.62,.35,abs(vLd.y+.02));diffuseColor.rgb*=1.-.2*cr;}diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.98,.8,.77),(vLd.x>0.?.34:.1)*smoothstep(.09,.0,k));}').replace('#include <opaque_fragment>','{float fr=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),2.4);vec3 lt=outgoingLight/max(diffuseColor.rgb,vec3(.03));float L=dot(lt,vec3(.3,.55,.15));lt=mix(vec3(L),lt,.3);outgoingLight=diffuseColor.rgb*(lt*.62+.32)+diffuseColor.rgb*vec3(1.,.55,.42)*fr*.2;}\n#include <opaque_fragment>')};
  m.customProgramCacheKey=()=>'rm5'+(lash?1:0);return m}
function ballM5(ic,ru){const u={gz:{value:V3(0,0,1)},qs:{value:new T.Vector4(1,0,0,0)},rq:ru.rq,rk:ru.rk,ic0:{value:new T.Color(ic[2])},ic1:{value:new T.Color(ic[1])},ic2:{value:new T.Color(ic[0])}},m=new T.MeshStandardMaterial({color:'#ffffff',roughness:.07,metalness:0,envMap:matP.envMap,envMapIntensity:.5});m.userData.u=u;
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vFp;').replace('#include <begin_vertex>','#include <begin_vertex>\nvFp=position;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vFp;uniform vec3 gz,ic0,ic1,ic2;uniform vec4 qs,rq;uniform float rk;float S1(float d,float a){return clamp(.5-d/a,0.,1.);}float str4(vec2 q,float r){q=abs(q);return (pow(q.x,.55)+pow(q.y,.55))/pow(r,.55)-1.;}')
    .replace('#include <color_fragment>',`float glw=0.;{vec3 n=normalize(vFp),rx=normalize(cross(vec3(0.,1.,0.),gz)),ry=cross(gz,rx);vec2 q=vec2(dot(n,rx),dot(n,ry))/.372;float d=length(q);float aa=max(1e-4,length(fwidth(q)));
 vec3 w=mix(vec3(1.,.985,.97),vec3(.93,.84,.83),smoothstep(1.15,1.75,d));
 float an=atan(q.x,q.y);vec3 ir=mix(ic1,ic0,smoothstep(.55,.98,d));ir=mix(ir,ic2,.75*exp(-pow((d-.5)/.16,2.)));ir*=.86+.2*sin(an*26.+sin(an*9.)*1.6)*smoothstep(.36,.6,d);
 vec2 cq=q-vec2(.18,-.5);ir+=ic2*.95*exp(-dot(cq,cq)*4.2);ir*=1.-.35*smoothstep(-.1,.9,q.y);
 float pr=.4/max(.6,qs.x)*mix(1.,1.18,qs.y);ir=mix(ir,vec3(.03,.02,.03),S1(d-pr,aa*1.6));ir=mix(ir,ic0*.4,smoothstep(.86,1.,d));
 vec3 c=mix(w,ir,S1(d-1.,aa*1.8));{float xa=atan(n.x,n.z)/.617,re=rq.x+rq.z*xa*rk+rq.y*(1.-pow(abs(xa),2.5));c*=mix(1.,.5,smoothstep(re-.26,re+.02,asin(clamp(n.y,-1.,1.))));c*=mix(.72,1.,smoothstep(1.05,.75,abs(xa)));}
 float tw=sin(qs.w*2.1)*.03;float h=max(S1(length((q-vec2(-.34,.4+tw))/vec2(1.,1.12))-.235,aa*1.5),.9*S1(length(q-vec2(.36,-.36-tw))-.1,aa*1.5));h=max(h,.7*S1(length(q-vec2(-.02,.62))-.055,aa*1.5));h=max(h,qs.y*max(S1(str4(q-vec2(-.34,.4),.62+tw*3.),aa*3.),S1(str4(q-vec2(.36,-.36),.36-tw*2.),aa*4.)));c=mix(c,vec3(1.),h);
 c=mix(c,vec3(.86,.95,1.),qs.z*.55*smoothstep(-.3,-.42,n.y));glw=h;diffuseColor.rgb=c;}`)
    .replace('#include <opaque_fragment>','outgoingLight=mix(diffuseColor.rgb*.72+outgoingLight*.36,vec3(1.),glw);\n#include <opaque_fragment>')};m.customProgramCacheKey=()=>'bl5';return m}
const plainM5=(tone,k=1)=>{const m=new T.MeshStandardMaterial({color:new T.Color(tone).multiplyScalar(k),roughness:.52,metalness:0,envMap:matP.envMap,envMapIntensity:.45,side:T.DoubleSide});m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`{float fr=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),2.4);vec3 lt=outgoingLight/max(diffuseColor.rgb,vec3(.03));float L=dot(lt,vec3(.3,.55,.15));lt=mix(vec3(L),lt,.3);outgoingLight=diffuseColor.rgb*(lt*.62+.32)+diffuseColor.rgb*vec3(1.,.55,.42)*fr*.3;}\n#include <opaque_fragment>`)};m.customProgramCacheKey=()=>'pl5';return m};
/* ---------------- dựng đầu ---------------- */
const IC5=[['#c98a52','#7d4a26','#2c150c'],['#8f7a70','#4a3a36','#171012'],['#8fd3ff','#2f86d8','#0f2f66'],['#a6e07e','#3f9a52','#123f22'],['#d3b0ff','#8152cc','#2f1a63'],['#ffd66e','#cf8a22','#5e3208']];
function head5(o){/* o: st kiểu mặt, tone, ic màu mắt, hair, hc màu tóc, girl, glasses */
  const g=new T.Group(),tone=o.tone||'#ffdcc2',ic=IC5[o.ic|0],hc=o.hc||'#33232a',st=o.st|0,sk=skinM5(st,tone,ic,hc,o.girl),face=new T.Mesh(headG5(st),sk),U=sk.userData.u,ey=[];face.castShadow=true;face.receiveShadow=st!==1;g.add(face);const own=[sk];
  /* tai */
  const pm=st===1?null:plainM5(tone),em=pm||(()=>{const m=new T.MeshStandardMaterial({color:tone,roughness:.75,envMapIntensity:0});m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`{vec3 Ld=vec3(.35,.75,.55);
#if NUM_DIR_LIGHTS > 0
Ld=directionalLights[0].direction;
#endif
float rp=smoothstep(-.06,.06,dot(normal,normalize(Ld))+.12);outgoingLight=mix(diffuseColor.rgb*vec3(.86,.68,.68),diffuseColor.rgb*1.03,rp);}\n#include <opaque_fragment>`)};m.customProgramCacheKey=()=>'ea5';return m})();own.push(em);
  const e2=new T.Color(tone).lerp(new T.Color('#e8806c'),.32);const im=new T.MeshStandardMaterial({color:e2,roughness:.7});own.push(im);
  for(const k of[-1,1]){const eg=new T.Group();const a=new T.Mesh(M('ear5',()=>{const q=new T.SphereGeometry(1,24,18),P=q.attributes.position;for(let i=0;i<P.count;i++){const y=P.getY(i),z=P.getZ(i);P.setXYZ(i,P.getX(i)*(.032+.008*y),y*.082*(y<0?.88:1.05),z*(.05+.018*y))}q.computeVertexNormals();return q}),em),b=new T.Mesh(M('ear5b',()=>{const q=new T.SphereGeometry(1,18,14);q.scale(.02,.046,.027);return q}),im);b.position.set(k*.019,.006,.004);eg.add(a,b);eg.position.set(k*(st===2?.418:.41),-.075,-.02);eg.rotation.y=k*-.32;eg.rotation.z=k*-.1;g.add(eg)}
  if(st===0){const bw=new T.MeshStandardMaterial({color:new T.Color(hc).multiplyScalar(.9),roughness:.75}),wb=o.girl?.72:1;own.push(bw);
    for(const k of[-1,1]){const q=new T.Group();q.position.set(k*.0985,-.024,.2345);q.rotation.y=k*.37;q.scale.set(.98,1.1,1);
      const uu={rq:{value:new T.Vector4(.02,.5,0,1)},rk:{value:k}},ul={rq:{value:new T.Vector4(-.02,-.56,0,-1)},rk:{value:k}},m1=rimM5(tone,uu),m2=rimM5(tone,ul),m3=rimM5(new T.Color(hc).multiplyScalar(.4),uu,1),bm=ballM5(ic,uu);own.push(m1,m2,m3,bm);
      const b=new T.Mesh(M('ball5',()=>{const q=new T.SphereGeometry(RE,56,40),P=q.attributes.position;for(let i=0;i<P.count;i++){const h=Math.acos(clamp(P.getZ(i)/RE,-1,1)),u=clamp((h-.56)/.3,0,1),f=1-.24*u*u*(3-2*u);P.setXYZ(i,P.getX(i)*f,P.getY(i)*f,P.getZ(i)*f)}q.computeVertexNormals();return q}),bm),u=new T.Mesh(lidG5(),m1),l=new T.Mesh(lidG5(),m2),h=new T.Mesh(lashG5(o.girl?1:0),m3);for(const z of[u,l,h])z.frustumCulled=false;for(const z of[b,u,l,h])z.userData.eye=1;q.add(b,u,l,h);g.add(q);
      const br=new T.Mesh(M('brw5'+k+wb,()=>tubeT([V3(-k*.074,-.012,-.008),V3(-k*.035,.007,.005),V3(k*.02,.012,.0),V3(k*.082,-.012,-.034)],t=>.0155*wb*(t<.12?.6+t*3.3:1-Math.pow((t-.12)/.88,1.7)*.78),18,10,.62)),bw);br.position.set(k*.158,.142,.392);br.userData.eye=1;g.add(br);ey.push({k,q,uu:uu.rq.value,ul:ul.rq.value,br,bm})}}
  if(st===1){const bw=new T.MeshBasicMaterial({color:new T.Color(hc).multiplyScalar(.62).lerp(new T.Color('#5a2a30'),.18)});bw.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n{vec4 c2=projectionMatrix*(mvPosition+vec4(0.,0.,.13,0.));gl_Position.z=c2.z/c2.w*gl_Position.w;}')};bw.customProgramCacheKey=()=>'bw5';own.push(bw);
    for(const k of[-1,1]){const br=new T.Mesh(M('brwa'+k,()=>tubeT([V3(-k*.07,-.01,.002),V3(-k*.03,.006,.004),V3(k*.022,.012,-.002),V3(k*.085,-.004,-.03)],t=>.0092*(t<.1?.5+t*5:1-Math.pow((t-.1)/.9,1.5)*.82),18,8,.4)),bw);br.position.set(k*.168,.1,.4);br.renderOrder=1;br.userData.eye=1;g.add(br);ey.push({k,br,a:1})}}
  /* tóc */
  const hd=new T.Color(hc),c2='#'+hd.clone().multiplyScalar(.72).getHexString(),B=new HairB();const u0=[13,1,9][st];B.tip=o.tip;if(o.hood)[[-30,-26,16],[-10,-6,20],[10,12,17],[29,31,13]].forEach(q=>B.lock([SS(q[0]*.7,62,.44),SS(q[0],46,.452),SS(q[1],q[2]+u0*.8,.455)],.062,.02,hc,{q:.8}));else(HS[o.hair|0]||HS[0]).f(B,hc,c2,u0);if(o.cov&&!o.hood)B.cov();const hm=B.mesh(hairMat5(st));if(st===2)hm.scale.set(1.045,.985,1.0);g.add(hm);
  if(o.hair===3){const sc=new T.Mesh(M('scr',()=>{const q=new T.TorusGeometry(.075,.036,12,26),P=q.attributes.position;for(let i=0;i<P.count;i++){const a=Math.atan2(P.getY(i),P.getX(i)),f=1+Math.sin(a*9)*.1;P.setXY(i,P.getX(i)*f,P.getY(i)*f)}q.computeVertexNormals();return q}),new T.MeshStandardMaterial({color:'#ff6b8a',roughness:.8}));sc.position.set(0,.43,-.25);sc.rotation.x=-.75;g.add(sc)}
  if(o.glasses){const gm=new T.MeshStandardMaterial({color:'#2b2430',roughness:.25,metalness:.4,envMap:matP.envMap}),gl=new T.MeshStandardMaterial({color:'#dff0ff',transparent:true,opacity:.1,roughness:.02,envMap:matP.envMap,envMapIntensity:1.4,depthWrite:false});own.push(gm,gl);const G=new T.Group(),cx=st===2?.152:st===1?.17:.155,ry=st===1?.132:st===2?.098:.138,rx=st===1?.122:st===2?.098:.132,yy=st===1?-.085:st===2?-.088:-.03,zz=st===0?.442:.425;
    for(const k of[-1,1]){const r=new T.Mesh(M('gls'+rx+ry,()=>{const q=new T.TorusGeometry(1,.052,10,48);q.scale(rx,ry,rx);return q}),gm),d=new T.Mesh(M('glc'+rx+ry,()=>{const q=new T.CircleGeometry(1,40);q.scale(rx,ry,1);return q}),gl);for(const m of[r,d]){m.position.set(k*cx,yy,zz-.012);m.rotation.y=k*.2;G.add(m)}G.add(new T.Mesh(tubeT([V3(k*(cx+rx*.96),yy+.03,zz-.05),V3(k*.4,yy+.03,.24),V3(k*.455,yy+.02,.02)],()=>.0062,10,6),gm))}
    G.add(new T.Mesh(tubeT([V3(-(cx-rx)*1.0,yy+.02,zz+.012),V3(0,yy+.034,zz+.02),V3((cx-rx)*1.0,yy+.02,zz+.012)],()=>.006,8,6),gm));g.add(G)}
  return{g,face,U,ey,st,own,hm,cur:{...E0},tg:{...E0,...EMO.binh},emo:'binh',bk:rnd(1.5,3.5),bp:0,sc:0,sx:0,sy:0,lx:0,ly:0,t0:rnd(0,9)}}
/* ---------------- cho khuôn mặt sống: chớp mắt, liếc, nhìn theo, chuyển cảm xúc ---------------- */
function emo5(A,k){A.emo=k;A.tg={...E0,...EMO[k]};if(k==='ngac'||k==='hao')A.bk=1.6;A.kick=1}
function step5(A,dt,t,look){const c=A.cur,q=A.tg,sp=1-Math.pow(.0009,dt);for(const k of EKEY)c[k]+=(q[k]-c[k])*sp;t+=A.t0;
  /* chớp mắt: đôi khi chớp hai cái */
  A.bk-=dt;if(A.bk<=0){A.bp=.17;A.bk=Math.random()<.22?.26:rnd(1.8,4.6)*(A.emo==='ngai'?.6:A.emo==='ngac'?1.6:1)}if(A.bp>0)A.bp-=dt;const bl=A.bp>0?Math.sin(clamp(A.bp/.17,0,1)*PI):0;
  /* liếc mắt nhỏ, nhìn theo người */
  A.sc-=dt;if(A.sc<=0){A.sc=rnd(.7,2.6);const m=A.emo==='nghi'?.5:A.emo==='ngai'?.55:.28;A.sx=rnd(-m,m);A.sy=rnd(-m*.6,m*.6)}const f=look?1:0,ka=Math.min(1,dt*14);A.lx+=(((look?look.x:0)*(1-Math.min(.8,Math.abs(c.gx)))+A.sx)-A.lx)*ka;A.ly+=(((look?look.y:0)*(1-Math.min(.8,Math.abs(c.gy)))+A.sy)-A.ly)*ka;
  let gx=clamp(c.gx+A.lx,-1.15,1.15),gy=clamp(c.gy+A.ly,-1.1,1.1);if(A.emo==='ngai'&&Math.sin(t*.9)>.72){gx*=-.15;gy=.1}
  const op=c.uo*(1-bl*(1-c.jo)),br=Math.sin(t*2.2)*.5+.5,tr=c.tr*Math.sin(t*19)*.25,U=A.U;
  U.f0.value.set(op,op*(A.emo==='nghi'?.86:1),c.lo,c.lt);U.f1.value.set(gx,gy,c.ps*(1+Math.sin(t*1.7)*.012),c.sp);const by=c.by+Math.sin(t*1.3)*.05+bl*-.25;U.f2.value.set(by-c.ba*.55,by+c.ba,c.bt+tr*.3,0);
  const tk=A.talk>0?(A.talk-=dt,.35+.55*Math.abs(Math.sin(t*11)*Math.sin(t*6.3+1))):0,mo=Math.max(c.mo*(1+Math.sin(t*7)*.05*(A.emo==='hao'||A.emo==='vui'?1:0)),tk);
  U.f3.value.set(c.mw*(1+br*.015),c.mc+tr*.5,mo,c.mr);U.f4.value.set(c.mx+(A.emo==='doi'?Math.sin(t*3)*.12:0),c.bl,c.tr,c.jo);U.f5.value.set(t,c.sw,0,c.wv*(1+tr));U.pf.value=A.nopf?0:c.pf*(.85+.15*Math.sin(t*2.4));
  for(const e of A.ey){if(e.a){const ra=e.k<0?by-c.ba*.55:by+c.ba;e.br.position.y=.1+ra*.036;e.br.position.z=.4-Math.max(0,ra)*.012;e.br.rotation.z=e.k*c.bt*.34;continue}const j=c.jo,ra=e.k<0?by-c.ba*.55:by+c.ba,o=clamp(op*(A.emo==='nghi'&&e.k<0?.88:1),0,1.3);
    /* mí trên: đóng cong xuống, mở cong lên; cười thì hai mí gặp nhau thành hình trăng */
    const E=lerp(lerp(-.13,.0,o),-.1,j),C=lerp(lerp(-.24,.5,o),.36,j);e.uu.set(E,C,c.lt*.2*Math.min(1,o),1);const lo=c.lo*(1-j);
    e.ul.set(lerp(lerp(-.15,-.03,Math.min(1,o*2)),-.115,j),lerp(lerp(-.27,-.56+lo*.3,Math.min(1,o*2.4)),.34,j),0,-1);
    e.br.position.y=.142+ra*.036;e.br.position.z=.392-Math.max(0,ra)*.018;e.br.rotation.z=e.k*c.bt*.36;
    const m=e.bm.userData.u;m.gz.value.set(gx*.13-e.k*.1,gy*.12-.012,1).normalize();m.qs.value.set(1/c.ps,c.sp,c.tr,t)}
  A.kick=(A.kick||0)*Math.pow(.004,dt);const kk=A.kick>.01?Math.sin(A.kick*9)*A.kick:0;A.hx=c.hx+Math.sin(t*1.1)*.018+(A.emo==='hao'?Math.abs(Math.sin(t*5))*-.04:0)+(A.emo==='buon'?Math.sin(t*3.1)*.012:0);A.hy=c.hy+Math.sin(t*.53)*.05+(look?look.x*.22*(1-Math.min(1,Math.abs(c.hy)*2)):0);A.hz=c.hz+Math.sin(t*.8)*.025+kk*.05;A.up=(A.emo==='hao'?Math.abs(Math.sin(t*5))*.05:0)+kk*.04}
const lerp=(a,b,k)=>a+(b-a)*k;
/* mỗi khung hình: cảm xúc của nhân vật, lúc dùng chiêu thì theo bảng SKE */
function avStep(a,dt,t){const A=a.c.av;if(a.shine>0){const u=1-a.shine/SD,L=SKE[a.look.skin]||[[0,'hao'],[.6,'vui']];let e=L[0][1];for(const q of L)if(u>=q[0])e=q[1];if(A.emo!==e)emo5(A,e);a.skE=1}else if(a.skE){a.skE=0;emo5(A,a.mood||'binh')}else if(a.mood&&A.emo!==a.mood)emo5(A,a.mood);
  step5(A,dt,t,a.eye||null);const h=a.c.head;h.rotation.x+=A.hx;h.rotation.y=A.hy;h.rotation.z+=A.hz;a.c.bodyG.position.y+=A.up}
