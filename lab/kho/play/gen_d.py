# thu lời 6 phim: mỗi câu một đoạn, kèm độ mở miệng và nhịp từng chữ
import sys; sys.path.insert(0,'/tmp/kho/play'); from gen_kho import *; from d import F; from g2p import g2p
from scipy.signal import stft,istft,butter,sosfilt
OUTP='/tmp/kho/au/play'
PH+=[(r'\bcapybara\b','[capybara](/kˌapibˈɑːɹə/)'),(r'\batchoo\b','[atchoo](/ətʃˈuː/)'),(r'^Ah, ah,','[Ah](/ˈɑː/), [ah](/ˈɑː/),'),(r'\bGerald\b','[Gerald](/ʤˈɛɹəld/)')]
def whisper(a,mix=.62):
    f,t,Z=stft(a,SR,nperseg=720,noverlap=540); m=np.log(np.abs(Z)+1e-6); c=np.fft.irfft(m,axis=0); n=c.shape[0]; w=np.zeros(n); w[:26]=1; w[-25:]=1; e=np.exp(np.fft.rfft(c*w[:,None],axis=0).real)[:Z.shape[0]]
    rng=np.random.RandomState(4); N=(rng.randn(*Z.shape)+1j*rng.randn(*Z.shape))*.7; _,y=istft(e*N,SR,nperseg=720,noverlap=540); y=y[:len(a)]; y=np.pad(y,(0,len(a)-len(y))); y=sosfilt(butter(2,520,'highpass',fs=SR,output='sos'),y); y*=np.sqrt(np.mean(a**2))/np.sqrt(np.mean(y**2)+1e-12); b=sosfilt(butter(2,190,'highpass',fs=SR,output='sos'),a); return (b*(1-mix)+y*mix).astype(np.float32)
def line(v,tx,sp,gn,kind):
    t,p,g,s0,br=V[v]; x=tx
    for a,b in PH: x=re.sub(a,b,x)
    h=hashlib.sha1((v+'|'+x+f'|{sp}|{gn}|'+str(V[v])).encode()).hexdigest()[:12]; f=f'{CA}/d_{h}'
    if os.path.exists(f+'.npy'): a=np.load(f+'.npy'); m=json.load(open(f+'.json'))
    else:
        S=style(t,p,gn); best=None
        for k in (1,.96,1.04,.92):
            a,_=tts(x,S,bool(br),s0*sp*k); a=trim(a,SR); e=wer(tx,asr(a,SR))
            if best is None or e<best[1]-.02: best=(a,e,k)
            if e<=.06: break
        a=best[0].astype(np.float32); m={'e':round(best[1],3),'h':asr(a,SR)}; np.save(f+'.npy',a); json.dump(m,open(f+'.json','w'))
    if kind=='w': a=whisper(a)
    return lvl(a,-22 if kind=='w' else -19.5),m
def env(a):
    n=int(SR/20); e=np.array([np.sqrt(np.mean(a[i:i+n]**2)) for i in range(0,len(a),n)]); q=np.percentile(e,94); return ''.join(str(int(min(9,max(0,round(9*(x/q)**.8))))) for x in e)
def beat(tx,br): # trọng số từng chữ: số âm, dấu câu cộng thêm quãng nghỉ
    o=[]
    for w in tx.split():
        c=re.sub(r"[^\w']",'',w); p=re.sub(r'[ˈˌ ]','',g2p(c,br)) if c else ''; o.append(round(max(1.2,len(p))+(3.2 if re.search(r'[.!?]$',w) else 1.6 if w.endswith(',') else 0),1))
    return o
def one(f):
    P=[gap(.2)]; t=.2; L=[]; bad=[]
    for w,tx,vi,(sp,gn,k) in f['lines']:
        v=f['cast'][w][2]; a,m=line(v,tx,sp,gn,k); P+=[a,gap(.35)]; L.append(dict(s=[round(t,3),round(t+len(a)/SR,3)],e=env(a),k=beat(tx,bool(V[v][4])))); t+=len(a)/SR+.35
        if m['e']>.06: bad.append((tx,m['h'],m['e']))
    a=np.clip(np.concatenate(P),-1,1); w=f"{OUTP}/{f['id']}.wav"; sf.write(w,a,SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-af','highpass=f=70,alimiter=limit=.9','-ar','24000','-ac','1','-c:a','libmp3lame','-q:a','4','-write_xing','1','-id3v2_version','0','-map_metadata','-1',f"{OUTP}/{f['id']}.mp3"],check=True)
    json.dump(dict(dur=round(t,2),L=L),open(f"{OUTP}/{f['id']}.json",'w')); return t,bad
if __name__=='__main__':
    t0=time.time()
    for f in F:
        if sys.argv[1:] and f['id'] not in sys.argv[1:]: continue
        t,b=one(f); print(f['id'],f'{t:.0f}s máy {time.time()-t0:.0f}s',flush=True); [print('   lệch',x,flush=True) for x in b]
