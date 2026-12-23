import sys,json,base64,threading,http.server,socketserver,functools,time,re
from playwright.sync_api import sync_playwright
def serve(port=8177):
    H=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/tmp/film/site')
    class Q(http.server.SimpleHTTPRequestHandler):
        def __init__(s,*a,**k): super().__init__(*a,directory='/tmp/film/site',**k)
        def log_message(s,*a): pass
    socketserver.TCPServer.allow_reuse_address=True
    for p in range(port,port+40):
        try: srv=http.server.ThreadingHTTPServer(('127.0.0.1',p),Q); break
        except OSError: continue
    threading.Thread(target=srv.serve_forever,daemon=True).start(); return p
def prep():
    s=open('/home/claude/english-journey/js/class3d.js',encoding='utf8').read(); i=s.index("return{show(){shown=true;host.style.display=''"); s=s[:i]+"window.__ev=q=>eval(q);\n"+s[i:]; open('/tmp/film/site/js/class3d.js','w',encoding='utf8').write(s)
class Stage:
    def __init__(self,mod='/tmp/film/site/js/film.js',size=(1280,720)):
        prep(); self.port=serve(); self.pw=sync_playwright().start(); self.b=self.pw.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        self.pg=self.b.new_page(viewport={'width':size[0],'height':size[1]}); self.err=[]; self.pg.on('pageerror',lambda e:self.err.append(str(e)[:600])); self.pg.on('console',lambda m:m.type=='error' and 'Failed to load' not in m.text and self.err.append(m.text[:400]))
        self.pg.route('**/fonts.g*',lambda r:r.abort()); self.pg.goto(f'http://127.0.0.1:{self.port}/index.html'); self.pg.wait_for_function('()=>window.__c&&__c.dbg&&__c.dbg.me',timeout=90000); self.pg.evaluate("()=>{__c.hide();return document.fonts.load('800 40px \"Baloo 2\"','Aăâđ')}")
        self.pg.evaluate("()=>new Promise((ok,no)=>{const s=document.createElement('script');s.src='js/film.js';s.onload=ok;s.onerror=no;document.head.append(s)})"); self.pg.evaluate("()=>{window.FM=C3D_FILM(__ev('roomKit()'))}")
    def png(self,js,arg,out):
        u=self.pg.evaluate(js,arg); open(out,'wb').write(base64.b64decode(u.split(',')[1]))
    def close(self): self.b.close(); self.pw.stop()
