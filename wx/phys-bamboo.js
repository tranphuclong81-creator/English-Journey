/* Bài Vải làm từ tre — 9 giai đoạn: tưới cho tre lớn, cưa, chẻ, nghiền, rót lọc, khuấy, quay sợi, dệt, may áo */
(function(){
var X=window.PHYS,BB=window.WX_BAMBOO;if(!X||!BB)return;X.css();
var E=X.E,G=X.G,R=X.R,C=X.C,EL=X.EL,P=X.P,PA=X.PA,L=X.L,T=X.T,pill=X.pill,clamp=X.clamp,lerp=X.lerp,tween=X.tween,loop=X.loop,later=X.later,drag=X.drag,INK=X.INK,mixc=X.mixc;

function gradDefs(svg){var d=E('defs',null,svg);function lg(id,a,b){var o=E('linearGradient',{id:id,x1:0,y1:0,x2:0,y2:1},d);E('stop',{offset:0,'stop-color':a},o);E('stop',{offset:1,'stop-color':b},o);}
 lg('pbSky','#79c7f2','#e6f6ff');lg('pbAut','#ffd9a0','#fff1d6');lg('pbGrass','#8fd16b','#5da148');lg('pbSoil','#8a5a2b','#5f3d1c');lg('pbWood','#d8b073','#b08650');return d;}
function bg(svg,col){R(svg,0,0,360,240,col,0,0);}
function stalk(g,x,y,H,col,leafy){var o=G(g,{transform:'translate('+x+','+y+')'});R(o,-5,-H,10,H,col||'#8bc34a',4);for(var k=20;k<H-4;k+=22)R(o,-6.5,-k-1.5,13,3.4,'#6aa03a',1.5,1.6);
 if(leafy){[[-1,-14],[1,-8],[-1,-3],[1,3]].forEach(function(l,i){var s=l[0],yy=-H+8+i*10;PA(o,'M0,'+yy+' q'+(s*16)+',-6 '+(s*26)+',3 q'+(s*-15)+',6 '+(s*-26)+',-3','#5fb34a',1.8);});}return o;}
function mkClump(g,x,y,col){var cid='pbc'+Math.floor(Math.random()*1e7);var o=G(g,{transform:'translate('+x+','+y+')'});var cp=E('clipPath',{id:cid},o);var cr=E('rect',{x:-70,y:0,width:140,height:0},cp);var inner=G(o);inner.setAttribute('clip-path','url(#'+cid+')');
 [[-22,100],[0,118],[22,84]].forEach(function(s){stalk(inner,s[0],0,s[1],col,true);});
 return {g:o,set:function(v){var H=140*clamp(v,0,1);cr.setAttribute('y',-H-(v>0?20:0));cr.setAttribute('height',v>0?H+20:0);}};}
function seedling(g,x,y,s){var o=G(g,{transform:'translate('+x+','+y+') scale('+(s||1)+')'});PA(o,'M-14,0 L-10,-14 L10,-14 L14,0Z','#c0502f',2);R(o,-4,-26,8,12,'#8bc34a',3);PA(o,'M0,-24 q-14,-6 -18,4 q12,4 18,-4','#5fb34a',1.8);PA(o,'M0,-24 q14,-6 18,4 q-12,4 -18,-4','#5fb34a',1.8);return o;}
function fall(S,svg,col,n){}

/* ===== 1. TRỒNG TRE ===== */
BB.steps[0].task='Kéo cây con xuống đất. Rồi kéo bình tưới tới trên cây: nước chảy ra và tre lớn dần.';
BB.steps[0].act=function(api){var svg=api.svg;gradDefs(svg);R(svg,0,0,360,240,'url(#pbSky)',0,0);pill(svg,6,84,'🌱 SPRING');var sun=G(svg);C(sun,318,34,14,'#ffd84a',2);for(var i=0;i<10;i++){var a=i*Math.PI/5;L(sun,318+Math.cos(a)*19,34+Math.sin(a)*19,318+Math.cos(a)*26,34+Math.sin(a)*26,'#f2b705',2.4);}
 R(svg,0,176,360,16,'url(#pbGrass)',0,2);R(svg,0,192,360,48,'url(#pbSoil)',0,0);L(svg,0,176,360,176,INK,2);
 var hole=EL(svg,180,184,26,6,'#4a2d12',1.6);var clump=mkClump(svg,180,184,'#8bc34a');clump.set(api.quiet?1:0);T(svg,180,224,'planted in spring',11);
 if(api.quiet){hole.style.display='none';return;}
 var plant=false,gr=0,done=false;var m=X.meter(api.ctl,'🎋 Cây tre lớn lên');m.set(0,'0%');var nt=X.note(api.ctl,'👈 Bước 1: kéo cây con xuống chỗ đất đen.');
 var sd=G(svg);sd.setAttribute('class','pdrag');var sx=56,sy=196;seedling(sd,0,0,1.2);var hand=T(svg,0,0,'👆',18,'middle','pl');hand.setAttribute('class','ppulse');
 function putS(){sd.setAttribute('transform','translate('+sx.toFixed(1)+','+sy.toFixed(1)+')');hand.setAttribute('x',sx+20);hand.setAttribute('y',sy-6);}putS();
 var dr=drag(svg,sd,{enabled:function(){return !plant;},start:function(){hand.style.display='none';},move:function(x,y){sx=clamp(x,20,340);sy=clamp(y,40,225);putS();},end:function(){if(Math.abs(sx-180)<34&&sy>150){plant=true;dr.off();var x0=sx,y0=sy;api.track(tween(550,function(k,t){var b=X.bounce(t);sx=lerp(x0,180,t);sy=lerp(y0,190,b);putS();},function(){sd.remove();hole.style.display='none';gr=.07;clump.set(gr);nt.innerHTML='💧 Bước 2: kéo bình tưới sang trái, để vòi nước nằm ngay phía trên cây tre.';can.style.display='';canHand.style.display='';}));}else{var x0=sx,y0=sy;api.track(tween(500,function(k,t){var b=X.bounce(t);sx=lerp(x0,56,t);sy=lerp(y0,196,t);putS();}));}}});api.track(function(){dr.off();});
 /* bình tưới */
 var can=G(svg);can.style.display='none';can.setAttribute('class','pdrag');var cx=300,cy=110,tilt=0,pouring=false;var cbody=G(can);R(cbody,-18,-12,34,26,'#4aa6d8',5);PA(cbody,'M16,-4 L38,-18 L40,-12 L16,6Z','#4aa6d8',2);R(cbody,-6,-18,8,8,'#4aa6d8',2);PA(cbody,'M-18,-4 q-14,0 -14,10 q0,10 14,10','none',3,INK);R(cbody,32,-22,12,6,'#8a8a8a',2,1.4);
 var canHand=T(svg,0,0,'👆',18,'middle','pl');canHand.style.display='none';canHand.setAttribute('class','ppulse');
 function putC(){can.setAttribute('transform','translate('+cx.toFixed(1)+','+cy.toFixed(1)+')');cbody.setAttribute('transform','rotate('+tilt.toFixed(1)+')');canHand.setAttribute('x',cx);canHand.setAttribute('y',cy+34);}putC();
 var cd=drag(svg,can,{enabled:function(){return plant&&!done;},start:function(){canHand.style.display='none';},move:function(x,y){cx=clamp(x,30,340);cy=clamp(y,40,150);putC();}});api.track(function(){cd.off();});
 var S=X.sprites(svg),acc=0;
 api.track(loop(function(dt,t){var over=plant&&Math.abs(cx+42-180)<26&&cy<150;var want=over?32:0;tilt+=(want-tilt)*Math.min(1,dt*6);if(plant)putC();
  if(over&&tilt>20&&!done){acc+=dt*40;while(acc>=1){acc-=1;var x=cx+42+Math.random()*3,y=cy+8;var d=E('ellipse',{cx:x,cy:y,rx:1.8,ry:3,fill:'#4aa6d8'},svg);S.add(d,{x:x,y:y,vx:-12+Math.random()*10,vy:10,life:2});}}
  S.step(dt,function(s,dt){s.vy+=420*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.el.setAttribute('cx',s.x);s.el.setAttribute('cy',s.y);if(s.y>=184){if(Math.abs(s.x-180)<40&&!done){gr=Math.min(1,gr+.018);clump.set(gr);m.set(gr,Math.round(gr*100)+'%');}var sp=C(svg,s.x,184,1,'#bfe6ff',0);tween(260,function(k,tt){sp.setAttribute('r',1+3*tt);sp.setAttribute('opacity',1-tt);},function(){sp.remove();});return false;}return true;});
  if(!done&&gr>=1){done=true;cd.off();api.msg('Tre đã mọc cao!','ok');later(700,api.finish);}}));
};

/* ===== 2. THU HOẠCH: cưa ngang gốc ===== */
BB.steps[1].task='Kéo cưa qua lại ngang gốc từng cây tre cho tới khi cây đổ.';
BB.steps[1].act=function(api){var svg=api.svg;gradDefs(svg);R(svg,0,0,360,240,'url(#pbAut)',0,0);pill(svg,6,88,'🍂 AUTUMN');C(svg,320,36,14,'#f59e42',2);
 R(svg,0,176,360,16,'#d6a24f',0,2);R(svg,0,192,360,48,'#9a6a2e',0,0);L(svg,0,176,360,176,INK,2);T(svg,180,222,'harvested in autumn',11);
 var tr=[{x:120,dir:-1,cut:0,fall:false,ang:0,w:0,done:false},{x:250,dir:1,cut:0,fall:false,ang:0,w:0,done:false}];
 tr.forEach(function(t){t.g=G(svg,{transform:'translate('+t.x+',176)'});t.pv=G(t.g);stalk(t.pv,0,0,118,'#a8c640',true);t.notch=P(t.g,'-5,-8 5,-8 5,-3 0,0 -5,-3','#5a3b1a',1.2);t.notch.setAttribute('opacity',0);});
 /* lá rơi */
 var lv=X.sprites(svg),rr=X.rnd(9);for(var i=0;i<12;i++){var l=PA(svg,'M0,0 q5,-6 10,0 q-5,6 -10,0',['#e0791a','#d64541','#f2b705'][i%3],1.2);lv.add(l,{x:rr()*360,y:rr()*200,vy:14+rr()*14,ph:rr()*6,sp:1+rr()});}
 function leaves(dt,t){lv.step(dt,function(s,dt){s.y+=s.vy*dt;s.x+=Math.sin(t*s.sp+s.ph)*14*dt;if(s.y>176){s.y=-10;s.x=Math.random()*360;}s.el.setAttribute('transform','translate('+s.x.toFixed(1)+','+s.y.toFixed(1)+') rotate('+(Math.sin(t*2*s.sp+s.ph)*50)+')');return true;});}
 function setFall(t){t.pv.setAttribute('transform','rotate('+(t.ang*t.dir).toFixed(1)+')');}
 if(api.quiet){tr.forEach(function(t){t.ang=84;setFall(t);});return;}
 var n=0;var m=X.meter(api.ctl,'🪚 Đã cưa đổ');m.set(0,'0/2');X.note(api.ctl,'↔️ Kéo cưa sang trái – phải thật nhanh ngang gốc cây tre.');
 var saw=G(svg);saw.setAttribute('class','pdrag');var sx=50,sy=150;R(saw,-26,-6,52,12,'#c9d2db',2);for(var q=0;q<10;q++)P(saw,(-24+q*5)+',6 '+(-21.5+q*5)+',11 '+(-19+q*5)+',6','#8a95a1',1);R(saw,26,-9,16,18,'#8a5a2b',4);
 var hand=T(svg,50,128,'👆',18,'middle','pl');hand.setAttribute('class','ppulse');
 function putSaw(j){saw.setAttribute('transform','translate('+sx.toFixed(1)+','+(sy+(j||0)).toFixed(1)+')');}putSaw();
 var dust=X.sprites(svg);
 var dr=drag(svg,saw,{start:function(){hand.style.display='none';},move:function(x,y,dx){sx=clamp(x,20,340);sy=clamp(y,60,172);putSaw(Math.sin(sx*.9)*1.4);tr.forEach(function(t){if(t.fall||t.done)return;if(Math.abs(sx-t.x)<22&&sy>=146&&sy<=172){var step=Math.abs(dx)/170;t.cut=Math.min(1,t.cut+step);t.notch.setAttribute('opacity',1);t.notch.setAttribute('transform','scale('+(.4+t.cut*1.6)+','+(.5+t.cut*2.2)+') translate(0,'+(0)+')');t.g.setAttribute('transform','translate('+t.x+',176) rotate('+(Math.sin(t.cut*60)*.6)+')');
   if(Math.random()<.5){var d=C(svg,t.x+(Math.random()-.5)*10,170,1.6,'#f4dca0',0);dust.add(d,{x:t.x,y:170,vx:(Math.random()-.5)*40,vy:-30-Math.random()*30,life:.6});}
   if(t.cut>=1){t.fall=true;t.w=0;}}});}});api.track(function(){dr.off();});
 api.track(loop(function(dt,t){leaves(dt,t);dust.step(dt,function(s,dt){s.life-=dt;s.vy+=300*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.el.setAttribute('cx',s.x);s.el.setAttribute('cy',s.y);s.el.setAttribute('opacity',Math.max(0,s.life*1.6));return s.life>0;});
  tr.forEach(function(tt){if(!tt.fall||tt.done)return;tt.w+=(380*Math.sin(tt.ang*Math.PI/180+.12))*dt;tt.ang+=tt.w*dt;if(tt.ang>=84){tt.ang=84;if(Math.abs(tt.w)>40){tt.w=-tt.w*.3;for(var i=0;i<8;i++){var d=C(svg,tt.x+tt.dir*(60+Math.random()*80),172,2,'#e8d6a8',0);dust.add(d,{x:d.getAttribute('cx')*1,y:172,vx:tt.dir*(Math.random()*60),vy:-40-Math.random()*40,life:.7});}}else{tt.done=true;n++;m.set(n/2,n+'/2');if(n===2){dr.off();api.msg('Đã thu hoạch tre!','ok');later(700,api.finish);}}}setFall(tt);});}));
};

/* ===== 3. CHẺ THÀNH DẢI: kéo dao chẻ dọc thân tre ===== */
BB.steps[2].task='Kéo dao chẻ từ trái sang phải dọc theo thân tre: thân tre tách thành các dải mỏng.';
BB.steps[2].act=function(api){var svg=api.svg;gradDefs(svg);bg(svg,'#eef3e8');pill(svg,6,60,'🔪 CUT');R(svg,0,150,360,90,'url(#pbWood)',0,2);L(svg,0,150,360,150,INK,2);T(svg,180,224,'stems are cut into thin strips',11);
 var X0=50,X1=300,Y0=106,N=4,TH=7;var rail=L(svg,30,64,330,64,'#6b7480',4);L(svg,30,64,330,64,'#c9d2db',1.6);
 var strips=[];var gStr=G(svg);for(var i=0;i<N;i++)strips.push(PA(gStr,'M0,0','#a5d46a',2));var blk=R(svg,X0,Y0,X1-X0,N*TH,'#8bc34a',3);for(var k=0;k<3;k++)L(svg,X0+60+k*75,Y0,X0+60+k*75,Y0+N*TH,'#6aa03a',2);
 var kx=api.quiet?X1+6:X0-14;
 function sm(v){return v<=0?0:(v>=1?1:v*v*(3-2*v));}
 function draw(){var spread=15;blk.setAttribute('x',Math.min(X1,Math.max(X0,kx+6)));blk.setAttribute('width',Math.max(0,X1-Math.max(X0,kx+6)));blk.style.display=kx+6>=X1?'none':'';
  for(var i=0;i<N;i++){var pts=[],pts2=[];var xe=Math.min(X1,kx+6);for(var x=X0;x<=xe;x+=4){var off=(i-(N-1)/2)*spread*sm((xe-x)/46);pts.push([x,Y0+i*TH+off]);}if(!pts.length){strips[i].setAttribute('d','M0,0');continue;}
   var d='M'+pts[0][0]+','+pts[0][1];pts.forEach(function(p){d+=' L'+p[0]+','+p[1];});for(var j=pts.length-1;j>=0;j--)d+=' L'+pts[j][0]+','+(pts[j][1]+TH);d+='Z';strips[i].setAttribute('d',d);}}
 var kn=G(svg);kn.setAttribute('class','pdrag');R(kn,-12,52,24,16,'#8a5a2b',4);P(kn,'-9,68 9,68 2,'+(Y0+N*TH+6)+' -2,'+(Y0+N*TH+6),'#dfe6ec',2);
 function putK(){kn.setAttribute('transform','translate('+kx.toFixed(1)+',0)');}putK();draw();
 if(api.quiet)return;var done=false;var m=X.meter(api.ctl,'🔪 Đã chẻ');m.set(0,'0%');X.note(api.ctl,'👉 Kéo dao sang phải theo thanh ray.');var hand=T(svg,X0,44,'👇',18,'middle','pl');hand.setAttribute('class','ppulse');
 var dr=drag(svg,kn,{enabled:function(){return !done;},start:function(){hand.style.display='none';},move:function(x){kx=clamp(x,X0-14,X1+8);putK();draw();var pr=(kx-X0+14)/(X1-X0+22);m.set(pr,Math.round(pr*100)+'%');if(kx>=X1+2&&!done){done=true;dr.off();api.msg('Thân tre đã tách thành dải!','ok');later(700,api.finish);}}});api.track(function(){dr.off();});
};

/* ===== 4. NGHIỀN: kéo các dải tre vào máy ===== */
BB.steps[3].task='Kéo từng dải tre thả vào phễu của máy nghiền.';
BB.steps[3].act=function(api){var svg=api.svg;gradDefs(svg);bg(svg,'#f1eee6');pill(svg,6,70,'⚙️ CRUSH');R(svg,0,186,360,54,'#bdb6a6',0,2);L(svg,0,186,360,186,INK,2);
 /* máy */
 var mc=G(svg,{transform:'translate(190,40)'});P(mc,'8,0 112,0 96,34 24,34','#c9d2db',2.4);R(mc,24,34,72,76,'#dde4ea',6);R(mc,40,104,40,26,'#8a95a1',3);
 var rolls=[];[[48,64],[72,64]].forEach(function(r,i){var g=G(mc,{transform:'translate('+r[0]+','+r[1]+')'});C(g,0,0,20,'#9aa5b1',2.4);for(var k=0;k<6;k++){var a=k*Math.PI/3;L(g,0,0,Math.cos(a)*17,Math.sin(a)*17,'#4a5560',2.4);}rolls.push(g);});
 T(mc,60,-8,'crusher',11,'middle','pl');
 /* bát bột */
 var bowl=G(svg,{transform:'translate(250,182)'});var liq=R(bowl,-26,4,52,0,'#8a5a2b',0,0);PA(bowl,'M-36,0 L36,0 L26,24 L-26,24Z','none',2.4);T(svg,250,222,'liquid pulp',10.5);
 var HX=250,HY=70;var ps=[{x:60,y:60},{x:60,y:100},{x:60,y:140},{x:106,y:100}];var cnt=0,speed=40,ang=0;
 var items=ps.map(function(p,i){var g=G(svg);g.setAttribute('class','pdrag');R(g,-26,-4,52,8,'#a5d46a',3);L(g,-8,-4,-8,4,'#6aa03a',1.6);L(g,10,-4,10,4,'#6aa03a',1.6);var o={g:g,x:p.x,y:p.y,hx:p.x,hy:p.y,done:false,busy:false};return o;});
 function put(o){o.g.setAttribute('transform','translate('+o.x.toFixed(1)+','+o.y.toFixed(1)+') rotate('+(o.rot||0).toFixed(1)+')');}items.forEach(put);
 function setLiq(v){var h=19*v;liq.setAttribute('y',23-h);liq.setAttribute('height',h);}
 if(api.quiet){items.forEach(function(o){o.g.remove();});setLiq(1);cnt=4;api.track(loop(function(dt){ang+=dt*200;rolls.forEach(function(g,i){g.firstChild.nextSibling;g.setAttribute('transform','translate('+[48,72][i]+',64) rotate('+(i?-1:1)*ang+')');});}));return;}
 var m=X.meter(api.ctl,'⚙️ Đã nghiền');m.set(0,'0/4');X.note(api.ctl,'🖐️ Kéo dải tre vào phễu — nghiền càng nhiều, máy càng quay nhanh.');var done=false,shake=0;
 items.forEach(function(o){var dr=drag(svg,o.g,{enabled:function(){return !o.done&&!o.busy;},start:function(){o.g.parentNode.appendChild(o.g);},move:function(x,y){o.x=clamp(x,26,334);o.y=clamp(y,30,180);put(o);},
  end:function(){if(Math.abs(o.x-(HX-10))<46&&o.y<100){o.done=true;o.busy=true;var x0=o.x,y0=o.y;api.track(tween(700,function(k,t){o.x=lerp(x0,HX-10,X.easeOut(Math.min(1,t*2)));o.y=lerp(y0,y0+(t<.5?0:(t-.5)*2*70),1);o.rot=lerp(0,70,t);o.g.setAttribute('opacity',1-Math.max(0,(t-.5)*2));put(o);},function(){o.g.remove();cnt++;speed+=140;shake=.4;setLiq(cnt/4);m.set(cnt/4,cnt+'/4');if(cnt===4&&!done){done=true;api.msg('Tre đã thành bột nhão!','ok');later(900,api.finish);}},X.ease));}
   else{o.busy=true;var x0=o.x,y0=o.y;api.track(tween(480,function(k,t){var b=X.bounce(t);o.x=lerp(x0,o.hx,t);o.y=lerp(y0,o.hy,t);put(o);},function(){o.busy=false;}));}}});api.track(function(){dr.off();});});
 api.track(loop(function(dt){ang+=speed*dt;rolls.forEach(function(g,i){g.setAttribute('transform','translate('+[48,72][i]+',64) rotate('+(i?-1:1)*ang+')');});shake=Math.max(0,shake-dt);mc.setAttribute('transform','translate('+(190+Math.sin(ang*.4)*(shake>0?1.6:.3))+',40)');}));
};

/* ===== 5. LỌC: nghiêng bình rót bột lên tấm lọc ===== */
BB.steps[4].task='Kéo thanh “Nghiêng bình” để rót bột tre lên tấm lọc. Nước chảy xuống, sợi dài ở lại trên tấm.';
BB.steps[4].act=function(api){var svg=api.svg;gradDefs(svg);bg(svg,'#f4efe6');pill(svg,6,70,'🧪 FILTER');R(svg,0,200,360,40,'#bdb6a6',0,2);
 /* tấm lọc + bể */
 var fx=210,fy=128;var mesh=G(svg);R(mesh,fx-50,fy,100,8,'#d9d2c1',3);for(var i=0;i<9;i++)L(mesh,fx-44+i*11,fy+1,fx-44+i*11,fy+7,'#8a7a5a',1.4);T(svg,fx+78,fy-12,'long fibres',10.5,'middle','pl');
 var tank=G(svg,{transform:'translate('+fx+',168)'});var water=R(tank,-52,0,104,0,'#d5b27a',0,0);PA(tank,'M-56,-8 L-52,32 L52,32 L56,-8','none',2.6);T(svg,fx,226,'liquid',10.5);T(svg,fx+88,170,'filter',0.01);
 var fib=G(svg);var fibs=0;var drops=X.sprites(svg),stream=PA(svg,'M0,0','none',5,'#8a5a2b');stream.setAttribute('stroke-linecap','round');
 /* bình */
 var px=100,py=82,tilt=0;var jug=G(svg);var jb=G(jug);PA(jb,'M-18,-26 L18,-26 L22,22 L-22,22Z','#e9e3d2',2.4);var jl=R(jb,-19,-4,38,26,'#8a5a2b',2);PA(jb,'M18,-26 q10,-4 14,-14 l-2,-2 q-6,10 -16,10','#e9e3d2',2);PA(jb,'M-22,-16 q-16,2 -16,16 q0,14 16,14','none',3,INK);
 function putJ(){jug.setAttribute('transform','translate('+px+','+py+')');jb.setAttribute('transform','rotate('+tilt+')');}
 var level=0,poured=0;
 function setWater(v){water.setAttribute('y',32-26*v);water.setAttribute('height',26*v);}
 function addFib(n){for(var i=0;i<n;i++){var x=fx-42+Math.random()*84;PA(fib,'M'+x+','+(fy-1)+' q4,-5 8,-1 q4,4 8,-2','none',2,'#b99a68').setAttribute('opacity',.9);}}
 if(api.quiet){px=fx-70;tilt=0;putJ();setWater(.8);addFib(26);jl.setAttribute('height',4);jl.setAttribute('y',18);return;}
 putJ();var m=X.meter(api.ctl,'🧪 Đã rót');m.set(0,'0%');var done=false;var sl=X.slider(api.ctl,{min:0,max:100,val:0,label:'🫗 Nghiêng bình',fmt:function(v){return Math.round(v*.9)+'°';},input:function(v){tilt=v*.9;}});
 var acc=0;
 api.track(loop(function(dt,t){var pr=tilt>34?(tilt-34)/56:0;px=100+pr*40;putJ();var rate=pr*.4;
  if(pr>0&&!done){poured=Math.min(1,poured+rate*dt);jl.setAttribute('height',26*(1-poured)+1);jl.setAttribute('y',22-(26*(1-poured)+1));var sx=px+34+pr*6,sy=py-22+(1-pr)*0;stream.setAttribute('d','M'+sx+','+(py-30+pr*14)+' Q'+(sx+8)+','+(py+20)+' '+(fx-24)+','+(fy-2));stream.setAttribute('opacity',.95);acc+=dt*rate*160;while(acc>=1){acc-=1;if(Math.random()<.4)addFib(1);}
   level+=dt*rate*.8;level=Math.min(.9,level);setWater(Math.min(.85,poured*.85));}
  else stream.setAttribute('opacity',0);
  m.set(poured,Math.round(poured*100)+'%');if(!done&&poured>=.99){done=true;sl.lock(true);api.msg('Đã lọc xong!','ok');later(700,api.finish);}}));
};

/* ===== 6. LÀM MỀM: rót nước + amine oxide rồi khuấy ===== */
BB.steps[5].task='Kéo hai chai (nước và amine oxide) tới trên bể để rót, rồi kéo que khuấy vòng tròn trong bể.';delete BB.steps[5].multi;
BB.steps[5].act=function(api){var svg=api.svg;gradDefs(svg);bg(svg,'#eef5f7');pill(svg,6,80,'💧 SOFTEN');R(svg,0,204,360,36,'#bdb6a6',0,2);
 var TX=180,TY=116;var tk=G(svg,{transform:'translate('+TX+','+TY+')'});var liq=R(tk,-48,80,96,0,'#8ecbf0',0,0);var fibG=G(tk);PA(tk,'M-52,0 L-46,86 L46,86 L52,0','none',3);var fibs=[];for(var i=0;i<5;i++){fibs.push(PA(fibG,'M0,0','none',3,'#c7a56a'));}
 T(svg,TX,226,'softened fibres',11);
 var amount=0,stir=0,sx0=TX;
 function drawFibs(t,soft){fibs.forEach(function(f,i){var y=44+i*8,amp=(1-soft)*10+1.5;var d='M-40,'+y;for(var x=-40;x<=40;x+=6)d+=' L'+x+','+(y+Math.sin(x/6+i+t*(1+soft*3))*amp);f.setAttribute('d',d);f.setAttribute('stroke',mixc('#b98a44','#f1e4c2',soft));});}
 function setLiq(v){var h=44*v;liq.setAttribute('y',86-h);liq.setAttribute('height',h);liq.setAttribute('fill',mixc('#8ecbf0','#cfa8ea',clamp(am2,0,1)));}
 var am1=0,am2=0;
 var bots=[{x:60,y:60,col:'#4aa6d8',name:'water',p:0},{x:300,y:60,col:'#b36fd8',name:'amine oxide',p:0}];
 bots.forEach(function(b){b.hx=b.x;b.hy=b.y;b.tilt=0;b.g=G(svg);b.g.setAttribute('class','pdrag');b.bd=G(b.g);R(b.bd,-12,-8,24,34,b.col,6);R(b.bd,-6,-20,12,12,'#e9e3d2',2);R(b.bd,-5,-24,10,5,'#8a8a8a',1.5,1.4);R(b.bd,-9,2,18,10,'rgba(255,255,255,.7)',2,0);b.lab=T(svg,b.x,b.y+46,b.name,10,'middle','pl');});
 function put(b){b.g.setAttribute('transform','translate('+b.x.toFixed(1)+','+b.y.toFixed(1)+')');b.bd.setAttribute('transform','rotate('+b.tilt.toFixed(1)+')');b.lab.setAttribute('x',b.hx);}
 /* que khuấy */
 var stick=G(svg);stick.setAttribute('class','pdrag');var stk=L(stick,TX,190,TX,70,'#8a5a2b',5);var knob=C(stick,TX,70,8,'#d9b36b',2);stick.style.display='none';
 function putStick(x,y){var dx=clamp(x,TX-40,TX+40),dy=clamp(y,40,100);stk.setAttribute('x2',dx);stk.setAttribute('y2',dy);knob.setAttribute('cx',dx);knob.setAttribute('cy',dy);}
 if(api.quiet){am1=am2=1;amount=1;setLiq(1);drawFibs(0,1);bots.forEach(function(b){b.g.remove();b.lab.remove();});return;}
 var m=X.meter(api.ctl,'💧 Tiến độ');m.set(0,'0%');var nt=X.note(api.ctl,'🍼 Bước 1: kéo mỗi chai tới phía trên bể để rót.');var S=X.sprites(svg),done=false,acc=0,poured=0;setLiq(0);
 bots.forEach(function(b){put(b);var dr=drag(svg,b.g,{enabled:function(){return !done;},start:function(){b.g.parentNode.appendChild(b.g);},move:function(x,y){b.x=clamp(x,24,336);b.y=clamp(y,30,100);put(b);},end:function(){if(!(Math.abs(b.x-TX)<56&&b.y<110)){var x0=b.x,y0=b.y;api.track(tween(450,function(k,t){b.x=lerp(x0,b.hx,t);b.y=lerp(y0,b.hy,t);put(b);}));}}});api.track(function(){dr.off();});});
 var cx=0,cy=0,sd=null;
 api.track(loop(function(dt,t){bots.forEach(function(b,i){var over=Math.abs(b.x-TX)<56&&b.y<110&&b.p<1;var want=over?(i?-100:100):0;b.tilt+=(want-b.tilt)*Math.min(1,dt*5);put(b);
   if(over&&Math.abs(b.tilt)>60){b.p=Math.min(1,b.p+dt*.55);if(i===0)am1=b.p;else am2=b.p;amount=(am1+am2)/2;setLiq(amount);acc+=dt*34;while(acc>=1){acc-=1;var x=b.x+(i?-24:24)+Math.random()*3,y=b.y+6;var d=E('ellipse',{cx:x,cy:y,rx:1.8,ry:3,fill:b.col},svg);S.add(d,{x:x,y:y,vx:(i?-1:1)*(10+Math.random()*10),vy:20,life:2});}}
   if(b.p>=1&&!b.gone){b.gone=true;api.track(tween(500,function(k,tt){b.x=lerp(b.x,b.hx+(i?60:-60),tt*.2);b.g.setAttribute('opacity',1-tt);put(b);},function(){b.g.style.display='none';b.lab.style.display='none';}));}});
  S.step(dt,function(s,dt){s.vy+=380*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.el.setAttribute('cx',s.x);s.el.setAttribute('cy',s.y);return s.y<TY+90;});
  if(am1>=1&&am2>=1&&!sd){sd=1;nt.innerHTML='🥄 Bước 2: nhấn giữ que khuấy rồi kéo vòng tròn trong bể.';stick.style.display='';putStick(TX,70);api.track(function(){});
   var dr2=drag(svg,stick,{enabled:function(){return !done;},move:function(x,y,dx,dy){putStick(x,y);if(y>40&&y<110&&Math.abs(x-TX)<50){stir=Math.min(1,stir+(Math.abs(dx)+Math.abs(dy))/420);m.set(.5+stir*.5,Math.round(50+stir*50)+'%');if(stir>=1&&!done){done=true;dr2.off();api.msg('Sợi tre đã mềm!','ok');later(700,api.finish);}}}});api.track(function(){dr2.off();});}
  m.set(Math.min(.5,amount*.5)+(stir*.5),Math.round((Math.min(.5,amount*.5)+stir*.5)*100)+'%');drawFibs(t,stir);}));
};

/* ===== 7. KÉO SỢI: xoay bánh xe ===== */
BB.steps[6].task='Xoay bánh xe bằng ngón tay (kéo theo vòng tròn). Bánh quay càng nhiều, sợi càng xoắn lại và quấn vào ống chỉ.';
BB.steps[6].act=function(api){var svg=api.svg;gradDefs(svg);bg(svg,'#f6efe9');pill(svg,6,70,'🧵 SPIN');R(svg,0,196,360,44,'#c9a36b',0,2);L(svg,0,196,360,196,INK,2);
 var WX=120,WY=140,RAD=46;var wheel=G(svg,{transform:'translate('+WX+','+WY+')'});C(wheel,0,0,RAD,'#fff8e8',3);C(wheel,0,0,RAD-8,'none',2);for(var k=0;k<8;k++){var a=k*Math.PI/4;L(wheel,0,0,Math.cos(a)*(RAD-4),Math.sin(a)*(RAD-4),'#8a5a2b',3);}C(wheel,0,0,8,'#8a5a2b',2);var hdl=C(wheel,RAD-10,0,7,'#d64541',2);
 var bx=270,by=148;var bob=G(svg,{transform:'translate('+bx+','+by+')'});C(bob,0,0,24,'#e9e3d2',2.6);var yarnCol=C(bob,0,0,9,'#f2b705',2);for(var k2=0;k2<3;k2++){var aa=k2*Math.PI*2/3;L(bob,Math.cos(aa)*10,Math.sin(aa)*10,Math.cos(aa)*22,Math.sin(aa)*22,'#8a5a2b',3);}C(bob,0,0,3,'#8a5a2b',0);
 T(svg,bx,190,'yarn',11);T(svg,40,118,'fibres',11);
 var fib=PA(svg,'M30,134 q8,-8 16,0 q8,8 16,0','none',5,'#d2b077');fib.style.pointerEvents='none';var yarn=PA(svg,'M62,132 C100,82 210,82 252,146','none',3,'#e6b04a');yarn.setAttribute('stroke-dasharray','5 3');yarn.setAttribute('opacity',0);yarn.style.pointerEvents='none';
 var belt=PA(svg,'M0,0','none',2.4,'#5a4a36');belt.style.pointerEvents='none';var tot=0,ang=0,om=0,last=0;
 function putBelt(){belt.setAttribute('d','M'+WX+','+(WY-RAD+4)+' L'+bx+','+(by-14)+' M'+WX+','+(WY+RAD-4)+' L'+bx+','+(by+14));}putBelt();
 function setYarn(v){yarn.setAttribute('opacity',v>.02?1:0);yarn.setAttribute('stroke-width',1.5+v*3);yarnCol.setAttribute('r',9+v*11);fib.setAttribute('opacity',1-v*.7);}
 if(api.quiet){setYarn(1);wheel.setAttribute('transform','translate('+WX+','+WY+') rotate(40)');return;}
 var m=X.meter(api.ctl,'🧵 Sợi đã xoắn');m.set(0,'0%');X.note(api.ctl,'🔄 Đặt ngón tay lên bánh xe và xoay vòng tròn. Thả tay: bánh vẫn quay thêm một lúc.');var done=false;var dragging=false,pa=0;
 var hand=T(svg,WX+RAD+12,WY-30,'👆',18,'middle','pl');hand.setAttribute('class','ppulse');
 var dr=drag(svg,wheel,{enabled:function(){return !done;},start:function(x,y){dragging=true;hand.style.display='none';pa=Math.atan2(y-WY,x-WX);om=0;},move:function(x,y){var a=Math.atan2(y-WY,x-WX),d=a-pa;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;pa=a;ang+=d*180/Math.PI;om=d*180/Math.PI*40;tot+=Math.abs(d);},end:function(){dragging=false;}});api.track(function(){dr.off();});
 api.track(loop(function(dt,t){if(!dragging){om*=Math.pow(.25,dt);ang+=om*dt;tot+=Math.abs(om*dt*Math.PI/180);}wheel.setAttribute('transform','translate('+WX+','+WY+') rotate('+ang.toFixed(1)+')');bob.setAttribute('transform','translate('+bx+','+by+') rotate('+(ang*2.4).toFixed(1)+')');
  var v=clamp(tot/(Math.PI*2*3),0,1);setYarn(v);yarn.setAttribute('stroke-dashoffset',(-ang*.1)%8);m.set(v,Math.round(v*100)+'%');if(!done&&v>=1){done=true;dr.off();api.msg('Sợi chỉ đã quấn xong!','ok');later(900,api.finish);}}));
};

/* ===== 8. DỆT: kéo thoi qua lại ===== */
BB.steps[7].task='Kéo con thoi sang phải rồi sang trái, qua lại nhiều lần: mỗi lần là một hàng vải.';
BB.steps[7].act=function(api){var svg=api.svg;gradDefs(svg);bg(svg,'#f3eef7');pill(svg,6,70,'🧶 WEAVE');
 R(svg,40,24,280,196,'#fff',10,2.6);R(svg,48,32,264,10,'#8a5a2b',3);R(svg,48,198,264,10,'#8a5a2b',3);
 var NW=14,X0=70,SP=(290-70)/(NW-1),Y0=52,YE=196,ROWS=5,RY=function(r){return 70+r*26;};
 var below=G(svg),warp=G(svg),above=G(svg);for(var i=0;i<NW;i++)R(warp,X0+i*SP-2.8,Y0,5.6,YE-Y0,'#7e55c9',2.4,1);
 function weftSeg(layer,r,i,over){var x=X0+i*SP,y=RY(r);if(over){R(above,x-SP/2,y-4,SP,8,r%2?'#ec5a8c':'#ff7ba6',2,1.4);}else{R(below,x-SP/2,y-4,SP,8,r%2?'#ec5a8c':'#ff7ba6',2,1.4);}}
 var segs=[];for(var r=0;r<ROWS;r++){segs[r]=[];}
 function drawRow(r,from,to){for(var i=from;i<=to;i++){if(!segs[r][i]){segs[r][i]=1;weftSeg(null,r,i,(i+r)%2===0);}}}
 var row=0,dir=1,done=false,idx=-1;var sh=G(svg);sh.setAttribute('class','pdrag');var shape=G(sh);PA(shape,'M-22,0 Q-14,-9 22,-5 L28,0 L22,5 Q-14,9 -22,0Z','#f2b705',2.4);C(shape,0,0,3,'#8a5a2b',0);
 var hand=T(svg,0,0,'👉',18,'middle','pl');hand.setAttribute('class','ppulse');
 var sx=X0-26,sy=RY(0);function putS(){sh.setAttribute('transform','translate('+sx.toFixed(1)+','+sy+') scale('+(dir>0?1:-1)+',1)');hand.setAttribute('x',sx+(dir>0?30:-30));hand.setAttribute('y',sy+6);}
 if(api.quiet){for(var q=0;q<ROWS;q++)drawRow(q,0,NW-1);sh.style.display='none';hand.style.display='none';return;}
 putS();var m=X.meter(api.ctl,'🧶 Số hàng vải');m.set(0,'0/'+ROWS);X.note(api.ctl,'↔️ Kéo con thoi hết chiều ngang vải. Xong hàng này thì kéo ngược lại.');
 var dr=drag(svg,sh,{enabled:function(){return !done&&!sh._busy;},start:function(){hand.style.display='none';},move:function(x){var nx=clamp(x,X0-26,X0+(NW-1)*SP+26);if(dir>0){nx=Math.max(sx,nx);}else{nx=Math.min(sx,nx);}sx=nx;putS();var ci=clamp(Math.round((sx-X0)/SP),-1,NW);if(dir>0)drawRow(row,0,Math.min(NW-1,ci));else drawRow(row,Math.max(0,ci),NW-1);
   var finished=dir>0?sx>=X0+(NW-1)*SP+14:sx<=X0-14;if(finished){sh._busy=true;drawRow(row,0,NW-1);row++;m.set(row/ROWS,row+'/'+ROWS);if(row>=ROWS){done=true;dr.off();sh.style.display='none';api.msg('Vải đã dệt xong!','ok');later(800,api.finish);return;}dir=-dir;var y0=sy,y1=RY(row);api.track(tween(450,function(k,t){sy=lerp(y0,y1,t);putS();},function(){sh._busy=false;hand.style.display='';putS();}));}}});api.track(function(){dr.off();});
};

/* ===== 9. MAY QUẦN ÁO: kéo mảnh vải lên khuôn áo ===== */
BB.steps[8].task='Kéo từng mảnh vải lên khuôn (áo thun, váy, quần dài) để may thành quần áo.';
BB.steps[8].act=function(api){var svg=api.svg;gradDefs(svg);bg(svg,'#fdf1f5');pill(svg,6,88,'👕 FINISHED');
 L(svg,24,36,336,36,'#2b2118',4);var forms=[{x:90,col:'#4db6ac',t:'T-shirt',d:'M-30,0 L-14,-8 Q0,0 14,-8 L30,0 L40,22 L24,28 L22,18 L22,78 L-22,78 L-22,18 L-24,28 L-40,22Z'},{x:180,col:'#f48fb1',t:'dress',d:'M-12,-8 Q0,0 12,-8 L16,30 L34,86 L-34,86 L-16,30Z'},{x:270,col:'#7986cb',t:'trousers',d:'M-24,0 L24,0 L26,86 L8,86 L0,30 L-8,86 L-26,86Z'}];
 forms.forEach(function(f){f.g=G(svg,{transform:'translate('+f.x+',40)'});L(f.g,0,-4,0,-12,INK,2);L(f.g,0,-12,0,-4,INK,2);f.sh=PA(f.g,f.d,'rgba(120,100,100,.12)',2.4);f.sh.setAttribute('stroke-dasharray','5 4');f.on=false;T(svg,f.x,152,f.t,11);});
 var tray=R(svg,30,176,300,52,'#e6d3a7',8,2);
 var sw=[{c:'#4db6ac',x:90},{c:'#f48fb1',x:180},{c:'#7986cb',x:270}].map(function(s){var g=G(svg);g.setAttribute('class','pdrag');R(g,-20,-14,40,28,s.c,3);for(var k=-1;k<=1;k++)L(g,-18,k*8,18,k*8,'rgba(255,255,255,.45)',1.4);for(var j=-2;j<=2;j++)L(g,j*8,-12,j*8,12,'rgba(255,255,255,.3)',1);return {g:g,x:s.x,y:202,hx:s.x,hy:202,c:s.c,done:false,busy:false};});
 function put(o){o.g.setAttribute('transform','translate('+o.x.toFixed(1)+','+o.y.toFixed(1)+')');}
 function wear(f,col){f.sh.setAttribute('fill',col);f.sh.removeAttribute('stroke-dasharray');for(var i=0;i<3;i++)L(f.g,-10+i*10,20,-10+i*10,50,'rgba(255,255,255,.3)',1.2);}
 if(api.quiet){sw.forEach(function(o){o.g.remove();});forms.forEach(function(f){wear(f,f.col);});return;}
 sw.forEach(put);var n=0;var m=X.meter(api.ctl,'👕 Đã may');m.set(0,'0/3');X.note(api.ctl,'🖐️ Kéo mảnh vải lên khuôn: áo thun, váy, quần dài.');
 sw.forEach(function(o){var dr=drag(svg,o.g,{enabled:function(){return !o.done&&!o.busy;},start:function(){o.g.parentNode.appendChild(o.g);},move:function(x,y){o.x=clamp(x,22,338);o.y=clamp(y,40,225);put(o);},
  end:function(){var best=null,bd=1e9;forms.forEach(function(f){if(f.on)return;var d=Math.hypot(o.x-f.x,o.y-(f.d.length?84:84));if(d<bd){bd=d;best=f;}});
   if(best&&bd<58){best.on=true;o.done=true;o.busy=true;var x0=o.x,y0=o.y;api.track(tween(420,function(k,t){o.x=lerp(x0,best.x,X.easeOut(t));o.y=lerp(y0,84,X.easeOut(t));o.g.setAttribute('opacity',1-t*.7);put(o);},function(){o.g.remove();wear(best,o.c);n++;m.set(n/3,n+'/3');api.track(tween(900,function(k,t){var s=Math.sin(t*Math.PI*5)*(1-t)*6;best.g.setAttribute('transform','translate('+best.x+',40) rotate('+s+' 0 -12)');}));if(n===3){api.msg('Quần áo đã may xong!','ok');later(900,api.finish);}}));}
   else{o.busy=true;var x0=o.x,y0=o.y;api.track(tween(480,function(k,t){var b=X.bounce(t);o.x=lerp(x0,o.hx,t);o.y=lerp(y0,o.hy,t);put(o);},function(){o.busy=false;}));}}});api.track(function(){dr.off();});});
};
})();
