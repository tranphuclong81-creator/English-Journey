# Ghép giọng đã thu thành audio/play/D13..D20.mp3, thêm đường ngữ điệu, chữ nhấn, hướng cuối câu vào js/play-data.js (cả 6 phim ngắn).
#   VX=.. FF=.. python pack_long.py <thư mục giọng> [thư mục wav 6 phim cũ]
import sys,os,re,json,hashlib,subprocess,wave
HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE);ROOT=os.path.abspath(HERE+'/../../../..')
AR=sys.argv[1:];sys.argv=sys.argv[:1]
import numpy as np, rec_long as r, bend
SR=24000;FF=os.environ['FF'];AB='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
enc=lambda o:''.join('-' if x is None else AB[max(0,min(51,round(x*2)+26))] for x in o)
def env(a):
    n=int(SR/20);e=np.array([np.sqrt(np.mean(a[i:i+n]**2)) for i in range(0,len(a),n)]);q=np.percentile(e,94);return ''.join(str(int(min(9,max(0,round(9*(x/q)**.8))))) for x in e)
def lvl(a,db=-20): x=a[np.abs(a)>.01];return a*(10**(db/20)/np.sqrt(np.mean(x**2)))
nz=lambda w:re.sub(r"[^a-z0-9]",'',w.lower())
def weights(t,W,dur):
    T=t.split();import difflib
    A=[nz(x) for x in T];B=[nz(w[0]) for w in W];st=[None]*len(T)
    for a,b,n in difflib.SequenceMatcher(None,A,B,False).get_matching_blocks():
        for i in range(n): st[a+i]=max(0,W[b+i][1])
    st[0]=0;i=0
    while i<len(T):
        if st[i] is None:
            j=i
            while j<len(T) and st[j] is None: j+=1
            e=st[j] if j<len(T) else dur;L=[max(1,len(A[k])) for k in range(i-1,j)];s=st[i-1];c=0
            for k in range(i,j): c+=L[k-i];st[k]=s+(e-s)*c/sum(L)
            i=j
        else: i+=1
    for i in range(1,len(st)): st[i]=max(st[i],st[i-1]+.04)
    return [round(max(.04,b-a),2) for a,b in zip(st,st[1:]+[max(dur-.12,st[-1]+.1)])]
def stress(raw): return [i for i,w in enumerate(raw.split()) if '*' in w or 0]
def stressed(raw):
    o=[];on=False
    for i,w in enumerate(raw.split()):
        c=w.count('*')
        if on or c: o.append(i)
        if c%2: on=not on
    return o
def tone(rule,en): return 'r' if rule=='r' and en>.7 else 'f' if rule=='f' and en<.4 else ''
def mp3(a,out):
    p=out+'.wav';w=wave.open(p,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(a,-1,1)*32767).astype('<i2').tobytes());w.close()
    subprocess.run([FF,'-y','-loglevel','error','-i',p,'-af','highpass=f=70,acompressor=threshold=-20dB:ratio=2:attack=12:release=160:makeup=1.4,alimiter=limit=.89','-ar','24000','-ac','1','-c:a','libmp3lame','-q:a','5','-write_xing','1','-id3v2_version','0','-map_metadata','-1',out],check=True);os.unlink(p)
f=ROOT+'/js/play-data.js';s=open(f,encoding='utf8').read();i=s.index('[');head=s[:i];D=json.loads(s[i:s.rindex(']')+1])
D=[e for e in D if not(e['y']=='dub' and int(e['id'][1:])>6)];st=dict(r=0,rr=0,n=0,long=0)
for e in D:
    if e['y']!='dub' or len(AR)<2: continue
    w=wave.open(AR[1]+'/'+e['id']+'.wav');a=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(np.float32)/32768
    for l in e['L']:
        x=a[int(l['s'][0]*SR):int(l['s'][1]*SR)];c=r.contour(x);l['p']=enc(c);l['tn']=tone(r.last_rise(l['t']),r.endt(c));T=l['t'].split();k=l['k'];q=0;sm=sum(k);P=[]
        FW=set("a an the i you he she it we they my your his her our its is are was am be to of in on at for and or but so do does did have has had will would can could should me him them this that with from as if not there i'm it's he's don't you're that's i'll we're".split())
        for n,w1 in enumerate(T):
            z=[v for v in c[int(q/sm*len(c)):max(int(q/sm*len(c))+1,int((q+k[n])/sm*len(c)))] if v is not None];q+=k[n]
            if nz(w1) and w1.lower().strip('.,!?') not in FW: P.append((max(z) if z else -9,n))
        l['st']=sorted(n for _,n in sorted(P,reverse=True)[:1 if len(T)<6 else 2])
for F in r.films():
    P=[np.zeros(int(.2*SR),np.float32)];t=.2;L=[]
    for l in F['L']:
        v=F['v'][l['w']];h=hashlib.sha1((v+l['m']+l['raw']+str(r.V[v])+str(r.MD[l['m']])).encode()).hexdigest()[:12];p=AR[0]+'/'+h
        if not os.path.exists(p+'.json'): print('thiếu',F['id'],l['t']);continue
        a=np.load(p+'.npy');j=json.load(open(p+'.json'));rule=r.last_rise(l['t']);en=j['en']
        if rule=='r':
            st['r']+=1
            if en<1:
                b=bend.rise(a);e2=r.endt(r.contour(b))
                if e2>max(.7,en) and r.wer(l['t'],r.asr(b))<=max(.08,j['e']): a,en=b,e2
            st['rr']+=en>.7
        c=r.contour(a);a=lvl(a);d=len(a)/SR;o=dict(w=l['w'],t=l['t'],vi=l['vi'],s=[round(t,3),round(t+d,3)],e=env(a),k=weights(l['t'],j['w'],d),p=enc(c),st=stressed(l['raw']),tn=tone(rule,r.endt(c)),m=l['m'],g=l['g'])
        if 'fx' in l['o']: o['fx']=l['o']['fx']
        if 'gap' in l['o']: o['gp']=float(l['o']['gap'])
        L.append(o);P+=[a,np.zeros(int(.35*SR),np.float32)];t+=d+.35;st['n']+=1
    if not L: continue
    a=np.concatenate(P);mp3(a,ROOT+'/audio/play/'+F['id']+'.mp3');dur=sum(l['s'][1]-l['s'][0]+l.get('gp',.5) for l in L)+6;print(F['id'],F['nm'],len(L),'câu','%d:%02d'%divmod(int(dur),60),os.path.getsize(ROOT+'/audio/play/'+F['id']+'.mp3')//1024,'KB')
    D.insert(max(i for i,e in enumerate(D) if e['y']=='dub')+1,dict(id=F['id'],y='dub',nm=F['nm'],lv=F['lv'],m=max(8,round(dur/60*4)),vi=F['vi'],about=F['about'],fo=F['fo'],cast=F['cast'],long=1,L=L))
open(f,'w',encoding='utf8').write(head+'[\n'+',\n'.join(json.dumps(e,ensure_ascii=False,separators=(',',':')) for e in D)+'];\n');print(st,'thư mục js/play-data.js',os.path.getsize(f)//1024,'KB')
