# Soạn đề khu trò chơi: python3 gen.py  → js/arc-data.js   (thêm ../../voice ngữ điệu bằng tones.py)
import re,json,os,random,sys
H=os.path.dirname(os.path.abspath(__file__));W=H+'/../..';E=[];warn=[]
def lv(l,y,m=None):
    p=l[1:].split('|');return dict(id=p[0],y=y,nm=p[1],vi=p[2],lv=int(p[3]),m=int(p[4]),tip=p[5] if len(p)>5 else '',i=[])
def rd(f):
    for l in open(H+'/'+f,encoding='utf8'):
        l=l.rstrip('\n')
        if l and not l.startswith('# '): yield l
src=open(W+'/js/play-data.js',encoding='utf8').read()
PD=json.loads(src[src.index('[' if src.find('[')<src.find('{') else '{'):src.rstrip().rstrip(';').rfind(']')+1] if False else 'null')
def play():
    """dữ liệu phim trong js/play-data.js"""
    i=src.index('=')+1; d=json.JSONDecoder(); s=src[i:].lstrip(); o,_=d.raw_decode(s); return o
P=play(); P=P if isinstance(P,list) else P.get('L') or P.get('i') or list(P.values()); FL={e['id']:e for e in P if isinstance(e,dict) and e.get('y')=='dub'}
kd=open(W+'/js/kho-data.js',encoding='utf8').read(); AT=[json.loads(m.group(1)) for m in re.finditer(r'"T":(\[\[.*?\]\])',kd)]
# S
c=None
for l in rd('train.txt'):
    if l[0]=='=': c=lv(l,'train');E.append(c);continue
    p=[x.strip() for x in l.split('|')];o=dict(vi=p[0],c=[x.strip() for x in p[1].split(' / ')],x=[x.strip() for x in p[2].split(' / ')],w=p[3])
    if len(p)>4: o['alt']=[[x.strip() for x in a.split(' / ')] for a in p[4].split(';')]
    for a in o.get('alt',[]):
        if sorted(a)!=sorted(o['c']): warn.append('alt '+p[0])
    if set(o['x'])&set(o['c']): warn.append('nhiễu trùng '+p[0])
    c['i'].append(o)
# W
for l in rd('chain.txt'):
    if l[0]=='=': c=lv(l,'chain');E.append(c);continue
    p=[x.strip() for x in l.split('|')];f,n=p[0].split(':');
    if f not in FL: warn.append('thiếu phim '+f);continue
    L=FL[f]['L'][int(n)-1];t=L['t'];w=[re.sub(r"[^\w’'-]",'',x).lower() for x in t.replace('…',' ').split()];w=['I' if x=='i' else re.sub(r"^i(?=['’])",'I',x) for x in w if x]
    names={x for x in re.findall(r"(?<=[a-z,] )([A-Z][a-z]+)",t)};w=[next((N for N in names if N.lower()==x),x) for x in w]
    x=[z.strip() for z in p[1].split(' / ')]
    if set(x)&set(w): warn.append('nhiễu trùng %s %s'%(p[0],set(x)&set(w)))
    if len(w)>13 or len(w)<3: warn.append('%s dài %d: %s'%(p[0],len(w),t))
    c['i'].append(dict(src=f,t=L['s'],c=w,x=x,f=t,w=p[2],vi=FL[f]['cast'][L['w']][0]))
# H
for l in rd('hunt.txt'):
    if l[0]=='=': c=lv(l,'hunt');E.append(c);c['i']=[dict(h='',p=[])];continue
    if l[0]=='#': c['i'][0]['h']=l[1:];continue
    def f(m):
        a=m.group(1).split('|');
        if len(a)!=5: warn.append('hunt '+m.group(0))
        if a[0]==a[1]: return a[0]
        if len(set(a[1:4]))<3 or a[0] in a[1:4]: warn.append('hunt trùng '+m.group(0))
        return m.group(0)
    c['i'][0]['p'].append(re.sub(r'\{([^}]*)\}',f,l))
# C
for l in rd('catch.txt'):
    if l[0]=='=': p=l.split('|');c=lv(l,'catch');c['b']=p[6].split(';');E.append(c);continue
    p=l.split('|');c['i'].append(dict(t=p[0],a=int(p[1]),w=p[2]))
    if int(p[1])>=len(c['b']): warn.append('catch '+l)
# G
exec(open(H+'/line.py',encoding='utf8').read())
for i,nm,vi,le,tip,its in L:
    c=dict(id=i,y='line',nm=nm,vi=vi,lv=le,m=4+le,tip=tip,i=[]);E.append(c)
    for t,d,x,mx,st,gr,u,S,w in its:
        o=dict(t=t,d=d,x=x,max=mx,step=st,grid=gr,u=u,s=[dict(n=a,v=b,g=g) for a,b,g in S],w=w)
        if i=='G04': o['k']='bar';o['st0']=0
        for a,b,g in S:
            if len(b)!=len(x) or any(v%st or v>mx for v in b): warn.append('line '+t)
        c['i'].append(o)
# O
for l in rd('spot.txt'):
    if l[0]=='=': c=lv(l,'spot');E.append(c);continue
    if l[0]=='+':
        s,h,r=l[1:].split('|');a,b=map(int,r.split('-'));T=AT[int(s[1])-1];o=dict(src=s,h=h,n=0,T=[dict(w='' if 'LECT' in x[0] else x[0].title(),s=x[1],f=x[1],t=[round(x[2],2),round(x[3],2)]) for x in T[a:b+1]]);o['a']=a;c['i'].append(o);continue
    n,z=l.split(': ');fk,rl=z.split('|');q=o['T'][int(n)-o['a']];
    if len(re.findall(r'\b%s\b'%re.escape(rl),q['s']))!=1: warn.append('spot %s không thấy: %s'%(l,q['s']))
    q['s']=re.sub(r'\b%s\b'%re.escape(rl),'{%s|%s}'%(fk,rl),q['s'],1);o['n']+=1
for c in E:
    for o in c['i']: o.pop('a',None) if c['y']=='spot' else 0
# F
for l in rd('flash.txt'):
    if l[0]=='=': c=lv(l,'flash');E.append(c);continue
    if l[0]=='>': c['tx']=l[1:];continue
    q,o,ev=l.split('|');o=[x.strip() for x in o.split(' / ')];rn=random.Random(q);r=o[0];rn.shuffle(o)
    if ev not in c['tx']: warn.append('flash bằng chứng: '+ev)
    c['i'].append(dict(q=q,o=o,a=o.index(r),ev=ev))
# P
for l in rd('twins.txt'):
    if l[0]=='=': c=lv(l,'twins');E.append(c);continue
    a,b,v=l.split('|');c['i'].append(dict(a=a,b=b,vi=v))
# Q
for l in rd('clues.txt'):
    if l[0]=='=': c=lv(l,'clues');E.append(c);continue
    a,p,v,g,e=l.split('|');g=[x.strip() for x in g.split(' ; ')];c['i'].append(dict(a=a,p=p,vi=v,c=g,e=e))
    if len(g)!=3 or any(a in x.lower() for x in g): warn.append('clue '+a)
# X: tự xếp ô chữ, thử nhiều lần lấy bản gọn nhất
def layout(ws,seed):
    r=random.Random(seed);ws=sorted(ws,key=lambda w:-len(w)+r.random()*3);G={};out=[]
    def can(w,y,x,d):
        dy,dx=(1,0) if d else (0,1)
        if (y-dy,x-dx) in G or (y+dy*len(w),x+dx*len(w)) in G: return -1
        n=0
        for i,ch in enumerate(w):
            q=(y+dy*i,x+dx*i)
            if q in G:
                if G[q][0]!=ch or d in G[q][1]: return -1
                n+=1
            elif (q[0]+dx,q[1]+dy) in G or (q[0]-dx,q[1]-dy) in G: return -1
        return n
    def put(w,y,x,d):
        for i,ch in enumerate(w):
            q=(y+(i if d else 0),x+(0 if d else i));G.setdefault(q,(ch,set()))[1].add(d)
        out.append((w,y,x,d))
    put(ws[0],0,0,0);rest=ws[1:]
    for _ in range(4):
        for w in rest[:]:
            B=None
            for (y,x),(ch,ds) in list(G.items()):
                for i,h in enumerate(w):
                    if h!=ch: continue
                    for d in (0,1):
                        yy,xx=y-(i if d else 0),x-(0 if d else i);n=can(w,yy,xx,d)
                        if n<1: continue
                        ys=[k[0] for k in G]+[yy,yy+(len(w)-1 if d else 0)];xs=[k[1] for k in G]+[xx,xx+(0 if d else len(w)-1)];hh,ww=max(ys)-min(ys)+1,max(xs)-min(xs)+1;s=(max(hh,ww)*3+hh+ww)-n*6+r.random()
                        if B is None or s<B[0]: B=(s,yy,xx,d)
            if B: put(w,*B[1:]);rest.remove(w)
    if rest: return None
    my=min(k[0] for k in G);mx=min(k[1] for k in G);hh=max(k[0] for k in G)-my+1;ww=max(k[1] for k in G)-mx+1
    return (max(hh,ww*1.15)*3+hh+ww,hh,ww,[(w,y-my,x-mx,d) for w,y,x,d in out])
def cross(c,it):
    B=min((x for x in (layout([i['a'] for i in it],s) for s in range(700)) if x),key=lambda z:z[0]);pos={w:(y,x,d) for w,y,x,d in B[3]};no={}
    for y,x in sorted({(p[0],p[1]) for p in pos.values()}): no[(y,x)]=len(no)+1
    for i in it: i['r'],i['c'],i['d']=pos[i['a']];i['no']=no[(i['r'],i['c'])]
    c['i']=sorted(it,key=lambda i:(i['d'],i['no']));print(c['id'],'%dx%d'%(B[1],B[2]),end='  ')
bag=None
for l in list(rd('cross.txt'))+['=end|||1|1|']:
    if l[0]=='=':
        if bag: cross(c,bag)
        if l.startswith('=end'): break
        c=lv(l,'cross');E.append(c);bag=[];continue
    a,p,v,q=l.split('|');bag.append(dict(a=a,p=p,vi=v,q=q))
    if q.count('___')!=1: warn.append('cross '+a)
print()
# U
for l in rd('burger.txt'):
    if l[0]=='=': c=lv(l,'burger');E.append(c);continue
    if l[0]=='?': p,q=l[1:].split('|');o=dict(part=p,q=q,L=[]);c['i'].append(o);continue
    a,b=l.split('||');a=[x.strip() for x in a.split(' / ')];b=[x.strip() for x in b.split(' / ')]
    if len(a)!=3 or len(b)!=3: warn.append('burger %d %d %s'%(len(a),len(b),l[:60]))
    o['L'].append(dict(o=a,w=b))
for c in E:
    if c['y']=='burger':
        for o in c['i']:
            if len(o['L'])!=3: warn.append('burger lớp '+o['q'])
# K
exec(open(H+'/talk.py',encoding='utf8').read())
for i,nm,vi,le,q,b,k,s,v,*tip in T: E.append(dict(id=i,y='talk',nm=nm,vi=vi,lv=le,m=6+le,tip='Nói sai cứ nói tiếp. Quan trọng là **không im lặng**.',i=[dict(q=q,b=b,k=[x.split('|') for x in k],s=s,v=[x.split('|') for x in v])]))
# sáng tạo
_L=L;ns={};exec(open(H+'/make.py',encoding='utf8').read(),ns)
esc=re.escape
def uses(t,w):
    return any(re.search(r'(^|[^A-Za-z])'+esc(x.strip())+r'(s|es|ed|d|ing|ies)?(?![A-Za-z])',t,re.I) for x in w.split('|'))
for y,L_ in (('dice',ns['E']),('invent',ns['I']),('next',ns['A'])):
    for e in L_:
        e['y']=y;o=e['i'][0];ex=o['ex'].replace('**','');n=sum(uses(ex,w) for w in o['need']);wc=len(re.findall(r"[A-Za-z][A-Za-z'’-]*",ex))
        if n<o['use'] or wc<o['min']: warn.append('bài mẫu %s: %d/%d cụm, %d/%d từ'%(e['id'],n,o['use'],wc,o['min']))
        for m,rx in o.get('also',[]):
            if not re.search(rx,ex,re.I): warn.append('mẫu %s thiếu: %s'%(e['id'],m))
        if y=='dice' and sum(uses(ex,g[1]) for g in o['reel'][0])<4: warn.append('mẫu %s ít xúc xắc'%e['id'])
        E.append(e)
n3={};exec(open(H+'/make3.py',encoding='utf8').read(),n3)
for e in n3['CM']:
    o=e['i'][0];t=' '.join([o['first']['ta'],o['first']['tb']]+o['ex']).replace('’',"'");n=sum(uses(t,w.replace('’',"'")) for w in o['need'])
    if n<o['use']: warn.append('truyện mẫu %s %d cụm'%(e['id'],n))
for e in n3['AL']:
    for w in e['i']:
        t=w['ex'];h=sum(bool(re.search(r'(?<![a-z])('+g['k']+r')',t,re.I)) for g in w['g'])
        if h<2 or len(t.split())<8: warn.append('tả %s %d ý'%(w['w'],h))
        for b in w['bad']:
            if re.search(r'(?<![a-z])'+re.escape(b)+r'(?![a-z])',t,re.I): warn.append('tả %s dùng chữ cấm %s'%(w['w'],b))
E+=n3['PT']+n3['CM']+n3['DB']+n3['AL']
if os.path.exists(H+'/tones.json'): E+=json.load(open(H+'/tones.json',encoding='utf8'))
json.dump(E,open(H+'/all.json','w'),ensure_ascii=False)
open(W+'/js/arc-data.js','w',encoding='utf8').write('/* Đề khu trò chơi, máy soạn từ lab/arc/. Đừng sửa tay. */\nwindow.I8_ARC_DATA='+json.dumps(E,ensure_ascii=False,separators=(',',':'))+';\n')
from collections import Counter
print(len(E),dict(Counter(e['y'] for e in E)),os.path.getsize(W+'/js/arc-data.js'));print('\n'.join('!! '+w for w in warn) or 'không lỗi')
