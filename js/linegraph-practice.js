/* Task 1 · Line graph – tab con trong Practice → Writing (cạnh "Task 1 · Process diagram").
   5 đề biểu đồ đường (số liệu thầy soạn để luyện tập, ảnh img/lg1..lg5.png). Em viết, bấm kiểm tra (đủ ý, đủ số liệu, ngữ pháp), rồi xem bài mẫu. Nháp lưu theo từng em. */
(function(){
  'use strict';
  if(!window.GP_ADDTAB) return;
  var MIN_W = 150;
  var NOTE = 'Số liệu trong đề do thầy soạn để luyện tập.';
  var STD = 'Summarise the information by selecting and reporting the main features, and make comparisons where relevant.';
  var L = [
   { id: 'lg1', ic: '🌐', t: 'Bài 1 · Internet ở nhà', s: '3 đường đều tăng, khoảng cách thu hẹp', img: 'img/lg1.png',
     q: 'The line graph below shows the percentage of households with internet access in urban, suburban and rural areas of one country between 2000 and 2020.',
     feat: ['Cả 3 đường đều tăng mạnh. Thành thị luôn cao nhất, nông thôn luôn thấp nhất.', 'Nông thôn tăng nhanh nhất ở giai đoạn sau, nên khoảng cách thu hẹp (41 điểm % năm 2010 còn 18 năm 2020).', 'Thành thị và ngoại ô gần như chạm trần (96% và 92%) vào 2020.'],
     vocab: ['rise sharply / climb steadily (tăng mạnh / tăng đều)', 'level off at 96% (chững lại ở 96%)', 'the gap narrowed (khoảng cách thu hẹp)', 'compared with / whereas (so với / trong khi)'],
     ser: [/urban/i, /suburban/i, /rural/i], nums: ['28', '18', '5', '74', '62', '33', '96', '92', '78', '88', '81', '55'], years: [2000, 2020],
     model: ['The line graph illustrates how the proportion of households with internet access changed in urban, suburban and rural areas over a 20-year period.', 'Overall, internet access rose significantly in all three types of area. Urban households were consistently the best connected, while rural households remained the furthest behind, although they showed the most rapid growth in the final decade.', 'In 2000, 28% of urban households were online, compared with 18% in suburban areas and just 5% in rural areas. Over the next decade, urban access climbed steadily to 74%, and the suburban figure rose to 62%, whereas the rural figure reached only 33%.', 'From 2010 onwards, the gap narrowed noticeably. Rural access jumped from 33% to 78% by 2020, while urban and suburban access levelled off at 96% and 92% respectively. As a result, the difference between urban and rural areas shrank from 41 percentage points in 2010 to 18 percentage points in 2020.'] },
   { id: 'lg2', ic: '📀', t: 'Bài 2 · DVD và streaming', s: '2 đường cắt nhau, một đường lên một đường xuống', img: 'img/lg2.png',
     q: 'The line graph below shows annual DVD sales and the number of streaming subscriptions, in millions, between 2005 and 2020.',
     feat: ['DVD tăng nhẹ rồi giảm mạnh. Streaming tăng liên tục và rất nhanh.', 'Hai đường cắt nhau giữa 2014 và 2017: streaming vượt DVD.', 'DVD đạt đỉnh 150 triệu năm 2008. Streaming đạt 210 triệu năm 2020, gấp 14 lần DVD (15 triệu).'],
     vocab: ['peak at 150 million (đạt đỉnh ở 150 triệu)', 'overtake / surpass (vượt qua)', 'slump to / plummet (sụt mạnh xuống)', 'in contrast (ngược lại)'],
     ser: [/dvd/i, /streaming/i], nums: ['120', '150', '130', '80', '40', '15', '2', '8', '25', '70', '140', '210'], years: [2005, 2020],
     model: ['The line graph compares annual DVD sales with the number of streaming subscriptions over a 15-year period, with both figures measured in millions.', 'Overall, DVD sales rose slightly before falling sharply, whereas streaming subscriptions grew rapidly throughout the period. Streaming overtook DVDs as the more popular format between 2014 and 2017.', 'In 2005, DVD sales stood at 120 million, while there were only 2 million streaming subscriptions. DVD sales then peaked at 150 million in 2008, before declining to 130 million in 2011 and dropping more dramatically to 80 million in 2014. Streaming, in contrast, increased from 8 million in 2008 to 25 million in 2011 and 70 million in 2014.', 'The two lines crossed between 2014 and 2017, when subscriptions reached 140 million and DVD sales fell to 40 million. By 2020, streaming had climbed to 210 million, which was fourteen times the figure for DVDs, which had slumped to just 15 million.'] },
   { id: 'lg3', ic: '⚡', t: 'Bài 3 · Nguồn điện', s: '3 đường, than giảm, tái tạo tăng vọt', img: 'img/lg3.png',
     q: 'The line graph below shows the percentage of electricity generated from coal, gas and renewable sources in one country between 1990 and 2020.',
     feat: ['Than giảm mạnh từ 70% xuống 5%. Tái tạo tăng vọt từ 10% lên 57%.', 'Khí đốt tăng rồi giảm lại: đỉnh 48% năm 2010.', 'Năm 2005 khí đốt thành nguồn chính. Cuối kỳ tái tạo là nguồn lớn nhất.'],
     vocab: ['account for / make up (chiếm)', 'surge from 22% to 57% (tăng vọt)', 'decline dramatically (giảm mạnh)', 'a mere 5% (chỉ 5%)'],
     ser: [/coal/i, /gas/i, /renewable/i], nums: ['70', '20', '10', '62', '50', '41', '45', '48', '38', '22', '57', '5'], years: [1990, 2020],
     model: ['The line graph illustrates the share of electricity produced from three sources, namely coal, gas and renewables, between 1990 and 2020.', 'Overall, the contribution of coal declined dramatically, while renewables expanded rapidly and gas rose before falling back. By the end of the period, renewables had become the leading source of electricity, replacing coal.', 'In 1990, coal was dominant, supplying 70% of electricity, compared with 20% from gas and only 10% from renewables. Over the next 15 years, coal fell steadily to 41%, a drop of 29 percentage points, whereas gas climbed to 45% and became the main source in 2005.', 'After 2005, the pattern changed. Gas peaked at 48% in 2010 and then dropped to 38% by 2020. Renewables, which had remained between 10% and 14% until 2005, surged from 22% in 2010 to 57% in 2020, overtaking gas between 2015 and 2020, while coal declined to a mere 5%.'] },
   { id: 'lg4', ic: '🏖️', t: 'Bài 4 · Biển và trượt tuyết', s: '12 tháng, hai đường ngược mùa', img: 'img/lg4.png',
     q: 'The line graph below shows the number of visitors, in thousands, to a beach resort and a ski resort in each month of one year.',
     feat: ['Hai đường ngược mùa: biển đông nhất mùa hè (đỉnh 120 nghìn tháng 7), trượt tuyết đông nhất mùa đông (110 nghìn tháng 1).', 'Hai đường cắt nhau 2 lần: giữa tháng 3 và 4, giữa tháng 10 và 11.', 'Đáy: trượt tuyết 6 nghìn (tháng 7), biển 20 nghìn (tháng 1).'],
     vocab: ['reach a peak / bottom out at (đạt đỉnh / chạm đáy)', 'the reverse trend (xu hướng ngược lại)', 'recover (hồi phục)', 'seasonal pattern (quy luật theo mùa)'],
     ser: [/beach/i, /ski/i], nums: ['20', '22', '35', '50', '70', '95', '120', '118', '80', '45', '25', '28', '110', '105', '30', '12', '8', '6', '7', '10', '55', '100'], years: [],
     model: ['The line graph compares the number of visitors to a beach resort and a ski resort in each month of one year.', 'Overall, the two resorts showed opposite seasonal patterns: the beach resort was busiest in the summer months, whereas the ski resort attracted the most visitors in winter. The lines crossed twice, between March and April and between October and November.', 'The ski resort began the year strongly with 110,000 visitors in January, but numbers fell gradually to 70,000 in March and then sharply to 30,000 in April. They bottomed out at only 6,000 in July before recovering from October onwards, reaching 100,000 by December.', 'The beach resort followed the reverse trend. It received just 20,000 visitors in January, and numbers rose steadily to 50,000 in April and 95,000 in June. They peaked at 120,000 in July and remained high in August at 118,000, before dropping to 25,000 in November, with a slight increase to 28,000 in December.'] },
   { id: 'lg5', ic: '📉', t: 'Bài 5 · Thất nghiệp theo tuổi', s: '3 đường cùng quy luật: lên, xuống, lên lại', img: 'img/lg5.png',
     q: 'The line graph below shows the unemployment rate in three age groups in one country between 2008 and 2020.',
     feat: ['Nhóm 16–24 luôn cao nhất. Cả 3 nhóm cùng quy luật: đỉnh 2012, giảm đến 2018, tăng lại 2020.', 'Đỉnh 2012: 21%, 9%, 7%.', 'Năm 2018 nhóm 25–49 và 50+ cùng chạm 4%. Năm 2020: 16%, 7%, 5%.'],
     vocab: ['peak at 21% in 2012 (đạt đỉnh)', 'respectively (lần lượt)', 'fall steadily / drop to (giảm đều)', 'rise again / pick up (tăng trở lại)'],
     ser: [/16/, /25/, /50/], nums: ['12', '5', '4', '19', '8', '6', '21', '9', '7', '17', '14', '11', '16'], years: [2008, 2020],
     model: ['The line graph illustrates unemployment rates for three age groups between 2008 and 2020.', 'Overall, young people had the highest unemployment throughout the period, and all three groups followed a similar pattern, with a peak around 2012, a decline until 2018 and a rise in 2020.', 'In 2008, the unemployment rate stood at 12% for people aged 16 to 24, compared with 5% for those aged 25 to 49 and 4% for the oldest group. The rates then rose sharply, peaking in 2012 at 21%, 9% and 7% respectively.', 'After 2012, unemployment fell steadily in every group. The rate for 16 to 24-year-olds dropped to 11% in 2018, slightly below its 2008 level, while the figures for the other two groups both reached 4%. In 2020, however, unemployment rose again, to 16% among the youngest group, 7% among those aged 25 to 49 and 5% among those aged 50 and over.'] }
  ];
  var BY = {}; L.forEach(function(x){ BY[x.id] = x; });
  var host = document.createElement('div'); host.id = 'practiceHostLG'; host.className = 'gp';
  var anchor = document.getElementById('practiceHostB') || document.getElementById('practiceHostGP') || document.getElementById('practiceHostW');
  anchor.parentNode.insertBefore(host, anchor.nextSibling);
  var st = document.createElement('style');
  st.textContent = '.lg-item{display:flex;gap:14px;align-items:center;width:100%;text-align:left;margin:0 0 10px;padding:14px 16px;border:1.5px solid var(--line,#e2d6bd);border-radius:14px;background:var(--surface,#fff);color:var(--ink,#2b2118);font:inherit;cursor:pointer}.lg-item:hover{border-color:#7a4b22}.lg-item .ic{font-size:34px}.lg-item b{font-size:17px;display:block}.lg-item small{font-size:13px;color:var(--ink-muted,#7a6a58);display:block}.lg-badge{font-size:12px;font-weight:800;padding:3px 9px;border-radius:99px;background:rgba(47,158,91,.15);color:#2f9e5b;white-space:nowrap}.lg-img{display:block;width:100%;max-width:720px;margin:10px auto;border:1.5px solid var(--line,#e2d6bd);border-radius:12px;background:#fff}.lg-q{font-size:17px;line-height:1.55;margin:6px 0}.lg-ck{display:flex;gap:8px;align-items:flex-start;margin:5px 0;font-size:15px}.lg-ck i{font-style:normal;flex:0 0 22px}.lg-model p{margin:8px 0;line-height:1.6}.lg-wc{font-size:14px;font-weight:800;margin:6px 0}.lg-wc.ok{color:#2f9e5b}.lg-hint li{margin:4px 0}';
  document.head.appendChild(st);
  function h(tag, cls, kids, attrs){
    var e = document.createElement(tag); if(cls) e.className = cls;
    if(attrs) Object.keys(attrs).forEach(function(k){ e.setAttribute(k, attrs[k]); });
    (kids == null ? [] : Array.isArray(kids) ? kids : [kids]).forEach(function(c){ if(c == null || c === false) return; e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }
  function btn(label, cls, fn){ var b = h('button', 'gp-btn ' + (cls || ''), label, { type: 'button' }); b.addEventListener('click', fn); return b; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function words(t){ return (String(t).match(/[A-Za-z0-9][A-Za-z0-9'’%-]*/g) || []).length; }

  var uid = 'guest', S = { done: {} }, cur = null;
  function kS(){ return 'i8_lg_v1_' + uid; }
  function kD(id){ return 'i8_lg_d_' + uid + '_' + id; }
  function load(){ try{ var o = JSON.parse(localStorage.getItem(kS()) || 'null'); S = o && o.done ? o : { done: {} }; }catch(e){ S = { done: {} }; } }
  function save(){ try{ localStorage.setItem(kS(), JSON.stringify(S)); }catch(e){} }

  /* ---------- chấm ---------- */
  function check(it, text){
    var low = text.toLowerCase(), W = words(text), res = [];
    function add(ok, good, bad){ res.push({ ok: ok, m: ok ? good : bad }); }
    add(W >= MIN_W, 'Đủ ' + MIN_W + ' từ (' + W + ' từ).', 'Mới ' + W + ' từ, cần ít nhất ' + MIN_W + '.');
    add(/(show|illustrat|compar|give|provid|present|depict)/.test(low.split(/[.!?]/)[0] || ''), 'Có câu mở bài nói biểu đồ cho biết gì.', 'Câu đầu cần nói biểu đồ cho biết gì (dùng illustrates / shows / compares, viết lại đề bằng lời của em).');
    add(/\b(overall|in general|generally|in summary|to summari[sz]e|as a whole|it is clear|it can be seen)\b/.test(low), 'Có câu Overview (Overall…).', 'Chưa có Overview: thêm 1 đoạn bắt đầu bằng "Overall," nêu xu hướng chính.');
    var miss = []; it.ser.forEach(function(re, i){ if(!re.test(text)) miss.push(i); });
    add(!miss.length, 'Nhắc đủ tất cả các đường.', 'Chưa nhắc tới đủ các đường trong biểu đồ (' + miss.length + ' đường còn thiếu).');
    var hit = 0; it.nums.forEach(function(n){ if(new RegExp('(^|[^0-9.])' + n + '(000)?([^0-9]|$)').test(text.replace(/,/g, ''))) hit++; });
    add(hit >= 6, 'Dùng đủ số liệu (' + hit + ' số liệu đúng của đề).', 'Cần thêm số liệu: mới thấy ' + hit + ' số trong đề, cần ít nhất 6.');
    if(it.years.length){ var yh = it.years.filter(function(y){ return new RegExp('\\b' + y + '\\b').test(text); }).length; add(yh === it.years.length, 'Có năm đầu và năm cuối.', 'Nhớ nêu mốc thời gian đầu và cuối (' + it.years.join(', ') + ').'); }
    var verbs = {}; (low.match(/\b(rose|rise|rising|increase[ds]?|grew|grow|climb(?:ed)?|jump(?:ed)?|surge[ds]?|soar(?:ed)?|fell|fall|drop(?:ped)?|declin(?:e|ed|ing)|decrease[ds]?|plummet(?:ed)?|slump(?:ed)?|peak(?:ed)?|reach(?:ed)?|fluctuat\w+|level(?:l)?ed off|bottom(?:ed)? out|recover(?:ed)?)\b/g) || []).forEach(function(v){ verbs[v] = 1; });
    add(Object.keys(verbs).length >= 4, 'Dùng nhiều động từ xu hướng khác nhau.', 'Dùng thêm động từ xu hướng khác nhau (rose, climbed, fell, dropped, peaked…).');
    add(/\b(whereas|while|compared (?:with|to)|in contrast|by contrast|higher|lower|than|respectively|overtook|surpass\w*)\b/.test(low), 'Có so sánh giữa các đường.', 'Thêm so sánh giữa các đường (whereas, compared with, higher than…).');
    add(!/\b(i think|in my opinion|i believe|i feel)\b/.test(low), 'Không đưa ý kiến cá nhân.', 'Task 1 chỉ mô tả số liệu, bỏ ý kiến cá nhân (I think, in my opinion…).');
    var G = { list: [] }; try{ if(window.WXCHK) G = window.WXCHK._grammar(text); }catch(e){}
    var nerr = G.list.reduce(function(a, x){ return a + x.e.length; }, 0);
    return { W: W, res: res, G: G, nerr: nerr, pass: res.every(function(r){ return r.ok; }) && nerr === 0 };
  }
  function errHtml(G){
    var out = '', shown = 0;
    G.list.forEach(function(x){ if(shown >= 40) return;
      out += '<div class="gp-err"><blockquote>' + esc(x.s) + '</blockquote>';
      var fx = window.WXCHK && window.WXCHK._suggest ? window.WXCHK._suggest(x.s, x.e) : '';
      if(fx) out += '<div style="background:#eefaf1;border:2px solid #9ad3a8;border-radius:8px;padding:6px 9px;margin:4px 0 6px">✏️ Gợi ý sửa: ' + fx + '</div>';
      x.e.forEach(function(e){ shown++; out += '<div>' + esc(e.m) + '</div>'; });
      out += '</div>'; });
    return out;
  }

  /* ---------- màn hình ---------- */
  function list(){
    cur = null; host.textContent = '';
    var done = L.filter(function(x){ return S.done[x.id]; }).length;
    host.appendChild(h('div', 'gp-card', [h('h2', null, '📈 Task 1 · Line graph'), h('p', 'gp-mut', 'Biểu đồ đường mô tả sự thay đổi theo thời gian. Em đã xong ' + done + '/' + L.length + ' bài. ' + NOTE)]));
    L.forEach(function(x){
      var b = h('button', 'lg-item', [h('span', 'ic', x.ic), h('span', null, [h('b', null, x.t), h('small', null, x.s)]), S.done[x.id] ? h('span', 'lg-badge', 'Đã xong ✓') : null], { type: 'button' });
      b.lastChild && (b.lastChild.style.marginLeft = 'auto'); b.children[1].style.flex = '1';
      b.addEventListener('click', function(){ open(x.id); }); host.appendChild(b);
    });
    host.appendChild(h('div', 'gp-card', [h('h3', null, 'Khung bài 4 đoạn'), h('ol', 'lg-hint', [h('li', null, 'Mở bài: viết lại đề bằng lời của em (1 câu).'), h('li', null, 'Overview: 2 xu hướng chính, chưa cần số liệu.'), h('li', null, 'Thân bài 1 và 2: chia nhóm hợp lý, dẫn số liệu, so sánh.'), h('li', null, 'Không đưa ý kiến cá nhân, không giải thích nguyên nhân.')])]));
  }
  function open(id){
    cur = BY[id]; var it = cur; host.textContent = '';
    host.appendChild(btn('← Danh sách bài', 'sm', list));
    var card = h('div', 'gp-card');
    card.appendChild(h('h2', null, it.ic + ' ' + it.t));
    card.appendChild(h('p', 'lg-q', [h('i', null, 'You should spend about 20 minutes on this task.')]));
    card.appendChild(h('p', 'lg-q', it.q));
    card.appendChild(h('p', 'lg-q', STD));
    card.appendChild(h('p', 'lg-q', 'Write at least ' + MIN_W + ' words.'));
    card.appendChild(h('img', 'lg-img', null, { src: it.img, alt: it.q, loading: 'lazy' }));
    card.appendChild(h('p', 'gp-mut', NOTE));
    host.appendChild(card);
    var wr = h('div', 'gp-card');
    wr.appendChild(h('h3', null, '✍️ Bài của em'));
    var ta = h('textarea', null, null, { rows: 12, placeholder: 'Em viết bài Task 1 vào đây… (bài tự lưu nháp trên máy)', 'aria-label': 'Bài viết Task 1 line graph' });
    ta.style.minHeight = '260px';
    try{ ta.value = localStorage.getItem(kD(id)) || ''; }catch(e){}
    var wc = h('div', 'lg-wc'); function upd(){ var n = words(ta.value); wc.textContent = n + ' từ' + (n >= MIN_W ? ' · đủ ' + MIN_W + ' từ ✓' : ' · cần ít nhất ' + MIN_W); wc.className = 'lg-wc' + (n >= MIN_W ? ' ok' : ''); }
    ta.addEventListener('input', function(){ upd(); try{ localStorage.setItem(kD(id), ta.value); }catch(e){} });
    upd(); wr.appendChild(ta); wr.appendChild(wc);
    var out = h('div'), hint = h('div', 'gp-fb good'), model = h('div', 'gp-fb good lg-model');
    hint.hidden = true; model.hidden = true;
    hint.appendChild(h('h3', null, 'Gợi ý ý chính'));
    var ul = h('ul', 'lg-hint'); it.feat.forEach(function(f){ ul.appendChild(h('li', null, f)); }); hint.appendChild(ul);
    hint.appendChild(h('h3', null, 'Từ và cụm nên dùng')); var u2 = h('ul', 'lg-hint'); it.vocab.forEach(function(f){ u2.appendChild(h('li', null, f)); }); hint.appendChild(u2);
    model.appendChild(h('h3', null, 'Bài mẫu (' + words(it.model.join(' ')) + ' từ)')); it.model.forEach(function(p){ model.appendChild(h('p', null, p)); });
    model.appendChild(h('p', 'gp-mut', 'Bài mẫu chỉ để tham khảo. Em viết khác vẫn được, miễn đủ ý, đúng số liệu và đúng ngữ pháp.'));
    var row = h('div', 'gp-row');
    row.appendChild(btn('KIỂM TRA BÀI', 'pri', function(){
      var text = ta.value.trim(); out.textContent = '';
      if(words(text) < 20){ out.appendChild(h('p', 'gp-bad', 'Em viết thêm một chút rồi hãy kiểm tra nhé.')); return; }
      try{ window.I8_KHO && I8_KHO.cham && I8_KHO.cham('line'); }catch(e){} /* bảng số liệu của Thầy: mỗi lần chấm là một lượt */
      var R = check(it, text), fb = h('div', 'gp-fb' + (R.pass ? ' good' : ''));
      fb.appendChild(h('h3', null, R.pass ? '🎉 Đạt rồi, bài đủ ý và không lỗi ngữ pháp!' : 'Còn vài chỗ cần sửa'));
      R.res.forEach(function(r){ fb.appendChild(h('div', 'lg-ck', [h('i', null, r.ok ? '✅' : '❌'), h('span', null, r.m)])); });
      var g = h('div'); g.innerHTML = '<h3>🧩 Ngữ pháp: ' + (R.nerr ? R.nerr + ' lỗi' : '0 lỗi ✔') + '</h3>' + (R.nerr ? errHtml(R.G) : '<p class="gp-ok">Không phát hiện lỗi ngữ pháp.</p>'); fb.appendChild(g);
      out.appendChild(fb);
      if(R.pass){ S.done[id] = 1; save(); try{ window.I8_ACT && I8_ACT.done('wlg', 'Writing · Task 1 Line graph'); }catch(e){}  out.appendChild(btn('← Về danh sách bài', 'ok', list)); }
      try{ fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }catch(e){}
    }));
    var hb = btn('💡 Gợi ý', '', function(){ hint.hidden = !hint.hidden; hb.textContent = hint.hidden ? '💡 Gợi ý' : '🙈 Ẩn gợi ý'; });
    var mb = btn('👀 Xem bài mẫu', '', function(){ model.hidden = !model.hidden; mb.textContent = model.hidden ? '👀 Xem bài mẫu' : '🙈 Ẩn bài mẫu'; });
    row.appendChild(hb); row.appendChild(mb); wr.appendChild(row); wr.appendChild(out); wr.appendChild(hint); wr.appendChild(model);
    host.appendChild(wr);
    try{ host.scrollIntoView({ block: 'start', behavior: 'smooth' }); }catch(e){}
  }
  window.GP_ADDTAB('lg', '📈 Task 1 · Line graph', host, function(){ if(cur) open(cur.id); else list(); });
  function boot(a){ uid = (a && a.myId) || 'guest'; load(); if(!host.hidden){ if(cur) open(cur.id); else list(); } }
  boot({});
  if(window.CLS_AUTH && window.CLS_AUTH.then) window.CLS_AUTH.then(boot, function(){});
  window.I8_LG = { items: L, check: check };
})();
