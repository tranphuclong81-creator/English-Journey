#!/usr/bin/env python3
# gộp lab/skin13/?-*.js thành js/class3d-hero.js
import glob,os
d=os.path.dirname(os.path.abspath(__file__));o=os.path.join(d,'../../js/class3d-hero.js')
s=''.join(open(f,encoding='utf8').read() for f in sorted(glob.glob(os.path.join(d,'[a-z]-*.js'))))
open(o,'w',encoding='utf8').write(s);print(len(s.encode()),'byte')
