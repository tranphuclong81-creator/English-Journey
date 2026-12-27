import sys,asyncio,os
from playwright.sync_api import sync_playwright
V=[('a',0,60,95,0,0,0,''),('b',0,4,27,0,1,12,''),('c',-9,1.7,24,-9,1.1,17,''),('d',-42,8,9,-42,1,-3,'clothes'),('e',-42,9,-32,-42,1,-44,'hotel'),('f',42,8,-33,42,1,-43,'police'),('g',0,8,51,0,1,41,'gift'),('h',-42,8,52,-42,1,40,'home'),('i',30,5,64,42,3,40,''),('j',-20,9,-20,0,3,-42,'')]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); g=b.new_page(viewport={'width':1100,'height':620}); g.on('pageerror',lambda e:print('LOI',e)); g.on('console',lambda m:print(m.text) if m.type=='error' else None)
    g.goto('file:///home/claude/town/t/xem.html'); g.wait_for_function('window.ok',timeout=60000)
    for v in V:
        if len(sys.argv)>1 and v[0] not in sys.argv[1]: continue
        print(v[0],g.evaluate('v=>cam(...v)',list(v[1:7])+[v[7]])); g.screenshot(path=f't/x_{v[0]}.jpg',type='jpeg',quality=88)
