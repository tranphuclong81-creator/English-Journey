# bảng của Thầy: python3 on4.py kind port   (RP=cổng phòng giả lập)
from ph2 import *
k,port=sys.argv[1],int(sys.argv[2]); A=mk(port,'a','Thầy Long',own=1,kind=k)
RL="const r=document.getElementById('c3dHost').shadowRoot.getElementById('roll');return r?[r.querySelector('button span').textContent].concat([...r.querySelectorAll('.p')].map(b=>b.querySelector('b').textContent+' | '+b.querySelector('em').textContent+' | '+b.querySelector('i').textContent)):null"
def rl(t): print(t,json.dumps(A.js(RL),ensure_ascii=False,indent=0).replace('\n',' '))
def tap(n): return A.js("const r=document.getElementById('c3dHost').shadowRoot.getElementById('roll');const b=[...r.querySelectorAll('.p')].find(b=>b.textContent.includes('%s'));b.click();return 1"%n)
AT="const d="+D+";const p=[...d.peers.values()].filter(p=>p.c.root.visible);return {phong:d.rm,thay:[+d.me.x.toFixed(1),+d.me.z.toFixed(1)],khu:I8_GATE.id(),gan:p.map(p=>p.name+' cách '+Math.hypot(p.x-d.me.x,p.z-d.me.z).toFixed(1)),noi:document.getElementById('c3dHost').shadowRoot.getElementById('note').textContent}"
try:
    print(ready(A)); wait(A,D+".ROLL",8); rl('chưa ai:')
    bot('1','Thử Một',5,(-8,-7,1)); bot('2','Thử Hai',16,(2,3,1)); bot('3','Thử Ba',14,(0,3,3.1),d='cook'); bot('4','Thử Bốn',12,(1,4,0),z=1,t=2); bot('5','Thử Năm có cái tên thật là dài luôn',7,(0,4,0),d='wk',aw=1); bot('6','Thử Sáu',0,(0,0,0),g=1,d=''); bot('7','Thử Bảy',10,(0,0,0))
    time.sleep(3.2); rl('bảy em:'); pop(A); A.shot(T+'on4-%s-1.jpg'%k)
    tap('Thử Hai'); wait(A,D+".rm===16",10); time.sleep(1.6); print('tới Thử Hai',json.dumps(A.js(AT),ensure_ascii=False)); A.shot(T+'on4-%s-2.jpg'%k)
    tap('Thử Bốn'); wait(A,D+".rm===12",20); time.sleep(1.6); print('tới Thử Bốn ở khu kia',json.dumps(A.js(AT),ensure_ascii=False)); A.shot(T+'on4-%s-3.jpg'%k); rl('sau khi đổi khu:')
    tap('Thử Bảy'); time.sleep(.3); print('phòng riêng',json.dumps(A.js(AT)['noi'],ensure_ascii=False)); tap('Thử Sáu'); time.sleep(.3); print('trang cũ',json.dumps(A.js(AT)['noi'],ensure_ascii=False))
    tap('Thử Một'); wait(A,D+".rm===5&&I8_GATE.id()==='ielts'",20); time.sleep(1.8); print('về đảo IELTS tới Thử Một',json.dumps(A.js(AT),ensure_ascii=False)); A.shot(T+'on4-%s-4.jpg'%k)
    unbot('2'); unbot('3'); time.sleep(1); rl('hai em thoát:'); print([e for e in errs(A) if '404' not in e][:4],A.js("return PLOG.rej"))
finally: done(A)
