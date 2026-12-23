import sys
sys.path.insert(0,'/tmp/kho'); from srv import start
from playwright.sync_api import sync_playwright
v,U=start(); seed=open('/tmp/mock/seed.json').read(); mock=open('/tmp/mock/mock.js').read()
with sync_playwright() as p:
    b=p.chromium.launch(); 
    for own,me in ((True,'u_h5Cn8DbJ3LCvbjsTx0FCOQ'),(False,'u_3NyhzZWpMuu9op6E7onSOg')):
        pg=b.new_page(viewport={'width':1280,'height':820}); L=[]; pg.on('response',lambda r:r.status>=400 and L.append((r.status,r.url))); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:200]))
        pg.add_init_script("window.__SEED="+seed+";window.__ME='"+me+"';window.__OWNER="+('true' if own else 'false')+";\n"+mock); pg.goto(U+'/index.html'); pg.wait_for_timeout(6000); print('thầy' if own else 'trò',L,er); pg.close()
    b.close()
