/* ---------- Rung Chuông Vàng bản nhẹ: câu hỏi hiện to trên TV, học sinh bấm màu trên máy mình ----------
   Dựng từ lab/chuong/nhanh (đừng sửa tay js/chuong.js: sửa ở lab/chuong/nhanh/nhanh.js rồi chạy lab/chuong/nhanh/build.py).
   Vì sao có bản này (25/12/2026): sân đấu 3D nặng (hơn 300 nghìn tam giác), mỗi máy tự đếm giờ và phải nghe tin của mọi máy khác; máy nào không được cấp phòng chung thì tin đi đường sổ rất chậm.
   Cách chạy bây giờ:
     - Cả trận chỉ có MỘT dòng do máy Thầy ghi (c3d/bell). Mỗi học sinh nghe đúng dòng đó và ghi đúng một dòng của mình (chuong/<id>).
     - Lịch của cả trận tính sẵn từ đầu. Máy nào cũng tự biết giây nào tới câu nào, không chờ tin từng câu. Tin tới trễ thì đồng hồ vẫn khớp.
     - Giờ chung lấy từ máy chủ: acquire() trả về giờ hết hạn theo máy chủ, trừ đi thời hạn là ra giờ máy chủ.
     - Kết quả từng câu do máy Thầy tính rồi ghi vào dòng chung; mất tin thì máy học sinh tự đi hỏi lại. */
(function(){
if(window.I8_CHUONG||!window.CLS_AUTH)return;
const BASE=(document.currentScript&&document.currentScript.src||'js/chuong.js').replace(/chuong\.js.*$/,''),TAU=Math.PI*2,PI=Math.PI,SI=Math.sin,CO=Math.cos,clamp=(x,a,b)=>x<a?a:x>b?b:x,lerp=(a,b,u)=>a+(b-a)*u,F4='"Baloo 2",system-ui,sans-serif';
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},nf=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'.'),str=(x,n)=>String(x==null?'':x).slice(0,n);
const load=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{s.remove();no(new Error('tải '+src))};document.head.appendChild(s)});
/* ================= Giờ chung ================= */
const CK={off:0,ok:0,src:'',lo:-1/0,hi:1/0,busy:0,at:0},sNow=()=>Date.now()+CK.off;
/* mỗi lần hỏi cho một khoảng chắc chắn chứa độ lệch; giao các khoảng lại thì ra độ lệch chính xác hơn nửa thời gian đi về */
async function clock(){if(CK.busy||!db)return;CK.busy=1;let lo=-1/0,hi=1/0,best=1e9,mid=0,n=0;const L=[];
  for(let i=0;i<7;i++){const t0=Date.now();let r=null;try{r=await Promise.race([db.doc('chuonggio/'+uid).acquire({holder:uid,ttlMs:1000}),new Promise(k=>setTimeout(k,4000,0))])}catch(e){if(/removed|disabled|invalid/.test(String(e&&e.code||e)))break}const t1=Date.now(),E=r&&r.acquired&&Date.parse(r.expiresAt);if(E)L.push([t0,t1,E-1000]);else if(++n>1)break;
    if(L.length>2){const R=L.some(x=>x[2]%1000)?1:1000;lo=-1/0;hi=1/0;for(const[a,b,s]of L){lo=Math.max(lo,s-b);hi=Math.min(hi,s+R-a);if(b-a<best){best=b-a;mid=s+(R>1?500:0)-(a+b)/2}}if(lo<=hi&&hi-lo<50||L.length>4&&lo>hi)break}await new Promise(k=>setTimeout(k,90+Math.random()*160))}
  if(L.length>2){CK.off=lo<=hi?(lo+hi)/2:mid;CK.ok=1;CK.src='may-chu';CK.lo=lo;CK.hi=hi}CK.busy=0;CK.at=Date.now()}
/* không lấy được giờ máy chủ: so với giờ ghi trong tin của Thầy, tin nào tới nhanh nhất thì đúng nhất */
function clockBy(d,fresh){if(!d||!d.w||own)return;if(d.ck==='s'&&CK.ok&&CK.src==='may-chu')return;if(!fresh)return;const o=d.w+140-Date.now();if(CK.src!=='tin'||o>CK.off){CK.off=o;CK.src='tin';CK.ok=1}}
/* ================= Luật chơi (giữ nguyên như bản 3D) ================= */
const NQ=12,MINP=3,CAP=20,LOSE=1500;
const LIMB={bs:17,bn:9,bf:9,bt:14,bp:14,bg:20,mean:9,word:10,syx:12,syn:9,cox:12,col:10,gap:12,gpx:14,erx:16,err:15,chx:20,chart:15,tfx:25};
const PLAN=[[['bn'],['mean','word'],['bf'],['syx','syn']],[['bs'],['cox','col','gap'],['gpx','erx','err'],['bp']],[['bs'],['bt','tfx'],['chx','chart']],[['bg']]],RND=['Khởi động','Tăng tốc','Về đích','Câu chuông vàng'];
const rndOf=i=>i===NQ-1?3:i<4?0:i<8?1:2,GOLDQ=i=>i===NQ-1,WR=i=>i<4?1:i<8?2:3,BOXQ=i=>i===3||i===6||i===9,DARK=i=>i>=9;
let bank=null;const BK=()=>bank||(bank=new Map(window.I8_PK_DATA.q.concat(window.I8_BELL_DATA.q).map(q=>[q.id,q])));
function pickAll(){let old=[];try{old=JSON.parse(localStorage.getItem('c3d-bell-q')||'[]')}catch(e){}const R=Math.random,out=[],w=new Set(),all=[...BK().values()];for(const r of PLAN){const L=r.slice();for(let i=L.length-1;i>0;i--){const j=R()*(i+1)|0;[L[i],L[j]]=[L[j],L[i]]}for(const ks of L){const k=ks[R()*ks.length|0],F=all.filter(q=>q.k===k&&!out.includes(q)&&!(q.w&&w.has(q.w)));let M=F.filter(q=>!old.includes(q.id));if(!M.length)M=F;const q=M[R()*M.length|0];out.push(q);if(q.w)w.add(q.w)}}
  old=out.map(q=>q.id).concat(old).slice(0,160);try{localStorage.setItem('c3d-bell-q',JSON.stringify(old))}catch(e){}return out.map(q=>q.id)}
const canon=q=>q.fix||q.o.includes('Not given')?['True','False','Not given']:q.o,okI=q=>canon(q).indexOf(q.o[0]);
const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h>>>0},mul=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
function orderOf(g,i,q){const n=canon(q).length,o=[...Array(n).keys()];if(q.fix||q.o.includes('Not given'))return o;const r=mul(hash(g+'#'+i));for(let a=n-1;a>0;a--){const b=r()*(a+1)|0;[o[a],o[b]]=[o[b],o[a]]}return o}
function deal(id,i,o){const n=o.length,R={};let th=0;o.forEach((k,r)=>{const f=n>1?r/(n-1):.5,q=(hash(id+'b'+i+'#'+k)>>>4)%997/997;let t,v='';if(f<.3)t=q<.5?'khien':'cong';else if(f<.65){t=q<.36?'x2':q<.66?'bo':'dam';if(t==='dam')v=o[r-1]}else{t=q<.36?'x3':q<.66?'bo2':'dam';if(t==='dam')v=o[th++%Math.min(3,r)]}R[k]={t,v}});if(n>2&&!o.some(k=>R[k].t==='dam'))R[o[n-1]]={t:'dam',v:o[0]};return R}
/* tính lại từ đầu tới hết câu n. Em vào trễ (ji) thì hộp bí ẩn của các câu trước không đổi */
function calc(n){if(G.cv!==G.v){G.cv=G.v;G.cc=[]}if(G.cc[n])return G.cc[n];const M=new Map(G.P.map((p,i)=>[p[0],{k:p[0],i,j:p[2]|0,s:0,st:0,tm:0,last:0,g:0,ok:0,hi:0}])),X=[...M.values()],ord=()=>X.slice().sort((a,b)=>b.s-a.s||a.tm-b.tm||a.i-b.i),it=[],ev=[],box=i=>{if(!BOXQ(i))return;const o=ord().filter(x=>x.j<=i);o.forEach((x,r)=>x.hi=Math.max(x.hi,r));it[i]=deal(G.id,i,o.map(x=>x.k))};
  for(let i=0;i<n;i++){box(i);const I=it[i]||{},w=WR(i),L=G.L[i],E=ev[i]=[];for(const x of X){const a=(G.A[x.k]||[])[i],r=!!a&&a[0]===okI(G.q[i]),t=I[x.k]&&I[x.k].t,ri=GOLDQ(i)&&G.U[x.k];x.last=0;x.hit=r;if(r){x.st++;x.ok++;x.last=Math.round((500+500*clamp(1-a[1]/L,0,1)+Math.min(3,x.st-1)*50)*w)*(t==='x3'?3:t==='x2'||t==='bo2'?2:1)*(GOLDQ(i)?ri?5:2:1)+(t==='cong'?500*w:0);x.tm+=a[1]}else{x.st=0;x.tm+=L;if(ri)x.last=-Math.min(x.s,LOSE)}x.s+=x.last;x.g=x.last}
    for(const x of X){const q=I[x.k];if(!q||q.t!=='dam')continue;const v=M.get(q.v),e={a:x.k,b:q.v,d:0,w:x.hit?'ok':'miss'};if(!v)continue;if(x.hit&&I[q.v]&&I[q.v].t==='khien')e.w='do';else if(x.hit){e.d=Math.min(500*w,v.s);v.s-=e.d;v.last-=e.d;x.s+=e.d;x.last+=e.d}E.push(e)}E.sort((a,b)=>(b.w==='ok')-(a.w==='ok')||b.d-a.d)}
  box(n);return G.cc[n]={M,L:ord(),it,ev}}
const itemOf=(i,k)=>BOXQ(i)&&(calc(i).it[i]||{})[k]||null;
function cutOf(i,k){const m=itemOf(i,k);if(!m||m.t!=='bo'&&m.t!=='bo2')return[];const q=G.q[i],ok=okI(q),W=[...canon(q).keys()].filter(x=>x!==ok),keep=W[(hash(G.id+'c'+i+'#'+k)>>>5)%W.length];return W.filter(x=>x!==keep)}
const ITM={khien:['🛡️','Khiên',()=>'Câu này không ai đấm lấy điểm của em được.'],cong:['➕','Cộng điểm',i=>'Trả lời đúng thì được thêm '+nf(500*WR(i))+' điểm.'],x2:['✖️','Nhân đôi',()=>'Trả lời đúng thì điểm nhân đôi.'],x3:['🔥','Nhân ba',()=>'Trả lời đúng thì điểm nhân ba.'],bo:['✂️','Còn 2 đáp án',()=>'Câu này được gạch bớt đáp án sai.'],bo2:['✂️','Còn 2 đáp án, nhân đôi',()=>'Gạch bớt đáp án sai, đúng thì điểm nhân đôi.'],dam:['🥊','Găng đấm',(i,v)=>'Trả lời đúng thì đấm '+(v||'một bạn')+' và lấy '+nf(500*WR(i))+' điểm!']};
/* ================= Lịch của cả trận, tính bằng giây ================= */
const REVT=5.2,EVT=4.6,RNKT=4.6,BXT=6.2,GRACE=1.9,INTRO=6;let LK='',LS=[];
const holdT=i=>GOLDQ(i)?10:i===4||i===8||i===9?4:2.4;
function plan(L){const k=JSON.stringify(L);if(k===LK)return LS;LK=k;let t=0;const S=[],add=(p,i,d)=>{S.push({p,i,a:t,b:t+=d})};add('intro',0,INTRO);for(let i=0;i<NQ;i++){add('hold',i,holdT(i));add('ask',i,L[i]);add('wait',i,GRACE);add('show',i,REVT);if(BOXQ(i))add('ev',i,EVT);if(!DARK(i))add('rank',i,RNKT);if(i<NQ-1&&BOXQ(i+1))add('box',i+1,BXT)}S.push({p:'fin',i:NQ,a:t,b:1/0});return LS=S}
const seg=(p,i)=>LS.find(s=>s.p===p&&(p==='fin'||p==='intro'||s.i===i)),segAt=v=>LS.find(s=>v<s.b)||LS[LS.length-1];
/* K = [[giờ máy chủ bắt đầu, giây của lịch lúc đó, 1 chạy hoặc 0 đứng], ...]: cho nhanh, dừng, chạy tiếp đều chỉ là thêm một dòng */
function vAt(K,s){let r=K[0];for(const k of K)if(k[0]<=s)r=k;return r[1]+(r[2]?Math.max(-30,(s-r[0])/1000):0)}
const vNow=()=>D&&D.K?vAt(D.K,sNow()):0,stopped=()=>{let r=D.K[0];const s=sNow();for(const k of D.K)if(k[0]<=s)r=k;return!r[2]};
/* ================= Nối dữ liệu ================= */
let db=null,uid='',own=false,D=null,DJ='',openN=0,mode='',ui=null,R$=null,G=null,ans=new Map(),unA=null,tick0=0,liveAt=0,bar=null,mute=false;
let tab='';try{tab=sessionStorage.getItem('cn-tab')||'';if(!tab)sessionStorage.setItem('cn-tab',tab=Math.random().toString(36).slice(2,9))}catch(e){tab=Math.random().toString(36).slice(2,9)}
const REF=()=>db.doc('c3d/bell'),MY=()=>db.doc('chuong/'+uid),mineH=()=>own&&D&&D.hid===tab,ago=()=>D?sNow()-(+D.w||0):1e12,liveG=()=>!!D&&(D.st==='lobby'&&ago()<45*6e4||D.st==='run'&&ago()<20*6e4);
function valid(x){return x&&x.v===2&&typeof x.g==='string'&&(x.st!=='run'||Array.isArray(x.K)&&x.K.length&&Array.isArray(x.L)&&x.L.length===NQ&&Array.isArray(x.P))}
/* tin mới từ dòng chung; chỉ nhận bản mới hơn bản đang có */
function got(x,live){if(!valid(x)){if(x)return;return}if(live)clockBy(x,1);if(D&&(x.n0|0)<=(D.n0|0)&&x.g===D.g)return;if(mineH()&&x.hid===tab&&x.g===D.g)return;const g0=D&&D.g;if(!live&&D&&openN&&!own)deaf=Date.now();D=x;if(live)liveAt=Date.now();if(D.L)plan(D.L);if(g0!==D.g)newGame();if(G&&G.id===D.g){G.P=D.P||G.P;G.fz=D.fz|0;G.v++}if(openN)draw(1);notice();pay()}
let deaf=0,pollT=0,pollN=0;/* deaf: lần gần nhất phải tự hỏi mới có tin, nghĩa là đường tin trực tiếp của máy này không chạy */function poll(){if(!db||mineH()||pollN)return;pollN=1;pollT=Date.now();Promise.race([REF().get(),new Promise((k,no)=>setTimeout(no,5000))]).then(s=>{pollN=0;if(s&&s.exists)got(s.data(),0)},()=>{pollN=0})}
/* ghi lần lượt, gộp các lần đổi liền nhau */
let wBusy=0,wNeed=0,wErr=0;function pub(){D.n0=(D.n0|0)+1;D.w=Math.round(sNow());D.ck=CK.src==='may-chu'?'s':'d';save()}
function save(){wNeed=1;if(wBusy)return;wBusy=1;(async()=>{while(wNeed){wNeed=0;try{await REF().set(JSON.parse(JSON.stringify(D)));wErr=0}catch(e){wErr++;if(wErr<8){wNeed=1;await new Promise(r=>setTimeout(r,400*wErr))}else warn('Máy Thầy chưa ghi được lên lớp, kiểm tra mạng nhé.')}}wBusy=0})()}
let me=null,mBusy=0,mNeed=0;function saveMe(){mNeed=1;if(mBusy)return;mBusy=1;(async()=>{let er=0;while(mNeed){mNeed=0;try{await MY().set(JSON.parse(JSON.stringify(me)));er=0;me$=1}catch(e){me$=0;if(++er<10){mNeed=1;await new Promise(r=>setTimeout(r,300+300*er))}}}mBusy=0;if(openN&&mode==='hs')draw(1)})()}
let me$=1;
function newGame(){if(own){G=null;return}let m=null;try{m=JSON.parse(sessionStorage.getItem('cn-me')||'null')}catch(e){}me=m&&m.g===D.g?m:null;if(openN&&mode==='hs')joinMe()}
const keepMe=()=>{try{sessionStorage.setItem('cn-me',JSON.stringify(me))}catch(e){}};
function joinMe(){if(own||!D||!liveG())return;if(!me||me.g!==D.g)me={g:D.g,n:str(String(window.I8_MYNAME||'').trim()||'Bạn mới',40),t:Math.round(sNow()),a:[],u:0,x:0};else if(me.x)me.x=0;else if(me.sent)return;me.sent=1;keepMe();saveMe()}
/* ================= Máy Thầy: cầm nhịp ================= */
/* máy chiếu cũng tự đi hỏi khi lâu không nghe tin: có thể mạng của lớp chặn đường tin trực tiếp */
let ansAt=0,aBusy=0,askAll=()=>{},wAsk='';
async function hostOpen(){if(!window.I8_PK_DATA)await load(BASE+'pk-data.js');if(!window.I8_BELL_DATA)await load(BASE+'bell-data.js');const take=s=>{ansAt=Date.now();ans=new Map(s.docs.map(d=>[d.id,d.data()||{}]));absorb()};askAll=()=>{if(aBusy)return;aBusy=1;ansAt=Date.now();Promise.race([db.collection('chuong').get(),new Promise((k,no)=>setTimeout(no,4000))]).then(s=>{aBusy=0;take(s)},()=>{aBusy=0})};if(!unA)unA=db.collection('chuong').onSnapshot(take,e=>warn('Chưa nghe được bài của học sinh: '+str(e&&e.code,30)))}
function lobby(){D={v:2,st:'lobby',g:'c'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),hid:tab,n0:0,pz:D&&D.pz===0?0:1,tx:D?D.tx|0:0,sp:D?D.sp|0:0,P:[]};G=null;pub();draw(1)}
const inQ=()=>[...ans].filter(([k,a])=>D&&a.g===D.g&&!a.x&&k!==uid).sort((a,b)=>(+a[1].t||0)-(+b[1].t||0)).slice(0,CAP);
function mkG(){if(G&&G.id===D.g)return G;if(!bank&&!(window.I8_PK_DATA&&window.I8_BELL_DATA))return null;const q=D.Q.map(i=>BK().get(i));if(q.some(x=>!x))return null;G={id:D.g,q,L:D.L,P:D.P,A:{},U:{},v:1,op:q.map((x,i)=>orderOf(D.g,i,x)),fz:D.fz|0};absorb();return G}
function start(){const L=inQ();if(!L.length)return;const Q=pickAll(),q=Q.map(i=>BK().get(i)),sp=D.sp?1.5:1;D.st='run';D.Q=Q;D.L=q.map(x=>Math.round((LIMB[x.k]||14)*sp)+3);D.P=L.map(([k,a])=>[k,str(a.n,40),0]);D.N=q.map(x=>canon(x).length);D.fz=0;D.r=D.it=D.f=null;plan(D.L);const op=q.map((x,i)=>orderOf(D.g,i,x));D.qs=D.tx?q.map((x,i)=>({m:x.main||'',s:x.sub||'',n:insOf(x),c:x.pic?1:0,o:op[i].map(j=>canon(x)[j])})):null;D.K=[[Math.round(sNow()+1800),0,1]];G=null;mkG();pub();draw(1)}
/* nhận đáp án: đổi ô đang hiện ra đáp án gốc của câu; câu đã chốt sổ thì không nhận thêm */
function absorb(){if(!own||!D||D.st!=='run'&&D.st!=='end'||!G){if(openN&&own&&D&&D.st==='lobby')draw(1);return}let ch=0,nw=0;const v=vNow(),c=segAt(v);
  for(const[k,a]of ans){if(a.g!==D.g||k===uid)continue;if(!G.P.some(p=>p[0]===k)){if(!mineH()||D.st!=='run'||G.P.length>=CAP||a.x)continue;const ji=c.p==='fin'?NQ:c.p==='intro'?0:c.p==='hold'||c.p==='box'?c.i:c.i+1;if(ji>=NQ)continue;D.P.push([k,str(a.n,40),ji]);nw=1;ch=1}const B=G.A[k]||(G.A[k]=[]);(Array.isArray(a.a)?a.a:[]).slice(0,NQ).forEach((x,i)=>{if(!Array.isArray(x)||x[0]<0||x[0]==null||B[i]||i<G.fz&&mineH()&&G.hot)return;const o=G.op[i][x[0]|0];if(o===undefined)return;B[i]=[o,clamp(+x[1]||0,.15,G.L[i])];ch=1});if(!!a.u!==!!G.U[k]){a.u?G.U[k]=1:delete G.U[k];ch=1}if(a.ring)G.ring=1}
  if(ch){G.v++;if(openN)draw(0)}if(nw)pub()}
const ansd=(k,i)=>!!(G.A[k]&&G.A[k][i]),away=(p,i)=>{const a=ans.get(p[0]);return!ansd(p[0],i)&&(!a||a.x||i>p[2]+1&&!ansd(p[0],i-1)&&!ansd(p[0],i-2))};
const jump=(v,d=.7)=>{const s=sNow(),k=D.K.filter(x=>x[0]<=s).slice(-1);D.K=(k.length?k:D.K.slice(0,1)).concat([[Math.round(s+d*1000),v,1]])};
/* kết quả câu i: mỗi em một dòng [điểm câu này, tổng, hạng, số câu đúng liền] */
function settle(i){const c=calc(i+1),q=G.q[i],R={};G.fz=D.fz=i+1;G.hot=1;c.L.forEach((x,r)=>R[x.k]=[x.last,x.s,r+1,x.st,x.hit?1:0]);D.r={i,ok:G.op[i].indexOf(okI(q)),R};D.ev=BOXQ(i)?(c.ev[i]||[]).map(e=>[e.a,e.b,e.d,e.w]):null;if(i<NQ-1&&BOXQ(i+1)){const I=c.it[i+1],T={};for(const p of G.P){const m=I[p[0]];if(m)T[p[0]]=[m.t,m.v?nameOf(m.v):'',cutOf(i+1,p[0]).map(x=>G.op[i+1].indexOf(x))]}D.it={i:i+1,R:T}}
  if(i===NQ-1){const F=c.L.map(x=>x.k),e=extra(F);D.f=F.map(k=>{const x=c.M.get(k);return[k,nameOf(k),x.s,x.ok,prizeOf(F,k,e)]});D.e2={up:e.up||'',ud:e.ud||0,lu:e.lu||''};D.ft=finT().T;D.rv=G.q.map((q,j)=>({x:str(q.k==='mean'?q.w:(q.main||'').includes('___')?q.main.replace('___',q.o[0]):((q.main||insOf(q))+(q.sub?' '+q.sub:'')).replace(/\*\*/g,''),170),a:q.o[0],v:q.k==='mean'?'':q.vi||'',k:G.op[j].indexOf(okI(q))}))}}
function extra(F){if(F.length<6)return{};const R=F.slice(3),c=calc(NQ);let up=null,ud=1;for(const k of R){const d=c.M.get(k).hi-F.indexOf(k);if(d>ud){ud=d;up=k}}const V=R.filter(k=>k!==up&&(G.A[k]||[]).filter(Boolean).length>=NQ-4);return{up,ud,lu:V.length?V[hash(G.id+'ve')%V.length]:null}}
function prizeOf(F,k,e){if(!D.pz||F.length<MINP)return 0;const i=F.indexOf(k);if(i<3)return calc(NQ).M.get(k).s>0?i+1:0;return k===e.up?4:k===e.lu?5:0}
/* mốc của phần trao giải, tính từ đầu đoạn cuối */
function finT(){const n=D.f?D.f.length:0,e=D.e2||{},S=[];let t=2.4;if(e.lu){S.push(['lu',t]);t+=4.2}if(e.up){S.push(['up',t]);t+=4}if(n>2){S.push([2,t]);t+=4}if(n>1){S.push([1,t]);t+=4}S.push([0,t]);t+=5.5;S.push(['ring',t]);return{S,T:t}}
function hostTick(){if(!D)return;const q0=Date.now()-ansAt;if(D.st==='lobby'){if(q0>4000)askAll();return}if(!mineH()||D.st!=='run'||!G)return;const v=vNow(),c=segAt(v);if(c.p==='ask'&&q0>2500||c.p==='fin'&&q0>3000)askAll();if(c.p==='wait'&&wAsk!==D.g+c.i&&v>c.a+.5){wAsk=D.g+c.i;askAll()}if(D.K.some(k=>k[0]>sNow()))return;
  if(c.p==='ask'){const P=G.P.filter(p=>p[2]<=c.i&&!away(p,c.i));if(P.length&&P.every(p=>ansd(p[0],c.i))&&v>c.a+.8&&c.b-v>1.2&&!stopped()){settle(c.i);jump(seg('show',c.i).a,1.2);pub()}}
  else if(c.p==='wait'&&G.fz<=c.i){const all=G.P.every(p=>ansd(p[0],c.i)||p[2]>c.i);if(v>c.a+(all?.05:1.15)){settle(c.i);pub()}}
  else if((c.p==='show'||c.p==='fin')&&G.fz<=Math.min(c.i,NQ-1)){while(G.fz<=Math.min(c.i,NQ-1))settle(G.fz);pub()}
  if(c.p==='fin'&&D.f&&v>c.a+(D.ft||0)+14){D.st='end';pub();draw(1)}}
function next(){const c=segAt(vNow());if(c.p==='ask'){jump(c.b,.4);pub();return}if(c.p==='wait'||c.p==='fin')return;const n=LS[LS.indexOf(c)+1];jump(n.a,.35);pub()}
function pause(){const s=sNow(),v=vNow(),k=D.K.filter(x=>x[0]<=s).slice(-1),r=stopped();if(D.K.some(x=>x[0]>s))return;D.K=k.concat([[Math.round(s+350),r?v:v+.35,r?1:0]]);pub();setTimeout(()=>draw(1),400)}
const nameOf=k=>ten2((D.P.find(p=>p[0]===k)||[])[1]),ten2=n=>{const w=String(n||'').trim().split(/\s+/);return w.length>2?w.slice(-2).join(' '):w.join(' ')||'Bạn'};
/* phần thưởng: máy của từng em tự cộng vào sổ XP của mình, mỗi trận chỉ được một lần */
let paid='';function pay(){if(own||!D||!D.f||!uid)return;const r=D.f.find(x=>x[0]===uid);if(!r||!r[4]||paid===D.g||ago()>3*864e5)return;const X=window.I8_BELLX,run=D.st==='run'&&vNow()<seg('fin').a+(D.ft||0)-3;if(run||!X||!X.ready()){clearTimeout(pay.t);pay.t=setTimeout(pay,1500);return}paid=D.g;X.win(r[4],D.g);if(openN)setTimeout(()=>draw(1),300)}
/* ================= Âm thanh (chỉ máy chiếu phát) ================= */
const K={snd:()=>!mute,get shown(){return openN&&mode==='tv'}};
//TIENG
//CHART
/* ================= Chữ của câu hỏi ================= */
const VI={bs:'Đọc nhanh rồi chọn ý đúng',bn:'Câu nào tả đúng số liệu này?',bf:'Từ nào trang trọng hơn?',bt:'Câu dưới đúng, sai, hay bài không nói?',tfx:'Câu dưới đúng, sai, hay bài không nói?',bp:'Câu nào cùng nghĩa?',mean:'Từ này nghĩa là gì?',word:'Nghĩa này là từ nào?',syx:'Từ tô đỏ nghĩa là gì?',syn:'Từ nào gần nghĩa nhất?',col:'Từ nào đi với cụm này?',cox:'Từ nào hợp với câu này?',gap:'Điền từ vào chỗ trống',gpx:'Điền cho đúng ngữ pháp',erx:'Chỗ nào viết sai?',err:'Chỗ nào viết sai?',chx:'Câu nào đúng với biểu đồ?',chart:'Nhìn biểu đồ, điền vào chỗ trống',bg:'Đọc rồi chọn đáp án'},VG={'Read and choose':'Đọc rồi chọn đáp án',Grammar:'Điền cho đúng ngữ pháp','Which sentence is correct?':'Câu nào viết đúng?','Which one means the same?':'Câu nào cùng nghĩa?','Which word is it?':'Nghĩa này là từ nào?','Which is closest in meaning?':'Cụm nào gần nghĩa nhất?','Say it in words':'Câu nào tả đúng số liệu này?','Which sentence is true?':'Câu nào đúng với biểu đồ?'},insOf=q=>q.k==='bg'?VG[q.ins]||q.ins:q.k==='chart'&&/true/.test(q.ins)?VG[q.ins]:VI[q.k]||VG[q.ins]||q.ins;
function rich(e,t){e.replaceChildren(...String(t).split('**').map((x,i)=>i%2?el('b','',x):document.createTextNode(x)));return e}
function picOf(q){const c=el('canvas');c.width=960;c.height=540;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,960,540);chartPic(x,q.pic,0,0,960,540);return c}
//GIAODIEN
/* ================= Vào cuộc ================= */
Promise.resolve(window.CLS_AUTH).then(a=>{if(!a||!a.db||!a.myId)return;db=a.db;uid=String(a.myId);own=!!a.isOwner;REF().onSnapshot(s=>{if(s&&s.exists)got(s.data(),!(s.metadata&&s.metadata.fromCache))},()=>{setInterval(()=>{if(openN||!document.hidden&&liveG())poll()},2500)});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)return;if(openN){clock();poll();wake()}else if(Date.now()-pollT>15000&&liveG())poll()});addEventListener('online',()=>{if(openN){poll();clock()}})},()=>{});
window.I8_CHUONG={open,close,get on(){return!!openN},dbg:{get D(){return D},get G(){return G},get me(){return me},CK,vNow,sNow,seg,segAt,next,pause,start,lobby,calc,clock,plan,jump:v=>{jump(v,.1);pub()}}};
})();
