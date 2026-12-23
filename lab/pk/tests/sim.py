# đấu thử nhiều trận ngẫu nhiên không vẽ hình, dò lỗi và kiểm luật
import sys,json; sys.path.insert(0,'/tmp/pk'); from run1 import *
sz=(1280,720) if len(sys.argv)<2 else tuple(int(x) for x in sys.argv[1].split('x')); g=G(sz,min(sz)<500); seen={}
g.pg.evaluate("""()=>{window.play=(o)=>{G.startDuel(o);const r=G.R.render;G.R.render=()=>{};let n=0,lg=[],last='',k=0;const cho=G.choose;while(n<9000){G.OVR.draw(1/20,n/20);n++;const D=G.D;if(D.st!==last){lg.push(D.st);last=D.st}if(D.st==='ask'&&D.pick[0]<0&&D.n!==k){const e=D.clk-D.t0-D.hold,q=o.my[D.n%o.my.length];if(q[0]>=0&&e>q[1]){k=D.n;G.choose(0,q[0]?D.ai:(D.ai+1)%D.op.length)}}if(D.st==='end')break}G.R.render=r;const D=G.D,res={n,st:D.st,hp:D.hp,q:D.n,win:D.win,log:D.log.length,kinds:D.log.map(l=>l.q.k).join(','),ids:D.log.map(l=>l.q.id),h2:G.ui.querySelector('.pke h2').textContent,xp:G.ui.querySelector('.pke .xp').textContent};G.quitDuel();return res}}""")
base=dict(me=dict(look=dict(A2),name='Em'),stake=30,mode='mix'); T=0
for i in range(int(sys.argv[2]) if len(sys.argv)>2 else 14):
    sk=[5,7,9,11,13,14,20,24,27,30,33,36,40,41,44,2,0,1][i%18]; op=dict(look=dict(B2,skin=[8,10,12,15,16,18,19,21,22,23,25,26,28,29,31,34,35,37][i%18]),name='Bạn',ai=dict(acc=[.7,1,0,.5][i%4],a=2,b=6)); me=dict(look=dict(A2,skin=sk),name='Em')
    my=[[[1,1.5],[1,2],[0,2],[1,3]],[[0,1]],[[1,2]],[[-1,0]],[[1,1],[-1,0],[0,3]]][i%5]
    r=g.pg.evaluate("o=>play(o)",dict(base,me=me,op=op,seed=100+i,my=my,mode=['mix','voc','com','g9'][i%4],**{'from':18.5})); T+=1; print(i,sk,r['q'],r['hp'],r['win'],r['h2'],r['xp'],r['kinds'],[e for e in g.err][:3],flush=True); g.err.clear(); assert len(set(r['ids']))==len(r['ids']); assert r['st']=='end'
g.close()
