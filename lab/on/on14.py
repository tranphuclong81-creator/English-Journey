# PK giữa hai em đều không có phòng chung. python3 on14.py cổng1 cổng2
from ph2 import *
A=mk(int(sys.argv[1]),'a','Lan Anh',none=1,db=2); B=mk(int(sys.argv[2]),'b','Minh Khoa',none=1,db=2)
X="const X=("+D+".PK||{}).dbg;const d=X&&X.D;"
ST=X+"const nt=document.getElementById('c3dHost').shadowRoot.getElementById('note');return {st:d?d.st:'-',n:d&&d.n,hp:d&&d.me&&[d.me.hp,d.op.hp],m:X&&X.MCH&&X.MCH.st,note:nt.hidden?'':nt.innerText}"
def until(P,c,t=40):
    e=time.time()+t
    while time.time()<e:
        if P.js(X+"return !!("+c+")"): return True
        time.sleep(.1)
    print('HET GIO',c); return False
t0=time.time(); log=lambda w: print(round(time.time()-t0,1),w,'| A',json.dumps(A.js(ST),ensure_ascii=False),'| B',json.dumps(B.js(ST),ensure_ascii=False))
try:
    print(ready(A),ready(B)); time.sleep(1)
    for P in(A,B): pop(P); later(P); P.js(RT+"rt.getElementById('bPk').click();return 1")
    until(A,"X&&X.sendAsk"); until(B,"X&&X.sendAsk")
    for P in(A,B): until(P,"(()=>{const g=document.getElementById('c3dHost').shadowRoot.querySelector('.pkg');return g&&!g.disabled})()",40); P.js(RT+"rt.getElementById('pan').hidden=true;return 1")
    for i in range(4):
        P,Q=(A,B) if i%2==0 else (B,A); t=time.time(); P.js(X+"const p=[...%s.peers.values()].filter(p=>!p.pal)[0];X.sendAsk(p,0,'mix');return 1"%D); ok=wait(Q,"[...document.querySelectorAll('.pk-inv button')].some(b=>b.offsetParent)",9); t1=time.time(); Q.js("const b=[...document.querySelectorAll('.pk-inv button')][1];b&&b.click();return 1"); k=until(P,"!X.MCH",9); print('  mời lần %d: tới sau %.1f giây, lời từ chối về sau %.1f giây'%(i+1,t1-t,time.time()-t1),ok,k); time.sleep(1.2)
    log('sẵn sàng'); A.js(X+"const p=[...%s.peers.values()].filter(p=>!p.pal)[0];X.sendAsk(p,0,'mix');return 1"%D); t=time.time(); ok=wait(B,"[...document.querySelectorAll('.pk-inv button')].some(b=>b.offsetParent)",9); print('lời mời tới',ok,'%.1f giây'%(time.time()-t))
    if ok<0:
        print('A',A.js(X+"return {m:X.MCH,inv:!!window.I8_PKINV,kho:PLOG.kho,q:(I8_LINE.peers().find(p=>p.sameTab)||{}).presence,peers:I8_LINE.peers().map(p=>[p.peer,p.sameTab,p.isMe,p.presence&&p.presence.q])}"))
        print('B',B.js("return {peers:I8_LINE.peers().map(p=>[p.peer,p.sameTab,p.isMe,p.presence&&p.presence.q]),inv:!!window.I8_PKINV,box:document.querySelectorAll('.pk-inv').length}"))
        print('busy',B.js("return [PLOG.kho,I8_LINE.diag()]"),A.js("return I8_LINE.diag()")); raise SystemExit
    B.js("document.querySelector('.pk-inv button').click();return 1"); print('vào trận',until(A,"d",25),until(B,"d",10)); log('vào')
    for P in(A,B): P.js(X+"X.skip&&X.skip();return 1")
    until(A,"d.st==='ask'",35); a=time.time(); until(B,"d.st==='ask'",35); print('B ra câu hỏi sau A %.1f giây'%(time.time()-a)); A.js(X+"X.choose(0,d.ai);return 1"); time.sleep(.6); B.js(X+"X.choose(0,(d.ai+1)%d.op.length);return 1"); time.sleep(6); log('sau câu 1')
    print('ghi sổ',stat()['kho'],[e for e in errs(A) if '404' not in e][:3],[e for e in errs(B) if '404' not in e][:3])
finally: done(A,B)
