# ảnh thẻ "Bản nhẹ" ở cổng: chụp từ bản nhẹ thật, không có tên ai
import sys; sys.path.insert(0,'/tmp/gate/nhe'); from mo import *; from ban import *
from PIL import Image
h=nhe(1040,882,room=True); pg=h.pg; cho(h,2500); gui(pg,[dict(SAN[0],p=[-5.6,2.6,0]),dict(SAN[1],p=[5.6,3.4,0],d=''),dict(SAN[2],d='')]); pg.wait_for_timeout(900)
pg.evaluate("()=>{const s=document.createElement('style');s.textContent='.n-ten,.n-buc,.n-chip{display:none!important}';document.head.appendChild(s)}"); pg.wait_for_timeout(300); pg.screenshot(path='/tmp/gate/nhe/chon_r.png'); h.close()
a=Image.open('/home/claude/ej-gop/img/nhe/chon.webp').convert('RGB') if len(sys.argv)<2 else None; r=Image.open('/tmp/gate/nhe/chon_r.png').convert('RGB').resize((520,441),Image.LANCZOS)
s=Image.new('RGB',(1040,441)); s.paste(a.crop((0,0,520,441)),(0,0)); s.paste(r,(520,0)); s.save('/tmp/gate/nhe/chon_moi.png'); s.save('/tmp/gate/nhe/chon.jpg',quality=90); s.save('/tmp/gate/nhe/chon_moi.webp','WEBP',quality=82,method=6); import os; print(os.path.getsize('/tmp/gate/nhe/chon_moi.webp')//1024,'KB')
