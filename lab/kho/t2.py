import sys,json
sys.path.insert(0,'/tmp/kho'); from srv import start
from playwright.sync_api import sync_playwright
v,U=start(); seed=open('/tmp/mock/seed.json').read(); mock=open('/tmp/mock/mock.js').read(); ME='u_3NyhzZWpMuu9op6E7onSOg'
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']); pg=b.new_page(viewport={'width':1280,'height':820}); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:300])); pg.on('console',lambda m:m.type=='error' and 'kho' in m.text and er.append(m.text[:200]))
    pg.add_init_script("window.__SEED="+seed+";window.__ME='"+ME+"';window.__OWNER=false;\n"+mock); pg.goto(U+'/index.html#practice'); pg.wait_for_timeout(6000); pg.add_script_tag(path='/tmp/kho/solve.js')
    ids=pg.evaluate("I8_KHO.ex.map(e=>e.id)"); bad=[]; 
    if len(sys.argv)>1: ids=sys.argv[1].split(',')
    for i in ids:
        try:
            pg.evaluate("i=>I8_KHO.open(i)",i); pg.wait_for_function("i=>{const c=document.querySelector('.kho-ov .kh-code');return c&&c.textContent===i&&document.querySelector('.kho-ov .kh-go')}",arg=i,timeout=8000)
            pg.evaluate("async i=>{await __solve(i,true);const b=[...document.querySelectorAll('.kho-ov .kh-foot .kh-go')][0];b.click()}",i); pg.wait_for_timeout(60); f=pg.evaluate("__foot()")
            n=pg.evaluate("i=>I8_KHO.ex.find(e=>e.id===i).n",i)
            if f"{n}/{n}" not in f['txt'] or 'ok' not in f['cls']: bad.append((i,'đúng hết',f['txt'][:120]))
            if i in('L05',): continue
            y=pg.evaluate("i=>I8_KHO_DATA.by[i].y",i)
            if y!='shad':
                pg.evaluate("__press('Do it again')"); pg.wait_for_timeout(40); pg.evaluate("async i=>{await __solve(i,k=>k>1);__press('Check')}",i); pg.wait_for_timeout(50); f=pg.evaluate("__foot()")
                if 'Try' not in f['txt']: bad.append((i,'sai 2 câu',f['txt'][:140]))
                hid=pg.evaluate("()=>[...document.querySelectorAll('.kho-ov .kh-f.bad')].some(x=>/Answer:/.test(x.textContent))")
                if hid: bad.append((i,'lộ đáp án sớm'))
                pg.evaluate("__press('Try')"); pg.wait_for_timeout(30); pg.evaluate("async i=>{await __solve(i,true);__press('Check')}",i); pg.wait_for_timeout(50); f=pg.evaluate("__foot()")
                if f"{n}/{n}" not in f['txt']: bad.append((i,'sửa xong',f['txt'][:140]))
                pg.evaluate("__press('Do it again')"); pg.wait_for_timeout(30); pg.evaluate("async i=>{await __solve(i,false);__press('Check')}",i); pg.wait_for_timeout(40); pg.evaluate("__press('Show answers')"); pg.wait_for_timeout(40); f=pg.evaluate("__foot()")
                g=int(f['txt'].split('/')[0]); 
                if g!=0: bad.append((i,'cố tình sai mà vẫn được điểm',f['txt'][:80]))
        except Exception as x: bad.append((i,'LỖI',str(x)[:200]))
    print('đã thử',len(ids),'bài; vấn đề:',len(bad)); [print(' ',x) for x in bad[:40]]; print('lỗi trang',er[:6]); print(pg.evaluate("[I8_KHO.count(),Object.keys(I8_KHO.progress()).length]")); b.close()
