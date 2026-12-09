import json
d = json.load(open('src/lq/data.json', encoding='utf-8'))
d = [{'label': b['label'], 'aud': b['aud'], 'S': b['S']} for b in d]
t = open('src/lq/reflex.tpl.js', encoding='utf-8').read()
open('js/practice-listening-reflex.js', 'w', encoding='utf-8').write(t.replace('/*DATA*/', json.dumps(d, ensure_ascii=False, separators=(',', ':'))))
