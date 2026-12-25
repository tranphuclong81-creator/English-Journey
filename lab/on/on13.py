# đấu trường Chuông Vàng khi trò không có phòng chung: Thầy mở, trò vào qua sổ, chơi 3 câu. python3 on13.py
from ph2 import *
F=D+'.FD.dbg'; IN=D+".rm===17&&!document.getElementById('c3dHost').shadowRoot.querySelector('#cov.on')&&!!"+F
J=lambda P,x: P.js("const d="+D+",F=d.FD.dbg;"+x)
SC="const g=F.G;return g&&{s:g.s,t:+(performance.now()/1000-g.t0).toFixed(1),n:g.P.length,r:F.ranks(g,Math.min(12,g.s>>1)).map(x=>x.k.slice(0,3)+':'+x.s).join(' ')}"
B=mk(9971,'t','Thầy Long',own=1,db=2); A=mk(9972,'a','Nguyễn Minh',none=1,db=2)
try:
    print(ready(A),ready(B)); time.sleep(1)
    for P in(A,B): pop(P); later(P); P.js(D+".goRoom(17);return 1")
    print('vào sân',wait(A,IN,22),wait(B,IN,22)); time.sleep(1); see(A,'trò thấy'); see(B,'Thầy thấy')
    J(A,"F.enter1();return 1"); t=time.time(); print('Thầy thấy trò xin vào',wait(B,"[..."+D+".peers.values()].some(p=>p.h&&p.h.b===1)",15),'sau %.1f giây'%(time.time()-t))
    J(B,"[...F.V.j.querySelectorAll('button')][0].click();return 1"); time.sleep(3); print('sảnh hai máy',J(A,"return F.lobby().L.length"),J(B,"return F.lobby().L.length")); A.shot(T+'on13-cho.jpg')
    J(B,"F.V.l.querySelector('.blk .go').click();return 1"); t=time.time(); print('trò vào trận',wait(A,F+".G",20),'sau %.1f giây'%(time.time()-t)); time.sleep(1); print('trò',J(A,SC)); print('Thầy',J(B,SC))
    for k in range(3):
        s=2*k+1; w=[wait(P,F+".G.s===%d"%s,30) for P in(A,B)]; wait(A,"!"+F+".V.a.hidden",8); time.sleep(1); J(A,"const g=F.G,i=(g.s-1)/2;F.pickB(g.op[i].indexOf(F.okI(g.q[i])));return 1"); 
        if k!=1: J(B,"const g=F.G,i=(g.s-1)/2;const o=g.op[i].indexOf(F.okI(g.q[i]));F.pickB(o);return 1")
        A.shot(T+'on13-c%d.jpg'%k) if k==0 else 0
        wait(A,F+".G.s>=%d"%(s+1),20); time.sleep(1.6); a,b=J(A,SC),J(B,SC); print('câu',k+1,'giống nhau' if a['r']==b['r'] else 'KHÁC',a,b)
    print('ghi sổ',stat()['kho'],'gói sổ lớn nhất',A.js("return PLOG.kmax"),B.js("return PLOG.kmax"),'phòng',B.js("return PLOG.max"),B.js("return PLOG.rej"))
    print([e for e in errs(A) if '404' not in e][:4],[e for e in errs(B) if '404' not in e][:4])
finally: done(A,B)
