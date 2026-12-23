import sys; sys.path.insert(0,'/tmp/film'); from shot import *
prep(); port=serve(8260); pw=sync_playwright().start(); b=pw.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=b.new_page(viewport={'width':1100,'height':900}); pg.route('**/fonts.g*',lambda r:r.abort()); pg.goto(f'http://127.0.0.1:{port}/index.html'); pg.wait_for_function('()=>window.__c&&__c.dbg&&__c.dbg.me',timeout=90000); pg.wait_for_timeout(500)
u=pg.evaluate("""()=>{__c.hide();const S=__ev('S'),R=__ev('R'),T=THREE,c=new T.OrthographicCamera(-11,11,9.5,-9.5,.1,60);c.position.set(0,4.6,1);c.up.set(0,0,-1);c.lookAt(0,0,1);R.setPixelRatio(1);R.setSize(1100,950,false);R.render(S,c);const a=R.domElement.toDataURL('image/png');const d=new T.PerspectiveCamera(58,1.6,.1,60);const L=[a];for(const[p,t]of[[[0,3.2,-3],[0,1,9]],[[2,3.2,5],[-9,1,2]],[[-2,3.2,5],[9.5,1,-3]],[[0,3.4,6],[0,1.2,-7]]]){d.position.set(...p);d.lookAt(...t);R.setSize(1100,688,false);R.render(S,d);L.push(R.domElement.toDataURL('image/png'))}return L}""")
import base64
for i,x in enumerate(u): open(f'/tmp/film/top{i}.png','wb').write(base64.b64decode(x.split(',')[1]))
b.close(); pw.stop()
from PIL import Image
o=Image.new('RGB',(1100+920,950+0),'#333'); o.paste(Image.open('/tmp/film/top0.png').convert('RGB'),(0,0))
for i in range(4): o.paste(Image.open(f'/tmp/film/top{i+1}.png').convert('RGB').resize((455,284)),(1105+i%2*460,i//2*290))
o.save('/tmp/film/top.png')
