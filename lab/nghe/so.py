# Bắt số (Number Rush): sinh câu có số, giờ, giá, mã, tên đánh vần. Mỗi mức 60 câu, mỗi câu một giọng khác. Đáp án luôn tính bằng máy.
import random
from num2words import num2words as nw
def W(n): return nw(n).replace(' and ',' and ')
def clock(h,m):
    """đọc giờ kiểu Anh"""
    H=[None,'one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve']; h12=(h-1)%12+1; nx=h12%12+1
    return {0:H[h12]+" o'clock",15:'a quarter past '+H[h12],30:'half past '+H[h12],45:'a quarter to '+H[nx]}.get(m) or (W(m)+' past '+H[h12] if m<30 else W(60-m)+' to '+H[nx])
def digits(s,dbl=True):
    N='oh one two three four five six seven eight nine'.split(); o=[]; i=0
    while i<len(s):
        c=s[i]
        if c==' ': o.append(','); i+=1; continue
        if dbl and i+1<len(s) and s[i+1]==c and (i+2>=len(s) or s[i+2]!=c): o.append('double '+(N[int(c)] if c.isdigit() else c.upper())); i+=2; continue
        o.append(N[int(c)] if c.isdigit() else c.upper()); i+=1
    return ' '.join(o).replace(' ,',',')
def spell(w): return ', '.join(w.upper())
DAY=['the first','the second','the third','the fourth','the fifth','the sixth','the seventh','the eighth','the ninth','the tenth','the eleventh','the twelfth','the thirteenth','the fourteenth','the fifteenth','the sixteenth','the seventeenth','the eighteenth','the nineteenth','the twentieth','the twenty-first','the twenty-second','the twenty-third','the twenty-fourth','the twenty-fifth','the twenty-sixth','the twenty-seventh','the twenty-eighth','the twenty-ninth','the thirtieth','the thirty-first']
MON=['January','February','March','April','May','June','July','August','September','October','November','December']
def money(p):
    a,b=divmod(p,100); return (W(a)+(' pound' if a==1 else ' pounds') if a else '')+((' ' if a else '')+(W(b)+('' if a else ' pence')) if b else '')
def T(h,m): return f'{h}:{m:02d}'
def times(h,m):
    h12=(h-1)%12+1; return '|'.join([f'{h12}.{m:02d}',f'{h12}:{m:02d}',f'{h12} {m:02d}']+([str(h12)] if m==0 else []))
def date(d,m): M=MON[m]; return f'{d} {M}|{M} {d}|{d}/{m+1}|{d}{["th","st","nd","rd"][d%10 if d%10<4 and d not in(11,12,13) else 0]} {M}'
def build():
    O={}
    for lv in (1,2,3,4):
        R=random.Random(700+lv); L=[]; seen=set()
        def add(k,s,q,a,w):
            if a in seen: return
            seen.add(a); L.append(dict(k=k,s=s[0].upper()+s[1:],q=q,a='|'.join(dict.fromkeys(a.split('|'))),w=w))
        def loop(n,f):
            c=len(L); g=0
            while len(L)<c+n and g<400: g+=1; f()
        if lv==1:
            loop(10,lambda:(lambda n,t:add('num',t.format(W(n)),'Number: ___',str(n),'-teen nhấn ở cuối (fifTEEN), -ty nhấn ở đầu (FIFty).'))(R.choice([13,14,15,16,17,18,19,30,40,50,60,70,80,90]),R.choice(["There are {} people in the room.","We need {} chairs.","It takes about {} minutes.","My aunt is {} years old.","Please open your book at page {}."])))
            loop(12,lambda:(lambda p,t:add('price',t.format(money(p)),'Price: £ ___',f'{p/100:.2f}'+(f'|{p//100}' if p%100==0 else ''),'Nghe pounds là phần nguyên, số sau pounds là xu.'))(R.choice([50,75,120,150,250,320,450,499,650,799,850,925,1150,1375,1999,2450]),R.choice(["That's {}, please.","The sandwich is {}.","These socks cost {}.","It's only {} today."])))
            loop(14,lambda:(lambda h,m,t:add('time',t.format(clock(h,m)),'Time: ___',times(h,m),'past là sau giờ đó, to là trước giờ đó.'))(R.randint(1,12),R.choice([0,10,15,20,30,40,45,50]),R.choice(["The bus leaves at {}.","Let's meet at {}.","The film starts at {}.","Dinner is at {}."])))
            loop(12,lambda:(lambda d,m,t:add('date',t.format(f'{DAY[d-1]} of {MON[m]}'),'Date (day and month): ___',date(d,m),'Số thứ tự có đuôi -th, riêng first, second, third.'))(R.randint(1,31 if True else 0),R.choice([0,2,4,6,7,9,11]),R.choice(["My birthday is on {}.","The party is on {}.","We arrive on {}.","The shop opens on {}."])))
            loop(12,lambda:(lambda s:add('phone',f"My number is {digits(s)}.",'Phone: ___',s.replace(' ',''),'double nghĩa là hai số giống nhau. Số 0 đọc là oh.'))(''.join(R.choice('0123456789') for _ in range(3))+' '+''.join(R.choice('0123456789') for _ in range(3))))
        if lv==2:
            loop(12,lambda:(lambda s:add('phone',f"You can call me on {digits(s)}.",'Phone: ___',s.replace(' ',''),'double nghĩa là hai số giống nhau. Số 0 đọc là oh.'))('07700 900 '+R.choice(['144','226','033','558','771','099','407','660','313','881','250','992','177','505'])))
            N1=['Harlow','Bridget','Fenwick','Moira','Preston','Wesley','Gilbert','Vickers','Jensen','Quigley','Tamsin','Yardley','Cooper','Baxter','Hughes','Everett','Osborne','Kipling']
            loop(12,lambda:(lambda n,t:add('spell',t.format(n=n,s=spell(n)),'Name: ___',n,'Chú ý A và E và I, G và J, B và P và V.'))(R.choice(N1),R.choice(["The name is {n}. That's {s}.","It's {n}, spelt {s}."])))
            loop(12,lambda:(lambda h,m,x,t:add('time',t.format(a=clock(h,m),b=clock((h*60+m+x)//60 or 12,(h*60+m+x)%60)),'New time: ___',times((h*60+m+x)//60,(h*60+m+x)%60),'Giờ nghe trước là giờ cũ. Giờ sau now hoặc instead mới là giờ đúng.'))(R.randint(1,10),R.choice([0,10,15,20,30]),R.choice([15,20,30,45,60]),R.choice(["The meeting was at {a}, but now it's at {b}.","Not {a}. Come at {b} instead."])))
            loop(12,lambda:(lambda y,t:add('year',t.format((nw(y,to='year')).replace('-',' ')),'Year: ___',str(y),'Năm đọc thành hai cặp số: 1985 là nineteen eighty-five.'))(*R.choice([(R.randint(1810,1998),"The bridge was built in {}."),(R.randint(1931,1966),"My grandparents met in {}."),(R.randint(1850,1999),"The museum opened in {}."),(R.randint(2003,2026),"They moved here in {}.")])))
            loop(12,lambda:(lambda n,t:add('num',t.format(W(n)),'Number: ___',f'{n}|{n:,}','hundred là trăm, thousand là nghìn.'))(R.choice([115,150,218,240,316,360,413,440,519,590,660,714,870,918,1200,1450,1600,2300,3500]),R.choice(["The hotel has {} rooms.","About {} students study here.","The path is {} metres long."])))
        if lv==3:
            N2=['Whitcombe','Jeavons','Ainsworth','Vaughan','Pembridge','Schofield','Montgomery','Fitzgerald','Beaumont','Kavanagh','Llewellyn','Hawthorne','Szymanski','Macpherson','Featherstone','Ellesmere']
            loop(12,lambda:(lambda n,t:add('spell',t.format(n=n,s=', '.join(z.strip() for z in digits(n.lower(),True).replace('double ','double_').split()).replace('double_','double ')),'Surname: ___',n,'double cộng một chữ cái nghĩa là chữ đó viết hai lần.'))(R.choice(N2),R.choice(["It's under the name of {n}. {s}.","My surname's {n}. {s}."])))
            loop(12,lambda:(lambda c:add('code',f"The reference is {digits(c)}.",'Reference: ___',c.upper().replace(' ',''),'Mã có cả chữ lẫn số. Chữ O và số 0 khác nhau: số đọc là oh hoặc zero.'))(''.join(R.choice('bdefghjkmnprtvwxz') for _ in range(2))+' '+''.join(R.choice('123456789') for _ in range(4))+' '+R.choice('bdefghjkmnprtvwxz')))
            loop(12,lambda:(lambda n,t:add('num',t.format(W(n)),'Figure: ___',f'{n}|{n:,}','Nghe thousand rồi viết phần sau đủ ba chữ số.'))(R.choice([4060,7015,8340,9018,11600,12350,13040,15400,16070,17800,18250,19500,24600,36900,40400,51700,68200]),R.choice(["Roughly {} people visited the exhibition.","The company employs {} staff.","They planted {} trees along the river."])))
            loop(12,lambda:(lambda a,b,t:add('pct',t.format(f'{W(a)} point {W(b)}'),'Percentage: ___ %',f'{a}.{b}','Số thập phân đọc là point rồi tới từng chữ số.'))(R.choice([3,6,7,12,13,16,18,24,27,33,38,41,46,52,58,64,67,73,79,82]),R.choice([1,2,3,4,5,6,7,8,9]),R.choice(["Unemployment fell to {} percent.","Around {} percent of homes were affected.","Sales went up by {} percent."])))
            loop(12,lambda:(lambda h,m,x,t:add('time',t.format(clock(h,m),W(x)),'It will arrive at: ___',times((h*60+m+x)//60,(h*60+m+x)%60),'Phải cộng: giờ dự kiến cộng số phút trễ.'))(R.randint(1,10),R.choice([5,10,15,20,25,30,35]),R.choice([10,15,20,25]),R.choice(["The coach was due at {}, but it's running {} minutes late.","It should land at {}. Expect a delay of {} minutes."])))
        if lv==4:
            loop(14,lambda:(lambda p,d,t:add('calc',t.format(p=W(p),d=W(d)),'You pay: £ ___',f'{p*(100-d)//100}|{p*(100-d)/100:.2f}','Trừ phần giảm giá: 10% của 200 là 20, còn 180.'))(R.choice([40,60,80,120,150,160,200,240,250,300,350,400,450,500,600,800]),R.choice([10,20,25,50]),R.choice(["The full price is {p} pounds, less a {d} percent discount for members.","It would normally be {p} pounds, but there's {d} percent off this week."])))
            loop(12,lambda:(lambda a,b,t:add('calc',t.format(a=W(a),b=W(b),),'Final number: ___',str(a-b),'Có người rút nên phải trừ đi.'))(R.randint(24,96),R.randint(3,15),R.choice(["We had {a} applicants originally, though {b} of them have since withdrawn.","{a} delegates registered, but {b} cancelled at the last minute."])))
            loop(12,lambda:(lambda h,m,x,t:add('calc',t.format(clock(h,m),x[1]),'Time: ___',times((h*60+m-x[0])//60 or 12,(h*60+m-x[0])%60),'Phải trừ ngược: trước giờ đó bao lâu.'))(R.randint(2,12),R.choice([0,15,30,45]),R.choice([(45,'three quarters of an hour'),(90,'an hour and a half'),(40,'forty minutes'),(50,'fifty minutes')]),R.choice(["Boarding closes at {}, so be at the desk {} beforehand.","The ceremony begins at {}, and guests are expected {} earlier."])))
            loop(12,lambda:(lambda a,b,t:add('num',t.format(a=W(a),b=W(b)),'This year: ___',f'{b}|{b:,}','Hai số trong một câu: chọn số của năm nay, bỏ số năm ngoái.'))(R.choice([3900,4100,4700,5200,5600]),R.choice([6100,7200,8800,9400,11300,12700,13600,14800]),R.choice(["Attendance climbed from {a} last year to an unprecedented {b}.","The figure stood at {a} a year ago, whereas it now exceeds expectations at {b}."])))
            loop(10,lambda:(lambda c,x:add('code',f"That's {digits(c)}. Oh, my mistake, the last digit should be {'oh one two three four five six seven eight nine'.split()[int(x)]}.",'Reference: ___',(c[:-1]+x).upper().replace(' ',''),'Nghe my mistake là phải sửa lại chỗ vừa ghi.') if c[-1]!=x else None)(''.join(R.choice('bdfghjkmnprtvwxz') for _ in range(2))+' '+''.join(R.choice('123456789') for _ in range(5)),R.choice('123456789')))
        R.shuffle(L); O[lv]=L
    return O
if __name__=='__main__':
    O=build()
    for lv in O: print(lv,len(O[lv])); [print('  ',x['k'],'|',x['s'],'|',x['q'],'|',x['a']) for x in O[lv][:14]]
