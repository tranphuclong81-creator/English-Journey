# Thu giọng phim dài: VX=.. FF=.. python rec_long.py <thư mục ra> <phim,phim>
# Mỗi câu thu vài bản, Whisper nghe lại để bỏ bản sai, đo đường ngữ điệu và chọn bản lên xuống đúng nhất.
import sys,os,re,json,hashlib,time
HERE=os.path.dirname(os.path.abspath(__file__)); W3=os.path.abspath(HERE+'/../../../3d/src/voice-w3d'); sys.path.insert(0,W3)
sys.argv,ARGS=[sys.argv[0]],sys.argv[1:]
import rec, numpy as np
from rec import SR,style,tts,trim,asr,wer,life,ID
V={'uf1':({'bf_emma':1},{'bf_emma':.7,'af_heart':.3},1.08,.95,1),'uf2':({'bf_isabella':.7,'bf_emma':.3},{'bf_isabella':.6,'bf_emma':.4},1.08,.95,1),'uf3':({'bf_lily':.6,'bf_alice':.4},{'bf_lily':.6,'bf_emma':.4},1.1,.98,1),'uf4':({'bf_alice':.55,'bf_emma':.45},{'bf_emma':.6,'bf_isabella':.4},1.06,.94,1),
 'um1':({'bm_george':1},{'bm_george':.7,'bm_fable':.3},1.06,.95,1),'um2':({'bm_lewis':.5,'bm_daniel':.5},{'bm_daniel':.6,'bm_george':.4},1.05,.96,1),'um3':({'bm_fable':.8,'bm_daniel':.2},{'bm_fable':.7,'bm_george':.3},1.08,.99,1),
 'af1':({'af_heart':.8,'af_sarah':.2},{'af_heart':1},1.08,.97,0),'af2':({'af_bella':.6,'af_nova':.4},{'af_bella':.6,'af_heart':.4},1.06,.96,0),
 'am1':({'am_michael':.8,'am_fenrir':.2},{'am_michael':.7,'am_puck':.3},1.08,.97,0),'am2':({'am_puck':.6,'am_liam':.4},{'am_puck':.7,'am_michael':.3},1.08,.98,0)}
MD={'ok':(1.05,.97),'happy':(1.16,1.0),'wow':(1.28,1.0),'worry':(1.12,.97),'sad':(1.12,.9),'mad':(1.2,1.0)}
PH={'Vera':'[Vera](/vˈɪəɹə/)','Zara':'[Zara](/zˈɑɹə/)','Gerald':'[Gerald](/ʤˈɛɹəld/)',"that'll":'[that will](/ðˈatᵊl/)'}
def films(f=HERE+'/films.txt'):
    F=[];c=None
    for l in open(f,encoding='utf8'):
        l=l.rstrip('\n')
        if not l or l[0]=='#': continue
        if l[0]=='=':
            p=l[1:].split('|'); A,B=[x[2:].split(':') for x in p[5:7]]; c=dict(id=p[0],set=p[1],lv=int(p[2]),nm=p[3],vi=p[4],cast={'A':A[:2],'B':B[:2]},v={'A':A[2],'B':B[2]},L=[]); F.append(c)
        elif l[0]=='@': c['about']=l[1:]
        elif l[0]=='%': c['fo']=l[1:]
        else:
            p=l.split('|'); m,g=p[1].split(); o=dict(x.split(':') if ':' in x else (x,1) for x in p[4].split(',')) if len(p)>4 else {}
            c['L'].append(dict(w=p[0],m=m,g=g,raw=p[2],t=p[2].replace('*',''),vi=p[3],o=o))
    return F
def last_rise(t):
    s=[x.strip() for x in re.findall(r'[^.!?…]+[.!?…]*',t) if x.strip()][-1]
    if not s.endswith('?'): return 'f'
    w=re.sub(r"^(and|so|but|well|then|now|ah|oh|doctor|wait|yes)[, ]+",'',s.lower()); w=re.sub(r"^(and|so|but)[, ]+",'',w)
    if re.search(r'\bor\b',s): return 'f'
    return 'f' if re.match(r"(what|where|who|whose|when|why|how|which)\b",w) and not re.search(r'did you say',w) else 'r'
_g={}
def g2p(t,br):
    if br not in _g:
        from misaki import en
        try:
            from misaki import espeak; fb=espeak.EspeakFallback(british=bool(br))
        except Exception: fb=None
        _g[br]=en.G2P(trf=False,british=bool(br),fallback=fb)
    x=t
    for a,b in PH.items(): x=re.sub(r'\b%s\b'%a,b,x)
    return _g[br](x)[0]
def contour(a,sr=SR,fps=20):
    N=int(.05*sr);H=sr//fps;lo,hi=sr//440,sr//72;F=[]
    for c in range(H//2,len(a),H):
        i=c-(N+hi)//2
        if i<0 or i+N+hi>=len(a): F.append(0);continue
        x=a[i:i+N]-a[i:i+N].mean();e=float(np.sqrt((x*x).mean()))
        if e<.01: F.append(0);continue
        r=np.array([float((x*a[i+l:i+l+N]).sum()/np.sqrt((x*x).sum()*(a[i+l:i+l+N]**2).sum()+1e-9)) for l in range(lo,hi+1,2)])
        b=r.max()
        if b<.5: F.append(0);continue
        k=next(j for j in range(len(r)) if r[j]>.9*b and (j==0 or r[j]>=r[j-1]) and (j==len(r)-1 or r[j]>=r[j+1])); F.append(sr/(lo+2*k))
    F=np.array(F);v=F[F>0]
    if len(v)<4: return [None]*len(F)
    m=np.median(v);o=[12*np.log2(x/m) if x>0 else None for x in F];o=[None if x is None or abs(x)>13 else x for x in o];q=[]
    for i,x in enumerate(o):
        w=[z for z in (o[i-1] if i else None,x,o[i+1] if i+1<len(o) else None) if z is not None]
        q.append(None if x is None or len(w)==1 else float(np.median(w)))
    return q
def endt(o):
    v=[x for x in o if x is not None]
    return 0 if len(v)<6 else float(np.mean(v[-3:])-np.mean(v[-8:-3]))
def words(a):
    n=int(len(a)*16000/SR);x=np.interp(np.arange(n)*SR/16000,np.arange(len(a)),a).astype(np.float32);x=np.concatenate([np.zeros(4800,np.float32),x,np.zeros(8000,np.float32)])
    return [(w.word.strip(),w.start-.3,w.end-.3) for s in rec._w.transcribe(x,language='en',beam_size=3,word_timestamps=True)[0] for w in s.words]
def say(v,l):
    tb,pr,g,sp,br=V[v];mg,ms=MD[l['m']];tn=last_rise(l['t']);B=[]
    mk=re.sub(r"\*([^*]+)\*",lambda m:' '.join(('[%s](+1)'%w if re.match(r"^[A-Za-z']+$",w) else w) for w in m.group(1).split()),l['raw'])
    for i,(kg,ks,tx) in enumerate(((1,1,mk),(1.12,1,l['t']),(1.25,.97,mk),(1.05,.94,l['t']),(1.35,1.02,mk),(.95,.98,l['t']))):
        a=trim(tts(g2p(tx,br),style(tb,pr,g*mg*kg),sp*ms*ks));h=asr(a);e=wer(l['t'],h);st,db=life(a);c=contour(a);en=endt(c);good=(en>.8) if tn=='r' else (en<.2)
        B.append((e,min(st,13)+.35*db+(3 if good else 0),en,a,h,c,st))
        if len(B)>=4 and sum(b[0]<=.08 for b in B)>=3: break
    ok=[b for b in B if b[0]<=.08] or [min(B,key=lambda b:b[0])]
    return max(ok,key=lambda b:b[1])+(tn,)
if __name__=='__main__':
    OUT,ids=ARGS[0],ARGS[1].split(',');os.makedirs(OUT,exist_ok=True);T0=time.time()
    if ids==['chk']:
        for f in films():
            for l in f['L']:
                p=g2p(l['t'],V[f['v'][l['w']]][4])
                if '❓' in p: print(f['id'],l['t'],p)
        sys.exit()
    for f in films():
        if f['id'] not in ids: continue
        for i,l in enumerate(f['L']):
            v=f['v'][l['w']];h=hashlib.sha1((v+l['m']+l['raw']+str(V[v])+str(MD[l['m']])).encode()).hexdigest()[:12];p=OUT+'/'+h
            if os.path.exists(p+'.json'): continue
            e,sc,en,a,hh,c,st,tn=say(v,l);np.save(p+'.npy',a);json.dump(dict(t=l['t'],e=round(e,3),en=round(en,2),st=round(st,1),h=hh,tn=tn,w=words(a),c=c),open(p+'.json','w'))
            print(f['id'],i+1,'%.0fs'%(time.time()-T0),'e=%.2f end%+.1f %s rng%.1f %.1fs'%(e,en,tn,st,len(a)/SR),l['t'][:50],('<< '+hh) if e>.08 else '',flush=True)
