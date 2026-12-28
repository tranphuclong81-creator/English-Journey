# Trang xem thử skin 65 (mở được không cần mạng).   python3 lab/skin12/build.py -> lab/skin12/index.html
import os,sys,base64,subprocess
D=os.path.dirname(os.path.abspath(__file__)); R=os.path.dirname(os.path.dirname(D))
E=open(R+'/js/class3d.js',encoding='utf8').read(); rd=lambda f:open(D+'/'+f,encoding='utf8').read()
def cut(a,b): i=E.index(a); return E[i:E.index(b,i)]
one=lambda a:cut(a,'\n')
A=cut('class Build{','/* ================= Cảnh ='); F=cut('/* ================= Hiệu ứng skin: 1 kho hạt','/* ================= Bảng =')
if '/* ================= 65 ' not in F:
    m='/* cỡ công trình: ngoài trời để nguyên'; assert F.count(m)==1; F=F.replace(m,rd('skin12.js')+m)
i=E.index('/* ---- cảm xúc sống'); e='SIG.HR.pose(a,dt,t)}'; j=E.index(e,E.index('function pose(a,dt,t){',i)); P=(E[i:j]+e).replace('damStep(a,dt,t);','')
TH=cut('let ts,tc,trt,tpx;','const FKEY=')
PRE="const T=window.THREE,PI=Math.PI,rnd=(a,b)=>a+Math.random()*(b-a),clamp=T.MathUtils.clamp,$=i=>document.getElementById(i),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},v3=new T.Vector3();\n"
s0,s1=rd('show.js').split('/*@@SAU@@*/')
js='(()=>{"use strict";\n'+PRE+s0+A+'\nenvInit();\n'+one('const canvasTex=')+'\n'+one('const glowTex=')+'\n'+one('const rayTex=')+'\n'+rd('canh.js')+F+'\nlet KO=null,me=null,seat=0,talking=0;const gone=()=>false,push=()=>{},key={},FC={state:()=>({running:false})};\n'+P+'\n'+TH+'\nfxInit();\n'+s1+'\n})();'
open('/tmp/n/a.js','w').write(js); r=subprocess.run(['node','--check','/tmp/n/a.js'],capture_output=True,text=True); print(r.stderr[:600] or 'cú pháp ổn')
ft=''
for k,u in(('vietnamese','U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB'),('latin','U+0000-00FF,U+2000-206F')):
    for w in(600,800): ft+="@font-face{font-family:'Baloo 2';font-weight:%d;src:url(data:font/woff2;base64,%s) format('woff2');unicode-range:%s}"%(w,base64.b64encode(open(f'{R}/lab/skin5/font/baloo-2-{k}-{w}-normal.woff2','rb').read()).decode(),u)
three=open(sys.argv[1] if len(sys.argv)>1 else '/tmp/n/three160.min.js',encoding='utf8').read().replace('</script','<\\/script')
h=rd('show.html').replace('/*FONT*/',ft).replace('/*THREE*/',three).replace('/*JS*/',js.replace('</script','<\\/script')); open(D+'/index.html','w',encoding='utf8').write(h); print(len(h)//1024,'KB')
