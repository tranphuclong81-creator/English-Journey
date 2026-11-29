
/* ---------- Tên của em: hỏi một lần, đổi được trong tab Điểm & Thành tựu ---------- */
(function(){
  var ref = null, cur = '';
  function el(tag, cls, text){ var e = document.createElement(tag); if(cls) e.className = cls; if(text != null) e.textContent = text; return e; }
  var modal = el('div', 'ach-modal nm-modal'); modal.hidden = true;
  modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true'); modal.setAttribute('aria-labelledby', 'nmTitle');
  modal.innerHTML = '<form class="ach-card nm-card" novalidate><div class="ach-k">Chào em!</div><h3 id="nmTitle">Em tên gì nè?</h3>' +
    '<p class="ach-desc">Ghi họ tên thật để thầy biết bài nào là của em.</p>' +
    '<input id="nmInput" maxlength="40" autocomplete="name" placeholder="vd: Nguyễn Minh Anh" aria-label="Họ tên của em">' +
    '<div class="nm-row"><button type="submit" class="ach-ok">Lưu tên</button><button type="button" class="nm-later">Để sau</button></div><p class="nm-st" aria-live="polite"></p></form>';
  document.body.appendChild(modal);
  var form = modal.querySelector('form'), inp = modal.querySelector('#nmInput'), st = modal.querySelector('.nm-st');
  var bar = document.getElementById('myName');
  function show(){ inp.value = cur; st.textContent = ''; modal.hidden = false; setTimeout(function(){ try{ inp.focus(); }catch(e){} }, 50); }
  function announce(){ window.I8_MYNAME = cur; try{ window.dispatchEvent(new CustomEvent('i8:name')); }catch(e){} }
  function renderBar(){ announce();
    if(!bar) return;
    bar.textContent = '';
    bar.appendChild(el('span', null, 'Tên của em: '));
    bar.appendChild(el('b', null, cur || 'chưa có'));
    var b = el('button', 'nm-edit', cur ? 'Đổi tên' : 'Ghi tên'); b.type = 'button'; b.addEventListener('click', show);
    bar.appendChild(b);
  }
  modal.querySelector('.nm-later').addEventListener('click', function(){ modal.hidden = true; try{ sessionStorage.setItem('i8-name-later', '1'); }catch(e){} });
  form.addEventListener('submit', function(ev){
    ev.preventDefault();
    var v = inp.value.trim().replace(/\s+/g, ' ');
    if(v.length < 2){ st.textContent = 'Em ghi họ tên đầy đủ nhé.'; return; }
    st.textContent = 'Đang lưu…';
    Promise.resolve(ref.update({ name: v })).then(function(){ cur = v; modal.hidden = true; renderBar(); }, function(){ st.textContent = 'Chưa lưu được, em thử lại nhé.'; });
  });
  window.CLS_AUTH.then(function(a){
    if(!a.db || !a.myId || !a.canWrite || a.isOwner){ if(bar) bar.hidden = true; return; }
    ref = a.db.collection('books').doc(a.myId);
    Promise.resolve(ref.get()).then(function(s){
      var x = (s && typeof s.data === 'function' ? s.data() : null) || {};
      cur = typeof x.name === 'string' ? x.name : '';
      renderBar();
      var later = false; try{ later = sessionStorage.getItem('i8-name-later') === '1'; }catch(e){}
      if(!cur && !later){
        // đợi bảng chúc mừng thành tựu (nếu có) đóng rồi mới hỏi tên
        var tries = 0;
        (function wait(){ var m = document.querySelector('.ach-modal:not(.nm-modal)'); if(m && !m.hidden && tries++ < 120){ setTimeout(wait, 500); return; } show(); })();
      }
    }, function(){});
  });
})();
