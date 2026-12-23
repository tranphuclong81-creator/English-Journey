import sys,json,re,subprocess,io,base64; sys.path.insert(0,'/tmp/film'); from shot import *; from PIL import Image
src=open('/tmp/film/src/films.js',encoding='utf8').read(); old="d.shot(0,[-3.1,2.0,4.7],[-1.0,1.25,-.6],36,{p:[-2.4,1.75,3.9],g:[-.75,1.15,-.2]})"; assert src.count(old)==1
V=["d.shot(0,[2.9,2.0,4.5],[-.7,1.15,-.2],36,{p:[2.2,1.75,3.9],g:[-.6,1.15,-.1]})","d.shot(0,[.4,1.95,5.4],[.2,1.2,-.5],34,{p:[.1,1.7,4.4],g:[-.35,1.15,-.1]})","d.shot(0,[1.6,2.1,5.0],[-.2,1.2,-.6],36,{p:[.9,1.75,4.1],g:[-.45,1.15,-.1]})"]
D=json.load(open('/tmp/film/site/dub.json'))[0]; o=Image.new('RGB',(4*486,len(V)*276))
for r,v in enumerate(V):
    open('/tmp/film/src/films_try.js','w',encoding='utf8').write(src.replace(old,v)); subprocess.run('python3 mk.py site/js/film.js setkit.js filmsets.js filmcore.js filmshow.js films_try.js showtest.js',shell=True,check=True,cwd='/tmp/film')
    S=Stage(); S.pg.evaluate("I=>FM.load(I)",D)
    for c,t in enumerate((.1,.9,1.6,2.2)):
        u=S.pg.evaluate("([t,w,h])=>FM.frame(t,w,h)",[t,480,270]); o.paste(Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))),(c*486,r*276))
    print(S.err[:2]); S.close()
o.save('/tmp/film/camtry.png')
