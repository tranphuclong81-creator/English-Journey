/* Thị trấn: đường, vỉa hè, nhà cửa, đồ đạc bên trong, va chạm. Bắc là -z. Mỗi khu rộng 33, tâm ở -42, 0, 42. */
import*as T from'three';
import{RoundedBoxGeometry}from'three/addons/geometries/RoundedBoxGeometry.js';
export const ROAD=[-63,-21,21,63],RW=4.5;
export const CEN={hotel:[-42,-42],museum:[0,-42],police:[42,-42],clothes:[-42,0],park:[0,0],bank:[42,0],home:[-42,42],gift:[0,42],station:[42,42]};
const m4=new T.Matrix4(),q=new T.Quaternion(),eu=new T.Euler(),v1=new T.Vector3(),v2=new T.Vector3(),col=new T.Color();
/* gom nhiều khối vào một lưới có màu theo đỉnh */
export class Batch{constructor(){this.p=[];this.n=[];this.c=[];this.i=[]}
 add(g,c,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1){eu.set(rx,ry,rz);q.setFromEuler(eu);m4.compose(v1.set(x,y,z),q,v2.set(sx,sy,sz));const P=g.attributes.position,N=g.attributes.normal,b=this.p.length/3,nm=new T.Matrix3().getNormalMatrix(m4);col.set(c);const a=new T.Vector3();
  for(let k=0;k<P.count;k++){a.fromBufferAttribute(P,k).applyMatrix4(m4);this.p.push(a.x,a.y,a.z);a.fromBufferAttribute(N,k).applyMatrix3(nm).normalize();this.n.push(a.x,a.y,a.z);this.c.push(col.r,col.g,col.b)}
  if(g.index)for(const k of g.index.array)this.i.push(b+k);else for(let k=0;k<P.count;k++)this.i.push(b+k);return this}
 box(w,h,d,c,x,y,z,ry=0,rx=0,rz=0){return this.add(BOX,c,x,y,z,rx,ry,rz,w,h,d)}
 rb(w,h,d,c,x,y,z,ry=0,r=.06){return this.add(rbox(w,h,d,r),c,x,y,z,0,ry)}
 cyl(r,h,c,x,y,z,r2=r,s=12,rx=0,rz=0,ry=0){return this.add(cy(r2,r,h,s),c,x,y,z,rx,ry,rz)}
 sph(r,c,x,y,z,sx=1,sy=1,sz=1){return this.add(SPH,c,x,y,z,0,0,0,r*sx,r*sy,r*sz)}
 geo(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));g.setIndex(this.i);return g}
 mesh(mat=MAT,cast=true){const m=new T.Mesh(this.geo(),mat);m.castShadow=cast;m.receiveShadow=true;return m}}
const BOX=new T.BoxGeometry(1,1,1),SPH=new T.SphereGeometry(1,12,8),RB={},CY={};
export const rbox=(w,h,d,r)=>RB[[w,h,d,r]]||(RB[[w,h,d,r]]=new RoundedBoxGeometry(w,h,d,1,Math.min(r,w/2.01,h/2.01,d/2.01)));
export const cy=(a,b,h,s)=>CY[[a,b,h,s]]||(CY[[a,b,h,s]]=new T.CylinderGeometry(a,b,h,s));
export const MAT=new T.MeshLambertMaterial({vertexColors:true});
export const FONT='"Baloo 2",system-ui,sans-serif';
export function tex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
export function label(t,w,h,bg,fg,o={}){const W=Math.round(Math.min(1024,Math.max(128,w*(o.px||110)))),H=Math.round(W*h/w),m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex(W,H,x=>{if(bg){x.fillStyle=bg;x.beginPath();x.roundRect(0,0,W,H,o.r?H*o.r:0);x.fill()}x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';let s=H*.78;do x.font='800 '+(s-=2)+'px '+FONT;while(x.measureText(t).width>W*.9);x.fillText(t,W/2,H*.55)}),transparent:!bg||!!o.r}));return m}

export function buildWorld(scene){
 const solids=[],W={solids,inside:null,rooms:{},anim:[],items:new T.Group()};scene.add(W.items);
 const block=(x,z,w,d,h=3)=>{const s={x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2,h};solids.push(s);return s};W.block=block;
 const put=(m,x,y,z,ry=0,rx=0)=>{m.position.set(x,y,z);m.rotation.set(rx,ry,0,'YXZ');scene.add(m);return m};
 const G=new Batch(),flat=(w,d,c,x,y,z)=>G.add(PL,c,x,y,z,0,0,0,w,1,d),PL=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2);
 /* nền, đường nhựa, vạch kẻ */
 flat(420,300,'#8fce63',0,-.06,-80);flat(420,20,'#f6e2a8',0,-.05,80);flat(420,200,'#f6e2a8',0,-.09,100);
 flat(135,135,'#5b6172',0,0,0);
 for(const r of ROAD)for(let a=-60;a<62;a+=4.2){let near=false;for(const o of ROAD)if(Math.abs(a-o)<8)near=true;if(near)continue;flat(.16,2,'#ffe28a',r,.012,a);flat(2,.16,'#ffe28a',a,.012,r)}
 for(const x of ROAD)for(const z of ROAD)for(const s of[-1,1])for(let k=-3.5;k<4;k+=1){if(Math.abs(z+s*6.2)<67)flat(.55,1.9,'#f3f4f8',x+k,.014,z+s*5.9);if(Math.abs(x+s*6.2)<67)flat(1.9,.55,'#f3f4f8',x+s*5.9,.014,z+k)}
 const kerb=(x,z,w,d,c='#d9d4cc')=>{G.rb(w,.3,d,c,x,0,z,0,.08)};
 for(const k in CEN){const[x,z]=CEN[k];kerb(x,z,33,33);G.box(27,.02,27,k==='park'?'#7cc857':k==='home'?'#8fd069':'#e9e2d3',x,.155,z)}
 for(let i=-15;i<=15;i+=3)for(const k in CEN){const[x,z]=CEN[k];for(const s of[-1,1]){flat(.05,2.9,'#c4beb3',x+i,.158,z+s*15);flat(2.9,.05,'#c4beb3',x+s*15,.158,z+i)}}
 /* vỉa hè ngoài cùng */
 kerb(0,-71,135,7);kerb(-71,0,7,149);kerb(71,0,7,149);kerb(0,70,135,5);
 /* ---- cây, đèn, ghế ---- */
 const tree=(b,x,z,s=1,k=0)=>{const g=['#4fae4a','#3f9d55','#6bbf4a'][k%3];b.cyl(.16*s,1.5*s,'#8a5a36',x,.75*s,z,.12*s,8);b.sph(1.05*s,g,x,2.35*s,z,1,.95,1);b.sph(.75*s,g,x+.6*s,2*s,z+.3*s);b.sph(.7*s,g,x-.6*s,2.1*s,z-.2*s);b.sph(.62*s,'#86d362',x+.1*s,2.95*s,z+.2*s);block(x,z,.5*s,.5*s,1)};
 const pine=(b,x,z,s=1)=>{b.cyl(.14*s,.8*s,'#7a4a2c',x,.4*s,z,.12*s,8);for(let i=0;i<4;i++)b.add(CON,['#1f7a4c','#278a57','#319a62','#3caa6d'][i],x,(1.15+i*.62)*s,z,0,i,0,(1.15-.24*i)*s,1.1*s,(1.15-.24*i)*s);block(x,z,.5*s,.5*s,1)},CON=new T.ConeGeometry(1,1,12);
 const lamp=(b,x,z)=>{b.cyl(.07,3.4,'#3b4358',x,1.7,z,.05,8);b.cyl(.16,.2,'#3b4358',x,.1,z);b.sph(.24,'#fff0b8',x,3.5,z);b.cyl(.2,.08,'#3b4358',x,3.72,z,.05,10);block(x,z,.25,.25,1)};
 const bench=(b,x,z,ry=0)=>{const c=Math.cos(ry),s=Math.sin(ry);b.rb(1.9,.09,.55,'#c98548',x,.52,z,ry);b.rb(1.9,.4,.08,'#c98548',x-s*.26,.86,z-c*.26,ry);for(const k of[-.75,.75])b.box(.08,.5,.5,'#3b4358',x+c*k,.28,z-s*k,ry);block(x,z,Math.abs(c)*1.9+Math.abs(s)*.6,Math.abs(s)*1.9+Math.abs(c)*.6,1)};
 const bush=(b,x,z,s=1,f)=>{b.sph(.55*s,'#4ea650',x,.35*s,z,1.2,.9,1);b.sph(.42*s,'#62ba58',x+.42*s,.32*s,z+.1);if(f)for(let i=0;i<7;i++)b.sph(.09,f,x+Math.cos(i*2.1)*.5*s,(.45+(i%3)*.14)*s,z+Math.sin(i*2.1)*.42*s)};
 const O=new Batch();
 for(const k in CEN){const[x,z]=CEN[k];for(const a of[-1,1])for(const b of[-1,1])lamp(O,x+a*(k==='park'?12.8:16),z+b*(k==='park'?15.9:9.5));if(k!=='park')for(const a of[-1,1]){for(const b of[-7,0,8])tree(O,x+a*11.4,z+b+(a>0?1.5:0),.95+.1*((b+9)%3),(b+10)%3|0);bush(O,x+a*11,z+11.5,1,a>0?'#ff8fb0':'#ffd84f')}}
 /* ---- dãy nhà quanh thị trấn ---- */
 const PAL=['#f28d7a','#f7c76a','#86c9b4','#8fb6e8','#d9a3d6','#f3e3c4','#e97f8f','#a9cf7c'];
 const house=(b,x,z,ry,w,h,c,i)=>{const C=Math.cos(ry),S=Math.sin(ry),P=(a,d)=>[x+a*C+d*S,z-a*S+d*C],bx=(w,h,d,c,a,y,e)=>{const p=P(a,e);b.box(w,h,d,c,p[0],y,p[1],ry)};bx(w,h,9,c,0,h/2,0);bx(w+.4,.5,9.4,'#fff7ea',0,h+.1,0);bx(w-.8,.3,8.2,'#b9a58f',0,h+.3,0);
  const n=Math.max(2,Math.round(w/2.3));for(let f=0;f<Math.floor((h-3.2)/2.6)+1;f++)for(let k=0;k<n;k++){const a=(k-(n-1)/2)*(w-1.2)/n,y=4.5+f*2.6;if(y>h-.8)break;bx(1.25,1.6,.1,'#fff7ea',a,y,4.52);bx(1,1.35,.1,(k*7+f*5+i)%4?'#7fb8dc':'#ffe08a',a,y,4.56);bx(1.4,.14,.35,'#fff7ea',a,y-.86,4.6)}
  bx(w-.8,2.3,.1,'#6fa9cf',0,1.35,4.55);bx(1.3,2.5,.14,'#5a3d2b',w/4,1.25,4.62);for(let k=0;k<8;k++){const p=P((k-3.5)*w/8,5.05);b.box(w/8,.08,1.3,k%2?'#fff7ea':PAL[(i+3)%8],p[0],2.95,p[1],ry,.32)}
  if(i%3===0){const p=P(-w/5,-1);b.cyl(.9,1.5,'#c08a5a',p[0],h+1.4,p[1]);b.add(CON,'#a05a3a',p[0],h+2.6,p[1],0,0,0,1.15,.9,1.15)}block(x,z,Math.abs(C)*w+Math.abs(S)*9.2,Math.abs(S)*w+Math.abs(C)*9.2,9)};
 let i=0;for(let a=-66;a<70;a+=9.4,i++){const h=[8.6,11.2,6,13.6,8.6,11.2][i%6];house(O,a,-79,0,9,h,PAL[i%8],i);house(O,-79,a,Math.PI/2,9,[11.2,6,8.6][i%3],PAL[(i+3)%8],i+1);house(O,79,a,-Math.PI/2,9,[8.6,13.6,6][i%3],PAL[(i+5)%8],i+2)}
 /* biển phía nam */
 for(let k=-60;k<=60;k+=12){O.cyl(.2,4.2,'#b07a48',k+3,2.1,76,.13,8,0,.06);for(let j=0;j<7;j++){const a=j*.9;O.add(SPH,'#3fa85a',k+3+Math.cos(a)*1.1-.12,4.15-.12*(j%2),76+Math.sin(a)*1.1,0,-a,-.35,1.25,.08,.32)}O.sph(.16,'#7a4a2a',k+3,3.95,76.2)}
 for(let k=0;k<9;k++){const x=-52+k*13;O.cyl(.04,2.2,'#fff',x,1.1,82,.04,6);O.add(CON,PAL[k%8],x,2.3,82,0,0,0,1.5,.55,1.5);O.rb(.8,.12,1.9,PAL[(k+3)%8],x+1.5,.25,82.5,.1)}
 const sea=new T.Mesh(new T.PlaneGeometry(500,200,60,12).rotateX(-Math.PI/2),new T.MeshLambertMaterial({color:'#38b6dd',emissive:'#0a5a80',emissiveIntensity:.25}));sea.position.set(0,.02,190);scene.add(sea);const sp=sea.geometry.attributes.position,s0=sp.array.slice();W.anim.push(t=>{for(let k=0;k<sp.count;k+=1)sp.array[k*3+1]=Math.sin(s0[k*3]*.12+t*1.1)*.12+Math.sin(s0[k*3+2]*.2-t*1.4)*.12;sp.needsUpdate=true});
 /* mây, đồi */
 const HL=new Batch();for(let k=0;k<16;k++){const a=Math.PI+k/15*Math.PI,r=150+(k%4)*16;HL.sph(38,['#7cc06a','#6bb26c','#8ccc72'][k%3],Math.cos(a)*r*1.25,-14,Math.sin(a)*r,1.5,.8+(k%3)*.16,1.1)}scene.add(HL.mesh(MAT,false));
 const cl=new Batch();for(let k=0;k<12;k++){const a=k*1.7,r=95+(k%5)*22;for(let j=0;j<4;j++)cl.sph(6-j,'#ffffff',Math.cos(a)*r+j*5.5,48+(k%4)*7+Math.sin(j)*1.4,Math.sin(a)*r,1.3,.55,1)}const cm=new T.Mesh(cl.geo(),new T.MeshBasicMaterial({color:'#fff',fog:false}));scene.add(cm);W.anim.push(t=>{cm.rotation.y=t*.003});

 /* ================= Nhà vào được ================= */
 const room=(id,c,opt)=>{const[cx,cz]=CEN[id],w=17,z0=cz-7,z1=cz+5,zc=cz-1,h=3.6,H=opt.H||7,B=new Batch(),y0=.16,t=.28;
  B.box(w,.06,12,opt.floor,cx,y0,zc);for(let a=-8;a<8;a+=2)B.box(.04,.062,12,opt.line,cx+a,y0+.002,zc);
  const low=1.1,wall=(b,ww,hh,dd,x,y,z,k=c)=>b.box(ww,hh,dd,k,x,y,z);
  const gap=2.6,sw=(w-gap)/2;
  /* chân tường luôn hiện */
  wall(B,w,low,t,cx,y0+low/2,z0,opt.wall);wall(B,t,low,12,cx-w/2,y0+low/2,zc,opt.wall);wall(B,t,low,12,cx+w/2,y0+low/2,zc,opt.wall);for(const s of[-1,1])wall(B,sw,low,t,cx+s*(gap/2+sw/2),y0+low/2,z1,c);
  scene.add(B.mesh());const up={};const mk=(k,f)=>{const b=new Batch();f(b);up[k]=b.mesh();scene.add(up[k])};const hh=h-low,yy=y0+low+hh/2;
  mk('n',b=>{b.box(w,hh,t,opt.wall,cx,yy,z0);b.box(w,.18,.34,'#fff7ea',cx,y0+h-.1,z0+.05)});mk('w',b=>b.box(t,hh,12,opt.wall,cx-w/2,yy,zc));mk('e',b=>b.box(t,hh,12,opt.wall,cx+w/2,yy,zc));
  mk('s',b=>{for(const s of[-1,1]){const x=cx+s*(gap/2+sw/2);b.box(sw,.5,t,c,x,y0+h-.25,z1);b.box(.35,hh,t+.06,c,cx+s*(gap/2+.17),yy,z1);b.box(.35,hh,t+.06,c,cx+s*(w/2-.17),yy,z1);b.box(sw-.7,.1,.4,'#fff7ea',x,y0+low+.03,z1+.05)}b.box(gap+.2,.7,t+.02,c,cx,y0+h-.35,z1)});
  mk('r',b=>{b.box(w+.2,H-h,12.2,c,cx,y0+h+(H-h)/2,zc);b.box(w+.8,.4,12.8,'#fff7ea',cx,y0+H,zc);b.box(w-.4,.3,11.6,opt.roof||'#b9a58f',cx,y0+H+.2,zc);
   for(let f=0;f<Math.floor((H-h)/2.6);f++)for(let k=-3;k<=3;k++){const y=y0+h+1.6+f*2.6;b.box(1.5,1.7,.1,'#fff7ea',cx+k*2.25,y,z1+.12);b.box(1.2,1.4,.1,(k+f)%3?'#7fb8dc':'#ffe08a',cx+k*2.25,y,z1+.17)}
   if(opt.awn)for(let k=0;k<14;k++)b.box(w/14,.09,1.7,k%2?'#fff':opt.awn,cx+(k-6.5)*w/14,y0+h-.2,z1+.9,0,.3)});
  const gl=new T.MeshLambertMaterial({color:'#bfe6f7',transparent:true,opacity:.34});for(const s of[-1,1]){const m=new T.Mesh(new T.BoxGeometry(sw-.7,hh-.5,.05),gl);m.position.set(cx+s*(gap/2+sw/2),yy-.25,z1);up.s.add(m)}
  const sg=label(opt.sign,Math.min(11,opt.sign.length*.86+1),1.25,opt.sbg,opt.sfg||'#fff',{r:.2});sg.position.set(cx,y0+H+(opt.sy||1.1),z1+.3);up.r.add(sg);const bk=new T.Mesh(new T.BoxGeometry(sg.geometry.parameters.width+.3,1.55,.2),new T.MeshLambertMaterial({color:'#2b3150'}));bk.position.set(cx,y0+H+(opt.sy||1.1),z1+.18);bk.castShadow=true;up.r.add(bk);
  block(cx,z0,w,t+.1,H);block(cx-w/2,zc,t+.1,12,H);block(cx+w/2,zc,t+.1,12,H);for(const s of[-1,1])block(cx+s*(gap/2+sw/2),z1,sw,t+.1,H);
  O.box(gap+1.2,.03,3.2,'#c94f5c',cx,y0+.02,z1+1.8);
  W.rooms[id]={id,x0:cx-w/2,x1:cx+w/2,z0,z1,cx,cz:zc,up};return{cx,cz,z0,z1,y:y0+.03}};
 const F=new Batch(),rug=(x,z,w,d,c,c2)=>{F.box(w,.02,d,c2,x,.21,z);F.box(w-.3,.022,d-.3,c,x,.212,z)};
 const plant=(x,z,s=1)=>{F.cyl(.26*s,.5*s,'#e07a52',x,.42*s,z,.32*s);for(let k=0;k<9;k++)F.add(SPH,['#3f9f55','#56b862'][k%2],x+Math.cos(k*2.4)*.22*s,(.95+(k%3)*.24)*s,z+Math.sin(k*2.4)*.22*s,.4*Math.cos(k),k,0,.13*s,.34*s,.1*s);block(x,z,.6*s,.6*s,1)};
 const desk=(x,z,w,c='#b9743f',t='#fff3df')=>{F.rb(w,1,.8,c,x,.68,z);F.rb(w+.2,.09,1,t,x,1.2,z);block(x,z,w,.9,1.2)};
 const shelf=(x,z,w,h,c='#c98f58')=>{F.box(w,h,.1,'#8f6236',x,.18+h/2,z-.24);for(const s of[-1,1])F.box(.08,h,.55,c,x+s*w/2,.18+h/2,z);for(let y=0;y<=h+.01;y+=h/3)F.box(w,.07,.55,c,x,.2+y,z);block(x,z,w+.1,.6,h)};
 const tee=(b,x,y,z,c,ry=0,s=1)=>{const C=Math.cos(ry),S=Math.sin(ry);b.rb(.46*s,.56*s,.12*s,c,x,y,z,ry,.05);for(const k of[-1,1])b.add(rbox(.22*s,.2*s,.11*s,.04),c,x+C*k*.29*s,y+.17*s,z-S*k*.29*s,0,ry,k*-.5)};W.tee=tee;

 /* cửa hàng quần áo */
 {const r=room('clothes','#ff8a94',{wall:'#fff1ea',floor:'#e9c79c',line:'#d8b183',sign:'CLOTHES SHOP',sbg:'#d93a55',awn:'#ff5d73',H:6.8}),{cx,cz}=r;
  for(const s of[0,1]){const x=[cx-6.4,cx-4][s],z=cz+1.8;{F.cyl(.04,1.5,'#6c7488',x-.8,.95,z);F.cyl(.04,1.5,'#6c7488',x+.8,.95,z);F.cyl(.03,1.7,'#6c7488',x,1.7,z,.03,8,0,Math.PI/2);for(let k=0;k<6;k++)tee(F,x-.65+k*.26,1.35,z,['#2f7de0','#e03a3a','#35a852','#ffcf2e','#ff9f45','#b06ae0'][(k+s*2)%6],Math.PI/2);block(x,z,1.7,.5,1.4)}}
  /* phòng thử đồ */F.box(.1,2.2,2.2,'#c94f7a',cx-4.7,1.28,cz-5.6);F.box(3.2,.12,.12,'#ffd23f',cx-6.3,2.4,cz-4.5);for(let k=0;k<5;k++)F.cyl(.13,2.1,k%2?'#d9598a':'#c94f7a',cx-7.7+k*.24,1.32,cz-4.5,.13,8);F.box(1.5,2,.06,'#d6eefa',cx-6.4,1.35,cz-6.7);F.box(1.7,2.2,.05,'#ffd23f',cx-6.4,1.35,cz-6.75);block(cx-4.7,cz-5.6,.15,2.2,2);
  const s=label('Changing room',2.4,.42,'#ffd23f','#2b3150',{r:.3});put(s,cx-6.2,2.75,cz-4.42);
  desk(cx+5.4,cz-3.4,3,'#ff8a94');F.rb(.6,.4,.4,'#3b4358',cx+6.2,1.45,cz-3.4);shelf(cx+1,cz-6.5,4.6,2.5);const s2=label('Shoes',1.4,.42,'#ffd23f','#2b3150',{r:.3});put(s2,cx+1,3,cz-6.7);rug(cx-1,cz-1.6,4,2.6,'#ffd9de','#ff8a94');plant(cx+7.6,cz+3.9);plant(cx-7.6,cz+3.9)}
 /* khách sạn */
 {const r=room('hotel','#4a86c8',{wall:'#eef4fb',floor:'#d8b98e',line:'#c7a677',sign:'SEA VIEW HOTEL',sbg:'#1f4e8c',sfg:'#ffe08a',H:14}),{cx,cz}=r;desk(cx,cz-4.2,6.4,'#1f4e8c','#ffe9b8');F.rb(.6,.42,.08,'#2b3150',cx+1.6,1.5,cz-4.3);F.sph(.13,'#ffd23f',cx-1.4,1.3,cz-4,1,.7,1);
  F.box(4.2,1.9,.12,'#a9743f',cx,2.3,cz-6.8);rug(cx,cz-.6,3,7,'#c23a4e','#ffd23f');for(const s of[-1,1]){F.rb(1.9,.5,.9,'#e8a13c',cx+s*3.2,.5,cz+3.6);F.rb(1.9,.7,.25,'#e8a13c',cx+s*3.2,.95,cz+4);block(cx+s*3.2,cz+3.7,1.9,1,1)}plant(cx-4.6,cz-6,1.2);plant(cx+4.6,cz-6,1.2);
  const lf=new Batch();lf.box(1.5,2.4,.1,'#aab4c6',cx+6.6,1.4,cz-6.75);lf.box(.04,2.4,.12,'#6c7488',cx+6.6,1.4,cz-6.72);scene.add(lf.mesh());const s=label('Lift',.9,.4,'#2b3150','#fff',{r:.3});put(s,cx+6.6,2.9,cz-6.7);
  W.doors=[];['202','203','204','205','206','207'].forEach((n,k)=>{const sd=k<3?-1:1,x=cx+sd*8.3,z=cz-3.6+(k%3)*2.7,b=new Batch();b.box(.12,2.4,1.35,'#fff7ea',x,1.4,z);b.box(.16,2.2,1.1,'#8a5530',x,1.3,z);b.sph(.07,'#ffd23f',x-sd*.12,1.25,z+.4);scene.add(b.mesh());const l=label(n,.7,.36,'#ffd23f','#2b3150',{r:.3});put(l,x-sd*.13,2,z,-sd*Math.PI/2);W.doors.push({n,x:x-sd*.9,z,ox:x})})}
 /* đồn cảnh sát */
 {const r=room('police','#5f78b8',{wall:'#e9eef8',floor:'#c9cfdb',line:'#b7becd',sign:'POLICE STATION',sbg:'#1d3a7a',H:7.4}),{cx,cz}=r;desk(cx+1,cz-3.6,4,'#3c5596');F.rb(.7,.45,.08,'#2b3150',cx+2,1.52,cz-3.7);shelf(cx-5,cz-6.4,6,2.5,'#8a97ad');const s=label('Lost property',2.6,.46,'#ffd23f','#2b3150',{r:.3});put(s,cx-5,3,cz-6.7);
  for(const k of[-1,1]){F.rb(2.2,.12,.6,'#3c5596',cx+5.8,.62,cz+k*2);block(cx+5.8,cz+k*2,2.2,.6,1);F.box(2,.45,.1,'#6c7488',cx+5.8,.4,cz+k*2)}plant(cx-7.6,cz+3.9);rug(cx+1,cz-.8,4,2.2,'#8fa6dd','#3c5596');F.box(2.6,1.6,.08,'#c98f58',cx+5.4,2.2,cz-6.8);for(let k=0;k<6;k++)F.box(.55,.62,.03,['#fff','#ffe9a8','#d9ecff'][k%3],cx+4.6+(k%3)*.8,2.55-(k/3|0)*.75,cz-6.74)}
 /* nhà của em */
 {const r=room('home','#f7c76a',{wall:'#fff4dc',floor:'#d9a874',line:'#c89660',sign:'HOME',sbg:'#27b38a',H:6.8,roof:'#d9603f'}),{cx,cz}=r;F.rb(3.4,.55,1.1,'#5aa9d6',cx-4.8,.5,cz-5.8);F.rb(3.4,.8,.3,'#5aa9d6',cx-4.8,1,cz-6.3);block(cx-4.8,cz-5.9,3.4,1.2,1);desk(cx+5,cz-5.8,3.6,'#fff7ea','#d9a874');
  F.cyl(.42,.3,'#fff',cx+5,1.4,cz-5.8);F.cyl(.42,.08,'#ff8fb0',cx+5,1.58,cz-5.8);for(let k=0;k<5;k++){F.cyl(.03,.2,'#ffd23f',cx+5+Math.cos(k*1.26)*.25,1.7,cz-5.8+Math.sin(k*1.26)*.25)}
  rug(cx,cz-1,6,4.6,'#ffe3a3','#ff8a5d');F.rb(1.1,1.5,.8,'#3b4358',cx+7.4,.9,cz-3);F.cyl(.32,.1,'#8f97ad',cx+6.95,1.1,cz-3,.32,16,0,Math.PI/2);block(cx+7.4,cz-3,1.1,.9,1.5);
  for(let k=0;k<15;k++)F.sph(.24,PAL[k%8],cx-7.6+k*1.08,2.9+.25*Math.sin(k*1.7),cz-6.6,1,1.2,1);for(let k=0;k<22;k++)F.add(CON,PAL[(k*3)%8],cx-7.9+k*.75,2.35-.25*Math.sin(k/22*Math.PI*3)**2,cz-6.8,Math.PI,0,0,.22,.35,.05);plant(cx-7.7,cz+3.8)}
 /* cửa hàng quà */
 {const r=room('gift','#b98ae0',{wall:'#f8effd',floor:'#e6cfa8',line:'#d5bb90',sign:'GIFT SHOP',sbg:'#7a3fb0',awn:'#a86ad8',H:6.8}),{cx,cz}=r;desk(cx+4.8,cz-3.6,3.4,'#a86ad8');shelf(cx-3.6,cz-6.4,8,2.5);const s=label('Presents',2,.44,'#ffd23f','#2b3150',{r:.3});put(s,cx-3.6,3,cz-6.7);rug(cx-1,cz-.8,4.6,3,'#e8d4f7','#a86ad8');for(const k of[-6.6,-4.4]){F.rb(1.3,.8,1.3,'#fff7ea',cx+k,.6,cz+2.6);block(cx+k,cz+2.6,1.3,1.3,1);for(let j=0;j<3;j++){const c=PAL[(j*3+(k>-5?1:4))%8];F.rb(.42,.36,.42,c,cx+k-.35+j*.36,1.2,cz+2.4+(j%2)*.36);F.box(.08,.37,.43,'#fff',cx+k-.35+j*.36,1.2,cz+2.4+(j%2)*.36)}}plant(cx+7.6,cz+3.9)}
 scene.add(F.mesh());
 /* ---- bảo tàng: bậc thềm, cột ---- */
 {const[x,z]=CEN.museum;for(let k=0;k<3;k++)O.box(20-k*.8,.2,13-k*.8,'#efe6d4',x,.2+k*.18,z-1);O.box(17,6,10,'#f4ead6',x,3.6,z-2);for(let k=0;k<6;k++){const a=x-7.2+k*2.88;O.cyl(.42,4.6,'#fffaf0',a,3,z+4.2,.36,14);O.box(1.1,.25,1.1,'#fffaf0',a,.75,z+4.2);O.box(1.1,.25,1.1,'#fffaf0',a,5.35,z+4.2)}O.box(18,1,11.6,'#e9dcc0',x,5.95,z-1);
  const tri=new T.Shape();tri.moveTo(-9,0);tri.lineTo(9,0);tri.lineTo(0,3);const tg=new T.ExtrudeGeometry(tri,{depth:11.4,bevelEnabled:false});O.add(tg,'#c96a4a',x,6.4,z-6.7);O.box(2.2,3.4,.3,'#7a4a2c',x,2.4,z+3);const s=label('MUSEUM',7.4,.9,null,'#7a3a22');put(s,x,5.95,z+4.85);block(x,z-1,19.5,12.6,7);for(const k of[-1,1])bush(O,x+k*8.6,z+7.5,1.2,'#fff')}
 /* ngân hàng */
 {const[x,z]=CEN.bank;O.box(17,6.2,11,'#cfd9e6',x,3.2,z-1.5);O.box(17.8,.6,11.8,'#fff',x,6.5,z-1.5);O.box(3,3.4,.3,'#39496b',x,1.9,z+4);for(const k of[-6,-3.4,3.4,6]){O.box(1.5,3,.2,'#fff',x+k,2.6,z+4);O.box(1.2,2.7,.22,'#6fa9cf',x+k,2.6,z+4.04)}for(const k of[-1.9,1.9])O.cyl(.32,4.4,'#fff',x+k,2.4,z+4.9,.28,14);O.box(5.4,.5,2.4,'#fff',x,4.7,z+4.6);const s=label('BANK',4.4,1.1,'#2c5d9e','#ffe08a',{r:.15});put(s,x,5.65,z+4.45);block(x,z-1.2,17,11.4,6);O.rb(1,1.9,.7,'#2c5d9e',x+7.3,1.1,z+4.4);O.box(.7,.5,.05,'#c9f0ff',x+7.3,1.5,z+4.77)}
 /* ga tàu: mái vòm, đoàn tàu */
 {const[x,z]=CEN.station;O.box(20,5,7,'#e8b58a',x,2.6,z-3.6);O.box(20.6,.5,7.6,'#fff7ea',x,5.2,z-3.6);O.cyl(2.2,7.4,'#a8543c',x,5.4,z-3.6,2.2,20,Math.PI/2);for(let k=-8;k<=8;k+=3.2){if(Math.abs(k)<1)continue;O.box(1.9,2.6,.2,'#fff7ea',x+k,2.3,z);O.box(1.6,2.3,.22,'#6fa9cf',x+k,2.3,z+.03)}O.box(3.4,3.4,.3,'#5a3d2b',x,1.9,z);const s=label('TRAIN STATION',8.4,1,'#a8543c','#fff',{r:.2});put(s,x,6,z+.35);block(x,z-3.6,20,7.4,6);
  O.cyl(.9,.2,'#fff',x,8,z+.25,.9,20,Math.PI/2);O.box(.08,.55,.05,'#2b3150',x,8.2,z+.38);O.box(.4,.08,.05,'#2b3150',x+.16,8,z+.38);
  O.box(27,.25,3.4,'#7a7f8c',x,.2,z-10.4);for(const c of[-7.6,0,7.6]){O.rb(7.2,2.3,2.4,c?'#2f9f88':'#ffcf3f',x+c,1.8,z-10.4,0,.35);O.box(6.4,.8,2.46,'#cdeefa',x+c,2.2,z-10.4);O.box(7,.25,2.3,'#3b4358',x+c,.6,z-10.4)}block(x,z-10.4,24,2.6,3);bench(O,x-6,z+4.5,0);bench(O,x+6,z+4.5,0)}
 /* công viên: hồ phun nước, lối đi, sân chơi */
 {const P=new Batch();for(const a of[0,Math.PI/2])P.box(3.4,.03,33,'#efdcb4',0,.17,0,a);P.cyl(5.4,.04,'#efdcb4',0,.17,0,5.4,36);P.cyl(3,.5,'#e5dccb',0,.4,0,3,30);P.cyl(2.7,.52,'#55bfe6',0,.42,0,2.7,30);P.cyl(.5,1.5,'#e5dccb',0,1,0,.32,14);P.cyl(1.2,.18,'#e5dccb',0,1.7,0,1.35,20);scene.add(P.mesh());block(0,0,5.4,5.4,1);
  for(const[x,z,s,k]of[[-11,-11,1.25,0],[-7,-12,1,1],[-12,-6,1.1,2],[11,-11,1.2,1],[12,-6,1,0],[-11.5,11.5,1.2,2],[-12,6,1,1],[12,12,1.1,0]])tree(O,x,z,s,k);pine(O,7.5,-12,1);pine(O,-7,12,1);for(const[x,z,f]of[[5,-6,'#ff8fb0'],[-5,-6,'#ffd84f'],[5.4,6,'#fff'],[-5.4,6,'#ff8fb0']])bush(O,x,z,.9,f);
  bench(O,-6.6,3.2,Math.PI/2);bench(O,6.6,-3.2,-Math.PI/2);bench(O,-6.6,-3.2,Math.PI/2);
  /* cầu trượt */O.box(1,.1,3,'#ffcf2e',9,.95,4.2,0,.55);O.box(1.1,1.7,.9,'#e2574c',9,1,2.4);block(9,3.5,1.2,3.2,1.8);
  const n=60,g=new T.BufferGeometry(),a=new Float32Array(n*3);g.setAttribute('position',new T.BufferAttribute(a,3));const pt=new T.Points(g,new T.PointsMaterial({color:'#e6faff',size:.16,transparent:true,opacity:.9}));pt.frustumCulled=false;scene.add(pt);W.anim.push(t=>{for(let k=0;k<n;k++){const u=(t*.8+k/n*7)%1,b=k*2.4;a[k*3]=Math.cos(b)*u*1.9;a[k*3+1]=1.8+u*2.6-u*u*4;a[k*3+2]=Math.sin(b)*u*1.9}g.attributes.position.needsUpdate=true})}
 /* sân trước: hàng rào nhà em, biển đường */
 for(const s of[-1,1])for(let k=0;k<8;k++){O.box(.12,.8,.08,'#fff',-42+s*(3+k*1.2),.55,54.2)}for(const s of[-1,1])O.box(9.2,.09,.06,'#fff',-42+s*7.2,.7,54.2);
 scene.add(G.mesh(MAT,false));scene.add(O.mesh());
 /* ẩn phần tường che tầm nhìn khi có người trong nhà */
 W.setInside=(id,cam)=>{for(const k in W.rooms){const r=W.rooms[k],on=k===id;r.up.r.visible=!on;r.up.s.visible=!on||cam.z<r.z1;r.up.n.visible=!on||cam.z>r.z0;r.up.w.visible=!on||cam.x>r.x0;r.up.e.visible=!on||cam.x<r.x1}};
 W.roomAt=(x,z)=>{for(const k in W.rooms){const r=W.rooms[k];if(x>r.x0&&x<r.x1&&z>r.z0&&z<r.z1)return k}return null};
 W.ground=(x,z)=>{if(Math.abs(x)>67.4||z<-67.4)return .15;if(z>67.4)return z<72.6?.15:0;for(const k of[-42,0,42])if(Math.abs(x-k)<16.4)for(const j of[-42,0,42])if(Math.abs(z-j)<16.4)return W.roomAt(x,z)?.2:.15;return 0};
 /* đẩy vòng tròn ra khỏi các khối */
 W.push=(p,r,car)=>{let hit=false;p.x=Math.max(-73.5,Math.min(73.5,p.x));p.z=Math.max(-73.5,Math.min(car?66:90,p.z));if(car){p.x=Math.max(-66,Math.min(66,p.x));p.z=Math.max(-66,p.z)}
  for(let n=0;n<2;n++)for(const s of solids){if(p.x<s.x0-r||p.x>s.x1+r||p.z<s.z0-r||p.z>s.z1+r)continue;const cx=Math.max(s.x0,Math.min(s.x1,p.x)),cz=Math.max(s.z0,Math.min(s.z1,p.z));let dx=p.x-cx,dz=p.z-cz,d=Math.hypot(dx,dz);if(d>=r)continue;hit=true;if(d<1e-4){const a=[[p.x-s.x0,-1,0],[s.x1-p.x,1,0],[p.z-s.z0,0,-1],[s.z1-p.z,0,1]].sort((a,b)=>a[0]-b[0])[0];p.x+=a[1]*(a[0]+r);p.z+=a[2]*(a[0]+r)}else{p.x=cx+dx/d*r;p.z=cz+dz/d*r}}return hit};
 W.clear=(ax,az,bx,bz)=>{/* máy quay bị nhà che từ đoạn nào */const n=24;for(let k=1;k<=n;k++){const x=ax+(bx-ax)*k/n,z=az+(bz-az)*k/n;for(const s of solids)if(s.h>2&&x>s.x0-.2&&x<s.x1+.2&&z>s.z0-.2&&z<s.z1+.2)return(k-1)/n}return 1};
 return W}
