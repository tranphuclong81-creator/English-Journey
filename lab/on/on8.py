# PK: cỡ gói tin lớn nhất + hai máy nối nhau qua phòng giả lập đúng luật (gộp, null)
from ph2 import *
A=mk(9971,'a','Thầy Long',own=1); B=mk(9972,'b','Nguyễn Minh',kind='phone')
try:
    ready(A); ready(B); wait(A,"[..."+D+".peers.values()].length",8); pop(A); pop(B)
    B.js("window.__ev=0;"+D+".me.x=0;"+D+".me.z=11.5;"+D+".me.ry=Math.PI;return 1"); A.js(D+".me.x=0;"+D+".me.z=9.5;"+D+".me.ry=0;return 1"); time.sleep(1)
    print('trò đấm Thầy',B.js("return "+D+".damGo()")); time.sleep(3); print('Thầy thấy trò',A.js("const p=[..."+D+".peers.values()][0];return [p.name,+p.x.toFixed(1),+p.z.toFixed(1),p.x-0]"),'trò thật',B.js("const m="+D+".me;return [+m.x.toFixed(1),+m.z.toFixed(1)]"))
    A.js(D+".goRoom(16);return 1"); wait(A,D+".rm===16",12); time.sleep(1.2); print('Thầy vào trường, trò ngoài đảo: trò còn thấy',B.js("return [..."+D+".peers.values()].filter(p=>p.c.root.visible).length"),'| bảng của Thầy',A.js("return [..."+D+".folk.values()].map(f=>f.s.n+' phòng '+f.s.r)"))
    B.js(D+".goRoom(16);return 1"); wait(B,D+".rm===16",12); time.sleep(1.2); print('trò vào theo: hai bên thấy nhau',A.js("return [..."+D+".peers.values()].filter(p=>p.c.root.visible).length"),B.js("return [..."+D+".peers.values()].filter(p=>p.c.root.visible).length"))
    A.js("d="+D+";d.me.x=2;d.push&&d.push(1);return 1")
    print([e for e in errs(A)+errs(B) if '404' not in e][:4],A.js("return [PLOG.rej,PLOG.max]"),B.js("return [PLOG.rej,PLOG.max]"))
    print('máy trò không có bảng:',B.js("return [!document.getElementById('c3dHost').shadowRoot.getElementById('roll'),!window.C3D_ROLL,"+D+".folk.size]"))
finally: done(A,B)
