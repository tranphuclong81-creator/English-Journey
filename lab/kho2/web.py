# ghép 4 bài đọc và 4 bài nghe mức Khó, Siêu khó vào js/kho-index.js và js/kho-data.js. Chạy sau lab/kho/web.py nếu có chạy lại tệp đó.
import sys,json,re,os,shutil
sys.path.insert(0,'/home/claude/english-journey/lab/kho2')
import doc,nghe
R='/home/claude/english-journey'; AU='/tmp/lis/kho2'; HERE=R+'/lab/kho2'
n=lambda s:re.sub(r'\s+',' ',s.replace('’',"'")).strip()
def load(f,name):
    s=open(f'{R}/js/{f}',encoding='utf8').read(); i=s.index('{'); return s[:i],json.JSONDecoder().raw_decode(s[i:])[0]
def span(T,s):
    s=n(s); X=[(n(x[1]),x) for x in T if x[4]>=0]
    for q,x in X:
        if s==q: return [x[2],x[3]]
    for q,x in X:
        if s in q: return [x[2],x[3]]
    best=None
    for i in range(len(X)):
        acc=''
        for j in range(i,min(i+6,len(X))):
            acc=n(acc+' '+X[j][0])
            if s in acc:
                if best is None or j-i<best[1]-best[0]: best=(i,j)
                break
    return [X[best[0]][1][2],X[best[1]][1][3]] if best else None
h1,IX=load('kho-index.js','IX'); h2,D=load('kho-data.js','D'); NEW={e['id'] for e in doc.E}|{e['id'] for e in nghe.E}; SN=set(doc.P)|set(nghe.L)
IX['e']=[a for a in IX['e'] if a[0] not in NEW]; D['e']=[e for e in D['e'] if e['id'] not in NEW]
for k in SN: IX['s'].pop(k,None); D['P'].pop(k,None); D['L'].pop(k,None)
IX['t'].setdefault('sent',['Điền câu','Sentence completion']); miss=[]; marks=lambda e:sum(2 if e['y'] in('two','ltwo') else 1 for _ in e['i'])
def put(e,tr,I):
    d={'id':e['id'],'y':e['y'],'nm':e['nm'],'lv':3,'tr':tr,'m':e['m'],'q':e['q'],'on':e['on']}
    for k in('bank','limit','head','groups','letters','summary'):
        if k in e: d[k]=e[k]
    d['i']=I; D['e'].append(d); IX['e'].append([e['id'],e['y'],e['on'],3,e['m'],e['nm'],marks(e),tr])
for k,p in doc.P.items(): IX['s'][k]=[p['t'],p['v'],3,0,p['tr']]; D['P'][k]={'t':p['t'],'v':p['v'],'c':p['c'],'lv':3,'p':p['p'],'src':p['src'],'w':p['w']}
for e in doc.E: put(e,doc.P[e['on']]['tr'],[{k:i[k] for k in('q','a','w','o','ev') if k in i} for i in e['i']])
ok=[k for k in nghe.L if os.path.exists(f'{AU}/{k}.json')]
for k in ok:
    a=nghe.L[k]; j=json.load(open(f'{AU}/{k}.json')); shutil.copy(f'{AU}/{k}.mp3',f'{R}/audio/kho/{k}.mp3'); json.dump(j,open(f'{HERE}/{k}.json','w'),ensure_ascii=False)
    IX['s'][k]=[a['t'],a['v'],3,a['part'],a['tr']]; D['L'][k]={'t':a['t'],'v':a['v'],'c':a['c'],'lv':3,'part':a['part'],'src':a['src'],'w':a['w'],'dur':j['dur'],'T':j['T']}
for e in nghe.E:
    if e['on'] not in ok: continue
    T=D['L'][e['on']]['T']; I=[]
    for z,i in enumerate(e['i']):
        x={k:i[k] for k in('q','a','w','o') if k in i}; t=span(T,i.get('clip') or i['ev'])
        if t: x['t']=t
        else: miss.append((e['id'],z+1,i['ev']))
        if i.get('clip'): x['c']=i['clip']
        I.append(x)
    put(e,nghe.L[e['on']]['tr'],I)
o=lambda e:(e['id'][0]!='R',e['id']) if isinstance(e,dict) else (e[0][0]!='R',e[0])
IX['e'].sort(key=o); D['e'].sort(key=o); js=lambda v:json.dumps(v,ensure_ascii=False,separators=(',',':'))
key=lambda k:(k[0]!='P',int(k[1:])); IX['s']={k:IX['s'][k] for k in sorted(IX['s'],key=key)}
open(f'{R}/js/kho-index.js','w',encoding='utf8').write(h1+js(IX)+';\n'); open(f'{R}/js/kho-data.js','w',encoding='utf8').write(h2+js(D)+';\n')
print('bài',len(IX['e']),'Reading',sum(a[0][0]=='R' for a in IX['e']),'Listening',sum(a[0][0]=='L' for a in IX['e']),'câu',sum(a[6] for a in IX['e']),'thiếu mốc',miss,'chờ thu',[k for k in nghe.L if k not in ok])
