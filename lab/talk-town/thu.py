# Thu tiếng: Kokoro-82M (Apache 2.0) đọc, máy nghe lại, bản nào sai thì đọc lại
import json,os,hashlib,re,subprocess,sys,numpy as np,librosa
sys.path.insert(0,'/home/claude/town')
from kokoro_onnx import Kokoro; import sherpa_onnx
from num2words import num2words
K=Kokoro('/home/claude/ket/kokoro-v1.0.onnx','/home/claude/ket/voices-v1.0.bin'); D='/home/claude/ket/sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8/'
R=sherpa_onnx.OfflineRecognizer.from_transducer(encoder=D+'encoder.int8.onnx',decoder=D+'decoder.int8.onnx',joiner=D+'joiner.int8.onnx',tokens=D+'tokens.txt',model_type='nemo_transducer',num_threads=2); SR=24000
def hear(a):
    x=librosa.resample(a,orig_sr=SR,target_sr=16000); x=np.concatenate([np.zeros(4000,np.float32),x,np.zeros(6000,np.float32)]); s=R.create_stream(); s.accept_waveform(16000,x); R.decode_stream(s); return s.result.text.strip()
def nz(t):
    t=t.lower().replace('’',"'"); t=re.sub(r'\d',lambda m:' '+num2words(int(m.group()))+' ',re.sub(r'\b(\d{2})\b',lambda m:num2words(int(m.group())),re.sub(r'\$(\d+)',r'\1 dollars',t))); t=re.sub(r"[^a-z]",'',t); return t.replace('zero','oh').replace('color','colour').replace('mom','mum').replace('okay','ok').replace('allright','alright')
def dist(a,b):
    p=list(range(len(b)+1))
    for i,x in enumerate(a,1):
        q=[i]
        for j,y in enumerate(b,1): q.append(min(p[j]+1,q[-1]+1,p[j-1]+(x!=y)))
        p=q
    return p[-1]/max(1,len(a))
def style(v): L=[K.get_voice_style(x) for x in v.split('+')]; return sum(L)/len(L)
def trim(a):
    i=np.where(np.abs(a)>.012*np.abs(a).max())[0]; s=max(0,i[0]-600); e=min(len(a),i[-1]+2600); a=a[s:e].copy(); a[:200]*=np.linspace(0,1,200); a[-900:]*=np.linspace(1,0,900); return a
L=json.load(open('am/loi.json')); os.makedirs('am/mp3',exist_ok=True); bad=[]
for n,(V,t) in enumerate(L):
    h=hashlib.sha1((V+'|'+t).encode()).hexdigest()[:12]; f='am/mp3/'+h+'.mp3'
    if os.path.exists(f): continue
    v,p=V.split('@'); p=float(p); best=None; lang='en-gb' if v[0]=='b' else 'en-us'
    x=t.replace('Wi-Fi','why-fie').replace('ID','I D')
    if x[-1] not in '.!?': x+='.'
    for sp in(.92,.86,.97,.8,.9):
        a,_=K.create(x,voice=style(v),speed=sp/p,lang=lang); a=trim(a.astype(np.float32))
        if p!=1: y=np.arange(0,len(a)-1,p); a=np.interp(y,np.arange(len(a)),a).astype(np.float32)
        g=hear(a); e=dist(nz(t),nz(g))
        if best is None or e<best[0]: best=(e,a,g)
        if best[0]<.03 or (len(t)<9 and e<.3): break
    e,a,g=best; m=np.abs(a)>.02; a=a*(.13/np.sqrt(np.mean(a[m]**2))); a=np.tanh(a)
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','24000','-ac','1','-i','-','-af','highpass=f=70','-c:a','libmp3lame','-b:a','32k','-write_xing','0','-id3v2_version','0',f],input=a.tobytes(),check=True)
    if e>.06: bad.append((round(e,2),V,t,g)); print('??',bad[-1],flush=True)
    if n%50==0: print(n,len(L),flush=True)
json.dump(bad,open('am/bad.json','w'),indent=0); print('XONG',len(bad))
