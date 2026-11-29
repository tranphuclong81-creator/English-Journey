
/* ---------- Nút đổi giao diện sáng / tối (lưu theo máy) ---------- */
(function(){
  var root = document.documentElement, KEY = 'i8-theme', mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function saved(){ try{ return localStorage.getItem(KEY) || ''; }catch(e){ return ''; } }
  function isDark(){ var t = saved(); return t ? t === 'dark' : !!(mq && mq.matches); }
  var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'theme-btn';
  document.body.appendChild(btn);
  function apply(){
    var t = saved(); if(t) root.setAttribute('data-theme', t); else root.removeAttribute('data-theme');
    var dk = isDark(); root.classList.toggle('dk', dk);
    btn.innerHTML = dk ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 1.8v2.6M12 19.6v2.6M4.2 4.2l1.9 1.9M17.9 17.9l1.9 1.9M1.8 12h2.6M19.6 12h2.6M4.2 19.8l1.9-1.9M17.9 6.1l1.9-1.9"/></svg>'
                       : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a8.5 8.5 0 1 0 11.1 11.1z"/></svg>';
    btn.setAttribute('aria-label', dk ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối');
    btn.title = dk ? 'Giao diện sáng' : 'Giao diện tối';
  }
  btn.addEventListener('click', function(){ try{ localStorage.setItem(KEY, isDark() ? 'light' : 'dark'); }catch(e){} apply(); });
  if(mq && mq.addEventListener) mq.addEventListener('change', apply);
  apply();
})();
