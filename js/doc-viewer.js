/* ---------- Xem tài liệu ngay trong trang: thẻ tài liệu có link "#doc-<id>" mở khung xem các trang ảnh ----------
   Thêm tài liệu mới: chuyển PDF thành ảnh từng trang, để trong docs/<id>/p1.jpg, p2.jpg…, rồi thêm vào VIEW. */
(function(){
  var VIEW = {
    'process-vocab': { t: 'Process vocabulary', dir: 'docs/process-vocabulary/', n: 6 }
  };
  var D = window.I8_I18N = window.I8_I18N || {};
  D['Đóng'] = D['Đóng'] || 'Close';
  D['Từ nối theo từng bước (mở đầu, giữa, kết thúc, khép vòng, rẽ nhánh), động từ bị động và chủ động theo dạng đề, từ vựng mở bài và overview, có bài tập và đáp án.'] = 'Linking words for each step (start, middle, end, closing the cycle, branches), passive and active verbs by task type, words for the introduction and overview, with exercises and answers.';

  var css = document.createElement('style');
  css.textContent =
    '.dv-ov{position:fixed;inset:0;z-index:2147483000;background:rgba(20,24,30,.72);display:flex;flex-direction:column;align-items:center}' +
    '.dv-bar{width:100%;max-width:900px;display:flex;align-items:center;gap:10px;padding:10px 14px;color:#fff}' +
    '.dv-bar b{flex:1;font-size:16px}' +
    '.dv-x{border:0;background:#fff;color:#222;border-radius:999px;padding:6px 14px;font:inherit;font-weight:700;cursor:pointer}' +
    '.dv-sc{flex:1;width:100%;overflow:auto;-webkit-overflow-scrolling:touch;padding:0 10px 24px}' +
    '.dv-sc img{display:block;width:100%;max-width:900px;margin:0 auto 12px;background:#fff;border-radius:6px;box-shadow:0 4px 18px rgba(0,0,0,.3)}';
  document.head.appendChild(css);

  var ov = null;
  function close(){ if(ov){ ov.remove(); ov = null; document.removeEventListener('keydown', esc); document.body.style.overflow = ''; } }
  function esc(e){ if(e.key === 'Escape') close(); }
  function open(id){
    var V = VIEW[id]; if(!V) return; close();
    ov = document.createElement('div'); ov.className = 'dv-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
    var bar = document.createElement('div'); bar.className = 'dv-bar';
    var h = document.createElement('b'); h.textContent = V.t; bar.appendChild(h);
    var x = document.createElement('button'); x.type = 'button'; x.className = 'dv-x'; x.textContent = 'Đóng'; x.addEventListener('click', close); bar.appendChild(x);
    var sc = document.createElement('div'); sc.className = 'dv-sc';
    for(var i = 1; i <= V.n; i++){ var im = document.createElement('img'); im.src = V.dir + 'p' + i + '.jpg'; im.alt = V.t + ' · trang ' + i; im.loading = i > 2 ? 'lazy' : 'eager'; sc.appendChild(im); }
    ov.appendChild(bar); ov.appendChild(sc);
    ov.addEventListener('click', function(e){ if(e.target === ov || e.target === sc) close(); });
    document.addEventListener('keydown', esc);
    document.body.appendChild(ov); document.body.style.overflow = 'hidden';
    try{ x.focus(); }catch(e){}
  }
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a[href^="#doc-"]'); if(!a) return;
    var id = a.getAttribute('href').slice(5); if(!VIEW[id]) return;
    e.preventDefault(); e.stopPropagation(); open(id);
  }, true);
  window.I8_DOC_VIEW = open;
})();
