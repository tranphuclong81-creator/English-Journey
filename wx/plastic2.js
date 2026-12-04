/* Bài 9 · Tái chế nhựa — giai đoạn 6–9 + bước ghép thứ tự (phần 2). */
(function(){
var X=window.PHYS,PL=window.WX_PLASTIC,PU=window.PLU;if(!X||!PL||!PU)return;
var E=X.E,G=X.G,R=X.R,C=X.C,EL=X.EL,P=X.P,PA=X.PA,L=X.L,T=X.T,pill=X.pill,clamp=X.clamp,lerp=X.lerp,tween=X.tween,loop=X.loop,later=X.later,drag=X.drag,hold=X.hold,INK=X.INK,U=PU.U,BC=PU.BC,S=PL.steps;

/* ===== 6. NHÀ PHÂN LOẠI ===== */
S[5].act=function(api){var svg=api.svg;R(svg,0,0,360,240,'#efe7da',0,0);R(svg,0,210,360,30,'#cfc3ad',0,0);L(svg,0,210,360,210,INK,2.2);pill(svg,6,112,'🏭 SORTING HOUSE');
 R(svg,14,96,332,12,'#4a525a',6,2.2);for(var i=0;i<12;i++)C(svg,24+i*28,102,3.4,'#c3ccd4',1.4);L(svg,18,110,18,210,INK,2.4);L(svg,342,110,342,210,INK,2.4);
 var KS=['green','blue','clear'],BX=[90,180,270];KS.forEach(function(k,i){U.bin(svg,BX[i],206,BC[k],k==='clear'?'Clear':k==='green'?'Green':'Blue');});
 var mt=X.meter(api.ctl,'🏭 Đã phân loại');
 if(api.quiet){KS.forEach(function(k,i){for(var q=0;q<3;q++)U.at(U.bottle(svg,BC[k]),BX[i]-10+q*10,180,.75);});mt.set(1,'9/9');return;}
 var seq=['green','clear','blue','blue','green','clear','clear','blue','green'],spawned=0,sorted=0,acc=1.2,items=[],done=false;mt.set(0,'0/9');
 X.note(api.ctl,'👈 Chai chạy trên băng chuyền. <b>Kéo</b> từng chai xuống thùng <b>cùng màu</b>. Chai trôi hết băng sẽ quay lại từ đầu.');
 var hint=U.hint(svg,60,70);
 function add(){var k=seq[spawned++],g=U.bottle(svg,BC[k]);g.setAttribute('class','pdrag');var it={g:g,k:k,x:16,y:96,held:false,live:true};U.at(g,it.x,it.y);items.push(it);
  var ox=0,oy=0,dr=drag(svg,g,{enabled:function(){return it.live;},start:function(){hint.style.display='none';it.held=true;ox=it.x;oy=it.y;svg.appendChild(g);},
   move:function(x,y,dx,dy,tx,ty){it.x=ox+tx;it.y=oy+ty;U.at(g,it.x,it.y);},
   end:function(){it.held=false;var j=-1;BX.forEach(function(bx,b){if(Math.abs(it.x-bx)<26&&it.y>150)j=b;});
    if(j>=0&&KS[j]===it.k){it.live=false;dr.off();sorted++;mt.set(sorted/9,sorted+'/9');var x0=it.x,y0=it.y;api.track(tween(220,function(kk){U.at(g,lerp(x0,BX[j],kk),lerp(y0,196,kk),1-kk*.5);},function(){g.setAttribute('display','none');},X.easeOut));
     api.msg('Đúng thùng! ✔ '+sorted+'/9','ok');if(sorted===9&&!done){done=true;api.msg('Đã phân loại xong 9 chai theo màu! 🏭','ok');later(1000,api.finish);}return;}
    if(j>=0)api.msg('Sai màu rồi! Chai này màu '+(it.k==='clear'?'trong suốt':it.k==='green'?'xanh lá':'xanh dương')+', bỏ vào thùng cùng màu nhé.','no');else api.msg('Thả chai vào miệng một trong ba thùng ở dưới.','no');
    var x1=it.x,y1=it.y,bx=clamp(x1,16,340);api.track(tween(240,function(kk){U.at(g,lerp(x1,bx,kk),lerp(y1,96,kk));},function(){it.x=bx;it.y=96;},X.easeOut));it.held=true;later(250,function(){it.held=false;});}});
  api.track(function(){dr.off();});}
 api.track(loop(function(dt){if(done)return;acc+=dt;var onBelt=items.filter(function(it){return it.live;}).length;if(spawned<9&&acc>=1.7&&onBelt<4){acc=0;add();}
  items.forEach(function(it){if(!it.live||it.held)return;it.x+=26*dt;if(it.x>344)it.x=16;U.at(it.g,it.x,it.y);});}));};

/* ===== 7. CHỞ BẰNG XE TẢI ===== */
S[6].act=function(api){var svg=api.svg;U.bg(svg,'#eaf4ff','#b9dc9a');pill(svg,6,80,'🚚 DRIVING');
 R(svg,0,196,360,20,'#6b6f75',0,0);for(var i=0;i<9;i++)R(svg,6+i*42,205,22,3,'#f2f2f2',0,0);
 [[6,120],[30,120]].forEach(function(b){R(svg,b[0],b[1]+14,22,44,'#8b2f3c',1,2);for(var r=0;r<3;r++)R(svg,b[0]+5,b[1]+20+r*12,12,6,'#ffe9a8',1,1.2);R(svg,b[0]+14,b[1],4,14,'#6f7b86',1,1.4);});T(svg,30,128,'Sorting house',9,'middle','pl');
 U.factory(svg,272,140,'Processing plant');
 var ZX=232,ZW=34;var zone=R(svg,ZX-ZW/2,186,ZW,24,'none',3,2);zone.setAttribute('stroke','#ff8f1f');zone.setAttribute('stroke-dasharray','4 3');
 var tr=U.truck(svg,'#f2a33a');var X0=78,x=X0,v=0,holding=false,done=false,moved=false;
 var mt=X.meter(api.ctl,'🛣️ Quãng đường');
 function place(){U.at(tr,x,204);mt.set((x-X0)/(ZX-X0),Math.round(clamp((x-X0)/(ZX-X0),0,1.2)*100)+'%');}
 if(api.quiet){x=ZX-6;place();zone.setAttribute('display','none');mt.set(1,'100%');return;}
 place();
 var btn=X.button(api.ctl,'🚚 Lái xe (nhấn giữ)','go');
 X.note(api.ctl,'👈 <b>Nhấn giữ</b> để xe chạy, <b>thả ra</b> để phanh. Dừng xe sao cho đầu xe nằm trong <b>khung cam</b> trước nhà máy. Chạy quá thì phải quay lại.');
 api.track(hold(btn,function(){holding=true;moved=true;},function(){holding=false;}));
 api.track(loop(function(dt){if(done)return;if(holding)v=Math.min(80,v+70*dt);else v=Math.max(0,v-90*dt);x+=v*dt;place();
  var front=x+34;
  if(front>ZX+ZW/2+8){v=0;holding=false;api.msg('Quá đà, xe chạy qua cổng nhà máy rồi! Quay lại bắt đầu, thả nút sớm hơn nhé.','no');x=X0;place();return;}
  if(!holding&&v===0&&moved){moved=false;if(front>=ZX-ZW/2&&front<=ZX+ZW/2+8){done=true;btn.disabled=true;zone.setAttribute('display','none');api.msg('Xe đã dừng đúng trước cổng nhà máy! 🚚 Nhựa đã được chở đến nơi.','ok');later(1000,api.finish);}
   else api.msg('Xe còn cách khung cam một đoạn. Nhấn giữ thêm một chút.','no');}}));};

/* ===== 8. XỬ LÝ Ở NHÀ MÁY ===== */
S[7].act=function(api){var svg=api.svg;R(svg,0,0,360,240,'#efe7da',0,0);R(svg,0,210,360,30,'#cfc3ad',0,0);L(svg,0,210,360,210,INK,2.2);pill(svg,6,100,'⚙️ PROCESSING');
 /* phễu nhựa vụn */
 P(svg,'24,40 104,40 76,80 52,80','#c3ccd4',2.2);var rr=X.rnd(5);for(var i=0;i<22;i++){var cx=36+rr()*56,cy=48+rr()*26;if(cx>40+(cy-40)*.7&&cx<100-(cy-40)*.7)R(svg,cx,cy,5,4,['#7fc28a','#8fd3ff','#6f8fd6','#dff2fa'][i%4],1,1);}T(svg,64,34,'Plastic flakes',9,'middle','pl');
 /* nồi nấu chảy */
 R(svg,40,96,110,70,'#8b97a2',6,2.4);var melt=R(svg,46,160,98,0,'#9ad0e8',0,0);melt.setAttribute('stroke','none');var heat=R(svg,46,170,98,8,'#f2c14e',2,1.6);T(svg,95,192,'Melting tank',9,'middle','pl');
 /* nhiệt kế */
 var TX=170,TY=60,TH=120;R(svg,TX,TY,16,TH,'#fffdf6',6,2.2);var zone=R(svg,TX,TY+TH*(1-.7),16,TH*.2,'#9be29b',0,0);zone.setAttribute('stroke','none');var fill=R(svg,TX+4,TY+TH,8,0,'#e5484d',0,0);fill.setAttribute('stroke','none');C(svg,TX+8,TY+TH+8,10,'#e5484d',2.2);R(svg,TX,TY,16,TH,'none',6,2.2);
 T(svg,TX+8,TY-6,'°C',9,'middle','pl');T(svg,TX+22,TY+TH*.3+4,'280',8.5,'start','pl');T(svg,TX+22,TY+TH*.5+4,'200',8.5,'start','pl');
 /* khuôn và sản phẩm */
 R(svg,232,150,112,40,'#6f7b86',4,2.4);T(svg,288,204,'Mould',9,'middle','pl');var slots=[250,276,302,328];slots.forEach(function(sx){R(svg,sx-9,156,18,28,'#4a525a',3,1.6);});
 PA(svg,'M150,130 L222,130 L222,150',null,7,INK);var pipe=PA(svg,'M150,130 L222,130 L222,150',null,4,'#c3ccd4');
 var mt=X.meter(api.ctl,'🫕 Nhựa đã chảy');
 function setT(k){var h=TH*clamp(k,0,1);fill.setAttribute('y',(TY+TH-h).toFixed(1));fill.setAttribute('height',h.toFixed(1));heat.setAttribute('fill',X.mixc('#f2c14e','#e5484d',clamp(k,0,1)));}
 function setM(k){var h=56*clamp(k,0,1);melt.setAttribute('y',(160-h).toFixed(1));melt.setAttribute('height',h.toFixed(1));}
 function products(){slots.forEach(function(sx,i){U.at(i%2?U.cup(svg):U.bottle(svg,['#7fc28a','#8fd3ff','#6f8fd6','#dff2fa'][i]),sx,184);});}
 if(api.quiet){setT(.6);setM(.2);products();mt.set(1,'100%');return;}
 var temp=0,m=0,done=false,poured=false,smoke=[],burnt=0;setT(0);setM(0);mt.set(0,'0%');
 var sl=X.slider(api.ctl,{min:0,max:400,val:0,label:'Nhiệt độ',fmt:function(v){return v+'°C';},input:function(v){temp=v;setT(v/400);}});
 X.note(api.ctl,'👈 Kéo nhiệt độ vào <b>vùng xanh (200–280°C)</b> và giữ ở đó để nhựa chảy ra. Quá 280°C nhựa sẽ bị cháy và bốc khói.');
 var go=null;
 api.track(loop(function(dt){if(done||poured)return;var inZ=temp>=200&&temp<=280,hot=temp>280;
  if(inZ)m=Math.min(1,m+dt*.22);if(hot){m=Math.max(0,m-dt*.12);if(Math.random()<dt*6){var c=C(svg,60+Math.random()*70,94,4,'#7d7d7d',0);smoke.push({el:c,t:0});}if((burnt+=dt)>.8){burnt=0;api.msg('Quá nóng! Nhựa đang cháy và bốc khói đen. Hạ nhiệt độ xuống vùng xanh.','no');}}
  smoke.forEach(function(s){s.t+=dt;s.el.setAttribute('cy',(94-s.t*40).toFixed(1));s.el.setAttribute('r',(4+s.t*8).toFixed(1));s.el.setAttribute('opacity',Math.max(0,.8-s.t*.6).toFixed(2));if(s.t>1.4){s.dead=true;if(s.el.parentNode)s.el.parentNode.removeChild(s.el);}});smoke=smoke.filter(function(s){return !s.dead;});
  setM(m);mt.set(m,Math.round(m*100)+'%');
  if(m>=1&&!go){sl.lock(true);api.msg('Nhựa đã chảy hết! Giờ đổ vào khuôn để làm sản phẩm mới.','ok');
   go=X.button(api.ctl,'🫗 Đổ vào khuôn','go',function(){if(poured)return;poured=true;go.disabled=true;pipe.setAttribute('stroke','#9ad0e8');
    api.track(tween(1500,function(k){setM(1-k);},function(){pipe.setAttribute('stroke','#c3ccd4');products();api.msg('Nhựa cũ đã thành sản phẩm mới! ⚙️','ok');done=true;later(1000,api.finish);},X.ease));});}}));};

/* ===== 9. SẢN PHẨM QUAY LẠI CỬA HÀNG ===== */
S[8].act=function(api){var svg=api.svg;U.bg(svg);pill(svg,6,90,'📦 PRODUCTS');
 U.factory(svg,14,150,'Processing plant');U.smoke(api,svg,82,118);var sh=U.shop(svg,232,96);
 PA(svg,'M112,120 Q170,70 224,120',null,2.4).setAttribute('stroke-dasharray','6 5');P(svg,'224,120 214,118 220,110','#2b2118',0);
 var kinds=[['bottle','#7fc28a'],['cup',''],['bottle','#6f8fd6'],['bottle','#dff2fa']],mt=X.meter(api.ctl,'📦 Hàng mới trên kệ');
 if(api.quiet){sh.slots.forEach(function(s,i){U.at(U.item(svg,kinds[i][0],{col:kinds[i][1]}),s[0],s[1]);});T(svg,180,60,'The cycle begins again ♻️',11,'middle','pl');mt.set(1,'4/4');return;}
 var used=[],n=0,rings=sh.slots.map(function(s){return U.ring(svg,s[0],s[1]-12,13);});api.hint=U.hint(svg,60,140);mt.set(0,'0/4');
 X.note(api.ctl,'👈 Kéo 4 sản phẩm mới từ nhà máy (bên trái) lên kệ cửa hàng (bên phải) để khép lại vòng tuần hoàn.');
 kinds.forEach(function(k,i){var g=U.item(svg,k[0],{col:k[1]});
  U.dnd(api,svg,g,28+i*20,226,function(x,y){var j=U.near(sh.slots,x,y,26,used);return j>=0?{j:j}:null;},
   function(t){used[t.j]=1;n++;rings[t.j].setAttribute('display','none');U.at(g,sh.slots[t.j][0],sh.slots[t.j][1]);mt.set(n/4,n+'/4');api.msg('Đã giao '+n+'/4 sản phẩm. ✔','ok');
    if(n===4){T(svg,180,60,'The cycle begins again ♻️',11,'middle','pl');api.msg('Sản phẩm mới đã về cửa hàng. Vòng tuần hoàn bắt đầu lại! 🎉','ok');later(1100,api.finish);}},'Đặt sản phẩm vào vòng cam trên kệ cửa hàng nhé.');});};

/* ===== 10. GHÉP 9 GIAI ĐOẠN ===== */
S[9].act=function(api){var svg=api.svg;R(svg,0,0,360,240,'#eaf4ff',0,0);
 var NM=PL.order.map(function(o){return o[0];}),GC=['#cfe9c8','#cfe9c8','#f3d0c8','#f3d0c8','#ffe9b3','#ffe9b3','#d9d4f0','#d9d4f0','#d9d4f0'];
 var N=9,cells=[];for(var i=0;i<N;i++){(function(i){var col=i%3,row=Math.floor(i/3),x=6+col*118,y=8+row*76;var g=G(svg);R(g,x,y,110,66,'#fffdf6',9,2).setAttribute('stroke-dasharray','5 4');var num=T(g,x+55,y+46,String(i+1),30,'middle','pl');num.style.fill='#c9d6e4';num.style.stroke='none';cells.push({x:x,y:y,num:num});})(i);}
 function fill(i,anim){var c=cells[i];c.num.style.display='none';var g=G(svg);R(g,c.x,c.y,110,66,GC[i],9,2.2);T(g,c.x+12,c.y+14,String(i+1),10.5,'middle','pl');T(g,c.x+55,c.y+40,PL.order[i][1],26,'middle','pl');T(g,c.x+55,c.y+60,NM[i],9,'middle','pl');
  if(anim){var cx=c.x+55,cy=c.y+33;api.track(tween(380,function(k,t){var s=1+Math.sin(t*Math.PI)*.2;g.setAttribute('transform','translate('+cx+','+cy+') scale('+s.toFixed(3)+') translate('+(-cx)+','+(-cy)+')');},null,X.easeOut));}}
 var m=X.meter(api.ctl,'🧩 Đã ghép');m.set(0,'0/'+N);
 if(api.quiet){for(var q=0;q<N;q++)fill(q,false);m.set(1,N+'/'+N);return;}
 var n=0,pool=[];for(var j=0;j<N;j++)pool.push(j);pool.sort(function(){return Math.random()-.5;});if(pool.every(function(v,i){return v===i;}))pool.reverse();
 var w=document.createElement('div');w.className='cards';
 pool.forEach(function(id){var b=document.createElement('button');b.type='button';b.className='btn alt';b.textContent=PL.order[id][1]+' '+PL.order[id][0];b.onclick=function(){if(b.disabled)return;
  if(id===n){n++;b.disabled=true;b.classList.add('done');fill(id,true);m.set(n/N,n+'/'+N);api.msg('Đúng! ✔ '+n+'/'+N,'ok');if(n===N)later(1100,api.finish);}
  else{api.msg('Chưa đúng. Giai đoạn tiếp theo (số '+(n+1)+') là gì? Nhớ lại: cửa hàng → mua và dùng → túi và rác → bãi chôn rác; rồi hướng tái chế: thu gom → phân loại → xe tải → xử lý → sản phẩm mới.','no');b.classList.add('shake');setTimeout(function(){b.classList.remove('shake');},350);}};w.appendChild(b);});
 api.ctl.appendChild(w);};
})();
