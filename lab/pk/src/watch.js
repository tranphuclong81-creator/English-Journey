/* ================= Xem trận của bạn khác =================
   Hai bạn đang đấu gửi bộ câu hỏi và các câu đã trả lời qua trạng thái có mặt (net.js, forSee). Máy người xem dựng lại đúng trận đó từ
   cùng dữ liệu nên thấy như người trong cuộc: ai chọn gì, ai ra đòn, còn bao nhiêu máu. Người xem chỉ gửi "see" để đếm số người xem,
   không gửi gì cho hai bạn và không đụng tới XP. Chủ trận luôn đứng bên trái, vì bằng giờ nhau thì chủ trận được tính nhanh hơn. */
let WT=null;const liveM=()=>K.pkLive?K.pkLive():[];
const ansOf=q=>(q&&Array.isArray(q.A)?q.A:[]).slice(0,13).filter(x=>Array.isArray(x)&&Number.isInteger(x[0])&&typeof x[1]==='number'&&x[1]>=0&&x[1]<999);
/* bạn đã đứng trong võ đài chưa. Máy còn chạy bản cũ không gửi g thì coi như đã vào */
const inG=q=>q.k==='play'&&(q.g===undefined||!!q.g||Array.isArray(q.A)&&q.A.length>0);
/* máu và chuỗi đúng sau k câu hai bạn đã cùng trả lời */
function seeSum(v,k){const hp=[100,100],ok=[0,0];let cb=[0,0],i=0,over=false;while(i<k&&!over){const q=v.Q[i];if(!q)break;const P=[v.A[0][i],v.A[1][i]],r=P.map(x=>x[0]>=0&&canon(q)[x[0]]===q.o[0]),h=blow(r,P.map(x=>x[1]),LIM[q.k],cb,0);r.forEach((o,s)=>{if(o)ok[s]++});cb=h.cb;if(h.w>=0)hp[1-h.w]-=h.d;i++;over=hp.some(x=>x<=0)||i>=10&&(hp[0]!==hp[1]||i>=13)}return{n:i,hp,cb,ok,over}}
/* bắt đầu xem từ câu nào: câu hai bạn đang làm. Trận đã xong thì xem lại câu cuối */
function seeAt(v){const s=seeSum(v,Math.min(v.A[0].length,v.A[1].length));return s.over?seeSum(v,s.n-1):s}
async function watch(id){if(MCH&&MCH.st!=='play'){K.note('Em đang chờ vào trận PK của mình, hủy lời mời rồi hẵng xem nhé.');return}if(D&&!D.see&&D.st!=='end')return;const ac=actx();if(ac.state!=='running')ac.resume();const get=()=>liveM().find(x=>x.id===id),bye=t=>{WT=null;nshut();if(t)K.note(t)};let m=get();if(D)quitDuel(1);if(!m){bye('Trận này vừa kết thúc.');return}
  const me=WT={id},d=nbox('Đang mở võ đài',ten2(m.P[0].name)+' đấu với '+ten2(m.P[1].name)+'.',[['Hủy',()=>bye()]]),p=el('p','pkvt','0%');d.insertBefore(p,d.lastChild);
  try{await prepare(v=>p.textContent=Math.round(v*100)+'%')}catch(e){console.error(e);if(WT===me)bye('Chưa mở được võ đài. Em kiểm tra mạng rồi thử lại nhé.');return}
  if(WT!==me)return;m=get();if(!m){bye('Trận này vừa kết thúc.');return}
  const q=m.P.map(x=>x.q).find(x=>Array.isArray(x.Q)),ids=q.Q.slice(0,13).map(String),Q=ids.map(i=>PKD().q.find(z=>z.id===i));if(!Q.length||Q.some(z=>!z)){bye('Em tải lại trang rồi vào xem lại nhé.');return}
  const v={id,P:m.P.map(x=>x.peer),Q,A:[[],[]],g:[0,0],end:[null,null],off:[0,0],quit:-1,gs:0,gn:0},rd=()=>m.P.forEach((x,s)=>{if(!x.q||x.q.id!==id)return;const a=ansOf(x.q);if(a.length>=v.A[s].length)v.A[s]=a;v.g[s]=v.g[s]||(inG(x.q)?1:0)});rd();
  /* tải tiếng của các câu sắp hỏi, nhưng không bắt người xem chờ lâu */
  p.textContent='Đang vào chỗ ngồi…';await Promise.race([Promise.all(needA(Q.slice(seeAt(v).n)).map(n=>aload(n).catch(()=>{}))),new Promise(r=>setTimeout(r,4000))]);if(WT!==me)return;if(!get()){bye('Trận này vừa kết thúc.');return}
  rd();v.at=seeAt(v);bye();K.closePan();tell({k:'see',id});const[a,b]=m.P;
  startDuel({me:{look:{...a.look},name:a.name},op:{look:{...b.look},name:b.name},stake:clamp(q.s|0,0,50),mode:PAT[q.m]?q.m:'mix',fix:ids,see:v,from:v.at.n||v.g[0]&&v.g[1]?TI:T3})}
/* tới giờ đấu: hai bạn chưa vào đủ thì chờ, đang đấu dở thì vào thẳng câu đang hỏi */
function seeGo(){const v=D.see;seeChip();if(D.n){after(.6,nextQ);return}if(v.g[0]&&v.g[1]){ready2();return}D.gate=1;toast('Chờ hai bạn vào trận…');U0.t.classList.add('pkwt')}
/* máy người xem chậm hơn hai bạn từ hai câu trở lên (vừa để tab khác chẳng hạn) thì nhảy tới câu đang hỏi */
function seeSkip(){const v=D.see;if(Math.min(v.A[0].length,v.A[1].length)-D.n<2)return;const s=seeAt(v);if(s.n>D.n){D.hp=s.hp;D.cb=s.cb;D.n=s.n}}
const seeOut=t=>{quitDuel();K.note(t);return true};
/* trận dừng giữa chừng: w thắng, t là lý do */
function seeOver(w,t){D.gate=0;U0.t.classList.remove('pkwt');D.ev.length=0;D.cut=null;D.L.glow=D.R.glow=false;hushPk();D.hp[1-w]=0;D.hp[w]=Math.max(1,D.hp[w]);D.ff=t;finish();toast(t,3.4);return true}
/* mỗi khung hình: đọc câu trả lời mới, xem hai bạn còn đó không. Trả về true là trận đã dừng */
function seeTick(dt){const v=D.see;for(let s=0;s<2;s++){const p=K.peers.get(v.P[s]),q=p&&p.q&&p.q.id===v.id?p.q:null;if(!q){v.off[s]+=dt;continue}v.off[s]=0;if(q!==v['q'+s]){v['q'+s]=q;const a=ansOf(q);if(a.length>v.A[s].length)v.A[s]=a;if(inG(q))v.g[s]=1;if(q.k==='quit')v.quit=s;if(q.k==='end')v.end[s]=q}}
  if(v.end.some(e=>e&&e.w==='void'))return seeOut('Trận này đã hủy vì một bạn chưa vào được võ đài.');if(v.quit>=0)return seeOver(1-v.quit,ten2(FT(v.quit).name)+' đã rời trận.');
  for(let s=0;s<2;s++){const e=v.end[s];if(e&&(e.w==='left'||e.w==='gone')){const w=e.e>0?s:1-s;return seeOver(w,ten2(FT(1-w).name)+(e.w==='gone'?' mất kết nối.':' vắng mặt quá lâu.'))}}
  if(v.off[0]>15&&v.off[1]>15||v.off[0]>45||v.off[1]>45)return seeOut('Mất liên lạc với trận đấu này.');
  if(D.gate&&v.g[0]&&v.g[1]){D.gate=0;U0.t.classList.remove('pkwt');toast('');ready2()}return false}
/* đang hỏi: hiện "Đã chọn" đúng lúc từng bạn chọn. Đủ cả hai câu trả lời rồi mà máy người xem còn chậm thì cho qua nhanh */
function seeAsk(e,l){const v=D.see,x=[0,1].map(s=>v.A[s][D.n-1]),in0=D.clk-D.t0,done=s=>D.pick[s]>=0||(s?D.opNo:D.meNo);
  for(let s=0;s<2;s++){const a=x[s];if(!a||done(s)||!(e>=a[1]-.05||x[0]&&x[1]&&in0>1.2+s*.3))continue;const i=a[0]<0?-1:D.op.indexOf(canon(D.q)[a[0]]);D.pt[s]=a[1];if(i<0){if(s)D.opNo=1;else D.meNo=1;status(s,'Hết giờ')}else{D.pick[s]=i;fSet(FT(s),'guard','mad');status(s,'Đã chọn');snd('pick',.6,{r:s?.8:1})}}
  if(done(0)&&done(1)){if(LSN.test(D.q.k)&&e<0)hushPk();D.st='wait';after(.45,reveal);return}
  /* trận đã xong mà câu này không ai trả lời: lấy kết quả hai bạn gửi */
  const n=v.end[0]?0:v.end[1]?1:-1;if(n>=0&&!x[0]&&!x[1]&&in0>1.5){const r=v.end[n].e|0,w=r?r>0?n:1-n:-1;if(w<0)D.hp[1]=D.hp[0];else if(D.hp[w]<=D.hp[1-w])D.hp[1-w]=Math.max(0,D.hp[w]-1);D.ev.length=0;finish();return}
  if(e>l+1.5&&!D.wt){D.wt=1;toast('Chờ '+whoN(done(0)?1:0)+'…')}}
/* người xem bấm vào một ô để đoán thử: không tính XP, chỉ để biết mình đúng hay sai */
function seeGuess(i){if(D.st!=='ask'||D.gs!=null||D.q.ty||i<0||i>=D.op.length)return;D.gs=i;D.see.gn++;if(i===D.ai)D.see.gs++;snd('pick',.7);[...U0.a.children].forEach((b,j)=>{if(j===i)b.classList.add('me')});toast('Em đoán '+LET[i]+'. Chờ hai bạn trả lời…',1.8)}
/* số người đang xem, hiện cho cả người đấu lẫn người xem */
const seeB=mk('div','pkw');seeB.innerHTML=EYE+'<span></span>';seeB.hidden=true;ui.append(seeB);
function seeChip(){if(!D)return;const id=D.see?D.see.id:D.o.net?D.o.net.id:'';let n=D.see?1:0,th=0;if(id)for(const p of K.peers.values())if(p.q&&p.q.k==='see'&&p.q.id===id){n++;if(p.owner)th=1}const t=D.see?n>1?n+' người đang xem':'Đang xem':!n?'':th?n>1?'Thầy và '+(n-1)+' bạn đang xem':'Thầy đang xem':n+' bạn đang xem';show(seeB,!!t&&!/^(intro|fin|end)$/.test(D.st));if(seeB.lastChild.textContent!==t)seeB.lastChild.textContent=t;const w=HB[0]&&HB[0].d.querySelector('.ws');if(w){const q=th?n>1?'Thầy +'+(n-1):'Thầy':n>(D.see?1:0)?String(n):'';w.hidden=!q;if(w.lastChild.textContent!==q){w.lastChild.textContent=q;w.setAttribute('aria-label',t)}}
  /* ở bảng kết quả: có trận khác đang đấu thì mời xem tiếp */
  if(D.see&&D.nx){const m=liveM().find(x=>x.id!==D.see.id),b=D.nx;b.hidden=!m;if(m&&b.dataset.id!==m.id){b.dataset.id=m.id;b.textContent=m.P.every(x=>D.see.P.includes(x.peer))?'Xem trận đấu lại':'Xem trận khác'}}}
function seeEnd(){const v=D.see,w=D.win,s=seeSum(v,Math.min(v.A[0].length,v.A[1].length)),e=U0.e,S=D.stake;e.className='pke';const N=[D.L,D.R].map(f=>ten2(f.name)),h=mk('h2','',w<0?'Hai bạn hòa':N[w]+' thắng!'),x=mk('div','xp'+(w<0?' dr':''),w<0?'':'+'+S+' XP');x.hidden=!S||w<0;
  const p=mk('p','',(D.ff?D.ff+' ':'')+N[0]+' đúng '+s.ok[0]+', '+N[1]+' đúng '+s.ok[1]+' trên '+s.n+' câu.'+(w<0&&S?' Mỗi bạn nhận lại '+S+' XP.':'')+(v.gn?' Em đoán đúng '+v.gs+' trên '+v.gn+' câu.':'')),z=mk('div','pkz'),a=mk('button','go','Xong'),b=mk('button','','Xem trận khác');a.type=b.type='button';a.onclick=()=>quitDuel();b.hidden=true;b.onclick=()=>watch(b.dataset.id);D.nx=b;z.append(a,b);e.replaceChildren(h,x,p,logList(),z);show(e);seeChip();
  tween(.4,u=>{e.style.opacity=u;e.style.marginRight=innerWidth>innerHeight?(-60*(1-oC(u)))+'px':'0';if(innerWidth<=innerHeight)e.style.marginBottom=(-60*(1-oC(u)))+'px'});music(.28,1)}
/* các trận đang đấu, đặt trên đầu bảng thách đấu */
let LVT=[];const liveTx=m=>{const A=m.P.map(p=>ansOf(p.q)),n=Math.min(A[0].length,A[1].length),q=m.P.map(p=>p.q).find(x=>x.Q);let hp='';if(PKD()&&n){const Q=q.Q.map(i=>PKD().q.find(z=>z.id===i));if(!Q.some(z=>!z)){const s=seeSum({A,Q},n);hp='. Máu '+Math.max(0,s.hp[0])+' và '+Math.max(0,s.hp[1])}}return(n<10?'Câu '+(n+1)+' trên 10':'Câu phụ')+hp+(q.s?', cược '+q.s+' XP':'')};
function liveList(b,draw){LVT=[];const L=liveM();if(!L.length)return;b.append(el('h3','','Đang đấu'));L.forEach(m=>{const r=el('button','pklv'),c=[el('canvas'),el('canvas')],t=el('span'),s=el('small','',liveTx(m));r.type='button';t.append(el('b','',ten2(m.P[0].name)+' và '+ten2(m.P[1].name)),s);r.append(c[0],c[1],t,el('i','','Xem'));r.onclick=()=>{K.closePan();watch(m.id)};b.append(r);m.P.forEach((p,i)=>draw.push([p.look,c[i]]));LVT.push([s,m.id])})}
const liveTick=()=>{const L=LVT.length?liveM():[];LVT.forEach(([s,id])=>{const m=L.find(x=>x.id===id);if(m){const t=liveTx(m);if(s.textContent!==t)s.textContent=t}})};
{const st=document.createElement('style');st.textContent=`
.pkw{position:absolute;right:max(14px,env(safe-area-inset-right));top:calc(max(12px,env(safe-area-inset-top)) + 86px);display:flex;align-items:center;gap:7px;min-height:44px;padding:4px 16px 4px 12px;border-radius:14px;background:#120f3ad9;font-weight:700;font-size:16px;z-index:2;pointer-events:none}.pkw svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:2.200}
.pka em.g{background:#ffd34a;color:#1f1848}.pkl i.n{font-style:normal;font-size:14px;font-weight:800;background:#cfc8e6;color:#1f1848}
.pkp .pklv{display:flex;align-items:center;gap:0;width:100%;text-align:left;padding:8px 10px;margin:0 0 8px;background:#fff;box-shadow:inset 0 0 0 2px #c8322a;border-radius:16px;min-height:0}.pklv canvas{width:50px;height:50px;border-radius:12px;background:#2f7fe0;flex:none}.pklv canvas+canvas{background:#e8503f;margin-left:-10px;box-shadow:0 0 0 2px #fff}.pklv span{flex:1;min-width:0;margin:0 10px}.pklv b{display:block;font-size:17px;line-height:1.2;font-weight:800}.pklv small{display:block;font-size:14px;line-height:1.3;font-weight:600;color:#5d5673}.pklv i{font-style:normal;flex:none;background:#c8322a;color:#fff;font-weight:800;font-size:17px;padding:8px 18px;border-radius:13px}
@media(orientation:portrait){.pkw{display:none}}@media(max-height:480px) and (orientation:landscape){.pkw{font-size:14px;top:82px;min-height:36px}}`;wrap.append(st)}
