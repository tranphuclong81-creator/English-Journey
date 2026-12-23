import sys,json,base64,random; sys.path.insert(0,'/tmp/pk'); from run1 import *
s=open('/tmp/pk/site/js/pk-data.js',encoding='utf8').read(); Q=json.loads(s[s.index('{'):s.rindex('}')+1])['q']; by={}
for q in Q: by.setdefault(q['k'],[]).append(q)
PK={'syx':0,'cox':0,'idx':1,'gpx':0,'erx':1,'fox':0,'tfx':0,'hdx':1,'pax':1,'wrx':0,'chx':1,'lsx':0,'tyg':1,'tyw':0,'tyl':1,'tyf':1,'pic':'f_mango','use':0,'where':'w_in','taste':1,'qty':1,'clock':1,'map':1,'chart':'bar','hear':0,'listen':-1,'mean':1,'word':2,'gap':1,'syn':0,'ant':1,'col':0,'phr':0,'odd':2,'spell':0,'form':0,'prep':0,'err':2,'link':1,'resp':0,'speak':1,'stress':1,'read':0,'para':0,'write':0}
g=G((1280,720)); 
def pick(k):
    L=by[k]; v=PK[k]
    if v=='f_mango': return next(q for q in L if q.get('pic')=='r_kettle' or q.get('pic')=='f_mango')
    if v=='w_in': return next(q for q in L if str(q.get('pic','')).startswith('w_in'))
    if v=='bar': return next(q for q in L if isinstance(q['pic'],dict) and q['pic']['t']=='bar')
    return L[v]
out={}
for k in PK:
    q=pick(k); 
    if isinstance(q.get('pic'),str): g.pg.evaluate("k=>new Promise(ok=>{const e=G.img(k);const f=()=>e.ok?ok(e.ok):setTimeout(f,60);f()})",q['pic'])
    u=g.pg.evaluate("q=>{G.drawQ(q,0,0,'ask');return G.BD.bg&&0||0}",q); u=g.pg.evaluate("q=>{const o=G.BD.t.image||G.BD.t.source.data;G.drawQ(q,0,0,'ask');return o.toDataURL('image/jpeg',.9)}",q)
    open(f'/tmp/pk/qpdf/{k}.jpg','wb').write(base64.b64decode(u.split(',')[1])); out[k]=q
json.dump(out,open('/tmp/pk/qpdf/q.json','w'),ensure_ascii=False); print(g.err[:3]); g.close()
