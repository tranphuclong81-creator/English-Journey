import sys,base64,io,json,subprocess; sys.path.insert(0,'/tmp/pk'); from run1 import *
from PIL import Image
import os
OUT='/home/claude/english-journey/img/pk'; os.makedirs(OUT,exist_ok=True)
subprocess.run(['python3','/tmp/film/mk.py','/tmp/pk/site/js/sprx.js','setkit.js','rooms.js','roomcore.js','sprx.js'],check=True)
subprocess.run('rm -rf /tmp/pk/site/img; ln -s /home/claude/english-journey/img /tmp/pk/site/img',shell=True)
g=G((640,360)); pg=g.pg
pg.evaluate("""async()=>{const S=f=>new Promise((ok,no)=>{const s=document.createElement('script');s.src='js/'+f;s.onload=ok;s.onerror=no;document.head.append(s)});await S('class3d-food.js');await S('sprx.js');const k=window.K9=__ev('roomKit()'),T=k.T,R=k.R;window.FO=C3D_FOOD(k);await FO.build(()=>Promise.resolve());window.RM9=C3D_FILM(k);
 const sc=new T.Scene();sc.add(new T.HemisphereLight('#ffffff','#ffe2c8',2.0));const l=new T.DirectionalLight('#fff6e8',2.3);l.position.set(2.4,3.8,4.2);sc.add(l);const cm=new T.PerspectiveCamera(24,1,.02,60);
 window.photo=(o,ry,up=.24,W=320,H=320,box)=>{const w=new T.Group();w.add(o);w.rotation.y=ry;sc.add(w);w.updateMatrixWorld(true);const b=box?new T.Box3(new T.Vector3(...box[0]),new T.Vector3(...box[1])):new T.Box3().setFromObject(w,true),m=b.getCenter(new T.Vector3()),z=b.getSize(new T.Vector3()),a=W/H,r=Math.max(z.x/a,z.z/a*.8,z.y)*.55+z.z*.06,ds=r/Math.tan(12*Math.PI/180);cm.aspect=a;cm.position.set(m.x,m.y+ds*up,m.z+ds);cm.lookAt(m);cm.updateProjectionMatrix();const rt=new T.WebGLRenderTarget(W,H,{samples:4}),px=new Uint8Array(W*H*4),cc=new T.Color(),ca=R.getClearAlpha();rt.texture.colorSpace=T.LinearSRGBColorSpace;R.getClearColor(cc);R.setRenderTarget(rt);R.setClearColor(0,0);R.clear();R.render(sc,cm);R.readRenderTargetPixels(rt,0,0,W,H,px);R.setRenderTarget(null);R.setClearColor(cc,ca);rt.dispose();sc.remove(w);w.remove(o);const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),im=x.createImageData(W,H);for(let y=0;y<H;y++)im.data.set(px.subarray((H-1-y)*W*4,(H-y)*W*4),y*W*4);for(let i=0;i<im.data.length;i+=4){const a=im.data[i+3]/255;for(let j=0;j<3;j++){let v=im.data[i+j]/255;if(a>0&&a<1)v=Math.min(1,v/a);im.data[i+j]=255*(v<=.0031308?v*12.92:1.055*Math.pow(v,1/2.4)-.055)}}x.putImageData(im,0,0);return c.toDataURL('image/png')}}""")
def save(n,u,q=84):
    im=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))); im.save(f'{OUT}/{n}.webp',quality=q,method=6); return os.path.getsize(f'{OUT}/{n}.webp')
M={}; tot=0
F=pg.evaluate("()=>FO.dbg.ITEM.map((e,i)=>[i,e.k,e.c,e.w,e.vi,!!e.m])")
for i,k,c,w,vi,ok in F:
    if not ok: print('thiếu',k); continue
    u=pg.evaluate("i=>{const m=FO.dbg.ITEM[i].m.clone();m.position.set(0,0,0);m.rotation.set(0,0,0);m.scale.setScalar(1);m.visible=true;return photo(m,-.45,.34)}",i); tot+=save('f_'+k,u); M['f_'+k]=dict(c=c,w=w,vi=vi)
P=[l.split('|') for l in open('/tmp/p3d/petdata.txt',encoding='utf8').read().strip().split('\n')]
for p in P:
    u=pg.evaluate("async id=>{const k=await K9.petLoad(id);await Promise.resolve(K9.petHi(k));await new Promise(r=>setTimeout(r,250));const m=K9.petMake(k);m.root.position.set(0,0,0);K9.petAnim(m,{w:0,f:0,sd:1,hy:.25,hx:0},1.2);m.root.updateMatrixWorld(true);m.root.traverse(o=>{o.frustumCulled=false});return photo(m.root,-.75,.16)}",int(p[0])); tot+=save('p_'+p[0],u); M['p_'+p[0]]=dict(c='pet',w=p[5],vi=p[2])
R_=pg.evaluate("()=>Object.keys(RM9.IT)")
for k in R_:
    u=pg.evaluate("k=>{const w=RM9.itemOf(k),d=RM9.IT[k];if(d.flat)w.rotation.x=.85;return photo(w,d.w?-.25:k==='horse'||k==='train'?.35:-.42,.24)}",k); tot+=save('r_'+k,u); M['r_'+k]=dict(c='room',w=k,vi='')
json.dump(M,open('/tmp/pk/spr/meta.json','w'),ensure_ascii=False,indent=0); print(len(M),tot//1024,'KB',g.err[:3]); g.close()
