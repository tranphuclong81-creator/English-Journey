/* ---------- Luyện tập Listening · Map · chế độ 3: Tự tìm đường ----------
   Mỗi câu: (1) nghe đoạn chỉ đường, các địa điểm mốc được nhắc tới hiện lên bản đồ (không hiện chỗ cần tìm),
   (2) em tự bấm Đi thẳng / Rẽ trái / Rẽ phải / Lùi lại để nhân vật đi trên mạng đường của bản đồ,
   (3) em tự chọn chữ cái của nơi cần tìm, (4) xem đường đúng.
   Dùng chung bộ máy và audio của js/practice-listening-map.js (I8_MAPLISTEN). Dữ liệu đường đi của từng bài ở NAV bên dưới. */
(function(){
  if(!window.I8_MAPLISTEN) return;
  var X = I8_MAPLISTEN.H, C = X.C, f1 = X.f1, clamp = X.clamp, lerp = X.lerp, eio = X.eio;
  function loop(cx, cy, rx, ry, u0, u1, n){ var a = [], i; for(i = 1; i < n; i++){ var u = lerp(u0, u1, i / n); a.push([Math.round(cx + rx * Math.cos(u)), Math.round(cy + ry * Math.sin(u))]); } return a; }

  /* nodes: ngã rẽ / điểm dừng; edges: [từ, đến, các điểm giữa, nhãn khi đi qua];
     tasks: q = số thứ tự câu hỏi (QS), tp = chủ đề audio, start + head = chỗ đứng và hướng mặt lúc đầu,
     goal = các điểm coi như đã tới nơi, route = đường đúng, marks = [câu audio, x, y, tên địa điểm mốc] */
  var NAV = {
    1: { sc: .9,
      nodes: { ENT: [838, 985], J0: [838, 858], JL: [735, 792], GN: [690, 690], DN: [560, 575], WL: [400, 684], BH: [345, 640], FN: [232, 792],
        HALLB: [838, 750], HLW: [745, 610], HR: [962, 665], MID: [962, 520], TOPA: [978, 318], TREES: [1150, 575], BCN: [1235, 300], SQ: [1005, 752] },
      edges: [['ENT', 'J0', []], ['J0', 'JL', [[792, 806]]], ['J0', 'HALLB', []], ['J0', 'SQ', [[900, 800], [960, 760]]],
        ['JL', 'GN', [[715, 735]]], ['GN', 'DN', [[640, 612]]], ['JL', 'WL', [[600, 772], [480, 735]]], ['WL', 'BH', [[372, 662]]], ['WL', 'FN', [[330, 760]], 'đi trên cỏ'],
        ['HALLB', 'HLW', [[760, 752], [740, 690]], 'đi trên cỏ'], ['HALLB', 'HR', [[930, 752], [962, 712]], 'đi trên cỏ'], ['HR', 'MID', [], 'đi trên cỏ'], ['MID', 'TOPA', [], 'đi trên cỏ'],
        ['HR', 'TREES', [[1060, 640]], 'cắt qua hàng cây'], ['TREES', 'BCN', [[1200, 450]]]],
      tasks: [
        { q: 0, tp: [0, 1], start: 'ENT', head: [0, -1], goal: ['SQ'], route: ['ENT', 'J0', 'SQ'],
          marks: [[1, 430, 965, 'Southgate Road'], [1, 1420, 560, 'Eastgate Road'], [2, 838, 940, 'Main entrance'], [6, 1138, 700, 'large square area'], [7, 1160, 540, 'the trees']] },
        { q: 1, tp: [2], start: 'ENT', head: [0, -1], goal: ['JL', 'GN'], route: ['ENT', 'J0', 'JL', 'GN'],
          marks: [[11, 1125, 372, 'running track (oval)'], [13, 838, 940, 'Main entrance']] },
        { q: 2, tp: [3], start: 'ENT', head: [0, -1], goal: ['TOPA'], route: ['ENT', 'J0', 'HALLB', 'HR', 'MID', 'TOPA'],
          marks: [[18, 844, 693, 'the hall'], [20, 760, 430, 'main field'], [20, 1125, 372, 'oval running track'], [21, 953, 150, 'little bridge']] },
        { q: 3, tp: [4], start: 'HALLB', head: [0, -1], goal: ['BCN'], route: ['HALLB', 'HR', 'TREES', 'BCN'],
          marks: [[23, 1420, 560, 'Eastgate Road'], [23, 1125, 372, 'oval running track'], [24, 844, 693, 'the hall'], [24, 1190, 520, 'line of trees'], [25, 640, 230, 'the river']] },
        { q: 4, tp: [5], start: 'ENT', head: [0, -1], goal: ['FN'], route: ['ENT', 'J0', 'JL', 'WL', 'FN'],
          marks: [[26, 420, 330, 'the river'], [27, 360, 640, 'boat house'], [29, 430, 965, 'Southgate Road']] }
      ] },
    2: { sc: .8,
      nodes: { TO: [445, 1032], TURN: [578, 832], J1: [693, 722], J2: [885, 568], RTOP: [476, 292], HILL: [342, 868], LANE: [842, 395], STAB: [1108, 190], EAST: [1040, 718] },
      edges: [['TO', 'TURN', [[488, 958], [540, 878]]], ['TURN', 'J1', [[615, 795]]], ['J1', 'J2', [[770, 672], [845, 622]]],
        ['J1', 'RTOP', [[640, 635], [592, 550], [540, 455], [500, 370]], 'Rigby Road'],
        ['TURN', 'HILL', [[540, 795], [480, 758], [400, 712], [300, 682], [195, 698], [110, 770], [82, 860], [108, 945], [190, 1008], [285, 1018], [350, 972], [367, 900]], "lên đồi Jack's Hill"],
        ['J2', 'LANE', [[868, 548], [858, 500], [848, 440]]], ['J2', 'STAB', [[935, 558], [990, 548], [1050, 535], [1100, 482], [1115, 415], [1094, 336], [1074, 285], [1074, 240]], 'qua cầu'],
        ['J1', 'EAST', [[760, 716], [900, 716]]]],
      tasks: [
        { q: 0, tp: [0, 1], start: 'TO', head: [43, -74], goal: ['RTOP'], route: ['TO', 'TURN', 'J1', 'RTOP'],
          marks: [[2, 435, 1090, 'ticket office'], [5, 560, 930, 'Stafford Street'], [5, 590, 560, 'Rigby Road'], [7, 690, 238, 'the canal']] },
        { q: 1, tp: [2], start: 'TO', head: [43, -74], goal: ['LANE'], route: ['TO', 'TURN', 'J1', 'J2', 'LANE'],
          marks: [[10, 760, 680, 'Stafford Street'], [10, 950, 420, 'the dock'], [11, 773, 440, 'the cafe']] },
        { q: 2, tp: [3], start: 'TO', head: [43, -74], goal: ['HILL'], route: ['TO', 'TURN', 'HILL'],
          marks: [[15, 560, 930, 'Stafford Street'], [16, 300, 770, "Jack's Hill"]] },
        { q: 3, tp: [4], start: 'TO', head: [43, -74], goal: ['STAB'], route: ['TO', 'TURN', 'J1', 'J2', 'STAB'],
          marks: [[20, 760, 680, 'Stafford Street'], [20, 950, 420, 'the dock'], [21, 1190, 240, 'the canal'], [21, 1072, 230, 'bridge']] },
        { q: 4, tp: [5], start: 'TO', head: [43, -74], goal: ['J1'], route: ['TO', 'TURN', 'J1'],
          marks: [[24, 800, 650, 'Stafford Street'], [24, 590, 560, 'Rigby Road']] }
      ] },
    3: { sc: .7,
      nodes: { GATE: [600, 843], GIN: [600, 780], FOUNT: [600, 440], CAFE: [470, 440], LAKEE: [397, 440], BOATN: [205, 563], HIDE: [82, 293], EJ: [860, 440], FIELD: [1005, 440], PLAY: [1000, 612], BEACON: [642, 165] },
      edges: [['GATE', 'GIN', []], ['GIN', 'FOUNT', []], ['FOUNT', 'CAFE', []], ['CAFE', 'LAKEE', []],
        ['LAKEE', 'BOATN', loop(220, 400, 182, 164, .246, 1.66, 14), 'quanh phía dưới hồ'], ['LAKEE', 'HIDE', loop(220, 400, 182, 164, .246, -2.43, 22), 'quanh phía trên hồ'],
        ['BOATN', 'HIDE', loop(220, 400, 182, 164, 1.66, 3.853, 14)], ['FOUNT', 'EJ', []], ['EJ', 'FIELD', [], 'vào sân thể thao'], ['EJ', 'PLAY', [[860, 598], [874, 612]]],
        ['FOUNT', 'BEACON', [[600, 300], [606, 252], [616, 214]], 'lên đồi Beacon']],
      tasks: [
        { q: 0, tp: [0, 1], start: 'GATE', head: [0, -1], goal: ['GIN'], route: ['GATE', 'GIN'],
          marks: [[4, 600, 815, 'main gate'], [4, 1000, 876, 'Mill Road'], [5, 600, 395, 'the fountain']] },
        { q: 1, tp: [2], start: 'GATE', head: [0, -1], goal: ['CAFE'], route: ['GATE', 'GIN', 'FOUNT', 'CAFE'],
          marks: [[11, 600, 395, 'the fountain'], [11, 220, 400, 'the lake']] },
        { q: 2, tp: [3], start: 'CAFE', head: [-1, 0], goal: ['BOATN'], route: ['CAFE', 'LAKEE', 'BOATN'],
          marks: [[14, 220, 400, 'the lake']] },
        { q: 3, tp: [4], start: 'FOUNT', head: [0, -1], goal: ['PLAY'], route: ['FOUNT', 'EJ', 'PLAY'],
          marks: [[17, 600, 395, 'the fountain'], [17, 745, 330, 'rose garden'], [18, 1005, 470, 'sports field']] },
        { q: 4, tp: [5], start: 'FOUNT', head: [0, -1], goal: ['BEACON'], route: ['FOUNT', 'BEACON'],
          marks: [[21, 470, 150, 'Beacon Hill'], [22, 1040, 240, 'Ashby Farm (small hill)'], [23, 600, 395, 'the fountain']] },
        { q: 5, tp: [6], start: 'FOUNT', head: [0, -1], goal: ['HIDE'], route: ['FOUNT', 'CAFE', 'LAKEE', 'HIDE'],
          marks: [[25, 220, 400, 'the lake'], [25, 190, 110, 'the trees']] }
      ] },
    4: { sc: .7,
      nodes: { GATE: [600, 845], GIN: [600, 790], HC: [548, 790], BK: [652, 790], CLOCK: [600, 535], HJ: [600, 260], LIB: [600, 222], ARTS: [292, 510], HALL: [110, 200],
        UNION: [880, 510], NE: [1085, 205], CPE: [1040, 600], SPORT: [1040, 705] },
      edges: [['GATE', 'GIN', []], ['GIN', 'HC', []], ['GIN', 'BK', []], ['GIN', 'CLOCK', [[600, 690], [600, 600]]], ['CLOCK', 'ARTS', [[450, 510]]],
        ['CLOCK', 'UNION', [[760, 510]]], ['CLOCK', 'HJ', [[600, 400]]], ['HJ', 'LIB', []], ['HJ', 'HALL', [[110, 260]], 'về góc tây bắc'],
        ['UNION', 'NE', [[880, 480], [900, 440], [975, 410], [1050, 370], [1075, 300]], 'qua sân tennis'], ['UNION', 'CPE', [[880, 600], [1000, 600]]], ['CPE', 'SPORT', [], 'rẽ phải (xuống phía nam)']],
      tasks: [
        { q: 0, tp: [0, 1], start: 'GATE', head: [0, -1], goal: ['HC'], route: ['GATE', 'GIN', 'HC'],
          marks: [[4, 600, 815, 'main gate'], [4, 1000, 876, 'College Road'], [5, 470, 420, 'the Quad'], [5, 640, 590, 'clock tower']] },
        { q: 1, tp: [2], start: 'GATE', head: [0, -1], goal: ['LIB'], route: ['GATE', 'GIN', 'CLOCK', 'HJ', 'LIB'],
          marks: [[11, 640, 590, 'clock tower'], [11, 470, 420, 'the Quad']] },
        { q: 2, tp: [3], start: 'CLOCK', head: [0, -1], goal: ['UNION'], route: ['CLOCK', 'UNION'],
          marks: [[15, 470, 420, 'the Quad'], [15, 220, 440, 'Arts Building (west)']] },
        { q: 3, tp: [4], start: 'UNION', head: [1, 0], goal: ['NE'], route: ['UNION', 'NE'],
          marks: [[17, 960, 235, 'tennis courts'], [17, 940, 600, "Students' Union"]] },
        { q: 4, tp: [5], start: 'UNION', head: [1, 0], goal: ['SPORT'], route: ['UNION', 'CPE', 'SPORT'],
          marks: [[20, 1117, 440, 'car park'], [20, 940, 600, "Students' Union"]] },
        { q: 5, tp: [6], start: 'CLOCK', head: [0, -1], goal: ['HALL'], route: ['CLOCK', 'HJ', 'HALL'],
          marks: [[23, 300, 120, 'the lake']] }
      ] },
    5: { sc: .7,
      nodes: { STN: [130, 435], COR: [195, 435], PHN: [195, 395], PH: [195, 475], BNS: [300, 435], INFN: [300, 395], DS: [510, 435], BK: [510, 395], BS: [510, 475],
        SQC: [650, 435], ST: [925, 435], TD: [925, 395], BRG: [1010, 435], LT: [650, 520], LT2: [650, 620], SH: [690, 620], GF: [610, 620] },
      edges: [['STN', 'COR', []], ['COR', 'PHN', []], ['COR', 'PH', []], ['COR', 'BNS', []], ['BNS', 'INFN', []], ['BNS', 'DS', []], ['DS', 'BK', []], ['DS', 'BS', []],
        ['DS', 'SQC', [[560, 435]]], ['SQC', 'ST', [[740, 435], [830, 435]]], ['ST', 'TD', []], ['ST', 'BRG', []], ['SQC', 'LT', [], 'vào ngõ Mill'], ['LT', 'LT2', []], ['LT2', 'SH', []], ['LT2', 'GF', []]],
      tasks: [
        { q: 0, tp: [0, 1], start: 'STN', head: [1, 0], goal: ['PH'], route: ['STN', 'COR', 'PH'],
          marks: [[4, 76, 440, 'Train Station'], [5, 650, 500, 'fountain square'], [8, 195, 345, 'phone shop']] },
        { q: 1, tp: [2], start: 'STN', head: [1, 0], goal: ['BK'], route: ['STN', 'COR', 'BNS', 'DS', 'BK'],
          marks: [[11, 650, 500, 'fountain square']] },
        { q: 2, tp: [3], start: 'DS', head: [1, 0], goal: ['BS'], route: ['DS', 'BS'],
          marks: [[14, 510, 345, 'bakery'], [14, 650, 500, 'fountain square']] },
        { q: 3, tp: [4], start: 'SQC', head: [1, 0], goal: ['SH'], route: ['SQC', 'LT', 'LT2', 'SH'],
          marks: [[17, 650, 500, 'fountain square'], [19, 575, 640, 'gift shop (west)']] },
        { q: 4, tp: [5], start: 'SQC', head: [1, 0], goal: ['TD'], route: ['SQC', 'ST', 'TD'],
          marks: [[21, 650, 500, 'fountain square'], [21, 1010, 280, 'footbridge']] },
        { q: 5, tp: [6], start: 'STN', head: [1, 0], goal: ['INFN'], route: ['STN', 'COR', 'BNS', 'INFN'],
          marks: [[23, 76, 440, 'Train Station'], [24, 195, 345, 'phone shop']] }
      ] }
  };

  var DIRS = { straight: ['⬆', 'Đi thẳng', C.BLUE], left: ['⬅', 'Rẽ trái', C.ORG], right: ['➡', 'Rẽ phải', C.PUR] };
  function ang(v){ return Math.atan2(v[1], v[0]) * 180 / Math.PI; }
  function dAng(a, b){ var d = b - a; while(d > 180) d -= 360; while(d <= -180) d += 360; return d; }
  function esc(s){ return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function sub(a, b){ return [a[0] - b[0], a[1] - b[1]]; }

  var host = null, L = null, N = null, st = null, raf = 0, root = null;
  function edgesFrom(id){
    var out = [];
    N.edges.forEach(function(e){
      var A = N.nodes[e[0]], B = N.nodes[e[1]];
      if(e[0] === id) out.push({ to: e[1], pts: [A].concat(e[2], [B]), lab: e[3] || '' });
      else if(e[1] === id) out.push({ to: e[0], pts: [B].concat(e[2].slice().reverse(), [A]), lab: e[3] || '' });
    });
    return out;
  }
  function options(id, head){
    var h = ang(head), best = {};
    edgesFrom(id).forEach(function(o){
      var d = dAng(h, ang(sub(o.pts[1], o.pts[0]))), k = Math.abs(d) <= 30 ? 'straight' : Math.abs(d) >= 150 ? null : d < 0 ? 'left' : 'right';
      if(!k) return; o.d = d;
      var cur = best[k], score = k === 'straight' ? Math.abs(d) : Math.abs(Math.abs(d) - 90);
      if(!cur || score < cur.score){ o.score = score; best[k] = o; }
    });
    return best;
  }
  function edgeBetween(a, b){ var r = null; edgesFrom(a).forEach(function(o){ if(o.to === b) r = o; }); return r; }

  function task(){ return N.tasks[st.k]; }
  function sayRange(T){
    var idx = []; L.S.forEach(function(s, i){ if(T.tp.indexOf(s.tp) >= 0) idx.push(i); });
    return idx.length ? [idx[0], idx[idx.length - 1]] : [0, 0];
  }
  function startTask(k){
    st.k = k; var T = task();
    st.node = T.start; st.head = T.head.slice(); st.hist = []; st.trail = []; st.anim = null; st.queue = [];
    st.heard = false; st.playing = false; st.cur = -1; st.ans = null; st.reveal = false; st.markOn = {};
    draw();
  }
  function open(h, lesson){
    host = h; L = lesson; N = NAV[L.n]; if(!N) return;
    st = { k: 0, score: 0, onRoute: 0, done: [] };
    startTask(0);
    loopOn();
  }

  /* ---------- Giao diện ---------- */
  function draw(){
    var T = task(), Q = L.QS[T.q], n = N.tasks.length;
    var hot = (L.hot || []).filter(function(x){ return x[0].length === 1 && x[1]; }).map(function(x){
      return '<polygon class="mp-hot" data-nl="' + x[0] + '" points="' + X.pts(x[1]) + '"/>'; }).join('');
    host.innerHTML = '<div class="mp-wrap nv-wrap" id="nvRoot">' +
      '<button type="button" class="pr-back" data-mp="hub">‹ Quay lại ' + esc(L.title) + '</button>' +
      '<h3 class="mp-ttl">Map · ' + esc(L.title) + ' · Tự tìm đường</h3>' +
      '<p class="mp-sub">Câu ' + (st.k + 1) + '/' + n + ' · Tìm: <b>' + esc(Q.q) + '</b> · đúng ' + st.score + ' câu</p>' +
      '<div class="nv-steps"><span class="' + (st.heard ? 'ok' : 'on') + '">1 · Nghe chỉ đường</span><span class="' + (st.ans ? 'ok' : st.heard ? 'on' : '') + '">2 · Tự đi trên bản đồ</span><span class="' + (st.ans ? 'ok' : '') + '">3 · Chọn chữ cái</span></div>' +
      '<div class="mp-map nv-map"><svg id="nvSvg" viewBox="0 0 ' + L.W + ' ' + L.H + '" xmlns="http://www.w3.org/2000/svg"><image href="' + L.img + '" x="0" y="0" width="' + L.W + '" height="' + L.H + '"/>' +
      '<g id="nvOv" style="pointer-events:none"></g>' + hot + '</svg></div>' +
      '<div class="mp-sub-box nv-say"><div class="mp-tag" id="nvTag">' + (st.heard ? 'Đã nghe xong · bấm Nghe lại nếu cần' : 'Bấm Nghe chỉ đường để bắt đầu') + '</div><div class="mp-en" id="nvEn"></div><div class="mp-vi" id="nvVi" style="display:none"></div></div>' +
      '<div class="mp-bar"><button type="button" class="mp-play" data-nv="say">' + (st.heard ? '↻ Nghe lại' : '▶ Nghe chỉ đường') + '</button><button type="button" data-nv="vi" class="' + (st.vi ? 'on' : '') + '">Phụ đề Việt</button></div>' +
      '<div class="nv-pad" id="nvPad"></div>' +
      '<div class="nv-pick" id="nvPick"></div>' +
      '<div id="nvRes"></div></div>';
    root = document.getElementById('nvRoot');
    pad(); pick();
    if(st.ans) result();
  }
  function pad(){
    var el = document.getElementById('nvPad'); if(!el) return;
    var busy = !!st.anim || st.queue.length > 0, op = options(st.node, st.head), h = '';
    h += '<div class="nv-hint">' + (st.ans ? 'Em đã trả lời câu này.' : !st.heard ? 'Nghe chỉ đường trước, rồi tự đi theo lời hướng dẫn nhé.' : 'Em đang đứng ở chấm xanh. Chọn hướng đi tiếp:') + '</div><div class="nv-btns">';
    ['left', 'straight', 'right'].forEach(function(k){
      var o = op[k], D = DIRS[k];
      h += '<button type="button" class="nv-b nv-' + k + '" data-nv="go" data-d="' + k + '"' + (!o || busy || st.ans ? ' disabled' : '') + '><i>' + D[0] + '</i>' + D[1] + '</button>';
    });
    h += '<button type="button" class="nv-b nv-back" data-nv="undo"' + (!st.hist.length || busy || st.ans ? ' disabled' : '') + '><i>↶</i>Lùi lại</button>';
    h += '<button type="button" class="nv-b nv-reset" data-nv="reset"' + (!st.hist.length || busy || st.ans ? ' disabled' : '') + '><i>⟲</i>Đi lại từ đầu</button></div>';
    el.innerHTML = h;
  }
  function pick(){
    var el = document.getElementById('nvPick'); if(!el) return;
    var Q = L.QS[task().q];
    el.innerHTML = '<div class="nv-hint">Tới nơi rồi thì chọn chữ cái của <b>' + esc(Q.q) + '</b> (bấm nút hoặc bấm thẳng lên chữ trên bản đồ):</div><div class="mp-ls">' +
      L.letters.map(function(l){
        var cls = st.ans ? (l === Q.a ? 'ok' : l === st.ans ? 'no' : '') : '';
        return '<button type="button" data-nv="ans" data-l="' + l + '" class="' + cls + '"' + (st.ans ? ' disabled' : '') + '>' + l + '</button>'; }).join('') + '</div>';
  }
  function result(){
    var el = document.getElementById('nvRes'); if(!el) return;
    var T = task(), Q = L.QS[T.q], ok = st.ans === Q.a, at = T.goal.indexOf(st.node) >= 0, s = L.S[Q.s], last = st.k === N.tasks.length - 1;
    el.innerHTML = '<div class="mp-res"><b class="nv-big ' + (ok ? 'ok' : 'no') + '">' + (ok ? '✓ Đúng rồi! ' : '✗ Chưa đúng. ') + esc(Q.q) + ' là chữ ' + Q.a + '</b>' +
      '<p>' + (at ? 'Em đã tự đi tới đúng chỗ. 👏' : 'Nhân vật của em chưa dừng đúng chỗ. Bấm "Xem đường đúng" để xem cách đi.') + '</p>' +
      '<div class="mp-ex"><q>"' + esc(s.en) + '"</q><small>' + esc(s.vi) + '</small></div>' +
      '<div class="pr-row"><button type="button" class="pr-chip" data-nv="route">Xem đường đúng</button><button type="button" class="pr-chip" data-nv="clip">Nghe lại câu có đáp án</button>' +
      '<button type="button" class="pr-start" data-nv="' + (last ? 'end' : 'next') + '">' + (last ? 'Xem kết quả' : 'Câu tiếp ›') + '</button></div></div>';
  }
  function finish(){
    stopAudio();
    var n = N.tasks.length, key = 'i8-pracmap-nav-p' + L.n;
    try{ var b = JSON.parse(localStorage.getItem(key) || 'null'); if(!b || st.score > b[0]) localStorage.setItem(key, JSON.stringify([st.score, n])); }catch(e){}
    try{ window.dispatchEvent(new CustomEvent('i8:sysact', { detail: { k: 'practice', t: 'l', n: n, ok: st.score } })); }catch(e){}
    host.innerHTML = '<div class="mp-wrap"><button type="button" class="pr-back" data-mp="hub">‹ Quay lại ' + esc(L.title) + '</button><h3 class="mp-ttl">Map · ' + esc(L.title) + ' · Tự tìm đường</h3>' +
      '<div class="mp-res"><div class="mp-big">' + st.score + '/' + n + '</div><p>Em chọn đúng ' + st.score + ' địa điểm và tự đi tới đúng chỗ ' + st.onRoute + '/' + n + ' lần.</p>' +
      '<p>' + (st.score === n ? 'Tuyệt vời! Em nghe chỉ đường rất chắc.' : 'Em làm lại để đi đúng hết nhé, hoặc sang phần Luyện tập để xem hoạt hình từng câu.') + '</p>' +
      '<div class="pr-row"><button type="button" class="pr-start" data-nv="again">Làm lại</button><button type="button" class="pr-chip" data-mp="prac">Sang phần Luyện tập</button></div></div></div>';
    root = null;
  }

  /* ---------- Audio ---------- */
  var endAt = 0;
  function stopAudio(){ try{ var a = I8_MAPLISTEN.audio(); if(st && st.playing) a.pause(); }catch(e){} if(st) st.playing = false; }
  function playRange(i0, i1){
    var a = I8_MAPLISTEN.audio(); try{ var mb = document.querySelector('.mu-mini .mu-pp'); if(mb && mb.textContent.indexOf('⏸') >= 0) mb.click(); }catch(e){}
    a.playbackRate = 1; a.currentTime = Math.max(0, L.S[i0].t0 - .05); endAt = L.S[i1].t1 + .25; st.playing = true;
    a.play().catch(function(){ st.playing = false; });
  }

  /* ---------- Đi trên bản đồ ---------- */
  function go(k){
    var o = options(st.node, st.head)[k]; if(!o || st.anim) return;
    move(o, true);
  }
  function move(o, user){
    var p = X.mkPath(o.pts);
    st.anim = { path: p, from: st.node, to: o.to, t0: performance.now(), dur: Math.max(700, p.len / .3), lab: o.lab, pts: o.pts, user: user };
    pad();
  }
  function arrive(){
    var a = st.anim; st.anim = null;
    var n = a.pts.length, last = sub(a.pts[n - 1], a.pts[n - 2]);
    st.hist.push({ node: a.from, head: st.head });
    st.node = a.to; st.head = last; st.trail.push(a.pts);
    if(st.queue.length){ var nx = st.queue.shift(); var o = edgeBetween(st.node, nx); if(o){ move(o, false); return; } st.queue = []; }
    pad();
  }
  function undo(){ var h = st.hist.pop(); if(!h) return; st.node = h.node; st.head = h.head; st.trail.pop(); pad(); }
  function reset(){ var T = task(); st.node = T.start; st.head = T.head.slice(); st.hist = []; st.trail = []; pad(); }
  function showRoute(){
    var T = task(); st.reveal = true; st.node = T.start; st.head = T.head.slice(); st.hist = []; st.trail = []; st.anim = null;
    st.queue = T.route.slice(1); var nx = st.queue.shift(), o = edgeBetween(st.node, nx); if(o) move(o, false);
  }

  /* ---------- Vẽ lớp phủ ---------- */
  function polyD(pts){ return 'M' + pts.map(function(q){ return f1(q[0]) + ' ' + f1(q[1]); }).join(' L'); }
  function render(now){
    var ov = document.getElementById('nvOv'); if(!ov) return;
    var T = task(), o = '', sc = N.sc;
    /* địa điểm mốc */
    T.marks.forEach(function(m, i){
      if(!st.markOn[i]) return; var age = clamp((now - st.markOn[i]) / 450, 0, 1);
      o += '<circle cx="' + m[1] + '" cy="' + m[2] + '" r="' + f1(10 * sc) + '" fill="' + C.RED + '" stroke="#fff" stroke-width="4"/>' + X.badge(m[1], m[2] - 34 * sc, m[3], age, '#1b2430', 17 * sc + 3);
    });
    /* đường đúng */
    if(st.reveal){ var rd = ''; for(var r = 0; r < T.route.length - 1; r++){ var e = edgeBetween(T.route[r], T.route[r + 1]); if(e) rd += polyD(e.pts) + ' '; }
      o += '<path d="' + rd + '" fill="none" stroke="' + C.GREEN + '" stroke-width="' + f1(14 * sc) + '" stroke-opacity=".35" stroke-linecap="round" stroke-linejoin="round"/>'; }
    /* vết chân đã đi */
    st.trail.forEach(function(pts){ o += '<path d="' + polyD(pts) + '" fill="none" stroke="' + C.BLUE + '" stroke-width="' + f1(7 * sc) + '" stroke-dasharray="' + f1(14 * sc) + ' ' + f1(12 * sc) + '" stroke-linecap="round"/>'; });
    /* chữ cái đáp án sau khi trả lời */
    if(st.ans){ var hp = null; (L.hot || []).forEach(function(x){ if(x[0] === L.QS[T.q].a) hp = x[1]; }); if(hp){ var cx = 0, cy = 0; hp.forEach(function(q){ cx += q[0]; cy += q[1]; }); cx /= hp.length; cy /= hp.length; o += X.ring(f1(cx), f1(cy), now / 1000, C.GREEN, 34 * sc); } }
    /* mũi tên gợi ý các hướng đi được */
    var A = st.anim;
    if(!A && !st.ans && st.heard){
      var op = options(st.node, st.head), P = N.nodes[st.node];
      ['left', 'straight', 'right'].forEach(function(k){
        var e = op[k]; if(!e) return; var v = sub(e.pts[1], e.pts[0]), l = Math.hypot(v[0], v[1]) || 1, len = 125 * sc, x2 = P[0] + v[0] / l * len, y2 = P[1] + v[1] / l * len;
        o += X.lineArrow(P[0], P[1], f1(x2), f1(y2), 1, DIRS[k][2], 11 * sc) + X.badge(f1(P[0] + v[0] / l * (len + 70 * sc)), f1(P[1] + v[1] / l * (len + 70 * sc) + 8), DIRS[k][1], 1, DIRS[k][2], 17 * sc + 3);
      });
    }
    /* nhân vật */
    if(A){
      var f = eio(clamp((now - A.t0) / A.dur, 0, 1));
      o += X.walkerOn(A.path, f, C.BLUE, sc, {});
      if(A.lab) { var q = A.path.at(f); o += X.badge(f1(q.x), f1(q.y - 110 * sc), A.lab, 1, C.GREEN, 15 * sc + 2); }
      if(f >= 1) arrive();
    } else {
      var P2 = N.nodes[st.node], hd = st.head, hl = Math.hypot(hd[0], hd[1]) || 1;
      o += X.walkerOn(X.mkPath([[P2[0] - hd[0] / hl * 10, P2[1] - hd[1] / hl * 10], P2], false), 1, C.BLUE, sc, { still: true });
    }
    ov.innerHTML = o;
  }
  function tick(now){
    if(!root || !document.body.contains(root)){ raf = 0; if(st && st.playing) stopAudio(); return; }
    var a = I8_MAPLISTEN.audio();
    if(st.playing){
      var t = a.currentTime;
      if(t >= endAt || a.paused && t > 0 && Math.abs(t - endAt) < .5){ a.pause(); st.playing = false; heardDone(); }
      else {
        var ci = -1; L.S.forEach(function(s, i){ if(t >= s.t0 - .05 && t <= s.t1 + .4) ci = i; });
        if(ci >= 0 && ci !== st.cur){ st.cur = ci; var en = document.getElementById('nvEn'), vi = document.getElementById('nvVi'); if(en) en.textContent = L.S[ci].en; if(vi) vi.textContent = L.S[ci].vi; }
        task().marks.forEach(function(m, i){ if(!st.markOn[i] && t >= L.S[m[0]].t0) st.markOn[i] = now; });
      }
    }
    render(now);
    raf = requestAnimationFrame(tick);
  }
  function heardDone(){
    var first = !st.heard; st.heard = true; var now = performance.now();
    task().marks.forEach(function(m, i){ if(!st.markOn[i]) st.markOn[i] = now; });
    var tg = document.getElementById('nvTag'); if(tg) tg.textContent = 'Đã nghe xong · giờ em tự đi theo lời chỉ đường';
    if(first){ var b = host.querySelector('[data-nv="say"]'); if(b) b.textContent = '↻ Nghe lại'; var s = host.querySelectorAll('.nv-steps span'); if(s[0]){ s[0].className = 'ok'; s[1].className = 'on'; } }
    pad();
  }
  function loopOn(){ if(!raf) raf = requestAnimationFrame(tick); }

  function css(){
    if(document.getElementById('nv-css')) return;
    var s = document.createElement('style'); s.id = 'nv-css';
    s.textContent = '.nv-steps{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}.nv-steps span{font-size:13px;font-weight:800;padding:5px 10px;border-radius:99px;border:1px solid var(--line);color:var(--ink-muted);background:var(--surface)}.nv-steps span.on{background:var(--primary);color:var(--on-primary);border-color:var(--primary)}.nv-steps span.ok{background:#e7f7ec;color:#1b7a3a;border-color:#9fd8b2}' +
      '.nv-say{min-height:84px;margin-top:10px}.nv-hint{font-size:14px;color:var(--ink-muted);margin:10px 0 6px}' +
      '.nv-btns{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.nv-b{display:flex;flex-direction:column;align-items:center;gap:2px;border:2px solid var(--line);background:var(--surface);color:var(--ink);border-radius:14px;padding:10px 6px;font:inherit;font-weight:800;cursor:pointer}.nv-b i{font-style:normal;font-size:24px;line-height:1}' +
      '.nv-b.nv-straight{border-color:#2b7de9}.nv-b.nv-left{border-color:#ff8f1f}.nv-b.nv-right{border-color:#7c5cff}.nv-b:disabled{opacity:.35;cursor:not-allowed}.nv-b.nv-back,.nv-b.nv-reset{font-weight:700;font-size:14px}' +
      '.nv-pick .mp-ls button.ok{background:#1fa84f;color:#fff;border-color:#1fa84f}.nv-pick .mp-ls button.no{background:#e5484d;color:#fff;border-color:#e5484d}' +
      '.nv-big{display:block;font-size:20px;margin-bottom:6px}.nv-big.ok{color:#1fa84f}.nv-big.no{color:#e5484d}' +
      '@media(min-width:1100px){.nv-wrap{max-width:1000px}}';
    document.head.appendChild(s);
  }

  /* ---------- Sự kiện ---------- */
  document.addEventListener('click', function(e){
    if(!root || !document.body.contains(root)) return;
    var hp = e.target.closest('[data-nl]'); if(hp && root.contains(hp)){ e.stopPropagation(); answer(hp.getAttribute('data-nl')); return; }
    var b = e.target.closest('[data-nv]'); if(!b || !host.contains(b) || b.getAttribute('data-nv') === 'again') return;
    e.stopPropagation(); var m = b.getAttribute('data-nv');
    if(m === 'say'){ var r = sayRange(task()); st.markOn = st.heard ? st.markOn : {}; playRange(r[0], r[1]); }
    else if(m === 'vi'){ st.vi = !st.vi; b.classList.toggle('on', st.vi); var v = document.getElementById('nvVi'); if(v) v.style.display = st.vi ? '' : 'none'; }
    else if(m === 'go') go(b.getAttribute('data-d'));
    else if(m === 'undo') undo();
    else if(m === 'reset') reset();
    else if(m === 'ans') answer(b.getAttribute('data-l'));
    else if(m === 'route') showRoute();
    else if(m === 'clip'){ var q = L.QS[task().q].s; playRange(q, q); }
    else if(m === 'next'){ stopAudio(); startTask(st.k + 1); loopOn(); }
    else if(m === 'end') finish();
  }, true);
  document.addEventListener('click', function(e){
    var b = e.target.closest('[data-nv="again"]'); if(!b || !L) return; open(host, L);
  });
  function answer(l){
    if(st.ans || st.anim) return; var T = task(), Q = L.QS[T.q];
    st.ans = l; if(l === Q.a) st.score++; if(T.goal.indexOf(st.node) >= 0) st.onRoute++;
    var sp = host.querySelectorAll('.nv-steps span'); for(var i = 0; i < sp.length; i++) sp[i].className = 'ok';
    var p = host.querySelector('.mp-sub'); if(p) p.innerHTML = 'Câu ' + (st.k + 1) + '/' + N.tasks.length + ' · Tìm: <b>' + esc(Q.q) + '</b> · đúng ' + st.score + ' câu';
    pad(); pick(); result();
  }

  /* kiểm tra dữ liệu: đường đúng của mọi câu có đi được bằng các nút không (gọi I8_MAPNAV.check() trong console) */
  function check(){
    var out = [];
    Object.keys(NAV).forEach(function(n){ N = NAV[n];
      N.tasks.forEach(function(T){ var node = T.start, head = T.head, seq = [];
        for(var i = 1; i < T.route.length; i++){ var op = options(node, head), hit = null;
          Object.keys(op).forEach(function(k){ if(op[k].to === T.route[i]) hit = k; });
          if(!hit){ seq.push('KHÔNG TỚI ' + T.route[i]); break; }
          var pts = op[hit].pts; seq.push(hit); node = T.route[i]; head = sub(pts[pts.length - 1], pts[pts.length - 2]); }
        out.push('P' + n + ' câu ' + (T.q + 1) + ': ' + seq.join(' → ')); }); });
    N = L ? NAV[L.n] : null; return out;
  }
  window.I8_MAPNAV = { has: function(L0){ return !!(L0 && NAV[L0.n]); }, open: function(h, L0){ css(); open(h, L0); }, check: check };
})();
