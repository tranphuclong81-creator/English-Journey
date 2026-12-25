# Thu câu nhấn và câu hỏi cho bốn trò ngữ điệu chơi mãi (nhan.txt). VX=<kokoro> python3 gen_nhan.py → /tmp/lis/nhan/*.npy, nhan.json
import sys,os,re,json,time,numpy as np
H=os.path.dirname(os.path.abspath(__file__)); sys.path[:0]=[H+'/../arc',H+'/../kho/play/long']; AR=sys.argv[1:]; sys.argv=sys.argv[:1]
import rec_long as r, bend
from rec import SR,style,tts,trim,asr,wer
import rec_sense as RS, librosa
sys.path.insert(0,H+'/../voice'); import vo
# máy nghe lại: dùng mô hình đang có của lab/voice/vo.py thay cho Whisper, lấy luôn mốc giờ từng chữ
def asr(a): return vo.hear(a,SR)
def words(a):
    if vo._R is None: vo.hear(np.zeros(8000,np.float32),SR)
    x=np.concatenate([np.zeros(4000,np.float32),librosa.resample(np.asarray(a,np.float32),orig_sr=SR,target_sr=16000),np.zeros(6000,np.float32)]); q=vo._R.create_stream(); q.accept_waveform(16000,x); vo._R.decode_stream(q); W=[]
    for k,t in zip(q.result.tokens,q.result.timestamps):
        t-=.25
        if k[:1] in ' ▁' or not W: W.append([k.strip(' ▁'),t,t])
        else: W[-1][0]+=k; W[-1][2]=t if re.search(r'\w',k) else W[-1][2]
    return [(w,s,min(W[i+1][1] if i+1<len(W) else len(a)/SR,e+.28)) for i,(w,s,e) in enumerate(W)]
r.words=words
O='/tmp/lis/nhan'; os.makedirs(O,exist_ok=True); VV=['uf1','um1','af1','uf2','am1','um2','uf3','af2','um3','uf4','am2']
def focus(a,sp,hs):
    """nâng cao độ, độ to ở các chữ được nhấn; sau chữ nhấn cuối thì ép phẳng"""
    F=bend.f0s(a);v=np.where(F>0)[0]
    if len(v)<15: return a
    m=np.median(F[v]);t=np.arange(len(F))*120/SR;c=12*np.log2(np.maximum(F,1)/m);w=np.zeros(len(F));last=sp[hs[-1]][1];K=np.zeros(len(F))
    for h in hs:
        s,e=sp[h];vi=[i for i in v if s<=t[i]<=e]
        if not vi: return a
        pk=max(c[i] for i in vi);k=np.exp(-((t-(s+e)/2)/max(.09,(e-s)/2))**2);w+=np.clip(6.5-pk,0,6)*k;K=np.maximum(K,k)
    for i in v:
        if t[i]>last: w[i]+=min(0,-1.5-c[i])*min(1,(t[i]-last)/.08)*.85
        elif K[i]<.35: w[i]+=(0-c[i])*.5
    q=np.interp(np.arange(len(F)),v,w[v]);q=np.convolve(np.pad(q,5,'edge'),np.ones(11)/11,'valid');y=bend.psola(a,np.clip(2**(q/12),.7,1.5),F);ts=np.arange(len(y))/SR;g=np.ones(len(y))
    for h in hs: s,e=sp[h];g+=.35*np.exp(-((ts-(s+e)/2)/max(.1,(e-s)/2))**2)
    return (y*(g-.3*np.clip((ts-last)/.1,0,1))).astype(np.float32)
# mấy từ máy phiên âm chưa có (viết kiểu Anh)
LX={0:{'denied':'dənˈId','organised':'ˈɔɹɡənˌIzd','recognise':'ɹˈɛkəɡnˌIz'},1:{'faster':'fˈɑːstə','organised':'ˈɔːɡənˌIzd','recognise':'ɹˈɛkəɡnˌIz'}}
for _b,_d in LX.items(): r.g2p('hello',_b); r._g[_b].lexicon.golds.update(_d)
def shot(v,s,hs):
    tb,pr,g,sp0,br=r.V[v];T=s.split();best=None
    mk=' '.join('[%s](%s)%s'%(re.sub(r'[.!?,]','',w),'+2' if i in hs else '-1',re.sub(r"[^.!?,]",'',w)) if re.match(r"^[A-Za-z']+[.!?,]?$",w) else w for i,w in enumerate(T))
    for gg,ks in ((1,.95),(1.2,.92),(1.1,.98),(1.35,.95)):
        a=trim(tts(r.g2p(mk,br),style(tb,pr,g*gg),sp0*ks));S=RS.spans(a,s)
        if S is None: continue
        y=focus(a,S,hs);e2=wer(s,asr(y));P=RS.prom(y,S);d=min(P[h] for h in hs)-max([P[i] for i in range(len(T)) if i not in hs] or [-9]);sc=min(d,6)-20*max(e2,0)
        if best is None or sc>best[0]: best=(sc,d,e2,y,S)
        if best[1]>1.5 and best[2]<=.02: break
    return best
def ask(v,s,w):
    tb,pr,g,sp0,br=r.V[v];best=None
    for gg,ks in ((1,1),(1.15,.98),(1.3,.96)):
        a=trim(tts(r.g2p(s,br),style(tb,pr,g*gg),sp0*ks));e=wer(s,asr(a));en=r.endt(r.contour(a));sc=(en if w=='r' else -en)-20*e
        if best is None or sc>best[0]: best=(sc,a,e,en)
        if e<=.02 and (en>2.2 if w=='r' else en<-1.2): break
    sc,a,e,en=best
    if w=='r' and en<2.2:
        y=bend.rise(a,7.0); e2=wer(s,asr(y))
        if e2<=e+.02: a,e,en=y,e2,r.endt(r.contour(y))
    return a,e,en
if __name__=='__main__':
    asr(np.zeros(SR//2,np.float32)); D=[];t0=time.time();n=0  # gọi một lần để nạp máy nghe trước
    for l in open(H+'/nhan.txt',encoding='utf8'):
        l=l.rstrip('\n')
        if not l or l[0]=='#': continue
        k,t,s,x=l.split('|');J=[]
        if k=='Z': J=[(s,[int(z.split(':')[0])],z.split(':',1)[1]) for z in x.split(';')]
        elif k=='Y': T=s.split();J=[(s.replace('*',''),[i for i,w in enumerate(T) if '*' in w],'')]
        else: J=[(s,None,x)]
        v=VV[(len(D)*4+int(t))%len(VV)] if k!='Z' else VV[(n*3+int(t))%len(VV)]; n+=1
        for s1,hs,m in J:
            f=f'{O}/{len(D):03d}'
            if os.path.exists(f+'.json'): D.append(json.load(open(f+'.json'))); continue
            if k=='T': a,e,en=ask(v,s1,m); q=dict(k=k,t=int(t),s=s1,a=m,v=v,e=float(e),en=float(en)); ok=e<=.1 and (en>1 if m=='r' else en<0)
            else:
                b=shot(v,s1,hs)
                if b is None: b=shot(VV[(VV.index(v)+3)%len(VV)],s1,hs)
                if b is None: print('HỎNG',s1,hs,flush=True); a=np.zeros(2400,np.float32); q=dict(k=k,t=int(t),s=s1,h=hs,m=m,v=v,bad=1); ok=False
                else: sc,d,e,a,S=b; q=dict(k=k,t=int(t),s=s1,h=hs,m=m,v=v,e=float(e),d=float(d)); ok=e<=.1 and d>.3
            q['ok']=bool(ok); q['c']=[None if z is None else round(float(z),2) for z in r.contour(a)]; np.save(f+'.npy',a); json.dump(q,open(f+'.json','w')); D.append(q)
            print(len(D),k,t,'ok ' if ok else 'BỎ ',round(q.get('d',q.get('en',0)),1),round(q.get('e',1),2),s1,hs or m,'%d giây'%(time.time()-t0),flush=True)
    json.dump(D,open(O+'/nhan.json','w'),ensure_ascii=False); print('XONG',len(D),sum(q['ok'] for q in D))
