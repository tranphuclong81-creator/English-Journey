#!/usr/bin/env python3
"""Bản in của Reading một tuần: python3 src/reading/in_pdf.py 6 <thư mục ra>. Mỗi passage một tờ A4 in hai mặt, chữ đen trắng. Đáp án ra tệp riêng."""
import sys, os, re, types, importlib.util
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H); sys.dont_write_bytecode = True
import khung as K
N, OUT = int(sys.argv[1]), sys.argv[2]; os.makedirs(OUT, exist_ok=True); DA = {}
g = K.ngoac
def tua(q, *d):
    d = [x for x in d if not re.match(r'Write (your answers|the correct)', x)]
    return '<div class="t"><h3>Questions %s</h3><p>%s</p></div>' % (q, '<br>'.join(d).replace('In boxes 36–40 on your answer sheet, write', 'Write:'))
def o(n, a): DA[n] = a; return '<span class="o"><b>%d</b><i></i></span>' % n
def noi(n, a, t, dai=1): DA[n] = a; return '<div class="q"><b>%d</b><i></i><span>%s</span></div>' % (n, g(t))
def mcq(n, a, q, opts, vals='ABCD'): DA[n] = a; return '<div class="m"><div class="mq"><b>%d</b><span>%s</span></div>%s</div>' % (n, g(q), ''.join('<div class="op"><b>%s</b><span>%s</span></div>' % (v, g(x)) for v, x in zip(vals, opts)))
def bang(t, L): return '<div class="b"><h4>%s</h4>%s</div>' % (t, ''.join('<div><b>%s</b><span>%s</span></div>' % (a, g(x)) for a, x in L))
def tom(t, L, d): return '<div class="s"><h4>%s</h4>%s</div>' % (t, ''.join('<p>%s</p>' % re.sub(r'\{(\d+)\}', lambda m: d[int(m[1])], g(x)) for x in L))
key = lambda a, b: '<div class="k"><b>%s</b> if the statement agrees with the writer<br><b>%s</b> if it contradicts the writer<br><b>NOT GIVEN</b> if it is impossible to say</div>' % (a, b)
M = types.ModuleType('khung'); M.__dict__.update(tua=tua, o_dien=o, o_chu=lambda n, a, dai=1: o(n, a), noi=noi, mcq=mcq, ba=lambda n, a, q, v=0: noi(n, a, q), tf=lambda n, a, q: noi(n, a, q), bang=bang, tom_tat=tom, YNN=key('YES', 'NO'), TFN=key('TRUE', 'FALSE')); sys.modules['khung'] = M
sp = importlib.util.spec_from_file_location('de', os.path.join(H, 'tuan-%d' % N, 'de.py')); de = importlib.util.module_from_spec(sp); sp.loader.exec_module(de)
def bai(i, q, r):
    L = [l.strip() for l in open(os.path.join(H, 'tuan-%d' % N, 'p%d.txt' % i), encoding='utf-8') if l.strip()]; h = '<h2>%s</h2>' % g(L[0].title() if L[0].isupper() else L[0]); d = ''; chu = ''
    for t in L[1:]:
        if t.startswith('> '): d = '<p class="dan">%s</p>' % g(t[2:])
        elif re.fullmatch('[A-Z]', t): chu = t
        else: h += '<p class="d">%s%s</p>' % ('<b>%s</b>' % chu if chu else '', g(t)); chu = ''
    h = h.replace('</h2>', '</h2>' + d, 1)
    return '<section id="p%d"><header><span><b>Reading Passage %d</b> Questions %s</span><span>Week %d, %s</span><span>Name ______________________ Score ____ / %d</span></header><div class="c">%s</div><div class="c hoi">%s</div></section>' % (i, i, r, N, de.TEN, 14 if i == 3 else 13, h, ''.join(q))
CSS = '''@page{size:A4;margin:11mm 12mm 10mm}*{box-sizing:border-box}body{margin:0;font-family:"Liberation Serif","Times New Roman",serif;font-size:var(--f,10.5pt);line-height:1.27;color:#000}
section{break-after:page}section:last-child{break-after:auto}header{display:flex;justify-content:space-between;font:8.5pt "Liberation Sans",Arial;border-bottom:1.2pt solid #000;padding-bottom:4pt;margin-bottom:7pt}
.c{columns:2;column-gap:8mm;column-fill:auto;column-rule:.4pt solid #bbb;height:auto}h2{font:bold 14.5pt/1.15 "Liberation Sans",Arial;margin:0 0 4pt}.dan{font-style:italic;margin:0 0 6pt}
p.d{margin:0 0 5pt;text-align:justify;hyphens:auto;orphans:2;widows:2}p.d>b{font:bold 1.05em "Liberation Sans",Arial;margin-right:5pt}
.hoi{break-before:page;font-family:"Liberation Sans",Arial;font-size:10.5pt;line-height:1.34}.hoi>.t:first-child{margin-top:0}.t{break-inside:avoid;break-after:avoid;margin:9pt 0 5pt}.t h3{font-size:11.5pt;margin:0 0 2pt;border-top:.8pt solid #000;padding-top:4pt}.t p{margin:0}
.q{display:flex;gap:4pt;margin:0 0 4.5pt;break-inside:avoid}.q>b,.mq>b{flex:0 0 15pt}.q>i{flex:0 0 30pt;border-bottom:.6pt solid #000;height:1.15em;margin-right:3pt}.q>span,.mq>span,.op>span,.b span{flex:1}
.m{break-inside:avoid;margin:0 0 6pt}.mq,.op{display:flex}.mq{font-weight:bold;margin-bottom:1.5pt}.op{padding-left:15pt;margin-bottom:1pt}.op>b{flex:0 0 14pt}
.b,.s{break-inside:avoid;border:.6pt solid #000;padding:5pt 7pt;margin:0 0 6pt}.b h4,.s h4{margin:0 0 3pt;text-align:center;font-size:1em}.b>div{display:flex}.b>div>b{flex:0 0 22pt}.s p{margin:0;line-height:1.62}
.o{white-space:nowrap}.o>i{display:inline-block;width:62pt;border-bottom:.6pt solid #000;margin-left:3pt}.k{margin:0 0 6pt}'''
BAI = [bai(i, q, r) for i, q, r in ((1, de.Q1, '1–13'), (2, de.Q2, '14–26'), (3, de.Q3, '27–40'))]
trang = lambda than, co: '<!doctype html><html lang="en"><meta charset="utf-8"><title>Week %d Reading</title><style>%s%s</style>%s' % (N, CSS, co, than)
assert sorted(DA) == list(range(1, 41))
dap = '<!doctype html><meta charset="utf-8"><title>Week %d Reading Answers</title><style>@page{size:A4;margin:16mm}body{font:12pt "Liberation Sans",Arial;margin:0}h1{font-size:15pt;margin:0 0 10pt}.g{display:flex;gap:10mm}.g>div{flex:1}h2{font-size:12pt;border-bottom:1.2pt solid #000;padding-bottom:3pt}.g p{margin:0;padding:3.5pt 0;border-bottom:.4pt solid #bbb}.g b{display:inline-block;width:26pt}</style><h1>Week %d, %s: Answer key</h1><div class="g">%s</div>' % (N, N, de.TEN, ''.join('<div><h2>Passage %d</h2>%s</div>' % (i, ''.join('<p><b>%d</b>%s</p>' % (n, DA[n].replace('|', ' / ')) for n in range(a, b))) for i, a, b in ((1, 1, 14), (2, 14, 27), (3, 27, 41))))
from playwright.sync_api import sync_playwright
import io
from pypdf import PdfReader
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page()
    def pdf(h, **k): pg.set_content(h); return pg.pdf(prefer_css_page_size=True, print_background=True, **k)
    def vua(h): return len(PdfReader(io.BytesIO(pdf(h))).pages) == 1
    co = ''
    for i, x in enumerate(BAI):  # cỡ chữ lớn nhất mà bài đọc vừa một mặt, câu hỏi vừa một mặt
        a, c = x.split('<div class="c hoi">'); c = '<section id="p%d"><div class="c hoi" style="break-before:auto">' % (i + 1) + c
        for ten, than, lon in (('', a + '</section>', 11.6), (' .hoi', c, 11.2)):
            f = lon
            while not vua(trang(than, '#p%d%s{font-size:%.1fpt}' % (i + 1, ten, f))): f -= .1; assert f > 9.9, 'chữ nhỏ quá, phải thêm trang'
            co += '#p%d%s{font-size:%.1fpt}' % (i + 1, ten, f); print('bài', i + 1, 'câu hỏi' if ten else 'bài đọc', '%.1f pt' % f)
    pdf(trang(''.join(BAI), co), path=os.path.join(OUT, 'Week %d Reading.pdf' % N)); pdf(dap, path=os.path.join(OUT, 'Week %d Reading Answer key.pdf' % N))
    b.close()
