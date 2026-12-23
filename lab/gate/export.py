# cắt gọn và nén ảnh cổng: python3 lab/gate/export.py (đọc /tmp/film/gate_*.png do gate.py vẽ)
from PIL import Image
import os
O='/home/claude/english-journey/img/gate/'; os.makedirs(O,exist_ok=True); tot=0
for a,b in [('peak','in-i'),('street2','in-c'),('class9','in-n')]: Image.open(f'/tmp/film/gate_{a}.png').convert('RGB').resize((500,776),Image.LANCZOS).save(O+b+'.webp',quality=80,method=6)
for k in 'icn':
    m=Image.open(f'/tmp/film/gate_who_A{k}.png').resize((720,806),Image.LANCZOS); m.putalpha(m.getchannel('A').point(lambda v:0 if v<14 else v)); m.save(O+'arch-'+k+'.webp',quality=80,alpha_quality=90,method=6)
for k in 'icn':
    m=Image.open(f'/tmp/film/gate_who_{k}.png'); m=m.crop(m.getchannel('A').point(lambda v:255 if v>8 else 0).getbbox()); h=460; m=m.resize((round(m.width*h/m.height),h),Image.LANCZOS); m.save(O+'who-'+k+'.webp',quality=84,alpha_quality=92,method=6); print(k,m.size)
for f in sorted(os.listdir(O)): n=os.path.getsize(O+f); tot+=n; print(f,n//1024,'KB')
print('tổng',tot//1024,'KB')
