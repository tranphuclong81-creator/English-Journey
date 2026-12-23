import json,random,os
from b import R
AU='/tmp/kho/au/play'
PL={'stockings','candles','biscuits and milk','presents','herbs','headphones','books','cakes','newspapers'}
def one(r):
    j=json.load(open(f"{AU}/{r['id']}.json")); T=j['T']; L=r['lines']
    for i,l in enumerate(L): assert ' '.join(x[1] for x in T if x[0]==i)==l,('bản thu khác lời',r['id'],i,l)
    ks=[i[0] for i in r['items']]; tray=ks[:]; rnd=random.Random(r['id'])
    # khay đồ xáo trộn: không món nào đứng đúng thứ tự được nhắc tới
    while any(a==b for a,b in zip(ks,tray)): rnd.shuffle(tray)
    I=[]
    for k,n,sp,ph,(a,b),w in r['items']:
        txt=' '.join(L[a:b+1]); assert ph.lower() in txt.lower() or any(ph.lower() in x.lower() for x in L),(r['id'],k,ph)
        assert sp in r['spots'],(r['id'],k,sp)
        t=[min(x[2] for x in T if x[0]==a),max(x[3] for x in T if x[0]==b)]
        I.append(dict(k=k,n=n,sp=sp,ph=ph,t=t,w=w,**({'pl':1} if n in PL else {})))
    assert len({i['sp'] for i in I})==len(I)==7,r['id']
    return dict(id=r['id'],y='room',nm=r['name'],lv=r['lv'],m=r['mins'],vi=r['vi'],who=r['who'],q='Listen and put each thing in the right place.',items=I,tray=tray,spots=r['spots'],L=dict(T=T,dur=j['dur']))
def out():
    ok=[r for r in R if os.path.exists(f"{AU}/{r['id']}.json")]
    return [one(r) for r in ok],[[r['id'],'room','',r['lv'],r['mins'],r['name'],7] for r in ok]
if __name__=='__main__':
    for e in out()[0]: print(e['id'],e['L']['dur'],[(i['k'],i['t']) for i in e['items']],e['tray'])
