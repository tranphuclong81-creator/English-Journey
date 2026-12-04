/* Bài 9 · Tái chế nhựa (recycling process of plastics) — 9 giai đoạn tương tác + bước ghép thứ tự.
   plastic.js: cấu hình bài + bộ vẽ dùng chung (window.PLU) + giai đoạn 1–5. plastic2.js: giai đoạn 6–9 + bước ghép. */
(function(){
var X=window.PHYS;if(!X||!window.wxMount)return;X.css();
var E=X.E,G=X.G,R=X.R,C=X.C,EL=X.EL,P=X.P,PA=X.PA,L=X.L,T=X.T,pill=X.pill,clamp=X.clamp,lerp=X.lerp,tween=X.tween,loop=X.loop,later=X.later,drag=X.drag,hold=X.hold,INK=X.INK;

var PL={id:'plastic',key:'wx-plastic-draft',ic:'♻️',title:'Tái chế nhựa',sub:'Recycling process of plastics',
 intro:{big:'♻️ Bài này em sẽ học vòng đời của đồ nhựa và cách chai nhựa được tái chế',why:'Quy trình là một vòng tròn 9 giai đoạn. Sau khi dùng, đồ nhựa đi theo <b>2 hướng</b>: một hướng ra bãi rác, một hướng quay lại thành sản phẩm mới. Chia làm 3 nhóm:',
  stages:[['Mua và dùng','sản phẩm nhựa được bán ở cửa hàng, người ta mua về và dùng.'],['Hướng 1: bỏ đi','túi nilon và rác bị vứt đi, cuối cùng nằm ở bãi chôn rác (landfill).'],['Hướng 2: tái chế','chai nhựa được thu gom, phân loại, chở bằng xe tải đến nhà máy, xử lý thành sản phẩm mới rồi quay lại cửa hàng.']]},
 steps:[
 {ic:'🏪',t:'Bày hàng ở cửa hàng',e:'shop',why:'Vòng tuần hoàn bắt đầu ở cửa hàng (shop): các sản phẩm bằng nhựa như chai nước, túi nilon, cốc nhựa được bày bán.',
  task:'Kéo 4 món hàng bằng nhựa từ thùng hàng lên kệ trong cửa hàng.',
  en:'<mark>First</mark>, plastic products <mark>are sold</mark> <mark>in shops</mark>.',vi:'Đầu tiên, các sản phẩm bằng nhựa được bán ở cửa hàng.',
  vocab:[['product','sản phẩm'],['sell – sold','bán'],['shop','cửa hàng'],['plastic','(bằng) nhựa']],
  tip:'sell (V1) – sold (V2) – sold (V3). Sản phẩm là vật bị bán nên dùng bị động: products are sold (không viết products sell).'},
 {ic:'🛒',t:'Người mua và dùng',e:'buy and use',why:'Người tiêu dùng (consumers) mua các sản phẩm này về nhà và sử dụng. Đây là giai đoạn ở giữa hàng trên cùng của sơ đồ.',
  task:'Kéo từng món hàng từ cửa hàng sang tay hai người mua. Mỗi người mua 2 món.',
  en:'<mark>These products are then bought</mark> <mark>and used</mark> <mark>by consumers</mark>.',vi:'Sau đó, những sản phẩm này được người tiêu dùng mua và sử dụng.',
  vocab:[['consumer','người tiêu dùng'],['buy – bought','mua'],['use','sử dụng'],['then','sau đó']],
  tip:'buy – bought – bought. Có thể viết chủ động: consumers then buy and use them. Hai động từ chung một chủ ngữ thì nối bằng and: are bought and used.'},
 {ic:'🗑️',t:'Túi nilon và rác bị vứt đi',e:'bags and rubbish',why:'Sau khi dùng, đồ nhựa đi theo 2 hướng. Túi nilon và rác nhựa khác bị vứt đi như rác thải (rubbish), còn chai nhựa được giữ lại để tái chế.',
  task:'Phân loại 6 món đồ đã dùng: túi nilon và bao rác bỏ vào thùng rác đen, chai nhựa bỏ vào thùng tái chế xanh.',
  en:'<mark>After use</mark>, plastic bags and other rubbish <mark>are thrown away</mark>, <mark>whereas</mark> bottles <mark>are kept for recycling</mark>.',vi:'Sau khi dùng, túi nilon và các loại rác khác bị vứt đi, trong khi chai nhựa được giữ lại để tái chế.',
  vocab:[['rubbish','rác'],['throw away – thrown','vứt đi'],['whereas','trong khi (so sánh)'],['recycling','sự tái chế']],
  tip:'throw – threw – thrown. whereas dùng để so sánh 2 hướng khác nhau, rất hợp với yêu cầu “make comparisons” của đề.'},
 {ic:'🏔️',t:'Rác ra bãi chôn rác',e:'landfill',why:'Túi nilon và rác được chở đến bãi chôn rác (landfill) và bị chôn ở đó. Đây là điểm cuối của hướng 1: phần nhựa này không quay lại vòng tuần hoàn.',
  task:'Nhấn giữ nút “Đổ rác” để xe rác đổ hết rác xuống bãi chôn rác.',
  en:'This waste <mark>ends up</mark> <mark>in landfill</mark>, <mark>where</mark> it <mark>is buried</mark>.',vi:'Lượng rác này cuối cùng nằm ở bãi chôn rác, nơi nó bị chôn xuống đất.',
  vocab:[['landfill','bãi chôn rác'],['end up in','cuối cùng nằm ở'],['bury – buried','chôn'],['waste','rác thải']],
  tip:'end up + in/at + nơi chốn: ends up in landfill. “where it is buried” là mệnh đề quan hệ thêm thông tin về landfill.'},
 {ic:'♻️',t:'Thu gom chai nhựa',e:'collecting',why:'Ở hướng 2, chai nhựa đã dùng được thu gom (collected) từ nhà dân, đường phố và các điểm bỏ rác tái chế.',
  task:'Bấm vào từng chai nhựa rơi trong công viên để thu gom vào thùng tái chế. Gom đủ 8 chai.',
  en:'<mark>Meanwhile</mark>, the used plastic bottles <mark>are collected</mark>.',vi:'Trong khi đó, những chai nhựa đã dùng được thu gom lại.',
  vocab:[['meanwhile','trong khi đó'],['collect','thu gom'],['used','đã qua sử dụng'],['bottle','chai']],
  tip:'Meanwhile + dấu phẩy, dùng để chuyển sang hướng thứ hai của quy trình. used bottles = chai đã dùng (used là tính từ).'},
 {ic:'🏭',t:'Phân loại ở nhà phân loại',e:'sorting house',why:'Chai nhựa được đưa đến nhà phân loại (sorting house). Ở đây chai được chia theo loại và màu để tái chế cho đúng.',
  task:'Chai chạy trên băng chuyền. Kéo từng chai vào thùng cùng màu: xanh lá, xanh dương, trong suốt. Phân loại đủ 9 chai.',
  en:'<mark>Next</mark>, they <mark>are taken to</mark> <mark>a sorting house</mark>, <mark>where</mark> they <mark>are sorted</mark>.',vi:'Tiếp theo, chúng được đưa đến một nhà phân loại, nơi chúng được phân loại.',
  vocab:[['sorting house','nhà phân loại'],['sort','phân loại'],['take to – taken','đưa đến'],['type','loại']],
  tip:'take – took – taken. sort into + nhóm: they are sorted into different types.'},
 {ic:'🚚',t:'Chở bằng xe tải',e:'driving',why:'Nhựa đã phân loại được chất lên xe tải và chở (transported) đến nhà máy xử lý.',
  task:'Nhấn giữ nút “Lái xe” để xe chạy, thả ra để phanh. Dừng xe trong khung cam trước cổng nhà máy.',
  en:'<mark>After that</mark>, the sorted plastic <mark>is transported</mark> <mark>by lorry</mark> <mark>to a processing plant</mark>.',vi:'Sau đó, nhựa đã phân loại được chở bằng xe tải đến một nhà máy xử lý.',
  vocab:[['transport','vận chuyển'],['lorry / truck','xe tải'],['processing plant','nhà máy xử lý'],['sorted','đã phân loại']],
  tip:'Đề ghi “driving”, khi viết nên đổi thành bị động: is transported / is delivered by lorry. Phương tiện dùng by + danh từ, không có a/the: by lorry.'},
 {ic:'⚙️',t:'Xử lý thành sản phẩm mới',e:'processing',why:'Ở nhà máy, nhựa được xử lý (processed): nung chảy rồi ép vào khuôn để làm thành sản phẩm mới.',
  task:'Kéo thanh nhiệt độ vào vùng xanh để nhựa chảy ra. Đừng để quá nóng kẻo nhựa cháy. Nhựa chảy hết thì bấm “Đổ vào khuôn”.',
  en:'<mark>At the plant</mark>, the plastic <mark>is processed</mark>: it <mark>is melted</mark> and <mark>made into</mark> new products.',vi:'Ở nhà máy, nhựa được xử lý: nó được nung chảy và làm thành sản phẩm mới.',
  vocab:[['process','xử lý'],['melt','nung chảy'],['made into','làm thành'],['new','mới']],
  tip:'make – made – made. make A into B = biến A thành B: the plastic is made into new products.'},
 {ic:'📦',t:'Sản phẩm quay lại cửa hàng',e:'products',why:'Giai đoạn cuối: sản phẩm mới được chở quay lại cửa hàng để bán, và vòng tuần hoàn bắt đầu lại từ đầu.',
  task:'Kéo 4 sản phẩm mới từ nhà máy lên kệ cửa hàng để khép lại vòng tuần hoàn.',
  en:'<mark>Finally</mark>, the new products <mark>are delivered</mark> <mark>back to shops</mark>, and the cycle <mark>begins again</mark>.',vi:'Cuối cùng, sản phẩm mới được giao trở lại cửa hàng, và vòng tuần hoàn bắt đầu lại.',
  vocab:[['deliver','giao hàng'],['back to','trở lại'],['cycle','vòng tuần hoàn'],['begin again','bắt đầu lại']],
  tip:'begin – began – begun. Câu cuối nên nhắc lại ý vòng tròn: the cycle begins again / starts once more.'},
 {ic:'🧩',t:'Ghép 9 giai đoạn',e:'overview',order:true,orderScene:function(){return '';},
  why:'Cả quy trình có 9 giai đoạn. Em hãy sắp xếp lại cho đúng thứ tự.',
  task:'Bấm các thẻ theo đúng thứ tự từ giai đoạn 1 đến 9.',
  en:'<mark>Overall</mark>, the process is <mark>a cycle</mark> of nine stages, and <mark>after use</mark> plastic <mark>follows two routes</mark>: bags and rubbish go to landfill, <mark>while</mark> bottles are recycled into new products.',
  vi:'Nhìn chung, quy trình là một vòng tuần hoàn gồm chín giai đoạn, và sau khi dùng nhựa đi theo hai hướng: túi và rác ra bãi chôn rác, trong khi chai được tái chế thành sản phẩm mới.',
  vocab:[['overall','nhìn chung'],['cycle','vòng tuần hoàn'],['route','hướng, con đường'],['while','trong khi']],
  tip:'Overview của sơ đồ vòng tròn có nhánh: nói số giai đoạn, nói đó là vòng tuần hoàn, và nêu 2 hướng đi sau khi dùng.'}],
 order:[['Shop','🏪'],['Buy & use','🛒'],['Bags & rubbish','🗑️'],['Landfill','🏔️'],['Collecting','♻️'],['Sorting house','🏭'],['Driving','🚚'],['Processing','⚙️'],['Products','📦']],
 fin:{big:'🎉 Em đã hiểu vòng tái chế nhựa!',why:'Đọc lại các câu: mỗi câu là một giai đoạn, có <b>từ nối</b> (First, Then, After use, Meanwhile, Next, After that, Finally), <b>thể bị động</b> và <b>từ so sánh</b> (whereas, while) để nói 2 hướng đi của nhựa.'},
 prompt:'The diagram below shows the recycling process of plastics.<br><br>Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
 frame:['Mở bài: The diagram illustrates how plastic products are used and how some of them are recycled.',
  'Overview: Overall, the process is a cycle of nine stages. After use, plastic follows two different routes: bags and rubbish end up in landfill, while bottles are recycled into new products and return to shops.',
  'Thân bài 1 (mua, dùng và bỏ đi): First, plastic products are sold in shops. These products are then bought and used by consumers. After use, plastic bags and other rubbish are thrown away, and this waste ends up in landfill, where it is buried.',
  'Thân bài 2 (tái chế): Meanwhile, the used plastic bottles are collected and taken to a sorting house, where they are sorted. After that, the sorted plastic is transported by lorry to a processing plant. At the plant, it is melted and made into new products. Finally, these products are delivered back to shops, and the cycle begins again.'],
 kv:{},img:'wx/img/process-plastic.jpg',imgBottom:true};
window.WX_PLASTIC=PL;
var S=PL.steps;

/* ================= bộ vẽ dùng chung ================= */
var U={};
U.bg=function(svg,sky,gr){R(svg,0,0,360,240,sky||'#eaf4ff',0,0);R(svg,0,210,360,30,gr||'#d9cfb8',0,0);L(svg,0,210,360,210,INK,2.2);};
U.hint=function(svg,x,y){var h=T(svg,x,y,'👆',20,'middle','pl');h.setAttribute('class','ppulse');h.style.pointerEvents='none';return h;};
U.ring=function(svg,x,y,r){var c=C(svg,x,y,r||11,'none',1.8);c.setAttribute('stroke','#ff8f1f');c.setAttribute('stroke-dasharray','3 3');return c;};
U.at=function(g,x,y,s){g.setAttribute('transform','translate('+(+x).toFixed(1)+','+(+y).toFixed(1)+')'+(s?' scale('+s+')':''));return g;};
U.pos=function(g){var m=/translate\(([-\d.]+)[ ,]+([-\d.]+)\)/.exec(g.getAttribute('transform')||'')||[0,0,0];return [+m[1],+m[2]];};
/* đồ nhựa: gốc toạ độ ở đáy giữa */
var BC={green:'#7fc28a',blue:'#6f8fd6',clear:'#dff2fa'};
U.bottle=function(p,col,used){var g=G(p);col=col||'#8fd3ff';R(g,-6,-20,12,20,used?'#f2f6f8':col,3,2);R(g,-3,-25,6,5,used?'#f2f6f8':col,1,1.8);R(g,-3.6,-28,7.2,3.4,'#e8590c',1,1.6);if(!used)R(g,-3,-15,6,7,'rgba(255,255,255,.55)',1,0);return g;};
U.bag=function(p){var g=G(p);PA(g,'M-10,-15 L10,-15 L12,0 L-12,0Z','#f5f5f0',2);PA(g,'M-6,-15 Q-6,-23 -1,-23 M6,-15 Q6,-23 1,-23',null,1.8);return g;};
U.trash=function(p){var g=G(p);PA(g,'M-12,0 Q-15,-14 -4,-16 L-2,-21 L2,-21 L4,-16 Q15,-14 12,0Z','#3b3b40',2);L(g,-3,-19,3,-19,'#f2c14e',2);return g;};
U.cup=function(p){var g=G(p);P(g,'-7,-18 7,-18 5,0 -5,0','#ffd6a5',2);R(g,-8,-21,16,3,'#e8590c',1,1.6);return g;};
U.item=function(p,k,o){if(k==='bag')return U.bag(p);if(k==='trash')return U.trash(p);if(k==='cup')return U.cup(p);return U.bottle(p,(o&&o.col)||'#8fd3ff',o&&o.used);};
/* cửa hàng: x,y = góc trên trái, rộng 110, đáy ở y+114 */
U.shop=function(p,x,y){var g=G(p);R(g,x,y+22,110,92,'#f2b48c',0,2.4);R(g,x-4,y,118,12,'#2f7a5f',3,2.4);
 for(var i=0;i<8;i++)R(g,x-4+i*14.75,y+12,14.75,10,i%2?'#ffffff':'#e5484d',0,1.6);
 R(g,x+8,y+30,62,72,'#dff3f7',2,2.2);L(g,x+8,y+62,x+70,y+62,'#8a6a43',3);L(g,x+8,y+98,x+70,y+98,'#8a6a43',3);
 R(g,x+78,y+46,24,68,'#8a5a3c',2,2.2);C(g,x+97,y+82,1.8,INK,0);T(g,x+55,y-5,'Shop',10,'middle','pl');
 return {g:g,slots:[[x+24,y+62],[x+52,y+62],[x+24,y+98],[x+52,y+98]]};};
/* người: x = giữa, y = chân */
U.person=function(p,x,y,col,skirt){var g=G(p);L(g,x-3,y-12,x-4,y,INK,2.4);L(g,x+3,y-12,x+4,y,INK,2.4);
 if(skirt)P(g,(x-9)+','+(y-12)+' '+(x+9)+','+(y-12)+' '+(x+5)+','+(y-30)+' '+(x-5)+','+(y-30),col,2);else R(g,x-7,y-30,14,19,col,4,2);
 L(g,x-7,y-26,x-12,y-16,INK,2.4);L(g,x+7,y-26,x+12,y-16,INK,2.4);C(g,x,y-37,6.5,'#f6d2b0',2);return g;};
/* xe tải: gốc ở giữa đáy bánh */
U.truck=function(p,col,cab){var g=G(p);R(g,-42,-30,54,24,col||'#f2a33a',2,2.2);for(var i=0;i<6;i++)L(g,-36+i*8,-27,-36+i*8,-9,'rgba(43,33,24,.35)',1.6);
 PA(g,'M12,-6 L12,-24 L26,-24 L34,-14 L34,-6Z',cab||'#e8590c',2.2);R(g,16,-21,9,7,'#cfeefe',1,1.6);R(g,-44,-8,80,4,'#4a525a',1,1.6);
 [-30,-14,24].forEach(function(cx){C(g,cx,-1,5.5,'#2b2118',0);C(g,cx,-1,2.2,'#c3ccd4',0);});return g;};
/* nhà máy: x,y = góc trên trái thân, rộng 86, cao 50 */
U.factory=function(p,x,y,lab){var g=G(p);R(g,x+62,y-30,11,32,'#e5484d',1,2);for(var i=0;i<3;i++)R(g,x+62,y-26+i*10,11,4,'#fff',0,0);
 P(g,x+','+y+' '+(x+20)+','+(y-14)+' '+(x+20)+','+y+' '+(x+40)+','+(y-14)+' '+(x+40)+','+y+' '+(x+60)+','+(y-14)+' '+(x+60)+','+y,'#6f7b86',2);
 R(g,x,y,86,50,'#c9b8a0',0,2.4);for(var r=0;r<2;r++)for(var c=0;c<5;c++)R(g,x+7+c*15,y+9+r*17,10,10,(r+c)%3?'#ffe9a8':'#ffffff',1,1.4);
 if(lab)T(g,x+43,y+64,lab,9.5,'middle','pl');return g;};
U.smoke=function(api,svg,x,y){var puffs=[];for(var i=0;i<3;i++){var c=C(svg,x,y,4,'#c7d0d8',0);c.setAttribute('opacity','.8');puffs.push({el:c,t:i/3});}
 api.track(loop(function(dt){puffs.forEach(function(q){q.t+=dt*.35;if(q.t>1)q.t-=1;q.el.setAttribute('cy',(y-q.t*26).toFixed(1));q.el.setAttribute('cx',(x+q.t*10).toFixed(1));q.el.setAttribute('r',(3+q.t*6).toFixed(1));q.el.setAttribute('opacity',(.85-q.t*.8).toFixed(2));});}));};
/* thùng: x = giữa, y = đáy */
U.bin=function(p,x,y,col,lab,sym){var g=G(p);P(g,(x-17)+','+(y-30)+' '+(x+17)+','+(y-30)+' '+(x+14)+','+y+' '+(x-14)+','+y,col,2.2);R(g,x-20,y-35,40,6,col,2,2.2);
 if(sym)T(g,x,y-10,sym,13,'middle','pl');if(lab)T(g,x,y+13,lab,9,'middle','pl');return g;};
/* kéo một hình đến đích; find(x,y) trả về đích hoặc null */
U.dnd=function(api,svg,el,sx,sy,find,ok,no){el.setAttribute('class','pdrag');U.at(el,sx,sy);var cx=sx,cy=sy,live=true;
 var dr=drag(svg,el,{enabled:function(){return live;},start:function(){if(api.hint)api.hint.style.display='none';el.parentNode.appendChild(el);},
  move:function(x,y,dx,dy,tx,ty){cx=sx+tx;cy=sy+ty;U.at(el,cx,cy);},
  end:function(){var t=find(cx,cy);if(t){live=false;dr.off();ok(t,cx,cy);return;}var x0=cx,y0=cy;cx=sx;cy=sy;api.track(tween(240,function(k){U.at(el,lerp(x0,sx,k),lerp(y0,sy,k));},null,X.easeOut));if(no)api.msg(typeof no==='function'?no(x0,y0):no,'no');}});
 api.track(function(){dr.off();});return dr;};
U.fly=function(api,el,x0,y0,x1,y1,ms,end){return api.track(tween(ms||260,function(k){U.at(el,lerp(x0,x1,k),lerp(y0,y1,k));},end,X.easeOut));};
U.near=function(list,x,y,r,skip){var b=-1,bd=r;list.forEach(function(s,j){if(skip&&skip[j])return;var d=Math.hypot(s[0]-x,s[1]-y);if(d<bd){bd=d;b=j;}});return b;};
window.PLU={U:U,PL:PL,BC:BC};

/* ===== 1. BÀY HÀNG Ở CỬA HÀNG ===== */
S[0].act=function(api){var svg=api.svg;U.bg(svg);var sh=U.shop(svg,206,96);pill(svg,6,70,'🏪 SHOP');
 R(svg,22,186,110,24,'#c58b4e',3,2.2);L(svg,22,192,132,192,'#8a5a3c',2);T(svg,77,224,'New products',9.5,'middle','pl');
 var kinds=['bottle','bag','cup','bottle'],mt=X.meter(api.ctl,'🏪 Hàng trên kệ');
 if(api.quiet){sh.slots.forEach(function(s,i){U.at(U.item(svg,kinds[i]),s[0],s[1]);});mt.set(1,'4/4');return;}
 var used=[],n=0,rings=sh.slots.map(function(s){return U.ring(svg,s[0],s[1]-12,13);});api.hint=U.hint(svg,48,170);mt.set(0,'0/4');
 X.note(api.ctl,'👈 Kéo 4 món hàng bằng nhựa từ thùng hàng (bên trái) lên kệ trong cửa hàng, vào các vòng cam.');
 kinds.forEach(function(k,i){var g=U.item(svg,k);
  U.dnd(api,svg,g,40+i*25,188,function(x,y){var j=U.near(sh.slots,x,y,26,used);return j>=0?{j:j}:null;},
   function(t){used[t.j]=1;n++;rings[t.j].setAttribute('display','none');U.at(g,sh.slots[t.j][0],sh.slots[t.j][1]);mt.set(n/4,n+'/4');api.msg('Đã bày '+n+'/4 món. ✔','ok');
    if(n===4){api.msg('Cửa hàng đã bày đủ hàng bằng nhựa! 🏪','ok');later(900,api.finish);}},'Đặt món hàng vào vòng cam trên kệ cửa hàng nhé.');});};

/* ===== 2. MUA VÀ DÙNG ===== */
S[1].act=function(api){var svg=api.svg;U.bg(svg);var sh=U.shop(svg,14,96);pill(svg,6,96,'🛒 BUY AND USE');
 var ppl=[[236,210,'#3f8fd2',false],[306,210,'#e5799a',true]];ppl.forEach(function(q){U.person(svg,q[0],q[1],q[2],q[3]);});
 T(svg,271,148,'Consumers',9.5,'middle','pl');
 var kinds=['bottle','cup','bottle','bag'],mt=X.meter(api.ctl,'🛒 Đã mua');
 function spot(pi,k){return [ppl[pi][0]+(k?14:-14),206];}
 if(api.quiet){kinds.forEach(function(k,i){var s=spot(i<2?0:1,i%2);U.at(U.item(svg,k,{used:true}),s[0],s[1]);});mt.set(1,'4/4');return;}
 var got=[0,0],n=0,items=[],rings=ppl.map(function(q){return U.ring(svg,q[0],q[1]-22,22);});api.hint=U.hint(svg,52,120);mt.set(0,'0/4');
 X.note(api.ctl,'👈 Kéo từng món hàng trên kệ sang hai người mua (vòng cam). Mỗi người mua 2 món. Mua đủ, họ sẽ dùng hết.');
 kinds.forEach(function(k,i){var g=U.item(svg,k);items.push(g);
  U.dnd(api,svg,g,sh.slots[i][0],sh.slots[i][1],function(x,y){var j=U.near(ppl.map(function(q){return [q[0],q[1]-22];}),x,y,30);return j>=0&&got[j]<2?{j:j}:null;},
   function(t){var s=spot(t.j,got[t.j]);got[t.j]++;n++;U.at(g,s[0],s[1]);g.removeAttribute('class');if(got[t.j]===2)rings[t.j].setAttribute('display','none');mt.set(n/4,n+'/4');api.msg('Đã bán '+n+'/4 món. ✔','ok');
    if(n===4){api.msg('Người mua đã mua đủ và bắt đầu dùng… 🥤','ok');
     api.track(tween(1400,function(kk){items.forEach(function(it){it.setAttribute('opacity',(1-kk*.45).toFixed(2));});},function(){
      items.forEach(function(it,ii){var p=U.pos(it);var nw=U.item(svg,kinds[ii],{used:true});U.at(nw,p[0],p[1]);it.setAttribute('display','none');});
      api.msg('Dùng xong rồi! Giờ đồ nhựa đã qua sử dụng sẽ đi đâu? 🤔','ok');later(900,api.finish);}));}},
   function(x,y){var j=U.near(ppl.map(function(q){return [q[0],q[1]-22];}),x,y,30);return j>=0?'Người này đã mua đủ 2 món, đưa cho người còn lại nhé.':'Kéo món hàng đến tay người mua (vòng cam).';});});};

/* ===== 3. PHÂN LOẠI: RÁC hay TÁI CHẾ ===== */
S[2].act=function(api){var svg=api.svg;U.bg(svg);pill(svg,6,130,'🗑️ BAGS AND RUBBISH');
 U.person(svg,30,210,'#3f8fd2',false);U.person(svg,62,210,'#e5799a',true);
 var BN=[[262,206,'rubbish'],[324,206,'bottle']];U.bin(svg,262,206,'#3b3b40','Rubbish','🗑️');U.bin(svg,324,206,'#3f8fd2','Recycling','♻️');
 var it=[['bag',104,196],['bottle',134,204],['trash',164,198],['bottle',190,190],['bag',150,170],['bottle',112,166]];
 var mt=X.meter(api.ctl,'🧺 Đã phân loại');
 if(api.quiet){mt.set(1,'6/6');T(svg,262,150,'bags, rubbish',9,'middle','pl');T(svg,324,150,'bottles',9,'middle','pl');L(svg,262,154,262,166,INK,1.6);L(svg,324,154,324,166,INK,1.6);return;}
 var n=0;api.hint=U.hint(svg,150,140);mt.set(0,'0/6');
 X.note(api.ctl,'👈 Túi nilon (trắng) và bao rác (đen) bỏ vào <b>thùng rác đen</b>. Chai nhựa bỏ vào <b>thùng tái chế xanh</b>.');
 it.forEach(function(q){var g=U.item(svg,q[0],{used:true});var want=q[0]==='bottle'?1:0;
  U.dnd(api,svg,g,q[1],q[2],function(x,y){var j=U.near(BN.map(function(b){return [b[0],b[1]-24];}),x,y,28);return j===want?{j:j}:null;},
   function(t){n++;mt.set(n/6,n+'/6');api.track(tween(260,function(k){U.at(g,BN[t.j][0],BN[t.j][1]-28+k*20,1-k*.6);},function(){g.setAttribute('display','none');},X.easeOut));
    api.msg(want?'Chai nhựa giữ lại để tái chế. ♻️ '+n+'/6':'Túi và rác bị vứt đi. 🗑️ '+n+'/6','ok');
    if(n===6){api.msg('Đã phân loại xong! Túi và rác đi một hướng, chai nhựa đi hướng khác.','ok');later(900,api.finish);}},
   function(x,y){var j=U.near(BN.map(function(b){return [b[0],b[1]-24];}),x,y,28);return j>=0?(want?'Chai nhựa còn tái chế được, bỏ vào thùng tái chế xanh nhé!':'Túi nilon và bao rác không được tái chế ở đây, bỏ vào thùng rác đen.'):'Kéo vào một trong hai thùng bên phải.';});});};

/* ===== 4. BÃI CHÔN RÁC ===== */
S[3].act=function(api){var svg=api.svg;U.bg(svg,'#eef3f6','#c9b48e');pill(svg,6,90,'🏔️ LANDFILL');
 PA(svg,'M150,210 L176,236 L330,236 L352,210Z','#8a6a43',2.2);T(svg,262,229,'Landfill',10,'middle','pl');
 var pile=PA(svg,'M176,236 L330,236Z','#d95f43',2);
 function setPile(k){var h=4+k*40;pile.setAttribute('d','M178,236 Q200,'+(236-h*.7).toFixed(1)+' 230,'+(236-h).toFixed(1)+' Q262,'+(236-h*1.15).toFixed(1)+' 292,'+(236-h*.9).toFixed(1)+' Q318,'+(236-h*.55).toFixed(1)+' 330,236Z');}
 [[214,46],[250,36],[292,52]].forEach(function(b,i){var g=G(svg);PA(g,'M-6,0 Q-3,-4 0,0 Q3,-4 6,0',null,1.8);g.setAttribute('class','pbob');g.style.animationDelay=(i*.4)+'s';U.at(g,b[0],b[1]);});
 var tr=G(svg),bed=G(tr);R(bed,-42,-30,54,24,'#5d6b4a',2,2.2);var cab=G(tr);PA(cab,'M12,-6 L12,-24 L26,-24 L34,-14 L34,-6Z','#8f9c6c',2.2);R(cab,16,-21,9,7,'#cfeefe',1,1.6);R(tr,-44,-8,80,4,'#4a525a',1,1.6);
 [-30,-14,24].forEach(function(cx){C(tr,cx,-1,5.5,'#2b2118',0);C(tr,cx,-1,2.2,'#c3ccd4',0);});U.at(tr,96,206);
 tr.setAttribute('transform','translate(114,206) scale(-1,1)');
 var mt=X.meter(api.ctl,'🏔️ Rác trong bãi');
 if(api.quiet){setPile(1);mt.set(1,'100%');return;}
 var lvl=0,holding=false,done=false,tilt=0,bits=[];setPile(0);mt.set(0,'0%');
 var btn=X.button(api.ctl,'🚛 Đổ rác (nhấn giữ)','go');
 X.note(api.ctl,'👈 <b>Nhấn giữ</b> nút để nâng thùng xe và đổ rác xuống bãi. Đổ cho đến khi đầy 100%.');
 api.track(hold(btn,function(){holding=true;},function(){holding=false;}));
 api.track(loop(function(dt){if(done)return;tilt=clamp(tilt+(holding?1:-1)*dt*2.2,0,1);bed.setAttribute('transform','rotate('+(tilt*-38).toFixed(1)+' -42 -6)');
  if(holding&&tilt>.6)lvl=Math.min(1,lvl+dt*.26);if(holding&&tilt>.6&&Math.random()<dt*9){var b=Math.random()<.5?U.trash(svg):U.bag(svg);bits.push({el:b,x:144+Math.random()*10,y:176,vx:70+Math.random()*80,vy:-60});}
  bits.forEach(function(b){b.vy+=260*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;U.at(b.el,b.x,b.y,.7);if(b.y>236-lvl*40-6&&b.x>176||b.y>250){b.dead=true;if(b.el.parentNode)b.el.parentNode.removeChild(b.el);}});
  bits=bits.filter(function(b){return !b.dead;});setPile(lvl);mt.set(lvl,Math.round(lvl*100)+'%');
  if(lvl>=1){done=true;btn.disabled=true;bed.setAttribute('transform','');api.msg('Rác đã nằm lại ở bãi chôn rác. Phần nhựa này không quay lại vòng tuần hoàn. 🏔️','ok');later(1000,api.finish);}}));};

/* ===== 5. THU GOM CHAI ===== */
S[4].act=function(api){var svg=api.svg;U.bg(svg,'#e8f6ff','#b9dc9a');pill(svg,6,100,'♻️ COLLECTING');
 [[40,150],[120,140],[200,152]].forEach(function(t){R(svg,t[0]-3,t[1],6,60,'#8a5a3c',1,1.8);C(svg,t[0],t[1]-6,20,'#6fbf6a',2);});
 R(svg,0,200,360,10,'#cfc6b2',0,0);
 var BX=322,BY=206;U.bin(svg,BX,BY,'#3f8fd2','Collecting','♻️');
 var spots=[[30,196],[78,182],[110,204],[150,186],[186,200],[226,184],[254,204],[92,226]],cols=['#7fc28a','#8fd3ff','#6f8fd6','#dff2fa','#7fc28a','#8fd3ff','#6f8fd6','#dff2fa'];
 var mt=X.meter(api.ctl,'♻️ Chai đã gom');
 if(api.quiet){for(var q=0;q<3;q++)U.at(U.bottle(svg,cols[q]),BX-8+q*8,BY-34,.8);mt.set(1,'8/8');return;}
 var n=0;api.hint=U.hint(svg,150,160);mt.set(0,'0/8');
 X.note(api.ctl,'👈 <b>Bấm</b> vào từng chai nhựa nằm trong công viên để thu gom vào thùng tái chế. Gom đủ 8 chai.');
 spots.forEach(function(s,i){var g=U.bottle(svg,cols[i]);g.style.cursor='pointer';var ang=(i%3-1)*55;g.setAttribute('transform','translate('+s[0]+','+s[1]+') rotate('+ang+')');var hit=C(g,0,-12,16,'rgba(0,0,0,0.001)',0);var got=false;
  g.addEventListener('click',function(){if(got)return;got=true;api.hint.style.display='none';n++;mt.set(n/8,n+'/8');
   api.track(tween(520,function(k,t){var x=lerp(s[0],BX,t),y=lerp(s[1],BY-34,t)-Math.sin(t*Math.PI)*50;g.setAttribute('transform','translate('+x.toFixed(1)+','+y.toFixed(1)+') rotate('+(ang*(1-t)).toFixed(1)+') scale('+(1-t*.3).toFixed(2)+')');},function(){g.setAttribute('display','none');},X.ease));
   api.msg('Đã gom '+n+'/8 chai. ✔','ok');if(n===8){api.msg('Đã thu gom hết chai nhựa! ♻️ Giờ chúng sẽ được đưa đi phân loại.','ok');later(1100,api.finish);}});});};
})();
