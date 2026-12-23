from sculpt import *
import inspect
REG={}
def pet(id,name):
    def d(fn): REG[id]=(name,fn); return fn
    return d
class Head:
    """toạ độ đầu: đơn vị H, gốc c"""
    def __init__(s,a,c,H,part='head',tilt=0): s.a=a; s.c=np.array(c,float); s.H=H; s.pt=part; ct,st=np.cos(tilt),np.sin(tilt); s.R=np.array([[1,0,0],[0,ct,-st],[0,st,ct]]); s.tilt=tilt
    def __call__(s,x,y,z): return tuple(s.c+s.R@(np.array([x,y,z],float)*s.H))
    def P(s,L): return [s(*q) for q in L]
    def loc(s,p): return ((p-s.c.astype(np.float32))@s.R.astype(np.float32))/s.H
    def dirv(s,v): return s.R@np.array(v,float)
    def ell(s,c,r,rot=(0,0,0),f=None,**q): (f or s.a.b).ell(s(*c),np.array(r if hasattr(r,'__len__') else (r,)*3)*s.H,(rot[0]+s.tilt,rot[1],rot[2]) if s.tilt else rot,part=s.a.bi(s.pt),**{**q,'k':q.get('k',.2)*s.H,**({'kc':q['kc']*s.H} if 'kc' in q else {})}); return s
    def cone(s,a,b,ra,rb=None,f=None,flat=None,**q): (f or s.a.b).cone(s(*a),s(*b),ra*s.H,(ra if rb is None else rb)*s.H,flat=None if flat is None else (s.dirv(flat[0]),flat[1]),part=s.a.bi(s.pt),**{**q,'k':q.get('k',.2)*s.H,**({'kc':q['kc']*s.H} if 'kc' in q else {})}); return s
    def tube(s,pts,rad,n=8,f=None,**q): (f or s.a.b).tube(s.P(pts),np.array(rad)*s.H,n=n,part=s.a.bi(s.pt),**{**q,'k':q.get('k',.15)*s.H,**({'kc':q['kc']*s.H} if 'kc' in q else {})}); return s
    def eye(s,c,r,look,**q): s.a.eye(s(*c),r*s.H,s.dirv(look),part=s.pt,**{**q,'k':q.get('k',.03)*s.H,'lidk':q.get('lidk',.12)*s.H}); return s
    def snap(s,L): return s.a.b.snap(np.array(s.P(L)),6)
    def sweep(s,pts,rad,tile,mir=True,g=1,seg=6,**q): s.a.sweep(s.P(pts),np.array(rad)*s.H,s.a.bi(s.pt),tile,g=g,seg=seg,mir=mir,**q); return s
    def whisk(s,tile,rows,r=.011): 
        for q in rows: s.sweep(q,(r,r*.7,r*.15),tile,seg=3,n=6)
        return s
def bodyflow(nose=None,parts_leg=(),head=None,tail=None):
    def f(a,p,n,w):
        d=np.array([0,-.3,-1.],np.float32)*np.ones_like(p)
        for i,b in enumerate(a.bones):
            m=w[:,i:i+1]
            if b['n'][0] in 'FB' and b['n'][1:] in ('L','R','2L','2R'): d=d*(1-m)+np.array([0,-1,-.12],np.float32)*m
            if b['n'].startswith('tail') and tail is not None: d=d*(1-m)+np.array(tail,np.float32)*m
        if head is not None:
            i=a.bi('head'); m=w[:,i:i+1]; v=p-np.array(head,np.float32); v/=np.linalg.norm(v,axis=1)[:,None]+1e-6; d=d*(1-m)+v*m
        return d
    return f
def stripes(x,duty=.5,soft=.25): s=np.sin(2*np.pi*x)*.5+.5; return sm(1-duty-soft*.5,1-duty+soft*.5,s)
def paws(a,b,x,z,r,col,pt,sided=1,toes=4,w=.034,k=.012):
    """bàn chân có ngón"""
    b.ell((x,r*.92,z),(w,r*.95,w*1.35),mir=1,sided=sided,part=pt,col=col,k=.02)
    for i in range(toes): t=(i-(toes-1)/2)/(toes/2); b.ell((x+t*w*.82,r*.72,z+w*(1.18-.3*t*t)),(w*.34,r*.7,w*.5),mir=1,sided=sided,part=pt,col=col,k=k)
def ground(a,k=.004): a.b.box((0,-.12,0),(2,.12,3),.001,op=1,k=k)
def qlegs(a,col,paw,f,b_,w=.034,hoof=False,kwU=.11,kwL=.055,shoulder=None,haunch=None,pr=.03,toes=4):
    """bốn chân kiểu chó mèo. f=(x,[vai],[khuỷu],[cổ chân],(r1,r2,r3)); b_=(x,[háng],[gối],[khuỷu sau],[bàn],(r..))"""
    b=a.b; x,s,e,wr,r=f; FL,FL2=a.leg('F',(x,s[0]+.02,s[1]),(x,e[0],e[1])); X,hp,kn,hk,ft,R=b_; BL,BL2=a.leg('B',(X,hp[0]+.02,hp[1]),(X,kn[0],kn[1]))
    if shoulder: b.ell((x*1.02,s[0]+shoulder[3],s[1]),shoulder[:3],mir=1,col=col,k=.05)
    if haunch: b.ell((X*.98,hp[0]+haunch[3],hp[1]-.015),haunch[:3],mir=1,col=col,k=.05)
    b.cone((x,s[0],s[1]),(x,e[0],e[1]),r[0],r[1],mir=1,sided=1,part=FL,col=col,k=.04,kw=kwU).cone((x,e[0],e[1]),(x,wr[0],wr[1]),r[1],r[2],mir=1,sided=1,part=FL2,col=col,k=.02,kw=kwL)
    b.cone((X,hp[0],hp[1]),(X,kn[0],kn[1]),R[0],R[1],mir=1,sided=1,part=BL,col=col,k=.05,kw=kwU).cone((X,kn[0],kn[1]),(X,hk[0],hk[1]),R[1]*.95,R[2],mir=1,sided=1,part=BL2,col=col,k=.03,kw=kwL).cone((X,hk[0],hk[1]),(X,ft[0],ft[1]),R[2],R[3],mir=1,sided=1,part=BL2,col=col,k=.02,kw=kwL)
    if not hoof: paws(a,b,x,wr[1]+.022,pr,paw,FL2,w=w,toes=toes); paws(a,b,X,ft[1]+.022,pr*.96,paw,BL2,w=w,toes=toes)
    return FL,FL2,BL,BL2
def wsum(w,*i): return np.clip(sum(w[:,j]+w[:,j+1] for j in i),0,1)
