import json,base64,io,sys,glob,os
from playwright.sync_api import sync_playwright
from PIL import Image
W,H,CO=276,304,8; ids=sorted(int(os.path.basename(f)[:-4]) for f in glob.glob('/tmp/pet/out/*.bin')); n=max(ids); im=Image.new('RGBA',(W*CO,H*(-(-n//CO))),(0,0,0,0)); V=json.load(open('/tmp/pet/views.json'))
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']); g=b.new_page(viewport={'width':W*2,'height':H*2}); g.goto('http://localhost:8767/pet/view.html'); g.evaluate(f'initA({W*2},{H*2})')
    for i in ids:
        g.evaluate('id=>load(id)',str(i)); v=V.get(str(i),{}); g.evaluate('a=>fit(...a)',[str(i),v.get('ty',.62),v.get('tp',.13),.93,v.get('pose')]); u=g.evaluate("R.domElement.toDataURL('image/png')"); q=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA').resize((W,H),Image.LANCZOS); k=i-1; im.paste(q,(k%CO*W,k//CO*H))
    b.close()
o='/home/claude/english-journey/img/pets/thumbs.webp'; im.save(o,quality=86,method=6); bg=Image.new('RGBA',im.size,'#3a1a20'); bg.alpha_composite(im); bg.convert('RGB').save('/tmp/pet/thumbs.png'); print(im.size,os.path.getsize(o)//1024,'KB')
