# Câu hỏi viết riêng cho Đấu trường Chuông Vàng: ngắn, đọc một mắt là hiểu, luyện nhanh tay lẹ mắt theo đúng kỹ năng IELTS.
# Mỗi dòng: câu | đáp án | ba lựa chọn sai (cách nhau bằng ;) | ghi chú tiếng Việt.   Chạy: python3 lab/chuong/cauhoi.py
import json,os
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
# đọc lướt tìm ý (Reading): đoạn | câu hỏi | đáp án | sai | ghi chú
SCAN="""The Eiffel Tower was finished in 1889. It was meant to stand for only 20 years, but a radio station on the top saved it.|What saved the tower?|a radio station|a new law;a film;the king|a radio station on the top saved it
Honey never really goes bad. Pots found in Egyptian tombs were about 3,000 years old, and the honey inside could still be eaten.|How old was the honey?|about 3,000 years|about 300 years;about 1,300 years;about 30,000 years|about 3,000 years old
Bus 14 leaves at 7.15, 7.45 and 8.20. On Sundays there is no 7.15 bus, and the last one leaves ten minutes later.|When is the last bus on Sundays?|8.30|8.20;8.10;7.55|8.20 + 10 phút = 8.30
Tickets are £12 for adults and £7 for students. Groups of ten or more pay £6 each, but only on weekdays.|What does each of ten students pay on Saturday?|£7|£6;£10;£12|Giá nhóm chỉ áp dụng ngày thường
Blue whales can weigh 150 tonnes, yet they eat krill, animals about the size of your little finger.|What do blue whales eat?|very small animals|large fish;sea plants;other whales|krill nhỏ bằng ngón tay út
The library opens at 9 a.m. from Monday to Friday. At weekends it opens an hour later and closes at noon.|When does it open on Saturday?|10 a.m.|9 a.m.;8 a.m.;noon|an hour later: trễ hơn một tiếng
Of the 60 people who joined the course, a quarter left in the first month. Everyone else finished.|How many people finished?|45|15;40;50|Một phần tư của 60 là 15, còn 45
Maya thought about law. Her father hoped for medicine. In the end she chose a degree in marine biology.|What did Maya study?|marine biology|law;medicine;business|In the end: cuối cùng
The museum moved twice: from Queen Street to the harbour in 1965, and from there to the old station in 1998.|Where is the museum now?|in the old station|at the harbour;on Queen Street;near the airport|Lần chuyển sau cùng là năm 1998
Coffee was first grown in Ethiopia. Traders took it to Yemen, and only later did it reach Europe.|Which place got coffee second?|Yemen|Ethiopia;Europe;Brazil|Ethiopia, rồi Yemen, rồi châu Âu
Applications close on 30 June. Interviews are in the second week of July, and results are sent two weeks after that.|When are the results sent?|late July|late June;early July;late August|Tuần hai của tháng 7, cộng hai tuần
The new bridge is 900 metres long, 300 metres longer than the old one.|How long was the old bridge?|600 metres|300 metres;900 metres;1,200 metres|900 trừ 300
Most visitors come for the beaches, some for the food. Hardly anyone knows about the caves in the north.|What do few visitors know about?|the caves|the beaches;the food;the hotels|Hardly anyone: gần như không ai
Penguins cannot fly, but under water they reach 35 kilometres an hour, faster than any human.|What are penguins good at?|swimming|flying;running;climbing|under water: dưới nước
Sara's flight lands at 18.40. It takes her 30 minutes to collect her bags and another hour to get home.|When will Sara be home?|20.10|19.10;19.40;20.40|18.40 + 30 phút + 1 tiếng
In 2010, 40% of pupils walked to school. Ten years later the figure had fallen by half.|What was the figure in 2020?|20%|10%;40%;80%|fall by half: giảm một nửa
The report blames neither the farmers nor the weather. It points to poor planning by the city.|Who is to blame?|the city|the farmers;the weather;the tourists|neither … nor: không phải cả hai
Chess was played in India long before it reached Persia. Today's rules, however, come from Europe.|Where do today's rules come from?|Europe|India;Persia;China|however: tuy nhiên
Unlike her brothers, who play the piano, Lan took up the violin at six and the drums at ten.|What did Lan play first?|the violin|the piano;the drums;the guitar|violin lúc sáu tuổi, trống lúc mười tuổi
The course costs $200. Pay before May and you save 10%.|How much is it in April?|$180|$200;$190;$210|Giảm 10% của 200 là 20
Glass can be recycled again and again. Paper, on the other hand, can only be recycled five to seven times.|What can be recycled without limit?|glass|paper;both;neither|again and again: hết lần này đến lần khác
The café is closed on Mondays and Tuesdays. In summer it also opens on Tuesdays.|When is it closed in summer?|on Mondays|on Tuesdays;on both days;it never closes|Mùa hè chỉ còn nghỉ thứ Hai
The lab used to be on the third floor. It is now two floors higher, next to the lifts.|Which floor is the lab on now?|the fifth|the third;the second;the first|3 + 2 = 5
Tea contains less caffeine than coffee, and green tea contains less than black tea.|Which has the least caffeine?|green tea|black tea;coffee;they are all equal|green tea < black tea < coffee"""
# nói số liệu bằng lời (Writing Task 1)
NUM="""20%  →  40%|It doubled.|It halved.;It trebled.;It levelled off.|double: tăng gấp đôi
30%  →  90%|It trebled.|It doubled.;It halved.;It dipped.|treble: tăng gấp ba
80%  →  40%|It halved.|It doubled.;It trebled.;It recovered.|halve: giảm một nửa
25%|a quarter|a third;a half;a fifth|a quarter: một phần tư
33%|about a third|about a quarter;about a half;two thirds|a third: một phần ba
51%|just over half|just under half;exactly half;three quarters|just over: nhỉnh hơn một chút
49%|just under half|just over half;a small majority;a quarter|just under: kém một chút
75%|three quarters|two thirds;a third;a half|three quarters: ba phần tư
50, 50, 50, 50|It remained stable.|It fluctuated.;It soared.;It declined.|remain stable: giữ nguyên
10, 60, 15, 70, 20|It fluctuated.|It remained stable.;It rose steadily.;It levelled off.|fluctuate: dao động
10, 20, 30, 40, 50|It rose steadily.|It fell steadily.;It fluctuated.;It plummeted.|steadily: đều đặn
90  →  12|It plummeted.|It soared.;It dipped slightly.;It levelled off.|plummet: lao dốc
12  →  90|It soared.|It plummeted.;It dipped.;It stabilised.|soar: tăng vọt
97%|the vast majority|a small minority;just over half;about a third|the vast majority: đại đa số
20, 45, 60, 60, 60|It rose, then levelled off.|It fell, then recovered.;It fluctuated.;It rose throughout.|level off: đi ngang
66%|about two thirds|about a third;three quarters;a half|two thirds: hai phần ba
5%|a tiny minority|the vast majority;almost half;a quarter|a tiny minority: rất ít
40, 38, 41, 40, 90|It soared at the end.|It fell at the end.;It rose steadily.;It peaked at the start.|Đứng yên rồi tăng vọt ở cuối
60, 40, 25, 45, 62|It fell, then recovered.|It rose, then fell.;It levelled off.;It fell throughout.|recover: hồi phục"""
# nói trang trọng hơn (Writing)
FML="""a lot of problems|numerous problems|minor problems;recent problems;rare problems|numerous: nhiều
get better|improve|deteriorate;fluctuate;remain|improve: cải thiện
kids|children|adults;residents;colleagues|Bài viết IELTS dùng children
buy|purchase|produce;borrow;advertise|purchase: mua
find out|discover|conceal;neglect;predict|discover: tìm ra
think about|consider|ignore;memorise;refuse|consider: cân nhắc
go up fast|increase rapidly|decline sharply;remain constant;change slightly|rapidly: nhanh chóng
give|provide|withdraw;require;receive|provide: cung cấp
big|substantial|trivial;sudden;temporary|substantial: đáng kể
bad for|harmful to|essential for;similar to;aware of|harmful to: có hại cho
start|commence|conclude;delay;resume|commence: bắt đầu
need|require|reject;offer;possess|require: cần
show|demonstrate|conceal;assume;prevent|demonstrate: cho thấy
help|assist|hinder;accuse;avoid|assist: hỗ trợ
so|therefore|however;whereas;moreover|therefore: vì vậy
but|however|therefore;furthermore;similarly|however: tuy nhiên
also|in addition|in contrast;as a result;for instance|in addition: thêm vào đó
I think|in my view|on average;in contrast;for example|in my view: theo ý tôi
more and more people|an increasing number of people|a limited number of people;the same number of people;hardly any people|an increasing number of: ngày càng nhiều"""
# một câu, ba lựa chọn: câu gốc | nhận định | đáp án | ghi chú
TF="""The café no longer sells plastic bottles.|You can buy a plastic bottle there.|False|no longer: không còn nữa
Only two of the five hotels have a pool.|Most of the hotels have a pool.|False|2 trên 5 là chưa tới một nửa
Dr Lee has written six books about sleep.|Dr Lee sleeps eight hours a night.|Not given|Viết sách về giấc ngủ, không nói ngủ bao lâu
The train was on time for once.|The train is usually late.|True|for once: hiếm hoi có một lần
A few tourists visit the island even in winter.|The island has visitors in winter.|True|a few: một vài
Students wear a uniform every day except Friday.|Students wear a uniform on Friday.|False|except: ngoại trừ
The city built 40 km of cycle lanes last year.|More people in the city now cycle.|Not given|Có thêm đường, chưa chắc có thêm người đi
Nearly everyone in the survey owned a phone.|Some people in the survey had no phone.|True|Nearly everyone: gần như tất cả
The museum is free, but the special exhibition costs £5.|You have to pay to see the special exhibition.|True|costs £5
Tom started running after his doctor warned him.|The doctor told Tom to take up running.|Not given|Bác sĩ cảnh báo, không nói khuyên chạy bộ
Sales rose in every month except May.|Sales fell in May.|Not given|Tháng 5 có thể đứng yên
The law does not apply to cars built before 1980.|A car built in 1975 must follow the law.|False|1975 là trước 1980 nên được miễn
It was not until 1950 that the village got electricity.|The village had no electricity in 1940.|True|not until 1950: mãi đến 1950 mới có
The new phone is lighter than the old one.|The new phone is cheaper than the old one.|Not given|Nhẹ hơn, không nói giá
Lan would have passed if she had answered one more question.|Lan failed the test.|True|would have passed: thật ra đã trượt
Half of the volunteers were under 25.|Most of the volunteers were students.|Not given|Nói tuổi, không nói nghề"""
# câu nào cùng ý (paraphrase)
PR="""The price includes breakfast.|Breakfast is part of the price.|Breakfast costs extra.;There is no breakfast.;Breakfast is cheaper.|include: bao gồm
Booking is not essential.|You do not have to book.|You must not book.;You must book early.;Booking is closed.|not essential: không bắt buộc
He is unlikely to come.|He probably won't come.|He is sure to come.;He does not like coming.;He has just come.|unlikely: khó có khả năng
The shop is about to close.|It will close very soon.|It closed long ago.;It closes at noon.;It has just opened.|about to: sắp sửa
There is no shortage of water.|There is plenty of water.|There is very little water.;The water is cold.;Water is running out.|no shortage: không thiếu
She hardly ever complains.|She almost never complains.|She complains a lot.;She complains loudly.;She works very hard.|hardly ever: hầu như không
The results were far from perfect.|The results had many problems.|The results were excellent.;The results came late.;The results were almost perfect.|far from: còn xa mới
Numbers have more than doubled.|They are over twice as high.|They have fallen by half.;They are slightly higher.;They have not changed.|more than doubled: hơn gấp đôi
You may leave early.|You can go early if you want.|You must go early.;You went early.;You should never go early.|may: được phép
The trip was called off.|The trip was cancelled.|The trip was announced.;The trip was a success.;The trip was too long.|call off: hủy
He puts his success down to luck.|He thinks he was lucky.|He thinks he worked hard.;He thinks he was unlucky.;He does not feel successful.|put sth down to: cho là nhờ
The two methods differ little.|They are almost the same.|They are very different.;They are both wrong.;They are both small.|differ little: khác rất ít
Demand is greater than supply.|People want more than there is.|There is more than people want.;Nobody wants it.;Everyone has enough.|demand: cầu, supply: cung
The rule applies to everyone, without exception.|Everybody has to follow it.|A few people can ignore it.;Nobody follows it.;It is a new rule.|without exception: không có ngoại lệ"""
# câu chuông vàng (nhân đôi điểm): yêu cầu | câu | câu phụ | đáp án | sai | ghi chú
GOLD="""Read and choose|Anna is taller than Binh. Chi is shorter than Binh but taller than Dung.|Who is the second shortest?|Chi|Dung;Binh;Anna|Anna > Binh > Chi > Dung
Read and choose|Visitor numbers rose by 10% in May and fell by 10% in June.|Compared with April, June was…|slightly lower|exactly the same;slightly higher;20% lower|100 → 110 → 99
Grammar|Not only ___ the exam, but she also got the top mark.||did she pass|she passed;she did pass;passed she|Not only đứng đầu câu thì đảo ngữ
Which sentence is correct?|||The number of cars is rising.|The number of cars are rising.;A number of cars is parked here.;The numbers of car is rising.|the number of + danh từ số nhiều + động từ số ít
Grammar|Despite ___ hard, he failed the test.||working|he worked;of working;to work|despite + V-ing
Which one means the same?|The discovery was nothing short of remarkable.||It was truly remarkable.|It was not remarkable.;It was too short.;It was almost remarkable.|nothing short of: thật sự là
Which word is it?|to make a bad situation even worse||exacerbate|alleviate;accelerate;evaluate|exacerbate: làm trầm trọng thêm
Which is closest in meaning?|**scarce**||in short supply|easily scared;widely used;carefully kept|scarce: khan hiếm
Grammar|Hardly ___ when the phone rang.||had I sat down|I had sat down;I sat down;have I sat down|Hardly đứng đầu câu thì đảo ngữ
Say it in words|10, 35, 80, 52, 31||It peaked, then fell.|It fell, then recovered.;It rose steadily.;It levelled off.|peak: đạt đỉnh
Which one means the same?|The film was anything but boring.||It was really interesting.|It was very boring.;It was a bit boring.;Nothing happened in it.|anything but: hoàn toàn không
Grammar|The more you practise, ___.||the faster you become|you become faster;the faster do you become;you are the fastest|the more …, the more …
Read and choose|The shop sold 40 cakes on Friday, twice as many as on Thursday and 10 fewer than on Saturday.|How many cakes were sold on Saturday?|50|30;20;80|40 ít hơn thứ Bảy 10 cái
Which is closest in meaning?|**a double-edged sword**||something both good and bad|a very sharp knife;a lucky chance;a fair fight|con dao hai lưỡi"""
# câu hỏi của phần đọc nhanh viết tiếng Việt cho kịp giờ (Thầy dặn 25/12); đoạn đọc và đáp án vẫn tiếng Anh
VSCAN='''Cái gì đã cứu tòa tháp?|Mật ong đó đã bao nhiêu năm?|Chủ nhật, chuyến cuối chạy lúc mấy giờ?|Thứ Bảy, nhóm mười học sinh trả mỗi em bao nhiêu?|Cá voi xanh ăn gì?|Thứ Bảy mở cửa lúc mấy giờ?|Có bao nhiêu người học tới cuối khóa?|Cuối cùng Maya học ngành gì?|Bảo tàng bây giờ ở đâu?|Cà phê tới nơi nào thứ nhì?|Kết quả được gửi vào lúc nào?|Cây cầu cũ dài bao nhiêu?|Điều gì ít du khách biết tới?|Chim cánh cụt giỏi việc gì?|Mấy giờ Sara về tới nhà?|Năm 2020 con số đó là bao nhiêu?|Lỗi thuộc về ai?|Luật cờ ngày nay đến từ đâu?|Lan học nhạc cụ nào trước?|Đóng tiền tháng 4 thì hết bao nhiêu?|Thứ gì tái chế được mãi?|Mùa hè quán nghỉ ngày nào?|Phòng thí nghiệm giờ ở tầng mấy?|Loại nào ít caffeine nhất?'''.split('|')
VGOLD={'Who is the second shortest?':'Ai thấp thứ nhì?','Compared with April, June was…':'So với tháng 4, tháng 6 thế nào?','How many cakes were sold on Saturday?':'Thứ Bảy bán được bao nhiêu cái bánh?'}
assert len(VSCAN)==len(SCAN.split('\n'))
Q=[]
def add(k,i,ins,main,ok,bad,vi,**x):
    o=[ok]+bad.split(';'); assert len(o) in(3,4) and len(set(o))==len(o),(k,i,o); Q.append(dict(id=f'{k}{i}',k=k,ins=ins,main=main,o=o,vi=vi,**x))
S=lambda t:[l.split('|') for l in t.split('\n')]
for i,(a,q,b,c,v) in enumerate(S(SCAN)): add('bs',i,'Read fast',a,b,c,v,sub=f'**{VSCAN[i]}**',long=1)
for i,(a,b,c,v) in enumerate(S(NUM)): add('bn',i,'Say it in words',f'**{a}**',b,c,v,big=1)
for i,(a,b,c,v) in enumerate(S(FML)): add('bf',i,'Which is more formal?',f'**{a}**',b,c,v,big=1)
for i,(a,s,t,v) in enumerate(S(TF)): add('bt',i,'True, False or Not given?',a,t,';'.join(x for x in('True','False','Not given') if x!=t),v,sub=f'**{s}**',fix=1)
for i,(a,b,c,v) in enumerate(S(PR)): add('bp',i,'Which one means the same?',a,b,c,v)
for i,(n,a,s,b,c,v) in enumerate(S(GOLD)): add('bg',i,n,a,b,c,v,**({'sub':f'**{VGOLD[s]}**'} if s else {}),**({'big':1} if a.startswith('**') else {}))
s=json.dumps({'q':Q},ensure_ascii=False,separators=(',',':'))
open(R+'/js/bell-data.js','w',encoding='utf8').write('/* ---------- Câu hỏi riêng của Đấu trường Chuông Vàng (dựng từ lab/chuong/cauhoi.py) ---------- */\nwindow.I8_BELL_DATA='+s+';\n')
from collections import Counter; print(len(Q),dict(Counter(q['k'] for q in Q)),len(s),'byte; câu dài nhất',max(len(q['main']) for q in Q),'đáp án dài nhất',max(len(o) for q in Q for o in q['o']))
