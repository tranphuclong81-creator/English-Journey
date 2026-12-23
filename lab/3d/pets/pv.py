import sys
from playwright.sync_api import sync_playwright
from PIL import Image
import io,json
PO=json.loads(sys.argv[sys.argv.index('--pose')+1]) if '--pose' in sys.argv else None; ids=[x for x in sys.argv[1:] if x.isdigit()]; out='/tmp/pet/pv.png'; VW={}
try: VW=json.load(open('/tmp/pet/views.json'))
except Exception: pass
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']); g=b.new_page(viewport={'width':460,'height':460}); er=[]; g.on('pageerror',lambda e:er.append(str(e))); g.on('console',lambda m:m.type=='error' and er.append(m.text)); g.goto('http://localhost:8767/pet/view.html'); g.evaluate('init(460,460)'); rows=[]
    for i in ids:
        g.evaluate('id=>load(id)',i); v=VW.get(i,{}); cy=v.get('cy',.45); D=v.get('d',2.9); fy=v.get('fy',.66); fz=v.get('fz',.5); fd=v.get('fd',1.15); r=[]
        for yaw,pit,d,ty,tz in ((.62,.16,D,cy,0),(1.5708,.05,D,cy,0),(.32,.08,fd,fy,fz),(0,.02,fd,fy,fz),(2.6,.35,D,cy,0)):
            g.evaluate('a=>shot(...a)',[i,yaw,pit,d,ty,tz,PO or v.get('pose')]); r.append(Image.open(io.BytesIO(g.screenshot())).convert('RGB'))
        rows.append(r)
    W=460; im=Image.new('RGB',(W*5,W*len(rows)))
    for y,r in enumerate(rows):
        for x,q in enumerate(r): im.paste(q,(x*W,y*W))
    s=min(1,1500/im.width) if '--big' not in sys.argv else 1; im.resize((int(im.width*s),int(im.height*s)),Image.LANCZOS).save(out); print(er[:3]); b.close()
