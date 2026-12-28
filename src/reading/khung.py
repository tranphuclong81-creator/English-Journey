"""Khung dựng Reading của một tuần (từ tuần 6), cùng dạng với tuần 5: hai ô Thi thật | Review Reading. Cách dùng: src/reading/README.md"""
import html, re


def ngoac(s):
    """nháy thẳng thành nháy cong: mở ngoặc sau khoảng trắng hoặc đầu dòng, còn lại là đóng hoặc sở hữu"""
    s = re.sub(r"(^|[\s(—])'", r'\1‘', s)
    return html.escape(s.replace("'", '’'), quote=False)


def passage(p, num, qs):
    L = [l.strip() for l in open(p, encoding='utf-8') if l.strip()]
    o = ['<div class="passage"><div class="rp-h">READING PASSAGE %d</div><div class="rp-i">You should spend about 20 minutes on <b>Questions %s</b>, which are based on Reading Passage %d below.</div><div class="passage-title">%s</div>' % (num, qs, num, ngoac(L[0]))]
    for t in L[1:]:
        if t.startswith('> '): o.append('<p><i>%s</i></p>' % ngoac(t[2:]))
        elif re.fullmatch('[A-Z]', t): o.append('<p class="plet"><b>%s</b></p>' % t)
        else: o.append('<p>%s</p>' % ngoac(t))
    return ''.join(o) + '</div>'


def tua(q, *dong): return '<div class="qnum q2">Questions %s</div><div class="instr">%s</div>' % (q, '<br>'.join(dong))
def o_dien(n, a): return '<span class="qbox">%d</span> <input data-q="Câu %d" data-ans="%s" aria-label="Câu %d" autocomplete="off" spellcheck="false">' % (n, n, a, n)
def o_chu(n, a, dai=1): return '<span class="qbox">%d</span> <input class="letter" data-q="Câu %d" data-ans="%s" aria-label="Câu %d" autocomplete="off" spellcheck="false" maxlength="%d">' % (n, n, a, n, dai)
def noi(n, a, t, dai=1): return '<div class="mt">%s <span class="mt-t">%s</span></div>' % (o_chu(n, a, dai), ngoac(t))


def mcq(n, a, q, opts, vals='ABCD'):
    o = ''.join('<label class="opt"><input type="radio" name="t%d" value="%s"><span class="optl">%s</span> %s</label>' % (n, v, 'ABCD'[k], ngoac(x)) for k, (v, x) in enumerate(zip(vals, opts)))
    return '<div class="mcq" data-q="Câu %d" data-ans="%s"><div class="q"><span class="qbox">%d</span> %s</div>%s</div>' % (n, a, n, ngoac(q), o)


def ba(n, a, q, vals=('YES', 'NO', 'NOT GIVEN')): return mcq(n, a, q, vals, vals)
def tf(n, a, q): return ba(n, a, q, ('TRUE', 'FALSE', 'NOT GIVEN'))
def bang(title, items): return '<div class="exl" style="max-width:600px"><div class="exl-h">%s</div>%s</div>' % (title, ''.join('<div style="display:flex;gap:10px"><b style="flex:0 0 26px">%s</b><span>%s</span></div>' % (a, ngoac(b)) for a, b in items))


def tom_tat(title, t, o):
    """{5} trong bài tóm tắt là ô của câu 5"""
    return '<div class="summary"><div class="sum-title">%s</div>%s</div>' % (title, ''.join('<p>%s</p>' % re.sub(r'\{(\d+)\}', lambda m: o[int(m[1])], ngoac(x)) for x in t))


def _key(a, b, w): return '<div class="tf-key"><div><b>%s</b><span>if the statement agrees with the %s</span></div><div><b>%s</b><span>if the statement contradicts the %s</span></div><div><b>NOT GIVEN</b><span>%s</span></div></div>' % (a, w, b, w, 'if it is impossible to say what the writer thinks about this' if a == 'YES' else 'if there is no information on this')
YNN = _key('YES', 'NO', 'claims of the writer')
TFN = _key('TRUE', 'FALSE', 'information')
