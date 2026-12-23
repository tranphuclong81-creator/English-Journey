# máy nghe lại từng đoạn có đáp án ở 3 mức ồn: mức Noisy phải còn nghe ra gần hết
import sys,json,re; sys.path.insert(0,'/tmp/kho/play'); from gen_kho import *; from n import N
O='/tmp/kho/au/play'; LV=[.2,.46,.85]; W2={'11.30':'half past eleven|11 30|1130|half past 11','146':'1 4 6|146','18':'18|eighteen','H4792':'4792|47 92|4 7 9 2','10.50':'10 11|ten to 11|ten to eleven|10 to 11|10 50|10 to eleven','3':'3|three','7.15':'quarter past 7|quarter past seven|7 15','28':'28','9':'9|nine','500':'500|five hundred','2.40':'20 to 3|twenty to three|20 to three|2 40','4':'4|four','5':'two adults|2 adults','385':'385|3 8 5','7':'7|seven','53':'53'}
bad={0:[],1:[],2:[]}; tot=0
for c in N:
    v,sr=sf.read(f"{O}/{c['id']}.wav",dtype='float32'); z,_=sf.read(f"{O}/noise/{c['noise']}.wav",dtype='float32'); j=json.load(open(f"{O}/{c['id']}.json")); rng=np.random.RandomState(3)
    for q,a,r,w in c['items']:
        t0=min(x[3] for x in j['T'] if x[0]==r[0]); t1=max(x[4] for x in j['T'] if x[0]==r[1]); x=v[int((t0-.1)*sr):int((t1+.15)*sr)]; k=rng.randint(0,len(z)-len(x)-1) if len(x)<len(z) else 0; n=np.resize(z[k:],len(x)); tot+=1; res=[]
        for i,g in enumerate(LV):
            h=asr(np.clip(x+n*g,-1,1),sr); t=re.sub(r"[^a-z0-9 ]+",' ',h.lower().replace(',','')); t=re.sub(r'\s+',' ',t); al=W2.get(a.split('|')[0],'|'.join(y.lower() for y in a.split('|'))); ok=any(y in t or y.replace(' ','') in t.replace(' ','') for y in al.split('|')); res.append(ok)
            if not ok: bad[i].append((c['id'],a.split('|')[0],h[:110]))
for i in bad:
    print('mức',i+1,'nghe được',tot-len(bad[i]),'/',tot)
    for b in bad[i][:14]: print('    ',b)
