# vẽ lại áp phích phim bằng nhân vật mới: tìm đúng khoảnh khắc của áp phích cũ rồi vẽ lại cỡ 1000x720
FJS='async css=>{const s=document.createElement(\'style\');s.textContent=css;document.head.append(s);const L=await Promise.all([\'600\',\'700\',\'800\'].map(w=>document.fonts.load(w+\' 40px "Baloo 2"\',\'Aăâđ\')));return L.map(x=>x.length)}'
import sys,base64,io,time,json,os; sys.path.insert(0,'/tmp/gate'); from h import H; from PIL import Image; import numpy as np
ids=[a for a in sys.argv[1:]]; OLD='/tmp/av/base/img/play/'; OUT='/tmp/av/post/'; os.makedirs(OUT,exist_ok=True)
h=H(900,600,init="try{sessionStorage.setItem('i8-gate','1');localStorage.setItem('i8-track','ielts')}catch(e){}"); pg=h.pg; h.c.route('**/__f/*',lambda r:r.fulfill(path='/tmp/film/site/f/'+r.request.url.split('/')[-1],content_type='font/woff2'))
css=[l for l in open('/tmp/film/site/index.html',encoding='utf8').read().split('\n') if '@font-face' in l]; css='\n'.join(css).replace('<style>','').replace('</style>','').replace('url(f/','url(/__f/')
h.world(); n=pg.evaluate(FJS,css); print('phông',n,flush=True); h.room(3); pg.wait_for_timeout(800)
pg.evaluate("()=>{window.__fr=(t,W,H,q)=>{const D=__ev('RMOD')[3].dbg,R=__ev('R'),s=__sw;R.setPixelRatio(1);R.setSize(W,H,false);R.setScissorTest(false);R.setViewport(0,0,W,H);s.pose(t);s.pose(t);s.cam(t,W/H);R.render(D.F,D.fcam);return R.domElement.toDataURL('image/jpeg',q)}}")
im=lambda u:Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB')
from PIL import ImageDraw
for a in ids:
    d,spec=a.split('='); pg.evaluate("async id=>{window.__sw=null;await __ev('RMOD')[3].dbg.openFilm(id)}",d); pg.wait_for_function("id=>window.__sw&&__sw.I.id===id",arg=d,timeout=60000); pg.evaluate("()=>{window.requestAnimationFrame0=window.requestAnimationFrame0||window.requestAnimationFrame}")
    if ':' in spec:
        x,y,s=[float(v) for v in spec.split(':')]; T=np.arange(x,y,s).tolist(); W=6; m=Image.new('RGB',(W*330,((len(T)+W-1)//W)*238))
        for k,tt in enumerate(T):
            b=im(pg.evaluate("t=>__fr(t,330,238,.9)",tt)); ImageDraw.Draw(b).text((4,4),f'{tt:.2f}',fill='red'); m.paste(b,(k%W*330,k//W*238))
        m.save(f'/tmp/av/pick_{d}.jpg',quality=88)
    else:
        im(pg.evaluate("t=>__fr(t,2000,1440,.95)",float(spec))).resize((1000,720),Image.LANCZOS).save(OUT+d+'.webp',quality=82,method=6)
    pg.evaluate("()=>{__ev('RMOD')[3].dbg.quit()}"); pg.wait_for_timeout(150)
print(h.errs()); h.close()
