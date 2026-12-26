/* Gộp 4 tệp nhỏ thành một (26/12/2026): speaking-cards, speaking-bank, speaking-session, speaking-submit. Mỗi phần bọc riêng: phần nào hỏng thì các phần sau vẫn chạy. */

/* ===== speaking-cards ===== */
try{
/* Kho đề Speaking Part 2 (cue card): [chủ đề, đề, [3 ý "You should say"], câu "and explain…"] */
window.SP_CARDS = [
['Người', 'Describe a person who has helped you a lot.', ['who this person is', 'how you know this person', 'what this person did to help you'], 'and explain why this help was important to you.'],
['Người', 'Describe a teacher who taught you something useful.', ['who the teacher was', 'what subject the teacher taught', 'what you learned from this teacher'], 'and explain why you still remember this teacher.'],
['Người', 'Describe a friend you have known for a long time.', ['who this friend is', 'how and when you met', 'what you often do together'], 'and explain why you are still friends.'],
['Người', 'Describe someone in your family you admire.', ['who this person is', 'what this person does', 'what this person is like'], 'and explain why you admire this person.'],
['Người', 'Describe a famous person you would like to meet.', ['who this person is', 'what this person is famous for', 'what you would like to talk about'], 'and explain why you would like to meet this person.'],
['Người', 'Describe a neighbour you get on well with.', ['who this neighbour is', 'how long you have known each other', 'what you usually talk about'], 'and explain why you get on well with this neighbour.'],
['Người', 'Describe a person who always makes you laugh.', ['who this person is', 'how you know this person', 'what this person does to make you laugh'], 'and explain how you feel when you are with this person.'],
['Người', 'Describe a young person you know who is successful.', ['who this person is', 'how you know this person', 'what this person has achieved'], 'and explain why you think this person is successful.'],
['Nơi chốn', 'Describe a place you went to that was very quiet.', ['where the place is', 'when you went there', 'what you did there'], 'and explain why you remember this place.'],
['Nơi chốn', 'Describe a city you would like to visit.', ['where the city is', 'how you know about it', 'what you would do there'], 'and explain why you want to visit this city.'],
['Nơi chốn', 'Describe a place in your town where you like to relax.', ['where it is', 'what it looks like', 'what you do there'], 'and explain why it helps you relax.'],
['Nơi chốn', 'Describe a beautiful place you visited on holiday.', ['where the place is', 'who you went with', 'what you saw and did'], 'and explain why you thought it was beautiful.'],
['Nơi chốn', 'Describe your favourite room in your home.', ['which room it is', 'what is in the room', 'what you do in this room'], 'and explain why it is your favourite room.'],
['Nơi chốn', 'Describe a place where you often go to read or study.', ['where it is', 'what it looks like', 'what you do there'], 'and explain why you choose this place.'],
['Nơi chốn', 'Describe a historical building you have visited.', ['where it is', 'what it looks like', 'what you learned about its history'], 'and explain how you felt about visiting it.'],
['Nơi chốn', 'Describe a market or shop you like going to.', ['where it is', 'what it sells', 'who you go with'], 'and explain why you like going there.'],
['Đồ vật', 'Describe an object that is important to you.', ['what the object is', 'how you got it', 'how you use it'], 'and explain why it is important to you.'],
['Đồ vật', 'Describe a gift you gave to someone.', ['what the gift was', 'who you gave it to', 'why you chose it'], 'and explain how the person reacted.'],
['Đồ vật', 'Describe something you bought that you were happy with.', ['what you bought', 'where you bought it', 'how much it cost'], 'and explain why you were happy with it.'],
['Đồ vật', 'Describe a piece of technology you use every day.', ['what it is', 'when you got it', 'how you use it'], 'and explain why it is useful to you.'],
['Đồ vật', 'Describe an old thing your family has kept for a long time.', ['what it is', 'how long your family has had it', 'where it is kept'], 'and explain why your family keeps it.'],
['Đồ vật', 'Describe a piece of clothing you like wearing.', ['what it looks like', 'when you got it', 'when you wear it'], 'and explain why you like wearing it.'],
['Đồ vật', 'Describe a book you have read more than once.', ['what the book is', 'what it is about', 'when you read it'], 'and explain why you read it again.'],
['Đồ vật', 'Describe a photo that is special to you.', ['when and where it was taken', 'who or what is in it', 'where you keep it'], 'and explain why it is special to you.'],
['Sự kiện', 'Describe a time when you felt nervous before an important event.', ['what the event was', 'when and where it happened', 'why you felt nervous'], 'and explain how you felt after the event.'],
['Sự kiện', 'Describe a celebration you enjoyed.', ['what the celebration was', 'who you celebrated with', 'what you did'], 'and explain why you enjoyed it.'],
['Sự kiện', 'Describe a time when you waited a long time for something.', ['what you waited for', 'where you waited', 'why you had to wait'], 'and explain how you felt about waiting.'],
['Sự kiện', 'Describe a time when you helped someone.', ['who you helped', 'how you helped', 'why this person needed help'], 'and explain how you felt afterwards.'],
['Sự kiện', 'Describe a wedding you attended.', ['whose wedding it was', 'where it was held', 'what happened at the wedding'], 'and explain what you liked or disliked about it.'],
['Sự kiện', 'Describe a time when you got lost.', ['where you were', 'who you were with', 'how you found your way'], 'and explain how you felt at that time.'],
['Sự kiện', 'Describe a time when you received good news.', ['what the news was', 'who told you', 'where you were'], 'and explain how you felt about it.'],
['Sự kiện', 'Describe a day when the weather was very bad.', ['when it happened', 'what the weather was like', 'what you did that day'], 'and explain how the weather affected you.'],
['Trải nghiệm', 'Describe a skill you learned that you are proud of.', ['what the skill is', 'how you learned it', 'who taught you'], 'and explain why you are proud of it.'],
['Trải nghiệm', 'Describe a time you tried something new.', ['what you tried', 'why you tried it', 'what happened'], 'and explain how you felt about it.'],
['Trải nghiệm', 'Describe a goal you hope to achieve in the future.', ['what the goal is', 'when you hope to achieve it', 'what you need to do to achieve it'], 'and explain why this goal is important to you.'],
['Trải nghiệm', 'Describe a decision you made that was difficult.', ['what the decision was', 'when you made it', 'how you made it'], 'and explain why it was difficult.'],
['Trải nghiệm', 'Describe a time when you made a mistake.', ['what the mistake was', 'when it happened', 'what you did about it'], 'and explain what you learned from it.'],
['Trải nghiệm', 'Describe a time when you were very busy.', ['when it was', 'what you had to do', 'who was with you'], 'and explain how you managed your time.'],
['Trải nghiệm', 'Describe a journey you remember well.', ['where you went', 'how you travelled', 'who you went with'], 'and explain why you remember this journey.'],
['Trải nghiệm', 'Describe an achievement you are proud of.', ['what you achieved', 'when you achieved it', 'what you did to achieve it'], 'and explain why you are proud of it.'],
['Phương tiện', 'Describe a TV programme you enjoy watching.', ['what the programme is', 'what it is about', 'who you watch it with'], 'and explain why you enjoy it.'],
['Phương tiện', 'Describe a film you watched recently.', ['what the film was', 'who you watched it with', 'what happened in it'], 'and explain whether you would recommend it.'],
['Phương tiện', 'Describe a song or piece of music you like.', ['what it is', 'when you first heard it', 'how often you listen to it'], 'and explain why you like it.'],
['Phương tiện', 'Describe a website or app you use often.', ['what it is', 'how you found it', 'what you use it for'], 'and explain why you use it so often.'],
['Phương tiện', 'Describe an interesting article or post you read online.', ['where you read it', 'what it was about', 'why you read it'], 'and explain why you found it interesting.'],
['Phương tiện', 'Describe a podcast or radio programme you have enjoyed.', ['what it is about', 'how you found it', 'when you listen to it'], 'and explain why you enjoy it.'],
['Hoạt động', 'Describe a sport or activity you enjoy doing.', ['what it is', 'where you do it', 'who you do it with'], 'and explain why you enjoy it.'],
['Hoạt động', 'Describe a time you spent time outdoors.', ['where you went', 'what you did', 'who you were with'], 'and explain why you enjoyed it.'],
['Hoạt động', 'Describe a hobby you would like to start.', ['what the hobby is', 'how you know about it', 'what you would need'], 'and explain why you would like to start it.'],
['Hoạt động', 'Describe a meal you enjoyed in a restaurant.', ['where the restaurant was', 'who you went with', 'what you ate'], 'and explain why you enjoyed the meal.'],
['Hoạt động', 'Describe something healthy you do regularly.', ['what you do', 'when you do it', 'how long you have done it'], 'and explain how it helps you.'],
['Hoạt động', 'Describe a time you cooked something for other people.', ['what you cooked', 'who you cooked for', 'how you prepared it'], 'and explain how the people felt about the food.'],
['Hoạt động', 'Describe a time you visited a friend or relative at their home.', ['who you visited', 'what you did there', 'what you ate or drank'], 'and explain how you felt about the visit.'],
['Xã hội', 'Describe a rule that is important in your school or workplace.', ['what the rule is', 'who made it', 'what happens if people break it'], 'and explain why the rule is important.'],
['Xã hội', 'Describe a time you worked in a team.', ['what the project was', 'who was in the team', 'what your role was'], 'and explain whether the team was successful.'],
['Xã hội', 'Describe a change that would improve your local area.', ['what the change is', 'who would make it', 'how long it would take'], 'and explain why it would improve your area.'],
['Xã hội', 'Describe an advertisement you remember.', ['where you saw it', 'what it was for', 'what it showed'], 'and explain why you remember it.'],
['Xã hội', 'Describe a person who is a good leader.', ['who this person is', 'how you know this person', 'what this person does as a leader'], 'and explain why you think this person is a good leader.'],
['Xã hội', 'Describe a time when you had to follow a piece of advice.', ['who gave the advice', 'what the advice was', 'what you did'], 'and explain whether it was good advice.'],
['Xã hội', 'Describe a time when you saw something that made you feel proud of your country.', ['what you saw', 'where you were', 'who you were with'], 'and explain why you felt proud.']
];
}catch(e){ setTimeout(function(){ throw e; }); }

/* ===== speaking-bank ===== */
try{
/* Kho đề Speaking cho buổi random của thầy: Part 1 (16 chủ đề), Part 2 (12 đề có Part 3 riêng + 60 cue card), Part 3 chung theo nhóm */
(function(){
  var P1 = [
 {id:"home",n:"Hometown",qs:["Where is your hometown?","What do you like most about your hometown?","Has your hometown changed much since you were a child?","Would you like to live there in the future? Why?","Is it a good place for young people to grow up?"]},
 {id:"study",n:"Work or study",qs:["Do you work or are you a student?","Why did you choose that job or subject?","What do you find most interesting about it?","Is there anything you dislike about it?","What would you like to do in the future?"]},
 {id:"home2",n:"Accommodation",qs:["Do you live in a house or an apartment?","Which room do you spend the most time in?","What would you change about your home if you could?","Do you prefer living with others or alone?","What kind of home would you like to have in the future?"]},
 {id:"food",n:"Food and cooking",qs:["What kind of food do you like to eat?","Do you cook at home? Why or why not?","Is there any food you disliked as a child but like now?","Do you prefer eating out or eating at home?","How often do you try new dishes?"]},
 {id:"hobby",n:"Free time",qs:["What do you usually do in your free time?","Do you prefer spending free time alone or with others?","Has your way of spending free time changed over the years?","Is there a hobby you would like to start?","Do you think people have enough free time today?"]},
 {id:"tech",n:"Technology",qs:["How often do you use your phone every day?","What do you mainly use it for?","Do you think people depend too much on technology?","What technology do you find most useful in your life?","Would you like to learn more about technology?"]},
 {id:"weather",n:"Weather",qs:["What is the weather like in your city?","Which season do you like best?","Does the weather change your mood?","What do you usually do on rainy days?","Do you check the weather forecast often?"]},
 {id:"music",n:"Music",qs:["Do you like listening to music?","What kind of music do you enjoy most?","Do you listen to music when you study or work?","Have your music tastes changed over time?","Do you play any musical instrument?"]},
 {id:"friends",n:"Friends",qs:["Do you have many friends?","How often do you meet them?","What do you usually do together?","Do you prefer a few close friends or lots of friends?","Is it easy for you to make new friends?"]},
 {id:"travel",n:"Travel",qs:["Do you like travelling?","Where did you go on your last trip?","Do you prefer travelling alone or with other people?","What place would you most like to visit?","What do you usually bring with you when you travel?"]},
 {id:"shop",n:"Shopping",qs:["Do you enjoy shopping?","Do you prefer shopping online or in shops?","What was the last thing you bought?","Do you usually plan what to buy or buy on impulse?","Have your shopping habits changed in recent years?"]},
 {id:"read",n:"Reading",qs:["Do you like reading?","What kinds of books or articles do you read?","Do you prefer paper books or reading on a screen?","Did you read much when you were a child?","Do you think reading habits are changing among young people?"]},
 {id:"transport",n:"Transport",qs:["How do you usually get to work or school?","Is public transport good in your area?","What problems are there with traffic in your city?","Would you like to change the way you travel every day?","Do you think more people will use bicycles in the future?"]},
 {id:"sleep",n:"Daily routine",qs:["What is your typical day like?","Which part of the day do you like best?","Are you a morning person or a night person?","Do you have a regular routine at weekends?","Would you like to change anything about your daily routine?"]},
 {id:"sport",n:"Sport and exercise",qs:["Do you do any sport or exercise?","Did you play sports when you were younger?","Do you prefer exercising alone or in a group?","Is there a sport you would like to try?","Do you think people exercise enough these days?"]},
 {id:"fam",n:"Family",qs:["Do you have a large or small family?","Who in your family are you closest to?","What do you usually do together as a family?","Do you think family meals are important?","How is your family different from your parents' generation?"]},
 {id:"cloth",n:"Clothes",qs:["What kind of clothes do you usually wear?","Do you care about fashion?","Do you prefer comfortable or fashionable clothes?","Where do you usually buy your clothes?","Do people in your country dress differently for work and for free time?"]},
 {id:"art",n:"Films and TV",qs:["Do you often watch films or TV?","What kind of films do you like best?","Do you prefer watching at home or at the cinema?","Is there a TV show you watched recently?","Do you think films can teach people something?"]},
 {id:"nature",n:"Nature and parks",qs:["Are there many parks in your city?","Do you like spending time in nature?","How often do you go to a park?","What do you usually do outdoors?","Do you think cities should have more green spaces?"]},
 {id:"lang",n:"Languages",qs:["What languages can you speak?","Why are you learning English?","What do you find most difficult about English?","How do you practise your English?","Do you think everyone should learn a foreign language?"]}
  ];
  var P2 = [
 {id:"book",t:"Describe a book you have enjoyed reading.",pt:["what the book is","when you read it","what it is about","and explain why you enjoyed it"],p3:["Why do some people prefer reading books to watching films?","Do you think children today read less than in the past? Why?","How can parents encourage children to read?","Will printed books disappear in the future?","What kinds of books are most popular in your country?","Should schools spend more time teaching reading for pleasure?"]},
 {id:"teacher",t:"Describe a teacher who has influenced you.",pt:["who this person is","what subject they taught","what they were like","and explain how they influenced you"],p3:["What qualities make a good teacher?","Have teachers' roles changed in recent years?","Is it better to learn from a teacher or from the internet?","Should teachers be paid more? Why?","How important is the relationship between teachers and students?","Do you think online lessons can replace classrooms?"]},
 {id:"place",t:"Describe a place you visited that you would like to go back to.",pt:["where it is","when you went there","what you did there","and explain why you would like to return"],p3:["Why do people like to visit the same place more than once?","How has tourism changed the places people visit?","Do you think travelling abroad is better than travelling within your own country?","What are the positive and negative effects of tourism on local people?","How can tourist places be protected?","Will people travel more or less in the future?"]},
 {id:"gift",t:"Describe a gift you gave to someone.",pt:["what the gift was","who you gave it to","why you chose it","and explain how the person felt about it"],p3:["Why do people give gifts on special occasions?","Is it better to give money or a real present?","Do young people and older people like different kinds of gifts?","Do you think people spend too much money on gifts?","Are handmade gifts better than bought ones?","How have gift-giving traditions changed over time?"]},
 {id:"skill",t:"Describe a skill you would like to learn.",pt:["what the skill is","why you want to learn it","how you would learn it","and explain how it would help you"],p3:["What skills are important for young people today?","Is it easier to learn a skill as a child or as an adult?","Should schools teach practical skills like cooking or money management?","How can people stay motivated when learning something difficult?","Do you think skills learned online are as valuable as those learned in person?","Which skills will be more important in the future?"]},
 {id:"event",t:"Describe a memorable event in your life.",pt:["what the event was","when and where it happened","who was there","and explain why it was memorable"],p3:["Why do people like to celebrate important events?","Are traditional celebrations still important today?","Do you think people take too many photos at events?","How do celebrations differ between generations?","Do big events bring a community together?","Is it better to celebrate with family or with friends?"]},
 {id:"tech",t:"Describe a piece of technology you use often.",pt:["what it is","how long you have had it","what you use it for","and explain why it is important to you"],p3:["How has technology changed the way people communicate?","Are older people less comfortable with technology? Why?","Do you think children use technology too much?","What are the dangers of relying on technology?","Will technology make people's lives easier in the future?","Should the government control how technology is used?"]},
 {id:"person",t:"Describe a person you admire.",pt:["who this person is","how you know them","what they have done","and explain why you admire them"],p3:["What qualities do people admire most in others?","Do celebrities make good role models?","Who influences young people most nowadays?","Is it important to have a role model?","Do people admire different qualities now compared with the past?","Can famous people have a negative influence?"]},
 {id:"food",t:"Describe a meal you enjoyed with other people.",pt:["when and where it was","who you ate with","what you ate","and explain why you enjoyed it"],p3:["Why do people enjoy eating together?","Are family meals less common now than in the past?","Do you think fast food is a problem in modern life?","How has food culture changed in your country?","Should schools teach children about healthy eating?","Is cooking at home better than eating out?"]},
 {id:"home",t:"Describe a place where you like to relax.",pt:["where it is","how often you go there","what you do there","and explain why it helps you relax"],p3:["Why do some people need quiet places to relax?","Do people today have enough time to relax?","Is nature good for people's mental health?","How can cities provide more places for people to relax?","What are the effects of stress on people's lives?","Do you think work-life balance is improving?"]},
 {id:"challenge",t:"Describe a time when you had to do something difficult.",pt:["what it was","when it happened","why it was difficult","and explain how you felt afterwards"],p3:["Why do some people enjoy challenges while others avoid them?","What can people learn from difficult experiences?","Should children be given difficult tasks at school?","How do people usually deal with pressure?","Is failure a necessary part of success?","Do you think young people today face more challenges than their parents did?"]},
 {id:"news",t:"Describe a time when you helped someone.",pt:["who you helped","what you did","why they needed help","and explain how you felt about it"],p3:["Why do some people volunteer to help others?","Should schools make students do community work?","Do people help each other less in big cities?","What is the best way to encourage people to help others?","Is it the government's job or individuals' job to help people in need?","How can technology help people support each other?"]}
  ];
  /* Part 3 chung theo nhóm cho 60 cue card trong speaking-cards.js */
  var G3 = {
    'Người': ["What qualities do people admire most in others?","Do you think the people we meet when we are young shape who we become?","How do relationships between friends change as people get older?","Is it important for young people to have role models?","Do people form friendships differently today than in the past?","What can older people teach younger people?"],
    'Nơi chốn': ["Why do people like to visit new places?","How has tourism changed the places people visit?","Do you think cities are becoming more or less attractive to live in?","What makes a place feel special to people?","Should governments spend money protecting old buildings?","Will people travel more or less in the future?"],
    'Đồ vật': ["Why do people keep things that have no practical use?","Do you think people buy too many things nowadays?","How has technology changed the things we use every day?","Are gifts important in your culture? Why?","Do you think older and younger people value objects differently?","Is it better to buy new things or repair old ones?"],
    'Sự kiện': ["Why do people like to celebrate important events?","How have celebrations changed in your country over time?","Do big events bring communities closer together?","Why do some people feel nervous before important events?","What can people learn from difficult experiences?","Do you think people take too many photos at events?"],
    'Trải nghiệm': ["Why do some people enjoy trying new things while others avoid them?","What is the best way to learn a new skill?","Is it more important to be successful or to be happy?","How do people usually deal with making mistakes?","Do young people today face more pressure than in the past?","How can people stay motivated when they have a long-term goal?"],
    'Phương tiện': ["How has the media changed in your country in recent years?","Do you think people spend too much time on screens?","Is it better to get news from newspapers or the internet?","Can films and television influence people's behaviour?","Why do people enjoy sharing things they like online?","Will traditional media like television disappear?"],
    'Hoạt động': ["Why do some people prefer doing activities alone while others like doing them in groups?","Do people today have enough free time?","How can people be encouraged to live a healthier life?","Are team sports better for children than individual sports?","Has the way people spend their free time changed over the years?","Is eating out becoming more popular than cooking at home?"],
    'Xã hội': ["What makes a good leader?","Why are rules important in a society?","Do you think people work better in teams or alone?","How can a local community be improved?","Does advertising have too much influence on people?","Should people always follow advice from others?"]
  };
  var base = {}; P2.forEach(function(c){ base[c.id] = 1; });
  (window.SP_CARDS || []).forEach(function(c, i){ P2.push({ id: 'c' + i, t: c[1], pt: c[2].concat([c[3]]), p3: G3[c[0]] || [] }); });
  window.SPK = { P1: P1, P2: P2 };
})();
}catch(e){ setTimeout(function(){ throw e; }); }

/* ===== speaking-session ===== */
try{
/* ---------- Buổi Speaking: thầy random đề Part 1/2/3, bấm giờ, ghi câu em nói + feedback từng câu, gửi thẳng vào tài khoản em ---------- */
(function(){
  var K = window.SPK; if(!K || !window.CLS_AUTH) return;
  function el(t, c, x){ var e = document.createElement(t); if(c) e.className = c; if(x != null) e.textContent = x; return e; }
  function p2(n){ return String(n).padStart(2, '0'); }
  function mmss(s){ s = Math.max(0, Math.round(s || 0)); return Math.floor(s / 60) + ':' + p2(s % 60); }
  function when(iso){ var d = new Date(iso); return isNaN(d) ? '' : p2(d.getDate()) + '/' + p2(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + p2(d.getHours()) + ':' + p2(d.getMinutes()); }
  function pick(a){ return a[Math.floor(Math.random() * a.length)]; }
  function shuffle(a){ a = a.slice(); for(var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var TOPIC = {}, CARD = {}; K.P1.forEach(function(t){ TOPIC[t.id] = t; }); K.P2.forEach(function(c){ CARD[c.id] = c; });

  var st = document.createElement('style'); st.textContent =
    '.ss-box{border:1.5px solid var(--primary);border-radius:14px;background:var(--surface);padding:14px 16px;margin:0 0 14px}.ss-box h3{margin:0 0 6px;font-size:17px}.ss-m{color:var(--ink-muted);font-size:13px}' +
    '.ss-pick{display:grid;gap:6px;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));margin:8px 0}.ss-pick button{min-width:0;overflow-wrap:anywhere}.ss-pick button,.ss-b{border:1.5px solid var(--line);background:var(--surface);color:var(--ink);border-radius:10px;padding:9px 12px;font:inherit;font-weight:700;cursor:pointer;text-align:left}' +
    '.ss-pick button.on{border-color:var(--primary);background:var(--surface-2)}.ss-b.p{background:var(--primary);color:var(--on-primary);border-color:var(--primary);text-align:center}.ss-b.w{background:var(--warn-bg);color:var(--warn);border-color:var(--warn);text-align:center}.ss-b.s{padding:5px 10px;font-size:13px;text-align:center}.ss-b:disabled{opacity:.5}' +
    '.ss-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:8px 0}.ss-sess{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap;border-top:1px solid var(--line);padding:8px 0}' +
    '.ss-pill{display:inline-block;border-radius:99px;padding:2px 10px;font-size:12px;font-weight:800;background:var(--accent);color:var(--accent-ink)}.ss-pill.g{background:var(--good-bg);color:var(--good)}' +
    '.ss-part{font-weight:800;margin:16px 0 8px;padding-bottom:4px;border-bottom:2px solid var(--primary)}.ss-q{border:1px solid var(--line);border-radius:12px;padding:12px;margin:0 0 10px;background:var(--bg)}' +
    '.ss-tag{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:12px;font-weight:800;color:var(--primary);text-transform:uppercase;letter-spacing:.04em;margin:0 0 6px}.ss-qt{font-size:17px;font-weight:700;margin:0 0 6px}.ss-q ul{margin:4px 0 8px;padding-left:20px;color:var(--ink-muted)}' +
    '.ss-lab{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:10px 0 4px;font-size:13px;font-weight:700}.ss-q textarea,.ss-box textarea{display:block;width:100%;box-sizing:border-box;border:1.5px solid var(--line);border-radius:10px;padding:9px 11px;font:inherit;background:var(--surface);color:var(--ink);resize:vertical}' +
    '.ss-tm{font-variant-numeric:tabular-nums;font-weight:800;min-width:48px;text-align:center}.ss-tm.on{color:var(--warn)}.ss-quick{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 0}.ss-quick button{border:1px dashed var(--line);background:transparent;color:var(--ink-muted);border-radius:99px;padding:3px 10px;font-size:12px;cursor:pointer}' +
    '.ss-part2{font-size:12px;color:var(--ink-muted)}.ss-fl{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);background:var(--ink);color:var(--bg);padding:7px 16px;border-radius:99px;font-size:14px;font-weight:700;opacity:0;transition:opacity .2s;pointer-events:none;z-index:80}.ss-fl.on{opacity:.95}' +
    '.ss-say{border-left:4px solid var(--line);padding:6px 10px;margin:6px 0 0;white-space:pre-wrap}.ss-fb{background:var(--surface-2);border-radius:10px;padding:8px 10px;margin:6px 0 0;white-space:pre-wrap}.ss-up{border-left:4px solid var(--good);padding:6px 10px;margin:6px 0 0;white-space:pre-wrap}.ss-sm{font-size:12px;font-weight:800;color:var(--ink-muted);text-transform:uppercase;margin:10px 0 2px}' +
    '.ss-wk{margin:14px 0 6px;font-weight:700;font-size:15px;color:var(--primary)}.ss-stu details{border:1px solid var(--line);border-radius:12px;margin:0 0 10px;background:var(--surface)}.ss-stu summary{padding:12px;cursor:pointer;font-weight:800}.ss-in{padding:0 12px 12px}';
  document.head.appendChild(st);
  var fl = el('div', 'ss-fl'); fl.setAttribute('role', 'status'); document.body.appendChild(fl); var flT = null;
  function flash(m){ fl.textContent = m; fl.classList.add('on'); clearTimeout(flT); flT = setTimeout(function(){ fl.classList.remove('on'); }, 1500); }

  /* ================= THẦY ================= */
  function teacher(a){
    var host = document.getElementById('spkHost'); if(!host) return;
    var db = a.db; host.id = 'spkHost';
    var roster = null, picked = null, list = [], ses = null, sid = null, saveT = null, tm = null, dict = null, dictT = null, dictB = null, wired = false;
    var prof = {};
    function nameOf(uid, x){ var n = ''; try{ n = window.I8_CLS_NAME ? window.I8_CLS_NAME(uid) : ''; }catch(e){} if(!n || /^Học sinh chưa ghi tên/.test(n)) n = String((x && (x.alias || x.name)) || (prof[uid] && prof[uid].name) || ('Học sinh ' + uid.slice(2, 6))); return n; }
    function loadRoster(){ if(roster) return; roster = [];
      Promise.resolve(db.collection('books').get()).then(function(s){
        var docs = s.docs.filter(function(d){ return d.id !== a.myId; });
        var ids = docs.map(function(d){ return d.id; });
        return Promise.resolve(a.user && a.user.profiles ? a.user.profiles(ids) : {}).then(function(ps){ prof = ps || {}; }, function(){}).then(function(){
          roster = docs.map(function(d){ return { uid: d.id, name: nameOf(d.id, d.data() || {}) }; }).sort(function(x, y){ return x.name.localeCompare(y.name, 'vi'); }); home(); });
      }, function(){ roster = null; }); }
    function loadList(){ list = []; return Promise.resolve(db.collection('books/' + picked.uid + '/spsess').orderBy('at', 'desc').limit(30).get()).then(function(s){ list = s.docs.map(function(d){ var x = d.data() || {}; x.sid = d.id; return x; }); }, function(){ list = []; }); }
    function strip(o){ var c = {}; Object.keys(o).forEach(function(k){ if(k !== 'sid') c[k] = o[k]; }); return c; }
    function save(){ clearTimeout(saveT); return Promise.resolve(db.collection('books/' + picked.uid + '/spsess').doc(ses.sid).set(strip(ses))).then(function(){ flash('Đã lưu'); }, function(){ flash('Chưa lưu được, thầy kiểm tra mạng'); }); }
    function qsave(){ clearTimeout(saveT); saveT = setTimeout(save, 700); }
    function stopTimer(){ if(tm){ clearInterval(tm.iv); var e = (Date.now() - tm.t0) / 1000; tm.it.secs = (tm.it.secs || 0) + e; tm = null; qsave(); } }

    function home(){
      stopTimer(); ses = null; host.textContent = '';
      var box = el('div', 'ss-box'); box.appendChild(el('h3', null, '🎤 Buổi Speaking: random đề, bấm giờ, feedback vào tài khoản em'));
      box.appendChild(el('div', 'ss-m', 'Bấm tên em trong lớp. Hỏi random Part 1, 2, 3, ghi câu em nói, viết feedback rồi bấm Gửi. Em thấy trong khung Speaking của tài khoản em. Hai người cùng sửa một buổi một lúc thì người lưu sau sẽ ghi đè, nên chia nhau mỗi người một em nhé.'));
      if(!roster){ loadRoster(); box.appendChild(el('div', 'ss-m', 'Đang tải danh sách lớp…')); host.appendChild(box); return; }
      if(!roster.length){ box.appendChild(el('div', 'ss-m', 'Chưa có em nào trong lớp.')); host.appendChild(box); return; }
      var pk = el('div', 'ss-pick');
      roster.forEach(function(u){ var b = el('button', picked && picked.uid === u.uid ? 'on' : '', u.name); b.type = 'button'; b.addEventListener('click', function(){ picked = u; loadList().then(home); }); pk.appendChild(b); });
      box.appendChild(pk);
      if(picked){
        box.appendChild(el('h3', null, picked.name));
        var nb = el('button', 'ss-b p', '＋ Buổi Speaking mới (random)'); nb.type = 'button'; nb.addEventListener('click', newSes); var r = el('div', 'ss-row'); r.appendChild(nb); box.appendChild(r);
        if(!list.length) box.appendChild(el('div', 'ss-m', 'Em này chưa có buổi nào.'));
        list.forEach(function(x){ var done = (x.items || []).filter(function(i){ return String(i.answer || '').trim(); }).length, tot = (x.items || []).reduce(function(s, i){ return s + (i.secs || 0); }, 0);
          var row = el('div', 'ss-sess'), l = el('div'); l.appendChild(el('b', null, when(x.at) + ' ')); l.appendChild(el('span', 'ss-pill' + (x.status === 'sent' ? ' g' : ''), x.status === 'sent' ? 'Đã gửi' : 'Nháp'));
          l.appendChild(el('div', 'ss-m', done + '/' + (x.items || []).length + ' câu có trả lời' + ((x.items || []).filter(function(i){ return i.part === 2; }).length > 1 ? ' · ' + (x.items || []).filter(function(i){ return i.part === 2; }).length + ' đề Part 2' : '') + ' · tổng thời gian nói ' + mmss(tot))); row.appendChild(l);
          var ob = el('button', 'ss-b s', x.status === 'sent' ? 'Xem / sửa' : 'Tiếp tục'); ob.type = 'button'; ob.addEventListener('click', function(){ ses = x; edit(); }); row.appendChild(ob); box.appendChild(row); });
      }
      host.appendChild(box);
    }
    function build(){
      var used = {}; list.forEach(function(x){ (x.topics || []).forEach(function(t){ used[t] = 1; }); });
      var fresh = K.P1.filter(function(t){ return !used[t.id]; }), pool = fresh.length >= 2 ? fresh : K.P1, tps = shuffle(pool).slice(0, 2);
      var usedC = {}; list.forEach(function(x){ usedC[x.card] = 1; }); var cards = K.P2.filter(function(c){ return !usedC[c.id]; }); var card = pick(cards.length ? cards : K.P2);
      var items = [], n = 0;
      tps.forEach(function(t){ shuffle(t.qs).slice(0, 3).forEach(function(q){ items.push({ id: 'i' + (n++), part: 1, topic: t.id, q: q, answer: '', feedback: '', upgrade: '', secs: 0 }); }); });
      items.push({ id: 'i' + (n++), part: 2, topic: card.id, q: card.t, points: card.pt, answer: '', feedback: '', upgrade: '', secs: 0 });
      shuffle(card.p3).slice(0, 4).forEach(function(q){ items.push({ id: 'i' + (n++), part: 3, topic: card.id, q: q, answer: '', feedback: '', upgrade: '', secs: 0 }); });
      return { at: new Date().toISOString(), status: 'draft', items: items, overall: '', homework: '', topics: tps.map(function(t){ return t.id; }), card: card.id };
    }
    function newSes(){ var s = build(); s.sid = 's' + Date.now().toString(36); Promise.resolve(db.collection('books/' + picked.uid + '/spsess').doc(s.sid).set(strip(s))).then(function(){ list.unshift(s); ses = s; edit(); }, function(){ flash('Chưa tạo được buổi mới'); }); }
    function addP2(){
      var inUse = {}; ses.items.forEach(function(x){ if(x.part === 2) inUse[x.topic] = 1; });
      var c = pick(K.P2.filter(function(x){ return !inUse[x.id]; })); if(!c) return;
      var n = ses.items.reduce(function(m, x){ return Math.max(m, +String(x.id).replace(/\D/g, '') || 0); }, 0) + 1, last = -1;
      ses.items.forEach(function(x, i){ if(x.part === 2) last = i; }); if(last < 0) ses.items.forEach(function(x, i){ if(x.part === 1) last = i; });
      ses.items.splice(last + 1, 0, { id: 'i' + n, part: 2, topic: c.id, q: c.t, points: c.pt, answer: '', feedback: '', upgrade: '', secs: 0 });
      stopTimer(); save(); edit(true);
    }
    function swap(it){
      var inUse = {}; ses.items.forEach(function(x){ inUse[x.q] = 1; });
      if(it.part === 1){ var p = TOPIC[it.topic].qs.filter(function(q){ return !inUse[q]; }); if(!p.length) p = K.P1.reduce(function(s, t){ return s.concat(t.qs); }, []).filter(function(q){ return !inUse[q]; }); if(!p.length) return; it.q = pick(p); }
      else if(it.part === 3){ var p3 = CARD[ses.card].p3.filter(function(q){ return !inUse[q]; }); if(!p3.length) return; it.q = pick(p3); }
      else { var used2 = {}; ses.items.forEach(function(x){ if(x.part === 2) used2[x.topic] = 1; }); var cs = K.P2.filter(function(x){ return !used2[x.id]; }); var c = pick(cs.length ? cs : K.P2); var first2 = ses.items.filter(function(x){ return x.part === 2; })[0] === it; if(first2) ses.card = c.id; it.topic = c.id; it.q = c.t; it.points = c.pt; var taken = {}; ses.items.forEach(function(x){ taken[x.q] = 1; });
        ses.items.forEach(function(x){ if(x.part === 3 && !String(x.answer || '').trim() && !String(x.feedback || '').trim()){ var p2_ = c.p3.filter(function(q){ return !taken[q]; }); if(p2_.length){ x.q = pick(p2_); taken[x.q] = 1; } } }); }
      it.secs = 0; qsave(); stopTimer(); edit(true);
    }
    function wireDict(){ if(!dict || wired) return; wired = true;
      dict.onPartial(function(o){ if(dictT) dictT.partial.textContent = (o && o.text) || ''; });
      dict.onFinal(function(o){ if(!dictT) return; var ta = dictT.ta; ta.value = (ta.value && !/\s$/.test(ta.value) ? ta.value + ' ' : ta.value) + String(o.text || '').trim() + ' '; dictT.partial.textContent = ''; ta.dispatchEvent(new Event('input')); });
      dict.onState(function(o){ if(o && o.state === 'idle'){ if(dictB){ dictB.textContent = '🎤 Ghi'; } dictT = null; dictB = null; } }); }
    function area(it, key, label, rows, quick){
      var wrap = el('div'), ta = el('textarea'); ta.rows = rows || 3; ta.value = it[key] || ''; ta.addEventListener('input', function(){ it[key] = ta.value; qsave(); });
      var head = el('div', 'ss-lab'); head.appendChild(el('span', null, label)); var partial = el('div', 'ss-m');
      if(key === 'answer' && dict){ var b = el('button', 'ss-b s', '🎤 Ghi'); b.type = 'button'; b.addEventListener('click', function(){
        if(dictB === b){ dict.stop().catch(function(){}); return; } if(dictB){ dict.stop().catch(function(){}); }
        dictT = { ta: ta, partial: partial }; dictB = b; b.textContent = '⏹ Dừng'; dict.start().catch(function(){ dictB = null; dictT = null; b.textContent = '🎤 Ghi'; partial.textContent = 'Không bật được micro, thầy gõ tay nhé.'; }); }); head.appendChild(b); }
      wrap.appendChild(head); wrap.appendChild(ta); wrap.appendChild(partial);
      if(quick){ var q = el('div', 'ss-quick'); quick.forEach(function(x){ var b2 = el('button', null, x); b2.type = 'button'; b2.addEventListener('click', function(){ ta.value += (ta.value && !/\n$/.test(ta.value) ? '\n' : '') + x + ': '; it[key] = ta.value; ta.focus(); qsave(); }); q.appendChild(b2); }); wrap.appendChild(q); }
      return wrap;
    }
    function timerCtl(it){
      var r = el('div', 'ss-row'), disp = el('span', 'ss-tm', mmss(it.secs)), b = el('button', 'ss-b s', '⏱ Bắt đầu bấm giờ'); b.type = 'button';
      function paint(){ var on = tm && tm.it === it; b.textContent = on ? '⏹ Dừng' : (it.secs ? '⏱ Bấm tiếp' : '⏱ Bắt đầu bấm giờ'); disp.className = 'ss-tm' + (on ? ' on' : ''); disp.textContent = mmss((it.secs || 0) + (on ? (Date.now() - tm.t0) / 1000 : 0)); }
      b.addEventListener('click', function(){ if(tm && tm.it === it){ stopTimer(); paint(); return; } stopTimer(); edit(true, it); });
      var rs = el('button', 'ss-b s', '↺ Đặt lại'); rs.type = 'button'; rs.addEventListener('click', function(){ if(tm && tm.it === it) stopTimer(); it.secs = 0; qsave(); paint(); });
      r.appendChild(el('span', 'ss-m', 'Thời gian em nói:')); r.appendChild(disp); r.appendChild(b); r.appendChild(rs);
      if(it.part === 2) r.appendChild(el('span', 'ss-part2', 'Part 2: mốc 2 phút'));
      if(tm && tm.it === it){ var iv = setInterval(function(){ if(!tm || tm.it !== it || !disp.isConnected){ clearInterval(iv); return; } paint(); }, 250); } paint();
      return r;
    }
    function edit(keep, startIt){
      if(startIt && !(tm && tm.it === startIt)){ tm = { it: startIt, t0: Date.now(), iv: null }; }
      var y = window.scrollY; host.textContent = ''; wireDict();
      var box = el('div', 'ss-box'), top = el('div', 'ss-row');
      var back = el('button', 'ss-b s', '← Quay lại'); back.type = 'button'; back.addEventListener('click', function(){ stopTimer(); save().then(function(){ loadList().then(home); }); });
      top.appendChild(back); top.appendChild(el('span', 'ss-pill' + (ses.status === 'sent' ? ' g' : ''), ses.status === 'sent' ? 'Đã gửi cho em' : 'Nháp'));
      top.appendChild(el('span', 'ss-m', picked.name + ' · ' + when(ses.at) + ' · tổng nói ' + mmss(ses.items.reduce(function(s, i){ return s + (i.secs || 0); }, 0)))); box.appendChild(top);
      if(!dict) box.appendChild(el('div', 'ss-m', 'Nút ghi giọng nói chỉ có khi mở bằng Chrome tài khoản thầy; không có thì thầy gõ câu em nói vào ô.'));
      var lp = 0;
      ses.items.forEach(function(it){
        if(it.part !== lp){ lp = it.part; box.appendChild(el('div', 'ss-part', 'Part ' + lp)); }
        var q = el('div', 'ss-q'), tg = el('div', 'ss-tag'); var t = it.part === 1 ? TOPIC[it.topic] : null;
        tg.appendChild(el('span', null, it.part === 1 ? (t ? t.n : 'Part 1') : it.part === 2 ? 'Cue card' : 'Discussion'));
        var sw = el('button', 'ss-b s', '🔀 Đổi câu khác'); sw.type = 'button'; sw.addEventListener('click', function(){ swap(it); }); tg.appendChild(sw); q.appendChild(tg);
        q.appendChild(el('div', 'ss-qt', it.q));
        if(it.points){ q.appendChild(el('div', 'ss-m', 'You should say:')); var ul = el('ul'); it.points.forEach(function(p){ ul.appendChild(el('li', null, p)); }); q.appendChild(ul); }
        q.appendChild(timerCtl(it));
        q.appendChild(area(it, 'answer', 'Em trả lời', it.part === 2 ? 7 : 4));
        q.appendChild(area(it, 'feedback', 'Feedback của thầy', 4, ['Ý tưởng', 'Từ vựng', 'Ngữ pháp', 'Phát âm', 'Độ trôi chảy']));
        q.appendChild(area(it, 'upgrade', 'Câu nói nâng cấp (không bắt buộc)', 2));
        if(it.part === 2 && ses.items.filter(function(x){ return x.part === 2; }).length > 1){ var rm = el('button', 'ss-b w', '✕ Bỏ đề Part 2 này'); rm.type = 'button'; rm.addEventListener('click', function(){ if(!rm.dataset.s){ rm.dataset.s = 1; rm.textContent = 'Bấm lần nữa để bỏ'; return; } stopTimer(); ses.items = ses.items.filter(function(x){ return x !== it; }); save(); edit(true); }); q.appendChild(rm); }
        box.appendChild(q);
        if(it.part === 2 && ses.items.filter(function(x){ return x.part === 2; }).pop() === it){ var ad = el('button', 'ss-b s', '＋ Thêm đề Part 2 (nhiều bài nói trong 1 buổi)'); ad.type = 'button'; ad.addEventListener('click', addP2); box.appendChild(ad); }
      });
      box.appendChild(area(ses, 'overall', 'Nhận xét chung', 4)); box.appendChild(area(ses, 'homework', 'Việc cần làm trước buổi sau', 3));
      var act = el('div', 'ss-row'), send = el('button', 'ss-b p', ses.status === 'sent' ? 'Cập nhật bản gửi' : 'Gửi cho em'); send.type = 'button';
      send.addEventListener('click', function(){ stopTimer(); ses.status = 'sent'; ses.sentAt = new Date().toISOString(); save().then(function(){ flash('Đã gửi vào tài khoản ' + picked.name); edit(true); }); });
      act.appendChild(send);
      if(ses.status === 'sent'){ var un = el('button', 'ss-b w', 'Rút lại, về nháp'); un.type = 'button'; un.addEventListener('click', function(){ ses.status = 'draft'; save().then(function(){ edit(true); }); }); act.appendChild(un); }
      var del = el('button', 'ss-b w', 'Xoá buổi này'); del.type = 'button'; del.addEventListener('click', function(){ if(del.dataset.s){ stopTimer(); Promise.resolve(db.collection('books/' + picked.uid + '/spsess').doc(ses.sid).delete()).then(function(){ list = list.filter(function(x){ return x.sid !== ses.sid; }); home(); }); } else { del.dataset.s = '1'; del.textContent = 'Bấm lần nữa để xoá hẳn'; } });
      act.appendChild(del); box.appendChild(act); host.appendChild(box);
      if(keep) window.scrollTo(0, y);
    }
    Promise.resolve(window.claude && window.claude.use ? window.claude.use('dictation') : null).then(function(d){ dict = d || null; }, function(){}).then(home);
  }

  /* ================= EM ================= */
  function student(a){
    var db = a.db, me = a.myId, hosts = [];
    // gắn vào mục Speaking của MỌI tuần (speaking, w4speaking, w5speaking …), không chỉ tuần 1
    var cur = window.CLS_CUR_WEEK || 1, best = null;
    document.querySelectorAll('details.skill[data-skill$="speaking"] .sk-body').forEach(function(b){
      var h = el('div', 'ss-stu'); h.hidden = true; b.insertBefore(h, b.firstChild); hosts.push(h);
      var sec = b.closest('section[data-week]'), m = /^w(\d+)speaking$/.exec((b.closest('details.skill') || {}).dataset ? b.closest('details.skill').dataset.skill : '');
      h._w = sec ? +sec.dataset.week : m ? +m[1] : 1;
      if(h._w <= cur && (!best || h._w >= best._w)) best = h;
    });
    if(hosts.length && !best) best = hosts[0];
    if(!hosts.length) return;
    db.collection('books/' + me + '/spsess').orderBy('at', 'desc').limit(30).onSnapshot(function(snap){
      var all = snap.docs.map(function(d){ var x = Object.assign({}, d.data() || {}); x.id = d.id; return x; }).filter(function(x){ return x.status === 'sent'; });
      // gói gọn theo tuần: mỗi buổi nằm ở mục Speaking của đúng tuần em được chấm (không có mục của tuần đó thì vào mục gần nhất trước nó)
      function wkOf(x){ return window.CLS_WEEK_OF ? window.CLS_WEEK_OF(x.sentAt || x.at) : 1; }
      function hostFor(w){ var c = null; hosts.forEach(function(h){ if(h._w <= w && (!c || h._w > c._w)) c = h; }); return c || hosts[0]; }
      var by = new Map(); hosts.forEach(function(h){ by.set(h, []); h.textContent = ''; h.hidden = true; });
      all.forEach(function(x){ var w = +wkOf(x); x._w = w > 0 ? w : (window.CLS_CUR_WEEK || 1); by.get(hostFor(x._w)).push(x); });
      hosts.forEach(function(h){
        var list = by.get(h); if(!list.length) return; h.hidden = false;
        h.appendChild(el('h3', null, '📝 Feedback Speaking của thầy'));
        var lastW = 0;
        list.forEach(function(x, i){
          if(x._w !== lastW){ lastW = x._w; h.appendChild(el('div', 'ss-wk', 'Tuần ' + lastW)); }
          var d = el('details'); d.dataset.fbk = 'sps/' + x.id; if(i === 0) d.open = true;
          var tot = (x.items || []).reduce(function(s, it){ return s + (+it.secs || 0); }, 0);
          d.appendChild(el('summary', null, 'Buổi ' + when(x.sentAt || x.at) + (tot ? ' · em nói ' + mmss(tot) : ''))); var inn = el('div', 'ss-in'), lp = 0;
          (x.items || []).forEach(function(it){
            var has = ['answer', 'feedback', 'upgrade'].some(function(k){ return String(it[k] || '').trim(); }) || +it.secs;
            if(!has) return;
            if(it.part !== lp){ lp = it.part; inn.appendChild(el('div', 'ss-part', 'Part ' + lp)); }
            var q = el('div', 'ss-q'); q.appendChild(el('div', 'ss-qt', String(it.q || '')));
            if(it.points){ var ul = el('ul'); it.points.forEach(function(p){ ul.appendChild(el('li', null, String(p))); }); q.appendChild(ul); }
            if(+it.secs) q.appendChild(el('div', 'ss-m', '⏱ Em nói ' + mmss(it.secs)));
            [['answer', 'Em đã nói', 'ss-say'], ['feedback', 'Feedback của thầy', 'ss-fb'], ['upgrade', 'Câu nói nâng cấp', 'ss-up']].forEach(function(k){ if(String(it[k[0]] || '').trim()){ q.appendChild(el('div', 'ss-sm', k[1])); q.appendChild(el('div', k[2], String(it[k[0]]))); } });
            inn.appendChild(q); });
          if(String(x.overall || '').trim()){ inn.appendChild(el('div', 'ss-sm', 'Nhận xét chung')); inn.appendChild(el('div', 'ss-fb', String(x.overall))); }
          if(String(x.homework || '').trim()){ inn.appendChild(el('div', 'ss-sm', 'Việc cần làm trước buổi sau')); inn.appendChild(el('div', 'ss-up', String(x.homework))); }
          d.appendChild(inn); h.appendChild(d);
        });
      });
      try{ window.dispatchEvent(new CustomEvent('i8:stats', { detail: { spses: all.length } })); }catch(e){}
      var wk = 1; document.querySelectorAll('section[id^="speaking"][data-week]').forEach(function(s){ var w = +s.dataset.week || 1; if(w <= (window.CLS_CUR_WEEK || 1)) wk = Math.max(wk, w); });
      try{ window.I8_FBPUSH && window.I8_FBPUSH('spses', all.map(function(x){ return { key: 'sps/' + x.id, path: 'books/' + me + '/spsess/' + x.id, stamp: String(x.sentAt || x.at), seen: String(x.seen || ''), week: wk, when: String(x.sentAt || x.at), label: 'Buổi Speaking', what: 'feedback' }; })); }catch(e){}
    }, function(){});
  }

  window.CLS_AUTH.then(function(a){ if(!a.db) return; if(a.isOwner || a.isEditor) teacher(a); else if(a.myId) student(a); });
})();
}catch(e){ setTimeout(function(){ throw e; }); }

/* ===== speaking-submit ===== */
try{
/* ---------- Speaking của tuần: học sinh tự luyện, không nộp bài ----------
   Từ 24/12/2026: đọc đề, đồng hồ đếm 1 phút chuẩn bị rồi 2 phút nói, tự soát theo bốn ý. Bấm "Em luyện xong rồi" thì ghi books/<em>/spsub/w<tuần> = { week, at, self: true, sec }
   chỉ để tính tiến độ và huy hiệu. Nhận xét bài nói của Thầy từ trước (spfb) vẫn hiện ở dưới. */
(function(){
  var secs = [].slice.call(document.querySelectorAll('section[id^="speaking"][data-week]')); if(!secs.length) return;
  function el(tag, cls, text){ var e = document.createElement(tag); if(cls) e.className = cls; if(text != null) e.textContent = text; return e; }
  function p2(n){ return String(n).padStart(2,'0'); }
  function fmtWhen(iso){ var d = new Date(iso); if(isNaN(d)) return ''; return p2(d.getDate())+'/'+p2(d.getMonth()+1)+' lúc '+p2(d.getHours())+':'+p2(d.getMinutes()); }
  function mmss(s){ s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + p2(s % 60); }
  function ding(){ try{ window.I8_SND && I8_SND.sfx('coin'); }catch(e){} }
  var PREP = 60, TALK = 120, CHECK = ['Em nói liền ít nhất 2 phút.', 'Em trả lời đủ các gạch đầu dòng của đề.', 'Em dùng được ít nhất 3 cụm từ gợi ý.', 'Em nghe lại bản ghi âm và tìm ra 1 chỗ cần sửa.'];
  var db = null, me = '', canW = false;

  var css = el('style'); css.textContent =
    '.sf{margin-top:16px;padding:16px;border-radius:16px;background:var(--surface-2);border:1.5px solid var(--line)}.sf-h{font-weight:800;font-size:18px;margin:0 0 10px}.sf-c{display:flex;flex-wrap:wrap;align-items:center;gap:12px 18px;padding:14px 16px;border-radius:14px;background:var(--surface);border:1px solid var(--line)}.sf-n{font-size:46px;line-height:1;font-weight:800;font-variant-numeric:tabular-nums;min-width:112px;color:var(--ink)}.sf.prep .sf-n{color:var(--plate)}.sf.talk .sf-n{color:var(--primary)}.sf.talk.full .sf-n{color:var(--good)}' +
    '.sf-s{flex:1 1 200px;min-width:0;font-size:16.5px;line-height:1.45}.sf-c button,.sf-e{font:inherit;font-weight:700;font-size:16px;min-height:46px;padding:10px 20px;border-radius:12px;border:0;cursor:pointer}.sf-go{background:var(--primary);color:var(--on-primary)}.sf-x{background:none;color:var(--ink);box-shadow:inset 0 0 0 1.5px var(--line)}.sf-l{list-style:none;margin:14px 0;padding:0;display:grid;gap:8px}.sf-l label{display:flex;gap:10px;align-items:flex-start;font-size:16.5px;line-height:1.45;cursor:pointer}.sf-l input{flex:none;width:22px;height:22px;margin:1px 0 0;accent-color:var(--primary)}' +
    '.sf-b{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center}.sf-e{background:var(--accent);color:var(--accent-ink)}.sf-e:disabled{opacity:.5;cursor:default}.sf button:focus-visible{outline:3px solid var(--accent);outline-offset:2px}.sf-st{font-size:14.5px;color:var(--ink-muted)}.sf-st.good{color:var(--good);font-weight:700}.sf-st.warn{color:var(--warn);font-weight:700}@media(max-width:560px){.sf-c button,.sf-e{width:100%}}';
  document.head.appendChild(css);

  var units = secs.map(function(sec){
    var u = { wk: +sec.dataset.week || 1, last: '', st: 'idle', t0: 0, sec: 0, iv: 0, best: 0 }, host = sec.querySelector('.sp-self'); if(!host){ host = el('div', 'sp-self'); sec.appendChild(host); }
    u.box = el('div', 'sp-fb'); u.box.hidden = true; u.box.dataset.fbk = 'speak/w' + u.wk; host.parentNode.insertBefore(u.box, host.nextSibling);
    var f = u.f = el('div', 'sf'), c = el('div', 'sf-c'), l = el('ul', 'sf-l'), b = el('div', 'sf-b'); u.n = el('div', 'sf-n', mmss(PREP)); u.s = el('div', 'sf-s'); u.go = el('button', 'sf-go'); u.x = el('button', 'sf-x', 'Dừng'); u.go.type = u.x.type = 'button'; u.n.setAttribute('role', 'timer'); u.s.setAttribute('aria-live', 'polite');
    c.append(u.n, u.s, u.go, u.x); u.ck = CHECK.map(function(t){ var li = el('li'), lb = el('label'), i = el('input'); i.type = 'checkbox'; lb.append(i, el('span', null, t)); li.appendChild(lb); l.appendChild(li); return i; });
    u.e = el('button', 'sf-e', 'Em luyện xong rồi'); u.e.type = 'button'; u.e.disabled = true; u.m = el('span', 'sf-st'); u.m.setAttribute('aria-live', 'polite'); b.append(u.e, u.m); f.append(el('div', 'sf-h', 'Tự luyện'), c, l, b); host.textContent = ''; host.appendChild(f);
    u.go.addEventListener('click', function(){ if(u.st === 'prep') talk(u); else prep(u); }); u.x.addEventListener('click', function(){ stop(u); }); u.e.addEventListener('click', function(){ done(u); }); u.ck.forEach(function(i){ i.addEventListener('change', function(){ able(u); }); }); view(u); return u;
  });
  /* đồng hồ: chưa bắt đầu → chuẩn bị 1 phút → nói (đếm lên, đủ 2 phút thì đổi màu) → xong */
  function view(u){
    var s = u.st; u.f.className = 'sf ' + s + (s === 'talk' && u.sec >= TALK ? ' full' : ''); u.x.hidden = s !== 'talk'; u.go.hidden = s === 'talk';
    u.n.textContent = s === 'idle' ? mmss(PREP) : s === 'prep' ? mmss(PREP - u.sec) : mmss(u.sec);
    var t = s === 'idle' ? '1 phút chuẩn bị: ghi nhanh 3 đến 4 ý ra giấy, đừng viết cả câu.' : s === 'prep' ? 'Đang chuẩn bị. Hết giờ là đồng hồ tự chuyển sang phần nói.' : s === 'talk' ? u.sec < TALK ? 'Nói đi em, nói liền tới 2 phút.' : 'Đủ 2 phút rồi! Em nói nốt ý rồi bấm Dừng.' : u.best >= TALK ? 'Em đã nói liền trên 2 phút. Giờ nghe lại bản ghi và tự soát nhé.' : 'Em chưa nói đủ 2 phút. Thử lại lần nữa, thêm ví dụ và cảm xúc cho dài hơn nhé.'; if(u.s.textContent !== t) u.s.textContent = t;
    var g = s === 'idle' ? 'Bắt đầu' : s === 'prep' ? 'Nói luôn' : 'Luyện lại'; if(u.go.textContent !== g) u.go.textContent = g;
  }
  function run(u, f){ clearInterval(u.iv); u.t0 = performance.now(); u.sec = 0; u.iv = setInterval(function(){ u.sec = (performance.now() - u.t0) / 1000; f(); view(u); }, 250); }
  function prep(u){ units.forEach(function(x){ if(x !== u && x.iv) stop(x); }); u.st = 'prep'; run(u, function(){ if(u.sec >= PREP) talk(u); }); view(u); }
  function talk(u){ ding(); var rang = 0; u.st = 'talk'; run(u, function(){ if(u.sec >= TALK && !rang){ rang = 1; ding(); u.ck[0].checked = true; } if(u.sec > 600) stop(u); }); view(u); }
  function stop(u){ clearInterval(u.iv); u.iv = 0; if(u.st === 'talk'){ u.best = Math.max(u.best, u.sec); u.said = u.sec; u.st = 'end'; } else u.st = 'idle'; able(u); view(u); }
  /* đã nói thử một lượt, hoặc đã tự soát đủ bốn ý, thì mới báo xong được */
  function able(u){ u.e.disabled = !canW || !(u.best >= 45 || u.ck.every(function(i){ return i.checked; })); }
  function paint(u){ if(u.last && !u.m.dataset.busy){ u.m.textContent = 'Em đã luyện ' + fmtWhen(u.last); u.m.className = 'sf-st good'; } }
  function done(u){
    u.e.disabled = true; u.m.dataset.busy = '1'; u.m.textContent = 'Đang lưu…'; u.m.className = 'sf-st';
    db.collection('books/' + me + '/spsub').doc('w' + u.wk).set({ week: u.wk, at: new Date().toISOString(), self: true, sec: Math.round(u.best || 0) }).then(function(){ delete u.m.dataset.busy; u.m.textContent = 'Giỏi lắm! Đã tính vào tiến độ tuần ' + u.wk + '.'; u.m.className = 'sf-st good'; u.ck.forEach(function(i){ i.checked = false; }); u.best = 0; able(u); ding(); }, function(){ delete u.m.dataset.busy; u.m.textContent = 'Chưa lưu được, em bấm lại nhé.'; u.m.className = 'sf-st warn'; able(u); });
  }

  window.CLS_AUTH.then(function(a){
    if(!a.db || !a.myId){ units.forEach(function(u){ u.m.textContent = 'Em mở trang bằng tài khoản thầy đã mời thì tiến độ mới được lưu.'; }); return; }
    db = a.db; me = a.myId; canW = a.canWrite !== false && !a.isOwner; units.forEach(able); if(a.isOwner){ units.forEach(function(u){ u.e.hidden = true; }); return; }
    db.collection('books/' + me + '/spsub').orderBy('at', 'desc').limit(30).onSnapshot(function(snap){
      try{ window.dispatchEvent(new CustomEvent('i8:stats', { detail: { speaks: snap.docs.length } })); }catch(e){}
      units.forEach(function(u){ u.last = ''; }); snap.docs.forEach(function(d){ var x = d.data() || {}; units.forEach(function(u){ if((+x.week || 1) === u.wk && x.at && !u.last) u.last = String(x.at); }); }); units.forEach(paint);
    }, function(){});
    /* nhận xét bài nói Thầy đã gửi trước đây (mỗi tuần một bản) */
    db.collection('books/' + me + '/spfb').orderBy('at', 'desc').limit(30).onSnapshot(function(snap){
      try{ window.dispatchEvent(new CustomEvent('i8:stats', { detail: { spfb: snap.docs.length } })); }catch(e){}
      var all = snap.docs.map(function(d){ var x = d.data() || {}; return { id: d.id, seen: String(x.seen || ''), week: +x.week || 1, band: String(x.band || '').slice(0, 6), comment: String(x.comment || '').slice(0, 6000), at: String(x.at || ''), link: /^https:\/\/\S+$/.test(String(x.link || '')) ? String(x.link).slice(0, 800) : '' }; });
      units.forEach(function(u){
        var fb = all.filter(function(x){ return x.week === u.wk; })[0], box = u.box; box.textContent = ''; box.hidden = !fb; if(!fb) return;
        box.appendChild(el('div', 'fb-k', 'Nhận xét bài nói của thầy · ' + fmtWhen(fb.at))); if(fb.band) box.appendChild(el('div', 'fb-band', 'Band ' + fb.band)); if(fb.comment) box.appendChild(el('div', 'fb-txt', fb.comment));
        if(fb.link){ var l = el('a', 'wr-fixlink', '🎧 Mở phần thầy chữa'); l.href = fb.link; l.target = '_blank'; l.rel = 'noopener'; box.appendChild(l); }
      });
      try{ window.I8_FBPUSH && window.I8_FBPUSH('speak', all.map(function(x){ return { key: 'speak/w' + x.week, path: 'books/' + me + '/spfb/' + x.id, stamp: x.at, seen: x.seen, week: x.week, when: x.at, label: 'Speaking Part 2 · Tuần ' + x.week, what: x.band ? 'Band ' + x.band : 'nhận xét' }; })); }catch(e){}
    }, function(){});
  });
})();
}catch(e){ setTimeout(function(){ throw e; }); }
