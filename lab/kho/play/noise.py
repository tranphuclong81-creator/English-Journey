# 6 nền ồn cho trò Điện thoại ồn ào: tự tổng hợp, lặp liền mạch. Nghe như đi qua điện thoại nhưng còn chút trầm cho ấm
import sys,os,subprocess,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,sosfiltfilt,fftconvolve
SR=24000; OUT='/tmp/kho/au/play/noise'; os.makedirs(OUT,exist_ok=True); rng=np.random.RandomState(11)
def bp(x,a,b,o=2): return sosfilt(butter(o,[a,b],'bandpass',fs=SR,output='sos'),x)
def lp(x,a,o=2): return sosfilt(butter(o,a,'lowpass',fs=SR,output='sos'),x)
def hp(x,a,o=2): return sosfilt(butter(o,a,'highpass',fs=SR,output='sos'),x)
def rms(x): return float(np.sqrt(np.mean(x**2))+1e-9)
def nrm(x,db): return x*(10**(db/20)/rms(x))
def ir(t60,a=250,b=4200):
    L=int(t60*SR); e=rng.randn(L)*np.exp(-6.9*np.arange(L)/L); e=bp(e,a,b); return e/np.sqrt(np.sum(e**2))
def rev(x,t60,wet=.6): y=fftconvolve(x,ir(t60))[:len(x)]; return x*(1-wet)+y*wet*rms(x)/max(rms(y),1e-9)
def loop(x,D,f=1.6):
    n=int(D*SR); m=int(f*SR); y=x[:n].copy(); k=np.linspace(0,1,m); y[:m]=y[:m]*np.sqrt(k)+x[n:n+m]*np.sqrt(1-k); return y
def put(o,x,t,g=1.):
    i=int(t*SR); 
    if i<0: x=x[-i:]; i=0
    e=min(len(o),i+len(x)); 
    if e>i: o[i:e]+=x[:e-i]*g
def env(n,a=.005,r=.05):
    e=np.ones(n); a=int(a*SR); r=int(r*SR); e[:a]=np.linspace(0,1,a); e[-r:]=np.linspace(1,0,r); return e
def tone(f,d,dec=6.,h=((1,1.),)):
    t=np.arange(int(d*SR))/SR; return sum(g*np.sin(2*np.pi*f*k*t)*np.exp(-dec*k**.5*t) for k,g in h)
_v={}
def voice(who,text,sp=1.0):
    k=(who,text,sp)
    if k in _v: return _v[k]
    import hashlib; p=f'{OUT}/c_{hashlib.md5(repr(k).encode()).hexdigest()[:10]}.npy'
    if os.path.exists(p): _v[k]=np.load(p); return _v[k]
    from kk import tts,style
    a,sr=tts(text,style({who:1},None,1.1),who[0]=='b',sp); i=np.where(np.abs(a)>.01)[0]; a=nrm(a[i[0]:i[-1]].astype(np.float64),-20); np.save(p,a); _v[k]=a; return a
VO=['bf_emma','bf_isabella','bf_alice','bf_lily','bm_george','bm_lewis','bm_daniel','bm_fable','af_heart','af_bella','af_nova','af_sarah','am_michael','am_puck','am_liam','am_fenrir']
CHAT=["So I told her we should just go and see it ourselves, you know.","Did you like the film in the end? I thought it was a bit slow.","He never listens, does he? I mean, I tell him every single day.","Oh, that looks lovely. Where did you get it?","We might go to the beach if the weather stays like this.","No, no, it was the other way round, I promise you.","And then the dog jumped straight into the river!","Could you pass me the sugar, please? Thanks.","My boss wants everything done by the end of the week, as usual.","I haven't seen them for ages. How are they?","You really should try the soup here, it's so good.","Honestly, I couldn't stop laughing the whole way home.","Well, that's what she said, but I don't believe a word of it.","Are you coming with us, or are you staying here?","It's so warm in here. Shall we sit outside?","I left my keys at home again. Can you believe it?"]
def babble(D,n,wet=.55,t60=.7):
    o=np.zeros(int(D*SR)); 
    for i in range(n):
        t=-rng.rand()*3; k=rng.randint(len(CHAT))
        g=.55+.6*rng.rand()
        while t<D: a=voice(VO[(i*5+3)%16],CHAT[k%16],.95+.1*(i%3)); put(o,a,t,g); t+=len(a)/SR+.1+rng.rand()*.5; k+=1+i%3
    return rev(o,t60,wet)
def noise(D): return rng.randn(int(D*SR))
def pink(D): x=np.fft.rfft(noise(D)); f=np.maximum(np.arange(len(x)),1); return np.fft.irfft(x/np.sqrt(f),int(D*SR))
def brown(D): x=np.fft.rfft(noise(D)); f=np.maximum(np.arange(len(x)),40); return np.fft.irfft(x/f,int(D*SR))
def clink():
    d=.28+.25*rng.rand(); f=2300+rng.rand()*2200; t=np.arange(int(d*SR))/SR; return sum(g*np.sin(2*np.pi*f*r*t+i)*np.exp(-(16+i*9)*t) for i,(r,g) in enumerate(((1,1),(1.51,.6),(2.32,.35),(.62,.4))))*env(len(t),.0008,.02)
def cafe(D):
    o=nrm(babble(D,13),-21)
    for _ in range(int(D*1.1)): put(o,clink(),rng.rand()*D,.05+.07*rng.rand())
    for t in (4.5,17.2): # đánh sữa
        d=3.2; x=bp(noise(d),1300,5200)*(1+.35*np.sin(2*np.pi*37*np.arange(int(d*SR))/SR)); e=np.interp(np.arange(len(x))/len(x),[0,.12,.8,1],[0,1,.75,0]); put(o,nrm(x,-20)*e,t,.42)
    for t in (9.5,24.): put(o,nrm(bp(noise(.35),200,900),-20)*np.exp(-9*np.arange(int(.35*SR))/SR),t,.5)
    return o
def pa(who,text,g=1.):
    a=voice(who,text,.92); a=bp(a,450,2600,3); a=np.tanh(a*5)/3; return nrm(a,-20)*g
def chime(fs,gap=.38): 
    o=np.zeros(int((len(fs)*gap+1.6)*SR)); [put(o,tone(f,1.7,2.6,((1,1.),(2,.35),(3,.12))),i*gap,.22) for i,f in enumerate(fs)]; return o
def station(D):
    o=nrm(babble(D,9,.8,2.0),-26); dry=np.zeros_like(o)
    t=np.arange(len(o))/SR; ru=lp(brown(D),420)+.35*bp(noise(D),500,1600)*.02; ru=nrm(ru,-22)*(.45+.55*np.clip(np.sin(2*np.pi*(t-3)/26),0,1)**.6); o+=ru
    x=0
    while x<13: # tàu chạy qua mối nối ray
        for q in (0,.13): put(dry,nrm(bp(noise(.09),160,1500),-14)*np.exp(-38*np.arange(int(.09*SR))/SR),4+x+q,.95)
        x+=.62
    d=2.6; tt=np.arange(int(d*SR))/SR; f=2650-500*tt/d; sq=np.sin(2*np.pi*np.cumsum(f)/SR+.6*np.sin(2*np.pi*61*tt))+.4*np.sin(2*np.pi*np.cumsum(f*1.34)/SR); put(dry,sq*env(len(sq),.5,1.0),17.2,.045)
    for a,b in((0,.32),(.42,.75)): z=np.arange(int((b-a)*SR))/SR; put(dry,(np.sin(2*np.pi*2150*z)+.7*np.sin(2*np.pi*2310*z)+.12*rng.randn(len(z)))*env(len(z),.02,.06),21.2+a,.07)
    put(dry,chime([523,659,784]),.4,.8); put(dry,pa('bf_isabella',"Please stand clear of the closing doors."),2.4,.75); put(dry,pa('bm_george',"Please keep your bags with you at all times. Thank you."),22.6,.7)
    return o+rev(dry,2.4,.62)
def bike(d,f0,f1,t0,tau,g=1.):
    t=np.arange(int(d*SR))/SR; u=(t-t0)/tau; e=1/(1+u*u); f=(f0+(f1-f0)*(.5+.5*np.tanh(u*.7)))*(1-.07*np.tanh(u*1.4))*(1+.03*np.sin(2*np.pi*3.1*t+f0)); p=2*np.pi*np.cumsum(f)/SR
    x=sum((1/k**.62)*np.sin(k*p+k*k*.7)*(1+1.6*np.exp(-((k*f0-620)/260)**2)+1.1*np.exp(-((k*f0-1500)/420)**2)) for k in range(1,34)); x=np.tanh(x*.8)+.25*bp(noise(d),500,2600)*np.clip(np.sin(p),0,1); return nrm(x,-18)*e*env(len(x),.3,.4)*g
def horn(f,ps,g=.2):
    o=np.zeros(int(1.2*SR)); 
    for a,b in ps: z=np.arange(int((b-a)*SR))/SR; put(o,sum((1/k)*(np.sin(2*np.pi*f*k*z)+.8*np.sin(2*np.pi*f*1.19*k*z)) for k in range(1,9))*env(len(z),.012,.05),a,g)
    return o
def street(D):
    o=nrm(lp(brown(D),700)+.012*bp(noise(D),400,2400),-25); t=.6
    while t<D-1:
        d=4.2+2*rng.rand(); f=44+rng.rand()*46; put(o,bike(d,f,f*(1.15+.5*rng.rand()),d*.5,.45+.5*rng.rand(),.55+.6*rng.rand()),t-d*.5); t+=.75+rng.rand()*.95
    for tm,f,p in((3.1,392,((0,.14),(.22,.4))),(8.6,466,((0,.35),)),(12.4,415,((0,.11),(.17,.28),(.34,.52))),(18.,349,((0,.5),)),(22.3,440,((0,.12),(.2,.36))),(26.8,392,((0,.2),))): put(o,horn(f,p),tm,.62)
    o+=nrm(babble(D,4,.4,.4),-31); return rev(o,.5,.22)
def airport(D):
    o=nrm(babble(D,10,.85,2.6),-24.5); dry=np.zeros_like(o); t=np.arange(len(o))/SR
    o+=nrm(bp(noise(D),180,1500),-31)*(.6+.4*np.sin(2*np.pi*t/14)); j=bp(noise(D),200,1300); o+=nrm(j,-25)*np.exp(-((t-20)/3.2)**2)*1.5
    for t0 in (6.2,24.2): # bánh vali lăn trên gạch
        d=4.5; x=np.zeros(int(d*SR)); q=0.
        while q<d-.1: put(x,nrm(bp(noise(.05),300,2200),-15)*np.exp(-70*np.arange(int(.05*SR))/SR),q,.7+.4*rng.rand()); q+=.092
        x+=nrm(bp(noise(d),500,2500),-27); put(dry,x*np.interp(np.arange(len(x))/len(x),[0,.45,1],[.1,1,.05]),t0,.6)
    put(dry,chime([659,523,587,392],.42),1.0,.9); put(dry,pa('bf_emma',"Would all passengers please have their passports ready."),3.3,.8); put(dry,chime([659,523],.42),13.4,.9); put(dry,pa('af_sarah',"Please do not leave your luggage unattended."),15.2,.8)
    return o+rev(dry,2.6,.62)
def rain(D):
    o=nrm(bp(noise(D),700,7500),-23.5)+nrm(bp(noise(D),180,900),-31)
    for _ in range(int(D*85)): f=1100+rng.rand()**2*4600; d=.012+.02*rng.rand(); z=np.arange(int(d*SR))/SR; put(o,np.sin(2*np.pi*f*z*(1+z*6))*np.exp(-z*260),rng.rand()*D,.05+.16*rng.rand()**3)
    for _ in range(int(D*26)): f=260+rng.rand()*520; z=np.arange(int(.05*SR))/SR; put(o,np.sin(2*np.pi*f*z)*np.exp(-z*95),rng.rand()*D,.05+.12*rng.rand()**2)
    for t0,g in ((6.4,1.),(21.,.8)):
        d=6.; n=int(d*SR); x=lp(brown(d),260)*1.+.45*nrm(bp(noise(d),90,700),rms(lp(brown(d),260)) and -40); x=nrm(lp(brown(d),520),-14); e=np.zeros(n); 
        for a,b,c in((0,1.,.5),(.55,.8,.7),(1.3,.65,1.1),(2.3,.4,1.6)): z=np.arange(n)/SR-a; e+=b*np.where(z>0,np.minimum(z/.03,1)*np.exp(-np.maximum(z,0)/c),0)
        put(o,x*e,t0,g)
    for t0 in (2.5,13.5,26.): d=3.6; x=bp(noise(d),350,3000); z=np.arange(len(x))/SR; put(o,nrm(x,-20)*np.exp(-((z-1.7)/.62)**2),t0,.95)
    return o
def party(D): # nhạc tự viết: 120 nhịp/phút, vòng Am F C G
    b=.5; o=np.zeros(int(D*SR)); nb=int(D/b); ch=[(220,261.63,329.63),(174.61,220,261.63),(261.63,329.63,392),(196,246.94,293.66)]; ld=[659,0,587,523,0,523,587,0, 440,0,523,587,0,523,440,0, 659,0,784,659,0,587,523,0, 587,0,587,659,0,587,494,0]
    kz=np.arange(int(.22*SR))/SR; kick=np.sin(2*np.pi*(46*kz+ (150-46)/28*(1-np.exp(-28*kz))))*np.exp(-13*kz); clap=nrm(bp(noise(.16),900,3400),-10)*np.exp(-30*np.arange(int(.16*SR))/SR); hat=nrm(hp(noise(.05),6000),-14)*np.exp(-90*np.arange(int(.05*SR))/SR)
    saw=lambda f,d,n=14: sum(np.sin(2*np.pi*f*k*np.arange(int(d*SR))/SR)/k for k in range(1,n) if f*k<9000)
    for i in range(nb):
        c=ch[(i//4)%4]; put(o,kick,i*b,.85); put(o,hat,i*b+b/2,.5); 
        if i%2: put(o,clap,i*b,.5)
        for h in(0,.5): put(o,lp(saw(c[0]/2 if c[0]>180 else c[0]/1,.21),650)*env(int(.21*SR),.004,.05),(i+h)*b,.26)
        s=sum(saw(f,.2,8) for f in c); put(o,lp(s,2300)*env(len(s),.004,.09),(i+.5)*b,.075)
        for h in(0,1):
            f=ld[(i*2+h)%32]
            if f: z=saw(f,.23,7); put(o,z*env(len(z),.004,.12)*np.exp(-5*np.arange(len(z))/SR),(i+h/2)*b,.11)
    o=nrm(np.tanh(o*1.2),-21.5); o=rev(o,.45,.2); y=nrm(babble(D,9,.4,.5),-24.5)
    for t,w,s in((1.6,'af_bella','Woohoo!'),(5.9,'am_puck','Yeah!'),(10.2,'bf_lily','Come on, dance!'),(14.8,'am_michael','Woo!'),(19.7,'af_nova','I love this song!'),(24.3,'bm_fable','Yes! Turn it up!'),(29.,'bf_emma','Hey!')): put(y,rev(voice(w,s,1.05),.5,.35),t,.62)
    return o+y
F={'cafe':(cafe,30),'station':(station,30),'street':(street,30),'airport':(airport,30),'rain':(rain,30),'party':(party,32)}
def tel(x): # nghe qua điện thoại: bỏ cực trầm và cực cao, giữ một ít trầm
    return bp(x,300,4200,2)+.22*lp(x,300)
if __name__=='__main__':
    for n in(sys.argv[1:] or F):
        f,D=F[n]; x=f(D+2.2); y=loop(tel(x),D,1.6 if n!='party' else .012); y=nrm(y,-21); pk=np.percentile(np.abs(y),99.9); y=np.tanh(y/max(.62,pk)*1.05)*max(.62,pk) if pk>.62 else y
        z=np.concatenate([y,y[:SR]]); w=f'{OUT}/{n}.wav'; sf.write(w,np.clip(z,-1,1).astype(np.float32),SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-ar','24000','-ac','1','-c:a','libmp3lame','-q:a','6','-id3v2_version','0','-map_metadata','-1',f'{OUT}/{n}.mp3'],check=True); print(n,D,'s',os.path.getsize(f'{OUT}/{n}.mp3')//1024,'KB rms',round(20*np.log10(rms(y)),1),'đỉnh',round(float(np.abs(y).max()),2),flush=True)
