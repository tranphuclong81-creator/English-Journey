# Lấy mọi câu cần đọc từ tệp nội dung của một chủ đề Writing 3D (js/w3d/<chủ đề>.js).
#   python3 lab/3d/src/voice-w3d/lines.py shower > lines.json
# Mỗi câu: [vai, câu, gói, cảm xúc]. Gói: một đường chơi là một gói, để game tải trước đúng phần sắp cần.
import json, os, subprocess, shutil, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '../../../..'))


def data(topic):
    """đọc tệp .js bằng node, máy Mac không có node thì dùng osascript có sẵn"""
    f = os.path.join(ROOT, 'js/w3d', topic + '.js'); run = "var window={};(new Function('window',src))(window);JSON.stringify(window.W3D_TOPICS['%s'])" % topic
    if shutil.which('node'):
        cmd = ['node', '-e', "const src=require('fs').readFileSync(%s,'utf8');console.log((()=>{%s})())" % (json.dumps(f), run.replace('JSON.stringify', 'return JSON.stringify'))]
    else:
        cmd = ['osascript', '-l', 'JavaScript', '-e', "ObjC.import('Foundation');var src=$.NSString.stringWithContentsOfFileEncodingError(%s,4,null).js;%s" % (json.dumps(f), run)]
    return json.loads(subprocess.run(cmd, capture_output=True, text=True, check=True).stdout)


def lines(topic):
    d = data(topic); L = []; seen = set(); T = d['talk']; W = d.get('ways', {}); R = d['runs']

    def add(r, t, p, m):
        if (r, t) not in seen: seen.add((r, t)); L.append([r, t, p, m])

    def talk(i, p):
        t, r, m = T[i]; add(r, t, p, m)

    def beats(B, p):
        for b in B:
            for k in ('talk', 'yes'):
                if b.get(k): talk(b[k], p)
            for i in (b.get('then') or {}).values(): talk(i, p)
            for k in ('run', 'relay'):
                for q in (R.get(b.get(k)) or {}).get('talk', []): talk(q[1], p)
            if b['k'] == 'get':
                q = d['phrases'][b['id']]; add('n', q.get('say') or q['t'], p, 'phrase'); add('n', q['ex'], p, 'warm')
    beats(d['play'], 'a')
    for i in T:
        if i.rstrip('0123456789') in ('yes', 'no'): talk(i, 'a')
    for k, B in W.items(): beats(B, k)
    beats(d.get('then', []), 'end'); talk('done', 'end')
    left = [i for i in T if (T[i][1], T[i][0]) not in seen]
    if left: sys.exit('câu trong talk chưa dùng ở đâu: ' + ', '.join(left))
    return L


if __name__ == '__main__':
    L = lines(sys.argv[1] if len(sys.argv) > 1 else 'shower'); json.dump(L, sys.stdout, ensure_ascii=False, indent=0)
    print('\n%d câu, %d chữ cái' % (len(L), sum(len(x[1]) for x in L)), file=sys.stderr)
