# Nâng cao độ ở cuối câu hỏi có/không khi giọng thu ra chưa lên đủ (TD-PSOLA). Chỉ đụng tới đoạn cuối.
import numpy as np
SR=24000
def f0s(a,hop=120):
    N=int(.036*SR);lo,hi=SR//420,SR//75;o=[]
    for c in range(0,len(a),hop):
        i=c-(N+hi)//2
        if i<0 or i+N+hi>=len(a): o.append(0);continue
        x=a[i:i+N];e=float((x*x).sum())
        if e/N<6e-5: o.append(0);continue
        L=np.arange(lo,hi+1,2);r=np.array([float((x*a[i+l:i+l+N]).sum())/np.sqrt(e*float((a[i+l:i+l+N]**2).sum())+1e-9) for l in L]);b=r.max()
        if b<.6: o.append(0);continue
        k=next(j for j in range(len(r)) if r[j]>.9*b and (j==0 or r[j]>=r[j-1]) and (j==len(r)-1 or r[j]>=r[j+1]));o.append(SR/L[k])
    return np.array(o,float)
def psola(a,fac,F,hop=120):
    """fac: hệ số cao độ tại mỗi khung hop"""
    v=F>0;g=np.interp(np.arange(len(F)),np.where(v)[0],F[v]) if v.any() else F
    P=[];p=0
    while p<len(a):
        f=g[min(len(g)-1,int(p/hop))];T=int(SR/f) if f>0 else 200
        if P:
            q=P[-1]+T
            if q>=len(a)-1: break
            s=max(P[-1]+1,q-T//5);e=min(len(a),q+T//5)
            q=s+int(np.argmax(a[s:e])) if F[min(len(F)-1,int(q/hop))]>0 else q
            P.append(q);p=q
        else: P.append(int(np.argmax(a[:T])));p=P[0]
    P=np.array(P);out=np.zeros(len(a)+4000);w=np.zeros(len(a)+4000);t=float(P[0])
    while t<P[-1]:
        i=int(np.argmin(np.abs(P-t)));T=int((P[min(i+1,len(P)-1)]-P[max(i-1,0)])/2) or 200;c=P[i];h=np.hanning(2*T+1);x0=c-T;s=max(0,-x0);e=min(2*T+1,len(a)-x0);d=int(t)-T
        for_=slice(max(0,d+s),d+e);k=for_.start-(d+s);out[for_]+=a[x0+s+k:x0+e]*h[s+k:e];w[for_]+=h[s+k:e]
        t+=T/fac[min(len(fac)-1,int(t/hop))]
    y=out[:len(a)]/np.maximum(w[:len(a)],.35);y[:P[0]]=a[:P[0]];return y.astype(np.float32)
def rise(a,up=6.0,span=.42):
    """đoạn có thanh cuối câu đi lên khoảng `up` nửa cung"""
    F=f0s(a);v=np.where(F>0)[0]
    if len(v)<20: return a
    e=v[-1];n=int(span*SR/120);s=max(v[0],e-n);m=np.median(F[v]);cur=12*np.log2(np.maximum(F,1)/m);base=float(np.median(cur[v[(v>=s)&(v<s+n//3)]])) if ((v>=s)&(v<s+n//3)).any() else 0
    base=max(-3.5,min(base,1));fac=np.ones(len(F))
    for i in range(s,len(F)):
        u=min(1,(i-s)/max(1,e-s));want=base+up*u**1.3;c=cur[i] if F[i]>0 else None
        if c is None: fac[i]=fac[i-1];continue
        k=min(1,(i-s)/(n*.25));fac[i]=2**((k*(want-c))/12)
    fac=np.convolve(np.pad(fac,4,'edge'),np.ones(9)/9,'valid');fac=np.clip(fac,.75,1.55);y=psola(a,fac,F);z=s*120-240;x=np.clip((np.arange(len(a))-z)/480,0,1);return (a*(1-x)+y*x).astype(np.float32)
