s=open('index.html',encoding='utf-8').read()
a=s.index("function kiln(cfg){")
b=s.index("S.push(kiln({ic:'🔥'")
new=r'''function kiln(cfg){return{ic:cfg.ic,vi:cfg.vi,en:cfg.en,why:cfg.why,task:cfg.task,s:cfg.s,hl:cfg.hl,link:cfg.link,sv:cfg.sv,vocab:cfg.vocab,tip:cfg.tip,
 build:function(g,done){
  var id='k'+Math.floor(Math.random()*1e6);
  var df=E('defs',{},g);
  var gr=E('linearGradient',{id:id+'s',x1:0,y1:0,x2:0,y2:1},df);E('stop',{offset:0,'stop-color':'#c9d2dc'},gr);E('stop',{offset:1,'stop-color':'#7c8794'},gr);
  var rg=E('radialGradient',{id:id+'g',cx:.5,cy:.85,r:.75},df);E('stop',{offset:0,'stop-color':'#ffd34a'},rg);E('stop',{offset:.45,'stop-color':'#ff7a1a'},rg);E('stop',{offset:1,'stop-color':'#7a1a05','stop-opacity':0},rg);
  var bg=E('linearGradient',{id:id+'m',x1:0,y1:1,x2:0,y2:0},df);E('stop',{offset:0,'stop-color':'#e5392c'},bg);E('stop',{offset:1,'stop-color':'#ffd34a'},bg);
  var fl=E('filter',{id:id+'f',x:'-50%',y:'-50%',width:'200%',height:'200%'},df);E('feGaussianBlur',{stdDeviation:2.2},fl);
  var kg=G(g,{});
  /* ống khói + khói */
  R(kg,214,22,28,56,'url(#'+id+'s)',3);R(kg,210,18,36,8,'#5b6570',2);
  var smoke=[];for(var i=0;i<4;i++){var c=E('circle',{cx:228,cy:16,r:7+i*2,fill:'#9aa5b1','class':'steam',opacity:0},kg);c.style.animationDelay=(i*.55)+'s';smoke.push(c);}
  /* thân lò */
  R(kg,16,66,250,134,'url(#'+id+'s)',12);
  R(kg,28,84,226,96,'#1b1210',8);
  var glow=R(kg,28,84,226,96,'url(#'+id+'g)',8);glow.setAttribute('stroke','none');glow.setAttribute('opacity',0);
  for(var r1=0;r1<4;r1++)for(var c1=0;c1<8;c1++)R(kg,22+c1*30+(r1%2)*0,70+r1*0,0,0,'none');
  /* gạch trên xe đẩy */
  var trol=G(kg,{});
  R(trol,50,168,182,8,'#3a3f46',2);C(trol,66,180,6,'#9aa5b1');C(trol,216,180,6,'#9aa5b1');
  var bs=[];for(var r=0;r<3;r++)for(var c=0;c<6;c++){bs.push(R(trol,54+c*29,150-r*20,27,18,'#9a6a4c',2));}
  var hot=[];bs.forEach(function(b){var h=R(trol,+b.getAttribute('x'),+b.getAttribute('y'),27,18,'#ffb13a',2);h.setAttribute('opacity',0);h.setAttribute('stroke','none');hot.push(h);});
  /* mỏ đốt + lửa */
  var fls=[];[56,92,128,164,200].forEach(function(x,i){R(kg,x-7,184,14,8,'#2b2118',2);var w=G(kg,{transform:'translate('+x+',184) scale(0)'});var f=flame(w,0,0,1.5,i%2?'b':'c');f.setAttribute('filter','url(#'+id+'f)');var f2=flame(w,0,0,1.5,i%2?'c':'b');fls.push(w);});
  /* tia nóng + tàn lửa */
  var heat=[];for(var h=0;h<5;h++){var p=E('path',{d:'M'+(54+h*44)+',150 q8,-12 0,-24 q-8,-12 0,-24',fill:'none',stroke:'#ffd34a','stroke-width':3,'stroke-linecap':'round',opacity:0,'class':'steam'},kg);p.style.animationDelay=(h*.3)+'s';heat.push(p);}
  var sp=[];for(var q=0;q<14;q++)sp.push(C(kg,0,0,1.8,'#ffd34a'));sp.forEach(function(x){x.setAttribute('stroke','none');x.setAttribute('opacity',0);});
  T(kg,141,60,'lò nung (kiln)','lbl');
  /* nhiệt kế */
  var max=1400,top=34,bot=186;function yT(t){return bot-(t/max)*(bot-top);}
  R(g,296,top-6,26,bot-top+22,'#fff',13);
  var tz=R(g,300,yT(cfg.hi),18,yT(cfg.lo)-yT(cfg.hi),'#6fd08c',0);tz.setAttribute('stroke','none');tz.setAttribute('opacity',.9);
  var merc=R(g,305,bot,8,0,'url(#'+id+'m)',3);merc.setAttribute('stroke','none');
  C(g,309,bot+10,11,'#e5392c');
  var mk=E('polygon',{points:'292,0 300,-5 300,5',fill:'#2b2118'},g);
  T(g,309,top-12,'°C','lbl');T(g,340,yT(cfg.hi)+4,cfg.hi+'','lbl');T(g,340,yT(cfg.lo)+4,cfg.lo+'','lbl');
  var bar=R(g,28,208,226,10,'#fff',5);var prog=R(g,28,208,0,10,'#f2b705',5);var bt2=T(g,141,232,'','cap');
  var v=valLine(),t=0,lit=false,busy=false;
  function sparks(k,on){sp.forEach(function(x,i){var ph=(k*3+i*.137)%1;x.setAttribute('cx',60+((i*43)%160));x.setAttribute('cy',178-ph*80);x.setAttribute('opacity',on?(1-ph)*.9:0);});}
  function show(){var inr=t>=cfg.lo&&t<=cfg.hi,k=t/max;
   merc.setAttribute('y',yT(t));merc.setAttribute('height',bot-yT(t));mk.setAttribute('transform','translate(0,'+yT(t)+')');
   v.textContent='🌡 '+t+' °C'+(inr?'  ✔ đúng vùng':t>cfg.hi?'  ⚠ quá nóng':t>0?'  chưa đủ nóng':'');v.style.color=inr?'#17713f':t>cfg.hi?'#a02a27':'#2b2118';
   var s=t>60?.5+k*1.4:0;fls.forEach(function(w,i){var x=[56,92,128,164,200][i];w.setAttribute('transform','translate('+x+',184) scale('+s+')');});
   glow.setAttribute('opacity',t>60?Math.min(1,k*1.4):0);heat.forEach(function(p){p.setAttribute('opacity',t>150?.8:0);});smoke.forEach(function(c){c.setAttribute('opacity',t>60?.5:0);});
   if(!lit){hot.forEach(function(h){h.setAttribute('opacity',Math.min(.75,Math.max(0,(t-300)/900)));});}
   sparks(0,t>400);}
  var sl=slider(0,max,10,0,function(x){t=x;show();});show();
  var b=btn('🔥 Bắt đầu nung','',function(){if(busy||lit)return;
   if(t<cfg.lo||t>cfg.hi){sNO();msg(t<cfg.lo?'Chưa đủ nóng, gạch vẫn mềm. Lò này phải từ '+cfg.lo+' đến '+cfg.hi+' °C. Kéo thanh lên vùng xanh.':'Nóng quá, gạch sẽ bị nứt. Lò này chỉ từ '+cfg.lo+' đến '+cfg.hi+' °C. Kéo thanh xuống vùng xanh.','no');kg.classList.remove('shake');void kg.getBoundingClientRect();kg.classList.add('shake');return;}
   busy=true;sl.disabled=true;b.disabled=true;sTick();msg('Đang nung...','ok');
   track(tween(4800,function(k){
    trol.setAttribute('transform','translate('+(-90*(1-Math.min(1,k*3))+0)+',0)');
    var kk=Math.max(0,(k-.15)/.85);bs.forEach(function(x){x.setAttribute('fill',mixc('#9a6a4c',cfg.end,kk));});
    hot.forEach(function(h,i){h.setAttribute('opacity',Math.min(.85,Math.sin(Math.min(1,kk)*Math.PI)*.85+kk*.1));});
    prog.setAttribute('width',226*k);bt2.textContent=k<.15?'Đẩy gạch vào lò...':k<.85?'Gạch đang được nung '+Math.round(k*100)+'%':'Gạch đã chín!';
    sparks(k*4,true);
   },function(){lit=true;hot.forEach(function(h){h.setAttribute('opacity',.12);});sOK();msg(cfg.ok,'ok');done();}));});
 }};}
'''
s=s[:a]+new+s[b:]
open('index.html','w',encoding='utf-8').write(s)
