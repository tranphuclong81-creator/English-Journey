# máy trò không được cấp phòng chung: phải thấy nhau qua sổ. python3 on11.py nhin|hai|vua
from ph2 import *
W=sys.argv[1]
RL="const h=document.getElementById('c3dHost'),r=h&&h.shadowRoot.getElementById('roll');return r?[r.querySelector('button span').textContent].concat([...r.querySelectorAll('.p')].map(b=>b.querySelector('b').textContent+' | '+b.querySelector('em').textContent+' | '+b.querySelector('i').textContent)):null"
A=B=None
def stt(t): print(t.ljust(44),stat())
try:
    if W=='nhin':
        A=mk(9971,'a','Thầy Long',own=1,db=2); B=mk(9972,'b','Nguyễn Minh',none=1,db=2); print(ready(A),ready(B)); pop(A); pop(B); time.sleep(1); later(A); later(B); time.sleep(2)
        see(A,'Thầy thấy'); see(B,'trò thấy'); print('bảng',json.dumps(A.js(RL),ensure_ascii=False)); print('trò',B.js("return [I8_LINE.state(),I8_LINE.diag(),I8_WHERE()]")); print('Thầy',A.js("return [I8_LINE.state(),I8_LINE.diag()]"))
        for i in range(8): stt('  lượt ghi') if i in(0,7) else 0; time.sleep(1)
        B.js(D+".me.x=-3;"+D+".me.z=14;"+D+".yaw=0;return 1"); time.sleep(5); see(A,"dời chỗ"); B.js("window.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyD'}));return 1"); time.sleep(1.5); B.js("window.dispatchEvent(new KeyboardEvent('keyup',{code:'KeyD'}));return 1"); time.sleep(3.5); see(A,'trò đi 1,5 giây: Thầy thấy'); print('  trò ở',B.js("const m="+D+".me;return [m.x,m.z]"))
        B.js(D+".goRoom(16);return 1"); time.sleep(6); print('đổi phòng, bảng',json.dumps(A.js(RL),ensure_ascii=False)); see(A,'Thầy thấy')
        B.close(); time.sleep(.2); stt('trò đóng máy'); print('bảng ngay sau đóng',json.dumps(A.js(RL),ensure_ascii=False)); B=None
    if W=='cong': # trò không có phòng chung, đang đứng ở cổng chọn khu, rồi mới vào
        A=mk(9971,'a','Thầy Long',own=1,db=2); print(ready(A)); pop(A); later(A); B=mk(9972,'b','Nguyễn Minh',none=1,db=2,pre="try{sessionStorage.removeItem('i8-gate')}catch(e){}"); time.sleep(7)
        for i in range(4): print('cổng, bảng',json.dumps(A.js(RL),ensure_ascii=False)); time.sleep(2)
        later(B); print('chọn khu',B.js("const g=document.querySelector('.gate:not([hidden])');const b=g&&[...g.querySelectorAll('button,a')].find(b=>/IELTS/i.test(b.textContent+(b.getAttribute('aria-label')||'')));b&&b.click();return b?b.textContent.slice(0,30):[...document.querySelectorAll('.gate button')].map(b=>b.outerHTML.slice(0,90))"))
        for i in range(4): time.sleep(2.5); print('vào, bảng',json.dumps(A.js(RL),ensure_ascii=False))
    if W=='hai': # cả hai trò đều không có phòng chung
        A=mk(9971,'a','Trần An',none=1,db=2); B=mk(9972,'b','Nguyễn Minh',none=1,db=2); print(ready(A),ready(B)); time.sleep(3); see(A,'An thấy'); see(B,'Minh thấy'); print('bảng của trò',A.js(RL)); stt('lượt ghi'); time.sleep(6); stt('sau 6 giây đứng yên')
        pop(B); later(B); B.js(D+".me.x=-3;"+D+".me.z=14;"+D+".yaw=0;window.KFAIL='resource_exhausted';return 1"); n=B.js("return PLOG.kho"); B.js("window.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyD'}));return 1"); time.sleep(8); print('  đi tới',B.js("const m="+D+".me;return [m.x,m.z]")); print('hết hạn mức, 8 giây ghi thử',B.js("return PLOG.kho")-n,'lần')
    if W=='vua': # mọi máy đều có phòng chung: không được ghi sổ lần nào
        A=mk(9971,'a','Thầy Long',own=1,db=2); B=mk(9972,'b','Nguyễn Minh',db=2); print(ready(A),ready(B)); time.sleep(4); see(A,'Thầy thấy'); see(B,'trò thấy'); stt('phải kho=0'); B.js("PCUT();return 1"); time.sleep(8.5); see(A,'trò rớt phòng chung, Thầy thấy'); see(B,'  trò thấy'); print('bảng',json.dumps(A.js(RL),ensure_ascii=False)); B.js("PJOIN();return 1"); time.sleep(3); k=stat()['kho']; see(A,'nối lại, Thầy thấy'); time.sleep(5); print('ghi thêm sau khi nối lại',stat()['kho']-k)
    for n,p in(('A',A),('B',B)):
        if p: print(n,[e for e in errs(p) if '404' not in e][:3],p.js("return [PLOG.rej.slice(-2),PLOG.max,PLOG.kmax||0,window.PERR||[]]")); p.shot(T+'on11-%s-%s.jpg'%(W,n))
finally: done(*[p for p in(A,B) if p])
