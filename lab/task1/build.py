# Writing Task 1 bằng 3D, phòng 20. python3 lab/task1/build.py [thư mục]: sinh js/class3d-task1.js cho web lớp; có thư mục thì dựng thêm trang riêng ở đó (một file: one.py)
import os,sys,re,shutil
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../..')+'/'; D=R+'lab/task1/'; O=sys.argv[1].rstrip('/')+'/' if len(sys.argv)>1 else ''
rd=lambda p:open(p,encoding='utf8').read()
a=rd(R+'lab/3d/src/film/actkit.js').split('\n'); pick=lambda k:next(l for l in a if l.startswith(k))
i=next(n for n,l in enumerate(a) if l.startswith('/* đặt nhân vật theo trạng thái s')); j=next(n for n,l in enumerate(a) if l.startswith('/* ---- rãnh khung hình'))
s=rd(D+'core.js')
for k,v in (('@@ACT@@','\n'.join([pick('const G1='),'const hold=()=>{};']+a[i+1:j])),('@@CSS@@',rd(D+'css.js').rstrip()),('@@CHART@@',rd(D+'chart.js').rstrip()),('@@PROP@@',rd(D+'props.js').rstrip()),('@@LESSON@@',rd(D+'lesson.js').rstrip()),('@@HUB@@',rd(D+'hub.js').rstrip())):
    assert s.count(k)==1,k; s=s.replace(k,v)
g=''.join(rd(D+f)+'\n' for f in ('g-line.js','g-bar.js','g-pie.js','g-process.js','g-table.js','essay.js') if os.path.exists(D+f))
w='/* Sinh ra từ lab/task1/ bằng lab/task1/build.py, đừng sửa thẳng tệp này */\n'+g+s
open(R+'js/class3d-task1.js','w',encoding='utf8').write(w)
if O:
    os.makedirs(O+'js',exist_ok=True); shutil.copy(R+'js/class3d.js',O+'js/class3d.js'); shutil.copy(R+'js/class3d-task1.js',O+'js/class3d-task1.js')
    open(O+'index.html','w',encoding='utf8').write(rd(D+'page.html'))
print('xong',len(w)//1024,'KB')
