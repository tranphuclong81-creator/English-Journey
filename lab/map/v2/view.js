/* Thị trấn 3D. Một khung vẽ, nhiều ô nhìn (scissor), các ô xoay cùng nhau. Chỉ vẽ khi có gì đổi. */
(function(){
'use strict';
const T=THREE,W=TOWN,CO={},mat=(c,o)=>CO[c+(o||'')]||(CO[c+(o||'')]=new T.MeshLambertMaterial({color:c,transparent:!!o,opacity:o||1,flatShading:true}));
const bx=new T.BoxGeometry(1,1,1),cn=new T.ConeGeometry(1,1,7),cy=new T.CylinderGeometry(1,1,1,14),ic=new T.IcosahedronGeometry(1,1),pr=(()=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-.5,0,.5,.5,0,.5,0,1,.5, .5,0,-.5,-.5,0,-.5,0,1,-.5, -.5,0,-.5,-.5,0,.5,0,1,.5, -.5,0,-.5,0,1,.5,0,1,-.5, .5,0,.5,.5,0,-.5,0,1,-.5, .5,0,.5,0,1,-.5,0,1,.5],3));g.computeVertexNormals();return g})();
function add(g,geo,c,x,y,z,sx,sy,sz,ry,o){const m=new T.Mesh(geo,mat(c,o));m.position.set(x,y,z);m.scale.set(sx,sy,sz);if(ry)m.rotation.y=ry;m.castShadow=!o;m.receiveShadow=true;g.add(m);return m}
const B=(g,c,x,y,z,w,h,d)=>add(g,bx,c,x,y+h/2,z,w,h,d),roof=(g,c,x,y,z,w,h,d,ry)=>add(g,pr,c,x,y,z,w,h,d,ry);
/* chữ trên map */
const LB={};function nhan(t,x,y,z,s,m){const k=t+(m||'');if(!LB[k]){const c=document.createElement('canvas');c.width=512;c.height=96;const q=c.getContext('2d');q.font='800 50px "Be Vietnam Pro",Inter,system-ui,sans-serif';const w=Math.min(500,q.measureText(t).width+44);q.fillStyle=m||'#fffdf6';q.beginPath();q.roundRect(256-w/2,8,w,80,22);q.fill();q.fillStyle=m?'#fff':'#2b2440';q.textAlign='center';q.textBaseline='middle';q.fillText(t,256,50);const x=new T.CanvasTexture(c);x.colorSpace=T.SRGBColorSpace;x.anisotropy=4;LB[k]=new T.SpriteMaterial({map:x,depthTest:false,transparent:true})}const s0=new T.Sprite(LB[k]);s0.position.set(x,y,z);s0.scale.set(3.3*(s||1),.62*(s||1),1);s0.renderOrder=9;s0.userData.nhan=1;return s0}
const cua=(g,x,y,z,n,dx,c)=>{for(let i=0;i<n;i++)B(g,c||'#8ec9e6',x+i*dx,y,z,.24,.26,.03)};
function cay(g,x,z,k){add(g,cy,'#8a5a34',x,.16*k,z,.06*k,.32*k,.06*k);add(g,ic,'#3f9a5b',x,.58*k,z,.36*k,.42*k,.36*k);add(g,ic,'#57b173',x-.08*k,.78*k,z+.05*k,.22*k,.24*k,.22*k)}
function xe(g,x,z,c){B(g,c,x,.06,z,.26,.13,.5);B(g,'#e6f2f8',x,.19,z,.22,.1,.26)}
/* mỗi loại một hình, rộng 2,6 x 2,6. big: đã mở rộng */
const H={
 trees(g){[[-1,-.9,1.1],[-.35,-1,.9],[.4,-.95,1.15],[1.05,-.8,.95],[-1.05,-.2,.95],[-.3,-.3,1.2],[.45,-.15,1],[1.1,.05,1.1],[-.9,.55,1.1],[-.15,.5,.95],[.6,.6,1.15],[-.55,1.05,.9],[.15,1.1,1]].forEach(a=>cay(g,...a))},
 farm(g){B(g,'#d9b14a',0,0,0,2.7,.07,2.6);for(let i=0;i<7;i++)B(g,i%2?'#efd27a':'#e2bd58',-1.14+i*.38,.07,0,.24,.17,2.4)},
 park(g,b){B(g,'#a8dc84',0,0,0,2.7,.05,2.6);B(g,'#f3e2b6',0,.05,0,.34,.02,2.6);B(g,'#f3e2b6',0,.05,0,2.7,.02,.34);add(g,cy,'#7fc6e8',0,.1,0,.42,.1,.42);add(g,cy,'#e9e2d2',0,.07,0,.5,.1,.5);[[-1,-.9],[1,-.9],[-1,.95],[1,.95]].forEach(a=>cay(g,a[0],a[1],.85));B(g,'#a8743f',.55,.05,.5,.5,.16,.16);B(g,'#a8743f',-.55,.05,-.5,.5,.16,.16);if(b){B(g,'#d9483b',-.6,.05,.6,.08,.6,.08);B(g,'#d9483b',-.1,.05,.6,.08,.6,.08);B(g,'#d9483b',-.35,.62,.6,.6,.07,.07)}},
 houses(g,b){const L=[[-.85,-.7],[0,-.7],[.85,-.7],[-.85,.65],[0,.65],[.85,.65]];(b?L:L.filter((x,i)=>i!==1&&i!==5)).forEach((a,i)=>{B(g,'#fff1d6',a[0],0,a[1],.58,.42,.56);roof(g,i%2?'#c8553d':'#a8432f',a[0],.42,a[1],.7,.34,.66);B(g,'#8a5a34',a[0],0,a[1]+.29,.13,.24,.02)});B(g,'#dcd3c2',0,.005,0,2.5,.02,.22)},
 flats(g,b){const f=(x,z,h)=>{B(g,'#f4ead9',x,0,z,.82,h,.8);B(g,'#5f8fd0',x,h,z,.88,.07,.86);for(let y=.18;y<h-.2;y+=.42)cua(g,x-.24,y,z+.41,2,.48)};f(-.7,-.35,1.7);f(.45,-.35,2.2);if(b)f(-.1,.75,1.3);cay(g,1.05,.8,.7);cay(g,-1.05,.85,.7)},
 shops(g,b){const C=['#e8557f','#3f87c9','#f2a12e','#2fae8c'],n=b?4:3;for(let i=0;i<n;i++){const x=(i-(n-1)/2)*.66;B(g,'#fff4dc',x,0,-.2,.62,.62,.8);B(g,C[i],x,.62,-.2,.64,.08,.84);const m=B(g,C[i],x,.36,.3,.6,.05,.3);m.rotation.x=.4;B(g,'#a9d6f2',x-.12,.1,.21,.26,.22,.02);B(g,'#8a5a34',x+.18,0,.21,.14,.32,.02)}},
 market(g,b){const w=b?2.5:2;B(g,'#eef3f7',0,0,-.3,w,.72,1.2);B(g,'#2f8f5f',0,.72,-.3,w+.06,.16,1.26);B(g,'#8ec9e6',0,.08,.31,w*.7,.4,.03);B(g,'#8d93a1',0,.004,.85,2.5,.02,.8);xe(g,-.7,.85,'#d9483b');xe(g,.1,.85,'#3f7fc4');xe(g,.75,.85,'#fff')},
 hotel(g,b){B(g,'#f7d9a8',0,0,-.2,b?2.2:1.5,1.9,.85);B(g,'#8c3b52',0,1.9,-.2,b?2.3:1.6,.09,.95);for(let y=.45;y<1.7;y+=.42)cua(g,b?-.75:-.45,y,.24,b?4:3,b?.5:.45);B(g,'#8c3b52',0,.34,.42,.7,.06,.5);B(g,'#5a3040',0,0,.24,.34,.34,.03);B(g,'#5cc0e0',.85,.01,.95,.8,.04,.45);cay(g,-.95,.9,.75)},
 office(g,b){const f=(x,h)=>{B(g,'#7fb4d6',x,0,-.1,.9,h,.9);for(let y=.3;y<h;y+=.32)B(g,'#e8f1f6',x,y,-.1,.93,.05,.93)};f(b?-.6:0,2.3);if(b)f(.6,1.6);cay(g,1.1,.95,.7);cay(g,-1.1,.95,.7)},
 school(g,b){B(g,'#fff1d6',0,0,-.2,1.3,.8,.85);roof(g,'#4a78b8',0,.8,-.2,1.45,.4,1);B(g,'#fff1d6',0,.8,.1,.3,.6,.3);add(g,cn,'#4a78b8',0,1.6,.1,.28,.4,.28,.4);cua(g,-.42,.3,.24,2,.84);B(g,'#8a5a34',0,0,.24,.24,.38,.03);if(b){B(g,'#fff1d6',-1,0,-.2,.62,.62,.75);B(g,'#5f8fd0',-1,.62,-.2,.68,.08,.82);B(g,'#fff1d6',1,0,-.2,.62,.62,.75);B(g,'#5f8fd0',1,.62,-.2,.68,.08,.82)}B(g,'#c97b4a',0,.004,.85,2.2,.02,.7)},
 hosp(g,b){B(g,'#fff',0,0,-.2,1.4,1.3,.9);B(g,'#d7e8f2',0,1.3,-.2,1.46,.08,.96);cua(g,-.45,.75,.26,3,.45);cua(g,-.45,.3,.26,1,.4);cua(g,.45,.3,.26,1,.4);B(g,'#e0453a',0,1.38,-.2,.5,.14,.16);B(g,'#e0453a',0,1.38,-.2,.16,.14,.5);B(g,'#3f87c9',0,0,.26,.3,.36,.03);if(b){B(g,'#fff',1,0,-.2,.65,.8,.9);B(g,'#d7e8f2',1,.8,-.2,.7,.07,.95)}xe(g,-.8,.85,'#fff')},
 sport(g,b){const m=add(g,cy,'#f08a4b',b?-.4:0,.32,-.25,1.05,.64,.85);const t=add(g,ic,'#ffd9b8',b?-.4:0,.62,-.25,1.02,.42,.82);B(g,'#2fae8c',b?.95:.85,.01,.85,b?1:.8,.03,.7);B(g,'#fff',b?.95:.85,.04,.85,.03,.01,.7);if(b)B(g,'#5cc0e0',.95,.01,-.3,.7,.05,1)},
 factory(g,b){B(g,'#b98a72',0,0,-.1,1.6,.75,1);for(let i=0;i<3;i++)roof(g,'#8f6552',-.53+i*.53,.75,-.1,.53,.3,1);add(g,cy,'#8a5f50',.95,.95,-.35,.13,1.9,.13);add(g,cy,'#8a5f50',.95,.7,.1,.13,1.4,.13);if(b)B(g,'#b98a72',-1.05,0,-.1,.5,.55,1)},
 carpark(g,b){B(g,'#8d93a1',0,0,0,2.7,.04,2.4);for(let i=0;i<6;i++){B(g,'#fff',-1.1+i*.44,.04,-.7,.03,.01,.75);B(g,'#fff',-1.1+i*.44,.04,.7,.03,.01,.75)}[[-.88,-.7,'#d9483b'],[0,-.7,'#3f7fc4'],[.88,-.7,'#fff'],[-.44,.7,'#f2b92e'],[.44,.7,'#2f8f7f']].concat(b?[[-.44,-.7,'#fff'],[.88,.7,'#d9483b']]:[]).forEach(a=>xe(g,a[0],a[1],a[2]))}};
const VT={nw:[-4.4,-3.2],n:[0,-3.2],ne:[4.5,-3.2],w:[-4.4,.75],c:[-.3,.75],e:[4.5,.75],sw:[-3,5.6],se:[4.5,5.6]};
/* nền chung */
function nen(){const g=new T.Group();B(g,'#a9d98a',0,-.5,.8,13.6,.5,12.8);B(g,'#8a6a4a',0,-.95,.8,13.6,.45,12.8);
 B(g,'#6db9de',0,-.03,3.15,13.62,.05,1.35);B(g,'#a5d8ef',-3,.021,3,2.2,.005,.08);B(g,'#a5d8ef',4.6,.021,3.4,1.8,.005,.08);
 B(g,'#efe6d2',-2.3,0,-1.2,9,.04,.62);B(g,'#efe6d2',2.2,0,3,.62,.04,8.4);for(let i=0;i<11;i++)B(g,'#c9bda2',-6.4+i*.8,.04,-1.2,.34,.006,.05);for(let i=0;i<4;i++)B(g,'#c9bda2',2.2,.04,-.3+i*.7,.05,.006,.3);for(let i=0;i<4;i++)B(g,'#c9bda2',2.2,.04,4.5+i*.7,.05,.006,.3);
 cauG(g,2.2,'#b07a45');
 /* nhà thờ */B(g,'#fff4dc',2.25,0,-2.7,.6,.6,1);roof(g,'#7d6b9a',2.25,.6,-2.7,.72,.42,1.1);B(g,'#fff4dc',2.25,0,-2,.42,1.15,.42);add(g,cn,'#7d6b9a',2.25,1.5,-2,.33,.75,.33,.4);
 g.add(nhan('Church',2.25,2.35,-2.3,.8),nhan('Main road',-2.3,.32,-1.2,.75),nhan('River',-5.4,.3,3.15,.75),nhan('Bridge',2.2,.75,3.15,.7));
 /* mũi tên bắc */const n=new T.Group();add(n,cy,'#fffdf6',0,.03,0,.5,.05,.5);const m=add(n,cn,'#c4283c',0,.09,-.12,.14,.55,.05);m.rotation.x=-Math.PI/2;n.position.set(6.1,0,6.5);n.add(nhan('N',0,.3,-.75,.7));g.add(n);return g}
function cauG(g,x,c){B(g,c,x,.06,3.15,.86,.09,1.7);B(g,'#8a5a34',x-.4,.15,3.15,.07,.2,1.7);B(g,'#8a5a34',x+.4,.15,3.15,.07,.2,1.7)}
/* một thị trấn: cập nhật theo trạng thái, thứ mới bật lên */
class Tran{
 constructor(ten){this.g=new T.Group();this.g.add(nen());this.o={};this.ten=ten;this.st=null;this.ring=new T.Group();this.g.add(this.ring);
  this.dat={};W.PK.forEach(k=>{const m=B(this.g,'#97cb77',VT[k][0],.001,VT[k][1],3,.012,2.9);m.userData.k=k;this.dat[k]=m})}
 dat1(id,key,f){const c=this.o[id];if(c&&c.key===key)return;if(c){this.g.remove(c.g);AN.push({g:c.g,p:this.g,t:0,d:-1});this.g.add(c.g)}if(!key){delete this.o[id];return}const g=new T.Group();f(g);this.g.add(g);this.o[id]={key,g};if(this.st)AN.push({g,t:c?-.22:0,d:1}),g.scale.setScalar(.001)}
 set(st){W.PK.forEach(k=>{const x=st.p[k];this.dat1(k,x?x.t+x.b:'',g=>{H[x.t](g,x.b);g.position.set(VT[k][0],.012,VT[k][1]);const h={flats:2.75,hotel:2.5,office:2.8,hosp:1.95,school:2.25,factory:2.3,trees:1.5,sport:1.5}[x.t]||1.25;g.add(nhan(W.T[x.t].n,0,h,0,1))})});
  this.dat1('road',st.road?'1':'',g=>{B(g,'#efe6d2',4.6,0,-1.2,4.4,.04,.62);for(let i=0;i<5;i++)B(g,'#c9bda2',2.9+i*.8,.04,-1.2,.34,.006,.05)});
  this.dat1('br',st.br?'1':'',g=>{cauG(g,5.9,'#c98f52');g.add(nhan('New bridge',5.6,.8,3.15,.8))});this.st=st;ve()}
 vong(L){this.ring.clear();L.forEach(z=>{const p=z.k==='road'?[4.6,-1.2,4.4,.9]:z.k==='br'?[5.9,3.15,1.2,2]:[VT[z.k][0],VT[z.k][1],3.15,3.05],c=z.c||'#e0453a',w=.13;[[p[0],p[1]-p[3]/2,p[2]+w,w],[p[0],p[1]+p[3]/2,p[2]+w,w],[p[0]-p[2]/2,p[1],w,p[3]],[p[0]+p[2]/2,p[1],w,p[3]]].forEach(q=>{const m=B(this.ring,c,q[0],.02,q[1],q[2],.07,q[3]);m.castShadow=false})});ve()}
}
const AN=[],cv=document.createElement('canvas');cv.className='cv';const R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio||1,1.75));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.setScissorTest(true);
const SC=new T.Scene();SC.add(new T.HemisphereLight('#ffffff','#b9c79a',1.9));const D=new T.DirectionalLight('#fff3dc',2.1);D.position.set(-7,13,7);D.castShadow=true;D.shadow.mapSize.set(1024,1024);Object.assign(D.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:1,far:32});D.shadow.bias=-.0008;D.shadow.normalBias=.03;SC.add(D);
const cam=new T.PerspectiveCamera(32,1,.1,120),G={ry:0,rx:.86,z:1},Tt=[];let O=[],host=null,can=0,W0=0,H0=0;
function tao(n){const t=new Tran(n);SC.add(t.g);Tt.push(t);return t}
function datCam(o){const a=o.w/o.h,r=G.z*Math.max(20.6,25.5/Math.min(1.5,a));cam.aspect=a;cam.position.set(Math.sin(G.ry)*Math.cos(G.rx)*r,Math.sin(G.rx)*r,.9+Math.cos(G.ry)*Math.cos(G.rx)*r);cam.lookAt(0,.2,.9);cam.updateProjectionMatrix();cam.updateMatrixWorld()}
function do_(){if(!host||!host.isConnected)return;const b=host.getBoundingClientRect(),w=Math.round(b.width),h=Math.round(b.height);if(w!==W0||h!==H0){W0=w;H0=h;R.setSize(w,h,false)}O.forEach(o=>{const q=o.el.getBoundingClientRect();o.x=q.left-b.left;o.y=q.top-b.top;o.w=Math.max(2,q.width);o.h=Math.max(2,q.height)});
 O.forEach(o=>{Tt.forEach(t=>t.g.visible=t===o.t);datCam(o);const y=H0-o.y-o.h;R.setViewport(o.x,y,o.w,o.h);R.setScissor(o.x,y,o.w,o.h);R.render(SC,cam)})}
let tr=0;function khung(ts){can=0;const dt=Math.min(.05,(ts-tr)/1000||.016);tr=ts;for(let i=AN.length-1;i>=0;i--){const a=AN[i];a.t+=dt/.42;if(a.t<0)continue;const x=Math.min(1,a.t);if(a.d>0){const c=1.70158,y=1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2);a.g.scale.set(y,y,y)}else{const y=Math.max(.001,1-x*1.6);a.g.scale.set(y,y,y)}if(x>=1){if(a.d<0)a.p.remove(a.g);AN.splice(i,1)}}
 if(quay){const f=1-Math.exp(-dt*9);G.rx+=(quay.rx-G.rx)*f;G.ry+=(quay.ry-G.ry)*f;if(Math.abs(quay.rx-G.rx)+Math.abs(quay.ry-G.ry)<.002)quay=null}do_();if(AN.length||quay)ve()}
function ve(){if(!can)can=requestAnimationFrame(khung)}
let quay=null;
/* gắn khung vẽ vào một hộp, các ô nhìn là phần tử con */
function gan(h,L){host=h;O=L.map(z=>({el:z[0],t:z[1]}));h.prepend(cv);W0=0;ve()}
new ResizeObserver(()=>ve()).observe(document.documentElement);addEventListener('resize',ve);
/* kéo để xoay, bấm để chọn */
const ray=new T.Raycaster();let kd=null,cb=null;
function tim(e){const b=cv.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top,o=O.find(o=>x>=o.x&&x<=o.x+o.w&&y>=o.y&&y<=o.y+o.h);if(!o)return null;datCam(o);ray.setFromCamera(new T.Vector2((x-o.x)/o.w*2-1,1-(y-o.y)/o.h*2),cam);const pl=new T.Plane(new T.Vector3(0,1,0),0),p=new T.Vector3();
 /* trúng nhà trước, không thì trúng đất */
 let hit=null;const M=[];for(const k in o.t.o)o.t.o[k].g.traverse(m=>{if(m.isMesh){m.userData.kk=k;M.push(m)}});const h=ray.intersectObjects(M,false)[0];if(h)hit=h.object.userData.kk;else if(ray.ray.intersectPlane(pl,p)){for(const k in VT)if(Math.abs(p.x-VT[k][0])<1.6&&Math.abs(p.z-VT[k][1])<1.5)hit=k;if(!hit&&p.x>2.6&&p.x<6.9&&Math.abs(p.z+1.2)<.55)hit='road';if(!hit&&p.x>4.9&&p.x<6.9&&Math.abs(p.z-3.15)<1)hit='br'}return hit&&{k:hit,t:o.t}}
cv.addEventListener('pointerdown',e=>{kd={x:e.clientX,y:e.clientY,ry:G.ry,rx:G.rx,m:0};cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{if(!kd)return;const dx=e.clientX-kd.x,dy=e.clientY-kd.y;if(Math.abs(dx)+Math.abs(dy)>7)kd.m=1;if(kd.m){quay=null;G.ry=Math.max(-1.1,Math.min(1.1,kd.ry-dx*.006));if(e.pointerType==='mouse')G.rx=Math.max(.42,Math.min(1.5,kd.rx+dy*.005));ve()}});
cv.addEventListener('pointerup',e=>{const k=kd;kd=null;if(k&&!k.m&&cb){const h=tim(e);if(h)cb(h.k,h.t)}});cv.addEventListener('pointercancel',()=>kd=null);
window.MAP3={tao,gan,ve,VT,bam:f=>cb=f,tren:b=>{quay=b?{rx:1.5,ry:0}:{rx:.86,ry:0};ve()},cv,G,R,dbg:{SC,AN,tim,khung:()=>{AN.forEach(a=>{if(a.d<0)a.p.remove(a.g);else a.g.scale.setScalar(1)});AN.length=0;if(quay){G.rx=quay.rx;G.ry=quay.ry;quay=null}do_()}}};
})();
