# Dựng các dạng câu mới từ bank2_txt.py, words3.txt, ảnh chụp mô hình 3D (img/pk) và hình vẽ trên bảng (biểu đồ, bản đồ, đồng hồ)
import json,random,re,sys
sys.path.insert(0,'/tmp/pk'); import bank2_txt as B
R=random.Random(24)
fixes={ # sửa những câu có hơn một đáp án hợp lý
 'SYN':{'keep|retain|lose;hide;store':'keep|retain|lose;hide;spend','buildings|structures|streets;houses;walls':'buildings|structures|streets;gardens;walls','children|youngsters|parents;pupils;babies':'children|youngsters|parents;teachers;adults','old-fashioned|outdated|antique;expensive;trendy':'old-fashioned|outdated|handmade;expensive;trendy'},
 'FORM':{'(REVISE)|revision|revise;revised;revising':'(REVISE)|revision|revise;revised;reviser','It is ___ to finish all this work in one hour. (POSSIBLE)|impossible|possibly;possibility;possible':'It is ___ to be in two places at once. (POSSIBLE)|impossible|possibly;possibility;impossibly','(POLITE)|impolite|politely;politeness;polite':'(POLITE)|impolite|politely;politeness;impolitely'},
 'COLL':{'do|make;take;have|do homework':'do|make;take;work|do homework','take|make;do;get|take a photo':'take|make;do;catch|take a photo','pay|give up;make;take|pay':'pay|make;do;spend|pay','make|do;take;have got|make progress':'make|do;take;give|make progress','sit|make;write down;give|sit an exam':'sit|make;stand;catch|sit an exam','keep|hold up;save;stay|keep a promise':'keep|hold;save;stay|keep a promise','lay|put on;lie;place on|lay':'lay|put;lie;place|lay','spend|pay;waste of;cost|spend time':'spend|pay;give;cost|spend time','tell|say;speak up;talk|tell the truth':'tell|say;talk;explain|tell the truth','do|make;try out;give|do your best':'do|make;take;have|do your best','hold|do up;make up;stand|hold a meeting':'hold|do;make;stand|hold a meeting','___ friends|make|do;find out;meet up|':'___ friends with someone|make|do;find;meet|','___ money for a new bike|save|win up;keep up;hold|':'___ money every month for a new bike|save|hold;stay;protect|','make|do;take;create of|make a difference':'make|do;take;give|make a difference','rain|sun;wind;cloud|':'rain|sunshine;breeze;sky|','coffee|rain;water;milk|':'coffee|juice;water;milk|','piece|bit from;loaf;slice|':'piece|loaf;slice;bar|','warming|heating;hotness;burning|':'warming|hotness;burning;fever|'},
 'PHR':{'speed up|slow down;calm down;shut up':'speed up|slow down;calm down;sit down'}}
def lines(k):
    t=getattr(B,k)
    for a,b in fixes.get(k,{}).items():
        assert t.count(a)==1,(k,a,t.count(a)); t=t.replace(a,b)
    return [l.split('|') for l in t.split('\n')]
DROP={'SPELL':{"government's"},'FORM':{'Her ___ to the city was a big surprise. (MOVE)','The ___ from London to Paris takes two hours by train. (JOURNEY)'}}
Q=[]
def add(k,i,ins,main,ok,bad,vi,**x):
    o=[ok]+(bad.split(';') if isinstance(bad,str) else list(bad)); assert len(o)==len(set(o)) and len(o)>=3,(k,main,o); Q.append(dict(id=f'{k}_{i}',k=k,ins=ins,main=main,o=o,vi=vi,**x))
for i,(a,b,c,v) in enumerate(lines('ANT')): add('ant',i,'What is the opposite?',f'**{a}**',b,c,v,big=1,w=a)
for i,(a,b,c,v) in enumerate(lines('SYN')): add('syn2',i,'Which is closest in meaning?',f'**{a}**',b,c,v,big=1)
for i,(a,c,v) in enumerate([l for l in lines('SPELL') if l[0] not in DROP['SPELL']]): add('spell',i,'Which spelling is correct?',f'**{v}**',a,c,a)
for i,(a,b,c,v) in enumerate([l for l in lines('FORM') if l[0] not in DROP['FORM']]):
    m=re.match(r'(.*) \((\w+)\)$',a); add('form',i,'Choose the right form',m[1],b,c,v,sub=f'**{m[2]}**')
ODD="""carrot|mango;banana;lemon|carrot là rau củ, còn lại là trái cây
whisper|sprint;jog;march|whisper: thì thầm, còn lại là di chuyển
suitcase|salary;wage;pension|suitcase: va li, còn lại là tiền nhận được
furious|delighted;cheerful;pleased|furious: giận dữ, còn lại là vui
hospital|surgeon;dentist;nurse|hospital là nơi chốn, còn lại là người
umbrella|flood;storm;drought|umbrella: cái ô, còn lại là thiên tai
painting|violin;drum;guitar|painting: bức tranh, còn lại là nhạc cụ
September|Monday;Friday;Sunday|September là tháng, còn lại là thứ
museum|bakery;butcher's;florist's|museum: bảo tàng, còn lại là cửa hàng
pillow|kettle;toaster;microwave|pillow: cái gối, còn lại dùng trong bếp
fall|climb;soar;rise|fall: giảm, còn lại là tăng
neighbour|aunt;cousin;nephew|neighbour: hàng xóm, còn lại là họ hàng
helmet|sandals;boots;trainers|helmet đội đầu, còn lại đi ở chân
calculator|essay;novel;poem|calculator: máy tính, còn lại để đọc
snail|eagle;parrot;owl|snail: ốc sên, còn lại là chim
cotton|copper;iron;silver|cotton: bông vải, còn lại là kim loại
lake|river;stream;canal|lake: hồ, còn lại là dòng nước dài
blanket|passport;ticket;visa|blanket: cái chăn, còn lại là giấy tờ đi đường
although|because;since;as|although: mặc dù, còn lại chỉ lý do
moreover|however;nevertheless;yet|moreover: hơn nữa, còn lại chỉ sự tương phản
bandage|cough;fever;headache|bandage: băng gạc, còn lại là triệu chứng
circle|square;triangle;rectangle|circle: hình tròn, không có góc
plate|fork;knife;spoon|plate: cái đĩa, còn lại là dao, nĩa, muỗng
slowly|quickly;rapidly;fast|slowly: chậm, còn lại là nhanh
spider|ant;bee;butterfly|spider có tám chân, không phải côn trùng
patient|electrician;carpenter;plumber|patient: bệnh nhân, còn lại là thợ
salmon|crab;lobster;shrimp|salmon là cá, còn lại có vỏ
tuition fee|scholarship;grant;bursary|tuition fee: tiền phải đóng, còn lại là tiền được nhận
deep|wide;narrow;broad|deep nói về độ sâu, còn lại nói về bề ngang
photographer|camera;lens;tripod|photographer là người, còn lại là đồ dùng"""
for i,l in enumerate(ODD.split('\n')): a,c,v=l.split('|'); add('odd',i,'Vocabulary','**Which one is different?**',a,c,v)
for i,(s,b,c,fx) in enumerate(lines('ERR')): add('err',i,'Find the mistake',s.replace(' / ',' '),b,c,fx)
for i,(a,b,c,v) in enumerate(lines('PREP')): add('prep',i,'Fill in the gap',a,b,c,v)
for i,(a,b,c,v) in enumerate(lines('COLL')): add('col2',i,'Which word goes with it?',a,b,c,v)
for i,(a,b,c,v) in enumerate(lines('PHR')): add('phr',i,'Choose the phrasal verb',a,b,c,v)
for i,(a,b,c,v) in enumerate(lines('RESP')): add('resp',i,'What do you say?',f'“{a}”',b,c,v)
for i,(a,b,c,v) in enumerate(lines('PARA')): add('para',i,'Which one means the same?',a,b,c,v)
for i,(a,b,c,v) in enumerate(lines('LINK')): add('link',i,'Choose the linking word',a,b,c,v)
for i,(a,s,v) in enumerate(lines('STRESS')):
    p=s.lower().split('-'); up=[x.isupper() for x in s.split('-')]; F=lambda j:' · '.join(x.upper() if n==j else x for n,x in enumerate(p)); j=up.index(True); add('stress',i,'Where is the stress?',f'**{a}**',F(j),[F(n) for n in range(len(p)) if n!=j][:3],f'{a}: {v}',big=1) if len(p)>2 else add('stress',i,'Where is the stress?',f'**{a}**',F(j),[F(1-j),'cả hai âm đều nhấn'],f'{a}: {v}',big=1)
# từ IELTS mới: nghĩa, định nghĩa, điền câu
W=[l.split('|') for l in open('/tmp/pk/words3.txt',encoding='utf8').read().strip().split('\n')]; assert all(len(w)==6 for w in W),[w for w in W if len(w)!=6]
old=set(v['w'] for v in json.load(open('/tmp/pk/vocab12.json',encoding='utf8'))); assert not [w[0] for w in W if w[0] in old]
near=[{'conserve','recycle'},{'resign','retire'},{'anxious','embarrassed'},{'fluctuate','decline'},{'gradually','approximately'},{'achieve','graduate'},{'poverty','debt'},{'colleague','volunteer'},{'purchase','afford'},{'enrol','participate'},{'generation','tradition'},{'destination','departure'},{'landmark','destination'},{'refund','discount'},{'refund','receipt'},{'profit','budget'},{'spacious','affordable'},{'accommodation','habitat'},{'reliable','punctual'},{'pollution','emission'},{'encourage','persuade'},{'ignore','prevent'},{'steady','reliable'},{'celebrity','audience'},{'citizen','pedestrian'},{'benefit','profit'},{'consequence','influence'},{'extinct','elderly'},{'fare','debt'},{'commute','participate'}]
bad=lambda a,b:any(a in s and b in s for s in near)
for w,pos,vi,en,g,d in W:
    P=[x for x in W if x[1]==pos and x[0]!=w and not bad(w,x[0]) and x[2]!=vi]
    if len(P)<3: P=[x for x in W if x[0]!=w and not bad(w,x[0])]
    a=R.sample(P,3); b=R.sample(P,3); k=w.replace(' ','_')
    Q.append(dict(id='M_'+k,k='mean',w=w,ins='What does it mean?',main=f'**{w}**',big=1,o=[vi]+[x[2] for x in a],vi=en)); Q.append(dict(id='W_'+k,k='word',w=w,ins='Which word is it?',main=en,sub=f'**{vi}**',o=[w]+[x[0] for x in b],vi=vi)); o=[w]+d.split(';'); assert len(set(o))==4,(w,o); Q.append(dict(id='G_'+k,k='gap',w=w,ins='Fill in the gap',main=g,o=o,vi=f'{w} = {vi}'))
# ---- nhìn tranh ----
M=json.load(open('/tmp/pk/spr/meta.json',encoding='utf8')); RN=dict(lamp='table lamp|đèn bàn',clock='alarm clock|đồng hồ báo thức',picture='painting|bức tranh',guitar='guitar|đàn ghi-ta',rug='rug|tấm thảm',teddy='teddy bear|gấu bông',case='suitcase|va li',tree='Christmas tree|cây thông Noel',socks='stockings|vớ Noel',wreath='wreath|vòng lá Noel',candles='candles|nến',biscuits='biscuits|bánh quy',gifts='presents|quà',train='toy train|xe lửa đồ chơi',kettle='kettle|ấm đun nước',toaster='toaster|máy nướng bánh mì',pan='frying pan|chảo rán',micro='microwave|lò vi sóng',herbs='herbs|chậu rau thơm',bin='rubbish bin|thùng rác',dlamp='desk lamp|đèn học',printer='printer|máy in',board='noticeboard|bảng ghim giấy',phones='headphones|tai nghe',globe='globe|quả địa cầu',books='books|chồng sách',tplant='pot plant|cây trong chậu',coffee='coffee machine|máy pha cà phê',menu='menu|thực đơn',vase='vase of flowers|bình hoa',coat='coat stand|cây treo áo',news='newspapers|báo giấy',robot='robot|người máy',horse='rocking horse|ngựa gỗ bập bênh',doll='doll|búp bê',kite='kite|con diều',music='music box|hộp nhạc')
for k,v in RN.items(): M['r_'+k].update(zip(('w','vi'),v.split('|')))
SKIP={'f_banhmi','r_fruit','r_cakes','r_cat','r_bear','r_rail','p_28','p_29','f_pho','f_springroll','f_springonion','f_porkbelly','f_morningglory'}
G={'fruit':[],'veg':[],'meat':[],'dish':[],'pet':[],'room':[]}
for k,m in M.items():
    if k in SKIP or not m['w']: continue
    G.setdefault(m['c'],[]).append(k)
print({k:len(v) for k,v in G.items()})
clash=[{'lime','guava'},{'chicken','duckling'},{'noodle soup','soup'},{'bread','cake'},{'table lamp','desk lamp'},{'tomato','bell pepper'},{'rice','fried rice'},{'mango','papaya'},{'macaw','owl'},{'prawn','crab'},{'hotpot','soup'},{'hotpot','noodle soup'},{'menu','noticeboard'},{'pot plant','herbs'}]
def pics(k,ks):
    for q in ks:
        m=M[q]; C=[M[x]['w'] for x in ks if x!=q and M[x]['w']!=m['w'] and not any(m['w'] in s and M[x]['w'] in s for s in clash)]; add('pic',q,'What is it?','',m['w'],R.sample(C,3),m['vi'] or m['w'],pic=q,w=m['w'])
pics('f',G['fruit']); pics('v',G['veg']); pics('m',G['meat']+G['dish']); pics('p',G['pet']); pics('r',G['room'])
USE="""r_kettle|boil water|clean the floor;cut bread;make a call
r_toaster|make toast|dry clothes;boil eggs;charge a phone
r_micro|heat up food|wash dishes;watch films;freeze ice
r_pan|fry eggs|dig holes;pour tea;measure flour
r_bin|throw away rubbish|keep food fresh;store clothes;plant flowers
r_case|pack your clothes|cook dinner;play music;send letters
r_printer|print documents|wash clothes;make coffee;cool the room
r_globe|find a country|tell the time;weigh fruit;play music
r_phones|listen to music|protect your head;take photos;dry your hair
r_clock|wake up on time|measure a room;tell you the weather;lock the door
r_dlamp|read at night|heat the room;water plants;open tins
r_coat|hang up coats|iron shirts;light the hall;climb up
r_board|pin up notes|cut vegetables;play chess;dry dishes
r_coffee|make an espresso|bake a cake;squeeze oranges;wash cups
r_kite|fly on a windy day|swim in the sea;ride to school;dig in the sand
r_vase|put flowers in|drink soup from;boil milk;carry shopping"""
for i,l in enumerate(USE.split('\n')): a,b,c=l.split('|'); add('use',i,'What is it for?',f'You can use it to…' if a not in('r_kite','r_vase') else ('You can…' if a=='r_kite' else 'It is something to…'),b,c,M[a]['w']+': '+M[a]['vi'],pic=a)
QT="""f_bread|loaf|a ___ of bread|bunch;bottle;pair|a loaf of bread: một ổ bánh mì
f_banana|bunch|a ___ of bananas|loaf;bowl;sheet|a bunch of bananas: một nải chuối
f_grapes|bunch|a ___ of grapes|slice;loaf;jar|a bunch of grapes: một chùm nho
f_rice|bowl|a ___ of rice|bunch;loaf;pair|a bowl of rice: một bát cơm
f_milk|bottle|a ___ of milk|loaf;slice;bunch|a bottle of milk: một chai sữa
r_books|pile|a ___ of books|bunch;loaf;herd|a pile of books: một chồng sách
r_phones|pair|a ___ of headphones|bunch;piece;loaf|a pair of headphones: một cái tai nghe
f_cheese|piece|a ___ of cheese|bunch;pair;crowd|a piece of cheese: một miếng phô mai
f_garlic|cloves|two ___ of garlic|loaves;pairs;slices|a clove of garlic: một tép tỏi
f_soup|bowl|a ___ of soup|sheet;bunch;slice|a bowl of soup: một bát súp
r_news|stack|a ___ of newspapers|flock;loaf;bowl|a stack of newspapers: một chồng báo
f_icecream|scoops|three ___ of ice cream|sheets;loaves;pairs|a scoop of ice cream: một viên kem"""
for i,l in enumerate(QT.split('\n')): a,b,m,c,v=l.split('|'); add('qty',i,'Fill in the gap',m,b,c,v,pic=a)
TS="""f_lime|sour|spicy;salty;creamy|sour: chua
f_chilli|spicy|sour;bland;creamy|spicy: cay
f_bittermelon|bitter|salty;sugary;buttery|bitter: đắng
f_cake|sweet|bitter;spicy;salty|sweet: ngọt
f_watermelon|juicy|dry;salty;spicy|juicy: mọng nước
f_carrot|crunchy|creamy;runny;salty|crunchy: giòn
f_avocado|creamy|crunchy;sour;spicy|creamy: béo, mịn
f_burger|greasy|bland;sour;frozen|greasy: nhiều dầu mỡ
f_icecream|frozen|steaming;grilled;spicy|frozen: đông lạnh
f_hotpot|boiling hot|frozen;raw;stale|boiling hot: nóng sôi"""
for i,l in enumerate(TS.split('\n')): a,b,c,v=l.split('|'); add('taste',i,'Which word describes it?','',b,c,v,pic=a)
WH=json.load(open('/tmp/pk/spr/where.json',encoding='utf8')) if __import__('os').path.exists('/tmp/pk/spr/where.json') else []
PHV={'on':'trên','under':'dưới','in':'trong','behind':'phía sau','front':'phía trước','next':'bên cạnh','between':'ở giữa','above':'phía trên, không chạm'}
for i,w in enumerate(WH): add('where',i,f'Where is the {w["a"]}?','',w['ok'],w['bad'],w['vi'],pic=w['f'])
# ---- vẽ trên bảng: biểu đồ, bản đồ, đồng hồ ----
SH={'steady':([20,28,36,44,52,60],'rose steadily','tăng đều'),'sharp':([18,20,22,26,64,88],'rose sharply at the end','tăng vọt ở cuối'),'gradual':([82,75,68,61,54,47],'fell gradually','giảm dần'),'plunge':([85,84,82,30,14,12],'fell sharply','giảm mạnh'),'flat':([50,51,50,49,50,50],'remained stable','giữ ổn định'),'fluct':([40,64,34,68,38,62],'fluctuated','dao động'),'peak':([20,46,88,52,38,25],'reached a peak in {2}','đạt đỉnh'),'level':([15,40,62,70,71,71],'rose, then levelled off','tăng rồi chững lại'),'dip':([72,48,14,38,58,74],'fell, then recovered','giảm rồi hồi phục')}
OPP={'steady':['fell gradually','remained stable','fluctuated'],'sharp':['fell sharply','remained stable','rose, then levelled off'],'gradual':['rose steadily','fluctuated','remained stable'],'plunge':['rose sharply at the end','remained stable','fluctuated'],'flat':['rose steadily','fell sharply','fluctuated'],'fluct':['remained stable','rose steadily','fell gradually'],'peak':['reached a peak in {4}','remained stable','fell, then recovered'],'level':['fell, then recovered','fluctuated','fell gradually'],'dip':['reached a peak in {2}','rose steadily','remained stable']}
TP=['Coffee sales','Bus passengers','House prices','Visitors to the zoo','Phone users','Rainfall','Student numbers','Bike sales','Cinema tickets']; n=0
for r in range(3):
    for j,(s,(y,ok,vi)) in enumerate(SH.items()):
        y0=2010+R.randrange(9); L=[str(y0+q) for q in range(6)]; f=lambda t:re.sub(r'\{(\d)\}',lambda m:L[int(m[1])],t); yy=[max(4,min(96,v+R.randrange(-2,3) if s!='flat' else v)) for v in y]; t=TP[(j+r*4)%9]
        add('chart',n,'What does the chart show?',f'{t} ___.',f(ok),[f(x) for x in OPP[s]],vi,pic=dict(t='line',n=t,y=yy,x=L)); n+=1
BR=[('How students get to school (%)',dict(Bus=40,Car=20,Bike=30,Walk=10),'The bus was the most popular choice.',['Most students walked.','More students drove than cycled.','The bus and the car were equal.'],'the most popular: phổ biến nhất'),
('Favourite drinks (%)',dict(Tea=50,Coffee=25,Juice=15,Milk=10),'Tea was twice as popular as coffee.',['Coffee was twice as popular as tea.','Juice was the least popular.','Milk was more popular than juice.'],'twice as … as: gấp đôi'),
('Hours of sleep',dict(Baby=15,Child=10,Teen=8,Adult=7),'Adults slept the least.',['Teenagers slept the most.','Children slept less than adults.','Babies and children slept the same.'],'the least: ít nhất'),
('Books read in a year',dict(Ann=12,Ben=6,Cam=12,Dan=3),'Ann and Cam read the same number of books.',['Ben read more than Ann.','Dan read the most books.','Cam read half as many books as Ben.'],'the same number of: cùng số lượng'),
('Rain on four days (mm)',dict(Mon=5,Tue=30,Wed=12,Thu=8),'Tuesday was by far the wettest day.',['Monday was the wettest day.','Thursday was wetter than Wednesday.','It rained the same every day.'],'by far: hơn hẳn'),
('Money spent (dollars)',dict(Food=60,Rent=90,Fun=20,Travel=30),'More money was spent on rent than on food.',['Fun cost more than travel.','Food was the biggest cost.','Rent cost the least.'],'more … than: nhiều hơn'),
('Languages spoken',dict(Mai=4,Nam=2,Lan=3,Huy=1),'Mai spoke twice as many languages as Nam.',['Huy spoke more languages than Lan.','Nam spoke the fewest languages.','Lan and Huy spoke the same number.'],'twice as many … as: gấp đôi số lượng'),
('Screen time (hours a day)',dict(Phone=5,TV=2,Laptop=3,Tablet=1),'People used their phones the most.',['The TV was used the most.','Tablets were used more than laptops.','Laptops and TVs were used equally.'],'the most: nhiều nhất')]
for i,(t,v,a,c,vi) in enumerate(BR): add('chart','b%d'%i,'Which sentence is true?','',a,c,vi,pic=dict(t='bar',n=t,x=list(v),y=list(v.values())))
PL=['bank','school','café','library','cinema','museum','hospital','bakery','hotel','post office','pharmacy','gym','police station','supermarket']
for i in range(18):
    p=R.sample(PL,6); t=i%3; T={0:(1,f'Where is the {p[1]}?',f'between the {p[0]} and the {p[2]}',[f'opposite the {p[3]}',f'between the {p[3]} and the {p[5]}',f'next to the {p[4]}'],'between … and …: ở giữa'),1:(4,f'Where is the {p[4]}?',f'opposite the {p[1]}',[f'next to the {p[0]}',f'opposite the {p[2]}',f'between the {p[0]} and the {p[2]}'],'opposite: đối diện'),2:(0,f'Where is the {p[0]}?',f'next to the {p[1]}',[f'opposite the {p[2]}',f'next to the {p[3]}',f'between the {p[1]} and the {p[2]}'],'next to: bên cạnh')}[t]
    add('map',i,T[1],'',T[2],T[3],T[4],pic=dict(t='map',p=p,hi=T[0]))
NUM=['twelve','one','two','three','four','five','six','seven','eight','nine','ten','eleven']; MN={5:'five',10:'ten',15:'quarter',20:'twenty',25:'twenty-five',30:'half'}
def say(h,m):
    if m==0: return NUM[h%12]+" o'clock"
    return f'{MN[m]} past {NUM[h%12]}' if m<=30 else f'{MN[60-m]} to {NUM[(h+1)%12]}'
for i,(h,m) in enumerate([(3,50),(6,15),(9,30),(7,35),(10,45),(2,20),(5,55),(11,10),(8,25),(1,40),(4,5),(12,30),(7,45),(9,20),(2,35),(6,50)]):
    ok=say(h,m); C=[say(h,60-m) if m not in(30,) else say(h,15),say(h+1,m if m<=30 else m),say(h-1 if m<=30 else h+1,60-m if m not in(30,) else 45)]; C=[c for c in dict.fromkeys(C) if c!=ok]; j=1
    while len(C)<3:
        c=say(h+j,m); j+=1
        if c!=ok and c not in C: C.append(c)
    add('clock',i,'What time is it?','',"It's "+ok+'.',["It's "+c+'.' for c in C[:3]],f'{h}:{m:02d}',pic=dict(t='clock',h=h,m=m))
# ---- nghe ----
HEAR="""sheep|ship;cheap;sheet
leave|live;leaf;lift
work|walk;word;woke
hungry|angry;hurry;handy
receipt|recipe;recent;receive
quiet|quite;quit;quick
price|prize;prince;rice
bought|boat;both;board
cheap|chip;sheep;jeep
three|tree;free;try
mouth|mouse;month;south
clothes|clothing;clocks;clouds
kitchen|chicken;kitten;kitchens
leisure|measure;lesson;ledger
advice|advise;device;advance
loose|lose;loss;lost
accept|access;expect;exact
coast|cost;cast;ghost
wonder|winter;under;wander
heart|hurt;hard;hut
pool|pull;pole;poor
path|pass;bath;part
vest|west;best;vast
later|letter;ladder;lighter
glasses|classes;grasses;glances
crowd|cloud;crown;proud
flight|fright;fight;light
correct|collect;connect;corrected
suit|sweet;shoot;seat
island|Ireland;highland;inland
garden|guard;carton;golden
desk|disk;dust;desks
staff|stuff;stiff;stare
sixteen|sixty;sixth;seventeen
fifty|fifteen;sixty;fifth
thirsty|Thursday;thirty;thirteen
beach|bench;peach;batch
police|please;polish;palace
castle|cattle;cancel;capsule
tired|tidy;tyre;tight"""
for i,l in enumerate(HEAR.split('\n')): a,c=l.split('|'); add('hear',i,'Listen','**Which word do you hear?**',a,c,a,aud='h_'+a)
LN="""Call me on oh seven seven, four one nine, three six eight.|077 419 368|077 490 368;077 419 386;077 490 386|What is the phone number?
The train leaves at ten forty from platform six.|10:40|10:14;10:04;4:10|What time does the train leave?
My birthday is on the thirteenth of August.|13 August|30 August;13 April;3 August|When is the birthday?
That comes to eighteen pounds sixty, please.|£18.60|£80.60;£18.16;£8.60|How much is it?
The flight number is B A two one five.|BA 215|BA 250;PA 215;BA 205|What is the flight number?
It's flat fourteen, twenty-nine Park Road.|14, 29 Park Road|40, 29 Park Road;14, 29 Bark Road;14, 92 Park Road|What is the address?
My surname is Gray, G R A Y.|Gray|Grey;Cray;Greay|How do you spell the surname?
The meeting has moved from Tuesday to Thursday.|Thursday|Tuesday;Saturday;Friday|When is the meeting now?
Go past the bank, and the café is on your left.|on the left after the bank|on the right after the bank;before the bank;opposite the bank|Where is the café?
We need seventy chairs, not seventeen.|70|17;77;60|How many chairs?
The museum is open every day except Wednesday.|Wednesday|Monday;Sunday;Tuesday|Which day is it closed?
I'd like a large tea with milk, but no sugar, please.|tea with milk, no sugar|tea with sugar;coffee with milk;tea, no milk|What does he want?
The postcode is S W one, four D B.|SW1 4DB|SW1 4BD;SV1 4DB;SW9 4DB|What is the postcode?
Turn right at the lights, then take the second left.|right, then second left|left, then second right;right, then first left;straight on, then left|Which way?
She was born in nineteen ninety-six.|1996|1969;1986;1916|When was she born?
The course starts on the third of March and lasts six weeks.|6 weeks|3 weeks;6 months;16 weeks|How long is the course?
Sorry, the soup is finished, so I'll have the salad.|salad|soup;sandwich;both|What does she order?
It was cloudy this morning, but it's sunny now.|sunny|cloudy;rainy;windy|What is the weather like now?
You can bring your phone, but you can't use it in the library.|use a phone|bring a phone;read a book;sit down|What can't you do in the library?
The bus was full, so I had to walk.|on foot|by bus;by taxi;by bike|How did she travel?
The red one is nicer, but the blue one is cheaper. I'll take the blue one.|the blue one|the red one;both;neither|Which one does he buy?
There are twelve boys and eighteen girls in my class.|30|20;28;32|How many students are in the class?
Let's meet at half past seven, fifteen minutes before the film.|7:45|7:30;7:15;8:15|When does the film start?
I've lost my bag. It's small and black, with a silver zip.|small, black, silver zip|small, black, gold zip;large, black, silver zip;small, blue, silver zip|What does the bag look like?"""
for i,l in enumerate(LN.split('\n')): s,a,c,m=l.split('|'); add('listen','L%d'%i,'Listen',m,a,c,s,say=s)
from collections import Counter
C=Counter(q['k'] for q in Q); print(len(Q),dict(C)); ids=[q['id'] for q in Q]; assert len(ids)==len(set(ids)),[k for k,v in Counter(ids).items() if v>1]
json.dump(Q,open('/tmp/pk/bank2.json','w',encoding='utf8'),ensure_ascii=False)
print(max(len(max(q['o'],key=len)) for q in Q),[q['id'] for q in Q if len(max(q['o'],key=len))>46])
for q in Q:
    if q['k']=='clock': print(q['vi'],q['o'],end=' | ')
