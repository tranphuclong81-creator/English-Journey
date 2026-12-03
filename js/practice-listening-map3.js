/* ---------- Luyện tập Listening · Map · Practice 3 (Hillside Community Park) ----------
   Bài tự soạn: bản đồ tự vẽ, kịch bản tự viết, giọng đọc tổng hợp (macOS). Nguồn ở src/map3/ (chạy build.sh để tạo lại file này).
   Dùng chung bộ máy với Practice 1 (js/practice-listening-map.js). Ảnh: lmap/park-map.png, audio: lmap/park.wav. */
(function(){
  if(!window.I8_MAPLISTEN) return;
  var X = I8_MAPLISTEN.H, C = X.C, badge = X.badge, card = X.card, lerp = X.lerp, clamp = X.clamp, eio = X.eio, eob = X.eob, eo = X.eo, seg = X.seg, f1 = X.f1;
  var BLUE = C.BLUE, GREEN = C.GREEN, RED = C.RED, ORG = C.ORG, YEL = C.YEL, PUR = C.PUR, BROWN = '#b4691f', PINK = '#d9467a';
  var W = 1200, H = 900;
  var IMG = "lmap/park-map.png";
  var AUD = "lmap/park.wav";

  var TOPICS = [["Tổng quan bản đồ", "Overview of the map"], ["Trung tâm du khách", "Visitor Centre"], ["Quán cà phê", "Café"], ["Cho thuê thuyền", "Boat hire"], ["Sân chơi phiêu lưu", "Adventure playground"], ["Khu dã ngoại", "Picnic area"], ["Chòi ngắm chim", "Bird hide"]];
  var S = [[0, 0.6, 6.99, "You will hear a park ranger giving information to some new volunteers at Hillside Community Park.", "Em sẽ nghe một nhân viên kiểm lâm giới thiệu thông tin cho các tình nguyện viên mới ở Công viên cộng đồng Hillside." ], [0, 7.44, 10.52, "Look at the map. Questions one to six.", "Hãy nhìn bản đồ. Câu hỏi từ một đến sáu." ], [0, 12.12, 16.44, "Good morning, everyone, and welcome to Hillside Community Park.", "Chào buổi sáng mọi người, chào mừng đến Công viên cộng đồng Hillside." ], [0, 16.89, 21.84, "Before you start, let's have a quick look at the map, so you know where everything is.", "Trước khi bắt đầu, chúng ta xem nhanh bản đồ để các bạn biết mọi thứ nằm ở đâu." ], [0, 22.29, 27.1, "Right now, we're standing at the main gate, at the bottom of the map, on Mill Road.", "Lúc này chúng ta đang đứng ở cổng chính, phía dưới bản đồ, trên đường Mill." ], [0, 27.55, 31.89, "From here, the main path goes straight up to the fountain in the middle of the park.", "Từ đây, lối đi chính chạy thẳng lên đài phun nước ở giữa công viên." ], [1, 32.89, 35.03, "First of all, the visitor centre.", "Trước hết là trung tâm du khách." ], [1, 35.48, 40.82, "As you come in through the main gate, there are two small buildings, one on each side of the path.", "Khi đi vào qua cổng chính, có hai tòa nhà nhỏ, mỗi bên lối đi một tòa." ], [1, 41.27, 44.73, "The one on your left is just a store room for the gardeners' tools.", "Tòa bên tay trái chỉ là kho để dụng cụ của người làm vườn." ], [1, 45.18, 50.18, "The visitor centre is the one on your right, so that's where you'll collect your uniforms.", "Trung tâm du khách là tòa bên tay phải, các bạn sẽ nhận đồng phục ở đó." ], [2, 51.18, 55.07, "Next, the café, which gets very busy at weekends.", "Tiếp theo là quán cà phê, cuối tuần rất đông khách." ], [2, 55.52, 60.17, "Walk up the main path as far as the fountain, and then turn left towards the lake.", "Đi theo lối chính tới đài phun nước, rồi rẽ trái về phía hồ." ], [2, 60.62, 65.86, "The café is about halfway between the fountain and the lake, on the right-hand side of the path.", "Quán cà phê nằm khoảng giữa đài phun nước và hồ, ở bên tay phải lối đi." ], [3, 66.86, 69.12, "A lot of visitors ask about the boat hire.", "Rất nhiều du khách hỏi về chỗ cho thuê thuyền." ], [3, 69.57, 75.02, "Until last year, it was right next to the café, but it's now on the southern shore of the lake.", "Cho đến năm ngoái nó nằm ngay cạnh quán cà phê, nhưng giờ nó ở bờ phía nam của hồ." ], [3, 75.47, 81.22, "So, from the café, just follow the path round the bottom of the lake, and you'll find it there.", "Vậy từ quán cà phê, cứ đi theo lối vòng quanh phía dưới hồ là sẽ thấy nó." ], [4, 82.22, 85.64, "Families with young children will want the adventure playground.", "Các gia đình có con nhỏ sẽ muốn tìm sân chơi phiêu lưu." ], [4, 86.09, 90.44, "From the fountain, take the path that goes east, past the rose garden.", "Từ đài phun nước, đi theo lối về hướng đông, đi qua vườn hoa hồng." ], [4, 90.89, 94.77, "Keep going until you get to the sports field, and then turn right.", "Cứ đi tiếp tới sân thể thao rồi rẽ phải." ], [4, 95.22, 101.01, "The playground isn't on the field itself. It's just below it, in the south-east corner of the park.", "Sân chơi không nằm trên sân thể thao. Nó ở ngay bên dưới, ở góc đông nam của công viên." ], [5, 102.01, 103.68, "Now, the picnic area.", "Bây giờ là khu dã ngoại." ], [5, 104.13, 105.74, "There are two hills in the park.", "Trong công viên có hai ngọn đồi." ], [5, 106.19, 112.0, "The small one in the north-east corner belongs to Ashby Farm, so please don't send visitors up there.", "Ngọn đồi nhỏ ở góc đông bắc thuộc về trang trại Ashby, nên đừng chỉ du khách lên đó." ], [5, 112.45, 118.18, "The picnic area is on top of Beacon Hill, right at the end of the path that goes north from the fountain.", "Khu dã ngoại nằm trên đỉnh đồi Beacon, ngay cuối lối đi chạy về phía bắc từ đài phun nước." ], [6, 119.18, 121.02, "And finally, the bird hide.", "Và cuối cùng là chòi ngắm chim." ], [6, 121.47, 124.96, "It's on the north-western edge of the lake, hidden among the trees.", "Nó nằm ở mép tây bắc của hồ, ẩn giữa những hàng cây." ], [6, 125.41, 129.94, "Please remind visitors to keep quiet there, so they don't frighten the birds.", "Nhớ nhắc du khách giữ yên lặng ở đó để không làm chim sợ." ], [6, 130.39, 133.12, "Right, let's go and get your uniforms.", "Được rồi, giờ chúng ta đi lấy đồng phục nhé." ] ].map(function(a, i){ return { i: i, tp: a[0], t0: a[1], t1: a[2], en: a[3], vi: a[4] }; });
  var QS = [{"q": "Visitor Centre", "a": "G", "s": 9}, {"q": "Café", "a": "D", "s": 12}, {"q": "Boat hire", "a": "I", "s": 14}, {"q": "Adventure playground", "a": "H", "s": 19}, {"q": "Picnic area", "a": "B", "s": 23}, {"q": "Bird hide", "a": "A", "s": 25}];

  /* ---------- Hình học (toạ độ bản đồ 1200 × 900) ---------- */
  var mk = X.mkPath, rect = X.rect;
  function loop(u0, u1, n){ var a = [], i; for(i = 0; i <= n; i++){ var u = lerp(u0, u1, i / n); a.push([220 + 182 * Math.cos(u), 400 + 164 * Math.sin(u)]); } return a; }
  var GT = [600, 843];
  var PATH = {
    toF: mk([[600, 845], [600, 482]], false),
    west: mk([[600, 482], [588, 452], [560, 441], [520, 440], [470, 440]]),
    boat: mk([[470, 440], [430, 440]].concat(loop(.246, 1.66, 24))),
    east: mk([[600, 482], [614, 452], [650, 441], [760, 440], [858, 440], [860, 470], [860, 598], [874, 612], [1000, 612]]),
    north: mk([[600, 400], [600, 300], [606, 252], [616, 214], [642, 165]]),
    hide: mk([[600, 400], [590, 432], [560, 440], [430, 440]].concat(loop(.246, -2.43, 36)))
  };
  var B = { F: rect(488, 752, 62, 54), G: rect(650, 752, 62, 54), D: rect(435, 365, 40, 30), I: rect(185, 585, 40, 30), H: rect(985, 625, 40, 30), A: rect(60, 281, 40, 30), C: rect(990, 137, 40, 30),
    FIELD: rect(880, 330, 250, 205), ROSE: rect(686, 360, 120, 54), PARK: rect(22, 22, 1156, 822) };

  function walk(path, f, o){ return X.walkerOn(path, f, BLUE, .7, o || {}); }
  function topicCard(txt, col, last){ return function(t, idx){ return idx <= last ? card(txt, col) : ''; }; }
  function bird(x, y, t, k){ var fl = Math.sin(t * 9 + k) * 10; return '<g transform="translate(' + f1(x + Math.sin(t * 1.3 + k) * 30) + ',' + f1(y + Math.cos(t * 1.1 + k) * 14) + ')"><path d="M-26,' + f1(-fl) + ' Q-12,-6 0,4 Q12,-6 26,' + f1(-fl) + '" fill="none" stroke="#333" stroke-width="5" stroke-linecap="round"/></g>'; }
  function ex(x, y, p){ if(p <= 0) return ''; var s = eob(p) * 1.3; return '<g transform="translate(' + x + ',' + y + ') scale(' + f1(s) + ')"><circle r="30" fill="#fff" stroke="' + RED + '" stroke-width="6"/><path d="M-13,-13 L13,13 M13,-13 L-13,13" stroke="' + RED + '" stroke-width="8" stroke-linecap="round"/></g>'; }
  function tick(x, y, p){ if(p <= 0) return ''; var s = eob(p) * 1.3; return '<g transform="translate(' + x + ',' + y + ') scale(' + f1(s) + ')"><circle r="30" fill="#fff" stroke="' + GREEN + '" stroke-width="6"/><path d="M-14,1 L-4,12 L15,-11" fill="none" stroke="' + GREEN + '" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g>'; }
  /* mũi tên chỉ hướng dọc đường + tô sáng một ô */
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

  var FX = [];
  FX[0] = { fx: function(p, t){ return X.polyTrace(B.PARK, eo(p), BLUE, 8); } };
  FX[1] = { fx: function(p, t){ return X.polyTrace(B.PARK, 1, BLUE, 5) + badge(600, 450, 'Questions 1–6', eob(seg(p, .3, .7)), PUR, 34); } };
  FX[2] = { fx: function(p, t){ return badge(905, 130, 'Hillside Community Park', eob(seg(p, .4, .8)), GREEN, 24); } };
  FX[3] = { fx: function(p, t){ return X.qmark(600, 300, t, YEL); } };
  FX[4] = { fx: function(p, t){ return X.pin(GT[0], GT[1], eo(seg(p, 0, .5))) + badge(760, 790, 'You are here', eob(seg(p, .3, .6)), RED, 26) + badge(1000, 820, 'Mill Road', eob(seg(p, .7, .95)), BROWN, 22); },
    kp: function(t, idx){ return idx <= 9 ? X.pin(GT[0], GT[1], 1) : ''; } };
  FX[5] = { fx: function(p, t){ var f = eio(seg(p, .05, .85)); return walk(PATH.toF, f, { prints: 0 }) + (p > .8 ? X.ring(600, 440, t, BLUE, 40) : '') + badge(720, 530, 'the fountain', eob(seg(p, .75, .95)), BLUE, 24); } };
  FX[6] = { fx: function(p, t){ return card('Visitor Centre ?', GREEN, seg(p, 0, .35)); }, kp: topicCard('Visitor Centre ?', GREEN, 9) };
  FX[7] = { fx: function(p, t){ return walk(PATH.toF, .12, { still: true }) + sq(B.F, seg(p, .3, .6), ORG) + sq(B.G, seg(p, .5, .8), ORG) + badge(600, 690, 'one on each side', eob(seg(p, .55, .85)), ORG, 22); } };
  FX[8] = { fx: function(p, t){ return walk(PATH.toF, .12, { still: true }) + sq(B.F, 1, RED) + badge(400, 660, 'on your left: store room', eob(seg(p, .2, .5)), RED, 20) + ex(519, 712, seg(p, .6, .85)); } };
  FX[9] = { fx: function(p, t){ return walk(PATH.toF, .12, { still: true }) + ex(519, 712, 1) + sq(B.G, seg(p, .1, .45), GREEN) + badge(820, 660, 'on your right', eob(seg(p, .1, .4)), GREEN, 22) + badge(790, 840, 'Visitor Centre', eob(seg(p, .4, .7)), GREEN, 22) + tick(681, 712, seg(p, .5, .75)); } };
  FX[10] = { fx: function(p, t){ return card('Café ?', BROWN, seg(p, 0, .35)); }, kp: topicCard('Café ?', BROWN, 12) };
  FX[11] = { fx: function(p, t){ var a = eio(seg(p, .04, .6)), b = eio(seg(p, .66, .95)) * .25;
    return (b > 0 ? walk(PATH.west, b) : walk(PATH.toF, a)) + badge(470, 520, 'turn left', eob(seg(p, .62, .85)), ORG, 24); } };
  FX[12] = { fx: function(p, t){ var f = .25 + eio(seg(p, .04, .6)) * .75;
    return walk(PATH.west, f, { prints: .25 }) + badge(520, 520, 'halfway', eob(seg(p, .2, .45)), BROWN, 20) + badge(620, 300, 'right-hand side', eob(seg(p, .55, .8)), BROWN, 18) + tick(455, 352, seg(p, .75, .95)); } };
  FX[13] = { fx: function(p, t){ return card('Boat hire ?', BLUE, seg(p, 0, .35)); }, kp: topicCard('Boat hire ?', BLUE, 15) };
  FX[14] = { fx: function(p, t){ return sq(B.D, seg(p, .05, .3), RED) + badge(455, 300, 'until last year', eob(seg(p, .1, .35)), RED, 20) + ex(455, 352, seg(p, .4, .55)) +
    sq(B.I, seg(p, .6, .85), BLUE) + badge(240, 690, 'southern shore', eob(seg(p, .65, .9)), BLUE, 22) + (p > .7 ? X.ring(205, 600, t, BLUE, 30) : ''); } };
  FX[15] = { fx: function(p, t){ var f = eio(seg(p, .05, .9)); return walk(PATH.boat, f, { prints: 0 }) + badge(360, 620, 'round the bottom of the lake', eob(seg(p, .2, .45)), BLUE, 18) + tick(205, 645, seg(p, .85, 1)); } };
  FX[16] = { fx: function(p, t){ return card('Adventure playground ?', ORG, seg(p, 0, .35)); }, kp: topicCard('Adventure playground ?', ORG, 19) };
  FX[17] = { fx: function(p, t){ var f = eio(seg(p, .05, .9)) * .42; return walk(PATH.east, f, { prints: 0 }) + badge(700, 500, 'east', eob(seg(p, .1, .35)), ORG, 26) + badge(745, 300, 'rose garden', eob(seg(p, .55, .8)), PINK, 22); } };
  FX[18] = { fx: function(p, t){ var f = .42 + eio(seg(p, .05, .55)) * .1, g = eio(seg(p, .6, .95)) * .18;
    return walk(PATH.east, f + g, { prints: .42 }) + sq(B.FIELD, seg(p, .2, .55), GREEN) + badge(1005, 300, 'sports field', eob(seg(p, .25, .5)), GREEN, 22) + badge(780, 540, 'turn right', eob(seg(p, .6, .85)), ORG, 24); } };
  FX[19] = { fx: function(p, t){ var f = .7 + eio(seg(p, .05, .55)) * .3;
    return walk(PATH.east, f, { prints: .6 }) + ex(1005, 432, seg(p, .1, .3)) + badge(1005, 480, 'not on the field', eob(seg(p, .1, .35)), RED, 18) + sq(B.H, seg(p, .5, .75), ORG) + badge(1010, 740, 'south-east corner', eob(seg(p, .6, .85)), ORG, 20) + tick(1005, 680, seg(p, .8, 1)); } };
  FX[20] = { fx: function(p, t){ return card('Picnic area ?', PUR, seg(p, 0, .35)); }, kp: topicCard('Picnic area ?', PUR, 23) };
  FX[21] = { fx: function(p, t){ return (p > .2 ? X.ring(600, 150, t, PUR, 60) : '') + (p > .5 ? X.ring(1040, 165, t + .4, PUR, 50) : '') + badge(600, 280, 'hill 1', eob(seg(p, .2, .45)), PUR, 22) + badge(1040, 300, 'hill 2', eob(seg(p, .5, .75)), PUR, 22); } };
  FX[22] = { fx: function(p, t){ return badge(1000, 300, 'small hill: Ashby Farm', eob(seg(p, .1, .4)), RED, 18) + ex(1050, 128, seg(p, .55, .8)); } };
  FX[23] = { fx: function(p, t){ var f = eio(seg(p, .3, .85));
    return ex(1050, 128, 1) + walk(PATH.north, f, { prints: 0 }) + badge(820, 250, 'the path that goes north', eob(seg(p, .35, .6)), PUR, 18) + badge(430, 150, 'top of Beacon Hill', eob(seg(p, .1, .35)), PUR, 20) + tick(650, 128, seg(p, .85, 1)); } };
  FX[24] = { fx: function(p, t){ return card('Bird hide ?', GREEN, seg(p, 0, .35)); }, kp: topicCard('Bird hide ?', GREEN, 26) };
  FX[25] = { fx: function(p, t){ var f = eio(seg(p, .04, .9));
    return walk(PATH.hide, f, { prints: 0 }) + badge(250, 200, 'north-western edge', eob(seg(p, .3, .55)), GREEN, 20) + badge(140, 360, 'among the trees', eob(seg(p, .6, .85)), GREEN, 18) + tick(110, 268, seg(p, .88, 1)); } };
  FX[26] = { fx: function(p, t){ var o = ''; for(var k = 0; k < 4; k++) if(p > k * .12) o += bird(180 + k * 50, 230 + (k % 2) * 30, t, k);
    return o + badge(220, 330, 'shh… keep quiet', eob(seg(p, .2, .5)), GREEN, 20); } };
  FX[27] = { fx: function(p, t){ var d = Math.floor(t * 2.5) % 3, o = '';
    for(var i = 0; i < 3; i++) o += '<circle cx="' + (650 + i * 50) + '" cy="' + f1(780 - (i === d ? 14 : 0)) + '" r="14" fill="' + BLUE + '" stroke="#fff" stroke-width="4"/>';
    return o; } };

  var ARW = [];
  ARW[5] = function(p){ return dir(PATH.toF, .15, .97, seg(p, .05, .8), BLUE); };
  ARW[11] = function(p){ return dir(PATH.toF, .2, 1, seg(p, .05, .6), BLUE) + dir(PATH.west, 0, .45, seg(p, .66, .95), ORG); };
  ARW[12] = function(p){ return dir(PATH.west, .25, .98, seg(p, .05, .6), BLUE) + sq(B.D, seg(p, .7, .95), BROWN); };
  ARW[15] = function(p){ return dir(PATH.boat, .02, .97, seg(p, .05, .85), BLUE); };
  ARW[17] = function(p){ return dir(PATH.east, .02, .42, seg(p, .05, .9), ORG) + sq(B.ROSE, seg(p, .55, .85), PINK); };
  ARW[18] = function(p){ return dir(PATH.east, .42, .52, seg(p, .05, .5), ORG) + dir(PATH.east, .52, .7, seg(p, .6, .95), RED); };
  ARW[19] = function(p){ return dir(PATH.east, .7, .99, seg(p, .05, .55), ORG); };
  ARW[23] = function(p){ return dir(PATH.north, .02, .98, seg(p, .3, .85), PUR) + sq(rect(620, 106, 60, 44), seg(p, .8, 1), PUR); };
  ARW[25] = function(p){ return dir(PATH.hide, .05, .98, seg(p, .04, .9), GREEN, 10) + sq(B.A, seg(p, .85, 1), GREEN); };
  S.forEach(function(s, i){
    var f = FX[i] && FX[i].fx, ar = ARW[i];
    s.fx = ar ? function(p, t){ return (f ? f(p, t) : '') + ar(p, t); } : f;
    s.kp = FX[i] && FX[i].kp;
  });

  /* Làm mờ phần không liên quan */
  var Fl = X.Fl, Fc = X.Fc, Fp = X.Fp, FOC = [];
  FOC[4] = [Fc(600, 815, 150)];
  FOC[5] = [Fl(PATH.toF, 0, 1, 130), Fc(600, 440, 80)];
  FOC[7] = [Fc(600, 780, 170)]; FOC[8] = [Fp(B.F, 50), Fc(600, 800, 60)]; FOC[9] = [Fp(B.G, 50), Fp(B.F, 30), Fc(600, 800, 60)];
  FOC[11] = [Fl(PATH.toF, 0, 1, 120), Fl(PATH.west, 0, .5, 120)];
  FOC[12] = [Fl(PATH.west, 0, 1, 120), Fp(B.D, 50)];
  FOC[14] = [Fp(B.D, 50), Fp(B.I, 60)];
  FOC[15] = [Fl(PATH.boat, 0, 1, 120), Fp(B.I, 60)];
  FOC[17] = [Fl(PATH.east, 0, .45, 120), Fp(B.ROSE, 30)];
  FOC[18] = [Fl(PATH.east, .35, .72, 120), Fp(B.FIELD, 20)];
  FOC[19] = [Fl(PATH.east, .6, 1, 120), Fp(B.H, 60), Fp(B.FIELD, 10)];
  FOC[21] = [Fc(600, 150, 200), Fc(1040, 165, 130)]; FOC[22] = [Fc(1040, 165, 140)];
  FOC[23] = [Fl(PATH.north, 0, 1, 130), Fc(620, 140, 120)];
  FOC[25] = [Fl(PATH.hide, 0, 1, 110), Fp(B.A, 60)]; FOC[26] = [Fc(200, 260, 170)];

  var D0 = [600, 450, 1];
  var ZOOM = [D0, D0, D0, D0, [600, 790, 1.8], [600, 640, 1.4], D0, [600, 740, 1.6], [580, 740, 1.6], [620, 740, 1.6],
    D0, [560, 600, 1.5], [500, 430, 2], D0, [350, 500, 1.5], [330, 520, 1.6], D0, [720, 440, 1.7], [900, 470, 1.6], [960, 580, 1.8],
    D0, [800, 200, 1.4], [1020, 180, 2], [610, 260, 1.6], D0, [250, 330, 1.5], [200, 270, 2.2], D0];

  var HOT = [['A', B.A, 25], ['B', rect(626, 104, 48, 48), 23], ['C', B.C, 22], ['D', B.D, 12], ['E', B.ROSE, 17], ['F', B.F, 8], ['G', B.G, 9], ['H', B.H, 19], ['I', B.I, 14],
    ['FIELD', B.FIELD, 18], ['GATE', rect(560, 820, 80, 40), 4]];

  I8_MAPLISTEN.register({ n: 3, title: 'Practice 3', sub: 'Hillside Community Park', img: IMG, aud: AUD, best: 'i8-pracmap-best-p3',
    topics: TOPICS, S: S, QS: QS, letters: 'ABCDEFGHI'.split(''), hot: HOT, zoom: ZOOM, foc: FOC, rel: [
      { s: 9, at: .4, en: 'Visitor Centre: the building on your right as you come in', vi: 'Trung tâm du khách là tòa nhà bên tay phải khi đi vào cổng', col: GREEN, slot: 0 },
      { s: 12, at: .5, en: 'Café: halfway to the lake, on the right-hand side of the path', vi: 'Quán cà phê ở giữa đường tới hồ, bên tay phải lối đi', col: BROWN, slot: 0 },
      { s: 14, at: .6, en: 'Boat hire: on the southern shore of the lake (not by the café any more)', vi: 'Chỗ thuê thuyền ở bờ nam của hồ (không còn cạnh quán cà phê)', col: BLUE, slot: 0 },
      { s: 19, at: .5, en: 'Playground: just below the sports field, south-east corner', vi: 'Sân chơi ngay bên dưới sân thể thao, góc đông nam', col: ORG, slot: 0 },
      { s: 23, at: .4, en: 'Picnic area: on top of Beacon Hill (not the farm hill)', vi: 'Khu dã ngoại trên đỉnh đồi Beacon (không phải đồi của trang trại)', col: PUR, slot: 0 },
      { s: 25, at: .4, en: 'Bird hide: north-western edge of the lake, among the trees', vi: 'Chòi ngắm chim ở mép tây bắc của hồ, giữa hàng cây', col: GREEN, slot: 0 }
    ], W: W, H: H, dur: 134.12, cardX: 330, cardY: 745, cardS: .8, dimC: '#eef3df' });
})();
