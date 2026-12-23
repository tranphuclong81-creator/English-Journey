import sys,json,base64,io; sys.path[:0]=['/tmp/film','/tmp/kho/play']; from shot import *; from PIL import Image; from d2_export import out; import subprocess
subprocess.run(['python3','/tmp/film/mk.py','/tmp/film/site/js/film.js','setkit.js','filmsets.js','filmsets2.js','actkit.js','useset.js','doll.js','filmshow.js','films.js','act2.js','films2.js','showtest.js'],check=True)
D={x['id']:x for x in out()}; OUT='/home/claude/english-journey/img/play/'; S=Stage(); Q={'D07':(5,.5),'D08':(1,.6),'D09':(6,.5),'D10':(21,.6),'D11':(11,.5),'D12':(15,.7)}
for id in sys.argv[1:] or Q:
    I=S.pg.evaluate("I=>FM.load(I)",D[id]); a,b,w,t=I['L'][Q[id][0]-1]; u=S.pg.evaluate("([t,w,h])=>FM.frame(t,w,h,.95)",[a+(b-a)*Q[id][1],1000,720]); Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).save(OUT+id+'.webp',quality=82,method=6); print(id,S.err[-2:],flush=True)
S.close()
