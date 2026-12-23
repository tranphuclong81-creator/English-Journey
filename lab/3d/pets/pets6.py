from lib import *
from pets2 import hairpaint,equid
from pets3 import scale,claws
@pet('19','Gấu trúc')
def panda(a):
    b=a.b; W_='#f7f3ea'; K='#1f1c1f'; a.bone('head',(0,.46,.22)); hd=a.bi('head')
    L=qlegs(a,K,K,(.11,(.32,.18),(.19,.17),(.06,.18),(.095,.078,.066)),(.115,(.3,-.2),(.19,-.15),(.12,-.21),(.055,-.18),(.105,.082,.066,.062)),w=.062,shoulder=(.08,.11,.1,.03),haunch=None,pr=.044); FL,FL2,BL,BL2=L; T=a.bone('tail',(0,.32,-.36))
    b.ell((0,.38,.14),(.175,.17,.17),col=W_,k=.1).ell((0,.35,-.05),(.195,.185,.24),col=W_,k=.1).ell((0,.35,-.2),(.18,.175,.16),col=W_,k=.1).ell((0,.33,-.36),(.05,.05,.04),part=T,col=W_,k=.04,kw=.04).cone((0,.42,.2),(0,.5,.3),.15,.13,col=W_,k=.1)
    h=Head(a,(0,.55,.36),.19); h.ell((0,0,0),(1.0,.86,.84),col=W_,k=.35).ell((.55,-.32,.18),(.48,.44,.5),mir=1,col=W_,k=.25).ell((0,-.3,.68),(.42,.32,.36),col=W_,k=.18).ell((.68,.76,-.12),(.29,.3,.16),rot=(-.1,.25,-.3),mir=1,col=K,k=.1,kc=.03).ell((.7,.78,.02),(.17,.18,.09),rot=(-.1,.25,-.3),mir=1,op=1,col='#0f0d10',k=.04)
    h.eye((.39,.06,.7),.125,(.3,.02,1),w=1.02,hh=.94,iris='#5a321a',iris2='#1e0e06',pr=.52,ir=1.2,rim='#0c0a0b',rimw=.3); n=Field(); h.ell((0,-.14,1.02),(.16,.1,.08),f=n,col='#171316').cone((0,-.16,1.03),(0,-.27,1.0),.08,.03,f=n,col='#171316',k=.06).ell((.08,-.15,1.09),(.035,.026,.04),mir=1,f=n,op=1,col='#000000',k=.02); a.sdfbit(n,.0028,300,hd,1)
    mo=h.snap([(0,-.27,1.04),(0,-.42,1.02),(.13,-.5,.96),(.28,-.46,.84)]); a.flow=bodyflow(head=h(0,-.15,1.02)); a.headscale=(h(0,-.05,.3),1.5,.26); ck=a.solid('#0f0d0e'); claws(a,.11,.262,(FL2,FL2+1),ck,.062,4,.011,.024,.024)
    def paint(a,p,n,c,w,T_):
        q=ax(p); l=h.loc(q); wh=w[:,hd]; nb=fb(p,28,2,5)-.5; wl=wsum(w,FL,FL2,BL,BL2); c=mix(c,W_,wh*0); band=(1-sm(.075,.1,np.abs(p[:,2]-.17+.0*p[:,1])+nb*.02))*(1-wh); c=mix(c,K,band*sm(.2,.26,p[:,1])); c=mix(c,W_,np.clip(w[:,BL]+w[:,BL+1],0,1)*sm(.3,.36,p[:,1]+nb*.02)); th=.62; u=(l[:,0]-.43)*np.cos(th)+(l[:,1]+.02)*np.sin(th); v=-(l[:,0]-.43)*np.sin(th)+(l[:,1]+.02)*np.cos(th); c=mix(c,K,(1-sm(.86,1.0,np.hypot(u/.215,v/.31)+nb*.07))*(l[:,2]>.3)*wh)
        d,_=polyd(q,mo); return mix(c,'#1a1416',(1-sm(.014,.038,d/h.H))*wh)
    a.paint=paint; a.fur=dict(f=80,L=.045,amp=.18); a.meta=dict(kind='quad')
@pet('20','Koala')
def koala(a):
    b=a.b; G='#9c9da3'; W_='#f1eeea'; a.bone('head',(0,.4,.18)); hd=a.bi('head')
    L=qlegs(a,G,G,(.095,(.28,.15),(.17,.15),(.055,.17),(.072,.056,.046)),(.1,(.26,-.17),(.17,-.12),(.11,-.18),(.05,-.15),(.09,.066,.05,.046)),w=.046,shoulder=(.06,.09,.08,.03),pr=.036); FL,FL2,BL,BL2=L
    b.ell((0,.32,.11),(.14,.14,.14),col=G,k=.1).ell((0,.3,-.04),(.155,.15,.19),col=G,k=.1).ell((0,.29,-.16),(.15,.14,.13),col=G,k=.1).cone((0,.36,.15),(0,.44,.24),.12,.11,col=G,k=.1); ck=a.solid('#1d1a1c'); claws(a,.095,.24,(FL2,FL2+1),ck,.046,4,.009,.03,.022); claws(a,.1,-.08,(BL2,BL2+1),ck,.046,4,.009,.024,.022)
    h=Head(a,(0,.49,.29),.175); h.ell((0,0,0),(.95,.86,.82),col=G,k=.35).ell((.42,-.3,.32),(.42,.36,.4),mir=1,col=G,k=.25).ell((0,-.34,.6),(.36,.26,.3),col=W_,k=.2)
    h.ell((1.0,.46,-.08),(.46,.45,.2),rot=(0,.42,.1),mir=1,col=G,k=.14).ell((1.05,.46,.1),(.3,.3,.13),rot=(0,.42,.1),mir=1,op=1,col='#e9cfc8',k=.06)
    h.eye((.45,.12,.67),.115,(.42,.02,1),w=1.04,hh=.95,iris='#8a5a26',iris2='#3a200c',pr=.5,ir=1.15,rim='#141012',rimw=.36); n=Field(); h.ell((0,-.08,.86),(.185,.31,.17),f=n,col='#1c191c').ell((.09,-.27,.97),(.05,.05,.06),mir=1,f=n,op=1,col='#000000',k=.03); a.sdfbit(n,.0034,420,hd,1); mo=h.snap([(0,-.46,.95),(.12,-.52,.9),(.26,-.48,.76)])
    a.flow=bodyflow(head=h(0,-.05,.95)); a.headscale=(h(0,0,.2),1.4,.27); tf=Field(); rs=np.random.RandomState(5)
    for sx in (1,-1):
        for i in range(9): t=-1.2+i*.36; e=np.array([1.05+np.cos(t)*.2,.46+np.sin(t)*.2,.08]); f=np.array([1.05+np.cos(t)*(.5+rs.rand()*.1),.46+np.sin(t)*.48-.05,.16]); tf.cone(h(sx*e[0],e[1],e[2]),h(sx*f[0],f[1],f[2]),.085*h.H,.018*h.H,k=.006,col=W_)
    a.sdfbit(tf,.0055,900,hd,0,paint=hairpaint(('#cfc9c4','#fbf9f6'),(1,.2,0),f=80,L=.04,amp=.3),comp=.2)
    def paint(a,p,n,c,w,T_):
        q=ax(p); l=h.loc(q); wh=w[:,hd]; nb=fb(p,24,2,5)-.5; nz=fb(p,7,3,2)-.5; c=mix(c,'#7f8087',np.clip(nz,0,1)*.9); c=mix(c,W_,(1-sm(.09,.15,np.linalg.norm((p-[0,.33,.24])*[1,.7,1],axis=1)+nb*.03))*(1-wh)); c=mix(c,W_,sm(-.3,-.75,n[:,1])*(1-wh)*.8); c=mix(c,W_,(1-sm(.24,.36,np.hypot(l[:,0],l[:,1]+.5)+nb*.05))*(l[:,2]>.4)*wh); d,_=polyd(q,mo); return mix(c,'#4a3a3c',(1-sm(.014,.04,d/h.H))*wh)
    a.paint=paint; a.fur=dict(f=75,L=.05,amp=.3); a.meta=dict(kind='quad')
@pet('21','Capybara')
def capy(a):
    b=a.b; B='#9a6a40'; D='#5c3d26'; a.bone('head',(0,.42,.26)); hd=a.bi('head')
    L=qlegs(a,B,D,(.09,(.24,.18),(.15,.17),(.055,.18),(.064,.046,.036)),(.095,(.27,-.2),(.17,-.15),(.11,-.23),(.05,-.19),(.09,.056,.04,.036)),w=.038,shoulder=(.06,.1,.09,.03),haunch=(.075,.13,.11,0),pr=.03); FL,FL2,BL,BL2=L
    b.ell((0,.33,.13),(.15,.155,.18),col=B,k=.1).ell((0,.32,-.04),(.165,.165,.25),col=B,k=.1).ell((0,.34,-.2),(.15,.16,.16),col=B,k=.1).cone((0,.38,.2),(0,.47,.32),.125,.115,col=B,k=.1)
    h=Head(a,(0,.5,.36),.15); h.ell((0,0,0),(.74,.76,.85),col=B,k=.35).cone((0,-.02,.35),(0,-.13,1.0),.62,.54,flat=((1,0,0),.9),col=B,k=.3).ell((.22,-.3,1.22),(.3,.32,.3),mir=1,col=B,k=.2).ell((0,-.6,.85),(.3,.18,.36),col=B,k=.2).ell((.5,.72,-.42),(.17,.19,.09),rot=(-.3,.5,-.2),mir=1,col=D,k=.08).ell((.53,.72,-.35),(.1,.12,.05),rot=(-.3,.5,-.2),mir=1,op=1,col='#3a251a',k=.03).ell((.17,.12,1.5),(.075,.055,.09),rot=(0,0,-.5),mir=1,op=1,col='#1c110c',k=.05)
    h.eye((.5,.33,.32),.135,(1,.04,.55),w=1.12,hh=.62,tilt=-.1,iris='#3a2214',iris2='#160b06',pr=.55,ir=1.25,rim='#20130c',rimw=.4); mo=h.snap([(0,-.18,1.58),(0,-.42,1.55),(.2,-.5,1.45),(.42,-.5,1.15),(.52,-.42,.85)]); og=Field(); og.ell(h(0,.98,-.05),(.075,.066,.075),col='#f58a1c',k=0); a.sdfbit(og,.0055,420,hd,1,paint=lambda a,p,n,c:c*(1-.16*sm(.55,.75,fb(p,160,2,3)))[:,None]); lf=a.solid('#3f9a3a'); st=a.solid('#5a3d22'); q0=np.array(h(0,1.42,-.05)); a.sweep([q0,q0+[0,.02,.004]],(.007,.005),hd,st,seg=5,n=3,g=0); a.sweep([q0+[0,.012,0],q0+[.03,.026,.005],q0+[.06,.018,.008]],(.004,.02,.001),hd,lf,seg=6,n=7,flat=.25,g=0)
    a.flow=bodyflow(head=h(0,-.05,1.6)); a.headscale=(h(0,0,.5),1.5,.24); ck=a.solid('#241a14'); claws(a,.09,.245,(FL2,FL2+1),ck,.038,4,.008,.018,.02); ww=a.solid('#2a1a12'); h.whisk(ww,[[(.3,-.12,1.42),(.55,-.05,1.45),(.8,-.08,1.35)],[(.32,-.22,1.4),(.6,-.24,1.42),(.85,-.34,1.3)]],r=.007)
    def paint(a,p,n,c,w,T_):
        q=ax(p); l=h.loc(q); wh=w[:,hd]; nz=fb(p,8,3,2)-.5; nb=fb(p,24,2,5)-.5; c=mix(c,'#7a4f2e',np.clip(nz,0,1)*.9); c=mix(c,'#c29260',np.clip(-nz,0,1)*.7+sm(-.2,-.8,n[:,1])*.4); c=mix(c,D,sm(1.05,1.4,l[:,2]+nb*.2)*wh*.75); d,_=polyd(q,mo); return mix(c,'#2a170e',(1-sm(.014,.04,d/h.H))*wh)
    a.paint=paint; a.fur=dict(f=85,L=.05,amp=.34); a.meta=dict(kind='quad')
def primate(a,coat,skin,arm,shank,hand,hair=None,tail='#5a3a24',face=None,beard=None,eye='#7a4a1c',ears=True):
    b=a.b; a.bone('head',(0,.55,.17)); hd=a.bi('head')
    L=qlegs(a,coat,hand,(.085,(.4,.14),(.23,.15),(.05,.155),(.05,.036,.028)),(.085,(.37,-.17),(.22,-.09),(.12,-.17),(.045,-.14),(.066,.042,.03,.028)),w=.03,shoulder=(.05,.08,.07,.0),haunch=(.055,.1,.09,0),pr=.022,toes=5); FL,FL2,BL,BL2=L; T=a.bone('tail',(0,.42,-.26)); T2=a.bone('tail2',(0,.44,-.5),'tail')
    b.ell((0,.44,.1),(.115,.125,.12),col=coat,k=.1).ell((0,.42,-.05),(.11,.115,.18),col=coat,k=.1).ell((0,.42,-.17),(.1,.105,.11),col=coat,k=.1).cone((0,.49,.13),(0,.58,.2),.08,.075,col=coat,k=.08); b.tube([(0,.44,-.26),(0,.42,-.42),(0,.55,-.58),(0,.78,-.62),(0,.92,-.5),(0,.86,-.4),(0,.78,-.44)],(.03,.024,.022,.021,.02,.018,.014),n=20,k=.04,part=T,col=tail,kw=.1)
    for q in b.L[-13:]: q.part=T2
    for q in b.L: 
        if q.part in (FL2,) and list(q.r)[2]==0: q.col=f3(*hexc(arm)); q.paint=1
        if q.part in (BL2,) and q.type==1: q.col=f3(*hexc(shank)); q.paint=1
    h=Head(a,(0,.655,.24),.15); h.ell((0,.04,-.05),(.88,.9,.88),col=coat,k=.3).ell((.27,.08,.5),(.4,.36,.36),mir=1,col=skin,k=.15).ell((0,-.36,.6),(.5,.38,.4),col=skin,k=.2).ell((.32,.32,.72),(.26,.1,.14),mir=1,col=skin,k=.12)
    if ears: h.ell((.96,.02,-.08),(.28,.35,.12),rot=(0,.45,-.1),mir=1,col=skin,k=.1).ell((1.0,.02,.02),(.17,.23,.07),rot=(0,.45,-.1),mir=1,op=1,col='#b9806a',k=.03)
    h.eye((.3,.1,.74),.15,(.2,.0,1),w=1.06,hh=.88,iris=eye,iris2='#2a1408',pr=.46,ir=.95,sclera='#f2ece2',rim='#2a1a14',rimw=.24)
    h.ell((.075,-.2,1.0),(.035,.05,.06),rot=(0,0,.3),mir=1,op=1,col='#3a2018',k=.03); mo=h.snap([(0,-.44,1.02),(.2,-.45,.94),(.38,-.36,.78)]); a.flow=bodyflow(head=h(0,-.1,1.0),tail=(0,0,-1)); a.headscale=(h(0,-.05,.3),1.6,.22); return h,hd,mo,(FL,FL2,BL,BL2,T,T2)
from sculpt import f3
@pet('22','Khỉ')
def monkey(a):
    h,hd,mo,L=primate(a,'#7a4a2a','#e8b48c','#7a4a2a','#7a4a2a','#d9a07a',tail='#6a3f24'); tf=Field()
    for i in range(7): t=(i-3)*.075; tf.tube([h(t*1.2,.84,-.12+abs(t)*.3),h(t*1.7,1.0+.03*(3-abs(i-3)),.08),h(t*2.3,.98+.02*(3-abs(i-3)),.36)],(.02,.019,.004),n=5,k=.014,col='#6a3f24')
    a.sdfbit(tf,.0052,420,hd,0,paint=hairpaint(('#4a2a16','#8a5632'),(0,1,.4),f=80,L=.05,amp=.4),comp=.2)
    def paint(a,p,n,c,w,T_):
        q=ax(p); l=h.loc(q); wh=w[:,hd]; nz=fb(p,9,3,2)-.5; sk=c[:,0]>.72; c2=mix(c,'#5a3520',np.clip(nz,0,1)*1.0); c2=mix(c2,'#c79a72',sm(-.2,-.8,n[:,1])*(1-wh)*.6+(1-sm(.07,.13,np.linalg.norm((p-[0,.42,.2])*[1,.7,1],axis=1)))*(1-wh)*.8); c=np.where(sk[:,None],c,c2); c=mix(c,'#f09a86',(1-sm(.1,.28,np.linalg.norm(l-[.52,-.2,.72],axis=1)))*wh*.5); d,_=polyd(q,mo); return mix(c,'#5a2a20',(1-sm(.014,.04,d/h.H))*wh)
    a.paint=paint; a.fur=dict(f=90,L=.04,amp=.26); a.meta=dict(kind='quad')
@pet('29','Voọc chà vá chân nâu')
def douc(a):
    h,hd,mo,L=primate(a,'#8f959c','#eaa766','#f4f1ea','#8a2e22','#26211f',tail='#f4f1ea',eye='#6a3a18',ears=False); FL,FL2,BL,BL2,T,T2=L; bd=Field(); rs=np.random.RandomState(3)
    for i in range(13): t=(i-6)/6; x=t*.72; y=-.42-.24*(1-t*t); bd.tube([h(x,y+.14,.62-.42*t*t),h(x*1.18,y-.05,.66-.5*t*t),h(x*1.34,y-.3-rs.rand()*.1,.52-.5*t*t)],(.026,.026,.004),n=5,k=.012,col='#ffffff')
    a.sdfbit(bd,.0052,760,hd,0,paint=hairpaint(('#dcd8d0','#ffffff'),(0,-1,0),f=80,L=.05,amp=.2),comp=.2)
    def paint(a,p,n,c,w,T_):
        q=ax(p); l=h.loc(q); wh=w[:,hd]; nz=fb(p,9,3,2)-.5; nb=fb(p,28,2,5)-.5; sk=(c[:,0]-c[:,2]>.3)&(c[:,1]>.45); c2=mix(c,'#6f757c',np.clip(nz,0,1)*.8); c2=mix(c2,'#1f1d20',(1-sm(.0,.06,np.abs(p[:,1]-.5)+nb*.02))*(1-wh)*sm(.02,.1,p[:,2])*.9); c2=mix(c2,'#8a2e22',(1-sm(.0,.05,np.abs(p[:,1]-.56)+nb*.02))*(1-wh)*sm(.05,.13,p[:,2])); c2=mix(c2,'#2a2628',np.clip(w[:,BL]+w[:,BL+1],0,1)*sm(.27,.33,p[:,1]+nb*.02)*.9); c2=mix(c2,'#1f1d20',sm(.6,.8,l[:,1])*wh); c2=mix(c2,'#8a2e22',(1-sm(.06,.16,np.abs(l[:,1]-.52)))*wh*(l[:,2]>.1)); c=np.where(sk[:,None]&(wh>.3)[:,None],c,c2)
        for e in a.eyes: d=np.hypot((l[:,0]-.3)/1.2,l[:,1]-.1); c=mix(c,'#a9b8c8',(1-sm(.2,.27,d))*(l[:,2]>.5)*wh*.8)
        d,_=polyd(q,mo); c=mix(c,'#fbf6ee',(1-sm(.14,.24,np.hypot(l[:,0]*.75,l[:,1]+.42)))*(l[:,2]>.5)*wh*.85); return mix(c,'#5a2a20',(1-sm(.014,.04,d/h.H))*wh)
    a.paint=paint; a.fur=dict(f=90,L=.04,amp=.22); a.meta=dict(kind='quad')
@pet('23','Trâu')
def buffalo(a):
    b=a.b; G='#4f5057'; D='#2b2b31'; a.bone('neck',(0,.62,.3)); a.bone('head',(0,.7,.48),'neck'); hd=a.bi('head'); nk=a.bi('neck'); FL,FL2=a.leg('F',(.13,.5,.24),(.13,.28,.25)); BL,BL2=a.leg('B',(.13,.52,-.3),(.14,.34,-.25)); T=a.bone('tail',(0,.66,-.48)); T2=a.bone('tail2',(0,.42,-.53),'tail')
    b.ell((0,.58,.2),(.19,.21,.22),col=G,k=.12).ell((0,.55,-.05),(.215,.205,.3),col=G,k=.12).ell((0,.6,-.3),(.18,.17,.18),col=G,k=.12).ell((.1,.5,.23),(.08,.15,.12),mir=1,col=G,k=.07).ell((.1,.5,-.3),(.09,.17,.14),mir=1,col=G,k=.07).cone((0,.62,.26),(0,.72,.48),.15,.115,flat=((1,0,0),.8),part=nk,col=G,k=.1,kw=.14)
    b.cone((.12,.48,.24),(.125,.28,.25),.08,.055,mir=1,sided=1,part=FL,col=G,k=.05).cone((.125,.28,.25),(.125,.08,.25),.052,.042,mir=1,sided=1,part=FL2,col=G,k=.02,kw=.06).cone((.125,.07,.255),(.125,-.005,.268),.048,.062,mir=1,sided=1,part=FL2,col='#201d1e',k=.008)
    b.cone((.12,.5,-.3),(.135,.34,-.25),.11,.07,mir=1,sided=1,part=BL,col=G,k=.06).cone((.135,.34,-.25),(.125,.2,-.34),.062,.045,mir=1,sided=1,part=BL2,col=G,k=.03,kw=.06).cone((.125,.2,-.34),(.125,.08,-.31),.044,.04,mir=1,sided=1,part=BL2,col=G,k=.02).cone((.125,.07,-.305),(.125,-.005,-.292),.048,.062,mir=1,sided=1,part=BL2,col='#201d1e',k=.008); ground(a)
    b.tube([(0,.68,-.46),(0,.56,-.53),(0,.36,-.53)],(.026,.017,.014),n=7,k=.03,part=T,col=G)
    for q in b.L[-3:]: q.part=T2
    tt=Field(); 
    for i in range(6): t=i/6*2*np.pi; tt.tube([(np.cos(t)*.006,.38,-.53+np.sin(t)*.006),(np.cos(t)*.022,.3,-.53+np.sin(t)*.022),(np.cos(t)*.012,.21,-.53+np.sin(t)*.012)],(.01,.016,.003),n=5,k=.008,col=D)
    a.sdfbit(tt,.0055,260,T2,0,paint=hairpaint(('#17161a','#3a3a42')))
    h=Head(a,(0,.76,.56),.17,tilt=.42); h.ell((0,0,-.05),(.72,.7,.75),col=G,k=.3).ell((.3,-.34,.2),(.3,.42,.55),mir=1,col=G,k=.25).cone((0,.02,.3),(0,-.06,1.45),.56,.38,col=G,k=.25).ell((0,-.1,1.55),(.46,.37,.32),col=D,k=.2,kc=.2).ell((0,-.42,1.45),(.3,.16,.26),col=D,k=.12).ell((.22,.02,1.82),(.1,.1,.1),mir=1,op=1,col='#0c0b0d',k=.05)
    h.cone((.62,.2,-.2),(1.12,.05,-.28),.12,.24,flat=((0,.6,1),.35),mir=1,col=G,k=.12).cone((1.12,.05,-.28),(1.62,-.12,-.36),.24,.04,flat=((0,.6,1),.35),mir=1,col=G,k=.02)
    h.eye((.52,.16,.34),.15,(1,.08,.5),w=1.08,hh=.82,tilt=-.05,iris='#4a2a18',iris2='#180c06',shape='bar',pr=.5,ir=1.25,rim='#121013',rimw=.4); mo=h.snap([(0,-.3,1.85),(.22,-.32,1.72),(.38,-.3,1.4),(.42,-.24,1.1)])
    hn=a.tile(48,110,lambda u,v:(np.array([.40,.37,.36])*(1-v)[...,None]+np.array([.15,.14,.16])*v[...,None])*(1-.28*(np.sin(v*78)*.5+.5)*(1-.6*v))[...,None]); a.sweep(h.P([(.34,.5,-.12),(.85,.72,-.3),(1.45,.78,-.72),(1.82,.86,-1.4),(1.72,1.05,-2.0),(1.42,1.25,-2.35)]),np.array((.23,.22,.18,.13,.08,.012))*h.H,hd,hn,g=1,seg=10,n=22,flat=.62,mir=True)
    a.flow=bodyflow(head=h(0,0,1.8)); a.headscale=(h(0,-.05,.7),1.5,.28)
    def paint(a,p,n,c,w,T_):
        q=ax(p); l=h.loc(q); wh=w[:,hd]; nz=fb(p,6,3,2)-.5; nb=fb(p,26,2,5)-.5; c=mix(c,'#6b6b70',np.clip(nz,0,1)*.7); c=mix(c,D,np.clip(-nz,0,1)*.6); c=mix(c,'#8a8580',sm(-.2,-.8,n[:,1])*(1-wh)*.35); c=mix(c,'#c9c2b6',(1-sm(.0,.03,np.abs(p[:,1]-.47-.35*np.abs(p[:,0])+.3*(p[:,2]-.42))+nb*.02))*(p[:,2]>.28)*(n[:,2]>.0)*(1-wh)*.75); c=mix(c,'#b9b2a6',sm(.09,.11,p[:,1]+nb*.01)*(1-sm(.19,.24,p[:,1]+nb*.02))*.55); d,_=polyd(q,mo); return mix(c,'#0f0d10',(1-sm(.014,.04,d/h.H))*wh)
    a.paint=paint; a.fur=dict(f=100,L=.03,amp=.16); a.meta=dict(rough=.75,kind='walk')
