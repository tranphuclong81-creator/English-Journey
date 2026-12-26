# Đọc các tệp chữ của Lớp mất gốc (gr*.txt ngữ pháp, tu.txt từ vựng, doc.txt bài đọc, nghe.txt bài nghe) thành bảng dữ liệu
import re,os,json
D=os.path.dirname(os.path.abspath(__file__))+'/'
rd=lambda f:[l.rstrip('\n') for l in open(D+f,encoding='utf8')]
def gram():
    T=[]
    for f in('gr1.txt','gr2.txt','gr3.txt','gr4.txt'):
        for l in rd(f):
            if not l.strip(): continue
            if l[0]=='#': a=l[2:].split('|'); T.append(dict(id=a[0],lv=int(a[1]),t=a[2],p=a[3],c=[],w='',s=[]))
            elif l[0]=='>': T[-1]['c'].append(l[2:])
            elif l[0]=='!': T[-1]['w']=l[2:]
            else:
                m=re.match(r'^(.*?)\[([^\]]+)\](.*)=(.+)$',l); assert m,l
                o=m[2]; h=''
                if '~' in o: o,h=o.split('~')
                o=o.split('|'); assert len(o)>=3 and len(set(o))==len(o),l
                T[-1]['s'].append([m[1],m[3],o,m[4].strip(),h])
    return T
def full(s): return re.sub(r'\s+',' ',s[0]+s[2][0]+s[1]).strip()
def words(f='tu.txt'):
    T=[]
    for l in rd(f):
        if not l.strip(): continue
        if l[0]=='#': a=l[2:].split('|'); T.append(dict(id=a[0],lv=int(a[1]),e=a[2],t=a[3],w=[])); continue
        T[-1]['w'].append(l.split('|'))
    return T
def bai(f):
    T=[]
    for l in rd(f):
        if not l.strip(): continue
        if l[:2]=='##':
            a=l[3:].split('|'); T.append(dict(lv=int(a[0]),e=a[1],t=a[2],v=a[3],x=[],q=[])); 
            if len(a)>4 and a[4][:2]=='7.': T[-1]['u']='u7-'+a[4][2:]; T[-1]['k']=a[5].split(',') if len(a)>5 else []  # k: chữ trong bài mang nghĩa khác từ điển của web, không gạch chân
            elif len(a)>4: T[-1]['who']={p.split('=')[0]:p.split('=')[1].split(' ',1) for p in a[4].split(';')}
            continue
        m=re.match(r'^([tmg])\|',l)
        if m:
            a=l.split('|'); k=a[0]
            if k=='t': assert len(a)==4 and a[2] in 'TF',l; T[-1]['q'].append(['t',a[1],a[2],a[3]])
            if k=='m': assert len(a)==6,l; T[-1]['q'].append(['m',a[1],a[2:5],a[5]])
            if k=='g': assert len(a)==4 and '___' in a[1],l; T[-1]['q'].append(['g',a[1],a[2],a[3]])
        else:
            m=re.match(r'^([A-Z]): (.+)$',l); T[-1]['x'].append([m[1],m[2]] if m and 'who' in T[-1] else l)
    return T
def ielts():
    T=[]
    for l in rd('ielts.txt'):
        if not l.strip() or l[0]=='#': continue
        k,lv,r=l.split('|',2); lv=int(lv)
        if k=='co': m=re.match(r'^(.*?)\[([^\]]+)\](.*)\|([^|]+)$',r); o=m[2].split('|'); assert len(set(o))==len(o)>=3,l; T.append([k,lv,m[1],m[3],o,m[4]]); continue
        T.append([k,lv]+r.split('|'))
    return T
if __name__=='__main__':
    G=gram(); W=words()+words('tu7.txt'); R=bai('doc.txt')+bai('doc7.txt'); L=bai('nghe.txt'); print(len(G),[len(t['s']) for t in G]); print(sum(len(t['w']) for t in W),'từ'); print(len(R),len(L),[len(b['q']) for b in R+L])
    for b in R:
        n=len(' '.join(b['x']).split()); print(b['lv'],n,end=' ')
    # đáp án điền phải có trong bài
    for b in R+L:
        x=' '.join(q if isinstance(q,str) else q[1] for q in b['x']).lower()
        for q in b['q']:
            if q[0]=='g' and q[2].lower() not in x: print('\nTHIẾU',b['t'],q)
