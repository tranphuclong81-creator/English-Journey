import sys; sys.path.insert(0,'/tmp/pk'); from run1 import *
W,HH=[int(x) for x in (sys.argv[1] if len(sys.argv)>1 else '1280x720').split('x')]; tag=sys.argv[2] if len(sys.argv)>2 else ''
g=G((W,HH),min(W,HH)<500); g.start(**{'from':14.4}); g.fast(.9); g.shot(f'/tmp/pk/u{tag}0.jpg'); g.fast(1.5); g.shot(f'/tmp/pk/u{tag}1.jpg'); g.fast(1.4); g.shot(f'/tmp/pk/u{tag}2.jpg'); g.fast(2.6); g.shot(f'/tmp/pk/u{tag}3.jpg'); g.fast(1.6); g.shot(f'/tmp/pk/u{tag}4.jpg')
g.pg.evaluate("()=>G.choose(0,G.D.ai)"); g.fast(.3); g.shot(f'/tmp/pk/u{tag}5.jpg'); print(g.pg.evaluate("()=>[G.D.aiT,G.D.aiP===G.D.ai]")); 
for i in range(80):
    g.fast(.2)
    if g.pg.evaluate("()=>G.D.st")=='show': break
g.fast(.5); g.shot(f'/tmp/pk/u{tag}6.jpg'); g.fast(.95); g.shot(f'/tmp/pk/u{tag}7.jpg'); g.fast(.35); g.shot(f'/tmp/pk/u{tag}8.jpg'); g.fast(2.6); g.shot(f'/tmp/pk/u{tag}9.jpg'); g.close()
import subprocess; subprocess.run(['python3','/tmp/pk/sheet.py',f'/tmp/pk/s3{tag}.jpg','3' if W>HH else '5','620' if W>HH else '390',*[f'/tmp/pk/u{tag}{i}.jpg' for i in range(10)]])
