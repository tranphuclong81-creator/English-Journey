#!/usr/bin/env python3
# Ghép lab/tet/tet.js vào cuối js/class3d-world.js (web lớp hết chỗ cho tệp mới).   python3 lab/tet/ghep.py
import os
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/'; W=R+'js/class3d-world.js'; M='\n/* ===== ĐẢO TẾT: sửa ở lab/tet/tet.js rồi chạy lab/tet/ghep.py ===== */\n'
s=open(W,encoding='utf8').read().split(M)[0].rstrip()+'\n'; open(W,'w',encoding='utf8').write(s+M+open(R+'lab/tet/tet.js',encoding='utf8').read())
