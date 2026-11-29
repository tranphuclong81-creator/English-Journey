var WX_STEPS=[
{ic:'🛰️',t:'Vệ tinh',e:'satellite',stage:'INCOMING INFORMATION',scene:sceneSat,
 why:'Vệ tinh bay trên không gian. Nó chụp mây từ trên cao rồi gửi ảnh về cho trạm khí tượng.',
 task:'Bấm nút: vệ tinh chụp ảnh và gửi về.',btn:'📸 Chụp ảnh và gửi về',seq:[[0,'p1'],[1000,'p2'],[2800,'p3']],
 en:'<mark>First</mark>, a <mark>satellite</mark> in space takes pictures of the weather, and the <mark>satellite photos</mark> are sent to the Bureau.',
 vi:'Đầu tiên, vệ tinh trên không gian chụp ảnh thời tiết, và ảnh vệ tinh được gửi về cho Cục khí tượng.',
 vocab:[['satellite','vệ tinh'],['satellite photo','ảnh vệ tinh'],['incoming information','thông tin thu vào'],['collect','thu thập']],
 tip:'Dùng thể bị động: “are sent” (được gửi), “is collected” (được thu thập). Mở đầu quy trình bằng First / The process begins with…'},
{ic:'📡',t:'Radar',e:'radar',stage:'INCOMING INFORMATION',scene:sceneRadar,
 why:'Trạm radar trên mặt đất phát sóng ra ngoài. Sóng gặp mưa thì dội lại, màn hình radar hiện chỗ đang mưa.',
 task:'Bấm nút để bật radar.',btn:'📡 Bật radar',seq:[[0,'p1'],[1900,'p2'],[3600,'p3']],
 en:'<mark>At the same time</mark>, a <mark>radar</mark> station on land detects rain, and the results are shown on a <mark>radar screen</mark>.',
 vi:'Cùng lúc đó, trạm radar trên đất liền phát hiện mưa, và kết quả hiện trên màn hình radar.',
 vocab:[['radar','ra-đa'],['radar screen','màn hình radar'],['detect','phát hiện'],['at the same time','cùng lúc']],
 tip:'Hai nguồn thông tin chạy song song nên dùng At the same time / Meanwhile / Simultaneously thay vì Then.'},
{ic:'🌊',t:'Phao trôi',e:'drifting buoy',stage:'INCOMING INFORMATION',scene:sceneBuoy,
 why:'Phao nổi trên biển. Nó đo nhiệt độ, sóng và gió rồi gửi số liệu về để vẽ bản đồ thời tiết.',
 task:'Bấm nút: phao đo số liệu và gửi về.',btn:'🌊 Đo số liệu và gửi về',seq:[[0,'p1'],[1900,'p2'],[3500,'p3']],
 en:'<mark>Meanwhile</mark>, a <mark>drifting buoy</mark> at sea records the conditions, and the data is used to produce a <mark>synoptic chart</mark>.',
 vi:'Trong khi đó, phao trôi trên biển ghi lại điều kiện, và số liệu được dùng để tạo bản đồ thời tiết (synoptic chart).',
 vocab:[['drifting buoy','phao trôi'],['synoptic chart','bản đồ thời tiết'],['record','ghi lại'],['data','số liệu (dùng như số ít)']],
 tip:'Cả ba nguồn đều là “incoming information” (thông tin đầu vào). Gom chúng lại trong 1 câu overview.'},
{ic:'🔍',t:'Phân tích',e:'analysis',stage:'ANALYSIS & FORECASTING',scene:sceneAnalyse,
 why:'Ba nguồn cho ra ba loại hình khác nhau. Chuyên gia xem cả ba để hiểu thời tiết.',
 task:'Trả lời 3 câu hỏi nhanh.',quiz:[['Hình nào cho biết chỗ nào có MÂY?',['ảnh vệ tinh','màn hình radar','bản đồ thời tiết'],0],['Hình nào cho biết chỗ nào đang MƯA?',['ảnh vệ tinh','màn hình radar','bản đồ thời tiết'],1],['Hình nào có các đường cong (áp suất)?',['ảnh vệ tinh','màn hình radar','bản đồ thời tiết'],2]],
 en:'<mark>Next</mark>, the <mark>information is analysed</mark> by forecasters, who study the satellite photos, the radar screens and the synoptic charts.',
 vi:'Tiếp theo, thông tin được các chuyên gia phân tích, họ xem ảnh vệ tinh, màn hình radar và bản đồ thời tiết.',
 vocab:[['analyse / analysis','phân tích'],['forecaster','chuyên gia dự báo'],['study','nghiên cứu, xem kỹ'],['forecasting','việc dự báo']],
 tip:'Đây là giai đoạn ANALYSIS & FORECASTING trong sơ đồ. Viết: “is analysed” (bị động), không viết “analyse by”.'},
{ic:'➡️',t:'Vào máy tính',e:'computer',stage:'PREPARING THE BROADCAST',scene:sceneToPC,
 why:'Kết quả của cả ba được đưa vào một máy tính.',
 task:'Bấm nút để gửi cả ba vào máy tính.',btn:'➡ Gửi cả ba vào máy tính',seq:[[0,'p1'],[300,'p2'],[2500,'p3']],
 en:'<mark>Then</mark>, all the results are <mark>sent to a computer</mark>.',
 vi:'Sau đó, tất cả kết quả được gửi vào một máy tính.',
 vocab:[['all the results','tất cả kết quả'],['be sent to','được gửi tới'],['then','sau đó']],
 tip:'Ba mũi tên gom về một chỗ: dùng “all the results” hoặc “all the information”.'},
{ic:'⌨️',t:'Soạn bản tin',e:'preparing the broadcast',stage:'PREPARING THE BROADCAST',scene:sceneForecast,
 why:'Máy tính giúp soạn bản tin dự báo thời tiết cho khán giả.',
 task:'Bấm nút để soạn bản tin.',btn:'⌨️ Soạn bản tin',seq:[[0,'p1'],[3000,'p4']],
 en:'<mark>After that</mark>, the <mark>broadcast is prepared</mark> on the computer.',
 vi:'Sau đó, bản tin được soạn trên máy tính.',
 vocab:[['prepare','chuẩn bị, soạn'],['broadcast (n)','bản tin phát sóng'],['after that','sau đó']],
 tip:'“broadcast” vừa là danh từ (bản tin) vừa là động từ (phát sóng): is broadcast / was broadcast.'},
{ic:'📺',t:'Phát sóng',e:'broadcast',stage:'BROADCAST',scene:sceneBroadcast,
 why:'Bản tin được phát ra theo 3 cách: TV, radio và điện thoại có giọng đọc ghi sẵn.',
 task:'Bấm từng cách để phát bản tin.',multi:[['📺 TV','p1'],['📻 Radio','p2'],['☎️ Điện thoại','p3']],
 en:'<mark>Finally</mark>, the forecast is <mark>broadcast</mark> in three ways: by a <mark>TV newsreader</mark>, on the <mark>radio</mark> and as a <mark>recorded announcement</mark> by telephone.',
 vi:'Cuối cùng, bản dự báo được phát theo ba cách: do người đọc bản tin trên TV, trên radio và dưới dạng thông báo ghi âm qua điện thoại.',
 vocab:[['newsreader','người đọc tin'],['recorded announcement','thông báo ghi âm'],['in three ways','theo ba cách'],['finally','cuối cùng']],
 tip:'Liệt kê ba cách phát sóng bằng 1 câu: “in three ways: by…, on… and as…”.'},
{ic:'🧩',t:'Ghép 4 giai đoạn',e:'overview',stage:'OVERVIEW',scene:function(){return sceneOrder(0);},
 why:'Cả quy trình có 4 giai đoạn. Nhớ thứ tự này là em viết Overview được ngay.',
 task:'Bấm 4 thẻ theo đúng thứ tự.',order:true,orderScene:function(n){return sceneOrder(n);},orderHint:'Chưa phải giai đoạn này. Nhớ: thông tin đi vào → phân tích → soạn bản tin → phát sóng.',
 en:'<mark>Overall</mark>, the process has <mark>four stages</mark>: incoming information, analysis and forecasting, preparing the broadcast, and the broadcast itself.',
 vi:'Nhìn chung, quy trình có bốn giai đoạn: thông tin thu vào, phân tích và dự báo, chuẩn bị bản tin, và phát sóng.',
 vocab:[['overall','nhìn chung'],['stage','giai đoạn'],['itself','chính nó']],
 tip:'Overview = số giai đoạn + bắt đầu từ đâu, kết thúc ở đâu. Đừng đưa số liệu chi tiết vào Overview.'}
];

var WX_INTRO='The diagram below shows how the Australian Bureau of Meteorology collects up-to-the-minute information on the weather in order to produce reliable forecasts.<br><br>Summarise the information by selecting and reporting the main features.';
var WX_FRAME=[
 'Mở bài: The diagram illustrates how the Australian Bureau of Meteorology gathers the latest weather information and uses it to produce forecasts.',
 'Overview: Overall, the process has four stages, beginning with three sources of incoming information and ending with three ways of broadcasting the forecast.',
 'Thân bài 1: First, … At the same time, … Meanwhile, … Next, the information is analysed …',
 'Thân bài 2: Then, all the results are sent to … After that, … Finally, the forecast is broadcast in three ways: …'];
var WX_WEATHER={id:'weather',key:'wx-weather-draft',ic:'🌦️',title:'Dự báo thời tiết',sub:'Cơ quan Khí tượng Úc',
 intro:{big:'🌦️ Bài này em sẽ học cách làm ra bản dự báo thời tiết',why:'Cơ quan Khí tượng Úc muốn có một bản dự báo chính xác thì thông tin phải đi qua các giai đoạn sau:',
  stages:[['Thu thập thông tin','vệ tinh, radar và phao biển ghi lại thời tiết.'],['Phân tích và dự báo','các chuyên gia xem dữ liệu để đưa ra dự báo.'],['Chuẩn bị bản tin','dữ liệu được đưa vào máy tính để soạn bản tin.'],['Phát sóng','bản dự báo được phát trên TV, radio và điện thoại.']]},
 steps:WX_STEPS,order:STAGES.map(function(x){return [x[0],x[1]];}),
 fin:{big:'🎉 Em đã hiểu cả quy trình!',why:'Đọc lại các câu: câu nào cũng có <b>từ nối</b> (First, Next, Then…) và <b>thể bị động</b> (is/are + V3).'},
 prompt:WX_INTRO,frame:WX_FRAME};

function wxVoice(){var v=(window.speechSynthesis&&speechSynthesis.getVoices())||[];return v.filter(function(x){return /^en-GB/i.test(x.lang);})[0]||v.filter(function(x){return /^en/i.test(x.lang);})[0]||null;}
function wxSay(t,r){try{if(!window.speechSynthesis)return false;speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t.replace(/<[^>]+>/g,''));u.lang='en-GB';u.rate=r||.92;var v=wxVoice();if(v)u.voice=v;speechSynthesis.speak(u);return true;}catch(e){return false;}}
function wxMount(root,opts){opts=opts||{};var C=opts.cfg||WX_WEATHER,STEPS=C.steps;
 var play=STEPS.filter(function(s){return !s.order;}).length;
 root.innerHTML='<div class="wxg"><style>'+WX_CSS+WX_CSS2+'</style>'+
 '<section data-s="intro" class="card"><p class="big" style="margin:0 0 8px">'+C.intro.big+'</p>'+
 '<p class="why">'+C.intro.why+'</p>'+
 '<ol style="margin:0 0 10px 18px;padding:0;line-height:1.65;font-size:17px">'+C.intro.stages.map(function(x){return '<li><b>'+x[0]+':</b> '+x[1]+'</li>';}).join('')+'</ol>'+
 '<div class="row"><button class="btn go" data-k="go">▶ Bắt đầu chơi</button></div></section>'+
 '<section data-s="play" class="card frm hide"><div class="hd"><span class="hdI">'+C.ic+'</span><div><b>'+C.title+'</b><small>'+C.sub+'</small></div><span class="hdN" data-k="hdN"></span></div>'+
 '<div class="map" data-k="map"></div><svg class="stage" data-k="stage" viewBox="0 0 360 240"></svg>'+
 '<div class="body"><div class="stT" data-k="stT"></div><div class="why" data-k="why"></div>'+
 '<div class="task" data-k="taskBox"><b data-k="taskT">👉 Việc em cần làm</b><div data-k="ctl"></div><div class="msg" data-k="msg"></div></div>'+
 '<div data-k="reveal" class="hide"><div class="en"><span data-k="enS"></span><div class="vi" data-k="viS"></div></div>'+
 '<details class="more"><summary>📚 Từ vựng và mẹo viết</summary><div class="chips" data-k="vocab"></div><div class="tip" data-k="tip"></div></details><button class="btn alt" data-k="re" style="margin-top:8px">↻ Xem lại hình động</button></div></div>'+
 '<div class="row nav"><button class="btn alt" data-k="prev">⬅ Trước</button><button class="btn go" data-k="next" disabled>Giai đoạn tiếp ➜</button></div></section>'+
 '<section data-s="fin" class="card hide"><p class="big" style="margin:0 0 4px">'+C.fin.big+'</p><p class="why">'+C.fin.why+'</p><ol class="rec" data-k="rec"></ol>'+
 '<div class="row"><button class="btn alt" data-k="all">▶ Nghe cả quy trình</button><button class="btn alt" data-k="again">↻ Chơi lại</button><button class="btn go" data-k="towrite">✍️ Viết bài ngay</button></div></section>'+
 '<section data-s="write" class="card hide"><p class="big" style="margin:0 0 4px">✍️ Viết bài (tối thiểu 150 từ)</p><div class="en" style="font-size:16px">'+C.prompt+'</div><div data-k="diag"></div>'+
 '<details class="more" open><summary>💡 Khung bài (đừng chép, hãy viết bằng từ của em)</summary><ol class="rec" data-k="frame"></ol></details>'+
 '<textarea data-k="ta" placeholder="Viết bài của em ở đây…" spellcheck="false"></textarea><div class="row" style="margin-top:6px;justify-content:space-between"><span class="wc" data-k="wc">0 từ</span><span class="tip" data-k="saved"></span></div>'+
 '<div class="row" style="margin-top:8px" data-k="wact"></div></section></div>';
 var R=root.querySelector('.wxg'),$=function(k){return R.querySelector('[data-k='+k+']');},S=function(k){return R.querySelector('[data-s='+k+']');};
 var svg=$('stage'),cur=0,done=[],timers=[];
 var key=opts.key||C.key;
 function clr(){timers.forEach(clearTimeout);timers=[];}
 function setP(sv,list){sv.setAttribute('class','stage'+(list?' '+list:''));}
 function run(seq,cb){clr();setP(svg,'');void svg.getBoundingClientRect();var acc=[];seq.forEach(function(q){timers.push(setTimeout(function(){acc.push(q[1]);if(q[1]==='p4'){acc=acc.filter(function(x){return x!=='p1';});acc.push('p1');}setP(svg,acc.join(' '));},q[0]));});var end=seq[seq.length-1][0]+900;if(cb)timers.push(setTimeout(cb,end));return end;}
 var map=$('map');STEPS.forEach(function(s,k){var b=document.createElement('button');b.type='button';b.className='dot';b.innerHTML=s.ic+'<small>'+(s.order?'✓':(k+1))+'</small>';b.onclick=function(){if(k<=maxOpen())go(k);};map.appendChild(b);});
 function maxOpen(){var m=0;while(m<STEPS.length&&done[m])m++;return Math.min(m,STEPS.length-1);}
 function paintMap(){Array.prototype.forEach.call(map.children,function(b,k){b.className='dot'+(k===cur?' cur':'')+(done[k]?' ok':'');b.disabled=k>maxOpen();});}
 $('go').onclick=function(){S('intro').classList.add('hide');S('play').classList.remove('hide');go(0);if(S('play').scrollIntoView)try{S('play').scrollIntoView({block:'start'});}catch(e){}};
 function msg(t,c){var m=$('msg');m.textContent=t||'';m.className='msg'+(c?' '+c:'');}
 function go(k){cur=k;clr();var s=STEPS[k];svg.innerHTML=defs()+s.scene(k);setP(svg,'');
  $('hdN').textContent=s.order?'Ôn lại':'Giai đoạn '+(k+1)+'/'+play;
  $('stT').innerHTML=s.ic+' '+s.t+' <small>('+s.e+')</small>';$('why').textContent=s.why;$('taskT').textContent='👉 '+s.task;msg('');
  var ctl=$('ctl');ctl.innerHTML='';$('reveal').classList.add('hide');$('taskBox').classList.remove('hide');
  $('prev').disabled=k===0;$('next').disabled=!done[k];$('next').textContent=k===STEPS.length-1?'Xong, xem tổng kết ➜':'Giai đoạn tiếp ➜';
  if(done[k]){reveal(true);}else build(s,ctl);
  paintMap();var dn=map.children[k];if(dn&&dn.scrollIntoView)try{dn.scrollIntoView({block:'nearest',inline:'center'});}catch(e){}}
 function finish(){done[cur]=true;$('next').disabled=false;paintMap();reveal(false);}
 function reveal(quiet){var s=STEPS[cur];$('taskBox').classList.add('hide');$('reveal').classList.remove('hide');$('enS').innerHTML=s.en;$('viS').textContent=s.vi;
  $('vocab').innerHTML=s.vocab.map(function(v){return '<span class="chip"><b>'+v[0]+'</b> = '+v[1]+'</span>';}).join('');$('tip').textContent='💡 '+s.tip;
  if(quiet&&s.seq){setP(svg,s.seq.map(function(q){return q[1];}).join(' '));}
  if(quiet&&s.order){svg.innerHTML=defs()+s.orderScene(C.order.length);setP(svg,'p1 p2');}
  if(quiet&&s.multi)setP(svg,s.multi.map(function(m){return m[1];}).join(' ')+(s.multiSeq?' p2':''));if(quiet&&s.quiz)setP(svg,'p1 p2 p3');
  if(!quiet){var d=$('reveal');if(d.scrollIntoView)try{d.scrollIntoView({block:'nearest',behavior:'smooth'});}catch(e){}}}
 function build(s,ctl){
  if(s.btn){var b=document.createElement('button');b.type='button';b.className='btn go';b.textContent=s.btn;b.onclick=function(){b.disabled=true;msg('Em xem hình động nhé…');run(s.seq,function(){msg('Xong rồi!','ok');setTimeout(finish,400);});};ctl.appendChild(b);}
  else if(s.quiz){var q=0,ph=['p1','p2','p3'],acc=[];var ask=function(){ctl.innerHTML='';var Q=s.quiz[q];var p=document.createElement('div');p.style.fontWeight='800';p.style.marginBottom='6px';p.textContent='Câu '+(q+1)+'/3 · '+Q[0];ctl.appendChild(p);var o=document.createElement('div');o.className='opts';Q[1].forEach(function(t,j){var b=document.createElement('button');b.type='button';b.className='btn alt';b.textContent=t;b.onclick=function(){if(j===Q[2]){acc.push(ph[q]);setP(svg,acc.join(' '));msg('Đúng rồi! ✔','ok');q++;if(q>=3){ctl.innerHTML='';setTimeout(finish,900);}else setTimeout(function(){msg('');ask();},900);}else{msg('Chưa đúng, nhìn kỹ hình rồi thử lại nhé.','no');b.classList.add('shake');setTimeout(function(){b.classList.remove('shake');},350);}};o.appendChild(b);});ctl.appendChild(o);};ask();}
  else if(s.multi){var got=0,acc2=[],NM=s.multi.length;var w=document.createElement('div');w.className='cards';s.multi.forEach(function(m){var b=document.createElement('button');b.type='button';b.className='btn alt';b.textContent=m[0];b.onclick=function(){if(b.classList.contains('done'))return;b.classList.add('done');acc2.push(m[1]);if(s.multiSeq){setP(svg,acc2.join(' ')+(got+1===NM?' p2':''));}else setP(svg,acc2.join(' '));got++;msg(got<NM?'Còn '+(NM-got)+(s.multiWord||' cách nữa.'):'Đủ rồi!','ok');if(got===NM)setTimeout(finish,s.multiWait||1800);};w.appendChild(b);});ctl.appendChild(w);}
  else if(s.order){var n=0,N=C.order.length,pool=[],ii;for(ii=0;ii<N;ii++)pool.push(ii);pool.sort(function(){return Math.random()-.5;});if(pool.join()===pool.slice().sort(function(a,b){return a-b;}).join())pool.reverse();var w2=document.createElement('div');w2.className='cards';pool.forEach(function(id){var b=document.createElement('button');b.type='button';b.className='btn alt';b.textContent=C.order[id][1]+' '+C.order[id][0];b.onclick=function(){if(b.disabled)return;if(id===n){n++;b.disabled=true;b.classList.add('done');svg.innerHTML=defs()+s.orderScene(n);setP(svg,'p1 p2');msg('Đúng! ✔ '+n+'/'+N,'ok');if(n===N)setTimeout(finish,1200);}else{msg(s.orderHint||'Chưa đúng. Nhớ lại thứ tự các giai đoạn nhé.','no');b.classList.add('shake');setTimeout(function(){b.classList.remove('shake');},350);}};w2.appendChild(b);});ctl.appendChild(w2);}}
 $('re').onclick=function(){var s=STEPS[cur];if(s.seq)run(s.seq);else if(s.multi){run(s.multi.map(function(m,i){return [i*1500,m[1]];}));}else if(s.quiz){run([[0,'p1'],[700,'p2'],[1400,'p3']]);}};
 $('prev').onclick=function(){if(cur>0)go(cur-1);};
 $('next').onclick=function(){if(cur<STEPS.length-1)go(cur+1);else showFin();};
 var recEl=$('rec');function showFin(){clr();S('play').classList.add('hide');S('fin').classList.remove('hide');recEl.innerHTML='';STEPS.forEach(function(s){var li=document.createElement('li');li.innerHTML=s.en;recEl.appendChild(li);});if(S('fin').scrollIntoView)try{S('fin').scrollIntoView({block:'start'});}catch(e){}}
 $('all').onclick=function(){var lis=recEl.children,k=0;function nx(){if(k>=lis.length)return;Array.prototype.forEach.call(lis,function(l,j){l.classList.toggle('now',j===k);});var t=STEPS[k].en;try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t.replace(/<[^>]+>/g,''));u.lang='en-GB';u.rate=.9;var v=wxVoice();if(v)u.voice=v;u.onend=function(){k++;nx();};speechSynthesis.speak(u);}catch(e){}}nx();};
 $('again').onclick=function(){done=[];S('fin').classList.add('hide');S('write').classList.add('hide');S('play').classList.remove('hide');go(0);};
 $('frame').innerHTML=C.frame.map(function(t){return '<li>'+t+'</li>';}).join('');
 $('diag').innerHTML=wxFlowSvg(STEPS.filter(function(s){return !s.order;}).map(function(s){return [s.ic,s.e];}));
 var ta=$('ta'),wc=$('wc');try{ta.value=localStorage.getItem(key)||'';}catch(e){}
 function count(){var n=(ta.value.trim().match(/\S+/g)||[]).length;wc.textContent=n+' từ'+(n>=150?' ✔':' (cần ≥150)');wc.className='wc'+(n>=150?' ok':'');return n;}
 ta.addEventListener('input',function(){count();try{localStorage.setItem(key,ta.value);$('saved').textContent='Đã lưu nháp trên máy';}catch(e){}if(opts.onDraft)opts.onDraft(ta.value);});count();
 var wact=$('wact');if(opts.onSubmit){var sb=document.createElement('button');sb.type='button';sb.className='btn go';sb.textContent=opts.submitLabel||'📨 Nộp bài';sb.onclick=function(){opts.onSubmit(ta.value,count(),function(m){$('saved').textContent=m||'';});};wact.appendChild(sb);}
 $('towrite').onclick=function(){S('write').classList.remove('hide');var w=S('write');if(w.scrollIntoView)try{w.scrollIntoView({behavior:'smooth',block:'start'});}catch(e){}};
 return {textarea:ta,count:count};}
