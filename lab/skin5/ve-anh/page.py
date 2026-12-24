# trang thử nhẹ: cắt bộ dựng nhân vật, hạt, chiêu, dáng đi từ js/class3d.js
import sys,json,base64,io
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw,ImageFont
RT='/home/claude/english-journey/'
def cut(E,a,b): i=E.index(a); return E[i:E.index(b,i)]
def build():
    E=open(RT+'js/class3d.js',encoding='utf8').read(); one=lambda a:cut(E,a,'\n')
    A=cut(E,'class Build{','/* ================= Cảnh ='); F=cut(E,'/* ================= Hiệu ứng skin: 1 kho hạt','/* ================= Bảng =')
    i=E.index('/* ---- cảm xúc sống'); j=E.index('fxStep(a,dt,t)}',E.index('function pose(a,dt,t){',i))+len('fxStep(a,dt,t)}'); P=E[i:j]
    TH=cut(E,'let ts,tc,trt,tpx;','const FKEY=')
    js='''(()=>{"use strict";
const T=window.THREE,PI=Math.PI,rnd=(a,b)=>a+Math.random()*(b-a),clamp=T.MathUtils.clamp,$=i=>document.getElementById(i),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},v3=new T.Vector3();
const mob=!!window.__mob,calm=false;let qual=1,pr=1,yaw=0;const shown=true,X=60,ZF=-60,ZB=60,rm=0,FD=null,look={};const cv=$('gl'),R=new T.WebGLRenderer({canvas:cv,antialias:true,preserveDrawingBuffer:true});R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
'''+A+'''
envInit();const S=new T.Scene(),cam=new T.PerspectiveCamera(36,1,.1,80);S.background=new T.Color('#bfe0ea');
const hemi=new T.HemisphereLight('#e6ecff','#ffd2a0',2.15);S.add(hemi);const sun=new T.DirectionalLight('#ffdca8',1.55);sun.position.set(-4,9,7);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-7,right:7,top:6,bottom:-4,near:1,far:26});sun.shadow.bias=-.0008;sun.shadow.normalBias=.025;S.add(sun);
const floorT=new T.Mesh(new T.CircleGeometry(24,72),new T.MeshLambertMaterial({color:'#e9dcc8'}));floorT.rotation.x=-PI/2;floorT.receiveShadow=true;S.add(floorT);
'''+one('const canvasTex=')+'\n'+one('const glowTex=')+'\n'+F+'''
let me=null;const actors=[],gone=()=>false,push=()=>{},FC={state:()=>({running:false})};
'''+P+'\n'+TH+'''
fxInit();
let tt=0;const K={T,R,S,cam,actors,hemi,sun,floorT,chibi,head5,emo5,set5,step5,act5,snapF,thumb,SK,SKL,HS5,FST,EMO,MKEY,HT5,M,memo,setMood,doShine:a=>doShine(a),SIG,setMe(a){me=a},get tt(){return tt},
 add(look,x=0,z=0,ry=0,o={}){const a={x,z,y:0,ry,vy:0,sit:!!o.sit,walk:o.walk||0,ph:0,name:'',look:{skin:2,hood:0,tone:0,hair:0,hc:0,face:0,eye:0,...look},act:'',actT:0,talkT:o.talk||0,joyT:0,shine:0,g:0,tag:{style:{}},bub:{hidden:true},mood:'',moodT:0};a.c=chibi({...a.look,hq:o.hq===0?0:1});S.add(a.c.root);actors.push(a);if(o.fx)fxOn(a);if(o.mood){a.mood=o.mood;a.moodT=1e9;emo5(a.c.av,o.mood);Object.assign(a.c.av.cur,a.c.av.tg)}a.c.av.t0=0;a.eye=o.eye||null;a.lkT=o.eye!==undefined?1e9:0;return a},
 clear(){for(const a of actors.splice(0)){fxOff(a);S.remove(a.c.root)}},
 step(dt){tt+=dt;HT5.value=tt;for(const a of actors)pose(a,dt,tt);fxRun(dt)},
 draw(w,h,p,t,fov=30){R.setPixelRatio(1);R.setSize(w,h,false);cam.fov=fov;cam.aspect=w/h;cam.position.set(...p);cam.lookAt(...t);cam.updateProjectionMatrix();cam.updateMatrixWorld();R.render(S,cam);return cv.toDataURL('image/jpeg',.93)}};window.__sk=K;window.__ok=1})();'''
    open('/tmp/av/t.html','w',encoding='utf8').write('<!doctype html><meta charset="utf8"><canvas id="gl"></canvas><div id="ward" hidden></div><script src="file:///tmp/p3d/node_modules/three/build/three.min.js"></script><script>'+js.replace('</script','<\\/script')+'</script>')
class P:
    def __init__(s,mob=False):
        build(); s.p=sync_playwright().start(); s.b=s.p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']); s.g=s.b.new_page(viewport={'width':900,'height':700}); s.er=[]
        s.g.on('pageerror',lambda e:s.er.append('LỖI '+str(e)[:900])); s.g.on('console',lambda m:m.type in('error','warning') and not any(q in m.text for q in('GPU stall','deprecated','ERR_')) and s.er.append(m.text[:1800]))
        if mob: s.g.add_init_script('window.__mob=1')
        s.g.goto('file:///tmp/av/t.html')
        try: s.g.wait_for_function('()=>window.__ok',timeout=30000)
        except Exception: print(s.er); raise
    def ev(s,js,*a): return s.g.evaluate("_a=>{const K=__sk;"+js+"}",*(a or (None,)))
    def draw(s,w,h,p,t,fov=30):
        d=s.g.evaluate('([w,h,p,t,f])=>__sk.draw(w,h,p,t,f)',[w,h,p,t,fov]); return Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGB')
    def close(s): s.b.close(); s.p.stop()
FT=ImageFont.truetype('/tmp/sk5/baloo.ttf',20)
def sheet(ims,cols,out,lab=None):
    w,h=ims[0].size; r=(len(ims)+cols-1)//cols; O=Image.new('RGB',(cols*w,r*h)); d=ImageDraw.Draw(O)
    for i,m in enumerate(ims):
        O.paste(m,((i%cols)*w,(i//cols)*h))
        if lab: d.text(((i%cols)*w+6,(i//cols)*h+2),str(lab[i]),font=FT,fill='#2b2440')
    O.save(out,quality=90)
