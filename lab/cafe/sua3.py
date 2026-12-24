# nghe lại toàn bộ tiếng vai khách bằng bộ nghe thứ hai, câu nào lệch thì đọc lại
import sys,json,subprocess; src=open('/tmp/cafe/sua_tieng.py').read().split("bad=json.load")[0]; exec(src)
from khach import V,TOT,MENU
M=json.load(open('/tmp/cafe/marks.json')); LN={}
for q in V:
    for k,v,tx,em in G.vlines(q)+([(f't{n}','F3',t[0],t[2]) for n,t in TOT.items()]+[('d_'+a,'F3',t,'vui vẻ') for a,t in MENU] if q['id']=='kh_1' else []): LN[(q['id'],k)]=(v,tx,em)
A={}; todo={}; bad=0
for (id,k),(v,tx,em) in LN.items():
    if id not in A: A[id]=librosa.load(f'/tmp/cafe/out/{id}.mp3',sr=16000)[0]
    a,n=M[id][k][:2]; h=hear(A[id][int(a*16000):int((a+n)*16000)])
    if er(tx,h)>.05: bad+=1; todo[(v,tx,em)]=(id,k); print('lệch',id,k,'|',tx,'|',h,flush=True)
print(len(LN),'câu, lệch',bad,flush=True); fixn=0
for (v,tx,em),(id,k) in todo.items():
    sid,sp0=VO[v]; sp=(1.3 if em in HOT else 1.06 if em in COLD else 1.12 if em in SOFT else 1.2)*sp0; h=hashlib.sha1(f'{sid}|{sp}|{tx}'.encode()).hexdigest()[:12]; f=f'{CA}/{h}'; best=None
    for ks,seed in [(1,11),(.94,27),(.9,63),(.94,95),(.9,7),(.86,19),(.94,41),(.86,77),(.82,5)]:
        a,sr=say(tx,sid,sp*ks,10,seed); a=trim(a,sr); x=librosa.resample(a,orig_sr=sr,target_sr=16000).astype(np.float32); h1=hear(x); e1=er(tx,h1); h2=asr(x,16000); e2=er(tx,h2); sc=e1*20+min(e2,1)*8+abs(1-ks)*3
        if best is None or sc<best[0]: best=(sc,a,e1,e2,h1,seed,f0stat(a,sr))
        if e1<.01 and e2<.01: break
    np.save(f+'.npy',best[1].astype(np.float32)); json.dump({'e':round(best[2],3),'h':best[4],'f0':best[6],'seed':best[5]},open(f+'.json','w')); print('sửa',id,k,'|',tx,'|',best[4],round(best[2],2),round(best[3],2),flush=True)
