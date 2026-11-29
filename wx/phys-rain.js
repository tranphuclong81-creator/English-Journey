/* Bài Sa mạc bóng mưa — gió, núi, mây, mưa mô phỏng theo thanh trượt / kéo-thả / giữ nút */
(function(){
var X=window.PHYS,RN=window.WX_RAIN;if(!X||!RN)return;X.css();
var E=X.E,G=X.G,R=X.R,C=X.C,EL=X.EL,P=X.P,PA=X.PA,L=X.L,T=X.T,pill=X.pill,clamp=X.clamp,lerp=X.lerp,tween=X.tween,loop=X.loop,later=X.later,drag=X.drag,INK=X.INK,mixc=X.mixc;

var BASE=172,PX=190,MOIST='#3b9be8',DRY='#e8872a';
function ter(x,h){var pk=BASE-112*h;if(x<76)return BASE+14;if(x<=PX)return BASE-(BASE-pk)*(x-76)/(PX-76);if(x<=316)return pk+(BASE+6-pk)*(x-PX)/(316-PX);return BASE+6;}
function defs(svg){var d=E('defs',null,svg);function lg(id,a,b){var o=E('linearGradient',{id:id,x1:0,y1:0,x2:0,y2:1},d);E('stop',{offset:0,'stop-color':a},o);E('stop',{offset:1,'stop-color':b},o);}
 lg('prSky','#69b8f0','#e9f7ff');lg('prSea','#4db3e6','#12608f');lg('prHill','#93d36e','#5da148');lg('prSand','#f0d59a','#d9b46c');return d;}
function cloudAt(g,x,y,s,col){var o=G(g,{transform:'translate('+x+','+y+') scale('+s+')'});[[0,0,22,12],[-17,5,15,10],[17,5,16,10],[-3,-9,16,12]].forEach(function(a){EL(o,a[0],a[1],a[2],a[3],col||'#fff',2);});return o;}
function tree(g,x,y,s,col){var o=G(g,{transform:'translate('+x+','+y+') scale('+s+')'});L(o,0,0,0,5,'#6b4a2a',3);P(o,'-9,2 0,-20 9,2',col||'#2f8a3e',1.8);P(o,'-7,-6 0,-24 7,-6',col||'#3da24d',1.6);return o;}
function cactus(g,x,y,s){var o=G(g,{transform:'translate('+x+','+y+') scale('+s+')'});R(o,-4,-24,8,26,'#4aa05a',4);R(o,-13,-16,6,12,'#4aa05a',3);R(o,-13,-8,10,5,'#4aa05a',2);R(o,7,-20,6,12,'#4aa05a',3);R(o,3,-12,10,5,'#4aa05a',2);return o;}
function thermo(g,x,y){var o=G(g,{transform:'translate('+x+','+y+')'});R(o,0,0,14,84,'#fff',7);var mer=R(o,4,60,6,22,'#d64541',3,0);C(o,7,92,11,'#d64541',2);var dp=L(o,-5,84-12*2.8,19,84-12*2.8,'#2c6fbb',2);dp.setAttribute('stroke-dasharray','3 2');T(o,36,84-12*2.8+4,'12°C',9,'start','pl');var tt=T(o,7,118,'25°C',11,'middle','pl');
 return {set:function(t){var h=clamp(t,0,30)*2.8;mer.setAttribute('y',82-h);mer.setAttribute('height',Math.max(2,h));tt.textContent=Math.round(t)+'°C';mer.setAttribute('fill',mixc('#2c6fbb','#d64541',clamp(t/28,0,1)));}};}

/* nền chung: trời, biển, núi (cập nhật được độ cao h), nhãn */
function land(svg,o){o=o||{};defs(svg);R(svg,0,0,360,240,'url(#prSky)',0,0);
 var sun=G(svg);C(sun,320,32,13,'#ffd84a',2);
 if(o.sun){for(var i=0;i<10;i++){var a=i*Math.PI/5;L(sun,320+Math.cos(a)*18,32+Math.sin(a)*18,320+Math.cos(a)*25,32+Math.sin(a)*25,'#f2b705',2.4);}}
 var sea=R(svg,0,172,76,70,'url(#prSea)',0,2);
 var wv=PA(svg,'M0,0','none',2,'rgba(255,255,255,.7)');
 var mt=PA(svg,'M0,0','url(#prHill)',2.4);
 var sand=PA(svg,'M0,0','url(#prSand)',2);
 var h=o.h==null?1:o.h;
 function setH(hh){h=hh;var d='M76,'+ter(76,hh)+' L'+PX+','+ter(PX,hh)+' L316,'+ter(316,hh)+' L360,'+ter(360,hh)+' L360,240 L76,240Z';mt.setAttribute('d',d);}
 setH(h);
 function setSand(x0){if(x0>=360){sand.setAttribute('d','M0,0');return;}var d='M'+x0+','+ter(x0,1)+' L360,'+ter(360,1)+' L360,240 L'+x0+',240Z';sand.setAttribute('d',d);}
 setSand(o.sand==null?360:o.sand);
 T(svg,28,214,'sea',11);T(svg,92,214,'coast',11);T(svg,198,214,'mountains',11);
 function wave(t){var d='M0,175';for(var x=0;x<=76;x+=5)d+=' L'+x+','+(175+2.4*Math.sin(x/9+t*2));wv.setAttribute('d',d);}
 wave(0);
 return {setH:setH,setSand:setSand,wave:wave,get h(){return h;},sun:sun};}

/* các hạt không khí */
function air(svg,n){var ps=[];for(var i=0;i<n;i++){var g=G(svg);var c=C(g,0,0,4.8,MOIST,1.6);C(g,-1.4,-1.4,1.4,'#fff',0);var p={g:g,c:c,x:-10-i*24,y:120,off:8+(i%5)*13,ph:i,cr:false,col:MOIST};ps.push(p);}
 return {ps:ps,step:function(dt,speed,h,colFn){var n=0;ps.forEach(function(p){var ox=p.x;p.x+=speed*dt;if(p.x>350){p.x=-10;p.cr=false;}if(ox<80&&p.x>=80&&!p.cr){p.cr=true;n++;}var gy=(p.x<76?172:ter(p.x,h))-p.off;p.y+=(gy-p.y)*Math.min(1,dt*7);if(p.x<76)p.y+=Math.sin(p.x/14+p.ph)*.25;p.g.setAttribute('transform','translate('+p.x.toFixed(1)+','+p.y.toFixed(1)+')');p.g.setAttribute('opacity',p.x<0?0:1);if(colFn)p.c.setAttribute('fill',colFn(p));});return n;},
  hide:function(){ps.forEach(function(p){p.g.style.display='none';});}};}

/* ===== 1. GIÓ ẨM: kéo thanh sức gió ===== */
RN.steps[0].task='Kéo thanh “Sức gió” để thổi hơi ẩm từ biển vào bờ.';
RN.steps[0].act=function(api){var svg=api.svg;var Ld=land(svg,{h:.3});var A=air(svg,12);var sp=0;
 T(svg,38,92,'moist winds',12,'middle','pl');var ar=PA(svg,'M10,100 L56,100','none',4,'#3b9be8');ar.setAttribute('opacity',0);
 if(api.quiet){A.ps.forEach(function(p,i){p.x=20+i*24;p.y=140;});A.step(.001,0,.3);var a=PA(svg,'M8,112 L60,112','none',4,MOIST);a.setAttribute('marker-end','');return;}
 var m=X.meter(api.ctl,'🌫️ Hơi ẩm vào tới bờ'),count=0,done=false;var sl=X.slider(api.ctl,{min:0,max:100,val:0,label:'🌬️ Sức gió',fmt:function(v){return v+'%';},input:function(v){sp=v*1.7;}});
 api.track(loop(function(dt,t){Ld.wave(t);var n=A.step(dt,sp,.3);count+=n;m.set(count/8,Math.min(8,count)+'/8');ar.setAttribute('opacity',sp>0?.9:0);ar.setAttribute('d','M10,100 L'+(14+sp*.4)+',100');if(!done&&count>=8){done=true;sl.lock(true);api.msg('Gió ẩm đã tới bờ!','ok');later(600,api.finish);}}));
};

/* ===== 2. NÚI ĐẨY GIÓ LÊN: kéo thanh độ cao núi ===== */
RN.steps[1].task='Kéo thanh “Độ cao núi” lên: núi mọc cao dần và đẩy luồng gió lên theo sườn.';
RN.steps[1].act=function(api){var svg=api.svg;var Ld=land(svg,{h:api.quiet?1:.25});var A=air(svg,14);var h=api.quiet?1:.25;
 var lab=T(svg,170,38,'pushed upwards',12,'middle','pl');lab.setAttribute('opacity',0);
 if(api.quiet){A.ps.forEach(function(p,i){p.x=-10+i*24;p.y=100;});A.step(.5,0,1);lab.setAttribute('opacity',1);return;}
 var done=false,t0=0;var sl=X.slider(api.ctl,{min:25,max:100,val:25,label:'⛰️ Độ cao núi',fmt:function(v){return Math.round(v*18)+' m';},input:function(v){h=v/100;Ld.setH(h);}});
 api.track(loop(function(dt,t){Ld.wave(t);A.step(dt,70,h);lab.setAttribute('opacity',h>.55?1:0);if(!done&&h>=.95){t0+=dt;if(t0>1.2){done=true;sl.lock(true);api.msg('Núi cao đã đẩy gió lên!','ok');later(300,api.finish);}}else if(!done)t0=0;}));
};

/* ===== 3. KHÔNG KHÍ LẠNH ĐI: kéo bóng khí lên sườn núi ===== */
function dewMark(svg){}
RN.steps[2].task='Kéo quả bóng không khí lên sườn núi. Quan sát nhiệt kế: càng lên cao càng lạnh.';
RN.steps[2].act=function(api){var svg=api.svg;var Ld=land(svg,{h:1});var th=thermo(svg,16,22);var A=air(svg,8);A.hide();
 var bx=82,tmp=function(y){return 26-(172-y)*.2;};
 var ball=G(svg);ball.setAttribute('class','pdrag');var bc=C(ball,0,0,10,'#ffb36b',2.4);C(ball,-3,-3,3,'#fff',0);var hand=T(svg,0,0,'👆',18,'middle','pl');hand.setAttribute('class','ppulse');
 function put(){var y=ter(bx,1)-14;ball.setAttribute('transform','translate('+bx.toFixed(1)+','+y.toFixed(1)+')');var t=tmp(y);th.set(t);bc.setAttribute('fill',mixc('#4aa3f0','#ffb36b',clamp((t-6)/20,0,1)));hand.setAttribute('x',bx+14);hand.setAttribute('y',y+22);return t;}
 var done=false;
 if(api.quiet){bx=186;A.ps.forEach(function(p,i){p.x=0;});A.hide();put();hand.style.display='none';return;}
 put();X.note(api.ctl,'👆 Kéo bóng khí lên đỉnh núi, thả ra thì nó sẽ lăn xuống lại.');var m=X.meter(api.ctl,'🌡️ Nhiệt độ');m.set(0,'25°C');
 var vel=0,dragging=false,hold=0;
 var dr=drag(svg,ball,{enabled:function(){return !done;},start:function(){dragging=true;vel=0;hand.style.display='none';},move:function(x){bx=clamp(x,82,186);var t=put();m.set((26-t)/22,Math.round(t)+'°C');},end:function(){dragging=false;}});api.track(function(){dr.off();});
 api.track(loop(function(dt,t){Ld.wave(t);A.step(dt,40,1);if(!dragging&&!done&&bx>82){vel+=60*dt;bx=Math.max(82,bx-vel*dt);if(bx<=82)vel=0;var tt=put();m.set((26-tt)/22,Math.round(tt)+'°C');}
  if(!done){var y=ter(bx,1)-14;if(tmp(y)<=10.5){hold+=dt;if(hold>.5){done=true;dr.off();api.msg('Ở trên cao không khí lạnh hơn 12°C!','ok');later(600,api.finish);}}else hold=0;}}));
};

/* ===== 4. MÂY HÌNH THÀNH: kéo thanh độ cao, hơi nước ngưng tụ ===== */
RN.steps[3].task='Kéo thanh “Độ cao” để không khí bay lên. Khi lạnh dưới 12°C, hơi nước ngưng tụ thành mây.';
RN.steps[3].act=function(api){var svg=api.svg;var Ld=land(svg,{h:1});var th=thermo(svg,16,22);var vap=[];var rs=X.rnd(5);
 for(var i=0;i<26;i++){var c=C(svg,0,0,2.8,'#2f86e0',1);vap.push({c:c,u:rs(),v:rs(),ph:rs()*6});}
 var cloud=G(svg);var cls=[cloudAt(cloud,128,72,.75),cloudAt(cloud,160,62,1),cloudAt(cloud,188,70,.8)];cloud.setAttribute('opacity',0);
 var lab=T(svg,150,40,'clouds form',12,'middle','pl');lab.setAttribute('opacity',0);
 var arr=[];for(var k=0;k<3;k++)arr.push(PA(svg,'M'+(96+k*20)+','+(ter(96+k*20,1)-8)+' l0,-28','none',3,'#3b9be8'));
 var alt=api.quiet?1:0;
 function draw(a,t){var T0=26-a*20;th.set(T0);var cond=clamp((12-T0)/5,0,1);
  vap.forEach(function(v){var x=100+v.u*84+Math.sin(t*1.2+v.ph)*4,y=ter(x,1)-14-a*(40+v.v*22)-Math.cos(t*1.5+v.ph)*3;v.c.setAttribute('cx',x);v.c.setAttribute('cy',y);v.c.setAttribute('r',2.8+cond*1.8);v.c.setAttribute('opacity',cond>.5?(1-cond)*1.6:1);});
  cloud.setAttribute('opacity',cond);cls.forEach(function(c,i){var s=[.75,1,.8][i]*(.4+.6*cond);var xs=[128,160,188][i],ys=[72,62,70][i];c.setAttribute('transform','translate('+xs+','+(ys+(1-cond)*14)+') scale('+s.toFixed(2)+')');});lab.setAttribute('opacity',cond>.8?1:0);arr.forEach(function(a2){a2.setAttribute('opacity',a>0&&a<1?.8:0);});return cond;}
 if(api.quiet){draw(1,0);return;}
 var A=air(svg,6);A.hide();draw(0,0);var done=false,tt=0;
 var sl=X.slider(api.ctl,{min:0,max:100,val:0,label:'⛰️ Độ cao không khí',fmt:function(v){return Math.round(v*10)+' m';},input:function(v){alt=v/100;}});var m=X.meter(api.ctl,'☁️ Mây');
 api.track(loop(function(dt,t){Ld.wave(t);tt=t;var c=draw(alt,t);m.set(c,Math.round(c*100)+'%');if(!done&&c>=.98){done=true;sl.lock(true);api.msg('Mây đã hình thành!','ok');later(600,api.finish);}}));
};

/* ===== 5. MƯA RƠI: giữ nút để nén mây, mưa rơi theo trọng lực ===== */
function windwardTrees(g,w){var out=[];[98,116,134,152,170].forEach(function(x,i){var t=tree(g,x,ter(x,1)-1,.5+.5*w,mixc('#b3a06a','#2f8a3e',w));out.push(t);});return out;}
RN.steps[4].task='Nhấn giữ nút “Nén mây” (hoặc giữ ngón tay trên mây). Mưa rơi xuống sườn núi phía đón gió!';
RN.steps[4].act=function(api){var svg=api.svg;var Ld=land(svg,{h:1});var th=thermo(svg,16,22);th.set(8);var cloud=G(svg);cloudAt(cloud,124,70,.75);cloudAt(cloud,158,60,1);cloudAt(cloud,188,68,.8);
 var trees=G(svg);var wet=api.quiet?1:0;function growTrees(){trees.innerHTML='';[98,116,134,152,170].forEach(function(x){tree(trees,x,ter(x,1)-1,.55+.5*wet,mixc('#b3a06a','#2f8a3e',wet));});}growTrees();
 T(svg,64,150,'windward side',10,'start','pl').setAttribute('opacity',.0);var lab=T(svg,150,40,'rain falls',12,'middle','pl');
 if(api.quiet){var d=C(svg,0,0,0,'#fff',0);for(var i=0;i<8;i++)L(svg,110+i*9,112+(i%3)*6,106+i*9,122+(i%3)*6,'#2c6fbb',2.4);return;}
 var S=X.sprites(svg);var holding=false,acc=0,done=false;var m=X.meter(api.ctl,'🌲 Sườn núi đã được tưới');m.set(0,'0%');var squeeze=0;
 var btn=X.button(api.ctl,'🌧️ Giữ để nén mây','go');X.hold(btn,function(){holding=true;},function(){holding=false;});
 cloud.style.cursor='pointer';cloud.style.touchAction='none';cloud.addEventListener('pointerdown',function(e){holding=true;});window.addEventListener('pointerup',function(){holding=false;});X.note(api.ctl,'☁️ Giữ nút (hoặc giữ ngón tay trên mây) — nén càng lâu, mưa càng nhiều.');
 api.track(loop(function(dt,t){Ld.wave(t);squeeze+=((holding?1:0)-squeeze)*Math.min(1,dt*8);cloud.setAttribute('transform','translate(0,'+(squeeze*3)+') scale(1,'+(1-.1*squeeze)+')');cloud.style.transformOrigin='160px 80px';
  if(holding&&!done){acc+=dt*46;while(acc>=1){acc-=1;var x=112+Math.random()*80,y=84;var c=E('ellipse',{cx:x,cy:y,rx:2.2,ry:4,fill:'#2c6fbb'},svg);S.add(c,{x:x,y:y,vx:-6+Math.random()*10,vy:20,life:2});}}
  S.step(dt,function(s,dt){s.vy+=380*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;var gy=ter(s.x,1)-1;s.el.setAttribute('cx',s.x);s.el.setAttribute('cy',s.y);if(s.y>=gy&&s.x>76){if(s.x<=PX){wet=Math.min(1,wet+.0075);}var sp=C(svg,s.x,gy,1,'#bfe6ff',0);tween(300,function(k,t){sp.setAttribute('r',1+4*t);sp.setAttribute('opacity',1-t);},function(){sp.remove();});return false;}return s.y<240;});
  growTrees();m.set(wet,Math.round(wet*100)+'%');if(!done&&wet>=.99){done=true;holding=false;btn.disabled=true;api.msg('Mưa đã tưới xanh sườn núi!','ok');later(800,api.finish);}}));
};

/* ===== 6. GIÓ KHÔ VƯỢT NÚI: kéo bóng khí khô xuống sườn khuất gió ===== */
RN.steps[5].task='Kéo quả bóng khô qua đỉnh núi rồi thả: nó trượt xuống sườn khuất gió và nóng dần lên.';
RN.steps[5].act=function(api){var svg=api.svg;var Ld=land(svg,{h:1});cloudAt(svg,124,70,.75);cloudAt(svg,158,60,1);cloudAt(svg,188,68,.8);[98,116,134,152,170].forEach(function(x){tree(svg,x,ter(x,1)-1,.9,'#2f8a3e');});
 for(var i=0;i<6;i++)L(svg,110+i*10,114+(i%3)*5,106+i*10,123+(i%3)*5,'#2c6fbb',2.2).setAttribute('opacity',.55);
 T(svg,150,148,'windward side',9.5,'start','pl').setAttribute('opacity',0);T(svg,276,140,'leeward side',10.5,'middle','pl');var dl=T(svg,250,52,'dry air',12,'middle','pl');
 var bx=192,vx=0,slide=false,done=false;var ball=G(svg);ball.setAttribute('class','pdrag');var bc=C(ball,0,0,10,MOIST,2.4);C(ball,-3,-3,3,'#fff',0);var trail=PA(svg,'M0,0','none',3,DRY);trail.setAttribute('opacity',.5);var hand=T(svg,0,0,'👉',18,'middle','pl');hand.setAttribute('class','ppulse');
 function put(){var y=ter(bx,1)-14;ball.setAttribute('transform','translate('+bx.toFixed(1)+','+y.toFixed(1)+')');bc.setAttribute('fill',mixc(MOIST,DRY,clamp((bx-192)/110,0,1)));hand.setAttribute('x',bx+22);hand.setAttribute('y',y+6);}
 if(api.quiet){bx=300;put();hand.style.display='none';trail.setAttribute('d','M192,'+(ter(192,1)-14)+' L300,'+(ter(300,1)-14));return;}
 put();X.note(api.ctl,'👉 Kéo quả bóng sang phải qua đỉnh núi rồi thả tay.');var held=false;
 var dr=drag(svg,ball,{enabled:function(){return !slide&&!done;},start:function(){held=true;hand.style.display='none';},move:function(x){bx=clamp(x,176,312);put();},end:function(){held=false;if(bx>=204){slide=true;vx=30;}else{bx=192;put();}}});api.track(function(){dr.off();});
 api.track(loop(function(dt,t){Ld.wave(t);if(slide&&!done){vx+=120*dt;bx+=vx*dt*.5;if(bx>=304){bx=304;done=true;dr.off();api.msg('Gió khô đã vượt qua núi!','ok');later(600,api.finish);}put();trail.setAttribute('d','M192,'+(ter(192,1)-14)+' L'+bx+','+(ter(bx,1)-14));}}));
};

/* ===== 7. GIÓ KHÔ TỚI NỘI ĐỊA: kéo thanh khoảng cách, sa mạc lan ra ===== */
RN.steps[6].task='Kéo thanh “Khoảng cách” để gió khô thổi tiếp: vùng nội địa khô dần thành sa mạc.';
RN.steps[6].act=function(api){var svg=api.svg;var Ld=land(svg,{h:1,sun:true,sand:360});cloudAt(svg,124,70,.75);cloudAt(svg,158,60,1);cloudAt(svg,188,68,.8);[98,116,134,152,170].forEach(function(x){tree(svg,x,ter(x,1)-1,.9,'#2f8a3e');});
 var A=air(svg,10);A.ps.forEach(function(p){p.x=200+Math.random()*80;});var cac=G(svg);var arrow=G(svg);var lab=T(svg,300,134,'rain-shadow desert',10.5,'middle','pl');lab.setAttribute('opacity',0);var inl=T(svg,324,206,'inland areas',9.5,'middle','pl');
 var fx=0;
 function draw(v){var x0=360-v*98;Ld.setSand(v<=0?360:Math.max(262,x0));cac.innerHTML='';[[286,1],[318,1],[340,1]].forEach(function(c,i){if(v>.25+i*.25)cactus(cac,c[0],ter(c[0],1)+1,.85);});
  arrow.innerHTML='';if(v>.15){var xe=270+v*80;L(arrow,262,196,xe,196,INK,2);P(arrow,(xe+6)+',196 '+xe+',192 '+xe+',200','#2b2118',1);T(arrow,(262+xe)/2,190,'thousands of km',9.5,'middle','pl');}
  lab.setAttribute('opacity',v>.5?1:0);inl.setAttribute('opacity',v>.2?0:1);}
 if(api.quiet){draw(1);A.step(.01,0,1,function(){return DRY;});return;}
 draw(0);var done=false;var sl=X.slider(api.ctl,{min:0,max:100,val:0,label:'🌬️ Khoảng cách gió khô đi qua',fmt:function(v){return Math.round(v*30)+' km';},input:function(v){fx=v/100;draw(fx);}});
 api.track(loop(function(dt,t){Ld.wave(t);A.step(dt,40+fx*80,1,function(){return DRY;});if(!done&&fx>=.95){done=true;sl.lock(true);api.msg('Sa mạc bóng mưa đã hình thành!','ok');later(700,api.finish);}}));
};
})();
