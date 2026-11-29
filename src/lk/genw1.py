import re,json
src=open('lk/lp.js',encoding='utf8').read()
a=src.index(' var D=[');b=src.index('}];',a)+3
D=re.findall(r'\{p:(\d),src:\w+,t0:([\d.]+),t1:([\d.]+),s:"((?:[^"\\]|\\.)*)"',src[a:b])
def arr(name):
    i=src.index(' var %s=['%name)+len(' var %s='%name); j=src.index('];',i)+1
    return json.loads(src[i:j])
PQ=arr('PQ');SQ=arr('SQ')
SYL={'abroad':'{a}|BROAD','absolutely':'AB|{so}|lute|ly','already':'{al}|READ|y','always':'AL|ways','anyway':'AN|y|way','anywhere':'AN|y|where',
'because':'{be}|CAUSE','before':'{be}|FORE','baxter':'BAX|{ter}','cities':'CIT|ies','city':'CIT|y','cleaner':'CLEAN|{er}','conclusions':'{con}|CLU|sions',
'couple':'COUP|{le}','designed':'{de}|SIGNED','developed':'{de}|VEL|oped','dishes':'DISH|{es}','distance':'DIS|{tance}',"doesn't":"DOES|n't",
'eating':'EAT|ing','either':'EI|{ther}','enough':'{e}|NOUGH','everything':'EV|ery|thing','evidence':'EV|i|{dence}','example':'{ex}|AM|ple',
'excellent':'EX|cel|{lent}','feeling':'FEEL|ing','fifty':'FIF|ty','hotel':'ho|TEL','hundred':'HUN|dred','hungry':'HUN|gry','increase':'IN|crease',
'increased':'in|CREASED','industries':'IN|dus|tries','lifespans':'LIFE|spans','loneliness':'LONE|li|{ness}','longer':'LONG|{er}','many':'MAN|y',
'newspapers':'NEWS|pa|{pers}','nothing':'NOTH|ing','only':'ON|ly','open':'O|{pen}','people':'PEO|ple','populations':'pop|u|LA|tions',
'pottery':'POT|{ter}|y','prefer':'{pre}|FER','probably':'PROB|a|bly','problem':'PROB|lem','really':'REAL|ly','reasons':'REA|sons','recent':'RE|cent',
'reputation':'rep|u|TA|tion','restaurant':'RES|{tau}|rant','reviews':'re|VIEWS','river':'RIV|{er}','rivers':'RIV|{ers}','running':'RUN|ning',
'suffered':'SUF|{fered}','swimming':'SWIM|ming','thousands':'THOU|sands','water':'WA|{ter}','within':'{with}|IN','workshop':'WORK|shop'}
def syl_html(w,sy):
    out=''
    parts=sy.split('|')
    for k,p in enumerate(parts):
        if p.startswith('{'): out+='<small class="ps-r">%s</small>'%p[1:-1]
        elif p.isupper() or (p.upper()==p and any(c.isalpha() for c in p)) : out+='<b class="ps-s">%s</b>'%p
        else: out+=p
    return out
def build_ps(s):
    toks=s.split(' ');html=''
    for ti,tok in enumerate(toks):
        links=tok.split('‿')
        for li,t in enumerate(links):
            st=t.startswith('*')
            if st:t=t[1:]
            m=re.match(r"^(\W*)([A-Za-z0-9']+)(\W*)$",t)
            pre,w,post=m.groups()
            lw=w.lower()
            if st:
                if lw=='thames': body='<b class="ps-s">THAMES</b>'
                elif lw in SYL: body=syl_html(w,SYL[lw])
                else: body='<b class="ps-s">%s</b>'%w.upper()
            else: body='<small class="ps-r">%s</small>'%w
            html+=pre+body+post
            if li<len(links)-1: html+='<span class="ps-l">‿</span>'
        if ti<len(toks)-1: html+=' '
    return html
PKS={}
# L1 phrase data for all 23: k,q,w
for p in PQ: PKS[p[0]]=(p[1],p[2],p[3:6])
EXTRA={0:("don't want to have to walk too far","unwilling to go a long distance on foot",["happy to travel by car","keen to explore the town","afraid of getting lost"]),
5:("stopped eating meat","given up meat",["started a diet","begun cooking at home","moved to the countryside"]),
7:("excellent reviews from all the newspapers","very positive write-ups in the press",["a few complaints in the local news","adverts on television","letters from regular customers"]),
8:("sourced within a short distance","obtained from nearby",["delivered by air","bought from supermarkets","grown in the restaurant garden"]),
10:("say a bit about the craft of pottery","make a few remarks on the skill of making pots",["give a long talk on painting","ask about the history of the shop","show how to cook"]),
13:("come to any conclusions","reach any findings",["ask any questions","make any complaints","take any notes"]),
15:("has a lot to do with","is closely linked to",["has nothing to do with","is far removed from","is completely different from"]),
16:("a more recent problem","a newer difficulty",["a much older issue","an easier challenge","a smaller advantage"]),
18:("doesn't have a big river running through it","has no large river flowing through it",["has a large river beside it","has a river that has dried up","has several small streams only"]),
20:("got worse over time","became more serious as time passed",["improved as time passed","stayed the same for years","got better after a while"]),
22:("seals swimming in the water","seals moving about in the river",["people fishing from boats","whales jumping out of the sea","boats racing on the lake"])}
PKS.update(EXTRA)
PKS[14]=('nothing really to do with longer lifespans',)+tuple(PKS[14][1:])
SM={0:("He wants to avoid driving and a long ___.","walk"),1:("The place is a good choice for anyone who enjoys ___.","fish|seafood"),2:("It is a pleasant spot, but you must ___ a table.","book|reserve"),
3:("It is new, but it already has a great ___.","reputation"),4:("Ordering several small ___ to share works best for a group.","dishes|plates"),5:("Some of my friends no longer eat ___.","meat"),
6:("The restaurant is on the top ___ of the hotel.","floor"),7:("The newspapers have given it ___ reviews.","excellent|good|great|positive"),8:("All the food is produced within a short ___ of the restaurant.","distance"),
9:("Customers never leave feeling ___.","hungry"),10:("Before the practical session, I'd like to say something about the ___ of pottery.","craft"),11:("Pottery as an art form is tens of ___ of years old.","thousands"),
12:("We know this because pottery stands the ___ of time.","test"),13:("Did you reach any ___ about the reasons for the increase?","conclusions"),14:("The rise has nothing to do with longer ___.","lifespans|life spans"),
15:("Loneliness has a lot to do with how cities are ___.","designed"),16:("Loneliness is a more ___ problem.","recent"),17:("He is not sure there is enough ___ for some of these claims.","evidence"),
18:("It is hard to think of a city without a big ___ running through it.","river"),19:("As populations increased, city ___ suffered.","rivers"),20:("Things got ___ over time.","worse"),
21:("The Thames is now cleaner than it's been for a hundred and fifty ___.","years"),22:("You can see ___ swimming in the water these days.","seals")}
OFF={1:40.49,2:460.0,3:929.91,4:1418.0}
items=[]
for i,(p,t0,t1,s) in enumerate(D):
    p=int(p);t0=float(t0);t1=float(t1)
    plain=s.replace('*','').replace('‿',' ').replace('  ',' ')
    T0=round(t0+OFF[p],2);T1=round(t1+OFF[p],2)
    if i==20:T1=1504.0
    k,q,w=PKS[i]
    assert k.lower().replace('’',"'") in plain.lower(),(i,k,plain)
    sq=[x for x in SQ if x[0]==i][0]
    sm,a_=SM[i]
    items.append({"id":i+1,"p":p,"t0":T0,"t1":T1,"tx":plain,"k":k,"q":q,"w":w,"sm":sm,"a":a_,"st":sq[1:5],"ps":build_ps(s)})
PN={1:'Part 1 · Chọn nhà hàng',2:'Part 2 · Xưởng gốm',3:'Part 3 · Cô đơn ở thành thị',4:'Part 4 · Sông trong thành phố'}
js='/* Listening tuần 1 · Cambridge 20 · Test 1: dữ liệu cho Practice Listening (cùng định dạng với tuần 2, tuần 3). */\nwindow.I8_PRL_W1 = {"D": %s, "pn": %s};\n'%(json.dumps(items,ensure_ascii=False),json.dumps(PN,ensure_ascii=False))
open('english-journey/js/practice-listening-w1.js','w',encoding='utf8').write(js)
print(len(items),len(js));print(items[3]['ps']);print(items[21]['ps'][:300])
for it in items: print(it['id'],it['p'],it['t0'],it['t1'],round(it['t1']-it['t0'],1))
