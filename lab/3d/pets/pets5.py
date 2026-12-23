from lib import *
from pets2 import hairpaint
from pets3 import scale,claws
from pets4 import fcol,feather,wings
@pet('15','Nhím')
def hedgehog(a):
    b=a.b; C='#e3c7a0'; D='#5a4434'; a.bone('head',(0,.17,.1)); hd=a.bi('head'); FL=a.bone('FL',(.08,.09,.09)); a.bone('FR',(-.08,.09,.09)); BL=a.bone('BL',(.09,.09,-.13)); a.bone('BR',(-.09,.09,-.13))
    b.ell((0,.175,-.06),(.165,.15,.215),col=D,k=.08).ell((0,.12,-.02),(.14,.09,.19),col=C,k=.05)
    for x,z,q in ((.08,.09,FL),(.09,-.13,BL)):
        b.cone((x,.09,z),(x+.005,.025,z+.01),.032,.02,mir=1,sided=1,part=q,col=C,k=.03,kw=.04)
        for t in range(4): b.cone((x+.005+(t-1.5)*.009,.013,z+.015),(x+.005+(t-1.5)*.015,.009,z+.04),.008,.005,mir=1,sided=1,part=q,col='#c99a80',k=.006)
    ground(a,.002); h=Head(a,(0,.175,.16),.115); h.ell((0,0,0),(.92,.88,.9),col=C,k=.35).cone((0,-.12,.45),(0,-.2,1.42),.5,.13,col=C,k=.3).ell((.72,.52,-.1),(.26,.3,.12),rot=(0,.5,-.3),mir=1,col=C,k=.1).ell((.76,.52,.02),(.16,.19,.08),rot=(0,.5,-.3),mir=1,op=1,col='#b98a70',k=.03)
    h.eye((.44,.16,.66),.18,(.75,.2,1),w=1,hh=1,iris='#140d0a',iris2='#0a0605',pr=.6,ir=1.5,rim='#3a2a20',rimw=.2,sclera='#0a0605'); n=Field(); h.ell((0,-.15,1.55),(.17,.15,.14),f=n,col='#1c1414').ell((.08,-.17,1.67),(.035,.04,.05),mir=1,f=n,op=1,col='#000000',k=.02); a.sdfbit(n,.0022,260,hd,1); mo=h.snap([(0,-.32,1.42),(.08,-.42,1.25),(.24,-.42,.98),(.4,-.32,.72)])
    sp=a.tile(8,96,lambda u,v:np.array([.30,.22,.16])*np.ones(u.shape+(3,))*(1-sm(.35,.5,v))[...,None]+np.array([.95,.86,.70])*(sm(.35,.5,v)*(1-sm(.78,.9,v)))[...,None]+np.array([.36,.26,.19])*sm(.78,.9,v)[...,None])
    rs=np.random.RandomState(7); N=0; ga=np.pi*(3-5**.5); body=[]
    for i in range(1500):
        y=1-2*(i+.5)/1500; r=np.sqrt(1-y*y); body.append((np.cos(ga*i)*r,y,np.sin(ga*i)*r))
    P=np.array([[0,.185,-.06]])+np.array(body)*[.168,.158,.222]; P=b.snap(P,6); G=b.grad(P)
    for p,g in zip(P,G):
        if p[1]<.105+.03*max(0,p[2]) or p[2]>.155 or (p[2]>.07 and p[1]<.215) or g[1]<-.35: continue
        d=nrm(np.array(g)+[0,.12,-.62]+rs.randn(3)*.17); L=.062+rs.rand()*.024; a.sweep([p-d*.008,p+d*L*.55,p+d*L],(.0062,.0052,.0006),hd if p[2]>.1 else 0,sp,g=0,seg=3,n=3); N+=1
    a.flow=bodyflow(head=h(0,-.15,1.5)); a.headscale=(h(0,0,.6),1.7,.17); a.h=.0045; a.tris=4600
    def paint(a,p,n,c,w,T_):
        q=ax(p); l=h.loc(q); wh=w[:,hd]; nz=fb(p,12,3,2)-.5; c=mix(c,'#f2dfc0',sm(.3,.8,l[:,2])*wh*.4); c=mix(c,'#9a7350',(1-sm(.1,.3,np.hypot((l[:,0]-.4)*.8,l[:,1]-.1)+nz*.1))*(l[:,2]>.35)*wh*.5); c=mix(c,D,sm(.5,.75,l[:,1]+nz*.2)*(l[:,2]<.75)*wh*(np.abs(l[:,0])<.62)); d,_=polyd(q,mo); return mix(c,'#3a241a',(1-sm(.016,.04,d/h.H))*wh)
    a.paint=paint; a.fur=dict(f=110,L=.028,amp=.26); a.meta=dict(kind='quad'); print('gai',N)
@pet('16','Chim cánh cụt')
def penguin(a):
    b=a.b; K='#20242c'; W_='#fbf8f0'; a.bone('head',(0,.6,0)); hd=a.bi('head'); BL=a.bone('BL',(.08,.12,0)); a.bone('BR',(-.08,.12,0)); WL=a.bone('wingL',(.15,.52,0)); a.bone('wingR',(-.15,.52,0)); T=a.bone('tail',(0,.12,-.12))
    b.ell((0,.27,.0),(.175,.23,.165),col=K,k=.1).ell((0,.44,0),(.145,.19,.13),col=K,k=.12).cone((0,.52,0),(0,.66,.01),.115,.1,col=K,k=.1).cone((0,.12,-.1),(0,.03,-.24),.05,.02,part=T,col=K,k=.05,kw=.06)
    b.cone((.15,.53,.0),(.215,.34,-.015),.036,.052,flat=((1,.33,0),.34),mir=1,sided=1,part=WL,col=K,k=.012,kw=.02).cone((.215,.34,-.015),(.235,.18,-.045),.052,.016,flat=((1,.15,0),.34),mir=1,sided=1,part=WL,col=K,k=.012,kw=.02)
    b.cone((.075,.13,.0),(.08,.04,.03),.05,.032,mir=1,sided=1,part=BL,col=K,k=.04,kw=.05)
    for t in (-1,0,1): b.cone((.08,.026,.04),(.08+t*.034,.018,.13-abs(t)*.018),.026,.018,mir=1,sided=1,part=BL,col='#3a3436',k=.014)
    ground(a); ck=a.solid('#15100f')
    for t in (-1,0,1): a.sweep([(.08+t*.036,.02,.138-abs(t)*.018),(.08+t*.04,.004,.166-abs(t)*.018)],(.012,.001),(BL,BL+1),ck,seg=5,n=3,mir=True)
    h=Head(a,(0,.73,.02),.12); h.ell((0,0,0),(.9,.92,1.0),col=K,k=.3).cone((0,-.05,.6),(0,-.1,.95),.36,.2,col=K,k=.2); h.eye((.56,.14,.6),.2,(1,.08,.8),w=1,hh=.96,iris='#7a4a20',iris2='#2c160a',pr=.52,ir=1.2,rim='#8f97a3',rimw=.16)
    bl=Field(); h.cone((0,-.06,.8),(0,-.16,1.72),.19,.05,f=bl,flat=((0,1,0),.8),col='#17181d',k=0).cone((0,-.16,1.7),(0,-.24,1.86),.05,.03,f=bl,col='#17181d',k=.02).cone((0,-.2,.82),(0,-.24,1.66),.13,.035,f=bl,flat=((0,1,0),.7),col='#f08a3a',k=.004); a.sdfbit(bl,.0024,520,hd,1)
    a.flow=lambda a,p,n,w:np.array([0,-1,-.1],np.float32)*np.ones_like(p); a.headscale=(h(0,-.1,.3),1.5,.18)
    def paint(a,p,n,c,w,T_):
        q=ax(p); l=h.loc(q); wh=w[:,hd]; wg=w[:,WL]+w[:,WL+1]; ft=(p[:,1]<.05)&(p[:,2]>.02); nb=fb(p,34,2,5)-.5; front=sm(.02,.075,p[:,2]+.02-np.abs(p[:,0])*.32+nb*.012); bel=front*(1-wh)*(1-wg)*(~ft); fr2=sm(.0,.05,p[:,2]+.03-np.abs(p[:,0])*.32+nb*.012)*(1-wg)*(~ft); yb=.625+.9*np.clip(q[:,0]-.03,0,.09)+nb*.008; c=mix(c,W_,fr2*(1-sm(.5,.56,p[:,1]))); c=mix(c,'#f7c94a',fr2*sm(.44,.56,p[:,1])*(1-sm(yb-.012,yb+.012,p[:,1]))); c=mix(c,'#6f7a8a',sm(-.1,-.9,p[:,2]*6)*(1-wh)*(~ft)*.35)
        e=np.hypot((l[:,2]+.02+(l[:,1]+.3)*-.25)*1.25,(l[:,1]+.28)*.72); s=(1-sm(.3,.42,e+nb*.05))*(l[:,0]>.4)*wh; c=mix(c,'#f59a1e',s); c=mix(c,'#fbd04a',s*sm(-.3,-.6,l[:,1])); c=mix(c,'#6b7482',(1-sm(1.25,1.5,np.linalg.norm(l-[.56,.14,.6],axis=1)/.2))*sm(1.0,1.1,np.linalg.norm(l-[.56,.14,.6],axis=1)/.2)*wh*.35)
        inn=wg*(n[:,0]*np.sign(p[:,0])<-.1); return mix(c,'#e9ebee',inn*.85)
    a.paint=paint; a.fur=dict(f=130,L=.018,amp=.12); a.meta=dict(rough=.7,kind='waddle')
@pet('17','Cú mèo')
def owl(a):
    b=a.b; B='#8a6540'; C='#e8d3ae'; D='#4a3322'; a.bone('head',(0,.46,.02)); hd=a.bi('head'); BL=a.bone('BL',(.07,.12,.02)); a.bone('BR',(-.07,.12,.02)); WL=a.bone('wingL',(.12,.42,0)); a.bone('wingR',(-.12,.42,0)); W2=a.bone('wing2L',(.38,.44,-.02),'wingL'); a.bone('wing2R',(-.38,.44,-.02),'wingR'); T=a.bone('tail',(0,.14,-.12))
    b.ell((0,.28,0),(.155,.21,.14),col=B,k=.1).ell((0,.4,0),(.14,.13,.125),col=B,k=.1).ell((.07,.13,.02),(.055,.08,.06),mir=1,sided=1,part=BL,col=C,k=.04,kw=.05)
    for t in (-1,0,1): b.cone((.07,.03,.03),(.07+t*.03,.018,.09-abs(t)*.012),.02,.014,mir=1,sided=1,part=BL,col='#d8a040',k=.012)
    ck=a.solid('#1b1512')
    for t in (-1,0,1): a.sweep([(.07+t*.03,.022,.095-abs(t)*.012),(.07+t*.034,.018,.118-abs(t)*.012),(.07+t*.036,.002,.13-abs(t)*.012)],(.011,.008,.001),(BL,BL+1),ck,seg=6,n=5,mir=True)
    ground(a,.002); h=Head(a,(0,.58,.02),.155); h.ell((0,0,0),(1.02,.84,.84),col=B,k=.35).ell((.38,-.02,.42),(.48,.5,.44),mir=1,col=C,k=.12).cone((.5,.5,.1),(.86,1.16,-.05),.24,.02,flat=((-.3,0,1),.6),mir=1,col=D,k=.16)
    h.eye((.36,.04,.66),.245,(.14,.0,1),w=1,hh=.97,tilt=0,iris='#ffab1e',iris2='#e0620c',pr=.46,ir=1.12,rim='#17100c',rimw=.22)
    h.cone((.1,.22,.92),(.6,.5,.62),.06,.08,mir=1,col=D,k=.1); bk=Field(); h.cone((0,-.05,.8),(0,-.24,1.02),.13,.1,f=bk,col='#2a2422',k=0).cone((0,-.24,1.02),(0,-.46,.96),.1,.015,f=bk,col='#2a2422',k=.04); a.sdfbit(bk,.0026,320,hd,1)
    f1=a.tile(20,96,fcol('#7a5636','#8f6a46','#d9bf94',bar=9)); f2=a.tile(20,72,fcol('#6b4a2e','#a07a50','#e8d3ae',bar=5)); f3=a.tile(16,48,fcol('#5a3d27','#8a6540','#caa878')); wings(a,(.12,.43,0),(.6,.46,-.04),[(9,.5,1.,.28,.36,.075,f1,.0,.25,1.35,0),(8,.02,.5,.24,.28,.085,f1,.0,.0,.22,0),(12,.02,.98,.15,.18,.07,f2,.015,.0,.75,.012),(13,.02,.98,.08,.09,.055,f3,.028,.0,.5,.02)])
    for sx in (1,-1): a.sweep([(sx*.1,.43,.02),(sx*.36,.455,.035),(sx*.6,.462,-.01)],(.03,.022,.01),WL+(sx<0),f3,g=0,seg=6,n=9)
    for i in range(7): x=(i-3)*.03; feather(a,(x*.6,.17,-.1),(x*1.6,-.42,-.7),.24,.06,(0,1,-.6),f1,T)
    a.flow=lambda a,p,n,w:np.array([0,-1,-.1],np.float32)*(1-w[:,hd:hd+1])+w[:,hd:hd+1]*nrm(p-np.array(h(0,.05,.9)))
    a.headscale=(h(0,0,.35),1.5,.21)
    def paint(a,p,n,c,w,T_):
        q=ax(p); l=h.loc(q); wh=w[:,hd]; ft=c[:,0]-c[:,2]>.5; nz=fb(p,14,3,2)-.5; c0=c.copy(); body=(1-wh)*(~ft); fr=sm(-.02,.06,p[:,2])*body; c=mix(c,C,fr*.9); br=np.sin(p[:,1]*170+np.abs(np.sin(p[:,0]*70))*2.6)*.5+.5; c=mix(c,D,fr*sm(.55,.8,br)*.75); c=mix(c,'#fdf6e6',fr*(1-sm(.05,.09,np.hypot(p[:,0]*.8,(p[:,1]-.47)*1.2)))); c=mix(c,D,(1-fr)*body*sm(.45,.7,br+nz*.5)*.5)
        r=np.hypot((l[:,0]-.4)*.98,l[:,1]+.0); fd=(l[:,2]>.32)*wh; c=mix(c,'#d8a768',fd*(1-sm(.46,.52,r))); c=mix(c,'#f3e4c6',fd*(1-sm(.28,.4,r))*.7); c=mix(c,D,fd*(sm(.47,.53,r)*(1-sm(.56,.64,r)))); c=mix(c,'#fdf6e6',(1-sm(.05,.16,np.abs(l[:,0])*(1.+.8*np.clip(l[:,1],0,1))))*(l[:,2]>.6)*sm(-.6,-.45,l[:,1])*(1-sm(.35,.5,l[:,1]))*wh); c=mix(c,D,wh*(l[:,2]<.35)*sm(.0,.25,nz)*.7)
        return np.where(ft[:,None],c0,c)
    a.paint=paint; a.fur=dict(f=85,L=.035,amp=.2); a.meta=dict(kind='fly')
@pet('18','Vẹt đỏ')
def macaw(a):
    b=a.b; R='#dc2618'; a.bone('head',(0,.46,.04)); hd=a.bi('head'); BL=a.bone('BL',(.045,.16,.0)); a.bone('BR',(-.045,.16,.0)); WL=a.bone('wingL',(.09,.4,.01)); a.bone('wingR',(-.09,.4,.01)); W2=a.bone('wing2L',(.36,.42,-.01),'wingL'); a.bone('wing2R',(-.36,.42,-.01),'wingR'); T=a.bone('tail',(0,.17,-.07))
    b.ell((0,.29,.0),(.112,.17,.108),rot=(.15,0,0),col=R,k=.08).ell((0,.38,.025),(.105,.12,.1),col=R,k=.08).cone((0,.2,-.04),(0,.12,-.14),.07,.035,col=R,k=.08).cone((0,.42,.03),(0,.52,.06),.09,.085,col=R,k=.08).ell((.045,.17,.01),(.035,.05,.04),mir=1,sided=1,part=BL,col=R,k=.03,kw=.04)
    for t,z in ((-.6,1),(.6,1),(-.6,-1),(.6,-1)): b.cone((.045,.05,.0),(.045+t*.022,.014,z*.05),.014,.01,mir=1,sided=1,part=BL,col='#6a6266',k=.01)
    b.cone((.045,.14,.0),(.045,.04,.0),.018,.014,mir=1,sided=1,part=BL,col='#6a6266',k=.015,kc=.01); ground(a,.002)
    h=Head(a,(0,.565,.08),.115); h.ell((0,0,0),(.9,.92,1.02),col=R,k=.3).ell((0,-.12,.4),(.6,.62,.6),col=R,k=.2)
    bk=Field(); h.cone((0,.12,.72),(0,.02,1.16),.36,.3,f=bk,flat=((1,0,0),.8),col='#f6ead2',k=0).cone((0,.02,1.16),(0,-.4,1.5),.3,.13,f=bk,flat=((1,0,0),.8),col='#f6ead2',k=.05).cone((0,-.4,1.5),(0,-.78,1.42),.13,.02,f=bk,flat=((1,0,0),.8),col='#2a2324',k=.05,kc=.12).cone((0,-.36,.66),(0,-.52,1.06),.3,.16,f=bk,flat=((1,0,0),.85),col='#1d191b',k=.01); a.sdfbit(bk,.0028,900,hd,1)
    h.eye((.62,.2,.46),.15,(1,.06,.45),w=1,hh=.96,iris='#f6e27a',iris2='#d8b43a',pr=.42,ir=1.0,rim='#3a2a2a',rimw=.2)
    fr=a.tile(20,72,fcol('#c81e14','#e8321e','#f04a28')); fy=a.tile(20,64,fcol('#f6b81a','#ffd22e','#3a9a4a')); fb_=a.tile(20,96,fcol('#1d4fb8','#2f74e0','#123a8a')); fl=a.tile(18,110,fcol('#c81e14','#e23a20','#2a62c8')); fc_=a.tile(16,44,fcol('#b81a12','#e62e1c'))
    wings(a,(.09,.41,.0),(.58,.43,-.03),[(10,.48,1.,.26,.38,.07,fb_,.0,.22,1.4,0),(8,.02,.48,.22,.26,.075,fb_,.0,.0,.2,0),(12,.02,.98,.15,.18,.06,fy,.014,.0,.75,.012),(14,.02,.98,.085,.1,.05,fr,.026,.0,.5,.02)])
    for sx in (1,-1): a.sweep([(sx*.08,.41,.02),(sx*.34,.435,.03),(sx*.58,.434,-.005)],(.028,.02,.009),WL+(sx<0),fc_,g=0,seg=6,n=9)
    for i in range(9): x=(i-4)*.014; L=.62-abs(i-4)*.09; feather(a,(x,.14,-.12),(x*1.3,-.32,-.8),L,.042,(0,1,-.4),fl if abs(i-4)<3 else fb_,T,droop=.04,n=7)
    a.flow=lambda a,p,n,w:np.array([0,-1,-.3],np.float32)*np.ones_like(p); a.headscale=(h(0,0,.35),1.6,.17); a.h=.0055
    def paint(a,p,n,c,w,T_):
        q=ax(p); l=h.loc(q); wh=w[:,hd]; ft=np.abs(c[:,0]-c[:,2])<.12; nz=fb(p,16,3,2)-.5; c2=mix(c,'#a8140e',sm(.0,.3,nz)*.5); r=np.hypot((l[:,2]-.5)*.92,(l[:,1]+.02)*.9); m=(1-sm(.36,.43,r))*(l[:,0]>.3)*wh; c2=mix(c2,'#fbf3ea',m); c2=mix(c2,'#d8402e',m*sm(.75,.95,np.sin(l[:,1]*32+l[:,2]*9)*.5+.5)*(r>.17)*.55); return np.where(ft[:,None],c,c2)
    a.paint=paint; a.fur=dict(f=85,L=.03,amp=.2); a.meta=dict(kind='fly')
