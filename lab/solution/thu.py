import sys,json,re,subprocess,os,difflib,numpy as np,soundfile as sf,librosa,sherpa_onnx
from kokoro_onnx import Kokoro
V='/home/claude/ket';K=Kokoro(V+'/kokoro-v1.0.onnx',V+'/voices-v1.0.bin');P=V+'/sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8/'
N=sherpa_onnx.OfflineRecognizer.from_transducer(encoder=P+'encoder.int8.onnx',decoder=P+'decoder.int8.onnx',joiner=P+'joiner.int8.onnx',tokens=P+'tokens.txt',model_type='nemo_transducer',num_threads=2)
s=open('/home/claude/feel/src.html',encoding='utf-8').read();js=s[s.index('const W=['):s.index('].map((r,i)')]+']';W=json.loads(subprocess.check_output(['node','-e',js+';console.log(JSON.stringify(W))']))
G=re.findall(r"m:'(The people[^']*)'",s);nz=lambda t:re.sub(r'[^a-z0-9]','',t.lower().replace('’',"'").replace('$900','900 dollars').replace('favorite','favourite').replace('mom','mum').replace('okay','ok').replace('cafe','café'));SR=24000
F=['bf_emma','bf_isabella'];M=['bm_george','bm_lewis'];L=[]
for i,r in enumerate(W):
    g=(M if r[8]=='He' else F)[i%2]
    L+=[(f'{r[0]}.w',r[0],['bf_emma','bf_isabella','bm_george'],.86),(f'{r[0]}.c',r[3],['bf_emma','bm_george'],.9),(f'{r[0]}.s',r[5],[g]+(M if r[8]=='He' else F),.98),(f'{r[0]}.m',r[6],['bf_emma','bm_george'],.93)]
for k,t in zip(('frightened','excited'),G): L.append((k+'.g',t,['bf_emma','bm_george'],.93))
def nghe(a):
    q=N.create_stream();q.accept_waveform(16000,librosa.resample(np.concatenate([np.zeros(6000,np.float32),a,np.zeros(9000,np.float32)]).astype(np.float32),orig_sr=SR,target_sr=16000));N.decode_stream(q);return q.result.text
out=[];T={};t=0
for id,x,vs,sp in L:
    x1=x.replace('’',"'");x1=x1 if x1[-1] in '.!?…' else x1+'.';b=(-1,None,'')
    for v in vs:
        for d in (0,-.05):
            a,_=K.create(x1,voice=v,lang='en-gb',speed=sp+d);a,_=librosa.effects.trim(np.asarray(a,dtype=np.float32),top_db=38);a=a/max(1e-4,np.sqrt(np.mean(a**2)))*.075;a=np.tanh(a*1.1)/1.1;h=nghe(a);r=difflib.SequenceMatcher(None,nz(h),nz(x)).ratio()
            if r>b[0]:b=(r,a,h)
            if r>.985:break
        if b[0]>.985:break
    r,a,h=b
    if r<.985:print(id,round(r,2),x,'→',h,flush=True)
    T[id]=[round(t+.06,2),round(len(a)/SR+.12,2)];a=np.concatenate([np.zeros(int(.12*SR),np.float32),a,np.zeros(int(.3*SR),np.float32)]);out.append(a);t+=len(a)/SR
sf.write('all.wav',np.concatenate(out),SR);subprocess.check_call(['ffmpeg','-y','-loglevel','error','-i','all.wav','-ac','1','-ar','24000','-c:a','libmp3lame','-b:a','40k','-write_xing','1','cam-xuc.mp3']);json.dump(T,open('ti.json','w'),separators=(',',':'));print('xong',len(T),round(t),'giây',os.path.getsize('cam-xuc.mp3')//1024,'KB')
