# Vá js/class3d.js (sau clock_patch.py): mở Xưởng phim (f01..f06, studio) và phim ở phòng chiếu.
import sys
f=sys.argv[1];s=open(f,encoding='utf8').read()
if 'f:3,s:3' in s: sys.exit('đã vá rồi')
a="const n={D:3,B:3}[id[0]]";assert s.count(a)==1
open(f,'w',encoding='utf8').write(s.replace(a,"const n={D:3,B:3,f:3,s:3,'@':3}[id[0]]"))
