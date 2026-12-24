/* ---------- Khung nói (I8_SPEAK): dùng chung cho mọi bài của Communication ----------
   Trang lớp không được mở micro, nên học sinh nói bằng micro của BÀN PHÍM (iPhone, Android, Windows + H, Mac). Chữ hiện ra trong ô, im một chút là câu tự gửi đi. Gõ rồi bấm Enter cũng được.
   hit(câu, mẫu)      khớp ý. Mẫu: các lựa chọn cách nhau bằng ' / '; ' & ' là phải có cả hai; mỗi lựa chọn là dãy từ theo thứ tự (được chen vài từ), dấu | là "hoặc", từ có ! ở đầu là không được có; hi, seat, thanks… là ý dựng sẵn; @soup… là món.
   judge(câu, lượt, st) chấm một lượt nói: đủ ý chưa, thiếu ý nào, câu mẫu gần nhất, lỗi hay gặp, mấy sao.
   bar(chỗ gắn, {onSay, enough, hint, model}) dựng ô nói. Chỉ có chữ và nút, không dính tới 3D. */
(function(){
'use strict';
/* ================= 1. Chuẩn hoá câu ================= */
var ONE='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '),TEN=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
function num(n){return n<20?ONE[n]:TEN[n/10|0]+(n%10?' '+ONE[n%10]:'')}
var NUMS={};ONE.concat(TEN).forEach(function(w){if(w)NUMS[w]=1});NUMS.hundred=1;
var SH={im:'i am',dont:'do not',doesnt:'does not',didnt:'did not',isnt:'is not',arent:'are not',wasnt:'was not',cant:'can not',cannot:'can not',wont:'will not',havent:'have not',whats:'what is',heres:'here is',thats:'that is',wheres:'where is',hows:'how is',theres:'there is',whos:'who is',youre:'you are',theyre:'they are',ive:'i have',its:'it is',gonna:'going to',wanna:'want to',okay:'ok',okey:'ok',oke:'ok',thankyou:'thank you',goodbye:'goodbye',lets:'let us',pls:'please',plz:'please',u:'you',r:'are',ur:'your'};
var VN=/[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
function norm(t){t=String(t||'').normalize('NFC').toLowerCase().replace(/[’‘`´]/g,"'").replace(/\$\s?(\d+)/g,'$1 dollars').replace(/\bo\.\s?k\b\.?/g,'ok');
  t=t.replace(/\bwon't\b/g,'will not').replace(/\bcan't\b/g,'can not').replace(/n't\b/g,' not').replace(/'m\b/g,' am').replace(/'re\b/g,' are').replace(/'ll\b/g,' will').replace(/'ve\b/g,' have').replace(/'d\b/g,' would').replace(/\blet's\b/g,'let us').replace(/\b(it|that|this|what|where|who|how|when|here|there|he|she|everything|everyone|name)'s\b/g,'$1 is');
  t=t.replace(/([a-z])(\d)/g,'$1 $2').replace(/(\d)([a-z])/g,'$1 $2').replace(/\d+/g,function(m){return m.length>2?m.split('').map(function(d){return ONE[+d]}).join(' '):num(+m)});
  t=t.replace(/[^a-zà-ỹđ' ]+/g,' ').replace(/\s+/g,' ').trim();
  t=t.split(' ').map(function(w){return Object.prototype.hasOwnProperty.call(SH,w)?SH[w]:w}).join(' ');
  return t.replace(/\bill (get|bring|take|change|clean|close|be|call|make|have|put|give|go|find|do|check|come|show|help|fix|ask)\b/g,'i will $1').replace(/\bid like\b/g,'i would like')}
function words(t){t=norm(t);return t?t.split(' '):[]}
/* ================= 2. Khớp ý ================= */
/* món và đồ dùng: kèm những chữ máy hay nghe nhầm từ giọng người Việt */
var MAC={soup:'soup|soap|sup|soups|super',rice:'rice|rise|lice|fried',noodles:'noodle|noodles|nodles|needles|noddles|pho',salad:'salad|salads|salat|ballad|sallad',burger:'burger|burgers|berger|hamburger|hamburgers|bugger',pizza:'pizza|pizzas|pisa|piza',fish:'fish|fishes|fis|phish',cake:'cake|cakes|kake',coffee:'coffee|coffees|copy|coffe|cafe|coffey',tea:'tea|teas|tee|bubble|bubbles',spoon:'spoon|spoons|spoom|spun',carrot:'carrot|carrots|karate',onion:'onion|onions|union',chicken:'chicken|kitchen',egg:'egg|eggs|ex',beef:'beef|bif|beep',cheese:'cheese|chease',bread:'bread|bred|buns|bun',tomato:'tomato|tomatoes|tomatos',cucumber:'cucumber|cucumbers',cabbage:'cabbage|cabbages|garbage',mushroom:'mushroom|mushrooms|mushy',garlic:'garlic|garlics',pepper:'pepper|peppers|paper',milk:'milk|mill',strawberry:'strawberry|strawberries',salt:'salt|sold|sort|salts'};
var IN={
 hi:['hello|hi|hey|hallo|helo|welcome|welcom|greetings','good morning|afternoon|evening|evenings|even','come in','nice meet|see'],
 many:['how many','many people|person|persons','table|tables for','party|group of','just|only you|one|two','how|what big','you alone|together','for one|two|three|four','number people'],
 seat:['this way','that way','follow|come|go|walk me|us|with','here is|are your|a|the table|seat|place','your table|tables|seat','have|take|get a|your seat','sit|seat down|here|there|please|over','please sit|seat|come|follow','show|take|bring you to|table|your','over|right here|there','to your|the table','come here|this|over','sit|sitting'],
 menu:['menu|menus|menue','have|take look'],
 here:['here you','here is|are|it','there you go|are','this is','these are','your food|drink|drinks|meal|dish|order','for you','enjoy','here'],
 drink:['drink|drinks|drinking|drank|dring|thirsty|beverage|beverages'],
 order:['!drink|drinks|dessert|else ready order|now|to','!drink|drinks|dessert take|have|get your|the order|orders','!drink|drinks|dessert|else you like|want|have|eat|order','!drink|drinks|dessert|else what you like|want|eat|have','!drink|drinks|dessert get|bring you','!drink|drinks can|may|could i help|get|take|bring','your order','!drink|drinks|else to|for eat|lunch|dinner','you choose|chosen|decided|ready','you hungry'],
 else:['anything|something|any|some|nothing|what else|more|other','is|are that|this|it all|everything|enough|ok|right','that all|everything|enough','else','need anything|something'],
 thanks:['thank|thanks|thanh|tanks|tank|cheers|appreciate'],
 yes:['yes|yeah|yep|yup|yap|sure|certainly|absolutely|definitely|ok|alright|course|pleasure|exactly|gladly','no problem|worries|prob','right away|now','all right','why not'],
 no:['no|not|nope|none|without|never|nothing'],
 careful:['careful|carefully|care'],
 enjoy:['enjoy|enjoying|enjoyed|appetit|appetite','good|nice|great meal|lunch|dinner|appetite'],
 ok:['how is|are|was|were|about|do','everything|food|meal|soup|it|dish|taste|that ok|good|fine|right|delicious|great|nice|well|alright','do|did|are you like|enjoy|enjoying|love|happy','is|are|was everything|it|the|your|that ok|good|fine|alright|right|delicious|nice|great|tasty|perfect','is|are|was everything','you like|enjoy','ok|good|delicious|tasty','do you need|want','taste|tastes'],
 bill:['bill|bills|check|cheque|receipt|total'],
 bye:['bye|goodbye|byebye|goodnight|farewell','good bye|night|by|buy','see you|u|ya|again|soon|later','have|enjoy a|an|your|the|good|nice|great good|nice|great|lovely|wonderful|pleasant|safe|day|evening|night|trip|weekend|meeting|time','come back|again','take care','good luck','hope see|you'],
 sorry:['sorry|sory|apologise|apologize|apology|apologies|afraid','my bad|mistake|fault'],
 table:['table one|two|to|too|three|tree|free|four|for|number'],
 ask:['pardon','say|repeat|tell|speak that|it|again','again please','speak|talk slowly|slower|slow|up|louder','not understand|hear|catch','what did you say','excuse me'],
 how:['how are you','how you doing','how is it going','how do you do'],
 name:['your name','what is name','who are you','may i have|know name','call you'],
 from:['where you|are|do from|live|come','which country','you live|come from|in|here'],
 job:['your job','what do you do','you work|student|study','you do for'],
 likeit:['do|did|are you like|enjoy|love it|here|vietnam|this|our'],
 rude:['go away','get out','shut up','hurry up','stupid|idiot|crazy|damn|fuck|fucking|shit|bitch|ugly|fat','give me money|tip','eat it now','pay now|up']
};
var GAP=3,NOF={there:1,where:1,right:1,night:1,light:1,eight:1,these:1,those:1,their:1,three:1,other:1,after:1,would:1,could:1,about:1,today:1,great:1,meat:1};
function near(a,b){/* sai một chữ cái với từ từ 5 chữ, hai chữ cái với từ từ 8 chữ */
  var la=a.length,lb=b.length,m=lb>=8&&la>=7?2:1;if(lb<5||la<4||Math.abs(la-lb)>m||NUMS[a]||NUMS[b]||NOF[a]||NOF[b])return false;
  var p=[],i,j;for(j=0;j<=lb;j++)p[j]=j;for(i=1;i<=la;i++){var q=[i],lo=i;for(j=1;j<=lb;j++){q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));if(q[j]<lo)lo=q[j]}if(lo>m)return false;p=q}return p[lb]<=m}
function eq(w,t){return w===t||w===t+'s'||t===w+'s'||near(w,t)}
var TC={};function tok(t){if(!TC[t])TC[t]=t.split('|').reduce(function(a,x){return a.concat(x[0]==='@'?(MAC[x.slice(1)]||x.slice(1)).split('|'):[x])},[]);return TC[t]}
function any(w,t){var L=tok(t);for(var i=0;i<L.length;i++)if(eq(w,L[i]))return true;return false}
function seq(W,Q,i,k,first){for(var j=k;j<W.length&&(first||j<=k+GAP);j++)if(any(W[j],Q[i])&&(i===Q.length-1||seq(W,Q,i+1,j+1,false)))return true;return false}
function alt(W,a){a=a.trim();if(a.indexOf(' & ')>0)return a.split(' & ').every(function(x){return alt(W,x)});if(Object.prototype.hasOwnProperty.call(IN,a))return IN[a].some(function(x){return alt1(W,x)});return alt1(W,a)}
function alt1(W,a){var Q=a.split(/\s+/),no=[];while(Q.length&&Q[0][0]==='!')no.push(Q.shift().slice(1));if(no.some(function(n){return W.some(function(w){return any(w,n)})}))return false;return !Q.length||seq(W,Q,0,0,true)}
function hit(W,p){if(typeof W==='string')W=words(W);return p.split(' / ').some(function(a){return alt(W,a)})}
/* ================= 3. Chấm một lượt nói ================= */
/* lỗi hay gặp: [mẫu trên câu đã chuẩn hoá, câu đúng, vì sao] */
var FIX=[
 [/^(so |and |ok )?what (do )?you (want|like) (to )?drink/,'What would you like to drink?','Mời khách thì dùng “would you like” cho lịch sự.'],
 [/\bwhat you (like|want|eat|order|have)\b/,'What would you like?','Thiếu “would”: What would you like?'],
 [/\bwhat do you want\b/,'What would you like?','“What do you want?” nghe hơi cộc. Nói với khách thì dùng “What would you like?”'],
 [/^(do )?you (want|like) (to )?(drink|some|a|something|anything|dessert|cake)/,'Would you like…?','Mời khách thì nói “Would you like…?”'],
 [/^you (ready|hungry|happy|ok)\b/,'Are you ready?','Thiếu “Are” ở đầu câu hỏi.'],
 [/\bhow much (people|person)\b/,'How many people?','Đếm người thì dùng “How many”.'],
 [/\bhow many (person|persons)\b/,'How many people?','Số nhiều của person là people.'],
 [/\bhow old (you|is you)\b/,'How old are you?','Thiếu “are”: How old are you?'],
 [/\bwhere (you|do you) from\b/,'Where are you from?','Thiếu “are”: Where are you from?'],
 [/\b(it|that|this|food|soup|coffee|chicken|noodles|burger) (very|so|too) (good|hot|cold|nice|spicy|delicious|fresh|popular)\b/,'It’s very…','Thiếu “is”: It is very…'],
 [/\bi (so |very )?(sorry|ready|happy|afraid)\b/,"I'm…",'Thiếu “am”: I’m sorry. I’m ready.'],
 [/\bfollow to me\b/,'Follow me, please.','“Follow me”, không có “to”.'],
 [/\bthanks you\b/,'Thank you.','Nói “Thank you” hoặc “Thanks”.'],
 [/\bwait (me|for me one)\b/,'Please wait for me.','“Wait for me”, có “for”.'],
 [/\b(two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|fifteen|seventeen|twenty) (dollar|minute|napkin|soup|salad|burger|pizza|coffee|egg|carrot|onion)\b/,'thêm s','Từ hai trở lên thì danh từ thêm “s”.'],
 [/\bhere is (your |the |two )?(bubble teas|noodles|beef noodles|napkins|drinks)\b/,'Here are…','Nhiều món thì dùng “Here are”.'],
 [/\bhere are (your |the )?(chicken soup|soup|iced coffee|coffee|menu|bill|water|spoon|burger|salad|pizza|table)\b/,'Here is…','Một món thì dùng “Here is”.'],
 [/\b(bring|get|make) (you )?new (one|soup|salad)\b/,'a new one','Thiếu “a”: a new one.'],
 [/\bwould you like (drink|dessert|another drinks)\b/,'Would you like a drink?','Thiếu “a”: a drink, a dessert.'],
 [/\bsit down$/,'Please sit down.','Thêm “please” cho lịch sự.'],
 [/^(give|bring) me\b/,'Can I have…, please?','Xin gì thì nói “Can I have…, please?”'],
 [/^i want\b/,"I'd like…, please.",'Nói “I’d like” lịch sự hơn “I want”.'],
 [/\bit have\b|\bshe have\b|\bhe have\b/,'It has…','It, she, he đi với “has”.'],
 [/\bi (am )?work(ing)? here (for )?(one|two|three|four|five|six|a) /,"I've worked here for…",'Làm từ trước tới giờ thì nói “I’ve worked here for…”'],
 [/\bturn (the )?left\b.*\bgo (to )?straight\b/,'Go straight and turn left.','Đi thẳng trước rồi mới rẽ trái.']
];
var FOODK=['soup','rice','noodles','salad','burger','pizza','fish','cake'];
function foods(W){return FOODK.filter(function(k){return alt1(W,'@'+k)})}
function sub(t,e){return e?String(t).replace(/\{(\w)\}/g,function(_,k){return e[k]==null?'':e[k]}):t}
function sim(a,b){var A=words(a),B=words(b),n=0,C=B.slice();A.forEach(function(w){var i=C.findIndex(function(x){return eq(w,x)});if(i>=0){n++;C.splice(i,1)}});return A.length+B.length?2*n/(A.length+B.length):0}
/* st = {w: các từ đã nói được một phần ở lượt này, e: chỗ trống cần điền (f món, n số tiền, k mã món)} */
function judge(raw,b,st){st=st||{};var W=words(raw),A=(st.w||[]).concat(W),e=st.e||null,n=W.join(' '),r={raw:String(raw).trim(),W:W,ok:false,got:[],no:-1,half:-1,soft:[],fix:null,star:0,vi:VN.test(raw)};
  if(!W.length)return r;
  function one(p){if(p==='&any')return W.length>0;if(p==='&w3')return W.length>2;if(p==='&1'||p==='&2')return foods(A).length>=+p[1];if(p==='&*')return e&&e.k?alt1(A,'@'+(e.k==='friedrice'?'rice':e.k)):foods(A).length>0;if(p==='$')return e&&e.n?alt1(A,e.n):false;return hit(A,p)}
  function pat(p){return p.split(' / ').some(function(x){x=x.trim();return x==='&any'||x==='&w3'||x==='&1'||x==='&2'||x==='&*'||x==='$'?one(x):alt(A,x)})}
  (b.no||[]).forEach(function(q,i){if(r.no<0&&q.p!=='#'&&hit(W,q.p))r.no=i});if(r.no>=0)return r;
  r.got=b.need.map(pat);r.ok=r.got.every(Boolean);
  if(!r.ok){(b.no||[]).forEach(function(q,i){if(r.no<0&&q.p==='#'&&W.some(function(w){return NUMS[w]&&w!=='one'}))r.no=i});if(r.no<0)(b.half||[]).forEach(function(q,i){if(r.half<0&&(q.p==='#'?A.some(function(w){return NUMS[w]}):pat(q.p)))r.half=i});
    ['ask','how','name','from','job','likeit','rude','thanks','hi','yes','no'].forEach(function(k){if(!r.also&&hit(W,k))r.also=k})}
  r.soft=(b.soft||[]).filter(function(p){return !pat(p)});
  for(var i=0;i<FIX.length;i++)if(FIX[i][0].test(n)){r.fix={en:FIX[i][1],vi:FIX[i][2]};break}
  var best=null,bs=-1;b.say.forEach(function(q){var t=sub(q[0],e),s=sim(raw,t);if(s>bs){bs=s;best=[t,sub(q[1],e)]}});r.best=best;r.sim=bs;
  if(r.ok){var min=Math.min.apply(null,b.say.map(function(q){return words(sub(q[0],e)).length}));r.star=3;if(r.fix)r.star--;if(bs<.72&&(A.length<Math.min(3,min)||r.soft.length&&A.length<4))r.star--;r.star=Math.max(1,r.star)}
  return r}
/* gợi ý ba nấc: từ khoá, câu còn chỗ trống, cả câu */
function blanks(t,key){var K={};(key||[]).forEach(function(k){words(k).forEach(function(w){K[w]=1})});return t.replace(/[A-Za-z’']+/g,function(w){var q=words(w).join(' ');return w.length>2&&(K[q]||q.split(' ').some(function(x){return K[x]&&x.length>2}))?w[0]+'\u2009'+'_'.repeat(Math.min(7,w.length-1)):w})}

/* ================= 4. Ô nói ================= */
var UA=navigator.userAgent||'',TOUCH=(navigator.maxTouchPoints||0)>1,DEV=/iPhone|iPod/.test(UA)?'ip':/iPad/.test(UA)||/Macintosh/.test(UA)&&TOUCH?'ip':/Android/.test(UA)?'an':/Windows/.test(UA)?'wi':/Macintosh/.test(UA)?'ma':'an';
var DN={ip:'iPhone, iPad',an:'Android',wi:'Máy Windows',ma:'Máy Mac'};
var HOW={ip:['Bấm vào ô nói để bàn phím hiện lên.','Đổi sang bàn phím English: bấm nút quả địa cầu.','Bấm nút micro ở góc dưới bàn phím rồi nói. Nói xong cứ im một chút, câu tự gửi đi.','Không thấy micro: vào Cài đặt, Cài đặt chung, Bàn phím, bật Đọc chính tả.'],
 an:['Bấm vào ô nói để bàn phím hiện lên.','Đổi sang bàn phím English: giữ phím cách rồi chọn English.','Bấm nút micro ở góc trên bên phải bàn phím rồi nói. Nói xong cứ im một chút, câu tự gửi đi.','Không thấy micro: cài bàn phím Gboard, vào phần cài đặt của nó, bật Nhập liệu bằng giọng nói.'],
 wi:['Bấm vào ô nói.','Đổi sang bàn phím English: nhấn phím Windows và phím cách.','Nhấn phím Windows và chữ H, thấy hình micro thì nói. Nói xong cứ im một chút, câu tự gửi đi.','Đang bật Unikey thì tắt đi để chữ không bị thêm dấu.'],
 ma:['Bấm vào ô nói.','Nhấn phím có hình micro trên hàng phím đầu, hoặc nhấn phím fn hai lần.','Thấy hình micro thì nói. Nói xong cứ im một chút, câu tự gửi đi.','Chưa được: vào Cài đặt hệ thống, Bàn phím, Đọc chính tả, bật lên và chọn tiếng Anh.']};
var MIC='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM6 11v1a6 6 0 0 0 12 0v-1M12 18v3M9 21h6"/></svg>',EAR='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11"/></svg>',BULB='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0c-.8.8-1 1.500-1 2.500H9c0-1-.2-1.700-1-2.500z"/></svg>',SEND='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg>';
var CSS='.i8s{--ip:var(--paper,#fffaf0);--it:var(--teal,#1f8f86);--iy:var(--sun,#ffc53d);--il:var(--line,#eadfca);position:fixed;z-index:6;left:50%;bottom:16px;width:min(760px,calc(100vw - 32px));transform:translateX(-50%);background:var(--ip);color:#2b2440;border-radius:24px;box-shadow:0 6px 0 #2b244030,0 12px 34px #1a143033;padding:11px 13px 12px;box-sizing:border-box;text-align:left}.i8s[hidden]{display:none}.i8s *{box-sizing:border-box}.i8s .i{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2.300;stroke-linecap:round;stroke-linejoin:round;flex:none}'
+'.i8s .g{display:flex;align-items:center;gap:10px;margin:0 0 8px;min-height:40px}.i8s .g p{flex:1;min-width:0;margin:0;font-size:17px;line-height:1.28;font-weight:800;text-wrap:balance}.i8s .g p small{display:block;font-size:14px;font-weight:700;color:#5d5673}.i8s button{font:inherit;border:0;cursor:pointer;touch-action:manipulation}.i8s .hb{display:flex;align-items:center;gap:5px;min-height:40px;padding:4px 13px 4px 10px;border-radius:14px;background:#fff4cf;color:#2b2440;font-size:15px;font-weight:800;box-shadow:inset 0 0 0 2px #f3d98a;white-space:nowrap}.i8s .hb.hot{animation:i8hb 1.200s infinite}@keyframes i8hb{50%{transform:scale(1.06)}}'
+'.i8s .ht{display:flex;align-items:center;gap:9px;background:#fff4cf;border-radius:15px;padding:8px 9px 8px 13px;margin:0 0 9px;font-size:19px;font-weight:800;line-height:1.28}.i8s .ht[hidden]{display:none}.i8s .ht span{flex:1;min-width:0}.i8s .ht small{display:block;font-size:14px;font-weight:600;color:#5d5673}.i8s .ht em{display:inline-block;font-style:normal;background:#fff;border-radius:10px;padding:2px 10px;margin:2px 5px 2px 0;box-shadow:inset 0 0 0 2px #f3d98a}.i8s .ht button{display:grid;place-items:center;width:42px;height:42px;border-radius:50%;background:var(--it);color:#fff;flex:none}'
+'.i8s .f{display:flex;align-items:stretch;gap:9px}.i8s .mic{position:relative;width:58px;min-height:58px;border-radius:50%;background:#f0554b;color:#fff;display:grid;place-items:center;flex:none;box-shadow:0 4px 0 #b9342c}.i8s .mic .i{width:29px;height:29px}.i8s.fcs .mic{background:#16a085;box-shadow:0 4px 0 #0c6e5b}.i8s.fcs .mic:after{content:"";position:absolute;inset:-6px;border-radius:50%;border:3px solid #16a08599;animation:i8mc 1.500s ease-out infinite}@keyframes i8mc{from{transform:scale(.86);opacity:1}to{transform:scale(1.180);opacity:0}}.i8s.mute .mic{background:#a9a2b8;box-shadow:0 4px 0 #827b94}.i8s.mute .mic:after{display:none}'
+'.i8s .bx{position:relative;flex:1;min-width:0;background:#fff;border-radius:18px;box-shadow:inset 0 0 0 3px var(--il)}.i8s.fcs .bx{box-shadow:inset 0 0 0 3px #16a085}.i8s textarea{-webkit-user-select:text;user-select:text;display:block;width:100%;height:100%;min-height:58px;max-height:58px;resize:none;border:0;outline:0;background:none;color:#2b2440;font:700 19px/1.260 "Baloo 2",system-ui,sans-serif;padding:16px 15px 8px;border-radius:18px;-webkit-appearance:none;appearance:none}.i8s textarea.two{padding-top:6px}.i8s textarea::placeholder{color:#746d88;font-weight:700;opacity:1}.i8s.ov textarea{color:transparent;caret-color:transparent}.i8s.ov textarea::placeholder{color:transparent}.i8s.ov textarea::selection{background:transparent}.i8s .tx{position:absolute;inset:0;display:none;align-items:center;padding:4px 15px;font:700 19px/1.260 "Baloo 2",system-ui,sans-serif;pointer-events:none;overflow:hidden}.i8s.ov .tx{display:flex}.i8s .tx.e{color:#746d88}.i8s .tx.m{color:#0c6e5b}'
+'.i8s .sd{width:54px;border-radius:18px;background:var(--iy);color:#2b2440;display:grid;place-items:center;flex:none}.i8s .sd:disabled{opacity:.450}.i8s .st{display:flex;align-items:center;gap:8px;margin:7px 3px 0;min-height:24px;font-size:14px;line-height:1.25;font-weight:700;color:#5d5673}.i8s .st span{flex:1;min-width:0}.i8s .st b{color:#2b2440}.i8s .st.good{color:#0c6e5b}.i8s .st.bad{color:#a12c1b}.i8s .st button{background:none;color:var(--it);font-weight:800;padding:4px 6px;min-height:32px;white-space:nowrap;text-decoration:underline;text-underline-offset:3px}.i8s .st i{font-style:normal;color:#d99200;letter-spacing:1px;font-size:16px}.i8s .st i u{text-decoration:none;color:#d9d0bf}'
+'.i8h{position:fixed;inset:0;z-index:9;background:#1a143088;display:grid;place-items:center;padding:14px}.i8h>div{background:var(--paper,#fffaf0);color:#2b2440;border-radius:26px;width:min(520px,100%);max-height:calc(100vh - 28px);overflow:auto;padding:18px 20px 18px;text-align:left}.i8h h3{margin:0 0 4px;font-size:23px;line-height:1.2}.i8h p{margin:0 0 10px;font-size:16px;font-weight:600;color:#5d5673;line-height:1.35}.i8h .dv{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 12px}.i8h .dv button{font:800 15px "Baloo 2",system-ui,sans-serif;border:0;border-radius:12px;padding:7px 12px;background:#efe6d2;color:#2b2440;cursor:pointer}.i8h .dv .sel{background:var(--teal,#1f8f86);color:#fff}.i8h ol{list-style:none;margin:0 0 14px;padding:0;display:grid;gap:9px}.i8h li{display:flex;gap:11px;align-items:flex-start;font-size:17px;font-weight:700;line-height:1.35}.i8h li i{font-style:normal;flex:none;width:30px;height:30px;border-radius:50%;background:#f0554b;color:#fff;display:grid;place-items:center;font-size:16px}.i8h li.q{color:#5d5673;font-size:15px;font-weight:600}.i8h li.q i{background:#d9d0bf;color:#2b2440}.i8h .ok{width:100%;font:800 19px "Baloo 2",system-ui,sans-serif;border:0;border-radius:18px;padding:12px;background:var(--sun,#ffc53d);color:#2b2440;cursor:pointer}'
/* điện thoại: ô nói nằm nửa trên màn hình để bàn phím không che */
+'.i8s .lo{display:none}@media(max-width:700px){.i8s .lo{position:absolute;left:6px;right:6px;top:calc(100% + 14px);display:grid;gap:8px;transition:opacity .2s}.i8s.fcs .lo,.i8s.mute .lo{opacity:0;pointer-events:none}.i8s .lo div{display:flex;align-items:center;gap:11px;background:#fffaf0e8;border-radius:16px;padding:8px 12px;font-size:16px;font-weight:700;line-height:1.3}.i8s .lo i{font-style:normal;flex:none;width:30px;height:30px;border-radius:50%;background:#f0554b;color:#fff;display:grid;place-items:center;font-size:16px;font-weight:800}.i8s .lo .i{width:18px;height:18px}.i8s{bottom:auto;top:var(--i8t,41vh);width:calc(100vw - 14px);border-radius:20px;padding:8px 9px 8px}.i8s .g{margin-bottom:6px;min-height:36px;gap:7px}.i8s .g p{font-size:16px;padding-left:4px}.i8s .hb{min-height:36px;padding:3px 10px 3px 7px;font-size:14px}.i8s .ht{font-size:17px;padding:6px 7px 6px 11px;margin-bottom:7px}.i8s .mic{width:52px;min-height:52px}.i8s textarea{min-height:52px;max-height:52px;font-size:18px;padding:13px 12px 6px}.i8s textarea.two{padding-top:4px}.i8s .tx{font-size:18px;padding:3px 12px}.i8s .sd{width:46px;border-radius:15px}.i8s .st{margin-top:5px}}@media(max-height:480px){.i8s{top:auto;bottom:6px;padding:6px 9px}.i8s .g{margin-bottom:4px;min-height:32px}.i8s .st{display:none}}@media(prefers-reduced-motion:reduce){.i8s .hb.hot,.i8s.fcs .mic:after{animation:none}}';
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function keep(b){/* bấm nút trong lúc nói không được làm bàn phím tắt */b.type='button';b.tabIndex=-1;b.addEventListener('pointerdown',function(e){e.preventDefault()});b.addEventListener('mousedown',function(e){e.preventDefault()});return b}
function star(n){var i=el('i','','★'.repeat(n));if(n<3)i.append(el('u','','★'.repeat(3-n)));i.setAttribute('aria-label',n+' trên 3 sao');return i}
function how(root,done){var d=DEV,o=el('div','i8h'),b=el('div');o.setAttribute('role','dialog');o.setAttribute('aria-label','Cách nói bằng micro');o.append(b);function dr(){b.replaceChildren(el('h3','','Nói bằng micro của bàn phím'),el('p','','Em nói tiếng Anh, chữ tự hiện ra trong ô. Khách nghe đúng câu đó.'));var v=el('div','dv');Object.keys(HOW).forEach(function(k){var e=el('button',k===d?'sel':'',DN[k]);e.type='button';e.onclick=function(){d=k;dr()};v.append(e)});b.append(v);var l=el('ol');HOW[d].forEach(function(t,i){var li=el('li',i===3?'q':'');li.append(el('i','',i===3?'?':String(i+1)),el('span','',t));l.append(li)});b.append(l);var k=el('button','ok','Em hiểu rồi');k.type='button';k.onclick=function(){o.remove();if(done)done()};b.append(k)}dr();o.addEventListener('keydown',function(e){e.stopPropagation()});root.append(o);return o}
function bar(root,O){
  if(!root.querySelector('style[data-i8s]')){var s=el('style');s.dataset.i8s='1';s.textContent=CSS;root.append(s)}
  var B=el('section','i8s'),g=el('div','g'),go=el('p'),hb=keep(el('button','hb')),ht=el('div','ht'),f=el('div','f'),mic=el('button','mic'),bx=el('div','bx'),tx=el('div','tx e'),ta=el('textarea'),sd=keep(el('button','sd')),st=el('div','st');
  B.setAttribute('aria-label','Ô nói');B.hidden=true;hb.innerHTML=BULB;hb.append(el('span','','Gợi ý'));mic.type='button';mic.innerHTML=MIC;mic.setAttribute('aria-label','Bấm để nói');sd.innerHTML=SEND;sd.setAttribute('aria-label','Gửi câu này');ta.rows=1;ta.lang='en';ta.autocomplete='off';ta.spellcheck=false;ta.setAttribute('autocapitalize','sentences');ta.setAttribute('enterkeyhint','send');ta.setAttribute('aria-label','Câu tiếng Anh em nói');ta.maxLength=4000;g.append(go,hb);bx.append(tx,ta);f.append(mic,bx,sd);var lo=el('div','lo');[['1','Bấm vào ô nói, bàn phím hiện lên'],[MIC,'Bấm nút micro trên bàn phím'],['3','Nói tiếng Anh, xong thì im một chút']].forEach(function(q){var d=el('div'),n=el('i');if(q[0].length>2)n.innerHTML=q[0];else n.textContent=q[0];d.append(n,el('span','',q[1]));lo.append(d)});B.append(g,ht,f,st,lo);root.append(B);
  var used=0,T=0,Q=0,bulk=0,tot=0,paste=false,last='',t0=0,mute=false,focus=false,lv=0,turn=null,nag=0,comp=false,said=0,mine='';
  var PH=DEV==='wi'?'Bấm vào đây, nhấn Windows + H rồi nói':DEV==='ma'?'Bấm vào đây, nhấn phím micro rồi nói':'Bấm vào đây rồi nói';
  function raws(){var v=ta.value.trim();return v?v.split(/\s+/):[]}
  function live(){var R=raws();if(used>R.length+2)used=0;return R.slice(used).join(' ')}
  function paint(){var t=live(),me=mute&&mine,ov=used>0||me;B.classList.toggle('ov',ov);if(ov){tx.textContent=me?mine:t||(mute?'…':'Em nói tiếp nhé');tx.className='tx'+(me?' m':t?'':' e')}ta.placeholder=mute?'Nghe đã nhé…':PH;ta.classList.toggle('two',!ov&&ta.scrollHeight>ta.clientHeight+6);sd.disabled=!t||mute}
  function status(t,c,x){st.className='st'+(c?' '+c:'');st.replaceChildren();if(x)st.append(x);var s=el('span');if(t&&t.nodeType)s.append(t);else s.textContent=t||'';st.append(s);return st}
  function tip(){status(DEV==='wi'?'Nhấn phím Windows và H để nói. Không có micro thì gõ câu rồi Enter.':DEV==='ma'?'Nhấn phím micro để nói. Không có micro thì gõ câu rồi Enter.':'Nói bằng micro của bàn phím. Không có micro thì gõ câu rồi bấm gửi.');var b=keep(el('button','','Cách bật micro'));b.onclick=function(){how(root)};st.append(b)}
  function zero(){bulk=tot=0;paste=false;t0=0}
  function clear(){clearTimeout(T);ta.value='';last='';used=0;zero();paint()}
  function eat(){/* câu đã dùng xong thì bỏ qua, không xoá chữ trong ô để không ngắt micro của bàn phím */used=raws().length;zero();if(used>140)clear();paint()}
  function send(){clearTimeout(T);T=0;var t=live();if(!t||mute||!turn)return;var m=!paste&&tot>0&&bulk/tot>=.6;said++;mine=t;eat();if(!m&&!comp)clear();O.onSay(t,{mic:m,hint:lv})}
  function arm(){clearTimeout(T);var t=live();if(!t||mute)return;var m=!paste&&tot>0&&bulk/tot>=.6;if(!m)return;/* gõ tay thì chờ bấm gửi */var w=t.split(/\s+/).length;T=setTimeout(send,O.enough&&O.enough(t)?900:w<3?1900:1600)}
  ta.addEventListener('input',function(e){var v=ta.value,d=v.length-last.length,i=0,n=Math.min(v.length,last.length);while(i<n&&v[i]===last[i])i++;var add=v.slice(i).trim().length;if(!t0)t0=performance.now();if(/Paste|Drop/.test(e.inputType||''))paste=true;if(d>0||add>0){var k=Math.max(d,0);if(/Dictation/i.test(e.inputType||'')||k>=3||k<=0&&add>=4){bulk+=Math.max(k,1);tot+=Math.max(k,1)}else tot+=k}last=v;clearTimeout(nag);hb.classList.remove('hot');
    if(mute){Q=1;paint();return}paint();arm();if(!T)status(live()?'Bấm gửi hoặc Enter khi xong câu.':'')});
  ta.addEventListener('compositionstart',function(){comp=true});ta.addEventListener('compositionend',function(){comp=false});
  ta.addEventListener('keydown',function(e){e.stopPropagation();if(e.key==='Enter'&&!e.isComposing){e.preventDefault();send()}if(e.key==='Escape')ta.blur()});ta.addEventListener('keyup',function(e){e.stopPropagation()});
  ta.addEventListener('focus',function(){focus=true;B.classList.add('fcs');if(O.onFocus)O.onFocus(true)});ta.addEventListener('blur',function(){focus=false;B.classList.remove('fcs');if(live()&&!mute&&T){send()}else if(!live())clear();if(O.onFocus)O.onFocus(false)});
  mic.addEventListener('pointerdown',function(e){e.preventDefault()});mic.onclick=function(){if(focus&&!said&&!live())how(root,function(){ta.focus()});else ta.focus()};sd.onclick=function(){send()};
  function hint(k){lv=k==null?Math.min(3,lv+1):k;if(!turn||!lv){ht.hidden=true;return}var q=turn;ht.hidden=false;ht.replaceChildren();var s=el('span');if(lv===1){q.key.forEach(function(t){s.append(el('em','',t))})}else if(lv===2)s.append(blanks(q.en,q.key),el('small','',q.vi));else s.append(q.en,el('small','',q.vi));ht.append(s);if(lv===3&&O.model){var b=keep(el('button'));b.innerHTML=EAR;b.setAttribute('aria-label','Nghe câu mẫu');b.onclick=function(){O.model(q)};ht.append(b);O.model(q)}hb.lastChild.textContent=lv>=3?'Ẩn':lv?'Thêm':'Gợi ý';if(O.onHint)O.onHint(lv)}
  hb.onclick=function(){hb.classList.remove('hot');if(lv>=3){hint(0);hb.lastChild.textContent='Gợi ý'}else hint()};
  tip();paint();
  return{el:B,ta:ta,
    /* mở một lượt nói: q = {go: việc cần nói, sub, key, en, vi} */
    turn:function(q,o){o=o||{};turn=q;B.hidden=false;go.replaceChildren(document.createTextNode(q.go));if(q.sub)go.append(el('small','',q.sub));if(!o.keep){lv=0;ht.hidden=true;hb.lastChild.textContent='Gợi ý'}hb.hidden=!q.en;clearTimeout(nag);nag=setTimeout(function(){if(turn===q&&!live()&&!mute&&!lv)hb.classList.add('hot')},9000);paint()},
    mute:function(v){if(mute===v)return;mute=v;if(!v)mine='';B.classList.toggle('mute',v);if(v)clearTimeout(T);else{/* chữ lọt vào lúc khách đang nói là tiếng loa, bỏ đi */if(Q)eat();Q=0}paint()},
    status:status,tip:tip,star:star,hint:hint,focus:function(){ta.focus({preventScroll:true})},blur:function(){ta.blur()},clear:clear,get level(){return lv},get focused(){return focus},get live(){return live()},send:send,
    show:function(v){B.hidden=!v;if(!v){clearTimeout(T);clearTimeout(nag);ta.blur();clear()}},how:function(f){return how(root,f)},
    /* cho máy thử: nói một câu như bằng micro */say:function(t,typed){if(mute||!turn)return false;mine=t;O.onSay(t,{mic:!typed,hint:lv});return true},
    remove:function(){clearTimeout(T);clearTimeout(nag);B.remove()}}}
window.I8_SPEAK={norm:norm,words:words,hit:hit,judge:judge,sub:sub,sim:sim,blanks:blanks,bar:bar,how:how,star:star,foods:foods,IN:IN,FIX:FIX,num:num,DEV:DEV};
})();
