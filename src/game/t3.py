from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':420,'height':900},device_scale_factor=2)
    pg.goto('file:///home/claude/game/index.html'); pg.click('#btnGo')
    pg.evaluate("document.querySelectorAll('.dot')[5].click()"); pg.wait_for_timeout(300)
    pg.evaluate("var s=document.querySelector('#ctl input');s.value=600;s.dispatchEvent(new Event('input'))")
    pg.locator('#stage').screenshot(path='k0.png')
    pg.click('#ctl button'); pg.wait_for_timeout(1500); pg.locator('#stage').screenshot(path='k1.png')
    pg.wait_for_timeout(3600); pg.locator('#stage').screenshot(path='k2.png')
    b.close()
from PIL import Image
ims=[Image.open(f'k{i}.png') for i in range(3)];w,h=ims[0].size
m=Image.new('RGB',(w,h*3))
for i,im in enumerate(ims):m.paste(im,(0,i*h))
m.resize((w//2*1,h*3//2)).save('km.png')
