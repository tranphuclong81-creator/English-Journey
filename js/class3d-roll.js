/* ================= Bảng "Học sinh đang ở đâu": chỉ máy của Thầy tải tệp này (js/class3d.js gọi khi A.me.owner) =================
   Vào web là bảng mở sẵn: em nào đang online, đang ở phòng nào, đang làm gì, cập nhật ngay khi em ấy đi chỗ khác. Bấm vào tên là Thầy tới đứng cạnh em, khác khu cũng tới được.
   Dữ liệu là K.folk trong class3d.js (trạng thái có mặt của phòng chung). Máy học sinh không tải, không thấy bảng này. */
window.C3D_ROLL=K=>{
const{A,el,wrap,folk}=K,KEY='c3d-roll';let open=true;try{open=localStorage.getItem(KEY)!=='0'}catch(e){}
const css=el('style');css.textContent=`
#roll{position:fixed;right:16px;top:80px;width:274px;z-index:2;background:var(--paper);border-radius:20px;box-shadow:0 5px 0 #2b244030;overflow:hidden;display:flex;flex-direction:column;max-height:calc(100vh - 262px);max-height:calc(100dvh - 262px)}
#roll>button{display:flex;align-items:center;gap:9px;width:100%;min-height:46px;padding:5px 12px 5px 14px;background:none;box-shadow:none;border-radius:0;text-align:left;font-size:17px;font-weight:800;line-height:1.15;flex:none}#roll>button:active{transform:none}#roll>button span{flex:1}#roll>button svg{width:20px;height:20px;flex:none;transition:transform .2s}#roll.o>button svg{transform:rotate(180deg)}
#roll u{width:12px;height:12px;border-radius:50%;background:#2ea866;flex:none}#roll.wait u{background:#e0862f}#roll.dead u{background:#c8322a}
#rl{overflow-y:auto;touch-action:pan-y;padding:0 6px 6px;display:grid;grid-auto-rows:max-content;gap:2px}#roll:not(.o) #rl{display:none}
#rl .p{display:grid;grid-template-columns:42px minmax(0,1fr) auto;align-items:center;gap:9px;width:100%;min-height:52px;padding:4px 8px 4px 5px;background:none;box-shadow:none;border-radius:15px;text-align:left;font-size:14px;line-height:1.2;font-weight:600;color:inherit}#rl .p:hover{background:#2b244010}#rl .p:active{transform:scale(.98)}
#rl .f{position:relative;width:42px;height:42px;border-radius:14px;background:#cfe9e4;overflow:hidden;display:block}#rl .f canvas{width:42px;height:42px;display:block}
#rl .p b{display:block;font-size:16.5px;font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#rl .p em{font-style:normal;display:block;color:#14695f;font-weight:700}#rl .p i{font-style:normal;color:#5d5673}#rl .p .g{color:#fff;background:var(--teal);border-radius:11px;padding:5px 10px;font-weight:800;font-size:13.5px}
#rl .aw .f{filter:grayscale(1);opacity:.7}#rl .aw em{color:#5d5673}#rl .nw{animation:rlN 2.4s ease-out}@keyframes rlN{from{background:#ffd23a}}
#rl p{margin:4px 8px 8px;font-size:15px;line-height:1.35}#rl .off{width:100%;min-height:40px;padding:4px 10px;background:none;box-shadow:none;border-radius:13px;text-align:left;font-size:14px;font-weight:700;color:#5d5673}#rl .on2{margin:0 10px 6px;font-size:14px;color:#5d5673;line-height:1.45}
#wrap.w #roll,#wrap.t #roll,#wrap.f #roll,#wrap.pkon #roll,#wrap.rx #roll{visibility:hidden}
@media(max-width:700px){#roll{right:8px;top:72px;width:min(236px,63vw);max-height:236px;border-radius:17px}#roll>button{font-size:15px;min-height:42px;padding:4px 10px 4px 12px}#rl .p{grid-template-columns:36px minmax(0,1fr);min-height:48px;gap:8px}#rl .f,#rl .f canvas{width:36px;height:36px}#rl .p .g{display:none}#rl .p b{font-size:15px}#rl .p{font-size:13px}}
@media(max-height:480px){#roll{max-height:calc(100dvh - 150px);top:70px;width:240px}}
@media(prefers-reduced-motion:reduce){#rl .nw{animation:none}}`;wrap.append(css);
const box=el('section'),hd=el('button'),tx=el('span'),L=el('div');box.id='roll';box.setAttribute('aria-label','Học sinh đang ở đâu');hd.type='button';hd.append(el('u'),tx);hd.insertAdjacentHTML('beforeend','<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg>');L.id='rl';box.append(hd,L);wrap.append(box);
const fold=()=>{box.classList.toggle('o',open);hd.setAttribute('aria-expanded',open)};fold();hd.onclick=()=>{open=!open;try{localStorage.setItem(KEY,open?'1':'0')}catch(e){}fold()};
const NM={0:'Phòng học chung',5:'Ngoài đảo',10:'Phòng riêng',16:'Sảnh Trường học'},SUB=['','IELTS','Communication','Lớp 9'];
/* ở đâu: tên phòng; ngoài đảo thì nói thêm gần tòa nhà nào; khác khu với Thầy thì kèm tên khu */
function where(s){if(s.g)return'Trang web kiểu cũ';const r=s.r|0,n=NM[r]||K.roomName(r)||'Trong thế giới 3D',q=r===5&&Array.isArray(s.p)?K.spot(+s.p[0],+s.p[1]):'';return(q?n+', gần '+q:n)+(K.zof(s)!==K.gz()?' · '+(K.zof(s)?'Communication':'khu IELTS'):'')}
function what(f){const s=f.s,left=(+s.f||0)-Date.now()/1000;if(Array.isArray(s.b)&&s.b[0]===1)return'đang bất tỉnh';if(left>0)return'tự học, còn '+Math.ceil(left/60)+' phút';if(s.aw)return'đang mở cửa sổ khác';if(/^[RL]\d\d$/.test(s.k))return'đang làm bài '+s.k;const d=typeof s.d==='string'&&Object.hasOwn(K.DO,s.d)?K.DO[s.d]:'';if(d)return d;const m=Math.floor((Date.now()-f.at)/6e4);return s.w?'đang đi':m>=5?'không thao tác '+m+' phút':s.s>=0&&!s.g?'đang ngồi':''}
const rows=new Map(),faces=[];let first=true,offO=false,sig='',offB=el('button','off'),offP=el('p','on2'),none=el('p');offB.type='button';offB.onclick=()=>{offO=!offO;offP.hidden=!offO};offP.hidden=true;
function row(k){const b=el('button','p'),f=el('span','f'),c=el('canvas'),t=el('span'),n=el('b'),w=el('em'),i=el('i');c.width=c.height=132;b.type='button';f.append(c);t.append(n,w,i);b.append(f,t,el('span','g','Tới'));b.onclick=()=>go(k);if(!first){b.classList.add('nw');setTimeout(()=>b.classList.remove('nw'),2500)}return{b,c,n,w,i,fs:''}}
const set=(e,t)=>{if(e.textContent!==t)e.textContent=t};
function draw(){const st=K.line(),F=[...folk.values()].filter(f=>!f.s.o).sort((a,b)=>(a.s.aw?1:0)-(b.s.aw?1:0)||(a.s.g?1:0)-(b.s.g?1:0)||String(a.s.n).localeCompare(String(b.s.n),'vi'));
  box.classList.toggle('wait',st==='wait'||st==='off');box.classList.toggle('dead',st==='dead');set(tx,st==='wait'?'Đang nối với lớp…':st==='off'?'Mất mạng, đang nối lại…':st==='dead'?'Chưa nối được với lớp':F.length?F.length+' em đang online':'Chưa có em nào online');
  const ks=new Set();for(const f of F){ks.add(f.k);let r=rows.get(f.k);if(!r)rows.set(f.k,r=row(f.k));const s=f.s,n=String(s.n||'').trim()||'Chưa đặt tên',l=Array.isArray(s.l)?s.l:[],fs=l.join();set(r.n,n);set(r.w,where(s));set(r.i,what(f));r.b.classList.toggle('aw',!!s.aw);r.b.setAttribute('aria-label',n+', '+where(s)+(what(f)?', '+what(f):'')+'. Bấm để tới chỗ em');if(r.fs!==fs){r.fs=fs;faces.push([r,l])}}
  for(const[k,r]of rows)if(!ks.has(k)){rows.delete(k);r.b.remove()}
  const off=(K.A.players()||[]).filter(p=>!p.mine&&!p.pal&&!folk.has(p.id)).map(p=>p.name).filter(Boolean),g=F.map(f=>f.k).join()+'|'+st;if(g!==sig){sig=g;L.replaceChildren(...F.map(f=>rows.get(f.k).b),...(F.length?[]:[none]),offB,offP)}
  set(none,st==='dead'?'Máy này không vào được phòng chung của lớp. Thầy tải lại trang, hoặc xem đã đăng nhập đúng tài khoản chưa.':st==='on'?'Em nào mở web là tên hiện ra ở đây ngay.':'');offB.hidden=!off.length||st!=='on';if(offB.hidden)offP.hidden=true;else offP.hidden=!offO;set(offB,off.length+' em chưa vào web');set(offP,off.join(', '));if(st==='on')first=false}
/* ảnh mặt vẽ từng cái một cho khỏi khựng */
function face(){const q=faces.shift();if(!q)return;try{K.face(q[1],q[0].c)}catch(e){console.error(e)}}
async function go(k){const f=folk.get(k);if(!f)return;const s=f.s,n=K.ten2(String(s.n||'Em'));if(s.g){K.note(n+' đang ở trang web kiểu cũ, chưa vào thế giới 3D.');return}if((s.r|0)===10){K.note(n+' đang ở phòng riêng, chỉ mình em ấy vào được.');return}
  if(!(await K.visit(k)))K.note('Chưa tới được chỗ '+n+', Thầy thử lại nhé.')}
let t=0;const tick=()=>{if(document.hidden||!K.shown)return;wrap.classList.toggle('rx',K.busy());draw();face()};setInterval(tick,300);tick();
return{draw,rows,go,box}};
