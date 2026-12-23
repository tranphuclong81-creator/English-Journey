from gen_d2 import *
T={('D12',5):["Sophie, breathe. In, and out.","Sophie. Breathe! In. And, out."],('D12',21):["Quick! Call Mum, before I do!","Quick! Call mum before I do!"],('D11',14):["We don't have a cat, Dan!","We do not have a cat, Dan!"],('D09',6):["Ten years! Ten whole years!","Ten years, ten whole years!"],('D09',14):["Hey! I wasn't that bad!","Hey, I was not that bad!"],('D12',20):["Three and a half each? Deal!"],('D10',10):["Noah, does he like sausages?"]}
F={f['id']:f for f in F2}
for (id,i),L in T.items():
    w,tx,vi,em=F[id]['lines'][i]; sid,sp0=VO[F[id]['cast'][w][2]]; sp=(1.3 if em in HOT else 1.06 if em in COLD else 1.12 if em in SOFT else 1.2)*sp0; h=hashlib.sha1(f'{sid}|{sp}|{TAG.get((id,i),tx)}'.encode()).hexdigest()[:12]; f=f'{CA}/{h}'; best=None
    for t in L:
        for k in (.94,.86):
            for seed in (5,41,77):
                a,sr=say(t,sid,sp*k,12,seed); a=trim(a,sr); hd=asr(librosa.resample(a,orig_sr=sr,target_sr=16000),16000); e=wer(tx,hd); st=f0stat(a,sr); sc=e*20-st[1]*.3
                if best is None or sc<best[0]: best=(sc,a,e,hd,st)
        if best[2]<=.05: break
    np.save(f+'.npy',best[1].astype(np.float32)); json.dump({'e':round(best[2],3),'h':best[3],'f0':best[4]},open(f+'.json','w')); print(id,i,tx,'->',best[3],round(best[2],2),best[4],flush=True)
for x in('D09','D10','D11','D12'): one(F[x]); print('XONG',x,flush=True)
