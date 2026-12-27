import sys; sys.path.insert(0,'/home/claude/town/t'); from nen import *
with sync_playwright() as p:
    b=launch(p); g=b.new_page(viewport={'width':600,'height':400}); enter(g,'Long'); g.evaluate(FAST)
    g.evaluate("()=>{TT.warp(TT.taxi.g.position.x+2,TT.taxi.g.position.z+1.6);TT.step(.05,false);TT.act()}"); g.keyboard.down('w')
    print(g.evaluate("()=>{const L=[];for(let i=0;i<60;i++){TT.step(.05,false);if(i%5==0){const q=TT.taxi.g;L.push([q.position.x,q.position.z,q.rotation.y,TT.taxi.v,TT.taxi.st].map(x=>+x.toFixed(2)))}}return L}"))
    g.keyboard.down('d'); print(g.evaluate("()=>{const L=[];for(let i=0;i<40;i++){TT.step(.05,false);if(i%5==0){const q=TT.taxi.g;L.push([q.position.x,q.position.z,q.rotation.y,TT.taxi.v,TT.taxi.st].map(x=>+x.toFixed(2)))}}return L}"))
