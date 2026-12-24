/* ---------- Nhà hàng, vai khách (Communication, mức A2) ----------
   Học sinh là khách: Mia hỏi, học sinh NÓI để xin bàn, xem menu, hỏi món, gọi món mình thích, xin đồ, báo món sai, trả tiền; hoặc gọi điện đặt món rồi tới lấy.
   Có nhiều câu trả lời được nhận: chọn món nào thì Mia mang đúng món đó ra và tính đúng tiền món đó.
   Lời ở lab/cafe/khach.py → js/guest-talk.js, tiếng ở audio/cafe/kh_*.mp3. Khung nói, giọng, diễn xuất dùng chung với js/class3d-cafe.js (C). */
window.C3D_GUEST=(K,C)=>{
const{T,Build,rb,cyl,el,$,PI,CO,SI,matS,A,wrap}=K,D=window.C3D_GUESTT,SP=window.I8_SPEAK,{G0,TK,V,fp,shot,wait,says,turn,tone,good,bell,coin,DS,TB,CH}=C;
D.V.forEach(q=>{TK.M[q.id]=q.m});
const TG={};for(const k of['pd1','pd2']){const q=TK.G0.tom.gen[k];TG[k]=[q[0],q[1],q[2],q[3]||'',k,'tom']}
let tb=3,tom=null,hold=null,ord=[],drk='water',ex=[],ph=null,cur=null;
/* ================= Máy quay: nhìn bằng mắt của em ================= */
const t0=()=>TB[tb],sIn=()=>fp(P=>P?V([.1,1.62,8.1],[.42,.5,5.1]):V([-.3,1.56,7.75],[.32,1.08,5.0])),
 sM=()=>fp(P=>{const{x,z}=t0();return P?V([x-.05,1.92,z+3.15],[x-.08,.0,z-1.15]):V([x-.05,1.52,z+2.05],[x+.08,1.02,z-1.0])}),
 sT=()=>fp(P=>{const{x,z}=t0();return P?V([x+.02,1.6,z+2.55],[x+CH-.14,.2,z]):V([x-.35,1.44,z+1.75],[x+CH-.25,1.04,z-.05])}),
 sF=()=>fp(P=>{const{x,z}=t0();return P?V([x,2.0,z+1.5],[x,.2,z-.25]):V([x-.05,1.72,z+1.35],[x,.78,z+.02])}),
 sP=()=>fp(P=>P?V([5.3,1.6,4.4],[8.35,.58,4.3]):V([5.35,1.58,4.62],[8.3,1.2,4.28]));
/* ================= Mia đi lại, bưng đồ ================= */
const tray=()=>{const b=new Build();b.add(cyl(.42,.4,.03,28),'#8a5429',0,.015,0);b.add(cyl(.38,.38,.02,28),'#c98a4c',0,.032,0);return b.mesh(matS,true,false)};
function carry(L){if(hold)G0.remove(hold);hold=null;if(!L)return;hold=new T.Group();if(L[0]!=='nap'&&L[0]!=='bag')hold.add(tray());L.forEach((k,i)=>{const q=k==='nap'?naps():C.thing(k),r=L.length>1?.19:0,a=i/L.length*PI*2+PI/2;q.position.set(CO(a)*r,.045,SI(a)*r);hold.add(q)});G0.add(hold)}
const naps=()=>{const b=new Build();for(let i=0;i<5;i++)b.add(rb(.2,.01,.2,.004),i%2?'#ffffff':'#ffe3ea',0,.006+i*.011,0,0,i*.16);const g=new T.Group();g.add(b.mesh(matS,true,false));return g};
const back=(r,sp)=>{const{x,z}=t0();return C.go(C.mia,x-.25,z-1.15,0,sp||3)};
/* đi lấy đồ rồi quay lại bàn */
async function bring(L,r){const{x,z}=t0(),m=C.mia;C.gb.hidden=true;m.look=null;await C.go(m,x+(x>0?2.2:2.5),z-1.3,PI/2,3.4);C.chk(r);carry(L);tone(660,.1,.04);await wait(260,r);await back(r,3.2);C.chk(r);m.look='me'}
const put=(k,i)=>C.place(tb,k,i);
async function sit(r){const{x,z}=t0(),b=C.bar;b.mute(true);b.turn({go:'Em đi theo Mia tới bàn '+(tb+1)+'.'});C.gb.hidden=true;C.mia.look=null;shot(C.sMe());const P=[back(r,2.9)];await wait(450,r);P.push(C.meGo(x+.1,z+1.6,PI));
  if(tom){const n=tom;P.push((async()=>{await wait(300,r);await C.go(n,x+CH+.05,z+.9,-PI/2,2.9);n.s.x=x+CH;n.s.z=z;n.s.sit=true;n.s.y=C.SEAT;n.s.ry=n.ryT=-PI/2+.55;n.g0=n.g='table'})())}
  await Promise.all(P);C.chk(r);C.mia.look='me';shot(sM(),1);await wait(300,r)}
/* ================= Menu có hình: bấm vào món để nghe tên ================= */
const PIC={};function pic(k){if(!PIC[k]){const c=document.createElement('canvas'),g=new T.Group(),q=C.thing(k),b=new T.Box3().setFromObject(q),s=b.getSize(new T.Vector3()),w=1.55/Math.max(s.x,s.y*.95,s.z);q.scale.multiplyScalar(w);q.position.set(0,-s.y*w/2,0);const o=new T.Group();o.add(q);o.rotation.x=.5;g.add(o);g.position.y=.9;try{K.snap3(g,c,1)}catch(e){}PIC[k]=c}const c=document.createElement('canvas');c.width=PIC[k].width;c.height=PIC[k].height;c.getContext('2d').drawImage(PIC[k],0,0);return c}
let cssOn=false;function css(){if(cssOn)return;cssOn=true;const s=el('style');s.textContent='.gmn{display:grid;grid-template-columns:repeat(auto-fill,minmax(148px,1fr));gap:9px;margin:2px 0 8px}.gmn button{display:grid;justify-items:center;gap:0;background:#fff;box-shadow:inset 0 0 0 2px var(--line);border-radius:20px;padding:5px 8px 10px;line-height:1.2;text-align:center}.gmn canvas{width:104px;height:86px;object-fit:cover;object-position:50% 54%}.gmn b{font-size:18px;font-weight:800}.gmn small{font-size:14px;font-weight:600;color:#5d5673}.gmn i{font-style:normal;font-size:18px;font-weight:800;color:#0c6e5b}.gmn button:hover,.gmn .hot{box-shadow:inset 0 0 0 3px var(--sun)}#cll{position:fixed;inset:0;z-index:4;pointer-events:none;border:13px solid #1c1826;border-radius:44px;box-shadow:0 0 0 60px #1c1826,inset 0 0 0 3px #4a4460}#cll[hidden]{display:none}#cll b{position:absolute;right:16px;top:12px;display:flex;align-items:center;gap:8px;background:#1f8f5f;color:#fff;border-radius:16px;padding:6px 15px;font-size:17px;font-weight:800;font-variant-numeric:tabular-nums}#cll b:before{content:"";width:10px;height:10px;border-radius:50%;background:#fff;animation:cll 1.2s infinite}@keyframes cll{50%{opacity:.2}}@media(max-width:700px){#cll{border-width:6px;border-radius:30px}#cll b{right:4px;top:0;font-size:14px;padding:5px 10px}}';wrap.append(s)}
const NM={water:['Water','nước lọc','Free']};function menuCard(){css();const b=K.pan('cf','Menu');wrap.classList.add('cfp');const l=el('div','gmn');b.append(el('p','','Bấm vào món để nghe tên tiếng Anh. Xem xong bấm Đóng rồi gọi món.'));for(const[k,t]of D.MENU){const d=DS[k],e=C.btn('',()=>{l.querySelectorAll('.hot').forEach(x=>x.classList.remove('hot'));e.classList.add('hot');C.voice('kh_1','d_'+k,null,t)}),n=NM[k]||[C.Cap(d.n),d.v,'$'+d.p];e.append(pic(k),el('b','',n[0]),el('small','',n[1]),el('i','',n[2]));l.append(e)}b.append(l);const f=el('div','cfe');f.append(C.btn('Xem xong',()=>K.closePan()));b.append(f)}
const readMenu=r=>new Promise(y=>{C.Q.menu=menuCard;C.head();menuCard();C.onClose(y)}).then(()=>{C.chk(r)});
/* ================= Việc xảy ra sau câu nói ================= */
async function act(k,r){const{x,z}=t0(),m=C.mia;
  if(k==='sit')return sit(r);
  if(k==='menu'){carry(null);await wait(200,r);return readMenu(r)}
  if(k==='drink'){await bring([drk],r);carry(null);put(drk,1);tone(1319,.15,.05);return wait(300,r)}
  if(k==='serve'){C.bar.mute(true);await C.cook({},ord,r);C.onPass(null);Object.assign(m.s,{x:.3,z:-1.35,ry:0});m.path=[];carry(ord);C.bar.turn({go:'Món của em ra rồi!'});C.gb.hidden=true;shot(sM(),1);await back(r,3.1);C.chk(r);m.look='me';carry(null);ord.forEach((d,i)=>put(d,i?0:4));tone(1175,.2,.05);return}
  if(k==='bite'){C.gb.hidden=true;shot(sF(),1);C.F.aud();for(let i=0;i<3;i++){tone(260+i*40,.07,.05);await wait(330,r)}K.burst(x,1.15,z+.2,K.G_.star,K.GOLD,18);good();if(tom){tom.g='yes';tom.gT=1.6}await wait(500,r);shot(sM(),1);return}
  if(k==='napkin'){const g=naps();g.position.set(x-.38,.835,z+.42);G0.add(g);ex.push(g);tone(880,.1,.04);return wait(500,r)}
  if(k==='pay'){coin();K.burst(x,1.4,z,K.G_.gold,K.GOLD,16);return}
  if(k==='wrong'){await bring(['burger','bubbletea','bubbletea'],r);carry(null);put('burger',4);put('bubbletea',1);put('bubbletea',3);return}
  if(k==='swap'){C.take(q=>q.k==='burger');carry(['burger']);await wait(200,r);m.look=null;C.gb.hidden=true;await C.go(m,x+2.5,z-1.3,PI/2,3.6);C.chk(r);carry(['pizza']);await wait(300,r);await back(r,3.4);C.chk(r);m.look='me';carry(null);put('pizza',4);return}
  if(k==='window'){C.gb.hidden=true;m.look=null;const w=fp(P=>P?V([x+.5,1.62,z+2.2],[-9.2,.9,-.45]):V([x+.9,1.6,z+2.0],[-9.4,1.45,-.5]));shot(w);await C.go(m,-8.75,-.25,-PI/2,3.4);C.chk(r);for(let i=0;i<=10;i++){C.sash(i/10);await wait(50,r)}tone(140,.18,.12);await back(r,3.4);C.chk(r);m.look='me';shot(sM());return}
  if(k==='bag'){const g=C.thing('bag');g.scale.setScalar(1.05);g.position.set(6.74,1.07,3.66);g.rotation.y=-PI/2+.25;G0.add(g);ex.push(g);good();return wait(400,r)}}
let cll=null,clT=0,clS=-1;function call(v){css();if(!cll){cll=el('div');cll.id='cll';cll.append(el('b','','00:00'));wrap.append(cll)}cll.hidden=!v;clT=0;clS=-1}
/* ================= Một lần làm khách ================= */
async function visit(id){const q=D.V.find(v=>v.id===id),r=C.begin(),m=C.mia;cur=q;C.loadA(id);C.loadA('tom');C.loadA('base');K.closePan();C.Q={name:q.name,k:1,i:1,n:q.beats.length};C.head();const bar=C.bar,me=K.me;bar.show(true);bar.mute(true);bar.turn({go:q.vi+'.'});if(!C.pg.mic){await C.hello(r,1);C.head()}
  C.LOG=[];ord=[];drk='water';tb=id==='kh_2'?0:3;let at='';C.sash(id==='kh_2'?0:1);
  if(q.beats[0].at==='door'){Object.assign(m.s,{x:.35,z:4.95,y:0,ry:0});m.ryT=0;m.path=[];m.look='me';me.x=-.2;me.z=7.4;me.ry=PI;if(tom)C.gone(tom);tom=null;if(id==='kh_2'){tom=C.npc('tom','Tom',1.3,5.3,-.75);tom.ryT=-.75}shot(sIn(),1);tone(784,.4,.07);tone(1175,.5,.07,.14);at='door'}
  const who=w=>w==='p'?tom||m:m,cam=w=>{if(at!=='seat')return;shot(w==='p'&&tom?sT():sM())};
  for(let i=0;i<q.beats.length;i++){const b=q.beats[i];C.Q.i=i+1;C.head();
    if(b.at!==at&&(b.at==='phone'||b.at==='bar')){Object.assign(m.s,{x:8.35,z:4.3,y:.2,ry:-PI/2});m.ryT=-PI/2;m.path=[];me.x=5.62;me.z=4.5;me.ry=PI/2;if(ph){ph.removeFromParent();ph=null}m.g=m.g0='idle';if(b.at==='phone'){ph=C.thing('phone');ph.scale.setScalar(1.15);ph.rotation.set(-PI/2+.25,0,PI/2);ph.position.set(-.47,.3,.12);m.p.c.head.add(ph);C.gb.hidden=true;bar.mute(true);bar.turn({go:'Em đang gọi điện cho quán.'});call(1);shot(sP(),1);for(let k=0;k<2;k++){tone(440,.5,.05);tone(480,.5,.05);await wait(900,r)}}else{C.gb.hidden=true;bar.mute(true);bar.turn({go:'Hai mươi phút sau, em tới quán.'});call(0);shot(C.sMe(),1);me.x=0;me.z=7.2;tone(784,.4,.07);tone(1175,.5,.07,.14);await C.meGo(5.62,4.5,PI/2);C.chk(r);shot(C.sBar())}m.look='me'}
    at=b.at;const w0=b.ask?b.ask[0]:'m',n=who(w0);m.look='me';if(tom)tom.look='me';
    if(b.ask){bar.mute(true);cam(b.ask[0]);await says(n,id,'a_'+b.k,b.ask,r)}
    /* câu của Tom nhưng phải nói với Mia: quay lại nhìn Mia */const to=/^(cold|wifi)$/.test(b.k)?'m':w0;cam(to);const nn=who(to);
    const o=await turn(b,nn,id,r,{gen:nn===tom?TG:TK.MIAG,who}),S=o.log.said||'',W=SP.words(S);
    if(b.take==='d')drk=SP.hit(W,'@coffee')?'coffee':SP.hit(W,'@tea')?'bubbletea':'water';
    if(b.take==='f'||b.k==='all'){for(const f of SP.foods(W)){const k=f==='rice'?'friedrice':f;if(DS[k]&&k!=='cake'&&!ord.includes(k)&&ord.length<2)ord.push(k)}if(!ord.length)ord=['soup']}
    if(b.per){const k=b.take==='d'?drk:ord.length>1?'two':ord[0],P=b.per[k];cam('m');await says(m,id,'p_'+b.k+'_'+k,['m',P[0],P[1],'vui vẻ','yes'],r)}
    if(b.br){const j=b.br.findIndex(z=>z[0]==='&any'||SP.hit(W,z[0])),L=b.br[j<0?0:j][1];for(let k=0;k<L.length;k++){cam(L[k][0]);await says(who(L[k][0]),id,`r_${b.k}_${j<0?0:j}_${k}`,L[k],r)}}
    for(let j=0;j<(b.ok||[]).length;j++){const L=b.ok[j];cam(L[0]);await says(who(L[0]),id,`o_${b.k}_${j}`,L,r)}
    if(b.total){const t=ord.reduce((a,k)=>a+DS[k].p,0)+(drk==='water'?0:3),L=D.TOT[t];if(L)await says(m,id,'t'+t,['m',...L],r)}
    if(b.act)await act(b.act,r);C.chk(r)}
  /* xong */const L=C.LOG.slice(),s=C.starsOf(L),mi=L.filter(x=>x.mic).length;K.burst(me.x,2,me.z,K.G_.conf,K.RB,60);bell();await wait(700,r);const o=C.pg.g[id]||{s:0};C.pg.g[id]={s:Math.max(o.s,s),n:(o.n||0)+1};C.keep();C.done1(id);let xp=0;try{xp=A.talk&&A.talk.pay?A.talk.pay('cafe-g-'+id,'Nhà hàng, làm khách: '+q.name,s):0}catch(e){}try{const Z=window.I8_PHIM;if(Z&&Z.speech)Z.speech('cafe-g-'+id,{t:'Nhà hàng · làm khách: '+q.name,s,mic:mi,L})}catch(e){}
  const nx=D.V[D.V.indexOf(q)+1];C.stop();C.panel(L,{t:q.name+': xong rồi!',s,mi,tip:0,xp,words:q.words,next:nx?()=>C.safe(visit(nx.id)):null,nt:nx?nx.name:'',again:()=>C.safe(visit(id))});C.quests()}
/* ================= Chọn chuyện ================= */
function menu(){const b=K.pan('cf','Khách: chọn chuyện'),l=el('div','cfd');let nw=0;D.V.forEach((q,i)=>{const o=C.pg.g[q.id],lock=!A.me.owner&&i>0&&!C.pg.g[D.V[i-1].id]&&!o,e=C.btn('',()=>C.safe(visit(q.id)));e.style.setProperty('--c',['#2f8f7f','#8a6fe0','#e5634d'][i]);const k=el('i');if(lock)k.innerHTML=C.svg(C.IC.lock);else k.textContent=i+1;const n=el('span','',q.name);n.append(el('small','',lock?'Xong “'+D.V[i-1].name+'” thì mở':q.intro));e.append(k,n,el('em','',o?'★'.repeat(o.s)+'☆'.repeat(3-o.s):''));e.disabled=lock;if(!o&&!lock&&!nw){nw=1;e.className='nx'}l.append(e)});b.append(l);const f=el('div','cfe');f.append(C.btn('Quay lại',()=>C.rolePan(),'sv'));b.append(f)}
function step(dt,t){if(hold){const s=C.mia.s;hold.position.set(s.x+SI(s.ry)*.46,s.y+.8,s.z+CO(s.ry)*.46);hold.rotation.y=s.ry}if(cll&&!cll.hidden){clT+=dt;const q=clT|0;if(q!==clS){clS=q;cll.firstChild.textContent='Đang gọi '+String(q/60|0).padStart(2,'0')+':'+String(q%60).padStart(2,'0')}}}
function clear(){if(cll)cll.hidden=true;carry(null);ex.forEach(g=>G0.remove(g));ex=[];if(ph){ph.removeFromParent();ph=null}tom=null;cur=null}
return{menu,visit,step,clear,dbg:{get tom(){return tom},menuCard,act,get ord(){return ord},get drk(){return drk},sIn,sM,sT,sF,sP}}};
