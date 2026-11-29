/* ---------- hình ảnh mới ---------- */
function seq(Ps,D,fn,end,i){i=i||1;if(i>=Ps.length){if(end)end();return;}var a=Ps[i-1],b=Ps[i];track(tween(D[i-1],function(k){fn(a.map(function(v,j){return lerp(v,b[j],k);}));},function(){seq(Ps,D,fn,end,i+1);}));}
function burst(p,x,y,n,col,rx,ry,ms,r){var cs=[];for(var i=0;i<n;i++){var c=C(p,x,y,r||3,col);c.setAttribute('stroke','none');cs.push(c);}track(tween(ms,function(k){cs.forEach(function(c,i){var a=i/n*6.28+1;c.setAttribute('cx',x+Math.cos(a)*rx*k);c.setAttribute('cy',y+Math.sin(a)*ry*k-12*k);c.setAttribute('opacity',1-k);});},function(){cs.forEach(function(c){c.remove();});}));}
function ik(tx,ty){var bx=258,by=152,l1=88,l2=72;var dx=tx-bx,dy=ty-by,d=Math.max(20,Math.min(Math.hypot(dx,dy),l1+l2-.5));var A=Math.acos((l1*l1+d*d-l2*l2)/(2*l1*d)),phi=Math.atan2(dy,dx);var c1=[bx+l1*Math.cos(phi+A),by+l1*Math.sin(phi+A)],c2=[bx+l1*Math.cos(phi-A),by+l1*Math.sin(phi-A)];var e=c1[1]<c2[1]?c1:c2;var vx=tx-e[0],vy=ty-e[1],vl=Math.hypot(vx,vy)||1;return{ex:e[0],ey:e[1],tx:e[0]+vx/vl*l2,ty:e[1]+vy/vl*l2};}
var NB={};

/* 1 máy xúc */
NB[1]=function(g,done){
 var mound=G(g,{});P(mound,'122,196 138,174 158,160 182,166 202,196','url(#gClay)');
 [[148,182,3],[170,178,2.5],[160,190,3.5],[188,188,2.2],[140,188,2]].forEach(function(a){var c=C(mound,a[0],a[1],a[2],'#6e3f16');c.setAttribute('stroke','none');});
 mound.style.transformOrigin='160px 196px';
 T(g,162,214,'đất sét (clay)','lbl');
 /* xe tải */
 R(g,14,150,32,32,'#c0392b',5);R(g,20,156,18,13,'url(#gGlass)',2);R(g,46,140,88,42,'url(#gSteel)',3);R(g,50,144,80,36,'#4b535c',2);R(g,10,180,126,8,'#2b2118',3);
 var load=R(g,52,178,76,0,'url(#gClay)',3);
 [34,100,122].forEach(function(x){C(g,x,188,10,'#2b2118');C(g,x,188,4,'#9aa5b1');});
 T(g,78,214,'xe tải','lbl');
 /* máy xúc */
 R(g,222,184,102,16,'#2b2118',8);[238,262,286,308].forEach(function(x){C(g,x,192,5,'#6b7480');});
 R(g,236,150,64,34,'url(#gYel)',5);R(g,266,118,38,34,'url(#gYel)',4);R(g,271,123,27,20,'url(#gGlass)',2);R(g,300,156,18,26,'#555a62',3);
 L(g,284,126,296,138,'#fff',2).setAttribute('opacity',.7);
 T(g,276,214,'máy xúc (digger)','lbl');
 var bo=L(g,0,0,0,0,'#2b2118',17),bi=L(g,0,0,0,0,'#f2b705',11),so=L(g,0,0,0,0,'#2b2118',14),si=L(g,0,0,0,0,'#f2b705',8);
 var j0=C(g,258,152,6,'#6b7480'),j1=C(g,0,0,6,'#6b7480');
 var bk=G(g,{});P(bk,'2,-9 -22,-9 -27,9 -3,14','#6b7480');L(bk,-24,9,-28,15,'#2b2118',2);L(bk,-17,11,-20,17,'#2b2118',2);L(bk,-10,13,-12,19,'#2b2118',2);
 var lump=E('ellipse',{cx:-13,cy:-3,rx:10,ry:6,fill:'#9a5a22',stroke:'#2b2118','stroke-width':1.5},bk);
 function upd(a){var r=ik(a[0],a[1]);bo.setAttribute('x1',258);bo.setAttribute('y1',152);bo.setAttribute('x2',r.ex);bo.setAttribute('y2',r.ey);bi.setAttribute('x1',258);bi.setAttribute('y1',152);bi.setAttribute('x2',r.ex);bi.setAttribute('y2',r.ey);
  so.setAttribute('x1',r.ex);so.setAttribute('y1',r.ey);so.setAttribute('x2',r.tx);so.setAttribute('y2',r.ty);si.setAttribute('x1',r.ex);si.setAttribute('y1',r.ey);si.setAttribute('x2',r.tx);si.setAttribute('y2',r.ty);
  j1.setAttribute('cx',r.ex);j1.setAttribute('cy',r.ey);bk.setAttribute('transform','translate('+r.tx+','+r.ty+') rotate('+a[2]+')');lump.setAttribute('opacity',a[3]);}
 var A=[205,112,10,0],B=[165,150,0,0],Cc=[150,188,-15,0],D=[146,186,35,1],Ee=[150,112,35,1],F=[112,120,35,1],Hh=[112,120,-85,0];
 upd(A);
 var cnt=0,busy=false,loadH=0;var cd=T(g,66,22,'Đã xúc: 0/3 xẻng','cap');
 function fin(){cnt++;cd.textContent='Đã xúc: '+cnt+'/3 xẻng';mound.style.transform='scale(1,'+(1-cnt*.2)+')';busy=false;if(cnt>=3){b.disabled=true;msg('Đủ 3 xẻng đất sét rồi!','ok');done();}else{b.disabled=false;msg('Tốt! Xúc tiếp nhé.','ok');}}
 var b=btn('🚜 Xúc đất sét','',function(){if(busy||cnt>=3)return;busy=true;b.disabled=true;sTick();
  seq([A,B,Cc],[700,600],upd,function(){burst(g,150,192,7,'#c9a46a',22,8,700,3);sTick();
   seq([Cc,D,Ee,F],[500,700,700],upd,function(){
    seq([F,Hh],[500],upd,function(){loadH+=10;load.setAttribute('y',178-loadH);load.setAttribute('height',loadH);
     var ls=[];for(var i=0;i<5;i++){var c=C(g,104+i*5,124,4,'#9a5a22');ls.push(c);}
     track(tween(550,function(k){ls.forEach(function(c,i){c.setAttribute('cy',lerp(124,176-loadH,k)+Math.sin(i)*3);});},function(){ls.forEach(function(c){c.remove();});sOK();}));
     seq([Hh,A],[900],upd,fin);});});});});
 }

/* 2 băng chuyền */
NB[2]=function(g,done){
 P(g,'6,34 70,34 54,86 22,86','url(#gSteel)');R(g,22,86,32,10,'#6b7480',2);T(g,38,26,'phễu nạp','lbl');
 [50,170,300].forEach(function(x){R(g,x,168,10,28,'#5b6570',1);});
 R(g,6,150,348,18,'#3a3f46',9);
 var tread=L(g,18,151,342,151,'#aab5c0',2.5);tread.setAttribute('class','belt');tread.style.animationPlayState='paused';
 var wh=[];[16,344].forEach(function(x){C(g,x,159,8,'#6b7480');var s=G(g,{'class':'spin'});s.style.animationDuration='0s';L(s,x-6,159,x+6,159,'#2b2118',2);L(s,x,153,x,165,'#2b2118',2);wh.push(s);});
 R(g,126,176,56,20,'#7a4a1d',3);T(g,154,214,'đá bị loại','lbl');
 var gx=110,grid=G(g,{});R(grid,gx-4,98,6,52,'#9aa5b1',1);R(grid,gx+88,98,6,52,'#9aa5b1',1);R(grid,gx-4,94,104,6,'#9aa5b1',1);
 for(var a=0;a<9;a++)L(grid,gx+6+a*9.5,100,gx+6+a*9.5,134,'#2b2118',2);for(var b2=0;b2<3;b2++)L(grid,gx,108+b2*10,gx+90,108+b2*10,'#2b2118',1.5);
 T(g,gx+46,86,'lưới kim loại','lbl');
 var rx=268;R(g,rx-26,96,6,54,'#9aa5b1',1);R(g,rx+20,96,6,54,'#9aa5b1',1);R(g,rx-26,92,52,6,'#9aa5b1',1);
 C(g,rx,134,14,'url(#gSteel)');var rl=G(g,{});L(rl,rx-10,134,rx+10,134,'#2b2118',2);L(rl,rx,124,rx,144,'#2b2118',2);T(g,rx,84,'con lăn (roller)','lbl');
 var lumps=[],stones=[];for(var i=0;i<5;i++)lumps.push(E('ellipse',{cx:-40,cy:140,rx:13,ry:11,fill:'#7a4a22',stroke:'#2b2118','stroke-width':2},g));
 for(var j=0;j<2;j++)stones.push(C(g,-40,140,6,'#8d9199'));
 var capt=T(g,180,20,'Cục đất to, còn lẫn đá','cap'),running=false;
 var bt=btn('▶ Bật băng chuyền','',function(){if(running)return;running=true;bt.disabled=true;sTick();tread.style.animationPlayState='running';wh.forEach(function(s){s.style.animationDuration='.5s';});
  track(tween(7500,function(k){
   lumps.forEach(function(e,i){var x=-30-56*i+604*k,rxv,ryv,col;
    if(x<gx){rxv=13;ryv=11;col='#7a4a22';}else if(x<gx+92){var q=(x-gx)/92;rxv=lerp(13,8,q);ryv=lerp(11,7,q)+Math.sin(x*.5)*1.2;col=mixc('#7a4a22','#9a6430',q);}else if(x<rx-22){rxv=8;ryv=7;col='#9a6430';}else if(x<rx+8){var q2=(x-(rx-22))/30;rxv=lerp(8,18,q2);ryv=lerp(7,3,q2);col=mixc('#9a6430','#c27a3a',q2);}else{rxv=18;ryv=3;col='#c27a3a';}
    e.setAttribute('cx',x);e.setAttribute('cy',150-ryv);e.setAttribute('rx',rxv);e.setAttribute('ry',ryv);e.setAttribute('fill',col);e.style.display=(x>358||x<-14)?'none':'';});
   stones.forEach(function(e,i){var x=-30-56*(i*2+.5)+604*k;var xx=x,y=144;if(x>gx+20){xx=gx+20+(x-gx-20)*.12;y=Math.min(172,144+(x-gx-20)*2.6);}e.setAttribute('cx',xx);e.setAttribute('cy',y);e.style.display=(x<-10)?'none':'';});
   grid.setAttribute('transform','translate('+(Math.sin(k*220)*1.3)+',0)');rl.setAttribute('transform','rotate('+(k*2200)+' '+rx+' 134)');
   var lead=lumps[0].getAttribute('cx');capt.textContent=+lead<gx?'Cục đất to, còn lẫn đá':+lead<rx-22?'Qua lưới: đá bị loại, đất nhỏ lại':'Qua con lăn: đất mịn, dẻo';
  },function(){tread.style.animationPlayState='paused';wh.forEach(function(s){s.style.animationDuration='0s';});sOK();msg('Xong! Đất đã sạch, nhỏ và mịn.','ok');done();}));});
 }

/* 3 trộn */
NB[3]=function(g,done){
 var df=E('defs',{},g);var cp=E('clipPath',{id:'tubc'},df);E('polygon',{points:'92,130 268,130 254,186 106,186'},cp);
 P(g,'84,122 276,122 260,194 100,194','url(#gSteel)');P(g,'92,130 268,130 254,186 106,186','#2a2018');
 var cg=G(g,{'clip-path':'url(#tubc)'});
 var clay=R(cg,80,150,200,40,'#a9743a',0);clay.setAttribute('stroke','none');
 var sandL=R(cg,80,150,200,0,'#e8c872',0);sandL.setAttribute('stroke','none');
 var waterL=R(cg,80,150,200,0,'#4aa3e8',0);waterL.setAttribute('stroke','none');waterL.setAttribute('opacity',.8);
 var sw=[];for(var q=0;q<3;q++){var el=E('ellipse',{cx:180,cy:150,rx:50-q*14,ry:7-q*2,fill:'none',stroke:'#fff','stroke-width':2,opacity:0},cg);sw.push(el);}
 R(g,80,118,200,8,'#aab5c0',3);T(g,180,214,'bể trộn (mixing tub)','lbl');
 P(g,'14,24 96,24 72,70 38,70','url(#gSteel)');R(g,46,70,20,12,'#9aa5b1',2);var sandIn=P(g,'20,26 90,26 72,44 38,44','#e8c872');sandIn.setAttribute('stroke','none');T(g,56,16,'cát (sand)','lbl');
 R(g,250,28,100,14,'url(#gSteel)',4);R(g,334,28,16,52,'url(#gSteel)',4);C(g,300,35,9,'#d64541');T(g,300,20,'nước (water)','lbl');
 var mot=G(g,{opacity:0});R(mot,152,48,56,30,'url(#gSteel)',4);L(mot,180,78,180,146,'#2b2118',5);var bl=G(mot,{});R(bl,160,142,40,8,'#9aa5b1',2);
 var sand=false,water=false,sp=[];
 function pour(){var ps=[];for(var i=0;i<12;i++){var c=C(g,56,84,3,'#e8c872');c.setAttribute('stroke','none');ps.push(c);}
  track(tween(1200,function(k){ps.forEach(function(c,i){var kk=Math.max(0,Math.min(1,k*1.5-i*.06));c.setAttribute('cx',lerp(56,150,kk)+(i%3-1)*4);c.setAttribute('cy',lerp(84,142,kk)+Math.sin(kk*3.14)*-10);c.setAttribute('opacity',kk>0&&kk<1?1:0);});sandIn.setAttribute('transform','translate(0,'+(k*10)+')');},function(){ps.forEach(function(c){c.remove();});track(tween(500,function(k){sandL.setAttribute('y',lerp(150,140,k));sandL.setAttribute('height',lerp(0,10,k));},function(){sand=true;msg(water?'':'Đã thêm cát. Giờ thêm nước nhé.','ok');stir();}));}));}
 function stream(){var pth=E('path',{d:'M342,82 Q336,120 236,134',fill:'none',stroke:'#4aa3e8','stroke-width':6,'stroke-linecap':'round','class':'belt'},g);pth.style.animationDuration='.3s';
  track(tween(1300,function(k){},function(){pth.remove();track(tween(700,function(k){waterL.setAttribute('y',lerp(150,132,k));waterL.setAttribute('height',lerp(0,20,k));},function(){water=true;msg(sand?'':'Đã thêm nước. Giờ thêm cát nhé.','ok');stir();}));}));}
 function stir(){if(!(sand&&water))return;msg('Khuấy đều... hỗn hợp mềm và dẻo!','ok');mot.setAttribute('opacity',1);
  track(tween(3200,function(k){bl.setAttribute('transform','translate('+(Math.sin(k*34)*32)+',0)');sw.forEach(function(e,i){e.setAttribute('opacity',(1-k)*.6);e.setAttribute('rx',(50-i*14)*(1+Math.sin(k*20+i)*.1));});
   var m=Math.min(1,k*1.2);clay.setAttribute('y',lerp(150,132,m));clay.setAttribute('height',lerp(40,58,m));clay.setAttribute('fill',mixc('#a9743a','#8a5a2b',m));sandL.setAttribute('opacity',1-m);waterL.setAttribute('opacity',.8*(1-m));},function(){mot.setAttribute('opacity',0);sOK();msg('Hỗn hợp đã sẵn sàng!','ok');done();}));}
 var b1=btn('🏖 Thêm cát','',function(){if(sand)return;b1.disabled=true;sTick();pour();});
 var b2=btn('💧 Thêm nước','blue',function(){if(water)return;b2.disabled=true;sTick();stream();});
 }

/* 4 tạo hình */
NB[4]=function(g,done){
 R(g,6,150,348,12,'#8a5f2b',3);[20,200,330].forEach(function(x){R(g,x,162,8,34,'#6b4a22',1);});
 var blk=[];for(var k=0;k<4;k++)blk.push(R(g,24+k*40,112,40,38,'url(#gClay)',2));
 T(g,104,104,'khối đất đã trộn','lbl');
 var frm=G(g,{});R(frm,14,40,182,8,'url(#gSteel)',3);R(frm,14,40,7,62,'url(#gSteel)',2);R(frm,189,40,7,62,'url(#gSteel)',2);[64,104,144].forEach(function(x){L(frm,x,48,x,100,'#2b2118',2.5);});
 T(g,104,32,'dao dây thép','lbl');
 var mg=G(g,{});var mouldF=G(g,{});R(mouldF,216,112,130,38,'url(#gSteel)',3);var cav=[];[0,1,2].forEach(function(i){var c=R(mouldF,222+i*41,118,36,26,'#4b535c',2);cav.push(c);});T(g,281,104,'khuôn (mould)','lbl');
 var fills=cav.map(function(c){var f=R(mg,+c.getAttribute('x'),118,36,26,'url(#gClay)',2);f.setAttribute('opacity',0);return f;});
 var busy=false,used=0;
 function resetCut(){blk.forEach(function(r,k){r.setAttribute('x',24+k*40);r.setAttribute('fill','url(#gClay)');});frm.setAttribute('transform','translate(0,0)');}
 function resetMould(){fills.forEach(function(f){f.setAttribute('opacity',0);f.setAttribute('fill','url(#gClay)');f.setAttribute('y',118);});mouldF.setAttribute('transform','translate(0,0)');mouldF.setAttribute('opacity',1);}
 function end1(){busy=false;used++;bA.disabled=false;bB.disabled=false;msg('Ra gạch rồi! '+(used<2?'Thử cả cách còn lại nữa nhé.':'Em đã thử cả hai cách.'),'ok');done();}
 var bA=btn('✂️ Cắt bằng dây thép','',function(){if(busy)return;busy=true;bA.disabled=bB.disabled=true;resetCut();sTick();
  track(tween(900,function(k){frm.setAttribute('transform','translate(0,'+(50*k)+')');},function(){sTick();
   track(tween(600,function(k){blk.forEach(function(r,i){r.setAttribute('x',24+i*40+(i-1.5)*9*k);});},function(){
    blk.forEach(function(r){r.setAttribute('fill','url(#gRed)');});sOK();
    track(tween(500,function(k){frm.setAttribute('transform','translate(0,'+(50*(1-k))+')');},end1));}));}));});
 var bB=btn('🧱 Đổ vào khuôn','blue',function(){if(busy)return;busy=true;bA.disabled=bB.disabled=true;resetMould();sTick();
  var press=R(g,218,70,126,12,'url(#gSteel)',3);
  track(tween(500,function(k){fills.forEach(function(f){f.setAttribute('opacity',k);});},function(){
   track(tween(600,function(k){press.setAttribute('y',lerp(70,102,k));},function(){sTick();
    track(tween(400,function(k){press.setAttribute('y',lerp(102,70,k));},function(){press.remove();
     track(tween(800,function(k){mouldF.setAttribute('transform','translate(0,'+(-70*k)+')');mouldF.setAttribute('opacity',1-k);},function(){fills.forEach(function(f){f.setAttribute('fill','url(#gRed)');});sOK();end1();}));}));}));}));});
 }

/* khung lò chung */
function oven(g,title,wet){P(g,'38,78 62,52 298,52 322,78','url(#gSteel)');R(g,38,78,284,116,'url(#gSteel)',6);R(g,52,90,256,90,'#2b231b',5);R(g,52,134,256,4,'#6b7480',1);R(g,52,170,256,4,'#6b7480',1);T(g,180,44,title,'lbl');
 var bs=[];for(var r=0;r<2;r++)for(var c=0;c<5;c++)bs.push(R(g,66+c*46,[108,144][r],38,26,wet,3));return bs;}

/* 5 sấy */
NB[5]=function(g,done){
 var bs=oven(g,'lò sấy (drying oven)','#6e4630');
 for(var i=0;i<5;i++){var e=R(g,66+i*46,94,38,5,'#ff8a2a',2);e.setAttribute('class','pulse');e.style.animationDelay=(i*.2)+'s';}
 var drops=[];bs.forEach(function(b){var x=+b.getAttribute('x'),y=+b.getAttribute('y');for(var d=0;d<3;d++){var c=C(g,x+8+d*11,y+8+(d%2)*8,3,'#5ab0f0');c.setAttribute('stroke-width',1);drops.push(c);}});
 var stm=[];for(var s=0;s<4;s++){var w=E('path',{d:'M'+(100+s*54)+',52 q8,-9 0,-18 q-8,-9 0,-18',fill:'none',stroke:'#fff','stroke-width':4,'stroke-linecap':'round','class':'steam',opacity:0},g);w.style.animationDelay=(s*.4)+'s';stm.push(w);}
 C(g,332,26,17,'#fff');[0,90,180,270].forEach(function(a){var r=a*Math.PI/180;L(g,332+Math.sin(r)*13,26-Math.cos(r)*13,332+Math.sin(r)*16,26-Math.cos(r)*16,'#2b2118',1.5);});var hand=L(g,332,26,332,15,'#d64541',3);
 R(g,70,206,220,10,'#fff',5);var wb=R(g,70,206,220,10,'#4aa3f0',5);T(g,180,202,'nước còn trong gạch','lbl');
 var cap=T(g,180,236,'0 giờ · rất ướt','cap'),ok=false,v=valLine();v.textContent='⏱ 0 giờ';
 slider(0,48,1,0,function(h){var m=1-h/48;drops.forEach(function(d,i){d.setAttribute('opacity',Math.max(0,Math.min(1,(m-(i%10)*.04)*1.3)));});
  bs.forEach(function(b){b.setAttribute('fill',mixc('#6e4630','#c0502f',h/48));});stm.forEach(function(w){w.setAttribute('opacity',h>0&&h<46?.9:0);});
  hand.setAttribute('transform','rotate('+(h*15)+' 332 26)');wb.setAttribute('width',Math.max(0.1,220*m));
  v.textContent='⏱ '+h+' giờ';cap.textContent=h+' giờ · '+(h<12?'rất ướt':h<24?'còn ướt':h<48?'gần khô':'khô hẳn');
  if(h>=24&&!ok){ok=true;sOK();msg('Đủ 24 giờ rồi! Kéo tới 48 giờ để gạch khô hẳn, hoặc bấm Bước tiếp.','ok');done();}
  if(h<24&&!ok)msg('Kéo thêm nữa, chưa đủ 24 giờ.','');});
 }

/* 8 làm nguội */
NB[8]=function(g,done){
 var bs=oven(g,'buồng làm nguội (cooling chamber)','#e8561e');
 var hot=bs.map(function(b){var h=R(g,+b.getAttribute('x'),+b.getAttribute('y'),38,26,'#ffd34a',3);h.setAttribute('opacity',.6);h.setAttribute('stroke','none');return h;});
 var haze=R(g,52,90,256,90,'#9fd8ff',5);haze.setAttribute('opacity',0);haze.setAttribute('stroke','none');
 var fans=[];[70,290].forEach(function(x){R(g,x-3,36,6,16,'#6b7480',1);C(g,x,30,15,'#fff');var f=G(g,{'class':'spin'});f.style.animationDuration='0s';L(f,x-12,30,x+12,30,'#2c6fbb',5);L(f,x,18,x,42,'#2c6fbb',5);fans.push(f);});
 var fk=[];for(var i=0;i<8;i++){var t=T(g,76+i*30,92,'❄','lbl');t.setAttribute('class','fall');t.style.animationDelay=(i*.25)+'s';t.setAttribute('opacity',0);fk.push(t);}
 var df=E('defs',{},g);var lg=E('linearGradient',{id:'gTemp',x1:0,y1:0,x2:1,y2:0},df);E('stop',{offset:0,'stop-color':'#e8392c'},lg);E('stop',{offset:.5,'stop-color':'#ffd34a'},lg);E('stop',{offset:1,'stop-color':'#4aa3f0'},lg);
 R(g,70,206,220,10,'url(#gTemp)',5);var mk=E('polygon',{points:'-6,0 6,0 0,10',fill:'#2b2118'},g);mk.setAttribute('transform','translate(70,196)');T(g,70,230,'nóng','lbl');T(g,290,230,'nguội','lbl');
 var cap=T(g,180,236,'','cap');cap.setAttribute('y',242);cap.textContent='0 giờ · còn rất nóng';
 var ok=false,v=valLine();v.textContent='⏱ 0 giờ';
 slider(0,72,1,0,function(h){var k=h/72;bs.forEach(function(b){b.setAttribute('fill',mixc('#e8561e','#c0502f',Math.min(1,k*1.4)));});hot.forEach(function(x){x.setAttribute('opacity',.6*Math.max(0,1-k*1.6));});haze.setAttribute('opacity',k*.3);
  fans.forEach(function(f){f.style.animationDuration=h>0?'.5s':'0s';});fk.forEach(function(t){t.setAttribute('opacity',h>0&&h<70?.9:0);});mk.setAttribute('transform','translate('+(70+220*k)+',196)');
  v.textContent='⏱ '+h+' giờ';cap.textContent=h+' giờ · '+(h<20?'còn rất nóng':h<48?'đang nguội':'đã nguội');
  if(h>=48&&!ok){ok=true;sOK();msg('Gạch đã nguội, sờ vào được rồi!','ok');done();}});
 }

/* 9 đóng gói */
NB[9]=function(g,done){
 var sh=E('ellipse',{cx:180,cy:198,rx:130,ry:8,fill:'#000',opacity:.15},g);
 R(g,64,176,232,8,'#b07a3a',2);[72,168,262].forEach(function(x){R(g,x,184,26,10,'#8a5f2b',2);});
 var grp=G(g,{}),rows=0,pk=false;T(g,180,222,'tấm pallet gỗ','lbl');
 var b=btn('🧱 Xếp 1 lớp gạch','',function(){if(rows>=4||pk)return;b.disabled=true;sTick();var y=176-(rows+1)*22,cs=[];
  for(var c=0;c<6;c++){var br=R(grp,72+c*36,y,34,20,(c+rows)%2?'url(#gRed)':'#d2603b',2);cs.push(br);}
  track(tween(500,function(k){cs.forEach(function(r,i){r.setAttribute('y',y-(1-k)*(80+i*6));r.setAttribute('opacity',Math.min(1,k*3));});},function(){cs.forEach(function(r){r.setAttribute('y',y);});rows++;msg(rows+'/4 lớp','ok');
   if(rows===4){var w=btn('📦 Đóng gói','go',function(){w.disabled=true;sOK();
    var sA=L(g,110,86,110,86,'#2c6fbb',5),sB=L(g,250,86,250,86,'#2c6fbb',5);
    track(tween(800,function(k){sA.setAttribute('y2',lerp(86,178,k));sB.setAttribute('y2',lerp(86,178,k));},function(){
     var wrap=R(g,66,86,228,92,'#ffffff',5);wrap.setAttribute('opacity',.3);wrap.setAttribute('stroke','#2c6fbb');var sine=R(g,66,86,26,92,'#ffffff',0);sine.setAttribute('opacity',.5);sine.setAttribute('stroke','none');
     R(g,150,120,60,34,'#fff',3);T(g,180,142,'GẠCH','cap');
     track(tween(900,function(k){sine.setAttribute('x',66+k*200);}));msg('Gạch đã được xếp và đóng gói chắc chắn!','ok');done();}));});}
   else b.disabled=false;}));});
 }

/* 10 giao hàng */
NB[10]=function(g,done){
 var far=G(g,{});for(var i=0;i<9;i++){var x=10+i*70;R(far,x+12,160,6,36,'#6e4a22',1);var c=C(far,x+15,152,16,'#4aa05a');}
 var gnd=R(g,0,196,360,44,'#6b7078',0);gnd.setAttribute('stroke','none');L(g,0,196,360,196,'#2b2118',2);
 var dash=L(g,0,218,360,218,'#fff',4);dash.setAttribute('class','belt');dash.style.animationDuration='.5s';dash.style.animationPlayState='paused';dash.setAttribute('stroke-dasharray','24 18');
 var house=G(g,{transform:'translate(180,0)'});P(house,'244,196 244,126 296,92 348,126 348,196','#f0dfb8');R(house,284,150,32,46,'#a9743a',2);R(house,256,140,20,20,'url(#gGlass)',2);R(house,322,140,20,20,'url(#gGlass)',2);P(house,'236,128 296,86 356,128','#c0502f');T(house,296,76,'khách hàng (customer)','lbl');
 var person=T(house,300,194,'🧑','lbl');person.setAttribute('font-size','20');
 var truck=G(g,{});var body=G(truck,{});
 R(body,10,150,122,36,'#f6f6f6',3);R(body,134,160,42,26,'url(#gRed)',4);R(body,152,164,18,12,'url(#gGlass)',2);
 for(var r=0;r<2;r++)for(var c2=0;c2<6;c2++){var br=R(body,16+c2*19,[132,114][r]+0,18,17,'#c0502f',2);br.setAttribute('class','tb');}
 var tb=body.querySelectorAll('.tb');
 R(body,6,186,172,6,'#2b2118',2);
 var ws=[];[36,92,156].forEach(function(x){C(truck,x,194,13,'#2b2118');var sp=G(truck,{'class':'spin'});sp.style.animationDuration='0s';L(sp,x-8,194,x+8,194,'#9aa5b1',3);L(sp,x,186,x,202,'#9aa5b1',3);ws.push(sp);});
 var sm=C(truck,6,176,5,'#aab5c0');sm.setAttribute('class','steam');sm.setAttribute('stroke','none');
 var bt=btn('🚚 Giao hàng','',function(){bt.disabled=true;sTick();ws.forEach(function(s){s.style.animationDuration='.35s';});dash.style.animationPlayState='running';body.setAttribute('class','bob');
  track(tween(3200,function(k){far.setAttribute('transform','translate('+(-((k*560)%70))+',0)');house.setAttribute('transform','translate('+(180*(1-k))+',0)');},function(){
   ws.forEach(function(s){s.style.animationDuration='0s';});dash.style.animationPlayState='paused';body.setAttribute('class','');sOK();
   var n=tb.length,pile=[];
   (function unload(i){if(i>=n){person.textContent='🧑';var bub=T(g,270,86,'Cảm ơn!','cap');msg('Gạch đã đến tay khách hàng!','ok');done();return;}
    var s=tb[i],x0=+s.getAttribute('x')+0,y0=+s.getAttribute('y')+0,tx=196+(i%4)*19,ty=178-Math.floor(i/4)*15;
    var nb=R(g,x0,y0,18,17,'#c0502f',2);s.setAttribute('opacity',0);
    track(tween(260,function(k){nb.setAttribute('x',lerp(x0,tx,k));nb.setAttribute('y',lerp(y0,ty,k)-Math.sin(k*3.14)*26);},function(){unload(i+1);}));})(0);
  }));});
 }

S.forEach(function(s,i){if(NB[i+1])s.build=NB[i+1];});
