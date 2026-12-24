/* ================= SÂN KHẤU XEM THỬ ================= */
const cv=$('gl');let R;try{R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'})}catch(e){$('lt').textContent='Trình duyệt này đang tắt đồ hoạ 3D nên chưa xem được. Thầy mở bằng Chrome hoặc Safari trên máy khác giúp em.';throw e}
const mob=matchMedia('(pointer:coarse)').matches,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let qual=calm?.35:mob?.7:1,pr=Math.min(devicePixelRatio||1,mob?1.7:2),yaw=0;const shown=true;R.setPixelRatio(pr);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const X=60,ZF=-60,ZB=60,rm=0,FD=null,look={};
envInit();const S=new T.Scene(),cam=new T.PerspectiveCamera(36,1,.1,80),BG=new T.Color('#bfe6f7');S.background=BG;S.fog=new T.Fog(BG,9,22);
const hemi=new T.HemisphereLight('#e6ecff','#ffd2a0',2.15);S.add(hemi);const sun=new T.DirectionalLight('#ffdca8',1.55);sun.position.set(-4,9,7);sun.castShadow=true;sun.shadow.mapSize.set(mob?1024:2048,mob?1024:2048);Object.assign(sun.shadow.camera,{left:-4,right:4,top:5,bottom:-4,near:1,far:26});sun.shadow.bias=-.0008;sun.shadow.normalBias=.025;S.add(sun);
/*@@SAU@@*/
fxInit();
/* sàn tròn, mép tan vào nền */
const flM=new T.MeshLambertMaterial({color:'#ffffff'}),floor=new T.Mesh(new T.CircleGeometry(24,72),flM);floor.rotation.x=-PI/2;floor.receiveShadow=true;S.add(floor);
const disc=new T.Mesh(new T.CylinderGeometry(2.05,2.12,.07,72),new T.MeshLambertMaterial({color:'#ffffff'}));disc.position.y=-.037;disc.receiveShadow=true;S.add(disc);floor.position.y=-.07;
const NFO={45:{bg:'#c3e8f8',fl:'#e9f6fc',ds:'#f8fdff',d:'Mặt học sinh lọt giữa hàm răng, chân đi chân nhái.',fx:'Mặt nước dưới chân, ba cái vây lượn vòng, cá con nhảy',sk:'Cá mập khổng lồ lao lên nuốt chửng rồi nhả ra',tr:'Giọt nước',av:{hair:0,hc:'#3a2a35',ic:0}},
 46:{bg:'#cfc6dc',fl:'#e6e0ee',ds:'#f4f0f8',d:'Che mặt, băng tay, khăn đỏ bay phía sau, hai kiếm bắt chéo.',fx:'Hai cái bóng của chính mình đi theo trễ nhịp, phi tiêu và khói',sk:'Tách thành năm người cùng ra đòn rồi nhập lại một',tr:'Khói xám',av:{hair:0,hc:'#2b2430',ic:1}},
 47:{bg:'#dcefcb',fl:'#eef7e4',ds:'#fbfdf5',d:'Giáp vảy sắt, hộ tâm hoa văn trống đồng, gậy tre đằng ngà.',fx:'Bụi tre đung đưa sau lưng, măng nhú quanh chân, lá tre rơi',sk:'Vươn vai ba lần thành khổng lồ, nhổ tre quét hai vòng',tr:'Lá tre',av:{hair:0,hc:'#2f2430',ic:0}},
 48:{bg:'#ffdcec',fl:'#fff0f6',ds:'#fffafc',d:'Tóc kẹo bông, đầu đội cây kem úp ngược, tay cầm kẹo mút.',fx:'Đu quay năm ngựa gỗ xoay quanh người, đèn chạy, cốm rơi',sk:'Nhảy lên cưỡi ngựa một sừng, đu quay tăng tốc, mưa kẹo',tr:'Cốm đường',av:{hair:2,girl:1,hc:'#6b3d2c',ic:2}},
 49:{bg:'#c9d3f0',fl:'#dfe6f8',ds:'#f2f5fd',d:'Da xanh, mũ kính tròn, râu lò xo phát sáng, súng đồ chơi.',fx:'Đĩa bay chiếu đèn hút bò, sách, bút, táo lên trời',sk:'Bị hút lên đĩa bay, bay lượn một vòng rồi bị thả xuống',tr:'Mặt người hành tinh',av:{hair:2,girl:1,hc:'#4a3140',ic:4}}};
const STY=[['Hoạt hình điện ảnh','Mắt và mí là khối thật, nhìn từ góc nào cũng có hồn.'],['Anime','Mắt nhiều lớp sáng, lông mày hiện qua tóc như truyện tranh.'],['Bánh bao','Nét đơn giản kiểu sticker, đứng xa vẫn biết đang vui hay dỗi.']];
const st={tab:'skin',id:45,sty:0,emo:'binh',hair:1,gl:0,walk:0,old:2},A={x:0,z:0,y:0,ry:.0,vy:0,sit:false,walk:0,ph:0,name:'',look:{skin:45},act:'',actT:0,talkT:0,joyT:0,blink:3,shine:0,g:0,tag:{style:{}},bub:{hidden:true},mood:'binh',eye:{x:0,y:0}};
const GH={0:0,1:1,2:1,3:1},HCL=['#3a2a35','#6b3d2c','#4a3140','#2b2430'];
function wear(){const id=st.tab==='skin'?st.id:st.old,n=NFO[id],av=st.tab==='skin'?{...n.av,st:st.sty}:{st:st.sty,hair:st.hair,girl:GH[st.hair],hc:HCL[st.hair],ic:[0,2,4,3][st.hair],glasses:st.gl};fxOff(A);if(A.c){S.remove(A.c.root);A.c.root.traverse(m=>{if(m.isMesh&&m.geometry&&!Object.values(memo).includes(m.geometry))m.geometry.dispose()});if(A.c.av)for(const m of A.c.av.own)m.dispose()}
  A.look={skin:id,hood:st.hair===1?5:0,av};A.c=chibi(A.look);S.add(A.c.root);A.mood=st.tab==='skin'?'binh':st.emo;emo5(A.c.av,A.mood);Object.assign(A.c.av.cur,A.c.av.tg);if(st.tab==='skin')fxOn(A);
  const q=n||{bg:'#f3e3cf',fl:'#fbf3e8',ds:'#fffdf8'};tgB.set(q.bg);tgF.set(q.fl);tgD.set(q.ds)}
const tgB=new T.Color(),tgF=new T.Color(),tgD=new T.Color();
/* ---------- máy quay ---------- */
let yw=.35,pt=.13,ds=1,dsT=1,tx=0,ty=1.2,cd=6,auto=1,W=0,H=0,last=0,tt=0,raf=0,dem=0;
function size(){const w=innerWidth,h=innerHeight;if(w===W&&h===H)return;W=w;H=h;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();lay()}
const lay=()=>{$('card').style.bottom=innerWidth<=760?$('chips').offsetHeight+4+'px':''};
const box5=()=>{if(window.__full)return{x0:0,x1:W,y0:0,y1:H};/* vùng trống dành cho nhân vật, trừ bảng chữ */const l=W>760,c=$('card').getBoundingClientRect(),n=$('chips').getBoundingClientRect();return l?{x0:c.right+8,x1:W-10,y0:64,y1:n.top}:{x0:0,x1:W,y0:$('top').getBoundingClientRect().bottom,y1:c.top}};
function camera(dt){const face=st.tab==='face'&&st.old===2,b=box5(),bw=Math.max(80,b.x1-b.x0),bh=Math.max(80,b.y1-b.y0),mnt=!!(A.c&&A.c.P.mount),nh=face?1.16:st.tab==='face'?(mnt?3.3:2.35):3.85,nw=face?1.12:st.tab==='face'?1.6:3.1,gi=A.shine>0&&A.look.skin===47?1.17:A.shine>0&&A.look.skin===46?1.2:1,f=Math.tan(cam.fov*PI/360),need=Math.max(nh*gi/2/f*(H/bh),nw*gi/2/f/cam.aspect*(W/bw))*ds,cy=face?1.2:st.tab==='face'?(mnt?1.3:.95):1.42*(gi>1.1?1.12:1),k=1-Math.pow(.002,dt);
  cd+=(need-cd)*k;ty+=(cy-ty)*k;tx+=((st.walk?A.x*.6:0)-tx)*k;const px=((b.x0+b.x1)/2-W/2)/W*2,py=(H/2-(b.y0+b.y1)/2)/H*2,ch=Math.cos(pt);const o=v3.set(Math.sin(yw)*ch,Math.sin(pt),Math.cos(yw)*ch).multiplyScalar(cd);cam.position.set(tx+o.x,Math.max(.12,ty+o.y),o.z);cam.lookAt(tx,ty,0);S.fog.near=cd+3;S.fog.far=cd+17;cam.setViewOffset(W,H,-px*W/2,py*H/2,W,H);yaw=yw}
const ptr=new Map();let mvd=0,pin=0;
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY]);mvd=0;auto=0;$('hint').hidden=true});
addEventListener('pointermove',e=>{const p=ptr.get(e.pointerId);if(p){if(ptr.size===2){const q=[...ptr.values()],d0=Math.hypot(q[0][0]-q[1][0],q[0][1]-q[1][1]);p[0]=e.clientX;p[1]=e.clientY;const r=[...ptr.values()],d1=Math.hypot(r[0][0]-r[1][0],r[0][1]-r[1][1]);dsT=clamp(dsT*d0/Math.max(20,d1),.42,1.5);return}yw-=(e.clientX-p[0])*.0085;pt=clamp(pt+(e.clientY-p[1])*.005,-.04,.85);mvd+=Math.abs(e.clientX-p[0])+Math.abs(e.clientY-p[1]);p[0]=e.clientX;p[1]=e.clientY}
  look5(e.clientX,e.clientY)});
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(ptr.delete(e.pointerId)&&n==='pointerup'&&mvd<6&&e.target===cv){if(st.tab==='skin')cast();else{const c=A.c.av;c.kick=1;c.bk=0}}});
cv.addEventListener('wheel',e=>{e.preventDefault();dsT=clamp(dsT*(1+e.deltaY*.0011),.42,1.5)},{passive:false});
/* mắt nhìn theo con trỏ */
let lkT=0;const hp=new T.Vector3();function look5(x,y){A.c&&A.c.head.getWorldPosition(hp);hp.y+=.33;hp.project(cam);const sx=(hp.x*.5+.5)*W,sy=(-hp.y*.5+.5)*H,q=Math.min(W,H)*.42,d=Math.cos(yw-A.ry);A.eye.x=clamp((x-sx)/q,-1,1)*(d>0?1:-1);A.eye.y=clamp((sy-y)/q,-1,1);lkT=3.2}
function cast(){if(A.shine>0)return;st.walk=0;ui();if(A.look.skin>44||A.look.skin<45)doShine(A);dem=0}
/* ---------- vòng lặp ---------- */
let acc=0,fr=0,slow=0;
function step(dt){tt+=dt;ds+=(dsT-ds)*Math.min(1,dt*8);if(auto&&!calm&&st.tab==='skin'&&!ptr.size)yw+=(.35+Math.sin(tt*.35)*.42-yw)*Math.min(1,dt*1.2);if(lkT>0)lkT-=dt;else{A.eye.x*=.96;A.eye.y*=.96}
  if(st.walk){const w=.95,r=1.25;st.wa=(st.wa||0)+dt*w;const a=st.wa;A.x=Math.sin(a)*r;A.z=Math.cos(a)*r-r*.35;A.ry=a+PI/2;A.walk+=(1-A.walk)*Math.min(1,dt*5)}else{const k=Math.min(1,dt*5);A.x+=(0-A.x)*k;A.z+=(0-A.z)*k;let d=0-A.ry;d=Math.atan2(Math.sin(d),Math.cos(d));A.ry+=d*k;A.walk+=(0-A.walk)*k}
  const c=Math.min(1,dt*4);BG.lerp(tgB,c);S.fog.color.copy(BG);flM.color.lerp(tgF,c);disc.material.color.lerp(tgD,c);
  if(dem>0&&(dem-=dt)<=0&&st.tab==='skin')cast();pose(A,dt,tt);size();camera(dt);cam.updateMatrixWorld();fxRun(dt)}
function frame(now){raf=requestAnimationFrame(frame);const raw=(now-last)/1000||.016;last=now;step(Math.min(.05,raw));R.render(S,cam);acc+=raw;fr++;if(acc>.6){const f=fr/acc;acc=fr=0;if(!document.hidden){slow=f<28?slow+1:Math.max(0,slow-1);if(slow>4&&pr>1){slow=0;pr=Math.max(1,pr*.8);qual=Math.max(.4,qual*.75);R.setPixelRatio(pr);W=0}}}}
/* ---------- giao diện ---------- */
const btn=(t,f,c)=>{const b=el('button',c||'',t);b.type='button';b.onclick=f;return b},row=(k,v)=>{const d=el('div','rw');d.append(el('b','',k),el('span','',v));return d};
const TH={};
function ui(){document.body.dataset.tab=st.tab;for(const b of $('tabs').children)b.setAttribute('aria-pressed',b.dataset.k===st.tab);for(const b of $('sty').children)b.setAttribute('aria-pressed',+b.dataset.k===st.sty);
  const c=$('card'),n=$('chips');c.replaceChildren();if(st.tab==='skin'){const q=NFO[st.id],s=SK.find(k=>k.id===st.id);c.append(el('h1','',s.n),el('p','',q.d),row('Hiệu ứng',q.fx),row('Chiêu',SKL[st.id][0]+': '+q.sk.charAt(0).toLowerCase()+q.sk.slice(1)),row('Dấu chân',q.tr));const a=el('div','act');a.append(btn('Dùng chiêu',cast,'go'),btn(st.walk?'Đứng lại':'Đi thử',()=>{st.walk=st.walk?0:1;st.wa=0;auto=0;ui()}));c.append(a);
    if(n.dataset.k!=='skin'){n.dataset.k='skin';n.replaceChildren();for(const id of[45,46,47,48,49]){const b=btn('',()=>{st.id=id;st.walk=0;auto=1;dsT=1;pt=.13;wear();dem=1.5;ui()},'sk');b.dataset.id=id;const v=el('canvas');v.width=v.height=132;b.append(v,el('span','',SK.find(k=>k.id===id).n));n.append(b);TH[id]=v}thumbs()}
    for(const b of n.children)b.setAttribute('aria-pressed',+b.dataset.id===st.id)}
  else{c.append(el('h1','',STY[st.sty][0]),el('p','',STY[st.sty][1]));const h=el('div','ch');h.append(el('b','','Tóc'));for(const i of[0,1,2,3]){const b=btn(HS[i].n,()=>{st.hair=i;wear();ui()});b.setAttribute('aria-pressed',st.hair===i);h.append(b)}const g=btn('Đeo kính',()=>{st.gl=st.gl?0:1;wear();ui()});g.setAttribute('aria-pressed',!!st.gl);h.append(g);c.append(h);
    const o=el('div','ch');o.append(el('b','','Mặc thử'));const s=el('select');s.setAttribute('aria-label','Mặc thử skin đang có');SK.filter(k=>k.id<45).sort((a,b)=>a.id-b.id).forEach(k=>{const p=el('option','',k.n);p.value=k.id;p.selected=k.id===st.old;s.append(p)});s.onchange=()=>{st.old=+s.value;wear();ui()};o.append(s);c.append(o);
    if(n.dataset.k!=='face'){n.dataset.k='face';n.replaceChildren();for(const k in EMO){const b=btn(EMO[k].n,()=>{st.emo=k;A.mood=k;ui()},'em');b.dataset.id=k;n.append(b)}}for(const b of n.children)b.setAttribute('aria-pressed',b.dataset.id===st.emo)}lay()}
/* ảnh nhỏ chụp từ chính nhân vật, mỗi lượt một bộ để trang không khựng */
let thq=[],thT=0;function thumbs(){thq=[45,46,47,48,49];clearTimeout(thT);thT=setTimeout(thumb1,60)}
function thumb1(){const id=thq.shift();if(!id||!TH[id])return;const cam2=new T.PerspectiveCamera(26,1,.1,30),w=132,ks=S.children.filter(o=>!o.isLight&&o.visible),fog=S.fog,bg=S.background;for(const o of ks)o.visible=false;S.fog=null;R.setPixelRatio(1);R.setSize(w,w,false);
  const c=chibi({skin:id,av:{...NFO[id].av,st:st.sty}});c.root.rotation.y=.38;emo5(c.av,id===46||id===47?'quyet':'vui');Object.assign(c.av.cur,c.av.tg);c.av.bk=9;step5(c.av,.016,1,null);if(c.s.xp)c.s.xp({c,walk:0,shine:0,x:0,z:0},.016,1);S.add(c.root);S.background=new T.Color(NFO[id].bg);cam2.position.set(0,1.38,3.5);cam2.lookAt(0,1.3,0);R.render(S,cam2);const x=TH[id].getContext('2d');x.clearRect(0,0,w,w);x.drawImage(cv,0,0,w,w);S.remove(c.root);for(const m of c.av.own)m.dispose();
  S.background=bg;S.fog=fog;for(const o of ks)o.visible=true;R.setPixelRatio(pr);W=0;size();R.render(S,cam);if(thq.length)thT=setTimeout(thumb1,90)}
[['skin','5 skin mới'],['face','Mặt mới']].forEach(([k,n])=>{const b=btn(n,()=>{st.tab=k;st.walk=0;dsT=1;pt=k==='face'?.05:.13;yw=k==='face'?.25:.35;auto=1;wear();ui()});b.dataset.k=k;$('tabs').append(b)});
['1','2','3'].forEach((n,i)=>{const b=btn(n,()=>{st.sty=i;wear();ui();if(st.tab==='skin')thumbs()});b.dataset.k=i;b.title=STY[i][0];b.setAttribute('aria-label','Mặt kiểu '+n+': '+STY[i][0]);$('sty').append(b)});
addEventListener('keydown',e=>{if(e.key==='q'||e.key==='Q'||e.key===' '&&e.target===document.body){if(st.tab==='skin'){e.preventDefault();cast()}}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0}else if(!raf){last=performance.now();raf=requestAnimationFrame(frame)}});
window.__sk={A,st,wear,ui,cast,step,S,R,cam,SK,emo5,EMO,render:()=>R.render(S,cam),stop(){cancelAnimationFrame(raf);raf=1},set:o=>{if('yw'in o){yw=o.yw;auto=0}if('pt'in o)pt=o.pt;if('ds'in o)ds=dsT=o.ds},quiet(){dem=0},snapCam(){cd=1e3;for(let i=0;i<60;i++)camera(.1)}};
(async()=>{try{await Promise.race([Promise.all(['800 40px "Baloo 2"','600 20px "Baloo 2"'].map(f=>document.fonts.load(f,'Aăâđếộ'))),new Promise(r=>setTimeout(r,2500))])}catch(e){}size();wear();BG.copy(tgB);flM.color.copy(tgF);disc.material.color.copy(tgD);ui();$('load').remove();dem=1.8;last=performance.now();if(!window.__still)raf=requestAnimationFrame(frame);window.__ok=1})().catch(e=>{console.error(e);$('lt').textContent='Máy này chưa mở được bản 3D: '+e.message});
