import subprocess,sys,json
from playwright.sync_api import sync_playwright
subprocess.run([sys.executable,'/tmp/kho/pdf.py'],check=True)
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(viewport={'width':1000,'height':1400}); er=[]; g.on('pageerror',lambda e:er.append(str(e))); g.on('requestfailed',lambda r:er.append(r.url))
    g.goto('file:///tmp/kho/kho.html'); g.wait_for_function('window.__done',timeout=60000)
    print('trang',g.evaluate('__pages'),'tràn',g.evaluate('window.__big'),'lỗi',er[:4]); F=g.evaluate('__fill'); print('trống',[(i+1,round(f,2)) for i,f in enumerate(F) if f<.45])
    json.dump(g.evaluate('__ids'),open('/tmp/kho/ids.json','w')); g.pdf(path='/tmp/kho/kho.pdf',prefer_css_page_size=True,print_background=True,outline=True,tagged=True); b.close()
