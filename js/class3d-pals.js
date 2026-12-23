/* ---------- Các bạn đồng hành (bạn máy) của thế giới 3D ----------
   54 bạn do máy điều khiển để không nơi nào vắng: đi lại, vào phòng, ngồi học, vẫy chào, đáp lại em.
   Không gửi gì lên mạng và không ghi gì vào dữ liệu lớp. Mọi máy tự tính ra CÙNG một lịch từ đồng hồ, nên hai em đứng cạnh nhau thấy cùng một bạn ở cùng một chỗ.
   Bảng giờ học: mix() chỉ xen tên các bạn này vào lúc HIỆN bảng. Từ hạng 1 đến hạng 3 luôn dành cho học sinh thật; tuần trước ngày bắt đầu (FROM) giữ nguyên.
   Thầy nhìn thấy chữ "bạn máy" cạnh tên; học sinh thấy dòng "Bạn đồng hành trong game" khi bắt chuyện. */
(function(){
const GIRL=['Quỳnh Nhi','Khánh Linh','Bảo Ngọc','Thảo Vy','Hà My','Phương Anh','Minh Thư','Ngọc Hân','Tường Vy','Gia Hân','Mai Chi','Yến Nhi','Thanh Trúc','Diễm My','Kim Ngân','Hoài An','Bích Trâm','Lan Anh','Tú Uyên','Thuỳ Dương','Cẩm Tú','Ngân Khánh','Hồng Nhung','Trúc Quỳnh','Như Ý','Mỹ Duyên','Cát Tường'],
BOY=['Minh Khôi','Gia Bảo','Đức Anh','Nhật Nam','Tuấn Kiệt','Hoàng Phúc','Quốc Huy','Anh Khoa','Hải Đăng','Thiên Ân','Đăng Khoa','Minh Quân','Trung Kiên','Bảo Minh','Khánh Duy','Phúc Thịnh','Tấn Phát','Hữu Nghĩa','Thành Đạt','Xuân Bách','Việt Hoàng','Duy Khang','Tiến Dũng','Nhật Minh','Hoàng Nam','Chí Bảo','Quang Vinh'];
const FROM='2026-12-21',BLK=2700,PI=Math.PI,W=()=>window.I8_WORLD;
/* số ngẫu nhiên cố định theo khóa: máy nào tính cũng ra như nhau */
const H=(...k)=>{let h=2166136261;for(const v of k){h=Math.imul(h^(v|0),16777619);h^=h>>>13;h=Math.imul(h,1540483477);h^=h>>>15}return(h>>>0)/4294967296};
const rng=(...k)=>{let n=0;return()=>H(...k,++n)};
const SKIN=[1,2,2,3,1,14,16,18,20,23,24,26,27,41,42,43,44,2,19,22,25,15,1,2],norm=s=>String(s||'').normalize('NFC').toLowerCase().trim().split(/\s+/).slice(-2).join(' ');
const ALL=[];for(let i=0;i<54;i++){const g=i%2===0,h=n=>H(i,77,n);ALL.push({i,id:'pal'+i,name:g?GIRL[i/2]:BOY[(i-1)/2],girl:g,ou:SKIN[h(1)*SKIN.length|0],hc:h(2)*8|0,pet:h(3)<.3?1+(h(4)*5|0):0,av:{tone:h(5)*3|0,hair:g?1+(h(6)*3|0):0,hc:h(7)*4|0,face:h(8)*12|0,eye:h(9)*8|0},sp:2.5+h(10)*.9,sh:(i>>1)%3,off:h(11)*BLK|0})}
/* bạn máy trùng tên với học sinh thật thì nghỉ */
let real=new Set();function names(L){for(const n of L)if(n)real.add(norm(n))}const ok=b=>!real.has(norm(b.name));
const own=()=>!!(W()&&W().owner());

/* ================= Lịch: giờ nào ai có mặt, đi những đâu ================= */
const vn=t=>{const d=new Date(t*1000+252e5);return{h:d.getUTCHours()+d.getUTCMinutes()/60,day:Math.floor((t+25200)/86400)}};
function on(b,k){const t=k*BLK-b.off,{h}=vn(t),s=h<6?-1:h<12?0:h<18?1:2;return H(b.i,k,5)<(s<0?.16:b.sh===s?.82:.26)}
const PICK=[[5,.36],[0,.17],[7,.14],[8,.11],[6,.08],[9,.07],[1,.05],[2,.04],[3,.05]];
const IT=new Map();
function trip(b,k){const key=b.i+'_'+k;let L=IT.get(key);if(L)return L;L=[];const r=rng(b.i,k,9),t0=k*BLK-b.off,end=t0+BLK;let t=t0,at='pier',last=-1,open=null;
  const hub=(to,d)=>{if(open){open.b+=d;open.to=to}else L.push(open={rm:5,a:t,b:t+d,from:at,to,n:L.length});t+=d};
  for(let g=0;g<14&&end-t>260;g++){let x=r()*1.07,rm=5;for(const[q,p]of PICK){if((x-=p)<0){rm=q;break}}if(rm===last&&rm!==5)rm=5;last=rm;const d1=50+r()*60,d2=rm===5?140+r()*220:rm===0||rm===7?320+r()*460:200+r()*320;
    if(rm===5){hub('pier',Math.min(d2,end-t-60));continue}hub(rm,d1);const e=Math.min(t+d2,end-60);if(e-t<90)break;open=null;L.push({rm,a:t,b:e,n:L.length});t=e;at=rm}
  hub('pier',end-t);if(IT.size>400)IT.clear();IT.set(key,L);return L}
function seg(b,t){const k=Math.floor((t+b.off)/BLK);if(!on(b,k))return null;for(const s of trip(b,k))if(t<s.b)return s;return null}
const now=()=>Date.now()/1000;

/* ================= Bảng giờ học ================= */
const dk=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
function mins(b,s,e){let m=0;const d=new Date((s<FROM?FROM:s)+'T12:00:00'),n=new Date(),td=dk(n);for(let g=0;g<800;g++,d.setDate(d.getDate()+1)){const q=dk(d);if(q>e||q>td)break;const v=Math.floor(d/864e5),x=H(b.i,v,21);if(x>.74)continue;let u=22+H(b.i,v,22)*96*(.5+H(b.i,23));if(q===td)u*=Math.max(0,Math.min(1,(n.getHours()+n.getMinutes()/60-6.5-b.sh*2)/12));m+=u}return m}
/* rows: [{p,v}] của học sinh thật. x: bảng XP. s, e: ngày đầu và ngày cuối của khoảng đang xem */
function mix(rows,s,e,x){const td=dk(new Date());if(e<FROM||s>td)return rows;names(rows.map(r=>r.p.name));const R=rows.filter(r=>r.v>0).sort((a,b)=>b.v-a.v),B=ALL.slice(0,18).filter(ok).map(b=>{const m=mins(b,s,e);return{b,v:x?m*(5+H(b.i,31)*3):m*60}}).filter(q=>q.v>0);if(!B.length)return rows;
  const days=Math.max(1,Math.round((new Date((e<td?e:td)+'T12:00:00')-new Date((s<FROM?FROM:s)+'T12:00:00'))/864e5)+1),cap=R.length>2?R[2].v*.95:R.length?R[0].v*.9:x?110*days:1500*days,k=Math.min(1,cap/Math.max(...B.map(q=>q.v)));
  return rows.concat(B.map(q=>({p:face(q.b),v:x?Math.round(q.v*k/5)*5:Math.round(q.v*k)})).filter(q=>q.v>=(x?5:60))).sort((a,b)=>b.v-a.v)}
function face(b){return{id:b.id,name:b.name+(own()?' (bạn máy)':''),pal:1,ou:b.ou,hc:b.hc,av:b.av,lk:null,dm:{},xp:{},lv:1+(H(b.i,41)*5|0),xa:0,st:1+(H(b.i,42)*6|0),hr:mins(b,FROM,dk(new Date()))*60,ach:[],bd:[],nw:0,mine:false}}

/* ================= Trong cảnh 3D ================= */
/* d: việc đang làm, cùng bộ chữ với học sinh thật (DO trong class3d.js) */
const _W=-PI/2,_E=PI/2,_N=PI,_S=0,SP={
 1:[[-1.7,-2.2,_N],[-1.9,2.6,_N],[2.2,2.5,_N],...[-8,-5.8,-3.4,-1.2,1.2,3.4,5.8,8.1].map(x=>[x,-5.3,_N,'cook'])],
 2:[[-6.1,-2.2,_W,'shop'],[-6.1,.1,_W,'shop'],[-6.1,2.4,_W,'shop'],[-6.1,4.7,_W,'shop'],[-1,1.5,_N],[2,3,_W]],
 3:[[-8,-3.6,_W,'film'],[-8,.5,_W,'film'],[-8,4.6,_W],[8,-3.6,_E,'film'],[8,.5,_E,'film'],[0,-4.2,_N,'film'],[1.4,3,_N]],
 6:[[0,1,_N,'voc'],[-1.9,-1.2,_E,'voc'],...[-5.1,-3.2,-1.3,.7,2.6].map(z=>[-7.5,z,_W,'voc']),...[-4.7,-2.2,.3,2.8].map(z=>[7.6,z,_E,'game']),[-5.6,6.6,_S,'voc'],[1.5,4,_N]],
 8:[[-7.5,-4.6,_W,'rd'],[-7.5,-2.8,_W,'rd'],[-7.5,-1,_W,'rd'],[7.5,-4.6,_E,'ls'],[7.5,-2.8,_E,'ls'],[7.5,-1,_E,'ls'],[-7.3,3.7,_W,'wr'],[-7.3,5.4,_W,'wr'],[7.2,4.2,_E,'sp'],[0,2.4,_N,'kho'],[2.6,-.4,_W],[-3.9,-4.5,_N,'game']],
 9:[[-7.8,-2.8,_W,'doc'],[-7.8,-.6,_W,'doc'],[-1.4,-4.8,_N,'doc'],[1.4,-4.8,_N,'doc'],[7.8,-2.8,_E,'doc'],[7.8,-.6,_E,'doc'],[-1.7,6.6,_W],[4.8,6.2,_S],[-6,5.6,_E,'doc']]};
const DOOR={0:[-8.5,5.4],7:[0,11.4]},HD={7:[0,18.6,0],8:[36,18.4,4.6],6:[72,18.4,5.2],2:[144,18.4,4.8],3:[216,18.4,5],1:[252,18.4,5],9:[288,18.4,5],0:[324,18.4,5.2]};
const hubDoor=q=>{if(q==='pier')return[0,19.5];const[a,r,d]=HD[q],A=a*PI/180,R=q===7?17.4:r-d/2-1.1;return[Math.sin(A)*R,-Math.cos(A)*R]};
const SAY={5:['Đi leo núi hông?','Hôm nay học gì ta','Đợi mình xíu nha','Vô phòng học chung hông?','Mới ôn từ xong nè','Đảo đẹp ghê á','Lát mình qua thư viện','Ủa đi hướng nào ta','Khoẻ hông?','Đi ăn phở hông haha'],0:['Bài này khó nha','Tập trung nào','Còn 1 câu nữa thôi','Xong rồi!','Ai làm bài tuần này chưa?','Buồn ngủ quá trời'],7:['Tuần này nhiều bài ghê','Sắp xong rồi','Leo tiếp thôi','Mệt mà vui','Được 7 câu nè'],8:['Section 3 nhanh quá','Sai có 2 câu thôi','Nghe lại lần nữa','Matching headings khó ghê','Ok hiểu rồi'],6:['Từ này quên hoài','Commute là gì ta','Nhớ rồi!','Còn 5 từ nữa','Ôn mỗi ngày một ít'],9:['Có file hay nè','Đọc cái này trước','Lưu lại đã','Để coi thử'],1:['Đói bụng ghê','Phở ngon quá','Nấu món gì đây','Simmer là hầm nhỏ lửa'],2:['Bộ này xinh nè','Đủ XP chưa ta','Để dành thêm chút'],3:['Phim này vui nè','Lồng tiếng thử hông?','Haha buồn cười quá']};
const RE={wave:['Hi!','Chào nha!','Hello!','Ê chào!','Hi hi'],five:['High five!','Yeah!','Cố lên nha!'],go:['Ok đi!','Đi chứ!','Chờ mình xíu nha','Ok, lát mình qua'],ask:['Mình đang ôn từ nè','Vẫn đang ráng nè','Ổn á, còn bạn?','Hơi mệt mà vui','Cũng tàm tạm haha']};

window.C3D_PALS=K=>{const live=new Map(),PL=new Map();let nv=null,nvR=-1,spawnT=0,scan=0,cand=[];const max=()=>W().lite()?4:K.mob?7:12;
  /* ---- lưới đường đi: ô nào đứng được thì đi được, đo bằng chính luật va chạm của phòng ---- */
  function grid(){const r=K.rm;if(nvR===r)return nv;nvR=r;PL.clear();const o=r===5,c=r===7,x0=o?-22.5:c?-9.5:-9.6,x1=-x0,z0=o?-19:c?-57:-6.5,z1=o?20:c?13:8.6,s=o||c?.5:.4,w=Math.round((x1-x0)/s)+1,h=Math.round((z1-z0)/s)+1,f=new Uint8Array(w*h),p={};
    for(let j=0;j<h;j++)for(let i=0;i<w;i++){p.x=x0+i*s;p.z=z0+j*s;const x=p.x,z=p.z;K.walk(p);f[j*w+i]=Math.hypot(p.x-x,p.z-z)<.04?1:0}
    const at=(x,z)=>{const i=Math.round((x-x0)/s),j=Math.round((z-z0)/s);return i<0||j<0||i>=w||j>=h?-1:j*w+i},P=n=>[x0+n%w*s,z0+(n/w|0)*s];
    const free=(x,z)=>{const n=at(x,z);if(n>=0&&f[n])return n;let b=-1,bd=9;for(let j=0;j<h;j++)for(let i=0;i<w;i++){if(!f[j*w+i])continue;const d=Math.hypot(x0+i*s-x,z0+j*s-z);if(d<bd){bd=d;b=j*w+i}}return b};
    const see=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),m=Math.ceil(L/.2);for(let i=1;i<m;i++){const n=at(a[0]+(b[0]-a[0])*i/m,a[1]+(b[1]-a[1])*i/m);if(n<0||!f[n])return false}return true};
    const G=new Float32Array(w*h),C=new Int32Array(w*h),mem=new Map();
    function path(a,b){const A=free(...a),B=free(...b);if(A<0||B<0)return[a,b];const key=A*1e6+B;let r=mem.get(key);if(r)return r;G.fill(1e9);C.fill(-1);const hp=[],bz=B/w|0,bx=B%w,hh=n=>{const dx=Math.abs(n%w-bx),dz=Math.abs((n/w|0)-bz);return dx+dz-.586*Math.min(dx,dz)};
      const up=(n,k)=>{let i=hp.length;hp.push([k,n]);while(i){const q=(i-1)>>1;if(hp[q][0]<=k)break;[hp[i],hp[q]]=[hp[q],hp[i]];i=q}},pop=()=>{const t=hp[0],l=hp.pop();if(hp.length){hp[0]=l;let i=0;for(;;){let m=i,a=2*i+1;if(a<hp.length&&hp[a][0]<hp[m][0])m=a;if(a+1<hp.length&&hp[a+1][0]<hp[m][0])m=a+1;if(m===i)break;[hp[i],hp[m]]=[hp[m],hp[i]];i=m}}return t};
      G[A]=0;up(A,hh(A));let ok=0;while(hp.length){const[k,n]=pop();if(n===B){ok=1;break}if(k>G[n]+hh(n)+1e-3)continue;const i=n%w,j=n/w|0;for(let dz=-1;dz<2;dz++)for(let dx=-1;dx<2;dx++){if(!dx&&!dz)continue;const I=i+dx,J=j+dz;if(I<0||J<0||I>=w||J>=h)continue;const m=J*w+I;if(!f[m]||dx&&dz&&(!f[j*w+I]||!f[J*w+i]))continue;const g=G[n]+(dx&&dz?1.414:1);if(g<G[m]-1e-4){G[m]=g;C[m]=n;up(m,g+hh(m))}}}
      if(!ok)r=[P(A)];else{const q=[];for(let n=B;n>=0;n=C[n])q.push(P(n));q.reverse();r=[q[0]];let i=0;while(i<q.length-1){let j=Math.min(q.length-1,i+40);while(j>i+1&&!see(q[i],q[j]))j--;r.push(q[j]);i=j}}
      r.ok=ok;r.L=[0];for(let i=1;i<r.length;i++)r.L.push(r.L[i-1]+Math.hypot(r[i][0]-r[i-1][0],r[i][1]-r[i-1][1]));r.len=r.L[r.length-1];mem.set(key,r);return r}
    return nv={path,free,P,f,w,h}}
  const spots=r=>{if(r===5){const L=[];for(let i=0;i<14;i++){const a=i/14*PI*2+.2,q=6.4+(i%3)*2.6;L.push([Math.sin(a)*q,-Math.cos(a)*q,Math.atan2(-Math.sin(a),Math.cos(a))+(i%2?PI:.6)])}return L}
    if(r===7){const n=Math.max(1,Math.min(12,W().cur())),L=[];for(let w=n;w>0&&w>n-3;w--){const s=w%2?-1:1,x=s*6.2,z=1.6-(w-1)*4.9;L.push([x-s*1.5,z+1.1,PI-s*.5,'wk'],[x-s*.4,z+1.7,_N,'rd'],[x+s*.9,z+1.3,_N,'ls'],[x-s*1.9,z-.2,s*PI/2,'wr'])}return L}
    if(r===0){const L=K.SE.map((s,i)=>({s,i})).filter(q=>q.s.k!=='sleigh').map(({s,i})=>s.k==='desk'?[s.x+(s.x>6?-1:1)*.98,s.z,s.ry,'st',i]:[s.x-Math.sin(s.ry)*.75,s.z-Math.cos(s.ry)*.75,s.ry,'st',i]);return L.concat([[-7.2,-.4,_W],[-1.5,-4.3,_N],[1.6,6.6,_N]])}return SP[r]||[]};
  /* kế hoạch trong một lần ghé: đi tới chỗ nào, đứng bao lâu, lúc nào quay ra cửa cho kịp giờ */
  function plan(b,s){const key=b.i+'_'+s.a;let p=PL.get(key);if(p)return p;const g=grid(),r=rng(b.i,Math.round(s.a),3),A=s.rm===5?hubDoor(s.from):DOOR[s.rm]||[0,7.7],Z=s.rm===5?hubDoor(s.to):A,L=spots(s.rm),v=b.sp;p=[];let t=s.a,at=A,last=-1;
    for(let n=0;n<16;n++){let q=r()*L.length|0;if(s.rm===0&&r()<.6)q=r()*16|0;if(q===last)q=(q+1)%L.length;last=q;const S=L[q],o=S[4]!=null?0:(b.i%3-1)*.62,to=[S[0]+Math.cos(S[2])*o,S[1]-Math.sin(S[2])*o],w=g.path(at,to),e=w[w.length-1],bk=g.path(e,Z),d=S[4]!=null?110+r()*260:s.rm===5?10+r()*34:26+r()*80,lim=s.b-bk.len/v;
      if(!w.ok||t+w.len/v>lim-4){if(n<15&&!p.length)continue;break}const a=t+w.len/v,x=Math.min(lim,a+d);p.push({t,a,b:x,w,ry:S[2]+(r()-.5)*.3,d:S[3]||'',seat:S[4]});at=e;t=x}
    const w=g.path(at,Z),z=s.b-w.len/v;if(p.length)p[p.length-1].b=Math.max(p[p.length-1].a,z);p.push({t:Math.max(t,z),a:s.b,b:s.b,w,ry:0,d:''});PL.set(key,p);return p}
  function pos(p,t,v,out){let g=p[p.length-1];for(const q of p)if(t<q.b){g=q;break}out.g=g;if(t<g.a){const w=g.w,l=Math.max(0,(t-g.t)*v);let i=1;while(i<w.length-1&&w.L[i]<l)i++;const a=w[i-1],b=w[i]||a,k=w[i]?Math.min(1,(l-w.L[i-1])/((w.L[i]-w.L[i-1])||1)):0;out.x=a[0]+(b[0]-a[0])*k;out.z=a[1]+(b[1]-a[1])*k;out.ry=b===a?null:Math.atan2(b[0]-a[0],b[1]-a[1]);out.w=l<w.len?1:0}
    else{const e=g.w[g.w.length-1];out.x=e[0];out.z=e[1];out.ry=g.ry;out.w=0}return out}

  function gone(b){const a=live.get(b.i);if(a){K.kill(a);live.delete(b.i)}}
  function add(b){const look={skin:b.ou,hood:b.hc,pet:b.pet,...b.av};if(!K.SK.some(k=>k.id===look.skin))look.skin=2;const a=K.actor({name:b.name,look});a.peer=b.id;a.pal=b;a.rm=K.rm;a.lag=0;a.hold=0;a.o={};a.sl=a.sb=0;a.new=1;live.set(b.i,a);return a}
  const pick=L=>L[Math.random()*L.length|0];
  function step(dt){const t=now(),r=K.rm;if(r===4||r===10||r===11||!K.ready){if(live.size)clear();return}
    if((scan-=dt)<0){scan=.7;names((K.A.players()||[]).map(p=>p.name));names([...K.peers.values()].map(p=>p.name));names([K.me.name]);cand=ALL.filter(b=>{if(!ok(b))return false;const s=seg(b,t);return s&&s.rm===r}).slice(0,max());for(const[i,a]of live)if(!cand.includes(a.pal)&&(a.lag<=0||!ok(a.pal)||a.rm!==r))gone(a.pal)}
    if((spawnT-=dt)<0){const b=cand.find(b=>!live.has(b.i));if(b){add(b);spawnT=.12}}
    const seats=new Set();
    for(const[i,a]of live){const b=a.pal;if(a.hold>0){a.hold-=dt;a.lag+=dt}else if(a.lag>0)a.lag=Math.max(0,a.lag-dt*.3);const T=t-a.lag,s=seg(b,T);if(!s||s.rm!==r){gone(b);continue}
      const o=pos(plan(b,s),T,b.sp,a.o),g=o.g,idle=!o.w&&T>=g.a;let q=null;if(idle&&g.seat!=null&&!K.taken(g.seat)&&!seats.has(g.seat)&&!(K.seat&&K.seat.i===g.seat)){q=K.SE[g.seat];seats.add(g.seat)}
      a.seat=q?g.seat:-1;if(q){a.sit=true;a.x=q.x;a.z=q.z;a.ry=q.ry;a.y=q.y||0;a.vy=0;a.walk=0;a.g=0}else{if(a.sit){a.sit=false;a.y=0}a.x=o.x;a.z=o.z;const mv=o.w&&a.hold<=0;a.walk+=((mv?1:0)-a.walk)*Math.min(1,dt*9);
        let f=o.ry;if(a.look2&&(a.look2.t-=dt)>0&&!mv)f=Math.atan2(a.look2.a.x-a.x,a.look2.a.z-a.z);else if(idle&&!g.d){const n=nearest(a,2.3);if(n)f=Math.atan2(n.x-a.x,n.z-a.z)}if(f!=null){let e=f-a.ry;e=Math.atan2(Math.sin(e),Math.cos(e));a.ry+=a.new?e:e*Math.min(1,dt*(mv?9:5))}
        if(a.vy||a.y>0){a.y+=a.vy*dt;a.vy-=12.5*dt;if(a.y<=0){a.y=0;a.vy=0}}a.g=K.ground(a,dt)}
      a.new=0;a.do=idle&&a.hold<=0&&(g.seat==null||q)?g.d:'';acts(a,b,T,idle);const lab=K.DO[a.do]||'',nm=b.name+(own()?' · bạn máy':'');if(a.lab!==nm+lab){a.lab=nm+lab;a.tag.replaceChildren(document.createTextNode(nm));if(lab){const e=document.createElement('i');e.textContent=lab;a.tag.append(e)}}}}
  function nearest(a,R){let b=null,d=R;for(const p of[K.me,...K.peers.values(),...live.values()]){if(p===a||(p.rm|0)!==K.rm||p.off)continue;const q=Math.hypot(p.x-a.x,p.z-a.z);if(q<d){d=q;b=p}}return b}
  /* cử chỉ và câu nói vu vơ: thưa, và tính theo đồng hồ nên máy nào cũng thấy như nhau */
  function acts(a,b,t,idle){const n=Math.floor(t/8+b.i*.37);if(n!==a.sl){const first=!a.sl;a.sl=n;if(!first&&a.hold<=0){const x=H(b.i,n,51);if(a.sit){if(x<.05){a.act='hand';a.actT=2.2}}else if(x<.045){if(a.y===0){a.vy=4.3;a.y=.01}}else if(idle&&!a.do){if(x<.12){a.act='wave';a.actT=2}else if(x<.19){a.act='dance';a.actT=4;a.joyT=4}else if(x<.21)K.shine(a)}else if(idle&&x<.09){a.act='clap';a.actT=1.6;a.joyT=1.8}}}
    const m=Math.floor(t/24+b.i*.61);if(m!==a.sb){const first=!a.sb;a.sb=m;if(!first&&H(b.i,m,52)<.17){const L=SAY[K.rm]||SAY[5];K.say(a,L[H(b.i,m,53)*L.length|0],1)}}}
  /* ai đó vẫy, nhảy, đập tay: bạn ở gần đáp lại sau một nhịp như người thật */
  function reply(a,k,who,ms){setTimeout(()=>{if(!live.has(a.pal.i)||a.c==null)return;a.look2={a:who,t:4};if(k==='five'){a.act='five';a.actT=1.6;a.joyT=2}else if(k==='dance'){a.act='dance';a.actT=4;a.joyT=4}else{a.act='wave';a.actT=2.2}if(k!=='dance'&&Math.random()<.7)K.say(a,pick(RE[k==='five'?'five':'wave']),1)},ms||500+Math.random()*900)}
  function heard(k,who,to){if(to){const a=[...live.values()].find(a=>a.peer===to);if(a&&(k==='wave'||k==='five'))reply(a,k,who,450);return}if(k!=='wave'&&k!=='dance')return;const L=[...live.values()].filter(a=>!a.sit&&Math.hypot(a.x-who.x,a.z-who.z)<4.6).sort((a,b)=>Math.hypot(a.x-who.x,a.z-who.z)-Math.hypot(b.x-who.x,b.z-who.z));L.slice(0,k==='dance'?2:1).forEach(a=>{a.hold=Math.max(a.hold,k==='dance'?4.5:2.6);reply(a,k,who)})}
  function meet(a){const me=K.me,b=a.pal;me.ry=Math.atan2(a.x-me.x,a.z-me.z);a.hold=40;a.look2={a:me,t:40};const end=()=>{a.hold=Math.min(a.hold,2.4);a.look2={a:me,t:2.6}},say=(L,d=700)=>setTimeout(()=>live.has(b.i)&&K.say(a,pick(L),1),d);
    const done=()=>{K.endTalk();end()};K.talk({who:b.name,en:'Say something to '+b.name+'!',vi:'Bạn đồng hành trong game.',o:[{t:'Vẫy chào',f(){me.act='wave';me.actT=2.4;K.say(me,'Hi, '+b.name+'!',1);K.event('wave',b.id);done()}},{t:'Đập tay',f(){me.act='five';me.actT=1.6;me.joyT=1.6;K.event('five',b.id);K.fiveFx(a);done()}},{t:'Hỏi thăm',f(){K.say(me,'Học tới đâu rồi?',1);say(RE.ask,1100);done()}},{t:'Rủ cùng tự học',f(){K.say(me,"Let's study together!",1);say(RE.go,1000);done()}}]});a.free=end}
  function clear(){for(const a of[...live.values()])gone(a.pal);nvR=-1;PL.clear();spawnT=0;scan=0}
  return{step,heard,meet,clear,near(t){for(const a of live.values())if((a.rm|0)===K.rm&&(!a.sit||K.rm))t(a.x,a.z,1.25,'Tương tác với '+a.pal.name,()=>meet(a));else if((a.rm|0)===K.rm)t(a.x,a.z,1.1,'Tương tác với '+a.pal.name,()=>meet(a))},
    shut(){for(const a of live.values())if(a.hold>3)a.hold=2},seat:i=>[...live.values()].some(a=>a.seat===i),get size(){return live.size},live,
    /* số bạn máy ở từng nơi, cho bản đồ */
    count(){const t=now(),c={};for(const b of ALL)if(ok(b)){const s=seg(b,t);if(s)c[s.rm]=(c[s.rm]||0)+1}return c},dbg:{grid,plan,seg,pos,spots}}};
window.I8_PALS={all:ALL,mix,face,get:id=>{const b=ALL.find(b=>b.id===id);return b&&face(b)},seg,on,trip,now};
})();
