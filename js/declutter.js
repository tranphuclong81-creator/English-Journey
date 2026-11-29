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
  try{ new MutationObserver(run).observe(document.body, { childList: true, subtree: true }); }catch(e){}
})();
