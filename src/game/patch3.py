s=open('index.html',encoding='utf-8').read()
nb=open('nb.js',encoding='utf-8').read()
m="/* ---------- điều khiển luồng ---------- */"
assert s.count(m)==1
s=s.replace(m,nb+"\n"+m)
a=s.index("function base(g){");b=s.index("\nfunction brick(")
newbase=r'''function base(g){var df=E('defs',{},g);
 function lg(id,c1,c2){var o=E('linearGradient',{id:id,x1:0,y1:0,x2:0,y2:1},df);E('stop',{offset:0,'stop-color':c1},o);E('stop',{offset:1,'stop-color':c2},o);}
 lg('gSky','#6ebdf2','#eaf7ff');lg('gGnd','#dcc38d','#b59659');lg('gSteel','#dde4ea','#7f8996');lg('gYel','#ffd23f','#e09a00');lg('gClay','#c97a32','#8d4f1d');lg('gRed','#dd6a42','#a73e1f');lg('gGlass','#d7f0ff','#6fb3e6');
 var sky=R(g,0,0,360,200,'url(#gSky)');sky.setAttribute('stroke','none');
 var halo=C(g,322,34,26,'#fff3b0');halo.setAttribute('opacity',.45);halo.setAttribute('stroke','none');var sun=C(g,322,34,15,'#ffd84a');sun.setAttribute('stroke','none');
 [[30,60,1],[190,36,.8]].forEach(function(c,i){var o=G(g,{transform:'translate(0,'+c[1]+') scale('+c[2]+')'});var cl=G(o,{'class':'cloud'});cl.style.animationDuration=(60+i*25)+'s';cl.style.animationDelay='-'+(i*30)+'s';[[0,0,16],[16,-6,20],[36,0,15],[18,5,20]].forEach(function(a){var e=C(cl,a[0],a[1],a[2],'#fff');e.setAttribute('stroke','none');e.setAttribute('opacity',.9);});});
 var sk=G(g,{opacity:.55});[[14,150,26,46],[44,160,22,36],[72,142,30,54],[104,164,20,32],[270,152,28,44],[300,140,24,56],[330,158,26,38]].forEach(function(a){var r=R(sk,a[0],a[1],a[2],a[3]+(196-a[1]-a[3]),'#a9c4dc',1);r.setAttribute('stroke','none');});
 R(sk,80,120,7,40,'#a9c4dc',1).setAttribute('stroke','none');R(sk,306,112,7,34,'#a9c4dc',1).setAttribute('stroke','none');
 var gd=R(g,0,196,360,44,'url(#gGnd)');gd.setAttribute('stroke','none');L(g,0,196,360,196,'#2b2118',2);
 for(var i=0;i<14;i++){var p=E('ellipse',{cx:8+i*26+(i%3)*5,cy:224+(i%4)*5,rx:3,ry:1.6,fill:'#a98a4f',opacity:.5},g);}}'''
s=s[:a]+newbase+s[b:]
css='''@keyframes drift{from{transform:translateX(-80px)}to{transform:translateX(440px)}}.cloud{animation:drift 70s linear infinite}
@keyframes beltm{to{stroke-dashoffset:-24}}.belt{stroke-dasharray:12 12;animation:beltm .5s linear infinite}
@keyframes pul{0%,100%{opacity:.5}50%{opacity:1}}.pulse{animation:pul 1s ease-in-out infinite}
@keyframes fl{0%{transform:translateY(-6px);opacity:0}25%{opacity:1}100%{transform:translateY(60px);opacity:0}}.fall{animation:fl 2s linear infinite}
'''
s=s.replace("/* hoạt ảnh */","/* hoạt ảnh */\n"+css)
open('index.html','w',encoding='utf-8').write(s)
