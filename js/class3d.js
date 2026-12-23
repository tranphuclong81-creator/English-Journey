/* ---------- Giao tiếp 3D: phòng học chung thời gian thực (three.js) ----------
   C3D.open(adapter) dựng phòng trong Shadow DOM nên không đụng CSS/ID của trang.
   adapter: { me:{id,name,owner}, owned(id), worn, hood, players(), focus, db, room, cfg, demo } */
window.C3D=(()=>{const CSS=`
/* Một bảng màu duy nhất cho cả hai chế độ sáng/tối: cảnh 3D ban ngày */
:host{color-scheme:light;--ink:#2b2440;--paper:#fffaf0;--coral:#ff6b57;--teal:#1f8f86;--sun:#ffc53d;--line:#2b244022}
*{box-sizing:border-box;min-width:0}
#wrap{position:fixed;inset:0;background:#bfe6ef;color:var(--ink);font:600 16px/1.4 "Baloo 2",system-ui,sans-serif;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}
button{font:inherit;color:inherit;border:0;cursor:pointer;min-height:44px;border-radius:14px;padding:6px 14px;background:var(--paper);box-shadow:0 3px 0 #2b244030}
button:active{transform:translateY(2px);box-shadow:0 1px 0 #2b244030}
button:focus-visible{outline:3px solid var(--teal);outline-offset:2px}
[hidden]{display:none!important}
#gl{position:fixed;inset:0;width:100%;height:100%;display:block;touch-action:none;cursor:grab}
#tags{position:fixed;inset:0;overflow:hidden;pointer-events:none}
.tag{position:absolute;left:0;top:0;white-space:nowrap;font-size:13px;font-weight:700;background:#2b2440cc;color:#fff;border-radius:9px;padding:1px 9px;will-change:transform}
.tag.me{background:var(--teal)}
.bub{position:absolute;left:0;top:0;width:max-content;max-width:240px;background:#fff;border-radius:16px;padding:7px 13px;font-size:15px;line-height:1.3;box-shadow:0 4px 0 #2b244026;will-change:transform}
.bub::after{content:"";position:absolute;left:50%;bottom:-8px;margin-left:-8px;border:8px solid transparent;border-top-color:#fff;border-bottom:0}
#top{position:fixed;left:12px;right:12px;top:10px;display:flex;justify-content:space-between;align-items:flex-start;gap:10px;pointer-events:none}
#top>*{pointer-events:auto}
#todo{background:var(--paper);border-radius:18px;padding:9px 15px 11px;box-shadow:0 4px 0 #2b244026;max-width:250px}
#todo h1{font-size:19px;line-height:1.1;margin:0 0 5px;font-weight:800}
#todo ul{list-style:none;margin:0;padding:0;font-size:14px;line-height:1.55}
#todo li::before{content:"";display:inline-block;width:11px;height:11px;border-radius:50%;border:2px solid var(--teal);margin-right:8px;vertical-align:-1px}
#todo li.ok{color:#6d6780;text-decoration:line-through}#todo li.ok::before{background:var(--teal)}
#btns{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}
#bLook{background:var(--coral);color:#3a0d06}
#stick{position:fixed;left:22px;bottom:24px;width:122px;height:122px;border-radius:50%;background:#fffaf0a8;border:3px solid #fffaf0;touch-action:none}
#knob{position:absolute;left:50%;top:50%;width:54px;height:54px;margin:-27px;border-radius:50%;background:var(--coral);box-shadow:0 3px 0 #2b244040}
#acts{position:fixed;right:16px;bottom:22px;display:grid;gap:9px;justify-items:end}
#acts .r{display:flex;gap:8px}
#use{background:var(--sun);font-size:18px;font-weight:800;padding:10px 20px}
kbd{font:700 13px "Baloo 2",sans-serif;background:#2b2440;color:#fff;border-radius:6px;padding:1px 7px;margin-right:7px}
#talk{position:fixed;left:50%;bottom:20px;transform:translateX(-50%);width:min(560px,calc(100vw - 24px));background:var(--paper);border-radius:22px;padding:13px 17px 15px;box-shadow:0 6px 0 #2b244030}
#talk .who{font-size:14px;color:var(--teal);font-weight:800}
#talk .en{font-size:20px;line-height:1.25;font-weight:700}
#talk .vi{font-size:14px;color:#5d5673}
#talk .op{display:grid;gap:7px;margin-top:10px}
#talk .op button{text-align:left;background:#fff;box-shadow:inset 0 0 0 2px var(--line);font-size:16px}
#talk .op button.go{background:var(--teal);color:#fff;text-align:center;box-shadow:none}
#talk .op button.no{background:#ffe0da}#talk .op button.yes{background:#cdeee0}
#talk .tip{font-size:14px;margin-top:8px;color:#a12c1b}#talk .tip.good{color:#14695f}
#talk .x{position:absolute;right:8px;top:6px;background:none;box-shadow:none;padding:4px 12px;font-size:14px}
#ward{position:fixed;right:0;top:0;bottom:0;width:min(400px,100vw);background:var(--paper);box-shadow:-6px 0 0 #2b244022;display:flex;flex-direction:column;touch-action:pan-y}
#ward header{display:flex;justify-content:space-between;align-items:center;padding:12px 14px 6px 18px}
#ward h2{font-size:22px;margin:0;font-weight:800}
#wb{overflow-y:auto;padding:0 16px 24px;flex:1;touch-action:pan-y}
#wb h3{font-size:15px;margin:14px 0 6px;font-weight:800}
.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.grid button{padding:4px 4px 7px;font-size:13px;line-height:1.15;background:#fff;box-shadow:inset 0 0 0 2px var(--line);display:flex;flex-direction:column;align-items:center;justify-content:flex-start}
.grid canvas{width:100%;max-width:104px;aspect-ratio:1/1.1}
.on{box-shadow:inset 0 0 0 3px var(--coral)!important}
.sw{display:flex;gap:8px;flex-wrap:wrap}.sw button{width:44px;padding:0;border-radius:50%;box-shadow:inset 0 0 0 2px #2b244033}
.sw .on{box-shadow:0 0 0 3px var(--paper),0 0 0 6px var(--coral)!important}
.sw.t button{width:auto;border-radius:14px;padding:4px 14px;background:#fff}
#load{position:fixed;inset:0;display:grid;place-content:center;text-align:center;background:#ffc53d;font-size:18px;padding:20px}
#load b{font-size:44px;line-height:1;font-weight:800}
#wrap.t #acts{display:none}
@media(max-width:700px){#ward{top:auto;left:0;height:55%;width:100%;border-radius:22px 22px 0 0}#todo{max-width:178px;padding:7px 11px 8px}#todo h1{font-size:16px}#todo ul{font-size:14px}#todo li.ok,#todo li:not(.ok)~li:not(.ok){display:none}#acts .r{flex-direction:column;align-items:flex-end}#talk .en{font-size:17px}.bub{max-width:180px;font-size:14px}#stick{width:108px;height:108px;left:14px;bottom:18px}kbd{display:none}#wrap.t #stick{display:none}}
#load{background:#b3202c;color:#fff}
#wrap input,#wrap select{font:600 16px "Baloo 2",system-ui,sans-serif;color:var(--ink);background:#fff;border:2px solid var(--line);border-radius:12px;padding:8px 12px;min-height:44px;width:100%;user-select:text;-webkit-user-select:text}
#wrap input:focus-visible,#wrap select:focus-visible{outline:3px solid var(--teal)}
.lf{display:flex;flex-direction:column;gap:8px;align-items:flex-start}
#btns{max-width:560px}#btns button{font-size:15px;padding:4px 13px}
#bChat b{background:var(--coral);color:#3a0d06;border-radius:9px;padding:0 8px;margin-left:8px;font-size:14px}
#aQ{background:linear-gradient(90deg,#ffd84a,#ff9ad0,#9fdcff);font-weight:800}
.tag.t1{background:#b3202c}.tag i{font-style:normal;opacity:.85;margin-left:6px}
#fbar{display:flex;align-items:center;gap:10px;background:var(--paper);border-radius:20px;padding:6px 8px 6px 10px;box-shadow:0 4px 0 #2b244026}
#fbar svg{width:46px;height:46px;transform:rotate(-90deg)}#fbar circle{fill:none;stroke:#2b244022;stroke-width:5}#fbar #arc{stroke:var(--teal);stroke-linecap:round;stroke-dasharray:100}
#fbar b{display:block;font-size:23px;line-height:1;font-variant-numeric:tabular-nums}#fbar span{font-size:13px}
#note{position:fixed;left:50%;top:92px;transform:translateX(-50%);background:#b3202c;color:#fff;border-radius:16px;padding:6px 8px 6px 16px;display:flex;gap:10px;align-items:center;max-width:calc(100vw - 24px);box-shadow:0 4px 0 #2b244040}#note button{min-height:38px;padding:2px 12px;color:var(--ink)}
#chat{position:fixed;left:12px;bottom:162px;width:300px;height:min(330px,46vh);background:var(--paper);border-radius:20px;box-shadow:0 5px 0 #2b244030;display:flex;flex-direction:column;overflow:hidden}
#chat header{display:flex;align-items:center;gap:8px;padding:4px 6px 0 14px}#chat header span{font-size:13px;color:#14695f;flex:1}#chat header button{background:none;box-shadow:none;font-size:14px;padding:4px 8px}
#cl{flex:1;overflow-y:auto;padding:2px 14px 6px;font-size:15px;line-height:1.35;touch-action:pan-y;user-select:text;-webkit-user-select:text}
#cl p{margin:5px 0;overflow-wrap:anywhere}#cl p b{color:var(--teal);margin-right:6px}#cl p.t1 b{color:#b3202c}#cl p small{color:#6d6780;font-size:12px;margin-left:6px}#cl p button{min-height:0;padding:0 7px;font-size:12px;box-shadow:none;background:#ffe0da;margin-left:6px}
#cf{display:flex;gap:6px;padding:6px 8px 9px}#cf button{background:var(--teal);color:#fff}
#pan{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(620px,calc(100vw - 20px));max-height:calc(100vh - 30px);background:var(--paper);border-radius:24px;box-shadow:0 8px 0 #2b244040;display:flex;flex-direction:column;overflow:hidden}
#pan header{display:flex;justify-content:space-between;align-items:center;padding:10px 12px 4px 22px}#pan h2{margin:0;font-size:24px;font-weight:800}
#pb{overflow-y:auto;padding:4px 22px 22px;touch-action:pan-y}#pb h3{font-size:17px;margin:16px 0 6px}#pb p{margin:6px 0}
.seg{display:flex;gap:6px;flex-wrap:wrap}.seg button{background:#fff;box-shadow:inset 0 0 0 2px var(--line)}.seg .on{background:var(--teal);color:#fff;box-shadow:none!important}
.wk{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:10px 0 4px}.wk b{text-align:center}
.pod{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:end;gap:8px;text-align:center;margin:8px 0 14px}.pod div{border-radius:16px 16px 0 0;padding:2px 4px 8px;font-size:14px;line-height:1.2}.pod canvas{width:100%;max-width:110px}.pod b{display:block;overflow-wrap:anywhere}.pod .p1{background:#ffc52e;padding-bottom:36px}.pod .p2{background:#d9e2ee;padding-bottom:20px}.pod .p3{background:#e9ad75}
.rk{list-style:none;margin:0;padding:0}.rk li{display:grid;grid-template-columns:30px minmax(0,1fr) auto;gap:8px;padding:7px 0;border-top:2px solid var(--line);position:relative}.rk li span:last-child{font-variant-numeric:tabular-nums}.rk .me{color:#14695f;font-weight:800}
.bar{height:14px;border-radius:9px;background:#2b24401c;overflow:hidden}.bar i{display:block;height:100%;background:var(--teal);border-radius:9px}
.big{background:var(--teal);color:#fff;width:100%;font-size:18px;margin-top:12px}.row{display:grid;grid-template-columns:1.3fr 1fr 1fr auto;gap:6px;margin:6px 0}
.sm{font-size:14px;color:#5d5673}.lk button{opacity:.5;filter:grayscale(.7);cursor:default}
#wrap.w #acts,#wrap.w #stick,#wrap.w #chat,#wrap.w .lf,#wrap.w #btns{visibility:hidden}
@media(max-width:900px){#btns button{font-size:14px;padding:2px 11px}#btns{max-width:300px}}
@media(max-width:700px){#top{flex-wrap:wrap}#btns{display:grid;grid-template-columns:auto auto;gap:5px;max-width:none}#btns button{font-size:13px;min-height:40px;padding:2px 9px}#btns #bOut{grid-column:1/-1}#fbar{order:3;margin:0 auto}#todo{max-width:138px;font-size:13px}#todo b{font-size:14px}#chat{left:8px;right:8px;width:auto;bottom:8px;height:46vh;z-index:3}#acts .r{display:grid;grid-template-columns:auto auto}#acts button{font-size:14px;padding:4px 11px}#note{top:auto;bottom:250px;z-index:2;width:calc(100vw - 24px)}.row{grid-template-columns:1fr 1fr}}
`;
const HTML=`<div id="wrap"><canvas id="gl" aria-label="Phòng học 3D"></canvas>
<div id="tags"></div>
<div id="top"><div class="lf"><div id="todo"><h1>Lớp học Giáng sinh</h1><ul id="ql"></ul></div><button id="bChat" type="button">Chat chung<b id="cn" hidden></b></button></div>
<div id="fbar" hidden><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15"/><circle id="arc" cx="18" cy="18" r="15" pathLength="100"/></svg><div><b id="ft"></b><span id="fs"></span></div><button id="fp" type="button">Dừng</button></div>
<div id="btns"><button id="bHon" type="button">Vinh danh</button><button id="bStu" type="button">Tự học</button><button id="bLook" type="button">Đổi nhân vật</button><button id="bSnd" type="button">Giọng đọc: bật</button><button id="bOut" type="button">Rời phòng</button></div></div>
<div id="note" hidden></div>
<div id="stick" aria-label="Cần điều khiển di chuyển"><div id="knob"></div></div>
<div id="acts"><button id="use" type="button" hidden></button><button id="aQ" type="button"><kbd>Q</kbd>Tỏa sáng</button><div class="r"><button id="aH" type="button"><kbd>1</kbd>Giơ tay</button><button id="aW" type="button"><kbd>2</kbd>Vẫy</button><button id="aD" type="button"><kbd>3</kbd>Nhảy múa</button><button id="aJ" type="button"><kbd>Space</kbd>Nhảy</button></div></div>
<section id="chat" hidden aria-label="Chat chung"><header><b>Chat chung</b><span id="on"></span><button id="cx" type="button">Thu gọn</button></header><div id="cl"></div><form id="cf"><input id="ci" maxlength="200" autocomplete="off" placeholder="Nhắn cả lớp bằng tiếng Anh nhé" aria-label="Tin nhắn"><button type="submit">Gửi</button></form></section>
<div id="talk" hidden role="dialog" aria-label="Hội thoại"></div>
<section id="pan" hidden role="dialog"><header><h2 id="pt"></h2><button id="px" type="button">Đóng</button></header><div id="pb"></div></section>
<aside id="ward" hidden aria-label="Tủ nhân vật"><header><h2>Tủ nhân vật</h2><button id="wx" type="button">Xong</button></header><div id="wb"></div></aside>
<div id="load"><b>Giao tiếp 3D</b><span id="lt">Đang thắp đèn cây thông…</span></div></div>
`;
let inst=null;
function mount(A){
const host=document.createElement('div');host.id='c3dHost';host.style.cssText='position:fixed;inset:0;z-index:2147482000';document.body.append(host);
const root=host.attachShadow({mode:'open'});root.innerHTML='<style>'+CSS+'</style>'+HTML;
const $=i=>root.getElementById(i),wrap=$('wrap');let shown=true,raf=0;
wrap.addEventListener('keydown',e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))e.stopPropagation()});
const T=window.THREE,PI=Math.PI,rnd=(a,b)=>a+Math.random()*(b-a),clamp=T.MathUtils.clamp;
class Build{
  constructor(){this.p=[];this.n=[];this.c=[]}
  add(g,col,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx){
    const m=new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(sx,sy,sz));
    const q=(g.index?g.toNonIndexed():g.clone()).applyMatrix4(m),c=new T.Color(col),P=q.attributes.position.array,N=q.attributes.normal.array;
    for(let i=0;i<P.length;i++){this.p.push(P[i]);this.n.push(N[i])}
    for(let i=0;i<P.length/3;i++)this.c.push(c.r,c.g,c.b);
    return this}
  mesh(mat,cast=true,recv=true){
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));
    const m=new T.Mesh(g,mat);m.castShadow=cast;m.receiveShadow=recv;return m}
}
const memo={},M=(k,f)=>memo[k]||(memo[k]=f());
const box=(w,h,d)=>M('b'+[w,h,d],()=>new T.BoxGeometry(w,h,d));
const rb=(w,h,d,r,s=5)=>M('r'+[w,h,d,r,s],()=>{ // hộp bo tròn
  const g=new T.BoxGeometry(1,1,1,s,s,s).toNonIndexed(),P=g.attributes.position,N=g.attributes.normal,v=new T.Vector3();
  const hx=w/2-r,hy=h/2-r,hz=d/2-r;
  for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);const a=Math.sign(v.x),b=Math.sign(v.y),c=Math.sign(v.z);v.normalize();P.setXYZ(i,a*hx+v.x*r,b*hy+v.y*r,c*hz+v.z*r);N.setXYZ(i,v.x,v.y,v.z)}
  return g});
const sph=(r,a=16,b=12)=>M('s'+[r,a,b],()=>new T.SphereGeometry(r,a,b));
const cyl=(a,b,h,s=16)=>M('c'+[a,b,h,s],()=>new T.CylinderGeometry(a,b,h,s));
const cap=(r,l)=>M('k'+[r,l],()=>new T.CapsuleGeometry(r,l,4,12));
const tor=(r,t,arc=PI*2)=>M('t'+[r,t,arc],()=>new T.TorusGeometry(r,t,8,24,arc));
const matC=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),matS=new T.MeshLambertMaterial({vertexColors:true}),matG=new T.MeshBasicMaterial({vertexColors:true});

/* ================= Khuôn mặt ================= */
function face(kind,girl){return M('f'+kind+girl,()=>{
  const c=document.createElement('canvas');c.width=512;c.height=512;const x=c.getContext('2d');x.lineCap='round';
  for(const s of[-1,1]){const ex=256+s*104,ey=262;
    x.fillStyle='rgba(255,112,112,.42)';x.beginPath();x.ellipse(256+s*166,340,40,25,0,0,7);x.fill();
    if(kind==='shut'){x.strokeStyle='#2a1d2e';x.lineWidth=11;x.beginPath();x.arc(ex,ey+8,34,.15*PI,.85*PI);x.stroke()}
    else if(kind==='joy'){x.strokeStyle='#2a1d2e';x.lineWidth=12;x.beginPath();x.arc(ex,ey+22,34,1.15*PI,1.85*PI);x.stroke()}
    else{x.fillStyle='#2a1d2e';x.beginPath();x.ellipse(ex,ey,37,52,0,0,7);x.fill();
      x.fillStyle='#7a4a35';x.beginPath();x.ellipse(ex,ey+20,24,26,0,0,7);x.fill();
      x.fillStyle='#fff';x.beginPath();x.ellipse(ex+11,ey-20,14,17,0,0,7);x.fill();x.beginPath();x.arc(ex-13,ey+22,7,0,7);x.fill()
      if(girl){x.strokeStyle='#2a1d2e';x.lineWidth=9;x.beginPath();x.moveTo(ex+s*32,ey-30);x.lineTo(ex+s*56,ey-48);x.stroke()}}
    x.strokeStyle='#3a2836';x.lineWidth=9;x.beginPath();x.moveTo(ex-24,ey-84);x.quadraticCurveTo(ex,ey-96,ex+24,ey-84);x.stroke()}
  if(kind==='talk'||kind==='joy'){x.fillStyle='#8c2f3c';x.beginPath();x.moveTo(222,338);x.quadraticCurveTo(256,330,290,338);x.quadraticCurveTo(286,396,256,396);x.quadraticCurveTo(226,396,222,338);x.fill();x.fillStyle='#ff8f93';x.beginPath();x.ellipse(256,384,20,10,0,0,7);x.fill()}
  else{x.strokeStyle='#5a2a35';x.lineWidth=9;x.beginPath();x.arc(256,326,28,.15*PI,.85*PI);x.stroke()}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return new T.MeshLambertMaterial({map:t,transparent:true,depthWrite:false})})}
const faceGeo=new T.SphereGeometry(.4235,28,20,PI/2-.86,1.72,PI/2-.72,1.5);

/* ================= TỦ SKIN: thêm skin mới = thêm 1 dòng dữ liệu =================
   id trùng số skin pixel đang có trên web, để sau này nối thẳng vào kho skin của học sinh */
const SK=[
 {id:0,n:'Áo cũ sờn vá',top:'#8f8a72',pants:'#6d5138',shoe:'#4a3526',patch:1},
 {id:1,n:'Khăn len đỏ',top:'#f0644f',pants:'#6b2b3a',scarf:'#c9202f'},
 {id:2,n:'Hoodie đổi màu',top:'hood',pants:'#3a3350',hoodie:1},
 {id:3,n:'Học giả',top:'#4a90d9',pants:'#6b2b3a',cape:['#2f66b0','#f2c14e']},
 {id:4,n:'Nhung đỏ',top:'#a3182f',pants:'#2b1a22',cape:['#8a1226','#f2c14e'],collar:'#fff',crown:'#f2c14e',gem:'#2fa35a'},
 {id:5,n:'Áo choàng sao',top:'#26357f',pants:'#161d44',cape:['#1a2560','#dfe8ff'],crown:'#e3ebff',gem:'#e23b4e',stars:1},
 {id:6,n:'Huyền thoại',top:'#ffd34a',pants:'#8a2038',cape:['#ffe9a0','#f2b92e'],crown:'#ffc52e',gem:'#e23b4e',wings:['#ffd95a','#fff3bd'],halo:'#fff0a0',aura:'#ffd84a'},
 {id:7,n:'Vương miện cầu vồng',top:'#d81f33',pants:'#2b1a22',cape:['#c0162c','#ffd34a'],collar:'#fff',crown:'#ffc52e',gem:'#4ad0ff',halo:'#fff0a0',wings:['#ffd95a','#ff8ae0'],aura:'#ffe27a'},
 {id:8,n:'Thìn · Rồng lửa',top:'#e01f36',pants:'#6b0f1e',shoe:'#f2b92e',belly:'#ffcf5a',horn:'#fff1c8',fan:['#e01f36','#f2b92e'],tail:'cat',tc:'#e01f36',belt:'#f2c14e',aura:'#ff6a3a'},
 {id:9,n:'Hổ vương',top:'#f5902c',pants:'#d9731a',belly:'#fff1d8',ears:'round',ec:['#f5902c','#fff1d8'],tail:'cat',tc:'#f5902c',stripe:'#3a2015'},
 {id:10,n:'Đại bàng vàng',top:'#7a4a22',pants:'#efe6d6',shoe:'#e0a92e',belly:'#fff6e6',fan:['#7a4a22','#fff6e6'],hairc:'#ffffff',beak:1,belt:'#f2c14e',aura:'#9fdcff'},
 {id:11,n:'Quý tộc hoàng gia',top:'#6a28b0',pants:'#efe6f7',cape:['#54208f','#f2c14e'],collar:'#fff',beret:'#2f1458',plume:'#fff',aura:'#b06aff'},
 {id:12,n:'Vũ hội cầu vồng',top:'#ff4f9a',pants:'#3b6cf0',rainbow:1,visor:['#ff3d7f','#35c9ff'],aura:'#ff8ae0'},
 {id:13,n:'Ông già Noel',top:'#d81f33',pants:'#b0162a',shoe:'#231a1e',fur:1,belt:'#231a1e',hat:'santa',hc:'#d81f33',beard:1,sack:1},
 {id:14,n:'Tuần lộc',top:'#8a5a36',pants:'#6a4226',belly:'#f0d9b5',ears:'side',ec:['#8a5a36','#e8bd96'],antler:1,nose:'#ff2d3c',tail:'puff',tc:'#fff1dc',scarf:'#d81f33'},
 {id:15,n:'Người tuyết',top:'#fbfdff',pants:'#dfeaf5',scarf:'#d81f33',hat:'top',carrot:1,buttons:'#26222e'},
 {id:16,n:'Yêu tinh Noel',top:'#1f9350',pants:'#c92036',belt:'#231a1e',hat:'elf',hc:'#1f9350',ears:'elf',collar:'#d81f33'},
 {id:17,n:'Nữ hoàng Tuyết',top:'#a9dcff',pants:'#d9f1ff',cape:['#bfe6ff','#ffffff'],crown:'#d8f4ff',gem:'#58b8ff',tall:1,aura:'#a8e2ff',dress:1},
 {id:18,n:'Tý · Chuột',top:'#a2a4b4',pants:'#7d7f90',belly:'#ece6ea',ears:'big',ec:['#a2a4b4','#ffb6c4'],tail:'thin',tc:'#ffb6c4',whisk:1,nose:'#ff8fa6'},
 {id:19,n:'Sửu · Trâu',top:'#5b4a45',pants:'#41342f',belly:'#f3ece4',horn:'#efe2c4',ears:'side',ec:['#5b4a45','#ffb6c4'],snout:1,bell:1,tail:'thin',tc:'#41342f'},
 {id:20,n:'Mão · Mèo',top:'#f6c08a',pants:'#d99a62',belly:'#fff5e8',ears:'cat',ec:['#f6c08a','#ffb6c4'],tail:'cat',tc:'#f6c08a',whisk:1,nose:'#ff8fa6',bell:1},
 {id:21,n:'Tỵ · Rắn',top:'#2fa34f',pants:'#1f7a3c',belly:'#ffe27a',hairc:'#2fa34f',tail:'cat',tc:'#2fa34f',tongue:1,aura:'#5fe07a'},
 {id:22,n:'Ngọ · Ngựa',top:'#a05a28',pants:'#6d3b1a',belt:'#e0222f',hairc:'#241812',mane:'#241812',ears:'cat',ec:['#a05a28','#ffcfa0'],tail:'cat',tc:'#241812'},
 {id:23,n:'Mùi · Dê',top:'#fbf6ea',pants:'#d9d0bd',ram:'#c8b48a',ears:'side',ec:['#fbf6ea','#ffb6c4'],goatee:1,wool:1,tail:'puff',tc:'#fff'},
 {id:24,n:'Thân · Khỉ',top:'#a8682e',pants:'#7a481d',belly:'#ffe0b0',ears:'round',ec:['#a8682e','#ffd9a8'],band:'#ffc52e',tail:'cat',tc:'#a8682e',scarf:'#d81f33'},
 {id:25,n:'Dậu · Gà trống',top:'#ff5a2e',pants:'#f2b92e',belly:'#ffe9b0',comb:1,beak:1,rtail:1},
 {id:26,n:'Tuất · Chó',top:'#e0a560',pants:'#a8713a',belly:'#fff1d8',ears:'flop',ec:['#8a5429','#8a5429'],tail:'cat',tc:'#e0a560',nose:'#2a1d2e',scarf:'#d81f33'},
 {id:27,n:'Hợi · Heo',top:'#ffb0c2',pants:'#f08aa4',belly:'#ffd9e2',ears:'cat',ec:['#ffb0c2','#f08aa4'],snout:1,tail:'curl',tc:'#f08aa4'},
 {id:28,n:'Vàng khối',top:'#ffc21f',pants:'#c98a00',shoe:'#8a5c00',crown:'#ffd84a',gem:'#ff4a4a',pads:'#ffe27a',belt:'#fff0b0',aura:'#ffd23a'},
 {id:29,n:'Kim cương',top:'#cfefff',pants:'#7fb9ea',crown:'#f2fcff',gem:'#5fd0ff',pads:'#f2fcff',wings:['#cfefff','#ffffff'],tall:1,aura:'#bfefff'},
 {id:30,n:'Cyber Neon',top:'#1a1433',pants:'#120e24',neon:['#22e6ff','#ff2fd0'],visor:['#22e6ff','#ff2fd0'],aura:'#c04aff'},
 {id:31,n:'Hoàng đế',top:'#6a1fb0',pants:'#3a1166',cape:['#5a1a9c','#f2c14e'],collar:'#fff',crown:'#ffc52e',gem:'#4aa3ff',tall:1,belt:'#f2c14e',aura:'#b45aff'},
 {id:32,n:'Ngân hà',top:'#141a4a',pants:'#0c1033',cape:['#181f5c','#b48aff'],crown:'#b48aff',gem:'#35e0ff',stars:1,wings:['#7a5cff','#35c9ff'],aura:'#6a7aff'},
 {id:33,n:'Tím Chói Loá',top:'#b026ff',pants:'#4a1080',cape:['#8a14e0','#ffd34a'],crown:'#ffc52e',gem:'#ff6af0',aura:'#d05aff'},
 {id:34,n:'Thiên thần 4 kỹ năng',top:'#ffffff',pants:'#e8e4f5',dress:1,belt:'#f2c14e',wings:['#ffffff','#ffeec2'],crown:'#ffc52e',gem:'#4aa3ff',halo:'#ffe27a',aura:'#fff2c0'},
 {id:35,n:'Kẻ Hủy Diệt Reading',top:'#b3182c',pants:'#1c1216',cape:['#a01226','#ffc52e'],collar:'#fff',crown:'#ffc52e',gem:'#ff3d3d',tall:1,book:1,aura:'#ff7a3a'},
 {id:36,n:'Chiến Thần Listening',top:'#1f3f9e',pants:'#101a44',cape:['#16b8d8','#8ff0ff'],phones:['#22e6ff','#16306e'],visor:['#7af2ff','#22c0ff'],aura:'#4ad8ff'},
 {id:37,n:'Đồ Tể Writing',top:'#14463a',pants:'#10211d',cape:['#0f6b54','#f2c14e'],crown:'#f2c14e',gem:'#20d0a0',quill:1},
 {id:38,n:'Bậc Thầy Speaking',top:'#d01f3a',pants:'#1c1216',cape:['#b81530','#ffd34a'],collar:'#fff',crown:'#ffd34a',gem:'#ff4a9a',phones:['#ffd34a','#a3182f'],eq:1,aura:'#ff9a4a'},
 {id:39,n:'IELTS Champion',top:'#c0162c',pants:'#fff6e0',cape:['#a8122a','#ffc52e'],collar:'#fff',crown:'#ffc52e',gem:'#4aa3ff',mount:1,aura:'#ffe9a0'},
 {id:40,n:'Heart of Serenity',top:'#ff9ac0',pants:'#ffe3ee',dress:1,belt:'#f2c14e',cape:['#ffd0e2','#f2c14e'],crown:'#ffd98a',gem:'#ff4a90',wings:['#ffc2dc','#ffffff'],halo:'#ffb0d4',aura:'#ff9ac8'},
 {id:41,n:'Trạng Nguyên Nhí',top:'#c98a3e',pants:'#6f8a5c',shoe:'#6b3f22',belt:'#3a6fd0',tn:1,kite:1,aura:'#ffd97a'},
 {id:42,n:'Áo đấu số 7',top:'#e0222f',pants:'#ffffff',shoe:'#1c1c24',num:7,band:'#ffffff',ball:1,aura:'#ff6a5a'},
 {id:43,n:'Học Bá',top:'#ffffff',pants:'#2d4a8f',tie:'#e0222f',pack:'#2f7de0',grad:1,aura:'#ffe27a'},
 {id:44,n:'Áo đấu số 9',top:'#7cc8f5',pants:'#ffffff',shoe:'#1c1c24',num:9,ball:1,aura:'#8fd8ff'}
];
const HOOD=['#4a90d9','#e5634d','#4fa876','#f2a93b','#7f77dd','#d4537e','#44606b','#2f2f36'];
const SKINC=['#ffdcc2','#f6c6a0','#dba077','#a86e4a','#74472f'],HAIRC=['#2b2028','#5b3524','#a8622f','#e8b354','#d4537e','#6b6fd6'],HAIRN=['Ngắn','Búi cao','Hai bím','Dài'];

/* ================= Dựng 1 nhân vật chibi ================= */
function hairGeo(st){return M('h'+st,()=>{ // chỏm tóc: phần trước mặt kéo vào trong đầu
  const g=new T.SphereGeometry(.462,36,26),P=g.attributes.position,v=new T.Vector3();
  for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);const a=Math.atan2(v.x,v.z),f=Math.max(0,Math.cos(a));
    const line=f>.28?.165+.05*Math.cos(a*7+(st?0:.8)):(st===3?-.3:-.16);
    if(v.y<line)v.multiplyScalar(.8);P.setXYZ(i,v.x,v.y,v.z)}
  g.computeVertexNormals();return g})}
function chibi(o){ // o={skin,hood,tone,hair,hc}
  const s=SK.find(k=>k.id===o.skin)||SK[2],top=s.top==='hood'?HOOD[o.hood||0]:s.top,tone=SKINC[o.tone||0],hc=HAIRC[o.hc||0],shoe=s.shoe||'#3a2c3a';
  const root=new T.Group(),bodyG=new T.Group(),head=new T.Group(),P={};root.add(bodyG);
  const B=new Build(),H=new Build(),G=new Build(),HG=new Build();
  // thân
  B.add(rb(.47,.48,.36,.165),top,0,.49,0);
  B.add(rb(.4,.18,.32,.08),s.pants,0,.31,0);
  if(s.dress)B.add(cyl(.2,.36,.36,20),top,0,.36,0);
  if(s.belly)B.add(sph(.17),s.belly,0,.47,.095,0,0,0,1,1.15,.62);
  if(s.hoodie){B.add(tor(.17,.055),top,0,.7,-.02,PI/2);B.add(rb(.24,.12,.05,.024),new T.Color(top).offsetHSL(0,0,-.09),0,.41,.17);for(const k of[-1,1])B.add(cap(.012,.1),'#fff',k*.06,.59,.185)}
  if(s.patch){B.add(box(.1,.09,.02),'#7f9db0',.09,.5,.178,0,0,.2);B.add(box(.09,.08,.02),'#a86f45',-.1,.4,.178,0,0,-.2)}
  if(s.belt){B.add(rb(.49,.075,.38,.03),s.belt,0,.38,0);B.add(box(.1,.085,.02),'#f2c14e',0,.38,.195)}
  if(s.fur){B.add(rb(.49,.07,.38,.03),'#fff',0,.28,0);B.add(box(.075,.36,.02),'#fff',0,.52,.182)}
  if(s.buttons)for(let i=0;i<3;i++)B.add(sph(.025,8,6),s.buttons,0,.38+i*.1,.185);
  if(s.stripe)for(const k of[-1,1])for(let i=0;i<3;i++)B.add(rb(.12,.032,.2,.014),s.stripe,k*.2,.38+i*.1,0);
  if(s.scarf){B.add(tor(.185,.062),s.scarf,0,.7,0,PI/2);B.add(rb(.1,.25,.06,.028),s.scarf,.1,.57,.19,-.1,0,.12)}
  if(s.collar)B.add(tor(.19,.05),s.collar,0,.69,0,PI/2);
  if(s.bell){B.add(tor(.185,.03),'#d81f33',0,.69,0,PI/2);B.add(sph(.045),'#ffc52e',0,.64,.19)}
  if(s.tie){B.add(tor(.18,.04),s.tie,0,.69,0,PI/2);for(const k of[-1,1])B.add(cap(.026,.13),s.tie,k*.045,.58,.195,0,0,k*.3)}
  if(s.pack){B.add(rb(.38,.4,.2,.07),s.pack,0,.5,-.26);B.add(rb(.28,.17,.08,.035),new T.Color(s.pack).offsetHSL(0,0,.12),0,.42,-.36);for(const k of[-1,1])B.add(cap(.028,.28),s.pack,k*.14,.55,.17)}
  if(s.sack){B.add(sph(.25),'#a87443',0,.52,-.36,0,0,0,1,1.1,.85);B.add(sph(.09),'#a87443',0,.82,-.34);B.add(tor(.075,.02),'#f2c14e',0,.76,-.35,PI/2)}
  if(s.pads)for(const k of[-1,1])B.add(sph(.12),s.pads,k*.28,.67,0,0,0,0,1,.75,1);
  if(s.rainbow)['#ff4545','#ff9f2e','#ffe23d','#3fd16b','#36b6ff','#9a5cff'].forEach((c,i)=>{B.add(rb(.485,.045,.375,.02),c,0,.68-i*.05,0);G.add(tor(.78-i*.055,.03,PI),c,0,.62,-.24)});
  if(s.neon){for(const k of[-1,1]){G.add(box(.02,.36,.01),s.neon[0],k*.1,.5,.183);G.add(box(.02,.36,.01),s.neon[1],k*.12,.5,-.183)}G.add(box(.24,.02,.01),s.neon[1],0,.5,.186)}
  if(s.stars)for(const p of[[-.12,.56],[.1,.45],[.13,.62]])G.add(sph(.018,6,5),'#fff',p[0],p[1],.18);
  if(s.quill){B.add(cap(.018,.75),'#f2c14e',.36,.62,-.2,.1,0,-.35);for(let i=0;i<5;i++)B.add(sph(.09,10,8),i%2?'#fff':'#35c49a',.43+i*.045,.8+i*.12,-.2,0,0,-.35,.75,1.2,.3)}
  if(s.num){const w='#fff',bx=(a,b,c,d,r=0)=>{B.add(box(c,d,.02),w,a,b,.186,0,0,r);B.add(box(c,d,.02),w,-a,b,-.186,0,0,-r)};if(s.num===7){bx(0,.6,.17,.04);bx(.02,.49,.045,.23,-.35)}else{bx(0,.62,.15,.04);bx(0,.5,.15,.04);bx(-.06,.56,.04,.13);bx(.06,.49,.04,.27)}}
  if(s.wool)for(let i=0;i<14;i++)B.add(sph(.085,8,6),i%3?top:'#fff',Math.sin(i*2.4)*.21,.36+(i%5)*.08,Math.cos(i*2.4)*.16);
  if(s.rtail)['#1f9350','#ffc52e','#2f6fe0','#e0222f'].forEach((c,i)=>B.add(cap(.05,.3),c,(i-1.5)*.07,.56+(i%2)*.05,-.3,-.75,0,(i-1.5)*-.3));
  if(s.book){B.add(rb(.3,.36,.09,.03),'#ffc52e',.33,.5,.12,0,-.5);G.add(rb(.25,.31,.095,.02),'#fff3c0',.335,.5,.122,0,-.5)}
  if(s.tn){B.add(rb(.2,.24,.1,.03),'#7a4a26',-.3,.42,-.05);B.add(cap(.018,.42),'#5a3318',.0,.54,.18,0,0,.75)}
  if(s.eq)for(const k of[-1,1])for(let i=0;i<5;i++)G.add(rb(.055,.24+Math.abs(2-i)*-.05+.16,.03,.014),i%2?'#ffd34a':'#ff5a7a',k*(.36+i*.09),.66+i*.04,-.26);
  bodyG.add(B.mesh(matC));if(G.p.length)bodyG.add(G.mesh(matG,false,false));
  // áo choàng, cánh, đuôi
  if(s.cape){const g=new T.Group(),C=new Build();C.add(M('cape',()=>new T.CylinderGeometry(.215,.47,.62,20,1,true,PI-1.55,3.1)),s.cape[0],0,-.3,0);
    C.add(M('capeR',()=>new T.TorusGeometry(.465,.026,6,24,3.1)),s.cape[1],0,-.6,0,PI/2,0,-PI+.02);C.add(tor(.2,.045),s.cape[1],0,.01,0,PI/2);
    if(s.stars)for(let i=0;i<14;i++){const a=PI-1.3+i*.2,y=-.14-(i*37%40)/100,r=.23-y*.42;C.add(sph(.017,6,5),'#fff',Math.sin(a)*r,y,Math.cos(a)*r)}
    g.position.y=.7;g.add(C.mesh(matC));bodyG.add(g);P.cape=g}
  if(s.wings){P.wings=[];for(const k of[-1,1]){const g=new T.Group(),W=new Build();for(let i=0;i<5;i++)W.add(sph(.15,12,9),s.wings[i%2],k*(.2+i*.08),.24-i*.1,-.02*i,0,0,k*(-.75+i*.2),2-i*.22,.55,.28);g.position.set(k*.1,.58,-.2);g.add(W.mesh(matC));bodyG.add(g);P.wings.push(g)}}
  if(s.fan){P.wings=P.wings||[];for(const k of[-1,1]){const g=new T.Group(),W=new Build();for(let i=0;i<7;i++){const a=.95-i*.27,L=.86-i*.075;W.add(sph(.5,12,8),s.fan[i%2&&1],k*Math.cos(a)*L*.52,Math.sin(a)*L*.52,-.012*i,0,0,k*(a),L,.17,.09)}W.add(cap(.045,.72),s.fan[1],k*.25,.33,.03,0,0,-k*.62);g.position.set(k*.1,.6,-.2);g.add(W.mesh(matC));bodyG.add(g);P.wings.push(g)}}
  if(s.kite){const g=new T.Group(),K=new Build();K.add(box(.42,.42,.02),'#ff5a4a',0,0,0,0,0,PI/4);K.add(box(.2,.2,.025),'#ffd34a',0,0,0,0,0,PI/4);for(let i=0;i<4;i++)K.add(M('kt',()=>new T.ConeGeometry(.05,.1,3)),['#4a90d9','#ffd34a','#4fa876','#ff8a72'][i],0,-.38-i*.12,0);g.add(K.mesh(matC,false));bodyG.add(g);P.kite=g}
  if(s.ball){const g=new T.Group(),K=new Build();K.add(sph(.13),'#fff');for(const p of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]])K.add(sph(.05,8,6),'#22222c',p[0]*.095,p[1]*.095,p[2]*.095);g.add(K.mesh(matS));root.add(g);P.ball=g}
  if(s.mount){const g=new T.Group(),K=new Build(),w='#fff6e4',go='#f2b92e';K.add(rb(.62,.56,1.15,.24),w,0,.62,0);K.add(rb(.66,.14,.6,.06),'#b3182c',0,.86,-.05);K.add(rb(.68,.05,.62,.02),go,0,.8,-.05);for(let i=0;i<14;i++){const a=i/14*PI*2;K.add(sph(.17,9,7),i%2?go:'#ffe6a0',Math.sin(a)*.3,.98+Math.cos(a)*.3,.6)}K.add(sph(.33),w,0,.98,.74);K.add(rb(.24,.18,.16,.07),'#fff',0,.88,1.04);K.add(sph(.05),'#e2607a',0,.95,1.12);for(const k of[-1,1]){K.add(sph(.045),'#2a1d2e',k*.13,1.04,1.02);K.add(sph(.09),go,k*.24,1.28,.66);for(let i=0;i<5;i++)K.add(sph(.15,10,8),i%2?'#ffe6a0':'#fff',k*(.36+i*.12),.95+i*.09,-.15-i*.05,0,0,k*(.7-i*.1),1.9-i*.2,.5,.3)}for(let i=0;i<6;i++)K.add(sph(.05+(i===5)*.07,8,6),i===5?go:w,0,.75+i*.08,-.6-i*.05);g.add(K.mesh(matC));P.ml=[];for(const k of[-1,1])for(const f of[-1,1]){const l=new T.Group(),b=new Build();b.add(cap(.1,.28),w,0,-.16,0);b.add(rb(.22,.12,.26,.05),go,0,-.36,.03);l.position.set(k*.2,.42,f*.38);l.add(b.mesh(matC));g.add(l);P.ml.push(l)}root.add(g);P.mount=g}
  if(s.tail){const g=new T.Group(),t=new Build(),c=s.tc;
    if(s.tail==='cat')for(let i=0;i<8;i++)t.add(sph(.058,10,8),s.stripe&&i%2?s.stripe:c,Math.sin(i*.35)*.09,i*.055,-.05-Math.sin(i*.42)*.15);
    if(s.tail==='thin')for(let i=0;i<12;i++)t.add(sph(.028,8,6),c,Math.sin(i*.5)*.1,-.05+i*.016,-.04-i*.034);
    if(s.tail==='puff')t.add(sph(.095),c,0,.02,-.05);
    if(s.tail==='curl')t.add(tor(.055,.022,PI*1.7),c,0,.06,-.07,0,PI/2);
    g.position.set(0,.33,-.17);g.add(t.mesh(matC));bodyG.add(g);P.tail=g}
  // tay chân
  const limb=(x,y,f)=>{const g=new T.Group(),b=new Build();f(b);g.position.set(x,y,0);g.add(b.mesh(matC));bodyG.add(g);return g};
  const arm=k=>limb(k*.255,.645,b=>{b.add(cap(.078,.15),top,k*.03,-.11,0,0,0,k*.16);if(s.fur)b.add(sph(.088),'#fff',k*.052,-.21,0,0,0,0,1,.5,1);if(s.neon)b.add(cyl(.086,.086,.025),s.neon[0],k*.05,-.19,0);b.add(sph(.078),s.id===15?'#d81f33':tone,k*.06,-.265,0)});
  const leg=k=>limb(k*.112,.29,b=>{b.add(cap(.09,.1),s.pants,0,-.1,0);b.add(rb(.17,.12,.25,.055),shoe,0,-.23,.035)});
  P.aL=arm(1);P.aR=arm(-1);P.lL=leg(1);P.lR=leg(-1);
  // đầu
  head.position.y=.69;const y=.38;H.add(sph(.42,32,24),tone,0,y,0,0,0,0,1.06,.96,1);
  for(const k of[-1,1])H.add(sph(.075),tone,k*.435,y-.04,0,0,0,0,.6,1,1);
  H.add(hairGeo(o.hair||0),s.hairc||hc,0,y,0,0,0,0,1.05,.98,1.02);
  if(o.hair===1){H.add(sph(.17),hc,0,y+.5,-.04);H.add(tor(.09,.03),'#ff6b57',0,y+.41,-.03,PI/2)}
  if(o.hair===2)for(const k of[-1,1]){H.add(sph(.05),'#ffc53d',k*.46,y+.06,-.12);H.add(sph(.13),hc,k*.54,y-.07,-.13,0,0,k*.25,.85,1.35,.85)}
  if(o.hair===3)H.add(rb(.78,.62,.24,.12),hc,0,y-.2,-.28);
  if(o.hair===0)H.add(M('ah',()=>new T.ConeGeometry(.05,.17,8)),hc,.03,y+.5,0,0,0,-.5);
  const tp=y+.36;
  if(s.crown){const n=s.tall?9:7;H.add(cyl(.225,.215,.085,20),s.crown,0,tp+.05,0);for(let i=0;i<n;i++){const a=i/n*PI*2,h=s.tall?(i%2?.17:.3):.14;H.add(M('cn'+h,()=>new T.ConeGeometry(.052,h,6)),s.crown,Math.sin(a)*.195,tp+.08+h/2,Math.cos(a)*.195);H.add(sph(.022,8,6),s.gem,Math.sin(a)*.222,tp+.05,Math.cos(a)*.222)}}
  if(s.halo)HG.add(tor(.25,.026),s.halo,0,tp+.42,0,PI/2);
  if(s.hat==='santa'||s.hat==='elf'){const e=s.hat==='elf';H.add(tor(.375,.075),e?'#d81f33':'#fff',0,y+.23,0,PI/2);H.add(M('hd',()=>new T.SphereGeometry(.4,24,12,0,PI*2,0,PI/2)),s.hc,0,y+.23,0,0,0,0,1,.85,1);
    for(let i=0;i<5;i++)H.add(sph(.2-i*.03,12,9),s.hc,i*i*.018,y+.5+(e?i*.095:i*.06-i*i*.012),-.03-i*.02);H.add(sph(e?.055:.085),e?'#ffc52e':'#fff',.36,y+(e?.96:.6),-.12)}
  if(s.hat==='top'){H.add(cyl(.4,.4,.045,24),'#26222e',0,tp+.02,0);H.add(cyl(.25,.27,.3,24),'#26222e',0,tp+.18,0);H.add(cyl(.275,.28,.07,24),'#d81f33',0,tp+.08,0)}
  if(s.grad){H.add(cyl(.29,.31,.13,20),'#26304f',0,tp+.05,0);H.add(box(.68,.035,.68),'#26304f',0,tp+.13,0,0,PI/4);H.add(cap(.012,.2),'#f2c14e',.34,tp+.04,.1);H.add(sph(.035,8,6),'#f2c14e',.34,tp-.08,.1)}
  if(s.antler)for(const k of[-1,1]){H.add(cap(.032,.24),'#5b3a22',k*.2,tp+.16,0,0,0,-k*.35);H.add(cap(.027,.13),'#5b3a22',k*.31,tp+.22,0,0,0,-k*1.1);H.add(cap(.025,.1),'#5b3a22',k*.2,tp+.33,0,0,0,k*.4)}
  if(s.ears)for(const k of[-1,1]){const[c1,c2]=s.ec||[tone,tone],e=s.ears;
    if(e==='cat'){H.add(M('ec',()=>new T.ConeGeometry(.15,.27,4)),c1,k*.25,y+.44,0,0,PI/4,-k*.32,1,1,.7);H.add(M('ec2',()=>new T.ConeGeometry(.09,.17,4)),c2,k*.25,y+.43,.055,0,PI/4,-k*.32,1,1,.7)}
    if(e==='round'||e==='big'){const r=e==='big'?.2:.14;H.add(sph(r),c1,k*(e==='big'?.36:.3),y+.38,0,0,0,0,1,1,.45);H.add(sph(r*.65),c2,k*(e==='big'?.365:.305),y+.38,.05,0,0,0,1,1,.4)}
    if(e==='flop')H.add(sph(.14),c1,k*.45,y+.1,0,0,0,k*.25,.6,1.7,.9);
    if(e==='side')H.add(sph(.11),c1,k*.5,y+.14,0,0,0,k*.35,1.5,.65,.6);
    if(e==='elf')H.add(M('ee',()=>new T.ConeGeometry(.08,.3,10)),tone,k*.55,y+.02,0,0,0,-k*1.25,1,1,.55)}
  const fz=.42;
  if(s.horn)for(const k of[-1,1])for(let i=0;i<6;i++)H.add(sph(.075-i*.009,10,8),s.horn,k*(.26+Math.sin(i*.42)*.15),y+.36+i*.075,-.02-i*.012);
  if(s.ram)for(const k of[-1,1]){H.add(tor(.14,.06,PI*1.6),s.ram,k*.43,y+.16,-.03,0,PI/2,0);H.add(tor(.055,.045,PI*1.5),s.ram,k*.48,y+.14,.02,0,PI/2,1)}
  if(s.goatee)H.add(M('gt',()=>new T.ConeGeometry(.07,.22,10)),'#fff',0,y-.42,.3,PI);
  if(s.beak)H.add(M('bk',()=>new T.ConeGeometry(.075,.17,10)),'#ffb02e',0,y-.08,fz+.05,PI/2);
  if(s.comb)for(let i=0;i<4;i++)H.add(sph(.1-Math.abs(i-1.2)*.012),'#e0222f',0,tp+.08+(i===1||i===2?.05:0),.16-i*.12,0,0,0,.6,1.25,1);
  if(s.tongue){H.add(rb(.035,.13,.02,.009),'#e0222f',0,y-.24,fz-.03,-.3)}
  if(s.mane)for(let i=0;i<7;i++)H.add(sph(.12,10,8),s.mane,0,y+.5-i*.13,-.12-Math.sin(i*.45)*.32,0,0,0,.7,1,1);
  if(s.band)H.add(tor(.432,.035),s.band,0,y+.17,0,PI/2,0,0,1.02,1,1.3);
  if(s.beret){H.add(cyl(.46,.42,.13,24),s.beret,0,tp-.02,0,-.12);H.add(tor(.43,.03),'#f2c14e',0,tp-.07,0,PI/2-.12)}
  if(s.plume)for(let i=0;i<5;i++)H.add(sph(.08-i*.008,10,8),i===4?'#5fd0ff':s.plume,.3+i*.035,tp+.1+i*.11,-.05,0,0,-.35,.6,1.2,.35);
  if(s.phones){H.add(tor(.47,.04,PI),s.phones[1],0,y+.02,0);for(const k of[-1,1]){H.add(cyl(.15,.15,.11,18),s.phones[1],k*.48,y-.02,0,0,0,PI/2);HG.add(tor(.11,.025),s.phones[0],k*.545,y-.02,0,0,PI/2)}}
  if(o.xm&&!s.crown&&!s.hat&&!s.ears&&!s.grad&&!s.beret&&!s.comb&&!s.horn&&!s.phones){H.add(tor(.375,.07),'#fff',0,y+.25,0,PI/2);for(let i=0;i<5;i++)H.add(sph(.37-i*.07,14,10),'#d81f33',i*i*.02,y+.3+i*.1-i*i*.012,-.02*i);H.add(sph(.08),'#fff',.37,y+.5,-.1)}
  if(s.nose)H.add(sph(s.nose==='#ff2d3c'?.062:.04),s.nose,0,y-.07,fz);
  if(s.snout){H.add(rb(.19,.13,.1,.05),'#ff8fa6',0,y-.09,fz);for(const k of[-1,1])H.add(sph(.02,8,6),'#a83c56',k*.04,y-.09,fz+.05)}
  if(s.carrot)H.add(M('ca',()=>new T.ConeGeometry(.05,.26,10)),'#ff8a1f',0,y-.07,fz+.1,PI/2);
  if(s.whisk)for(const k of[-1,1])for(const j of[-1,1])H.add(cap(.006,.17),'#fff',k*.3,y-.1+j*.03,.36,0,k*.5,PI/2+k*j*.14);
  if(s.beard){H.add(sph(.25),'#fff',0,y-.29,.23,0,0,0,1.15,.85,.75);for(const k of[-1,1]){H.add(sph(.09),'#fff',k*.085,y-.115,.4,0,0,k*-.35,1.25,.6,.6);H.add(sph(.12),'#fff',k*.31,y-.2,.24)}}
  if(s.visor){HG.add(rb(.34,.15,.06,.03),s.visor[0],.18,y+.02,.385,0,.42);HG.add(rb(.34,.15,.06,.03),s.visor[1],-.18,y+.02,.385,0,-.42)}
  head.add(H.mesh(matC));if(HG.p.length)head.add(HG.mesh(matG,false,false));
  const girl=(o.hair||0)>0,fm=new T.Mesh(faceGeo,face('open',girl));fm.position.y=y;fm.scale.set(1.06,.96,1);fm.renderOrder=2;head.add(fm);
  bodyG.add(head);
  if(s.aura){const a=new T.Sprite(M('au'+s.aura,()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,8,64,64,64);g.addColorStop(0,s.aura+'cc');g.addColorStop(1,s.aura+'00');x.fillStyle=g;x.fillRect(0,0,128,128);return new T.SpriteMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false,opacity:.6})}));a.scale.set(2.5,2.6,1);a.position.y=.8;a.renderOrder=-1;root.add(a);P.aura=a}
  return{root,bodyG,head,fm,P,girl,s,top:(s.crown||s.hat||s.antler||s.grad||s.horn||s.plume||o.xm?1.95:1.65)+(s.mount?.62:0)}}

/* ================= Cảnh ================= */
const cv=$('gl'),R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
const mob=matchMedia('(pointer:coarse)').matches,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let qual=calm?.35:mob?.7:1,pr=Math.min(devicePixelRatio||1,mob?1.6:2);R.setPixelRatio(pr);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const S=new T.Scene();S.background=new T.Color('#24345c');const cam=new T.PerspectiveCamera(50,1,.1,80);
S.add(new T.HemisphereLight('#e6ecff','#ffd2a0',2.15));
const sun=new T.DirectionalLight('#ffdca8',1.55);sun.position.set(6,12,7);sun.castShadow=true;sun.shadow.mapSize.set(mob?1024:2048,mob?1024:2048);Object.assign(sun.shadow.camera,{left:-13,right:13,top:13,bottom:-12,near:1,far:34});sun.shadow.bias=-.0008;sun.shadow.normalBias=.03;S.add(sun);
const X=10,ZF=-7,ZB=9,ZC=1,ZL=16,HT=4.8,solid=[];const block=(x,z,w,d)=>solid.push([x-w/2,x+w/2,z-d/2,z+d/2]);
const plane=(tex,w,h,x,y,z,ry,basic)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),basic?new T.MeshBasicMaterial({map:tex}):new T.MeshLambertMaterial({map:tex}));m.position.set(x,y,z);m.rotation.y=ry||0;S.add(m);return m};
const canvasTex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');f(x,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.ctx=x;return t};
const seats=[];for(const z of[-2.6,.1,2.8])for(const x of [-4.8,-1.6,1.6,4.8])seats.push([x,z]);
/* mọi chỗ ngồi: 12 bàn học, 4 ghế tự học, 2 chỗ trên xe tuần lộc */
const SE=seats.map(s=>({x:s[0],z:s[1]+.8,ry:PI,k:'desk'})).concat([[5.7,5.5,0],[7.3,5.5,0],[5.7,7.1,PI],[7.3,7.1,PI]].map(s=>({x:s[0],z:s[1],ry:s[2],k:'study'})),[[7.95,2.1],[8.65,2.1]].map(s=>({x:s[0],z:s[1],ry:PI,k:'sleigh',y:.22})));
const DOORS=[{x:-4.6,n:'Rạp phim',v:'Movies',c:'#ff8a72'},{x:-1.6,n:'Quán cà phê',v:'Café',c:'#ffc94f'},{x:1.4,n:'Sân bay',v:'Airport',c:'#7cc6f2'}];
const anim=[];let honorTex,snowTex,podZ=[-.2,1.05,-1.45],podH=[.8,.55,.36];

function buildRoom(){
  const A=new Build(),D=new Build(),L=new Build(),X2=X*2;
  const wall='#ffedcf',low='#c8434a',trim='#ffffff',wood='#d99a5b',wood2='#b9763d',GR=['#2f9a5a','#37ad68','#257f49'];
  const fl=canvasTex(512,512,(x)=>{for(let r=0;r<8;r++)for(let c=-1;c<3;c++){x.fillStyle=['#e2ae70','#dca263','#e8b67a','#d89b5c'][(r*3+c*5+8)%4];x.fillRect(c*256+(r%2)*128,r*64,256,64);x.fillStyle='#a56d3855';x.fillRect(c*256+(r%2)*128,r*64,256,3);x.fillRect(c*256+(r%2)*128,r*64,3,64)}});
  fl.wrapS=fl.wrapT=T.RepeatWrapping;fl.repeat.set(6,5);const f=plane(fl,X2,ZL,0,0,ZC);f.rotation.x=-PI/2;f.receiveShadow=true;
  for(const z of[ZF-.1,ZB+.1]){A.add(box(X2+.4,HT-1.1,.2),wall,0,1.1+(HT-1.1)/2,z);A.add(box(X2+.4,1.1,.2),low,0,.55,z)}
  for(const s of[-1,1]){A.add(box(.2,HT-1.1,ZL),wall,s*(X+.1),1.1+(HT-1.1)/2,ZC);A.add(box(.2,1.1,ZL),low,s*(X+.1),.55,ZC);A.add(box(.06,.08,ZL),trim,s*(X-.03),1.12,ZC);A.add(box(.07,.16,ZL),trim,s*(X-.03),.08,ZC)}
  for(const z of[ZF+.03,ZB-.03]){A.add(box(X2,.08,.06),trim,0,1.12,z);A.add(box(X2,.16,.07),trim,0,.08,z)}
  A.add(box(X2,.1,ZL),'#fff4e2',0,HT+.05,ZC);for(let i=-2;i<=2;i++)A.add(box(X2,.18,.22),wood,0,HT-.1,ZC+i*3.2);
  for(const x of[-5,0,5])for(const z of[-1.4,2,6]){A.add(cyl(.02,.02,.5,6),'#555',x,HT-.4,z);A.add(cyl(.12,.42,.22,20),'#c8303a',x,HT-.72,z);L.add(sph(.17),'#fff3c4',x,HT-.82,z)}
  A.add(box(12,.18,2.5),wood2,0,.09,ZF+1.25);A.add(box(12,.03,2.5),'#e8b97e',0,.185,ZF+1.25);
  // bảng
  D.add(rb(8.1,3.05,.16,.06),wood,-.9,2.42,ZF+.08);D.add(box(7.4,.07,.22),wood2,-.9,.98,ZF+.22);['#fff','#ffd23a','#ff8f93','#8fd6ff'].forEach((c,i)=>D.add(cap(.025,.1),c,-3+i*.3,1.04,ZF+.24,0,0,PI/2));D.add(rb(.32,.1,.14,.03),'#4a6fb0',1.4,1.06,ZF+.24);block(-.9,ZF+.1,8,.4);
  for(let i=0;i<26;i++)D.add(sph(.17,9,7),'#fff',-4.9+i*.32,3.98+Math.sin(i*1.7)*.035,ZF+.12,0,0,0,1.3,.6,.8);
  // vòng lá thông: dùng cho cửa, bảng, tường
  const wreath=(x,y,z,r,ry)=>{const c=Math.cos(ry),s=Math.sin(ry);for(let i=0;i<18;i++){const a=i/18*PI*2,u=Math.cos(a)*r;D.add(sph(r*.28,8,6),GR[i%3],x+u*c,y+Math.sin(a)*r,z-u*s);if(i%3===0)D.add(sph(r*.12,8,6),i%2?'#ffc52e':'#e0222f',x+u*c+s*r*.24,y+Math.sin(a)*r,z-u*s+c*r*.24)}for(const k of[-1,1])D.add(sph(r*.24,10,8),'#e0222f',x+k*r*.26*c+s*r*.22,y-r,z-k*r*.26*s+c*r*.22,0,0,k*.4,1.25,.75,.6)};
  const garland=(x0,z0,x1,z1,y,n,sag,ox,oz)=>{const N=n*9;for(let i=0;i<=N;i++){const t=i/N,yy=y-Math.abs(Math.sin(t*n*PI))*sag,x=x0+(x1-x0)*t+ox,z=z0+(z1-z0)*t+oz;D.add(sph(.105,7,5),GR[i%3],x,yy,z,0,0,0,1,.85,1);if(i%2===0)bulbs[(i/2)%4].push(x+ox*.5,yy-.03,z+oz*.5)}};
  garland(-X,ZF,X,ZF,4.6,8,.34,0,.13);garland(-X,ZB,X,ZB,4.6,8,.34,0,-.13);garland(-X,ZF,-X,ZB,4.6,6,.34,.13,0);garland(X,ZF,X,ZB,4.6,6,.34,-.13,0);
  // bàn thầy
  D.add(rb(2.1,.1,.95,.045),'#f0c890',4.9,1,-4.95);D.add(rb(1.9,.8,.1,.045),wood,4.9,.6,-4.58);for(const k of[-1,1])D.add(rb(.12,.8,.8,.045),wood,4.9+k*.9,.6,-4.95);block(4.9,-4.95,2.1,.95);
  D.add(rb(.4,.07,.3,.03),'#e5634d',4.35,1.09,-4.95,0,.2);D.add(rb(.38,.07,.28,.03),'#4a90d9',4.35,1.16,-4.95,0,-.1);D.add(sph(.11),'#e2303c',5.5,1.16,-4.8);D.add(cyl(.13,.11,.14),'#fff',5.1,1.12,-5.05);D.add(cyl(.11,.11,.02),'#7a4426',5.1,1.19,-5.05);
  // bàn ghế
  const cc=['#e8505a','#ffc94f','#3fa86a','#7cc6f2'];
  seats.forEach((s,i)=>{const[x,z]=s,c=cc[i%4];
    D.add(rb(1.35,.08,.72,.036),'#f6d5a3',x,.74,z);D.add(rb(1.2,.16,.56,.04),'#eabf86',x,.63,z);for(const a of[-1,1])for(const b of[-1,1])D.add(cyl(.035,.03,.62,8),'#fff',x+a*.56,.31,z+b*.26);
    D.add(rb(.62,.08,.58,.036),c,x,.4,z+.82);D.add(rb(.62,.46,.08,.036),c,x,.78,z+1.12);for(const a of[-1,1])for(const b of[-1,1])D.add(cyl(.03,.026,.38,8),'#fff',x+a*.24,.19,z+.82+b*.22);
    if(i%3!==1){D.add(rb(.3,.035,.38,.015),cc[(i+1)%4],x-.32,.8,z,0,.15);D.add(rb(.28,.02,.36,.009),'#fff',x-.32,.825,z,0,.15)}else gift(x+.35,.78,z-.05,.2,cc[(i+2)%4],'#fff');
    block(x,z+.1,1.35,.9);block(x,z+1.05,.6,.3)});
  function gift(x,y,z,w,c,r){D.add(rb(w,w*.8,w,w*.08),c,x,y+w*.4,z);D.add(box(w*.18,w*.83,w*1.02),r,x,y+w*.41,z);D.add(box(w*1.02,w*.83,w*.18),r,x,y+w*.41,z);for(const k of[-1,1])D.add(sph(w*.17,8,6),r,x+k*w*.15,y+w*.88,z,0,0,k*.5,1.3,.8,.7)}
  function cane(x,z,h,y=0){for(let i=0;i<10;i++)D.add(cyl(.065,.065,h/10,10),i%2?'#fff':'#e0222f',x,y+h/20+i*h/10,z);for(let i=0;i<9;i++){const a=PI-i/8*PI;D.add(sph(.075,8,6),i%2?'#fff':'#e0222f',x+.2+Math.cos(a)*.2,y+h+Math.sin(a)*.2,z)}}
  for(const k of[-1,1])cane(k*6.4-(k<0?0:.4),ZF+2.6,1.5);
  // cửa sổ đêm tuyết
  const sky=canvasTex(256,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#16224f');g.addColorStop(.7,'#3d5a9c');g.addColorStop(1,'#7f9fd0');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#fff';for(let i=0;i<34;i++)x.fillRect((i*67)%w,(i*43)%150,2,2);x.fillStyle='#fff6cf';x.beginPath();x.arc(196,52,22,0,7);x.fill();x.fillStyle='#dfeaf8';x.beginPath();x.ellipse(60,262,150,70,0,0,7);x.fill();x.fillStyle='#f6faff';x.beginPath();x.ellipse(210,268,130,62,0,0,7);x.fill();for(const[a,b,s]of[[40,205,1],[78,212,.7],[180,216,.9],[222,212,.65]]){x.fillStyle='#23543f';for(let i=0;i<3;i++){x.beginPath();x.moveTo(a,b-(58-i*14)*s);x.lineTo(a-(12+i*6)*s,b-(26-i*13)*s);x.lineTo(a+(12+i*6)*s,b-(26-i*13)*s);x.fill()}x.fillStyle='#fff';x.beginPath();x.moveTo(a,b-58*s);x.lineTo(a-7*s,b-40*s);x.lineTo(a+7*s,b-40*s);x.fill()}});
  snowTex=canvasTex(256,256,(x)=>{x.fillStyle='#fff';for(let i=0;i<44;i++){x.globalAlpha=.5+(i%5)*.1;x.beginPath();x.arc((i*97)%256,(i*151)%256,1.6+(i%4)*.9,0,7);x.fill()}});snowTex.wrapS=snowTex.wrapT=T.RepeatWrapping;
  for(const z of[-4.6,-1,3,6.6]){plane(sky,2.5,2,X-.02,2.55,z,-PI/2,1);const sn=plane(snowTex,2.5,2,X-.035,2.55,z,-PI/2,1);sn.material.transparent=true;for(const k of[-1,0,1])D.add(box(.12,2.15,.1),'#fff',X-.05,2.55,z+k*1.25);for(const k of[-1,0,1])D.add(box(.12,.1,2.6),'#fff',X-.05,2.55+k*1.03,z);D.add(box(.35,.08,2.8),'#fff',X-.15,1.48,z);
    for(let i=0;i<10;i++)D.add(sph(.15,8,6),'#fff',X-.13,1.55,z-1.2+i*.27,0,0,0,.8,.55,1.1);for(const k of[-1,1])D.add(rb(.12,2.35,.42,.055),'#c8303a',X-.16,2.5,z+k*1.5);D.add(cyl(.035,.035,3.7,8),'#e0a92e',X-.16,3.75,z,PI/2);wreath(X-.14,2.6,z,.34,-PI/2)}
  // cửa vào
  D.add(rb(.14,2.75,1.75,.05),'#fff',-X+.02,1.37,5.4);D.add(rb(.1,2.55,1.5,.04),'#c8303a',-X+.09,1.29,5.4);D.add(sph(.07),'#ffc53d',-X+.2,1.2,5.95);D.add(rb(1.5,.03,1.7,.014),'#2f9a5a',-X+.95,.015,5.4);wreath(-X+.18,1.95,5.4,.36,PI/2);
  // tủ đồ + tất Noel
  for(let i=0;i<4;i++){const z=-6+i*1.12;D.add(rb(.5,1.05,1.08,.04),cc[i%4],-X+.27,.53,z);D.add(rb(.05,.9,.92,.02),'#fff',-X+.53,.53,z);D.add(sph(.04),'#ffc53d',-X+.57,.55,z+.32);D.add(rb(.12,.4,.2,.05),'#d81f33',-X+.14,2.1,z);D.add(rb(.12,.17,.36,.06),'#d81f33',-X+.14,1.95,z+.1);D.add(rb(.15,.13,.25,.05),'#fff',-X+.14,2.32,z)}block(-X+.27,-4.3,.55,4.5);D.add(box(.06,.05,4.2),wood2,-X+.08,2.42,-4.3);
  // góc tự học: thảm, bàn dài, đèn, kệ sách
  D.add(cyl(2.35,2.35,.025,40),'#2f7d56',6.5,.013,6.3);D.add(cyl(2.1,2.1,.03,40),'#fff0d2',6.5,.016,6.3);D.add(cyl(1.95,1.95,.035,40),'#c8434a',6.5,.018,6.3);
  D.add(rb(3.1,.09,.95,.04),'#c98a4c',6.5,.74,6.3);for(const a of[-1,1])for(const b of[-1,1])D.add(cyl(.05,.045,.7,10),wood2,6.5+a*1.35,.35,6.3+b*.34);block(6.5,6.3,3.1,.95);
  for(const s of SE.slice(12,16)){D.add(cyl(.32,.3,.1,20),'#2f9a5a',s.x,.39,s.z);D.add(cyl(.04,.05,.34,8),wood2,s.x,.18,s.z);D.add(cyl(.22,.24,.03,16),wood2,s.x,.03,s.z);D.add(rb(.34,.02,.26,.009),'#fff',s.x,.8,s.z<6.3?6.05:6.55)}
  for(const k of[-1,1]){D.add(cyl(.11,.13,.04,16),'#e0a92e',6.5+k*.75,.8,6.3);D.add(cyl(.02,.02,.36,8),'#e0a92e',6.5+k*.75,.98,6.3);D.add(cyl(.09,.2,.18,18),'#2f9a5a',6.5+k*.75,1.2,6.3);L.add(sph(.08,10,8),'#fff0b0',6.5+k*.75,1.12,6.3)}
  const bx=6.5;D.add(rb(5,2.3,.5,.05),wood2,bx,1.15,ZB-.27);for(let r=0;r<3;r++){D.add(box(4.8,.62,.1),'#8a5429',bx,.45+r*.7,ZB-.5);let x=bx-2.35,i=r*3;while(x<bx+2.25){const w=.07+(i*7%5)*.014,h=.38+(i*5%4)*.05;D.add(rb(w,h,.2,.014,3),['#ff6b57','#ffc53d','#4a90d9','#4fa876','#7f77dd','#fff'][i%6],x+w/2,.17+r*.7+h/2,ZB-.52);x+=w+.012;i++}D.add(box(4.9,.05,.42),wood,bx,.15+r*.7,ZB-.4)}block(bx,ZB-.3,5,.6);for(let i=0;i<9;i++)D.add(sph(.2,8,6),'#fff',bx-2.2+i*.55,2.32,ZB-.3,0,0,0,1.6,.45,1);
  // cây thông lớn
  const tx=-7.7,tz=7.2;D.add(cyl(.2,.26,.7,12),'#7a4a26',tx,.35,tz);for(let i=0;i<5;i++){const r=1.55-i*.28,y=1.05+i*.62;D.add(M('tc'+i,()=>new T.ConeGeometry(r,1.05,22)),GR[i%2],tx,y,tz);D.add(M('ts'+i,()=>new T.ConeGeometry(r*.5,.5,22)),'#fff',tx,y+.29,tz);const n=13-i*2;for(let j=0;j<n;j++){const a=j/n*PI*2+i;D.add(sph(.085,10,8),['#e0222f','#ffc52e','#4a90d9','#fff','#d05aff'][(i+j)%5],tx+Math.sin(a)*r*.93,y-.45,tz+Math.cos(a)*r*.93);bulbs[(i+j)%4].push(tx+Math.sin(a+.22)*r*.78,y-.28,tz+Math.cos(a+.22)*r*.78)}}
  const star=new T.Shape();for(let i=0;i<10;i++){const r=i%2?.17:.4,a=i/10*PI*2+PI/2;star[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}const sg=new T.Mesh(new T.ExtrudeGeometry(star,{depth:.1,bevelSize:.03,bevelThickness:.03,bevelSegments:2}),new T.MeshBasicMaterial({color:'#ffd62e'}));sg.position.set(tx,4.2,tz);S.add(sg);anim.push(t=>sg.rotation.y=t*.8);
  const gl=new T.Sprite(new T.SpriteMaterial({map:rayTex(),color:'#ffd84a',transparent:true,depthWrite:false,blending:T.AdditiveBlending}));gl.scale.set(2.4,2.4,1);gl.position.copy(sg.position);S.add(gl);anim.push(t=>{gl.material.rotation=t*.3;gl.material.opacity=.7+Math.sin(t*3)*.25});block(tx,tz,2.1,2.1);
  [[-6.4,8.2,.55,'#e0222f','#ffc52e'],[-5.9,7.6,.4,'#2f9a5a','#fff'],[-9.2,5.95+.1,.0001,'#fff','#fff'],[-6.2,6.7,.45,'#4a90d9','#fff'],[-8.9,8.4,.6,'#ffc94f','#e0222f'],[-7.2,5.7,.42,'#d05aff','#ffe27a'],[-8.5,5.85+.6,.3,'#fff','#e0222f']].forEach(g=>g[2]>.1&&gift(g[0],0,g[1],g[2],g[3],g[4]));
  // xe trượt + 2 tuần lộc
  const sx=8.3,sz=2.2;D.add(rb(1.5,.5,1.5,.14),'#d0202f',sx,.55,sz+.1);D.add(rb(1.56,.09,1.56,.04),'#ffc52e',sx,.8,sz+.1);D.add(rb(1.5,.85,.2,.09),'#d0202f',sx,.95,sz+.85);D.add(rb(1.2,.14,.6,.06),'#fff3dd',sx,.44+.14,sz);for(const k of[-1,1]){D.add(rb(.08,.08,2.3,.035),'#ffc52e',sx+k*.62,.1,sz);for(const q of[-.5,.6])D.add(cyl(.03,.03,.3,8),'#ffc52e',sx+k*.62,.24,sz+q);for(let i=0;i<7;i++)D.add(sph(.05,8,6),'#ffc52e',sx+k*.62,.1+Math.sin(i*.4)*.32,sz-1.15-Math.sin(i*.45)*.2)}gift(sx,.85,sz+1.35,.5,'#2f9a5a','#ffc52e');gift(sx+.45,.85,sz+1.3,.35,'#4a90d9','#fff');gift(sx-.5,.85,sz+1.3,.38,'#ffc94f','#e0222f');block(sx,sz+.2,1.6,1.9);
  for(const[k,red]of[[-.42,1],[.42,0]]){const g=new T.Group(),b=new Build(),h=new T.Group(),q=new Build(),br=red?'#a9693a':'#8f5730';b.add(rb(.42,.42,.85,.18),br,0,.78,0);b.add(sph(.15),'#f6e3c4',0,.86,.45);b.add(sph(.2),'#f6e3c4',0,.68,-.12,0,0,0,.9,.8,1.4);for(const u of[-1,1])for(const v of[-1,1]){b.add(cap(.055,.36),br,u*.14,.3,v*.27);b.add(cyl(.065,.07,.09,10),'#3a2418',u*.14,.05,v*.27)}b.add(tor(.24,.035),'#d81f33',0,.95,-.32,PI/2-.5);b.add(sph(.05),'#ffc52e',0,.78,-.5);g.add(b.mesh(matS));
    q.add(cap(.11,.25),br,0,.12,.06,-.45);q.add(rb(.32,.3,.34,.13),br,0,.36,-.08);q.add(rb(.24,.18,.2,.08),'#f6e3c4',0,.29,-.27);q.add(sph(.055),red?'#ff2d3c':'#2a1d2e',0,.35,-.37);for(const u of[-1,1]){q.add(sph(.04),'#2a1d2e',u*.12,.43,-.24);q.add(sph(.08,8,6),br,u*.24,.48,-.02,0,0,u*.5,1.5,.6,.5);q.add(cap(.022,.24),'#e8cfa4',u*.12,.66,.0,0,0,-u*.4);q.add(cap(.02,.12),'#e8cfa4',u*.22,.72,0,0,0,-u*1.2);q.add(cap(.018,.1),'#e8cfa4',u*.17,.82,0,0,0,u*.3)}h.position.set(0,.95,-.38);h.add(q.mesh(matS));g.add(h);g.position.set(sx+k,0,.15);S.add(g);block(sx+k,.1,.5,1.1);anim.push(t=>{h.rotation.x=Math.sin(t*1.4+k*5)*.12;h.rotation.y=Math.sin(t*.7+k*9)*.3});if(red)bulbs[4].push(sx+k,1.3,-.62)}
  // người tuyết
  D.add(sph(.42),'#fff',7.4,.36,-5.6);D.add(sph(.3),'#fff',7.4,.95,-5.6);D.add(sph(.22),'#fff',7.4,1.36,-5.6);D.add(M('nc',()=>new T.ConeGeometry(.045,.22,8)),'#ff8a1f',7.4,1.36,-5.32,PI/2);for(const k of[-1,1])D.add(sph(.03,8,6),'#222',7.4+k*.08,1.43,-5.4);D.add(tor(.22,.06),'#2f9a5a',7.4,1.17,-5.6,PI/2);D.add(cyl(.26,.26,.04,18),'#26222e',7.4,1.55,-5.6);D.add(cyl(.17,.17,.24,18),'#26222e',7.4,1.68,-5.6);block(7.4,-5.6,.7,.7);
  for(const[x,z]of[[9.3,-6.3],[-9.3,8.3]]){for(let i=0;i<3;i++)D.add(M('sm'+i,()=>new T.ConeGeometry(.55-i*.13,.7,14)),GR[i],x,.55+i*.38,z);D.add(cyl(.2,.17,.3,12),'#c8303a',x,.15,z);block(x,z,.8,.8)}
  // cửa sang phòng khác
  DOORS.forEach(d=>{const x=d.x;D.add(rb(1.75,2.75,.14,.05),'#fff',x,1.37,ZB-.02);D.add(rb(1.5,2.55,.1,.04),d.c,x,1.29,ZB-.09);D.add(sph(.07),'#ffc53d',x-.55,1.2,ZB-.18);D.add(rb(1.4,.03,.8,.014),d.c,x,.015,ZB-.75);wreath(x,2.95,ZB-.14,.28,PI);
    plane(canvasTex(384,384,(c,w,h)=>{c.fillStyle='#fffaf0';c.fillRect(0,0,w,h);c.fillStyle='#2b2440';c.textAlign='center';c.font='800 62px "Baloo 2"';c.fillText(d.n,w/2,150);c.font='600 40px "Baloo 2"';c.fillText(d.v,w/2,210);c.fillStyle=d.c;c.fillRect(70,250,w-140,72);c.fillStyle='#2b2440';c.font='700 40px "Baloo 2"';c.fillText('Sắp mở',w/2,300)}),1.05,1.05,x,1.75,ZB-.15,PI)});
  // bảng vinh danh + bục
  honorTex=canvasTex(1280,600,()=>{});D.add(rb(.14,2.35,4.8,.06),'#e0a92e',-X+.08,3.05,-.2);plane(honorTex,4.55,2.13,-X+.165,3.05,-.2,PI/2,1);
  podZ.forEach((z,i)=>{D.add(rb(1.2,podH[i],1.2,.05),['#ffc52e','#d9e2ee','#e09a5a'][i],-8.95,podH[i]/2,z);D.add(rb(1.24,.07,1.24,.03),'#fff',-8.95,podH[i],z);const n=plane(canvasTex(128,128,(c)=>{c.fillStyle=['#ffc52e','#d9e2ee','#e09a5a'][i];c.fillRect(0,0,128,128);c.fillStyle='#2b2440';c.font='800 96px "Baloo 2"';c.textAlign='center';c.fillText(i+1,64,98)}),.32,.32,-8.34,podH[i]/2+.01,z,PI/2);n.material.color.set('#fff')});block(-8.95,-.2,1.25,3.8);
  // đồng hồ
  D.add(cyl(.42,.42,.08,28),'#c8303a',5,3.4,ZF+.05,PI/2);D.add(cyl(.35,.35,.1,28),'#fff',5,3.4,ZF+.05,PI/2);
  const clock=[];for(const[l,w]of[[.18,.035],[.27,.022]]){const g=new T.Group(),m=new T.Mesh(box(w,l,.02),new T.MeshBasicMaterial({color:'#2b2440'}));m.position.y=l/2;g.add(m);g.position.set(5,3.4,ZF+.115);S.add(g);clock.push(g)}
  const tick=()=>{const d=new Date();clock[0].rotation.z=-(d.getHours()%12+d.getMinutes()/60)/12*PI*2;clock[1].rotation.z=-d.getMinutes()/60*PI*2};tick();setInterval(tick,20000);
  // bông tuyết giấy treo trần
  const ft=canvasTex(128,128,(x)=>{x.strokeStyle='#fff';x.lineWidth=7;x.lineCap='round';x.translate(64,64);for(let i=0;i<6;i++){x.rotate(PI/3);x.beginPath();x.moveTo(0,0);x.lineTo(0,-54);x.moveTo(0,-32);x.lineTo(-15,-46);x.moveTo(0,-32);x.lineTo(15,-46);x.stroke()}});
  for(let i=0;i<12;i++){const m=new T.Mesh(new T.PlaneGeometry(.55,.55),new T.MeshBasicMaterial({map:ft,transparent:true,side:T.DoubleSide,depthWrite:false}));m.position.set(-8+i%4*5.2+(i%3)*.6,3.75-(i%3)*.18,-3.6+Math.floor(i/4)*4.4);S.add(m);anim.push(t=>m.rotation.y=t*.5+i)}
  S.add(A.mesh(matS,false,true));S.add(D.mesh(matS,true,true));S.add(L.mesh(matG,false,false));
  // bóng đèn nhấp nháy
  ['#ff4a4a','#ffd23a','#4affa0','#5ac8ff','#ff2d3c'].forEach((c,i)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(bulbs[i],3));const m=new T.PointsMaterial({map:glowTex(),color:c,size:i===4?.55:.36,transparent:true,depthWrite:false,blending:T.AdditiveBlending});S.add(new T.Points(g,m));anim.push(t=>m.opacity=i===4?.8:.55+.45*Math.sin(t*3+i*1.57))});
  // tuyết rơi trong phòng
  const N=mob?170:320,P=new Float32Array(N*3),sp=[];for(let i=0;i<N;i++){P[i*3]=rnd(-X,X);P[i*3+1]=rnd(0,HT);P[i*3+2]=rnd(ZF,ZB);sp.push(rnd(.25,.6))}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));const pt=new T.Points(g,new T.PointsMaterial({map:glowTex(),color:'#fff',size:.1,transparent:true,opacity:.95,depthWrite:false}));pt.frustumCulled=false;S.add(pt);
  anim.push((t,dt)=>{for(let i=0;i<N;i++){P[i*3+1]-=sp[i]*dt;P[i*3]+=Math.sin(t+i)*dt*.12;if(P[i*3+1]<0)P[i*3+1]=HT}g.attributes.position.needsUpdate=true;snowTex.offset.y=(t*.06)%1;snowTex.offset.x=Math.sin(t*.2)*.05});
}
const bulbs=[[],[],[],[],[]];
const glowTex=()=>M('gx',()=>canvasTex(64,64,x=>{const g=x.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.35,'#ffffffb0');g.addColorStop(1,'#ffffff00');x.fillStyle=g;x.fillRect(0,0,64,64)}));
const rayTex=()=>M('ry',()=>canvasTex(256,256,x=>{x.translate(128,128);for(let i=0;i<16;i++){x.rotate(PI/8);const g=x.createLinearGradient(0,0,0,-126);g.addColorStop(0,'#ffffffcc');g.addColorStop(1,'#ffffff00');x.fillStyle=g;x.beginPath();x.moveTo(0,0);const w=i%2?13:7,h=i%2?126:88;x.lineTo(-w,-h);x.lineTo(w,-h);x.fill()}const g=x.createRadialGradient(0,0,0,0,0,60);g.addColorStop(0,'#ffffffcc');g.addColorStop(1,'#ffffff00');x.fillStyle=g;x.fillRect(-64,-64,128,128)}));
const ringTex=k=>M('rg'+k,()=>canvasTex(512,512,x=>{x.translate(256,256);x.strokeStyle=x.fillStyle='#fff';const c=(r,w)=>{x.lineWidth=w;x.beginPath();x.arc(0,0,r,0,7);x.stroke()};c(244,8);c(222,3);c(150,4);
  const poly=(n,st,r)=>{x.lineWidth=5;x.beginPath();for(let i=0;i<=n;i++){const a=i*st/n*PI*2-PI/2;x[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}x.stroke()};
  if(k==='star'){poly(5,2,222);poly(5,2,148)}else if(k==='rune'){poly(3,1,222);x.rotate(PI);poly(3,1,222);x.rotate(PI)}else if(k==='flower'){for(let i=0;i<8;i++){x.rotate(PI/4);x.lineWidth=5;x.beginPath();x.ellipse(0,-116,44,104,0,0,7);x.stroke()}}else if(k==='wave'){for(let i=0;i<48;i++){x.rotate(PI/24);x.fillRect(-4,-160-28*(1+Math.sin(i*1.3)),8,28*(1+Math.sin(i*1.3))+4)}}else if(k==='snow'){for(let i=0;i<6;i++){x.rotate(PI/3);x.lineWidth=7;x.beginPath();x.moveTo(0,0);x.lineTo(0,-218);for(const q of[80,130,180]){x.moveTo(0,-q);x.lineTo(-30,-q-30);x.moveTo(0,-q);x.lineTo(30,-q-30)}x.stroke()}}
  x.font='800 40px sans-serif';x.textAlign='center';const w=k==='wave'?'SPEAK LISTEN ':'READ WRITE IELTS ';for(let i=0;i<w.length;i++){x.save();x.rotate(i/w.length*PI*2);x.fillText(w[i],0,-174);x.restore()}}));

/* ================= Hiệu ứng skin: 1 kho hạt dùng chung (1 lần vẽ cho cả phòng) ================= */
const FN=mob?700:1500,FP=new Float32Array(FN*3),FC4=new Float32Array(FN*4),FS=new Float32Array(FN*2),fl=[];let fi=0,fxPts;
const G_={glow:0,star:1,heart:2,note:3,snow:4,flame:5,leaf:6,feather:7,A:8,B:9,C:10,book:11,ring:12,bolt:13,gold:14,conf:15};
function fxInit(){const at=canvasTex(512,512,x=>{x.fillStyle=x.strokeStyle='#fff';x.lineCap=x.lineJoin='round';const at=(i,f)=>{x.save();x.translate(i%4*128+64,(i>>2)*128+64);x.lineWidth=9;f();x.restore()},p=(...a)=>{x.beginPath();a.forEach((q,i)=>x[i?'lineTo':'moveTo'](q[0],q[1]));x.closePath();x.fill()};
    at(0,()=>{const g=x.createRadialGradient(0,0,2,0,0,60);g.addColorStop(0,'#fff');g.addColorStop(.3,'#ffffffb0');g.addColorStop(1,'#ffffff00');x.fillStyle=g;x.fillRect(-64,-64,128,128)});
    at(1,()=>p([0,-58],[9,-9],[58,0],[9,9],[0,58],[-9,9],[-58,0],[-9,-9]));
    at(2,()=>{x.beginPath();x.moveTo(0,46);x.bezierCurveTo(-90,-14,-36,-66,0,-24);x.bezierCurveTo(36,-66,90,-14,0,46);x.fill()});
    at(3,()=>{x.beginPath();x.ellipse(-16,34,18,14,-.3,0,7);x.fill();x.beginPath();x.moveTo(0,32);x.lineTo(0,-44);x.quadraticCurveTo(34,-34,30,0);x.stroke()});
    at(4,()=>{for(let i=0;i<6;i++){x.rotate(PI/3);x.beginPath();x.moveTo(0,0);x.lineTo(0,-50);x.moveTo(0,-28);x.lineTo(-15,-42);x.moveTo(0,-28);x.lineTo(15,-42);x.stroke()}});
    at(5,()=>{x.beginPath();x.moveTo(4,-56);x.bezierCurveTo(50,-6,46,52,0,54);x.bezierCurveTo(-46,52,-40,4,-16,-14);x.quadraticCurveTo(-6,-26,4,-56);x.fill()});
    at(6,()=>{x.beginPath();x.moveTo(0,-50);x.quadraticCurveTo(46,0,0,50);x.quadraticCurveTo(-46,0,0,-50);x.fill()});
    at(7,()=>{x.rotate(.5);x.beginPath();x.ellipse(0,-6,17,48,0,0,7);x.fill();x.lineWidth=5;x.beginPath();x.moveTo(0,30);x.lineTo(0,60);x.stroke()});
    ['A','B','C'].forEach((c,i)=>at(8+i,()=>{x.font='800 100px sans-serif';x.textAlign='center';x.fillText(c,0,36)}));
    at(11,()=>{p([-4,-26],[-50,-38],[-50,30],[-4,44]);p([4,-26],[50,-38],[50,30],[4,44])});
    at(12,()=>{x.lineWidth=12;x.beginPath();x.arc(0,0,44,0,7);x.stroke()});at(13,()=>p([12,-58],[-30,8],[-4,8],[-14,58],[32,-12],[4,-12]));
    at(14,()=>{const a=[];for(let i=0;i<10;i++){const r=i%2?22:56,b=i/10*PI*2-PI/2;a.push([Math.cos(b)*r,Math.sin(b)*r])}p(...a)});at(15,()=>x.fillRect(-26,-16,52,32))});at.flipY=false;at.needsUpdate=true;
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(FP,3));g.setAttribute('c4',new T.BufferAttribute(FC4,4));g.setAttribute('si',new T.BufferAttribute(FS,2));
  const m=new T.ShaderMaterial({uniforms:{t:{value:at},k:{value:1}},transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,vertexShader:'attribute vec4 c4;attribute vec2 si;varying vec4 vc;varying float vi;uniform float k;void main(){vc=c4;vi=si.y;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=si.x*k/max(.3,-p.z);}',fragmentShader:'uniform sampler2D t;varying vec4 vc;varying float vi;void main(){vec2 u=(gl_PointCoord*.96+.02+vec2(mod(vi+.5,4.)-.5,floor((vi+.5)/4.)))*.25;float a=texture2D(t,u).a*vc.a;gl_FragColor=vec4(vc.rgb*a*1.15,a*.55);}'});
  fxPts=new T.Points(g,m);fxPts.frustumCulled=false;fxPts.renderOrder=5;S.add(fxPts);for(let i=0;i<FN;i++)fl.push({l:0})}
const cmem={},rgb=c=>cmem[c]||(cmem[c]=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255));
function puff(i,c,x,y,z,vx,vy,vz,l,s,gr=0){const p=fl[fi],q=fi;fi=(fi+1)%FN;Object.assign(p,{l,L:l,vx,vy,vz,s,gr});const k=rgb(c);FP[q*3]=x;FP[q*3+1]=y;FP[q*3+2]=z;FC4[q*4]=k[0];FC4[q*4+1]=k[1];FC4[q*4+2]=k[2];FS[q*2+1]=i}
function burst(x,y,z,i,cs,n){if(!fxPts)return;n=Math.ceil(n*Math.max(.4,qual));for(let k=0;k<n;k++){const a=rnd(0,PI*2),b=rnd(-.4,1.3),v=rnd(1.4,3.6);puff(k%4?i:0,cs[k%cs.length],x,y,z,Math.cos(a)*Math.cos(b)*v,Math.sin(b)*v+1,Math.sin(a)*Math.cos(b)*v,rnd(.7,1.5),rnd(.16,.34),3.2)}}
function fxRun(dt){for(let i=0;i<FN;i++){const p=fl[i];if(p.l>0){p.l-=dt;p.vy-=p.gr*dt;FP[i*3]+=p.vx*dt;FP[i*3+1]+=p.vy*dt;FP[i*3+2]+=p.vz*dt;const q=Math.max(0,p.l/p.L);FC4[i*4+3]=Math.min(1,q*2.4)*Math.min(1,(1-q)*7+.15);FS[i*2]=p.s*(.55+.45*q)}else{FC4[i*4+3]=0;FS[i*2]=0}}
  const g=fxPts.geometry.attributes;g.position.needsUpdate=g.c4.needsUpdate=g.si.needsUpdate=true;fxPts.material.uniforms.k.value=R.domElement.height/(2*Math.tan(cam.fov*PI/360))}
/* bảng hiệu ứng theo id skin. e: hạt [hình, màu, số/giây, kiểu], t: vệt chân, r: vòng phép, y: tia sáng, o: vật bay quanh, p: sóng tỏa */
const GOLD=['#ffd23a','#fff3b0','#ffa92e'],RB=['#ff4d4d','#ffa53a','#ffe84a','#4be37a','#43b8ff','#a566ff'];
const FXS={3:{e:['star',['#ffd97a','#8fc4ff'],5,'rise']},4:{e:['star',GOLD,6,'rise']},5:{e:['star',['#dfe8ff','#8fa8ff'],10,'halo'],t:['star',['#dfe8ff']],r:['star','#8fa8ff']},6:{e:['star',GOLD,14,'rise'],t:['glow',GOLD],r:['star','#ffd23a'],y:'#ffd84a'},
 7:{e:['star',RB,20,'halo'],t:['star',RB],r:['flower','#ffd23a'],y:'#fff0a0',o:['gold',RB,5]},8:{e:['flame',['#ff5a1f','#ffb02e','#ff2d2d'],26,'fire'],t:['flame',['#ff5a1f','#ffb02e']],r:['rune','#ff5a2e'],y:'#ff7a3a'},9:{e:['flame',['#ffa13a','#ffd98a'],8,'fire'],t:['leaf',['#ff9a2e','#3a2015']]},
 10:{e:['feather',['#ffffff','#ffe6a0'],7,'fall'],t:['feather',['#fff']],r:['flower','#9fdcff'],y:'#bfe8ff'},11:{e:['star',['#c98aff','#ffd97a'],12,'halo'],r:['flower','#b06aff'],o:['gold',['#ffd97a','#c98aff'],3]},12:{e:['conf',RB,22,'fall'],t:['star',RB],r:['flower','#ff8ae0'],o:['heart',RB,6]},
 13:{e:['snow',['#ffffff','#cfe8ff'],12,'fall'],t:['snow',['#fff']],o:['gold',['#ffd23a','#ff4d4d','#4be37a'],3]},14:{e:['glow',['#ff3b46'],6,'rise'],t:['snow',['#fff']]},15:{e:['snow',['#ffffff','#bfe6ff'],16,'fall'],t:['snow',['#fff']]},16:{e:['star',['#4be37a','#ff4d4d','#ffd23a'],10,'rise'],t:['star',['#ffd23a']]},17:{e:['snow',['#ffffff','#8fdcff'],22,'halo'],t:['snow',['#bfe6ff']],r:['snow','#8fdcff'],y:'#bfe9ff',o:['snow',['#e8f8ff'],5]},
 18:{e:['glow',['#ffc9d4'],4,'rise']},19:{t:['glow',['#d9b98a']]},20:{e:['heart',['#ff9ab4'],4,'rise']},21:{e:['glow',['#6af07f','#c8ff8a'],12,'rise'],t:['glow',['#6af07f']],r:['rune','#5fe07a']},22:{t:['flame',['#ffa04a','#ff5a2e']],e:['glow',['#ffcf9a'],4,'rise']},23:{e:['glow',['#ffffff'],7,'rise']},24:{e:['gold',GOLD,7,'halo'],t:['glow',GOLD]},25:{e:['feather',['#ff6a3a','#ffc52e','#2fa35a'],7,'fall']},26:{e:['heart',['#ffb06a'],4,'rise']},27:{e:['heart',['#ff8fb0'],6,'rise']},
 28:{e:['gold',GOLD,24,'halo'],t:['gold',GOLD],r:['star','#ffc21f'],y:'#ffd23a',o:['gold',GOLD,5],p:'#ffd23a'},29:{e:['star',['#ffffff','#aee9ff','#7fd4ff'],28,'halo'],t:['star',['#dff6ff']],r:['snow','#aee9ff'],y:'#dff6ff',p:'#bfefff'},30:{e:['bolt',['#22e6ff','#ff2fd0'],14,'halo'],t:['glow',['#22e6ff','#ff2fd0']],r:['wave','#22e6ff'],p:'#ff2fd0',o:['bolt',['#22e6ff','#ff2fd0'],4]},31:{e:['star',['#c98aff','#ffd23a'],18,'halo'],t:['star',GOLD],r:['star','#b45aff'],y:'#c98aff',o:['gold',GOLD,4]},
 32:{e:['star',['#8a7aff','#35e0ff','#ffffff'],30,'swirl'],t:['star',['#8a7aff','#35e0ff']],r:['rune','#6a7aff'],y:'#7a6aff',o:['glow',['#ffb86a','#6ae0ff','#c98aff','#fff'],6]},33:{e:['star',['#e07aff','#ffb0ff','#ffd23a'],30,'swirl'],t:['star',['#e07aff']],r:['flower','#d05aff'],y:'#d05aff',p:'#e07aff'},34:{e:['feather',['#ffffff','#ffeec2'],10,'fall'],t:['star',GOLD],r:['star','#ffe27a'],y:'#fff0b0',o:['book',['#ff6b57','#4a90d9','#4fa876','#ffc53d'],4],p:'#fff0b0'},
 35:{e:['flame',['#ff3d3d','#ffb02e'],22,'fire'],t:['flame',['#ff5a2e']],r:['rune','#ff4a2e'],y:'#ff8a3a',o:['book',['#ffd97a','#ff8a6a'],4],p:'#ff5a2e'},36:{e:['note',['#22e6ff','#8ff0ff'],14,'rise'],t:['note',['#22e6ff']],r:['wave','#22d0ff'],y:'#4ad8ff',p:'#22e6ff',o:['note',['#8ff0ff','#fff'],4]},37:{e:['A',['#35e0a8','#ffd97a'],16,'swirl'],abc:1,t:['feather',['#35e0a8']],r:['rune','#20d0a0'],y:'#35e0a8',o:['feather',['#fff','#35e0a8'],4]},
 38:{e:['note',['#ffd34a','#ff5a7a'],16,'rise'],t:['note',['#ffd34a']],r:['wave','#ffb03a'],y:'#ff9a4a',p:'#ffd34a',o:['A',['#fff','#ffd34a'],5],abc:1},39:{e:['gold',GOLD,30,'swirl'],t:['gold',GOLD],r:['star','#ffc52e'],y:'#ffe07a',o:['book',['#ff5a5a','#5aa8ff','#5fd08a','#ffd23a'],6],p:'#ffd23a'},40:{e:['heart',['#ff8ab8','#ffc2dc','#ffffff'],20,'rise'],t:['leaf',['#ff9ac8']],r:['flower','#ff8ab8'],y:'#ffb0d4',o:['heart',['#ff5a98','#ffc2dc'],5],p:'#ffb0d4'},
 41:{e:['A',['#ffd23a','#ff8a5a'],10,'rise'],abc:1,t:['leaf',['#ffd97a']],r:['star','#ffb84a'],o:['A',GOLD,5]},42:{e:['conf',['#ff4d4d','#fff','#3fb86a'],10,'fall'],t:['glow',['#7be08a']],r:['star','#ff6a5a'],y:'#ff8a7a',o:['gold',GOLD,3]},43:{e:['book',['#ff8a6a','#6ab4ff','#ffd97a'],8,'rise'],t:['star',GOLD],r:['star','#ffd97a'],y:'#ffe9a8',o:['book',['#ff6b57','#4a90d9','#4fa876','#ffc53d'],5]},44:{e:['conf',['#7cc8f5','#fff','#ffd97a'],10,'fall'],t:['glow',['#7be08a']],r:['star','#6ac0ff'],y:'#9fdcff',o:['gold',GOLD,3]}};
function fxOn(a){const f=FXS[a.look.skin];if(!f)return;const g=a.fx={f,g:new T.Group(),n:0,tn:0,oa:0};S.add(g.g);const ad=(m,c)=>new T.MeshBasicMaterial({map:m,color:c,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide});
  if(f.r){g.r=new T.Mesh(M('rgp',()=>new T.PlaneGeometry(2.1,2.1)),ad(ringTex(f.r[0]),f.r[1]));g.r.rotation.x=-PI/2;g.r.position.y=.035;g.g.add(g.r)}
  if(f.p){g.p=new T.Mesh(M('rgp',()=>new T.PlaneGeometry(2.1,2.1)),ad(M('pt',()=>canvasTex(256,256,x=>{x.strokeStyle='#fff';x.lineWidth=12;x.beginPath();x.arc(128,128,112,0,7);x.stroke()})),f.p));g.p.rotation.x=-PI/2;g.p.position.y=.05;g.g.add(g.p)}
  if(f.y){g.y=new T.Sprite(new T.SpriteMaterial({map:rayTex(),color:f.y,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));g.g.add(g.y)}}
function fxOff(a){if(!a.fx)return;S.remove(a.fx.g);a.fx.g.traverse(m=>m.material&&m.material.dispose());a.fx=null}
function doShine(a){a.shine=2.6;a.act='shine';a.actT=2.4;a.joyT=2.4;const f=a.fx&&a.fx.f,i=G_[f&&f.e?f.e[0]:'star'],c=f&&f.e?f.e[1]:GOLD;burst(a.x,1.3,a.z,i,c,60);setTimeout(()=>burst(a.x,2.2,a.z,G_.star,c.concat('#ffffff'),46),450);setTimeout(()=>burst(a.x,2.8,a.z,G_.gold,GOLD,40),950)}
function fxStep(a,dt,t){if(a.shine>0)a.shine-=dt;const g=a.fx;if(!g)return;const y=(a.g||0)+a.y,vis=a.c.root.visible,d=Math.hypot(a.x-cam.position.x,a.z-cam.position.z);g.g.visible=vis&&d<16;if(!g.g.visible)return;g.g.position.set(a.x,y,a.z);const f=g.f,sh=a.shine>0?1.6:1,h=a.c.P.mount&&!a.sit?.6:0;
  if(g.r){g.r.rotation.z=t*.7;g.r.material.opacity=(.62+Math.sin(t*3)*.18);g.r.scale.setScalar((a.sit?.8:1)*(sh>1?1.55:1)+h*.5)}
  if(g.p){const q=(t*.55)%1;g.p.scale.setScalar(.3+q*(sh>1?2.6:1.4));g.p.material.opacity=(1-q)*.8}
  if(g.y){v3.set(a.x-cam.position.x,0,a.z-cam.position.z).normalize();g.y.position.set(v3.x*.75,1+h,v3.z*.75);g.y.scale.setScalar((2.9+Math.sin(t*2.4)*.16)*(sh>1?1.6:1));g.y.material.rotation=t*.35;g.y.material.opacity=sh>1?1:.55}
  if(f.o){const n=f.o[2];g.oa+=dt;if(g.oa>.03){g.oa=0;for(let i=0;i<n;i++){const an=t*1.5+i/n*PI*2,ic=G_[f.o[0]]+(f.abc&&f.o[0]==='A'?i%3:0);puff(ic,f.o[1][i%f.o[1].length],a.x+Math.cos(an)*.82,y+h+.95+Math.sin(t*2+i*1.9)*.22,a.z+Math.sin(an)*.82,0,0,0,.1,.3)}}}
  if(f.e&&d<13){g.n+=dt*f.e[2]*qual*(sh>1?3:1);while(g.n>1){g.n--;const c=f.e[1][Math.random()*f.e[1].length|0],ic=G_[f.e[0]]+(f.abc?Math.random()*3|0:0),an=rnd(0,PI*2),k=f.e[3];
    if(k==='rise')puff(ic,c,a.x+Math.cos(an)*.55,y+rnd(.05,.8),a.z+Math.sin(an)*.55,0,rnd(.45,.95),0,rnd(1.1,1.8),rnd(.14,.24));
    if(k==='halo')puff(ic,c,a.x+Math.cos(an)*rnd(.45,.85),y+h+rnd(.2,1.7),a.z+Math.sin(an)*rnd(.45,.85),0,rnd(.05,.3),0,rnd(.5,1.1),rnd(.12,.3));
    if(k==='fall')puff(ic,c,a.x+Math.cos(an)*rnd(.1,.8),y+h+rnd(1.7,2.2),a.z+Math.sin(an)*rnd(.1,.8),rnd(-.15,.15),rnd(-.8,-.45),rnd(-.15,.15),rnd(1.6,2.4),rnd(.12,.22));
    if(k==='fire')puff(ic,c,a.x+Math.cos(an)*rnd(.3,.6),y+rnd(0,.5),a.z+Math.sin(an)*rnd(.3,.6),0,rnd(.9,1.9),0,rnd(.5,.95),rnd(.2,.36));
    if(k==='swirl'){const r=rnd(.7,.95);puff(ic,c,a.x+Math.cos(an)*r,y+h+rnd(.05,1.4),a.z+Math.sin(an)*r,-Math.sin(an)*1.5,.55,Math.cos(an)*1.5,rnd(.6,1.1),rnd(.12,.28))}}}
  if(f.t&&a.walk>.3&&!a.sit){g.tn+=dt;if(g.tn>.05/qual){g.tn=0;const c=f.t[1][Math.random()*f.t[1].length|0];puff(G_[f.t[0]],c,a.x+rnd(-.16,.16),y+rnd(.03,.22),a.z+rnd(-.16,.16),0,rnd(.1,.3),0,rnd(.7,1.2),rnd(.16,.28))}}}

/* ================= Bảng ================= */
let boardTex;
function board(title,lines,foot){const x=boardTex.ctx,w=1500,h=560;x.fillStyle='#1f5a4c';x.fillRect(0,0,w,h);
  x.globalAlpha=.05;x.fillStyle='#fff';for(let i=0;i<26;i++){x.beginPath();x.ellipse((i*277)%w,(i*131)%h,150,26,-.4,0,7);x.fill()}x.globalAlpha=1;
  x.textAlign='left';x.fillStyle='#ffe27a';x.font='78px "Patrick Hand"';x.fillText(title,60,100);x.strokeStyle='#ffe27a';x.lineWidth=5;x.beginPath();x.moveTo(60,122);x.lineTo(60+x.measureText(title).width,126);x.stroke();
  const n=lines.length,fs=n>4?52:60;lines.forEach((l,i)=>{const[a,b]=l.split('|');x.font=fs+'px "Patrick Hand"';x.fillStyle='#fff';x.fillText(a,60,212+i*(n>4?66:82));if(b){const W=x.measureText(a).width;x.fillStyle='#a8e6cf';x.font=(fs-12)+'px "Patrick Hand"';x.fillText(b,60+W+26,212+i*(n>4?66:82))}});
  if(foot){x.fillStyle='#ffb3a6';x.font='46px "Patrick Hand"';x.fillText(foot,60,526)}boardTex.needsUpdate=true}

/* ================= Diễn viên ================= */
const actors=[],tags=$('tags');
function actor(o){const a={x:o.x||0,z:o.z||0,y:o.y||0,ry:o.ry||0,vy:0,sit:!!o.sit,walk:0,ph:rnd(0,9),name:o.name,look:o.look,act:'',actT:0,talkT:0,joyT:0,blink:rnd(1,4),me:o.me,lines:o.lines,shine:0,ev:0};
  a.tag=document.createElement('div');a.tag.className='tag'+(o.me?' me':'');a.tag.textContent=o.name;tags.append(a.tag);a.bub=document.createElement('div');a.bub.className='bub';a.bub.hidden=true;tags.append(a.bub);dress(a);actors.push(a);return a}
function dress(a){fxOff(a);if(a.c){S.remove(a.c.root);a.c.root.traverse(m=>{if(m.isMesh&&m.geometry!==faceGeo)m.geometry.dispose()})}a.c=chibi(a.look);a.fk='';S.add(a.c.root);fxOn(a)}
function kill(a){fxOff(a);S.remove(a.c.root);a.c.root.traverse(m=>{if(m.isMesh&&m.geometry!==faceGeo)m.geometry.dispose()});a.tag.remove();a.bub.remove();const i=actors.indexOf(a);if(i>=0)actors.splice(i,1)}
let snd=true;
function voice(t,girl){try{if(!snd||!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.88;u.pitch=girl?1.35:1;const v=speechSynthesis.getVoices().find(v=>/^en[-_]US/.test(v.lang));if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}}
function say(a,t,quiet){a.bub.textContent=t;a.bub.hidden=false;a.talkT=clamp(t.length*.065,1.4,6);a.bubT=a.talkT+2.2;if(!quiet)voice(t,a.c.girl)}
function pose(a,dt,t){const{P,bodyG,head,fm}=a.c,mt=P.mount&&!a.sit,sw=Math.sin(a.ph*9)*a.walk;
  a.ph+=dt*(a.walk>.05?1:0);const br=Math.sin(t*2.2+a.z*3);
  bodyG.position.y=a.y+(a.sit?.15:Math.abs(Math.cos(a.ph*9))*.05*a.walk)+br*.006;
  if(P.mount){P.mount.visible=!a.sit;P.mount.position.y=a.y+Math.abs(Math.cos(a.ph*9))*.04*a.walk;P.ml.forEach((l,i)=>l.rotation.x=(i%3?1:-1)*sw*.7)}if(mt)bodyG.position.y+=.62;bodyG.position.z=mt?-.08:0;
  bodyG.rotation.y=a.act==='dance'&&a.actT>0?Math.sin(t*6)*.5:a.shine>1.6?(a.shine-1.6)*7:0;
  bodyG.rotation.z=a.sit||mt?0:Math.sin(a.ph*9)*.045*a.walk;
  P.lL.rotation.x=a.sit?-1.45:mt?-.9:sw*.85;P.lR.rotation.x=a.sit?-1.45:mt?-.9:-sw*.85;P.lL.rotation.z=mt?.75:0;P.lR.rotation.z=mt?-.75:0;
  let lx=a.sit?-.75:-sw*.8,rx=a.sit?-.75:sw*.8,lz=.1+br*.02,rz=-.1-br*.02;
  if(a.y>.02&&!a.sit&&a.vy){lz=1.1;rz=-1.1}
  if(a.actT>0){a.actT-=dt;if(a.act==='hand'){rx=-2.95;rz=.12+Math.sin(t*5)*.06}if(a.act==='wave'){rx=-2.6;rz=-.35+Math.sin(t*13)*.38}if(a.act==='clap'){lx=rx=-1.25;const k=Math.abs(Math.sin(t*11))*.45;lz=-.5+k;rz=.5-k}if(a.act==='five'){rx=-2.2;rz=.05}if(a.act==='shine'){lx=rx=-2.75;lz=.45;rz=-.45}if(a.act==='dance'){lx=-1.6+Math.sin(t*12)*1.1;rx=-1.6-Math.sin(t*12)*1.1;lz=.5;rz=-.5;bodyG.position.y+=Math.abs(Math.sin(t*12))*.1}if(a.act==='point'){rx=-1.5;rz=-1.1}}
  const k=1-Math.pow(.0005,dt);for(const[g,x,z]of[[P.aL,lx,lz],[P.aR,rx,rz]]){g.rotation.x+=(x-g.rotation.x)*k;g.rotation.z+=(z-g.rotation.z)*k}
  head.rotation.z=Math.sin(t*1.1+a.x)*.03;head.rotation.x=a.talkT>0?Math.sin(t*7)*.045:a.sit?-.1:0;
  if(P.cape)P.cape.rotation.x=a.sit?-.1:.08+a.walk*.42+br*.02;if(P.tail)P.tail.rotation.y=Math.sin(t*4+a.x)*.4;if(P.wings)P.wings.forEach((w,i)=>w.rotation.y=(i?-1:1)*(.25+Math.sin(t*(a.vy?16:3.2))*.28));if(P.kite)P.kite.position.set(.75+Math.sin(t*1.3)*.12,1.95+Math.sin(t*2)*.1,-.35);if(P.kite)P.kite.rotation.z=Math.sin(t*1.7)*.25;if(P.ball){const q=a.walk>.1?a.ph*9:t*1.5;P.ball.visible=!a.sit;P.ball.position.set(.12,.13+Math.abs(Math.sin(q))*(a.walk>.1?.06:.28),.5);P.ball.rotation.x=q*1.6}
  a.blink-=dt;if(a.blink<-.13)a.blink=rnd(2,5);if(a.talkT>0)a.talkT-=dt;if(a.joyT>0)a.joyT-=dt;
  const fk=a.joyT>0?'joy':a.blink<0?'shut':a.talkT>0&&Math.sin(t*17)>0?'talk':'open';if(fk!==a.fk){a.fk=fk;fm.material=face(fk,a.c.girl)}
  a.c.root.position.set(a.x,a.g||0,a.z);a.c.root.rotation.y=a.ry;
  if(a.bubT>0&&(a.bubT-=dt)<=0)a.bub.hidden=true;fxStep(a,dt,t)}
const v3=new T.Vector3();
function label(a){if(!$('ward').hidden||!a.c.root.visible&&a!==me){a.tag.style.visibility=a.bub.style.visibility='hidden';return}v3.set(a.x,(a.g||0)+a.y+a.c.top+(a.sit?.15:0),a.z);if(a.stat)v3.set(-8.25,.02,a.z);const d=v3.distanceTo(cam.position);v3.project(cam);const ok=v3.z<1&&a.tag.textContent&&Math.abs(v3.x)<1.15&&Math.abs(v3.y)<1.3&&d<(a.stat?8:17);
  a.tag.style.visibility=ok?'':'hidden';a.bub.style.visibility=v3.z<1&&Math.abs(v3.x)<1.1&&!(seat&&W<Hh&&a===tea)?'':'hidden';const x=(v3.x+1)/2*innerWidth,y=(1-v3.y)/2*innerHeight;
  a.tag.style.transform=`translate(${x}px,${y}px) translate(-50%,-100%)`;
  if(!a.bub.hidden){const w=a.bub.offsetWidth/2+8;a.bub.style.transform=`translate(${clamp(x,w,innerWidth-w)}px,${clamp(y-28,a.bub.offsetHeight+8,innerHeight)}px) translate(-50%,-100%)`}}

/* ================= Bài học ================= */
const LES=[
 {b:['Let\'s talk about movies!',['comedy|phim hài','action movie|phim hành động','cartoon|phim hoạt hình','I\'m a big fan of comedies.']],en:'What kind of movies do you like?',vi:'Em thích loại phim gì?',
  o:[['I\'m a big fan of comedies.',1],['I very like comedy.',0,'"very" không đứng trước động từ. Nói: I really like comedies, hoặc I\'m a big fan of comedies.'],['Comedy is like me.',0,'Câu này nghĩa là "phim hài giống em". Chủ ngữ phải là I.']],ok:'Me too! Comedies are fun.'},
 {b:['Words for movies',['plot|cốt truyện','scene|cảnh phim','trailer|đoạn giới thiệu phim','subtitles|phụ đề']],en:'Which word means "the story of a movie"?',vi:'Từ nào nghĩa là "câu chuyện của bộ phim"?',
  o:[['Subtitles',0,'Subtitles là dòng chữ chạy phía dưới màn hình.'],['Plot',1],['Trailer',0,'Trailer là đoạn phim ngắn để quảng cáo.']],ok:'Correct! The plot is the story.'},
 {b:['What\'s it about?',['It\'s about a boy who…','It\'s about a girl who…','It\'s about a family who…'],'Kể phim bằng 1 câu: It\'s about + ai + who + làm gì'],en:'Tell me about a movie. What\'s it about?',vi:'Kể thầy nghe về một bộ phim. Phim nói về gì?',
  o:[['It\'s about two hours.',0,'Câu này nói phim dài 2 tiếng. Thầy đang hỏi nội dung phim.'],['It about a boy lost his dog.',0,'Thiếu "is" và "who": It\'s about a boy who lost his dog.'],['It\'s about a boy who looks for his dog.',1]],ok:'Oh, that sounds touching!'},
 {b:['What did you think of it?',['It was hilarious.|cực kỳ buồn cười','It was touching.|cảm động','It was a bit predictable.|hơi dễ đoán','It\'s worth watching.|đáng xem']],en:'And what did you think of it?',vi:'Em thấy phim đó thế nào?',
  o:[['It was a bit predictable, but the actors were great.',1],['I think of it yesterday.',0,'Thầy hỏi cảm nhận của em, không hỏi khi nào.'],['It was very hilarious me.',0,'Bỏ "me". Nói: It was hilarious.']],ok:'Great answer! You sound very natural.'}];
const Q=[['hi','Đến chào thầy'],['sit','Ngồi vào bàn học'],['les','Trả lời 4 câu của thầy'],['pal','Nói chuyện với 1 bạn'],['san','Trả lời ông già Noel']],qd={};
function quest(k){if(k)qd[k]=1;$('ql').replaceChildren(...Q.map(([i,t])=>{const l=document.createElement('li');l.textContent=t;if(qd[i])l.className='ok';return l}))}
let me,tea,step=-1,pals=[],talking=null,seat=null;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
function talk(d){talking=d;wrap.classList.add('t');const b=$('talk');b.replaceChildren(el('div','who',d.who),el('div','en',d.en),el('div','vi',d.vi||''));const o=el('div','op');
  (d.o||[]).forEach((q,i)=>{const n=el('button',q.go?'go':'',(d.o.length>1?i+1+'. ':'')+q.t);n.type='button';n.onclick=()=>q.f(n,b);o.append(n)});b.append(o);
  const x=el('button','x',seat&&!d.keep?'Đứng dậy':'Đóng');x.type='button';x.onclick=()=>seat&&!d.keep?stand():endTalk();b.append(x);b.hidden=false}
function tip(b,t,good){let e=b.querySelector('.tip');if(!e){e=el('div','tip');b.append(e)}e.className='tip'+(good?' good':'');e.textContent=t}
function endTalk(){talking=null;wrap.classList.remove('t');$('talk').hidden=true}
function ask(i){step=i;const L=LES[i];board(...L.b);tea.act='point';tea.actT=2.4;say(tea,L.en);
  talk({who:`${nameTea()} hỏi · câu ${i+1}/${LES.length}`,en:L.en,vi:L.vi,o:L.o.map(([t,ok,why])=>({t,f(n,b){
    if(!ok){n.className='no';tip(b,why);return}
    n.className='yes';b.querySelectorAll('.op button').forEach(e=>e.disabled=true);say(me,t);me.act='hand';me.actT=1.6;me.joyT=2;
    setTimeout(()=>{if(!seat||step!==i)return;say(tea,L.ok);tea.joyT=2;pals.filter(p=>!p.off).forEach(p=>{p.act='clap';p.actT=rnd(1.4,2.4);p.joyT=2});tip(b,L.ok,1);
      const g=el('button','go',i<LES.length-1?'Câu tiếp theo':'Kết thúc bài học');g.type='button';g.onclick=()=>i<LES.length-1?ask(i+1):finish();b.querySelector('.op').append(g)},Math.max(1500,t.length*75))}}))})}
function finish(){step=-1;quest('les');board('Great job today!',['You can talk about movies in English now.','Next stop: the cinema!|Rạp phim'],'Homework: tell a friend about your favourite movie.');say(tea,'Great job today! See you at the cinema.');tea.act='wave';tea.actT=3;pals.filter(p=>!p.off).concat(me).forEach(p=>{p.act='clap';p.actT=3;p.joyT=3});
  talk({who:nameTea(),en:'Great job today! See you at the cinema.',vi:'Hôm nay em làm tốt lắm! Hẹn em ở rạp phim.',o:[{t:'Đứng dậy đi dạo lớp',go:1,f:stand},{t:'Học lại từ đầu',f:()=>ask(0)}]})}
function sit(i){const q=SE[i];seat=Object.assign({i},q);walkIn=0;me.x=q.x;me.z=q.z;me.ry=q.ry;me.sit=true;me.walk=0;me.y=q.y||0;me.vy=0;endTalk();push(1);
  if(q.k==='desk'){quest('sit');say(tea,'Good morning! Are you ready?');talk({who:nameTea(),en:'Good morning! Are you ready?',vi:'Em muốn làm gì ở bàn này?',o:[{t:'Học bài Movies với thầy',go:1,f(){say(me,'Yes, I\'m ready!',1);ask(0)}},{t:'Tự học ở đây',f(){endTalk();studyPanel()}},{t:'Chỉ ngồi chơi',f:endTalk}]})}
  if(q.k==='study'){yaw=q.ry+PI+.5;pitch=.42;studyPanel()}
  if(q.k==='sleigh'){yaw=PI*.78;say(me,'Ho ho ho! Let\'s go!');burst(me.x,1.2,me.z,14,['#ffd34a','#fff'],24)}}
function stand(){if(!seat)return;const s=seat;seat=null;me.sit=false;me.y=0;step=-1;if(s.k==='desk'){me.x=s.x+(s.x>6?-1:1)*.98;yaw=PI;pitch=.34}else if(s.k==='study'){me.x-=Math.sin(s.ry)*.75;me.z-=Math.cos(s.ry)*.75}else me.x-=1.35;if(FC.state().running)FC.pause();endTalk();push(1)}
function hello(){me.ry=Math.atan2(tea.x-me.x,tea.z-me.z);tea.ry=Math.atan2(me.x-tea.x,me.z-tea.z);tea.act='wave';tea.actT=1.8;say(tea,'Hello! How are you today?');
  talk({who:nameTea(),en:'Hello! How are you today?',vi:'Chào em! Hôm nay em thế nào?',o:[['I\'m great, thank you. And you?','I\'m good, thanks! Please take a seat.'],['A bit tired, but I\'m OK.','I see. Let\'s have some fun then. Please take a seat.'],['I\'m so excited for class!','Wonderful! Please take a seat.']].map(([t,r])=>({t,f(){say(me,t);me.act='wave';me.actT=1.5;quest('hi');talk({who:nameTea(),en:r,vi:'Mời em về chỗ ngồi. Lại gần một bàn trống rồi bấm nút vàng để ngồi.',o:[{t:'OK, thầy ơi!',go:1,f:endTalk}]});setTimeout(()=>say(tea,r),Math.max(1400,t.length*70))}}))})}
function chat(p){const[q,vi,os]=p.lines;say(p,q);p.act='wave';p.actT=1.5;
  talk({who:p.name,en:q,vi,o:os.map(([t,r])=>({t,f(){say(me,t);quest('pal');talk({who:p.name,en:r,vi:'',o:[{t:'See you later!',go:1,f(){say(me,'See you later!',1);endTalk()}}]});setTimeout(()=>{say(p,r);p.joyT=2},Math.max(1400,t.length*70))}}))})}

/* ================= Điều khiển ================= */
const key={},joy={x:0,y:0};let walkIn=0;let yaw=PI/2,pitch=.3,dist=4.4,near=null;
const typing=e=>/INPUT|TEXTAREA|SELECT/.test((e.composedPath()[0]||{}).tagName||'');
const kd=e=>{if(!shown||e.ctrlKey||e.metaKey||e.altKey)return;if(typing(e)){if(e.key==='Escape')e.composedPath()[0].blur();return}const k=e.code;if(/^(Arrow|Space)/.test(k)&&!wrap.classList.contains('w'))e.preventDefault();e.stopPropagation();if(e.repeat)return;
  if(k==='Escape'){if(!$('pan').hidden)closePan();else if(!$('ward').hidden)$('wx').click();else seat?stand():endTalk();return}
  if(!$('pan').hidden||!$('ward').hidden)return;key[k]=1;
  if(talking&&/^Digit[1-4]$/.test(k)){const b=$('talk').querySelectorAll('.op button')[+k[5]-1];if(b&&!b.disabled)b.click();return}
  if(k==='KeyE')use();if(k==='Space')jump();if(k==='Digit1')emo('hand');if(k==='Digit2')emo('wave');if(k==='Digit3')emo('dance');if(k==='KeyQ')shine();if(k==='KeyT'||k==='Enter'&&!talking){e.preventDefault();openChat(1)}};
addEventListener('keydown',kd,true);addEventListener('keyup',e=>key[e.code]=0,true);addEventListener('blur',()=>{for(const k in key)key[k]=0});
function emo(a){me.act=a;me.actT=a==='dance'?5:2.6;if(a==='wave')say(me,'Hello!',1);event(a)}
function shine(){if(me.shine>0)return;doShine(me);event('shine')}
function jump(){if(!seat&&me.y===0){me.vy=4.3;event('jump')}}
$('aH').onclick=()=>emo('hand');$('aW').onclick=()=>emo('wave');$('aD').onclick=()=>emo('dance');$('aQ').onclick=shine;$('aJ').onclick=jump;$('use').onclick=use;
$('bSnd').onclick=()=>{snd=!snd;$('bSnd').textContent='Giọng đọc: '+(snd?'bật':'tắt');if(!snd)try{speechSynthesis.cancel()}catch(e){}};
{const s=$('stick'),k=$('knob');let id=null;const mv=e=>{const r=s.getBoundingClientRect();let x=(e.clientX-r.left-r.width/2)/(r.width/2),y=(e.clientY-r.top-r.height/2)/(r.height/2);const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}joy.x=x;joy.y=y;k.style.transform=`translate(${x*34}px,${y*34}px)`};
 s.addEventListener('pointerdown',e=>{id=e.pointerId;s.setPointerCapture(id);mv(e)});s.addEventListener('pointermove',e=>e.pointerId===id&&mv(e));for(const n of['pointerup','pointercancel'])s.addEventListener(n,()=>{id=null;joy.x=joy.y=0;k.style.transform=''})}
{const p=new Map();let pd=0;cv.addEventListener('pointerdown',e=>{p.set(e.pointerId,[e.clientX,e.clientY]);cv.setPointerCapture(e.pointerId);pd=0});
 cv.addEventListener('pointermove',e=>{const o=p.get(e.pointerId);if(!o)return;const dx=e.clientX-o[0],dy=e.clientY-o[1];p.set(e.pointerId,[e.clientX,e.clientY]);if(p.size===1){yaw-=dx*.0065;pitch=clamp(pitch+dy*.005,.02,1.15)}else{const[a,b]=[...p.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd)dist=clamp(dist*pd/d,2.4,8);pd=d}});
 for(const n of['pointerup','pointercancel'])cv.addEventListener(n,e=>{p.delete(e.pointerId);pd=0});cv.addEventListener('wheel',e=>{e.preventDefault();dist=clamp(dist*(1+e.deltaY*.001),2.4,8)},{passive:false})}
function use(){if(!near||talking||!$('ward').hidden||!$('pan').hidden)return;near.f()}
function findNear(){let best=null,bd=9;const t=(x,z,r,n,f)=>{const d=Math.hypot(me.x-x,me.z-z);if(d<r&&d/r<bd){bd=d/r;best={n,f}}};
  if(!seat){t(tea.x,tea.z,2,'Chào '+nameTea(),hello);t(santa.x,santa.z,1.7,'Nói chuyện với ông già Noel',santaTalk);pals.forEach(p=>p.off||t(p.x,p.z,1.45,'Nói chuyện với '+p.name,()=>chat(p)));
    for(const p of peers.values())t(p.x,p.z,1.6,'Tương tác với '+p.name,()=>meet(p));
    SE.forEach((s,i)=>{if(!taken(i))t(s.x,s.z,s.k==='sleigh'?1.5:1.25,s.k==='sleigh'?'Lên xe tuần lộc':s.k==='study'?'Ngồi tự học':'Ngồi vào bàn',()=>sit(i))});
    t(-8.2,-.2,2.3,'Xem bảng vinh danh',honorPanel);DOORS.forEach(d=>t(d.x,ZB-.5,1.4,'Vào '+d.n,()=>say(me,d.v+' is coming soon!')))}
  if((best&&best.n)!==(near&&near.n)){const u=$('use');u.hidden=!best;if(best){const k=el('kbd','','E');u.replaceChildren(k,document.createTextNode(best.n))}}near=best}
function walkable(a){const r=.27;a.x=clamp(a.x,-X+.35,X-.35);a.z=clamp(a.z,ZF+.45,ZB-.4);
  for(const[x0,x1,z0,z1]of solid){const cx=clamp(a.x,x0,x1),cz=clamp(a.z,z0,z1),dx=a.x-cx,dz=a.z-cz,d=Math.hypot(dx,dz);
    if(d>=r)continue;if(d>1e-4){a.x=cx+dx/d*r;a.z=cz+dz/d*r}else{const m=[a.x-x0,x1-a.x,a.z-z0,z1-a.z],i=m.indexOf(Math.min(...m));if(i===0)a.x=x0-r;if(i===1)a.x=x1+r;if(i===2)a.z=z0-r;if(i===3)a.z=z1+r}}
  for(const p of[tea,santa,...pals]){if(p.sit||p.off)continue;const dx=a.x-p.x,dz=a.z-p.z,d=Math.hypot(dx,dz);if(d<.55&&d>1e-4){a.x=p.x+dx/d*.55;a.z=p.z+dz/d*.55}}}
function move(dt){let x=(key.KeyD||key.ArrowRight?1:0)-(key.KeyA||key.ArrowLeft?1:0)+joy.x,y=(key.KeyS||key.ArrowDown?1:0)-(key.KeyW||key.ArrowUp?1:0)+joy.y,l=Math.hypot(x,y);
  if(l>.12)walkIn=0;if(walkIn>0){walkIn-=dt;const s=Math.sin(yaw),c=Math.cos(yaw);x=c;y=s;l=.8;x*=.8;y*=.8;if(me.x>-4.6)walkIn=0}if(!$('ward').hidden||!$('pan').hidden)l=0;if(l>.12&&seat&&!talking)stand();let w=0;
  if(l>.12&&!seat){if(talking)endTalk();if(l>1){x/=l;y/=l;l=1}const s=Math.sin(yaw),c=Math.cos(yaw),dx=x*c+y*s,dz=-x*s+y*c,sp=(key.ShiftLeft?5.4:3.6)*dt;me.x+=dx*sp;me.z+=dz*sp;let a=Math.atan2(dx,dz)-me.ry;a=Math.atan2(Math.sin(a),Math.cos(a));me.ry+=a*Math.min(1,dt*13);w=l}
  me.walk+=(w-me.walk)*Math.min(1,dt*12);if(!seat)walkable(me);
  if(!seat&&(me.vy||me.y>0)){me.y+=me.vy*dt;me.vy-=12.5*dt;if(me.y<=0){me.y=0;me.vy=0}}
  const g=me.z<ZF+2.6&&Math.abs(me.x)<6.05?.2:0;me.g=(me.g||0)+(g-(me.g||0))*Math.min(1,dt*14)}
const cp=new T.Vector3(),ct=new T.Vector3(),gp=new T.Vector3(),gt=new T.Vector3();let snap=true;
function camera(dt){const port=innerWidth<innerHeight;
  if(seat&&seat.k==='desk'&&!FC.state().running){gp.set(port?-2.3:seat.x*.55,port?2.75:2.5,seat.z+(port?2.9:2.1));gt.set(port?-2.3:.2+seat.x*.1,port?1.25:1.75,ZF)}
  else{gt.set(me.x,(me.g||0)+1.12+(me.c.P.mount&&!me.sit?.5:0)+me.y*.4,me.z);let d,L,q=pitch;for(;;q+=.07){const h=Math.cos(q);d=v3.set(Math.sin(yaw)*h,Math.sin(q),Math.cos(yaw)*h);L=dist*(port?1.2:1);{const hx=d.x,hz=d.z,ox=gt.x+7.7,oz=gt.z-7.2,A2=hx*hx+hz*hz,B2=ox*hx+oz*hz,C2=ox*ox+oz*oz-3.4,D2=B2*B2-A2*C2;if(D2>0&&B2<0&&C2>0)L=Math.min(L,(-B2-Math.sqrt(D2))/A2)}
    for(const[o,v,lo,hi]of[[gt.x,d.x,-X+.3,X-.3],[gt.z,d.z,ZF+.3,ZB-.3],[gt.y,d.y,.25,HT-.35]]){if(v>1e-3)L=Math.min(L,(hi-o)/v);if(v<-1e-3)L=Math.min(L,(lo-o)/v)}if(L>=Math.min(2.5,dist)||q>1.25)break}gp.copy(gt).addScaledVector(d,Math.max(L,.9))}
  const k=snap?1:1-Math.pow(seat?.02:.00002,dt);cp.lerp(gp,k);ct.lerp(gt,k);snap=false;cam.position.copy(cp);cam.lookAt(ct);
  me.c.root.visible=cp.distanceTo(ct)>.95||!!seat;const wo=!$('ward').hidden;for(const a of actors)if(a!==me)a.c.root.visible=!a.off&&Math.hypot(a.x-cp.x,a.z-cp.z)>(wo?1.7:.75);
  const ox=wo&&W>700?200:0,oy=wo&&W<=700?Hh*.27:0;if(ox!==vo[0]||oy!==vo[1]||W!==vo[2]||Hh!==vo[3]){vo=[ox,oy,W,Hh];cam.setViewOffset(W,Hh,ox,oy,W,Hh)}}
let vo=[0,0,0,0];

/* ================= Tủ nhân vật ================= */
const LK='gt3d-look-'+(A.me.id||'x');let look={skin:A.worn==null?2:A.worn,hood:A.hood||0,tone:0,hair:0,hc:0};try{Object.assign(look,JSON.parse(localStorage.getItem(LK)||'{}'))}catch(e){}if(!SK.some(k=>k.id===look.skin)||!A.owned(look.skin))look.skin=A.worn==null?2:A.worn;
let tr,ts,tc;function thumb(o,c2){if(!tr){tr=new T.WebGLRenderer({antialias:true,alpha:true});tr.setSize(208,229);ts=new T.Scene();ts.add(new T.HemisphereLight('#fff','#ffd9b5',2.4));const l=new T.DirectionalLight('#fff',1.8);l.position.set(2,4,5);ts.add(l);tc=new T.PerspectiveCamera(28,208/229,.1,20);tc.position.set(0,1.1,4.35);tc.lookAt(0,.87,0)}
  const c=chibi(o);c.root.rotation.y=.42;ts.add(c.root);tr.render(ts,tc);ts.remove(c.root);c2.width=208;c2.height=229;c2.getContext('2d').drawImage(tr.domElement,0,0);c.root.traverse(m=>{if(m.isMesh&&m.geometry!==faceGeo)m.geometry.dispose()})}
function setLook(p){Object.assign(look,p);try{localStorage.setItem(LK,JSON.stringify(look))}catch(e){}dress(me);me.joyT=1.2;if('skin'in p)burst(me.x,1,me.z,14,['#ffd34a','#fff',me.c.s.aura||'#ff8a72'],26);push(1);ward('skin'in p?0:1)}
let wT=0;function ward(re){const w=$('wb'),sc=w.scrollTop,g=el('div','grid'),jobs=[];
  if(!re&&w.querySelector('.grid')){w.querySelectorAll('.grid button').forEach(b=>b.classList.toggle('on',+b.dataset.id===look.skin));w.querySelector('#hoodR').hidden=look.skin!==2;return}
  const sw=(arr,k,txt)=>{const d=el('div','sw'+(txt?' t':''));arr.forEach((c,i)=>{const b=el('button',look[k]===i?'on':'',txt?c:null);b.type='button';if(!txt){b.style.background=c;b.setAttribute('aria-label','Màu '+(i+1))}b.onclick=()=>setLook({[k]:i});d.append(b)});return d};
  const hr=el('div');hr.id='hoodR';hr.hidden=look.skin!==2;hr.append(el('h3','','Màu hoodie'),sw(HOOD,'hood'));
  const own=SK.filter(s=>A.owned(s.id)),lock=SK.filter(s=>!A.owned(s.id)&&s.id!==7),g2=el('div','grid lk');
  own.concat(lock).forEach(s=>{const ok=A.owned(s.id),b=el('button',s.id===look.skin?'on':''),c=el('canvas');b.dataset.id=s.id;b.disabled=!ok;c.width=208;c.height=229;b.type='button';b.append(c,el('span','',s.n));b.onclick=()=>setLook({skin:s.id});(ok?g:g2).append(b);jobs.push([s.id,c])});
  w.replaceChildren(el('h3','','Kiểu tóc'),sw(HAIRN,'hair',1),el('h3','','Màu tóc'),sw(HAIRC,'hc'),el('h3','','Màu da'),sw(SKINC,'tone'),el('span'),hr,el('h3','',`Trang phục của em (${own.length} bộ)`),g);if(lock.length)w.append(el('h3','',`Chưa có (${lock.length} bộ, đổi bằng XP ở Tủ đồ của web)`),g2);w.scrollTop=sc;
  const n=++wT;(function go(){if(n!==wT||!jobs.length)return;for(let i=0;i<3&&jobs.length;i++){const[id,c]=jobs.shift();thumb({...look,skin:id,xm:0},c)}requestAnimationFrame(go)})()}
$('bLook').onclick=()=>{walkIn=0;seat?stand():endTalk();closePan();$('ward').hidden=false;wrap.classList.add('w');ward(1);faceCam=1};$('wx').onclick=()=>{$('ward').hidden=true;wrap.classList.remove('w');faceCam=0};
let faceCam=0;

/* ================= Vòng lặp ================= */
let W=0,Hh=0;function size(){if(W===innerWidth&&Hh===innerHeight)return;W=innerWidth;Hh=innerHeight;R.setSize(W,Hh,false);cam.aspect=W/Hh;cam.fov=W<Hh?66:50;cam.updateProjectionMatrix()}



/* ================= Dữ liệu chung ================= */
const p2=n=>String(n).padStart(2,'0'),dk=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate()),wkS=(n=0)=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7+n*7);return d},hms=s=>{const m=Math.round(s/60);return m<60?m+' phút':(m/60|0)+' giờ'+(m%60?' '+m%60+' phút':'')},mmss=s=>p2(s/60|0)+':'+p2(Math.floor(s%60));
const FC=A.focus,peers=new Map();let myPeer=null,online=false,cfg={goal:5,slots:[]};
const nameTea=()=>[...peers.values()].some(p=>p.owner)||A.me.owner?'Trợ giảng':'Thầy Long';
function btn(t,f,c){const b=el('button',c||'',t);b.type='button';b.onclick=f;return b}
let noteT=0;function note(t,b,f){const n=$('note');n.replaceChildren(el('span','',t));if(b)n.append(btn(b,()=>{n.hidden=true;f()}));n.append(btn('Ẩn',()=>n.hidden=true));n.hidden=false;noteT=12}

/* ================= Thời gian thực: vị trí, trang phục, hành động ================= */
let ev={n:0},sent='',lastS=0,gap=110,busy=false;
const r2=v=>Math.round(v*100)/100;
function state(){const f=FC.state();return{v:1,u:A.me.id||'',n:me.name.slice(0,40),o:A.me.owner?1:0,p:[r2(me.x),r2(me.z),r2(me.ry)],w:me.walk>.1?1:0,s:seat?seat.i:-1,l:[look.skin,look.hood,look.tone,look.hair,look.hc],f:f.running?Math.round((Date.now()+f.left*1000)/1000):0,e:ev}}
function push(force){if(!A.room||!me||!shown||busy)return;const now=performance.now();if(!force&&now-lastS<gap)return;const s=state(),j=JSON.stringify(s);if(j===sent)return;lastS=now;sent=j;busy=true;
  Promise.resolve(A.room.presence(s)).then(()=>{busy=false;gap=Math.max(110,gap*.97)},()=>{busy=false;sent='';gap=Math.min(1500,gap*1.8)})}
function leave(){if(A.room)Promise.resolve(A.room.presence(null)).catch(()=>Promise.resolve(A.room.presence({v:0})).catch(()=>{}));sent=''}
function event(k,to){ev={n:ev.n+1,k,to:to||''};push(1)}
const num=(v,a,b,d=0)=>typeof v==='number'&&isFinite(v)?clamp(v,a,b):d,okAct={hand:1,wave:1,dance:1,five:1,shine:1,jump:1,invite:1};
function onPeers(r){const seen=new Set();for(const p of r.peers){if(p.sameTab){myPeer=p.peer;continue}const s=p.presence;if(!s||s.v!==1||p.kind==='agent')continue;if(p.isMe&&!A.demo)continue;seen.add(p.peer);let a=peers.get(p.peer);const l=Array.isArray(s.l)?s.l:[],lk={skin:SK.some(k=>k.id===l[0])?l[0]:0,hood:num(l[1],0,7)|0,tone:num(l[2],0,4)|0,hair:num(l[3],0,3)|0,hc:num(l[4],0,5)|0},nm=String(s.n||'Bạn mới').slice(0,40),q=Array.isArray(s.p)?s.p:[];
    const tx=num(q[0],-X,X),tz=num(q[1],ZF,ZB),tr=num(q[2],-9,9);
    if(!a){a=actor({name:nm,x:tx,z:tz,ry:tr,look:lk});a.peer=p.peer;a.ev=s.e&&s.e.n|0;peers.set(p.peer,a);burst(tx,1,tz,G_.star,['#ffd23a','#fff'],24);crowd();if(ready)say(a,'Hello everyone!',1)}
    else if(JSON.stringify(a.look)!==JSON.stringify(lk)){a.look=lk;dress(a)}
    a.uid=p.by||String(s.u||'');a.name=nm;const ow=!!s.o;if(ow!==!!a.owner){a.owner=ow;crowd()}a.tag.className='tag'+(ow?' t1':'');a.fend=num(s.f,0,1e11);a.tp=[tx,tz,tr];a.mv=!!s.w;
    const sn=num(s.s,-1,SE.length-1,-1)|0;a.seat=sn;const e=s.e;if(e&&typeof e.n==='number'&&e.n!==a.ev){a.ev=e.n;if(okAct[e.k])react(a,e.k,e.to===myPeer&&myPeer)}}
  for(const[k,a]of peers)if(!seen.has(k)){peers.delete(k);burst(a.x,1,a.z,0,['#fff','#cfe8ff'],14);kill(a);crowd()}count()}
function react(a,k,toMe){if(k==='shine')return doShine(a);if(k==='jump'){if(!a.sit){a.vy=4.3;a.y=.01}return}if(k==='invite'){if(toMe){a.act='wave';a.actT=2;note(a.name+' rủ em cùng tự học','Đi thôi',()=>goStudy())}return}
  a.act=k;a.actT=k==='dance'?5:2.4;if(k==='wave')say(a,'Hello!',1);if(k==='five'){fiveFx(a);if(toMe){me.act='five';me.actT=1.6;me.joyT=2;me.ry=seat?me.ry:Math.atan2(a.x-me.x,a.z-me.z);say(a,'High five!',1);note(a.name+' đập tay với em','Đập tay lại',()=>{ev.n++;event('five',a.peer);me.act='five';me.actT=1.6;fiveFx(a)})}}else if(toMe&&k==='wave')note(a.name+' vẫy chào em','Vẫy lại',()=>{emo('wave')})}
function fiveFx(a){burst((me.x+a.x)/2,1.35,(me.z+a.z)/2,G_.gold,GOLD,26)}
function peerStep(a,dt){const[x,z,r]=a.tp,s=a.seat>=0?SE[a.seat]:null;if(s){a.sit=true;a.x=s.x;a.z=s.z;a.ry=s.ry;a.y=s.y||0;a.vy=0;a.walk=0;a.g=0}else{if(a.sit){a.sit=false;a.y=0}const dx=x-a.x,dz=z-a.z,d=Math.hypot(dx,dz);if(d>4){a.x=x;a.z=z}else{const k=1-Math.pow(.00004,dt);a.x+=dx*k;a.z+=dz*k}
    a.walk+=((d>.05||a.mv?1:0)-a.walk)*Math.min(1,dt*10);let q=r-a.ry;q=Math.atan2(Math.sin(q),Math.cos(q));a.ry+=q*Math.min(1,dt*12);if(a.vy||a.y>0){a.y+=a.vy*dt;a.vy-=12.5*dt;if(a.y<=0){a.y=0;a.vy=0}}
    const g=a.z<ZF+2.6&&Math.abs(a.x)<6.05?.2:0;a.g=(a.g||0)+(g-(a.g||0))*Math.min(1,dt*14)}
  const left=a.fend-Date.now()/1000,t=a.name+(left>0?'':'');const lab=left>0?'Tự học · còn '+Math.ceil(left/60)+' phút':'';if(a.lab!==t+lab){a.lab=t+lab;a.tag.replaceChildren(document.createTextNode(t));if(lab)a.tag.append(el('i','',lab))}}
/* có người thật thì các bạn máy nhường chỗ */
function crowd(){const real=peers.size>0;pals.forEach(p=>{p.off=real;p.c.root.visible=!real;if(real){p.bub.hidden=true}});if(tea)tea.tag.textContent=tea.name=nameTea()}
const taken=i=>pals.some(p=>!p.off&&p.seat===i)||[...peers.values()].some(p=>p.seat===i);
function count(){const n=peers.size+1;$('on').textContent=A.room?(n+' người trong phòng'):'Chưa nối được phòng chung'}
function meet(p){const nm=p.name;me.ry=Math.atan2(p.x-me.x,p.z-me.z);talk({who:nm,en:p.fend>Date.now()/1000?nm+' is studying.':'Say something to '+nm+'!',vi:p.fend>Date.now()/1000?'Bạn đang tự học, em nhắn nhẹ nhàng nhé.':'Em muốn làm gì cùng bạn?',o:[{t:'Vẫy chào',f(){say(me,'Hi, '+nm+'!',1);me.act='wave';me.actT=2.4;event('wave',p.peer);endTalk()}},{t:'Đập tay',f(){me.act='five';me.actT=1.6;me.joyT=1.6;event('five',p.peer);fiveFx(p);endTalk()}},{t:'Rủ cùng tự học',f(){event('invite',p.peer);say(me,'Let\'s study together!',1);endTalk()}},{t:'Nhắn tin cho cả phòng',f(){endTalk();openChat(1);$('ci').value='@'+nm+' '}}]})}

/* ================= Chat chung ================= */
let msgs=[],unread=0,t0=Date.now(),lastMsg=0,seenM={};
function openChat(foc){$('chat').hidden=false;unread=0;badge();$('cl').scrollTop=1e9;if(foc)setTimeout(()=>$('ci').focus(),30)}
function badge(){const b=$('cn');b.hidden=!unread;b.textContent=unread}
$('bChat').onclick=()=>$('chat').hidden?openChat(!mob):($('chat').hidden=true);$('cx').onclick=()=>$('chat').hidden=true;
function drawChat(){const c=$('cl');c.replaceChildren(...(msgs.length?msgs.map(m=>{const p=el('p',m.o?'t1':'');p.append(el('b','',m.n),document.createTextNode(m.t));const d=new Date(m.at);if(!isNaN(d))p.append(el('small','',p2(d.getHours())+':'+p2(d.getMinutes())));if(A.me.owner||m.u===A.me.id)p.append(btn('Xóa',()=>delMsg(m)));return p}):[el('p','sm','Chưa có tin nhắn nào. Chào cả lớp một câu đi em!')]));c.scrollTop=1e9}
function delMsg(m){if(A.db)Promise.resolve(A.db.collection('c3d_chat').doc(m.id).delete()).catch(()=>note('Chưa xóa được, thử lại nhé.'));else{msgs=msgs.filter(x=>x!==m);drawChat()}}
function gotMsg(m){if(seenM[m.id])return;seenM[m.id]=1;if(new Date(m.at).getTime()<Math.max(t0,Date.now()-15000))return;const a=m.u===A.me.id?me:[...peers.values()].find(p=>p.uid&&p.uid===m.u);if(a)say(a,m.t.slice(0,110),1);if($('chat').hidden&&m.u!==A.me.id){unread++;badge()}}
$('cf').onsubmit=e=>{e.preventDefault();const i=$('ci'),t=i.value.trim().slice(0,200);if(!t||Date.now()-lastMsg<900)return;lastMsg=Date.now();const m={u:A.me.id||'',n:me.name.slice(0,40),o:A.me.owner?1:0,t,at:new Date().toISOString()};i.value='';
  if(!A.db){m.id='l'+Date.now();msgs.push(m);drawChat();gotMsg(m);return}
  Promise.resolve(A.db.collection('c3d_chat').add(m)).catch(()=>{i.value=t;note('Tin chưa gửi được, em thử lại nhé.')})};
function chatOn(){drawChat();if(!A.db)return;A.db.collection('c3d_chat').orderBy('at','desc').limit(60).onSnapshot(s=>{msgs=s.docs.map(d=>{const x=d.data()||{};return{id:d.id,u:String(x.u||''),n:String(x.n||'Bạn').slice(0,40),o:!!x.o,t:String(x.t||'').slice(0,200),at:String(x.at||'')}}).filter(m=>m.t).reverse();drawChat();msgs.forEach(gotMsg)},()=>{});
  A.db.collection('c3d').doc('cfg').onSnapshot(s=>{const x=s&&s.data&&s.data();if(x)cfg={goal:num(x.goal,1,60,5),slots:(Array.isArray(x.slots)?x.slots:[]).filter(q=>q&&/^\d\d:\d\d$/.test(q.a)&&/^\d\d:\d\d$/.test(q.b)).slice(0,14).map(q=>({d:num(q.d,0,6)|0,a:q.a,b:q.b}))}},()=>{})}

/* ================= Bảng điều khiển nổi ================= */
let panK='';function pan(k,t){panK=k;endTalkSoft();$('pan').hidden=false;$('pt').textContent=t;const b=$('pb');b.replaceChildren();b.scrollTop=0;$('px').focus({preventScroll:true});return b}
function closePan(){$('pan').hidden=true;panK=''}$('px').onclick=closePan;function endTalkSoft(){if(talking)endTalk()}
$('bHon').onclick=()=>honorPanel();$('bStu').onclick=()=>studyPanel();$('bOut').onclick=()=>A.onExit?A.onExit():note('Đây là bản xem thử nên chưa có trang để quay về.');

/* ================= Bảng vinh danh ================= */
function week(p,k,n){if(k==='h'){let s=0;const d=wkS(n);for(let i=0;i<7;i++){s+=+(p.dm&&p.dm[dk(d)])||0;d.setDate(d.getDate()+1)}return s}return +(p.xp&&p.xp[dk(wkS(n))])||0}
function rank(k,n){return(A.players()||[]).map(p=>({p,v:week(p,k,n)})).filter(r=>r.v>0).sort((a,b)=>b.v-a.v)}
const val=(k,v)=>k==='h'?hms(v):v.toLocaleString('vi-VN')+' XP',lookOf=p=>({skin:SK.some(s=>s.id===p.ou)?p.ou:0,hood:num(p.hc,0,7)|0,tone:p.tone|0,hair:p.hair|0,hc:p.hcol|0});
let hk='h',hw=0;function honorPanel(){const b=pan('hon','Bảng vinh danh tuần');const s=el('div','seg');[['h','Giờ học'],['x','XP kiếm được']].forEach(([k,t])=>s.append(btn(t,()=>{hk=k;if(k==='x')hw=Math.max(hw,-1);honorPanel()},hk===k?'on':'')));
  const a=wkS(hw),z=wkS(hw);z.setDate(z.getDate()+6);const w=el('div','wk'),f=d=>p2(d.getDate())+'/'+p2(d.getMonth()+1),min=hk==='h'?-6:-1;const pb=btn('Tuần trước',()=>{hw--;honorPanel()}),nb=btn('Tuần sau',()=>{hw++;honorPanel()});pb.disabled=hw<=min;nb.disabled=hw>=0;pb.style.opacity=hw<=min?.35:1;nb.style.opacity=hw>=0?.35:1;w.append(pb,el('b','',(hw?'':'Tuần này · ')+f(a)+' – '+f(z)),nb);b.append(s,w);
  const r=rank(hk,hw);if(!r.length){b.append(el('p','','Tuần này chưa có số liệu. Ai vào học trước sẽ đứng đầu bảng!'));return}
  const pd=el('div','pod');[1,0,2].forEach(i=>{const x=r[i],d=el('div','p'+(i+1));if(!x)d.style.visibility='hidden';if(x){const c=el('canvas');thumb({...lookOf(x.p),xm:0},c);d.append(c,el('b','',(i+1)+'. '+x.p.name),document.createTextNode(val(hk,x.v)))}pd.append(d)});b.append(pd);
  const l=el('ol','rk');r.slice(3).forEach((x,i)=>{const q=el('li',x.p.mine?'me':'');q.append(el('span','',i+4),el('span','',x.p.name),el('span','',val(hk,x.v)));l.append(q)});b.append(l);
  if(A.demo)b.append(el('p','sm','Tên và số trong bảng này là số mẫu. Trên web IELTS bảng lấy giờ học và XP thật của lớp.'))}
let podA=[],podK='h',podSig='';function honorBoard(){const h=rank('h',0),x=rank('x',0),h1=h.length?h:rank('h',-1),x1=x.length?x:rank('x',-1);const c=honorTex.ctx,W=1280,H=600;c.fillStyle='#5a1020';c.fillRect(0,0,W,H);c.fillStyle='#7a1a2c';c.fillRect(24,130,604,446);c.fillRect(652,130,604,446);c.textAlign='center';c.fillStyle='#ffd23a';c.font='800 72px "Baloo 2"';c.fillText('Vinh danh tuần '+(h.length||x.length?'này':'trước'),W/2,88);
  [[h1,'h','Giờ học nhiều nhất',326],[x1,'x','XP nhiều nhất',954]].forEach(([r,k,t,cx])=>{c.textAlign='center';c.fillStyle='#fff';c.font='700 44px "Baloo 2"';c.fillText(t,cx,186);r.slice(0,5).forEach((q,i)=>{const y=252+i*70;c.fillStyle=['#ffd23a','#e6eef8','#f0ae72','#ffffffcc','#ffffffcc'][i];c.font='700 42px "Baloo 2"';c.textAlign='left';let n=q.p.name;while(c.measureText(n).width>310&&n.length>4)n=n.slice(0,-2);if(n!==q.p.name)n+='…';c.fillText(i+1+'. '+n,cx-282,y);c.textAlign='right';c.fillText(k==='h'?(q.v/3600).toFixed(1).replace('.',',')+' giờ':q.v.toLocaleString('vi-VN'),cx+282,y)});if(!r.length){c.font='600 36px "Baloo 2"';c.fillStyle='#ffffffcc';c.fillText('Chưa có số liệu',cx,300)}});honorTex.needsUpdate=true;
  const top=(podK==='h'?h1:x1).slice(0,3),sig=podK+top.map(q=>q.p.id+q.v+q.p.ou).join();if(sig===podSig)return;podSig=sig;podA.forEach(kill);podA=top.map((q,i)=>{const a=actor({name:(i+1)+'. '+q.p.name,x:-8.95,z:podZ[i],ry:PI/2,look:lookOf(q.p)});a.g=podH[i]+.03;a.tag.append(el('i','',val(podK,q.v)));a.stat=1;a.act=i?'clap':'hand';a.actT=1e9;a.joyT=1e9;return a})}
setInterval(()=>{if(shown&&ready){podK=podK==='h'?'x':'h';honorBoard()}},18000);

/* ================= Giờ tự học ================= */
const DN=['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'];let task='';try{task=localStorage.getItem('c3d-task')||''}catch(e){}
function slotNow(){const d=new Date(),h=p2(d.getHours())+':'+p2(d.getMinutes());return cfg.slots.find(s=>s.d===d.getDay()&&s.a<=h&&h<s.b)}
function goStudy(){if(seat&&seat.k!=='sleigh')return studyPanel();if(seat)stand();let i=[12,13,14,15].find(i=>!taken(i));if(i==null)i=[...Array(12).keys()].find(i=>!taken(i));if(i==null)return note('Hết chỗ ngồi rồi, em chờ một chút nhé.');sit(i);if(SE[i].k==='desk'){endTalk();studyPanel()}}
function studyPanel(){const f=FC.state(),b=pan('stu','Giờ tự học'),g=(cfg.goal||5)*3600,w=FC.week();
  const s0=slotNow();if(s0)b.append(el('p','','Đang giờ tự học chung của lớp đến '+s0.b+'. '+[...peers.values()].filter(p=>p.fend>Date.now()/1000).length+' bạn khác đang học.'));
  b.append(el('h3','','Mục tiêu tuần: '+hms(w)+' / '+cfg.goal+' giờ'));const br=el('div','bar'),i=el('i');i.style.width=Math.min(100,w/g*100)+'%';br.append(i);b.append(br);
  if(f.running){b.append(el('p','','Đồng hồ đang chạy, còn '+mmss(f.left)+'. Đứng dậy thì đồng hồ dừng.'),btn('Dừng đồng hồ',()=>{FC.pause();closePan()},'big'))}
  else{let m=f.min||25;b.append(el('h3','','Học bao lâu?'));const sg=el('div','seg');[15,25,45,60].forEach(v=>{const q=btn(v+' phút',()=>{m=v;sg.querySelectorAll('button').forEach(z=>z.className='');q.className='on'},v===m?'on':'');sg.append(q)});b.append(sg,el('h3','','Em sẽ học gì?'));const inp=el('input');inp.maxLength=80;inp.placeholder='Ví dụ: ôn 20 từ Week 4';inp.value=task;inp.setAttribute('aria-label','Việc sẽ học');b.append(inp,btn('Bắt đầu tự học',()=>{task=inp.value.trim();try{localStorage.setItem('c3d-task',task)}catch(e){}closePan();if(!seat||seat.k==='sleigh'){goStudy();closePan()}FC.start(m);say(me,'Let\'s focus!',1);push(1)},'big'))}
  b.append(el('h3','','Lịch tự học chung'));if(!cfg.slots.length)b.append(el('p','sm',A.me.owner?'Chưa có lịch. Thầy thêm khung giờ bên dưới.':'Thầy chưa đặt lịch tự học chung.'));
  cfg.slots.slice().sort((a,b)=>(a.d+6)%7-(b.d+6)%7||(a.a<b.a?-1:1)).forEach(s=>{const p=el('div','wk');p.append(el('b','',DN[s.d]+' · '+s.a+' – '+s.b));if(A.me.owner)p.append(btn('Xóa',()=>{cfg.slots=cfg.slots.filter(x=>x!==s);saveCfg()}));b.append(p)});
  if(A.me.owner){b.append(el('h3','','Thầy đặt lịch và mục tiêu'));const r=el('div','row'),d=el('select'),a=el('input'),z=el('input');DN.forEach((n,i)=>{const o=el('option','',n);o.value=i;d.append(o)});d.value=2;a.type=z.type='time';a.value='20:00';z.value='21:00';d.setAttribute('aria-label','Thứ');a.setAttribute('aria-label','Từ');z.setAttribute('aria-label','Đến');r.append(d,a,z,btn('Thêm',()=>{if(!a.value||!z.value||a.value>=z.value)return note('Giờ kết thúc phải sau giờ bắt đầu.');cfg.slots.push({d:+d.value,a:a.value,b:z.value});saveCfg()}));const q=el('div','wk'),gi=el('input');gi.type='number';gi.min=1;gi.max=60;gi.value=cfg.goal;gi.setAttribute('aria-label','Mục tiêu giờ mỗi tuần');q.append(el('b','','Mục tiêu giờ mỗi tuần'),gi,btn('Lưu',()=>{cfg.goal=clamp(+gi.value||5,1,60);saveCfg()}));b.append(r,q)}}
function saveCfg(){studyPanel();if(A.db)Promise.resolve(A.db.collection('c3d').doc('cfg').set({goal:cfg.goal,slots:cfg.slots})).catch(()=>note('Chưa lưu được lịch, thầy thử lại nhé.'))}
$('fp').onclick=()=>FC.pause();let wasRun=false,slotTold='';function studyTick(){const f=FC.state();$('fbar').hidden=!f.running;if(f.running){$('ft').textContent=mmss(f.left);$('fs').textContent=task?task.slice(0,34):'Đang tự học';$('arc').style.strokeDashoffset=100-100*f.left/(f.min*60)}
  if(wasRun&&!f.running){if(f.done){me.act='clap';me.actT=3;me.joyT=3;doShine(me);event('shine');note('Xong một phiên tự học '+f.min+' phút. Giỏi lắm!','Học tiếp',()=>FC.start(f.min))}push(1)}wasRun=f.running;
  const s=slotNow(),k=s?dk(new Date())+s.a:'';if(s&&slotTold!==k&&!f.running&&$('note').hidden){slotTold=k;note('Đến giờ tự học chung ('+s.a+' – '+s.b+')','Vào học',goStudy)}
  if(noteT>0&&(noteT-=.5)<=0)$('note').hidden=true}

/* ================= Ông già Noel ================= */
let santa,sq=0,sw=0;const SQ=[['What do we put on top of the Christmas tree?','Mình đặt gì trên đỉnh cây thông?',['A star','A stocking','A snowball'],0,'Yes! A bright, shining star.'],['Which animal pulls Santa\'s sleigh?','Con vật nào kéo xe của ông?',['A horse','A reindeer','A cat'],1,'Right! My reindeer are over there. You can ride the sleigh!'],['What do you say on December 25th?','Ngày 25/12 mình nói câu gì?',['Happy birthday!','Good luck!','Merry Christmas!'],2,'Merry Christmas to you too!'],['"I\'m going to ___ presents." Which word fits?','Từ nào điền vào chỗ trống?',['wrap','rap','ramp'],0,'Correct! Wrap presents means gói quà.']];
function santaTalk(){santa.busy=8;santa.ry=Math.atan2(me.x-santa.x,me.z-santa.z);me.ry=santa.ry+PI;const q=SQ[sq++%SQ.length];say(santa,'Ho ho ho! '+q[0]);santa.act='wave';santa.actT=2;talk({who:'Ông già Noel',en:'Ho ho ho! '+q[0],vi:q[1],o:q[2].map((t,i)=>({t,f(n,b){if(i!==q[3]){n.className='no';tip(b,'Chưa đúng, em thử câu khác nhé.');return}n.className='yes';b.querySelectorAll('.op button').forEach(e=>e.disabled=true);say(me,t);me.joyT=2;quest('san');setTimeout(()=>{say(santa,q[4]);santa.joyT=2;burst(me.x,2.2,me.z,G_.conf,RB,50);burst(me.x,1.6,me.z,G_.gold,GOLD,30);tip(b,q[4],1);b.querySelector('.op').append(btn('Câu khác',santaTalk,'go'))},1200)}}))})}
const WP=[[-5.2,5.4],[-.5,5.3],[3.1,5.6],[-.5,6.4]];function santaStep(dt){const a=santa;if(a.busy>0){a.busy-=dt;a.walk+=(0-a.walk)*dt*8;return}const p=WP[sw],dx=p[0]-a.x,dz=p[1]-a.z,d=Math.hypot(dx,dz);if(d<.15){sw=(sw+1)%WP.length;a.busy=rnd(3,7);if(Math.random()<.5)say(a,'Ho ho ho! Merry Christmas!',1);return}a.x+=dx/d*dt*.95;a.z+=dz/d*dt*.95;a.walk+=(.6-a.walk)*dt*5;let q=Math.atan2(dx,dz)-a.ry;q=Math.atan2(Math.sin(q),Math.cos(q));a.ry+=q*Math.min(1,dt*5)}

/* ================= Vòng lặp ================= */
let last=0,tt=0,acc=0,fr=0,slow=0,ready=false;
function frame(now){raf=requestAnimationFrame(frame);const raw=(now-last)/1000||.016,dt=Math.min(.05,raw);last=now;tt+=dt;size();
  move(dt);if(faceCam&&!seat){const a=me.ry+.35;let d=a-yaw;d=Math.atan2(Math.sin(d),Math.cos(d));yaw+=d*Math.min(1,dt*5);pitch+=(.12-pitch)*Math.min(1,dt*5);dist+=((me.c.P.mount?4.4:3.5)-dist)*Math.min(1,dt*5)}
  if(!talking&&!seat){let d=0-tea.ry;const n=Math.hypot(me.x-tea.x,me.z-tea.z);if(n<3.5)d=Math.atan2(me.x-tea.x,me.z-tea.z)-tea.ry;d=Math.atan2(Math.sin(d),Math.cos(d));tea.ry+=d*Math.min(1,dt*4)}
  santaStep(dt);for(const p of peers.values())peerStep(p,dt);for(const a of actors)if(!a.off)pose(a,dt,tt);else a.tag.style.visibility=a.bub.style.visibility='hidden';
  for(const f of anim)f(tt,dt);camera(dt);findNear();cam.updateMatrixWorld();fxRun(dt);for(const a of actors)if(!a.off)label(a);push();R.render(S,cam);
  acc+=raw;fr++;if(acc>.5){studyTick();const fps=fr/acc;acc=fr=0;if(!document.hidden&&raw<.4){slow=fps<30?slow+1:Math.max(0,slow-1);if(slow>5&&(qual>.35||pr>1)){slow=0;qual=Math.max(.35,qual*.7);if(pr>1){pr=Math.max(1,pr*.8);R.setPixelRatio(pr);W=0}}}}}

async function start(){
  try{await Promise.race([Promise.all(['800 40px "Baloo 2"','600 40px "Baloo 2"','40px "Patrick Hand"'].map(f=>document.fonts.load(f,'Aăâđ'))),new Promise(r=>setTimeout(r,3500))])}catch(e){}
  boardTex=canvasTex(1500,560,()=>{});buildRoom();plane(boardTex,7.6,2.837,-.9,2.42,ZF+.175,0,1);fxInit();
  board('Merry Christmas, class!',['Today: Let\'s talk about movies|Hôm nay: nói về phim','1. Say hello to your teacher|Chào thầy','2. Take a seat|Ngồi vào chỗ','3. Find Santa and answer him|Tìm ông già Noel']);
  tea=actor({name:'Thầy Long',x:3.45,z:-5.6,look:{skin:3,hair:0,hc:0,tone:1,xm:1}});tea.g=.2;
  const pal=(i,name,look,lines)=>{const p=actor({name,x:seats[i][0],z:seats[i][1]+.8,ry:PI,sit:true,look,lines});p.seat=i;pals.push(p)};
  pal(1,'Mai',{skin:20,hair:2,hc:1,tone:0},['Hi! Have you seen the new cartoon?','Bạn xem phim hoạt hình mới chưa?',[['Yes, I have! It was hilarious.','Right? My favourite part was the ending!'],['Not yet. What\'s it about?','It\'s about a cat who wants to fly.']]]);
  pal(3,'Bin',{skin:9,hair:0,hc:0,tone:2},['Hey! Are you free on Saturday?','Thứ Bảy này bạn rảnh không?',[['Yes, I am. Why?','How about seeing a movie together?'],['Sorry, I\'m busy.','No problem. Maybe next time!']]]);
  pal(4,'Na',{skin:17,hair:3,hc:3,tone:0},['Do you watch movies with subtitles?','Bạn có xem phim bật phụ đề không?',[['Yes, English subtitles help me a lot.','Me too! I learn new words every day.'],['No, I just listen.','Wow, your listening must be good!']]]);
  pal(6,'Tí',{skin:43,hair:0,hc:0,tone:1},['What\'s your favourite movie?','Bạn thích phim nào nhất?',[['It\'s a comedy about a funny family.','Sounds good! I want to watch it.'],['I\'m a big fan of action movies.','Cool! I love the fight scenes.']]]);
  santa=actor({name:'Ông già Noel',x:-3,z:5.4,ry:0,look:{skin:13,hair:0,hc:3,tone:0}});
  me=actor({name:A.me.name||'Em',x:rnd(-1.6,1),z:rnd(5,5.8),ry:PI,look,me:1});yaw=.12;pitch=.3;dist=5;
  quest();honorBoard();crowd();count();size();chatOn();if(!mob&&innerWidth>1100)openChat();
  if(A.room){A.room.onPeers(onPeers);if(A.room.onConnection)A.room.onConnection(c=>{if(c){sent='';push(1)}})}
  $('load').remove();ready=true;last=performance.now();raf=requestAnimationFrame(frame);push(1);setTimeout(()=>say(tea,'Merry Christmas! Come in, please.',1),900)}
addEventListener('pagehide',()=>{if(shown)leave()});
start().catch(e=>{console.error(e);$('lt')&&($('lt').textContent='Lớp chưa mở được trên máy này: '+e.message)});
const dbg={get me(){return me},get peers(){return peers},get S(){return S},sit,stand,ask,setLook,doShine,honorPanel,studyPanel,shine,openChat,SK,SE,info:R.info,honorBoard,set yaw(v){yaw=v},set pitch(v){pitch=v},set dist(v){dist=v},stopIn(){walkIn=0},rank};

return{show(){shown=true;host.style.display='';last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(frame);push(1)},hide(){shown=false;host.style.display='none';cancelAnimationFrame(raf);if(FC.state().running&&!A.keep)FC.pause();leave()},dbg}}
return{open(A){if(inst){inst.show();return inst}return inst=mount(A)},get inst(){return inst}}})();
