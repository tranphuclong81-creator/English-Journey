# Lấy transcript từng câu (có mốc t0/t1) của 4 đề Listening để làm bài "Nghe nhanh, ghi ý"
import re, html, json
T = [('w1', 'Cambridge 20 · Test 1', 'audio/cam20-t1.mp3'), ('w2', 'Cambridge 20 · Test 2', 'audio/cam20-t2.mp3'),
     ('w3', 'Cambridge 21 · Test 3', 'audio/cam21-t3.mp3'), ('w4', 'Cambridge 17 · Test 2', 'audio/cam17-t2.mp3')]
out = []
for k, label, aud in T:
    s = open(f'js/html-listening-{k}.js', encoding='utf-8').read()
    s = json.loads(re.search(r'innerHTML=("(?:[^"\\]|\\.)*")', s).group(1))
    i = s.find('class="passage lt"'); body = s[i:]
    part = 0; S = []; spk = ''
    for m in re.finditer(r'<div class="lt-part">Part (\d)</div>|<p data-t0="([\d.]+)" data-t1="([\d.]+)">(.*?)</p>', body, re.S):
        if m.group(1): part = int(m.group(1)); continue
        t0, t1, inner = float(m.group(2)), float(m.group(3)), m.group(4)
        sp = re.search(r'data-sp="([^"]*)"', inner)
        if sp and sp.group(1): spk = sp.group(1)
        txt = re.sub(r'<span class="para">.*?</span>', '', inner); txt = re.sub(r'<span class="lt-sp"[^>]*></span>', '', txt); txt = re.sub(r'<[^>]+>', '', txt)
        txt = html.unescape(txt).strip()
        if txt: S.append([t0, t1, part, spk, txt])
    out.append({'id': k, 'label': label, 'aud': aud, 'S': S})
    print(k, len(S), S[0], S[-1][:3])
json.dump(out, open('src/lq/data.json', 'w', ensure_ascii=False and None) if False else open('src/lq/data.json', 'w', encoding='utf-8'), ensure_ascii=False)
