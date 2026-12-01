/* Bài 8 · Bộ lọc nước bằng cát — giai đoạn 6–9 + bước ghép thứ tự (phần 2). */
(function(){
var X=window.PHYS,SD=window.WX_SAND,SU=window.SDU;if(!X||!SD||!SU)return;
var E=X.E,G=X.G,R=X.R,C=X.C,EL=X.EL,P=X.P,PA=X.PA,L=X.L,T=X.T,pill=X.pill,clamp=X.clamp,lerp=X.lerp,tween=X.tween,loop=X.loop,later=X.later,drag=X.drag,hold=X.hold,INK=X.INK,U=SU.U,XS=SU.XS,S=SD.steps;
function setWater(r,k){var top=XS.top+2;r.water.setAttribute('y',top);r.water.setAttribute('height',Math.max(0,r.sandTop-top).toFixed(1));}
function curT(g,dx,dy){var m=/translate\(([-\d.]+)[ ,]+([-\d.]+)\)/.exec(g.getAttribute('transform'))||[0,dx,dy];return [+m[1],+m[2]];}

/* ===== 6. ỐNG CÓ LỖ ===== */
S[5].act=function(api){var svg=api.svg;var r=U.xs(svg,{sand:60});pill(svg,6,120,'🕳️ PIPE WITH HOLES');
 r.stones=U.stonesRow(r.stoneG,168);U.mkOutlet(r,1);setWater(r);
 var TX=122,TY=174;
 var mt=X.meter(api.ctl,'💧 Nước được gom');
 T(svg,262,150,'Pipe with holes',9.5,'start','pl');
 if(api.quiet){U.holedPipe(r.pipeG,TX,TY,110,10);mt.set(1,'100%');return;}
 var slot=R(svg,TX,TY,110,10,'none',3,1.8);slot.setAttribute('stroke','#ff8f1f');slot.setAttribute('stroke-dasharray','4 3');
 var g=G(svg);g.setAttribute('class','pdrag');U.holedPipe(g,0,0,110,10);var hit=R(g,-4,-8,118,26,'rgba(0,0,0,0.001)',4,0);
 var sx=246,sy=96;g.setAttribute('transform','translate('+sx+','+sy+')');var ok=false,hint=U.hint(svg,sx+55,sy+34);mt.set(0,'0%');
 X.note(api.ctl,'👈 Kéo ống có lỗ (bên phải) vào khe cam nét đứt ở đáy thùng, ngay dưới lớp sỏi.');
 var dr=drag(svg,g,{enabled:function(){return !ok;},start:function(){hint.style.display='none';},
  move:function(x,y,dx,dy,tx,ty){g.setAttribute('transform','translate('+(sx+tx).toFixed(1)+','+(sy+ty).toFixed(1)+')');},
  end:function(){var c=curT(g,sx,sy);if(Math.hypot(c[0]-TX,c[1]-TY)<22){ok=true;dr.off();slot.setAttribute('display','none');g.setAttribute('transform','translate('+TX+','+TY+')');api.msg('Ống đã vào đúng chỗ! Nước chảy qua các lỗ nhỏ vào trong ống. 💧','ok');
    var drops=[];for(var i=0;i<7;i++){var d=C(svg,TX+10+i*((110-20)/6),TY-8,1.8,'#a9805a',0);drops.push(d);}
    api.track(tween(2200,function(k){drops.forEach(function(d,i){var kk=clamp(k*1.6-i*.08,0,1);d.setAttribute('cy',(TY-12+kk*18).toFixed(1));d.setAttribute('opacity',kk>=1?0:1);});mt.set(k,Math.round(k*100)+'%');},function(){drops.forEach(function(d){if(d.parentNode)d.parentNode.removeChild(d);});api.msg('Nước đã được gom vào ống có lỗ ở đáy thùng.','ok');later(800,api.finish);},X.ease));return;}
   var x0=c[0],y0=c[1];api.track(tween(260,function(k,t){g.setAttribute('transform','translate('+lerp(x0,sx,t).toFixed(1)+','+lerp(y0,sy,t).toFixed(1)+')');},null,X.easeOut));api.msg('Chưa đúng chỗ. Đưa ống vào khe cam nét đứt ở đáy thùng nhé.','no');}});
 api.track(function(){dr.off();});};

/* ===== 7. ỐNG XẢ ===== */
S[6].act=function(api){var svg=api.svg;var r=U.xs(svg,{sand:60});pill(svg,6,110,'➡️ OUTLET PIPE');
 r.stones=U.stonesRow(r.stoneG,168);U.holedPipe(r.pipeG,122,174,110,10);setWater(r);
 var jug=G(svg);R(jug,40,200,56,22,'rgba(255,255,255,.4)',3,2.2);var jl=R(jug,42,220,52,0,'#8fd3ff',0,0);jl.setAttribute('stroke','none');
 var stream=L(svg,84,202,84,214,'#8fd3ff',3);stream.setAttribute('display','none');
 var mt=X.meter(api.ctl,'🫙 Nước trong lọ');
 function jset(k){var h=20*clamp(k,0,1);jl.setAttribute('y',(222-h).toFixed(1));jl.setAttribute('height',h.toFixed(1));}
 if(api.quiet){var o=U.mkOutlet(r,1);jset(1);mt.set(1,'100%');return;}
 var tilt=0,fill=0,done=false;U.mkOutlet(r,0);mt.set(0,'0%');jset(0);
 var sl=X.slider(api.ctl,{min:0,max:100,val:0,label:'Độ chúc xuống của ống xả',fmt:function(v){return v+'%';},input:function(v){tilt=v/100;U.mkOutlet(r,tilt);}});
 X.note(api.ctl,'👈 Kéo thanh trượt để hạ ống xả xuống. Nước chỉ chảy ra khi miệng ống <b>thấp hơn</b> mực nước trong bộ lọc.');
 api.track(loop(function(dt){if(done)return;var a=tilt*Math.PI,ty=178-24*Math.cos(a),tx=84-24*Math.sin(a);var flows=ty>=176;
  stream.setAttribute('display',flows?'':'none');if(flows){stream.setAttribute('x1',tx.toFixed(1));stream.setAttribute('x2',(tx*.2+84*.8).toFixed(1));stream.setAttribute('y1',ty.toFixed(1));stream.setAttribute('y2',(222-20*fill).toFixed(1));fill=Math.min(1,fill+dt*.28*(.5+tilt));jset(fill);mt.set(fill,Math.round(fill*100)+'%');
   if(fill>=1){done=true;stream.setAttribute('display','none');sl.lock(true);api.msg('Lọ đã đầy nước sạch. Ống xả hạ thấp thì nước chảy ra! ➡️','ok');later(900,api.finish);}}}));};

/* ===== 8. ỐNG DẪN XUỐNG THÙNG CHỨA ===== */
S[7].act=function(api){var svg=api.svg;var sy=U.system(svg,{top:.28,topCol:'#a9805a',filt:.7,filtCol:'#8fd3ff',stor:0,storCol:'#8fd3ff',noLink:true});pill(svg,6,130,'🛢️ STORAGE CONTAINER');
 var parts=[{d:'M0,0 L60,0',tx:100,ty:118,sx:252,sy:160},{d:'M0,0 L0,28',tx:100,ty:118,sx:326,sy:140}];
 var mt=X.meter(api.ctl,'🛢️ Nước trong thùng chứa');
 function pipeAt(p,pp){var g=G(p);PA(g,pp.d,null,9,INK);PA(g,pp.d,null,5,'#c3ccd4');return g;}
 if(api.quiet){parts.forEach(function(pp){var g=pipeAt(svg,pp);g.setAttribute('transform','translate('+pp.tx+','+pp.ty+')');});sy.stor.set(.7);sy.filt.set(.2);mt.set(.7,'70%');return;}
 var ring=parts.map(function(pp,i){var g=G(svg);PA(g,pp.d,null,7,'#ff8f1f').setAttribute('stroke-dasharray','8 6');g.setAttribute('transform','translate('+pp.tx+','+pp.ty+')');return g;});
 var placed=[false,false],n=0,hint=U.hint(svg,285,160),done=false;mt.set(0,'0%');
 X.note(api.ctl,'👈 Kéo 2 đoạn ống (một đoạn ngang, một đoạn đứng) vào các vị trí cam nét đứt để nối bộ lọc với thùng chứa.');
 parts.forEach(function(pp,i){var g=pipeAt(svg,pp);g.setAttribute('class','pdrag');var hit=R(g,-10,-10,pp.d.indexOf('L60')>0?80:20,pp.d.indexOf('L60')>0?20:48,'rgba(0,0,0,0.001)',3,0);g.setAttribute('transform','translate('+pp.sx+','+pp.sy+')');
  var dr=drag(svg,g,{start:function(){hint.style.display='none';},move:function(x,y,dx,dy,tx,ty){g.setAttribute('transform','translate('+(pp.sx+tx).toFixed(1)+','+(pp.sy+ty).toFixed(1)+')');},
   end:function(){var c=curT(g,pp.sx,pp.sy);if(Math.hypot(c[0]-pp.tx,c[1]-pp.ty)<20){placed[i]=true;dr.off();n++;ring[i].setAttribute('display','none');g.setAttribute('transform','translate('+pp.tx+','+pp.ty+')');api.msg('Đã nối '+n+'/2 đoạn ống. ✔','ok');
     if(n===2&&!done){done=true;api.msg('Ống đã nối! Nước đã lọc chảy xuống thùng chứa. 🛢️','ok');
      api.track(tween(2400,function(k){sy.stor.set(k*.7);sy.filt.set(.7-k*.5);mt.set(k*.7/.7,Math.round(k*100)+'%');},function(){later(700,api.finish);},X.ease));}return;}
    var x0=c[0],y0=c[1];api.track(tween(240,function(k,t){g.setAttribute('transform','translate('+lerp(x0,pp.sx,t).toFixed(1)+','+lerp(y0,pp.sy,t).toFixed(1)+')');},null,X.easeOut));api.msg('Chưa đúng chỗ. Đưa đoạn ống vào chỗ cam nét đứt giữa bộ lọc và thùng chứa.','no');}});
  api.track(function(){dr.off();});});};

/* ===== 9. VÒI LẤY NƯỚC ===== */
S[8].act=function(api){var svg=api.svg;var sy=U.system(svg,{top:.1,topCol:'#a9805a',filt:.1,filtCol:'#8fd3ff',stor:.8,storCol:'#8fd3ff'});pill(svg,6,100,'🪣 OUTLET TAP');
 var BX=56,BY=211;
 /* thước đo trên xô */
 var gx=14,gy=110,gh=80;R(svg,gx,gy,14,gh,'#fffdf6',3,2);var gz=R(svg,gx,gy+gh*.05,14,gh*.25,'#9be29b',0,0);gz.setAttribute('stroke','none');var gf=R(svg,gx,gy+gh,14,0,'#8fd3ff',0,0);gf.setAttribute('stroke','none');R(svg,gx,gy,14,gh,'none',3,2);
 T(svg,gx+7,gy-4,'Bucket',8.5,'middle','pl');
 function gset(k){var h=gh*clamp(k,0,1);gf.setAttribute('y',(gy+gh-h).toFixed(1));gf.setAttribute('height',h.toFixed(1));}
 var mt=X.meter(api.ctl,'🪣 Nước trong xô');
 var bk=U.bucket(svg,BX,BY,'#8fd3ff');
 if(api.quiet){gset(.82);mt.set(.82,'82%');return;}
 var ring=C(svg,BX,BY,16,'none',2);ring.setAttribute('stroke','#ff8f1f');ring.setAttribute('stroke-dasharray','3 3');
 var lvl=0,placed=false,btn=null,holding=false,done=false,sx=300,sy2=196,spill=0,hint=U.hint(svg,sx,sy2+26);
 bk.setAttribute('transform','translate('+sx+','+sy2+')');gset(0);mt.set(0,'0%');
 var stream=L(svg,56,203,56,214,'#8fd3ff',3);stream.setAttribute('display','none');
 X.note(api.ctl,'👈 Kéo cái xô vào ngay dưới vòi (vòng cam), rồi <b>nhấn giữ</b> nút “Mở vòi”. Thả tay khi nước lên đến vùng <b>xanh lá</b> (70–95%). Đừng để tràn!');
 var dr=drag(svg,bk,{enabled:function(){return !placed;},start:function(){hint.style.display='none';},move:function(x,y){bk.setAttribute('transform','translate('+clamp(x,10,350).toFixed(1)+','+clamp(y,100,214).toFixed(1)+')');},
  end:function(){var c=curT(bk,sx,sy2);if(Math.hypot(c[0]-BX,c[1]-BY)<22){placed=true;dr.off();ring.setAttribute('display','none');bk.setAttribute('transform','translate('+BX+','+BY+')');api.msg('Xô đã đúng chỗ. Giờ nhấn giữ nút “Mở vòi”.','ok');
    btn=X.button(api.ctl,'🚰 Mở vòi (nhấn giữ)','go');
    hold(btn,function(){holding=true;},function(){holding=false;if(done)return;var k=lvl;if(k>=.7&&k<=.95){done=true;btn.disabled=true;stream.setAttribute('display','none');api.msg('Thả đúng lúc! Xô đã đầy '+Math.round(k*100)+'% nước sạch. 🎉','ok');later(900,api.finish);}
     else if(k>0){api.msg(k<.7?'Mới '+Math.round(k*100)+'%, chưa đủ. Nhấn giữ tiếp để thêm nước (cần 70–95%).':'Hơi quá '+Math.round(k*100)+'%. Bấm giữ thử lại nhé.','no');if(k>.95){lvl=0;gset(0);mt.set(0,'0%');}}});return;}
   var x0=c[0],y0=c[1];api.track(tween(260,function(k,t){bk.setAttribute('transform','translate('+lerp(x0,sx,t).toFixed(1)+','+lerp(y0,sy2,t).toFixed(1)+')');},null,X.easeOut));api.msg('Đưa xô vào ngay dưới vòi (vòng cam bên trái).','no');}});
 api.track(function(){dr.off();});
 api.track(loop(function(dt){if(!placed||done)return;stream.setAttribute('display',holding?'':'none');if(holding){lvl+=dt*.3;if(lvl>=1.05){lvl=0;holding=false;stream.setAttribute('display','none');api.msg('Tràn ra ngoài rồi! 💦 Xô đã đổ hết, thử lại và thả sớm hơn.','no');}
  var v=Math.min(1,lvl);gset(v);mt.set(v,Math.round(v*100)+'%');sy.stor.set(.8-lvl*.1);}}));};

/* ===== 10. GHÉP 9 GIAI ĐOẠN ===== */
S[9].act=function(api){var svg=api.svg;R(svg,0,0,360,240,'#eaf4ff',0,0);
 var NM=SD.order.map(function(o){return o[0];}),GC=['#cfe9c8','#cfe9c8','#ffe9b3','#ffe9b3','#ffe9b3','#ffe9b3','#d9d4f0','#d9d4f0','#d9d4f0'];
 var N=9,cells=[];for(var i=0;i<N;i++){(function(i){var col=i%3,row=Math.floor(i/3),x=6+col*118,y=8+row*76;var g=G(svg);R(g,x,y,110,66,'#fffdf6',9,2).setAttribute('stroke-dasharray','5 4');var num=T(g,x+55,y+46,String(i+1),30,'middle','pl');num.style.fill='#c9d6e4';num.style.stroke='none';cells.push({x:x,y:y,num:num});})(i);}
 function fill(i,anim){var c=cells[i];c.num.style.display='none';var g=G(svg);R(g,c.x,c.y,110,66,GC[i],9,2.2);T(g,c.x+12,c.y+14,String(i+1),10.5,'middle','pl');T(g,c.x+55,c.y+40,SD.order[i][1],26,'middle','pl');T(g,c.x+55,c.y+60,NM[i],9,'middle','pl');
  if(anim){var cx=c.x+55,cy=c.y+33;api.track(tween(380,function(k,t){var s=1+Math.sin(t*Math.PI)*.2;g.setAttribute('transform','translate('+cx+','+cy+') scale('+s.toFixed(3)+') translate('+(-cx)+','+(-cy)+')');},null,X.easeOut));}}
 var m=X.meter(api.ctl,'🧩 Đã ghép');m.set(0,'0/'+N);
 if(api.quiet){for(var q=0;q<N;q++)fill(q,false);m.set(1,N+'/'+N);return;}
 var n=0,pool=[];for(var j=0;j<N;j++)pool.push(j);pool.sort(function(){return Math.random()-.5;});if(pool.every(function(v,i){return v===i;}))pool.reverse();
 var w=document.createElement('div');w.className='cards';
 pool.forEach(function(id){var b=document.createElement('button');b.type='button';b.className='btn alt';b.textContent=SD.order[id][1]+' '+SD.order[id][0];b.onclick=function(){if(b.disabled)return;
  if(id===n){n++;b.disabled=true;b.classList.add('done');fill(id,true);m.set(n/N,n+'/'+N);api.msg('Đúng! ✔ '+n+'/'+N,'ok');if(n===N)later(1100,api.finish);}
  else{api.msg('Chưa đúng. Giai đoạn tiếp theo (số '+(n+1)+') là gì? Nhớ lại: đổ nước → vòi → inlet → cát → sỏi → ống có lỗ → ống xả → thùng chứa → vòi lấy nước.','no');b.classList.add('shake');setTimeout(function(){b.classList.remove('shake');},350);}};w.appendChild(b);});
 api.ctl.appendChild(w);};
})();
