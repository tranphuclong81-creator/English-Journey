# Dựng js/chuong.js (Rung Chuông Vàng bản nhẹ).   Chạy từ đâu cũng được: python3 lab/chuong/nhanh/build.py
import os
H=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(os.path.dirname(os.path.dirname(H)));rd=lambda f:open(f,encoding='utf8').read()
pk=rd(R+'/lab/pk/src/pics.js');i=pk.index('function chartPic(');chart=pk[i:pk.index('\nfunction mapPic(',i)]
chart="const ft2=(c,t,w,s)=>{do{c.font='800 '+s+'px '+F4;s-=2}while(c.measureText(t).width>w&&s>12)},rrc=(c,x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r)},fit=(c,t,x,y,s,mw,col)=>{c.fillStyle=col;ft2(c,t,mw,s);c.fillText(t,x,y)};\n"+chart
s=rd(H+'/nhanh.js')
for k,v in(('//TIENG',rd(H+'/../src/tieng.js')),('//CHART',chart),('//GIAODIEN',rd(H+'/man.js'))):
    assert s.count(k+'\n')==1,k; s=s.replace(k+'\n',v.rstrip()+'\n')
open(R+'/js/chuong.js','w',encoding='utf8').write(s);print('js/chuong.js',len(s.encode()),'byte')
