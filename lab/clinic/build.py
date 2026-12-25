# Dựng js/class3d-clinic.js (clinic.js + shell.js + phần diễn xuất của rạp phim) và js/clinic-talk.js (talk.py + mốc giọng). Chạy: python3 lab/clinic/build.py [marks.json]
import json,os,sys
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../..')+'/'; sys.path.insert(0,R+'lab/clinic'); import talk as t
a=open(R+'lab/3d/src/film/actkit.js',encoding='utf8').read().split('\n'); pick=lambda k:next(l for l in a if l.startswith(k))
i=next(n for n,l in enumerate(a) if l.startswith('/* đặt nhân vật theo trạng thái s')); j=next(n for n,l in enumerate(a) if l.startswith('/* ---- rãnh khung hình'))
s=open(R+'lab/clinic/clinic.js',encoding='utf8').read()
for k,v in (('@@SHELL@@',open(R+'lab/clinic/shell.js',encoding='utf8').read().rstrip()),('@@ACT@@','\n'.join([pick('const G1='),'const hold=()=>{};']+a[i+1:j]))): assert s.count(k)==1; s=s.replace(k,v)
open(R+'js/class3d-clinic.js','w',encoding='utf8').write(s)
mk=sys.argv[1] if len(sys.argv)>1 else ''; f=R+'lab/clinic/marks.json'
if mk: open(f,'w').write(open(mk).read())
M=json.load(open(f)) if os.path.exists(f) else {}
D=dict(Q=t.Q,ILL=t.ILL,ADV=t.ADV,EX=t.EX,P=t.P,IN=t.IN,WHAT=t.WHAT,BYE=t.BYE,B=t.B,BELL=t.BELL,m=M)
open(R+'js/clinic-talk.js','w',encoding='utf8').write('/* Lời thoại Phòng khám, mức A2 (dựng từ lab/clinic/talk.py bằng build.py, không sửa tay). m: mốc giờ từng câu trong audio/clinic/<người>.mp3. */\nwindow.C3D_CLINICT='+json.dumps(D,ensure_ascii=False,separators=(',',':'))+';\n')
print('xong',os.path.getsize(R+'js/class3d-clinic.js')//1024,'KB,',os.path.getsize(R+'js/clinic-talk.js')//1024,'KB, giọng của',list(M))
