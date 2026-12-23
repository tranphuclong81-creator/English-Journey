# chụp màn hình cho PDF chỉ chỗ: đúng những gì tài khoản thầy thấy
import sys,json,io,base64
sys.path.insert(0,'/tmp/kho'); from srv import start
from playwright.sync_api import sync_playwright
import os; os.makedirs('/tmp/kho/g',exist_ok=True)
v,U=start(); S=json.loads(open('/tmp/mock/seed.json').read()); mock=open('/tmp/mock/mock.js').read(); OW='u_h5Cn8DbJ3LCvbjsTx0FCOQ'; ST='u_3NyhzZWpMuu9op6E7onSOg'
names=['Minh Anh','Gia Hân','Đức Huy','Bảo Ngọc','Quang Khải']
stu=[k.split('/')[1] for k in S if k.startswith('books/') and k.count('/')==1 and (S[k].get('name'))]
IDS=['R01','R02','L01','L02','R03','N01','D01','B01','L05','R04','B02','R07']
for j,u in enumerate(stu[:5]):
    n=[12,9,7,4,1][j]; P={i:{'b':8,'n':8,'f':(8 if (q+j)%4 else 4),'t':1,'ok':1,'d':'2026-12-23','o':'2026-12-23' if q%3 else '2026-12-22'} for q,i in enumerate(IDS[:n])}
    S[f'books/{u}/act/kho']={'v':1,'p':P,'at':'2026-12-23T12:00:00Z'}; S[f'books/{u}']['name']=names[j]; S[f'room/{u}']={'name':names[j],'n':names[j],'log':{'2026-12-23':1800},'at':'2026-12-23T12:00:00Z','xw':100}
seed=json.dumps(S); IT="__ID__"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    def page(me,own,h,W=1280,H=800,sc=1.5):
        c=b.new_context(viewport={'width':W,'height':H},device_scale_factor=sc); pg=c.new_page(); pg.route('**/three.min.js',lambda r:r.fulfill(path='/tmp/p3d/node_modules/three/build/three.min.js',content_type='text/javascript'))
        pg.add_init_script("window.__SEED="+seed+";window.__ME='"+me+"';window.__OWNER="+('true' if own else 'false')+";\n"+mock); pg.goto(U+'/index.html'+h); pg.wait_for_timeout(7000); pg.evaluate("document.querySelectorAll('.wu-ov,.nm-modal').forEach(m=>m.remove())"); return pg
    bx=lambda pg,s,all=False: pg.evaluate("([s,a])=>{const L=[...document.querySelectorAll(s)].filter(e=>e.getClientRects().length).map(e=>{const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(Math.round)});return a?L:L[0]||null}",[s,all])
    M={}
    pg=page(OW,True,'#practice'); pg.evaluate("document.querySelector('.kho-card').scrollIntoView({block:'start'});window.scrollBy(0,-150)"); pg.wait_for_timeout(900); pg.screenshot(path='/tmp/kho/g/practice.png'); M['practice']={'nav':pg.evaluate("[...document.querySelectorAll('a,button')].filter(e=>/^(This week|Practice|Study room)/.test((e.textContent||'').trim())&&e.getClientRects().length).map(e=>{const r=e.getBoundingClientRect();return [(e.textContent||'').trim().slice(0,12),Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)]})"),'card':bx(pg,'.kho-card'),'games':bx(pg,'.kho-games .kg',True),'links':bx(pg,'.kho-card .kc-all',True),'go':bx(pg,'.kho-card .kc-go')}
    pg.evaluate("I8_KHO.list('R')"); pg.wait_for_timeout(1000); pg.screenshot(path='/tmp/kho/g/listR.png'); M['listR']={'tabs':bx(pg,'.kh-seg button',True)}
    pg.evaluate("I8_KHO.list('G')"); pg.wait_for_timeout(1000); pg.screenshot(path='/tmp/kho/g/listG.png'); pg.evaluate("I8_KHO.close()")
    pg.evaluate("I8_KHOQ.open()"); pg.wait_for_timeout(2500); pg.evaluate("()=>{const d=document.querySelector('.kq-ov details');if(d)d.open=true}"); pg.wait_for_timeout(300); pg.screenshot(path='/tmp/kho/g/teacher.png'); M['teacher']={'box':bx(pg,'.kq')}; pg.evaluate("I8_KHOQ.close()")
    for i in('R05','L07','N01'): pg.evaluate("i=>I8_KHO.open(i)",i); pg.wait_for_timeout(1800); pg.screenshot(path=f'/tmp/kho/g/{i}.png'); 
    pg.evaluate("I8_KHO.close()"); pg.evaluate("location.hash='#week-1'"); pg.wait_for_timeout(1500); pg.screenshot(path='/tmp/kho/g/week.png'); print(M,flush=True); json.dump(M,open('/tmp/kho/g/m.json','w')); pg.context.close()
    pg=page(ST,False,'#practice'); pg.evaluate("I8_KHOQ.open('day')"); pg.wait_for_timeout(900); pg.screenshot(path='/tmp/kho/g/quest.png'); pg.context.close(); b.close()
