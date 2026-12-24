import sys,math; sys.path.insert(0,'/tmp/av'); from page import *
p=P(); ims=[];lab=[]
for sk in range(50):
    h=(sk*3+1)%8
    p.ev(f"K.clear();K.add({{skin:{sk},hair:{h},hc:{sk%5},eye:{sk%4},tone:{sk%3},face:{sk%12}}},0,0,0,{{eye:null,mood:'tuoi'}});K.step(.016)")
    for a,e in ((.5,.62),(2.7,.5)):
        r=3.1; ims.append(p.draw(220,220,[r*math.cos(e)*math.sin(a),1.25+r*math.sin(e),r*math.cos(e)*math.cos(a)],[0,1.25,0],27)); lab.append(f'{sk}:{h}')
sheet(ims[:50],10,'/tmp/av/all50a.jpg',lab[:50]); sheet(ims[50:],10,'/tmp/av/all50b.jpg',lab[50:]); print(p.er[:3]); p.close()
