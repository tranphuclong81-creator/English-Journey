# xuất dữ liệu cho web: js/kho-index.js (nhẹ, tải cùng trang) và js/kho-data.js (tải khi mở bài)
import sys,json,re,os,subprocess
sys.path.insert(0,'/tmp/kho')
from data import *; from meta import *; from farm import farm
import words
R='/home/claude/english-journey'; AU='/tmp/kho/au'; miss=[]
n=lambda s:re.sub(r'\s+',' ',s.replace('’',"'")).strip()
def tl(a): return json.load(open(f'{AU}/{a}.json'))
def span(T,s):
    s=n(s); X=[(n(x['s']),x) for x in T if x['i']>=0]
    for q,x in X:
        if s==q: return [x['t0'],x['t1']]
    for q,x in X:
        if s in q: return [x['t0'],x['t1']]
    best=None
    for i in range(len(X)):  # nhiều câu liền nhau: lấy khung ngắn nhất chứa đủ lời
        acc=''
        for j in range(i,min(i+6,len(X))):
            acc=n(acc+' '+X[j][0])
            if s in acc:
                if best is None or j-i<best[1]-best[0]: best=(i,j)
                break
    if best: return [X[best[0]][1]['t0'],X[best[1]][1]['t1']]
    return None
out=[]
for e in E:
    ty=tkey(e); d={'id':e['id'],'y':ty,'nm':e['name'],'lv':e['lv'],'m':e['mins'],'q':e['ins']}
    if ty=='agree': d['q']='Listen to two people. Does the second speaker agree?'
    if ty=='who': d['q']='Who says or thinks this? Choose Leo, Anna or both.'
    if e['on']: d['on']=e['on']
    for k in('bank','limit','head','groups','letters','timer','grid','only','table','summary'):
        if k in e: d[k]=e[k]
    if ty=='diag': d['pic']='img/kho-capybara.webp'; d['pins']=[[26.9,26.8,9,13],[61.5,52.4,72,17],[92.7,52.4,96.5,30],[46.5,92.5,66,95],[14.2,43.7,5,63]]
    if ty=='map': d['map']=1
    I=[]; T=tl(e['on'])['T'] if e['on'] in L and os.path.exists(f"{AU}/{e['on']}.json") else None; M=tl(e['id'])['T'] if e['items'][0].get('au') and os.path.exists(f"{AU}/{e['id']}.json") else None
    for k,i in enumerate(e['items']):
        x={'q':i.get('q',''),'a':i['a'] if 'a' in i else 0,'w':i.get('why','')}
        if 'o' in i: x['o']=i['o']
        if i.get('src'): x['s']=i['src']
        if i.get('x'): x['x']=i['x']
        if i.get('mark'): x['mk']=i['mark']
        if i.get('clip'): x['c']=i['clip']
        if e['on'] in P and i.get('ev'): x['ev']=i['ev']
        if e['on'] in L:
            s=i.get('clip') or i.get('ev')
            if s and T is not None and ty!='predict':
                t=span(T,s); 
                if t: x['t']=t
                else: miss.append((e['id'],k+1,s))
        if M: x['t']=M[k]
        if i.get('au'): x['c']=' / '.join(re.sub(r'\[([^\]]+)\]\([^)]*\)',r'\1',s) for _,s in i['au'])
        I.append(x)
    d['i']=I; out.append(d)
PS={p['id']:{'t':p['title'],'v':p['vi'],'c':p['topic'],'lv':p['lv'],'p':p['paras'],'src':p['src'],'w':words.W[p['id']]} for p in P.values()}
LS={}
for a in L.values():
    x={'t':a['title'],'v':a['vi'],'c':a['topic'],'lv':a['lv'],'part':a['part'],'src':a['src'],'w':words.W[a['id']]}
    if os.path.exists(f"{AU}/{a['id']}.json"):
        j=tl(a['id']); x['dur']=j['dur']; x['T']=[[('' if s['i']<0 else a['lines'][s['i']][1]),s['s'],s['t0'],s['t1'],s['i']] for s in j['T']]
    LS[a['id']]=x
marks=lambda e:sum(2 if isinstance(i['a'] if 'a' in i else 0,list) and tkey(e)=='two' or tkey(e)=='ltwo' else 1 for i in e['items'])
ix=[[e['id'],tkey(e),e['on'] or '',e['lv'],e['mins'],e['name'],marks(e)] for e in E]
js=lambda o:json.dumps(o,ensure_ascii=False,separators=(',',':'))
sys.path.insert(0,'/tmp/kho/play'); import export as PX; GIX=PX.build()
idx='/* Đường lên đỉnh 100 bài: danh mục (tạo từ lab/kho/web.py, không sửa tay) */\nwindow.I8_KHO_IX='+js({'e':ix,'t':{k:[v[0],v[1]] for k,v in T.items()} if False else {**{k:[v[0],v[1]] for k,v in __import__('meta').T.items()},**PX.TY},'g':GIX,'gm':PX.GM,'s':{**{p['id']:[p['title'],p['vi'],p['lv']] for p in P.values()},**{a['id']:[a['title'],a['vi'],a['lv'],a['part']] for a in L.values()}},'xp':XP,'day':DAY,'week':WEEK,'camp':CAMP,'skill':SKILL})+';\n'
dat='/* Đường lên đỉnh 100 bài: bài đọc, lời thoại, câu hỏi, đáp án (tạo từ lab/kho/web.py, không sửa tay) */\nwindow.I8_KHO_DATA='+js({'e':out,'P':PS,'L':LS,'farm':farm()})+';\n'
open(f'{R}/js/kho-index.js','w').write(idx); open(f'{R}/js/kho-data.js','w').write(dat)
print('index',len(idx)//1024,'KB data',len(dat)//1024,'KB','thiếu mốc',len(miss),miss[:6])
