# thu tiếng cho các trò nghe mới: đổi ý, đáp lại, dò đài, bản đồ, gọi điện, xếp phòng. Mốc giờ ghi vào /tmp/lis/nghe.json   python3 gen_nghe.py [tên…]
import sys,json,time,re,os; sys.path[:0]=['/home/claude/english-journey/lab/voice','/home/claude/english-journey/lab/nghe']
from vo import *; from gen_so import CLEAR,MID,ALL,PL,canon; from scipy.signal import butter,sosfilt
OUT='/home/claude/english-journey/audio/nghe'; os.makedirs(OUT,exist_ok=True); MK='/tmp/lis/nghe.json'; M=json.load(open(MK)) if os.path.exists(MK) else {}; t0=time.time(); BAD=[]
def tel(a):
    x=sosfilt(butter(3,[330,3700],'bandpass',fs=SR,output='sos'),a); x=lvl(x.astype(np.float32),-17); x=np.tanh(x*1.7)/1.35; return lvl(x.astype(np.float32),-19.5)
def read(v,t,alt=(),strict=1):
    """đọc câu t; nghe lệch thì thử giọng khác trong alt"""
    best=None
    for q in (v,*alt):
        a,m=say(q,t); k=canon(t).replace('o','0')==canon(m['h']).replace('o','0')
        if m['e']==0 or k: return a,m,q
        if best is None or m['e']<best[1]['e']: best=(a,m,q)
    if strict: BAD.append((best[2],t,best[1]['h'],best[1]['e']))
    return best
# gom băng: web lớp chỉ chứa được 512 tệp, nên nhiều bài nằm chung một băng. Tên cũ → tên băng thật
GROUP={**{f'{k}{l}{h}':f'dy{l}' for k in('dy','dp','da') for l in '1234' for h in('','a','b')},'bd-park':'bd1','bd-zoo':'bd1','bd-campus':'bd2','bd-town':'bd2',**{f'gd-G{i}':f'gd{(i+1)//2}' for i in range(1,9)},**{f'ph-B0{i}':f'ph{(i+1)//2}' for i in range(1,7)}}
PACKS={}
def Pack(src):
    g=GROUP.get(src,src)
    if g not in PACKS: PACKS[g]=PackC(g)
    return PACKS[g]
class PackC:
    def __init__(s,src): s.src=src; s.X=[gap(.12)]; s.t=.12
    def put(s,a,g=.28):
        r=[round(s.t,3),round(s.t+len(a)/SR,3)]; s.X+=[a,gap(g)]; s.t+=len(a)/SR+g; return r
    def save(s): s.X.append(gap(.35)); s.t+=.35
    def flush(s): mp3(s.X,f'{OUT}/{s.src}.mp3'); print(s.src,round(s.t),'giây, máy',round(time.time()-t0),flush=True)
def rows(f): return [l.rstrip('\n').split('|') for l in open('/home/claude/english-journey/lab/nghe/'+f,encoding='utf8') if l.strip() and l[0]!='#']
# cặp giọng khác nhau rõ cho hội thoại (nữ, nam)
F1={1:['uk1','us1','uk3','e1','uk2','nz1','uk4','ie3','us2','co1','e3','am7'],2:['za2','uk3','ie2','us2','nz1','uk1','sc3','e4','uk4','no2','e5','co1'],3:['sc2','in1','ie3','za2','uk2','nz1','us1','wa1','ie2','e2','no2','uk4'],4:['in1','sc3','za2','uk1','ie2','wa1','nz1','us2','sc2','uk3','e4','co1']}
M1={1:['uk5','us3','uk6','e7','uk7','us4','no1','e6','am5','uk5','e9','us3'],2:['au1','uk7','us3','no1','e8','au2','uk5','ca1','e6','am6','uk6','za1'],3:['ie1','uk6','au2','za1','sc1','us4','in3','no1','uk7','ca1','au1','e9'],4:['au1','in2','sc1','za1','uk5','ie1','uk7','in3','au2','no1','uk6','am5']}
def doiy():
    o={}; 
    for lv in '1234':
        L=[r for r in rows('doiy.txt') if r[0]==lv]; o[lv]=[]
        for h in (0,6):
            P=Pack(f'dy{lv}{"ab"[h//6]}')
            for i,r in enumerate(L[h:h+6]):
                n=h+i; f,m=F1[int(lv)][n],M1[int(lv)][n]; A,B=(f,m) if n%2 else (m,f); T=[]
                for x in r[6:]:
                    who,tx=x[0],x[3:]; v=A if who=='A' else B; seg=[]
                    for s in re.findall(r'[^.!?]+[.!?]+',tx): a,_,_=read(v,s.strip()); seg.append(a)
                    P.t0=P.t; a=np.concatenate([z for s in seg for z in (s,gap(.2))][:-1]); T.append([who,tx,*P.put(a,.34)])
                P.X.append(gap(.4)); P.t+=.4; o[lv].append(dict(q=r[1],o=r[2:5],w=r[5],src=P.src,T=T,v=[A,B]))
            P.save()
    return o
def dap():
    o={}
    for lv in '1234':
        L=[r for r in rows('dap.txt') if r[0]==lv]; P=Pack(f'dp{lv}'); o[lv]=[]; V=PL[int(lv)]
        for i,r in enumerate(L):
            a,_,v=read(V[(i*3+int(lv)*5)%len(V)],r[1],(V[(i*3+int(lv)*5+7)%len(V)],)); b,_,v2=read(V[(i*3+int(lv)*5+4)%len(V)],r[2],(V[(i*3+11)%len(V)],)); o[lv].append(dict(s=r[1],o=r[2:5],w=r[5],src=P.src,t=P.put(a,.25),t2=P.put(b,.4),v=v))
        P.save()
    return o
def dai():
    o={}; V={'1':['uk1','uk5','us1','uk7','au2','ie3','e3','uk3'],'2':['za2','us3','nz1','uk6','e1','ca1','uk2','no1'],'3':['ie1','sc3','in3','uk4','au1','us2','za1','wa1'],'4':['uk5','in1','sc1','ie2','za1','co1','au2','uk2']}
    for lv in '1234':
        L=[r for r in rows('dai.txt') if r[0]==lv]; o[lv]=[]
        for h in (0,4):
            P=Pack(f'da{lv}{"ab"[h//4]}')
            for i,r in enumerate(L[h:h+4]):
                v=V[lv][h+i]; S=[]
                for s in re.findall(r"[^.!?]+[.!?]+",r[3]): a,_,_=read(v,s.strip()); S.append((s.strip(),a))
                T=[[s,*P.put(a,.3)] for s,a in S]; P.X.append(gap(.6)); P.t+=.6; o[lv].append(dict(st=r[1],h=r[2],q=r[4],o=r[5:8],w=r[8],src=P.src,T=T,v=v))
            P.save()
    return o
def bando():
    from bando import M as MP,lines; L=lines(); o={}
    for k in MP:
        P=Pack('bd-'+k); o[k]={}
        for (q,c),t in L.items():
            if q==k: a,_,_=read(MP[k]['v'],t); o[k][c]=P.put(a,.2)
        P.save()
    return o
def goi():
    from goi import load; o={}; ASK=["Sorry, could you say that again?","Could you speak up a little, please?","Sorry, I didn't catch that."]; REP=[["Yes, of course."],["Oh, sorry! Is this better?"],["No problem. I'll say it again."]]
    for g in load():
        P=Pack('gd-'+g['id']); q=dict(open=[],close=[],s=[],ask=[]); near=lambda a:lvl(a,-20.5)
        def turn(w,tx,g1=.24):
            T=[]
            for s in re.findall(r'[^.!?]+[.!?]+',tx) or [tx]: a,_,_=read(g['vr'] if w=='r' else g['vc'],s.strip()); T.append([s.strip(),*P.put(near(a) if w=='r' else tel(a),.2)])
            return T
        for z in ('open','close'): q[z]=[[w,turn(w,t)] for w,t in g[z]]
        for s in g['slots']: q['s'].append(dict(ask=turn('r',s['ask']),V=[turn('c',t) for t,_,_ in s['V']]))
        for a,r in zip(ASK,REP): q['ask'].append([turn('r',a)[0],turn('c',r[0])])
        P.save(); o[g['id']]=q; M['goi']=o; json.dump(M,open(MK,'w'),ensure_ascii=False)
    return o
def phong():
    from phong import R as RM,lines; L=lines(); o={}
    for r in RM:
        P=Pack('ph-'+r); o[r]={}
        for (q,c),t in L.items():
            if q==r: a,_,_=read(RM[r]['v'],t); o[r][c]=P.put(a,.2)
        P.save()
    return o
if __name__=='__main__':
    for n in sys.argv[1:] or ['doiy','dap','dai','bando','goi','phong']:
        print('==',n,flush=True); M[n]=globals()[n](); json.dump(M,open(MK,'w'),ensure_ascii=False)
    for q in PACKS.values(): q.flush()
    M['src']=GROUP; json.dump(M,open(MK,'w'),ensure_ascii=False)
    print('nghe lệch',len(BAD)); [print('  ',b,flush=True) for b in BAD]
