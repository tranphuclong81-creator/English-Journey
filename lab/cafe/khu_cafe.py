# Dựng js/class3d-cafe.js: lấy phòng cũ (shell.js), phần diễn xuất của rạp phim (actkit.js) ghép vào cafe.js. Chạy từ thư mục gốc.
import re
import os; R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/'
a=open(R+'lab/3d/src/film/actkit.js',encoding='utf8').read().split('\n'); pk=lambda k:next(l for l in a if l.startswith(k))
i=next(n for n,l in enumerate(a) if l.startswith('/* đặt nhân vật theo trạng thái s')); j=next(n for n,l in enumerate(a) if l.startswith('/* ---- rãnh khung hình'))
act='\n'.join([pk('const G1='),'const hold=()=>{};']+a[i+1:j])
s=open(R+'lab/cafe/cafe.js',encoding='utf8').read(); sh=open(R+'lab/cafe/shell.js',encoding='utf8').read().rstrip('\n')
for k,v in (('@@ACT@@',act),('@@SHELL@@',sh)):
    assert s.count(k)==1,k; s=s.replace(k,v)
open(R+'js/class3d-cafe.js','w',encoding='utf8').write(s); print('đã dựng nhà hàng',len(s)//1024,'KB')
