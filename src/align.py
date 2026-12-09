# Chia mốc từng câu: tìm các khoảng lặng trong audio, chọn n-1 khoảng khớp nhất với độ dài tỷ lệ của từng câu (quy hoạch động).
import re, subprocess, sys, json, importlib
sys.path.insert(0, sys.argv[1]); S = importlib.import_module('script')
mp3 = sys.argv[2]
out = subprocess.run(['ffmpeg', '-i', mp3, '-af', 'silencedetect=noise=-38dB:d=0.22', '-f', 'null', '-'], capture_output=True, text=True).stderr
st = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', out)]; en = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', out)]
dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp3]))
gaps = [(a, b) for a, b in zip(st, en)]          # khoảng lặng
sp0 = en[0] if st and st[0] < 0.05 else 0.0        # lời bắt đầu
gaps = [g for g in gaps if g[0] > sp0 + .3 and g[1] < dur - .05]
last_end = st[-1] if len(st) > len(en) else dur
def w(s): return len(re.findall(r"[A-Za-z']+", s)) + 0.0
ws = [w(l[1]) for l in S.LINES]; tot = sum(ws)
n = len(ws)
exp = []; c = 0
for x in ws[:-1]: c += x; exp.append(c / tot)      # vị trí chuẩn (tỷ lệ) của n-1 ranh giới
span0, span1 = sp0, last_end
mid = [(g[0] + g[1]) / 2 for g in gaps]; gl = [g[1] - g[0] for g in gaps]
M = len(gaps); INF = 1e18
speech = last_end - sp0 - sum(g[1] - g[0] for g in gaps) * 0 
rate = tot / (last_end - sp0 - 0.55 * (n - 1))      # từ/giây
est = [x / rate for x in ws]
# trạng thái: câu k kết thúc ở gap j (k = 0..n-2); câu cuối kết thúc ở last_end
def segcost(k, s0, e0):
    d = e0 - s0
    return ((d - est[k]) / max(est[k], 1.0)) ** 2 - 0.4 * 0
dp = [[INF] * M for _ in range(n)]; bk = [[-1] * M for _ in range(n)]
for j in range(M): dp[0][j] = segcost(0, sp0, gaps[j][0]) - min(gl[j], 1.0) * .3
for k in range(1, n - 1):
    for j in range(M):
        for i in range(j):
            if dp[k - 1][i] < INF:
                v = dp[k - 1][i] + segcost(k, gaps[i][1], gaps[j][0]) - min(gl[j], 1.0) * .3
                if v < dp[k][j]: dp[k][j] = v; bk[k][j] = i
best = None
for j in range(M):
    if dp[n - 2][j] < INF:
        v = dp[n - 2][j] + segcost(n - 1, gaps[j][1], last_end)
        if best is None or v < best[0]: best = (v, j)
j = best[1]; ch = [j]
for k in range(n - 2, 0, -1): j = bk[k][j]; ch.append(j)
ch = ch[::-1]
times = []; a = sp0
for j in ch:
    times.append([round(a, 2), round(gaps[j][0] + .05, 2)]); a = gaps[j][1] - .05
times.append([round(a, 2), round(last_end, 2)])
json.dump({'times': times, 'dur': round(dur, 2)}, open(sys.argv[3], 'w'))
for l, t in zip(S.LINES, times): print(t, round(t[1] - t[0], 2), l[1][:50])
