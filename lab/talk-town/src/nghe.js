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
/* lỗi hay gặp khi nói tự do (trả lời câu hỏi mở) */
var FIX2=[
 [/\bi (am )?very (much )?(like|love|enjoy|want)\b/,'I really like…','Người ta không nói “I very like”. Nói: I really like…, hoặc I like … very much.'],
 [/\bi (like|love|enjoy|hate) (eat|drink|cook|go|play|watch|read|listen|make|buy|try|have)\b/,'I like eating…','Sau like thì động từ thêm -ing: I like eating noodles.'],
 [/(^|\b(and|but|because|so|then) )(he|she|it|my (mum|mom|mother|dad|father|sister|brother|friend|grandma|grandmother|grandpa)) (like|love|eat|drink|cook|go|want|make|buy|play|live|work|come|taste|help|sell)\b/,'She likes… He cooks…','He, she, it, my mum… thì động từ thêm “s”: My mum cooks…'],
 [/\bi am (like|love|eat|drink|cook|go|want|have|agree|think|live)\b/,'I like… I eat…','Không cần “am” trước động từ: I like…, I agree.'],
 [/\bmore (better|cheaper|bigger|smaller|easier|healthier|hotter|tastier|faster)\b/,'better, cheaper…','Bỏ “more”: chỉ cần better, cheaper, healthier.'],
 [/\b(yesterday|last (night|week|sunday|weekend)) i (eat|drink|cook|go|have|make|buy|watch)\b|\bi (eat|drink|cook|go|have|make|buy) .*\b(yesterday|last (night|week|weekend))\b/,'Yesterday I ate… I went…','Kể chuyện hôm qua thì dùng quá khứ: I ate, I went, I had.'],
 [/\b(in|at) my (house|family|city|school|country) have\b|\bthere (is|are) have\b|\bhave (a |an |many |some )?\w+ in my (house|family|city|school)\b/,'There is… There are…','Nói “ở đâu có gì” thì dùng There is, There are: There are many shops near my house.'],
 [/\b(it|they|the food|the soup|the chicken|noodles) (very|so) \w+/,'It is very…','Thiếu “is/are”: It is very delicious.'],
 [/\bi (usually|often|always|sometimes|never) (eating|drinking|cooking|going|having|making)\b/,'I usually eat…','Sau usually, often, always dùng động từ thường: I usually eat…'],
 [/\bin (the )?(morning|evening) i am\b(?! (happy|hungry|tired|busy|at|in|late|not))/,'In the morning, I…','Không cần “am”: In the morning, I eat bread.'],
 [/\bbecause (delicious|good|healthy|cheap|nice|easy|sweet)\b/,'because it is delicious','Thiếu “it is”: because it is delicious.'],
 [/\bfor example like\b|\bsuch as like\b/,'for example, …','Chọn một: for example, hoặc such as.']
];
var FOODK=['soup','rice','noodles','salad','burger','pizza','fish','cake'];
function foods(W){return FOODK.filter(function(k){return alt1(W,'@'+k)})}
function sub(t,e){return e?String(t).replace(/\{(\w)\}/g,function(_,k){return e[k]==null?'':e[k]}):t}
function sim(a,b){var A=words(a),B=words(b),n=0,C=B.slice();A.forEach(function(w){var i=C.findIndex(function(x){return eq(w,x)});if(i>=0){n++;C.splice(i,1)}});return A.length+B.length?2*n/(A.length+B.length):0}
export{norm,words,hit,sim,FIX,FIX2,num};
