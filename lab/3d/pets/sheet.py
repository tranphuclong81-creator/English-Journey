import sys,io,json
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw,ImageFont
# python3 sheet.py out cols size id:Tên ...
out,cols,W=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); it=[x.split(':') for x in sys.argv[4:]]; VW={}
try: VW=json.load(open('/tmp/pet/views.json'))
except Exception: pass
ft=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',int(W*.062))
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']); g=b.new_page(viewport={'width':W,'height':W}); g.goto('http://localhost:8767/pet/view.html'); g.evaluate(f'init({W},{W})'); rows=-(-len([q for q in it if len(q)==2])//cols); face='--face' in sys.argv; it=[q for q in it if len(q)==2]; im=Image.new('RGB',(W*cols,W*rows*(2 if face else 1)),'#e9dcc8'); d=ImageDraw.Draw(im)
    for k,(i,n) in enumerate(it):
        g.evaluate('id=>load(id)',i); v=VW.get(i,{}); g.evaluate('a=>shot(...a)',[i,v.get('sy',.55),v.get('sp',.12),v.get('sd',v.get('d',2.9)*.95),v.get('sc',v.get('cy',.45)-.07),v.get('sz',.05),None]); q=Image.open(io.BytesIO(g.screenshot())).convert('RGB'); x,y=k%cols*W,k//cols*W; im.paste(q,(x,y)); w=d.textlength(n,font=ft)
        if face: g.evaluate('a=>shot(...a)',[i,.3,.06,v.get('fd',1.15),v.get('fy',.66),v.get('fz',.5),None]); im.paste(Image.open(io.BytesIO(g.screenshot())).convert('RGB'),(x,W*rows+y))
        d.text((x+W/2-w/2,y+W*.915),n,font=ft,fill='#3a2a22')
    im.save(out); b.close()
