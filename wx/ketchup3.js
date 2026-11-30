/* Bài 5 · Sốt cà chua — giai đoạn 11–15 và bước ghép thứ tự */
(function(){
var X=window.PHYS,KT=window.WX_KETCHUP,U=window.KTU;if(!X||!KT||!U)return;
var E=X.E,G=X.G,R=X.R,C=X.C,EL=X.EL,P=X.P,PA=X.PA,L=X.L,T=X.T,pill=X.pill,clamp=X.clamp,lerp=X.lerp,tween=X.tween,loop=X.loop,later=X.later,drag=X.drag,INK=X.INK,mixc=X.mixc;
var S=KT.steps,SAUCE='#e0463a';
function belt(svg,x,y,w){R(svg,x,y,w,14,'url(#ktBelt)',5,2.4);var st=[];for(var i=0;i<12;i++)st.push(R(svg,x+4+i*28,y+5,12,4,'#8d98a3',2,0));C(svg,x+6,y+7,8,'#9aa5b0',2);C(svg,x+w-6,y+7,8,'#9aa5b0',2);R(svg,x+10,y+14,6,24,'#4a525a',1,1.6);R(svg,x+w-16,y+14,6,24,'#4a525a',1,1.6);
 return {step:function(t){st.forEach(function(r,i){var px=x+4+((i*28+t*18)%(w-20));r.setAttribute('x',px);});}};}
function pop(api,g,cx,cy,x,y){api.track(tween(380,function(k,t){var s=1+Math.sin(t*Math.PI)*.35;g.setAttribute('transform','translate('+(cx).toFixed(1)+','+(cy).toFixed(1)+') scale('+s.toFixed(3)+') translate('+(-cx).toFixed(1)+','+(-cy).toFixed(1)+')');},null,X.easeOut));}

/* ===== 11. DÁN NHÃN ===== */
S[10].act=function(api){var svg=api.svg;U.defs(svg);U.bg(svg,'#eef3f7');pill(svg,6,78,'🏷️ LABEL');
 R(svg,0,200,360,40,'url(#ktMetal)',0,0);L(svg,0,200,360,200,INK,2);
 var BY=164,bl=belt(svg,24,BY,312);var bx=[84,180,276],bots=bx.map(function(x){var b=U.bottle(svg,x,BY,1.35,{label:true,fill:1});b.lab.setAttribute('display','none');return b;});
 /* cuộn nhãn */
 var rl=G(svg,{transform:'translate(42,48)'});C(rl,0,0,24,'#f7d9a0',2.4);C(rl,0,0,9,'#fff7e6',2);for(var i=0;i<3;i++)C(rl,0,0,13+i*3.6,'none',1);
 R(svg,60,40,50,16,'#fff4dc',2,1.6);T(svg,42,92,'labels',11,'middle','pl');
 var HX=96,HY=48;function sticker(){var g=G(svg);g.setAttribute('class','pdrag');R(g,-17,-13,34,26,'#f59a1a',5,2);E('text',{x:0,y:3,'text-anchor':'middle','font-size':8,'font-weight':900,fill:INK,'font-family':'system-ui,sans-serif'},g,'ketchup');return g;}
 var m=X.meter(api.ctl,'🏷️ Chai đã dán nhãn');m.set(0,'0/3');
 if(api.quiet){bots.forEach(function(b){b.lab.removeAttribute('display');});m.set(1,'3/3');return;}
 var nt=X.note(api.ctl,'👈 Kéo nhãn từ cuộn sang từng chai. Thả đúng lên thân chai thì nhãn sẽ dính.');var dn=0,sx=HX,sy=HY,cur=null;var hn=U.hint(svg,HX+10,HY+22);
 function spawn(){var g=sticker();cur={g:g,x:HX,y:HY,hx:HX,hy:HY,on:true};g.setAttribute('transform','translate('+HX+','+HY+')');g.setAttribute('opacity',0);api.track(tween(300,function(k,t){g.setAttribute('opacity',t);}));
  var dr=drag(svg,g,{enabled:function(){return cur&&cur.g===g&&cur.on;},start:function(){hn.style.display='none';},move:function(x,y){cur.x=clamp(x,20,340);cur.y=clamp(y,24,190);g.setAttribute('transform','translate('+cur.x.toFixed(1)+','+cur.y.toFixed(1)+')');},
   end:function(){var hit=-1;bots.forEach(function(b,i){if(!b.done&&Math.abs(cur.x-bx[i])<34&&cur.y>BY-80&&cur.y<BY)hit=i;});
    if(hit<0){var x0=cur.x,y0=cur.y;cur.on=false;api.track(tween(450,function(k,t){cur.x=lerp(x0,cur.hx,t);cur.y=lerp(y0,cur.hy,t)+Math.sin(t*Math.PI*3)*4;g.setAttribute('transform','translate('+cur.x.toFixed(1)+','+cur.y.toFixed(1)+')');},function(){cur.on=true;},X.easeOut));api.msg('Thả nhãn lên thân chai nhé.','no');return;}
    var b=bots[hit];b.done=true;cur.on=false;dr.off();g.parentNode.removeChild(g);b.lab.removeAttribute('display');pop(api,b.lab,0,-22);b.g.setAttribute('transform','translate('+bx[hit]+','+BY+') scale(1.35)');
    api.track(tween(380,function(k,t){var s=1.35*(1+Math.sin(t*Math.PI)*.07);b.g.setAttribute('transform','translate('+bx[hit]+','+BY+') scale('+s.toFixed(3)+')');}));
    dn++;m.set(dn/3,dn+'/3');api.msg(dn<3?'Dính rồi! Còn '+(3-dn)+' chai.':'Dán xong cả 3 chai!','ok');if(dn<3)later(350,spawn);else later(800,api.finish);}});api.track(function(){dr.off();});}
 spawn();
 api.track(loop(function(dt,t){bl.step(t);rl.setAttribute('transform','translate(42,48) rotate('+(t*8)+')');}));
};

/* ===== 12. KIỂM TRA CHẤT LƯỢNG ===== */
S[11].act=function(api){var svg=api.svg;U.defs(svg);U.bg(svg,'#eef3f7');pill(svg,6,108,'✅ QUALITY CONTROL');
 R(svg,0,200,360,40,'url(#ktMetal)',0,0);L(svg,0,200,360,200,INK,2);
 var BY=148,bl=belt(svg,20,BY,320);var xs=[52,116,180,244,308],spec=[{},{fill:.42},{},{cap:false},{}];
 var bots=xs.map(function(x,i){var o=spec[i];var b=U.bottle(svg,x,BY,.95,{label:true,fill:o.fill==null?1:o.fill,cap:o.cap});b.bad=!!(o.fill!=null||o.cap===false);b.x=x;b.y=BY;b.dwell=0;b.res=0;b.out=false;return b;});
 var bin=G(svg,{transform:'translate(180,196)'});R(bin,-52,0,104,36,'#6c757d',5,2.2);R(bin,-56,-6,112,9,'#8e99a3',3,2);T(bin,0,28,'reject',11,'middle','pl');
 var badges=xs.map(function(x){var t=T(svg,x,60,'',20,'middle','pl');return t;});
 var m=X.meter(api.ctl,'✅ Đã kiểm tra');m.set(0,'0/5');
 function markAll(){bots.forEach(function(b,i){badges[i].textContent=b.bad?'✘':'✔';badges[i].style.fill=b.bad?'#c0392b':'#1f8a43';});}
 if(api.quiet){markAll();bots.forEach(function(b,i){if(b.bad){b.g.setAttribute('display','none');badges[i].textContent='';}});m.set(1,'5/5');return;}
 var nt=X.note(api.ctl,'👈 Kéo kính lúp qua từng chai. Chai báo ✘ thì kéo xuống thùng "reject".');
 var lens=G(svg);lens.setAttribute('class','pdrag');C(lens,0,0,18,'rgba(190,230,255,.45)',3);L(lens,13,13,26,26,'#7a4e1f',5);var lx=180,ly=88;lens.setAttribute('transform','translate('+lx+','+ly+')');var hn=U.hint(svg,lx+16,ly+26);
 var scanned=0,removed=0,nbad=bots.filter(function(b){return b.bad;}).length;
 var dr=drag(svg,lens,{enabled:function(){return true;},start:function(){hn.style.display='none';},move:function(x,y){lx=clamp(x,20,340);ly=clamp(y,60,140);lens.setAttribute('transform','translate('+lx.toFixed(1)+','+ly.toFixed(1)+')');}});api.track(function(){dr.off();});
 bots.forEach(function(b,i){var d=drag(svg,b.g,{enabled:function(){return b.res===2&&!b.out;},start:function(){},move:function(x,y){b.x=clamp(x,20,340);b.y=clamp(y,60,230);b.g.setAttribute('transform','translate('+b.x.toFixed(1)+','+b.y.toFixed(1)+') scale(.95)');},
  end:function(){if(Math.abs(b.x-180)<60&&b.y>150){b.out=true;badges[i].textContent='';U.drop(api,function(a,c){b.g.setAttribute('transform','translate('+a.toFixed(1)+','+c.toFixed(1)+') scale(.95)');},b.x,b.y,180+(removed*14-10),224,function(){removed++;api.msg('Đã loại chai lỗi.','ok');b.g.setAttribute('opacity',.45);chk();});}
   else{var x0=b.x,y0=b.y;U.back(api,function(a,c){b.x=a;b.y=c;b.g.setAttribute('transform','translate('+a.toFixed(1)+','+c.toFixed(1)+') scale(.95)');},x0,y0,xs[i],BY);}}});api.track(function(){d.off();});});
 function chk(){m.set(scanned/5,scanned+'/5');if(scanned===5&&removed===nbad){nt.innerHTML='✅ Chai lỗi đã bị loại, chai tốt đi tiếp.';later(900,api.finish);}}
 api.track(loop(function(dt,t){bl.step(t);bots.forEach(function(b,i){if(b.res===0&&Math.abs(lx-b.x)<22&&Math.abs(ly-(BY-34))<42){b.dwell+=dt;b.g.setAttribute('transform','translate('+(b.x+Math.sin(t*50)*.8).toFixed(1)+','+b.y+') scale(.95)');
   if(b.dwell>.5){b.res=b.bad?2:1;scanned++;badges[i].textContent=b.bad?'✘':'✔';badges[i].style.fill=b.bad?'#c0392b':'#1f8a43';api.msg(b.bad?'Phát hiện lỗi! '+(b.g.querySelector('rect')?'':'')+'Kéo chai này xuống thùng reject.':'Chai này đạt ✔','ok');if(b.bad)nt.innerHTML='👇 Chai báo ✘: kéo xuống thùng "reject".';b.g.setAttribute('transform','translate('+b.x+','+b.y+') scale(.95)');chk();}}
  else if(b.res===0){b.dwell=Math.max(0,b.dwell-dt);}});}));
};

/* ===== 13. ĐÓNG THÙNG ===== */
S[12].act=function(api){var svg=api.svg;U.defs(svg);U.bg(svg,'#f5efe1');pill(svg,6,70,'📦 PACK');
 R(svg,0,206,360,34,'url(#ktFloor)',0,0);L(svg,0,206,360,206,INK,2);
 R(svg,28,100,304,8,'#9a6a2e',3,2);R(svg,40,108,6,30,'#7a4e1f',1,1.4);R(svg,314,108,6,30,'#7a4e1f',1,1.4);
 var BXc=180;PA(svg,'M96,184 L106,160 L254,160 L264,184Z','#a9763a',2);
 var slots=[[-65,201],[-39,201],[-13,201],[13,201],[39,201],[65,201]],items=[];
 for(var i=0;i<6;i++){(function(i){var hx=52+i*51,hy=100;var b=U.bottle(svg,hx,hy,.9,{label:true,fill:1});b.hx=hx;b.hy=hy;b.s=.9;b.st='shelf';b.g.setAttribute('class','pdrag');items.push(b);})(i);}
 var front=G(svg);R(front,96,184,168,26,'#d9a65a',3,2.4);for(var k=0;k<6;k++)L(front,104+k*30,188,104+k*30,208,'rgba(120,80,30,.25)',1.4);R(front,96,184,168,6,'#c48f43',2,2);T(front,180,203,'KETCHUP',10,'middle','pl');
 var lid=G(svg);lid.setAttribute('display','none');R(lid,92,166,176,18,'#cf9a4c',3,2.4);R(lid,170,166,20,18,'#efe7d3',2,1.4);
 var m=X.meter(api.ctl,'📦 Chai trong thùng');m.set(0,'0/6');
 function sp(b,n){return [BXc+slots[n][0],slots[n][1]];}
 function setB(b,x,y,s){b.g.setAttribute('transform','translate('+x.toFixed(1)+','+y.toFixed(1)+') scale('+(s||b.s)+')');}
 if(api.quiet){items.forEach(function(b,i){var p=sp(b,i);b.s=.85;setB(b,p[0],p[1],.85);svg.insertBefore(b.g,front);});lid.removeAttribute('display');lid.setAttribute('transform','translate(0,0)');return;}
 var nt=X.note(api.ctl,'👈 Kéo từng chai thả vào thùng giấy. Chai rơi xuống và đứng thẳng trong thùng.');var inB=0,dn=0;var hn=U.hint(svg,items[0].hx+16,items[0].hy-22);
 items.forEach(function(b){var dr=drag(svg,b.g,{enabled:function(){return b.st==='shelf'||b.st==='drag';},start:function(){b.st='drag';hn.style.display='none';b.x=b.hx;b.y=b.hy;},
  move:function(x,y){b.x=clamp(x,20,340);b.y=clamp(y,40,170);b.hxm=1;setB(b,b.x,b.y+30);},
  end:function(){if(Math.abs(b.x-BXc)<72&&b.y>96){b.st='fall';var p=sp(b,inB++);var s0=.9;U.drop(api,function(a,c){var k=clamp((c-(b.y+30))/Math.max(1,p[1]-(b.y+30)),0,1);b.s=lerp(.9,.85,k);setB(b,a,c);},b.x,b.y+30,p[0],p[1],function(){b.s=.85;setB(b,p[0],p[1]);svg.insertBefore(b.g,front);b.st='in';dn++;m.set(dn/6,dn+'/6');api.msg(dn<6?'Còn '+(6-dn)+' chai.':'Thùng đã đủ 6 chai!','ok');
     if(dn===6){nt.innerHTML='✅ Đóng nắp thùng.';lid.removeAttribute('display');api.track(tween(700,function(k,t){},null));U.drop(api,function(a,c){lid.setAttribute('transform','translate(0,'+(c-150).toFixed(1)+')');},0,40,0,150,function(){lid.setAttribute('transform','translate(0,0)');later(700,api.finish);});}});}
   else{b.st='fall';U.back(api,function(a,c){b.x=a;b.y=c;setB(b,a,c);},b.x,b.y+30,b.hx,b.hy,function(){b.st='shelf';});api.msg('Thả chai vào phía trên thùng giấy nhé.','no');}}});api.track(function(){dr.off();});});
};

/* ===== 14. GIAO ĐẾN SIÊU THỊ ===== */
S[13].act=function(api){var svg=api.svg;U.defs(svg);U.bg(svg);var sunG=U.sun(svg);pill(svg,6,88,'🏪 DELIVER');
 PA(svg,'M0,150 Q60,112 130,140 Q200,104 280,138 Q330,120 360,134 L360,176 L0,176Z','#b7dd9a',1.8);R(svg,0,172,360,68,'url(#ktGrass)',0,0);R(svg,0,176,360,44,'#5b6670',0,0);L(svg,0,176,360,176,INK,2);L(svg,0,220,360,220,INK,2);
 var dash=[];for(var i=0;i<10;i++)dash.push(R(svg,i*44,196,24,5,'#fff6c7',2,0));
 var sx=300,sm=G(svg,{transform:'translate('+sx+',174)'});R(sm,-50,-66,100,66,'url(#ktWall)',3,2.4);R(sm,-56,-76,112,16,'#ffd54a',3,2.4);T(sm,0,-64,'supermarket',9.5,'middle','pl');PA(sm,'M-50,-52 L50,-52 L56,-44 L-56,-44Z','#e53935',2);R(sm,-30,-40,60,40,'#bfe6ff',2,2);L(sm,0,-40,0,0,INK,2);R(sm,-46,-40,12,18,'#9ccc65',2,1.6);R(sm,34,-40,12,18,'#9ccc65',2,1.6);
 /* xe flatbed */
 var TX0=70,TX1=198,x=TX0,v=0,rot=0;var tg=G(svg);var body=G(tg);R(body,-50,-18,64,10,'#ff8f1f',3,2.2);R(body,-50,-26,5,10,'#ff8f1f',1,1.8);PA(body,'M14,-34 L32,-34 Q38,-34 41,-26 L46,-16 L46,-6 L14,-6Z','#ff8f1f',2.2);PA(body,'M20,-30 L32,-30 Q35,-30 37,-25 L40,-19 L20,-19Z','#bfe6ff',1.6);R(body,43,-14,5,6,'#ffe27a',1.5,1.4);
 var wl=[];[-28,26].forEach(function(wx){var w=G(tg,{transform:'translate('+wx+',-5)'});C(w,0,0,9.5,'#2b2b2b',2);C(w,0,0,4.2,'#cfd5db',1.2);L(w,0,-4,0,4,INK,1.4);L(w,-4,0,4,0,INK,1.4);wl.push(w);});
 function place(bob){tg.setAttribute('transform','translate('+x.toFixed(1)+','+(206+(bob||0)).toFixed(1)+') scale(1.1)');wl.forEach(function(w,i){w.setAttribute('transform','translate('+[-28,26][i]+',-5) rotate('+(rot%360).toFixed(1)+')');});}
 place(0);
 /* thùng hàng */
 var bxs=[],slot=[-38,-17,4];var shelfY=64;R(svg,30,shelfY+14,170,8,'#9a6a2e',3,2);R(svg,40,shelfY+22,6,24,'#7a4e1f',1,1.4);R(svg,186,shelfY+22,6,24,'#7a4e1f',1,1.4);
 for(var k=0;k<3;k++){(function(k){var g=G(svg);g.setAttribute('class','pdrag');R(g,-11,-14,22,16,'#d9a65a',2,2);R(g,-3,-14,6,16,'#efe7d3',0,0);L(g,-11,-9,11,-9,'rgba(120,80,30,.4)',1);var o={g:g,hx:58+k*50,hy:shelfY+8,x:58+k*50,y:shelfY+8,st:'shelf',off:slot[k]};g.setAttribute('transform','translate('+o.x+','+o.y+')');bxs.push(o);})(k);}
 var m=X.meter(api.ctl,'🚚 Quãng đường');m.set(0,'0%');
 if(api.quiet){x=TX1;place(0);bxs.forEach(function(o){o.g.setAttribute('transform','translate('+(x+o.off*1.1)+','+(206-18*1.1-8)+')');});m.set(1,'100%');return;}
 var loaded=0,thr=0,done=false;var nt=X.note(api.ctl,'👈 Bước 1: kéo 3 thùng từ giá xuống xe tải.');var hn=U.hint(svg,bxs[0].hx+14,bxs[0].hy+20);
 var sl=X.slider(api.ctl,{min:0,max:100,val:0,label:'Chân ga (mở khoá sau khi chất đủ hàng)',fmt:function(v){return v+'%';},input:function(v){thr=v;}});sl.lock(true);
 bxs.forEach(function(o){var dr=drag(svg,o.g,{enabled:function(){return o.st==='shelf'||o.st==='drag';},start:function(){o.st='drag';hn.style.display='none';},move:function(xx,yy){o.x=clamp(xx,20,340);o.y=clamp(yy,30,190);o.g.setAttribute('transform','translate('+o.x.toFixed(1)+','+o.y.toFixed(1)+')');},
  end:function(){if(Math.abs(o.x-(x+10))<56&&o.y>110){o.st='fall';var ty=206-18*1.1-8;U.drop(api,function(a,c){o.x=a;o.y=c;o.g.setAttribute('transform','translate('+a.toFixed(1)+','+c.toFixed(1)+')');},o.x,o.y,x+o.off*1.1,ty,function(){o.st='on';loaded++;api.msg(loaded<3?'Còn '+(3-loaded)+' thùng.':'Đã chất đủ hàng!','ok');if(loaded===3){nt.innerHTML='👈 Bước 2: kéo thanh trượt "chân ga" để lái đến siêu thị.';sl.lock(false);}});}
   else{o.st='fall';U.back(api,function(a,c){o.x=a;o.y=c;o.g.setAttribute('transform','translate('+a.toFixed(1)+','+c.toFixed(1)+')');},o.x,o.y,o.hx,o.hy,function(){o.st='shelf';});api.msg('Thả thùng xuống phía trên xe tải nhé.','no');}}});api.track(function(){dr.off();});});
 api.track(loop(function(dt,t){var tgt=thr*1.25;var dist=TX1-x;if(dist<70)tgt=Math.min(tgt,Math.max(0,dist*1.1));v+=(tgt-v)*Math.min(1,dt*1.3);x+=v*dt;if(x>TX1){x=TX1;v=0;}rot+=v*dt*3.2;
  place(Math.sin(t*22)*(v>2?Math.min(1.3,v/60):0));bxs.forEach(function(o){if(o.st==='on')o.g.setAttribute('transform','translate('+(x+o.off*1.1).toFixed(1)+','+(206-18*1.1-8)+')');});
  dash.forEach(function(d,i){d.setAttribute('x',((i*44-(x-TX0)*1.4)%440+440)%440-40);});
  var k=clamp((x-TX0)/(TX1-TX0),0,1);m.set(k,Math.round(k*100)+'%');
  if(!done&&loaded===3&&x>=TX1-2&&v<4){done=true;sl.lock(true);api.msg('Hàng đã đến siêu thị!','ok');nt.innerHTML='✅ Đã giao hàng.';later(800,api.finish);}}));
};

/* ===== 15. ĂN CÙNG HAMBURGER ===== */
S[14].act=function(api){var svg=api.svg;U.defs(svg);U.bg(svg,'#fdf1e3');pill(svg,6,70,'🍔 EAT');
 R(svg,0,196,360,44,'#c98f55',0,0);L(svg,0,196,360,196,INK,2);for(var i=1;i<6;i++)L(svg,0,196+i*8,360,196+i*8,'rgba(90,50,20,.25)',1);
 EL(svg,236,190,104,15,'#ffffff',2.4);EL(svg,236,188,86,10,'#f1efe9',1.2);
 /* khoai tây chiên */
 var fr=G(svg,{transform:'translate(190,186)'});[[-18,-4,-14],[-9,-8,-8],[0,-10,-2],[9,-8,6],[18,-4,12],[-4,-6,4],[5,-5,-6],[13,-3,10]].forEach(function(f){var r=G(fr,{transform:'translate('+f[0]+',0) rotate('+f[2]+')'});R(r,-3,-34+f[1]*.3,6,34,'#ffd24a',1.4,1.6);});
 /* hamburger */
 var hb=G(svg,{transform:'translate(268,186)'});PA(hb,'M-34,-2 Q-34,8 -22,8 L22,8 Q34,8 34,-2Z','#d9953f',2.2);R(hb,-34,-14,68,10,'#7a3f1a',5,2);PA(hb,'M-36,-14 Q-26,-8 -18,-14 Q-8,-8 0,-14 Q8,-8 18,-14 Q26,-8 36,-14 L36,-18 L-36,-18Z','#7bc34a',1.8);C(hb,0,-20,0.01,'none',0);EL(hb,-10,-22,14,5,'#e53935',1.6);
 PA(hb,'M-36,-22 Q-36,-50 0,-50 Q36,-50 36,-22Z','#e3a145',2.2);[[-16,-40],[-4,-44],[10,-40],[18,-32],[-22,-30],[2,-34]].forEach(function(s){EL(hb,s[0],s[1],3,1.6,'#fff1cc',.8);});
 var hbHome={x:268,y:186};
 /* chai */
 var BH=0.95;var bw=G(svg);bw.setAttribute('class','pdrag');var bot=U.bottle(bw,0,0,BH,{label:true,fill:.9});
 var BXh=72,BYh=60,bx=BXh,by=BYh,squeeze=0;
 function putB(){bw.setAttribute('transform','translate('+bx.toFixed(1)+','+by.toFixed(1)+') rotate(172) scale('+(1-.1*squeeze).toFixed(3)+',1)');}
 function landY(x){if(x>230&&x<300)return 142;if(x>172&&x<208)return 150;if(x>152&&x<322)return 182;return 196;}
 var cnt=0,N=11;var m=X.meter(api.ctl,'🍟 Sốt trên đĩa');m.set(0,'0/'+N);
 function splat(x,y,sz){var e=EL(svg,x,y,sz,sz*.5,SAUCE,0);e.setAttribute('stroke',INK);e.setAttribute('stroke-width',.9);return e;}
 if(api.quiet){bw.setAttribute('transform','translate(250,82) rotate(172) scale(.95)');bot.fill(.55);[[196,148],[204,150],[240,140],[252,138],[262,141],[272,140],[284,143],[180,150]].forEach(function(p){splat(p[0],p[1],5);});T(svg,236,118,'Yummy!',16,'middle','phud');m.set(1,N+'/'+N);return;}
 putB();var nt=X.note(api.ctl,'👈 Bước 1: kéo chai sốt (đang úp ngược) tới phía trên đĩa.  Bước 2: NHẤN GIỮ nút "Bóp chai".');var hn=U.hint(svg,BXh+16,BYh+30);
 var dr=drag(svg,bw,{enabled:function(){return cnt<N;},start:function(){hn.style.display='none';},move:function(x,y){bx=clamp(x,40,330);by=clamp(y,36,120);putB();}});api.track(function(){dr.off();});
 var b=X.button(api.ctl,'🫙 Giữ để bóp chai','go');b.style.touchAction='none';var sqz=false;api.track(X.hold(b,function(){sqz=true;},function(){sqz=false;}));
 var spr=X.sprites(svg),acc=0,spl=[];
 api.track(loop(function(dt,t){squeeze+=((sqz&&cnt<N?1:0)-squeeze)*Math.min(1,dt*14);putB();
  if(sqz&&cnt<N){acc+=dt*13;while(acc>=1){acc-=1;var x0=bx+(Math.random()-.5)*3,y0=by+BH*64;var e=EL(svg,x0,y0,3.4,4,SAUCE,0);e.setAttribute('stroke',INK);e.setAttribute('stroke-width',.9);spr.add(e,{x:x0,y:y0,vx:(Math.random()-.5)*14,vy:90+Math.random()*60});}}
  spr.step(dt,function(s,dt){s.vy+=620*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.el.setAttribute('cx',s.x);s.el.setAttribute('cy',s.y);s.el.setAttribute('ry',(4+Math.min(3,s.vy/120)).toFixed(1));var ly=landY(s.x);
   if(s.y>=ly){var food=ly<190;var sp=splat(s.x,ly,food?5.2:6.5);spl.push(sp);if(spl.length>26){var o=spl.shift();if(o.parentNode)o.parentNode.removeChild(o);}if(food){cnt++;m.set(cnt/N,cnt+'/'+N);if(cnt>=N){api.msg('Ngon tuyệt! 🍔🍟','ok');nt.innerHTML='✅ Sốt cà chua ăn cùng hamburger và khoai tây chiên.';sqz=false;T(svg,236,112,'Yummy!',18,'middle','phud');later(1100,api.finish);}}return false;}
   return true;});
  bot.fill(Math.max(.4,.9-cnt*.04));}));
};

/* ===== 16. GHÉP 15 GIAI ĐOẠN ===== */
S[15].act=function(api){var svg=api.svg;U.defs(svg);U.bg(svg,'#f5efe1');
 var NM=['Pick','Sort','Send','Remove','Container','Crush','Add','Boil','Leave','Pour','Label','Check','Pack','Deliver','Eat'],GC=['#ffe9b3','#ffe9b3','#ffe9b3','#d6ecc4','#d6ecc4','#d6ecc4','#ffd2c0','#ffd2c0','#ffd2c0','#c9e3f7','#c9e3f7','#c9e3f7','#c9e3f7','#c9e3f7','#c9e3f7'];
 var cells=[];for(var i=0;i<15;i++){(function(i){var col=i%5,row=Math.floor(i/5);var x=9+col*69,y=14+row*74;var g=G(svg);R(g,x,y,63,66,'#fffdf6',8,2).setAttribute('stroke-dasharray','5 4');var num=T(g,x+31.5,y+43,String(i+1),30,'middle','pl');num.style.fill='#d8cdb4';num.style.stroke='none';cells.push({g:g,x:x,y:y,num:num});})(i);}
 function fill(i,anim){var c=cells[i];c.num.style.display='none';var g=G(svg);R(g,c.x,c.y,63,66,GC[i],8,2.2);T(g,c.x+10,c.y+13,String(i+1),11,'middle','pl');T(g,c.x+31.5,c.y+40,KT.order[i][1],28,'middle','pl');T(g,c.x+31.5,c.y+59,NM[i],9.5,'middle','pl');if(anim)pop(api,g,c.x+31.5,c.y+33);}
 var m=X.meter(api.ctl,'🧩 Đã ghép');m.set(0,'0/15');
 if(api.quiet){for(var q=0;q<15;q++)fill(q,false);m.set(1,'15/15');return;}
 var n=0,N=15,pool=[];for(var j=0;j<N;j++)pool.push(j);pool.sort(function(){return Math.random()-.5;});if(pool.join()===pool.slice().sort(function(a,b){return a-b;}).join())pool.reverse();
 var w=document.createElement('div');w.className='cards';
 pool.forEach(function(id){var b=document.createElement('button');b.type='button';b.className='btn alt';b.textContent=KT.order[id][1]+' '+KT.order[id][0];b.onclick=function(){if(b.disabled)return;
  if(id===n){n++;b.disabled=true;b.classList.add('done');fill(id,true);m.set(n/N,n+'/'+N);api.msg('Đúng! ✔ '+n+'/'+N,'ok');if(n===N)later(1100,api.finish);}
  else{api.msg('Chưa đúng. Giai đoạn tiếp theo (số '+(n+1)+') là gì? Nhớ lại thứ tự: hái → chọn → chở → …','no');b.classList.add('shake');setTimeout(function(){b.classList.remove('shake');},350);}};w.appendChild(b);});
 api.ctl.appendChild(w);
};
})();
