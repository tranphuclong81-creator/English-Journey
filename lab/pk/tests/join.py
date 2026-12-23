# ghép phim: 3 khung mở đầu + các đoạn đã quay + tiếng
import subprocess,cv2,numpy as np,json
FPS=24; W,H=1280,720; enc=lambda f:subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-crf','25','-preset','medium','-pix_fmt','yuv420p',f],stdin=subprocess.PIPE)
S=[cv2.cvtColor(cv2.imread(f'/tmp/pk/op{i}.png'),cv2.COLOR_BGR2RGB) for i in range(3)]; P=enc('/tmp/pk/p_open.mp4'); T=[1.9,1.9,1.2]; X=6; n0=0
for i,im in enumerate(S):
    m=int(T[i]*FPS)
    for k in range(m):
        a=im
        if i<2 and k>=m-X: u=(k-m+X+1)/X; a=cv2.addWeighted(im,1-u,S[i+1],u,0)
        if i==2 and k>=m-X: a=(im*(1-(k-m+X+1)/X)).astype(np.uint8)
        P.stdin.write(a.tobytes()); n0+=1
P.stdin.close(); P.wait(); print('mở đầu',n0/FPS)
def rd(f,a,b):
    c=cv2.VideoCapture(f); i=0
    while True:
        ok,x=c.read()
        if not ok or i>=b: break
        if i>=a: yield x
        i+=1
P=enc('/tmp/pk/p_main.mp4'); n=0
for f,a,b in (('sega.mp4',0,156),('seg0.mp4',156,660),('segb.mp4',0,210),('seg1.mp4',16,9999)):
    k=0
    for x in rd('/tmp/pk/'+f,a,b): P.stdin.write(cv2.cvtColor(x,cv2.COLOR_BGR2RGB).tobytes()); n+=1; k+=1
    print(f,k)
P.stdin.close(); P.wait(); print('khung chính',n,json.load(open('/tmp/pk/cap.json'))['n'])
open('/tmp/pk/l.txt','w').write("file 'p_open.mp4'\nfile 'p_main.mp4'\n"); subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i','/tmp/pk/l.txt','-c','copy','/tmp/pk/v.mp4'],check=True)
subprocess.run(['python3','/tmp/pk/mix.py','/tmp/pk/cap.json','/tmp/pk/a.wav',str(n0/FPS)],check=True)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/pk/v.mp4','-i','/tmp/pk/a.wav','-map','0:v','-map','1:a','-c:v','copy','-af','loudnorm=I=-16:TP=-1.5:LRA=11','-ar','44100','-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart','/tmp/pk/pk.mp4'],check=True)
