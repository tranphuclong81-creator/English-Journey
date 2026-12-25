# from ph2 import *: hai máy thật nối qua phòng giả lập đúng luật
from w import *
import subprocess,urllib.request,os
RP=int(os.environ.get('RP','8771'))
R=subprocess.Popen(['python3',T+'phong_relay.py',str(RP)]); time.sleep(.5)
PJ=open(T+'phong.js').read(); P0=Page.go
def mk(port,me,name,kind='laptop',by=None,own=0,wait_=0,none=0,lag=40,jit=60,track='ielts',slow=0,q='',h='',pre='',db=0):
    o=json.dumps(dict(port=RP,me=me,by=by or 'u-'+me+'-0123456789abcdef0123456789',name=name,own=own,wait=wait_,none=none,lag=lag,jit=jit,track=track,gat=1,db=db),ensure_ascii=False)
    def go(P,u): P.cmd('Page.addScriptToEvaluateOnNewDocument',source='%s\nwindow.PHONG=%s;\n%s'%(pre,o,PJ)); return P0(P,u)
    Page.go=go
    try: return start(kind,port,q=q,h=h,slow=slow)
    finally: Page.go=P0
stat=lambda: json.loads(urllib.request.urlopen('http://127.0.0.1:%d/stat'%RP).read())
SEE="return [..."+D+".peers.values()].map(p=>({n:p.name,rm:p.rm,x:+p.x.toFixed(1),z:+p.z.toFixed(1),y:+(p.y||0).toFixed(2),hien:!!p.c.root.visible,tag:p.tag.textContent}))"
see=lambda P,t='': print(t.ljust(46),json.dumps(P.js(SEE),ensure_ascii=False))
def bot(k,name,r=5,p=(0,0,0),**x):
    s={'v':1,'t':1,'z':0,'h':None,'d':'','a':'','u':'ubot'+k,'n':name,'o':0,'p':list(p),'w':0,'s':-1,'g':0,'r':r,'l':[[0,1,2,3,4,5,6,0][len(k)*3%8],1,1,hash_(k)%8,hash_(k)%6,0,hash_(k)%12,hash_(k)%8],'f':0,'k':'','m':0,'e':{'n':0},'q':None}; s.update(x)
    urllib.request.urlopen(urllib.request.Request('http://127.0.0.1:%d/bot%s'%(RP,k),data=json.dumps({'by':'ubot'+k,'p':s,'bot':1}).encode(),method='POST')).read()
def unbot(k): urllib.request.urlopen(urllib.request.Request('http://127.0.0.1:%d/bot%s'%(RP,k),method='DELETE')).read()
hash_=lambda k: sum(ord(c)*(i*7+3) for i,c in enumerate(k))
def done(*a):
    for p in a: p.close()
    R.kill()
later=lambda P: P.js("for(const e of document.querySelectorAll('.nm-modal')){const b=[...e.querySelectorAll('button')].find(b=>/Later/.test(b.textContent));b?b.click():e.remove()}document.activeElement&&document.activeElement.blur();return 1")
