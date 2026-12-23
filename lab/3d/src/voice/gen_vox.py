import json,sys,os,re,hashlib,numpy as np,soundfile as sf,time
from kk import tts,g2p; from roles import role,R; from asr import asr; from post import trim,pitch,mp3; from reads import read; from words import segs,norm,CAR
OUT='/tmp/vx/out'; os.makedirs(OUT,exist_ok=True)
UK=[('savoury','savory'),('flavour','flavor'),('favourite','favorite'),('colour','color'),('fibre','fiber'),('travelling','traveling'),('cosy','cozy'),('neighbour','neighbor'),('programme','program'),('mum','mom'),('okay','ok'),('takeaway','take away'),('mouthwatering','mouth watering'),('hotpot','hot pot'),('homecooked','home cooked'),('homemade','home made'),('goto','go to'),('chili','chilli'),('twenty fifth','25th'),('thirty','30'),('twenty','20'),('fifteen','15'),('gonna','going to'),('sunripened','sun ripened'),('sweetcorn','sweet corn')]
def nz(s):
    s=re.sub(r'\[([^\]]+)\]\([^)]*\)',r'\1',s); s=s.lower().replace('-',' ').replace("’","'").replace("'",''); s=re.sub(r'[^a-z0-9 ]',' ',s); s=re.sub(r'\s+',' ',s).strip()
    for a,b in UK: s=s.replace(a,b)
    return s.split()
def wer(a,b):
    a,b=nz(a),nz(b); d=list(range(len(b)+1))
    for i,x in enumerate(a,1):
        p,d[0]=d[0],i
        for j,y in enumerate(b,1): p,d[j]=d[j],min(d[j]+1,d[j-1]+1,p+(x!=y))
    return d[len(b)]/max(1,len(a))
mood=lambda t:'ask' if t.rstrip().endswith('?') else 'joy' if '!' in t else 'warm'
def line(r,t,tries=5):
    best=None
    for sp,calm,tx in ((1,0,t),(.95,0,t),(1,1,t),(1.04,1,t),(.96,2,t.replace('...',',').replace('!','.')))[:tries]:
        st,s0,k=role(r,mood(tx),calm); a,sr=tts(tx,st,True,s0*sp/k); a=pitch(trim(a,sr),sr,k); e=wer(t,asr(a,sr))
        if best is None or e<best[0]-.02: best=(e,a,sr)
        if e<=.08: break
    return best
def word(r,t,w):
    st,s0,k=role(r,'warm'); W=t if t.startswith('[') else t[0].upper()+t[1:]; g=norm(w).replace(' ',''); best=None
    for c in CAR:
        for s in (.94,.88):
            a,sr=tts(c.format(w=W),st,True,s/k); S=[x for x in segs(a,sr,-38,.09) if x[0]>.45*sr]
            if not S: continue
            x,y=S[0][0],S[-1][1]; q=a[max(0,x-int(.035*sr)):min(len(a),y+int(.1*sr))].copy(); n=int(.008*sr); q[:n]*=np.linspace(0,1,n); m=int(.06*sr); q[-m:]*=np.linspace(1,0,m)
            z=np.zeros(int(.35*sr),np.float32); h2=norm(asr(np.concatenate([q,z,q]),sr)).replace(' ',''); h1=norm(asr(q,sr)).replace(' ',''); ok=(h2 in (g,g+g))+(h1==g); c2=(ok,-abs(len(q)/sr-(.35+.06*len(g)))); 
            if best is None or c2>best[0]: best=(c2,pitch(q,sr,k),sr,h1+'/'+h2)
            if h1==g: return best
    return best
def long(r,t):
    S=re.findall(r'[^.!?]+[.!?]+',t); C=[];cur=''
    for s in S:
        s=s.strip()
        if cur and len(cur)+len(s)>125: C.append(cur); cur=s
        else: cur=(cur+' '+s).strip()
    if cur: C.append(cur)
    A=[];E=[];rng=np.random.RandomState(len(t))
    for i,c in enumerate(C):
        b=line(r,c,4); A.append(b[1]); E.append(b[0]); sr=b[2]
        if i<len(C)-1: A.append(np.zeros(int((.3+.18*rng.rand())*sr),np.float32))
    return max(E),np.concatenate(A),sr
key=lambda r,t:hashlib.sha1((r+'|'+t).encode()).hexdigest()[:10]
if __name__=='__main__':
    part,parts=int(sys.argv[1]),int(sys.argv[2]); only=set(sys.argv[3].split(',')) if len(sys.argv)>3 else None
    L=[l for i,l in enumerate(json.load(open('/tmp/vx/lines.json'))) if i%parts==part and (not only or l[2] in only)]; T0=time.time(); n=0
    for r,t,p,kd in L:
        f=f'{OUT}/{key(r,t)}'; tx=read(t); sg=hashlib.sha1((tx+str(R[r])+kd).encode()).hexdigest()[:8]
        if os.path.exists(f+'.json') and json.load(open(f+'.json')).get('sg')==sg: continue
        short=kd=='word' or len(t.split())<=2 and kd=='line' and r in('mg','mb') and not tx.endswith('!')
        if short: b=word(r,tx,t); note=b[3]; score=1-b[0][0]/2; a,sr=b[1],b[2]
        elif kd=='long': score,a,sr=long(r,tx); note=''
        else: score,a,sr=line(r,tx); note='' if score<=.08 else asr(a,sr)
        mp3(a,sr,f+'.mp3',5); json.dump({'r':r,'t':t,'p':p,'k':kd,'ms':int(len(a)/sr*1000),'e':round(float(score),3),'n':note,'sg':sg},open(f+'.json','w')); n+=1
        print(f'{n}/{len(L)} {time.time()-T0:.0f}s {r} e={score:.2f} {len(a)/sr:.1f}s {t[:50]} {note}',flush=True)
