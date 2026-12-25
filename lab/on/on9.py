# em nào mở web cũng phải có trên bảng, dù đang đứng ở đâu. python3 on9.py cong|thu|tai|nen
from ph2 import *
W=sys.argv[1]
RL="const h=document.getElementById('c3dHost'),r=h&&h.shadowRoot.getElementById('roll');return r?[r.querySelector('button span').textContent].concat([...r.querySelectorAll('.p')].map(b=>b.querySelector('b').textContent+' | '+b.querySelector('em').textContent+' | '+b.querySelector('i').textContent)):null"
def rl(t): print(t.ljust(40),json.dumps(A.js(RL),ensure_ascii=False))
A=B=None
try:
    A=mk(9971,'a','Thầy Long',own=1); print(ready(A)); pop(A)
    GATE="try{sessionStorage.removeItem('i8-gate')}catch(e){}"
    HID="Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});Object.defineProperty(document,'visibilityState',{configurable:true,get:()=>'hidden'});window.requestAnimationFrame=()=>1;"
    if W in('cong','che'):
        B=mk(9972,'b','Nguyễn Minh',pre={'cong':GATE,'che':GATE+HID}[W])
        for i in range(5): time.sleep(2); rl('sau %d giây'%(2*i+2))
    if W=='tat': # máy trò không vào được phòng chung: phải tự ghi chỗ đứng vào sổ, bảng Thầy vẫn thấy
        B=mk(9972,'b','Nguyễn Minh',none=1,db=1); print('trò',ready(B)); time.sleep(1); pop(B)
        FEED="const r=%s;const id='u-b-0123456789abcdef0123456789';window.I8_ROOMLIST=()=>r?[{id,name:'Nguyễn Minh',mine:false,own:false,at:r.at,w3:r.w3||null,status:r.status}]:[];return 1"
        get=lambda: B.js("const d=(PDB['room']||{})['u-b-0123456789abcdef0123456789'];return d?{at:d.at,w3:d.w3,status:d.status}:null")
        time.sleep(8); d=get(); print('sổ',json.dumps(d,ensure_ascii=False)); A.js(FEED%json.dumps(d)); time.sleep(2.6); rl('bảng Thầy'); B.js(D+".goRoom(16);return 1"); time.sleep(13); d=get(); print('đổi phòng, sổ',json.dumps(d,ensure_ascii=False)); A.js(FEED%json.dumps(d)); time.sleep(2.6); rl('bảng Thầy'); A.js("document.getElementById('c3dHost').shadowRoot.querySelector('#rl .p').click();return 1"); time.sleep(.3); print(A.js("return document.getElementById('c3dHost').shadowRoot.getElementById('note').textContent"))
    if W=='cu': # máy giữ bản cũ: chỉ có giờ ghi sổ, đồng hồ lệch 5 phút; một máy có trong phòng nhưng chưa gửi gì
        A.js("window.__k=0;window.I8_ROOMLIST=()=>[{id:(C3D.inst.dbg,'d1'),name:'Thử Một',mine:false,own:false,at:new Date(Date.now()-60000).toISOString(),w3:null},{id:'x2',name:'Thử Hai',at:new Date(Date.now()-300000+(window.__k)).toISOString(),w3:null},{id:'x3',name:'Thử Ba',at:'2026-12-20T00:00:00Z',w3:null},{id:'t',name:'Thầy Long',own:true,at:new Date().toISOString()}];return 1"); time.sleep(2.6); rl('bản cũ')
        A.js("const L=I8_ROOMLIST(),q=JSON.parse(JSON.stringify(L));q[1].at='2026-12-25T00:00:01Z';window.I8_ROOMLIST=()=>q;return 1"); time.sleep(2.6); rl('máy lệch giờ vừa ghi sổ')
        urllib.request.urlopen(urllib.request.Request('http://127.0.0.1:%d/botr'%RP,data=json.dumps({'by':'x9','p':{},'bot':1}).encode(),method='POST')).read(); time.sleep(1); rl('thêm máy chưa gửi tin')
    if B: print('trò gửi',B.js("return [PLOG.send,PLOG.last||null,PLOG.rej,PLOG.xau||null]"),[e for e in errs(B) if '404' not in e][:3])
    print([e for e in errs(A) if '404' not in e][:3]); A.shot(T+'on9-thay-%s.jpg'%W)
finally: done(*[p for p in(A,B) if p])
