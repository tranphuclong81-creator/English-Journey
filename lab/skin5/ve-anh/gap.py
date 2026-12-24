import sys,math; sys.path.insert(0,'/tmp/av'); from page import *
T=sys.argv[1]; p=P()
for part,hs in ((('c',(1,5)),) if T=='cot' else (('a',(0,1,2,3)),('b',(4,5,6,7)))):
    ims=[];lab=[]
    for hz in hs:
        for el in (8,32):
            p.ev(f"K.clear();K.add({{hair:{hz},hc:{(0 if el==8 else 3) if T=='cot' else 0},eye:1,tone:0}},0,0,0,{{eye:null}});K.step(.016)")
            for k in range(12):
                a=k*30*math.pi/180; e=el*math.pi/180; r=2.55; c=[r*math.cos(e)*math.sin(a),1.28+r*math.sin(e),r*math.cos(e)*math.cos(a)]
                ims.append(p.draw(180,180,c,[0,1.24,0],26)); lab.append(f'{hz}|{k*30}')
    sheet(ims,12,f'/tmp/av/gap_{T}_{part}.jpg',lab)
print(p.er[:3]); p.close()
