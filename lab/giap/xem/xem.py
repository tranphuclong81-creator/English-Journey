# chụp thú vừa nặn, nhiều con một lần: python3 xem.py cổng tên1,tên2 [góc] [có người 1/0] [rộng cao]  -> tg/z_<tên>.jpg
import sys,base64; sys.path.insert(0,'/private/tmp/claude-501/s/927397764378/scratchpad/world/tg')
from w import *
port,N=int(sys.argv[1]),sys.argv[2].split(','); V=json.loads(sys.argv[3]) if len(sys.argv)>3 and sys.argv[3] else [[0,.06,9.6,2.0],[.75,.1,9.6,2.0],[-1.2,.1,9.6,2.0],[.12,.04,4.4,2.8]]
man=int(sys.argv[4]) if len(sys.argv)>4 else 1; W,H=(int(sys.argv[5]),int(sys.argv[6])) if len(sys.argv)>6 else (470,470)
P=Page(port,T+'p%d'%port,'800,600')
try:
    P.go('http://localhost:8768/w2/lab/giap/xem/index.html'); wait(P,'window.ok',20)
    for k in N:
        for f in {'rong':['rong_than','rong_dau','rong_chan','rong_may'],'ran':['ran_than','ran_dau','ran_co']}.get(k,[k]): P.js("return new Promise(r=>{const s=document.createElement('script');s.src='../../../lab/giap/hinh/%s.js?'+Math.random();s.onload=()=>r(1);s.onerror=()=>r(0);document.head.append(s)})"%f)
        d=P.js("return shot(['%s'],%s,%d,%d,%d)"%(k,json.dumps(V),W,H,man)); open(T+'z_%s.jpg'%k,'wb').write(base64.b64decode(d.split(',')[1]))
    print('xong',[e for e in errs(P)][:4])
finally: P.close()
