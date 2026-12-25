# Dựng js/shift-talk.js từ that.py và mốc tiếng (chạy sau: gen_that.py thu, gen_that.py dong). Chưa có tiếng cũng dựng được để thử.
import json,os,sys; R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/'; sys.path.insert(0,R+'lab/cafe'); from that import *
MK='/tmp/cafe/that_marks.json'; m=json.load(open(MK)) if os.path.exists(MK) else {}; PK=json.load(open('/tmp/cafe/that_pk.json')) if os.path.exists('/tmp/cafe/that_pk.json') else {}
up=lambda t:t[0].upper()+t[1:]
Z=[]
for ci,q in enumerate(P):
    fi=lambda T,k,i:[T[i%len(T)][0].replace('{a}',DISH[k][0]).replace('{A}',up(DISH[k][0])),T[i%len(T)][1].replace('{v}',DISH[k][1])]
    o={'id':q['id'],'name':q.get('name') or q['id'].capitalize(),'t':q['t'],'like':q['like'],'d':[list(d) for d in q['d']],'f':{k:fi(q['f'],k,i) for i,k in enumerate(q['like'])},'w':{k:list(t) for k,t in q['w'].items()},
       'q':{k:[QX.get((q['id'],k)) or (r[0] if q['t']=='E' else r[2][(ci%6+ri)%3]),r[1]] for ri,(k,r) in enumerate(REQ.items())},'L':{k:list(q[k]) for k in ('wok','wno','yes','no','half','sv','wd','dr','bill','bye','meh','late','gone')},'ev':[[v[0]]+[list(t) for t in v[1:]] for v in q['ev']]}
    if o['name']=='Green': o['name']='Mr Green'
    if q.get('p'): o['p']=q['p']; o['g']={k:fi(q['f2'],k,i) for i,k in enumerate(q['like'])}
    if q.get('ch'): o['c']={k:[CHG[0].replace('{a}',DISH[k][0]),CHG[1].replace('{v}',DISH[k][1])] for k in q['ch']}
    for i,t in enumerate(PD[q['id']]): o['L'][f'pd{i+1}']=list(t)
    Z.append(o)
B={k:list(t) for k,t in BAO.items()}
for k,p in PLACE.items():
    for n,(it,its,I) in enumerate((('it',"It's",'It'),('them',"They're",'They'))): B[f'p{n}_{k}']=[f'{its} {p[2]}.','Ở '+p[1]+'.','vui vẻ','point']; B[f'h{n}_{k}']=[p[3].replace("{It's}",its).replace('{It}',I).replace('{it}',it),'Ở '+p[1]+'.','vui vẻ','point']
for k,t in NEED.items(): B['n_'+k]=[t[1],t[2],'vui vẻ','offer']
MN={k:{'n':DISH[k][2],'v':DISH[k][1],'c':(CU.get(k) or (MON[k][4],))[0],'p':CU[k][1] if k in CU else MON[k][5],'one':ONE[k],'h':MON[k][6] if k in MON else '','m':1 if k in MANY else 0,'av':(KE.get(k) or MON[k][8:12])[1],'hv':(KE.get(k) or MON[k][8:12])[3],'km':KM[k]} for k in DISH}
CLUE.update({k:t[5] for k,t in TH2.items()})
O={'P':Z,'MN':MN,'CU':{k:list(t) for k,t in NHOM.items()},'REQ':{k:[r[3],r[4],r[5]] for k,r in REQ.items()},'FIT':FIT,'WISH':WISH,'SAY':SAY,'TALK':{k:[t[0],t[1],t[2]] for k,t in TALK.items()},'DK':{k:list(t) for k,t in DK.items()},'BAO':B,'PLACE':{k:[t[0],t[1]] for k,t in PLACE.items()},'THING':{k:[t[0],t[1],t[2],t[3],t[4]] for k,t in THING.items()},'NEED':{k:t[0] for k,t in NEED.items()},'CLUE':CLUE,'NEEDT':sorted({x for t in NEED.values() for x in t[0]}|{'spatula','oil','ladle','plate'}),'HS':{k:list(t) for k,t in HS.items()},'HK':{k:list(t) for k,t in HK.items()},'CHAT':{k:[[c[0],c[1],c[2],c[3],c[4],c[5],c[6],c[7],c[8]] for c in L] for k,L in CHAT.items()},'VOC':{l:{r:[list(q) for q in L] for r,L in R1.items()} for l,R1 in VOC.items()},'FR':{k:[[list(x) for x in t] for t in T] for k,T in FR.items()},'PK':PK,'M':m}
open(R+'js/shift-talk.js','w',encoding='utf8').write('/* Lời cho Ca thật và Đi tìm đồ ở Nhà hàng (dựng từ lab/cafe/that.py bằng build_that.py, không sửa tay). M: mốc giờ từng câu trong audio/cafe/that1..3.mp3, PK: mỗi người nằm ở đoạn nào của tệp. */\nwindow.C3D_SHIFTT='+json.dumps(O,ensure_ascii=False,separators=(',',':'))+';\n')
print('khách',len(Z),'có tiếng',list(m),os.path.getsize(R+'js/shift-talk.js')//1024,'KB')
