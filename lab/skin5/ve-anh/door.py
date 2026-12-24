# ảnh cửa vào phòng học 3D (900x640): năm bạn mặt mới trong lớp, không chữ, không hiệu ứng che mặt
import sys,base64,io; sys.path.insert(0,'/tmp/gate'); from h import H; from PIL import Image
T=sys.argv[1] if len(sys.argv)>1 else 'a'
h=H(900,640,init="try{sessionStorage.setItem('i8-gate','1');localStorage.setItem('i8-track','ielts')}catch(e){}"); pg=h.pg
h.world(); h.room(0); pg.wait_for_timeout(700)
pg.evaluate("""()=>{const A=__ev('actor'),me=__ev('me'),L=__ev('look');window.__door=[];__ev('fxOff')(me);
const P=[[-1.6,4.55,.26,{skin:1,hair:3,hc:1,eye:1,tone:0,face:0},'tuoi',''],[-.53,4.78,.1,{skin:4,hair:6,hc:0,eye:0,tone:1,face:0},'tuoi',''],[.55,4.7,-.08,{skin:2,hood:2,hair:2,hc:2,eye:2,tone:0,face:0},'vui','wave'],[1.6,4.55,-.26,{skin:2,hood:0,hair:7,hc:0,eye:1,tone:2,face:0},'cuoi','']];
for(const[x,z,ry,lk,m,act]of P){const a=A({name:' ',x,z,ry,look:{...L,pet:0,hood:0,...lk}});__ev('setMood')(a,m);if(act){a.act=act;a.actT=30}window.__door.push(a)}for(const a of window.__door)__ev('fxOff')(a)}""")
pg.wait_for_timeout(1500)
JS="""([W,H,P,Q,fov])=>{const T=__ev('T'),R=__ev('R'),S=__ev('S'),me=__ev('me'),c=new T.PerspectiveCamera(fov,W/H,.1,200);c.position.set(...P);c.lookAt(...Q);c.updateMatrixWorld();
const v=me.c.root.visible;me.c.root.visible=false;R.setPixelRatio(1);R.setSize(W,H,false);R.setScissorTest(false);R.setViewport(0,0,W,H);R.render(S,c);const u=R.domElement.toDataURL('image/png');me.c.root.visible=v;return u}"""
for i in range(6):
    P,Q,f=[0,1.62,8.95],[0,1.2,4.4],46; pg.wait_for_timeout(900)
    u=pg.evaluate(JS,[1800,1280,P,Q,f]); Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB').resize((900,640),Image.LANCZOS).save(f'/tmp/av/door_{T}{i}.png')
print(h.errs()); h.close()
