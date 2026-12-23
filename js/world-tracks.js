/* ---------- Bài của khu Communication và Lớp 9 trong thế giới 3D ----------
   Ba khu chung sảnh và chung các phòng vui chơi. IELTS lấy bài ngay trong js/world-boot.js; hai khu còn lại trả lời cùng bộ câu hỏi ở đây:
   có mấy tuần, đang ở tuần nào, tuần đó có phần gì, đã làm tới đâu, mở phần đó ra sao, và góc luyện riêng của khu có những gì.
   Số liệu lấy thẳng từ js/communication-zone.js (I8_GTZ) và js/grade9-zone.js (I8_G9Z), không lưu thêm gì. */
window.I8_TRACKS = (function(){
  function kho(k){ var q = window.I8_KHO; if(!q || !q.games) return null; var n = q.games.filter(function(e){ return e.id[0] === k; }).length; return n ? { d: Math.min(n, q.gcount(k)), n: n } : null; }
  function prog(L){ var a = L.filter(function(q){ return q.p; }); return a.length ? { d: a.filter(function(q){ return q.ok; }).length, n: a.length } : null; }
  function first(o){ var n = o.max(); for(var i = 1; i <= n; i++){ var p = prog(o.skills(i)); if(!p || p.d < p.n) return i; } return Math.max(1, n); }
  function make(o){ o.prog = function(n){ return prog(o.skills(n)); }; o.week = function(){ return first(o); }; return o; }
  var gt = make({
    id: 'gt', name: 'Communication', room: 12, corner: 'Phố nói chuyện',
    max: function(){ var Z = window.I8_GTZ; return Z ? Z.weeks.length : 0; },
    skills: function(n){
      var Z = window.I8_GTZ, t = Z && Z.topic(n); if(!t) return []; var L = [], S = Z.state(n);
      if(S.voc) L.push({ k: 'vocab', n: 'Vocabulary', s: t, p: { d: S.voc[0], n: S.voc[1] }, ok: S.voc[0] >= S.voc[1], el: 'v' });
      L.push({ k: 'listening', n: 'Listening', s: t, p: { d: S.ls[0], n: S.ls[1] || 1 }, ok: S.ls[1] > 0 && S.ls[0] / S.ls[1] >= .8, el: 'l', sc: S.ls[1] ? S.ls : null });
      L.push({ k: 'speaking', n: 'Speaking', s: t, p: { d: S.sp ? 1 : 0, n: 1 }, ok: !!S.sp, el: 's' }); return L;
    },
    open: function(n, k){ if(window.I8_GTZ) I8_GTZ.open(n, k); }, home: 'gt', mine: 'gt/class'
  });
  /* tên ngắn để viết vừa tấm thẻ trước mỗi bục */
  var SHORT = { 'wh-to': ['Wh + to V', 'writing'], 'in-on-at': ['In, On, At', 'writing'], ed: ['Đuôi -ed', 'speaking'], stress: ['Dấu nhấn', 'speaking'], cond1: ['Điều kiện 1', 'writing'] };
  var g9 = make({
    id: 'g9', name: 'Lớp 9', room: 13, corner: 'Góc Lớp 9',
    max: function(){ var Z = window.I8_G9Z; return Z ? Z.weeks.length : 0; },
    skills: function(n){
      var Z = window.I8_G9Z; if(!Z) return [];
      return Z.topics(n).map(function(t){ var s = SHORT[t.id] || [t.t.replace(/\s*\(.*$/, ''), 'writing']; return { k: s[1], n: s[0], s: t.vi, p: { d: t.done, n: t.n }, ok: t.ok, el: t.id, sc: t.best }; });
    },
    open: function(n, id){ location.hash = '#g9/week-' + n + '/' + id; }, home: 'g9', mine: 'g9/class'
  });
  return { gt: gt, g9: g9, kho: kho };
})();
