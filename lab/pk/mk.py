import sys
S='/tmp/pk/src/'; FS='/tmp/film/src/'
def src(f): return open((FS if f.startswith('@') else S)+f.lstrip('@'),encoding='utf8').read()+'\n'
head="/* ---------- Võ đài PK của phòng học 3D: cổng đá, hư không, võ đài nổi, đấu từ vựng (tệp dựng tự động) ---------- */\nwindow.C3D_PK=K=>{const{T,S,Build,Cut,MT,M0,rb,box,cyl,cap,sph,tor,cone,matP,matS,matG,canvasTex,X,ZF,ZB,ZC,ZL,HT,el,$,A,PI,TAU,CO,SI,clamp,wrap}=K;const M=(k,f)=>M0('K:'+k,f),lath=(k,p,n=32)=>M('la'+k,()=>new T.LatheGeometry(p.map(q=>new T.Vector2(q[0],q[1])),n));\n"
def build(out,files): open(out,'w',encoding='utf8').write(head+''.join(src(f) for f in files)+"};\n")
if __name__=='__main__': build(sys.argv[1],sys.argv[2:])
