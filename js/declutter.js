/* Gọn bố cục: thu gọn các khung hướng dẫn dài (bấm "Xem đầy đủ" để mở). Không đổi nội dung. */
(function(){
  function fold(g){
    if(g.dataset.gdDone) return; g.dataset.gdDone = '1';
    if((g.textContent || '').length < 150) return;
    g.classList.add('gd-fold');
    var b = document.createElement('button'); b.type = 'button'; b.className = 'gd-more'; b.textContent = 'Xem đầy đủ hướng dẫn';
    b.addEventListener('click', function(){ var f = g.classList.toggle('gd-fold'); b.textContent = f ? 'Xem đầy đủ hướng dẫn' : 'Thu gọn hướng dẫn'; });
    g.parentNode.insertBefore(b, g.nextSibling);
  }
  function run(){ [].forEach.call(document.querySelectorAll('.sk-guide'), fold); }
  run();
  document.addEventListener('DOMContentLoaded', run);
  window.addEventListener('load', run);
  try{ var tm = 0; new MutationObserver(function(recs){ if(tm) return; for(var i = 0; i < recs.length; i++){ var a = recs[i].addedNodes; for(var j = 0; j < a.length; j++) if(a[j].nodeType === 1 && a[j].childElementCount){ tm = setTimeout(function(){ tm = 0; run(); }, 400); return; } } }).observe(document.body, { childList: true, subtree: true }); }catch(e){}
})();
