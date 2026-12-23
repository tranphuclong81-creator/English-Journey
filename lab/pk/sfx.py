# tiếng động và nhạc trận tự tổng hợp bằng numpy, không dùng mẫu của ai
import numpy as np,json,subprocess,sys,os
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100; R=np.random.RandomState(11); tau=2*np.pi
T=lambda d:np.arange(int(d*SR))/SR
nz=lambda d:R.randn(int(d*SR))
def bp(x,a,b,o=2): return sosfilt(butter(o,[a,b],'bandpass',fs=SR,output='sos'),x)
def lp(x,f,o=2): return sosfilt(butter(o,f,'lowpass',fs=SR,output='sos'),x)
def hp(x,f,o=2): return sosfilt(butter(o,f,'highpass',fs=SR,output='sos'),x)
def ex(d,k,a=.004): t=T(d); return np.minimum(1,t/a)*np.exp(-t*k)
def seg(d,p): return np.interp(T(d),[q[0] for q in p],[q[1] for q in p])
def swp(d,f0,f1,k): t=T(d); f=f1+(f0-f1)*np.exp(-t*k); return np.sin(tau*np.cumsum(f)/SR)
def glide(d,p): return np.cumsum(seg(d,p))/SR*tau
def saw(ph): return 2*((ph/tau)%1)-1
_ir={}
def ir(rt,br=5200):
    if (rt,br) not in _ir:
        t=T(rt*1.15); r=np.random.RandomState(3); x=r.randn(len(t))*np.exp(-6.9*t/rt); x=lp(hp(x,140),br); x[:int(.004*SR)]=0; _ir[(rt,br)]=x/np.sqrt((x**2).sum())
    return _ir[(rt,br)]
def rv(x,rt=1.4,w=.3,tail=True,br=5200):
    y=fftconvolve(x,ir(rt,br)); o=np.zeros(len(y)); o[:len(x)]+=x*(1-w*.35); o+=y*w; return o if tail else o[:len(x)]
def add(o,x,t,g=1.):
    i=int(t*SR); n=min(len(x),len(o)-i)
    if n>0: o[i:i+n]+=x[:n]*g
def nm(x,p=.9): return x/(np.abs(x).max()+1e-9)*p
def end(x,ms=60): n=int(ms/1000*SR); x=x.copy(); x[-n:]*=np.linspace(1,0,n)**1.5; return x
sat=lambda x,k=1.6:np.tanh(x*k)/np.tanh(k)
def taiko(f=62,d=.6,k=8,g=1): return sat(swp(d,f*2.1,f,34)*ex(d,k)+.35*lp(nz(d),520)*ex(d,46)+.12*bp(nz(d),900,3200)*ex(d,90),1.9)*g
def bell(f,d=1.4,k=3.4,h=((1,1),(2.0,.45),(3.01,.22),(4.17,.12))): t=T(d); return sum(a*np.sin(tau*f*m*t)*np.exp(-t*k*(1+.35*i)) for i,(m,a) in enumerate(h))*np.minimum(1,t/.004)
def pluck(f,d=.5,br=.5,s=0):
    n=int(SR/f); r=np.random.RandomState(int(f*7)+s); b=lp(r.uniform(-1,1,n*3),2600+4200*br)[n:2*n]; N=int(d*SR); o=np.zeros(N); buf=b.copy()
    k=0
    while k<N:
        m=min(n,N-k); o[k:k+m]=buf[:m]; buf=.996*(.5*(buf+np.roll(buf,1))*(1-.0)+0); k+=n
    return o*np.minimum(1,T(d)/.002)
S={}
def rock(f=90,d=.45,b=1): return sat(swp(d,f*1.8,f,40)*ex(d,16)*.9+bp(nz(d),240,1500)*ex(d,34)*.9*b+bp(nz(d),1800,5200)*ex(d,70)*.3*b,1.5)
# --- cổng
d=4.0; g=np.repeat(R.rand(int(d*26)+1),SR//26)[:int(d*SR)]; g=lp(g,18); x=lp(nz(d),85,3)*3.2+np.sin(tau*41*T(d))*.35+bp(nz(d),260,900)*g*.55+bp(nz(d),900,2600)*g**2*.16; S['rumble']=x*seg(d,[(0,0),(.5,1),(2.6,1),(4,0)])
S['stone']=rv(rock(95),.7,.25)
S['slam']=rv(sat(swp(1.1,150,36,18)*ex(1.1,4.2)*1.2+lp(nz(1.1),900)*ex(1.1,14)*.8+bp(nz(1.1),1500,5000)*ex(1.1,30)*.35,2),1.9,.42)
o=np.zeros(int(2.4*SR)); [add(o,bell(f,1.7,2.8),i*.115,.5) for i,f in enumerate([293.7,440,554.4,659.3,880,1108.7,1318.5])]; S['runes']=rv(o,2.2,.5)
d=2.0; ph=glide(d,[(0,62),(.5,88),(1.0,74),(1.6,120),(2,96)]); cr=bp(saw(ph)*(.5+.5*np.sin(glide(d,[(0,9),(2,24)]))),320,1700)*seg(d,[(0,0),(.1,.6),(1.3,.5),(2,0)]); pad=sum(np.sin(tau*f*T(d)+i) for i,f in enumerate([146.8,220,293.7,369.9,440,659.3]))/6*seg(d,[(0,0),(1.4,1),(2,.3)]); S['doors']=rv(cr*.8+lp(nz(d),160)*2.2*seg(d,[(0,0),(.3,1),(2,0)])+pad*.75+bp(nz(d),500,3800)*seg(d,[(0,0),(1.2,.22),(2,0)]),2.0,.45)
d=3.6; t=T(d); n=nz(d); sw=sum(bp(n,c*.8,c*1.25)*(.5+.5*np.sin(tau*(1.1+i*.17)*t+i*1.6))**2 for i,c in enumerate([380,640,1050,1700,2700])); ch=sum(np.sin(tau*f*t*(1+.0016*np.sin(tau*.7*t+i))+i) for i,f in enumerate([146.8,220,329.6,440,554.4]))/5; S['portal']=rv((sw*.5+ch*.6)*seg(d,[(0,0),(.6,.7),(2.9,1),(3.6,0)]),2.,.35)
d=1.0; x=sum(bp(nz(d),a,b)*seg(d,[(0,0),(c,1),(1,0)])**1.5 for a,b,c in [(200,600,.45),(600,1800,.65),(1800,6000,.85)]); b=np.zeros(int(2.6*SR)); add(b,x,0,.7); add(b,swp(1.4,120,34,9)*ex(1.4,3.4),.86,1.); S['pass']=rv(b,2.4,.45)
d=6.2; t=T(d); x=sum(a*np.sin(tau*f*t+p)*(1+.3*np.sin(tau*q*t+p)) for f,a,p,q in [(73.4,.9,0,.13),(73.9,.7,1,.17),(110,.45,2,.11),(146.8,.35,.5,.19),(220.5,.22,3,.23),(329.6,.12,1,.31)]); x+=lp(nz(d),260)*.9; x*=seg(d,[(0,0),(1.2,1),(4.6,1),(6.2,0)]); 
for i in range(11): add(x,bell([1174.7,1318.5,1760,1975.5,2349.3][i*3%5],1.2,3.5),.5+i*.44+R.rand()*.2,.05+R.rand()*.06)
S['void']=rv(x,2.6,.4)
for i,f in enumerate([587.3,659.3,740,880,987.8,1174.7,1318.5,1480,1760]): S[f'step{i}']=rv(bell(f,.8,6)*.8+bell(f*2.01,.8,10)*.2,1.3,.4)
S['boom']=rv(sat(swp(2.0,130,27,7)*ex(2.0,2.1)*1.3+lp(nz(2.0),700)*ex(2.0,5)*.9+bp(nz(2.0),1200,6000)*ex(2.0,7)*.25,2.2),2.8,.5)
o=np.zeros(int(3.3*SR)); 
for i in range(64):
    q=.05+(i/64)**.85*2.6+R.rand()*.05; add(o,rock(70+R.rand()*90,.32,.6+R.rand()*.6),q,.22+.32*R.rand())
o+=lp(nz(3.3),90,3)*2.2*seg(3.3,[(0,0),(.4,1),(2.4,.8),(3.3,0)]); S['build']=rv(o,1.4,.28)
def fire(d=.9,s=0): n=nz(d); fl=lp(np.repeat(R.rand(int(d*40)+1),SR//40)[:int(d*SR)],22); return (lp(n,900)*seg(d,[(0,0),(.09,1.3),(.35,.6),(d,0)])*1.6+bp(n,900,3200)*fl*seg(d,[(0,0),(.06,.9),(d,0)])*.7)
o=np.zeros(int(1.9*SR)); [add(o,fire(),i*.13+(i%2)*.03,.55) for i in range(7)]; S['ignite']=rv(o,1.2,.25)
o=np.zeros(int(1.9*SR)); 
for i in range(26): add(o,bp(nz(.09),2200,7000)*ex(.09,60)+.5*np.sin(tau*(2400+R.rand()*2200)*T(.09))*ex(.09,45),i*.038+R.rand()*.012,.32)
add(o,rock(70,.6,1.1),1.0,1.1); add(o,bell(196,.9,6),1.0,.35); S['chain']=rv(o,1.5,.3)
def gong(d=3.4,f=98): t=T(d); return sum(a*np.sin(tau*f*m*t*(1+.002*np.exp(-t*2))+i)*np.exp(-t*k)*(1-np.exp(-t*(14+i*3))) for i,(m,a,k) in enumerate([(1,1,.9),(1.48,.8,1.1),(1.97,.7,1.3),(2.52,.6,1.6),(3.11,.55,1.9),(3.9,.45,2.4),(4.77,.38,3),(5.9,.3,3.8),(7.3,.22,5)]))
S['gong']=rv(gong()+swp(3.4,110,48,16)*ex(3.4,6)*.8+bp(nz(3.4),800,4000)*ex(3.4,20)*.3,2.4,.35)
# --- khán giả: nhiều giọng cộng lại qua khuôn miệng
def voice(d,f,F,s):
    r=np.random.RandomState(s); t=T(d); vb=1+.018*np.sin(tau*(4.5+r.rand()*2)*t+r.rand()*6)+.02*lp(r.randn(len(t)),3)*30; ph=np.cumsum(f*vb)/SR*tau; x=saw(ph)*.6+r.randn(len(t))*.22
    return sum(bp(x,max(80,c-w),c+w)*g for c,w,g in F)
AH=[(760,120,1),(1250,150,.65),(2700,240,.3)]; OO=[(360,80,1),(840,110,.4),(2400,220,.08)]; YE=[(480,90,1),(1950,200,.6),(2700,240,.35)]
def crowd(d,F,fr,env,n=34,s=0,v0=0):
    o=np.zeros(int(d*SR)); r=np.random.RandomState(s+5)
    for i in range(n):
        f=r.choice([1,2],p=[.45,.55])*(115+r.rand()*85); c=f*seg(d,[(a,b*(1+.06*(r.rand()-.5))) for a,b in fr]); x=voice(d,c,F,s*99+i); k=int(r.rand()*.13*SR); x=np.concatenate([np.zeros(k),x])[:len(o)]; o+=x*(.5+r.rand()*.7)
    return o*seg(d,env)
c1=nm(crowd(3.6,AH,[(0,1.0),(.4,1.35),(1.6,1.28),(3.6,1.05)],[(0,0),(.22,1),(1.7,.85),(3.6,0)],30,1))+.75*nm(crowd(3.6,YE,[(0,1.2),(.3,1.6),(3.6,1.15)],[(0,0),(.12,1),(1.2,.7),(3.6,0)],20,2)); cl=np.zeros(int(3.6*SR))
for i in range(230): add(cl,bp(nz(.05),900+R.rand()*700,2600+R.rand()*1500)*ex(.05,85),R.rand()*3.4,.25+R.rand()*.4)
cl*=seg(3.6,[(0,.2),(.5,1),(2.2,.9),(3.6,0)])
def whis(d,p): return np.sin(glide(d,p))*np.minimum(1,T(d)/.03)*seg(d,[(0,0),(.05,1),(d-.08,.9),(d,0)])
wh=np.zeros(int(3.6*SR)); add(wh,whis(.6,[(0,1500),(.25,2500),(.6,1500)]),.7,.18); add(wh,whis(.5,[(0,1700),(.5,2800)]),1.6,.14); S['cheer']=rv(nm(c1)*.8+nm(cl)*.55+wh,1.5,.35)
S['ooh']=rv(nm(crowd(1.5,OO,[(0,1.25),(.35,1.5),(1.5,1.0)],[(0,0),(.12,1),(.7,.75),(1.5,0)],30,3)),1.4,.35); S['aww']=rv(nm(crowd(1.8,AH,[(0,1.35),(.5,1.2),(1.8,.8)],[(0,0),(.15,.9),(.8,.7),(1.8,0)],28,4)),1.4,.35)
o=np.zeros(int(1.9*SR)); 
for i in range(38): f=3000+R.rand()*3200; add(o,(np.sin(tau*f*T(.28))+.6*np.sin(tau*f*1.53*T(.28))+.4*np.sin(tau*f*2.27*T(.28)))*ex(.28,18+R.rand()*14,.001),.02+1.35*R.rand()**.9,.12+.2*R.rand())
S['coins']=rv(o,.9,.22)
# --- trong trận
S['tick']=(np.sin(tau*1250*T(.07))+.4*np.sin(tau*2500*T(.07)))*ex(.07,60,.001); S['tock']=(np.sin(tau*820*T(.1))+.5*np.sin(tau*1640*T(.1)))*ex(.1,42,.001)
S['pick']=bell(880,.25,16)*.8; S['card']=rv(bp(nz(.22),900,5200)*seg(.22,[(0,0),(.05,1),(.22,0)]),.5,.15)
o=np.zeros(int(.95*SR)); add(o,bell(784,.7,6),0,.8); add(o,bell(1174.7,.8,5),.1,.9); S['right']=rv(o,1.0,.3)
d=.5; S['wrong']=rv(lp(saw(glide(d,[(0,196),(.18,185),(.22,139),(.5,131)]))*.6+saw(glide(d,[(0,198),(.18,187),(.22,141),(.5,132)]))*.4,900)*seg(d,[(0,0),(.01,1),(.17,.8),(.2,.25),(.23,1),(.5,0)]),.6,.15)
d=.55; S['charge']=rv(sum(np.sin(glide(d,[(0,f),(d,f*3.1)])) for f in (170,256,341))/3*seg(d,[(0,0),(.45,1),(d,0)])*.8+bp(nz(d),700,5200)*seg(d,[(0,0),(.48,.55),(d,0)]),.7,.2)
d=.5; S['shoot']=rv(np.sin(glide(d,[(0,1500),(.12,620),(.5,180)]))*ex(d,8)*.7+bp(nz(d),500,3800)*seg(d,[(0,.3),(.1,1),(.5,0)])*.6,.8,.25)
S['hit']=rv(sat(swp(.5,210,46,26)*ex(.5,8)*1.3+lp(nz(.5),1700)*ex(.5,22)*1.0+bp(nz(.5),2200,7000)*ex(.5,38)*.45,2.4),1.0,.28)
S['hit2']=rv(sat(swp(1.1,190,32,12)*ex(1.1,3.8)*1.5+lp(nz(1.1),1500)*ex(1.1,9)*1.1+bp(nz(1.1),1800,7500)*ex(1.1,13)*.45,2.8),1.8,.4)
S['clash']=rv(sat(swp(.6,240,60,24)*ex(.6,9)+bp(nz(.6),1600,8000)*ex(.6,20)*.6,2)+sum(a*np.sin(tau*f*T(.6)) for f,a in [(1870,.3),(2960,.26),(4410,.2),(5630,.14)])*ex(.6,9,.001),1.3,.32)
d=1.35; o=np.zeros(int(1.6*SR)); add(o,sum(np.sin(glide(d,[(0,f),(d,f*2)])) for f in (147,220,294,440))/4*seg(d,[(0,0),(1.25,1),(d,0)]),0,.8); add(o,bp(nz(d),400,6000)*seg(d,[(0,0),(1.28,.6),(d,0)])**1.4,0,.8)
for i in range(15): add(o,taiko(70,.25,20),(i/15)**.72*1.28,.25+.5*i/15)
S['special']=rv(o,1.3,.3)
o=np.zeros(int(3.2*SR)); add(o,S['hit2'],0,1); add(o,gong(3.0,82),.05,.55); S['ko']=rv(o,2.2,.3)
def brass(f,d,v=1): t=T(d); ph=tau*f*np.cumsum(1+.004*np.sin(tau*5.2*t)*np.minimum(1,t/.3))/SR; e=np.minimum(1,t/.03)*seg(d,[(0,1),(d*.75,.85),(d,0)]); return lp(sum(saw(ph*m+i) for i,m in enumerate((1,1.004,.997)))/3,1500+900*v)*e*v
o=np.zeros(int(3.8*SR)); 
for s,f,du in [(0,293.7,.2),(.2,293.7,.2),(.4,293.7,.2),(.6,370,.42),(1.02,329.6,.2),(1.22,370,.2),(1.42,440,1.7)]:
    for m,g in ((1,.6),(1.4983 if f!=370 else 1.3348,.35),(2,.28),(.5,.4)): add(o,brass(f*m,du*1.08),s,g)
for s in (0,.2,.4,.6,1.02,1.22,1.42,1.62,1.82): add(o,taiko(66,.5,9),s,.6)
[add(o,bell(f,1.4,3),1.5+i*.07,.13) for i,f in enumerate([880,1108.7,1318.5,1760,2217.5])]; S['win']=rv(o,1.7,.3)
o=np.zeros(int(2.5*SR)); [add(o,brass(f,du*1.05,.7),s,.6) or add(o,brass(f*.5,du*1.05,.6),s,.5) for s,f,du in [(0,293.7,.36),(.38,261.6,.36),(.76,233.1,.36),(1.14,220,1.1)]]; S['lose']=rv(o,1.6,.32)
# --- nhạc trận: 12 ô nhịp ở 128 nhịp/phút, nối vòng không lộ mối
def music():
    B=60/128; bar=4*B; N=int(round(12*bar*SR)); o=np.zeros(N+int(3*SR)); sh=np.zeros(len(o)); m=lambda k:440*2**((k-69)/12)
    root=[38,38,41,43,38,38,34,36,38,41,46,45]; pat=[[0,1.5,2,3,3.5],[0,.75,1.5,2.5,3,3.5],[0,1.5,2,2.75,3.25],[0,.5,1,2,2.5,3,3.25,3.5,3.75]]
    for b in range(12):
        t0=b*bar; p=pat[b%4]
        for i,q in enumerate(p): add(o,taiko(58 if q in(0,2) else 82,.55,8 if q in(0,2) else 13),t0+q*B,.62 if q in(0,2) else .4)
        for i in range(16): add(sh,hp(nz(.05),5200)*ex(.05,70 if i%4 else 44),t0+i*B/4,.075 if i%4 else .14)
        for q in (1,3): add(o,bp(nz(.16),1100,4200)*ex(.16,30),t0+q*B,.2)
        r=root[b]
        for i in range(8): x=lp(saw(tau*m(r)*T(B/2*.92))+.5*saw(tau*m(r)*1.005*T(B/2*.92)),260+(i%4==0)*160)*ex(B/2*.92,4.5); add(o,x,t0+i*B/2,.3)
        mi=r in(38,43,45); sc=[0,7,12,15 if mi else 16,19,24]; seq=[0,2,3,2,4,3,2,3,0,2,3,2,5,4,3,2]
        for i in range(16): add(o,pluck(m(r+24+sc[seq[i]]),.42,.55,i),t0+i*B/4,.17 if i%4 else .24)
        for k in (12,19,24+(3 if mi else 4)):
            d=bar*1.02; t=T(d); x=lp(sum(saw(tau*m(r+k)*q*t+j) for j,q in enumerate((1,1.006,.995)))/3,950)*seg(d,[(0,0),(.25,1),(d-.3,.9),(d,0)]); add(o,x,t0,.085)
        if b%4==3: [add(o,brass(m(r+24+k),B*.9),t0+3*B,.12) for k in(0,7,12)]
        if b in(4,8): add(o,hp(nz(1.4),3800)*ex(1.4,3),t0,.12)
    y=rv(o+sh,1.2,.16)[:N+int(2.5*SR)]; z=y[:N].copy(); k=len(y)-N; z[:k]+=y[N:]; return nm(z,.86)
def trim(x):
    a=np.abs(x); k=np.where(a>a.max()*.004)[0]; return end(x[:min(len(x),k[-1]+200)],50)
LV={'rumble':.62,'void':.42,'portal':.42,'stone':.55,'runes':.4,'doors':.62,'step':.3,'build':.7,'ignite':.55,'chain':.55,'cheer':.42,'ooh':.4,'aww':.38,'coins':.4,'tick':.3,'tock':.42,'pick':.34,'card':.3,'right':.42,'wrong':.36,'charge':.42,'shoot':.5,'hit':.82,'hit2':.95,'clash':.72,'special':.62,'ko':.95,'win':.62,'lose':.5,'gong':.6,'slam':.85,'boom':.95,'pass':.8}
if __name__=='__main__':
    os.makedirs('/tmp/pk/au',exist_ok=True); out={}
    for k in S: out[k]=nm(trim(S[k]),LV.get(k) or LV['step']); print(k,f'{len(out[k])/SR:.2f}s',end='  ')
    np.savez('/tmp/pk/au/sfx.npz',**out); m=music(); np.save('/tmp/pk/au/music.npy',m); print('\nnhạc',len(m)/SR)
