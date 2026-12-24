import sys; sys.path.insert(0,'/tmp/av'); from page import *
p=P(); ims=[];lab=[]
T=sys.argv[1]
for sk in (5,13,16,43):
  for h in range(8):
    p.ev(f"K.clear();K.add({{skin:{sk},hair:{h},hc:1,eye:1}},0,0,0,{{eye:null,mood:'tuoi'}});K.step(.016)")
    for a,e in ((2.5,.55),(1.35,.3)):
        import math; r=2.7; ims.append(p.draw(230,230,[r*math.cos(e)*math.sin(a),1.3+r*math.sin(e),r*math.cos(e)*math.cos(a)],[0,1.3,0],27)); lab.append(f'{sk}:{h}')
sheet(ims,16,f'/tmp/av/crown_{T}.jpg',lab); print(p.er[:3]); p.close()
