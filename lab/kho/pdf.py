import sys,re,json,html,os,base64
sys.path.insert(0,'/tmp/kho')
from data import *; from meta import *; from farm import farm
from words import W
from collections import Counter
h=lambda s:html.escape(s,quote=False)
def md(s): return re.sub(r'\*\*(.+?)\*\*',r'<b class="k">\1</b>',h(s))
SK={'R':'Reading','L':'Listening'}
star=lambda n:'<span class="st" aria-label="Độ khó %d trên 3">'%n+'★'*n+'<i>'+'★'*(3-n)+'</i></span>'
TIE='<s class="tie"></s>'; LN='<span class="ln"></span>'; GAP='<span class="gap"></span>'
def gap(q,n=None): return re.sub(r'___ (?=[.,;?!])','___',md(q)).replace('___','<span class="gap">%s</span>'%(f'<i>{n}</i>' if n else ''))
B=[]
def add(x,cls='',keep=False,new=False,g=None,**d):
    at=''.join(f' data-{k}="{v}"' for k,v in d.items())+(' data-keep="1"' if keep else '')+(' data-new="1"' if new else '')+(f' data-g="{g}"' if g else '')
    B.append(f'<div class="b {cls}"{at}>{x}</div>')
def sec(name,short,color,cols=1): B.append(f'<div class="sec" data-name="{h(name)}" data-short="{short}" data-c="{color}" data-cols="{cols}"></div>')
def opts(o,inline=None,letters='ABCDE'):
    if inline is None: inline=max(len(x) for x in o)<=27 and sum(len(x) for x in o)<=74
    two=not inline and len(o)==4 and max(len(x) for x in o)<=44
    return f'<ol class="op{" in" if inline else ""}{" tw" if two else ""}">'+''.join(f'<li><b>{letters[i]}</b><span>{md(x)}</span></li>' for i,x in enumerate(o))+'</ol>'
def bankbox(b,two=None):
    two=max(len(t) for _,t in b)<=46 if two is None else two; one=max(len(t) for _,t in b)<=17
    return f'<ul class="bank{" c4" if one else " c2" if two else ""}">'+''.join(f'<li><b>{k}</b><span>{h(t)}</span></li>' for k,t in b)+'</ul>'
def headex(e):
    t=T[tkey(e)]; k=e['id'][0]; a=t[0].rstrip('?').lower(); sub=h(t[1]) if e['name'].lower().startswith(a) or a.startswith(e['name'].rstrip('?').lower()) else h(t[0]+' · '+t[1])
    return f'<div class="eh {k}" id="{e["id"]}"><span class="code">{e["id"]}</span><div class="et"><h3>{h(e["name"])}</h3><p>{sub}</p></div><div class="em">{star(e["lv"])}<span>{e["mins"]} phút{"" if e["type"]=="shad" else f""" · <a href="#k{e["id"]}">đáp án tr. <u data-pg="k{e["id"]}"></u></a>"""}</span></div></div>'
def it(n,x,cls=''): return f'<div class="q {cls}"><span class="n">{n}</span><div>{x}</div></div>'
def ex_blocks(e):
    g=e['id']; ty=tkey(e); I=e['items']; ins=h(e['ins']); hd=headex(e)+f'<p class="ins">{ins}</p>'
    A=lambda x,**k:add(x,g=g,**k)
    if ty in('skim','head'):
        A(hd+bankbox(e['bank'],two=False if ty=='head' else None),keep=True); A('<div class="pg">'+''.join(f'<div class="pi"><span class="n">{n}</span>{i["q"]} {LN}</div>' for n,i in enumerate(I,1))+'</div>')
    elif ty in('feat','ends','lmatch','sign','pairs'):
        A(hd+bankbox(e['bank']),keep=True)
        if ty=='pairs': A('<div class="pg">'+''.join(f'<div class="pi"><span class="n">{n}</span>{h(i["q"])} {LN}</div>' for n,i in enumerate(I,1))+'</div>')
        else:
            for n,i in enumerate(I,1): A(it(n,h(i['q'])+' '+LN,'rl'),keep=n==1)
    elif ty in('tfng','ynng','info'):
        A(hd,keep=True)
        for n,i in enumerate(I,1): A(it(n,h(i['q'])+' '+LN,'rl'),keep=n==1)
    elif ty=='tfpair':
        A(hd,keep=True)
        for n,i in enumerate(I,1): A(it(n,f'<span class="srs">{h(i["src"])}</span><br>{h(i["q"])} {LN}','rl'),keep=n==1)
    elif ty in('bank','summ'):
        x=' '.join(gap(i['q'],n) for n,i in enumerate(I,1)); A(hd,keep=True); A((bankbox(e['bank']) if ty=='bank' else '')+f'<p class="summ">{x}</p>')
    elif ty=='flow' or ty=='lflow':
        A(hd,keep=True); A(f'<div class="flow"><h4>{h(e["head"])}</h4>'+'<i class="ar"></i>'.join(f'<div>{gap(i["q"],n)}</div>' for n,i in enumerate(I,1))+'</div>')
    elif ty in('note','lform','lnote'):
        A(hd,keep=True)
        if e.get('table'): body='<table class="tb">'+''.join('<tr><th>%s</th><td>%s</td></tr>'%tuple(gap(p.strip(),n) for p in i['q'].split('|')) for n,i in enumerate(I,1))+'</table>'
        else:
            gr=dict(e.get('groups',[])); body=''.join((f'<h5>{h(gr[n-1])}</h5>' if n-1 in gr else '')+f'<p>{gap(i["q"],n)}</p>' for n,i in enumerate(I,1))
        A(f'<div class="note"><h4>{h(e["head"])}</h4>{body}</div>')
    elif ty in('sent','short') or (ty in('spell','num','weak','accent')):
        A(hd,keep=True)
        if ty in('spell','num'): A('<div class="pg">'+''.join(f'<div class="pi"><span class="n">{n}</span><span>{gap(i["q"])}</span></div>' for n,i in enumerate(I,1))+'</div>')
        else:
            for n,i in enumerate(I,1): A(it(n,gap(i['q'])+('' if '___' in i['q'] else ' '+LN),'' if '___' in i['q'] else 'rl'),keep=n==1)
    elif ty=='change':
        A(hd,keep=True); A('<div class="pg">'+''.join(f'<div class="pi"><span class="n">{n}</span><span>{gap(i["q"])}</span></div>' for n,i in enumerate(I,1))+'</div>')
    elif ty=='scant':
        G=e['grid']; A(hd+f'<div class="grid"><h4>{h(G["title"])}</h4><table><tr>'+''.join(f'<th>{h(x)}</th>' for x in G['head'])+'</tr>'+''.join('<tr>'+''.join(f'<td>{h(x)}</td>' for x in r)+'</tr>' for r in G['rows'])+f'</table><p>{h(G["foot"])}</p></div>',keep=True)
        for n,i in enumerate(I,1): A(it(n,h(i['q'])+' '+LN,'rl'))
    elif ty=='diag':
        pts=[(26.9,26.8),(61.5,52.4),(92.7,52.4),(46.5,92.5),(14.2,43.7)]; lb=[(9,13),(72,17),(96.5,30),(66,95),(5,63)]
        sv=''.join(f'<line x1="{x1*10}" y1="{y1*7.923:.0f}" x2="{x2*10}" y2="{y2*7.923:.0f}"/>' for (x1,y1),(x2,y2) in zip(pts,lb))
        A(hd,keep=True); A(f'<div class="dg"><div class="pic"><img src="capy.webp" alt="Capybara"><svg viewBox="0 0 1000 792">{sv}</svg>'+''.join(f'<b style="left:{x}%;top:{y}%">{n}</b>' for n,(x,y) in enumerate(lb,1))+'</div><div>'+''.join(it(n,gap(i['q'])) for n,i in enumerate(I,1))+'</div></div>')
    elif ty=='map':
        A(hd,keep=True); A(f'<div class="mp">{farm()}<div>'+''.join(f'<div class="pi"><span class="n">{n}</span>{h(i["q"])} {LN}</div>' for n,i in enumerate(I,1))+'</div></div>')
    elif ty=='order':
        A(hd,keep=True)
        for n,i in enumerate(I,1): A(it(n,f'<b class="ot">{h(i["q"])}</b><ol class="op">'+''.join(f'<li><b>{"ABCDE"[k]}</b><span>{h(i["o"][j])}</span></li>' for k,j in enumerate(i['a']))+'</ol><p class="ord">Order: '+' '.join(LN.replace('ln','ln s') for _ in range(5))+'</p>'),keep=n==1)
    elif ty=='gist':
        A(hd,keep=True)
        for n,i in enumerate(I,1): A(it(n,f'<p class="ps">{h(i["src"])}</p>'+opts(i['o'])),keep=n==1)
    elif ty=='dict':
        A(hd,keep=True); A('<div class="dl">'+''.join(f'<div><span class="n">{n}</span><span class="wl"></span><em>{len(i["a"].split())} từ</em></div>' for n,i in enumerate(I,1))+'</div>')
    elif ty=='shad':
        A(hd+'<p class="tip">CHỮ IN HOA là âm được nhấn. Vòng cung '+TIE.replace('tie','tie w')+' nối hai từ đọc dính vào nhau.</p>',keep=True); A('<div class="sh">'+''.join(f'<p><span class="n">{n}</span><span>{h(i["mark"]).replace("‿",TIE)}</span></p>' for n,i in enumerate(I,1))+'</div>')
    elif ty=='who':
        A(hd,keep=True)
        for n,i in enumerate(I,1): A(it(n,h(i['q'])+' '+LN,'rl'),keep=n==1)
    elif ty=='fact':
        A(hd,keep=True)
        for n,i in enumerate(I,1): A(it(n,h(i['q'])+' '+LN,'rl'),keep=n==1)
    elif ty=='para':
        A(hd,keep=True); A('<div class="g2">'+''.join(it(n,'<span class="au">Câu %d trong băng</span>'%n+opts(i['o'],False)) for n,i in enumerate(I,1))+'</div>')
    elif ty in('teen','pair','ending'):
        A(hd,keep=True); A('<div class="g2 tight">'+''.join(it(n,gap(i['q'])+opts(i['o'],True)) for n,i in enumerate(I,1))+'</div>')
    elif ty in('agree',):
        A(hd,keep=True); A('<div class="pg">'+''.join(f'<div class="pi"><span class="n">{n}</span><span>Conversation {n}</span> {LN}</div>' for n,i in enumerate(I,1))+'</div>')
    elif ty=='signal':
        A(hd,keep=True); A('<div class="g2">'+''.join(it(n,'<span class="au">Next you will hear</span>'+opts(i['o'],False)) for n,i in enumerate(I,1))+'</div>')
    else:
        A(hd,keep=True)
        for n,i in enumerate(I,1):
            q=i['q']; A(it(n,gap(q)+opts(i['o'],letters='ABCDE')),keep=n==1)
# ---------- trang đầu ----------
def matrix(rows,cls):
    x=f'<table class="mx {cls}">'
    for r in rows:
        x+=f'<tr><th><a href="#{r["id"]}"><b>{h(r["title"])}</b></a><span>{h(r["vi"])}</span>{star(r["lv"])}</th>'
        L5=[e for e in E if e['on']==r['id']]
        for k in range(5): x+=(f'<td><a href="#{L5[k]["id"]}"><b>{L5[k]["id"]}</b>{h(T[tkey(L5[k])][0])}</a></td>' if k<len(L5) else '<td class="no"></td>')
        x+='</tr>'
    return x+'</table>'
def mini(ids): return '<div class="mn">'+''.join(f'<a href="#{e["id"]}"><b>{e["id"]}</b><span>{h(e["name"])}</span></a>' for e in E if e['id'] in ids)+'</div>'
def front():
    tot=sum(len(e['items']) for e in E)
    camps=[(132,560,5,'+30'),(262,498,10,'+50'),(420,452,25,'+120'),(566,352,50,'+250'),(690,236,75,'+350'),(804,96,100,'+600')]
    path='M20 640C70 610 90 580 132 560S220 520 262 498S360 480 420 452S520 400 566 352S640 280 690 236S770 150 804 96'
    mt=f'''<svg class="mt" viewBox="0 0 1000 700" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="1000" height="700" fill="#d9ebe6"/><circle cx="170" cy="150" r="62" fill="#f6c65b"/>
<path d="M0 520L120 380 210 470 340 300 470 450 560 380 700 520 1000 420V700H0Z" fill="#b5d6cc"/><path d="M180 700L520 330 610 400 800 90 1000 380V700Z" fill="#2f8573"/><path d="M800 90L724 214 762 204 792 246 826 206 868 238 1000 380V380L872 194Z" fill="#fff"/><path d="M0 700V640L132 545 270 480 430 430 560 335 690 220 804 96 800 90 804 96C780 260 760 420 820 700Z" fill="#1c6a5b"/>
<path d="{path}" fill="none" stroke="#f6e7bf" stroke-width="7" stroke-dasharray="4 15" stroke-linecap="round"/>'''
    for x,y,n,xp in camps:
        lx,ly=(x-138,y+2) if n==100 else (x+24,y-4)
        mt+=f'<g transform="translate({x} {y})"><path d="M0 0V-62" stroke="#3b2a1c" stroke-width="5" stroke-linecap="round"/><path d="M2 -62L56 -47 2 -31Z" fill="#d9542b"/><circle r="9" fill="#fff" stroke="#3b2a1c" stroke-width="4"/></g><g transform="translate({lx} {ly})"><rect width="{112 if n==100 else 98}" height="54" rx="10" fill="#fff"/><text x="12" y="24" font-size="21" font-weight="700" fill="#1d2529">{n} bài</text><text x="12" y="44" font-size="16.500" fill="#58656c">{xp} XP</text></g>'
    lab=''
    B.append(f'<div class="cover" data-cover="1"><div class="cv-t"><p>Mountain IELTS · lớp thầy Long</p><h1>Đường lên đỉnh<br>100 bài</h1><p class="sub">Kho luyện Reading và Listening tại nhà</p></div><div class="cv-m">{mt}</svg>{lab}</div><div class="cv-f"><div><b>50</b>bài Reading</div><div><b>50</b>bài Listening</div><div><b>{tot}</b>câu luyện</div><div class="w"><b>Bản để thầy duyệt</b>23/12/2026. Trang 2 đến trang <u data-pg="P1" data-d="-1"></u> là phần tóm tắt, sau đó là đề đầy đủ, lời thoại và đáp án.</div></div></div>')
    sec('Danh mục','DANH MỤC','G')
    add('<h1 id="top">50 bài Reading trên một trang</h1><p class="lead">Mỗi hàng là một bài đọc. Học sinh làm từ trái sang phải: cùng một bài đọc nhưng đổi dạng, làm tới khi thuần. Bấm vào mã bài để tới đề.</p>',new=True)
    add(matrix(P.values(),'R')); add('<h2>12 bài rèn từng kỹ năng nhỏ, 5 tới 9 phút</h2>'+mini(['R%d'%i for i in range(39,51)]))
    add('<h1>50 bài Listening trên một trang</h1><p class="lead">Tám bài nghe thu mới, đủ bốn Part. Mỗi bài nghe được khai thác năm lần: đoán hoặc làm đề, soi bẫy, nghe câu cùng nghĩa, chép chính tả, nhại theo băng.</p>',new=True)
    add(matrix(L.values(),'L')); add('<h2>10 bài rèn tai, 4 tới 6 phút</h2>'+mini(['L%d'%i for i in range(41,51)]))
    def ttab(keys,k,ti,new):
        add(f'<h1>{ti}</h1>',new=new,keep=True)
        add(f'<div class="ty hd {k}"><b>Dạng bài</b><span>Luyện gì</span><span>Học sinh làm ở nhà thế nào</span><i>Mã bài</i></div>',keep=True)
        for t in keys:
            ids=[e['id'] for e in E if tkey(e)==t]; v=T[t]; add(f'<div class="ty {k}"><b>{h(v[0])}<em>{h(v[1])}</em></b><span>{h(v[2])}</span><span>{h(v[3])}</span><i>'+' '.join(f'<a href="#{x}">{x}</a>' for x in ids)+'</i></div>')
    rk=[t for t in T if any(tkey(e)==t and e['id'][0]=='R' for e in E)]; lk=[t for t in T if t not in rk]
    ttab(rk,'R',f'{len(rk)} dạng bài Reading',True); B.append('<div class="b" style="height:9mm"></div>'); ttab(lk,'L',f'{len(lk)} dạng bài Listening',False)
    row=lambda a,b,c,x:f'<tr><th>{h(a)}</th><td>{h(b)}</td><td class="x">+{x} XP</td></tr>'
    once=100*15+sum(c[1] for c in CAMP)+16*30+120+sum(s[4] for s in SKILL)
    add(f'<h1 id="mission">Nhiệm vụ trong lớp 3D</h1><p class="lead">Trong lớp sẽ có Bảng nhiệm vụ. Em bấm một dòng là vào thẳng bài cần làm, xong thì XP tự cộng. Làm hết 100 bài được tối đa {format(once,",").replace(",",".")} XP, chưa kể thưởng mỗi ngày và mỗi tuần.</p>',new=True)
    add('<div class="ms"><div><h2>Mỗi bài</h2><table>'+row('Xong 1 bài','Đúng từ 70% trở lên, tính một lần cho mỗi bài',0,XP['ex'])+row('Trọn điểm','Đúng hết ngay lần làm đầu tiên',0,XP['perfect'])+'</table><h2>Hôm nay</h2><table>'+''.join(row(d[1],d[2],0,d[4]) for d in DAY)+'</table><h2>Tuần này</h2><table>'+''.join(row(d[1],d[2],0,d[4]) for d in WEEK)+'</table></div><div><h2>Đường lên đỉnh</h2><table>'+''.join(row(c[2],f'Xong {c[0]} bài',0,c[1]) for c in CAMP)+'</table><h2>Chinh phục cả bộ</h2><table>'+row('Trọn một bộ','Làm hết các dạng của một bài đọc hoặc bài nghe, có 16 bộ',0,30)+row('Bộ kỹ năng nhỏ','Xong 12 bài Reading nhỏ hoặc 10 bài rèn tai',0,60)+'</table><h2>Huy hiệu kỹ năng</h2><table>'+''.join(row(s[1],s[2],0,s[4]) for s in SKILL)+'</table></div></div>')
    add('<h1>Đang có trên web và ý tưởng làm tiếp</h1>',new=True)
    add('<h2>Đang có trong mục Practice</h2><table class="hv"><tr><th>Reading</th><td>5 đề theo tuần 1 tới 5. Mỗi đề có: cụm trong bài và paraphrase (hai chiều), từ đồng nghĩa, từ trái nghĩa, bấm tìm câu trong bài, cùng nghĩa hay khác nghĩa, điền từ vào câu viết lại.</td></tr><tr><th>Listening</th><td>4 đề theo tuần 1 tới 4 với ba kiểu: nghe cụm, nghe câu, nghe và điền từ. Thêm 5 bài bản đồ, 40 câu trắc nghiệm có giải thích và nghe phản xạ ngẫu nhiên.</td></tr></table><p class="lead">100 bài mới không thay các bài trên. Nội dung bài đọc và bài nghe đều viết riêng cho lớp mình, không lấy từ sách.</p>')
    idea=lambda t,d:f'<div class="id"><span class="bx"></span><div><b>{h(t)}</b><p>{h(d)}</p></div></div>'
    add('<h2>Chưa làm, thầy thích cái nào thì đánh dấu</h2><div class="g2 ids">'+''.join(idea(*x) for x in [
     ('Tin ngắn mỗi ngày','Mỗi sáng một mẩu tin 100 từ và 3 câu hỏi, đọc 5 phút là xong.'),('Truyện chọn nhánh','Đọc một đoạn, chọn hướng đi. Chọn sai vì đọc sai là gặp kết cục khác.'),
     ('Đua tốc độ đọc','Đo số từ mỗi phút, sau đó 3 câu kiểm tra hiểu.'),('Một bài ba cấp độ','Cùng một tin viết ở A2, B1, B2, em nào cũng có phần đọc được.'),
     ('Tự ra đề cho bạn','Em viết 3 câu T/F/NG cho một đoạn, bạn khác vào làm.'),('Đấu PK Reading, Listening','Lấy câu trong 100 bài này cho hai em thi với nhau.'),
     ('Nghe rồi xếp phòng','Nghe tả một căn phòng, đặt đồ vào đúng chỗ trong lớp 3D.'),('Điện thoại ồn ào','Nghe Part 1 có tiếng quán cà phê, ga tàu phía sau.'),
     ('Podcast 3 phút','Mỗi tuần một tập ngắn, có lời thoại và 5 câu hỏi.'),('Lồng tiếng','Chọn một vai trong đoạn hội thoại, nói thay nhân vật đó.'),
     ('Thi thử nghe một lần','Ghép 4 Part thành đề 40 câu, băng chỉ chạy đúng một lần.'),('Truyện tranh không lời thoại','Đọc đoạn văn rồi xếp tranh theo đúng thứ tự.')])+'</div>')
def gloss(i,t): return f'<div class="gl"><b>{t}</b><ul>'+''.join(f'<li><em>{h(w)}</em> <i>{p}</i> {h(m)}</li>' for w,p,m in W[i])+'</ul></div>'
front()
# ---------- Reading ----------
sec('Reading','READING','R')
for p in P.values():
    x=f'<div class="ph R" id="{p["id"]}"><p>Bài đọc {p["id"][1:]} · {h(p["topic"])} {star(p["lv"])}</p><h2>{h(p["title"])}</h2><span>{h(p["vi"])}</span></div>'
    add(x,new=True,keep=True,title=h('Bài đọc '+p['id'][1:]+': '+p['title']).replace('"','&quot;'))
    for k,t in p['paras']: add(f'<div class="pp"><b>{k}</b><p>{h(t)}</p></div>')
    add(gloss(p['id'],'Từ nên nhớ'))
    first=True
    for e in E:
        if e['on']==p['id']: 
            i0=len(B); ex_blocks(e)
            if first: B[i0]=B[i0].replace('<div class="b "','<div data-soft="1" class="b "',1); first=False
add('<div class="ph R"><p>Rèn từng kỹ năng nhỏ</p><h2>Reading: 12 bài ngắn</h2><span>Không cần đọc bài dài, mỗi bài luyện đúng một việc</span></div>',new=True,keep=True,title='Kỹ năng nhỏ')
for e in E:
    if e['id'][0]=='R' and not e['on']: ex_blocks(e)
# ---------- Listening ----------
sec('Listening','LISTENING','L')
dur={}
for a in list(L)+['L%d'%i for i in range(41,51)]:
    f=f'/tmp/kho/au/{a}.json'
    if os.path.exists(f): dur[a]=json.load(open(f))['dur']
mm=lambda s:f'{int(s//60)} phút {int(s%60):02d} giây' if s>=60 else f'{int(round(s))} giây'
for a in L.values():
    d=f' · băng dài {mm(dur[a["id"]])}' if a['id'] in dur else ''
    add(f'<div class="ph L" id="{a["id"]}"><p>Bài nghe {a["id"][1:]} · Part {a["part"]} · {h(a["topic"])}{d} {star(a["lv"])}</p><h2>{h(a["title"])}</h2><span>{h(a["vi"])}</span></div>',new=True,keep=True,title=h('Bài nghe '+a['id'][1:]+': '+a['title']))
    add(gloss(a['id'],'Từ nên biết trước khi nghe'),keep=True)
    for e in E:
        if e['on']==a['id']: ex_blocks(e)
add('<div class="ph L"><p>Rèn tai</p><h2>Listening: 10 bài ngắn</h2><span>Lời đọc nằm ở phần lời thoại phía sau</span></div>',new=True,keep=True,title='Rèn tai')
for e in E:
    if e['id'][0]=='L' and not e['on']: ex_blocks(e)
# ---------- lời thoại ----------
sec('Lời thoại các bài nghe','LỜI THOẠI','G',2)
add('<h1 id="script">Lời thoại các bài nghe</h1>',new=True,full=1)
for a in L.values():
    add(f'<h4 class="sc-h" id="s{a["id"]}">Bài nghe {a["id"][1:]} · {h(a["title"])}</h4>',keep=True); one=len({x[1] for x in a['lines']})==1
    for w,n,t in a['lines']:
        S=[t] if len(t)<420 else re.findall(r'(?:[^.!?]+[.!?]+\s*){1,4}',t)
        for k,s in enumerate(S): add(f'<p class="sc">'+('' if one or k else f'<b>{h(n)}</b> ')+h(s.strip())+'</p>')
for e in E:
    if e['items'][0].get('au'):
        add(f'<h4 class="sc-h">{e["id"]} · {h(e["name"])}</h4>',keep=True)
        for n,i in enumerate(e['items'],1): add(f'<p class="sc sm"><i>{n}</i> '+' / '.join(h(re.sub(r"\[([^\]]+)\]\([^)]*\)",r"\1",s)) for _,s in i['au'])+'</p>')
# ---------- đáp án ----------
sec('Đáp án và giải thích','ĐÁP ÁN','G',2)
add('<h1 id="key">Đáp án và giải thích</h1><p class="lead">Bài chép chính tả: chữ in nghiêng là câu trong băng. Bài nhại theo băng không có đáp án.</p>',new=True,full=1)
FU={'T':'TRUE','F':'FALSE','Y':'YES','N':'NO','NG':'NOT GIVEN'}
def ans(e,i):
    a=i['a']; ty=e['type']
    if ty=='order': return ' '.join('ABCDE'[i['a'].index(k)] for k in range(5))
    if isinstance(a,list): return ', '.join('ABCDE'[k] for k in a)
    if ty in('tfng','ynng','tfpair'): return FU[a]
    if isinstance(a,int): return i['o'][a] if ty in('fact','who','teen','pair','ending') else 'ABCDE'[a]
    if ty in('info','map') or 'bank' in e: return a
    return a.split('|')[0]
for e in E:
    if e['type']=='shad': continue
    add(f'<h4 class="k-h {e["id"][0]}" id="k{e["id"]}"><a href="#{e["id"]}">{e["id"]}</a> {h(e["name"])}</h4>',keep=True)
    for n,i in enumerate(e['items'],1):
        if e['type']=='dict': add(f'<p class="kk"><i>{n}</i> <em>{h(i["a"])}</em></p>'); continue
        extra=f' <span class="cl">“{h(i["clip"])}”</span>' if e['type']=='para' else ''
        x=''
        if e['type']=='mcqx': x=''.join(f'<br><small><b>{"ABCD"[k]}</b> {h(t)}</small>' for k,t in enumerate(i['x']) if t)
        add(f'<p class="kk"><i>{n}</i> <b>{h(ans(e,i))}</b>{extra} {h(i["why"])}{x}</p>')
sec('Nguồn thông tin','NGUỒN','G')
add('<h1>Nguồn thông tin trong các bài</h1><p class="lead">Lời văn viết mới. Số liệu và sự kiện lấy từ các nguồn dưới đây, đã đối chiếu ngày 23/12/2026.</p>',new=True)
add('<table class="hv">'+''.join(f'<tr><th>{h(x["title"])}</th><td>{h("; ".join(x["src"]))}.</td></tr>' for x in list(P.values())+[a for a in L.values() if a['src']])+'</table><p class="lead">Sáu bài nghe còn lại và các bài kỹ năng nhỏ là tình huống tự đặt ra.</p>')
CSS=open('/tmp/kho/pdf.css').read(); JS=open('/tmp/kho/pdf.js').read()
def ff(fam,d,base,subs,ws):
    UR={'latin':'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2074,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD','vietnamese':'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB','latin-ext':'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF'}
    return ''.join(f"@font-face{{font-family:'{fam}';font-weight:{w};font-style:{s};src:url('file:///tmp/kho/f/{d}/package/files/{base}-{u}-{w}-{s}.woff2') format('woff2');unicode-range:{UR[u]}}}" for u in subs for w in ws for s in('normal','italic'))
F=ff('BV','fontsource-be-vietnam-pro-5.3.1','be-vietnam-pro',['latin-ext','vietnamese','latin'],[400,500,600,700,800])+ff('SS','fontsource-source-serif-4-5.3.2','source-serif-4',['latin-ext','vietnamese','latin'],[400,600,700])+ff('NS','fontsource-noto-sans-5.3.1','noto-sans',['latin-ext'],[400,600])
open('/tmp/kho/kho.html','w').write(f'<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>Đường lên đỉnh 100 bài: kho luyện Reading và Listening</title><style>{F}{CSS}</style></head><body><div id="flow">{"".join(B)}</div><div id="out"></div><script>{JS}</script></body></html>')
print('blocks',len(B),'thời lượng băng',{k:round(v) for k,v in dur.items()})
