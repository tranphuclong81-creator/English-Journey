# Đưa skin 65 Ma Vương Nhật Thực vào web.   python3 lab/skin12/patch.py   (chạy lại bao nhiêu lần cũng được)
import os,re
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/'
p=R+'js/class3d.js'; s=open(p,encoding='utf8').read(); b=open(R+'lab/skin12/skin12.js',encoding='utf8').read()
H='/* ================= 65 Ma Vương'; Z='/* hết bộ 65 */\n'; m='/* cỡ công trình: ngoài trời để nguyên'
if H in s: i=s.index(H); s=s[:i]+s[s.index(Z,i)+len(Z):]
assert s.count(m)==1; s=s.replace(m,b+m)
for a,c in[("64:'Xoay nón'},bt:0","64:'Xoay nón',65:'Độn thổ'},bt:0"),("is:s=>s>=60&&s<=64,on:a=>!!a&&!!a.look&&a.look.skin>=60&&a.look.skin<=64,","is:s=>s>=60&&s<=65,on:a=>!!a&&!!a.look&&a.look.skin>=60&&a.look.skin<=65,"),
 ("if(s===62)return;if(gr){m.vy=5;","if(s===62)return;/* độn thổ: vụt 5 mét theo hướng đang nhìn, đi từng đoạn ngắn nên không xuyên tường; nghỉ 1,2 giây */if(s===65){if(gr&&!(m.cd11>0)&&!m.kick&&!(m.shine>0)){m.cd11=1.2;m.gh12=.36;m.kick=[SI(m.ry)*15.6,CO(m.ry)*15.6,.32];event('jump')}return}if(gr){m.vy=5;")]:
    if c in s: continue
    assert s.count(a)==1,(s.count(a),a); s=s.replace(a,c)
open(p,'w',encoding='utf8').write(s)
def ed(f,L):
    x=open(R+f,encoding='utf8').read()
    for a,c,n in L:
        if c in x: continue
        assert x.count(a)==n,(f,x.count(a),a); x=x.replace(a,c)
    open(R+f,'w',encoding='utf8').write(x)
ed('js/daily-tasks.js',[(", 64, 'sh']];",", 64, 'sh'],\n    [3000, 'Ma Vương Nhật Thực', 'Mũ sừng, mắt lửa, lưỡi hái trăng khuyết, đàn quạ bay quanh. Bấm Space: độn thổ, tan thành khói rồi vụt tới trước. Bấm Q: Đêm Vĩnh Hằng', 65, 'pd']];",1),
 ("var GROUPS = [['sh',","var GROUPS = [['pd', '🌑 Phe Phản Diện', 'Bộ dành cho vai trùm cuối, có kĩ năng độn thổ', [65]], ['sh',",1),("s <= 64","s <= 65",2),("8 tới 64 bộ mua","8 tới 65 bộ mua",1),("v > 64 ?","v > 65 ?",1),("o <= 64 &&","o <= 65 &&",1)])
ed('js/room-desks.js',[("Math.min(64,","Math.min(65,",3)]); ed('js/room3d-bridge.js',[("id > 64 ? 0","id > 65 ? 0",1),("65 trang phục","66 trang phục",1)])
print('xong')
