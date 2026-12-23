import sys,json
sys.path.insert(0,'/tmp/kho'); from srv import start
from playwright.sync_api import sync_playwright
v,U=start(); seed=open('/tmp/mock/seed.json').read(); mock=open('/tmp/mock/mock.js').read(); ME='u_3NyhzZWpMuu9op6E7onSOg'
FT=""";(()=>{const o=Date.now;window.__dt=0;Date.now=()=>o()+window.__dt})();"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']); pg=b.new_page(viewport={'width':1280,'height':820}); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:300]))
    pg.add_init_script("window.__SEED="+seed+";window.__ME='"+ME+"';window.__OWNER=false;\n"+mock+FT); pg.goto(U+'/index.html#practice'); pg.wait_for_timeout(6000); pg.add_script_tag(path='/tmp/kho/solve.js')
    pg.evaluate("window.__aw=[];addEventListener('i8:award',e=>__aw.push(e.detail.code+' +'+e.detail.xp))"); print('thẻ',pg.evaluate("[...document.querySelectorAll('.kho-games .kg')].map(x=>x.getAttribute('aria-label'))"))
    for i in ['N01','N02','N03','N04','N05','N06']:
        pg.evaluate("i=>I8_KHO.open(i)",i); pg.wait_for_function("i=>{const c=document.querySelector('.kho-ov .kh-code');return c&&c.textContent===i&&document.querySelector('.pf-go')}",arg=i,timeout=9000); pg.wait_for_timeout(500)
        wrong=i in('N02','N05')
        if i!='N03': pg.click('.pf-go'); pg.wait_for_timeout(700)
        if i=='N04': pg.click('.pf-z button >> nth=2'); pg.wait_for_timeout(100)
        if i=='N01': pg.click('.pf-z button >> nth=2'); pg.wait_for_timeout(50); pg.click('.pf-z button >> nth=1')
        pg.evaluate("([i,w])=>{const e=I8_KHO_DATA.by[i],L=[...document.querySelectorAll('.ph .kh-in')];L.forEach((x,k)=>{x.value=w&&k<2?'zzz':e.i[k].a.split('|')[k%e.i[k].a.split('|').length];x.dispatchEvent(new Event('input',{bubbles:true}))})}",[i,wrong]); pg.evaluate("window.__dt+=60000")
        pg.click('.kh-foot .kh-go'); pg.wait_for_timeout(500); print(i,'|',pg.inner_text('.kh-foot').replace('\n',' ')[:260],'|',pg.evaluate("document.querySelector('.pf').dataset.m"),'| kịch bản',pg.evaluate("document.querySelectorAll('.kh-sc .kh-ln').length"))
        if wrong:
            print('   gợi ý:',pg.evaluate("[...document.querySelectorAll('.kh-f.bad')].map(x=>x.innerText.replace(/\\n/g,' ')).slice(0,2)")); pg.click('.kh-f.bad .kh-pl'); pg.wait_for_timeout(900); print('   đang phát đoạn:',pg.evaluate("[document.querySelectorAll('.kh-pl.on').length,document.querySelector('.pf').dataset.say]")); pg.click('.kh-foot .kh-go'); pg.wait_for_timeout(400)
            pg.evaluate("i=>{const e=I8_KHO_DATA.by[i],L=[...document.querySelectorAll('.ph .kh-in')];L.forEach((x,k)=>{if(!x.disabled){x.value=e.i[k].a.split('|')[0];x.dispatchEvent(new Event('input',{bubbles:true}))}})}",i); pg.click('.kh-foot .kh-go'); pg.wait_for_timeout(400); print('   sửa xong |',pg.inner_text('.kh-foot').replace('\n',' ')[:200])
        if i=='N01': pg.screenshot(path='/tmp/kho/ph_done.png')
        pg.wait_for_timeout(500); print('   thưởng',pg.evaluate("window.__aw.splice(0)"))
    print('P',pg.evaluate("JSON.stringify(Object.fromEntries(Object.entries(I8_KHO.progress()).filter(([k])=>/^N/.test(k))))")); print('đếm 100 bài',pg.evaluate("I8_KHO.count()"),'trò',pg.evaluate("I8_KHO.gcount()"), pg.evaluate("JSON.stringify(I8_KHOQ.state().sets.filter(s=>/^g/.test(s.id)))"))
    pg.evaluate("I8_KHO.list('G')"); pg.wait_for_timeout(700); pg.screenshot(path='/tmp/kho/ph_g.png'); pg.keyboard.press('Escape'); pg.wait_for_timeout(500); pg.evaluate("document.querySelector('.kho-games').scrollIntoView({block:'center'})"); pg.wait_for_timeout(400); pg.screenshot(path='/tmp/kho/ph_card.png'); print('lỗi',er[:6]); b.close()
