# Thu lời đọc cho phòng Writing bằng đúng bộ giọng của phòng Food (Kokoro-82M, Apache 2.0; vai ở ../voice/roles.py).
#   VX=<thư mục chứa mô hình> FF=<đường dẫn ffmpeg> python3 rec.py <lines.json> <thư mục ra> <phần> <tổng số phần>
# VX cần có: kokoro-v1.0.onnx, voices-v1.0.bin, config.json (bảng ký hiệu của kokoro-onnx). Máy 16 GB thì chạy tối đa 2 phần cùng lúc.
# Mỗi câu thu vài bản với độ nhấn khác nhau, nhận dạng lại bằng Whisper, bỏ bản đọc sai, rồi giữ bản có ngữ điệu sống động nhất.
import hashlib, json, os, re, subprocess, sys, tempfile, time, warnings, wave; warnings.filterwarnings('ignore')
import numpy as np, onnxruntime as ort
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from pack import clip_id
from reads import read
VX = os.environ['VX']; FF = os.environ.get('FF', 'ffmpeg'); KT = int(os.environ.get('KT', '2')); SR = 24000

# ---------- giọng: âm sắc, ngữ điệu, độ nhấn, tốc độ (chép từ ../voice/roles.py) ----------
R = {'n': ({'bf_emma': .8, 'af_heart': .2}, {'af_heart': .5, 'bf_lily': .25, 'af_sarah': .25}, 1.12, .95),
     'h': ({'af_heart': .65, 'bf_isabella': .35}, {'af_heart': .7, 'af_sarah': .3}, 1.12, .97),
     'm': ({'bm_george': .6, 'am_michael': .4}, {'am_michael': .45, 'bm_george': .3, 'bm_fable': .25}, 1.08, .97)}
# cảm xúc: [nhân độ nhấn, nhân tốc độ]
MOOD = {'warm': (1.0, 1.0), 'ask': (1.06, 1.0), 'joy': (1.16, 1.03), 'wow': (1.2, 1.0), 'worry': (1.08, .93), 'sad': (1.1, .87), 'phrase': (1.0, .86)}
# tắt vùng nhớ dự trữ: câu dài ngắn khác nhau làm nó phình tới 1 GB mỗi tiến trình
_o = ort.SessionOptions(); _o.intra_op_num_threads = KT; _o.inter_op_num_threads = 1; _o.enable_cpu_mem_arena = False; _o.enable_mem_pattern = False; _o.add_session_config_entry('session.intra_op.allow_spinning', '0')
NET = ort.InferenceSession(os.path.join(VX, 'kokoro-v1.0.onnx'), _o, providers=['CPUExecutionProvider']); INP = {i.name: i.type for i in NET.get_inputs()}
VO = np.load(os.path.join(VX, 'voices-v1.0.bin')); ID = json.load(open(os.path.join(VX, 'config.json'), encoding='utf8'))['vocab']
MEAN = np.mean([VO[v] for v in VO.files if v[:2] in ('af', 'am', 'bf', 'bm')], axis=0)


def style(timbre, prosody, gain):
    mix = lambda d: sum(w * VO[v] for v, w in d.items()) / sum(d.values())
    a, p = mix(timbre), mix(prosody); return np.concatenate([a[..., :128], MEAN[..., 128:] + gain * (p[..., 128:] - MEAN[..., 128:])], axis=-1).astype(np.float32)


_g = None


def g2p(t):
    global _g
    if _g is None:
        from misaki import en
        try:
            from misaki import espeak; fb = espeak.EspeakFallback(british=True)
        except ImportError: fb = None
        _g = en.G2P(trf=False, british=True, fallback=fb)
    ph = _g(t)[0]
    if '❓' in ph: sys.exit('chưa có phiên âm, thêm vào PH trong reads.py: ' + t + ' → ' + ph)
    return ph


def tts(ph, st, speed):
    q = [ID[c] for c in ph if c in ID][:508]; s = st[len(q)]; F = {}
    for n, ty in INP.items():
        if 'style' in n: F[n] = np.asarray(s, np.float32).reshape(1, 256)
        elif 'speed' in n: F[n] = np.array([speed], np.float32 if 'float' in ty else np.int32)
        else: F[n] = np.array([[0, *q, 0]], np.int64)
    return NET.run(None, F)[0].reshape(-1).astype(np.float32)


# ---------- hậu kỳ, giống ../voice/post.py. Riêng tốc độ bit cố định 56 kb/s: vị trí byte / 7000 = giây, trang xem thử mở bằng nhấp đúp cần điều này ----------
AF = 'highpass=f=75,equalizer=f=220:t=q:w=1:g=1.2,equalizer=f=3200:t=q:w=1.2:g=-1.4,equalizer=f=9500:t=q:w=.8:g=1.5,acompressor=threshold=-20dB:ratio=2:attack=12:release=160:makeup=1.6,loudnorm=I=-17:TP=-1.5:LRA=11'


def trim(a, pad=.045, th=.006):
    i = np.where(np.abs(a) > th)[0]
    if not len(i): return a
    s = max(0, i[0] - int(.02 * SR)); e = min(len(a), i[-1] + int((.09 + pad) * SR)); a = a[s:e].copy(); n = int(.008 * SR); a[:n] *= np.linspace(0, 1, n); m = int(.06 * SR); a[-m:] *= np.linspace(1, 0, m) ** 1.5; return a


def wav(a, f):
    w = wave.open(f, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(a, -1, 1) * 32767).astype('<i2').tobytes()); w.close()


def mp3(a, out):
    with tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as f: p = f.name
    wav(a, p); b = np.frombuffer(subprocess.run([FF, '-loglevel', 'error', '-i', p, '-af', AF, '-ar', '24000', '-ac', '1', '-f', 's16le', 'pipe:1'], check=True, capture_output=True).stdout, '<i2').astype(np.float32) / 32768
    # loudnorm đôi khi để một câu ngắn nhỏ hơn hẳn các câu khác: đưa phần có tiếng về cùng -17,4 dB, đỉnh không quá -1,5 dB
    on = np.where(np.abs(b) > .02)[0]; b = b * 10 ** ((-17.4 - 20 * np.log10(np.sqrt(np.mean(b[on[0]:on[-1]] ** 2)))) / 20); q = np.abs(b); b = np.where(q > .7, np.sign(b) * (.7 + .14 * np.tanh((q - .7) / .14)), b)
    wav(b, p); subprocess.run([FF, '-y', '-loglevel', 'error', '-i', p, '-c:a', 'libmp3lame', '-b:a', '56k', '-write_xing', '0', '-id3v2_version', '0', '-map_metadata', '-1', out], check=True); os.unlink(p)


# ---------- nghe lại bằng Whisper ----------
_w = None


def asr(a):
    global _w
    if _w is None:
        from faster_whisper import WhisperModel
        _w = WhisperModel('base.en', device='cpu', compute_type='int8', cpu_threads=KT, local_files_only=True)
    n = int(len(a) * 16000 / SR); x = np.interp(np.arange(n) * SR / 16000, np.arange(len(a)), a).astype(np.float32); x = np.concatenate([np.zeros(4800, np.float32), x, np.zeros(8000, np.float32)])
    return ' '.join(s.text.strip() for s in _w.transcribe(x, language='en', beam_size=int(os.environ.get('BEAM', '5')), condition_on_previous_text=False)[0])


NUM = [('a hundred and thirty five', '135'), ('one hundred and thirty five', '135'), ('litres', 'liters'), ('kilometres', 'kilometers'), ('lorry', 'lori'), ('fifteen', '15'), ('five', '5'), ('algal', 'algae'), ('co2', 'carbon dioxide'), ('kerb', 'curb')]


def nz(s):
    s = re.sub(r'\[([^\]]+)\]\([^)]*\)', r'\1', s).lower().replace('-', ' ').replace('’', "'").replace("'", ''); s = re.sub(r'[^a-z0-9 ]', ' ', s); s = re.sub(r'\s+', ' ', s).strip()
    for a, b in NUM: s = s.replace(a, b)
    return s.split()


def wer(a, b):
    a, b = nz(a), nz(b); d = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        p, d[0] = d[0], i
        for j, y in enumerate(b, 1): p, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, p + (x != y))
    return d[len(b)] / max(1, len(a))


# ---------- đo độ sống động: giọng lên xuống bao nhiêu nửa cung, to nhỏ bao nhiêu dB ----------
def life(a):
    H, N = 240, 960; f = []; e = []
    for i in range(0, len(a) - N, H):
        x = a[i:i + N]; r = float(np.sqrt(np.mean(x * x))); e.append(r)
        if r < .012: f.append(0); continue
        x = x - x.mean(); c = np.correlate(x, x, 'full')[N - 1:]; lo, hi = SR // 420, SR // 70; k = lo + int(np.argmax(c[lo:hi])); f.append(SR / k if c[k] > .45 * c[0] else 0)
    f = np.array(f); v = f[f > 0]; e = np.array(e); q = e[e > .012]
    if len(v) < 6: return 0, 0
    s = 12 * np.log2(v / np.median(v)); s = s[np.abs(s) < 11]; return float(np.percentile(s, 92) - np.percentile(s, 8)), float(np.std(20 * np.log10(q)))


def line(r, t, mood):
    tx = read(t); ph = g2p(tx); tb, pr, g, sp = R[r]; mg, ms = MOOD[mood]; B = []
    # (nhân độ nhấn, nhân tốc độ)
    for kg, ks in ((1, 1), (1.12, 1), (1.25, .98), (.9, .97), (1.12, .94), (1, 1.05)):
        a = trim(tts(ph, style(tb, pr, g * mg * kg), sp * ms * ks)); h = asr(a); e = wer(t, h); st, db = life(a); B.append((e, st, db, kg, ks, a, h))
        if len(B) >= 4 and sum(b[0] <= .08 for b in B) >= 4: break
    ok = [b for b in B if b[0] <= .08] or [min(B, key=lambda b: b[0])]
    # cụm từ mới cần rõ nên lấy bản bình thường; câu dẫn chuyện lấy bản lên xuống nhiều nhất
    return ok[0] if mood == 'phrase' else max(ok, key=lambda b: min(b[1], 13) + .35 * b[2])


# ---------- chữ đơn: đọc ở cuối một câu dẫn rồi cắt ra (giống ../voice/words.py), vì đọc trơ một chữ thì giọng bị thêm âm ở đầu ----------
CAR = ['Look at this one. {w}.', 'Now listen to me. {w}.', 'Okay, here it is. {w}.', 'And the next one. {w}.']


def last(a, th=-38, gap=.09):
    H, N = 120, 360; d = [20 * np.log10(np.sqrt(np.mean(a[i:i + N] ** 2)) + 1e-6) > th for i in range(0, len(a) - N, H)]; o = []; s = None; q = e = 0
    for i, v in enumerate(d):
        if v:
            if s is None: s = i
            e = i; q = 0
        elif s is not None:
            q += 1
            if q * H / SR > gap: o.append((s * H, (e + 1) * H)); s = None
    if s is not None: o.append((s * H, (e + 1) * H))
    o = [x for x in o if x[1] - x[0] > .05 * SR and x[0] > .45 * SR]
    if not o: return None
    x, y = o[0][0], o[-1][1]; a = a[max(0, x - int(.035 * SR)):min(len(a), y + int(.13 * SR))].copy(); n = int(.008 * SR); a[:n] *= np.linspace(0, 1, n); m = int(.06 * SR); a[-m:] *= np.linspace(1, 0, m); return a


def word(r, t, mood):
    tb, pr, g, sp = R[r]; st = style(tb, pr, g); best = None; z = np.zeros(int(.35 * SR), np.float32); w = read(t).rstrip('.')
    for c in CAR:
        for ks in (.94, .88):
            a = last(tts(g2p(c.format(w=w)), st, ks))
            if a is None: continue
            h1, h2 = asr(a), asr(np.concatenate([a, z, a])); e = min(wer(t, h1), wer(t + ' ' + t, h2)); q = life(a); b = (e, q[0], q[1], CAR.index(c), ks, a, h1 + ' / ' + h2)
            if best is None or b[0] < best[0]: best = b
            if e == 0: return b
    return best


if __name__ == '__main__':
    L = json.load(open(sys.argv[1])); OUT = sys.argv[2]; part, parts = int(sys.argv[3]), int(sys.argv[4]); os.makedirs(OUT, exist_ok=True); T0 = time.time(); n = 0; M = [l for i, l in enumerate(L) if i % parts == part]
    for r, t, p, m in M:
        f = os.path.join(OUT, clip_id(r, t)); sg = hashlib.sha1((read(t) + str(R[r]) + str(MOOD[m])).encode()).hexdigest()[:8]
        if os.path.exists(f + '.json') and json.load(open(f + '.json')).get('sg') == sg: continue
        e, st, db, kg, ks, a, h = (word if m == 'phrase' and ' ' not in t else line)(r, t, m); mp3(a, f + '.mp3'); n += 1
        json.dump({'r': r, 't': t, 'p': p, 'm': m, 'ms': int(len(a) / SR * 1000), 'e': round(e, 3), 'st': round(st, 1), 'db': round(db, 1), 'k': [kg, ks], 'h': h, 'sg': sg}, open(f + '.json', 'w'))
        print('%d/%d %.0fs %s e=%.2f %.1fs %.1fst %s%s' % (n, len(M), time.time() - T0, r, e, len(a) / SR, st, t[:52], '  << ' + h if e > .08 else ''), flush=True)
