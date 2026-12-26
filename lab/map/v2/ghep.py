import os; os.chdir(os.path.dirname(os.path.abspath(__file__))); r=lambda f:open(f,encoding='utf8').read()
open('/home/claude/pub/map-mau.html','w',encoding='utf8').write(r('trang.html').replace('/*TOWN*/',r('town.js')).replace('/*VIEW*/',r('view.js')))
