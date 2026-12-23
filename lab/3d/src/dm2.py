import re,sys
s=open('/tmp/p3d/dm.py',encoding='utf8').read(); i=s.index("    pg.evaluate(\"I8_KHOQ.open('day')\")")
s=s[:i]+"""    q=lambda: pg.evaluate("[...document.querySelectorAll('.kho-ov,.kq-ov')].map(x=>x.className+':'+(x.hidden?'đóng':'mở')).join(' ')")
    pg.evaluate("I8_KHOQ.open('day')"); pg.wait_for_timeout(500); pg.keyboard.press('Escape'); pg.wait_for_timeout(400); print('Esc bảng:',q())
    pg.evaluate("__ev('GPR')[0].k"); x0=pg.evaluate("[__c.dbg.me.x,__c.dbg.me.z]"); pg.evaluate("__ev(\\"A.play.go('N')\\")"); pg.wait_for_timeout(1500); print('buồng điện thoại:',q()); pg.click('.kho-ov input'); pg.keyboard.type('Amelia wasd e',delay=40); pg.wait_for_timeout(500); print('gõ chữ:',pg.evaluate("document.querySelector('.kho-ov input').value"),'nhân vật dịch',pg.evaluate("([a,b])=>Math.hypot(__c.dbg.me.x-a,__c.dbg.me.z-b).toFixed(2)",x0)); S('p')
    pg.evaluate("I8_KHO.close()"); pg.wait_for_timeout(400); print('đóng:',q()); pg.evaluate("__ev(\\"A.play.go('B')\\")"); pg.wait_for_function("()=>__ev('wrap').querySelector('.rbt')",timeout=60000); pg.wait_for_timeout(800); print('nhà búp bê → phòng',pg.evaluate("__c.dbg.FD.dbg.RB.I.id")); pg.evaluate("()=>__ev('wrap').querySelector('.fmt button').click()"); pg.wait_for_function("()=>__c.dbg.rm===0",timeout=30000); print('về lớp, lỗi',er[:5],nf[:5]); b.close()
"""
open('/tmp/p3d/dm2_.py','w',encoding='utf8').write(s)
