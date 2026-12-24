# Nối khu trò chơi vào js/kho-index.js, kho-app.js, kho-quests.js. Chạy lại được nhiều lần (bắt đầu từ bản gốc trong repo).
import json,re,os,sys
W=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../..');O=sys.argv[1]  # O: thư mục web gốc
rd=lambda f,b=O:open(b+'/'+f,encoding='utf8').read()
def wr(f,s): open(W+'/'+f,'w',encoding='utf8').write(s)
def sub(s,a,b,n=1):
    assert s.count(a)==n,(s.count(a),a[:90]); return s.replace(a,b)
E=json.load(open(W+'/lab/arc/all.json',encoding='utf8'));PL=rd('js/play-data.js',W);PD=json.loads(PL[PL.index('['):PL.rindex(']')+1])
GM=dict(N=['Noisy Phone','Điện thoại ồn ào','Nghe điện thoại từ chỗ ồn, ghi vào phiếu'],D=['Dub It!','Lồng tiếng phim','Chọn vai, thu giọng, xem lại phim của mình'],B=['Room Builder','Nghe rồi xếp phòng','Nghe tả căn phòng, đặt đồ đúng chỗ'],
 T=['Rise or Fall?','Lên hay xuống giọng','Nghe cuối câu: giọng đi lên hay đi xuống'],Y=['Stress Tap','Bấm chữ được nhấn','Tìm chữ người nói nhấn mạnh nhất'],M=['Match the Tune','Đường nào là câu này','Chọn đường lên xuống khớp với giọng'],Z=['Same Words','Cùng chữ, khác ý','Nhấn chữ khác thì ý khác'],V=['Tune Bird','Chim bay theo giọng','Nói lên xuống đúng để chim bay qua vòng'],J=['Quick Reply','Đáp lại cho hợp','Nghe một câu, chọn câu đáp tự nhiên nhất'],U=['Burger Answers','Burger trả lời','Xếp câu trả lời Speaking: ý, lý do, ví dụ'],K=['Balloon Talk','Khinh khí cầu','Nói 1 đến 2 phút như Part 2'],
 W=['Word Chain','Nghe rồi ghép','Nghe một câu, ghép lại từng chữ'],O=['Spot the Fake','Nghe bắt chữ sai','Tìm chữ trong bài khác với băng'],
 S=['Sentence Train','Đoàn tàu câu','Ghép toa thành câu đúng'],H=['Mistake Hunter','Thợ săn lỗi','Tìm và sửa lỗi trong bài viết'],G=['Draw the Graph','Vẽ theo lời','Đọc lời tả rồi kéo biểu đồ'],C=['Word Catch','Hứng từ','Thả từ rơi vào đúng rổ'],
 F=['Flash Reading','Đọc chớp','Đọc nhanh theo cụm rồi trả lời'],P=['Word Twins','Cặp đồng nghĩa','Ghép hai cách nói cùng một ý'],Q=['Three Clues','Ba gợi ý','Đoán từ, càng ít gợi ý càng nhiều sao'],X=['Crossword','Ô chữ','Giải ô chữ theo chủ đề'],
 E=['Story Dice','Xúc xắc kể chuyện','Lăn 5 viên, viết câu chuyện của em'],I=['Mad Inventor','Phát minh kỳ quặc','Quay 3 ô, nghĩ ra món đồ chưa ai có'],A=['What Next?','Rồi sao nữa?','Nhìn một cảnh phim, viết đoạn tiếp theo'],p=['Picture Maker','Viết câu ra tranh','Gõ câu tiếng Anh, tranh tự hiện ra'],c=['Comic Maker','Làm truyện tranh','Chọn nhân vật, viết lời, ra truyện 4 khung'],d=['Crazy Debate','Tranh luận vui','Chọn phe rồi đáp trả đối thủ 3 hiệp'],a=['Talk to an Alien','Tả cho người lạ hiểu','Tả một thứ mà không được dùng chữ cấm'],f=['Film Studio','Xưởng phim của em','Tự viết lời, chọn diễn viên, thu giọng rồi quay thành phim'])
GRP=[['Speak','Nói và ngữ điệu','s','DTYMZVJUK'],['Listen','Nghe','l','NBWO'],['Write','Viết','w','SHGC'],['Read','Đọc và từ vựng','r','FPQX'],['Create','Sáng tạo','c','fpcdaEIA']]
ORD=''.join(g[3] for g in GRP)
s=rd('js/kho-index.js');i=s.index('"g":[[');d=json.JSONDecoder();old,n=d.raw_decode(s[i+4:]);j=i+4+n;assert s[j:j+6]==',"gm":';_,n2=d.raw_decode(s[j+6:]);k=j+6+n2
g=[e for e in old]+[[e['id'],'dub','',e['lv'],e['m'],e['nm'],len({l['w'] for l in e['L']}) and sum(l['w']=='A' for l in e['L'])] for e in PD if e['y']=='dub' and int(e['id'][1:])>12]
cnt=lambda e:{'hunt':lambda:len([1 for m in re.findall(r'\{([^}]*)\}',' '.join(e['i'][0]['p'])) ]),'spot':lambda:sum(o['n'] for o in e['i']),'burger':lambda:3*len(e['i']),'talk':lambda:5,'dice':lambda:7,'invent':lambda:5,'next':lambda:3,'paint':lambda:6,'comic':lambda:7,'debate':lambda:12}.get(e['y'],lambda:len(e['i']))()
g+=[[e['id'],e['y'],'',e['lv'],e['m'],e['nm'],cnt(e)] for e in E]
g+=[['f0%d'%(i+1),'film','',l,m,n,5] for i,(n,l,m) in enumerate([('Nice to Meet You',1,10),('The Worst Hotel',1,10),('I Can Explain',2,12),('Breaking News',2,12),('Convince Me',3,14),('The Twist',3,14)])]
g.sort(key=lambda e:(ORD.index(e[0][0]),e[0]));has={e[0][0] for e in g};gm={k:GM[k] for k in ORD if k in has}
s=s[:i]+'"g":'+json.dumps(g,ensure_ascii=False,separators=(',',':'))+',"gm":'+json.dumps(gm,ensure_ascii=False,separators=(',',':'))+',"gs":'+json.dumps([[a,b,c,''.join(x for x in q if x in has)] for a,b,c,q in GRP],ensure_ascii=False,separators=(',',':'))+s[k:]
ty={e['y']:[GM[e['id'][0]][1],GM[e['id'][0]][0]] for e in E};s=sub(s,'"t":{','"t":{'+json.dumps(ty,ensure_ascii=False,separators=(',',':'))[1:-1]+',');wr('js/kho-index.js',s)
a=rd('js/kho-app.js')
a=sub(a,"tabOf = id => BY[id] && BY[id].g ? 'G' : id[0], isL","GS = IX.gs || [], GSK = k => { const g = GS.find(z => z[3].includes(k)); return g ? g[2] : 'l'; }, tabOf = id => BY[id] && BY[id].g ? 'G' : id[0], isL")
a=sub(a,"SK = id => id[0] === 'R' ? 'r' : 'l';","SK = id => BY[id] && BY[id].g ? (k => k === 'c' ? 'w' : k)(GSK(id[0])) : id[0] === 'R' ? 'r' : 'l';")
a=sub(a,"/* dữ liệu trò chơi tải riêng, chỉ khi mở */","/* dữ liệu trò chơi tải riêng, chỉ khi mở */\nconst isArc = e => e.g && !/^(phone|dub|room|film)$/.test(e.y); let artP = null;\nconst css1 = f => { if(document.querySelector('link[data-k=\"' + f + '\"]')) return; const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = BASE + 'css/' + f; l.dataset.k = f; document.head.appendChild(l); };\nfunction adata(){ css1('arc.css'); return Promise.all([script1('arc-data.js', () => window.I8_ARC_DATA), script1('arc-art.js', () => window.I8_ARCART), script1('voice-lab.js', () => window.I8_VOICE), script1('arc-app.js', () => window.I8_ARC).then(() => script1('arc-app2.js', () => window.I8_ARC && I8_ARC.G && I8_ARC.G.tone)).then(() => script1('arc-draw.js', () => window.I8_DRAW)).then(() => script1('arc-app3.js', () => window.I8_ARC && I8_ARC.G.paint))]).then(() => { D = D || {}; D.by = D.by || {}; I8_ARC_DATA.forEach(e => D.by[e.id] = e); I8_ARC.uid = me || 'x'; return D; }); }\nconst art = () => artP || (artP = script1('arc-art.js', () => window.I8_ARCART).catch(() => { artP = null; }));\nfunction pict(k, c){ if(/[NDB]/.test(k)){ const im = $c('img', c); im.src = pic(k); im.alt = ''; im.loading = 'lazy'; return im; } const d = $c('span', c + ' sv'); art().then(() => { if(window.I8_ARCART) d.innerHTML = I8_ARCART.pic(k === 'f' ? '$' : k); }); return d; }")
a=sub(a,"D = window.I8_KHO_DATA; D.by = {};","{ const o = D && D.by; D = window.I8_KHO_DATA; D.by = o || {}; }")
a=sub(a,"if('NDB'.includes(sk)) sk = 'G'; S = { home: 1, sk: sk };","let gk = ''; if(sk[0] === '@'){ gk = sk[1]; sk = 'G'; } else if(sk !== 'G' && GK.includes(sk)){ gk = sk; sk = 'G'; } S = { home: 1, sk: sk, gk: gk, f: gf || '' };")
a=sub(a,"function home(sk){","function home(sk, gf){")
a=sub(a,"e.stopPropagation(); if(S && !S.home) home(tabOf(S.e.id)); else close();","e.stopPropagation(); if(S && !S.home) home(BY[S.e.id].g ? '@' + S.e.id[0] : tabOf(S.e.id)); else if(S && S.gk) home('G'); else close();")
a=sub(a,"if(sk === 'G') return games(w);","if(sk === 'G') return gk ? game(w, gk) : games(w);")
i=a.index("function games(w){");j=a.index("function gchip(e){")
a=a[:i]+"""function games(w){
  const cur = S.f || '', mk = $c('div', 'gm-all'), bar = $c('div', 'gm-f'); w.append(bar, mk); if(own) w.appendChild(teacher());
  const F = [['', 'All games']].concat(GS.map(g => [g[2], g[0]])), draw = f => { S.f = f; [...bar.children].forEach((b, i) => { b.classList.toggle('on', F[i][0] === f); b.setAttribute('aria-pressed', F[i][0] === f); }); mk.textContent = ''; GS.filter(g => !f || g[2] === f).forEach(g => { const s = $c('section', 'gm-s k-' + g[2]), h = $c('div', 'kh-sh'); h.append($c('strong', null, g[0]), $c('span', null, g[1])); const r = $c('div', 'gm-r'); s.append(h, r); [...g[3]].filter(k => GK.includes(k)).forEach(k => r.appendChild(gcard(k))); mk.appendChild(s); }); };
  F.forEach(([k, n]) => bar.appendChild(btn('gm-fb', n, () => draw(k)))); draw(cur);
  const n = gnext(), go = btn('kh-go', null, () => open(n.id)); go.append((gcount() >= GX.length ? 'Play again: ' : 'Next: ') + n.id + ' · ' + n.nm); foot.appendChild(go); main.scrollTop = 0;
}
function gcard(k){ const L = GX.filter(e => e.id[0] === k), c = gcount(k), b = btn('gm-c' + (c === L.length ? ' ok' : ''), null, () => home('@' + k)), t = $c('span', 'gm-t'), p = $c('span', 'gm-pr'); t.append($c('b', null, GM[k][0]), $c('small', null, GM[k][1])); L.forEach(e => p.appendChild($c('i', done(e.id) ? 'on' : null))); t.appendChild(p); b.append(pict(k, 'gm-i'), t); b.setAttribute('aria-label', GM[k][0] + ', ' + c + ' of ' + L.length + ' done'); return b; }
/* một trò: tranh, cách chơi, các màn */
function game(w, k){
  const L = GX.filter(e => e.id[0] === k), c = gcount(k); const bk = btn('gm-bk', null, () => home('G')); bk.append(ic('back'), 'All games'); w.appendChild(bk); const r = $c('section', 'kh-set gm' + (c === L.length ? ' ok' : '')), b = $c('div', 'gm-b'), hd = $c('div', 'kh-sh'); hd.append($c('strong', null, GM[k][0]), $c('span', null, GM[k][1])); b.append(hd, $c('p', 'gm-d', GM[k][2])); const g = $c('div', 'kh-g'); L.forEach(e => g.appendChild(gchip(e))); b.appendChild(g); r.append(pict(k, 'gm-p'), b); w.appendChild(r);
  const n = gnext(k), go = btn('kh-go', null, () => open(n.id)); go.append((c >= L.length ? 'Play again: ' : 'Next: ') + n.id + ' · ' + n.nm); foot.appendChild(go); main.scrollTop = 0;
}
"""+a[j:]
a=sub(a,"(BY[id].g ? gdata() : data()).then(","(isArc(BY[id]) ? adata() : BY[id].g ? gdata() : data()).then(")
a=sub(a,"if(/^[DB]/.test(id)) return go3d(id);","if(/^[DBf]/.test(id)) return go3d(id);")
a=sub(a,"const actName = e => e.g || e.y === 'phone' ? 'Điện thoại ồn ào' :","const actName = e => BY[e.id] && BY[e.id].g ? GM[e.id[0]][1] :")
a=sub(a,"function play(id){\n","""function playArc(id){
  const e = D.by[id]; S = { e: e, v: [], n: 1, t0: Date.now(), row: [], st: [], arc: 1 }; emit('i8:kho-ex', { id: id }); try{ I8_ACT.practice('kho' + SK(id), GM[id[0]][1]); }catch(x){}
  top.textContent = ''; const bk = btn('kh-x', null, () => home('@' + id[0])); bk.appendChild(ic('back')); bk.setAttribute('aria-label', 'All levels'); const h = $c('div', 'kh-ti'); h.append($c('strong', null, GM[id[0]][0]), $c('span', null, e.nm)); const x = btn('kh-x', null, close); x.appendChild(ic('x')); x.setAttribute('aria-label', 'Close'); top.append(bk, $c('b', 'kh-code a-' + GSK(id[0]), id), h, x);
  delete main.dataset.side; const b = P[id]; S.pk = I8_ARC.mount(main, foot, e, { base: BASE, own: own, best: b && b.t ? b : null, report: (got, tot, z, f) => { const ok = got / tot >= PASS; if(own || !z.slow){ if(z.slow || !ok) report(id, got, tot, { s: 0, first: true }, f); return () => {}; } return report(id, got, tot, { s: z.s, first: true }, f); }, next: () => { const n = nextAfter(id); return n && n.id !== id ? n : null; }, open: open }); S.arc1 = 1;
}
function play(id){
  if(isArc(BY[id])) return playArc(id);
""")
a=sub(a,"const bk = btn('kh-x', null, () => home(tabOf(id)));","const bk = btn('kh-x', null, () => home(BY[id].g ? '@' + id[0] : tabOf(id)));")
a=sub(a,"emit('i8:sysact', { k: 'practice', t: 'l', n: Math.max(5, tot)","emit('i8:sysact', { k: 'practice', t: SK(id), n: Math.max(5, tot)")
a=sub(a,"I8_ACT.done('khol', GM[id[0]][1]);","I8_ACT.done('kho' + SK(id), GM[id[0]][1]);")
i=a.index("/* hàng tranh ba trò chơi");j=a.index("function card(){")
a=a[:i]+"""/* hàng trò chơi ở trang Practice: trò của kỹ năng đang xem đứng trước, cuối hàng là nút xem hết */
function tiles(hide, sk){
  if(!GK.length || !cardEl) return; if(!gameEl){ gameEl = $c('section', 'kho-games'); gameEl.setAttribute('data-ugc', '1'); cardEl.after(gameEl); } gameEl.hidden = hide; if(hide) return; const key = GK.map(k => gcount(k)).join() + own + sk; if(gameEl.dataset.k === key) return; gameEl.dataset.k = key; gameEl.textContent = '';
  const PICK = { R: 'FPQXEDK', L: 'DNWTBOV', W: 'fpcSHG' }[sk] || GK.join(''), h = $c('div', 'kg-h'); h.append($c('h3', null, 'Games'), btn('kg-all', 'See all ' + GK.length + ' games', () => home('G'))); gameEl.appendChild(h); const r = $c('div', 'kg-r'); gameEl.appendChild(r);
  [...PICK].filter(k => GK.includes(k)).slice(0, 6).forEach(k => { const n = gnext(k), L = GX.filter(e => e.id[0] === k), b = btn('kg', null, () => gcount(k) >= L.length ? home('@' + k) : open(n.id)), t = $c('span', 'kg-t'); t.append($c('b', null, GM[k][0]), $c('span', null, GM[k][1])); const c = $c('i', null, gcount(k) + '/' + L.length); b.append(pict(k, 'kg-p'), t, c); b.setAttribute('aria-label', GM[k][0] + ', ' + gcount(k) + ' of ' + L.length + ' done'); r.appendChild(b); });
}
"""+a[j:]
a=sub(a,"cardEl.hidden = wr || playing; tiles(cardEl.hidden);","const pw = wr && (() => { const h = document.getElementById('practiceHostW'); return !!h && !h.hidden && !h.querySelector('.pr-back'); })(); cardEl.hidden = wr || playing; tiles(playing || wr && !pw, wr ? 'W' : sk);")
a=sub(a,"gnext: gnext, report: report,","gnext: gnext, report: report, art: pict, gs: GS, me: () => me,")
wr('js/kho-app.js',a)
q=rd('js/kho-quests.js')
q=sub(q,"const sk = i => i[0] === 'R' ? 'R' : 'L', GN = { N: '6 cuộc gọi từ chỗ ồn', D: '6 phim ngắn', B: '6 căn phòng' };","const sk = i => BY[i] && BY[i].g ? ((IX.gs || []).find(g => g[3].includes(i[0])) || [0, 0, 'l'])[2] === 'r' ? 'R' : /[NBWOTYMZDJ]/.test(i[0]) ? 'L' : '' : i[0] === 'R' ? 'R' : 'L', GN = Object.fromEntries(Object.keys(IX.gm).map(k => [k, ({ N: '6 cuộc gọi từ chỗ ồn', B: '6 căn phòng', D: GX.filter(e => e.id[0] === 'D').length + ' phim lồng tiếng' })[k] || 'Xong cả ' + GX.filter(e => e.id[0] === k).length + ' màn']));")
q=sub(q,"([RLNDB]\\d\\d)$","([A-Za-z]\\d\\d)$")
q=sub(q,"/* trò chơi: điện thoại và xếp phòng tính là luyện nghe */","/* trò chơi: trò nghe tính là Listening, trò đọc và từ vựng tính là Reading, trò viết và nói thì không tính vào hai kỹ năng này */")
wr('js/kho-quests.js',q)
print(len(g),'màn',len(gm),'trò')
