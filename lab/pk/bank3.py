# Bộ câu khó mức IELTS và dạng tự gõ, dựng từ bank3_txt.py và kho từ của lớp
import sys,re,json; sys.path.insert(0,'/tmp/pk'); import bank3_txt as B
from bank import bank; from collections import Counter
Q=[]
def add(k,i,ins,main,ok,bad,vi,**x):
    o=[ok]+(bad.split(';') if isinstance(bad,str) else list(bad)); assert len(set(o))==len(o),(k,main,o); Q.append(dict(id=f'{k}_{i}',k=k,ins=ins,main=main,o=o,vi=vi,lv=3,**x))
S=lambda n:[l.split('|') for l in getattr(B,n).split('\n')]
for i,(a,b,c,v) in enumerate(S('SYX')): add('syx',i,'What does the word in yellow mean?',a,b,c,v)
for i,(a,b,c,v) in enumerate(S('COX')): add('cox',i,'Complete the collocation',a,b,c,v)
for i,(a,b,c,v) in enumerate(S('GPX')): add('gpx',i,'Grammar',a,b,c,v)
for i,(a,b,c,v) in enumerate(S('ERX')): add('erx',i,'Find the mistake',a,b,c,v)
for i,(a,b,c,v) in enumerate(S('FOX')): m=re.match(r'(.*) \((\w+)\)$',a); add('fox',i,'Choose the right form',m[1],b,c,v,sub=f'**{m[2]}**')
for i,(a,b,c,v) in enumerate(S('PAX')): add('pax',i,'Which one means the same?',a,b,c,v,**({'long':1} if len(a)>60 else {}))
for i,(a,s,t,v) in enumerate(S('TFX')): add('tfx',i,'True, False or Not given?',a,t,[x for x in('True','False','Not given') if x!=t],v,sub=f'**{s}**',long=1,fix=1)
for i,(a,b,c,v) in enumerate(S('HDX')): add('hdx',i,'Choose the best heading',a,b,c,v,long=1)
for i,(a,b,c,v) in enumerate(S('WRX')): add('wrx',i,'Writing',a,b,c,v)
for i,(a,b,c,v) in enumerate(S('IDX')): add('idx',i,'What does it mean?' if a[0]=='“' else 'Choose the phrasal verb',a,b,c,v)
for i,(s,m,a,c) in enumerate(S('LSX')): add('lsx',i,'Listen carefully',m,a,c,s,say=s)
for i,(n,d,a,c,v) in enumerate(B.BRX): add('chx','b%d'%i,'Which sentence is true?','',a,c,v,pic=dict(t='bar',n=n,x=list(d),y=list(d.values())))
for i,(n,y,L,a,c,v) in enumerate(B.LNX): add('chx','l%d'%i,'Which sentence is true?','',a,c,v,pic=dict(t='line',n=n,y=L,x=[str(y+j) for j in range(len(L))]))
# tự gõ: một từ, chỉ chữ cái
ok=lambda w:re.fullmatch('[a-z]{4,13}',w or '')
def typed(k,i,ins,main,a,vi,**x): Q.append(dict(id=f'{k}_{i}',k=k,ins=ins,main=main,o=[a,''],vi=vi,lv=3,ty=1,**x))
P=bank(); n=0; seen=set()
for q in P:
    if q['k']=='gap' and ok(q['o'][0]) and q['main'].count('___')==1 and not q['main'].startswith('___'): typed('tyg',n,'Type the missing word',q['main'],q['o'][0],q['vi'],w=q.get('w'),fl=1); n+=1
n=0
for q in P:
    if q['k']=='word' and ok(q['o'][0]): typed('tyw',n,'Type the word',q['main'],q['o'][0],q['vi'],w=q['w'],sub=q['sub'],fl=1); n+=1
snd=json.loads((lambda s:s[s.index('{'):s.rindex('}')+1])(open('/tmp/pk/site/js/pk-data.js',encoding='utf8').read()))['snd']; n=0
for q in P:
    if q['k']=='word' and ok(q['o'][0]) and 'w:'+q['w'] in snd and q['w']==q['o'][0]: typed('tyl',n,'Listen and type','**Type the word you hear**',q['o'][0],q['vi'],w=q['w'],sub=q['vi'],al='w:'+q['w'],fl=0); n+=1
n=0
for q in list(Q):
    if q['k']=='fox' and ok(q['o'][0].lower()) and not q['main'].startswith('___'): typed('tyf',n,'Type the right form',q['main'],q['o'][0],q['vi'],sub=q['sub'],fl=0); n+=1
json.dump(Q,open('/tmp/pk/bank3.json','w',encoding='utf8'),ensure_ascii=False); C=Counter(q['k'] for q in Q); print(len(Q),dict(C)); print('dài nhất',max((max(map(len,q['o'])),q['id']) for q in Q),max((len(q['main']),q['id']) for q in Q))
