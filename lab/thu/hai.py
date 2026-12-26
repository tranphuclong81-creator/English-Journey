# Thầy và học sinh cùng một phòng chung giả
import sys,os,json,time; os.environ['WEB']=sys.argv[1]; sys.path.insert(0,'/tmp/gate'); import h as HH
from h import H
rm=open('/tmp/mock/room.js').read(); T0=time.time()
IN="try{sessionStorage.setItem('i8-gate','1')}catch(e){}"
a=H(700,440,owner=True,init=IN+rm.replace('window.__ME','window.__ME'))
a.er2=[]; ME2='u_thu'
c=a.c; p2=c.new_page(); er=[]
p2.on('pageerror',lambda e:er.append('LỖI '+str(e)[:700])); p2.on('console',lambda m:m.type=='error' and 'ERR_' not in m.text and '404' not in m.text and er.append(m.text[:400]))
sd=json.load(open('/tmp/mock/seed.json')); mk=open('/tmp/mock/mock2.js').read()
p2.add_init_script("window.__SEED="+json.dumps(sd)+";window.__ME='"+ME2+"';window.__OWNER=false;\n"+mk+"\n"+IN+rm); p2.goto(a.U+'/index.html')
def ready(p):
    p.wait_for_function("()=>window.C3D&&C3D.inst&&C3D.inst.dbg&&C3D.inst.dbg.me&&C3D.inst.dbg.rm===5&&!__ev('moving')",timeout=200000)
