from playwright.sync_api import sync_playwright
import re
KEY="A H G C designers water boards pace A D C B A vi iii vii viii i ii v C D A 110 40 rigorous D B A D D E G B A YES|NO|NOT GIVEN|YES|NO"
K=KEY.split(' YES|')[0].split()+['YES','NO','NOT GIVEN','YES','NO']; assert len(K)==40
FILL="""([K,sai])=>{const r=document.querySelector('.xm');K.forEach((a,i)=>{const n=i+1;if(sai.includes(n))a='zz';const e=r.querySelector('[data-q="Câu '+n+'"]');if(!e)return;if(e.tagName==='INPUT'){if(a==='zz')a='x';e.value=a.slice(0,e.maxLength>0?e.maxLength:99);e.dispatchEvent(new Event('input',{bubbles:true}))}else{const q=[...e.querySelectorAll('input')].find(x=>a==='zz'?x.value!==K[i]:x.value===a);q.checked=true;q.dispatchEvent(new Event('change',{bubbles:true}))}})}"""
SEL="""([s,a,b])=>{const w=document.createTreeWalker(document.querySelector(s),4);let n;while(n=w.nextNode())if(n.data.includes(a)){const r=document.createRange(),i=n.data.indexOf(a);r.setStart(n,i);r.setEnd(n,i+a.length);const S=getSelection();S.removeAllRanges();S.addRange(r);n.parentElement.scrollIntoView({block:'center'});const q=r.getBoundingClientRect();return[q.x+q.width/2,q.y+q.height/2]}}"""
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(viewport={'width':1280,'height':800}); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:200])); g.on('dialog',lambda d:(er.append('HỘP '+d.message),d.accept()))
    g.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort())
    def dong():
        g.wait_for_timeout(1500)
        q=g.locator('button:visible',has_text='Làm ngay')
        if q.count(): q.first.click(); g.wait_for_timeout(900); g.screenshot(path='/tmp/n/ln.png')
        g.evaluate("document.querySelectorAll('.xm .xm-quit').forEach(b=>0)")
    def vao(w): g.goto('http://127.0.0.1:8932/index.html#week-%d'%w,wait_until='domcontentloaded'); g.wait_for_timeout(4000); g.evaluate("document.querySelectorAll('.gt,.g-root,#gate,[class^=gate]').forEach(x=>x.remove())"); dong(); dong()
    vao(6); print('tuần hiện tại',g.evaluate("[CLS_CUR_WEEK,CLS_WEEK_OF('2026-12-15'),CLS_WEEK_OF('2026-12-23'),CLS_WEEK_OF('2026-12-28T01:00:00+07:00'),CLS_WEEK_OF('2027-01-04T10:00:00+07:00'),document.getElementById('weekTitle').textContent,I8_FU.prog(6,'reading'),I8_WORLD&&I8_WORLD.week()]"))
    g.screenshot(path='/tmp/n/a0.png')
    g.evaluate("I8_FU.sel(document.getElementById('sk-w6reading'))"); g.wait_for_timeout(500); g.screenshot(path='/tmp/n/a1.png'); print('ô review lúc chưa thi',g.evaluate("document.querySelector('#w6readhost .t-prac').className"))
    g.evaluate("document.querySelector('#w6readhost .t-exam').click()"); g.wait_for_timeout(800); g.screenshot(path='/tmp/n/a2.png'); print('lơ lửng trên bài thi',g.evaluate("[...document.elementsFromPoint(1130,770)].slice(0,3).map(e=>e.className||e.tagName)")); print('mở',g.evaluate("[!!document.querySelector('.xm'),document.querySelectorAll('.xm-box').length,(document.querySelector('.xm-box')||{}).innerText]"))
    if g.query_selector('.xm-box .go'): g.click('.xm-box .go')
    # chuột phải
    x,y=g.evaluate(SEL,['.xm-pass','United Nations projections','']); g.mouse.click(x,y,button='right'); g.wait_for_timeout(200); g.screenshot(path='/tmp/n/a3.png'); print('menu',g.evaluate("[...document.querySelectorAll('.xm-hm button')].map(b=>b.textContent)")); g.click('.xm-hm button'); print('đã tô',g.evaluate("[...document.querySelectorAll('mark.xmh')].map(m=>m.textContent)"))
    # kéo chuột thật rồi bấm nút nhỏ
    x,y=g.evaluate(SEL,['.xm-pass','gives off carbon','']); g.evaluate("getSelection().removeAllRanges()"); g.mouse.move(x-40,y); g.mouse.down(); g.mouse.move(x+40,y,steps=5); g.mouse.up(); g.wait_for_timeout(200); print('nút nhỏ',g.evaluate("[...document.querySelectorAll('.xm-hm button')].map(b=>b.textContent)"),'chưa tự tô',g.evaluate("document.querySelectorAll('mark.xmh').length")); g.click('.xm-hm button'); print('sau bấm',g.evaluate("[...document.querySelectorAll('mark.xmh')].map(m=>m.textContent)"))
    x,y=g.evaluate(SEL,['.xm-qs','future size','']); g.mouse.click(x,y,button='right'); g.click('.xm-hm button'); g.evaluate("getSelection().removeAllRanges()")
    g.click('.xm-next'); g.wait_for_timeout(200); g.screenshot(path='/tmp/n/a4.png'); 
    for i in range(3):
        g.evaluate("i=>document.querySelectorAll('.xm-chip')[i].click()",i); g.evaluate(FILL,[K,[2,17]]); 
    g.screenshot(path='/tmp/n/a5.png'); g.evaluate("document.querySelectorAll('.xm-chip')[0].click()"); print('đổi bài vẫn còn tô',g.evaluate("document.querySelectorAll('mark.xmh').length"))
    m=g.query_selector('.xm-pass mark.xmh').bounding_box(); g.mouse.click(m['x']+5,m['y']+5,button='right'); print('menu trên chữ đã tô',g.evaluate("[...document.querySelectorAll('.xm-hm button')].map(b=>b.textContent)")); g.keyboard.press('Shift'); 
    # tải lại trang giữa chừng
    vao(6); print('dở:',g.evaluate("document.querySelector('#w6readhost .xt-s').textContent")); g.evaluate("document.querySelector('#w6readhost .t-exam').click()"); g.wait_for_timeout(600)
    if g.query_selector('.xm-box .go'): g.click('.xm-box .go')
    print('chip',g.evaluate("[...document.querySelectorAll('.xm-chip')].map(b=>b.textContent)")); g.click('.xm-submit'); g.wait_for_timeout(300); 
    if g.query_selector('.xm-box .go'): g.click('.xm-box .go')
    g.wait_for_timeout(500); g.screenshot(path='/tmp/n/a6.png'); print(g.evaluate("document.querySelector('.xm-res').innerText").replace('\n',' | ')[:420])
    g.click('.xm-review'); g.wait_for_timeout(700); g.screenshot(path='/tmp/n/a7.png'); print('review',g.evaluate("[...document.querySelectorAll('.xm-rvi')].slice(0,4).map(x=>x.textContent)"), g.evaluate("document.querySelectorAll('.xm.rv').length")); g.evaluate("document.querySelectorAll('.xm-chip')[1].click()"); g.wait_for_timeout(200); g.screenshot(path='/tmp/n/a8.png'); g.click('.xm-quit'); print('ô sau thi',g.evaluate("[...document.querySelectorAll('#w6readhost .xt-s')].map(x=>x.textContent)"))
    # tuần 5 vẫn tô ngay như cũ
    vao(5); g.evaluate("document.querySelector('#w5readhost .t-exam').click()"); g.wait_for_timeout(600)
    if g.query_selector('.xm-box .go'): g.click('.xm-box .go')
    x,y=g.evaluate(SEL,['.xm-pass','major impact','']); g.evaluate("getSelection().removeAllRanges()"); g.mouse.move(x-30,y); g.mouse.down(); g.mouse.move(x+30,y,steps=4); g.mouse.up(); g.wait_for_timeout(200); print('tuần 5 tô ngay',g.evaluate("[document.querySelectorAll('mark.xmh').length,document.querySelectorAll('.xm-hm').length]"))
    print('lỗi',er); c.close()
    c=b.new_context(viewport={'width':390,'height':780},is_mobile=True,has_touch=True); g=c.new_page(); g.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort()); vao(6); g.evaluate("I8_FU.sel(document.getElementById('sk-w6reading'))"); g.wait_for_timeout(400); g.screenshot(path='/tmp/n/m1.png'); g.evaluate("document.querySelector('#w6readhost .t-exam').click()"); g.wait_for_timeout(500)
    if g.query_selector('.xm-box .go'): g.tap('.xm-box .go')
    g.screenshot(path='/tmp/n/m2.png'); g.evaluate("document.querySelectorAll('.xm-chip')[1].click();document.querySelector('.xm-tog [data-v=q]').click()"); g.wait_for_timeout(200); g.screenshot(path='/tmp/n/m3.png'); b.close()
