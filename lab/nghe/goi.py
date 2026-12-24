# đọc goi.txt
import os,re
H=os.path.dirname(os.path.abspath(__file__))
def load():
    O=[];g=None;s=None
    for l in open(H+'/goi.txt',encoding='utf8'):
        l=l.rstrip('\n')
        if not l or l[0]=='#': continue
        if l[0]=='=':
            p=l[1:].split('|'); g=dict(id=p[0],lv=int(p[1]),pic=p[2],noise=p[3],who=p[4],at=p[5],vr=p[6],vc=p[7],nm=p[8],vi=p[9],head=p[10],open=[],close=[],slots=[]); O.append(g); s=None; continue
        if l[:2] in('r:','c:'): (g['open'] if not g['slots'] else g['close']).append((l[0],l[2:])); continue
        if l[0]=='?': q,a=l[1:].split('|'); s=dict(q=q,ask=a,V=[]); g['slots'].append(s); continue
        i=l.index('|'); t=l[:i]; r=l[i+1:]
        if '~' in r: a,w=r.split('~')
        else: a,w=r.rsplit('|',1)
        s['V'].append((t,a,w))
    return O
if __name__=='__main__':
    n=0
    for g in load():
        for s in g['slots']:
            if len(s['V'])!=5 or '___' not in s['q']: print('??',g['id'],s['q'],len(s['V']))
            for t,a,w in s['V']:
                n+=1
                if not w or not a: print('thiếu',t)
        print(g['id'],g['nm'],len(g['slots']),'chỗ trống',len(g['open']),len(g['close']))
    print(n,'câu trả lời')
