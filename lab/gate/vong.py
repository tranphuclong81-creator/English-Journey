# Vẽ lại ba cổng bằng Chrome (28/12/2026, bỏ tuyết và quà): cần bản class3d.js có dòng window.__ev=q=>eval(q) trước 'return{lite,'
# và js/film-cong.js gom từ lab/3d/src/film (setkit, filmsets, filmsets2, actkit, useset, doll) + gate_sets.js + gate_still.js.
# vẽ ba cổng: python3 vong.py cổng
from w import *; import base64,os
port=int(sys.argv[1]); P=start('laptop',port,q='?x')
luu=lambda n,u: open(T+'gt_'+n+'.png','wb').write(base64.b64decode(u.split(',')[1]))
try:
    P.go('http://localhost:8768/chupw/index.html?nogate&tet=0'); print('vào',ready(P)); pop(P)
    print(P.js("return new Promise(k=>{const s=document.createElement('script');s.src='js/film-cong.js?'+Date.now();s.onload=async()=>{try{await document.fonts.load('800 40px \"Baloo 2\"','Aăâđ');window.GT=C3D_FILM(__ev('roomKit()'));k('ok '+Object.keys(GT))}catch(e){k(String(e.stack).slice(0,600))}};s.onerror=()=>k('không tải');document.head.append(s)})"))
    r=P.js("try{return GT.set('peak',{p:[0,2.0,9.6],t:[0,4.3,-4],f:52},760,1180)}catch(e){return 'LỖI '+e.stack}"); print(r[:300]) if r[0]=='L' else luu('peak',r)
    for k in 'icn':
        for b,c in (('d','#000000'),('t','#ffffff')):
            r=P.js("try{return GT.arch('%s','%s',1000,1120).u}catch(e){return 'LỖI '+e.stack}"%(k,c)); print(r[:300]) if r[0]=='L' else luu('A%s%s'%(k,b),r)
    # tách nền từ hai ảnh nền đen và trắng, thu nhỏ, nén
    J=lambda n: base64.b64encode(open(T+'gt_'+n+'.png','rb').read()).decode(); O='img/gate/'
    P.js("window.L_=async b=>{const i=new Image();i.src='data:image/png;base64,'+b;await i.decode();return i};window.C_=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};return 1")
    def ra(f,u): open(O+f,'wb').write(base64.b64decode(u.split(',')[1])); print(f,os.path.getsize(O+f)//1024,'KB')
    ra('in-i.webp',P.js("return L_('%s').then(i=>{const c=C_(500,776),x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(i,0,0,500,776);return c.toDataURL('image/webp',.82)})"%J('peak')))
    for k in 'icn': ra('arch-%s.webp'%k,P.js("""return (async()=>{const a=await L_('%s'),b=await L_('%s'),w=a.width,h=a.height,D=i=>{const c=C_(w,h);const x=c.getContext('2d');x.drawImage(i,0,0);return[c,x,x.getImageData(0,0,w,h)]},[c,x,p]=D(a),q=D(b)[2];for(let i=0;i<p.data.length;i+=4){const al=1-Math.min(1,Math.max(0,((q.data[i]-p.data[i])+(q.data[i+1]-p.data[i+1])+(q.data[i+2]-p.data[i+2]))/765)),k=al>.004?1/al:0;for(let j=0;j<3;j++)p.data[i+j]=Math.min(255,p.data[i+j]*k);p.data[i+3]=al<.055?0:al*255}x.putImageData(p,0,0);const o=C_(720,806),y=o.getContext('2d');y.imageSmoothingQuality='high';y.drawImage(c,0,0,720,806);return o.toDataURL('image/webp',.84)})()"""%(J('A%sd'%k),J('A%st'%k))))
    print([str(e)[:200] for e in errs(P) if '404' not in str(e)][:4])
finally: P.close()
