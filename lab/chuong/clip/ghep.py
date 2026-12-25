# Ghép chữ lên cảnh 3D.  python3 ghep.py thu <thư mục cảnh> <giây,giây,…>   |   python3 ghep.py phim <thư mục cảnh> <ra.mp4>
import sys,os,json,base64,glob,subprocess,time
from playwright.sync_api import sync_playwright
D=os.path.dirname(os.path.abspath(__file__)); R=os.path.dirname(os.path.dirname(os.path.dirname(D))); fd=R+'/lab/skin5/font/'; b6=lambda p:base64.b64encode(open(p,'rb').read()).decode()
U={'latin':'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD','vietnamese':'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB'}
FF=''.join("@font-face{font-family:'Baloo 2';font-weight:%s;src:url(data:font/woff2;base64,%s) format('woff2');unicode-range:%s}"%('800' if w==800 else '600 700',b6(f'{fd}baloo-2-{k}-{w}-normal.woff2'),U[k]) for w in (600,800) for k in U)
def mo(p,src):
    b=p.chromium.launch(args=['--disable-gpu']); g=b.new_page(viewport={'width':1920,'height':1080}); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:300])); g.on('console',lambda m:m.type=='error' and er.append(m.text[:300]))
    g.set_content('<style>'+FF+'body{margin:0}</style><canvas id=c width=1920 height=1080></canvas>'); g.evaluate("()=>Promise.all(['600 20px','700 20px','800 20px'].map(f=>document.fonts.load(f+' \"Baloo 2\"','Aăâđếộữ+×')))"); g.add_script_tag(content=open(D+'/ve.js',encoding='utf8').read())
    M=json.load(open(src+'/meta.json')); H={os.path.basename(f)[:-5]:json.load(open(f)) for f in glob.glob(src+'/*.json') if 'meta' not in f}; g.evaluate('([m,h])=>ve.set(m,h)',[M,H]); return b,g,er
def tam(src,c,i):
    f=f'{src}/{c}/{i:04d}.jpg'
    if not os.path.exists(f): L=sorted(glob.glob(f'{src}/{c}/*.jpg')); f=min(L,key=lambda q:abs(int(os.path.basename(q)[:4])-i))
    return f
if __name__=='__main__':
    src=sys.argv[2]
    with sync_playwright() as p:
        b,g,er=mo(p,src); dur=g.evaluate('ve.DUR'); print('dài',dur)
        if sys.argv[1]=='thu':
            for t in sys.argv[3].split(','):
                f=round(float(t)*30); c,i=g.evaluate('f=>ve.plate(f)',f); fi=tam(src,c,i); k=int(os.path.basename(fi)[:4]); g.evaluate("([c,i,k])=>{if(HD[c]&&!HD[c][i])HD[c][i]=HD[c][k]||HD[c].find(Boolean)}",[c,i,k]); j=g.evaluate('([f,b])=>ve.khung(f,b,.9)',[f,b6(fi)]); open(f'/tmp/clip/g_{float(t):05.1f}.jpg','wb').write(base64.b64decode(j))
        else:
            n=round(dur*30); out=sys.argv[3]; ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-vf','format=yuv420p','-c:v','libx264','-preset','medium','-crf','18','-movflags','+faststart',out+'.tmp.mp4'],stdin=subprocess.PIPE); t0=time.time()
            for f in range(n):
                c,i=g.evaluate('f=>ve.plate(f)',f); ff.stdin.write(base64.b64decode(g.evaluate('([f,b])=>ve.khung(f,b,.95)',[f,b6(tam(src,c,i))])))
                if f%300==0: print(f,'/',n,round(time.time()-t0),'giây',flush=True)
            ff.stdin.close(); assert ff.wait()==0; os.replace(out+'.tmp.mp4',out); print('xong',round(time.time()-t0))
        print('lỗi',er[:5]); b.close()
