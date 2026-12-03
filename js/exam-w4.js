/* Đề Thi thật tuần 4: lấy nội dung câu hỏi từ chính đề Tuần 4 trong trang. */
(function(){
  var EX = window.I8_EXAMS = window.I8_EXAMS || [];
  EX.push({ id: 'w4r', entry: '#sk-w4reading', sk: 'r', wk: 4, title: 'Cambridge 18 · Test 2', minutes: 60, meta1: '3 passage', meta2: '60 phút',
    note: 'Làm cả 3 passage trong 60 phút, không được tạm dừng. Hết giờ bài tự nộp.',
    parts: [{ label: 'Passage 1', root: '#w4r1', pass: '.pane-passage', q: '.pane-q' }, { label: 'Passage 2', root: '#w4r2', pass: '.pane-passage', q: '.pane-q' }, { label: 'Passage 3', root: '#w4r3', pass: '.pane-passage', q: '.pane-q' }] });
  EX.push({ id: 'w4l', entry: '#sk-w4listening', sk: 'l', wk: 4, title: 'Cambridge 17 · Test 2', audio: 'audio/cam17-t2.mp3', total: 1716, starts: [0, 469.5, 914.3, 1316.9], meta1: '4 part', meta2: 'khoảng 29 phút + 2 phút kiểm tra',
    note: 'Audio chạy một mạch, không tạm dừng hay tua lại. Hết audio có 2 phút kiểm tra rồi bài tự nộp.',
    parts: [1, 2, 3, 4].map(function(i){ return { label: 'Part ' + i, root: '#w4listening .lpart[data-part="' + i + '"]' }; }) });
})();
