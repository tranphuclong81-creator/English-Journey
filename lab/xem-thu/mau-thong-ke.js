/* ---------- Số liệu MẪU cho trang Thống kê, chỉ có trong bản xem thử ----------
   Mười hai học sinh không có thật, số do máy bịa ra (cùng một hạt giống nên lần nào mở cũng giống nhau). Trên web lớp không có tệp này. */
(function(){
  'use strict';
  window.I8_TK_MAU = function(nay){
    var sd = 20261225; function r(){ sd = (sd * 1103515245 + 12345) % 2147483648; return sd / 2147483648; } function ri(a, b){ return a + Math.floor(r() * (b - a + 1)); }
    var TK = window.I8_TK, PR = { voc: .62, k_l: .55, k_r: .5, arc: .72, cls: .66, wk: .6, wk_r: .5, wk_l: .46, wk_w: .3, wk_v: .5, pk: .42, chat: .36, bell: .22, film: .14, food: .12, cafe: .2, look: .3, shop: .26, mine: .2, td: .4, home: .5, map: .12, lib: .05, sea: .04, game: 0, wr3: 0 },
      BAI = [['tro-P', 'Cặp đồng nghĩa'], ['tro-W', 'Nghe rồi ghép'], ['tro-C', 'Hứng từ'], ['tro-V', 'Chim bay theo giọng'], ['L05', 'Listening: thư viện'], ['R12', 'Reading: cà phê Việt Nam'], ['tro-N', 'Điện thoại ồn ào'], ['tro-S', 'Đoàn tàu câu'], ['R03', 'Reading: xếp hàng'], ['tro-B', 'Nghe rồi xếp phòng']],
      W0 = TK.hai(nay), IDS = TK.CN.map(function(x){ return x[0]; }), L = [];
    for(var i = 0; i < 12; i++){
      var act = [.95, .8, .9, .55, .7, .35, .85, .15, .6, .45, .75, 0][i], d = {}, b = {}, h = {}, log = {}, bt = {};
      for(var k = 0; k < 40; k++){
        var day = TK.cg(nay, -k); if(day < '2026-11-16' || r() > .2 + .65 * act || act === 0) continue; var o = {}, S = 0;
        IDS.forEach(function(f){ var p = PR[f] == null ? .16 : PR[f]; if(r() < p * (.35 + act * .8)){ var s = ri(40, 520); o[f] = [ri(1, 4), s, ri(0, 3)]; S += s; } }); d[day] = o; log[day] = S + ri(60, 500);
        var m = TK.hai(day), q = b[m] || (b[m] = {}); BAI.forEach(function(x, j){ if(r() < .34 - j * .025){ var e = q[x[0]] || (q[x[0]] = [0, 0, 0, 0, x[1]]); e[0]++; e[1] += ri(60, 420); e[2] += ri(0, 2); e[3] = Math.max(e[3], [60, 75, 88, 100][ri(0, 3)]); } });
      }
      BAI.forEach(function(x, j){ if(act && r() < .5 - j * .045) h[x[0]] = [TK.cg(W0, ri(0, 3)), x[1]]; });
      [15, 15, 14, 12, 4].forEach(function(t, n){ bt[n + 1] = [Math.min(t, Math.round(t * Math.min(1, act * (1.12 - n * .1) + r() * .14))), t]; });
      L.push({ u: 'mau' + (i + 1), ten: 'Học sinh ' + (i + 1), khu: 'ielts', dung: act ? { v: 1, n: 'Học sinh ' + (i + 1), z: 'ielts', at: nay + 'T03:00:00Z', d: d, b: b, h: h, bt: bt } : null, log: log, bt: bt });
    }
    return { nay: nay, gio: '20:30', hs: L, busy: 0, mau: true };
  };
})();
