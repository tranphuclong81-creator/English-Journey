from lib import *
from pets2 import hairpaint,equid
from pets3 import scale,claws
def deerlike(a,coat,legc,H=.115,muzzle='#2a1e1a',ears=1,earcol=None):
    b=a.b; a.bone('neck',(0,.62,.2)); a.bone('head',(0,.9,.36),'neck'); hd=a.bi('head'); nk=a.bi('neck'); FL,FL2=a.leg('F',(.07,.52,.19),(.07,.31,.2)); BL,BL2=a.leg('B',(.075,.55,-.2),(.085,.4,-.15)); T=a.bone('tail',(0,.62,-.31))
    b.ell((0,.55,.15),(.1,.135,.15),col=coat,k=.09).ell((0,.545,-.03),(.105,.12,.21),col=coat,k=.09).ell((0,.57,-.19),(.102,.12,.13),col=coat,k=.09).ell((.055,.5,.17),(.045,.11,.075),mir=1,col=coat,k=.05).ell((.055,.5,-.2),(.055,.13,.1),mir=1,col=coat,k=.05).cone((0,.6,.17),(0,.91,.35),.095,.062,flat=((1,0,0),.8),part=nk,col=coat,k=.08,kw=.12)
    b.cone((.066,.48,.19),(.068,.31,.2),.04,.026,mir=1,sided=1,part=FL,col=coat,k=.04).cone((.068,.31,.2),(.068,.09,.195),.022,.016,mir=1,sided=1,part=FL2,col=legc,k=.015,kw=.05).cone((.068,.09,.195),(.068,.045,.212),.018,.02,mir=1,sided=1,part=FL2,col=legc,k=.01)
    b.cone((.066,.5,-.2),(.082,.4,-.15),.066,.042,mir=1,sided=1,part=BL,col=coat,k=.05).cone((.082,.4,-.15),(.072,.27,-.265),.036,.022,mir=1,sided=1,part=BL2,col=coat,k=.025,kw=.05).cone((.072,.27,-.265),(.07,.09,-.24),.02,.016,mir=1,sided=1,part=BL2,col=legc,k=.015).cone((.07,.09,-.24),(.07,.045,-.222),.018,.02,mir=1,sided=1,part=BL2,col=legc,k=.01)
    for x,z,q in ((.068,.215,FL2),(.07,-.219,BL2)):
        for t in (-1,1): b.cone((x+t*.009,.04,z),(x+t*.011,.0,z+.022),.013,.015,mir=1,sided=1,part=q,col='#1d1816',k=.004,kc=.006)
    ground(a); h=Head(a,(0,.98,.42),H,tilt=.34); h.ell((0,0,-.08),(.74,.76,.88),col=coat,k=.3).cone((0,-.04,.35),(0,-.2,1.62),.52,.24,col=coat,k=.3).ell((.3,-.28,.25),(.28,.36,.5),mir=1,col=coat,k=.2).ell((0,-.42,1.4),(.2,.13,.26),col='#f3e9da',k=.1)
    n=Field(); h.ell((0,-.12,1.78),(.21,.15,.13),f=n,col=muzzle).ell((.12,-.1,1.87),(.06,.05,.07),mir=1,f=n,op=1,col='#000000',k=.03); a.sdfbit(n,.0022,300,hd,1)
    if ears: ec=earcol or coat; h.cone((.55,.42,-.3),(1.05,.86,-.42),.16,.29,flat=((-.45,.2,1),.34),mir=1,col=ec,k=.1).cone((1.05,.86,-.42),(1.45,1.2,-.5),.29,.05,flat=((-.45,.2,1),.34),mir=1,col=ec,k=.02).cone((.8,.66,-.24),(1.08,.9,-.32),.09,.17,flat=((-.45,.2,1),.45),mir=1,op=1,col='#f0d9c8',k=.03).cone((1.08,.9,-.32),(1.36,1.13,-.42),.17,.04,flat=((-.45,.2,1),.45),mir=1,op=1,col='#f0d9c8',k=.01)
    h.eye((.5,.14,.42),.215,(1,.08,.55),w=1.08,hh=.88,tilt=.05,iris='#4a2814',iris2='#180b05',shape='bar',pr=.6,ir=1.3,rim='#120c0a',rimw=.3); mo=h.snap([(0,-.32,1.84),(.14,-.36,1.7),(.24,-.34,1.35)]); a.flow=bodyflow(head=h(0,-.1,1.8)); a.headscale=(h(0,-.05,.7),1.8,.2); return h,hd,nk,mo,(FL,FL2,BL,BL2,T)
@pet('24','Hươu sao')
def sika(a):
    C='#b9682f'; h,hd,nk,mo,L=deerlike(a,C,'#c07a44'); FL,FL2,BL,BL2,T=L; b=a.b; b.cone((0,.62,-.3),(0,.52,-.36),.035,.012,part=T,col='#fbf6ec',k=.03,kw=.04)
    an=a.tile(32,80,lambda u,v:np.array([.42,.27,.16])*(1-v)[...,None]+np.array([.90,.80,.64])*v[...,None]+(.03*np.sin(v*60+u*9))[...,None]); hh=h.H
    a.sweep(h.P([(.3,.62,-.25),(.52,1.15,-.5),(.86,1.75,-.62),(.92,2.35,-.38),(.8,2.75,-.2)]),np.array((.12,.1,.085,.06,.012))*hh,hd,an,g=0,seg=7,n=15,mir=True); a.sweep(h.P([(.42,.95,-.42),(.44,1.2,-.05),(.42,1.5,.12)]),np.array((.08,.055,.01))*hh,hd,an,g=0,seg=6,n=7,mir=True); a.sweep(h.P([(.86,1.78,-.62),(.98,2.05,-.95),(.96,2.38,-1.1)]),np.array((.075,.05,.01))*hh,hd,an,g=0,seg=6,n=7,mir=True)
    rs=np.random.RandomState(8); sp=[]
    for r_,(y,n_) in enumerate(((.665,9),(.62,10),(.57,10),(.52,8))):
        for i in range(n_): z=-.29+(i+.5*(r_%2))/n_*.5; sp.append((z+rs.randn()*.006,y+rs.randn()*.006,.0125+rs.rand()*.006))
    def paint(a,p,n,c,w,T_):
        q=ax(p); l=h.loc(q); wh=w[:,hd]; wn=w[:,nk]; nz=fb(p,7,3,2)-.5; nb=fb(p,28,2,5)-.5; hf=c.max(1)<.2; c0=c.copy(); body=1-np.clip(wh,0,1); c=mix(c,'#8a4a20',np.clip(nz,0,1)*.6*body); c=mix(c,'#3a2114',(1-sm(.008,.02,np.abs(p[:,0])+nb*.006))*sm(.64,.67,p[:,1])*body*(p[:,2]<.16)); c=mix(c,'#fbf4e8',sm(-.3,-.75,n[:,1])*sm(.42,.46,p[:,1])*body); c=mix(c,'#fbf4e8',(1-sm(.05,.085,np.hypot(p[:,0],p[:,1]-.56)))*(p[:,2]<-.27)*.95); c=mix(c,'#f3e2cc',(1-sm(.03,.06,np.abs(p[:,0])+nb*.02))*(p[:,2]>.2)*(n[:,2]>.3)*body*.7)
        m=np.zeros(len(p),np.float32)
        for z,y,r in sp: m=np.maximum(m,1-sm(r*.7,r*1.1,np.hypot(p[:,2]-z,(p[:,1]-y)*1.1)+nb*.004))
        c=mix(c,'#fdf7ea',m*(q[:,0]>.018)*body*(1-np.clip(wn*2,0,1))); c=mix(c,'#f6ead8',(1-sm(.3,.45,np.linalg.norm((l-[0,-.36,1.45])*[1,1,.7],axis=1)))*wh); c=mix(c,'#f6ead8',(1-sm(.28,.36,np.hypot((l[:,2]-.42)*.9,l[:,1]-.12)))*(l[:,0]>.3)*wh*.6); c=mix(c,'#7a4220',(1-sm(.12,.3,np.abs(l[:,0])))*sm(.2,.5,l[:,2])*(1-sm(1.3,1.6,l[:,2]))*(l[:,1]>-.1)*wh*.6)
        d,_=polyd(q,mo); c=mix(c,'#2a1610',(1-sm(.016,.045,d/h.H))*wh); return np.where(hf[:,None],c0,c)
    a.paint=paint; a.fur=dict(f=110,L=.03,amp=.2); a.meta=dict(kind='trot')
@pet('28','Sao la')
def saola(a):
    C='#6b4026'; h,hd,nk,mo,L=deerlike(a,C,'#2f1f18',ears=1,earcol='#5a3420'); FL,FL2,BL,BL2,T=L; b=a.b; b.tube([(0,.62,-.3),(0,.52,-.36),(0,.4,-.37)],(.02,.014,.02),n=6,k=.03,part=T,col='#2a1a14',kw=.04)
    hn=a.tile(32,96,lambda u,v:np.array([.12,.10,.10])*(1-v)[...,None]+np.array([.26,.21,.19])*v[...,None]+(.05*(np.sin(v*90)*.5+.5)*(1-v))[...,None]); a.sweep(h.P([(.27,.56,-.2),(.33,1.35,-.9),(.4,2.3,-1.85),(.46,3.2,-2.95)]),np.array((.13,.115,.08,.012))*h.H,hd,hn,g=1,seg=8,n=18,mir=True)
    def paint(a,p,n,c,w,T_):
        q=ax(p); l=h.loc(q); wh=w[:,hd]; nz=fb(p,7,3,2)-.5; nb=fb(p,28,2,5)-.5; hf=c.max(1)<.14; c0=c.copy(); body=1-wh; c=mix(c,'#84532f',np.clip(nz,0,1)*.7*body); c=mix(c,'#1f1512',(1-sm(.01,.026,np.abs(p[:,0])+nb*.006))*sm(.64,.67,p[:,1])*body*(p[:,2]<.18)); c=mix(c,'#2f1f18',np.clip(w[:,FL]+w[:,FL+1]+w[:,BL]+w[:,BL+1],0,1)*(1-sm(.36,.44,p[:,1]))); c=mix(c,'#f4ece0',(1-sm(.0,.016,np.abs(p[:,1]-.085)+nb*.004))*.95); c=mix(c,'#efe2d0',(1-sm(.0,.022,np.abs(p[:,1]-.53-.2*np.abs(p[:,0]))+nb*.01))*(p[:,2]<-.28)*body)
        wt='#f8f2e6'; st=np.zeros(len(p),np.float32); st=np.maximum(st,(1-sm(.05,.1,np.abs(l[:,1]-.44-.12*l[:,2])))*(l[:,2]>.0)*(l[:,2]<.85)*(l[:,0]>.14)); st=np.maximum(st,(1-sm(.04,.085,np.abs(l[:,1]+.17+.03*l[:,2])))*(l[:,2]>.15)*(l[:,2]<1.0)*(l[:,0]>.2)); st=np.maximum(st,(1-sm(.03,.07,np.abs(l[:,1]+.36)))*(l[:,2]>-.1)*(l[:,2]<.8)*(l[:,0]>.2)); st=np.maximum(st,(1-sm(.09,.17,np.hypot(l[:,2]-1.05,(l[:,1]+.12)*.9)))*(l[:,0]>.15)); c=mix(c,wt,st*wh); c=mix(c,wt,(1-sm(.2,.34,np.linalg.norm((l-[0,-.46,1.5])*[1,1,.6],axis=1)))*wh); c=mix(c,'#1f1512',(1-sm(.05,.14,np.abs(l[:,0])))*(l[:,1]>.05)*(l[:,2]>.2)*(1-sm(1.4,1.6,l[:,2]))*wh*.8)
        d,_=polyd(q,mo); c=mix(c,'#120b09',(1-sm(.016,.045,d/h.H))*wh); return np.where(hf[:,None],c0,c)
    a.paint=paint; a.fur=dict(f=110,L=.03,amp=.2); a.meta=dict(kind='trot')
@pet('25','Sư tử')
def lion(a):
    b=a.b; O='#d9a24e'; Lt='#f7e6c4'; K='#3a2013'; a.bone('head',(0,.54,.36)); hd=a.bi('head')
    L=qlegs(a,O,O,(.088,(.33,.21),(.2,.19),(.055,.21),(.068,.05,.044)),(.092,(.36,-.25),(.23,-.19),(.145,-.31),(.05,-.27),(.095,.06,.042,.04)),w=.05,shoulder=(.065,.13,.09,.03),haunch=(.07,.14,.12,0),pr=.042); FL,FL2,BL,BL2=L; T=a.bone('tail',(0,.43,-.36)); T2=a.bone('tail2',(0,.26,-.56),'tail')
    b.ell((0,.4,.18),(.135,.16,.2),col=O,k=.09).ell((0,.395,-.05),(.125,.135,.26),col=O,k=.08).ell((0,.41,-.27),(.122,.135,.14),col=O,k=.08).cone((0,.44,.27),(0,.56,.4),.14,.13,col=O,k=.1); tp=[(0,.43,-.36),(0,.36,-.47),(0,.24,-.56),(0,.17,-.68),(0,.22,-.8)]; b.tube(tp,(.04,.026,.022,.02,.018),n=12,k=.05,part=T,col=O,kw=.1)
    for q in b.L[-7:]: q.part=T2
    tt=Field()
    for i in range(7): t=i/7*2*np.pi; tt.tube([(np.cos(t)*.008,.21+np.sin(t)*.008,-.78),(np.cos(t)*.034,.255+np.sin(t)*.034,-.85),(np.cos(t)*.012,.31+np.sin(t)*.012,-.92)],(.014,.022,.004),n=6,k=.01,col=K)
    a.sdfbit(tt,.006,420,T2,0,paint=hairpaint(('#2a170d','#5a3520'),(0,.5,-1)))
    h=Head(a,(0,.63,.46),.17); h.ell((0,0,0),(.92,.84,.9),col=O,k=.35).ell((.5,-.32,.2),(.42,.44,.48),mir=1,col=O,k=.25).cone((0,.2,.6),(0,-.1,1.08),.34,.27,col=O,k=.22).ell((.23,-.36,.94),(.32,.28,.36),mir=1,col=Lt,k=.12).ell((0,-.66,.82),(.28,.24,.27),col=Lt,k=.15)
    h.ell((.62,.72,.12),(.26,.27,.13),rot=(-.1,.3,-.4),mir=1,col=O,k=.1).ell((.63,.73,.25),(.17,.18,.09),rot=(-.1,.3,-.4),mir=1,op=1,col='#f0d9b4',k=.04); h.eye((.37,.1,.7),.145,(.28,.02,1),w=1.1,hh=.76,tilt=.2,iris='#d99a2e',iris2='#8a5210',pr=.4,ir=1.1,rim='#1a100b',rimw=.45)
    n=Field(); h.ell((0,-.07,1.28),(.22,.1,.09),f=n,col='#7a4038').cone((0,-.1,1.29),(0,-.23,1.25),.11,.03,f=n,col='#7a4038',k=.08).ell((.12,-.1,1.35),(.05,.034,.05),mir=1,f=n,op=1,col='#1f0f0d',k=.03); a.sdfbit(n,.0026,320,hd,1); ww=a.solid('#ffffff'); h.whisk(ww,[[(.38,-.3,1.08),(.8,-.2,1.05),(1.25,-.16,.85)],[(.42,-.38,1.05),(.85,-.38,1.0),(1.3,-.46,.78)]],r=.012); mo=h.snap([(0,-.23,1.28),(0,-.42,1.26),(.16,-.55,1.18),(.36,-.54,1.0),(.48,-.42,.78)])
    M=Field(); rs=np.random.RandomState(6)
    for ring,(R0,z0,L_,rr,nn) in enumerate(((.82,.28,.5,.15,17),(.88,.0,.72,.17,18),(.86,-.32,.86,.19,18),(.7,-.6,.9,.2,15))):
        for i in range(nn):
            t=(i+.5*(ring%2))/nn*2*np.pi; s,c=np.sin(t),np.cos(t); dn=max(0,-c); L=L_*(.85+.3*rs.rand())*(1+.55*dn); p0=(s*R0*.98,c*R0*.94-.05,z0); p1=(s*(R0+L*.55),c*(R0+L*.5)-.05-.05*L,z0-.12-.1*ring); p2=(s*(R0+L*.8),c*(R0+L*.72)-.1-.4*L*(.5+dn*.6),z0-.3-.22*ring); M.tube([h(*p0),h(*p1),h(*p2)],np.array((rr*.9,rr,.03))*h.H,n=6,k=.022,col=O)
    fcz=np.array(h(0,0,0),np.float32)
    def manep(a,p,n,c):
        l=h.loc(p); r=np.hypot(l[:,0],l[:,1]); dirn=nrm(np.stack([l[:,0],l[:,1]-.35,-.5*np.ones(len(p))],1)); t=tang(dirn,n); s=lic(p,t,60,.09,9,4); m=lic(p,t,22,.13,9,8); k=np.clip(sm(.8,1.75,r-.35*l[:,2])+(m-.5)*1.1,0,1); c=hexc('#c98638')*(1-k[:,None])+hexc('#5a2c14')*k[:,None]; return c*(1+.75*(s-.5))[:,None]
    a.sdfbit(M,.0085,4200,hd,0,paint=manep,comp=.2); a.flow=bodyflow(head=h(0,-.1,1.25),tail=(0,-.6,-1)); a.headscale=(h(0,-.05,.5),1.6,.22); a.tris=5600
    def paint(a,p,n,c,w,T_):
        q=ax(p); l=h.loc(q); wh=w[:,hd]; nz=fb(p,6,3,2)-.5; nb=fb(p,26,2,5)-.5; c=mix(c,'#b97e34',np.clip(nz,0,1)*.7); c=mix(c,Lt,sm(-.3,-.75,n[:,1])*sm(.22,.28,p[:,1])*(1-wh)*.8); c=mix(c,Lt,(1-sm(.34,.54,np.linalg.norm((l-[.0,-.5,1.05])*[.75,1,.7],axis=1)+nb*.06))*wh); c=mix(c,Lt,(1-sm(.07,.17,np.hypot((l[:,0]-.38)*.8,l[:,1]+.1)+nb*.03))*(l[:,2]>.4)*wh*.8); c=mix(c,Lt,(1-sm(.07,.16,np.hypot((l[:,0]-.36)*.8,l[:,1]-.34)+nb*.03))*(l[:,2]>.4)*wh*.6)
        for (x,y) in ((.18,-.28),(.3,-.3),(.24,-.38),(.36,-.4),(.18,-.42)): c=mix(c,'#6a4a30',(1-sm(.014,.028,np.hypot(l[:,0]-x,l[:,1]-y)))*(l[:,2]>.8)*wh*.8)
        d,_=polyd(q,mo); return mix(c,'#2a1510',(1-sm(.014,.036,d/h.H))*wh)
    a.paint=paint; a.fur=dict(f=95,L=.035,amp=.18); a.meta=dict(kind='quad')
@pet('26','Hươu cao cổ')
def giraffe(a):
    b=a.b; C='#c67a2e'; Lt='#fbeed2'; a.bone('neck',(0,.84,.2)); a.bone('neck2',(0,1.2,.34),'neck'); a.bone('head',(0,1.52,.45),'neck2'); hd=a.bi('head'); nk=a.bi('neck'); n2=a.bi('neck2'); FL,FL2=a.leg('F',(.08,.72,.2),(.08,.42,.21)); BL,BL2=a.leg('B',(.085,.7,-.2),(.09,.5,-.15)); T=a.bone('tail',(0,.76,-.31)); T2=a.bone('tail2',(0,.52,-.37),'tail')
    b.ell((0,.76,.13),(.125,.16,.16),col=C,k=.1).ell((0,.72,-.04),(.125,.135,.2),col=C,k=.1).ell((0,.71,-.19),(.115,.125,.13),col=C,k=.1).ell((.065,.68,.19),(.05,.13,.085),mir=1,col=C,k=.05).ell((.065,.64,-.2),(.058,.14,.1),mir=1,col=C,k=.05).cone((0,.82,.16),(0,1.18,.33),.115,.075,flat=((1,0,0),.85),part=nk,col=C,k=.1,kw=.18).cone((0,1.18,.33),(0,1.54,.45),.075,.06,flat=((1,0,0),.88),part=n2,col=C,k=.03,kw=.18)
    b.cone((.076,.64,.2),(.078,.42,.21),.046,.034,mir=1,sided=1,part=FL,col=C,k=.04).ell((.078,.41,.213),(.034,.04,.036),mir=1,sided=1,part=FL2,col=C,k=.02).cone((.078,.41,.21),(.078,.1,.205),.027,.021,mir=1,sided=1,part=FL2,col=C,k=.015,kw=.06).cone((.078,.1,.205),(.078,.05,.22),.024,.028,mir=1,sided=1,part=FL2,col=Lt,k=.012).cone((.078,.045,.222),(.078,-.005,.235),.03,.04,mir=1,sided=1,part=FL2,col='#4a3626',k=.005)
    b.cone((.076,.62,-.2),(.088,.5,-.15),.07,.046,mir=1,sided=1,part=BL,col=C,k=.05).cone((.088,.5,-.15),(.08,.34,-.26),.04,.028,mir=1,sided=1,part=BL2,col=C,k=.025,kw=.06).cone((.08,.34,-.26),(.078,.1,-.235),.026,.021,mir=1,sided=1,part=BL2,col=C,k=.015).cone((.078,.1,-.235),(.078,.05,-.22),.024,.028,mir=1,sided=1,part=BL2,col=Lt,k=.012).cone((.078,.045,-.218),(.078,-.005,-.205),.03,.04,mir=1,sided=1,part=BL2,col='#4a3626',k=.005); ground(a)
    b.tube([(0,.76,-.3),(0,.64,-.36),(0,.48,-.375)],(.02,.011,.01),n=6,k=.025,part=T,col=C,kw=.05)
    for q in b.L[-2:]: q.part=T2
    tt=Field()
    for i in range(5): t=i/5*2*np.pi; tt.tube([(np.cos(t)*.004,.49,-.375+np.sin(t)*.004),(np.cos(t)*.017,.41,-.378+np.sin(t)*.017),(np.cos(t)*.007,.31,-.375)],(.008,.012,.003),n=5,k=.007,col='#2a1a12')
    a.sdfbit(tt,.005,240,T2,0,paint=hairpaint(('#1a100c','#4a3020')))
    h=Head(a,(0,1.6,.5),.105,tilt=.36); h.ell((0,0,-.05),(.76,.74,.85),col=C,k=.3).cone((0,-.02,.35),(0,-.14,1.75),.54,.33,col=C,k=.3).ell((.16,-.16,1.88),(.24,.27,.26),mir=1,col=Lt,k=.15).ell((0,-.44,1.7),(.2,.14,.28),col=Lt,k=.1).ell((.17,.04,2.05),(.05,.07,.09),rot=(0,0,-.5),mir=1,op=1,col='#3a2418',k=.04)
    h.cone((.26,.55,-.25),(.34,1.28,-.38),.13,.1,mir=1,col=C,k=.1).ell((.35,1.36,-.39),(.15,.14,.15),mir=1,col='#2f1d14',k=.05,kc=.02).cone((.6,.36,-.35),(1.0,.55,-.5),.13,.22,flat=((-.4,.25,1),.36),mir=1,col=C,k=.1).cone((1.0,.55,-.5),(1.38,.72,-.6),.22,.04,flat=((-.4,.25,1),.36),mir=1,col=C,k=.02).cone((.82,.48,-.3),(1.18,.64,-.42),.12,.08,flat=((-.4,.25,1),.4),mir=1,op=1,col='#f3dcc4',k=.03)
    h.eye((.52,.16,.4),.22,(1,.05,.5),w=1.08,hh=.86,tilt=.0,iris='#4a2a16',iris2='#1a0c06',shape='bar',pr=.58,ir=1.3,rim='#1a100c',rimw=.32); mo=h.snap([(0,-.32,2.1),(.16,-.36,1.98),(.28,-.34,1.6),(.32,-.28,1.3)])
    lk=a.solid('#1a100c')
    for i in range(5): t=-.5+i*.25; a.sweep(h.P([(.66+.02*i,.34,.42+t*.2),(.86,.44,.44+t*.42),(.94,.54,.46+t*.62)]),np.array((.018,.014,.002))*h.H,hd,lk,seg=3,n=5,mir=True)
    mn=Field(); cr=spline([(0,1.6,.38),(0,1.4,.31),(0,1.18,.23),(0,.98,.12)],40); 
    for i,q in enumerate(cr): p0=b.snap([q],8)[0]; mn.cone(p0,p0+np.array([0,.026+.004*(i%2),-.046-.006*(i%2)]),.015,.011,k=.02,col='#7a4320')
    a.sdfbit(mn,.0062,520,n2,0,paint=hairpaint(('#5a2f16','#9a5a2c'),(0,.5,-1))); MB=a.bits[-1]; a.flow=bodyflow(head=h(0,-.05,2.0)); a.headscale=(h(0,-.05,.8),1.9,.2)
    def paint(a,p,n,c,w,T_):
        q=ax(p); l=h.loc(q); wh=w[:,hd]; nz=fb(p,9,3,2)-.5; keep=(c.max(1)<.4)|(c[:,2]>.7); c0=c.copy(); pw=p+np.stack([nz*.03,nz*.02,nz*.03],1); f=np.array([8.5,8.5,8.5],np.float32); A,B_,i_=wor(pw,f,11); e=B_-A; pt=sm(.06,.17,e+nz*.05); base=mix(np.ones_like(p)*hexc(C),'#8a4a1a',np.clip(i_*1.1-.2,0,1)*.75); base=mix(base,'#a55c22',(1-sm(.0,.5,A))*.5); c=np.ones_like(p)*hexc(Lt)*(1-pt[:,None])+base*pt[:,None]; fade=(1-sm(.24,.34,p[:,1]))*(1-wh); c=mix(c,Lt,fade*.92); c=mix(c,Lt,sm(-.35,-.8,n[:,1])*(1-wh)*(p[:,1]>.55)*.9); hc=mix(np.ones_like(p)*hexc('#d99a52'),Lt,sm(-.02,-.3,l[:,1])*.8+sm(1.3,1.7,l[:,2])*.6); hc=mix(hc,'#a8622a',(A<.32)*(l[:,2]<.9)*.55); c=c*(1-wh[:,None])+hc*wh[:,None]; d,_=polyd(q,mo); c=mix(c,'#3a2014',(1-sm(.016,.045,d/h.H))*wh); return np.where(keep[:,None],c0,c)
    a.paint=paint; a.fur=dict(f=120,L=.025,amp=.1); a.meta=dict(kind='walk')
@pet('27','Kỳ lân')
def unicorn(a):
    W_='#fbf7f8'; h,hd,L=equid(a,W_,'#f3e6ee','#f6d3d6',mane=('#ff9ed2','#b58cff'),hoof='#e8b84a',eyec='#5a7ad0',mlen=1.12); mo=a.mo; b=a.b
    def mp(off):
        cols=[hexc(x) for x in ('#ff8fc8','#c79bff','#7fc4ff','#8ff0dc','#ffd98a')]
        def f(a,p,n,c):
            t=tang(np.array([0,-1,0],np.float32),n); s=lic(p,t,70,.09,9,4); m=lic(p,t,18,.16,9,8); k=((p[:,1]*3.2+p[:,2]*1.4+m*1.6+off)%1)*len(cols); i=np.floor(k).astype(int)%len(cols); fr=sm(.35,1,k-np.floor(k)); C_=np.array(cols); c=C_[i]*(1-fr[:,None])+C_[(i+1)%len(cols)]*fr[:,None]; return c*(1+.45*(s-.5))[:,None]
        return f
    k=0
    for q in a.bits:
        if 'fld' in q and q['paint'] is not None: q['paint']=mp(k*.3); k+=1
    hn=a.tile(48,110,lambda u,v:(np.array([.93,.68,.22])+np.array([.07,.24,.42])*(np.sin((v*7+u)*2*np.pi)*.5+.5)[...,None])*(1-.1*(1-v))[...,None]); a.sweep(h.P([(0,.62,.42),(0,1.25,.9),(0,2.15,1.6)]),np.array((.15,.1,.006))*h.H,hd,hn,g=1,seg=12,n=16)
    def paint(a,p,n,c,w,T_):
        q=ax(p); l=h.loc(q); wh=w[:,hd]; hf=(c[:,2]<.5); c0=c.copy(); nz=fb(p,6,3,2)-.5; c=mix(c,'#e6dcf0',sm(.1,-.8,n[:,1])*.45+np.clip(nz,0,1)*.4); c=mix(c,'#f7b9cf',(1-sm(.1,.32,np.linalg.norm(l-[.52,-.2,.75],axis=1)))*wh*.6); d,_=polyd(q,mo); c=mix(c,'#8a5a78',(1-sm(.014,.04,d/h.H))*wh)
        rr=np.hypot(p[:,2]+.27,p[:,1]-.73); an=np.arctan2(p[:,1]-.73,p[:,2]+.27)-np.pi/2; am=np.abs((an*5/(2*np.pi)+.5)%1-.5)*2; R_=.05*(1-am)+.021*am; st=1-sm(-.003,.002,rr-R_*1.0/np.maximum(.75,1-.0*am)); c=mix(c,'#ffd23a',st*(np.abs(p[:,0])>.1)*(1-wh)*.95); return np.where(hf[:,None],c0,c)
    a.paint=paint; a.fur=dict(f=120,L=.03,amp=.07); a.meta=dict(kind='trot')
