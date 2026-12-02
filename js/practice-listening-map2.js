/* ---------- Luyện tập Listening · Map · Practice 2 (Willford Living Museum) ----------
   Dùng chung bộ máy với Practice 1 (js/practice-listening-map.js): dữ liệu câu, hình học bản đồ, hoạt hình từng câu, thu phóng và làm mờ. */
(function(){
  if(!window.I8_MAPLISTEN) return;
  var X = I8_MAPLISTEN.H, C = X.C, badge = X.badge, card = X.card, lerp = X.lerp, clamp = X.clamp, eio = X.eio, eob = X.eob, eo = X.eo, seg = X.seg, f1 = X.f1;
  var BLUE = C.BLUE, GREEN = C.GREEN, RED = C.RED, ORG = C.ORG, YEL = C.YEL, PUR = C.PUR, BROWN = '#b4691f';
  var W = 1289, H = 1220;

  var TOPICS = [
    ['Mở đầu', 'Starting point'],
    ['Tiệm bánh cũ', 'The Old Bakery'],
    ['Phòng khám bác sĩ', "Doctor's Surgery"],
    ['Nhà của Cooper', "Cooper's Cottage"],
    ['Chuồng ngựa', 'The Stables'],
    ['Trường học cũ', 'The Old School']
  ];
  var S = [
    [0, 0.00, 0.74, "Okay.", "Được rồi."],
    [0, 0.85, 5.15, "So, if you take out your maps, I'll just point out a few places you might like to visit.", "Nào, hãy lấy bản đồ ra, tôi sẽ chỉ vài nơi các bạn có thể muốn ghé thăm."],
    [0, 5.35, 9.30, "So, right now, we're standing in the ticket office at the bottom of your maps.", "Hiện giờ chúng ta đang đứng ở phòng bán vé, ở phía dưới bản đồ của các bạn."],
    [1, 10.08, 13.52, "So, one place I'd recommend is the Old Bakery.", "Một nơi tôi muốn giới thiệu là Tiệm bánh cũ."],
    [1, 14.02, 18.42, "This is a typical bakery from this area from about 100 years ago.", "Đây là một tiệm bánh điển hình của vùng này cách đây khoảng 100 năm."],
    [1, 19.26, 24.02, "To get there from the ticket office, walk up Stafford Street and then turn into Rigby Road.", "Từ phòng bán vé, hãy đi lên phố Stafford rồi rẽ vào đường Rigby."],
    [1, 24.84, 26.26, "Walk down Rigby Road.", "Đi dọc xuống đường Rigby."],
    [1, 26.54, 31.32, "There are a few interesting places along the way and the old bakery is right next to the canal.", "Dọc đường có vài nơi thú vị, và tiệm bánh cũ nằm ngay cạnh con kênh."],
    [2, 32.64, 35.52, "Another interesting place is the doctor's surgery.", "Một nơi thú vị khác là phòng khám bác sĩ."],
    [2, 36.06, 41.78, "This was moved here brick by brick and rebuilt on the museum site.", "Nơi này được dời về đây từng viên gạch và dựng lại trong khuôn viên bảo tàng."],
    [2, 42.86, 46.04, "Walk up Stafford Street until you reach the dock.", "Đi lên phố Stafford cho đến khi tới bến tàu."],
    [2, 46.88, 47.98, "You see the cafe.", "Các bạn sẽ thấy quán cà phê."],
    [2, 48.86, 51.70, "Walk past that and the doctor surgery is just there.", "Đi qua đó và phòng khám bác sĩ nằm ngay phía kia."],
    [3, 53.18, 56.44, "Cooper's cottage is also fascinating.", "Nhà của Cooper cũng rất hấp dẫn."],
    [3, 56.92, 59.94, "A worker's cottage from the 19th century.", "Một căn nhà của người thợ từ thế kỷ 19."],
    [3, 60.80, 64.66, "Walk up Stafford Street and take the first turning on the left.", "Đi lên phố Stafford và rẽ trái ở ngã rẽ đầu tiên."],
    [3, 65.34, 70.02, "The road curves round to the west, then south as it climbs Jack's Hill.", "Con đường uốn sang phía tây, rồi xuống phía nam khi leo lên đồi Jack."],
    [3, 70.66, 76.42, "You'll pass a few little houses on the way up, and Cooper's Cottage is right on the summit of Jack's Hill.", "Bạn sẽ đi qua vài ngôi nhà nhỏ trên đường lên, và nhà Cooper nằm ngay trên đỉnh đồi Jack."],
    [4, 77.88, 80.24, "The stables are also great.", "Chuồng ngựa cũng rất tuyệt."],
    [4, 80.82, 82.60, "This is where they kept all the horses.", "Đây là nơi người ta nuôi tất cả ngựa."],
    [4, 83.16, 87.82, "Again, walk up Stafford Street to the dock and turn right.", "Lại đi lên phố Stafford tới bến tàu rồi rẽ phải."],
    [4, 88.40, 94.36, "Walk round the dock till you get the canal, then cross the bridge over the canal to reach the stables.", "Đi vòng quanh bến tàu tới con kênh, rồi băng qua cây cầu bắc qua kênh để tới chuồng ngựa."],
    [5, 95.14, 98.24, "Also, be sure to visit the old school.", "Ngoài ra, nhớ ghé thăm trường học cũ."],
    [5, 98.88, 103.34, "So, walk northeast up through the museum, and it's not too far.", "Hãy đi về hướng đông bắc xuyên qua bảo tàng, không xa lắm."],
    [5, 103.60, 107.56, "The old school is right on the corner of Stafford Street and Rigby Road.", "Trường học cũ nằm ngay góc phố Stafford và đường Rigby."],
    [5, 108.42, 111.02, "Now, one other thing that I need to mention.", "Bây giờ, còn một điều nữa tôi cần nói."]
  ].map(function(a, i){ return { i: i, tp: a[0], t0: a[1], t1: a[2], en: a[3], vi: a[4] }; });

  var QS = [
    { q: 'The Old Bakery', a: 'C', s: 7 },
    { q: "The Doctor's Surgery", a: 'F', s: 12 },
    { q: "Cooper's Cottage", a: 'A', s: 17 },
    { q: 'The Stables', a: 'H', s: 21 },
    { q: 'The Old School', a: 'E', s: 24 }
  ];

  /* ---------- Hình học (toạ độ ảnh 1289 × 1220) ---------- */
  var mk = X.mkPath, rect = X.rect;
  var TO = [437, 1034], J1 = [693, 722], J2 = [885, 568];
  var PATH = {
    toJ1: mk([[445, 1032], [488, 958], [540, 878], [615, 795], [693, 722]]),
    rigby: mk([[693, 722], [640, 635], [592, 550], [540, 455], [500, 370], [476, 292]]),
    staff: mk([[445, 1032], [488, 958], [540, 878], [615, 795], [695, 722], [770, 672], [845, 622], [885, 568]]),
    toTurn: mk([[445, 1032], [488, 958], [540, 878], [578, 832]]),
    loop: mk([[578, 832], [540, 795], [480, 758], [400, 712], [300, 682], [195, 698], [110, 770], [82, 860], [108, 945], [190, 1008], [285, 1018], [350, 972], [367, 900], [342, 868]]),
    lane: mk([[885, 568], [868, 548], [858, 500], [848, 440], [842, 395]]),
    east: mk([[885, 568], [930, 552], [990, 548], [1050, 535], [1100, 482], [1115, 415], [1094, 336], [1074, 285], [1074, 240], [1108, 190]]),
    ne: mk([[462, 1018], [700, 668]], false)
  };
  var G = {
    A: rect(212, 782, 50, 50), C: rect(375, 300, 53, 52), E: rect(672, 605, 52, 50), F: rect(812, 312, 50, 50), H: rect(1095, 148, 50, 50),
    CAFE: rect(728, 390, 90, 103), DOCK: rect(888, 280, 129, 245), BRIDGE: rect(1055, 205, 45, 65), HILL: rect(215, 820, 205, 70), TICKET: rect(335, 1037, 200, 100)
  };

  function walk(path, f, o){ return X.walkerOn(path, f, BLUE, .85, o || {}); }
  function topicCard(txt, col, last){ return function(t, idx){ return idx <= last ? card(txt, col) : ''; }; }
  var FX = [];

  FX[0] = { fx: function(p, t){ return X.polyTrace(rect(28, 28, 1233, 1164), eo(p), BLUE, 10); } };
  FX[1] = { fx: function(p, t){ return X.polyTrace(rect(28, 28, 1233, 1164), 1, BLUE, 6) + X.qmark(645, 640, t, YEL); } };
  FX[2] = { fx: function(p, t){ return X.pin(TO[0], TO[1] - 2, eo(seg(p, 0, .5))) + badge(660, 1090, 'You are here', eob(seg(p, .45, .7)), RED, 30); },
    kp: function(t){ return X.pin(TO[0], TO[1] - 2, 1); } };
  FX[3] = { fx: function(p, t){ return card('Old Bakery ?', BROWN, seg(p, 0, .35)); }, kp: topicCard('Old Bakery ?', BROWN, 7) };
  FX[4] = { fx: function(p, t){ return badge(740, 1050, 'about 100 years ago', eob(seg(p, .55, .85)), BROWN, 28); } };
  FX[5] = { fx: function(p, t){
    var a = eio(seg(p, .04, .66)), b = eio(seg(p, .7, .96)) * .1;
    return X.pin(TO[0], TO[1] - 2, 1) + (b > 0 ? walk(PATH.rigby, b, { still: false }) : walk(PATH.toJ1, a)) + badge(770, 760, 'turn into Rigby Road', eob(seg(p, .7, .9)), BROWN, 26);
  }, kp: function(t){ return ''; } };
  FX[6] = { fx: function(p, t){ var f = .1 + eio(seg(p, .04, .96)) * .55; return walk(PATH.rigby, f, { prints: .1 }); } };
  FX[7] = { fx: function(p, t){
    var f = .65 + eio(seg(p, .04, .7)) * .35;
    var bk = seg(p, .62, .85);
    return walk(PATH.rigby, f, { prints: .65 }) + badge(740, 520, 'a few interesting places', eob(seg(p, .15, .4)), PUR, 24) + badge(320, 410, 'Old Bakery', eob(seg(p, .72, .92)), BROWN, 30) +
      '<rect x="150" y="208" width="850" height="58" rx="22" fill="' + BLUE + '" fill-opacity="' + f1(.3 * bk) + '"/>' + badge(700, 237, 'the canal', eob(bk), BLUE, 28) + X.lineArrow(385, 296, 385, 270, eio(bk), BROWN, 9) + X.lineArrow(415, 270, 415, 296, eio(bk), BLUE, 9);
  } };
  FX[8] = { fx: function(p, t){ return card("Doctor's Surgery ?", RED, seg(p, 0, .3)); }, kp: topicCard("Doctor's Surgery ?", RED, 12) };
  FX[9] = { fx: function(p, t){
    var n = Math.floor(seg(p, .05, .9) * 12), o = '';
    for(var k = 0; k < n; k++){
      var r = Math.floor(k / 4), c = k % 4, off = r % 2 ? 24 : 0, drop = clamp((seg(p, .05, .9) * 12 - k) / .8, 0, 1);
      o += '<rect x="' + (640 + c * 50 + off) + '" y="' + f1(1030 - r * 28 - (1 - eo(drop)) * 120) + '" width="48" height="26" rx="3" fill="#c4553a" stroke="#fff" stroke-width="3"/>';
    }
    return o + badge(740, 960, 'brick by brick', eob(seg(p, .1, .4)), RED, 28);
  } };
  FX[10] = { fx: function(p, t){ var f = eio(seg(p, .04, .95)); return walk(PATH.staff, f, { prints: 0 }) + (p > .85 ? X.ring(950, 410, t, RED, 40) : ''); } };
  FX[11] = { fx: function(p, t){
    return walk(PATH.staff, 1, { still: true }) + X.lineArrow(862, 540, 815, 500, eio(seg(p, .1, .6)), RED, 9) + badge(773, 362, 'the cafe', eob(seg(p, .3, .6)), BROWN, 28);
  } };
  FX[12] = { fx: function(p, t){
    var f = eio(seg(p, .04, .75));
    return badge(773, 362, 'the cafe', 1, BROWN, 28) + walk(PATH.lane, f, { prints: 0 }) + badge(610, 290, "Doctor's surgery", eob(seg(p, .72, .92)), RED, 26);
  } };
  FX[13] = { fx: function(p, t){ return card("Cooper's Cottage ?", PUR, seg(p, 0, .3)); }, kp: topicCard("Cooper's Cottage ?", PUR, 17) };
  FX[14] = { fx: function(p, t){ return badge(700, 1050, '19th century', eob(seg(p, .4, .75)), PUR, 28) + badge(700, 1115, 'a worker\'s cottage', eob(seg(p, .15, .5)), PUR, 24); } };
  FX[15] = { fx: function(p, t){
    var f = eio(seg(p, .04, .8));
    return walk(PATH.toTurn, f, { prints: 0 }) + badge(650, 940, 'first turning on the left', eob(seg(p, .5, .8)), ORG, 26) + X.lineArrow(578, 832, 505, 790, eio(seg(p, .6, .95)), ORG, 9);
  } };
  FX[16] = { fx: function(p, t){
    var f = eio(seg(p, .04, .96)) * .62;
    return walk(PATH.loop, f, { prints: 0 }) + badge(170, 640, 'west', eob(seg(p, .2, .45)), BLUE, 28) + badge(190, 880, 'south', eob(seg(p, .6, .85)), BLUE, 28);
  } };
  FX[17] = { fx: function(p, t){
    var f = .62 + eio(seg(p, .04, .8)) * .38, o = '';
    [[65, 982], [205, 1077], [390, 1003]].forEach(function(q, k){ if(p > .1 + k * .15) o += X.ring(q[0], q[1], t + k * .3, ORG, 28); });
    return o + walk(PATH.loop, f, { prints: .62 }) + badge(230, 1130, 'a few little houses', eob(seg(p, .1, .35)), ORG, 24) + badge(270, 930, "Cooper's Cottage", eob(seg(p, .78, .95)), PUR, 26);
  } };
  FX[18] = { fx: function(p, t){ return card('The Stables ?', BLUE, seg(p, 0, .3)); }, kp: topicCard('The Stables ?', BLUE, 21) };
  FX[19] = { fx: function(p, t){
    var o = '';
    [0, 1, 2].forEach(function(k){
      var by = Math.abs(Math.sin(t * 6 + k * 1.3)) * 22;
      o += '<text x="' + (630 + k * 110) + '" y="' + f1(1050 - by) + '" font-size="84" text-anchor="middle" opacity="' + f1(seg(p, k * .15, k * .15 + .25)) + '">🐴</text>';
    });
    return o + badge(740, 1120, 'horses', eob(seg(p, .4, .7)), BLUE, 28);
  } };
  FX[20] = { fx: function(p, t){
    var a = eio(seg(p, .04, .62)), b = eio(seg(p, .66, .95)) * .12;
    return (b > 0 ? walk(PATH.east, b) : walk(PATH.staff, a, { prints: 0 })) + badge(960, 630, 'turn right', eob(seg(p, .66, .9)), BLUE, 28);
  } };
  FX[21] = { fx: function(p, t){
    var f = .12 + eio(seg(p, .04, .85)) * .88;
    return walk(PATH.east, f, { prints: .12 }) + badge(1070, 340, 'the dock', eob(seg(p, .1, .3)), BLUE, 24) + badge(1000, 215, 'canal bridge', eob(seg(p, .45, .65)), ORG, 24) + badge(1125, 112, 'The Stables', eob(seg(p, .82, .98)), BLUE, 26);
  } };
  FX[22] = { fx: function(p, t){ return card('Old School ?', GREEN, seg(p, 0, .3)); }, kp: topicCard('Old School ?', GREEN, 24) };
  FX[23] = { fx: function(p, t){
    var f = eio(seg(p, .06, .92));
    return walk(PATH.ne, f, { prints: 0 }) + badge(610, 960, 'northeast', eob(seg(p, .15, .4)), GREEN, 28) + X.lineArrow(560, 905, 640, 835, eio(seg(p, .25, .6)), GREEN, 10);
  } };
  FX[24] = { fx: function(p, t){
    return walk(PATH.ne, 1, { still: true }) + (p > .15 ? X.ring(692, 690, t, GREEN, 34) + X.ring(692, 690, t + .5, GREEN, 34) : '') + badge(745, 590, 'Old School', eob(seg(p, .2, .5)), GREEN, 28) + badge(870, 720, 'Stafford St.', eob(seg(p, .55, .75)), GREEN, 22) + badge(540, 650, 'Rigby Rd.', eob(seg(p, .7, .9)), GREEN, 22);
  } };
  FX[25] = { fx: function(p, t){
    var d = Math.floor(t * 2.5) % 3, o = '';
    for(var i = 0; i < 3; i++) o += '<circle cx="' + (720 + i * 56) + '" cy="' + f1(1000 - (i === d ? 16 : 0)) + '" r="16" fill="' + BLUE + '" stroke="#fff" stroke-width="4"/>';
    return o;
  } };
  /* ---------- Mũi tên chỉ hướng (thẳng / rẽ / vòng) + vẽ đè hình vuông ---------- */
  function dir(path, f0, f1, p, col, w){
    if(p <= 0) return '';
    var n = 26, d = '', e = lerp(f0, f1, p), q, i;
    for(i = 0; i <= n; i++){ q = path.at(lerp(f0, e, i / n)); d += (i ? 'L' : 'M') + f1x(q.x) + ' ' + f1x(q.y); }
    var a = path.at(e), b = path.at(e - (f1 > f0 ? .02 : -.02)), ang = Math.atan2(a.y - b.y, a.x - b.x);
    return '<path d="' + d + '" fill="none" stroke="#fff" stroke-width="' + ((w || 13) + 8) + '" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + (w || 13) + '" stroke-linecap="round" stroke-linejoin="round"/>' + (p > .06 ? X.arrowHead(a.x, a.y, ang, col, 34) : '');
  }
  function f1x(v){ return Math.round(v * 10) / 10; }
  function sq(poly, p, col){
    if(p <= 0) return '';
    return X.polyTrace(poly, eio(p), col, 10) + '<polygon points="' + X.pts(poly) + '" fill="' + col + '" fill-opacity="' + f1(.2 * seg(p, .6, 1)) + '"/>';
  }
  var TL = mk([[578, 832], [560, 818], [530, 800], [498, 784]]);
  var ARW = [];
  ARW[2] = function(p){ return sq(G.TICKET, seg(p, .45, .8), RED); };
  ARW[5] = function(p){ return dir(PATH.toJ1, .2, .97, seg(p, .08, .62), BLUE) + badge(700, 905, 'straight on', eob(seg(p, .2, .45)), BLUE, 24) + dir(PATH.rigby, 0, .3, seg(p, .7, .96), ORG); };
  ARW[6] = function(p){ return dir(PATH.rigby, .1, .7, seg(p, .06, .94), BLUE) + badge(730, 610, 'straight on', eob(seg(p, .2, .45)), BLUE, 24); };
  ARW[7] = function(p){ return sq(rect(375, 300, 53, 52), seg(p, .72, .95), BROWN); };
  ARW[10] = function(p){ return dir(PATH.staff, .15, .96, seg(p, .05, .95), BLUE) + badge(800, 800, 'straight on', eob(seg(p, .2, .45)), BLUE, 24) + sq(G.DOCK, seg(p, .82, 1), BLUE); };
  ARW[11] = function(p){ return sq(G.CAFE, seg(p, .3, .62), BROWN); };
  ARW[12] = function(p){ return dir(PATH.lane, .02, .98, seg(p, .05, .75), RED) + badge(940, 470, 'straight on', eob(seg(p, .2, .45)), RED, 24) + sq(rect(812, 312, 50, 50), seg(p, .72, .95), RED); };
  ARW[15] = function(p){ return dir(PATH.toTurn, .35, 1, seg(p, .05, .5), BLUE) + dir(TL, 0, 1, seg(p, .52, .85), ORG); };
  ARW[16] = function(p){ return dir(PATH.loop, .02, .62, seg(p, .05, .96), BLUE, 12); };
  ARW[17] = function(p){ return dir(PATH.loop, .62, .99, seg(p, .05, .78), BLUE, 12) + sq(rect(212, 782, 50, 50), seg(p, .78, .98), PUR); };
  ARW[20] = function(p){ return dir(PATH.staff, .55, 1, seg(p, .04, .6), BLUE) + dir(PATH.east, 0, .22, seg(p, .64, .92), ORG); };
  ARW[21] = function(p){ return dir(PATH.east, .12, .68, seg(p, .06, .5), BLUE, 12) + dir(PATH.east, .74, .97, seg(p, .52, .82), ORG, 12) + sq(rect(1095, 148, 50, 50), seg(p, .82, 1), BLUE); };
  ARW[23] = function(p){ return dir(PATH.ne, .02, .98, seg(p, .1, .85), GREEN); };
  ARW[24] = function(p){ return sq(rect(672, 605, 52, 50), seg(p, .2, .5), GREEN); };
  S.forEach(function(s, i){
    var f = FX[i] && FX[i].fx, ar = ARW[i];
    s.fx = ar ? function(p, t){ return (f ? f(p, t) : '') + ar(p, t); } : f;
    s.kp = FX[i] && FX[i].kp;
  });

  /* Làm mờ phần không liên quan */
  var Fl = X.Fl, Fc = X.Fc, Fp = X.Fp, FOC = [];
  FOC[2] = [Fc(TO[0], TO[1], 170)];
  FOC[9] = [Fc(770, 990, 210)];
  FOC[19] = [Fc(740, 1040, 240)];
  FOC[5] = [Fl(PATH.toJ1, 0, 1, 130), Fl(PATH.rigby, 0, .15, 120)];
  FOC[6] = [Fl(PATH.rigby, .05, .7, 120)];
  FOC[7] = [Fl(PATH.rigby, .5, 1, 130), Fc(400, 340, 130), Fp(rect(150, 208, 850, 58), 24)];
  FOC[10] = [Fl(PATH.staff, 0, 1, 130), Fc(950, 420, 110)];
  FOC[11] = [Fc(850, 520, 160)];
  FOC[12] = [Fl(PATH.lane, 0, 1, 130), Fc(780, 440, 130)];
  FOC[15] = [Fl(PATH.toTurn, 0, 1, 130), Fl(PATH.loop, 0, .12, 120)];
  FOC[16] = [Fl(PATH.loop, 0, .7, 130)];
  FOC[17] = [Fl(PATH.loop, .5, 1, 130), Fc(330, 880, 130)];
  FOC[20] = [Fl(PATH.staff, .4, 1, 130), Fl(PATH.east, 0, .2, 130)];
  FOC[21] = [Fl(PATH.east, .05, 1, 130), Fc(1070, 230, 110), Fc(950, 410, 110)];
  FOC[23] = [Fl(PATH.ne, 0, 1, 170)];
  FOC[24] = [Fc(690, 660, 190)];

  var ZOOM = [[645, 610, 1], [645, 610, 1], [480, 950, 1.8], [645, 610, 1], [645, 610, 1], [560, 880, 1.6], [580, 560, 1.8], [560, 480, 1.8], [645, 610, 1], [900, 950, 1.5],
    [650, 800, 1.6], [830, 520, 2], [850, 480, 2], [645, 610, 1], [645, 610, 1], [520, 880, 2], [230, 860, 1.8], [240, 880, 1.9], [645, 610, 1], [900, 880, 1.5],
    [760, 640, 1.6], [1000, 400, 1.8], [645, 610, 1], [560, 850, 1.6], [640, 700, 2], [645, 610, 1]];

  var HOT = [
    ['C', G.C, 7], ['F', G.F, 12], ['A', G.A, 17], ['H', G.H, 21], ['E', G.E, 24], ['CAFE', G.CAFE, 11], ['DOCK', G.DOCK, 10], ['BRIDGE', G.BRIDGE, 21], ['HILL', G.HILL, 17], ['TICKET', G.TICKET, 2]
  ];

  I8_MAPLISTEN.register({ n: 2, title: 'Practice 2', sub: 'Willford Living Museum', img: 'lmap/willford-map.jpg', aud: 'lmap/willford-map.mp3', best: 'i8-pracmap-best-p2',
    topics: TOPICS, S: S, QS: QS, letters: 'ABCDEFGH'.split(''), hot: HOT, zoom: ZOOM, foc: FOC, rel: [
      { s: 7, at: .72, en: 'Old Bakery: right next to the canal', vi: 'Tiệm bánh cũ nằm ngay cạnh con kênh', col: BROWN, slot: 0 },
      { s: 12, at: .3, en: "Doctor's Surgery: just past the cafe", vi: 'Đi qua quán cà phê là thấy phòng khám ngay đó', col: RED, slot: 0 },
      { s: 17, at: .55, en: "Cooper's Cottage: right on the summit of Jack's Hill", vi: 'Nhà Cooper nằm ngay trên đỉnh đồi Jack', col: PUR, slot: 0 },
      { s: 21, at: .5, en: 'The Stables: across the bridge over the canal', vi: 'Chuồng ngựa ở bên kia cây cầu bắc qua kênh', col: BLUE, slot: 0 },
      { s: 24, at: .35, en: 'Old School: right on the corner of Stafford St. and Rigby Rd.', vi: 'Trường học cũ nằm ngay góc phố Stafford và đường Rigby', col: GREEN, slot: 0 }
    ], W: W, H: H, dur: 112.5, cardX: 420, cardY: 168, cardS: .85, dimC: '#eef2e2' });
})();
