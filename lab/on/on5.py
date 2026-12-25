# đo độ mượt: trò đi vòng vòng thật, Thầy nhìn. python3 on5.py lag jit
from ph2 import *
lag,jit=int(sys.argv[1]),int(sys.argv[2]); SO=len(sys.argv)>3 # thêm chữ so: máy trò không có phòng chung
A=mk(9971,'a','Thầy Long',own=1,lag=lag,jit=jit,db=2 if SO else 0); B=mk(9972,'b','Nguyễn Minh',lag=lag,jit=jit,none=int(SO),db=2 if SO else 0)
REC="const d="+D+";const p=[...d.peers.values()][0];window.__T=[];let n=0;const f=t=>{__T.push([t,p.x,p.z]);if(n++<330)requestAnimationFrame(f)};requestAnimationFrame(f);return 1"
try:
    ready(A); ready(B); wait(A,"[..."+D+".peers.values()].length",8); pop(A); pop(B); B.js(D+".me.x=-3;"+D+".me.z=14;"+D+".yaw=0;return 1"); time.sleep(6 if SO else 1.2)
    later(A);later(B);
    k=lambda c,u: B.js("window.dispatchEvent(new KeyboardEvent('key%s',{code:'%s'}));return 1"%(u,c))
    k('KeyD','down'); time.sleep(2.6 if SO else .7); A.js(REC); time.sleep(1.0); k('KeyD','up'); k('KeyA','down'); time.sleep(1.6); k('KeyA','up'); k('KeyD','down'); time.sleep(1.6); k('KeyD','up'); time.sleep(1.6)
    T1=A.js("return __T"); 
    import statistics as st
    V=[]
    for (t0,x0,z0),(t1,x1,z1) in zip(T1,T1[1:]):
        if t1>t0: V.append((((x1-x0)**2+(z1-z0)**2)**.5/(t1-t0)*1000,t1-T1[0][0],x1-x0))
    mid=st.median([v for v,_,_ in V if v>.4]); ed=[t for (v,t,x) in V if v>.4]; turn=[b[1] for a,b in zip(V,V[1:]) if abs(b[1]-a[1])<40 and a[2]*b[2]<-1e-9]
    # quay đầu thật: chỗ đổi chiều đi; bỏ 280 ms hai bên, bỏ đầu và cuối
    ok=[(v,t) for v,t,_ in V if ed[0]+350<t<ed[-1]-350 and all(abs(t-q)>280 for q in turn)]
    mv=[v for v,_ in ok]; print('lag %d±%d: tốc độ giữa %.2f m/s, lệch chuẩn %.0f%%, nhanh nhất %.2f, khựng %d/%d khung, đổi chiều %d lần'%(lag,jit,mid,100*st.pstdev(mv)/mid,max(mv),sum(v<mid*.35 for v in mv),len(mv),len(turn)))
finally: done(A,B)
