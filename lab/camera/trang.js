/* Trang camera: chữ trên màn hình, bụi sáng, ba chiêu tay, nghe giọng nói, các bảng chọn */
{
const {D,ing,thems,vb,hieuVi,nhatTu,cauMau,cauThay}=HIEU,$=i=>document.getElementById(i),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem('cam-'+k))??d}catch(e){return d}},put=(k,v)=>{try{localStorage.setItem('cam-'+k,JSON.stringify(v))}catch(e){}};
let cd=get('cd','qk'),anh=get('anh',0),am=get('am',1),coTay=get('coTay',1),L=[],TU=[],chinh=null,demo=true,soId=0;

/* ===== Mỗi từ chuyển động theo nghĩa ===== */
const KIEU={};for(const[k,t]of Object.entries({ngu:'sleep bed relax lie tired night sofa stay lamp peaceful',chay:'run go drive ride car bus train motorbike bicycle travel hurry leave horse taxi kick cycling fast food',nhay:'jump dance rabbit frog monkey football basketball volleyball party exciting play dancing kangaroo',roi:'fall leaf drop snow rain storm',bay:'fly bird kite butterfly plane cloud wind blow wish dream bee spaceship pilot planet',vo:'break cut fight broken share mistake',lon:'grow plant tall build elephant mountain climb tree wake strong population',lac:'shake hit ring angry noisy hate push scared stress traffic lights',song:'swim sea fish water wash beach swimming fishing drink river music sing listen singing ship duck milk tea coffee island',viet:'write draw paint read learn study pen pencil teach notebook homework book ruler painting artist letter message email',mo:'open give smile window door show start begin gift bring send arrive',dong:'close stop finish keep hold save',an:'hide lose forget steal quiet shy mouse look for find',lanh:'freeze cold winter sick fever flu ice',nong:'hot cook fire summer bake sun kitchen candle cooking desert',sang:'shine win star moon fireworks celebrate winner lantern delicious beautiful light famous electricity gold think know understand remember idea',xoay:'turn change wheel clock camp try fix choose',khoc:'cry sad hurt die medicine headache worried',cuoi:'laugh funny happy joke comedy',an2:'eat bite apple banana bread cake rice noodles chicken breakfast egg popcorn feed meat',tim:'love heart marry like family mother father baby friend meet help',nem:'throw catch ball badminton tennis'}))for(const w of t.split(' '))KIEU[w]=k;KIEU['look for']='an';KIEU['fast food']='an2';
const goc=m=>m.k==='v'?m.v[0]:m.k==='n'?m.n[0]:m.x;

/* ===== Bụi sáng ===== */
const cv=$('bui'),cx=cv.getContext('2d'),B=[];let cw=1,ch=1,tay={x:0,y:0,co:false,tt:''},luc=0,it=matchMedia('(prefers-reduced-motion:reduce)').matches;
const co=()=>{const r=Math.min(devicePixelRatio||1,1.5);cw=innerWidth;ch=innerHeight;cv.width=cw*r;cv.height=ch*r;cx.setTransform(r,0,0,r,0,0)};co();
/* một hạt bụi vẽ sẵn, dùng lại cho nhẹ máy */
const hat=document.createElement('canvas');hat.width=hat.height=32;{const h=hat.getContext('2d'),g=h.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'#fffbe9');g.addColorStop(.25,'#ffe3ab');g.addColorStop(1,'#ffcf8700');h.fillStyle=g;h.fillRect(0,0,32,32)}
const bui=(x,y,n,v=1,xa=0)=>{if(it)return;for(let i=0;i<n&&B.length<420;i++){const a=Math.random()*6.283,s=Math.random()*v;B.push({x:x+Math.cos(a)*xa*Math.random(),y:y+Math.sin(a)*xa*Math.random(),a:Math.cos(a)*s,b:Math.sin(a)*s-.12,r:2+Math.random()*5,t:1,g:.006+Math.random()*.013})}};
const troi=Array.from({length:26},()=>({x:Math.random(),y:Math.random(),r:2+Math.random()*4,p:Math.random()*6}));
let truoc=0;function ve(t){requestAnimationFrame(ve);if(t-truoc<15||document.hidden)return;const dt=Math.min(3,(t-truoc)/16.7);truoc=t;cx.clearRect(0,0,cw,ch);if(!it)for(const p of troi){const y=((p.y-t*.0000085*p.r)%1+1)%1;cx.globalAlpha=.16+.16*Math.sin(t*.0009+p.p);cx.drawImage(hat,(p.x*cw+Math.sin(t*.0002+p.p)*30)-p.r*2,y*ch-p.r*2,p.r*4,p.r*4)}
  for(let i=B.length-1;i>=0;i--){const p=B[i];if(luc>0&&tay.co){const dx=tay.x-p.x,dy=tay.y-p.y,d=Math.hypot(dx,dy)+30;p.a+=dx/d*luc*.9*dt;p.b+=dy/d*luc*.9*dt;p.a*=.93;p.b*=.93}p.x+=p.a*dt;p.y+=p.b*dt;p.b-=.004*dt;p.a*=.992;p.t-=p.g*dt;if(p.t<=0){B[i]=B.at(-1);B.pop();continue}cx.globalAlpha=Math.min(1,p.t*1.3)*.9;const r=p.r*(1+(1-p.t));cx.drawImage(hat,p.x-r*2,p.y-r*2,r*4,r*4)}
  if(tay.co&&!it){const r=tay.tt==='nam'?34+luc*40:tay.tt==='chum'?20:14;cx.globalAlpha=tay.tt==='nam'?.75:.4;cx.drawImage(hat,tay.x-r,tay.y-r,r*2,r*2)}cx.globalAlpha=1}
requestAnimationFrame(ve);

/* ===== Tiếng chuông nhỏ, năm nốt nên bấm sao cũng êm ===== */
let ac=null;const NOT=[523.25,587.33,659.25,783.99,880,1046.5];
function chuong(...N){if(!am)return;try{ac=ac||new(window.AudioContext||webkitAudioContext);if(ac.state==='suspended')ac.resume();N.forEach((n,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.09;o.type='sine';o.frequency.value=NOT[n%6]*(n>5?2:1);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.05,t+.02);g.gain.exponentialRampToValueAtTime(.0004,t+1.3);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+1.4)})}catch(e){}}

/* ===== Chữ trên màn hình ===== */
const hep=()=>innerWidth<=760,CHO=[[.62,.07],[.36,.06],[.07,.07],[.84,.24],[.83,.46]];
const cho=(m,x,y)=>{m.e.style.setProperty('--x',x+'px');m.e.style.setProperty('--y',y+'px');m.x=x;m.y=y};
/* tách chữ thành từng con chữ; n là số con đầu giữ nguyên (không cần nhấn) */
function chu(o,t,giu=t.length,cu=false){o.textContent='';const N=[...t];o.style.setProperty('--g',(N.length-1)/2);N.forEach((c,i)=>{const s=el('span','k'+(i>=giu?' n':''),c);s.style.setProperty('--i',cu?Math.max(0,i-giu):i);if(cu&&i<giu)s.style.animation='none';o.append(s)})}
const lo=m=>{const t=m.den||hien(m);m.e.classList.toggle('dai',t.length>11)};
function hien(m){return m.k==='v'?(m.c?m.c[0]:m.v[0]):goc(m)}
/* dạng cần dạy theo chủ đề: mảng các bước */
function buoc(m){if(m.k!=='v'||cd==='tv')return[];const v=m.v,r=m.c?' '+m.c[0].split(' ').slice(1).join(' '):'',q=x=>m.c?x.split(' ')[0]+r:x;return cd==='qk'?[q(v[1])]:cd==='ba'?[q(v[1]),q(v[2])]:cd==='ing'?[q(ing(v[0]))]:[q(thems(v[0]))]}
function giuaCho(m){const w=innerWidth,h=innerHeight,r=m.e.offsetWidth,c=m.e.offsetHeight,phai=document.body.classList.contains('phai');cho(m,hep()?w*.06:phai?Math.max(w*.04,w*.95-r):w*.05,hep()?h*.12:Math.max(h*.16,Math.min(h*.47-c/2,h-c-150)))}
function xepNho(){const N=TU.filter(m=>m!==chinh&&!m.tay);while(N.length>(hep()?0:5)){const m=N.shift();bo(m)}N.reverse().forEach((m,i)=>{const[a,b]=CHO[i],phai=document.body.classList.contains('phai');m.e.classList.add('nho');cho(m,innerWidth*(phai?Math.max(.03,.86-a):a),innerHeight*b)})}
function bo(m){TU=TU.filter(x=>x!==m);if(chinh===m)chinh=null;m.e.classList.add('di');cho(m,m.x,m.y-innerHeight*.14);setTimeout(()=>m.e.remove(),1000)}
function them(m){
  if(demo&&!m.demo){demo=false;TU.slice().forEach(bo)}
  const cu=TU.find(x=>x.id===m.id&&(x.c&&x.c[0])===(m.c&&m.c[0]));if(cu&&cu===chinh&&!m.i){if(m.cau)cu.cau=m.cau;return cu}if(cu){TU=TU.filter(x=>x!==cu);if(chinh===cu)chinh=null;cu.e.remove()}
  const e=el('article','tu');m.e=e;m.b=0;m.no=++soId;m.luc=Date.now();const g=el('div','goc'),t=el('div','to'),n=el('div','ng'),c=el('div','cau');c.hidden=true;e.append(g,t,c,n);$('tus').append(e);
  chu(t,hien(m));lo(m);e.classList.add(KIEU[goc(m)]||'suong');n.textContent=m.k==='v'?(m.c?m.c[2]:m.v[3]):m.k==='n'?m.n[2]:'';if(m.k==='n'&&m.n[1])n.append(el('i','','/'+m.n[1].replace(/\//g,'')+'/'));n.style.animation='khe 1.6s .7s both';
  TU.push(m);chinh=m;const w=innerWidth;e.style.transition='none';giuaCho(m);e.offsetWidth;e.style.transition='';keo(m);xepNho();
  if(!m.demo){chuong(soId%5,(soId+2)%5);if(m.k==='v'){L=L.filter(x=>x!==m.v[0]);L.unshift(m.v[0])}else if(m.k==='n'){L=L.filter(x=>x!==m.n[0]);L.unshift(m.n[0])}L.length=Math.min(L.length,80);$('dem').textContent=L.length}
  setTimeout(()=>m.e.isConnected&&bui(m.x+m.e.offsetWidth/2,m.y+m.e.offsetHeight*.4,26,1.1,m.e.offsetWidth*.4),260);return m
}
function len(m){if(chinh===m)return;chinh=m;m.tay=false;m.e.classList.remove('nho');giuaCho(m);xepNho();chuong(3)}
/* đổi sleep thành slept: phần giống đứng yên, phần khác tan đi rồi hiện chữ mới */
function doi(m,moi){const t=m.e.querySelector('.to'),cu=m.den||hien(m);let g=0;while(g<cu.length&&g<moi.length&&cu[g]===moi[g])g++;m.den=moi;
  const K=[...t.children].slice(g),G=t.getBoundingClientRect();const bong=K.map(k=>{const r=k.getBoundingClientRect(),s=k.cloneNode(true);s.className='k ra';s.style.left=(r.left-G.left)+'px';s.style.top=(r.top-G.top)+'px';return s});
  m.e.className='tu suong'+(moi.length>11?' dai':'');chu(t,moi,g===moi.length?0:g,true);t.style.position='relative';t.append(...bong);setTimeout(()=>bong.forEach(b=>b.remove()),1100);
  const go=m.e.querySelector('.goc');go.textContent=cd==='ba'&&m.b===2?hien(m)+', '+buoc(m)[0]:hien(m);go.style.animation='khe 1s both';
  const r=t.getBoundingClientRect();bui(r.left+r.width*.7,r.top+r.height/2,46,2.4,r.width*.25)}
function raCau(m,C){const o=m.e.querySelector('.cau'),t=m.e.querySelector('.to'),n=m.e.querySelector('.ng'),g=m.e.querySelector('.goc');o.textContent='';const W=C.t.split(' '),N=C.n.toLowerCase().split(' ');let da=false;
  W.forEach((x,i)=>{const s=el('span',!da&&N.every((z,q)=>(W[i+q]||'').toLowerCase().replace(/[.,!?]/g,'').startsWith(z))?(da=true,'n'):'',x+(i<W.length-1?' ':''));s.style.setProperty('--i',i);o.append(s,document.createTextNode('\u200b'))});
  g.style.display='none';t.style.display='none';o.hidden=false;m.e.className='tu suong';n.textContent=C.vi;n.style.animation='none';n.offsetWidth;n.style.animation='khe 1.2s '+(W.length*.13+.5)+'s both';if(chinh===m)giuaCho(m);const r=o.getBoundingClientRect();bui(r.left+r.width/2,r.top+r.height/2,90,2.6,r.width*.4)}
/* một chiêu: câu tiếng Việt vừa nói hiện từ tiếng Anh, rồi đổi dạng, rồi ra câu */
let viCho=null;
function chieu(x,y){
  /* từ đang dạy dở được ưu tiên; câu tiếng Việt chen vào chỉ khi từ kia đã xong, hoặc Thầy vừa nói một câu ngắn có cả cụm */
  if(viCho&&(!chinh||chinh.b>buoc(chinh).length||viCho.ro&&Date.now()-viCho.luc0<8000)){const m=viCho;viCho=null;$('noi').querySelectorAll('u').forEach(u=>u.replaceWith(u.textContent));them(m);if(x!=null)bui(x,y,60,4);return'tu'}
  const m=chinh;if(!m){if(x!=null)bui(x,y,50,4);return''}if(x!=null)bui(x,y,70,5);
  const S=buoc(m);if(m.b<S.length){m.b++;doi(m,S[m.b-1]);chuong(m.b,m.b+2);return'dang'}
  if(m.b===S.length){m.b++;const C=cauThay(m,cd)||cauMau(m,cd);if(C){raCau(m,C);chuong(0,2,4,5);return'cau'}}
  chinh=null;m.e.classList.add('nho');m.e.querySelector('.to').style.display='';xepNho();return'cat'}
function quet(h=1){TU.slice().forEach((m,i)=>{TU=TU.filter(x=>x!==m);const r=m.e.getBoundingClientRect();bui(r.left+r.width/2,r.top+r.height/2,24,2.5,r.width/2);m.e.style.transitionDelay=i*.05+'s';m.e.classList.add('di');cho(m,m.x+h*innerWidth*.6,m.y-60);setTimeout(()=>m.e.remove(),1300)});chinh=null;viCho=null;chuong(4,2,0)}
/* kéo từ bằng chuột, chụm vào từ nhỏ thì lớn lại */
function keo(m){let p=null;m.e.onpointerdown=e=>{p=[e.clientX-m.x,e.clientY-m.y,0];m.e.setPointerCapture(e.pointerId);m.e.classList.add('nhac')};m.e.onpointermove=e=>{if(!p)return;p[2]+=Math.abs(e.movementX)+Math.abs(e.movementY);cho(m,e.clientX-p[0],e.clientY-p[1])};m.e.onpointerup=m.e.onpointercancel=()=>{if(!p)return;const d=p[2];p=null;m.e.classList.remove('nhac');if(d<8&&m!==chinh)len(m);else if(d>=8)m.tay=true}}

/* ===== Lời nói ===== */
let tat=0;function loi(t,r,vi){const p=$('noi');p.textContent='';p.style.opacity=1;const w=r.w,E=r.E,a=Math.max(0,w.length-22);if(vi&&vi.i!=null){const s=t.toLowerCase().normalize('NFC'),i=s.lastIndexOf(vi.tk);if(i>=0){p.append(t.slice(Math.max(0,i-90),i),el('u','',t.slice(i,i+vi.tk.length)),t.slice(i+vi.tk.length));clearTimeout(tat);tat=setTimeout(()=>p.style.opacity=0,9000);return}}
  for(let i=a;i<w.length;i++)p.append(E[i]&&!anh?el('b','',w[i]):w[i],' ');clearTimeout(tat);tat=setTimeout(()=>p.style.opacity=0,9000)}
const LEN=/(úm|um|ùm|uốn|ốm)\s?ba\s?la|biến hình|hô biến/g,XOA=/xóa hết|xoá hết|quét sạch|clear all/g;
let ra=new Map; /* đoạn thứ mấy đã hiện những từ nào, để câu nhận dạng dở không hiện lặp */
function nhan(t,doan=-1,het=true){t=t.trim();if(!t)return[];const q=doan<0?{n:{},l:0,x:0}:ra.get(doan)||(ra.set(doan,{n:{},l:0,x:0}),ra.get(doan)),s=t.toLowerCase().normalize('NFC');
  const r=nhatTu(t.replace(/(úm|um)\s?ba\s?la/gi,' '),!!anh,het),dem={},moi=[];
  for(const m of r.M){dem[m.id]=(dem[m.id]||0)+1;
    /* Thầy hay học sinh đọc đúng dạng cần dạy thì chữ tự đổi */
    if(chinh&&chinh.id===m.id&&m.k==='v'&&!chinh.demo&&m.dang!==m.v[0]){const S=buoc(chinh),i=S.findIndex((z,j)=>z.split(' ')[0]===m.dang&&j>=chinh.b);if(i>=0){while(chinh.b<=i)chieu();q.n[m.id]=dem[m.id];continue}}
    if(chinh&&chinh.id===m.id)chinh.cau=m.cau;
    if(dem[m.id]>(q.n[m.id]||0)){q.n[m.id]=dem[m.id];const c=chinh;if(c&&c.k==='v'&&c.id===m.id&&!c.demo&&m.c&&!c.c&&Date.now()-c.luc<4000){TU=TU.filter(x=>x!==c);c.e.remove();chinh=null}viCho=null;moi.push(them({...m}))}
  }
  /* câu tiếng Việt: giữ sẵn từ tiếng Anh, chờ Thầy ra chiêu */
  let vi=null;if(!anh&&!r.M.length){const v=hieuVi(t);if(v.best){const c=v.best.c;vi={id:'v:'+v.best.v[0],k:'v',v:v.best.v,c,i:1};vi.tk=c?c[2]:(v.best.v[4].filter(k=>s.includes(k)).sort((a,b)=>b.length-a.length)[0]||v.best.v[3])}else if(v.N.length){const n=v.N[0];vi={id:'n:'+n[0],k:'n',n,i:1};vi.tk=n[2].split(', ').find(k=>s.includes(k))||n[2]}if(vi){vi.luc0=Date.now();vi.ro=vi.tk.includes(' ')&&r.w.length<=7;viCho=vi}}
  /* Thầy nói trọn câu: lấy động từ làm từ chính để ra chiêu thành đúng câu đó */
  if(het&&!demo){const d=TU.find(x=>x.k==='v'&&r.M.some(m=>m.id===x.id)&&cauThay(x,cd));if(d&&d!==chinh&&r.M.length>1)len(d)}
  loi(t,r,vi);
  const a=(s.match(LEN)||[]).length,b=(s.match(XOA)||[]).length;if(a>q.l){q.l=a;chieu(innerWidth/2,innerHeight*.45)}if(b>q.x){q.x=b;quet()}
  return moi}

/* ===== Nghe bằng micro ===== */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let rec=null,nghe=false,loiM=0;
const bao=t=>{$('bao').firstChild.textContent=t;$('bao').hidden=!t};
const nut=()=>{$('mic').classList.toggle('on',nghe);$('mic').lastElementChild.textContent=nghe?'Đang nghe':'Bắt đầu nghe'};
function batNghe(){
  if(!SR)return bao('Trình duyệt này không nghe được giọng nói. Thầy mở trang bằng Chrome trên máy tính, hoặc dùng nút Chọn từ.');
  rec=new SR;rec.lang=anh?'en-US':'vi-VN';rec.continuous=true;rec.interimResults=true;rec.maxAlternatives=anh?1:4;
  rec.onresult=e=>{loiM=0;for(let i=e.resultIndex;i<e.results.length;i++){const R=e.results[i];let t=R[0].transcript;
    /* máy nghe tiếng Việt đôi khi để từ tiếng Anh ở phương án sau: câu chốt mà chưa có từ nào thì xem thêm */
    if(R.isFinal&&!anh&&!nhatTu(t,false,true).M.length)for(let k=1;k<R.length;k++)if(nhatTu(R[k].transcript,false,true).M.some(m=>m.k!=='x')){t=R[k].transcript;break}
    nhan(t,i,R.isFinal)}};
  rec.onerror=e=>{if(/not-allowed/.test(e.error)){nghe=false;nut();bao('Chưa được phép dùng micro. Thầy chọn Cho phép khi được hỏi, trang tự tải lại thì bấm Bắt đầu nghe lần nữa. Nếu đang mở trong ứng dụng Claude, Thầy mở trang này bằng Chrome.')}else if(e.error==='audio-capture'){nghe=false;nut();bao('Không thấy micro nào. Thầy kiểm tra lại micro của máy.')}else if(e.error==='network'&&++loiM>3){nghe=false;nut();bao('Mạng chập chờn nên chưa nghe được. Thầy bấm lại sau ít giây, hoặc dùng nút Chọn từ.')}};
  rec.onstart=()=>{ra=new Map};rec.onend=()=>{if(nghe)setTimeout(()=>{if(nghe)try{rec.start()}catch(e){}},loiM?1200:80)};
  nghe=true;nut();thuc();try{rec.start()}catch(e){}
}
function tatNghe(){nghe=false;nut();try{rec&&rec.abort()}catch(e){}}
$('mic').onclick=()=>nghe?tatNghe():batNghe();

/* ===== Camera và bàn tay ===== */
let st=null,cam=null;
const TAYF={diem(x,y,t){tay.co=x!=null;if(tay.co){const d=Math.hypot(x-tay.x,y-tay.y);tay.x=x;tay.y=y;tay.tt=t;if(t==='mo'&&d>6)bui(x,y,2,.5,16);if(t!=='nam'&&luc){luc=0;chinh?.e.classList.remove('gom')}}else if(luc){luc=0;chinh?.e.classList.remove('gom')}},
  gom(x,y,l){if(!luc){const m=chinh;if(m){m.e.classList.add('gom');const r=m.e.getBoundingClientRect();bui(r.left+r.width/2,r.top+r.height/2,50,1.5,r.width/2)}bui(x,y,30,2,160)}luc=.25+l*.75;if(Math.random()<.5)bui(x,y,3,.5,190)},
  bung(x,y){luc=0;chinh?.e.classList.remove('gom');for(const p of B){const dx=p.x-x,dy=p.y-y,d=Math.hypot(dx,dy)+20;if(d<260){p.a+=dx/d*7;p.b+=dy/d*7}}chieu(x,y)},
  quet(h){quet(h)},
  chum(x,y,dau){if(dau){let g=1e9;cam=null;for(const m of TU){const r=m.e.getBoundingClientRect(),dx=Math.max(r.left-x,0,x-r.right),dy=Math.max(r.top-y,0,y-r.bottom),d=Math.hypot(dx,dy);if(d<g&&d<110){g=d;cam=m}}if(cam){if(cam!==chinh){len(cam)}cam.gx=x-cam.x;cam.gy=y-cam.y;cam.cho=cam.e.classList.contains('nho')?0:performance.now();chuong(5)}}else if(cam&&performance.now()-cam.cho>250){cam.e.classList.add('nhac');cho(cam,x-cam.gx,y-cam.gy);cam.tay=true}},
  nha(){if(cam){cam.e.classList.remove('nhac');cam=null}},
  hong(){bao('Máy này chưa nhìn được bàn tay. Thầy vẫn ra chiêu được bằng phím cách, nút Ra chiêu hoặc hô "úm ba la".')}};
async function batTay(){if(!coTay||!st)return;try{await TAY.bat($('v'),TAYF)}catch(e){console.warn('tay',e);TAYF.hong()}}
async function camera(){
  if(st){TAY.tat();st.getTracks().forEach(t=>t.stop());st=null;$('v').hidden=true;$('cam').textContent='Bật camera';$('cam').classList.remove('on');return}
  try{st=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:1280},height:{ideal:720}},audio:false});$('v').srcObject=st;$('v').hidden=false;$('cam').textContent='Tắt camera';$('cam').classList.add('on');bao('');batTay()}
  catch(e){bao(e&&e.name==='NotFoundError'?'Không thấy camera nào trên máy này.':'Chưa bật được camera. Thầy chọn Cho phép khi được hỏi, trang tự tải lại thì bấm lại lần nữa. Nếu đang mở trong ứng dụng Claude, Thầy mở trang này bằng Chrome.')}
}
$('cam').onclick=camera;$('baoX').onclick=()=>bao('');$('chieu').onclick=()=>{if(demo)return;chieu(innerWidth/2,innerHeight*.5)};

/* ===== Các bảng ===== */
$('cd').value=cd;$('cd').onchange=e=>{cd=e.target.value;put('cd',cd);if(chinh&&!demo){const m={...chinh,cau:null,den:null};bo(chinh);TU=TU.filter(x=>x.id!==m.id);them(m)}};
const vnn=()=>{$('nn').textContent=anh?'Nghe: chỉ tiếng Anh':'Nghe: Việt và Anh'};vnn();$('nn').onclick=()=>{anh=anh?0:1;put('anh',anh);vnn();if(nghe){tatNghe();setTimeout(batNghe,350)}};
const bat=(i,v)=>{$(i).classList.toggle('on',!!v);$(i).setAttribute('aria-pressed',!!v)};
document.body.classList.toggle('phai',get('ben',0)===1);$('ben').onclick=()=>{put('ben',document.body.classList.toggle('phai')?1:0);if(chinh)giuaCho(chinh);xepNho()};
bat('am',am);$('am').onclick=()=>{am=am?0:1;put('am',am);bat('am',am);chuong(0,2,4)};bat('nhinTay',coTay);$('nhinTay').onclick=()=>{coTay=coTay?0:1;put('coTay',coTay);bat('nhinTay',coTay);coTay?batTay():TAY.tat()};
$('full').onclick=()=>{document.querySelectorAll('.bang').forEach(b=>b.hidden=true);document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>bao('Trình duyệt chưa cho phóng to ở đây. Thầy nhấn F11.'))};
$('them').onclick=()=>$('bThem').hidden=false;
let yen=0;const thuc=()=>{document.body.classList.remove('an');clearTimeout(yen);yen=setTimeout(()=>{if((nghe||st)&&[...document.querySelectorAll('.bang')].every(b=>b.hidden))document.body.classList.add('an')},4000)};for(const k of['pointermove','pointerdown'])addEventListener(k,thuc);
const dong=()=>document.querySelectorAll('.bang').forEach(b=>b.hidden=true);document.querySelectorAll('.bang .d').forEach(b=>b.onclick=dong);
const o1=(a,b,f)=>{const e=el('button','o');e.type='button';e.append(el('b','',a),el('span','',b));e.onclick=f;return e};
function luoi(q=''){q=q.toLowerCase().trim();const g=$('bTay').querySelector('.luoi');g.textContent='';const f=(...x)=>!q||x.some(z=>z.toLowerCase().includes(q)),h=m=>()=>{dong();them(m)},M=[];
  D.V.forEach(v=>f(v[0],v[1],v[3])&&M.push([v[0],v[3],h({id:'v:'+v[0],k:'v',v})]));D.C.forEach(c=>f(c[0],c[2])&&M.push([c[0],c[2],h({id:'v:'+c[1],k:'v',v:vb.get(c[1]),c})]));D.W.forEach(n=>f(n[0],n[2])&&M.push([n[0],n[2],h({id:'n:'+n[0],k:'n',n})]));
  if(q)M.sort((a,b)=>(b[0].startsWith(q)-a[0].startsWith(q)));M.slice(0,q?90:600).forEach(m=>g.append(o1(...m)));if(!M.length)g.append(el('p','','Không có từ này trong danh sách. Nhấn Enter để đưa cả câu vừa gõ lên.'))}
$('tay').onclick=()=>{$('bTay').hidden=false;$('tim').value='';luoi();$('tim').focus()};$('tim').oninput=e=>luoi(e.target.value);$('tim').onkeydown=e=>{if(e.key==='Enter'&&e.target.value.trim()){nhan(e.target.value);dong()}};
function on(){const g=$('bOn').querySelector('.luoi');g.textContent='';if(!L.length)g.append(el('p','','Chưa có từ nào. Thầy nói vài từ rồi mở lại bảng này.'));L.forEach(k=>{const v=vb.get(k),n=v?null:D.W.find(w=>w[0]===k),a=el('em','an','Bấm xem'),da=v?(cd==='qk'?v[1]:cd==='ba'?v[1]+', '+v[2]:cd==='ing'?ing(k):cd==='s'?thems(k):v[3]):n[2],e=o1(k,v&&cd!=='tv'?v[3]:'',()=>{a.className='';a.textContent=da});e.append(a);g.append(e)})}
$('on').onclick=()=>{on();$('bOn').hidden=false};$('mo').onclick=()=>$('bOn').querySelectorAll('.o').forEach(e=>e.click());$('xoa').onclick=()=>{L=[];$('dem').textContent=0;on()};
addEventListener('keydown',e=>{if(e.key==='Escape')return dong();if(/INPUT|SELECT/.test(e.target.tagName)||[...document.querySelectorAll('.bang')].some(b=>!b.hidden))return;if([' ','ArrowRight','PageDown'].includes(e.key)){e.preventDefault();if(!demo)chieu(innerWidth/2,innerHeight*.5)}else if(['ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();quet(-1)}else if(e.key==='m')$('mic').click()});
addEventListener('resize',()=>{co();if(chinh)giuaCho(chinh);xepNho()});

/* ===== Mở trang: tự diễn vài từ cho thấy trang làm gì, Thầy nói là dừng ===== */
const DM=['sleep','jump','break','fly','swim','write'];let dm=0;const ngu=ms=>new Promise(r=>setTimeout(r,ms));
async function dien(){await document.fonts?.ready;while(demo){const v=vb.get(DM[dm++%DM.length]);$('noi').textContent='Thầy cứ nói lẫn tiếng Việt và tiếng Anh, ví dụ: động từ '+v[0]+' nghĩa là '+v[3];$('noi').style.opacity=1;const m=them({id:'v:'+v[0],k:'v',v,demo:true});for(const t of[3600,2600,4600]){await ngu(t);if(!demo||chinh!==m)return demo?dien():0;chieu(m.x+m.e.offsetWidth/2,m.y+m.e.offsetHeight/2)}await ngu(500)}}
dien();thuc();
window.CAMT={nhan,chieu,quet,them,TAYF,tt:()=>({chinh:chinh&&{t:chinh.den||hien(chinh),b:chinh.b,cau:chinh.e.querySelector('.cau').textContent.replace(/\u200b/g,''),ng:chinh.e.querySelector('.ng').textContent},n:TU.map(hien),vi:viCho&&hien(viCho),bui:B.length,tay})};
}
