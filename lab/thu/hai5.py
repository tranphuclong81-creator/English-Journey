exec(open('/tmp/gate/hai3.py').read().split("print(ui(a.pg,'Bản đồ'))")[0])
LK="()=>__ev('[look.skin,(me.y).toFixed(2),$(\"aJ\").offsetParent?1:0,$(\"aJ\").textContent,$(\"bay\").offsetParent?1:0].join()')"; HL="()=>{const p=__ev('[...peers.values()][0]');return [p.look.skin,p.y.toFixed(2),p.owner]}"
print('đầu',a.pg.evaluate(LK),p2.evaluate(HL))
a.pg.evaluate("()=>{__ev(\"$('bLook').click()\")}"); a.pg.wait_for_timeout(1500); print('tủ',a.pg.evaluate("()=>{const g=[...__ev(\"$('wb')\").querySelectorAll('.grid:not(.fg) button')];const o=[g.length,g[0].textContent];g.find(b=>b.dataset.id==='61').click();return o}"))
a.pg.evaluate("()=>{__ev(\"$('wx').click()\")}"); p2.wait_for_timeout(2000); print('61',a.pg.evaluate(LK),p2.evaluate(HL)); a.pg.evaluate("()=>{__ev('jump()')}"); p2.wait_for_timeout(450); print('nhảy',a.pg.evaluate(LK),p2.evaluate(HL)); p2.wait_for_timeout(2500)
a.pg.evaluate("()=>{I8_OUTFIT.setOwn(63)}"); p2.wait_for_timeout(1800); print('mua ở cửa hàng 63',a.pg.evaluate(LK),p2.evaluate(HL)); a.pg.evaluate("()=>{window.dispatchEvent(new Event('i8:outfit'))}"); p2.wait_for_timeout(500); print('sau sự kiện',a.pg.evaluate(LK))
a.pg.evaluate("()=>{__ev('setLook')({skin:20})}"); p2.wait_for_timeout(1500); a.pg.evaluate("()=>{__ev('key').Space=1}"); p2.wait_for_timeout(1500); print('20 bay',a.pg.evaluate(LK),p2.evaluate(HL)); a.pg.evaluate("()=>{__ev('key').Space=0;__ev('setLook')({skin:90})}"); p2.wait_for_timeout(1800); print('về 90',a.pg.evaluate(LK),p2.evaluate(HL)); a.pg.evaluate("()=>{__ev('setLook')({skin:64})}"); a.pg.evaluate("()=>{__ev('key').KeyC=1}"); p2.wait_for_timeout(1500)
a.pg.reload(); ready(a.pg); p2.wait_for_timeout(2500); print('tải lại (phải 64)',a.pg.evaluate(LK),p2.evaluate(HL))
# chiêu khi học sinh ở thẻ khác
p2.evaluate("()=>{__ev('(me.x=2,me.z=9)')}"); a.pg.evaluate("()=>{__ev('(me.x=0,me.z=9)')}"); p2.wait_for_timeout(2000)
p2.evaluate("()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'))}"); p2.wait_for_timeout(600)
print('ra chiêu',a.pg.evaluate("()=>__ev('KO').sk.cast(5)")); p2.wait_for_timeout(6000); print('đang ẩn',p2.evaluate("()=>__ev('me.ck?me.ck.k:null')"))
p2.evaluate("()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>false});document.dispatchEvent(new Event('visibilitychange'))}"); p2.wait_for_timeout(2000); print('quay lại',p2.evaluate("()=>__ev('[me.ck&&me.ck.k,me.c.root.scale.y.toFixed(2)].join()')"))
# chuông vàng
print(ui(a.pg,'Bản đồ')); a.pg.wait_for_timeout(500); print(ui(a.pg,'Đấu trường Chuông Vàng')); a.pg.wait_for_timeout(2500); show('Thầy mở')
p2.screenshot(path='/tmp/qs/cv0.jpg',type='jpeg'); print(bar(p2)); show('HS vào'); a.shot('/tmp/qs/cv1.jpg'); print(cn(a.pg,'Bắt đầu')); a.pg.wait_for_timeout(8500); show('câu 1'); a.shot('/tmp/qs/cv2.jpg'); p2.screenshot(path='/tmp/qs/cv3.jpg',type='jpeg')
print(cn(a.pg,'Thoát')); a.pg.wait_for_timeout(300); print(cn(a.pg,'Bấm lần nữa')); print(cn(p2,'Thoát')); show('thoát'); p2.wait_for_timeout(1500); a.shot('/tmp/qs/cv4.jpg'); print(er,a.errs()); a.close()
