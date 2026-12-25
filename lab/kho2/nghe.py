# Listening mức Khó (band 6 đến 7) và Siêu khó (band 8): 4 bài nghe, 20 bài tập L51 đến L70
L={};E=[]
def au(i,part,tr,t,v,c,intro,who,lines,src,w): L[i]=dict(t=t,v=v,c=c,lv=3,tr=tr,part=part,intro=intro,who=who,lines=lines,src=src,w=[x.split('|') for x in w])
INS=dict(lmcq='Choose the correct letter, A, B or C.',ltwo='Choose TWO letters, A–E, for each question.',para='Listen to each sentence. Choose the sentence, A, B or C, with the same meaning.',dict='Listen to each sentence and write every word you hear.',lnote='Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.')
def ex(i,on,y,nm,m,items,**k):
    if y in('lmcq','ltwo','who'): I=[dict(zip(('q','o','a','w','ev'),x)) for x in items]
    elif y=='para': I=[dict(q='Listen and choose the sentence with the same meaning.',ev=c,clip=c,o=o,a=a,w=w) for c,o,a,w in items]
    elif y=='dict': I=[dict(q='',a=x,w='',clip=x,ev=x) for x in items]
    else: I=[dict(zip(('q','a','w','ev'),x)) for x in items]
    E.append(dict(id=i,y=y,nm=nm,m=m,on=on,q=k.pop('q',INS.get(y,'')),i=I,**k))

au('A9',3,3,'Choosing a Case Study','Chọn nơi để nghiên cứu','Thảo luận nhóm',"You will hear two geography students, Hannah and Tom, planning an assignment about tourism.",{'H':'uk3','T':'au1'},[
('H',"Right, the tourism assignment. We've got four weeks, and we still haven't settled on a case study."),
('T',"I know. I've narrowed it down to three: the ski resort, the island and the old fishing village."),
('H',"The ski resort was the obvious one to begin with, because there's plenty of data. But three other groups have already chosen it."),
('T',"Then let's rule it out. What about the island?"),
('H',"It looks fascinating, but I contacted the tourist board, and their figures stop at 2016. We'd be relying on statistics that are badly out of date."),
('T',"So, the fishing village. What made you suggest it in the first place?"),
('H',"My aunt lives there, actually, although that isn't the reason. It's that the residents are genuinely divided. Some of them depend on visitors, and others would happily see them go."),
('T',"That's exactly the sort of conflict Professor Lane likes. She complained that last year's essays were too one-sided."),
('H',"Did she? I'd heard they were too long."),
('T',"No, it was definitely the lack of balance. So how do we collect the evidence? A questionnaire?"),
('H',"I was going to propose that, but people there have had three in the past year. They're fed up with them. I'd rather conduct interviews, perhaps ten, face to face."),
('T',"Ten sounds realistic. We'd need a mixture, though: shop owners, fishermen, teenagers, people who've recently moved there."),
('H',"Teenagers are a good idea. I hadn't considered them. They're the ones who'll have to leave if house prices keep rising."),
('T',"And we should get permission before we record anybody."),
('H',"Of course. The university has a standard form. I'll print some copies."),
('T',"What about photographs? I could take some in July and again in November, to show how seasonal the place is."),
('H',"The assignment's due in four weeks, Tom."),
('T',"Ah. True. Then we could ask the local museum for old ones, and compare then and now."),
('H',"Much better. Now, the part that worries me is the analysis. I'm comfortable talking to people, but I've no idea how to turn it into a chart."),
('T',"Leave that to me. I did a course on it last term. You can write the introduction, since you know the background."),
('H',"It's a deal. When shall we go?"),
('T',"The cheapest trains are in the middle of the week. Wednesday?"),
('H',"I've got a seminar on Wednesday. Thursday would suit me, as long as we're back by seven."),
('T',"Thursday it is. I'll see to the tickets, and you could ring your aunt. She might know who'd be willing to talk.")],[],
['settle on|phr v|chốt, quyết định chọn','narrow down|phr v|thu hẹp lựa chọn','rule out|phr v|loại bỏ','out of date|adj|lỗi thời','genuinely|adv|thật sự','one-sided|adj|phiến diện','conduct|v|tiến hành','permission|n|sự cho phép','seasonal|adj|theo mùa'])
ex('L51','A9','lmcq','Trắc nghiệm nghe: chọn nơi nghiên cứu',6,[
('Why did they decide against the ski resort?',['There was not enough data.','Other students had chosen it.','It was too far to travel.'],1,'plenty of data là bẫy; lý do nằm sau But.','But three other groups have already chosen it.'),
('What was wrong with the information about the island?',['It was too old.','It was too expensive.','It was too general.'],0,'badly out of date = quá cũ.',"We'd be relying on statistics that are badly out of date."),
("What did Professor Lane criticise in last year's essays?",['They were too long.','They showed only one point of view.','They had no statistics.'],1,'too long là điều Hannah nghe nhầm, Tom đã sửa lại.',"She complained that last year's essays were too one-sided."),
('Why does Hannah prefer not to use a questionnaire?',['The professor advised against it.','It would take too long to write.','Local people are tired of them.'],2,'fed up with = chán ngấy.',"They're fed up with them."),
("What is the problem with Tom's plan for photographs?",['There is not enough time.','He does not have a camera.','The museum will not agree.'],0,'Bốn tuần nữa nộp bài, không đợi tới tháng Mười Một được.',"The assignment's due in four weeks, Tom."),
('When will they travel?',['on Wednesday','on Thursday','at the weekend'],1,'Chờ câu chốt: Thursday it is.','Thursday it is.')])
W3=['Hannah','Tom','both']
ex('L52','A9','who','Ai lo việc gì?',5,[
('visit the village',W3,2,'When shall we go: cả hai cùng đi.',"Thursday would suit me, as long as we're back by seven."),
('print the permission forms',W3,0,"I'll print some copies là lời Hannah.","I'll print some copies."),
('turn the results into charts',W3,1,'Leave that to me: Tom nhận việc.','Leave that to me.'),
('write the introduction',W3,0,'You ở đây là Hannah.','You can write the introduction, since you know the background.'),
('buy the train tickets',W3,1,'see to = lo liệu.',"I'll see to the tickets, and you could ring your aunt."),
('phone a relative',W3,0,'aunt là dì của Hannah.',"I'll see to the tickets, and you could ring your aunt.")],q='Who will do this? Choose Hannah, Tom or both.')
ex('L53','A9','lnote','Ghi chú: kế hoạch nghiên cứu',7,[
('People in the village are ___ about visitors','divided','genuinely divided: chia hai phe.',"It's that the residents are genuinely divided."),
('Professor Lane wants more ___','balance','lack of balance là điều cô chê.','No, it was definitely the lack of balance.'),
('Number of interviews: ___','ten|10','','I\'d rather conduct interviews, perhaps ten, face to face.'),
('Talk to shop owners, fishermen, new residents and ___','teenagers|teens','',"We'd need a mixture, though: shop owners, fishermen, teenagers, people who've recently moved there."),
('They may have to leave because of house ___','prices','house prices keep rising.',"They're the ones who'll have to leave if house prices keep rising."),
('Ask for ___ before recording','permission','','And we should get permission before we record anybody.'),
('Old photographs: ask the local ___','museum','','Then we could ask the local museum for old ones, and compare then and now.'),
('Be back by ___ in the evening','seven|7|7 pm|7 p.m.|7.00','',"Thursday would suit me, as long as we're back by seven.")],limit='ONE WORD AND/OR A NUMBER',head='TOURISM ASSIGNMENT: PLAN',groups=[[0,'The village'],[2,'Interviews'],[6,'Extra evidence'],[7,'The trip']])
ex('L54','A9','para','Cùng nghĩa: nói vòng, nói khéo',6,[
("I've narrowed it down to three: the ski resort, the island and the old fishing village.",['Only three places are still possible.','All three places are too small.','He has already visited three places.'],0,'narrow down: bớt lựa chọn lại.'),
('Some of them depend on visitors, and others would happily see them go.',['All of the residents earn money from tourists.','The visitors are happy when they leave.','Some residents would be glad if the tourists left.'],2,'would happily see them go: mong họ đi cho rồi.'),
("I'd rather conduct interviews, perhaps ten, face to face.",['She would prefer to talk to people in person.','She has already done ten interviews.','She wants to interview people by phone.'],0,'face to face = in person.'),
("They're the ones who'll have to leave if house prices keep rising.",['They want to buy expensive houses.','They may not be able to afford to stay.','They will leave when prices fall.'],1,'Giá nhà tăng thì không ở nổi.'),
("I'm comfortable talking to people, but I've no idea how to turn it into a chart.",['She enjoys making charts.','She is too shy to talk to strangers.','She finds interviews easier than charts.'],2,'comfortable với việc này, no idea với việc kia.'),
("Thursday would suit me, as long as we're back by seven.",['She can go on Thursday if they return by seven.','She will be busy all day on Thursday.','She wants to leave at seven on Thursday.'],0,'as long as = với điều kiện.')])
ex('L55','A9','dict','Chép chính tả: chọn nơi nghiên cứu',8,["We've got four weeks, and we still haven't settled on a case study.","Then let's rule it out.","We'd be relying on statistics that are badly out of date.","It's that the residents are genuinely divided.","Teenagers are a good idea.","And we should get permission before we record anybody.","Now, the part that worries me is the analysis.","She might know who'd be willing to talk."])

au('A10',4,3,'The Box That Changed the World','Cái thùng làm thay đổi thế giới','Bài giảng lịch sử, kinh tế',"You will hear part of a lecture about the history of the shipping container.",{'L':'us3'},[
('L',"Good afternoon. Today I'd like to talk about an object so ordinary that you've probably never given it a second look: the shipping container."),
('L',"Before the 1950s, goods travelled loose. Every sack of coffee and every barrel of oil had to be lifted on board by hand. It was slow, it was dangerous, and a great deal was damaged or stolen. A ship could easily spend as long in the harbour as it did at sea."),
('L',"The man who changed this wasn't a sailor. Malcolm McLean owned a trucking company in North Carolina. His idea was remarkably simple. Instead of unloading a truck and then loading a ship, why not lift the whole body of the truck, with everything still inside, straight onto the deck?"),
('L',"In April 1956, an old oil tanker called the Ideal X left Newark for Houston with fifty-eight metal boxes on board. The shipping industry was not impressed. But look at the figures. Loading loose cargo at that time cost nearly six dollars a ton. With containers, it cost about sixteen cents."),
('L',"You'd expect the whole world to follow immediately. It didn't, and there were two main obstacles. The first was the workers in the ports, who realised that their jobs were at risk. There were long strikes, and they were right to be anxious, because within twenty years most of those jobs had disappeared. The second was size. Every company had its own design, so a box that fitted one ship wouldn't fit another. It took years of argument before the standard lengths of twenty and forty feet were agreed."),
('L',"What finally convinced people was a war. In the late 1960s, the American army had serious trouble supplying its troops in Vietnam. McLean offered to build a container port at Cam Ranh Bay, and supplies that had been delayed for weeks began to arrive on time. On the return journey, rather than sail home empty, his ships called at Japan and filled up with electronics."),
('L',"So what were the consequences? Old ports in the middle of cities, such as London, had no space for enormous cranes, and declined rapidly. New ones grew up in places where land was cheap. And because transport had become so inexpensive, factories no longer had to be near their customers. The shirt you're wearing has probably travelled further than you have."),
('L',"There's a lesson in this for anyone interested in innovation. McLean didn't invent the metal box. People had tried similar things before. What he understood was that the box was useless on its own. The trucks, the cranes, the ships and the ports all had to change together.")],['Marc Levinson, The Box (Princeton University Press)','World Shipping Council, History of Containerization'],
['cargo|n|hàng hoá chuyên chở','harbour|n|bến cảng','remarkably|adv|đáng kinh ngạc','obstacle|n|trở ngại','strike|n|cuộc đình công','standard|adj|tiêu chuẩn','supply|v|tiếp tế','decline|v|sa sút','consequence|n|hệ quả'])
ex('L56','A10','lnote','Ghi chú bài giảng: cái thùng',8,[
('Before the 1950s, goods were loaded by ___','hand','','Every sack of coffee and every barrel of oil had to be lifted on board by hand.'),
('Many goods were broken or ___','stolen','damaged = broken.','It was slow, it was dangerous, and a great deal was damaged or stolen.'),
('McLean owned a ___ company','trucking|truck','','Malcolm McLean owned a trucking company in North Carolina.'),
('The first ship carried ___ boxes','58|fifty-eight|fifty eight','fifty-eight: nghe kỹ, khác eighty-five.','In April 1956, an old oil tanker called the Ideal X left Newark for Houston with fifty-eight metal boxes on board.'),
('Cost of loading a ton: from almost $6 to about ___ cents','16|sixteen','sixTEEN, không phải SIXty.','With containers, it cost about sixteen cents.'),
('Port workers were afraid of losing their ___','jobs','at risk = có thể mất.','The first was the workers in the ports, who realised that their jobs were at risk.'),
('Boxes from different companies were not the same ___','size','','The second was size.'),
('Ships came home with ___ from Japan','electronics','','On the return journey, rather than sail home empty, his ships called at Japan and filled up with electronics.'),
('City ports had no room for big ___','cranes','enormous = big.','Old ports in the middle of cities, such as London, had no space for enormous cranes, and declined rapidly.'),
('New ports were built where ___ was cheap','land','','New ones grew up in places where land was cheap.')],limit='ONE WORD AND/OR A NUMBER',head='THE SHIPPING CONTAINER',groups=[[0,'Before'],[2,'A new idea, 1956'],[5,'Obstacles'],[7,'Success and results']])
ex('L57','A10','lmcq','Trắc nghiệm nghe: cái thùng',7,[
('How long did ships often stay in the harbour before containers?',['only a few hours','about as long as they spent at sea','twice as long as a journey by truck'],1,'as long … as it did at sea.','A ship could easily spend as long in the harbour as it did at sea.'),
("What was McLean's idea?",['to build bigger trucks','to move goods without unpacking them','to use smaller ships'],1,'with everything still inside: để nguyên hàng bên trong.','Instead of unloading a truck and then loading a ship, why not lift the whole body of the truck, with everything still inside, straight onto the deck?'),
('How did the shipping industry react at first?',['It showed little interest.','It was angry.','It copied him at once.'],0,'not impressed: không thấy có gì hay.','The shipping industry was not impressed.'),
('What does the lecturer say about the port workers?',['Their strikes were short.','They found better jobs.','Their fears were justified.'],2,'right to be anxious: lo là đúng.','There were long strikes, and they were right to be anxious, because within twenty years most of those jobs had disappeared.'),
('Why does the lecturer mention a shirt?',['to complain about fashion','to show how far goods now travel','to recommend buying local clothes'],1,'Vận chuyển rẻ nên áo đi xa hơn cả người mặc.',"The shirt you're wearing has probably travelled further than you have."),
('What did McLean understand better than others?',['A whole system had to change.','A stronger box was needed.','People dislike new inventions.'],0,'useless on its own: một mình cái thùng thì vô dụng.','What he understood was that the box was useless on its own.')])
ex('L58','A10','ltwo','Hai trong năm: cái thùng',6,[
('Which TWO things slowed down the spread of containers?',['a lack of ships','opposition from port workers','the price of oil','boxes of different sizes','bad weather'],[1,3],'two main obstacles: người làm ở cảng và kích thước.',"It didn't, and there were two main obstacles. The first was the workers in the ports, who realised that their jobs were at risk."),
('Which TWO results of containers are mentioned?',['Some old ports lost their business.','Clothes became more expensive.','People travelled more by ship.','Factories could be far from their customers.','Trucks were no longer needed.'],[0,3],'declined rapidly; no longer had to be near their customers.','And because transport had become so inexpensive, factories no longer had to be near their customers.')])
ex('L59','A10','para','Cùng nghĩa: cái thùng',6,[
('The shipping industry was not impressed.',['The industry did not think much of the idea.','The industry was very surprised by the idea.','The industry tried to steal the idea.'],0,'not impressed: không coi ra gì.'),
("You'd expect the whole world to follow immediately.",['The whole world followed at once.','It seems natural that everyone would copy it quickly.','Nobody expected it to succeed.'],1,"You'd expect: tưởng là vậy, câu sau mới nói sự thật."),
('It took years of argument before the standard lengths of twenty and forty feet were agreed.',['The two sizes were accepted without difficulty.','People are still arguing about the sizes.','Agreement on the sizes came only after a long time.'],2,'years of argument before … agreed.'),
('On the return journey, rather than sail home empty, his ships called at Japan and filled up with electronics.',['The ships went home with nothing on board.','The ships stopped in Japan to collect goods.','The ships telephoned Japan on the way.'],1,'call at = ghé vào, không phải gọi điện.'),
('And because transport had become so inexpensive, factories no longer had to be near their customers.',['Factories moved closer to their customers.','Factories could now be a long way from buyers.','Factories paid more for transport.'],1,'no longer had to: không còn phải.'),
('What he understood was that the box was useless on its own.',['The box could not work without other changes.','The box was a bad idea.','He made the box by himself.'],0,'on its own: một mình nó.')])
ex('L60','A10','dict','Chép chính tả: cái thùng',8,['Before the 1950s, goods travelled loose.','His idea was remarkably simple.','But look at the figures.','Loading loose cargo at that time cost nearly six dollars a ton.','What finally convinced people was a war.','So what were the consequences?','New ones grew up in places where land was cheap.','People had tried similar things before.'])

au('A11',3,4,'Revising a Dissertation','Sửa luận văn cùng cô hướng dẫn','Trao đổi học thuật',"You will hear a student called Daniel discussing the draft of his dissertation with his supervisor, Doctor Keane.",{'K':'ie3','D':'uk6'},[
('K',"Come in, Daniel. I've been through your draft on open-plan offices, and there's a great deal to admire in it."),
('D',"That's a relief. I was half expecting you to tell me to start from scratch."),
('K',"Far from it. The fieldwork is meticulous. My reservations are mostly to do with the literature review, which reads like an inventory. You list forty studies without ever telling us which of them you find persuasive."),
('D',"I suppose I was reluctant to criticise people who know far more than I do."),
('K',"That's understandable, but you're entitled to a view. Prune it ruthlessly. Fifteen studies, properly scrutinised, would carry more weight."),
('D',"And the findings? I was taken aback by them, to be honest. I'd assumed that noise would be the principal grievance."),
('K',"Whereas your participants barely mentioned the volume."),
('D',"Exactly. What wore them down was overhearing conversations they couldn't ignore. Half a phone call is apparently far more distracting than a whole one, because you can't help filling in the gaps."),
('K',"It's the most original thing in the dissertation, and you've buried it on page 62. Bring it forward."),
('D',"Right. Do you think the sample is adequate? I only managed twenty-three interviews."),
('K',"For a study of this kind, it's perfectly respectable. What an examiner might seize on is that every one of them worked for the same firm."),
('D',"Could I recruit a few from elsewhere?"),
('K',"At this stage I'd advise against it. You'd be opening a can of worms. Simply acknowledge the limitation, and be candid about what it implies."),
('D',"All right. There's also the matter of the headphones. Several people told me they wore them with nothing playing, purely as a deterrent."),
('K',"I laughed out loud at that. Keep it, by all means, but resist the temptation to generalise. Three people is an anecdote, not a trend."),
('D',"Fair point. And the recommendations? I've suggested that firms bring back private offices."),
('K',"Which is tantamount to asking them to double their rent. They'll dismiss it out of hand. Is there nothing more modest that your evidence would support?"),
('D',"Well, a handful of quiet rooms, perhaps, that people could book at short notice."),
('K',"Now that's feasible. When could you let me have a revised version?"),
('D',"I'd pencilled in the end of the month, but given how much there is to prune, would the tenth be acceptable?"),
('K',"The tenth is fine, provided it isn't the eleventh. I'm abroad from then on, and I'm notoriously bad at answering emails.")],[],
['from scratch|phr|lại từ đầu','meticulous|adj|tỉ mỉ','reservation|n|điều còn băn khoăn','ruthlessly|adv|không nương tay','taken aback|phr|sửng sốt','grievance|n|điều bất bình','candid|adj|thẳng thắn','deterrent|n|thứ khiến người khác ngại','tantamount to|phr|chẳng khác nào','feasible|adj|khả thi'])
ex('L61','A11','lmcq','Trắc nghiệm nghe: sửa luận văn',8,[
('What had Daniel been afraid of?',['having to begin again','losing his data','failing his exam'],0,'from scratch = lại từ đầu.','I was half expecting you to tell me to start from scratch.'),
('What is wrong with the literature review?',['It leaves out important studies.','It lists studies without judging them.','It is too critical of other researchers.'],1,'like an inventory: như bản kê hàng.','My reservations are mostly to do with the literature review, which reads like an inventory. You list forty studies without ever telling us which of them you find persuasive.'),
('What surprised Daniel about his results?',['People enjoyed the noise.','People complained about their managers.','People hardly mentioned how loud the office was.'],2,'barely mentioned the volume.','Whereas your participants barely mentioned the volume.'),
('Which weakness might an examiner point out?',['There were too few interviews.','Everyone came from one company.','The questions were unclear.'],1,'Cỡ mẫu thì perfectly respectable; điểm yếu là the same firm.','What an examiner might seize on is that every one of them worked for the same firm.'),
('What does Dr Keane say about the story of the headphones?',['He should not make too much of it.','He should remove it.','He should find out if it is true.'],0,'resist the temptation to generalise.','Keep it, by all means, but resist the temptation to generalise.'),
('What does she think of the idea of private offices?',['It is original.','It is unrealistic.','It is already common.'],1,'dismiss it out of hand: gạt đi ngay.',"They'll dismiss it out of hand.")])
ex('L62','A11','lnote','Ghi chú: những chỗ phải sửa',8,[
('Literature review: cut to ___ studies','15|fifteen','forty là con số hiện tại.','Fifteen studies, properly scrutinised, would carry more weight.'),
('Best finding is hidden on page ___','62|sixty-two|sixty two','',"It's the most original thing in the dissertation, and you've buried it on page 62."),
('Most annoying: hearing half a phone ___','call','',"Half a phone call is apparently far more distracting than a whole one, because you can't help filling in the gaps."),
('Interviews so far: ___','23|twenty-three|twenty three','','I only managed twenty-three interviews.'),
('Admit the ___ of using one company','limitation','acknowledge = admit.','Simply acknowledge the limitation, and be candid about what it implies.'),
('Headphones: an ___ , not a trend','anecdote','anecdote: chuyện kể lẻ tẻ.','Three people is an anecdote, not a trend.'),
('Suggest quiet ___ that staff can book','rooms','','Well, a handful of quiet rooms, perhaps, that people could book at short notice.'),
('New version by the ___','tenth|10th|10','end of the month là hạn cũ.','The tenth is fine, provided it isn\'t the eleventh.')],limit='ONE WORD AND/OR A NUMBER',head='DISSERTATION: POINTS TO REVISE',groups=[[0,'Structure'],[2,'Findings'],[6,'Recommendation and deadline']])
ex('L63','A11','para','Cùng nghĩa: thành ngữ band 8',6,[
("You'd be opening a can of worms.",['You would create a lot of new problems.','You would find better evidence.','You would need special equipment.'],0,'open a can of worms: rước thêm rắc rối.'),
("They'll dismiss it out of hand.",['They will discuss it for a long time.','They will reject it immediately.','They will ask someone else to do it.'],1,'out of hand: ngay lập tức, không cần nghĩ.'),
('I was taken aback by them, to be honest.',['He was pleased with the results.','He did not believe the results.','He was surprised by the results.'],2,'taken aback = surprised.'),
("What wore them down was overhearing conversations they couldn't ignore.",["Hearing other people's talk made them tired.",'They enjoyed listening to their colleagues.','Nobody wanted to talk to them.'],0,'wear someone down: làm mệt mỏi dần.'),
('Which is tantamount to asking them to double their rent.',['It would make their rent cheaper.','It is as unwelcome as asking them to pay twice the rent.','They have asked for a bigger office.'],1,'tantamount to: chẳng khác nào.'),
("I'd pencilled in the end of the month, but given how much there is to prune, would the tenth be acceptable?",['He would like more time than he had planned.','He has already finished.','He wants to write with a pencil.'],0,'pencil in: tạm định một ngày, chưa chắc.')])
ex('L64','A11','ltwo','Hai trong năm: lời khuyên của cô Keane',6,[
('Which TWO things does Dr Keane praise?',['the fieldwork','the literature review','the discovery about overheard conversations','the recommendation about offices','the length of the draft'],[0,2],'meticulous; the most original thing.','The fieldwork is meticulous.'),
('Which TWO things does she advise Daniel not to do?',['mention that he used one company','interview more people now','leave the country','draw a big conclusion from three people','offer quiet rooms'],[1,3],"I'd advise against it; resist the temptation to generalise.","At this stage I'd advise against it.")])
ex('L65','A11','dict','Chép chính tả: sửa luận văn',9,['The fieldwork is meticulous.','I suppose I was reluctant to criticise people who know far more than I do.','Prune it ruthlessly.',"I'd assumed that noise would be the principal grievance.",'Do you think the sample is adequate?','Simply acknowledge the limitation, and be candid about what it implies.','Three people is an anecdote, not a trend.',"Now that's feasible."])

au('A12',4,4,'Who Owns the Commons?','Của chung thì ai giữ?','Bài giảng kinh tế, xã hội',"You will hear part of a lecture about how communities look after shared resources.",{'L':'co1'},[
('L',"Good morning. In 1968 the biologist Garrett Hardin published an essay that was to become one of the most cited in the social sciences. He invited his readers to picture a pasture open to all. Each herdsman, being rational, adds another animal, and then another, since he reaps the whole of the benefit but shares the cost with everybody else. Sooner or later the grass is exhausted. Hardin called this the tragedy of the commons, and he maintained that there were only two remedies: put the resource in private hands, or place it under the control of the state."),
('L',"It's an elegant argument, and for a generation it went virtually unchallenged. There was just one snag. Hardin's pasture was imaginary, and few people had taken the trouble to find out how real communities behave."),
('L',"That was the contribution of Elinor Ostrom, a political scientist who, in 2009, became the first woman to be awarded the Nobel Prize in economics. Rather than theorise, she assembled evidence from hundreds of real cases. In one Swiss village, for instance, farmers have shared their mountain meadows for centuries. A regulation dating from 1517 stipulates that nobody may send more cows up the mountain than he can feed through the winter. In Valencia, in Spain, disputes over water are still settled by a court of farmers that convenes every Thursday outside the cathedral. There are no lawyers and no paperwork, and hardly anybody ignores its verdicts."),
('L',"From cases such as these, Ostrom distilled a set of principles. Boundaries must be unambiguous: everyone should know who is entitled to use the resource. The rules must suit local conditions, and those affected by them must have a say in changing them. Somebody has to keep watch, preferably the users themselves. And, perhaps most intriguingly, punishments should be mild at first, and become harsher only if the offence is repeated. A neighbour who has made a mistake needs a reminder, not ruin."),
('L',"Now, she was scrupulous about the limits of her findings. Small, stable communities, whose members expect to go on living side by side, have a considerable advantage. Whether the same principles can be scaled up to the oceans or the atmosphere remains, to put it mildly, contentious."),
('L',"Nevertheless, her work is a salutary corrective. Hardin presumed that people were prisoners of their circumstances. Ostrom demonstrated that, given the opportunity to talk to one another, they are often capable of redesigning the prison.")],['Garrett Hardin, The Tragedy of the Commons (Science, 1968)','Elinor Ostrom, Governing the Commons (Cambridge University Press, 1990)','NobelPrize.org, Elinor Ostrom (2009)'],
['reap|v|gặt hái','exhausted|adj|cạn kiệt','remedy|n|cách chữa','snag|n|chỗ vướng','stipulate|v|quy định rõ','convene|v|nhóm họp','unambiguous|adj|rõ ràng, không mập mờ','scrupulous|adj|cẩn trọng, ngay thẳng','contentious|adj|gây tranh cãi','salutary|adj|bổ ích dù khó nghe'])
ex('L66','A12','lnote','Ghi chú bài giảng: của chung',9,[
('Hardin asked readers to imagine a ___ that anyone could use','pasture','','He invited his readers to picture a pasture open to all.'),
('Each user takes all the benefit but shares the ___','cost','','Each herdsman, being rational, adds another animal, and then another, since he reaps the whole of the benefit but shares the cost with everybody else.'),
('His answers: private owners or the ___','state','','Hardin called this the tragedy of the commons, and he maintained that there were only two remedies: put the resource in private hands, or place it under the control of the state.'),
('Swiss rule: only as many cows as you can feed in ___','winter','','A regulation dating from 1517 stipulates that nobody may send more cows up the mountain than he can feed through the winter.'),
("Valencia: a farmers' court meets every ___",'Thursday','convene = họp.','In Valencia, in Spain, disputes over water are still settled by a court of farmers that convenes every Thursday outside the cathedral.'),
('The court has no ___ and no paperwork','lawyers','','There are no lawyers and no paperwork, and hardly anybody ignores its verdicts.'),
('It must be clear who may use the ___','resource','','Boundaries must be unambiguous: everyone should know who is entitled to use the resource.'),
('Rules must suit ___ conditions','local','','The rules must suit local conditions, and those affected by them must have a say in changing them.'),
('___ should be mild at first','punishments|punishment','','And, perhaps most intriguingly, punishments should be mild at first, and become harsher only if the offence is repeated.'),
('Easier in small, ___ communities','stable','','Small, stable communities, whose members expect to go on living side by side, have a considerable advantage.')],limit='ONE WORD ONLY',head='WHO OWNS THE COMMONS?',groups=[[0,'Hardin, 1968'],[3,'Ostrom: real cases'],[6,'Her principles'],[9,'Limits']],q='Complete the notes. Write ONE WORD ONLY for each answer.')
ex('L67','A12','lmcq','Trắc nghiệm nghe: của chung',8,[
("What was the weakness of Hardin's argument?",['It was hard to understand.','It was based on an imaginary case.','It was quickly forgotten.'],1,'snag = chỗ vướng.',"Hardin's pasture was imaginary, and few people had taken the trouble to find out how real communities behave."),
("How was Ostrom's approach different?",['She studied real examples.','She used only mathematics.','She worked for the government.'],0,'Rather than theorise: thay vì lý thuyết suông.','Rather than theorise, she assembled evidence from hundreds of real cases.'),
("What does the lecturer say about the court's decisions?",['They are written by lawyers.','They are published every week.','They are nearly always obeyed.'],2,'hardly anybody ignores = hầu như ai cũng nghe theo.','There are no lawyers and no paperwork, and hardly anybody ignores its verdicts.'),
('Which principle does the lecturer find most interesting?',['clear boundaries','punishments that increase slowly','rules made by outsiders'],1,'perhaps most intriguingly đi ngay trước ý này.','And, perhaps most intriguingly, punishments should be mild at first, and become harsher only if the offence is repeated.'),
('What is said about using the principles for the oceans?',['People strongly disagree about it.','It has already worked.','Ostrom was against it.'],0,'contentious = gây tranh cãi.','Whether the same principles can be scaled up to the oceans or the atmosphere remains, to put it mildly, contentious.'),
("What is the lecturer's opinion of Ostrom's work?",['It is out of date.','It is a healthy challenge to an old idea.','It is too optimistic to be useful.'],1,'salutary corrective: lời nhắc bổ ích.','Nevertheless, her work is a salutary corrective.')])
ex('L68','A12','ltwo','Hai trong năm: của chung',6,[
('Which TWO solutions did Hardin think were possible?',['private ownership','fewer farmers','discussion between neighbours','control by the state','a court of farmers'],[0,3],'only two remedies.','Hardin called this the tragedy of the commons, and he maintained that there were only two remedies: put the resource in private hands, or place it under the control of the state.'),
('Which TWO things help a community to share well, according to Ostrom?',['heavy punishment for a first mistake','users who can help to change the rules','rules copied from other places','users who watch over the resource themselves','a large and changing population'],[1,3],'have a say; keep watch, preferably the users themselves.','The rules must suit local conditions, and those affected by them must have a say in changing them. Somebody has to keep watch, preferably the users themselves.')])
ex('L69','A12','para','Cùng nghĩa: câu dài band 8',7,[
('Sooner or later the grass is exhausted.',['In the end there is no grass left.','The animals become tired.','The grass grows more quickly.'],0,'exhausted nói về tài nguyên: cạn sạch.'),
("It's an elegant argument, and for a generation it went virtually unchallenged.",['Young people argued about it.','For many years almost nobody questioned it.','It was soon proved wrong.'],1,'virtually unchallenged: gần như không ai cãi lại.'),
('A neighbour who has made a mistake needs a reminder, not ruin.',['Small mistakes should not be punished too hard.','Neighbours should never make mistakes.','Neighbours forget the rules easily.'],0,'reminder: lời nhắc; ruin: sạt nghiệp.'),
('Now, she was scrupulous about the limits of her findings.',['She hid the problems in her research.','She set no limits on her research.','She was careful to say where her ideas might not work.'],2,'scrupulous: rất cẩn trọng, thành thật.'),
('Hardin presumed that people were prisoners of their circumstances.',['Hardin thought people could not escape their situation.','Hardin studied people in prison.','Hardin wanted more people to go to prison.'],0,'prisoners ở đây là nói bóng.'),
('Whether the same principles can be scaled up to the oceans or the atmosphere remains, to put it mildly, contentious.',['Everyone agrees that they work for the oceans.','It is very uncertain whether they work on a large scale.','The oceans are too dangerous to study.'],1,'scale up: áp dụng ở quy mô lớn; to put it mildly: nói nhẹ thì vậy.')])
ex('L70','A12','dict','Chép chính tả: của chung',9,['He invited his readers to picture a pasture open to all.','There was just one snag.','Rather than theorise, she assembled evidence from hundreds of real cases.','From cases such as these, Ostrom distilled a set of principles.','Somebody has to keep watch, preferably the users themselves.','A neighbour who has made a mistake needs a reminder, not ruin.','Now, she was scrupulous about the limits of her findings.','Nevertheless, her work is a salutary corrective.'])
if __name__=='__main__':
    for k,a in L.items(): print(k,sum(len(x[1].split()) for x in a['lines']),'từ')
    for e in E:
        T=' '.join(x[1] for x in L[e['on']]['lines'])
        for i in e['i']:
            if i['ev'] not in T: print('ev?',e['id'],i['ev'])
            if e['y'] in('lmcq','para','who') and not 0<=i['a']<len(i['o']): print('a?',e['id'])
    print(len(E),'bài',sum(len(e['i']) for e in E),'câu')
