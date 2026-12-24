import sys; sys.path.insert(0,'/tmp/film'); sys.argv=[sys.argv[0]]
from t2 import *; from PIL import Image
st,c,m=C['N06']; c['s'].update(x=-.55,mouth='ah',eyes='open'); S.png(J,[st,[c],dict(p=[-.35,1.36,3.9],t=[-.12,1.2,1.1],f=30),960,720,1.3],'/tmp/film/tN.png'); Image.open('/tmp/film/tN.png').convert('RGB').resize((800,600),Image.LANCZOS).save('/home/claude/english-journey/img/play/N.webp',quality=84,method=6); S.close()
