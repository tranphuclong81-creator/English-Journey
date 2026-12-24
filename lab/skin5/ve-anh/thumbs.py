# tấm ảnh 50 trang phục (10 cột) cho web phẳng, vẽ bằng chính nhân vật mới
import sys; sys.path.insert(0,'/tmp/av'); from page import *
p=P(); u=p.ev("""const W=138,H=152,s=document.createElement('canvas');s.width=W*10;s.height=H*5;const x=s.getContext('2d');x.imageSmoothingQuality='high';
const HR=[0,3,6,5,0,4,7,1,6,2],ids=K.SK.map(k=>k.id).sort((a,b)=>a-b);for(const i of ids){const c=document.createElement('canvas'),q=i===48?3:i===49?4:i===47||i===46||i===45?0:i===17||i===40||i===34?5:HR[i%10];K.thumb({skin:i,hood:0,tone:[0,0,1,0,0,2,0,1,0,0][(i*3)%10],hair:q,hc:[0,1,0,2,0,1,3][i%7],face:0,eye:[0,0,1,2,0,3,0,1][i%8]},c);x.drawImage(c,0,0,c.width,c.height,(i%10)*W,(i/10|0)*H,W,H)}return[ids.length,s.toDataURL('image/webp',.86)]""")
print(u[0],p.er[:3]); open('/home/claude/english-journey/img/c3d-thumbs.webp','wb').write(base64.b64decode(u[1].split(',')[1])); p.close()
