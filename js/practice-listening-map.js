/* ---------- Luyện tập Listening · Map · Practice 1 (Map of Athletics Centre) ----------
   Hai chế độ: 1) Thi thật (nghe 1 lần, nối chữ cái A–I), 2) Luyện tập (hoạt hình trên bản đồ khớp từng câu audio + phụ đề Anh–Việt).
   Hoạt hình được vẽ hoàn toàn từ thời gian audio (currentTime) nên tua, tạm dừng, nghe lại từng câu đều khớp. */
(function(){
  var host = document.getElementById('practiceHostL'); if(!host) return;
  var MAP = 'lmap/athletics-map.jpg', AUD = 'lmap/athletics-map.mp3', BESTK = 'i8-pracmap-best-p1';
  var CARDX = 1020, CARDY = 80, CARDSC = 1, DIMC = '#f3edda', MW = 1536, MH = 1024, DUR = 153, LTITLE = 'Practice 1', LSUB = 'Map of Athletics Centre';

  /* ---------- Dữ liệu: 32 câu, mốc thời gian đo từ file audio ---------- */
  var TOPICS = [
    ['Tổng quan bản đồ', 'Overview of the map'],
    ['Bãi đỗ xe', 'Car park 3'],
    ['Phòng thay đồ', 'Changing rooms'],
    ['Trạm sơ cứu', 'First aid centre'],
    ['Quán cà phê', 'Cafe'],
    ['Áo phao và chèo thuyền kayak', 'Life jackets and kayaking']
  ];
  var S = [
    [0,0.43,4.01,"Okay, let's have a look at a map of the athletic center.","Được rồi, hãy cùng xem bản đồ của trung tâm điền kinh."],
    [0,4.57,14.03,"You can see Southgate Road along the bottom of the map going horizontally and there's Eastgate Road on the right hand side going from the bottom up to the top of the map.","Em thấy đường Southgate chạy ngang dọc theo phía dưới bản đồ, còn đường Eastgate ở bên phải, chạy từ dưới lên tận đầu trên của bản đồ."],
    [0,14.68,19.38,"And there's the main entrance also there at the bottom of the map on Southgate Road.","Và lối vào chính cũng nằm ở phía dưới bản đồ, trên đường Southgate."],
    [1,19.66,24.80,"So, first of all, you'll need to know where to send other parents to park their cars.","Trước hết, em cần biết chỉ các phụ huynh khác đến đâu để đỗ xe."],
    [1,25.26,26.61,"That'll be car park 3.","Đó sẽ là bãi đỗ xe số 3."],
    [1,26.95,31.67,"Actually, there are several car parks at the center on both sides of the main entrance.","Thực ra trung tâm có nhiều bãi đỗ xe ở cả hai bên lối vào chính."],
    [1,32.14,34.36,"See the large square shaped area on the map.","Hãy nhìn khu vực hình vuông lớn trên bản đồ."],
    [1,34.89,37.83,"Car park 3 is the top half of that square just below the trees.","Bãi đỗ xe số 3 là nửa trên của hình vuông đó, ngay bên dưới hàng cây."],
    [1,38.19,41.73,"So, please send parents over there.","Vì vậy, hãy chỉ các phụ huynh đến đó nhé."],
    [2,42.38,43.64,"Now, the changing rooms.","Bây giờ là các phòng thay đồ."],
    [2,43.82,45.96,"You'll need to know where to find them.","Em cần biết tìm chúng ở đâu."],
    [2,46.55,48.80,"I remember they used to be up near the running track.","Tôi nhớ trước đây chúng ở gần đường chạy."],
    [2,49.22,56.65,"You can see the running track is that large oval area on the map, but the changing rooms are much more conveniently located now.","Em thấy đường chạy là khu vực hình bầu dục lớn trên bản đồ, nhưng giờ các phòng thay đồ được đặt ở chỗ thuận tiện hơn nhiều."],
    [2,57.24,60.05,"All you have to do is come in through the main entrance.","Em chỉ cần đi vào qua lối vào chính."],
    [2,60.36,66.00,"Immediately take the road that goes off left and aim for the building that looks a bit like a cross.","Rẽ ngay vào con đường đi sang bên trái và hướng đến tòa nhà trông hơi giống hình chữ thập."],
    [2,66.50,69.46,"That's where the kids will be getting changed for this year's sports day.","Đó là nơi các em nhỏ sẽ thay đồ cho ngày hội thể thao năm nay."],
    [3,70.40,71.98,"Right, the first aid center.","Được rồi, trạm sơ cứu."],
    [3,72.55,77.68,"Hopefully, we won't be taking too many children there, but you do need to know where it is.","Hy vọng chúng ta sẽ không phải đưa nhiều trẻ đến đó, nhưng em cần biết nó ở đâu."],
    [3,78.01,83.41,"So, if you're starting from the main entrance, the quickest route is to walk around the hall on the right hand side.","Nếu xuất phát từ lối vào chính, đường nhanh nhất là đi vòng qua hội trường ở phía bên phải."],
    [3,83.74,87.90,"There's no path, so you'll be walking on the grass.","Không có đường đi, nên em sẽ đi trên cỏ."],
    [3,88.36,92.85,"Keep straight on, so you walking between the main field and the oval running track.","Cứ đi thẳng, tức là đi giữa sân chính và đường chạy hình bầu dục."],
    [3,93.47,100.68,"And then you can see on the map there that the first aid center is just above those two locations and right below that little bridge.","Rồi em sẽ thấy trên bản đồ, trạm sơ cứu nằm ngay phía trên hai địa điểm đó và ngay bên dưới cây cầu nhỏ."],
    [4,102.26,105.09,"The cafe is a bit of a walk from the main entrance.","Quán cà phê hơi xa một chút so với lối vào chính."],
    [4,105.41,112.74,"It's in that long narrow building, the one that's near the northern end of East Gate Road and sort of above the oval running track.","Nó nằm trong tòa nhà dài và hẹp, gần đầu phía bắc của đường Eastgate và hơi phía trên đường chạy hình bầu dục."],
    [4,113.40,117.98,"If you're walking from the hall, you'll probably want to cut through that line of trees to get up there.","Nếu em đi từ hội trường, có lẽ em sẽ muốn cắt qua hàng cây đó để lên tới đó."],
    [4,118.66,126.68,"Anyway, you can see that that building is divided into two and you want the room with a view of the river, not of Eastgate Road.","Dù sao, em thấy tòa nhà đó được chia làm hai và em cần căn phòng nhìn ra sông, chứ không phải nhìn ra đường Eastgate."],
    [5,127.68,132.89,"Finally, when the kids go kayaking on the river, they'll all have to be wearing life jackets.","Cuối cùng, khi các em đi chèo thuyền kayak trên sông, tất cả đều phải mặc áo phao."],
    [5,133.41,136.99,"The life jackets are kept in a small building near the boat house.","Áo phao được cất trong một tòa nhà nhỏ gần nhà thuyền."],
    [5,137.58,142.51,"There's no actual road to the life jacket shed, but it's just a short walk from the boat house.","Không có con đường thật sự nào đến nhà kho áo phao, nhưng chỉ cần đi bộ một đoạn ngắn từ nhà thuyền."],
    [5,142.84,145.54,"You can see it there, not far from Southgate Road.","Em thấy nó ở đó, không xa đường Southgate."],
    [5,146.09,151.01,"So, make sure no one gets into a kayak without first getting themselves a life jacket.","Vậy hãy đảm bảo không ai lên thuyền kayak khi chưa lấy áo phao."],
    [5,151.46,152.72,"So the other thing that you...","Và một điều nữa là em..."]
  ].map(function(a, i){ return { i: i, tp: a[0], t0: a[1], t1: a[2], en: a[3], vi: a[4] }; });

  /* Câu hỏi thi thật: nối vị trí với chữ cái trên bản đồ */
  var QS = [
    { q: 'Car park 3', a: 'E', s: 7 },
    { q: 'Changing rooms', a: 'G', s: 14 },
    { q: 'First aid centre', a: 'A', s: 21 },
    { q: 'Cafe', a: 'B', s: 25 },
    { q: 'Life jackets', a: 'F', s: 29 }
  ];
  var LETTERS = 'ABCDEFGHI'.split('');

  /* ---------- Hình học trên bản đồ (toạ độ ảnh 1536 × 1024) ---------- */
  function rect(x, y, w, h){ return [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]; }
  var G = {
    A: rect(910, 242, 136, 55),
    B: [[1250,168],[1208,202],[1269,272],[1311,238]],
    C: [[1311,238],[1269,272],[1330,344],[1370,306]],
    BC: [[1250,168],[1208,202],[1330,344],[1370,306]],
    D: [[513,483],[558,527],[512,570],[470,527]],
    E: rect(1013, 622, 250, 118),
    I: rect(1013, 742, 250, 112),
    SQ: rect(1013, 622, 250, 232),
    F: [[192,712],[244,752],[188,816],[140,775]],
    G: [[583,620],[632,620],[632,657],[672,657],[672,713],[632,713],[632,748],[583,748],[583,713],[542,713],[542,657],[583,657]],
    H: rect(432, 832, 300, 70),
    HALL: rect(763, 650, 162, 87),
    BOAT: [[441,543],[474,577],[284,750],[240,711]],
    BRIDGE: [[908,92],[975,88],[998,190],[930,210]]
  };
  var OVAL = { cx: 1125, cy: 372, rx: 133, ry: 100 };
  var ENT = [838, 930];
  var TREES = [[1083, 548], [1222, 508], [1000, 556]];

  /* ---------- Tiện ích ---------- */
  function clamp(v, a, b){ return v < a ? a : v > b ? b : v; }
  function lerp(a, b, t){ return a + (b - a) * t; }
  function eo(t){ t = clamp(t, 0, 1); return 1 - Math.pow(1 - t, 3); }
  function eio(t){ t = clamp(t, 0, 1); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function eob(t){ t = clamp(t, 0, 1); var c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); }
  function seg(p, a, b){ return clamp((p - a) / (b - a), 0, 1); }
  function rr(k){ var x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function esc(s){ return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function pts(a){ return a.map(function(p){ return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '); }
  function f1(n){ return (+n).toFixed(1); }

  function CR(p){
    var out = [], n = p.length;
    for(var i = 0; i < n - 1; i++){
      var p0 = p[Math.max(0, i - 1)], p1 = p[i], p2 = p[i + 1], p3 = p[Math.min(n - 1, i + 2)];
      for(var k = 0; k < 10; k++){
        var t = k / 10, t2 = t * t, t3 = t2 * t;
        out.push([0, 1].map(function(j){ return .5 * ((2 * p1[j]) + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3); }));
      }
    }
    out.push(p[n - 1]); return out;
  }
  function mkPath(p, smooth){
    var d = smooth === false ? p : CR(p), cum = [0];
    for(var i = 1; i < d.length; i++) cum.push(cum[i - 1] + Math.hypot(d[i][0] - d[i - 1][0], d[i][1] - d[i - 1][1]));
    return { d: d, cum: cum, len: cum[cum.length - 1], at: function(f){
      var s = clamp(f, 0, 1) * this.len, i = 1;
      while(i < this.cum.length - 1 && this.cum[i] < s) i++;
      var a = this.d[i - 1], b = this.d[i], l = (this.cum[i] - this.cum[i - 1]) || 1, u = clamp((s - this.cum[i - 1]) / l, 0, 1);
      return { x: lerp(a[0], b[0], u), y: lerp(a[1], b[1], u), dx: b[0] - a[0], dy: b[1] - a[1], s: s };
    } };
  }
  var PATH = {
    south: mkPath([[40, 975], [1500, 975]], false),
    east: mkPath([[1340, 1020], [1505, 0]], false),
    car: mkPath([[838, 985], [838, 880], [875, 812], [950, 770], [1030, 752], [1110, 730], [1262, 722]]),
    toG: mkPath([[838, 985], [838, 850], [800, 806], [745, 792], [712, 748], [694, 705]]),
    aid1: mkPath([[838, 985], [866, 880], [940, 822], [957, 740], [957, 652]]),
    aid2: mkPath([[957, 652], [975, 620], [975, 590]]),
    aid3: mkPath([[975, 590], [975, 540], [976, 500]]),
    cafe: mkPath([[838, 985], [866, 880], [935, 800], [960, 720], [1010, 610], [1090, 552], [1200, 524], [1292, 478], [1336, 400], [1334, 352]]),
    river: mkPath([[10, 690], [120, 640], [205, 586], [330, 492], [450, 402], [600, 302], [760, 218]]),
    jacket: mkPath([[300, 800], [236, 782], [214, 764], [262, 700], [262, 640], [232, 600]]),
    fWalk: mkPath([[322, 700], [270, 740], [212, 764]])
  };

  /* ---------- Hình vẽ SVG (chuỗi) ---------- */
  var BLUE = '#2b7de9', GREEN = '#1fa84f', RED = '#e5484d', ORG = '#ff8f1f', YEL = '#ffc933', PUR = '#7c5cff';
  function hl(){ return ''; }
  var FIXED = '', ZK = 1;
  var NOWT = 0, CT0 = 0, REL = [];
  function relBanners(t, idx){
    var s = S[idx], i, r, h = '', el = document.getElementById('mpRel');
    for(i = 0; i < REL.length; i++){
      r = REL[i]; if(r.s > idx || S[r.s].tp !== s.tp || idx > (r.until != null ? r.until : 999)) continue;
      var sr = S[r.s]; if(t < sr.t0 + r.at * Math.max(.3, sr.t1 - sr.t0)) continue;
      h += '<div class="mp-relc" style="border-color:' + r.col + '"><b>' + esc(r.en) + '</b><span>' + esc(r.vi) + '</span></div>';
    }
    if(el && el.getAttribute('data-k') !== h){ el.setAttribute('data-k', h); el.innerHTML = h; }
  }
  function card(text, col, p){
    if(p != null && p <= 0) return '';
    var fs = 46, w = text.length * fs * .56 + 80, dt = NOWT - CT0;
    if(dt < .15) return '';
    var pop = eob(clamp((dt - .15) / .45, 0, 1));
    var big = Math.min(1.9, MW * .74 / w) + .2 * clamp((dt - .15) / 1.6, 0, 1);
    var u = eio(clamp((dt - 1.8) / 1.4, 0, 1));
    var al = 1 - eio(clamp((dt - 4.2) / .9, 0, 1)); if(al <= 0) return '';
    var x = lerp(MW / 2, CARDX, u), y = lerp(MH / 2, CARDY, u), sc = lerp(big, CARDSC, u) * pop;
    FIXED += '<g opacity="' + f1(al) + '" transform="translate(' + f1(x) + ',' + f1(y) + ') scale(' + f1(sc) + ')"><rect x="' + f1(-w / 2) + '" y="-46" width="' + f1(w) + '" height="92" rx="46" fill="#fff" stroke="' + col + '" stroke-width="8"/><text x="0" y="16" text-anchor="middle" font-size="' + fs + '" font-weight="800" fill="#1b2430" font-family="inherit">' + esc(text) + '</text></g>';
    return '';
  }
  function badge(x, y, txt, p, col, fs){
    if(p <= 0) return ''; fs = (fs || 30) * 1.35; var w = txt.length * fs * .56 + 36, s = eob(p) / Math.pow(ZK, .55);
    return '<g transform="translate(' + f1(x) + ',' + f1(y) + ') scale(' + f1(s) + ')"><rect x="' + f1(-w / 2) + '" y="' + f1(-fs * .95) + '" width="' + f1(w) + '" height="' + f1(fs * 1.7) + '" rx="' + f1(fs * .5) + '" fill="' + (col || BLUE) + '" stroke="#fff" stroke-width="4"/><text x="0" y="' + f1(fs * .35) + '" text-anchor="middle" font-size="' + fs + '" font-weight="800" fill="#fff" font-family="inherit">' + esc(txt) + '</text></g>';
  }
  function trace(d, p, col, w, dash){
    if(dash) return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + (w || 8) + '" stroke-linecap="round" stroke-dasharray="' + dash + '" stroke-opacity="' + f1(p) + '"/>';
    return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + (w || 8) + '" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="' + f1(1 - p) + '"/>';
  }
  function polyTrace(poly, p, col, w){
    var d = 'M' + poly.map(function(q){ return q[0] + ' ' + q[1]; }).join('L') + 'Z';
    return trace(d, p, col, w);
  }
  function ovalTrace(p, col, w){
    var d = 'M' + (OVAL.cx - OVAL.rx) + ' ' + OVAL.cy + 'a' + OVAL.rx + ' ' + OVAL.ry + ' 0 1 1 ' + (OVAL.rx * 2) + ' 0a' + OVAL.rx + ' ' + OVAL.ry + ' 0 1 1 ' + (-OVAL.rx * 2) + ' 0';
    return trace(d, p, col, w);
  }
  function arrowHead(x, y, ang, col, sz){
    sz = sz || 26; return '<polygon points="0,0 ' + (-sz) + ',' + (-sz * .55) + ' ' + (-sz) + ',' + (sz * .55) + '" fill="' + col + '" stroke="#fff" stroke-width="3" transform="translate(' + f1(x) + ',' + f1(y) + ') rotate(' + f1(ang * 180 / Math.PI) + ')"/>';
  }
  function lineArrow(x1, y1, x2, y2, p, col, w){
    var X = lerp(x1, x2, p), Y = lerp(y1, y2, p), a = Math.atan2(y2 - y1, x2 - x1);
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + f1(X) + '" y2="' + f1(Y) + '" stroke="' + col + '" stroke-width="' + (w || 9) + '" stroke-linecap="round"/>' + (p > .02 ? arrowHead(X, Y, a, col) : '');
  }
  function qmark(x, y, t, col){
    var b = Math.sin(t * 5) * 8; return '<g transform="translate(' + f1(x) + ',' + f1(y + b) + ') scale(1.5)"><circle r="30" fill="' + (col || YEL) + '" stroke="#fff" stroke-width="5"/><text y="14" text-anchor="middle" font-size="42" font-weight="800" fill="#222" font-family="inherit">?</text></g>';
  }
  function cross(x, y, sc, p){
    var s = (sc || 1) * 1.4 * eob(p == null ? 1 : p);
    return '<g transform="translate(' + f1(x) + ',' + f1(y) + ') scale(' + f1(s) + ')"><circle r="34" fill="#fff" stroke="' + RED + '" stroke-width="6"/><rect x="-7" y="-20" width="14" height="40" rx="3" fill="' + RED + '"/><rect x="-20" y="-7" width="40" height="14" rx="3" fill="' + RED + '"/></g>';
  }
  function pin(x, y, p){
    var yy = y - (1 - eo(p)) * 260 - Math.abs(Math.sin(p * 9)) * 0, bounce = p > .6 ? Math.abs(Math.sin((p - .6) * 14)) * 14 * (1 - p) : 0;
    return '<g transform="translate(' + f1(x) + ',' + f1(yy - bounce) + ') scale(1.5)"><ellipse cx="0" cy="2" rx="16" ry="6" fill="#000" opacity=".25"/><path d="M0,0 L-17,-34 A21,21 0 1,1 17,-34 Z" fill="' + RED + '" stroke="#fff" stroke-width="4"/><circle cx="0" cy="-47" r="8" fill="#fff"/></g>';
  }
  function person(x, y, dir, phase, col, sc, moving, extra){
    var sw = moving ? Math.sin(phase * 6.2832) : 0, bob = moving ? -Math.abs(Math.sin(phase * 6.2832)) * 5 : 0;
    var jk = extra && extra.jacket ? '<rect x="-12" y="-58" width="24" height="36" rx="10" fill="' + ORG + '" stroke="#fff" stroke-width="3"/><rect x="-3" y="-58" width="6" height="36" fill="#fff" opacity=".85"/>' : '<rect x="-12" y="-58" width="24" height="36" rx="10" fill="' + col + '" stroke="#fff" stroke-width="3"/>';
    return '<g transform="translate(' + f1(x) + ',' + f1(y) + ') scale(' + f1(dir * sc * 1.8) + ',' + f1(sc * 1.8) + ')"><ellipse cx="0" cy="3" rx="19" ry="6" fill="#000" opacity=".28"/><g transform="translate(0,' + f1(bob) + ')">' +
      '<line x1="-4" y1="-26" x2="' + f1(-4 - sw * 13) + '" y2="-1" stroke="#27324a" stroke-width="8" stroke-linecap="round"/>' +
      '<line x1="4" y1="-26" x2="' + f1(4 + sw * 13) + '" y2="-1" stroke="#27324a" stroke-width="8" stroke-linecap="round"/>' + jk +
      '<line x1="0" y1="-52" x2="' + f1(sw * 14) + '" y2="-30" stroke="#f2c9a0" stroke-width="6" stroke-linecap="round"/>' +
      '<circle cx="0" cy="-70" r="12" fill="#f2c9a0" stroke="#fff" stroke-width="3"/><path d="M-12,-72 A12,12 0 0 1 12,-72 L8,-76 L-8,-76 Z" fill="#3a2a1a"/></g></g>';
  }
  function car(x, y, ang, t, col){
    var sway = Math.sin(t * 14) * 1.2, wr = (t * 400) % 360, left = Math.cos(ang) < 0;
    var wheel = function(cx){ return '<g transform="translate(' + cx + ',22) rotate(' + f1(wr) + ')"><circle r="12" fill="#222" stroke="#fff" stroke-width="3"/><line x1="-10" y1="0" x2="10" y2="0" stroke="#aaa" stroke-width="3"/></g>'; };
    return '<g transform="translate(' + f1(x) + ',' + f1(y) + ') scale(' + (left ? -1.6 : 1.6) + ',1.6) rotate(' + f1(sway) + ')"><ellipse cx="0" cy="26" rx="52" ry="8" fill="#000" opacity=".3"/><g transform="translate(-48,-34)"><path d="M0,40 L0,24 Q0,16 12,14 L28,2 Q34,0 46,0 L62,0 Q70,0 76,8 L86,18 Q96,20 96,30 L96,40 Z" fill="' + (col || RED) + '" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><path d="M30,6 L44,6 L44,18 L22,18 Z M52,6 L64,6 L74,18 L52,18 Z" fill="#cfe9ff" stroke="#fff" stroke-width="2"/>' + wheel(22) + wheel(72) + '</g></g>';
  }
  function kayak(x, y, t, ang, jacket){
    var b = Math.sin(t * 3.2) * 4, r = Math.sin(t * 2.4) * 3;
    return '<g transform="translate(' + f1(x) + ',' + f1(y + b) + ') rotate(' + f1(ang * 180 / Math.PI + r) + ') scale(1.5)"><ellipse cx="0" cy="14" rx="74" ry="10" fill="#0a3d8f" opacity=".25"/><path d="M-70,6 Q-40,22 0,22 Q40,22 70,6 Q40,0 0,0 Q-40,0 -70,6Z" fill="' + YEL + '" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>' +
      '<g transform="translate(0,-2)"><rect x="-10" y="-40" width="20" height="38" rx="8" fill="' + (jacket ? ORG : BLUE) + '" stroke="#fff" stroke-width="3"/><circle cx="0" cy="-52" r="11" fill="#f2c9a0" stroke="#fff" stroke-width="3"/><line x1="-60" y1="' + f1(-16 + Math.sin(t * 5) * 14) + '" x2="60" y2="' + f1(-16 - Math.sin(t * 5) * 14) + '" stroke="#444" stroke-width="5" stroke-linecap="round"/></g></g>';
  }
  function prints(path, f, from, col){
    var out = '', step = 34, s = from * path.len, e = f * path.len, k = 0;
    for(; s < e; s += step, k++){
      var q = path.at(s / path.len), nx = -q.dy, ny = q.dx, nl = Math.hypot(nx, ny) || 1, side = k % 2 ? 1 : -1;
      var age = (e - s) / 340;
      out += '<ellipse cx="' + f1(q.x + nx / nl * 9 * side) + '" cy="' + f1(q.y + ny / nl * 9 * side) + '" rx="13" ry="7" fill="' + (col || '#4b3a1f') + '" opacity="' + f1(clamp(.8 - age * .5, .22, .8)) + '"/>';
    }
    return out;
  }
  function walkerOn(path, f, col, sc, o){
    o = o || {}; var q = path.at(f), dir = q.dx >= 0 ? 1 : -1, moving = !o.still && f > 0 && f < 1;
    return (o.prints ? prints(path, f, o.prints, o.printCol) : '') + person(q.x, q.y, dir, q.s / 46, col, sc || 1, moving, o);
  }
  function ring(x, y, t, col, r){
    var u = (t * 1.6) % 1; return '<circle cx="' + x + '" cy="' + y + '" r="' + f1((r || 30) + u * 40) + '" fill="none" stroke="' + col + '" stroke-width="6" opacity="' + f1(1 - u) + '"/>';
  }
  function jacketIcon(x, y, sc, p){
    var s = (sc || 1) * 1.5 * eob(p == null ? 1 : p);
    return '<g transform="translate(' + f1(x) + ',' + f1(y) + ') scale(' + f1(s) + ')"><path d="M-22,-24 L-10,-30 Q0,-20 10,-30 L22,-24 L30,2 L16,8 L14,30 L-14,30 L-16,8 L-30,2 Z" fill="' + ORG + '" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><rect x="-3" y="-22" width="6" height="52" fill="#fff" opacity=".85"/></g>';
  }
  function grass(x, y, n, seed){
    var o = ''; for(var i = 0; i < n; i++){ var gx = x + (rr(seed + i) - .5) * 110, gy = y + (rr(seed + 40 + i) - .5) * 90;
      o += '<path d="M' + f1(gx) + ',' + f1(gy) + ' l-9,-30 M' + f1(gx) + ',' + f1(gy) + ' l0,-38 M' + f1(gx) + ',' + f1(gy) + ' l9,-30" stroke="#2f9e44" stroke-width="6" stroke-linecap="round" fill="none"/>'; }
    return o;
  }
  var CONF = ['#ff6b6b', '#ffd43b', '#4dabf7', '#69db7c', '#da77f2', '#ffa94d'];
  function confetti(t, t0, ox, oy){
    var tau = (t - t0) % 1.5, o = ''; if(t < t0) return '';
    for(var k = 0; k < 30; k++){
      var vx = (rr(k + 3) - .5) * 520, vy = -(260 + rr(k + 9) * 420), x = ox + vx * tau, y = oy + vy * tau + 520 * tau * tau;
      if(y > 1024) continue;
      o += '<rect x="-13" y="-7" width="26" height="14" fill="' + CONF[k % 6] + '" transform="translate(' + f1(x) + ',' + f1(y) + ') rotate(' + f1((tau * 700 + k * 40) % 360) + ')" opacity="' + f1(1 - tau / 1.6) + '"/>';
    }
    return o;
  }

  /* ---------- Hoạt hình cho từng câu: fx(p, t) vẽ phần đang chạy, kp(t) phần giữ lại đến hết đoạn ---------- */
  var ENTPIN = function(t0){ return function(t){ return pin(ENT[0], ENT[1] + 4, clamp((t - t0) / .8, 0, 1)); }; };
  var FX = [];
  FX[0] = { fx: function(p, t){ return polyTrace(rect(10, 10, 1516, 1004), eo(p), BLUE, 12) + ring(128, 128, t, BLUE, 70) + ring(128, 128, t + .5, BLUE, 70); } };
  FX[1] = { fx: function(p, t){
    var a = eio(seg(p, 0, .4)), b = eio(seg(p, .46, .96));
    return lineArrow(40, 975, 1500, 975, a, YEL, 12) + lineArrow(1340, 1020, 1505, 0, b, YEL, 12) +
      badge(250, 880, 'Southgate Road', eob(seg(p, .08, .3)), BLUE, 30) + badge(1190, 560, 'Eastgate Road', eob(seg(p, .55, .8)), BLUE, 30);
  }, kp: function(t){ return '<line x1="40" y1="975" x2="1500" y2="975" stroke="' + YEL + '" stroke-width="8" opacity=".6"/><line x1="1340" y1="1020" x2="1505" y2="0" stroke="' + YEL + '" stroke-width="8" opacity=".6"/>'; } };
  FX[2] = { fx: function(p, t){ return pin(ENT[0], ENT[1] + 4, eo(seg(p, 0, .5))) + badge(ENT[0] + 150, 878, 'Main entrance', eob(seg(p, .45, .7)), RED, 30); } };
  FX[3] = { fx: function(p, t){
    var f = eio(seg(p, 0, .5)), q = { x: lerp(560, ENT[0], f), y: 985 };
    return car(q.x, q.y, 0, t * f, RED) + (p > .55 ? qmark(q.x, q.y - 200, t, YEL) : '');
  } };
  FX[4] = { fx: function(p, t){ return card('Car park 3 ?', GREEN, seg(p, 0, .35)); },
    kp: function(t, idx){ return idx <= 7 ? card('Car park 3 ?', GREEN) : ''; } };
  FX[5] = { fx: function(p, t){
    var s = Math.abs(Math.sin(t * 5));
    return hl(G.H, BLUE, 1, t) + hl(G.SQ, BLUE, 1, t) + badge(470, 867, 'P', 1, BLUE, 40).replace(/scale\([\d.]+\)/, 'scale(' + f1(1 + s * .2) + ')') + badge(1138, 740, 'P', 1, BLUE, 40).replace(/scale\([\d.]+\)/, 'scale(' + f1(1 + s * .2) + ')') +
      lineArrow(ENT[0] - 30, 905, ENT[0] - 190, 905, eio(seg(p, .15, .8)), BLUE, 10) + lineArrow(ENT[0] + 30, 905, ENT[0] + 190, 905, eio(seg(p, .15, .8)), BLUE, 10);
  } };
  FX[6] = { fx: function(p, t){ return polyTrace(G.SQ, eio(seg(p, 0, .85)), PUR, 12) + '<polygon points="' + pts(G.SQ) + '" fill="' + PUR + '" fill-opacity="' + f1(.18 * seg(p, .6, 1)) + '"/>' + badge(1138, 748, 'Large square', eob(seg(p, .4, .8)), PUR, 28); } };
  FX[7] = { fx: function(p, t){
    var o = '<line x1="1013" y1="740" x2="1263" y2="740" stroke="#fff" stroke-width="7" stroke-dasharray="16 10" opacity="' + f1(seg(p, .3, .5)) + '"/>';
    if(p > .62) TREES.slice(0, 2).forEach(function(q){ o += ring(q[0], q[1], t, GREEN, 36); });
    return o + badge(1138, 580, 'Car park 3', eob(seg(p, .3, .5)), GREEN, 34) + badge(1000, 600, 'trees', eob(seg(p, .62, .85)), '#2f9e44', 26);
  }, kp: function(t){ return badge(1138, 580, 'Car park 3', 1, GREEN, 34); } };
  FX[8] = { fx: function(p, t){
    var f = eio(seg(p, .05, .85)), q = PATH.car.at(f), ang = Math.atan2(q.dy, q.dx), wob = f > 0 && f < 1 ? t : 0;
    return badge(1138, 580, 'Car park 3', 1, GREEN, 34) + car(q.x, q.y, ang, wob, RED);
  }, kp: function(t){ return badge(1138, 580, 'Car park 3', 1, GREEN, 34) + car(1262, 722, 0, 0, RED); } };
  FX[9] = { fx: function(p, t){ return card('Changing rooms ?', ORG, seg(p, .1, .4)); },
    kp: function(t, idx){ return idx <= 14 ? card('Changing rooms ?', ORG) : ''; } };
  FX[10] = { fx: function(p, t){ return ''; } };
  FX[11] = { fx: function(p, t){
    var ghost = 1 - seg(p, .6, 1) * .5;
    return ovalTrace(1, BLUE, 8) + '<g opacity="' + f1(ghost) + '"><rect x="1070" y="338" width="110" height="68" rx="10" fill="none" stroke="' + ORG + '" stroke-width="7" stroke-dasharray="14 9"/><text x="1125" y="383" text-anchor="middle" font-size="26" font-weight="800" fill="' + ORG + '" font-family="inherit">before</text></g>' + badge(1125, 520, 'Running track', eob(seg(p, .1, .4)), BLUE, 30);
  }, kp: function(t){ return ovalTrace(1, BLUE, 6) + badge(1125, 520, 'Running track', 1, BLUE, 28); } };
  FX[12] = { fx: function(p, t){
    return ovalTrace(1, BLUE, 8) + badge(1125, 520, 'Running track', 1, BLUE, 28) + badge(1125, 372, '✗ not here now', eob(seg(p, .45, .75)), RED, 30);
  }, kp: function(t){ return ''; } };
  FX[13] = { fx: function(p, t){ var f = eio(p) * .32; return pin(ENT[0], ENT[1] + 4, 1) + walkerOn(PATH.toG, f, BLUE, 1); } };
  FX[14] = { fx: function(p, t){
    var f = .32 + eio(seg(p, .02, .95)) * .68;
    return (p < .5 ? '<g opacity="' + f1(1 - p) + '">' + badge(762, 842, 'turn left', 1, ORG, 26) + '</g>' : '') + badge(607, 578, 'Changing rooms', eob(seg(p, .65, .9)), ORG, 30) + walkerOn(PATH.toG, f, BLUE, 1);
  } };
  FX[15] = { fx: function(p, t){
    var o = badge(607, 578, 'Changing rooms', 1, ORG, 30);
    [[730, 790, '#e5484d'], [775, 806, '#2b7de9'], [690, 806, '#1fa84f'], [820, 790, '#7c5cff']].forEach(function(c, j){
      o += person(c[0], c[1] - Math.abs(Math.sin(t * 8 + j * 1.7)) * 26, j % 2 ? -1 : 1, 0, c[2], .62, false); });
    return o + confetti(t, S[15].t0, 640, 640) + badge(930, 580, "sports day!", eob(seg(p, .1, .4)), PUR, 30);
  }, kp: function(t){ return badge(607, 578, 'Changing rooms', 1, ORG, 30); } };
  FX[16] = { fx: function(p, t){ return card('First aid centre ?', RED, seg(p, .1, .4)); },
    kp: function(t, idx){ return idx <= 21 ? card('First aid centre ?', RED) : ''; } };
  FX[17] = { fx: function(p, t){ return ''; }, kp: FX[16].kp };
  FX[18] = { fx: function(p, t){
    var f = eio(seg(p, .06, .95));
    return pin(ENT[0], ENT[1] + 4, 1) + hl(G.HALL, BLUE, .9, t, .4) + badge(990, 790, 'right hand side', eob(seg(p, .2, .5)), ORG, 24) + walkerOn(PATH.aid1, f, BLUE, 1);
  }, kp: FX[16].kp };
  FX[19] = { fx: function(p, t){
    var f = eio(seg(p, .06, .96));
    return grass(1000, 590, 8, 4) + grass(930, 600, 5, 20) + badge(760, 575, 'No path: grass', eob(seg(p, .1, .35)), '#2f9e44', 26) + walkerOn(PATH.aid2, f, BLUE, 1, { prints: 0 });
  }, kp: FX[18].kp };
  FX[20] = { fx: function(p, t){
    var f = eio(seg(p, .04, .96));
    return prints(PATH.aid2, 1, 0) + hl(OVALPOLY(), BLUE, .45, t, .3) + badge(800, 585, 'Main Field', 1, GREEN, 26) + badge(1125, 520, 'Running track', 1, BLUE, 26) +
      lineArrow(890, 520, 950, 520, 1, GREEN, 9) + lineArrow(1060, 520, 1000, 520, 1, BLUE, 9) + walkerOn(PATH.aid3, f, BLUE, 1, { prints: 0 });
  }, kp: FX[18].kp };
  FX[21] = { fx: function(p, t){
    var a = seg(p, .28, .45), b = seg(p, .45, .68), c = seg(p, .72, .9);
    return badge(978, 335, 'First aid centre', eob(a), RED, 30) + cross(860, 268, 1, seg(p, .3, .5)) + badge(800, 585, 'above the 2 places', eob(b), BLUE, 24) +
      badge(1190, 125, 'little bridge', eob(c), ORG, 26) + lineArrow(1130, 150, 1010, 195, eio(seg(p, .8, .98)), ORG, 9) + walkerOn(PATH.aid3, 1, BLUE, 1, { still: true });
  }, kp: function(t){ return badge(978, 335, 'First aid centre', 1, RED, 30) + cross(860, 268, 1, 1); } };
  FX[22] = { fx: function(p, t){
    var f = eio(seg(p, .08, .95)) * .25; card('Cafe ?', PUR, seg(p, 0, .2));
    return pin(ENT[0], ENT[1] + 4, 1) + prints(PATH.cafe, f, 0, '#7a5a1f') + trace(PATH.cafe.d.map(function(q, i){ return (i ? 'L' : 'M') + q[0].toFixed(0) + ' ' + q[1].toFixed(0); }).join(''), seg(p, .2, 1) * .9, '#fff', 7, '16 12') + walkerOn(PATH.cafe, f, BLUE, 1) + badge(900, 820, 'a bit of a walk', eob(seg(p, .3, .6)), PUR, 26);
  }, kp: function(t, idx){ return idx <= 23 ? card('Cafe ?', PUR) : ''; } };
  FX[23] = { fx: function(p, t){
    return badge(1290, 130, 'Cafe', eob(seg(p, .1, .3)), PUR, 34) + badge(1415, 540, 'north end ↑', eob(seg(p, .35, .55)), ORG, 24) +
      ovalTrace(eio(seg(p, .6, .9)), BLUE, 6) + badge(1125, 520, 'Running track', eob(seg(p, .6, .8)), BLUE, 26) + lineArrow(1180, 262, 1250, 262, eio(seg(p, .75, .98)), BLUE, 9) + walkerOn(PATH.cafe, .25, BLUE, 1, { still: true });
  }, kp: function(t){ return badge(1290, 130, 'Cafe', 1, PUR, 34); } };
  FX[24] = { fx: function(p, t){
    var f = .25 + eio(seg(p, .05, .96)) * .75, o = '';
    TREES.forEach(function(q, i){ o += ring(q[0], q[1], t + i * .3, GREEN, 30); });
    return o + hl(G.BC, PUR, .8, t, .4) + badge(1150, 600, 'line of trees', eob(seg(p, .2, .5)), '#2f9e44', 26) + walkerOn(PATH.cafe, f, BLUE, 1, { prints: .25 });
  }, kp: function(t){ return badge(1290, 130, 'Cafe', 1, PUR, 34); } };
  FX[25] = { fx: function(p, t){
    var a = eio(seg(p, .05, .5)), bx = seg(p, .45, .85);
    return trace('M1208 202L1330 344', 1, '#fff', 12) + hl(G.B, GREEN, a * 0 + 1, t, .6) + (bx > 0 ? hl(G.C, RED, bx, t, .3) : '') + trace('M1300 250 L1180 160', 1, GREEN, 7, '12 9').replace(/stroke-opacity="[\d.]+"/, 'stroke-opacity="' + f1(a) + '"') +
      badge(1090, 130, 'river view', eob(seg(p, .3, .6)), GREEN, 26) + (bx > 0 ? badge(1400, 420, 'road view', eob(bx), RED, 26) : '') + badge(1262, 218, '✓', eob(seg(p, .5, .8)), GREEN, 34) + badge(1318, 285, '✗', eob(seg(p, .65, .9)), RED, 34);
  }, kp: function(t){ return badge(1290, 130, 'Cafe', 1, GREEN, 34); } };
  FX[26] = { fx: function(p, t){
    card('Life jackets ?', ORG, seg(p, 0, .15));
    var f = eio(seg(p, .0, .95)), q = PATH.river.at(.1 + f * .55), q2 = PATH.river.at(.1 + f * .55 + .02), ang = Math.atan2(q2.y - q.y, q2.x - q.x);
    return '<path d="' + PATH.river.d.map(function(c, i){ return (i ? 'L' : 'M') + c[0].toFixed(0) + ' ' + c[1].toFixed(0); }).join('') + '" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="14 14" opacity=".55"/>' +
      kayak(q.x, q.y, t, ang, true) + jacketIcon(q.x, q.y - 120, 1, 1);
  }, kp: function(t, idx){ return idx <= 28 ? card('Life jackets ?', ORG) : ''; } };
  FX[27] = { fx: function(p, t){
    return badge(470, 500, 'boat house', eob(seg(p, .45, .75)), BLUE, 28);
  }, kp: function(t){ return badge(470, 500, 'boat house', 1, BLUE, 28); } };
  FX[28] = { fx: function(p, t){
    var f = eio(seg(p, .15, .95));
    return grass(262, 745, 7, 7) + badge(300, 805, 'no road: walk on grass', eob(seg(p, .3, .6)), '#2f9e44', 24) + badge(160, 650, 'life jackets', eob(seg(p, .8, 1)), ORG, 28) + walkerOn(PATH.fWalk, f, BLUE, .95, { prints: 0, printCol: '#2b4a1a' });
  }, kp: function(t){ return badge(160, 650, 'life jackets', 1, ORG, 28); } };
  FX[29] = { fx: function(p, t){
    var a = eio(seg(p, .2, .8));
    return jacketIcon(300, 790, 1, seg(p, 0, .3)) + badge(160, 650, 'life jackets', 1, ORG, 28) + '<line x1="192" y1="822" x2="192" y2="' + f1(lerp(822, 925, a)) + '" stroke="' + RED + '" stroke-width="9" stroke-linecap="round"/>' + arrowHead(192, lerp(822, 925, a), Math.PI / 2, RED) + badge(300, 880, 'not far from Southgate Road', eob(seg(p, .5, .9)), RED, 24);
  }, kp: function(t){ return badge(160, 650, 'life jackets', 1, ORG, 28); } };
  FX[30] = { fx: function(p, t){
    var f = eio(seg(p, .02, .6)), q = PATH.jacket.at(f), has = f > .35, o = hl(G.F, ORG, .7, t, .3);
    var kx = 232, ky = 600;
    o += kayak(kx, ky + 24, t, -.7, has && p > .95) ;
    if(p < .62) o += walkerOn(PATH.jacket, f, BLUE, 1, { jacket: has });
    else o += person(kx, ky + 12, 1, 0, BLUE, .8, false, { jacket: true });
    if(!has) o += badge(300, 860, 'first: get a life jacket!', 1, RED, 24);
    return o + (has ? jacketIcon(q.x + 40, q.y - 100, 1, 1) : '');
  }, kp: FX[29].kp };
  FX[31] = { fx: function(p, t){
    var d = Math.floor(t * 2.5) % 3, o = '';
    for(var i = 0; i < 3; i++) o += '<circle cx="' + (740 + i * 56) + '" cy="' + f1(520 - (i === d ? 16 : 0)) + '" r="16" fill="' + BLUE + '" stroke="#fff" stroke-width="4"/>';
    return o;
  } };
  function OVALPOLY(){ var a = [], i; for(i = 0; i < 24; i++){ var u = i / 24 * Math.PI * 2; a.push([OVAL.cx + Math.cos(u) * OVAL.rx, OVAL.cy + Math.sin(u) * OVAL.ry]); } return a; }
  /* Làm mờ phần không liên quan: chỉ chừa sáng đúng chỗ đang nói tới */
  function Fp(poly, pad){ return { k: 'p', poly: poly, pad: pad == null ? 30 : pad }; }
  function Fc(x, y, r){ return { k: 'c', x: x, y: y, r: r }; }
  function Fl(path, f0, f1_, w){ return { k: 'l', path: path, f0: f0, f1: f1_, w: w || 120 }; }
  var Fo = { k: 'o', pad: 26 }, Fe = { k: 'e' };
  var ARC12 = mkPath([[1010, 440], [700, 640]], false), MF = Fc(790, 430, 150);
  var FOC = [];
  FOC[1] = [Fl(PATH.south, 0, 1, 110), Fl(PATH.east, 0, 1, 130)];
  FOC[2] = [Fe]; FOC[3] = [Fe, Fl(PATH.south, .33, .6, 110)]; FOC[4] = [];
  FOC[5] = [Fp(G.H, 36), Fp(G.SQ, 36), Fe]; FOC[6] = [Fp(G.SQ, 36)];
  FOC[7] = [Fp(G.SQ, 36), Fc(1083, 548, 70), Fc(1222, 508, 70)];
  FOC[8] = [Fe, Fl(PATH.car, 0, 1, 150), Fp(G.E, 36)];
  FOC[11] = [Fo]; FOC[12] = [Fo];
  FOC[13] = [Fe, Fl(PATH.toG, 0, 1, 130)]; FOC[14] = [Fe, Fl(PATH.toG, 0, 1, 130), Fp(G.G, 36)];
  FOC[15] = [Fp(G.G, 50), Fc(760, 800, 100)];
  FOC[18] = [Fe, Fl(PATH.aid1, 0, 1, 130), Fp(G.HALL, 30)]; FOC[19] = [Fl(PATH.aid2, 0, 1, 130)];
  FOC[20] = [Fl(PATH.aid3, 0, 1, 150), Fo, MF];
  FOC[21] = [Fp(G.A, 40), Fp(G.BRIDGE, 26), Fo, MF];
  FOC[22] = [Fe, Fl(PATH.cafe, 0, 1, 120)];
  FOC[23] = [Fp(G.BC, 40), Fo, Fl(PATH.east, .62, 1, 130)];
  FOC[24] = [Fl(PATH.cafe, .25, 1, 120), Fp(G.BC, 40), Fc(1083, 548, 60), Fc(1222, 508, 60), Fc(1000, 556, 60)];
  FOC[25] = [Fp(G.BC, 60), Fc(1290, 130, 150)]; FOC[26] = [Fl(PATH.river, 0, .75, 200)];
  FOC[27] = [Fp(G.BOAT, 40)]; FOC[28] = [Fp(G.BOAT, 40), Fl(PATH.fWalk, 0, 1, 100)];
  FOC[29] = [Fp(G.F, 40), Fl(PATH.south, .02, .22, 100)]; FOC[30] = [Fp(G.F, 40), Fc(240, 640, 120), Fl(PATH.jacket, 0, 1, 110)];
  function holeSVG(it){
    var i, d, q;
    if(it.k === 'p') return '<polygon points="' + pts(it.poly) + '" stroke-width="' + (it.pad * 2) + '"/>';
    if(it.k === 'c') return '<circle cx="' + it.x + '" cy="' + it.y + '" r="' + it.r + '" stroke="none"/>';
    if(it.k === 'o') return '<ellipse cx="' + OVAL.cx + '" cy="' + OVAL.cy + '" rx="' + (OVAL.rx + it.pad) + '" ry="' + (OVAL.ry + it.pad) + '" stroke="none"/>';
    if(it.k === 'e') return '<circle cx="' + ENT[0] + '" cy="' + (ENT[1] + 10) + '" r="120" stroke="none"/>';
    d = ''; for(i = 0; i <= 24; i++){ q = it.path.at(lerp(it.f0, it.f1, i / 24)); d += (i ? 'L' : 'M') + f1(q.x) + ' ' + f1(q.y); }
    return '<path d="' + d + '" fill="none" stroke-width="' + it.w + '"/>';
  }
  function dimSVG(items, a){
    return '<defs><mask id="mpMk" maskUnits="userSpaceOnUse" x="0" y="0" width="' + MW + '" height="' + MH + '"><rect width="' + MW + '" height="' + MH + '" fill="#fff"/><g fill="#000" stroke="#000" stroke-linejoin="round" stroke-linecap="round">' + items.map(holeSVG).join('') + '</g></mask></defs>' +
      '<rect width="' + MW + '" height="' + MH + '" fill="' + DIMC + '" opacity="' + f1(a) + '" mask="url(#mpMk)"/>';
  }
  var ZOOM = [[768,512,1],[768,512,1],[838,880,1.7],[700,820,1.5],[768,512,1],[838,800,1.4],[1138,730,1.9],[1138,680,2],[1050,850,1.6],[768,512,1],[768,512,1],[1125,372,1.9],[1125,372,1.9],[770,820,1.6],[680,760,1.8],[680,740,2.1],[768,512,1],[768,512,1],[900,790,1.7],[960,640,2],[900,480,2],[960,300,2],[1090,700,1.3],[1250,300,2],[1150,520,1.8],[1290,250,2.6],[385,454,1.4],[330,650,2],[260,740,2.4],[230,810,2.3],[250,690,2.2],[768,512,1]];
  function zoomAt(t, idx){
    var D = [MW / 2, MH / 2, 1], z1 = idx >= 0 ? ZOOM[idx] : D, z0 = idx > 0 ? ZOOM[idx - 1] : D, e = idx >= 0 ? eio((t - S[idx].t0) / .9) : 1;
    var cx = lerp(z0[0], z1[0], e), cy = lerp(z0[1], z1[1], e), z = lerp(z0[2], z1[2], e), w = MW / z, h = MH / z;
    var x = clamp(cx - w / 2, 0, MW - w), y = clamp(cy - h / 2, 0, MH - h);
    return { x: x, y: y, w: w, h: h, z: z };
  }
  S.forEach(function(s, i){ s.fx = FX[i] && FX[i].fx; s.kp = FX[i] && FX[i].kp; });

  /* Chạm vào địa điểm trên bản đồ → nghe đúng câu nói về nó */
  var HOT = [
    ['E', G.E, 7], ['I', G.I, 5], ['H', G.H, 5], ['G', G.G, 14], ['A', G.A, 21], ['BC', G.BC, 25], ['F', G.F, 29], ['BOAT', G.BOAT, 27],
    ['HALL', G.HALL, 18], ['BRIDGE', G.BRIDGE, 21], ['OVAL', null, 12]
  ];

  /* ---------- Âm thanh dùng chung ---------- */
  var A = null, stopAt = null, raf = 0, alive = false, view = null;
  function audio(){
    if(!A){
      A = new Audio(); A.preload = 'auto';
      /* Tải cả file thành blob để tua/nghe lại từng câu luôn được, kể cả khi máy chủ không hỗ trợ Range */
      var swap = function(u){ var was = A.currentTime, go = !A.paused; if(go) return setTimeout(function(){ swap(u); }, 500); A.src = u; A.addEventListener('loadedmetadata', function f(){ A.removeEventListener('loadedmetadata', f); try{ A.currentTime = was; }catch(e){} }); };
      A.src = AUD;
      try{ fetch(AUD).then(function(r){ return r.blob(); }).then(function(b){ swap(URL.createObjectURL(b)); }).catch(function(){}); }catch(e){}
    }
    return A;
  }
  function musicPause(){ try{ var b = document.querySelector('.mu-mini .mu-pp'); if(b && b.textContent.indexOf('⏸') >= 0) b.click(); }catch(e){} }
  function silence(){ alive = false; cancelAnimationFrame(raf); stopAt = null; if(A){ try{ A.pause(); }catch(e){} A.onended = null; A.onplay = null; A.onpause = null; } view = null; }
  function curIdx(t){ var k = -1; for(var i = 0; i < S.length; i++){ if(t >= S[i].t0 - .05) k = i; else break; } return k; }
  function fmt(t){ t = Math.max(0, t); return Math.floor(t / 60) + ':' + ('0' + Math.floor(t % 60)).slice(-2); }

  /* ---------- Giao diện ---------- */
  function css(){
    if(document.getElementById('mp-css')) return;
    var s = document.createElement('style'); s.id = 'mp-css';
    s.textContent = '.mp-wrap{max-width:900px}.mp-ttl{margin:4px 0 4px;font-size:22px}.mp-sub{margin:0 0 14px;color:var(--ink-muted);font-size:14px}' +
      '.mp-mode{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(260px,1fr))}.mp-mode .pr-card{align-items:flex-start}.mp-mode .pr-tx b{font-size:18px}' +
      '.mp-map{position:relative;border:1px solid var(--line);border-radius:14px;overflow:hidden;background:#f6f0dc;line-height:0;touch-action:manipulation}.mp-map svg,.mp-map img{width:100%;height:auto;display:block}' +
      '.mp-hot{fill:transparent;cursor:pointer}.mp-hot:hover{fill:rgba(43,125,233,.18)}' +
      '.mp-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:12px 0}.mp-bar button,.mp-bar select{border:1px solid var(--line);background:var(--surface);color:var(--ink);border-radius:10px;padding:9px 14px;font:inherit;font-weight:700;cursor:pointer}' +
      '.mp-bar .mp-play{background:var(--primary);color:var(--on-primary);border-color:var(--primary);min-width:110px}.mp-bar .on{background:var(--accent);color:var(--accent-ink);border-color:var(--accent)}.mp-bar button:disabled{opacity:.45;cursor:not-allowed}' +
      '.mp-prog{flex:1 1 160px;height:8px;border-radius:99px;background:var(--line);position:relative;cursor:pointer;min-width:120px}.mp-prog b{position:absolute;left:0;top:0;bottom:0;border-radius:99px;background:var(--primary);width:0}.mp-tm{font-size:13px;color:var(--ink-muted);font-variant-numeric:tabular-nums}' +
      '.mp-sub-box{border:1px solid var(--line);border-radius:14px;background:var(--surface);padding:14px 16px;margin:0 0 12px;min-height:96px}.mp-en{font-size:19px;line-height:1.5;font-weight:700}.mp-en span{opacity:.38;transition:opacity .12s}.mp-en span.dn{opacity:1}.mp-vi{margin-top:6px;font-size:16px;line-height:1.5;color:var(--primary)}.mp-tag{font-size:12px;font-weight:800;color:var(--ink-muted);text-transform:uppercase;letter-spacing:.04em;margin-bottom:4px}' +
      '.mp-list{border:1px solid var(--line);border-radius:14px;background:var(--surface);max-height:360px;overflow:auto}.mp-th{position:sticky;top:0;background:var(--surface-2);padding:8px 14px;font-weight:800;font-size:13px;border-bottom:1px solid var(--line)}' +
      '.mp-line{display:block;width:100%;text-align:left;border:0;border-bottom:1px solid var(--line);background:none;color:var(--ink);font:inherit;padding:10px 14px;cursor:pointer}.mp-line small{display:block;color:var(--ink-muted);font-size:13px;margin-top:2px}.mp-line.on{background:var(--surface-2);box-shadow:inset 4px 0 0 var(--primary)}.mp-line:hover{background:var(--surface-2)}' +
      '.mp-q{display:grid;gap:10px;margin:12px 0}.mp-qr{border:1px solid var(--line);border-radius:12px;padding:10px 12px;background:var(--surface)}.mp-qr b{display:block;margin-bottom:8px}.mp-ls{display:flex;flex-wrap:wrap;gap:6px}.mp-ls button{width:40px;height:40px;border-radius:10px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:inherit;font-weight:800;cursor:pointer}.mp-ls button.on{background:var(--primary);color:var(--on-primary);border-color:var(--primary)}.mp-ls button.ok{background:#1fa84f;color:#fff;border-color:#1fa84f}.mp-ls button.no{background:#e5484d;color:#fff;border-color:#e5484d}.mp-ls button:disabled{cursor:default}' +
      '.mp-res{border:1px solid var(--line);border-radius:14px;padding:14px 16px;margin:12px 0;background:var(--surface)}.mp-big{font-size:34px;font-weight:800}.mp-ex{border-top:1px solid var(--line);padding:10px 0}.mp-ex.ok b{color:#1fa84f}.mp-ex.no b{color:#e5484d}.mp-ex q{display:block;margin:4px 0;font-style:normal;color:var(--ink)}.mp-ex small{color:var(--ink-muted)}' +
      '@media(min-width:1100px){.mp-wrap.mp-pr{max-width:none}.mp-pr .mp-grid{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(380px,1fr);gap:18px;align-items:start}.mp-pr .mp-r{position:sticky;top:10px}.mp-pr .mp-map svg,.mp-pr .mp-map img{max-height:calc(100vh - 300px);min-height:360px}.mp-pr .mp-sub-box{min-height:150px;margin-top:0}.mp-pr .mp-en{font-size:23px}.mp-pr .mp-vi{font-size:18px}.mp-pr .mp-list{max-height:calc(100vh - 470px);min-height:150px}.mp-pr .mp-bar{margin:10px 0 0}}' +
      '.mp-rel{display:flex;flex-direction:column;gap:7px;margin-top:10px}.mp-rel:empty{display:none}.mp-relc{border:2px solid;border-left-width:7px;border-radius:12px;padding:7px 12px;background:#fff;animation:mpRelIn .45s cubic-bezier(.2,1.3,.4,1)}.mp-relc b{display:block;font-size:15.5px;color:#1b2430}.mp-relc span{display:block;font-size:13.5px;color:#0f766e;margin-top:1px}@keyframes mpRelIn{from{opacity:0;transform:translateY(8px) scale(.96)}to{opacity:1;transform:none}}@media(min-width:1100px){.mp-pr .mp-relc b{font-size:17px}.mp-pr .mp-relc span{font-size:15px}.mp-pr .mp-list{max-height:calc(100vh - 640px);min-height:110px}}' +
      '.mp-note{font-size:13.5px;color:var(--ink-muted);margin:8px 0}.mp-box{border:1px dashed var(--line);border-radius:12px;padding:10px 12px;margin:10px 0;font-size:14px;background:var(--surface-2)}';
    document.head.appendChild(s);
  }
  function top(title, sub, back){
    return '<button type="button" class="pr-back" data-mp="' + back + '">‹ ' + (back === 'hub' ? 'Quay lại ' + LTITLE : back === 'list' ? 'Quay lại Map' : 'Chọn cuốn Cambridge') + '</button><h3 class="mp-ttl">' + title + '</h3><p class="mp-sub">' + sub + '</p>';
  }
  var back0 = null, LESSONS = [], CURL = null;
  function use(L){
    CURL = L;
    if(AUD !== L.aud){ silence(); A = null; }
    MAP = L.img; AUD = L.aud; BESTK = L.best; TOPICS = L.topics; S = L.S; QS = L.QS; LETTERS = L.letters; HOT = L.hot; ZOOM = L.zoom; FOC = L.foc; REL = L.rel || [];
    MW = L.W; MH = L.H; DUR = L.dur; LTITLE = L.title; LSUB = L.sub; CARDX = L.cardX; CARDY = L.cardY; CARDSC = L.cardS || 1; DIMC = L.dimC || '#f3edda'; pv = null;
  }
  function list(){
    silence(); try{ if(window.I8_ACT) I8_ACT.practice(null); }catch(e){}
    host.innerHTML = '<div class="mp-wrap">' + top('Map', 'Nghe chỉ đường rồi nối địa điểm với chữ cái trên bản đồ. Mỗi bài có hai chế độ: Thi thật và Luyện tập.', 'books') + '<div class="mp-mode">' + LESSONS.map(function(L, k){
      var b = null; try{ b = JSON.parse(localStorage.getItem(L.best) || 'null'); }catch(e){}
      return '<button type="button" class="pr-card" data-mp="pick" data-k="' + k + '"><span class="pr-tx"><b>' + L.title + '</b><span>' + L.sub + '</span><i>' + L.QS.length + ' câu' + (b ? ' · tốt nhất ' + b[0] + '/' + b[1] : '') + '</i></span><span class="pr-go">›</span></button>';
    }).join('') + '</div></div>';
  }
  function open(h, backFn){ css(); silence(); back0 = backFn; list(); setTimeout(plPast, 800); }
  function hub(){
    silence(); var b = null; try{ b = JSON.parse(localStorage.getItem(BESTK) || 'null'); }catch(e){}
    host.innerHTML = '<div class="mp-wrap">' + top('Map · ' + LTITLE, LSUB + ' · ' + QS.length + ' câu nối vị trí với chữ cái ' + LETTERS[0] + '–' + LETTERS[LETTERS.length - 1], 'list') +
      '<div class="mp-mode"><button type="button" class="pr-card" data-mp="exam"><span class="pr-tx"><b>1 · Thi thật</b><span>Nghe một lần, không phụ đề, nối ' + QS.length + ' địa điểm với chữ cái trên bản đồ như đề IELTS Listening.</span><i>' + QS.length + ' câu' + (b ? ' · tốt nhất ' + b[0] + '/' + b[1] : '') + '</i></span><span class="pr-go">›</span></button>' +
      '<button type="button" class="pr-card" data-mp="prac"><span class="pr-tx"><b>2 · Luyện tập</b><span>Xem nhân vật di chuyển trên bản đồ theo từng câu trong audio, có phụ đề tiếng Anh và tiếng Việt, bấm vào câu hoặc địa điểm để nghe lại.</span><i>' + S.length + ' câu nghe</i></span><span class="pr-go">›</span></button>' +
      (window.I8_MAPNAV && I8_MAPNAV.has(CURL) ? '<button type="button" class="pr-card" data-mp="nav"><span class="pr-tx"><b>3 · Tự tìm đường</b><span>Nghe chỉ đường, xem các địa điểm mốc hiện lên bản đồ, rồi tự bấm đi thẳng, rẽ trái, rẽ phải để tìm tới nơi và chọn đúng chữ cái.</span><i>' + QS.length + ' câu · tự đi</i></span><span class="pr-go">›</span></button>' : '') + '</div></div>';
    try{ if(window.I8_ACT) I8_ACT.practice(null); }catch(e){}
  }

  /* ----- Thi thật ----- */
  var ex = null;
  function exam(){
    silence(); ex = { ans: {}, started: false, done: false, sub: false };
    var q = QS.map(function(x, i){
      return '<div class="mp-qr" data-q="' + i + '"><b>' + (i + 1) + ' &nbsp;' + x.q + '</b><div class="mp-ls">' + LETTERS.map(function(l){ return '<button type="button" data-l="' + l + '">' + l + '</button>'; }).join('') + '</div></div>';
    }).join('');
    host.innerHTML = '<div class="mp-wrap">' + top('Map · ' + LTITLE + ' · Thi thật', 'Questions 1–' + QS.length + ' · Label the map', 'hub') +
      '<div class="mp-box"><b>Questions 1–' + QS.length + '</b><br>Label the map below. Write the correct letter, <b>' + LETTERS[0] + '–' + LETTERS[LETTERS.length - 1] + '</b>, next to Questions 1–' + QS.length + '.<br><small>Em chỉ nghe <b>một lần</b>, không có phụ đề. Bấm Bắt đầu rồi vừa nghe vừa chọn chữ cái trên bản đồ.</small></div>' +
      '<div class="mp-map"><img alt="' + LSUB + '" src="' + MAP + '"></div>' +
      '<div class="mp-bar"><button type="button" class="mp-play" data-mp="xstart">Bắt đầu nghe</button><div class="mp-prog"><b id="mpXb"></b></div><span class="mp-tm" id="mpXt">0:00</span></div>' +
      '<div class="mp-q">' + q + '</div><div class="pr-row"><button type="button" class="pr-start" data-mp="xsub">Chấm điểm</button></div><div id="mpXr"></div></div>';
  }
  function xTick(){
    if(stopAt && A && A.currentTime >= stopAt){ A.pause(); stopAt = null; }
    if(!ex) return;
    var a = A; if(a && ex.started && !ex.sub){ var d = a.duration || DUR; var b = document.getElementById('mpXb'), t = document.getElementById('mpXt'); if(b) b.style.width = clamp(a.currentTime / d * 100, 0, 100) + '%'; if(t) t.textContent = fmt(a.currentTime) + ' / ' + fmt(d); }
  }
  function xStart(btn){
    if(ex.started) return; ex.started = true; musicPause(); var a = audio(); a.currentTime = 0; a.playbackRate = 1;
    btn.disabled = true; btn.textContent = 'Đang phát…';
    a.onended = function(){ btn.textContent = 'Đã nghe xong'; xTick(); };
    a.play().catch(function(){ ex.started = false; btn.disabled = false; btn.textContent = 'Bắt đầu nghe'; });
    alive = true; (function lp(){ if(!alive) return; xTick(); raf = requestAnimationFrame(lp); })();
  }
  function xPick(qi, l){
    if(ex.sub) return; ex.ans[qi] = l;
    host.querySelectorAll('.mp-qr[data-q="' + qi + '"] button').forEach(function(b){ b.classList.toggle('on', b.getAttribute('data-l') === l); });
  }
  function xSubmit(){
    if(ex.sub) return; ex.sub = true; var sc = 0; if(A) A.pause();
    var h = '';
    QS.forEach(function(x, i){
      var mine = ex.ans[i], ok = mine === x.a; if(ok) sc++;
      host.querySelectorAll('.mp-qr[data-q="' + i + '"] button').forEach(function(b){ var l = b.getAttribute('data-l'); b.disabled = true; if(l === x.a) b.classList.add('ok'); else if(l === mine) b.classList.add('no'); });
      var s = S[x.s];
      h += '<div class="mp-ex ' + (ok ? 'ok' : 'no') + '"><b>' + (i + 1) + '. ' + x.q + ': ' + (ok ? 'đúng' : 'chưa đúng') + '</b> <small>' + (mine ? 'Em chọn ' + mine : 'Em chưa chọn') + ' · đáp án <b>' + x.a + '</b></small><q>"' + esc(s.en) + '"</q><small>' + esc(s.vi) + '</small><div class="pr-row" style="margin-top:6px"><button type="button" class="pr-chip" data-mp="clip" data-i="' + x.s + '">Nghe lại câu này</button></div></div>';
    });
    try{ var b = JSON.parse(localStorage.getItem(BESTK) || 'null'); if(!b || sc > b[0]) localStorage.setItem(BESTK, JSON.stringify([sc, QS.length])); }catch(e){}
    try{ window.dispatchEvent(new CustomEvent('i8:sysact', { detail: { k: 'practice', t: 'l', n: QS.length, ok: sc } })); }catch(e){}
    plog({ title: LTITLE, mode: 'exam', sc: sc, total: QS.length }); try{ window.I8_ACT && I8_ACT.done('map', 'Map · ' + LTITLE); }catch(e){} 
    document.getElementById('mpXr').innerHTML = '<div class="mp-res"><div class="mp-big">' + sc + '/' + QS.length + '</div><p>' + (sc === QS.length ? 'Tuyệt vời, em nghe chỉ đường rất chắc!' : sc >= 3 ? 'Khá tốt. Xem lại các câu sai bên dưới.' : 'Em xem lại từng câu rồi sang phần Luyện tập để nghe kèm hình nhé.') + '</p>' + h +
      '<div class="pr-row"><button type="button" class="pr-start" data-mp="prac">Sang phần luyện tập</button><button type="button" class="pr-chip" data-mp="exam">Làm lại</button></div></div>';
    try{ document.getElementById('mpXr').scrollIntoView({ behavior: 'smooth', block: 'start' }); }catch(e){}
  }
  function clip(i){
    musicPause(); var a = audio(), s = S[i]; a.currentTime = Math.max(0, s.t0 - .1); a.playbackRate = 1; stopAt = s.t1 + .25; a.play().catch(function(){});
    if(!alive){ alive = true; (function lp(){ if(!alive) return; xTick(); raf = requestAnimationFrame(lp); })(); }
  }

  /* ----- Luyện tập ----- */
  var pv = null;
  function prac(){
    silence(); css(); musicPause();
    var lines = '', last = -1;
    S.forEach(function(s){
      if(s.tp !== last){ last = s.tp; lines += '<div class="mp-th">' + (s.tp + 1) + ' · ' + TOPICS[s.tp][0] + ' (' + TOPICS[s.tp][1] + ')</div>'; }
      lines += '<button type="button" class="mp-line" data-mp="line" data-i="' + s.i + '"><span class="mp-len">' + esc(s.en) + '</span><small class="mp-lvi">' + esc(s.vi) + '</small></button>';
    });
    host.innerHTML = '<div class="mp-wrap mp-pr">' + top('Map · ' + LTITLE + ' · Luyện tập', 'Nghe, nhìn nhân vật đi trên bản đồ và đọc phụ đề. Bấm vào một câu hoặc một địa điểm trên bản đồ để nghe lại.', 'hub') +
      '<div class="mp-grid"><div class="mp-l"><div class="mp-map"><svg id="mpSvg" viewBox="0 0 ' + MW + ' ' + MH + '" xmlns="http://www.w3.org/2000/svg"><image href="' + MAP + '" x="0" y="0" width="' + MW + '" height="' + MH + '"/><g id="mpOv" pointer-events="none"></g><g id="mpHot"></g></svg><svg viewBox="0 0 ' + MW + ' ' + MH + '" xmlns="http://www.w3.org/2000/svg" style="position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none"><g id="mpFixed"></g></svg></div>' +
      '<div class="mp-bar"><button type="button" class="mp-play" data-mp="play" id="mpPlay">Phát</button><button type="button" data-mp="prev">Câu trước</button><button type="button" data-mp="repeat">Nghe lại câu</button><button type="button" data-mp="next">Câu sau</button>' +
      '<select id="mpSpd" aria-label="Tốc độ"><option value="0.75">0.75x</option><option value="1" selected>1x</option></select></div>' +
      '<div class="mp-bar" style="margin-top:0"><div class="mp-prog" id="mpPg"><b id="mpPb"></b></div><span class="mp-tm" id="mpTm">0:00</span><button type="button" class="on" data-mp="ten" id="mpTen">Tiếng Anh</button><button type="button" class="on" data-mp="tvi" id="mpTvi">Tiếng Việt</button></div>' +
      '</div><div class="mp-r"><div class="mp-sub-box"><div class="mp-tag" id="mpTp">Bấm Phát để bắt đầu</div><div class="mp-en" id="mpEn"></div><div class="mp-vi" id="mpVi"></div><div class="mp-rel" id="mpRel"></div></div>' +
      '<div class="mp-list" id="mpList">' + lines + '</div></div></div></div>';
    var hot = '';
    HOT.forEach(function(h, k){
      if(h[1]) hot += '<polygon class="mp-hot" data-mp="hot" data-i="' + h[2] + '" points="' + pts(h[1]) + '"/>';
      else hot += '<ellipse class="mp-hot" data-mp="hot" data-i="' + h[2] + '" cx="' + OVAL.cx + '" cy="' + OVAL.cy + '" rx="' + OVAL.rx + '" ry="' + OVAL.ry + '"/>';
    });
    document.getElementById('mpHot').innerHTML = hot;
    pv = { idx: -2, ten: true, tvi: true, words: [], lastT: -1 };
    var a = audio(); a.currentTime = 0; a.playbackRate = 1; a.onended = function(){ setPlay(false); }; a.onplay = function(){ setPlay(true); }; a.onpause = function(){ setPlay(false); };
    alive = true; (function lp(){ if(!alive) return; frame(); raf = requestAnimationFrame(lp); })();
    frame();
    try{ if(window.matchMedia('(min-width:1100px)').matches){ var wr = host.querySelector('.mp-wrap'); if(wr) wr.scrollIntoView({ block: 'start' }); } }catch(e){}
    try{ if(window.I8_ACT) I8_ACT.practice('map', 'Map · ' + LTITLE); }catch(e){}
  }
  function setPlay(on){ var b = document.getElementById('mpPlay'); if(b) b.textContent = on ? 'Tạm dừng' : (A && A.ended ? 'Nghe lại' : 'Phát'); }
  function setSub(i){
    var s = S[i], en = document.getElementById('mpEn'), vi = document.getElementById('mpVi'), tp = document.getElementById('mpTp');
    if(!en) return;
    if(i < 0){ en.innerHTML = ''; vi.textContent = ''; tp.textContent = 'Bấm Phát để bắt đầu'; pv.words = []; return; }
    var words = s.en.split(/\s+/), wt = words.map(function(w){ return w.length + 2 + (/[,.]$/.test(w) ? 3 : 0); }), sum = wt.reduce(function(a, b){ return a + b; }, 0), acc = 0;
    pv.words = words.map(function(w, k){ var st = acc / sum; acc += wt[k]; return st; });
    en.innerHTML = words.map(function(w, k){ return '<span>' + esc(w) + '</span>'; }).join(' ');
    vi.textContent = s.vi; tp.textContent = (s.tp + 1) + ' · ' + TOPICS[s.tp][0] + ' · ' + TOPICS[s.tp][1];
    en.style.display = pv.ten ? '' : 'none'; vi.style.display = pv.tvi ? '' : 'none';
    var li = host.querySelectorAll('.mp-line'), box = document.getElementById('mpList');
    li.forEach(function(b, k){ b.classList.toggle('on', k === i); });
    var el = li[i]; if(el && box){ var top = el.offsetTop - box.offsetTop; if(top < box.scrollTop || top + el.offsetHeight > box.scrollTop + box.clientHeight) box.scrollTop = Math.max(0, top - 60); }
  }
  function frame(){
    if(!pv || !A) return; var t = A.currentTime, idx = curIdx(t);
    if(stopAt && t >= stopAt){ A.pause(); stopAt = null; }
    if(idx !== pv.idx){ pv.idx = idx; setSub(idx); }
    var ov = document.getElementById('mpOv'); if(!ov) return;
    var o = ''; FIXED = '';
    var zv = zoomAt(t, idx); ZK = zv.z;
    if(idx >= 0){
      var s = S[idx], fc = FOC[idx];
      NOWT = t; for(var i = 0; i < idx; i++){ if(S[i].tp === s.tp && S[i].kp){ CT0 = S[i].t0; o += S[i].kp(t, idx); } } CT0 = s.t0;
      if(fc){ o += dimSVG(fc, eio(clamp((t - s.t0) / .6, 0, 1))); if(fc.indexOf(Fe) >= 0 && idx !== 2) o += pin(ENT[0], ENT[1] + 4, 1); }
      var p = clamp((t - s.t0) / Math.max(.3, s.t1 - s.t0), 0, 1);
      if(s.fx) o += s.fx(p, t);
      relBanners(t, idx);
      var en = document.getElementById('mpEn');
      if(en && pv.words.length){ var kids = en.children, w = 0; for(var k = 0; k < pv.words.length; k++) if(p + .02 >= pv.words[k]) w = k + 1; for(var m = 0; m < kids.length; m++){ var on = m < w; if(kids[m].classList.contains('dn') !== on) kids[m].classList.toggle('dn', on); } }
    }
    if(idx < 0){ var re = document.getElementById('mpRel'); if(re && re.innerHTML) re.innerHTML = ''; re && re.removeAttribute('data-k'); }
    ov.innerHTML = o; var sv = document.getElementById('mpSvg'), fx = document.getElementById('mpFixed');
    if(sv) sv.setAttribute('viewBox', f1(zv.x) + ' ' + f1(zv.y) + ' ' + f1(zv.w) + ' ' + f1(zv.h)); if(fx) fx.innerHTML = FIXED;
    var d = A.duration || 154, b = document.getElementById('mpPb'), tm = document.getElementById('mpTm');
    if(b) b.style.width = clamp(t / DUR * 100, 0, 100) + '%'; if(tm) tm.textContent = fmt(t) + ' / ' + fmt(DUR);
  }
  function seekTo(i, play, only){
    musicPause(); var a = audio(), s = S[i]; a.currentTime = Math.max(0, s.t0 - .05); stopAt = only ? s.t1 + .3 : null;
    if(play) a.play().catch(function(){}); frame();
  }
  function togglePlay(){
    musicPause(); var a = audio(); stopAt = null;
    if(a.ended){ a.currentTime = 0; }
    if(a.paused) a.play().catch(function(){}); else a.pause();
  }

  /* ---------- Ghi lại để thầy theo dõi trong My Class: books/<uid>/plog ---------- */
  var PL = { db: null, uid: '', ok: false, q: [], last: {} };
  function plFlush(){
    if(!PL.ok) return;
    while(PL.q.length){ var d = PL.q.shift(); try{ var pr = PL.db.collection('books/' + PL.uid + '/plog').add(d); if(pr && pr.catch) pr.catch(function(){}); }catch(e){} }
  }
  function plog(d){
    try{ d.at = d.at || new Date().toISOString(); d.kind = 'map'; PL.q.push(d); if(PL.q.length > 30) PL.q.shift(); plFlush(); }catch(e){}
  }
  (function waitAuth(n){
    try{ if(window.CLS_AUTH && window.CLS_AUTH.then){ window.CLS_AUTH.then(function(a){ if(a && a.db && a.myId && a.canWrite){ PL.db = a.db; PL.uid = a.myId; PL.ok = true; plFlush(); } }, function(){}); return; } }catch(e){}
    if(n < 40) setTimeout(function(){ waitAuth(n + 1); }, 500);
  })(0);
  /* điểm đã có sẵn trên máy của em từ trước khi có theo dõi: gửi một lần để thầy thấy */
  function plPast(){
    LESSONS.forEach(function(L){
      try{
        var fk = 'i8-plog-past-' + L.best; if(localStorage.getItem(fk)) return;
        var b = JSON.parse(localStorage.getItem(L.best) || 'null'); if(!b) return;
        localStorage.setItem(fk, '1'); plog({ title: L.title, mode: 'exam', sc: +b[0] || 0, total: +b[1] || 0, past: true });
      }catch(e){}
    });
  }

  /* ---------- Sự kiện ---------- */
  host.addEventListener('click', function(e){
    var q = e.target.closest('.mp-ls button'); if(q && ex && !ex.sub){ xPick(+q.closest('.mp-qr').getAttribute('data-q'), q.getAttribute('data-l')); return; }
    var b = e.target.closest('[data-mp]'); if(!b) return; var m = b.getAttribute('data-mp');
    if(m === 'books'){ silence(); if(back0) back0(); }
    else if(m === 'list') list();
    else if(m === 'pick'){ use(LESSONS[+b.getAttribute('data-k')]); hub(); }
    else if(m === 'hub') hub();
    else if(m === 'exam') exam();
    else if(m === 'prac'){ var tk = LTITLE, tn = Date.now(); if(!PL.last[tk] || tn - PL.last[tk] > 600000){ PL.last[tk] = tn; plog({ title: LTITLE, mode: 'prac' }); } prac(); }
    else if(m === 'nav'){ silence(); if(window.I8_MAPNAV) I8_MAPNAV.open(host, CURL); }
    else if(m === 'xstart') xStart(b);
    else if(m === 'xsub') xSubmit();
    else if(m === 'clip') clip(+b.getAttribute('data-i'));
    else if(m === 'play') togglePlay();
    else if(m === 'prev'){ var c = Math.max(0, (pv && pv.idx > 0 ? pv.idx : 0) - 1); if(pv && pv.idx >= 0 && A && A.currentTime - S[pv.idx].t0 > 1.2) c = pv.idx; seekTo(c, true, false); }
    else if(m === 'next') seekTo(Math.min(S.length - 1, (pv && pv.idx >= 0 ? pv.idx : -1) + 1), true, false);
    else if(m === 'repeat') seekTo(Math.max(0, pv ? pv.idx : 0), true, true);
    else if(m === 'line') seekTo(+b.getAttribute('data-i'), true, true);
    else if(m === 'hot') seekTo(+b.getAttribute('data-i'), true, true);
    else if(m === 'ten' || m === 'tvi'){ var k = m; pv[k] = !pv[k]; b.classList.toggle('on', pv[k]); var el = document.getElementById(m === 'ten' ? 'mpEn' : 'mpVi'); if(el) el.style.display = pv[k] ? '' : 'none'; }
  });
  host.addEventListener('change', function(e){ if(e.target.id === 'mpSpd'){ audio().playbackRate = +e.target.value; } });
  host.addEventListener('click', function(e){
    var pg = e.target.closest('#mpPg'); if(!pg || !A) return; var r = pg.getBoundingClientRect(); A.currentTime = clamp((e.clientX - r.left) / r.width, 0, 1) * DUR; stopAt = null; frame();
  });
  document.addEventListener('i8-prac-tab', function(e){ if(e.detail !== 'l') silence(); });
  LESSONS.push({ n: 1, title: 'Practice 1', sub: 'Map of Athletics Centre', img: MAP, aud: AUD, best: BESTK, topics: TOPICS, S: S, QS: QS, letters: LETTERS, hot: HOT, zoom: ZOOM, foc: FOC, W: 1536, H: 1024, dur: 153, cardX: 1020, cardY: 80,
    rel: [
      { s: 7, at: .62, en: 'Car park 3: just below the trees', vi: 'Bãi đỗ xe 3 nằm ngay dưới hàng cây', col: GREEN, slot: 0, until: 8 },
      { s: 11, at: .5, en: 'Changing rooms: used to be near the running track', vi: 'Trước đây ở gần đường chạy (nay đã chuyển chỗ)', col: ORG, slot: 0, until: 12 },
      { s: 21, at: .45, en: 'First aid centre: just above the main field and the running track', vi: 'Trạm sơ cứu nằm ngay phía trên sân chính và đường chạy', col: RED, slot: 0 },
      { s: 21, at: .72, en: 'First aid centre: right below the little bridge', vi: 'Trạm sơ cứu nằm ngay phía dưới cây cầu nhỏ', col: RED, slot: 1 },
      { s: 23, at: .35, en: 'Cafe: near the northern end of Eastgate Road', vi: 'Quán cà phê gần đầu phía bắc đường Eastgate', col: PUR, slot: 0, until: 24 },
      { s: 23, at: .6, en: 'Cafe: above the oval running track', vi: 'Quán cà phê nằm phía trên đường chạy hình bầu dục', col: PUR, slot: 1, until: 24 },
      { s: 25, at: .3, en: 'Cafe: room with a view of the river, not Eastgate Road', vi: 'Chọn phòng nhìn ra sông, không nhìn ra đường Eastgate', col: PUR, slot: 0 },
      { s: 27, at: .5, en: 'Life jackets: small building near the boat house', vi: 'Áo phao để trong tòa nhà nhỏ gần nhà thuyền', col: ORG, slot: 0 },
      { s: 29, at: .5, en: 'Life jackets: not far from Southgate Road', vi: 'Áo phao cách đường Southgate không xa', col: ORG, slot: 1 }
    ] });
  function register(L){ LESSONS = LESSONS.filter(function(x){ return x.n !== L.n; }); LESSONS.push(L); LESSONS.sort(function(a, b){ return a.n - b.n; }); }
  window.I8_MAPLISTEN = { open: open, stop: silence, audio: audio, register: register, use: use,
    H: { badge: badge, card: card, trace: trace, polyTrace: polyTrace, arrowHead: arrowHead, lineArrow: lineArrow, qmark: qmark, cross: cross, pin: pin, person: person, car: car, prints: prints, walkerOn: walkerOn, ring: ring,
      mkPath: mkPath, pts: pts, rect: rect, f1: f1, clamp: clamp, lerp: lerp, eio: eio, eob: eob, eo: eo, seg: seg, rr: rr, Fp: Fp, Fc: Fc, Fl: Fl, confetti: confetti, grass: grass,
      C: { BLUE: BLUE, GREEN: GREEN, RED: RED, ORG: ORG, YEL: YEL, PUR: PUR } } };
})();
