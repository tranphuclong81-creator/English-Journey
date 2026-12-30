/* ================= Đấu với bạn thật =================
   Hai máy nói chuyện qua trạng thái có mặt trong phòng chung (K.net), luôn gửi trọn trạng thái nên rớt vài gói cũng không lệch.
   ask lời thách · yes/no trả lời · go chủ trận gửi câu hỏi · in khách đang dựng võ đài · play các câu đã trả lời · end kết quả · quit rời trận.
   Mỗi máy tự tính trận đấu từ cùng một bộ câu trả lời, nên kết quả hai bên giống nhau. */
const LNK=K.net||null;let MCH=null,NBOX=null,LATE=null;/* người được mời có 10 giây; người mời chờ thêm chút cho đường truyền */const WAIT=13;
const pkA=()=>A.pk||{},capX=()=>{const p=pkA();if(p.owner||!p.ready||!p.ready())return 0;return Math.min(p.bal(),p.max||50)};
/* đường tin riêng của trận (js/class3d-boot.js, LINE.duel): có tin là gửi ngay. OU nhớ mã máy nào là của em nào */
const DUN=()=>window.I8_LINE&&I8_LINE.duel||null,OU=new Map();
const same=(m,a)=>!!m&&(m.peer===a.peer||!!m.uid&&!!a.uid&&m.uid===a.uid);
function duOpen(m){OU.set(m.peer,m.uid);const d=DUN();if(d)d.open(m.id,m.uid,q=>hear({peer:m.peer,uid:m.uid,name:m.name,look:m.look,q},1))}
function tell(q){if(LNK)LNK.set(q?{v:1,...q}:null);if(q&&q.to){const d=DUN();if(d)d.say(q.id,{v:1,...q})}}
/* bạn của trận này đang có mặt không, kể cả khi vừa tải lại trang hay đổi đường truyền nên mã máy đã khác */
const opOn=m=>{if(K.peers.has(m.peer))return true;for(const p of K.peers.values())if(m.uid&&p.uid===m.uid)return true;const d=DUN();return!!d&&Date.now()-d.heard(m.id)<20000};
const nid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const canon=q=>q.fix?['True','False','Not given']:q.o;
/* hộp nhỏ giữa màn hình: chờ trả lời, lời thách, đang dựng võ đài */
function nbox(t,p,bs){if(!NBOX){NBOX=el('div','pkvb');NBOX.id='pkv';NBOX.setAttribute('role','dialog');wrap.append(NBOX)}NBOX.hidden=false;const d=el('div');d.append(el('b','',t));if(p)d.append(el('p','',p));if(bs&&bs.length){const z=el('div','pkvz');bs.forEach(([x,f,go])=>{const b=el('button',go?'go':'',x);b.type='button';b.onclick=f;z.append(b)});d.append(z)}NBOX.replaceChildren(d);return d}
const nshut=()=>{if(NBOX)NBOX.hidden=true};
const stakeTx=s=>s?'cược '+s+' XP mỗi bên':'đấu vui, không cược XP',modeTx=m=>MTX[m]||MTX.mix;
/* ---- gửi lời thách ---- */
function sendAsk(a,s,m){if(!LNK||MCH&&MCH.st!=='play'||MCH&&!(D&&D.st==='end'))return;const id=nid();MCH={id,host:true,peer:a.peer,uid:a.uid,name:a.name,look:{...a.look},s,m,st:'ask',t:Date.now()};duOpen(MCH);tell({k:'ask',id,to:a.peer,s,m});const d=nbox('Đã mời '+a.name+', chờ bạn trả lời',cap1(stakeTx(s))+'. '+cap1(modeTx(m))+'.',[['Hủy',()=>drop()]]),q=el('p','pkvt');d.insertBefore(q,d.lastChild);MCH.lab=q}
const cap1=t=>t[0].toUpperCase()+t.slice(1);
function drop(why){const m=MCH;MCH=null;nshut();if(m)tell(m.st==='ask'?null:{k:'no',id:m.id,to:m.peer,w:why||'no'});if(why&&m)K.note(why)}
/* ---- nhận lời thách: hộp mời nằm ở js/pk-invite.js để hiện được ở mọi trang của web, bấm OK thì gọi vào đây ---- */
function accept(o){if(D&&D.see)quitDuel(1);WT=null;if(D&&D.st!=='end'){tell(null);return false}const a=K.peers.get(o.peer);if(!a){K.note('Bạn vừa mời em đã rời lớp.');tell(null);return false}if(D)quitDuel(1);MCH={id:o.id,host:false,peer:a.peer,uid:a.uid,name:a.name,look:{...a.look},s:clamp(o.s|0,0,50),m:o.m,st:'yes',t:Date.now()};duOpen(MCH);tell({k:'yes',id:o.id,to:a.peer,s:MCH.s});nbox('Đang vào trận với '+a.name,'');if(a.q)hear(a);return true}
/* hai bạn cùng lúc mời nhau: coi như đồng ý luôn, bạn có mã nhỏ hơn làm chủ trận */
function asked(a){const q=a.q;if(!MCH||MCH.st!=='ask'||!same(MCH,a)||q.id===MCH.id)return;const s=Math.min(MCH.s,q.s|0);if(String(LNK.my)<String(a.peer)){MCH.s=s;begin()}else{MCH={...MCH,id:q.id,host:false,s,m:q.m,st:'yes',t:Date.now()};duOpen(MCH);tell({k:'yes',id:q.id,to:a.peer,s});nbox('Hai bạn cùng mời nhau','Đang vào trận…')}}
/* ---- mỗi khi trạng thái của một bạn đổi ---- */
function hear(a,dir){const q=a.q;if(!q||q.v!==1||typeof q.id!=='string'||!dir&&q.to!==LNK.my&&!(MCH&&q.id===MCH.id&&same(MCH,a)))return;
  /* bạn bấm OK sát giờ, mạng chậm nên câu trả lời tới sau khi mình đã thôi chờ: vẫn vào trận */
  if(q.k==='yes'&&!MCH&&LATE&&LATE.id===q.id&&Date.now()-LATE.t<28000&&!(D&&D.st!=='end')){MCH=LATE;LATE=null;MCH.st='ask';$('note').hidden=true}if(q.k==='ask'){asked(a);return}if(!MCH||!same(MCH,a)||q.id!==MCH.id)return;if(!dir&&MCH.peer!==a.peer){OU.set(a.peer,MCH.uid);MCH.peer=a.peer}if(q.k==='wait'){if(MCH.st==='yes')MCH.wt=1;return}
  if(q.k==='no'){const m=MCH;MCH=null;tell(null);nshut();if(m.st==='hold'||m.st==='ready')giveBack(m);const W={busy:a.name+' đang bận, em mời lại sau nhé.',exam:a.name+' đang làm bài thi, em mời lại sau nhé.',time:a.name+' chưa trả lời trong 10 giây.',no:a.name+' không nhận lời lần này.',err:'Máy của '+a.name+' chưa mở được võ đài.'};K.note(W[q.w]||'Trận đấu chưa mở được, em thử lại nhé.');return}
  if(q.k==='yes'&&MCH.host&&MCH.st==='ask'){MCH.s=clamp(Math.min(MCH.s,q.s|0),0,50);begin();return}
  if(q.k==='go'&&!MCH.host&&MCH.st==='yes'){MCH.s=clamp(q.s|0,0,MCH.s);MCH.m=PAT[q.m]?q.m:'mix';MCH.Q=(Array.isArray(q.Q)?q.Q:[]).slice(0,13).map(String);setup();return}
  if(q.r)MCH.opR=1;if(Array.isArray(q.A)&&q.A.length>=(MCH.A||[]).length){MCH.A=q.A;if(Array.isArray(q.T))MCH.T=q.T}if(typeof q.G==='number')MCH.opGt=q.G;/* g: bạn đã đứng trong võ đài. Máy còn chạy bản cũ không gửi g thì coi như đã vào, để khỏi chờ mãi */if(q.k==='play'&&(q.g===undefined||q.g||q.A&&q.A.length))MCH.opG=1;if(q.k==='end')MCH.end=q;if(q.k==='quit')MCH.quit=1}
/* chủ trận chọn sẵn 10 câu chính và 3 câu phụ cho cả hai máy */
async function begin(){MCH.st='go';tell({k:'wait',id:MCH.id,to:MCH.peer});try{await prepare(()=>{})}catch(e){drop('Chưa dựng được võ đài, em thử lại nhé.');return}if(!MCH)return;const rnd=mulR(Math.random()*1e9|0),L=pickQs(MCH.m,10,rnd),X=[];for(let i=0;i<30&&X.length<3;i++){const q=pickQs(MCH.m,1,rnd)[0];if(!L.includes(q)&&!X.includes(q))X.push(q)}MCH.Q=L.concat(X).map(q=>q.id);tell({k:'go',id:MCH.id,to:MCH.peer,s:MCH.s,m:MCH.m,Q:MCH.Q,r:0});setup()}
/* dựng võ đài, giữ XP cược, đợi bạn sẵn sàng rồi cùng bước vào */
async function setup(){if(D)quitDuel(1);const m=MCH,me=()=>MCH===m,say=(r)=>m.host?{k:'go',id:m.id,to:m.peer,s:m.s,m:m.m,Q:m.Q,r}:{k:'in',id:m.id,to:m.peer,r};m.st='prep';m.t=Date.now();const d=nbox('Đang dựng võ đài','Đấu với '+m.name+', '+stakeTx(m.s)+'.',[['Hủy',()=>me()&&drop('Em đã hủy trận.')]]),p=el('p','pkvt','0%');d.insertBefore(p,d.lastChild);tell(say(0));
  try{await prepare(v=>p.textContent=Math.round(v*100)+'%');if(!me())return;{const B=PKD().q,L=m.Q.map(id=>B.find(q=>q.id===id)).filter(Boolean);if(L.length!==m.Q.length)throw new Error('pk-q');preImg(L);await Promise.all(needA(L).map(aload));if(!me())return}if(!(await K.toClass()))throw new Error('room');if(!me())return;m.st='hold';if(m.s&&pkA().hold)await pkA().hold(m.id,m.s,{u:m.uid,n:m.name});if(!me()){giveBack(m);return}m.held=true}catch(e){console.error(e);if(me())drop('Chưa vào trận được. Em kiểm tra mạng rồi thử lại nhé.');if(m.s)giveBack(m);return}
  m.st='ready';m.t=Date.now();p.textContent='Chờ '+m.name+'…';tell(say(1));goIf()}
function goIf(){const m=MCH;if(!m||m.st!=='ready'||!m.opR)return;m.st='play';m.t=Date.now();m.mine=[];m.tm=[];m.g=0;m.seen=Date.now();nshut();K.closePan();tell({k:'play',id:m.id,to:m.peer,r:1,g:0,A:[],...forSee(m)});startDuel({me:{look:{...K.look},name:K.me.name},op:{look:m.look,name:m.name},stake:m.s,mode:m.m,fix:m.Q,net:m,from:calm?T3:0})}
function giveBack(m){if(m.s&&!m.paid&&pkA().done){m.paid=1;pkA().done(m.id,'d')}}
/* ---- trong trận ---- */
/* gửi kèm mức cược, bộ câu hỏi và ai là chủ trận: đủ để bạn khác trong lớp mở lên xem (watch.js) */
const forSee=m=>({h:m.host?1:0,s:m.s,m:m.m,Q:m.Q});
const netSend=()=>{const m=D&&D.o.net;if(m)tell({k:'play',id:m.id,to:m.peer,r:1,g:m.g?1:0,G:m.gt||0,A:m.mine,T:m.tm,...forSee(m)})};
/* chờ quá lâu mà bạn chưa vào võ đài: bỏ trận, trả XP cho cả hai */
function netVoid(mine){const m=D.o.net,n=m.name;m.told=1;if(mine)tell({k:'end',id:m.id,to:m.peer,A:[],e:0,w:'void'});giveBack(m);quitDuel();K.note((mine?n+' chưa vào được trận.':'Trận với '+n+' đã hủy vì chờ quá lâu.')+(m.s?' XP cược đã trả lại cho em.':''))}
function netMine(p,t){const m=D.o.net;if(m.mine.length>=D.n)return;m.mine.push([p,Math.round(t*100)/100]);m.tm.push(Date.now());netSend()}
/* cả hai cùng mở đáp án ở một thời điểm: 0,9 giây sau câu trả lời cuối, tính theo đồng hồ chung. Tin tới trễ hơn thế thì chạy nhanh một chút (D.sk) cho kịp bạn */
function duAt(mine,his){const m=D.o.net,d=DUN(),c=d&&d.clock(m.id);if(c==null||!mine||!his)return .45;const w=(Math.max(mine,his-c)+900-Date.now())/1000;if(w<0)D.sk=Math.min(2.5,-w);return Math.min(.9,Math.max(.02,w))}
const rvAt=()=>D.o.net?duAt((D.o.net.tm||[])[D.n-1],(D.o.net.T||[])[D.n-1]):.45;
/* câu trả lời của bạn cho câu đang hỏi: [ô đã chọn, số giây] */
const netOp=()=>{const x=(D.o.net.A||[])[D.n-1];return Array.isArray(x)&&typeof x[0]==='number'&&typeof x[1]==='number'?x:null};
/* bạn còn ở đó không */
function netAlive(){const m=D.o.net,on=!A.room||!A.room.connected||A.room.connected();const now=Date.now();if(!on){m.off=m.off||now;return now-m.off<25000?1:-1}m.off=0;if(m.quit)return 0;/* bạn đã đấu xong trước: các câu trả lời đã về đủ, cứ đánh tiếp tới hết */if(m.end||opOn(m)){m.seen=now;return 1}return now-m.seen<6000?1:now-m.seen<45000?2:0}
function netEnd(r,w){const m=D.o.net;if(!m||m.told)return;m.told=1;m.res=r;tell({k:'end',id:m.id,to:m.peer,A:m.mine,e:r,w:w||''})}
/* chốt XP: hai máy phải khớp kết quả, lệch thì coi như hòa */
function netSettle(r){const m=D.o.net,p=pkA();if(m.end&&m.end.w!=='left'&&typeof m.end.e==='number'&&m.end.e!==-r&&!m.quit)r=0;if(m.paid||!m.s)return{r,bal:null};m.paid=1;return{r,bal:p.done?p.done(m.id,r>0?'w':r<0?'l':'d',{ok:D.log.filter(l=>l.ok).length}):null}}
/* nhịp chung: đếm giờ chờ */
setInterval(()=>{const n=Date.now();if(!MCH)return;const m=MCH,d=DUN();if(m.st!=='play'&&d)d.hurry();/* chớp mạng dưới 6 giây thì chưa coi là rời lớp */if(opOn(m))m.on=n;const gone=n-(m.on||m.t)>6000;if(m.st==='ask'){const l=WAIT-Math.floor((n-m.t)/1000);if(l<=0||gone){LATE=gone?null:m;MCH=null;tell(null);nshut();K.note(gone?m.name+' vừa rời lớp.':m.name+' chưa trả lời, em thử lại sau nhé.')}else if(m.lab)m.lab.textContent='Còn '+Math.min(10,l)+' giây'}
  else if(m.st==='yes'&&(n-m.t>(m.wt?90000:25000)||gone)){MCH=null;tell(null);nshut();K.note('Chưa nối được với '+m.name+', em thử lại nhé.')}
  else if(m.st==='ready'){if(m.opR)goIf();else if(n-m.t>120000||gone){MCH=null;tell(null);nshut();giveBack(m);K.note(m.name+' chưa vào được trận. XP cược đã trả lại cho em.')}}
  else if((m.st==='prep'||m.st==='go')&&gone&&n-m.t>8000){MCH=null;tell(null);nshut();giveBack(m);K.note(m.name+' vừa rời lớp.')}},400);

/* hết trận: giữ kết quả thêm một phút để máy bạn kịp thấy, rồi mới xóa */
function netLeave(){const m=D&&D.o.net;if(!m)return;if(D.st!=='end'&&!m.told){m.told=1;tell({k:'quit',id:m.id,to:m.peer,A:m.mine});if(m.s&&!m.paid&&pkA().done){m.paid=1;pkA().done(m.id,'l',{quit:1})}}if(MCH===m)MCH=null;const id=m.id;setTimeout(()=>{const d=DUN();if(d)d.close(id);if(!MCH&&LNK.q&&LNK.q.id===id)tell(null)},60000)}
/* bạn cùng lớp đang online, kèm lý do chưa mời được */
const JOB={wk:1,rd:1,ls:1,wr:1,sp:1,kho:1};
const online=()=>LNK?[...K.peers.values()].map(p=>({p,id:'u:'+(p.uid||p.peer),no:p.q&&/^(go|in|play|yes)$/.test(p.q.k)?'đang đấu':'',at:JOB[p.do]||/^[RL]/.test(p.kx||'')?'đang làm bài':p.bg?'đang ở trang khác':p.q&&p.q.k==='see'?'đang xem PK':p.rm===5?'đang ở sảnh':''})):[];
