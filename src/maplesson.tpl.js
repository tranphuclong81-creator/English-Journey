/* ---------- Luyện tập Listening · Map · __TITLE__ (__SUB__) ----------
   Bài tự soạn: bản đồ tự vẽ, kịch bản tự viết, giọng đọc ElevenLabs (__VOICE__). Nguồn ở src/__DIR__/ (chạy build.sh để tạo lại file này).
   Dùng chung bộ máy với Practice 1 (js/practice-listening-map.js). Ảnh: __IMGF__, audio: __AUDF__. */
(function(){
  if(!window.I8_MAPLISTEN) return;
  var X = I8_MAPLISTEN.H, C = X.C, badge = X.badge, card = X.card, lerp = X.lerp, eio = X.eio, eob = X.eob, eo = X.eo, seg = X.seg, f1 = X.f1;
  var COL = { BLUE: C.BLUE, GREEN: C.GREEN, RED: C.RED, ORG: C.ORG, YEL: C.YEL, PUR: C.PUR, BROWN: '#b4691f', PINK: '#d9467a' };
  var SP = __SPEC__;
  var W = SP.W, H = SP.H;
  var TOPICS = SP.TOPICS;
  var S = SP.S.map(function(a, i){ return { i: i, tp: a[0], t0: a[1], t1: a[2], en: a[3], vi: a[4] }; });
  var QS = SP.QS;
  var mk = X.mkPath, rect = X.rect;
  var B = {}, P = {}, k;
  for(k in SP.B){ var r = SP.B[k]; B[k] = rect(r[0], r[1], r[2], r[3]); }
  for(k in SP.P) P[k] = mk(SP.P[k], !!(SP.SM && SP.SM[k]));
  function c(n){ return COL[n] || n; }
  function walk(path, f, o){ return X.walkerOn(path, f, COL.BLUE, .7, o || {}); }
  function ex(x, y, p){ if(p <= 0) return ''; var s = eob(p) * 1.3; return '<g transform="translate(' + x + ',' + y + ') scale(' + f1(s) + ')"><circle r="30" fill="#fff" stroke="' + COL.RED + '" stroke-width="6"/><path d="M-13,-13 L13,13 M13,-13 L-13,13" stroke="' + COL.RED + '" stroke-width="8" stroke-linecap="round"/></g>'; }
  function tick(x, y, p){ if(p <= 0) return ''; var s = eob(p) * 1.3; return '<g transform="translate(' + x + ',' + y + ') scale(' + f1(s) + ')"><circle r="30" fill="#fff" stroke="' + COL.GREEN + '" stroke-width="6"/><path d="M-14,1 L-4,12 L15,-11" fill="none" stroke="' + COL.GREEN + '" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g>'; }
  function f1x(v){ return Math.round(v * 10) / 10; }
  function dir(path, a0, a1, p, col, w){
    if(p <= 0) return '';
    var n = 26, d = '', e = lerp(a0, a1, p), q, i;
    for(i = 0; i <= n; i++){ q = path.at(lerp(a0, e, i / n)); d += (i ? 'L' : 'M') + f1x(q.x) + ' ' + f1x(q.y); }
    var a = path.at(e), b = path.at(e - (a1 > a0 ? .02 : -.02)), ang = Math.atan2(a.y - b.y, a.x - b.x);
    return '<path d="' + d + '" fill="none" stroke="#fff" stroke-width="' + ((w || 11) + 8) + '" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + (w || 11) + '" stroke-linecap="round" stroke-linejoin="round"/>' + (p > .06 ? X.arrowHead(a.x, a.y, ang, col, 30) : '');
  }
  function sq(poly, p, col){
    if(p <= 0) return '';
    return X.polyTrace(poly, eio(p), col, 8) + '<polygon points="' + X.pts(poly) + '" fill="' + col + '" fill-opacity="' + f1(.25 * seg(p, .6, 1)) + '"/>';
  }
  /* Mỗi "op" là một mảng; hai số cuối [a, b] là đoạn tiến độ (0..1) của câu mà op chạy */
  function run(op, p, t){
    var m = op[0], q;
    function pr(a, b){ return seg(p, a, b); }
    switch(m){
      case 'pt':  return X.polyTrace(B[op[1]], eo(p), c(op[2] || 'BLUE'), op[3] || 8);
      case 'sq':  return sq(B[op[1]], pr(op[3], op[4]), c(op[2]));
      case 'bd':  return badge(op[1], op[2], op[3], eob(pr(op[5], op[6])), c(op[4]), op[7] || 22);
      case 'wk':  q = pr(op[4], op[5]); return walk(P[op[1]], lerp(op[2], op[3], eio(q)), { prints: op[6] || 0 });
      case 'ws':  return walk(P[op[1]], op[2], { still: true });
      case 'dr':  return dir(P[op[1]], op[2], op[3], pr(op[5], op[6]), c(op[4]));
      case 'tk':  return tick(op[1], op[2], pr(op[3], op[4]));
      case 'ex':  return ex(op[1], op[2], pr(op[3], op[4]));
      case 'pin': return X.pin(op[1], op[2], op[3] == null ? 1 : eo(pr(op[3], op[4])));
      case 'rg':  return p > op[5] ? X.ring(op[1], op[2], t, c(op[3]), op[4]) : '';
      case 'q':   return X.qmark(op[1], op[2], t, COL.YEL);
      case 'pb':  return X.polyTrace(B[op[1]], 1, c(op[2]), op[3] || 5);
    }
    return '';
  }
  S.forEach(function(s, i){
    var d = SP.FX[i];
    if(!d) return;
    if(d.o) s.fx = function(p, t){ var o = '', j; for(j = 0; j < d.o.length; j++) o += run(d.o[j], p, t); return o; };
    if(d.card){ s.fx = (function(prev, cd){ return function(p, t){ return (prev ? prev(p, t) : '') + card(cd[0], c(cd[1]), seg(p, 0, .35)); }; })(s.fx, d.card);
      s.kp = (function(cd){ return function(t, idx){ return idx <= cd[2] ? card(cd[0], c(cd[1])) : ''; }; })(d.card); }
    if(d.kpin) s.kp = (function(cd){ return function(t, idx){ return idx <= cd[2] ? X.pin(cd[0], cd[1], 1) : ''; }; })(d.kpin);
  });
  var Fl = X.Fl, Fc = X.Fc, Fp = X.Fp, FOC = [];
  Object.keys(SP.FOC).forEach(function(i){
    FOC[+i] = SP.FOC[i].map(function(f){
      return f[0] === 'c' ? Fc(f[1], f[2], f[3]) : f[0] === 'p' ? Fp(B[f[1]], f[2]) : Fl(P[f[1]], f[2], f[3], f[4]);
    });
  });
  var HOT = SP.HOT.map(function(h){ return [h[0], B[h[1]], h[2]]; });
  var REL = SP.REL.map(function(r){ return { s: r[0], at: r[1], en: r[2], vi: r[3], col: c(r[4]), slot: 0 }; });
  I8_MAPLISTEN.register({ n: SP.N, title: 'Practice ' + SP.N, sub: SP.SUB, img: SP.IMG, aud: SP.AUD, best: 'i8-pracmap-best-p' + SP.N,
    topics: TOPICS, S: S, QS: QS, letters: 'ABCDEFGHI'.split(''), hot: HOT, zoom: SP.ZOOM, foc: FOC, rel: REL,
    W: W, H: H, dur: SP.DUR, cardX: SP.cardX, cardY: SP.cardY, cardS: SP.cardS, dimC: SP.dimC });
})();
