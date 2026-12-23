import sys,re; sys.path.insert(0,'/tmp/kho')
from data import *
from collections import Counter
bad=[]
n=lambda s:re.sub(r'\s+',' ',s.replace('’',"'")).strip()
def ptext(p): return n(' '.join(t for _,t in P[p]['paras']))
def ltext(a): return n(' '.join(x[2] for x in L[a]['lines']))
for e in E:
    on=e['on']; src=None
    if on in P: src=ptext(on)
    if on in L: src=ltext(on)
    B=[b[0] for b in e.get('bank',[])]
    if B and len(set(B))!=len(B): bad.append((e['id'],'bank dup'))
    used=[i['a'] for i in e['items'] if B and not isinstance(i['a'],list)]
    if B and e['type'] in('skim','head','ends','bank','pairs','sign') and len(set(used))!=len(used): bad.append((e['id'],'bank reused',used))
    for k,i in enumerate(e['items'],1):
        t=(e['id'],k)
        if B and i['a'] not in B: bad.append((t,'answer not in bank',i['a']))
        if 'letters' in e and i['a'] not in e['letters']: bad.append((t,'letter'))
        if 'o' in i and not isinstance(i['a'],list) and not(0<=i['a']<len(i['o'])): bad.append((t,'idx'))
        if 'o' in i and len(set(i['o']))!=len(i['o']): bad.append((t,'opt dup'))
        ev=n(i.get('ev') or '')
        if src and e['type'] not in('predict','sign') and not ev and e['type'] not in('shad','dict'): bad.append((t,'no ev'))
        if src and ev and e['type']!='sign' and ev not in src: bad.append((t,'EV NOT FOUND',ev))
        if 'clip' in i and i['clip'] and n(i['clip']) not in src: bad.append((t,'CLIP NOT FOUND',i['clip']))
        if e['type']=='info':
            para=dict(P[on]['paras'])[i['a']]
            if ev not in n(para): bad.append((t,'ev wrong para',i['a'],ev))
        if e['type'] in('head','skim'):
            para=dict(P[on]['paras'])[i['q'][-1]]
            if ev not in n(para): bad.append((t,'ev wrong para',i['q'],ev))
        if 'limit' in e and isinstance(i['a'],str):
            a=i['a'].split('|')[0]; lim={'ONE':1,'TWO':2,'THREE':3}
            m=re.search(r'(ONE|TWO|THREE) WORDS?',e['limit']); mx=lim[m.group(1)] if m else 2
            if len(a.split())>mx and e['type'] not in('num',): bad.append((t,'over limit',a))
            if src and on in P and a!='100' and a.lower() not in src.lower(): bad.append((t,'ANSWER NOT IN TEXT',a))
            if src and on in L and a.lower() not in src.lower() and not re.search(r'\d',a): bad.append((t,'ANSWER NOT IN SCRIPT',a))
        if '___' in i.get('q','') and i['q'].count('___')>1: bad.append((t,'two gaps'))
        if e['type'] in('sent','note','flow','summ','form','lflow','lnote') and '___' not in i['q']: bad.append((t,'no gap'))
        if not i.get('why') and e['type'] not in('dict','shad'): bad.append((t,'no why'))
        if e['type']=='shad':
            a=re.sub(r'[^a-z]','',i['q'].lower()); b=re.sub(r'[^a-z]','',i['mark'].lower())
            if a!=b: bad.append((t,'mark mismatch',i['q'],i['mark']))
for b in bad: print(b)
print('checked',len(E),'problems',len(bad))
# phân bố đáp án
for ty in('tfng','ynng','tfpair'): print(ty,Counter(i['a'] for e in E if e['type']==ty for i in e['items']))
c=Counter(); 
for e in E:
    if e['type'] in('mcq','mcqx','lmcq','trap','para','ref','guess','long','link','gist','signal','agree','predict','form'):
        for i in e['items']:
            if isinstance(i['a'],int): c['ABCD'[i['a']]]+=1
print('mcq letters',c)
for e in E:
    if all(isinstance(i.get('a'),int) for i in e['items']): print(e['id'],e['type'],''.join('ABCD'[i['a']] for i in e['items']),end=' | ')
