# thử lồng tiếng thật: micro giả đọc một tệp tiếng, thu từng câu, xem phim của em. python3 ui1.py 1280x720 D07 A tag [số câu]
import sys,json,time; sys.path.insert(0,'/tmp/kho'); from srv import start
from playwright.sync_api import sync_playwright
W,H=[int(x) for x in sys.argv[1].split('x')]; FID,ROLE,tag=sys.argv[2:5]; NL=int(sys.argv[5]) if len(sys.argv)>5 else 3; MICOK=len(sys.argv)<7 or sys.argv[6]!='nomic'
v,U=start(); seed=json.load(open('/tmp/mock/seed.json')); mock=open('/tmp/mock/mock2.js').read(); ME='u_3NyhzZWpMuu9op6E7onSOg'
with sync_playwright() as p:
    ar=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']
    if MICOK: ar+=['--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','--use-file-for-fake-audio-capture=/tmp/film/mic.wav']
    b=p.chromium.launch(args=ar); c=b.new_context(viewport={'width':W,'height':H},has_touch=W<600,is_mobile=W<600,device_scale_factor=1,**({'permissions':['microphone']} if MICOK else {})); pg=c.new_page(); er=[]
    pg.on('pageerror',lambda e:er.append(str(e)[:700])); pg.on('console',lambda m:m.type in('error','warning') and not any(x in m.text for x in('ERR_','404','GPU stall','deprecated','ScriptProcessor','toNonIndexed')) and er.append(m.text[:400]))
    c.route('**/three.min.js',lambda r:r.fulfill(path='/tmp/p3d/node_modules/three/build/three.min.js',content_type='text/javascript')); c.route('**/fonts.g*/**',lambda r:r.abort())
    E=open('/home/claude/english-journey/js/class3d.js',encoding='utf8').read(); i=E.index('return{lite,'); open('/tmp/film/_c3d.js','w',encoding='utf8').write(E[:i]+'window.__ev=q=>eval(q);\n'+E[i:]); c.route('**/class3d.js*',lambda r:r.fulfill(path='/tmp/film/_c3d.js',content_type='text/javascript'))
    pg.add_init_script("window.__SEED="+json.dumps(seed)+";window.__ME='"+ME+"';window.__OWNER=false;\n"+mock); pg.goto(U+'/index.html'); pg.wait_for_function("()=>window.C3D&&C3D.inst&&C3D.inst.dbg&&C3D.inst.dbg.me",timeout=150000); pg.wait_for_function("()=>C3D.inst.dbg.rm===5&&!__ev('moving')",timeout=90000); pg.wait_for_timeout(800)
    pg.evaluate("()=>{__ev('goRoom')(3)}"); pg.wait_for_function("()=>C3D.inst.dbg.rm===3",timeout=60000); pg.wait_for_timeout(1500); n=[0]
    def S(t): pg.wait_for_timeout(300); pg.screenshot(path=f'/tmp/film/ui_{tag}_{n[0]:02d}{t}.jpg',type='jpeg',quality=86,timeout=90000); print(n[0],t,er[-3:],flush=True); er.clear(); n[0]+=1
    if tag.startswith('hall'): S('hall'); pg.evaluate("()=>__ev('RMOD')[3].menu[0][1]()"); S('list')
    X="__ev('RMOD')[3].dbg"; pg.evaluate("id=>{"+X+".openFilm(id)}",FID); pg.wait_for_function(f"()=>{X}.mode==='menu'&&{X}.show",timeout=90000); pg.wait_for_timeout(900); S('menu')
    Q="document.getElementById('c3dHost').shadowRoot"; clk=lambda t:pg.evaluate(f"t=>{{const b=[...{Q}.querySelectorAll('#fmu button')].filter(e=>!e.hidden).find(e=>e.textContent.trim().startsWith(t)&&e.offsetParent!==null);if(!b)return false;b.click();return true}}",t)
    pg.wait_for_function(f"()=>[...{Q}.querySelectorAll('#fmu button')].some(e=>e.textContent.trim().startsWith('Chọn vai')&&e.offsetParent)",timeout=60000); print('vai',clk('Chọn vai')); pg.wait_for_function(f"()=>{Q}.querySelectorAll('.fmc button').length===2",timeout=60000); pg.wait_for_timeout(500); S('role')
    pg.evaluate(f"w=>{Q}.querySelectorAll('.fmc button')[w==='A'?0:1].click()",ROLE); pg.wait_for_function(f"()=>{X}.mode==='rec'",timeout=30000); pg.wait_for_timeout(700); S('rec0')
    for k in range(NL):
        pg.wait_for_function(f"()=>!{X}.clock().on",timeout=30000); pg.wait_for_timeout(300); print('bấm thu',clk('Thu')); pg.wait_for_timeout(1500)
        if k==0:
            try: pg.wait_for_function(f"()=>!!{Q}.querySelector('.fmR.on')",timeout=20000)
            except Exception as e: print('không thấy đang thu')
            pg.wait_for_timeout(500); S('dang')
        for _ in range(80):
            st=pg.evaluate(f"()=>[{X}.mode,{X}.clock().on,Object.values({X}.TK.m).length,{Q}.querySelector('.fme')?.textContent,!!{Q}.querySelector('.fmR.on')]")
            if st[0]!='rec' or st[2]>k and not st[1] and not st[4]: break
            pg.wait_for_timeout(250)
        print(k,st,pg.evaluate(f"()=>Object.values({X}.TK.m).slice(-1).map(v=>[v.d,v.vo,v.e,v.pcm.reduce((a,b)=>Math.max(a,Math.abs(b)),0)])"),er[-3:],flush=True)
        if st[0]!='rec': S('help'); break
        if k==0: S('sau')
        if k<NL-1: print('tiếp',clk('Câu tiếp')); pg.wait_for_timeout(500)
    if '--all' in sys.argv:
        pg.evaluate("""async()=>{const X="""+X+""",L=X.show.I.L,k0=Object.keys(X.TK.m)[0],v=X.TK.m[k0],r=X.role;for(let i=0;i<L.length;i++)if(L[i].w===r){const k=X.tkKey(X.show.I.id,r,i);if(!X.TK.m[k])await X.tkPut(k,{...v,at:v.at+i})}X.myFilm()}"""); pg.wait_for_function(f"()=>{X}.mode==='mine'",timeout=30000); pg.wait_for_timeout(1200); S('phim'); pg.wait_for_timeout(5000); S('phim2'); print('dài',pg.evaluate(f"()=>[{X}.show.end,{X}.now(),{X}.show.L.filter(l=>l.mine).length]"))
        pg.evaluate(f"()=>{X}.endUI()"); pg.wait_for_timeout(900); S('end'); pg.evaluate(f"()=>{X}.lineList()"); pg.wait_for_timeout(500); S('ds')
        if '--save' in sys.argv:
            pg.set_default_timeout(400000)
            pg.evaluate(f"()=>{X}.saveFilm()"); pg.wait_for_timeout(6000); S('quay'); t=time.time(); pg.wait_for_function(f"()=>[...{Q}.querySelectorAll('#fmu a')].some(a=>a.download)",timeout=380000); r=pg.evaluate(f"async()=>{{const a=[...{Q}.querySelectorAll('#fmu a')].find(a=>a.download),b=await(await fetch(a.href)).arrayBuffer();let s='';const u=new Uint8Array(b);for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return [a.download,btoa(s)]}}"); import base64; open('/tmp/film/saved.webm','wb').write(base64.b64decode(r[1])); print('lưu',r[0],len(r[1])*3//4//1024,'KB',round(time.time()-t)); S('xong')
    b.close()
