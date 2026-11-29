
/* ---------- Lời Bác Hồ dạy về học tập, rải khắp trang ---------- */
(function(){
  var Q = {
    life:  ['Học hỏi là một việc phải tiếp tục suốt đời.', 'Nói chuyện tại Trường Đại học Nhân dân Việt Nam, 1956'],
    why:   ['Học để làm việc, làm người, làm cán bộ.', ''],
    self:  ['Lấy tự học làm cốt.', 'Sửa đổi lối làm việc, 1947'],
    step:  ['Nếu không chịu khó học thì không tiến bộ được. Không tiến bộ là thoái bộ.', ''],
    more:  ['Học mãi để tiến bộ mãi.', ''],
    daily: ['Tôi năm nay 71 tuổi, ngày nào cũng phải học.', '1961']
  };
  function make(k, note){
    var q = Q[k], d = document.createElement('div'); d.className = 'bq';
    var t = document.createElement('div');
    var qq = document.createElement('q'); qq.textContent = q[0]; t.appendChild(qq);
    var c = document.createElement('cite'); c.textContent = ' — Bác Hồ' + (q[1] ? ' (' + q[1] + ')' : ''); t.appendChild(c);
    if(note){ var n = document.createElement('div'); n.style.cssText = 'font-size:13px;color:var(--ink-muted);margin-top:2px'; n.textContent = note; t.appendChild(n); }
    d.appendChild(t); return d;
  }
  function after(el, node){ if(el && el.parentNode) el.parentNode.insertBefore(node, el.nextSibling); }
  function before(el, node){ if(el && el.parentNode) el.parentNode.insertBefore(node, el); }
  // sổ từ vựng + thành tựu
  after(document.querySelector('#viewWords .nb-head'), make('self'));
  after(document.querySelector('#viewAch .ach-streak'), make('daily'));
  // chân trang
  before(document.querySelector('footer.foot'), make('life'));
  // bảng chúc mừng thành tựu: mỗi lần một lời Bác
  var keys = Object.keys(Q), card = document.querySelector('.ach-card'), slot = null;
  if(card){
    var fill = function(){
      if(card.parentNode.hidden) return;
      var n = make(keys[Math.floor(Math.random()*keys.length)]);
      if(slot && slot.parentNode) slot.parentNode.replaceChild(n, slot); else before(card.querySelector('.ach-ok'), n);
      slot = n;
    };
    new MutationObserver(fill).observe(card.parentNode, { attributes: true, attributeFilter: ['hidden'] });
    fill();
  }
  window.I8_BACHO = Q;
})();
