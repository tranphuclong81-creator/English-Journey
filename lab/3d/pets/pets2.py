from lib import *
HP=np.pi/2
@pet('2','Thỏ trắng')
def rabbit(a):
    b=a.b; Wt='#f7f3ee'; a.bone('head',(0,.4,.16)); hd=a.bi('head'); FL,FL2=a.leg('F',(.06,.24,.13),(.06,.14,.15)); BL,BL2=a.leg('B',(.11,.22,-.18),(.115,.08,-.2)); T=a.bone('tail',(0,.24,-.36)); ER=a.bone('earL',(.05,.6,.2),'head'); a.bone('earR',(-.05,.6,.2),'head')
    b.ell((0,.26,-.12),(.17,.19,.24),col=Wt,k=.08).ell((0,.29,.08),(.125,.155,.14),col=Wt,k=.1).ell((.105,.2,-.17),(.085,.15,.155),mir=1,sided=1,part=BL,col=Wt,k=.05,kw=.1)
    b.cone((.112,.05,-.24),(.115,.034,-.03),.045,.034,mir=1,sided=1,part=BL2,col=Wt,k=.05,kw=.05); 
    for i in range(3): b.ell((.115+(i-1)*.02,.03,.0),(.013,.022,.03),mir=1,sided=1,part=BL2,col=Wt,k=.012)
    b.cone((.058,.25,.12),(.06,.14,.155),.05,.034,mir=1,sided=1,part=FL,col=Wt,k=.04).cone((.06,.14,.155),(.06,.045,.17),.032,.027,mir=1,sided=1,part=FL2,col=Wt,k=.02,kw=.05); paws(a,b,.06,.19,.028,Wt,FL2,w=.03)
    b.ell((0,.25,-.38),(.07,.07,.06),part=T,col='#ffffff',k=.03,kw=.04).cone((0,.32,.08),(0,.45,.18),.11,.09,col=Wt,k=.08)
    h=Head(a,(0,.52,.22),.145)
    h.ell((0,.02,-.05),(.8,.86,.95),col=Wt,k=.35).ell((0,-.18,.62),(.47,.46,.5),col=Wt,k=.35).ell((.36,-.34,.4),(.34,.34,.42),mir=1,col=Wt,k=.2).ell((.13,-.36,.98),(.17,.17,.18),mir=1,col=Wt,k=.08).ell((0,-.56,.82),(.16,.12,.16),col=Wt,k=.1)
    e=dict(mir=1,sided=1,part=ER); 
    ax_=[(.27,.6,-.28),(.36,1.05,-.36),(.42,1.5,-.44),(.48,1.95,-.54),(.52,2.36,-.64)]; ar=(.17,.255,.285,.22,.09)
    for i in range(4): b.cone(h(*ax_[i]),h(*ax_[i+1]),ar[i]*h.H,ar[i+1]*h.H,flat=((.25,.12,1),.36),col=Wt,k=.014,kw=.05,**e)
    for i in range(1,4): p0,p1=np.array(ax_[i])+[.012,0,.105],np.array(ax_[i+1])+[.0,-.12 if i==3 else 0,.1]; b.cone(h(*p0),h(*p1),(.13,.185,.13)[i-1]*h.H,(.185,.13,.05)[i-1]*h.H,flat=((.25,.12,1),.5),op=1,col='#f0b6b2',k=.006,**e)
    h.eye((.6,.1,.38),.19,(1,.06,.5),w=1.05,hh=.92,tilt=.1,iris='#5a2f22',iris2='#2a120d',pr=.62,ir=1.2,rim='#d9a6a0',rimw=.22)
    n=Field(); h.ell((0,-.12,1.13),(.1,.06,.05),f=n,col='#ee9ba0').cone((0,-.13,1.13),(0,-.22,1.11),.045,.02,f=n,col='#ee9ba0',k=.05).ell((.05,-.13,1.18),(.03,.016,.03),mir=1,f=n,op=1,col='#8a4a4e',k=.02); a.sdfbit(n,.002,240,hd,1)
    ww=a.solid('#ffffff'); h.whisk(ww,[[(.2,-.3,1.08),(.6,-.2,1.05),(1.05,-.2,.8)],[(.22,-.38,1.05),(.62,-.4,1.0),(1.05,-.5,.75)],[(.2,-.44,1.0),(.55,-.56,.95),(.95,-.78,.7)]],r=.009)
    mo=h.snap([(0,-.22,1.13),(0,-.4,1.12),(.1,-.47,1.06),(.2,-.45,.96)])
    a.flow=bodyflow(head=h(0,-.12,1.15),tail=(0,.3,-1)); a.headscale=(h(0,-.05,.4),1.7,.2)
    def paint(a,p,n,c,w,T_):
        q=ax(p); l=h.loc(q); wh=w[:,hd]; nz=fb(p,6,3,2)-.5; c=mix(c,'#e3dcd6',sm(.15,-.9,n[:,1])*.55); c=mix(c,'#efe2da',(nz>0)*nz*1.2); c=mix(c,'#f3c9c4',(1-sm(.1,.3,np.hypot(l[:,1]+.2,l[:,2]-1.1)))*wh*.45)
        d,_=polyd(q,mo); c=mix(c,'#a05a58',(1-sm(.012,.032,d/h.H))*wh); return c
    a.paint=paint; a.fur=dict(f=95,L=.04,amp=.13); a.h=.0055; a.meta=dict(kind='hop')

@pet('1','Chuột nhắt')
def mouse(a):
    b=a.b; G='#8f8278'; Lt='#efe5da'; P='#eab0a8'; a.bone('head',(0,.2,.1)); hd=a.bi('head'); FL,FL2=a.leg('F',(.06,.12,.1),(.06,.07,.12)); BL,BL2=a.leg('B',(.09,.12,-.12),(.1,.04,-.12)); T=a.bone('tail',(0,.1,-.26)); T2=a.bone('tail2',(0,.05,-.48),'tail')
    b.ell((0,.175,-.07),(.135,.145,.2),col=G,k=.08).ell((0,.17,.08),(.1,.115,.12),col=G,k=.08).ell((.09,.12,-.13),(.055,.085,.09),mir=1,sided=1,part=BL,col=G,k=.04,kw=.06)
    b.cone((.1,.025,-.15),(.105,.016,-.02),.018,.014,mir=1,sided=1,part=BL2,col=P,k=.02,kw=.03).cone((.055,.13,.1),(.055,.03,.14),.03,.012,mir=1,sided=1,part=FL,col=G,k=.03,kw=.05)
    for i in range(4): t=(i-1.5)*.011; b.cone((.105+t*.6,.013,-.025),(.105+t*1.6,.009,.018),.007,.004,mir=1,sided=1,part=BL2,col=P,k=.004,kw=.02); b.cone((.055+t*.5,.02,.142),(.055+t*1.5,.009,.172),.006,.004,mir=1,sided=1,part=FL2,col=P,k=.004,kw=.02)
    b.tube([(0,.11,-.25),(0,.05,-.38),(0,.03,-.52),(0,.07,-.68),(0,.17,-.8),(0,.27,-.82)],(.024,.018,.013,.01,.007,.004),n=16,k=.02,part=T,col=P,kw=.04)
    for q in b.L[-9:]: q.part=T2
    h=Head(a,(0,.24,.2),.115)
    h.ell((0,0,0),(.85,.82,1.0),col=G,k=.35).cone((0,-.08,.5),(0,-.27,1.42),.56,.15,col=G,k=.3).ell((.13,-.36,1.2),(.15,.13,.18),mir=1,col=Lt,k=.08)
    h.ell((.86,.86,-.3),(.64,.68,.15),rot=(-.12,.42,-.3),mir=1,col=G,k=.12).ell((.89,.88,-.16),(.52,.56,.12),rot=(-.12,.42,-.3),mir=1,op=1,col='#f0b8b0',k=.04)
    h.eye((.45,.14,.66),.2,(.9,.25,.9),w=1.,hh=1.,iris='#1c1210',iris2='#0c0807',pr=.6,ir=1.5,rim='#2a1c18',rimw=.18,sclera='#0c0807')
    n=Field(); h.ell((0,-.24,1.56),(.12,.1,.09),f=n,col='#ef8f94').ell((.06,-.26,1.63),(.025,.03,.04),mir=1,f=n,op=1,col='#6a2a30',k=.02); a.sdfbit(n,.0018,220,hd,1)
    ww=a.solid('#2e2620'); h.whisk(ww,[[(.16,-.28,1.38),(.65,-.05,1.4),(1.35,.1,1.05)],[(.18,-.34,1.34),(.7,-.28,1.32),(1.45,-.3,.95)],[(.17,-.4,1.28),(.62,-.5,1.22),(1.25,-.72,.9)]],r=.009)
    tw=Field(); tw.box(h(0,-.56,1.24),(.05*h.H,.09*h.H,.025*h.H),.012*h.H,col='#fff8e6',k=0); a.sdfbit(tw,.0014,60,hd,1)
    mo=h.snap([(0,-.36,1.5),(.04,-.46,1.4),(.16,-.5,1.2),(.28,-.42,1.0)])
    a.flow=bodyflow(head=h(0,-.24,1.55),tail=(0,0,-1)); a.headscale=(h(0,-.1,.6),1.6,.18); a.h=.0045
    def paint(a,p,n,c,w,T_):
        q=ax(p); l=h.loc(q); wh=w[:,hd]; wt=np.clip(w[:,T]+w[:,T2],0,1); body=1-wt; nz=fb(p,9,3,2)-.5; pk=c[:,0]-c[:,2]>.22
        c2=mix(c,'#6b5e55',sm(.2,.3,p[:,1]+nz*.05)*(1-wh)*body*.5); c2=mix(c2,Lt,sm(-.15,-.6,n[:,1])*body*(1-wh)); c2=mix(c2,Lt,sm(-.28,-.5,l[:,1]+nz*.1)*(l[:,2]>-.2)*wh); c2=mix(c2,'#c99a8c',(1-sm(.2,.4,np.linalg.norm(l-[0,-.24,1.5],axis=1)))*wh*.7); c=np.where(pk[:,None]&(wh<.5)[:,None],c,c2) if 0 else c2*(1-pk[:,None]*1.)+c*(pk[:,None]*1.)
        c=mix(c,'#c98a84',stripes(p[:,2]*42+p[:,1]*30,.4,.4)*wt*.45); d,_=polyd(q,mo); return mix(c,'#5a3a34',(1-sm(.014,.036,d/h.H))*wh)
    a.paint=paint; a.fur=dict(f=120,L=.03,amp=.22); a.aoS=.08

def hairpaint(cols,dirn=(0,-1,0),f=70,L=.09,amp=.5):
    def f_(a,p,n,c):
        t=tang(np.array(dirn,np.float32),n); l=lic(p,t,f,L,9,4); m=lic(p,t,f*.35,L*1.5,9,8); k=sm(.3,.7,l*.6+m*.4); c=hexc(cols[0])*(1-k[:,None])+hexc(cols[1])*k[:,None]; return c*(1+amp*(l-.5))[:,None]
    return f_
def equid(a,coat,legc,skin,face=None,mane=('#17100d','#3a2a22'),hoof='#3a302a',horn=False,eyec='#4a2c16',mlen=1.):
    b=a.b; a.bone('neck',(0,.8,.28)); a.bone('head',(0,1.13,.46),'neck'); hd=a.bi('head'); nk=a.bi('neck')
    FL,FL2=a.leg('F',(.1,.66,.27),(.1,.39,.275)); BL,BL2=a.leg('B',(.1,.7,-.3),(.11,.5,-.24)); T=a.bone('tail',(0,.82,-.43)); T2=a.bone('tail2',(0,.6,-.55),'tail')
    b.ell((0,.71,.2),(.145,.185,.2),col=coat,k=.1).ell((0,.7,-.04),(.15,.165,.28),col=coat,k=.1).ell((0,.73,-.28),(.145,.16,.17),col=coat,k=.1).ell((.075,.64,.24),(.065,.14,.1),mir=1,col=coat,k=.06).ell((.075,.65,-.29),(.075,.16,.13),mir=1,col=coat,k=.06)
    b.cone((0,.78,.22),(0,1.13,.45),.15,.095,flat=((1,0,0),.72),col=coat,k=.1,part=nk,kw=.16).cone((0,.66,.28),(0,1.0,.45),.1,.07,flat=((1,0,0),.8),col=coat,k=.08,part=nk,kw=.16)
    b.cone((.095,.6,.27),(.098,.4,.275),.058,.04,mir=1,sided=1,part=FL,col=coat,k=.05,kw=.14).ell((.098,.395,.28),(.042,.05,.042),mir=1,sided=1,part=FL2,col=legc,k=.02,kw=.05).cone((.098,.39,.275),(.098,.12,.27),.034,.026,mir=1,sided=1,part=FL2,col=legc,k=.02,kw=.05).ell((.098,.115,.268),(.036,.036,.04),mir=1,sided=1,part=FL2,col=legc,k=.02).cone((.098,.11,.272),(.098,.05,.3),.03,.036,mir=1,sided=1,part=FL2,col=legc,k=.015).cone((.098,.05,.302),(.098,-.005,.318),.04,.052,mir=1,sided=1,part=FL2,col=hoof,k=.004)
    b.cone((.09,.66,-.29),(.108,.5,-.235),.1,.066,mir=1,sided=1,part=BL,col=coat,k=.06,kw=.14).cone((.108,.5,-.235),(.1,.36,-.385),.058,.036,mir=1,sided=1,part=BL2,col=coat,k=.03,kw=.06).ell((.1,.355,-.39),(.034,.045,.045),mir=1,sided=1,part=BL2,col=legc,k=.02).cone((.1,.35,-.385),(.098,.12,-.36),.032,.027,mir=1,sided=1,part=BL2,col=legc,k=.02).ell((.098,.115,-.36),(.036,.036,.04),mir=1,sided=1,part=BL2,col=legc,k=.02).cone((.098,.11,-.355),(.098,.05,-.325),.03,.036,mir=1,sided=1,part=BL2,col=legc,k=.015).cone((.098,.05,-.322),(.098,-.005,-.306),.04,.052,mir=1,sided=1,part=BL2,col=hoof,k=.004); ground(a)
    h=Head(a,(0,1.2,.52),.135,tilt=.62)
    h.ell((0,0,-.05),(.66,.74,.8),col=coat,k=.3).ell((.28,-.38,.18),(.32,.56,.66),mir=1,col=coat,k=.25).cone((0,.08,.35),(0,-.06,1.85),.56,.34,col=coat,k=.25).ell((0,-.12,1.98),(.42,.38,.4),col=skin,k=.25,kc=.6).ell((0,-.4,1.86),(.28,.2,.3),col=skin,k=.12,kc=.4).ell((.42,.26,.42),(.16,.12,.3),mir=1,col=coat,k=.2)
    h.ell((.27,.02,2.2),(.16,.17,.18),mir=1,col=skin,k=.1).ell((.31,.03,2.33),(.075,.12,.12),rot=(0,.6,.4),mir=1,op=1,col='#1a0f0d',k=.04)
    h.cone((.3,.55,-.35),(.36,1.28,-.3),.2,.05,flat=((-.2,.1,1),.55),mir=1,col=coat,k=.12).cone((.31,.68,-.24),(.36,1.12,-.22),.1,.03,flat=((-.2,.1,1),.6),mir=1,op=1,col='#c79a86',k=.03)
    h.eye((.47,.16,.46),.175,(1,.12,.42),w=1.12,hh=.84,tilt=-.1,iris=eyec,iris2='#150b07',shape='bar',pr=.55,ir=1.25,rim='#15100e',rimw=.36)
    mo=h.snap([(0,-.27,2.4),(.18,-.3,2.28),(.3,-.31,2.0),(.36,-.28,1.7)]); a.mo=mo
    # bờm và đuôi: từng lọn tóc
    M=Field(); rs=np.random.RandomState(4); crest=spline([(0,1.31,.42),(0,1.2,.31),(0,1.05,.2),(0,.93,.09)],15); 
    for i,q in enumerate(crest):
        L=(.2+rs.rand()*.07)*mlen; ox=rs.rand()*.012; M.tube([q+[-.012,0,0],q+[.05,.018,.0],q+[.1+ox,-L*.45,-.008],q+[.095+ox,-L,.004+rs.rand()*.02]],(.03,.034,.03,.008),n=7,k=.014,part=nk,col=mane[0])
        if i%2==0: M.tube([q+[0,.01,0],q+[-.035,.014,.0],q+[-.075,-L*.35,.0]],(.028,.028,.008),n=5,k=.014,col=mane[0])
    a.sdfbit(M,.0072,1900,nk,0,paint=hairpaint(mane)); fl=Field()
    for i in range(6): x=(i-2.5)*.032; fl.tube([h(x/.135*.6,.66,-.35),h(x/.135*.9,.72,.05),h(x/.135*1.3,.55,.55+rs.rand()*.2)],(.022,.024,.006),n=6,k=.01,col=mane[0])
    a.sdfbit(fl,.006,520,hd,0,paint=hairpaint(mane,(0,-.6,.8))); tl=Field()
    for i in range(9): t=i/9*2*np.pi; r=.032 if i else 0; o=np.array([np.cos(t)*r,0,np.sin(t)*r]); tl.tube([np.array([0,.85,-.43])+o*.3,np.array([0,.8,-.53])+o*.8,np.array([0,.55,-.585])+o*1.5,np.array([0,.3,-.56])+o*1.3,np.array([0,.16+rs.rand()*.05,-.53])+o*.7],(.025,.036,.036,.026,.006),n=10,k=.014,col=mane[0])
    a.sdfbit(tl,.0075,1300,T,0,paint=hairpaint(mane)); a.headscale=(h(0,-.1,1.),1.5,.24); base=bodyflow(head=h(0,0,2.4))
    a.flow=base; return h,hd,(FL,FL2,BL,BL2)
@pet('7','Ngựa')
def horse(a):
    h,hd,L=equid(a,'#96522a','#1f1613','#4a2f28'); mo=a.mo
    def paint(a,p,n,c,w,T_):
        q=ax(p); l=h.loc(q); wh=w[:,hd]; nz=fb(p,5,3,2)-.5; nb=fb(p,30,2,5)-.5; c=mix(c,'#6b3417',sm(.72,.88,p[:,1]+nz*.08)*(1-wh)*.35); c=mix(c,'#c07a44',sm(-.3,-.8,n[:,1])*(1-wh)*.4)
        sock=(1-sm(.19,.22,p[:,1]+nb*.02))*sm(.05,.065,p[:,1]); c=mix(c,'#f4ece0',sock*(p[:,2]<0)); bz=(1-sm(.07,.14,np.abs(l[:,0])*(1+.35*np.sin(l[:,2]*3))+nb*.03))*(l[:,1]>.0)*(1-sm(1.9,2.1,l[:,2]))*sm(.1,.2,l[:,2]); c=mix(c,'#f8f1e6',bz*wh); c=mix(c,'#f8f1e6',(1-sm(.16,.24,np.hypot(l[:,0],l[:,2]-.3)+nb*.05))*(l[:,1]>.3)*wh)
        d,_=polyd(q,mo); return mix(c,'#170d0a',(1-sm(.014,.04,d/h.H))*wh)
    a.paint=paint; a.fur=dict(f=120,L=.03,amp=.12); a.meta=dict(kind='trot')
