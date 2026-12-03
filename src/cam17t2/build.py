import json, re, sys, html, random
sys.path.insert(0, '.')
from questions import QHTML, EVQ
import practice as PR

REPO = sys.argv[1]
AUD = 'audio/cam17-t2.mp3'
E = lambda s: html.escape(s, quote=True)

lines = json.load(open('lines.json'))
# fill missing times, pad ends a little (like week 3)
for i, L in enumerate(lines):
    if 't0' not in L:
        L['t0'] = lines[i - 1]['t1']; L['t1'] = lines[i + 1]['t0']
for i, L in enumerate(lines):
    nxt = lines[i + 1]['t0'] if i + 1 < len(lines) else L['t1'] + 1
    L['T0'] = round(max(0, L['t0'] - 0.15), 2)
    L['T1'] = round(min(L['t1'] + 0.35, max(L['t1'], nxt + 0.1)), 2)
for i, L in enumerate(lines):
    L['id'] = 'L%d' % (i + 1)

_sp = ''
for L in lines:
    if L['p'] != lines[max(0, lines.index(L) - 1)]['p']: _sp = ''
    _sp = L['sp'] or _sp; L['spk'] = _sp
# ---------- transcript + evidence ----------
def find_line(phrase):
    hits = [L for L in lines if phrase in L['tx']]
    assert len(hits) >= 1, phrase
    return hits[0]

EV = {}
for q, ph in EVQ.items():
    L = find_line(ph)
    key = '21–22' if q in (21, 22) else str(q)
    EV.setdefault(key, []).append([L['id'], ph])

tr = ['    <div class="lt-wrap" hidden>',
      '      <h4 class="lt-h">Transcript <span>Câu chứa đáp án của những câu em sai được tô màu.</span></h4>',
      '      <div class="passage lt">']
cur_p = 0; last_sp = None
for L in lines:
    if L['p'] != cur_p:
        cur_p = L['p']; last_sp = None
        tr.append('        <div class="lt-part">Part %d</div>' % cur_p)
    sp = L['sp'] or last_sp
    tag = ''
    if L['sp'] and L['sp'] != last_sp:
        tag = '<span class="lt-sp" data-sp="%s"></span>' % E(L['sp'])
    last_sp = sp
    tr.append('        <p data-t0="%.2f" data-t1="%.2f"><span class="para">%s</span>%s%s</p>' % (L['T0'], L['T1'], L['id'], tag, E(L['tx'])))
tr += ['      </div>', '    </div>',
       '    <div class="lt-locked" hidden><b>Transcript</b> sẽ mở sau khi em <b>nghe lại và tự sửa</b> xong.</div>']

SUBMIT = '''    <div class="submit-box" data-week="4" data-section="w4listening" data-scopes="lq4" data-label="Listening" data-fix="1">
      <div class="sb-lead">Nghe xong, kiểm tra lại rồi bấm nộp bài để thầy ghi nhận nhé!</div>
      <div class="sb-row">
        <button class="submit-btn" type="button">Nộp bài Listening</button>
        <button class="copy-btn" type="button" hidden>Sao chép bài làm</button>
        <span class="sb-status" aria-live="polite"></span>
      </div>
      <div class="sb-confirm" hidden>Còn <b class="sb-blank"></b> chỗ bỏ trống. Em vẫn muốn nộp?
        <button class="sb-yes" type="button">Vẫn nộp</button><button class="sb-no" type="button">Làm tiếp</button></div>
      <textarea class="sb-copytext" readonly hidden aria-label="Bài làm để gửi thầy"></textarea>
      <div class="sb-hist">
        <div class="sb-hist-title">Lịch sử nộp bài Listening</div>
        <div class="sb-list"><p class="sb-empty">Đang tải lịch sử…</p></div>
      </div>
    </div>
'''
LH = ('\n    <h3 class="sec-h">Listening <span class="pnum">Cambridge 17 · Test 2</span></h3>\n    <div class="ls-host"></div>\n'
      '    <div class="ls-wrap">\n    <div class="pane-q lq" id="lq4">\n' + QHTML + '    </div>\n    </div>\n' + SUBMIT + '\n'.join(tr) + '\n')
open(REPO + '/js/html-listening-w4.js', 'w').write(
    '/* Week 4 · Listening · Cambridge 17 · Test 2 */\ndocument.getElementById("w4listening").innerHTML=' + json.dumps(LH, ensure_ascii=False) + ';\n')

# ---------- dictation ----------
STOP = set('''a an the and or but so if of to in on at by for from with about as into than then that this these those there here
is are was were be been being am do does did have has had will would can could should may might must shall i you he she it we they me him
her us them my your his its our their what which who when where why how not no yes very just also too all any some one two up out off
well oh ok okay right really quite much many more most only even still yet over again once such own same other another each both few
weve ive youve theyve im youre were theyre hes shes its dont didnt doesnt isnt arent wasnt werent cant couldnt wouldnt shouldnt ill youll
well theyll thats whats theres lets id youd hed wed theyd like great sort made think mean find doing until because things thing sure back best need keep tell done used place sounds down past today people young course able offer comes something vafri'''.split())
def blankable(w):
    k = re.sub(r"[^a-z]", "", w.lower())
    return len(k) >= 4 and k not in STOP and not w[:1].isupper() and re.fullmatch(r"[A-Za-z][A-Za-z'-]*", w) and "'" not in w

DPN = {1: 'Frank hỏi về công việc tình nguyện ở làng Southoe', 2: 'Hướng dẫn viên giới thiệu Oniton Hall và trang trại',
       3: 'Gemma và bạn bàn về vở Romeo và Juliet', 4: 'Bài giảng về tiếng Iceland trong thời đại số'}
random.seed(17)
dparts = []
sent = []
for p in (1, 2, 3, 4):
    PL = [L for L in lines if L['p'] == p]
    # group into ~8 segments of roughly equal duration
    total = PL[-1]['t1'] - PL[0]['t0']; target = total / 8
    segs = []; curs = []; start = None
    for L in PL:
        if start is None: start = L['t0']
        curs.append(L)
        if L['t1'] - start >= target and len(segs) < 7:
            segs.append(curs); curs = []; start = None
    if curs: segs.append(curs)
    n = 0; seg_html = []
    for si, sg in enumerate(segs):
        # paragraphs by speaker turn
        turns = []
        for L in sg:
            if L['sp'] or not turns: turns.append([L['spk'], []])
            turns[-1][1].append(L['tx'])
        # choose blanks: ~5 per segment, spread out
        words = []
        for ti, (sp, txs) in enumerate(turns):
            for w in ' '.join(txs).split(' '):
                words.append((ti, w))
        cand = [i for i, (ti, w) in enumerate(words) if blankable(re.sub(r"[.,!?;:…–]+$", "", w))]
        want = min(5, len(cand))
        pick = set()
        if want:
            step = len(cand) / want
            for k in range(want):
                pick.add(cand[int(k * step + step / 2)])
        body = []; ti_prev = None; buf = []
        def flush():
            if buf:
                sp = turns[ti_prev][0]
                pre = '<span class="dl-sp">%s:</span> ' % E(sp) if (p in (1, 3) and sp) else ''
                body.append('<p class="dl-turn">%s%s </p>' % (pre, ' '.join(buf)) if p in (1, 3) else '<p>%s </p>' % ' '.join(buf))
        for i, (ti, w) in enumerate(words):
            if ti != ti_prev:
                flush(); buf = []; ti_prev = ti
            if i in pick:
                m = re.match(r"^(.*?)([.,!?;:…–]*)$", w); core, punct = m.group(1), m.group(2)
                n += 1
                buf.append('<span class="qbox">%d</span><input class="dl-in" data-q="Chỗ trống %d" data-ans="%s" aria-label="Chỗ trống %d" autocomplete="off" spellcheck="false" size="%d">%s'
                           % (n, n, E(core), n, len(core) + 1, E(punct)))
            else:
                buf.append(E(w))
        flush()
        t0 = max(0, sg[0]['t0'] - 0.3); t1 = sg[-1]['t1'] + 0.4
        seg_html.append('''      <div class="dl-seg" data-t0="%.2f" data-t1="%.2f">
        <div class="dl-seg-h"><span class="dl-n">Đoạn %d</span><button type="button" class="dl-play">▶ Nghe đoạn này</button></div>
        <div class="dl-text">%s</div>
      </div>''' % (t0, t1, si + 1, ''.join(body)))
    dparts.append('''    <details class="dl-part" data-src="%s"><summary><span class="dl-pk">Part %d</span><span class="dl-ps">%s · %d đoạn · %d chỗ trống</span></summary>
    <div class="pane-q dl-gaps" id="w4ldq%d">
%s
    </div>
    <div class="submit-box" data-week="4" data-section="w4dict%d" data-scopes="w4ldq%d" data-label="Chép chính tả P%d">
      <div class="sb-lead">Điền xong hết thì bấm nộp để thầy ghi nhận nhé!</div>
      <div class="sb-row">
        <button class="submit-btn" type="button">Nộp bài Chép chính tả P%d</button>
        <button class="dl-reset" type="button">Làm lại</button>
        <button class="copy-btn" type="button" hidden>Sao chép bài làm</button>
        <span class="sb-status" aria-live="polite"></span>
      </div>
      <div class="sb-confirm" hidden>Còn <b class="sb-blank"></b> chỗ bỏ trống. Em vẫn muốn nộp?
        <button class="sb-yes" type="button">Vẫn nộp</button><button class="sb-no" type="button">Làm tiếp</button></div>
      <textarea class="sb-copytext" readonly hidden aria-label="Bài làm để gửi thầy"></textarea>
      <div class="sb-hist">
        <div class="sb-hist-title">Lịch sử nộp bài Chép chính tả P%d</div>
        <div class="sb-list"><p class="sb-empty">Đang tải lịch sử…</p></div>
      </div>
    </div>
    </details>''' % (AUD, p, DPN[p], len(segs), n, p, '\n'.join(seg_html), p, p, p, p, p))
    # sentence dictation: 6 sentences per part, 6–16 words, spread out
    good = [L for L in PL if 6 <= len(L['tx'].split()) <= 16 and '…' not in L['tx']]
    stepn = len(good) / 6
    for k in range(6):
        L = good[int(k * stepn + stepn / 2)]
        sent.append({'p': p, 'src': AUD, 't0': round(max(0, L['t0'] - 0.2), 2), 't1': round(L['t1'] + 0.35, 2), 'ref': L['tx']})

DH = ('\n    <h3 class="sec-h">Nghe chép chính tả</h3>\n    <div class="dl-lock"><b>Nộp bài Listening xong mới mở phần này nhé</b>, để không lộ đáp án.</div>\n'
      '    <div class="dl-body" hidden>\n'
      '    <div class="dl-tools"><span class="dl-tools-t">Tốc độ nghe:</span><button type="button" class="dl-rate on" data-rate="1">Bình thường</button><button type="button" class="dl-rate" data-rate="0.8">Chậm</button><span class="dl-st" aria-live="polite"></span></div>\n'
      '    <h4 class="dl-h">Bài 1 · Nghe điền từ <span>Part 1 · Part 2 · Part 3 · Part 4</span></h4>\n'
      '    <div class="dl-guide">Bấm mở từng Part. Bấm <b>Nghe đoạn này</b>, nghe bao nhiêu lần cũng được, rồi điền từ còn thiếu, viết đúng chính tả. <b>Làm xong Part nào thì nộp Part đó.</b></div>\n'
      + '\n'.join(dparts) + '\n'
      '    <h4 class="dl-h">Bài 2 · Nghe chép cả câu <span>%d câu · Part 1 đến Part 4</span></h4>\n' % len(sent) +
      '    <div class="dl-guide">Mỗi lần chỉ làm <b>1 câu</b>. Nghe rồi gõ lại nguyên câu, bấm <b>Enter</b> để kiểm tra. Chưa đúng thì máy chỉ cho em <b>thêm 1 từ tiếp theo</b>, em sửa rồi Enter tiếp. Đúng hết mới hiện cả câu và sang câu mới. Bấm phím <b>Shift</b> để nghe lại.</div>\n'
      '    <div class="ds-app" id="dsApp4" data-key="i8-ds-w4">\n'
      '      <div class="ds-top"><span class="ds-count">Câu 1/%d</span><span class="ds-src"></span><div class="ds-dots" aria-label="Chọn câu"></div></div>\n' % len(sent) +
      '      <div class="ds-btns"><button type="button" class="dl-play ds-play">▶ Nghe lại <kbd>Shift</kbd></button><button type="button" class="dl-play dl-slow ds-slow">Nghe chậm</button></div>\n'
      '      <textarea class="ds-in" rows="3" placeholder="Nghe rồi gõ lại cả câu ở đây… (Enter để kiểm tra)" aria-label="Chép câu" spellcheck="false" autocomplete="off"></textarea>\n'
      '      <div class="ds-res" aria-live="polite"></div>\n'
      '      <div class="ds-row-b"><button type="button" class="ds-check">Kiểm tra <kbd>Enter</kbd></button><button type="button" class="ds-next" hidden>Câu tiếp theo <kbd>Enter</kbd></button><span class="ds-score" aria-live="polite"></span></div>\n'
      '      <script type="application/json" class="ds-data">' + json.dumps(sent, ensure_ascii=False).replace('</', '<\\/') + '</script>\n'
      '    </div>\n    </div>\n  ')
open(REPO + '/js/html-dictation-w4.js', 'w').write(
    '/* Week 4 · Nghe chép chính tả · Cambridge 17 · Test 2 */\ndocument.getElementById("w4dictation").innerHTML=' + json.dumps(DH, ensure_ascii=False) + ';\n')

# ---------- practice (Practice → Listening) ----------
D = []
for i, it in enumerate(PR.P):
    p, tx, k, q, w, sm, a, st, note = it
    L = [x for x in lines if x['tx'] == tx]
    assert len(L) == 1, tx
    L = L[0]
    assert k in tx, k
    assert PR.plain(note).lower() == tx.lower(), (PR.plain(note), tx)
    D.append({'id': i + 1, 'p': p, 't0': round(max(0, L['t0'] - 0.2), 2), 't1': round(L['t1'] + 0.35, 2), 'tx': tx, 'k': k, 'q': q,
              'w': w, 'sm': sm, 'a': a, 'st': st, 'ps': PR.ps(note)})
open(REPO + '/js/practice-listening-w4.js', 'w').write(
    '/* Listening tuần 4 · Cambridge 17 · Test 2: dữ liệu cho Practice Listening (cùng định dạng với tuần 1). */\nwindow.I8_PRL_W4 = '
    + json.dumps({'D': D, 'pn': PR.PN}, ensure_ascii=False) + ';\n')

starts = [0]
for p in (2, 3, 4):
    starts.append(None)
json.dump({'EV': EV, 'n_lines': len(lines), 'n_sent': len(sent), 'D': len(D)}, open('build-out.json', 'w'), ensure_ascii=False)
print('lines', len(lines), 'sent', len(sent), 'practice', len(D))
print('EV', json.dumps(EV, ensure_ascii=False)[:400])
