import sys,json; sys.path.insert(0,'/tmp/kho/play'); from gen_kho import *; from n import N
O='/tmp/kho/au/play'; LV=[.2,.46,.85]; NK={'cafe':.92,'party':.8}
def mix(id,lv,out,t1=None):
    c=next(x for x in N if x['id']==id); v,sr=sf.read(f"{O}/{id}.wav",dtype='float32'); z,_=sf.read(f"{O}/noise/{c['noise']}.wav",dtype='float32'); j=json.load(open(f"{O}/{id}.json")); e=int((t1 or j['end'])*sr); v=v[:e]; z=z[:-sr]; n=np.resize(z,e)
    g=np.ones(e,np.float32)*.8
    for i,w,s,a,b in j['T']: g[int(a*sr):int(b*sr)]=.62 if w=='r' else 1
    k=int(.12*sr); g=np.convolve(g,np.ones(k)/k,'same'); x=v+n*g*LV[lv]*NK.get(c['noise'],1); f=int(1.2*sr); x[-f:]*=np.linspace(1,0,f); sf.write('/tmp/m.wav',np.clip(x,-1,1),sr); subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/m.wav','-c:a','libmp3lame','-q:a','4','-id3v2_version','0','-map_metadata','-1',out],check=True); print(out,round(e/sr),'s')
mix('N01',1,'/tmp/kho/send/Nghe thử - N01 quán cà phê, ồn vừa.mp3'); mix('N05',2,'/tmp/kho/send/Nghe thử - N05 trời mưa, ồn nhiều.mp3')
