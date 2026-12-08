/* ---------- Biển báo XP: cho học sinh biết làm phần nào thì được bao nhiêu XP ----------
   Đọc tiến độ thật từ window.I8_SYSQ() (daily-tasks.js). Chưa đăng nhập thì chỉ hiện mức XP. */
(function(){
  var ST = { rl: ['📖', 'Một vòng Reading + một vòng Listening', 30, 2], pr: ['🎯', 'Một vòng Luyện tập đúng từ 70%', 15, 1], pr3: ['🔥', 'Ba vòng Luyện tập trong ngày', 25, 3],
    vx: ['📚', 'Bài tập từ vựng: Phần 1 đúng từ 14/20', 25, 1], vt: ['🔤', 'Bài tập từ vựng: dịch đạt 5 câu', 20, 5],
    gp10: ['🧩', 'Grammar Practice: 10 câu đúng', 25, 10], gp25: ['💪', 'Grammar Practice: 25 câu đúng', 40, 25],
    wl: ['🛠️', 'Làm xong 1 bài Writing tương tác', 20, 1], ws1: ['📝', 'Viết ≥100 từ rồi bấm Tự chấm', 25, 1], ws3: ['✍️', 'Viết & tự chấm 3 bài khác nhau', 50, 3] };
  function el(t, c, x){ var e = document.createElement(t); if(c) e.className = c; if(x != null) e.textContent = x; return e; }
  var css = document.createElement('style');
  css.textContent = '.xph{border:2px solid rgba(217,164,65,.75);background:rgba(242,183,5,.11);border-radius:14px;padding:10px 12px;margin:10px 0;font-size:14.5px;line-height:1.45}.xph-h{font-weight:900;font-size:15.5px}.xph-s{opacity:.8;font-size:13.5px;margin:2px 0 6px}'
    + '.xph-r{display:flex;align-items:center;gap:8px;padding:4px 0;border-top:1px dashed rgba(217,164,65,.5)}.xph-r:first-of-type{border-top:0}.xph-r .t{flex:1}.xph-r b{white-space:nowrap;color:#b45309}.xph-r small{white-space:nowrap;opacity:.8}.xph-r.done b,.xph-r.done .t{opacity:.55}.xph-r.done small{color:#1f8a43;font-weight:800;opacity:1}'
    + '.xph-n{margin-top:6px;font-size:13.5px;opacity:.9}';
  document.head.appendChild(css);
  var list = [];
  function live(){ var m = {}; try{ if(window.I8_SYSQ) window.I8_SYSQ().forEach(function(q){ m[q.id] = q; }); }catch(e){} return m; }
  function paint(o){
    var m = live(), b = o.box; b.textContent = ''; var ids = typeof o.ids === 'function' ? o.ids() : o.ids;
    b.appendChild(el('div', 'xph-h', '🎁 ' + o.title)); b.appendChild(el('div', 'xph-s', 'XP dùng để mở khoá và mua trang phục (skin) trong Phòng học. Mỗi nhiệm vụ được nhận một lần mỗi ngày, máy tự cộng khi em làm xong.'));
    ids.forEach(function(id){ var s = ST[id], q = m[id]; if(!s) return; var done = q && q.done, row = el('div', 'xph-r' + (done ? ' done' : ''));
      row.appendChild(el('span', null, s[0])); row.appendChild(el('span', 't', (q ? q.t : s[1]) + (q && q.d ? '' : '')));
      row.appendChild(el('b', null, '+' + (q ? q.xp : s[2]) + ' XP')); row.appendChild(el('small', null, done ? '✓ Đã nhận' : (q ? q.cur + '/' + q.max : '0/' + s[3]))); b.appendChild(row); });
    if(o.note) b.appendChild(el('div', 'xph-n', o.note));
  }
  function add(o){ o.box = el('div', 'xph'); list.push(o); paint(o); return o.box; }
  function all(){ list.forEach(paint); }
  ['i8:quests', 'i8:sysact', 'i8:xp'].forEach(function(ev){ window.addEventListener(ev, function(){ setTimeout(all, 350); }); });
  setTimeout(all, 2500);

  /* bài tập từ vựng */
  document.querySelectorAll('section.vx').forEach(function(sec){
    var h = sec.querySelector('.sec-h'); if(!h) return;
    var b = add({ ids: ['vx', 'vt'], title: 'Làm bài tập này để nhận XP' });
    h.parentNode.insertBefore(b, h.nextSibling);
  });

  /* Practice: biển báo đổi theo kỹ năng đang mở */
  var skill = document.querySelector('.pr-skill'), hR = document.getElementById('practiceHost'), hL = document.getElementById('practiceHostL'), hW = document.getElementById('practiceHostW'), hGP = document.getElementById('practiceHostGP');
  if(skill){
    function mode(){ var hLG = document.getElementById('practiceHostLG'); if(hLG && !hLG.hidden) return 'w'; var hB = document.getElementById('practiceHostB'); if(hB && !hB.hidden) return 'b'; if(hGP && !hGP.hidden) return 'gp'; if(hW && !hW.hidden) return 'w'; if(hL && !hL.hidden) return 'l'; return 'r'; }
    var M = { r: { ids: ['rl', 'pr', 'pr3'], title: 'Làm Reading để nhận XP' }, l: { ids: ['rl', 'pr', 'pr3'], title: 'Làm Listening để nhận XP' },
      w: { ids: ['wl', 'ws1', 'ws3'], title: 'Làm Writing để nhận XP' },
      b: { ids: ['ws1', 'ws3'], title: 'Viết body đạt để nhận XP', note: 'Mỗi đoạn body đạt (đủ ý, không lỗi ngữ pháp) được +8 XP, mỗi đề một lần mỗi ngày.' },
      gp: { ids: ['gr', 'gp10', 'gp25'], title: 'Làm Grammar Practice để nhận XP', note: 'Ngoài ra, mỗi câu đúng ngay lần đầu được +3 XP, câu sai nhưng sửa lại đúng được +1 XP (tối đa 20 câu có XP mỗi ngày).' } };
    var cur = 'r', o = { ids: M.r.ids, title: M.r.title, note: M.r.note }; var box = add(o);
    skill.parentNode.insertBefore(box, skill.nextSibling);
    function sync(){ var m = mode(); if(m === cur) return; cur = m; o.ids = M[m].ids; o.title = M[m].title; o.note = M[m].note; paint(o); }
    [hR, hL, hW, hGP].forEach(function(h){ if(h) try{ new MutationObserver(sync).observe(h, { attributes: true, attributeFilter: ['hidden'] }); }catch(e){} });
    document.addEventListener('click', function(){ setTimeout(sync, 80); });
    setTimeout(function(){ hGP = document.getElementById('practiceHostGP'); if(hGP) try{ new MutationObserver(sync).observe(hGP, { attributes: true, attributeFilter: ['hidden'] }); }catch(e){} sync(); }, 1500);
  }
})();
