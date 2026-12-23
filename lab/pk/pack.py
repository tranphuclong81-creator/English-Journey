# gom tiếng động, giọng, nhạc thành ba tệp mp3 + tệp dữ liệu câu hỏi
import numpy as np,json,os,subprocess,sys,soundfile as sf
sys.path.insert(0,'/tmp/pk'); from bank import bank; import sfx
from scipy.signal import resample_poly
REPO='/home/claude/english-journey'; OUT=sys.argv[1] if len(sys.argv)>1 else '/tmp/pk/site'
os.makedirs(OUT+'/audio/play',exist_ok=True); os.makedirs(OUT+'/js',exist_ok=True); snd={}
def enc(a,sr,name,q):
    w=f'/tmp/pk/au/{name}.wav'; sf.write(w,np.clip(a,-.98,.98),sr); subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-ac','1','-c:a','libmp3lame','-q:a',str(q),'-write_xing','1','-id3v2_version','0','-map_metadata','-1',f'{OUT}/audio/play/{name}.mp3'],check=True); print(name,round(len(a)/sr,1),'s',os.path.getsize(f'{OUT}/audio/play/{name}.mp3')//1024,'KB')
Z=np.load('/tmp/pk/au/sfx.npz'); P=[np.zeros(4410)]; t=.1
def put(k,a):
    global t
    snd[k]=['pk-fx',round(t,3),round(len(a)/44100,3)]; P.append(a); P.append(np.zeros(int(.14*44100))); t+=len(a)/44100+int(.14*44100)/44100
for k in Z.files: put(k,Z[k])
for f in sorted(os.listdir('/tmp/pk/au')):   # giọng dẫn trận: hạ giọng, thêm tiếng vang nhà thi đấu
    if not f.startswith('ann_'): continue
    a=np.load('/tmp/pk/au/'+f).astype(float); a=a/np.abs(a).max(); a=resample_poly(a,44100*100//300,24000*94//300) ; a=sfx.sat(a*.9,1.7); a=sfx.rv(a,1.5,.3,br=4200); a=sfx.nm(sfx.trim(a),.8); put('v:'+f[4:-4],a)
enc(np.concatenate(P),44100,'pk-fx',6)
V=json.load(open('/tmp/pk/au/voice.json')); VA=np.load('/tmp/pk/au/voice.npy').astype(float); from bank import V as VOC; X=[np.zeros(2400)]; t=.1
def putv(k,a,db=-19):
    global t
    m=np.abs(a)>.012; a=a*(10**(db/20)/np.sqrt(np.mean(a[m]**2))); a=np.tanh(a*1.1)/1.1; n=int(.006*24000); a[:n]*=np.linspace(0,1,n); e=int(.03*24000); a[-e:]*=np.linspace(1,0,e); snd[k]=['pk-voice',round(t,3),round(len(a)/24000,3)]; X.append(a); X.append(np.zeros(3360)); t+=len(a)/24000+.14
for v in VOC:
    a=np.load('/tmp/pk/au/w/'+v['w'].replace(' ','_')+'.npy').astype(float); q=np.where(np.abs(a)>np.abs(a).max()*.02)[0]; putv('w:'+v['w'],a[max(0,q[0]-480):min(len(a),q[-1]+1400)].copy())
for k,(a,l) in V.items():
    if k.startswith('l:'): putv(k,VA[int(a*24000):int((a+l)*24000)].copy())
enc(np.concatenate(X),24000,'pk-voice',6)
# câu nghe mới: tệp riêng, chỉ tải khi trận có câu nghe
H=[np.zeros(2400)]; t=.1; X=H; B2=json.load(open('/tmp/pk/bank2.json',encoding='utf8'))+json.load(open('/tmp/pk/bank3.json',encoding='utf8'))
for q in B2:
    if q['k']!='hear' and not q.get('say'): continue
    a=np.load(f"/tmp/pk/au/h/{q['id']}.npy").astype(float); m=np.abs(a)>.012; a=a*(10**(-19/20)/np.sqrt(np.mean(a[m]**2))); a=np.tanh(a*1.1)/1.1; n=int(.006*24000); a[:n]*=np.linspace(0,1,n); e=int(.03*24000); a[-e:]*=np.linspace(1,0,e); snd['l:'+q['id']]=['pk-hear',round(t,3),round(len(a)/24000,3)]; H.append(a); H.append(np.zeros(2880)); t+=len(a)/24000+.12
enc(np.concatenate(H),24000,'pk-hear',7)
m=np.load('/tmp/pk/au/music.npy'); N=int(.3*44100); enc(np.concatenate([m[-N:],m,m[:N*2]]),44100,'pk-music',5)
Q=[]
for q in bank()+B2:
    q={k:v for k,v in q.items() if k not in('say','vo','p','ipa','aud','lv')}
    if 'al' in q: snd['l:'+q['id']]=snd[q.pop('al')]
    Q.append(q)
open(OUT+'/js/pk-data.js','w',encoding='utf8').write('/* ---------- Câu hỏi võ đài PK: từ vựng, hình ảnh, nghe, ngữ pháp, giao tiếp (tệp dựng tự động từ lab/pk/bank.py và bank2.py) ---------- */\nwindow.I8_PK_DATA='+json.dumps(dict(q=Q,snd=snd,loop=round(len(m)/44100,4)),ensure_ascii=False,separators=(',',':'))+';\n'); print('câu hỏi',len(Q),os.path.getsize(OUT+'/js/pk-data.js')//1024,'KB')
