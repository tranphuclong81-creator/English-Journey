/* Bài 10 · Ethanol — giai đoạn 6–9 + bước ghép thứ tự (phần 2). */
(function(){
var X=window.PHYS,PU=window.PLU,EU=window.ETU;if(!X||!PU||!EU)return;
var G=X.G,R=X.R,C=X.C,EL=X.EL,P=X.P,PA=X.PA,L=X.L,T=X.T,pill=X.pill,clamp=X.clamp,lerp=X.lerp,tween=X.tween,loop=X.loop,later=X.later,hold=X.hold,INK=X.INK,U=PU.U,V=EU.V,ET=EU.ET,S=ET.steps;

/* ===== 6. CẮT CHUỖI CELLULOSE THÀNH ĐƯỜNG ===== */
S[5].act=function(api){var svg=api.svg;R(svg,0,0,360,240,'#f6f1ff',0,0);pill(svg,6,74,'🍬 SUGAR');
 T(svg,180,60,'Cellulose = a long chain of sugar',11,'middle','pl');
 var HX=[60,108,156,204,252,300],hy=124,bonds=[],hexes=[];
 for(var i=0;i<5;i++)bonds.push(L(svg,HX[i]+12,hy,HX[i+1]-12,hy,INK,3));
 HX.forEach(function(x){hexes.push(U.at(V.hex(svg,'#e6e2d6'),x,hy));});
 var mt=X.meter(api.ctl,'✂️ Đã cắt');
 function sweet(){hexes.forEach(function(h,i){U.at(h,HX[i]+(i-2.5)*6,hy+(i%2?14:-14));h.firstChild.setAttribute('fill','#fff1a8');});}
 if(api.quiet){bonds.forEach(function(b){b.setAttribute('display','none');});sweet();T(svg,180,196,'sugar',12,'middle','pl');mt.set(1,'5/5');return;}
 var n=0,cutAt=[];api.hint=U.hint(svg,84,160);mt.set(0,'0/5');
 X.note(api.ctl,'👈 <b>Bấm</b> vào từng dấu ✂️ ở mối nối để cắt chuỗi cellulose. Cắt hết 5 mối nối thì chuỗi tách thành đường.');
 bonds.forEach(function(b,i){var mx=(HX[i]+HX[i+1])/2,g=G(svg);g.style.cursor='pointer';C(g,mx,hy+22,11,'#ffffff',1.6);T(g,mx,hy+26,'✂️',11,'middle','pl');C(g,mx,hy+8,16,'rgba(0,0,0,0.001)',0);
  g.addEventListener('click',function(){if(cutAt[i])return;cutAt[i]=1;api.hint.style.display='none';n++;mt.set(n/5,n+'/5');b.setAttribute('display','none');g.setAttribute('display','none');
   [i,i+1].forEach(function(j){var h=hexes[j],d=j===i?-4:4;api.track(tween(220,function(k){U.at(h,HX[j]+d*k,hy);}));});
   api.msg('Cắt được '+n+'/5 mối nối. ✂️','ok');
   if(n===5){api.track(tween(600,function(k){hexes.forEach(function(h,j){U.at(h,lerp(HX[j],HX[j]+(j-2.5)*6,k),lerp(hy,hy+(j%2?14:-14),k));});},function(){sweet();T(svg,180,196,'sugar',12,'middle','pl');}));
    api.msg('Cellulose đã được cắt thành từng phân tử đường! 🍬','ok');later(1300,api.finish);}});});};

/* ===== 7. THÊM VI KHUẨN ===== */
S[6].act=function(api){var svg=api.svg;R(svg,0,0,360,240,'#efe7da',0,0);R(svg,0,210,360,30,'#cfc3ad',0,0);L(svg,0,210,360,210,INK,2.2);pill(svg,6,130,'🦠 MICROBES ADDED');
 var TX=230,TY=80;R(svg,TX-60,TY,120,126,'#dff3f7',10,2.4);var liq=R(svg,TX-54,TY+30,108,90,'#fff6d6',6,0);liq.setAttribute('stroke','none');R(svg,TX-64,TY-6,128,10,'#8b97a2',3,2.2);T(svg,TX,TY-12,'Sugar tank',9,'middle','pl');
 var sug=[];for(var i=0;i<6;i++)sug.push(U.at(V.hex(svg,'#fff1a8'),TX-36+(i%3)*36,TY+58+Math.floor(i/3)*34,.8));
 EL(svg,64,204,52,8,'#ffffff',2);T(svg,64,226,'Microbes',9,'middle','pl');
 var mt=X.meter(api.ctl,'🦠 Vi khuẩn trong bồn');
 if(api.quiet){for(var q=0;q<4;q++)U.at(V.microbe(svg),TX-30+(q%2)*44,TY+50+Math.floor(q/2)*40);sug.forEach(function(h,j){if(j%2)h.setAttribute('display','none');});mt.set(1,'4/4');return;}
 var n=0,inside=[],bubbles=[];api.hint=U.hint(svg,40,160);mt.set(0,'0/4');
 X.note(api.ctl,'👈 Kéo từng con vi khuẩn từ đĩa (bên trái) thả vào <b>bồn đường</b>. Vi khuẩn sẽ ăn đường và lên men.');
 [30,56,82,104].forEach(function(sx,i){var g=V.microbe(svg);
  U.dnd(api,svg,g,sx,196-(i%2)*6,function(x,y){return Math.abs(x-TX)<60&&y>TY-30&&y<TY+120?{}:null;},
   function(){n++;mt.set(n/4,n+'/4');inside.push({g:g,ph:Math.random()*6,bx:TX-30+((n-1)%2)*44,by:TY+50+Math.floor((n-1)/2)*40});
    var h=sug[(n-1)*1+((n-1)>>1)];if(h)api.track(tween(500,function(k){h.setAttribute('opacity',(1-k).toFixed(2));},function(){h.setAttribute('display','none');}));
    api.msg('Đã thêm '+n+'/4 vi khuẩn. 🦠','ok');if(n===4){api.msg('Vi khuẩn đang lên men đường, bọt khí nổi lên! 🫧','ok');later(1300,api.finish);}},
   'Thả vi khuẩn vào trong bồn đường nhé.');});
 api.track(loop(function(dt){inside.forEach(function(m){m.ph+=dt*2;U.at(m.g,m.bx+Math.sin(m.ph)*6,m.by+Math.cos(m.ph*1.3)*4);});
  if(inside.length&&Math.random()<dt*inside.length*2){bubbles.push({el:C(svg,TX-40+Math.random()*80,TY+118,2.5,'#ffffff',1),y:TY+118});}
  bubbles.forEach(function(b){b.y-=dt*40;b.el.setAttribute('cy',b.y.toFixed(1));if(b.y<TY+34){b.dead=true;b.el.remove();}});bubbles=bubbles.filter(function(b){return !b.dead;});}));};

/* ===== 8. TẠO RA ETHANOL ===== */
S[7].act=function(api){var svg=api.svg;R(svg,0,0,360,240,'#efe7da',0,0);R(svg,0,210,360,30,'#cfc3ad',0,0);L(svg,0,210,360,210,INK,2.2);pill(svg,6,96,'⛽ ETHANOL');
 R(svg,30,40,110,100,'#dff3f7',10,2.4);var lq=R(svg,36,70,98,64,'#ffe58a',6,0);lq.setAttribute('stroke','none');T(svg,85,100,'Ethanol',12,'middle','pl');
 PA(svg,'M140,120 L186,120 L186,150',null,7,INK);PA(svg,'M140,120 L186,120 L186,150',null,4,'#c3ccd4');R(svg,176,110,20,10,'#e5484d',2,1.8);
 var stream=L(svg,186,152,186,190,'#ffd34e',4);stream.setAttribute('display','none');
 R(svg,40,206,300,6,'#4a525a',2,1.6);
 var cans=[0,1,2].map(function(i){var g=V.can(svg);U.at(g,186-i*60,206);return g;}),xs=[186,126,66];
 var mt=X.meter(api.ctl,'⛽ Can đã đầy');
 if(api.quiet){cans.forEach(function(c,i){V.fill(c,1);U.at(c,306-i*60,206);});mt.set(1,'3/3');return;}
 var cur=0,f=0,holding=false,busy=false,done=false;mt.set(0,'0/3');
 var btn=X.button(api.ctl,'🚰 Mở van (nhấn giữ)','go');
 X.note(api.ctl,'👈 <b>Nhấn giữ</b> nút để mở van rót ethanol vào can dưới vòi. Đầy can thì băng chuyền đưa can tiếp theo vào.');
 api.track(hold(btn,function(){holding=true;},function(){holding=false;}));
 api.track(loop(function(dt){if(done)return;stream.setAttribute('display',holding&&!busy?'':'none');if(!holding||busy)return;
  f=Math.min(1,f+dt*.7);V.fill(cans[cur],f);mt.set((cur+f)/3,cur+'/3');
  if(f>=1){busy=true;cur++;f=0;mt.set(cur/3,cur+'/3');api.msg('Đầy '+cur+'/3 can ethanol. ⛽','ok');
   if(cur===3){done=true;btn.disabled=true;stream.setAttribute('display','none');api.msg('Đã có 3 can ethanol, nhiên liệu làm từ cây! ⛽','ok');later(1000,api.finish);return;}
   var x0=xs.slice();api.track(tween(600,function(k){cans.forEach(function(c,i){U.at(c,x0[i]+60*k,206);});},function(){xs=xs.map(function(x){return x+60;});busy=false;},X.ease));}}));};

/* ===== 9. CHẠY XE, THẢI CO₂, QUAY LẠI CÂY ===== */
S[8].act=function(api){var svg=api.svg;U.bg(svg,'#eaf4ff','#b9dc9a');pill(svg,6,132,'🚗 CARBON DIOXIDE');
 R(svg,170,196,190,14,'#6b6f75',0,0);V.tree(svg,26,210,.85);V.tree(svg,60,210,.7);
 var car=V.car(svg),lor=U.truck(svg,'#6f8fd6','#3f5fa6'),pl=V.plane(svg);U.at(car,206,206);U.at(lor,306,206);U.at(pl,246,66);
 var VS=[{g:car,x:206,y:206,tx:206,ty:186,lab:'car'},{g:lor,x:306,y:206,tx:296,ty:184,lab:'lorry'},{g:pl,x:246,y:66,tx:246,ty:62,lab:'plane'}];
 var mt=X.meter(api.ctl,'🚗 Đã đổ nhiên liệu');
 function arrow(){PA(svg,'M300,40 Q170,0 70,120',null,3,'#7aa7d6').setAttribute('stroke-dasharray','7 5');P(svg,'70,120 70,104 82,112','#7aa7d6',0);T(svg,180,30,'carbon dioxide → plants',10,'middle','pl');T(svg,140,130,'The cycle begins again ♻️',11,'middle','pl');}
 if(api.quiet){arrow();mt.set(1,'3/3');return;}
 var n=0;api.hint=U.hint(svg,120,190);mt.set(0,'0/3');
 X.note(api.ctl,'👈 Kéo từng can ethanol đổ vào <b>ô tô</b>, <b>xe tải</b> và <b>máy bay</b>. Xem khí CO₂ bay về đâu nhé.');
 [96,120,144].forEach(function(sx){var g=V.can(svg);V.fill(g,1);
  U.dnd(api,svg,g,sx,234,function(x,y){for(var j=0;j<3;j++){var v=VS[j];if(!v.used&&Math.hypot(x-v.tx,y-v.ty)<36)return {j:j};}return null;},
   function(t){var v=VS[t.j];v.used=1;n++;mt.set(n/3,n+'/3');g.setAttribute('display','none');
    api.track(tween(500,function(k,tt){U.at(v.g,v.x+Math.sin(tt*30)*1.5,v.y);}));
    var pf=V.puff(svg),x0=v.x-30,y0=v.y-20;api.track(tween(1600,function(k){var x=lerp(x0,50,k),y=lerp(y0,140,k)-Math.sin(k*Math.PI)*60;U.at(pf,x,y,(1-k*.4).toFixed(2));},function(){pf.setAttribute('display','none');},X.ease));
    api.msg('Đã đổ ethanol cho '+(v.lab==='car'?'ô tô':v.lab==='lorry'?'xe tải':'máy bay')+'. Nó thải ra CO₂ và cây hút lại. 🌳 '+n+'/3','ok');
    if(n===3){later(1600,function(){arrow();api.msg('CO₂ quay về với cây, vòng tuần hoàn bắt đầu lại! ♻️','ok');later(1200,api.finish);});}},
   function(x,y){for(var j=0;j<3;j++)if(VS[j].used&&Math.hypot(x-VS[j].tx,y-VS[j].ty)<36)return 'Xe này đã đổ đầy rồi, đổ cho phương tiện khác nhé.';return 'Kéo can ethanol thả lên ô tô, xe tải hoặc máy bay.';});});};

/* ===== 10. GHÉP 9 GIAI ĐOẠN ===== */
S[9].act=function(api){var svg=api.svg;R(svg,0,0,360,240,'#eaf4ff',0,0);
 var NM=ET.order.map(function(o){return o[0];}),GC=['#cfe9c8','#cfe9c8','#ffe9b3','#ffe9b3','#ffe9b3','#d9d4f0','#d9d4f0','#d9d4f0','#cfe2f3'];
 var N=9,cells=[];for(var i=0;i<N;i++){(function(i){var col=i%3,row=Math.floor(i/3),x=6+col*118,y=8+row*76;var g=G(svg);R(g,x,y,110,66,'#fffdf6',9,2).setAttribute('stroke-dasharray','5 4');var num=T(g,x+55,y+46,String(i+1),30,'middle','pl');num.style.fill='#c9d6e4';num.style.stroke='none';cells.push({x:x,y:y,num:num});})(i);}
 function fill(i,anim){var c=cells[i];c.num.style.display='none';var g=G(svg);R(g,c.x,c.y,110,66,GC[i],9,2.2);T(g,c.x+12,c.y+14,String(i+1),10.5,'middle','pl');T(g,c.x+55,c.y+40,ET.order[i][1],26,'middle','pl');T(g,c.x+55,c.y+60,NM[i],9,'middle','pl');
  if(anim){var cx=c.x+55,cy=c.y+33;api.track(tween(380,function(k,t){var s=1+Math.sin(t*Math.PI)*.2;g.setAttribute('transform','translate('+cx+','+cy+') scale('+s.toFixed(3)+') translate('+(-cx)+','+(-cy)+')');},null,X.easeOut));}}
 var m=X.meter(api.ctl,'🧩 Đã ghép');m.set(0,'0/'+N);
 if(api.quiet){for(var q=0;q<N;q++)fill(q,false);m.set(1,N+'/'+N);return;}
 var n=0,pool=[];for(var j=0;j<N;j++)pool.push(j);pool.sort(function(){return Math.random()-.5;});if(pool.every(function(v,i){return v===i;}))pool.reverse();
 var w=document.createElement('div');w.className='cards';
 pool.forEach(function(id){var b=document.createElement('button');b.type='button';b.className='btn alt';b.textContent=ET.order[id][1]+' '+ET.order[id][0];b.onclick=function(){if(b.disabled)return;
  if(id===n){n++;b.disabled=true;b.classList.add('done');fill(id,true);m.set(n/N,n+'/'+N);api.msg('Đúng! ✔ '+n+'/'+N,'ok');if(n===N)later(1100,api.finish);}
  else{api.msg('Chưa đúng. Giai đoạn tiếp theo (số '+(n+1)+') là gì? Nhớ lại: cây lớn → thu hoạch → sơ chế → cellulose → xử lý → đường → thêm vi khuẩn → ethanol → chạy xe thải CO₂.','no');b.classList.add('shake');setTimeout(function(){b.classList.remove('shake');},350);}};w.appendChild(b);});
 api.ctl.appendChild(w);};
})();
