# một trận theo kịch bản tới lúc hạ gục: python3 u2.py 1280x720 tag skinA skinB
import sys; sys.path.insert(0,'/tmp/pk'); from run1 import *; import subprocess
W,HH=[int(x) for x in (sys.argv[1] if len(sys.argv)>1 else '1280x720').split('x')]; tag=sys.argv[2] if len(sys.argv)>2 else 'k'; a=dict(A2); b=dict(B2)
if len(sys.argv)>4: a['skin']=int(sys.argv[3]); b['skin']=int(sys.argv[4])
g=G((W,HH),min(W,HH)<500); n=[0]; F=[]
def S(): p=f'/tmp/pk/k{tag}{n[0]}.jpg'; g.shot(p); F.append(p); n[0]+=1
# plan: [em đúng?, giây, bạn đúng?, giây]
g.start(**{'from':18.0},me=dict(look=a,name='Minh Anh'),op=dict(look=b,name='Bảo Khang'),auto=1,hp=70,tot=6,plan=[[1,1.5,0,2.2],[1,1.2,0,2],[1,1,1,2.6],[0,2,1,1.6],[1,1.2,0,2.5],[1,1.0,0,2]],fix=['m_vivid','l3','g_astronomical','r_3','s_thrive','sp_3'])
def until(st,mx=30):
    for i in range(int(mx/.15)):
        g.fast(.15)
        if g.pg.evaluate("()=>G.D.st")==st: return
until('ask'); g.fast(.8); S(); until('show'); g.fast(.4); S(); g.fast(1.3); S(); g.fast(.42); S(); until('ask'); g.fast(1.2); S(); until('show'); g.fast(1.0); until('ask'); g.fast(.9); S(); until('show'); g.fast(1.3); S(); g.fast(.7); S(); g.fast(1.0); S(); until('ask'); g.fast(1.0); S(); until('show'); g.fast(.6); S(); until('ask'); g.fast(.8); S()
until('fin',40); g.fast(.5); S(); g.fast(2.0); S(); until('end'); g.fast(1.2); S(); print(g.pg.evaluate("()=>[G.D.hp,G.AU.cap.length]")); g.close()
subprocess.run(['python3','/tmp/pk/sheet.py',f'/tmp/pk/s4{tag}.jpg','3' if W>HH else '6','620' if W>HH else '320',*F])
