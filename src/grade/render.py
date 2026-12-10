#!/usr/bin/env python3
"""Dựng PDF "Chấm bài Writing" theo khung PDF chữa mẫu của thầy. Dùng: python3 render.py data/xxx.json  -> out/xxx.pdf"""
import json, sys, re, html, os
from playwright.sync_api import sync_playwright

D = {  # trích ngắn từ band descriptors công khai (bản 05/2023), như trong PDF mẫu của thầy
 ('TA',5): "Band 5: generally addresses the task; the format may be inappropriate in places; recounts detail mechanically with no clear overview; there may be no data to support the description.",
 ('TA',6): "Band 6: addresses the requirements of the task; presents an overview with information appropriately selected; presents and adequately highlights key features but details may be irrelevant, inappropriate or inaccurate.",
 ('TA',7): "Band 7: covers the requirements of the task; presents a clear overview of main trends, differences or stages; clearly presents and highlights key features but could be more fully extended.",
 ('TR',5): "Band 5: addresses the task only partially; expresses a position but the development is not always clear; presents some main ideas but these are limited and not sufficiently developed.",
 ('TR',5): "The main parts of the prompt are incompletely addressed. … Some main ideas are put forward, but they are limited and are not sufficiently developed and/or there may be irrelevant detail.",
 ('LR',5): "Simple vocabulary may be used accurately but the range does not permit much variation in expression. … a lack of flexibility is apparent in frequent simplifications and/or repetitions. Errors in spelling and/or word formation may be noticeable and may cause some difficulty for the reader.",
 ('GRA',5): "The range of structures is limited and rather repetitive. Although complex sentences are attempted, they tend to be faulty, and the greatest accuracy is achieved on simple sentences. Grammatical errors may be frequent and cause some difficulty for the reader.",
 ('TR',6): "Band 6: addresses all parts of the task although some parts may be more fully covered than others; presents a relevant position although conclusions may become unclear or repetitive; presents relevant main ideas but some may be inadequately developed or unclear.",
 ('TR',7): "Band 7: addresses all parts of the task; presents a clear position throughout; presents, extends and supports main ideas, but there may be a tendency to over-generalise.",
 ('CC',5): "Band 5: presents information with some organisation but there may be a lack of overall progression; makes inadequate, inaccurate or over-use of cohesive devices.",
 ('CC',6): "Band 6: arranges information and ideas coherently and there is a clear overall progression; uses cohesive devices effectively, but cohesion within and/or between sentences may be faulty or mechanical.",
 ('CC',7): "Band 7: logically organises information and ideas; there is clear progression throughout; uses a range of cohesive devices appropriately although there may be some under-/over-use.",
 ('LR',5): "Band 5: uses a limited range of vocabulary, but this is minimally adequate for the task; may make noticeable errors in spelling and/or word formation that may cause some difficulty for the reader.",
 ('LR',6): "Band 6: uses an adequate range of vocabulary for the task; attempts to use less common vocabulary but with some inaccuracy; makes some errors in spelling and/or word formation, but they do not impede communication.",
 ('LR',7): "Band 7: uses a sufficient range of vocabulary to allow some flexibility and precision; uses less common lexical items with some awareness of style and collocation; may produce occasional errors in word choice, spelling and/or word formation.",
 ('GRA',5): "Band 5: uses only a limited range of structures; attempts complex sentences but these tend to be less accurate than simple sentences; may make frequent grammatical errors; errors can cause some difficulty for the reader.",
 ('GRA',6): "Band 6: uses a mix of simple and complex sentence forms; makes some errors in grammar and punctuation but they rarely reduce communication.",
 ('GRA',7): "Band 7: uses a variety of complex structures; produces frequent error-free sentences; has good control of grammar and punctuation but may make a few errors.",
}
DV = {
 ('LR',8): "A wide resource is fluently and flexibly used to convey precise meanings. There is skilful use of uncommon and/or idiomatic items when appropriate, despite occasional inaccuracies in word choice and collocation. Occasional errors in spelling and/or word formation may occur, but have minimal impact on communication.",
 ('GRA',8): "A wide range of structures is flexibly and accurately used. The majority of sentences are error-free, and punctuation is well managed. Occasional, non-systematic errors and inappropriacies occur, but have minimal impact on communication.",
 ('TR',5): "The main parts of the prompt are incompletely addressed. … Some main ideas are put forward, but they are limited and are not sufficiently developed and/or there may be irrelevant detail.",
 ('LR',5): "Simple vocabulary may be used accurately but the range does not permit much variation in expression. … a lack of flexibility is apparent in frequent simplifications and/or repetitions. Errors in spelling and/or word formation may be noticeable and may cause some difficulty for the reader.",
 ('GRA',5): "The range of structures is limited and rather repetitive. Although complex sentences are attempted, they tend to be faulty, and the greatest accuracy is achieved on simple sentences. Grammatical errors may be frequent and cause some difficulty for the reader.",
 ('TR',6): "The main parts of the prompt are addressed (though some may be more fully covered than others). … Main ideas are relevant, but some may be insufficiently developed or may lack clarity …",
 ('TR',7): "The main parts of the prompt are appropriately addressed. A clear and developed position is presented. Main ideas are extended and supported but there may be a tendency to over-generalise …",
 ('TR',8): "The prompt is appropriately and sufficiently addressed. A clear and well-developed position is presented in response to the question/s. Ideas are relevant, well extended and supported.",
 ('CC',6): "Information and ideas are generally arranged coherently and there is a clear overall progression. Cohesive devices are used to some good effect but cohesion … may be faulty or mechanical due to misuse, overuse or omission.",
 ('CC',7): "Information and ideas are logically organised, and there is a clear progression throughout the response. A range of cohesive devices including reference and substitution is used flexibly but with some inaccuracies or some over/under use.",
 ('CC',8): "Information and ideas are logically sequenced, and cohesion is well managed. Occasional lapses in coherence and cohesion may occur. Paragraphing is used sufficiently and appropriately.",
 ('LR',6): "The resource is generally adequate and appropriate for the task. The meaning is generally clear in spite of a rather restricted range or a lack of precision in word choice. … There are some errors in spelling and/or word formation, but these do not impede communication.",
 ('LR',7): "The resource is sufficient to allow some flexibility and precision. There is some ability to use less common and/or idiomatic items. An awareness of style and collocation is evident, though inappropriacies occur.",
 ('GRA',6): "A mix of simple and complex sentence forms is used but flexibility is limited. Examples of more complex structures are not marked by the same level of accuracy as in simple structures. Errors in grammar and punctuation occur, but rarely impede communication.",
 ('GRA',7): "A variety of complex structures is used with some flexibility and accuracy. Grammar and punctuation are generally well controlled, and error-free sentences are frequent. A few errors in grammar may persist, but these do not impede communication.",
}
ABBR = {'TA':'Task Achievement','TR':'Task Response','CC':'Coherence & Cohesion','LR':'Lexical Resource','GRA':'Grammar'}
E = lambda s: html.escape(str(s), quote=False)

def rnd(avg):  # làm tròn kiểu IELTS (.25 -> .5, .75 -> 1.0)
    f = int(avg); r = avg - f
    return f + (0 if r < .25 else .5 if r < .75 else 1)

def marks(t):
    t = E(t)
    t = re.sub(r'\[g\](.*?)\[/g\]', r'<span class="mg">\1</span>', t, flags=re.S)
    t = re.sub(r'\[w\](.*?)\[/w\]', r'<span class="mw">\1</span>', t, flags=re.S)
    t = re.sub(r'\[c\](.*?)\[/c\]', r'<span class="mc">\1</span>', t, flags=re.S)
    t = re.sub(r'\[n\](.*?)\[/n\]', r'<span class="mn">[\1]</span>', t, flags=re.S)
    t = re.sub(r'\*\*(.*?)\*\*', r'<b>\1</b>', t, flags=re.S)
    return t

def paras(t): return ''.join('<p>%s</p>' % marks(p) for p in t.strip().split('\n') if p.strip())
def ul(items): return '<ul>%s</ul>' % ''.join('<li>%s</li>' % marks(i) for i in items)

PR = {'thay': ('✓ Con làm tốt', '✗ Con cần sửa', 'Thầy nói:', 'Nhận xét của thầy', 'Bài của con'),
      'ts': ('✓ Ông làm tốt', '✗ Ông có thể nâng cấp', 'Tui nói:', 'Nhận xét của tui', 'Bài của ông'),
      'tb': ('✓ Bạn làm tốt', '✗ Bạn cần sửa', 'Tui nói:', 'Nhận xét của tui', 'Bài của bạn')}

def build(d):
    P = PR[d.get('pron', 'thay')]
    t = d['task']; keys = ['TA' if t == 1 else 'TR', 'CC', 'LR', 'GRA']
    head = 'CHẤM BÀI WRITING TASK %d – %s' % (t, d['student'].upper())
    h = ['<h1>%s</h1><div class="sub">%s · chấm theo IELTS Band Descriptors</div>' % (E(head), E(d['title']))]
    h.append('<p><b>Đề:</b> %s</p><p class="note">%s</p>' % (E(d['prompt']), marks(d['intro_note'])))
    rows = ''
    for k in keys:
        c = d['crit'][k]
        rows += '<tr><td class="k"><b>%s</b></td><td class="ds"><b>Mô tả gần nhất:</b> %s<br><br><b>Mức cao hơn để hướng tới:</b> %s</td><td>%s</td></tr>' % (k, E(DV[(k, c['near'])]), E(DV[(k, c['near'] + 1)]), marks(c['mine']))
    h.append('<table class="ct"><tr><th>Tiêu chí</th><th>Band descriptor (trích bản public, cập nhật 05/2023)</th><th>%s</th>' % P[4] + '</tr>%s</table>' % rows)
    h.append('<div class="crit"><h2>' + P[3] + '</h2>' + paras(d['overall']) + '</div>')
    for k in keys:
        c = d['crit'][k]
        h.append('<div class="crit"><h2>%s</h2>' % E(c['name']))
        h.append('<div class="gd"><b>%s</b>%s</div><div class="bad"><b>%s</b>%s</div><p class="say"><b>%s</b> %s</p></div>' % (P[0], ul(c['good']), P[1], ul(c['bad']), P[2], marks(c['say'])))
    if d.get('links'):
        h.append('<div class="crit"><h2>Kiểm tra nối câu với câu</h2><table class="ct"><tr><th>Câu</th><th>Nối với câu trước bằng</th><th>Có liên quan không?</th></tr>%s</table></div>' % ''.join('<tr><td>%s</td><td>%s</td><td>%s</td></tr>' % (E(a), E(b), E(c)) for a, b, c in d['links']))
    h.append('<div class="pb"></div><h2>Bài viết gốc</h2><p class="note">%s</p>%s' % (marks(d['legend']), paras(d['original'])))
    h.append('<h2>Bài sửa</h2><p class="note">%s</p><div class="fixed">%s</div>' % (marks(d['fixed_note']), paras(d['fixed'])))
    h.append('<div class="pb"></div><h2>Bài tập ngữ pháp và dùng từ</h2><h3>Phần 1 – Chọn hoặc sửa cho đúng</h3>' + ''.join('<p>%d) %s</p>%s' % (i + 1, marks(x), '<p class="ln">→</p>' if x.startswith('Sửa') else '') for i, x in enumerate(d['ex1'])))
    h.append('<h3>Phần 2 – Dịch Việt → Anh</h3>' + ''.join('<p>%d) %s</p><p class="ln">→</p>' % (i + 1, marks(x)) for i, x in enumerate(d['ex2'])))
    h.append('<div class="pb"></div><h2>Đáp án</h2><p><b>Phần 1:</b> %s</p><p><b>Phần 2:</b> %s</p>' % (marks(d['ans1']), marks(d['ans2'])))
    h.append('<p class="src">Nguồn: IELTS Writing Task %d Band Descriptors (public version, updated May 2023) — ielts.org/cdn/ielts-guides/ielts-writing-band-descriptors.pdf</p>' % t)
    css = """
    @page{size:A4;margin:16mm 15mm 16mm 15mm}
    body{font-family:'Roboto','DejaVu Sans',sans-serif;font-size:11.2px;line-height:1.5;color:#1b2a2a}
    h1{font-size:19px;margin:0 0 2px;color:#0e4d4a}.sub{color:#5a6b6b;margin-bottom:10px}
    h2{font-size:14.5px;color:#0e4d4a;border-bottom:2px solid #0e4d4a;padding-bottom:3px;margin:16px 0 8px}
    h3{font-size:12.5px;margin:12px 0 6px;color:#0e4d4a}.bd{float:right;background:#0e4d4a;color:#fff;border-radius:10px;padding:1px 10px;font-size:12px}
    table{border-collapse:collapse;width:100%;margin:8px 0}th,td{border:1px solid #c9d6d4;padding:5px 7px;vertical-align:top;text-align:left}
    th{background:#e8f1ef}.bt{width:60%}.bt td:last-child,.bt th:last-child{text-align:center;font-weight:700}.tot td{background:#f3f8f7;font-weight:700}
    .ct .k{width:46px;text-align:center}.ct .ds{width:36%;color:#4a5a5a;font-size:10px}
    .note{color:#5a6b6b;font-size:10.5px}.gd{background:#eef8f0;border-left:4px solid #2e9e57;padding:6px 10px;margin:6px 0}
    .bad{background:#fff3ee;border-left:4px solid #e0602f;padding:6px 10px;margin:6px 0}ul{margin:4px 0 2px;padding-left:18px}li{margin:2px 0}
    .say{background:#f4f1fb;border-left:4px solid #7a5cc4;padding:6px 10px}.pb{page-break-before:always}.crit{break-inside:avoid;page-break-inside:avoid}h2{break-after:avoid}
    .mg{background:#d7e8ff;border-bottom:2px solid #2a6fd6}.mw{background:#eadcff;border-bottom:2px solid #7a3fd0}.mc{background:#ffe3c9;border-bottom:2px solid #e07a1f}.mn{color:#c2410c;font-weight:700;font-size:10px}
    .fixed{background:#fbfdfc;border:1px solid #d5e3e0;padding:4px 12px;border-radius:6px}.ln{border-bottom:1px solid #b9c8c6;height:20px;margin:0 0 6px;color:#8aa}.src{margin-top:18px;color:#7a8a8a;font-size:10px}
    p{margin:5px 0}
    """
    return '<html><head><meta charset="utf-8"><style>%s</style></head><body>%s</body></html>' % (css, ''.join(h))

def main(fn):
    d = json.load(open(fn, encoding='utf-8'))
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out', d.get('filename') or os.path.basename(fn).replace('.json', '.pdf'))
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pg = b.new_page(); pg.set_content(build(d)); pg.wait_for_timeout(300)
        pg.pdf(path=out, format='A4', print_background=True, margin={'top': '16mm', 'bottom': '16mm', 'left': '15mm', 'right': '15mm'},
               display_header_footer=True, header_template='<span></span>',
               footer_template='<div style="font-size:8px;width:100%%;text-align:center;color:#888">Chấm bài Writing Task %d · %s · <span class="pageNumber"></span></div>' % (d['task'], d['student']))
        b.close()
    print(out)

if __name__ == '__main__': main(sys.argv[1])
