# đếm lỗ thủng nhìn xuyên qua tóc: nền tím, tìm mảng nền nằm lọt trong bóng nhân vật
import sys,math; sys.path.insert(0,'/tmp/av'); from page import *; import numpy as np, cv2
T=sys.argv[1]; HQ=[1,0] if len(sys.argv)<3 else [int(x) for x in sys.argv[2].split(',')]; HS=range(8) if len(sys.argv)<4 else [int(x) for x in sys.argv[3].split(',')]
p=P(); p.ev("K.S.background=new K.T.Color('#ff00ff');K.floorT.visible=false"); worst=[]
for hq in HQ:
    for hz in HS:
        p.ev(f"K.clear();K.add({{hair:{hz},hc:1,eye:1,tone:0,skin:2}},0,0,0,{{eye:null,hq:{hq}}});K.step(.016)"); tot=0; n=0
        for el in (-6,8,24,42):
            for k in range(24):
                a=k*15*math.pi/180; e=el*math.pi/180; r=2.55; c=[r*math.cos(e)*math.sin(a),1.28+r*math.sin(e),r*math.cos(e)*math.cos(a)]
                m=p.draw(320,320,c,[0,1.24,0],26); A=np.asarray(m).astype(np.int16); bg=((abs(A[...,0]-255)<70)&(A[...,1]<70)&(abs(A[...,2]-255)<70)).astype(np.uint8)
                nl,lb,st,ce=cv2.connectedComponentsWithStats(bg,connectivity=8); ar=0
                for i in range(1,nl):
                    x,y,w,h,s=st[i]
                    if x>0 and y>0 and x+w<320 and y+h<320 and s>=4 and ce[i][1]<215: ar+=int(s)
                if ar: tot+=ar; n+=1; worst.append((ar,hq,hz,k*15,el,m))
        print('hq',hq,'tóc',hz,'góc có lỗ',n,'/96','tổng điểm ảnh',tot,flush=True)
worst.sort(key=lambda x:-x[0]); W=worst[:24]
if W: sheet([w[5] for w in W],8,f'/tmp/av/hole_{T}.jpg',[f'{w[1]}:{w[2]}|{w[3]}|{w[4]} {w[0]}' for w in W])
print(p.er[:3]); p.close()
