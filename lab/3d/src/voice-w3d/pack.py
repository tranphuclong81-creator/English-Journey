# Ghép các câu đã thu thành vài tệp mp3 trong audio/c3d và bảng tra js/w3d/<chủ đề>-voice.js.
#   python3 lab/3d/src/voice-w3d/pack.py shower /đường/dẫn/tới/các/câu
# Cách tính khóa phải giống hệt vkey trong js/class3d.js.
import hashlib, json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '../../../..'))
U = 0xffffffff


def mul(a, b): return (a * b) & U


def vkey(s):
    a, b = 0xdeadbeef, 0x41c6ce57; u = s.encode('utf-16-le')
    for i in range(0, len(u), 2):
        c = u[i] | u[i + 1] << 8; a = mul(a ^ c, 2654435761); b = mul(b ^ c, 1597334677)
    a = mul(a ^ a >> 16, 2246822507) ^ mul(b ^ b >> 13, 3266489909); b = mul(b ^ b >> 16, 2246822507) ^ mul(a ^ a >> 13, 3266489909)
    n = 4294967296 * (2097151 & b) + a; o = ''
    while True:
        n, r = divmod(n, 36); o = '0123456789abcdefghijklmnopqrstuvwxyz'[r] + o
        if not n: return o


def clip_id(r, t): return hashlib.sha1((r + '|' + t).encode()).hexdigest()[:10]


if __name__ == '__main__':
    from lines import lines
    topic, src = sys.argv[1], sys.argv[2]; P, K, B = [], {}, {}; miss = []
    for r, t, p, m in lines(topic):
        f = os.path.join(src, clip_id(r, t))
        if not os.path.exists(f + '.mp3'): miss.append(t); continue
        if p not in P: P.append(p); B[p] = b''
        a = open(f + '.mp3', 'rb').read(); K[vkey(r + '|' + t)] = [P.index(p), len(B[p]), len(a), json.load(open(f + '.json'))['ms']]; B[p] += a
    if miss: sys.exit('còn %d câu chưa thu: %s' % (len(miss), miss[:5]))
    out = os.path.join(ROOT, 'audio/c3d'); pre = 'w-' + topic + '-'; names = []
    for f in os.listdir(out):
        if f.startswith(pre): os.remove(os.path.join(out, f))
    for p in P:
        n = pre + p + '.' + hashlib.sha1(B[p]).hexdigest()[:6] + '.mp3'; open(os.path.join(out, n), 'wb').write(B[p]); names.append(n); print(n, len(B[p]) // 1024, 'KB')
    js = '/* Bảng tra giọng đọc của chủ đề "%s", do lab/3d/src/voice-w3d/pack.py tạo ra. Đừng sửa tay. */\nwindow.W3D_VOICE = window.W3D_VOICE || {};\nwindow.W3D_VOICE.%s = %s;\n' % (topic, topic, json.dumps({'p': names, 'k': K}, separators=(',', ':')))
    open(os.path.join(ROOT, 'js/w3d', topic + '-voice.js'), 'w', encoding='utf8').write(js); print(len(K), 'câu')
