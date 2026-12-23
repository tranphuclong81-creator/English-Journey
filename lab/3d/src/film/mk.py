import re,sys
S='/tmp/film/src/'
head="window.C3D_FILM=K=>{const{T,S,Build,Cut,MT,M0,rb,box,cyl,cap,sph,tor,cone,matP,matS,matG,canvasTex,X,ZF,ZB,ZC,ZL,HT,el,$,A,PI,TAU,CO,SI,clamp,wrap}=K;const M=(k,f)=>M0('P:'+k,f),lath=(k,p,n=32)=>M('la'+k,()=>new T.LatheGeometry(p.map(q=>new T.Vector2(q[0],q[1])),n));\n"
body=''.join(open(S+f,encoding='utf8').read()+'\n' for f in sys.argv[2:])
open(sys.argv[1],'w',encoding='utf8').write("/* ---------- Rạp phim của phòng học 3D: phim hoạt hình để lồng tiếng (tệp dựng tự động) ---------- */\n"+head+body+"\n};\n")
