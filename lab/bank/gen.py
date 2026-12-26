# thu giọng cho kho từ: mỗi gói 20 câu, 20 giọng khác nhau; thêm một gói đọc từng từ cho mỗi mức
import sys,json,random,time,os; H=os.path.dirname(os.path.abspath(__file__)); GOC=os.path.dirname(os.path.dirname(H)); sys.path[:0]=[GOC+'/lab/voice',H]
from vo import *; from bank import load
OUT=GOC+'/audio/bank'; os.makedirs(OUT,exist_ok=True); MK=H+'/moc.json'
CLEAR=['uk1','uk5','us1','uk3','us3','uk6','e1','uk2','e7','us2','uk7','nz1','uk4','e6','co1','us4','e3','no1','ie3','e9','e5','am7','e0','e2']
MID=['uk1','au2','us1','ie3','uk7','za2','ca1','uk3','no1','nz1','e8','us4','sc3','am5','uk2','e4','ie2','e6','au1','co1','us3','za1','e2','uk6','no2','am6','uk4','e9']
ALL=['sc2','au1','uk5','in1','ie1','us2','za2','no1','nz1','e7','sc1','uk3','in3','ca1','wa1','au2','ie2','uk6','za1','sc3','e1','in2','am5','ie3','no2','uk7','e5','am6','co1','e9','uk1','us3','am7','uk2','e8','uk4','e3','us4']
PL={1:CLEAR,2:MID,3:ALL,4:ALL}
# đọc từng từ: mỗi mức một băng riêng w1 tới w4. Bản 25/12 gộp hai mức một băng bằng chung một biến X nên câu của mức sau
# đè mất từ của mức trước: mức Vừa và Siêu khó đọc sai từ. Tách băng thì không còn cách nào lẫn nhau.
# DOI: những từ giọng mặc định đọc chưa rõ, đổi giọng hoặc dấu câu cho máy nghe ra đúng từ
DOI={'hobby':('uk6','hobby!'),'cough':('uk2','Cough.'),'drop':('uk5','drop!'),'enough':('uk5','Enough.'),'shelf':('uk3','Shelf.'),'habit':('uk7','habit!'),'rural':('uk1','rural!'),'source':('uk3','Source.'),'assess':('us3','Assess.'),'hazardous':('uk1','hazardous!'),'immense':('uk1','Immense.'),'innate':('uk1','Innate.'),'elicit':('uk1','Elicit.'),'futile':('uk5','Futile.'),'curb':('uk7','curb!')}
def tu(M,B,lv,bad):
    X=[gap(.1)]; t=.1
    for i,b in enumerate(b for b in B if b['lv']==lv):
        v,tx=DOI.get(b['w'],('uk1' if i%2 else 'uk5',b['w'][0].upper()+b['w'][1:]+'.')); a,m=say(v,tx,tries=2)
        if m['e']>0: bad.append(('từ',b['w'],m['h']))
        M['W'][b['w']]=[round(t,3),round(t+len(a)/SR,3)]; X+=[a,gap(.22)]; t+=len(a)/SR+.22
    mp3(X,f'{OUT}/w{lv}.mp3'); print('từ mức',lv,round(t),'giây',flush=True)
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
        tu(M,B,lv,bad)
        json.dump(M,open(MK,'w'))
    print('nghe lệch',len(bad)); [print('  ',b,flush=True) for b in bad]
if __name__=='__main__':
    if sys.argv[1:]==['tu']: # chỉ dựng lại băng đọc từng từ
        M=json.load(open(MK)); B=load(); [tu(M,B,lv,[]) for lv in(1,2,3,4)]; json.dump(M,open(MK,'w'))
    else: go()
