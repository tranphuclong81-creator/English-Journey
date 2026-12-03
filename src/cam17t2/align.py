import json, re, difflib
def toks(s): return re.findall(r"[a-z0-9]+", s.lower().replace("'", ""))
asr = json.load(open('asr.json'))
W = []
for seg in asr:
    for w, s, e in seg['w']:
        for t in toks(w): W.append((t, s, e))
lines = []; part = 0; sp = ''
for raw in open('script.txt'):
    raw = raw.rstrip('\n')
    if not raw: continue
    if raw.startswith('#'): part = int(raw[1:]); continue
    who, tx = raw.split('|', 1)
    lines.append({'p': part, 'sp': who, 'tx': tx})
S = []
for i, L in enumerate(lines):
    for t in toks(L['tx']): S.append((t, i))
sm = difflib.SequenceMatcher(None, [x[0] for x in S], [x[0] for x in W], autojunk=False)
m = {}
for a, b, n in sm.get_matching_blocks():
    for k in range(n): m[a + k] = b + k
for i, L in enumerate(lines):
    idx = [m[j] for j, (t, li) in enumerate(S) if li == i and j in m]
    tot = sum(1 for t, li in S if li == i)
    L['cov'] = len(idx) / max(1, tot)
    if idx:
        L['t0'] = round(W[min(idx)][1], 2); L['t1'] = round(W[max(idx)][2], 2)
bad = [(i, L['tx'][:60], round(L['cov'], 2)) for i, L in enumerate(lines) if L['cov'] < 0.6]
print('lines', len(lines), 'low coverage', bad)
# monotonic check
prev = 0
for i, L in enumerate(lines):
    if 't0' not in L: print('NO TIME', i, L['tx']); continue
    if L['t0'] < prev - 0.5: print('non-mono', i, L['t0'], prev, L['tx'][:50])
    prev = L['t1']
json.dump(lines, open('lines.json', 'w'), ensure_ascii=False, indent=0)
for i in [0, 1, 50, 90, 130, 200, len(lines)-1]: print(i, lines[i].get('t0'), lines[i].get('t1'), lines[i]['tx'][:60])
