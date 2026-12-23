# gộp 100 bài, xếp lại vị trí đáp án cho đều A/B/C ở các bài trắc nghiệm ngắn
import re,random
import r1,r2,r3,l1,l2,l3
from base import *
_r=random.Random(2026); _bag=[]
def _next(n,last):
    global _bag
    for _ in range(20):
        if not _bag: _bag=[0,1,2]*2; _r.shuffle(_bag)
        k=_bag.pop()
        if k<n and not(len(last)>1 and last[-1]==last[-2]==k): return k
    return _r.randrange(n)
for e in E:
    if e['type'] not in('ref','guess','long','link','para','trap','signal','predict','form','gist'): continue
    last=[]
    for i in e['items']:
        if 'o' not in i or len(i['o'])!=3 or re.search(r'\\b[ABC] (là|sai|bị|chỉ)',i['why']) or sum(bool(re.search(r'\\d',o)) for o in i['o'])>1: last.append(i.get('a')); continue
        k=_next(3,last); right=i['o'][i['a']]; rest=[o for j,o in enumerate(i['o']) if j!=i['a']]; rest.insert(k,right); i['o']=rest; i['a']=k; last.append(k)
# hai bài "đèn tín hiệu": xếp danh sách theo bảng chữ cái để đáp án không nằm đúng thứ tự A, B, C
for e in E:
    if e['type']=='sign':
        old=dict(e['bank']); new=sorted(old.values()); mp={k:'ABCDEFGH'[new.index(v)] for k,v in old.items()}
        e['bank']=[('ABCDEFGH'[i],t) for i,t in enumerate(new)]
        for i in e['items']: i['a']=mp[i['a']]
