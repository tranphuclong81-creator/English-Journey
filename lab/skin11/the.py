import re,json,base64
from playwright.sync_api import sync_playwright
TR=[125,320,515]
def mo(p,track=0,W=640,H=400,mob=False,skin=61,port=8911):
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    c=b.new_context(viewport={'width':W,'height':H},has_touch=mob,is_mobile=mob); g=c.new_page(); g.er=[]
    g.on('pageerror',lambda e:g.er.append('LOI '+str(e)[:300]))
    g.on('console',lambda m:g.er.append(m.text[:300]) if m.type=='error' and 'ERR_' not in m.text and '404' not in m.text else 0)
    g.route('**/three*.js',lambda r:r.fulfill(path='/tmp/n/three160.min.js',content_type='text/javascript'))
    g.route(re.compile(r'https?://(?!127\.0\.0\.1).*'),lambda r:r.fulfill(path='/tmp/n/three160.min.js',content_type='text/javascript') if 'three' in r.request.url else r.abort())
    g.goto(f'http://127.0.0.1:{port}/lab/the-gioi.html'); g.wait_for_timeout(5000); g.mouse.click(TR[track],H*.6); g.wait_for_timeout(1800); g.mouse.click(W*.29,H*.5)

    try: g.wait_for_function("window.__ev&&__ev('ready')&&__ev('me')&&!__ev('moving')",timeout=90000)
    except Exception as e: g.screenshot(path='/tmp/n/w.png'); print('KHÔNG VÀO ĐƯỢC',g.er[:4],g.url); raise
    return b,g

def vao(g,n):
    g.evaluate("""async n=>{const G=__ev('goRoom');for(let i=0;i<300&&__ev('moving');i++)await new Promise(r=>setTimeout(r,50));if(__ev('rm')!==n)await G(n)}""",n); return g.evaluate("__ev('rm')")
MAC="""()=>{const m=__ev('me');m.look.skin=61;__ev('dress')(m)}"""
