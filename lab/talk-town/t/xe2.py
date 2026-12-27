import sys; sys.path.insert(0,'/home/claude/town/t'); from nen import *
with sync_playwright() as p:
    b=launch(p); g=b.new_page(viewport={'width':600,'height':400}); enter(g,'Long'); g.evaluate(FAST)
    print(g.evaluate("""()=>{TT.enter(TT.taxi);const R=[-63,-21,21,63];let worst=[],q=TT.taxi.g;for(let n=0;n<60;n++){const h=n%4*Math.PI/2,r=R[n%4],a=(n*17%110)-55;q.position.set(n%2?a:r,0,n%2?r:a);q.rotation.y=h;TT.car.v=12;let m=0,s0=[q.position.x,q.position.z];for(let i=0;i<100;i++){dispatchEvent(new KeyboardEvent('keydown',{code:i%30<20?'KeyW':'KeyD'}));const x=q.position.x,z=q.position.z;TT.step(.05,false);m=Math.max(m,Math.hypot(q.position.x-x,q.position.z-z))}worst.push(+m.toFixed(2))}return worst}"""))
