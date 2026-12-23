/* ================= Dựng một phim: rãnh diễn xuất + góc máy, mọi thứ là hàm của thời gian nên tua được ================= */
const CH={x:mixN,y:mixN,z:mixN,ry:mixA,aL:mixV,aR:mixV,hy:mixN,hx:mixN,hz:mixN,lean:mixN,tw:mixN,jump:mixN,sway:mixN,bt:mixN,s:mixN,op:mixN},D0={x:.8,y:.4,z:.8,ry:.4,aL:.28,aR:.28,hy:.35,hx:.35,hz:.35,lean:.35,tw:.35,jump:.3,sway:.3,bt:.4,s:.4,op:.4};
const D1={ry:0,aL:G1.idle[0],aR:G1.idle[1],hy:0,hx:0,hz:0,lean:0,tw:0,jump:0,sway:0,bt:-.12,s:1,op:1};
class Doll{constructor(){this.k={}}
  /* set(t,{...},dur): từ thời điểm t chuyển sang trạng thái mới */
  set(t,o,d){o={...o};if(o.g){const g=G1[o.g];o.aL=g[0];o.aR=g[1];o.ge=o.g;delete o.g}for(const n in o){let c=this.k[n];if(!c){c=this.k[n]=new Track();if(t>.02)c.add(-1,n in D1?D1[n]:n==='x'||n==='y'||n==='z'?o[n]:null,0)}c.add(t,o[n],CH[n]?(c.k.length?d==null?D0[n]:d:0):0)}return this}
  at(t){const s={aL:G1.idle[0],aR:G1.idle[1],x:0,y:0,z:0,ry:0,hy:0,hx:0,hz:0,walk:0,mood:'ok'};for(const n in this.k){const v=this.k[n].at(t,CH[n]);if(v!=null)s[n]=v}
    /* đang đổi chỗ thì bước chân */
    for(const n of['x','z']){const q=this.k[n]&&this.k[n].last(t);if(q&&q[2]>0&&t<q[0]+q[2]&&!s.still){const i=this.k[n].k.indexOf(q),p=i>0?this.k[n].k[i-1][1]:q[1];if(Math.abs(p-q[1])>.05){s.walk=Math.max(s.walk,Math.min(1,(t-q[0])*5,(q[0]+q[2]-t)*5));s.ph=(t-q[0])*(s.run?1.35:1)}}}return s}}
const pets={};async function getPet(id){if(!pets[id])pets[id]=K.petLoad(id).then(k=>{K.petHi(k);return k});return pets[id]}
/* I: dữ liệu phim (lời, mốc giọng); cast: {A:look,B:look} thay hình diễn viên; stretch: vai em đóng được thêm thời gian */
async function makeShow(I,cast,stretch){
  const def=FILMS[I.id],q=useSet(def.set),W={},P={},M_={},prop={},shots=[],tick=[],sfx=[];F.children.filter(c=>c.userData.film).forEach(c=>F.remove(c));
  /* mốc thời gian của từng câu */
  const L=[];let t=def.lead||2.4;I.L.forEach((l,i)=>{const d=l.s[1]-l.s[0],mine=stretch&&stretch.w===l.w,len=mine?d*stretch.k+.25:d;t+=i?(def.gap&&def.gap[i]!=null?def.gap[i]:.5):0;L.push({i,w:l.w,t:l.t,vi:l.vi,a:t,b:t+len,d,mine,e:l.e,k:l.k,s:l.s});t+=len});const end=t+(def.tail||3);
  for(const w of['A','B']){const o={...def.cast[w],...(cast&&cast[w]||{}),id:w};if(cast&&cast[w]){o.sk=null;o.wear=(def.cast[w].must||[])}const p=person(o);p.c.root.userData.film=1;P[w]=p;W[w]=new Doll()}
  for(const n in def.pets||{}){const[id,s]=def.pets[n],k=await getPet(id),m=K.petMake(k);m.root.userData.film=1;m.root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.frustumCulled=false}});F.add(m.root);M_[n]={m,s,st:{w:0,f:0,sd:id,hy:0,hx:0,perch:K.PETS[id].k==='fly'}};W[n]=new Doll()}
  const d={L,end,W,P,M:M_,q,prop,at:(i,o=0)=>L[i-1].a+o,to:(i,o=0)=>L[i-1].b+o,
    key(w,t,o,du){W[w].set(t,o,du);return d},shot(t,p,tg,f,to){shots.push({t,p,g:tg,f,to});return d},each(f){tick.push(f);return d},sfx(t,n){sfx.push([t,n]);return d},
    add(n,m){m.userData.film=1;F.add(m);prop[n]=m;W[n]=W[n]||new Doll();return m},
    /* nhìn về phía ai hoặc điểm nào, tính từ chỗ đứng lúc đó */
    look(w,t,tg,du){const s=W[w].at(t+.01),o=typeof tg==='string'?W[tg].at(t+.01):{x:tg[0],y:tg[1],z:tg[2]},hy0=(typeof tg==='string'?(o.y||0)+(M_[tg]?.35*M_[tg].s:1.15):o.y),dx=o.x-s.x,dz=o.z-s.z;let a=Math.atan2(dx,dz)-s.ry;a=Math.atan2(SI(a),CO(a));if(P[tg]||M_[tg])a=Math.sign(a)*Math.min(Math.abs(a)*.62,.62);/* hai người nhìn nhau nhưng mặt vẫn hé về phía máy quay */W[w].set(t,{hy:clamp(a,-1.1,1.1),hx:clamp((s.y+1.15-hy0)/Math.max(.6,Math.hypot(dx,dz))*.8,-.6,.5)},du);return d}};
  def.dir(d);shots.sort((a,b)=>a.t-b.t);sfx.sort((a,b)=>a[0]-b[0]);
  const talk=(w,t)=>{for(const l of L)if(l.w===w&&t>=l.a&&t<l.b){const u=(t-l.a)/(l.b-l.a)*l.e.length,i=Math.min(l.e.length-1,Math.floor(u));return +l.e[i]/9}return 0};
  const show={I,def,L,end,shots,sfx,P,W,set:q,lineAt:t=>L.find(l=>t>=l.a-.15&&t<l.b+.35)||null,
    /* vẽ một khoảnh khắc */
    pose(t,rt){for(const f of q.anim)f(rt==null?t:rt);for(const w of['A','B'])put(P[w],W[w].at(t),rt==null?t:rt,talk(w,t));
      for(const n in M_){const o=M_[n],s=W[n].at(t),st=o.st;st.w=s.walk;st.f=(s.ph||0)*(K.PETS[o.m.id].k==='waddle'?13:10);st.hy=s.hy;st.hx=s.hx;st.joy=s.joy;o.m.root.position.set(s.x,s.y,s.z);o.m.root.rotation.set(s.lean||0,s.ry,s.hz||0);o.m.root.scale.setScalar(o.s*(s.s==null?1:s.s)||.001);o.m.root.visible=s.on!==false;K.petAnim(o.m,st,rt==null?t:rt);o.m.bg.position.y+=s.jump||0}
      for(const n in prop){const s=W[n].at(t),m=prop[n];if(W[n].k.x)m.position.set(s.x,s.y,s.z);if(W[n].k.ry||W[n].k.hz)m.rotation.set(s.lean||0,s.ry,s.hz||0);if(W[n].k.s)m.scale.setScalar(s.s||.001);m.visible=s.on!==false}
      for(const f of tick)f(t,rt==null?t:rt)},
    cam(t,asp){let i=0;while(i<shots.length-1&&shots[i+1].t<=t)i++;const a=shots[i],e=shots[i+1]?shots[i+1].t:end,u=clamp((t-a.t)/Math.max(.1,e-a.t),0,1),v=ease(u)*.55+u*.45,b=a.to||{};const mix=(p,r)=>r?p.map((q,j)=>lerp(q,r[j],v)):p,p=mix(a.p,b.p),g=mix(a.g,b.g),f=b.f?lerp(a.f,b.f,v):a.f;fcam.position.set(...p);fcam.lookAt(...g);const k=asp<1.62?1.62/asp:1;fcam.fov=2*Math.atan(Math.tan(f*PI/360)*k)*180/PI;fcam.aspect=asp;fcam.updateProjectionMatrix()},
    free(){for(const w in P)F.remove(P[w].c.root);for(const n in M_){F.remove(M_[n].m.root);M_[n].m.mesh.skeleton.dispose()}for(const n in prop)F.remove(prop[n]);if(def.off)def.off(q)}};
  return show}
/* hạt giấy, tim, nước: dùng chung một lưới nhỏ */
function flakes(n,cols,geo){const g=geo||new T.PlaneGeometry(.07,.045),m=new T.InstancedMesh(g,new T.MeshBasicMaterial({side:T.DoubleSide}),n);for(let i=0;i<n;i++)m.setColorAt(i,new T.Color(cols[i%cols.length]));m.frustumCulled=false;return m}
const heartG=()=>M('hrt',()=>{const s=new T.Shape();s.moveTo(0,-.5);s.bezierCurveTo(-.9,.1,-.5,.75,0,.32);s.bezierCurveTo(.5,.75,.9,.1,0,-.5);return new T.ShapeGeometry(s,10)});
