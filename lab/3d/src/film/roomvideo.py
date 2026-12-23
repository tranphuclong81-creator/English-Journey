# phim minh hoạ một căn phòng: nghe câu nào đồ rơi vào đúng chỗ câu đó. python3 roomvideo.py B02
import sys,json,io,base64,subprocess,time,os,numpy as np,cv2; sys.path.insert(0,'/tmp/film'); sys.path.insert(0,'/tmp/kho/play'); from shot import *; from PIL import Image,ImageDraw,ImageFont
import soundfile as sf; from b_export import out
id=sys.argv[1]; E=next(e for e in out()[0] if e['id']==id); W,H=1280,720; FPS=24; T=E['L']['T']; dur=E['L']['dur']+1.6; items=E['items']
# lúc rơi: ngay khi đọc xong cụm chỉ vị trí
def when(it):
    for i,s,a,b in T:
        j=s.lower().find(it['ph'].lower())
        if j>=0 and it['n'].split()[-1].lower() in s.lower() and it['t'][0]-.01<=a and b<=it['t'][1]+.01: return a+(b-a)*(j+len(it['ph']))/len(s)
    return it['t'][1]
D=sorted([(when(it),it) for it in items],key=lambda x:x[0]); 
for k in range(len(D)): 
    if D[k][1]['k']=='biscuits': D[k]=(D[k][1]['t'][0]+3.0,D[k][1])
print([(round(t,1),i['k']) for t,i in D],flush=True)
subprocess.run('cd /tmp/film && python3 mk.py site/js/rooms.js setkit.js filmcore.js rooms.js roomcore.js roomtest.js',shell=True,check=True)
S=Stage.__new__(Stage); prep(); S.port=serve(8300); S.pw=sync_playwright().start(); S.b=S.pw.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); S.pg=S.b.new_page(viewport={'width':1280,'height':720}); S.pg.route('**/fonts.g*',lambda r:r.abort()); S.pg.goto(f'http://127.0.0.1:{S.port}/index.html'); S.pg.wait_for_function('()=>window.__c&&__c.dbg&&__c.dbg.me',timeout=90000); S.pg.evaluate("()=>{__c.hide();return document.fonts.load('800 40px \"Baloo 2\"','Aăâđ')}"); S.pg.evaluate("()=>new Promise((ok,no)=>{const s=document.createElement('script');s.src='js/rooms.js';s.onload=ok;s.onerror=no;document.head.append(s)})"); S.pg.evaluate("()=>{window.FM=C3D_FILM(__ev('roomKit()'))}")
CM={'d':.86,'p':.42,'ty':.86}
def fr(L,drop,u,tt): x=S.pg.evaluate("a=>FM.vid(...a)",[id,L,drop,u,tt,W,H,CM]); return cv2.imdecode(np.frombuffer(base64.b64decode(x.split(',')[1]),np.uint8),1)
t0=time.time(); N=10; loop={}; drop={}
for k in range(len(D)+1):
    L=[[i['k'],i['sp']] for _,i in D[:k]]; loop[k]=[fr(L,None,1,q/N*np.pi*2/7) for q in range(N)] 
    if k<len(D): drop[k]=[fr(L,[D[k][1]['k'],D[k][1]['sp']],min(1,(q+.5)/11),q/24) for q in range(12)]
    print(k,f'{time.time()-t0:.0f}s',flush=True)
S.close()
F=lambda s,w=700: ImageFont.truetype([f for f in ('/tmp/fonts/Baloo2-Bold.ttf','/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf') if os.path.exists(f)][0],s)
def strip(s,it):
    """dải phụ đề, cụm chỉ chỗ tô vàng"""
    im=Image.new('RGBA',(W,96),(0,0,0,0)); d=ImageDraw.Draw(im); f=F(31); w=d.textlength(s,font=f)
    while w>W-150: f=F(f.size-1); w=d.textlength(s,font=f)
    x=(W-w)/2; d.rounded_rectangle([x-28,14,x+w+28,80],20,fill=(28,20,40,228)); j=s.lower().find(it.lower()) if it else -1; y=47
    if j<0: d.text((x,y),s,font=f,fill='#fff',anchor='lm')
    else:
        a,b,c=s[:j],s[j:j+len(it)],s[j+len(it):]; d.text((x,y),a,font=f,fill='#fff',anchor='lm'); x2=x+d.textlength(a,font=f); d.text((x2,y),b,font=f,fill='#ffd34a',anchor='lm'); d.text((x2+d.textlength(b,font=f),y),c,font=f,fill='#fff',anchor='lm')
    a=np.asarray(im).astype(np.uint16); return a[...,2::-1],a[...,3:]
ST=[(a,b,strip(s,next((i['ph'] for i in items if i['ph'].lower() in s.lower()),''))) for i,s,a,b in T]
n=int(dur*FPS); v=f'/tmp/film/{id}_v.mp4'; ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-crf','20','-preset','veryfast','-pix_fmt','yuv420p',v],stdin=subprocess.PIPE)
for q in range(n):
    t=q/FPS; k=sum(1 for a,_ in D if t>=a+.5); im=None
    for j,(a,_) in enumerate(D):
        if a<=t<a+.5: im=drop[j][min(11,int((t-a)*24))]; k=j
    if im is None: im=loop[k][int(t*12)%N]
    s=next((z for a,b,z in ST if a-.08<=t<b+.28),None)
    if s:
        im=im.copy(); c,al=s; R0=im[612:708].astype(np.uint16); im[612:708]=((R0*(255-al)+c*al)//255).astype(np.uint8)
    ff.stdin.write(im.tobytes())
ff.stdin.close(); ff.wait(); x,SR=sf.read(f'/tmp/kho/au/play/{id}.wav',dtype='float32'); o=np.zeros(int(n/FPS*SR),np.float32); o[:min(len(x),len(o))]=x[:len(o)]
for a,_ in D:  # tiếng "tách" nhẹ khi đồ chạm chỗ
    m=int((a+.3)*SR); z=np.arange(int(.12*SR))/SR; p=.1*np.sin(2*np.pi*(320*z+2700*z*z))*np.exp(-z*34); o[m:m+len(p)]+=p[:max(0,len(o)-m)]
sf.write(f'/tmp/film/{id}.wav',np.clip(o,-1,1),SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i',v,'-i',f'/tmp/film/{id}.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','128k','-movflags','+faststart',f'/tmp/film/{id}.mp4'],check=True); print('xong',os.path.getsize(f'/tmp/film/{id}.mp4')//1024,'KB',f'{time.time()-t0:.0f}s')
