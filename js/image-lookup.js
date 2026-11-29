
/* ---------- Nút "Xem hình": mở Google Hình ảnh của từ đang gõ ---------- */
(function(){
  var all = [];
  document.querySelectorAll('input[name="word"]').forEach(function(inp){
    var a = document.createElement('a');
    a.className = 'img-go off'; a.target = '_blank'; a.rel = 'noopener';
    a.innerHTML = '<span aria-hidden="true">🖼</span> Xem hình';
    a.title = 'Gõ từ trước, rồi bấm để xem hình trên Google';
    function upd(){
      var w = inp.value.trim();
      if(w){ a.href = 'https://www.google.com/search?tbm=isch&q=' + encodeURIComponent(w); a.classList.remove('off'); a.title = 'Xem hình “' + w + '” trên Google'; }
      else { a.removeAttribute('href'); a.classList.add('off'); a.title = 'Gõ từ trước, rồi bấm để xem hình trên Google'; }
    }
    a.addEventListener('click', function(e){ if(!inp.value.trim()){ e.preventDefault(); inp.focus(); } });
    inp.addEventListener('input', upd);
    var f = inp.form; if(f) f.addEventListener('reset', function(){ setTimeout(upd, 0); });
    var row = document.createElement('span'); row.className = 'img-row';
    inp.parentNode.insertBefore(row, inp); row.appendChild(inp); row.appendChild(a);
    upd(); all.push(upd);
  });
  // sổ từ vựng xoá ô sau khi lưu bằng code: kiểm tra lại định kỳ cho chắc
  setInterval(function(){ all.forEach(function(f){ f(); }); }, 1500);
})();
