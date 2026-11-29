/* Bài Dự báo thời tiết — 7 giai đoạn tương tác (kéo-thả, canh thời điểm, dò đài…) */
(function(){
var X=window.PHYS,WX=window.WX_WEATHER;if(!X||!WX)return;X.css();
var E=X.E,G=X.G,R=X.R,C=X.C,EL=X.EL,P=X.P,PA=X.PA,L=X.L,T=X.T,pill=X.pill,clamp=X.clamp,lerp=X.lerp,tween=X.tween,loop=X.loop,later=X.later,drag=X.drag,INK=X.INK;

function defs(svg){var d=E('defs',null,svg);
 function lg(id,c1,c2,h){var o=E('linearGradient',{id:id,x1:0,y1:0,x2:h?1:0,y2:h?0:1},d);E('stop',{offset:0,'stop-color':c1},o);E('stop',{offset:1,'stop-color':c2},o);}
 lg('pwSpace','#0a1236','#27428a');lg('pwSky','#6ebdf2','#eaf7ff');lg('pwSea','#4db3e6','#12608f');lg('pwHill','#8fd16b','#5da148');lg('pwEarth','#5fb5ee','#1a67a8');
 return d;}
function bg(svg,col){R(svg,0,0,360,240,col||'#fff3d6',0,0);}
function stars(g,n,seed,h){var r=X.rnd(seed);for(var i=0;i<n;i++){var c=C(g,r()*360,r()*(h||130),r()*1.1+.5,'#fff',0);c.setAttribute('opacity',.45+r()*.5);if(i%3===0)c.setAttribute('class','ppulse');}}

/* ảnh vệ tinh (mini): vẽ ở gốc 0,0 kích thước 80x60 */
function photo(g,sc){var o=G(g);R(o,-42,-32,84,64,'#fff',5,2.4);R(o,-38,-28,76,56,'#2a6cc0',2,0);
 PA(o,'M-26,-4 L-14,-20 L4,-16 L12,-26 L22,-12 L30,-4 L26,12 L12,10 L4,22 L-12,14 L-24,10Z','#69c46d',1.8);
 PA(o,'M-4,-6 q8,-12 20,-4 q10,10 -2,16 q-12,4 -16,-4 q-2,-6 6,-8 q6,-2 6,4','none',2.6,'#fff');
 EL(o,-22,18,10,4,'#fff',0);EL(o,20,-22,9,3.5,'#fff',0);if(sc)o.setAttribute('transform','scale('+sc+')');return o;}
function radarScr(g){var o=G(g);R(o,-42,-32,84,64,'#0f2a1a',5,2.4);C(o,0,0,27,'none',1.4).setAttribute('stroke','#37d67a');C(o,0,0,15,'none',1.2).setAttribute('stroke','#37d67a');L(o,-27,0,27,0,'#37d67a',1);L(o,0,-27,0,27,'#37d67a',1);return o;}
function chartImg(g){var o=G(g);R(o,-42,-32,84,64,'#fbf1d6',5,2.4);PA(o,'M-30,-8 L-18,-22 L2,-18 L14,-26 L28,-14 L34,2 L22,18 L6,12 L-8,24 L-26,14Z','none',1.6,'#b08a4a');
 [10,17,24].forEach(function(r){E('ellipse',{cx:-8,cy:2,rx:r,ry:r*.7,fill:'none',stroke:'#7e4fb8','stroke-width':1.4},o);});T(o,-8,6,'L',13,'middle','pl').style.fill='#7e4fb8';
 E('circle',{cx:22,cy:-4,r:8,fill:'none',stroke:'#2c6fbb','stroke-width':1.6},o);T(o,22,0,'H',10,'middle','pl').style.fill='#2c6fbb';return o;}
function panelBox(g,x,y,w,h,empty){var b=R(g,x,y,w,h,'#e8dec6',7,2.4);if(empty){b.setAttribute('stroke-dasharray','6 4');var q=T(g,x+w/2,y+h/2+8,'?',26,'middle','pl');q.style.fill='#a8966b';return {box:b,q:q};}return {box:b};}
function lbl(g,x,y,t,sz){return T(g,x,y,t,sz||11);}

/* ===== 1. VỆ TINH: kéo dọc quỹ đạo tới đám mây, chụp, ảnh bay về trạm ===== */
function satY(x){var t=clamp((x-24)/216,0,1);return 100-232*t*(1-t);}
function satAng(x){var a=satY(x-2),b=satY(x+2);return Math.atan2(b-a,4)*180/Math.PI;}
function satelliteShape(g){var o=G(g);R(o,-36,-6,24,12,'#2c6fbb',1.5);R(o,12,-6,24,12,'#2c6fbb',1.5);[-28,-20].forEach(function(x){L(o,x,-6,x,6,'#9cc8ff',1);});[20,28].forEach(function(x){L(o,x,-6,x,6,'#9cc8ff',1);});
 R(o,-12,-1,24,2,'#6b7480',0,1.2);R(o,-10,-10,20,20,'#e9eef5',4);R(o,-10,-3,20,5,'#f2b705',0,1.5);C(o,0,13,4,'#9aa5b1',1.6);L(o,0,-10,0,-17,INK,1.8);C(o,0,-18,2,'#e8590c',1.4);return o;}
function swirl(g,x,y,s){var o=G(g,{transform:'translate('+x+','+y+') scale('+(s||1)+')'});EL(o,0,0,26,14,'#ffffff',0).setAttribute('opacity',.55);PA(o,'M-4,-2 q8,-10 18,-2 q8,10 -4,14 q-12,3 -16,-5 q-1,-7 7,-8 q7,-1 7,5','none',3.2,'#fff');return o;}
WX.steps[0].task='Kéo vệ tinh dọc quỹ đạo tới ngay phía trên đám mây xoáy, rồi bấm Chụp.';
WX.steps[0].act=function(api){var svg=api.svg;defs(svg);R(svg,0,0,360,240,'url(#pwSpace)',0,0);stars(svg,34,7,150);
 /* trái đất */
 PA(svg,'M-20,246 L-20,196 Q180,138 380,196 L380,246Z','url(#pwEarth)',2.4);PA(svg,'M-14,194 Q180,141 374,194','none',5,'rgba(190,225,255,.5)');
 PA(svg,'M40,208 L62,194 L96,198 L110,186 L132,200 L168,198 L176,216 L150,228 L112,222 L84,230 L52,222Z','#69c46d',1.8);
 PA(svg,'M200,206 L232,196 L262,204 L270,222 L236,230 L206,224Z','#69c46d',1.8);
 var sw=swirl(svg,132,200,1);
 /* panel bên phải */
 pill(svg,6,112,'INCOMING INFORMATION');pill(svg,226,128,'ANALYSIS & FORECASTING');
 var pb=panelBox(svg,252,28,96,68,true);lbl(svg,300,110,'satellite photo',10);
 /* quỹ đạo */
 var d='';for(var i=0;i<=40;i++){var x=24+216*i/40;d+=(i?'L':'M')+x.toFixed(1)+','+satY(x).toFixed(1);}PA(svg,d,'none',2,'rgba(255,255,255,.55)').setAttribute('stroke-dasharray','5 6');
 var beam=P(svg,'0,0 0,0 0,0 0,0','rgba(255,230,120,.2)',0);var ring=EL(svg,132,200,30,16,'none',2.4);ring.setAttribute('stroke','#ffd84a');ring.setAttribute('class','ppulse');ring.style.display='none';
 var sat=G(svg);sat.setAttribute('class','pdrag');var shape=satelliteShape(sat);
 var hand=T(svg,0,0,'👆',20,'middle','pl');hand.setAttribute('class','ppulse');
 var sx=api.quiet?132:34,aligned=false,sent=false;
 function put(){var y=satY(sx);sat.setAttribute('transform','translate('+sx+','+y+') rotate('+(satAng(sx)*.6).toFixed(1)+')');
  aligned=Math.abs(sx-132)<14;beam.setAttribute('points',(sx-6)+','+(y+12)+' '+(sx+6)+','+(y+12)+' 158,200 106,200');beam.setAttribute('fill',aligned?'rgba(255,230,120,.5)':'rgba(255,255,255,.16)');ring.style.display=aligned?'':'none';hand.setAttribute('x',sx);hand.setAttribute('y',y+36);}
 put();
 var done=false;
 function showPhoto(){var ph=photo(svg,.92);ph.setAttribute('transform','translate(300,62)');pb.box.setAttribute('stroke-dasharray','');if(pb.q)pb.q.style.display='none';}
 if(api.quiet){hand.style.display='none';showPhoto();return;}
 var btn=X.button(api.ctl,'📸 Chụp ảnh','go');btn.disabled=true;var nt=X.note(api.ctl,'👈 Kéo vệ tinh sang phải, dừng ngay trên đám mây xoáy.');
 var dr=drag(svg,sat,{move:function(x){sx=clamp(x,24,240);put();hand.style.display='none';var al=aligned;btn.disabled=!al;nt.innerHTML=al?'✅ Đúng chỗ rồi! Bấm <b>Chụp ảnh</b>.':'👈 Kéo vệ tinh tới ngay trên đám mây xoáy.';}});
 api.track(function(){dr.off();});
 btn.onclick=function(){if(!aligned||sent)return;sent=true;btn.disabled=true;dr.off();var y=satY(sx);var fl=C(svg,sx,y,6,'#fff',0);tween(450,function(k){fl.setAttribute('r',6+40*k);fl.setAttribute('opacity',1-k);},function(){fl.remove();});
  var ph=photo(svg,.34);var sc0=.34;api.msg('Ảnh đang bay về trạm…');
  api.track(tween(1500,function(k,t){var e=X.easeOut(t);var x=lerp(sx,300,e),yy=lerp(y,62,e)-46*Math.sin(Math.PI*e);var s=lerp(sc0,.92,e);ph.setAttribute('transform','translate('+x+','+yy+') scale('+s+') rotate('+(lerp(-14,0,e))+')');},function(){pb.box.setAttribute('stroke-dasharray','');if(pb.q)pb.q.style.display='none';ph.setAttribute('transform','translate(300,62)');
   api.track(tween(500,function(k,t){var b=X.bounce(t);ph.setAttribute('transform','translate(300,62) scale('+(.92+.12*(1-b))+')');}));api.msg('Xong rồi!','ok');later(500,api.finish);}));};
};

/* ===== 2. RADAR: canh đúng lúc chùm sóng quét trúng mây rồi bấm phát sóng ===== */
WX.steps[1].task='Chùm sóng radar quét qua lại. Bấm Phát sóng đúng lúc chùm sóng chạm đám mây mưa.';
WX.steps[1].act=function(api){var svg=api.svg;defs(svg);R(svg,0,0,360,240,'#fff3d6',0,0);R(svg,0,0,240,240,'url(#pwSky)',0,0);
 var OX=56,OY=118,CX=176,CY=64,TH=Math.atan2(CY-OY,CX-OX)*180/Math.PI,DIST=Math.hypot(CX-OX,CY-OY);
 PA(svg,'M0,240 L0,176 Q60,156 120,172 Q190,190 240,186 L240,240Z','url(#pwHill)',2.4);
 EL(svg,200,34,34,12,'#fff',0).setAttribute('opacity',.8);
 pill(svg,6,112,'INCOMING INFORMATION');pill(svg,232,124,'ANALYSIS & FORECASTING');
 /* mây mưa */
 var cloud=G(svg,{transform:'translate('+CX+','+CY+')'});[[0,0,22,13],[-18,6,16,10],[18,6,17,10],[-2,-9,16,12]].forEach(function(a){EL(cloud,a[0],a[1],a[2],a[3],'#9aa5b5',2);});
 var rain=G(svg);var rs=[];for(var i=0;i<7;i++){rs.push(L(rain,CX-24+i*8,CY+20,CX-27+i*8,CY+30,'#2c6fbb',2));}
 lbl(svg,CX,CY+48,'rain',11);
 /* nhà + tháp radar */
 R(svg,28,150,56,34,'#e8b985',2);P(svg,'22,150 56,126 90,150','#c0502f',2);R(svg,48,162,14,22,'#7a4a24',1.5);L(svg,OX,126,OX,OY+4,INK,5);L(svg,OX,126,OX,OY+4,'#d9d2c1',2.6);
 lbl(svg,56,198,'radar',11);
 var clipId='pwc'+Math.floor(Math.random()*1e6);var cp=E('clipPath',{id:clipId},svg);E('rect',{x:0,y:0,width:240,height:240},cp);var wedge=P(svg,'0,0 0,0 0,0','rgba(60,220,120,.38)',0);wedge.setAttribute('clip-path','url(#'+clipId+')');
 var dish=G(svg,{transform:'translate('+OX+','+OY+')'});PA(dish,'M-3,-11 Q10,0 -3,11','none',4,'#9aa5b1');PA(dish,'M-3,-11 Q10,0 -3,11','none',2,INK);L(dish,-3,0,7,0,INK,2);C(dish,8,0,2.5,'#e8590c',1.2);
 C(svg,OX,OY,5,'#6b7480',2);
 /* màn hình radar */
 var scrG=G(svg,{transform:'translate(300,100)'});var scr=radarScr(scrG);var sweep=L(scrG,0,0,0,-27,'#8dffb5',2);var blip=C(scrG,10,-9,6,'#ff5a36',1.5);blip.setAttribute('opacity',0);var blip2=C(scrG,10,-9,12,'none',1.6);blip2.setAttribute('stroke','#ffb347');blip2.setAttribute('opacity',0);
 lbl(svg,300,148,'radar screen',10);
 var hit=false,ping=null,t0=0;
 function ang(t){return TH+22*Math.sin(t*1.3+1.2);}
 var cur=ang(0);
 function draw(a){var r=a*Math.PI/180,w=4.5*Math.PI/180,len=205;wedge.setAttribute('points',OX+','+OY+' '+(OX+len*Math.cos(r-w))+','+(OY+len*Math.sin(r-w))+' '+(OX+len*Math.cos(r+w))+','+(OY+len*Math.sin(r+w)));dish.setAttribute('transform','translate('+OX+','+OY+') rotate('+a.toFixed(1)+') scale(1.5)');}
 function blipOn(){blip.setAttribute('opacity',1);blip2.setAttribute('opacity',1);blip2.setAttribute('class','ppulse');}
 if(api.quiet){draw(TH);blipOn();rs.forEach(function(r){r.setAttribute('stroke','#e0791a');});return;}
 var btn=X.button(api.ctl,'📡 Phát sóng','go');X.note(api.ctl,'⏱️ Canh chùm sóng xanh chạm đúng đám mây rồi bấm.');var sweepA=0;
 var stop=loop(function(dt,t){if(!t0)t0=t;cur=ang(t-t0);draw(cur);sweepA=(sweepA+dt*220)%360;var sr=sweepA*Math.PI/180;sweep.setAttribute('x2',27*Math.sin(sr));sweep.setAttribute('y2',-27*Math.cos(sr));
  var on=Math.abs(cur-TH)<5;wedge.setAttribute('fill',on?'rgba(60,220,120,.6)':'rgba(60,220,120,.32)');});
 api.track(stop);
 btn.onclick=function(){if(hit||ping)return;var a=cur,ok=Math.abs(a-TH)<5,r=a*Math.PI/180;btn.disabled=true;
  var arc=PA(svg,'M0,0','none',3,'#1fa65a');var dist=ok?DIST-18:205;api.msg('Sóng đang đi…');
  var fly=tween(ok?900:1300,function(k,t){var d=t*dist,w=7*Math.PI/180;var x1=OX+d*Math.cos(r-w),y1=OY+d*Math.sin(r-w),x2=OX+d*Math.cos(r+w),y2=OY+d*Math.sin(r+w),mx=OX+(d+7)*Math.cos(r),my=OY+(d+7)*Math.sin(r);arc.setAttribute('d','M'+x1+','+y1+' Q'+mx+','+my+' '+x2+','+y2);arc.setAttribute('opacity',ok?1:1-t*.8);},function(){
   if(!ok){arc.remove();api.msg('Trượt rồi! Chờ chùm sóng chạm mây rồi bấm lại.','no');btn.disabled=false;return;}
   arc.remove();rs.forEach(function(q,i){q.setAttribute('stroke','#e0791a');q.setAttribute('stroke-width',3);});cloud.setAttribute('transform','translate('+CX+','+CY+') scale(1.08)');
   var back=PA(svg,'M0,0','none',3,'#e0791a');api.msg('Sóng dội lại — có mưa!');
   api.track(tween(900,function(k,t){var d=(1-t)*dist,w=7*Math.PI/180;var x1=OX+d*Math.cos(r-w),y1=OY+d*Math.sin(r-w),x2=OX+d*Math.cos(r+w),y2=OY+d*Math.sin(r+w),mx=OX+(d-7)*Math.cos(r),my=OY+(d-7)*Math.sin(r);back.setAttribute('d','M'+x1+','+y1+' Q'+mx+','+my+' '+x2+','+y2);},function(){back.remove();blipOn();hit=true;api.msg('Màn hình radar hiện chỗ có mưa!','ok');later(700,api.finish);}));});api.track(fly);ping=1;};
};

/* ===== 3. PHAO TRÔI: thả phao xuống biển, đo số liệu, gửi về ===== */
WX.steps[2].task='Kéo chiếc phao từ tàu thả xuống biển. Phao sẽ nổi, đo số liệu và gửi về.';
WX.steps[2].act=function(api){var svg=api.svg;defs(svg);bg(svg);R(svg,0,0,246,240,'url(#pwSky)',0,0);pill(svg,6,112,'INCOMING INFORMATION');pill(svg,232,124,'ANALYSIS & FORECASTING');
 EL(svg,60,36,26,9,'#fff',0).setAttribute('opacity',.85);EL(svg,170,52,22,8,'#fff',0).setAttribute('opacity',.7);
 var SEA=150;var sea=PA(svg,'M0,150','url(#pwSea)',2.2);var sea2=PA(svg,'M0,150','rgba(255,255,255,.22)',0);
 function wy(x,t){return SEA+3.2*Math.sin(x/17+t*2.1)+1.6*Math.sin(x/9-t*1.3);}
 function seaPath(t){var d='M0,'+wy(0,t);for(var x=6;x<=246;x+=6)d+=' L'+x+','+wy(x,t);return d+' L246,240 L0,240Z';}
 /* tàu */
 var ship=G(svg);P(ship,'6,128 66,128 58,150 14,150','#c9d2db',2);R(ship,18,108,28,20,'#f4f0e6',2);R(ship,22,112,8,8,'#9fd2f5',1.4);R(ship,34,112,8,8,'#9fd2f5',1.4);R(ship,24,98,16,10,'#e8590c',2);L(ship,62,128,62,94,INK,3);L(ship,62,96,90,96,INK,3);L(ship,90,96,90,106,INK,1.5);lbl(svg,40,172,'research ship',9.5);
 var panel=panelBox(svg,262,28,84,70,true);lbl(svg,304,112,'synoptic chart',10);
 /* phao */
 var HX=88,HY=108;var buoy=G(svg);buoy.setAttribute('class','pdrag');R(buoy,-5,-38,10,38,'#fff',2);R(buoy,-5,-30,10,8,'#d64541',0,1.6);R(buoy,-5,-14,10,8,'#d64541',0,1.6);EL(buoy,0,2,13,5,'#d64541',2);C(buoy,0,-42,5,'#ffd84a',2);L(buoy,0,-47,0,-53,INK,1.6);
 var bx=HX,by=HY,vy=0,state=api.quiet?'float':'deck',t0=0,bt=0;
 var hand=T(svg,HX,HY-62,'👇',20,'middle','pl');hand.setAttribute('class','ppulse');
 function place(x,y,tilt){buoy.setAttribute('transform','translate('+x.toFixed(1)+','+y.toFixed(1)+') rotate('+(tilt||0).toFixed(1)+')');}
 var splash=X.sprites(svg);
 function burst(x,y){for(var i=0;i<12;i++){var c=C(svg,x,y,2.2,'#bfe6ff',0);splash.add(c,{x:x,y:y,vx:(Math.random()-.5)*90,vy:-60-Math.random()*70,life:.7});}}
 function icons(cb){var data=['🌡️','🌊','💨'],got=0;data.forEach(function(em,i){later(450+i*900,function(){var x0=bx-26+i*26,y0=by-66;var ic=T(svg,x0,y0,em,20,'middle','pl');ic.style.stroke='none';api.track(tween(380,function(k,t){var b=X.bounce(t);ic.setAttribute('transform','translate('+x0+','+(y0+10*(1-b))+') scale('+b+') translate('+(-x0)+','+(-y0)+')');},function(){
   later(250,function(){var dd=C(svg,x0,y0-6,5,'#ffd84a',1.6);ic.remove();api.track(tween(900,function(k,t){var e=X.easeOut(t);dd.setAttribute('cx',lerp(x0,304,e));dd.setAttribute('cy',lerp(y0-6,62,e)-34*Math.sin(Math.PI*e));},function(){dd.remove();got++;api.msg('Đã nhận '+got+'/3 số liệu','ok');if(got===3)cb();}));});}));});});}
 function showChart(){chartImg(svg).setAttribute('transform','translate(304,63) scale(.98)');panel.box.setAttribute('stroke-dasharray','');if(panel.q)panel.q.style.display='none';}
 api.track(loop(function(dt,t){if(!t0)t0=t;bt=t-t0;var d=seaPath(bt);sea.setAttribute('d',d);sea2.setAttribute('d',d);
  splash.step(dt,function(s,dt){s.life-=dt;s.vy+=420*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.el.setAttribute('cx',s.x);s.el.setAttribute('cy',s.y);s.el.setAttribute('opacity',Math.max(0,s.life/.7));return s.life>0;});
  if(state==='float'){by=wy(bx,bt)-3;var sl=(wy(bx+4,bt)-wy(bx-4,bt))/8;place(bx,by,Math.atan(sl)*26);}
  else if(state==='fall'){vy+=520*dt;by+=vy*dt;var w=wy(bx,bt)-3;if(by>=w){by=w;state='float';burst(bx,by);api.msg('Phao nổi trên biển. Đang đo…');icons(function(){showChart();api.msg('Xong rồi!','ok');later(600,api.finish);});}place(bx,by,0);}
  else if(state==='back'){vy+=520*dt;by+=vy*dt;if(by>=HY){by=HY;vy=-vy*.35;if(Math.abs(vy)<30){vy=0;state='deck';}}place(bx,by,0);}
 }));
 if(api.quiet){hand.style.display='none';bx=190;state='float';showChart();return;}
 place(bx,by,0);X.note(api.ctl,'👇 Kéo phao ra xa tàu, thả xuống biển.');
 var dr=drag(svg,buoy,{enabled:function(){return state==='deck'||state==='drag';},start:function(){state='drag';hand.style.display='none';},move:function(x,y){bx=clamp(x,20,236);by=clamp(y,40,225);place(bx,by,0);},end:function(x,y){if(bx>92&&by>118){state='fall';vy=0;dr.off();}else{state='back';vy=0;bx=HX;}}});
 api.track(function(){dr.off();});
};

/* ===== 4. PHÂN TÍCH: kéo kính lúp soi 3 nguồn dữ liệu ===== */
WX.steps[3].task='Kéo kính lúp lần lượt qua ba tấm ảnh/biểu đồ và giữ lại một chút để đọc thông tin.';delete WX.steps[3].quiz;
WX.steps[3].act=function(api){var svg=api.svg;defs(svg);bg(svg);pill(svg,100,160,'ANALYSIS & FORECASTING');
 R(svg,0,160,360,80,'#c9a36b',0,2);R(svg,0,160,360,6,'#a98450',0,0);
 var items=[{x:62,mk:photo,t:'satellite photo',tag:'☁️ cloud',col:'#2c6fbb'},{x:180,mk:radarScr,t:'radar screen',tag:'🌧️ rain',col:'#e0791a'},{x:298,mk:chartImg,t:'synoptic chart',tag:'🧭 pressure',col:'#7e4fb8'}];
 var Y=98;items.forEach(function(it,i){var g=G(svg,{transform:'translate('+it.x+','+Y+')'});it.mk(g);lbl(svg,it.x,Y+48,it.t,10.5);it.g=g;it.on=false;it.dw=0;
  var tg=G(svg,{transform:'translate('+it.x+','+(Y-52)+') scale(0)'});R(tg,-38,-11,76,22,it.col,11,2);T(tg,0,5,it.tag,11.5,'middle','pp').style.fontSize='11.5px';it.tag$=tg;
  var hl=R(svg,it.x-46,Y-36,92,72,'none',8,3);hl.setAttribute('stroke','#ffd84a');hl.setAttribute('opacity',0);it.hl=hl;});
 /* nhà khí tượng */
 var per=G(svg,{transform:'translate(36,226) scale(1.3)'});C(per,0,-26,9,'#f2c7a1',2);PA(per,'M-9,-28 Q0,-42 9,-28 Q4,-33 -9,-28Z','#3b2f2a',1.6);PA(per,'M-14,6 Q-14,-14 0,-14 Q14,-14 14,6Z','#f4f0e6',2);
 var lensG=G(svg);lensG.setAttribute('class','pdrag');var lx=70,ly=190,tx=lx,ty=ly,tick=0;
 L(lensG,10,10,28,28,'#6b4a2a',6);L(lensG,10,10,28,28,'#a47a4a',3);var glass=C(lensG,0,0,19,'rgba(210,240,255,.45)',3.4);C(lensG,-6,-6,4,'rgba(255,255,255,.7)',0);
 function put(){lensG.setAttribute('transform','translate('+lx.toFixed(1)+','+ly.toFixed(1)+')');}
 var count=0;
 function mark(it){it.on=true;count++;it.hl.setAttribute('opacity',.9);api.track(tween(500,function(k,t){var s=X.bounce(t);it.tag$.setAttribute('transform','translate('+it.x+','+(Y-52)+') scale('+s+')');}));api.msg('Đã đọc '+count+'/3','ok');if(count===3){later(700,api.finish);}}
 if(api.quiet){items.forEach(function(it){it.on=true;it.hl.setAttribute('opacity',.9);it.tag$.setAttribute('transform','translate('+it.x+','+(Y-52)+') scale(1)');});lx=298;ly=130;put();return;}
 put();X.note(api.ctl,'🔎 Kéo kính lúp tới từng tấm, giữ khoảng nửa giây.');
 var dr=drag(svg,lensG,{start:function(x,y){tx=x;ty=y;},move:function(x,y){tx=clamp(x,14,346);ty=clamp(y,40,214);}});api.track(function(){dr.off();});
 api.track(loop(function(dt){lx+=(tx-lx)*Math.min(1,dt*14);ly+=(ty-ly)*Math.min(1,dt*14);put();items.forEach(function(it){if(it.on)return;var inside=Math.abs(lx-it.x)<44&&Math.abs(ly-Y)<34;if(inside){it.dw+=dt;it.hl.setAttribute('opacity',.35+.4*Math.min(1,it.dw/.5));if(it.dw>.5)mark(it);}else{it.dw=Math.max(0,it.dw-dt*2);if(it.dw===0)it.hl.setAttribute('opacity',0);}});}));
};

/* ===== 5. VÀO MÁY TÍNH: kéo 3 nguồn dữ liệu thả vào máy tính ===== */
function computerArt(g,x,y){var o=G(g,{transform:'translate('+x+','+y+')'});R(o,0,0,104,76,'#ece6d6',7);R(o,8,8,88,52,'#123a2a',3,1.6);R(o,28,76,48,8,'#cfc7b2',2);R(o,14,84,76,10,'#ece6d6',4);return o;}
WX.steps[4].task='Kéo từng tấm (ảnh vệ tinh, màn hình radar, biểu đồ khí áp) thả vào màn hình máy tính.';
WX.steps[4].act=function(api){var svg=api.svg;defs(svg);bg(svg);pill(svg,6,150,'ANALYSIS & FORECASTING');pill(svg,206,148,'PREPARING THE BROADCAST');
 var cg=computerArt(svg,222,88);var scr=R(cg,8,8,88,52,'#123a2a',3,1.6);scr.setAttribute('fill','#123a2a');
 var txt=T(cg,52,38,'DATA IN',13,'middle','pp');txt.style.fontSize='13px';txt.style.fill='#7dffae';
 var bar=R(cg,16,46,72,7,'#0b2217',3,0);var fill=R(cg,16,46,0,7,'#37d67a',3,0);var ok=C(svg,334,92,14,'#2f9e5b',2.2);ok.setAttribute('opacity',0);var okT=T(svg,334,98,'✓',16,'middle','pp');okT.style.fontSize='17px';okT.setAttribute('opacity',0);
 lbl(svg,274,196,'computer',10.5);
 var tgt={x:274,y:112};var defsI=[{mk:photo,y:44},{mk:radarScr,y:110},{mk:chartImg,y:176}];var got=0;
 var cards=defsI.map(function(d,i){var g=G(svg,{transform:'translate(70,'+d.y+') scale(.72)'});g.setAttribute('class','pdrag');d.mk(g);var c={g:g,x:70,y:d.y,hx:70,hy:d.y,sc:.72,in:false};return c;});
 function put(c){c.g.setAttribute('transform','translate('+c.x.toFixed(1)+','+c.y.toFixed(1)+') scale('+c.sc.toFixed(3)+')');}
 function finishAll(){txt.textContent='DATA IN ✓';ok.setAttribute('opacity',1);okT.setAttribute('opacity',1);api.track(tween(500,function(k,t){var s=X.bounce(t);ok.setAttribute('transform','translate(334,92) scale('+s+') translate(-334,-92)');}));api.msg('Cả ba đã vào máy tính!','ok');later(700,api.finish);}
 if(api.quiet){cards.forEach(function(c){c.g.remove();});fill.setAttribute('width',72);txt.textContent='DATA IN ✓';ok.setAttribute('opacity',1);okT.setAttribute('opacity',1);L(svg,40,70,40,70,INK,1);return;}
 X.note(api.ctl,'🖐️ Kéo từng tấm sang phải, thả vào màn hình máy tính.');
 /* mũi tên gợi ý */
 var hint=T(svg,150,120,'➜',30,'middle','pl');hint.setAttribute('class','ppulse');
 cards.forEach(function(c){var dr=drag(svg,c.g,{enabled:function(){return !c.in&&!c.busy;},start:function(){c.g.parentNode.appendChild(c.g);c.sc=.8;put(c);hint.style.display='none';},move:function(x,y){c.x=clamp(x,30,330);c.y=clamp(y,30,210);put(c);},
  end:function(x,y){if(Math.abs(c.x-tgt.x)<46&&Math.abs(c.y-tgt.y)<40){c.in=true;c.busy=true;var x0=c.x,y0=c.y,s0=c.sc;api.track(tween(450,function(k,t){c.x=lerp(x0,tgt.x,t);c.y=lerp(y0,tgt.y,t);c.sc=lerp(s0,.2,t);put(c);c.g.setAttribute('opacity',1-t*.6);},function(){c.g.remove();got++;fill.setAttribute('width',72*got/3);scr.setAttribute('fill',got===3?'#1a6b45':'#123a2a');api.msg('Đã nhận '+got+'/3','ok');if(got===3)finishAll();}));}
   else{c.busy=true;var x0=c.x,y0=c.y;api.track(tween(500,function(k,t){var b=X.bounce(t);c.x=lerp(x0,c.hx,t);c.y=lerp(y0,c.hy,t);c.sc=.72+.08*(1-t);put(c);},function(){c.busy=false;c.sc=.72;put(c);}));}}});api.track(function(){dr.off();});});
};

/* ===== 6. SOẠN BẢN TIN: kéo biểu tượng thời tiết lên bản đồ ===== */
WX.steps[5].task='Kéo ba biểu tượng thời tiết (nắng, mây, mưa) thả lên bản đồ để soạn bản tin.';
WX.steps[5].act=function(api){var svg=api.svg;defs(svg);bg(svg);pill(svg,100,160,'PREPARING THE BROADCAST');
 /* màn hình lớn */
 R(svg,40,26,280,126,'#ece6d6',9);R(svg,50,36,260,106,'#3b82c4',4,1.6);PA(svg,'M96,70 L130,48 L176,54 L196,40 L228,64 L254,74 L246,108 L214,134 L186,120 L168,136 L128,126 L98,118Z','#7fcf72',2);
 var slots=[{x:132,y:76,k:'sun',e:'☀️',on:false},{x:196,y:90,k:'cloud',e:'⛅',on:false},{x:178,y:122,k:'rain',e:'🌧️',on:false}];
 slots.forEach(function(s){s.ring=C(svg,s.x,s.y,17,'rgba(255,255,255,.18)',2.2);s.ring.setAttribute('stroke','#fff');s.ring.setAttribute('stroke-dasharray','4 4');s.ring.setAttribute('class','ppulse');});
 R(svg,120,152,120,10,'#cfc7b2',3);R(svg,24,168,312,50,'#e6d3a7',8,2);lbl(svg,48,186,'tray',9);
 var stamp=G(svg,{transform:'translate(180,194) scale(0)'});R(stamp,-64,-17,128,34,'#fff',6,2.6).setAttribute('transform','rotate(-6)');var st=T(stamp,0,6,'BROADCAST READY ✓',12,'middle','pl');st.style.fill='#17713f';st.setAttribute('transform','rotate(-6)');
 var per=G(svg,{transform:'translate(330,196)'});C(per,0,-26,9,'#f2c7a1',2);PA(per,'M-9,-28 Q0,-42 9,-28 Q4,-33 -9,-28Z','#3b2f2a',1.6);PA(per,'M-14,6 Q-14,-14 0,-14 Q14,-14 14,6Z','#f4f0e6',2);
 var tray=[{e:'☀️',x:84},{e:'⛅',x:180},{e:'🌧️',x:276}];var n=0;
 var icons=tray.map(function(t,i){var g=G(svg,{transform:'translate('+t.x+',194)'});g.setAttribute('class','pdrag');C(g,0,0,19,'#fff',2.2);T(g,0,8,t.e,22,'middle','pl').style.stroke='none';var c={g:g,x:t.x,y:194,hx:t.x,hy:194,done:false,busy:false,e:t.e};return c;});
 function put(c){c.g.setAttribute('transform','translate('+c.x.toFixed(1)+','+c.y.toFixed(1)+')');}
 function done(){api.track(tween(650,function(k,t){var s=X.bounce(t);stamp.setAttribute('transform','translate(180,194) scale('+s+')');}));api.msg('Bản tin sẵn sàng!','ok');later(800,api.finish);}
 if(api.quiet){icons.forEach(function(c){c.g.remove();});slots.forEach(function(s,i){s.ring.remove();T(svg,s.x,s.y+9,s.e,26,'middle','pl').style.stroke='none';});stamp.setAttribute('transform','translate(180,194) scale(1)');return;}
 X.note(api.ctl,'🖐️ Kéo từng biểu tượng lên các vòng tròn trên bản đồ.');
 icons.forEach(function(c){var dr=drag(svg,c.g,{enabled:function(){return !c.done&&!c.busy;},start:function(){c.g.parentNode.appendChild(c.g);},move:function(x,y){c.x=clamp(x,20,340);c.y=clamp(y,24,222);put(c);},
  end:function(x,y){var best=null,bd=1e9;slots.forEach(function(s){if(s.on)return;var d=Math.hypot(c.x-s.x,c.y-s.y);if(d<bd){bd=d;best=s;}});
   if(best&&bd<34){best.on=true;c.done=true;c.busy=true;var x0=c.x,y0=c.y;best.ring.remove();api.track(tween(500,function(k,t){c.x=lerp(x0,best.x,X.easeOut(t));c.y=lerp(y0,best.y,X.easeOut(t));var sc=1+.5*(1-X.bounce(t));c.g.setAttribute('transform','translate('+c.x+','+c.y+') scale('+Math.max(1,sc)+')');},function(){n++;if(n===3)done();}));}
   else{c.busy=true;var x0=c.x,y0=c.y;api.track(tween(520,function(k,t){var b=X.bounce(t);c.x=lerp(x0,c.hx,t);c.y=lerp(y0,c.hy,t);put(c);},function(){c.busy=false;}));}}});api.track(function(){dr.off();});});
};

/* ===== 7. PHÁT SÓNG: bật TV, dò đài radio, bấm điện thoại ===== */
WX.steps[6].task='Phát bản tin bằng cả ba cách: bấm nút nguồn TV, kéo núm dò đúng sóng radio, bấm điện thoại.';delete WX.steps[6].multi;
WX.steps[6].act=function(api){var svg=api.svg;defs(svg);bg(svg);pill(svg,6,148,'PREPARING THE BROADCAST');pill(svg,236,100,'BROADCAST');
 /* máy tính bên trái */
 var pc=G(svg,{transform:'translate(14,96)'});R(pc,0,0,64,46,'#ece6d6',5);R(pc,5,5,54,32,'#123a2a',2,1.4);R(pc,8,12,34,3,'#7dffae',1,0);R(pc,8,19,26,3,'#7dffae',1,0);R(pc,18,46,28,6,'#cfc7b2',2);
 var lines=[];[[78,118,124,54],[78,120,124,128],[78,124,124,190]].forEach(function(a){var l=PA(svg,'M'+a[0]+','+a[1]+' C'+(a[0]+24)+','+a[1]+' '+(a[2]-24)+','+a[3]+' '+a[2]+','+a[3],'none',2.6,'#8a7a5a');l.setAttribute('stroke-dasharray','5 5');lines.push(l);});
 var got=0,tvOn=false,radioOk=false,phoneOn=false;
 function check(){got++;api.msg('Đã phát '+got+'/3','ok');if(got===3)later(700,api.finish);}
 /* TV */
 var tv=G(svg,{transform:'translate(124,22)'});R(tv,0,0,96,64,'#3b2f2a',7);var tscr=R(tv,6,6,70,46,'#1b1b1b',3,1.4);L(tv,34,0,26,-10,INK,2.4);L(tv,50,0,60,-10,INK,2.4);var pw=C(tv,86,14,6,'#d64541',2);pw.style.cursor='pointer';
 var news=G(tv);news.setAttribute('opacity',0);R(news,6,6,70,46,'#9fd2f5',3,0);C(news,24,28,7,'#f2c7a1',1.6);PA(news,'M14,52 Q14,38 24,38 Q34,38 34,52Z','#2c6fbb',1.6);R(news,44,14,26,18,'#7fcf72',2,1.4);R(news,6,42,70,10,'#d64541',0,0);T(news,41,50,'NEWS',8,'middle','pp');
 lbl(svg,282,60,'TV newsreader',10.5);
 /* radio */
 var rd=G(svg,{transform:'translate(124,112)'});R(rd,0,0,112,50,'#d9d2c1',7);L(rd,70,0,100,-16,INK,2.2);C(rd,22,26,14,'#8a7a5a',2);for(var i=0;i<4;i++)L(rd,14,19+i*5,30,19+i*5,INK,1.2);R(rd,46,10,58,16,'#f4f0e6',3,1.6);
 var track=L(rd,52,18,98,18,'#a8966b',2);var needle=R(rd,70,8,3.5,20,'#d64541',1,0);needle.style.cursor='grab';var zone=R(rd,84,11,8,14,'rgba(47,158,91,.38)',2,0);
 var wave=PA(svg,'M0,0','none',2.4,'#2f9e5b');lbl(svg,300,118,'radio',10.5);
 /* điện thoại */
 var ph=G(svg,{transform:'translate(124,182)'});R(ph,0,6,92,34,'#e9e3d2',8);var rg=G(ph);PA(rg,'M6,6 Q8,-6 22,-4 L68,-4 Q84,-6 86,6','#6b7480',2.2);
 for(var j=0;j<6;j++)C(ph,36+(j%3)*10,16+Math.floor(j/3)*10,2.6,'#8a7a5a',0);
 var bub=G(svg,{transform:'translate(236,170)'});bub.setAttribute('opacity',0);R(bub,0,-16,112,30,'#fff',9,2.2);T(bub,56,3,'…rain tomorrow…',10,'middle','pl').style.stroke='none';lbl(svg,292,208,'recorded announcement',9.5);
 var pgrp=ph;pgrp.style.cursor='pointer';
 /* bóng nói TV */
 function tvTurn(){tvOn=true;tscr.setAttribute('fill','#9fd2f5');news.setAttribute('opacity',1);pw.setAttribute('fill','#2f9e5b');lines[0].setAttribute('stroke','#e0791a');check();}
 function phoneTurn(){phoneOn=true;lines[2].setAttribute('stroke','#e0791a');bub.setAttribute('opacity',1);api.track(tween(500,function(k,t){var b=X.bounce(t);bub.setAttribute('transform','translate(236,170) scale('+b+')');}));api.track(loop(function(dt,t){rg.setAttribute('transform','translate(46,0) rotate('+(Math.sin(t*38)*3.2)+') translate(-46,0)');}));later(0,function(){});check();}
 if(api.quiet){tvTurn.call();got=0;radioOk=true;needle.setAttribute('x',88);wave.setAttribute('d',waveD(0,0));lines[1].setAttribute('stroke','#e0791a');phoneTurn.call();return;}
 function waveD(noise,t){var d='',x0=262,y0=140;for(var x=0;x<=80;x+=2){var y=y0+Math.sin(x/5+t*8)*(noise?3:6)+(noise?(Math.random()-.5)*noise*10:0);d+=(x?'L':'M')+(x0+x)+','+y;}return d;}
 X.note(api.ctl,'📺 Bấm nút đỏ trên TV · 📻 kéo núm vạch đỏ tới vùng xanh · ☎️ bấm vào điện thoại.');
 var pulse=T(svg,pw?124+86:0,22+34,'👆',16,'middle','pl');pulse.setAttribute('class','ppulse');
 pw.addEventListener('pointerdown',function(){if(!tvOn){tvTurn();pulse.style.display='none';}});tv.addEventListener('pointerdown',function(){if(!tvOn){tvTurn();pulse.style.display='none';}});
 pgrp.addEventListener('pointerdown',function(){if(!phoneOn)phoneTurn();});
 var nx=70,dwell=0,tune=false;
 var dr=drag(svg,needle,{enabled:function(){return !radioOk;},move:function(x){nx=clamp(x-124-1.75,52,98);needle.setAttribute('x',nx);}});api.track(function(){dr.off();});
 api.track(loop(function(dt,t){var dist=Math.abs(nx+1.75-88)/46;var inz=Math.abs(nx+1.75-88)<5;if(radioOk){return;}wave.setAttribute('d',waveD(inz?0:Math.min(1,.4+dist*2),t));wave.setAttribute('stroke',inz?'#2f9e5b':'#8a7a5a');if(inz){dwell+=dt;if(dwell>.6){radioOk=true;lines[1].setAttribute('stroke','#e0791a');wave.setAttribute('stroke','#2f9e5b');needle.setAttribute('x',86.3);dr.off();check();}}else dwell=0;}));
};
})();
