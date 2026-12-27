# chụp nền thật cho bản nhẹ: không cờ, không tên người, biển cửa và bảng để trống
import sys,os,json,base64; os.environ['WEB']='/tmp/gate/nhe/web'; os.environ['FONT']='1'; sys.path.insert(0,'/tmp/gate'); import anh1; from anh1 import *
OUT='/tmp/gate/nhe/anh/'; which=sys.argv[1]
anh1.IN="window.__KOCO=1;"+anh1.IN
def dung(h): h.pg.evaluate(open('/tmp/gate/snapbig.js').read()); h.pg.evaluate("()=>{__stop();__AN();__ev('S').traverse(o=>{if(o.isPoints)o.visible=false})}")
def chay(h): h.pg.evaluate("()=>{__ev('raf=requestAnimationFrame(frame)')}")
L5=([0,6.5,22],[0,2.2,0],46,1600,900); D5=([1.4,8.2,25],[1.4,2.1,-4],52,960,900); L16=([0,3.45,9.4],[0,3.25,-6],50,1600,900); D16=([0,3.7,9.6],[0,3.75,-6],63,960,900)
CO="""([p])=>{const V=s=>__ev(s),T=V('T'),S=V('S'),MZ=-37,MR=14.2,MH=16.5,SI=Math.sin,CO=Math.cos,mr=(f,h)=>MR*Math.pow(Math.max(0,1-h/MH),.86)*(1+.09*SI(3*f+h*.55)+.055*SI(7*f-h*1.2)),mp=(f,h,o=0)=>{const r=mr(f,h)+o;return[SI(f)*r,h,MZ+CO(f)*r]};const ray=new T.Raycaster();ray.camera=V('cam');const o=new T.Vector3(...p),R=[];
 for(let i=0;i<12;i++){const h=.9+i*1.12,f=(i%2?1:-1)*(.62-i*.028),q=mp(f,h,.25),r=[];for(const big of[1.05,1.65]){let n=0;for(const[a,b]of[[.2,1.75],[.78,1.75],[1.35,1.75]]){const t=new T.Vector3(q[0]+a*big,q[1]+b*big,q[2]+.05),d=t.clone().sub(o),L=d.length();ray.set(o,d.normalize());ray.far=L-.3;ray.layers.enableAll();const X=ray.intersectObjects(S.children.filter(c=>c.visible),true).filter(x=>x.object.visible&&x.object.material&&x.object.isMesh&&!(x.object.material.transparent&&x.object.material.opacity<1));if(!X.length)n++}r.push(n)}R.push(r)}return R}"""
if which in 'icn':
    h=mo(1366,768,track={'i':'ielts','c':'gt','n':'g9'}[which]); pg=h.pg; pg.wait_for_timeout(1200); print('chữ',pg.evaluate("()=>document.fonts.check('800 40px \"Baloo 2\"')"))
    if which!='n':
        dung(h); chup(h,OUT+f'san-{which}-n.png',*L5); chup(h,OUT+f'san-{which}-d.png',*D5); json.dump({'n':pg.evaluate(CO,[L5[0]]),'d':pg.evaluate(CO,[D5[0]])},open(OUT+f'co-{which}.json','w')); print(open(OUT+f'co-{which}.json').read()); chay(h)
    h.room(16); pg.wait_for_timeout(2500); dung(h); chup(h,OUT+f'truong-{which}-n.png',*L16); chup(h,OUT+f'truong-{which}-d.png',*D16)
    print(which,h.errs()[:3]); h.close()
if which=='l':
    src=open('/tmp/gate/anh6.py',encoding='utf8').read(); CL=src.split('CL="""')[1].split('"""')[0]
    h=mo(1366,768); pg=h.pg; h.room(0); pg.wait_for_timeout(2500); dung(h)
    pg.evaluate("""()=>{const S=__ev('S'),T=__ev('T');S.traverse(o=>{if((o.isMesh||o.isPoints)&&o.visible){const c=new T.Box3().setFromObject(o).getCenter(new T.Vector3()),s=new T.Box3().setFromObject(o).getSize(new T.Vector3());if(o.isPoints||(s.x<1.2&&s.y<1.2&&s.y>.25&&c.y>1.9&&c.y<4.6&&o.material&&o.material.map&&o.material.transparent&&Math.abs(c.x)<9.6&&c.z>-6.6&&c.z<8.6)){o.visible=false}}})}""")
    for ten,V,w,hh,tran in (('n',([0,8.1,-11.0],[0,.3,.75],38),1600,900,3.7),('d',([0,13.4,-11.2],[0,.1,.35],41),960,900,2.7)):
        if ten=='n': pg.evaluate("()=>{const S=__ev('S'),T=__ev('T');window.__bg=S.background;S.background=new T.Color('#e8c79a')}")
        else: pg.evaluate("()=>{__ev('S').background=window.__bg}")
        open(OUT+f'lop-{ten}.png','wb').write(base64.b64decode(pg.evaluate(CL,[*V,w,hh,[[0,0,1,6.2],[0,-1,0,tran]],True])))
        for i,z in enumerate((-2.6,.1,2.8)): open(OUT+f'ban{i}-{ten}.png','wb').write(base64.b64decode(pg.evaluate(CL,[*V,w,hh,[[0,0,1,-(z-.62)],[0,0,-1,z+.36],[0,1,0,-.035],[0,-1,0,1.5],[1,0,0,6.2],[-1,0,0,6.2]],False])))
    print('lớp',h.errs()[:3]); h.close()
