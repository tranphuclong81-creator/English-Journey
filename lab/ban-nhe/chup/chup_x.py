# sân trường không tuyết (từ 11/1): cùng máy quay với san-i
import sys,os,json,base64; sys.argv=['chup.py','_']; exec(open('/tmp/gate/nhe/chup.py').read().split("if which in 'icn':")[0])
import anh1
h=anh1.H(1366,768,init=anh1.IN,url='/index.html?tuyet=0',mobile=False,extra=anh1.ex); h.pg.set_default_timeout(150000); h.world(); pg=h.pg; pg.wait_for_timeout(2500); pg.evaluate("()=>{const o=document.querySelector('.hn-o');o&&o.remove()}")
dung(h); chup(h,OUT+'san-x-n.png',*L5); chup(h,OUT+'san-x-d.png',*D5); print(json.dumps({'n':pg.evaluate(CO,[L5[0]]),'d':pg.evaluate(CO,[D5[0]])})); print(open(OUT+'co-i.json').read()); print(h.errs()[:3]); h.close()
from PIL import Image
O='/home/claude/ej-gop/img/nhe/'
for v in 'nd': Image.open(OUT+f'san-x-{v}.png').convert('RGB').save(O+f'san-x-{v}.webp','WEBP',quality=80 if v=='n' else 78,method=6); print(v,os.path.getsize(O+f'san-x-{v}.webp')//1024,'KB')
a=Image.open(OUT+'san-x-n.png').convert('RGB').resize((1120,630)); b=Image.open(OUT+'san-x-d.png').convert('RGB').resize((672,630)); s=Image.new('RGB',(1800,630)); s.paste(a,(0,0)); s.paste(b,(1128,0)); s.save('/tmp/gate/nhe/sx.jpg',quality=88)
