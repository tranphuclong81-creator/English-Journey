# quay phim từng khung: python3 cap.py <phần> <tổng phần>  (mỗi phần một tệp mp4, ghép lại sau)
import sys,json,subprocess,time; sys.path.insert(0,'/tmp/pk'); from run1 import *
part,tot=int(sys.argv[1]),int(sys.argv[2]); FPS=24; W,HH=1280,720
A=dict(skin=8,hood=0,tone=0,hair=3,hc=0,face=6,eye=2); B=dict(skin=17,hood=0,tone=1,hair=2,hc=2,face=7,eye=2)
g=G((W,HH)); g.pg.evaluate("()=>{let s=12345;Math.random=()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};window.__t=0;G.AU.vt=0;G.AU.cap=[]}")
g.start(me=dict(look=A,name='Minh Anh'),op=dict(look=B,name='Bảo Ngân'),auto=1,hp=72,tot=5,stake=20,plan=[[1,1.9,0,2.5],[1,1.3,1,2.6],[1,1.7,0,2.6],[0,3.6,1,3.0],[1,1.6,0,2.3]],fix=['m_vivid','l3','g_astronomical','r_3','s_thrive'])
N0=int(sys.argv[3]) if len(sys.argv)>3 else None
if part==-1:   # chỉ tính để biết độ dài và ghi lịch tiếng
    n=0
    while True:
        g.pg.evaluate("([n,dt])=>{const r=G.R.render;G.R.render=()=>{};for(let i=0;i<n;i++){G.AU.vt+=dt;window.__t+=dt;G.OVR.draw(dt,window.__t)}G.R.render=r}",[24,1/FPS]); n+=24
        if g.pg.evaluate("()=>G.D.st")=='end' or n>4000: break
    n+=int(4.2*FPS); g.pg.evaluate("([n,dt])=>{const r=G.R.render;G.R.render=()=>{};for(let i=0;i<n;i++){G.AU.vt+=dt;window.__t+=dt;G.OVR.draw(dt,window.__t)}G.R.render=r}",[int(4.2*FPS),1/FPS])
    json.dump(dict(n=n,cap=g.pg.evaluate("()=>G.AU.cap")),open('/tmp/pk/cap.json','w')); print('khung',n,n/FPS,'giây',g.err[:3]); g.close(); sys.exit()
n=json.load(open('/tmp/pk/cap.json'))['n']; a=n*part//tot; b=n*(part+1)//tot
if len(sys.argv)>5: a,b=int(sys.argv[4]),int(sys.argv[5])
print('phần',part,a,b,flush=True)
if a: g.pg.evaluate("([n,dt])=>{const r=G.R.render;G.R.render=()=>{};for(let i=0;i<n;i++){G.AU.vt+=dt;window.__t+=dt;G.OVR.draw(dt,window.__t)}G.R.render=r}",[a,1/FPS])
ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r',str(FPS),'-i','-','-c:v','libx264','-crf','19','-preset','veryfast','-pix_fmt','yuv420p','-r',str(FPS),f'/tmp/pk/seg{part if len(sys.argv)<6 else chr(97+part)}.mp4'],stdin=subprocess.PIPE); t0=time.time()
for i in range(a,b):
    g.pg.evaluate("dt=>{G.AU.vt+=dt;window.__t+=dt;G.OVR.draw(dt,window.__t)}",1/FPS); ff.stdin.write(g.pg.screenshot(type='jpeg',quality=93,timeout=90000))
    if (i-a)%120==0: print(i-a,f'{time.time()-t0:.0f}s',g.err[-2:],flush=True)
ff.stdin.close(); ff.wait(); print('xong',f'{time.time()-t0:.0f}s'); g.close()
