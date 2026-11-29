import json,re
R=json.load(open('w1read.json',encoding='utf8'))
P={}
for n,sid in [(1,'reading'),(2,'reading2'),(3,'reading3')]:
    paras=[x for x in R[sid]['paras'] if x[0]]
    P[n]={'title':R[sid]['title'],'paras':paras,'short':R[sid]['title']}
A=[];B=[];C=[];D=[]
def a1(p,w,o,why):A.append({"m":"a1","p":p,"w":w,"o":o,"a":0,"why":why})
def a2(p,q,w,o,why):A.append({"m":"a2","p":p,"q":q,"w":w,"o":[w]+o,"a":0,"why":why})
def a3(p,w,o,why):A.append({"m":"a3","p":p,"w":w,"o":o,"a":0,"why":why})
def a4(p,w,o,why):A.append({"m":"a4","p":p,"w":w,"o":o,"a":0,"why":why})
def b(p,stmt,ev,pairs):B.append({"p":p,"stmt":stmt,"ev":ev,"pairs":pairs})
def c(p,src,stmt,a,why):C.append({"p":p,"src":src,"stmt":stmt,"a":a,"why":why})
def d(p,src,stem,a,hint,why):D.append({"p":p,"src":src,"stem":stem,"a":a,"hint":hint,"why":why})
# ---------- Passage 1: Do animals dream?
a1(1,"barely move at all",["hardly move","move quickly","stay awake","move slightly"],"barely ≈ hardly: gần như không. Đề hay viết lại barely / hardly / scarcely.")
a1(1,"the dominant sense",["the main sense","the weakest sense","the oldest sense","the only sense"],"dominant ≈ main / primary: nổi trội, chiếm ưu thế.")
a1(1,"quick to interpret",["ready to explain","slow to notice","afraid to describe","unable to see"],"quick to + V ≈ ready / eager to + V: dễ dàng, sẵn sàng làm gì.")
a2(1,"lack the equipment needed to dream","lack the machinery for dreaming",["shut down their entire brain","are more vulnerable","longer-term storage"],"machinery ≈ equipment: bộ máy, cơ chế. lack ≈ do not have.")
a2(1,"may help explain why we dream","shed light on the true purpose of our own dreams",["integrate memories into longer-term storage","universal in the animal kingdom","complex inner lives"],"shed light on ≈ help explain: làm sáng tỏ. the true purpose ≈ why.")
a3(1,"vivid",["lifelike","faint","brief","ordinary"],"vivid ≈ lifelike / striking: rõ nét, sống động.")
a3(1,"Intriguingly",["Interestingly","Unfortunately","Slowly","Clearly"],"intriguingly ≈ interestingly: một cách gây tò mò, thú vị.")
a3(1,"evolved",["developed","disappeared","moved","slept"],"evolve ≈ develop: tiến hoá, phát triển dần.")
a4(1,"universal",["limited","widespread","global","common"],"universal (phổ biến khắp nơi) ↔ limited / restricted. Widespread, global, common là ĐỒNG nghĩa, đừng chọn nhầm.")
a4(1,"vulnerable",["protected","exposed","weak","open"],"vulnerable (dễ bị tổn hại) ↔ protected (được bảo vệ). Exposed, weak là đồng nghĩa gài bẫy.")
b(1,"Researchers checked whether the brain activity of rats asleep matched their activity when moving through a maze.",["compared the brain patterns of rats running through a maze when awake"],[["checked whether … matched","compared"],["activity","brain patterns"],["moving through a maze","running through a maze"]])
b(1,"Scientists have managed to measure the brain activity of birds that were asleep.",["researchers succeeded in recording brain activity in sleeping pigeons"],[["managed to measure","succeeded in recording"],["birds","pigeons"],["asleep","sleeping"]])
b(1,"Animals with fairly complicated ways of living probably had to dream in order to cope with them.",["moderately complex lifestyles","needed to dream in order to manage"],[["fairly complicated ways of living","moderately complex lifestyles"],["cope with","manage"]])
b(1,"The report about an octopus having a nightmare relies on observing just a single animal.",["is only based on one animal"],[["relies on","based on"],["just a single animal","only … one animal"]])
c(1,"Most dream states, and certainly those with the most vivid dreams, happen during REM sleep.","The majority of dreams, particularly the most vivid ones, take place in REM sleep.","same","Most ≈ the majority; certainly ≈ particularly; happen ≈ take place. Ý giống hệt.")
c(1,"Our muscles also twitch slightly, though they are largely paralysed so we don't hurt ourselves.","During REM sleep our muscles move freely so that we can act out our dreams.","diff","Bài nói cơ bắp phần lớn bị tê liệt (largely paralysed) để ta không bị thương, trái với move freely → KHÁC NGHĨA.")
c(1,"Recently, however, researchers succeeded in recording brain activity in sleeping pigeons.","The pigeon research was carried out in a laboratory in Europe.","ng","Bài không nói nghiên cứu làm ở đâu → NOT GIVEN. Địa điểm là chi tiết hay bị gài.")
c(1,"They also show no sign of REM sleep, suggesting that they may only experience non-REM dreams, which are less vivid.","Whales and dolphins have been observed to experience REM sleep.","diff","show no sign of REM sleep ↔ have been observed to experience REM sleep: ngược nhau → KHÁC NGHĨA.")
d(1,"Our muscles also twitch slightly, though they are largely paralysed so we don't hurt ourselves.","During REM sleep our muscles are mostly ___, which stops us injuring ourselves.","paralysed|paralyzed|frozen|immobile","p","largely ≈ mostly. paralysed = tê liệt, không cử động được.")
d(1,"Growing evidence from birds and mammals suggests that REM sleep and dreaming are important for forming memories and learning.","A rising amount of evidence from birds and mammals ___ that dreaming matters for memory.","suggests|indicates|shows|implies","s","Growing evidence ≈ a rising amount of evidence; suggests ≈ indicates / shows.")
d(1,"The trouble is that we will never be able to experience any animal's dreams.","The problem is that it will never be ___ for us to live through an animal's dream.","possible","p","will never be able to ≈ will never be possible for us to.")
d(1,"In 2019, while making a documentary, David Scheel of Alaska Pacific University in the USA housed an octopus named Heidi in a tank in his living room.","David Scheel ___ an octopus in a tank at his home while he was filming a documentary.","kept|housed|had|looked after","k","housed ≈ kept: cho ở, nuôi giữ. living room ≈ at his home.")
# ---------- Passage 2: Mapungubwe
a1(2,"a surplus that could be traded",["extra goods that could be exchanged","a shortage that could be reported","a profit that could be taxed","a debt that could be paid"],"surplus ≈ extra amount; traded ≈ exchanged: phần dư có thể đem trao đổi.")
a1(2,"at its peak",["at its highest point","at its lowest point","at its beginning","at its end"],"at its peak ≈ at its highest point: ở đỉnh cao.")
a1(2,"was already in decline",["was already becoming weaker","was already growing larger","was already being rebuilt","was already being invaded"],"in decline ≈ becoming weaker: đang suy yếu, đi xuống.")
a2(2,"people who made pottery as a full-time job","professional potters",["local chiefs","male relatives of the king","coastal areas"],"professional ≈ full-time, as a job; potters = người làm đồ gốm.")
a2(2,"was probably the richest person in the community","the wealthiest individual in the society",["Bantu-speaking peoples","a large sandstone plateau","a wooden palisade"],"wealthiest ≈ richest; individual ≈ person; society ≈ community.")
a3(2,"extensive",["large-scale","tiny","hidden","recent"],"extensive ≈ large-scale / widespread: rộng khắp, nhiều.")
a3(2,"prosperity",["wealth","poverty","tradition","religion"],"prosperity ≈ wealth: sự thịnh vượng.")
a3(2,"lucrative",["profitable","dangerous","distant","ancient"],"lucrative ≈ profitable: sinh lợi.")
a4(2,"grander",["humbler","bigger","richer","finer"],"grander (to lớn, sang trọng hơn) ↔ humbler (giản dị hơn). Bigger, richer, finer là đồng nghĩa gài bẫy.")
a4(2,"prospered",["declined","flourished","expanded","succeeded"],"prosper (thịnh vượng) ↔ decline (suy tàn). Flourish, expand, succeed là đồng nghĩa.")
b(2,"The ruler and his officials lived in a stone compound on the highest part of the settlement.",["dwelt in a stone enclosure","highest level of the community's territory"],[["ruler","king"],["officials","advisers"],["lived","dwelt"],["compound","enclosure"]])
b(2,"People in the community were buried in different places depending on their rank.",["The kings of Mapungubwe were buried at the top of the hill site"],[["different places","top of the hill … valley level"],["rank","kings … other members"]])
b(2,"Beads found at the site show that goods from Asia reached Mapungubwe through trade along the coast.",["glass beads, almost certainly from India"],[["Beads","glass beads"],["Asia","India"],["trade along the coast","other states on the coast"]])
b(2,"Gold objects at Mapungubwe are the earliest sign that people in the region valued gold in itself.",["the first known indicators that gold had an intrinsic value of its own"],[["earliest sign","first known indicators"],["valued gold in itself","intrinsic value of its own"]])
c(2,"The total population of Mapungubwe at its peak in the mid-13th century was around 5,000 people.","About five thousand people lived in Mapungubwe when it was at its largest in the middle of the 13th century.","same","total population ≈ people who lived; at its peak ≈ at its largest; mid-13th century ≈ middle of the 13th century. Cùng nghĩa.")
c(2,"This settlement, known as Babandyanalo, covers around 5 hectares (12.3 acres) and predates the hilltop structures.","Babandyanalo was built after the buildings on the hill.","diff","predates ≈ existed BEFORE. Đề nói built after → ngược lại → KHÁC NGHĨA.")
c(2,"Occupation on the hill dates from the 11th century and the entire complex was surrounded by a wooden palisade","The wooden palisade was built to protect the king from rival kingdoms.","ng","Bài chỉ nói khu phức hợp có hàng rào gỗ bao quanh, KHÔNG nói mục đích hay kẻ thù → NOT GIVEN.")
c(2,"The kingdom of Mapungubwe was already in decline by the late 13th century, probably because overpopulation placed too much stress on local resources","By the end of the 1200s, Mapungubwe was already weakening, possibly because too many people were using up local resources.","same","in decline ≈ weakening; late 13th century ≈ end of the 1200s; overpopulation ≈ too many people. Cùng nghĩa.")
d(2,"Archaeology has revealed extensive layers of bones and manure, which indicate that from the 9th century CE there were large cattle herds","Thick layers of bones and manure ___ that there were big herds of cattle from the 9th century.","show|indicate|suggest|reveal","s","indicate ≈ show / suggest: cho thấy. extensive layers ≈ thick layers.")
d(2,"Mapungubwe also benefitted from locally-sourced copper and the gold trade","Mapungubwe also profited from copper obtained from ___ sources.","local|nearby|domestic","l","locally-sourced ≈ from local sources.")
d(2,"a situation that may have been brought to a crisis point by a series of droughts","Too many people may have put pressure on resources, and several ___ may have made things critical.","droughts|dry spells","d","a series of droughts ≈ several dry periods. crisis point ≈ critical.")
d(2,"These sheets were then used to cover wooden objects (which have not survived) using small tacks, also made of gold.","Thin sheets of gold were used to ___ objects made of wood.","cover|coat|wrap|decorate","c","cover ≈ coat / wrap: phủ lên.")
# ---------- Passage 3: Artificial Intelligence
a1(3,"a wealth of promising opportunities",["many hopeful possibilities","few real chances","a series of risks","a lack of funding"],"a wealth of ≈ many / plenty of; promising ≈ hopeful; opportunities ≈ possibilities.")
a1(3,"jeopardises the value",["threatens the worth","raises the price","explains the use","protects the quality"],"jeopardise ≈ threaten: đe doạ, gây nguy hại. value ≈ worth.")
a1(3,"More often than not",["Usually","Rarely","Occasionally","Only once"],"more often than not ≈ usually: thường là, phần lớn các trường hợp.")
a2(3,"people who enthusiastically promote a technology","technology evangelists",["government officials","policymakers around the world","national AI initiatives"],"evangelist (người truyền bá nhiệt thành) ≈ people who enthusiastically promote.")
a2(3,"can easily be attacked by other AI","extremely susceptible to adversarial attacks",["appropriate data infrastructure","special permissions","human talent"],"susceptible to ≈ can easily be affected by; adversarial attacks ≈ attacks by another AI.")
a3(3,"hypothetical",["theoretical","proven","urgent","common"],"hypothetical ≈ theoretical: mang tính giả định, chưa xảy ra.")
a3(3,"burgeoning",["rapidly growing","declining","established","competitive"],"burgeoning ≈ rapidly growing: đang phát triển nhanh.")
a3(3,"abandoned",["given up","improved","expanded","repeated"],"abandon ≈ give up: từ bỏ.")
a4(3,"undeniable",["questionable","certain","obvious","clear"],"undeniable (không thể chối cãi) ↔ questionable (đáng nghi ngờ). Certain, obvious, clear là đồng nghĩa gài bẫy.")
a4(3,"overlooked",["emphasised","ignored","neglected","forgotten"],"overlooked (bị bỏ qua) ↔ emphasised (được nhấn mạnh). Ignored, neglected, forgotten là đồng nghĩa.")
b(3,"Newspapers and television often give the impression that AI already affects every area of life.",["you might think that we are already living in a future"],[["give the impression","you might think"],["Newspapers and television","media headlines"],["every area of life","every aspect of society"]])
b(3,"Most government data has not been stored in a digital form that AI can easily use.",["Most of the data remains stored in offline archives"],[["not … digital","offline archives"],["Most … data","Most of the data"]])
b(3,"A robotics professor believes that new technologies take much longer to be adopted widely than most people think.",["take far, far, longer to be really widely deployed"],[["new technologies","innovations in robotics and AI"],["adopted widely","widely deployed"],["much longer","far, far, longer"]])
b(3,"Doctors found it difficult to have confidence in an AI system designed to help with cancer care.",["human experts found it hard to trust the machine"],[["Doctors","human experts"],["difficult to have confidence in","hard to trust"]])
c(3,"We are now seeing governments pledge support to national AI initiatives and compete in a technological race to dominate the burgeoning machine-learning sector.","Governments are promising to back national AI programmes and are racing each other to lead the growing field.","same","pledge support ≈ promise to back; compete in a race ≈ racing each other; burgeoning ≈ growing. Cùng nghĩa.")
c(3,"Most of the data remains stored in offline archives.","Most public sector data is already available online to anyone.","diff","offline archives ↔ available online: trái ngược → KHÁC NGHĨA.")
c(3,"Even though it was developed to deliver the best recommendations, human experts found it hard to trust the machine.","The IBM Watson programme was more expensive to run than other medical software.","ng","Bài không đề cập chi phí → NOT GIVEN. Gặp so sánh giá cả mà bài không nói thì nghi ngay NOT GIVEN.")
c(3,"The system was found to amplify structural racial discrimination and was later abandoned.","The court algorithm was withdrawn after it was shown to make existing racial unfairness worse.","same","amplify ≈ make worse; discrimination ≈ unfairness; abandoned ≈ withdrawn. Cùng nghĩa.")
d(3,"AI systems need a lot of data to function, but the public sector typically does not have the appropriate data infrastructure to support advanced machine learning.","AI needs large amounts of data, but government bodies usually lack the ___ systems to handle it.","suitable|proper|right|appropriate","s","appropriate ≈ suitable / proper: phù hợp.")
d(3,"Instead of painting an unrealistic picture of the power of AI, it is important to take a step back and separate the actual technological capabilities of AI from fantasy.","Rather than giving an ___ view of AI's power, we should look at what it can really do.","unrealistic|exaggerated|false|distorted|misleading|inaccurate","e","unrealistic picture ≈ exaggerated / false view.")
d(3,"Using AI simply for the sake of AI may not always be productive or useful","Using AI just because it exists is not always ___.","useful|productive|worthwhile|helpful|beneficial","u","productive or useful ≈ worthwhile / helpful.")
d(3,"Most importantly, we need to be aware of the limitations of AI and where people still need to take the lead.","We must understand what AI cannot do, and where humans should still be in ___.","charge|control","c","take the lead ≈ be in charge / in control.")
# verify
errs=[]
def has(p,t):
    return any(t in x[1] for x in P[p]['paras'])
for x in A:
    if not has(x['p'],x['w']): errs.append(('A.w',x['m'],x['w']))
    if x['m']=='a2':
        for o in x['o']:
            if not has(x['p'],o): errs.append(('A.o',o))
for x in B:
    for e in x['ev']:
        if not has(x['p'],e): errs.append(('B.ev',e))
    # all ev in same sentence?
for x in C+D:
    if not has(x['p'],x['src']): errs.append(('src',x['src'][:50]))
print('errors:',errs)
cnt=lambda l,p:len([x for x in l if x['p']==p])
for p in (1,2,3):print(p,{m:len([x for x in A if x['m']==m and x['p']==p]) for m in('a1','a2','a3','a4')},cnt(B,p),cnt(C,p),cnt(D,p))
DATA={"passages":{str(p):P[p] for p in P},"A":A,"B":B,"C":C,"D":D}
book={"key":"i8-prac-v3-c20w1","label":"Cambridge 20 · Test 1","sub":"Do animals dream?, Mapungubwe, Artificial Intelligence","wk":"Tuần 1","ic":"20","src":"Nguồn bài: <b>Reading tuần 1</b> · Cambridge 20 · Test 1 (Do animals dream?, Mapungubwe, Artificial Intelligence)","D":DATA}
open('english-journey/js/practice-reading-w1.js','w',encoding='utf8').write('/* Reading tuần 1 · Cambridge 20 · Test 1: dữ liệu cho Practice Reading (cùng định dạng với tuần 2, tuần 3). */\nwindow.I8_PRR_W1 = '+json.dumps(book,ensure_ascii=False)+';\n')
