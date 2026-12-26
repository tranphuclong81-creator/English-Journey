# Giọng đọc cho kho câu và các trò nghe: ba nguồn giọng, máy nghe lại từng câu rồi chọn lần đọc rõ nhất
#   K  Kokoro (Anh, Mỹ)      S  Supertonic 3 (có cảm xúc)      P  Piper VCTK / Alba / Jenny / Cori / Northern (Úc, New Zealand, Ireland, Scotland, Wales, Ấn Độ, Nam Phi, Canada, Mỹ)
import sys,os,json,hashlib,re,subprocess,numpy as np,soundfile as sf,librosa
sys.path[:0]=['/tmp/acc','/tmp/kho/play','/tmp/kho','/tmp/tts','/tmp/vx']
import sherpa_onnx
SR=24000; CA='/tmp/lis/c'; os.makedirs(CA,exist_ok=True)
D='/tmp/vx2/sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8/'; _R=None
def hear(a,sr):
    global _R
    if _R is None: _R=sherpa_onnx.OfflineRecognizer.from_transducer(encoder=D+'encoder.int8.onnx',decoder=D+'decoder.int8.onnx',joiner=D+'joiner.int8.onnx',tokens=D+'tokens.txt',model_type='nemo_transducer',num_threads=2)
    x=librosa.resample(np.asarray(a,dtype=np.float32),orig_sr=sr,target_sr=16000) if sr!=16000 else a
    x=np.concatenate([np.zeros(4000,np.float32),x,np.zeros(6000,np.float32)]); s=_R.create_stream(); s.accept_waveform(16000,x); _R.decode_stream(s); return s.result.text.strip()
# mã giọng: (nguồn, tham số, vùng, nam/nữ, tên gọi vùng tiếng Việt)
VO={'uk1':('K','uf1','UK','f'),'uk2':('K','uf2','UK','f'),'uk3':('K','uf3','UK','f'),'uk4':('K','uf4','UK','f'),'uk5':('K','um1','UK','m'),'uk6':('K','um2','UK','m'),'uk7':('K','um3','UK','m'),
 'us1':('K','af1','US','f'),'us2':('K','af2','US','f'),'us3':('K','am1','US','m'),'us4':('K','am2','US','m'),
 'e1':('S',0,'US','f'),'e2':('S',1,'US','f'),'e3':('S',2,'US','f'),'e4':('S',3,'US','f'),'e5':('S',4,'US','f'),'e6':('S',5,'US','m'),'e7':('S',6,'US','m'),'e8':('S',7,'US','m'),'e9':('S',8,'US','m'),'e0':('S',9,'US','m'),
 'au1':('P','p326','AU','m'),'au2':('P','p374','AU','m'),'nz1':('P','p335','NZ','f'),'ie1':('P','p245','IE','m'),'ie2':('P','p288','IE','f'),'ie3':('P','jenny','IE','f'),'sc1':('P','p237','SCO','m'),'sc2':('P','p264','SCO','f'),'sc3':('P','alba','SCO','f'),
 'in1':('P','p248','IN','f'),'in2':('P','p251','IN','m'),'in3':('P','p376','IN','m'),'za1':('P','p347','ZA','m'),'za2':('P','p323','ZA','f'),'ca1':('P','p302','CA','m'),'wa1':('P','p253','WAL','f'),'no1':('P','north','UK','m'),'no2':('P','p269','UK','f'),'co1':('P','cori','UK','f'),'am5':('P','p311','US','m'),'am6':('P','p360','US','m'),'am7':('P','p294','US','f')}
NUMW=None
def nz(s):
    from num2words import num2words
    s=s.lower().replace('’',"'").replace('é','e'); s=re.sub(r'(\d+):(\d\d)',r'\1 \2',s); s=re.sub(r'£(\d+)',r'\1 pounds',s); s=re.sub(r'\$(\d+)',r'\1 dollars',s); s=re.sub(r'(\d)%',r'\1 percent',s); s=re.sub(r'(\d),(\d{3})',r'\1\2',s)
    s=re.sub(r'\d+(st|nd|rd|th)\b',lambda m:num2words(int(re.match(r'\d+',m.group()).group()),to='ordinal'),s); s=re.sub(r'\d+',lambda m:' '+num2words(int(m.group()))+' ',s)
    s=re.sub(r"[^a-z' ]+",' ',s); s=re.sub(r"\band\b",' ',s); U={'color':'colour','favorite':'favourite','center':'centre','neighbor':'neighbour','neighbors':'neighbours','organize':'organise','recognize':'recognise','program':'programme','gray':'grey','theater':'theatre','okay':'ok','percent':'per cent','mom':'mum','cozy':'cosy','jewelry':'jewellery','traveler':'traveller','galvanize':'galvanise','scrutinize':'scrutinise','emphasize':'emphasise','skeptical':'sceptical','license':'licence','practice':'practise','harbor':'harbour','colors':'colours','flavor':'flavour','donut':'doughnut','pajamas':'pyjamas','tire':'tyre','math':'maths','rumors':'rumours','rumor':'rumour','behavior':'behaviour','liters':'litres','meters':'metres','kilometers':'kilometres','defense':'defence','aging':'ageing','cafe':'cafe','favor':'favour','savor':'savour','apologize':'apologise','realize':'realise','grey':'grey'}
    return ' '.join(U.get(w,w) for w in s.split())
def wer(a,b):
    a=nz(a).split(); b=nz(b).split(); a2=''.join(a); b2=''.join(b)
    if a2==b2: return 0.
    n,m=len(a),len(b); d=np.zeros((n+1,m+1),int); d[:,0]=range(n+1); d[0]=range(m+1)
    for i in range(1,n+1):
        for j in range(1,m+1): d[i][j]=min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]!=b[j-1]))
    return d[n][m]/max(1,n)
def trim(a,sr,th=.006):
    i=np.where(np.abs(a)>th*max(.2,np.abs(a).max()))[0]
    if not len(i): return a
    s=max(0,i[0]-int(.03*sr)); e=min(len(a),i[-1]+int(.12*sr)); a=a[s:e].copy(); n=int(.008*sr); a[:n]*=np.linspace(0,1,n); m=int(.06*sr); a[-m:]*=np.linspace(1,0,m)**1.5; return a
def lvl(a,db=-19.5):
    m=np.abs(a)>.02*np.abs(a).max(); r=np.sqrt(np.mean(a[m]**2)) if m.any() else 1; a=a*(10**(db/20)/r); return (np.tanh(a*1.05)/1.05).astype(np.float32)
_K=None
def raw(v,t,sp,k):
    """k: lần thử thứ mấy"""
    kd,p,_,_=VO[v]
    if kd=='K':
        global _K
        if _K is None: import gen_kho as G; _K=G
        s,s0,br=_K.st(p); x=t
        for a,b in _K.PH:
            if '](' not in x: x=re.sub(a,b,x)
        return _K.tts(x,s,br,s0*sp*(1,.95,1.04,.9)[k])
    if kd=='S':
        from st import say; return say(t,p,1.17*sp,10,(11,27,63,95)[k])
    from ac import say,SID
    if p[0]=='p': return say('vctk',t,SID[p],.97*sp,(.6,.667,.5,.75)[k],(.7,.8,.6,.9)[k])
    return say(p,t,None,.97*sp,(.6,.667,.5,.75)[k],(.7,.8,.6,.9)[k])
def say(v,t,sp=1.0,want=None,tries=4,ok=.0):
    """trả (âm 24 kHz, {e: tỉ lệ sai, h: máy nghe thành gì}). want: chữ máy phải nghe ra nếu khác chữ viết"""
    h=hashlib.sha1(f'{v}|{VO[v][:2]}|{sp}|{t}'.encode()).hexdigest()[:14]; f=f'{CA}/{h}'
    if os.path.exists(f+'.npy'): return np.load(f+'.npy'),json.load(open(f+'.json'))
    best=None
    for k in range(tries):
        a,sr=raw(v,t,sp,k); a=np.asarray(a,dtype=np.float32); a=trim(a,sr); x=hear(a,sr); e=wer(want or t,x)
        if best is None or e<best[1]-.001: best=(a,e,x,sr)
        if best[1]<=ok: break
    a,e,x,sr=best; a=librosa.resample(a,orig_sr=sr,target_sr=SR) if sr!=SR else a; a=lvl(a); m={'v':v,'t':t,'e':round(float(e),3),'h':x,'d':round(len(a)/SR,3)}
    np.save(f+'.npy',a); json.dump(m,open(f+'.json','w'),ensure_ascii=False); return a,m
gap=lambda s:np.zeros(int(s*SR),np.float32)
# phải nén đều (CBR). Nén biến đổi (-q:a) thì Chromium tua lệch tới một giây rưỡi, chữ và tiếng không khớp
def mp3(parts,out,kb=48,sr=24000):
    a=np.clip(np.concatenate(parts),-1,1); w=out+'.wav'; sf.write(w,a,SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-af','highpass=f=70,alimiter=limit=.92','-ar',str(sr),'-ac','1','-c:a','libmp3lame','-b:a',str(kb)+'k','-write_xing','0','-id3v2_version','0','-map_metadata','-1',out],check=True); os.unlink(w); return len(a)/SR
