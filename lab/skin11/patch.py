# Vá 5 skin Siêu Anh Hùng Làng Mình (60..64) vào js/class3d.js và các tệp danh mục. Chạy lại bao nhiêu lần cũng được.
#   python3 lab/skin11/patch.py            (sửa kỹ năng ở lab/3d/src/skin11.js rồi chạy lại)
import os,re
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/'
p=R+'js/class3d.js'; s=open(p,encoding='utf8').read(); b=open(R+'lab/3d/src/skin11.js',encoding='utf8').read().rstrip()+'\n/* hết bộ 60..64 */\n'
H='/* ================= Bộ sưu tập Siêu Anh Hùng Làng Mình'; Z='/* hết bộ 60..64 */\n'
if H in s: i=s.index(H); s=s[:i]+s[s.index(Z,i)+len(Z):]
m='})();\n/* ================= Bảng ================= */'; assert s.count(m)==1; s=s.replace(m,b+m)
E=[
("sp=(key.ShiftLeft?5.4:3.6)*(me.fh>.3?1.55:1)*dt;me.x+=dx*sp;me.z+=dz*sp;","sp=(key.ShiftLeft?5.4:3.6)*(me.fh>.3&&!SIG.HR.on(me)?1.55:1)*SIG.HR.sp(me,dt,l)*dt;me.ix=dx*sp;me.iz=dz*sp;if(sp>.15&&SIG.HR.on(me))SIG.HR.step(me,dx*sp,dz*sp);else{me.x+=dx*sp;me.z+=dz*sp}"),
("  if(l>.12)walkIn=0;if(walkIn>0){","  me.ix=me.iz=0;if(l>.12)walkIn=0;if(walkIn>0){"),
("if(A.me.owner)SIG.TL.fly(me,dt);else if(!seat&&(me.vy||me.y>0)){me.y+=me.vy*dt","if(A.me.owner)SIG.TL.fly(me,dt);else if(SIG.HR.on(me)&&!seat)SIG.HR.move(me,dt);else if(!seat&&(me.vy||me.y>0)){me.fh=0;me.y+=me.vy*dt"),
("function jump(){if(A.me.owner||me.ko||me.lk||FD&&FD.focus)return;","function jump(){if(A.me.owner||me.ko||me.lk||FD&&FD.focus)return;if(SIG.HR.on(me)&&!seat){SIG.HR.jump(me);return}"),
("y:A.me.owner&&me.y>0?r2(me.y):null","y:(A.me.owner||SIG.HR.on(me)&&!me.sit)&&me.y>0?r2(me.y):null"),
("a.ty=s.o?num(s.y,0,14):0;","a.ty=s.o||SIG.HR.on(a)?num(s.y,0,14)||0:0;"),
("if(a.owner)SIG.TL.peer(a,dt);else if(a.vy||a.y>0)","if(a.owner)SIG.TL.peer(a,dt);else if(SIG.HR.on(a))SIG.HR.peer(a,dt);else if(a.vy||a.y>0)"),
("if(a.c.s.xp)a.c.s.xp(a,dt,t);fxStep(a,dt,t)}","if(a.c.s.xp)a.c.s.xp(a,dt,t);fxStep(a,dt,t);SIG.HR.pose(a,dt,t)}"),
("function skBtn(){const b=$('aQ');","function skBtn(){{const j=$('aJ'),n=!A.me.owner&&SIG.HR.BTN[look.skin];if(j&&!A.me.owner)j.replaceChildren(el('kbd','',look.skin===60?'Shift':'Space'),document.createTextNode(n||'Nhảy'));/* bộ có cách di chuyển riêng thì nút nằm hẳn ra ngoài cho điện thoại dễ bấm, bộ khác thì về chỗ cũ trong bảng biểu cảm */if(j&&!A.me.owner){const q=$('acts').querySelector('.q2');if(!SIG.HR.J0)SIG.HR.J0=[j.parentNode,j.nextSibling];if(n&&q)q.before(j);else if(j.parentNode!==SIG.HR.J0[0])SIG.HR.J0[0].insertBefore(j,SIG.HR.J0[1])}}const b=$('aQ');"),
("$('aJ').onclick=jump;","$('aJ').onclick=e=>{if(!SIG.HR.on(me)||!e.timeStamp||e.timeStamp-(SIG.HR.t0||0)<360)jump()};$('aJ').addEventListener('pointerdown',e=>{SIG.HR.t0=e.timeStamp;SIG.HR.bt=1});for(const n of['pointerup','pointercancel','pointerleave'])$('aJ').addEventListener(n,()=>SIG.HR.bt=0);"),
("  for(const[x0,x1,z0,z1]of rm&&FD?FD.solid:solid){const cx","  /* siêu anh hùng đang ở trên cao thì bay qua bàn ghế */if(!(a.fh>1.05&&SIG.HR.on(a)))for(const[x0,x1,z0,z1]of rm&&FD?FD.solid:solid){const cx"),
]
for a,c in E:
    if c in s and a!=c: continue
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,c)
open(p,'w',encoding='utf8').write(s)
T=[('Chong Chóng Siêu Tốc','Giữ Shift để chạy, càng chạy càng nhanh, bóng mờ kéo dài phía sau. Bấm Q: cuốn thành vòi rồng chong chóng'),('Thạch Sùng Leo Tường','Đi vào tường là bám leo lên, tới trần thì đi ngược, nhảy ra không trung bấm Space lần nữa để đu dây lưỡi. Bấm Q: đứt đuôi rồi mọc lại'),('Phù Thủy Lọ Mực','Cưỡi cây bút máy khổng lồ lướt đi, kéo theo vệt mực. Giữ Space để lướt cao. Bấm Q: vòng thần chú bảng chữ cái'),('Ông Đùng Dời Núi','Bấm Space nhảy thật cao, đáp xuống ĐÙNG một cái, đất nứt, ai đứng gần cũng nảy lên. Bấm Q: Đùng Đùng Đùng'),('Hiệp Sĩ Nón Lá','Bấm Space hai lần rồi giữ để xoay nón bay lượn xuống. Bấm Q: ném nón bay hai vòng rồi quay về đầu')]
def ed(f,L):
    x=open(R+f,encoding='utf8').read()
    for a,c,n in L:
        if c in x: continue
        assert x.count(a)==n,(f,x.count(a),a[:80]); x=x.replace(a,c)
    open(R+f,'w',encoding='utf8').write(x)
row=",\n".join("    [2500, '%s', '%s', %d, 'sh']"%(n,t,60+i) for i,(n,t) in enumerate(T)); d=open(R+'js/daily-tasks.js',encoding='utf8').read()
if "60, 'sh'" not in d:
    ed('js/daily-tasks.js',[(", 59, 'as']];",", 59, 'as'],\n"+row+"];",1),("var GROUPS = [['as',","var GROUPS = [['sh', '🦸 Siêu Anh Hùng Làng Mình', 'Năm bộ mới, mỗi bộ có cách di chuyển riêng: chạy siêu tốc, leo tường, cưỡi bút, nhảy rung đất, xoay nón', [60, 61, 62, 63, 64]], ['as',",1),("v >= 8 && v <= 59 ? v : 0","v >= 8 && v <= 64 ? v : 0",1),("v < 0 || v > 59 ? 0 : v","v < 0 || v > 64 ? 0 : v",1),("if(!ownerMode || i < 0 || i > 59) return;","if(!ownerMode || i < 0 || i > 64) return;",1)])
ed('js/room-desks.js',[("Math.min(59,","Math.min(64,",3)]); ed('js/room3d-bridge.js',[("id > 59 ? 0","id > 64 ? 0",1),("c3d-thumbs.webp: 60 trang phục","c3d-thumbs.webp: 65 trang phục",1)])
print('xong')
