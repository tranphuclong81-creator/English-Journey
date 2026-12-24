# Trang xem thử 3 skin mới (50 Phù Thuỷ, 51 Cướp Biển, 52 Ngôi Sao), dựng trên nhân vật mới của lab/skin5.
#   python3 lab/skin-moi/build.py [thư mục ra]   -> index.html + font
import os,sys,re,shutil
D=os.path.dirname(os.path.abspath(__file__)); S5=os.path.join(os.path.dirname(D),'skin5'); sys.path.insert(0,S5); sys.dont_write_bytecode=True
import importlib.util; sp=importlib.util.spec_from_file_location('b5',S5+'/build.py'); b=importlib.util.module_from_spec(sp); sp.loader.exec_module(b); rep=b.rep
F=rep(b.F,'shur:22,fish:23};','shur:22,fish:23,zzz:24,shav:25,petal:26,bang:27};'); F=rep(F,'canvasTex(512,768,x=>','canvasTex(512,896,x=>'); F=rep(F,'vec2(.25,.16666667)','vec2(.25,.14285714)'); F=rep(F,'NEWG(at,x,p)});','NEWG(at,x,p);NEWH(at,x,p)});')
F=rep(F,'g.visible=a.c.root.visible&&d<17','g.visible=a.c.root.visible&&d<60')  # chỉ ở trang xem thử: máy quay lùi xa trên màn hình dọc
R=lambda p:open(p,encoding='utf8').read()
sh=R(S5+'/show.js'); s0,s1=sh.split('/*@@SAU@@*/')
i=s1.index('const NFO={'); j=s1.index('\nconst STY=',i)
s1=s1[:i]+R(D+'/nfo.js').strip()+s1[j:]
s1=rep(s1,'[45,46,47,48,49]','[50,51,52]',s1.count('[45,46,47,48,49]')); s1=rep(s1,"id:45,sty:0","id:50,sty:0"); s1=rep(s1,'id===46||id===47',"id===51"); s1=rep(s1,'A.look.skin===46?1.2:1','A.look.skin===51?1.36:A.look.skin===52?1.1:1'); s1=rep(s1,"'5 skin mới'","'3 skin mới'"); s1=rep(s1,"SK.filter(k=>k.id<45)","SK.filter(k=>k.id<50)")
js='(()=>{"use strict";\n'+b.PRE+b.A+'\n'+s0+'\n'+b.CV+F+'\n'+b.P+'\n'+b.AV+'\n'+R(S5+'/skin5.js')+'\n'+R(D+'/skin3.js')+'\n'+s1+'\n})();'
U=(('vietnamese','U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB'),('latin','U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215'))
ff=''.join("@font-face{font-family:'Baloo 2';font-weight:%d;font-display:swap;src:url(font/baloo-2-%s-%d-normal.woff2) format('woff2');unicode-range:%s}"%(w,k,w,u) for w in (600,800) for k,u in U)
out=sys.argv[1] if len(sys.argv)>1 else D+'/dist'; os.makedirs(out+'/font',exist_ok=True)
h=rep(R(S5+'/show.html'),'<title>Nhân vật mới: bản xem thử</title>','<title>Skin mới: bản xem thử</title><meta name="claude:search" content="Trang xem thử ba bộ trang phục 3D cho nhân vật chibi: Phù Thuỷ Tập Sự, Thuyền Trưởng Cướp Biển, Ngôi Sao Sân Khấu. Bấm để đổi bộ, xoay nhân vật, dùng chiêu, đi thử và đổi kiểu mặt.">')
for f in os.listdir(S5+'/font'): shutil.copy(S5+'/font/'+f,out+'/font/'+f)
open(out+'/app.js','w',encoding='utf8').write(js); open(out+'/index.html','w',encoding='utf8').write(h.replace('/*FONT*/',ff).replace('<script>/*JS*/</script>','<script src="app.js"></script>')); print(len(js)//1024,'KB')
