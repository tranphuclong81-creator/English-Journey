import json
from d import F
AU='/tmp/kho/au/play'
def one(f):
    j=json.load(open(f"{AU}/{f['id']}.json")); return dict(id=f['id'],y='dub',nm=f['name'],lv=f['lv'],m=f['mins'],vi=f['vi'],about=f['about'],cast={k:[v[0],v[1]] for k,v in f['cast'].items()},L=[dict(w=w,t=('Ah… ah… atchoo!' if t.startswith('Ah, ah') else t.replace('and,','and…')),vi=vi,s=m['s'],e=m['e'],k=m['k']) for (w,t,vi,_),m in zip(f['lines'],j['L'])])
def out(): return [one(f) for f in F],[[f['id'],'dub','',f['lv'],f['mins'],f['name'],5] for f in F]
if __name__=='__main__': json.dump([one(f) for f in F],open('/tmp/film/site/dub.json','w'),ensure_ascii=False)
