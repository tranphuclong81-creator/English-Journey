import json,html,random,base64,re,os
from playwright.sync_api import sync_playwright
s=open('/tmp/pk/site/js/pk-data.js',encoding='utf8').read(); Q=json.loads(s[s.index('{'):s.rindex('}')+1])['q']; P=json.load(open('/tmp/pk/qpdf/q.json')); by={}
for q in Q: by.setdefault(q['k'],[]).append(q)
SAY={q['id']:q.get('say') for q in json.load(open('/tmp/pk/bank2.json',encoding='utf8'))}
LIM=dict(mean=11,word=12,gap=14,syn=11,col=12,read=25,listen=12,write=17,speak=16,ant=10,spell=12,form=15,odd=13,err=18,prep=12,phr=16,resp=15,para=20,link=15,stress=13,pic=9,use=12,qty=11,taste=10,where=12,chart=17,map=16,clock=13,hear=10)
G=[('Câu có hình',[('pic','Nhìn hình gọi tên'),('use','Đồ vật dùng để làm gì'),('where','Con vật đang ở đâu'),('taste','Món này vị gì'),('qty','Từ chỉ số lượng'),('clock','Đọc giờ'),('map','Xem bản đồ'),('chart','Đọc biểu đồ')]),
('Câu nghe',[('hear','Nghe ra từ nào'),('listen','Nghe một câu ngắn')]),
('Từ vựng',[('mean','Từ này nghĩa là gì'),('word','Nghĩa này là từ nào'),('gap','Điền từ vào câu'),('syn','Từ đồng nghĩa'),('ant','Từ trái nghĩa'),('col','Từ đi với nhau'),('phr','Phrasal verb'),('odd','Từ nào khác loại'),('spell','Viết đúng chính tả')]),
('Ngữ pháp',[('form','Dạng đúng của từ'),('prep','Giới từ'),('err','Tìm chỗ sai'),('link','Từ nối')]),
('Nói và phát âm',[('resp','Đáp lại cho tự nhiên'),('speak','Trả lời câu hỏi Speaking'),('stress','Trọng âm')]),
('Đọc và viết',[('read','True, False, Not Given'),('para','Câu nào cùng nghĩa'),('write','Câu kiểu Writing')])]
ALT={'syn':'syn2','col':'col2'}; pool=lambda k:by[k]+by.get(ALT.get(k,''),[]); n=lambda k:len(pool(k)); tot=sum(n(k) for _,L in G for k,_ in L); assert tot==len(Q)==1402,(tot,len(Q)); nk=sum(len(L) for _,L in G); print(nk,'dạng')
E=html.escape; st=lambda t:re.sub(r'\*\*','',t)
def ex(k):
    p=P[k]; R=random.Random(k); L=[q for q in pool(k) if q is not p and q['o'][0]!=p['o'][0]]
    if k=='pic': W=['banana','kettle','umbrella','pizza','pillow','rabbit','carrot']; h=[q['o'][0] for q in L]; return 'Các hình khác: '+', '.join([w for w in W if w in h][:3]+R.sample([x for x in h if x not in W],4))+'…'
    if k in('where','map','clock','taste'): return 'Câu khác: '+'; '.join(dict.fromkeys(q['o'][0].rstrip('.') for q in R.sample(L,3)))+'…'
    if k=='hear': return 'Các cặp khác: '+', '.join(f"{q['o'][0]} / {q['o'][1]}" for q in R.sample(L,4))+'…'
    C=[(st(q['main'])+(' ('+st(q['sub'])+')' if k=='form' else ''),q['o'][0]) for q in L]; C=[c for c in C if len(c[0]+c[1])<(62 if k not in('read','para','write','speak') else 96)] or C; a=R.sample(C,min(2,len(C)))
    if k=='use': return 'Câu khác: '+'; '.join(f"{q['vi'].split(':')[0]} → {q['o'][0]}" for q in R.sample(L,3))
    if k in('odd',): return 'Câu khác: '+'; '.join(' / '.join(q['o']) for q in R.sample(L,2))
    if k=='spell': return 'Từ khác: '+', '.join(q['o'][0] for q in R.sample(L,5))+'…'
    if k in('chart',): return 'Câu khác: '+'; '.join(q['o'][0].rstrip('.') for q in R.sample(L,3))+'…'
    if k in('read','para','speak','write'): return 'Câu khác: '+a[0][0]+' → '+a[0][1]
    return 'Câu khác: '+'; '.join(f'{m.rstrip(".")} → {x}' for m,x in a)
def card(k,nm):
    q=P[k]; o=q['o'][:]; r=random.Random(k+'7')
    if q.get('fix'): o=['True','False','Not given']
    else: r.shuffle(o)
    im=base64.b64encode(open(f'/tmp/pk/qpdf/{k}.jpg','rb').read()).decode(); sy=SAY.get(q['id']) or (f"“{q['o'][0]}”" if k=='hear' else None)
    if k=='listen' and not SAY.get(q['id']): sy=None
    op=''.join(f"<li class='{'ok' if x==q['o'][0] else ''}'><i>{'ABCD'[i]}</i><span>{E(x)}</span></li>" for i,x in enumerate(o))
    au=f"<p class='au'>Loa đọc: {E(sy)}</p>" if sy else ''
    return f"<article><h3>{E(nm)}<small>{n(k)} câu · {LIM[k]} giây</small></h3><img src='data:image/jpeg;base64,{im}'><ul class='{'long' if max(map(len,o))>30 else ''}'>{op}</ul>{au}<p>{E(ex(k))}</p></article>"
b=''.join(f"<section><h2>{E(t)}<span>{len(L)} dạng · {sum(n(k) for k,_ in L)} câu</span></h2><div class='g'>{''.join(card(k,m) for k,m in L)}</div></section>" for t,L in G)
F='/tmp/film/fnt/package/files/baloo-2-'
if not os.path.exists(F+'latin-600-normal.woff2'): F='/tmp/film/site/f/baloo-2-'
ff=''.join(f"@font-face{{font-family:B;font-weight:{w};src:url(data:font/woff2;base64,{base64.b64encode(open(F+f'{sub}-{w}-normal.woff2','rb').read()).decode()});{u}}}" for w in (600,800) for sub,u in (('latin',''),('vietnamese','unicode-range:U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB')))
H=f"""<!doctype html><meta charset=utf-8><title>PK: các dạng câu hỏi</title><style>{ff}
@page{{size:A4;margin:13mm 12mm 13mm}}*{{box-sizing:border-box}}body{{margin:0;font:600 10.5pt/1.38 B,sans-serif;color:#241d3a}}
h1{{font-size:27pt;line-height:1.05;font-weight:800;margin:0 0 2mm;color:#2a2262}}.lead{{font-size:12pt;margin:0 0 2mm;max-width:180mm}}.lead b{{font-weight:800;color:#2a2262}}
section{{margin:0 0 1mm}}h2{{font-size:15.5pt;line-height:1.35;font-weight:800;color:#2a2262;margin:0 0 1.2mm;padding-top:2mm;display:flex;align-items:baseline;gap:4mm;break-after:avoid;border-bottom:.6mm solid #e2ae33;padding-bottom:.6mm}}h2 span{{font-size:10.5pt;font-weight:600;color:#6a6285}}
.g{{display:grid;grid-template-columns:1fr 1fr;gap:2mm 6mm}}article{{break-inside:avoid;padding-top:1.4mm}}h3{{font-size:12pt;font-weight:800;margin:0 0 1mm;display:flex;justify-content:space-between;align-items:baseline;gap:3mm;line-height:1.38}}h3 small{{font-size:9.5pt;font-weight:600;color:#6a6285;white-space:nowrap}}
img{{display:block;width:100%;border-radius:2.6mm;border:.7mm solid #c9962e}}ul{{list-style:none;margin:1.6mm 0 0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:1.1mm 1.6mm}}ul.long{{grid-template-columns:1fr}}li{{display:flex;gap:1.6mm;align-items:center;border:.35mm solid #d5cfe6;border-radius:1.8mm;padding:.7mm 1.6mm;font-size:9.8pt;line-height:1.22}}li i{{font-style:normal;font-weight:800;color:#6a5bb8}}li.ok{{background:#1f9a5c;border-color:#1f9a5c;color:#fff;font-weight:800}}li.ok i{{color:#d6f7e4}}
article p{{margin:1.5mm 0 0;font-size:9.6pt;line-height:1.33;color:#4d4568}}article .au{{color:#2a5fae;font-weight:800}}
</style><h1>Các dạng câu hỏi trong PK</h1><p class=lead>Hiện có <b>{tot:,}</b> câu thuộc <b>{nk}</b> dạng. Mỗi trận 10 câu trộn nhiều dạng, trận nào cũng có câu có hình và câu nghe. Hình bên dưới là câu thật trên bảng võ đài, ô xanh là đáp án đúng. Số giây là thời gian các em được trả lời.</p>{b}""".replace(f'{tot:,}',f'{tot:,}'.replace(',','.'))
open('/tmp/pk/qpdf/q.html','w',encoding='utf8').write(H)
with sync_playwright() as p:
    br=p.chromium.launch(); pg=br.new_page(); pg.set_content(H); pg.wait_for_timeout(600); pg.evaluate("()=>document.fonts.ready"); os.makedirs('/home/claude/out',exist_ok=True); pg.pdf(path='/home/claude/out/PK Các dạng câu hỏi.pdf',prefer_css_page_size=True,print_background=True); br.close()
