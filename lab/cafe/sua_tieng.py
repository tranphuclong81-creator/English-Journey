# đọc lại các câu nghe chưa rõ: thử nhiều lần, hai bộ nghe cùng chấm, chọn lần rõ nhất rồi ghi vào kho của gen_d2
import sys,os,re,json,hashlib,time,numpy as np,librosa
sys.path[:0]=['/tmp/kho/play','/tmp/tts','/tmp/vx','/tmp/cafe']
import importlib.util
src=open('/tmp/cafe/nghe2.py').read().split("M=json.load")[0]; exec(src)
from st import say; from an import f0stat; from asr import asr; from post import trim; import gen_d2; from gen_d2 import VO,HOT,COLD,SOFT,CA,SR
VO['F4k']=(3,.86)
N={'0':'zero','1':'one','2':'two','3':'three','4':'four','5':'five','6':'six','7':'seven','8':'eight','9':'nine','10':'ten','15':'fifteen','20':'twenty','50':'fifty'}
def nm(t):
    t=t.lower().replace("’","'"); t=re.sub(r"[^a-z0-9' ]",' ',t); w=[N.get(x,x) for x in t.split()]; w=['ok' if x=='okay' else 'mum' if x in('mom','mam') else x for x in w]; return [x for x in w if x not in('hmm','hm','um','mm','ah','oh')]
def er(a,b):
    a,b=nm(a),nm(b); d=list(range(len(b)+1))
    for i,x in enumerate(a,1):
        p,d[0]=d[0],i
        for j,y in enumerate(b,1): p,d[j]=d[j],min(d[j]+1,d[j-1]+1,p+(x!=y))
    return d[-1]/max(1,len(a))
import glob
sys.path.insert(0,'/home/claude/english-journey/lab/cafe')
from talk import D,GEN,CHEF,MIA,BAR,BAROK,ITEM,extra; import gen as G; from cook import C,W,END
AL={}
for k,t in MIA.items(): AL[('base',k)]=('F3',t[0],t[2])
for k,t in CHEF.items(): AL[('base','b_'+k)]=('M2',t[0],t[2])
for i,t in enumerate(BAROK): AL[('base',f'r{i}')]=('F3',t[0],t[2])
for q in D:
    for k,v,tx,em in G.lines(q): AL[(q['id'],k)]=(v,tx,em)
for q in C:
    for k,v,tx,em in G.clines(q): AL[('ck_'+q['id'],k)]=(v,tx,em)
bad=json.load(open('/tmp/cafe/bad2.json')); todo={}
for id,k,v,tx,h,e in bad:
    if er(tx,h)<.05 or (id,k) not in AL: continue
    todo[AL[(id,k)]]=(id,k)
print(len(todo),'câu đọc lại'); t0=time.time(); left=[]
SPELL={'s_wifi':"It's hello, two, zero, two, six.",'o_book_0':'Mum, look! Balloons!'}
for (v,tx,em),(id,k) in todo.items():
    sid,sp0=VO[v]; sp=(1.3 if em in HOT else 1.06 if em in COLD else 1.12 if em in SOFT else 1.2)*sp0; h=hashlib.sha1(f'{sid}|{sp}|{tx}'.encode()).hexdigest()[:12]; f=f'{CA}/{h}'; best=None
    tt=SPELL.get(k,tx)
    for n,(ks,seed) in enumerate([(1,11),(.94,27),(.9,63),(.94,95),(.9,7),(.86,19),(.94,41),(.86,77),(.9,123),(.82,5),(.86,31),(.82,58)]):
        a0,sr=say(tt,sid,sp*ks,10,seed); a=trim(a0,sr); 
        if v=='F4k': x16=librosa.resample(librosa.resample(a,orig_sr=int(sr*1.19),target_sr=sr),orig_sr=sr,target_sr=16000)
        else: x16=librosa.resample(a,orig_sr=sr,target_sr=16000)
        h1=hear(x16.astype(np.float32)); h2=asr(x16,16000); e1,e2=er(tx,h1),er(tx,h2); st=f0stat(a,sr); sc=e1*20+min(e2,1)*8+abs(1-ks)*3+max(0,len(a)/sr-len(tx.split())*.6-1)*1.0
        if best is None or sc<best[0]: best=(sc,a,e1,e2,h1,h2,st,seed,ks)
        if best[2]<.01 and best[3]<.01: break
    sc,a,e1,e2,h1,h2,st,seed,ks=best; np.save(f+'.npy',a.astype(np.float32)); json.dump({'e':round(e1,3),'h':h1,'f0':st,'seed':seed},open(f+'.json','w')); 
    print(id,k,v,'|',tx,'|',h1,'|',h2,'|',round(e1,2),round(e2,2),'x',ks,'lần',n+1,flush=True)
    if e1>.05: left.append((id,k,tx,h1,h2))
print('còn lệch',len(left),round(time.time()-t0),'giây')
