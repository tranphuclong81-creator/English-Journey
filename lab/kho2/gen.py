# thu 4 bài nghe A9 đến A12: mỗi câu một đoạn, máy nghe lại, ghép thành một tệp có mốc giờ (cùng cách với lab/kho/gen_kho.py)
import sys,json,os,re,time,numpy as np,subprocess,soundfile as sf
sys.path[:0]=['/home/claude/english-journey/lab/voice','/home/claude/english-journey/lab/kho2']
import vo
from nghe import L
OUT='/tmp/lis/kho2'; os.makedirs(OUT,exist_ok=True); SR=24000
gap=lambda s:np.zeros(int(s*SR),np.float32)
def sents(t): return [x.strip() for x in re.findall(r'[^.!?]+[.!?]+',t)] or [t]
SP={'A9':1.0,'A10':.98,'A11':1.0,'A12':.97}
def one(k):
    a=L[k]; rng=np.random.RandomState(int(k[1:])); P=[gap(.3)]; t=.3; T=[]; bad=[]
    x,m=vo.say('uk2',a['intro'],.96); x=vo.lvl(x); P+=[x,gap(1.6)]; T.append(['',a['intro'],round(t,3),round(t+len(x)/SR,3),-1]); t+=len(x)/SR+1.6; prev=None
    NM={'H':'HANNAH','T':'TOM','K':'DR KEANE','D':'DANIEL','L':'LECTURER'}
    for i,(w,tx) in enumerate(a['lines']):
        for j,s in enumerate(sents(tx)):
            x,m=vo.say(a['who'][w],s,SP[k]); x=vo.lvl(x)
            if m['e']>.1: bad.append((s,m.get('h'),round(m['e'],2)))
            g=0 if prev is None else .3+.16*rng.rand() if j else (.45+.2*rng.rand() if prev!=w else .85+.2*rng.rand())
            P.append(gap(g)); t+=g; P.append(x); T.append([NM[w],s,round(t,3),round(t+len(x)/SR,3),i]); t+=len(x)/SR; prev=w
    P.append(gap(.6)); y=np.clip(np.concatenate(P),-1,1); f=f'{OUT}/{k}.wav'; sf.write(f,y,SR)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f,'-af','highpass=f=70,acompressor=threshold=-20dB:ratio=2:attack=12:release=160:makeup=1.3,alimiter=limit=.89','-ar','24000','-ac','1','-c:a','libmp3lame','-q:a','5','-write_xing','1','-id3v2_version','0','-map_metadata','-1',f'{OUT}/{k}.mp3'],check=True); os.unlink(f)
    json.dump(dict(dur=round(t+.6,2),T=T,bad=bad),open(f'{OUT}/{k}.json','w'),ensure_ascii=False); return t,bad
if __name__=='__main__':
    t0=time.time()
    for k in (sys.argv[1:] or L):
        t,bad=one(k); print(k,round(t),'giây, máy',round(time.time()-t0),'nghe lệch',len(bad),flush=True)
        for b in bad: print('   ',b,flush=True)
