# Xem trận PK của bạn khác (24/12/2026). Chạy sau avatar5_patch.py. Phần dựng lại trận ở lab/pk/src/watch.js, đây là phần của thế giới 3D:
# biết trong lớp đang có trận nào, báo cho cả lớp, mở xem từ mọi phòng.
import sys
f = sys.argv[1]; s = open(f, encoding='utf8').read()
if 'function pkLive(' in s: print('đã vá rồi'); sys.exit()
def R(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:110]); s = s.replace(a, b)
R("const roomKit=()=>({", "const roomKit=()=>({pkLive,")
R("/* bạn cùng lớp đổi trạng thái PK (mời, trả lời, câu đã chọn).", """/* các trận hai bạn trong lớp đang đấu: ghép hai bạn có cùng mã trận, chủ trận đứng trước. Chỉ trận có gửi kèm bộ câu hỏi (Q) mới xem được */
let PKL=[];let pkAt=0;const pkTold=new Set(),pkDuo=new Map(),/* tên ba chữ trở lên chỉ giữ hai chữ cuối cho gọn */ten2=n=>{const w=String(n||'').trim().split(/\\s+/);return w.length>2&&w.every(x=>x[0]!==x[0].toLowerCase())?w.slice(-2).join(' '):w.join(' ')};
function pkLive(){const M=new Map();for(const p of peers.values()){const q=p.q;if(!q||q.v!==1||typeof q.id!=='string'||!/^(go|in|play|end|quit)$/.test(q.k))continue;if(!M.has(q.id))M.set(q.id,{id:q.id,P:[]});M.get(q.id).P.push(p)}
  return[...M.values()].filter(m=>m.P.length===2&&m.P.some(p=>p.q.k==='play'&&Array.isArray(p.q.Q))&&!m.P.some(p=>/^(end|quit)$/.test(p.q.k))).map(m=>{const g=m.P.findIndex(p=>p.q.k==='play'&&p.q.h);if(g===1||g<0&&m.P[0].q.k==='play'&&m.P[0].q.h===0)m.P.reverse();return m})}
/* mỗi nửa giây: số trận hiện trên nút PK, và báo một lần cho mỗi trận mới. Đang bận (làm bài, tự học bấm giờ, mở bảng, đang đấu) thì không báo, xong việc mà trận còn thì báo sau */
function pkTick(){if(!A.pk||!A.pk.net||!A.room)return;PKL=pkLive();const b=$('pkN');if(b){const n=PKL.length;if(b.hidden===!!n)b.hidden=!n;const t=String(n);if(b.textContent!==t){b.textContent=t;$('bPk').setAttribute('aria-label',n?'PK, '+n+' trận đang đấu':'PK')}}
  if(OV||moving||!shown||document.hidden||talking||AQ&&AQ.cover()||A.busy&&A.busy()||rm&&FD&&(FD.focus||FD.own)||!$('pan').hidden||!$('ward').hidden||!$('note').hidden||FC.state().running||PKI&&PKI.busy())return;
  /* hai bạn đấu lại nhiều trận liền thì 10 phút mới nhắc một lần, và hai lời báo cách nhau ít nhất một phút. Số trên nút PK thì luôn đúng */
  const now=Date.now(),duo=m=>m.P.map(p=>p.uid||p.peer).sort().join(),m=PKL.find(m=>!pkTold.has(m.id)&&now-(pkDuo.get(duo(m))||0)>6e5);if(!m||now-pkAt<6e4)return;pkAt=now;pkTold.add(m.id);pkDuo.set(duo(m),now);note(ten2(m.P[0].name)+' và '+ten2(m.P[1].name)+' đang PK.','Xem',()=>pkWatch(m.id))}
/* ở đâu cũng xem được: võ đài phủ lên phòng đang đứng, xem xong về đúng chỗ cũ */
async function pkWatch(id){if(OV||moving)return;endTalk();pkTold.add(id);if(await pkLoad())PKI.watch(id)}
/* bạn cùng lớp đổi trạng thái PK (mời, trả lời, câu đã chọn).""")
R("{seatBg();studyTick();", "{seatBg();studyTick();pkTick();")
R("shower:'đang viết ở vòi sen',", "shower:'đang viết ở vòi sen',pk:'đang PK',see:'đang xem PK',")
R("function doing(){", "function doing(){if(OV&&OV.tag&&OV.tag())return OV.tag();")
# lại gần bạn đang đấu thì bấm vào là xem
R("t(p.x,p.z,1.9,'Tương tác với '+p.name,()=>meet(p))", "pkNear(t,p)")
R("function meet(p){", "function pkNear(t,p){const m=p.q&&PKL.length&&PKL.find(m=>m.P.includes(p));t(p.x,p.z,1.9,m?'Xem '+ten2(p.name)+' PK':'Tương tác với '+p.name,()=>m?pkWatch(m.id):meet(p))}\nfunction meet(p){")
R("const pkAsk=p=>A.room&&A.pk&&A.pk.net&&", "const pkAsk=p=>PKL.some(m=>m.P.includes(p))?[{t:'Xem trận PK',go:1,f(){pkWatch(PKL.find(m=>m.P.includes(p)).id)}}]:A.room&&A.pk&&A.pk.net&&")
# dáng đứng và nét mặt của bạn đang đấu, trong mắt các bạn khác
R("rd=!a.sit&&a.peer&&a.do&&a.walk<.1;if(rd){", "pk=!a.sit&&a.peer&&a.do==='pk',rd=!a.sit&&a.peer&&a.do&&!pk&&a.do!=='see'&&a.walk<.1;if(pk){const q=Math.sin(t*6+a.x*3);lx=-1.55+q*.12;rx=-1.55-q*.12;lz=-.12;rz=.12}if(rd){")
R("else if(now)e='hoc';", "else if(now)e=a.do==='pk'?'quyet':a.do==='see'?'hao':'hoc';")
R("<span>PK</span>';b.onclick=pkOpen;", "<span>PK</span><b id=\"pkN\" hidden>0</b>';b.onclick=pkOpen;")
R("#btns #bPk{background:#c8322a!important;", "#bPk b{position:absolute;right:1px;top:1px;min-width:19px;box-sizing:border-box;padding:0 5px;border-radius:10px;background:#ffd23a;color:#2b2440;font-size:12.5px;line-height:19px;font-weight:800;text-align:center}#btns #bPk{background:#c8322a!important;")
open(f, 'w', encoding='utf8').write(s); print('đã vá phần xem PK', f)
