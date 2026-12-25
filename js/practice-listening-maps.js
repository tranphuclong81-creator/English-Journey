/* Gộp mấy tệp nhỏ thành một vì trang chỉ chứa được 512 tệp. Sửa thẳng tệp này. */
/* ===== phần practice-listening-map ===== */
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
;
/* ===== phần practice-listening-map2 ===== */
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
;
/* ===== phần practice-listening-map3 ===== */
/* ---------- Luyện tập Listening · Map · Practice 3 (Hillside Community Park) ----------
   Bài tự soạn: bản đồ tự vẽ, kịch bản tự viết, giọng đọc tổng hợp (macOS). Nguồn ở src/map3/ (chạy build.sh để tạo lại file này).
   Dùng chung bộ máy với Practice 1 (js/practice-listening-map.js). Ảnh: lmap/park-map.png, audio: lmap/park.mp3. */
(function(){
  if(!window.I8_MAPLISTEN) return;
  var X = I8_MAPLISTEN.H, C = X.C, badge = X.badge, card = X.card, lerp = X.lerp, clamp = X.clamp, eio = X.eio, eob = X.eob, eo = X.eo, seg = X.seg, f1 = X.f1;
  var BLUE = C.BLUE, GREEN = C.GREEN, RED = C.RED, ORG = C.ORG, YEL = C.YEL, PUR = C.PUR, BROWN = '#b4691f', PINK = '#d9467a';
  var W = 1200, H = 900;
  var IMG = "lmap/park-map.png";
  var AUD = "lmap/park.mp3";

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
;
/* ===== phần practice-listening-map4 ===== */
/* ---------- Luyện tập Listening · Map · Practice 4 (Ashford University) ----------
   Bài tự soạn: bản đồ tự vẽ, kịch bản tự viết, giọng đọc ElevenLabs (Alice). Nguồn ở src/map4/ (chạy build.sh để tạo lại file này).
   Dùng chung bộ máy với Practice 1 (js/practice-listening-map.js). Ảnh: lmap/campus-map.png, audio: lmap/campus.mp3. */
(function(){
  if(!window.I8_MAPLISTEN) return;
  var X = I8_MAPLISTEN.H, C = X.C, badge = X.badge, card = X.card, lerp = X.lerp, eio = X.eio, eob = X.eob, eo = X.eo, seg = X.seg, f1 = X.f1;
  var COL = { BLUE: C.BLUE, GREEN: C.GREEN, RED: C.RED, ORG: C.ORG, YEL: C.YEL, PUR: C.PUR, BROWN: '#b4691f', PINK: '#d9467a' };
  var SP = {"N": 4, "SUB": "Ashford University", "IMG": "lmap/campus-map.png", "AUD": "lmap/campus.mp3", "cardX": 330, "cardY": 745, "cardS": 0.8, "dimC": "#f1efe6", "W": 1200, "H": 900, "TOPICS": [["Tổng quan bản đồ", "Overview of the map"], ["Trạm y tế", "Health Centre"], ["Thư viện", "Library"], ["Hội sinh viên", "Students' Union"], ["Toà nhà Khoa học", "Science Building"], ["Nhà thi đấu", "Sports Hall"], ["Ký túc xá", "Halls of residence"]], "S": [[0, 0.0, 5.29, "You will hear a student guide giving a welcome tour to new students at Ashford University.", "Em sẽ nghe một sinh viên hướng dẫn dẫn các tân sinh viên đi tham quan Đại học Ashford."], [0, 5.76, 8.56, "Look at the map. Questions one to six.", "Hãy nhìn bản đồ. Câu hỏi từ một đến sáu."], [0, 9.25, 12.66, "Good morning, everyone, and welcome to Ashford University.", "Chào buổi sáng mọi người, chào mừng đến Đại học Ashford."], [0, 12.85, 17.37, "Before we start walking, let's have a look at the map, so you know where everything is.", "Trước khi đi, chúng ta xem bản đồ để các bạn biết mọi thứ nằm ở đâu."], [0, 17.58, 23.15, "At the moment we're standing at the main gate, at the bottom of the map, on College Road.", "Lúc này chúng ta đứng ở cổng chính, phía dưới bản đồ, trên đường College."], [0, 23.4, 29.59, "From here, the main avenue runs straight up to the Quad, the big lawn with the clock tower in the middle.", "Từ đây, đại lộ chính chạy thẳng lên Quad, bãi cỏ lớn có tháp đồng hồ ở giữa."], [1, 30.18, 33.89, "First, the Health Centre, which you'll need to register with this week.", "Trước hết là Trạm y tế, nơi các bạn cần đăng ký trong tuần này."], [1, 34.17, 39.93, "As you come through the main gate, there are two small buildings, one on each side of the avenue.", "Khi đi qua cổng chính, có hai toà nhà nhỏ, mỗi bên đại lộ một toà."], [1, 40.51, 45.1, "The one on your right is the bookshop, so that's where you can buy your textbooks.", "Toà bên tay phải là hiệu sách, các bạn mua giáo trình ở đó."], [1, 45.33, 49.34, "The Health Centre is the one on your left, right next to the gate.", "Trạm y tế là toà bên tay trái, ngay cạnh cổng."], [2, 49.99, 54.21, "Now, the library, which is open twenty-four hours during exam weeks.", "Bây giờ là thư viện, mở cửa 24 giờ trong các tuần thi."], [2, 54.73, 59.75, "Walk up the avenue, past the clock tower, and keep going to the far end of the Quad.", "Đi lên đại lộ, qua tháp đồng hồ, rồi đi tiếp tới đầu xa của Quad."], [2, 60.3, 65.42, "The library is the large building at the very top of the map, directly facing the avenue.", "Thư viện là toà nhà lớn ở trên cùng bản đồ, nhìn thẳng ra đại lộ."], [3, 66.07, 71.11, "Next, the Students' Union, where you'll find the café and all the student clubs.", "Tiếp theo là Hội sinh viên, nơi có quán cà phê và các câu lạc bộ."], [3, 71.56, 75.03, "It used to be on the west side of the Quad, but it moved last summer.", "Trước đây nó ở phía tây của Quad, nhưng đã chuyển đi hè năm ngoái."], [3, 75.68, 82.35, "The Arts Building is on the west side now, so the Union is the building on the opposite side, to the east of the Quad.", "Giờ phía tây là Toà nhà Nghệ thuật, nên Hội sinh viên là toà đối diện, ở phía đông của Quad."], [4, 82.98, 87.49, "Many of you will be studying in the Science Building, so let me show you where it is.", "Nhiều bạn sẽ học ở Toà nhà Khoa học, nên để tôi chỉ chỗ."], [4, 88.07, 93.06, "From the Students' Union, take the path that goes north-east, past the tennis courts.", "Từ Hội sinh viên, đi theo lối về hướng đông bắc, qua các sân tennis."], [4, 93.5, 98.62, "The Science Building is the last building on that path, in the north-east corner of the campus.", "Toà nhà Khoa học là toà cuối cùng trên lối đó, ở góc đông bắc khuôn viên."], [5, 99.27, 102.03, "If you like sport, you'll want the Sports Hall.", "Nếu thích thể thao, các bạn sẽ cần nhà thi đấu."], [5, 102.43, 107.35, "Go east from the Students' Union as far as the car park, and then turn right.", "Từ Hội sinh viên đi về hướng đông tới bãi đỗ xe rồi rẽ phải."], [5, 107.77, 113.93, "The Sports Hall isn't next to the car park. It's just behind it, in the south-east corner of the campus.", "Nhà thi đấu không nằm cạnh bãi đỗ xe. Nó ở ngay phía sau, ở góc đông nam khuôn viên."], [6, 114.48, 118.72, "And finally, the halls of residence, where the first-year students live.", "Và cuối cùng là ký túc xá, nơi sinh viên năm nhất ở."], [6, 118.98, 122.56, "They're in the north-west corner of the campus, beside the lake.", "Chúng ở góc tây bắc khuôn viên, cạnh hồ."], [6, 123.05, 128.54, "It's a quiet area, so please remind your neighbours to keep the noise down after ten o'clock.", "Đây là khu yên tĩnh, nên nhớ nhắc hàng xóm giữ trật tự sau mười giờ."], [6, 129.22, 131.87, "Right, let's go and collect your room keys.", "Được rồi, giờ chúng ta đi nhận chìa khoá phòng nhé."]], "QS": [{"q": "Health Centre", "a": "A", "s": 9}, {"q": "Library", "a": "E", "s": 12}, {"q": "Students' Union", "a": "D", "s": 15}, {"q": "Science Building", "a": "G", "s": 18}, {"q": "Sports Hall", "a": "I", "s": 21}, {"q": "Halls of residence", "a": "F", "s": 23}], "DUR": 131.87, "B": {"A": [470, 765, 70, 50], "B": [660, 765, 70, 50], "E": [470, 110, 260, 100], "C": [150, 445, 140, 130], "D": [880, 445, 120, 130], "H": [150, 640, 140, 95], "F": [50, 95, 120, 90], "G": [1020, 95, 130, 100], "I": [1000, 715, 150, 95], "PARK": [22, 22, 1156, 822], "CT": [900, 250, 120, 100], "CAR": [1065, 450, 105, 200], "LAKE": [205, 95, 190, 110], "GATE": [560, 820, 80, 40]}, "P": {"ave": [[600, 845], [600, 215]], "east": [[1000, 520], [1040, 520], [1040, 705]], "ne": [[960, 445], [975, 410], [1050, 370], [1075, 300], [1085, 200]]}, "SM": {"ne": true, "east": false}, "FX": {"0": {"o": [["pt", "PARK", "BLUE", 8]]}, "1": {"o": [["pb", "PARK", "BLUE", 5], ["bd", 600, 450, "Questions 1–6", "PUR", 0.3, 0.7, 34]]}, "2": {"o": [["bd", 840, 90, "Ashford University", "GREEN", 0.4, 0.8, 24]]}, "3": {"o": [["q", 600, 330]]}, "4": {"o": [["pin", 600, 843, 0, 0.5], ["bd", 770, 800, "You are here", "RED", 0.3, 0.6, 26], ["bd", 1000, 820, "College Road", "BROWN", 0.7, 0.95, 22]], "kpin": [600, 843, 9]}, "5": {"o": [["wk", "ave", 0, 0.5, 0.05, 0.85, 0], ["rg", 600, 535, "BLUE", 55, 0.8], ["bd", 740, 590, "clock tower", "BLUE", 0.75, 0.95, 22], ["bd", 470, 420, "the Quad", "GREEN", 0.5, 0.8, 24]]}, "6": {"card": ["Health Centre ?", "GREEN", 9]}, "7": {"o": [["ws", "ave", 0.08], ["sq", "A", "ORG", 0.3, 0.6], ["sq", "B", "ORG", 0.5, 0.8], ["bd", 600, 700, "one on each side", "ORG", 0.55, 0.85, 22]]}, "8": {"o": [["ws", "ave", 0.08], ["sq", "B", "RED", 0.2, 0.5], ["bd", 850, 745, "on your right: bookshop", "RED", 0.2, 0.5, 20], ["ex", 695, 790, 0.6, 0.85]]}, "9": {"o": [["ws", "ave", 0.08], ["ex", 695, 790, 0, 0.01], ["sq", "A", "GREEN", 0.1, 0.45], ["bd", 330, 740, "on your left", "GREEN", 0.1, 0.4, 22], ["bd", 390, 850, "Health Centre", "GREEN", 0.4, 0.7, 22], ["tk", 505, 740, 0.5, 0.75]]}, "10": {"card": ["Library ?", "BROWN", 12]}, "11": {"o": [["wk", "ave", 0.05, 0.78, 0.05, 0.85, 0], ["bd", 790, 540, "past the clock tower", "BROWN", 0.25, 0.5, 20], ["bd", 770, 380, "far end of the Quad", "GREEN", 0.55, 0.85, 20]]}, "12": {"o": [["dr", "ave", 0.6, 0.99, "BLUE", 0.05, 0.6], ["sq", "E", "BROWN", 0.5, 0.8], ["bd", 880, 160, "top of the map", "BROWN", 0.2, 0.5, 22], ["tk", 600, 235, 0.75, 0.95]]}, "13": {"card": ["Students' Union ?", "BLUE", 15]}, "14": {"o": [["sq", "C", "RED", 0.05, 0.3], ["bd", 220, 420, "it used to be here", "RED", 0.1, 0.35, 20], ["ex", 220, 510, 0.4, 0.6]]}, "15": {"o": [["ex", 220, 510, 0, 0.01], ["bd", 220, 420, "Arts Building", "RED", 0.1, 0.3, 20], ["sq", "D", "GREEN", 0.5, 0.8], ["bd", 940, 420, "east of the Quad", "GREEN", 0.55, 0.85, 20], ["tk", 940, 600, 0.8, 1]]}, "16": {"card": ["Science Building ?", "ORG", 18]}, "17": {"o": [["sq", "D", "BLUE", 0.02, 0.25], ["wk", "ne", 0, 0.6, 0.1, 0.9, 0], ["bd", 760, 330, "north-east", "ORG", 0.1, 0.35, 26], ["sq", "CT", "PINK", 0.5, 0.8], ["bd", 960, 220, "tennis courts", "PINK", 0.55, 0.85, 20]]}, "18": {"o": [["wk", "ne", 0.6, 1, 0.05, 0.55, 0.6], ["sq", "G", "GREEN", 0.3, 0.6], ["bd", 880, 70, "north-east corner", "GREEN", 0.3, 0.6, 20], ["tk", 1085, 215, 0.8, 1]]}, "19": {"card": ["Sports Hall ?", "PUR", 21]}, "20": {"o": [["wk", "east", 0, 0.18, 0.05, 0.5, 0], ["bd", 980, 590, "east", "PUR", 0.1, 0.4, 26], ["sq", "CAR", "ORG", 0.45, 0.75], ["bd", 1117, 700, "car park", "ORG", 0.5, 0.8, 20], ["bd", 930, 670, "turn right", "ORG", 0.6, 0.9, 24]]}, "21": {"o": [["wk", "east", 0.18, 1, 0.05, 0.55, 0.18], ["ex", 1117, 550, 0.15, 0.35], ["bd", 930, 640, "not next to the car park", "RED", 0.15, 0.45, 18], ["sq", "I", "GREEN", 0.5, 0.75], ["bd", 870, 790, "south-east corner", "GREEN", 0.6, 0.85, 20], ["tk", 1075, 700, 0.8, 1]]}, "22": {"card": ["Halls of residence ?", "GREEN", 25]}, "23": {"o": [["sq", "F", "GREEN", 0.1, 0.4], ["bd", 240, 60, "north-west corner", "GREEN", 0.1, 0.4, 20], ["sq", "LAKE", "BLUE", 0.45, 0.75], ["bd", 300, 235, "beside the lake", "BLUE", 0.5, 0.8, 20], ["tk", 110, 205, 0.8, 1]]}, "24": {"o": [["bd", 230, 300, "shh… quiet after 10 pm", "GREEN", 0.2, 0.5, 20]]}}, "FOC": {"4": [["c", 600, 815, 150]], "5": [["l", "ave", 0, 1, 130], ["c", 600, 535, 90]], "7": [["c", 600, 780, 170]], "8": [["p", "B", 50], ["c", 600, 800, 60]], "9": [["p", "A", 50], ["p", "B", 30], ["c", 600, 800, 60]], "11": [["l", "ave", 0, 1, 120]], "12": [["l", "ave", 0.6, 1, 120], ["p", "E", 40]], "14": [["p", "C", 40]], "15": [["p", "C", 30], ["p", "D", 40]], "17": [["l", "ne", 0, 1, 120], ["p", "CT", 20]], "18": [["l", "ne", 0.5, 1, 120], ["p", "G", 40]], "20": [["l", "east", 0, 1, 120], ["p", "CAR", 20]], "21": [["l", "east", 0, 1, 120], ["p", "I", 50], ["p", "CAR", 10]], "23": [["p", "F", 50], ["p", "LAKE", 20]]}, "ZOOM": [[600, 450, 1], [600, 450, 1], [600, 450, 1], [600, 450, 1], [600, 790, 1.8], [600, 640, 1.4], [600, 450, 1], [600, 760, 1.7], [620, 760, 1.7], [560, 760, 1.7], [600, 450, 1], [600, 520, 1.4], [600, 200, 1.8], [600, 450, 1], [220, 480, 1.7], [620, 500, 1.4], [600, 450, 1], [900, 330, 1.5], [1050, 200, 1.9], [600, 450, 1], [1000, 560, 1.6], [1060, 640, 1.7], [600, 450, 1], [200, 160, 2], [600, 450, 1], [600, 450, 1]], "HOT": [["A", "A", 9], ["B", "B", 8], ["C", "C", 15], ["D", "D", 15], ["E", "E", 12], ["F", "F", 23], ["G", "G", 18], ["H", "H", 11], ["I", "I", 21], ["GATE", "GATE", 4]], "REL": [[9, 0.4, "Health Centre: the building on your left, next to the gate", "Trạm y tế là toà nhà bên tay trái, ngay cạnh cổng", "GREEN"], [12, 0.5, "Library: the large building at the top, facing the avenue", "Thư viện là toà nhà lớn ở trên cùng, nhìn thẳng ra đại lộ", "BROWN"], [15, 0.6, "Students' Union: east side of the Quad (not the west)", "Hội sinh viên ở phía đông Quad (không phải phía tây)", "BLUE"], [18, 0.5, "Science Building: last building on the path, north-east corner", "Toà nhà Khoa học là toà cuối trên lối đi, góc đông bắc", "ORG"], [21, 0.5, "Sports Hall: just behind the car park, south-east corner", "Nhà thi đấu ngay phía sau bãi đỗ xe, góc đông nam", "PUR"], [23, 0.4, "Halls of residence: north-west corner, beside the lake", "Ký túc xá ở góc tây bắc, cạnh hồ", "GREEN"]]};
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
;
/* ===== phần practice-listening-map5 ===== */
/* ---------- Luyện tập Listening · Map · Practice 5 (Riverside Walk) ----------
   Bài tự soạn: bản đồ tự vẽ, kịch bản tự viết, giọng đọc ElevenLabs (Daniel). Nguồn ở src/map5/ (chạy build.sh để tạo lại file này).
   Dùng chung bộ máy với Practice 1 (js/practice-listening-map.js). Ảnh: lmap/riverside-map.png, audio: lmap/riverside.mp3. */
(function(){
  if(!window.I8_MAPLISTEN) return;
  var X = I8_MAPLISTEN.H, C = X.C, badge = X.badge, card = X.card, lerp = X.lerp, eio = X.eio, eob = X.eob, eo = X.eo, seg = X.seg, f1 = X.f1;
  var COL = { BLUE: C.BLUE, GREEN: C.GREEN, RED: C.RED, ORG: C.ORG, YEL: C.YEL, PUR: C.PUR, BROWN: '#b4691f', PINK: '#d9467a' };
  var SP = {"N": 5, "SUB": "Riverside Walk", "IMG": "lmap/riverside-map.png", "AUD": "lmap/riverside.mp3", "cardX": 330, "cardY": 745, "cardS": 0.8, "dimC": "#f4eee3", "W": 1200, "H": 900, "TOPICS": [["Tổng quan bản đồ", "Overview of the map"], ["Hiệu thuốc", "Pharmacy"], ["Tiệm bánh", "Bakery"], ["Hiệu sách", "Bookshop"], ["Tiệm giày", "Shoe shop"], ["Cửa hàng đồ chơi", "Toy shop"], ["Quầy thông tin", "Information desk"]], "S": [[0, 0.0, 5.9, "You will hear a manager welcoming new staff to Riverside Walk, a pedestrian shopping area.", "Em sẽ nghe một quản lý chào đón nhân viên mới ở Riverside Walk, một khu mua sắm đi bộ."], [0, 6.42, 9.62, "Look at the map. Questions one to six.", "Hãy nhìn bản đồ. Câu hỏi từ một đến sáu."], [0, 10.03, 13.18, "Hello, everyone, and welcome to Riverside Walk.", "Chào mọi người, chào mừng đến Riverside Walk."], [0, 13.69, 17.7, "Today I'll show you around, so you can help customers find their way.", "Hôm nay tôi sẽ dẫn các bạn đi một vòng để biết chỉ đường cho khách."], [0, 18.32, 23.93, "We're starting at the train station, on the far left of the map, at the west end of Market Street.", "Chúng ta bắt đầu ở ga tàu, phía ngoài cùng bên trái bản đồ, đầu phía tây của phố Market."], [0, 24.73, 32.18, "Market Street is the main pedestrian street, and it runs straight across to the fountain square, and then on to the footbridge.", "Phố Market là phố đi bộ chính, chạy thẳng tới quảng trường đài phun nước, rồi tới cầu đi bộ."], [1, 32.97, 37.25, "First, the pharmacy, which is the thing customers ask about most.", "Trước hết là hiệu thuốc, thứ khách hỏi nhiều nhất."], [1, 38.05, 43.72, "As you leave the station, there are two shops near the corner, one on each side of the street.", "Khi ra khỏi ga, có hai cửa hàng gần góc phố, mỗi bên đường một cửa hàng."], [1, 44.45, 47.37, "The one on the north side is a mobile phone shop.", "Cửa hàng ở phía bắc là cửa hàng điện thoại."], [1, 48.1, 52.34, "The pharmacy is opposite it, on the south side, right at the corner.", "Hiệu thuốc ở đối diện, phía nam, ngay góc phố."], [2, 53.23, 56.83, "Next, the bakery, which has a queue every morning.", "Tiếp theo là tiệm bánh, sáng nào cũng có hàng dài."], [2, 57.64, 61.7, "Walk along Market Street until you are just before the fountain square.", "Đi dọc phố Market tới ngay trước quảng trường đài phun nước."], [2, 62.35, 67.35, "The bakery is on the north side of the street, in the last building before the square.", "Tiệm bánh ở phía bắc phố, trong toà cuối cùng trước quảng trường."], [3, 68.45, 70.43, "Customers also love the bookshop.", "Khách cũng rất thích hiệu sách."], [3, 71.03, 75.32, "It was next to the bakery until last year, but it has moved across the street.", "Đến năm ngoái nó còn cạnh tiệm bánh, nhưng giờ đã chuyển sang bên kia đường."], [3, 75.84, 79.56, "Now it's on the south side, directly opposite the bakery.", "Giờ nó ở phía nam, ngay đối diện tiệm bánh."], [4, 80.55, 84.15, "If someone is looking for shoes, send them to Mill Lane.", "Nếu ai đó tìm giày, hãy chỉ họ tới ngõ Mill."], [4, 84.69, 88.12, "That's the narrow lane which goes south from the fountain square.", "Đó là ngõ hẹp đi về phía nam từ quảng trường đài phun nước."], [4, 88.73, 92.46, "There are two shops at the top of the lane, one on each side.", "Có hai cửa hàng ở đầu ngõ, mỗi bên một cửa hàng."], [4, 93.09, 98.38, "The one on the west side is a gift shop, so the shoe shop is the one on the east side.", "Cửa hàng phía tây là cửa hàng quà tặng, nên tiệm giày là cửa hàng phía đông."], [5, 99.19, 102.36, "Families with young children will ask for the toy shop.", "Các gia đình có con nhỏ sẽ hỏi tìm cửa hàng đồ chơi."], [5, 103.35, 107.92, "From the square, keep going east along Market Street, towards the footbridge.", "Từ quảng trường, đi tiếp về phía đông dọc phố Market, hướng tới cầu đi bộ."], [5, 108.58, 114.61, "The toy shop isn't on the bridge itself. It's on the north side of the street, just before the bridge.", "Cửa hàng đồ chơi không nằm trên cầu. Nó ở phía bắc phố, ngay trước cầu."], [6, 115.54, 117.88, "And finally, the information desk.", "Và cuối cùng là quầy thông tin."], [6, 118.39, 124.1, "It's on the north side, in the building right next to the phone shop, further away from the station.", "Nó ở phía bắc, trong toà ngay cạnh cửa hàng điện thoại, xa ga hơn."], [6, 124.8, 130.43, "If customers are lost, that's the place to send them. Right, let's start the tour.", "Nếu khách bị lạc, hãy chỉ họ tới đó. Được rồi, bắt đầu chuyến đi nào."]], "QS": [{"q": "Pharmacy", "a": "E", "s": 9}, {"q": "Bakery", "a": "D", "s": 12}, {"q": "Bookshop", "a": "G", "s": 15}, {"q": "Shoe shop", "a": "H", "s": 19}, {"q": "Toy shop", "a": "I", "s": 22}, {"q": "Information desk", "a": "B", "s": 24}], "DUR": 130.43, "B": {"A": [150, 300, 90, 90], "B": [255, 300, 90, 90], "C": [360, 300, 90, 90], "D": [465, 300, 90, 90], "E": [150, 480, 90, 90], "F": [360, 480, 90, 90], "G": [465, 480, 90, 90], "H": [685, 580, 80, 80], "I": [880, 300, 90, 90], "GIFT": [545, 580, 70, 80], "SQ": [560, 360, 180, 150], "STN": [22, 360, 108, 150], "BRG": [982, 130, 56, 95], "PARK": [22, 22, 1156, 822]}, "P": {"st": [[130, 435], [1030, 435]], "sq": [[130, 435], [650, 435]], "br": [[650, 435], [1010, 435]], "lane": [[650, 520], [650, 640]], "lanef": [[650, 435], [650, 800]]}, "SM": {}, "FX": {"0": {"o": [["pt", "PARK", "BLUE", 8]]}, "1": {"o": [["pb", "PARK", "BLUE", 5], ["bd", 600, 450, "Questions 1–6", "PUR", 0.3, 0.7, 34]]}, "2": {"o": [["bd", 640, 90, "Riverside Walk", "GREEN", 0.4, 0.8, 24]]}, "3": {"o": [["q", 650, 300]]}, "4": {"o": [["pin", 130, 435, 0, 0.5], ["bd", 190, 560, "You are here", "RED", 0.3, 0.6, 26], ["bd", 76, 345, "Train Station", "BROWN", 0.6, 0.9, 20], ["bd", 300, 400, "west end of Market Street", "BROWN", 0.7, 0.95, 18]], "kpin": [130, 435, 9]}, "5": {"o": [["wk", "st", 0, 0.72, 0.05, 0.85, 0], ["rg", 650, 435, "BLUE", 60, 0.55], ["bd", 650, 560, "fountain square", "BLUE", 0.5, 0.75, 22], ["bd", 1010, 275, "footbridge", "BROWN", 0.75, 0.95, 22]]}, "6": {"card": ["Pharmacy ?", "GREEN", 9]}, "7": {"o": [["ws", "st", 0.02], ["sq", "A", "ORG", 0.3, 0.6], ["sq", "E", "ORG", 0.5, 0.8], ["bd", 190, 435, "one on each side", "ORG", 0.55, 0.85, 22]]}, "8": {"o": [["ws", "st", 0.02], ["sq", "A", "RED", 0.2, 0.5], ["bd", 195, 265, "phone shop (north side)", "RED", 0.2, 0.5, 20], ["ex", 195, 345, 0.6, 0.85]]}, "9": {"o": [["ws", "st", 0.02], ["ex", 195, 345, 0, 0.01], ["sq", "E", "GREEN", 0.1, 0.45], ["bd", 195, 610, "opposite, south side", "GREEN", 0.15, 0.45, 20], ["tk", 195, 525, 0.55, 0.8]]}, "10": {"card": ["Bakery ?", "BROWN", 12]}, "11": {"o": [["wk", "st", 0.05, 0.48, 0.05, 0.85, 0], ["bd", 520, 400, "just before the square", "ORG", 0.6, 0.95, 20]]}, "12": {"o": [["dr", "st", 0.3, 0.47, "BLUE", 0.02, 0.35], ["sq", "D", "BROWN", 0.4, 0.7], ["bd", 510, 265, "north side, last before the square", "BROWN", 0.2, 0.6, 18], ["tk", 510, 345, 0.75, 0.95]]}, "13": {"card": ["Bookshop ?", "BLUE", 15]}, "14": {"o": [["sq", "C", "RED", 0.05, 0.3], ["bd", 405, 265, "until last year", "RED", 0.1, 0.35, 20], ["ex", 405, 345, 0.4, 0.6], ["bd", 450, 440, "moved across the street", "ORG", 0.65, 0.95, 18]]}, "15": {"o": [["ex", 405, 345, 0, 0.01], ["sq", "G", "GREEN", 0.1, 0.45], ["sq", "D", "BROWN", 0.05, 0.3], ["bd", 510, 610, "south side, opposite the bakery", "GREEN", 0.2, 0.55, 18], ["tk", 510, 525, 0.6, 0.85]]}, "16": {"card": ["Shoe shop ?", "ORG", 19]}, "17": {"o": [["rg", 650, 435, "BLUE", 60, 0.0], ["dr", "lanef", 0.0, 1, "BLUE", 0.15, 0.85], ["bd", 740, 700, "Mill Lane", "BROWN", 0.2, 0.5, 24]]}, "18": {"o": [["sq", "GIFT", "ORG", 0.25, 0.55], ["sq", "H", "ORG", 0.45, 0.75], ["bd", 650, 560, "one on each side", "ORG", 0.5, 0.8, 20]]}, "19": {"o": [["sq", "GIFT", "RED", 0.05, 0.3], ["bd", 480, 690, "west: gift shop", "RED", 0.1, 0.35, 20], ["ex", 580, 620, 0.4, 0.6], ["sq", "H", "GREEN", 0.55, 0.8], ["bd", 800, 580, "east side", "GREEN", 0.55, 0.85, 22], ["tk", 725, 620, 0.8, 1]]}, "20": {"card": ["Toy shop ?", "PUR", 22]}, "21": {"o": [["wk", "br", 0, 1, 0.05, 0.85, 0], ["bd", 800, 400, "east", "PUR", 0.1, 0.35, 26], ["bd", 1010, 275, "footbridge", "BROWN", 0.6, 0.9, 22]]}, "22": {"o": [["ex", 1010, 175, 0.1, 0.3], ["bd", 1090, 240, "not on the bridge", "RED", 0.1, 0.4, 18], ["sq", "I", "GREEN", 0.5, 0.75], ["bd", 925, 265, "north side, just before the bridge", "GREEN", 0.5, 0.8, 18], ["tk", 925, 345, 0.8, 1]]}, "23": {"card": ["Information desk ?", "GREEN", 25]}, "24": {"o": [["sq", "A", "RED", 0.05, 0.3], ["bd", 195, 265, "phone shop", "RED", 0.1, 0.35, 20], ["ex", 195, 345, 0.35, 0.55], ["dr", "st", 0.02, 0.16, "ORG", 0.5, 0.8], ["sq", "B", "GREEN", 0.6, 0.85], ["bd", 300, 265, "further from the station", "GREEN", 0.6, 0.9, 18], ["tk", 300, 345, 0.85, 1]]}}, "FOC": {"4": [["p", "STN", 40]], "5": [["l", "st", 0, 1, 120], ["p", "SQ", 10]], "7": [["p", "A", 40], ["p", "E", 40]], "8": [["p", "A", 50]], "9": [["p", "E", 50], ["p", "A", 20]], "11": [["l", "st", 0, 0.5, 120]], "12": [["p", "D", 50]], "14": [["p", "C", 50]], "15": [["p", "G", 50], ["p", "D", 20]], "17": [["l", "lanef", 0, 1, 110]], "18": [["p", "GIFT", 30], ["p", "H", 30]], "19": [["p", "H", 50], ["p", "GIFT", 20]], "21": [["l", "br", 0, 1, 120]], "22": [["p", "I", 50], ["p", "BRG", 30]], "24": [["p", "A", 30], ["p", "B", 50]]}, "ZOOM": [[600, 450, 1], [600, 450, 1], [600, 450, 1], [600, 450, 1], [200, 440, 1.6], [500, 440, 1.3], [600, 450, 1], [190, 430, 1.8], [195, 390, 1.9], [195, 480, 1.9], [600, 450, 1], [350, 430, 1.5], [510, 340, 1.9], [600, 450, 1], [405, 390, 1.8], [510, 480, 1.9], [600, 450, 1], [650, 650, 1.5], [650, 620, 2], [650, 620, 2], [600, 450, 1], [840, 420, 1.5], [960, 290, 1.8], [600, 450, 1], [250, 390, 1.8], [600, 450, 1]], "HOT": [["A", "A", 24], ["B", "B", 24], ["C", "C", 14], ["D", "D", 12], ["E", "E", 9], ["F", "F", 15], ["G", "G", 15], ["H", "H", 19], ["I", "I", 22], ["STN", "STN", 4], ["SQ", "SQ", 5]], "REL": [[9, 0.4, "Pharmacy: south side, right at the corner, opposite the phone shop", "Hiệu thuốc ở phía nam, ngay góc phố, đối diện cửa hàng điện thoại", "GREEN"], [12, 0.5, "Bakery: north side, the last building before the fountain square", "Tiệm bánh ở phía bắc, toà cuối cùng trước quảng trường đài phun nước", "BROWN"], [15, 0.5, "Bookshop: south side, directly opposite the bakery (it moved)", "Hiệu sách ở phía nam, đối diện tiệm bánh (đã chuyển đi)", "BLUE"], [19, 0.5, "Shoe shop: east side of Mill Lane (west side is the gift shop)", "Tiệm giày ở phía đông ngõ Mill (phía tây là cửa hàng quà tặng)", "ORG"], [22, 0.5, "Toy shop: north side of Market Street, just before the footbridge", "Cửa hàng đồ chơi ở phía bắc phố Market, ngay trước cầu đi bộ", "PUR"], [24, 0.5, "Information desk: next to the phone shop, further from the station", "Quầy thông tin ngay cạnh cửa hàng điện thoại, xa ga hơn", "GREEN"]]};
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
;
