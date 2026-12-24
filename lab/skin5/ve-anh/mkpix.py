# ảnh người gọi: 1 ảnh gốc + dải miệng/mắt để ghép khi nói và chớp mắt
import sys,os,json,copy; sys.path.insert(0,'/tmp/film'); sys.argv=[sys.argv[0]]
from t2 import *; from PIL import Image,ImageChops
OUT='/home/claude/english-journey/img/play'; os.makedirs(OUT,exist_ok=True); W,H=720,810; R={}
for n,(st,c,m) in C.items():
    fr=[]
    for k,o in (('rest',dict(eyes='open')),('shut',dict(eyes='shut')),('sm',dict(eyes='open',mouth='sm')),('ah',dict(eyes='open',mouth='ah')),('ee',dict(eyes='open',mouth='ee')),('oh',dict(eyes='open',mouth='oh'))):
        d=copy.deepcopy(c); d['s'].update(o); S.png(J,[st,[d],m,W,H,1.3],f'/tmp/film/p_{n}_{k}.png'); fr.append(Image.open(f'/tmp/film/p_{n}_{k}.png').convert('RGB'))
    bb=None
    for f in fr[1:]:
        b=ImageChops.difference(fr[0],f).point(lambda v:255 if v>10 else 0).getbbox()
        if b: bb=b if bb is None else (min(bb[0],b[0]),min(bb[1],b[1]),max(bb[2],b[2]),max(bb[3],b[3]))
    bb=(max(0,bb[0]-6)//4*4,max(0,bb[1]-6)//4*4,min(W,-(-(bb[2]+6)//4)*4),min(H,-(-(bb[3]+6)//4)*4)); w,h=bb[2]-bb[0],bb[3]-bb[1]
    s=Image.new('RGB',(w*5,h)); [s.paste(f.crop(bb),(i*w,0)) for i,f in enumerate(fr[1:])]
    fr[0].save(f'{OUT}/{n}.webp',quality=84,method=6); s.save(f'{OUT}/{n}f.webp',quality=84,method=6); R[n]=[round(bb[0]/W*100,3),round(bb[1]/H*100,3),round(w/W*100,3),round(h/H*100,3)]
    print(n,bb,os.path.getsize(f'{OUT}/{n}.webp')//1024,os.path.getsize(f'{OUT}/{n}f.webp')//1024,'KB',S.err[-1:],flush=True)
json.dump(R,open('/tmp/film/pix.json','w')); S.close()
