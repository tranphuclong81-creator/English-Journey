# chụp võ đài trống của bản 3D làm nền cho màn đấu nhẹ, và lấy tên chiêu, màu của từng bộ
import sys,os,json,base64; os.environ['FONT']='1'; os.environ['WEB']='/home/claude/ej-gop'; sys.path.insert(0,'/tmp/gate'); import anh1; from anh1 import *
OUT='/tmp/gate/nhe/anh/'
h=mo(1366,768); pg=h.pg; h.room(0); pg.wait_for_timeout(1500)
T=pg.evaluate("()=>{const L=__ev('SKL'),N=__ev('SHN'),G=__ev('GOLD'),R=__ev('RB'),SK=__ev('SK');return SK.map(s=>[s.id,(L[s.id]||L[0])[0],((N[s.id]||[0,0,G])[2]||G).slice(0,2),(N[s.id]||[0,'star'])[1]])}")
json.dump(T,open('/tmp/gate/nhe/chieu.json','w'),ensure_ascii=False); print(len(T),T[:4],T[-6:])
pg.evaluate("async()=>{await __ev('pkLoad()');const p=__ev('PKI');await p.dbg.prepare(()=>{});cancelAnimationFrame(__ev('raf'))}")
pg.evaluate("""()=>{const p=__ev('PKI').dbg,L=__ev('me').look;p.startDuel({me:{look:{...L},name:'A'},op:{look:{...L},name:'B',ai:{acc:.5,a:4,b:9}},stake:0,mode:'mix',from:p.TI-.2})}""")
D="""([w,hh,tall])=>{const p=__ev('PKI').dbg,R=__ev('R'),T=__ev('T');const pr=R.getPixelRatio(),sz=R.getSize(new T.Vector2());R.setPixelRatio(1);R.setSize(w,hh,false);
 for(let i=0;i<14;i++)p.OVR.draw(.05,i*.05,.05);const D=p.D,F=p.F,c=p.fcam;const an=[];for(const f of[D.L,D.R]){for(const g of[f.c.root,f.g])if(g){an.push([g,g.visible]);g.visible=false}}
 p.BD.G.visible=false;F.traverse(o=>{if(o.isPoints&&o.geometry.attributes.si)o.visible=false});
 // hũ thưởng và bóng nền
 F.children.forEach(o=>{if(o.position&&Math.abs(o.position.z+1.75)<.01&&Math.abs(o.position.x)<.01&&o.position.y===0)o.visible=false});
 const as=w/hh;c.clearViewOffset&&c.clearViewOffset();c.aspect=as;c.position.set(...(tall?[0,2.5,11.4]:[0,2.3,9.2]));c.lookAt(0,tall?2.6:2.15,-2);c.fov=tall?58:44;c.updateProjectionMatrix();c.updateMatrixWorld();R.setViewport(0,0,w,hh);R.render(F,c);const u=R.domElement.toDataURL('image/png');R.setPixelRatio(pr);R.setSize(sz.x,sz.y,false);return u.split(',')[1]}"""
open(OUT+'pk-n.png','wb').write(base64.b64decode(pg.evaluate(D,[1600,900,False])))
open(OUT+'pk-d.png','wb').write(base64.b64decode(pg.evaluate(D,[900,1500,True])))
print(h.errs()[:4]); h.close()
