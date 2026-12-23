/* có cược thì mới có hũ xu */
let coinOn=1;
/* ================= Võ đài PK: bầu trời hư không, võ đài nổi, khán đài, bảng câu hỏi ================= */
const BLU='#4da3ff',RED='#ff5d4d',GLD='#ffcf5a',mob=K.mob,rn=(a,b)=>a+Math.random()*(b-a);
const sm=(a,b,x)=>{const u=clamp((x-a)/(b-a),0,1);return u*u*(3-2*u)},oB=u=>{u=clamp(u,0,1)-1;return 1+2.6*u*u*u+1.6*u*u},oC=u=>1-Math.pow(1-clamp(u,0,1),3),iC=u=>Math.pow(clamp(u,0,1),3);
const O3=new T.Object3D(),set3=(m,i,x,y,z,rx=0,ry=0,rz=0,s=1,sy=s,sz=s)=>{O3.position.set(x,y,z);O3.rotation.set(rx,ry,rz);O3.scale.set(s||1e-4,sy||1e-4,sz||1e-4);O3.updateMatrix();m.setMatrixAt(i,O3.matrix);m.instanceMatrix.needsUpdate=true};
const inst=(g,mt,n,c)=>{const m=new T.InstancedMesh(g,mt,n);m.frustumCulled=false;if(c)for(let i=0;i<n;i++)m.setColorAt(i,new T.Color(typeof c==='function'?c(i):c));return m};
const GN=`float h1(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}`;
/* ---- vân đá: nhiễu lặp kín nên trải nhiều ô không thấy đường nối ---- */
const LAT=(()=>{const a=new Float32Array(4096);for(let i=0;i<4096;i++)a[i]=hs(i,1,3);return a})();
const tn=(x,y,p)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,a=((i%p)+p)%p,b=((j%p)+p)%p,c=(a+1)%p,d=(b+1)%p,s=u*u*(3-2*u),t=v*v*(3-2*v),q=(m,n)=>LAT[(m*57+n*131+p*7)&4095];return(q(a,b)*(1-s)+q(c,b)*s)*(1-t)+(q(a,d)*(1-s)+q(c,d)*s)*t};
const tf=(x,y,p,o=4)=>{let s=0,a=.5,k=1;for(let i=0;i<o;i++){s+=a*tn(x*k*p,y*k*p,p*k);k*=2;a*=.5}return s/(1-Math.pow(.5,o))};
const pix=(n,f,srgb=true)=>{const t=canvasTex(n,n,x=>{const im=x.createImageData(n,n),d=im.data;for(let j=0;j<n;j++)for(let i=0;i<n;i++){const c=f(i/n,j/n),k=(j*n+i)*4;d[k]=c[0];d[k+1]=c[1];d[k+2]=c[2];d[k+3]=255}x.putImageData(im,0,0)});t.wrapS=t.wrapT=T.RepeatWrapping;if(!srgb)t.colorSpace=T.NoColorSpace;return t};
const marT=()=>M('marT',()=>pix(mob?256:512,(u,v)=>{const w=tf(u,v,4,5)-.5,q=tf(u,v,3,3)-.5,a=Math.abs(SI((u*2+v+w*2.2)*TAU)),b=Math.abs(SI((u-v*2+q*2.6+w)*TAU)),e=Math.pow(1-a,14)*.55+Math.pow(1-b,26)*.4,n=tf(u,v,8,4),k=246-26*(1-n)-e*92;return[k-e*10,k-e*16,k+4]}));
const rokT=()=>M('rokT',()=>pix(mob?256:512,(u,v)=>{const n=tf(u,v,5,5),m=tf(u,v,22,3),r=1-Math.abs(tf(u,v,6,4)*2-1),c=Math.pow(clamp((r-.86)/.14,0,1),2),k=(118+n*150)*(.86+.2*m)-c*96;return[k,k,k+3]}));
const matK=new T.MeshStandardMaterial({vertexColors:true,map:rokT(),bumpMap:rokT(),bumpScale:3,roughness:.9,envMap:matP.envMap,envMapIntensity:.4});
const matB=new T.MeshStandardMaterial({map:marT(),roughness:.34,metalness:.02,envMap:matP.envMap,envMapIntensity:.55});marT().repeat.set(.24,.24);
/* khối đá có toạ độ vân tính theo hướng mặt */
class Rock extends Build{geo(sc=.42,o=0){const m=super.mesh(matK),P=this.p,N=this.n,U=[];for(let i=0;i<P.length;i+=9){let a=0,b=0,c=0;for(let j=0;j<9;j+=3){a+=Math.abs(N[i+j]);b+=Math.abs(N[i+j+1]);c+=Math.abs(N[i+j+2])}for(let j=0;j<9;j+=3){const x=P[i+j],y=P[i+j+1],z=P[i+j+2];if(b>=a&&b>=c)U.push(x*sc+o,z*sc);else if(a>=c)U.push(z*sc+o,y*sc);else U.push(x*sc+o,y*sc)}}m.geometry.setAttribute('uv',new T.Float32BufferAttribute(U,2));return m.geometry}
  rock(sc,o){const m=new T.Mesh(this.geo(sc,o),matK);m.castShadow=m.receiveShadow=true;return m}}
/* tảng đá sần: cầu thô bị đục đẽo */
const boulder=(k,d=2,sq=1,am=.34)=>M('bld'+k+d,()=>{const g=new T.IcosahedronGeometry(1,d).toNonIndexed(),P=g.attributes.position,v=new T.Vector3();for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);const n=n2(v.x*2.1+k*7+9,v.y*2.1+v.z*1.7+k*3+9)*.65+n2(v.z*4+k*5+9,v.x*3.4+v.y*4+9)*.35,s=1-am+n*am*1.7;P.setXYZ(i,v.x*s,v.y*s*sq,v.z*s)}g.computeVertexNormals();return g});

/* ================= Bầu trời ================= */
const SP=Math.min(2,R.getPixelRatio());
function skyMap(){const w=mob?1536:2560,rt=new T.WebGLRenderTarget(w,w/2,{depthBuffer:false}),q=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({depthTest:false,depthWrite:false,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`varying vec2 u;${GN}
void main(){float ph=(u.x-.5)*6.28318,th=(u.y-.5)*3.14159;vec3 d=vec3(cos(th)*sin(ph),sin(th),cos(th)*cos(ph));
vec3 w=vec3(fb(d*2.1+3.),fb(d*2.1+11.),fb(d*2.1+23.))-.5;float n=fb(d*2.3+w*2.),m=fb(d*3.4-w*2.6+7.),k=fb(d*1.2+w*.8+31.);
float bd=exp(-pow(dot(d,normalize(vec3(.42,.8,.3)))-.12,2.)*6.);
vec3 c=mix(vec3(.022,.028,.105),vec3(.075,.05,.235),smoothstep(.32,.68,k));
c+=vec3(.34,.13,.66)*pow(smoothstep(.36,.78,n),1.5)*(.3+bd);
c+=vec3(.92,.26,.56)*pow(smoothstep(.44,.82,m),1.8)*bd*.95;
c+=vec3(.07,.44,.78)*pow(smoothstep(.4,.8,fb(d*2.9+w*1.4+61.)),1.7)*(.22+bd*.8);
c+=vec3(1.,.82,.7)*pow(smoothstep(.62,.9,m*.6+n*.5),2.5)*bd*.7;
c*=1.-.62*smoothstep(.5,.74,fb(d*5.+w*3.2+51.))*bd;
/* hành tinh có vành */
vec3 P=normalize(vec3(-.46,.37,-.84)),ax=normalize(cross(vec3(0.,1.,0.),P)),ay=cross(P,ax);vec2 q=vec2(dot(d,ax),dot(d,ay))/.105;float z=dot(d,P);
if(z>0.){float r=length(q);vec3 L=normalize(vec3(.75,.45,.5));float g=exp(-max(r-1.,0.)*3.2)*.34;c+=vec3(.42,.5,1.)*g*step(1.,r);
if(r<1.){vec3 N=vec3(q,sqrt(1.-r*r));float l=clamp(dot(N,L),0.,1.),s=fb(vec3(q.x*1.2,(q.y+q.x*.28)*5.5,2.)+w);vec3 b=mix(vec3(.34,.44,.98),vec3(.98,.74,.9),smoothstep(.35,.7,s));float ed=smoothstep(1.,.975,r);c=mix(c,b*(.1+l*1.02)+vec3(.35,.5,1.)*pow(1.-N.z,3.)*.7*(.3+l),ed);}
vec2 e=mat2(.94,.34,-.34,.94)*q;float o=length(vec2(e.x,e.y/.27));float a=smoothstep(1.4,1.48,o)*smoothstep(2.36,2.2,o)*(.45+.55*vn(vec3(o*15.,1.,1.)))*(1.-.75*smoothstep(.05,.0,abs(o-1.86)-.03));if(r<1.&&e.y>0.)a=0.;c=mix(c,vec3(1.,.86,.74)*(.55+.4*smoothstep(-2.,2.,e.x)),a*.85);}
gl_FragColor=vec4(c,1.);}`})),s=new T.Scene(),o=R.getRenderTarget();s.add(q);R.setRenderTarget(rt);R.render(s,new T.Camera());R.setRenderTarget(o);q.geometry.dispose();q.material.dispose();return rt.texture}
function makeSky(){fcam.near=.1;fcam.far=150;const g=new T.Group(),U={m:{value:skyMap()},k:{value:1},t:{value:0},px:{value:SP}};
  const d=new T.Mesh(new T.SphereGeometry(56,48,28),new T.ShaderMaterial({uniforms:U,side:T.BackSide,depthWrite:false,vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;uniform sampler2D m;uniform float k;void main(){vec3 d=normalize(p);gl_FragColor=vec4(texture2D(m,vec2(atan(d.x,d.z)/6.28318+.5,asin(clamp(d.y,-1.,1.))/3.14159+.5)).rgb*k,1.);}'}));d.renderOrder=-9;d.frustumCulled=false;g.add(d);
  const N=mob?460:900,B=mob?16:26,P=new Float32Array((N+B)*3),C=new Float32Array((N+B)*3),Z=new Float32Array((N+B)*2),c=new T.Color();for(let i=0;i<N+B;i++){const y=hs(i,1)*1.7-.75,a=hs(i,2)*TAU,r=Math.sqrt(Math.max(0,1-Math.min(1,y*y)));P.set([CO(a)*r*52,clamp(y,-1,1)*52,SI(a)*r*52],i*3);c.set(['#ffffff','#bcd6ff','#ffe2c0','#d8c8ff'][i%4]);C.set([c.r,c.g,c.b],i*3);Z.set([i<N?1.1+Math.pow(hs(i,3),4)*3.4:22+hs(i,4)*30,hs(i,5)*TAU],i*2)}
  const sg=new T.BufferGeometry();sg.setAttribute('position',new T.BufferAttribute(P,3));sg.setAttribute('c',new T.BufferAttribute(C,3));sg.setAttribute('z',new T.BufferAttribute(Z,2));
  const st=new T.Points(sg,new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:'attribute vec3 c;attribute vec2 z;varying vec3 v;varying float b;uniform float t,px;void main(){float w=.72+.28*sin(t*(1.+z.y*.35)+z.y*7.);v=c*w;b=z.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=z.x*px*(b>9.?.8+.2*w:1.);}',fragmentShader:'varying vec3 v;varying float b;uniform float k;void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p),a;if(b>9.){vec2 q=abs(p);a=exp(-r*34.)+.55*exp(-q.y*34.)*pow(max(0.,1.-q.x),3.)+.55*exp(-q.x*34.)*pow(max(0.,1.-q.y),3.)+.16*exp(-r*5.);}else a=smoothstep(1.,.1,r);gl_FragColor=vec4(v,a*k*(1.-step(1.,r)));}'}));st.frustumCulled=false;st.renderOrder=-8;g.add(st);return{g,U}}
