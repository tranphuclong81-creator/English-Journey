import sys,math; sys.path.insert(0,'/tmp/av'); from page import *
p=P(); ims=[];lab=[]
for sk,hs in ((46,(1,3,4,5)),(47,(1,3,4,5))):
  for h in hs:
    p.ev(f"K.clear();K.add({{skin:{sk},hair:{h},hc:{1 if sk!=29 else 4},eye:1}},0,0,0,{{eye:null,mood:'quyet'}});K.step(.016)")
    for a,e in ((0,.12),(1.5,.25),(3.0,.45)):
        r=2.8; ims.append(p.draw(210,210,[r*math.cos(e)*math.sin(a),1.3+r*math.sin(e),r*math.cos(e)*math.cos(a)],[0,1.3,0],27)); lab.append(f'{sk}:{h}')
sheet(ims,12,'/tmp/av/band.jpg',lab); print(p.er[:3]); p.close()
