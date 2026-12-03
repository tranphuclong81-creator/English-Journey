# Lồng tiếng bằng giọng có sẵn của macOS (say), ghép lại và đo mốc thời gian từng câu.
import json, os, subprocess, sys, wave
sys.path.insert(0, os.path.dirname(__file__))
from script import LINES
OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)
RATE = 22050
frames, times, pos = [], [], 0.6
def sil(sec): return b'\x00\x00' * int(RATE * sec)
pcm = sil(0.6)
prev = None
for i, (tp, voice, en, vi) in enumerate(LINES):
    if prev is not None:
        gap = 1.6 if (prev[1] != voice) else (1.0 if tp != prev[0] else 0.45)
        pcm += sil(gap); pos += gap
    f = os.path.join(OUT, '%02d.wav' % i)
    subprocess.run(['say', '-v', voice, '-r', '165', '--data-format=LEI16@%d' % RATE, '-o', f, en], check=True)
    with wave.open(f) as w: data = w.readframes(w.getnframes())
    # cắt khoảng lặng đầu/cuối
    import array
    a = array.array('h', data); th = 300
    s = next((k for k, v in enumerate(a) if abs(v) > th), 0); e = len(a) - next((k for k, v in enumerate(reversed(a)) if abs(v) > th), 0)
    a = a[max(0, s - 400):min(len(a), e + 800)]
    dur = len(a) / RATE
    times.append([round(pos, 2), round(pos + dur, 2)])
    pcm += a.tobytes(); pos += dur
    prev = (tp, voice)
pcm += sil(1.0); pos += 1.0
with wave.open(os.path.join(OUT, 'all.wav'), 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(RATE); w.writeframes(pcm)
json.dump({'times': times, 'dur': round(pos, 2)}, open(os.path.join(OUT, 'times.json'), 'w'))
print('dur', round(pos, 2))
