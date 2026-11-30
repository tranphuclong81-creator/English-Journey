/* Đề Thi thật tuần 3: lấy nội dung câu hỏi từ chính đề Tuần 3 trong trang. */
(function(){
  var EX = window.I8_EXAMS = window.I8_EXAMS || [];
  EX.push({ id: 'w3r', entry: '#sk-w3reading', sk: 'r', wk: 3, title: 'Cambridge 19 · Test 2', minutes: 60, meta1: '3 passage', meta2: '60 phút',
    note: 'Làm cả 3 passage trong 60 phút, không được tạm dừng. Hết giờ bài tự nộp.',
    parts: [{ label: 'Passage 1', root: '#w3r1', pass: '.pane-passage', q: '.pane-q' }, { label: 'Passage 2', root: '#w3r2', pass: '.pane-passage', q: '.pane-q' }, { label: 'Passage 3', root: '#w3r3', pass: '.pane-passage', q: '.pane-q' }] });
  EX.push({ id: 'w3l', entry: '#sk-w3listening', sk: 'l', wk: 3, title: 'Cambridge 21 · Test 3', audio: 'audio/cam21-t3.mp3', total: 1730, starts: [0, 429.8, 834.3, 1220.2], meta1: '4 part', meta2: 'khoảng 29 phút + 2 phút kiểm tra',
    note: 'Audio chạy một mạch, không tạm dừng hay tua lại. Hết audio có 2 phút kiểm tra rồi bài tự nộp.',
    parts: [1, 2, 3, 4].map(function(i){ return { label: 'Part ' + i, root: '#w3listening .lpart[data-part="' + i + '"]' }; }) });
})();
