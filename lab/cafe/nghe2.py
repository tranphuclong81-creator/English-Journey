# nghe lại các câu bị báo "chưa rõ" bằng bộ nghe thứ hai (Parakeet), lấy tiếng thẳng từ tệp mp3 sẽ đăng
import sys,re,json,glob,ast,numpy as np,librosa,sherpa_onnx,time
sys.path[:0]=['/tmp/kho/play','/tmp/tts','/tmp/vx']; from gen_kho import wer
D='/tmp/vx2/sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8/'
R=sherpa_onnx.OfflineRecognizer.from_transducer(encoder=D+'encoder.int8.onnx',decoder=D+'decoder.int8.onnx',joiner=D+'joiner.int8.onnx',tokens=D+'tokens.txt',model_type='nemo_transducer',num_threads=2)
def hear(x):
    x=np.concatenate([np.zeros(6400,np.float32),x,np.zeros(8000,np.float32)]); s=R.create_stream(); s.accept_waveform(16000,x); R.decode_stream(s); return s.result.text.strip()
M=json.load(open('/tmp/cafe/marks.json')); B={}
for f in ('/tmp/cafe/gen2.log','/tmp/cafe/gen3.log'):
    for l in open(f,errors='ignore'):
        m=re.match(r'\s+nghe chưa rõ (\(.*\))\s*$',l)
        if m: q=ast.literal_eval(m[1]); B[(q[0],q[1])]=q
A={}; bad=[]; t0=time.time()
for (id,k),q in sorted(B.items()):
    if id not in A: A[id]=librosa.load(f'/home/claude/english-journey/audio/cafe/{id}.mp3',sr=16000)[0]
    if k not in M.get(id,{}): continue
    a,n=M[id][k][:2]; x=A[id][int(a*16000):int((a+n)*16000)]; h=hear(x); e=wer(q[3],h)
    if e>.05: bad.append((id,k,q[2],q[3],h,round(e,2)))
print(len(B),'câu nghi ngờ, còn',len(bad),'câu bộ thứ hai cũng nghe lệch',round(time.time()-t0),'giây')
for b in bad: print(b)
json.dump(bad,open('/tmp/cafe/bad2.json','w'))
