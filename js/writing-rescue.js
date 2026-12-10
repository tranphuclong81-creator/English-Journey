/* Practice → Writing → "Cứu bài Task 2": xem video thầy chữa bài Writing Task 2 của các bạn trong lớp để học từ lỗi sai.
   Tên học viên được ẩn. Thêm video mới: thêm 1 dòng vào RESCUE (id, phần, url Drive) và 1 dòng cùng id/url vào TRK của js/drive-videos.js để theo dõi lượt mở. */
(function(){
  'use strict';
  if(!window.GP_ADDTAB) return;
  var RESCUE = [
    { id: 'd-writ-rescue-1', part: 'Mở bài + Thân bài 1', who: 'Bài của một bạn trong lớp', note: 'Thầy chỉ ra lỗi trong mở bài và thân bài 1, rồi viết lại cho tốt hơn.',
      url: 'https://drive.google.com/file/d/1ZbpicOTRrZO0Z9Tp0hNeAwCiHziJyTsw/view?usp=drive_link' }
  ];
  var host = document.createElement('div'); host.id = 'practiceHostR'; host.className = 'gp';
  var anchor = document.getElementById('practiceHostLG') || document.getElementById('practiceHostB') || document.getElementById('practiceHostGP') || document.getElementById('practiceHostW');
  anchor.parentNode.insertBefore(host, anchor.nextSibling);
  function h(tag, cls, kids, attrs){
    var e = document.createElement(tag); if(cls) e.className = cls;
    if(attrs) Object.keys(attrs).forEach(function(k){ e.setAttribute(k, attrs[k]); });
    (kids == null ? [] : Array.isArray(kids) ? kids : [kids]).forEach(function(c){ if(c == null || c === false) return; e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }
  function render(){
    host.textContent = '';
    host.appendChild(h('h2', null, '🩺 Cứu bài Writing Task 2'));
    host.appendChild(h('p', null, 'Xem thầy chữa bài của các bạn trong lớp để nhận ra lỗi sai của chính mình. Mỗi video là một phần của bài viết.'));
    host.appendChild(h('div', 'gp-card', [h('b', null, 'Cách xem cho có ích: '), 'dừng video ở chỗ thầy chỉ lỗi, tự thử sửa trước, rồi xem thầy sửa thế nào. Sau đó tự soát bài của mình xem có lỗi tương tự không.']));
    RESCUE.forEach(function(r, i){
      var a = h('a', 'gp-btn', '▶ Xem video (mở Drive)', { href: r.url, target: '_blank', rel: 'noopener noreferrer' });
      a.addEventListener('click', function(){ try{ window.I8_ACT && I8_ACT.done('wres', 'Writing · Cứu bài Task 2'); }catch(e){} });
      a.style.display = 'inline-block'; a.style.textDecoration = 'none';
      host.appendChild(h('div', 'gp-card', [h('h3', null, 'Bài ' + (i + 1) + ' · ' + r.part), h('p', null, r.who + '. ' + r.note), a]));
    });
  }
  window.GP_ADDTAB('rescue', '🩺 Cứu bài Task 2', host, render);
  render();
})();
