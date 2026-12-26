exec(open('/tmp/gate/hai.py').read())
ready(a.pg); ready(p2); p2.wait_for_timeout(3000)
TX="()=>{const h=document.getElementById('cnHost');const r=h&&h.shadowRoot.querySelector('.r');return [I8_CHUONG.on,r?r.className+': '+r.innerText.replace(/\\n+/g,' / ').slice(0,170):null,[...document.querySelectorAll('[role=status]')].filter(e=>e.offsetParent!==null||e.getBoundingClientRect().width).map(e=>e.innerText.slice(0,60))]}"
def ui(p,s):
    # bấm trong khung 3D theo chữ
    return p.evaluate("""s=>{const R=document.getElementById('c3dHost').shadowRoot,b=[...R.querySelectorAll('button')].filter(b=>b.getBoundingClientRect().width).find(b=>(b.getAttribute('aria-label')||b.textContent).includes(s));if(!b)return 'không có nút '+s;b.click();return 'ok'}""",s)
def cn(p,s): return p.evaluate("""s=>{const R=document.getElementById('cnHost');if(!R)return 'không mở';const b=[...R.shadowRoot.querySelectorAll('button')].find(b=>b.textContent.includes(s));if(!b)return 'không có '+s;if(b.disabled)return 'nút tắt '+s;b.click();return 'ok'}""",s)
def bar(p): return p.evaluate("()=>{const b=[...document.querySelectorAll('button')].find(b=>b.textContent==='Vào chơi');if(!b)return 'không có lời mời';b.click();return 'ok'}")
def show(t): p2.wait_for_timeout(1800); print('--',t,'\n   Thầy',a.pg.evaluate(TX),'\n   HS  ',p2.evaluate(TX),er[-2:],a.er[-2:],flush=True)
print(ui(a.pg,'Bản đồ')); a.pg.wait_for_timeout(500); print(ui(a.pg,'Đấu trường Chuông Vàng')); a.pg.wait_for_timeout(2500); show('Thầy mở')
print(bar(p2)); show('HS vào'); print(cn(a.pg,'Bắt đầu')); show('bắt đầu'); a.pg.wait_for_timeout(9000); show('câu 1')
print(cn(a.pg,'Thoát')); a.pg.wait_for_timeout(300); print(cn(a.pg,'Bấm lần nữa')); show('Thầy thoát')
print(cn(p2,'Thoát')); show('HS thoát')
print(ui(p2,'Bản đồ')); p2.wait_for_timeout(500); print(ui(p2,'Đấu trường Chuông Vàng')); show('HS tự vào trước Thầy')
print(ui(a.pg,'Bản đồ')); a.pg.wait_for_timeout(500); print(ui(a.pg,'Đấu trường Chuông Vàng')); a.pg.wait_for_timeout(1500); show('Thầy mở lần 2')
a.pg.reload(); ready(a.pg); show('Thầy tải lại trang'); print(ui(a.pg,'Bản đồ')); a.pg.wait_for_timeout(500); print(ui(a.pg,'Đấu trường Chuông Vàng')); a.pg.wait_for_timeout(1500); show('Thầy mở lần 3')
print(cn(a.pg,'Bắt đầu')); show('bắt đầu')
a.close()
