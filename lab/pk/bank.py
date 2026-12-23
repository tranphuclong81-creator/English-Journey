# Ngân hàng câu hỏi PK: chủ yếu từ vựng tuần 1 và 2 của lớp, thêm vài câu Listening, Reading, Writing, Speaking
import json,random,re,sys
V=json.load(open('/tmp/pk/vocab12.json',encoding='utf8')); W={v['w']:v for v in V}
# câu điền từ: câu | đúng | ba từ sai (viết đúng dạng cần điền) | từ gốc
GAP="""Day shifts and night shifts ___ every week, so nobody works nights all the time.|alternate|integrate;interpret;pursue
I still have a ___ memory of my first day at school.|vivid|dubious;lucrative;eligible
Small children are especially ___ to air pollution.|vulnerable|eligible;grateful;hardy
The new app can ___ your calendar and your email in one place.|integrate|jeopardise;disregard;conform
How do you ___ the results shown in this chart?|interpret|deploy;soar;cope
After school, she left home to ___ a career in medicine.|pursue|dismiss;claim;trigger
English is still the ___ language in world business.|dominant|filthy;relieved;disused
This new study may ___ why some people never feel tired.|shed light on|reap the benefits of;bear in mind;strike up
Cafés and bookshops began to ___ when the university opened nearby.|flourish|accumulate;manipulate;disregard
The farm grew too much rice, so it sold the ___ to other villages.|surplus|drought;deposit;reputation
Fresh water is ___ here, so nobody worries about running out.|abundant|isolated;harsh;toxic
Tourism brought jobs and ___ to the small island.|prosperity|solitude;deterioration;drought
Selling coffee to office workers turned out to be a ___ business.|lucrative|susceptible;disused;relieved
If you read a little every day, you ___ a lot of knowledge.|accumulate|discharge;outstrip;claim
The ___ lasted six months and killed most of the crops.|drought|surplus;venue;bustle
Children learn best when they have ___ motivation, not just prizes.|intrinsic|astronomical;filthy;forthcoming
It is ___ that smartphones have changed the way we talk.|undeniable|eligible;grateful;palatable
One careless post online could ___ your chance of getting the job.|jeopardise|preserve;envisage;source
Drivers who ___ the speed limit will be fined.|disregard|conform;integrate;sustain
The city's ___ population needs more schools and hospitals.|burgeoning|plausible;palatable;subjective
The hospital will ___ robots to deliver medicine to patients.|deploy|conform;soar;flourish
People who sleep badly are more ___ to colds.|susceptible|lucrative;vivid;forthcoming
It is easy to ___ a small mistake when you are in a hurry.|overlook|stimulate;sustain;revitalise
The main ___ of living in the centre is the noise.|drawback|pioneer;staple;venue
From the top of the tower you get a ___ view of the bay.|spectacular|toxic;subjective;grateful
The restaurant has a good ___ for fresh seafood.|reputation|density;ancestor;migration
You must pay a £50 ___ to book the hall.|deposit|surplus;surge;obstacle
The café tries to ___ all its vegetables from local farms.|source|soar;cope;conform
It is an old song, but it has ___.|stood the test of time|struck up;shed light on;borne in mind
The museum shows tools and other ___ from ancient Egypt.|artefacts|inhabitants;outskirts;venues
My ___ came to this village two hundred years ago.|ancestors|drawbacks;artefacts;downsides
Never mix these two cleaning products: the gas is ___.|toxic|renewable;palatable;hardy
Online banking has ___ the way we pay for things.|revolutionised|dismissed;conformed;isolated
Please ___ that the last bus leaves at ten.|bear in mind|strike up;reap the benefits;shed light on
After moving to a new country, he felt lonely and ___.|isolated|abundant;sophisticated;renewable
The police thought her story was ___, so they believed her.|plausible|dubious;filthy;hardy
Which film is best? That is completely ___.|subjective|autonomous;eligible;disused
The tests proved ___ that the water was safe.|conclusively|spectacularly;gratefully;harshly
She enjoys the ___ of an early morning walk alone.|solitude|bustle;surge;density
He is shy and finds it hard to ___ a conversation with strangers.|strike up|bear in mind;outstrip;reap
I miss the ___ of the old market on Sunday mornings.|bustle|drought;assessment;deterioration
The factory was fined because it ___ waste into the river.|discharged|preserved;envisaged;soared
The island has only ninety ___, and most of them are fishermen.|inhabitants|obstacles;deposits;venues
His football boots were ___ after the match in the rain.|filthy|aesthetic;abundant;ethical
Flat prices in the centre are now ___, so few young people can buy one.|astronomical|minuscule;palatable;renewable
The new park helped to ___ an area that had been empty for years.|revitalise|jeopardise;manipulate;dismiss
Final-year students are under ___ pressure before the exam.|immense|indigenous;disused;lucrative
Salt was used to ___ meat before people had fridges.|preserve|trigger;outweigh;claim
Turning off the lights is a simple way to cut energy ___.|consumption|convenience;restoration;reputation
The building has little ___ value, but it is very practical.|aesthetic|susceptible;grateful;relieved
A little sugar makes the medicine more ___ for children.|palatable|autonomous;harsh;vulnerable
The ___ of the old bridge worried local people, so it was closed.|deterioration|prosperity;convenience;pioneer
Lack of money was the biggest ___ to finishing the project.|obstacle|venue;staple;ancestor
These plants ___ in hot, wet weather.|thrive|dismiss;outweigh;pinpoint
Doctors could not ___ the exact cause of the illness.|pinpoint|soar;thrive;conform
Strong smells can ___ a headache.|trigger|pursue;conform;envisage
Few animals can live in the ___ conditions of the desert.|harsh|lucrative;aesthetic;forthcoming
When demand ___ supply, prices usually go up.|outstrips|preserves;dismisses;copes
For most people, the benefits of exercise ___ the risks.|outweigh|trigger;source;pursue
She ___ everyone's expectations and won first prize.|surpassed|minimised;overlooked;discharged
I was so ___ to hear that you arrived safely.|relieved|dominant;eligible;sophisticated
Meditation helps me ___ with stress before exams.|cope|claim;deploy;soar
Only full-time students are ___ for this scholarship.|eligible|vivid;disused;harsh
Wear a helmet to ___ the risk of a head injury.|minimise|accumulate;flourish;stimulate
The meeting was cancelled ___, so I had already left home.|at short notice|in solitude;for convenience;on the outskirts
The ___ exam will cover everything from Units 1 to 5.|forthcoming|isolated;abundant;indigenous
They live on the ___ of the city, where rents are cheaper.|outskirts|venues;artefacts;downsides
The ___ railway line is now a path for cyclists.|disused|grateful;astronomical;plausible
Wind and solar power are ___ sources of energy.|renewable|subjective;relieved;obsessed
All toys must ___ to strict safety standards.|conform|source;thrive;soar
My brother is ___ with video games and plays all night.|obsessed|isolated;relieved;disused
Rice is a ___ food in Vietnam.|staple|venue;surge;pioneer
The government cut taxes to ___ the economy.|stimulate|overlook;interpret;conform
There was a sudden ___ in ticket sales after the singer's interview.|surge|density;venue;ancestor
Petrol prices ___ after the storm closed the port.|soared|conformed;alternated;coped
The company changed the photo to ___ public opinion.|manipulate|soar;accumulate;source
Is it ___ to test make-up on animals?|ethical|abundant;astronomical;renewable
A small team of volunteers ___ the old garden in one summer.|restored|triggered;outweighed;soared"""
BASE={'stood the test of time':'stand the test of time','artefacts':'artefact','ancestors':'ancestor','revolutionised':'revolutionise','discharged':'discharge','inhabitants':'inhabitant','outstrips':'outstrip','surpassed':'surpass','soared':'soar'}
GAP='\n'.join(l for l in GAP.split('\n') if '|restored|' not in l)
SYN="""thrive|flourish|dismiss;trigger;discharge|phát triển mạnh
drawback|downside|surplus;venue;staple|nhược điểm
vulnerable|susceptible|dominant;hardy;abundant|dễ bị ảnh hưởng
immense|huge|tiny;harsh;dirty|khổng lồ
minuscule|tiny|huge;noisy;modern|cực nhỏ
filthy|very dirty|very cheap;very old;very loud|rất bẩn
inhabitant|resident|pioneer;ancestor;visitor|cư dân
surpass|do better than|look after;give up on;agree with|vượt qua
jeopardise|put at risk|put off;put in order;put back|gây nguy hại
lucrative|profitable|risky;boring;illegal|sinh lời cao
abundant|plentiful|rare;expensive;broken|dồi dào
dubious|doubtful|obvious;polite;brave|đáng ngờ
autonomous|independent|crowded;old-fashioned;dependent|tự chủ, tự vận hành
obstacle|barrier|shortcut;reward;tool|trở ngại
indigenous|native|foreign;modern;wealthy|bản địa
accumulate|build up|give away;break down;slow down|tích lũy
envisage|imagine|forget;repair;refuse|hình dung
forthcoming|upcoming|previous;cancelled;secret|sắp tới
sophisticated|advanced|simple;broken;natural|tinh vi, hiện đại
harsh|severe|gentle;short;lucky|khắc nghiệt
soar|rise sharply|fall slowly;stay the same;stop suddenly|tăng vọt
pinpoint|identify exactly|guess roughly;hide carefully;repeat loudly|xác định chính xác
burgeoning|growing fast|disappearing;ageing;boring|đang phát triển nhanh
eligible|qualified|unwilling;tired;famous|đủ điều kiện"""
COL="""___ a deposit|pay|do;catch;win|pay a deposit: đặt cọc
___ up a conversation|strike|hit;beat;knock|strike up a conversation: bắt chuyện
___ light on a mystery|shed|drop;push;pour|shed light on: làm sáng tỏ
___ the benefits of hard work|reap|cut;dig;plant|reap the benefits: gặt hái lợi ích
___ out an assessment|carry|bring;turn;fall|carry out an assessment: tiến hành đánh giá
energy ___|consumption|reputation;solitude;ancestor|energy consumption: mức tiêu thụ năng lượng
population ___|density|venue;deposit;obstacle|population density: mật độ dân số
a ___ dream|vivid|hardy;eligible;renewable|a vivid dream: giấc mơ sống động
hustle and ___|bustle|rustle;tussle;castle|hustle and bustle: sự hối hả nhộn nhịp
on the ___ of the city|outskirts|outbreaks;outlines;outfits|on the outskirts: ở ngoại ô
___ natural resources|exploit|soar;conform;cope|exploit resources: khai thác tài nguyên
___ to the rules|conform|follow;obey;respect|conform to sth. Follow, obey, respect thì không có to
___ with stress|cope|handle;reduce;avoid|cope with sth. Handle, reduce, avoid thì không có with
eligible ___ a discount|for|with;at;on|eligible for sth: đủ điều kiện nhận
obsessed ___ football|with|in;for;at|obsessed with sth: mê mẩn
vulnerable ___ attack|to|with;of;for|vulnerable to sth: dễ bị tổn thương bởi
a surge ___ demand|in|at;on;to|a surge in sth: sự tăng vọt về
grateful ___ your help|for|with;of;about|grateful for sth: biết ơn vì
a pioneer ___ medicine|in|on;at;to|a pioneer in sth: người tiên phong trong lĩnh vực
morally ___|dubious|renewable;burgeoning;abundant|morally dubious: đáng ngờ về đạo đức
a ___ explanation|plausible|hardy;disused;eligible|a plausible explanation: lời giải thích hợp lý
socially ___|isolated|renewable;forthcoming;palatable|socially isolated: bị cô lập với xã hội"""
READ="""Octopuses have three hearts. Two send blood to the gills and one to the rest of the body. This last one stops beating while the animal swims.|All three hearts work while an octopus is swimming.|F|Tim thứ ba ngừng đập khi bơi.
The library opens at nine on weekdays and ten at weekends. Members may borrow up to eight books for three weeks.|Members can keep books for three weeks.|T|borrow … for three weeks
Bamboo can grow almost a metre in a single day. In parts of Asia, it is still used to build scaffolding for tall buildings.|Bamboo scaffolding is cheaper than metal.|N|Đoạn văn không nói gì về giá.
The city has built forty kilometres of cycle lanes. Even so, the number of people cycling to work has hardly changed since 2019.|Far more people now cycle to work.|F|hardly changed: gần như không đổi
Coffee was brought to Vietnam in 1857. Today the country is the world's second-largest producer.|Vietnam grows more coffee than any other country.|F|second-largest: lớn thứ hai
Volunteers who walked for twenty minutes before the test remembered more words than those who sat still.|A short walk helped people's memory.|T|remembered more words: nhớ được nhiều từ hơn
The museum's roof garden was designed by students from the local college. It is open to the public every Sunday.|Visitors must pay to enter the garden.|N|Đoạn văn không nói có thu tiền hay không.
Honey found in ancient tombs was still safe to eat, because bacteria cannot grow in it.|Honey goes bad very quickly.|F|still safe to eat: vẫn ăn được"""
HEAD="""Some traffic lights can now "see" waiting cars, and some bins report when they are full. Sensors are quietly changing how cities are run.|How sensors help cities|Why cities are too noisy;The history of traffic lights;The cost of collecting rubbish|Hai ví dụ đều nói về cảm biến giúp thành phố vận hành.
Many birds fly thousands of kilometres every year. They do this not to escape the cold, but to follow their food.|Why birds travel so far|How birds build nests;Which birds sing best;What cold weather does to plants|Ý chính: chim di cư để theo nguồn thức ăn."""
LIS="""l1|The total comes to thirteen pounds fifty.|How much is it?|£13.50|£30.50;£13.15;£30.15|thirteen (13), không phải thirty (30)|bf_emma
l2|My surname's Marshall. That's M, A, R, S, H, A, double L.|How do you spell the surname?|MARSHALL|MARSHAL;MARSCHALL;MARCHALL|double L: hai chữ L|bm_george
l3|The train was due at quarter to nine, but it's running twenty minutes late.|What time will the train arrive?|9.05|8.45;9.20;8.25|8.45 cộng 20 phút là 9.05|bm_daniel
l4|We used to meet on Tuesdays, but from next month it'll be Thursdays.|Which day will they meet from next month?|Thursday|Tuesday;Monday;Saturday|used to: trước đây. Từ tháng sau là Thursday|bf_isabella
l5|Turn left at the bank. The clinic is opposite the post office.|Where is the clinic?|opposite the post office|next to the bank;behind the post office;opposite the bank|opposite: đối diện|bf_emma
l6|I usually ask for a window seat, but today I'll take the aisle, so I can stretch my legs.|Which seat does he choose today?|the aisle seat|the window seat;the middle seat;the front seat|today I'll take the aisle|bm_lewis
l7|The pool is free for members. Guests pay four pounds.|Who has to pay?|guests|members;everyone;nobody|free for members: hội viên miễn phí|bf_alice
l8|It isn't heavy. It's just an awkward shape to carry.|What is the problem?|its shape|its weight;its price;its colour|awkward shape: hình dáng khó cầm|bm_george
l9|Sorry, she's away until the fifteenth. Could you ring back on the sixteenth?|When should the caller ring back?|on the 16th|on the 15th;on the 5th;on the 6th|away until the fifteenth: vắng tới ngày 15|bf_isabella
l10|I was going to cook tonight, but let's just order a pizza.|What will they do tonight?|order a pizza|cook at home;go to a restaurant;skip dinner|was going to: định làm nhưng đổi ý|bf_emma"""
WRI="""The number of cars ___ sharply between 2010 and 2020.|rose|raised;has risen;arose|rise – rose – risen. Khoảng thời gian đã kết thúc nên dùng quá khứ đơn.
Online courses are cheap. ___, they need strong self-discipline.|However|Therefore;For example;Moreover|Hai ý trái ngược nhau nên dùng However.
Which sentence is correct?|There were fewer people.|There were less people.;There was fewer people.;There were fewer peoples.|people đếm được nên dùng fewer, động từ số nhiều.
Which sentence is the most formal?|Many children enjoy games.|Loads of kids are into games.;Kids really, really love games.;Tons of children love games!|Văn viết học thuật tránh loads of, tons of, kids.
The chart ___ the amount of water used by three countries.|shows|says;tells;talks|Tả biểu đồ dùng shows, illustrates, compares.
___ the government spends more on buses, traffic will get worse.|Unless|If;Because;Since|unless = if … not: trừ khi
The proportion of women was ___ than that of men.|higher|more high;highest;the higher|So sánh hơn của tính từ ngắn: higher than
Living abroad can be lonely. ___, it teaches you to be independent.|On the other hand|For instance;As a result;In other words|Mặt khác: chuyển sang ý ngược lại.
Smoking ___ in all public buildings since 2013.|has been banned|was banned;is banned;has banned|since + bị động: has been banned
Which is the best topic sentence for a paragraph about saving money on food?|Cooking at home is an easy way to save money.|For example, eggs are cheap.;In conclusion, money matters.;Then I bought some rice.|Câu chủ đề nêu ý chính của cả đoạn."""
SPK="""Do you work or are you a student?|I'm in my last year at university, studying law.|Yes, I do.;I am agree with you.;My student is law.|Câu hỏi "or" thì chọn một ý rồi nói thêm chi tiết.
What do you do in your free time?|I'm really into photography, so I'm usually out with my camera.|I do free time at home every.;My free time is very free.;Yes, I have it.|be into sth: rất thích
Would you say you're a morning person?|Not at all. I'm half asleep until ten.|Yes, this morning.;I am a person.;Morning is 7 a.m.|a morning person: người thích dậy sớm
You didn't catch the question. What do you say?|Sorry, could you say that again, please?|What?;Repeat it.;I don't know you.|Lịch sự và tự nhiên nhất.
You need a moment to think. What can you say?|That's an interesting question. Let me think.|Wait me.;Stop, please.;I no answer.|Câu "mua thời gian" hay dùng trong Speaking.
How often do you eat out?|Once or twice a month, usually with my family.|I eat out noodles.;Since 2019.;It is delicious.|How often: hỏi tần suất
What kind of music do you like?|Mostly pop, but I listen to jazz when I study.|I like to music.;Music is kind.;At eight o'clock.|Trả lời rồi thêm một chi tiết.
Do you like your hometown?|Yes, mainly because everything is within walking distance.|Yes, I like to it.;My hometown likes.;It was yesterday.|mainly because: chủ yếu vì"""
# nhóm gần nghĩa: không bao giờ cho đứng chung trong một câu hỏi nghĩa
NEAR=[['vulnerable','susceptible'],['flourish','thrive','burgeoning','revitalise'],['surplus','abundant'],['drawback','downside','obstacle'],['inhabitant','resident','ancestor'],['outstrip','surpass','outweigh','dominant'],['surge','soar'],['filthy','toxic'],['immense','astronomical'],['disregard','overlook','dismiss'],['preserve','sustain','restoration'],['spectacular','aesthetic','vivid'],['isolated','solitude'],['stimulate','trigger','revitalise'],['prosperity','lucrative'],['harsh','hardy'],['exploit','manipulate'],['ethical','dubious'],['integrate','conform','cope'],['deploy','source'],['accumulate','source'],['jeopardise','toxic','deterioration'],['revolutionise','revitalise','sophisticated'],['reputation','pioneer'],['deposit','claim'],['eligible','plausible'],['minimise','minuscule'],['undeniable','conclusively'],['interpret','envisage','shed light on'],['pinpoint','interpret','shed light on'],['convenience','palatable'],['indigenous','inhabitant','ancestor','intrinsic'],['bear in mind','overlook','disregard'],['assessment','interpret'],['migration','inhabitant'],['consumption','staple']]
def near(a,b): return a==b or any(a in n and b in n for n in NEAR)
P={'v':'v','phr v':'v','adj':'adj','n':'n','adv':'x','phr':'x'}
VI={'yêu cầu (bồi hoàn), đòi':'yêu cầu bồi hoàn','đuổi theo; theo đuổi':'theo đuổi','khai thác; bóc lột':'khai thác, bóc lột','bắt chuyện, bắt đầu (mối quan hệ)':'bắt chuyện, làm quen'}
def cut(s): return VI.get(s) or re.split(r'[;(]',s)[0].strip(' ,')
def pickw(v,R,k=3):
    L=[o for o in V if P[o['pos']]==P[v['pos']] and not near(o['w'],v['w'])] if P[v['pos']]!='x' else [o for o in V if o['pos']=='phr' and o['w']!=v['w'] and not near(o['w'],v['w'])]
    if v['pos']=='adv': L=[W[x] for x in ('bear in mind','at short notice','stand the test of time')]
    if len(L)<k: L=[o for o in V if o['pos'] in('phr','phr v') and o['w']!=v['w']]
    R.shuffle(L); o=[]
    for x in L:
        if all(not near(x['w'],y['w']) for y in o): o.append(x)
        if len(o)==k: break
    return o
def bank():
    R=random.Random(7); Q=[]; add=lambda **k: Q.append(k)
    for v in V:
        o=pickw(v,R); add(id='m_'+v['w'].replace(' ','_'),k='mean',w=v['w'],ins='What does it mean?',main=f"**{v['w']}**",big=1,o=[cut(v['vi'])]+[cut(x['vi']) for x in o],vi=v['en'],p=v['pos'],ipa=v['ipa'])
        o=pickw(v,R); add(id='w_'+v['w'].replace(' ','_'),k='word',w=v['w'],ins='Which word is it?',main=v['en'],sub='**'+cut(v['vi'])+'**',o=[v['w']]+[x['w'] for x in o],vi=cut(v['vi']))
    for l in GAP.split('\n'):
        s,a,d=l.split('|'); b=BASE.get(a,a); assert b in W,(a,b); assert s.count('___')==1; o=d.split(';'); assert len(o)==3 and len(set(o+[a]))==4,l
        add(id='g_'+b.replace(' ','_'),k='gap',w=b,ins='Fill in the gap',main=s,o=[a]+o,vi=f"{b} = {cut(W[b]['vi'])}")
    for l in SYN.split('\n'):
        w,a,d,vi=l.split('|'); assert w in W,w; add(id='s_'+w,k='syn',w=w,ins='Which is closest in meaning?',main=f'**{w}**',big=1,o=[a]+d.split(';'),vi=f'{w} = {vi}')
    for i,l in enumerate(COL.split('\n')):
        s,a,d,vi=l.split('|'); add(id=f'c_{i+1}',k='col',ins='Which word goes with it?',main=s,o=[a]+d.split(';'),vi=vi)
    for i,l in enumerate(READ.split('\n')):
        s,q,a,vi=l.split('|'); add(id=f'r_{i+1}',k='read',ins='True, False or Not given?',main=s,sub='**'+q+'**',long=1,o={'T':['True','False','Not given'],'F':['False','True','Not given'],'N':['Not given','True','False']}[a],vi=vi,fix=1)
    for i,l in enumerate(HEAD.split('\n')):
        s,a,d,vi=l.split('|'); add(id=f'h_{i+1}',k='read',ins='Choose the best heading',main=s,long=1,o=[a]+d.split(';'),vi=vi)
    for l in LIS.split('\n'):
        i,s,q,a,d,vi,vo=l.split('|'); add(id=i,k='listen',ins='Listen',main=q,o=[a]+d.split(';'),vi=vi,say=s,vo=vo)
    for i,l in enumerate(WRI.split('\n')):
        s,a,d,vi=l.split('|'); add(id=f'wr_{i+1}',k='write',ins='Writing',main=s,o=[a]+d.split(';'),vi=vi)
    for i,l in enumerate(SPK.split('\n')):
        s,a,d,vi=l.split('|'); add(id=f'sp_{i+1}',k='speak',ins='Choose the most natural answer' if '?' in s and 'What do you say' not in s and 'What can you say' not in s else 'Speaking',main=s,o=[a]+d.split(';'),vi=vi)
    for q in Q:
        assert 3<=len(q['o'])<=4 and len(set(q['o']))==len(q['o']),q
    assert len({q['id'] for q in Q})==len(Q)
    return Q
if __name__=='__main__':
    Q=bank(); from collections import Counter; print(len(Q),Counter(q['k'] for q in Q))
    if 'show' in sys.argv:
        for q in Q:
            if q['k'] in sys.argv[2].split(','): print(q['k'],'|',re.sub(r'\*\*','',q['main']),'|',q.get('sub',''),'|',' / '.join(q['o']),'|',q['vi'])
