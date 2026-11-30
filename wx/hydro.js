/* Bài 6 · Trạm thủy điện (hydroelectric power station) — 9 giai đoạn tương tác + bước ghép thứ tự.
   hydro.js: cấu hình + bộ vẽ chung (window.HYU) + giai đoạn 1–5. hydro2.js: giai đoạn 6–9 + bước ghép. */
(function(){
var X=window.PHYS;if(!X||!window.wxMount)return;X.css();
var E=X.E,G=X.G,R=X.R,C=X.C,EL=X.EL,P=X.P,PA=X.PA,L=X.L,T=X.T,pill=X.pill,clamp=X.clamp,lerp=X.lerp,tween=X.tween,loop=X.loop,later=X.later,drag=X.drag,INK=X.INK;

var HY={id:'hydro',key:'wx-hydro-draft',ic:'💧',title:'Trạm thủy điện',sub:'Hydroelectric power station',
 intro:{big:'💧 Bài này em sẽ học cách một trạm thủy điện hoạt động',why:'Trạm này làm việc theo một chu trình có 9 giai đoạn: ban ngày thì phát điện, ban đêm thì bơm nước ngược lên hồ cao. Chia làm 3 nhóm:',
  stages:[['Tích nước','nước sông chảy vào hồ chứa trên cao, đập giữ nước lại.'],['Ban ngày: phát điện','mở cửa lấy nước, nước chảy xuống ống, quay tua-bin, máy phát tạo ra điện, đường dây đưa điện lên lưới quốc gia.'],['Ban đêm: bơm nước lên','đóng cửa lấy nước, tua-bin đảo chiều và bơm nước từ hồ thấp trở lại hồ cao.']]},
 steps:[
 {ic:'🏞️',t:'Sông chảy vào hồ chứa',e:'river',why:'Nước từ sông chảy vào một hồ chứa nằm trên cao (high-level reservoir). Đập (dam) giữ nước lại để dành dùng.',
  task:'Kéo thanh trượt để cho nước sông chảy vào hồ. Chờ mực nước dâng lên gần đầy.',
  en:'<mark>First</mark>, water from a river <mark>flows into</mark> <mark>a high-level reservoir</mark> behind a dam.',vi:'Đầu tiên, nước từ một con sông chảy vào hồ chứa mực nước cao phía sau đập.',
  vocab:[['river','con sông'],['reservoir','hồ chứa'],['dam','đập'],['flow into','chảy vào']],
  tip:'“flow” là nội động từ nên KHÔNG dùng bị động: water flows into … (không viết “is flowed into”).'},
 {ic:'🚪',t:'Mở cửa lấy nước',e:'intake',why:'Ban ngày, cửa lấy nước (intake) ở chân đập được mở để nước từ hồ chảy vào ống dẫn.',
  task:'Kéo tay nắm cửa màu cam lên để mở cửa lấy nước.',
  en:'<mark>During the day</mark>, the intake <mark>is opened</mark>, <mark>allowing water to flow</mark> into a pipe.',vi:'Vào ban ngày, cửa lấy nước được mở, cho phép nước chảy vào một ống dẫn.',
  vocab:[['intake','cửa lấy nước'],['during the day','vào ban ngày'],['open','mở'],['allow … to …','cho phép … làm …']],
  tip:'“is open” = đang ở trạng thái mở; “is opened” = được mở (hành động). Hình ghi “Day: open”, nên viết “the intake is open” cũng đúng.'},
 {ic:'⬇️',t:'Nước chảy xuống ống',e:'pipe',why:'Nước chảy xuống theo ống dốc đến trạm phát điện. Hồ càng cao thì nước càng chảy nhanh, vì trọng lực kéo nước xuống.',
  task:'Kéo thanh trượt “mực nước hồ”: mực càng cao, nước chảy càng nhanh. Làm cho nước chảy thật mạnh đến trạm.',
  en:'<mark>The water then flows down</mark> <mark>a long pipe</mark> <mark>to the power station</mark>.',vi:'Sau đó, nước chảy xuống một ống dài đến trạm phát điện.',
  vocab:[['pipe','ống dẫn'],['power station','trạm phát điện'],['flow down','chảy xuống'],['gravity','trọng lực']],
  tip:'flow DOWN a pipe TO the power station. Chú ý giới từ: down (xuống dọc theo), to (đến).'},
 {ic:'🌀',t:'Nước quay tua-bin',e:'turbine',why:'Dòng nước mạnh đẩy các cánh tua-bin (turbine) quay. Quay quá chậm thì không đủ điện, quá nhanh thì máy hỏng.',
  task:'Kéo thanh trượt “lưu lượng nước” để tua-bin quay vào vùng xanh (vừa đủ) rồi giữ ổn định.',
  en:'<mark>The flowing water spins</mark> <mark>a turbine</mark> <mark>inside the power station</mark>.',vi:'Dòng nước chảy làm một tua-bin bên trong trạm phát điện quay.',
  vocab:[['turbine','tua-bin'],['spin','quay'],['flowing water','nước đang chảy'],['inside','bên trong']],
  tip:'Chủ động: Water spins a turbine. Bị động: A turbine is spun by water. Chọn chủ động nếu muốn nhấn vào nước.'},
 {ic:'⚡',t:'Máy phát điện',e:'generator',why:'Trục tua-bin làm máy phát điện (generator) quay và tạo ra điện.',
  task:'Tự quay bánh xe máy phát bằng cách kéo tròn quanh trục. Quay đủ nhanh thì cả 3 bóng đèn sáng.',
  en:'<mark>The turbine drives a generator</mark>, <mark>and electricity is produced</mark>.',vi:'Tua-bin làm máy phát điện hoạt động, và điện được tạo ra.',
  vocab:[['generator','máy phát điện'],['produce','tạo ra'],['electricity','điện'],['drive','dẫn động, làm chạy']],
  tip:'electricity là danh từ không đếm: không thêm -s, không viết “an electricity”.'},
 {ic:'🔌',t:'Truyền điện lên lưới',e:'grid',why:'Điện theo đường dây (power lines) đi đến lưới điện quốc gia (national grid) để cấp cho thành phố.',
  task:'Kéo đầu phích cắm từ máy phát đến cột điện. Cắm đúng ổ thì điện chạy dọc dây và thắp sáng thành phố.',
  en:'<mark>The electricity is then transmitted</mark> <mark>through power lines</mark> <mark>to the national grid</mark>.',vi:'Sau đó, điện được truyền qua đường dây đến lưới điện quốc gia.',
  vocab:[['power line','đường dây điện'],['national grid','lưới điện quốc gia'],['transmit','truyền tải'],['through','qua']],
  tip:'“the national grid” có the; “power lines” số nhiều thì không có the khi nói chung.'},
 {ic:'🌙',t:'Ban đêm: đóng cửa lấy nước',e:'night',why:'Ban đêm nhu cầu dùng điện thấp. Trạm chuyển sang chế độ khác: cửa lấy nước được đóng lại.',
  task:'Kéo mặt trời xuống chân trời để trời tối. Cửa lấy nước sẽ tự đóng lại.',
  en:'<mark>At night</mark>, the intake <mark>is closed</mark>.',vi:'Vào ban đêm, cửa lấy nước được đóng lại.',
  vocab:[['at night','vào ban đêm'],['close','đóng'],['closed','đã đóng'],['day / night','ngày / đêm']],
  tip:'Ban đêm là AT night (không dùng “in the night”). Ban ngày: during the day / in the daytime.'},
 {ic:'🔄',t:'Tua-bin đảo chiều',e:'reverse',why:'Tua-bin này đặc biệt (reversible turbines): ban đêm chúng quay ngược lại để bơm nước lên cao, dùng điện lấy từ lưới.',
  task:'Gạt cần từ GENERATE sang PUMP: tua-bin sẽ chậm lại, dừng rồi quay ngược chiều.',
  en:'<mark>The reversible turbines are then used</mark> <mark>to pump water</mark>.',vi:'Sau đó, các tua-bin đảo chiều được dùng để bơm nước.',
  vocab:[['reversible','có thể đảo chiều'],['pump','bơm'],['use … to …','dùng … để …'],['switch','chuyển, gạt']],
  tip:'be used to + V (được dùng để làm gì). Khác với used to + V (đã từng) và be used to + V-ing (quen với).'},
 {ic:'⬆️',t:'Bơm nước lên hồ cao',e:'pump',why:'Nước được bơm ngược lên theo ống dốc, đổ trở lại hồ chứa trên cao. Hôm sau lại dùng để phát điện.',
  task:'Nhấn giữ nút “Bơm” cho nước chạy ngược lên dốc, đến khi hồ trên cao đầy trở lại. Thả nút thì nước dừng.',
  en:'<mark>Water is pumped</mark> from the low-level reservoir <mark>back into the high-level reservoir</mark>.',vi:'Nước được bơm từ hồ chứa mực thấp trở lại hồ chứa mực cao.',
  vocab:[['pump … into …','bơm … vào …'],['low-level reservoir','hồ chứa mực thấp'],['back into','trở lại vào'],['cycle','chu trình']],
  tip:'from … back into …: từ đâu trở lại vào đâu. “back” đứng trước giới từ.'},
 {ic:'🧩',t:'Ghép 9 giai đoạn',e:'overview',order:true,orderScene:function(){return '';},
  why:'Cả chu trình có 9 giai đoạn. Em hãy sắp xếp lại cho đúng thứ tự.',
  task:'Bấm các thẻ theo đúng thứ tự từ giai đoạn 1 đến 9.',
  en:'<mark>Overall</mark>, the process has <mark>nine stages</mark>: water generates electricity <mark>during the day</mark> and <mark>is pumped back up</mark> to the high-level reservoir <mark>at night</mark>.',
  vi:'Nhìn chung, quy trình có chín giai đoạn: ban ngày nước tạo ra điện, ban đêm nước được bơm ngược lên hồ chứa mực cao.',
  vocab:[['overall','nhìn chung'],['nine stages','chín giai đoạn'],['generate','tạo ra (điện)'],['pump back up','bơm ngược lên']],
  tip:'Overview = số giai đoạn + ý chính (ngày phát điện, đêm bơm nước). Không kể từng bước nhỏ trong Overview.'}],
 order:[['River flows into reservoir','🏞️'],['Intake opens (day)','🚪'],['Water flows down pipe','⬇️'],['Turbine spins','🌀'],['Generator makes electricity','⚡'],['Power lines to grid','🔌'],['Intake closes (night)','🌙'],['Turbines reverse','🔄'],['Water pumped up','⬆️']],
 fin:{big:'🎉 Em đã hiểu cách trạm thủy điện hoạt động!',why:'Đọc lại các câu: mỗi câu là một giai đoạn, có <b>từ nối</b> (First, Then, During the day, At night, Finally) và <b>thể bị động</b>.'},
 prompt:'The diagram below shows how a hydroelectric power station works. It generates electricity during the day and pumps water back up at night.<br><br>Summarise the information by selecting and reporting the main features.',
 frame:['Mở bài: The diagram illustrates how a hydroelectric power station works.',
  'Overview: Overall, the process has nine stages. During the day, water generates electricity, and at night it is pumped back up to the high-level reservoir.',
  'Thân bài 1 (ban ngày): First, water from a river flows into a high-level reservoir behind a dam. During the day, the intake is opened and the water flows down a pipe to the power station, where it spins a turbine. The turbine drives a generator, and the electricity is transmitted through power lines to the national grid.',
  'Thân bài 2 (ban đêm): At night, the intake is closed. The reversible turbines are then used to pump water from the low-level reservoir back into the high-level reservoir.'],
 kv:{},img:'wx/img/process-hydro.jpg',imgBottom:true};
window.WX_HYDRO=HY;
var S=HY.steps;

/* ================= bộ vẽ trạm thuỷ điện dùng chung ================= */
var uidH=0;
var PD=[[100,128],[130,128],[236,180],[306,180]];
var PU=[[306,180],[236,180],[130,128],[121,128],[121,104],[101,104]];
var WIRE=[[288,113],[296,113],[304,104],[310,96],[334,96],[340,102],[342,106]];
function plen(p){var s=0;for(var i=1;i<p.length;i++)s+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return s;}
function ppt(p,s){for(var i=1;i<p.length;i++){var l=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);if(s<=l||i===p.length-1){var k=clamp(s/l,0,1);return [lerp(p[i-1][0],p[i][0],k),lerp(p[i-1][1],p[i][1],k)];}s-=l;}return p[p.length-1];}
var LD=plen(PD),LU=plen(PU),LW=plen(WIRE);
function mk(api,o){o=o||{};var svg=api.svg,id='hy'+(uidH++),d=E('defs',null,svg);
 var B={hi:o.hi==null?.9:o.hi,lo:o.lo==null?.3:o.lo,gate:o.gate||0,ang:0,w:o.w||0,flow:o.flow||0,night:o.night||0,lit:o.lit||0,sun:true};
 var g1=E('linearGradient',{id:id+'s',x1:0,y1:0,x2:0,y2:1},d);E('stop',{offset:0,'stop-color':'#bfe8ff'},g1);E('stop',{offset:1,'stop-color':'#f4fbff'},g1);
 var g2=E('linearGradient',{id:id+'w',x1:0,y1:0,x2:0,y2:1},d);E('stop',{offset:0,'stop-color':'#8fd6ff'},g2);E('stop',{offset:1,'stop-color':'#3f9be0'},g2);
 var c1=E('clipPath',{id:id+'c1'},d);E('path',{d:'M0,40 L0,100 Q30,108 60,122 Q88,132 100,134 L100,40Z'},c1);
 var c2=E('clipPath',{id:id+'c2'},d);E('rect',{x:306,y:130,width:54,height:68},c2);
 R(svg,0,0,360,240,'url(#'+id+'s)',0,0);
 PA(svg,'M0,150 Q60,112 130,140 Q200,104 280,138 Q330,120 360,134 L360,210 L0,210Z','#b9dd9b',1.8);
 var nov=R(svg,0,0,360,240,'#0d1b3d',0,0);nov.setAttribute('opacity',0);nov.style.pointerEvents='none';
 var stars=G(svg);stars.setAttribute('opacity',0);stars.style.pointerEvents='none';[[30,20],[70,40],[110,14],[150,34],[190,18],[230,44],[270,16],[320,52],[345,22],[20,60],[95,60],[205,66]].forEach(function(p){C(stars,p[0],p[1],1.3,'#fff',0);});
 var sunG=G(svg);C(sunG,0,0,11,'#ffd84a',2);for(var i=0;i<10;i++){var a=i*Math.PI/5;L(sunG,Math.cos(a)*15,Math.sin(a)*15,Math.cos(a)*20,Math.sin(a)*20,'#f5b800',2.2);}
 var moonG=G(svg);PA(moonG,'M0,-11 A11,11 0 1,0 0,11 A8,8 0 1,1 0,-11Z','#fff3a8',1.8);
 /* hồ trên cao */
 var river=null;
 var hiG=G(svg);hiG.setAttribute('clip-path','url(#'+id+'c1)');var hiW=R(hiG,0,70,100,80,'url(#'+id+'w)',0,0);
 var wave=G(hiG);PA(wave,'M-24,0 q6,-3 12,0 t12,0 t12,0 t12,0 t12,0 t12,0 t12,0 t12,0 t12,0 t12,0 t12,0 t12,0 t12,0 t12,0',null,2.4,'#e8f7ff');
 /* mỏm đất + sông */
 PA(svg,'M0,100 Q30,108 60,122 Q88,132 100,134 L130,134 L236,186 L300,198 L360,198 L360,240 L0,240Z','#a47a4f',2.2);
 PA(svg,'M2,101 Q30,108 60,122 Q88,132 100,134 L130,134 L236,186 L300,198 L358,198',null,3.6,'#6fb04b');
 PA(svg,'M0,46 L18,50 L25,58 L25,100 L0,100Z','#a47a4f',2.2);PA(svg,'M0,46 L18,50 L25,58',null,3.6,'#6fb04b');
 if(o.river){PA(svg,'M0,43 L16,47 L25,55',null,8,INK);PA(svg,'M0,43 L16,47 L25,55',null,5,'#7cc9f5');}
 var falls=[];if(o.river)for(var f=0;f<7;f++)falls.push(C(svg,26,60,2.4,'#7cc9f5',1));
 /* đập + cửa lấy nước */
 PA(svg,'M98,54 L118,54 L126,134 L98,134Z','#b0b5ba',2.4);for(var q=0;q<9;q++)C(svg,102+(q%3)*6,66+Math.floor(q/3)*18,.9,'#8a9096',0);
 R(svg,105,76,8,62,'#4a525a',1,0);
 /* trạm điện */
 R(svg,240,98,56,100,'#b9bec4',3,2.4);PA(svg,'M296,152 L306,152 L306,198 L296,198Z','#b0b5ba',2.2);
 /* ống dẫn */
 var pd='M'+PD.map(function(p){return p.join(',');}).join(' L');
 PA(svg,pd,null,13,INK);PA(svg,pd,null,9,'#e4f2fb');var pw=PA(svg,pd,null,9,'#79c4f2');pw.setAttribute('opacity',0);
 var pump=null;if(o.pump){var pud='M121,128 L121,104 L101,104';PA(svg,pud,null,8,INK);PA(svg,pud,null,4.6,'#e4f2fb');}
 var dots=[];for(var n=0;n<16;n++){var c=C(svg,0,0,3.2,'#4fb2ee',1);c.setAttribute('display','none');dots.push(c);}
 /* tua-bin + máy phát */
 R(svg,248,104,40,18,'#fff',3,2);var gring=G(svg);C(gring,0,0,5.5,'#fff',1.6);L(gring,-4,0,4,0,INK,1.8);L(gring,0,-4,0,4,INK,1.8);gring.setAttribute('transform','translate(255,113)');T(svg,275,116,'Generator',6.5,'middle','pl');
 R(svg,266,122,4,46,'#9aa5b0',1,1.4);
 C(svg,268,180,16,'#fff',2.4);var bl=G(svg);for(var b=0;b<6;b++){var a2=b*Math.PI/3;L(bl,0,0,Math.cos(a2)*12,Math.sin(a2)*12,'#5b6670',3.4);}C(bl,0,0,3.2,INK,0);bl.setAttribute('transform','translate(268,180)');
 /* hồ thấp */
 var loG=G(svg);loG.setAttribute('clip-path','url(#'+id+'c2)');var loW=R(loG,306,170,54,40,'url(#'+id+'w)',0,0);var wave2=G(loG);PA(wave2,'M300,0 q6,-3 12,0 t12,0 t12,0 t12,0 t12,0 t12,0 t12,0',null,2.4,'#e8f7ff');
 PA(svg,'M296,152 L306,152 L306,198 L296,198Z',null,2.2);
 /* cổng thép */
 var gate=G(svg);R(gate,106,98,6,38,'#ffd54a',1.6,2);C(gate,109,96,5.5,'#ff8f1f',2);
 /* cột điện + thành phố */
 var wires=[];PA(svg,'M310,134 L322,94 L334,134',null,2.2);L(svg,306,96,338,96,INK,3);L(svg,314,114,330,114,INK,2);L(svg,318,104,326,104,INK,2);
 var wirePath='M'+WIRE.map(function(p){return p.join(',');}).join(' L');var wireE=null;
 if(o.wire){wireE=PA(svg,wirePath,null,2.2,INK);}
 var wins=[];[[336,106,26],[348,98,34]].forEach(function(bd){R(svg,bd[0],bd[1],12,bd[2],'#8e99a3',1.5,2);for(var w=0;w<3;w++){var r=R(svg,bd[0]+4,bd[1]+5+w*9,4,5,'#3b4752',0,0);wins.push(r);}});
 /* nhãn */
 [['Dam',108,48],['High-level',56,84],['reservoir',56,93],['Intake',124,152],['Power station',268,92],['National grid',328,88],['Low-level',333,175],['reservoir',333,184]].forEach(function(t){T(svg,t[1],t[2],t[0],8,'middle','pl');});
 var dotLen=function(){return B.flow>=0?LD:LU;};var sd=[];for(var k=0;k<16;k++)sd.push(k*LD/16);var sparks=[];
 B.svg=svg;B.id=id;B.gateEl=gate;B.sunG=sunG;B.wins=wins;B.wireEl=wireE;B.bl=bl;B.gring=gring;B.hiW=hiW;
 B.setNight=function(k){B.night=k;nov.setAttribute('opacity',(.78*k).toFixed(3));stars.setAttribute('opacity',clamp((k-.25)/.75,0,1).toFixed(3));sunG.setAttribute('transform','translate(300,'+lerp(34,108,k).toFixed(1)+')');sunG.setAttribute('opacity',(1-.85*k).toFixed(2));moonG.setAttribute('transform','translate(62,'+lerp(112,36,k).toFixed(1)+')');moonG.setAttribute('opacity',clamp(k*1.3,0,1).toFixed(2));};
 B.setLit=function(n){B.lit=n;wins.forEach(function(w,i){w.setAttribute('fill',i<n?'#ffe36b':'#3b4752');});};
 B.step=function(dt,t){B.ang+=B.w*dt;var a=(B.ang%360).toFixed(1);bl.setAttribute('transform','translate(268,180) rotate('+a+')');gring.setAttribute('transform','translate(255,113) rotate('+a+')');
  var ys=lerp(116,58,clamp(B.hi,0,1));hiW.setAttribute('y',ys.toFixed(1));hiW.setAttribute('height',(150-ys).toFixed(1));wave.setAttribute('transform','translate('+(((t||0)*14)%24).toFixed(1)+','+ys.toFixed(1)+')');
  var ys2=lerp(190,152,clamp(B.lo,0,1));loW.setAttribute('y',ys2.toFixed(1));loW.setAttribute('height',(210-ys2).toFixed(1));wave2.setAttribute('transform','translate('+(((t||0)*-12)%24).toFixed(1)+','+ys2.toFixed(1)+')');
  gate.setAttribute('transform','translate(0,'+(-20*clamp(B.gate,0,1)).toFixed(1)+')');
  var sp=B.flow,vis=Math.abs(sp)>2,pts=sp>=0?PD:PU,len=sp>=0?LD:LU;pw.setAttribute('opacity',(clamp(Math.abs(sp)/60,0,1)*(sp>=0?.75:0)).toFixed(2));
  for(var i=0;i<16;i++){sd[i]=((sd[i]+sp*dt)%LD+LD)%LD;var c=dots[i];if(!vis){c.setAttribute('display','none');continue;}var s=sd[i]*len/LD,p=ppt(pts,s);c.setAttribute('display','');c.setAttribute('cx',p[0].toFixed(1));c.setAttribute('cy',p[1].toFixed(1));}
  falls.forEach(function(c,i){if(!B.river){c.setAttribute('display','none');return;}var ph=(((t||0)*1.1+i/falls.length)%1),yy=lerp(60,ys,ph*ph);c.setAttribute('display',yy<ys?'':'none');c.setAttribute('cx',(27+Math.sin(i*7)*1.5).toFixed(1));c.setAttribute('cy',yy.toFixed(1));});
  if(B.tick)B.tick(dt,t||0);};
 B.river=!!o.river;
 B.setNight(B.night);B.setLit(B.lit);B.step(0,0);
 if(!api.quiet)api.track(loop(function(dt,t){B.step(dt,t);}));
 return B;}
function hint(svg,x,y){var h=T(svg,x,y,'👆',20,'middle','pl');h.setAttribute('class','ppulse');h.style.pointerEvents='none';return h;}
window.HYU={mk:mk,hint:hint,PD:PD,PU:PU,WIRE:WIRE,LW:LW,ppt:ppt,plen:plen,HY:HY};

/* ===== 1. SÔNG → HỒ CHỨA ===== */
S[0].act=function(api){var B=mk(api,{river:true,hi:.14,lo:.3});pill(api.svg,6,92,'🏞️ RIVER → RESERVOIR');
 var m=X.meter(api.ctl,'💧 Mực nước hồ');
 if(api.quiet){B.hi=.92;B.step(0,0);m.set(.92,'92%');return;}
 var inflow=0,done=false;
 var sl=X.slider(api.ctl,{min:0,max:100,val:0,label:'Lượng nước từ sông',fmt:function(v){return v+'%';},input:function(v){inflow=v;}});
 X.note(api.ctl,'👈 Kéo thanh trượt sang phải để cho nước chảy vào hồ. Nước dâng dần vì hồ có thể tích lớn.');
 B.tick=function(dt){B.hi=clamp(B.hi+(inflow/100)*.075*dt-.002*dt,0,1);m.set(B.hi,Math.round(B.hi*100)+'%');if(!done&&B.hi>=.9){done=true;sl.lock(true);api.msg('Hồ đã đầy! Đập giữ nước lại. 🏞️','ok');later(900,api.finish);}};
};

/* ===== 2. MỞ CỬA LẤY NƯỚC ===== */
S[1].act=function(api){var B=mk(api,{hi:.9,gate:0});pill(api.svg,6,66,'🚪 INTAKE');
 var m=X.meter(api.ctl,'🚪 Cửa mở');
 if(api.quiet){B.gate=1;B.flow=70;B.step(0,0);m.set(1,'100%');return;}
 var nt=X.note(api.ctl,'👈 Kéo tay nắm tròn màu cam (trên đập) lên trên. Mở càng cao, nước chảy vào ống càng nhiều.');
 var h=hint(api.svg,134,92),g0=0,done=false,held=0;
 var dr=drag(api.svg,B.gateEl,{start:function(){g0=B.gate;h.style.display='none';},move:function(x,y,dx,dy,tx,ty){B.gate=clamp(g0-ty/20,0,1);}});api.track(function(){dr.off();});
 B.tick=function(dt){var tgt=B.gate>.12?B.gate*75:0;B.flow+=(tgt-B.flow)*Math.min(1,dt*2.2);m.set(B.gate,Math.round(B.gate*100)+'%');
  if(!done&&B.gate>=.97){held+=dt;if(held>1.2){done=true;dr.off();api.msg('Cửa đã mở, nước chảy vào ống!','ok');nt.innerHTML='✅ Ban ngày cửa lấy nước được mở.';later(700,api.finish);}}};
};

/* ===== 3. NƯỚC CHẢY XUỐNG ỐNG ===== */
S[2].act=function(api){var B=mk(api,{hi:.45,gate:1,flow:0});pill(api.svg,6,92,'⬇️ DOWN THE PIPE');
 var m=X.meter(api.ctl,'🌊 Tốc độ nước');
 if(api.quiet){B.hi=.85;B.flow=110;B.step(0,0);m.set(.9,'9 m/s');return;}
 var lev=45,done=false,hold=0;
 var sl=X.slider(api.ctl,{min:10,max:100,val:45,label:'Mực nước hồ',fmt:function(v){return v+'%';},input:function(v){lev=v;}});
 X.note(api.ctl,'👈 Kéo thanh trượt để nâng mực nước. Nước ở cao hơn thì bị trọng lực kéo xuống mạnh hơn.');
 B.tick=function(dt){B.hi+=(lev/100-B.hi)*Math.min(1,dt*2);var tgt=Math.pow(lev/100,1.3)*135;B.flow+=(tgt-B.flow)*Math.min(1,dt*1.6);var k=clamp(B.flow/120,0,1);m.set(k,(B.flow/12).toFixed(1)+' m/s');
  if(!done&&B.flow>=105){hold+=dt;if(hold>1.6){done=true;sl.lock(true);api.msg('Nước chảy đủ mạnh đến trạm!','ok');later(700,api.finish);}}else hold=Math.max(0,hold-dt);};
};

/* ===== 4. NƯỚC QUAY TUA-BIN ===== */
S[3].act=function(api){var B=mk(api,{hi:.8,gate:1,flow:80,w:0});pill(api.svg,6,76,'🌀 TURBINE');
 var m=X.meter(api.ctl,'🌀 Tốc độ quay');
 if(api.quiet){B.w=420;B.step(0,0);m.set(.6,'70 rpm');return;}
 var q=0,done=false,hold=0;
 var sl=X.slider(api.ctl,{min:0,max:100,val:0,label:'Lưu lượng nước',fmt:function(v){return v+'%';},input:function(v){q=v;}});
 var nt=X.note(api.ctl,'👈 Kéo thanh trượt để tua-bin quay vào vùng <b>vừa đủ</b> (từ 55 đến 80 vòng/phút) rồi giữ 2 giây.');
 B.tick=function(dt){B.flow+=(q*.9-B.flow)*Math.min(1,dt*3);B.w+=(q*5.6-B.w)*Math.min(1,dt*1.1);var rpm=Math.abs(B.w)/6;m.set(clamp(rpm/110,0,1),Math.round(rpm)+' rpm');
  var okk=rpm>=55&&rpm<=80;nt.innerHTML=okk?'✅ Vừa đủ! Giữ nguyên thanh trượt.':(rpm<55?'⚠️ Quay quá chậm — tăng lưu lượng.':'⚠️ Quay quá nhanh — giảm lưu lượng.');
  if(!done){if(okk){hold+=dt;if(hold>2){done=true;sl.lock(true);api.msg('Tua-bin quay ổn định!','ok');later(600,api.finish);}}else hold=0;}};
};

/* ===== 5. MÁY PHÁT ĐIỆN ===== */
S[4].act=function(api){var svg=api.svg,B=mk(api,{hi:.8,gate:1,flow:80,w:360});pill(svg,6,72,'⚡ GENERATOR');
 var cx=62,cy=178,Rw=32;var m=X.meter(api.ctl,'⚡ Điện tạo ra');
 /* bánh xe máy phát phóng to */
 var wg=G(svg);R(wg,cx-Rw-10,cy-Rw-12,Rw*2+20,Rw*2+24,'rgba(255,255,255,.85)',10,2);C(wg,cx,cy,Rw,'#dfe5ea',2.4);var wheel=G(wg);for(var i=0;i<6;i++){var a=i*Math.PI/3;L(wheel,0,0,Math.cos(a)*(Rw-4),Math.sin(a)*(Rw-4),'#7c8791',3);}C(wheel,0,0,6,'#ff8f1f',2);C(wheel,Rw-9,0,5,'#f2b705',2);
 T(svg,cx,cy-Rw-16,'Quay bánh xe',8.5,'middle','pl');
 var lamps=[];[[118,206],[146,206],[174,206]].forEach(function(p,i){var g=G(svg);L(g,cx+Rw,cy+8,p[0],p[1]-14,'#8a8f96',1.6);var bulb=C(g,p[0],p[1],8,'#dcdcdc',2);R(g,p[0]-4,p[1]+6,8,5,'#8a8f96',1,1.4);lamps.push(bulb);});
 var th=[130,260,380];
 function setLamps(w){lamps.forEach(function(b,i){var on=w>=th[i];b.setAttribute('fill',on?'#ffe14a':'#dcdcdc');});return lamps.filter(function(b,i){return w>=th[i];}).length;}
 if(api.quiet){B.w=460;wheel.setAttribute('transform','translate('+cx+','+cy+') rotate(40)');setLamps(460);B.step(0,0);m.set(1,'3/3 đèn');return;}
 wheel.setAttribute('transform','translate('+cx+','+cy+')');B.w=0;
 var w=0,rot=0,prev=null,done=false,hold=0,h=hint(svg,cx+Rw+2,cy-6);
 X.note(api.ctl,'👈 Đặt ngón tay lên bánh xe và kéo tròn quanh trục. Bánh xe có quán tính: quay nhanh rồi thả ra, nó vẫn quay thêm một lúc.');
 var dr=drag(svg,wg,{start:function(x,y){prev=Math.atan2(y-cy,x-cx);h.style.display='none';},move:function(x,y){var a=Math.atan2(y-cy,x-cx),da=a-prev;if(da>Math.PI)da-=2*Math.PI;if(da<-Math.PI)da+=2*Math.PI;prev=a;w=clamp(w+Math.abs(da)*180/Math.PI*2.6,0,720);},end:function(){prev=null;}});api.track(function(){dr.off();});
 B.tick=function(dt){w*=Math.exp(-.55*dt);rot+=w*dt;wheel.setAttribute('transform','translate('+cx+','+cy+') rotate('+(rot%360).toFixed(1)+')');B.w=w;B.flow=w*.2;var n=setLamps(w);m.set(clamp(w/460,0,1),n+'/3 đèn');
  if(!done){if(n===3){hold+=dt;if(hold>1.3){done=true;dr.off();api.msg('Cả 3 đèn sáng, máy phát đang tạo ra điện! ⚡','ok');later(700,api.finish);}}else hold=0;}};
};
})();
