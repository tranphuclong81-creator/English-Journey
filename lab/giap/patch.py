# Đưa 12 con giáp vào web.   python3 lab/giap/patch.py   (chạy lại bao nhiêu lần cũng được)
import os,glob
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/'
p=R+'js/class3d.js'; s=open(p,encoding='utf8').read(); b=''.join(open(f,encoding='utf8').read() for f in sorted(glob.glob(R+'lab/giap/src/[0-9]*.js')))
H='/* ================= 12 con giáp (Tết Mậu Thân 2028)'; Z='/* hết 12 con giáp */\n'; m='/* cỡ công trình: ngoài trời để nguyên'
if H in s: i=s.index(H); s=s[:i]+s[s.index(Z,i)+len(Z):]
assert s.count(m)==1; assert b.startswith(H); s=s.replace(m,b+Z+m)
D=open(R+'lab/giap/src/di.js',encoding='utf8').read(); D0='/* ---------------- 12 con giáp: mỗi con một cách di chuyển'; D1='/* hết cách di chuyển con giáp */\n'; dm='/* hết bộ 60..64 */'
if D0 in s: i=s.index(D0); s=s[:i]+s[s.index(D1,i)+len(D1):]
assert s.count(dm)==1; s=s.replace(dm,D+D1+dm)
for a,c in [
 ("function fxRun(dt){for(","function fxRun(dt){SIG.GP.run(dt);for("),
 ("a.joyT=SD;skillName(a);const id=a.look.skin;","a.joyT=SD;if(SIG.GP.ten(a))skillName(a);SIG.GP.chieu(a);const id=a.look.skin;"),
 ("function shine(){if(me.ko||me.hn||me.shine>0)return;doShine(me)","function shine(){if(me.ko||me.hn||me.shine>0)return;SIG.GP.quay(me);doShine(me)"),
 ("return(t,dt,k)=>{E.d=Math.hypot(a.x-cam.position.x,a.z-cam.position.z);if(a!==me&&!(a.shine>0)){","return(t,dt,k)=>{E.d=Math.hypot(a.x-cam.position.x,a.z-cam.position.z);if(SIG.GP.nhieu(E,L9)){F.g.visible=false;return}if(a!==me&&!(a.shine>0)){"),
 ("const lodBusy=a=>a.ko||a.hn||a.ck||a.shine>0||","const lodBusy=a=>a.ko||a.hn||a.ck||a.shine>0&&!a.gpx||"),
 # ảnh nhỏ: chờ tải xong bộ áo rồi chụp lại
 ("function thumb(o,c2){const c=chibi","function thumb(o,c2){const gw=SIG.GP&&SIG.GP.cho(o.skin);if(gw)gw.then(()=>thumb(o,c2)).catch(()=>0);const c=chibi"),
]:
    if c in s: continue
    assert s.count(a)==1,(s.count(a),a); s=s.replace(a,c)
open(p,'w',encoding='utf8').write(s); print('xong',len(b)//1024,'KB')
