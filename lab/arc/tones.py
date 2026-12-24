# Trò ngữ điệu, lấy từ tiếng phim (js/play-data.js) và bộ câu nhấn đã thu (thư mục sz). python tones.py <sz> → tones.json, audio/play/Z01..Z03.mp3
import json,os,re,sys,random
H=os.path.dirname(os.path.abspath(__file__));W=os.path.abspath(H+'/../..');sys.path.insert(0,H+'/../kho/play/long');AR=sys.argv[1:];sys.argv=sys.argv[:1]
s=open(W+'/js/play-data.js',encoding='utf8').read();D=[e for e in json.loads(s[s.index('['):s.rindex(']')+1]) if e['y']=='dub'];AB='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
dec=lambda p:[None if c=='-' else (AB.index(c)-26)/2 for c in p]
from rec_long import last_rise
X=[dict(l,id=e['id'],lv=e['lv'],who=e['cast'][l['w']][0],n=len(l['t'].split()),j=i) for e in D for i,l in enumerate(e['L'])];R=random.Random(7);out=[];used=set()
rng=lambda p:(lambda v:max(v)-min(v) if len(v)>5 else 0)([x for x in dec(p) if x is not None])
def ref(l): return dict(src=l['id'],t=l['s'],s=l['t'])
def lev(i,y,nm,vi,lv,m,tip,its): out.append(dict(id=i,y=y,nm=nm,vi=vi,lv=lv,m=m,tip=tip,i=its));print(i,len(its),end='  ')
# T: câu hỏi có/không lên giọng; câu kể và câu hỏi Wh xuống giọng
one=lambda l:len(re.findall(r'[.!?]',l['t']))==1 and '…' not in l['t']
def endmove(p):
    v=[x for x in dec(p) if x is not None]
    return 0 if len(v)<6 else sum(v[-3:])/3-sum(v[-8:-3])/5
r=[l for l in X if l['tn']=='r' and l['n']<=14 and '…' not in l['t'] and endmove(l['p'])>.8];f=[l for l in X if l['tn']=='f' and l['n']<=11 and one(l) and endmove(l['p'])<-1.2]
WH=re.compile(r'\b(what|where|who|whose|when|why|how|which)\b',re.I)
def why(l):
    t=l['t']
    if l['tn']=='r': return 'Câu hỏi trả lời được bằng yes hoặc no thường **lên giọng** ở cuối.' if t.endswith('?') else 'Người nói chưa nói hết ý nên giọng còn lên.'
    return 'Câu hỏi có what, where, why, how… thường **xuống giọng** ở cuối.' if t.endswith('?') and WH.search(t) else 'Câu hỏi có “or”: lên ở vế đầu, **xuống** ở vế cuối.' if t.endswith('?') and ' or ' in t else 'Câu kể, câu ra lệnh, câu đã nói xong ý thì **xuống giọng**.' if not t.endswith('?') else 'Ở câu này người nói xuống giọng.'
print('lên',len(r),'xuống',len(f));R.shuffle(r);R.shuffle(f);wh=[l for l in f if l['t'].endswith('?')];st=[l for l in f if not l['t'].endswith('?')]
TN=[('Questions First','Câu hỏi hay câu kể',1,'Nghe thử hai câu “Really?” và “Really.” trong đầu: một câu lên, một câu xuống.'),('Yes or No?','Câu hỏi yes, no',1,'Câu hỏi có/không thường lên giọng, câu kể xuống giọng.'),('What and Why','Câu hỏi có what, why',2,'Câu hỏi bắt đầu bằng what, where, why thường **xuống** giọng. Nhiều bạn hay đoán ngược.'),('Tricky Ends','Cuối câu khó đoán',2,'Đừng nhìn dấu câu. Chỉ nghe thôi.'),('Fast Talkers','Người nói nhanh',3,'Câu ngắn, giọng đổi rất nhanh ở chữ cuối.'),('Mixed Bag','Đủ loại câu',3,'Đoán trước khi nghe, rồi kiểm tra tai mình.')]
for k,(a,b,c,d) in enumerate(TN):
    its=[r.pop() for _ in range(min(4 if len(r)>=4*(6-k) else max(2,len(r)//(6-k)),len(r)))];w=2 if k in(2,3,5) else 1
    its+=[wh.pop() for _ in range(min(w,len(wh)))];its+=[st.pop() for _ in range(min(8-len(its),len(st)))];R.shuffle(its)
    if len(its)>=6: lev('T%02d'%(k+1),'tone',a,b,c,3,d,[dict(ref(l),a=l['tn'],p=l['p'],w=why(l)) for l in its])
# Y: chữ nhấn soạn sẵn (*chữ*), kiểm lại bằng cao độ và độ to đo được
def prom(l):
    P=dec(l['p']);e=[int(c) for c in l['e']];k=l['k'];tot=sum(k);q=0;o=[]
    for x in k:
        a,b=q/tot,(q+x)/tot;q+=x;z=[v for v in P[int(a*len(P)):max(int(b*len(P)),int(a*len(P))+1)] if v is not None];en=e[int(a*len(e)):max(int(b*len(e)),int(a*len(e))+1)];o.append((max(z) if z else -9)+.8*(max(en) if en else 0))
    return o
S=[]
for l in X:
    if len(l['k'])!=l['n'] or not 1<=len(l['st'])<=2 or not 4<=l['n']<=11: continue
    o=prom(l);top=sorted(range(len(o)),key=lambda i:-o[i])[:len(l['st'])+1]
    if all(i in top for i in l['st']): S.append(l)
print('\nnhấn đủ rõ',len(S));R.shuffle(S);S.sort(key=lambda l:l['lv'])
# câu đo được nhưng chữ nhấn nghe không tự nhiên khi dạy: bỏ
NO=('Where shall we hide','Just some clothes','Yes! He comes in','Then who','You’re getting soaked',"You're getting soaked",'No, sorry. London','Have you got your passport','Look after yourself','Hey! Give that','My friend? I','Ha! That duck','All right, then. Two')
S=[l for l in S if not l['t'].startswith(NO)]
YN=[('One Strong Word','Một chữ mạnh',1),('Feel the Beat','Bắt nhịp',1),('New Information','Tin mới thì nhấn',2),('Contrast','Nhấn để đối lập',2),('Two Beats','Hai chữ mạnh',3),('Movie Voices','Giọng phim',3)];s1=[l for l in S if len(l['st'])==1];s2=[l for l in S if len(l['st'])==2]
def yw(l):
    W=[re.sub(r"[^\w’'-]",'',w) for w in l['t'].split()];return 'Chữ **'+'** và **'.join(W[i] for i in l['st'])+'** mang tin chính nên đọc to, cao và dài hơn các chữ khác.'
for k,(a,b,c) in enumerate(YN):
    P=s1 if k in(0,1,2) else s2;its=[P.pop(0) for _ in range(min(7,len(P)))]
    if len(its)<7: its+=[Q.pop(0) for Q in (s1,s2) for _ in range(min(7-len(its),len(Q))) if len(its)<7]
    if len(its)>=6: lev('Y%02d'%(k+1),'stress',a,b,c,3,'Chữ nhỏ như a, the, to, of gần như không bao giờ được nhấn.',[dict(ref(l),st=l['st'],p=l['p'],w=yw(l)) for l in its])
# M: đường ngữ điệu, đường giả lấy từ câu khác đủ khác
C=[l for l in X if 3<=l['n']<=9 and rng(l['p'])>=5];R.shuffle(C)
def shape(p,n=16):
    v=dec(p);i=[k for k,x in enumerate(v) if x is not None];v=v[i[0]:i[-1]+1];g=[x for x in v];L=[]
    last=g[0]
    for x in g: last=x if x is not None else last;L.append(last)
    return [L[int(k*(len(L)-1)/(n-1))] for k in range(n)]
def dist(a,b): A,B=shape(a),shape(b);return (sum((x-y)**2 for x,y in zip(A,B))/16)**.5
trim=lambda p:p.strip('-');MN=[('Hills and Valleys','Đồi và thung lũng',1),('Follow the Voice','Bám theo giọng',1),('Up at the End','Để ý đoạn cuối',2),('Big Feelings','Cảm xúc mạnh',2),('Small Moves','Khác nhau chút xíu',3),('Tune Master','Tai vàng',3)]
for k,(a,b,c) in enumerate(MN):
    its=[]
    for _ in range(6):
        if len(C)<1: break
        l=C.pop();lo=[4.4,4.4,3.9,3.9,3.2,3.2][k];pool=[z for z in X if z['t']!=l['t'] and abs(len(trim(z['p']))-len(trim(l['p'])))<=len(l['p'])*.35 and rng(z['p'])>=4 and dist(z['p'],l['p'])>lo];R.shuffle(pool);x=[]
        for z in pool:
            if all(dist(z['p'],q)>lo*.8 for q in x): x.append(z['p'])
            if len(x)==2: break
        if len(x)<2: continue
        e=endmove(l['p']);v=shape(l['p']);pk=v.index(max(v));its.append(dict(ref(l),p=trim(l['p']),x=[trim(q) for q in x],w='Giọng cao nhất ở '+('đầu' if pk<5 else 'giữa' if pk<11 else 'cuối')+' câu, rồi '+('kết thúc đi lên.' if e>1 else 'kết thúc đi xuống.' if e<-1 else 'giữ gần như bằng ở cuối.')))
    if len(its)>=5: lev('M%02d'%(k+1),'match',a,b,c,3,'Nhắm mắt nghe một lần, tưởng tượng ngón tay đang vẽ theo giọng.',its)
# V: câu ngắn cho chim bay
B=[l for l in X if 1.0<=l['s'][1]-l['s'][0]<=2.7 and l['n']<=9 and rng(l['p'])>=6 and l['st'] and l['p'].count('-')<len(l['p'])*.45];R.shuffle(B);B.sort(key=lambda l:rng(l['p']))
for k,(a,b,c) in enumerate([('First Flight','Bay thử',1),('Warm Wind','Gió ấm',1),('Over the Hill','Qua đồi',2),('Question Sky','Trời câu hỏi',2),('Storm','Bão',3),('Acrobat','Nhào lộn',3)]):
    its=B[k*5:k*5+5]
    if len(its)==5: lev('V%02d'%(k+1),'bird',a,b,c,4,'Nói quá lên một chút, như diễn viên hoạt hình. Chim thích vậy.',[dict(ref(l),p=trim(l['p']),st=l['st']) for l in its])
# J: đáp lại
J=None
for l in open(H+'/reply.txt',encoding='utf8'):
    l=l.rstrip('\n')
    if not l or l[:2]=='# ': continue
    if l[0]=='=':
        if J: lev(*J[:2],*J[2:],JJ)
        p=l[1:].split('|');J=[p[0],'reply',p[1],p[2],int(p[3]),4,p[4]];JJ=[];continue
    q,o,w=l.split('|');i,n=q.split(':');e=next(e for e in D if e['id']==i);a=e['L'][int(n)-1];b=e['L'][int(n)] if int(n)<len(e['L']) else None;o=[x.strip() for x in o.split(' / ')]
    d=dict(src=i,t=a['s'],s=a['t'],who=e['cast'][a['w']][0]+' · '+e['nm'],o=o,w=w)
    if b and o[0]==b['t']: d['t2']=b['s']
    JJ.append(d)
if J: lev(*J,JJ)
# Z
import glob
if AR and glob.glob(AR[0]+'/z*.json'):
    import numpy as np,subprocess,wave;sys.argv=['x'];SR=24000
    enc=lambda o:''.join('-' if x is None else AB[max(0,min(51,round(x*2)+26))] for x in o);LV={}
    for fz in sorted(glob.glob(AR[0]+'/z*.json')):
        j=json.load(open(fz));q=j['q']
        if j['d']<1.2 or j['e']>.01: print('bỏ câu nhấn',q['s'],q['h'],j['d'],j['e']);continue
        LV.setdefault(q['lv'][0],[q['lv'],[]])[1].append((np.load(fz[:-5]+'.npy'),j,q))
    for i,(p,L) in LV.items():
        P=[np.zeros(int(.2*SR),np.float32)];t=.2;its=[]
        for a,j,q in L:
            x=a[np.abs(a)>.01];a=a*(.1/np.sqrt(np.mean(x**2)));d=len(a)/SR;its.append(dict(src=i,t=[round(t,2),round(t+d,2)],s=q['s'],h=q['h'],o=q['o'],w=q['w'],p=enc(j['c'])));P+=[a.astype(np.float32),np.zeros(int(.6*SR),np.float32)];t+=d+.6
        a=np.concatenate(P);w=wave.open('/tmp/z.wav','wb') if False else wave.open(AR[0]+'/t.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(a,-1,1)*32767).astype('<i2').tobytes());w.close()
        subprocess.run([os.environ['FF'],'-y','-loglevel','error','-i',AR[0]+'/t.wav','-af','highpass=f=70,alimiter=limit=.89','-ar','24000','-ac','1','-c:a','libmp3lame','-q:a','4','-id3v2_version','0','-map_metadata','-1',W+'/audio/play/%s.mp3'%i],check=True)
        R.shuffle(its);lev(i,'sense',p[1],p[2],int(p[3]),int(p[4]),p[5],its)
json.dump(out,open(H+'/tones.json','w'),ensure_ascii=False);print('\n',len(out),'màn ngữ điệu')
