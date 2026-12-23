# thu lời 6 phim dài bằng Supertonic 3: mỗi câu thử vài lần đọc, máy nghe lại, chọn lần đúng chữ và có cảm xúc nhất
import sys,os,json,hashlib,subprocess,time,re; sys.path[:0]=['/tmp/kho/play','/tmp/tts','/tmp/vx']
import numpy as np,soundfile as sf,librosa
from st import say; from an import f0stat; from asr import asr; from post import trim; from gen_kho import wer; from gen_d import beat,PH
from d2 import F2
SR=44100; CA='/tmp/kho/au/c2'; OUTP='/tmp/kho/au/play'
VO={'F1':(0,1),'F2':(1,1),'F3':(2,1),'F4':(3,1),'F5':(4,1),'F2b':(3,1.03),'M1':(5,1),'M2':(6,1),'M3':(7,1),'M4':(8,1),'M5':(9,1),'M1b':(7,1.05)}
HOT={'giận dữ','gắt','hết chịu nổi','la lớn','la lên','gấp gáp','gọi to','hét lên vui','ăn mừng','mừng rỡ','lo sốt vó','cãi lại','ấm ức','sốc','giục','hoảng','không tin nổi','đắc thắng','cười lớn'}
COLD={'buồn','mệt mỏi','chán nản','xúc động','hối lỗi','thở dài','thương','dịu dàng','dịu lại','biết ơn','ấm áp','bồi hồi','bình tĩnh','run','sợ','sững sờ'}
SOFT={'thì thầm','lí nhí','nhẹ nhàng','dè dặt'}
TAG={('D07',18):"<laugh> That's the funniest thing I've heard all week.",('D08',7):"<sigh> Well, it all started with a pigeon.",('D08',14):"<laugh> OK, maybe a little. What did the examiner do?",('D08',3):"<sigh> I failed my driving test. Again.",('D11',22):"<sigh> Oh, Dan. I'm sorry I shouted. I had a horrible day.",('D12',6):"<breath> OK. OK. I'm fine. Here I go.",('D10',24):"<laugh> Great. But this time, Biscuit is paying!",('D09',10):"<laugh> True. I was trying to be polite."}
def lvl(a,db):
    m=np.abs(a)>.02*np.abs(a).max(); r=np.sqrt(np.mean(a[m]**2)); a=a*(10**(db/20)/r); return np.tanh(a*1.05)/1.05
def line(v,tx,em,key):
    sid,sp0=VO[v]; sp=(1.3 if em in HOT else 1.06 if em in COLD else 1.12 if em in SOFT else 1.2)*sp0; t=TAG.get(key,tx); h=hashlib.sha1(f'{sid}|{sp}|{t}'.encode()).hexdigest()[:12]; f=f'{CA}/{h}'
    if os.path.exists(f+'.npy'): a=np.load(f+'.npy'); m=json.load(open(f+'.json'))
    else:
        best=None
        for i,seed in enumerate((11,27,63,95)):
            a,sr=say(t,sid,sp,10,seed); a=trim(a,sr); hd=asr(librosa.resample(a,orig_sr=sr,target_sr=16000),16000); e=wer(tx,hd); f0=f0stat(a,sr); st=f0[1]; want=6.5 if em in HOT else 4.2 if em in COLD or em in SOFT else 5.4
            sc=e*20+abs(st-want)*.35+max(0,len(a)/sr-len(tx.split())*.52-1.0)*1.2
            if best is None or sc<best[0]: best=(sc,a,e,hd,f0,seed)
            if i>=1 and best[2]<=.04: break
        a=best[1].astype(np.float32); m={'e':round(best[2],3),'h':best[3],'f0':best[4],'seed':best[5]}; np.save(f+'.npy',a); json.dump(m,open(f+'.json','w'))
    return lvl(a,-17 if em in HOT else -23.5 if em in SOFT else -20 if em in COLD else -18.5),m
def env(a):
    n=int(SR/20); e=np.array([np.sqrt(np.mean(a[i:i+n]**2)) for i in range(0,len(a),n)]); q=np.percentile(e,94); return ''.join(str(int(min(9,max(0,round(9*(x/q)**.8))))) for x in e)
gap=lambda s:np.zeros(int(s*SR),np.float32)
def one(f):
    P=[gap(.2)]; t=.2; L=[]; bad=[]
    for i,(w,tx,vi,em) in enumerate(f['lines']):
        a,m=line(f['cast'][w][2],tx,em,(f['id'],i)); P+=[a.astype(np.float32),gap(.35)]; L.append(dict(s=[round(t,3),round(t+len(a)/SR,3)],e=env(a),k=beat(tx,True))); t+=len(a)/SR+.35; print(f['id'],i,w,round(len(a)/SR,2),m['e'],m['f0'][:3],'' if m['e']<=.04 else '!! '+m['h'],flush=True)
    a=np.clip(np.concatenate(P),-1,1); w=f"{OUTP}/{f['id']}.wav"; sf.write(w,a,SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-af','highpass=f=70,acompressor=threshold=-20dB:ratio=2:attack=10:release=160,alimiter=limit=.9','-ar','32000','-ac','1','-c:a','libmp3lame','-q:a','5','-write_xing','1','-id3v2_version','0','-map_metadata','-1',f"{OUTP}/{f['id']}.mp3"],check=True)
    json.dump(dict(dur=round(t,2),L=L),open(f"{OUTP}/{f['id']}.json",'w')); return t
if __name__=='__main__':
    t0=time.time()
    for f in F2:
        if sys.argv[1:] and f['id'] not in sys.argv[1:]: continue
        t=one(f); print('XONG',f['id'],f'{t:.0f}s, máy {time.time()-t0:.0f}s',flush=True)
