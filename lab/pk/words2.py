# đọc từ trong câu dẫn rồi cắt lấy riêng từ: tự nhiên hơn, không bị đuôi lạ
import sys,json,re,os,numpy as np
sys.path.insert(0,'/tmp/pk'); sys.path.insert(0,'/tmp/vx'); sys.path.insert(0,'/tmp/kho'); sys.path.insert(0,'/tmp/kho/play')
from kk import tts,style; from asr import asr; from post import trim; from bank import V as VOC
SR=24000; S={'wf':(style({'bf_emma':1},{'bf_emma':.7,'af_heart':.3},1.0),.9),'wm':(style({'bm_george':1},{'bm_george':.7,'bm_fable':.3},1.0),.92)}
norm=lambda s:re.sub(r'[^a-z ]','',s.lower().replace('-',' ')).strip()
UK={'jeopardize':'jeopardise','revolutionize':'revolutionise','revitalize':'revitalise','minimize':'minimise','artifact':'artefact'}
def fix(t):
    for k,q in UK.items(): t=t.replace(k,q)
    return t
def pauses(a):
    n=int(.01*SR); e=np.array([np.sqrt(np.mean(a[i:i+n]**2)) for i in range(0,len(a)-n,n)]); q=e<e.max()*.035; o=[]; i=0
    while i<len(q):
        if q[i]:
            j=i
            while j<len(q) and q[j]: j+=1
            o.append((i,j)); i=j
        else: i+=1
    return o,len(q)
def word(w,vo):
    best=None
    for fr,sp in (('Here is the next word: {}.',1),('The next word on the list is, {}.',1),('Here is the next word: {}.',.93),('Please repeat after me: {}.',1),('The next word on the list is, {}.',.93)):
        s,b=S[vo]; a,sr=tts(fr.format(w),s,True,b*sp); a=trim(a,sr); h=fix(norm(asr(a,sr) or '')); ok=h.endswith(norm(w)); P,n=pauses(a); P=[p for p in P if p[1]-p[0]>=7 and p[0]>25 and p[1]<n-12]
        if not P: continue
        p=max(P,key=lambda p:p[1]-p[0]) if ':' in fr or ',' in fr else P[-1]; c=a[max(0,(p[1]-3)*int(.01*SR)):]; d=len(c)/SR
        g=fix(norm(asr(np.concatenate([a[:(p[0]+4)*240],np.zeros(3000,np.float32),c]),sr) or '')).endswith(norm(w)); sc=(2 if ok else 0)+(1 if g else 0)-(1 if d>1.9 or d<.25 else 0)
        if best is None or sc>best[0]: best=(sc,c,h[-30:],round(d,2))
        if sc>=3: break
    return best
if __name__=='__main__':
    os.makedirs('/tmp/pk/au/w',exist_ok=True); bad=[]
    for i,v in enumerate(VOC):
        f='/tmp/pk/au/w/'+v['w'].replace(' ','_')+'.npy'
        if os.path.exists(f): continue
        sc,c,h,d=word(v['w'],'wf' if i%2 else 'wm'); np.save(f,c)
        if sc<3: bad.append((v['w'],sc,h,d)); print('?',v['w'],sc,h,d,flush=True)
        elif i%10==0: print(i,v['w'],d,flush=True)
    print('XONG, chưa chắc:',len(bad))
