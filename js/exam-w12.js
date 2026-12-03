/* Đề Thi thật tuần 1 và 2: lấy nội dung câu hỏi từ chính đề của tuần trong trang. */
(function(){
  var EX = window.I8_EXAMS = window.I8_EXAMS || [];
  var RN = 'Làm cả 3 passage trong 60 phút, không được tạm dừng. Hết giờ bài tự nộp.';
  var LN = 'Audio chạy một mạch, không tạm dừng hay tua lại. Hết audio có 2 phút kiểm tra rồi bài tự nộp.';
  function lparts(sec){ return [1, 2, 3, 4].map(function(i){ return { label: 'Part ' + i, root: sec + ' .lpart[data-part="' + i + '"]' }; }); }
  function rparts(ids){ return ids.map(function(id, i){ return { label: 'Passage ' + (i + 1), root: id, pass: '.pane-passage', q: '.pane-q' }; }); }
  EX.push({ id: 'w1r', entry: '#sk-reading', sk: 'r', wk: 1, title: 'Cambridge 21 · Test 2', minutes: 60, meta1: '3 passage', meta2: '60 phút', note: RN,
    parts: rparts(['#reading', '#reading2', '#reading3']) });
  EX.push({ id: 'w1l', entry: '#sk-listening', sk: 'l', wk: 1, title: 'Cambridge 20 · Test 1', audio: 'audio/cam20-t1.mp3', total: 1770, starts: [0, 376, 887, 1322], meta1: '4 part', meta2: 'khoảng 30 phút + 2 phút kiểm tra', note: LN,
    parts: lparts('#listening') });
  EX.push({ id: 'w2r', entry: '#sk-w2reading', sk: 'r', wk: 2, title: 'Cambridge 20 · Test 3', minutes: 60, meta1: '3 passage', meta2: '60 phút', note: RN,
    parts: rparts(['#w2r1', '#w2r2', '#w2r3']) });
  EX.push({ id: 'w2l', entry: '#sk-w2listening', sk: 'l', wk: 2, title: 'Cambridge 20 · Test 2', audio: 'audio/cam20-t2.mp3', total: 1790, starts: [0, 405, 832, 1255], meta1: '4 part', meta2: 'khoảng 30 phút + 2 phút kiểm tra', note: LN,
    parts: lparts('#w2listening') });
})();
