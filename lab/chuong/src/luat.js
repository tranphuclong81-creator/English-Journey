/* ================= Luật chơi và nối mạng =================
   Mỗi máy tự tính bảng điểm từ cùng một bộ câu trả lời nên không cần máy chủ. Cả trận mỗi em chỉ gửi một gói nhỏ mỗi khi chọn đáp án:
   h = {b:1 đứng chờ, j: thứ tự vào} hoặc {b:2 đang thi, g: mã trận, s: bước, a: [đáp án, giây, ...]}. Máy cầm nhịp gửi thêm Q (mã câu hỏi), P (người thi).
   Bước: 0 mở màn, 1 ra câu 1, 2 mở đáp án câu 1, 3 ra câu 2, ..., 2N+1 trao giải. Ai cũng theo bước lớn nhất nhìn thấy; người cầm nhịp rời đi thì người kế tiếp cầm. */
const NQ=12,MINP=3,CAP=16,INTRO=5.4,LOSE=1500;
const LIMB={bs:17,bn:9,bf:9,bt:14,bp:14,bg:20,mean:9,word:10,syx:12,syn:9,cox:12,col:10,gap:12,gpx:14,erx:16,err:15,chx:20,chart:15,tfx:25};
const PLAN=[[['bn'],['mean','word'],['bf'],['syx','syn']],[['bs'],['cox','col','gap'],['gpx','erx','err'],['bp']],[['bs'],['bt','tfx'],['chx','chart']],[['bg']]],RND=['Khởi động','Tăng tốc','Về đích','Câu chuông vàng'];
const rndOf=i=>i===NQ-1?3:i<4?0:i<8?1:2,GOLDQ=i=>i===NQ-1,HOLD=i=>GOLDQ(i)?7.4:i===4||i===8?2.3:i===9?2.2:1.1;
/* lật kèo: càng về cuối điểm càng lớn (×1, ×2, ×3); hộp bí ẩn dùng cho câu 4, 7, 10; từ câu 10 bảng hạng bịt kín; câu cuối ai cũng được chọn chắc ăn hay liều */
const WR=i=>i<4?1:i<8?2:3,BOXQ=i=>i===3||i===6||i===9,DARK=i=>i>=9&&i<NQ;
let bank=null;const BK=()=>bank||(bank=new Map(window.I8_PK_DATA.q.concat(window.I8_BELL_DATA.q).map(q=>[q.id,q])));
let old=[];try{old=JSON.parse(localStorage.getItem('c3d-bell-q')||'[]')}catch(e){}
/* bốc câu: mỗi vòng xáo thứ tự, tránh những câu vừa ra ở các ván trước */
function pickAll(){const R=Math.random,out=[],w=new Set(),all=[...BK().values()];for(const r of PLAN){const L=r.slice();for(let i=L.length-1;i>0;i--){const j=R()*(i+1)|0;[L[i],L[j]]=[L[j],L[i]]}for(const ks of L){const k=ks[R()*ks.length|0],F=all.filter(q=>q.k===k&&!out.includes(q)&&!(q.w&&w.has(q.w)));let M=F.filter(q=>!old.includes(q.id));if(!M.length)M=F;const q=M[R()*M.length|0];out.push(q);if(q.w)w.add(q.w)}}
  old=out.map(q=>q.id).concat(old).slice(0,160);try{localStorage.setItem('c3d-bell-q',JSON.stringify(old))}catch(e){}return out.map(q=>q.id)}
const canon=q=>q.fix||q.o.includes('Not given')?['True','False','Not given']:q.o,okI=q=>canon(q).indexOf(q.o[0]);
/* thứ tự bốn ô giống nhau trên mọi máy: xáo theo mã trận và số câu */
const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h>>>0},mul=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
function orderOf(g,i,q){const n=canon(q).length,o=[...Array(n).keys()];if(q.fix||q.o.includes('Not given'))return o;const r=mul(hash(g+'#'+i));for(let a=n-1;a>0;a--){const b=r()*(a+1)|0;[o[a],o[b]]=[o[b],o[a]]}return o}
/* điểm: đúng 500, nhanh tối đa thêm 500, đúng liên tiếp cộng 50 mỗi câu (tối đa 150), nhân theo vòng.
   Hộp bí ẩn: đứng càng thấp bốc được món càng mạnh. Món nào cũng phải trả lời đúng mới ăn điểm. Mọi máy tính ra cùng một kết quả từ mã trận và các câu trả lời. */
const lim=(g,i)=>LIMB[g.q[i].k]||14;
function deal(g,i,o){const n=o.length,R={};let th=0;o.forEach((k,r)=>{const f=n>1?r/(n-1):.5,q=(hash(g.id+'b'+i+'#'+k)>>>4)%997/997;let t,v='';if(f<.3)t=q<.5?'khien':'cong';else if(f<.65){t=q<.36?'x2':q<.66?'bo':'dam';if(t==='dam')v=o[r-1]}else{t=q<.36?'x3':q<.66?'bo2':'dam';if(t==='dam')v=o[th++%Math.min(3,r)]}R[k]={t,v}});if(n>2&&!o.some(k=>R[k].t==='dam'))R[o[n-1]]={t:'dam',v:o[0]};return R}
function calc(g,n){if(g.cv!==g.v){g.cv=g.v;g.cc=[]}if(g.cc[n])return g.cc[n];const M=new Map(g.P.map((p,i)=>[p[0],{k:p[0],i,s:0,st:0,tm:0,last:0,ok:0,hi:0}])),X=[...M.values()],ord=()=>X.slice().sort((a,b)=>b.s-a.s||a.tm-b.tm||a.i-b.i),it=[],ev=[],box=i=>{if(!BOXQ(i))return;const o=ord();o.forEach((x,r)=>x.hi=Math.max(x.hi,r));it[i]=deal(g,i,o.map(x=>x.k))};
  for(let i=0;i<n;i++){box(i);const I=it[i]||{},w=WR(i),L=lim(g,i),E=ev[i]=[];for(const x of X){const a=(g.A[x.k]||[])[i],r=!!a&&a[0]===okI(g.q[i]),t=I[x.k]&&I[x.k].t,ri=GOLDQ(i)&&g.U[x.k];x.last=0;x.hit=r;if(r){x.st++;x.ok++;x.last=Math.round((500+500*clamp(1-a[1]/L,0,1)+Math.min(3,x.st-1)*50)*w)*(t==='x3'?3:t==='x2'||t==='bo2'?2:1)*(GOLDQ(i)?ri?5:2:1)+(t==='cong'?500*w:0);x.tm+=a[1]}else{x.st=0;x.tm+=L;if(ri)x.last=-Math.min(x.s,LOSE)}x.s+=x.last;x.g=x.last}
    for(const x of X){const q=I[x.k];if(!q||q.t!=='dam')continue;const v=M.get(q.v),e={a:x.k,b:q.v,d:0,w:x.hit?'ok':'miss'};if(x.hit&&I[q.v]&&I[q.v].t==='khien')e.w='do';else if(x.hit){e.d=Math.min(500*w,v.s);v.s-=e.d;v.last-=e.d;x.s+=e.d;x.last+=e.d}E.push(e)}/* chiếu tối đa bốn cú: hụt trước, trúng sau, cú vào bạn đứng cao nhất để cuối */E.sort((a,b)=>(a.w==='ok')-(b.w==='ok')||a.d-b.d||M.get(a.b).s-M.get(b.b).s);while(E.length>4){const j=E.findIndex(e=>e.w!=='ok');E.splice(Math.max(0,j),1)}}
  box(n);return g.cc[n]={M,L:ord(),it,ev}}
const points=(g,k,n)=>calc(g,n).M.get(k)||{k,s:0,st:0,tm:0,last:0,ok:0,hi:0},ranks=(g,n)=>calc(g,n).L,itemOf=(g,i,k)=>BOXQ(i)&&calc(g,i).it[i][k]||null,evOf=(g,i)=>calc(g,i+1).ev[i]||[];
/* món "còn 2 đáp án": những ô sai bị gạch, tính theo thứ tự gốc của câu */
function cutOf(g,i,k){const m=itemOf(g,i,k);if(!m||m.t!=='bo'&&m.t!=='bo2')return[];const q=g.q[i],ok=okI(q),W=[...canon(q).keys()].filter(x=>x!==ok),keep=W[(hash(g.id+'c'+i+'#'+k)>>>5)%W.length];return W.filter(x=>x!==keep)}
const evT=(g,i)=>{const n=evOf(g,i).length;return n?.5+n*1.35:0},revOf=(g,i)=>(DARK(i)?4.3:5.9)+evT(g,i)+(BOXQ(i+1)?5.4:0);
const TST=!!window.I8_CHUONG_THU;/* chỉ có ở bản xem thử trên máy: cho phép mở trận có thưởng khi không có Thầy */
let G=null,mine=null,PZ=true;const gone1=new Set(),now=()=>performance.now()/1000;
const inRm=()=>[...K.peers.values()].filter(p=>p.rm===RM&&!p.bg),keyOf=p=>A.demo?String(p.peer):String(p.uid||p.peer);const meK=()=>A.demo?String(K.net&&K.net.my||'me'):K.myUid(),own=()=>!!A.me.owner,boss=()=>own()||TST;
const send=x=>{const j=JSON.stringify(x);if(j===mine)return;mine=j;K.mesh(x)};let H={b:0};
/* ---- sảnh chờ ---- Thầy dặn 25/12: chỉ Thầy mở được trận, có thưởng hay không cũng vậy. Học sinh chỉ xếp hàng chờ */
function lobby(){const L=[];if(H.b===1&&!H.mc)L.push({k:meK(),n:K.me.name,o:own()?1:0,j:H.j,a:K.me});let host=null,pz=0;for(const p of inRm()){const h=p.h;if(p.owner&&h&&h.b===1){host={k:keyOf(p),n:p.name,o:1};pz=h.pz?1:0}if(h&&h.b===1&&!h.mc)L.push({k:keyOf(p),n:p.name,o:p.owner?1:0,j:+h.j||0,a:p})}
  L.sort((a,b)=>a.j-b.j||(a.k<b.k?-1:1));if(own()){host={k:meK(),n:K.me.name,o:1};pz=PZ?1:0}else if(TST&&!host&&L.length){host=L[0];if(host.k===meK())pz=PZ?1:0}return{L:L.slice(0,CAP),host,pz,me:!!host&&host.k===meK()}}
const running=()=>inRm().some(p=>p.h&&p.h.b===2&&!gone1.has(p.h.g)&&p.h.s<2*NQ+1);
function join(mc){G=null;let j=0;for(const p of inRm())if(p.h&&p.h.b===1)j=Math.max(j,+p.h.j||0);H={b:1,j:j+1};if(mc)H.mc=1;if(own())H.pz=PZ?1:0;send(H)}
function unjoin(){H={b:0};send(null)}
/* ---- trận đấu ---- */
const mkG=(id,Q,P,w,pz)=>{const q=Q.map(i=>BK().get(i));if(q.length!==NQ||q.some(x=>!x))return null;return{id,Q,q,P,w,pz,s:-1,t0:now(),A:{},U:{},v:0,op:q.map((x,i)=>orderOf(id,i,x)),f:null,r:0,born:now()}};
function start(){const l=lobby();if(!boss()||!l.me||!l.L.length||running())return;const id=hash(l.host.k+Math.random()).toString(36)+Date.now().toString(36).slice(-4);G=mkG(id,pickAll(),l.L.map(p=>[p.k,String(p.n).slice(0,40),p.o]),l.host.k,l.pz&&(l.host.o||TST)?1:0);begin();go(0)}
function adopt(h,p){if(!Array.isArray(h.Q)||!Array.isArray(h.P)||h.P.length>CAP||gone1.has(h.g)||!(h.s<2*NQ+1)||!p.owner&&!TST&&keyOf(p)===String(h.w))return;const P=h.P.filter(x=>Array.isArray(x)&&typeof x[0]==='string').map(x=>[x[0].slice(0,80),String(x[1]||'Bạn').slice(0,40),x[2]?1:0]),g=mkG(String(h.g).slice(0,40),h.Q.map(String),P,String(h.w||''),h.pz&&(p.owner&&keyOf(p)===String(h.w)||TST)?1:0);if(!g)return;G=g;begin();go(h.s|0)}
const isIn=()=>!!G&&G.P.some(p=>p[0]===meK()),peerK=k=>inRm().find(p=>keyOf(p)===k),alive=k=>{if(k===meK())return true;const p=peerK(k);return!!p&&(!!p.h&&p.h.g===G.id||now()-G.born<6)};
const line=()=>[G.w,...G.P.map(p=>p[0]).filter(k=>k!==G.w)].filter(alive),flat=a=>a.flatMap(x=>[x[0],Math.round(x[1]*100)/100]);
function publish(){if(!G)return;const me=meK(),h={b:2,g:G.id,s:G.s,a:flat(G.A[me]||[])};if(line()[0]===me||G.s<2&&G.w===me)Object.assign(h,{Q:G.Q,P:G.P,w:G.w,pz:G.pz});if(G.U[me])h.u=1;if(G.f&&line()[0]===me)h.f=G.f;if(G.r&&G.rm)h.r=G.r;H=h;send(h);if(isIn())try{sessionStorage.setItem('c3d-bell',JSON.stringify([G.id,G.A[me]||[]]))}catch(e){}}
function take(k,a){if(!Array.isArray(a)||!G.P.some(p=>p[0]===k))return;const B=G.A[k]||(G.A[k]=[]),n=Math.min(NQ,a.length>>1,askN()+1);for(let i=0;i<n;i++){const c=a[i*2]|0,t=+a[i*2+1]||0,m=canon(G.q[i]).length;if(!B[i]||B[i][0]<0&&c>=0){B[i]=[c>=0&&c<m?c:-1,clamp(t,.15,lim(G,i))];G.v++;if(k!==meK()&&asking()===i)onAns(k)}}}
/* số câu đã ra trước câu hiện tại; câu đang hỏi (−1 nếu không hỏi); số câu đã mở đáp án */
const askN=()=>G?Math.max(0,Math.ceil(G.s/2)-(G.s%2?1:0)):0,asking=()=>G&&G.s>0&&G.s<2*NQ&&G.s%2?(G.s-1)/2:-1,shown=()=>G?clamp(G.s>>1,0,NQ):0,gt0=()=>now()-G.t0;
function go(s){const p=G.s;G.s=s;G.t0=now();G.al=0;if(isIn()){const a=G.A[meK()]||(G.A[meK()]=[]),n=clamp(Math.floor(s/2),0,NQ);while(a.length<n)a.push([-1,lim(G,a.length)]);G.v++}publish();onStep(s,p)}
function answer(c){const i=asking();if(i<0||!isIn())return false;const a=G.A[meK()]||(G.A[meK()]=[]),t=gt0()-HOLD(i);if(a.length>i||t<.05||t>lim(G,i))return false;while(a.length<i)a.push([-1,lim(G,a.length)]);a.push([c,Math.round(Math.max(.15,t)*100)/100]);G.v++;publish();return true}
/* câu cuối: chắc ăn (đúng ×2, sai không mất) hay liều (đúng ×5, sai mất 1.500) */
function risk(x){const i=asking();if(!isIn()||!GOLDQ(i)||gt0()>HOLD(i))return;const me=meK();if(!!G.U[me]===!!x)return;if(x)G.U[me]=1;else delete G.U[me];G.v++;publish()}
/* giải phụ cho các bạn ngoài top 3: bứt phá nhiều hạng nhất, và một vé may mắn cho bạn nào trả lời gần đủ câu. Chỉ có khi từ sáu em trở lên */
function extra(){if(!G||!G.f)return{};if(G.ex)return G.ex;const T=new Map(G.P.map(p=>[p[0],p[2]])),L=G.f.filter(k=>!T.get(k));if(L.length<6)return G.ex={};const R=L.slice(3);let up=null,ud=1;for(const k of R){const d=points(G,k,NQ).hi-G.f.indexOf(k);if(d>ud){ud=d;up=k}}const V1=R.filter(k=>k!==up&&(G.A[k]||[]).filter(a=>a&&a[0]>=0).length>=NQ-4);return G.ex={up,ud,lu:V1.length?V1[hash(G.id+'ve')%V1.length]:null}}
const ansd=(k,i)=>!!(G.A[k]&&G.A[k][i]);
function net(){for(const p of inRm()){const h=p.h;if(!h||h.b!==2||typeof h.g!=='string')continue;if(!G&&H.b!==1)adopt(h,p);else if(!G&&Array.isArray(h.P)&&h.P.some(x=>x&&x[0]===meK()))adopt(h,p);else if(!G&&now()-jT>4&&Array.isArray(h.P)&&h.s<2*NQ-3){adopt(h,p);if(G)stat('Trận đã bắt đầu, em xem rồi vào ván sau nhé')}if(!G||h.g!==G.id)continue;take(keyOf(p),h.a);{const k=keyOf(p);if(!!h.u!==!!G.U[k]&&G.P.some(x=>x[0]===k)){if(h.u)G.U[k]=1;else delete G.U[k];G.v++}}if(h.s>G.s&&h.s<=2*NQ+1)go(h.s|0);if(Array.isArray(h.f)&&!G.f&&G.s===2*NQ+1){G.f=h.f.map(String).filter(k=>G.P.some(q=>q[0]===k));if(G.f.length!==G.P.length)G.f=null}if(h.r>G.r&&G.f&&G.f[0]===keyOf(p)){G.r=h.r|0;onRing()}}
  if(!G)return;const L=line(),me=L.indexOf(meK());if(me<0)return;const t=gt0(),late=me*1.6,i=asking();
  if(G.s===0){if(t>INTRO+late)go(1)}else if(i>=0){const T=HOLD(i)+lim(G,i),L2=G.P.map(p=>p[0]).filter(alive);if(L2.length&&L2.every(k=>ansd(k,i))){if(!G.al)G.al=now();if(now()-G.al>.5+late)go(G.s+1)}else if(t>T+1.1+late)go(G.s+1)}else if(G.s<=2*NQ){if(t>revOf(G,G.s/2-1)+late)go(G.s+1)}else if(!G.f&&t>.9+late){G.f=ranks(G,NQ).map(r=>r.k);publish()}
  if(L[0]===meK()&&!H.Q)publish()}
function quit(){if(G)gone1.add(G.id);G=null;H={b:0};send(null)}
