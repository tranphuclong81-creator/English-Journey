# chụp từng dạng bài: chưa làm, sau khi sai, sau khi hiện đáp án
import sys,json
sys.path.insert(0,'/tmp/kho'); from srv import start
from playwright.sync_api import sync_playwright
v,U=start(); seed=open('/tmp/mock/seed.json').read(); mock=open('/tmp/mock/mock.js').read(); ME='u_3NyhzZWpMuu9op6E7onSOg'
ids=sys.argv[1].split(','); W,H=(int(x) for x in sys.argv[2].split('x')); mode=sys.argv[3] if len(sys.argv)>3 else 'new'; dark=len(sys.argv)>4
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']); pg=b.new_page(viewport={'width':W,'height':H},has_touch=W<600,is_mobile=W<600); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:300]))
    pg.add_init_script("window.__dt=0;{const d0=Date.now.bind(Date);Date.now=()=>d0()+window.__dt;}window.__SEED="+seed+";window.__ME='"+ME+"';window.__OWNER=false;\n"+("try{localStorage.setItem('i8-theme','dark')}catch(e){}" if dark else '')+mock); pg.goto(U+'/index.html#practice'); pg.wait_for_timeout(5500); pg.add_script_tag(path='/tmp/kho/solve.js'); pg.evaluate("document.querySelectorAll('.wu-ov,.nm-modal').forEach(m=>m.remove())")
    if dark: print('nền',pg.evaluate("[document.documentElement.outerHTML.slice(0,160),getComputedStyle(document.body).getPropertyValue('--surface'),getComputedStyle(document.documentElement).getPropertyValue('--surface'),document.body.className]")); pg.screenshot(path='/tmp/kho/dk.png')
    L=[]
    for i in ids:
        pg.evaluate("i=>I8_KHO.open(i)",i); pg.wait_for_function("i=>{const c=document.querySelector('.kho-ov .kh-code');return c&&c.textContent===i&&document.querySelector('.kho-ov .kh-go')}",arg=i,timeout=8000); pg.wait_for_timeout(500)
        if W<900 and mode!='new' or W<900 and i[0]=='R': pg.evaluate("(()=>{const b=[...document.querySelectorAll('.kh-seg button')][1];b&&b.click()})()")
        if mode in('bad','ans'):
            pg.evaluate("window.__dt+=60000"); pg.evaluate("async i=>{await __solve(i,k=>k%2===1);const b=document.querySelector('.kho-ov .kh-foot .kh-go');b.click()}",i); pg.wait_for_timeout(700)
            if mode=='ans': pg.evaluate("(()=>{const b=[...document.querySelectorAll('.kho-ov .kh-foot button')].find(b=>/Show/.test(b.textContent));b&&b.click()})()"); pg.wait_for_timeout(400)
            pg.evaluate("(()=>{const q=document.querySelector('.kho-ov .kh-q'),m=document.querySelector('.kho-ov .kh-main');q.scrollTop=0;m.scrollTop=0})()"); pg.wait_for_timeout(500)
        ov=pg.evaluate("(()=>{const q=document.querySelector('.kho-ov .kh-main');return [q.scrollWidth>q.clientWidth+1,document.documentElement.scrollWidth>innerWidth+1,[...document.querySelectorAll('.kho-ov .kh-q *')].filter(e=>e.getBoundingClientRect().right>innerWidth+1&&!e.closest('.kh-gs')).length]})()")
        if any(ov): print('tràn ngang',i,ov)
        pg.screenshot(path=f'/tmp/kho/z.png'); L.append(Image.open('/tmp/kho/z.png').convert('RGB'))
    cols=int(sys.argv[5]) if len(sys.argv)>5 else (3 if W>900 else 6); w,h=L[0].size; r=-(-len(L)//cols); o=Image.new('RGB',(cols*(w+8),r*(h+8)),'#777')
    for k,q in enumerate(L): o.paste(q,(k%cols*(w+8),k//cols*(h+8)))
    if o.size[0]>2500: o=o.resize((2500,int(o.size[1]*2500/o.size[0])),Image.LANCZOS)
    o.save('/tmp/kho/sheet.png'); print(o.size,'lỗi',er[:5]); b.close()
