# thu 6 cuộc gọi: giọng lễ tân sạch, giọng khách qua điện thoại; tiếng ồn để riêng tệp khác, web tự trộn
import sys; sys.path.insert(0,'/tmp/kho/play'); from gen_kho import *; from n import N,ASK
from scipy.signal import butter,sosfilt,lfilter
OUTP='/tmp/kho/au/play'; os.makedirs(OUTP,exist_ok=True)
PH+= [(r'\bCorden\b','[Corden](/kˈɔːdən/)'),(r'\bBrandt\b','[Brandt](/bɹˈant/)'),(r'\bWeller\b','[Weller](/wˈɛlə/)'),(r'\bNolan\b','[Nolan](/nˈQlən/)'),(r'\bBaxter\b','[Baxter](/bˈakstə/)')]
def tel(a):
    x=sosfilt(butter(3,[330,3700],'bandpass',fs=SR,output='sos'),a); x=lvl(x.astype(np.float32),-17); x=np.tanh(x*1.7)/1.35; return lvl(x.astype(np.float32),-19.5)
def near(a): return lvl(sosfilt(butter(2,110,'highpass',fs=SR,output='sos'),a).astype(np.float32),-20.5)
def one(c):
    rng=np.random.RandomState(int(c['id'][1:])+40); P=[gap(.35)]; t=.35; T=[]; bad=[]; prev=None
    for i,(w,tx) in enumerate(c['lines']):
        for j,s in enumerate(sents(tx)):
            a,m=say(c['vr'] if w=='r' else c['vc'],s)
            if m['e']>.08: bad.append((i,s,m.get('h') or asr(a,SR),m['e']))
            a=near(a) if w=='r' else tel(a); g=0 if prev is None else (.24+.14*rng.rand() if j else (.55+.25*rng.rand()))
            P.append(gap(g)); t+=g; P.append(a); T.append([i,w,s,round(t,3),round(t+len(a)/SR,3)]); t+=len(a)/SR; prev=w
    P.append(gap(1.0)); t+=1.0; end=t; A=[]
    for k,(q,_) in enumerate(ASK):
        a,m=say(c['vr'],q); a=near(a); s0=t; P+=[a,gap(.32)]; t+=len(a)/SR+.32; u=[s0,round(t-.3,3)]
        for z in sents(c['rep'][k]):
            b,mb=say(c['vc'],z); b=tel(b); P+=[b,gap(.2)]; t+=len(b)/SR+.2
            if mb['e']>.12: bad.append(('rep',z,mb.get('h'),mb['e']))
        if m['e']>.08: bad.append(('ask',q,m.get('h'),m['e']))
        A.append([round(u[0],3),u[1],round(t-.12,3)]); P.append(gap(.5)); t+=.5
    a=np.clip(np.concatenate(P),-1,1); w=f"{OUTP}/{c['id']}.wav"; sf.write(w,a,SR)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-af','alimiter=limit=.9','-ar','24000','-ac','1','-c:a','libmp3lame','-q:a','5','-write_xing','1','-id3v2_version','0','-map_metadata','-1',f"{OUTP}/{c['id']}.mp3"],check=True)
    json.dump(dict(end=round(end,2),dur=round(t,2),T=T,A=A),open(f"{OUTP}/{c['id']}.json",'w'),ensure_ascii=False); return end,t,bad
if __name__=='__main__':
    want=sys.argv[1:]; t0=time.time()
    for c in N:
        if want and c['id'] not in want: continue
        e,t,b=one(c); print(c['id'],f'{e:.0f}s/{t:.0f}s máy {time.time()-t0:.0f}s',flush=True)
        for x in b: print('   lệch',x,flush=True)
