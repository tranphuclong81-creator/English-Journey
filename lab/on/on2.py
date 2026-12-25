from ph2 import *
W=sys.argv[1]
PEO="const L=(d=>d.folk?[...d.folk.values()].map(f=>f.s.n+' phòng '+f.s.r+' khu '+(f.s.z|0)+(f.s.aw?' cửa sổ khác':'')+(f.s.g?' trang phẳng':'')):null)("+D+");return {thay:[..."+D+".peers.values()].filter(p=>p.c.root.visible).map(p=>p.name),bang:L,chu:document.getElementById('c3dHost').shadowRoot.getElementById('on').textContent}"
def v(P,t): 
    try: print(t.ljust(52),json.dumps(P.js(PEO),ensure_ascii=False))
    except Exception as e: print(t,'LỖI',str(e)[:200])
HID="Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});const st=window.setTimeout;window.setTimeout=(f,t,...a)=>st(f,t===90000?700:t,...a);window.__raf=window.requestAnimationFrame;window.__Q=[];window.requestAnimationFrame=f=>{__Q.push(f);return 1};document.dispatchEvent(new Event('visibilitychange'));return 1"
BACK="delete document.hidden;window.requestAnimationFrame=window.__raf;__Q.splice(0).forEach(f=>window.requestAnimationFrame(f));document.dispatchEvent(new Event('visibilitychange'));return 1"
P=[]
try:
    if W=='cham':
        A=mk(9971,'a','Thầy Long',own=1); P.append(A); B=mk(9972,'b','Nguyễn Minh',wait_=9500); P.append(B); print(ready(A),ready(B)); time.sleep(1); v(A,'máy trò nối chậm, vừa vào'); time.sleep(5); v(A,'sau 5 giây nữa'); v(B,'  máy trò')
    if W=='an':
        A=mk(9971,'a','Thầy Long',own=1); P.append(A); B=mk(9972,'b','Nguyễn Minh'); P.append(B); print(ready(A),ready(B)); time.sleep(1.5); v(A,'cùng sảnh'); B.js(HID); time.sleep(2); v(A,'trò mở cửa sổ khác quá 90 giây'); B.js(BACK); time.sleep(1.5); v(A,'trò quay lại')
        B.js("PCUT();return 1"); time.sleep(1.5); v(B,'trò rớt mạng: máy trò'); v(A,'trò rớt mạng: máy Thầy'); B.js("PJOIN();return 1"); time.sleep(2.5); v(A,'trò có mạng lại: máy Thầy'); v(B,'  máy trò')
    if W=='khu':
        A=mk(9971,'a','Thầy Long',own=1); P.append(A); B=mk(9972,'b','Nguyễn Minh',track='gt'); P.append(B); print(ready(A),ready(B)); time.sleep(2); v(A,'trò ở Communication, Thầy ở IELTS'); v(B,'  máy trò')
    if W=='cung':
        A=mk(9971,'a','Thầy Long',own=1,by='u-long'); P.append(A); B=mk(9972,'b','Thầy Long',own=1,by='u-long',kind='phone'); P.append(B); print(ready(A),ready(B)); time.sleep(2); v(A,'cùng một tài khoản, hai máy'); v(B,'  máy kia')
    if W=='phang':
        A=mk(9971,'a','Thầy Long',own=1); P.append(A); B=mk(9972,'b','Nguyễn Minh',q='?web',h='#week-3'); P.append(B); print(ready(A)); [(time.sleep(1.5),v(A,'trò dùng trang web kiểu cũ')) for _ in range(5)]; print(B.js("return PLOG.last"))
    if len(sys.argv)>2:
        for i,p in enumerate(P): p.shot(T+'on2-%s-%d.jpg'%(W,i))
    for p in P: print('  lỗi',errs(p)[:2] and [e for e in errs(p) if '404' not in e][:3], p.js("return [PLOG.rej.slice(-2),PLOG.max,window.PERR||[]]"))
finally: done(*P)
