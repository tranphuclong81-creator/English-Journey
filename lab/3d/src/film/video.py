# quay một phim ra mp4 có phụ đề để thầy xem nhanh: python3 video.py D01 24
import sys,json,base64,io,subprocess,os,numpy as np,time; sys.path.insert(0,'/tmp/film'); from shot import *
import wave
id=sys.argv[1]; FPS=int(sys.argv[2]) if len(sys.argv)>2 else 24; W,H=1280,720; D={x['id']:x for x in json.load(open('/tmp/film/site/dub.json'))}[id]
S=Stage(size=(W,H)); I=S.pg.evaluate("I=>FM.load(I)",D); end=I['end']; n=int(end*FPS)
S.pg.evaluate("""([L])=>{const c=document.createElement('canvas');c.width=1280;c.height=720;const x=c.getContext('2d');window.__cap=(t)=>{const u=FM.frameC(t,1280,720);x.drawImage(u,0,0);const l=L.find(l=>t>=l.a-.12&&t<l.b+.3);if(l){x.font='700 34px "Baloo 2"';const e=l.n+': ',w1=x.measureText(e).width,w=w1+x.measureText(l.t).width;x.font='600 23px "Baloo 2"';const w2=x.measureText(l.vi).width,W0=Math.max(w,w2)+48;x.fillStyle='rgba(18,12,28,.78)';x.beginPath();x.roundRect(640-W0/2,592,W0,92,18);x.fill();x.font='700 34px "Baloo 2"';x.textAlign='left';x.fillStyle=l.w==='A'?'#8fe3ff':'#ffb27a';x.fillText(e,640-w/2,634);x.fillStyle='#fff';x.fillText(l.t,640-w/2+w1,634);x.font='600 23px "Baloo 2"';x.textAlign='center';x.fillStyle='#e2d9ef';x.fillText(l.vi,640,668)}return c.toDataURL('image/jpeg',.92)}}""",[[dict(a=a,b=b,w=w,t=t,vi=q['vi'],n=D['cast'][w][0]) for (a,b,w,t),q in zip(I['L'],D['L'])]])
tmp=f'/tmp/film/{id}_v.mp4'; ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-crf','20','-preset','veryfast','-pix_fmt','yuv420p',tmp],stdin=subprocess.PIPE); t0=time.time()
for k in range(n):
    u=S.pg.evaluate("t=>__cap(t)",k/FPS); ff.stdin.write(base64.b64decode(u.split(',')[1]))
    if k%100==0: print(k,n,f'{time.time()-t0:.0f}s',flush=True)
ff.stdin.close(); ff.wait(); S.close()
import soundfile as sf
SR=24000; v,_=sf.read(f'/tmp/kho/au/play/{id}.wav',dtype='float32'); o=np.zeros(int(end*SR)+SR,np.float32)
for (a,b,w,t),q in zip(I['L'],D['L']): x=v[int(q['s'][0]*SR):int(q['s'][1]*SR)]; i=int(a*SR); o[i:i+len(x)]+=x
nm={'D01':'cafe','D02':'station','D03':'street','D04':'airport','D05':'rain','D06':'party'}[id]; z,_=sf.read(f'/tmp/kho/au/play/noise/{nm}.wav',dtype='float32'); z=np.resize(z[:-SR],len(o)); o+=z*(.13 if id!='D06' else 0); o=o[:int(n/FPS*SR)]; f=int(.8*SR); o[-f:]*=np.linspace(1,0,f); sf.write(f'/tmp/film/{id}.wav',np.clip(o,-1,1),SR)
out=f'/tmp/film/{id}.mp4'; subprocess.run(['ffmpeg','-y','-loglevel','error','-i',tmp,'-i',f'/tmp/film/{id}.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','128k','-movflags','+faststart','-shortest',out],check=True); print('xong',out,os.path.getsize(out)//1024,'KB',flush=True)
