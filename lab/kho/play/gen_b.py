import sys; sys.path.insert(0,'/tmp/kho/play'); from gen_kho import *; from b import R as ROOMS
OUTP='/tmp/kho/au/play'
def one(r):
    rng=np.random.RandomState(int(r['id'][1:])+90); P=[gap(.3)]; t=.3; T=[]; bad=[]; k0=None
    for i,tx in enumerate(r['lines']):
        first=any(it[4][0]==i for it in r['items'])
        for j,s in enumerate(sents(tx)):
            a,m=say(r['voice'],s); 
            if m['e']>.06: bad.append((s,m.get('h') or asr(a,SR),m['e']))
            a=lvl(a,-19.5); g=0 if i==0 and j==0 else (.95 if first and j==0 else .34)+.12*rng.rand(); P.append(gap(g)); t+=g; P.append(a); T.append([i,s,round(t,3),round(t+len(a)/SR,3)]); t+=len(a)/SR
    P.append(gap(.5)); t+=.5; a=np.clip(np.concatenate(P),-1,1); w=f"{OUTP}/{r['id']}.wav"; sf.write(w,a,SR)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-af','highpass=f=70,alimiter=limit=.9','-ar','24000','-ac','1','-c:a','libmp3lame','-q:a','5','-write_xing','1','-id3v2_version','0','-map_metadata','-1',f"{OUTP}/{r['id']}.mp3"],check=True); json.dump(dict(dur=round(t,2),T=T),open(f"{OUTP}/{r['id']}.json",'w'),ensure_ascii=False); return t,bad
if __name__=='__main__':
    t0=time.time()
    for r in ROOMS:
        if sys.argv[1:] and r['id'] not in sys.argv[1:]: continue
        t,b=one(r); print(r['id'],f'{t:.0f}s máy {time.time()-t0:.0f}s',flush=True); [print('   lệch',x,flush=True) for x in b]
