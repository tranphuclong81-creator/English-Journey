/* Video chữa bài / bài giảng: thay video nhúng bằng link Google Drive (học sinh bấm mở tab mới).
   - Reading Week 4: dưới banner "Làm bài kiểm tra" → "Sửa bài Passage 3".
   - Writing Task 1: đầu phần Writing của Week 3 và Week 4. */
(function(){
  var READ = 'https://drive.google.com/drive/folders/1SoscXKsv_JD1IA-qFy68YtaOVPhamYLC?usp=sharing';
  var WRIT = 'https://drive.google.com/drive/folders/1sxwd7Qcw5k_V3cm6EHuqeZ8gULPchdVV?usp=sharing';
  var st = document.createElement('style');
  st.textContent = '.dv-card{position:relative;display:block;overflow:hidden;margin:0 0 18px;padding:20px 20px 18px;border-radius:20px;color:#fff;text-decoration:none;background:linear-gradient(125deg,#4c1d95,#7c3aed 45%,#db2777);background-size:220% 220%;box-shadow:0 10px 26px rgba(124,58,237,.35);animation:dvBg 9s ease-in-out infinite;transition:transform .2s,box-shadow .2s}.dv-card.alt{background:linear-gradient(125deg,#c2410c,#ea580c 45%,#db2777);background-size:220% 220%;box-shadow:0 10px 26px rgba(234,88,12,.35)}.dv-card:hover{transform:translateY(-3px);box-shadow:0 16px 34px rgba(0,0,0,.28)}.dv-card:focus-visible{outline:3px solid #fde047;outline-offset:3px}.dv-k{font-size:12px;font-weight:800;letter-spacing:.08em;opacity:.9;margin:0 0 6px}.dv-h{font-size:24px;font-weight:900;line-height:1.25;margin:0 0 6px}.dv-h mark{background:#fde047;color:#3b0764;padding:0 7px;border-radius:6px}.dv-s{font-size:14px;font-weight:600;line-height:1.45;opacity:.95;margin:0 0 14px}.dv-b{display:inline-flex;align-items:center;gap:10px;padding:12px 22px;border-radius:99px;background:#fff;color:#4c1d95;font-weight:900;font-size:16px;box-shadow:0 4px 14px rgba(0,0,0,.25);animation:dvPulse 1.8s ease-in-out infinite}.dv-card.alt .dv-b{color:#9a3412}.dv-b svg{width:22px;height:22px}.dv-spark{position:absolute;width:9px;height:9px;border-radius:50%;background:#fde047;opacity:0;animation:dvSp 3s ease-in-out infinite}.dv-spark.a{top:16px;right:22%}.dv-spark.b{top:44px;right:8%;animation-delay:1s}.dv-spark.c{top:22px;right:40%;animation-delay:2s}@keyframes dvBg{0%,100%{background-position:0 50%}50%{background-position:100% 50%}}@keyframes dvPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}@keyframes dvSp{0%,100%{opacity:0;transform:scale(.4)}50%{opacity:1;transform:scale(1.2)}}.dv-pill{display:inline-block;margin-left:8px;padding:2px 9px;border-radius:99px;font-size:12px;font-weight:800;background:#7c3aed;color:#fff;vertical-align:middle}@media (max-width:520px){.dv-h{font-size:19px}.dv-card{padding:16px 14px}}@media (prefers-reduced-motion:reduce){.dv-card,.dv-b,.dv-spark{animation:none}}';
  document.head.appendChild(st);
  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" fill="currentColor"/></svg>';
  function card(o){
    var a = document.createElement('a'); a.className = 'dv-card' + (o.alt ? ' alt' : ''); a.href = o.url; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.setAttribute('aria-label', o.aria);
    a.innerHTML = '<span class="dv-spark a"></span><span class="dv-spark b"></span><span class="dv-spark c"></span><p class="dv-k">' + o.k + '</p><p class="dv-h">' + o.h + '</p><p class="dv-s">' + o.s + '</p><span class="dv-b">' + PLAY + ' ' + o.b + '</span>';
    return a;
  }
  var RC = { url: READ, k: '🎬 VIDEO CHỮA BÀI · CAMBRIDGE 15 · TEST 1', h: 'Sửa bài <mark>Passage 3</mark>', s: 'Làm bài kiểm tra xong thì xem video để hiểu vì sao đúng, vì sao sai. Bấm vào để mở thư mục video trên Google Drive.', b: 'Bấm vào đây xem video chữa', aria: 'Mở video sửa bài Passage 3 trên Google Drive (tab mới)' };
  var WC = { url: WRIT, alt: true, k: '🎬 VIDEO BÀI GIẢNG · WRITING TASK 1', h: 'Video gốc <mark>Writing Task 1</mark>', s: 'Cách viết Mở bài, Overview và Topic Sentence cho Body. Bấm vào để mở thư mục video trên Google Drive.', b: 'Bấm vào đây xem video', aria: 'Mở video Writing Task 1 trên Google Drive (tab mới)' };
  function mount(){
    var w = document.getElementById('week4');
    if(w && !w.querySelector('.dv-read')){ var row = w.querySelector('.w4t-row'); if(row){ var c = card(RC); c.classList.add('dv-read'); row.parentNode.insertBefore(c, row.nextSibling); } }
    ['sk-w3writing', 'sk-w4writing'].forEach(function(id){
      var sk = document.getElementById(id); if(!sk || sk.querySelector('.dv-writ')) return;
      var body = sk.querySelector('.sk-body'); if(!body) return;
      var guide = body.querySelector('.sk-guide'), c = card(WC); c.classList.add('dv-writ');
      if(guide) guide.parentNode.insertBefore(c, guide.nextSibling); else body.insertBefore(c, body.firstChild);
      var sum = sk.querySelector('summary .sk-name'); if(sum && !sum.querySelector('.dv-pill')){ var p = document.createElement('span'); p.className = 'dv-pill'; p.textContent = '🎬 Video'; sum.appendChild(p); }
    });
  }
  mount(); document.addEventListener('DOMContentLoaded', mount); window.addEventListener('load', mount);
  var tries = 0, iv = setInterval(function(){ mount(); if(++tries > 20) clearInterval(iv); }, 500);
})();
