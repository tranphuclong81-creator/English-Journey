from base import *
ex('R39',None,'gist','Đọc lướt 60 giây',1,8,"Read each paragraph once, quickly. Choose the main idea, A, B or C.",
 [dict(src="Office plants do more than fill an empty corner. In one test, workers who could see a plant from their desk finished tasks a little faster. In another, they said that they felt less tired at the end of the day. Even a small green pot seems to help.",q="What is the main idea?",o=["Office plants are cheap.","Plants can make work go better.","Workers are tired in the evening."],a=1,why='Câu 2, 3 đều là ví dụ cho ý câu 1. C chỉ là một chi tiết.'),
  dict(src="Carrots were not always orange. The first farmers in Central Asia grew purple and yellow ones. Orange carrots became common in Europe only about four hundred years ago, and nobody is sure why growers chose them. Today the older colours are coming back to markets.",q="What is the main idea?",o=["The colour of carrots has changed over time.","Purple carrots taste better.","Farmers in Asia prefer orange carrots."],a=0,why='Cả đoạn đi theo thời gian: trước kia, bốn trăm năm trước, hôm nay.'),
  dict(src="You land in a new country at six in the morning, but your body thinks it is midnight. The best thing you can do is go outside. Daylight tells the brain what time it really is. Try to eat when local people eat, and do not sleep until the evening, however tired you feel.",q="What is the main idea?",o=["Why planes land early","Where to eat in a new country","How to get used to a new time zone"],a=2,why='Đoạn văn cho lời khuyên để quen múi giờ mới.'),
  dict(src="Most of us can remember the words of a song we have not heard for years, yet we forget a shopping list in ten minutes. Music gives words a fixed order, a beat and often a feeling. Each of these is a hook that the memory can hold.",q="What is the main idea?",o=["Shopping lists should be short.","Music helps us to remember words.","Old songs are better than new ones."],a=1,why='Ba thứ nhạc mang lại đều giúp trí nhớ bám vào.'),
  dict(src="One mountain village has more spare rooms than people. When young families left for the city, the wooden houses stayed empty. Now some of them are guest houses, one is a bakery and another is a library run by volunteers. Visitors come for the quiet, and a few decide to stay.",q="What is the main idea?",o=["Empty houses have been given a new life.","Young families never return to villages.","The village needs a new library."],a=0,why='Nhà trống nay thành nhà nghỉ, tiệm bánh, thư viện.'),
  dict(src="Bats are often described as blind. In fact, all bats can see, and some large fruit bats see better than we do at night. Small bats use sound to find insects in the dark, but they do not stop using their eyes. The old saying 'as blind as a bat' is simply not true.",q="What is the main idea?",o=["Bats are dangerous at night.","Bats eat only insects.","A common belief about bats is wrong."],a=2,why='Mở bằng điều người ta tưởng, kết bằng simply not true.'),
  dict(src="Electric bikes cost more than ordinary ones, and they are heavy to carry upstairs. But their owners ride twice as often and go further. Many leave the car at home for short trips. Over a few years, the money saved on petrol can pay for the bike.",q="What is the main idea?",o=["Electric bikes are too heavy.","Electric bikes are worth their higher price.","Petrol is becoming cheaper."],a=1,why='Chữ But đổi hướng: các câu sau đều là lợi ích.'),
  dict(src="When a class is asked a question, the same three hands usually go up. One teacher solved this with a jar of wooden sticks. Each stick had a student's name on it, and she picked one each time. Within a month, everyone was listening, because anyone could be next.",q="What is the main idea?",o=["Some students dislike school.","Wooden sticks are easy to make.","A simple trick made every student pay attention."],a=2,why='Đoạn có vấn đề, cách giải quyết và kết quả.')],timer=480)

ex('R40',None,'scant','Quét bảng 90 giây',1,4,"Look at the timetable. Find the answers as fast as you can. Write NO MORE THAN TWO WORDS AND/OR A NUMBER.",
 gp(("Which class is free?",'basketball|basketball (under 16s)',"",'Quét cột Price tìm chữ Free.'),
    ("Who teaches yoga?",'Priya',"",'Quét cột đầu tìm Yoga rồi nhìn ngang.'),
    ("What time does the dance class finish?",'20.00|20:00|8|8 pm|8 p.m.|8.00|8.00 pm|8pm',"",'Giờ thứ hai trong ô là giờ kết thúc.'),
    ("How much extra do you pay for climbing shoes?",'£2|2|2 pounds|two pounds',"",'extra nằm trong ngoặc ở cột Price.'),
    ("Which room is used for table tennis?",'Hall B',"",'Đừng nhầm với Hall A của bóng rổ.'),
    ("On which day can families swim together?",'Saturday|Sat',"",'Family swimming, cột Day.'),
    ("Which teacher works on Sundays?",'Owen',"",'Quét cột Day tìm Sun.'),
    ("A student comes to table tennis at 4.30 p.m. How much does he pay?",'£1.50|1.50|1.5|£1.5',"",'Trước 5 giờ chiều sinh viên trả nửa giá: £3 chia đôi.')),
 limit='NO MORE THAN TWO WORDS AND/OR A NUMBER',timer=90,
 grid=dict(title='RIVERSIDE SPORTS CENTRE: WINTER TIMETABLE',head=['Class','Day','Time','Room','Price','Teacher'],
  rows=[["Beginners' swimming",'Mon, Wed','07.00–07.45','Pool','£4','Carla'],['Table tennis','Tue','16.30–18.00','Hall B','£3','Minh'],['Yoga','Mon, Thu','18.15–19.15','Studio 1','£5','Priya'],['Basketball (under 16s)','Wed, Fri','17.00–18.30','Hall A','Free','Joel'],['Boxing fitness','Tue, Thu','19.30–20.30','Studio 2','£6','Dana'],['Family swimming','Sat','10.00–11.30','Pool','£8 per family','Carla'],['Dance','Fri','18.45–20.00','Studio 1','£5','Lucia'],['Climbing','Sun','14.00–16.00','The Wall','£9 (shoes £2 extra)','Owen']],
  foot='Closed on 25 and 26 December and 1 January. Students pay half price for classes that start before 5 p.m. Please book online at least one day before the class.'))

ex('R41',None,'ref','Truy tìm đại từ',1,6,"What does the word in bold refer to?",
 mc(("The shops put lights in their windows, and **they** stayed open until midnight.",['the lights','the shops','the windows'],1,"",'Đèn hay cửa kính không thể stay open.'),
    ("Linh lent her sister a book, but **she** never gave it back.",['Linh','the sister','the book'],1,"",'Người trả lại sách là người mượn.'),
    ("The town built a new bridge. **This** cut the journey time by half.",['the town','the journey','building the bridge'],2,"",'This đứng đầu câu thường thay cho cả ý của câu trước.'),
    ("Some students learn best alone; **others** need a group.",['other students','other groups','other schools'],0,"",'some ... others: một số học sinh, số học sinh khác.'),
    ("The new phone is lighter than the old **one**.",['light','phone','price'],1,"",'one thay cho danh từ số ít vừa nhắc: phone.'),
    ("Tea and coffee both contain caffeine, but **the latter** contains more.",['tea','coffee','caffeine'],1,"",'the former: cái trước; the latter: cái sau.'),
    ("The team tested glue made from rice, **which** surprised everyone by holding ten kilograms.",['the team','the rice glue','ten kilograms'],1,"",'Vật có thể giữ được mười kí là keo.'),
    ("Tourists throw coins into the fountain. **Doing so** is said to bring luck.",['throwing coins','visiting the city','cleaning the fountain'],0,"",'Doing so = làm việc vừa nhắc.'),
    ("Rents in the centre are twice **those** in the suburbs.",['the suburbs','the centres','the rents'],2,"",'those thay cho danh từ số nhiều: rents.'),
    ("The first plan failed, and so did the second. **Neither** had enough money.",['the first plan only','the two plans','the second plan only'],1,"",'neither = không cái nào trong hai cái.')))

ex('R42',None,'guess','Đoán nghĩa từ lạ',2,7,"Use the rest of the sentence to work out the meaning of the word in bold.",
 mc(("The soup was so **bland** that everyone reached for the salt and the chilli.",['very hot','without much taste','too salty'],1,"",'Manh mối: ai cũng phải thêm muối, ớt.'),
    ("Unlike his **gregarious** sister, who talks to everyone, Tom prefers to be alone.",['sociable','lazy','clever'],0,"",'Manh mối: who talks to everyone.'),
    ("**Nocturnal** animals, such as owls, sleep by day and hunt at night.",['dangerous','very rare','active at night'],2,"",'Manh mối: hunt at night.'),
    ("The path was **treacherous**: two walkers had already slipped on the ice and broken a leg.",['dangerous','beautiful','very short'],0,"",'Dấu hai chấm mở ra lời giải thích.'),
    ("After three days without food, the cats **devoured** the fish in seconds.",['refused','ate quickly','played with'],1,"",'Manh mối: đói ba ngày, in seconds.'),
    ("The old bridge was **demolished**, and a new one was built in its place.",['painted','pulled down','sold'],1,"",'Manh mối: cầu mới được xây vào chỗ đó.'),
    ("She gave a **concise** answer: two short sentences and nothing more.",['short and clear','long and boring','wrong'],0,"",'Dấu hai chấm mở ra ví dụ: hai câu ngắn.'),
    ("Prices **soared** last year; a bowl of noodles now costs twice as much.",['fell slowly','stayed the same','rose quickly'],2,"",'Manh mối: costs twice as much.'),
    ("He was **reluctant** to sell the house, and it took his children a year to persuade him.",['not willing','excited','too young'],0,"",'Manh mối: mất một năm mới thuyết phục được.'),
    ("Water is **scarce** in the desert, so people there never waste a drop.",['dirty','in short supply','easy to find'],1,"",'Manh mối: never waste a drop.')))

ex('R43',None,'long','Mổ câu dài: tìm chủ ngữ và động từ chính',2,7,"What are the main subject and the main verb of each sentence?",
 mc(("The report, which was written by a group of doctors from three countries, shows that children who walk to school sleep better.",['a group of doctors ... was written','the report ... shows','children ... sleep'],1,"",'Phần giữa hai dấu phẩy là phần thêm, che lại rồi đọc.'),
    ("Although the first attempts to grow rice in the desert failed, scientists working in Dubai have now harvested their first crop.",['the first attempts ... failed','rice ... failed','scientists ... have harvested'],2,"",'Mệnh đề bắt đầu bằng Although không phải mệnh đề chính.'),
    ("The number of people who work from home at least one day a week has doubled since 2015.",['people ... work','the number ... has doubled','one day ... has doubled'],1,"",'The number of + động từ số ít.'),
    ("The houses built along the river before the flood of 1953 have almost all been repaired.",['the houses ... have been repaired','the flood ... have been repaired','the houses ... built'],0,"",'built ở đây rút gọn của which were built, không phải động từ chính.'),
    ("What surprised the researchers most was the speed at which the birds learned the new song.",['the researchers ... surprised','the birds ... learned','What surprised the researchers most ... was'],2,"",'Cả cụm What ... most làm chủ ngữ.'),
    ("Hidden behind the waterfall is a cave that few visitors ever see.",['a cave ... is','the waterfall ... is','few visitors ... see'],0,"",'Câu đảo ngữ: chủ ngữ a cave đứng sau is.'),
    ("Learning to play an instrument, even for just a few months, seems to change the way the brain deals with sound.",['the brain ... deals','an instrument ... seems','learning to play an instrument ... seems'],2,"",'Cụm V-ing làm chủ ngữ, động từ số ít seems.'),
    ("Not only does regular exercise improve your health, but it also helps you to concentrate.",['your health ... helps','regular exercise ... improve','only ... does'],1,"",'Not only đứng đầu nên đảo does lên trước chủ ngữ.')))

ex('R44',None,'pairs','Cặp song sinh paraphrase',1,6,"Match each phrase, 1–12, with the phrase that has the same meaning, A–N.",
 mt(("plenty of",'F',"",'nhiều'),("be in charge of",'K',"",'chịu trách nhiệm'),("result in",'B',"",'dẫn đến'),("initially",'M',"",'lúc đầu'),("give up",'H',"",'bỏ cuộc'),("rise sharply",'A',"",'tăng nhanh'),("be made up of",'D',"",'gồm có'),("endangered",'L',"",'có nguy cơ tuyệt chủng'),("find out",'I',"",'tìm ra, phát hiện'),("affordable",'C',"",'giá vừa phải'),("take part in",'N',"",'tham gia'),("compulsory",'G',"",'bắt buộc')),
 bank=[('A','go up quickly'),('B','lead to'),('C','not too expensive'),('D','consist of'),('E','become smaller'),('F','a large number of'),('G','that you must do'),('H','stop trying'),('I','discover'),('J','in the end'),('K','be responsible for'),('L','in danger of dying out'),('M','at first'),('N','join')])

ex('R45',None,'order','Xếp lại đoạn văn',2,9,"Put the sentences in the right order to make a paragraph.",
 [dict(q="Dragonflies",o=["Every autumn, millions of small dragonflies leave India.","They are only about five centimetres long, so for years nobody believed that they could cross an ocean.","Then a biologist in the Maldives noticed that they arrived on his islands at the same time each year.","He concluded that they were on their way to Africa, helped by the wind.","If he is right, this is one of the longest journeys made by any insect."],a=[2,0,4,1,3],why='They thay cho dragonflies; Then mở bước ngoặt; He thay cho a biologist; If he is right phải đứng cuối.'),
  dict(q="Grandmother's bread",o=["My grandmother has sold bread at the same corner for thirty years.","When she started, she had only a basket and an umbrella.","Later she saved enough money to buy a cart with glass sides.","That cart changed everything, because customers could now see how fresh the bread was.","Today people drive across the city just to eat there."],a=[1,3,0,4,2],why='Đi theo thời gian: started, Later, That cart, Today.'),
  dict(q="Making paper",o=["To make paper by hand, first tear some old newspaper into small pieces.","These pieces are then left in warm water overnight.","By the morning they have become a soft, grey mixture called pulp.","The pulp is spread over a flat net so that the water can run out.","Finally, the thin sheet that is left is dried in the sun."],a=[3,1,4,0,2],why='These pieces nối với pieces; The pulp nối với called pulp; Finally đứng cuối.'),
  dict(q="Homework",o=["Many parents believe that homework always helps children to learn.","However, research on younger pupils has found little evidence for this.","One reason may be that small children are too tired after school to concentrate.","Older students, on the other hand, do seem to benefit from an hour or so a night.","The question, then, is not whether to give homework but when to start."],a=[4,2,0,3,1],why='However phản lại ý câu 1; One reason giải thích câu 2; on the other hand so sánh; then chốt lại.'),
  dict(q="Penicillin",o=["In 1928 a Scottish doctor, Alexander Fleming, came back from holiday to an untidy laboratory.","He noticed that mould had grown on one of the glass dishes he had left there.","Around this mould, the bacteria he was studying had disappeared.","Fleming realised that the mould was producing something that killed them, and he named it penicillin.","More than ten years passed, however, before other scientists turned his discovery into a medicine."],a=[0,3,1,4,2],why='He, this mould, them đều phải có danh từ đứng trước; his discovery là kết quả nên ở cuối.')])

ex('R46',None,'link','Từ nối chỉ đường',1,6,"Choose the word or phrase that joins the two ideas correctly.",
 mc(("The hotel was cheap and clean. ___ , it was next to a very noisy road.",['However','Therefore','For example'],0,"",'Hai ý trái chiều: khen rồi chê.'),
    ("The river had dried up. ___ , farmers could not water their fields.",['In contrast','As a result','For instance'],1,"",'Câu sau là hậu quả của câu trước.'),
    ("Some animals need very little sleep. Giraffes, ___ , often sleep for less than two hours a day.",['however','therefore','for instance'],2,"",'Giraffes là ví dụ cho some animals.'),
    ("___ it was raining heavily, the match continued.",['Although','Because','So'],0,"",'Hai mệnh đề trái ngược, từ nối đứng đầu.'),
    ("The first test failed. ___ of giving up, the team tried again.",['Because','Instead','Despite'],1,"",'Instead of + V-ing: thay vì.'),
    ("Cities are usually warmer than the countryside ___ buildings and roads hold the heat.",['although','because','so'],1,"",'Vế sau là nguyên nhân.'),
    ("My brother loves crowds, ___ I prefer quiet places.",['whereas','therefore','unless'],0,"",'whereas: trong khi, dùng để so sánh hai người.'),
    ("The museum has a new café. ___ , it now stays open until ten at night.",['However','In addition','Instead'],1,"",'Thêm một điểm mới cùng chiều.'),
    ("___ the high price, all the tickets were sold in an hour.",['Although','Despite','Because of'],1,"",'Sau chỗ trống là cụm danh từ, ý trái ngược nên dùng Despite.'),
    ("You need to book early; ___ , you may not get a seat.",['otherwise','moreover','similarly'],0,"",'otherwise: nếu không thì.')))

ex('R47',None,'fact','Sự thật hay ý kiến?',1,5,"Is each sentence a FACT (it can be checked) or an OPINION (it is what someone thinks)?",
 mc(("Water boils at 100 degrees Celsius at sea level.",['FACT','OPINION'],0,"",'Có thể đo để kiểm tra.'),
    ("Winter is the best season to visit Hanoi.",['FACT','OPINION'],1,"",'best là đánh giá cá nhân.'),
    ("The bridge was opened to traffic in 2004.",['FACT','OPINION'],0,"",'Tra được ngày tháng.'),
    ("Young people spend too much time on their phones.",['FACT','OPINION'],1,"",'too much là phán xét của người nói.'),
    ("It is a pity that the old cinema was closed.",['FACT','OPINION'],1,"",'It is a pity bày tỏ cảm xúc.'),
    ("The survey asked 1,200 people about their eating habits.",['FACT','OPINION'],0,"",'Có con số kiểm tra được.'),
    ("The city should build more parks.",['FACT','OPINION'],1,"",'should là lời đề nghị.'),
    ("About 70 per cent of the Earth's surface is covered by water.",['FACT','OPINION'],0,"",'Số liệu đo được.'),
    ("The new building is far too ugly for such a beautiful street.",['FACT','OPINION'],1,"",'ugly, beautiful là cảm nhận.'),
    ("The experiment was repeated three times with the same result.",['FACT','OPINION'],0,"",'Có thể xem lại ghi chép.')))

ex('R48',None,'form','Đoán loại từ trước khi điền',1,6,"Which kind of word is missing? Do not try to find the exact word.",
 mc(("The first trees were planted by local ___ .",['danh từ số ít','danh từ số nhiều','tính từ'],1,"",'Không có a hay the, sau local là danh từ số nhiều, ví dụ farmers.'),
    ("The drink will be ___ if the water runs too fast.",['tính từ','động từ nguyên mẫu','danh từ số nhiều'],0,"",'Sau be, tả tính chất của drink, ví dụ weak.'),
    ("Visitors must ___ their shoes before they go in.",['tính từ','danh từ số ít','động từ nguyên mẫu'],2,"",'Sau must là động từ nguyên mẫu, ví dụ remove.'),
    ("The course lasts for ___ weeks.",['con số','trạng từ','động từ nguyên mẫu'],0,"",'Trước weeks và sau for: ví dụ six.'),
    ("Each student needs a ___ and a pencil.",['danh từ số nhiều','danh từ số ít','tính từ'],1,"",'Sau a là danh từ số ít bắt đầu bằng phụ âm, ví dụ ruler.'),
    ("The number of visitors rose ___ in July.",['trạng từ','tính từ','danh từ số ít'],0,"",'Bổ nghĩa cho động từ rose, ví dụ sharply.'),
    ("Many old ___ were pulled down to make room for the road.",['danh từ số ít','động từ nguyên mẫu','danh từ số nhiều'],2,"",'Many và were đều báo số nhiều, ví dụ houses.'),
    ("The water is then ___ to 90 degrees.",['quá khứ phân từ (V3)','trạng từ','danh từ số nhiều'],0,"",'Bị động: is + V3, ví dụ heated.'),
    ("She speaks English more ___ than her brother.",['tính từ','trạng từ','danh từ số ít'],1,"",'Bổ nghĩa cho speaks, ví dụ fluently.'),
    ("The main ___ of the plan is its low cost.",['động từ nguyên mẫu','danh từ số ít','danh từ số nhiều'],1,"",'Động từ is nên danh từ số ít, ví dụ advantage.')))

DG=[("Most of the students in the study walked to school.","All of the students in the study walked to school.",'F','Most khác All.'),
    ("The drug helped about half of the patients to sleep.","The drug worked for every patient.",'F','half khác every.'),
    ("Bears rarely attack people.","Bear attacks on people are uncommon.",'T','rarely = uncommon.'),
    ("Only two of the twelve houses survived the storm.","Most of the houses were destroyed.",'T','Mười trong mười hai căn đã hỏng: đúng là most.'),
    ("The museum is usually closed on Mondays.","The museum is never open on a Monday.",'F','usually vẫn có ngoại lệ, never thì không.'),
    ("Dogs can recognise some human feelings.","Dogs understand human feelings better than any other animal.",'NG','Bài không so chó với loài khác.'),
    ("Almost everyone in the village owns a boat.","Few people in the village have a boat.",'F','Almost everyone trái với Few.'),
    ("At least fifty people were invited.","Fifty people or more were invited.",'T','at least = or more.'),
    ("The team sometimes works at weekends.","The team is paid more for working at weekends.",'NG','Bài không nói tiền lương.'),
    ("Some of the trees are more than 300 years old.","There are trees here that are over three centuries old.",'T','three centuries = 300 years.')]
ex('R49',None,'tfpair','Bẫy từ chỉ mức độ',2,7,"Read the sentence from a passage and the statement. Write TRUE, FALSE or NOT GIVEN.",[dict(src=s,q=q,a=a,why=w) for s,q,a,w in DG])
FN=[("The library opens at nine.","The library opens at eight.",'F','Có thông tin về giờ mở cửa và nó khác: FALSE.'),
    ("The library opens at nine.","The library is busiest in the morning.",'NG','Không có gì về lúc đông người.'),
    ("Anna studied medicine in Paris.","Anna studied medicine because her father was a doctor.",'NG','Bài không cho biết lý do.'),
    ("The bridge was built of wood.","The bridge was made of stone.",'F','wood trái với stone.'),
    ("The tour takes three hours and includes lunch.","Visitors must pay extra for lunch.",'F','includes lunch nghĩa là đã có trong giá.'),
    ("The tour takes three hours and includes lunch.","Lunch is served in a famous restaurant.",'NG','Không nói ăn ở đâu.'),
    ("The painter sold only one picture while he was alive.","The painter became rich by selling pictures during his life.",'F','Chỉ bán được một bức thì không thể giàu nhờ bán tranh.'),
    ("The painter sold only one picture while he was alive.","The painter gave many of his pictures to friends.",'NG','Không nói chuyện tặng tranh.'),
    ("The bird feeds at night and rests during the day.","The bird looks for food in the daytime.",'F','at night trái với in the daytime.'),
    ("The bird feeds at night and rests during the day.","The bird lives on small fish.",'NG','Biết ăn lúc nào, không biết ăn gì.')]
ex('R50',None,'tfpair','False hay Not Given?',2,7,"All of these statements are either FALSE or NOT GIVEN. Which is it?",[dict(src=s,q=q,a=a,why=w) for s,q,a,w in FN],only=['F','NG'])
