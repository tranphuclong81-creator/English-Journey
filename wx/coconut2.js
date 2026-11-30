/* Bài 7 · Sản xuất dầu dừa — giai đoạn 7–11 + bước ghép thứ tự (phần 2). */
(function(){
var X=window.PHYS,CO=window.WX_COCONUT,CN=window.CNU;if(!X||!CO||!CN)return;
var E=X.E,G=X.G,R=X.R,C=X.C,EL=X.EL,P=X.P,PA=X.PA,L=X.L,T=X.T,pill=X.pill,clamp=X.clamp,lerp=X.lerp,tween=X.tween,loop=X.loop,later=X.later,drag=X.drag,INK=X.INK,mixc=X.mixc,U=CN.U,S=CO.steps;

/* ===== 7. HỨNG DẦU ===== */
S[6].act=function(api){var svg=api.svg;U.bg(svg,'#eef3f7');pill(svg,6,110,'🧪 EXTRACTION');
 R(svg,208,52,92,26,'#9aa5b0',4,2.4);T(svg,254,69,'Press',9,'middle','pl');P(svg,'242,78 266,78 258,98 250,98','#7c8791',2.2);
 var DX=254,drops=[0,1,2].map(function(i){var d=PA(svg,'M0,-5 Q-4,1 0,4 Q4,1 0,-5Z','#f2c230',1.6);d.setAttribute('display','none');return {el:d,y:100+i*34};});
 var splash=T(svg,0,192,'💦',12,'middle','pl');splash.setAttribute('display','none');
 var bg=G(svg);R(bg,-22,148,44,48,'rgba(255,255,255,.4)',3,0);var liq=R(bg,-20,196,40,0,'#f2c230',0,0);for(var i=1;i<5;i++)L(bg,-22,196-i*10,-12,196-i*10,INK,1.4);PA(bg,'M-22,148 L-22,196 L22,196 L22,148',null,2.6);
 var bx=90,lvl=0,done=false,spillT=0,hint=U.hint(svg,bx,176);
 var mt=X.meter(api.ctl,'🧪 Dầu trong cốc');
 function paint(){bg.setAttribute('transform','translate('+bx.toFixed(1)+',0)');var h=lvl*44;liq.setAttribute('y',(196-h).toFixed(1));liq.setAttribute('height',h.toFixed(1));mt.set(lvl,Math.round(lvl*250)+' ml');}
 if(api.quiet){bx=DX;lvl=.9;paint();hint.style.display='none';return;}
 paint();
 X.note(api.ctl,'<span>👈 Dầu nhỏ giọt từ vòi máy ép. Kéo cốc sang ngay <b>dưới vòi</b> để hứng, đừng để dầu rơi ra ngoài.</span>');
 var dr=drag(svg,bg,{start:function(){hint.style.display='none';},move:function(x){bx=clamp(x,40,330);paint();}});api.track(function(){dr.off();});
 api.track(loop(function(dt){if(done)return;spillT=Math.max(0,spillT-dt);
  drops.forEach(function(d){d.y+=dt*95;d.el.setAttribute('display','');
   if(d.y>=150&&d.y<156&&Math.abs(DX-bx)<19){lvl=clamp(lvl+.065,0,1);paint();d.y=100;}
   else if(d.y>=194){if(Math.abs(DX-bx)>=19){splash.setAttribute('x',DX);splash.setAttribute('display','');spillT=.35;}d.y=100;}
   d.el.setAttribute('transform','translate('+DX+','+d.y.toFixed(1)+')');});
  if(spillT<=0)splash.setAttribute('display','none');
  if(lvl>=1&&!done){done=true;dr.off();api.msg('Cốc đã đầy dầu dừa! 🧪','ok');later(900,api.finish);}}));};

/* ===== 8. ĐUN LÀM TRONG ===== */
S[7].act=function(api){var svg=api.svg;U.bg(svg,'#fff1d6');pill(svg,6,116,'🍲 CLARIFYING');
 var cx=150;R(svg,cx-70,188,140,10,'#7c8791',3,2.4);
 var fl=G(svg);[[-30,0],[-10,0],[10,0],[30,0]].forEach(function(o,i){PA(fl,'M'+(cx+o[0]-6)+',192 Q'+(cx+o[0])+',172 '+(cx+o[0]+6)+',192Z','#ff8f1f',1.6);});
 R(svg,cx-58,128,116,60,'#6b7580',12,2.6);R(svg,cx-70,128,12,10,'#4a525a',3,2.4);R(svg,cx+58,128,12,10,'#4a525a',3,2.4);
 var oilTop=EL(svg,cx,132,54,9,'#f2c230',2.2);
 var blobs=[];var rg=X.rnd(11);for(var i=0;i<7;i++){var bxp=cx-40+rg()*80,by=156+rg()*24;var c=C(svg,bxp,by,4.6,'#6b4a22',1.8);blobs.push({el:c,x:bxp,y0:by,r:0,sp:.7+rg()*.7,gone:false});}
 var steam=[];for(i=0;i<3;i++){var s=PA(svg,'M0,0 q-6,-8 0,-16 q6,-8 0,-16',null,2.4,'#9aa5b0');s.setAttribute('opacity',0);steam.push(s);}
 var th=T(svg,300,120,'20°C',16,'middle','pl'),thl=T(svg,300,138,'nhiệt độ',8.5,'middle','pl');
 var mt=X.meter(api.ctl,'🧹 Đã vớt cặn');
 function flame(k){fl.setAttribute('transform','translate(0,'+(20*(1-k)).toFixed(1)+')');fl.setAttribute('opacity',k<.05?0:1);}
 if(api.quiet){blobs.forEach(function(b){b.el.setAttribute('display','none');});mt.set(1,'7/7');flame(.4);return;}
 var heat=20,temp=20,n=0,done=false,warn='';flame(0);mt.set(0,'0/7');
 var sl=X.slider(api.ctl,{min:20,max:120,val:20,label:'Lửa (nhiệt độ)',fmt:function(v){return v+'°C';},input:function(v){heat=v;}});
 var nt=X.note(api.ctl,'<span>👈 Kéo thanh trượt để đun dầu đến khoảng <b>70 đến 100°C</b>. Cặn bẩn sẽ nổi lên mặt dầu, bấm vào từng cục để vớt đi.</span>');
 blobs.forEach(function(b){b.el.style.cursor='pointer';b.el.style.touchAction='none';b.el.addEventListener('pointerdown',function(ev){ev.preventDefault();if(b.gone||done)return;
  if(temp>105){api.msg('Dầu nóng quá, sẽ bị cháy! Giảm lửa xuống dưới 100°C trước.','no');return;}
  if(b.r<.95){api.msg('Cặn chưa nổi lên. Đun nóng thêm (trên 60°C) rồi chờ một chút.','no');return;}
  b.gone=true;n++;mt.set(n/7,n+'/7');b.el.setAttribute('display','none');api.msg('Đã vớt '+n+'/7 cục cặn. ✔','ok');
  if(n===7){done=true;sl.lock(true);api.msg('Dầu đã sạch cặn, trong và đẹp! 🍲','ok');later(900,api.finish);}});});
 api.track(loop(function(dt,t){temp+=(heat-temp)*Math.min(1,dt*1.2);th.textContent=Math.round(temp)+'°C';th.style.fill=temp>105?'#d64535':INK;flame(clamp((temp-20)/100,0,1));
  oilTop.setAttribute('fill',temp>105?'#a8741a':'#f2c230');
  var up=temp>=60?clamp((temp-50)/60,0,1)*.45:0;
  blobs.forEach(function(b,i){if(b.gone)return;b.r=clamp(b.r+up*b.sp*dt,0,1);var y=lerp(b.y0,132,b.r)+(b.r>=1?Math.sin(t*2+i)*1.2:0);b.el.setAttribute('cy',y.toFixed(1));b.el.setAttribute('r',(4.6+(b.r>=1?1.2:0)).toFixed(1));});
  steam.forEach(function(s,i){var k=((t*.6+i/3)%1);s.setAttribute('opacity',temp>70?(.7*(1-k)).toFixed(2):0);s.setAttribute('transform','translate('+(cx-26+i*26)+','+(118-k*22).toFixed(1)+')');});
  if(!done){var w=temp>105?'🔥 Nóng quá! Giảm lửa xuống dưới 100°C.':'';if(w!==warn){warn=w;if(w)nt.innerHTML=w;}}}));};

/* ===== 9. LỌC DẦU ===== */
S[8].act=function(api){var svg=api.svg;U.bg(svg,'#eefaf3');pill(svg,6,92,'🧴 FILTERING');
 var gx=64,gy=92;C(svg,gx,gy,34,'#fff',2.6);PA(svg,U.arc(gx,gy,25,-120,120),null,6,'#e5e5e5');PA(svg,U.arc(gx,gy,25,lerp(-120,120,.35),lerp(-120,120,.7)),null,7,'#4fb26a');PA(svg,U.arc(gx,gy,25,lerp(-120,120,.7),120),null,7,'#d64535');
 var nd=L(svg,gx,gy,gx,gy-24,INK,3);C(svg,gx,gy,4,INK,0);T(svg,gx,gy+50,'Pressure gauge',8,'middle','pl');
 R(svg,gx-3,gy+34,6,24,'#9aa5b0',1,1.6);L(svg,gx,gy+58,150,gy+58,INK,5);
 var fx=190;P(svg,(fx-50)+',54 '+(fx+50)+',54 '+(fx+10)+',112 '+(fx-10)+',112','#e8eef2',2.6);R(svg,fx-6,112,12,26,'#cfd6dc',2,2.4);
 var pad=L(svg,fx-30,88,fx+30,88,'#8a6a3a',3);pad.setAttribute('stroke-dasharray','4 3');
 var oilIn=P(svg,(fx-42)+',60 '+(fx+42)+',60 '+(fx+30)+',86 '+(fx-30)+',86','#b58a3a',0);oilIn.setAttribute('opacity',.8);
 var fl=[];var rg=X.rnd(5);for(var i=0;i<9;i++)fl.push(C(svg,fx-24+rg()*48,81+rg()*4,2.2,'#4a3018',0));
 var tear=PA(svg,'M'+(fx-8)+',86 l6,6 l-4,5 l8,6',null,2.6,'#d64535');tear.setAttribute('display','none');
 var bt=G(svg);R(bt,fx-22,160,44,38,'rgba(255,255,255,.55)',6,0);var liq=R(bt,fx-20,198,40,0,'#f2c230',0,0);PA(bt,'M'+(fx-22)+',160 L'+(fx-22)+',196 Q'+(fx-22)+',198 '+(fx-20)+',198 L'+(fx+20)+',198 Q'+(fx+22)+',198 '+(fx+22)+',196 L'+(fx+22)+',160',null,2.6);R(svg,fx-10,146,20,16,'rgba(255,255,255,.55)',2,2.4);
 var dp=[0,1].map(function(){var d=PA(svg,'M0,-4 Q-3,0 0,3 Q3,0 0,-4Z','#f2c230',1.4);d.setAttribute('display','none');return d;});
 var mt=X.meter(api.ctl,'🧴 Dầu sạch trong chai');
 function paint(l){var h=l*36;liq.setAttribute('y',(198-h).toFixed(1));liq.setAttribute('height',h.toFixed(1));mt.set(l,Math.round(l*100)+'%');}
 if(api.quiet){paint(.95);nd.setAttribute('transform','rotate(-10 '+gx+' '+gy+')');fl.forEach(function(f){f.setAttribute('opacity',1);});return;}
 var pr=0,lvl=0,done=false,ph=0,prs=0;paint(0);nd.setAttribute('transform','rotate(-120 '+gx+' '+gy+')');
 var sl=X.slider(api.ctl,{min:0,max:100,val:0,label:'Áp suất',fmt:function(v){return v+'%';},input:function(v){pr=v;}});
 var nt=X.note(api.ctl,'<span>👈 Kéo thanh trượt để đẩy dầu qua màng lọc. Giữ kim đồng hồ trong <b>vùng xanh</b> (35 đến 70%). Quá thấp thì dầu chảy chậm, quá cao thì màng lọc bị rách.</span>');
 api.track(loop(function(dt,t){if(done)return;prs+=(pr-prs)*Math.min(1,dt*4);nd.setAttribute('transform','rotate('+lerp(-120,120,prs/100).toFixed(1)+' '+gx+' '+gy+')');
  var rate=prs<35?prs/35*.04:prs<=70?.13:0,torn=prs>72;tear.setAttribute('display',torn?'':'none');
  oilIn.setAttribute('fill',torn?'#b0432a':'#b58a3a');
  if(torn)nt.innerHTML='⚠️ Áp suất quá cao, màng lọc sắp rách! Kéo thanh trượt xuống vùng xanh.';else if(prs>=35)nt.innerHTML='✅ Áp suất vừa phải, dầu chảy tốt qua màng lọc.';else nt.innerHTML='👈 Tăng áp suất lên vùng xanh (35 đến 70%).';
  lvl=clamp(lvl+rate*dt,0,1);paint(lvl);fl.forEach(function(f){f.setAttribute('opacity',clamp(.2+lvl*.8,0,1));});
  ph+=dt;dp.forEach(function(d,i){if(rate<=0.005){d.setAttribute('display','none');return;}var k=((ph*1.4+i/2)%1);d.setAttribute('display','');d.setAttribute('transform','translate('+fx+','+(140+k*(190-148-lvl*36+6)).toFixed(1)+')');});
  if(lvl>=1){done=true;sl.lock(true);dp.forEach(function(d){d.setAttribute('display','none');});api.msg('Dầu đã được lọc sạch! 🧴','ok');later(900,api.finish);}}));};

/* ===== 10. ĐÓNG CHAI, HŨ ===== */
S[9].act=function(api){var svg=api.svg;U.bg(svg,'#f4efff');pill(svg,6,112,'🍶 PACKAGING');
 var items=[{x:62,k:'b'},{x:130,k:'j'},{x:200,k:'b'},{x:268,k:'j'}];
 items.forEach(function(it){var g=G(svg);if(it.k==='b'){R(g,it.x-15,150,30,46,'#f2c230',6,2.4);R(g,it.x-7,130,14,22,'#f2c230',2,2.4);R(g,it.x-15,150,30,10,'rgba(255,255,255,.55)',0,0);it.my=128;}
  else{R(g,it.x-22,164,44,32,'#f2c230',5,2.4);R(g,it.x-24,156,48,8,'rgba(255,255,255,.6)',2,2.2);it.my=154;}it.done=false;});
 var caps=[];function mkCap(i,x0){var g=G(svg),w=i%2?20:14;R(g,-w/2,-5,w,10,i%2?'#d64535':'#2f7fd1',3,2.2);L(g,-w/2+3,-1,w/2-3,-1,'rgba(255,255,255,.7)',1.6);g.setAttribute('transform','translate('+x0+',222)');return {g:g,x0:x0,y0:222,i:i,w:w};}
 [60,130,200,270].forEach(function(x,i){caps.push(mkCap(i,x));});
 var mt=X.meter(api.ctl,'🍶 Đã đậy nắp');
 function setCap(c,it){c.g.setAttribute('transform','translate('+it.x+','+(it.my-3)+')');it.done=true;}
 if(api.quiet){caps.forEach(function(c,i){setCap(c,items[i]);});mt.set(1,'4/4');return;}
 var n=0,done=false,hint=U.hint(svg,caps[0].x0+8,214);mt.set(0,'0/4');
 X.note(api.ctl,'👈 Kéo từng cái nắp lên đậy vào miệng chai hoặc hũ. Nắp nhỏ cho chai, nắp lớn cho hũ.');
 caps.forEach(function(c){var dr=drag(svg,c.g,{start:function(){hint.style.display='none';},
  move:function(x,y,dx,dy,tx,ty){c.g.setAttribute('transform','translate('+(c.x0+tx).toFixed(1)+','+(c.y0+ty).toFixed(1)+')');},
  end:function(x,y){var cx=x,cy=y,best=null,bd=999;items.forEach(function(it){if(it.done)return;var d=Math.hypot(it.x-cx,it.my-cy);if(d<bd){bd=d;best=it;}});
   var small=c.i%2===0;
   if(best&&bd<30){if((small&&best.k==='j')||(!small&&best.k==='b')){api.msg(small?'Nắp nhỏ chỉ vừa miệng chai. Thử miệng chai nhé!':'Nắp lớn dành cho hũ. Thử miệng hũ nhé!','no');back();return;}
    setCap(c,best);dr.off();n++;mt.set(n/4,n+'/4');api.msg('Đã đậy '+n+'/4 ✔','ok');if(n===4&&!done){done=true;later(900,api.finish);}}
   else back();}});
  function back(){var a=c.g.getAttribute('transform');var m=/translate\(([-\d.]+),([-\d.]+)\)/.exec(a)||[0,c.x0,c.y0],sx=+m[1],sy=+m[2];api.track(tween(260,function(k){c.g.setAttribute('transform','translate('+lerp(sx,c.x0,k).toFixed(1)+','+lerp(sy,c.y0,k).toFixed(1)+')');},null,X.easeOut));}
  api.track(function(){dr.off();});});};

/* ===== 11. VẬN CHUYỂN ===== */
S[10].act=function(api){var svg=api.svg;U.bg(svg,'#e6f4ff');pill(svg,6,96,'🚚 SHIPPING');
 L(svg,0,214,360,214,'#bdb8a8',3).setAttribute('stroke-dasharray','14 10');
 var mv=G(svg);R(mv,150,108,150,62,'#fffdf6',4,2.6);R(mv,300,128,44,42,'#2f7fd1',6,2.6);R(mv,312,134,24,16,'#cfe9ff',3,2.2);R(mv,150,170,196,8,'#4a525a',2,2.4);
 [[184,182],[320,182]].forEach(function(p){var w=G(mv);C(w,p[0],p[1],14,INK,2.4);C(w,p[0],p[1],6,'#cfd6dc',1.6);});
 var slots=[[158,134],[200,134],[242,134]];
 function crate(p,x,y){var g=G(p);R(g,0,0,38,34,'#c8935a',3,2.4);L(g,0,0,38,34,'#8a5a2b',2);L(g,38,0,0,34,'#8a5a2b',2);L(g,0,17,38,17,'#8a5a2b',1.6);g.setAttribute('transform','translate('+x+','+y+')');return g;}
 var cr=[[22,162],[70,162],[118,162]];
 var mt=X.meter(api.ctl,'📦 Đã xếp lên xe');
 if(api.quiet){slots.forEach(function(s){crate(mv,s[0],s[1]);});mt.set(1,'3/3');return;}
 var n=0,used=[false,false,false],hint=U.hint(svg,40,152);mt.set(0,'0/3');
 X.note(api.ctl,'👈 Kéo từng thùng gỗ lên thùng xe tải (phần cabin màu xanh). Xếp đủ 3 thùng rồi bấm “Giao hàng”.');
 var go=null;
 cr.forEach(function(c,i){var g=crate(svg,c[0],c[1]);var dr=drag(svg,g,{start:function(){hint.style.display='none';},
  move:function(x,y,dx,dy,tx,ty){g.setAttribute('transform','translate('+(c[0]+tx).toFixed(1)+','+(c[1]+ty).toFixed(1)+')');},
  end:function(x,y){if(x>148&&x<300&&y>96&&y<180){var k=used.indexOf(false);if(k>=0){used[k]=true;mv.appendChild(g);g.setAttribute('transform','translate('+slots[k][0]+','+slots[k][1]+')');dr.off();n++;mt.set(n/3,n+'/3');api.msg('Đã xếp '+n+'/3 thùng. ✔','ok');
     if(n===3){go=X.button(api.ctl,'🚚 Giao hàng','go',function(){go.disabled=true;api.track(tween(1400,function(k2){mv.setAttribute('transform','translate('+(k2*230).toFixed(1)+',0)');},function(){api.msg('Xe tải chở dầu dừa đi giao hàng. Hoàn thành quy trình! 🚚','ok');later(500,api.finish);},X.ease));});}}return;}
   api.track(tween(240,function(k){g.setAttribute('transform','translate('+lerp(+(/translate\(([-\d.]+)/.exec(g.getAttribute('transform'))||[0,c[0]])[1],c[0],k).toFixed(1)+','+lerp(+(/,([-\d.]+)\)/.exec(g.getAttribute('transform'))||[0,c[1]])[1],c[1],k).toFixed(1)+')');},null,X.easeOut));}});
  api.track(function(){dr.off();});});};

/* ===== 12. GHÉP 11 GIAI ĐOẠN ===== */
S[11].act=function(api){var svg=api.svg;R(svg,0,0,360,240,'#f5efe1',0,0);
 var NM=['Harvesting','Dehusking','Grating','Weighing','Drying','Pressing','Extraction','Clarifying','Filtering','Packaging','Shipping'],GC=['#cfe9c8','#cfe9c8','#cfe9c8','#cfe9c8','#ffe9b3','#ffe9b3','#ffe9b3','#d9d4f0','#d9d4f0','#d9d4f0','#d9d4f0'];
 var N=11,cells=[];for(var i=0;i<N;i++){(function(i){var col=i%4,row=Math.floor(i/4),x=6+col*88,y=8+row*76;var g=G(svg);R(g,x,y,82,66,'#fffdf6',9,2).setAttribute('stroke-dasharray','5 4');var num=T(g,x+41,y+46,String(i+1),30,'middle','pl');num.style.fill='#d8cdb4';num.style.stroke='none';cells.push({x:x,y:y,num:num});})(i);}
 function fill(i,anim){var c=cells[i];c.num.style.display='none';var g=G(svg);R(g,c.x,c.y,82,66,GC[i],9,2.2);T(g,c.x+10,c.y+14,String(i+1),10.5,'middle','pl');T(g,c.x+41,c.y+40,CO.order[i][1],26,'middle','pl');T(g,c.x+41,c.y+60,NM[i],9,'middle','pl');
  if(anim){var cx=c.x+41,cy=c.y+33;api.track(tween(380,function(k,t){var s=1+Math.sin(t*Math.PI)*.2;g.setAttribute('transform','translate('+cx+','+cy+') scale('+s.toFixed(3)+') translate('+(-cx)+','+(-cy)+')');},null,X.easeOut));}}
 var m=X.meter(api.ctl,'🧩 Đã ghép');m.set(0,'0/'+N);
 if(api.quiet){for(var q=0;q<N;q++)fill(q,false);m.set(1,N+'/'+N);return;}
 var n=0,pool=[];for(var j=0;j<N;j++)pool.push(j);pool.sort(function(){return Math.random()-.5;});if(pool.every(function(v,i){return v===i;}))pool.reverse();
 var w=document.createElement('div');w.className='cards';
 pool.forEach(function(id){var b=document.createElement('button');b.type='button';b.className='btn alt';b.textContent=CO.order[id][1]+' '+CO.order[id][0];b.onclick=function(){if(b.disabled)return;
  if(id===n){n++;b.disabled=true;b.classList.add('done');fill(id,true);m.set(n/N,n+'/'+N);api.msg('Đúng! ✔ '+n+'/'+N,'ok');if(n===N)later(1100,api.finish);}
  else{api.msg('Chưa đúng. Giai đoạn tiếp theo (số '+(n+1)+') là gì? Nhớ lại: hái dừa → bóc vỏ → nạo → cân → phơi → ép → …','no');b.classList.add('shake');setTimeout(function(){b.classList.remove('shake');},350);}};w.appendChild(b);});
 api.ctl.appendChild(w);};
})();
