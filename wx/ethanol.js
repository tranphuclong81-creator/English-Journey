/* Bài 10 · Nhiên liệu sinh học ethanol (how a biofuel called ethanol is produced) — 9 giai đoạn tương tác + bước ghép thứ tự.
   Dùng bộ vẽ chung window.PLU (wx/plastic.js), nên phải nạp sau plastic.js. ethanol.js: cấu hình + giai đoạn 1–5. ethanol2.js: 6–9 + bước ghép. */
(function(){
var X=window.PHYS,PU=window.PLU;if(!X||!window.wxMount||!PU)return;X.css();
var G=X.G,R=X.R,C=X.C,EL=X.EL,P=X.P,PA=X.PA,L=X.L,T=X.T,pill=X.pill,clamp=X.clamp,lerp=X.lerp,tween=X.tween,loop=X.loop,later=X.later,hold=X.hold,INK=X.INK,U=PU.U;

var ET={id:'ethanol',key:'wx-ethanol-draft',ic:'⛽',title:'Nhiên liệu sinh học ethanol',sub:'How a biofuel called ethanol is produced',
 intro:{big:'⛽ Bài này em sẽ đi theo vòng sản xuất ethanol, một loại nhiên liệu làm từ cây cối',why:'Quy trình là một <b>vòng tròn 9 giai đoạn</b>: cây hút khí CO₂ để lớn, cây được biến thành ethanol, xe cộ đốt ethanol lại thải CO₂ ra cho cây dùng tiếp. Chia làm 3 nhóm:',
  stages:[['Trồng và thu hoạch','cây lớn lên nhờ ánh nắng và khí CO₂, rồi được thu hoạch.'],['Biến cây thành đường','cây được sơ chế, lấy ra cellulose, xử lý thành đường.'],['Đường thành nhiên liệu','thêm vi khuẩn để tạo ethanol, ethanol chạy xe, máy bay và thải CO₂ quay lại cho cây.']]},
 steps:[
 {ic:'🌳',t:'Cây cối lớn lên',e:'plants and trees grow',why:'Vòng tuần hoàn bắt đầu với cây cối. Cây dùng năng lượng (energy) từ ánh nắng (sunlight) và khí carbon dioxide (CO₂) trong không khí để lớn lên.',
  task:'Bấm vào từng bong bóng CO₂ trong không khí để cây hút vào. Hút đủ 5 bong bóng thì cây lớn hẳn.',
  en:'<mark>First</mark>, plants and trees <mark>grow</mark> <mark>using energy from</mark> sunlight <mark>and</mark> carbon dioxide.',vi:'Đầu tiên, cây cối lớn lên nhờ năng lượng từ ánh nắng và khí carbon dioxide.',
  vocab:[['grow','lớn lên, mọc'],['energy','năng lượng'],['sunlight','ánh nắng'],['carbon dioxide (CO₂)','khí các-bô-níc']],
  tip:'grow – grew – grown. Cây tự lớn nên dùng chủ động: plants grow (không viết plants are grown ở câu này). using energy from... = nhờ năng lượng từ...'},
 {ic:'🚜',t:'Thu hoạch',e:'harvesting',why:'Khi cây đã lớn, máy gặt (harvester) đi qua cánh đồng để thu hoạch (harvest).',
  task:'Nhấn giữ nút “Lái máy gặt” để máy chạy qua cánh đồng và gặt hết 9 cây.',
  en:'<mark>Once</mark> they <mark>are fully grown</mark>, the plants <mark>are harvested</mark>.',vi:'Khi đã lớn hẳn, cây được thu hoạch.',
  vocab:[['harvest','thu hoạch'],['fully grown','lớn hẳn'],['once','khi, một khi'],['crop','cây trồng']],
  tip:'Once + mệnh đề = khi (việc này xong thì việc kia xảy ra). Cây bị người ta gặt nên dùng bị động: are harvested.'},
 {ic:'⚙️',t:'Sơ chế',e:'pre-processing',why:'Cây vừa gặt được đưa vào máy để sơ chế (pre-processing): cắt và nghiền thành mảnh vụn nhỏ.',
  task:'Kéo 4 bó cây vừa gặt bỏ vào phễu của máy sơ chế.',
  en:'<mark>Next</mark>, the harvested plants <mark>are pre-processed</mark>, <mark>where</mark> they <mark>are cut into</mark> small pieces.',vi:'Tiếp theo, cây đã gặt được sơ chế, ở bước này chúng được cắt thành các mảnh nhỏ.',
  vocab:[['pre-process','sơ chế'],['harvested','đã thu hoạch'],['cut into','cắt thành'],['piece','mảnh']],
  tip:'cut – cut – cut (3 dạng giống nhau). harvested plants: harvested là tính từ = cây đã được gặt.'},
 {ic:'🪵',t:'Lấy ra cellulose',e:'cellulose',why:'Từ các mảnh vụn, người ta tách ra cellulose, chất sợi làm nên thân và lá cây.',
  task:'Bấm vào từng mảnh vụn trên khay để tách lấy sợi cellulose trắng. Tách đủ 6 mảnh.',
  en:'<mark>This</mark> <mark>produces</mark> cellulose, <mark>the fibrous material</mark> in plants.',vi:'Bước này tạo ra cellulose, chất sợi có trong cây.',
  vocab:[['produce','tạo ra, sản xuất'],['cellulose','xen-lu-lô'],['fibre / fibrous','sợi / dạng sợi'],['material','chất liệu']],
  tip:'This + động từ chia số ít (produces) dùng để nói kết quả của bước vừa rồi. Đây là cách nối câu rất gọn.'},
 {ic:'🏭',t:'Xử lý ở nhà máy',e:'processing',why:'Cellulose được đưa vào nhà máy để xử lý (processing) bằng máy móc và hóa chất.',
  task:'Kéo 3 bó cellulose vào bồn xử lý, rồi nhấn giữ nút “Xử lý” cho máy chạy đến 100%.',
  en:'<mark>After that</mark>, the cellulose <mark>is processed</mark> <mark>in a factory</mark>.',vi:'Sau đó, cellulose được xử lý trong một nhà máy.',
  vocab:[['process','xử lý'],['factory / plant','nhà máy'],['after that','sau đó'],['chemical','hóa chất']],
  tip:'cellulose là danh từ không đếm được nên đi với is: the cellulose is processed.'},
 {ic:'🍬',t:'Thành đường',e:'sugar',why:'Cellulose thật ra là một chuỗi dài các phân tử đường nối với nhau. Khi xử lý, chuỗi bị cắt ra thành đường (sugar).',
  task:'Bấm vào 5 mối nối ✂️ trên chuỗi cellulose để cắt chuỗi ra thành từng phân tử đường.',
  en:'<mark>During this stage</mark>, it <mark>is converted into</mark> sugar.',vi:'Trong giai đoạn này, nó được biến đổi thành đường.',
  vocab:[['convert into','biến đổi thành'],['sugar','đường'],['stage','giai đoạn'],['break down','phân giải']],
  tip:'convert A into B = biến A thành B. Bị động: A is converted into B. Có thể thay bằng is turned into.'},
 {ic:'🦠',t:'Thêm vi khuẩn',e:'microbes added',why:'Vi khuẩn (microbes) được thêm vào đường. Chúng ăn đường và lên men (ferment) nó.',
  task:'Kéo 4 con vi khuẩn từ đĩa bên trái thả vào bồn đường.',
  en:'Microbes <mark>are then added</mark> <mark>to</mark> the sugar <mark>in order to</mark> ferment it.',vi:'Sau đó, vi khuẩn được thêm vào đường để lên men nó.',
  vocab:[['microbe','vi khuẩn, vi sinh vật'],['add to','thêm vào'],['ferment','lên men'],['in order to','để']],
  tip:'add A to B = thêm A vào B. in order to + động từ nguyên mẫu để nói mục đích.'},
 {ic:'⛽',t:'Tạo ra ethanol',e:'ethanol',why:'Quá trình lên men tạo ra ethanol, một loại nhiên liệu sinh học (biofuel). Ethanol được rót ra can để dùng.',
  task:'Nhấn giữ nút “Mở van” để rót ethanol đầy 3 can.',
  en:'<mark>As a result</mark>, ethanol, <mark>a type of biofuel</mark>, <mark>is produced</mark>.',vi:'Kết quả là ethanol, một loại nhiên liệu sinh học, được tạo ra.',
  vocab:[['ethanol','cồn ê-ta-nôn'],['biofuel','nhiên liệu sinh học'],['as a result','kết quả là'],['a type of','một loại']],
  tip:'Cụm “a type of biofuel” kẹp giữa 2 dấu phẩy để giải thích ethanol là gì.'},
 {ic:'🚗',t:'Chạy xe và thải CO₂',e:'carbon dioxide',why:'Ethanol được dùng làm nhiên liệu cho ô tô, xe tải và máy bay. Khi đốt, chúng thải ra CO₂, và cây lại hút CO₂ này để lớn. Vòng tuần hoàn bắt đầu lại.',
  task:'Kéo 3 can ethanol đổ vào ô tô, xe tải và máy bay. Xem khí CO₂ bay về phía cây.',
  en:'<mark>Finally</mark>, ethanol <mark>is used as fuel</mark> <mark>for</mark> cars, lorries and planes, <mark>which release</mark> carbon dioxide, and the cycle <mark>begins again</mark>.',vi:'Cuối cùng, ethanol được dùng làm nhiên liệu cho ô tô, xe tải và máy bay, những phương tiện này thải ra khí CO₂, và vòng tuần hoàn bắt đầu lại.',
  vocab:[['be used as','được dùng làm'],['fuel','nhiên liệu'],['release','thải ra'],['vehicle','phương tiện']],
  tip:'which release: which thay cho cars, lorries and planes (số nhiều) nên release không thêm s.'},
 {ic:'🧩',t:'Ghép 9 giai đoạn',e:'overview',order:true,orderScene:function(){return '';},
  why:'Cả quy trình có 9 giai đoạn. Em hãy sắp xếp lại cho đúng thứ tự.',
  task:'Bấm các thẻ theo đúng thứ tự từ giai đoạn 1 đến 9.',
  en:'<mark>Overall</mark>, the production of ethanol is <mark>a cycle</mark> of nine stages, <mark>beginning with</mark> the growth of plants and <mark>ending with</mark> the release of carbon dioxide, <mark>which</mark> is used by plants again.',
  vi:'Nhìn chung, việc sản xuất ethanol là một vòng tuần hoàn gồm chín giai đoạn, bắt đầu với việc cây lớn lên và kết thúc với việc thải ra CO₂, chất được cây dùng lại.',
  vocab:[['overall','nhìn chung'],['production','việc sản xuất'],['beginning with','bắt đầu với'],['ending with','kết thúc với']],
  tip:'Overview của sơ đồ vòng tròn: nói số giai đoạn, nói đó là vòng tuần hoàn, nêu điểm bắt đầu và điểm kết thúc nối lại với nhau.'}],
 order:[['Plants grow','🌳'],['Harvesting','🚜'],['Pre-processing','⚙️'],['Cellulose','🪵'],['Processing','🏭'],['Sugar','🍬'],['Microbes added','🦠'],['Ethanol','⛽'],['Fuel & CO₂','🚗']],
 fin:{big:'🎉 Em đã hiểu vòng sản xuất ethanol!',why:'Đọc lại các câu: mỗi câu là một giai đoạn, có <b>từ nối</b> (First, Once, Next, After that, During this stage, then, As a result, Finally) và <b>thể bị động</b> (are harvested, is processed, is converted into, are added, is produced, is used as).'},
 prompt:'The diagram shows how a biofuel called ethanol is produced.<br><br>Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
 frame:['Mở bài: The diagram illustrates how ethanol, a type of biofuel, is produced from plants.',
  'Overview: Overall, the production of ethanol is a cycle of nine stages, beginning with the growth of plants and ending with the release of carbon dioxide by vehicles, which is then used by plants again.',
  'Thân bài 1 (từ cây đến cellulose): First, plants and trees grow using energy from sunlight and carbon dioxide. Once they are fully grown, they are harvested. Next, the harvested plants are pre-processed, where they are cut into small pieces. This produces cellulose, the fibrous material in plants.',
  'Thân bài 2 (từ cellulose đến ethanol và CO₂): After that, the cellulose is processed in a factory, during which it is converted into sugar. Microbes are then added to the sugar in order to ferment it, and as a result, ethanol is produced. Finally, ethanol is used as fuel for cars, lorries and planes, which release carbon dioxide, and the cycle begins again.'],
 kv:{},img:'wx/img/process-ethanol.jpg',imgBottom:true};
window.WX_ETHANOL=ET;
var S=ET.steps;

/* ================= hình riêng của bài này ================= */
var V={};
V.tree=function(p,x,y,s){var g=G(p);R(g,-3,-14,6,14,'#8a5a3c',1,1.8);P(g,'-15,-12 15,-12 0,-40','#3f9b4f',2);P(g,'-11,-28 11,-28 0,-52','#4fb35f',2);return U.at(g,x,y,s);};
V.crop=function(p,x,y){var g=G(p);L(g,0,0,0,-30,'#5aa04a',2.4);PA(g,'M0,-10 Q-10,-14 -12,-22 M0,-16 Q10,-20 12,-28 M0,-22 Q-8,-26 -9,-32',null,2,'#5aa04a');EL(g,0,-34,3.5,7,'#f2c14e',1.6);return U.at(g,x,y);};
V.stub=function(p,x,y){var g=G(p);L(g,-3,0,-3,-5,'#9c8a4a',2);L(g,0,0,0,-6,'#9c8a4a',2);L(g,3,0,3,-4,'#9c8a4a',2);return U.at(g,x,y);};
V.bundle=function(p){var g=G(p);for(var i=-2;i<=2;i++)L(g,i*3,0,i*4,-26,'#7cb35b',2.2);R(g,-8,-14,16,4,'#c58b4e',1,1.4);EL(g,-7,-27,3,5,'#f2c14e',1.4);EL(g,7,-27,3,5,'#f2c14e',1.4);return g;};
V.chip=function(p,col){var g=G(p);P(g,'-7,-2 5,-6 8,2 -4,6','#a98a5a',1.8);L(g,-3,0,4,-2,'#7a6238',1.2);return g;};
V.fibre=function(p){var g=G(p);PA(g,'M-10,-2 Q-5,-8 0,-2 T10,-2 M-10,3 Q-5,-3 0,3 T10,3 M-8,-6 Q-3,-11 2,-6 T10,-6',null,1.6,'#9aa7b4');C(g,0,0,13,'rgba(255,255,255,.001)',0);return g;};
V.sun=function(p,x,y){var g=G(p);for(var i=0;i<8;i++){var a=i*Math.PI/4;L(g,x+Math.cos(a)*17,y+Math.sin(a)*17,x+Math.cos(a)*24,y+Math.sin(a)*24,'#f2a33a',2.4);}C(g,x,y,13,'#ffd34e',2.2);return g;};
V.co2=function(p){var g=G(p);C(g,0,0,13,'#dff2fa',2);T(g,0,4,'CO₂',9,'middle','pl');return g;};
V.hex=function(p,col){var g=G(p);var pts=[];for(var i=0;i<6;i++){var a=Math.PI/6+i*Math.PI/3;pts.push((Math.cos(a)*13).toFixed(1)+','+(Math.sin(a)*13).toFixed(1));}P(g,pts.join(' '),col||'#fff6d6',2);C(g,0,0,2.4,INK,0);return g;};
V.microbe=function(p){var g=G(p);EL(g,0,0,12,7,'#c9a6e8',2);C(g,-4,-1,1.6,INK,0);C(g,3,1,1.6,INK,0);PA(g,'M12,0 q4,-3 7,0 q3,3 6,0',null,1.6);return g;};
V.can=function(p,k){var g=G(p);R(g,-9,-24,18,24,'#5aa04a',3,2);R(g,-3,-29,6,5,'#5aa04a',1,1.6);var f=R(g,-6,-4,12,0,'#ffd34e',1,0);f.setAttribute('stroke','none');T(g,0,-9,'E',9,'middle','pl');g.fillEl=f;return g;};
V.fill=function(g,k){var h=18*clamp(k,0,1);g.fillEl.setAttribute('y',(-3-h).toFixed(1));g.fillEl.setAttribute('height',h.toFixed(1));};
V.car=function(p){var g=G(p);PA(g,'M-26,-6 L-26,-14 L-14,-16 L-6,-26 L12,-26 L20,-16 L28,-14 L28,-6Z','#e5484d',2.2);R(g,-4,-23,8,7,'#cfeefe',1,1.4);R(g,8,-23,8,7,'#cfeefe',1,1.4);[-15,17].forEach(function(cx){C(g,cx,-4,5.5,'#2b2118',0);C(g,cx,-4,2.2,'#c3ccd4',0);});return g;};
V.plane=function(p){var g=G(p);PA(g,'M-34,0 Q-30,-8 -16,-8 L30,-8 Q38,-4 30,0Z','#f6f8fb',2);P(g,'-2,-6 14,-6 -6,10 -12,10','#c8d3de',1.8);P(g,'-30,-6 -22,-6 -30,-18 -36,-18','#e5484d',1.8);for(var i=0;i<5;i++)C(g,-10+i*8,-4,1.6,'#6f8fd6',0);return g;};
V.puff=function(p){var g=G(p);C(g,-5,0,7,'#d5dde4',1.4);C(g,5,-2,8,'#d5dde4',1.4);T(g,0,3,'CO₂',8,'middle','pl');return g;};
window.ETU={V:V,ET:ET};

/* ===== 1. CÂY LỚN LÊN ===== */
S[0].act=function(api){var svg=api.svg;U.bg(svg,'#eaf4ff','#b9dc9a');pill(svg,6,110,'🌳 PLANTS GROW');V.sun(svg,320,40);T(svg,320,76,'Energy',9,'middle','pl');
 var TS=[[90,210],[150,210],[210,210],[264,210]],s0=.3,trees=TS.map(function(t){return V.tree(svg,t[0],t[1],s0);});
 var mt=X.meter(api.ctl,'🌳 Cây lớn');
 function grow(k){trees.forEach(function(t,i){U.at(t,TS[i][0],TS[i][1],(s0+(1-s0)*k).toFixed(3));});}
 if(api.quiet){grow(1);mt.set(1,'100%');T(svg,170,120,'sunlight + carbon dioxide',10,'middle','pl');return;}
 var n=0,N=5,spots=[[40,60],[120,46],[200,70],[250,40],[70,110]];mt.set(0,'0/5');api.hint=U.hint(svg,40,92);
 X.note(api.ctl,'👈 <b>Bấm</b> vào từng bong bóng CO₂ trong không khí. Cây hút CO₂ và dùng năng lượng mặt trời để lớn lên.');
 var bub=spots.map(function(s,i){var g=V.co2(svg);g.style.cursor='pointer';var b={g:g,x:s[0],y:s[1],ph:i*1.3,live:true};U.at(g,b.x,b.y);
  g.addEventListener('click',function(){if(!b.live)return;b.live=false;api.hint.style.display='none';n++;var t=TS[n%TS.length],x0=b.x,y0=b.y+Math.sin(b.ph)*5;
   api.track(tween(500,function(k){U.at(g,lerp(x0,t[0],k),lerp(y0,t[1]-30,k),(1-k*.6).toFixed(2));},function(){g.setAttribute('display','none');},X.ease));
   var k0=(n-1)/N,k1=n/N;api.track(tween(500,function(k){grow(lerp(k0,k1,k));}));mt.set(n/N,n+'/'+N);api.msg('Cây hút được '+n+'/'+N+' bong bóng CO₂. 🌱','ok');
   if(n===N){api.msg('Cây đã lớn hẳn nhờ ánh nắng và CO₂! 🌳','ok');later(1100,api.finish);}});return b;});
 api.track(loop(function(dt){bub.forEach(function(b){if(!b.live)return;b.ph+=dt*1.6;U.at(b.g,b.x,b.y+Math.sin(b.ph)*5);});}));};

/* ===== 2. THU HOẠCH ===== */
S[1].act=function(api){var svg=api.svg;U.bg(svg,'#eaf4ff','#c9b48e');pill(svg,6,104,'🚜 HARVESTING');
 for(var r=0;r<4;r++)L(svg,0,216+r*6,360,216+r*6,'#b39a6e',1.4);
 var CX=[];for(var i=0;i<9;i++)CX.push(130+i*24);
 var crops=CX.map(function(x){return V.crop(svg,x,210);}),cut=CX.map(function(){return false;});
 var tr=G(svg);R(tr,-30,-26,40,18,'#3f8f4f',3,2.2);R(tr,-14,-44,20,18,'#cfeefe',2,2);L(tr,-14,-44,6,-44,INK,3);C(tr,-18,-9,11,'#2b2118',0);C(tr,-18,-9,4,'#c3ccd4',0);C(tr,8,-6,6,'#2b2118',0);C(tr,8,-6,2.4,'#c3ccd4',0);
 R(tr,14,-14,14,8,'#f2c14e',1,1.8);for(var q=0;q<4;q++)L(tr,28,-13+q*2.4,34,-13+q*2.4,INK,1.4);
 var x=40,v=0,holding=false,done=false,n=0;function place(){U.at(tr,x,210);}
 var mt=X.meter(api.ctl,'🌾 Đã gặt');
 if(api.quiet){crops.forEach(function(c,i){c.setAttribute('display','none');V.stub(svg,CX[i],210);});x=330;place();mt.set(1,'9/9');return;}
 place();mt.set(0,'0/9');
 var btn=X.button(api.ctl,'🚜 Lái máy gặt (nhấn giữ)','go');
 X.note(api.ctl,'👈 <b>Nhấn giữ</b> nút để máy gặt chạy qua cánh đồng. Máy chạm cây nào thì gặt cây đó.');
 api.track(hold(btn,function(){holding=true;},function(){holding=false;}));
 api.track(loop(function(dt){if(done)return;v=holding?Math.min(60,v+120*dt):Math.max(0,v-160*dt);x=Math.min(334,x+v*dt);place();
  var front=x+34;CX.forEach(function(cx,i){if(!cut[i]&&front>=cx){cut[i]=true;n++;crops[i].setAttribute('display','none');V.stub(svg,cx,210);mt.set(n/9,n+'/9');}});
  if(n===9){done=true;btn.disabled=true;api.msg('Đã thu hoạch xong cả cánh đồng! 🚜','ok');later(1000,api.finish);}}));};

/* ===== 3. SƠ CHẾ ===== */
S[2].act=function(api){var svg=api.svg;U.bg(svg,'#eef3f6','#d9cfb8');pill(svg,6,120,'⚙️ PRE-PROCESSING');
 var M=G(svg);P(M,'232,70 292,70 276,100 248,100','#c3ccd4',2.2);R(M,222,100,80,76,'#8b97a2',6,2.4);R(M,232,112,30,22,'#cfeefe',2,1.8);C(M,284,124,8,'#f2c14e',2);
 P(M,'302,150 330,176 316,182 296,164','#6f7b86',2);R(M,230,176,64,34,'#4a525a',2,2.2);T(svg,262,64,'Machine',9,'middle','pl');
 var pile=G(svg),mt=X.meter(api.ctl,'⚙️ Đã sơ chế'),HX=262,HY=70;
 function addChips(k){for(var i=0;i<6;i++)U.at(V.chip(pile),318+((i*7+k*5)%30)-10,204-((i+k)%3)*4,.9);}
 if(api.quiet){for(var q=0;q<4;q++)addChips(q);mt.set(1,'4/4');return;}
 var n=0;api.hint=U.hint(svg,60,150);mt.set(0,'0/4');
 X.note(api.ctl,'👈 Kéo từng bó cây vừa gặt (bên trái) thả vào <b>phễu</b> trên đầu máy sơ chế.');
 [36,70,104,138].forEach(function(sx,i){var g=V.bundle(svg);
  U.dnd(api,svg,g,sx,206,function(x,y){return Math.abs(x-HX)<36&&y<120&&y>40?{}:null;},
   function(){n++;mt.set(n/4,n+'/4');api.track(tween(320,function(k){U.at(g,HX,lerp(90,120,k),(1-k).toFixed(2));},function(){g.setAttribute('display','none');}));
    api.track(tween(500,function(k,t){M.setAttribute('transform','translate('+(Math.sin(t*40)*1.5).toFixed(1)+',0)');},function(){M.removeAttribute('transform');addChips(n);}));
    api.msg('Máy đang cắt nhỏ bó cây… '+n+'/4 ✔','ok');if(n===4){api.msg('Cây đã được cắt thành mảnh vụn nhỏ! ⚙️','ok');later(1200,api.finish);}},
   'Thả bó cây vào phễu trên đầu máy nhé.');});};

/* ===== 4. CELLULOSE ===== */
S[3].act=function(api){var svg=api.svg;U.bg(svg,'#f3efe6','#d9cfb8');pill(svg,6,96,'🪵 CELLULOSE');
 R(svg,40,120,280,70,'#c9b8a0',8,2.4);R(svg,48,128,264,54,'#e9dfcf',6,1.6);T(svg,180,206,'Tray',9,'middle','pl');
 var SP=[[80,150],[124,164],[168,146],[212,166],[256,150],[290,168]],mt=X.meter(api.ctl,'🪵 Sợi cellulose');
 if(api.quiet){SP.forEach(function(s){U.at(V.fibre(svg),s[0],s[1]);});T(svg,180,100,'cellulose fibres',11,'middle','pl');mt.set(1,'6/6');return;}
 var n=0;api.hint=U.hint(svg,80,128);mt.set(0,'0/6');
 X.note(api.ctl,'👈 <b>Bấm</b> vào từng mảnh vụn nâu để tách lấy phần sợi trắng bên trong: đó là <b>cellulose</b>.');
 SP.forEach(function(s,i){var g=V.chip(svg);U.at(g,s[0],s[1],1.5);g.style.cursor='pointer';C(g,0,0,10,'rgba(0,0,0,0.001)',0);var got=false;
  g.addEventListener('click',function(){if(got)return;got=true;api.hint.style.display='none';n++;mt.set(n/6,n+'/6');
   api.track(tween(300,function(k){U.at(g,s[0],s[1],(1.5*(1-k)+.01).toFixed(2));},function(){g.setAttribute('display','none');var f=V.fibre(svg);api.track(tween(300,function(k){U.at(f,s[0],s[1],(.3+k*.9).toFixed(2));},null,X.easeOut));}));
   api.msg('Tách được '+n+'/6 phần cellulose. ✔','ok');if(n===6){api.msg('Đã có cellulose, chất sợi trong thân cây! 🪵','ok');later(1100,api.finish);}});});};

/* ===== 5. XỬ LÝ Ở NHÀ MÁY ===== */
S[4].act=function(api){var svg=api.svg;R(svg,0,0,360,240,'#efe7da',0,0);R(svg,0,210,360,30,'#cfc3ad',0,0);L(svg,0,210,360,210,INK,2.2);pill(svg,6,104,'🏭 PROCESSING');
 U.factory(svg,262,150,'Factory');
 var TX=170,TY=96;R(svg,TX-46,TY,92,110,'#dff3f7',8,2.4);var liq=R(svg,TX-40,200,80,0,'#f6efd9',4,0);liq.setAttribute('stroke','none');R(svg,TX-50,TY-6,100,10,'#8b97a2',3,2.2);T(svg,TX,TY-12,'Processing tank',9,'middle','pl');
 var gear=G(svg);for(var i=0;i<8;i++){var a=i*Math.PI/4;R(gear,Math.cos(a)*11-3,Math.sin(a)*11-3,6,6,'#6f7b86',1,1.4);}C(gear,0,0,10,'#8b97a2',2);C(gear,0,0,3,INK,0);U.at(gear,TX,170);
 var mt=X.meter(api.ctl,'🏭 Đã xử lý');
 function setL(k){var h=90*clamp(k,0,1);liq.setAttribute('y',(204-h).toFixed(1));liq.setAttribute('height',h.toFixed(1));}
 if(api.quiet){setL(.8);mt.set(1,'100%');return;}
 var n=0,prog=0,holding=false,done=false,btn=null,ang=0;setL(0);mt.set(0,'0/3');api.hint=U.hint(svg,50,150);
 X.note(api.ctl,'👈 Kéo 3 bó cellulose (bên trái) thả vào <b>miệng bồn</b>. Đủ 3 bó thì nhấn giữ nút <b>Xử lý</b>.');
 [30,60,90].forEach(function(sx){var g=V.fibre(svg);
  U.dnd(api,svg,g,sx,196,function(x,y){return Math.abs(x-TX)<50&&y<TY+30&&y>TY-40?{}:null;},
   function(){n++;setL(n*.15);api.track(tween(280,function(k){U.at(g,TX,lerp(TY,TY+60,k),(1-k).toFixed(2));},function(){g.setAttribute('display','none');}));
    mt.set(n/3*.3,n+'/3');api.msg('Đã cho '+n+'/3 bó cellulose vào bồn. ✔','ok');
    if(n===3){mt.set(0,'0%');api.msg('Đủ rồi! Giờ nhấn giữ nút “Xử lý” cho máy chạy.','ok');btn=X.button(api.ctl,'⚙️ Xử lý (nhấn giữ)','go');api.track(hold(btn,function(){holding=true;},function(){holding=false;}));}},
   'Thả cellulose vào miệng bồn xử lý (ở giữa).');});
 api.track(loop(function(dt){if(done||n<3)return;if(holding){prog=Math.min(1,prog+dt*.35);ang+=dt*360;U.at(gear,TX,170);gear.setAttribute('transform','translate('+TX+',170) rotate('+ang.toFixed(0)+')');liq.setAttribute('fill',X.mixc('#f6efd9','#fff2b8',prog));}
  mt.set(prog,Math.round(prog*100)+'%');if(prog>=1){done=true;btn.disabled=true;api.msg('Cellulose đã được xử lý xong trong nhà máy! 🏭','ok');later(1000,api.finish);}}));};
})();
