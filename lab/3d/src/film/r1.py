import sys,time,json; sys.path.insert(0,'/tmp/film'); sys.path.insert(0,'/tmp/kho/play'); from shot import *; from b import R as RM; from PIL import Image,ImageDraw
import subprocess; subprocess.run('cd /tmp/film && cp site/js/film.js /tmp/film/film_keep.js; python3 mk.py site/js/rooms.js setkit.js actkit.js useset.js doll.js rooms.js roomcore.js roomtest.js && node --check site/js/rooms.js',shell=True,check=True)
class RStage(Stage):
    pass
S=Stage.__new__(Stage); prep(); S.port=serve(8300); S.pw=sync_playwright().start(); S.b=S.pw.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); S.pg=S.b.new_page(viewport={'width':1280,'height':720}); S.err=[]; S.pg.on('pageerror',lambda e:S.err.append(str(e)[:600])); S.pg.on('console',lambda m:m.type=='error' and 'Failed to load' not in m.text and S.err.append(m.text[:300])); S.pg.route('**/fonts.g*',lambda r:r.abort()); S.pg.goto(f'http://127.0.0.1:{S.port}/index.html'); S.pg.wait_for_function('()=>window.__c&&__c.dbg&&__c.dbg.me',timeout=90000); S.pg.evaluate("()=>{__c.hide();return document.fonts.load('800 40px \"Baloo 2\"','Aăâđ')}"); S.pg.evaluate("()=>new Promise((ok,no)=>{const s=document.createElement('script');s.src='js/rooms.js';s.onload=ok;s.onerror=no;document.head.append(s)})"); S.pg.evaluate("()=>{window.FM=C3D_FILM(__ev('roomKit()'))}")
ids=sys.argv[1].split(',') if len(sys.argv)>1 else [r['id'] for r in RM]
for r in RM:
    if r['id'] not in ids: continue
    t0=time.time(); key=[[i[0],i[2]] for i in r['items']]; S.png("([i,k,f,w,h])=>FM.room(i,k,f,w,h)",[r['id'],key,1,1100,800],f"/tmp/film/rm_{r['id']}.png"); print(r['id'],f'{time.time()-t0:.1f}s',S.err[-3:],flush=True); S.err.clear()
if 'thumb' in sys.argv:
    o=Image.new('RGB',(12*140,4*150),'#f4ead8'); d=ImageDraw.Draw(o)
    for i,k in enumerate(x[0] for r in RM for x in r['items']): S.png("([k])=>FM.thumb(k,132)",[k],'/tmp/film/th1.png'); im=Image.open('/tmp/film/th1.png').convert('RGBA'); o.paste(im,(i%12*140+4,i//12*150+2),im); d.text((i%12*140+6,i//12*150+134),k,fill='#000')
    o.save('/tmp/film/thumbs.png')
S.close()
