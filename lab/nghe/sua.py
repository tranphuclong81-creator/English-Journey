# Thu lại những câu máy nghe lệch (danh sách cuối gen_nghe.log): thử đổi cách ngắt chữ, tốc độ; bản nào nghe đúng thì ghi đè vào kho thu tạm.   python3 sua.py <log>
import sys,re,ast,json,hashlib,numpy as np
sys.path[:0]=['/home/claude/english-journey/lab/voice','/home/claude/english-journey/lab/nghe']
import vo; from gen_so import canon
HOMO=[('knight','night'),('webb','web'),('sophia','sofia'),('misses','mrs'),('alright','all right'),('mara','marra'),('pryor','prior'),('hobbes','hobbs'),('walkers',"walker's"),('polls','poles'),('steer','stay'),('presence','presents'),('unraveling','unravelling'),('characterize','characterise'),('wraith','wreath')]
def nz(s):
    s=canon(s).replace('o','0')
    for a,b in HOMO: s=s.replace(canon(a).replace('o','0'),canon(b).replace('o','0'))
    return s
def num(s): return re.sub(r'\W+','',vo.nz(s))
same=lambda a,b: nz(a)==nz(b) or num(a)==num(b)
L=[ast.literal_eval(l.strip()) for l in open(sys.argv[1]) if l.startswith('   (')]; ok=[];no=[]
for v,t,h,e in L:
    if same(t,h): continue
    key=hashlib.sha1(f'{v}|{vo.VO[v][:2]}|{1.0}|{t}'.encode()).hexdigest()[:14]; f=f'{vo.CA}/{key}'; sp=bool(re.match(r'^([A-Z]|double [A-Z]|triple [A-Z])(, ([A-Z]|double [A-Z]|triple [A-Z]))+\.$',t)); V=[t]
    if sp: V=[t,t.replace(', ','. '),t.replace(', ',' ... '),t.replace(',',';')]
    else: V=[t,t.replace(',',''),t.replace('.','!') if len(t)<14 else t.replace(' ',' ',1)]
    best=None
    for x in V:
        for s in (1.0,.92,.85,1.08):
            for k in range(4 if vo.VO[v][0]!='K' else 1):
                try: a=vo.raw(v,x,s,k)
                except Exception as z: continue
                a,sr=(a if isinstance(a,tuple) else (a,vo.SR)); a=np.asarray(a,np.float32)
                if sr!=vo.SR:
                    import librosa; a=librosa.resample(a,orig_sr=sr,target_sr=vo.SR)
                a=vo.trim(a,vo.SR,.004); hh=vo.hear(a,vo.SR)
                if same(t,hh): best=(a,hh); break
            if best: break
        if best: break
    if best:
        old=np.load(f+'.npy') if __import__('os').path.exists(f+'.npy') else None; a=vo.lvl(best[0]); np.save(f+'.npy',a.astype(np.float32)); json.dump(dict(v=v,t=t,e=0.0,h=best[1],d=round(len(a)/vo.SR,3)),open(f+'.json','w'),ensure_ascii=False); ok.append((v,t))
    else: no.append((v,t,h))
    print('✓' if best else '✗',v,t,'|',h,flush=True)
print('sửa được',len(ok),'còn',len(no))
