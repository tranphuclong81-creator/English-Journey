# ---------- Nhân vật mới: nối đầu mới (avatar5.js) vào dáng đi, tủ nhân vật, biểu cảm, phòng chung ----------
# Chạy cuối dãy vá:   python3 lab/3d/src/avatar5_patch.py js/class3d.js
import sys

path = sys.argv[1] if len(sys.argv) > 1 else 'js/class3d.js'
s = open(path, encoding='utf8').read()
if 'function avStep(' in s:
    print('đã vá từ trước, không đổi gì'); sys.exit(0)


def R(a, b, n=1):
    global s
    assert s.count(a) == n, ('không khớp', s.count(a), a[:110])
    s = s.replace(a, b)


# 1. dáng đi, ngồi, cưỡi
R("const{P,bodyG,head,fm}=a.c,mt=", "const{P,bodyG,head}=a.c,mt=")
R("bodyG.position.y=a.y+(a.sit?.075:", "bodyG.position.y=a.y+(a.sit?a.c.sy:")
R("if(mt)bodyG.position.y+=.55;", "if(mt)bodyG.position.y+=.475;")
R("let lx=a.sit?-.75:-sw*.8,rx=a.sit?-.75:sw*.8,", "let lx=a.sit?-.75:-sw*.8+(a.c.s.rl0||0)*(1-a.walk*.6),rx=a.sit?-.75:sw*.8+(a.c.s.rx0||0)*(1-a.walk*.6),")
R("if(a.act==='point'){rx=-1.5;rz=-1.1}}\n", "if(a.act==='point'){rx=-1.5;rz=-1.1}}\n  else if(a.gsT>0){a.gsT-=dt;const g=MG5[a.mood];if(g&&!a.sit&&a.walk<.2&&!rd){const w=g[4]?Math.sin(t*g[4])*g[5]:0;lx=g[0]+w;lz=g[1];rx=g[2]-w*(g[4]>9?-1:1);rz=g[3]}}\n")
R("  a.blink-=dt;if(a.blink<-.13)a.blink=rnd(2,5);if(a.talkT>0)", "  if(a.talkT>0)")
i = s.index("  const fk=a.joyT>0?'joy':a.blink<0?'shut'"); j = s.index("\n", i); s = s[:i] + s[j + 1:]
R("if(a.bubT>0&&(a.bubT-=dt)<=0)a.bub.hidden=true;fxStep(a,dt,t)}", "if(a.bubT>0&&(a.bubT-=dt)<=0)a.bub.hidden=true;avStep(a,dt,t);if(a.c.s.xp)a.c.s.xp(a,dt,t);fxStep(a,dt,t)}")
R("function pose(a,dt,t){", """/* ---- cảm xúc sống: tự đổi theo việc đang làm, hoặc theo nút Biểu cảm; mắt nhìn người ở gần ---- */
const MG5={nghi:[-.5,-.3,-2.18,.5],doi:[-1.12,-.72,-1.2,.72],ngai:[-2.12,-.46,-2.12,.46],ngac:[-2.0,-.3,-2.0,.3],hao:[-2.55,.42,-2.55,-.42,13,.25],vui:[-2.1,1.0,-2.1,-1.0,9,.2],buon:[-.1,-.04,-.1,.04],quyet:[-.35,.4,-2.9,-.12,7,.12],nhay:[0,.1,-1.95,-.42],tuoi:[0,.1,-2.35,-.55,8,.16]};
const SK0=[[0,'quyet'],[.3,'hao'],[.72,'vui']],IDL=['tuoi','tuoi','binh','nghi','tuoi','cuoi'];
const setMood=(a,k)=>{a.mood=k;a.moodT=k?25:0;a.gsT=k?2.8:0;a.joyT=Math.min(a.joyT,0)};
function eye5(a,t){a.lkT=t+rnd(.14,.26);let b=null,tx=0,tz=0,ty=1.2;const wd=a===me&&!$('ward').hidden;
  if(wd){b=a;tx=cam.position.x;tz=cam.position.z;ty=cam.position.y}else if(a.wow&&a.wow.shine>0&&a.wow.c){b=a.wow;tx=b.x;tz=b.z;ty=1.2+(a.wow.y||0)}else{let bd=3.8;for(const q of actors){if(q===a||q.off||q.stat||(q.rm|0)!==(a.rm|0))continue;const dx=q.x-a.x,dz=q.z-a.z,d=Math.hypot(dx,dz);if(d>bd||d<.3)continue;let w=Math.atan2(dx,dz)-a.ry;w=Math.atan2(Math.sin(w),Math.cos(w));if(Math.abs(w)<1.25){bd=d;b=q;tx=q.x;tz=q.z;ty=1.2+q.y}}
    if(!b&&a.me&&!a.sit){const dx=cam.position.x-a.x,dz=cam.position.z-a.z;let w=Math.atan2(dx,dz)-a.ry;w=Math.atan2(Math.sin(w),Math.cos(w));if(Math.abs(w)<.9){b=a;tx=cam.position.x;tz=cam.position.z;ty=cam.position.y}}}
  if(!b){a.eye=null;return}const dx=tx-a.x,dz=tz-a.z,d=Math.hypot(dx,dz)||1;let w=Math.atan2(dx,dz)-a.ry;w=Math.atan2(Math.sin(w),Math.cos(w));a.eye={x:clamp(w/.85,-1,1),y:clamp((ty-1.2-a.y)/d*1.7,-.6,.8)}}
function avStep(a,dt,t){const A=a.c.av,h=a.c.head,b=a.c.bodyG,far=a===me?0:Math.hypot(a.x-cam.position.x,a.z-cam.position.z);a.avD=(a.avD||0)+dt;
  if(far<15&&a.c.root.visible&&(far<6||a.avD>.05)){let e;const now=a.do||a.bg||a.fend>Date.now()/1000||a===me&&FC.state().running;
    if(a.shine>0){const u=1-a.shine/SD,L=SKE[a.look.skin]||SK0;e=L[0][1];for(const q of L)if(u>=q[0])e=q[1]}
    else if(a.stat)e=['vui','tuoi','hao'][((t+a.z*3)/5|0)%3];else if(a.joyT>0)e='vui';else if(a.moodT>0){a.moodT-=a.avD;e=a.mood;if(a.moodT<=0&&a===me)push(1)}else if(a.wowT>0){a.wowT-=a.avD;e='ngac'}else if(now)e='hoc';
    else{a.idT=(a.idT==null?rnd(1,6):a.idT)-a.avD;if(a.idT<=0){a.idE=a.idE&&a.idE!=='binh'?'binh':IDL[Math.random()*IDL.length|0];a.idT=a.idE==='binh'?rnd(5,14):rnd(2,4.5)}e=a.idE||'binh';if(a.eye&&e==='binh')e='tuoi'}
    if(A.emo!==e)emo5(A,e);A.talk=a.talkT;if(t>(a.lkT||0))eye5(a,t);step5(A,a.avD,t,a.eye);a.avD=0}
  h.rotation.x+=A.hx;h.rotation.y=A.hy;h.rotation.z+=A.hz;b.position.y+=A.up}
function pose(a,dt,t){""")
R("function doShine(a){a.shine=SD;", "function doShine(a){a.shine=SD;for(const b of actors)if(b!==a&&!gone(b)&&!b.stat&&Math.hypot(b.x-a.x,b.z-a.z)<7){b.wow=a;b.wowT=rnd(1,1.8);b.lkT=0}")
# 2. dựng và dọn: lưới đầu, tóc dùng chung nên không dọn (keep5)
s = s.replace("if(m.isMesh&&m.geometry!==faceGeo)m.geometry.dispose()", "if(m.isMesh)m.geometry.dispose()"); assert 'faceGeo' not in s
R("a.c=chibi(a.look);a.fk='';", "a.c=chibi(a.me?{...a.look,hq:1}:a.look);")
R(",blink:rnd(1,4)", "")
R("fxRun(dt);for(const a of actors)if(!gone(a))label(a);", "HT5.value=tt;fxRun(dt);for(const a of actors)if(!gone(a))label(a);")
# 3. ảnh nhỏ: cả người, và riêng cái đầu cho tủ nhân vật, nút biểu cảm
R("function thumb(o,c2){const c=chibi(o);c.root.rotation.y=.42;", """let fR=null;/* ảnh đầu: o là vẻ ngoài, md là cảm xúc */
function snapF(o,c2,md,ry=.3,zm=17,cy=-.045){const N=132;if(!fR){fR={s:new T.Scene(),c:new T.PerspectiveCamera(24,1,.1,9),r:new T.WebGLRenderTarget(N,N,{samples:4,type:T.HalfFloatType}),b:new Uint16Array(N*N*4),g:new T.Group()};fR.s.add(new T.HemisphereLight('#fff','#ffe0c4',2.1),fR.g);const l=new T.DirectionalLight('#fff6e8',2.1);l.position.set(2.2,3.4,4);const l2=new T.DirectionalLight('#bcd4ff',1.5);l2.position.set(-3,2.5,-3);fR.s.add(l,l2);fR.c.position.set(0,.02,3.1);fR.c.lookAt(0,.02,0)}
  const A=head5({tone:SKINC[o.tone|0],eye:o.eye|0,hair:o.hair|0,hc:HAIRC[o.hc|0],face:o.face|0,cv:0,q:mob?0:1}),g=fR.g;if(md){emo5(A,md);A.cur={...A.tg}}A.t0=0;set5(A,1.2,0,.12,.05);const H=new Cut('cloth'),x=(HS5[o.hair|0]||HS5[0]).x;if(x)x(H,0);g.clear();g.add(A.face,A.hair,...A.gl||[]);if(H.p.length)g.add(H.mesh());g.rotation.set(md?A.tg.hx*.8:0,ry+(md?A.tg.hy*.6:0),md?A.tg.hz:0);
  fR.c.fov=zm;fR.c.position.y=cy;fR.c.lookAt(0,cy,0);fR.c.updateProjectionMatrix();const old=R.getRenderTarget(),sh=R.shadowMap.autoUpdate,cc=new T.Color(),ca=R.getClearAlpha();R.getClearColor(cc);R.shadowMap.autoUpdate=false;R.setClearColor(0,0);R.setRenderTarget(fR.r);R.clear();R.render(fR.s,fR.c);R.readRenderTargetPixels(fR.r,0,0,N,N,fR.b);R.setRenderTarget(old);R.setClearColor(cc,ca);R.shadowMap.autoUpdate=sh;
  const im=new ImageData(N,N),d=im.data,F=T.DataUtils.fromHalfFloat;for(let y=0;y<N;y++)for(let X1=0;X1<N;X1++){const i=((N-1-y)*N+X1)*4,j=(y*N+X1)*4,a=Math.min(1,F(fR.b[i+3]));if(a<=.004)continue;for(let q=0;q<3;q++)d[j+q]=LUT[Math.min(255,Math.max(0,F(fR.b[i+q])/a*255|0))];d[j+3]=a*255}c2.width=c2.height=N;c2.getContext('2d').putImageData(im,0,0)}
function thumb(o,c2){const c=chibi({...o,hq:1});c.P.aL.rotation.z=.12;c.P.aR.rotation.z=-.12;if(c.s.rl0)c.P.aL.rotation.x=c.s.rl0;if(c.s.rx0)c.P.aR.rotation.x=c.s.rx0;if(c.s.xp)c.s.xp({c,walk:0,shine:0,look:o},1,1.3);{const P=c.P;if(P.mount){c.bodyG.position.set(0,.475,-.08);P.lL.rotation.set(-.9,0,.75);P.lR.rotation.set(-.9,0,-.75)}if(P.kite){P.kite.position.set(.74,1.32,0);P.kite.scale.setScalar(.62)}if(P.ball)P.ball.position.set(.3,.13,.3);c.root.scale.setScalar(P.mount?.78:c.s.fan||c.s.id===8?.88:c.top<1.8&&!P.kite?1.1:1)}c.root.rotation.y=.42;""")
# 4. tủ nhân vật: mặt và tóc xem bằng ảnh thật của em
i = s.index("  const fg=el('div','grid fg');FST.forEach("); j = s.index("\n", i)
s = s[:i] + """  const pic=(L,k,cl)=>{const G=el('div','grid fg '+cl);L.forEach((f,i)=>{const b=el('button',look[k]===i?'on':''),c=el('canvas');b.type='button';c.width=c.height=132;b.append(c,el('span','',f.n));b.onclick=()=>setLook({[k]:i});G.append(b);pre.push(()=>k==='hair'?snapF({...look,hair:i},c,'tuoi',.62,i===3||i===2?27:23,i===3||i===2?-.17:i===1?.09:.02):snapF({...look,face:i},c,'tuoi',.16,16.4))});return G},pre=[],fg=pic(FST,'face','f3'),hg=pic(HS5,'hair','f3');""" + s[j:]
R("el('h3','','Kiểu tóc'),sw(HAIRN,'hair',1),", "el('h3','','Kiểu tóc'),hg,")
R("(function go(){if(n!==wT||!jobs.length)return;for(let i=0;i<1&&jobs.length;i++){const[id,c]=jobs.shift();thumb({...look,skin:id,xm:0},c)}requestAnimationFrame(go)})()}",
  "(function go(){if(n!==wT)return;if(pre.length)pre.shift()();else if(jobs.length){const[id,c]=jobs.shift();thumb({...look,skin:id,xm:0},c)}else return;requestAnimationFrame(go)})()}")
R("dress(me);me.joyT=1.2;if('skin'in p){", "dress(me);if('skin'in p)me.joyT=1.2;else{me.joyT=0;me.mood='hao';me.moodT=1.3}fmOld='';if('skin'in p){")
# 5. nút biểu cảm: mười nét mặt của chính em
R('<div class="r" id="emo" hidden>', '<div id="emo" hidden><div id="fmo" role="group" aria-label="Cảm xúc"></div><div class="r">')
R('<button id="aJ" type="button"><kbd>Space</kbd>Nhảy</button></div>', '<button id="aJ" type="button"><kbd>Space</kbd>Nhảy</button></div></div>')
R("$('aM').onclick=()=>fold('aM','emo');", "$('aM').onclick=()=>{fold('aM','emo');wrap.classList.toggle('em',!$('emo').hidden);if(!$('emo').hidden){fmOpen();if(innerWidth<=960)$('note').hidden=true}};")
R("if(!t.closest('#acts'))shut('aM','emo')});", "if(!t.closest('#acts')){shut('aM','emo');wrap.classList.remove('em')}});")
R("function shine(){if(me.shine>0)return;", """let fmOld='';function fmOpen(){const k=[...FKEY.map(q=>look[q]|0)].join(),w=$('fmo');if(k!==fmOld){fmOld=k;const J=[];w.replaceChildren(...MKEY.map((m,i)=>{const b=el('button'),c=el('canvas');b.type='button';b.dataset.m=m;c.width=c.height=132;b.append(c,el('span','',EMO[m||'binh'].n));b.onclick=()=>{setMood(me,m);push(1);fmMark()};J.push(()=>snapF(look,c,m||'binh'));return b}));(function go(){if(fmOld!==k||!J.length)return;J.shift()();requestAnimationFrame(go)})()}fmMark()}
const fmMark=()=>$('fmo').querySelectorAll('button').forEach(b=>b.classList.toggle('on',(me.moodT>0?me.mood:'')===b.dataset.m));
function shine(){if(me.shine>0)return;""")
# 6. phòng chung: gửi, nhận cảm xúc; tám kiểu tóc
R("k:A.quest?A.quest.doing():'',e:ev,q:PQ}}", "k:A.quest?A.quest.doing():'',m:me.moodT>0?Math.max(0,MKEY.indexOf(me.mood)):0,e:ev,q:PQ}}")
R("hair:num(l[3],0,3)|0", "hair:num(l[3],0,7)|0")
R("a.tk=num(s.t,0,3)|0;", "a.tk=num(s.t,0,3)|0;{const m=num(s.m,0,MKEY.length-1)|0;if(m!==(a.mi|0)){a.mi=m;setMood(a,MKEY[m]);if(m)a.moodT=1e9}}")
R("const FKEY=['tone','hair','hc','face','eye'],", "const FKEY=['tone','hair','hc','face','eye'],HAIRN=HS5.map(h=>h.n),")
i = s.index(",HAIRN=['Ngắn'"); j = s.index("];", i); s = s[:i] + s[j + 1:]
# 7. bộ đồ dùng chung cho phim, võ đài, phố
R("get orbit(){return[yaw,pitch,dist]},face,T,", "get orbit(){return[yaw,pitch,dist]},act5,emo5,step5,set5,snapF,head5,HT5,hairN:HAIRN,T,")
# 8. giao diện
R("#fcd,#pan,#ward,#chat,#talk{background-color:#fffaf0fe!important}", "#wrap.em #acts{z-index:4}#emo{display:grid;gap:8px;justify-items:end}#emo[hidden]{display:none}#fmo{display:grid;grid-template-columns:repeat(6,58px);gap:2px;background:var(--paper);padding:6px;border-radius:20px;box-shadow:0 4px 0 #2b244030}#fmo button{min-height:66px;padding:2px 1px 4px;display:grid;justify-items:center;align-content:start;font-size:11.5px!important;line-height:1.12;font-weight:700;background:none;box-shadow:none;border-radius:14px;color:inherit}#fmo button:hover{background:#2b244010}#fmo canvas{width:44px;height:44px}#fmo .on{background:#ffd23a!important}@media(max-width:700px){#emo{grid-template-columns:none!important}#fmo{grid-template-columns:repeat(6,minmax(0,56px));max-width:calc(100vw - 32px)}}\n.fg.f3{grid-template-columns:repeat(4,minmax(0,1fr))}.fg.f3 canvas{aspect-ratio:1;max-width:84px}\n#fcd,#pan,#ward,#chat,#talk{background-color:#fffaf0fe!important}")
open(path, 'w', encoding='utf8').write(s)
print('đã vá xong', path)
