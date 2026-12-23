from lib import *
from pets2 import hairpaint
def scale(p,c,f=26,amt=.3,s=3):
    a,b,i=wor(p,f,s); return c*(1-amt+amt*1.25*sm(.02,.3,b-a)+(i-.5)*.1)[:,None]
def spikes(a,pts,h,r,part,tile,lean=(0,0,-.5),flat=.5,seg=5):
    for q,hh in zip(pts,h):
        q=np.array(q,float); d=nrm(np.array([q[0]*0,1,0])+np.array(lean)); a.sweep([q-d*r*.4,q+d*hh*.55,q+d*hh],(r,r*.62,.002),part,tile,seg=seg,n=4,flat=flat,g=1)
def claws(a,x,z,part,tile,w,n=4,r=.011,L=.03,y=.02):
    for i in range(n): t=(i-(n-1)/2)/(n/2); a.sweep([(x+t*w*.82,y+.004,z),(x+t*w*.95,y+.002,z+L*.6),(x+t*w,.003,z+L)],(r,r*.8,.001),part,tile,seg=5,n=4,mir=True)
@pet('8','Voi ma mút')
def mammoth(a):
    b=a.b; B='#74492a'; D='#4a2c18'; a.bone('head',(0,.86,.3)); hd=a.bi('head'); FL,FL2=a.leg('F',(.13,.5,.2),(.13,.3,.21)); BL,BL2=a.leg('B',(.13,.46,-.27),(.13,.28,-.27)); T=a.bone('tail',(0,.62,-.44)); t1=a.bone('trunk',(0,.74,.62),'head'); t2=a.bone('trunk2',(0,.42,.72),'trunk')
    b.ell((0,.62,.14),(.225,.27,.25),col=B,k=.12).ell((0,.82,.12),(.15,.17,.2),col=B,k=.14).ell((0,.58,-.12),(.215,.235,.27),col=B,k=.12).ell((0,.56,-.28),(.19,.2,.18),col=B,k=.1)
    for (x,z,p1,p2) in ((.13,.2,FL,FL2),(.13,-.27,BL,BL2)): b.cone((x,.5,z),(x,.28,z),.105,.082,mir=1,sided=1,part=p1,col=B,k=.06).cone((x,.28,z),(x,.05,z+.006),.08,.085,mir=1,sided=1,part=p2,col=B,k=.03).ell((x,.03,z+.01),(.092,.045,.098),mir=1,sided=1,part=p2,col='#8a6a52',k=.02)
    b.tube([(0,.62,-.42),(0,.5,-.49),(0,.34,-.5)],(.03,.022,.03),n=6,k=.03,part=T,col=D); ground(a)
    h=Head(a,(0,.92,.45),.2); h.ell((0,.42,-.1),(.6,.62,.62),col=B,k=.35).ell((0,-.05,.12),(.72,.72,.66),col=B,k=.35).ell((.42,-.5,.42),(.24,.4,.3),mir=1,col=B,k=.2)
    tr=[(0,-.05,.6),(0,-.6,1.0),(0,-1.35,1.16),(0,-2.1,1.12),(0,-2.75,1.22),(0,-3.0,1.55),(0,-2.85,1.85)]; b.tube(h.P(tr),np.array((.42,.34,.27,.21,.17,.145,.12))*h.H,n=18,k=.07,part=t1,col='#80563a',kw=.12)
    for q in b.L[-11:]: q.part=t2
    h.ell((.82,.05,-.1),(.1,.42,.3),rot=(0,.45,-.15),mir=1,col='#80563a',k=.08); h.eye((.52,.12,.52),.145,(1,.0,.75),w=1.05,hh=.86,iris='#6a3c1c',pr=.55,ir=1.2,rim='#2a1a12',rimw=.4)
    iv=a.tile(48,96,lambda u,v:np.array([.98,.93,.80])*(1-.22*(1-sm(0,.25,v)))[...,None]*(1-.05*np.sin(v*60))[...,None]*(1-.1*sm(.6,1,np.abs(u-.5)*2))[...,None])
    a.sweep(h.P([(.36,-.55,.62),(.6,-1.25,.98),(.86,-1.75,1.55),(.95,-1.75,2.2),(.72,-1.35,2.72),(.4,-.95,2.85)]),np.array((.15,.14,.125,.1,.07,.012))*h.H,hd,iv,g=1,seg=10,n=22,mir=True)
    H=Field(); rs=np.random.RandomState(2)
    for sx in (1,-1):
        for i in range(17):
            z=.32-.045*i; x=.185-.05*abs(i-8)/8; y=.6; H.tube([(sx*x,y,z),(sx*(x+.045),y-.14,z-.01),(sx*(x+.035),.27+rs.rand()*.06,z-.02)],(.04,.042,.008),n=6,k=.02,col=B)
    a.sdfbit(H,.009,2000,0,0,paint=hairpaint(('#5a371f','#7f5230'),f=60,L=.08,amp=.35),comp=.2); tp=Field()
    for i in range(13): t=i/13*2*np.pi; r=.26 if i else 0; tp.tube([h(np.sin(t)*r,.92,-.1+np.cos(t)*r),h(np.sin(t)*r*1.9,1.12,-.05+np.cos(t)*r*1.8),h(np.sin(t)*r*2.6,.72+rs.rand()*.12,.02+np.cos(t)*r*2.6)],(.026,.026,.005),n=6,k=.014,col=B)
    a.sdfbit(tp,.007,700,hd,0,paint=hairpaint((D,'#9a6a3e'),f=60,L=.1,amp=.6)); a.flow=lambda a,p,n,w:np.array([0,-1,-.15],np.float32)*np.ones_like(p); a.headscale=(h(0,-.1,.5),1.5,.25); mo=h.snap([(.3,-.7,.75),(.2,-.95,.62),(0,-1.02,.55)])
    def paint(a,p,n,c,w,T_):
        q=ax(p); l=h.loc(q); nz=fb(p,5,3,2)-.5; tk=np.clip(w[:,t1]+w[:,t2],0,1); c=mix(c,D,sm(-.1,.35,nz)*.5); c=mix(c,'#8f5f36',sm(.05,.35,-nz)*.6)
        wr=stripes(p[:,1]*30+p[:,2]*12+nz*1.5,.35,.4); c=mix(c,'#4f3322',wr*tk*sm(.45,.7,.95-p[:,1])*.75); c=mix(c,'#c79a80',(1-sm(.01,.04,np.linalg.norm(p-np.array(h(0,-2.86,1.92),np.float32),axis=1)))*tk)
        for i in range(3): c=mix(c,'#e8d8bf',(1-sm(.016,.021,np.hypot(np.abs(p[:,0])-.13-(i-1)*.05,(p[:,1]-.03)*1.1)))*(n[:,2]>.35)*(p[:,1]<.06))
        return c
    a.paint=paint; a.fur=dict(f=60,L=.1,amp=.42); a.aoS=.16

@pet('9','Khủng long T-rex')
def trex(a):
    b=a.b; G='#6d8f3f'; P='#dcd3a2'; D='#38522a'; a.bone('neck',(0,.72,.24)); a.bone('head',(0,.98,.44),'neck'); jw=a.bone('jaw',(0,.95,.56),'head'); hd=a.bi('head'); nk=a.bi('neck'); BL,BL2=a.leg('B',(.13,.56,-.12),(.17,.38,.03)); FL,FL2=a.leg('F',(.13,.66,.3),(.15,.58,.35)); T=a.bone('tail',(0,.6,-.3)); T2=a.bone('tail2',(0,.6,-.75),'tail')
    b.cone((0,.6,-.14),(0,.68,.22),.19,.16,col=G,k=.1).ell((0,.62,-.02),(.18,.2,.24),col=G,k=.1).tube([(0,.6,-.25),(0,.58,-.5),(0,.6,-.8),(0,.68,-1.1),(0,.8,-1.36)],(.165,.115,.07,.036,.01),n=13,k=.08,part=T,col=G,kw=.16)
    for q in b.L[-7:]: q.part=T2
    b.tube([(0,.7,.22),(0,.82,.36),(0,.98,.44)],(.15,.125,.12),n=5,k=.08,part=nk,col=G,kw=.12)
    b.ell((.14,.5,-.1),(.095,.2,.15),rot=(-.3,0,0),mir=1,sided=1,part=BL,col=G,k=.06,kw=.12).cone((.155,.42,-.02),(.165,.36,.04),.085,.066,mir=1,sided=1,part=BL,col=G,k=.04).cone((.165,.36,.04),(.16,.17,-.15),.062,.038,mir=1,sided=1,part=BL2,col=G,k=.03,kw=.06).cone((.16,.17,-.15),(.16,.045,-.08),.036,.034,mir=1,sided=1,part=BL2,col=G,k=.02)
    for t in (-1,0,1): b.cone((.16,.035,-.08),(.16+t*.055,.022,.06-abs(t)*.02),.034,.02,mir=1,sided=1,part=BL2,col=G,k=.02)
    b.cone((.115,.66,.28),(.155,.57,.33),.042,.026,mir=1,sided=1,part=FL,col=G,k=.03,kw=.06).cone((.155,.57,.33),(.135,.56,.41),.024,.018,mir=1,sided=1,part=FL2,col=G,k=.015,kw=.04)
    for t in (-1,1): b.cone((.135,.56,.41),(.135+t*.016,.535,.44),.012,.008,mir=1,sided=1,part=FL2,col=G,k=.01,kw=.03)
    h=Head(a,(0,1.05,.56),.17); h.ell((0,.1,-.1),(.62,.58,.72),col=G,k=.3).ell((.42,-.12,.0),(.28,.42,.44),mir=1,col=G,k=.2).cone((0,.02,.4),(0,-.04,1.62),.46,.32,flat=((0,1,0),.82),col=G,k=.25).ell((0,-.12,1.5),(.35,.2,.36),col=G,k=.12)
    h.ell((.36,.46,.32),(.15,.13,.34),rot=(.1,0,0),mir=1,col=G,k=.12).ell((.17,.24,1.5),(.1,.09,.2),mir=1,col=G,k=.1).ell((.2,.2,1.78),(.06,.06,.09),mir=1,op=1,col='#1c130f',k=.03)
    b.cone(h(0,-.48,.1),h(0,-.92,1.42),.3*h.H,.2*h.H,flat=((0,1,.3),.72),part=jw,col=P,k=.03,kw=.05); h.cone((0,-.4,.35),(0,-.52,1.45),.24,.2,op=1,col='#7a2326',k=.05)
    h.eye((.45,.22,.36),.15,(1,.05,.7),w=1.1,hh=.78,tilt=.18,iris='#f0b428',iris2='#a8560e',shape='slit',pr=.5,ir=1.2,rim='#1d1a10',rimw=.4)
    iv=a.solid('#fbf4dc'); 
    for i in range(9):
        z=.5+i*.155; x=.40-.012*i-(.09 if i==8 else 0); L=(.2,.26,.2,.28,.2,.26,.2,.24,.18)[i]; h.sweep([(x,-.2,z),(x*1.0,-.2-L*.5,z+.015),(x*.95,-.2-L,z-.01)],(.06,.045,.002),iv,seg=5,n=4)
    for i in range(7): z=.55+i*.14; y=-.55-.32*(z-.1)/1.32; x=.25-.013*i; a.sweep(h.P([(x,y+.02,z),(x,y+.12,z+.02),(x*.97,y+.2,z+.01)]),np.array((.05,.036,.002))*h.H,jw,iv,seg=5,n=4,mir=True)
    tg=Field(); tg.cone(h(0,-.5,.4),h(0,-.72,1.2),.15*h.H,.1*h.H,flat=((0,1,.2),.5),col='#d8626a',k=0); a.sdfbit(tg,.004,160,jw,1); bk=a.solid('#2c241c')
    for t in (-1,0,1): a.sweep([(.16+t*.055,.026,.065-abs(t)*.02),(.16+t*.06,.026,.095-abs(t)*.02),(.16+t*.064,.004,.115-abs(t)*.02)],(.017,.012,.001),(BL2,BL2+1),bk,seg=6,n=5,mir=True)
    for t in (-1,1): a.sweep([(.135+t*.016,.535,.44),(.135+t*.02,.515,.455)],(.008,.001),(FL2,FL2+1),bk,seg=5,n=3,mir=True)
    ground(a); a.headscale=(h(0,-.1,.6),1.6,.26)
    def paint(a,p,n,c,w,T_):
        q=ax(p); l=h.loc(q); wh=np.clip(w[:,hd]+w[:,jw],0,1); nz=fb(p,5,3,2)-.5; red=c[:,0]-c[:,1]>.2; o=c.copy(); c=mix(c,P,sm(-.05,-.6,n[:,1]+nz*.3)*(1-wh)*(p[:,1]>.3)); c=mix(c,P,(1-sm(-.5,-.3,l[:,1]))*w[:,jw])
        up=sm(-.1,.6,n[:,1]); st=stripes(p[:,2]*4.6+nz*1.1+np.abs(p[:,0])*2.0,.42,.3)*(1-wh); c=mix(c,D,st*sm(-.2,.45,n[:,1]+nz*.4)*.88); c=mix(c,D,up*wh*sm(.0,.4,l[:,1])*.5*(1+nz)); c=mix(c,'#a34a2a',(1-sm(.12,.3,np.hypot(l[:,1]-.5,(l[:,2]-.32)*.6)))*(l[:,0]>.15)*wh*.7)
        c=mix(c,D,stripes(p[:,1]*9+nz,.3,.3)*wsum(w,BL)*sm(.3,.4,p[:,1])*.6); c=scale(p,c,34,.3); c=scale(p,c,15,.12,9); return np.where(red[:,None],o,c)
    a.paint=paint; a.fur=None; a.meta=dict(kind='biped',rough=.75)

@pet('10','Rồng lửa')
def dragon(a):
    b=a.b; R='#c32420'; Y='#f3b83c'; D='#7a1016'; a.bone('neck',(0,.6,.2)); a.bone('head',(0,.98,.36),'neck'); hd=a.bi('head'); nk=a.bi('neck'); WL=a.bone('wingL',(.09,.62,.1)); a.bone('wingR',(-.09,.62,.1))
    L=qlegs(a,R,R,(.115,(.42,.18),(.24,.17),(.06,.2),(.078,.052,.044)),(.125,(.42,-.22),(.25,-.13),(.15,-.28),(.055,-.23),(.115,.07,.046,.044)),w=.05,shoulder=(.07,.13,.1,.04),haunch=(.085,.16,.14,0),pr=.042,toes=3); FL,FL2,BL,BL2=L; T=a.bone('tail',(0,.45,-.34)); T2=a.bone('tail2',(0,.2,-.8),'tail')
    b.ell((0,.5,.12),(.165,.2,.2),col=R,k=.1).ell((0,.48,-.08),(.17,.18,.24),col=R,k=.1).ell((0,.47,-.24),(.15,.165,.16),col=R,k=.1); tail=[(0,.45,-.3),(0,.33,-.52),(0,.18,-.76),(0,.13,-1.02),(0,.22,-1.26),(0,.36,-1.38)]; b.tube(tail,(.135,.1,.072,.05,.032,.016),n=15,k=.08,part=T,col=R,kw=.14)
    for q in b.L[-9:]: q.part=T2
    for s in (1,-1): b.cone((0,.34,-1.37),(s*.075,.44,-1.44),.024,.034,flat=((0,-.6,1),.4),part=T2,col=Y,k=.02)
    b.cone((0,.37,-1.38),(0,.58,-1.5),.05,.008,flat=((0,-.6,1),.35),part=T2,col=Y,k=.03); neck=[(0,.56,.2),(0,.72,.33),(0,.88,.35),(0,1.02,.38)]; b.tube(neck,(.15,.115,.1,.105),n=7,k=.08,part=nk,col=R,kw=.14)
    h=Head(a,(0,1.08,.47),.155); h.ell((0,0,0),(.74,.68,.86),col=R,k=.3).ell((.42,-.26,.12),(.32,.36,.46),mir=1,col=R,k=.2).cone((0,-.04,.5),(0,-.14,1.5),.46,.33,col=R,k=.25).ell((.17,.1,1.62),(.15,.14,.18),mir=1,col=R,k=.12).ell((.2,.13,1.78),(.06,.055,.08),mir=1,op=1,col='#2a0808',k=.03).cone((0,-.46,.25),(0,-.5,1.38),.32,.2,col=Y,k=.1)
    h.cone((.18,.36,.98),(.68,.56,.05),.09,.17,mir=1,col=D,k=.12); h.eye((.46,.15,.56),.195,(.7,.04,1),w=1.12,hh=.76,tilt=.38,iris='#ffc62e',iris2='#e0560e',shape='slit',pr=.5,ir=1.15,rim='#1d0808',rimw=.42)
    hn=a.tile(48,96,lambda u,v:(np.array([.45,.25,.12])*(1-sm(0,.5,v))[...,None]+np.array([.99,.90,.66])*sm(0,.5,v)[...,None])*(1-.16*(np.sin(v*70)*.5+.5))[...,None])
    h.sweep([(.36,.42,-.3),(.52,.95,-.72),(.66,1.3,-1.25),(.72,1.75,-1.6)],(.19,.15,.09,.008),hn,seg=9,n=14); h.sweep([(.66,.02,-.3),(.95,.12,-.62),(1.1,.32,-.95)],(.12,.08,.006),hn,seg=7,n=7); h.sweep([(.6,-.36,-.2),(.82,-.38,-.5),(.95,-.28,-.78)],(.09,.06,.005),hn,seg=6,n=6); iv=a.solid('#fff6df'); h.sweep([(.24,-.34,1.42),(.255,-.5,1.45),(.25,-.64,1.42)],(.055,.04,.002),iv,seg=6,n=5); h.sweep([(.31,-.32,1.1),(.32,-.46,1.12)],(.04,.002),iv,seg=5,n=3); gd=a.solid('#f6c04a')
    crest=[]; 
    for q in spline(neck,7)[1:]: crest.append(b.snap([(0,q[1]+.05,q[2]-.12)],8)[0])
    for q in ((0,.72,.12),(0,.7,.02),(0,.68,-.08),(0,.66,-.18),(0,.62,-.28)): crest.append(b.snap([q],8)[0])
    for q in spline(tail,13)[1:-2]: crest.append(b.snap([(0,q[1]+.09,q[2])],8)[0])
    for i,q in enumerate(crest): t=i/len(crest); spikes(a,[q],[.085*(1-.55*t)+.01],.026*(1-.4*t),nk if i<6 else (0 if i<11 else (T if i<15 else T2)),gd,lean=(0,0,-.75),flat=.45)
    bk=a.solid('#2c1c18'); claws(a,.115,.262,(FL2,FL2+1),bk,.05,3,.013,.036,.024); claws(a,.125,-.168,(BL2,BL2+1),bk,.05,3,.013,.036,.024)
    # cánh: tay cánh và màng da
    S,E,W=np.array([.1,.63,.1]),np.array([.36,.98,.0]),np.array([.52,1.3,.06]); F=[np.array(q) for q in ((1.18,1.36,-.16),(1.12,.98,-.42),(.82,.66,-.56))]; Bk=np.array([.1,.55,-.26]); rd=a.solid(D)
    def mem(u,v):
        vein=np.minimum(np.abs(np.sin(u*np.pi*3)),1); c=np.array([.98,.62,.18])*(1-v)[...,None]+np.array([.86,.20,.12])*v[...,None]; c=c*(.82+.18*sm(0,.12,vein))[...,None]; return c*(1-.35*sm(.86,1,v))[...,None]*(.94+.06*np.sin(v*38))[...,None]
    mt=a.tile(120,120,mem); wp=(WL,WL+1)
    for P,r in (([S,E],(.045,.03)),([E,W],(.032,.026)),([W,(W+F[0])/2+[0,.05,.02],F[0]],(.024,.016,.005)),([W,(W+F[1])/2+[0,.05,0],F[1]],(.022,.014,.005)),([W,(W+F[2])/2+[.02,.05,0],F[2]],(.022,.014,.005))): a.sweep(P,r,wp,rd,g=0,seg=7,n=9,mir=True)
    a.sweep([W,W+[-.02,.06,.03],W+[-.02,.1,.06]],(.02,.014,.001),wp,gd,seg=6,n=5,mir=True)
    def patch(f,nu=8,nv=8):
        V=[];UV=[];fc=[]
        for j in range(nv+1):
            for i in range(nu+1): V.append(f(i/nu,j/nv)); UV.append((i/nu,j/nv))
        for j in range(nv):
            for i in range(nu): k=j*(nu+1)+i; fc+=[(k,k+1,k+nu+2),(k,k+nu+2,k+nu+1)]
        V=np.array(V); a.param(V,fc,UV,wp[0],mt,2,dbl=True); a.param(V*[-1,1,1],np.array(fc)[:,::-1],UV,wp[1],mt,2,dbl=True)
    def fan(A,B_):
        def f(u,v): t=u; d=(A-W)*(1-t)+(B_-W)*t; s=np.sin(np.pi*t); return W+d*v*(1-.2*s)+np.array([0,.05,.02])*np.sin(np.pi*v)*(1-s*.4)+np.array([-.02,-.05,-.03])*s*v
        return f
    patch(fan(F[0],F[1])); patch(fan(F[1],F[2]))
    def inner(u,v):  # từ cánh tay tới thân
        top=E+(W-E)*(1-u)*1. if u<.5 else S+(E-S)*(1-u)*2; top=W+(E-W)*(u*2) if u<.5 else E+(S-E)*(u*2-1); bot=F[2]+(Bk-F[2])*u; s=np.sin(np.pi*u); return top+(bot-top)*v*(1-.12*s)+np.array([0,-.03,-.03])*np.sin(np.pi*v)*s
    patch(inner,10,8); a.headscale=(h(0,-.1,.5),1.6,.24)
    mo=h.snap([(0,-.38,1.82),(.16,-.36,1.72),(.33,-.32,1.35),(.45,-.36,.85),(.6,-.26,.45)])
    def paint(a,p,n,c,w,T_):
        q=ax(p); l=h.loc(q); wh=w[:,hd]; nz=fb(p,5,3,2)-.5; gold=c[:,1]>.5; o=c.copy(); wl=wsum(w,FL,FL2,BL,BL2); path=np.vstack([spline(neck,8)[::-1],[[0,.5,.12],[0,.47,-.1]],spline(tail,10)]); d,u=polyd(p,path); bel=(np.abs(p[:,0])<.085*(1-.5*sm(.55,1,u))+.01)*((n[:,1]<-.05)|((n[:,2]>.2)&(u<.45)))*(1-wh); seg=np.sin(u*2*np.pi*36)*.5+.5; g=hexc(Y)*(.72+.3*sm(.1,.5,seg))[:,None]; bm=(sm(.095,.07,np.abs(p[:,0])*(1+.9*sm(.5,1,u)))*sm(.1,-.15,n[:,1]-.9*np.clip(n[:,2],0,1)*(u<.48)))*(1-wh)*(1-np.clip(wl*1.4,0,1))
        c=mix(c,D,sm(.2,.85,n[:,1]+nz*.5)*.62); c=mix(c,'#e8502a',sm(.1,-.5,n[:,1])*.45*(1-wh)); c=scale(p,c,30,.36); c=c*(1-bm[:,None])+g*bm[:,None]; c=np.where((gold&(wh>.5))[:,None],o*(.8+.2*sm(.1,.4,np.sin(l[:,2]*26)*.5+.5))[:,None],c); c=mix(c,'#ffb23a',(1-sm(.1,.35,np.linalg.norm(l-[0,.1,1.75],axis=1)))*wh*.3)
        d,_=polyd(q,mo); return mix(c,'#2a0808',(1-sm(.018,.045,d/h.H))*wh)
    a.paint=paint; a.fur=None; a.meta=dict(rough=.6,kind='dragon')
