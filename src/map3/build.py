# Ghép kịch bản + mốc thời gian + bản đồ + audio thành js/practice-listening-map3.js
import base64, json, os, sys, urllib.parse
sys.path.insert(0, os.path.dirname(__file__))
from script import TOPICS, LINES, QS
here = os.path.dirname(os.path.abspath(__file__)); build = sys.argv[1]; out = sys.argv[2]
tm = json.load(open(os.path.join(build, 'times.json')))
S = [[tp, t[0], t[1], en, vi] for (tp, _v, en, vi), t in zip(LINES, tm['times'])]
svg = open(os.path.join(here, 'map.svg'), encoding='utf-8').read()
img = 'data:image/svg+xml;charset=utf-8,' + urllib.parse.quote(svg, safe=" =:/;,'.-()")
aud = 'data:audio/mp4;base64,' + base64.b64encode(open(os.path.join(build, 'park.m4a'), 'rb').read()).decode()
qs = [{'q': q, 'a': a, 's': s} for q, a, s in QS]
js = open(os.path.join(here, 'lesson.tpl.js'), encoding='utf-8').read()
for k, v in [('__IMG__', json.dumps(img)), ('__AUD__', json.dumps(aud)), ('__TOPICS__', json.dumps(TOPICS, ensure_ascii=False)),
             ('__S__', json.dumps(S, ensure_ascii=False, indent=0).replace('\n', ' ').replace('[ ', '[')), ('__QS__', json.dumps(qs, ensure_ascii=False)), ('__DUR__', str(tm['dur']))]:
    assert k in js; js = js.replace(k, v)
open(out, 'w', encoding='utf-8').write(js)
print(out, len(js))
