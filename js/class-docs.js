
/* ---------- Tài liệu của lớp: thêm tài liệu mới thì thêm vào DOCS ---------- */
(function(){
  var DOCS = [
    { skill: 'Speaking', groups: [
      { name: 'Vocabulary', items: [
        { t: 'Emotions & Body Reactions', d: '20 cụm từ tả cảm xúc như have butterflies, my mind went blank; có bài nói cặp, Part 2 và Part 3.', id: '1zEpPHM4hEGOWgJiMKekB71vwkEJwBhtq' },
        { t: 'Daily Habits: Body Language', d: '20 cụm từ tả thói quen, cử chỉ hằng ngày như bite your nails, fidget; có bài nói cặp, Part 2 và Part 3.', id: '1eE3BODHkMF-sFQMBNlZI6x8TXZd0FY67' },
        { t: 'Crime & Justice', d: '25 từ có hình về tội phạm và pháp luật, như burglary, witness, tougher sentences.', id: '1FYcAltF7-yb6rW6hN0urRpHKOFG8pzhJ' },
        { t: 'Funerals & Death Anniversaries', d: '25 từ có hình về đám tang, ngày giỗ, như pay your respects, ancestor worship.', id: '1ZKveR0Kv6DMT4lTOPuJHGLKZpFwfN3R0' },
        { t: 'Childhood Memories', d: '10 cụm từ về tuổi thơ như break the ice, a blast from the past; gắn với kỷ niệm của em, tự đặt câu, kể chuyện và ghi âm trả lời.', id: '1zHw59LvkF-3vEfCq8IPq2eUQyeXLpsxS' }
      ] },
      { name: 'Luyện ứng khẩu', items: [
        { t: 'Speech Topic Generator', d: 'Web tạo đề tài ngẫu nhiên để luyện nói ứng khẩu; bấm để lấy đề rồi nói liền, không chuẩn bị trước.', url: 'https://speechtopicgen.com/' }
      ] }
    ] },
    { skill: 'Reading', groups: [
      { name: 'Video', items: [
        { t: 'Video Reading', d: 'Xem video trên YouTube về Reading (bấm để mở).', url: 'https://youtu.be/CMBAWlMIEwc', ic: 'VIDEO' },
        { t: 'Video chữa bài · Cam 20 Test 3 · Passage 3', d: 'Thầy chữa Passage 3 (Matching Headings) của Reading tuần 2, dài khoảng 33 phút (bấm để mở YouTube).', url: 'https://www.youtube.com/watch?v=qq0W046bXEM', ic: 'VIDEO', vid: 'cam20t3p3v2' },
        { t: 'Video chữa bài · Cam 15 Test 1 · Passage 3', d: 'Thầy sửa Passage 3 của bài kiểm tra Reading Week 4. Bấm để mở thư mục video trên Google Drive.', url: 'https://drive.google.com/drive/folders/1SoscXKsv_JD1IA-qFy68YtaOVPhamYLC?usp=sharing', ic: 'VIDEO' },
      ] }
    ] },
    { skill: 'Writing', groups: [
      { name: 'Video', items: [
        { t: 'Writing Task 1: video bài giảng', d: 'Cách viết Mở bài, Overview và Topic Sentence cho Body. Bấm để mở thư mục video trên Google Drive.', url: 'https://drive.google.com/drive/folders/1sxwd7Qcw5k_V3cm6EHuqeZ8gULPchdVV?usp=sharing', ic: 'VIDEO' },
        { t: 'Writing Task 1: video bài giảng Line graph', d: 'Cách viết bài Task 1 dạng Line graph (Tuần 5). Bấm để mở video trên Google Drive.', url: 'https://drive.google.com/file/d/1E3VdaZ_eLjtN2AUjlY0LXDx0KY2H-e6o/view?usp=sharing', ic: 'VIDEO' }
      ] },
      { name: 'Task 1', items: [
        { t: 'Hướng dẫn chung: Line · Bar · Table · Pie', d: 'Bố cục 4 đoạn dùng cho cả 4 dạng biểu đồ, cách viết Overview và chia nhóm tăng/giảm.', id: '1vcR6keg-rzySeHUp5KFDK8_j7WGkIXQx' },
        { t: 'Map (bản đồ) · Phần 1', d: 'Cách đọc 2 bản đồ, 5 khung câu cho mọi thay đổi, bài mẫu và bài tập thực hành.', id: '1z6_t2euafWCnGPZ31qZnwaGjV9WiEffa' },
        { t: 'Map (bản đồ) · Phần 2: 5 dạng đề', d: 'Năm dạng map hay gặp, mỗi dạng có cách viết và bài mẫu.', id: '1cj1VZNfYwjsH43KjvTKtf_vBn4jVLUvF' },
        { t: 'Process (quy trình)', d: 'Cách viết 1 câu cho 1 bước, câu bị động, bố cục 4 đoạn, bài mẫu và bài tập.', id: '1QJXKQpq6D-gbWEDJG2n-s88jldt5fCau' },
        { t: 'Process vocabulary', d: 'Từ nối theo từng bước (mở đầu, giữa, kết thúc, khép vòng, rẽ nhánh), động từ bị động và chủ động theo dạng đề, từ vựng mở bài và overview, có bài tập và đáp án.', url: '#doc-process-vocab', ic: 'PDF' }
      ] }
    ] }
  ];
  var host = document.getElementById('docsList'); if(!host) return;
  function count(sk){ return sk.groups.reduce(function(t, g){ return t + g.items.length; }, 0); }
  DOCS.forEach(function(sk){
    var box = document.createElement('details'); box.className = 'docs-skill';
    var sm = document.createElement('summary');
    sm.innerHTML = '<span class="docs-sk"></span><span class="docs-n"></span>';
    sm.querySelector('.docs-sk').textContent = sk.skill; sm.querySelector('.docs-n').textContent = count(sk) + ' tài liệu';
    box.appendChild(sm);
    var inner = document.createElement('div'); inner.className = 'docs-in';
    sk.groups.forEach(function(g){
      var gd = document.createElement('details'); gd.className = 'docs-grp';
      var gs = document.createElement('summary');
      gs.innerHTML = '<span class="docs-g"></span><span class="docs-n"></span>';
      gs.querySelector('.docs-g').textContent = g.name; gs.querySelector('.docs-n').textContent = g.items.length + ' tài liệu';
      gd.appendChild(gs);
      var list = document.createElement('div'); list.className = 'docs-list';
      g.items.forEach(function(it){
        var a = document.createElement('a'); a.className = 'doc-card';
        a.href = it.url || ('https://drive.google.com/file/d/' + it.id + '/view'); a.target = '_blank'; a.rel = 'noopener';
        a.innerHTML = '<span class="doc-ic" aria-hidden="true">PDF</span><span class="doc-tx"><b></b><span></span></span><span class="doc-go">Mở ↗</span>';
        if(it.url) a.querySelector('.doc-ic').textContent = it.ic || 'WEB'; a.querySelector('b').textContent = it.t; a.querySelector('.doc-tx span').textContent = it.d;
        if(it.vid) a.addEventListener('click', function(){ if(window.I8_VIDEO_TRACK) I8_VIDEO_TRACK(it.vid); });
        list.appendChild(a);
      });
      gd.appendChild(list); inner.appendChild(gd);
    });
    box.appendChild(inner); host.appendChild(box);
  });
})();
