# Dựng trang xem thử 5 skin mới (45..49) từ đúng bộ máy nhân vật của web lớp.
#   python3 lab/skin5/build.py            -> lab/skin5/index.html
# engine: lấy các đoạn dựng nhân vật, hạt, hiệu ứng, chiêu, dáng đi từ js/class3d.js rồi vá chỗ móc cho skin mới.
import re,sys,json,os
D=os.path.dirname(os.path.abspath(__file__)); R=os.path.dirname(os.path.dirname(D)); E=open(R+'/js/class3d.js',encoding='utf8').read()
def cut(a,b,s=E): i=s.index(a); return s[i:s.index(b,i)]
one=lambda a:cut(a,'\n')
# 1. khối dựng hình + chất liệu + khuôn mặt + nhân vật
A=cut('class Build{','/* ================= Cảnh =')
# 2. hạt, hiệu ứng, chiêu
F=cut('/* ================= Hiệu ứng skin: 1 kho hạt','/* ================= Bảng =')
# 3. dáng đi
P=cut('function pose(a,dt,t){','function ',E[E.index('function pose(a,dt,t){')+5:]) if 0 else None
i=E.index('function pose(a,dt,t){'); j=E.index('fxStep(a,dt,t)}',i)+len('fxStep(a,dt,t)}'); P=E[i:j]
def rep(s,a,b,n=1):
    assert s.count(a)==n,(s.count(a),a[:90]); return s.replace(a,b)
# ---- chỗ móc trong bộ dựng nhân vật (khi đưa lên web: đúng các dòng vá này) ----
A=rep(A,"const ty=an?'fur':","const ty=s.ty||(an?'fur':"); A=rep(A,"s.id===28?'metal':'cloth',V=1.27;","s.id===28?'metal':'cloth'),V=1.27;")
A=rep(A,"TG.add(B.mesh());if(G.p.length)","s.xb&&s.xb({s,o,B,G,TG,bodyG,root,P,V,dark,tone,ty,top,hc});TG.add(B.mesh());if(G.p.length)")
A=rep(A,"f(b);g.position.set(x,y,0);","f(b);s.xm&&s.xm(y>.5?'a':'l',x>0?1:-1,b,g,{tone,dark,V,P,top,s});g.position.set(x,y,0);")
A=rep(A,"sl=s.num||s.id===41;","sl=s.num||s.id===41||s.sl;"); A=rep(A,"b.as('cloth',tor(.073,.01),'#ffffff',k*.012","b.as('cloth',tor(.073,.01),s.sl||'#ffffff',k*.012")
A=rep(A,"const gl=s.id===15?","const gl=s.gl?s.gl:s.id===15?"); A=rep(A,"mt=s.id===15?'knit':","mt=s.gm?s.gm:s.id===15?'knit':"); A=rep(A,"if(paw||s.id===15){","if(paw||s.id===15||s.mit){")
A=rep(A,"hood=an&&s.id!==8;","hood=an&&s.id!==8||!!s.hd;"); A=rep(A,"else{/* mũ trùm hình thú","else if(!s.hd){/* mũ trùm hình thú")
A=rep(A,"head.add(H.mesh());if(HG.p.length)","s.xh&&s.xh({s,o,H,HG,head,P,y,tp,dark,tone,hc,hc2,hair:o.hair||0});head.add(H.mesh());if(HG.p.length)")
A=rep(A,"&&!s.phones){const q=chibi.x","&&!s.phones&&!s.hd&&!s.cov){const q=chibi.x")
P=rep(P,"let lx=a.sit?-.75:-sw*.8,rx=a.sit?-.75:sw*.8","let lx=a.sit?-.75:-sw*.8+(a.c.s.rl0||0)*(1-a.walk*.6),rx=a.sit?-.75:sw*.8+(a.c.s.rx0||0)*(1-a.walk*.6)")
P=rep(P,"fxStep(a,dt,t)}","a.c.av&&avStep(a,dt,t);a.c.s.xp&&a.c.s.xp(a,dt,t);fxStep(a,dt,t)}")
P=rep(P,"if(fk!==a.fk){","if(!a.c.av&&fk!==a.fk){")
# hạt: thêm hình mới nên tấm hình hạt có thêm hàng
F=rep(F,"gold:14,conf:15};","gold:14,conf:15,drop:16,smoke:17,bleaf:18,candy:19,spr:20,alien:21,shur:22,fish:23};")
F=rep(F,"const at=canvasTex(512,512,x=>","const at=canvasTex(512,768,x=>"); F=rep(F,"at(15,()=>x.fillRect(-26,-16,52,32))});","at(15,()=>x.fillRect(-26,-16,52,32));NEWG(at,x,p)});")
F=rep(F,"floor((vi+.5)/4.)))*.25;","floor((vi+.5)/4.)))*vec2(.25,.16666667);")
F=rep(F,"else{const b=Math.acos(1-2*(i+.5)/n)","else if(BOOM5[kind])BOOM5[kind](a,I,c,i,n,u,s,y0);else{const b=Math.acos(1-2*(i+.5)/n)")
F=rep(F,"if(m.material&&m.material!==matC&&m.material!==matG)m.material.dispose()","if(m.material&&m.material!==matC&&m.material!==matG&&m.material!==matP&&!m.userData.kp)m.material.dispose()",F.count("if(m.material&&m.material!==matC&&m.material!==matG)m.material.dispose()"))
# ---- đầu mới: bỏ mặt, tóc, tai, mũi cũ khi o.av có mặt ----
i=A.index("  H.as('skin',headGeo(),tone,0,y,0"); j=A.index("  const hair=hairSet(o.hair||0);",i); A=A[:i]+"  if(!o.av){\n"+A[i:j]+"  }\n"+A[j:]
A=rep(A,"  const hair=hairSet(o.hair||0);\n  if(!hood){H.as('hair',skullG()","  const hair=o.av?0:hairSet(o.hair||0);\n  if(!hood&&o.av){}else if(!hood){H.as('hair',skullG()")
A=rep(A,"  if(!hood){if(o.hair===1){","  if(!hood&&!o.av){if(o.hair===1){")
i=A.index("  const girl=(o.hair||0)>0,fm=new T.Mesh(faceGeo"); j=A.index("\n",i); A=A[:i]+"  let AV5=null;const girl=o.av?!!o.av.girl:(o.hair||0)>0;let fm;if(o.av){AV5=head5({tone:s.tone5||tone,...o.av,...(s.tone5?{tone:s.tone5}:{}),...(s.hc5?{hc:s.hc5,tip:s.tip5}:{}),hood:!!s.hd||hood,cov:!!(s.cov||s.hat||s.grad||s.beret||s.crown)});AV5.g.position.y=y;head.add(AV5.g);fm={material:null}}else{fm=new T.Mesh(faceGeo,face('open',girl,o.face|0,o.eye|0));fm.position.y=y;fm.scale.set(1.06,.96,1);fm.renderOrder=2;head.add(fm)}\n"+A[j+1:]
A=rep(A,"return{root,bodyG,head,fm,P,girl,","return{root,bodyG,head,fm,P,girl,av:AV5,")
A=rep(A,"[[-.42,.5,-.4],[-.14,.54,-.2],[.14,.54,.12],[.42,.5,.4]].forEach((q,i)=>H.as('hair'","if(!o.av)[[-.42,.5,-.4],[-.14,.54,-.2],[.14,.54,.12],[.42,.5,.4]].forEach((q,i)=>H.as('hair'")
# kính neon: đẩy lên trán để thấy mắt
i=A.index("  if(s.visor){"); j=A.index("\n",i); L=A[i:j]; L2=L.replace("y+.025","y+vy").replace("1.03,1,1)","vs,1,vs)").replace("  if(s.visor){","  if(s.visor){const vy=o.av?.232:.025,vs=o.av?1.09:1.03;"); assert L2.count("y+vy")>=4,L2.count("y+vy"); A=A[:i]+L2+A[j:]
# ---- dáng mới: thân gọn lại, chân dài ra, vai hẹp hơn; tổng chiều cao giữ nguyên ----
A=rep(A,"V=1.27;","NB=!!o.av,V=NB?1.05:1.27,LF=NB?.14:0,WX=NB?.86:1;")
A=rep(A,"TG.scale.y=V;","TG.scale.set(WX,V,NB?.92:1);TG.position.y=LF;")
A=rep(A,"g.position.y=.7*V;","g.position.y=.7*V+LF;g.scale.set(NB?.9:1,NB?1.02:1,1);"); A=rep(A,"g.position.set(k*.08,.56*V,-.19)","g.position.set(k*.08,.56*V+LF,-.19)"); A=rep(A,"g.position.set(0,.33*V,-.16)","g.position.set(0,.33*V+LF,-.16)")
A=rep(A,"limb(k*.232,.645*V,","limb(k*.232*WX,.645*V+LF-(NB?.028:0),"); A=rep(A,"limb(k*.105,.29*V,","limb(k*.105*(NB?.93:1),.29*V+LF,"); A=rep(A,"head.position.y=.69*V+.005;","head.position.y=.69*V+.005+LF;")
A=rep(A,"P.lL=leg(1);P.lR=leg(-1);","P.lL=leg(1);P.lR=leg(-1);if(NB)for(const l of[P.lL,P.lR])l.scale.set(.94,(.29*V+LF)/.382,.98);")
# vải mịn, bỏ vân ô vuông gây nhiễu
A=rep(A,"if(k<.5)return .5+.5*sin(p.x*210.+p.z*210.)*sin(p.y*230.);","if(k<.5)return n3(p*64.);")
A=rep(A,"float am=mk<.5?.1:mk<1.5?.3:","float am=mk<.5?.05:mk<1.5?.2:")
PRE="const T=window.THREE,PI=Math.PI,rnd=(a,b)=>a+Math.random()*(b-a),clamp=T.MathUtils.clamp,$=i=>document.getElementById(i),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},v3=new T.Vector3();\n"
CV=one('const canvasTex=')+'\n'+one('const glowTex=')+'\n'
AV=open(D+'/avatar.js',encoding='utf8').read()
def build(out=None):
    sk=open(D+'/skin5.js',encoding='utf8').read(); sh=open(D+'/show.js',encoding='utf8').read(); h=open(D+'/show.html',encoding='utf8').read(); s0,s1=sh.split('/*@@SAU@@*/')
    js='(()=>{"use strict";\n'+PRE+A+'\n'+s0+'\n'+CV+F+'\n'+P+'\n'+AV+'\n'+sk+'\n'+s1+'\n})();'
    import base64
    ff=''.join("@font-face{font-family:'Baloo 2';font-weight:%s;font-display:swap;src:url(data:font/woff2;base64,%s) format('woff2');unicode-range:%s}"%(w,base64.b64encode(open(D+f'/font/baloo-2-{k}-{w}-normal.woff2','rb').read()).decode(),u) for w in (600,800) for k,u in (('vietnamese','U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB'),('latin','U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215')))
    t=h.replace('/*FONT*/',ff).replace('/*JS*/',js.replace('</script','<\\/script')); out=out or D+'/index.html'; open(out,'w',encoding='utf8').write(t); open('/tmp/sk5/all.js','w',encoding='utf8').write(js); return len(t.encode())//1024
if __name__=='__main__': print(build(),'KB')
