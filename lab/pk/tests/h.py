import sys,json,base64,threading,http.server,time,os
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory='/tmp/pk/site',**k)
    def log_message(s,*a): pass
def serve(p0=8600):
    for p in range(p0,p0+40):
        try: srv=http.server.ThreadingHTTPServer(('127.0.0.1',p),Q); break
        except OSError: continue
    threading.Thread(target=srv.serve_forever,daemon=True).start(); return p
def prep():
    s=open('/home/claude/english-journey/js/class3d.js',encoding='utf8').read(); i=s.index("return{show(){shown=true;host.style.display=''"); s=s[:i]+"window.__ev=q=>eval(q);\n"+s[i:]; open('/tmp/pk/site/js/class3d.js','w',encoding='utf8').write(s)
class H:
    def __init__(s,files,size=(1280,720)):
        import subprocess; subprocess.run(['python3','/tmp/pk/mk.py','/tmp/pk/site/js/pk.js',*files],check=True); subprocess.run(['node','--check','/tmp/pk/site/js/pk.js'],check=True)
        prep(); s.port=serve(); s.pw=sync_playwright().start(); s.b=s.pw.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        s.pg=s.b.new_page(viewport={'width':size[0],'height':size[1]}); s.err=[]; s.pg.on('pageerror',lambda e:s.err.append(str(e)[:900])); s.pg.on('console',lambda m:m.type in('error','warning') and 'Failed to load' not in m.text and s.err.append(m.text[:900]))
        s.pg.route('**/fonts.g*',lambda r:r.abort()); s.pg.goto(f'http://127.0.0.1:{s.port}/index.html'); s.pg.wait_for_function('()=>window.__c&&__c.dbg&&__c.dbg.me',timeout=90000); s.pg.evaluate("()=>{__c.hide();return Promise.all([document.fonts.load('800 40px \"Baloo 2\"','Aăâđ'),document.fonts.load('600 40px \"Baloo 2\"','Aăâđ')])}")
        s.pg.evaluate("()=>new Promise((ok,no)=>{const s=document.createElement('script');s.src='js/pk.js';s.onload=ok;s.onerror=no;document.head.append(s)})"); s.pg.evaluate("()=>{window.PKM=C3D_PK(__ev('roomKit()'))}")
        if s.err: print('LỖI',s.err[:4])
    def png(s,js,arg,out):
        t=time.time(); u=s.pg.evaluate(js,arg); open(out,'wb').write(base64.b64decode(u.split(',')[1])); print(out,f'{time.time()-t:.1f}s',s.err[-3:],flush=True); s.err.clear()
    def close(s): s.b.close(); s.pw.stop()
