# thêm hàng thứ 7 (bộ 60..64) vào img/c3d-thumbs.webp; cần trang thử /tmp/sk11/page11.py (chép từ lab/skin10/ve-anh/page10.py, trỏ về kho này)
import sys,io,base64; sys.path.insert(0,'/tmp/sk11'); from page11 import *
p=P(); u=p.ev("""const o=[],HR=[0,5,4,0,3],F=[2,4,1,9,6];[60,61,62,63,64].forEach((s,i)=>{const c=document.createElement('canvas');K.thumb({skin:s,hair:HR[i],face:F[i],hc:i===2?1:0,tone:0,hood:0,eye:0},c);o.push(c.toDataURL('image/png'))});return o""")
A='/home/claude/ej-gop/img/c3d-thumbs.webp'; a=Image.open(A).convert('RGBA'); W,H=138,152; o=Image.new('RGBA',(W*10,H*7),(0,0,0,0)); o.paste(a.crop((0,0,W*10,H*6)),(0,0))
for i,d in enumerate(u):
    t=Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGBA'); t.thumbnail((W,H),Image.LANCZOS); o.alpha_composite(t,(i*W+(W-t.width)//2,H*6+H-t.height))
o.save(A,quality=90,method=5); o2=Image.new('RGB',(W*5*2,H*2),'#dfe8ea'); c=o.crop((0,H*6,W*5,H*7)).resize((W*10,H*2)); o2.paste(c,(0,0),c); o2.save('/tmp/qs/thumb11.jpg'); print(u and len(u),p.er[:3],o.size); p.close()
