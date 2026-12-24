# thu tiếng cho Bắt số: mỗi mức hai tệp, mốc giờ ghi vào /tmp/lis/so.json
import sys,json,re,time; sys.path[:0]=['/home/claude/english-journey/lab/voice','/home/claude/english-journey/lab/nghe','/home/claude/english-journey/lab/bank']
from vo import *; from so import build
import importlib.util
CLEAR=['uk1','uk5','us1','uk3','us3','uk6','e1','uk2','e7','us2','uk7','nz1','uk4','e6','co1','us4','e3','no1','ie3','e9','e5','am7','e0','e2']
MID=['uk1','au2','us1','ie3','uk7','za2','ca1','uk3','no1','nz1','e8','us4','sc3','am5','uk2','e4','ie2','e6','au1','co1','us3','za1','e2','uk6','no2','am6','uk4','e9']
ALL=['sc2','au1','uk5','in1','ie1','us2','za2','no1','nz1','e7','sc1','uk3','in3','ca1','wa1','au2','ie2','uk6','za1','sc3','e1','in2','am5','ie3','no2','uk7','e5','am6','co1','e9','uk1','us3','am7','uk2','e8','uk4','e3','us4']
PL={1:CLEAR,2:MID,3:ALL,4:ALL}; OUT='/home/claude/english-journey/audio/nghe'; os.makedirs(OUT,exist_ok=True)
D='zero one two three four five six seven eight nine'.split(); LN={'ay':'a','bee':'b','be':'b','see':'c','sea':'c','dee':'d','ee':'e','eff':'f','gee':'g','aitch':'h','eye':'i','jay':'j','kay':'k','ell':'l','el':'l','em':'m','en':'n','oh':'0','o':'0','pee':'p','cue':'q','queue':'q','are':'r','ess':'s','tea':'t','tee':'t','you':'u','vee':'v','ex':'x','why':'y','zed':'z','zee':'z'}
def canon(s):
    t=re.sub(r"[^a-z0-9 ]+",' ',s.lower().replace("'s",' ')).split(); o=[]; i=0; k=1
    for w in t:
        if w=='double': k=2; continue
        w=str(D.index(w)) if w in D else LN.get(w,w)
        o.append(w*k if len(w)==1 else w); k=1
    return ''.join(o)
def ok(x,h,m):
    if x['k'] in('phone','code','spell'):
        a=x['a'].split('|')[0].lower().replace('o','0') if x['k']!='spell' else x['a'].lower().replace('o','0'); c=canon(h).replace('o','0')
        if 'mistake' in x['s']: return canon(x['s']).replace('o','0')==c or m['e']==0
        return a in c.replace('w0w','w') and (x['k']!='spell' or c.count(a)>=1 and c.endswith(a))
    return m['e']==0
def go():
    O=build(); M={}; t0=time.time(); bad=[]
    for lv in O:
        n=0; M[lv]=[]
        for q in range(0,len(O[lv]),30):
            src=f'so{lv}{chr(97+q//30)}'; X=[gap(.12)]; t=.12
            for x in O[lv][q:q+30]:
                for z in range(5):
                    v=PL[lv][(n+z*7)%len(PL[lv])]; a,m=say(v,x['s'])
                    if ok(x,m['h'],m): break
                else: bad.append((lv,x['s'],x['a'],m['h']))
                n+=1; M[lv].append(dict(q=x['q'],a=x['a'],w=x['w'],f=x['s'],k=x['k'],src=src,t=[round(t,3),round(t+len(a)/SR,3)],v=v)); X+=[a,gap(.3)]; t+=len(a)/SR+.3
            mp3(X,f'{OUT}/{src}.mp3'); print(src,round(t),'giây, máy',round(time.time()-t0),flush=True)
        json.dump(M,open('/tmp/lis/so.json','w'),ensure_ascii=False)
    print('nghe lệch',len(bad)); [print('  ',b,flush=True) for b in bad]
if __name__=='__main__': go()
