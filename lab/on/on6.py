# đông người: python3 on6.py kind port n slow  : n em (thử) đi lại trên đảo, đo khung hình máy đang xem
from ph2 import *
import threading,math,random
k,port,n,slow=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),float(sys.argv[4]); A=mk(port,'a','Học sinh A',own=0,kind=k,slow=slow)
FP="return new Promise(r=>{const T=[];let l=performance.now(),e=l+5000;const f=t=>{const n=performance.now();T.push(n-l);l=n;n<e?requestAnimationFrame(f):r([+(1000*T.length/T.reduce((a,b)=>a+b,0)).toFixed(1),+Math.max(...T.slice(3)).toFixed(0),T.filter(x=>x>50).length])};requestAnimationFrame(f)})"
go=True
def crowd():
    a=[random.random()*6.3 for _ in range(n)]; t0=time.time(); S=[43,41,12,45,46,47,48,49,3,5,20,30]
    while go:
        t=time.time()-t0
        for i in range(n):
            q=a[i]+t*.35; R=5+i%5*1.3; bot(str(i),'Thử %d'%(i+1),5,(round(math.sin(q)*R,2),round(math.cos(q)*R+1,2),round(q+1.57,2)),w=1,c=int(t*1000),l=[S[i%12],i%8,i%3,i%8,i%6,0,(i*5)%12,(i*3)%8])
        time.sleep(.1)
try:
    ready(A); time.sleep(1.5); pop(A); print(k,'chậm %gx'%slow,'một mình: [fps, khung lâu nhất ms, số khung >50ms]',A.js(FP))
    th=threading.Thread(target=crowd,daemon=True); th.start(); wait(A,D+".peers.size>=%d"%n,20); time.sleep(4); print('  %d bạn đi lại'%n,A.js(FP),'vẽ',A.js("const i="+D+".info.render;return [i.calls,i.triangles]")); A.shot(T+'on6-%s.jpg'%k)
    go=False; print([e for e in errs(A) if '404' not in e][:3])
finally: go=False; done(A)
