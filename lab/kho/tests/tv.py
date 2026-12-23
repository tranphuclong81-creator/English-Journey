# màn hình của thầy: tiến độ cả lớp, mở trò chơi không cộng XP
import sys,json
sys.path.insert(0,'/tmp/kho'); from srv import start
from playwright.sync_api import sync_playwright
v,U=start(); S=json.loads(open('/tmp/mock/seed.json').read()); mock=open('/tmp/mock/mock.js').read(); ME='u_h5Cn8DbJ3LCvbjsTx0FCOQ'
stu=[k.split('/')[1] for k in S if k.startswith('books/') and k.count('/')==1 and (S[k].get('name'))]
for j,u in enumerate(stu[:4]):
    P={i:{'b':8,'n':8,'f':(8 if q%3 else 4),'t':1,'ok':1,'d':'2026-12-23','o':'2026-12-23'} for q,i in enumerate(['R01','R02','L01','N01','D01','B01','B02'][:7-j*2])}
    S[f'room/{u}']={'name':S[f'books/{u}']['name'],'n':S[f'books/{u}']['name'],'log':{'2026-12-23':1800},'at':'2026-12-23T12:00:00Z','xw':100}
    S[f'books/{u}/act/kho']={'v':1,'p':P,'at':'2026-12-23T12:00:00Z'}
seed=json.dumps(S)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']); pg=b.new_page(viewport={'width':1280,'height':820}); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:300]))
    pg.add_init_script("window.__SEED="+seed+";window.__ME='"+ME+"';window.__OWNER=true;\n"+mock); pg.goto(U+'/index.html#practice'); pg.wait_for_timeout(6500)
    pg.evaluate("I8_KHOQ.open()"); pg.wait_for_timeout(2500); pg.evaluate("()=>{const d=document.querySelector('.kq-ov details');if(d)d.open=true}"); pg.wait_for_timeout(300); pg.screenshot(path='/tmp/kho/tv0.png'); print(pg.evaluate("(document.querySelector('.kq-ov')||{innerText:'không có'}).innerText.slice(0,300)"),pg.evaluate("I8_HALL_DATA.players().length"),pg.evaluate("[...document.querySelectorAll('.kq-ov details')].slice(0,5).map(d=>d.innerText.replace(/\\n/g,' | '))"),er[:4]); b.close()
