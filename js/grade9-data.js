/* ---------- Khu Lớp 9: nội dung theo tuần (khái niệm + bài tập) ----------
   Thêm tuần mới: thêm weeks[n]. Mỗi chủ đề có concept (HTML) và qs (câu hỏi).
   Loại câu hỏi:
     mc  : chọn 1 đáp án.        { k:'mc', q, o:[...], a: số thứ tự đáp án đúng, say?: từ để đọc, row?: hiện đáp án thành 1 hàng }
     gap : điền vào chỗ trống.   { k:'gap', q: câu có ___ , a:[[cách đúng 1, cách đúng 2], …] mỗi ___ một mảng }
     re  : viết lại câu.         { k:'re', q: câu gốc, lead: gợi ý đầu câu, a:[các câu đúng] }
   why: giải thích hiện ra sau khi nộp bài. */
window.I8_G9 = {
  weeks: {
    1: {
      t: 'Week 1',
      sub: 'Wh-question + to V · in/on/at · phát âm -ed · dấu nhấn · câu điều kiện loại 1',
      topics: [

/* ================= 1. WH-QUESTION + TO V ================= */
{ id: 'wh-to', ic: '❓', t: 'Wh-question + to V', vi: 'Từ để hỏi + to V',
  concept:
  '<h4>1. Cấu trúc</h4>' +
  '<div class="g9-f">S + V + <b>từ để hỏi</b> + <b>to V</b></div>' +
  '<p>Từ để hỏi: <b>what, where, when, how, who, which</b> (+ danh từ).</p>' +
  '<p>Hay đứng sau các động từ: <i>know, decide, ask, tell, show, wonder, learn, explain, find out, forget, remember</i>.</p>' +
  '<h4>2. Ý nghĩa</h4>' +
  '<p>Cấu trúc này nói về việc <b>nên làm gì / có thể làm gì</b>.</p>' +
  '<ul class="g9-ex">' +
    '<li>I don\'t know <b>what to do</b>. <span>Tôi không biết nên làm gì.</span></li>' +
    '<li>Can you show me <b>how to use</b> this app? <span>Bạn chỉ tôi cách dùng ứng dụng này được không?</span></li>' +
    '<li>We haven\'t decided <b>where to go</b> this summer. <span>Chúng tôi chưa quyết định hè này đi đâu.</span></li>' +
    '<li>She asked me <b>when to start</b>. <span>Cô ấy hỏi tôi khi nào thì bắt đầu.</span></li>' +
    '<li>I wonder <b>who to invite</b>. <span>Tôi đang phân vân nên mời ai.</span></li>' +
    '<li>Tell me <b>which bus to take</b>. <span>Chỉ tôi nên đi xe buýt nào.</span></li>' +
  '</ul>' +
  '<h4>3. Đổi câu</h4>' +
  '<p>Câu có <b>should / can / could</b> sau từ để hỏi → bỏ chủ ngữ và should/can, thay bằng <b>to</b>.</p>' +
  '<div class="g9-f">I don\'t know where <s>I should</s> put it.<br>→ I don\'t know where <b>to put</b> it.</div>' +
  '<div class="g9-note">⚠️ <b>Không</b> dùng <b>why + to V</b>. Viết “I don\'t know why I should go”, không viết “why to go”.</div>'
,
  qs: [
    { k: 'mc', q: 'I don\'t know ___ to do with this old bike.', o: ['what', 'where', 'why', 'who'], a: 0, why: 'what to do = nên làm gì.' },
    { k: 'mc', q: 'Can you show me ___ to use this machine?', o: ['what', 'how', 'why', 'which'], a: 1, why: 'how to use = cách dùng.' },
    { k: 'mc', q: 'We haven\'t decided ___ to go on holiday.', o: ['who', 'what', 'where', 'why'], a: 2, why: 'where to go = đi đâu.' },
    { k: 'mc', q: 'She wonders ___ to invite to her birthday party.', o: ['who', 'where', 'how', 'why'], a: 0, why: 'who to invite = mời ai.' },
    { k: 'mc', q: 'Tell me ___ book to buy for my sister.', o: ['how', 'which', 'when', 'why'], a: 1, why: 'which + danh từ + to V: which book to buy.' },
    { k: 'mc', q: 'The teacher explained ___ to start the experiment.', o: ['when', 'who', 'why', 'which'], a: 0, why: 'when to start = khi nào bắt đầu.' },
    { k: 'mc', q: 'Câu nào <b>đúng</b>?', o: ['I don\'t know why to go there.', 'I don\'t know what to say.', 'I don\'t know what say.', 'I don\'t know to what say.'], a: 1, why: 'Không dùng why + to V. Đúng là: từ để hỏi + to V (what to say).' },
    { k: 'gap', q: 'I don\'t know how ___ this dish. (cook)', a: [['to cook']], why: 'how + to V: how to cook.' },
    { k: 'gap', q: 'He couldn\'t decide what ___ to the party. (wear)', a: [['to wear']], why: 'what + to V: what to wear.' },
    { k: 'gap', q: 'Please tell me where ___ my bag. (leave)', a: [['to leave']], why: 'where + to V: where to leave.' },
    { k: 're', q: 'I don\'t know where I should put the key.', lead: 'I don\'t know where …', a: ['I don\'t know where to put the key.'], why: 'Bỏ “I should”, thay bằng “to”.' },
    { k: 're', q: 'Can you tell me how I can get to the station?', lead: 'Can you tell me how …', a: ['Can you tell me how to get to the station?'], why: 'Bỏ “I can”, thay bằng “to”.' },
    { k: 're', q: 'She didn\'t know what she should say.', lead: 'She didn\'t know what …', a: ['She didn\'t know what to say.'], why: 'Bỏ “she should”, thay bằng “to”.' }
  ] },

/* ================= 2. IN / ON / AT CHỈ THỜI GIAN ================= */
{ id: 'in-on-at', ic: '🕒', t: 'In / On / At (thời gian)', vi: 'Giới từ chỉ thời gian',
  concept:
  '<h4>1. IN: khoảng thời gian dài</h4>' +
  '<p>tháng, năm, mùa, thế kỷ, buổi trong ngày</p>' +
  '<ul class="g9-ex"><li><b>in</b> July · <b>in</b> 2025 · <b>in</b> summer · <b>in</b> the 21st century</li><li><b>in</b> the morning · <b>in</b> the afternoon · <b>in</b> the evening</li></ul>' +
  '<h4>2. ON: ngày cụ thể</h4>' +
  '<p>thứ, ngày tháng, ngày đặc biệt, thứ + buổi</p>' +
  '<ul class="g9-ex"><li><b>on</b> Monday · <b>on</b> 2nd September · <b>on</b> my birthday · <b>on</b> Christmas Day</li><li><b>on</b> Sunday morning · <b>on</b> Friday night</li></ul>' +
  '<h4>3. AT: thời điểm</h4>' +
  '<p>giờ, và một số cụm cố định</p>' +
  '<ul class="g9-ex"><li><b>at</b> 7 o\'clock · <b>at</b> 6.30 · <b>at</b> noon · <b>at</b> midnight</li><li><b>at</b> night · <b>at</b> the weekend · <b>at</b> Christmas · <b>at</b> the moment</li></ul>' +
  '<div class="g9-f">at (giờ) → on (ngày) → in (tháng, năm…)<br><small>nhỏ → lớn</small></div>' +
  '<h4>4. Không dùng giới từ</h4>' +
  '<p>Trước <b>this, next, last, every</b> và <b>today, tomorrow, yesterday</b>.</p>' +
  '<ul class="g9-ex"><li>I\'ll see you <b>next week</b>. <span>(không viết “in next week”)</span></li><li>She goes swimming <b>every Sunday</b>.</li></ul>' +
  '<div class="g9-note">⚠️ <b>in</b> the morning nhưng <b>on</b> Monday morning (có ngày cụ thể thì dùng on). <b>at</b> night nhưng <b>in</b> the evening.</div>'
,
  qs: [
    { k: 'mc', row: 1, q: 'The film starts ___ 7 o\'clock.', o: ['in', 'on', 'at', 'không cần'], a: 2, why: 'Giờ → at.' },
    { k: 'mc', row: 1, q: 'We have English ___ Monday.', o: ['in', 'on', 'at', 'không cần'], a: 1, why: 'Thứ → on.' },
    { k: 'mc', row: 1, q: 'My birthday is ___ July.', o: ['in', 'on', 'at', 'không cần'], a: 0, why: 'Tháng → in.' },
    { k: 'mc', row: 1, q: 'He was born ___ 2010.', o: ['in', 'on', 'at', 'không cần'], a: 0, why: 'Năm → in.' },
    { k: 'mc', row: 1, q: 'I usually do homework ___ the evening.', o: ['in', 'on', 'at', 'không cần'], a: 0, why: 'Buổi trong ngày → in the evening.' },
    { k: 'mc', row: 1, q: 'Let\'s meet ___ Sunday morning.', o: ['in', 'on', 'at', 'không cần'], a: 1, why: 'Có thứ cụ thể (Sunday) → on.' },
    { k: 'mc', row: 1, q: 'I can\'t sleep well ___ night.', o: ['in', 'on', 'at', 'không cần'], a: 2, why: 'Cụm cố định: at night.' },
    { k: 'mc', row: 1, q: 'We go to the beach ___ summer.', o: ['in', 'on', 'at', 'không cần'], a: 0, why: 'Mùa → in.' },
    { k: 'mc', row: 1, q: 'Vietnam\'s National Day is ___ 2nd September.', o: ['in', 'on', 'at', 'không cần'], a: 1, why: 'Ngày tháng cụ thể → on.' },
    { k: 'mc', row: 1, q: 'They will visit us ___ next week.', o: ['in', 'on', 'at', 'không cần'], a: 3, why: 'Trước next không dùng giới từ.' },
    { k: 'mc', row: 1, q: 'People use smartphones a lot ___ the 21st century.', o: ['in', 'on', 'at', 'không cần'], a: 0, why: 'Thế kỷ → in.' },
    { k: 'gap', q: 'School finishes ___ 4.30 ___ Friday.', a: [['at'], ['on']], why: 'Giờ → at; thứ → on.' },
    { k: 'gap', q: 'We often stay at home ___ the weekend and go out ___ the afternoon.', a: [['at'], ['in']], why: 'at the weekend; in the afternoon.' }
  ] },

/* ================= 3. PHÁT ÂM -ED ================= */
{ id: 'ed', ic: '🔊', t: 'Phát âm đuôi -ed', vi: '/t/ · /d/ · /ɪd/',
  concept:
  '<p>Đuôi <b>-ed</b> có <b>3 cách đọc</b>. Cách đọc dựa vào <b>âm cuối</b> của động từ (âm, không phải chữ cái).</p>' +
  '<h4>1. Đọc /ɪd/</h4>' +
  '<p>Khi âm cuối là <b>/t/</b> hoặc <b>/d/</b>.</p>' +
  '<ul class="g9-ex"><li>want<b>ed</b>, visit<b>ed</b>, need<b>ed</b>, decid<b>ed</b></li></ul>' +
  '<h4>2. Đọc /t/</h4>' +
  '<p>Khi âm cuối là âm vô thanh: <b>/p/, /k/, /f/, /s/, /ʃ/, /tʃ/</b>.</p>' +
  '<div class="g9-f">Mẹo nhớ: <b>S</b>áng <b>s</b>ớm <b>ch</b>ạy <b>kh</b>ắp <b>ph</b>ố <b>p</b>hường<br><small>s · sh · ch · k · f · p</small></div>' +
  '<ul class="g9-ex"><li>stop<b>ped</b>, look<b>ed</b>, laugh<b>ed</b>, miss<b>ed</b>, wash<b>ed</b>, watch<b>ed</b></li></ul>' +
  '<h4>3. Đọc /d/</h4>' +
  '<p>Các trường hợp còn lại (âm hữu thanh và nguyên âm).</p>' +
  '<ul class="g9-ex"><li>play<b>ed</b>, clean<b>ed</b>, open<b>ed</b>, liv<b>ed</b>, call<b>ed</b>, enjoy<b>ed</b></li></ul>' +
  '<div class="g9-note">⚠️ Nhìn âm, không nhìn chữ: laugh<b>ed</b> (gh đọc /f/) → /t/; fix<b>ed</b> (x đọc /ks/) → /t/.<br>Một số tính từ đọc /ɪd/: nak<b>ed</b>, wick<b>ed</b>, belov<b>ed</b>, learn<b>ed</b> (uyên bác), ag<b>ed</b> (cao tuổi).</div>' +
  '<p class="g9-tip">🔊 Trong bài tập, bấm nút loa để nghe từ.</p>'
,
  qs: [
    { k: 'mc', row: 1, say: 'watched', q: '<b>watched</b>', o: ['/t/', '/d/', '/ɪd/'], a: 0, why: 'watch kết thúc bằng /tʃ/ → /t/.' },
    { k: 'mc', row: 1, say: 'played', q: '<b>played</b>', o: ['/t/', '/d/', '/ɪd/'], a: 1, why: 'play kết thúc bằng nguyên âm → /d/.' },
    { k: 'mc', row: 1, say: 'wanted', q: '<b>wanted</b>', o: ['/t/', '/d/', '/ɪd/'], a: 2, why: 'want kết thúc bằng /t/ → /ɪd/.' },
    { k: 'mc', row: 1, say: 'stopped', q: '<b>stopped</b>', o: ['/t/', '/d/', '/ɪd/'], a: 0, why: 'stop kết thúc bằng /p/ → /t/.' },
    { k: 'mc', row: 1, say: 'needed', q: '<b>needed</b>', o: ['/t/', '/d/', '/ɪd/'], a: 2, why: 'need kết thúc bằng /d/ → /ɪd/.' },
    { k: 'mc', row: 1, say: 'cleaned', q: '<b>cleaned</b>', o: ['/t/', '/d/', '/ɪd/'], a: 1, why: 'clean kết thúc bằng /n/ (hữu thanh) → /d/.' },
    { k: 'mc', row: 1, say: 'laughed', q: '<b>laughed</b>', o: ['/t/', '/d/', '/ɪd/'], a: 0, why: 'gh đọc /f/ → /t/.' },
    { k: 'mc', row: 1, say: 'visited', q: '<b>visited</b>', o: ['/t/', '/d/', '/ɪd/'], a: 2, why: 'visit kết thúc bằng /t/ → /ɪd/.' },
    { k: 'mc', row: 1, say: 'lived', q: '<b>lived</b>', o: ['/t/', '/d/', '/ɪd/'], a: 1, why: 'live kết thúc bằng /v/ (hữu thanh) → /d/.' },
    { k: 'mc', row: 1, say: 'fixed', q: '<b>fixed</b>', o: ['/t/', '/d/', '/ɪd/'], a: 0, why: 'x đọc /ks/, âm cuối /s/ → /t/.' },
    { k: 'mc', q: 'Chọn từ có đuôi -ed đọc <b>khác</b> các từ còn lại.', o: ['looked', 'worked', 'decided', 'washed'], a: 2, why: 'decided đọc /ɪd/, các từ kia đọc /t/.' },
    { k: 'mc', q: 'Chọn từ có đuôi -ed đọc <b>khác</b> các từ còn lại.', o: ['opened', 'called', 'enjoyed', 'missed'], a: 3, why: 'missed đọc /t/, các từ kia đọc /d/.' }
  ] },

/* ================= 4. DẤU NHẤN (TRỌNG ÂM) ================= */
{ id: 'stress', ic: '🎯', t: 'Dấu nhấn (trọng âm)', vi: 'Word stress',
  concept:
  '<p>Mỗi từ có từ 2 âm tiết trở lên có <b>1 âm tiết đọc mạnh hơn</b>: đó là trọng âm. Trong từ điển, dấu <b>ˈ</b> đứng trước âm tiết được nhấn.</p>' +
  '<h4>1. Từ 2 âm tiết</h4>' +
  '<ul class="g9-ex"><li><b>Danh từ, tính từ</b> → thường nhấn âm <b>1</b>: <b>HAP</b>·py, <b>TA</b>·ble, <b>MO</b>·ther</li>' +
  '<li><b>Động từ</b> → thường nhấn âm <b>2</b>: de·<b>CIDE</b>, be·<b>GIN</b>, en·<b>JOY</b></li></ul>' +
  '<h4>2. Đuôi kéo trọng âm về âm tiết <u>ngay trước</u> nó</h4>' +
  '<p><b>-tion, -sion, -ic, -ical, -ity, -ious, -ian</b></p>' +
  '<ul class="g9-ex"><li>in·for·<b>MA</b>·tion · e·co·<b>NO</b>·mic · ac·<b>TIV</b>·i·ty · mu·<b>SI</b>·cian</li></ul>' +
  '<h4>3. Đuôi tự mang trọng âm</h4>' +
  '<p><b>-ee, -eer, -ese, -ique, -oo</b></p>' +
  '<ul class="g9-ex"><li>em·ploy·<b>EE</b> · vol·un·<b>TEER</b> · Vi·et·nam·<b>ESE</b> · u·<b>NIQUE</b> · bam·<b>BOO</b></li></ul>' +
  '<h4>4. Đuôi không làm đổi trọng âm</h4>' +
  '<p><b>-ful, -less, -ness, -ment, -er, -ly</b>: nhấn như từ gốc.</p>' +
  '<ul class="g9-ex"><li><b>BEAU</b>·ty → <b>BEAU</b>·ti·ful · <b>HAP</b>·py → <b>HAP</b>·pi·ness</li></ul>' +
  '<h4>5. Danh từ ghép</h4>' +
  '<ul class="g9-ex"><li>Thường nhấn từ <b>đầu</b>: <b>BLACK</b>·board · <b>BIRTH</b>·day · <b>FOOT</b>·ball</li></ul>' +
  '<div class="g9-note">⚠️ Đây là quy tắc thường gặp, vẫn có ngoại lệ. Gặp từ mới thì tra từ điển và đọc to lên.</div>'
,
  qs: [
    { k: 'mc', row: 1, say: 'happy', q: 'Chọn âm tiết được nhấn: <b>happy</b>', o: ['hap', 'py'], a: 0, why: 'Tính từ 2 âm tiết → nhấn âm 1: HAP·py.' },
    { k: 'mc', row: 1, say: 'decide', q: 'Chọn âm tiết được nhấn: <b>decide</b>', o: ['de', 'cide'], a: 1, why: 'Động từ 2 âm tiết → nhấn âm 2: de·CIDE.' },
    { k: 'mc', row: 1, say: 'information', q: 'Chọn âm tiết được nhấn: <b>information</b>', o: ['in', 'for', 'ma', 'tion'], a: 2, why: '-tion → nhấn âm ngay trước: in·for·MA·tion.' },
    { k: 'mc', row: 1, say: 'economic', q: 'Chọn âm tiết được nhấn: <b>economic</b>', o: ['e', 'co', 'no', 'mic'], a: 2, why: '-ic → nhấn âm ngay trước: e·co·NO·mic.' },
    { k: 'mc', row: 1, say: 'employee', q: 'Chọn âm tiết được nhấn: <b>employee</b>', o: ['em', 'ploy', 'ee'], a: 2, why: '-ee tự mang trọng âm: em·ploy·EE.' },
    { k: 'mc', row: 1, say: 'Vietnamese', q: 'Chọn âm tiết được nhấn: <b>Vietnamese</b>', o: ['Vi', 'et', 'nam', 'ese'], a: 3, why: '-ese tự mang trọng âm: Vi·et·nam·ESE.' },
    { k: 'mc', row: 1, say: 'beautiful', q: 'Chọn âm tiết được nhấn: <b>beautiful</b>', o: ['beau', 'ti', 'ful'], a: 0, why: '-ful không đổi trọng âm: BEAU·ty → BEAU·ti·ful.' },
    { k: 'mc', row: 1, say: 'traditional', q: 'Chọn âm tiết được nhấn: <b>traditional</b>', o: ['tra', 'di', 'tion', 'al'], a: 1, why: 'tra·DI·tion·al (nhấn trước -tion).' },
    { k: 'mc', row: 1, say: 'volunteer', q: 'Chọn âm tiết được nhấn: <b>volunteer</b>', o: ['vol', 'un', 'teer'], a: 2, why: '-eer tự mang trọng âm: vol·un·TEER.' },
    { k: 'mc', row: 1, say: 'blackboard', q: 'Chọn âm tiết được nhấn: <b>blackboard</b>', o: ['black', 'board'], a: 0, why: 'Danh từ ghép → nhấn từ đầu: BLACK·board.' },
    { k: 'mc', q: 'Chọn từ có trọng âm <b>khác</b> các từ còn lại.', o: ['happy', 'table', 'begin', 'mother'], a: 2, why: 'begin nhấn âm 2; các từ kia nhấn âm 1.' },
    { k: 'mc', q: 'Chọn từ có trọng âm <b>khác</b> các từ còn lại.', o: ['traditional', 'historical', 'activity', 'disappointed'], a: 3, why: 'disappointed nhấn âm 3 (dis·ap·POINT·ed); các từ kia nhấn âm 2.' }
  ] },

/* ================= 5. CÂU ĐIỀU KIỆN LOẠI 1 ================= */
{ id: 'cond1', ic: '🔀', t: 'Câu điều kiện loại 1', vi: 'If + hiện tại đơn, will + V',
  concept:
  '<h4>1. Cấu trúc</h4>' +
  '<div class="g9-f"><b>If</b> + S + V (hiện tại đơn), S + <b>will</b> + V</div>' +
  '<ul class="g9-ex"><li><b>If</b> it <b>rains</b> tomorrow, we <b>will stay</b> at home. <span>Nếu mai trời mưa, chúng tôi sẽ ở nhà.</span></li></ul>' +
  '<h4>2. Dùng khi nào</h4>' +
  '<p>Nói về việc <b>có thể xảy ra</b> ở hiện tại hoặc tương lai, và kết quả của nó.</p>' +
  '<h4>3. Vế chính có thể dùng</h4>' +
  '<ul class="g9-ex"><li><b>will / won\'t</b>: If you study hard, you <b>will pass</b>.</li>' +
  '<li><b>can / may / must</b>: If you finish early, you <b>can go</b> home.</li>' +
  '<li><b>câu mệnh lệnh</b>: If you see Lan, <b>tell</b> her to call me.</li></ul>' +
  '<h4>4. Unless = If … not</h4>' +
  '<div class="g9-f">If you <b>don\'t</b> hurry, you will be late.<br>= <b>Unless</b> you hurry, you will be late.</div>' +
  '<h4>5. Dấu phẩy</h4>' +
  '<p>Vế <b>If</b> đứng đầu → có dấu phẩy. Vế If đứng sau → không cần phẩy.</p>' +
  '<ul class="g9-ex"><li>If it rains<b>,</b> we will stay at home.</li><li>We will stay at home if it rains.</li></ul>' +
  '<div class="g9-note">⚠️ Không dùng <b>will</b> trong vế If.<br>Sai: If it <s>will rain</s>, … → Đúng: If it <b>rains</b>, …<br>Ngôi thứ 3 số ít nhớ thêm s/es: If she <b>comes</b>, …</div>'
,
  qs: [
    { k: 'gap', q: 'If it ___ (rain) tomorrow, we ___ (stay) at home.', a: [['rains'], ['will stay', '\'ll stay']], why: 'Vế If: hiện tại đơn (rains); vế chính: will + V.' },
    { k: 'gap', q: 'If you ___ (study) hard, you ___ (pass) the exam.', a: [['study'], ['will pass', '\'ll pass']], why: 'If + hiện tại đơn, will + V.' },
    { k: 'gap', q: 'She ___ (be) angry if you ___ (not call) her.', a: [['will be', '\'ll be'], ['don\'t call', 'do not call']], why: 'Vế chính will be; vế If phủ định: don\'t call.' },
    { k: 'gap', q: 'If we ___ (not hurry), we ___ (miss) the bus.', a: [['don\'t hurry', 'do not hurry'], ['will miss', '\'ll miss']], why: 'don\'t hurry / will miss.' },
    { k: 'gap', q: 'If Nam ___ (get) up late, he ___ (not have) breakfast.', a: [['gets'], ['won\'t have', 'will not have']], why: 'Nam là ngôi 3 số ít → gets; phủ định của will là won\'t.' },
    { k: 'mc', q: 'If I see Lan, I ___ her the news.', o: ['tell', 'will tell', 'told', 'telling'], a: 1, why: 'Vế chính: will + V.' },
    { k: 'mc', q: 'Unless you ___, you will be late for school.', o: ['hurry', 'don\'t hurry', 'will hurry', 'hurried'], a: 0, why: 'Unless đã mang nghĩa phủ định, nên dùng hurry (không thêm don\'t).' },
    { k: 'mc', q: 'If you feel tired, ___ a rest.', o: ['taking', 'took', 'take', 'to take'], a: 2, why: 'Vế chính có thể là câu mệnh lệnh: take a rest.' },
    { k: 'mc', q: 'Câu nào <b>đúng</b>?', o: ['If it will rain, we will stay home.', 'If it rains, we stay will home.', 'If it rains, we will stay home.', 'If it rain, we will stay home.'], a: 2, why: 'Không dùng will trong vế If; it → rains.' },
    { k: 're', q: 'Hurry up or you will miss the train.', lead: 'If you …', a: ['If you don\'t hurry up, you will miss the train.', 'If you do not hurry up, you will miss the train.', 'If you don\'t hurry, you will miss the train.'], why: '“…or…” = nếu không… thì… → If you don\'t …' },
    { k: 're', q: 'Be careful or you will fall.', lead: 'If you …', a: ['If you aren\'t careful, you will fall.', 'If you are not careful, you will fall.', 'If you\'re not careful, you will fall.'], why: 'If you aren\'t careful, you will fall.' },
    { k: 're', q: 'If you don\'t water the plants, they will die.', lead: 'Unless …', a: ['Unless you water the plants, they will die.'], why: 'If … not = Unless (bỏ don\'t).' }
  ] }

      ]
    }
  }
};
