from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':430,'height':900})
    pg.goto('file:///home/claude/wx/index.html?rain'); pg.click('[data-k=go]'); pg.wait_for_timeout(300)
    print(pg.evaluate("""()=>{var s=document.querySelector('[data-k=stage]');var r=s.getBoundingClientRect();var f=document.querySelector('.frm').getBoundingClientRect();return [r.width,r.height,f.width,document.documentElement.scrollWidth,s.getAttribute('viewBox')]}"""))
    pg.screenshot(path='dbg.png',full_page=True)
    b.close()
