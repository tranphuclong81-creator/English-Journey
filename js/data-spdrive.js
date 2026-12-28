
window.I8_SPDRIVE = {"1": "https://drive.google.com/drive/folders/16_-wRKuSb5EZOHF1IueiMremXIMq4n24?usp=drive_link", "2": "https://drive.google.com/drive/folders/1qtFvLYDHMztZ9hEOQBW00SGB3d8mNnq1?usp=drive_link", "3": "https://drive.google.com/drive/folders/16ID83t-FaGgNhGuo8BA9FFt0tw--7NIT?usp=sharing", "4": "https://drive.google.com/drive/folders/1qcQ-PeC7shR-pBB0tNjOpux3g2doQhSk?usp=sharing"};
/* tiêu đề tab trình duyệt dùng chung: đồng hồ phòng học + số thông báo */
(function(){
  var base = document.title, parts = { timer: '', notif: '' };
  window.I8_TITLE = function(k, v){ if(parts[k] === v) return; parts[k] = v || ''; document.title = [parts.msg, parts.timer, parts.notif].filter(Boolean).join(' ') + ((parts.timer || parts.msg) ? ' · ' : ' ') + base; document.title = document.title.trim(); };
})();
/* bài đã chữa: các phần gửi danh sách vào đây, phần thông báo đọc ra (kể cả khi đến trước) */
window.I8_FB = {};
window.I8_FBPUSH = function(kind, items){ window.I8_FB[kind] = items; try{ window.dispatchEvent(new CustomEvent('i8:fbitems', { detail: { kind: kind, items: items } })); }catch(e){} };
/* ---------- câu tiếp lửa ---------- */
(function(){
  var Q = [
    'Mỗi từ mới là một bậc thang, leo thêm một bậc là gần đỉnh hơn.',
    'Chậm cũng được, miễn là em không dừng lại.',
    'Hôm nay làm hơn hôm qua một chút là đủ rồi.',
    'Sai một câu là biết thêm một điều. Cố gắng lên!',
    'Đừng so với bạn bên cạnh, hãy so với em của tuần trước.',
    'Mệt thì nghỉ một lát rồi quay lại, đừng bỏ cả buổi.',
    'Một bài Reading khó mà làm xong là một chiến thắng.',
    'Mỗi ngày 15 phút, một tháng là 7 tiếng. Cộng dồn lại ghê lắm!',
    'Thắng được cơn lười hôm nay là thắng lớn rồi.',
    'Ôn đúng lịch thì từ nào cũng ở lại trong đầu em.',
    'Thầy tin em làm được. Giờ em thử tin chính mình nhé!',
    'Đọc thêm một đoạn, ghi thêm một từ. Đỉnh núi nào cũng bắt đầu từ bước chân đầu tiên.',
    'Không ai giỏi ngay từ đầu. Ai cũng bắt đầu bằng cố gắng.',
    '“Học hỏi là một việc phải tiếp tục suốt đời.” — Bác Hồ',
    '“Học để làm việc, làm người, làm cán bộ.” — Bác Hồ',
    '“Lấy tự học làm cốt.” — Bác Hồ',
    '“Nếu không chịu khó học thì không tiến bộ được. Không tiến bộ là thoái bộ.” — Bác Hồ',
    '“Học mãi để tiến bộ mãi.” — Bác Hồ',
    '“Tôi năm nay 71 tuổi, ngày nào cũng phải học.” — Bác Hồ',
    // câu giỡn của thầy
    'Các con cố gắng như này thì 2 năm nữa là năm 2028 rồi.',
    'Học đều mỗi ngày, thầy đảm bảo 1 năm nữa các con lớn thêm đúng 1 tuổi.',
    'Từ vựng không tự chui vào đầu đâu, kể cả khi các con gối đầu lên sổ mà ngủ.',
    'Thầy không sợ các con quên từ, thầy chỉ sợ các con quên mở web thôi.',
    'Lướt TikTok 2 tiếng thì được, ôn từ 5 phút thì than mệt. Thầy thấy hết đó nha!',
    'Band 7 không tự tới đâu, nó đang ngồi chờ ở cuối sổ từ vựng đó.',
    'Thầy đã kiểm chứng: không học thì số từ các con biết vẫn y nguyên. Toán học không nói dối.',
    'Mỗi ngày một passage, 10 năm nữa các con sẽ thành… người đã đọc rất nhiều passage.',
    'Nghe nói ai ôn từ đủ 7 ngày liền thì wifi nhà mạnh hơn. Thầy chưa thử, các con thử giùm thầy.',
    'IELTS không khó đâu, nó chỉ hơi dài thôi. Giống mấy bài giảng của thầy vậy đó.',
    'Ngủ đủ, ăn no, học từ. Thiếu cái nào thì thầy buồn cái đó.',
    'Các con mà học chăm hơn nữa là thầy phải đi học thêm để theo kịp đó!',
    'Làm sai không sao, làm sai rồi giả bộ không thấy mới là sao.',
    'Đừng để từ vựng đến hạn ôn chờ lâu quá, nó giận là nó bỏ đi luôn đó.'
  ];
  var el = document.getElementById('hypeQ'), btn = document.getElementById('hypeNext');
  var d = new Date(), i = (d.getFullYear()*372 + d.getMonth()*31 + d.getDate()) % Q.length;
  function nb(t){ return t.replace(/ — ([^—]+)$/, function(_, a){ return '\u00A0— ' + a.replace(/ /g, '\u00A0'); }); }
  el.textContent = nb(Q[i]);
  btn.addEventListener('click', function(){ i = (i + 1 + Math.floor(Math.random()*(Q.length-1))) % Q.length; el.textContent = nb(Q[i]); });
})();

/* ---------- bộ nhớ số liệu chung (để phần nào nạp sau vẫn có số liệu mới nhất) ---------- */
window.I8_STATS = {};
window.addEventListener('i8:stats', function(ev){ var d = ev.detail || {}; Object.keys(d).forEach(function(k){ window.I8_STATS[k] = d[k]; }); });

/* ---------- điểm quá trình: dùng chung cho bảng của thầy và của em ---------- */
window.I8_SCORE = function(week, attempts, essays){
  var SN = { reading: 'P1', reading2: 'P2', reading3: 'P3', w2r1: 'P1', w2r2: 'P2', w2r3: 'P3', w3r1: 'P1', w3r2: 'P2', w3r3: 'P3', w4r1: 'P1', w4r2: 'P2', w4r3: 'P3' };
  var best = {};
  (attempts || []).forEach(function(a){
    if((+a.week || 1) !== week || typeof a.score !== 'number' || typeof a.total !== 'number') return;
    var b = best[a.section]; if(!b || a.score > b.score) best[a.section] = { score: a.score, total: a.total, score2: typeof a.score2 === 'number' ? a.score2 : null };
  });
  var ks = Object.keys(SN).filter(function(k){ return best[k]; });
  var rs = 0, rt = 0; ks.forEach(function(k){ rs += best[k].score; rt += best[k].total; });
  var reading = ks.length ? { main: rs + '/' + rt, sub: ks.map(function(k){ return SN[k] + ' ' + best[k].score + '/' + best[k].total; }).join(' · ') } : null;
  var wr = {};
  (essays || []).forEach(function(e){
    if((+e.week || 1) !== week) return;
    var k = e.self ? 'Google Docs' : 'Task ' + (+e.task || 2);
    if(!wr[k]) wr[k] = (e.band || e.comment || e.link) ? (e.band ? e.band : 'đã chữa') : 'đã viết';
  });
  var wk = Object.keys(wr).sort();
  var writing = wk.length ? { main: wk.map(function(k){ return wr[k]; }).filter(function(v, i, L){ return L.indexOf(v) === i; }).join(' · '), sub: wk.join(' · ') } : null;
  var LW = { 1: ['listening', 'dictation', 'dictation3', 'dictation4', 'Cam 20 T1', 'dictation2'], 2: ['w2listening', 'w2dict1', 'w2dict3', 'w2dict4', 'Cam 20 T2', 'w2dict2'], 3: ['w3listening', 'w3dict1', 'w3dict3', 'w3dict4', 'Cam 21 T3', 'w3dict2'], 4: ['w4listening', 'w4dict1', 'w4dict3', 'w4dict4', 'Cam 17 T2', 'w4dict2'] }[week] || [];
  var lis = best[LW[0]], dk = [[LW[1], 'P1'], [LW[5], 'P2'], [LW[2], 'P3'], [LW[3], 'P4']].filter(function(x){ return x[0] && best[x[0]]; });
  var listening = (lis || dk.length) ? { main: lis ? lis.score + '/' + lis.total + (typeof lis.score2 === 'number' && lis.score2 > lis.score ? ' → ' + lis.score2 : '') : '—', sub: [lis ? LW[4] + (typeof lis.score2 === 'number' && lis.score2 > lis.score ? ' · tự sửa lên ' + lis.score2 : '') : ''].concat(dk.map(function(x){ return 'Chép CT ' + x[1] + ' ' + best[x[0]].score + '/' + best[x[0]].total; })).filter(Boolean).join(' · ') } : null;
  return { reading: reading, listening: listening, writing: writing };
};

/* ---------- đăng nhập dùng chung: tra một lần cho mọi phần của trang ---------- */
window.CLS_AUTH = (function(){
  var none = { db: null, user: null, myId: null, isOwner: false, isEditor: false, canWrite: false };
  if(!window.claude || typeof window.claude.use !== 'function') return Promise.resolve(none);
  return Promise.all([
    window.claude.use('db').catch(function(){ return null; }),
    window.claude.use('user').catch(function(){ return null; })
  ]).then(function(r){
    var a = { db: r[0], user: r[1], myId: null, isOwner: false, isEditor: false, canWrite: true }, p = [];
    if(a.user){
      p.push(Promise.resolve(a.user.id()).then(function(v){ a.myId = v || null; }, function(){}));
      p.push(Promise.resolve(a.user.isOwner()).then(function(v){ a.isReal = !!v; a.isOwner = !!v && !(window.I8_XEMTHU && window.I8_XEMTHU.hs); /* bản xem thử: thầy xem như học sinh */ }, function(){}));
      // Chấm Speaking: chỉ chủ + đúng 1 Editor (khoá theo email), người khác kể cả Editor khác không thấy
      p.push(Promise.resolve(a.user.canEdit ? a.user.canEdit() : false).then(function(v){
        if(!v) return;
        return Promise.resolve(a.user.id()).then(function(id){ return a.user.profiles([id]).then(function(ps){
          var e = ps && ps[id] && ps[id].email; a.isEditor = String(e || '').toLowerCase() === 'tgciysoul@gmail.com';
        }); });
      }).catch(function(){}));
      p.push(Promise.resolve(a.user.can('data.write')).then(function(v){ if(v === false) a.canWrite = false; }, function(){}));
    }
    return Promise.all(p).then(function(){
      if(a.db && a.myId && a.canWrite){
        // mỗi em có một tờ đăng ký nhỏ để thầy thấy em đã vào trang
        try{
          var ref = a.db.collection('books').doc(a.myId);
          return Promise.resolve(ref.get()).then(function(s){
            var ex = typeof s.exists === 'function' ? s.exists() : s.exists;
            if(!ex) return ref.set({ joined: new Date().toISOString() });
          }).catch(function(){}).then(function(){ return a; });
        }catch(e){}
      }
      return a;
    });
  }).catch(function(){ return none; });
})();

/* ---------- 4 khung kỹ năng: nhớ khung nào em đang mở ---------- */
document.querySelectorAll('details.skill[data-skill]').forEach(function(d){
  var K = 'i8-skill-' + d.dataset.skill;
  try{ if(localStorage.getItem(K) === '1') d.open = true; }catch(e){}
  d.addEventListener('toggle', function(){ try{ localStorage.setItem(K, d.open ? '1' : '0'); }catch(e){} });
});

/* ---------- chuyển trang, đáp án, chấm, phát âm ---------- */
(function(){
  var START = new Date(2026,10,16);   // Thứ Hai 16/11/2026 — bắt đầu Tuần 1
  var TOTAL_WEEKS = 12;
  var READY = [1, 2, 3, 4, 5, 6];                    // các tuần đã có bài
  var FOCUS = {};
  function fmt(d){ return String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0'); }
  /* Tuần 5 kéo dài hai tuần (14/12 đến 27/12/2026), nên Tuần 6 bắt đầu từ 28/12. CLS_DAY0(n): Tuần n bắt đầu sau Tuần 1 bao nhiêu ngày */
  function lop(k){ return k >= 6 ? k - 1 : k; }
  window.CLS_DAY0 = function(n){ return (n >= 6 ? n : n - 1) * 7; };
  function weekRange(n){
    var s = new Date(START.getFullYear(), START.getMonth(), START.getDate() + window.CLS_DAY0(n));
    var e = new Date(s.getFullYear(), s.getMonth(), s.getDate() + 6);
    return fmt(s)+' – '+fmt(e)+'/'+e.getFullYear();
  }
  function currentWeekNum(){
    var n = lop(Math.floor(Math.floor((Date.now() - START.getTime())/86400000)/7)+1);
    return Math.max(1, Math.min(TOTAL_WEEKS, n));
  }
  window.CLS_WEEK_OF = function(t){ var d = new Date(t); if(isNaN(d)) return currentWeekNum(); var n = lop(Math.floor(Math.floor((d.getTime() - START.getTime())/86400000)/7)+1); return Math.max(1, Math.min(TOTAL_WEEKS, n)); };
  var CUR = window.CLS_CUR_WEEK = currentWeekNum();
  document.querySelectorAll('#wordbox .wc-box').forEach(function(b){ b.dataset.week = String(CUR); });
  var trail = document.getElementById('trail');
  for(var i=1;i<=TOTAL_WEEKS;i++){
    if(i>1){ var c = document.createElement('div'); c.className = 'connector' + (i-1 < CUR ? ' done' : ''); trail.appendChild(c); }
    (function(n){
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'station' + (n===CUR ? ' current' : n<CUR ? ' done' : ' empty');
      btn.innerHTML = '<span class="dot num">'+n+'</span><span class="wk-label">Tuần '+n+'</span>';
      if(n===CUR){ btn.insertAdjacentHTML('afterbegin', '<svg class="bell-mark" viewBox="0 0 110 86" aria-hidden="true"><use href="#climb"/></svg>'); btn.setAttribute('aria-label','Tuần '+n+', tuần hiện tại'); }
      btn.addEventListener('click', function(){ location.hash = 'week-'+n; });
      btn.dataset.week = n;
      trail.appendChild(btn);
    })(i);
  }
  var emptyTpl = document.getElementById('tpl-empty');
  var weekEls = {1: document.getElementById('week1'), 2: document.getElementById('week2'), 3: document.getElementById('week3'), 4: document.getElementById('week4'), 5: document.getElementById('week5'), 6: document.getElementById('week6')};
  var contentEl = document.getElementById('content');
  var views = { road: document.getElementById('viewRoad'), words: document.getElementById('viewWords'), ach: document.getElementById('viewAch'), docs: document.getElementById('viewDocs'), practice: document.getElementById('viewPractice'), grammar: document.getElementById('viewGrammar'), room: document.getElementById('viewRoom'), 'class': document.getElementById('viewClass'), speak: document.getElementById('viewSpk') || document.createElement('div'), fd: document.getElementById('viewFd') || document.createElement('div'), gt: document.getElementById('viewGt') || document.createElement('div'), g9: document.getElementById('viewG9') || document.createElement('div') };
  var tabs = { road: document.getElementById('tabRoad'), words: document.getElementById('tabWords'), ach: document.getElementById('tabAch'), docs: document.getElementById('tabDocs'), practice: document.getElementById('tabPractice'), grammar: document.getElementById('tabGrammar'), room: document.getElementById('tabRoom'), 'class': document.getElementById('tabClass'), speak: document.getElementById('tabSpk') || document.createElement('a'), fd: document.createElement('a') , gt: document.createElement('a'), g9: document.createElement('a')};

  var MARK = document.querySelector('.station.current .bell-mark');
  function showWeek(n){
    tabs.road.setAttribute('href', '#week-'+n);
    document.querySelectorAll('.station').forEach(function(s){ s.classList.toggle('selected', +s.dataset.week===n); s.classList.toggle('current', +s.dataset.week===n); });
    var st = document.querySelector('.station[data-week="'+n+'"]');
    if(st && MARK && MARK.parentNode !== st) st.insertBefore(MARK, st.firstChild);
    try{ localStorage.setItem('i8-week', String(n)); }catch(e){}
    document.getElementById('weekTitle').textContent = 'Tuần '+n;
    document.getElementById('weekRange').textContent = '';
    Object.keys(weekEls).forEach(function(k){ weekEls[k].hidden = true; });
    contentEl.textContent = '';
    if(weekEls[n]){
      document.getElementById('weekFocus').innerHTML = FOCUS[n] || '';
      weekEls[n].hidden = false;
      contentEl.appendChild(weekEls[n]);
    } else {
      document.getElementById('weekFocus').textContent = 'Sắp có';
      contentEl.appendChild(emptyTpl.content.cloneNode(true));
    }
  }
  function route(){
    var h = (location.hash || '').replace(/^#/, '');
    var v = /^g9(\/|$)/.test(h) ? 'g9' : /^gt(\/|$)/.test(h) ? 'gt' : /^fd(\/|$)/.test(h) ? 'fd' : (h === 'words') ? 'words' : (h === 'achievements' && !tabs.ach.hidden) ? 'ach' : (h === 'docs') ? 'docs' : (h === 'practice') ? 'practice' : /^grammar(\/|$)/.test(h) ? 'grammar' : (h === 'room') ? 'room' : (h === 'class' && !tabs['class'].hidden) ? 'class' : (h === 'speakcheck' && !tabs.speak.hidden) ? 'speak' : 'road';
    Object.keys(views).forEach(function(k){
      views[k].hidden = (k !== v);
      if(k === v) tabs[k].setAttribute('aria-current', 'page'); else tabs[k].removeAttribute('aria-current');
    });
    if(v === 'road'){
      var m = /^week-(\d+)$/.exec(h);
      var saved = 0; try{ saved = +localStorage.getItem('i8-week') || 0; }catch(e){}
      var n = m ? +m[1] : (saved >= 1 && saved <= TOTAL_WEEKS) ? saved : (READY.indexOf(CUR) >= 0 ? CUR : READY[READY.length-1]);
      showWeek(Math.max(1, Math.min(TOTAL_WEEKS, n)));
    }
  }
  window.addEventListener('hashchange', route);
  route();
  window.CLS_AUTH.then(function(a){ if(a.isOwner || a.isEditor){ tabs.speak.hidden = false; route(); } });
  window.CLS_AUTH.then(function(a){ if(a.isOwner){ tabs['class'].hidden = false; tabs.ach.hidden = true; if(location.hash === '#achievements') location.hash = '#class'; route(); } });

  // reveal answers
  document.querySelectorAll('.reveal-btn').forEach(function(b){
    b.addEventListener('click', function(){
      var box = document.getElementById('ans-'+b.dataset.reveal);
      if(box){ box.hidden = !box.hidden; b.textContent = box.hidden ? 'Xem đáp án' : 'Ẩn đáp án'; }
    });
  });

  // pronunciation (browser text-to-speech), delegated so new notebook cards work too
  var synth = window.speechSynthesis, enVoice = null;
  var ttsOK = !!(synth && typeof SpeechSynthesisUtterance !== 'undefined');
  function pickVoice(){
    if(!synth) return;
    var vs = synth.getVoices() || [];
    enVoice = vs.find(function(v){ return /^en[-_]US/i.test(v.lang); }) ||
              vs.find(function(v){ return /^en[-_]GB/i.test(v.lang); }) ||
              vs.find(function(v){ return /^en/i.test(v.lang); }) || null;
  }
  if(ttsOK){ pickVoice(); try{ synth.onvoiceschanged = pickVoice; }catch(e){} }
  else {
    document.documentElement.classList.add('no-tts');
    var st = document.createElement('style'); st.textContent = '.say{display:none!important}'; document.head.appendChild(st);
  }
  document.addEventListener('click', function(ev){
    var b = ev.target.closest && ev.target.closest('.say');
    if(!b || !ttsOK) return;
    try{
      synth.cancel();
      var u = new SpeechSynthesisUtterance(b.dataset.say);
      u.lang = enVoice ? enVoice.lang : 'en-US';
      if(enVoice) u.voice = enVoice;
      u.rate = 0.85;
      document.querySelectorAll('.say.playing').forEach(function(x){ x.classList.remove('playing'); });
      b.classList.add('playing');
      u.onend = u.onerror = function(){ b.classList.remove('playing'); };
      synth.speak(u);
    }catch(e){ b.classList.remove('playing'); }
  });

  // self-check
  function norm(t){
    return (t||'').toLowerCase().trim().replace(/^(the|a|an)\s+/,'')
      .replace(/\.$/,'').replace(/[^a-z0-9.]/g,'');
  }
  document.querySelectorAll('.pick2').forEach(function(g){
    var max = g.dataset.ans.split(',').length;
    g.addEventListener('change', function(){
      var boxes = g.querySelectorAll('input[type=checkbox]');
      var n = g.querySelectorAll('input:checked').length;
      boxes.forEach(function(b){ b.disabled = !b.checked && n >= max; });
    });
  });
  document.querySelectorAll('.check-btn').forEach(function(b){
    b.addEventListener('click', function(){
      var scope = document.getElementById(b.dataset.check);
      if(!scope) return;
      var inputs = scope.querySelectorAll('input[data-ans]');
      var groups = scope.querySelectorAll('.mcq[data-ans]');
      var picks = scope.querySelectorAll('.pick2[data-ans]');
      var right = 0, pickTotal = 0;
      picks.forEach(function(g){
        var want = g.dataset.ans.split(',');
        var got = Array.prototype.map.call(g.querySelectorAll('input:checked'), function(x){ return x.value; });
        var hit = want.filter(function(w){ return got.indexOf(w) >= 0; }).length;
        right += hit; pickTotal += want.length;
        g.classList.toggle('ok', hit === want.length && got.length === want.length);
        g.classList.toggle('bad', !(hit === want.length && got.length === want.length));
      });
      inputs.forEach(function(inp){
        var ok = inp.dataset.ans.split('|').some(function(a){ return norm(a) === norm(inp.value); });
        inp.classList.toggle('ok', ok); inp.classList.toggle('bad', !ok);
        if(ok) right++;
      });
      groups.forEach(function(g){
        var sel = g.querySelector('input:checked');
        var ok = !!sel && sel.value === g.dataset.ans;
        g.classList.toggle('ok', ok); g.classList.toggle('bad', !ok);
        if(ok) right++;
      });
      var totalQ = inputs.length + groups.length + pickTotal;
      var res = document.getElementById('res-'+b.dataset.check);
      if(res){
        res.hidden = false;
        res.textContent = 'Em đúng ' + right + '/' + totalQ + ' câu. ' +
          (right === totalQ ? 'Điểm tuyệt đối, làm tốt lắm! Thầy tự hào về em lắm!' :
           right >= totalQ*0.7 ? 'Làm tốt lắm! Còn vài câu đỏ, em xem lại đoạn có đáp án là chuẩn.' :
           'Không sao đâu, mỗi câu sai là một chỗ để học. Em đọc lại đoạn có đáp án rồi làm lại nha!');
      }
    });
  });
})();
