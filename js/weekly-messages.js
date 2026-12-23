
/* ---------- Tin nhắn nhận xét cuối tuần cho từng em (mẫu A–F của thầy) ---------- */
(function(){
  var GOAL = 6 * 3600;
  function hm(sec){
    var m = Math.round((sec || 0) / 60), h = Math.floor(m / 60), r = m % 60;
    if(!h) return r + ' phút';
    return h + ' giờ' + (r ? ' ' + r + ' phút' : '');
  }
  // info: { name, secs, tasks, done, vocab (có bài từ vựng tuần này?), vocabDone }
  function compose(info){
    var secs = +info.secs || 0, hasT = info.tasks > 0, allT = hasT && info.done >= info.tasks;
    var hasV = !!info.vocab, allV = hasV && !!info.vocabDone;
    var enough = secs >= GOAL, T = hm(secs);
    var first = String(info.name || '').trim().split(/\s+/).pop();
    var out = [];
    if(first && !/^(Học|Thầy|Em)$/.test(first) && !/chưa ghi tên/.test(info.name || '')) out.push('Chào ' + first + ',');

    // phần nhận xét bài tập / từ vựng
    var mid = '';                      // 'D' | 'C' | 'E' | ''
    if(allT && hasV && allV) mid = 'D'; else if(allT) mid = 'C'; else if(hasT) mid = 'E';
    var needF = hasV && !allV && mid !== 'D';
    var praiseMid = mid === 'C' || mid === 'D';

    // A / B: thời gian học (luôn có)
    if(secs < 60 && !enough){
      out.push('Tuần này hệ thống chưa ghi nhận thời gian học của con. Thầy rất mong con sắp xếp lại lịch học để hoàn thành mục tiêu tối thiểu 6 giờ/tuần nhé.');
    } else if(!enough){
      out.push('Thầy biết tuần vừa qua con đã rất cố gắng. Tuần này, con đã dành ' + T + ' để học tập. Thầy rất trân trọng những nỗ lực đó.');
      out.push('Tuy nhiên, thời gian học của con vẫn chưa đạt mục tiêu tối thiểu 6 giờ/tuần. Với khối lượng kiến thức hiện tại, con cần dành thêm thời gian để hoàn thành tốt các bài học nhé.');
      if(mid !== 'E' && mid !== 'D' && !needF) out.push('Tuần sau con hãy cố gắng sắp xếp thời gian hợp lý hơn. Thầy tin con sẽ làm được!');
    } else {
      out.push('Wow! Tuần vừa qua con đã dành tận ' + T + ' cho việc học.');
      if(praiseMid) out.push('Việc duy trì thời gian học tập đều đặn là một trong những yếu tố quan trọng giúp con tiến bộ.');
      else {
        out.push('Thầy thực sự rất tự hào về tinh thần học tập và sự chăm chỉ của con. Việc duy trì thời gian học tập đều đặn là một trong những yếu tố quan trọng giúp con tiến bộ.');
        if(mid !== 'E' && !needF) out.push('Thầy mong con sẽ tiếp tục giữ vững phong độ này trong những tuần tiếp theo nhé. Keep up the great work!');
      }
    }
    var lowT = !enough; // đã có câu "Thầy rất trân trọng / chưa đạt" ở trên
    if(mid === 'D'){
      out.push('Another amazing week!\nCon đã hoàn thành toàn bộ bài tập và từ vựng được giao. Thầy thực sự rất tự hào về con.\nĐiều đáng quý không chỉ là kết quả mà còn là sự kiên trì và tính kỷ luật mà con đã thể hiện. Hãy tiếp tục phát huy nhé. Thầy tin con sẽ còn tiến bộ hơn nữa!');
    } else if(mid === 'C'){
      out.push((lowT ? 'Bên cạnh đó, con' : 'Đặc biệt, con') + ' đã hoàn thành toàn bộ bài tập được giao trong tuần này. Thầy thực sự rất tự hào về tinh thần trách nhiệm và sự chủ động của con.' + (needF ? '' : '\nHãy tiếp tục duy trì phong độ tuyệt vời này nhé!'));
    } else if(mid === 'E'){
      out.push((lowT ? 'Ngoài ra, con vẫn còn một số bài tập chưa hoàn thành.' : 'Mặc dù vẫn còn một số bài tập chưa hoàn thành, thầy vẫn ghi nhận những nỗ lực của con trong tuần vừa qua.') + '\nCon hãy kiểm tra lại danh sách bài tập còn thiếu và cố gắng sắp xếp thời gian hoàn thành sớm nhé. Thầy tin con có thể làm tốt hơn nữa!');
    }
    if(needF) out.push('Con vẫn còn một số từ vựng chưa học. Hãy dành một chút thời gian mỗi ngày để ôn tập và hoàn thành chúng nhé. Việc tích lũy từ vựng đều đặn sẽ giúp con tiến bộ rất nhiều.');
    return out.join('\n\n');
  }
  /* ---- danh sách bài của từng tuần + nhảy tới bài (dùng cho học sinh) ---- */
  var READ = { 1: [['reading','P1'],['reading2','P2'],['reading3','P3']], 2: [['w2r1','P1'],['w2r2','P2'],['w2r3','P3']], 3: [['w3r1','P1'],['w3r2','P2'],['w3r3','P3']], 4: [['w4r1','P1'],['w4r2','P2'],['w4r3','P3']] };
  var EXTRA = { 1: { listening: ['listening', 'dictation', 'dictation3', 'dictation4', 'dictation2'], essays: [1, 2] }, 2: { listening: ['w2listening', 'w2dict1', 'w2dict3', 'w2dict4', 'w2dict2'], essays: [1, 2] }, 3: { listening: ['w3listening', 'w3dict1', 'w3dict3', 'w3dict4', 'w3dict2'], essays: [1, 2] }, 4: { listening: ['w4listening', 'w4dict1', 'w4dict3', 'w4dict4', 'w4dict2'] } };
  function tasks(w){
    var out = [], RD = READ[w] || [], EX = EXTRA[w] || {};
    RD.forEach(function(p){ out.push({ w: w, kind: 'read', key: p[0], label: 'Reading ' + p[1] }); });
    if(EX.listening){
      out.push({ w: w, kind: 'read', key: EX.listening[0], label: 'Listening' });
      [[EX.listening[1],'P1'],[EX.listening[4],'P2'],[EX.listening[2],'P3'],[EX.listening[3],'P4']].forEach(function(p){ if(p[0]) out.push({ w: w, kind: 'read', key: p[0], label: 'Chép chính tả ' + p[1] }); });
    }
    RD.forEach(function(p){ out.push({ w: w, kind: 'trans', key: p[0], label: 'Dịch ' + p[1] }); });
    (EX.essays || []).forEach(function(t){ out.push({ w: w, kind: 'essay', key: t, label: 'Writing Task ' + t }); });
    return out;
  }
  function go(t){
    var h = t.kind === 'words' ? '#words' : '#week-' + t.w;
    if(location.hash !== h) location.hash = h;
    if(t.kind === 'words') return;
    var sel = t.kind === 'read' ? '.submit-box[data-week="' + t.w + '"][data-section="' + t.key + '"]'
            : t.kind === 'trans' ? '.tr-box[data-section="' + t.key + '"]'
            : t.kind === 'essay' ? '#essayW' + t.w + 'T' + t.key
            : 'section.vx[data-week="' + t.w + '"]';
    var n = 0;
    (function look(){
      var e = document.querySelector(sel);
      var c = document.getElementById('content'); if((!e || !(e.offsetParent || (c && c.contains(e)))) && ++n < 25){ setTimeout(look, 120); return; }
      if(!e) return;
      var p = e; while(p){ if(p.tagName === 'DETAILS') p.open = true; p = p.parentElement; }
      var f = (t.kind === 'read' || t.kind === 'essay') ? (e.closest('section') || e) : e;
      setTimeout(function(){ try{ f.scrollIntoView({ behavior: 'smooth', block: 'start' }); }catch(x){} f.classList.remove('fb-flash'); void f.offsetWidth; f.classList.add('fb-flash'); }, 80);
    })();
  }
  window.I8_WEEKMSG = { compose: compose, hm: hm, GOAL: GOAL, tasks: tasks, go: go };
})();
