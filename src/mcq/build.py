# Ghép transcript + mốc thời gian + giải thích vào js/practice-listening-mcq.js
import json, os, re, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, here)
from parse import parse
import data
S = parse(sys.argv[1]); tm = json.load(open(sys.argv[2])); out = sys.argv[3]; AUD = sys.argv[4]
assert len(tm['times']) == len(S), (len(tm['times']), len(S))
def norm(t): return re.sub(r'[^a-z0-9 ]', '', t.lower().replace('’', "'").replace("'", '')).strip()
sents = [{'spk': s['spk'], 'text': s['text'], 't0': t[0], 't1': t[1]} for s, t in zip(S, tm['times'])]
def find(sub, g0, g1):
    ns = norm(sub)
    for i in range(g0, g1):
        if ns in norm(sents[i]['text']): return i
    for i in range(len(sents)):
        if ns in norm(sents[i]['text']): return i
    raise SystemExit('KHÔNG TÌM THẤY bằng chứng: ' + sub)
Gs = []
for g in data.G:
    idx = [i for i, s in enumerate(S) if s['g'] == g['id']]; g0, g1 = idx[0], idx[-1] + 1
    gg = {'id': g['id'], 'sec': g['sec'], 'title': g['title'], 'sub': g['sub'], 's0': g0, 's1': g1, 't0': sents[g0]['t0'] - .3, 't1': sents[g1 - 1]['t1'] + .5, 'kind': g.get('kind', ''), 'nq': 0, 'qs': []}
    if 'list' in g: gg['list'] = g['list']
    for q in g['qs']:
        q = json.loads(json.dumps(q))
        def ev(lst): return sorted(set(find(x, g0, g1) for x in lst))
        if q['kind'] == 'match':
            q['ev'] = ev(q['ev']); gg['nq'] += 1
            for l, v in (q.get('traps') or {}).items(): v.append(ev(v[2]) if len(v) > 2 else [])
        else:
            gg['nq'] += 2 if q['kind'] == 'multi' else 1
            for o in q['opts']: o['ev'] = ev(o['ev'])
        gg['qs'].append(q)
    Gs.append(gg)
js = open(os.path.join(here, 'mcq.tpl.js'), encoding='utf-8').read()
D = {'aud': AUD, 'dur': tm['dur'], 'S': sents, 'G': Gs, 'TRAPS': data.TRAPS}
js = js.replace('__AUD__', AUD).replace('__DATA__', json.dumps(D, ensure_ascii=False))
open(out, 'w', encoding='utf-8').write(js); print(out, len(js), 'câu', len(sents))
