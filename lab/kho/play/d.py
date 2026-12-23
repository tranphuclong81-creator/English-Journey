# Lồng tiếng: 6 phim ngắn. Mỗi câu: vai, lời, dịch, (tốc độ, nhấn nhá, kiểu) kiểu: '' thường, 'w' thì thầm
F=[]
def film(id,lv,mins,name,vi,cast,lines,about): F.append(dict(id=id,lv=lv,mins=mins,name=name,vi=vi,cast=cast,lines=lines,about=about))
film('D01',1,5,'The Capybara at Table Five','Vị khách ở bàn số 5',{'A':('Mia','cô phục vụ','uf3'),'B':('Ben','khách uống nước','um3')},[
 ('A',"Good morning! Are you ready to order?","Chào buổi sáng! Anh gọi món được chưa ạ?",(1,1.2,'')),
 ('B',"Yes, please. Could I have a hot chocolate?","Vâng. Cho mình một ly sô-cô-la nóng nhé?",(1,1.1,'')),
 ('A',"Of course. And for your friend?","Dạ được. Còn bạn của anh thì sao ạ?",(1,1.15,'')),
 ('B',"My friend? I'm here on my own.","Bạn mình á? Mình đi một mình mà.",(1,1.2,'')),
 ('A',"Then who's that sitting next to you?","Vậy ai đang ngồi cạnh anh thế kia?",(1,1.2,'')),
 ('B',"Wait. Is that a capybara?","Khoan. Đó là con capybara hả?",(.98,1.35,'')),
 ('A',"Yes! He comes in every Tuesday.","Đúng rồi! Thứ Ba nào bạn ấy cũng ghé.",(1,1.2,'')),
 ('B',"He looks so relaxed. What does he usually have?","Trông thư thái ghê. Bạn ấy hay gọi món gì?",(1,1.15,'')),
 ('A',"Carrot cake. And he never leaves a crumb.","Bánh cà rốt. Và chưa bao giờ chừa lại một mẩu vụn.",(1,1.15,'')),
 ('B',"All right, then. Two slices of carrot cake, please!","Được thôi. Cho hai miếng bánh cà rốt nhé!",(1.02,1.3,''))],"Ben vào quán một mình. Nhưng cô phục vụ lại hỏi bạn của anh muốn uống gì.")
film('D02',1,5,'Wrong Platform','Nhầm sân ga',{'A':('Nina','cô hành khách','af1'),'B':('Leo','anh nhân viên ga','um1')},[
 ('A',"Excuse me! Is this the train to London?","Anh ơi! Đây có phải tàu đi London không ạ?",(1.04,1.25,'')),
 ('B',"No, sorry. London trains go from platform one.","Dạ không. Tàu đi London chạy từ ke số một.",(1,1.05,'')),
 ('A',"Oh no! When does it leave?","Thôi chết! Khi nào tàu chạy ạ?",(1.05,1.35,'')),
 ('B',"In two minutes. You'd better run!","Hai phút nữa. Cô chạy nhanh lên!",(1.04,1.2,'')),
 ('A',"I can't run! My suitcase weighs a ton.","Không chạy nổi! Va li của tôi nặng cả tấn.",(1.04,1.3,'')),
 ('B',"What have you got in there? Bricks?","Cô để gì trong đó vậy? Gạch à?",(1,1.2,'')),
 ('A',"Just some clothes, a few books, and,","Chỉ ít quần áo, vài cuốn sách, và…",(.97,1.1,'')),
 ('B',"Er, did your suitcase just move?","Ơ, va li của cô vừa nhúc nhích hả?",(.96,1.3,'')),
 ('A',"Oh. That's Gerald. He hates flying.","À. Đó là Gerald. Cậu ấy ghét đi máy bay.",(.98,1.1,'')),
 ('B',"A penguin who hates flying? Come on, I'll carry him!","Chim cánh cụt mà ghét bay? Đi nào, tôi bế cậu ấy cho!",(1.03,1.3,''))],"Còn hai phút nữa tàu chạy, Nina đứng nhầm chỗ, và va li thì nặng một cách kỳ lạ.")
film('D03',2,5,'The Hat Thief','Kẻ trộm nón lá',{'A':('Emma','cô du khách','uf1'),'B':('Sam','anh bạn mất nón','am2')},[
 ('A',"Sam! Where's your hat?","Sam! Nón của bạn đâu rồi?",(1.03,1.25,'')),
 ('B',"It was on my head a minute ago!","Mới phút trước còn trên đầu mình mà!",(1.03,1.3,'')),
 ('A',"Look up there! That monkey's got it!","Nhìn lên kia! Con khỉ kia lấy rồi!",(1.05,1.35,'')),
 ('B',"Hey! Give that back!","Này! Trả lại đây!",(1.03,1.4,'')),
 ('A',"Shouting won't help. He thinks it's a game.","La hét không ích gì đâu. Nó tưởng đang chơi đó.",(1,1.1,'')),
 ('B',"But my grandma gave me that hat!","Nhưng cái nón đó bà ngoại tặng mình!",(1,1.3,'')),
 ('A',"Don't worry. Have you got any food?","Đừng lo. Bạn có đồ ăn gì không?",(1,1.15,'')),
 ('B',"Only a banana.","Có mỗi trái chuối.",(.97,1.1,'')),
 ('A',"Perfect! Hold it up, nice and slowly.","Tuyệt! Giơ lên đi, từ từ thôi.",(.98,1.2,'')),
 ('B',"It worked! He's giving it back!","Được rồi! Nó đang trả nón kìa!",(1.05,1.4,'')),
 ('A',"Great. But now he's got my sunglasses.","Hay quá. Nhưng giờ nó lấy kính của mình rồi.",(.97,1.1,''))],"Giữa phố, chiếc nón lá của Sam biến mất. Thủ phạm đang ngồi trên cây.")
film('D04',2,5,'Before You Go','Trước lúc lên máy bay',{'A':('Anna','người sắp đi xa','uf2'),'B':('Tom','người ở lại','um2')},[
 ('A',"Well, this is it. They're calling my flight.","Vậy là tới lúc rồi. Họ gọi chuyến bay của mình kìa.",(.97,1.1,'')),
 ('B',"Have you got your passport?","Bạn mang hộ chiếu chưa?",(1,1.1,'')),
 ('A',"Yes, Tom. You've asked me three times!","Rồi, Tom. Bạn hỏi ba lần rồi đó!",(1,1.2,'')),
 ('B',"Sorry. I'm just going to miss you.","Xin lỗi. Chỉ là mình sẽ nhớ bạn lắm.",(.94,1.05,'')),
 ('A',"It's only six months. I'll call you every week.","Có sáu tháng thôi mà. Tuần nào mình cũng gọi.",(.98,1.1,'')),
 ('B',"Every week? I was hoping for every day!","Mỗi tuần? Mình tưởng là mỗi ngày chứ!",(1.02,1.3,'')),
 ('A',"Here, I made this for you. Open it.","Nè, mình làm cái này cho bạn. Mở ra đi.",(.98,1.15,'')),
 ('B',"It's a photo of us! I love it.","Ảnh của tụi mình! Mình thích lắm.",(1,1.3,'')),
 ('A',"Look after yourself, OK?","Nhớ giữ sức khỏe nha?",(.95,1.1,'')),
 ('B',"You too. Now go, or you'll miss your plane!","Bạn cũng vậy. Đi đi, không là trễ máy bay đó!",(1.02,1.2,''))],"Anna sắp bay sang Sydney sáu tháng. Tom hỏi hộ chiếu tới lần thứ ba.")
film('D05',2,5,'One Umbrella','Chung một chiếc ô',{'A':('Lily','cô gái chờ xe buýt','uf4'),'B':('Jack','chàng trai có ô','um3')},[
 ('B',"Terrible weather, isn't it?","Thời tiết tệ quá ha?",(1,1.15,'')),
 ('A',"Awful! And my bus is twenty minutes late.","Tệ thật! Mà xe buýt của mình trễ hai mươi phút rồi.",(1,1.2,'')),
 ('B',"You're getting soaked. Would you like to share my umbrella?","Bạn ướt hết rồi kìa. Che chung ô với mình không?",(1,1.15,'')),
 ('A',"Are you sure? That's so kind of you.","Được không vậy? Bạn tốt bụng quá.",(1,1.2,'')),
 ('B',"No problem. I'm Jack, by the way.","Có gì đâu. À mình là Jack.",(1,1.1,'')),
 ('A',"Nice to meet you, Jack. I'm Lily.","Rất vui được gặp bạn, Jack. Mình là Lily.",(1,1.15,'')),
 ('B',"Look over there! Somebody's enjoying the rain.","Nhìn kìa! Có người đang thích mưa lắm.",(1.02,1.3,'')),
 ('A',"Ha! That duck is happier than all of us.","Ha! Con vịt đó vui hơn cả đám mình.",(1,1.25,'')),
 ('B',"There's a café on the corner. Do you fancy a hot drink?","Có quán cà phê ở góc đường. Bạn muốn uống gì nóng không?",(1,1.15,'')),
 ('A',"I'd love one. But only if the duck can come too!","Thích lắm. Nhưng phải cho vịt đi cùng nha!",(1.02,1.3,''))],"Trời mưa tầm tã, xe buýt trễ, hai người lạ và đúng một chiếc ô.")
film('D06',3,5,'Shh! Surprise!','Suỵt! Bất ngờ chưa!',{'A':('Zoe','người bày tiệc','af2'),'B':('Max','cậu bạn háu ăn','um1')},[
 ('A',"Quick, turn off the lights! He's coming!","Nhanh, tắt đèn đi! Ông ấy tới rồi!",(1.07,1.35,'')),
 ('B',"Where shall we hide?","Trốn ở đâu bây giờ?",(1.03,1.2,'')),
 ('A',"Behind the sofa. And stop eating the cake!","Sau ghế sofa. Và thôi ăn bánh đi!",(1.03,1.25,'')),
 ('B',"Sorry. I didn't have any lunch.","Xin lỗi. Trưa nay mình chưa ăn gì.",(1,1.1,'w')),
 ('A',"Shh! I can hear someone at the door.","Suỵt! Có tiếng người ngoài cửa.",(.98,1.15,'w')),
 ('B',"Oh no. I think I'm going to sneeze.","Thôi rồi. Hình như mình sắp hắt xì.",(1,1.2,'w')),
 ('A',"Don't you dare!","Bạn dám!",(1,1.35,'w')),
 ('B',"Ah, ah, atchoo!","Ắt, ắt, ắt xì!",(.92,1.4,'')),
 ('A',"Surprise! Happy birthday, Mr Brown!","Bất ngờ chưa! Chúc mừng sinh nhật ông Brown!",(1.05,1.45,'')),
 ('B',"Er, Zoe? That's not Mr Brown. That's his cat.","Ơ, Zoe? Đó đâu phải ông Brown. Đó là con mèo của ông mà.",(.97,1.15,''))],"Đèn tắt, bánh sẵn sàng, ai cũng nín thở. Rồi Max thấy ngứa mũi.")
