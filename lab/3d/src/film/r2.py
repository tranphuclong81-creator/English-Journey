# soi mọi món ở mọi chỗ (kể cả chỗ sai): mỗi phòng một tấm 7 hàng x 11 cột
import sys,time,json,io,base64; sys.path.insert(0,'/tmp/film'); sys.path.insert(0,'/tmp/kho/play'); from shot import *; from b import R as RM; from PIL import Image,ImageDraw
import subprocess; subprocess.run('cd /tmp/film && python3 mk.py site/js/rooms.js setkit.js actkit.js useset.js doll.js rooms.js roomcore.js roomtest.js && node --check site/js/rooms.js',shell=True,check=True)
S=Stage.__new__(Stage); prep(); S.port=serve(8300); S.pw=sync_playwright().start(); S.b=S.pw.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); S.pg=S.b.new_page(viewport={'width':1280,'height':720}); S.err=[]; S.pg.on('pageerror',lambda e:S.err.append(str(e)[:600])); S.pg.on('console',lambda m:m.type=='error' and 'Failed to load' not in m.text and S.err.append(m.text[:300])); S.pg.route('**/fonts.g*',lambda r:r.abort()); S.pg.goto(f'http://127.0.0.1:{S.port}/index.html'); S.pg.wait_for_function('()=>window.__c&&__c.dbg&&__c.dbg.me',timeout=90000); S.pg.evaluate("()=>{__c.hide()}"); S.pg.evaluate("()=>new Promise((ok,no)=>{const s=document.createElement('script');s.src='js/rooms.js';s.onload=ok;s.onerror=no;document.head.append(s)})"); S.pg.evaluate("()=>{window.FM=C3D_FILM(__ev('roomKit()'))}")
W,H=560,408; tw,th=168,128
for r in RM:
    if len(sys.argv)>1 and r['id'] not in sys.argv[1]: continue
    t0=time.time(); sp=list(r['spots']); pos={k:(x,y) for k,x,y in S.pg.evaluate("([i,w,h])=>FM.spots(i,w,h)",[r['id'],W,H])}
    o=Image.new('RGB',(len(sp)*(tw+3),len(r['items'])*(th+3)+16),'#fff'); d=ImageDraw.Draw(o)
    for a,it in enumerate(r['items']):
        for c,s in enumerate(sp):
            u=S.pg.evaluate("([i,k,w,h])=>FM.room(i,k,1,w,h)",[r['id'],[[it[0],s]],W,H]); im=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB'); x,y=pos[s]; x=min(max(x,tw//2),W-tw//2); y=min(max(y-14,th//2),H-th//2); o.paste(im.crop((x-tw//2,y-th//2,x+tw//2,y+th//2)),(c*(tw+3),a*(th+3)+16))
            if a==0: d.text((c*(tw+3)+4,2),s,fill='#000')
            if it[2]==s: d.rectangle([c*(tw+3),a*(th+3)+16,c*(tw+3)+tw-1,a*(th+3)+16+th-1],outline='#0c0',width=3)
    o.save(f"/tmp/film/cb_{r['id']}.png"); print(r['id'],f'{time.time()-t0:.0f}s',S.err[-3:],flush=True)
S.close()
