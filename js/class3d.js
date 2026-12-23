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

/* gọn: mỗi lúc chỉ một việc nổi bật */
.i{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}#bMore .i{stroke-width:4}
#goal{display:flex;align-items:center;gap:11px;background:var(--sun);border-radius:99px;padding:5px 20px 5px 6px;min-height:50px;box-shadow:0 4px 0 #2b244030}#goal b{font-size:19px;font-weight:800}
#gn{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:conic-gradient(#1f8f86 var(--p,0%),#2b244026 0);font-size:14px;font-weight:800;position:relative;isolation:isolate}#gn::before{content:"";position:absolute;inset:5px;border-radius:50%;background:var(--paper);z-index:-1}
#ql{list-style:none;margin:0;padding:9px 16px;background:var(--paper);border-radius:18px;box-shadow:0 4px 0 #2b244026;font-size:15px;line-height:1.75}#ql li::before{content:"";display:inline-block;width:11px;height:11px;border-radius:50%;border:2px solid var(--teal);margin-right:9px;vertical-align:-1px}#ql .ok{color:#6d6780}#ql .ok::before{background:var(--teal)}
#btns{display:flex!important;flex-wrap:nowrap;gap:2px;background:var(--paper);border-radius:18px;padding:3px;box-shadow:0 4px 0 #2b244026;position:relative;max-width:none!important}#btns>button{background:none!important;color:inherit;box-shadow:none;display:grid;justify-items:center;gap:0;font-size:12.5px!important;line-height:1.2;padding:5px 11px!important;min-height:48px;border-radius:15px;position:relative}#btns>button:hover{background:#2b244010!important}
#bChat b{position:absolute;right:4px;top:2px;margin:0;padding:0 6px;font-size:12px}
#more{position:absolute;right:0;top:calc(100% + 8px);background:var(--paper);border-radius:16px;padding:5px;box-shadow:0 4px 0 #2b244030;display:grid;width:max-content;z-index:4}#more button{background:none;box-shadow:none;display:flex;gap:10px;align-items:center;font-size:15px}
.q2{display:flex;gap:8px}#aM{width:48px;height:48px;padding:0;display:grid;place-items:center;border-radius:50%}#aM[aria-expanded=true]{background:var(--ink);color:#fff}#aQ{min-height:48px;padding:6px 18px}
@media(hover:hover) and (pointer:fine){#stick{display:none}#chat{bottom:16px}}@media(pointer:coarse){#wrap kbd{display:none}}
@media(max-width:700px){#top{flex-wrap:nowrap;gap:6px;left:8px;right:8px}#goal b{font-size:15px}#goal{padding-right:13px;gap:7px;min-height:44px}#gn{width:34px;height:34px;font-size:12px}#goal b{white-space:nowrap;font-size:14px}#goal{padding-right:10px;gap:5px}#btns>button{padding:4px 7px!important;font-size:11px!important;min-height:44px}#btns>button .i{width:20px;height:20px}#fbar{position:fixed;top:72px;left:50%;transform:translateX(-50%)}.lf{flex:1}#emo{grid-template-columns:auto auto}#bOut{grid-column:auto!important}#more button{font-size:14px!important}}
#wrap.t .lf,#wrap.t #btns{visibility:hidden}
`;
const HTML=`<div id="wrap"><canvas id="gl" aria-label="Phòng học 3D"></canvas>
<div id="tags"></div>
<div id="top"><div class="lf"><button id="goal" type="button" aria-expanded="false" aria-controls="ql"><span id="gn"></span><b id="gt"></b></button><ul id="ql" hidden></ul></div>
<div id="fbar" hidden><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15"/><circle id="arc" cx="18" cy="18" r="15" pathLength="100"/></svg><div><b id="ft"></b><span id="fs"></span></div><button id="fp" type="button">Dừng</button></div>
<div id="btns"><button id="bChat" type="button"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H10l-5 4v-4H4z"/></svg><span>Chat</span><b id="cn" hidden></b></button><button id="bLook" type="button"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3l4 3 4-3 5 4-3 4-2-1v11H8V10l-2 1-3-4z"/></svg><span>Tủ đồ</span></button><button id="bStu" type="button"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/></svg><span>Tự học</span></button><button id="bHon" type="button"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v4M8 20h8"/></svg><span>Hạng</span></button><button id="bMore" type="button" aria-expanded="false"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12h.01M12 12h.01M18 12h.01"/></svg><span>Thêm</span></button><div id="more" hidden><button id="bSnd" type="button"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11"/></svg><span>Giọng đọc: bật</span></button><button id="bOut" type="button"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9"/></svg><span>Rời phòng</span></button></div></div></div>
<div id="note" hidden></div>
<div id="stick" aria-label="Cần điều khiển di chuyển"><div id="knob"></div></div>
<div id="acts"><button id="use" type="button" hidden></button><div class="r" id="emo" hidden><button id="aH" type="button"><kbd>1</kbd>Giơ tay</button><button id="aW" type="button"><kbd>2</kbd>Vẫy</button><button id="aD" type="button"><kbd>3</kbd>Nhảy múa</button><button id="aJ" type="button"><kbd>Space</kbd>Nhảy</button></div><div class="q2"><button id="aM" type="button" aria-label="Biểu cảm" aria-expanded="false"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8.500 14.500a4.500 4.500 0 0 0 7 0M9 9.500h.01M15 9.500h.01"/></svg></button><button id="aQ" type="button"></button></div></div>
<section id="chat" hidden aria-label="Chat chung"><header><b>Chat chung</b><span id="on"></span><button id="cx" type="button">Đóng</button></header><div id="cl"></div><form id="cf"><input id="ci" maxlength="200" autocomplete="off" placeholder="Say something…" aria-label="Tin nhắn"><button type="submit">Gửi</button></form></section>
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
  if(k<.5)return .5+.5*sin(p.x*210.+p.z*210.)*sin(p.y*230.);
  if(k<1.5){float a=atan(p.x,p.z)*26.;return .5+.5*sin(a+abs(fract(p.y*26.)-.5)*5.);}
  if(k<2.5)return n3(vec3(p.x*85.,p.y*26.,p.z*85.))*.7+n3(p*150.)*.3;
  if(k<3.5)return n3(p*120.);
  if(k<4.5)return n3(p*vec3(18.,60.,18.));
  if(k<6.5)return n3(p*90.);
  if(k<7.5)return n3(vec3(atan(p.x,p.z)*34.,p.y*3.,length(p.xz)*4.));
  if(k<8.5)return .5;
  return .5+.5*sin((p.x+p.y)*150.);}`)
  .replace('#include <color_fragment>',`#include <color_fragment>
float mk=vMt.z,gr=grain(mk),far=smoothstep(3.2,9.,vViewPosition.z);gr=mix(gr,.5,far);
float am=mk<.5?.1:mk<1.5?.3:mk<2.5?.42:mk<3.5?.16:mk<4.5?.05:mk<5.5?.02:mk<6.5?.12:mk<7.5?.2:mk<8.5?0.:.16;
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

/* ================= Khuôn mặt ================= */
function shapeHead(g){const P=g.attributes.position;for(let i=0;i<P.count;i++){let x=P.getX(i),y=P.getY(i),z=P.getZ(i);const d=Math.max(0,-y/.42),t=1-.2*d*d-.06*d;x*=t;z*=1-.1*d*d;if(z>0){const ck=Math.exp(-Math.pow((Math.abs(x)-.2)/.12,2)-Math.pow((y+.12)/.12,2));z+=ck*.012;z+=Math.exp(-Math.pow(x/.1,2)-Math.pow((y+.36)/.07,2))*.02}P.setXYZ(i,x,y,z)}g.computeVertexNormals();return g}
function face(kind,girl){return M('f'+kind+girl,()=>{
  const c=document.createElement('canvas');c.width=c.height=768;const x=c.getContext('2d');x.scale(1.5,1.5);x.lineCap='round';x.lineJoin='round';const E=(a,b,w,h,f)=>{x.fillStyle=f;x.beginPath();x.ellipse(a,b,w,h,0,0,7);x.fill()},S=(w,cl,f)=>{x.lineWidth=w;x.strokeStyle=cl;x.beginPath();f();x.stroke()};
  for(const s of[-1,1]){const ex=256+s*92,ey=258;
    const bl=x.createRadialGradient(256+s*150,338,2,256+s*150,338,48);bl.addColorStop(0,'rgba(244,92,84,.42)');bl.addColorStop(1,'rgba(244,92,84,0)');x.fillStyle=bl;x.fillRect(256+s*150-60,280,120,120);
    for(let i=0;i<4;i++)E(256+s*(128+i*15),322+(i%2)*9,2.1,2,'rgba(176,92,58,.33)');
    if(kind==='shut'||kind==='joy'){const j=kind==='joy';S(11,'#2a1a1c',()=>x.arc(ex,j?ey+26:ey-10,40,(j?1.14:.14)*PI,(j?1.86:.86)*PI));if(!j)for(let i=0;i<3;i++)S(5,'#2a1a1c',()=>{const a=(.16+i*.1)*PI,q=s>0?a:PI-a;x.moveTo(ex+CO(q)*40,ey-10+SI(q)*40);x.lineTo(ex+CO(q)*55,ey-10+SI(q)*54)})}
    else{const W=46,H=49;x.save();x.beginPath();x.moveTo(ex-s*W,ey+6);x.quadraticCurveTo(ex-s*W*.7,ey-H,ex+s*3,ey-H);x.quadraticCurveTo(ex+s*W,ey-H+3,ex+s*(W+4),ey-4);x.quadraticCurveTo(ex+s*W*.72,ey+H,ex,ey+H-2);x.quadraticCurveTo(ex-s*W*.8,ey+H-6,ex-s*W,ey+6);x.closePath();x.fillStyle='#fffdfa';x.fill();x.clip();
        const ix=ex-s*3,iy=ey+1,g=x.createRadialGradient(ix,iy+13,4,ix,iy,33);g.addColorStop(0,'#b97a44');g.addColorStop(.55,'#7a4524');g.addColorStop(1,'#2f170e');E(ix,iy,35,38,g);x.globalAlpha=.4;for(let i=0;i<30;i++){const q=i/30*7;S(1.5,i%2?'#e0a566':'#4a2412',()=>{x.moveTo(ix+CO(q)*15,iy+SI(q)*16);x.lineTo(ix+CO(q)*33,iy+SI(q)*36)})}x.globalAlpha=1;E(ix,iy,16,17.5,'#120a0a');const sh=x.createLinearGradient(0,ey-H,0,ey-6);sh.addColorStop(0,'rgba(40,20,20,.55)');sh.addColorStop(1,'rgba(40,20,20,0)');x.fillStyle=sh;x.fillRect(ex-60,ey-60,120,60);E(ix+10,iy-13,9,10.5,'#fff');E(ix-11,iy+13,4.6,5,'rgba(255,255,255,.85)');x.restore();
        S(9.5,'#24161a',()=>{x.moveTo(ex-s*(W+1),ey+3);x.quadraticCurveTo(ex-s*W*.7,ey-H-1,ex+s*3,ey-H-1);x.quadraticCurveTo(ex+s*W,ey-H+2,ex+s*(W+8),ey-9)});S(3,'rgba(90,45,40,.55)',()=>{x.moveTo(ex-s*W*.6,ey+H-9);x.quadraticCurveTo(ex,ey+H+2,ex+s*W*.75,ey+H-16)});S(3.2,'rgba(140,80,62,.5)',()=>{x.moveTo(ex-s*W*.7,ey-H-4);x.quadraticCurveTo(ex+s*4,ey-H-17,ex+s*W,ey-H-1)});
        for(let i=0;i<(girl?5:3);i++)S(girl?5:4.2,'#24161a',()=>{const u=i/(girl?4:2),px=ex+s*(W*.35+u*W*.72),py=ey-H+4+u*u*31;x.moveTo(px,py);x.quadraticCurveTo(px+s*7,py-5,px+s*(12+u*5),py-(girl?17:11)+u*4)})}
    for(let i=0;i<13;i++){const u=i/12,px=ex-s*36+s*u*78,py=ey-72-SI(.35+u*2.5)*15+u*9+(kind==='joy'?-7:0);S(5.4-u*2.2,'rgba(58,34,30,.8)',()=>{x.moveTo(px,py+5);x.quadraticCurveTo(px+s*5,py,px+s*11,py+1)})}}
  x.fillStyle='rgba(150,70,52,.4)';for(const s of[-1,1])E(256+s*10,331,4.4,2.6,'rgba(140,62,48,.5)');
  if(kind==='talk'||kind==='joy'){x.beginPath();x.moveTo(214,364);x.quadraticCurveTo(256,357,298,364);x.quadraticCurveTo(290,424,256,424);x.quadraticCurveTo(222,424,214,364);x.closePath();x.fillStyle='#7c2230';x.fill();x.save();x.clip();x.fillStyle='#fffaf4';x.fillRect(210,352,92,20);E(256,424,30,20,'#e8707a');x.restore();S(5,'#b4524e',()=>{x.moveTo(212,363);x.quadraticCurveTo(256,355,300,363)});S(6,'#cf6a62',()=>{x.moveTo(219,384);x.quadraticCurveTo(228,427,256,427);x.quadraticCurveTo(284,427,293,384)})}
  else{x.beginPath();x.moveTo(216,364);x.quadraticCurveTo(240,364,256,369);x.quadraticCurveTo(272,364,296,364);x.quadraticCurveTo(256,406,216,364);x.closePath();x.fillStyle='#d9766c';x.fill();S(4,'#8a3a3a',()=>{x.moveTo(206,358);x.quadraticCurveTo(256,392,306,358)});E(262,386,12,3,'rgba(255,255,255,.35)')}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return new T.MeshStandardMaterial({map:t,transparent:true,depthWrite:false,roughness:.35,envMapIntensity:.5})})}
const faceGeo=shapeHead(new T.SphereGeometry(.4235,40,30,PI/2-.86,1.72,PI/2-.72,1.5)),headGeo=()=>M('hdg',()=>shapeHead(new T.SphereGeometry(.42,44,34)));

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

/* ================= Dựng 1 nhân vật ================= */
const lath=(k,p,n=32)=>M('la'+k,()=>new T.LatheGeometry(p.map(q=>new T.Vector2(q[0],q[1])),n));
const TOR=()=>lath('tor',[[.001,.235],[.17,.238],[.212,.25],[.222,.3],[.214,.38],[.208,.44],[.22,.53],[.236,.61],[.226,.665],[.17,.71],[.1,.735],[.092,.75]]);
/* lọn tóc: giọt dẹt cong ôm theo đầu */
const lockG=()=>M('lockg',()=>{const g=new T.SphereGeometry(.1,7,8),P=g.attributes.position;for(let i=0;i<P.count;i++){const y=P.getY(i)/.1,w=y>0?1-y*y*.35:1-Math.pow(Math.abs(y),1.6)*.35;P.setXYZ(i,P.getX(i)*w*.92,P.getY(i)*2.05,P.getZ(i)*.42*w-Math.pow(y,2)*.055)}g.computeVertexNormals();return g});
function hairSet(st){return M('hs'+st,()=>{const out=[new Build(),new Build()],o=new T.Object3D(),L=lockG(),put=(a,e,sc,dn,k,tw=0,r=.455)=>{const n=new T.Vector3(Math.sin(a)*CO(e)*1.04,SI(e)*.99,CO(a)*CO(e));o.position.copy(n).multiplyScalar(r);o.up.set(0,1,0);o.lookAt(o.position.clone().add(n));o.rotateZ(tw);o.rotateX(dn);o.scale.set(sc,sc,1);o.updateMatrix();out[k].add(L.clone().applyMatrix4(o.matrix),'#fff')};let n=0;const R0=q=>((Math.sin(q*127.1)*43758.5)%1+1)%1;
  for(let r=0;r<4;r++){const e=1.18-r*.34,m=[7,12,15,16][r];for(let i=0;i<m;i++){const a=i/m*TAU+r*.2,front=CO(a)>.5&&r>1;if(front)continue;put(a,e-(r>2&&st?.12:0),1.02+R0(++n)*.2,.1+r*.03,n%2,(R0(n+9)-.5)*.5)}}
  const lo=st===3?5:st===0?1:2;for(let r=0;r<lo;r++){const m=15;for(let i=0;i<m;i++){const a=(st===0?1.02:.95)+i/(m-1)*(TAU-(st===0?2.04:1.9));put(a,st===0?.13-(Math.cos(a)<-.35?.26:0):-.12-r*.3,(st===0?.72:1)+R0(++n)*.2,.06,n%2,(R0(n+3)-.5)*.32,.45+(st===3?r*.012:0))}}
  /* mái */
  const bg=st===0?[[-.95,.42,-.5],[-.66,.5,-.55],[-.36,.55,-.5],[-.05,.56,-.38],[.26,.55,-.3],[.56,.52,.35],[.86,.44,.5]]:[[-.92,.4,-.35],[-.62,.47,-.22],[-.32,.5,-.12],[0,.5,0],[.32,.5,.12],[.62,.47,.22],[.92,.4,.35]];bg.forEach((q,i)=>put(q[0],q[1],1.02,.16,i%2,q[2],.462));[-.8,-.4,0,.4,.8].forEach((a,i)=>put(a,.86,1.15,.12,(i+1)%2,(st===0?-.35:0)+a*.3,.468));
  if(st===0)[[.1,1.35,.5],[-.5,1.3,-.2],[.9,1.25,.8]].forEach((q,i)=>put(q[0],q[1],.8,-.5,i%2,q[2],.5));return out.map(b=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(b.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(b.n,3));return g})})}
const skullG=()=>M('skull',()=>{const g=new T.SphereGeometry(.445,30,22),P=g.attributes.position,v=new T.Vector3();for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);const f=Math.max(0,Math.cos(Math.atan2(v.x,v.z))),line=f>.3?.2:-.17;if(v.y<line)v.multiplyScalar(.8);P.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();return g});
/* áo choàng xếp nếp, có lớp lót và viền */
const capeG=(w,dr)=>M('cp'+w+dr,()=>{const g=new T.PlaneGeometry(1,1,46,16),P=g.attributes.position;for(let i=0;i<P.count;i++){const u=P.getX(i)*2,t=.5-P.getY(i),a=PI+u*(1.42+.1*t),r=.225+t*w+Math.sin(u*15)*.024*t*(1+t)-dr;P.setXYZ(i,Math.sin(a)*r,-t*(.74-dr),Math.cos(a)*r*(.86+.14*t)-.02)}g.computeVertexNormals();return g});
const capeR=()=>M('cpr',()=>{const p=[];for(let i=0;i<=46;i++){const u=i/23-1,a=PI+u*1.52,r=.485+Math.sin(u*15)*.048;p.push(new T.Vector3(Math.sin(a)*r,-.74,Math.cos(a)*r-.02))}return new T.TubeGeometry(new T.CatmullRomCurve3(p),92,.017,7)});
const capeS=k=>M('cps'+k,()=>{const p=[];for(let i=0;i<=8;i++){const t=i/8,a=PI+k*(1.42+.1*t),r=.228+t*.26+Math.sin(k*15)*.024*t*(1+t);p.push(new T.Vector3(Math.sin(a)*r,-t*.74,Math.cos(a)*r*(.86+.14*t)-.02))}return new T.TubeGeometry(new T.CatmullRomCurve3(p),18,.015,7)});
/* lông vũ */
const feaG=()=>M('feag',()=>{const g=new T.PlaneGeometry(1,1,6,10),P=g.attributes.position;for(let i=0;i<P.count;i++){const u=P.getX(i)*2,t=clamp(P.getY(i)+.5,0,1),w=Math.pow(Math.abs(Math.sin(PI*Math.min(1,.1+t*.9))),.6)*.115*(t>.96?.4:1);P.setXYZ(i,u*w,t,-u*u*.035-t*t*.1)}g.computeVertexNormals();return g});
function wingMesh(k,c,big){const W=new Cut('feather'),n=big?11:9,L=big?.92:.66;for(let l=0;l<3;l++)for(let i=0;i<n-l;i++){const u=i/(n-1-l),a=(big?1.18:1.02)-u*(big?1.95:1.7),ln=L*(1-l*.27)*(1-Math.pow(u,1.7)*.45),bx=k*(.05+(1-u)*(.2-l*.03)),by=.1+(1-u)*.13-u*.06;W.add(feaG(),l===2?c[1]:l===1?c[(i%2)]:c[0],bx,by,.012*l-.004*i,0,0,-k*(PI/2-a),1.05+l*.12,ln,1)}W.add(cap(.034,.3),c[1],k*.15,.2,.035,0,0,-k*.95);return W.mesh()}
function crownTo(H,s,y){const t=s.tall,n=t?8:6,m=GOLDC[s.crown]?'metal':s.crown==='#d8f4ff'||s.crown==='#f2fcff'?'gem':'metal',r=.262;H.as(m,cyl(r,r-.012,.085,34),s.crown,0,y+.035,0);H.as(m,tor(r,.014),s.crown,0,y-.004,0,PI/2);H.as(m,tor(r+.002,.014),s.crown,0,y+.078,0,PI/2);
  for(let i=0;i<n;i++){const a=i/n*TAU,h=t?(i%2?.17:.27):.15,sx=Math.sin(a),cz=Math.cos(a);H.as(m,M('cpt'+h,()=>{const g=new T.ConeGeometry(.072,h,4);g.scale(1,1,.3);return g}),s.crown,sx*(r+.012),y+.075+h/2,cz*(r+.012),0,a,0);H.as(m,sph(.021,10,8),s.crown,sx*(r+.014),y+.085+h,cz*(r+.014));H.as('gem',oct(.032),s.gem,sx*(r+.012),y+.037,cz*(r+.012),0,a,0,1,1.25,.6);H.as('gem',sph(.011,8,6),'#ffffff',Math.sin(a+PI/n)*(r+.008),y+.037,Math.cos(a+PI/n)*(r+.008))}
  if(m==='metal')H.as('velvet',M('crv',()=>new T.SphereGeometry(.24,22,10,0,TAU,0,PI/2)),t?'#8a1226':'#a3182f',0,y+.03,0,0,0,0,1,.62,1)}
const ANIM={9:1,18:1,19:1,20:1,21:1,22:1,23:1,24:1,25:1,26:1,27:1,14:1,8:1,10:1};
function chibi(o){ // o={skin,hood,tone,hair,hc}
  const s=SK.find(k=>k.id===o.skin)||SK[2],top=s.top==='hood'?HOOD[o.hood||0]:s.top,tone=SKINC[o.tone||0],hc=HAIRC[o.hc||0],shoe=s.shoe||'#3a2c3a',an=ANIM[s.id],lux=!!s.crown,dark=(c,l)=>'#'+new T.Color(c).offsetHSL(0,0,l).getHexString();
  const ty=an?'fur':s.fur?'velvet':s.wool?'knit':lux||s.cape?'velvet':s.hoodie||s.scarf?'knit':s.id===28?'metal':'cloth',V=1.27;
  const root=new T.Group(),bodyG=new T.Group(),TG=new T.Group(),head=new T.Group(),P={};root.add(bodyG);bodyG.add(TG);TG.scale.y=V;
  const B=new Cut(ty),H=new Cut('cloth'),G=new Build(),HG=new Build();
  // cổ, thân, hông
  B.as('skin',cyl(.082,.092,.12,18),tone,0,.755,0);B.as(ty,TOR(),top,0,0,0,0,0,0,1,1,.8);B.as(an?'fur':'cloth',lath('hip',[[.001,.21],[.14,.215],[.2,.25],[.214,.3],[.21,.34]]),s.pants,0,0,0,0,0,0,1,1,.82);
  if(!an&&!s.dress&&!s.belt&&s.id!==28){B.as(ty,tor(.222,.017),dark(top,-.05),0,.268,0,PI/2,0,0,1,.8,1)}
  if(!an&&!s.hoodie&&!s.scarf&&!s.collar&&!s.num&&!s.tie&&!s.fur&&!s.dress){B.as(ty,tor(.108,.026),dark(top,-.06),0,.722,0,PI/2,0,0,1,.92,1)}
  /* chi tiết may: hàng cúc và nẹp áo cho đồ vua chúa, đường chỉ và túi cho đồ thường */
  if(lux&&!s.dress&&s.id!==28){B.as('cloth',box(.016,.4,.01),dark(top,-.12),0,.5,.186);for(let i=0;i<4;i++)for(const k of[-1,1])B.as('metal',sph(.017,10,8),'#f2c14e',k*(.05+i*.006),.38+i*.085,.184);for(const k of[-1,1]){B.as('metal',lath('ep',[[.001,.03],[.06,.026],[.082,.006],[.084,-.008]]),'#f2c14e',k*.215,.685,0,0,0,-k*.35,1,1,1.05);for(let i=0;i<7;i++){const a=i/6*PI-PI/2;B.as('metal',cap(.0085,.032),'#ffd84a',k*(.232+Math.cos(a)*.066),.655,Math.sin(a)*.08)}B.as('metal',tor(.052,.006,PI*1.3),'#f2c14e',k*.115,.565,.178,0,k*.25,k*.7)}B.as('metal',tor(.219,.011),'#f2c14e',0,.262,0,PI/2,0,0,1,.8,1)}
  if(s.id<4&&s.id!==2){for(const k of[-1,1])B.as('cloth',rb(.085,.085,.012,.005),dark(top,-.05),k*.1,.39,.178,0,k*.2);if(s.id===3)for(let i=0;i<3;i++)B.as('leather',sph(.013,8,6),'#fff6e6',0,.42+i*.085,.184)}
  if(s.dress){B.as(lux?'velvet':'cloth',M('skirt',()=>{const g=new T.CylinderGeometry(.2,.4,.36,72,8,true),q=g.attributes.position;for(let i=0;i<q.count;i++){const a=Math.atan2(q.getX(i),q.getZ(i)),t=.5-q.getY(i)/.36,f=1+Math.sin(a*14)*.055*t;q.setX(i,q.getX(i)*f);q.setZ(i,q.getZ(i)*f)}g.computeVertexNormals();return g}),top,0,.265,0);B.as('metal',tor(.4,.012),'#f2c14e',0,.09,0,PI/2);B.as('feather',M('skirt2',()=>new T.CylinderGeometry(.21,.36,.2,48,1,true)),dark(top,.06),0,.36,0);for(let i=0;i<10;i++){const a=i/10*TAU;B.as('gem',oct(.016),s.gem||'#fff',Math.sin(a)*.362,.265,Math.cos(a)*.362)}}
  if(s.belly)B.as('fur',sph(.17,20,16),s.belly,0,.475,.062,0,0,0,.95,1.2,.8);
  if(s.hoodie){B.as('knit',M('hoodb',()=>new T.TorusGeometry(.155,.062,14,30)),top,0,.705,-.03,PI/2-.2);B.as('knit',sph(.14,18,12),dark(top,-.04),0,.66,-.17,0,0,0,1.15,.9,.55);B.as('knit',rb(.25,.12,.045,.02),dark(top,-.07),0,.375,.165);B.as('cloth',rb(.25,.008,.05,.003),dark(top,-.16),0,.436,.166);for(const k of[-1,1]){B.as('cloth',cap(.009,.12),'#ffffff',k*.055,.585,.193,.08);B.as('metal',cyl(.011,.011,.03,8),'#c9ced6',k*.055,.51,.2);B.as('metal',tor(.014,.005),'#c9ced6',k*.055,.655,.186)}}
  if(s.patch){B.as('knit',box(.1,.09,.012),'#7f9db0',.09,.5,.176,0,.2,.2);B.as('knit',box(.09,.08,.012),'#a86f45',-.1,.4,.176,0,-.2,-.2);for(let i=0;i<4;i++){B.as('cloth',cap(.004,.018),'#fff3dd',.05+i*.027,.548-i*-.005,.186,0,0,.2);B.as('cloth',cap(.004,.018),'#fff3dd',-.135+i*.025,.442-i*.005,.186,0,0,-.2)}}
  if(s.belt){B.as('leather',M('bel',()=>new T.CylinderGeometry(.226,.228,.062,34,1,true)),s.belt,0,.335,0,0,0,0,1,1,.83);B.as('metal',tor(.04,.01),'#f2c14e',0,.335,.196,0,0,PI/4,1.05,1.05,1);B.as('metal',box(.035,.008,.012),'#f2c14e',0,.335,.2)}
  if(s.fur){B.as('fur',tor(.225,.036),'#ffffff',0,.262,0,PI/2,0,0,1,.83,1);B.as('fur',cap(.034,.33),'#ffffff',0,.5,.176);B.as('fur',tor(.125,.045),'#ffffff',0,.71,0,PI/2);for(let i=0;i<2;i++)B.as('leather',sph(.018,10,8),'#231a1e',0,.45+i*.12,.215)}
  if(s.buttons)for(let i=0;i<3;i++)B.as('leather',sph(.024,10,8),s.buttons,0,.38+i*.1,.186,0,0,0,1,1,.6);
  if(s.stripe)for(const k of[-1,1])for(let i=0;i<4;i++)B.as('fur',M('strp',()=>{const g=new T.TorusGeometry(.215,.016,6,14,1.05);return g}),s.stripe,0,.35+i*.092,0,PI/2,0,k>0?-.55:PI-.5,1.03,.86,1.5);
  if(s.scarf){B.as('knit',tor(.14,.058),s.scarf,0,.715,0,PI/2);B.as('knit',tor(.15,.05),dark(s.scarf,.05),0,.675,.01,PI/2+.1);B.as('knit',rb(.1,.28,.045,.02),s.scarf,.1,.53,.2,-.08,0,.12);for(let i=0;i<5;i++)B.as('cloth',cap(.007,.035),dark(s.scarf,-.05),.098+i*.018,.375+i*.002,.218)}
  if(s.collar){const er=lux||s.beret;B.as(er?'fur':'cloth',tor(.165,er?.062:.045),s.collar,0,.695,0,PI/2);if(er)for(let i=0;i<9;i++){const a=i/9*TAU;B.as('fur',cap(.008,.022),'#2a2024',Math.sin(a)*.208,.7+(i%2)*.018,Math.cos(a)*.208)}if(lux){B.as('metal',oct(.03),'#f2c14e',0,.655,.225,0,0,0,1.2,1.2,.6);B.as('gem',oct(.024),s.gem,0,.655,.236)}}
  if(s.bell){B.as('leather',tor(.13,.024),'#d81f33',0,.7,0,PI/2);B.as('metal',sph(.042,16,12),'#ffc52e',0,.652,.155);B.as('leather',box(.05,.006,.01),'#5a3a10',0,.645,.196)}
  if(s.tie){for(const k of[-1,1]){B.as('cloth',rb(.085,.055,.02,.008),'#ffffff',k*.055,.705,.115,.4,k*.35,-k*.5)}B.as('cloth',tor(.13,.027),s.tie,0,.69,0,PI/2);B.as('cloth',sph(.03,10,8),s.tie,0,.64,.17);for(const k of[-1,1])B.as('cloth',rb(.05,.17,.018,.008),s.tie,k*.045,.55,.19,-.05,0,k*.32)}
  if(s.pack){B.as('cloth',rb(.36,.36,.19,.07),s.pack,0,.5,-.25);B.as('cloth',rb(.28,.15,.07,.03),dark(s.pack,.1),0,.42,-.345);B.as('metal',box(.16,.008,.01),'#dfe5ee',0,.475,-.385);B.as('leather',tor(.04,.01,PI),'#25304a',0,.68,-.24);for(const k of[-1,1])B.as('leather',cap(.024,.3),dark(s.pack,-.08),k*.135,.55,.168,-.06)}
  if(s.sack){B.as('leather',sph(.25,20,16),'#a87443',0,.5,-.36,0,0,0,1,1.05,.85);B.as('leather',sph(.09),'#a87443',0,.77,-.34);B.as('metal',tor(.072,.016),'#f2c14e',0,.72,-.35,PI/2)}
  if(s.pads)for(const k of[-1,1])for(let i=0;i<3;i++)B.as(s.id===29?'gem':'metal',M('pad',()=>new T.SphereGeometry(.125,18,9,0,TAU,0,PI/2)),s.pads,k*(.245+i*.022),.675-i*.036,0,0,0,-k*(.5+i*.12),1-i*.04,.72,1);
  if(s.id===28||s.id===29){B.as(s.id===29?'gem':'metal',M('brst',()=>new T.SphereGeometry(.2,22,14,-1.15+PI/2,2.3,.55,1.5)),s.pads,0,.53,-.002,0,PI,0,1.13,1.1,.96);for(let i=0;i<4;i++)B.as('metal',tor(.219-i*.001,.012),s.id===29?'#e3ebff':'#f2c14e',0,.29+i*.042,0,PI/2,0,0,1,.83,1);B.as('gem',oct(.045),s.gem,0,.56,.2)}
  if(s.rainbow)['#ff4545','#ff9f2e','#ffe23d','#3fd16b','#36b6ff','#9a5cff'].forEach((c,i)=>{const y=.655-i*.062,r=[.226,.236,.224,.21,.21,.219][i];B.raw=1;B.as('knit',M('rnb'+i,()=>new T.CylinderGeometry(r+.007,([.236,.224,.21,.21,.219,.224][i])+.007,.062,34,1,true)),c,0,y,0,0,0,0,1,1,.8);G.add(tor(.78-i*.055,.03,PI),c,0,.52,-.24,0,0,0,1,1/V,1)});
  if(s.neon){for(const k of[-1,1]){G.add(cap(.007,.34),s.neon[0],k*.105,.5,.178);G.add(cap(.007,.34),s.neon[1],k*.12,.5,-.17)}G.add(tor(.221,.006),s.neon[1],0,.44,0,PI/2,0,0,1,.82,1);G.add(oct(.03),s.neon[0],0,.58,.18)}
  if(s.stars)for(const p of[[-.12,.56],[.1,.45],[.13,.62],[-.06,.36],[.02,.66]])G.add(oct(.014),'#ffffff',p[0],p[1],.18);
  if(s.num){B.raw=1;const w='#fff',bx=(a,b,c,d,r=0)=>{B.as('cloth',box(c,d,.014),w,a,b,.184,0,0,r);B.as('cloth',box(c,d,.014),w,-a,b,-.184,0,0,-r)};if(s.num===7){bx(0,.6,.17,.04);bx(.02,.49,.045,.23,-.35)}else{bx(0,.62,.15,.04);bx(0,.5,.15,.04);bx(-.06,.56,.04,.13);bx(.06,.49,.04,.27)}for(const k of[-1,1])B.as('cloth',box(.012,.36,.09),w,k*.222,.47,0);B.as('cloth',tor(.105,.018),w,0,.728,0,PI/2)}
  if(s.wool)for(let i=0;i<64;i++){const u=(i+.5)/64,a=i*2.4,y=.28+u*.42,r=.2+Math.sin(u*PI)*.02;B.as('fur',sph(.05,9,7),i%4?top:'#ffffff',Math.sin(a)*r,y,Math.cos(a)*r*.8,0,0,0,1,.85,1)}
  if(s.rtail)for(let l=0;l<2;l++)['#1f9350','#ffc52e','#2f6fe0','#e0222f','#1f9350'].forEach((c,i)=>{B.raw=1;B.as('feather',feaG(),c,(i-2)*.03,.3+l*.03,-.17-l*.03,-.62-l*.2,0,(2-i)*.3,1.1,.52-l*.1,1)});
  if(s.quill){for(let i=0;i<1;i++)B.as('metal',cap(.013,.75),'#f2c14e',.36,.62,-.2,.1,0,-.35);for(let i=0;i<9;i++)for(const k of[-1,1])B.as('feather',feaG(),i%2?'#ffffff':'#35c49a',.4+i*.025,.72+i*.045,-.2,.1,0,-.35-k*(.75-i*.05),.8,.2-i*.008,1)}
  if(s.book){B.as('leather',rb(.3,.34,.07,.02),'#8a1a2a',.34,.44,.16,0,-.5);B.raw=1;B.as('cloth',rb(.27,.31,.075,.01),'#fff3c0',.346,.44,.162,0,-.5);B.as('metal',tor(.05,.009),'#f2c14e',.325,.45,.205,0,-.5);G.add(rb(.2,.004,.08,.001),'#fff0a0',.35,.6,.165,0,-.5)}
  if(s.tn){B.as('leather',rb(.2,.2,.1,.03),'#7a4a26',-.28,.38,-.02);B.as('metal',sph(.014,8,6),'#f2c14e',-.28,.37,.036);B.as('leather',cap(.014,.44),'#5a3318',0,.53,.185,-.05,0,.78);for(let i=0;i<3;i++)B.as('cloth',cap(.012,.03),'#8a5a2a',.03,.42+i*.1,.186,0,0,PI/2)}
  if(s.eq)for(const k of[-1,1])for(let i=0;i<5;i++)G.add(rb(.055,.24+Math.abs(2-i)*-.05+.16,.03,.014),i%2?'#ffd34a':'#ff5a7a',k*(.36+i*.09),.6+i*.04,-.26);
  TG.add(B.mesh());if(G.p.length)TG.add(G.mesh(matG,false,false));
  // áo choàng, cánh, đuôi
  if(s.cape){const g=new T.Group(),C=new Cut('velvet');C.as('velvet',capeG(.28,0),s.cape[0]);C.as('cloth',capeG(.28,.012),dark(s.cape[1],-.08));C.as(GOLDC[s.cape[1]]?'metal':'cloth',capeR(),s.cape[1]);for(const k of[-1,1])C.as(GOLDC[s.cape[1]]?'metal':'cloth',capeS(k),s.cape[1]);for(const k of[-1,1])C.as('metal',sph(.026,12,9),'#f2c14e',k*.14,-.005,.125);C.as('metal',cap(.006,.24),'#f2c14e',0,-.02,.142,0,0,PI/2);
    if(s.stars)for(let i=0;i<26;i++){const u=(i*.618%1)*2-1,t=.12+(i*37%80)/100,a=PI+u*1.4,r=.238+t*.28+Math.sin(u*15)*.024*t*(1+t);C.as('gem',oct(.013+(i%3)*.005),'#ffffff',Math.sin(a)*r,-t*.74,Math.cos(a)*r*(.86+.14*t)-.03)}
    else if(lux)for(let i=0;i<7;i++){const u=(i-3)/3.4,a=PI+u*1.4,r=.232+.8*.28+Math.sin(u*15)*.035;C.as('metal',oct(.03),s.cape[1],Math.sin(a)*(r+.016),-.6,Math.cos(a)*(r+.016)*.97-.02,0,a,0,.8,1.5,.3)}
    g.position.y=.7*V;g.add(C.mesh());bodyG.add(g);P.cape=g}
  if(s.wings||s.fan){P.wings=[];for(const k of[-1,1]){const g=new T.Group();g.position.set(k*.08,.56*V,-.19);g.add(wingMesh(k,s.wings||s.fan,!!s.fan));bodyG.add(g);P.wings.push(g)}}
  if(s.kite){const g=new T.Group(),K=new Build();K.add(box(.42,.42,.02),'#ff5a4a',0,0,0,0,0,PI/4);K.add(box(.2,.2,.025),'#ffd34a',0,0,0,0,0,PI/4);for(let i=0;i<4;i++)K.add(M('kt',()=>new T.ConeGeometry(.05,.1,3)),['#4a90d9','#ffd34a','#4fa876','#ff8a72'][i],0,-.38-i*.12,0);g.add(K.mesh(matC,false));bodyG.add(g);P.kite=g}
  if(s.ball){const g=new T.Group(),K=new Cut('leather');K.add(sph(.13,24,18),'#ffffff');M('ico',()=>new T.IcosahedronGeometry(1,0));const q=memo.ico.attributes.position,seen={};for(let i=0;i<q.count;i++){const k=[q.getX(i),q.getY(i),q.getZ(i)].map(v=>v.toFixed(2)).join();if(seen[k])continue;seen[k]=1;K.add(sph(.045,10,8),'#1c1c24',q.getX(i)*.096,q.getY(i)*.096,q.getZ(i)*.096)}g.add(K.mesh());root.add(g);P.ball=g}
  if(s.mount){const g=new T.Group(),K=new Cut('fur'),w='#fff6e4',go='#f2b92e';K.raw=1;const f=(...a)=>K.as('fur',...a),m=(...a)=>K.as('metal',...a);f(sph(.36,26,20),w,0,.64,-.05,0,0,0,.9,.82,1.75);f(sph(.3,22,16),w,0,.68,.36,0,0,0,1,1.05,.95);K.as('velvet',M('sad',()=>new T.CylinderGeometry(.345,.36,.6,30,1,true,-PI*.62,PI*1.24)),'#b3182c',0,.62,-.05,-PI/2,PI,0,1,1,.96);for(const z of[-.35,.25])m(tor(.352,.018),go,0,.62,z,0,0,0,.98,.95,1);m(rb(.3,.05,.36,.02),go,0,.94,-.05);
    for(let r=0;r<3;r++)for(let i=0;i<18;i++){const a=i/18*TAU+r*.17,R1=.3+r*.07;f(lockG(),r===1?'#ffdf90':r?go:'#e8a01e',Math.sin(a)*R1,1.0+Math.cos(a)*R1,.66-r*.11,0,0,-a,1.15,1.25,1.3)}
    f(sph(.27,26,20),w,0,1,.72,0,0,0,1,.96,.95);f(sph(.13,18,14),'#ffffff',0,.92,.93,0,0,0,1.25,.8,.9);K.as('leather',sph(.045,12,9),'#c4566a',0,.985,1.04,0,0,0,1.3,.8,.8);K.as('leather',tor(.05,.007,PI),'#8a4a4a',.045,.93,1.045,0,0,PI);K.as('leather',tor(.05,.007,PI),'#8a4a4a',-.045,.93,1.045,0,0,PI);
    for(const k of[-1,1]){K.as('gem',sph(.046,14,10),'#fffdf6',k*.115,1.06,.945,0,0,0,1,1,.6);K.as('gem',sph(.034,12,9),'#5a3414',k*.112,1.055,.968,0,0,0,1,1,.6);K.as('gem',sph(.017,10,8),'#140a08',k*.11,1.055,.986,0,0,0,1,1,.6);K.as('gem',sph(.009,6,5),'#ffffff',k*.1,1.072,.996);f(sph(.085,14,10),go,k*.24,1.27,.66,0,0,0,1,1,.5);f(sph(.05,10,8),'#ffc9c4',k*.24,1.27,.7,0,0,0,1,1,.4);const wg=wingMesh(k,['#fff8e8','#ffe6a0'],1);const wp=wg.geometry;wp.scale(1.05,1.05,1);wp.rotateY(k*.5);wg.position.set(k*.27,.82,-.05);g.add(wg)}
    for(let i=0;i<9;i++)f(sph(.045,10,8),w,Math.sin(i*.5)*.08,.7+i*.062,-.66-Math.sin(i*.36)*.18);f(sph(.11,14,10),go,-.07,1.27,-.68,0,0,0,1,1.35,1);g.add(K.mesh());P.ml=[];
    for(const k of[-1,1])for(const z of[-1,1]){const l=new T.Group(),b=new Cut('fur');b.raw=1;b.as('fur',lath('lleg',[[.001,.06],[.12,.03],[.13,-.06],[.09,-.2],[.085,-.3],[.001,-.34]],18),w);b.as('fur',sph(.115,16,12),go,0,-.36,.035,0,0,0,1,.55,1.25);for(let i=0;i<3;i++)b.as('leather',sph(.02,8,6),'#fff',(i-1)*.055,-.375,.17);l.position.set(k*.19,.43,z*.36);l.add(b.mesh());g.add(l);P.ml.push(l)}root.add(g);P.mount=g}
  if(s.tail){const g=new T.Group(),t=new Cut('fur'),c=s.tc;t.raw=1;const tube=(k,p,r)=>M('tl'+k,()=>new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q=>new T.Vector3(...q))),26,r,10));
    if(s.tail==='cat'){const sc=s.id===8||s.id===21;t.as(sc?'leather':'fur',tube('cat',[[0,0,0],[.03,.02,-.14],[.09,.14,-.24],[.08,.3,-.24],[.02,.42,-.17]],sc?.05:.045),c);t.add(sph(.052,12,9),s.stripe||(sc?'#f2b92e':dark(c,.12)),.02,.43,-.165,0,0,0,1,1.3,1);if(s.stripe)for(const q of[[.055,.08,-.205],[.09,.2,-.25],[.07,.32,-.232]])t.add(tor(.047,.012),s.stripe,q[0],q[1],q[2],PI/2.2);if(s.id===22)for(let i=0;i<9;i++)t.as('hair',lockG(),c,(i%3-1)*.05,-.02-(i/3|0)*.1,-.1-(i%2)*.03,.35,0,(i%3-1)*.25,.8,1.5,1)}
    if(s.tail==='thin')t.as('skin',tube('thin',[[0,-.02,0],[.05,-.03,-.14],[-.04,.02,-.28],[.05,.1,-.4],[0,.2,-.46]],.019),c),s.id===19&&t.as('hair',sph(.045,10,8),c,0,.2,-.46,0,0,0,1,1.5,1);
    if(s.tail==='puff')for(let i=0;i<12;i++){const a=i*2.4;t.add(sph(.052,9,7),c,Math.sin(a)*.05,.02+(i/12-.5)*.11,-.05+Math.cos(a)*.045)}
    if(s.tail==='curl')t.as('skin',tube('curl',[[0,0,0],[.05,.03,-.05],[0,.08,-.08],[-.05,.04,-.1],[0,0,-.13],[.05,.04,-.16]],.017),c);
    g.position.set(0,.33*V,-.16);g.add(t.mesh());bodyG.add(g);P.tail=g}
  // tay: vai, tay áo, cổ tay, bàn tay có ngón
  const limb=(x,y,f)=>{const g=new T.Group(),b=new Cut(ty);f(b);g.position.set(x,y,0);g.add(b.mesh());bodyG.add(g);return g},paw=an&&s.id!==21;
  const arm=k=>limb(k*.232,.645*V,b=>{const cx=k*.034,sl=s.num||s.id===41;b.as(ty,lath('sl'+(s.dress?1:0),s.dress?[[.001,.075],[.07,.06],[.098,.015],[.1,-.03],[.075,-.07],[.06,-.1]]:[[.001,.072],[.055,.062],[.079,.02],[.078,-.05],[.069,-.13],[.066,-.2],[.063,-.245],[.052,-.25]],20),top,0,0,0,0,0,k*.13);
      if(sl||s.dress)b.as('skin',cap(.047,.2),tone,cx*.8,-.16,0,0,0,k*.13);if(sl)b.as('cloth',tor(.073,.01),'#ffffff',k*.012,-.1,0,PI/2,0,0);
      if(s.fur)b.as('fur',tor(.066,.033),'#ffffff',cx,-.245,0,PI/2);else if(lux&&!s.dress)b.as('metal',tor(.066,.013),'#f2c14e',cx,-.235,0,PI/2),b.as(ty,tor(.068,.02),dark(top,.05),cx*.95,-.205,0,PI/2);else if(!sl&&!s.dress&&!paw)b.as('knit',tor(.062,.014),dark(top,-.06),cx,-.24,0,PI/2);
      if(s.neon)G2.push([k,cx]);const gl=s.id===15?'#d81f33':s.id===28?'#f2c14e':paw?dark(top,-.02):tone,mt=s.id===15?'knit':s.id===28?'metal':paw?'fur':'skin',hy=-.305,hx=k*.043;
      b.as(mt,sph(.056,16,12),gl,hx,hy,0,0,0,0,.72,1.06,1);if(paw||s.id===15){b.as(mt,sph(.05,12,9),gl,hx,hy-.035,.012,0,0,0,.8,.9,1.05);b.as(mt,cap(.019,.03),gl,hx-k*.012,hy+.002,.055,.7);if(paw)for(let i=0;i<3;i++)b.as('skin',sph(.011,8,6),'#ffb6c4',hx-k*.036,hy-.045,(i-1)*.024)}
      else{for(let i=0;i<4;i++)b.as(mt,cap(.0135,.038+(i===1||i===2?.008:0)),gl,hx-k*.006,hy-.062,(i-1.5)*.0265,(i-1.5)*-.08,0,-k*.1);b.as(mt,cap(.0155,.034),gl,hx-k*.012,hy-.012,.056,.75,0,-k*.1)}});
  const G2=[];
  const leg=k=>limb(k*.105,.29*V,b=>{b.as(an?'fur':'cloth',lath('lg',[[.001,.06],[.075,.05],[.098,.0],[.094,-.08],[.08,-.17],[.079,-.25],[.074,-.262],[.05,-.262]],20),s.pants,0,0,0);if(s.num){b.as('skin',cyl(.062,.055,.14,16),tone,0,-.2,0);b.as('knit',cyl(.066,.062,.13,16),s.num===7?'#e0222f':'#7cc8f5',0,-.26,0)}
      else if(!an)b.as('cloth',tor(.077,.012),dark(s.pants,-.05),0,-.252,0,PI/2);const pw=an&&!s.shoe,sc=pw?dark(s.pants,-.02):shoe,m=pw?'fur':s.id===28?'metal':'leather';
      b.as(m,lath('sh',[[.001,.07],[.066,.062],[.082,.03],[.088,-.012],[.086,-.034]],22),sc,0,-.31,-.012,0,0,0,1,1,1.02);b.as(m,sph(.09,20,14),sc,0,-.33,.07,0,0,0,.98,.62,1.22);if(!pw){b.as('leather',rb(.178,.03,.285,.013),s.num?'#ffffff':'#1d1518',0,-.363,.04);for(let i=0;i<3;i++)b.as('cloth',cap(.0065,.055),'#fffdf6',0,-.272-i*.013,.06+i*.028,0,0,PI/2);b.as(m,tor(.07,.011),dark(sc,.07),0,-.248,-.01,PI/2)}else for(let i=0;i<3;i++)b.as('skin',sph(.017,8,6),'#ffe4e0',(i-1)*.045,-.335,.172)});
  P.aL=arm(1);P.aR=arm(-1);P.lL=leg(1);P.lR=leg(-1);G2.forEach(([k,cx])=>{const q=new Build();q.add(tor(.075,.008),s.neon[0],cx*.8,-.16,0,PI/2);q.add(tor(.072,.008),s.neon[1],cx,-.215,0,PI/2);(k>0?P.aL:P.aR).add(q.mesh(matG,false,false))});
  // đầu
  const y=.38,tp=y+.4,fz=.42,hc2=dark(s.hairc||hc,.03),hood=an&&s.id!==8;head.position.y=.69*V+.005;head.scale.setScalar(.86);
  H.as('skin',headGeo(),tone,0,y,0,0,0,0,1.06,.96,1);H.as('skin',sph(.042,16,12),tone,0,y-.075,.408,0,0,0,1,.85,.85);H.as('skin',sph(.024,10,8),tone,.028,y-.085,.402);H.as('skin',sph(.024,10,8),tone,-.028,y-.085,.402);
  for(const k of[-1,1]){H.as('skin',sph(.082,16,12),tone,k*.43,y-.045,-.01,0,k*.35,0,.42,1.1,.85);H.as('skin',tor(.04,.011,PI*1.4),dark(tone,-.09),k*.462,y-.04,.008,0,k*1.35,k>0?-.6:.6)}
  const hair=hairSet(o.hair||0);
  if(!hood){H.as('hair',skullG(),dark(s.hairc||hc,-.03),0,y,0,0,0,0,1.05,.98,1.02);const cov=s.hat||s.beret||s.grad||o.xm&&!s.crown;const h1=s.hairc||hc;hair.forEach((g,i)=>H.as('hair',cov?M('cov'+(o.hair||0)+i,()=>{const q=g.clone(),P1=q.attributes.position;for(let j=0;j<P1.count;j++){const yy=P1.getY(j);if(yy>.2){const sc=Math.max(.5,1-(yy-.2)*1.05);P1.setX(j,P1.getX(j)*sc);P1.setZ(j,P1.getZ(j)*sc);P1.setY(j,.2+(yy-.2)*.7)}}return q}):g,i?hc2:h1,0,y,0,0,0,0,1.03,.97,1.01))}
  else{/* mũ trùm hình thú, lót lông quanh mặt */const hcol=s.hairc&&s.id!==10?s.hairc:s.id===10?'#ffffff':top;H.as('fur',M('khood',()=>{const g=new T.SphereGeometry(.5,38,28),q=g.attributes.position,v=new T.Vector3();for(let i=0;i<q.count;i++){v.fromBufferAttribute(q,i);const f=Math.sqrt(Math.pow(v.x/.345,2)+Math.pow((v.y+.03)/.335,2));if(v.z>0&&f<1){const n=v.x/.345,m=(v.y+.03)/.335,l=Math.max(f,.001);v.x=n/l*.345;v.y=m/l*.335-.03;v.z=.335-Math.pow(Math.abs(v.x),2)*.3}if(v.y<-.36)v.multiplyScalar(.86);q.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();return g}),hcol,0,y+.005,0,0,0,0,1.04,1,1);H.as('fur',tor(.345,.032),s.belly||dark(hcol,.1),0,y-.025,.315,0,0,0,1.03,.98,1.3);[[-.42,.5,-.4],[-.14,.54,-.2],[.14,.54,.12],[.42,.5,.4]].forEach((q,i)=>H.as('hair',lockG(),i%2?dark(hc,.03):hc,Math.sin(q[0])*.38,y+.215,Math.cos(q[0])*.4,-.35,q[0],q[2],.95,.85,1))}
  if(!hood){if(o.hair===1){for(let i=0;i<14;i++){const a=i*2.4,u=i/14;H.as('hair',lockG(),i%2?hc2:hc,Math.sin(a)*.1,y+.5+u*.14,-.06+Math.cos(a)*.1,CO(a)*.9,0,-SI(a)*.9,.95,.75,1.3)}H.as('hair',sph(.13,18,14),hc,0,y+.55,-.06);H.as('cloth',tor(.1,.028),'#ff6b57',0,y+.455,-.05,PI/2)}
    if(o.hair===2)for(const k of[-1,1]){H.as('cloth',tor(.045,.022),'#ffc53d',k*.47,y-.04,-.13,0,0,k*.9);for(let j=0;j<5;j++)for(let i=0;i<2;i++)H.as('hair',sph(.075-j*.008,12,9),(i+j)%2?hc2:hc,k*(.5+(i?.025:-.02)),y-.12-j*.085,-.12+(i?.03:-.03),0,0,k*(i?.5:-.5),1,.95,1)}
    if(o.hair===3)H.as('hair',rb(.76,.6,.2,.1,9),dark(hc,-.02),0,y-.22,-.26)}
  if(s.crown)crownTo(H,s,tp-.005);
  if(s.halo){HG.add(tor(.27,.018),s.halo,0,tp+(s.crown?.42:.3),0,PI/2);HG.add(tor(.32,.005),s.halo,0,tp+(s.crown?.42:.3),0,PI/2)}
  const cone2=(k,p)=>lath(k,p,30);
  if(s.hat==='santa'||s.hat==='elf'){const e=s.hat==='elf';for(let i=0;i<26;i++){const a=i/26*TAU;H.as('fur',sph(.075,10,8),e?'#d81f33':'#ffffff',Math.sin(a)*.415,y+.225+(i%2)*.012,Math.cos(a)*.4)}H.as(e?'cloth':'velvet',M('hat'+(e?1:0),()=>{const g=new T.CylinderGeometry(.02,.405,e?.82:.66,34,16,true),q=g.attributes.position,hh=e?.82:.66;for(let i=0;i<q.count;i++){const t=clamp(q.getY(i)/hh+.5,0,1),b=Math.pow(t,1.7),r=(1-t*t*.35)/(1-t*.95)*(1-t*.95),bul=1+Math.sin(t*PI)*.2;let X0=q.getX(i)*bul+b*b*.34,Y0=q.getY(i)-(e?b*.02:b*b*.2),Z0=q.getZ(i)*bul-b*.12+Math.sin(t*16)*.008;q.setXYZ(i,X0,Y0,Z0)}g.computeVertexNormals();return g}),s.hc,0,y+.225+(e?.41:.33),0);H.as(e?'metal':'fur',sph(e?.05:.09,16,12),e?'#ffc52e':'#ffffff',.34,y+.225+(e?.8:.46),-.12)}
  if(s.hat==='top'){H.as('velvet',lath('brim',[[.24,.0],[.38,-.012],[.415,.012],[.41,.026],[.24,.022]]),'#26222e',0,tp-.05,0);H.as('velvet',lath('topp',[[.255,0],[.245,.12],[.268,.33],[.262,.345],[.001,.35]]),'#26222e',0,tp-.04,0);H.as('cloth',M('tband',()=>new T.CylinderGeometry(.254,.262,.07,30,1,true)),'#d81f33',0,tp+.005,0);for(let i=0;i<3;i++)H.as('leather',sph(.024,8,6),i?'#1f9350':'#d81f33',.12+i*.03,tp+.02+(i%2)*.03,.235)}
  if(s.grad){H.as('cloth',cyl(.375,.4,.16,30),'#26304f',0,tp-.05,0);H.as('cloth',rb(.74,.028,.74,.012),'#26304f',0,tp+.05,0,0,PI/4);H.as('metal',sph(.022,10,8),'#f2c14e',0,tp+.075,0);H.as('metal',cap(.007,.36),'#f2c14e',.19,tp+.072,.05,0,-.25,PI/2);H.as('metal',cap(.007,.14),'#f2c14e',.375,tp-.01,.1);for(let i=0;i<7;i++)H.as('metal',cap(.006,.07),'#ffd84a',.375+Math.sin(i)*.014,tp-.13,.1+Math.cos(i)*.014)}
  if(s.antler)for(const k of[-1,1]){const tb=(n,p,r)=>H.as('leather',M('ant'+n+k,()=>new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q=>new T.Vector3(k*q[0],q[1],q[2]))),16,r,8)),'#7a5232',0,tp+.02,0);tb(1,[[.17,0,0],[.24,.12,-.02],[.38,.22,0],[.42,.36,.02]],.026);tb(2,[[.27,.14,-.01],[.24,.24,.03],[.27,.32,.05]],.02);tb(3,[[.36,.2,0],[.47,.2,.03],[.53,.27,.04]],.018)}
  if(s.ears)for(const k of[-1,1]){const[c1,c2]=s.ec||[tone,tone],e=s.ears,up=hood?.05:0;
    if(e==='cat'){const eg=M('eac',()=>{const g=new T.ConeGeometry(.15,.28,18,6),q=g.attributes.position;for(let i=0;i<q.count;i++){const z=q.getZ(i);q.setZ(i,z>0?z*.12:z*.55);const t=q.getY(i)/.28+.5;q.setX(i,q.getX(i)*(1+Math.sin(t*PI)*.18))}g.computeVertexNormals();return g});H.as('fur',eg,c1,k*.27,y+.46+up,-.01,0,k*.18,-k*.3);H.as('skin',eg,c2,k*.268,y+.445+up,.022,0,k*.18,-k*.3,.64,.74,1)}
    if(e==='round'||e==='big'){const r=e==='big'?.21:.135,x0=e==='big'?.4:.34;H.as('fur',M('ear'+r,()=>{const g=new T.SphereGeometry(r,22,16),q=g.attributes.position;for(let i=0;i<q.count;i++){const z=q.getZ(i);q.setZ(i,z>0?z*.1:z*.5)}g.computeVertexNormals();return g}),c1,k*x0,y+.37+up,0,0,k*.2,0);H.as(e==='big'?'skin':'fur',sph(r*.7,18,12),c2,k*x0,y+.37+up,.014,0,k*.2,0,1,1,.16)}
    if(e==='flop')H.as('fur',sph(.14,18,14),c1,k*.5,y+.13,.02,0,0,k*.28,.42,1.75,.95),H.as('fur',sph(.1,14,10),dark(c1,-.06),k*.525,y-.02,.03,0,0,k*.2,.4,1.4,.9);
    if(e==='side')H.as('fur',sph(.12,18,12),c1,k*.56,y+.2,-.02,0,0,k*.25,1.45,.6,.4),H.as('skin',sph(.08,14,10),c2,k*.565,y+.198,.02,0,0,k*.25,1.45,.55,.3);
    if(e==='elf')H.as('skin',M('ee2',()=>{const g=new T.ConeGeometry(.085,.34,16),q=g.attributes.position;for(let i=0;i<q.count;i++)q.setZ(i,q.getZ(i)*.4);g.computeVertexNormals();return g}),tone,k*.56,y+.03,-.02,0,0,-k*1.2)}
  if(s.horn)for(const k of[-1,1]){const g=M('horn'+k,()=>{const n=26,p=[];for(let i=0;i<=n;i++){const t=i/n;p.push(new T.Vector3(k*(.0+Math.sin(t*2.1)*.2),t*.42,-.02-t*.08))}const g=new T.TubeGeometry(new T.CatmullRomCurve3(p),n,.07,12),q=g.attributes.position,c=new T.CatmullRomCurve3(p);for(let i=0;i<=n;i++){const t=i/n,o1=c.getPointAt(t),w=(1-t*.93)*(1+(i%3===0?.1:0));for(let j=0;j<13;j++){const id=i*13+j;q.setXYZ(id,o1.x+(q.getX(id)-o1.x)*w,o1.y+(q.getY(id)-o1.y)*w,o1.z+(q.getZ(id)-o1.z)*w)}}g.computeVertexNormals();return g});H.as('leather',g,s.horn,k*.25,y+.36,0)}
  if(s.ram)for(const k of[-1,1])for(let i=0;i<20;i++){const t=i/19,a=t*5.2,r=.16*(1-t*.5);H.as('leather',tor(.058*(1-t*.72),.024*(1-t*.5)),i%2?s.ram:dark(s.ram,-.06),k*(.44+t*.1),y+.22+Math.cos(a)*r,-.02-Math.sin(a)*r,a,0,0)}
  if(s.goatee)for(let i=0;i<5;i++)H.as('fur',lockG(),'#ffffff',(i-2)*.03,y-.42-(i%2)*.02,.29,.25,0,(i-2)*.12,.55,.95,1);
  if(s.beak){H.as('leather',M('bk1',()=>{const g=new T.ConeGeometry(.085,.2,18,6),q=g.attributes.position;g.rotateX(PI/2);for(let i=0;i<q.count;i++){const z=q.getZ(i)+.1;q.setY(i,q.getY(i)*(q.getY(i)<0?.25:.8)-z*z*.9)}g.computeVertexNormals();return g}),'#ffb02e',0,y-.07,.48);H.as('leather',M('bk2',()=>{const g=new T.ConeGeometry(.055,.11,14);g.rotateX(PI/2);g.scale(1,.35,1);return g}),'#e08a1a',0,y-.1,.45)}
  if(s.comb)for(let i=0;i<5;i++)H.as('skin',sph(.095-Math.abs(i-1.6)*.014,14,10),'#e0222f',0,tp+.07+(i===1||i===2?.06:i===3?.03:0),.2-i*.11,-.2,0,0,.45,1.35,.95);if(s.comb)for(const k of[-1,1])H.as('skin',sph(.05,12,9),'#e0222f',k*.035,y-.22,.39,0,0,0,.7,1.35,.6);
  if(s.tongue){H.as('skin',rb(.024,.12,.012,.005),'#e0222f',0,y-.27,.39,-.35);for(const k of[-1,1]){H.as('skin',rb(.014,.05,.01,.004),'#e0222f',k*.016,y-.345,.42,-.35,0,k*.5);H.as('gem',sph(.055,14,10),'#ffe27a',k*.2,y+.44,.27,0,0,0,1,1.1,.6);H.as('gem',sph(.03,10,8),'#1a1410',k*.2,y+.445,.302,0,0,0,.35,1.3,.5)}}
  if(s.mane)for(let i=0;i<26;i++){const t=i/25,a=.55-t*3;H.as('hair',lockG(),i%2?s.mane:dark(s.mane,.05),(i%3-1)*.05,y+Math.cos(a)*.52,Math.sin(a)*.52,a,0,(i%3-1)*.35,.95,.95,1.3)}
  if(s.band)H.as(GOLDC[s.band]?'metal':'knit',M('hb',()=>new T.CylinderGeometry(.475,.482,.075,38,1,true)),s.band,0,y+(hood?.27:.2),0,-.05,0,0,hood?.98:1,1,hood?.98:.97);if(s.band&&hood)H.as('gem',oct(.04),'#e0222f',0,y+.285,.475);
  if(s.beret){H.as('velvet',lath('beret',[[.36,-.03],[.4,.0],[.47,.05],[.45,.11],[.25,.15],[.001,.155]]),s.beret,.03,tp-.06,0,-.1,0,-.12);H.as('metal',tor(.385,.018),'#f2c14e',0,tp-.09,0,PI/2-.1);H.as('gem',oct(.04),'#4ad0ff',.2,tp-.05,.36)}
  if(s.plume)for(let i=0;i<12;i++)for(const k of[-1,1])H.as('feather',feaG(),i>9?'#8fd6ff':s.plume,.3+i*.018+i*i*.0012,tp+.02+i*.05,-.02,-.2,0,-.3-k*(.95-i*.05),.95,.21-i*.006,1);
  if(s.phones){H.as('leather',tor(.485,.036,PI),s.phones[1],0,y+.02,0);H.as('leather',tor(.47,.022,PI*.6),dark(s.phones[1],.12),0,y+.02,0,0,0,PI*.2);for(const k of[-1,1]){H.as('leather',cyl(.15,.16,.09,26),s.phones[1],k*.5,y-.02,0,0,0,PI/2);H.as('leather',tor(.12,.04),'#1c1c26',k*.455,y-.02,0,0,PI/2);H.as('metal',cyl(.09,.1,.03,24),'#c9ced6',k*.55,y-.02,0,0,0,PI/2);HG.add(tor(.115,.014),s.phones[0],k*.552,y-.02,0,0,PI/2)}H.as('metal',cap(.009,.24),'#c9ced6',.4,y-.17,.24,.95,.4,0);H.as('leather',sph(.034,10,8),'#1c1c26',.3,y-.24,.36)}
  if(o.xm&&!s.crown&&!s.hat&&!s.ears&&!s.grad&&!s.beret&&!s.comb&&!s.horn&&!s.phones){const q=chibi.x||(chibi.x=1);for(let i=0;i<26;i++){const a=i/26*TAU;H.as('fur',sph(.07,10,8),'#ffffff',Math.sin(a)*.415,y+.235+(i%2)*.012,Math.cos(a)*.4)}H.as('velvet',M('hatx',()=>{const g=new T.CylinderGeometry(.02,.405,.6,34,14,true),q=g.attributes.position;for(let i=0;i<q.count;i++){const t=clamp(q.getY(i)/.6+.5,0,1),b=Math.pow(t,1.7),bul=1+Math.sin(t*PI)*.2;q.setXYZ(i,q.getX(i)*bul+b*b*.34,q.getY(i)-b*b*.2,q.getZ(i)*bul-b*.12)}g.computeVertexNormals();return g}),'#d81f33',0,y+.53,0);H.as('fur',sph(.085,14,10),'#ffffff',.34,y+.65,-.12)}
  if(s.nose)H.as('gem',sph(s.nose==='#ff2d3c'?.062:.036,16,12),s.nose,0,y-.07,.425,0,0,0,1.15,.9,.8);
  if(s.snout){H.as('skin',M('snt',()=>{const g=new T.CylinderGeometry(.088,.098,.09,24,3);g.rotateX(PI/2);g.scale(1.18,.82,1);return g}),'#ff9fb4',0,y-.085,.425);H.as('skin',tor(.09,.014),'#ff8fa6',0,y-.085,.468,0,0,0,1.18,.82,1);for(const k of[-1,1])H.as('skin',sph(.021,10,8),'#a83c56',k*.042,y-.085,.468,0,0,0,.8,1.25,.5)}
  if(s.carrot)H.as('leather',M('ca2',()=>{const g=new T.ConeGeometry(.052,.3,16,9),q=g.attributes.position;for(let i=0;i<q.count;i++){const r=1+Math.sin(q.getY(i)*70)*.06;q.setX(i,q.getX(i)*r);q.setZ(i,q.getZ(i)*r)}g.rotateX(PI/2);return g}),'#ff8a1f',0,y-.075,.55);
  if(s.whisk)for(const k of[-1,1])for(const j of[-1,0,1])H.as('cloth',cap(.004,.2),'#ffffff',k*.3,y-.1+j*.034,.35,0,k*.55,PI/2+k*j*.16);
  if(s.beard){for(let r=0;r<4;r++)for(let i=0;i<9-r;i++){const a=(i/(8-r)-.5)*(2.3-r*.35);H.as('fur',lockG(),(i+r)%2?'#ffffff':'#eef0f4',Math.sin(a)*(.35-r*.035),y-.19-r*.085,.06+Math.cos(a)*(.31-r*.01),.12+r*.08,a*.7,Math.sin(a)*.35,1.15,1.05,1.7)}for(const k of[-1,1])for(let i=0;i<4;i++)H.as('fur',lockG(),'#ffffff',k*(.045+i*.055),y-.135-i*i*.007,.43-i*.022,.1,k*i*.12,k*(1.05-i*.1),.62,.72,1.2);for(const k of[-1,1])H.as('fur',lockG(),'#ffffff',k*.17,y+.135,.415,-.1,k*.4,PI/2-k*.2,.55,.6,1)}
  if(s.visor){const vg=k=>M('vis'+k,()=>new T.CylinderGeometry(.462,.462,.15,18,1,true,k>0?0:-.92,.92));H.as('leather',M('visf',()=>new T.CylinderGeometry(.455,.455,.19,40,1,true,-1.05,2.1)),'#1a1626',0,y+.025,-.005,0,0,0,1.03,1,1);HG.add(vg(1),s.visor[0],0,y+.025,0,0,0,0,1.03,1,1);HG.add(vg(-1),s.visor[1],0,y+.025,0,0,0,0,1.03,1,1);H.as('metal',box(.018,.19,.02),'#c9ced6',0,y+.025,.468)}
  head.add(H.mesh());if(HG.p.length)head.add(HG.mesh(matG,false,false));
  const girl=(o.hair||0)>0,fm=new T.Mesh(faceGeo,face('open',girl));fm.position.y=y;fm.scale.set(1.06,.96,1);fm.renderOrder=2;fm.visible=true;head.add(fm);
  bodyG.add(head);
  if(s.aura){const a=new T.Sprite(M('au'+s.aura,()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,8,64,64,64);g.addColorStop(0,s.aura+'cc');g.addColorStop(1,s.aura+'00');x.fillStyle=g;x.fillRect(0,0,128,128);return new T.SpriteMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false,opacity:.3})}));a.scale.set(2.5,2.6,1);a.position.y=.8;a.renderOrder=-1;root.add(a);P.aura=a}
  return{root,bodyG,head,fm,P,girl,s,top:(s.crown||s.hat||s.antler||s.grad||s.horn||s.plume||o.xm?2.02:1.72)+(s.mount?.62:0)}}

/* ================= Cảnh ================= */
const cv=$('gl'),R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
const mob=matchMedia('(pointer:coarse)').matches,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let qual=calm?.35:mob?.7:1,pr=Math.min(devicePixelRatio||1,mob?1.6:2);R.setPixelRatio(pr);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
envInit();const S=new T.Scene();S.background=new T.Color('#24345c');const cam=new T.PerspectiveCamera(50,1,.1,80);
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
  const m=new T.ShaderMaterial({uniforms:{t:{value:at},k:{value:1}},transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,vertexShader:'attribute vec4 c4;attribute vec2 si;varying vec4 vc;varying float vi;uniform float k;void main(){vc=c4;vi=si.y;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=si.x*k/max(.3,-p.z);}',fragmentShader:'uniform sampler2D t;varying vec4 vc;varying float vi;void main(){vec2 u=(gl_PointCoord*.96+.02+vec2(mod(vi+.5,4.)-.5,floor((vi+.5)/4.)))*.25;float a=texture2D(t,u).a*vc.a;gl_FragColor=vec4(vc.rgb*a*1.05,a*.86);}'});
  fxPts=new T.Points(g,m);fxPts.frustumCulled=false;fxPts.renderOrder=5;S.add(fxPts);for(let i=0;i<FN;i++)fl.push({l:0})}
const cmem={},rgb=c=>cmem[c]||(cmem[c]=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255));
function puff(i,c,x,y,z,vx,vy,vz,l,s,gr=0){const p=fl[fi],q=fi;fi=(fi+1)%FN;Object.assign(p,{l,L:l,vx,vy,vz,s,gr});const k=rgb(c);FP[q*3]=x;FP[q*3+1]=y;FP[q*3+2]=z;FC4[q*4]=k[0];FC4[q*4+1]=k[1];FC4[q*4+2]=k[2];FS[q*2+1]=i}
function burst(x,y,z,i,cs,n){if(!fxPts)return;n=Math.ceil(n*Math.max(.4,qual));for(let k=0;k<n;k++){const a=rnd(0,PI*2),b=rnd(-.4,1.3),v=rnd(1.4,3.6);puff(k%4?i:0,cs[k%cs.length],x,y,z,Math.cos(a)*Math.cos(b)*v,Math.sin(b)*v+1,Math.sin(a)*Math.cos(b)*v,rnd(.7,1.5),rnd(.16,.34),3.2)}}
function fxRun(dt){for(let i=0;i<FN;i++){const p=fl[i];if(p.l>0){p.l-=dt;p.vy-=p.gr*dt;FP[i*3]+=p.vx*dt;FP[i*3+1]+=p.vy*dt;FP[i*3+2]+=p.vz*dt;const q=Math.max(0,p.l/p.L);FC4[i*4+3]=Math.min(1,q*2.4)*Math.min(1,(1-q)*7+.15);FS[i*2]=p.s*(.55+.45*q)}else{FC4[i*4+3]=0;FS[i*2]=0}}
  const g=fxPts.geometry.attributes;g.position.needsUpdate=g.c4.needsUpdate=g.si.needsUpdate=true;fxPts.material.uniforms.k.value=R.domElement.height/(2*Math.tan(cam.fov*PI/360))}
/* bảng hiệu ứng theo id skin. e: hạt [hình, màu, số/giây, kiểu], t: vệt chân, r: vòng phép, y: tia sáng, o: vật bay quanh, p: sóng tỏa */
const GOLD=['#ffd23a','#fff3b0','#ffa92e'],RB=['#ff4d4d','#ffa53a','#ffe84a','#4be37a','#43b8ff','#a566ff'];
/* ================= HIỆU ỨNG RIÊNG TỪNG BỘ =================
   Mỗi bộ có một "vật chủ đạo" 3D riêng, không dùng chung vòng tròn hay tia sáng.
   SIG[id](F) dựng vật rồi trả về hàm (t,dt,k): t = thời gian (chạy nhanh khi tỏa sáng), k = mức tỏa sáng 0..1
   F.g: nhóm đi theo nhân vật · F.b: phông luôn ở sau lưng theo hướng nhìn · F.p: thả hạt */
const SM=(c,o={})=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:o.op==null?1:o.op,side:T.DoubleSide,depthWrite:false,blending:o.add?T.AdditiveBlending:T.NormalBlending,map:o.map||null}),LM=(c,e=.3)=>new T.MeshLambertMaterial({color:c,emissive:c,emissiveIntensity:e});
const cone=(r,h,s=12)=>M('cn'+[r,h,s],()=>new T.ConeGeometry(r,h,s)),pl=(w,h)=>M('pl'+[w,h],()=>new T.PlaneGeometry(w,h)),oct=r=>M('oc'+r,()=>new T.OctahedronGeometry(r)),tube=(r,h,s=28)=>M('tb'+[r,h,s],()=>new T.CylinderGeometry(r,r,h,s,1,true)),rin=(a,b)=>M('rn'+[a,b],()=>new T.RingGeometry(a,b,48)),shp=(k,f,d=.05)=>M('sh'+k,()=>{const s=new T.Shape();f(s);const g=new T.ExtrudeGeometry(s,{depth:d,bevelSize:.012,bevelThickness:.012,bevelSegments:1,curveSegments:8});g.translate(0,0,-d/2);return g});
const bd=(k,f)=>M('bd'+k,()=>{const B=new Build();f(B);return B.mesh(matC,false,false).geometry});
const txt=(s,c,bg,w=256,h=128)=>M('tx'+[s,c,bg,w],()=>canvasTex(w,h,x=>{if(bg){x.fillStyle=bg;x.beginPath();x.roundRect(6,6,w-12,h-12,30);x.fill()}x.fillStyle=c;x.textAlign='center';x.textBaseline='middle';let z=h*.72;do{x.font='800 '+z+'px "Baloo 2",sans-serif';z-=4}while(x.measureText(s).width>w-34);if(!bg){x.lineWidth=14;x.lineJoin='round';x.strokeStyle='#2b2440';x.strokeText(s,w/2,h*.54)}x.fillText(s,w/2,h*.54)}));
const gradV=()=>M('gv',()=>canvasTex(8,128,x=>{const g=x.createLinearGradient(0,0,0,128);g.addColorStop(0,'#ffffff00');g.addColorStop(1,'#ffffff');x.fillStyle=g;x.fillRect(0,0,8,128)}));
const O3=new T.Object3D(),CO=Math.cos,SI=Math.sin,TAU=PI*2,abs=Math.abs,PK=a=>a[Math.random()*a.length|0];
const put=(m,i,x,y,z,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx)=>{O3.position.set(x,y,z);O3.rotation.set(rx,ry,rz);O3.scale.set(sx||1e-4,sy||1e-4,sz||1e-4);O3.updateMatrix();m.setMatrixAt(i,O3.matrix);m.instanceMatrix.needsUpdate=true};
const heartS=s=>{s.moveTo(0,-.3);s.bezierCurveTo(-.55,.05,-.32,.42,0,.17);s.bezierCurveTo(.32,.42,.55,.05,0,-.3)},starS=(r=.3,q=.13,n=5)=>s=>{for(let i=0;i<=n*2;i++){const a=i/n*PI+PI/2,d=i%2?q:r;s[i?'lineTo':'moveTo'](CO(a)*d,SI(a)*d)}};
const petal=()=>M('petal',()=>{const g=new T.SphereGeometry(.3,12,8);g.scale(.42,1,.16);g.translate(0,.3,0);return g});
/* kiểu nổ khi tỏa sáng, mỗi bộ một kiểu */
function boom(a,kind,ic,cs,n=60){n=Math.ceil(n*Math.max(.45,qual));const y0=(a.g||0)+a.y;for(let i=0;i<n;i++){const u=i/n*TAU,c=cs[i%cs.length],I=Array.isArray(ic)?G_[ic[i%ic.length]]:G_[ic],s=rnd(.2,.36);
  if(kind==='ring')puff(I,c,a.x+CO(u)*.4,y0+.25,a.z+SI(u)*.4,CO(u)*3.2,rnd(.1,.5),SI(u)*3.2,1.1,s);
  else if(kind==='fountain')puff(I,c,a.x,y0+1.7,a.z,rnd(-1.3,1.3),rnd(3,5.4),rnd(-1.3,1.3),rnd(1.2,1.9),s,6.5);
  else if(kind==='rain')puff(I,c,a.x+rnd(-1.5,1.5),y0+rnd(2.8,4),a.z+rnd(-1.5,1.5),0,rnd(-2.6,-1.6),0,rnd(1.3,1.9),s);
  else if(kind==='spiral'){const q=i/n*3*TAU,r=.4+i/n*.9;puff(I,c,a.x+CO(q)*r,y0+i/n*3,a.z+SI(q)*r,-SI(q)*1.4,.7,CO(q)*1.4,rnd(1,1.6),s)}
  else if(kind==='heart'){const X=16*Math.pow(SI(u),3)/16,Y=(13*CO(u)-5*CO(2*u)-2*CO(3*u)-CO(4*u))/16,cx=CO(yaw),cz=-SI(yaw);puff(I,c,a.x,y0+1.4,a.z,X*cx*1.7,Y*1.7,X*cz*1.7,1.6,s)}
  else if(kind==='column')puff(I,c,a.x+rnd(-.35,.35),y0+rnd(0,.5),a.z+rnd(-.35,.35),0,rnd(2.5,5),0,rnd(.7,1.3),s);
  else if(kind==='cross'){const q=(i%4)*PI/2+PI/4,v=1+(i/n)*4;puff(I,c,a.x,y0+1.1,a.z,CO(q)*v,rnd(-.1,.6),SI(q)*v,1,s)}
  else{const b=Math.acos(1-2*(i+.5)/n),q=i*2.4;puff(I,c,a.x,y0+1.2,a.z,Math.sin(b)*CO(q)*2.8,Math.cos(b)*2.8,Math.sin(b)*SI(q)*2.8,1.2,s)}}}
/* SHN: [kiểu nổ, hình hạt, màu, động tác] */
const SHN={3:['fountain','book',['#4a90d9','#ffd97a'],[1000,2000]],4:['rain','leaf',['#e0223c','#ff6a7a','#a3182f']],5:['fountain','star',['#ffffff','#8fa8ff']],6:['sphere','glow',['#ffd23a','#fff3b0']],7:['fountain','glow',RB],8:['ring','flame',['#ff5a1f','#ffb02e','#ff2d2d'],[1500,2400]],9:['cross','flame',['#ff8a1e','#ffd98a'],[1066,2133]],10:['spiral','feather',['#ffffff','#c9954e']],11:['sphere','flame',['#ffd97a','#c98aff']],12:['sphere','conf',RB],
 13:['rain','conf',['#ff4d4d','#4be37a','#ffd23a']],14:['spiral','snow',['#7dffc8','#9fd8ff']],15:['rain','snow',['#ffffff','#bfe6ff']],16:['fountain','conf',['#e0222f','#ffffff','#37ad68']],17:['ring','snow',['#ffffff','#8fdcff']],18:['fountain','ring',['#ffd23a','#ffb000']],19:['ring','glow',['#b98a5a','#8a6a4a'],[1950]],20:['ring','heart',['#ff9ab4','#ffc78a']],21:['spiral','ring',['#5fe07a','#c8ff8a']],22:['column','flame',['#ff5a2e','#ffa04a']],23:['rain','glow',['#ffffff','#e6eeff'],[800,1600,2400]],24:['spiral','glow',['#ffc52e','#ff8a2e'],[1300,2700]],25:['column','feather',['#ff5a2e','#ffc52e','#2fa35a']],26:['fountain','heart',['#ff8a4a','#ffc78a']],27:['column','heart',['#ff8fb0','#ffc9d8']],
 28:['ring','gold',GOLD],29:['sphere','star',['#ffffff','#8fe4ff','#5fc4ff']],30:['cross','bolt',['#22e6ff','#ff2fd0']],31:['column','gold',['#c98aff','#ffd23a'],[2100]],32:['spiral','star',['#8a7aff','#35e0ff','#ffffff']],33:['ring','bolt',['#d04aff','#ffb0ff'],[800,1600,2400]],34:['rain','feather',['#ffffff','#ffe9a0'],[2400]],35:['ring','book',['#ff4a3a','#ffd97a','#ffffff'],[1850]],36:['ring','note',['#22c8ff','#1f5fe0']],37:['fountain',['A','B','C'],['#20c090','#ffd34a']],38:['sphere','note',['#ff4a6a','#ffc52e']],39:['sphere','gold',['#ffd23a','#ff4d4d','#5aa8ff']],40:['heart','heart',['#ff6aa8','#ffb0d4'],[1500,2400]],41:['column',['A','B','C'],['#ffb000','#e8503a']],42:['ring','conf',['#e0222f','#ffffff'],[1900]],43:['spiral',['book','gold'],['#e0222f','#2f7de0','#ffc52e'],[2000]],44:['sphere','bolt',['#3fa8f0','#ffffff']]};
const SIG={
/* 3 Học giả: máy bay giấy lượn */
3(F){const g=shp('plane',s=>{s.moveTo(0,.26);s.lineTo(.17,-.16);s.lineTo(0,-.07);s.lineTo(-.17,-.16);s.lineTo(0,.26)},.012),m=F.ins(g,LM('#ffffff',.45),3,['#ffffff','#8fc4ff','#ffe08a']);return t=>{for(let i=0;i<3;i++){const q=t*1.1+i*TAU/3;put(m,i,CO(q)*.95,1.05+SI(q*2+i)*.35,SI(q)*.95,PI/2,0,q+PI,1.05)}}},
/* 4 Nhung đỏ: vòng hoa hồng dưới chân + cánh hoa rơi */
4(F){const r=bd('rose',B=>{for(let i=0;i<5;i++)B.add(sph(.07,8,6),i%2?'#c4142c':'#e8304a',CO(i*1.26)*.05,.04,SI(i*1.26)*.05,0,0,0,1,.8,1);B.add(sph(.05,8,6),'#8a0a1e',0,.08,0);B.add(sph(.07,6,5),'#2f8a4a',.1,.01,0,0,0,0,1.3,.2,.6)}),m=F.ins(r,matC,9);return(t,dt,k)=>{for(let i=0;i<9;i++){const q=i/9*TAU+t*.15;put(m,i,CO(q)*.8,.02,SI(q)*.8,0,t+i,0,(1+.12*SI(t*2+i))*(1+k*.7))}F.em(dt,7+k*30,()=>F.p('leaf',PK(['#e0223c','#ff6a7a']),rnd(-.8,.8),2.2,rnd(-.8,.8),rnd(-.2,.2),-.7,rnd(-.2,.2),2.4,.2))}},
/* 5 Áo choàng sao: trăng khuyết và sao treo */
5(F){const c=shp('moon',s=>{s.absarc(0,0,.62,.6,TAU-.6,false);s.absarc(.28,0,.5,TAU-.95,.95,true)},.08),m=F.add(c,LM('#fff1b8',.65),F.b);const st=F.ins(shp('st5',starS(.13,.06)),LM('#ffe89a',.7),5,null,F.b);return(t,dt,k)=>{m.position.set(-.45,1.5,-.1);m.rotation.z=.35+SI(t*.8)*.08;m.scale.setScalar(1+k*.45);for(let i=0;i<5;i++)put(st,i,[.75,.4,1,-.95,.95][i],[1.9,2.25,1.35,.7,.75][i]+SI(t*1.5+i)*.06,0,0,SI(t+i)*.6,0,.7+.4*abs(SI(t*1.8+i*1.3))+k*.6)}},
/* 6 Huyền thoại: mặt trời vàng có gai xoay sau lưng + cột sáng */
6(F){const s=F.add(bd('sun6',B=>{for(let i=0;i<16;i++){const q=i/16*TAU,L=i%2?.34:.2;B.add(cone(.07,1,4),i%2?'#ffb51e':'#ffd84a',CO(q)*(.72+L/2),SI(q)*(.72+L/2),0,0,0,q-PI/2,1,L,.5)}B.add(tor(.68,.05),'#ffc52e');B.add(tor(.56,.018),'#fff0a8')}),matG,F.b),p=F.add(tube(.55,3.4),SM('#ffd23a',{map:gradV(),op:.3}));p.position.y=1.7;return(t,dt,k)=>{s.position.set(0,1.15,0);s.rotation.z=t*.35;s.scale.setScalar(1.05+SI(t*2)*.03+k*.5);p.material.opacity=.14+k*.22;p.scale.set(1+k*.3,1,1+k*.3)}},
/* 7 Vương miện cầu vồng: cầu vồng và mây */
7(F){const r=F.add(bd('rbow',B=>RB.forEach((c,i)=>B.add(M('arc'+i,()=>new T.TorusGeometry(1.22-i*.085,.045,8,36,PI)),c))),matG,F.b);const c=F.ins(bd('cloud',B=>[[0,0,.2],[.2,-.03,.15],[-.2,-.03,.15],[.08,.12,.14]].forEach(q=>B.add(sph(q[2],10,8),'#ffffff',q[0],q[1],0))),matC,2,null,F.b);return(t,dt,k)=>{const s=1+k*.5;r.position.y=.55;r.scale.setScalar(s*(1+SI(t*1.5)*.02));for(let i=0;i<2;i++)put(c,i,(i?1:-1)*1.02*s,.55+SI(t*1.3+i*2)*.05,.05,0,0,0,1.15);F.em(dt,5+k*26,()=>F.p('star',PK(RB),rnd(-1,1),rnd(.8,2),rnd(-.6,.6),0,.3,0,1,.24))}},
/* 8 Rồng lửa: con rồng 3D uốn quanh người, phun lửa */
8(F){const n=20,b=F.ins(bd('drs',B=>{B.add(sph(.115,10,8),'#e01f2e');B.add(cone(.05,.13,4),'#ffc52e',0,.13,0)}),matC,n),h=F.add(bd('drh',B=>{B.add(sph(.17,12,10),'#e8262f',0,0,0,0,0,0,1,.85,1.1);B.add(sph(.11,10,8),'#ff5a3a',0,-.03,.17,0,0,0,1.1,.7,1.1);for(const s of[-1,1]){B.add(cone(.035,.24,6),'#fff1c8',s*.09,.18,-.08,-.6,0,-s*.3);B.add(sph(.04,8,6),'#ffffff',s*.09,.08,.12);B.add(sph(.02,6,5),'#1a1016',s*.1,.085,.155);B.add(cone(.02,.3,4),'#ffc52e',s*.2,-.02,.2,1,0,s*1.2)}}),matC);return(t,dt,k)=>{const at=(u,o)=>{const q=t*1.7-u*.32,r=.86+k*.25;o[0]=CO(q)*r;o[1]=1.45-u*.062+SI(t*2.2-u*.45)*.16;o[2]=SI(q)*r;o[3]=-q;return o},o=[];for(let i=0;i<n;i++){at(i+1,o);put(b,i,o[0],o[1],o[2],0,o[3],0,1.15*(1-i/n*.75))}at(0,o);h.position.set(o[0],o[1],o[2]);h.rotation.y=o[3];h.scale.setScalar(1.15);const fx=-SI(t*1.7),fz=CO(t*1.7);F.em(dt,26+k*60,()=>F.p('flame',PK(['#ff5a1f','#ffb02e','#ff2d2d']),o[0]+fx*.35,o[1],o[2]+fz*.35,fx*2.2+rnd(-.3,.3),rnd(-.1,.5),fz*2.2+rnd(-.3,.3),.45,.3))}},
/* 9 Hổ vương: ba vết cào xé ngang */
9(F){const g=shp('claw',s=>{s.moveTo(-.95,.24);s.quadraticCurveTo(0,.02,.95,-.3);s.quadraticCurveTo(0,.16,-.95,.24)},.01),m=[0,1,2].map(i=>F.add(g,SM(['#ff8a1e','#ff5a1e','#ffb52e'][i]),F.b));const w=F.add(rin(.9,1),SM('#ff8a1e'));w.rotation.x=-PI/2;w.position.y=.04;return(t,dt,k)=>{const c=(t*.55)%1;m.forEach((q,i)=>{const u=clamp((c-i*.07)*7,0,1);q.position.set((u-1)*.5,1.35-i*.32,1.35);q.scale.set(u*(1.05+k*.6),1.5+k,1);q.rotation.z=-.25;q.material.opacity=clamp((.62-c)*4,0,1)});const v=(t*.55+.3)%1;w.scale.setScalar(.3+v*(1.1+k*1.4));w.material.opacity=(1-v)*.9}},
/* 10 Đại bàng: lốc gió và lông vũ */
10(F){const h=M('helix',()=>{const p=[];for(let i=0;i<=60;i++){const u=i/60,q=u*TAU*2;p.push(new T.Vector3(CO(q)*(.4+u*.75),u*2.2,SI(q)*(.4+u*.75)))}return new T.TubeGeometry(new T.CatmullRomCurve3(p),90,.022,5)}),m=[0,1,2].map(i=>{const q=F.add(h,SM(['#ffffff','#8fd0ff','#ffffff'][i],{op:.8}));q.rotation.y=i*TAU/3;return q});return(t,dt,k)=>{m.forEach((q,i)=>{q.rotation.y=-t*2.6+i*TAU/3;q.scale.set(1+k*.4,1+k*.25,1+k*.4)});F.em(dt,9+k*30,()=>{const q=rnd(0,TAU);F.p('feather',PK(['#ffffff','#c9954e','#7a4a22']),CO(q)*.9,rnd(.2,.8),SI(q)*.9,-SI(q)*1.8,1.1,CO(q)*1.8,1.4,.3)})}},
/* 11 Quý tộc: nến bay thắp sáng */
11(F){const n=6,c=F.ins(bd('cand',B=>{B.add(cyl(.05,.05,.24,10),'#fff6e6');B.add(cyl(.09,.05,.05,10),'#e8b43a',0,-.13,0);B.add(sph(.035,8,6),'#e8b43a',0,-.19,0)}),matC,n);const fl=F.ins(cone(.032,.12,8),new T.MeshBasicMaterial({color:'#ffb02e'}),n);return(t,dt,k)=>{for(let i=0;i<n;i++){const q=t*.45+i*TAU/n,y=1.05+(i%2)*.55+SI(t*1.5+i*2)*.08,r=.92+k*.2;put(c,i,CO(q)*r,y,SI(q)*r);put(fl,i,CO(q)*r,y+.19,SI(q)*r,0,0,SI(t*9+i)*.12,1+k*1.8+SI(t*11+i)*.15);if(Math.random()<dt*2.5)F.p('glow','#ffcf6a',CO(q)*r,y+.2,SI(q)*r,0,.25,0,.6,.5)}}},
/* 12 Vũ hội: quả cầu gương + sàn nhảy đổi màu */
12(F){const b=F.add(M('disco',()=>new T.IcosahedronGeometry(.26,2)),new T.MeshPhongMaterial({color:'#dfe6f2',specular:'#ffffff',shininess:90,flatShading:true,emissive:'#6a7088'}));const tl=F.ins(pl(.46,.46),new T.MeshBasicMaterial({color:'#fff',side:T.DoubleSide}),16,RB),be=F.ins(cone(.34,2.1,12),SM('#ffffff',{op:.2}),4,['#ff3d7f','#35c9ff','#ffe84a','#8a5aff']);const C=new T.Color();return(t,dt,k)=>{b.position.y=2.75+SI(t)*.03;b.rotation.y=t*1.4;b.scale.setScalar(1+k*.4);const q=t*(2+k*3)|0;if(q!==F.q){F.q=q;for(let i=0;i<16;i++){tl.setColorAt(i,C.set(RB[(i*7+(i>>2)*3+q*5)%6]));}tl.instanceColor.needsUpdate=true}for(let i=0;i<16;i++)put(tl,i,(i%4-1.5)*.5,.025,((i>>2)-1.5)*.5,-PI/2);for(let i=0;i<4;i++){const v=t*.9+i*PI/2,s=.38+k*.2;put(be,i,SI(v)*1.05*s,1.72,CO(v)*1.05*s,-CO(v)*s,0,SI(v)*s)}}},
/* 13 Ông già Noel: hộp quà bay vòng */
13(F){const n=5,m=[['#e0222f','#ffd23a'],['#2f9a5a','#ffffff'],['#4a90d9','#ffd23a'],['#ffc52e','#e0222f'],['#ffffff','#e0222f']].map((c,i)=>F.add(bd('gf'+i,B=>{B.add(rb(.24,.22,.24,.02),c[0]);B.add(box(.05,.23,.25),c[1]);B.add(box(.25,.23,.05),c[1]);for(const s of[-1,1])B.add(sph(.05,8,6),c[1],s*.05,.14,0,0,0,s*.5,1.2,.7,.6)}),matC));return(t,dt,k)=>m.forEach((q,i)=>{const u=t*.8+i*TAU/n;q.position.set(CO(u)*.98,.85+abs(SI(t*2.4+i*1.2))*(.35+k*.9),SI(u)*.98);q.rotation.set(SI(t+i)*.3,t*1.3+i,0);q.scale.setScalar(1.05+k*.45)})},
/* 14 Tuần lộc: rèm cực quang */
14(F){const g=new T.PlaneGeometry(3.2,1.5,28,1),m=[0,1,2].map(i=>{const q=F.add(g,SM(['#19d38a','#2fb8ff','#a45aff'][i],{map:gradV(),op:.85}),F.b);q.rotation.x=0;return q});g.userData.own=1;const P=g.attributes.position,X0=P.array.slice();const n=F.add(sph(.1,10,8),SM('#ff1f30',{op:.6}));return(t,dt,k)=>{for(let i=0;i<P.count;i++){const x=X0[i*3];P.array[i*3+2]=SI(x*3+t*1.6)*.18;P.array[i*3+1]=X0[i*3+1]+SI(x*2.2+t)*.16}P.needsUpdate=true;m.forEach((q,i)=>{q.position.set(SI(t*.4+i)*.2,1.55+i*.24,-i*.06);q.scale.set(1+k*.35,1+k*.6-i*.12,1);q.material.opacity=.62+SI(t*1.4+i*2)*.2});n.visible=false;F.em(dt,6+k*20,()=>F.p('snow','#ffffff',rnd(-1,1),2.2,rnd(-.6,.6),0,-.6,0,2.4,.16))}},
/* 15 Người tuyết: đám mây riêng trên đầu trút tuyết, tung bóng tuyết */
15(F){const c=F.add(bd('scl',B=>[[0,0,.3],[.32,-.04,.23],[-.32,-.04,.23],[.14,.16,.22],[-.16,.13,.2]].forEach(q=>B.add(sph(q[2],12,9),'#eef5ff',q[0],q[1],0))),matC),b=F.ins(sph(.1,10,8),LM('#ffffff',.3),3);return(t,dt,k)=>{c.position.set(SI(t*.7)*.12,2.7,0);c.scale.setScalar(1.05+k*.6);F.em(dt,26+k*70,()=>F.p(Math.random()<.5?'snow':'glow',PK(['#ffffff','#9fd2ff']),rnd(-.5,.5),2.55,rnd(-.4,.4),0,-1.2,0,1.9,rnd(.12,.22)));for(let i=0;i<3;i++){const u=(t*.7+i/3)%1;put(b,i,(u-.5)*1.7,.9+SI(u*PI)*1.25,.5,0,0,0,1+k*.6)}}},
/* 16 Yêu tinh: kẹo gậy + dây đèn chớp */
16(F){const g=bd('cane',B=>{for(let i=0;i<6;i++)B.add(cyl(.04,.04,.09,8),i%2?'#fff':'#e0222f',0,i*.085-.25,0);for(let i=0;i<6;i++){const u=i/5*PI;B.add(sph(.045,8,6),i%2?'#fff':'#e0222f',.1-CO(u)*.1,.24+SI(u)*.1,0)}}),m=F.ins(g,matC,4),n=18,l=F.ins(sph(.055,8,6),new T.MeshBasicMaterial({color:'#fff'}),n,['#ff3b46','#ffd23a','#37d06a','#43b8ff']);return(t,dt,k)=>{for(let i=0;i<4;i++){const u=-t*1.1+i*PI/2;put(m,i,CO(u)*.95,1.15+SI(t*2+i)*.12,SI(u)*.95,0,-u,t*2.4,1.1+k*.5)}for(let i=0;i<n;i++){const u=i/n*TAU+t*.3;put(l,i,CO(u)*(.8+k*.35),.5+SI(u*6+t)*.07,SI(u)*(.8+k*.35),0,0,0,(i+(t*3|0))%3?.75:1.6)}}},
/* 17 Nữ hoàng Tuyết: gai băng mọc quanh chân + bông tuyết khổng lồ */
17(F){const n=12,m=F.ins(cone(.12,1,5),new T.MeshPhongMaterial({color:'#8fd8ff',emissive:'#3a8ac0',emissiveIntensity:.5,shininess:80,flatShading:true,transparent:true,opacity:.88}),n);const s=F.add(bd('bsnow',B=>{for(let i=0;i<6;i++){const q=i*PI/3;B.add(box(.045,.9,.03),'#d8f3ff',CO(q)*.45,SI(q)*.45,0,0,0,q-PI/2);for(const d of[.45,.7])for(const e of[-1,1])B.add(box(.035,.26,.03),'#9fe0ff',CO(q)*d+CO(q+e*.8)*.12,SI(q)*d+SI(q+e*.8)*.12,0,0,0,q+e*.8-PI/2)}}),matG,F.b);return(t,dt,k)=>{for(let i=0;i<n;i++){const u=i/n*TAU,h=(.3+(i*5%4)*.13)*(1+SI(t*1.6+i)*.12)*(1+k*1.7);put(m,i,CO(u)*.88,h/2,SI(u)*.88,SI(u)*.3,0,-CO(u)*.3,1,h,1)}s.position.set(0,1.4,0);s.rotation.z=t*.3;s.scale.setScalar(1.05+k*.45)}},
/* 18 Chuột: đồng xu tung và miếng phô mai */
18(F){const c=F.ins(bd('coin',B=>{B.add(cyl(.11,.11,.03,16),'#ffc52e',0,0,0,PI/2);B.add(cyl(.075,.075,.036,16),'#ffe58a',0,0,0,PI/2)}),matC,6),h=F.add(shp('chs',s=>{s.moveTo(-.2,-.12);s.lineTo(.22,-.12);s.lineTo(.22,.08);s.lineTo(-.2,-.05)},.2),LM('#ffd23a',.35));return(t,dt,k)=>{for(let i=0;i<6;i++){const u=(t*.55+i/6)%1,q=i*2.4;put(c,i,CO(q)*.75*u+CO(q)*.25,.2+SI(u*PI)*(1.5+k),SI(q)*.75*u+SI(q)*.25,0,t*6+i,0,1.1+k*.4)}h.position.set(.75,1.5+SI(t*2)*.08,0);h.rotation.y=t*1.2;h.scale.setScalar(1+k*.6)}},
/* 19 Trâu: đá tảng bật lên quanh chân */
19(F){const n=9,m=F.ins(M('rock',()=>new T.DodecahedronGeometry(.13)),new T.MeshLambertMaterial({color:'#fff',flatShading:true}),n,['#8a6a4a','#a5825c','#6f553c']),cr=F.ins(box(.05,.012,.6),new T.MeshBasicMaterial({color:'#5a3a22'}),7);return(t,dt,k)=>{for(let i=0;i<n;i++){const u=i/n*TAU+.2,h=abs(SI(t*1.5+i*.9));put(m,i,CO(u)*.85,.12+h*(.22+k*1.1),SI(u)*.85,t+i,t*.7,0,.8+(i%3)*.3)}for(let i=0;i<7;i++){const u=i/7*TAU;put(cr,i,SI(u)*.62,.015,CO(u)*.62,0,u+SI(i)*.2,0,1,1,1+k*.7)}F.em(dt,5+k*20,()=>{const u=rnd(0,TAU);F.p('glow','#c9a678',CO(u)*.8,.1,SI(u)*.8,CO(u)*.5,.3,SI(u)*.5,1,.5)})}},
/* 20 Mèo: cuộn len lăn quanh, kéo sợi */
20(F){const y=F.add(bd('yarn',B=>{B.add(sph(.18,14,10),'#ff7aa2');for(let i=0;i<4;i++)B.add(tor(.18,.014),'#ffc2d6',0,0,0,i*.8,i*.6,0)}),matC),ln=F.add(new T.TorusGeometry(.92,.016,5,60,TAU*.8),SM('#ff7aa2'));ln.geometry.userData.own=1;ln.rotation.x=PI/2;ln.position.y=.03;const pw=F.ins(bd('paw',B=>{B.add(sph(.075,10,6),'#e88aa0',0,0,0,0,0,0,1,.15,.85);for(let i=0;i<4;i++)B.add(sph(.032,8,5),'#e88aa0',(i-1.5)*.052,0,-.085+abs(i-1.5)*.018,0,0,0,1,.2,1)}),matC,8);return(t,dt,k)=>{const u=t*1.2;y.position.set(CO(u)*.92,.18+abs(SI(t*4))*(.06+k*.7),SI(u)*.92);y.rotation.set(t*4,-u,0);y.scale.setScalar(1.1+k*.5);ln.rotation.z=u-TAU*.8;for(let i=0;i<8;i++){const q=i/8*TAU,o=((t*.9-i/8)%1+1)%1;put(pw,i,CO(q)*.62+(i%2?.05:-.05),.03,SI(q)*.62,0,-q,0,(1-o)*1.4)}}},
/* 21 Rắn: vạc bong bóng độc xanh nổi */
21(F){const n=11,m=F.ins(sph(.14,14,10),new T.MeshPhongMaterial({color:'#3fd860',emissive:'#1f9a3a',emissiveIntensity:.45,shininess:120,transparent:true,opacity:.62}),n),p=F.add(M('pud',()=>new T.CircleGeometry(.95,40)),SM('#35c455',{op:.55}));p.rotation.x=-PI/2;p.position.y=.02;return(t,dt,k)=>{p.scale.setScalar(1+SI(t*2)*.04+k*.4);for(let i=0;i<n;i++){const u=(t*.34+i*.37)%1,q=i*2.4+SI(t+i)*.2,s=(.4+(i%4)*.28)*Math.min(1,u*5)*(u>.93?(1-u)*14:1);put(m,i,CO(q)*(.6+(i%3)*.17),.05+u*2.1,SI(q)*(.6+(i%3)*.17),0,0,0,s*(1+k*.7))}}},
/* 22 Ngựa: bốn móng lửa và vệt gió tốc độ */
22(F){const m=F.ins(box(.03,.03,.85),SM('#ffffff',{op:.85}),9),h=F.ins(M('shoe',()=>new T.TorusGeometry(.15,.04,8,20,PI*1.4)),LM('#ffb52e',.4),4);return(t,dt,k)=>{const s=SI(F.a.ry),c=CO(F.a.ry);for(let i=0;i<9;i++){const u=((t*1.5+i*.37)%1),z=.9-u*2.3,x=(i%2?1:-1)*(.5+(i%3)*.16),y=.3+(i*.41%1)*1.5;put(m,i,x*c+z*s,y,-x*s+z*c,0,F.a.ry,0,1,1,(1-abs(u-.5)*2)*(1.1+k))}for(let i=0;i<4;i++){const q=i*PI/2+t*.9;put(h,i,CO(q)*.9,.32+abs(SI(t*3+i))*(.25+k*.6),SI(q)*.9,0,-q,2.5,1.1)}F.em(dt,22+k*50,()=>{const q=(Math.random()*4|0)*PI/2+t*.9;F.p('flame',PK(['#ff5a2e','#ffa04a']),CO(q)*.9,.25,SI(q)*.9,0,.9,0,.5,.3)})}},
/* 23 Dê: đàn mây cừu bông trôi */
23(F){const m=F.ins(bd('shp',B=>{[[0,0,.16],[.14,.02,.12],[-.14,.02,.12],[0,.1,.12],[.07,-.05,.11],[-.07,-.05,.11]].forEach(q=>B.add(sph(q[2],10,8),'#ffffff',q[0],q[1],0));B.add(sph(.075,10,8),'#4a3f4a',.25,.04,0);for(const x of[-.1,.1])for(const z of[-.06,.06])B.add(cyl(.02,.02,.12,6),'#4a3f4a',x,-.18,z)}),matC,4);return(t,dt,k)=>{for(let i=0;i<4;i++){const u=t*.6+i*PI/2;put(m,i,CO(u)*1.02,.95+abs(SI(t*2+i*1.4))*(.45+k*.8),SI(u)*1.02,0,-u-PI/2,SI(t*2+i)*.15,1.05+k*.3)}F.em(dt,3,()=>F.p('note','#8a9ac8',rnd(-.5,.5),1.9,0,.1,.4,0,1.6,.18))}},
/* 24 Khỉ: cân đẩu vân vàng + gậy như ý xoay */
24(F){const c=F.add(bd('gcl',B=>{for(let i=0;i<12;i++){const q=i/12*TAU;B.add(sph(.2+(i%3)*.04,10,8),i%2?'#ffe08a':'#fff3c8',CO(q)*.58,.06,SI(q)*.44,0,0,0,1,.55,1)}B.add(sph(.5,14,8),'#ffeeb0',0,.02,0,0,0,0,1.2,.25,1)}),matC),g=F.add(bd('gay',B=>{B.add(cyl(.04,.04,1.5,10),'#d8242f');for(const s of[-1,1]){B.add(cyl(.055,.055,.24,10),'#ffc52e',0,s*.72,0);B.add(sph(.06,8,6),'#ffe58a',0,s*.85,0)}}),matC);return(t,dt,k)=>{c.position.y=.04+SI(t*2)*.03;c.scale.setScalar(1.1+k*.35);const u=t*.9;g.position.set(CO(u)*.95,1.35+k*.5,SI(u)*.95);g.rotation.set(0,-u,t*(5+k*5));g.scale.setScalar(.85+k*.6)}},
/* 25 Gà trống: bình minh mọc sau lưng */
25(F){const s=F.add(M('hsun',()=>new T.CircleGeometry(.85,40,0,PI)),SM('#ff7a2e'),F.b),i2=F.add(M('hsun2',()=>new T.CircleGeometry(.62,40,0,PI)),SM('#ffc52e'),F.b),r=F.ins(shp('wdg',q=>{q.moveTo(-.05,.95);q.lineTo(.05,.95);q.lineTo(.12,1.45);q.lineTo(-.12,1.45)},.01),SM('#ffb02e',{op:.9}),7,['#ff8a3a','#ffc52e'],F.b);return(t,dt,k)=>{const y=.55+SI(t*.9)*.12+k*.4;s.position.set(0,y,-.02);i2.position.set(0,y,-.01);for(let i=0;i<7;i++)put(r,i,0,y,-.03,0,0,(i-3)*.46,1,1+.08*SI(t*3+i)+k*.4)}},
/* 26 Chó: khúc xương và đĩa bay */
26(F){const b=F.ins(bd('bone',B=>{B.add(cyl(.04,.04,.26,8),'#fffaf0',0,0,0,0,0,PI/2);for(const s of[-1,1])for(const e of[-1,1])B.add(sph(.06,8,6),'#fffaf0',s*.15,e*.045,0)}),matC,4),f=F.add(bd('fri',B=>{B.add(cyl(.2,.24,.05,20),'#3a8af0');B.add(cyl(.12,.12,.055,20),'#ffd23a')}),matC);return(t,dt,k)=>{for(let i=0;i<4;i++){const u=t*.9+i*PI/2;put(b,i,CO(u)*.9,.75+(i%2)*.5+SI(t*2+i)*.1,SI(u)*.9,0,t*2,t*3+i,1.15+k*.5)}const v=-t*2.1;f.position.set(CO(v)*1.2,1.75+SI(v*2)*.2,SI(v)*1.2);f.rotation.set(.25,t*12,0);f.scale.setScalar(1+k*.5)}},
/* 27 Heo: chùm bóng bay trái tim */
27(F){const g=shp('hb',heartS,.16),m=[0,1,2,3].map(i=>F.add(g,LM(['#ff6f9a','#ffa0be','#ff4a7a','#ffc2d4'][i],.35),F.b)),l=F.ins(cyl(.008,.008,1,4),SM('#ffffff'),4,null,F.b);return(t,dt,k)=>m.forEach((q,i)=>{const x=(i-1.5)*.52,y=1.95+(i%2)*.35+SI(t*1.4+i)*.08+k*.7,s=.95+k*.4;q.position.set(x,y,0);q.scale.setScalar(s);q.rotation.z=SI(t+i)*.12;const L=y-.95;put(l,i,x*.65,y-L/2-.2,-.02,0,0,-x*.45,1,L,1)})},
/* 28 Vàng khối: thỏi vàng xếp thành vòng thành lũy + mưa xu */
28(F){const g=M('bar',()=>{const q=new T.CylinderGeometry(.12,.19,.13,4,1);q.rotateY(PI/4);q.scale(1.35,1,.75);return q}),n=14,m=F.ins(g,new T.MeshPhongMaterial({color:'#ffbe1a',emissive:'#a86a00',emissiveIntensity:.55,specular:'#fff6c0',shininess:70,flatShading:true}),n);const c=F.ins(cyl(.09,.09,.025,14),LM('#ffd23a',.4),8);return(t,dt,k)=>{for(let i=0;i<n;i++){const a=i<8?i/8*TAU:(i-8)/6*TAU+.3,up=i>=8;const y=up?.95+SI(t*2+i)*.1+k*.8:.07;put(m,i,CO(a+(up?t*.9:0))*.95,y,SI(a+(up?t*.9:0))*.95,up?t+i:0,-a+(up?t:0)+PI/2,0,1.1+k*.3)}for(let i=0;i<8;i++){const u=(t*.6+i*.27)%1;put(c,i,CO(i*2.4)*.7,2.6-u*2.5,SI(i*2.4)*.7,t*5+i,t*3,0,1)}}},
/* 29 Kim cương: viên kim cương lớn trên đầu + tia lăng kính bảy màu */
29(F){const dm=M('dmd',()=>{const g=new T.ConeGeometry(.3,.38,8);g.rotateX(PI);g.translate(0,-.19,0);const h=new T.CylinderGeometry(.19,.3,.13,8);h.translate(0,.065,0);const B=new Build();B.add(g,'#8fe0ff');B.add(h,'#e6faff');return B.mesh(matC).geometry}),mt=()=>new T.MeshPhongMaterial({vertexColors:true,emissive:'#4aa8e0',emissiveIntensity:.35,specular:'#ffffff',shininess:140,flatShading:true,transparent:true,opacity:.93}),b=F.add(dm,mt()),m=F.ins(dm,mt(),6),r=F.ins(shp('prm',s=>{s.moveTo(0,0);s.lineTo(-.09,-1.7);s.lineTo(.09,-1.7)},.005),SM('#ffffff',{op:.6}),6,RB,F.b);return(t,dt,k)=>{const y=2.75+SI(t*1.5)*.06;b.position.y=y;b.rotation.y=t*1.2;b.scale.setScalar(1+k*.7);for(let i=0;i<6;i++){const u=-t*.7+i*TAU/6;put(m,i,CO(u)*1.02,.95+SI(t*1.7+i*2)*.3,SI(u)*1.02,0,t*2+i,.2,.55+k*.35);put(r,i,0,y-.2,0,0,0,(i-2.5)*(.24+k*.16)+SI(t*.6)*.06,1+k*.6,1+k*.2)}}},
/* 30 Cyber: khung lưới hologram và mặt quét */
30(F){const e=F.addO(new T.LineSegments(M('cage',()=>new T.EdgesGeometry(new T.BoxGeometry(1.5,2.3,1.5))),new T.LineBasicMaterial({color:'#ff2fd0'}))),gr=F.add(M('hexg',()=>new T.PlaneGeometry(1.5,1.5)),SM('#12d8f0',{map:M('gridt',()=>canvasTex(128,128,x=>{x.strokeStyle='#fff';x.lineWidth=5;for(let i=0;i<=128;i+=32){x.beginPath();x.moveTo(i,0);x.lineTo(i,128);x.moveTo(0,i);x.lineTo(128,i);x.stroke()}x.fillStyle='#ffffff40';x.fillRect(0,0,128,128)}))}));gr.rotation.x=-PI/2;const c=F.ins(box(.1,.1,.1),new T.MeshBasicMaterial({color:'#fff'}),8,['#22e6ff','#ff2fd0']);return(t,dt,k)=>{e.position.y=1.17;e.rotation.y=t*.4;e.scale.setScalar(1+k*.25+(SI(t*23)>.97?.06:0));gr.position.y=1.17+SI(t*1.8)*1.1;gr.rotation.z=t*.4;for(let i=0;i<8;i++){const u=t*.4;let x=(i&1?1:-1)*.75,z=(i&2?1:-1)*.75,y=1.17+(i&4?1:-1)*1.15;put(c,i,(x*CO(u)+z*SI(u))*(1+k*.25),y,(-x*SI(u)+z*CO(u))*(1+k*.25),t*2,t*2,0,1+abs(SI(t*4+i)))}F.em(dt,5+k*40,()=>F.p('bolt',PK(['#22e6ff','#ff2fd0']),rnd(-.8,.8),rnd(.2,2.1),rnd(-.8,.8),0,0,0,.25,.45))}},
/* 31 Hoàng đế: hai thanh gươm bắt chéo + lính canh gươm */
31(F){const g=bd('sword',B=>{B.add(box(.11,1.15,.03),'#eef2ff',0,.35,0);B.add(cone(.078,.2,4),'#eef2ff',0,1.02,0,0,PI/4,0,1,1,.35);B.add(box(.025,1.05,.04),'#a9b6e8',0,.35,0);B.add(rb(.42,.08,.09,.02),'#ffc52e',0,-.25,0);B.add(cyl(.035,.035,.24,8),'#6a1fb0',0,-.4,0);B.add(sph(.06,8,6),'#ff3d5a',0,-.54,0)}),m=[0,1].map(i=>F.add(g,matC,F.b)),o=F.ins(g,matC,6);return(t,dt,k)=>{m.forEach((q,i)=>{const s=i?1:-1;q.position.set(0,1.2+k*.2,-.03*i);q.rotation.z=s*(.75+SI(t*1.2)*.04);q.scale.setScalar(1.35+k*.4)});for(let i=0;i<6;i++){const u=i/6*TAU+t*.5;put(o,i,CO(u)*1.02,.62+k*1.3+SI(t*2+i)*.06,SI(u)*1.02,PI,-u,0,.5+k*.2)}}},
/* 32 Ngân hà: hệ hành tinh có quỹ đạo + xoáy thiên hà dưới chân */
32(F){const P=[[.16,'#ff9a4a',.95,1.15,1.1],[.11,'#4ac8ff',.75,1.6,1.8],[.13,'#c86aff',1.15,.8,.7]].map((q,i)=>{const o=F.add(i?sph(q[0],14,10):bd('sat',B=>{B.add(sph(.16,16,12),'#ff9a4a');B.add(sph(.162,16,12),'#ffc58a',0,.02,0,0,0,0,1.01,.35,1.01);B.add(tor(.27,.022),'#ffe6b0',0,0,0,PI/2.4,0,0)}),i?LM(q[1],.4):matC),r=F.add(M('orb'+i,()=>new T.TorusGeometry(q[2],.008,4,64)),SM('#b8b0ff',{op:.8}));r.rotation.x=PI/2+(i-1)*.22;r.position.y=q[3];return[o,q]});const d=F.add(pl(2.6,2.6),SM('#ffffff',{map:M('gal',()=>canvasTex(256,256,x=>{x.translate(128,128);for(let i=0;i<900;i++){const u=Math.random(),q=u*7+(i%3)*TAU/3+rnd(-.3,.3),r=u*118;x.fillStyle=['#ffffff','#7a5cff','#35c9ff','#ff7ae0'][i%4];x.globalAlpha=1-u*.5;x.beginPath();x.arc(CO(q)*r,SI(q)*r,rnd(.8,3.4),0,7);x.fill()}const g=x.createRadialGradient(0,0,0,0,0,110);g.addColorStop(0,'#e8dcff');g.addColorStop(.3,'#5a3ae0c0');g.addColorStop(1,'#2a1a8000');x.globalAlpha=.8;x.globalCompositeOperation='destination-over';x.fillStyle=g;x.fillRect(-128,-128,256,256)}))}));d.rotation.x=-PI/2;d.position.y=.03;return(t,dt,k)=>{d.rotation.z=t*.5;d.scale.setScalar(1+k*.6);P.forEach(([o,q],i)=>{const u=t*q[4]+i*2,R=q[2],tl=(i-1)*.22;o.position.set(CO(u)*R,q[3]-SI(u)*SI(tl)*R,SI(u)*R*CO(tl));o.rotation.y=t;o.scale.setScalar(1+k*.6)})}},
/* 33 Tím chói lòa: cổng ma thuật tím + sét */
33(F){const a=F.add(M('gate',()=>new T.TorusGeometry(1.05,.075,10,56)),LM('#a51fff',.6),F.b),b=F.add(M('gate2',()=>new T.TorusGeometry(.92,.02,6,56)),new T.MeshBasicMaterial({color:'#ffd34a'}),F.b),v=F.add(M('gated',()=>new T.CircleGeometry(.98,48)),SM('#ffffff',{map:M('vort',()=>canvasTex(256,256,x=>{x.translate(128,128);const g=x.createRadialGradient(0,0,0,0,0,128);g.addColorStop(0,'#f6c8ff');g.addColorStop(.4,'#a82cf0');g.addColorStop(1,'#3a0a78');x.fillStyle=g;x.fillRect(-128,-128,256,256);x.strokeStyle='#ffd0ff90';x.lineWidth=7;for(let j=0;j<5;j++){x.beginPath();for(let i=0;i<40;i++){const r=i*3.2,q=i*.12+j*TAU/5;x[i?'lineTo':'moveTo'](CO(q)*r,SI(q)*r)}x.stroke()}})),op:.82}),F.b);const lg=new T.BufferGeometry();lg.userData.own=1;lg.setAttribute('position',new T.BufferAttribute(new Float32Array(90),3));const l=F.addO(new T.LineSegments(lg,new T.LineBasicMaterial({color:'#fff'})),F.b);l.frustumCulled=false;let n=0;return(t,dt,k)=>{const s=1.02+SI(t*2)*.02+k*.35;[a,b,v,l].forEach((q,i)=>{q.position.set(0,1.2,[0,.02,-.03,.1][i]);q.scale.setScalar(s)});v.rotation.z=-t*1.6;if((n-=dt)<0){n=.09;const p=lg.attributes.position;for(let j=0;j<5;j++){const u=rnd(0,TAU);let x=CO(u)*1.05,y=SI(u)*1.05;for(let i=0;i<3;i++){p.setXYZ(j*6+i*2,x,y,0);x=x*rnd(1.08,1.2)+rnd(-.12,.12);y=y*rnd(1.08,1.2)+rnd(-.12,.12);p.setXYZ(j*6+i*2+1,x,y,0)}}p.needsUpdate=true}F.em(dt,6+k*40,()=>F.p('bolt',PK(['#d04aff','#ffffff']),rnd(-1.1,1.1),rnd(.3,2.3),rnd(-.6,.6),0,0,0,.22,.5))}},
/* 34 Thiên thần: bốn thẻ kỹ năng L R W S bay quanh + cột sáng trời */
34(F){const n=[['Listening','#2f8af0'],['Reading','#e8463a'],['Writing','#22a06a'],['Speaking','#f0952a']].map(q=>F.add(pl(.62,.26),SM('#ffffff',{map:txt(q[0],'#ffffff',q[1],320,134)}))),c=F.add(tube(.8,4),SM('#fff0b0',{map:gradV(),op:.4}));c.position.y=2;c.rotation.x=PI;return(t,dt,k)=>{n.forEach((q,i)=>{const u=t*.6+i*PI/2,r=1.08+k*.2;q.position.set(CO(u)*r,1.3+SI(t*1.5+i)*.22,SI(u)*r);q.rotation.y=yaw;q.scale.setScalar(1.1+k*.6)});c.material.opacity=.3+k*.5;c.scale.set(1+k*.3,1,1+k*.3);F.em(dt,5+k*22,()=>F.p('feather','#ffffff',rnd(-.8,.8),2.6,rnd(-.8,.8),rnd(-.2,.2),-.55,rnd(-.2,.2),3,.3))}},
/* 35 Reading: quyển sách khổng lồ mở ra sau lưng, trang giấy bay vòng */
35(F){const b=F.add(bd('bigb',B=>{for(const s of[-1,1]){B.add(rb(.95,1.2,.06,.02),'#8a1020',s*.48,0,-.05,0,-s*.28,0);B.add(rb(.86,1.1,.07,.02),'#fff6e2',s*.46,0,.01,0,-s*.28,0);for(let i=0;i<6;i++)B.add(box(.6-(i%3)*.1,.035,.02),i?'#b8a890':'#d8242f',s*.46-(i%3)*.05,.38-i*.15,.055,0,-s*.28,0)}B.add(cyl(.05,.05,1.22,8),'#ffc52e',0,0,-.04)}),matC,F.b),m=F.ins(M('page',()=>{const g=new T.PlaneGeometry(.26,.34,4,1),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.pow(p.getX(i),2)*2.2);g.computeVertexNormals();return g}),new T.MeshLambertMaterial({color:'#fffaf0',emissive:'#8a7a5a',emissiveIntensity:.4,side:T.DoubleSide}),10);return(t,dt,k)=>{b.position.set(0,1.45+SI(t*1.3)*.05,-.1);b.scale.set(1+k*.35,1+k*.35,1);for(let i=0;i<10;i++){const u=(t*.16+i/10)%1,q=u*TAU*2+i;put(m,i,CO(q)*(.7+u*.45),.15+u*2.3,SI(q)*(.7+u*.45),t+i,-q,SI(t*2+i),(1+k*.4)*Math.min(1,u*8,(1-u)*8))}F.em(dt,10+k*50,()=>F.p('flame',PK(['#ff4a2e','#ffb02e']),rnd(-1,1),rnd(.7,1.1),rnd(-.7,.1),0,.8,0,.7,.22))}},
/* 36 Listening: vòng cột âm lượng nhảy theo nhịp + sóng âm quanh tai */
36(F){const n=26,m=F.ins(box(.11,1,.06),new T.MeshBasicMaterial({color:'#fff'}),n,['#16b8f0','#2f7af0','#22d8d8']),r=[0,1,2].map(i=>F.add(M('ear',()=>new T.TorusGeometry(.5,.022,6,40)),SM('#1fb4ff'),F.b));return(t,dt,k)=>{for(let i=0;i<n;i++){const u=i/n*TAU,h=.1+abs(SI(t*3.1+i*1.7)*SI(t*1.7+i*.6))*(.75+k*.7);put(m,i,SI(u)*(.95+k*.3),h/2+.02,CO(u)*(.95+k*.3),0,u,0,1,h,1)}r.forEach((q,i)=>{const u=(t*.6+i/3)%1;q.position.set(0,1.25,0);q.scale.setScalar(.95+u*(1.1+k));q.material.opacity=(1-u)*.95})}},
/* 37 Writing: bút lông khổng lồ viết dải mực xoắn */
37(F){const g=bd('gquill',B=>{for(let i=0;i<7;i++)B.add(sph(.13,10,6),i%2?'#1fae86':'#4ad8ae',(i%2?.05:-.05),.18+i*.13,0,0,0,i%2?-.7:.7,1.25-i*.09,.42,.2);B.add(cyl(.02,.012,1.25,6),'#fff3c8',0,.35,0);B.add(cone(.035,.16,6),'#e8b43a',0,-.33,0,PI)}),m=[0,1].map(()=>F.add(g,matC)),h=M('ink',()=>{const p=[];for(let i=0;i<=50;i++){const u=i/50,q=u*TAU*1.5;p.push(new T.Vector3(CO(q)*.92,.25+u*1.5,SI(q)*.92))}return new T.TubeGeometry(new T.CatmullRomCurve3(p),90,.028,5)}),ik=[0,1].map(i=>F.add(h,LM(i?'#ffc52e':'#10a078',.35)));return(t,dt,k)=>{const q=-t*1.1;ik.forEach((o,i)=>{o.rotation.y=q+i*PI;o.scale.set(1+k*.3,1+k*.3,1+k*.3)});m.forEach((o,i)=>{const u=-(q+i*PI)+TAU*1.5,r=.92*(1+k*.3);o.position.set(CO(u)*r,(1.75+.35)*(1+k*.2),SI(u)*r);o.rotation.set(SI(t*5+i)*.12,0,-.4+SI(t*7)*.08);o.scale.setScalar(1.05+k*.4)});F.em(dt,4+k*26,()=>F.p(PK(['A','B','C']),PK(['#10a078','#e8a01e']),rnd(-.9,.9),rnd(.3,1.6),rnd(-.9,.9),0,.5,0,1.2,.24))}},
/* 38 Speaking: bong bóng thoại 3D bật ra liên tục */
38(F){const W=[['Hello!','#e8304a'],['Wow!','#f0952a'],['Yes, I do!','#a3182f'],['Sounds great!','#e0561e'],['Really?','#c8206a']],m=W.map(q=>F.add(pl(.86,.4),SM('#ffffff',{map:M('sb'+q[0],()=>canvasTex(384,180,x=>{x.fillStyle=q[1];x.beginPath();x.roundRect(6,6,372,126,46);x.fill();x.beginPath();x.moveTo(90,120);x.lineTo(80,174);x.lineTo(156,126);x.fill();x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.font='800 58px "Baloo 2",sans-serif';x.fillText(q[0],192,74,330)}))}),F.b)),w=[0,1,2,3].map(()=>{const q=F.add(M('vw',()=>new T.TorusGeometry(.75,.02,5,48)),SM('#ff9a2e'));q.rotation.x=PI/2;return q});return(t,dt,k)=>{m.forEach((q,i)=>{const u=(t*.24+i/5)%1,s=Math.min(1,u*9)*Math.min(1,(1-u)*7);q.position.set([-.95,.98,-1.02,.95,0][i]*(1+k*.15),[1.2,1.55,1.85,.95,2.55][i]+u*.35,.25);q.scale.setScalar(Math.max(.001,s*(1+.12*SI(u*30)*(1-u))*(1+k*.45)));q.rotation.z=SI(t*2+i)*.07});w.forEach((q,i)=>{const u=(t*.45+i/4)%1;q.position.y=.1+u*2;q.scale.setScalar(1+SI(t*7+i*2)*.1+k*.4);q.material.opacity=SI(u*PI)*.85})}},
/* 39 Champion: cúp vàng + vòng nguyệt quế + pháo hoa */
39(F){const c=F.add(bd('cup',B=>{B.add(M('cupb',()=>new T.LatheGeometry([[.01,-.02],[.1,.02],[.2,.14],[.24,.34],[.22,.34],[.17,.16],[.02,.06]].map(q=>new T.Vector2(q[0],q[1])),20)),'#ffc52e');B.add(cyl(.035,.05,.16,10),'#e8a01e',0,-.08,0);B.add(cyl(.13,.16,.09,16),'#7a2a1a',0,-.2,0);for(const s of[-1,1])B.add(tor(.09,.022),'#ffd84a',s*.27,.2,0);B.add(shp('cst',starS(.08,.035),.03),'#fff',0,.2,.24)}),matC),l=F.add(bd('laur',B=>{for(const s of[-1,1])for(let i=0;i<10;i++){const u=-PI/2+s*(.25+i*.25),r=1.05;B.add(sph(.12,8,6),i%2?'#e8a01e':'#ffd23a',CO(u)*r,SI(u)*r,0,0,0,u+s*.6+PI/2,1.4,.5,.3)}}),matC,F.b);let n=0;return(t,dt,k)=>{c.position.set(0,3.2+SI(t*1.5)*.06+k*.2,0);c.rotation.y=t*1.1;c.scale.setScalar(1.2+k*.8);l.position.set(0,1.75,-.1);l.scale.setScalar(1.1+k*.3);if((n-=dt*(1+k*4))<0){n=1.1;const x=rnd(-1.3,1.3),y=rnd(2.3,3.2),z=rnd(-.8,.4),cc=PK([['#ff4d4d','#ffd23a'],['#43b8ff','#ffffff'],['#4be37a','#ffe84a']]);for(let i=0;i<20;i++){const u=i*2.4,b=Math.acos(1-2*(i+.5)/20);F.p('star',cc[i%2],x,y,z,Math.sin(b)*CO(u)*1.5,Math.cos(b)*1.5,Math.sin(b)*SI(u)*1.5,.9,.24)}}}},
/* 40 Serenity: đài sen nở dưới chân + bướm bay */
40(F){const n=16,p=F.ins(petal(),new T.MeshLambertMaterial({color:'#fff',emissive:'#a03060',emissiveIntensity:.25,side:T.DoubleSide}),n,['#ff8ab8','#ffb6d2','#ff6aa4']),wg=M('bwg',()=>{const g=new T.CircleGeometry(.12,14);g.scale(.8,1.1,1);g.translate(.1,0,0);return g}),w=F.ins(wg,new T.MeshLambertMaterial({color:'#fff',emissive:'#7a4a9a',emissiveIntensity:.5,side:T.DoubleSide}),10,['#ff6ad0','#ff6ad0','#8a6aff','#8a6aff','#ffb02e','#ffb02e','#4ac8ff','#4ac8ff','#ff5a8a','#ff5a8a']),h=F.add(shp('h40',heartS,.1),LM('#ff4a90',.4));return(t,dt,k)=>{const o=.95+SI(t*.9)*.16+k*.25;for(let i=0;i<n;i++){const q=i<9,u=(q?i/9:(i-9)/7)*TAU;O3.position.set(SI(u)*(q?.42:.28),.03,CO(u)*(q?.42:.28));O3.rotation.set(o*(q?1.05:.72),u,0,'YXZ');O3.scale.setScalar((q?1.35:1.05)*(1+k*.35));O3.updateMatrix();p.setMatrixAt(i,O3.matrix)}O3.rotation.order='XYZ';p.instanceMatrix.needsUpdate=true;for(let i=0;i<5;i++){const u=t*.8+i*TAU/5,x=CO(u)*1.02,y=1.15+SI(t*1.3+i*2)*.5,z=SI(u)*1.02,f=SI(t*13+i)*.9;put(w,i*2,x,y,z,0,-u+f,.2,1+k*.5);put(w,i*2+1,x,y,z,0,-u+PI-f,-.2,1+k*.5)}h.position.set(0,2.55+SI(t*2)*.05,0);h.rotation.y=SI(t)*.7;h.scale.setScalar((.6+abs(SI(t*2.6))*.12)*(1+k*1.1))}},
/* 41 Trạng Nguyên: đàn diều lượn trên đầu + chữ vàng xếp thành từ */
41(F){const g=bd('mkite',B=>{B.add(box(.24,.24,.015),'#ff5a4a',0,0,0,0,0,PI/4);B.add(box(.11,.11,.02),'#ffd34a',0,0,0,0,0,PI/4);for(let i=0;i<4;i++)B.add(box(.05,.05,.012),['#4a90d9','#ffd34a','#4fa876','#ff8a72'][i],0,-.23-i*.08,0,0,0,PI/4)}),m=F.ins(g,matC,5),WD=['LEARN','DREAM','SHINE','BRAVE','SMART'],w=F.add(pl(1.7,.5),SM('#ffffff',{map:txt('LEARN','#ffc52e','',440,130)}),F.b);return(t,dt,k)=>{for(let i=0;i<5;i++){const u=t*.7+i*TAU/5;put(m,i,CO(u)*1.15,1.9+SI(t*1.6+i*1.7)*.3+k*.5,SI(u)*1.15,SI(t+i)*.3,-u,SI(t*2+i)*.35,1.1+k*.5)}const q=(t*.4|0)%5;if(q!==F.q){F.q=q;w.material.map=txt(WD[q],'#ffc52e','',440,130)}const u=(t*.4)%1;w.position.set(0,2.55+k*.3,.1);w.scale.setScalar(Math.max(.01,Math.min(1,u*7)*Math.min(1,(1-u)*7))*(.9+k*.5))}},
/* 42 Áo số 7: sân cỏ dưới chân + bóng lửa xoay quanh */
42(F){const p=F.add(M('pit',()=>new T.CircleGeometry(1.1,44)),SM('#ffffff',{map:M('pitt',()=>canvasTex(256,256,x=>{for(let i=0;i<8;i++){x.fillStyle=i%2?'#3fae55':'#2f9a48';x.fillRect(0,i*32,256,32)}x.strokeStyle='#fff';x.lineWidth=7;x.beginPath();x.arc(128,128,119,0,7);x.stroke();x.beginPath();x.arc(128,128,44,0,7);x.moveTo(0,128);x.lineTo(256,128);x.stroke()}))}));p.rotation.x=-PI/2;p.position.y=.02;const b=F.add(bd('fbal',B=>{B.add(sph(.17,14,10),'#fff');[[0,1,0],[0,-1,0],[.9,.4,0],[-.9,.4,0],[0,.4,.9],[0,.4,-.9],[.6,-.5,.6],[-.6,-.5,-.6]].forEach(q=>B.add(sph(.06,8,6),'#1c1c24',q[0]*.13,q[1]*.13,q[2]*.13))}),matC);return(t,dt,k)=>{const u=t*2.6,x=CO(u)*1.05,y=1+SI(u*.7)*.6,z=SI(u)*1.05;b.position.set(x,y,z);b.rotation.set(t*8,t*5,0);b.scale.setScalar(1.1+k*.7);p.scale.setScalar(1+k*.35);F.em(dt,42+k*50,()=>F.p('flame',PK(['#ff3a1e','#ff9a2e','#ffd23a']),x+rnd(-.05,.05),y+rnd(-.05,.05),z+rnd(-.05,.05),0,.25,0,.55,rnd(.24,.42)))}},
/* 43 Học Bá: chữ "10 ĐIỂM" + chồng sách bay + bảng vàng */
43(F){const s=F.add(pl(1.35,.5),SM('#ffffff',{map:txt('10 ĐIỂM','#ff3b30','#fff6c8',420,150)}),F.b),n=5,b=F.ins(bd('bk',B=>{B.add(rb(.32,.08,.24,.015),'#ffffff',0,0,0);B.add(box(.29,.05,.02),'#e8e0d0',0,0,.12)}),matC,n,['#e0222f','#2f7de0','#2fa35a','#ffc52e','#a05aff']),ck=F.ins(shp('tick',q=>{q.moveTo(-.12,0);q.lineTo(-.03,-.1);q.lineTo(.15,.13);q.lineTo(.12,.16);q.lineTo(-.03,-.04);q.lineTo(-.09,.03)},.03),LM('#1fae4a',.4),6);return(t,dt,k)=>{s.position.set(0,2.55+SI(t*2)*.05+k*.2,0);s.rotation.z=-.06+SI(t*1.4)*.05;s.scale.setScalar(.9+k*.8);for(let i=0;i<n;i++){const u=t*.8+i*TAU/n;put(b,i,CO(u)*1,.7+(i%2)*.35+SI(t*2+i)*.1,SI(u)*1,.2,-u,SI(t+i)*.2,1.1+k*.4)}for(let i=0;i<6;i++){const u=(t*.4+i/6)%1,q=i*2.1;put(ck,i,CO(q)*.85,.4+u*1.6,SI(q)*.85,0,yaw,0,SI(u*PI)*(1.1+k*.5))}}},
/* 44 Áo số 9: cơn bão băng xanh, bóng sao chổi và đèn sân */
44(F){const l=[-1,1].map(s=>F.add(bd('lamp',B=>{B.add(cyl(.03,.04,2.1,8),'#5a6478',0,1.05,0);B.add(rb(.44,.28,.06,.02),'#39445a',0,2.2,0);for(let i=0;i<6;i++)B.add(sph(.055,8,6),'#fffbe0',(i%3-1)*.13,2.2+(i>2?.065:-.065),.05)}),matC,F.b)),be=[-1,1].map(()=>F.add(M('beam9',()=>{const g=new T.ConeGeometry(.55,2,20,1,true);g.translate(0,-1,0);return g}),SM('#8fdcff',{op:.4}),F.b)),b=F.ins(sph(.11,12,8),LM('#ffffff',.3),3);return(t,dt,k)=>{l.forEach((q,i)=>{const s=i?1:-1;q.position.set(s*1.15,0,-.15);q.rotation.y=-s*.35;be[i].position.set(s*1.12,2.2,-.05);be[i].rotation.z=-s*(.72+SI(t*1.4+i)*.12);be[i].material.opacity=.32+k*.4});for(let i=0;i<3;i++){const u=-t*2.2+i*TAU/3,x=CO(u)*.98,y=.6+i*.5,z=SI(u)*.98;put(b,i,x,y,z,t*6,0,0,1.1+k*.6);if(Math.random()<dt*16)F.p('glow',PK(['#2f9af0','#7cc8f5']),x,y,z,0,0,0,.6,.4)}}},
};
/* ================= CHIÊU RIÊNG (phím Q): mỗi bộ một tên, một động tác =================
   hàm (u 0..1, s giây, o): o.x/y/z dời chỗ, o.rx/ry/rz xoay người, o.sy co giãn, o.f phóng to, L/R tay [trước-sau, dang], l/r chân */
const EN=u=>SI(clamp(u,0,1)*PI),ez=u=>{u=clamp(u,0,1);return u*u*(3-2*u)},sg=(u,a,b)=>clamp((u-a)/(b-a),0,1),UP=(o,z=.35)=>{o.L=[-2.9,z];o.R=[-2.9,-z]},TT=(o,z=1.5)=>{o.L=[0,z];o.R=[0,-z]};
const SKL={
0:['Vươn vai',(u,s,o)=>{UP(o,.25);o.sy=1+EN(u)*.12;o.rz=SI(s*3)*.22}],1:['Quấn khăn ấm',(u,s,o)=>{o.L=[-1.2,-.7];o.R=[-1.2,.7];o.x=SI(s*45)*.03;o.ry=SI(s*2.2)*.5}],2:['Nhún hip-hop',(u,s,o)=>{o.y=abs(SI(s*7))*.12;o.rz=SI(s*7)*.16;o.L=[-1.5+SI(s*7)*.8,.3];o.R=[-1.5-SI(s*7)*.8,-.3];o.l=SI(s*7)*.4;o.r=-SI(s*7)*.4}],
3:['Phi cơ tri thức',(u,s,o)=>{const q=(s*1.1)%1,w=ez(sg(q,.35,.55));o.R=[-3+w*2.4,-.2];o.L=[-1,.4];o.ry=-.7+w*1.1;o.rx=w*.25;o.l=-w*.6}],
4:['Cúi chào hoa hồng',(u,s,o)=>{const b=EN(sg(u,.15,.85));o.rx=b*.85;o.R=[-.6-b*.5,.75];o.L=[.3,1.2*b];o.l=.4*b}],
5:['Với tới mặt trăng',(u,s,o)=>{o.y=EN(u)*1.05;o.R=[-3,-.08];o.L=[.3,.5];o.r=-.9*EN(u);o.rz=.12;o.ry=SI(s)*.3}],
6:['Thái Dương trỗi dậy',(u,s,o)=>{o.y=ez(u*3)*(1-ez(sg(u,.82,1)))*1.25+SI(s*5)*.04;TT(o,1.25+EN(u)*.9);o.ry=ez(u)*TAU;o.l=.15;o.r=-.1}],
7:['Trượt cầu vồng',(u,s,o)=>{const q=-CO(u*PI*2);o.x=q*1.05*EN(u);o.y=(1-abs(q))*.8*EN(u);o.rz=-q*.55;o.L=[-1.4,1.3];o.R=[-1.4,-1.3];o.l=-.5;o.r=-.5}],
8:['Hỏa Long cuồng nộ',(u,s,o)=>{const c=sg(u,0,.25),j=sg(u,.25,.85);o.sy=1-EN(c)*.3;o.y=EN(j)*1.5;o.ry=ez(j)*TAU*3;j>0&&j<1?UP(o,.8):(o.L=[.6,.5],o.R=[.6,-.5]);o.l=o.r=-EN(j)*.8}],
9:['Hổ vồ ba vuốt',(u,s,o)=>{const q=u*3%1,i=u*3|0,w=ez(q*2.2);o.z=EN(q)*.7;o.y=EN(q)*.35;o.rx=.35;const a=[-3+w*2.3,(.9-w*1.6)],b=[-.8,.5];if(i%2){o.L=a;o.R=[b[0],-b[1]]}else{o.R=[a[0],-a[1]];o.L=b}o.l=-EN(q);o.r=EN(q)*.8}],
10:['Sải cánh lượn vòng',(u,s,o)=>{const q=ez(u)*TAU,e=EN(u);o.x=SI(q)*1.1;o.z=CO(q)*1.1-1.1;o.y=e*1.2;o.ry=q+PI/2;o.rx=.95*e;o.rz=-.45*e;TT(o,1.45+SI(s*9)*.3);o.l=o.r=.3}],
11:['Điệu Waltz cung đình',(u,s,o)=>{const q=u*TAU*2;o.x=SI(q)*.45;o.z=CO(q)*.45-.45;o.ry=-u*TAU*3;o.y=abs(SI(s*4.5))*.08;o.L=[-1.4,1];o.R=[-1.2,.5]}],
12:['Cơn sốt Disco',(u,s,o)=>{const q=(s*3|0)%2;o.R=q?[-2.6,-.9]:[-.5,1.1];o.L=[.1,.75];o.ry=q?-.35:.35;o.rz=q?.12:-.12;o.x=q?-.12:.12;o.r=q?-.35:0;o.y=abs(SI(s*9.4))*.07}],
13:['Ho ho ho!',(u,s,o)=>{const q=SI(s*17);o.sy=1+q*.055;o.f=1.12;o.rx=-.22;o.L=[-.8,-.35];o.R=[-.8,.35];o.y=abs(q)*.03}],
14:['Phi nước kiệu trên tuyết',(u,s,o)=>{const q=s*8;o.y=abs(SI(q))*.5;o.rx=SI(q*2)*.2;o.l=SI(q)*1.2;o.r=-SI(q)*1.2;o.L=[-1.4+SI(q)*.5,.1];o.R=[-1.4-SI(q)*.5,-.1];o.ry=u*TAU}],
15:['Lật đật người tuyết',(u,s,o)=>{o.rz=SI(s*5.5)*.75*(1-u*.5);o.rx=CO(s*5.5)*.4*(1-u*.5);TT(o,1.3)}],
16:['Chạm gót yêu tinh',(u,s,o)=>{const q=s*1.6%1,d=(s*1.6|0)%2?1:-1;o.y=EN(q)*.6;o.x=d*EN(q)*.4;o.rz=d*EN(q)*.45;o.l=o.r=0;o.lz=d*EN(q)*.8;o.L=[-.2,2];o.R=[-.2,-2]}],
17:['Vũ điệu băng tuyết',(u,s,o)=>{o.ry=u*u*TAU*6;o.rx=.1;o.l=1.1*EN(u);UP(o,.9*(1-u));o.y=.05;o.x=SI(u*TAU)*.5}],
18:['Chạy trốn thoăn thoắt',(u,s,o)=>{const q=s*2.8,d=CO(q);o.x=SI(q)*1.1*EN(u);o.ry=d>0?PI/2:-PI/2;o.l=SI(s*34)*1.1;o.r=-o.l;o.rx=.35;o.L=[-1.3,.1];o.R=[-1.3,-.1];o.sy=.88}],
19:['Trâu rừng húc đá',(u,s,o)=>{const p=sg(u,0,.4),c=sg(u,.4,.62),b=sg(u,.7,1);o.rx=.65;o.r=p<1?SI(s*16)*.7:0;o.z=ez(c)*1.4*(1-ez(b))-EN(p)*.2;o.L=[.9,.35];o.R=[.9,-.35];if(c>0&&c<1){o.l=SI(s*28);o.r=-o.l}}],
20:['Mèo lăn đùa len',(u,s,o)=>{const e=EN(sg(u,0,1));o.rx=-1.45*Math.min(1,e*2.5);o.ry=SI(s*4)*.5;o.L=[-1.6+SI(s*9)*.4,.2];o.R=[-1.6-SI(s*9)*.4,-.2];o.l=-1+SI(s*8)*.3;o.r=-1-SI(s*8)*.3}],
21:['Điệu múa rắn',(u,s,o)=>{o.sy=.72+.38*abs(SI(u*TAU));o.rz=SI(s*6)*.42;o.x=SI(s*6+1)*.22;o.ry=SI(s*3)*.7;UP(o,-.12+SI(s*6)*.25)}],
22:['Tung vó hí vang',(u,s,o)=>{const e=EN(u);o.rx=-.7*e;o.y=.25*e;o.r=-1.5*e+SI(s*14)*.4;o.l=-.2;o.L=[-1.7+SI(s*13)*.5,.2];o.R=[-1.7-SI(s*13)*.5,-.2]}],
23:['Dê con vượt rào',(u,s,o)=>{const q=u*4%1,d=(u*4|0)%2;o.y=EN(q)*1.05;o.l=o.r=-1.1*EN(q);o.L=[-.9*EN(q),.3];o.R=[-.9*EN(q),-.3];o.ry=((u*4|0)+ez(q))*PI/2;o.sy=1-.2*(1-EN(q))}],
24:['Cân Đẩu Vân lộn vòng',(u,s,o)=>{const j=sg(u,.05,.92);o.rx=ez(j)*TAU*3;o.y=EN(j)*1.35;o.l=o.r=-1.3*EN(j);o.L=[-1.6,-.2];o.R=[-1.6,.2]}],
25:['Gáy gọi bình minh',(u,s,o)=>{const e=ez(u*3)*(1-ez(sg(u,.85,1)));o.rx=-.38*e;o.sy=1+.16*e;o.y=.06*e;o.L=[.2,1+SI(s*20)*.65];o.R=[.2,-1-SI(s*20)*.65]}],
26:['Lăn tròn xin thưởng',(u,s,o)=>{const j=sg(u,.1,.62),k=sg(u,.65,.95);o.rz=ez(j)*TAU;o.x=-EN(j)*.7;if(k>0){o.sy=.86;o.L=[-1.5+SI(s*15)*.35,.1];o.R=[-1.5-SI(s*15)*.35,-.1];o.l=o.r=-1.1}}],
27:['Heo bay bồng bềnh',(u,s,o)=>{const e=EN(u);o.f=1+e*.35;o.y=e*1.1+SI(s*4)*.08;o.rz=SI(s*2.4)*.3;TT(o,1.2);o.lz=.5*e;o.rl=1}],
28:['Tượng vàng gồng cơ',(u,s,o)=>{const q=(u*4|0);o.L=[[-1.5,1.7],[-2.9,.7],[-.4,-.7],[-2.2,1.9]][q];o.R=[[-1.5,-1.7],[-.2,-.8],[-.4,.7],[-2.2,-1.9]][q];o.ry=[0,.6,-.6,0][q];o.f=1+(1-ez(u*4%1*3))*.12;o.r=[0,-.5,.3,0][q]}],
29:['Xoay mũi chân pha lê',(u,s,o)=>{o.y=.14*EN(u);o.ry=u*TAU*2;o.L=[-2.7,-.2];o.R=[-2.7,.2];o.r=-1.4*EN(u);o.sy=1+.08*EN(u)}],
30:['Lỗi hệ thống Robot',(u,s,o)=>{const q=s*4|0,h=n=>(SI(q*12.9+n*78.2)*43758.5%1+1)%1;o.L=[-(h(1)*4|0)*.8,(h(2)*3|0)*.6];o.R=[-(h(3)*4|0)*.8,-(h(4)*3|0)*.6];o.ry=((h(5)*5|0)-2)*.4;o.rx=((h(6)*3|0)-1)*.15;o.x=h(7)>.7?SI(s*90)*.06:0}],
31:['Thánh chỉ đăng quang',(u,s,o)=>{const a=ez(sg(u,.1,.3)),b=ez(sg(u,.55,.68));o.R=[-3.05*a+b*1.5,-.1];o.L=[.2,.85];o.f=1+a*.16;o.r=-EN(sg(u,.4,.62))*1.1;o.y=b>0&&b<1?-.04:0;o.rx=-a*.12+b*.2}],
32:['Trôi không trọng lực',(u,s,o)=>{const e=EN(u);o.y=e*1.35;o.rx=ez(u)*TAU;o.rz=SI(u*TAU)*1.2;o.ry=u*TAU;o.L=[-1+SI(s*2),1.1];o.R=[-1-SI(s*2),-1.1];o.l=-.6+SI(s*1.7)*.3;o.r=.4}],
33:['Dịch chuyển tức thời',(u,s,o)=>{const q=u*4%1,i=u*4|0,v=Math.min(1,sg(q,.12,.3),1-sg(q,.82,.96));o.f=Math.max(.02,v);o.x=[0,-1.15,1.15,0][i];o.y=[0,.3,.5,0][i];o.ry=[0,.7,-.7,0][i]+(1-v)*4;o.L=[-1.5,-.3];o.R=[-1.5,.3]}],
34:['Giáng trần',(u,s,o)=>{const q=ez(sg(u,.12,.8));o.y=u<.12?ez(u/.12)*2:2*(1-q);TT(o,.7+(1-q)*.8);o.rx=-.1;o.r=-.5*(1-q);o.l=.25*(1-q)}],
35:['Nện trang sách chấn động',(u,s,o)=>{const j=sg(u,.05,.5),d=sg(u,.5,.58),e=sg(u,.8,1);o.y=d>0?1.7*(1-d):ez(j)*1.7;if(d<1){UP(o,.15);o.l=o.r=-.8}else{o.sy=.68+.32*ez(e);o.L=[-.7,.4];o.R=[-.7,-.4];o.rx=.35*(1-e)}}],
36:['Quẩy theo nhịp bass',(u,s,o)=>{const q=abs(SI(s*8.4));o.rx=q*.6;o.y=(1-q)*.08;o.L=[-2.2,-.45];o.R=[-2.2+q*.9,-.35];o.l=.25;o.r=-.25;o.ry=SI(s*2.1)*.35}],
37:['Thư pháp cuồng thảo',(u,s,o)=>{const q=u*TAU*2;o.R=[-1.6+SI(q*1.5)*1.3,-.4+CO(q*1.5)*.9];o.L=[.5,.6];o.x=SI(q)*.55;o.z=SI(q*2)*.3;o.ry=SI(q)*1.1;o.rz=-SI(q)*.25;o.l=SI(q)*.6;o.r=-SI(q)*.6}],
38:['Hùng biện bùng nổ',(u,s,o)=>{const q=(s*1.8)%1;o.R=[-1.75,.55];o.L=q<.5?[-1.5,1.5]:[-2.8,.5];o.rx=.18-EN(q)*.35;o.ry=SI(s*1.8*PI)*.45;o.l=-.35;o.z=EN(q)*.12}],
39:['Sư tử gầm đăng quang',(u,s,o)=>{const e=EN(sg(u,.05,.75));o.rx=-.62*e;o.y=.18*e;o.R=[-3,-.15];o.L=[-1.2,.2];o.z=-.2*e+(u>.75?EN(sg(u,.75,1))*.3:0)}],
40:['Sen nở tĩnh tâm',(u,s,o)=>{const a=ez(sg(u,0,.25)),b=ez(sg(u,.4,.75));o.sy=1-.3*a+.3*b;o.L=[-1.5*a-1.3*b,-.45*a+1.3*b];o.R=[-1.5*a-1.3*b,.45*a-1.3*b];o.ry=b*TAU;o.y=b*(1-sg(u,.85,1))*.35}],
41:['Chạy diều lên trời',(u,s,o)=>{const q=u*TAU;o.x=SI(q)*.95;o.z=CO(q)*.95-.95;o.ry=q+PI/2;o.R=[-2.9+SI(s*4)*.15,-.25];o.L=[SI(s*13)*.8,.2];o.l=SI(s*13)*.95;o.r=-o.l;o.y=abs(SI(s*13))*.1;o.rx=.2}],
42:['Bật cao xoay mừng bàn',(u,s,o)=>{const r=sg(u,0,.25),j=sg(u,.25,.6);if(r<1){o.l=SI(s*20);o.r=-o.l;o.z=-EN(r*.5)*.4}o.z=j>0?-.4*(1-j):o.z;o.y=EN(j)*1.3;o.ry=j>0?ez(j)*PI:0;if(j<1&&j>0)UP(o,.3);else if(j>=1){o.L=[.35,.95];o.R=[.35,-.95];o.lz=.35;o.ry=PI+ez(sg(u,.8,1))*PI}}],
43:['Lộn santo ăn điểm 10',(u,s,o)=>{const c=sg(u,0,.18),j=sg(u,.18,.62);o.sy=1-EN(c)*.25;o.rx=-ez(j)*TAU;o.y=EN(j)*1.2;o.l=o.r=-1.4*EN(j);if(j>=1){o.L=[-2.9,.5];o.R=[-.4,.8]}else UP(o,.2)}],
44:['Trượt gối sân băng',(u,s,o)=>{const j=ez(sg(u,.08,.6)),b=ez(sg(u,.82,1));o.z=-.9+j*2*(1-b)+b*.9;if(u<.08)o.z=-.9*u/.08;o.y=-.17*(1-b)*Math.min(1,u*12);o.l=o.r=1.35*(1-b);o.rx=-.4*(1-b);o.L=[-1.9,1.2];o.R=[-1.9,-1.2]}]};
const SD=3.2,QE=new T.Euler(0,0,0,'YXZ'),QQ=new T.Quaternion();
/* chạy sau khi tư thế thường đã tính xong */
function skillPose(a,dt){const c=a.c;if(!(a.shine>0)){if(a.sk){a.sk=0;c.root.scale.set(1,1,1);c.P.lL.rotation.z=c.P.mount&&!a.sit?.75:0;c.P.lR.rotation.z=c.P.mount&&!a.sit?-.75:0;c.root.rotation.order='XYZ';c.root.rotation.set(0,a.ry,0)}return}
  a.sk=1;const s=SD-a.shine,u=clamp(s/SD,0,1),o={x:0,y:0,z:0,rx:0,ry:0,rz:0,sy:1,f:1,l:null,r:null,lz:0},P=c.P;(SKL[a.look.skin]||SKL[0])[1](u,s,o);
  const w=Math.min(1,u*9,(1-u)*7),mx=(g,x,z)=>{g.rotation.x+=(x-g.rotation.x)*w;g.rotation.z+=(z-g.rotation.z)*w};if(o.L)mx(P.aL,o.L[0],o.L[1]);if(o.R)mx(P.aR,o.R[0],o.R[1]);if(a.sit)return;
  if(!P.mount){if(o.l!=null)P.lL.rotation.x=o.l*w;if(o.r!=null)P.lR.rotation.x=o.r*w;P.lL.rotation.z=o.lz*w;P.lR.rotation.z=-o.lz*w}
  /* xoay quanh hông để lộn vòng không cắm đầu xuống sàn */
  const q=w,full=v=>abs(v)>3?v:v*q,H=P.mount?1:.75;QE.set(full(o.rx),a.ry+full(o.ry),full(o.rz),'YXZ');QQ.setFromEuler(QE);c.root.quaternion.copy(QQ);v3.set(0,-H,0).applyQuaternion(QQ);
  const cs=CO(a.ry),sn=SI(a.ry),X1=(o.x*cs+o.z*sn)*q,Z1=(-o.x*sn+o.z*cs)*q;c.root.position.set(clamp(a.x+X1,-X+.4,X-.4)+v3.x,(a.g||0)+H+v3.y+o.y*q,clamp(a.z+Z1,ZF+.4,ZB-.4)+v3.z);const f=1+(o.f-1)*q,y=1+(o.sy-1)*q;c.root.scale.set(f,f*y,f)}
function skBtn(){const b=$('aQ');b.replaceChildren(el('kbd','','Q'),document.createTextNode((SKL[look.skin]||SKL[0])[0]))}
function skillName(a){const n=(SKL[a.look.skin]||SKL[0])[0],q=(SHN[a.look.skin]||[0,0,['#ffd23a']])[2][0];const m=new T.Sprite(new T.SpriteMaterial({map:M('sn'+n,()=>canvasTex(768,128,x=>{x.font='800 74px "Baloo 2",sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=20;x.strokeStyle='#2b1430';x.strokeText(n,384,68,730);x.fillStyle=/^#ffffff$/i.test(q)?'#ffe9a0':q;x.fillText(n,384,68,730)})),transparent:true,depthTest:false}));m.renderOrder=9;S.add(m);a.sn&&S.remove(a.sn);a.sn=m}
/* dấu chân khi đi: mỗi bộ một kiểu */
const TRL={5:['star',['#8fa8ff']],7:['glow',RB],8:['flame',['#ff5a1f','#ffb02e']],9:['leaf',['#ff9a2e']],10:['feather',['#fff']],13:['snow',['#fff']],14:['snow',['#bfe6ff']],15:['snow',['#fff']],16:['conf',['#e0222f','#37ad68']],17:['snow',['#8fdcff']],18:['ring',['#ffc52e']],20:['heart',['#ff9ab4']],21:['ring',['#5fe07a']],22:['flame',['#ff5a2e']],24:['glow',['#ffe08a']],25:['feather',['#ff5a2e','#2fa35a']],26:['heart',['#ffb06a']],27:['heart',['#ff8fb0']],28:['gold',GOLD],29:['star',['#8fe4ff']],30:['bolt',['#22e6ff','#ff2fd0']],31:['gold',['#b45aff']],32:['star',['#8a7aff','#35e0ff']],33:['bolt',['#d04aff']],34:['feather',['#fff']],35:['book',['#ff5a4a']],36:['note',['#22b8f0']],37:['A',['#10a078']],38:['note',['#ff9a2e']],39:['gold',GOLD],40:['leaf',['#ff9ac8']],41:['B',['#ffb000']],42:['flame',['#ff5a2e']],43:['book',['#2f7de0','#e0222f']],44:['bolt',['#3fa8f0']]};
function fxOn(a){const mk=SIG[a.look.skin];if(!mk)return;const g=new T.Group(),b=new T.Group();g.add(b);S.add(g);const F={a,g,b,q:-1,n:0,addO(m,p){(p||g).add(m);return m},add(ge,mt,p){const m=new T.Mesh(ge,mt);(p||g).add(m);return m},
    ins(ge,mt,n,cs,p){const m=new T.InstancedMesh(ge,mt,n);m.frustumCulled=false;if(cs)for(let i=0;i<n;i++)m.setColorAt(i,new T.Color(cs[i%cs.length]));(p||g).add(m);return m},
    em(dt,r,f){F.n+=dt*r*qual*(F.far?.4:1);let c=0;while(F.n>1){F.n--;if(c++<8)f()}},p(i,c,x,y,z,vx,vy,vz,l,s){puff(G_[i],c,a.x+x,g.position.y+y,a.z+z,vx,vy,vz,l,s)}};
  F.run=mk(F);F.t=rnd(0,9);F.k=0;F.tn=0;a.fx=F}
function fxOff(a){if(a.sn){S.remove(a.sn);a.sn.material.dispose();a.sn=null}a.shine=0;if(!a.fx)return;S.remove(a.fx.g);a.fx.g.traverse(m=>{if(m.material&&m.material!==matC&&m.material!==matG)m.material.dispose();if(m.geometry&&m.geometry.userData.own)m.geometry.dispose();if(m.isInstancedMesh)m.dispose()});a.fx=null}
function doShine(a){a.shine=SD;const q=SHN[a.look.skin]||['fountain','star',GOLD];a.act='';a.actT=0;a.joyT=SD;skillName(a);const id=a.look.skin;boom(a,q[0],q[1],q[2],60);for(const d of(q[3]||[900,1700]))setTimeout(()=>{if(a.c&&shown&&a.look.skin===id)boom(a,q[0],q[1],q[2],46)},d)}
function fxStep(a,dt,t){if(a.shine>0)a.shine-=dt;skillPose(a,dt);if(a.sn){const k=SD-a.shine,m=a.sn;if(a.shine<=0){S.remove(m);m.material.dispose();a.sn=null}else{const z=ez(k*5)*(1+.35*SI(Math.min(1,k*3)*PI));const dx=cam.position.x-a.x,dz=cam.position.z-a.z,dl=Math.hypot(dx,dz)||1;m.position.set(a.x+dx/dl*1.1,(a.g||0)+.12,a.z+dz/dl*1.1);const zz=z*Math.min(1,cam.aspect*1.25);m.scale.set(2.7*zz||.01,.45*zz||.01,1);m.material.opacity=Math.min(1,a.shine*3)}}const F=a.fx;if(!F)return;const g=F.g,d=Math.hypot(a.x-cam.position.x,a.z-cam.position.z);g.visible=a.c.root.visible&&d<17;if(!g.visible)return;F.far=d>8;
  g.position.set(a.x,(a.g||0)+a.y,a.z);F.k+=((a.shine>.35?1:0)-F.k)*Math.min(1,dt*5);F.t+=dt*(1+F.k*1.3)*(calm?.4:1);const vx=a.x-cam.position.x,vz=a.z-cam.position.z,l=Math.hypot(vx,vz)||1,r=a.stat?.45:.8;F.b.position.set(vx/l*r,a.sit?-.1:0,vz/l*r);F.b.rotation.y=Math.atan2(-vx,-vz);
  F.run(F.t,dt,F.k);const f=TRL[a.look.skin];if(f&&a.walk>.3&&!a.sit){F.tn+=dt;if(F.tn>.07/qual){F.tn=0;puff(G_[f[0]],PK(f[1]),a.x+rnd(-.16,.16),g.position.y+rnd(.04,.2),a.z+rnd(-.16,.16),0,rnd(.1,.3),0,rnd(.7,1.2),rnd(.18,.3))}}}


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
function kill(a){fxOff(a);petOff(a);S.remove(a.c.root);a.c.root.traverse(m=>{if(m.isMesh&&m.geometry!==faceGeo)m.geometry.dispose()});a.tag.remove();a.bub.remove();const i=actors.indexOf(a);if(i>=0)actors.splice(i,1)}
let snd=true;
function voice(t,girl){try{if(!snd||!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.88;u.pitch=girl?1.35:1;const v=speechSynthesis.getVoices().find(v=>/^en[-_]US/.test(v.lang));if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}}
function say(a,t,quiet){a.bub.textContent=t;a.bub.hidden=false;a.talkT=clamp(t.length*.065,1.4,6);a.bubT=a.talkT+2.2;if(!quiet)voice(t,a.c.girl)}
function pose(a,dt,t){const{P,bodyG,head,fm}=a.c,mt=P.mount&&!a.sit,sw=Math.sin(a.ph*9)*a.walk;
  a.ph+=dt*(a.walk>.05?1:0);const br=Math.sin(t*2.2+a.z*3);
  bodyG.position.y=a.y+(a.sit?.075:Math.abs(Math.cos(a.ph*9))*.05*a.walk)+br*.006;
  if(P.mount){P.mount.visible=!a.sit;P.mount.position.y=a.y+Math.abs(Math.cos(a.ph*9))*.04*a.walk;P.ml.forEach((l,i)=>l.rotation.x=(i%3?1:-1)*sw*.7)}if(mt)bodyG.position.y+=.55;bodyG.position.z=mt?-.08:0;
  bodyG.rotation.y=a.act==='dance'&&a.actT>0?Math.sin(t*6)*.5:a.act==='shine'&&a.shine>2?(a.shine-2)*TAU:0;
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
const Q=[['hi','Chào thầy'],['sit','Ngồi vào bàn'],['les','Trả lời thầy'],['pal','Bắt chuyện'],['san','Tìm ông Noel']],qd={};let goalK='hi';
function quest(k){if(k)qd[k]=1;const n=Q.filter(q=>qd[q[0]]).length,g=Q.find(q=>!qd[q[0]]);goalK=g?g[0]:'';$('gn').textContent=n+'/'+Q.length;$('gn').style.setProperty('--p',n/Q.length*100+'%');$('gt').textContent=g?g[1]:'Tự học thôi';$('ql').replaceChildren(...Q.map(([i,t])=>{const l=document.createElement('li');l.textContent=t;if(qd[i])l.className='ok';return l}))}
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
const kd=e=>{if(!shown||A.busy&&A.busy()||e.ctrlKey||e.metaKey||e.altKey)return;if(typing(e)){if(e.key==='Escape')e.composedPath()[0].blur();return}const k=e.code;if(/^(Arrow|Space)/.test(k)&&!wrap.classList.contains('w'))e.preventDefault();e.stopPropagation();if(e.repeat)return;
  if(k==='Escape'){if(!$('pan').hidden)closePan();else if(!$('ward').hidden)$('wx').click();else seat?stand():endTalk();return}
  if(!$('pan').hidden||!$('ward').hidden)return;key[k]=1;
  if(talking&&/^Digit[1-4]$/.test(k)){const b=$('talk').querySelectorAll('.op button')[+k[5]-1];if(b&&!b.disabled)b.click();return}
  if(k==='KeyE')use();if(k==='Space')jump();if(k==='Digit1')emo('hand');if(k==='Digit2')emo('wave');if(k==='Digit3')emo('dance');if(k==='KeyQ')shine();if(k==='KeyT'||k==='Enter'&&!talking){e.preventDefault();openChat(1)}};
addEventListener('keydown',kd,true);addEventListener('keyup',e=>key[e.code]=0,true);addEventListener('blur',()=>{for(const k in key)key[k]=0});
function emo(a){me.act=a;me.actT=a==='dance'?5:2.6;if(a==='wave')say(me,'Hello!',1);event(a)}
function shine(){if(me.shine>0)return;doShine(me);event('shine')}
function jump(){if(!seat&&me.y===0){me.vy=4.3;event('jump')}}
$('aH').onclick=()=>emo('hand');$('aW').onclick=()=>emo('wave');$('aD').onclick=()=>emo('dance');$('aQ').onclick=shine;$('aJ').onclick=jump;$('use').onclick=use;
$('bSnd').onclick=()=>{snd=!snd;$('bSnd').lastChild.textContent='Giọng đọc: '+(snd?'bật':'tắt');if(!snd)try{speechSynthesis.cancel()}catch(e){}};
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
const LK='gt3d-look-'+(A.me.id||'x');let look={skin:A.worn==null?2:A.worn,hood:A.hood||0,tone:0,hair:0,hc:0};try{Object.assign(look,JSON.parse(localStorage.getItem(LK)||'{}'))}catch(e){}if(!SK.some(k=>k.id===look.skin)||!A.owned(look.skin))look.skin=A.worn==null?2:A.worn;if(A.keep)Object.assign(look,{skin:A.worn,hood:A.hood||0,pet:A.pet||0});else if(look.pet==null)look.pet=A.pet||0;
let ts,tc,trt,tpx;const LUT=new Uint8ClampedArray(256);for(let i=0;i<256;i++){const v=i/255;LUT[i]=255*(v<=.0031308?v*12.92:1.055*Math.pow(v,1/2.4)-.055)}
/* ảnh nhỏ vẽ bằng chính bộ vẽ của phòng để dùng chung ánh phản chiếu */
function snap3(o3,c2,k=2){const w=208*k,h=229*k;if(!ts){ts=new T.Scene();ts.add(new T.HemisphereLight('#fff','#ffe0c4',2.1));const l=new T.DirectionalLight('#fff6e8',2.1);l.position.set(2.2,3.4,4);ts.add(l);const l2=new T.DirectionalLight('#bcd4ff',1.5);l2.position.set(-3,2.5,-3);ts.add(l2);tc=new T.PerspectiveCamera(28,208/229,.1,20);tc.position.set(0,1.05,4.3);tc.lookAt(0,.9,0);trt=new T.WebGLRenderTarget(w,h,{samples:4,type:T.HalfFloatType});tpx=new Uint16Array(w*h*4)}
  ts.add(o3);const old=R.getRenderTarget(),sh=R.shadowMap.autoUpdate,cc=new T.Color(),ca=R.getClearAlpha();R.getClearColor(cc);R.shadowMap.autoUpdate=false;R.setClearColor(0,0);R.setRenderTarget(trt);R.clear();R.render(ts,tc);R.readRenderTargetPixels(trt,0,0,w,h,tpx);R.setRenderTarget(old);R.setClearColor(cc,ca);R.shadowMap.autoUpdate=sh;ts.remove(o3);
  const im=new ImageData(w,h),d=im.data,F=T.DataUtils.fromHalfFloat;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=((h-1-y)*w+x)*4,j=(y*w+x)*4,a=Math.min(1,F(tpx[i+3]));if(a<=.004)continue;for(let q=0;q<3;q++)d[j+q]=LUT[Math.min(255,Math.max(0,F(tpx[i+q])/a*255|0))];d[j+3]=a*255}
  const t=document.createElement('canvas');t.width=w;t.height=h;t.getContext('2d').putImageData(im,0,0);c2.width=w;c2.height=h;c2.getContext('2d').drawImage(t,0,0)}
function thumb(o,c2){const c=chibi(o);c.root.rotation.y=.42;snap3(c.root,c2,1);c.root.traverse(m=>{if(m.isMesh&&m.geometry!==faceGeo)m.geometry.dispose()})}
function setLook(p){Object.assign(look,p);if('skin'in p&&A.onSkin)A.onSkin(p.skin);if('hood'in p&&A.onHood)A.onHood(p.hood);try{localStorage.setItem(LK,JSON.stringify(look))}catch(e){}dress(me);me.joyT=1.2;if('skin'in p){const q=SHN[look.skin];if(q)boom(me,q[0],q[1],q[2],24);skBtn()}push(1);ward('skin'in p?0:1)}
let wT=0;function ward(re){const w=$('wb'),sc=w.scrollTop,g=el('div','grid'),jobs=[];
  if(!re&&w.querySelector('.grid')){w.querySelectorAll('.grid button').forEach(b=>b.classList.toggle('on',+b.dataset.id===look.skin));w.querySelector('#hoodR').hidden=look.skin!==2;return}
  const sw=(arr,k,txt)=>{const d=el('div','sw'+(txt?' t':''));arr.forEach((c,i)=>{const b=el('button',look[k]===i?'on':'',txt?c:null);b.type='button';if(!txt){b.style.background=c;b.setAttribute('aria-label','Màu '+(i+1))}b.onclick=()=>setLook({[k]:i});d.append(b)});return d};
  const hr=el('div');hr.id='hoodR';hr.hidden=look.skin!==2;hr.append(el('h3','','Màu hoodie'),sw(HOOD,'hood'));
  const own=SK.filter(s=>A.owned(s.id)),lock=SK.filter(s=>!A.owned(s.id)&&s.id!==7),g2=el('div','grid lk');
  own.concat(lock).forEach(s=>{const ok=A.owned(s.id),b=el('button',s.id===look.skin?'on':''),c=el('canvas');b.dataset.id=s.id;b.disabled=!ok&&!A.shop;c.width=208;c.height=229;b.type='button';b.append(c,el('span','',s.n));b.onclick=()=>ok?setLook({skin:s.id}):A.shop(s.id);(ok?g:g2).append(b);jobs.push([s.id,c])});
  w.replaceChildren(el('h3','','Kiểu tóc'),sw(HAIRN,'hair',1),el('h3','','Màu tóc'),sw(HAIRC,'hc'),el('h3','','Màu da'),sw(SKINC,'tone'),el('span'),hr,el('h3','',`Trang phục của em (${own.length} bộ)`),g);if(lock.length)w.append(el('h3','',`Đổi bằng XP (${lock.length} bộ)`),g2);w.scrollTop=sc;
  const n=++wT;(function go(){if(n!==wT||!jobs.length)return;for(let i=0;i<1&&jobs.length;i++){const[id,c]=jobs.shift();thumb({...look,skin:id,xm:0},c)}requestAnimationFrame(go)})()}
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
function state(){const f=FC.state();return{v:1,u:A.me.id||'',n:me.name.slice(0,40),o:A.me.owner?1:0,p:[r2(me.x),r2(me.z),r2(me.ry)],w:me.walk>.1?1:0,s:seat?seat.i:-1,l:[look.skin,look.hood,look.tone,look.hair,look.hc,look.pet|0],f:f.running?Math.round((Date.now()+f.left*1000)/1000):0,e:ev}}
function push(force){if(!A.room||!me||!shown||busy)return;const now=performance.now();if(!force&&now-lastS<gap)return;const s=state(),j=JSON.stringify(s);if(j===sent)return;lastS=now;sent=j;busy=true;
  Promise.resolve(A.room.presence(s)).then(()=>{busy=false;gap=Math.max(110,gap*.97)},()=>{busy=false;sent='';gap=Math.min(1500,gap*1.8)})}
function leave(){if(A.room)Promise.resolve(A.room.presence(null)).catch(()=>Promise.resolve(A.room.presence({v:0})).catch(()=>{}));sent=''}
function event(k,to){ev={n:ev.n+1,k,to:to||''};push(1)}
const num=(v,a,b,d=0)=>typeof v==='number'&&isFinite(v)?clamp(v,a,b):d,okAct={hand:1,wave:1,dance:1,five:1,shine:1,jump:1,invite:1};
function onPeers(r){const seen=new Set();for(const p of r.peers){if(p.sameTab){myPeer=p.peer;continue}const s=p.presence;if(!s||s.v!==1||p.kind==='agent')continue;if(p.isMe&&!A.demo)continue;seen.add(p.peer);let a=peers.get(p.peer);const l=Array.isArray(s.l)?s.l:[],lk={skin:SK.some(k=>k.id===l[0])?l[0]:0,hood:num(l[1],0,7)|0,tone:num(l[2],0,4)|0,hair:num(l[3],0,3)|0,hc:num(l[4],0,5)|0,pet:num(l[5],0,10)|0},nm=String(s.n||'Bạn mới').slice(0,40),q=Array.isArray(s.p)?s.p:[];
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
$('bHon').onclick=()=>honorPanel();$('bStu').onclick=()=>studyPanel();(A.menu||[]).forEach(m=>{const b=btn('',()=>{shut('bMore','more');m.f(b)});b.append(el('span','',m.t));$('more').insertBefore(b,$('bOut'))});$('bOut').onclick=()=>A.onExit?A.onExit():note('Đây là bản xem thử nên chưa có trang để quay về.');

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
const WP=[[-5.2,5.4],[-.5,5.3],[3.1,5.6],[-.5,6.4]];function santaStep(dt){const a=santa;for(const q of[me,...peers.values()])if(!talking){const x=a.x-q.x,z=a.z-q.z,d=Math.hypot(x,z);if(d<(q.shine>0?2.2:1.1)&&d>.01){const v=dt*(q.shine>0?3:1.2);a.x=clamp(a.x+x/d*v,-6.6,4.2);a.z=clamp(a.z+z/d*v,5,7.6)}}if(a.busy>0){a.busy-=dt;a.walk+=(0-a.walk)*dt*8;return}const p=WP[sw],dx=p[0]-a.x,dz=p[1]-a.z,d=Math.hypot(dx,dz);if(d<.15){sw=(sw+1)%WP.length;a.busy=rnd(3,7);if(Math.random()<.5)say(a,'Ho ho ho! Merry Christmas!',1);return}a.x+=dx/d*dt*.95;a.z+=dz/d*dt*.95;a.walk+=(.6-a.walk)*dt*5;let q=Math.atan2(dx,dz)-a.ry;q=Math.atan2(Math.sin(q),Math.cos(q));a.ry+=q*Math.min(1,dt*5)}

/* ================= Vòng lặp ================= */
let last=0,tt=0,acc=0,fr=0,slow=0,ready=false;
function frame(now){raf=requestAnimationFrame(frame);const raw=(now-last)/1000||.016,dt=Math.min(.05,raw);last=now;tt+=dt;size();
  move(dt);if(faceCam&&!seat){const a=me.ry+.35;let d=a-yaw;d=Math.atan2(Math.sin(d),Math.cos(d));yaw+=d*Math.min(1,dt*5);pitch+=(.12-pitch)*Math.min(1,dt*5);dist+=((me.c.P.mount?4.4:3.5)-dist)*Math.min(1,dt*5)}
  if(!talking&&!seat){let d=0-tea.ry;const n=Math.hypot(me.x-tea.x,me.z-tea.z);if(n<3.5)d=Math.atan2(me.x-tea.x,me.z-tea.z)-tea.ry;d=Math.atan2(Math.sin(d),Math.cos(d));tea.ry+=d*Math.min(1,dt*4)}
  for(const a of actors)petStep(a,dt,tt);santaStep(dt);for(const p of peers.values())peerStep(p,dt);for(const a of actors)if(!a.off)pose(a,dt,tt);else a.tag.style.visibility=a.bub.style.visibility='hidden';
  for(const f of anim)f(tt,dt);guide(tt);camera(dt);findNear();cam.updateMatrixWorld();fxRun(dt);for(const a of actors)if(!a.off)label(a);push();R.render(S,cam);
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
  quest();skBtn();honorBoard();crowd();count();size();chatOn();
  if(A.room){A.room.onPeers(onPeers);if(A.room.onConnection)A.room.onConnection(c=>{if(c){sent='';push(1)}})}
  $('load').remove();ready=true;last=performance.now();raf=requestAnimationFrame(frame);push(1);setTimeout(()=>say(tea,'Merry Christmas! Come in, please.',1),900)}
addEventListener('pagehide',()=>{if(shown)leave()});
start().catch(e=>{console.error(e);$('lt')&&($('lt').textContent='Lớp chưa mở được trên máy này: '+e.message)});
const dbg={get me(){return me},get peers(){return peers},get S(){return S},sit,stand,ask,setLook,doShine,honorPanel,studyPanel,shine,openChat,SK,SE,info:R.info,honorBoard,petThumb,thumb,set yaw(v){yaw=v},set pitch(v){pitch=v},set dist(v){dist=v},stopIn(){walkIn=0},rank};

/* mũi tên 3D chỉ đúng chỗ cần tới */
let gArr;function guide(t){if(!gArr){gArr=new T.Group();const m=new T.Mesh(cone(.2,.42,4),new T.MeshBasicMaterial({color:'#ffc53d'}));m.rotation.x=PI;const o=new T.Mesh(cone(.27,.54,4),new T.MeshBasicMaterial({color:'#2b2440',side:T.BackSide}));o.rotation.x=PI;const r=new T.Mesh(rin(.52,.66),SM('#ffc53d'));r.rotation.x=-PI/2;gArr.add(m,o,r);gArr.u=[m,o,r];m.material.depthTest=o.material.depthTest=false;m.material.transparent=o.material.transparent=true;o.renderOrder=7;m.renderOrder=8;S.add(gArr)}
  let p=null,h=2.5;if(goalK==='hi')p=tea;else if(goalK==='les')p=seat?null:tea;else if(goalK==='san')p=santa;else if(goalK==='pal'){let b=1e9;for(const a of[...pals.filter(a=>!a.off),...peers.values()]){const d=Math.hypot(a.x-me.x,a.z-me.z);if(d<b){b=d;p=a}}}else if(goalK==='sit'){let b=1e9;h=1.6;SE.forEach((s,i)=>{if(s.k!=='desk'||taken(i))return;const d=Math.hypot(s.x-me.x,s.z-me.z);if(d<b){b=d;p=s}})}
  gArr.visible=!!p&&!talking&&!FC.state().running&&!(me.shine>0)&&$('ward').hidden;if(!gArr.visible)return;const y=(p.g||0);gArr.position.set(p.x,y,p.z);const q=h+Math.abs(Math.sin(t*3))*.22;gArr.u[0].position.y=gArr.u[1].position.y=q;gArr.u[0].rotation.y=gArr.u[1].rotation.y=t*2;gArr.u[2].position.y=.05;gArr.u[2].scale.setScalar(1+Math.sin(t*4)*.08)}
const fold=(b,x)=>{const o=$(x).hidden;$(x).hidden=!o;$(b).setAttribute('aria-expanded',o)},shut=(b,x)=>{$(x).hidden=true;$(b).setAttribute('aria-expanded',false)};
$('goal').onclick=()=>goalK?fold('goal','ql'):studyPanel();$('bMore').onclick=()=>fold('bMore','more');$('aM').onclick=()=>fold('aM','emo');
wrap.addEventListener('pointerdown',e=>{const t=e.target;if(!t.closest('.lf'))shut('goal','ql');if(!t.closest('#btns'))shut('bMore','more');if(!t.closest('#acts'))shut('aM','emo')});

/* ================= Thú cưng: 10 loài, đi theo chủ ================= */
const PETD={1:{s:.42,c:'#a9abb8',b:'#ece6ea',ear:'big',tail:'thin',tc:'#ffb6c4'},2:{s:.5,c:'#ffffff',b:'#ffffff',ear:'long',tail:'puff',tc:'#fff',hop:1},3:{s:.56,c:'#f0a860',b:'#fff3e2',ear:'cat',tail:'up',st:'#b86a2a'},4:{s:.62,c:'#c98a4a',b:'#fff1d8',ear:'flop',tail:'wag',col:'#d81f33'},5:{s:.64,c:'#f0762a',b:'#ffffff',ear:'cat',tail:'fox',tc:'#ffffff',sock:'#4a2a1c'},6:{s:.86,c:'#f5932c',b:'#fff3dc',ear:'round',tail:'thin',tc:'#f5932c',st:'#2f1c12'},7:{s:1.02,c:'#a8622e',b:'#c98a56',ear:'cat',tail:'horse',tc:'#241812',mane:'#241812',tall:1,sock:'#fff4e2'},8:{s:1.12,c:'#8a5a38',b:'#a5714a',ear:'side',tail:'thin',tc:'#6b4226',tusk:1},9:{s:1.08,c:'#5fae4a',b:'#e8f0b8',rex:1},10:{s:1.12,c:'#e02c34',b:'#ffd07a',ear:'horn',tail:'drag',tc:'#ffc52e',wing:1}};
function petMesh(id){const d=PETD[id];if(!d)return null;const root=new T.Group(),bg=new T.Group(),B=new Build(),legs=[],wings=[];root.add(bg);const lh=d.tall?.34:.17,by=lh+.2,eye=(x,y,z)=>{B.add(sph(.036,10,8),'#1c141c',x,y,z);B.add(sph(.013,6,5),'#fff',x+.01,y+.014,z+.03)};
  if(d.rex){B.add(sph(.27,16,12),d.c,0,.52,-.03,.35,0,0,.9,1.15,1);B.add(sph(.2,14,10),d.b,0,.47,.1,0,0,0,.8,1.1,.8);B.add(sph(.25,16,12),d.c,0,.95,.14,0,0,0,1,.9,1.05);B.add(rb(.3,.17,.3,.06),d.c,0,.9,.36);B.add(rb(.27,.07,.26,.03),d.b,0,.79,.33);for(let i=0;i<5;i++)B.add(cone(.018,.05,4),'#fff',(i-2)*.055,.815,.5,PI);for(let i=0;i<4;i++)B.add(sph(.12-i*.022,10,8),d.c,0,.42-i*.05,-.25-i*.13);for(let i=0;i<6;i++)B.add(cone(.045,.1,4),'#2f7a35',0,1.18-i*.13,.02-i*.1,-.6);for(const k of[-1,1]){eye(k*.12,1.02,.35);B.add(cap(.03,.08),d.c,k*.21,.6,.2,.9)}}
  else{B.add(sph(.2,16,12),d.c,0,by,-.06,0,0,0,1,.95,1.45);B.add(sph(.17,14,10),d.b,0,by-.055,-.03,0,0,0,.85,.8,1.3);const hy=by+(d.tall?.34:.17),hz=d.tall?.32:.27;if(d.tall)B.add(cap(.095,.26),d.c,0,by+.17,.22,.45);B.add(sph(.19,16,12),d.c,0,hy,hz);B.add(sph(.095,12,9),d.b,0,hy-.055,hz+.15,0,0,0,1.1,.8,d.tall?1.5:1);B.add(sph(.028,8,6),d.tusk?'#4a2f20':'#3a2028',0,hy-.02,hz+(d.tall?.29:.245));for(const k of[-1,1]){eye(k*.085,hy+.04,hz+.16);
      if(d.ear==='big')B.add(sph(.12,12,9),d.c,k*.17,hy+.17,hz-.02,0,0,0,1,1,.35),B.add(sph(.08,10,8),'#ffb6c4',k*.17,hy+.17,hz+.02,0,0,0,1,1,.35);if(d.ear==='long')B.add(cap(.045,.22),d.c,k*.075,hy+.3,hz-.02,0,0,-k*.15),B.add(cap(.024,.18),'#ffb6c4',k*.077,hy+.3,hz+.024,0,0,-k*.15);if(d.ear==='cat')B.add(cone(.065,.14,4),d.c,k*.115,hy+.2,hz,0,PI/4,-k*.2),B.add(cone(.036,.085,4),'#ffb6c4',k*.115,hy+.19,hz+.03,0,PI/4,-k*.2);if(d.ear==='round')B.add(sph(.065,10,8),d.c,k*.14,hy+.15,hz,0,0,0,1,1,.6);if(d.ear==='flop')B.add(sph(.075,10,8),'#7a4a22',k*.18,hy+.03,hz,0,0,k*.2,.5,1.5,.8);if(d.ear==='side')B.add(sph(.11,10,8),d.b,k*.23,hy+.02,hz-.03,0,0,k*.3,1,1.2,.25);if(d.ear==='horn')B.add(cone(.035,.2,6),'#fff1c8',k*.09,hy+.24,hz-.04,-.35,0,-k*.25);if(d.tusk)B.add(tor(.13,.024,PI*.8),'#fff6e0',k*.1,hy-.12,hz+.2,0,-PI/2,-.5);if(d.st)for(let i=0;i<3;i++)B.add(box(.012,.1,.045),d.st,k*.192,by+.05,.08-i*.14,0,0,k*.45)}
    if(d.tusk){for(let i=0;i<5;i++)B.add(sph(.055-i*.005,8,6),d.c,0,hy-.1-i*.07,hz+.22+(i>2?(i-2)*.035:0));B.add(sph(.15,10,8),'#6b4226',0,hy+.13,hz-.03,0,0,0,1,.6,1)}if(d.mane)for(let i=0;i<6;i++)B.add(sph(.06,8,6),d.mane,0,hy+.19-i*.075,hz-.1-i*.045,0,0,0,.6,1,1);if(d.col){B.add(tor(.13,.022),d.col,0,by+.1,.2,PI/2.6);B.add(sph(.03,8,6),'#ffd23a',0,by+.02,.32)}
    if(d.st&&d.s>.8)for(let i=0;i<3;i++)B.add(box(.11-i*.02,.02,.015),d.st,0,hy+.17-i*.035,hz+.1+i*.02,-.8)}
  if(d.wing)for(const k of[-1,1]){const g=new T.Group(),W=new Build();for(let i=0;i<4;i++)W.add(sph(.3,10,7),i%2?'#ffb02e':'#c01824',k*(.2+i*.06),.2-i*.09,-.02*i,0,0,k*(.75-i*.32),1.25-i*.12,.3,.12);g.position.set(k*.1,by+.12,-.08);g.add(W.mesh(matC));bg.add(g);wings.push(g)}
  const tl=new T.Group(),W=new Build(),tc=d.tc||d.c;if(!d.rex){if(d.tail==='puff')W.add(sph(.085,10,8),tc);else if(d.tail==='fox'){W.add(sph(.1,12,9),d.c,0,.05,-.12,.5,0,0,1,1,1.8);W.add(sph(.075,10,8),'#fff',0,.14,-.27,.5,0,0,1,1,1.4)}else if(d.tail==='horse')W.add(sph(.075,10,8),tc,0,-.1,-.06,.25,0,0,1,2.6,1);else if(d.tail==='drag'){for(let i=0;i<5;i++)W.add(sph(.1-i*.015,8,6),d.c,0,.02+i*.03,-.06-i*.1);W.add(cone(.08,.14,4),tc,0,.18,-.55,-PI/2)}else for(let i=0;i<6;i++)W.add(sph(.036,8,6),i>4&&d.st?d.st:d.tail==='thin'?tc:d.c,0,d.tail==='thin'?i*.02:i*.055,-.03-i*(d.tail==='thin'?.05:.022));tl.position.set(0,by+.06,-.34);tl.add(W.mesh(matC));bg.add(tl)}
  bg.add(B.mesh(matC));(d.rex?[[-.14,-.02],[.14,-.02]]:[[-.11,.12],[.11,.12],[-.11,-.24],[.11,-.24]]).forEach(q=>{const g=new T.Group(),L=new Build(),h=d.rex?.34:lh+.06,w=d.rex?.085:d.tusk?.075:.05;L.add(cap(w,h-w),d.c,0,-h/2,0);L.add(sph(w*1.15,10,7),d.sock||d.b,0,-h+.02,.02,0,0,0,1,.7,1.25);g.position.set(q[0],h+.02,q[1]);g.add(L.mesh(matC));bg.add(g);legs.push(g)});
  root.scale.setScalar(d.s);return{root,bg,legs,wings,tl,d}}
function petOff(a){if(!a.pt)return;S.remove(a.pt.m.root);a.pt.m.root.traverse(m=>m.isMesh&&m.geometry.dispose());a.pt=null}
function petStep(a,dt,t){const id=a.look.pet|0;if(a.pt&&a.pt.id!==id)petOff(a);if(!id||a.stat)return;if(!a.pt){const m=petMesh(id);if(!m)return;a.pt={id,m,x:a.x-.8,z:a.z+.5,ry:a.ry,w:0};S.add(m.root)}
  const p=a.pt,m=p.m,d=m.d,gap=.95+d.s*.4,side=a.ry+PI*.6;let tx=clamp(a.x+Math.sin(side)*gap,-X+.4,X-.4),tz=clamp(a.z+Math.cos(side)*gap,ZF+.5,ZB-.4);const dx=tx-p.x,dz=tz-p.z,L=Math.hypot(dx,dz);if(L>6){p.x=tx;p.z=tz}const go=L>(p.w>.1?.12:.45);p.w+=((go?1:0)-p.w)*Math.min(1,dt*8);if(go){const v=Math.min(L/dt,Math.min(5,1.2+L*1.8))*dt;p.x+=dx/L*v;p.z+=dz/L*v}
  let q=(go?Math.atan2(dx,dz):Math.atan2(a.x-p.x,a.z-p.z)*.35+a.ry*.65)-p.ry;q=Math.atan2(Math.sin(q),Math.cos(q));p.ry+=q*Math.min(1,dt*8);const g=p.z<ZF+2.6&&Math.abs(p.x)<6.05?.2:0,f=t*(d.s>.8?9:14),h=Math.abs(Math.sin(f))*p.w;
  m.root.visible=a.c.root.visible||a===me;m.root.position.set(p.x,g,p.z);m.root.rotation.y=p.ry;m.bg.position.y=h*(d.hop?.28:.05)+(a.shine>0?Math.abs(Math.sin(t*9))*.3:0)+Math.sin(t*2.6)*.006;m.legs.forEach((l,i)=>l.rotation.x=Math.sin(f+(i%3?PI:0))*.75*p.w);m.tl.rotation.y=Math.sin(t*(d.tail==='wag'?13:3.4))*.45;m.wings.forEach((w,i)=>w.rotation.z=(i?1:-1)*Math.sin(t*5)*.35);if(id===10&&Math.random()<dt*2)puff(G_.flame,'#ff7a2e',p.x+Math.sin(p.ry)*.75,g+.75,p.z+Math.cos(p.ry)*.75,Math.sin(p.ry),.2,Math.cos(p.ry),.5,.3)}
function petThumb(id,c2){const m=petMesh(id),s=1.32/(m.d.rex?1.2:m.d.tall?1.06:m.d.ear==='long'?.95:.84);m.root.scale.setScalar(s*.98);m.root.position.set(0,.1,0);m.root.rotation.y=.62;snap3(m.root,c2,1)}
/* web bên ngoài đổi trang phục, màu áo hoặc thú cưng: cập nhật ngay trong phòng */
function sync(o){if(!me)return;const c={};for(const k in o)if(o[k]!=null&&o[k]!==look[k])c[k]=o[k];if(!Object.keys(c).length){if(!$('ward').hidden)ward(1);return}Object.assign(look,c);try{localStorage.setItem(LK,JSON.stringify(look))}catch(e){}dress(me);skBtn();push(1);if(!$('ward').hidden)ward(1)}

return{show(){shown=true;host.style.display='';last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(frame);push(1)},hide(){shown=false;host.style.display='none';cancelAnimationFrame(raf);if(FC.state().running&&!A.keep)FC.pause();leave()},sync,dbg}}
return{open(A){if(inst){inst.show();return inst}return inst=mount(A)},get inst(){return inst}}})();
