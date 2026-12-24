// Thử bộ hiểu ý của khung nói với nhiều kiểu nói của học sinh.  node lab/cafe/thu.js
global.navigator={userAgent:'x',maxTouchPoints:0};global.window={};const R=__dirname+'/../../js/';require(R+'speak.js');require(R+'cafe-talk.js');
const S=window.I8_SPEAK,C=window.C3D_CAFET,G={};C.G.forEach(g=>{G[g.id]={};g.beats.forEach(b=>G[g.id][b.k]=b)});
// [khách, lượt, câu, mong đợi]: ok đủ ý · h0,h1… mới một phần · n0… câu sai có lời đáp riêng · x chưa hiểu
const L=`
tom hi|hello|ok
tom hi|Hi welcome to restaurant|ok
tom hi|good evening sir|ok
tom hi|How can I help you|x
tom hi|Xin chào|x
tom many|how many person|ok
tom many|how many people do you have|ok
tom many|a table for one|ok
tom many|are you alone|ok
tom many|What is your name|x
tom seat|follow me|ok
tom seat|come with me please|ok
tom seat|please sit here|ok
tom seat|let me show you your table|ok
tom seat|your table is over there|ok
tom menu|this is menu|ok
tom menu|take a look at the menu please|ok
tom drink|do you want to drink something|ok
tom drink|what you want to drink|ok
tom drink|would you like some drinks|ok
tom drink|what do you want to eat|x
tom give1|here is your coffee|ok
tom give1|this is your ice coffee|ok
tom order|what do you want to eat|ok
tom order|what would you like|ok
tom order|can I help you order|ok
tom order|are you ready|ok
tom order|do you want to order now|ok
tom order|would you like something to drink|x
tom spicy|no it's not|ok
tom spicy|not spicy|ok
tom spicy|yes it is|n0
tom spicy|it is very spicy|n0
tom else|do you want anything else|ok
tom else|is that all|ok
tom else|something else|ok
tom kit|one chicken soup|h0
tom kit|table one|h1
tom kit|a chicken soap for table 1|ok
tom kit|table number one wants a chicken soup|ok
tom pick|okay thank you|ok
tom serve|here is your soup|ok
tom serve|enjoy your meal|ok
tom spoon|sorry|h0
tom spoon|I'm sorry I will bring you a spoon|ok
tom spoon|wait a minute|ok
tom spoon|sorry I will take a spoon for you|ok
tom spoon|one moment please|ok
tom ok|is it good|ok
tom ok|do you like it|ok
tom ok|how's the soup|ok
tom ok|is everything alright|ok
tom ok|here is your spoon|x
tom bill|eight dollars|ok
tom bill|it is 8 dollars|ok
tom bill|$8|ok
tom bill|ten dollars|n0
tom bill|yes of course|h0
tom bill|is that right|x
tom change|here is two dollars|ok
tom change|this is your change|ok
tom bye|bye bye|ok
tom bye|have a good night|ok
tom bye|see you later|ok
lily hi|yes we have|ok
lily hi|yes please come in|ok
lily hi|hello|h0
lily hi|no we don't|n0
lily hi|no problem|ok
lily win|sure|ok
lily win|sorry no|n0
lily win|yes you can|ok
lily drink|here is the menu|h0
lily order|what would you like to have|ok
lily rep|a salad and a burger|h0
lily rep|one salad no cucumber|h1
lily rep|one burger and one salad without cucumber|ok
lily kit|salad and burger|h0
lily kit|a salad without cucumber and a burger for table 3|ok
lily cuc|I'm so sorry|h0
lily cuc|sorry I will change another salad for you|ok
lily cuc|let me get you a new one|ok
lily kit2|there is cucumber in the salad|ok
lily kit2|I need a new salad|ok
lily dess|do you want some dessert|ok
lily bill|17 dollars|ok
lily bill|seventy dollars|n0
lily bill|sixteen dollars|n1
lily card|yes you can|ok
green book|yes mister green|h0
green book|yes sir your table is here|ok
green dish|we have fried rice and pizza|ok
green dish|we have chicken soup|h0
green rec|you should try the beef noodles|ok
green rec|I think the pizza is delicious|ok
green give1|here is your water|ok
green cold|I will close the window|ok
green cold|sorry sir|h0
green cold|yes it is|h0
green taxi|yes of course|h0
green taxi|okay five minutes|ok
green taxi|sure I will call a taxi for you|h0
kate seat|yes follow me|ok
kate egg|fried rice and cake|ok
kate egg|the fried rice has eggs|h0
kate noegg|no egg|ok
kate noegg|it doesn't have eggs|ok
kate noegg|yes it has|n0
kate kit|beef noodles for table four|h0
kate kit|beef noodles no eggs please|ok
kate wrong|oh sorry let me change it|ok
kate wrong|I'm sorry|h0
kate kit2|she wants noodles|ok
kate kit2|this is wrong|ok
kate cash|do you have cash|ok
kate cash|can you pay by cash|ok
kate cash|do you have another card|ok
kate cash|no problem|h0
jack hi|hello sir|h0
jack hi|please sit down|ok
jack long|15 minutes|ok
jack long|fifty minutes|n0
jack long|ten minutes|n1
jack fast|burger is faster|ok
jack late|sorry sir|h0
jack late|it's coming|ok
jack late|sorry just a minute|ok
jack bag|yes you can|ok
jack bill|10 dollars|ok
jack change|here is ten dollars|ok
jack bye|good luck|ok
emma bday|happy birthday to you|ok
emma old|how old are you|ok
emma rep|one pizza one soup and one bubble tea|ok
emma rep|one pizza and one soup|h0
emma spill|it's ok|ok
emma spill|no problem I will clean it|ok
emma spill|don't worry|ok
emma new|do you want another one|ok
emma new|do you want a new drink|ok
emma photo|sure one two three|ok
emma photo|say cheese|ok
emma bill|20 dollars please|ok
sam hi|yes a little|ok
sam hi|no I can't|n0
sam from|where do you come from|ok
sam from|welcome to vietnam|h0
sam rec|vietnamese people like noodles|ok
sam rec|we like fried rice|h0
sam ing|it has beef and onion|ok
sam wifi|the password is hello2026|ok
sam wifi|two zero two six|h0
sam how|you can use chopsticks|ok
sam wc|it's next to the door|ok
sam wc|over there|ok
sam lost|what color is it|ok
sam lost|don't worry|h0
sam lost|let me help you|ok
sam found|is it your phone|ok
sam way|go straight then turn left|ok
sam way|turn right|n0
lucy noise|yes of course|ok
lucy noise|no you can't|n0
lucy noise|sure you can sit over there|ok
lucy fresh|yes it is very fresh|ok
lucy ice|I will bring you some ice|ok
lucy fly|I'm so sorry madam|h0
lucy fly|I will change a new soup for you|ok
lucy kit2|there is a fly in her soup|ok
lucy work|I have worked here for one year|ok
lucy work|since last summer|ok
lucy like|because I can talk with many people|ok
lucy star|thank you very much|ok
`.trim().split('\n').map(l=>l.split('|'));
let bad=0;for(const[a,t,w]of L){const[g,k]=a.split(' '),b=G[g]&&G[g][k];if(!b){console.log('không có lượt',a);bad++;continue}const r=S.judge(t,b,{e:null}),v=r.no>=0?'n'+r.no:r.ok?'ok':r.half>=0?'h'+r.half:'x';if(v!==w){bad++;console.log(a.padEnd(11),'“'+t+'”','ra',v,'mong',w,JSON.stringify(r.got))}}
console.log('câu thử',L.length,'lệch',bad);
