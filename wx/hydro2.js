/* Bài 6 · Trạm thủy điện — giai đoạn 6–9 và bước ghép thứ tự */
(function(){
var X=window.PHYS,U=window.HYU;if(!X||!U)return;
var E=X.E,G=X.G,R=X.R,C=X.C,PA=X.PA,L=X.L,T=X.T,pill=X.pill,clamp=X.clamp,lerp=X.lerp,tween=X.tween,later=X.later,drag=X.drag,INK=X.INK;
var HY=U.HY,S=HY.steps,mk=U.mk,hint=U.hint,WIRE=U.WIRE;

/* ===== 6. TRUYỀN ĐIỆN LÊN LƯỚI ===== */
S[5].act=function(api){var svg=api.svg,B=mk(api,{hi:.8,gate:1,flow:80,w:420});pill(svg,6,78,'🔌 POWER GRID');
 var m=X.meter(api.ctl,'🏙️ Cửa sổ sáng đèn');m.set(0,'0/6');
 var SX=310,SY=96,full='M'+WIRE.map(function(p){return p.join(',');}).join(' L');
 var wire=PA(svg,'M288,113 L296,113 Q300,128 300,128',null,2.6,INK);
 var ring=C(svg,SX,SY,8,'none',2.4);ring.setAttribute('stroke','#ff8f1f');ring.setAttribute('stroke-dasharray','3 3');
 var plug=G(svg);plug.setAttribute('class','pdrag');R(plug,-7,-5,14,10,'#ff8f1f',3,2);L(plug,7,-2,12,-2,INK,2);L(plug,7,2,12,2,INK,2);
 var px=300,py=128;function put(){plug.setAttribute('transform','translate('+px.toFixed(1)+','+py.toFixed(1)+')');wire.setAttribute('d','M288,113 L296,113 Q'+((296+px)/2).toFixed(1)+','+(Math.max(113,py)+14).toFixed(1)+' '+(px-6).toFixed(1)+','+py.toFixed(1));}
 var pulses=[];for(var i=0;i<8;i++){var c=C(svg,0,0,3,'#ffe14a',1.2);c.setAttribute('display','none');pulses.push({el:c,s:i*U.LW/8});}
 function showAll(n){B.setLit(n);}
 if(api.quiet){wire.setAttribute('d',full);plug.setAttribute('transform','translate('+SX+','+SY+')');ring.setAttribute('display','none');showAll(6);B.step(0,0);m.set(1,'6/6');return;}
 put();var done=false,conn=false,arr=0,h=hint(svg,px+4,py+22);
 X.note(api.ctl,'👈 Kéo đầu phích cắm (màu cam) lên ổ trên cột điện (vòng cam nét đứt).');
 var dr=drag(svg,plug,{enabled:function(){return !conn;},start:function(){h.style.display='none';},move:function(x,y){px=clamp(x,292,350);py=clamp(y,70,150);put();},
  end:function(){if(Math.hypot(px-SX,py-SY)<18){conn=true;dr.off();px=SX;py=SY;plug.setAttribute('transform','translate('+SX+','+SY+')');wire.setAttribute('d',full);ring.setAttribute('display','none');api.msg('Đã nối vào lưới điện! ⚡','ok');}
   else{var x0=px,y0=py;api.track(tween(380,function(k,t){px=lerp(x0,300,t);py=lerp(y0,128,t)+Math.sin(t*Math.PI)*-8;put();},null,X.easeOut));api.msg('Cắm vào vòng cam trên cột điện nhé.','no');}}});api.track(function(){dr.off();});
 B.tick=function(dt,t){ring.setAttribute('r',(8+Math.sin(t*6)*1.6).toFixed(1));
  pulses.forEach(function(p){if(!conn){p.el.setAttribute('display','none');return;}p.s+=70*dt;if(p.s>=U.LW){p.s-=U.LW;arr++;var n=Math.min(6,arr);showAll(n);m.set(n/6,n+'/6');if(!done&&n>=6){done=true;api.msg('Điện đã đến thành phố! 🏙️','ok');later(800,api.finish);}}var q=U.ppt(WIRE,p.s);p.el.setAttribute('display','');p.el.setAttribute('cx',q[0].toFixed(1));p.el.setAttribute('cy',q[1].toFixed(1));});};
};

/* ===== 7. BAN ĐÊM: ĐÓNG CỬA LẤY NƯỚC ===== */
S[6].act=function(api){var svg=api.svg,B=mk(api,{hi:.7,gate:1,flow:75,w:420,lit:6,pump:true,wire:true});pill(svg,6,92,'🌙 NIGHT · INTAKE');
 var m=X.meter(api.ctl,'🌙 Trời tối');
 if(api.quiet){B.setNight(1);B.gate=0;B.flow=0;B.w=0;B.step(0,0);m.set(1,'100%');return;}
 var k=0,done=false,nt=X.note(api.ctl,'👈 Kéo mặt trời (góc trên bên phải) xuống thấp dần. Trời tối thì cửa lấy nước tự đóng lại.');
 var h=hint(svg,300,58);
 var dr=drag(svg,B.sunG,{start:function(){h.style.display='none';},move:function(x,y){k=clamp((y-34)/74,0,1);B.setNight(k);}});api.track(function(){dr.off();});
 B.tick=function(dt){if(k>.7)B.gate=Math.max(0,B.gate-dt*1.1);var tgt=B.gate>.12?B.gate*75:0;B.flow+=(tgt-B.flow)*Math.min(1,dt*2.5);B.w+=((B.gate>.12?420:0)-B.w)*Math.min(1,dt*1.2);m.set(k,Math.round(k*100)+'%');
  if(!done&&k>=.97&&B.gate<=.02){done=true;dr.off();api.msg('Trời tối, cửa lấy nước đã đóng. 🌙','ok');nt.innerHTML='✅ Ban đêm cửa lấy nước được đóng lại.';later(900,api.finish);}};
};

/* ===== 8. TUA-BIN ĐẢO CHIỀU ===== */
S[7].act=function(api){var svg=api.svg,B=mk(api,{night:1,gate:0,hi:.45,lo:.55,w:420,lit:6,pump:true,wire:true});pill(svg,6,84,'🔄 REVERSIBLE');
 var PX=181,PY=98,LEN=30;
 R(svg,138,52,86,54,'#eef1f4',6,2.4);T(svg,158,66,'GENERATE',7.5,'middle','pl');T(svg,206,66,'PUMP',7.5,'middle','pl');
 var arm=L(svg,PX,PY,PX,PY-LEN,INK,5);C(svg,PX,PY,6,'#6b7580',2);var knob=C(svg,PX,PY-LEN,7.5,'#ff8f1f',2.2);knob.setAttribute('class','pdrag');
 var m=X.meter(api.ctl,'🔄 Chiều quay');
 var kv=-1;function setL(v){kv=v;var a=v*40*Math.PI/180,tx=PX+Math.sin(a)*LEN,ty=PY-Math.cos(a)*LEN;arm.setAttribute('x2',tx.toFixed(1));arm.setAttribute('y2',ty.toFixed(1));knob.setAttribute('cx',tx.toFixed(1));knob.setAttribute('cy',ty.toFixed(1));}
 if(api.quiet){setL(1);B.w=-420;B.flow=-84;B.step(0,0);m.set(1,'ngược chiều');return;}
 setL(-1);var done=false,hold=0,h=hint(svg,PX-34,PY-LEN+30);
 var nt=X.note(api.ctl,'👈 Kéo núm cam sang phải (PUMP). Tua-bin có quán tính nên không đổi chiều ngay: nó chậm dần, dừng, rồi mới quay ngược.');
 var dr=drag(svg,knob,{start:function(){h.style.display='none';},move:function(x,y){var a=Math.atan2(x-PX,PY-y)*180/Math.PI;setL(clamp(a/40,-1,1));},
  end:function(){var to=kv>0?1:-1,v0=kv;api.track(tween(220,function(kk,t){setL(lerp(v0,to,t));},null,X.easeOut));}});api.track(function(){dr.off();});
 B.tick=function(dt){var tgt=-420*kv;B.w+=(tgt-B.w)*Math.min(1,dt*1.5);B.flow+=((B.w<-30?B.w*.2:0)-B.flow)*Math.min(1,dt*2);var rpm=B.w/6;m.set(clamp(Math.abs(rpm)/70,0,1),(rpm>=0?'⟳ ':'⟲ ')+Math.round(Math.abs(rpm))+' rpm');
  if(!done){if(B.w<-330){hold+=dt;if(hold>.9){done=true;dr.off();api.msg('Tua-bin đã quay ngược: sẵn sàng bơm nước! 🔄','ok');nt.innerHTML='✅ Tua-bin đảo chiều được dùng để bơm nước.';later(800,api.finish);}}else hold=0;}};
};

/* ===== 9. BƠM NƯỚC LÊN HỒ CAO ===== */
S[8].act=function(api){var svg=api.svg,B=mk(api,{night:1,gate:0,hi:.18,lo:.85,w:0,lit:6,pump:true,wire:true});pill(svg,6,84,'⬆️ PUMPING');
 var m=X.meter(api.ctl,'⬆️ Hồ trên cao');
 if(api.quiet){B.hi=.92;B.lo=.2;B.w=-420;B.flow=-85;B.step(0,0);m.set(.92,'92%');return;}
 var on=false,done=false;
 var b=X.button(api.ctl,'⬆️ Giữ để bơm nước','go');b.style.touchAction='none';api.track(X.hold(b,function(){on=true;},function(){on=false;}));
 X.note(api.ctl,'👈 Nhấn giữ nút. Nước bị bơm ngược lên dốc, đổ vào hồ cao qua đường nhỏ trong đập. Thả nút thì nước dừng.');
 B.tick=function(dt){var tw=on&&!done?-420:0,tf=on&&!done?-85:0;B.w+=(tw-B.w)*Math.min(1,dt*1.4);B.flow+=(tf-B.flow)*Math.min(1,dt*1.8);var q=-B.flow/85;B.hi=clamp(B.hi+q*.07*dt,0,1);B.lo=clamp(B.lo-q*.06*dt,0,1);m.set(B.hi,Math.round(B.hi*100)+'%');
  if(!done&&B.hi>=.9){done=true;on=false;api.msg('Hồ trên cao đã đầy lại, sẵn sàng phát điện vào ngày mai! ☀️','ok');later(1000,api.finish);}};
};

/* ===== 10. GHÉP 9 GIAI ĐOẠN ===== */
S[9].act=function(api){var svg=api.svg;R(svg,0,0,360,240,'#f5efe1',0,0);
 var NM=['River','Intake open','Flow down','Turbine','Generator','Power lines','Intake closed','Reverse','Pump up'],GC=['#c9e3f7','#ffe9b3','#ffe9b3','#ffe9b3','#ffe9b3','#ffe9b3','#d9d4f0','#d9d4f0','#d9d4f0'];
 var cells=[];for(var i=0;i<9;i++){(function(i){var col=i%3,row=Math.floor(i/3),x=10+col*115,y=10+row*74;var g=G(svg);R(g,x,y,105,66,'#fffdf6',9,2).setAttribute('stroke-dasharray','5 4');var num=T(g,x+52.5,y+46,String(i+1),32,'middle','pl');num.style.fill='#d8cdb4';num.style.stroke='none';cells.push({x:x,y:y,num:num});})(i);}
 function fill(i,anim){var c=cells[i];c.num.style.display='none';var g=G(svg);R(g,c.x,c.y,105,66,GC[i],9,2.2);T(g,c.x+11,c.y+14,String(i+1),11,'middle','pl');T(g,c.x+52.5,c.y+40,HY.order[i][1],28,'middle','pl');T(g,c.x+52.5,c.y+60,NM[i],9.5,'middle','pl');
  if(anim){var cx=c.x+52.5,cy=c.y+33;api.track(tween(380,function(k,t){var s=1+Math.sin(t*Math.PI)*.2;g.setAttribute('transform','translate('+cx+','+cy+') scale('+s.toFixed(3)+') translate('+(-cx)+','+(-cy)+')');},null,X.easeOut));}}
 var m=X.meter(api.ctl,'🧩 Đã ghép');m.set(0,'0/9');
 if(api.quiet){for(var q=0;q<9;q++)fill(q,false);m.set(1,'9/9');return;}
 var n=0,N=9,pool=[];for(var j=0;j<N;j++)pool.push(j);pool.sort(function(){return Math.random()-.5;});if(pool.every(function(v,i){return v===i;}))pool.reverse();
 var w=document.createElement('div');w.className='cards';
 pool.forEach(function(id){var b=document.createElement('button');b.type='button';b.className='btn alt';b.textContent=HY.order[id][1]+' '+HY.order[id][0];b.onclick=function(){if(b.disabled)return;
  if(id===n){n++;b.disabled=true;b.classList.add('done');fill(id,true);m.set(n/N,n+'/'+N);api.msg('Đúng! ✔ '+n+'/'+N,'ok');if(n===N)later(1100,api.finish);}
  else{api.msg('Chưa đúng. Giai đoạn tiếp theo (số '+(n+1)+') là gì? Nhớ lại: sông → hồ → cửa lấy nước → ống → tua-bin → …','no');b.classList.add('shake');setTimeout(function(){b.classList.remove('shake');},350);}};w.appendChild(b);});
 api.ctl.appendChild(w);
};
})();
