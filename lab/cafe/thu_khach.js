// Thử cách nói của học sinh ở vai khách: node lab/cafe/thu_khach.js. 1 = phải nhận, 0 = chưa đủ (được hỏi thêm hoặc nhắc), n = bị báo sai
const fs=require('fs'),vm=require('vm'),R=__dirname+'/../../js/';const w={navigator:{userAgent:'Android',maxTouchPoints:1},matchMedia:()=>({matches:false}),addEventListener(){}};w.window=w;const c=vm.createContext(w);
for(const f of['speak.js','guest-talk.js'])vm.runInContext(fs.readFileSync(R+f,'utf8'),c);const S=w.I8_SPEAK,V=w.C3D_GUESTT.V;let bad=0,n=0;
const L=(id,k)=>V.find(v=>v.id===id).beats.find(b=>b.k===k);
for(const v of V)for(const b of v.beats)for(const s of b.say){const r=S.judge(s[0],b,{w:[]});n++;if(!r.ok||r.no>=0||r.star<3){bad++;console.log('MẪU HỎNG',v.id,b.k,s[0],JSON.stringify([r.ok,r.no,r.half,r.star]))}}
console.log('câu mẫu',n,'hỏng',bad);bad=0;n=0;
const T=[
['kh_1','hi',['one person','just one','only one please','1','I am alone','a table for one','hello one person',"it's just me"],['hello','hi there'],['two people','we are three']],
['kh_1','menu',['menu please','can I have the menu','give me the menu please','show me menu','yes thank you can I see the menu'],['yes','thank you','it is very nice'],[]],
['kh_1','drink',['bubble tea please','I want water','I would like an iced coffee','can i have a coffee','one bubble tea','water','milk tea please'],['yes please','yes'],['no thank you']],
['kh_1','what',['what is in the fried rice','what is fried rice','does fried rice have egg','is there any meat in the fried rice','tell me about the fried rice','what is in it','what does fried rice have','how many ingredients'],['fried rice'],[]],
['kh_1','rec',['what do you recommend','what is the best dish','what is your favorite food','what is popular here','what should i eat','what is good here','which dish is the most delicious'],['hello'],[]],
['kh_1','order',['I want chicken soup','burger please','can i have beef noodles','i would like the grilled fish and a salad','one pizza please','fried rice','I will have the soup'],['i want coffee','I am hungry'],['cake please']],
['kh_1','all',["that's all",'no thank you','no thanks','that is enough','nothing else thank you',"no, that's everything"],['and a salad too','yes a burger'],[]],
['kh_1','eat',['thank you','thanks it looks great','wow it smells good','it looks so yummy thank you'],['ok'],[]],
['kh_1','nap',['excuse me can i have a napkin','can i have some tissues please','tissue please','i need some napkins'],['excuse me','sorry','can you help me'],[]],
['kh_1','how',['it is good','very delicious','i like it','it is too salty','not good','it is a little spicy','yes i like it'],['yes thank you'],[]],
['kh_1','bill',['bill please','can i have the bill','check please','i want to pay','can i pay now'],['excuse me'],[]],
['kh_1','pay',['cash','by card please','i will pay by cash','card please','can i use my card'],['yes'],[]],
['kh_1','bye',['thank you goodbye','bye bye','thank you very much','see you again','the food was delicious thank you'],['ok'],[]],
['kh_2','book',['yes a table for two at seven','yes i booked a table for two at 7 pm','two people at seven o clock','yes, for 2 people at 7'],['yes i have a booking','yes','a table for two','at seven'],[]],
['kh_2','sit',['by the window','near the window please','i want to sit next to the window','window please','can we sit near the window'],['over there','at a table'],[]],
['kh_2','share',["let's share a pizza",'how about pizza','we can share a pizza','pizza','do you want to share a pizza'],['soup','burger'],[]],
['kh_2','meat',['is there meat in the pizza','does the pizza have any meat','is it vegetarian','do you have meat in pizza','is there any meat'],['yes','yes i want a pizza'],[]],
['kh_2','order',['one pizza and two bubble teas','a pizza and two bubble tea please','can i have a pizza and 2 bubble teas'],['one pizza please','two bubble teas'],[]],
['kh_2','wrong',['this is wrong','we ordered a pizza','sorry i ordered pizza not burger','i did not order this',"this isn't my food",'it is not ours','excuse me this is the wrong dish'],['excuse me','sorry'],['thank you','ok great']],
['kh_2','okay',["that's ok",'no problem','it is ok thank you',"don't worry",'never mind thank you'],[],[]],
['kh_2','cold',['can you close the window','please close the window','could you close the window for me','close the window please','excuse me can you shut the window'],['excuse me','my friend is cold','the window is open'],[]],
['kh_2','wifi',['what is the wifi password','can i have the wifi password','wifi please','do you have wifi','what is the password','what is the wi-fi password'],['excuse me'],[]],
['kh_2','tell',['pizza 123','it is pizza one two three','the password is pizza 1 2 3','pizza one two three'],['pizza','one two three'],[]],
['kh_2','split',['separate please','together','we pay separately','i will pay for both','half and half','i pay for him','i want to pay all'],['yes'],[]],
['kh_2','plan',['i am going to school','i will play football with my friends','i am going to visit my grandparents','i stay at home','play games all day'],['nothing','i study'],[]],
['kh_2','bye',['thank you good night','goodbye','thank you see you again'],['ok'],[]],
['kh_3','hello',['hello i want to order food','hi i would like to order some food','can i order some food to take away','i want to buy some food please'],['hello','hi mia'],[]],
['kh_3','list',['one fried rice two burgers and one soup','i want fried rice, 2 burgers and chicken soup','can i have a fried rice two burgers and a chicken soup please'],['one fried rice','two burgers and one soup','fried rice and burger'],[]],
['kh_3','fix',['no two burgers','two burgers please','no it is two burgers','not one two burgers','sorry i want 2 burgers'],['no','that is wrong'],['yes that is right','yeah']],
['kh_3','name',['my name is Minh Anh','Linh','it is Nam','I am Huy'],[],[]],
['kh_3','spell',['L I N H','m i n h','it is n a m'],[],[]],
['kh_3','num',['555 0134','five five five zero one three four','it is 5550134','triple five zero one three four','555-0134'],['five five five','i do not know'],[]],
['kh_3','when',['when can i pick it up','when will it be ready','how long does it take','what time can i come','how many minutes'],['hello'],[]],
['kh_3','much',['how much is it','how much','how much does it cost','what is the price','how much money'],['ok'],[]],
['kh_3','pick',['i am here to pick up my order','i want to pick up my food','hello i have an order','i ordered some food','i come here to take my food'],['hello','hi'],[]],
['kh_3','chop',['can i have some chopsticks and napkins','chopsticks and napkins please','i need chopsticks and tissues'],['can i have some chopsticks','napkins please'],[]],
['kh_3','pay',['here you are','twenty five dollars','here is the money','here you go twenty-five dollars'],['ok'],[]],
['kh_3','bye',['thank you bye','have a nice day','thank you very much','goodbye mia'],['ok'],[]]];
for(const[id,k,ok,half,no]of T){const b=L(id,k);if(!b){console.log('thiếu',id,k);bad++;continue}for(const[arr,kind]of[[ok,'1'],[half,'0'],[no,'n']])for(const t of arr){n++;const r=S.judge(t,b,{w:[]}),g=r.no>=0?'n':r.ok?'1':'0';if(g!==kind){bad++;console.log('LỆCH',id,k,JSON.stringify(t),'mong',kind,'ra',g,'half',r.half)}}}
console.log('câu thử',n,'lệch',bad);
