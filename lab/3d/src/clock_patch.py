# ---------- Đồng hồ giờ học ở góc trái, số liệu cho bục vinh danh ở đài nước ----------
# Chạy sau pals_patch.py:   python3 lab/3d/src/clock_patch.py js/class3d.js   (chạy nhiều lần cũng không sao)
import sys

path = sys.argv[1] if len(sys.argv) > 1 else 'js/class3d.js'
s = open(path, encoding='utf8').read()
if 'clockPanel' in s:
    print('đã vá từ trước, không đổi gì'); sys.exit(0)


def R(a, b, n=1):
    global s
    assert s.count(a) == n, ('không khớp', s.count(a), a[:90])
    s = s.replace(a, b)


# 1. một đồng hồ duy nhất ở góc trái: bình thường đếm giờ học hôm nay, khi em đặt phiên đếm ngược thì hiện phiên đó
FB = s[s.index('<div id="fbar" hidden>'):s.index('<div id="btns">')]
R(FB, '')
R('<div id="top"><div class="lf">', '<div id="top"><div id="fbar" hidden><button id="fc" type="button" aria-label="Giờ học của em"><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15"/><circle id="arc" cx="18" cy="18" r="15" pathLength="100"/></svg><span><b id="ft"></b><i id="fs"></i></span></button><button id="fp" type="button">Dừng</button></div>\n<div class="lf">')
R("#fbar *{white-space:nowrap}}@media(max-width:380px)", "#fbar *{white-space:nowrap}#fbar{left:8px;transform:none}#fbar #fc svg{width:34px;height:34px}#fbar b{font-size:19px}}@media(max-width:380px)")
R(".lf{position:relative}#bHub{", "#fbar #fc{display:flex;align-items:center;gap:9px;background:none;box-shadow:none;padding:0;min-height:0;color:inherit;text-align:left;border-radius:14px}#fbar #fc:active{transform:none}#fbar #fs{font-style:normal;font-size:13px;font-weight:600;white-space:nowrap;color:#5d5673}#fbar.z #arc{stroke:#e0862f}#fbar.z b{opacity:.55}.wk7{display:grid;grid-template-columns:repeat(7,1fr);gap:7px;align-items:end;height:128px;margin:10px 0 4px;text-align:center;font-size:13px;font-weight:700}.wk7 div{display:grid;align-content:end;gap:3px;height:100%}.wk7 i{display:block;border-radius:8px 8px 4px 4px;background:var(--teal);min-height:4px}.wk7 .now i{background:var(--sun)}.rl{margin:6px 0 0;padding-left:20px}.lf{position:relative}#bHub{")
R("$('fp').onclick=()=>FC.pause();", """/* giờ học hôm nay: số liệu và luật tính nằm ở js/room-desks.js */
const hc=s=>{s=Math.floor(s);return(s/3600|0)+':'+p2((s/60|0)%60)+':'+p2(s%60)},ckN=c=>c.why==='idle'?'Tạm dừng, chạm để học tiếp':c.why==='break'?'Đang nghỉ':'Giờ học hôm nay';
function clockPanel(){const c=FC.clock&&FC.clock();if(!c)return studyPanel();const b=pan('clk','Giờ học của em'),dm=FC.days(),d=wkS(0),L=[];for(let i=0;i<7;i++){const k=dk(d);L.push([['T2','T3','T4','T5','T6','T7','CN'][i],k===dk(new Date())?Math.max(+dm[k]||0,c.s):+dm[k]||0,k===dk(new Date())]);d.setDate(d.getDate()+1)}
  const mx=Math.max(1800,...L.map(q=>q[1])),w=L.reduce((a,q)=>a+q[1],0),g=el('div','wk7');for(const[n,v,t]of L){const q=el('div',t?'now':''),i=el('i');i.style.height=Math.round(v/mx*78)+'px';q.append(el('span','',v>=60?(v>=3600?(v/3600).toFixed(1).replace('.',',')+'h':Math.round(v/60)+'p'):''),i,el('span','',n));g.append(q)}
  const u=el('ul','rl');(FC.rules||[]).forEach(t=>u.append(el('li','',t)));b.append(el('h3','','Tuần này: '+hms(w)));if(w>=60)b.append(g);b.append(el('h3','','Giờ được tính thế nào?'),u);if(c.msg)b.append(el('p','',c.msg));b.append(btn('Đặt phiên tập trung',goStudy,'big'))}
$('fc').onclick=()=>FC.state().running?studyPanel():clockPanel();
/* bục vinh danh ở đài nước: chỉ học sinh thật. last: tuần vừa rồi (thứ Hai đến Chủ nhật), all: từ trước đến nay */
const fame=k=>k==='last'?rank0('h',-1):(A.players()||[]).map(p=>({p,v:Object.values(p.dm||{}).reduce((a,v)=>a+(+v||0),0)})).filter(r=>r.v>0).sort((a,b)=>b.v-a.v);
$('fp').onclick=()=>FC.pause();""")
R("$('fbar').hidden=!f.running;if(f.running){", "const ck=FC.clock&&FC.clock();$('fbar').hidden=!f.running&&!ck;$('fp').hidden=!f.running;$('fbar').className=!f.running&&ck&&ck.why?'z':'';if(!f.running&&ck){$('ft').textContent=hc(ck.s);$('fs').textContent=ckN(ck);$('arc').style.strokeDashoffset=100-100*(ck.s%60)/60}if(f.running){")
R("task?task.slice(0,34):'Đang tự học'", "task?task.slice(0,34):ck?'Hôm nay '+hc(ck.s):'Đang tự học'")
R("'. Đứng dậy thì đồng hồ dừng.'", "'. Đứng dậy thì phiên này dừng, giờ học vẫn được tính.'")

# 2. tượng ở đài nước: bảng tên riêng, không dùng nhãn của bục trong lớp
R("if(a.stat)v3.set(-8.25,.02,a.z)", "if(a.stat===1)v3.set(-8.25,.02,a.z)")
R("const roomKit=()=>({", "const roomKit=()=>({fame,hms,thumb,lookOf,kill:a=>kill(a),")

open(path, 'w', encoding='utf8').write(s)
print('đã vá xong', path)
