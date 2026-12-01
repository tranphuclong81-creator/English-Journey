/* Bài 8 · Bộ lọc nước bằng cát (sand filter) — 9 giai đoạn tương tác + bước ghép thứ tự.
   sand.js: cấu hình bài + bộ vẽ dùng chung (window.SDU) + giai đoạn 1–5. sand2.js: giai đoạn 6–9 + bước ghép. */
(function(){
var X=window.PHYS;if(!X||!window.wxMount)return;X.css();
var E=X.E,G=X.G,R=X.R,C=X.C,EL=X.EL,P=X.P,PA=X.PA,L=X.L,T=X.T,pill=X.pill,clamp=X.clamp,lerp=X.lerp,tween=X.tween,loop=X.loop,later=X.later,drag=X.drag,INK=X.INK;

var SD={id:'sand',key:'wx-sand-draft',ic:'🚰',title:'Bộ lọc nước bằng cát',sub:'Sand filter water system',
 intro:{big:'🚰 Bài này em sẽ học cách một hệ thống lọc nước bằng cát hoạt động',why:'Hệ thống gồm 3 thùng đặt cao thấp khác nhau, nước đi từ thùng cao xuống thùng thấp. Quy trình có 9 giai đoạn, chia làm 3 nhóm:',
  stages:[['Nước chưa xử lý','đổ nước bẩn vào thùng trên cùng, rồi mở vòi cho nước chảy xuống bộ lọc.'],['Lọc trong thùng kim loại','nước vào qua miệng inlet, thấm qua lớp cát và lớp sỏi nhỏ, gom vào ống có lỗ rồi ra ngoài bằng ống xả.'],['Chứa và sử dụng','một đường ống dẫn nước đã lọc xuống thùng chứa, mở vòi cuối để lấy nước vào xô.']]},
 steps:[
 {ic:'🪣',t:'Đổ nước chưa xử lý',e:'untreated water',why:'Nước chưa xử lý (untreated water) được đổ vào chiếc thùng đặt trên cùng của hệ thống. Thùng đặt cao để nước có thể tự chảy xuống các thùng thấp hơn.',
  task:'Kéo từng xô nước đục lên miệng thùng trên cùng. Đổ đủ 4 xô.',
  en:'<mark>First</mark>, <mark>untreated water is poured</mark> <mark>into a container</mark> at the top of the system.',vi:'Đầu tiên, nước chưa xử lý được đổ vào một thùng chứa ở trên cùng của hệ thống.',
  vocab:[['untreated','chưa xử lý'],['pour','rót, đổ'],['container','thùng chứa'],['system','hệ thống']],
  tip:'untreated = un- (không) + treated (được xử lý). pour là ngoại động từ nên dùng bị động: water is poured into a container.'},
 {ic:'🚰',t:'Mở vòi cho nước chảy',e:'tap',why:'Nước từ thùng trên cùng chảy qua một cái vòi (tap) rồi vào bộ lọc cát ở thùng giữa. Mở vòi vừa phải thì nước chảy đều, mở quá to thì bộ lọc bị tràn.',
  task:'Kéo thanh trượt để mở vòi. Để nước đầy dần trong bộ lọc, đừng mở quá to kẻo tràn.',
  en:'The water <mark>then flows through a tap</mark> <mark>into the sand filter</mark>.',vi:'Sau đó, nước chảy qua một cái vòi vào bộ lọc cát.',
  vocab:[['tap','vòi nước'],['flow','chảy'],['filter','bộ lọc'],['through','xuyên qua, qua']],
  tip:'flow là nội động từ nên KHÔNG dùng bị động: the water flows (không viết is flowed). “through a tap” = đi qua cái vòi; “into the filter” = vào trong bộ lọc.'},
 {ic:'📥',t:'Nước vào qua miệng inlet',e:'inlet',why:'Bên trong bộ lọc là một thùng kim loại 200 lít. Nước đi vào thùng qua miệng vào (inlet) ở phía trên, rồi dồn xuống bên dưới.',
  task:'Kéo đầu ống nước (màu cam) đến miệng inlet ở phía trên bên phải của thùng. Nối xong, nước sẽ tự chảy vào.',
  en:'It <mark>enters the filter</mark> <mark>through an inlet</mark> at the top of the metal container.',vi:'Nó đi vào bộ lọc qua một miệng vào ở phía trên của thùng kim loại.',
  vocab:[['inlet','cửa vào'],['enter','đi vào'],['metal container','thùng kim loại'],['at the top of','ở phía trên của']],
  tip:'enter + tân ngữ, không thêm giới từ: it enters the filter (không viết enters into). inlet (cửa vào) đối lập với outlet (cửa ra).'},
 {ic:'🏖️',t:'Nước thấm qua lớp cát',e:'sand',why:'Nước đi xuống qua một lớp cát dày. Các hạt bụi bẩn bị mắc lại giữa các hạt cát nên nước ra phía dưới trong hơn. Lớp cát càng dày thì lọc càng sạch.',
  task:'Kéo thanh trượt để chọn độ dày lớp cát, rồi bấm “Cho nước chảy”. Hãy giữ lại ít nhất 85% hạt bụi bẩn.',
  en:'<mark>Next</mark>, <mark>the water passes down through</mark> <mark>a layer of sand</mark>, which traps dirt.',vi:'Tiếp theo, nước đi xuống qua một lớp cát, lớp cát này giữ lại bụi bẩn.',
  vocab:[['layer','lớp'],['sand','cát'],['trap','giữ lại, bẫy'],['dirt','bụi bẩn']],
  tip:'sand không đếm được: a layer of sand (không viết sands, a sand). “which traps dirt” là mệnh đề bổ sung thông tin cho cả câu phía trước.'},
 {ic:'🪨',t:'Qua lớp sỏi nhỏ',e:'tiny stones',why:'Dưới lớp cát là một lớp sỏi nhỏ (tiny stones). Lớp sỏi đỡ cát lại, không cho cát rơi xuống ống bên dưới, và nước vẫn thấm qua được.',
  task:'Kéo 6 viên sỏi vào các vòng nét đứt ở đáy thùng, ngay dưới lớp cát. Cát đang rơi xuống ống, hãy chặn lại!',
  en:'<mark>After that</mark>, <mark>it moves through</mark> <mark>a layer of tiny stones</mark>.',vi:'Sau đó, nó đi qua một lớp sỏi nhỏ.',
  vocab:[['tiny','rất nhỏ'],['stone','viên sỏi, đá'],['move through','đi qua'],['layer of','lớp …']],
  tip:'“a layer of tiny stones”: layer là danh từ số ít nên nếu làm chủ ngữ thì động từ chia số ít: a layer of stones supports the sand.'},
 {ic:'🕳️',t:'Gom nước vào ống có lỗ',e:'pipe with holes',why:'Ở đáy thùng có một ống nhựa đục nhiều lỗ nhỏ (pipe with holes). Nước lọc đi qua các lỗ vào trong ống, còn sỏi thì không lọt vào được.',
  task:'Kéo ống có lỗ (bên phải) vào khe nét đứt ở đáy thùng, bên dưới lớp sỏi.',
  en:'The water <mark>is then collected</mark> <mark>by a pipe with holes</mark> at the bottom.',vi:'Sau đó, nước được gom lại bằng một ống có lỗ ở đáy.',
  vocab:[['collect','thu gom, gom lại'],['pipe','ống'],['hole','cái lỗ'],['bottom','đáy']],
  tip:'a pipe with holes = một cái ống có lỗ (with = có). Bị động: is collected by + người/vật thực hiện.'},
 {ic:'➡️',t:'Ra khỏi bộ lọc qua ống xả',e:'outlet pipe',why:'Nước đã lọc đi từ ống có lỗ ra khỏi thùng qua ống xả (outlet pipe) ở đáy bên trái. Nước chỉ chảy ra khi miệng ống chúc xuống.',
  task:'Kéo thanh trượt để hạ ống xả xuống thấp cho nước chảy vào lọ. Đổ đầy lọ.',
  en:'It <mark>leaves the filter</mark> <mark>through an outlet pipe</mark>.',vi:'Nó rời khỏi bộ lọc qua một ống xả.',
  vocab:[['leave','rời khỏi'],['outlet','cửa ra'],['outlet pipe','ống xả'],['filtered water','nước đã lọc']],
  tip:'leave + tân ngữ: leave the filter (không cần giới từ). Cặp từ: inlet (cửa vào) ↔ outlet (cửa ra).'},
 {ic:'🛢️',t:'Ống dẫn xuống thùng chứa',e:'storage',why:'Một đường ống dẫn nước đã lọc từ thùng giữa xuống thùng chứa (storage container) đặt thấp hơn. Nước tự chảy xuống vì thùng chứa nằm thấp hơn.',
  task:'Kéo 2 đoạn ống (một đoạn ngang, một đoạn đứng) vào các vị trí nét đứt để nối bộ lọc với thùng chứa.',
  en:'A pipe <mark>then carries</mark> <mark>the filtered water</mark> <mark>to a storage container</mark>.',vi:'Sau đó, một đường ống dẫn nước đã lọc đến một thùng chứa.',
  vocab:[['carry','dẫn, mang'],['storage','sự chứa, kho chứa'],['filtered','đã được lọc'],['lower','thấp hơn']],
  tip:'Có thể viết chủ động (a pipe carries the water to…) hoặc bị động (the water is carried to… by a pipe). storage không đếm được: a storage container.'},
 {ic:'🪣',t:'Lấy nước ở vòi cuối',e:'outlet tap',why:'Giai đoạn cuối: khi cần dùng nước, người ta mở vòi lấy nước (outlet tap) ở thùng chứa để hứng vào xô.',
  task:'Kéo cái xô vào ngay dưới vòi, rồi nhấn giữ nút “Mở vòi”. Thả tay khi nước lên đến vạch xanh (đừng để tràn).',
  en:'<mark>Finally</mark>, the water <mark>is taken</mark> <mark>from the storage container through an outlet tap</mark> into a bucket.',vi:'Cuối cùng, nước được lấy từ thùng chứa qua một vòi lấy nước vào một cái xô.',
  vocab:[['finally','cuối cùng'],['take from','lấy từ'],['outlet tap','vòi lấy nước'],['bucket','cái xô']],
  tip:'take (V1) – took (V2) – taken (V3): the water is taken from the container. Finally + dấu phẩy ở đầu câu.'},
 {ic:'🧩',t:'Ghép 9 giai đoạn',e:'overview',order:true,orderScene:function(){return '';},
  why:'Cả quy trình có 9 giai đoạn. Em hãy sắp xếp lại cho đúng thứ tự.',
  task:'Bấm các thẻ theo đúng thứ tự từ giai đoạn 1 đến 9.',
  en:'<mark>Overall</mark>, the system has <mark>nine stages</mark>, <mark>beginning with</mark> untreated water at the top and <mark>ending with</mark> clean water in a bucket.',
  vi:'Nhìn chung, hệ thống có chín giai đoạn, bắt đầu bằng nước chưa xử lý ở trên cùng và kết thúc bằng nước sạch trong một cái xô.',
  vocab:[['overall','nhìn chung'],['nine stages','chín giai đoạn'],['begin with','bắt đầu bằng'],['end with','kết thúc bằng']],
  tip:'begin with / end with + danh từ hoặc V-ing: beginning with untreated water, ending with clean water.'}],
 order:[['Pouring','💧'],['Tap','🚰'],['Inlet','📥'],['Sand','🏖️'],['Stones','🪨'],['Holed pipe','🕳️'],['Outlet pipe','➡️'],['Storage','🛢️'],['Outlet tap','🪣']],
 fin:{big:'🎉 Em đã hiểu cách hệ thống lọc nước bằng cát hoạt động!',why:'Đọc lại các câu: mỗi câu là một giai đoạn, có <b>từ nối</b> (First, Then, Next, After that, Finally) và <b>thể bị động</b>. Nhớ: “which traps dirt” dùng được để thêm thông tin cho một bước.'},
 prompt:'The diagrams below show how a simple system is used to filter and store water.<br><br>Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
 frame:['Mở bài: The diagrams illustrate how a simple outdoor system filters and stores water, and show the structure of the sand filter itself.',
  'Overview: Overall, the water passes through three connected containers: it is held in the top one, cleaned in the sand filter and kept in a storage container until it is needed.',
  'Thân bài 1 (nước vào và lọc): First, untreated water is poured into a container at the top of the system. It then flows through a tap into the sand filter, entering through an inlet at the top of the metal container. Next, the water passes down through a layer of sand, which traps dirt, and then through a layer of tiny stones.',
  'Thân bài 2 (ra và lấy nước): The water is then collected by a pipe with holes at the bottom and leaves the filter through an outlet pipe. A pipe carries the filtered water to a storage container. Finally, the water is taken from the storage container through an outlet tap into a bucket.'],
 kv:{},img:'wx/img/process-sand.jpg',imgBottom:true};
window.WX_SAND=SD;
var S=SD.steps;

/* ================= bộ vẽ dùng chung ================= */
var U={};
U.sky=function(svg){R(svg,0,0,360,240,'#eaf4ff',0,0);};
U.stairs=function(svg){R(svg,0,222,360,18,'#c9c3b4',0,0);L(svg,0,222,360,222,INK,2.2);PA(svg,'M64,222 L64,200 L150,200 L150,162 L230,162 L230,124 L352,124 L352,222Z','#bdb7a8',2.4);};
U.hint=function(svg,x,y){var h=T(svg,x,y,'👆',20,'middle','pl');h.setAttribute('class','ppulse');h.style.pointerEvents='none';return h;};
U.rnd=X.rnd;
/* thùng phuy: x,y,w,h; col = màu nước; lvl 0..1 */
U.drum=function(p,x,y,w,h,col,lvl){var g=G(p);R(g,x,y,w,h,'#dfe5ea',4,2.4);var wr=R(g,x+4,y+h-4,w-8,0,col||'#a9805a',0,0);wr.setAttribute('stroke','none');
 [y+h*.33,y+h*.66].forEach(function(yy){L(g,x,yy,x+w,yy,'#8b97a2',2);});R(g,x-2,y-5,w+4,7,'#6f7b86',3,2.2);
 var o={g:g,wr:wr,set:function(k,c){k=clamp(k,0,1);var hh=(h-8)*k;wr.setAttribute('y',(y+h-4-hh).toFixed(1));wr.setAttribute('height',hh.toFixed(1));if(c)wr.setAttribute('fill',c);}};o.set(lvl||0);return o;};
U.pipe=function(p,d,w){PA(p,d,null,w+4,INK);return PA(p,d,null,w,'#c3ccd4');};
/* lớp nước chảy: nét đứt chạy dọc ống */
U.flow=function(p,d,w,col){var el=PA(p,d,null,w-1,col);el.setAttribute('stroke-dasharray','6 5');el.setAttribute('display','none');return {el:el,on:function(b){el.setAttribute('display',b?'':'none');},col:function(c){el.setAttribute('stroke',c);},tick:function(t){el.setAttribute('stroke-dashoffset',(-t*30).toFixed(1));}};};
U.bucket=function(p,x,y,col){var g=G(p);PA(g,'M-11,-14 Q0,-26 11,-14',null,1.6,INK);PA(g,'M-11,-9 L11,-9 L9,9 L-9,9Z','#9aa5b0',2);var w=EL(g,0,-9,11,2.6,col||'#a9805a',1.6);g.setAttribute('transform','translate('+x+','+y+')');g.__w=w;return g;};
/* sơ đồ 2: hệ thống 3 thùng (thùng chưa xử lý, bộ lọc, thùng chứa) */
U.system=function(svg,o){o=o||{};U.sky(svg);U.stairs(svg);
 var sy={};
 sy.stor=U.drum(svg,80,144,54,56,o.storCol||'#8fd3ff',o.stor||0);
 sy.filt=U.drum(svg,160,106,54,56,o.filtCol||'#a9805a',o.filt||0);
 sy.top=U.drum(svg,240,68,54,56,o.topCol||'#a9805a',o.top||0);
 U.pipe(svg,'M240,116 L214,116',5);if(!o.noLink)U.pipe(svg,'M160,118 L100,118 L100,146',5);
 /* vòi giữa thùng trên và bộ lọc */
 var th=G(svg);L(th,227,116,227,108,INK,2.4);R(th,221,103,12,5,'#e8590c',2,2);th.setAttribute('transform','rotate(0 227 116)');sy.tapH=th;C(svg,227,116,4.4,'#e8590c',2);
 /* vòi lấy nước ở thùng chứa */
 U.pipe(svg,'M80,192 L56,192 L56,203',5);var oh=G(svg);L(oh,63,192,63,184,INK,2.4);R(oh,57,179,12,5,'#e8590c',2,2);sy.outH=oh;C(svg,63,192,4.4,'#e8590c',2);
 if(!o.noLabels){T(svg,267,60,'Untreated water',9.5,'middle','pl');T(svg,187,98,'Sand filter',9.5,'middle','pl');T(svg,107,136,'Storage',9.5,'middle','pl');}
 return sy;};
/* sơ đồ 1: mặt cắt bộ lọc cát. o.sand: độ dày cát 0..100; o.pipe/o.stones/o.inlet/o.outlet: hiện hay không */
var XS={x:106,x2:244,top:48,sandBot:162,pipeY:178};
U.xs=function(svg,o){o=o||{};U.sky(svg);R(svg,0,222,360,18,'#c9c3b4',0,0);L(svg,0,222,360,222,INK,2.2);
 var r={};
 r.water=R(svg,XS.x,XS.top,XS.x2-XS.x,0,'#a9805a',0,0);r.water.setAttribute('stroke','none');
 R(svg,92,192,166,8,'#4a525a',2,2.2);
 /* thân thùng: vẽ vách trái/phải/nắp, phần ruột để trống cho cảnh vẽ thêm */
 r.body=R(svg,100,40,150,152,'none',4,2.6);
 r.sandG=G(svg);
 var rr=X.rnd(7);r.dots=[];for(var i=0;i<150;i++){var dx=XS.x+3+rr()*(XS.x2-XS.x-6),dy=70+rr()*(XS.sandBot-70);var c=C(r.sandG,dx,dy,1.1+rr()*.7,rr()<.5?'#8a6a3a':'#caa86a',0);r.dots.push({el:c,y:dy});}
 r.sandRect=R(r.sandG,XS.x,70,XS.x2-XS.x,XS.sandBot-70,'rgba(232,206,146,.55)',0,0);r.sandRect.setAttribute('stroke','none');r.sandG.insertBefore(r.sandRect,r.sandG.firstChild);
 r.setSand=function(t){var top=XS.sandBot-(10+t*.8);r.sandRect.setAttribute('y',top.toFixed(1));r.sandRect.setAttribute('height',(XS.sandBot-top).toFixed(1));r.dots.forEach(function(d){d.el.setAttribute('display',d.y>=top?'':'none');});r.sandTop=top;return top;};
 r.setSand(o.sand==null?60:o.sand);
 /* lớp sỏi */
 r.stoneG=G(svg);r.stones=[];
 /* ống có lỗ */
 r.pipeG=G(svg);
 /* nắp + đường vẽ khung ngoài */
 R(svg,96,34,158,8,'#6f7b86',3,2.4);R(svg,98,100,154,3,'#8b97a2',0,0);R(svg,98,150,154,3,'#8b97a2',0,0);
 /* ống vào (inlet) ở phía trên bên phải */
 U.pipe(svg,'M250,62 L284,62',9);L(svg,306,62,290,62,INK,2.2);P(svg,'290,56 290,68 282,62','#2b2118',0);
 T(svg,310,59,'Inlet',9.5,'start','pl');
 /* ống xả ở dưới bên trái */
 r.outG=G(svg);
 T(svg,170,28,'200 litre metal container',9.5,'middle','pl');
 return r;};
U.stoneAt=function(p,x,y,r){var g=G(p);C(g,x,y,r,'#8e969e',1.8);C(g,x-r*.3,y-r*.3,r*.28,'#c3c9ce',0);g.__x=x;g.__y=y;return g;};
U.holedPipe=function(p,x,y,w,h){var g=G(p);R(g,x,y,w,h,'#d8dde2',3,2.2);for(var i=0;i<7;i++){C(g,x+10+i*((w-20)/6),y+h-3,1.9,INK,0);}return g;};
U.stonesRow=function(p,y){var g=[];for(var i=0;i<12;i++){g.push(U.stoneAt(p,XS.x+8+i*11.2,y+(i%2?2:-2),5.2));}return g;};
U.mkOutlet=function(r,tilt){ /* tilt 0..1: 0 = ống chỉa lên, 1 = ống chúc xuống */
 var g=r.outG;g.textContent='';var a=tilt*Math.PI,hx=84,hy=178,tx=hx-24*Math.sin(a),ty=hy-24*Math.cos(a);
 U.pipe(g,'M100,178 L'+hx+',178',8);var seg=U.pipe(g,'M'+hx+',178 L'+tx.toFixed(1)+','+ty.toFixed(1),8);C(g,hx,hy,5,'#e8590c',2);
 T(g,48,166,'Outlet pipe',9.5,'middle','pl');
 return {tx:tx,ty:ty};};
window.SDU={U:U,SD:SD,XS:XS};

/* ===== 1. ĐỔ NƯỚC CHƯA XỬ LÝ ===== */
S[0].act=function(api){var svg=api.svg;var sy=U.system(svg,{top:0,topCol:'#a9805a',filt:0,stor:0});pill(svg,6,152,'💧 UNTREATED WATER');
 R(svg,6,52,190,5,'#a98b5a',2,2);L(svg,22,57,22,72,INK,3);L(svg,180,57,180,72,INK,3);
 var mt=X.meter(api.ctl,'🛢️ Nước trong thùng');
 if(api.quiet){sy.top.set(.9);mt.set(.9,'90%');return;}
 var n=0,starts=[[18,30],[62,30],[106,30],[150,30]],hint=U.hint(svg,30,24);mt.set(0,'0/4 xô');
 X.note(api.ctl,'👈 Kéo từng xô nước đục lên miệng thùng trên cùng (bên phải). Đổ đủ 4 xô.');
 var done=false;
 starts.forEach(function(s,i){var bk=G(svg);bk.setAttribute('class','pdrag');PA(bk,'M0,-14 Q11,-26 22,-14',null,1.6,INK);PA(bk,'M0,-9 L22,-9 L19,9 L3,9Z','#9aa5b0',2);EL(bk,11,-9,11,2.6,'#a9805a',1.6);
  bk.setAttribute('transform','translate('+s[0]+','+(s[1]+18)+')');
  var dr=drag(svg,bk,{start:function(){hint.style.display='none';},
   move:function(x,y,dx,dy,tx,ty){bk.setAttribute('transform','translate('+(s[0]+tx).toFixed(1)+','+(s[1]+18+ty).toFixed(1)+')');},
   end:function(x,y){if(x>228&&x<306&&y>40&&y<104){dr.off();n++;
     var ox=s[0]+(x-s[0]),oy=y;api.track(tween(520,function(k,t){var ang=-70*Math.min(1,k*1.6);bk.setAttribute('transform','translate('+lerp(ox-11,258,t).toFixed(1)+','+lerp(oy,62,t).toFixed(1)+') rotate('+ang.toFixed(1)+')');},function(){bk.setAttribute('display','none');
      sy.top.set(n*.225);mt.set(n*.225,n+'/4 xô');api.msg('Đã đổ '+n+'/4 xô. ✔','ok');if(n===4&&!done){done=true;api.msg('Thùng trên cùng đã đầy nước chưa xử lý! 💧','ok');later(700,api.finish);}},X.easeOut));return;}
    api.track(tween(240,function(k){var m=/translate\(([-\d.]+),([-\d.]+)\)/.exec(bk.getAttribute('transform'))||[0,s[0],s[1]+18];bk.setAttribute('transform','translate('+lerp(+m[1],s[0],k).toFixed(1)+','+lerp(+m[2],s[1]+18,k).toFixed(1)+')');},null,X.easeOut));api.msg('Đưa xô lên miệng thùng bên phải nhé.','no');}});
  api.track(function(){dr.off();});});};

/* ===== 2. MỞ VÒI ===== */
S[1].act=function(api){var svg=api.svg;var sy=U.system(svg,{top:.86,topCol:'#a9805a',filt:0,filtCol:'#a9805a',stor:0});pill(svg,6,60,'🚰 TAP');
 var fl=U.flow(svg,'M240,116 L214,116',5,'#a9805a');
 var mt=X.meter(api.ctl,'🛢️ Nước trong bộ lọc');
 if(api.quiet){sy.filt.set(.62);sy.top.set(.58);mt.set(.62,'62%');sy.tapH.setAttribute('transform','rotate(70 227 116)');return;}
 var level=0,open=0,done=false;mt.set(0,'0%');
 var sl=X.slider(api.ctl,{min:0,max:100,val:0,label:'Độ mở của vòi',fmt:function(v){return v+'%';},input:function(v){open=v/100;sy.tapH.setAttribute('transform','rotate('+(open*90).toFixed(0)+' 227 116)');}});
 X.note(api.ctl,'👈 Kéo thanh trượt để xoay tay vòi. Mở khoảng <b>một nửa</b> là nước chảy đều. Mở quá to thì bộ lọc sẽ <b>tràn</b>.');
 api.track(loop(function(dt,t){if(done)return;fl.on(open>.04);fl.tick(t*(.4+open*1.6));
  level+=open*dt*.2;
  if(level>=1){if(open>.75){level=.82;api.msg('Mở vòi quá to, nước tràn ra ngoài! Vặn nhỏ lại rồi để nước đầy từ từ.','no');}else{level=1;done=true;fl.on(false);sl.lock(true);api.msg('Nước đã đầy trong bộ lọc. Vòi mở vừa đủ nên không bị tràn! 🚰','ok');later(900,api.finish);}}
  sy.filt.set(level*.9);sy.top.set(.86-level*.28);mt.set(level,Math.round(level*100)+'%');}));};

/* ===== 3. MIỆNG INLET ===== */
S[2].act=function(api){var svg=api.svg;var r=U.xs(svg,{sand:62});pill(svg,6,138,'📥 INLET');
 r.stones=U.stonesRow(r.stoneG,168);U.holedPipe(r.pipeG,122,174,110,10);U.mkOutlet(r,1);
 var wlvl=r.sandTop;function setW(k){var top=lerp(r.sandTop,XS.top+2,k);r.water.setAttribute('y',top.toFixed(1));r.water.setAttribute('height',Math.max(0,r.sandTop-top).toFixed(1));}
 var hoseTop=[348,24];var hose=PA(svg,'M348,24 L348,24',null,7,INK);var hose2=PA(svg,'M348,24 L348,24',null,4,'#a9805a');
 var nz=G(svg);nz.setAttribute('class','pdrag');R(nz,-7,-6,14,12,'#ff8f1f',3,2.2);
 function put(x,y){nz.setAttribute('transform','translate('+x.toFixed(1)+','+y.toFixed(1)+')');var d='M'+hoseTop[0]+','+hoseTop[1]+' Q'+hoseTop[0]+','+(y+10).toFixed(1)+' '+(x+7).toFixed(1)+','+y.toFixed(1);hose.setAttribute('d',d);hose2.setAttribute('d',d);}
 var ring=C(svg,258,62,10,'none',2.4);ring.setAttribute('stroke','#ff8f1f');ring.setAttribute('stroke-dasharray','3 3');
 var mt=X.meter(api.ctl,'🛢️ Nước trong thùng');
 if(api.quiet){put(262,62);setW(.9);ring.setAttribute('display','none');mt.set(1,'100%');return;}
 var px=316,py=132,ok=false;put(px,py);setW(0);mt.set(0,'0%');var h=U.hint(svg,px+4,py+26);
 X.note(api.ctl,'👈 Kéo đầu ống nước màu cam đến vòng cam nét đứt (miệng inlet). Nối xong nước sẽ chảy vào thùng.');
 var dr=drag(svg,nz,{enabled:function(){return !ok;},start:function(){h.style.display='none';},move:function(x,y){px=clamp(x,262,346);py=clamp(y,34,180);put(px,py);},
  end:function(){if(Math.hypot(px-262,py-62)<18){ok=true;dr.off();px=262;py=62;put(px,py);ring.setAttribute('display','none');api.msg('Đã nối vào miệng inlet! Nước đang chảy vào thùng. 💧','ok');
    api.track(tween(2300,function(k){setW(k*.9);mt.set(k,Math.round(k*100)+'%');},function(){api.msg('Nước vào thùng qua inlet ở phía trên. Giờ nó sẽ thấm xuống dưới.','ok');later(800,api.finish);},X.ease));}
   else{var x0=px,y0=py;api.track(tween(320,function(k,t){px=lerp(x0,316,t);py=lerp(y0,132,t);put(px,py);},null,X.easeOut));api.msg('Chưa đúng chỗ. Đưa đầu ống vào vòng cam ở phía trên bên phải của thùng nhé.','no');}}});api.track(function(){dr.off();});
 api.track(loop(function(dt,t){ring.setAttribute('r',(10+Math.sin(t*6)*1.6).toFixed(1));}));};

/* ===== 4. LỚP CÁT ===== */
S[3].act=function(api){var svg=api.svg;var r=U.xs(svg,{sand:30});pill(svg,6,120,'🏖️ SAND LAYER');
 r.stones=U.stonesRow(r.stoneG,168);U.holedPipe(r.pipeG,122,174,110,10);U.mkOutlet(r,1);
 function setW(){var top=XS.top+2;r.water.setAttribute('y',top);r.water.setAttribute('height',Math.max(0,r.sandTop-top).toFixed(1));}
 setW();T(svg,262,100,'Sand',9.5,'start','pl');L(svg,262,98,238,110,INK,1.6);
 var mt=X.meter(api.ctl,'💧 Nước ra trong');
 if(api.quiet){r.setSand(72);setW();for(var q=0;q<5;q++){C(svg,XS.x+10+q*24,r.sandTop+4+(q%3)*3,2.2,'#6b4a26',0);}mt.set(.96,'96%');return;}
 var thick=30,busy=false,done=false,parts=[],tNow=0;r.setSand(thick);setW();mt.set(0,'—');
 var sl=X.slider(api.ctl,{min:10,max:100,val:30,label:'Độ dày lớp cát',fmt:function(v){return v+'%';},input:function(v){if(busy)return;thick=v;r.setSand(v);setW();}});
 var go=X.button(api.ctl,'💧 Cho nước chảy','go',function(){if(busy||done)return;run();});
 X.note(api.ctl,'👈 Chọn độ dày lớp cát rồi bấm “Cho nước chảy”. Mỗi hạt bụi bẩn (chấm nâu) sẽ có thể bị mắc lại trong cát. Cần giữ lại ít nhất 85%.');
 function clearParts(){parts.forEach(function(p){if(p.el.parentNode)p.el.parentNode.removeChild(p.el);});parts=[];Array.prototype.slice.call(svg.querySelectorAll('.sdspot')).forEach(function(e){e.parentNode.removeChild(e);});}
 function run(){clearParts();busy=true;sl.lock(true);go.disabled=true;var N=24,pr=clamp(thick/70,0,1),nc=Math.round(pr*N),idx=[];for(var i=0;i<N;i++)idx.push(i);idx.sort(function(){return Math.random()-.5;});
  var caughtSet={};idx.slice(0,nc).forEach(function(v){caughtSet[v]=1;});var spawned=0,caught=0,passed=0,acc=0,fin=0;mt.set(0,'…');
  var lp=loop(function(dt){acc+=dt;while(spawned<N&&acc>=.1){acc-=.1;var c=C(svg,XS.x+8+Math.random()*(XS.x2-XS.x-16),XS.top+6,2.4,'#5b3a1c',0);var isC=!!caughtSet[spawned];parts.push({el:c,y:XS.top+6,x:+c.getAttribute('cx'),stop:isC?r.sandTop+4+Math.random()*Math.max(4,Math.min(24,XS.sandBot-r.sandTop-10)):9999,c:isC,gone:false});spawned++;}
   parts.forEach(function(p){if(p.gone)return;var inSand=p.y>r.sandTop;p.y+=(inSand?48:75)*dt;if(p.c&&p.y>=p.stop){p.gone=true;p.el.setAttribute('class','sdspot');p.el.setAttribute('cy',p.stop.toFixed(1));caught++;p.el.setAttribute('r','2.4');}
    else if(!p.c&&p.y>=194){p.gone=true;p.el.setAttribute('display','none');passed++;}
    else p.el.setAttribute('cy',p.y.toFixed(1));});
   mt.set(caught/N,Math.round(caught/N*100)+'%');
   if(caught+passed>=N){lp();busy=false;if(caught/N>=.85){done=true;api.msg('Giữ lại '+Math.round(caught/N*100)+'% bụi bẩn. Lớp cát đủ dày nên nước ra trong! 🏖️','ok');later(900,api.finish);}
    else{api.msg('Mới giữ lại '+Math.round(caught/N*100)+'% bụi bẩn, còn '+passed+' hạt lọt qua. Làm lớp cát dày hơn rồi thử lại.','no');sl.lock(false);go.disabled=false;}}});api.track(lp);}};

/* ===== 5. LỚP SỎI NHỎ ===== */
S[4].act=function(api){var svg=api.svg;var r=U.xs(svg,{sand:60});pill(svg,6,120,'🪨 TINY STONES');
 U.holedPipe(r.pipeG,122,174,110,10);U.mkOutlet(r,1);
 var top=XS.top+2;r.water.setAttribute('y',top);r.water.setAttribute('height',(r.sandTop-top).toFixed(1));
 var slots=[];for(var i=0;i<6;i++){slots.push([128+i*19.5,168]);}
 T(svg,262,150,'Tiny stones',9.5,'start','pl');L(svg,262,148,236,164,INK,1.6);
 var mt=X.meter(api.ctl,'🪨 Đã đặt sỏi');
 if(api.quiet){slots.forEach(function(s){U.stoneAt(r.stoneG,s[0],s[1],8);});mt.set(1,'6/6');return;}
 var ring=slots.map(function(s){var c=C(svg,s[0],s[1],9,'none',1.8);c.setAttribute('stroke','#ff8f1f');c.setAttribute('stroke-dasharray','3 3');return c;});
 var used=[false,false,false,false,false,false],n=0,hint=U.hint(svg,300,138),done=false;mt.set(0,'0/6');
 var starts=[[276,90],[300,90],[324,90],[276,116],[300,116],[324,116]];
 X.note(api.ctl,'👈 Kéo 6 viên sỏi (bên phải) vào các vòng cam ở đáy thùng. Cát đang rơi xuống ống, đặt sỏi để chặn lại!');
 var grains=[],gacc=0;
 starts.forEach(function(s,i){var st=U.stoneAt(svg,s[0],s[1],8);st.setAttribute('class','pdrag');
  var dr=drag(svg,st,{start:function(){hint.style.display='none';},move:function(x,y,dx,dy,tx,ty){st.setAttribute('transform','translate('+tx.toFixed(1)+','+ty.toFixed(1)+')');},
   end:function(x,y){var best=-1,bd=30;slots.forEach(function(sl,k){if(used[k])return;var d=Math.hypot(sl[0]-x,sl[1]-y);if(d<bd){bd=d;best=k;}});
    if(best>=0){used[best]=true;dr.off();n++;var tx0=x-s[0],ty0=y-s[1],tx1=slots[best][0]-s[0],ty1=slots[best][1]-s[1];ring[best].setAttribute('display','none');
     api.track(tween(200,function(k){st.setAttribute('transform','translate('+lerp(tx0,tx1,k).toFixed(1)+','+lerp(ty0,ty1,k).toFixed(1)+')');},null,X.easeOut));mt.set(n/6,n+'/6');api.msg('Đã đặt '+n+'/6 viên sỏi. ✔','ok');
     if(n===6&&!done){done=true;api.msg('Lớp sỏi đã đỡ cát. Cát không còn rơi xuống ống nữa! 🪨','ok');later(1100,api.finish);}return;}
    api.track(tween(220,function(k){var m=/translate\(([-\d.]+),([-\d.]+)\)/.exec(st.getAttribute('transform'))||[0,0,0];st.setAttribute('transform','translate('+lerp(+m[1],0,k).toFixed(1)+','+lerp(+m[2],0,k).toFixed(1)+')');},null,X.easeOut));api.msg('Đặt sỏi vào vòng cam nét đứt ở đáy thùng nhé.','no');}});api.track(function(){dr.off();});});
 api.track(loop(function(dt){if(done){grains.forEach(function(g){if(g.el.parentNode)g.el.parentNode.removeChild(g.el);});grains=[];return;}
  gacc+=dt*(1+(6-n)*.8);while(gacc>=.25){gacc-=.25;var free=[];used.forEach(function(u,k){if(!u)free.push(k);});if(!free.length)break;var k=free[Math.floor(Math.random()*free.length)];var c=C(svg,slots[k][0]+(Math.random()*8-4),r.sandTop+30,1.6,'#caa86a',0);grains.push({el:c,y:r.sandTop+30});}
  grains.forEach(function(g,i){g.y+=70*dt;g.el.setAttribute('cy',g.y.toFixed(1));if(g.y>=176){if(g.el.parentNode)g.el.parentNode.removeChild(g.el);g.dead=true;}});grains=grains.filter(function(g){return !g.dead;});}));};
})();
