# ghép tiếng cho phim theo đúng lịch phát của trận: python3 mix.py cap.json ra.wav [lệch đầu]
import sys,json,numpy as np,soundfile as sf; sys.path.insert(0,'/tmp/pk')
from scipy.signal import resample_poly
SR=44100; d=json.load(open(sys.argv[1])); off=float(sys.argv[3]) if len(sys.argv)>3 else 0; n=int((d['n']/24+off+.2)*SR); o=np.zeros(n); D=json.loads(open('/tmp/pk/site/js/pk-data.js',encoding='utf8').read().split('window.I8_PK_DATA=',1)[1].rstrip().rstrip(';'))
B={k:sf.read(f'/tmp/pk/au/{k}.wav')[0] for k in('pk-fx','pk-voice')}; B['pk-voice']=resample_poly(B['pk-voice'],147,80)
ev=[]
for t,k,g,r in d['cap']:
    if k=='#music': ev.append((t+off,g,r)); continue
    f,a,l=D['snd'][k]; x=B[f][int(a*SR):int((a+l+.03)*SR)]
    if r!=1: x=np.interp(np.arange(0,len(x),r),np.arange(len(x)),x)
    i=int((t+off)*SR); m=min(len(x),n-i)
    if m>0: o[i:i+m]+=x[:m]*g
m=np.load('/tmp/pk/au/music.npy'); G=np.zeros(n); c=0.; ev.sort(); st=ev[0][0] if ev else 0
for j,(t,g,tc) in enumerate(ev):
    a=int(t*SR); b=int(ev[j+1][0]*SR) if j+1<len(ev) else n; u=np.arange(b-a)/SR; G[a:b]=g+(c-g)*np.exp(-u/(tc/2.5)); c=G[b-1] if b>a else c
i0=int(st*SR); mu=np.zeros(n); mu[i0:]=np.resize(m,n-i0); o+=mu*G
pk=np.abs(o).max(); print('đỉnh trước nén',round(pk,2)); o=np.tanh(o*1.05)/np.tanh(1.05)*.93; k=int(.5*SR); o[-k:]*=np.linspace(1,0,k); sf.write(sys.argv[2],o,SR); print('dài',n/SR)
