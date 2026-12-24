# thu giọng cho kho từ: mỗi gói 20 câu, 20 giọng khác nhau; thêm một gói đọc từng từ cho mỗi mức
import sys,json,random,time; sys.path[:0]=['/home/claude/english-journey/lab/voice','/home/claude/english-journey/lab/bank']
from vo import *; from bank import load
OUT='/home/claude/english-journey/audio/bank'; os.makedirs(OUT,exist_ok=True); MK='/tmp/lis/bank.json'
CLEAR=['uk1','uk5','us1','uk3','us3','uk6','e1','uk2','e7','us2','uk7','nz1','uk4','e6','co1','us4','e3','no1','ie3','e9','e5','am7','e0','e2']
MID=['uk1','au2','us1','ie3','uk7','za2','ca1','uk3','no1','nz1','e8','us4','sc3','am5','uk2','e4','ie2','e6','au1','co1','us3','za1','e2','uk6','no2','am6','uk4','e9']
ALL=['sc2','au1','uk5','in1','ie1','us2','za2','no1','nz1','e7','sc1','uk3','in3','ca1','wa1','au2','ie2','uk6','za1','sc3','e1','in2','am5','ie3','no2','uk7','e5','am6','co1','e9','uk1','us3','am7','uk2','e8','uk4','e3','us4']
PL={1:CLEAR,2:MID,3:ALL,4:ALL}
def go():
    B=load(); M={'S':{},'W':{}}; t0=time.time(); bad=[]
    for lv in (4,3,2,1):
        L=[b for b in B if b['lv']==lv]; P=PL[lv]; n=0; C=60 if lv>2 else 200 # mỗi băng bao nhiêu câu
        for q in range(0,len(L),C):
            src=f'b{lv}{chr(97+q//C)}'; X=[gap(.12)]; t=.12
            for i,b in enumerate(L[q:q+C]):
                v=P[n%len(P)]; n+=1; a,m=say(v,b['s'])
                if m['e']>.0: bad.append((b['w'],v,b['s'],m['h'],m['e']))
                M['S'][b['w']]=[src,round(t,3),round(t+len(a)/SR,3),v]; X+=[a,gap(.3)]; t+=len(a)/SR+.3
            mp3(X,f'{OUT}/{src}.mp3'); print(src,round(t),'giây, máy',round(time.time()-t0),flush=True)
        # đọc từng từ: mức 1 và 2 chung băng w1, mức 3 và 4 chung băng w3
        if lv in(4,2): X=[gap(.1)]; t=.1
        for i,b in enumerate(L):
            v='uk1' if i%2 else 'uk5'; a,m=say(v,b['w'][0].upper()+b['w'][1:]+'.',tries=2)
            if m['e']>0: bad.append(('từ',b['w'],m['h']))
            M['W'][b['w']]=[round(t,3),round(t+len(a)/SR,3)]; X+=[a,gap(.22)]; t+=len(a)/SR+.22
        if lv in(3,1): mp3(X,f'{OUT}/w{lv}.mp3'); print('từ mức',lv,round(t),'giây',flush=True)
        json.dump(M,open(MK,'w'))
    print('nghe lệch',len(bad)); [print('  ',b,flush=True) for b in bad]
go()
