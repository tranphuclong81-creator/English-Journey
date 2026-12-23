# ---------- Nối "Phòng Writing" (js/class3d-writing.js) vào phòng học 3D ----------
# js/class3d.js là tệp do gen.py dựng ra. Mỗi lần dựng lại, chạy tệp này ngay sau đó:
#     python3 lab/3d/src/writing_patch.py js/class3d.js
# Chạy nhiều lần cũng không sao: đã vá rồi thì tệp giữ nguyên.
# Bản vá chỉ thêm phòng số 4 cạnh phòng Food, Cửa hàng và Rạp phim. Nội dung các phòng đó không đổi.
import sys

path = sys.argv[1] if len(sys.argv) > 1 else 'js/class3d.js'
s = open(path, encoding='utf8').read()
if 'C3D_WRITE' in s:
    print('đã vá từ trước, không đổi gì')
    sys.exit(0)


def R(a, b, n=1):
    global s
    assert s.count(a) == n, ('không khớp', s.count(a), a[:90])
    s = s.replace(a, b)


# 1. thêm cửa thứ tư, chia đều bốn cửa trên cùng bức tường
R("DOORS=[{x:-4.6,n:'Rạp phim'", "DOORS=[{x:-5.2,n:'Rạp phim'")
R("{x:-1.6,n:'Phòng Food',", "{x:-2.65,n:'Phòng Food',")
R("{x:1.4,n:'Cửa hàng',v:'Pets & outfits',c:'#7cc6f2',go:2}]", "{x:-.1,n:'Cửa hàng',v:'Pets & outfits',c:'#7cc6f2',go:2},{x:2.45,n:'Phòng Writing',v:'Writing',c:'#8fd6a8',go:4}]")
R("c.font='800 62px \"Baloo 2\"';c.fillText(d.n,w/2,150)", "c.font='800 '+(d.n.length>11?52:62)+'px \"Baloo 2\"';c.fillText(d.n,w/2,150)")
# mũi tên nhiệm vụ "Ghé phòng Food" chỉ đúng cửa Food ở chỗ mới
R("goalK==='food')p={x:-1.6,z:ZB-.8}", "goalK==='food')p={x:DOORS[1].x,z:ZB-.8}")

# 2. bạn cùng lớp thấy đúng ai đang ở phòng nào: số phòng gửi đi phải nhận được tới 4
assert s.count('num(s.r,0,4)|0') == 1, 'giới hạn số phòng đã đổi, xem lại'

# 3. phòng Writing tự giữ bàn phím, tự cắt cảnh, tự cho hiện nhân vật, tự cất thú cưng, tự nghỉ vẽ khi em đang gõ bài
R("const kd=e=>{if(!shown||", "const kd=e=>{if(!shown||rm&&FD&&FD.own||")
R("  if(rm&&FD&&FD.view(gp,gt,port)){}else if(", "  const fv=rm&&FD&&FD.view(gp,gt,port);if(fv===2)snap=true;if(fv){}else if(")
R("&&!(FD&&FD.focus);const wo=", "&&!(FD&&FD.focus&&!FD.show);const wo=")
R("&&!(AQ&&AQ.cover())&&!(rm&&FD&&FD.draw&&", "&&!(AQ&&AQ.cover())&&!(rm&&FD&&FD.still)&&!(rm&&FD&&FD.draw&&")
R("m.root.visible=a.c.root.visible||a===me&&!(FD&&FD.focus);", "m.root.visible=!(rm&&FD&&FD.nopet)&&(a.c.root.visible||a===me&&!(FD&&FD.focus));")

# 4. bảng phòng: thêm phòng 4 và vài món đồ nghề nó cần (máy vẽ, máy quay, đèn)
R("q:'film',v:[],at:[0,6.3]}}", "q:'film',v:[],at:[0,6.3]},4:{f:'class3d-writing.js',g:'C3D_WRITE',n:'Phòng Writing',t:'Đang mở vòi sen…',bg:'#bfe9f5',sun:'#fff1d8',q:'write',v:[],at:[.2,5.6]}}")
R("const roomKit=()=>({R,", "const roomKit=()=>({R,lens:cam,sun,cut(){snap=true},get orbit(){return[yaw,pitch,dist]},")
R("    if(f&&!f.warm){f.warm=true;", "    if(f&&f.enter)f.enter();\n    if(f&&!f.warm){f.warm=true;")

# 5. menu "Thêm": thêm lối sang Phòng Writing
R("const G=[0,3,2,1].map(", "const G=[0,4,3,2,1].map(")

# 6. giọng đọc: phòng Writing góp thêm bản thu riêng vào bảng tra. Câu nào chưa thu (only) thì im lặng, không đọc bằng giọng máy
R("const vfind=(t,r)=>{", "const vadd=o=>{const n=VOX.p.length;VOX.p.push(...o.p);for(const k in o.k)VOX.k[k]=[o.k[k][0]+n,...o.k[k].slice(1)]};\nconst vfind=(t,r)=>{")
R("if(!v){hush();vtts(t,GIRL[o.r]);return}", "if(!v){hush();if(!o.only)vtts(t,GIRL[o.r]);return}")
R("if(o.end)o.end();vtts(o.t,GIRL[o.r])}}", "if(o.end)o.end();if(!o.only)vtts(o.t,GIRL[o.r])}}")
R("const roomKit=()=>({R,", "const roomKit=()=>({vadd,vhas:(t,r)=>{const v=vfind(t,r||'n');return v?v[3]:0},R,")

open(path, 'w', encoding='utf8').write(s)
print('đã vá xong', path)
