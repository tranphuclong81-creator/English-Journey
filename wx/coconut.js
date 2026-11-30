/* Bài 7 · Sản xuất dầu dừa (coconut oil) — 11 giai đoạn tương tác + bước ghép thứ tự.
   coconut.js: cấu hình bài + bộ vẽ dùng chung (window.CNU) + giai đoạn 1–6. coconut2.js: giai đoạn 7–11 + bước ghép. */
(function(){
var X=window.PHYS;if(!X||!window.wxMount)return;X.css();
var E=X.E,G=X.G,R=X.R,C=X.C,EL=X.EL,P=X.P,PA=X.PA,L=X.L,T=X.T,pill=X.pill,clamp=X.clamp,lerp=X.lerp,tween=X.tween,loop=X.loop,later=X.later,drag=X.drag,INK=X.INK,mixc=X.mixc;

var CO={id:'coconut',key:'wx-coconut-draft',ic:'🥥',title:'Sản xuất dầu dừa',sub:'Coconut oil production',
 intro:{big:'🥥 Bài này em sẽ học cách làm ra dầu dừa (coconut oil)',why:'Từ quả dừa trên cây đến chai dầu trong thùng hàng, quy trình có 11 giai đoạn, chia làm 3 nhóm:',
  stages:[['Chuẩn bị dừa','hái dừa chín, bóc vỏ xơ, nạo cơm dừa rồi cân.'],['Lấy dầu','phơi nắng cho khô, ép bằng máy ép thủy lực, hứng dầu chảy ra.'],['Tinh lọc và giao hàng','đun để loại tạp chất, lọc, đóng chai hũ, chở đi bằng thùng gỗ.']]},
 steps:[
 {ic:'🌴',t:'Thu hoạch dừa',e:'harvest',why:'Dừa được hái khi đã chín. Hái đúng lúc rất quan trọng: dừa non thì ít dầu, dừa quá già thì dầu kém chất lượng.',
  task:'Kéo thanh trượt “tuổi quả” để quả dừa chín (màu nâu), rồi bấm nút Hái.',
  en:'<mark>First</mark>, <mark>ripe coconuts are harvested</mark> <mark>from palm trees</mark>.',vi:'Đầu tiên, những quả dừa chín được thu hoạch từ cây dừa.',
  vocab:[['harvest','thu hoạch'],['ripe','chín'],['palm tree','cây dừa (cây cọ)'],['quality','chất lượng']],
  tip:'Hình ghi “timing affects quality” nên có thể thêm: the timing of the harvest affects the quality of the oil. “quality” không đếm được.'},
 {ic:'🥥',t:'Bóc vỏ xơ',e:'dehusk',why:'Lớp vỏ xơ (husk) bên ngoài được bóc đi để lộ ra quả dừa có vỏ cứng bên trong. Bước này gọi là dehusking.',
  task:'Nhấn giữ nút “Bóc vỏ” cho đến khi lớp xơ ngoài bong hết.',
  en:'<mark>Next</mark>, <mark>the coconuts are dehusked</mark> <mark>to remove the outer layer</mark>.',vi:'Tiếp theo, dừa được bóc vỏ xơ để loại bỏ lớp ngoài.',
  vocab:[['dehusk','bóc vỏ xơ'],['husk','vỏ xơ'],['remove','loại bỏ'],['outer layer','lớp ngoài']],
  tip:'de- = loại bỏ: dehusk (bỏ vỏ xơ), decaffeinate (bỏ caffeine). “to remove …” chỉ mục đích.'},
 {ic:'⚙️',t:'Nạo cơm dừa',e:'grate',why:'Cơm dừa được nạo thành những sợi nhỏ bằng máy nạo có bánh xe quay. Nạo nhỏ thì sau này ép lấy dầu dễ hơn.',
  task:'Đặt ngón tay lên bánh xe nạo và kéo tròn quanh trục cho bánh xe quay. Dừa nạo rơi xuống tô.',
  en:'<mark>The coconut flesh is then grated</mark> <mark>by a machine</mark>.',vi:'Sau đó, cơm dừa được nạo bằng máy.',
  vocab:[['grate','nạo'],['flesh','cơm (phần thịt)'],['machine','máy'],['shred','sợi nhỏ']],
  tip:'by a machine (được thực hiện bởi máy) hoặc using a machine. Danh từ máy móc đếm được: a machine.'},
 {ic:'⚖️',t:'Cân dừa nạo',e:'weigh',why:'Dừa nạo được cân để biết khối lượng. Cân đúng lượng thì các bước sau mới đều.',
  task:'Giữ nút “Cho thêm” để thêm dừa nạo lên cân. Dừng khi kim chỉ vào vùng xanh (khoảng 5 kg) và đứng yên.',
  en:'<mark>The grated coconut is then weighed</mark>.',vi:'Sau đó, dừa nạo được đem cân.',
  vocab:[['weigh','cân'],['scale','cái cân'],['grated coconut','dừa nạo'],['amount','lượng']],
  tip:'weigh có 2 nghĩa: nặng bao nhiêu (nội động từ, KHÔNG bị động) và đem cân (ngoại động từ: is weighed).'},
 {ic:'☀️',t:'Phơi nắng',e:'dry',why:'Dừa nạo được phơi ngoài nắng trên khay để bay hơi nước. Khô thì ép mới ra nhiều dầu.',
  task:'Kéo thanh trượt “thời gian phơi” cho đến khi độ ẩm xuống dưới 6%.',
  en:'<mark>After that</mark>, <mark>it is dried</mark> <mark>in the sun</mark>.',vi:'Sau đó, nó được phơi khô dưới ánh nắng.',
  vocab:[['dry','phơi khô, làm khô'],['in the sun','dưới nắng'],['moisture','độ ẩm'],['tray','khay']],
  tip:'dry (v) → dried (V2/V3). in THE sun (dưới nắng) — mặt trời chỉ có một nên dùng the.'},
 {ic:'🔨',t:'Ép bằng máy ép thủy lực',e:'press',why:'Dừa khô được đặt vào máy ép thủy lực (hydraulic press). Áp suất rất lớn ép dừa chảy ra dầu.',
  task:'Kéo cần bơm bên phải lên xuống nhiều lần để tăng áp suất. Khi đủ áp suất, dầu bắt đầu chảy ra.',
  en:'<mark>Next</mark>, <mark>it is pressed</mark> <mark>in a hydraulic press</mark>.',vi:'Tiếp theo, nó được ép trong máy ép thủy lực.',
  vocab:[['press','ép'],['hydraulic press','máy ép thủy lực'],['pressure','áp suất'],['squeeze','vắt, ép']],
  tip:'press (động từ) khác pressure (danh từ). “in a hydraulic press”: dùng giới từ in cho máy ép.'},
 {ic:'🧪',t:'Hứng dầu',e:'extract',why:'Dầu dừa chảy ra từ máy ép được hứng vào cốc đong. Bước này gọi là extraction (chiết xuất).',
  task:'Kéo cốc đong sang vị trí ngay dưới vòi để hứng dầu. Hứng đầy cốc.',
  en:'<mark>The oil is then extracted</mark> <mark>and collected in a container</mark>.',vi:'Sau đó, dầu được chiết xuất và hứng vào một bình chứa.',
  vocab:[['extract','chiết xuất'],['collect','thu gom, hứng'],['container','bình chứa'],['drip','nhỏ giọt']],
  tip:'Hai động từ bị động nối bằng and thì chỉ cần một “is”: is extracted and collected.'},
 {ic:'🍲',t:'Đun để lắng cặn',e:'clarify',why:'Dầu được đun trong nồi để cặn bẩn nổi lên, rồi vớt đi. Việc này gọi là clarifying (làm trong dầu).',
  task:'Kéo thanh trượt “lửa” cho dầu nóng lên, rồi bấm vào từng cục cặn nổi trên mặt dầu để vớt đi.',
  en:'<mark>Next</mark>, <mark>the oil is clarified</mark> <mark>in a pot</mark>, <mark>which removes impurities</mark>.',vi:'Tiếp theo, dầu được làm trong trong một cái nồi, quá trình này loại bỏ tạp chất.',
  vocab:[['clarify','làm trong'],['impurity','tạp chất'],['heat','đun nóng'],['pot','cái nồi']],
  tip:'“which” thay cho cả mệnh đề trước nên động từ chia số ít: which removes (không viết which remove).'},
 {ic:'🧴',t:'Lọc dầu',e:'filter',why:'Dầu được lọc qua phễu có màng lọc dưới áp suất để giữ lại cặn nhỏ còn sót. Áp suất vừa phải thì dầu chảy tốt.',
  task:'Kéo thanh trượt “áp suất” vào vùng xanh để dầu chảy qua màng lọc xuống chai. Quá mạnh thì màng lọc bị rách.',
  en:'<mark>Then</mark>, <mark>the oil is filtered</mark> <mark>under pressure</mark>.',vi:'Sau đó, dầu được lọc dưới áp suất.',
  vocab:[['filter','lọc'],['funnel','cái phễu'],['pressure gauge','đồng hồ đo áp suất'],['under pressure','dưới áp suất']],
  tip:'under pressure là cụm cố định (không có a / the). filter through a funnel = lọc qua phễu.'},
 {ic:'🍶',t:'Đóng chai, hũ',e:'pack',why:'Dầu trong được rót vào chai và hũ, rồi vặn nắp lại để giữ dầu sạch.',
  task:'Kéo từng cái nắp đến miệng chai hoặc hũ để đậy lại. Đậy đủ 4 cái.',
  en:'<mark>After that</mark>, <mark>the oil is packaged</mark> <mark>in bottles and jars</mark>.',vi:'Sau đó, dầu được đóng gói vào chai và hũ.',
  vocab:[['package','đóng gói'],['bottle','chai'],['jar','hũ'],['cap','nắp']],
  tip:'package (v) đóng gói; packaging (n) việc đóng gói / bao bì (không đếm được). “bottles and jars” số nhiều.'},
 {ic:'🚚',t:'Vận chuyển',e:'ship',why:'Chai và hũ dầu được xếp vào thùng gỗ rồi chở đi bán. Đây là giai đoạn cuối cùng.',
  task:'Kéo 3 thùng gỗ lên xe tải, rồi bấm “Giao hàng”.',
  en:'<mark>Finally</mark>, <mark>the packaged oil is shipped</mark> <mark>in wooden crates</mark>.',vi:'Cuối cùng, dầu đã đóng gói được vận chuyển trong những thùng gỗ.',
  vocab:[['ship','vận chuyển'],['crate','thùng (gỗ)'],['wooden','bằng gỗ'],['deliver','giao hàng']],
  tip:'wood (danh từ) → wooden (tính từ): wooden crates. Finally + dấu phẩy ở đầu câu.'},
 {ic:'🧩',t:'Ghép 11 giai đoạn',e:'overview',order:true,orderScene:function(){return '';},
  why:'Cả quy trình có 11 giai đoạn. Em hãy sắp xếp lại cho đúng thứ tự.',
  task:'Bấm các thẻ theo đúng thứ tự từ giai đoạn 1 đến 11.',
  en:'<mark>Overall</mark>, the process has <mark>eleven stages</mark>, <mark>beginning with</mark> the harvesting of coconuts and <mark>ending with</mark> the shipping of the packaged oil.',
  vi:'Nhìn chung, quy trình có mười một giai đoạn, bắt đầu bằng việc thu hoạch dừa và kết thúc bằng việc vận chuyển dầu đã đóng gói.',
  vocab:[['overall','nhìn chung'],['eleven stages','mười một giai đoạn'],['begin with','bắt đầu bằng'],['end with','kết thúc bằng']],
  tip:'begin with / end with + danh từ hoặc V-ing: beginning with harvesting, ending with shipping.'}],
 order:[['Harvesting','🌴'],['Dehusking','🥥'],['Grating','⚙️'],['Weighing','⚖️'],['Drying','☀️'],['Pressing','🔨'],['Extraction','🧪'],['Clarifying','🍲'],['Filtering','🧴'],['Packaging','🍶'],['Shipping','🚚']],
 fin:{big:'🎉 Em đã hiểu cách làm ra dầu dừa!',why:'Đọc lại các câu: mỗi câu là một giai đoạn, có <b>từ nối</b> (First, Next, Then, After that, Finally) và <b>thể bị động</b>. Nhớ: “which removes impurities” dùng được để thêm thông tin cho một bước.'},
 prompt:'The diagram below shows the process of producing coconut oil.<br><br>Summarise the information by selecting and reporting the main features.',
 frame:['Mở bài: The diagram illustrates how coconut oil is produced.',
  'Overview: Overall, the process has eleven stages, beginning with the harvesting of coconuts and ending with the shipping of the packaged oil.',
  'Thân bài 1 (chuẩn bị và phơi): First, ripe coconuts are harvested from palm trees. Next, they are dehusked to remove the outer layer, and the flesh is grated by a machine. The grated coconut is then weighed and, after that, dried in the sun.',
  'Thân bài 2 (lấy dầu và đóng gói): Next, it is pressed in a hydraulic press, and the oil is extracted and collected in a container. The oil is then clarified in a pot, which removes impurities, and filtered under pressure. Finally, it is packaged in bottles and jars and shipped in wooden crates.'],
 kv:{},img:'wx/img/process-coconut.jpg',imgBottom:true};
window.WX_COCONUT=CO;
var S=CO.steps;

/* ================= bộ vẽ dùng chung ================= */
var U={};
U.bg=function(svg,top){R(svg,0,0,360,240,top||'#fff6e0',0,0);R(svg,0,196,360,44,'#e2c48d',0,0);L(svg,0,196,360,196,INK,2);};
U.nut=function(p,x,y,r,f){var g=G(p);C(g,x,y,r,f||'#8a5a2b',2);[[-.32,-.12],[.28,-.12],[0,.32]].forEach(function(q){C(g,x+q[0]*r,y+q[1]*r,Math.max(1.2,r*.11),INK,0);});return g;};
U.hint=function(svg,x,y){var h=T(svg,x,y,'👆',20,'middle','pl');h.setAttribute('class','ppulse');h.style.pointerEvents='none';return h;};
U.pol=function(cx,cy,r,a){return [cx+r*Math.sin(a*Math.PI/180),cy-r*Math.cos(a*Math.PI/180)];};
U.arc=function(cx,cy,r,a0,a1){var p=U.pol(cx,cy,r,a0),q=U.pol(cx,cy,r,a1);return 'M'+p[0].toFixed(1)+','+p[1].toFixed(1)+' A'+r+','+r+' 0 '+(Math.abs(a1-a0)>180?1:0)+',1 '+q[0].toFixed(1)+','+q[1].toFixed(1);};
U.mode=function(api,quiet,fn){fn();};
window.CNU={U:U,CO:CO};

/* ===== 1. THU HOẠCH ===== */
S[0].act=function(api){var svg=api.svg;U.bg(svg,'#e9f6ff');pill(svg,6,104,'🌴 HARVESTING');
 PA(svg,'M96,200 Q84,150 92,100',null,13,INK);PA(svg,'M96,200 Q84,150 92,100',null,9,'#b98a52');
 [[-74,-4],[-52,-30],[-16,-44],[26,-38],[58,-16],[74,10]].forEach(function(f){PA(svg,'M92,98 Q'+(92+f[0]*.5)+','+(98+f[1]-26)+' '+(92+f[0])+','+(98+f[1]+16),null,6,INK);PA(svg,'M92,98 Q'+(92+f[0]*.5)+','+(98+f[1]-26)+' '+(92+f[0])+','+(98+f[1]+16),null,3.4,'#3f9b4a');});
 var cg=G(svg),nuts=[[82,106],[101,108],[91,118]].map(function(p){return U.nut(cg,p[0],p[1],9,'#7bc65a');});
 var bx=G(svg);PA(bx,'M212,170 L306,170 L296,200 L222,200Z','#d9a45c',2.4);for(var i=0;i<4;i++)L(bx,228+i*18,172,230+i*16,198,INK,1.4);
 var lab=T(svg,230,152,'',9.5,'middle','pl');
 function col(m){return m<5?'#7bc65a':m<8?'#a9c94a':m<11?'#c8a64a':m<=13?'#8a5a2b':'#4a3018';}
 function q(m){return m<7?.15+m*.03:m<11?.4+(m-7)*.12:m<=13?1:.55;}
 function name(m){return m<8?'quá non':m<11?'sắp chín':m<=13?'chín tới':'quá già';}
 var mt=X.meter(api.ctl,'🥥 Chất lượng dầu');
 function paint(m){nuts.forEach(function(n){n.firstChild.setAttribute('fill',col(m));});lab.textContent=m+' tháng · '+name(m);mt.set(q(m),Math.round(q(m)*100)+'%');}
 if(api.quiet){paint(12);cg.setAttribute('display','none');[[236,166],[256,166],[246,152]].forEach(function(p){U.nut(svg,p[0],p[1],9,'#8a5a2b');});return;}
 var months=3,done=false;paint(months);
 var sl=X.slider(api.ctl,{min:0,max:14,val:3,label:'Tuổi quả trên cây',fmt:function(v){return v+' tháng';},input:function(v){months=v;paint(v);}});
 X.note(api.ctl,'<span>👈 Kéo thanh trượt để quả dừa lớn lên. Dừa chín tới có <b>màu nâu</b> (khoảng 11 đến 13 tháng). Rồi bấm “Hái dừa”.</span>');
 var b=X.button(api.ctl,'🧺 Hái dừa','go',function(){if(done)return;
  if(months<11){api.msg('Dừa còn xanh, chưa chín. Hái lúc này thì ít dầu. Chờ thêm chút!','no');return;}
  if(months>13){api.msg('Dừa quá già rồi, dầu kém chất lượng. Hái sớm hơn một chút!','no');return;}
  done=true;sl.lock(true);b.disabled=true;
  var fall=[[236,166],[256,166],[246,152]].map(function(p){var n=U.nut(svg,91,112,9,'#8a5a2b');return {n:n,x:p[0],y:p[1]};});cg.setAttribute('display','none');
  api.track(tween(900,function(k){fall.forEach(function(f,i){var kk=clamp(k*1.4-i*.2,0,1);var x=lerp(91,f.x,kk),y=lerp(112,f.y,kk*kk);f.n.setAttribute('transform','translate('+(x-91).toFixed(1)+','+(y-112).toFixed(1)+')');});},function(){api.msg('Dừa chín được hái xuống giỏ! Hái đúng lúc thì dầu mới tốt. 🌴','ok');later(800,api.finish);}));});
 api.track(function(){});};

/* ===== 2. BÓC VỎ XƠ ===== */
S[1].act=function(api){var svg=api.svg;U.bg(svg,'#fff1d6');pill(svg,6,112,'🥥 DEHUSKING');
 var pile=EL(svg,270,196,40,0,'#b98a52',2.2);
 PA(svg,'M150,196 L150,168 L144,168 L150,150 L156,168 L150,168Z','#9aa5b0',2.2);R(svg,128,190,44,8,'#7c8791',2,2);
 var shell=U.nut(svg,150,118,30,'#5a3a1e');EL(shell,150,118,24,17,'#f5efe0',0).setAttribute('opacity',0);
 var husk=G(svg);C(husk,150,118,38,'#b98a52',2.4);for(var i=0;i<22;i++){var a=i*Math.PI/11,r1=20+(i%3)*5;L(husk,150+Math.cos(a)*r1,118+Math.sin(a)*r1,150+Math.cos(a)*36,118+Math.sin(a)*36,'#8a6234',1.6);}
 var fib=[];for(i=0;i<8;i++){var f=L(svg,0,0,6,3,'#b98a52',2.4);f.setAttribute('display','none');fib.push(f);}
 var mt=X.meter(api.ctl,'🥥 Đã bóc vỏ');
 function paint(p){husk.setAttribute('opacity',(1-p).toFixed(2));var s=1-.12*p;husk.setAttribute('transform','translate(150,118) scale('+s.toFixed(3)+') translate(-150,-118)');pile.setAttribute('ry',(p*18).toFixed(1));pile.setAttribute('cy',(196-p*4).toFixed(1));mt.set(p,Math.round(p*100)+'%');}
 if(api.quiet){paint(1);return;}
 var p=0,on=false,done=false,ph=0;paint(0);
 var b=X.button(api.ctl,'🥥 Giữ để bóc vỏ','go');b.style.touchAction='none';api.track(X.hold(b,function(){on=true;},function(){on=false;}));
 X.note(api.ctl,'👈 Nhấn giữ nút. Quả dừa được đẩy xuống mũi nhọn bằng thép, lớp xơ bị xé ra và rơi thành đống bên cạnh.');
 api.track(loop(function(dt){if(done)return;ph+=dt;if(on){p=clamp(p+dt*.34,0,1);paint(p);}
  fib.forEach(function(f,i){if(!on){f.setAttribute('display','none');return;}var k=((ph*1.6+i/8)%1);f.setAttribute('display','');var x=150+Math.cos(i*1.7)*34+k*(i%2?40:-28),y=110+k*86;f.setAttribute('x1',x.toFixed(1));f.setAttribute('y1',y.toFixed(1));f.setAttribute('x2',(x+6).toFixed(1));f.setAttribute('y2',(y+3).toFixed(1));});
  if(p>=1){done=true;fib.forEach(function(f){f.setAttribute('display','none');});b.disabled=true;api.msg('Đã bóc hết vỏ xơ! Còn lại quả dừa có vỏ cứng. 🥥','ok');later(800,api.finish);}}));};

/* ===== 3. NẠO CƠM DỪA ===== */
S[2].act=function(api){var svg=api.svg;U.bg(svg,'#eef6ff');pill(svg,6,112,'⚙️ GRATING');
 var cx=150,cy=96,Rw=46;
 [[-34,0],[34,0]].forEach(function(o){L(svg,cx+o[0],cy+Rw-6,cx+o[0]*1.6,196,INK,5);});
 L(svg,cx-52,cy+Rw+2,cx+52,cy+Rw+2,INK,6);
 var hf=G(svg);var half=PA(hf,'M44,96 A26,26 0 0,1 70,70 L70,122 A26,26 0 0,1 44,96Z','#8a5a2b',2.4);EL(hf,66,96,6,24,'#fffdf3',2);hf.setAttribute('transform','translate(32,0)');
 var wg=G(svg);R(wg,cx-Rw-8,cy-Rw-8,Rw*2+16,Rw*2+16,'rgba(255,255,255,.0)',20,0);C(wg,cx,cy,Rw,'#cfd6dc',2.6);var wheel=G(wg);
 for(var i=0;i<8;i++){var a=i*Math.PI/4;L(wheel,0,0,Math.cos(a)*(Rw-4),Math.sin(a)*(Rw-4),'#7c8791',3);}for(i=0;i<24;i++){var b=i*Math.PI/12;L(wheel,Math.cos(b)*(Rw-9),Math.sin(b)*(Rw-9),Math.cos(b)*(Rw-2),Math.sin(b)*(Rw-2),'#5b6670',2.4);}C(wheel,0,0,6,'#ff8f1f',2);C(wheel,Rw-14,0,4.5,'#f2b705',2);
 var bowl=G(svg);var mound=EL(bowl,cx,176,0,0,'#fffdf3',1.6);PA(bowl,'M108,166 Q150,214 192,166Z','rgba(197,139,74,.0)',2.6);PA(bowl,'M108,166 Q150,214 192,166',null,2.6);
 var bits=[];for(i=0;i<6;i++){var d=C(svg,cx,150,2.6,'#fffdf3',1);d.setAttribute('display','none');bits.push(d);}
 var mt=X.meter(api.ctl,'🥣 Dừa nạo trong tô');
 function paint(l){mound.setAttribute('rx',(l*34).toFixed(1));mound.setAttribute('ry',(l*15).toFixed(1));mound.setAttribute('cy',(172-l*4).toFixed(1));mt.set(l,Math.round(l*100)+'%');}
 wheel.setAttribute('transform','translate('+cx+','+cy+')');
 if(api.quiet){paint(1);return;}
 var w=0,rot=0,prev=null,lvl=0,done=false,h=U.hint(svg,cx+Rw-12,cy);paint(0);
 X.note(api.ctl,'👈 Kéo ngón tay thành vòng tròn quanh bánh xe. Bánh xe quay đủ nhanh thì cơm dừa bị nạo thành sợi và rơi xuống tô.');
 var dr=drag(svg,wg,{start:function(x,y){prev=Math.atan2(y-cy,x-cx);h.style.display='none';},move:function(x,y){var a=Math.atan2(y-cy,x-cx),da=a-prev;if(da>Math.PI)da-=2*Math.PI;if(da<-Math.PI)da+=2*Math.PI;prev=a;w=clamp(w+Math.abs(da)*180/Math.PI*2.4,0,720);},end:function(){prev=null;}});api.track(function(){dr.off();});
 api.track(loop(function(dt,t){w*=Math.exp(-.6*dt);rot+=w*dt;wheel.setAttribute('transform','translate('+cx+','+cy+') rotate('+(rot%360).toFixed(1)+')');
  var fast=w>70;bits.forEach(function(d,i){if(!fast||done){d.setAttribute('display','none');return;}var k=((t*2.2+i/6)%1);d.setAttribute('display','');d.setAttribute('cx',(cx-10+i*4+Math.sin(i*5)*3).toFixed(1));d.setAttribute('cy',(cy+Rw+4+k*(150-cy-Rw+14)).toFixed(1));});
  if(!done){if(fast){lvl=clamp(lvl+(w/720)*.5*dt,0,1);paint(lvl);}if(lvl>=1){done=true;dr.off();api.msg('Tô đã đầy dừa nạo! ⚙️','ok');later(800,api.finish);}}}));};

/* ===== 4. CÂN DỪA NẠO ===== */
S[3].act=function(api){var svg=api.svg;U.bg(svg,'#f3f1ff');pill(svg,6,104,'⚖️ WEIGHING');
 var cx=150,cy=120,Rd=44;
 PA(svg,'M96,196 L110,150 L190,150 L204,196Z','#e7e2d4',2.6);
 C(svg,cx,cy,Rd,'#fff',2.6);PA(svg,U.arc(cx,cy,Rd-8,-120,120),null,5,'#e5e5e5');
 var kg=function(v){return -120+v/10*240;};
 PA(svg,U.arc(cx,cy,Rd-8,kg(4.7),kg(5.3)),null,6,'#4fb26a');
 for(var i=0;i<=10;i+=2){var p=U.pol(cx,cy,Rd-14,kg(i)),q=U.pol(cx,cy,Rd-19,kg(i)),t=U.pol(cx,cy,Rd-27,kg(i));L(svg,p[0],p[1],q[0],q[1],INK,1.6);T(svg,t[0],t[1]+3,String(i),7.5,'middle','pl');}
 var needle=L(svg,cx,cy,cx,cy-Rd+14,'#d64535',3);C(svg,cx,cy,4,INK,0);T(svg,cx,cy+22,'kg',8,'middle','pl');
 R(svg,cx-26,70,52,6,'#9aa5b0',2,2);R(svg,cx-3,76,6,18,'#9aa5b0',1,1.6);
 var pileG=G(svg);var mound=EL(pileG,cx,68,0,0,'#fffdf3',1.8);
 var tg=T(svg,290,100,'Mục tiêu',9,'middle','pl'),tv=T(svg,290,118,'5 kg',16,'middle','pl');
 var mt=X.meter(api.ctl,'⚖️ Khối lượng');
 function paint(v){var a=kg(clamp(v,0,10));needle.setAttribute('transform','rotate('+a.toFixed(1)+' '+cx+' '+cy+')');var l=clamp(v/6,0,1.2);mound.setAttribute('rx',(l*22).toFixed(1));mound.setAttribute('ry',(l*12).toFixed(1));mound.setAttribute('cy',(68-l*6).toFixed(1));mt.set(clamp(v/10,0,1),v.toFixed(1)+' kg');}
 if(api.quiet){paint(5);return;}
 var v=0,on=false,done=false,hold=0;paint(0);
 var b=X.button(api.ctl,'➕ Giữ để cho thêm','go');b.style.touchAction='none';api.track(X.hold(b,function(){on=true;},function(){on=false;}));
 var r=X.button(api.ctl,'➖ Bớt một ít','alt',function(){if(!done){v=Math.max(0,v-.25);paint(v);}});
 var nt=X.note(api.ctl,'<span>👈 Nhấn giữ nút để thêm dừa nạo. Kim vào <b>vùng xanh</b> (5 kg) và đứng yên khoảng 1 giây là xong. Lỡ quá tay thì bấm “Bớt”.</span>');
 api.track(loop(function(dt){if(done)return;if(on)v=Math.min(10,v+dt*1.5);paint(v);
  var okk=v>=4.7&&v<=5.3&&!on;if(v>5.3)nt.innerHTML='⚠️ Quá nhiều rồi, bấm “Bớt một ít”.';else if(okk)nt.innerHTML='✅ Đúng khối lượng! Giữ yên.';
  if(okk){hold+=dt;if(hold>1){done=true;b.disabled=true;r.disabled=true;api.msg('Đã cân đủ 5 kg dừa nạo! ⚖️','ok');later(700,api.finish);}}else hold=0;}));};

/* ===== 5. PHƠI NẮNG ===== */
S[4].act=function(api){var svg=api.svg;U.bg(svg,'#d9f0ff');pill(svg,6,84,'☀️ DRYING');
 var sun=G(svg);C(sun,0,0,17,'#ffd84a',2.4);for(var i=0;i<12;i++){var a=i*Math.PI/6;L(sun,Math.cos(a)*22,Math.sin(a)*22,Math.cos(a)*30,Math.sin(a)*30,'#f5b800',2.6);}sun.setAttribute('transform','translate(292,48)');
 PA(svg,'M70,172 L128,112 L284,112 L236,172Z','#e7e2d4',2.6);
 for(i=1;i<8;i++){var x0=lerp(70,236,i/8),x1=lerp(128,284,i/8);L(svg,x0,172,x1,112,'#bdb8a8',1.4);}
 L(svg,80,164,244,164,'#bdb8a8',1.4);L(svg,102,138,262,138,'#bdb8a8',1.4);
 PA(svg,'M70,172 L70,196 M236,172 L236,196 M128,112 L128,196 M284,112 L284,196',null,3,INK);
 var rg=X.rnd(7);var bits=[];for(i=0;i<36;i++){var u=rg(),w2=rg(),px=lerp(lerp(70,128,w2),lerp(236,284,w2),u),py=lerp(172,112,w2);var c=C(svg,px,py-1,3.2,'#fffdf3',1);bits.push(c);}
 var mt=X.meter(api.ctl,'💧 Độ ẩm');var hh=T(svg,292,98,'0 giờ',9.5,'middle','pl');
 function moist(h){return 60-56*(h/8);}
 function paint(h){var m=moist(h);bits.forEach(function(c){c.setAttribute('fill',mixc('#fffdf3','#e3c98a',clamp(h/8,0,1)));c.setAttribute('r',(3.2-1*clamp(h/8,0,1)).toFixed(1));});sun.setAttribute('transform','translate(292,48) rotate('+(h*20)+')');hh.textContent=h.toFixed(1)+' giờ';mt.set(clamp(m/60,0,1),Math.round(m)+'%');return m;}
 if(api.quiet){paint(8);return;}
 var done=false;paint(0);
 var sl=X.slider(api.ctl,{min:0,max:8,step:.1,val:0,label:'Thời gian phơi',fmt:function(v){return v.toFixed(1)+' giờ';},input:function(v){if(done)return;var m=paint(v);if(m<=6){done=true;sl.lock(true);api.msg('Dừa nạo đã khô (độ ẩm dưới 6%)! ☀️','ok');later(900,api.finish);}}});
 X.note(api.ctl,'<span>👈 Kéo thanh trượt để nắng phơi dừa nạo. Dừa nạo chuyển từ trắng ướt sang vàng nhạt khô. Phơi đến khi độ ẩm xuống dưới <b>6%</b>.</span>');};

/* ===== 6. ÉP THỦY LỰC ===== */
S[5].act=function(api){var svg=api.svg;U.bg(svg,'#eef3f7');pill(svg,6,150,'🔨 HYDRAULIC PRESS');
 var cx=130;R(svg,cx-64,60,12,130,'#9aa5b0',2,2.4);R(svg,cx+52,60,12,130,'#9aa5b0',2,2.4);R(svg,cx-64,50,128,14,'#7c8791',3,2.4);R(svg,cx-70,186,140,12,'#7c8791',3,2.4);
 var ram=G(svg);R(ram,cx-4,60,8,60,'#cfd6dc',1,2.2);R(ram,cx-40,118,80,10,'#7c8791',2,2.4);
 var bag=G(svg);var mound=EL(bag,cx,168,38,14,'#fff3c9',2);R(bag,cx-44,174,88,12,'#d9c9a0',2,2);
 var dr=[];for(var i=0;i<3;i++){var d=PA(svg,'M0,-4 Q-3,0 0,3 Q3,0 0,-4Z','#f2c230',1.4);d.setAttribute('display','none');dr.push(d);}
 var gx=300,gy=80;C(svg,gx,gy,24,'#fff',2.6);PA(svg,U.arc(gx,gy,17,-120,120),null,5,'#e5e5e5');PA(svg,U.arc(gx,gy,17,60,120),null,5,'#4fb26a');var nd=L(svg,gx,gy,gx,gy-16,'#d64535',3);C(svg,gx,gy,3.4,INK,0);T(svg,gx,gy+38,'Pressure',8,'middle','pl');
 PA(svg,'M276,150 L318,150',null,10,INK);PA(svg,'M276,150 L318,150',null,6,'#9aa5b0');
 var lev=L(svg,300,150,300,112,INK,6);var knob=C(svg,300,112,10,'#ff8f1f',2.4);knob.setAttribute('class','pdrag');
 var mt=X.meter(api.ctl,'🔨 Áp suất');
 function paint(pr){var y=lerp(0,56,pr);ram.setAttribute('transform','translate(0,'+y.toFixed(1)+')');var hh=lerp(14,5,pr);mound.setAttribute('ry',hh.toFixed(1));mound.setAttribute('cy',(180-hh).toFixed(1));nd.setAttribute('transform','rotate('+lerp(-120,120,pr).toFixed(1)+' '+gx+' '+gy+')');mt.set(pr,Math.round(pr*100)+'%');}
 if(api.quiet){paint(1);return;}
 var p=0,ky=112,py=null,done=false,hint=U.hint(svg,318,108);paint(0);
 X.note(api.ctl,'👈 Kéo núm cam bên phải lên xuống nhiều lần, như bơm. Mỗi lần ép xuống, áp suất tăng. Ngừng bơm thì áp suất tụt dần.');
 var d2=drag(svg,knob,{start:function(x,y){py=y;hint.style.display='none';},move:function(x,y){var ny=clamp(y,100,150);var down=Math.max(0,y-py);py=y;ky=ny;knob.setAttribute('cy',ny);lev.setAttribute('y2',ny);if(down>0&&!done)p=clamp(p+down*.0075,0,1);},end:function(){}});api.track(function(){d2.off();});
 api.track(loop(function(dt,t){if(done)return;p=clamp(p-dt*.03,0,1);paint(p);
  dr.forEach(function(d,i){if(p<.35){d.setAttribute('display','none');return;}var k=((t*1.3+i/3)%1);d.setAttribute('display','');d.setAttribute('transform','translate('+(cx+46)+','+(186+k*10)+')');});
  if(p>=.98){done=true;d2.off();api.msg('Áp suất đủ lớn, dầu dừa bắt đầu chảy ra! 🔨','ok');later(900,api.finish);}}));};
})();
