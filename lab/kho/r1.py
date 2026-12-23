from base import *
passage('P1',1,'The Calmest Animal in the River','Con vật điềm tĩnh nhất dòng sông','Động vật',[
('A',"The capybara is the largest rodent in the world. An adult is about the size of a big dog: it can grow to more than a metre in length and weigh over 60 kilograms. Its closest cousins are much smaller animals such as the guinea pig. Unlike a mouse or a rat, however, a capybara has no tail that you can see, and its body is shaped like a barrel."),
('B',"Capybaras live mainly in South America, always close to rivers, lakes or wet grassland, and they are built for life in the water. Their feet are partly webbed, which helps them to swim. Their eyes, ears and nostrils are near the top of the head, so they can see, hear and breathe while the rest of the body stays hidden. When a jaguar comes near, a capybara can dive and remain under water for up to five minutes."),
('C',"Food is rarely a problem. Capybaras eat mostly grass and water plants, and one adult can get through about three kilograms of fresh plants a day. Such tough food would soon wear down ordinary teeth, but a capybara's front teeth never stop growing. In the hottest hours of the day the animals rest in the water, and they usually feed in the late afternoon and evening."),
('D',"A capybara is almost never alone. Groups usually have between ten and twenty members, but in the dry season, when there is less water, as many as a hundred may gather around one pool. They talk to each other with whistles, barks and clicks. Living in a group is also safer, because there is always somebody watching for danger."),
('E',"Perhaps this is why capybaras seem so relaxed with other animals. Birds often stand on their backs and pick insects out of their fur, and neither side seems to mind. People love them too. In Japan, the fashion for capybara baths began in the winter of 1982, when a keeper at a zoo in Shizuoka noticed that the animals were gathering in the warm water he was using to clean their home. Today several Japanese zoos give their capybaras a hot bath every winter, and some even add fruit to the water.")],
['San Diego Zoo Wildlife Alliance','Natural History Museum, London','Tofugu (Izu Shaboten Zoo)'],img='capy')

ex('R01','P1','skim','Mỗi đoạn nói về gì?',1,5,"Read the passage quickly (2 minutes). Choose the best summary, i–vii, for each paragraph.",
 mt(('Paragraph A','v',"largest rodent in the world",'Đoạn A nói kích thước và họ hàng của capybara: lớn nhất trong họ gặm nhấm.'),
    ('Paragraph B','ii',"built for life in the water",'Cả đoạn kể các bộ phận giúp nó sống dưới nước.'),
    ('Paragraph C','iii',"Food is rarely a problem",'Đoạn C nói về thức ăn và răng.'),
    ('Paragraph D','i',"Living in a group is also safer",'Đoạn D nói sống theo bầy và an toàn hơn.'),
    ('Paragraph E','iv',"People love them too",'Đoạn E nói về chim, người và những buổi tắm nước nóng.')),
 bank=[('i','Safe in a crowd'),('ii','Made for the water'),('iii','Meals and teeth'),('iv','Friends, fans and hot baths'),('v','A giant in its family'),('vi','Why the numbers are falling'),('vii','How to keep one as a pet')])

ex('R02','P1','tfng','Capybara: đúng, sai hay không nói',1,8,"Do the following statements agree with the information in the passage? Write TRUE, FALSE or NOT GIVEN.",
 tf(("An adult capybara can be heavier than 60 kilograms.",'T',"weigh over 60 kilograms",'heavier than = weigh over.'),
    ("Capybaras have long tails, like rats.",'F',"has no tail that you can see",'Bài nói không thấy đuôi, câu hỏi nói đuôi dài: ngược ý.'),
    ("Capybaras move faster in the water than on land.",'NG',"which helps them to swim",'Bài chỉ nói chân giúp bơi, không so tốc độ dưới nước với trên cạn.'),
    ("A capybara can hide from an enemy by staying under water for several minutes.",'T',"remain under water for up to five minutes",'several minutes = up to five minutes; enemy = jaguar.'),
    ("Capybaras eat mainly fish.",'F',"eat mostly grass and water plants",'mainly = mostly, nhưng thức ăn là cỏ và cây nước.'),
    ("The biggest groups form when water is hard to find.",'T',"in the dry season, when there is less water, as many as a hundred may gather",'hard to find = less water; biggest = as many as a hundred.'),
    ("The idea of giving capybaras a warm bath came from a visitor.",'F',"a keeper at a zoo in Shizuoka noticed",'Người nhận ra là người chăm thú (keeper), không phải khách.'),
    ("Capybaras that have hot baths live longer.",'NG',"give their capybaras a hot bath every winter",'Bài không nói tắm nóng làm chúng sống lâu hơn.')))

ex('R03','P1','short','Trả lời ngắn về capybara',1,7,"Answer the questions. Write NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.",
 gp(("Which small animal is closely related to the capybara?",'guinea pig|the guinea pig|a guinea pig',"closest cousins are much smaller animals such as the guinea pig",'closely related = closest cousins.'),
    ("Which animal do capybaras need to hide from?",'jaguar|a jaguar|the jaguar|jaguars',"When a jaguar comes near, a capybara can dive",'Nó lặn khi báo đốm tới gần.'),
    ("At what time of day, apart from the evening, do capybaras usually eat?",'late afternoon|the late afternoon',"they usually feed in the late afternoon and evening",'eat = feed; apart from the evening nên còn lại late afternoon.'),
    ("What do birds look for in a capybara's fur?",'insects',"pick insects out of their fur",'look for = pick out.'),
    ("In which year did the first zoo notice that capybaras enjoyed warm water?",'1982',"began in the winter of 1982",'Tìm số năm trong đoạn E.'),
    ("What do some zoos put in the bath water?",'fruit',"some even add fruit to the water",'put in = add to.')),
 limit='NO MORE THAN TWO WORDS AND/OR A NUMBER')

ex('R04','P1','note','Ghi chú: đời sống của capybara',1,6,"Complete the notes. Write ONE WORD AND/OR A NUMBER from the passage for each answer.",
 gp(("Food: mostly grass and water ___",'plants',"eat mostly grass and water plants",'Sau water cần danh từ số nhiều.'),
    ("Amount: about ___ kilograms a day",'three|3',"about three kilograms of fresh plants a day",'Chỗ trống trước kilograms là một con số.'),
    ("Hottest hours: rest in the ___",'water',"the animals rest in the water",'Sau the cần danh từ.'),
    ("Usual group: ten to ___ members",'twenty|20',"between ten and twenty members",'between ... and = ... to ...'),
    ("Dry season: up to ___ animals around one pool",'100|a hundred|hundred|one hundred',"as many as a hundred",'up to = as many as.'),
    ("Sounds: whistles, ___ and clicks",'barks',"with whistles, barks and clicks",'Ba danh từ số nhiều song song.'),
    ("Why live together: it is ___ , because someone is always watching",'safer',"Living in a group is also safer",'Sau it is cần tính từ.')),
 limit='ONE WORD AND/OR A NUMBER',head='LIFE OF A CAPYBARA')

ex('R05','P1','diag','Gắn nhãn hình capybara',1,5,"Label the picture. Write ONE WORD from the passage for each answer.",
 gp(("Its ___ , ears and nostrils are near the top of the head.",'eyes',"Their eyes, ears and nostrils are near the top of the head",'Ba bộ phận nằm cao để nhô lên khỏi mặt nước.'),
    ("Its body is shaped like a ___ .",'barrel',"its body is shaped like a barrel",'shaped like + danh từ.'),
    ("There is no ___ that you can see.",'tail',"has no tail that you can see",'Khác chuột ở chỗ không thấy đuôi.'),
    ("Its feet are partly ___ .",'webbed',"Their feet are partly webbed",'partly + tính từ.'),
    ("Its front ___ never stop growing.",'teeth',"front teeth never stop growing",'Động từ stop số nhiều nên cần teeth, không phải tooth.')),
 limit='ONE WORD',pic='capy',pins=[(1,0,0),(2,0,0),(3,0,0),(4,0,0),(5,0,0)])

passage('P2',1,'The Man Who Fried Noodles','Người đem mì đi chiên','Phát minh',[
('A',"In the years after the Second World War, food was hard to find in Japan. One cold evening in Osaka, a businessman called Momofuku Ando saw a long line of people waiting outside a small stall. They were shivering, but they were ready to wait because they wanted a bowl of hot noodle soup. Ando never forgot that line. He began to dream of a noodle dish that anyone could make at home, quickly and cheaply, with nothing but hot water."),
('B',"In 1957 his business failed, and he lost almost everything except his house. Instead of giving up, Ando, who was now in his late forties, built a small wooden shed in his back garden and started work. For a whole year he slept about four hours a night and did not take a single day off. The hardest problem was drying the noodles so that they would keep for months but become soft again in minutes."),
('C',"The answer came from his own kitchen. One day he watched his wife frying vegetables in hot oil and noticed that water was escaping from the food as bubbles. He tried the same thing with his noodles. The hot oil pushed the water out and left hundreds of tiny holes. When boiling water was added later, it ran into the holes, and the noodles became soft again."),
('D',"His first product, Chicken Ramen, went on sale in August 1958. At first it was a luxury, because it cost about six times as much as fresh noodles in the shops. But people loved how easy it was, and the price soon fell as factories made more of it."),
('E',"The next big idea came from a trip to the United States in 1966. When Ando showed his noodles to supermarket managers, they had no bowls. They simply broke the noodles into pieces, dropped them into paper cups, added hot water and ate them with a fork. Ando realised that the packet could also be the cooking pot and the bowl. Cup Noodles appeared in 1971. He went on thinking about noodles for the rest of his long life: in 2005, when he was 95, a Japanese astronaut ate a special version of his noodle soup in space.")],
['Nissin Foods Group (About the founder)','Highlighting Japan, tháng 11/2024','Nippon.com'])

ex('R06','P2','scan','Săn mốc thời gian',1,3,"You have 90 seconds. Find the year for each event.",
 mc(("Ando's business failed.",['1945','1957','1958','1966'],1,"In 1957 his business failed",'Quét đoạn B tìm số năm cạnh failed.'),
    ("The first instant noodles went on sale.",['1957','1958','1966','1971'],1,"went on sale in August 1958",'Quét chữ on sale ở đoạn D.'),
    ("Ando visited supermarkets in the United States.",['1958','1966','1971','2005'],1,"a trip to the United States in 1966",'visited = a trip to.'),
    ("A new product came in its own container.",['1958','1966','1971','2005'],2,"Cup Noodles appeared in 1971",'own container = packet cũng là nồi và bát.'),
    ("His noodles were eaten in space.",['1966','1971','1995','2005'],3,"in 2005, when he was 95",'95 là tuổi, không phải năm: bẫy 1995.')),timer=90)

ex('R07','P2','flow','Vì sao mì khô mềm lại được?',1,6,"Complete the flow-chart. Write ONE WORD ONLY from the passage for each answer.",
 gp(("The noodles are dropped into hot ___ .",'oil',"The hot oil pushed the water out",'Dầu nóng, giống cách vợ ông chiên rau.'),
    ("This pushes the ___ out of them.",'water',"pushed the water out",'Nước bị đẩy ra ngoài.'),
    ("Hundreds of tiny ___ are left behind.",'holes',"left hundreds of tiny holes",'Sau tiny cần danh từ số nhiều.'),
    ("The dry noodles will ___ for months.",'keep',"they would keep for months",'keep ở đây là để được lâu, không bị hỏng.'),
    ("Later, boiling water is ___ .",'added',"When boiling water was added later",'Câu bị động: is + added.'),
    ("The water runs into the holes and the noodles become ___ again.",'soft',"the noodles became soft again",'become + tính từ.')),
 limit='ONE WORD ONLY',head='FROM FRESH TO DRY AND BACK AGAIN')

ex('R08','P2','info','Radar quét đoạn: câu chuyện mì gói',2,7,"Which paragraph, A–E, contains the following information? You may use any letter more than once.",
 mt(("an explanation of how dry noodles become soft",'C',"it ran into the holes, and the noodles became soft again",'Đoạn C giải thích cơ chế.'),
    ("a description of long hours of work without rest",'B',"did not take a single day off",'without rest = not take a single day off.'),
    ("a mention of an unusual way of eating the noodles",'E',"dropped them into paper cups, added hot water and ate them with a fork",'Người Mỹ ăn mì bằng cốc giấy và nĩa.'),
    ("the moment that first gave Ando the idea of a new kind of food",'A',"Ando never forgot that line",'Hàng người chờ mì là khởi đầu.'),
    ("the reason why the product became cheaper",'D',"the price soon fell as factories made more of it",'became cheaper = the price fell.'),
    ("the main technical difficulty he had to solve",'B',"The hardest problem was drying the noodles",'main difficulty = the hardest problem. Đoạn B được dùng hai lần.')),
 letters='ABCDE')

ex('R09','P2','tfng','Thám tử T/F/NG: Momofuku Ando',1,8,"Do the following statements agree with the information in the passage? Write TRUE, FALSE or NOT GIVEN.",
 tf(("The people Ando saw in Osaka were waiting for hot soup.",'T',"they wanted a bowl of hot noodle soup",'Khớp ý hoàn toàn.'),
    ("Ando had to sell his house in 1957.",'F',"he lost almost everything except his house",'except his house nghĩa là vẫn còn nhà.'),
    ("Ando's wife helped him with the tests in the shed.",'NG',"he watched his wife frying vegetables",'Bài chỉ nói ông nhìn vợ nấu ăn, không nói bà giúp thí nghiệm.'),
    ("When it first appeared, Chicken Ramen was cheaper than fresh noodles.",'F',"it cost about six times as much as fresh noodles",'Đắt gấp sáu lần, ngược với cheaper.'),
    ("The American managers did not like the taste of the noodles.",'NG',"broke the noodles into pieces, dropped them into paper cups",'Bài tả cách ăn, không nói thích hay không thích.'),
    ("Cup Noodles can be cooked and eaten in the same container.",'T',"the packet could also be the cooking pot and the bowl",'same container = packet là nồi và là bát.'),
    ("Ando was still alive when his noodles were eaten in space.",'T',"in 2005, when he was 95, a Japanese astronaut ate",'Năm 2005 ông 95 tuổi.')))

ex('R10','P2','sent','Điền câu: từ gian bếp tới vũ trụ',1,7,"Complete the sentences. Write NO MORE THAN TWO WORDS from the passage for each answer.",
 gp(("After the war, ___ was difficult to get in Japan.",'food',"food was hard to find in Japan",'difficult to get = hard to find.'),
    ("Ando did his tests in a wooden ___ behind his house.",'shed',"built a small wooden shed in his back garden",'behind his house = in his back garden.'),
    ("For a year he slept for only about ___ each night.",'four hours|4 hours',"he slept about four hours a night",'each night = a night.'),
    ("He found the answer while his wife was frying ___ .",'vegetables',"watched his wife frying vegetables",'Sau frying cần tân ngữ.'),
    ("In America, people put the noodles into ___ .",'paper cups',"dropped them into paper cups",'put = dropped. Đủ hai từ, đừng quên s.'),
    ("They ate the noodles with a ___ .",'fork',"ate them with a fork",'Sau a cần danh từ số ít.'),
    ("In 2005 a Japanese ___ tried a special version of the soup.",'astronaut',"a Japanese astronaut ate a special version",'tried = ate.')),
 limit='NO MORE THAN TWO WORDS')

passage('P3',2,'From Church Garden to World Power: Coffee in Vietnam','Cà phê Việt Nam: từ vườn nhà thờ ra thế giới','Kinh tế, văn hoá',[
('A',"Coffee is not native to Vietnam. Most historians agree that the first plants were brought by French missionaries in 1857, but for several decades they were little more than a curiosity in church gardens. Large plantations appeared only towards the end of the nineteenth century. Farmers first tried arabica, the variety with the finest reputation, yet it suffered badly from disease in the hot, wet lowlands."),
('B',"The solution was robusta, which the French introduced in 1908. As its name suggests, robusta is a strong plant. It resists insects and disease, produces more fruit per tree and contains nearly twice as much caffeine as arabica, which gives the drink its bitter, powerful taste. Above all, it suits the Central Highlands, where red volcanic soil and a clear dry season offer almost ideal conditions. Today robusta accounts for more than ninety per cent of the country's harvest."),
('C',"The real boom came much later. After economic reforms began in 1986, thousands of families moved to the highlands and planted coffee, often on land where nothing had been farmed before. In less than fifteen years Vietnam climbed from a minor producer to second place in the world, behind only Brazil, a position it still holds. The speed of this change surprised everybody, and the sudden flood of beans helped to push world prices to a historic low in the early 2000s."),
('D',"Shortage, as well as plenty, has shaped the way Vietnamese people drink coffee. Fresh milk was hard to find in a hot country without a dairy tradition, so drinkers turned to sweet condensed milk, which could be kept in a tin for months. In 1946, when milk of any kind was scarce in Hanoi, a hotel barman named Nguyen Van Giang whipped egg yolk with sugar until it looked like cream and poured it on top of the coffee. His egg coffee is still served in the café that his family runs in the Old Quarter."),
('E',"The traditional tool for making coffee is the phin, a small metal filter that sits on top of a glass. First, the filter is warmed with a little hot water. Two or three spoonfuls of ground coffee are then added and pressed gently with a flat lid. Next, a small amount of hot water is poured in and left for about thirty seconds, so that the coffee swells. The filter is then filled to the top and covered. The coffee should fall slowly, drop by drop, for four or five minutes. If it runs too fast, the drink will be weak; if it does not run at all, the coffee has been pressed too hard."),
('F',"Farmers now face new questions. Rainfall in the highlands is becoming less predictable, and many wells run dry before the end of the season. Some growers are planting pepper, durian or avocado between the coffee trees, partly for shade and partly so that a bad year for one crop does not ruin the whole family. Others are aiming for quality instead of quantity, picking only ripe red fruit and selling it at a higher price.")],
['National Geographic (Vietnam coffee culture)','SBS Food','Vietcetera (The Robusta Revolution)'])

ex('R11','P3','flow','Pha một ly cà phê phin',2,7,"Complete the flow-chart. Write ONE WORD ONLY from the passage for each answer.",
 gp(("Warm the ___ with a little hot water.",'filter|phin',"the filter is warmed with a little hot water",'Câu bị động trong bài đổi thành câu mệnh lệnh.'),
    ("Add two or three spoonfuls of ___ coffee.",'ground',"Two or three spoonfuls of ground coffee",'ground coffee là cà phê đã xay, không phải mặt đất.'),
    ("Press gently with a flat ___ .",'lid',"pressed gently with a flat lid",'Sau tính từ flat cần danh từ.'),
    ("Pour in a small amount of water and wait for about thirty ___ .",'seconds',"left for about thirty seconds",'Sau thirty cần danh từ số nhiều.'),
    ("Fill the filter to the ___ and cover it.",'top',"The filter is then filled to the top and covered",'to the + danh từ.'),
    ("Let the coffee fall slowly, drop by ___ .",'drop',"drop by drop",'Cụm cố định drop by drop: từng giọt.'),
    ("If it runs too fast, the drink will be ___ .",'weak',"If it runs too fast, the drink will be weak",'will be + tính từ.')),
 limit='ONE WORD ONLY',head='HOW TO MAKE COFFEE WITH A PHIN')

ex('R12','P3','note','Bảng mốc lịch sử cà phê Việt Nam',2,7,"Complete the table. Write NO MORE THAN TWO WORDS from the passage for each answer.",
 gp(("1857 | The first plants were brought by French ___ .",'missionaries',"brought by French missionaries in 1857",'missionaries: nhà truyền giáo.'),
    ("End of the 1800s | Large ___ appeared.",'plantations',"Large plantations appeared only towards the end of the nineteenth century",'Cuối thế kỷ 19 = end of the 1800s.'),
    ("1908 | A stronger variety, ___ , was introduced.",'robusta',"robusta, which the French introduced in 1908",'stronger = a strong plant.'),
    ("1946 | A Hanoi barman mixed ___ with sugar to make a new drink.",'egg yolk',"whipped egg yolk with sugar",'mixed = whipped. Đủ hai từ.'),
    ("1986 | Economic ___ began, and many families moved to the highlands.",'reforms',"After economic reforms began in 1986",'reforms: các cải cách, có s.'),
    ("Early 2000s | World ___ fell to a historic low.",'prices',"push world prices to a historic low",'fell to = push ... to.'),
    ("Today | Many ___ run dry before the end of the season.",'wells',"many wells run dry before the end of the season",'wells ở đây là giếng nước.')),
 limit='NO MORE THAN TWO WORDS',head='COFFEE IN VIETNAM: KEY DATES',table=True)

ex('R13','P3','bank','Tóm tắt: uống cà phê kiểu Việt Nam',2,7,"Complete the summary using the list of words, A–K, below.",
 mt(("Vietnamese coffee culture grew partly out of ___ .",'C',"Shortage, as well as plenty, has shaped the way",'grew out of = has shaped.'),
    ("Because fresh milk was ___ ,",'F',"Fresh milk was hard to find",'rare = hard to find.'),
    ("people used a sweet tinned product that could be ___ for a long time.",'I',"could be kept in a tin for months",'stored = kept; a long time = for months.'),
    ("When this was also hard to get, a barman in Hanoi mixed egg yolk and sugar into a topping that looked like ___ .",'A',"until it looked like cream",'looked like giữ nguyên, tìm danh từ sau nó.'),
    ("These days growers worry about ___ rain,",'K',"Rainfall in the highlands is becoming less predictable",'unreliable = less predictable.'),
    ("and many mix several ___ on the same land to spread the risk.",'D',"planting pepper, durian or avocado between the coffee trees",'pepper, durian, avocado gọi chung là crops.'),
    ("A few try to earn more by selling only the ___ fruit.",'H',"picking only ripe red fruit and selling it at a higher price",'best = ripe red, bán giá cao hơn.')),
 bank=[('A','cream'),('B','butter'),('C','shortage'),('D','crops'),('E','wealth'),('F','rare'),('G','regular'),('H','best'),('I','stored'),('J','cheapest'),('K','unreliable')],summary=True)

ex('R14','P3','tfng','Thám tử T/F/NG: cà phê',2,8,"Do the following statements agree with the information in the passage? Write TRUE, FALSE or NOT GIVEN.",
 tf(("French missionaries hoped to make money from the first coffee plants.",'NG',"brought by French missionaries in 1857",'Bài không nói họ trồng để kiếm tiền hay không.'),
    ("Arabica grew well in the hot, wet lowlands.",'F',"it suffered badly from disease in the hot, wet lowlands",'suffered badly là phát triển kém.'),
    ("Robusta contains more caffeine than arabica.",'T',"contains nearly twice as much caffeine as arabica",'twice as much = more.'),
    ("Most of the coffee grown in Vietnam today is robusta.",'T',"robusta accounts for more than ninety per cent of the country's harvest",'most = more than ninety per cent.'),
    ("Vietnam now produces more coffee than Brazil.",'F',"second place in the world, behind only Brazil",'behind Brazil là đứng sau Brazil.'),
    ("The rapid growth of Vietnamese coffee made world prices rise.",'F',"helped to push world prices to a historic low",'Giá xuống thấp kỷ lục, không phải tăng.'),
    ("Nguyen Van Giang worked in a hotel when he made the first egg coffee.",'T',"a hotel barman named Nguyen Van Giang",'worked in a hotel = a hotel barman.'),
    ("Farmers who plant durian earn more than those who grow only coffee.",'NG',"so that a bad year for one crop does not ruin the whole family",'Bài nói trồng xen để giảm rủi ro, không so thu nhập.')))

ex('R15','P3','mcq','Trắc nghiệm: vì sao robusta thắng?',2,8,"Choose the correct letter, A, B, C or D.",
 mc(("What does the writer say about coffee in Vietnam before the end of the nineteenth century?",["It was grown on many large farms.","It was not yet an important crop.","It was drunk only by the French.","It was sold mostly to other countries."],1,"little more than a curiosity in church gardens",'little more than a curiosity: chỉ là thứ lạ mắt, chưa quan trọng.'),
    ("Robusta did well in the Central Highlands mainly because",["people preferred its taste to arabica.","farmers had grown it there before.","the soil and the weather were right for it.","it needed no care at all."],2,"red volcanic soil and a clear dry season offer almost ideal conditions",'soil and weather = red volcanic soil and a clear dry season.'),
    ("According to paragraph C, what surprised people?",["how quickly production increased","how few families moved to the highlands","how expensive the beans became","how much coffee Brazil lost"],0,"The speed of this change surprised everybody",'speed = how quickly.'),
    ("Why did coffee drinkers start to use condensed milk?",["It was healthier than fresh milk.","It could be stored for a long time.","It was less sweet than sugar.","It was made in Hanoi."],1,"could be kept in a tin for months",'stored for a long time = kept for months.'),
    ("What is one advantage of growing several crops together?",["Farmers can pick the coffee earlier.","The coffee tastes better.","Families are safer if one crop does badly.","Less money is spent on water."],2,"a bad year for one crop does not ruin the whole family",'does badly = a bad year.')))

passage('P4',2,'The Unicorn of the Annamites','Kỳ lân của dãy Trường Sơn','Môi trường',[
('A',"In May 1992 a team of Vietnamese scientists and their colleagues from the wildlife organisation WWF were surveying the forests of Vu Quang, near the border with Laos. In the homes of local hunters they noticed something strange: pairs of long, almost straight horns that matched no animal in their books. DNA tests later confirmed what they suspected. The horns belonged to a large mammal that was completely new to science, the first such discovery for more than fifty years."),
('B',"The local people had never needed a discovery. They had always known the animal and called it the saola, a name that means 'spinning-wheel posts', because its two parallel horns look like the wooden arms that hold the thread on a spinning wheel. Both males and females carry these horns, which can reach half a metre in length. Although it has the elegant shape of an antelope, the saola is in fact more closely related to wild cattle."),
('C',"More than thirty years later, remarkably little is known about how saola live. No biologist has ever reported seeing one in the wild. Almost everything we know comes from a few animals that villagers caught, none of which survived for long, and from a handful of photographs taken by automatic cameras. The most recent of these was taken in the forests of central Vietnam in September 2013. It showed a single saola walking out of the picture at dusk."),
('D',"What threatens the saola is not a love of saola meat or horns. Hunters rarely look for the animal at all. The danger comes from snares, simple loops of wire that are set on the forest floor to catch wild pigs, deer and civets, which are sold to city restaurants. A snare costs almost nothing and catches whatever steps into it. Forest guards have removed tens of thousands of them from the reserves where saola may live, only to find new ones a few weeks later."),
('E',"Nobody can say how many saola are left. Most estimates put the number below one hundred, and some experts fear that there may be only a few dozen. The animals are scattered over a mountain range hundreds of kilometres long, so even if they survive, a male and a female may never meet. For this reason many conservationists believe that guarding the forest is no longer enough."),
('F',"Their plan is to find the last animals and bring them together in a breeding centre, where their young can grow up in safety before being returned to the forest. The search itself is difficult. Teams now look for footprints and dung, collect leeches, whose stomachs may contain saola blood, and work with trained dogs. Critics say that catching such a rare animal is a terrible risk. Supporters answer that doing nothing is a greater one.")],
['WWF (In Viet Nam, a search for the elusive saola)','IUCN Saola Working Group','HowStuffWorks (Saola)'])

ex('R16','P4','head','Ghép tiêu đề: sao la',2,9,"The passage has six paragraphs, A–F. Choose the correct heading for each paragraph from the list of headings below.",
 mt(('Paragraph A','iii',"In the homes of local hunters they noticed something strange",'Đoạn A kể chuyện thấy cặp sừng lạ trong nhà thợ săn.'),
    ('Paragraph B','vi',"a name that means 'spinning-wheel posts'",'Đoạn B giải thích tên gọi và họ hàng của sao la.'),
    ('Paragraph C','i',"No biologist has ever reported seeing one in the wild",'Chỉ có ảnh từ máy ảnh tự động, nhà khoa học chưa ai thấy tận mắt.'),
    ('Paragraph D','iv',"Hunters rarely look for the animal at all",'Bẫy đặt cho con khác nhưng sao la dính phải: bị bắt do vô tình.'),
    ('Paragraph E','v',"scattered over a mountain range hundreds of kilometres long",'Ít con và sống cách xa nhau.'),
    ('Paragraph F','ii',"Critics say that catching such a rare animal is a terrible risk",'Kế hoạch nhân nuôi có người chê, có người ủng hộ.')),
 bank=[('i','An animal that cameras have seen but scientists have not'),('ii','A plan that divides opinion'),('iii','Strange horns in a hunter\'s home'),('iv','Caught by accident'),('v','Few animals, far apart'),('vi','A name and a family'),('vii','Why tourists visit the forest'),('viii','A favourite dish in local villages')])

ex('R17','P4','sent','Điền câu: dấu vết sao la',2,7,"Complete the sentences. Write NO MORE THAN TWO WORDS from the passage for each answer.",
 gp(("Scientists first saw the horns in the homes of local ___ .",'hunters',"In the homes of local hunters",'Danh từ chỉ người, số nhiều.'),
    ("The name 'saola' compares the horns to parts of a ___ .",'spinning wheel',"the thread on a spinning wheel",'compares to = look like. Danh từ ghép hai từ.'),
    ("The saola's closest relatives are ___ .",'wild cattle',"more closely related to wild cattle",'closest relatives = more closely related.'),
    ("The last photograph was taken at ___ in September 2013.",'dusk',"walking out of the picture at dusk",'at dusk: lúc chạng vạng.'),
    ("Snares are made from loops of ___ .",'wire',"simple loops of wire",'made from + chất liệu.'),
    ("Animals caught in snares are often sold to ___ .",'city restaurants',"which are sold to city restaurants",'Đủ hai từ và có s.'),
    ("The blood inside ___ can show that a saola has been near.",'leeches',"collect leeches, whose stomachs may contain saola blood",'inside = stomachs may contain.')),
 limit='NO MORE THAN TWO WORDS')

ex('R18','P4','tfng','Thám tử T/F/NG: sao la',2,8,"Do the following statements agree with the information in the passage? Write TRUE, FALSE or NOT GIVEN.",
 tf(("The scientists went to Vu Quang in 1992 to look for a new large animal.",'NG',"were surveying the forests of Vu Quang",'Họ khảo sát rừng, bài không nói mục đích là tìm loài lớn mới.'),
    ("Only male saola have horns.",'F',"Both males and females carry these horns",'Both trái với Only male.'),
    ("The saola looks more like an antelope than like its closest relatives.",'T',"has the elegant shape of an antelope, the saola is in fact more closely related to wild cattle",'Dáng linh dương nhưng họ hàng là bò rừng.'),
    ("In 2013 a biologist took a photograph of a saola.",'F',"photographs taken by automatic cameras",'Ảnh do máy tự động chụp, chưa nhà sinh học nào thấy.'),
    ("Most hunters set snares in order to catch saola.",'F',"Hunters rarely look for the animal at all",'Bẫy dành cho lợn rừng, hươu, cầy.'),
    ("New snares soon appear after the old ones are taken away.",'T',"only to find new ones a few weeks later",'soon = a few weeks later; taken away = removed.'),
    ("The breeding centre will be built in Laos.",'NG',"bring them together in a breeding centre",'Bài không nói trung tâm đặt ở đâu.'),
    ("Some people think that catching saola for breeding is too dangerous.",'T',"Critics say that catching such a rare animal is a terrible risk",'dangerous = a terrible risk.')))

ex('R19','P4','ref','Truy tìm đại từ trong bài sao la',2,6,"Look back at the passage. What does each word in bold refer to?",
 mc(("Paragraph B: \"called **it** the saola\"",['the animal','the discovery','the forest'],0,"They had always known the animal and called it the saola",'it thay cho danh từ số ít gần nhất hợp nghĩa: the animal.'),
    ("Paragraph C: \"none of **which** survived for long\"",['biologists','photographs','animals that villagers caught'],2,"a few animals that villagers caught, none of which survived",'which đứng ngay sau animals; chỉ con vật mới survive.'),
    ("Paragraph C: \"The most recent of **these**\"",['animals','photographs','villagers'],1,"a handful of photographs taken by automatic cameras. The most recent of these was taken",'Động từ was taken chỉ hợp với ảnh.'),
    ("Paragraph D: \"catches whatever steps into **it**\"",['a snare','a restaurant','the forest'],0,"A snare costs almost nothing and catches whatever steps into it",'Con vật bước vào chiếc bẫy.'),
    ("Paragraph D: \"only to find new **ones**\"",['guards','reserves','snares'],2,"removed tens of thousands of them",'ones = snares, vì vừa gỡ bẫy cũ xong lại thấy bẫy mới.'),
    ("Paragraph F: \"**Their** plan\"",["the hunters'","the conservationists'","the saola's"],1,"many conservationists believe that guarding the forest is no longer enough",'Người lên kế hoạch được nhắc ở cuối đoạn E.'),
    ("Paragraph F: \"doing nothing is a greater **one**\"",['risk','animal','plan'],0,"catching such a rare animal is a terrible risk",'a greater one = a greater risk.')))

ex('R20','P4','short','Trả lời ngắn về sao la',2,6,"Answer the questions. Write NO MORE THAN THREE WORDS AND/OR A NUMBER from the passage for each answer.",
 gp(("In which month did the team visit Vu Quang?",'May|in May',"In May 1992",'which month nên chỉ ghi May.'),
    ("How long can the horns grow?",'half a metre|half a meter',"can reach half a metre in length",'How long hỏi độ dài. Đúng ba từ.'),
    ("When was the last photograph of a saola taken?",'September 2013|in September 2013',"in September 2013",'last = the most recent.'),
    ("How much does a snare cost?",'almost nothing',"A snare costs almost nothing",'Câu trả lời không phải lúc nào cũng là số.'),
    ("Where do conservationists want to bring the last animals together?",'a breeding centre|breeding centre|in a breeding centre|a breeding center|breeding center',"bring them together in a breeding centre",'Hỏi Where nên tìm nơi chốn.'),
    ("Which animals have been taught to help the search teams?",'trained dogs|dogs',"work with trained dogs",'been taught = trained.')),
 limit='NO MORE THAN THREE WORDS AND/OR A NUMBER')
