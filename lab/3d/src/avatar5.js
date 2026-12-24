/* ================= NHÂN VẬT MỚI (24/12/2026): đầu, mắt, tóc, cảm xúc =================
   Da mặt, tai, nhãn cầu, mí, mi, mày gộp thành MỘT lưới, vẽ một lần; cử động nằm trong shader, mỗi người chỉ giữ vài chục con số.
   Lưới dùng chung cho cả lớp (M nhớ lại), hai mức: q 1 đầy đủ cho mình và ảnh chụp, q 0 nhẹ cho các bạn và cho điện thoại. */
const G5=(a,b,s)=>Math.exp(-((a-b)/s)*((a-b)/s)),V5=(x,y,z)=>new T.Vector3(x,y,z),lp5=(a,b,k)=>a+(b-a)*k,S5=(a,e,r)=>{a*=PI/180;e*=PI/180;return new T.Vector3(Math.sin(a)*Math.cos(e)*r,Math.sin(e)*r*.985,Math.cos(a)*Math.cos(e)*r)},keep5=g=>{g.dispose=()=>{};return g},RE=.19;
/* mặt cầu nắn thành đầu: má đầy, cằm gọn, hốc mắt, mũi, môi */
const shp5=(x,y,z)=>{const lo=Math.max(0,-y);if(lo>0&&lo<.9999){const f=Math.pow(1-Math.pow(lo,2.36),1/2.36)/Math.sqrt(1-lo*lo);x*=f;z*=1+(f-1)*.6}
  let X=x*(.945+.03*G5(y,-.35,.35)-.2*lo*lo*lo)*.43,Z=z*(1-.05*lo)*.415;const Y=y*(y<0?.388:.425);
  if(z>0){const a=Math.abs(X),ck=G5(a,.215,.12)*G5(Y,-.185,.095);X+=Math.sign(X)*ck*.014;Z+=ck*.036-G5(a,.15,.1)*G5(Y,-.03,.105)*.036;Z+=G5(X,0,.036)*G5(Y,-.125,.033)*.062+G5(X,0,.022)*G5(Y,-.08,.05)*.012+G5(X,0,.075)*G5(Y,-.335,.05)*.022+G5(X,0,.11)*G5(Y,-.225,.055)*.014}return[X,Y,Z]};
/* chia lưới dày ở phía trước mặt, thưa phía sau gáy */
const skull5=q=>M('sk5'+q,()=>{const W=q?80:50,H=q?56:38,P=[],ix=[];for(let j=0;j<=H;j++){const h=j/H*PI,s=Math.sin(h),c=Math.cos(h);for(let i=0;i<=W;i++){const f=(i/W-.5)*TAU,a=f-.52*Math.sin(f);P.push(...shp5(Math.sin(a)*s,c,Math.cos(a)*s));if(i<W&&j<H){const k=j*(W+1)+i;ix.push(k,k+W+1,k+1,k+1,k+W+1,k+W+2)}}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(ix);g.computeVertexNormals();const N=g.attributes.normal;for(let j=0;j<=H;j++){const a=j*(W+1),b=a+W,x=N.getX(a)+N.getX(b),y=N.getY(a)+N.getY(b),z=N.getZ(a)+N.getZ(b),l=Math.hypot(x,y,z)||1;N.setXYZ(a,x/l,y/l,z/l);N.setXYZ(b,x/l,y/l,z/l)}return keep5(g)});
/* pt: [phần, bên, a, b] · phần 0 da mặt, 1 tai, 2 nhãn cầu, 3 mí trên, 4 mí dưới, 5 mi, 6 mày · pq: [dày, nâng, nhô] của sợi mi */
const headG5=(q,girl)=>M('hd5'+q+girl,()=>{const P=[],N=[],A=[],B=[],I=[],add=(p,n,a,b)=>{P.push(...p);N.push(...n);A.push(...a);B.push(...(b||[0,0,0]))},now=()=>P.length/3;
  const join=(g,a)=>{const p=g.attributes.position,n=g.attributes.normal,b=now();for(let i=0;i<p.count;i++)add([p.getX(i),p.getY(i),p.getZ(i)],[n.getX(i),n.getY(i),n.getZ(i)],a);for(const j of g.index.array)I.push(b+j)};join(skull5(q),[0,0,0,0]);
  for(const k of[-1,1])for(const inn of[0,1]){const g=new T.SphereGeometry(1,inn?(q?16:9):(q?22:12),inn?(q?12:7):(q?16:9)),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);if(inn)p.setXYZ(i,x*.02,y*.046,z*.027);else p.setXYZ(i,x*(.032+.008*y),y*.082*(y<0?.88:1.05),z*(.05+.018*y))}if(inn)g.translate(k*.019,.006,.004);g.computeVertexNormals();g.applyMatrix4(new T.Matrix4().compose(V5(k*.41,-.075,-.02),new T.Quaternion().setFromEuler(new T.Euler(0,k*-.32,k*-.1)),V5(1,1,1)));join(g,[1,k,inn,0])}
  for(const k of[-1,1]){
    {const R=q?14:9,S=q?32:20,b=now();for(let i=0;i<=R;i++){const h=i/R*1.25,u=clamp((h-.56)/.3,0,1),f=RE*(1-.24*u*u*(3-2*u));for(let j=0;j<=S;j++){const a=j/S*TAU,d=[Math.sin(h)*Math.cos(a),Math.sin(h)*Math.sin(a),Math.cos(h)];add(d.map(v=>v*f),d,[2,k,0,0]);if(i<R&&j<S){const c=b+i*(S+1)+j;I.push(c,c+S+1,c+1,c+1,c+S+1,c+S+2)}}}}
    for(const U of[3,4]){const n=q?28:18,m=q?10:6,b=now();for(let i=0;i<=m;i++)for(let j=0;j<=n;j++){const a=-1.08+2.16*j/n,v=Math.pow(i/m,1.7);add([Math.sin(a)*.09,v*.05,Math.cos(a)*.09],[0,0,1],[U,k,a,v]);if(i<m&&j<n){const c=b+i*(n+1)+j;if(U===3)I.push(c,c+1,c+n+1,c+1,c+n+2,c+n+1);else I.push(c,c+n+1,c+1,c+1,c+n+1,c+n+2)}}}
    {const m=q?7:5,st=(n,f)=>{const b=now();for(let i=0;i<=n;i++){const r=f(i/n);for(let j=0;j<m;j++){add([Math.sin(r[0])*.09,0,Math.cos(r[0])*.09],[0,0,1],[5,k,r[0],j/m*TAU],[r[3],r[1],r[2]]);if(i<n){const c=b+i*m+j,l=b+i*m+(j+1)%m;if(k>0)I.push(c,c+m,l,l,c+m,l+m);else I.push(c,l,c+m,l,l+m,c+m)}}}};
      st(q?26:16,t=>[-.6+t*1.27,t>.86?(t-.86)*.075:0,.0015+(t>.86?(t-.86)*.05:0),(.0022+.0068*Math.pow(Math.sin(PI*Math.min(1,.06+t*.62)),1.1))*(t>.9?Math.max(.05,1-(t-.9)*9.5):1)*(girl?1.15:.9)]);
      if(girl)[[.56,.13,.03],[.42,.1,.031],[.27,.065,.027]].forEach(([a,da,l])=>st(q?7:4,t=>[a+da*t,l*Math.pow(t,1.35),.014*Math.sin(t*1.7),.0052*(1-t*.9)]))}
    {const wb=girl?.72:1,cv=new T.CatmullRomCurve3([V5(-k*.074,-.012,-.008),V5(-k*.035,.007,.005),V5(k*.02,.012,0),V5(k*.082,-.012,-.034)],false,'centripetal'),n=q?18:10,m=q?10:6,b=now(),p=V5(),tg=V5(),a=V5(),bb=V5(),o=V5();
      for(let i=0;i<=n;i++){const t=i/n,r=.0155*wb*(t<.12?.6+t*3.3:1-Math.pow((t-.12)/.88,1.7)*.78);cv.getPoint(t,p);cv.getTangent(t,tg);a.set(0,0,1).addScaledVector(tg,-tg.z).normalize();bb.crossVectors(tg,a);for(let j=0;j<m;j++){const w=j/m*TAU,c=Math.cos(w),s=Math.sin(w);o.copy(bb).multiplyScalar(c).addScaledVector(a,s*1.6).normalize();add([p.x+(bb.x*c+a.x*s*.62)*r,p.y+(bb.y*c+a.y*s*.62)*r,p.z+(bb.z*c+a.z*s*.62)*r],[o.x,o.y,o.z],[6,k,0,0]);if(i<n){const f=b+i*m+j,l=b+i*m+(j+1)%m;I.push(f,f+m,l,l,f+m,l+m)}}}}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('pt',new T.Float32BufferAttribute(A,4));g.setAttribute('pq',new T.Float32BufferAttribute(B,3));g.setIndex(I);g.boundingSphere=new T.Sphere(V5(0,0,0),.62);return keep5(g)});
/* ---------------- shader của cả cái đầu ---------------- */
const HV5=`#include <common>
attribute vec4 pt;attribute vec3 pq;uniform vec4 uu[2],ud[2],ub[2],ez;uniform vec3 ug[2];uniform float pf;varying vec3 vFp,vGz;varying vec4 vPt,vRq;
float rE5(vec4 q,float a,float k){float x=a/.617;return q.x+q.z*x*k+q.y*(1.-pow(abs(x),2.5));}
vec3 dE5(float a,float e){return vec3(sin(a)*cos(e),sin(e),cos(a)*cos(e));}`;
const HV5B=`vec3 lp=position,objectNormal=normal;float P0=pt.x,k0=pt.y;int s0=k0<0.?0:1;vFp=position;vPt=pt;vGz=ug[s0];vRq=uu[s0];
if(P0<.5){float ck=exp(-pow((abs(position.x)-.23)/.12,2.)-pow((position.y+.2)/.1,2.))*step(0.,position.z+.1);lp+=normal*ck*pf*.05;}
else if(P0>5.5){vec4 b=ub[s0];float c=cos(b.z),s=sin(b.z);vec3 n=normal;lp.yz*=b.w;lp=vec3(c*lp.x-s*lp.y,s*lp.x+c*lp.y,lp.z)+vec3(k0*.158,b.x,b.y);objectNormal=vec3(c*n.x-s*n.y,s*n.x+c*n.y,n.z);}
else if(P0>1.5){
 if(P0>4.5){float a=pt.z*k0,e=rE5(vRq,a,k0);vec3 d=dE5(a,e),up=normalize(vec3(-d.x*d.y,1.-d.y*d.y,-d.z*d.y));lp=d*.19684+up*(pq.y-.001)+d*pq.z;vec3 o=d*cos(pt.w)*.6+up*sin(pt.w);lp+=o*pq.x;objectNormal=normalize(o);}
 else if(P0>2.5){vec4 rq=P0>3.5?ud[s0]:vRq;float a=pt.z,v=pt.w,e=rE5(rq,a,k0),el=e+(rq.w*1.3-e)*v;vec3 d=dE5(a,el);lp=d*.19*(1.002+.034*smoothstep(0.,.05,v));lp*=1.-.13*max(smoothstep(.68,1.,abs(a)),smoothstep(.112,.165,length(lp.xy)));vec3 hn=normalize(vec3(lp.x*1.05,lp.y*1.05,.4));objectNormal=normalize(mix(d,hn,max(.72,smoothstep(.06,.105,length(lp.xy)))));vPt.zw=vec2(v*(rq.w*1.3-e),a);}
 vec3 S=vec3(.98*ez.x,1.1*ez.y,1.);lp*=S;objectNormal/=S;float q=ez.z*k0,c=cos(q),s=sin(q);lp.xy=vec2(c*lp.x-s*lp.y,s*lp.x+c*lp.y);objectNormal.xy=vec2(c*objectNormal.x-s*objectNormal.y,s*objectNormal.x+c*objectNormal.y);
 c=cos(k0*.37);s=sin(k0*.37);lp=vec3(c*lp.x+s*lp.z,lp.y,c*lp.z-s*lp.x)+vec3(k0*.0985,-.024,.2345);objectNormal=normalize(vec3(c*objectNormal.x+s*objectNormal.z,objectNormal.y,c*objectNormal.z-s*objectNormal.x));}`;
const HF5=`#include <common>
uniform vec4 f3,f4,f5,qs,dt5,dm5;uniform vec3 ic0,ic1,ic2,brw;varying vec3 vFp,vGz;varying vec4 vPt,vRq;
float S1(float d,float a){return clamp(.5-d/a,0.,1.);}
float elp(vec2 q,vec2 r){return (length(q/r)-1.)*min(r.x,r.y);}
float str4(vec2 q,float r){q=abs(q);return (pow(q.x,.55)+pow(q.y,.55))/pow(r,.55)-1.;}
float hx5(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
float hrt5(vec2 p){p.x=abs(p.x);if(p.y+p.x>1.)return length(p-vec2(.25,.75))-.3536;vec2 b=p-vec2(0.,1.),c=p-.5*max(p.x+p.y,0.);return sqrt(min(dot(b,b),dot(c,c)))*sign(p.x-p.y);}`;
const HF5B=`#include <color_fragment>
float lit=1.,gls=0.,glw=0.,pid=vPt.x;vec3 col=diffuseColor.rgb;float lum=dot(col,vec3(.3,.6,.1));
vec2 fp=vec2(atan(vFp.x,vFp.z),atan(vFp.y,length(vFp.xz)))*.42,fw=fwidth(fp);float aa=max(1e-4,(fw.x+fw.y)*.62);
vec3 bn=normalize(vFp),rx=normalize(cross(vec3(0.,1.,0.),vGz)),ry=cross(vGz,rx);vec2 bq=vec2(dot(bn,rx),dot(bn,ry))/.372;float ba=max(1e-4,length(fwidth(bq)));
if(pid<.5){if(vFp.z>0.){
 vec3 bc=mix(vec3(.6,.15,.11),vec3(1.,.42,.42),smoothstep(.08,.6,lum)),lc=mix(vec3(.045,.01,.012),vec3(.42,.12,.13),smoothstep(.07,.45,lum));
 /* má hồng, chóp mũi, tàn nhang, má tim, miếng dán */
 {vec2 b=vec2(abs(fp.x)-.24,fp.y+.16);float d=length(b/vec2(.075,.055));col=mix(col,bc,f4.y*.42*exp(-d*d*1.5));vec2 n=fp-vec2(0.,-.125);col=mix(col,bc,.16*exp(-dot(n,n)*520.));}
 if(dt5.x>0.){float rg=exp(-pow((abs(fp.x)-.15)/.085,2.)-pow((fp.y+.137)/.036,2.));vec2 g=fp/.0215,id=floor(g),c=fract(g)-.5-(vec2(hx5(id),hx5(id+9.))-.5)*.55;float r=.15+.14*hx5(id+3.);col=mix(col,col*vec3(.52,.3,.22),dt5.x*S1(length(c)-r,aa/.0215*1.6)*step(.3,hx5(id+5.))*smoothstep(.1,.4,rg));}
 if(dt5.w>0.){vec2 h=vec2(abs(fp.x)-.243,fp.y+.156)/.05+vec2(0.,.55);col=mix(col,vec3(1.,.2,.36),dt5.w*.78*S1(hrt5(h),aa*28.));}
 if(dt5.z>0.){vec2 p=fp-vec2(.236,-.172);p=vec2(p.x*.89+p.y*.455,-p.x*.455+p.y*.89);vec2 q=abs(p)-vec2(.03,.0045);float d=length(max(q,0.))-.0125;vec3 pc=mix(vec3(.88,.55,.33),vec3(.95,.72,.52),step(abs(p.x),.0145));vec2 u=fract(vec2(p.x,p.y)/.0072)-.5;pc*=1.-.22*S1(length(u)-.2,.4)*step(abs(p.x),.0125)*step(abs(p.y),.0125);col=mix(col,pc,S1(d,aa*1.4));}
 if(dt5.y>0.)col=mix(col,vec3(.12,.045,.035),dt5.y*S1(length(fp-vec2(.093,-.263))-.0066,aa*1.4));
 /* miệng: đường cong, mở miệng, răng, lưỡi */
 {vec2 m=vec2(fp.x-f4.x*.05,fp.y+.222);float w=.072*f3.x,x=m.x/w,ax=min(1.,abs(x)),cv=f3.y,o=f3.z,ro=f3.w;m.y+=f4.x*.012*x;
  float wv=f5.w*.006*sin(x*7.+1.57),yl=-cv*.052*(1.-ax*ax)*(1.-o*.55)+cv*.052*.35+wv,hf=sqrt(max(0.,1.-ax*ax)),yU=yl+.0756*hf*ro*o,yD=yl-o*mix(.0922*pow(max(0.,1.-pow(ax,2.4)),.7),.09*hf,ro);
  if(dm5.w>0.)col=mix(col,mix(col,vec3(.86,.2,.24),.62),dm5.w*S1(elp(m-vec2(0.,yl-.005-o*.044),vec2(w*.74,.0145+o*.054)),aa*4.));
  float sd=max(max(m.y-yU,yD-m.y),abs(m.x)-w),in1=S1(sd,aa*1.3)*step(.03,o);
  vec3 mc=mix(vec3(.52,.12,.16),vec3(.36,.05,.1),smoothstep(yD,yU,m.y));mc=mix(mc,vec3(.95,.45,.47),S1(elp(m-vec2(0.,yD+.002),vec2(w*.62,.0446*max(.3,o))),aa*1.5));mc=mix(mc,vec3(1.,.985,.97),S1(yU-m.y-.0245,aa*1.3)*(1.-ro)*smoothstep(.35,.6,o));
  col=mix(col,mc,in1);lit=mix(lit,.35,in1);
  float ln=S1(abs(m.y-yU)-mix(.0046,.0032,o)*(1.-.5*ax*ax),aa*1.3)*step(abs(m.x),w);ln=max(ln,S1(length(vec2(abs(m.x)-w,m.y-yl))-.0044,aa*1.3)*(1.-ro));float l2=S1(abs(m.y-yD)-.00285,aa*1.3)*step(abs(m.x),w)*step(.03,o);col=mix(col,lc,max(ln,l2*.8));
  if(dm5.y>0.){float tx=m.x-w*.52,y0=mix(-cv*.0385*(1.-o*.55)+cv*.0182,yU-.019*o,step(.3,o)),ty=y0-m.y,k=S1(max(abs(tx)-.0105*(1.-ty/.022),-ty),aa*1.3);col=mix(col,vec3(1.,.99,.97),k);col=mix(col,lc,.35*S1(abs(abs(tx)-.0105*(1.-ty/.022))-.0011,aa)*step(0.,ty)*step(ty,.021));}
  if(dm5.x>0.){vec2 d2=vec2(abs(m.x)-w-.012,m.y-cv*.02);float k=S1(abs(length(d2)-.019)-.0017,aa*1.5)*smoothstep(.002,.012,d2.x)*smoothstep(.02,.006,abs(d2.y));col=mix(col,col*vec3(.66,.44,.4),k*dm5.x);}
  col*=1.-.13*S1(elp(m-vec2(0.,-.034-o*.0864),vec2(.026,.006)),aa*6.)*(1.-o);}
 /* nước mắt, mồ hôi */
 if(f4.z>.02){float tt=fract(f5.x*.42);for(int i=0;i<2;i++){float s=i==0?-1.:1.,t2=fract(tt+float(i)*.45);vec2 p=vec2(fp.x*s-.172-.012*sin(t2*4.),fp.y+.12+t2*t2*.2);float r=.0125*smoothstep(0.,.18,t2)*(1.-smoothstep(.86,1.,t2)),d=length(p*vec2(1.,p.y>0.?.52:1.))-r,k=S1(d,aa*1.4)*smoothstep(.25,.8,f4.z)*step(.001,r);col=mix(col,vec3(.66,.87,1.),k*.86);col=mix(col,vec3(1.),k*S1(length(p-vec2(-.004,-.003))-r*.36,aa*1.5));lit=mix(lit,.2,k);gls=max(gls,k);}}
 if(f5.y>.02){vec2 q=vec2(fp.x-.255,fp.y-.15-.01*sin(f5.x*2.));float k=S1(length(q*vec2(1.,q.y>0.?.5:1.))-.02,aa*1.4)*f5.y;col=mix(col,vec3(.7,.9,1.),k*.9);col=mix(col,vec3(1.),k*S1(length(q-vec2(-.006,-.004))-.0065,aa*1.5));}
}}
else if(pid<1.5)col=mix(col,vec3(.807,.216,.15),.32*vPt.z*mix(.5,1.,smoothstep(.05,.5,lum)));
else if(pid<2.5){float d=length(bq);vec3 w=mix(vec3(1.,.985,.97),vec3(.93,.84,.83),smoothstep(1.15,1.75,d));
 float an=atan(bq.x,bq.y);vec3 ir=mix(ic1,ic0,smoothstep(.55,.98,d));ir=mix(ir,ic2,.75*exp(-pow((d-.5)/.16,2.)));ir*=.86+.2*sin(an*26.+sin(an*9.)*1.6)*smoothstep(.36,.6,d);
 vec2 cq=bq-vec2(.18,-.5);ir+=ic2*.95*exp(-dot(cq,cq)*4.2);ir*=1.-.35*smoothstep(-.1,.9,bq.y);
 float pr=.4/max(.6,qs.x)*mix(1.,1.18,qs.y);ir=mix(ir,vec3(.03,.02,.03),S1(d-pr,ba*1.6));ir=mix(ir,ic0*.4,smoothstep(.86,1.,d));
 vec3 c=mix(w,ir,S1(d-1.,ba*1.8));float xa=atan(bn.x,bn.z)/.617,re=vRq.x+vRq.z*xa*vPt.y+vRq.y*(1.-pow(abs(xa),2.5));c*=mix(1.,.5,smoothstep(re-.26,re+.02,asin(clamp(bn.y,-1.,1.))));c*=mix(.72,1.,smoothstep(1.05,.75,abs(xa)));
 float tw=sin(qs.w*2.1)*.03,h=max(S1(length((bq-vec2(-.34,.4+tw))/vec2(1.,1.12))-.235,ba*1.5),.9*S1(length(bq-vec2(.36,-.36-tw))-.1,ba*1.5));h=max(h,.7*S1(length(bq-vec2(-.02,.62))-.055,ba*1.5));h=max(h,qs.y*max(S1(str4(bq-vec2(-.34,.4),.62+tw*3.),ba*3.),S1(str4(bq-vec2(.36,-.36),.36-tw*2.),ba*4.)));
 c=mix(c,vec3(1.),h);col=mix(c,vec3(.86,.95,1.),qs.z*.55*smoothstep(-.3,-.42,bn.y));glw=h;}
else if(pid<4.5){float k=abs(vPt.z);if(vPt.z>0.){col*=1.-.2*exp(-pow((k-.17)/.022,2.))*smoothstep(.62,.35,abs(vPt.w+.02));col=mix(col,vec3(.62,.2,.3),dm5.z*.5*smoothstep(.2,.02,k));}col=mix(col,col*vec3(.98,.8,.77),(vPt.z>0.?.34:.1)*smoothstep(.09,0.,k));}
else col=brw*(pid<5.5?.4:.9);
diffuseColor.rgb=col;`;
const HF5R='#include <roughnessmap_fragment>\nroughnessFactor=pid>1.5&&pid<2.5?.07:pid>4.5?.66:mix(roughnessFactor,.12,gls);';
/* da có chút ánh hồng ở rìa; mắt và da mờ dần theo ánh đèn của phòng để không phát sáng trong bóng tối */
const HF5O=`{float fr=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),2.4);vec3 lt=outgoingLight/max(diffuseColor.rgb,vec3(.03));float L=dot(lt,vec3(.3,.55,.15)),Lm=clamp(dot((reflectedLight.directDiffuse+reflectedLight.indirectDiffuse)/max(diffuseColor.rgb,vec3(.02)),vec3(.3,.55,.15))*1.7,.4,1.);
if(pid<1.5||(pid>2.5&&pid<4.5)){lt=mix(vec3(L),lt,.3);vec3 sk=diffuseColor.rgb*(lt*.62+.17+.15*Lm)+diffuseColor.rgb*vec3(1.,.55,.42)*fr*(pid<1.5?.3:.2)*Lm;outgoingLight=mix(diffuseColor.rgb*1.02*Lm+reflectedLight.directSpecular*.6,sk,lit);}
else if(pid<2.5)outgoingLight=mix(diffuseColor.rgb*.72*Lm+outgoingLight*.36,vec3(1.)*max(.72,Lm),glw);}
#include <opaque_fragment>`;
function headM5(tone,ic,hc){const m=new T.MeshStandardMaterial({color:tone,roughness:.52,metalness:0,envMap:matP.envMap,envMapIntensity:.45}),v4=()=>new T.Vector4(0,0,0,0),two=f=>({value:[f(),f()]}),C=c=>({value:new T.Color(c)}),u={uu:two(v4),ud:two(v4),ub:two(v4),ug:two(()=>V5(0,0,1)),ez:{value:new T.Vector4(1,1,0,0)},pf:{value:0},f3:{value:v4()},f4:{value:v4()},f5:{value:v4()},qs:{value:v4()},dt5:{value:v4()},dm5:{value:v4()},ic0:C(ic[2]),ic1:C(ic[1]),ic2:C(ic[0]),brw:C(hc)};
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader=s.vertexShader.replace('#include <common>',HV5).replace('#include <beginnormal_vertex>',HV5B).replace('#include <begin_vertex>','vec3 transformed=lp;');s.fragmentShader=s.fragmentShader.replace('#include <common>',HF5).replace('#include <color_fragment>',HF5B).replace('#include <roughnessmap_fragment>',HF5R).replace('#include <opaque_fragment>',HF5O)};m.customProgramCacheKey=()=>'av5';m.userData.u=u;return m}
/* ống có độ dày thay đổi (gọng kính, kẹo que) */
function tub5(pts,rf,n=14,m=8,fl=1){const cv=new T.CatmullRomCurve3(pts,false,'centripetal'),P=[],ix=[],p=V5(),tg=V5(),a=V5(),b=V5();for(let i=0;i<=n;i++){const t=i/n;cv.getPoint(t,p);cv.getTangent(t,tg);a.set(0,0,1).addScaledVector(tg,-tg.z).normalize();b.crossVectors(tg,a);const r=rf(t);for(let j=0;j<m;j++){const q=j/m*TAU,c=Math.cos(q)*r,s=Math.sin(q)*r*fl;P.push(p.x+b.x*c+a.x*s,p.y+b.y*c+a.y*s,p.z+b.z*c+a.z*s);if(i<n){const k=i*m+j,l=i*m+(j+1)%m;ix.push(k,k+m,l,l,k+m,l+m)}}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(ix);g.computeVertexNormals();return g}
/* ================= Tóc: từng lọn là một dải cong thuôn đuôi. Màu tính trong shader nên một lưới dùng cho mọi màu ================= */
const prf5=(t,q)=>t<.3?q+(1-q)*Math.sin(t/.3*PI/2):Math.pow(Math.max(0,1-Math.pow((t-.3)/.7,1.7)),.82);
class Hair5{constructor(q){this.q=q;this.p=[];this.n=[];this.h=[];this.i=[];this.k=0}
  put(g,f){const p=g.attributes.position,n=g.attributes.normal,b=this.p.length/3;for(let i=0;i<p.count;i++){this.p.push(p.getX(i),p.getY(i),p.getZ(i));this.n.push(n.getX(i),n.getY(i),n.getZ(i));this.h.push(...f)}for(const j of g.index.array)this.i.push(b+j);return this}
  /* chỏm tóc ôm sọ; line(a): chân tóc theo góc quanh đầu (độ) */
  cap(line,r=.447){const g=new T.SphereGeometry(1,this.q?56:34,this.q?38:24),P=g.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),a=Math.atan2(x,z)*180/PI,e=Math.asin(clamp(y,-1,1))*180/PI,q=clamp((line(Math.abs(a))-e)/9,0,1),R=r-(.05+.03*q)*q;P.setXYZ(i,x*R,y*R*.985,z*R)}g.computeVertexNormals();return this.put(g,[.9,0,-1])}
  ball(x,y,z,r){const g=new T.SphereGeometry(r,14,10);g.translate(x,y,z);return this.put(g,[.6,0,-1])}
  lock(pts,W,th,o={}){const cv=new T.CatmullRomCurve3(pts,false,'centripetal'),n=Math.max(5,Math.round((o.n||16)*(this.q?.82:.5))),m=this.q?8:6,b=this.p.length/3,P=[],ix=[],p=V5(),tg=V5(),nr=V5(),sd=V5(),ct=o.c||V5(0,-.02,0),rn=(Math.sin(++this.k*127.1)*43758.5%1+1)%1,cu=o.cu==null?.9:o.cu;
    for(let i=0;i<=n;i++){const t=i/n;cv.getPoint(t,p);cv.getTangent(t,tg);nr.copy(p).sub(ct);nr.addScaledVector(tg,-nr.dot(tg)).normalize();sd.crossVectors(tg,nr).normalize();const f=prf5(t,o.q==null?.62:o.q),w=W*f,h=th*(.4+.6*f)*(i===n?.05:1);for(let j=0;j<=m;j++){const a=j/m*TAU,c=Math.cos(a),s=Math.sin(a),up=(s>0?Math.pow(s,.75):s*.4)*h-c*c*w*w*cu;P.push(p.x+sd.x*c*w+nr.x*up,p.y+sd.y*c*w+nr.y*up,p.z+sd.z*c*w+nr.z*up);this.h.push(t,s>=-.01?c:2,rn)}}
    const M1=m+1;for(let i=0;i<n;i++)for(let j=0;j<m;j++){const k=i*M1+j;ix.push(k,k+1,k+M1,k+1,k+M1+1,k+M1)}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(ix);g.computeVertexNormals();const N=g.attributes.normal;for(let i=0;i<=n;i++){const a=i*M1,e=a+m,x=N.getX(a)+N.getX(e),y=N.getY(a)+N.getY(e),z=N.getZ(a)+N.getZ(e),l=Math.hypot(x,y,z)||1;N.setXYZ(a,x/l,y/l,z/l);N.setXYZ(e,x/l,y/l,z/l)}
    this.p.push(...P);for(let i=0;i<N.count;i++)this.n.push(N.getX(i),N.getY(i),N.getZ(i));for(const j of ix)this.i.push(b+j);return this}
  /* đội mũ: ép phần tóc trên đỉnh xuống, nhưng luôn nằm ngoài da đầu để quanh vương miện không lộ da */
  cov(){const p=this.p,L=(x,y,z)=>Math.hypot(x,y/.985,z);for(let i=0;i<p.length;i+=3)if(p[i+1]>.16&&Math.hypot(p[i],p[i+2])<.6){const r0=L(p[i],p[i+1],p[i+2]),d=p[i+1]-.16,f=Math.max(.72,1-d*.62);p[i]*=f;p[i+2]*=f;p[i+1]=.16+d*.76;const r=L(p[i],p[i+1],p[i+2]),m=.447+Math.max(0,r0-.447)*.2;if(r<m&&r0>.43){const k=m/r;p[i]*=k;p[i+1]*=k;p[i+2]*=k}}return this}
  geo(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('hl',new T.Float32BufferAttribute(this.h,3));g.setIndex(this.i);return keep5(g)}}
/* lớp tóc sau: mỗi lọn đi từ xoáy xuống; eE(k): độ cao đuôi tóc, k 0 giữa gáy .. 1 sát tai */
const back5=(B,rows,a0,eE)=>{for(let r=0;r<rows;r++)for(let i=0;i<13;i++){const a=a0+(360-2*a0)*(i+(r%2)*.5)/12.5,k=Math.min(1,Math.abs(180-a)/(180-a0)),j=((i*37+r*11)%7-3)*1.3,e=eE(k)+r*23+((i*13+r*5)%5-2)*1.6,m=q=>78+(e-78)*q;B.lock([S5(a,78,.446),S5(a,m(.36),.492+r*.013),S5(a+j*.5,m(.74),.499+r*.014),S5(a+j*1.6,e,.474+r*.017)],.082,.034,{q:.55})}},
 /* chân tóc: vòng lên trên vành tai rồi mới xuống gáy */line5=(a1,b1,z)=>a=>a<16?b1:a<a1?b1-(a-16)*(b1-35)/(a1-16):a<a1+26?35-(a-a1)*1.23:a<104?3:a<128?3-(a-104)*1.17:z,crown5=(B,r1,r2)=>{for(let i=0;i<5;i++){const a=-64+i*32;B.lock([S5(0,84,.45),S5(180-a*.4,82,.5),S5(180-a*.8,52,r1),S5(180-a,22,r2)],.088,.036)}},
 thin5=(B,u)=>[[-34,-31,5,.042],[-23,-20,10,.038],[-11.5,-9.5,7,.038],[.5,-1.5,11,.036],[11.5,10,7,.038],[23,20.5,10,.038],[34,32,5,.042]].forEach(q=>B.lock([S5(q[0]*.35,76,.45),S5(q[0]*.75,57,.512),S5(q[0],33+u*.6,.505),S5(q[1]*1.02,q[2]+u,.462)],q[3],.022,{q:.55})),
 boy5=B=>{B.cap(a=>a<17?63:a<62?63-(a-17)*.64:a<88?34-(a-62)*1.08:a<104?6:a<126?6-(a-104)*1.4:-25-Math.min(11,(a-126)*.35));for(const s of[-1,1])B.lock([S5(s*42,74,.452),S5(s*64,53,.512),S5(s*71,29,.5),S5(s*70,9,.464)],.07,.03,{q:.55});back5(B,3,78,k=>-34+36*Math.pow(k,1.5));for(const s of[-1,1]){B.lock([S5(s*62,64,.45),S5(s*76,36,.487),S5(s*79,10,.468),S5(s*76,-9,.442)],.05,.024);B.lock([S5(s*78,70,.45),S5(s*92,38,.497),S5(s*95,16,.482),S5(s*93,0,.47)],.062,.028)}},
 up5=(B,G)=>{B.cap(line5(56,62,-25));for(let i=0;i<22;i++){const a=60+i*11.4;const d=Math.abs(180-a),lo=d<50?-29:d<78?-29+(d-50)*1.15:3+(d-78)*.25;B.lock([S5(a,lo,.428),S5(a,lo+13,.456),S5(a,16,.474),...G(a,i%2)],.074,.027,{q:.4})}};
/* tóc cột: lớp chải ngược từ trán qua đỉnh đầu về chỗ buộc P */
/* lót dưới mái: lấp khoảng hở giữa mái cong và da đầu, nhìn từ sau hay từ trên không thủng */
const fil5=(B,a,b,c,d,w=.084)=>B.lock([S5(a[0],a[1],.442),S5(b[0],b[1],.478),S5(c[0],c[1],.476),S5(d[0],d[1],.45)],w,.054,{q:.62,n:12});
const comb5=(B,P,w=.078)=>{for(let i=0;i<11;i++){const a=-85+i*17,k=a*PI/180,q=(i%2)*.006;B.lock([S5(a,50,.436),S5(a*.94,66,.474+q),V5(Math.sin(k)*.2+P.x*.5,.462+q,Math.cos(k)*.2*.8+P.z*.42),V5(Math.sin(k)*.085+P.x,P.y+.03+q,P.z+Math.cos(k)*.06),V5(P.x+Math.sin(k)*.03,P.y+.012,P.z-.01)],w,.03,{q:.6,n:15})}};
/* f(B, đội mũ): dựng lọn · x(H, y): dây buộc, nơ */
const HS5=[
 {n:'Mái lệch',f(B,cv){const u0=13;boy5(B);
   for(let i=0;i<6;i++){const a=-72+i*36;B.lock([S5(24+a*.12,68,.452),S5(24+a*.7,80,.53),S5(180-a*.55,68,.528),S5(180-a*.8,40,.502)],.085,.038,{q:.55})}
   for(let i=0;i<6;i++){const u=i/5;B.lock([S5(27-u*6,70,.45),S5(10-u*34,61-u*7,.548-u*.022),S5(-4-u*52,40-u*10,.54-u*.03),S5(-7-u*70,17+u0-u*(17+u0*.55),.478-u*.012)],.08-u*.008,.036,{q:.5})}
   for(let i=0;i<4;i++){const u=i/3;fil5(B,[27-u*8,68],[10-u*34,60-u*7],[-4-u*52,42-u*10],[-6-u*64,29-u*9])}for(let i=0;i<2;i++)fil5(B,[30+i*6,68],[41+i*18,59-i*5],[50+i*22,41-i*8],[50+i*28,30-i*8],.076);
   for(let i=0;i<4;i++){const u=i/3;B.lock([S5(29+u*6,70,.45),S5(41+u*18,60-u*5,.535),S5(52+u*24,38-u*9,.518),S5(47+u*34,20+u0*.6-u*14,.476)],.068,.032,{q:.5})}
   if(cv)return;B.lock([V5(.03,.44,-.03),V5(.01,.53,0),V5(-.055,.585,.035),V5(-.125,.565,.085)],.03,.02,{q:.8,cu:0});B.lock([V5(.05,.44,-.05),V5(.08,.51,-.05),V5(.14,.545,-.03)],.024,.016,{q:.8,cu:0})}},
 {n:'Búi cao',g:1,f(B,cv){up5(B,(a,j)=>[S5(a*.72+50.4,52,.484),S5(180,75+j*3,.494)]);comb5(B,V5(0,.462,-.125));
   if(!cv){const C=V5(0,.575,-.135),r=.125;B.ball(C.x,C.y,C.z,r*.9);for(let i=0;i<8;i++){const a=i/8*TAU,p=(d,y,k)=>V5(C.x+Math.sin(a+d)*r*k,C.y+y*r,C.z+Math.cos(a+d)*r*k);B.lock([p(0,-.86,.62),p(.75,-.3,1.06),p(1.6,.42,1.0),p(2.5,.96,.42),p(3.1,1.06,.06)],.072,.034,{q:.5,c:C})}B.lock([V5(.05,.62,-.05),V5(.1,.72,-.04),V5(.17,.74,.0)],.02,.013,{q:.8,cu:0})}
   for(const s of[-1,1]){B.lock([S5(s*10,76,.45),S5(s*38,55,.52),S5(s*55,20,.512),V5(s*.402,-.14,.2),V5(s*.37,-.3,.235)],.048,.026,{q:.45});B.lock([S5(s*22,74,.45),S5(s*58,48,.5),S5(s*77,18,.488),S5(s*83,-4,.462)],.066,.028,{q:.55});fil5(B,[s*12,72],[s*37,55],[s*50,38],[s*57,26],.068)}thin5(B,13)},
  x(H,y){H.as('cloth',tor(.092,.026),'#ff7fa0',0,y+.475,-.118,PI/2-.16)}},
 {n:'Hai bím',g:1,f(B){B.cap(line5(56,63,-25));
   for(const s of[-1,1]){B.lock([S5(s*36,76,.45),S5(s*68,48,.508),S5(s*81,17,.503),V5(s*.402,-.15,-.075)],.066,.028,{q:.6});B.lock([S5(s*176,42,.462),S5(s*162,16,.492),S5(s*138,-6,.494),V5(s*.352,-.21,-.17)],.08,.03,{q:.55});B.lock([S5(s*178,12,.452),S5(s*160,-6,.482),S5(s*138,-18,.482),V5(s*.345,-.225,-.17)],.074,.028,{q:.5});for(let j=0;j<8;j++){const a=84+j*13.4;B.lock([S5(s*(6+a*.86),79,.448),S5(s*a,45,.5),S5(s*(a*.84+12),9,.498),V5(s*(.375-j*.004),-.2-j*.004,-.13-j*.007)],.074,.03,{q:.7})}
     const cv=new T.CatmullRomCurve3([V5(s*.385,-.19,-.13),V5(s*.455,-.36,-.045),V5(s*.455,-.58,.065),V5(s*.415,-.8,.14)]),n=7,p=V5(),q=V5(),e=V5();for(let i=0;i<n;i++)for(const z of[-1,1]){cv.getPoint(i/n,p);cv.getPoint(Math.min(1,(i+1.35)/n),q);cv.getPoint((i+.6)/n,e);const w=.05-i*.0026;B.lock([V5(p.x+z*w*.78,p.y+.02,p.z-.012),V5(e.x+z*w*.62,e.y,e.z+.034),V5(q.x-z*w*.42,q.y,q.z+.012)],w*1.02,.036,{q:.75,n:9,c:V5(e.x,e.y,e.z-.09)})}
     for(let i=0;i<4;i++){const a=i/4*TAU;B.lock([V5(s*.415,-.81,.14),V5(s*.415+Math.sin(a)*.035,-.87,.145+Math.cos(a)*.03),V5(s*.41+Math.sin(a)*.026,-.955,.15+Math.cos(a)*.022)],.032,.022,{q:.7,n:9,c:V5(s*.415,-.8,.14)})}
     B.lock([S5(s*12,76,.45),S5(s*40,56,.523),S5(s*57,20,.516),V5(s*.408,-.13,.2),V5(s*.372,-.29,.232)],.056,.028,{q:.45})}
   for(const s of[-1,1])fil5(B,[s*14,72],[s*38,56],[s*51,38],[s*57,25],.07);thin5(B,13);crown5(B,.512,.505)},
  x(H,y){for(const s of[-1,1]){H.as('cloth',tor(.04,.019),'#ffb52e',s*.415,y-.81,.14,PI/2);for(const z of[-1,1])H.as('cloth',sph(.034,10,8),'#ffb52e',s*.415+z*.042,y-.81,.172,0,0,z*.5,1.25,.8,.5)}}},
 {n:'Dài mái thưa',g:1,f(B){const u0=13;B.cap(line5(56,63,-24));
   for(let r=0;r<2;r++)for(let i=0;i<11;i++){const a=102+i*15.6+(r?7:0),s=Math.sin(a*PI/180),k=Math.cos(a*PI/180),j=(i*29%5-2)*.012;B.lock([S5(a,76-r*10,.448),S5(a,38-r*12,.505),S5(a,0,.502),V5(s*.42+j,-.42,k*.35-.03),V5(s*.385+j*2,-.7-(i%3)*.03,k*.33-.05),V5(s*.32+j*4,-.88+(i%2)*.05,k*.35-.06)],.088,.032,{n:22,q:.7})}
   for(const s of[-1,1]){B.lock([S5(s*62,66,.45),S5(s*80,36,.5),S5(s*88,0,.5),V5(s*.42,-.34,.03),V5(s*.375,-.58,.05),V5(s*.32,-.74,.09)],.08,.032,{n:22,q:.6});B.lock([S5(s*12,76,.45),S5(s*40,56,.527),S5(s*57,20,.522),V5(s*.41,-.16,.2),V5(s*.375,-.37,.215),V5(s*.29,-.52,.24)],.064,.03,{n:22,q:.45});B.lock([S5(s*20,74,.45),S5(s*50,50,.515),S5(s*69,14,.512),V5(s*.44,-.2,.11),V5(s*.4,-.42,.13),V5(s*.34,-.6,.16)],.068,.03,{n:22,q:.45})}
   for(const s of[-1,1])fil5(B,[s*14,72],[s*40,56],[s*52,38],[s*58,24],.074);thin5(B,u0);crown5(B,.515,.508)}},
 {n:'Bob cúp',g:1,f(B){const u0=13;B.cap(line5(56,63,-26));
   for(let r=0;r<2;r++)for(let i=0;i<13;i++){const a=88+i*15.3+(r?7:0),s=Math.sin(a*PI/180),k=Math.cos(a*PI/180);B.lock([S5(a,76-r*12,.448),S5(a,40-r*12,.512),S5(a,2,.528),V5(s*.485,-.27,k*.44-.01),V5(s*.385,-.42,k*.36)],.092,.036,{n:20,q:.7})}
   for(const s of[-1,1]){B.lock([S5(s*14,76,.45),S5(s*44,55,.53),S5(s*61,16,.535),V5(s*.452,-.17,.17),V5(s*.415,-.33,.2),V5(s*.345,-.425,.215)],.076,.034,{n:20,q:.45});B.lock([S5(s*28,74,.45),S5(s*62,48,.522),S5(s*80,8,.532),V5(s*.48,-.22,.05),V5(s*.43,-.37,.07),V5(s*.36,-.44,.09)],.084,.034,{n:20,q:.5})}
   for(let i=0;i<7;i++){const a=-39+i*13;B.lock([S5(a*.4,76,.45),S5(a*.8,57,.515),S5(a,34+u0*.5,.51),S5(a*1.02,12+u0-Math.abs(a)*.12,.466)],.054,.026,{q:.6})}for(const s of[-1,1])fil5(B,[s*16,72],[s*43,55],[s*56,37],[s*62,22],.08);crown5(B,.522,.52)}},
 {n:'Đuôi ngựa',g:1,f(B){const u0=13;up5(B,(a,j)=>[S5(a*.6+72,48,.48),S5(180,66+j*2,.495)]);comb5(B,V5(0,.425,-.235));
   for(let i=0;i<9;i++){const a=i/9*TAU,s=Math.sin(a),k=Math.cos(a);B.lock([V5(s*.055,.42+k*.033,-.24),V5(s*.12,.56+k*.08,-.42),V5(s*.17,.36+k*.06,-.62),V5(s*.14,.02,-.66),V5(s*.08+.02,-.32+(i%3)*.05,-.56)],.082,.04,{n:22,q:.6,c:V5(0,.2,-.42)})}
   for(const s of[-1,1]){B.lock([S5(s*10,76,.45),S5(s*38,55,.52),S5(s*55,20,.512),V5(s*.4,-.15,.2),V5(s*.365,-.36,.225)],.052,.026,{q:.45});B.lock([S5(s*22,74,.45),S5(s*58,48,.5),S5(s*77,18,.488),S5(s*83,-4,.462)],.066,.028,{q:.55});fil5(B,[s*12,72],[s*37,55],[s*50,38],[s*57,26],.068)}
   for(let i=0;i<5;i++){const a=-26+i*13;B.lock([S5(8+a*.3,76,.45),S5(6+a*.8,57,.52),S5(-4+a*1.1,34+u0*.5,.512),S5(-12+a*1.25,12+u0+Math.abs(a)*.05,.466)],.052,.026,{q:.5})}},
  x(H,y){H.as('cloth',tor(.075,.034),'#ff6b8a',0,y+.43,-.25,-.75)}},
 {n:'Hai mái',f(B,cv){boy5(B);
   for(const s of[-1,1])for(let i=0;i<3;i++){const a=14+i*30;B.lock([S5(s*6,74,.452),S5(s*(40+a*.6),80,.525),S5(s*(180-a*1.05),66,.525),S5(s*(180-a*1.25),38,.502)],.085,.038,{q:.55})}
   for(const s of[-1,1])for(let i=0;i<5;i++){const u=i/4;B.lock([S5(s*(2+u*8),73-u*2,.45),S5(s*(8+u*22),63-u*6,.548-u*.016),S5(s*(21+u*31),42-u*8,.545-u*.024),S5(s*(33+u*38),23.5-u*20,.484-u*.012)],.074-u*.006,.036,{q:.45})}
   for(const s of[-1,1])for(let i=0;i<3;i++){const u=i/2;fil5(B,[s*(3+u*8),70],[s*(8+u*22),61-u*6],[s*(20+u*31),43-u*8],[s*(29+u*37),31-u*13])}
   if(cv)return;B.lock([V5(-.02,.44,-.02),V5(-.03,.52,-.02),V5(-.09,.56,.0)],.024,.016,{q:.8,cu:0});B.lock([V5(.02,.44,-.03),V5(.04,.52,-.04),V5(.1,.55,-.03)],.022,.015,{q:.8,cu:0})}},
 {n:'Xoăn tơi',f(B){B.cap(a=>a<17?58:a<62?58-(a-17)*.5:a<88?35.5-(a-62)*1.13:a<104?6:a<126?6-(a-104)*1.45:-26);
   [[82,5,0],[66,11,.4],[50,15,.1],[34,19,.6],[18,19,.3],[2,17,.7],[-13,15,.2]].forEach(([e,n,o],r)=>{for(let i=0;i<n;i++){let a=(i+o)/n*360;a=a>180?a-360:a;const A=Math.abs(a);if(A<66&&e<47||A<92&&e<30||A<106&&e<15||A<116&&e<0)continue;const s=(i+r)%2?1:-1,d=1+(i*7%5)*.09;B.lock([S5(a,e+11,.452),S5(a+s*8*d,e+4,.518),S5(a+s*10*d,e-6,.527),S5(a+s*2*d,e-15,.503),S5(a-s*4*d,e-18,.462)],.074,.046,{q:.66,n:13})}});
   for(let i=0;i<7;i++){const a=-48+i*16,s=i%2?1:-1;B.lock([S5(a*.5,72,.45),S5(a*.8+s*5,58,.54),S5(a+s*8,43,.542),S5(a+s*3,31-Math.abs(a)*.1,.512),S5(a-s*4,27-Math.abs(a)*.1,.478)],.07,.042,{q:.6,n:14})}}}];
const hairG5=(st,q,cv)=>M('hr5'+[st,q,cv],()=>{const B=new Hair5(q);if(cv===2)[[-30,-26,16],[-10,-6,20],[10,12,17],[29,31,13]].forEach(c=>B.lock([S5(c[0]*.7,62,.44),S5(c[0],46,.452),S5(c[1],c[2]+10.4,.455)],.062,.02,{q:.8}));else HS5[st].f(B,cv);if(cv===1)B.cov();return B.geo()});
const HT5={value:0};/* đồng hồ chung: tóc dài đung đưa nhẹ */
const hairM5=(hc,tip)=>M('hm5'+hc+(tip||''),()=>{const m=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.46,metalness:0,envMap:matP.envMap,envMapIntensity:.5}),A={value:new T.Color(hc)},B={value:new T.Color(tip||hc)};
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,{hA:A,hB:B,ht:HT5});s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 hl;uniform vec3 hA,hB;uniform float ht;varying vec3 vHl,vHp,vHc;').replace('#include <begin_vertex>','#include <begin_vertex>\nvHl=hl;vHp=position;{float t=hl.x,r=hl.z;vHc=r<-.5?hA*.72:mix(hA,hB,pow(t,1.6))*(.74+.26*min(1.,t*3.2))*(1.+(r-.5)*.12);float w=smoothstep(-.12,-.85,position.y);transformed.x+=sin(ht*1.7+position.y*5.+r*3.)*.018*w;transformed.z+=cos(ht*1.3+position.y*4.)*.014*w;}');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vHl,vHp,vHc;').replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb=vHc;').replace('#include <opaque_fragment>',`{float cp=step(vHl.z,-.5),hy=mix(vHl.y,sin(atan(vHp.x,vHp.z)*26.+vHp.y*6.)*.85,cp),ac=abs(hy),vis=1.-step(1.5,ac),nv=dot(normal,normalize(vViewPosition)),fr=pow(1.-max(0.,nv),3.),Lm=clamp(dot(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse,vec3(.33))/max(.012,dot(diffuseColor.rgb,vec3(.33)))*1.5,.2,1.1);
float el=asin(clamp(vHp.y/max(.2,length(vHp)),-1.,1.))+(vHl.z-.5)*.1,fl=.78+.34*sin(hy*9.+vHl.z*40.),g=(exp(-pow((el-.74)/.15,2.))*.8+exp(-pow((el-.32)/.08,2.))*.22+exp(-pow((vHp.y+.5)/.1,2.))*.25)*vis*(1.-.75*ac*ac)*fl*(1.-.6*cp);
outgoingLight-=(reflectedLight.directSpecular+reflectedLight.indirectSpecular)*.9*cp;outgoingLight*=.93+.12*sin(hy*21.+vHl.z*60.)*vis;outgoingLight+=((diffuseColor.rgb*1.6+.05)*g*.85*max(0.,nv)+diffuseColor.rgb*fr*.5)*Lm;}
#include <opaque_fragment>`)};m.customProgramCacheKey=()=>'hr5';return m});
/* ================= 12 nét riêng của khuôn mặt, 8 màu mắt =================
   ez [rộng, cao, xếch] · la mi dài · bw mày đậm · dt [tàn nhang, nốt ruồi, miếng dán, má tim] · dm [lúm, răng khểnh, bóng mắt, môi] · còn lại cộng vào cảm xúc */
const FST=[{n:'Trong veo'},{n:'Lúm đồng tiền',dm:[1,0,0,0],b:{mw:.14,mc:.18,bl:.1}},{n:'Mắt phượng',ez:[1.05,.94,.1],la:1,dm:[0,0,1,.4],b:{lt:.22,bt:.15}},{n:'Tàn nhang',dt:[1,0,0,0],b:{by:.08}},{n:'Kính tròn',gl:1},{n:'Lạnh lùng',ez:[1.04,.95,.05],bw:1.34,b:{uo:-.17,lt:.22,by:-.42,bt:.3,mw:-.16,mc:-.42}},{n:'Long lanh',ez:[1.07,1.08,0],la:1,b:{sp:.75,ps:.1,by:.12}},{n:'Duyên',dt:[0,1,0,0],dm:[0,0,.35,1],la:1,b:{uo:-.05,mc:.12}},{n:'Hiền lành',ez:[1,.98,-.09],b:{lt:-.28,bt:-.42,by:.12,bl:.22}},{n:'Răng khểnh',dm:[0,1,0,0],b:{mw:.16,mc:.3}},{n:'Tinh nghịch',dt:[0,0,1,0],bw:1.15,b:{ba:.3,mx:.4,bt:.22,mc:.15}},{n:'Má tim',ez:[1.03,1.04,0],dt:[0,0,0,1],la:1,b:{bl:.25,mc:.1}}];
const EYC=[['#c98a52','#7d4a26','#2c150c'],['#8f7a70','#4a3a36','#171012'],['#8fd3ff','#2f86d8','#0f2f66'],['#a6e07e','#3f9a52','#123f22'],['#d3b0ff','#8152cc','#2f1a63'],['#ffd66e','#cf8a22','#5e3208'],['#ffb0c8','#d9587e','#6a1a38'],['#c6d8e2','#6f8c9e','#26394a']];
/* ================= Cảm xúc ================= */
const E0={uo:1,lo:0,lt:0,gx:0,gy:0,ps:1,sp:0,by:0,bt:0,ba:0,mw:1,mc:.55,mo:0,mr:0,mx:0,bl:.5,tr:0,jo:0,pf:0,wk:0,hx:0,hy:0,hz:0,sw:0,wv:0},EKEY=Object.keys(E0);
const EMO={binh:{n:'Bình thường',mc:.6,bl:.45},tuoi:{n:'Mỉm cười',mc:.95,mw:1.16,lo:.3,by:.22,bl:.7,sp:.25,hz:.04},
 vui:{n:'Vui',jo:1,uo:0,lo:1,by:.35,mw:1.35,mc:1,mo:.72,bl:.95,hz:.09,hx:-.06},hao:{n:'Háo hức',uo:1.2,ps:1.1,sp:1,by:.8,mw:1.3,mc:1,mo:.95,bl:.9,hx:-.1},ngac:{n:'Ngạc nhiên',uo:1.17,ps:.76,by:1.1,mw:.62,mc:0,mo:.9,mr:1,bl:.3,hx:-.12},
 nghi:{n:'Suy nghĩ',uo:.82,lo:.12,gx:.7,gy:.6,by:.3,ba:.7,mw:.62,mc:-.12,mx:.55,bl:.35,hz:-.13,hy:.16},buon:{n:'Buồn',uo:.74,lo:.1,lt:-.8,gy:-.45,ps:1.12,by:.25,bt:-1,mw:.72,mc:-.85,bl:.55,tr:1,hx:.14,wv:.35},
 doi:{n:'Dỗi',uo:.58,lt:.75,gx:-.85,gy:.05,by:-.35,bt:.95,mw:.45,mc:-.55,pf:1,bl:.8,hy:-.3,hz:.06},ngai:{n:'Ngại',uo:.7,lo:.35,lt:-.35,gx:.6,gy:-.75,by:.4,bt:-.55,mw:.6,mc:.5,bl:1.6,wv:.8,hx:.13,hz:-.14,hy:.14,sw:.6},
 quyet:{n:'Quyết tâm',uo:.8,lo:.3,lt:.62,gy:.08,ps:1.02,sp:.45,by:-.4,bt:.95,mw:.95,mc:.75,mx:.35,bl:.45,hx:.07},nhay:{n:'Nháy mắt',wk:1,uo:1.02,lo:.25,mw:1.15,mc:1,mo:.3,mx:.35,by:.3,bl:.8,sp:.6,hz:.15,hx:-.04},
 /* dùng riêng cho máy: chăm chú học, và năm nét diễn của rạp phim, võ đài, phố nói chuyện */
 hoc:{uo:.8,lo:.08,gy:-.6,by:-.12,bt:.1,mw:.72,mc:.4,bl:.45},cuoi:{lo:.36,uo:.97,by:.3,mw:1.2,mc:1,mo:.3,bl:.85,sp:.3},gian:{uo:.76,lo:.12,lt:.85,by:-.6,bt:1.1,mw:.74,mc:-.7,bl:.6,hx:.05},rau:{uo:.78,lo:.1,lt:-.75,gy:-.25,ps:1.1,by:.3,bt:-1,mw:.72,mc:-.8,bl:.55,tr:.16,wv:.25},lo:{uo:1.03,by:.55,bt:-.85,mw:.6,mc:-.32,bl:.4,wv:.5,ps:.92}};
const MKEY=['','tuoi','vui','hao','ngac','nghi','buon','doi','ngai','quyet','nhay'];/* thứ tự gửi qua phòng chung, chỉ thêm vào cuối */
const mix5=(A,E)=>{const q={...E0,...E};for(const k in A.bs)if(k!=='mc'||!E.mr)q[k]+=A.bs[k]*(k==='uo'||k==='lt'?1-q.jo:k==='mw'||k==='mc'?1-Math.min(1,q.mo)*.6:1);return q};
/* o: {tone, eye, hair, hc, tip, face, cv: 0 thường, 1 đội mũ, 2 trùm kín, q} */
function head5(o){const F=FST[o.face]||FST[0],st=HS5[o.hair]?o.hair:0,girl=HS5[st].g||F.la?1:0,mt=headM5(o.tone,EYC[o.eye]||EYC[0],o.hc),U=mt.userData.u,face=new T.Mesh(headG5(o.q,girl),mt),hair=new T.Mesh(hairG5(o.cv===2?0:st,o.q,o.cv),hairM5(o.hc,o.tip));
  for(const m of[face,hair]){m.castShadow=m.receiveShadow=true}const z=F.ez||[1,1,0];U.ez.value.set(z[0],z[1],z[2],0);if(F.dt)U.dt5.value.set(...F.dt);if(F.dm)U.dm5.value.set(...F.dm);
  const A={face,hair,U,girl:!!HS5[st].g,bs:F.b||{},bw:F.bw||1,emo:'binh',bk:rnd(1.5,3.5),bp:0,sc:0,sx:0,sy:0,lx:0,ly:0,t0:rnd(0,9),talk:0,hx:0,hy:0,hz:0,up:0,kick:0};A.tg=mix5(A,EMO.tuoi);A.cur={...A.tg};set5(A,1,0,0,0);
  if(o.glasses||F.gl){A.gl=[new T.Mesh(M('gls5',()=>{const K=new Cut('leather');for(const k of[-1,1]){const r=new T.TorusGeometry(1,.052,7,34);r.scale(.132,.138,.132);K.as('leather',r,'#2b2430',k*.155,-.03,.43,0,k*.2);K.as('leather',tub5([V5(k*.282,0,.392),V5(k*.4,0,.24),V5(k*.455,-.01,.02)],()=>.0062,8,6),'#2b2430')}K.as('leather',tub5([V5(-.023,-.01,.454),V5(0,.004,.462),V5(.023,-.01,.454)],()=>.006,6,6),'#2b2430');return keep5(K.mesh().geometry)}),matP)];
    if(o.q)A.gl.push(new T.Mesh(M('glc5',()=>{const B=new Build();for(const k of[-1,1]){const c=new T.CircleGeometry(1,32);c.scale(.132,.138,1);B.add(c,'#dff0ff',k*.155,-.03,.43,0,k*.2)}return keep5(B.mesh(matG).geometry)}),M('glm5',()=>new T.MeshStandardMaterial({color:'#dff0ff',transparent:true,opacity:.1,roughness:.02,envMap:matP.envMap,envMapIntensity:1.4,depthWrite:false}))))}
  return A}
/* đưa trạng thái hiện tại vào shader. bl: 1 là đang chớp; gx, gy: hướng nhìn */
function set5(A,t,bl,gx,gy){const c=A.cur,U=A.U,j=c.jo,op=c.uo*(1-bl*(1-j)),tr=c.tr*Math.sin(t*19)*.25,by=c.by+Math.sin(t*1.3)*.05-bl*.25,tk=A.talk>0?.35+.55*Math.abs(Math.sin(t*11)*Math.sin(t*6.3+1)):0,mo=Math.max(c.mo*(1+Math.sin(t*7)*.05),tk),lo=c.lo*(1-j);
  U.f3.value.set(c.mw*(1+Math.sin(t*2.2)*.008),c.mc+tr*.5,mo,c.mr);U.f4.value.set(c.mx,c.bl,c.tr,j);U.f5.value.set(t,c.sw,0,c.wv*(1+tr));U.qs.value.set(1/c.ps,c.sp,c.tr,t);U.pf.value=c.pf*(.85+.15*Math.sin(t*2.4));
  for(let i=0;i<2;i++){const k=i?1:-1,ra=i?by+c.ba:by-c.ba*.55,o=clamp(op*(c.ba>.5&&!i?.88:1)*(i?1-c.wk*.96:1),0,1.3),w1=Math.min(1,o);
    /* mí trên: đóng thì cong xuống, mở thì cong lên; cười thì hai mí gặp nhau thành hình trăng */
    U.uu.value[i].set(lp5(lp5(-.13,0,o),-.1,j),lp5(lp5(-.24,.5,o),.36,j),c.lt*.2*w1,1);U.ud.value[i].set(lp5(lp5(-.15,-.03,Math.min(1,o*2)),-.115,j),lp5(lp5(-.27,-.56+lo*.3,Math.min(1,o*2.4)),.34,j),0,-1);
    U.ub.value[i].set(.142+ra*.036-(i?c.wk*.012:0),.392-Math.max(0,ra)*.018,k*c.bt*.36,A.bw);U.ug.value[i].set(gx*.13-k*.1,gy*.12-.012,1).normalize()}}
function emo5(A,k){A.emo=k;A.tg=mix5(A,EMO[k]||EMO.binh);if(k==='ngac'||k==='hao')A.bk=1.6;A.kick=1}
/* khuôn mặt sống: chớp mắt (đôi khi hai cái), liếc nhỏ, nhìn theo người, chuyển cảm xúc mượt. look: {x,y} -1..1 */
function step5(A,dt,t,look){const c=A.cur,q=A.tg,sp=1-Math.pow(.0009,dt);for(const k of EKEY)c[k]+=(q[k]-c[k])*sp;t+=A.t0;
  A.bk-=dt;if(A.bk<=0){A.bp=.17;A.bk=Math.random()<.22?.26:rnd(1.8,4.6)*(A.emo==='ngai'?.6:A.emo==='ngac'?1.6:1)}if(A.bp>0)A.bp-=dt;const bl=A.bp>0?Math.sin(clamp(A.bp/.17,0,1)*PI):0;
  A.sc-=dt;if(A.sc<=0){A.sc=rnd(.7,2.6);const m=A.emo==='nghi'?.5:A.emo==='ngai'?.55:.28;A.sx=rnd(-m,m);A.sy=rnd(-m*.6,m*.6)}const ka=Math.min(1,dt*14),lx=look?look.x:0,ly=look?look.y:0;A.lx+=(lx*(1-Math.min(.8,Math.abs(c.gx)))+A.sx-A.lx)*ka;A.ly+=(ly*(1-Math.min(.8,Math.abs(c.gy)))+A.sy-A.ly)*ka;
  let gx=clamp(c.gx+A.lx,-1.15,1.15),gy=clamp(c.gy+A.ly,-1.1,1.1);if(A.emo==='ngai'&&Math.sin(t*.9)>.72){gx*=-.15;gy=.1}set5(A,t,bl,gx,gy);
  A.kick*=Math.pow(.004,dt);const kk=A.kick>.01?Math.sin(A.kick*9)*A.kick:0,hop=A.emo==='hao'?Math.abs(Math.sin(t*5)):0;A.hx=c.hx+Math.sin(t*1.1)*.018-hop*.04+(A.emo==='buon'?Math.sin(t*3.1)*.012:0);A.hy=c.hy+Math.sin(t*.53)*.05+lx*.3*(1-Math.min(1,Math.abs(c.hy)*2));A.hz=c.hz+Math.sin(t*.8)*.025+kk*.05;A.up=hop*.05+kk*.04}
/* phim, võ đài, phố nói chuyện: nét mặt là hàm của thời gian nên tua tới lui đều đúng; hai khung liền nhau thì chuyển mượt */
const MD5={ok:'binh',happy:'cuoi',wow:'ngac',sad:'rau',mad:'gian',worry:'lo'},MS5={ah:{mo:1,mw:1.02,mr:.2,mc:.6},ee:{mo:.4,mw:1.32,mr:0,mc:.8},oh:{mo:.85,mw:.56,mr:1,mc:0},fr:{mo:0,mc:-.8,mw:.8,mr:0},ln:{mo:0,mc:0,mw:.7,mr:0,wv:.7},sm:{mo:.36,mw:.86,mr:.1,mc:.5}};
function act5(A,mood,eyes,mo,t,gx=0,gy=0){const E={...(eyes==='joy'?EMO.vui:EMO[MD5[mood]||mood]||EMO.binh)},key=mood+'|'+eyes+'|'+mo;if(mo&&eyes!=='joy'){const m0=E.mc;Object.assign(E,MS5[mo]);if(m0<0&&E.mc>0)E.mc=E.mc*.25-.12}if(key!==A.key){A.key=key;A.tg=mix5(A,E)}const dt=t-(A.lt==null?-9:A.lt);A.lt=t;const k=dt<0||dt>.3?1:1-Math.pow(.00001,dt),km=dt<0||dt>.3?1:1-Math.pow(1e-9,dt),c=A.cur,q=A.tg;for(const n of EKEY)c[n]+=(q[n]-c[n])*(n==='mo'||n==='mw'||n==='mr'||n==='mc'?km:k);A.sh=eyes==='shut'?1:0;A.bv=(A.bv||0)+(A.sh-(A.bv||0))*(dt<0||dt>.3?1:Math.min(1,dt*22));A.talk=0;set5(A,t+A.t0,A.bv,clamp(c.gx+gx,-1.1,1.1),clamp(c.gy+gy,-1,1))}
