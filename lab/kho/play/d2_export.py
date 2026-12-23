import json,os
from d2 import F2
AU='/tmp/kho/au/play'
def one(f):
    j=json.load(open(f"{AU}/{f['id']}.json")); return dict(id=f['id'],y='dub',nm=f['name'],lv=f['lv'],m=f['mins'],vi=f['vi'],about=f['about'],long=1,cast={k:[v[0],v[1]] for k,v in f['cast'].items()},L=[dict(w=w,t=t,vi=vi,em=em,s=m['s'],e=m['e'],k=m['k']) for (w,t,vi,em),m in zip(f['lines'],j['L'])])
def out(): return [one(f) for f in F2 if os.path.exists(f"{AU}/{f['id']}.json")]
def fake(f): # chưa có giọng: ước lượng độ dài để dựng thử
    L=[];t=.2
    for w,tx,vi,em in f['lines']: d=.55+.27*len(tx.split()); L.append(dict(w=w,t=tx,vi=vi,em=em,s=[t,t+d],e='4678654785'*int(d*2),k=[1]*len(tx.split()))); t+=d+.35
    return dict(id=f['id'],nm=f['name'],vi=f['vi'],about=f['about'],cast={k:[v[0],v[1]] for k,v in f['cast'].items()},L=L)
