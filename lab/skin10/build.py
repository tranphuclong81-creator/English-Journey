# Dựng trang xem thử 10 phác thảo skin (50..59) từ đúng bộ máy nhân vật của web lớp.   python3 lab/skin10/build.py -> lab/skin10/index.html
import os,base64,re,json,subprocess
D=os.path.dirname(os.path.abspath(__file__)); R=os.path.dirname(os.path.dirname(D)); E=open(R+'/js/class3d.js',encoding='utf8').read(); rd=lambda f:open(D+'/'+f,encoding='utf8').read()
def cut(a,b,s=E): i=s.index(a); return s[i:s.index(b,i)]
one=lambda a:cut(a,'\n')
A=cut('class Build{','/* ================= Cảnh ='); F=cut('/* ================= Hiệu ứng skin: 1 kho hạt','/* ================= Bảng =')
i=E.index('function pose(a,dt,t){'); P=E[i:E.index('fxStep(a,dt,t)}',i)+len('fxStep(a,dt,t)}')].replace('damStep(a,dt,t);','').replace('avStep(a,dt,t);','av10(a,dt,t);')
PRE="const T=window.THREE,PI=Math.PI,rnd=(a,b)=>a+Math.random()*(b-a),clamp=T.MathUtils.clamp,$=i=>document.getElementById(i),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},v3=new T.Vector3();\n"
CV=one('const canvasTex=')+'\n'+one('const glowTex=')+'\n'+one('const rayTex=')+'\n'
def fonts():
    f=R+'/lab/skin5/font/'; U={'latin':'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD','vietnamese':'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB'}
    o=''
    for w in (600,800):
        for k in ('vietnamese','latin'):
            p=f'{f}baloo-2-{k}-{w}-normal.woff2'
            if not os.path.exists(p): continue
            o+="@font-face{font-family:'Baloo 2';font-weight:%d;font-display:swap;src:url(data:font/woff2;base64,%s) format('woff2')%s}"%(w,base64.b64encode(open(p,'rb').read()).decode(),(';unicode-range:'+U[k]) if k in U else '')
    return o
def build(out=None):
    sh=rd('show.js'); s0,s1=sh.split('/*@@SAU@@*/'); land=rd('dat.json') if os.path.exists(D+'/dat.json') else '[]'
    js='(()=>{"use strict";\n'+PRE+A+'\n'+s0+'\n'+CV+F+'\n'+P+'\nconst LAND9='+land+';\n'+rd('skin10.js')+'\n'+'\n'.join(rd(f) for f in sorted(os.listdir(D)) if re.match(r'fx-\d',f))+'\n'+s1+'\n})();'
    t=rd('show.html').replace('/*FONT*/',fonts()).replace('/*JS*/',js.replace('</script','<\\/script')); out=out or D+'/index.html'; open(out,'w',encoding='utf8').write(t); os.makedirs('/tmp/sk10',exist_ok=True); open('/tmp/sk10/all.js','w',encoding='utf8').write(js)
    r=subprocess.run(['node','--check','/tmp/sk10/all.js'],capture_output=True,text=True); print(r.stderr[:900] or 'cú pháp ổn',len(t.encode())//1024,'KB')
if __name__=='__main__': build()
