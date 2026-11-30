/* Bài 5 · Làm sốt cà chua (ketchup) — 15 giai đoạn tương tác + bước ghép thứ tự.
   Phần 1: cấu hình bài + bộ vẽ dùng chung (window.KTU) + giai đoạn 1–5. Phần 2: ketchup2.js (6–10). Phần 3: ketchup3.js (11–16). */
(function(){
var X=window.PHYS;if(!X||!window.wxMount)return;X.css();
var E=X.E,G=X.G,R=X.R,C=X.C,EL=X.EL,P=X.P,PA=X.PA,L=X.L,T=X.T,pill=X.pill,clamp=X.clamp,lerp=X.lerp,tween=X.tween,loop=X.loop,later=X.later,drag=X.drag,INK=X.INK,mixc=X.mixc;

var KT={id:'ketchup',key:'wx-ketchup-draft',ic:'🍅',title:'Sốt cà chua',sub:'Ketchup production',
 intro:{big:'🍅 Bài này em sẽ học cách làm ra sốt cà chua (ketchup)',why:'Từ quả cà chua ngoài đồng đến chai sốt trên bàn ăn, quy trình có 15 giai đoạn, chia làm 4 nhóm:',
  stages:[['Thu hoạch và chọn lọc','hái cà chua, chọn quả tốt, chở đến nhà máy.'],['Chuẩn bị','bỏ cuống, hạt, vỏ; cho vào thùng và nghiền nhuyễn.'],['Nấu','thêm đường, giấm, muối; đun sôi và để yên hai giờ.'],['Đóng gói và tiêu thụ','rót chai, dán nhãn, kiểm tra, đóng thùng, chở đến siêu thị và ăn cùng hamburger.']]},
 steps:[
 {ic:'🧺',t:'Hái cà chua',e:'pick',why:'Người nông dân hái những quả cà chua chín từ cây rồi cho vào giỏ. Đây là điểm bắt đầu của cả quy trình.',
  task:'Kéo từng quả cà chua từ cây thả vào giỏ.',
  en:'<mark>First</mark>, tomatoes <mark>are picked</mark> and <mark>put in a basket</mark>.',vi:'Đầu tiên, cà chua được hái và cho vào giỏ.',
  vocab:[['pick','hái'],['basket','cái giỏ'],['put … in …','cho … vào …'],['tomato','quả cà chua']],
  tip:'Hai động từ bị động nối bằng “and” thì chỉ cần một “are”: are picked and put in a basket.'},
 {ic:'🔍',t:'Chọn lọc',e:'sort',why:'Những quả tốt được tách riêng khỏi những quả hỏng. Quả hỏng sẽ bị bỏ đi, chỉ quả tốt đi tiếp.',
  task:'Kéo quả đỏ (tốt) vào hộp ✔, quả nâu có đốm (hỏng) vào hộp ✘.',
  en:'<mark>Next</mark>, the good tomatoes <mark>are sorted</mark> <mark>from the bad ones</mark>.',vi:'Tiếp theo, những quả tốt được chọn riêng khỏi những quả hỏng.',
  vocab:[['sort','phân loại'],['good / bad','tốt / hỏng'],['sort A from B','tách A khỏi B'],['ones','những quả (thay danh từ đã nhắc)']],
  tip:'Dùng “ones” để không lặp lại “tomatoes”: the good tomatoes … the bad ones.'},
 {ic:'🚚',t:'Chở đến nhà máy',e:'send',why:'Cà chua tốt được xe tải chở đến nhà máy để chế biến.',
  task:'Nhấn giữ nút ga để lái xe tải đến nhà máy. Thả nút ra, xe sẽ chạy chậm dần rồi dừng.',
  en:'<mark>The tomatoes are then sent</mark> <mark>to a factory</mark> <mark>by truck</mark>.',vi:'Sau đó, cà chua được chở đến nhà máy bằng xe tải.',
  vocab:[['send','gửi, chở đi'],['factory','nhà máy'],['by truck','bằng xe tải'],['then','sau đó']],
  tip:'by + phương tiện thì KHÔNG có a/the: by truck, by train, by road.'},
 {ic:'🔪',t:'Bỏ cuống, hạt, vỏ',e:'remove',why:'Ở nhà máy, người ta bỏ cuống, hạt và vỏ của cà chua. Chỉ phần thịt quả được giữ lại.',
  task:'Kéo cuống, hạt và vỏ ra khỏi quả cà chua, thả vào thùng rác bên phải.',
  en:'<mark>At the factory</mark>, the <mark>stems, seeds and skin are removed</mark>.',vi:'Tại nhà máy, cuống, hạt và vỏ được bỏ đi.',
  vocab:[['remove','loại bỏ'],['stem','cuống'],['seed','hạt'],['skin','vỏ']],
  tip:'Chủ ngữ gồm 3 danh từ (stems, seeds and skin) → động từ số nhiều: are removed.'},
 {ic:'🪣',t:'Cho vào thùng',e:'put in container',why:'Cà chua đã làm sạch được cho vào một cái thùng lớn (container) để chuẩn bị nghiền.',
  task:'Kéo thanh trượt để nghiêng cái khay: cà chua lăn xuống thùng. Nghiêng càng nhiều, cà chua lăn càng nhanh.',
  en:'<mark>After that</mark>, the tomatoes <mark>are put into a large container</mark>.',vi:'Sau đó, cà chua được cho vào một cái thùng lớn.',
  vocab:[['container','thùng chứa'],['put into','cho vào'],['large','lớn'],['after that','sau đó']],
  tip:'put – put – put (không đổi dạng). Bị động: are put into a container.'},
 {ic:'⚙️',t:'Nghiền',e:'crush',why:'Máy ép đè xuống làm cà chua nát ra, thành một hỗn hợp sệt gọi là pulp.',
  task:'Kéo tay cầm của máy nghiền xuống thật sâu để ép cà chua.',
  en:'<mark>Next</mark>, they <mark>are crushed</mark> <mark>to make a thick pulp</mark>.',vi:'Tiếp theo, chúng được nghiền để tạo thành hỗn hợp sệt.',
  vocab:[['crush','nghiền'],['pulp','hỗn hợp nghiền nhuyễn'],['thick','đặc, sệt'],['to make …','để tạo ra …']],
  tip:'“to + V” chỉ mục đích: are crushed to make a pulp. Không viết “for make”.'},
 {ic:'🧂',t:'Thêm gia vị',e:'add',why:'Đường, giấm và muối được thêm vào hỗn hợp cà chua để có vị chua ngọt của ketchup.',
  task:'Kéo lọ đường, chai giấm và lọ muối đến phía trên nồi để đổ vào.',
  en:'<mark>Sugar, vinegar and salt are added</mark> <mark>to the mixture</mark>.',vi:'Đường, giấm và muối được thêm vào hỗn hợp.',
  vocab:[['sugar','đường'],['vinegar','giấm'],['salt','muối'],['mixture','hỗn hợp']],
  tip:'Liệt kê 3 thứ: A, B and C (có “and” trước thứ cuối). “are added to + danh từ”.'},
 {ic:'🔥',t:'Đun sôi',e:'boil',why:'Hỗn hợp được đun sôi trên bếp để các nguyên liệu hoà vào nhau.',
  task:'Kéo thanh trượt để vặn lửa. Giữ cho nhiệt độ đạt 100°C thì nước sốt sẽ sôi.',
  en:'<mark>The mixture is then boiled</mark>.',vi:'Sau đó, hỗn hợp được đun sôi.',
  vocab:[['boil','đun sôi'],['mixture','hỗn hợp'],['heat','làm nóng; nhiệt'],['temperature','nhiệt độ']],
  tip:'Một giai đoạn có thể chỉ là một câu ngắn. Thay đổi từ nối cho đỡ lặp: then / next / after that.'},
 {ic:'⏳',t:'Để yên hai giờ',e:'leave',why:'Sau khi sôi, nước sốt được để yên khoảng hai giờ cho nguội và đặc lại.',
  task:'Quay kim phút của đồng hồ 2 vòng đầy (tức là 2 giờ).',
  en:'<mark>After that</mark>, it <mark>is left</mark> <mark>for two hours</mark>.',vi:'Sau đó, nó được để yên trong hai giờ.',
  vocab:[['leave','để yên'],['left','dạng quá khứ phân từ của leave'],['for two hours','trong hai giờ'],['cool down','nguội đi']],
  tip:'for + khoảng thời gian (for two hours). leave – left – left.'},
 {ic:'🍾',t:'Rót vào chai',e:'pour',why:'Nước sốt cà chua đã xong được rót vào những chai thuỷ tinh.',
  task:'Kéo cái nồi tới phía trên miệng chai: nồi sẽ nghiêng và rót sốt vào chai.',
  en:'<mark>Then</mark>, the ketchup <mark>is poured</mark> <mark>into bottles</mark>.',vi:'Sau đó, sốt cà chua được rót vào chai.',
  vocab:[['pour','rót'],['pour into','rót vào'],['bottle','chai'],['ketchup','sốt cà chua']],
  tip:'pour … into + vật chứa: is poured into bottles.'},
 {ic:'🏷️',t:'Dán nhãn',e:'label',why:'Mỗi chai được dán một cái nhãn ghi tên sản phẩm.',
  task:'Kéo nhãn từ cuộn nhãn dán lên từng chai.',
  en:'<mark>Next</mark>, the bottles <mark>are labelled</mark>.',vi:'Tiếp theo, các chai được dán nhãn.',
  vocab:[['label','dán nhãn; cái nhãn'],['labelled','đã dán nhãn (Anh)'],['sticker','nhãn dán'],['bottle','chai']],
  tip:'labelled (Anh) = labeled (Mỹ). Chọn một cách viết và dùng nhất quán.'},
 {ic:'✅',t:'Kiểm tra chất lượng',e:'quality control',why:'Các chai được kiểm tra. Chai bị lỗi (thiếu nắp, thiếu sốt) sẽ bị loại ra.',
  task:'Kéo kính quét dọc băng chuyền để kiểm tra. Chai nào báo ✘ thì kéo xuống thùng loại bỏ.',
  en:'<mark>Quality control is carried out</mark> on all the bottles.',vi:'Việc kiểm soát chất lượng được thực hiện trên tất cả các chai.',
  vocab:[['quality control','kiểm soát chất lượng'],['carry out','thực hiện'],['check','kiểm tra'],['faulty','bị lỗi']],
  tip:'“carry out” ở bị động: is carried out. Cụm này rất hay cho Task 1.'},
 {ic:'📦',t:'Đóng thùng',e:'pack',why:'Các chai tốt được xếp vào thùng giấy để chuẩn bị vận chuyển.',
  task:'Kéo từng chai thả vào thùng giấy cho đủ 6 chai.',
  en:'<mark>Subsequently</mark>, the bottles <mark>are packed</mark> <mark>into boxes</mark>.',vi:'Kế đó, các chai được đóng vào thùng.',
  vocab:[['pack','đóng gói'],['box','thùng giấy'],['subsequently','kế đó'],['pack into','đóng vào']],
  tip:'“Subsequently” = then, nhưng trang trọng hơn. Đặt đầu câu và có dấu phẩy.'},
 {ic:'🏪',t:'Chở đến siêu thị',e:'deliver',why:'Các thùng được chất lên xe tải và giao đến siêu thị.',
  task:'Kéo 3 thùng lên xe tải, rồi kéo thanh trượt "chân ga" để lái đến siêu thị.',
  en:'<mark>The boxes are delivered</mark> <mark>to supermarkets</mark> <mark>by truck</mark>.',vi:'Các thùng được giao đến các siêu thị bằng xe tải.',
  vocab:[['deliver','giao hàng'],['supermarket','siêu thị'],['load','chất hàng lên'],['by truck','bằng xe tải']],
  tip:'Tránh lặp từ: lần trước dùng “sent”, lần này dùng “delivered”.'},
 {ic:'🍔',t:'Ăn cùng hamburger',e:'eat',why:'Cuối cùng, sốt cà chua được dùng để ăn cùng hamburger và khoai tây chiên.',
  task:'Kéo chai sốt tới phía trên đĩa, rồi nhấn giữ nút "Bóp chai" để sốt rơi xuống.',
  en:'<mark>Finally</mark>, the ketchup <mark>is eaten</mark> <mark>with hamburgers and fries</mark>.',vi:'Cuối cùng, sốt cà chua được ăn cùng hamburger và khoai tây chiên.',
  vocab:[['eat','ăn (eat – ate – eaten)'],['fries','khoai tây chiên'],['hamburger','bánh hamburger'],['finally','cuối cùng']],
  tip:'eat – ate – eaten. Dùng “Finally,” cho giai đoạn cuối cùng.'},
 {ic:'🧩',t:'Ghép 15 giai đoạn',e:'overview',order:true,orderScene:function(){return '';},
  why:'Cả quy trình có 15 giai đoạn. Em hãy sắp xếp lại cho đúng thứ tự.',
  task:'Bấm các thẻ theo đúng thứ tự từ giai đoạn 1 đến 15.',
  en:'<mark>Overall</mark>, the process has <mark>fifteen stages</mark>, beginning with picking tomatoes and ending with the ketchup being eaten with a hamburger and fries.',
  vi:'Nhìn chung, quy trình có mười lăm giai đoạn, bắt đầu từ việc hái cà chua và kết thúc bằng việc ăn sốt cùng hamburger và khoai tây chiên.',
  vocab:[['overall','nhìn chung'],['fifteen stages','mười lăm giai đoạn'],['beginning with','bắt đầu bằng'],['ending with','kết thúc bằng']],
  tip:'Overview = số giai đoạn + điểm đầu + điểm cuối. Không kể từng giai đoạn trong Overview.'}],
 order:[['Pick tomatoes','🧺'],['Sort','🔍'],['Send to factory','🚚'],['Remove stem, seeds, skin','🔪'],['Put in container','🪣'],['Crush','⚙️'],['Add sugar, vinegar, salt','🧂'],['Boil','🔥'],['Leave for 2 hours','⏳'],['Pour into bottles','🍾'],['Label','🏷️'],['Quality control','✅'],['Pack into boxes','📦'],['Deliver to supermarket','🏪'],['Eat with hamburger','🍔']],
 fin:{big:'🎉 Em đã hiểu cả quy trình làm sốt cà chua!',why:'Đọc lại các câu: mỗi câu là một giai đoạn, có <b>từ nối</b> (First, Next, Then, After that, Subsequently, Finally) và <b>thể bị động</b>.'},
 prompt:'The diagram below shows how tomato ketchup is produced and used.<br><br>Summarise the information by selecting and reporting the main features.',
 frame:['Mở bài: The diagram illustrates how tomato ketchup is produced and eaten.',
  'Overview: Overall, the process has fifteen stages, beginning with picking tomatoes and ending with the ketchup being eaten with a hamburger and fries.',
  'Thân bài 1: First, tomatoes are picked and put in a basket. Next, the good ones are sorted from the bad ones and sent to a factory by truck. There, the stems, seeds and skin are removed …',
  'Thân bài 2: … Sugar, vinegar and salt are added … the mixture is boiled and left for two hours. Then the ketchup is poured into bottles, labelled and checked … packed into boxes and delivered to supermarkets.'],
 kv:{},img:'wx/img/process-ketchup.jpg',imgBottom:true};
window.WX_KETCHUP=KT;
var S=KT.steps;

/* ================= bộ vẽ dùng chung ================= */
function defs(svg){var d=E('defs',null,svg);
 function lg(id,a,b){var o=E('linearGradient',{id:id,x1:0,y1:0,x2:0,y2:1},d);E('stop',{offset:0,'stop-color':a},o);E('stop',{offset:1,'stop-color':b},o);}
 var rg=E('radialGradient',{id:'ktTom',cx:.35,cy:.3,r:.85},d);E('stop',{offset:0,'stop-color':'#ff8f70'},rg);E('stop',{offset:.55,'stop-color':'#e5322b'},rg);E('stop',{offset:1,'stop-color':'#b01818'},rg);
 var rp=E('radialGradient',{id:'ktPulp',cx:.35,cy:.3,r:.9},d);E('stop',{offset:0,'stop-color':'#ffb4a0'},rp);E('stop',{offset:1,'stop-color':'#f0604d'},rp);
 lg('ktSky','#bfe8ff','#f2fbff');lg('ktFloor','#ead9b5','#cdb88a');lg('ktMetal','#e6eaee','#8f98a2');lg('ktSauce','#e53935','#a31515');lg('ktGrass','#9bd76e','#62a34b');lg('ktSoil','#8a5a2b','#5f3d1c');lg('ktWall','#f4efe6','#d9d0bd');lg('ktBelt','#5b6670','#39424a');return d;}
function bg(svg,fill){R(svg,0,0,360,240,fill||'url(#ktSky)',0,0);}
function starPts(cx,cy,r1,r2,n){var pts=[];for(var i=0;i<n*2;i++){var a=-Math.PI/2+i*Math.PI/n,r=i%2?r2:r1;pts.push((cx+Math.cos(a)*r).toFixed(1)+','+(cy+Math.sin(a)*r).toFixed(1));}return pts.join(' ');}
function tomato(p,x,y,r,bad){var g=G(p,{transform:'translate('+x+','+y+')'});
 EL(g,0,0,r,r*.92,bad?'#8c5a3a':'url(#ktTom)',2);
 if(bad){C(g,-r*.35,-r*.05,r*.22,'#4a2c1a',0);C(g,r*.4,r*.25,r*.17,'#4a2c1a',0);C(g,r*.05,-r*.4,r*.13,'#33200f',0);C(g,r*.45,-r*.25,r*.12,'#8aa845',0);PA(g,'M'+(-r*.6)+','+(r*.35)+' q'+(r*.45)+','+(r*.3)+' '+(r*.95)+',0','none',1.3,'#4a2c1a');}
 else EL(g,-r*.38,-r*.42,r*.24,r*.13,'rgba(255,255,255,.65)',0);
 P(g,starPts(0,-r*.82,r*.42,r*.16,5),bad?'#7d8f3a':'#3fa23a',1.3);return g;}
function setG(g,x,y,rot,s){g.setAttribute('transform','translate('+x.toFixed(1)+','+y.toFixed(1)+')'+(rot?' rotate('+rot.toFixed(1)+')':'')+(s&&s!==1?' scale('+s.toFixed(3)+')':''));}
/* rơi theo trọng lực rồi nảy nhẹ */
function drop(api,set,x0,y0,x1,y1,cb){var gr=1100,d=Math.max(3,y1-y0),t=Math.sqrt(2*d/gr)*1000,hh=Math.min(14,d*.16);var lin=function(k){return k;};
 api.track(tween(t,function(k){set(lerp(x0,x1,k),lerp(y0,y1,k*k));},function(){api.track(tween(240,function(k){set(x1,y1-4*hh*k*(1-k));},function(){set(x1,y1);if(cb)cb();},lin));},lin));}
function back(api,set,x0,y0,x1,y1,cb){api.track(tween(420,function(k,t){set(lerp(x0,x1,t),lerp(y0,y1,t)-Math.sin(t*Math.PI)*16);},function(){if(cb)cb();},X.easeOut));}
var uid=0;
/* chai ketchup (thuỷ tinh). o:{fill,cap,label,tint} — gốc toạ độ: giữa đáy chai, cao ~60 */
function bottle(p,x,y,s,o){o=o||{};var id='ktb'+(uid++);var g=G(p,{transform:'translate('+x+','+y+') scale('+(s||1)+')'});
 var path='M-15,-2 Q-15,0 -13,0 L13,0 Q15,0 15,-2 L15,-34 Q15,-44 6,-48 L6,-56 L-6,-56 L-6,-48 Q-15,-44 -15,-34 Z';
 var df=E('defs',null,g);var cp=E('clipPath',{id:id},df);E('path',{d:path},cp);
 PA(g,path,'rgba(255,255,255,.55)',0);
 var sg=G(g);sg.setAttribute('clip-path','url(#'+id+')');var sauce=E('rect',{x:-16,y:-60,width:32,height:60,fill:o.tint||'url(#ktSauce)'},sg);
 var fillTo=function(v){var h=56*clamp(v,0,1);sauce.setAttribute('y',-h);sauce.setAttribute('height',h+1);};fillTo(o.fill==null?1:o.fill);
 PA(g,'M-11,-6 L-11,-32',null,2.4,'rgba(255,255,255,.55)');
 PA(g,path,'none',2.2);
 var lab=null;if(o.label!==false){lab=G(g);R(lab,-13,-34,26,24,'#f59a1a',4,1.6);var tx=E('text',{x:0,y:-19.5,'text-anchor':'middle','font-size':6.4,'font-weight':900,fill:INK,'font-family':'system-ui,sans-serif'},lab,'ketchup');if(o.noLabel)lab.setAttribute('display','none');}
 var cap=null;if(o.cap!==false){cap=G(g);R(cap,-7.5,-64,15,9,'#fafafa',3,1.8);}
 return {g:g,fill:fillTo,lab:lab,cap:cap,sauce:sauce};}
/* xe tải */
function truck(p,x,y,s,cargo){var g=G(p,{transform:'translate('+x+','+y+') scale('+(s||1)+')'});
 var body=G(g);R(body,-48,-46,62,40,'#ff8f1f',4,2.2);R(body,-46,-44,58,7,'rgba(255,255,255,.4)',3,0);T(body,-17,-22,'ketchup',10.5,'middle','pl');
 PA(body,'M14,-34 L32,-34 Q38,-34 41,-26 L46,-16 L46,-6 L14,-6Z','#ff8f1f',2.2);PA(body,'M20,-30 L32,-30 Q35,-30 37,-25 L40,-19 L20,-19Z','#bfe6ff',1.6);R(body,43,-14,5,6,'#ffe27a',1.5,1.4);
 var wl=[];[-28,26].forEach(function(wx){var w=G(g,{transform:'translate('+wx+',-5)'});C(w,0,0,9.5,'#2b2b2b',2);C(w,0,0,4.2,'#cfd5db',1.2);L(w,0,-4,0,4,INK,1.4);L(w,-4,0,4,0,INK,1.4);wl.push(w);});
 return {g:g,body:body,wheels:wl,spin:function(a){wl.forEach(function(w){var m=w.getAttribute('transform').match(/translate\(([^)]*)\)/)[1];w.setAttribute('transform','translate('+m+') rotate('+(a%360).toFixed(1)+')');});}};}
/* bình chứa trong suốt (thùng/nồi): origin = giữa cạnh trên. Nội dung nằm giữa 'back' và 'front' */
function vessel(p,x,y,w,h,o){o=o||{};var g=G(p,{transform:'translate('+x+','+y+')'});
 var bk=R(g,-w/2,0,w,h,o.back||'#8f98a2',o.r==null?8:o.r,2.2);var inner=G(g);
 var fr=R(g,-w/2,0,w,h,'rgba(235,240,246,.16)',o.r==null?8:o.r,2.2);R(g,-w/2+5,6,5,h-14,'rgba(255,255,255,.55)',2.5,0);
 EL(g,0,0,w/2,5,o.rim||'#c9d0d7',2);return {g:g,inner:inner,front:fr,back:bk};}
function hint(svg,x,y){var h=T(svg,x,y,'👆',20,'middle','pl');h.setAttribute('class','ppulse');return h;}
function sun(svg){var s=G(svg);C(s,318,32,13,'#ffd84a',2);for(var i=0;i<10;i++){var a=i*Math.PI/5;L(s,318+Math.cos(a)*18,32+Math.sin(a)*18,318+Math.cos(a)*24,32+Math.sin(a)*24,'#f5b800',2.2);}return s;}
function leaf(p,x,y,rot,len,col){var g=G(p,{transform:'translate('+x+','+y+') rotate('+rot+')'});PA(g,'M0,0 Q'+(len*.5)+','+(-len*.38)+' '+len+',0 Q'+(len*.5)+','+(len*.38)+' 0,0Z',col||'#4cae3f',1.8);L(g,2,0,len*.85,0,'rgba(0,0,0,.35)',1);return g;}
function counter(api,label,n){var m=X.meter(api.ctl,label);m.set(0,'0/'+n);return m;}
window.KTU={defs:defs,bg:bg,tomato:tomato,setG:setG,drop:drop,back:back,bottle:bottle,truck:truck,vessel:vessel,hint:hint,sun:sun,leaf:leaf,starPts:starPts,counter:counter};

/* ===== 1. HÁI CÀ CHUA ===== */
S[0].act=function(api){var svg=api.svg;defs(svg);bg(svg);sun(svg);pill(svg,6,70,'🧺 PICK');
 R(svg,0,186,360,12,'url(#ktGrass)',0,2);R(svg,0,198,360,42,'url(#ktSoil)',0,0);L(svg,0,186,360,186,INK,2);
 /* cây cà chua */
 var px=262;R(svg,px-2,28,4,160,'#8a6a3a',1,1.2);var pl=G(svg);[[48,-1],[78,1],[108,-1],[138,1],[166,-1]].forEach(function(l){leaf(pl,px,l[0],l[1]<0?200:-20,34,'#4cae3f');});
 var N=6,home=[[232,66],[296,84],[228,112],[298,134],[232,156],[292,170]];
 /* giỏ */
 var BX=84,BY=160;var bsk=vessel(svg,BX,BY,96,42,{back:'#9a6a2e',rim:'#d9a65a',r:6});
 var weave=G(svg);weave.setAttribute('pointer-events','none');
 /* giỏ vẽ lên sau cùng để che nửa dưới quả */
 var items=[];var inB=0;var m=counter(api,'🧺 Cà chua trong giỏ',N);
 function slot(i){var row=Math.floor(i/3),col=i%3;return [BX-26+col*26+(row%2?8:0),BY+(row?-6:4)];}
 function weaveDraw(){weave.textContent='';var wv=G(weave,{transform:'translate('+BX+','+BY+')'});for(var i=-4;i<=4;i++)L(wv,i*10,2,i*10,40,'rgba(70,40,10,.45)',1.3);for(var j=0;j<4;j++)L(wv,-46,8+j*10,46,8+j*10,'rgba(70,40,10,.45)',1.3);PA(wv,'M-46,2 Q0,-16 46,2','none',4,'#7a4e1f');}
 /* quai giỏ (vẽ sau để nằm phía trước) */
 var items0=[];
 for(var i=0;i<N;i++){(function(i){var o={i:i,hx:home[i][0],hy:home[i][1],x:home[i][0],y:home[i][1],st:'hang'};
  o.stalk=L(svg,px,o.hy-6<30?30:o.hy-4,o.hx,o.hy-10,'#4a8a3a',2.4);o.g=tomato(svg,0,0,12,false);o.g.setAttribute('class','pdrag');setG(o.g,o.x,o.y);items.push(o);})(i);}
 weaveDraw();
 /* quai giỏ phía sau: vẽ đã gộp trong weave */
 function putAll(o){setG(o.g,o.x,o.y);o.stalk.setAttribute('x2',o.hx);o.stalk.setAttribute('y2',o.hy-10);if(o.st==='hang'){o.stalk.setAttribute('x2',o.x);o.stalk.setAttribute('y2',o.y-10);}else o.stalk.style.display='none';}
 if(api.quiet){for(var q=0;q<N;q++){var o=items[q];var s=slot(q);o.x=s[0];o.y=s[1];o.st='in';putAll(o);}m.set(1,N+'/'+N);return;}
 var h=hint(svg,home[0][0]+8,home[0][1]+26);var dn=0;
 items.forEach(function(o){var dr=drag(svg,o.g,{enabled:function(){return o.st==='hang'||o.st==='drag';},start:function(){o.st='drag';h.style.display='none';},
  move:function(x,y){o.x=clamp(x,16,344);o.y=clamp(y,24,180);o.stalk.style.display='';o.stalk.setAttribute('x2',o.x);o.stalk.setAttribute('y2',o.y-10);setG(o.g,o.x,o.y);},
  end:function(x,y){var over=Math.abs(o.x-BX)<46&&o.y<BY+8;
   if(over){o.st='fall';o.stalk.style.display='none';var s=slot(inB++);var fx=s[0],fy=s[1];drop(api,function(a,b){o.x=a;o.y=b;setG(o.g,a,b,(a-fx)*3);},o.x,o.y,fx,fy,function(){o.st='in';dn++;m.set(dn/N,dn+'/'+N);api.msg(dn<N?'Tốt! Còn '+(N-dn)+' quả.':'Đủ cà chua rồi!','ok');if(dn===N){nt.innerHTML='✅ Giỏ đã đầy.';later(700,api.finish);}});}
   else{o.st='fall';back(api,function(a,b){o.x=a;o.y=b;putAll(o);},o.x,o.y,o.hx,o.hy,function(){o.st='hang';putAll(o);});api.msg('Thả quả cà chua vào phía trên cái giỏ nhé.','no');}}});api.track(function(){dr.off();});});
 var nt=X.note(api.ctl,'👈 Kéo mỗi quả cà chua từ cây, thả vào giỏ. Quả sẽ rơi xuống nhờ trọng lực.');
 /* gió làm quả đung đưa nhẹ */
 api.track(loop(function(dt,t){items.forEach(function(o){if(o.st==='hang'){var sw=Math.sin(t*1.6+o.i)*1.6;setG(o.g,o.hx+sw,o.hy+Math.abs(Math.sin(t*1.6+o.i))*.6,sw*2.2);o.stalk.setAttribute('x2',o.hx+sw);}});}));
};

/* ===== 2. CHỌN LỌC ===== */
S[1].act=function(api){var svg=api.svg;defs(svg);bg(svg,'#f5efe1');pill(svg,6,70,'🔍 SORT');
 R(svg,0,198,360,42,'url(#ktFloor)',0,0);L(svg,0,198,360,198,INK,2);
 /* giá đỡ */
 R(svg,66,62,228,8,'#9a6a2e',3,2);R(svg,66,118,228,8,'#9a6a2e',3,2);R(svg,72,70,6,48,'#7a4e1f',1,1.4);R(svg,282,70,6,48,'#7a4e1f',1,1.4);R(svg,72,126,6,10,'#7a4e1f',1,1.4);R(svg,282,126,6,10,'#7a4e1f',1,1.4);
 var spec=[0,1,0,0,1,0,0,1,0,0];var N=spec.length,nbad=3;
 var pos=[];for(var i=0;i<N;i++){var row=i<5?0:1,col=i%5;pos.push([96+col*42,row?112:56]);}
 /* hai hộp */
 var BADX=84,GOODX=276,CY=176;
 var items=[],cnt=[0,0],tot=[0,0];spec.forEach(function(b){tot[b]++;});
 for(var i=0;i<N;i++){(function(i){var b=spec[i];var o={i:i,bad:b,hx:pos[i][0],hy:pos[i][1],x:pos[i][0],y:pos[i][1],st:'rack'};o.g=tomato(svg,0,0,12,!!b);o.g.setAttribute('class','pdrag');setG(o.g,o.x,o.y);items.push(o);})(i);}
 var cb=G(svg,{transform:'translate('+BADX+','+CY+')'});R(cb,-46,0,92,34,'#a1887f',4,2.2);R(cb,-46,-6,92,8,'#c4a79a',3,2);T(cb,0,26,'✘ BAD',13,'middle','pl');
 var cg=G(svg,{transform:'translate('+GOODX+','+CY+')'});R(cg,-46,0,92,34,'#66bb6a',4,2.2);R(cg,-46,-6,92,8,'#8fd392',3,2);T(cg,0,26,'✔ GOOD',13,'middle','pl');
 function sl(box,n){return [(box===0?BADX:GOODX)-26+(n%3)*26,CY-4-Math.floor(n/3)*14];}
 /* đưa quả lên trước hộp */
 items.forEach(function(o){svg.appendChild(o.g);});
 if(api.quiet){items.forEach(function(o){var bx=o.bad?0:1;var s=sl(bx,cnt[bx]++);o.x=s[0];o.y=s[1];setG(o.g,o.x,o.y);});return;}
 var m=counter(api,'🔍 Đã phân loại',N);var nt=X.note(api.ctl,'👈 Quả đỏ bóng → hộp ✔ GOOD. Quả nâu có đốm → hộp ✘ BAD.');var dn=0;
 var h=hint(svg,pos[0][0]+8,pos[0][1]+26);
 items.forEach(function(o){var dr=drag(svg,o.g,{enabled:function(){return o.st==='rack'||o.st==='drag';},start:function(){o.st='drag';h.style.display='none';},
  move:function(x,y){o.x=clamp(x,16,344);o.y=clamp(y,24,200);setG(o.g,o.x,o.y);},
  end:function(){var bx=Math.abs(o.x-BADX)<52&&o.y>110?0:(Math.abs(o.x-GOODX)<52&&o.y>110?1:-1);
   if(bx<0){o.st='fall';back(api,function(a,b){o.x=a;o.y=b;setG(o.g,a,b);},o.x,o.y,o.hx,o.hy,function(){o.st='rack';});return;}
   var right=(bx===0)===!!o.bad;
   if(!right){o.st='fall';back(api,function(a,b){o.x=a;o.y=b;setG(o.g,a,b);},o.x,o.y,o.hx,o.hy,function(){o.st='rack';});api.msg(o.bad?'Quả này bị hỏng (đốm nâu) — bỏ vào hộp ✘ nhé.':'Quả này còn tốt — bỏ vào hộp ✔ nhé.','no');return;}
   o.st='fall';var s=sl(bx,cnt[bx]++);drop(api,function(a,b){o.x=a;o.y=b;setG(o.g,a,b,(a-s[0])*2);},o.x,o.y,s[0],s[1],function(){o.st='in';dn++;m.set(dn/N,dn+'/'+N);api.msg(dn<N?'Đúng rồi! ✔':'Xong, đã tách hết!','ok');if(dn===N)later(700,api.finish);});}});api.track(function(){dr.off();});});
};

/* ===== 3. CHỞ ĐẾN NHÀ MÁY ===== */
S[2].act=function(api){var svg=api.svg;defs(svg);bg(svg);var sunG=sun(svg);pill(svg,6,70,'🚚 SEND');
 /* đồi xa + cỏ + đường */
 PA(svg,'M0,150 Q60,110 130,140 Q200,100 280,138 Q330,118 360,134 L360,170 L0,170Z','#b7dd9a',1.8);
 R(svg,0,166,360,74,'url(#ktGrass)',0,0);R(svg,0,170,360,50,'#5b6670',0,0);L(svg,0,170,360,170,INK,2);L(svg,0,220,360,220,INK,2);
 var dash=G(svg);var dashes=[];for(var i=0;i<10;i++){dashes.push(R(dash,i*44,193,24,5,'#fff6c7',2,0));}
 /* nhà máy */
 var fx=296;var f=G(svg,{transform:'translate('+fx+',168)'});R(f,-46,-70,92,70,'url(#ktWall)',3,2.4);PA(f,'M-46,-70 L-46,-88 L-20,-70 L-20,-88 L6,-70 L6,-88 L32,-70Z','#c76a4a',2);R(f,30,-100,14,32,'#9a6a2e',2,2);R(f,-34,-40,22,40,'#7a8ca0',2,2);R(f,-6,-54,16,16,'#bfe6ff',2,1.8);R(f,16,-54,16,16,'#bfe6ff',2,1.8);R(f,-52,-64,104,8,'#ff9f1a',3,2);T(f,0,-58,'FACTORY',8,'middle','pp');
 var smoke=[];for(var k=0;k<4;k++)smoke.push(C(f,37,-104,5,'rgba(255,255,255,.85)',1.2));
 /* mũi tên chỉ đường */
 var ar=G(svg,{transform:'translate(188,112)'});PA(ar,'M0,-9 L38,-9 L38,-17 L58,0 L38,17 L38,9 L0,9Z','#2f9bff',2);T(ar,26,5,'factory',9.5,'middle','pp');
 /* xe */
 var tk=truck(svg,40,206,1.2);var TX0=40,TX1=196;var x=TX0,v=0,dist=0,done=false,held=false,rot=0;
 var m=X.meter(api.ctl,'🚚 Quãng đường');m.set(0,'0%');var nt=X.note(api.ctl,'⛽ Nhấn GIỮ nút ga để xe tăng tốc. Thả ra, xe chạy trớn rồi chậm dần.');
 var b=X.button(api.ctl,'⛽ Giữ để lái xe','go');b.style.touchAction='none';
 /* quả cà chua trên xe */
 var cargo=G(tk.g);for(var i=0;i<4;i++)tomato(cargo,-34+i*13,-50+(i%2)*-3,7,false);
 if(api.quiet){x=TX1;tk.g.setAttribute('transform','translate('+x+',206) scale(1.2)');b.style.display='none';nt.style.display='none';m.set(1,'100%');return;}
 var cancelHold=X.hold(b,function(){held=true;},function(){held=false;});api.track(cancelHold);
 var dust=X.sprites(svg);var acc=0;
 api.track(loop(function(dt,t){var a=held&&!done?70:(-34);v=clamp(v+a*dt,0,120);if(!held&&v<3)v=0;x+=v*dt;
  if(x>=TX1-6&&!done){v*=.9;}
  rot+=v*dt*3.2;tk.spin(rot);var bob=Math.sin(t*22)*(v>2?Math.min(1.4,v/60):0);
  tk.g.setAttribute('transform','translate('+x.toFixed(1)+','+(206+bob).toFixed(1)+') scale(1.2) rotate('+(-v/120*1.6).toFixed(2)+')');
  dashes.forEach(function(d,i){var px=((i*44-(x-TX0)*1.4)%440+440)%440-40;d.setAttribute('x',px);});
  smoke.forEach(function(s,i){var k=((t*.35+i*.25)%1);s.setAttribute('cy',-104-k*18);s.setAttribute('cx',37+Math.sin(k*5+i)*4);s.setAttribute('opacity',1-k);s.setAttribute('r',4+k*6);});
  acc+=dt*v*.18;while(acc>=1){acc-=1;var e=EL(svg,x-62,214,3,2,'rgba(190,170,130,.8)',0);dust.add(e,{x:x-62,y:214,vx:-18-Math.random()*12,vy:-10-Math.random()*8,life:.7});}
  dust.step(dt,function(s,dt){s.life-=dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.el.setAttribute('cx',s.x);s.el.setAttribute('cy',s.y);s.el.setAttribute('opacity',Math.max(0,s.life/.7));return s.life>0;});
  var k=clamp((x-TX0)/(TX1-TX0),0,1);m.set(k,Math.round(k*100)+'%');
  if(!done&&x>=TX1-4&&v<14){done=true;v=0;b.disabled=true;api.msg('Xe đã đến nhà máy!','ok');later(700,api.finish);}}));
};

/* ===== 4. BỎ CUỐNG, HẠT, VỎ ===== */
S[3].act=function(api){var svg=api.svg;defs(svg);bg(svg,'#eef3f7');pill(svg,6,84,'🔪 REMOVE');
 R(svg,0,196,360,44,'url(#ktMetal)',0,0);L(svg,0,196,360,196,INK,2);
 /* thùng rác */
 var BX=300,BY=150;var bin=G(svg,{transform:'translate('+BX+','+BY+')'});var binBack=R(bin,-34,0,68,60,'#6c757d',5,2.2);var binIn=G(bin);R(bin,-34,0,68,60,'rgba(225,230,235,.25)',5,2.2);R(bin,-38,-6,76,9,'#8e99a3',3,2);T(bin,0,40,'waste',10,'middle','pl');
 /* quả cà chua to */
 var CX=150,CY=122,RR=52;var tg=G(svg,{transform:'translate('+CX+','+CY+')'});
 var flesh=EL(tg,0,0,RR,RR*.94,'url(#ktPulp)',2);var skin=G(tg);EL(skin,0,0,RR,RR*.94,'url(#ktTom)',2);EL(skin,-RR*.38,-RR*.42,RR*.26,RR*.13,'rgba(255,255,255,.6)',0);
 skin.setAttribute('opacity',1);
 var seedG=G(tg);seedG.setAttribute('display','none');EL(seedG,0,-RR*.12,RR*.55,RR*.42,'#ffd1b8',1.4);
 var seeds=[[-18,-18],[-4,-26],[12,-20],[22,-8],[-24,-4],[-8,-10],[8,-6],[-14,6],[4,8],[18,6]];seeds.forEach(function(s){EL(seedG,s[0],s[1],5,3,'#ffe27a',1.2);});
 /* cuống */
 var stem=G(svg);stem.setAttribute('class','pdrag');var stemHome=[CX,CY-RR+2];P(stem,starPts(0,0,28,10,5),'#3fa23a',2);C(stem,0,0,5,'#7bc96f',1.4);
 /* vỏ: dải vỏ cuộn */
 var peel=G(svg);peel.setAttribute('class','pdrag');var peelHome=[CX+RR*.75,CY+RR*.5];PA(peel,'M-22,-6 Q-8,-22 10,-14 Q26,-6 18,10 Q6,22 -14,12 Q-4,6 4,0 Q-4,-6 -12,-2',null,6,'#d62828');PA(peel,'M-22,-6 Q-8,-22 10,-14 Q26,-6 18,10 Q6,22 -14,12 Q-4,6 4,0 Q-4,-6 -12,-2',null,2.4,'#ff5a4a');
 /* nhãn */
 var lb=[T(svg,CX,CY-RR-20,'stem',12,'middle','pl'),T(svg,CX-80,CY-10,'seeds',12,'middle','pl'),T(svg,CX+82,CY+RR*.5+34,'skin',12,'middle','pl')];
 var parts=[{n:'stem',g:stem,hx:stemHome[0],hy:stemHome[1],x:stemHome[0],y:stemHome[1],on:true},{n:'seeds',g:seedG,hx:CX,hy:CY,x:CX,y:CY,on:false,real:true},{n:'skin',g:peel,hx:peelHome[0],hy:peelHome[1],x:peelHome[0],y:peelHome[1],on:true}];
 function put(p){if(p.n==='seeds'){setG(p.g,p.x-CX,p.y-CY);}else setG(p.g,p.x,p.y,p.rot||0);}
 /* hạt: có thể kéo sau khi cuống đã bỏ */
 var seedDrag=G(svg);seedDrag.setAttribute('class','pdrag');seedDrag.setAttribute('display','none');EL(seedDrag,0,0,28,22,'#ffd1b8',1.6);seeds.forEach(function(s){EL(seedDrag,s[0]*.55,s[1]*.55+6,3.6,2.2,'#ffe27a',1.1);});
 parts[1].g=seedDrag;parts[1].hx=CX;parts[1].hy=CY-6;parts[1].x=CX;parts[1].y=CY-6;parts[1].real=false;
 function put2(p){setG(p.g,p.x,p.y,p.rot||0);}
 put2(parts[0]);put2(parts[1]);put2(parts[2]);
 function clean(){flesh.setAttribute('fill','url(#ktPulp)');skin.setAttribute('display','none');}
 var removed=0;var m=counter(api,'🔪 Đã bỏ',3);var nt=X.note(api.ctl,'👈 Kéo CUỐNG, HẠT và VỎ ra khỏi quả cà chua, thả vào thùng rác.');
 if(api.quiet){skin.setAttribute('display','none');stem.setAttribute('display','none');peel.setAttribute('display','none');lb.forEach(function(l){l.style.display='none';});T(svg,CX,CY+4,'clean tomato',12,'middle','pl');m.set(1,'3/3');return;}
 var h=hint(svg,stemHome[0]+22,stemHome[1]-6);
 parts.forEach(function(p){p.dead=false;});
 parts.forEach(function(p,idx){var dr=drag(svg,p.g,{enabled:function(){return !p.dead&&!p.fly&&(idx!==1||parts[0].dead);},start:function(){h.style.display='none';},
  move:function(x,y){p.x=clamp(x,16,344);p.y=clamp(y,24,190);put2(p);},
  end:function(x,y){if(Math.abs(p.x-BX)<44&&p.y<BY+10){p.fly=true;var fy=BY+46-removed*4;drop(api,function(a,b){p.x=a;p.y=b;setG(p.g,a,b,(a-BX)*1.2,.7);},p.x,p.y,BX+(idx-1)*12,fy,function(){p.dead=true;removed++;m.set(removed/3,removed+'/3');lb[idx].style.display='none';
      if(idx===0){seedDrag.setAttribute('display','');nt.innerHTML='👈 Tiếp: kéo HẠT (ở giữa quả) và VỎ ra thùng rác.';api.msg('Đã bỏ cuống!','ok');}
      else api.msg(idx===1?'Đã bỏ hạt!':'Đã bỏ vỏ!','ok');
      if(idx===2){skin.setAttribute('display','none');}
      if(removed===3){clean();nt.innerHTML='✅ Quả cà chua đã sạch: chỉ còn phần thịt.';later(800,api.finish);}});}
   else{p.fly=true;back(api,function(a,b){p.x=a;p.y=b;put2(p);},p.x,p.y,p.hx,p.hy,function(){p.fly=false;});api.msg('Thả vào thùng rác bên phải nhé.','no');}}});api.track(function(){dr.off();});});
};

/* ===== 5. CHO VÀO THÙNG (khay nghiêng, cà chua lăn) ===== */
S[4].act=function(api){var svg=api.svg;defs(svg);bg(svg,'#f5efe1');pill(svg,6,100,'🪣 CONTAINER');
 R(svg,0,204,360,36,'url(#ktFloor)',0,0);L(svg,0,204,360,204,INK,2);
 var PX=170,PY=108,LEN=128,NT=6;
 /* thùng */
 var bk=vessel(svg,252,152,150,56,{back:'#8f98a2',rim:'#c9d0d7',r:6});var cont=bk.inner;T(svg,252,228,'container',11,'middle','pl');
 R(svg,198,158,0,0,'none',0,0);
 /* khay */
 var tray=G(svg,{transform:'translate('+PX+','+PY+')'});var trayBody=G(tray);R(trayBody,-LEN,0,LEN+6,8,'#b88a4a',3,2.2);R(trayBody,-LEN,-12,5,14,'#b88a4a',2,2);R(trayBody,-LEN-6,-3,0,0,'none',0,0);C(tray,0,4,6,'#7a4e1f',2);
 var legs=G(svg);R(legs,PX-6,PY+4,12,100,'#7a4e1f',2,1.8);
 var tms=[],inC=0,ang=0;
 for(var i=0;i<NT;i++){var g=tomato(svg,0,0,10,false);tms.push({g:g,s:14+i*19.5,v:0,st:'tray',rot:0,x:0,y:0,vx:0,vy:0});}
 function slotC(n){return [252-54+(n%5)*27+(n>=5?13:0),152+42-(n>=5?20:0)];}
 function place(o){var a=ang*Math.PI/180,lx=-LEN+o.s,ly=-8;var wx=PX+lx*Math.cos(a)-ly*Math.sin(a),wy=PY+lx*Math.sin(a)+ly*Math.cos(a);o.x=wx;o.y=wy;setG(o.g,wx,wy,o.rot);}
 /* đưa cà chua vào trong thùng: vẽ chúng giữa back và front -> chuyển g vào inner */
 function toInner(o){var cx=o.x-252,cy=o.y-152;cont.appendChild(o.g);setG(o.g,cx,cy,o.rot);}
 if(api.quiet){tms.forEach(function(o,i){var s=slotC(i);o.x=s[0]-252;o.y=s[1]-152;cont.appendChild(o.g);setG(o.g,o.x,o.y,0);});trayBody.setAttribute('transform','rotate(0)');return;}
 tms.forEach(place);var m=counter(api,'🪣 Cà chua trong thùng',NT);
 var nt=X.note(api.ctl,'👈 Kéo thanh trượt: khay nghiêng, cà chua lăn xuống thùng.');
 var sl=X.slider(api.ctl,{min:0,max:45,val:0,label:'Độ nghiêng khay',fmt:function(v){return v+'°';},input:function(v){ang=v;tray.setAttribute('transform','translate('+PX+','+PY+') rotate('+ang+')');}});
 var done=false,fell=0;
 api.track(loop(function(dt){var sn=Math.sin(ang*Math.PI/180);
  tms.forEach(function(o){
   if(o.st==='tray'){if(sn>.1){o.v=Math.min(260,o.v+520*sn*dt);}else o.v*=Math.pow(.02,dt);o.s+=o.v*dt;o.rot+=o.v*dt/10*57.3;
     if(o.s>=LEN-2){o.st='air';var a=ang*Math.PI/180;o.vx=o.v*Math.cos(a)*.9;o.vy=o.v*Math.sin(a)*.9;}place(o);}
   else if(o.st==='air'){o.vy+=720*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.rot+=140*dt;setG(o.g,o.x,o.y,o.rot);
     if(o.y>=142&&o.x>180&&o.x<326){o.st='in';var n=inC++;var s=slotC(n);var x0=o.x-252,y0=o.y-152;cont.appendChild(o.g);drop(api,function(a,b){setG(o.g,a,b,o.rot);},x0,y0,s[0]-252,s[1]-152,function(){fell++;m.set(fell/NT,fell+'/'+NT);if(fell===NT&&!done){done=true;sl.lock(true);api.msg('Cà chua đã vào hết trong thùng!','ok');later(800,api.finish);}});}
     else if(o.y>200){o.st='lost';o.y=200;setG(o.g,o.x,o.y,o.rot);}}
  });}));
};
})();
