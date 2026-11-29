from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':420,'height':900})
    pg.goto('file:///home/claude/game/index.html'); pg.click('#btnGo'); pg.wait_for_timeout(400)
    pg.screenshot(path='p0.png')
    for i in range(3): pg.click('#ctl button'); pg.wait_for_timeout(2900)
    pg.wait_for_timeout(500); pg.screenshot(path='p1.png')
    b.close()
from PIL import Image
a=Image.open('p0.png');c=Image.open('p1.png');m=Image.new('RGB',(840,900));m.paste(a,(0,0));m.paste(c,(420,0));m.save('pm.png')
