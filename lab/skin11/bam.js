/* ---------- chỗ bám của skin 61 ----------
   Đọc hình thật của căn phòng (tường, trần, kệ) thành lưới ô 25 cm, làm dần mỗi khung hình vài mili giây nên không khựng máy. Chỉ chạy khi trong phòng có người mặc bộ 61.
   F: mặt nằm ngang (trần, sàn, mặt kệ), 0 là trống, còn lại là độ cao trong ô; V: mặt đứng (tường). Chân người treo ngược chạm trần khi y = trần - 2,62 */
const VX=(()=>{const C=.25,N=56,HB=2.62;let v=null,key='',tops=new WeakMap();
 const mk=()=>{const g=rm&&FD?[FD.group]:RM0,L=[],bx=[1e9,-1e9,1e9,-1e9],s=new T.Sphere(),b=new T.Box3();g.forEach(o=>o&&o.updateMatrixWorld(true));
  g.forEach(o=>o&&o.traverseVisible(q=>{if(!q.isMesh||q.isSkinnedMesh||!q.geometry||!q.geometry.attributes.position)return;const m=[].concat(q.material)[0];if(!m||m.transparent||m.blending>1||m.colorWrite===false||m.visible===false)return;for(let p=q;p;p=p.parent)if(acSet.has(p))return;
   const G=q.geometry,n=q.isInstancedMesh?q.count:1;if(!G.boundingSphere)G.computeBoundingSphere();if(!G.boundingBox)G.computeBoundingBox();for(let i=0;i<n;i++){const M=new T.Matrix4();if(q.isInstancedMesh){q.getMatrixAt(i,M);M.premultiply(q.matrixWorld)}else M.copy(q.matrixWorld);s.copy(G.boundingSphere).applyMatrix4(M);if(!(s.radius>.3)||s.radius>70||s.center.y-s.radius>14)continue;b.copy(G.boundingBox).applyMatrix4(M);bx[0]=Math.min(bx[0],b.min.x);bx[1]=Math.max(bx[1],b.max.x);bx[2]=Math.min(bx[2],b.min.z);bx[3]=Math.max(bx[3],b.max.z);L.push([G,M.elements.slice()])}}));
  if(!L.length)return{ok:1,no:1};const x0=Math.max(-60,bx[0]-.5),z0=Math.max(-60,bx[2]-.5),nx=Math.max(1,Math.ceil((Math.min(60,bx[1]+.5)-x0)/C)),nz=Math.max(1,Math.ceil((Math.min(60,bx[3]+.5)-z0)/C));return{L,x0,z0,nx,nz,F:new Uint8Array(nx*nz*N),V:new Uint8Array(nx*nz*N),G:null,i:0,t:0,r:0,ok:0}};
 const acSet=new Set();
 const tri=(o,ax,ay,az,bx,by,bz,cx,cy,cz)=>{if(ay>14&&by>14&&cy>14||ay<-.3&&by<-.3&&cy<-.3)return;const ux=bx-ax,uy=by-ay,uz=bz-az,wx=cx-ax,wy=cy-ay,wz=cz-az,X1=uy*wz-uz*wy,Y1=uz*wx-ux*wz,Z1=ux*wy-uy*wx,l=Math.hypot(X1,Y1,Z1);if(l<1e-7)return;const f=Math.abs(Y1)/l>.45,e=Math.max(Math.hypot(ux,uy,uz),Math.hypot(wx,wy,wz),Math.hypot(cx-bx,cy-by,cz-bz)),n=e<.2?1:Math.min(500,Math.ceil(e/.19)),{x0,z0,nx,nz,F,V}=o;
  for(let i=0;i<=n;i++)for(let j=0;j<=n-i;j++){const p=n===1&&!i&&!j?.33:i/n,q=n===1&&!i&&!j?.33:j/n,y=ay+uy*p+wy*q,k=Math.floor(y/C);if(k<0||k>=N)continue;const a=Math.floor((ax+ux*p+wx*q-x0)/C),c=Math.floor((az+uz*p+wz*q-z0)/C);if(a<0||c<0||a>=nx||c>=nz)continue;const d=(c*nx+a)*N+k;if(f){const r=1+Math.min(253,(y/C-k)*254|0);if(!F[d]||r<F[d])F[d]=r}else V[d]=1}};
 /* làm tiếp trong khoảng ms cho phép */
 const work=(o,ms)=>{const end=performance.now()+ms;while(o.i<o.L.length){const[G,e]=o.L[o.i],P=G.attributes.position,I=G.index,n=(I?I.count:P.count)/3|0;while(o.t<n){const stop=Math.min(n,o.t+160);for(;o.t<stop;o.t++){const q=[];for(let k=0;k<3;k++){const j=I?I.getX(o.t*3+k):o.t*3+k,x=P.getX(j),y=P.getY(j),z=P.getZ(j);q.push(e[0]*x+e[4]*y+e[8]*z+e[12],e[1]*x+e[5]*y+e[9]*z+e[13],e[2]*x+e[6]*y+e[10]*z+e[14])}tri(o,...q)}if(performance.now()>end)return}o.t=0;o.i++}
  /* chỉ giữ mặt trần đủ rộng: bỏ dây đèn, bông tuyết, quả cầu treo */
  const{nx,nz,F}=o;if(!o.G)o.G=new Uint8Array(F.length);while(o.r<nz){const c=o.r++;for(let a=0;a<nx;a++)for(let k=10;k<N;k++){const d=(c*nx+a)*N+k;if(!F[d])continue;let s=0;for(let i=-2;i<3;i++)for(let j=-2;j<3;j++){const A1=a+i,C1=c+j;if(A1<0||C1<0||A1>=nx||C1>=nz)continue;const h=(C1*nx+A1)*N+k;if(F[h]||F[h-1]||F[h+1])s++}if(s>=13)o.G[d]=F[d]}if(performance.now()>end)return}
  /* trong nhà hay ngoài trời: đếm số ô quanh chỗ đứng có trần */
  const hs=[];let al=0;for(let x=-6;x<=6;x+=.5)for(let z=-6;z<=6;z+=.5){const i=col(o,me.x+x,me.z+z);if(i<0||!F.subarray(i,i+3).some(Boolean))continue;al++;let h=0;for(let k=N-1;k>9;k--)if(o.G[i+k]){h=(k+(o.G[i+k]-1)/254)*C}if(h)hs.push(h)}hs.sort((p,q)=>p-q);o.in=hs.length>al*.5&&hs.length>8;o.typ=hs.length?hs[hs.length>>1]:0;o.L=null;o.ok=1};
 const col=(o,x,z)=>{const a=Math.floor((x-o.x0)/C),c=Math.floor((z-o.z0)/C);return a<0||c<0||a>=o.nx||c>=o.nz?-1:(c*o.nx+a)*N};
 const near=[[0,0]];for(let r=1;r<13;r++)for(let i=0;i<8;i++)near.push([Math.sin(i*PI/4)*r*C,Math.cos(i*PI/4)*r*C]);
 const H=(o,i,k)=>(k+(o.G[i+k]-1)/254)*C;
 const wallAt=(o,i,h)=>{let n=0;for(let k=Math.max(0,Math.floor((h-2.3)/C)),e=Math.min(N,Math.floor((h-.4)/C));k<e;k++)n+=o.V[i+k];return n>=4};
 return{HB,get:()=>v&&v.ok&&!v.no&&key===rm+'|'+gz()&&v.o===FD?v:null,
  tick(ms){const k=rm+'|'+gz();if(key!==k||!v||v.o!==FD){if(moving||rm&&!FD)return;key=k;tops=new WeakMap();acSet.clear();for(const a of actors)if(a.c)acSet.add(a.c.root);v=mk();v.o=FD}if(!v.ok)work(v,ms)},
  /* trần ngay phía trên người đang ở độ cao y */
  up(x,z,y){const o=v;for(let n=0;n<17;n++){const i=col(o,x+near[n][0],z+near[n][1]);if(i<0)continue;for(let k=Math.max(10,Math.floor((y+2.3)/C));k<N;k++)if(o.G[i+k])return H(o,i,k)}return 0},
  /* đang treo ở trần cao h: mặt trần nào ở ô này gần h nhất mà không vướng tường; hết trần thì tìm trong tầm rộng w ô (giếng trời, khe hở) */
  at(x,z,h,w){const o=v;let lui=0;for(let n=0;n<Math.min(near.length,1+w*8);n++){const i=col(o,x+near[n][0],z+near[n][1]);if(i<0)continue;let b=0,s=1e9;for(let k=11;k<N;k++)if(o.G[i+k]){const c=H(o,i,k),d=Math.abs(c-h)+(wallAt(o,i,c)?50:0);if(d<s&&(!n||Math.abs(c-h)<1.2)){s=d;b=c}}if(b&&s<50)return n>16?h:b;if(b&&!lui)lui=b}return lui},
  /* vật trước mặt cao tới đâu (tường, thân cây, cột) */
  wall(x,z,nx,nz){const o=v;let h=0;for(let r=.15;r<1.35;r+=.2){const i=col(o,x-nx*r,z-nz*r);if(i<0)continue;for(let k=N-1;k*C>h;k--)if(o.V[i+k]||o.F[i+k]){h=(k+1)*C;break}}return h},
  /* mặt trên của một khối đồ đạc, đếm từ sàn lên, bỏ đồ treo lơ lửng phía trên */
  top(q){let h=tops.get(q);if(h!=null)return h;const o=v;let gap=0;h=0;for(let k=0;k<N&&gap<4;k++){let c=0;for(let x=q[0]+.06;x<q[1];x+=C)for(let z=q[2]+.06;z<q[3];z+=C){const i=col(o,x,z);if(i>=0){if(o.F[i+k])c+=2,h=(k+(o.F[i+k]-1)/254)*C;else if(o.V[i+k])c++}}gap=c?0:gap+1}tops.set(q,h);return h},
  dbg:()=>v}})();
