(function(){
 var P1='audio/cam20-t1-dict.mp3',P2='audio/cam20-t1-dict2.mp3',P3='audio/cam20-t1-dict3.mp3',P4='audio/cam20-t1-dict4.mp3';
 var D=[
 {p:1,src:P1,t0:31.32,t1:37.14,s:"I'd *prefer not‿to have‿to *drive *anywhere, but‿I *don't want‿to have‿to *walk too *far‿*either.",n:["but I → bu-tai: âm t nối thẳng sang I.","not to → hai âm t gặp nhau, chỉ đọc một lần, nghe như “no-to”.","have to → “hafta”, want to → “wonta”: chữ to yếu đi thành /tə/.","far either → trong giọng Anh có thêm âm r nối: “fa-r-either”."]},
 {p:1,src:P1,t0:45.65,t1:51.06,s:"If you *like *fish, it's *probably the *best *restaurant‿in *town for that.",n:["restaurant in → “restauran-tin”: t nối sang in.","probably hay bị đọc rút gọn thành “probly”.","if, you, the, for đều yếu và nhanh, nghe lướt qua."]},
 {p:1,src:P1,t0:74.39,t1:78.25,s:"It's *really *nice‿up *there, but you *need to *book.",n:["nice up → “ni-sup”: âm s nối sang up.","need to → “nee-ta”: chữ to yếu.","Từ nhấn: really, nice, there, need, book."]},
 {p:1,src:P1,t0:99.37,t1:104.12,s:"It's *only *been *open‿a *few *months, but it's got‿a *great *reputation *already.",n:["open a → “o-pe-na”: n nối sang a.","got a → “go-ta”: t nối sang a, nghe nhẹ như d.","been đọc yếu /bɪn/, không nhấn."]},
 {p:1,src:P1,t0:129.41,t1:136.27,s:"*Yeah, you can *get *lots‿of *small *dishes to *share, which *always *works *really *well‿if you're in a *group.",n:["lots of → “lo-tsəv”: s nối sang of, of đọc yếu /əv/.","well if → “we-lif”: l nối sang if.","can (khi không nhấn) đọc yếu /kən/."]},
 {p:1,src:P1,t0:157.04,t1:160.25,s:"A *couple‿of my *friends have *stopped‿*eating *meat.",n:["couple of → “cu-plə”: of rút còn /ə/.","stopped eating → “stop-ti-ting”: t cuối nối sang eating.","have đọc yếu /əv/."]},
 {p:1,src:P1,t0:236.01,t1:240.75,s:"It's‿in that *hotel *near *Baxter *Bridge‿on the *top *floor.",n:["It's in → “i-tsin”: s nối sang in.","Bridge on → “bri-jon”: âm /dʒ/ nối sang on.","on, the, that đọc rất nhanh và yếu."]},
 {p:1,src:P1,t0:259.62,t1:264.43,s:"*Anyway, it's had‿*excellent *reviews from‿all the *newspapers.",n:["had excellent → “ha-dex-cel-lent”: d nối sang excellent.","from all → “fro-mall”: m nối sang all; from yếu /frəm/.","Từ nhấn: Anyway, excellent, reviews, newspapers."]},
 {p:1,src:P1,t0:281.12,t1:289.38,s:"*Everything at the *restaurant has to be *sourced *within‿a *short *distance‿and *absolutely *nothing *flown‿in from *abroad.",n:["within a → “wi-thi-na”, flown in → “flow-nin”, distance and → “dis-tan-sand”: toàn là phụ âm cuối nối sang nguyên âm.","has to → “hasta”: to yếu.","Câu dài nhưng chỉ nhấn các từ chính: Everything, restaurant, sourced, short, distance, absolutely, nothing, flown, abroad."]},
 {p:1,src:P1,t0:310.71,t1:314.66,s:"It's *not the *kind‿of *place you *leave *feeling *hungry, *is‿it?",n:["kind of → “kain-də”: of yếu.","is it → “i-zit”: s nối sang it.","Cuối câu là câu hỏi đuôi (is it?), giọng xuống nhẹ."]},
 {p:2,src:P2,t0:12.97,t1:19.09,s:"*Before we go‿into the *workshop, I *just want‿to say a *bit‿about the *craft‿of *pottery.",n:["go into → “gow-in-tu”: có thêm âm w nối giữa go và into.","bit about → “bi-ta-bout”: t nối sang about, nghe nhẹ như d.","craft of → “craf-təv”; want to → “wonta”."]},
 {p:2,src:P2,t0:25.56,t1:34.16,s:"Like *many *people, I'm *sure you *know that *pottery‿as‿an *art *form‿is *tens‿of *thousands‿of *years‿*old.",n:["pottery as an → “pottery-az-an”: nối liền ba từ.","form is → “for-miz”; tens of → “ten-zəv”; thousands of → “thou-zən-dzəv”.","years old → “year-zold”: s nối sang old."]},
 {p:2,src:P2,t0:34.2,t1:38.83,s:"And we *know this *because‿it *stands the *test‿of *time.",n:["because it → “be-cau-zit”: z nối sang it.","test of → “tes-təv”: t nối sang of, of yếu.","And, we, the đọc nhanh: “n-we-know”."]},
 {p:3,src:P3,t0:30.61,t1:35.6,s:"*Did‿you *come to any *conclusions about what the *reasons for the *increase‿are?",n:["Did you → “di-ju”: d + y thành âm /dʒ/.","increase are → “in-crea-sare”: s nối sang are.","Từ nhấn: Did, come, conclusions, reasons, increase."]},
 {p:3,src:P3,t0:45.98,t1:49.51,s:"So *nothing *really to *do with *longer *lifespans.",n:["Câu này ít nối âm. Hãy nghe nhịp: nothing – really – do – longer – lifespans được nhấn, còn so, to, with đọc rất nhanh.","to → /tə/ và with → /wɪð/ là dạng yếu."]},
 {p:3,src:P3,t0:61.64,t1:66.13,s:"I'd *say *loneliness has‿a *lot to *do with the *way *cities‿are *designed.",n:["has a → “ha-zə”: s nối sang a.","cities are → “ci-ti-zar”: s nối sang are.","I'd say → “ai-dsay”: d nối sang say."]},
 {p:3,src:P3,t0:85.48,t1:88.62,s:"And *yet *loneliness‿is‿a *more *recent *problem.",n:["loneliness is a → “lone-li-nə-si-zə”: cả cụm nối liền, nghe như một từ dài.","And yếu thành /ən/."]},
 {p:3,src:P3,t0:115.23,t1:119.88,s:"But I'm *not *sure there's‿*enough‿*evidence for *some‿of these *claims.",n:["there's enough evidence → “ther-zi-nuf-fe-vi-dence”: nối liền, nghe như một chuỗi.","some of → “sə-məv”: m nối sang of.","not được nhấn vì là phủ định, đó là ý chính của câu."]},
 {p:4,src:P4,t0:5.95,t1:10.56,s:"It's *quite *hard to *think‿of‿a *city that *doesn't have a *big *river *running through‿it.",n:["think of a → “thin-ko-və”: k nối sang of, v nối sang a.","through it → “throo-it”: nối nhẹ.","doesn't được nhấn vì là phủ định."]},
 {p:4,src:P4,t0:47.45,t1:52.87,s:"But‿as *industries *developed‿and *populations *increased, *city *rivers *suffered.",n:["But as → “bu-taz”: t nối sang as.","developed and → “de-vel-opt-and”: t nối sang and.","as, and, but đọc yếu, các danh từ và động từ mới được nhấn."]},
 {p:4,src:P4,t0:83.95,t1:100.66,s:"This *got *worse‿over *time.",n:["worse over → “wor-so-ver”: s nối sang over.","got worse: t của got nhẹ, nối sang worse."]},
 {p:4,src:P4,t0:110.35,t1:115.84,s:"For‿*example, the *River *Thames‿is *now *cleaner than it's *been for a *hundred‿and *fifty *years.",n:["For example → “fo-rig-zam-ple”: có âm r nối, và example đọc /ɪgˈzɑːmpl/.","Thames đọc là “temz” (th đọc như t).","hundred and → “hun-dre-dən”: d nối sang and."]},
 {p:4,src:P4,t0:115.97,t1:119.36,s:"These *days, you can *see *seals *swimming‿in the *water.",n:["swimming in → “swi-ming-in”: âm -ng nối sang in.","Từ nhấn: days, see, seals, swimming, water."]}];

 /* phrase questions: [sentenceIdx, heard phrase, correct, d1, d2, d3] */
 var PQ=[
 [1,"best restaurant in town","top place to eat locally","cheapest cafe nearby","oldest building in the area","most crowded street"],
 [2,"you need to book","it is necessary to reserve","you can turn up at any time","you must pay in cash","you should arrive early"],
 [3,"great reputation already","already well thought of","not yet known to anyone","quite expensive","recently repainted"],
 [4,"lots of small dishes to share","many little plates for the table","one single large meal","a few costly courses","food to take away"],
 [6,"on the top floor","at the highest level of the building","in the basement","next to the entrance","beside the river"],
 [9,"leave feeling hungry","go away still wanting food","go away feeling satisfied","go away feeling tired","go away feeling nervous"],
 [11,"tens of thousands of years old","extremely ancient","quite recent","a few hundred years old","newly invented"],
 [12,"stands the test of time","stays valuable over a long period","becomes outdated quickly","is checked by experts","was invented recently"],
 [14,"nothing to do with longer lifespans","not connected to people living longer","caused by people living longer","helped by better health care","made worse by ageing"],
 [17,"not sure there's enough evidence","doubtful there is sufficient proof","certain there is plenty of data","pleased by the new research","unaware of any claims"],
 [19,"city rivers suffered","urban waterways were damaged","urban waterways became popular","city rivers flooded often","city rivers were improved"],
 [21,"cleaner than it's been for a hundred and fifty years","the cleanest it has been for a century and a half","dirtier than ever before","as clean as it always was","cleaned every hundred and fifty years"]];
 /* sentence questions: [sentenceIdx, correct, trap(đảo nghĩa), d2, d3] */
 var SQ=[
 [0,"He wants to avoid both driving and a long walk.","He is happy to walk a long way but not to drive.","He would rather take a taxi than walk.","He doesn't mind driving but hates walking."],
 [1,"The place is a good choice for anyone who enjoys seafood.","The place is not worth visiting if you like fish.","It serves the cheapest fish in town.","Fish is the only dish they sell."],
 [2,"It is a pleasant spot, but a reservation is needed.","It is unpleasant there, so booking is unnecessary.","It is nice, and you can just walk in.","It is nice but too far to reach."],
 [3,"Although it opened recently, it is already well respected.","It has been open for years, so it is well known.","It opened recently and has poor reviews so far.","It will open in a few months."],
 [4,"Ordering several small plates to share works best for a group.","Sharing dishes is difficult when you go in a group.","A group should order one big dish.","Small dishes are only for people eating alone."],
 [5,"Some of my friends no longer eat meat.","Some of my friends have started eating more meat.","A few friends have stopped cooking at home.","All my friends are vegetarians."],
 [6,"The restaurant is at the highest level of the hotel near Baxter Bridge.","The restaurant is on the ground floor of the hotel.","The hotel is on top of Baxter Bridge.","The restaurant is far from the hotel."],
 [7,"The press has praised it highly.","Newspapers have given it poor reviews.","Only one newspaper has written about it.","It has had excellent reviews on television."],
 [8,"All the food is produced close by and none is imported.","Most ingredients are brought in from other countries.","Some food is flown in only in winter.","All ingredients come from one single farm."],
 [9,"Customers always go home full.","Customers often leave still hungry.","Portions are small but tasty.","The kitchen closes early."],
 [10,"Before the practical session, I'd like to say something about pottery as a craft.","After the workshop, I'll talk about the craft of pottery.","I'll skip the workshop and discuss history.","I'd like to talk about the craft of painting."],
 [11,"Pottery as an art form has existed for many thousands of years.","Pottery as an art form is only a few hundred years old.","Pottery was invented tens of years ago.","Most people don't know that pottery exists."],
 [12,"We can be sure of this because it has lasted through the ages.","We cannot be sure because it has not lasted.","We know this because experts tested it last year.","We know this because it is brand new."],
 [13,"Did you reach any findings about why the number has risen?","Did you find any reasons why the number has fallen?","Did you ask anyone about their conclusions?","Did you increase the reasons?"],
 [14,"The rise is not really connected to people living longer.","The rise is mainly caused by people living longer.","People now live less long than before.","The rise relates mostly to health care."],
 [15,"I think loneliness is largely linked to how cities are designed.","I think loneliness has little to do with city design.","I think cities are lonely because they are old.","I think designers are lonely people."],
 [16,"Loneliness is a fairly new problem.","Loneliness is a very old problem.","Loneliness is more common among the young.","Loneliness is no longer a problem."],
 [17,"He doubts that there is enough proof for some of these claims.","He is convinced there is plenty of proof for these claims.","He is unsure who made the claims.","He thinks the media exaggerated the claims."],
 [18,"Most cities have a big river flowing through them.","Few cities have a river running through them.","Big cities are built far from rivers.","Rivers rarely run through the countryside."],
 [19,"As industry grew and populations rose, city rivers were harmed.","As industry grew, city rivers got cleaner.","As populations fell, rivers suffered.","Rivers suffered before industry developed."],
 [20,"Things got steadily more serious as time went on.","Things improved as time went on.","Time seemed to pass more slowly.","It got worse only for a short while."],
 [21,"The Thames is cleaner now than it has been for 150 years.","The Thames is dirtier now than it was 150 years ago.","The Thames was cleaned 150 years ago.","The Thames is 150 years old."],
 [22,"Nowadays seals can be spotted swimming in the river.","Seals can no longer be seen in the water.","People swim with seals these days.","Seals swim in the river only at night."]];
 function parse(s){var w=[],links=[];s.split(' ').forEach(function(t){var parts=t.split('‿');parts.forEach(function(p,j){var st=p.charAt(0)==='*';if(st)p=p.slice(1);w.push({t:p,st:st});if(j<parts.length-1)links[w.length-1]=true;});});return {w:w,links:links};}
 function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;');}
 function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
 var BOOK_TITLE='Listening tuần 1 · Cambridge 20 · Test 1',BOOK_SUB='Source: '+BOOK_TITLE+' (23 short audio clips from the 4 Parts)';
 var KEY='lp-w1-best',best={};try{best=JSON.parse(localStorage.getItem(KEY)||'{}');}catch(e){}
 function saveBest(k,v){if(!best[k]||v>best[k])best[k]=v;try{localStorage.setItem(KEY,JSON.stringify(best));}catch(e){}}
 var aud=new Audio(),segEnd=0,segOn=false;aud.preload='auto';
 aud.addEventListener('timeupdate',function(){if(segOn&&aud.currentTime>=segEnd){aud.pause();segOn=false;}});
 function play(it,rate){try{aud.pause();}catch(e){}var go=function(){aud.playbackRate=rate||1;aud.currentTime=Math.max(0,it.t0-.12);segEnd=it.t1+.12;segOn=true;var p=aud.play();if(p&&p.catch)p.catch(function(){});};
  if(aud.getAttribute('data-s')!==it.src){aud.setAttribute('data-s',it.src);aud.src=it.src;aud.addEventListener('loadedmetadata',function f(){aud.removeEventListener('loadedmetadata',f);go();});aud.load();}else go();}
 D.forEach(function(d,i){d.k=parse(d.s);d.i=i;});
 var css=document.createElement('style');css.textContent=
 '.lp{font-size:16px;line-height:1.5;color:var(--ink,#16302d)}.lp *{box-sizing:border-box}'+
 '.lp .lp-top{display:flex;justify-content:space-between;align-items:center;font-weight:700;font-size:14px;color:#41625e;margin:6px 0}'+
 '.lp .lp-exit{border:0;background:none;color:#0f6b61;font-weight:800;font-size:17px;cursor:pointer;padding:4px 0;margin-bottom:6px}'+
 '.lp .lp-bar{height:8px;border-radius:6px;background:#cfdcd8;margin:6px 0 14px;overflow:hidden}.lp .lp-bar i{display:block;height:100%;background:#0f6b61;transition:width .3s}'+
 '.lp .lp-card{background:#fff;border:1.5px solid #dbe5e2;border-radius:14px;padding:14px 16px;margin:0 0 12px}'+
 '.lp .lp-audio{display:flex;align-items:center;gap:14px;flex-wrap:wrap}.lp .lp-play{border:0;border-radius:10px;background:#f6ae2d;color:#1f1a0b;font-weight:800;font-size:16px;padding:12px 18px;cursor:pointer}'+
 '.lp .lp-slow{border:1.5px solid #f6ae2d;background:#fff;color:#7a5200;font-weight:700;border-radius:10px;padding:10px 14px;cursor:pointer}'+
 '.lp .lp-hint{font-size:12.5px;color:#41625e}.lp .lp-ex small{display:block;font-size:11px;letter-spacing:.06em;font-weight:800;color:#41625e;margin-bottom:6px}'+
 '.lp .lp-opt{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:#fff;border:1.5px solid #dbe5e2;border-radius:14px;padding:14px 16px;margin:0 0 10px;font-size:16px;color:inherit;cursor:pointer;font-family:inherit}'+
 '.lp .lp-opt:hover:not(:disabled){border-color:#0f6b61}.lp .lp-opt b{flex:none;width:28px;height:28px;border-radius:50%;background:#e3ece9;display:grid;place-items:center;font-size:13px;color:#41625e}'+
 '.lp .lp-opt.good{border-color:#1a9b5b;background:#e6f6ec}.lp .lp-opt.good b{background:#1a9b5b;color:#fff}.lp .lp-opt.bad{border-color:#d4493e;background:#fdecea}.lp .lp-opt.bad b{background:#d4493e;color:#fff}'+
 '.lp .lp-opt:disabled{cursor:default}'+
 '.lp .lp-fb{border-radius:12px;padding:10px 14px;margin:6px 0 10px;font-weight:700}.lp .lp-fb.good{background:#e6f6ec;color:#116b3c}.lp .lp-fb.bad{background:#fdecea;color:#9c2b22}'+
 '.lp .lp-leg{display:flex;flex-wrap:wrap;gap:8px 16px;font-size:13px;color:#41625e;margin:0 0 10px}'+
 '.lp .lp-sc{font-size:20px;line-height:2.1;margin:4px 0 8px}.lp .lp-sc .w{display:inline;padding:0 1px}.lp .lp-sc .w.st{font-weight:800;color:#c2410c;text-decoration:underline;text-decoration-color:#f2b705;text-decoration-thickness:3px;text-underline-offset:4px}'+
 '.lp .lp-sc .lk{color:#1f6fd0;font-weight:800;margin:0 1px}.lp .lp-sc mark{background:#fff3c4;border-radius:4px;padding:0 2px}'+
 '.lp .lp-notes{margin:6px 0 0;padding-left:20px;font-size:15px}.lp .lp-notes li{margin:3px 0}'+
 '.lp .lp-next{border:0;border-radius:12px;background:#0f6b61;color:#fff;font-weight:800;font-size:16px;padding:12px 22px;cursor:pointer;margin-top:8px}'+
 '.lp .lp-ghost{border:1.5px solid #0f6b61;background:#fff;color:#0f6b61;border-radius:12px;font-weight:800;padding:10px 18px;cursor:pointer;margin:6px 8px 0 0}'+
 '.lp .lp-big{font-size:44px;font-weight:900;color:#0f6b61;text-align:center;margin:10px 0}'+
 '.lp .lp-type{display:block;width:100%;text-align:left;background:#fff;border:1.5px solid #dbe5e2;border-radius:16px;padding:16px 18px;margin:0 0 12px;cursor:pointer;font-family:inherit;color:inherit}.lp .lp-type:hover{border-color:#0f6b61}'+
 '.lp .lp-type b{display:block;font-size:18px}.lp .lp-type span{font-size:14px;color:#41625e}';
 document.head.appendChild(css);
 var hostL=document.getElementById('practiceHostL');
 function mount(onBack){
  var wrap=document.createElement('div');wrap.className='lp';
  Array.prototype.forEach.call(hostL.children,function(c){if(!c.classList.contains('lp')){c.setAttribute('data-lp-hid',c.style.display||'');c.style.display='none';}});
  hostL.appendChild(wrap);
  function leave(){stop();wrap.remove();Array.prototype.forEach.call(hostL.children,function(c){if(c.hasAttribute('data-lp-hid')){c.style.display=c.getAttribute('data-lp-hid');c.removeAttribute('data-lp-hid');}});}
  function stop(){try{aud.pause();}catch(e){}segOn=false;}
  function menu(){
   stop();var tp=best.ph||0,ts=best.se||0;
   wrap.innerHTML='<button class="lp-exit" type="button" data-a="back">‹ Choose another Cambridge book</button><p class="lp-hint" style="font-size:14px">'+esc(BOOK_SUB)+'</p>'+
   '<button class="lp-type" type="button" data-a="ph"><b>Listen to a phrase → phrase with the same meaning</b><span>'+PQ.length+' câu'+(tp?' · Tốt nhất '+tp+'/'+PQ.length:'')+'</span></button>'+
   '<button class="lp-type" type="button" data-a="se"><b>Listen to a sentence → rewritten sentence</b><span>'+SQ.length+' câu · có câu bẫy đảo nghĩa'+(ts?' · Tốt nhất '+ts+'/'+SQ.length:'')+'</span></button>';
   wrap.onclick=function(e){var b=e.target.closest('button');if(!b)return;var a=b.getAttribute('data-a');if(a==='back'){leave();if(onBack)onBack();}else if(a==='ph')run('ph');else if(a==='se')run('se');};
  }
  function run(kind){
   var src=kind==='ph'?PQ:SQ,list=shuf(src.map(function(q,i){return q;})).sort(function(a,b){return D[a[0]].p-D[b[0]].p||a[0]-b[0];}),i=0,ok=0,fin=false;
   function show(){
    stop();fin=false;var q=list[i],it=D[q[0]],opts=shuf(kind==='ph'?q.slice(2):q.slice(1)),right=kind==='ph'?q[2]:q[1];
    var h='<button class="lp-exit" type="button" data-a="exit">‹ Exit</button><div class="lp-top"><span>Question '+(i+1)+'/'+list.length+'</span><span>'+ok+' đúng · Part '+it.p+'</span></div><div class="lp-bar"><i style="width:'+(i/list.length*100)+'%"></i></div>'+
     '<div class="lp-card lp-audio"><button class="lp-play" type="button" data-a="play">▶ Nghe</button><button class="lp-slow" type="button" data-a="slow">🐢 Chậm</button><span class="lp-hint">You can listen many times. The recording lasts a few seconds.</span></div>';
    if(kind==='ph')h+='<p>Press ▶ Listen. The speaker uses a phrase in the recording, and the question will <b>rewrite that phrase with different words</b> (paraphrase). Choose the phrase in the question that has <b>same meaning</b> with what you just heard.</p><div class="lp-card lp-ex"><small>EXAMPLE</small>Nghe: <b>under quite a bit of stress</b> (under quite a lot of stress)<br>Choose: <b>feeling a lot of pressure</b> (feeling very pressured)</div>';
    else h+='<p>Press ▶ Listen to one sentence. Choose the sentence that <b>says the same thing in different words</b>. Careful: some options are traps that <b>reverse the meaning</b>.</p>';
    opts.forEach(function(o,n){h+='<button class="lp-opt" type="button" data-o="'+esc(o)+'"><b>'+'ABCD'.charAt(n)+'</b><span>'+esc(o)+'</span></button>';});
    h+='<div class="lp-after"></div>';wrap.innerHTML=h;
    wrap.onclick=function(e){var b=e.target.closest('button');if(!b)return;var a=b.getAttribute('data-a');
     if(a==='exit'){menu();return;}if(a==='play'){play(it,1);return;}if(a==='slow'){play(it,.7);return;}
     if(b.classList.contains('lp-opt')&&!fin){fin=true;var pick=b.getAttribute('data-o'),good=pick===right;if(good)ok++;
      Array.prototype.forEach.call(wrap.querySelectorAll('.lp-opt'),function(x){x.disabled=true;var v=x.getAttribute('data-o');if(v===right)x.classList.add('good');else if(x===b)x.classList.add('bad');});
      var k=it.k,sc='';k.w.forEach(function(w,n){var t=esc(w.t);if(kind==='ph'&&q[1]){}sc+='<span class="w'+(w.st?' st':'')+'">'+t+'</span>';if(n<k.w.length-1)sc+=k.links[n]?'<span class="lk">‿</span> ':' ';});
      var af=wrap.querySelector('.lp-after');
      af.innerHTML='<div class="lp-fb '+(good?'good':'bad')+'">'+(good?'Đúng rồi!':'Chưa đúng. Đáp án: '+esc(right))+'</div>'+
       (kind==='ph'?'<p>Em vừa nghe: <b>“'+esc(q[1])+'”</b> = '+esc(right)+'</p>':'')+
       '<div class="lp-card"><div class="lp-leg"><span><b style="color:#c2410c;text-decoration:underline;text-decoration-color:#f2b705;text-decoration-thickness:3px">Nhấn</b>: nghe to, rõ, kéo dài hơn</span><span><b style="color:#1f6fd0">‿ Nối âm</b>: cuối từ này dính sang từ sau</span><span>Từ không gạch chân: yếu, đọc lướt</span></div><div class="lp-sc">'+sc+'</div>'+
       '<div class="lp-btns"><button class="lp-ghost" type="button" data-a="play">▶ Nghe lại</button><button class="lp-ghost" type="button" data-a="slow">🐢 Nghe chậm</button></div>'+
       '<ul class="lp-notes">'+it.n.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul></div>'+
       '<button class="lp-next" type="button" data-a="next">'+(i+1>=list.length?'Xem kết quả':'Câu tiếp ›')+'</button>';
      try{af.scrollIntoView({block:'nearest',behavior:'smooth'});}catch(e){}return;}
     if(a==='next'){i++;if(i>=list.length)end();else show();}
    };
   }
   function end(){
    stop();saveBest(kind,ok);try{window.dispatchEvent(new CustomEvent('i8:sysact',{detail:{k:'practice',n:list.length,ok:ok}}));}catch(e){}
    wrap.innerHTML='<div class="lp-card"><div class="lp-big">'+ok+'/'+list.length+'</div><p style="text-align:center">'+(ok===list.length?'Trọn điểm! Em nghe rất chắc.':ok>=list.length*.7?'Tốt lắm! Nghe lại những câu sai cùng script nối âm nhé.':'Em nghe lại bài, chú ý từ nhấn và chỗ nối âm rồi làm lượt mới nhé.')+'</p><div style="text-align:center"><button class="lp-ghost" type="button" data-a="again">Làm lại</button><button class="lp-ghost" type="button" data-a="menu">Chọn dạng bài khác</button></div></div>';
    wrap.onclick=function(e){var b=e.target.closest('button');if(!b)return;var a=b.getAttribute('data-a');if(a==='again')run(kind);else if(a==='menu')menu();};
   }
   show();
  }
  menu();
 }
 /* chèn thẻ sách vào danh sách Cambridge cũ */
 function tryInject(){
  if(!hostL||hostL.querySelector('.lp-book')||hostL.querySelector('.lp'))return;
  var btns=Array.prototype.filter.call(hostL.querySelectorAll('button,a,[role=button]'),function(b){return /Cambridge\s*\d+/i.test(b.textContent)&&!/Choose another/i.test(b.textContent);});
  if(!btns.length)return;
  var ref=btns[0],c=ref.cloneNode(true);c.classList.add('lp-book');
  var tn=[];(function walk(n){n.childNodes.forEach(function(x){if(x.nodeType===3&&x.nodeValue.trim())tn.push(x);else if(x.nodeType===1)walk(x);});})(c);
  if(tn.length){tn[0].nodeValue='Listening tuần 1 · Cambridge 20 · Test 1';for(var i=1;i<tn.length;i++)tn[i].nodeValue=i===1?'23 short audio clips from the 4 Parts · nối âm & nhấn nhá':'';}
  else c.textContent=BOOK_TITLE;
  c.removeAttribute('id');c.removeAttribute('data-b');c.removeAttribute('href');
  c.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();mount(function(){});});
  ref.parentNode.insertBefore(c,ref);
 }
 if(hostL){tryInject();try{new MutationObserver(tryInject).observe(hostL,{childList:true,subtree:true});}catch(e){}}
})();
