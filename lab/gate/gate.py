# ảnh ba cánh cổng: cảnh bên trong và nhân vật cắt nền
import sys,base64,io,subprocess; sys.path[:0]=['/tmp/film']; from shot import *; from PIL import Image; import numpy as np
subprocess.run(['cp','/home/claude/english-journey/lab/gate/gate_sets.js','/tmp/film/src/gate_sets.js'],check=True)
subprocess.run(['python3','/tmp/film/mk.py','/tmp/film/site/js/film.js','setkit.js','filmsets.js','filmsets2.js','actkit.js','useset.js','doll.js','filmshow.js','films.js','act2.js','films2.js','gate_sets.js','gate_still.js'],check=True)
S=Stage(); W=sys.argv[1:] or ['peak','street','class9','i','c','n','Ai','Ac','An']; O='/tmp/film/gate_'
im=lambda u:Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB')
CAM={'peak':dict(p=[0,2.0,9.6],t=[0,4.3,-4],f=52),'street':dict(p=[1.35,1.5,6.4],t=[1.35,2.0,-2],f=48),'street2':dict(p=[-2.05,1.5,7.1],t=[-2.05,2.15,-2],f=48),'street3':dict(p=[-.4,1.6,8.2],t=[-.2,2.3,-2],f=48),'class9':dict(p=[0,1.75,5.6],t=[0,2.25,-3],f=52)}
for n in W:
    if n in CAM: im(S.pg.evaluate("([n,c,w,h])=>GT.set(n,c,w,h)",[n.rstrip("0123456789") if n!="class9" else n,CAM[n],760,1180])).save(O+n+'.png'); print(n,S.err[-3:],flush=True); S.err.clear(); continue
    if n[0]=='A':
        q=[S.pg.evaluate("([k,bg,w,h])=>GT.arch(k,bg,w,h)",[n[1],bg,1000,1120]) for bg in('#000000','#ffffff')]; print(q[0]['o']); a,b=[np.asarray(im(x['u'])).astype(np.float32) for x in q]
    else: a,b=[np.asarray(im(S.pg.evaluate("([n,bg,w,h])=>GT.who(n,bg,w,h)",[n,bg,900,1000]))).astype(np.float32) for bg in('#000000','#ffffff')]
    al=1-np.clip((b-a).mean(2)/255,0,1); rgb=np.where(al[...,None]>.004,a/np.maximum(al[...,None],.004),0); Image.fromarray(np.dstack([np.clip(rgb,0,255),al*255]).astype(np.uint8),'RGBA').save(O+'who_'+n+'.png'); print(n,S.err[-3:],flush=True); S.err.clear()
S.close()
