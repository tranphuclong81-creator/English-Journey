# Căn chỉnh từ ASR (nhiễu) với transcript -> mốc t0/t1 từng câu. usage: align.py asr.json out.json
import json, re, sys, difflib, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from parse import parse
S = parse('/mnt/user-data/uploads/8c063c37-attachment.txt')
asr = json.load(open(sys.argv[1]))
def nw(w): return re.sub(r"[^a-z]", '', w.lower())
tw = []  # (word, sentence idx)
for i, s in enumerate(S):
    for w in s['text'].split():
        x = nw(w)
        if x: tw.append((x, i))
A = [nw(w[0]) for w in asr]; T = [w for w, _ in tw]
# neo bằng các khối khớp dài của difflib, lặp lại trên phần còn lại
tt = [None] * len(T)
def rec(a0, a1, t0, t1):
    if a0 >= a1 or t0 >= t1: return
    sm = difflib.SequenceMatcher(None, A[a0:a1], T[t0:t1], autojunk=False)
    m = sm.find_longest_match(0, a1 - a0, 0, t1 - t0)
    if m.size < 2: return
    for k in range(m.size): tt[t0 + m.b + k] = asr[a0 + m.a + k][1:]
    rec(a0, a0 + m.a, t0, t0 + m.b); rec(a0 + m.a + m.size, a1, t0 + m.b + m.size, t1)
rec(0, len(A), 0, len(T))
hit = sum(1 for x in tt if x); print('khớp', hit, '/', len(T))
# nội suy từ chưa khớp
idx = [i for i, x in enumerate(tt) if x]
for i in range(len(T)):
    if tt[i]: continue
    p = max([j for j in idx if j < i], default=None); n = min([j for j in idx if j > i], default=None)
    if p is None: tt[i] = [0, 0.3]
    elif n is None: tt[i] = [tt[p][1] + .3 * (i - p), tt[p][1] + .3 * (i - p) + .3]
    else:
        f = (i - p) / (n - p); t = tt[p][1] + f * (tt[n][0] - tt[p][1]); tt[i] = [t, t + .3]
times = []
for i in range(len(S)):
    ws = [tt[k] for k, (_, si) in enumerate(tw) if si == i]
    times.append([round(min(w[0] for w in ws), 2), round(max(w[1] for w in ws), 2)] if ws else [0, 0])
json.dump({'dur': asr[-1][2], 'times': times}, open(sys.argv[2], 'w'))
for i in (0, 1, 2, 50, 100, 150, 217): print(i, times[i], S[i]['text'][:50])
