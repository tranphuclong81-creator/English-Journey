/* ---------- Phòng thu của học sinh: thu giọng, đo đường ngữ điệu, so với giọng mẫu, giữ bản thu trên máy ----------
   Dùng chung cho rạp phim (js/class3d-film.js), xưởng phim và các trò luyện nói (js/arc-app.js).
   Bản thu chỉ nằm trong máy của học sinh (IndexedDB), không gửi đi đâu. Máy không có micrô thì mọi trò vẫn chơi được, chỉ thiếu phần nghe lại.
   window.I8_VOICE = { may, open, close, start, f0, tune, enc, dec, judge, db } */
(function(){
'use strict';
const SR = 16000, FPS = 20;
let off = false, stream = null, why = '';
/* trình duyệt có cho xin micrô không */
function may(){
  if(off || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return false;
  try{ const p = document.permissionsPolicy || document.featurePolicy; if(p && p.allowsFeature && !p.allowsFeature('microphone')) return false; }catch(e){}
  return true;
}
let asking = null;
function open(){
  if(stream && stream.getAudioTracks().some(t => t.readyState === 'live')) return Promise.resolve(stream);
  if(!may()) return Promise.reject(new Error('nomic'));
  if(asking) return asking;
  try{ if(navigator.audioSession) navigator.audioSession.type = 'play-and-record'; }catch(e){}
  return asking = navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 } }).then(s => { asking = null; return stream = s; }, e => { asking = null; why = e && e.name || 'err'; if(why !== 'NotReadableError') off = true; throw e; });
}
function close(){ if(stream){ stream.getTracks().forEach(t => t.stop()); stream = null; } try{ if(navigator.audioSession) navigator.audioSession.type = 'playback'; }catch(e){} }

/* thu thẳng từng mẫu âm: khớp giờ với phim chính xác, khỏi phải giải mã lại. Trả về {t0, at(), stop()} */
function start(ac, live){
  const src = ac.createMediaStreamSource(stream), node = ac.createScriptProcessor(2048, 1, 1), mute = ac.createGain(), rate = ac.sampleRate, k = rate / SR, out = [];
  mute.gain.value = 0; let t0 = null, pos = 0, last = 0, n = 0, on = true, tail = new Float32Array(0);
  node.onaudioprocess = e => {
    if(!on) return; const x = e.inputBuffer.getChannelData(0); if(t0 === null) t0 = Math.max(0, (e.playbackTime || ac.currentTime) - 2 * x.length / rate);
    /* hạ về 16 kHz: lấy trung bình các mẫu nằm trong mỗi ô */
    const y = new Float32Array(tail.length + x.length); y.set(tail); y.set(x, tail.length); const m = Math.floor((y.length - pos) / k), z = new Int16Array(Math.max(0, m)); let s2 = 0;
    for(let i = 0; i < m; i++){ const a = pos + i * k, i0 = Math.floor(a), i1 = Math.max(i0 + 1, Math.floor(a + k)); let s = 0, c = 0; for(let j = i0; j < i1 && j < y.length; j++){ s += y[j]; c++; } s = c ? s / c : 0; s2 += s * s; z[i] = Math.max(-1, Math.min(1, s)) * 32767; }
    const used = pos + m * k, cut = Math.min(y.length, Math.floor(used)); tail = y.slice(cut); pos = used - cut; out.push(z); n += z.length;
    if(live) live(z, Math.sqrt(s2 / Math.max(1, m)), n);
  };
  src.connect(node); node.connect(mute); mute.connect(ac.destination);
  const all = () => { const a = new Int16Array(n); let o = 0; for(const z of out){ a.set(z, o); o += z.length; } return a; };
  return { get t0(){ return t0; }, get n(){ return n; }, pcm: all, stop(){ on = false; try{ src.disconnect(); node.disconnect(); mute.disconnect(); }catch(e){} return all(); } };
}

/* ---- cao độ: tự tương quan ở 8 kHz, 20 khung mỗi giây ---- */
function f0(pcm, sr){
  sr = sr || SR; const d = Math.max(1, Math.round(sr / 8000)), n = Math.floor(pcm.length / d), x = new Float32Array(n), S = sr / d; const q = pcm instanceof Int16Array ? 32768 : 1;
  for(let i = 0; i < n; i++){ let s = 0; for(let j = 0; j < d; j++) s += pcm[i * d + j]; x[i] = s / d / q; }
  const N = Math.round(S * .05), lo = Math.floor(S / 440), hi = Math.ceil(S / 72), hop = S / FPS, F = [], E = [];
  for(let c = hop / 2; c < n; c += hop){
    const a = Math.round(c - (N + hi) / 2); let e = 0, m = 0, k = 0;
    for(let i = 0; i < N; i++){ const v = x[a + i] || 0; m += v; } m /= N; for(let i = 0; i < N; i++){ const v = (x[a + i] || 0) - m; e += v * v; } E.push(Math.sqrt(e / N));
    if(Math.sqrt(e / N) < .006 || a < 0 || a + N + hi >= n){ F.push(0); continue; }
    const r = new Float32Array(hi + 2); let best = 0; for(let l = lo - 1; l <= hi + 1; l++){ let s = 0, e2 = 0; for(let i = 0; i < N; i++){ const u = x[a + i] - m, w = x[a + i + l] - m; s += u * w; e2 += w * w; } r[l] = s / Math.sqrt(e * e2 + 1e-9); if(l >= lo && l <= hi && r[l] > best) best = r[l]; }
    if(best < .5){ F.push(0); continue; }
    for(let l = lo; l <= hi; l++) if(r[l] > .88 * best && r[l] >= r[l - 1] && r[l] >= r[l + 1]){ k = l; break; }
    if(!k){ F.push(0); continue; } const p = r[k - 1], g = r[k], h = r[k + 1], dd = p - 2 * g + h; F.push(S / (k + (dd ? .5 * (p - h) / dd : 0)));
  }
  return { f: F, e: E };
}
const med = a => { const b = a.slice().sort((x, y) => x - y); return b.length ? b[b.length >> 1] : 0; }, pct = (a, p) => { const b = a.slice().sort((x, y) => x - y); return b[Math.min(b.length - 1, Math.floor(p * b.length))]; };
/* đổi ra nửa cung so với giọng thường của chính người đó; bỏ khung nhảy quãng tám; null là chỗ không có thanh */
function tune(F, base){
  const v = F.f.filter(x => x > 0); if(v.length < 4) return F.f.map(() => null); const m = base || med(v); let o = F.f.map(x => x > 0 ? 12 * Math.log2(x / m) : null);
  o = o.map(x => x === null || Math.abs(x) > 13 ? null : x); return o.map((x, i) => { if(x === null) return null; const w = [o[i - 1], x, o[i + 1]].filter(z => z !== null && z !== undefined); return w.length === 1 && o[i - 1] === null && o[i + 1] === null ? null : med(w); });
}
/* đường mẫu ghi gọn: mỗi khung một chữ, '-' là không có thanh, bước nửa của nửa cung */
const AB = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
const enc = o => o.map(x => x === null ? '-' : AB[Math.max(0, Math.min(51, Math.round(x * 2) + 26))]).join(''), dec = s => [...s].map(c => c === '-' ? null : (AB.indexOf(c) - 26) / 2);
/* bỏ hai đầu lặng rồi co về cùng số điểm */
function norm(o, n){ let a = o.findIndex(x => x !== null), b = o.length - 1; if(a < 0) return null; while(o[b] === null) b--; const q = o.slice(a, b + 1); let l = q[0]; const f = q.map(x => x); for(let i = 0; i < f.length; i++) if(f[i] === null){ let j = i; while(f[j] === null) j++; for(let k = i; k < j; k++) f[k] = l + (f[j] - l) * (k - i + 1) / (j - i + 1); i = j; l = f[j]; } else l = f[i];
  const r = []; for(let i = 0; i < n; i++){ const u = i / (n - 1) * (f.length - 1), k = Math.floor(u); r.push(f[k] + ((f[k + 1] === undefined ? f[k] : f[k + 1]) - f[k]) * (u - k)); } r.a = a; r.b = b; return r; }
const range = o => { const v = o.filter(x => x !== null); return v.length < 4 ? 0 : pct(v, .92) - pct(v, .08); };
/* cuối câu đi lên hay đi xuống: so đoạn cuối với đoạn ngay trước nó */
function end(o){ const v = o.filter(x => x !== null); if(v.length < 5) return 0; const t = v.slice(-3), p = v.slice(-8, -3); return t.reduce((a, b) => a + b, 0) / t.length - p.reduce((a, b) => a + b, 0) / p.length; }
/* so một câu của em với giọng mẫu. mdl: đường mẫu; pcm: tiếng của em; len: câu mẫu dài mấy giây. Điểm 0 đến 100, lời khuyên bằng tiếng Việt */
function judge(mdl, pcm, len, o){
  o = o || {}; const F = f0(pcm), T = tune(F), M = typeof mdl === 'string' ? dec(mdl) : mdl, v = T.filter(x => x !== null).length / FPS, mv = M.filter(x => x !== null).length / FPS, R = { T: T, M: M, score: 0, said: false, tip: '', kind: '' };
  const loud = F.e.filter(x => x > .012).length / FPS; if(v < Math.min(.25, mv * .35) || loud < .2){ R.tip = 'Máy chưa nghe thấy giọng em. Nói to hơn một chút, gần micrô hơn.'; R.kind = 'none'; return R; }
  R.said = true; const a = norm(M, 32), b = norm(T, 32); if(!a || !b){ R.score = 70; R.kind = 'free'; R.tip = 'Đã thu được giọng em.'; R.end = 1; R.range = 1; R.corr = 0; return R; }
  const mean = z => z.reduce((p, q) => p + q, 0) / z.length, ma = mean(a), mb = mean(b); let best = -1;
  for(let sh = -3; sh <= 3; sh++){ let s = 0, x = 0, y = 0; for(let i = 0; i < 32; i++){ const j = i + sh; if(j < 0 || j > 31) continue; const p = a[i] - ma, q = b[j] - mb; s += p * q; x += p * p; y += q * q; } best = Math.max(best, s / Math.sqrt(x * y + 1e-6)); }
  const ra = Math.max(2, range(M)), rb = range(T), k = rb / ra, ea = end(M), eb = end(T), sec = (b.b - b.a) / FPS, L = (a.b - a.a) / FPS;
  const sc = Math.max(0, Math.min(1, (best + .1) / .75)), sr = Math.max(0, Math.min(1, (k - .2) / .55)), wantUp = o.tn === 'r' || !o.tn && ea > 1.4, wantDn = o.tn === 'f' || !o.tn && ea < -1.4, se = wantUp ? (eb > .5 ? 1 : eb > -.4 ? .5 : 0) : wantDn ? (eb < -.3 ? 1 : eb < .7 ? .6 : 0) : .8, sl = sec < L * .45 ? .3 : sec > L * 2 ? .5 : 1;
  R.score = Math.round(100 * (.4 * sc + .3 * sr + .2 * se + .1 * sl)); R.range = k; R.corr = best; R.end = se; R.up = wantUp; R.dn = wantDn;
  if(sl < .4){ R.kind = 'short'; R.tip = 'Em mới nói được một phần câu. Nói hết câu nhé.'; }
  else if(k < .55){ R.kind = 'flat'; R.tip = 'Giọng còn phẳng. Đẩy cao hơn ở chữ ' + (o.peak ? '“' + o.peak + '”' : 'được nhấn') + ' rồi thả xuống.'; }
  else if(se === 0){ R.kind = 'end'; R.tip = wantUp ? 'Cuối câu này lên giọng, như đang hỏi.' : 'Cuối câu này xuống giọng, để người nghe biết em nói xong.'; }
  else if(sc < .45){ R.kind = 'shape'; R.tip = o.peak ? 'Nhấn mạnh nhất ở chữ “' + o.peak + '”, các chữ khác nói nhẹ.' : 'Nghe lại chỗ lên và chỗ xuống của câu mẫu.'; }
  else if(R.score >= 78){ R.kind = 'top'; R.tip = 'Rất giống người thật nói!'; }
  else{ R.kind = 'ok'; R.tip = 'Đúng điệu rồi. Thử nhấn mạnh hơn nữa xem.'; }
  return R;
}

/* ---- kho bản thu trên máy ---- */
let dbp = null; const mem = new Map();
function db(){ return dbp || (dbp = new Promise((ok, no) => { let r; try{ r = indexedDB.open('i8-voice', 1); }catch(e){ return no(e); } r.onupgradeneeded = () => { const d = r.result; d.createObjectStore('meta', { keyPath: 'id' }); d.createObjectStore('pcm'); }; r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); r.onblocked = () => no(new Error('blocked')); })); }
const tx = (m, f) => db().then(d => new Promise((ok, no) => { const t = d.transaction(['meta', 'pcm'], m); let v; const r = f(t.objectStore('meta'), t.objectStore('pcm')); if(r) r.onsuccess = () => { v = r.result; }; t.oncomplete = () => ok(v); t.onerror = t.onabort = () => no(t.error || new Error('idb')); }));
/* mỗi bản: {id, u: tài khoản, k: 'dub'|'studio'|'talk', ref, nm, at, ...}; tiếng để riêng cho danh sách mở nhanh */
const store = {
  put(m, pcm){ m.id = m.id || Date.now().toString(36) + Math.random().toString(36).slice(2, 6); m.at = m.at || Date.now(); m.n = pcm ? pcm.length : 0;
    return tx('readwrite', (a, b) => { a.put(m); if(pcm) b.put(pcm.buffer.slice(pcm.byteOffset, pcm.byteOffset + pcm.byteLength), m.id); }).catch(() => { mem.set(m.id, [m, pcm]); }).then(() => store.trim(m.u, m.k)).then(() => m); },
  list(u, k){ return tx('readonly', a => a.getAll()).catch(() => []).then(L => { for(const [m] of mem.values()) L.push(m); return L.filter(m => m.u === u && (!k || m.k === k)).sort((a, b) => b.at - a.at); }); },
  pcm(id){ if(mem.has(id)) return Promise.resolve(mem.get(id)[1]); return tx('readonly', (a, b) => b.get(id)).then(b => b ? new Int16Array(b) : null, () => null); },
  del(id){ mem.delete(id); return tx('readwrite', (a, b) => { a.delete(id); b.delete(id); }).catch(() => {}); },
  /* giữ 20 phim gần nhất mỗi loại: phim cũ hơn mất tiếng để khỏi đầy máy, vẫn còn dòng lịch sử; tối đa 200 dòng */
  trim(u, k){ return store.list(u, k).then(L => { const old = L.filter(m => m.n && !m.fav).slice(20), gone = L.slice(200); return Promise.all(old.map(m => { m.n = 0; return tx('readwrite', (a, b) => { a.put(m); b.delete(m.id); }).catch(() => {}); }).concat(gone.map(m => store.del(m.id)))); }); } };
/* mẫu 16 bit → đoạn tiếng phát được, to vừa phải */
function buffer(ac, pcm, a, b, g){ const i0 = Math.max(0, Math.round((a || 0) * SR)), i1 = Math.min(pcm.length, b === undefined ? pcm.length : Math.round(b * SR)), n = Math.max(1, i1 - i0), B = ac.createBuffer(1, n, SR), d = B.getChannelData(0); let e = 0, c = 0; for(let i = 0; i < n; i++){ const v = (pcm[i0 + i] || 0) / 32768; d[i] = v; if(v > .015 || v < -.015){ e += v * v; c++; } }
  if(g !== 0){ const r = c > SR * .05 ? Math.min(6, .16 / Math.sqrt(e / c)) : 1; for(let i = 0; i < n; i++){ const v = d[i] * r; d[i] = Math.abs(v) > .75 ? Math.sign(v) * (.75 + .2 * Math.tanh((Math.abs(v) - .75) / .2)) : v; } } const f = Math.min(160, n >> 2); for(let i = 0; i < f; i++){ d[i] *= i / f; d[n - 1 - i] *= i / f; } return B; }
/* lỗi tiếng Anh hay gặp của người Việt: chỉ nhắc, không trừ điểm */
const SLIP = [[/(^|[\s"'(])i(?=[\s',.!?])/g, 'Chữ “I” (tôi) luôn viết hoa.'], [/\b(more|most) (better|worse|bigger|smaller|easier|faster|happier|cheaper)\b/i, '“$2” đã là so sánh hơn rồi, bỏ “$1”.'], [/\bpeoples\b/i, '“people” đã là số nhiều, không thêm s.'], [/\b(informations|advices|furnitures|homeworks|equipments|luggages|knowledges)\b/i, '“$1”: danh từ này không đếm được, bỏ s.'], [/\b(he|she|it) (don't|have|go|want|like|need|say|live|work|make|do)\b/i, 'Sau “$1” ở hiện tại, động từ thêm s: xem lại “$1 $2”.'], [/\b(they|we|you) (was|is|has|does)\b/i, 'Xem lại “$1 $2”: chủ ngữ số nhiều.'], [/\b(very) (like|love|want|hate|enjoy)\b/i, 'Viết “$2 … very much” hoặc “really $2”, không viết “very $2”.'], [/\balthough\b[^.!?]*,\s*but\b/i, 'Có “although” rồi thì bỏ “but”.'], [/(?:^|[.!?]\s+)because\b[^.!?]*,\s*so\b/i, 'Có “because” rồi thì bỏ “so”.'], [/\baccording to me\b/i, 'Viết “In my opinion”, không viết “According to me”.'], [/\ba ([aeio]\w+)/i, 'Trước nguyên âm dùng “an”: “an $1”.'], [/\ban ([bcdfgjklmnpqrstvwxyz]\w+)/i, 'Trước phụ âm dùng “a”: “a $1”.'], [/\b(can|could|will|would|should|must|might) (\w+ed|to \w+|\w+ing)\b/i, 'Sau “$1” dùng động từ nguyên mẫu, không phải “$2”.'], [/\b(didn't|did not|doesn't|don't) (\w+ed|went|saw|came|took|had|was|were|got|made|found|ate)\b/i, 'Sau “$1” dùng động từ nguyên mẫu, không phải “$2”.'], [/\bin (monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/i, 'Với thứ trong tuần dùng “on $1”.'], [/\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|english|vietnamese)\b/, '“$1” phải viết hoa chữ đầu.'], [/\bdiscuss about\b/i, '“discuss” đi thẳng với điều được bàn, bỏ “about”.'], [/\b(one|two|three|four|five|many|several) ((?:wo)?man|child|person|day|hour|friend|house|animal|student|year|teacher|thing|place|problem|country|city|book|car|dog|cat)\b(?!-)/i, 'Sau “$1” danh từ cần ở số nhiều: xem lại “$2”.'], [/\s([,.!?])/, 'Dấu câu dính liền chữ trước, không có dấu cách ở trước.'], [/[,.!?](?=[A-Za-z])/, 'Sau dấu câu cần một dấu cách.']];
/* chữ kết thúc bằng -ed, -ing nhưng là động từ nguyên mẫu */
const BARE = /^(need|feed|speed|bleed|breed|proceed|exceed|succeed|seed|weed|bed|wed|shed|bring|sing|ring|swing|sting|cling|fling|string|spring|wing|to)$/i;
/* đứng trước he/she/it thì động từ sau đó để nguyên: Does she like, let it go, will he go */
const PRE = /\b(does|did|do|will|would|can|could|should|must|may|might|shall|let|make|made|makes|making|help|helped|see|saw|watch|hear|heard|if only|doesn't|didn't|won't|can't|couldn't|wouldn't|shouldn't|isn't|suggest|recommend|insist that)\s+(\w+ and )?$/i;
function slips(t){
  t = String(t || '').replace(/[’‘]/g, "'"); const o = [];
  const q = t.replace(/\b([ap])\.m\.?/gi, '$1m').replace(/\b(e\.g|i\.e|U\.S|U\.K)\.?/g, 'eg').replace(/\s*(\.{2,}|…)\s*/g, ', ').replace(/\b(Mr|Mrs|Ms|Dr|St|No)\.\s/g, '$1 ');
  SLIP.forEach(([re, m]) => {
    const R = new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g'); let k;
    while((k = R.exec(q))){
      const a = k[1] || '', b = k[2] || '', pre = q.slice(0, k.index); if(!k[0]) { R.lastIndex++; continue; }
      if(/an \$1/.test(m) && /^(one|once|u|eu)/i.test(a)) continue;
      if(/“a \$1/.test(m) && (/^h/i.test(a) || /^[A-Z]{2,}/.test(a))) continue;
      if(/số nhiều: xem/.test(m) && /^one$/i.test(a)) continue;
      if(/nguyên mẫu/.test(m) && BARE.test(b.split(' ')[0]) && !/^to /i.test(b)) continue;
      if(/thêm s: xem/.test(m) && (PRE.test(pre) || /\b(and|to|for)\s+$/i.test(pre) && !/don't/i.test(b))) continue;
      if(/chủ ngữ số nhiều/.test(m) && /\b(of|about|with|for|behind|between|to|like)\s+$/i.test(pre)) continue;
      o.push(m.replace(/\$1/g, a).replace(/\$2/g, b)); break;
    }
  });
  if(/[.!?]\s+[a-z]/.test(q)) o.push('Đầu câu mới viết hoa.');
  if(t && !/[.!?"”…]\s*$/.test(t.trim())) o.push('Câu cuối còn thiếu dấu chấm.');
  return o.slice(0, 5);
}
window.I8_VOICE = { slips, SR, FPS, may, open, close, start, f0, tune, enc, dec, norm, range, end, judge, store, buffer, get on(){ return !!stream; }, get why(){ return why; } };
})();
