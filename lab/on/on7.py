# cỡ gói tin lớn nhất trong một trận 25 người (Thầy mở) - giới hạn thật 4096 byte sau khi gộp
from w import *
G0=Page.go
def go(P,u): return G0(P,u.replace('index.html','thu-chuong.html'))
Page.go=go; P=start('laptop',9971,q='?world&n=25&vai=thay'); F=D+'.FD.dbg'
SZ="const L=(THU.log||[]).map(x=>x[3]);return [Math.max(...L),L.length,new TextEncoder().encode(JSON.stringify(THU.last)).length]"
try:
    wait(P,"window.C3D&&C3D.inst&&C3D.inst.dbg.rm===17&&!document.getElementById('c3dHost').shadowRoot.querySelector('#cov.on')",25); pop(P)
    print('hàng chờ',P.js(SZ)); J=lambda x:P.js("const F="+F+";"+x); J("[...F.V.j.querySelectorAll('button')][0].click();return 1"); time.sleep(1); J("[...F.V.l.querySelectorAll('.blk button')].find(b=>/dẫn/.test(b.textContent)).click();return 1"); time.sleep(1.2); J("F.V.l.querySelector('.blk .go').click();return 1")
    M=0
    for i in range(13):
        time.sleep(2); M=max(M,P.js("return new TextEncoder().encode(JSON.stringify(THU.last)).length"))
    print('trong trận: lớn nhất',M,'byte',P.js(SZ),'số người',P.js("return "+F+".G?"+F+".G.P&&"+F+".G.P.length:'chưa mở'"))
finally: P.close() if hasattr(P,'close') else None
