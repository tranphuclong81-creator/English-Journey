# ---------- Ba khu chung một sảnh, Hải đăng, phố nói chuyện, góc Lớp 9 ----------
# Chạy sau pals_patch.py:   python3 lab/3d/src/tracks_patch.py js/class3d.js   (chạy nhiều lần cũng không sao)
import sys

path = sys.argv[1] if len(sys.argv) > 1 else 'js/class3d.js'
s = open(path, encoding='utf8').read()
if 'C3D_BEACON' in s:
    print('đã vá từ trước, không đổi gì'); sys.exit(0)


def R(a, b, n=1):
    global s
    assert s.count(a) == n, ('không khớp', s.count(a), a[:90])
    s = s.replace(a, b)


# 1. phòng mới: 11 Hải đăng, 12 góc riêng của Communication, 13 góc riêng của Lớp 9
R("n:'Phòng của em',t:'Đang về phòng của em…',bg:'#ffe1d6',sun:'#fff1da',q:'home',v:[],at:[0,6.2]}},RMOD=", "n:'Phòng của em',t:'Đang về phòng của em…',bg:'#ffe1d6',sun:'#fff1da',q:'home',v:[],at:[0,6.2]},11:{f:'class3d-beacon.js',g:'C3D_BEACON',n:'Hải đăng',t:'Đang thắp hải đăng…',bg:'#16244f',sun:'#ffd9a8',q:'beacon',v:[],at:[0,6]},12:{f:'class3d-street.js',g:'C3D_STREET',n:'Phố nói chuyện',t:'Đang ra phố…',bg:'#ffd7b0',sun:'#ffe6c4',q:'street',v:[],at:[0,6.6]},13:{f:'class3d-nine.js',g:'C3D_NINE',n:'Góc Lớp 9',t:'Đang mở góc Lớp 9…',bg:'#fff0cf',sun:'#fff1da',q:'nine',v:[],at:[0,6.4]}},RMOD=")

# 2. gửi kèm khu đang học (t: 1 IELTS, 2 Communication, 3 Lớp 9). Ở Hải đăng thì với các bạn em chỉ là đang ở phòng riêng: không ai biết em đang viết gì hay đang ở đâu
R("function state(){const f=FC.state();return{v:1,d:doing(),", "const TKN=['','IELTS','Communication','Lớp 9'],myTk=()=>{const w=A.world;return w&&w.track&&!A.me.owner?{ielts:1,gt:2,g9:3}[w.track()]||1:0};\nfunction state(){const f=FC.state(),hid=rm===11;return{v:1,t:myTk(),d:hid?'':doing(),")
R("p:[r2(me.x),r2(me.z),r2(me.ry)],w:me.walk>.1?1:0,s:seat?seat.i:-1,g:0,r:rm,", "p:hid?[0,0,0]:[r2(me.x),r2(me.z),r2(me.ry)],w:!hid&&me.walk>.1?1:0,s:seat?seat.i:-1,g:0,r:hid?10:rm,")
R("(r=>r===10?99:r)(num(s.r,0,10)|0)", "(r=>r===10?99:r)(num(s.r,0,13)|0)")
R("a.fend=num(s.f,0,1e11);", "a.tk=num(s.t,0,3)|0;a.fend=num(s.f,0,1e11);")
R("if(a.lab!==t+lab){a.lab=t+lab;a.tag.replaceChildren(document.createTextNode(t));", "if(a.lab!==t+lab+a.tk){a.lab=t+lab+a.tk;a.tag.replaceChildren(document.createTextNode(t));if(a.tk&&!a.owner)a.tag.append(el('u','k'+a.tk,TKN[a.tk]));")
R(".tag{position:absolute;", ".tag u{text-decoration:none;display:inline-block;margin-left:6px;border-radius:7px;padding:0 6px;font-size:11px;line-height:17px;color:#2b2440;background:#ffc53d}.tag .k2{background:#ff9dbb}.tag .k3{background:#5fdcab}.tag{position:absolute;")

# 2b. nhân vật ngoài phố có màu tóc riêng (tóc bạc của ông cụ, cô hàng xóm)
R("hc=HAIRC[o.hc||0],shoe=", "hc=o.hcx||HAIRC[o.hc||0],shoe=")

# 2c. khung hội thoại: tên người nói và nút Đóng nằm chung một hàng, câu dài không bị nút che
R("#talk .who{font-size:14px;color:var(--teal);font-weight:800}", "#talk .who{font-size:14px;color:var(--teal);font-weight:800;display:flex;align-items:center;min-height:30px;padding-right:84px}")

# 3. trang ngoài cho đi tới một phòng (đổi khu ở cổng thì về sảnh)
R("return{lite,here:()=>", "return{lite,go:async n=>{for(let i=0;i<100&&(!ready||moving);i++)await new Promise(r=>setTimeout(r,60));return goRoom(n)},here:()=>")

open(path, 'w', encoding='utf8').write(s)
print('đã vá xong', path)
