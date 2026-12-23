from roles import *; from kk import *; from asr import asr; from post import *; import librosa,re,numpy as np
def segs(a,sr,th=-40,gap=.13):
    r=librosa.feature.rms(y=a,frame_length=360,hop_length=120)[0]; d=20*np.log10(r+1e-6)>th; o=[];s=None;q=0;e=0
    for i,v in enumerate(d):
        if v:
            if s is None: s=i
            e=i;q=0
        elif s is not None:
            q+=1
            if q*120/sr>gap: o.append((s*120,(e+1)*120)); s=None
    if s is not None: o.append((s*120,(e+1)*120))
    return [x for x in o if x[1]-x[0]>.05*sr]
norm=lambda s:re.sub(r'[^a-z ]','',s.lower().replace('-',' ')).strip()
CAR=["Look at this one. {w}.","Now listen to me. {w}.","Okay, here it is. {w}.","Look at this one. {w}!","And the next one. {w}."]
def word(w,rd=None,role='n',sp=.9,want=None,verbose=False):
    """đọc từ ở cuối một câu dẫn rồi cắt ra, vì đọc từ đơn lẻ giọng bị thêm âm ở đầu"""
    st,br,s0,k=ROLE[role]; rd=rd or w; W=rd if rd.startswith('[') else rd[0].upper()+rd[1:]; best=None; t=norm(want or w).replace(' ','')
    for c in CAR:
        for s in (sp,sp*.93):
            a,sr=tts(c.format(w=W),st,br,s/k); S=segs(a,sr,-38,.09)
            S=[x for x in S if x[0]>.45*sr]
            if not S: continue
            gaps=[(S[0][0],)]
            x=S[0][0]; y=S[-1][1]; seg=a[max(0,x-int(.035*sr)):min(len(a),y+int(.1*sr))].copy(); n=int(.008*sr); seg[:n]*=np.linspace(0,1,n); m=int(.06*sr); seg[-m:]*=np.linspace(1,0,m)
            sil=np.zeros(int(.35*sr),np.float32); h=norm(asr(np.concatenate([seg,sil,seg]),sr)).replace(' ',''); h1=norm(asr(seg,sr)).replace(' ','')
            ok=(h in (t,t+t))+(h1==t); cand=(ok,-abs(len(seg)/sr-.7),pitch(seg,sr,k),sr,h+'/'+h1)
            if verbose: print('   ',c,round(s,2),round(len(seg)/sr,2),h,h1)
            if best is None or cand[:2]>best[:2]: best=cand
            if best[0]==2: return best
    return best
if __name__=='__main__':
    for w in ['mango','fish','grapes','lime','egg','soup','chop','stir-fry','bitter melon','wash','peel','aubergine','morning glory']:
        b=word(w); print(w,b and (b[0],round(len(b[2])/b[3],2),b[4]),flush=True)
