from base import *
passage('P5',2,'The Psychology of the Queue','Tâm lý của việc xếp hàng','Tâm lý, đời sống',[
('A',"Waiting in line is one of the most ordinary things we do, and one of the most hated. By some estimates, a person may spend a year or two of life standing in queues. For more than a century engineers have tried to make them shorter. The science began in Copenhagen, where A. K. Erlang, a Danish mathematician, was asked how many telephone lines a city needed so that callers would not have to wait too long. His answer, published in 1909, became the basis of what is now known as queueing theory, and it is still used to plan everything from hospital beds to internet traffic."),
('B',"Mathematics, however, can only tell us how long people wait, not how they feel about it. This became clear at an airport in Houston, in the United States, where passengers kept complaining about the time it took to get their bags. The managers hired more baggage handlers, and the average wait fell to eight minutes, which is normal for the industry. The complaints continued. Then somebody noticed that passengers needed only one minute to walk to the baggage hall and spent the other seven standing still. So the managers did something odd: they moved the arrival gates further away. Passengers now had to walk six times as far, and the complaints almost disappeared."),
('C',"The lesson is that time with nothing to do feels longer than time that is filled. Office buildings discovered this long ago. When people grumbled about slow lifts, owners put mirrors beside the doors. The lifts were no faster, but now people could fix their hair or quietly look at one another, and they stopped noticing the delay. The magazines in a dentist's waiting room and the small items for sale beside a supermarket till do the same job, although the second also makes money for the shop."),
('D',"Not knowing is another enemy. A wait of unknown length seems to last for ever, while a sign saying 'Bus in 6 minutes' calms us down, even though six minutes is quite a long time. Theme parks go one step further. The waiting times they display are often longer than the real ones, so visitors who expected forty-five minutes and waited thirty-five walk onto the ride feeling lucky."),
('E',"What angers people most, though, is unfairness. Studies of queues have found that many customers would rather wait longer in a line where everyone is served in order than risk seeing a later arrival served first. That is why banks and airports often use one long line that feeds several desks. It can look frightening, but nobody can choose the wrong line, because there is only one."),
('F',"Some businesses are now trying to remove the queue altogether. You order on your phone, wander off and come back when a message arrives. This is surely progress, but I suspect that something will be lost. A queue is one of the few places where a manager and a cleaner are treated in exactly the same way. A society that can stand in line politely has already learned something important about living together.")],
['The New York Times (Why Waiting Is Torture), trích trên trang của Association for Psychological Science','CNN Style (The design of waiting lines)'])

ex('R21','P5','info','Radar quét đoạn: chuyện xếp hàng',2,8,"Which paragraph, A–F, contains the following information?",
 mt(("an example of something that keeps people busy and also earns money",'C',"although the second also makes money for the shop",'earns money = makes money: quầy đồ nhỏ cạnh máy tính tiền.'),
    ("a reason why one line may be better than several",'E',"nobody can choose the wrong line, because there is only one",'Lý do: không ai chọn nhầm hàng.'),
    ("a claim that queues teach a useful social lesson",'F',"has already learned something important about living together",'social lesson = living together.'),
    ("work done to improve an early communication system",'A',"how many telephone lines a city needed",'communication system = điện thoại.'),
    ("a case in which people were told to expect a longer wait than they really had",'D',"The waiting times they display are often longer than the real ones",'Công viên giải trí báo giờ chờ dài hơn thật.'),
    ("a solution that made people walk more",'B',"Passengers now had to walk six times as far",'walk more = walk six times as far.')),
 letters='ABCDEF')

ex('R22','P5','mcq','Trắc nghiệm: vì sao ta ghét chờ?',2,8,"Choose the correct letter, A, B, C or D.",
 mc(("Erlang's work was first done in order to help",["hospitals.","airports.","telephone users.","bus companies."],2,"so that callers would not have to wait too long",'callers = telephone users. Bệnh viện là ứng dụng về sau.'),
    ("What happened after the Houston airport hired more baggage handlers?",["The complaints stopped.","Bags arrived sooner, but people were still unhappy.","Passengers had to walk further.","The wait became longer than at other airports."],1,"the average wait fell to eight minutes, which is normal for the industry. The complaints continued",'C là việc xảy ra sau đó, không phải do thuê thêm người.'),
    ("Mirrors were put beside lifts in order to",["make the hall look bigger.","give people something to do.","help people find the lift.","make the lifts work faster."],1,"now people could fix their hair or quietly look at one another",'Có việc để làm nên quên thời gian chờ.'),
    ("Theme parks show waiting times that are too long because they want visitors to",["choose a different ride.","buy food while they wait.","feel pleased when the wait is shorter.","come back on another day."],2,"walk onto the ride feeling lucky",'feel pleased = feeling lucky.'),
    ("What does the writer think about ordering by phone instead of queueing?",["It is useful, but something may be lost.","It is too expensive for small shops.","It will never be popular.","It is better in every way."],0,"This is surely progress, but I suspect that something will be lost",'progress = useful. D bị loại vì có chữ but.')))

ex('R23','P5','ends','Xưởng ghép vế câu: xếp hàng',2,7,"Complete each sentence with the correct ending, A–H, below.",
 mt(("Queueing theory is still used",'E',"it is still used to plan everything from hospital beds to internet traffic",'services such as hospitals and computer networks = hospital beds, internet traffic.'),
    ("A wait seems shorter",'B',"time with nothing to do feels longer than time that is filled",'Đảo chiều câu gốc: có việc làm thì thấy ngắn hơn.'),
    ("A sign showing when the next bus will come",'G',"a sign saying 'Bus in 6 minutes' calms us down",'calms us down = makes people feel more relaxed.'),
    ("Many customers will accept a longer wait",'A',"would rather wait longer in a line where everyone is served in order",'served in order = no one goes before their turn.'),
    ("Using one line for several desks",'D',"nobody can choose the wrong line",'cannot make a bad choice = nobody can choose the wrong line.')),
 bank=[('A','if they are sure that no one will go before their turn.'),('B','when people have something to do.'),('C','because they want to save money.'),('D','means that people cannot make a bad choice.'),('E','to plan services such as hospitals and computer networks.'),('F','so that staff can take longer breaks.'),('G','makes people feel more relaxed.'),('H','to make visitors spend more in the shop.')])

ex('R24','P5','ynng','Ý người viết: xếp hàng',2,8,"Do the following statements agree with the views of the writer? Write YES, NO or NOT GIVEN.",
 tf(("Mathematics alone cannot explain how people feel in a queue.",'Y',"can only tell us how long people wait, not how they feel about it",'Khớp với câu đầu đoạn B.'),
    ("What the Houston managers did was a strange idea.",'Y',"So the managers did something odd",'strange = odd.'),
    ("Theme parks should be punished for showing the wrong waiting times.",'NG',"The waiting times they display are often longer than the real ones",'Người viết kể lại, không nói nên phạt hay không.'),
    ("Six minutes is a short time to wait for a bus.",'N',"even though six minutes is quite a long time",'Người viết cho là khá lâu.'),
    ("Ordering by phone is an improvement on queueing in every way.",'N',"but I suspect that something will be lost",'in every way là quá tuyệt đối, vì vẫn mất đi điều gì đó.'),
    ("People in big cities are more patient than people in the countryside.",'NG',"A society that can stand in line politely",'Không có so sánh thành thị với nông thôn.'),
    ("In a queue, people with different jobs are equal.",'Y',"a manager and a cleaner are treated in exactly the same way",'equal = treated in exactly the same way.')))

ex('R25','P5','two','Hai trong năm: xếp hàng',2,7,"Choose TWO letters, A–E, for each question.",
 [dict(q="Which TWO things made waiting feel shorter, according to the passage?",o=["a longer walk to the baggage hall","music inside the lift","mirrors near the lift doors","free food in the queue","faster lifts"],a=[0,2],ev="owners put mirrors beside the doors",why='Đi bộ xa hơn (đoạn B) và gương (đoạn C). E sai vì The lifts were no faster.'),
  dict(q="Which TWO statements about queues does the writer make?",o=["People prefer a short unfair queue to a long fair one.","Not knowing how long a wait will be makes it feel worse.","Queues are more common in rich countries.","Some businesses let customers wait somewhere else.","Erlang built the first telephone exchange."],a=[1,3],ev="A wait of unknown length seems to last for ever",why='B ở đoạn D; D ở đoạn F: wander off and come back. A nói ngược đoạn E.'),
  dict(q="Which TWO actions did the managers of the Houston airport take?",o=["They gave passengers their money back.","They employed more workers.","They closed the baggage hall.","They changed the place where passengers arrived.","They asked passengers to carry their own bags."],a=[1,3],ev="they moved the arrival gates further away",why='employed = hired; the place where passengers arrived = arrival gates.')])

passage('P6',2,'Ten Thousand Steps: Where Did the Number Come From?','Mười nghìn bước: con số từ đâu ra?','Sức khoẻ',[
('A',"Ask anyone with a fitness tracker how far a healthy person should walk, and the reply will probably be 'ten thousand steps a day'. The figure is so familiar that most people assume a doctor invented it. In fact it began as the name of a product. In 1965 a Japanese company, Yamasa, sold a small machine for counting steps and called it the manpo-kei, or 'ten-thousand-step meter'. It was a good name for selling a product. It was easy to remember, and in Japanese writing the sign for 10,000 looks a little like a person walking."),
('B',"For decades hardly anyone tested the number. One of the first to look at real lives was David Bassett, of the University of Tennessee, who asked a farming community in Canada to wear step counters for a week. These families belong to the Old Order Amish, who avoid cars and most modern machines. The men walked more than 18,000 steps a day and the women about 14,000, and very few of them were seriously overweight. Compared with people who sit in offices, Bassett's farmers seemed to live in another world."),
('C',"But how many steps are enough? In 2019 I-Min Lee, of Harvard Medical School, published a study of nearly 17,000 older women, whose average age was 72. Those who took about 4,400 steps a day were far less likely to die during the next four years than those who took 2,700. The benefit grew up to roughly 7,500 steps and then stayed the same. A study of this kind, Lee's team admitted, cannot prove that walking was the cause: healthier people may simply walk more."),
('D',"A much larger review appeared in 2025. Melody Ding, of the University of Sydney, and her colleagues combined the results of 57 studies from more than ten countries. Compared with people who took only 2,000 steps, those who reached 7,000 had a much lower risk of early death, heart disease and depression. Ding's team described 7,000 as a more realistic target for people who are not very active, and added that anyone who already does 10,000 should carry on."),
('E',"So the famous number is not wrong, only higher than most of us need. The people with the most to gain are those who hardly move at all, and for them the best advice is also the simplest: whatever you do now, do a little more. An extra thousand steps takes only about ten minutes. Get off the bus one stop early, use the stairs and walk to the shop, and you are already there.")],
['Harvard Health Publishing','PubMed: Bassett và cộng sự 2004; Ding và cộng sự 2025','University of Sydney News, 24/7/2025'])

ex('R26','P6','feat','Ai nói gì: mười nghìn bước',2,8,"Match each statement with the correct person or company, A–D. You may use any letter more than once.",
 mt(("used a number that would be easy to remember",'A',"It was easy to remember",'Công ty chọn tên để bán hàng.'),
    ("studied people who live without modern machines",'B',"who avoid cars and most modern machines",'Cộng đồng Amish trong nghiên cứu của Bassett.'),
    ("put together the findings of many earlier studies",'D',"combined the results of 57 studies",'put together = combined; findings = results.'),
    ("looked only at women in later life",'C',"a study of nearly 17,000 older women",'in later life = older.'),
    ("said that people who already walk a lot should not stop",'D',"anyone who already does 10,000 should carry on",'should not stop = should carry on.'),
    ("accepted that the results did not show a clear cause",'C',"cannot prove that walking was the cause",'accepted = admitted; did not show = cannot prove.'),
    ("found that men walked more than women",'B',"The men walked more than 18,000 steps a day and the women about 14,000",'So hai con số trong đoạn B.')),
 bank=[('A','Yamasa'),('B','David Bassett'),('C','I-Min Lee'),('D','Melody Ding')])

ex('R27','P6','summ','Tóm tắt: bao nhiêu bước là đủ?',2,7,"Complete the summary. Write ONE WORD AND/OR A NUMBER from the passage for each answer.",
 gp(("The target of 10,000 steps was not invented by a ___ .",'doctor',"most people assume a doctor invented it. In fact",'In fact báo hiệu điều người ta tưởng là sai.'),
    ("It came from the ___ of a Japanese product sold in 1965.",'name',"it began as the name of a product",'came from = began as.'),
    ("In 2019 a study of older women found that those who walked 4,400 steps a day were less likely to die than those who walked only ___ ,",'2,700|2700',"than those who took 2,700",'Hai con số trong một câu, chọn số nhỏ.'),
    ("but that there was no extra benefit after about ___ steps.",'7,500|7500',"The benefit grew up to roughly 7,500 steps and then stayed the same",'no extra benefit = stayed the same.'),
    ("A review of 57 studies later suggested that ___ steps",'7,000|7000',"those who reached 7,000 had a much lower risk",'Con số của năm 2025.'),
    ("was a more ___ target for people who are not very active.",'realistic',"a more realistic target",'a more + tính từ + danh từ.'),
    ("The people who can gain the most are those who hardly ___ .",'move',"those who hardly move at all",'hardly + động từ: hầu như không.')),
 limit='ONE WORD AND/OR A NUMBER',summary=True)

ex('R28','P6','mcqx','Săn bẫy đáp án: vì sao đáp án kia sai?',2,9,"Choose the correct letter, A–D. Then read why each of the other answers is a trap.",
 [dict(q="Why did the company choose the number 10,000?",o=["Doctors recommended it.","It was easy to remember.","Most Japanese people walked that far.","The machine could not count any higher."],a=1,ev="It was easy to remember",why='Đúng ý trong bài.',x=["Ngược ý: bài nói người ta tưởng bác sĩ nghĩ ra, In fact thì không phải.","","Không có trong bài.","Không có trong bài."]),
  dict(q="What did Bassett find out about the farming community?",o=["Nobody there was overweight.","The men walked more than the women.","They wore step counters for a year.","They walked about as much as office workers."],a=1,ev="The men walked more than 18,000 steps a day and the women about 14,000",why='18.000 so với 14.000.',x=["Quá tuyệt đối: bài nói very few, không phải nobody.","","Sai số liệu: for a week.","Ngược ý: họ như sống ở another world."]),
  dict(q="What does the passage say about the older women in the 2019 study?",o=["More than 7,500 steps gave them no further benefit.","They were asked to walk 10,000 steps a day.","The study proved that walking makes people live longer.","Most of them died within four years."],a=0,ev="The benefit grew up to roughly 7,500 steps and then stayed the same",why='no further benefit = stayed the same.',x=["","Đúng số, sai ý: bài không nói họ được yêu cầu đi 10.000 bước.","Ngược ý: cannot prove that walking was the cause.","Đúng từ, sai ý: bài nói ít khả năng chết hơn trong bốn năm sau đó."]),
  dict(q="How was the 2025 review different from the 2019 study?",o=["It used results from several countries.","It looked only at young people.","It told people to stop at 7,000 steps.","It found no link between walking and health."],a=0,ev="57 studies from more than ten countries",why='several countries = more than ten countries.',x=["","Không có trong bài.","Ngược ý: ai đi được 10.000 thì cứ tiếp tục.","Ngược ý: a much lower risk."]),
  dict(q="What is the writer's advice in the last paragraph?",o=["Buy a better step counter.","Never take the bus.","Do a little more than you do now.","Walk 10,000 steps or do nothing."],a=2,ev="whatever you do now, do a little more",why='Khớp ý câu khuyên.',x=["Không có trong bài.","Quá tuyệt đối: chỉ khuyên xuống xe sớm một trạm.","","Ngược ý: thêm chút nào tốt chút đó."])])

ex('R29','P6','tfng','Thám tử T/F/NG: bước chân',2,8,"Do the following statements agree with the information in the passage? Write TRUE, FALSE or NOT GIVEN.",
 tf(("The manpo-kei was the first machine that could count steps.",'NG',"sold a small machine for counting steps",'Bài không nói nó là máy đầu tiên.'),
    ("The families in Bassett's study used cars every day.",'F',"who avoid cars and most modern machines",'avoid cars trái với used cars every day.'),
    ("The average age of the women in Lee's study was over 70.",'T',"whose average age was 72",'72 > 70.'),
    ("In Lee's study, 10,000 steps a day was clearly better than 7,500.",'F',"up to roughly 7,500 steps and then stayed the same",'Sau 7.500 bước lợi ích giữ nguyên.'),
    ("Ding's review used the results of more than fifty studies.",'T',"combined the results of 57 studies",'57 > 50.'),
    ("All of Ding's colleagues work in Australia.",'NG',"Melody Ding, of the University of Sydney, and her colleagues",'Chỉ biết Ding ở Sydney.'),
    ("Walking an extra thousand steps takes about ten minutes.",'T',"An extra thousand steps takes only about ten minutes",'Khớp ý.')))

passage('P7',3,'Cities That Drink the Rain','Những thành phố biết uống mưa','Đô thị, môi trường',[
('A',"For most of the twentieth century, engineers treated rain as an enemy. The aim was to get it out of the city as fast as possible: down a drain, along a concrete channel and into the sea. The system worked well enough while cities were small and storms were predictable. Today neither is true. Roads, roofs and car parks have sealed the ground, so water that once sank into the soil now races across the surface, and storms that used to come once in fifty years are arriving far more often."),
('B',"The Chinese landscape architect Kongjian Yu, who died in 2025, spent much of his career arguing that this approach was a mistake. When he was ten, he fell into a flooded river near his village and saved himself by holding on to the willow branches that hung over the bank. He often told this story to make a point: a river with smooth concrete walls would have offered him nothing to hold. A city, he believed, should not push water away but behave like a sponge. It should soak up rain when there is too much, clean it, store it and release it slowly when it is needed."),
('C',"The tools are surprisingly simple. Ordinary paving is replaced with bricks that let water through. Flat roofs are covered with soil and plants. Strips of garden beside the road are dug slightly lower than the street, so that rain flows into them rather than into the drains. On a larger scale, parks are designed to flood. In dry weather they are full of walkers and children; after a storm they become shallow lakes for a few days, and nobody's house gets wet."),
('D',"In 2015 China chose sixteen cities to test the idea, and many more soon followed. The government's target is ambitious: by 2030, four-fifths of urban areas should be able to absorb or reuse seventy per cent of the rain that falls on them. Similar projects, under different names, can be found in Copenhagen, Rotterdam and New York. Supporters point out that the benefits go beyond flooding. Trees and ponds cool the streets in summer, birds return, and people who live near a park tend to take more exercise."),
('E',"Critics are not convinced. They point to Zhengzhou, a city that spent billions on sponge projects and yet was struck by a terrible flood in July 2021, when almost a year's rain fell in three days and hundreds of people died. To blame the sponge idea for this disaster, however, is unfair. No system on earth could have swallowed so much water so quickly, and an official inquiry later found that over half of the money had gone on landscaping instead of drainage. What Zhengzhou really shows is that sponges have limits, and that a city still needs good drains, early warnings and leaders who act on them."),
('F',"For cities in hot, wet countries the question is urgent. Many of them are growing quickly, and it is far cheaper to leave room for water now than to dig up streets later. The main obstacle is not money or technology but habit. A concrete canal looks like progress; a muddy pond does not. Until voters and mayors learn to see a wet park as a success, engineers will go on building bigger pipes, and the water will go on finding its way into people's kitchens.")],
['The Cultural Landscape Foundation (Kongjian Yu)','Sixth Tone (báo cáo điều tra lũ Trịnh Châu)','Courthouse News/AP; Reuters (Explainer: sponge cities)'])

ex('R30','P7','head','Ghép tiêu đề: thành phố bọt biển',3,10,"The passage has six paragraphs, A–F. Choose the correct heading for each paragraph from the list of headings below.",
 mt(('Paragraph A','iv',"Today neither is true",'Cách cũ từng ổn, nay không còn hợp.'),
    ('Paragraph B','vii',"saved himself by holding on to the willow branches",'Chuyện thời nhỏ sinh ra ý tưởng bọt biển.'),
    ('Paragraph C','i',"The tools are surprisingly simple",'simple ways = tools ... simple.'),
    ('Paragraph D','ix',"the benefits go beyond flooding",'Thử nghiệm toàn quốc và lợi ích thêm.'),
    ('Paragraph E','iii',"What Zhengzhou really shows is that sponges have limits",'Một thảm hoạ cho thấy gì và không cho thấy gì.'),
    ('Paragraph F','vi',"The main obstacle is not money or technology but habit",'Muốn làm phải đổi cách nghĩ, và làm sớm.')),
 bank=[('i','Simple ways to hold water'),('ii','How to repair broken drains'),('iii','What one disaster does and does not prove'),('iv','An old method that no longer works'),('v','The high price of new machines'),('vi','Changing minds before it is too late'),('vii','A childhood escape and the idea it produced'),('viii','Why young engineers are leaving'),('ix','A national test with extra benefits')])

ex('R31','P7','ynng','Ý người viết: thành phố bọt biển',3,9,"Do the following statements agree with the claims of the writer? Write YES, NO or NOT GIVEN.",
 tf(("The old way of dealing with rain never worked.",'N',"The system worked well enough while cities were small",'never là quá tuyệt đối: đã từng ổn khi thành phố còn nhỏ.'),
    ("It is wrong to say that the Zhengzhou flood was caused by the sponge idea.",'Y',"To blame the sponge idea for this disaster, however, is unfair",'wrong = unfair.'),
    ("Sponge cities do not need ordinary drains.",'N',"a city still needs good drains",'still needs trái với do not need.'),
    ("China will reach its target for 2030.",'NG',"The government's target is ambitious",'ambitious là tham vọng, không cho biết có đạt được không.'),
    ("Making space for water early costs less than changing the streets later.",'Y',"it is far cheaper to leave room for water now than to dig up streets later",'costs less = cheaper.'),
    ("A lack of money is what stops most cities.",'N',"The main obstacle is not money or technology but habit",'Trở ngại chính là thói quen.'),
    ("Parks that fill with water are dangerous for children.",'NG',"after a storm they become shallow lakes for a few days",'Không nói về nguy hiểm với trẻ em.')))

ex('R32','P7','info','Radar quét đoạn: thành phố bọt biển',3,8,"Which paragraph, A–F, contains the following information?",
 mt(("examples of places outside China that use similar methods",'D',"Copenhagen, Rotterdam and New York",'similar methods = similar projects.'),
    ("a description of a space that has two different uses",'C',"In dry weather they are full of walkers and children; after a storm they become shallow lakes",'Công viên lúc khô và lúc mưa.'),
    ("an explanation of why rainwater now moves quickly through cities",'A',"Roads, roofs and car parks have sealed the ground",'moves quickly = races across the surface.'),
    ("a personal experience that influenced a career",'B',"When he was ten, he fell into a flooded river",'personal experience = chuyện suýt chết đuối.'),
    ("a comparison between two things that people judge by how they look",'F',"A concrete canal looks like progress; a muddy pond does not",'judge by how they look = looks like.'),
    ("a mention of money that was not spent on holding or moving water",'E',"over half of the money had gone on landscaping instead of drainage",'landscaping là làm cảnh quan.')),
 letters='ABCDEF')

ex('R33','P7','bank','Tóm tắt có hộp từ: thành phố uống mưa',3,8,"Complete the summary using the list of words, A–K, below.",
 mt(("In a sponge city, rain is seen as something ___ instead of a problem.",'D',"clean it, store it and release it slowly when it is needed",'Nước được giữ lại để dùng nên là thứ hữu ích.'),
    ("Hard surfaces are changed so that water can ___ them,",'H',"bricks that let water through",'pass through = let water through.'),
    ("and flat roofs are covered with ___ .",'A',"Flat roofs are covered with soil and plants",'greenery = soil and plants.'),
    ("Gardens beside the road are built ___ the level of the street to collect water.",'F',"dug slightly lower than the street",'below = lower than.'),
    ("After heavy rain, some parks turn into ___ lakes.",'J',"they become shallow lakes for a few days",'temporary = for a few days.'),
    ("As well as reducing floods, these projects make summer streets ___",'B',"Trees and ponds cool the streets in summer",'cooler = cool the streets.'),
    ("and encourage local people to be more ___ .",'G',"tend to take more exercise",'active = take more exercise.')),
 bank=[('A','greenery'),('B','cooler'),('C','above'),('D','useful'),('E','glass'),('F','below'),('G','active'),('H','pass through'),('I','permanent'),('J','temporary'),('K','noisier')],summary=True)

ex('R34','P7','two','Hai trong năm: thành phố bọt biển',3,8,"Choose TWO letters, A–E, for each question.",
 [dict(q="According to paragraph A, which TWO changes have made the old system fail?",o=["The ground is covered with hard surfaces.","The drains are older than before.","Heavy storms come more often.","The sea is getting higher.","Buildings are taller."],a=[0,2],ev="Roads, roofs and car parks have sealed the ground",why='A = sealed the ground; C = arriving far more often. Ba ý còn lại không có trong bài.'),
  dict(q="Which TWO benefits, apart from flood control, are mentioned in paragraph D?",o=["cheaper houses","streets that are less hot in summer","more tourists","residents who exercise more","less traffic"],a=[1,3],ev="Trees and ponds cool the streets in summer",why='less hot = cool; exercise more = take more exercise.'),
  dict(q="Which TWO points does the writer make about Zhengzhou?",o=["The city had never tried sponge projects.","The amount of rain was extreme.","The flood lasted for a year.","People refused to leave their homes.","Much of the budget was used to improve how the city looked."],a=[1,4],ev="almost a year's rain fell in three days",why='E = landscaping instead of drainage. A sai vì city that spent billions on sponge projects.')])

passage('P8',3,'In Praise of Doing Nothing','Ca ngợi việc không làm gì','Tâm lý học',[
('A',"Few feelings have a worse reputation than boredom. Parents fear it, teachers fight it, and an entire industry of games, feeds and short videos exists to make sure that we never meet it. Yet a growing number of psychologists suspect that by chasing boredom away we may be throwing out something useful."),
('B',"The first difficulty is to say what boredom is. John Eastwood, of York University in Canada, points out that it is not the same as having nothing to do. A person can be bored in a busy classroom and perfectly content on an empty beach. Eastwood describes boredom as a problem of attention: we want to give our minds to something satisfying, and we cannot. Seen in this way, boredom is a signal, much as hunger is a signal, and like hunger it pushes us to act."),
('C',"How strong that push can be was shown in 2014 by Timothy Wilson and his team at the University of Virginia. Volunteers were left alone in an empty room for up to fifteen minutes with nothing but their own thoughts. Most did not enjoy it. In one experiment there was also a button that gave a small electric shock. The volunteers had felt the shock beforehand and had said that they would pay to avoid it. Even so, two-thirds of the men and a quarter of the women pressed the button rather than simply sit and think."),
('D',"If boredom makes us do foolish things, it can also make us do clever ones. Sandi Mann, of the University of Central Lancashire in England, asked one group of people to copy numbers out of a telephone book for fifteen minutes. A second group was spared this task. Both groups were then given two plastic cups and told to think of as many uses for them as they could. The bored group produced more ideas. When Mann made the first task even duller, by asking people only to read the numbers, the results were better still. Her explanation is that a dull, passive task leaves the mind free to wander, and a wandering mind finds connections that a busy one misses."),
('E',"It would be wrong to conclude that boredom is always good for us. James Danckert, a neuroscientist at the University of Waterloo, has spent years studying people who are bored nearly all the time. They are more likely to drive dangerously, to gamble and to feel depressed. For Danckert, boredom itself is neither good nor bad. What counts is how we answer it."),
('F',"And here our phones may be a poor answer. The moment a gap appears, while we are waiting for a lift or standing in a queue, we fill it. The itch disappears, but so does the wandering. Nobody has yet proved that this is making a generation less creative, and we should be suspicious of anyone who claims otherwise. Still, the experiment is easy to try at home. The next time you feel bored, leave the phone in your pocket for ten minutes. At worst you will have lost ten minutes. At best you may find out what your mind does when nobody is telling it where to look.")],
['Science 2014 (Wilson và cộng sự)','Perspectives on Psychological Science 2012 (Eastwood và cộng sự)','Fast Company; Nature 2016 (Danckert)'])

ex('R35','P8','feat','Ai nói gì: sự buồn chán',3,8,"Match each statement with the correct researcher, A–D. You may use any letter more than once.",
 mt(("showed that some people prefer discomfort to sitting quietly",'B',"pressed the button rather than simply sit and think",'discomfort = electric shock.'),
    ("explained that boredom is different from having no activity",'A',"it is not the same as having nothing to do",'no activity = nothing to do.'),
    ("found that a dull task can lead to more ideas",'C',"The bored group produced more ideas",'Nghiên cứu chép danh bạ điện thoại.'),
    ("has worked with people who suffer from boredom most of the time",'D',"studying people who are bored nearly all the time",'most of the time = nearly all the time.'),
    ("believes that our reaction to boredom is what matters",'D',"What counts is how we answer it",'what matters = what counts; reaction = how we answer it.'),
    ("describes boredom as a failure of attention",'A',"describes boredom as a problem of attention",'failure = problem.'),
    ("made a task more boring in order to compare the results",'C',"made the first task even duller",'more boring = even duller.')),
 bank=[('A','John Eastwood'),('B','Timothy Wilson'),('C','Sandi Mann'),('D','James Danckert')])

ex('R36','P8','ends','Xưởng ghép vế câu: sự buồn chán',3,7,"Complete each sentence with the correct ending, A–H, below.",
 mt(("The entertainment industry exists",'F',"exists to make sure that we never meet it",'keep us from = make sure that we never.'),
    ("The volunteers in Virginia",'C',"The volunteers had felt the shock beforehand",'before the test = beforehand.'),
    ("People who only read telephone numbers",'A',"the results were better still",'Việc càng chán thì ý tưởng càng tốt.'),
    ("People who are bored nearly all the time",'H',"more likely to drive dangerously, to gamble",'take risks = drive dangerously, gamble.'),
    ("Using a phone in every free moment",'D',"The itch disappears, but so does the wandering",'stop the mind from wandering = so does the wandering.')),
 bank=[('A','had even better ideas than those who copied them.'),('B','were paid to take part in the study.'),('C','already knew what the shock felt like before the test.'),('D','may stop the mind from wandering.'),('E','was shown to lower children\'s marks.'),('F','to keep us from ever feeling bored.'),('G','were asked to leave their phones at home.'),('H','are more likely to take risks.')])

ex('R37','P8','ynng','Ý người viết: sự buồn chán',3,8,"Do the following statements agree with the views of the writer? Write YES, NO or NOT GIVEN.",
 tf(("Boredom has a bad name.",'Y',"Few feelings have a worse reputation than boredom",'a bad name = a worse reputation.'),
    ("In one way, being bored is like being hungry.",'Y',"boredom is a signal, much as hunger is a signal",'like = much as.'),
    ("The volunteers who pressed the button were less intelligent than the others.",'NG',"two-thirds of the men and a quarter of the women pressed the button",'Không nói về trí thông minh.'),
    ("Boredom is good for everybody.",'N',"It would be wrong to conclude that boredom is always good for us",'everybody là quá tuyệt đối.'),
    ("It has been proved that phones make young people less creative.",'N',"Nobody has yet proved that this is making a generation less creative",'Nobody has yet proved trái với has been proved.'),
    ("Schools should make their lessons more boring.",'NG',"teachers fight it",'Người viết không khuyên trường học làm gì.'),
    ("Spending ten minutes without a phone is not a big risk.",'Y',"At worst you will have lost ten minutes",'Tệ nhất cũng chỉ mất mười phút.')))

ex('R38','P8','pairs','Cặp song sinh trong bài: sự buồn chán',3,6,"Match each phrase from the passage, 1–8, with the phrase that has the same meaning, A–J.",
 mt(("chasing boredom away",'G',"by chasing boredom away",'chase away: xua đi, tìm cách tống khứ.'),
    ("perfectly content",'C',"perfectly content on an empty beach",'content (tính từ): hài lòng, vui.'),
    ("was spared this task",'E',"A second group was spared this task",'be spared: được miễn, không phải làm.'),
    ("even duller",'A',"made the first task even duller",'dull = boring; even + so sánh hơn.'),
    ("neither good nor bad",'I',"boredom itself is neither good nor bad",'Trung tính.'),
    ("What counts is",'B',"What counts is how we answer it",'count ở đây là có ý nghĩa, không phải đếm.'),
    ("be suspicious of",'J',"we should be suspicious of anyone who claims otherwise",'nghi ngờ, không tin ngay.'),
    ("claims otherwise",'D',"anyone who claims otherwise",'otherwise: khác đi, ngược lại.')),
 bank=[('A','still more boring'),('B','The important thing is'),('C','completely happy'),('D','says that the opposite is true'),('E','did not have to do this job'),('F','is good at counting'),('G','trying to get rid of boredom'),('H','very full of things'),('I','neutral'),('J','not believe too easily')])
