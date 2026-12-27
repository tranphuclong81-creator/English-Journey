import json,os
from playwright.sync_api import sync_playwright
URL='file:///home/claude/town/out/Talk%20Town.html'
FAKE='''window.webkitSpeechRecognition=window.SpeechRecognition=class{start(){this.live=1;window.SRS=this;setTimeout(()=>this.onstart&&this.onstart(),10)}abort(){if(!this.live)return;this.live=0;setTimeout(()=>this.onend&&this.onend(),5)}stop(){this.abort()}};window.SRN=0;
window.HEAR=(t,fin=true)=>{const r=[{transcript:t}];r.isFinal=fin;const L=[];L[window.SRN]=r;L.length=window.SRN+1;SRS.onresult({resultIndex:window.SRN,results:L});if(fin)window.SRN++};'''
FAST='''()=>{TT.hold=true;const V=TT.voice,o=V.say.bind(V);window.NOVOICE=[];V.say=(k,t)=>{const s=t.replace(/[’]/g,"'").replace(/…/g,'').replace(/\\?+$/,'?').trim();if(!V.b[k+'|'+s])NOVOICE.push(k+'|'+s);V.line=s;V.on=true;return new Promise(r=>setTimeout(()=>{V.on=false;V.end=performance.now();r()},25))}}'''
def launch(p,**k): return p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','--autoplay-policy=no-user-gesture-required','--disable-features=WebRtcHideLocalIpsWithMdns'],**k)
def enter(g,name='Nam',code='',seen=True,url=URL):
    g.on('pageerror',lambda e:print('LOI',name,str(e)[:400])); g.on('console',lambda m:print('CON',m.text[:300]) if m.type=='error' and 'WebSocket' not in m.text and 'ERR_' not in m.text else None)
    g.add_init_script(FAKE); 
    if seen: g.add_init_script("try{localStorage.setItem('tt_seen','1')}catch(e){}")
    g.goto(url); g.wait_for_function('window.TT&&TT.ready&&document.querySelector("#start")',timeout=90000)
    g.fill('#start input >> nth=0',name)
    if code: g.fill('#start input >> nth=1',code)
    g.evaluate("[...document.querySelectorAll('#start .b')].pop().click()"); g.wait_for_function('TT.started'); g.add_script_tag(path='/home/claude/town/t/bot.js')
