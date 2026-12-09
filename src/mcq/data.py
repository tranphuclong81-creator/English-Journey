# Dữ liệu 40 câu: đáp án đúng, và LÝ DO từng đáp án (đúng và nhiễu) + câu bằng chứng trong transcript.
# Mỗi lựa chọn: (chữ, nội dung, đúng?, loại bẫy, lý do tiếng Việt, [đoạn văn bản bằng chứng trong transcript])
TRAPS = {
  'neg':  ['Bị phủ định / sửa lại', 'Người nói có nhắc tới, nhưng ngay sau đó phủ định, bác bỏ hoặc đổi ý.'],
  'time': ['Sai thời điểm', 'Chuyện có thật nhưng ở thời điểm khác (đã qua, kế hoạch tương lai, hoặc lúc trước khi đổi ý).'],
  'who':  ['Nói về người khác', 'Thông tin đúng nhưng là của người khác, không phải nhân vật mà câu hỏi hỏi.'],
  'ment': ['Có nhắc nhưng không phải điều được hỏi', 'Từ khoá xuất hiện trong bài nhưng đóng vai trò khác, không trả lời đúng câu hỏi.'],
  'para': ['Gần giống nhưng khác nghĩa', 'Nghe giống đáp án đúng nhưng nội dung hơi lệch so với điều người nói thực sự nói.'],
  'none': ['Không có trong bài', 'Hoàn toàn không được nói tới; chỉ là phương án nghe có vẻ hợp lý.'],
}
G = []
def mc(n, q, opts): return {'kind': 'mc', 'n': n, 'q': q, 'opts': opts}
def o(l, t, ok, trap, why, ev): return {'l': l, 't': t, 'ok': ok, 'trap': trap, 'why': why, 'ev': ev}

# ---------- Section 1, câu 1-6 ----------
G.append({'id': 1, 'sec': 1, 'title': 'Section 1 · Questions 1–6', 'sub': 'Reflective Journal Assignment', 'qs': [
 mc(1, 'What should be firstly included in reflective journal?', [
  o('A', 'Topics he is going to talk about', False, 'none', 'Giáo sư không hề nói tới "chủ đề sẽ nói". Người nghe chỉ thấy chung chung "journal" nên dễ chọn theo cảm giác.', []),
  o('B', 'Study aims for the module', True, 'para', '"Study goals you set yourself at the beginning of the module" = study aims for the module (goals → aims). Giáo sư dùng từ "Firstly" đúng thứ tự hỏi.', ['you should include the study goals']),
  o('C', 'Suggestions from others', False, 'neg', 'Annie là người đề xuất "Perhaps suggestions from others?", nhưng giáo sư đáp ngay "No, no." rồi mới nói đáp án thật. Nghe thấy từ khoá chưa chắc là đáp án.', ['Perhaps suggestions from others', 'No, no. Firstly'])]),
 mc(2, 'The woman has got', [
  o('A', 'A lot of friends to help her', False, 'who', 'Annie chỉ nói bạn bè của họ có danh mục tài liệu dài hơn ("friends\' bibliographies are longer"). Đó là chuyện của bạn bè, không phải cô có nhiều bạn giúp đỡ.', ["Most of our friends' bibliographies are longer"]),
  o('B', 'Several books that may be useful', False, 'para', 'Giáo sư nói về "a wide range of resources" (nhiều loại nguồn tư liệu), không nói riêng về sách và cũng không nói "có thể hữu ích".', ['used a wide range of resources']),
  o('C', 'Sufficient resources showing that she is a good technology user', True, 'para', '"A wide range of resources which shows that you have made effective use of communication technology" = đủ nguồn tư liệu chứng tỏ dùng công nghệ tốt.', ['effective use of communication technology'])]),
 mc(3, 'What was the man\'s biggest achievement in the past?', [
  o('A', 'He worked as a waiter in a restaurant', False, 'ment', 'Tom có nói mình làm bồi bàn, nhưng chính anh nói "I don\'t know what my greatest achievement actually is". Làm bồi bàn là công việc, chưa phải thành tựu lớn nhất.', ["I've only ever worked as a waiter"]),
  o('B', 'He got an offer to lead a team', True, 'para', 'Tom được đề nghị làm trưởng nhóm ("asked to become the team leader"), giáo sư xác nhận "you were offered the position of the team leader". Anh tưởng nhỏ nhưng đó mới là thành tựu.', ['asked to become the team leader', 'offered the position of the team leader']),
  o('C', 'He became the chairman of the student union.', False, 'none', 'Bài không hề nhắc tới hội sinh viên hay chức chủ tịch.', [])]),
 mc(4, 'The man decides to', [
  o('A', 'Do it by himself', False, 'none', 'Không có câu nào nói Tom tự làm một mình. Tom đang hỏi giáo sư và học cách làm.', []),
  o('B', 'Find a tutor', False, 'none', 'Họ đã hỏi giáo sư trực tiếp. Không ai nhắc tới việc tìm gia sư.', []),
  o('C', 'Listen to others', True, 'para', '"I guess I should start listening to others more often" — Tom quyết định lắng nghe người khác nhiều hơn.', ['I should start listening to others'])]),
 mc(5, 'What is the man\'s attitude after discussion?', [
  o('A', 'He thinks it is useless.', False, 'neg', 'Annie mới là người cho rằng một bài tập khác là "pointless" (ở đoạn sau). Sau buổi thảo luận Tom nói ngược lại, anh thấy bài này hữu ích.', ['a really useful exercise']),
  o('B', 'He is looking forward to it.', True, 'para', '"I\'m actually starting to look forward to writing this now" — nhắc đúng cụm look forward to.', ['starting to look forward to writing this']),
  o('C', 'He feels uncertain about it.', False, 'time', 'Tom từng bối rối trước buổi gặp ("I don\'t know what my greatest achievement actually is"). Câu hỏi hỏi thái độ SAU khi thảo luận nên đáp án này sai thời điểm.', ["I don't know what my greatest achievement"])]),
 mc(6, 'What should be shown in man\'s reflective journal?', [
  o('A', 'Self-awareness', True, 'para', '"I definitely need to start displaying some self-awareness" — Tom cần thể hiện sự tự nhận thức.', ['displaying some self-awareness']),
  o('B', 'mistakes', False, 'none', 'Chỉ nhắc "strengths and weaknesses" (điểm mạnh yếu), không bàn tới "mistakes" (lỗi sai).', ['identifying my strengths and weaknesses']),
  o('C', 'achievements', False, 'ment', 'Phần "achievement" có trong đề bài tập và vừa được bàn, nhưng điều giáo sư chỉ ra là Tom cần "self-awareness" để thể hiện trong journal.', ['biggest achievement in the past'])]),
]})

# ---------- Section 1, câu 7-10 (nối) ----------
G.append({'id': 2, 'sec': 1, 'title': 'Section 1 · Questions 7–10', 'sub': 'Attitude toward activities of study', 'kind': 'match',
 'list': {'A': 'Define a problem', 'B': 'Independent learning', 'C': 'Develop study skills', 'D': 'Gain confidence', 'E': 'Find it difficult'},
 'qs': [
 {'kind': 'match', 'n': 7, 'q': 'Writing an essay', 'ans': 'A', 'why': 'Tom: viết essay giúp "identifying and resolving a problem" vì phải nêu vấn đề ở phần mở đầu rồi giải quyết nó → Define a problem.', 'ev': ['writing an essay might be a way of identifying and resolving a problem']},
 {'kind': 'match', 'n': 8, 'q': 'Taking exams', 'ans': 'D', 'why': 'Tom nói "taking exams enables you to become more confident in yourself" → Gain confidence. Trước đó anh nghĩ thi cử phát triển "nhiều bộ kỹ năng" (nên dễ chọn C), nhưng "if I really had to choose" mới là câu chốt.', 'ev': ['taking exams enables you to become more confident', 'supposed to develop lots of different skill sets'], 'traps': {'C': ['neg', 'Tom nói thi cử "supposed to develop lots of different skill sets" nhưng đó là điều anh còn lưỡng lự; câu chốt "If I really had to choose" mới là confident. Cũng không có mục nào được gán nhãn "study skills" trong bài nói.']}},
 {'kind': 'match', 'n': 9, 'q': 'Making class notes', 'ans': 'B', 'why': 'Tom: ghi chép bài giảng giúp "a more independent learner" vì tự quyết định thông tin quan trọng → Independent learning.', 'ev': ['making class notes has to be a way of becoming a more independent learner']},
 {'kind': 'match', 'n': 10, 'q': 'Taking presentation notes', 'ans': 'E', 'why': 'Tom: "I find taking presentation notes is a disaster … professors speak much too quickly" → Find it difficult.', 'ev': ['taking presentation notes is a disaster']},
 ]})

# ---------- Section 2, câu 11-15 ----------
G.append({'id': 3, 'sec': 2, 'title': 'Section 2 · Questions 11–15', 'sub': 'Research project on attitudes towards study', 'qs': [
 mc(11, "Phoebe's main reason for choosing her topic was that", [
  o('A', 'her classmates had been very interested in it.', False, 'who', 'Đây là chuyện của bạn cùng lớp: họ chọn chủ đề sớm, dựa trên nghề nghiệp. Hơn nữa họ chọn vì tính hữu ích, không phải vì "interested".', ['Lots of my classmates decided on their focus']),
  o('B', 'it would help prepare her for her first teaching post.', False, 'neg', 'Tony hỏi "So, that\'s what helped you decide?" (lý do của các bạn cùng lớp) thì Phoebe đáp "Actually, it was…" — tức là phủ nhận, rồi mới nói lý do thật.', ["So, that's what helped you decide", 'Actually, it was that I came across a book']),
  o('C', 'she had been inspired by a particular book.', True, 'para', '"I came across a book … and that motivated me to go for the topic" = được một cuốn sách truyền cảm hứng.', ['I came across a book'])]),
 mc(12, "Phoebe's main research question related to", [
  o('A', 'the effect of teacher discipline.', True, 'para', '"Whether very strict teachers made teenagers less motivated" = ảnh hưởng của sự nghiêm khắc (discipline) của giáo viên.', ['very strict teachers made teenagers less motivated']),
  o('B', 'the variety of learning activities.', False, 'none', 'Chỉ nhắc tới "different teachers" và "different abilities" ở chỗ khác, không có "variety of learning activities".', []),
  o('C', 'levels of pupil confidence.', False, 'none', 'Cô nói về "motivated" (động lực) chứ không nói "confidence" (sự tự tin).', [])]),
 mc(13, 'Phoebe was most surprised by her finding that', [
  o('A', 'gender did not influence behavior significantly.', False, 'neg', 'Ngược hẳn với bài: Phoebe "amazed" vì "significant gender differences" — giới tính có ảnh hưởng đáng kể.', ['significant gender differences']),
  o('B', 'girls were more negative about school than boys.', True, 'para', 'Nam sinh tích cực hơn ("much more positive about being at school"); nữ sinh sốt ruột, muốn lớn lên rời trường → nữ tiêu cực hơn.', ['boys were much more positive', 'Girls were more impatient']),
  o('C', 'boys were more talkative than girls in class.', False, 'none', 'Không có thông tin ai nói nhiều hơn. Chỉ có "girls talked a lot about wanting to grow up" — nữ nói nhiều về chuyện muốn lớn lên, và đó là về thái độ.', ['they talked a lot about wanting to grow up', 'Girls were more impatient'])]),
 mc(14, 'Regarding teaching, Phoebe says she has learned that', [
  o('A', 'teachers should be flexible in their lesson planning.', True, 'para', '"It\'s great if they also allow lessons to go their own ways" = giáo viên nên linh hoạt, không bám cứng giáo án.', ['allow lessons to go their own ways']),
  o('B', 'brighter children learn from supporting weaker ones.', False, 'ment', 'Cô quan sát trẻ khác năng lực giúp nhau, nhưng kết luận cô rút ra là bài học diễn ra theo hướng bất ngờ, không phải "trẻ giỏi học được khi giúp trẻ yếu".', ['kids with very different abilities collaborate']),
  o('C', 'children vary from each other in unpredictable ways.', False, 'para', 'Từ "unexpected" thuộc về cách bài học phát triển ("lessons were developing in really unexpected ways"), không phải về việc mỗi đứa trẻ khác nhau.', ['lessons were developing in really unexpected ways'])]),
 mc(15, "Tony is particularly impressed by Phoebe's ability to", [
  o('A', 'recognise the limitations of such small-scale research.', False, 'ment', 'Chính Phoebe lo dữ liệu quá nhỏ ("surely this isn\'t proper data"). Tony chỉ trấn an: không khẳng định quá mức thì vẫn hợp lệ. Điều ông khen là chỗ khác.', ["this isn't proper data", "as long as you don't make grand claims"]),
  o('B', 'reflect on her own research experience in an interesting way.', True, 'para', '"I like the way you\'re already stepping back from the experience and thinking about what you\'ve learned about research. Well done." = tự nhìn lại trải nghiệm nghiên cứu.', ["I like the way you're already stepping back"]),
  o('C', 'design her research in such a way as to minimise difficulties.', False, 'time', 'Tony nói điều này ở tương lai: "As you become more experienced, you\'ll find ways to reduce the risk" — cô chưa làm được bây giờ ("I know I could have done it better").', ["you'll find ways to reduce the risk", 'I know I could have done it better'])]),
]})

# ---------- Section 2, câu 16-20 (nối) ----------
G.append({'id': 4, 'sec': 2, 'title': 'Section 2 · Questions 16–20', 'sub': 'What did Phoebe find difficult about the research techniques?', 'kind': 'match',
 'list': {'A': 'Obtaining permission', 'B': 'Deciding on a suitable focus', 'C': 'Concentrating while gathering data', 'D': 'Working collaboratively', 'E': 'Processing data she had gathered', 'F': 'Finding a suitable time to conduct the research', 'G': 'Getting hold of suitable equipment'},
 'qs': [
 {'kind': 'match', 'n': 16, 'q': 'Observing lessons', 'ans': 'E', 'why': 'Lúc đầu "quite smoothly" và giáo viên cho vào lớp dễ dàng; phần vất vả là sau đó: "the grueling work started … analyzing your observation notes" → Processing data.', 'ev': ['It was afterwards that the grueling work started', 'Making sense of and analyzing your observation notes'], 'traps': {'A': ['neg', 'Giáo viên "allowed me into their classes without any problems" — xin phép lớp học KHÔNG khó. Việc xin phép khó là ở phần phỏng vấn học sinh.'], 'B': ['neg', 'Cô "chose my focus and designed my checklist" khá suôn sẻ, không nói đây là khó khăn.']}},
 {'kind': 'match', 'n': 17, 'q': 'Interviewing teachers', 'ans': 'G', 'why': 'Dữ liệu phỏng vấn dễ xử lý, "though I wanted to make sure I used a high-quality recorder … I had to wait until one became available" → khó khăn là kiếm được thiết bị phù hợp.', 'ev': ['high-quality recorder', 'had to wait until one became available'], 'traps': {'F': ['para', 'Cô có "had to wait" (phải chờ), nhưng chờ là chờ máy ghi âm có sẵn (thiết bị), không phải tìm thời điểm phù hợp để làm nghiên cứu.']}},
 {'kind': 'match', 'n': 18, 'q': 'Interviewing pupils', 'ans': 'A', 'why': 'Một giáo viên lo về đạo đức nên "it took a while for him to agree to let me talk to three of the kids" → khó xin phép.', 'ev': ['it took a while for him to agree', 'worried about the ethics'], 'traps': {'C': ['neg', 'Cô tưởng sẽ chán nhưng "it was easy to concentrate" — tập trung KHÔNG phải khó khăn. Từ khoá có xuất hiện nhưng bị phủ định.']}},
 {'kind': 'match', 'n': 19, 'q': 'Using questionnaires', 'ans': 'D', 'why': 'Cô chia việc với sinh viên khác nhưng "such different agendas, it ended up taking twice as long" → khó làm việc cộng tác.', 'ev': ['I decided to share the work with another student', 'such different agendas']},
 {'kind': 'match', 'n': 20, 'q': 'Taking photographs', 'ans': 'B', 'why': 'Chụp thì dễ, nhưng cô muốn mỗi tấm có mục đích phục vụ mục tiêu nghiên cứu và thấy "difficult" → khó xác định trọng tâm phù hợp.', 'ev': ['I wanted each snap to have a purpose']},
 ]})

# ---------- Section 3, câu 21-24 ----------
G.append({'id': 5, 'sec': 3, 'title': 'Section 3 · Questions 21–24', 'sub': 'Summer course on the environment', 'qs': [
 mc(21, 'The course has improved the environment since', [
  o('A', 'It was regulated by law', True, 'para', '"Since we were regulated by law last month, we are now able to hugely enhance our efforts" — từ khi được luật điều chỉnh thì cải thiện mạnh.', ['Since we were regulated by law last month']),
  o('B', 'More students were involved', False, 'time', 'Ông chỉ nói đang CẦN thêm sinh viên ("we need to get a lot more students involved") — là mục tiêu tương lai, chưa xảy ra.', ['we need to get a lot more students involved']),
  o('C', 'More species were brought from other places', False, 'time', '"Our current goal is to introduce a lot more tree species" — cũng là mục tiêu hiện tại, chưa được thực hiện.', ['Our current goal is to introduce a lot more tree species'])]),
 mc(22, 'What is the biggest reason why the organization improved greatly', [
  o('A', 'It was funded by a private investor', False, 'ment', '"Funding from private investors" có nhắc, nhưng ông nói rõ "the BIGGEST improvement … came from a government fund". Câu hỏi hỏi lý do lớn nhất.', ['funding from private investors']),
  o('B', 'It sold out its shares', False, 'ment', '"Selling shares" cũng chỉ là một nguồn tiền trong số nhiều, không phải nguồn tạo ra cải thiện lớn nhất.', ['selling shares']),
  o('C', 'It got the government fund in the first year', True, 'para', '"The biggest improvement in our research came from a government fund that we received in the first year."', ['the biggest improvement in our research came from a government fund'])]),
 mc(23, 'What is suggested from the reports?', [
  o('A', 'Resources still need management', False, 'ment', 'Câu này ông nói TRƯỚC liên từ "But": "our resources still need management. But from reports taken of our studies…" — không phải điều rút ra từ báo cáo.', ['our resources still need management']),
  o('B', 'Teachers and the students have benefited from the field trips.', True, 'para', '"From reports taken of our studies, we have found that teachers and students have greatly benefited from field trips."', ['from reports taken of our studies']),
  o('C', 'The environment has been terribly damaged', False, 'ment', 'Câu "terrible damage … done to the environment" là lý do tổ chức tồn tại, không nằm trong phần kết quả báo cáo.', ['terrible damage'])]),
 mc(24, 'Who did obtain the special experience from the field trip carried out by the organisation?', [
  o('A', 'students', True, 'para', '"I know that the visits are useful and engaging for students and that their experience is particularly special" — "their" = students.', ['their experience is particularly special']),
  o('B', 'teachers', False, 'para', 'Giáo viên chỉ được nói "impressed" (ấn tượng) trong phản hồi, không phải là người có trải nghiệm đặc biệt.', ['how impressed teachers, researchers, and students']),
  o('C', 'researchers', False, 'para', 'Nhà nghiên cứu cũng chỉ nằm trong danh sách người "impressed" ở câu trước, không phải người có "special experience".', ['how impressed teachers, researchers, and students'])]),
]})

# ---------- Section 3, câu 25-30 (chọn 2) ----------
G.append({'id': 6, 'sec': 3, 'title': 'Section 3 · Questions 25–30', 'sub': 'Report focus, benefits, free time', 'qs': [
 {'kind': 'multi', 'ns': [25, 26], 'q': 'What 2 problems does the report focus on?', 'opts': [
  o('A', 'Air pollution', False, 'neg', 'Ông nói đã có nghiên cứu về ô nhiễm không khí và nước ("already studies into air pollution and water pollution"), nên "these were no good" — không chọn vì muốn lĩnh vực độc nhất.', ['already studies into air pollution and water pollution', 'these were no good']),
  o('B', 'Soil erosion', True, 'para', '"I am personally very interested in soil erosion … I definitely wanted to focus some of the report on this area."', ['I am personally very interested in soil erosion']),
  o('C', 'overgrazing', False, 'neg', '"I was tempted to look into the background of overgrazing, but the impacts of forest exploitation are far more devastating" — bị loại bỏ.', ['I was tempted to look into the background of overgrazing']),
  o('D', 'Forest exploitation', True, 'para', '"So I decided that this should also form some focus for the report" — chọn thêm forest exploitation.', ['the impacts of forest exploitation are far more devastating', 'this should also form some focus']),
  o('E', 'Water pollution', False, 'neg', 'Cùng lý do với ô nhiễm không khí: đã có nghiên cứu về ô nhiễm nước nên bị loại.', ['already studies into air pollution and water pollution'])]},
 {'kind': 'multi', 'ns': [27, 28], 'q': 'Which 2 benefits of this activity to the students are mentioned by the professor?', 'opts': [
  o('A', 'They become more punctual', True, 'para', '"Students instead benefit from learning the importance of punctuality" (mỗi ngày phải dậy sớm để không trễ).', ['benefit from learning the importance of punctuality']),
  o('B', 'They feel more confident', True, 'para', '"Students … have massively enhanced their confidence" = tự tin hơn.', ['massively enhanced their confidence']),
  o('C', 'They get practical experience', False, 'ment', 'Ông nói lợi ích là những "life lessons … gain only from experience". Trải nghiệm thực tế là cách để học, còn lợi ích được nêu rõ là sự tự tin và đúng giờ.', ['life lessons that one can gain only from experience']),
  o('D', 'They learn how to collect data', False, 'neg', 'Ông nói rõ lợi ích "are NOT the ones that anyone can learn from a book like how to collect data".', ['not the ones that anyone can learn from a book like how to collect data']),
  o('E', 'They know the importance of environment protection', False, 'neg', '"The people who partake already know the importance of environmental protection, so it is not important that we spend time teaching them this" — họ vốn đã biết, không phải lợi ích mới.', ['already know the importance of environmental protection'])]},
 {'kind': 'multi', 'ns': [29, 30], 'q': 'What 2 things will the woman do in the rest of the time when no activities are going on?', 'opts': [
  o('A', 'Read more reference books', False, 'neg', '"We don\'t yet have a library on site. So you would be unable to read reference books" — không đọc được sách tham khảo (chỉ có thể tự mang sách).', ['unable to read reference books']),
  o('B', 'Study in library', False, 'neg', '"We unfortunately don\'t yet have a library on site" — chưa có thư viện.', ['we unfortunately don\'t yet have a library on site']),
  o('C', 'Interview some teachers', True, 'para', '"You are free to interview teachers and ask them any questions you may have about the research."', ['you are free to interview teachers']),
  o('D', 'Participate in one of fun hobbies', True, 'para', '"We offer a range of fun hobbies such as games and painting … So, you could participate in one of these activities."', ['We offer a range of fun hobbies']),
  o('E', 'Join in some tutorials', False, 'neg', '"We do not offer tutorials outside of the scheduled classes" — không có buổi phụ đạo ngoài giờ.', ['We do not offer tutorials'])]},
]})

# ---------- Section 4, câu 31-35 ----------
G.append({'id': 7, 'sec': 4, 'title': 'Section 4 · Questions 31–35', 'sub': 'Australian Wild Zoo', 'qs': [
 mc(31, "What's the new improvement about zoo this time?", [
  o('A', 'The zoo has built a dog walking area.', False, 'neg', '"We initially intended to build a new dog walking area; however, we felt that the zoo should cater only to exotic animals" — dự định ban đầu nhưng đã bỏ.', ['We initially intended to build a new dog walking area']),
  o('B', 'The zoo has brought new batch of animals.', True, 'para', '"The zoo would benefit most from introducing a new batch of animals … including lions and bears."', ['introducing a new batch of animals']),
  o('C', 'The zoo has expanded its exhibition area.', False, 'time', '"During our PREVIOUS renovation, we expanded the exhibition center" — đợt cải tạo trước, không phải lần này.', ['During our previous renovation'])]),
 mc(32, 'What is the change for the new regulation enacted in June?', [
  o('A', 'The zoo is not opening during weekdays.', False, 'neg', '"We NOW allow visitors access to the zoo during weekdays" — ngược lại, nay mở cả các ngày trong tuần.', ['We now allow visitors access to the zoo during weekdays']),
  o('B', 'Visitors are allowed to feed the animals at night.', False, 'neg', 'Có khách cho ăn buổi tối và làm rối lịch ăn của thú, kết quả là "we had to ban food in the viewing areas" — bị cấm.', ['we had to ban food in the viewing areas']),
  o('C', 'Visitors are allowed to see the animal until late night.', True, 'para', '"Guests may also now visit the animals late at night" — được xem thú đến khuya.', ['guests may also now visit the animals late at night'])]),
 mc(33, 'While visiting the kangaroo, which behavior is forbidden', [
  o('A', 'Photo-taking', False, 'neg', 'Chụp ảnh còn được khuyến khích: "For a fee of just $5, visitors can have their photo taken with him".', ['visitors can have their photo taken with him']),
  o('B', 'shouting', False, 'neg', '"Frisbee isn\'t disturbed by the noises and shouting of visitors" — la hét không bị cấm vì kangaroo bình tĩnh.', ["Frisbee isn't disturbed by the noises and shouting"]),
  o('C', 'feeding', True, 'para', '"We were forced to forbid visitors from feeding him" — cấm cho ăn.', ['forbid visitors from feeding him'])]),
 mc(34, 'Why is the pye-dog zone temporarily closed?', [
  o('A', 'Because the fence is broken', True, 'para', '"We have been forced to close it temporarily as the result of a broken fence."', ['as the result of a broken fence']),
  o('B', 'Because the pye-dogs are in hibernation', False, 'time', 'Việc đóng cửa mùa đông cho chó ngủ đông là "permanently closed throughout the winter" — chuyện trước đó. Lần đóng cửa tạm thời này là do hàng rào hỏng.', ['closed throughout the winter period to allow the dogs to hibernate']),
  o('C', 'Because the pye-dog zone is under construction', False, 'neg', 'Họ định sửa sang khu này cùng đợt xây dựng nhưng "did not have sufficient funds" — chưa làm.', ['We were intending to renovate the zone', 'did not have sufficient funds'])]),
 mc(35, 'Where can the visitors buy the discounted ticket?', [
  o('A', 'Gift shop', False, 'ment', 'Gift shop chỉ nhắc ở câu sau: vé này được giảm 10% khi mua đồ trong cửa hàng quà tặng — nơi dùng ưu đãi, không phải nơi mua vé.', ['10% discount off any item in our gift shop']),
  o('B', 'Photo shop', True, 'para', '"They will happily direct you to the photo shop where you can purchase the ticket."', ['direct you to the photo shop where you can purchase the ticket']),
  o('C', 'Reception Desk', False, 'ment', 'Quầy lễ tân chỉ là nơi hỏi đường ("If you ask at the reception desk, they will … direct you"), không phải nơi bán vé.', ['If you ask at the reception desk'])]),
]})

# ---------- Section 4, câu 36-40 ----------
G.append({'id': 8, 'sec': 4, 'title': 'Section 4 · Questions 36–40', 'sub': 'Presentation on nanotechnology', 'qs': [
 mc(36, 'Russ says that his difficulty in planning the presentation is due to', [
  o('A', 'his lack of knowledge about the topic.', False, 'time', 'Lúc chọn đề tài anh chưa biết nhiều, nhưng giờ "I\'ve read so much about it" — vấn đề bây giờ là có quá nhiều thứ để nói.', ["I've read so much about it", "there's too much to say"]),
  o('B', 'his uncertainty about what he should try to achieve.', True, 'para', 'Anh phân vân "give them a general introduction? Or … make them share my fascination with a particular aspect?" → chưa rõ mục tiêu bài nói.', ['general introduction', 'share my fascination with a particular aspect']),
  o('C', 'the short time that he has for preparation.', False, 'ment', 'Anh nhắc 20 phút được phân bổ cho bài nói, nhưng đó là thời lượng trình bày, không phải thời gian chuẩn bị, và không phải lý do khó khăn của anh.', ["I could talk for much longer than the 20 minutes"])]),
 mc(37, 'Russ and his tutor agree that his approach in the presentation will be', [
  o('A', 'to concentrate on how nanotechnology is used in one field.', True, 'para', 'Tutor: tập trung vào ảnh hưởng ở một lĩnh vực như y học hay vũ trụ. Russ: "Perhaps I should do that". Tutor: "I think that would be a good idea." → cả hai đồng ý.', ['focus on its impact in one particular area', 'Perhaps I should do that']),
  o('B', 'to follow the chronological development of nanotechnology.', False, 'ment', 'Tutor chỉ nêu đây là "one way"; Russ không chọn cách này.', ['work through developments in chronological order']),
  o('C', 'to show the range of applications of nanotechnology.', False, 'ment', 'Tutor đưa ra như một lựa chọn khác và Russ hỏi lại ví dụ, nhưng cuối cùng họ chọn tập trung một lĩnh vực.', ['talk about the numerous ways that nanotechnology is being applied'])]),
 mc(38, 'In connection with slides, the tutor advises Russ to', [
  o('A', 'talk about things that he can find slides to illustrate', False, 'neg', 'Tutor cảnh báo ngược lại: "there\'s a danger of tailoring what you say to fit whatever slides you can find".', ['a danger of tailoring what you say to fit whatever slides you can find']),
  o('B', 'look for slides to illustrate the points he makes', False, 'neg', 'Tutor cho rằng có thể mất quá nhiều thời gian tìm slide phù hợp ("could end up spending too long looking for suitable ones").', ['spending too long looking for suitable ones']),
  o('C', 'consider omitting slides altogether', True, 'para', '"You might find it better to leave them out" = cân nhắc bỏ hẳn slide.', ['You might find it better to leave them out'])]),
 mc(39, 'They both agree that the best way for Russ to start his presentation is', [
  o('A', 'to encourage the audience to talk.', False, 'neg', 'Tutor: chỉ ổn nếu có một hai tiếng, còn thời gian ngắn thì "eats into the short time". Họ không đồng ý.', ["it simply eats into the short time that's available"]),
  o('B', 'to explain what Russ intends to do.', False, 'ment', 'Russ chỉ nêu cách mở bài quen thuộc "first I\'m going to talk about this…", không ai chọn cách đó.', ["first I'm going to talk about this"]),
  o('C', 'to provide an example.', True, 'para', 'Russ: "mention a particular way that nanotechnology is used to focus people\'s attention?" Tutor: "That sounds sensible."', ['mention a particular way that nanotechnology is used', 'That sounds sensible'])]),
 mc(40, 'What does the tutor advise Russ to do next while preparing his presentation?', [
  o('A', 'summarise the main point he wants to make', True, 'para', '"Write a single short sentence that ties together the whole presentation" = tóm tắt ý chính trong một câu.', ['write a single short sentence that ties together the whole presentation']),
  o('B', 'read the notes he has already made', False, 'neg', 'Tutor nói ngược lại: "you should ignore all the notes you\'ve made".', ["ignore all the notes you've made"]),
  o('C', 'list the topics he wants to cover', False, 'neg', 'Việc lên nội dung chỉ làm SAU khi có câu chủ đề ("Then start planning the content around that"), không phải bước kế tiếp.', ['Then start planning the content around that'])]),
]})
