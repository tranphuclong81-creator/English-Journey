# Bảng "em đang online" của Thầy trên trang thật: tin cũ dồn về, học sinh vào, rời tab, thoát hẳn. python3 lab/on/co_mat.py <cổng web> <ảnh ra>
import sys,json,time,subprocess,os,urllib.request
from playwright.sync_api import sync_playwright
PORT,OUT=sys.argv[1:3]; D0=os.path.dirname(os.path.abspath(__file__))+'/'; RP=8793
rl=subprocess.Popen(['python3',D0+'phong_relay.py',str(RP)]); time.sleep(.6); PJ=open(D0+'phong.js',encoding='utf8').read()
def kho(i,t,**s): urllib.request.urlopen(urllib.request.Request(f'http://127.0.0.1:{RP}/kho/{i}',data=json.dumps({'v':1,'pid':'db:'+i,'tab':'c','nr':1,'t':t,'s':{'v':1,'t':1,'z':0,'d':'','u':i,'n':'Bạn '+i,'o':0,'p':[0,0,0],'w':0,'s':-1,'g':1,'r':0,'l':[1,0,1,0,1,0,2,3],'f':0,'k':'',**s},'tr':[]}).encode(),method='POST')).read()
now=lambda:int(time.time()*1000)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-background-timer-throttling','--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding']); er=[]
    def mo(nm,ten,own,none,ban):
        c=b.new_context(viewport={'width':1000,'height':640} if own else {'width':420,'height':300}); g=c.new_page(); g.on('pageerror',lambda e:er.append(nm+' '+str(e)[:300]))
        c.route('**/*three*.js',lambda r:r.fulfill(path='/tmp/n/package/build/three.min.js',content_type='text/javascript') if 'jsdelivr' in r.request.url else r.continue_())
        pre="try{sessionStorage.setItem('i8-gate','1');localStorage.setItem('i8-ban','%s');localStorage.setItem('i8-track','ielts');localStorage.setItem('i8-muot','[0,30]')}catch(e){}"%ban
        if ban!='3d': pre+=";{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return/webgl/.test(t)?null:g.call(this,t,...a)}}"
        o=json.dumps(dict(port=RP,me=nm,by='u-'+nm+'-0123456789abcdef',name=ten,own=own,wait=0,none=none,lag=40,jit=60,track='ielts',gat=1,db=2),ensure_ascii=False)
        g.add_init_script(pre+';window.PHONG='+o+';'+PJ); g.goto(f'http://127.0.0.1:{PORT}/index.html'); return g
    for i in range(8): kho(f'cu{i}',now()-86400000)
    T=mo('t','Thầy Long',1,0,'3d'); T.wait_for_function("()=>window.C3D&&C3D.inst&&C3D.inst.dbg&&C3D.inst.dbg.ROLL",timeout=200000)
    T.evaluate("()=>document.querySelectorAll('.ach-modal,.hn-o,.nm-modal').forEach(e=>e.remove())")
    R=lambda:T.evaluate("()=>{const d=C3D.inst.dbg.ROLL;d.draw();return [d.box.querySelector('button span').textContent,[...d.box.querySelectorAll('#rl .p')].map(x=>x.querySelector('b').textContent+(x.classList.contains('aw')?' (rời tab)':''))]}")
    print('chưa ai vào',R(),flush=True)
    for i in range(8): kho(f'cu{i}',now()-(i+1)*1200000)
    time.sleep(1.5); print('sổ mới về, 8 em đã ghé trước đó 20-160 phút',R(),flush=True)
    A=mo('a','Lan Anh',0,1,'nhe'); B=mo('b','Minh Khoa',0,1,'nhe'); t=time.time()
    while not R()[0].startswith('2') and time.time()-t<60: time.sleep(.3)
    print('hai em vừa mở: %.1f giây'%(time.time()-t),R(),flush=True); time.sleep(25); print('25 giây sau',R(),flush=True); T.screenshot(path=OUT)
    A.evaluate("()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'))}"); t=time.time()
    while not R()[0].startswith('1') and time.time()-t<100: time.sleep(.1)
    print('Lan Anh rời tab: số giảm sau %.1f giây'%(time.time()-t),R(),flush=True); T.screenshot(path=OUT.replace('.png','2.png'))
    A.evaluate("()=>{delete document.hidden;document.dispatchEvent(new Event('visibilitychange'))}"); t=time.time()
    while not R()[0].startswith('2') and time.time()-t<60: time.sleep(.1)
    print('quay lại: sau %.1f giây'%(time.time()-t),R(),flush=True)
    B.context.close(); t=time.time()
    while not R()[0].startswith('1') and time.time()-t<120: time.sleep(.2)
    print('Minh Khoa tắt ngang: số giảm sau %.1f giây'%(time.time()-t),R()); print('lỗi',er[:5]); b.close()
finally: rl.kill()
