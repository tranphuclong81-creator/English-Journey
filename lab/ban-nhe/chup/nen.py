from PIL import Image
import json,os
A='/tmp/gate/nhe/anh/'; O='/home/claude/ej-gop/img/nhe/'; M={}
for k in('san-i','san-c','truong-i','truong-c','truong-n'):
    for v in 'nd': Image.open(A+f'{k}-{v}.png').convert('RGB').save(O+f'{k}-{v}.webp','WEBP',quality=80 if v=='n' else 78,method=6)
for v in 'nd':
    n=Image.open(A+f'lop-{v}.png').convert('RGBA'); W,H=n.size; R=[]; y=H+4
    for i in range(3):
        im=Image.open(A+f'ban{i}-{v}.png').convert('RGBA'); bb=im.getchannel('A').point(lambda x:255 if x>8 else 0).getbbox(); bb=(max(0,bb[0]-2),max(0,bb[1]-2),min(W,bb[2]+2),min(H,bb[3]+2)); R.append((im.crop(bb),bb,y)); y+=bb[3]-bb[1]+4
    s=Image.new('RGBA',(W,y),(0,0,0,0)); s.paste(n,(0,0))
    for im,bb,yy in R: s.paste(im,(bb[0],yy))
    # nền là ảnh đặc, phần bàn có nền trong
    s.save(O+f'lop-{v}.webp','WEBP',quality=80,method=6,alpha_quality=80); M[v]={'w':W,'h':H,'H':y,'b':[[bb[0],bb[1],bb[2]-bb[0],bb[3]-bb[1],yy] for im,bb,yy in R]}
json.dump(M,open('/tmp/gate/nhe/lop.json','w')); print(json.dumps(M))
t=0
for f in sorted(os.listdir(O)): z=os.path.getsize(O+f); t+=z; print(f,z//1024,'KB')
print('tổng',t//1024,'KB')
