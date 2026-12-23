# bảng nhiệm vụ và danh sách ở nền tối; trang Phòng học; thầy xem cả lớp
import sys,json
sys.path.insert(0,'/tmp/kho'); from srv import start
from playwright.sync_api import sync_playwright
v,U=start(); S=json.loads(open('/tmp/mock/seed.json').read()); mock=open('/tmp/mock/mock.js').read(); ME='u_3NyhzZWpMuu9op6E7onSOg'; OW='u_h5Cn8DbJ3LCvbjsTx0FCOQ'
import random; random.seed(4)
EX=[f'{a}{n:02d}' for a in 'RL' for n in range(1,51)]
for j,(nm,k,ou,hc) in enumerate([('Minh Anh',63,34,0),('Gia Hân',41,12,1),('Đức Huy',40,9,2),('Bảo Ngọc',27,17,3),('Quang Khải',18,2,4),('Thu Trà',9,13,5),('Nhật Nam',3,1,6)]):
    S[f'room/z{j}']={'name':nm,'at':'2026-12-23T09:00:00.000Z','status':'off','ou':ou,'hc':hc,'kn':k,'kd':'2026-12-23','kc':j%3}
    S[f'books/z{j}/act/kho']={'v':1,'at':'2026-12-23T09:00:00.000Z','p':{i:{'b':6,'n':8,'f':random.choice([3,4,6,8]),'t':1,'ok':1,'d':'2026-12-2'+str(random.choice([1,2,3])),'o':'2026-12-2'+str(random.choice([1,2,3]))} for i in random.sample(EX,k)}}
P0={i:{'b':6,'n':6,'f':6,'t':1,'ok':1,'d':'2026-12-22','o':'2026-12-22'} for i in EX[:9]+EX[50:55]}
for i in P0: S[f'books/{ME}/xp/2026-12-22_k_{i}']={'day':'2026-12-22','code':'k_'+i,'xp':10,'at':'2026-12-22T10:00:00.000Z'}
S[f'books/{ME}/act/kho']={'v':1,'p':P0,'at':'2026-12-22T10:00:00.000Z'}; seed=json.dumps(S)
with sync_playwright() as p:
    b=p.chromium.launch(); er=[]
    def page(me,own,theme,w=1280,h=820):
        c=b.new_context(viewport={'width':w,'height':h}); pg=c.new_page(); pg.on('pageerror',lambda e:er.append(str(e)[:300])); pg.add_init_script("window.__SEED="+seed+";window.__ME='"+me+"';window.__OWNER="+('true' if own else 'false')+";try{localStorage.setItem('i8-theme','"+theme+"')}catch(e){}\n"+mock); return pg
    a=page(ME,0,'dark'); a.goto(U+'/index.html#practice'); a.wait_for_timeout(6500); a.evaluate("document.querySelectorAll('.wu-ov,.nm-modal').forEach(m=>m.remove())"); a.evaluate("I8_KHOQ.open('week')"); a.wait_for_timeout(1200); a.screenshot(path='/tmp/kho/k1.png'); a.evaluate("I8_KHOQ.close();I8_KHO.list('R')"); a.wait_for_timeout(700); a.screenshot(path='/tmp/kho/k2.png')
    t=page(OW,1,'light'); t.goto(U+'/index.html#practice'); t.wait_for_timeout(6500); t.evaluate("document.querySelectorAll('.wu-ov,.nm-modal').forEach(m=>m.remove())"); t.evaluate("I8_KHOQ.open()"); t.wait_for_timeout(1500); t.evaluate("document.querySelector('.kh-tb details').open=true"); t.wait_for_timeout(300); t.screenshot(path='/tmp/kho/k3.png'); t.evaluate("I8_KHOQ.close()"); t.wait_for_timeout(300); t.evaluate("scrollTo(0,0)"); t.screenshot(path='/tmp/kho/k4.png'); print(er); b.close()
from PIL import Image
L=[Image.open(f'/tmp/kho/k{i}.png').convert('RGB') for i in (1,2,3,4)]; w,h=L[0].size; o=Image.new('RGB',(2*w+8,2*h+8),'#888')
for i,q in enumerate(L): o.paste(q,(i%2*(w+8),i//2*(h+8)))
o.save('/tmp/kho/sheet.png')
