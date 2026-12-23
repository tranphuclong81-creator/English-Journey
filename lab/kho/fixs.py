# câu ngắn đọc kèm câu đệm trước và sau rồi cắt lấy phần giữa: hết tiếng thừa ở cuối câu
import sys,json,os,hashlib,numpy as np
from gen_kho import *
CAR=[('All right.','Thank you.'),('Well, OK then.','And that is all.'),('Yes, of course.','Now, let us see.'),('Hello there.','See you soon.'),('That is fine.','We can start now.')]
def gaps(a,sr,mn=.13,th=.012):
    n=int(.01*sr); e=np.array([np.abs(a[i:i+n]).max() for i in range(0,len(a)-n,n)]); q=e<th; G=[]; i=0
    while i<len(q):
        if q[i]:
            j=i
            while j<len(q) and q[j]: j+=1
            if (j-i)*.01>=mn and i>5 and j<len(q)-2: G.append((i*n,j*n))
            i=j
        else: i+=1
    return G
def mid(v,t):
    s,sp,br=st(v); best=None
    for a0,b0 in CAR:
        for k in (1,.94):
            a,sr=tts(a0+' '+t+' '+b0,s,br,sp*k); G=gaps(a,sr)
            nin=t.count(',')
            if len(G)<2: continue
            # ranh giới: khoảng lặng đầu tiên và khoảng lặng cuối cùng
            for g1 in G[:2]:
                for g2 in G[::-1][:2]:
                    if g2[0]<=g1[1]: continue
                    x=a[max(0,g1[1]-int(.03*sr)):g2[0]+int(.06*sr)].copy(); n=int(.008*sr); x[:n]*=np.linspace(0,1,n); m=int(.05*sr); x[-m:]*=np.linspace(1,0,m)**1.5
                    if len(x)<.15*sr: continue
                    h=asr(x,sr); e=wer(t,h)
                    if best is None or e<best[1]-.01: best=(x,e,h)
            if best and best[1]<=.01: return best
    return best
def key(v,t):
    tx=t
    for a,b in PH: tx=re.sub(a,b,tx)
    return hashlib.sha1((v+'|'+tx+'|'+str(V[v])).encode()).hexdigest()[:12]
if __name__=='__main__':
    todo=[]
    for f in sorted(os.listdir(CA)):
        if f.endswith('.json'):
            m=json.load(open(f'{CA}/{f}'))
            if m['e']>.06 and len(m['t'].split())<=5: todo.append((m['v'],m['t'],m['e'],m.get('h')))
    print(len(todo))
    for v,t,e,h in todo:
        b=mid(v,t)
        if b and b[1]<e-.01:
            f=f'{CA}/{key(v,t)}'; assert os.path.exists(f+'.npy'),(v,t); np.save(f+'.npy',b[0].astype(np.float32)); m={'v':v,'t':t,'e':round(b[1],3),'mid':1}
            if b[1]>.12: m['h']=b[2]
            json.dump(m,open(f+'.json','w')); print('sửa',v,'|',t,'|',h,e,'→',b[2],round(b[1],2),f'{len(b[0])/SR:.2f}s',flush=True)
        else: print('giữ',v,'|',t,'|',h,e,'| thử được:',b and (b[2],round(b[1],2)),flush=True)
