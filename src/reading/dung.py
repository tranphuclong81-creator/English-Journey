#!/usr/bin/env python3
"""Dựng Reading của một tuần lên web: python3 src/reading/dung.py 6 (chạy lại nhiều lần không sao). Xem src/reading/README.md"""
import sys, os, re, json, importlib.util
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(os.path.join(H, '..', '..')); sys.path.insert(0, H); sys.dont_write_bytecode = True
from khung import passage
N = int(sys.argv[1]); D = os.path.join(H, 'tuan-%d' % N)
sp = importlib.util.spec_from_file_location('de', os.path.join(D, 'de.py')); de = importlib.util.module_from_spec(sp); sp.loader.exec_module(de)
parts = [{'label': 'Passage %d' % i, 'passHtml': passage(os.path.join(D, 'p%d.txt' % i), i, r), 'qHtml': ''.join(q)} for i, q, r in ((1, de.Q1, '1–13'), (2, de.Q2, '14–26'), (3, de.Q3, '27–40'))]
ns = [int(x) for p in parts for x in re.findall(r'data-q="Câu (\d+)"', p['qHtml'])]
assert sorted(ns) == list(range(1, 41)), ('phải đủ 40 câu, mỗi câu một lần', ns)
for p in parts:  # câu điền từ: đáp án phải có thật trong bài đọc, không thì là gõ nhầm hoặc nhầm bảng đáp án
    chu = re.sub('<[^>]+>', ' ', p['passHtml']).lower()
    for n, a in re.findall(r'<input data-q="Câu (\d+)" data-ans="([^"]+)"', p['qHtml']):
        assert re.search(r'\b%s\b' % re.escape(a.split('|')[0].lower()), chu), ('đáp án không có trong bài đọc', n, a)


def sua(f, ham):
    p = os.path.join(R, f); s = open(p, encoding='utf-8', newline='').read(); t = ham(s)
    if t != s: open(p, 'w', encoding='utf-8', newline='').write(t); print('sửa', f)


def khoi(s, a, b, k):
    i = s.find(a)
    return s[:i] + k + s[s.index(b, i) + len(b):] if i >= 0 else s.rstrip('\n') + '\n;\n' + k + '\n'


hai = open(os.path.join(H, 'hai-o.js'), encoding='utf-8').read().strip()
A, B = '/* ===== phần reading tuần %d ===== */' % N, '/* ===== hết reading tuần %d ===== */' % N
de_js = json.dumps(parts, ensure_ascii=False).replace('</script', '<\\/script')
sua('js/exam-bai.js', lambda s: khoi(khoi(s, '/* ===== phần hai-o', '/* ===== hết hai-o ===== */', hai), A, B, '%s\nI8_RD_WEEK(%d, %s, %s);\n%s' % (A, N, json.dumps(de.TEN), de_js, B)))
W = os.path.join(R, 'js', 'html-week%d.js' % N)
loi = getattr(de, 'LOI', 'Tuần %d rồi I8! Tuần này có bài Reading mới trong mục Reading: 3 passage, 40 câu, 60 phút. Làm xong em bấm Review Reading để xem lại từng câu nhé. Các phần khác thầy cập nhật sau.' % N)
rd = '''  '<details class="skill" id="sk-w%(N)dreading" data-skill="w%(N)dreading" open>' +
  '<summary><span class="sk-name">Reading <span class="sk-cam">%(T)s</span></span><span class="sk-sub">3 passage · 40 câu · 60 phút</span><span class="sk-chev" aria-hidden="true"></span></summary>' +
  '<div class="sk-body"><div class="sk-guide"><b>Cách làm:</b> bấm <b>Thi thật</b> để vào thi như IELTS (đếm ngược 60 phút, nộp xong biết điểm). Muốn tô chữ thì bôi đen rồi <b>bấm chuột phải, chọn Highlight</b>. Thi xong thì bấm <b>Review Reading</b> để xem lại câu sai và đáp án.</div><div id="w%(N)dreadhost"></div></div>' +
  '</details>\'''' % {'N': N, 'T': de.TEN}
if not os.path.exists(W):
    open(W, 'w', encoding='utf-8').write('''(function(){
  var w = document.getElementById('week%d'); if(!w) return;
  w.innerHTML = '' +
  '<div class="coach-note"><span class="mark"><svg viewBox="0 0 110 86" aria-hidden="true"><use href="#climb"/></svg></span><div class="txt"><b>Lời nhắn từ thầy Long</b><p>%s</p></div></div>' +
%s;
})();
''' % (N, loi, rd)); print('thêm js/html-week%d.js' % N)
elif 'w%dreadhost' % N not in open(W, encoding='utf-8').read(): print('!! js/html-week%d.js đã có sẵn: chèn mục Reading này bằng tay\n%s' % (N, rd))
sua('index.html', lambda s: s if 'id="week%d"' % N in s else s.replace('  <div id="week%d" hidden></div>' % (N - 1), '  <div id="week%d" hidden></div><script src="js/html-week%d.js"></script>\n  <div id="week%d" hidden></div>' % (N, N, N - 1), 1))


def tuan(s):
    a = re.search(r'READY = \[([\d, ]+)\]', s); L = [int(x) for x in a[1].split(',')]
    if N not in L: s = s.replace(a[0], 'READY = [%s]' % ', '.join(map(str, sorted(L + [N]))))
    k = "%d: document.getElementById('week%d')" % (N, N)
    if k not in s: s = re.sub(r"(var weekEls = \{[^}]*)\}", lambda m: m[1] + ', ' + k + '}', s, count=1)
    return s


sua('js/data-spdrive.js', tuan)
print('ok, đủ 40 câu')
