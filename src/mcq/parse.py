# Đọc transcript do thầy gửi -> danh sách câu (mỗi câu một dòng) + nhóm câu hỏi (g = 1..8)
import re, json, sys
SPK = r'((?:Prof\. Tomlinson / Tutor|Prof\. \w+|Tom & Annie|Mr\. \w+|Tour Guide|Tom|Annie|Tony|Phoebe|Alexandra|Russ|Tutor)):\s*(.*)$'
def parse(path):
    raw = [re.sub(r'^\s*\d+\t', '', l.rstrip('\n')) for l in open(path, encoding='utf-8')]
    S = []; g = 0; early = False
    for t in raw:
        t = t.strip()
        if not t: continue
        if re.fullmatch(r'[.?!]+', t):
            if S: S[-1]['text'] += t
            continue
        if re.match(r'^SECTION \d', t): continue
        if t.startswith('Đoạn'): g += 1; early = False; continue
        spk = ''
        m = re.match(r'^(Hướng dẫn mở đầu|Hướng dẫn|Kết thúc Section \d|Kết thúc bài nghe)[^:]*:\s*(.*)$', t)
        if m:
            if m.group(1) == 'Hướng dẫn mở đầu': early = True
            t = m.group(2); spk = 'Instruction'
        else:
            m = re.match(SPK, t)
            if m: spk, t = m.group(1), m.group(2)
        S.append({'g': g + (1 if early else 0), 'spk': spk, 'text': t.strip()})
    return S
if __name__ == '__main__':
    S = parse(sys.argv[1]); print(len(S))
    from collections import Counter; print(sorted(Counter(s['g'] for s in S).items()))
