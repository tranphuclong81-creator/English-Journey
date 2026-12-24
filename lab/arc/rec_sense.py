# Thu "Cùng chữ, khác ý": mỗi câu một chữ được nhấn. VX=.. FF=.. python rec_sense.py <thư mục ra>
import sys,os,re,json
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H+'/../kho/play/long')
AR=sys.argv[1:];sys.argv=sys.argv[:1]
import numpy as np, rec_long as r, bend
from rec import SR,style,tts,trim,asr,wer
def items():
    c=v=s=None
    for l in open(H+'/sense.txt',encoding='utf8'):
        l=l.rstrip('\n')
        if not l or l[:2]=='# ': continue
        if l[0]=='=': c=l[1:].split('|');continue
        if l[0]=='>': v,s=l[1:].split('|');continue
        p=l.split('|');yield dict(lv=c,v=v,s=s,h=int(p[0]),o=[p[1]]+[x.strip() for x in p[2].split(' / ')],w=p[3])
def spans(a,s):
    W=r.words(a);T=s.split()
    return [(max(0,x[1]),x[2]) for x in W] if len(W)==len(T) else None
def focus(a,sp,h):
    """nâng cao độ, độ to ở chữ được nhấn, ép phẳng phần sau"""
    F=bend.f0s(a);v=np.where(F>0)[0]
    if len(v)<15: return a
    m=np.median(F[v]);t=np.arange(len(F))*120/SR;s,e=sp[h];c=12*np.log2(np.maximum(F,1)/m);w=np.zeros(len(F));vi=[i for i in v if s<=t[i]<=e]
    if not vi: return a
    pk=max(c[i] for i in vi);up=np.clip(6.5-pk,0,6);k=np.exp(-((t-(s+e)/2)/max(.09,(e-s)/2))**2);w+=up*k
    for i in v:
        if t[i]>e: w[i]+=min(0,-1.5-c[i])*min(1,(t[i]-e)/.08)*.85
        elif t[i]<s-.02: w[i]+=(0-c[i])*.5*min(1,(s-t[i])/.08)
    q=np.interp(np.arange(len(F)),v,w[v]);q=np.convolve(np.pad(q,5,'edge'),np.ones(11)/11,'valid');y=bend.psola(a,np.clip(2**(q/12),.7,1.5),F)
    ts=np.arange(len(y))/SR;g=1+.35*np.exp(-((ts-(s+e)/2)/max(.1,(e-s)/2))**2)-.32*np.clip((ts-e)/.1,0,1);return (y*g).astype(np.float32)
def prom(a,sp):
    F=bend.f0s(a);t=np.arange(len(F))*120/SR;m=np.median(F[F>0]);o=[]
    for s,e in sp:
        z=F[(t>=s)&(t<=e)&(F>0)];x=a[int(s*SR):int(e*SR)];o.append((12*np.log2(np.percentile(z,85)/m) if len(z) else -9)+8*np.log10(np.sqrt(np.mean(x**2))+1e-6 if len(x) else 1e-6))
    return np.array(o)
if __name__=='__main__':
    O=AR[0];os.makedirs(O,exist_ok=True)
    for n,q in enumerate(items()):
        f=O+'/z%02d'%n
        if os.path.exists(f+'.json'): continue
        tb,pr,g,sp0,br=r.V[q['v']];T=q['s'].split();best=None
        mk=' '.join('[%s](%s)%s'%(re.sub(r'[.!?]','',w),'+2' if i==q['h'] else '-1',re.sub(r"[^.!?]",'',w)) if re.match(r"^[A-Za-z']+[.!?]?$",w) else w for i,w in enumerate(T))
        for k,(gg,ks) in enumerate(((1,.95),(1.2,.92),(1.1,.98),(1.35,.95))):
            a=trim(tts(r.g2p(mk,br),style(tb,pr,g*gg),sp0*ks));e=wer(q['s'],asr(a));S=spans(a,q['s'])
            if S is None: continue
            y=focus(a,S,q['h']);e2=wer(q['s'],asr(y));P=prom(y,S);d=P[q['h']]-max(P[i] for i in range(len(T)) if i!=q['h']);sc=min(d,6)-20*max(e2,0)
            if best is None or sc>best[0]: best=(sc,d,e2,y,S)
        if best is None: print('HỎNG',q['s'],q['h']);continue
        sc,d,e2,y,S=best;np.save(f+'.npy',y);json.dump(dict(q=q,d=float(d),e=float(e2),S=S,c=r.contour(y)),open(f+'.json','w'));print(n,'%.1f'%d,'wer%.2f'%e2,q['s'],'→',T[q['h']],flush=True)
