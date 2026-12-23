# ảnh áp phích cho 6 phim và ô trò chơi
import sys,json,base64,io; sys.path.insert(0,'/tmp/film'); from shot import *; from PIL import Image
D={x['id']:x for x in json.load(open('/tmp/film/site/dub.json'))}; OUT='/home/claude/english-journey/img/play/'
S=Stage(); P={'D01':(None,-.9),'D02':(None,0),'D03':(None,0),'D04':(None,0),'D05':(None,0),'D06':(None,0)}
Q={'D01':34.6,'D02':27.6,'D03':30.4,'D04':21.9,'D05':34.2,'D06':23.9}
for id in (sys.argv[1:] or Q):
    S.pg.evaluate("I=>FM.load(I)",D[id]); u=S.pg.evaluate("([t,w,h])=>FM.frame(t,w,h,.95)",[Q[id],1000,720]); Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).save(OUT+id+'.webp',quality=82,method=6); print(id,S.err[-2:])
Image.open(OUT+'D01.webp').crop((20,0,980,720)).resize((800,600),Image.LANCZOS).save(OUT+'D.webp',quality=84,method=6); S.close()
