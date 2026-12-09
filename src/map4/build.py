# Ghép kịch bản + mốc thời gian + dữ liệu hoạt hình vào js/practice-listening-map4.js
import json, os, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, here)
from script import TOPICS, LINES, QS
import spec
tm = json.load(open(os.path.join(here, 'times.json')))
S = [[tp, t[0], t[1], en, vi] for (tp, en, vi), t in zip(LINES, tm['times'])]
SP = dict(spec.META); SP.update(TOPICS=TOPICS, S=S, QS=[{'q': q, 'a': a, 's': s} for q, a, s in QS], DUR=tm['dur'],
          B=spec.B, P=spec.P, SM=spec.SM, FX={str(k): v for k, v in spec.FX.items()}, FOC={str(k): v for k, v in spec.FOC.items()}, ZOOM=spec.ZOOM, HOT=spec.HOT, REL=spec.REL)
js = open(os.path.join(here, '..', 'maplesson.tpl.js'), encoding='utf-8').read()
for k, v in [('__TITLE__', 'Practice 4'), ('__SUB__', 'Ashford University'), ('__VOICE__', 'Alice'), ('__DIR__', 'map4'), ('__IMGF__', spec.META['IMG']), ('__AUDF__', spec.META['AUD'])]:
    js = js.replace(k, v)
js = js.replace('__SPEC__', json.dumps(SP, ensure_ascii=False))
open(sys.argv[1], 'w', encoding='utf-8').write(js); print(sys.argv[1], len(js))
