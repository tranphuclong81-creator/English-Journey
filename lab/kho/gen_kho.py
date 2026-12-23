# thu giọng cho 40 bài nghe dài và 10 bài kỹ năng nhỏ: mỗi câu một đoạn, có kiểm bằng máy nghe lại, rồi ghép thành một tệp có mốc thời gian
import sys,re,json,os,hashlib,subprocess,time,numpy as np,soundfile as sf
sys.path.insert(0,'/tmp/kho'); sys.path.insert(0,'/tmp/vx')
from kk import tts,style; from asr import asr; from post import trim,AF; from gen_vox import nz,wer
from data import *
from num2words import num2words
import gen_vox
gen_vox.UK=[(a,b) for a,b in gen_vox.UK if not b.isdigit()]
def W(s):
    s=re.sub(r'£(\d[\d,.]*)',r'\1 pounds',s); s=re.sub(r'\$(\d[\d,.]*)',r'\1 dollars',s); s=re.sub(r'(\d+):00',r'\1',s); s=re.sub(r'(\d+)[:.](\d\d)',r'\1 \2',s)
    s=re.sub(r'(\d)[,](\d{3})',r'\1\2',s); s=re.sub(r'(\d+)(st|nd|rd|th)\b',lambda m:num2words(int(m.group(1)),to='ordinal'),s)
    return re.sub(r'\d+',lambda m:' '+(num2words(int(m.group()),to='year') if len(m.group())==4 and m.group()[0]=='1' else num2words(int(m.group())))+' ',s).replace(' and ',' ')
_w=wer
def wer(a,b): return _w(W(a),W(b))
OUT='/tmp/kho/au'; CA=OUT+'/c'; os.makedirs(CA,exist_ok=True); SR=24000
# âm sắc, ngữ điệu, độ nhấn nhá, tốc độ, Anh (1) hay Mỹ (0)
V={'uf1':({'bf_emma':1},{'bf_emma':.7,'af_heart':.3},1.08,.95,1),'uf2':({'bf_isabella':.7,'bf_emma':.3},{'bf_isabella':.6,'bf_emma':.4},1.08,.95,1),'uf3':({'bf_lily':.6,'bf_alice':.4},{'bf_lily':.6,'bf_emma':.4},1.1,.98,1),'uf4':({'bf_alice':.55,'bf_emma':.45},{'bf_emma':.6,'bf_isabella':.4},1.06,.94,1),
 'um1':({'bm_george':1},{'bm_george':.7,'bm_fable':.3},1.06,.95,1),'um2':({'bm_lewis':.5,'bm_daniel':.5},{'bm_daniel':.6,'bm_george':.4},1.05,.96,1),'um3':({'bm_fable':.8,'bm_daniel':.2},{'bm_fable':.7,'bm_george':.3},1.08,.99,1),
 'af1':({'af_heart':.8,'af_sarah':.2},{'af_heart':1},1.08,.97,0),'af2':({'af_bella':.6,'af_nova':.4},{'af_bella':.6,'af_heart':.4},1.06,.96,0),
 'am1':({'am_michael':.8,'am_fenrir':.2},{'am_michael':.7,'am_puck':.3},1.08,.97,0),'am2':({'am_puck':.6,'am_liam':.4},{'am_puck':.7,'am_michael':.3},1.08,.98,0),
 'nar':({'bf_emma':.5,'bf_isabella':.5},{'bf_emma':1},1.0,.93,1)}
WHO={'susan':'uf1','dan':'um1','officer':'um2','maya':'af1','ruth':'uf2','marcus':'am1','leo':'um3','anna':'uf3','hale':'uf4','ben':'am2','prof':'um1','lect':'uf2','nar':'nar'}
INTRO={'A1':"You will hear a woman at a cooking school talking on the phone to a man who wants to book a class.",'A2':"You will hear a man at a lost property office talking on the phone to a young woman who has left her bag on a train.",'A3':"You will hear a woman talking to a group of volunteers at a city farm.",'A4':"You will hear a radio presenter talking about a new night market.",'A5':"You will hear two students, Leo and Anna, planning a presentation on food waste.",'A6':"You will hear a student called Ben talking to his tutor, Doctor Hale, about a survey.",'A7':"You will hear part of a lecture about how honeybees choose a new home.",'A8':"You will hear part of a lecture about the history of the umbrella."}
PH=[(r'\bcafé\b','[café](/kˈafA/)'),(r'\bHanway\b','[Hanway](/hˈanwA/)'),(r'\bHaupt\b','[Haupt](/hˈWpt/)'),(r'\bSeeley\b','[Seeley](/sˈiːli/)'),(r'\bumbra\b','[umbra](/ˈʌmbɹə/)'),(r'\bJacques\b','[Jacques](/ʒˈak/)'),(r'\bRhys\b','[Rhys](/ɹˈiːs/)'),(r'\bAshcombe\b','[Ashcombe](/ˈaʃkəm/)'),(r'\bA, S, H\b','[A](/ˈA/), S, H'),(r'\bKeira\b','[Keira](/kˈɪɹə/)'),(r'\bWhitaker\b','[Whitaker](/wˈɪTəkəɹ/)')]
_s={}
def st(v):
    if v not in _s: t,p,g,sp,br=V[v]; _s[v]=(style(t,p,g),sp,bool(br))
    return _s[v]
def spellout(t):  # W, H, I → đọc rời từng chữ cái
    return re.sub(r'\b([A-Z])(?=, |\.|$)',lambda m:m.group(1),t)
def say(v,t):
    tx=t
    for a,b in PH:
        if '](' not in t: tx=re.sub(a,b,tx)
    h=hashlib.sha1((v+'|'+tx+'|'+str(V[v])).encode()).hexdigest()[:12]; f=f'{CA}/{h}'
    if os.path.exists(f+'.npy'): return np.load(f+'.npy'),json.load(open(f+'.json'))
    s,sp,br=st(v); best=None
    for k,x in ((1,tx),(.95,tx),(1.04,tx),(.9,tx)):
        a,sr=tts(x,s,br,sp*k); a=trim(a,sr); e=wer(t,asr(a,sr))
        if best is None or e<best[1]-.02: best=(a,e)
        if e<=.06: break
    a=best[0].astype(np.float32); m={'v':v,'t':t,'e':round(best[1],3)}
    if best[1]>.12: m['h']=asr(a,sr)
    np.save(f+'.npy',a); json.dump(m,open(f+'.json','w')); return a,m
def sents(t):
    S=[x.strip() for x in re.findall(r'[^.!?]+[.!?]+',t)]; return S or [t]
def lvl(a,db=-20): r=np.sqrt(np.mean(a[np.abs(a)>.01]**2)) if (np.abs(a)>.01).any() else 1; return a*(10**(db/20)/r)
def phone(a):
    from scipy.signal import butter,sosfilt
    return lvl(sosfilt(butter(4,[260,3900],'bandpass',fs=SR,output='sos'),a).astype(np.float32))
def save(name,parts,q=5):
    a=np.concatenate(parts); a=np.clip(a,-1,1); w=f'{OUT}/{name}.wav'; sf.write(w,a,SR)
    af="highpass=f=70,acompressor=threshold=-20dB:ratio=2:attack=12:release=160:makeup=1.4,alimiter=limit=.89"
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-af',af,'-ar','24000','-ac','1','-c:a','libmp3lame','-q:a',str(q),'-write_xing','1','-id3v2_version','0','-map_metadata','-1',f'{OUT}/{name}.mp3'],check=True); os.unlink(w)
gap=lambda s:np.zeros(int(s*SR),np.float32)
def long(id):
    rng=np.random.RandomState(int(id[1:])); P=[gap(.3)]; t=.3; T=[]; bad=[]
    a,m=say('nar',INTRO[id]); P+=[lvl(a),gap(1.6)]; T.append(dict(i=-1,s=INTRO[id],t0=t,t1=t+len(a)/SR)); t+=len(a)/SR+1.6; prev=None
    for i,(w,_,tx) in enumerate(L[id]['lines']):
        for j,s in enumerate(sents(tx)):
            a,m=say(WHO[w],s)
            if m['e']>.12: bad.append((s,m.get('h'),m['e']))
            a=lvl(a); a=phone(a) if w in('dan','maya') else a
            g=0 if prev is None else (.28+.14*rng.rand() if j else (.42+.2*rng.rand() if prev!=w else .75+.2*rng.rand()))
            P.append(gap(g)); t+=g; P.append(a); T.append(dict(i=i,s=s,t0=round(t,3),t1=round(t+len(a)/SR,3))); t+=len(a)/SR; prev=w
    P.append(gap(.6)); save(id,P); json.dump(dict(dur=round(t+.6,2),T=T,bad=bad),open(f'{OUT}/{id}.json','w'),ensure_ascii=False); return t,bad
def micro(e):
    P=[];t=0;T=[];bad=[]
    for i in e['items']:
        x=[]
        for k,(v,s) in enumerate(i['au']):
            seg=[]
            for q in ([s] if '](' in s else sents(s) if len(sents(s))<4 else [s]):
                clean=re.sub(r'\[([^\]]+)\]\([^)]*\)',r'\1',q); a,m=say(v,q)
                if '](' in q: m['e']=wer(clean,asr(a,SR)) if m['e']>.12 else m['e']
                if m['e']>.12: bad.append((clean,m.get('h'),m['e']))
                seg+=[lvl(a),gap(.22)]
            x+=seg[:-1]+[gap(.9 if e['type']=='accent' else .45)]
        x=np.concatenate(x[:-1]); P+=[gap(.15),x,gap(.5)]; t+=.15; T.append([round(t,3),round(t+len(x)/SR,3)]); t+=len(x)/SR+.5
    save(e['id'],P); json.dump(dict(dur=round(t,2),T=T,bad=bad),open(f"{OUT}/{e['id']}.json",'w'),ensure_ascii=False); return t,bad
if __name__=='__main__':
    want=sys.argv[1:]; t0=time.time()
    for w in want:
        t,b=long(w) if w[0]=='A' else micro(next(e for e in E if e['id']==w)); print(f'{w} {t:.0f}s máy {time.time()-t0:.0f}s lệch {len(b)}',b[:6],flush=True)
