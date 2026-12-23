from lib import *
from pets2 import hairpaint
from pets3 import scale,claws
def fcol(c1,c2=None,tip=None,shaft='#ffffff',bar=0):
    c1=hexc(c1); c2=hexc(c2) if c2 else c1; tip=hexc(tip) if tip else None; sh=hexc(shaft)
    def f(u,v):
        c=c1*(1-v)[...,None]+c2*v[...,None]; x=np.abs(u-.5)*2; c=c*(.9+.1*np.sin((v*26+x*5)*np.pi))[...,None]; c=c*(1-.22*x**2)[...,None]
        if bar: c=c*(1-.55*sm(.2,.6,np.sin(v*np.pi*bar)))[...,None]
        if tip is not None: k=sm(.62,.95,v+x*.12); c=c*(1-k)[...,None]+tip*k[...,None]
        k=(1-sm(.03,.09,x))*(1-.6*v); return c*(1-.35*k)[...,None]+sh*(.35*k)[...,None]
    return f
def feather(a,b0,d,L,w,nr,tile,part,droop=0,n=6,curve=(0,0,0)):
    """lông vũ: dải dẹt, gốc hẹp, đầu tròn"""
    d=nrm(d); nr=nrm(np.array(nr)-np.dot(nr,d)*d); s=np.cross(d,nr); V=[];UV=[];fc=[]
    for i in range(n+1):
        t=i/n; wd=w*(np.sin(np.pi*min(1,.18+.82*t)**.75)*.9+.12)*(1 if t<.98 else .55); c=np.array(b0)+d*L*t-nr*droop*t*t+np.array(curve)*t*t
        for k in (-1,0,1): V.append(c+s*wd*.5*k+nr*(.0 if k else wd*.07)); UV.append(((k+1)/2,t))
    for i in range(n):
        for k in range(2): q=i*3+k; fc+=[(q,q+1,q+4),(q,q+4,q+3)]
    V=np.array(V); a.param(V,fc,UV,part,tile,2,dbl=True); 
def wings(a,S,T,rows,up=(0,1,0),drop=.0):
    """cánh dang ngang theo x. rows=[(số lông, chỗ bắt đầu, chỗ hết (0..1 dọc cánh), dài đầu, dài cuối, rộng, ô màu, lùi z, quạt đầu, quạt cuối, cao)]"""
    W1,W2=a.bi('wingL'),a.bi('wing2L')
    for sx in (1,-1):
        o=0 if sx>0 else 1
        for (n,u0,u1,l0,l1,w,tl,dz,f0,f1,hy) in rows:
            for i in range(n):
                t=i/(n-1); u=u0+(u1-u0)*t; ang=f0+(f1-f0)*t; p=np.array(S)*(1-u)+np.array(T)*u; p=p+[0,hy+.012*np.sin(u*np.pi),dz]; d=np.array([np.sin(ang),drop,-np.cos(ang)]); L=l0+(l1-l0)*t; m=np.array([sx,1,1]); feather(a,p*m,d*m,L,w,up,tl,(W1 if u<.5 else W2)+o,droop=L*.1)
@pet('11','Vịt con')
def duck(a):
    b=a.b; Y='#ffd34d'; O='#f58a1f'; a.bone('head',(0,.38,.1)); hd=a.bi('head'); BL=a.bone('BL',(.06,.16,0)); a.bone('BR',(-.06,.16,0)); WL=a.bone('wingL',(.13,.33,.07)); a.bone('wingR',(-.13,.33,.07)); T=a.bone('tail',(0,.3,-.18))
    b.ell((0,.25,-.03),(.165,.15,.215),col=Y,k=.1).ell((0,.27,.09),(.14,.15,.12),col=Y,k=.1).cone((0,.3,-.18),(0,.4,-.32),.08,.014,part=T,col=Y,k=.06,kw=.08).cone((0,.32,.09),(0,.46,.13),.105,.09,col=Y,k=.08,part=0)
    b.cone((.145,.31,.06),(.155,.24,-.14),.075,.03,flat=((1,.15,0),.42),mir=1,sided=1,part=WL,col=Y,k=.012,kw=.02).cone((.15,.26,-.1),(.155,.27,-.2),.035,.01,flat=((1,.15,0),.5),mir=1,sided=1,part=WL,col=Y,k=.02,kw=.02)
    b.cone((.06,.14,0),(.062,.03,.0),.022,.016,mir=1,sided=1,part=BL,col=O,k=.025,kc=.01,kw=.03)
    for t in (-1,0,1): b.cone((.062,.016,.0),(.062+t*.04,.012,.095-abs(t)*.014),.013,.011,mir=1,sided=1,part=BL,col=O,k=.012)
    b.ell((.062,.011,.045),(.04,.008,.045),mir=1,sided=1,part=BL,col=O,k=.012); ground(a,.002)
    h=Head(a,(0,.54,.15),.13); h.ell((0,0,0),(.98,.97,1.02),col=Y,k=.3).ell((.45,-.3,.35),(.42,.38,.42),mir=1,col=Y,k=.2)
    for i,(x,z) in enumerate(((-.05,-.1),(.06,-.02),(0,.08))): h.cone((x,.9,z),(x*2.4,1.22+.05*i,z-.12),.05,.01,col=Y,k=.05)
    h.eye((.6,.16,.62),.16,(.9,.1,.75),w=1,hh=1,iris='#1a100c',iris2='#0c0807',pr=.6,ir=1.5,rim='#6a4a14',rimw=.14,sclera='#0c0807')
    bl=Field(); h.cone((0,-.13,.78),(0,-.26,1.46),.33,.3,f=bl,flat=((0,1,.2),.42),col=O,k=0).cone((0,-.05,.8),(0,-.18,1.2),.17,.08,f=bl,col=O,k=.12).cone((0,-.36,.75),(0,-.4,1.3),.24,.2,f=bl,flat=((0,1,.12),.3),col='#e0741a',k=.01).ell((.1,-.04,1.14),(.035,.04,.07),mir=1,f=bl,op=1,col='#7a3a10',k=.02); a.sdfbit(bl,.003,700,hd,1)
    a.flow=lambda a,p,n,w:np.array([0,-.35,-1],np.float32)*np.ones_like(p); a.headscale=(h(0,0,.3),1.4,.17); a.h=.0052
    def paint(a,p,n,c,w,T_):
        l=h.loc(ax(p)); wh=w[:,hd]; or_=(c[:,0]-c[:,1]>.35); nz=fb(p,8,3,2)-.5; c2=mix(c,'#f2ab2e',sm(.3,.9,n[:,1]+nz*.6)*.4); c2=mix(c2,'#fff2b8',sm(-.1,-.7,n[:,1])*.6); c2=mix(c2,'#ffb0a0',(1-sm(.12,.26,np.linalg.norm(l-[.55,-.22,.72],axis=1)))*wh*.5); return np.where(or_[:,None],c,c2)
    a.paint=paint; a.fur=dict(f=95,L=.03,amp=.24); a.meta=dict(kind='waddle')
@pet('12','Heo con')
def pig(a):
    b=a.b; P='#f3b3aa'; D='#ea938f'; a.bone('head',(0,.4,.24)); hd=a.bi('head'); T=a.bone('tail',(0,.42,-.3))
    L=qlegs(a,P,P,(.09,(.26,.17),(.17,.16),(.06,.17),(.066,.05,.04)),(.092,(.28,-.19),(.18,-.14),(.13,-.23),(.06,-.2),(.085,.056,.042,.04)),w=.034,hoof=True,shoulder=(.06,.1,.08,.02),haunch=(.07,.12,.1,0)); FL,FL2,BL,BL2=L
    for x,z,q in ((.09,.18,FL2),(.092,-.19,BL2)):
        for t in (-1,1): b.cone((x+t*.017,.045,z),(x+t*.019,.0,z+.022),.024,.028,mir=1,sided=1,part=q,col='#8a5a52',k=.006,kc=.006)
    b.ell((0,.34,.12),(.158,.165,.18),col=P,k=.1).ell((0,.33,-.04),(.165,.165,.24),col=P,k=.1).ell((0,.35,-.18),(.155,.155,.15),col=P,k=.1); ground(a)
    cu=a.solid('#ee9f9a'); th=np.linspace(0,4.2*np.pi,22); a.sweep([(np.sin(t)*.03*(.5+i/30),.42+np.cos(t)*.03*(.5+i/30),-.31-i*.0042) for i,t in enumerate(th)],(.014,.013,.01,.005),T,cu,g=0,seg=6,n=44)
    h=Head(a,(0,.46,.33),.16); h.ell((0,0,0),(.92,.84,.86),col=P,k=.35).ell((.46,-.36,.22),(.44,.4,.46),mir=1,col=P,k=.25).cone((0,-.08,.45),(0,-.16,.86),.52,.34,col=P,k=.2).ell((0,-.56,.62),(.26,.18,.26),col=P,k=.15)
    h.cone((.52,.62,.02),(.92,.86,.56),.33,.13,flat=((.3,-.9,.9),.26),mir=1,col=P,k=.12).cone((.58,.6,.16),(.9,.76,.6),.2,.08,flat=((.3,-.9,.9),.34),mir=1,op=1,col='#e58a88',k=.04)
    sn=Field(); h.cone((0,-.16,.92),(0,-.17,1.24),.36,.38,f=sn,flat=((0,1,0),.84),col=D,k=0); sn.box(h(0,-.17,1.67),(.1,.1,.35*h.H),.002,op=1,k=.014); h.ell((.14,-.16,1.33),(.07,.11,.12),mir=1,f=sn,op=1,col='#8a4444',k=.03); a.sdfbit(sn,.0034,420,hd,1,paint=lambda a,p,n,c:c*(1-.12*fb(p,60,2,3))[:,None])
    h.eye((.4,.16,.68),.135,(.42,.05,1),w=1.06,hh=.92,iris='#5a86b8',iris2='#24405e',pr=.52,ir=1.15,rim='#a85a58',rimw=.3); mo=h.snap([(0,-.5,1.02),(.2,-.56,.92),(.42,-.5,.72),(.56,-.36,.6)])
    a.flow=bodyflow(head=h(0,-.16,1.3)); a.headscale=(h(0,0,.4),1.5,.22)
    def paint(a,p,n,c,w,T_):
        q=ax(p); l=h.loc(q); wh=w[:,hd]; nz=fb(p,6,3,2)-.5; hf=c[:,0]<.65; c2=mix(c,'#fbd6cb',sm(-.1,-.7,n[:,1])*.8); c2=mix(c2,'#e99a95',np.clip(nz,0,1)*.7+sm(.75,1.2,l[:,1])*wh*.4); c2=mix(c2,'#f08a88',(1-sm(.12,.34,np.linalg.norm(l-[.62,-.18,.6],axis=1)))*wh*.55); d,_=polyd(q,mo); c2=mix(c2,'#8a3f3c',(1-sm(.014,.04,d/h.H))*wh); return np.where(hf[:,None],c,c2)
    a.paint=paint; a.fur=dict(f=120,L=.02,amp=.09); a.meta=dict(rough=.7)
@pet('13','Rùa')
def turtle(a):
    b=a.b; G='#4d6b33'; Y='#d9c95a'; a.bone('head',(0,.17,.26)); hd=a.bi('head'); FL=a.bone('FL',(.17,.14,.18)); a.bone('FR',(-.17,.14,.18)); BL=a.bone('BL',(.16,.13,-.2)); a.bone('BR',(-.16,.13,-.2)); T=a.bone('tail',(0,.12,-.3))
    b.ell((0,.14,0),(.21,.06,.28),col=G,k=.03).cone((0,.16,.2),(0,.23,.37),.075,.062,col=G,k=.05,part=hd,kw=.08)
    b.cone((.17,.14,.18),(.27,.085,.25),.058,.046,mir=1,sided=1,part=FL,col=G,k=.03,kw=.05).cone((.27,.085,.25),(.315,.02,.31),.044,.036,flat=((-.15,1,-.1),.6),mir=1,sided=1,part=FL,col=G,k=.02)
    b.cone((.16,.13,-.2),(.25,.08,-.27),.058,.046,mir=1,sided=1,part=BL,col=G,k=.03,kw=.05).cone((.25,.08,-.27),(.295,.02,-.29),.044,.036,flat=((-.15,1,.05),.6),mir=1,sided=1,part=BL,col=G,k=.02).cone((0,.12,-.28),(0,.06,-.42),.03,.006,part=T,col=G,k=.03,kw=.04); ck=a.solid('#e8dcb0')
    for t in range(4): u=(t-1.5)*.42+.65; e=np.array([.315+np.sin(u)*.027,.016,.31+np.cos(u)*.027]); a.sweep([e,e+[np.sin(u)*.016,-.004,np.cos(u)*.016],e+[np.sin(u)*.03,-.013,np.cos(u)*.03]],(.009,.007,.001),(FL,FL+1),ck,seg=5,n=4,mir=True); u=(t-1.5)*.42+1.7; e=np.array([.295+np.sin(u)*.027,.016,-.29+np.cos(u)*.027]); a.sweep([e,e+[np.sin(u)*.016,-.004,np.cos(u)*.016],e+[np.sin(u)*.03,-.013,np.cos(u)*.03]],(.009,.007,.001),(BL,BL+1),ck,seg=5,n=4,mir=True)
    ground(a,.003); h=Head(a,(0,.26,.43),.092); h.ell((0,0,0),(.82,.74,1.05),col=G,k=.3).cone((0,-.05,.5),(0,-.14,1.1),.55,.32,col=G,k=.3); h.eye((.56,.2,.58),.215,(1,.15,.75),w=1.05,hh=.9,iris='#c8d44a',iris2='#5a6a1a',shape='round',pr=.42,ir=1.1,rim='#1a2412',rimw=.3); mo=h.snap([(0,-.26,1.38),(.22,-.3,1.2),(.5,-.28,.8),(.72,-.16,.4)])
    sd=np.array([[0,.255],[0,.135],[0,.0],[0,-.135],[0,-.25]]+[[x*.165,z] for x in (1,-1) for z in (.19,.065,-.068,-.19)]+[[np.sin(t)*.275,np.cos(t)*.335] for t in np.linspace(0,2*np.pi,24,endpoint=False)+.13],np.float32)
    def shell(a,p,n,c):
        q=p[:,[0,2]]; d=np.linalg.norm(q[:,None,:]-sd[None],axis=2); o=np.sort(d,1); d1,d2=o[:,0],o[:,1]; id_=d.argmin(1); e=d2-d1; nz=fb(p,18,3,4)-.5; r=np.sin(d1*150+nz*4)*.5+.5; c=hexc('#5a6a2e')*np.ones_like(p); c=mix(c,'#8a8f3a',r*.45*sm(.0,.03,e)); c=mix(c,'#c9b84e',(1-sm(.0,.05,d1+nz*.03))*.55); c=mix(c,'#2c3418',1-sm(.004,.014,e)); return mix(c,'#d8b84a',(id_>12)*(1-sm(.01,.03,np.abs(d1-.02)))*.6)
    sh=Field(); sh.ell((0,.15,-.01),(.262,.185,.325),k=0,col='#5a6a2e').tor((0,.155,-.01),.0,.0,k=0); sh.L=sh.L[:1]; sh.ell((0,.152,-.01),(.285,.03,.348),k=.03,col='#5a6a2e'); sh.box((0,.02,0),(.6,.112,.6),.001,op=1,k=.01); a.sdfbit(sh,.0062,2400,0,0,paint=shell)
    pl=Field(); pl.ell((0,.125,-.01),(.225,.05,.29),k=0,col=Y); a.sdfbit(pl,.008,420,0,0,paint=lambda a,p,n,c:mix(c,'#5a4a1c',sm(.5,.6,fb(p,14,2,6))*.6)); a.flow=bodyflow(head=h(0,0,1.3)); a.headscale=(h(0,0,.2),1.6,.14); a.h=.0055
    def paint(a,p,n,c,w,T_):
        q=ax(p); l=h.loc(q); wh=w[:,hd]; c=scale(p,c,46,.22); f=np.maximum(stripes(l[:,1]*1.5+l[:,0]*.5+.1,.2,.2)*wh*(l[:,2]<1.2),stripes(np.linalg.norm(p[:,[0,2]],axis=1)*20+p[:,1]*20,.22,.2)*(1-wh)); c=mix(c,Y,f*.8); c=mix(c,'#d8402a',(1-sm(.1,.2,np.hypot((l[:,2]-.02)*.45,l[:,1]-.16)))*(l[:,0]>.45)*wh); c=mix(c,Y,sm(-.3,-.8,n[:,1])*.5); d,_=polyd(q,mo); return mix(c,'#1a2010',(1-sm(.02,.055,d/h.H))*wh)
    a.paint=paint; a.fur=None; a.meta=dict(rough=.65,kind='crawl')
@pet('14','Ếch xanh')
def frog(a):
    b=a.b; G='#58c23a'; O='#f58a22'; W_='#f6f2dc'; a.bone('head',(0,.2,.06)); hd=a.bi('head'); FL=a.bone('FL',(.1,.15,.1)); a.bone('FR',(-.1,.15,.1)); BL=a.bone('BL',(.09,.13,-.17)); a.bone('BR',(-.09,.13,-.17))
    b.ell((0,.165,-.06),(.13,.1,.2),rot=(-.38,0,0),col=G,k=.08).ell((0,.15,.03),(.12,.1,.12),col=G,k=.08)
    b.cone((.085,.13,-.17),(.2,.125,-.03),.056,.036,mir=1,sided=1,part=BL,col=G,k=.04,kw=.06).cone((.2,.125,-.03),(.16,.05,-.2),.036,.024,mir=1,sided=1,part=BL,col=G,k=.012).cone((.16,.04,-.2),(.2,.022,-.05),.022,.016,mir=1,sided=1,part=BL,col=O,k=.012)
    b.cone((.09,.15,.09),(.15,.085,.13),.036,.025,mir=1,sided=1,part=FL,col=G,k=.03,kw=.05).cone((.15,.085,.13),(.135,.022,.19),.024,.016,mir=1,sided=1,part=FL,col=O,k=.015,kc=.03)
    for t in range(4): d=(t-1.5)*.42; e=np.array([.2+np.sin(d+.15)*.075,.011,-.045+np.cos(d+.15)*.075]); b.cone((.2,.018,-.045),e,.009,.006,mir=1,sided=1,part=BL,col=O,k=.006).ell(e,(.015,.01,.015),mir=1,sided=1,part=BL,col=O,k=.004); e=np.array([.135+np.sin(d+.25)*.055,.011,.195+np.cos(d+.25)*.055]); b.cone((.135,.018,.195),e,.008,.006,mir=1,sided=1,part=FL,col=O,k=.006).ell(e,(.014,.01,.014),mir=1,sided=1,part=FL,col=O,k=.004)
    ground(a,.002); h=Head(a,(0,.24,.14),.14); h.ell((0,0,.05),(1.,.6,.92),col=G,k=.35).ell((0,-.14,.55),(.68,.38,.52),col=G,k=.3)
    h.eye((.62,.42,.22),.335,(1,.12,.62),w=.96,hh=.94,iris='#e8261a',iris2='#9a0c0c',shape='slit',pr=.5,ir=1.2,rim='#2a4a12',rimw=.16,lid=1.13,lidcol=G,lidk=.18); mo=h.snap([(0,-.2,1.2),(.3,-.2,1.08),(.62,-.2,.78),(.9,-.14,.3),(.98,-.04,-.05)])
    a.flow=None; a.headscale=(h(0,0,.2),1.35,.2); a.h=.0048
    def paint(a,p,n,c,w,T_):
        q=ax(p); l=h.loc(q); wh=w[:,hd]; or_=(c[:,0]>.8); nz=fb(p,14,3,2)-.5; c2=mix(c,'#3a9a2c',sm(.35,.95,n[:,1]+nz*.5)*.35); d,_=polyd(q,mo); lo=(l[:,1]<-.2-.0*l[:,2])*sm(.0,-.12,l[:,1]+.16)*wh; c2=mix(c2,W_,np.clip(lo+sm(-.25,-.6,n[:,1])*(1-w[:,BL]-w[:,BL+1]),0,1)); fl=sm(.085,.11,q[:,0])*sm(.178,.165,p[:,1]+nz*.02)*sm(.065,.08,p[:,1])*sm(.07,.04,p[:,2]+nz*.03)*sm(-.22,-.19,p[:,2])*(1-wh)*(1-np.clip((w[:,BL]+w[:,BL+1])*1.5,0,1)); c2=mix(c2,'#2f6fd0',fl); c2=mix(c2,'#ffe04a',fl*stripes(p[:,2]*26,.28,.2)); c2=mix(c2,'#1e4a12',(1-sm(.014,.04,d/h.H))*wh); c2=mix(c2,'#1c3a10',(1-sm(.03,.055,np.hypot(l[:,0]-.13,l[:,1]-.12)))*(l[:,2]>.8)*wh); return np.where(or_[:,None],c,c2)
    a.paint=paint; a.fur=None; a.meta=dict(rough=.35,kind='hop')
