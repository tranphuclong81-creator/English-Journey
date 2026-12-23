import json,html,random,base64,re,os
from playwright.sync_api import sync_playwright
s=open('/home/claude/english-journey/js/pk-data.js',encoding='utf8').read(); Q=json.loads(s[s.index('{'):s.rindex('}')+1])['q']; P=json.load(open('/tmp/pk/qpdf/q.json')); by={}
for q in Q: by.setdefault(q['k'],[]).append(q)
D=open('/tmp/pk/src/duel.js',encoding='utf8').read(); LIM={k:int(v) for k,v in re.findall(r'(\w+):(\d+)',D[D.index('LIM={')+5:D.index('},PLQ')])}
SAY={q['id']:q.get('say') for q in json.load(open('/tmp/pk/bank2.json',encoding='utf8'))}
X=[('Từ vựng',[('syx','Từ đồng nghĩa trong câu'),('cox','Collocation'),('idx','Phrasal verb và cụm cố định')]),
('Ngữ pháp',[('gpx','Cấu trúc khó'),('erx','Tìm chỗ sai trong câu'),('fox','Dạng đúng của từ')]),
('Đọc',[('tfx','True, False, Not Given'),('hdx','Chọn heading cho đoạn văn'),('pax','Câu nào cùng nghĩa')]),('Viết',[('wrx','Câu viết học thuật'),('chx','Đọc biểu đồ kiểu Task 1')]),('Nghe',[('lsx','Nghe có thông tin đánh lừa')]),
('Tự gõ đáp án',[('tyg','Gõ từ còn thiếu'),('tyw','Đọc nghĩa rồi gõ từ'),('tyl','Nghe rồi gõ từ'),('tyf','Gõ dạng đúng của từ')])]
Y=[('Câu có hình',[('pic','Nhìn hình gọi tên'),('use','Đồ vật dùng để làm gì'),('where','Con vật đang ở đâu'),('taste','Món này vị gì'),('qty','Từ chỉ số lượng'),('clock','Đọc giờ'),('map','Xem bản đồ'),('chart','Đọc biểu đồ')]),
('Câu nghe',[('hear','Nghe ra từ nào'),('listen','Nghe một câu ngắn')]),
('Từ vựng',[('mean','Từ này nghĩa là gì'),('word','Nghĩa này là từ nào'),('gap','Điền từ vào câu'),('syn','Từ đồng nghĩa'),('ant','Từ trái nghĩa'),('col','Từ đi với nhau'),('phr','Phrasal verb'),('odd','Từ nào khác loại'),('spell','Viết đúng chính tả')]),
('Ngữ pháp',[('form','Dạng đúng của từ'),('prep','Giới từ'),('err','Tìm chỗ sai'),('link','Từ nối')]),
('Nói và phát âm',[('resp','Đáp lại cho tự nhiên'),('speak','Trả lời câu hỏi Speaking'),('stress','Trọng âm')]),
('Đọc và viết',[('read','Đọc đoạn ngắn'),('para','Câu nào cùng nghĩa'),('write','Câu kiểu Writing')])]
ALT={'syn':'syn2','col':'col2'}; pool=lambda k:by[k]+by.get(ALT.get(k,''),[]); n=lambda k:len(pool(k)); nX=sum(n(k) for _,L in X for k,_ in L); nY=sum(n(k) for _,L in Y for k,_ in L); kX=sum(len(L) for _,L in X); kY=sum(len(L) for _,L in Y); assert nX+nY==len(Q)==2056,(nX,nY,len(Q)); print(nX,kX,nY,kY)
E=html.escape; st=lambda t:re.sub(r'\*\*','',t); vn=lambda v:f'{v:,}'.replace(',','.')
def ex(k):
    p=P[k]; R=random.Random(k); L=[q for q in pool(k) if q['id']!=p['id'] and q['o'][0]!=p['o'][0]]
    if k=='pic': W=['banana','kettle','umbrella','pizza','pillow','rabbit','carrot']; h=[q['o'][0] for q in L]; return 'Các hình khác: '+', '.join([w for w in W if w in h][:3]+R.sample([x for x in h if x not in W],4))+'…'
    if k in('where','map','clock','taste'): return 'Câu khác: '+'; '.join(dict.fromkeys(q['o'][0].rstrip('.') for q in R.sample(L,3)))+'…'
    if k=='hear': return 'Các cặp khác: '+', '.join(f"{q['o'][0]} / {q['o'][1]}" for q in R.sample(L,4))+'…'
    if k in('tyw','tyl'): return 'Từ khác: '+', '.join(q['o'][0] for q in R.sample(L,6))+'…'
    if k=='lsx': a=R.sample(L,1)[0]; return f"Câu khác: “{a['vi']}” Hỏi: {st(a['main'])} → {a['o'][0]}"
    if k=='tfx': a=min(R.sample(L,8),key=lambda q:len(q['main'])); return f"Câu khác: {st(a['main'])} Nhận định: {st(a['sub'])} → {a['o'][0]}"
    if k=='hdx': a=min(R.sample(L,6),key=lambda q:len(q['main'])); return f"Câu khác: {st(a['main'])} → {a['o'][0]}"
    if k=='chx': return 'Câu khác: '+'; '.join(q['o'][0].rstrip('.') for q in R.sample(L,2))+'…'
    if k=='erx': a=R.sample(L,2); return 'Câu khác: '+'; '.join(f"{st(q['main']).rstrip('.')} (sai ở “{q['o'][0]}”)" for q in a)
    C=[(st(q['main'])+(' ('+st(q['sub'])+')' if k in('form','fox','tyf') else ''),q['o'][0]) for q in L]; C=[c for c in C if len(c[0]+c[1])<(62 if k not in('read','para','write','speak','syx','cox','gpx','idx','pax','wrx','tyg','fox','tyf') else 100)] or C; a=R.sample(C,min(2,len(C)))
    if k=='use': return 'Câu khác: '+'; '.join(f"{q['vi'].split(':')[0]} → {q['o'][0]}" for q in R.sample(L,3))
    if k in('odd',): return 'Câu khác: '+'; '.join(' / '.join(q['o']) for q in R.sample(L,2))
    if k=='spell': return 'Từ khác: '+', '.join(q['o'][0] for q in R.sample(L,5))+'…'
    if k in('chart',): return 'Câu khác: '+'; '.join(q['o'][0].rstrip('.') for q in R.sample(L,3))+'…'
    if k in('read','para','speak','write','pax','wrx'): return 'Câu khác: '+a[0][0]+' → '+a[0][1]
    return 'Câu khác: '+'; '.join(f'{m.rstrip(".")} → {x}' for m,x in a)
def card(k,nm,gr):
    q=P[k]; o=q['o'][:]; r=random.Random(k+'7'); im=base64.b64encode(open(f'/tmp/pk/qpdf/{k}.jpg','rb').read()).decode(); ty=q.get('ty')
    if q.get('fix'): o=['True','False','Not given']
    else: r.shuffle(o)
    sy=SAY.get(q['id']) or (f"“{q['o'][0]}”" if k in('hear','tyl') else f"“{q['vi']}”" if k=='lsx' else None)
    if k=='listen' and not SAY.get(q['id']): sy=None
    if ty: w=q['o'][0]; op="<div class='ty'>"+''.join(f"<b class='{'g' if i==0 and q.get('fl') else ''}'>{E(c)}</b>" for i,c in enumerate(w))+"</div>"
    else: op=f"<ul class='{'long' if max(map(len,o))>30 else ''}'>"+''.join(f"<li class='{'ok' if x==q['o'][0] else ''}'><i>{'ABCD'[i]}</i><span>{E(x)}</span></li>" for i,x in enumerate(o))+"</ul>"
    au=f"<p class='au'>Loa đọc: {E(sy)}</p>" if sy else ''
    return f"<article><h3>{E(nm)}</h3><p class='mt'><b>{E(gr.split(',')[0])}</b>{n(k)} câu · {LIM[k]} giây</p><img src='data:image/jpeg;base64,{im}'>{op}{au}<p>{E(ex(k))}</p></article>"
def sec(G):
    C=[card(k,m,t) for t,L in G for k,m in L]; return ''.join("<div class='g'>"+''.join(C[i:i+2])+'</div>' for i in range(0,len(C),2))
F='/tmp/film/fnt/package/files/baloo-2-'
if not os.path.exists(F+'latin-600-normal.woff2'): F='/tmp/film/site/f/baloo-2-'
ff=''.join(f"@font-face{{font-family:B;font-weight:{w};src:url(data:font/woff2;base64,{base64.b64encode(open(F+f'{sub}-{w}-normal.woff2','rb').read()).decode()});{u}}}" for w in (600,800) for sub,u in (('latin',''),('vietnamese','unicode-range:U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB')))
H=f"""<!doctype html><meta charset=utf-8><title>PK: các dạng câu hỏi</title><style>{ff}
@page{{size:A4;margin:13mm 12mm 13mm}}*{{box-sizing:border-box}}body{{margin:0;font:600 10.5pt/1.38 B,sans-serif;color:#241d3a}}
h1{{font-size:27pt;line-height:1.05;font-weight:800;margin:0 0 2mm;color:#2a2262}}.lead{{font-size:12pt;margin:0 0 2mm;max-width:182mm}}.lead b{{font-weight:800;color:#2a2262}}.part{{font-size:20pt;font-weight:800;color:#2a2262;margin:4mm 0 .5mm;line-height:1.15;break-after:avoid}}.part.p2{{break-before:page;margin-top:0;padding-top:3mm}}
section{{margin:0 0 1mm}}h2{{font-size:15.5pt;line-height:1.35;font-weight:800;color:#2a2262;margin:0 0 1.2mm;padding-top:2mm;display:flex;align-items:baseline;gap:4mm;break-after:avoid;border-bottom:.6mm solid #e2ae33;padding-bottom:.6mm}}h2 span{{font-size:10.5pt;font-weight:600;color:#6a6285}}
.g{{display:grid;grid-template-columns:1fr 1fr;gap:0 6mm;break-inside:avoid;margin:0 0 2.2mm}}article{{break-inside:avoid;padding-top:1.4mm}}h3{{font-size:12pt;font-weight:800;margin:0;line-height:1.3}}article p.mt{{margin:0 0 1mm;font-size:9.6pt;color:#6a6285;display:flex;gap:2mm;align-items:baseline}}.mt b{{font-weight:800;color:#a06a00}}
img{{display:block;width:94%;margin:0 auto;border-radius:2.6mm;border:.7mm solid #c9962e}}ul{{list-style:none;margin:1.6mm 0 0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:1.1mm 1.6mm}}ul.long{{grid-template-columns:1fr}}li{{display:flex;gap:1.6mm;align-items:center;border:.35mm solid #d5cfe6;border-radius:1.8mm;padding:.7mm 1.6mm;font-size:9.8pt;line-height:1.22}}li i{{font-style:normal;font-weight:800;color:#6a5bb8}}li.ok{{background:#1f9a5c;border-color:#1f9a5c;color:#fff;font-weight:800}}li.ok i{{color:#d6f7e4}}
.ty{{display:flex;gap:1mm;justify-content:center;margin:2mm 0 .5mm}}.ty b{{width:6.4mm;height:8mm;border-radius:1.5mm;background:#1f9a5c;color:#fff;display:grid;place-items:center;font-size:12.5pt;font-weight:800;line-height:1}}.ty .g{{background:#e2ae33;color:#241d3a;display:grid}}
article p{{margin:1.5mm 0 0;font-size:9.6pt;line-height:1.33;color:#4d4568}}article .au{{color:#2a5fae;font-weight:800}}
</style><h1>Các dạng câu hỏi trong PK</h1><p class=lead>Hiện có <b>{vn(len(Q))}</b> câu. Khu IELTS dùng bộ câu khó mới ở phần 1. Các câu cũ, dễ hơn, giờ nằm ở phần 2, chủ yếu cho trận Communication và trận Lớp 9. Hình là câu thật trên bảng võ đài, ô xanh là đáp án đúng, số giây là thời gian trả lời.</p>
<p class=part>Phần 1. Trận IELTS: {kX} dạng khó, {vn(nX)} câu</p><p class=lead>Một trận 10 câu gồm: từ đồng nghĩa, collocation hoặc phrasal verb, ngữ pháp, đọc hiểu, viết lại hoặc câu học thuật, biểu đồ, nghe, dạng của từ, và <b>2 câu tự gõ</b>. Câu tự gõ không có gì để đoán: em gõ từng chữ, sai thì gõ lại được tới khi hết giờ. Ô vàng là chữ cái cho sẵn.</p>{sec(X)}
<p class='part p2'>Phần 2. Câu cũ: {kY} dạng, {vn(nY)} câu</p><p class=lead>Trận Communication (A2) lấy nhiều câu có hình, câu nghe và câu đáp lại. Trận Lớp 9 lấy trọng âm, trái nghĩa, dạng của từ, giới từ, tìm lỗi sai và câu cùng nghĩa, giống đề thi vào 10. Trận IELTS thỉnh thoảng cũng lấy vài câu điền từ ở phần này.</p>{sec(Y)}"""
open('/tmp/pk/qpdf/q.html','w',encoding='utf8').write(H)
with sync_playwright() as p:
    br=p.chromium.launch(); pg=br.new_page(); pg.set_content(H); pg.wait_for_timeout(600); pg.evaluate("()=>document.fonts.ready"); os.makedirs('/home/claude/out',exist_ok=True); pg.pdf(path='/home/claude/out/PK Các dạng câu hỏi.pdf',prefer_css_page_size=True,print_background=True); br.close()
