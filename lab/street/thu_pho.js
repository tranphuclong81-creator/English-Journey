// Thử cách nói của học sinh ở Phố nói chuyện: node lab/street/thu_pho.js
const fs=require('fs'),vm=require('vm'),R=__dirname+'/../../js/';const w={navigator:{userAgent:'Android',maxTouchPoints:1},matchMedia:()=>({matches:false}),addEventListener(){}};w.window=w;const c=vm.createContext(w);
for(const f of['speak.js','talk-data.js'])vm.runInContext(fs.readFileSync(R+f,'utf8'),c);const S=w.I8_SPEAK,D=w.I8_TALK;let bad=0,n=0;
const J=(q,t)=>S.judge(t,{need:q.need,say:[[q.a,q.av]],soft:q.soft,half:(q.half||[]).map(h=>({p:h.p})),no:(q.no||[]).map(z=>({p:z.p}))},{w:[]});
for(const d of D)d.t.forEach((q,i)=>{let r=J(q,q.a);n++;if(!r.ok||r.no>=0||r.star<3){bad++;console.log('MẪU HỎNG',d.id,i,q.a,JSON.stringify([r.ok,r.no,r.half,r.star,r.got]))}
  for(const k of['b','c']){r=J(q,q[k][0]);n++;const g=r.no>=0?q.no[r.no].k||'x':r.ok?'nhận':r.half>=0?'nửa':'chưa hiểu';if(g!==k){bad++;console.log('CÂU',k,d.id,i,JSON.stringify(q[k][0]),'ra',g)}}});
console.log('câu có sẵn',n,'lệch',bad);bad=0;n=0;
const T=[
['cafe',0,['can i have a coffee please','i would like an iced coffee','one iced coffee please','could i get a latte please'],['yes'],['give me a coffee','i want coffee']],
['cafe',1,['medium please','a small one','large','i want a big one','the small one please'],[],['i am small']],
['cafe',2,['no sugar please','milk please','both please','a little sugar','nothing thank you','black coffee please'],[],['i am good']],
['cafe',3,['to take away','take away please','for here','i will drink here','i want to take it home'],[],['my house is near']],
['cafe',4,['cash please','by card','i pay by card','here is the money'],[],['too expensive']],
['lost',0,['yes i do are you lost','yes i live here can i help you','yes','i live near here'],[],['no','what do you want']],
['lost',1,['go straight and turn left at the bank','go straight then left','you go straight ahead and turn left'],['go straight','turn left at the bank'],['go straight and turn right','i like trains']],
['lost',2,['ten minutes','about ten minutes on foot','it takes ten minutes to walk','10 minutes'],['some minutes','not long'],['twenty minutes','three kilos']],
['lost',3,['no just walk fast','no you have enough time','you do not need to run','no worry','yes you should run'],[],['i run every day']],
['lost',4,['you are welcome','no problem have a safe trip','have a good day','bye have a nice trip'],[],['thank you too']],
['shop',0,['i am looking for a birthday present for my sister','i want to buy a gift for my sister','a present for my sister'],['a birthday present','something for my sister'],[]],
['shop',1,['she likes bright colours','she loves yellow','my sister likes soft clothes','comfy clothes','she like music'],[],['she looks like me']],
['shop',2,['do you have it in small','it is nice do you have a smaller size','can i see a small one','what size is it'],['it is beautiful','i like it'],[]],
['shop',3,['i will take it','ok i will buy it','great i take it','i want it'],[],['how old is it']],
['shop',4,['yes please','yes thank you','yes that would be great','please wrap it','no thank you'],[],['i do not like rap music']],
['bus',0,['yes you need number nine','yes take the number nine bus','yes it is you need bus number 9'],['yes','yes it is','number nine'],['please sit down doctor']],
['bus',1,['every ten minutes','it comes every ten minutes','in ten minutes','10 minutes'],['every few minutes','soon'],['every twenty minutes','it comes from the city']],
['bus',2,['wow that is amazing','congratulations','that is a long time','how is she','is your wife ok'],[],['you are very old']],
['bus',3,['oh no i am sorry','i hope she gets better soon','get well soon','that is terrible','i hope she will be fine'],[],['good dancing is fun','it is great','my phone is broken']],
['bus',4,['let me help you','can i carry your bag','i can help you with your bag','give me your bag'],['goodbye','be careful'],['hurry up','quick']],
['friend',0,['nice to see you again','it is so good to see you','hi sam long time no see','i missed you','i am so happy'],[],['hello mr sam']],
['friend',1,['i am fine and you','good how about you','i am very busy','pretty good just busy with school'],[],['i am from vietnam']],
['friend',2,['wow congratulations','that is great do you like it','do you love it','how is it','cool'],[],['i am allergic to cats']],
['friend',3,['yes i am do you want to drink coffee','yes let us go to the cinema','yes we can go out for lunch','sure do you want to play football'],['yes','yes i am free'],['no i am busy','sorry i am not free']],
['friend',4,['ok see you','sounds good see you on saturday','great','perfect see you then','yes'],[],['i agree','see you yesterday']],
['hotel',0,['i have a booking','i booked a room for tonight','i would like a room','i want to check in','i have a reservation'],[],['i want to sleep here','i have a book']],
['hotel',1,['nguyen','it is under nguyen','my name is linh','tran van a'],[],['under the table']],
['hotel',2,['here you are','here it is','sure','yes here is my passport','of course'],[],['why']],
['hotel',3,['what is the wifi password','can i have the wifi password please','is there wifi','do you have wifi','what is the wi-fi password'],['thank you','ok great'],['wifi password now','breakfast at midnight']],
['hotel',4,['no thank you','no that is all','that is all thank you','no i am fine','nothing thanks'],[],['no finish','sleep well']],
['phone',0,['i dropped my phone','the screen is broken','my phone does not work','my phone fell and the screen broke','the screen is cracked'],['my phone has a problem','can you fix my phone'],['my phone is dead','my brother']],
['phone',1,['it fell out of my pocket','i dropped it on the floor','it fell when i was running','my cat dropped it','i dropped it on the stairs'],[],['in my phone']],
['phone',2,['ok how long does it take','how long will it take','when will it be ready','how many hours','how much time'],['ok','yes please','that is expensive'],['how big is it']],
['phone',3,['yes can i wait here','yes i will wait','can i stay here','i can wait'],['yes i do','yes i need it today'],['i need a pen','i watch you']],
['phone',4,['yes please','yes thank you','no thank you','that is very kind of you','thanks'],[],['ok ok']],
['dog',0,['yes i am','yes i moved here last week','yes i am new here','i live next door'],[],['no i am a student']],
['dog',1,['he is so cute','hello peanut','can i pet him','can i touch the dog','what a lovely dog','i love dogs'],[],['i do not like dogs','i am scared','is he tasty']],
['dog',2,['sorry was it too loud','i am so sorry','oh sorry it was my music','was it noisy'],['yes it was','yes my music'],['yes it is good music','no it was not me']],
['dog',3,['ok i will turn it down','i understand i will be quiet','sorry i will turn off the music','i will play music softly after nine ok'],[],['you are old','you sleep too early']],
['dog',4,['yes i would love to what time','what time should i come','i would love to when','great what time'],['yes i would love to','thank you that is nice'],['no i am busy','no thank you']]];
for(const[id,i,ok,half,no]of T){const q=D.find(d=>d.id===id).t[i];for(const[a,k]of[[ok,'1'],[half,'0'],[no,'n']])for(const t of a){n++;const r=J(q,t),g=r.no>=0?'n':r.ok?'1':'0';if(g!==k){bad++;console.log('LỆCH',id,i,JSON.stringify(t),'mong',k,'ra',g,r.no>=0?q.no[r.no].p:'half '+r.half)}}}
console.log('câu thử',n,'lệch',bad);
