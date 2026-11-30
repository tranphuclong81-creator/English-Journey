/* Bài 5 · Sốt cà chua — giai đoạn 6–10: nghiền, thêm gia vị, đun sôi, để yên 2 giờ, rót vào chai */
(function(){
var X=window.PHYS,KT=window.WX_KETCHUP,U=window.KTU;if(!X||!KT||!U)return;
var E=X.E,G=X.G,R=X.R,C=X.C,EL=X.EL,P=X.P,PA=X.PA,L=X.L,T=X.T,pill=X.pill,clamp=X.clamp,lerp=X.lerp,tween=X.tween,loop=X.loop,later=X.later,drag=X.drag,INK=X.INK,mixc=X.mixc;
var S=KT.steps,SAUCE='#e0463a';
function tr(x,y,sx,sy){return 'translate('+x.toFixed(1)+','+y.toFixed(1)+') scale('+sx.toFixed(3)+','+sy.toFixed(3)+')';}

/* ===== 6. NGHIỀN ===== */
S[5].act=function(api){var svg=api.svg;U.defs(svg);U.bg(svg,'#eef3f7');pill(svg,6,72,'⚙️ CRUSH');
 R(svg,0,200,360,40,'url(#ktMetal)',0,0);L(svg,0,200,360,200,INK,2);
 var VX=180,VY=136,VW=150,VH=62;var v=U.vessel(svg,VX,VY,VW,VH,{back:'#8f98a2',rim:'#c9d0d7',r:6});var inn=v.inner;T(svg,VX,226,'container',11,'middle','pl');
 var pulp=R(inn,-VW/2+3,VH,VW-6,0,SAUCE,0,0);
 var pos=[[-52,50],[-26,50],[0,50],[26,50],[52,50],[-39,30],[-13,30],[13,30],[39,30]],tm=pos.map(function(p){var g=U.tomato(inn,0,0,12,false);return {g:g,x:p[0],y:p[1]};});
 /* tấm ép + 3 chốt + cần */
 var pg=G(inn),pb=-34;R(pg,-66,-8,132,9,'#b7c0c8',3,2.2);[-46,0,46].forEach(function(x,i){R(pg,x-4,-(i===1?58:26),8,(i===1?50:18),'#8f98a2',2,1.8);});C(pg,0,-64,10,'#e0b02c',2);EL(pg,-4,-67,3.5,2,'rgba(255,255,255,.7)',0);pg.setAttribute('class','pdrag');
 var mx=0;
 function paint(){pg.setAttribute('transform','translate(0,'+pb.toFixed(1)+')');var c=mx;tm.forEach(function(t){var sy=1-.82*c,sx=1+.3*c,y=t.y+(VH-4-t.y)*c*.55;t.g.setAttribute('transform',tr(t.x,y,sx,sy));t.g.setAttribute('opacity',(1-clamp((c-.45)*2.2,0,1)).toFixed(2));});var h=3+46*c;pulp.setAttribute('y',VH-h-1);pulp.setAttribute('height',h);}
 var m=X.meter(api.ctl,'⚙️ Độ nghiền');m.set(0,'0%');
 if(api.quiet){mx=1;pb=-34;paint();m.set(1,'100%');return;}
 var nt=X.note(api.ctl,'👈 Nắm cái núm vàng và kéo xuống: tấm ép đè cà chua nát ra.');paint();var h=U.hint(svg,VX+24,VY-86);var spl=X.sprites(svg),done=false;
 var dr=drag(svg,pg,{enabled:function(){return !done;},start:function(){h.style.display='none';},move:function(x,y,dx,dy){var old=pb;pb=clamp(pb+dy,-34,58);var c=clamp((pb-20)/36,0,1);if(c>mx)mx=c;paint();m.set(mx,Math.round(mx*100)+'%');
  if(dy>1.2&&pb>16&&pb<58){for(var i=0;i<2;i++){var s=(Math.random()<.5?-1:1),x0=VX+s*(56+Math.random()*10),y0=VY+pb-2;var d=E('ellipse',{cx:x0,cy:y0,rx:2,ry:3,fill:SAUCE,stroke:INK,'stroke-width':.8},svg);spl.add(d,{x:x0,y:y0,vx:s*(30+Math.random()*30),vy:-90-Math.random()*50,life:1});}}
  if(mx>=.97&&pb>=54&&!done){done=true;dr.off();api.msg('Cà chua đã nát thành hỗn hợp sệt!','ok');nt.innerHTML='✅ Đã thành pulp (hỗn hợp nghiền).';later(800,api.finish);}}});api.track(function(){dr.off();});
 api.track(loop(function(dt){spl.step(dt,function(s,dt){s.vy+=520*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.life-=dt;s.el.setAttribute('cx',s.x);s.el.setAttribute('cy',s.y);return s.life>0&&s.y<VY+VH+6;});}));
};

/* ===== 7. THÊM ĐƯỜNG, GIẤM, MUỐI ===== */
S[6].act=function(api){var svg=api.svg;U.defs(svg);U.bg(svg,'#f5efe1');pill(svg,6,74,'🧂 ADD');
 R(svg,0,204,360,36,'url(#ktFloor)',0,0);L(svg,0,204,360,204,INK,2);
 var PX=180,PY=122,PW=120,PH=82;R(svg,PX-PW/2-12,PY+14,12,8,'#555b61',2,1.8);R(svg,PX+PW/2,PY+14,12,8,'#555b61',2,1.8);
 var v=U.vessel(svg,PX,PY,PW,PH,{back:'#8f98a2',rim:'#c9d0d7',r:8});var sauce=R(v.inner,-PW/2+3,30,PW-6,PH-32,SAUCE,0,0);var sur=EL(v.inner,0,30,PW/2-4,4.5,'#f26b5c',0);
 T(svg,PX,226,'mixture of tomatoes',11,'middle','pl');
 var SURF=PY+30,defs=[
  {n:'sugar',hx:48,hy:58,dir:1,rate:28,col:'#ffffff',off:[19,4],lab:'sugar'},
  {n:'vinegar',hx:48,hy:142,dir:1,rate:22,col:'#c98a2b',off:[18,5],lab:'vinegar'},
  {n:'salt',hx:312,hy:100,dir:-1,rate:34,col:'#f4f7fa',off:[-19,5],lab:'salt'}];
 defs.forEach(function(d){d.x=d.hx;d.y=d.hy;d.tilt=0;d.p=0;d.done=false;d.g=G(svg);d.g.setAttribute('class','pdrag');d.bd=G(d.g);
  if(d.n==='sugar'){R(d.bd,-15,-12,30,28,'rgba(255,255,255,.75)',6,2);R(d.bd,-13,2,26,13,'#ffffff',4,0);for(var i=0;i<6;i++)R(d.bd,-10+i*4,4+(i%2)*4,2.6,2.6,'#e6edf3',.6,0);R(d.bd,-16,-21,32,10,'#e8a21a',3,2);}
  else if(d.n==='vinegar'){U.bottle(d.bd,0,19,.6,{tint:'#b8741a',label:false,fill:.85,cap:false});R(d.bd,-6,-19,12,5,'#2b2b2b',2,1.4);}
  else{PA(d.bd,'M-10,15 L-12,-6 Q-12,-14 0,-14 Q12,-14 12,-6 L10,15Z','#f4f7fa',2);R(d.bd,-9,-22,18,9,'#9aa5b1',3,2);[[-4,-18],[0,-19],[4,-18]].forEach(function(p){C(d.bd,p[0],p[1],1.1,'#2b2b2b',0);});R(d.bd,-11,0,22,7,'#3b82c4',2,1.4);}
  d.lb=T(svg,d.hx,d.hy+(d.n==='vinegar'?32:30),d.lab,11,'middle','pl');d.ck=T(svg,d.hx,d.hy+54,'✔',20,'middle','pl');d.ck.style.display='none';});
 function put(d){d.g.setAttribute('transform','translate('+d.x.toFixed(1)+','+d.y.toFixed(1)+')');d.bd.setAttribute('transform','rotate('+d.tilt.toFixed(1)+')');}
 var m=X.meter(api.ctl,'🧂 Đã thêm');m.set(0,'0/3');
 if(api.quiet){sauce.setAttribute('fill',mixc(SAUCE,'#c43a2f',1));defs.forEach(function(d){put(d);d.g.setAttribute('opacity',.5);d.ck.style.display='';});m.set(1,'3/3');return;}
 var nt=X.note(api.ctl,'👈 Kéo từng lọ tới phía trên nồi. Lọ tự nghiêng và đổ vào hỗn hợp.');
 defs.forEach(put);var hn=U.hint(svg,defs[0].hx+16,defs[0].hy+12);var spr=X.sprites(svg),fin=0,acc=0,rip=0;
 defs.forEach(function(d){d.dr=drag(svg,d.g,{enabled:function(){return !d.done;},start:function(){hn.style.display='none';},move:function(x,y){d.x=clamp(x,24,336);d.y=clamp(y,26,150);put(d);},
  end:function(){if(!d.over()){var x0=d.x,y0=d.y;api.track(tween(450,function(k,t){d.x=lerp(x0,d.hx,t);d.y=lerp(y0,d.hy,t);put(d);}));}}});api.track(function(){d.dr.off();});
  d.over=function(){var sx=d.x+d.off[0];return sx>134&&sx<226&&d.y<116&&!d.done;};});
 api.track(loop(function(dt,t){
  defs.forEach(function(d){var want=d.over()?100*d.dir:0;d.tilt+=(want-d.tilt)*Math.min(1,dt*6);put(d);
   if(d.over()&&Math.abs(d.tilt)>62){d.p=Math.min(1,d.p+dt*.62);acc+=dt*d.rate;while(acc>=1){acc-=1;var x=d.x+d.off[0]+Math.random()*2,y=d.y+d.off[1];var el;
     if(d.n==='sugar'){el=E('rect',{x:x,y:y,width:2.8,height:2.8,fill:'#fff',stroke:'#9aa5b1','stroke-width':.6},svg);}
     else if(d.n==='vinegar'){el=E('ellipse',{cx:x,cy:y,rx:2,ry:3.4,fill:'#c98a2b',stroke:'#7a4e1f','stroke-width':.6},svg);}
     else{el=E('circle',{cx:x,cy:y,r:1.3,fill:'#fff',stroke:'#9aa5b1','stroke-width':.5},svg);}
     spr.add(el,{x:x,y:y,vx:d.dir*(6+Math.random()*10)*(d.n==='salt'?1.5:1)+(Math.random()-.5)*6,vy:20+Math.random()*20,kind:d.n});}}
   if(d.p>=1&&!d.done){d.done=true;fin++;m.set(fin/3,fin+'/3');d.ck.style.display='';api.msg(d.lab+' ✔ đã thêm xong','ok');sauce.setAttribute('fill',mixc(SAUCE,'#c43a2f',fin/3));
    var x0=d.x,y0=d.y;api.track(tween(550,function(k,tt){d.x=lerp(x0,d.hx,tt);d.y=lerp(y0,d.hy,tt);d.tilt=lerp(d.tilt,0,tt);d.g.setAttribute('opacity',1-.5*tt);put(d);}));
    if(fin===3){nt.innerHTML='✅ Đã thêm đủ đường, giấm và muối.';later(1100,api.finish);}}});
  spr.step(dt,function(s,dt){s.vy+=420*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.el.setAttribute(s.kind==='sugar'?'x':'cx',s.x);s.el.setAttribute(s.kind==='sugar'?'y':'cy',s.y);if(s.y>=SURF-2&&s.x>PX-PW/2&&s.x<PX+PW/2){rip=Math.min(1,rip+.12);return false;}return s.y<220;});
  rip=Math.max(0,rip-dt*1.6);sur.setAttribute('ry',(4.5+rip*2.2+Math.sin(t*9)*rip).toFixed(2));}));
};

/* ===== 8. ĐUN SÔI ===== */
S[7].act=function(api){var svg=api.svg;U.defs(svg);U.bg(svg,'#f1ece2');pill(svg,6,70,'🔥 BOIL');
 R(svg,0,206,360,34,'#c9b79a',0,0);L(svg,0,206,360,206,INK,2);
 var SX=64,SW=170;R(svg,SX,178,SW,32,'#4d5760',4,2.4);R(svg,SX+8,172,SW-16,8,'#2f363c',3,2);
 var knob=G(svg,{transform:'translate('+(SX+SW-24)+',194)'});C(knob,0,0,11,'#cfd5db',2.2);L(knob,0,0,0,-9,INK,3);T(svg,SX+SW-24,224,'fire',11,'middle','pl');
 var PX=SX+SW/2,PY=72,PW=112,PH=82;R(svg,PX+PW/2,PY+12,26,7,'#2b2b2b',3,1.8);
 var v=U.vessel(svg,PX,PY,PW,PH,{back:'#8f98a2',rim:'#c9d0d7',r:8});var sauce=R(v.inner,-PW/2+3,22,PW-6,PH-24,'#c43a2f',0,0);var sur=EL(v.inner,0,22,PW/2-4,4.5,'#e25a4c',0);
 var fl=G(svg,{transform:'translate('+PX+',172)'});var fls=[];[-34,-17,0,17,34].forEach(function(x){var f=G(fl,{transform:'translate('+x+',0)'});PA(f,'M0,0 Q-8,-10 -2,-22 Q0,-14 4,-12 Q8,-6 0,0Z','#ffb21a',1.6);PA(f,'M0,0 Q-4,-6 -1,-12 Q3,-6 0,0Z','#fff1a0',0);fls.push(f);});
 /* nhiệt kế */
 var TX=300;R(svg,TX-8,44,16,122,'#ffffff',8,2.4);var hg=R(svg,TX-3.5,100,7,60,'#e53935',2,0);C(svg,TX,174,13,'#e53935',2.4);
 L(svg,TX-14,62,TX+14,62,'#2f9e5b',2.4);T(svg,TX-22,66,'100°',10,'end','pl');L(svg,TX-12,112,TX+12,112,INK,1.6);T(svg,TX-22,116,'50°',10,'end','pl');
 var tt=T(svg,TX,204,'20°C',14,'middle','pl');
 var tmp=20,fire=0,hold=0,done=false;
 var m=X.meter(api.ctl,'🔥 Giữ sôi');m.set(0,'0%');
 var bub=X.sprites(v.inner),ste=X.sprites(svg),acc=0,acs=0;
 function paintKnob(){knob.setAttribute('transform','translate('+(SX+SW-24)+',194) rotate('+(fire*2.6-130).toFixed(0)+')');}
 function paint(t){fls.forEach(function(f,i){var s=fire/100;f.setAttribute('transform','translate('+[-34,-17,0,17,34][i]+',0) scale('+(.3+s*1.15).toFixed(2)+','+(s<.02?0:(.35+s*1.25+Math.sin(t*14+i*2)*.1*s)).toFixed(2)+')');});
  hg.setAttribute('y',162-tmp);hg.setAttribute('height',tmp);tt.textContent=Math.round(tmp)+'°C';tt.style.fill=tmp>=98?'#c2410c':'#2b2118';
  sauce.setAttribute('fill',mixc('#c43a2f','#d8473a',clamp((tmp-20)/80,0,1)));}
 if(api.quiet){fire=90;tmp=100;paintKnob();paint(0);m.set(1,'100%');for(var q=0;q<7;q++){C(v.inner,-40+q*13,20+(q%3)*4,3+(q%2)*2,'rgba(255,255,255,.55)',1);}return;}
 var nt=X.note(api.ctl,'👈 Kéo thanh trượt để tăng lửa. Nhiệt độ lên chậm (như thật), đủ 100°C thì sốt sôi.');paintKnob();paint(0);
 var sl=X.slider(api.ctl,{min:0,max:100,val:0,label:'Lửa',fmt:function(v){return v+'%';},input:function(v){fire=v;paintKnob();}});
 api.track(loop(function(dt,t){var target=20+fire*.95;tmp+=(target-tmp)*Math.min(1,dt*.55);tmp=Math.min(100,tmp);paint(t);
  var boil=tmp>=70?clamp((tmp-70)/30,0,1):0;acc+=dt*boil*14;while(acc>=1){acc-=1;var x=(Math.random()-.5)*(PW-26),r=2.4+Math.random()*3;var c=E('circle',{cx:x,cy:56,r:r,fill:'rgba(255,255,255,.55)',stroke:'#fff','stroke-width':1},v.inner);bub.add(c,{x:x,y:56,r:r,life:.9+Math.random()*.5,age:0});}
  bub.step(dt,function(s,dt){s.age+=dt;s.y-=dt*(28+boil*24);s.el.setAttribute('cy',s.y);s.el.setAttribute('r',s.r*(1+s.age*.5));s.el.setAttribute('opacity',Math.max(0,1-s.age/s.life));return s.y>24&&s.age<s.life;});
  sur.setAttribute('ry',(4.5+boil*1.6*Math.abs(Math.sin(t*10))).toFixed(2));
  var steam=tmp>45?clamp((tmp-45)/55,0,1):0;acs+=dt*steam*9;while(acs>=1){acs-=1;var x2=PX+(Math.random()-.5)*(PW-30);var c2=C(svg,x2,PY-6,4,'rgba(120,130,140,.35)',0);ste.add(c2,{x:x2,y:PY-6,r:4,vx:(Math.random()-.5)*8,life:1.5,age:0});}
  ste.step(dt,function(s,dt){s.age+=dt;s.y-=dt*30;s.x+=s.vx*dt;s.r+=dt*7;s.el.setAttribute('cx',s.x);s.el.setAttribute('cy',s.y);s.el.setAttribute('r',s.r);s.el.setAttribute('opacity',Math.max(0,.55*(1-s.age/s.life)));return s.age<s.life;});
  if(!done){if(tmp>=98.5){hold+=dt;}else hold=Math.max(0,hold-dt*.8);m.set(hold/2.4,Math.round(Math.min(1,hold/2.4)*100)+'%');
   if(hold>=2.4){done=true;sl.lock(true);api.msg('Sốt đang sôi sùng sục! 🫧','ok');nt.innerHTML='✅ Đã đun sôi.';later(900,api.finish);}}}));
};

/* ===== 9. ĐỂ YÊN 2 GIỜ ===== */
S[8].act=function(api){var svg=api.svg;U.defs(svg);U.bg(svg,'#eef3f7');pill(svg,6,90,'⏳ LEAVE 2H');
 R(svg,0,206,360,34,'url(#ktMetal)',0,0);L(svg,0,206,360,206,INK,2);
 var PX=100,PY=110,PW=116,PH=90;var lid=G(svg,{transform:'translate(214,194)'});EL(lid,0,2,34,7,'#aeb7c0',2);EL(lid,0,-3,30,6,'#c9d0d7',2);R(lid,-5,-14,10,9,'#2b2b2b',3,1.6);
 R(svg,PX+PW/2,PY+14,26,7,'#2b2b2b',3,1.8);
 var v=U.vessel(svg,PX,PY,PW,PH,{back:'#8f98a2',rim:'#c9d0d7',r:8});var sauce=R(v.inner,-PW/2+3,22,PW-6,PH-24,'#d8473a',0,0);var sur=EL(v.inner,0,22,PW/2-4,4.5,'#e25a4c',0);T(svg,PX,226,'ketchup',11,'middle','pl');
 /* đồng hồ */
 var CX=272,CY=84,CR=54;var ck=G(svg);C(ck,CX,CY,CR+6,'#d9a65a',2.4);C(ck,CX,CY,CR,'#fffdf6',2.2);
 for(var i=0;i<12;i++){var a=i*Math.PI/6;L(ck,CX+Math.sin(a)*(CR-3),CY-Math.cos(a)*(CR-3),CX+Math.sin(a)*(CR-(i%3?8:12)),CY-Math.cos(a)*(CR-(i%3?8:12)),INK,i%3?1.4:2.4);}
 [12,3,6,9].forEach(function(n,i){var a=i*Math.PI/2;T(ck,CX+Math.sin(a)*(CR-20),CY-Math.cos(a)*(CR-20)+4,n,11,'middle','pl');});
 var hh=L(svg,CX,CY,CX,CY-26,INK,5),mh=G(svg);mh.setAttribute('class','pdrag');var mline=L(mh,0,0,0,-44,'#c2410c',3.4);var mk=C(mh,0,-44,10,'#ffb21a',2.2);C(svg,CX,CY,4.5,INK,0);
 var tt=T(svg,CX,CY+80,'0 h',16,'middle','phud'),temp=T(svg,PX,PY-26,'100°C',13,'middle','pl');
 var ste=X.sprites(svg),acs=0,tot=0,prev=null,done=false,mark1=false;
 function paint(){var pr=clamp(tot/720,0,1);mh.setAttribute('transform','translate('+CX+','+CY+') rotate('+(tot%360).toFixed(1)+')');hh.setAttribute('transform','rotate('+(tot/12).toFixed(1)+' '+CX+' '+CY+')');
  var hrs=tot/360;tt.textContent=(hrs<.05?'0':hrs.toFixed(1).replace('.0',''))+' h';temp.textContent=Math.round(100-40*pr)+'°C';sauce.setAttribute('fill',mixc('#d8473a','#b83a2e',pr));sauce.setAttribute('y',22+6*pr);sauce.setAttribute('height',PH-24-6*pr);sur.setAttribute('cy',22+6*pr);}
 var m=X.meter(api.ctl,'⏳ Thời gian');m.set(0,'0 h');
 if(api.quiet){tot=720;paint();m.set(1,'2 h');return;}
 var nt=X.note(api.ctl,'👈 Nắm cái núm vàng ở đầu kim phút và xoay theo chiều kim đồng hồ, đủ 2 vòng = 2 giờ.');paint();var hn=U.hint(svg,CX+10,CY-62);
 function ang(x,y){return Math.atan2(x-CX,-(y-CY))*57.2958;}
 var dr=drag(svg,mh,{enabled:function(){return !done;},start:function(x,y){prev=ang(x,y);hn.style.display='none';},move:function(x,y){var a=ang(x,y),d=a-prev;if(d>180)d-=360;if(d<-180)d+=360;prev=a;if(d>0)tot=Math.min(720,tot+d);paint();var pr=tot/720;m.set(pr,(tot/360).toFixed(1)+' h');
  if(tot>=360&&!mark1){mark1=true;api.msg('Đã 1 giờ — sốt đang nguội dần.','ok');}
  if(tot>=720&&!done){done=true;dr.off();api.msg('Đã đủ 2 giờ!','ok');nt.innerHTML='✅ Sốt đã nguội và đặc lại.';later(900,api.finish);}}});api.track(function(){dr.off();});
 api.track(loop(function(dt,t){var pr=clamp(tot/720,0,1);acs+=dt*(1-pr)*7;while(acs>=1){acs-=1;var x2=PX+(Math.random()-.5)*(PW-30);var c2=C(svg,x2,PY-6,4,'rgba(120,130,140,.35)',0);ste.add(c2,{x:x2,y:PY-6,r:4,vx:(Math.random()-.5)*8,life:1.6,age:0});}
  ste.step(dt,function(s,dt){s.age+=dt;s.y-=dt*28;s.x+=s.vx*dt;s.r+=dt*6;s.el.setAttribute('cx',s.x);s.el.setAttribute('cy',s.y);s.el.setAttribute('r',s.r);s.el.setAttribute('opacity',Math.max(0,.5*(1-s.age/s.life)));return s.age<s.life;});}));
};

/* ===== 10. RÓT VÀO CHAI ===== */
S[9].act=function(api){var svg=api.svg;U.defs(svg);U.bg(svg,'#f5efe1');pill(svg,6,84,'🍾 POUR');
 R(svg,0,198,360,42,'url(#ktFloor)',0,0);L(svg,0,198,360,198,INK,2);
 var BX=252,BY=196,BS=1.5,MOUTH=BY-56*BS;
 var bt=U.bottle(svg,BX,BY,BS,{cap:false,label:false,fill:0});T(svg,BX,224,'bottle',11,'middle','pl');
 var mark=T(svg,BX,MOUTH-18,'▼',16,'middle','pl');mark.setAttribute('class','ppulse');
 /* nồi */
 var HX=74,HY=84;var pot=G(svg);pot.setAttribute('class','pdrag');var pb=G(pot);R(pb,-32,-22,64,46,'url(#ktMetal)',6,2.4);R(pb,-46,-14,16,7,'#2b2b2b',3,1.8);EL(pb,0,-22,32,6,'#c9d0d7',2.2);EL(pb,0,-21,27,4,SAUCE,0);
 var px=HX,py=HY,tilt=0,fill=0,done=false,rate=.4;
 function put(){pot.setAttribute('transform','translate('+px.toFixed(1)+','+py.toFixed(1)+')');pb.setAttribute('transform','rotate('+tilt.toFixed(1)+')');}
 var m=X.meter(api.ctl,'🍾 Chai đầy');m.set(0,'0%');
 var stream=E('line',{x1:0,y1:0,x2:0,y2:0,stroke:'#d32f2f','stroke-width':5,'stroke-linecap':'round'},svg);stream.setAttribute('opacity',0);
 if(api.quiet){bt.fill(1);bt.g.appendChild(E('g',{}));var cp=G(bt.g);R(cp,-7.5,-64,15,9,'#fafafa',3,1.8);px=HX;py=HY;put();pot.setAttribute('opacity',.5);m.set(1,'100%');return;}
 var nt=X.note(api.ctl,'👈 Kéo nồi tới phía trên miệng chai (mũi tên ▼). Nồi tự nghiêng và rót.');put();var hn=U.hint(svg,HX+10,HY+30);var spr=X.sprites(svg),acc=0;
 var dr=drag(svg,pot,{enabled:function(){return !done;},start:function(){hn.style.display='none';},move:function(x,y){px=clamp(x,30,330);py=clamp(y,40,150);put();}});api.track(function(){dr.off();});
 function aligned(){var sx=px+17;return Math.abs(sx-BX)<13&&py<MOUTH-30&&!done;}
 api.track(loop(function(dt){var want=aligned()?100:(Math.abs(px+17-BX)<46&&py<MOUTH-26?36:0);tilt+=(want-tilt)*Math.min(1,dt*5);put();
  var pouring=aligned()&&tilt>74;
  if(pouring){fill=Math.min(1,fill+dt*rate);bt.fill(fill);m.set(fill,Math.round(fill*100)+'%');var sx=px+17-Math.sin(0)*0,sy=py+33,surf=BY-56*BS*fill-2;stream.setAttribute('x1',sx);stream.setAttribute('y1',sy);stream.setAttribute('x2',BX);stream.setAttribute('y2',Math.max(sy+6,surf));stream.setAttribute('opacity',1);
   acc+=dt*18;while(acc>=1){acc-=1;var d=E('ellipse',{cx:BX+(Math.random()-.5)*6,cy:surf,rx:2,ry:2,fill:'#f26b5c'},svg);spr.add(d,{x:BX+(Math.random()-.5)*6,y:surf,vx:(Math.random()-.5)*50,vy:-60-Math.random()*50,life:.45});}
   if(fill>=1&&!done){done=true;stream.setAttribute('opacity',0);api.msg('Chai đã đầy sốt!','ok');nt.innerHTML='✅ Rót đầy chai. Nồi trở về chỗ cũ.';var x0=px,y0=py;api.track(tween(700,function(k,t){px=lerp(x0,HX,t);py=lerp(y0,HY,t);tilt=lerp(tilt,0,t);put();}));
    var cp=G(bt.g);cp.setAttribute('transform','translate(0,-30)');R(cp,-7.5,-64,15,9,'#fafafa',3,1.8);api.track(tween(500,function(k,t){cp.setAttribute('transform','translate(0,'+(-30*(1-t)).toFixed(1)+')');}));later(1200,api.finish);}}
  else stream.setAttribute('opacity',0);
  spr.step(dt,function(s,dt){s.vy+=380*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.life-=dt;s.el.setAttribute('cx',s.x);s.el.setAttribute('cy',s.y);return s.life>0;});}));
};
})();
