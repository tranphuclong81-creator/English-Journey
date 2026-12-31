# Vào phòng Solution ở 3D và ở Bản web, làm trọn Unit 1. python3 lab/solution/thu_web.py <cổng> <3d|web> <rộng> <cao> <ảnh>
import sys,json,time,subprocess,os,re
from playwright.sync_api import sync_playwright
PORT,BAN,WD,HE,OUT=sys.argv[1:6];TRK=os.environ.get('TRK','gt');D0=os.path.dirname(os.path.abspath(__file__))+'/../on/';RP=8795
rl=subprocess.Popen(['python3',D0+'phong_relay.py',str(RP)]);time.sleep(.6);PJ=open(D0+'phong.js',encoding='utf8').read()
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);er=[]
    c=b.new_context(viewport={'width':int(WD),'height':int(HE)});g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)[:300]))
    c.route('**/*three*.js',lambda r:r.fulfill(path='/tmp/n/package/build/three.min.js',content_type='text/javascript') if 'jsdelivr' in r.request.url else r.continue_())
    pre="try{sessionStorage.setItem('i8-gate','1');localStorage.setItem('i8-ban','%s');localStorage.setItem('i8-track','%s');localStorage.setItem('i8-muot','[0,30]')}catch(e){}"%(BAN,TRK)
    pre+=";window.HIS=[];addEventListener('i8:his',e=>HIS.push(e.detail));{const P=HTMLMediaElement.prototype,o=P.play;window.PL=0;P.play=function(){PL++;return o.call(this)}}"
    o=json.dumps(dict(port=RP,me='a',by='u-a-0123456789abcdef',name='Lan Anh',own=0,wait=0,none=1,lag=40,jit=60,track=TRK,gat=1,db=2),ensure_ascii=False)
    g.add_init_script(pre+';window.PHONG='+o+';'+PJ);g.goto(f'http://127.0.0.1:{PORT}/index.html')
    dep="()=>document.querySelectorAll('.ach-modal,.hn-o,.nm-modal').forEach(e=>e.remove())"
    if BAN=='3d':
        g.wait_for_function("()=>window.C3D&&C3D.inst&&C3D.inst.dbg&&C3D.inst.dbg.me&&C3D.inst.here&&C3D.inst.here()",timeout=200000);g.evaluate(dep)
        g.wait_for_timeout(4000);g.evaluate("async()=>{for(let i=0;i<60&&C3D.inst.dbg.rm!==16;i++){C3D.inst.dbg.goRoom(16);await new Promise(r=>setTimeout(r,1000))}return C3D.inst.dbg.rm}");g.wait_for_function("()=>C3D.inst.dbg.rm===16&&!document.getElementById('c3dHost').shadowRoot.querySelector('#cov.on')",timeout=90000);g.wait_for_timeout(2500);g.screenshot(path=OUT+'-truong.png')
        if TRK!='gt': print('lỗi',er);sys.exit()
        print('khu',g.evaluate("()=>I8_WORLD.track()"),'cửa',g.evaluate("()=>{const f=C3D.inst.dbg.FD.dbg;return f.DR.map(o=>o.q&&o.q.n)}"))
        g.evaluate("()=>C3D.inst.dbg.goRoom(21)");g.wait_for_function("()=>C3D.inst.dbg.rm===21&&!document.getElementById('c3dHost').shadowRoot.querySelector('#cov.on')",timeout=90000);g.wait_for_timeout(3500);g.screenshot(path=OUT+'-phong.png')
        g.evaluate("()=>{const m=C3D.inst.dbg.me;m.x=-5;m.z=2.5;m.ry=-Math.PI/2}");g.wait_for_timeout(2500);g.screenshot(path=OUT+'-tranh.png')
        g.evaluate("()=>C3D.inst.dbg.FD.dbg.hear(I8_SOL.words[0])");g.wait_for_timeout(1200);print('phát tiếng',g.evaluate("()=>PL"))
        g.evaluate("()=>I8_SOL.open(1)")
    else:
        g.wait_for_timeout(7000);g.evaluate(dep);g.evaluate("()=>{location.hash='#gt'}");g.wait_for_timeout(1500);g.screenshot(path=OUT+'-web.png')
        g.evaluate("()=>[...document.querySelectorAll('.webt-m')].find(b=>/Solution/.test(b.textContent)).click()")
    g.wait_for_function("()=>{const h=document.getElementById('i8sol');return h&&h.shadowRoot.querySelectorAll('#cards svg').length===16}",timeout=20000);g.wait_for_timeout(700);g.screenshot(path=OUT+'-bai.png')
    R="document.getElementById('i8sol').shadowRoot";J=lambda x:g.evaluate("()=>{const r="+R+",$=i=>r.getElementById(i);"+x+"}")
    J("r.querySelector('#cards button').click()");g.wait_for_timeout(900);print('phát',g.evaluate("()=>PL"))
    print('hai vòng',J("""const D={};r.querySelectorAll('#cards>div').forEach(d=>D[d.querySelector('svg').innerHTML]=d.querySelector('h3').textContent);r.querySelector('#snav [data-t=pics]').click();let n=0,ra=[];for(let v=0;v<2;v++){for(let i=0;i<60;i++){if($('pN')){$('pN').click();continue}if($('pX'))break;const a=D[$('pP').querySelector('svg').innerHTML];if(!v)[...r.querySelectorAll('.op button')].find(b=>b.textContent===a).click();else{$('pI').value=a;r.querySelector('#pA button').click()}n++}ra.push($('pG').textContent);if(!v)$('pX').click()}return[n,ra]"""))
    print('viết',J("""r.querySelector('#snav [data-t=write]').click();['She looks envious because her friend has a bike.','He looks embarrassed because his shirt is dirty.','He feels relieved because he found his keys.','He looks suspicious because the jar is empty.','The people look frightened because they saw a ghost.','The people look excited because they won a trip.'].forEach((s,i)=>{r.querySelectorAll('#wT button')[i].click();$('wI').value=s;$('wK').click()});return r.querySelectorAll('#lo .ok').length"""))
    J("r.querySelector('#snav [data-t=hotel]').click();$('hGo').click()");k=0
    while k<16:
        J("const w=I8_SOL.words.find(x=>'“'+x.say+'”'===$('say').textContent);r.querySelector('#fac [data-w='+w.w+']').click();$('hN').click()");k+=1
        if k==6: g.screenshot(path=OUT+'-game.png')
        if k%4==0: g.wait_for_timeout(4100);J("$('hD').click()")
    print(J("return [$('say').textContent,r.querySelectorAll('#lo .ok').length]"),'báo Thầy',g.evaluate("()=>HIS.map(h=>h.id+' '+h.ok+'/'+h.n)"))
    J("$('lui').click()");g.wait_for_timeout(1500);print('đóng',g.evaluate("()=>[!!document.getElementById('i8sol'),I8_SOL.on,I8_SOL.done(1)]"));g.screenshot(path=OUT+'-xong.png');print('lỗi',er)
finally: rl.kill()
