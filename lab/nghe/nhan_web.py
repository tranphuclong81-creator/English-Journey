# Đóng gói câu nhấn và câu hỏi (gen_nhan.py) thành hai băng nh1 (Dễ, Vừa), nh2 (Khó, Siêu khó); tính đường lên xuống giọng cho câu trong kho từ.
# Kết quả: audio/nghe/nh1.mp3, nh2.mp3 và moc-nhan.json (web.py đọc tệp này)
import sys,os,re,json,random,numpy as np
H=os.path.dirname(os.path.abspath(__file__)); W='/home/claude/english-journey'; sys.path[:0]=[H,W+'/lab/voice',W+'/lab/bank']
from vo import *; from bank import load
AB='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
enc=lambda o:''.join('-' if x is None else AB[max(0,min(51,round(x*2)+26))] for x in o); dec=lambda p:[None if c=='-' else (AB.index(c)-26)/2 for c in p]
def contour(a,sr=24000,fps=20):
    N=int(.05*sr);Hp=sr//fps;lo,hi=sr//440,sr//72;F=[];G=np.arange(lo,hi+1,2)
    for c in range(Hp//2,len(a),Hp):
        i=c-(N+hi)//2
        if i<0 or i+N+hi>=len(a): F.append(0);continue
        x=a[i:i+N]-a[i:i+N].mean();e=float(np.sqrt((x*x).mean()))
        if e<.01: F.append(0);continue
        q=(x*x).sum();r=np.array([float((x*a[i+l:i+l+N]).sum()/np.sqrt(q*(a[i+l:i+l+N]**2).sum()+1e-9)) for l in G]);b=r.max()
        if b<.5: F.append(0);continue
        k=next(j for j in range(len(r)) if r[j]>.9*b and (j==0 or r[j]>=r[j-1]) and (j==len(r)-1 or r[j]>=r[j+1]));F.append(sr/(lo+2*k))
    F=np.array(F);v=F[F>0]
    if len(v)<4: return [None]*len(F)
    m=np.median(v);o=[12*np.log2(x/m) if x>0 else None for x in F];o=[None if x is None or abs(x)>13 else x for x in o];q=[]
    for i,x in enumerate(o):
        w=[z for z in (o[i-1] if i else None,x,o[i+1] if i+1<len(o) else None) if z is not None]; q.append(None if x is None or len(w)==1 else float(np.median(w)))
    return q
rng=lambda p:(lambda v:max(v)-min(v) if len(v)>5 else 0)([x for x in dec(p) if x is not None]); trimp=lambda p:p.strip('-')
def endmove(p):
    v=[x for x in dec(p) if x is not None]; return 0 if len(v)<6 else sum(v[-3:])/3-sum(v[-8:-3])/5
def shape(p,n=16):
    v=dec(p);i=[k for k,x in enumerate(v) if x is not None];v=v[i[0]:i[-1]+1];L=[];last=v[0]
    for x in v: last=x if x is not None else last;L.append(last)
    return [L[int(k*(len(L)-1)/(n-1))] for k in range(n)]
def dist(a,b): A,B=shape(a),shape(b);return (sum((x-y)**2 for x,y in zip(A,B))/16)**.5
N=[q for q in json.load(open('/tmp/lis/nhan/nhan.json'))]; O=dict(Z={},Y={},T={},M={},V={}); PK={}
def put(t,i):
    s='nh1' if t<3 else 'nh2'; P=PK.setdefault(s,dict(X=[gap(.12)],t=.12)); a=lvl(np.load(f'/tmp/lis/nhan/{i:03d}.npy').astype(np.float32)); r=[round(P['t'],3),round(P['t']+len(a)/SR,3)]; P['X']+=[a,gap(.3)]; P['t']+=len(a)/SR+.3; return s,r
ALL=[]; MEAN={}
for q in N:
    if q['k']=='Z': MEAN.setdefault(q['s'],[]).append(q['m'])
for i,q in enumerate(N):
    if not q.get('ok'): continue
    s,t=put(q['t'],i); p=enc(q['c']); x=dict(src=s,t=t,s=q['s'],p=p); L=str(q['t']); ALL.append(dict(x,lv=q['t'],h=q.get('h')))
    if q['k']=='Z':
        G=O['Z'].setdefault(L,[]); g=next((z for z in G if z['s']==q['s']),None)
        if not g: g=dict(s=q['s'],src=s,V=[],A=MEAN[q['s']]); G.append(g)
        g['V'].append([q['h'][0],t,p,q['m']])
    elif q['k']=='Y': O['Y'].setdefault(L,[]).append(dict(x,st=q['h']))
    else: O['T'].setdefault(L,[]).append(dict(x,a=q['a']))
for L in O['Z']: O['Z'][L]=[g for g in O['Z'][L] if len(g['V'])>1 and len(g['A'])>2]
for s,P in PK.items(): mp3(P['X'],f'{W}/audio/nghe/{s}.mp3'); print(s,round(P['t']),'giây')
# câu trong kho từ: đường giọng cho M, V và câu kể cho T
MK=json.load(open('/tmp/lis/bank.json'))['S']; nT=0
for b in load():
    m=MK.get(b['w'])
    if not m: continue
    a,_=say(m[3],b['s']); p=enc(contour(a)); ALL.append(dict(src=m[0],t=[round(m[1],2),round(m[2],2)],s=b['s'],p=p,lv=b['lv'],bank=1))
R=random.Random(5)
for x in ALL:
    n=len(x['s'].split()); L=str(x['lv']); d=x['t'][1]-x['t'][0]; base=dict(src=x['src'],t=x['t'],s=x['s'],p=trimp(x['p'])) if x['p'].strip('-') else None
    if not base: continue
    if x.get('bank') and not x['s'].endswith('?') and endmove(x['p'])<-1.4 and n<=11: O['T'].setdefault(L,[]).append(dict(src=x['src'],t=x['t'],s=x['s'],p=x['p'],a='f')); nT+=1
    if 3<=n<=12 and rng(x['p'])>=5 and x['p'].count('-')<len(x['p'])*.62:
        lo=[0,4.6,4.0,3.4,2.9][x['lv']]; pool=[z['p'] for z in ALL if z['s']!=x['s'] and z['p'].strip('-') and abs(len(trimp(z['p']))-len(base['p']))<=len(base['p'])*.35 and rng(z['p'])>=4]; R.shuffle(pool); X=[]
        for z in pool[:220]:
            if dist(z,x['p'])>lo and all(dist(z,q)>lo*.8 for q in X): X.append(trimp(z))
            if len(X)==5: break
        if len(X)>=3: v=shape(x['p']);pk=v.index(max(v));e=endmove(x['p']); O['M'].setdefault(L,[]).append(dict(base,x=X,w='Giọng cao nhất ở '+('đầu' if pk<5 else 'giữa' if pk<11 else 'cuối')+' câu, rồi '+('kết thúc đi lên.' if e>1 else 'kết thúc đi xuống.' if e<-1 else 'giữ gần như bằng ở cuối.')))
    if 1.0<=d<=3.1 and n<=10 and rng(x['p'])>=5.5 and x['p'].count('-')<len(x['p'])*.5: O['V'].setdefault(L,[]).append(dict(base,st=x.get('h') or []))
json.dump(O,open(H+'/moc-nhan.json','w'),ensure_ascii=False); print({k:{l:len(v) for l,v in sorted(d.items())} for k,d in O.items()},'câu kể thêm',nT)
