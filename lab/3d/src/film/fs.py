# tờ hình kiểm phim dài: mỗi câu một khung ở giữa câu, thêm khung mở đầu và kết. python3 fs.py D07 [d2]
import sys,subprocess,base64,io,json; sys.path[:0]=['/tmp/film','/tmp/kho/play']
from shot import *; from d2_export import one,fake,F2; import os
from PIL import Image,ImageDraw
subprocess.run(['python3','/tmp/film/mk.py','/tmp/film/site/js/film.js','setkit.js','filmsets.js','filmsets2.js','actkit.js','useset.js','doll.js','filmshow.js','films.js','act2.js','films2.js','showtest.js'],check=True)
r=subprocess.run(['npx','eslint','--no-eslintrc','-c','/tmp/p3d/e.json','/tmp/film/site/js/film.js'],cwd='/tmp/p3d',capture_output=True,text=True); print(r.stdout[-1500:])
S=Stage()
for id in sys.argv[1:]:
    f=next(x for x in F2 if x['id']==id); D=one(f) if os.path.exists(f'/tmp/kho/au/play/{id}.json') else fake(f)
    try: I=S.pg.evaluate("I=>FM.load(I)",D)
    except Exception as e: print(id,str(e)[:900],S.err[-3:]); continue
    T=[('mở',.3),('vào',1.9)]+[(str(i+1),a+(b-a)*(.45 if i%2 else .62)) for i,(a,b,w,t) in enumerate(I['L'])]+[('kết1',I['L'][-1][1]+.9),('kết2',I['L'][-1][1]+1.9),('hết',I['end']-.2)]
    w,h=400,225; c=6; o=Image.new('RGB',(w*c,h*(-(-len(T)//c)))); d=ImageDraw.Draw(o)
    for k,(n,t) in enumerate(T):
        im=Image.open(io.BytesIO(base64.b64decode(S.pg.evaluate("([t,w,h])=>FM.frame(t,w,h,.88)",[t,w,h]).split(',')[1]))); x,y=k%c*w,k//c*h; o.paste(im,(x,y)); d.text((x+4,y+2),f'{n}  {t:.1f}',fill='#ff0')
    o.save(f'/tmp/film/fs_{id}.jpg',quality=88); print(id,'dài',round(I['end'],1),S.err[-3:],flush=True); S.err.clear()
S.close()
