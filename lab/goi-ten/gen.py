#!/usr/bin/env python3
"""Thu giọng cho Name It (js/goi-ten.js): python3 lab/goi-ten/gen.py <thư mục có kokoro-v1.0.onnx, voices-v1.0.bin và máy nghe parakeet>
Ra audio/kho/goi-ten.mp3 và ghi mốc giờ vào biến TI. Máy nghe lại từng mục, mục nào khác chữ thì in ra."""
import sys,json,re,subprocess,os,hashlib,numpy as np,soundfile as sf,librosa,sherpa_onnx
from kokoro_onnx import Kokoro
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'); V=sys.argv[1]; F=R+'/js/goi-ten.js'; CA='/tmp/goi-ten'; os.makedirs(CA,exist_ok=True)
D=json.loads(subprocess.check_output(['node','-e',"global.window={};eval(require('fs').readFileSync(process.argv[1],'utf8'));console.log(JSON.stringify(window.I8_GOITEN.D))",F]))
DOC={'bifold wallet':['by-fold wallet','buy-fold wallet'],'arms':['arms,','the arms','Arms'],'ear cups':['ear-cups','earcups','ear cups,'],'analogue wristwatch':['analogue wristwatch,','analog wristwatch','Analogue wristwatch'],'eyelets':['eye-lets','eyelets,','Eyelets']}; CHOT={'spokes':'bike spokes','frets':'guitar frets','spout':'the spout','collar':'the collar'}; L=[]; CH=int(sys.argv[2]) if len(sys.argv)>2 else 1 # tệp số mấy, mỗi tệp 10 món theo thứ tự trong D
for i,(k,o) in enumerate(D.items()):
    if i//10!=CH-1: continue
    w='bf_emma'; m='bm_george' if i%2 else 'bf_emma'
    for j,b in enumerate(o['bac']): L.append((f'{k}.b{j}',b[0],w,.88))
    for q in o['w']: L.append((f'{k}.{q[0]}',q[1],w,.85)); L.append((f'{k}.{q[0]}.v',q[5],m,.93))
    L.append((f'{k}.mau',o['mau'].replace('**',''),m,.95))
K=Kokoro(V+'/kokoro-v1.0.onnx',V+'/voices-v1.0.bin'); P=V+'/sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8/'
N=sherpa_onnx.OfflineRecognizer.from_transducer(encoder=P+'encoder.int8.onnx',decoder=P+'decoder.int8.onnx',joiner=P+'joiner.int8.onnx',tokens=P+'tokens.txt',model_type='nemo_transducer',num_threads=2)
nz=lambda s:re.sub(r'[^a-z]','',s.lower().replace('’','').replace('grey','gray').replace('colour','color').replace('centimetres','centimeters'))
out=[];T={};t=0;SR=24000
def nghe(a):
    s=N.create_stream(); y=librosa.resample(np.concatenate([np.zeros(6000,np.float32),a,np.zeros(9000,np.float32)]).astype(np.float32),orig_sr=SR,target_sr=16000); s.accept_waveform(16000,y); N.decode_stream(s); return s.result.text
def doc(x,v,sp):
    f=CA+'/'+hashlib.md5(f'{x}|{v}|{sp}'.encode()).hexdigest()+'.wav'
    if os.path.exists(f): a,_=sf.read(f,dtype='float32')
    else: a,_=K.create(x,voice=v,lang='en-gb',speed=sp); a,_=librosa.effects.trim(np.asarray(a,dtype=np.float32),top_db=38); sf.write(f,a,SR)
    a=a/max(1e-4,np.sqrt(np.mean(a**2)))*.075; return np.tanh(a*1.1)/1.1
import difflib
for id,x,v,sp in L:
    x1=x.replace('’',"'"); cau=x1[-1] in '.!?'; TH=[(x1,v,sp),(x1,v,sp-.04),(x1,'bm_george' if v=='bf_emma' else 'bf_emma',sp)] if cau else [(x1,'bf_emma',.88),(x1,'bf_emma',.82),(x1,'bf_isabella',.88),(x1,'bm_george',.9),(x1+'.','bf_emma',.85),(x1+'.','bm_george',.88),(x1+'.','bf_isabella',.9),(x1+'!','bf_emma',.88)]
    if x in DOC: TH=[(y,v2,.86) for y in DOC[x] for v2 in ('bf_emma','bf_isabella','bm_george')]+TH
    if x in CHOT: TH=[(CHOT[x],'bf_emma',.86)]
    best=(-1,None,'')
    for q in TH: # đọc vài kiểu, lấy kiểu máy nghe ra đúng chữ nhất
        a=doc(*q); h=nghe(a); d=difflib.SequenceMatcher(None,nz(h),nz(x)).ratio()
        if d>best[0]: best=(d,a,h)
        if d==1 or cau and d>.985: break
    d,a,h=best
    if d<1 and not cau and x not in CHOT: # cuối từ dính thêm một âm: cắt bớt đuôi cho tới khi nghe đúng
        for q in TH:
            b=doc(*q)
            for ms in range(40,340,40):
                c=b[:-int(ms*SR/1000)].copy(); m=int(.03*SR); c[-m:]*=np.linspace(1,0,m)
                if len(c)>.35*SR and nz(nghe(c))==nz(x): d,a,h=1,c,x; print('cắt đuôi',id,q[0],q[1],ms,round(len(c)/SR,2)); break
            if d==1: break
    if d<1: print(id,round(d,2),'|',x[:80],'→',h[:200 if cau and len(x)<120 else 60],flush=True)
    T[id]=[round(t+.06,2),round(len(a)/SR+.12,2)]+([CH] if CH>1 else []); a=np.concatenate([np.zeros(int(.12*SR),np.float32),a,np.zeros(int(.3*SR),np.float32)]); out.append(a); t+=len(a)/SR
sf.write(CA+f'/all{CH}.wav',np.concatenate(out),SR); subprocess.check_call(['ffmpeg','-y','-loglevel','error','-i',CA+f'/all{CH}.wav','-ac','1','-ar','24000','-c:a','libmp3lame','-b:a','40k','-write_xing','1',R+'/audio/kho/goi-ten'+(f'-{CH}' if CH>1 else '')+'.mp3'])
s=open(F,encoding='utf-8').read(); T0=json.loads(re.search(r'/\*TI\*/(.*?)/\*TI\*/',s,re.S)[1]); T0.update(T); T=T0; s=re.sub(r'/\*TI\*/.*?/\*TI\*/',lambda m:'/*TI*/'+json.dumps(T,separators=(',',':'))+'/*TI*/',s,flags=re.S); open(F,'w',encoding='utf-8').write(s); print('mục',len(T),'giây',round(t),'KB',os.path.getsize(R+'/audio/kho/goi-ten'+(f'-{CH}' if CH>1 else '')+'.mp3')//1024)
