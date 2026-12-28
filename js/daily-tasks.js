
/* ---------- Nhiệm vụ ngày + XP + mốc Focus + thống kê (Phòng học) ----------
   Một sổ XP duy nhất: books/<id>/xp/<ngày>_<mã>. Id cố định theo ngày và mã nên một việc chỉ được thưởng một lần.
   Tiến độ đọc từ dữ liệu sẵn có (attempts, essays, sổ từ, phiên Focus); không tạo bản ghi hoạt động thứ hai. */
(function(){
  var root = document.getElementById('rmQuest'); if(!root || !window.CLS_AUTH) return;
  var $ = function(id){ return document.getElementById(id); };
  function el(t, c, x){ var e = document.createElement(t); if(c) e.className = c; if(x != null) e.textContent = x; return e; }
  function p2(n){ return String(n).padStart(2, '0'); }
  function dkey(d){ d = d || new Date(); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function dayOf(at){ try{ var d = at && at.toDate ? at.toDate() : new Date(at); return isNaN(d) ? '' : dkey(d); }catch(e){ return ''; } }
  var db = null, me = null, ledger = {}, loaded = false, ledFull = false, ledV = 0, inflight = {};
  var att = [], ess = [], pending = {};
  var XP_Q = { focus: 20, vocab: 20, task: 30 }, XP_BONUS = 20, FOCUS_CAP = 180, VALID_MIN = 25, MIN_ANY = 15;
  var MILE = [[25, 5, '25 phút tập trung hôm nay'], [60, 10, '1 giờ tập trung hôm nay'], [120, 15, '2 giờ tập trung hôm nay']];
  var CATS = {
    reading: { n: 'Reading', t: 'Làm 1 bài Reading', d: 'Làm xong 1 bài Reading (một passage)', ic: '📖', test: function(s){ return /^(reading\d?|w\dr\d)$/.test(s); } },
    listening: { n: 'Listening', t: 'Làm 1 bài Listening', d: 'Làm xong 1 bài Listening', ic: '🎧', test: function(s){ return /listening/.test(s); } },
    dictation: { n: 'Dictation', t: 'Làm 1 bài chép chính tả', d: 'Làm xong 1 bài Dictation', ic: '✍️', test: function(s){ return /dict/.test(s); } },
    writing: { n: 'Writing', t: 'Viết 1 bài', d: 'Viết bài của tuần trên Google Docs, hoặc viết và tự chấm 1 bài trong Luyện tập', ic: '📝', test: null }
  };
  /* ---- tủ trang phục: tích XP là mở khoá (XP không bị trừ), càng nhiều XP càng lộng lẫy ---- */
  var OUT = [[0, 'Áo cũ sờn vá', 'Điểm khởi đầu của mọi hành trình'], [100, 'Áo mới + khăn len đỏ', 'Bộ đồ lành lặn đầu tiên'], [300, 'Hoodie đổi màu', 'Tự chọn màu em thích'],
             [600, 'Áo choàng học giả', 'Choàng xanh viền vàng, quầng sáng tri thức'], [1000, 'Cung đình nhung đỏ', 'Áo nhung, cổ lông trắng, vương miện lá'], [1600, 'Áo choàng sao', 'Gấm xanh đêm thêu bạc, toả sáng'], [2500, 'Huyền thoại đỉnh núi', 'Vàng rực, vầng hào quang']];
  function unlockedMax(x){ x = x == null ? xpAll() : x; var m = 0; OUT.forEach(function(o, i){ if(x >= o[0]) m = i; }); return m; }
  /* bộ sưu tập rực rỡ: mở khoá bằng XP, em tự chọn mặc (id trang phục 8..12) */
  var SP = [[150, 'Dần · Chúa Sơn Lâm', 'Hổ Đông Dương khổng lồ sau lưng, giáp vằn cam. Q: Ngũ Hổ xuất sơn. Space: Hổ vồ', 9, 'zd'], [400, 'Quý tộc hoàng gia', 'Áo nhung tím, ren trắng, mũ lông vũ', 11, 'rr'], [800, 'Đại bàng vàng', 'Cánh khổng lồ, mào lông trắng', 10, 'rr'], [1300, 'Thìn · Rồng Thăng Long', 'Rồng đỏ thời Lý uốn mình sau lưng, giáp vảy đỏ vàng. Q: Rồng bay Thăng Long. Giữ Space: Cưỡi mây', 8, 'zd'], [2000, 'Vũ hội cầu vồng', 'Lấp lánh bảy sắc, kính neon, quạt cầu vồng', 12, 'rr'],
    [100, 'Ông già Noel', 'Áo đỏ viền lông trắng, râu bạc, bao quà', 13, 'noel'], [200, 'Tuần lộc mũi đỏ', 'Sừng tuần lộc, mũi đỏ rực, chuông vàng', 14, 'noel'], [300, 'Người tuyết', 'Mũ chóp đen, mũi cà rốt, khăn đỏ, tay cành cây', 15, 'noel'], [500, 'Yêu tinh Noel', 'Mũ nhọn, tai nhọn, áo sọc xanh đỏ', 16, 'noel'], [900, 'Nữ hoàng Tuyết', 'Vương miện pha lê băng, áo choàng xanh băng, tuyết rơi', 17, 'noel'],
    [120, 'Tý · Chuột Trạng Nguyên', 'Chuột trạng nguyên khổng lồ sau lưng, áo dài gấm. Q: Đám cưới chuột. Space: Độn thổ', 18, 'zd'], [220, 'Sửu · Trâu Vàng Cổ Loa', 'Trâu sừng vàng khổng lồ sau lưng, giáp đồng. Q: Cày ruộng vàng. Space: Húc', 19, 'zd'], [350, 'Mão · Miêu Vương Tam Thể', 'Mèo tam thể khổng lồ sau lưng, giáp ngọc. Q: Trèo lên cây cau. Space: Nhảy đôi', 20, 'zd'], [550, 'Tỵ · Mãng Xà Vương', 'Rắn chúa xanh lá bạnh mang sau lưng, giáp vảy xanh. Q: Mãng xà vương. Giữ Space: Trườn nhanh', 21, 'zd'], [700, 'Ngọ · Ngựa Ô Truy Phong', 'Ngựa ô bờm lửa chồm lên sau lưng, giáp đen vàng. Q: Vó ngựa lửa. Giữ Space: Phi nước đại', 22, 'zd'], [900, 'Mùi · Dê Núi Tràng An', 'Dê núi sừng xoắn khổng lồ sau lưng, áo trắng vàng. Q: Non nước Tràng An. Space: Nhảy vách', 23, 'zd'], [1100, 'Thân · Hầu Vương Sơn Trà', 'Voọc Sơn Trà ngồi cành đào sau lưng, giáp vàng đỏ. Q: Đại náo vườn đào. Space: Đu dây', 24, 'zd'], [1400, 'Dậu · Kê Vương Gọi Nắng', 'Gà trống đuôi ngũ sắc khổng lồ sau lưng, giáp lông vũ. Q: Gọi mặt trời. Space: Vỗ cánh', 25, 'zd'], [1700, 'Tuất · Linh Khuyển Phú Quốc', 'Chó Phú Quốc khổng lồ sau lưng, giáp đồng đỏ. Q: Linh khuyển giữ làng. Space: Phóng', 26, 'zd'], [2200, 'Hợi · Kim Trư Đông Hồ', 'Heo Đông Hồ và đàn con sau lưng, áo hồng vàng. Q: Heo vàng nổ hũ. Space: Lăn tròn', 27, 'zd'],
    [2000, 'Vàng khối', 'Giáp vàng ròng, vương miện vàng, ánh vàng chói loá', 28, 'vip'], [2600, 'Kim cương', 'Pha lê trắng xanh, vương miện kim cương, tia sáng lấp lánh', 29, 'vip'], [3200, 'Cyber Neon', 'Kính neon, đường điện hồng và lam, quét tia sáng', 30, 'vip'], [3600, 'Hoàng đế', 'Áo choàng tím, cổ lông chồn, vương miện nạm ngọc', 31, 'vip'], [4000, 'Ngân hà', 'Áo vũ trụ đầy sao, vầng sao xoay quanh, áo choàng thiên hà', 32, 'vip'], [4600, 'Tím Chói Loá', 'Vương miện vàng, áo choàng tím rực, vòng tròn tím sáng choang phía sau', 33, 'vip'], [5200, 'Four Skills Ascendant', 'Thiên thần bốn kỹ năng: cánh trắng, vương miện vàng, hào quang chói loá, danh hiệu Trùm Vocab', 34, 'vip'], [5800, 'Kẻ Hủy Diệt Reading', 'Vương miện vàng, áo choàng đỏ viền lông, sách phát sáng, vòng phép đỏ vàng, danh hiệu Kẻ Hủy Diệt Reading', 35, 'vip'], [5500, 'Chiến Thần Listening', 'Mũ thám hiểm kính cyan, tai nghe phát sáng, hào quang hình chiếc tai, danh hiệu Chiến Thần Listening', 36, 'vip'], [6000, 'Đồ Tể Writing', 'Áo choàng ngọc lục bảo, cây bút lông vũ khổng lồ, hai cây bút bay vòng quanh, danh hiệu Đồ Tể Writing', 37, 'vip'], [4000, 'Bậc Thầy Speaking', 'Vòng ma pháp sóng âm, cánh equalizer, vương miện ánh sáng, bong bóng hội thoại và hiệu ứng xuất hiện bung sóng', 38, 'vip'], [8000, 'Legendary IELTS Champion', 'Kỵ sĩ sư tử trắng cánh vàng, áo choàng đỏ, vương miện, sách IELTS phát sáng, danh hiệu Chúa Tể Tri Thức', 39, 'vip'], [8000, 'Heart of Serenity', 'Công chúa hoa sen: váy hồng trắng viền vàng, vương miện ngọc hồng, hào quang trái tim, số 29, dải sáng, bướm và đài sen', 40, 'vip'],
    [3000, 'Trạng Nguyên Nhí', 'Diều chữ bay theo em, chữ vàng ghép thành từ vựng. Bấm phím Q để thả diều', 41, 'vn'],
    [3000, 'Cristiano Ronaldo', 'Tri ân anh số 7 sắp tròn 1000 bàn thắng. Mỗi bài Reading, Listening, Writing, ôn từ là một bàn thắng. Bấm Q hoặc bấm vào mình để SIUUU', 42, 'gl'],
    [3000, 'Học Bá Phá Học Đường', 'Áo trắng, khăn quàng đỏ, cặp sách xanh. Sách và sao bay quanh em, học càng nhiều càng nhiều. Bấm Q hoặc bấm vào mình để nổ 10 ĐIỂM', 43, 'gl'],
    [3000, 'Erling Haaland', 'Tri ân số 9. Thân hình to con, áo xanh da trời số 9, tóc vàng vuốt ngược, vằn sơn chiến binh. Bấm Q hoặc bấm vào mình để ăn mừng và phát nhạc', 44, 'gl'],
    [3000, 'Cá Mập Háu Ăn', 'Mặt em lọt giữa hàm răng cá mập, ba cái vây lượn quanh chân, cá con nhảy. Bấm Q: cá mập khổng lồ nuốt chửng rồi nhả em ra', 45, 'dn'],
    [3000, 'Ninja Phân Thân', 'Che mặt, khăn đỏ bay, hai cái bóng của chính em đi theo sau. Bấm Q: tách thành năm người cùng ra đòn rồi nhập lại một', 46, 'dn'],
    [3000, 'Tráng Sĩ Làng Gióng', 'Giáp vảy sắt, hộ tâm hoa văn trống đồng, bụi tre đung đưa sau lưng. Bấm Q: vươn vai ba lần thành người khổng lồ, nhổ tre quét hai vòng', 47, 'dn'],
    [3000, 'Vương Quốc Kẹo Ngọt', 'Tóc kẹo bông, đầu đội cây kem, đu quay ngựa gỗ xoay quanh em. Bấm Q: nhảy lên cưỡi ngựa một sừng giữa mưa kẹo', 48, 'dn'],
    [3000, 'Khách Từ UFO', 'Mũ kính tròn, râu lò xo phát sáng, đĩa bay chiếu đèn trên đầu. Bấm Q: bị hút lên đĩa bay, bay một vòng rồi thả xuống', 49, 'dn'],
    [2000, 'Thần Trống Đồng', 'Mặt trống đồng khổng lồ sau lưng, sáu vành hoa văn quay ngược chiều, chim Lạc bay vòng. Bấm Q: nhảy lên đánh trống, sáng cả sân', 50, 'as'],
    [2000, 'Sao Khuê Văn Miếu', 'Khuê Văn Các sau lưng, bia tiến sĩ trên lưng rùa, ao sen dưới chân. Bấm Q: sao Khuê rời cửa lầu, rọi sáng cả sân', 51, 'as'],
    [2000, 'Thuận Thiên Kiếm', 'Gươm thần Hồ Hoàn Kiếm, Rùa Vàng ngẩng đầu, mười thanh gươm nhỏ xoè quạt. Bấm Q: gươm hợp lại, chém một vòng sáng', 52, 'as'],
    [2000, 'Sơn Tinh Thủy Tinh', 'Nửa bên là núi ngọc, nửa bên là sóng lớn, voi chín ngà, gà chín cựa, ngựa chín hồng mao bay vòng. Bấm Q: dâng núi gọi sóng', 53, 'as'],
    [2000, 'Trăm Trứng Tiên Rồng', 'Quả trứng thần màu ngọc trai, rồng vàng quấn quanh, đôi cánh tiên. Bấm Q: trăm trứng nở thành trăm ngôi sao', 54, 'as'],
    [2000, 'Phượng Hoàng Cung Huế', 'Áo Nhật Bình, phượng hoàng xoè đuôi ghép từ hơn nghìn mảnh sành. Bấm Q: đuôi khép lại rồi bung ra', 55, 'as'],
    [2000, 'Thủy Đình Rối Nước', 'Chú Tễu trước thủy đình, hai con rồng phun nước, pháo hoa trên mái. Bấm Q: hai rồng phóng chéo qua đầu', 56, 'as'],
    [2000, 'Thư Viện Vô Tận', 'Kệ sách vòng cung chồng tầng lên mãi, chữ cái vàng bay lên, trang sách khổng lồ dưới chân. Bấm Q: bão sách', 57, 'as'],
    [2000, 'Cây Tri Thức', 'Cây cổ thụ có quả là từ tiếng Anh phát sáng, đom đóm bay quanh. Bấm Q: tán lá đổi đủ bốn mùa', 58, 'as'],
    [2000, 'Địa Cầu Ngôn Ngữ', 'Quả địa cầu bằng ánh sáng, đường bay từ Việt Nam toả đi khắp nơi, lời chào nhiều thứ tiếng. Bấm Q: nối vòng thế giới', 59, 'as'],
    [2500, 'Chong Chóng Siêu Tốc', 'Giữ Shift để chạy, càng chạy càng nhanh, bóng mờ kéo dài phía sau. Bấm Q: cuốn thành vòi rồng chong chóng', 60, 'sh'],
    [2500, 'Thạch Sùng Leo Tường', 'Đi vào tường là bám leo lên, tới trần thì đi ngược, nhảy ra không trung bấm Space lần nữa để đu dây lưỡi. Bấm Q: đứt đuôi rồi mọc lại', 61, 'sh'],
    [2500, 'Phù Thủy Lọ Mực', 'Cưỡi cây bút máy khổng lồ lướt đi, kéo theo vệt mực. Giữ Space để lướt cao. Bấm Q: vòng thần chú bảng chữ cái', 62, 'sh'],
    [2500, 'Ông Đùng Dời Núi', 'Bấm Space nhảy thật cao, đáp xuống ĐÙNG một cái, đất nứt, ai đứng gần cũng nảy lên. Bấm Q: Đùng Đùng Đùng', 63, 'sh'],
    [2500, 'Hiệp Sĩ Nón Lá', 'Bấm Space hai lần rồi giữ để xoay nón bay lượn xuống. Bấm Q: ném nón bay hai vòng rồi quay về đầu', 64, 'sh'],
    [3000, 'Ma Vương Nhật Thực', 'Mũ sừng, mắt lửa, lưỡi hái trăng khuyết, đàn quạ bay quanh. Bấm Space: độn thổ, tan thành khói rồi vụt tới trước. Bấm Q: Đêm Vĩnh Hằng', 65, 'pd'],
    [3000, 'Dơi Đêm', 'Áo choàng dơi, trăng tím sau lưng. Space: bắn dây móc rồi lượn. R: móc bạn lại gần. Q: rọi đèn gọi cả đàn dơi', 66, 'sa'],
    [3000, 'Khổng Lồ Nổi Giận', 'Thân xanh cuồn cuộn, đá bay quanh người, càng giận càng mạnh. Space: nhổ đá ném. R: nhấc bạn lên ném. Q: vỗ tay thành bão', 67, 'sa'],
    [3000, 'Giáp Phản Lực', 'Giáp bạc ráp vào người từng mảnh, màn hình ánh sáng sau lưng. Giữ Space: phụt lửa bay lên. R: cho bạn mượn giáp. Q: thắp sáng cả sân', 68, 'sa'],
    [3000, 'Thần Búa Sấm', 'Búa thần đồng nặng trịch, mây dông theo sau. Space: búa kéo đi. R: cắm búa xuống đất, đố ai nhấc nổi. Q: gọi sấm vào búa', 69, 'sa'],
    [3000, 'Pháp Sư Cổng Không Gian', 'Vòng phép cam rực sau lưng. Space: chớp cổng nhảy tới trước. R: đặt hai cổng, cả lớp đi qua được. Q: gập cả thành phố', 70, 'sa'],
    [3000, 'Người Hạt Đậu', 'Thu nhỏ bằng hạt đậu, có đàn kiến theo hầu. Space: cưỡi kiến bay. R: ngồi lên vai bạn. Q: phóng to chậu hoa', 71, 'sa'],
    [3000, 'Nữ Hoàng Nam Châm', 'Vương miện nam châm, sắt thép bay quanh. Space: bước lên bậc thang sắt. R: hút bạn vào rồi đẩy ra. Q: sắt thép nghe lệnh', 72, 'sa'],
    [3000, 'Người Cây', 'Thân gỗ, đầu có tổ chim, vòm hoa sau lưng. Giữ Space: đi cà kheo rễ. R: bắc cầu cây cho cả lớp đi. Q: hoá nhà cây cho bạn leo lên', 73, 'sa'],
    [3000, 'Kẻ Đổi Dạng', 'Da vảy đổi màu, ba mặt nạ bay sau đầu. Space: tan thành nước trườn đi. R: chép y hệt dáng bạn 15 giây. Q: trốn tìm, hoá thành chậu hoa, ghế, bụi cây', 74, 'sa'],
    [3000, 'Cô Gái Dừng Thời Gian', 'Bánh xe đồng hồ chạy đúng giờ thật. Space: đánh dấu rồi quay lại chỗ cũ. R: dừng thời gian quanh mình. Q: tua ngược thời gian', 75, 'sa']];
  var GROUPS = [['sa', '⚡ Siêu Anh Hùng Thế Hệ Mới', 'Mười bộ mới, mỗi bộ ba kỹ năng: tự di chuyển, tác động lên bạn, đổi cả sân', [66, 67, 68, 69, 70, 71, 72, 73, 74, 75]], ['pd', '🌑 Phe Phản Diện', 'Bộ dành cho vai trùm cuối, có kĩ năng độn thổ', [65]], ['sh', '🦸 Siêu Anh Hùng Làng Mình', 'Năm bộ mới, mỗi bộ có cách di chuyển riêng: chạy siêu tốc, leo tường, cưỡi bút, nhảy rung đất, xoay nón', [60, 61, 62, 63, 64]], ['as', '🥁 Bộ sưu tập Ánh Sáng Việt', 'Mười bộ mới, mỗi bộ một công trình Việt Nam hoặc một góc học tập khổng lồ sau lưng', [50, 51, 52, 53, 54, 55, 56, 57, 58, 59]], ['dn', '🦈 Bộ sưu tập Độc nhất', 'Năm bộ, mỗi bộ một hiệu ứng và một chiêu không bộ nào có', [45, 46, 47, 48, 49]], ['rr', '✨ Bộ sưu tập rực rỡ', 'Mở khoá bằng XP, em tự chọn mặc bộ nào cũng được', [10, 11, 12]], ['noel', '🎄 Bộ sưu tập Noel', 'Năm bộ đồ mùa Giáng sinh', [13, 14, 15, 16, 17]], ['zd', '🐲 12 con giáp', 'Tý, Sửu, Dần, Mão, Thìn, Tỵ, Ngọ, Mùi, Thân, Dậu, Tuất, Hợi', [18, 19, 9, 20, 8, 21, 22, 23, 24, 25, 26, 27]], ['vip', '💎 Bộ sưu tập Hoàng kim', 'Hàng cao cấp: bóng loáng, chói loá, cần nhiều XP', [28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40]], ['vn', '📜 Sử Việt: học để lên cao', 'Nhân vật lịch sử Việt Nam, mỗi bộ có câu chuyện riêng', [41]], ['gl', '⚽ Tinh thần không bỏ cuộc', 'Học đều từng ngày, ghi bàn từng bài', [42, 43, 44]]];
  /* câu chuyện của skin Trạng Nguyên Nhí: hiện khi mua xong, hoặc bấm nút trên thẻ */
  function tnStory(){
    var ov = document.createElement('div'); ov.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:rgba(10,8,18,.72);display:flex;align-items:center;justify-content:center;padding:16px';
    var bx = document.createElement('div'); bx.setAttribute('role', 'dialog'); bx.setAttribute('aria-label', 'Câu chuyện Trạng Nguyên Nhí'); bx.style.cssText = 'max-width:460px;width:100%;background:#2a2036;color:#f3eefc;border:2px solid #f0c84a;border-radius:16px;padding:22px 22px 18px;font:15px/1.6 system-ui,sans-serif;box-shadow:0 12px 40px rgba(0,0,0,.5)';
    bx.innerHTML = '<div style="font-weight:800;font-size:19px;color:#ffd979;margin-bottom:10px">📜 Trạng Nguyên Nhí · Nguyễn Hiền</div>' +
      '<p style="margin:0 0 10px">Nhà nghèo, Nguyễn Hiền không có tiền đi học. Ban ngày cậu chăn trâu, thả diều; tối đến đứng ngoài cửa sổ lớp học nghe thầy giảng, rồi viết chữ lên cánh diều để tập.</p>' +
      '<p style="margin:0 0 10px">Theo truyện kể, thầy biết tài của cậu và cho vào học. Năm 12 tuổi, Nguyễn Hiền đỗ Trạng nguyên, được nhớ đến là vị Trạng nguyên trẻ nhất nước ta.</p>' +
      '<p style="margin:0 0 12px;color:#ffe9a8"><b>Không có lớp học tốt nhất, chỉ có người chịu học mỗi ngày.</b></p>' +
      '<p style="margin:0 0 14px;font-size:13px;color:#cfc6e4">Mặc bộ này: diều chữ bay theo em, chữ vàng ghép thành từ vựng trong Sổ từ vựng của em. Vào Phòng học, bấm phím <b>Q</b> để thả diều và đổi từ mới.</p>';
    var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Đóng'; b.style.cssText = 'background:#f0c84a;color:#2a1a05;border:0;border-radius:10px;padding:8px 18px;font-weight:700;cursor:pointer';
    function close(){ if(ov.parentNode) ov.parentNode.removeChild(ov); document.removeEventListener('keydown', onk); } function onk(e){ if(e.key === 'Escape') close(); }
    b.addEventListener('click', close); ov.addEventListener('click', function(e){ if(e.target === ov) close(); }); document.addEventListener('keydown', onk);
    bx.appendChild(b); ov.appendChild(bx); document.body.appendChild(ov); try{ b.focus(); }catch(e){}
  }

  function srStory(){
    var ov = document.createElement('div'); ov.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:rgba(10,8,18,.72);display:flex;align-items:center;justify-content:center;padding:16px';
    var bx = document.createElement('div'); bx.setAttribute('role', 'dialog'); bx.setAttribute('aria-label', 'Cristiano Ronaldo'); bx.style.cssText = 'max-width:460px;width:100%;background:#2a2036;color:#f3eefc;border:2px solid #d62839;border-radius:16px;padding:22px 22px 18px;font:15px/1.6 system-ui,sans-serif';
    bx.innerHTML = '<div style="font-weight:800;font-size:19px;color:#ffd979;margin-bottom:10px">⚽ Cristiano Ronaldo · Tinh thần không bỏ cuộc</div>' +
      '<p style="margin:0 0 10px">Bộ này là lời tri ân dành cho một cầu thủ nổi tiếng với áo số 7, người đang tiến sát mốc 1000 bàn thắng trong sự nghiệp. Hơn 20 năm, anh vẫn tập mỗi ngày để giữ phong độ.</p>' +
      '<p style="margin:0 0 10px">Nhân vật này là hình vẽ riêng của lớp mình, không phải ai khác. Ở đây, bàn thắng của em là bài học: mỗi bài Reading, Listening, Writing hay vòng ôn từ em hoàn thành là một bàn.</p>' +
      '<p style="margin:0 0 12px;color:#ffe9a8"><b>Bóng Đồng ở 100 bàn, Bóng Bạc ở 300, Bóng Vàng ở 1000. Chạm mốc 1000 bài mới là chuyện dài hơi, nhưng đá đều mỗi ngày thì ai cũng tới.</b></p>' +
      '<p style="margin:0 0 14px;font-size:13px;color:#cfc6e4">Vào Phòng học, bấm phím <b>Q</b> hoặc bấm vào nhân vật của em để ăn mừng SIUUU. Học liên tiếp nhiều ngày thì đèn sân sáng hơn.</p>';
    var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Đóng'; b.style.cssText = 'background:#f0c84a;color:#2a1a05;border:0;border-radius:10px;padding:8px 18px;font-weight:700;cursor:pointer';
    function close(){ if(ov.parentNode) ov.parentNode.removeChild(ov); document.removeEventListener('keydown', onk); } function onk(e){ if(e.key === 'Escape') close(); }
    b.addEventListener('click', close); ov.addEventListener('click', function(e){ if(e.target === ov) close(); }); document.addEventListener('keydown', onk);
    bx.appendChild(b); ov.appendChild(bx); document.body.appendChild(ov); try{ b.focus(); }catch(e){}
  }

  function hkStory(){
    var ov = document.createElement('div'); ov.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:rgba(20,6,10,.78);display:flex;align-items:center;justify-content:center;padding:16px';
    var bx = document.createElement('div'); bx.setAttribute('role', 'dialog'); bx.setAttribute('aria-label', 'Học Bá Phá Học Đường'); bx.style.cssText = 'max-width:460px;width:100%;background:#3a0f1a;color:#fff4ea;border:2px solid #ffd34a;border-radius:16px;padding:22px 22px 18px;font:15px/1.6 system-ui,sans-serif;max-height:88vh;overflow:auto';
    bx.innerHTML = '<div style="font-weight:800;font-size:19px;color:#ffe27a;margin-bottom:10px">🌟 Học Bá Phá Học Đường</div>' +
      '<p style="margin:0 0 10px">Áo sơ mi trắng, khăn quàng đỏ, cặp sách xanh: hình ảnh học sinh Việt Nam đi học mỗi ngày. Nhân vật này là hình vẽ riêng của lớp mình.</p>' +
      '<p style="margin:0 0 10px">Học bá không phải sinh ra đã giỏi. Học bá là người ngồi vào bàn học đều đặn, làm xong từng bài Reading, Listening, Writing, ôn từ vựng rồi mới đi chơi.</p>' +
      '<p style="margin:0 0 12px;color:#ffe9a8"><b>Em học càng nhiều thì càng có nhiều sách và sao bay quanh em: 5 ở 100 bài, 7 ở 300 bài, 9 ở 1000 bài. Đủ 300 bài em đội thêm mũ tốt nghiệp.</b></p>' +
      '<p style="margin:0 0 14px;font-size:13px;color:#f0c9b8">Vào Phòng học, bấm phím <b>Q</b> hoặc bấm vào nhân vật của em để nổ pháo hoa, rải giấy, hiện chữ 10 ĐIỂM. Hãy bật loa lên nhé.</p>';
    var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Đóng'; b.style.cssText = 'background:#ffd34a;color:#3a0a14;border:0;border-radius:10px;padding:8px 18px;font-weight:700;cursor:pointer';
    function close(){ if(ov.parentNode) ov.parentNode.removeChild(ov); document.removeEventListener('keydown', onk); } function onk(e){ if(e.key === 'Escape') close(); }
    b.addEventListener('click', close); ov.addEventListener('click', function(e){ if(e.target === ov) close(); }); document.addEventListener('keydown', onk);
    bx.appendChild(b); ov.appendChild(bx); document.body.appendChild(ov); try{ b.focus(); }catch(e){}
  }

  function spById(id){ for(var i = 0; i < SP.length; i++) if(SP[i][3] === id) return SP[i]; return null; }
  function spOrder(){ var r = []; GROUPS.forEach(function(g){ g[3].forEach(function(id){ var o = spById(id); if(o) r.push(o); }); }); return r; }
  SP.forEach(function(r){ if(r[4] === 'zd') r[0] = 200; });
  function spUnlocked(id){ return owned('s' + id); }
  /* ---- bộ đang mặc: MỘT chỗ duy nhất. Trang web, bản 3D, bản nhẹ và các bảng đều đọc từ đây ----
     WR = { s, h, p, t }: s số bộ (-1 theo cấp XP, 0 tới 6 bộ theo cấp em tự chọn mặc lại, 8 tới 75 bộ mua, 90 bộ riêng của Thầy), h màu hoodie, p thú cưng, t lúc chọn (ms).
     Nhớ ở máy (i8-wear-<mã>) và ở dòng của mình trong sổ lớp (room/<mã>.wr, do js/room-desks.js ghi). Nhờ vậy đổi máy hay xoá dữ liệu trình duyệt vẫn còn bộ cũ.
     Hai máy lệch nhau thì giữ lần chọn sau cùng: t lần sau luôn lớn hơn t đã biết, nên đồng hồ máy nào chạy sai cũng không sao */
  var WR = null;
  function lsg(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
  function lss(k, v){ try{ localStorage.setItem(k, String(v)); }catch(e){} }
  function wearOk(s){ return s === (s | 0) && (ownerMode ? s >= 0 && s <= 75 || s === 90 : s >= -1 && s <= 75 && s !== 7); }
  function wear(){
    var id = ownerMode ? 'thay' : String(me); if(WR && WR.id === id) return WR; var w = null; try{ w = JSON.parse(lsg('i8-wear-' + id) || 'null'); }catch(e){}
    if(!w || typeof w !== 'object' || !wearOk(w.s)){ /* lần đầu: dựng từ các khoá cũ. moi: máy này chưa từng chọn gì, chờ sổ lớp cho biết */
      var a = ownerMode ? lsg('i8-tl-skin') : lsg('i8-spec-' + me), lo = lsg('c3d-low'), hd = lsg('i8-hood-' + me), pt = lsg('i8-pet-' + me);
      a = a == null ? -1 : +a; if(!ownerMode && a < 8) a = lo == null ? -1 : +lo; if(!wearOk(a) || a < 0) a = ownerMode ? 90 : -1;
      w = { s: a, h: +hd || 0, p: +pt || 0, t: 0 }; if((ownerMode ? lsg('i8-tl-skin') == null : a < 0 && !(+lsg('i8-spec-' + me) > 0)) && hd == null && !(+pt > 0)) w.moi = 1;
    }
    w.id = id; w.h = Math.max(0, Math.min(7, w.h | 0)); w.p = Math.max(0, w.p | 0); w.t = +w.t || 0; if(ownerMode) window.I8_TLS = w.s; return WR = w;
  }
  /* ghi lại rồi báo cho cả web vẽ lại. Các khoá cũ vẫn ghi theo, vì vài chỗ trong bản 3D đọc thẳng */
  function wearSet(q, t){
    var w = wear(), k; for(k in q) w[k] = q[k]; w.t = t || Math.max(Date.now(), w.t + 1); delete w.moi; lss('i8-wear-' + w.id, JSON.stringify({ s: w.s, h: w.h, p: w.p, t: w.t }));
    if(ownerMode){ window.I8_TLS = w.s; lss('i8-tl-skin', w.s); lss('i8-own-outfit', w.s === 90 ? 7 : w.s); } else { lss('i8-spec-' + me, w.s >= 8 ? w.s : 0); lss('c3d-low', w.s >= 0 && w.s <= 6 ? w.s : -1); if(!loaded && w.s >= 0) lss('i8-outfit-' + me, w.s); }
    lss('i8-hood-' + me, w.h); lss('i8-pet-' + me, w.p); thumbs = {}; wardKey = ''; ownKey = ''; try{ window.dispatchEvent(new Event('i8:outfit')); }catch(e){} if(ownerMode) renderOwn(); else render();
  }
  function cachedOutfit(){ var v = lsg('i8-outfit-' + me); v = v == null ? 0 : (+v | 0); return v === 7 || v < 0 || v > 75 ? 0 : v; }
  // trang phục do XP quyết định: em không tự chọn, tích đủ XP là bộ mới tự được mặc
  var HOOD_C = ['#4a90d9', '#e5634d', '#4fa876', '#f2a93b', '#7F77DD', '#d4537E', '#44606b', '#2f2f36'];
  window.I8_OUTFIT = { /* cho cửa hàng 3D: đủ mọi bộ theo từng bộ sưu tập. Thêm bộ mới vào SP và GROUPS là cửa hàng tự có thêm chỗ trưng */ cat: function(){
      var r = [{ k: 'lv', n: 'Lên cấp cùng XP', L: OUT.map(function(o, i){ return { id: i, n: o[1], d: o[2], need: o[0], price: 0 }; }) }];
      GROUPS.forEach(function(g){ var L = g[3].filter(function(id){ return id !== 40; }).map(spById).filter(Boolean).map(function(o){ return { id: o[3], n: o[1], d: o[2], price: o[0] }; }); if(L.length) r.push({ k: g[0], n: g[1].replace(/^[^A-Za-zÀ-ỹ0-9]+/, '').replace(/^Bộ sưu tập /, '').replace(/:.*$/, '').replace(/^./, function(c){ return c.toUpperCase(); }), L: L }); });
      return r; }, xp: function(){ return xpAll(); },
    buy: function(id){ id = id | 0; var o = id === 40 ? null : spById(id); return o ? buyP('s' + id, o[0], o[1], function(){ window.I8_OUTFIT.setSpec(id); if(id === 41) tnStory(); if(id === 42) srStory(); if(id === 43) hkStory(); }) : Promise.resolve(false); },
    sale: function(){ return spOrder().filter(function(r){ return r[3] !== 40; }).map(function(r){ return { id: r[3], n: r[1], price: r[0], own: ownerMode || spUnlocked(r[3]) }; }); }, owned: function(id){ if(ownerMode) return true; if(!loaded) return id === cachedOutfit(); return id <= 6 ? id >= 0 && id <= unlockedMax() : id !== 7 && spUnlocked(id); }, ready: function(){ return ownerMode || !!loaded; }, hood: function(){ return wear().h; }, ownWorn: function(){ var v = ownerMode ? wear().s : 7; return v === 90 ? 7 : v; },
    tl: function(){ return ownerMode ? wear().s : 0; }, /* số bộ thật Thầy đang mặc, kể cả bộ 90 */
    setOwn: function(i){ i = i | 0; if(!ownerMode || !wearOk(i)) return; wearSet({ s: i }); },
    setHood: function(i){ if((!ownerMode && (!loaded || unlockedMax() < 2)) || i < 0 || i > 7) return; wearSet({ h: i | 0 }); },
    worn: function(){ if(!loaded) return cachedOutfit(); var m = unlockedMax(), s = wear().s; if(s >= 8){ if(spUnlocked(s)) m = s; } else if(s >= 0 && s < m) m = s; lss('i8-outfit-' + me, m); return m; },
    setSpec: function(id){ if(!loaded || (id && !spUnlocked(id))) return; wearSet({ s: id ? id | 0 : -1 }); }, /* 0: cởi ra, mặc bộ theo cấp */
    /* mặc bất cứ bộ nào em có. Chọn đúng bộ cao nhất theo cấp thì coi như mặc theo cấp, lên cấp là tự đổi */
    wear: function(id){ id = id | 0; if(ownerMode) return this.setOwn(id); if(!loaded || !this.owned(id)) return; wearSet({ s: id <= 6 && id === unlockedMax() ? -1 : id }); },
    rec: function(){ if(!ownerMode && !me) return null; var w = wear(); return w.moi ? null : { s: w.s, h: w.h, p: w.p, t: w.t }; },
    /* sổ lớp vừa tới (js/room-desks.js gọi): bộ trong sổ mới hơn thì mặc theo. Trả về true khi sổ đang cũ hơn máy này, cần ghi lại */
    remote: function(x, cu){
      if(!ownerMode && !me) return false; var w = wear(), has = !!x && typeof x === 'object' && wearOk(x.s) && +x.t > 0, so = function(v, n){ v = +v | 0; return v < 0 || v > n ? 0 : v; };
      if(has){ if(+x.t > w.t) wearSet({ s: x.s, h: so(x.h, 7), p: so(x.p, 60) }, +x.t); return +x.t < w.t; }
      if(w.moi && cu){ var o = +cu.ou | 0; if(!ownerMode && !loaded && o <= 75 && o !== 7) lss('i8-outfit-' + me, o); wearSet({ s: ownerMode ? o === 7 || !wearOk(o) ? 90 : o : o >= 8 && wearOk(o) ? o : -1, h: so(cu.hc, 7), p: so(cu.pt, 60) }, 1); }
      else if(!w.t){ w.t = 2; lss('i8-wear-' + w.id, JSON.stringify({ s: w.s, h: w.h, p: w.p, t: 2 })); } /* máy cũ đã chọn từ trước khi có sổ: đưa lên sổ luôn */
      return true; } };
  var wardKey = '', thumbs = {}, ownerMode = false, ownBox = null, ownKey = '', othumbs = {};
  /* tủ đồ của thầy: mở sẵn toàn bộ trang phục, thầy tự chọn */
  function renderOwn(){
    if(!ownBox) return;
    var w = window.I8_OUTFIT.tl(), ready = !!(window.I8_ISO && I8_ISO.ready()), hd0 = window.I8_OUTFIT.hood(), key = [w, ready, hd0].join('|');
    if(key === ownKey) return; ownKey = key; if(!ready) othumbs = {}; ownBox.textContent = '';
    var hd = el('div', 'wd-h'); hd.appendChild(el('b', null, 'Tủ đồ của thầy')); hd.appendChild(el('span', null, 'Thầy mở khoá sẵn tất cả, bấm bộ nào là mặc bộ đó')); ownBox.appendChild(hd);
    var all = []; OUT.forEach(function(o, i){ all.push([i, o[1], o[2]]); }); all.push([7, 'Vương miện cầu vồng', 'Bộ riêng của thầy: cánh và hào quang bảy sắc']); all.push([90, 'Chí Tôn Ánh Sáng', 'Bộ riêng của Thầy: sáu cánh vàng, vương miện tia nắng']); SP.forEach(function(o){ all.push([o[3], o[1], o[2]]); });
    all.sort(function(a, b){ return a[0] - b[0]; });
    var grid = el('div', 'wd-g');
    all.forEach(function(o){
      var id = o[0], on = id === w, c = el('div', 'wd-c' + (id >= 8 ? ' sp' : '') + (on ? ' on' : '')), th = el('div', 'wd-t');
      if(ready){ try{ var tk = id + '|' + hd0, cv = othumbs[tk] || (othumbs[tk] = (id === 40 && window.I8_HEARTSKIN ? window.I8_HEARTSKIN.thumb(2) : I8_ISO.thumb(id, 2, hd0))); if(cv){ var cp = document.createElement('canvas'); cp.width = cv.width; cp.height = cv.height; cp.getContext('2d').drawImage(cv, 0, 0); th.appendChild(cp); } }catch(e){} }
      c.appendChild(th); c.appendChild(el('div', 'wd-n', o[1])); c.appendChild(el('div', 'wd-s', o[2]));
      var bt = el('button', 'wd-b' + (on ? ' on' : ''), on ? 'Đang mặc' : 'Mặc bộ này'); bt.type = 'button'; bt.addEventListener('click', function(){ window.I8_OUTFIT.setOwn(id); }); c.appendChild(bt);
      grid.appendChild(c);
    });
    ownBox.appendChild(grid);
    var hr = el('div', 'wd-hood'); hr.appendChild(el('span', null, 'Màu hoodie:'));
    HOOD_C.forEach(function(c, i){ var sw = el('button', 'wd-sw' + (i === hd0 ? ' on' : '')); sw.type = 'button'; sw.style.background = c; sw.setAttribute('aria-label', 'Màu hoodie ' + (i + 1)); sw.addEventListener('click', function(){ window.I8_OUTFIT.setHood(i); }); hr.appendChild(sw); });
    hr.appendChild(el('small', null, 'Áp dụng cho Hoodie và Áo choàng học giả'));
    ownBox.appendChild(hr);
    try{ ownBox.appendChild(pricePanel()); }catch(e){}
  }
  function ownerInit(){
    ownerMode = true;
    var sec = document.createElement('section'); sec.className = 'rm-card rm-ownward'; sec.setAttribute('aria-label', 'Tủ đồ của thầy');
    ownBox = el('div', 'qs-ward'); sec.appendChild(ownBox);
    root.parentNode.insertBefore(sec, root.nextSibling);
    renderOwn(); setInterval(renderOwn, 2000);
  }
  function drawWard(){
    var box = $('qWard'), x = xpAll(), um = unlockedMax(), worn = window.I8_OUTFIT.worn(), ready = !!(window.I8_ISO && I8_ISO.ready());
    var key = [x, spent(), Object.keys(ledger).length, worn, ready, loaded, window.I8_OUTFIT.hood()].join('|'); if(key === wardKey) return; wardKey = key; box.textContent = '';
    var nx = OUT[um + 1];
    var hd = el('div', 'wd-h'); hd.appendChild(el('b', null, 'Lộ trình trang phục'));
    hd.appendChild(el('span', null, nx ? 'Còn ' + (nx[0] - x) + ' XP để mở khoá "' + nx[1] + '"' : 'Em đã mở khoá toàn bộ trang phục! 🏔️')); box.appendChild(hd);
    if(nx){ var base = OUT[um][0], bar = el('div', 'qb wd-bar'), f = el('i'); f.style.width = Math.min(100, Math.round((x - base) / (nx[0] - base) * 100)) + '%'; bar.appendChild(f); box.appendChild(bar); }
    var grid = el('div', 'wd-g');
    OUT.forEach(function(o, i){
      var ok = i <= um, c = el('div', 'wd-c' + (ok ? '' : ' lock') + (i === worn ? ' on' : '')), th = el('div', 'wd-t');
      if(ready){ try{ var cv = thumbs[i] || (thumbs[i] = I8_ISO.thumb(i, 2, window.I8_OUTFIT.hood())); if(cv){ var cp = document.createElement('canvas'); cp.width = cv.width; cp.height = cv.height; cp.getContext('2d').drawImage(cv, 0, 0); th.appendChild(cp); } }catch(e){} }
      if(!ok) th.appendChild(el('span', 'wd-l', '🔒'));
      c.appendChild(th); c.appendChild(el('div', 'wd-n', o[1])); c.appendChild(el('div', 'wd-s', ok ? o[2] : o[0] + ' XP'));
      if(i === worn) c.appendChild(el('div', 'wd-w', 'Đang mặc')); grid.appendChild(c);
    });
    box.appendChild(grid);
    GROUPS.forEach(function(gr){
      var sh2 = el('div', 'wd-h wd-sec'); sh2.appendChild(el('b', null, gr[1])); sh2.appendChild(el('span', null, gr[2])); box.appendChild(sh2);
      var g2 = el('div', 'wd-g');
      gr[3].forEach(function(id){
        var o = spById(id); if(!o) return;
        var ok = spUnlocked(id), on = worn === id, c = el('div', 'wd-c sp' + (ok ? '' : ' lock') + (on ? ' on' : '')), th = el('div', 'wd-t');
        if(ready){ try{ var cv = thumbs[id] || (thumbs[id] = I8_ISO.thumb(id, 2, window.I8_OUTFIT.hood())); if(cv){ var cp = document.createElement('canvas'); cp.width = cv.width; cp.height = cv.height; cp.getContext('2d').drawImage(cv, 0, 0); th.appendChild(cp); } }catch(e){} }
        if(!ok) th.appendChild(el('span', 'wd-l', '🔒'));
        c.appendChild(th); c.appendChild(el('div', 'wd-n', o[1])); c.appendChild(el('div', 'wd-s', ok ? o[2] : 'Giá ' + o[0] + ' XP'));
        if(!ok){ c.appendChild(buyBtn('s' + id, o[0], o[1], function(){ window.I8_OUTFIT.setSpec(id); if(id === 41) tnStory(); if(id === 42) srStory(); if(id === 43) hkStory(); }, 'wd-b')); }
        if(ok){ var bt = el('button', 'wd-b' + (on ? ' on' : ''), on ? 'Đang mặc · cởi ra' : 'Mặc bộ này'); bt.type = 'button'; bt.addEventListener('click', function(){ window.I8_OUTFIT.setSpec(on ? 0 : id); }); c.appendChild(bt); if(id === 41){ var sb = el('button', 'wd-b', '📖 Câu chuyện'); sb.type = 'button'; sb.addEventListener('click', tnStory); c.appendChild(sb); } }
        g2.appendChild(c);
      });
      box.appendChild(g2);
    });
    if(um >= 2){
      var hr = el('div', 'wd-hood'); hr.appendChild(el('span', null, 'Màu hoodie:'));
      HOOD_C.forEach(function(c, i){ var sw = el('button', 'wd-sw' + (i === window.I8_OUTFIT.hood() ? ' on' : '')); sw.type = 'button'; sw.style.background = c; sw.setAttribute('aria-label', 'Màu hoodie ' + (i + 1)); sw.addEventListener('click', function(){ window.I8_OUTFIT.setHood(i); }); hr.appendChild(sw); });
      hr.appendChild(el('small', null, 'Áp dụng cho Hoodie và Áo choàng học giả'));
      box.appendChild(hr);
    }
  }
  var anim = true;
  try{ anim = localStorage.getItem('i8-quest-noanim') !== '1' && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }catch(e){}

  /* ---- chọn nhiệm vụ của ngày (giữ nguyên cả ngày) ---- */
  function wordsList(){ return (window.I8_WORDS || []); }
  function wordsOn(day){ return wordsList().filter(function(w){ return dayOf(w.at) === day; }).length; }
  function plan(day){
    var key = 'i8-quest-' + me + '-' + day, saved = null;
    try{ saved = JSON.parse(localStorage.getItem(key) || 'null'); }catch(e){}
    if(saved && saved.cat && saved.vocab) return saved;
    var tot = 0, i; for(i = 1; i <= 7; i++){ var d = new Date(); d.setDate(d.getDate() - i); tot += wordsOn(dkey(d)); }
    var vocab = tot / 7 < 4 ? 5 : 10;
    var cnt = { reading: 0, listening: 0, dictation: 0, writing: ess.length };
    att.forEach(function(a){ Object.keys(CATS).forEach(function(c){ if(CATS[c].test && CATS[c].test(String(a.section || ''))) cnt[c]++; }); });
    var names = Object.keys(CATS), best = names[0], seed = Math.floor(Date.now() / 86400000);
    names.forEach(function(c, k){ var cur = cnt[c], bst = cnt[best]; if(cur < bst || (cur === bst && (k + seed) % names.length === 0)) best = c; });
    saved = { cat: best, vocab: vocab }; try{ localStorage.setItem(key, JSON.stringify(saved)); }catch(e){}
    return saved;
  }
  function taskCount(cat, day){
    if(cat === 'writing') return ess.filter(function(e){ return dayOf(e.at) === day; }).length + (+sysGet(day).tk.writing | 0) + sysGet(day).ws.length;
    return att.filter(function(a){ return dayOf(a.at) === day && CATS[cat].test(String(a.section || '')); }).length + (+sysGet(day).tk[cat] | 0);
  }
  /* ---- nhiệm vụ hệ thống: tự tính từ hoạt động học thật (ôn từ, luyện tập, ngữ pháp) ---- */
  function sysKey(day){ return 'i8-sys-' + me + '-' + day; }
  function sysGet(day){ var o = null; try{ o = JSON.parse(localStorage.getItem(sysKey(day)) || 'null'); }catch(e){} o = o || {};
    function arr(v){ return Array.isArray(v) ? v : []; } var vx = o.vx || {}, rl = o.rl || {};
    return { rv: +o.rv | 0, pr: +o.pr | 0, gr: arr(o.gr), tk: (o.tk && typeof o.tk === 'object') ? o.tk : {}, gp: arr(o.gp), vx: { g: +vx.g | 0, t: +vx.t | 0 }, wl: arr(o.wl), ws: arr(o.ws), rl: { r: +rl.r | 0, l: +rl.l | 0 } }; }
  function sysSave(day, o){ try{ localStorage.setItem(sysKey(day), JSON.stringify(o)); }catch(e){} }
  function sysQuests(day){
    var c = sysGet(day), g = ledger[day + '_q_s_'];
    function got(id, v, m){ return ledger[day + '_q_s_' + id] ? m : Math.min(m, v); }
    return [
      { id: 'rv', ic: '🧠', t: 'Ôn từ vựng theo lịch', d: 'Trả lời đúng 30 từ ở phần Ôn tập trong Sổ từ vựng', cur: got('rv', c.rv, 30), max: 30, xp: 15 },
      { id: 'pr', ic: '🎯', t: 'Một vòng Luyện tập', d: 'Làm xong 1 vòng Luyện tập (Reading hoặc Listening) và đúng từ 70%', cur: got('pr', c.pr, 1), max: 1, xp: 15 },
      { id: 'pr3', ic: '🔥', t: 'Ba vòng Luyện tập', d: 'Làm xong 3 vòng Luyện tập trong ngày, mỗi vòng đúng từ 70%', cur: got('pr3', c.pr, 3), max: 3, xp: 25 },
      { id: 'rl', ic: '📖', t: 'Reading và Listening', d: 'Practice: làm xong 1 vòng Reading VÀ 1 vòng Listening, mỗi vòng đúng từ 70%', cur: got('rl', (c.rl.r > 0 ? 1 : 0) + (c.rl.l > 0 ? 1 : 0), 2), max: 2, xp: 30 },
      { id: 'vx', ic: '📚', t: 'Bài tập từ vựng: điền từ', d: 'Tự chấm bài tập từ vựng của tuần, Phần 1 đúng từ 14/20 câu', cur: got('vx', c.vx.g >= 14 ? 1 : 0, 1), max: 1, xp: 25 },
      { id: 'vt', ic: '🔤', t: 'Bài tập từ vựng: dịch câu', d: 'Trong Phần 2 (dịch), có ít nhất 5 câu được chấm là đạt', cur: got('vt', Math.min(5, c.vx.t), 5), max: 5, xp: 20 },
      { id: 'wl', ic: '🛠️', t: 'Một bài Writing tương tác', d: 'Làm xong tất cả giai đoạn của 1 bài Task 1 (Practice → Writing)', cur: got('wl', Math.min(1, c.wl.length), 1), max: 1, xp: 10 },
      { id: 'ws1', ic: '📝', t: 'Viết & tự chấm 1 bài', d: 'Viết ít nhất 100 từ, nhắc đủ ít nhất nửa số ý trong hình, rồi bấm Tự chấm bài', cur: got('ws1', Math.min(1, c.ws.length), 1), max: 1, xp: 25 },
      { id: 'ws3', ic: '✍️', t: 'Viết nhiều bài', d: 'Viết & tự chấm 3 bài Task 1 khác nhau trong ngày (mỗi bài ≥100 từ, đủ ý)', cur: got('ws3', Math.min(3, c.ws.length), 3), max: 3, xp: 50 }
    ];
  }
  window.addEventListener('i8:sysact', function(ev){
    var d = ev.detail || {}; if(!me || !loaded || ownerMode) return;
    var day = dkey(), c = sysGet(day);
    if(d.k === 'review'){ if(!d.ok) return; c.rv++; }
    else if(d.k === 'practice'){ if(!(d.n >= 5) || d.ok < 0.7 * d.n) return; c.pr++; if(d.t === 'r') c.rl.r++; else if(d.t === 'l') c.rl.l++; }
    else if(d.k === 'vocabex'){ c.vx.g = Math.max(c.vx.g, +d.g | 0); c.vx.t = Math.max(c.vx.t, +d.t | 0); }
    else if(d.k === 'wlesson'){ var wl = String(d.id || ''); if(!wl || c.wl.indexOf(wl) >= 0) return; c.wl.push(wl); }
    else if(d.k === 'wself'){ var wsid = String(d.id || ''); if(!d.ok || !wsid || c.ws.indexOf(wsid) >= 0) return; c.ws.push(wsid); }
    else if(d.k === 'task'){ if(!CATS[d.cat]) return; c.tk[d.cat] = (+c.tk[d.cat] | 0) + 1; }
    else if(d.k === 'grammar'){ var id = String(d.id || 'g'); if(c.gr.indexOf(id) < 0) c.gr.push(id); else return; }
    else return;
    sysSave(day, c); refresh();
  });
  window.I8_SYSQ = function(){ var day = dkey(); return sysQuests(day).map(function(q){ return { id: q.id, ic: q.ic, t: q.t, d: q.d, xp: q.xp, cur: q.cur, max: q.max, done: q.cur >= q.max }; }); };
  function entriesOf(day, pre){ return Object.keys(ledger).map(function(k){ return ledger[k]; }).filter(function(x){ return x.day === day && (!pre || String(x.code).indexOf(pre) === 0); }); }
  function quests(day){
    var pl = plan(day), c = CATS[pl.cat];
    var fs = entriesOf(day, 'f').filter(function(x){ return (+x.min || 0) >= VALID_MIN; }).length;
    function got(id, v, m){ return ledger[day + '_q_' + id] ? m : v; }
    return [
      { id: 'focus', ic: '⏱️', t: 'Một phiên Focus trọn vẹn', d: 'Hoàn thành 1 phiên Focus từ ' + VALID_MIN + ' phút (đồng hồ chỉ tính khi em thật sự ở trên trang)', cur: got('focus', Math.min(1, fs), 1), max: 1, xp: XP_Q.focus },
      { id: 'vocab', ic: '🔤', t: 'Học ' + pl.vocab + ' từ mới', d: 'Thêm ' + pl.vocab + ' từ vào sổ từ vựng hôm nay', cur: got('vocab', Math.min(pl.vocab, wordsOn(day)), pl.vocab), max: pl.vocab, xp: XP_Q.vocab },
      { id: 'task', ic: c.ic, t: c.t, d: c.d, cur: got('task', Math.min(1, taskCount(pl.cat, day)), 1), max: 1, xp: XP_Q.task }
    ];
  }

  /* ---- sổ XP ---- */
  function xpOn(day){ return entriesOf(day).reduce(function(a, x){ return a + (+x.xp || 0); }, 0); }
  function xpAll(){ return Object.keys(ledger).reduce(function(a, k){ return a + (+ledger[k].xp || 0); }, 0); }
  /* XP mua đồ: XP tổng (xpAll) chỉ tăng, còn XP dùng được = tổng − đã tiêu. Mua rồi là sở hữu vĩnh viễn */
  /* mốc tuần/tháng theo giờ Việt Nam (Asia/Saigon): tuần bắt đầu thứ Hai */
  function vnToday(){ try{ return new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Saigon' }); }catch(e){ return dkey(); } }
  function vnWeekStart(t){ var a = t.split('-'), d = new Date(Date.UTC(+a[0], +a[1] - 1, +a[2])), w = (d.getUTCDay() + 6) % 7; d.setUTCDate(d.getUTCDate() - w); return d.toISOString().slice(0, 10); }
  function xpSince(from){ return Object.keys(ledger).reduce(function(a, k){ var e = ledger[k]; return a + ((e.day >= from && (+e.xp || 0) > 0) ? +e.xp : 0); }, 0); }
  function vnShift(t, n){ var a = t.split('-'), d = new Date(Date.UTC(+a[0], +a[1] - 1, +a[2])); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  function xpWeeks(){ var o = {}; Object.keys(ledger).forEach(function(k){ var e = ledger[k]; if(e.day && (+e.xp || 0) > 0) o[vnWeekStart(e.day)] = 1; }); return Object.keys(o).length; }
  function xpStat(){ var t = vnToday(), x = xpAll(), um = unlockedMax(x), nx = OUT[um + 1], ws = vnWeekStart(t), pw = vnShift(ws, -7); return { d: t, a: x, l: Object.keys(ledger).reduce(function(a, k){ var e = ledger[k]; return a + ((e.day >= pw && e.day < ws && (+e.xp || 0) > 0) ? +e.xp : 0); }, 0), nw: xpWeeks(), w: xpSince(vnWeekStart(t)), m: xpSince(t.slice(0, 8) + '01'), lv: um, name: OUT[um][1], base: OUT[um][0], next: nx ? nx[0] : 0, loaded: loaded }; }
  window.I8_XPSTAT = { get: xpStat, levels: function(){ return OUT.map(function(o){ return [o[0], o[1]]; }); } };
  function spent(){ return Object.keys(ledger).reduce(function(a, k){ var e = ledger[k]; return a + (/^(buy|pk|guc)_/.test(String(e.code || '')) && !pkIn(e) ? (+e.cost || 0) : 0); }, 0); }
  /* trận PK đã nằm trong dòng gộp của ngày đó (pkFold bên dưới) thì không tính lần nữa */
  function pkIn(e){ var c = String(e.code || ''), t; if(c.indexOf('pk_') !== 0 || c === 'pk_sum') return false; t = ledger[e.day + '_pk_sum']; return !!(t && t.ids && t.ids.indexOf(c.slice(3)) >= 0); }
  function bal(){ return Math.max(0, xpAll() - spent()); }
  function owned(k){ if(ownerMode) return true; return Object.keys(ledger).some(function(x){ return ledger[x].code === 'buy_' + k; }); }
  function buy(k, cost, label, done){
    var day = dkey(), code = 'buy_' + k, lid = day + '_' + code;
    if(!db || !me || !loaded || owned(k) || inflight[lid] || bal() < cost) return;
    inflight[lid] = 1; var doc = { day: day, code: code, xp: 0, cost: cost, at: new Date().toISOString() };
    Promise.resolve(db.collection('books/' + me + '/xp').doc(lid).set(doc)).then(function(){
      ledger[lid] = doc; ledV++; delete inflight[lid]; toast('🛍️', 'Đã mua ' + label + ' (−' + cost + ' XP)'); wardKey = ''; if(done) done(); try{ window.dispatchEvent(new Event('i8:outfit')); }catch(e){} render();
    }, function(){ delete inflight[lid]; });
  }
  /* mua cho cửa hàng 3D: trả về true khi mua xong */
  function buyP(k, cost, label, done){ return new Promise(function(ok){ if(ownerMode || !loaded || owned(k) || bal() < cost){ ok(false); return; } var t = setTimeout(function(){ ok(owned(k)); }, 12000); buy(k, cost, label, function(){ clearTimeout(t); if(done) done(); ok(true); }); }); }
  function buyBtn(k, cost, label, done, cls){
    var ok = bal() >= cost, b = el('button', cls || 'fs-btn', ok ? '🛍️ Mua · ' + cost + ' XP' : '🔒 Cần ' + cost + ' XP (còn thiếu ' + (cost - bal()) + ')'); b.type = 'button'; b.disabled = !ok;
    b.addEventListener('click', function(){ if(b.dataset.arm){ buy(k, cost, label, done); return; } b.dataset.arm = '1'; b.textContent = 'Bấm lần nữa để trừ ' + cost + ' XP'; setTimeout(function(){ if(b.isConnected){ delete b.dataset.arm; b.textContent = '🛍️ Mua · ' + cost + ' XP'; } }, 3500); });
    return b;
  }
  function award(code, xp, extra, label){
    var day = dkey(), id = day + '_' + code;
    if(!db || !me || !loaded || ledger[id] || inflight[id] || xp <= 0) return;
    inflight[id] = 1;
    var doc = Object.assign({ day: day, code: code, xp: xp, at: new Date().toISOString() }, extra || {});
    var umBefore = unlockedMax();
    Promise.resolve(db.collection('books/' + me + '/xp').doc(id).set(doc)).then(function(){
      ledger[id] = doc; ledV++; delete inflight[id]; xpToast(xp, label); popCard(); try{ window.dispatchEvent(new CustomEvent('i8:award', { detail: { code: code, xp: xp, label: label || '' } })); }catch(e){} var umAfter = unlockedMax(); if(umAfter > umBefore){ setTimeout(function(){ toast('🎁', 'Mở khoá trang phục: ' + OUT[umAfter][1]); }, 1800); try{ window.dispatchEvent(new Event('i8:outfit')); }catch(e){} wardKey = ''; } render(); if(/^(q_|bonus|f)/.test(code)){ try{ window.I8_ISO && I8_ISO.ready() && I8_ISO.celebrate(); }catch(e){} }
    }, function(){ delete inflight[id]; });
  }
  /* thưởng XP theo mã riêng (Line Graph, Body…); trả về true nếu thật sự ghi được */
  window.I8_XPAWARD = function(code, xp, extra, label){ var id = dkey() + '_' + code; if(!db || !me || !loaded || ledger[id] || inflight[id] || !(xp > 0)) return false; award(code, xp, extra, label); return true; };
  /* nhiều phần thưởng tới cùng lúc: gộp thành một lời báo. Đang ở màn hình kết quả của 100 bài thì phần thưởng hiện ngay tại đó */
  var tq = [], tqT = 0;
  function xpToast(xp, label){
    if(window.I8_KHO && I8_KHO.scoring && I8_KHO.scoring()) return;
    tq.push([xp, label || '']); clearTimeout(tqT);
    tqT = setTimeout(function(){
      var L = tq, s = 0, n = []; tq = []; L.forEach(function(x){ s += x[0]; if(x[1] && n.indexOf(x[1]) < 0) n.push(x[1]); });
      toast('+' + s + ' XP', n.slice(0, 2).join(' · ') + (n.length > 2 ? ' · và ' + (n.length - 2) + ' việc nữa' : ''));
    }, 350);
  }
  function toast(big, msg){
    var t = el('div', 'qs-toast'); var b = el('b', null, big); t.appendChild(b); t.appendChild(document.createTextNode('  ' + msg));
    t.setAttribute('role', 'status'); document.body.appendChild(t); try{ window.I8_SND && I8_SND.sfx(big === '🎁' ? 'unlock' : 'coin'); }catch(e){}
    setTimeout(function(){ t.classList.add('out'); }, 2600); setTimeout(function(){ t.remove(); }, 3100);
  }
  /* cổng cho js/kho-quests.js: đọc sổ XP và trao thưởng. ready() chỉ đúng khi đã tải đủ sổ, để việc thưởng một lần không bị thưởng lại */
  window.I8_LED = { ready: function(){ return !!(loaded && ledFull && db && me && !ownerMode); }, ver: function(){ return ledV; }, me: function(){ return me || ''; }, today: dkey, monday: vnWeekStart,
    rows: function(){ return Object.keys(ledger).map(function(k){ return ledger[k]; }); }, award: award, bal: bal,
    /* cộng dồn vào một dòng mỗi ngày (Lớp mất gốc): nhiều màn trong ngày vẫn chỉ là một mục trong kho dữ liệu. dem: các mục đếm thêm 1 */
    add: function(code, xp, dem, label){ var day = dkey(), id = day + '_' + code, o = ledger[id] || {}; if(!(loaded && ledFull && db && me && !ownerMode) || !(xp > 0)) return false; var doc = Object.assign({}, o, { day: day, code: code, xp: (+o.xp || 0) + Math.round(xp), n: (+o.n || 0) + 1, at: new Date().toISOString() }); (dem || []).forEach(function(k){ doc[k] = (+o[k] || 0) + 1; }); ledger[id] = doc; ledV++; gucQ = gucQ.then(function(){ return db.collection('books/' + me + '/xp').doc(id).set(ledger[id]); }).catch(function(){}); popCard(); render(); try{ window.dispatchEvent(new CustomEvent('i8:award', { detail: { code: code, xp: xp, label: label || '' } })); window.dispatchEvent(new Event('i8:xp')); }catch(e){} return true; }, all: xpAll, on: xpOn,
    dayq: function(){ if(!loaded || ownerMode) return []; var day = dkey(); return quests(day).map(function(q){ q.key = 'q_' + q.id; return q; }).concat(sysQuests(day)); } };
  /* PK cược XP: mỗi trận là một dòng sổ pk_<mã trận>. xp luôn bằng 0 nên cấp độ và bảng xếp hạng không đổi; chỉ ví XP mua đồ thay đổi:
     cost dương là đã trừ (đang giữ cược hoặc thua), âm là được cộng (thắng), 0 là hòa hoặc trả lại. r: ? đang đấu, w thắng, l thua, d hòa */
  var pkMine = {};
  function pkRows(){ return Object.keys(ledger).map(function(k){ return ledger[k]; }).filter(function(e){ return String(e.code || '').indexOf('pk_') === 0; }); }
  function pkSave(id, doc){ var lid = doc.day + '_pk_' + id; ledger[lid] = doc; pkMine[id] = doc; ledV++; render(); return Promise.resolve(db.collection('books/' + me + '/xp').doc(lid).set(doc)); }
  /* Chiêu chọc bạn trong lớp 3D (js/class3d-ko.js): mỗi chiêu 500 XP, mua một lần dùng mãi, dòng sổ buy_c<số>. Thứ tự phải trùng bảng SK bên đó */
  var CHG = 500, CHL = [['❄️', 'Cục tuyết', 'Ném cục tuyết vào bạn'], ['🍰', 'Bánh kem', 'Úp bánh kem vào mặt bạn'], ['🍌', 'Vỏ chuối', 'Bạn giẫm vỏ chuối, té ngửa'], ['💃', 'Bắt nhảy', 'Bạn nhảy múa không dừng được'], ['🎈', 'Đầu to', 'Đầu bạn phình to 8 giây'], ['🐜', 'Tí hon', 'Bạn nhỏ xíu trong 8 giây'], ['🧊', 'Đông đá', 'Bạn đứng im trong khối băng'], ['🌪️', 'Lốc xoáy', 'Lốc cuốn bạn quay mòng mòng'], ['🫧', 'Bóng bay', 'Bạn phồng lên, bay rồi nổ'], ['⚡', 'Sét đánh', 'Sét đánh bạn đen thui'], ['📕', 'Sách rơi', 'Sách IELTS khổng lồ rơi trúng đầu'], ['🐔', 'Hoá gà', 'Biến bạn thành con gà']];
  window.I8_CHIEU = { price: CHG, own: function(i){ return owned('c' + (i | 0)); }, open: function(i){ sgOpen('ch', i); }, /* cho cửa hàng 3D */ list: function(){ return CHL.map(function(r){ return { e: r[0], n: r[1], d: r[2] }; }); }, buy: function(i){ i = i | 0; return CHL[i] ? buyP('c' + i, CHG, CHL[i][1]) : Promise.resolve(false); } };
  /* Bị đánh gục nhiều lần liền trong lớp 3D thì mất 1 hoặc 2 XP (js/class3d-ko.js). Mỗi ngày một dòng guc_ngay, nhiều nhất 6 XP, không bao giờ âm */
  var gucQ = Promise.resolve();
  window.I8_KOX = { lose: function(n){ try{
    if(!I8_PKX.ready()) return 0; var day = dkey(), id = day + '_guc_ngay', o = ledger[id] || {}, c = +o.cost || 0, x = Math.min(n | 0, 6 - c, Math.floor(bal())); if(!(x > 0)) return 0;
    var doc = { day: day, code: 'guc_ngay', xp: 0, cost: c + x, n: (+o.n || 0) + 1, at: new Date().toISOString() }; ledger[id] = doc; ledV++;
    gucQ = gucQ.then(function(){ return db.collection('books/' + me + '/xp').doc(id).set(doc); }).catch(function(){ if(ledger[id] === doc){ if(o.code) ledger[id] = o; else delete ledger[id]; ledV++; } }); popCard(); return x;
  }catch(e){ return 0; } } };
  window.I8_PKX = {
    ready: function(){ return !!(loaded && ledFull && db && me && !ownerMode); }, bal: bal, me: function(){ return me || ''; },
    hold: function(id, st, op){ if(!this.ready() || !(st > 0) || bal() < st) return Promise.reject(new Error('xp')); var doc = { day: dkey(), code: 'pk_' + id, xp: 0, cost: st, st: st, r: '?', op: String(op && op.u || ''), on: String(op && op.n || '').slice(0, 40), at: new Date().toISOString() }; return pkSave(id, doc).catch(function(e){ delete ledger[doc.day + '_pk_' + id]; ledV++; throw e; }); },
    done: function(id, r, x){ var e = pkMine[id] || pkRows().filter(function(q){ return q.code === 'pk_' + id; })[0]; if(!e) return bal(); if(e.r === '?') try{ window.dispatchEvent(new CustomEvent('i8:pkend', { detail: { r: r, on: e.on, st: e.st } })); }catch(z){} var doc = Object.assign({}, e, { r: r, cost: r === 'w' ? -e.st : r === 'l' ? e.st : 0 }, x || {}); pkSave(id, doc).catch(function(){ setTimeout(function(){ pkSave(id, doc).catch(function(){}); }, 4000); }); return bal(); },
    stuck: function(){ return pkRows().filter(function(e){ return e.r === '?' && !pkMine[String(e.code).slice(3)] && Date.now() - new Date(e.at).getTime() > 12 * 60000; }); }
  };
  /* Đấu trường Chuông Vàng, trận có thưởng do Thầy mở. Hạng nhất nhận một phiếu chọn skin (dòng bell_<mã trận>, sk: 1), dùng phiếu thì bộ đó ghi vào sổ như đã mua với giá 0.
     Hạng nhì 1000 XP, hạng ba 500 XP; hạng nhất đã có đủ mọi bộ thì nhận 2000 XP. Mỗi trận một dòng nên không nhận hai lần được */
  var BELLXP = { 1: 2000, 2: 1000, 3: 500, 4: 500, 5: 500 }; /* 4: bứt phá nhiều hạng nhất, 5: vé may mắn */
  function bellRows(f){ return Object.keys(ledger).map(function(k){ return ledger[k]; }).filter(f).length; }
  window.I8_BELLX = {
    ready: function(){ return I8_PKX.ready(); }, skins: function(){ return I8_OUTFIT.sale().filter(function(r){ return !r.own; }); },
    left: function(){ return this.ready() ? Math.max(0, bellRows(function(e){ return e.sk === 1 && String(e.code).indexOf('bell_') === 0; }) - bellRows(function(e){ return e.bell === 1 && String(e.code).indexOf('buy_s') === 0; })) : 0; },
    win: function(rank, gid){
      var code = 'bell_' + String(gid).replace(/[^\w-]/g, '').slice(0, 40); if(!this.ready() || !BELLXP[rank] || bellRows(function(e){ return e.code === code; })) return 0;
      if(rank !== 1 || !this.skins().length){ award(code, BELLXP[rank], { r: rank }, 'Rung Chuông Vàng, ' + (rank === 4 ? 'bứt phá' : rank === 5 ? 'vé may mắn' : 'hạng ' + rank)); return rank; }
      var lid = dkey() + '_' + code, doc = { day: dkey(), code: code, xp: 0, sk: 1, r: 1, at: new Date().toISOString() }, ref = db.collection('books/' + me + '/xp').doc(lid); ledger[lid] = doc; ledV++;
      Promise.resolve(ref.set(doc)).catch(function(){ setTimeout(function(){ Promise.resolve(ref.set(doc)).catch(function(){ delete ledger[lid]; ledV++; }); }, 4000); }); return 1;
    },
    pick: function(id){
      var k = 's' + (id | 0), r = I8_OUTFIT.sale().filter(function(x){ return x.id === id; })[0], lid = dkey() + '_buy_' + k; if(!r || !this.left() || owned(k) || inflight[lid]) return Promise.resolve(false);
      inflight[lid] = 1; var doc = { day: dkey(), code: 'buy_' + k, xp: 0, cost: 0, bell: 1, at: new Date().toISOString() };
      return Promise.resolve(db.collection('books/' + me + '/xp').doc(lid).set(doc)).then(function(){ ledger[lid] = doc; ledV++; delete inflight[lid]; I8_OUTFIT.setSpec(id); return true; }, function(){ delete inflight[lid]; return false; });
    }
  };
  /* cược bao nhiêu trận cũng được, nên sổ của những ngày đã qua gộp lại còn một dòng pk_sum mỗi ngày, để kho dữ liệu của lớp (tối đa 25.000 mục) không đầy dần.
     Dòng gộp ghi mã từng trận: lỡ tắt máy lúc đang dọn thì lần sau dọn tiếp, số XP không bị tính hai lần */
  function pkFold(){
    if(!I8_PKX.ready()) return Promise.resolve(0); var old = vnShift(dkey(), -1), by = {}, col = db.collection('books/' + me + '/xp');
    pkRows().forEach(function(e){ if(e.day < old && e.code !== 'pk_sum' && e.r !== '?') (by[e.day] = by[e.day] || []).push(e); });
    var days = Object.keys(by).filter(function(d){ return by[d].length > 1 || ledger[d + '_pk_sum']; }).sort().slice(0, 3);
    return days.reduce(function(p, d){ return p.then(function(n){
      var k = d + '_pk_sum', o = ledger[k] || {}, t = { day: d, code: 'pk_sum', xp: 0, cost: +o.cost || 0, w: +o.w || 0, l: +o.l || 0, d: +o.d || 0, ids: (o.ids || []).slice(), at: new Date().toISOString() };
      by[d].forEach(function(e){ var id = e.code.slice(3); if(t.ids.indexOf(id) >= 0) return; t.ids.push(id); t.cost += +e.cost || 0; if(t[e.r] >= 0) t[e.r]++; });
      return Promise.resolve(col.doc(k).set(t)).then(function(){ ledger[k] = t; ledV++; return Promise.all(by[d].map(function(e){ var id = d + '_' + e.code; return Promise.resolve(col.doc(id).delete()).then(function(){ delete ledger[id]; }); })); }).then(function(){ ledV++; return n + by[d].length; });
    }); }, Promise.resolve(0)).catch(function(){ return -1; });
  }
  I8_PKX.fold = pkFold; (function(){ var once = 0; window.addEventListener('i8:xp', function(){ if(once || !ledFull) return; once = 1; setTimeout(pkFold, 25000); }); })();
  function popCard(){ if(!anim) return; root.classList.remove('qs-pop'); void root.offsetWidth; root.classList.add('qs-pop'); }

  /* ---- Focus: chỉ thưởng khi đồng hồ đã đếm đủ giờ thật ---- */
  window.addEventListener('i8:focusdone', function(ev){
    var d = ev.detail || {}; if(!d.day || d.day !== dkey()) return;
    var min = Math.max(0, Math.min(60, +d.min || 0)); if(min < MIN_ANY || !loaded) return;
    var done = entriesOf(d.day, 'f'), sumMin = done.reduce(function(a, x){ return a + (+x.min || 0); }, 0) + min;
    if((+d.verified || 0) < 0.8 * sumMin * 60) return;           // giờ đo được phải đủ ≥80% tổng phút các phiên
    var gained = done.reduce(function(a, x){ return a + (+x.xp || 0); }, 0);
    var xp = Math.min(min, Math.max(0, FOCUS_CAP - gained)); if(xp <= 0) return;
    award('f' + (done.length + 1), xp, { min: min }, 'Xong 1 phiên Focus ' + min + ' phút');
  });

  /* ---- kế hoạch tự đặt (bảng đen "Mục tiêu hôm nay"): xong càng nhiều, XP càng nhiều ---- */
  var SELF_MIN_AGE = 10 * 60000, SELF_MIN_STUDY = 10;           // mục tiêu phải đặt trước ≥10 phút; mỗi mục tiêu cần ≥10 phút học đã xác thực
  function selfXp(k){ return 4 + 2 * k; }                       // mục tiêu thứ 1, 2, 3… = 6, 8, 10, 12, 14, 16 XP
  function selfPlan(){
    var G = window.I8_GOALS ? window.I8_GOALS() : { day: '', items: [] }, day = dkey(); if(G.day !== day) return { planned: 0, ok: 0, allowed: 0, xp: 0, done: 0 };
    var planned = G.items.filter(function(x){ return x.t; }), valid = planned.filter(function(x){ return x.d && x.dt && x.at && String(x.t).trim().length >= 6 && /\S+\s+\S+/.test(String(x.t).trim()) && x.dt - x.at >= SELF_MIN_AGE; });
    valid.sort(function(a, b){ return a.dt - b.dt; });
    var vm = Math.floor(((window.I8_ROOMSTAT && I8_ROOMSTAT().verified) || 0) / 60), allowed = Math.min(valid.length, Math.floor(vm / SELF_MIN_STUDY));
    var xp = 0; Object.keys(ledger).forEach(function(k){ var e = ledger[k]; if(e.day === day && /^g/.test(e.code)) xp += +e.xp || 0; });
    return { planned: planned.length, done: planned.filter(function(x){ return x.d; }).length, ok: valid.length, allowed: allowed, valid: valid, xp: xp };
  }
  function checkSelf(){
    var sp = selfPlan(); if(!sp.valid) return;
    for(var k = 1; k <= Math.min(sp.allowed, 6); k++) award('g' + k, selfXp(k), { t: String(sp.valid[k - 1].t).slice(0, 60) }, 'Hoàn thành mục tiêu tự đặt');
    if(sp.planned >= 3 && sp.allowed >= sp.planned) award('gbonus', 10, {}, 'Làm xong cả kế hoạch tự đặt!');
  }
  window.addEventListener('i8:goals', function(){ render(); checkSelf(); });

  /* ---- chấm tiến độ, tự trao thưởng ---- */
  function check(){
    if(!loaded || !db || !me) return;
    var day = dkey(), qs = quests(day);
    qs.forEach(function(q){ if(q.cur >= q.max) award('q_' + q.id, q.xp, {}, 'Hoàn thành: ' + q.t); });
    if(qs.every(function(q){ return ledger[day + '_q_' + q.id]; })) award('bonus', XP_BONUS, {}, 'Xong cả 3 nhiệm vụ hôm nay!');
    var v = (window.I8_ROOMSTAT && window.I8_ROOMSTAT().verified) || 0;
    MILE.forEach(function(m){ if(v >= m[0] * 60) award('m' + m[0], m[1], {}, 'Mốc: ' + m[2]); });
    sysQuests(day).forEach(function(q){ if(q.cur >= q.max) award('q_s_' + q.id, q.xp, {}, 'Nhiệm vụ: ' + q.t); });
    checkSelf();
  }

  /* ---- vẽ ---- */
  function histDays(){
    var by = {}; Object.keys(ledger).forEach(function(k){ var x = ledger[k]; if(!x.day) return; var o = by[x.day] || (by[x.day] = { q: 0, xp: 0, min: 0 }); o.xp += +x.xp || 0; if(/^q_(?!s_)/.test(x.code)) o.q++; if(/^f/.test(x.code)) o.min += +x.min || 0; });
    return Object.keys(by).sort().reverse().slice(0, 14).map(function(d){ return [d, by[d]]; });
  }
  function render(){
    var day = dkey(), qs = quests(day), done = 0;
    $('qXpToday').textContent = xpOn(day); $('qXpAll').textContent = xpAll();
    var list = $('qList'); list.textContent = '';
    qs.forEach(function(q){
      var ok = q.cur >= q.max; if(ok) done++;
      var row = el('div', 'qs-q' + (ok ? ' done' : '')), ic = el('div', 'qi', ok ? '✓' : q.ic), mid = el('div'), r = el('div', 'qx', '+' + q.xp + ' XP');
      mid.appendChild(el('div', 'qt', q.t)); mid.appendChild(el('div', 'qd', q.d));
      var bar = el('div', 'qb'), fill = el('i'); fill.style.width = Math.round(q.cur / q.max * 100) + '%'; bar.appendChild(fill); mid.appendChild(bar);
      r.appendChild(el('small', null, ok ? 'Đã nhận' : q.cur + '/' + q.max));
      row.appendChild(ic); row.appendChild(mid); row.appendChild(r); list.appendChild(row);
    });
    var rs = window.I8_ROOMSTAT ? window.I8_ROOMSTAT() : { verified: 0, streak: 0 };
    var tasks = att.filter(function(a){ return dayOf(a.at) === day; }).length + ess.filter(function(a){ return dayOf(a.at) === day; }).length;
    var st = $('qStats'); st.textContent = '';
    [[Math.floor(rs.verified / 60) + ' phút', 'Giờ học đã xác thực'], [tasks, 'Bài đã làm'], [xpOn(day), 'XP hôm nay'], [rs.streak + ' ngày', 'Chuỗi ngày học'], [done + '/3', 'Nhiệm vụ']].forEach(function(s){
      var c = el('div', 'qs-s'); c.appendChild(el('b', null, String(s[0]))); c.appendChild(el('span', null, s[1])); st.appendChild(c);
    });
    var sh = el('div', 'qs-sys-h', 'Nhiệm vụ hệ thống · tự tính khi em học'); list.appendChild(sh);
    sysQuests(day).forEach(function(q){
      var ok = q.cur >= q.max, row = el('div', 'qs-q qs-sys' + (ok ? ' done' : '')), ic = el('div', 'qi', ok ? '✓' : q.ic), mid = el('div'), r = el('div', 'qx', '+' + q.xp + ' XP');
      mid.appendChild(el('div', 'qt', q.t)); mid.appendChild(el('div', 'qd', q.d));
      var bar = el('div', 'qb'), fill = el('i'); fill.style.width = Math.round(q.cur / q.max * 100) + '%'; bar.appendChild(fill); mid.appendChild(bar);
      r.appendChild(el('small', null, ok ? 'Đã nhận' : q.cur + '/' + q.max));
      row.appendChild(ic); row.appendChild(mid); row.appendChild(r); list.appendChild(row);
    });
    var sp = selfPlan(), sr = el('div', 'qs-q' + (sp.planned && sp.allowed >= sp.planned && sp.planned >= 3 ? ' done' : '')), si = el('div', 'qi', '🗒️'), sm = el('div');
    sm.appendChild(el('div', 'qt', 'Kế hoạch của em (tự đặt trên bảng đen)')); sm.appendChild(el('div', 'qd', !sp.planned ? 'Viết mục tiêu của riêng em lên bảng đen ở trên. Xong mỗi mục tiêu được thưởng, xong càng nhiều thưởng càng nhiều (6, 8, 10, 12… XP).' : 'Đã xong ' + sp.done + '/' + sp.planned + ' mục tiêu · được tính ' + sp.allowed + '. Mỗi mục tiêu cần đặt trước 10 phút và có thêm 10 phút học đã xác thực.'));
    var sb = el('div', 'qb'), sf = el('i'); sf.style.width = (sp.planned ? Math.round(Math.min(sp.allowed, sp.planned) / sp.planned * 100) : 0) + '%'; sb.appendChild(sf); sm.appendChild(sb);
    var sx = el('div', 'qx', '+' + sp.xp + ' XP'); sx.appendChild(el('small', null, 'đã nhận hôm nay'));
    sr.appendChild(si); sr.appendChild(sm); sr.appendChild(sx); list.appendChild(sr);
    var hb = $('qHistBox'); if(!hb.hidden){
      hb.textContent = ''; var hd = histDays();
      if(!hd.length) hb.appendChild(el('p', 'qs-d', 'Chưa có ngày nào hoàn thành nhiệm vụ. Bắt đầu từ hôm nay nhé!'));
      hd.forEach(function(h){ var r = el('div', 'qs-h'); r.appendChild(el('span', null, h[0].slice(8) + '/' + h[0].slice(5, 7))); r.appendChild(el('span', 'dots', '●'.repeat(Math.min(3, h[1].q)) + '○'.repeat(3 - Math.min(3, h[1].q)))); r.appendChild(el('span', null, h[1].xp + ' XP' + (h[1].min ? ' · ' + h[1].min + ' phút' : ''))); hb.appendChild(r); });
    }
    drawWard();
    try{ if(sgOv && !sgOv.hidden && sgTab === 'ci') sgRender(); }catch(e){}
    root.classList.toggle('qs-noanim', !anim);
    try{ window.dispatchEvent(new Event('i8:quests')); }catch(e){}
  }

  $('qHist').addEventListener('click', function(){ var hb = $('qHistBox'); hb.hidden = !hb.hidden; this.setAttribute('aria-expanded', String(!hb.hidden)); render(); });
  var cb = $('qAnim'); cb.checked = anim;
  cb.addEventListener('change', function(){ anim = cb.checked; try{ localStorage.setItem('i8-quest-noanim', anim ? '0' : '1'); }catch(e){} render(); });
  function refresh(){ render(); check(); }
  window.addEventListener('i8:words', refresh);
  window.addEventListener('i8:submitted', function(){ setTimeout(refresh, 1200); });
  setInterval(function(){ if(!document.hidden && loaded) refresh(); }, 15000);

  window.CLS_AUTH.then(function(a){
    if(a && a.isOwner){ if(a.db){ pdb = a.db; pdbId = a.myId || ''; } ownerInit(); loadPrices(); return; }
    if(!a || !a.db || !a.myId) return;
    db = a.db; me = a.myId; pdb = db; root.hidden = false; loadPrices(); setInterval(loadPrices, 90000);
    function live(name, n, set){ try{ db.collection('books/' + me + '/' + name).orderBy('at', 'desc').limit(n).onSnapshot(function(s){ set(s.docs.map(function(d){ return d.data() || {}; })); refresh(); }, function(){}); }catch(e){} }
    live('attempts', 80, function(x){ att = x; }); live('essays', 40, function(x){ ess = x; });
    try{
      /* sổ XP: 1000 lượt mới nhất theo dõi trực tiếp, lượt cũ hơn tải thêm từng đợt (tổng XP không bị hụt khi quá 1000 lượt) */
      var xpOld = {}, xpCut = null, xpBusy = false;
      function xpOlder(cut){
        if(xpBusy) return; xpBusy = true; var acc = {}, pages = 0;
        (function next(c){
          Promise.resolve(db.collection('books/' + me + '/xp').where('at', '<=', c).orderBy('at', 'desc').limit(1000).get()).then(function(sn){
            sn.docs.forEach(function(d){ acc[d.id] = d.data() || {}; }); pages++;
            var nc = sn.docs.length ? (sn.docs[sn.docs.length - 1].data() || {}).at : c;
            if(sn.docs.length >= 1000 && pages < 40 && nc !== c) next(nc);
            else { xpBusy = false; xpOld = acc; xpCut = cut; Object.keys(acc).forEach(function(k){ if(!ledger[k]) ledger[k] = acc[k]; }); ledFull = true; ledV++; refresh(); try{ window.dispatchEvent(new Event('i8:xp')); }catch(e){} }
          }, function(){ xpBusy = false; setTimeout(function(){ xpOlder(cut); }, 8000); });
        })(cut);
      }
      db.collection('books/' + me + '/xp').orderBy('at', 'desc').limit(1000).onSnapshot(function(s){
        var m = {}; s.docs.forEach(function(d){ var x = d.data() || {}; m[d.id] = x; });
        if(s.docs.length >= 1000){ var c0 = (s.docs[s.docs.length - 1].data() || {}).at; if(c0 && c0 !== xpCut) xpOlder(c0); }
        Object.keys(xpOld).forEach(function(k){ if(!m[k]) m[k] = xpOld[k]; });
        Object.keys(ledger).forEach(function(k){ if(!m[k]) m[k] = ledger[k]; });  // giữ bản vừa ghi tại máy
        var dau = !loaded, tam = dau ? cachedOutfit() : 0; ledger = m; loaded = true; ledV++; if(s.docs.length < 1000) ledFull = true; refresh(); if(dau && window.I8_OUTFIT.worn() !== tam) try{ window.dispatchEvent(new Event('i8:outfit')); }catch(e){} try{ window.dispatchEvent(new Event('i8:xp')); }catch(e){}
        /* quà XP thầy tặng (code gift_*): báo cho em đúng một lần trên máy này */
        try{
          var gk = 'i8-gift-seen-' + me, seen = JSON.parse(localStorage.getItem(gk) || '[]'), fresh = [];
          Object.keys(m).forEach(function(k){ var x = m[k]; if(x && x.by === 'teacher' && /^gift_/.test(String(x.code)) && (+x.xp || 0) > 0 && seen.indexOf(k) < 0) fresh.push(k); });
          if(fresh.length){
            localStorage.setItem(gk, JSON.stringify(seen.concat(fresh).slice(-100)));
            fresh.forEach(function(k, i){ var x = m[k]; setTimeout(function(){ toast('🎁', 'Thầy tặng em +' + (+x.xp || 0) + ' XP' + (x.reason ? ': ' + String(x.reason).slice(0, 80) : '')); }, 1200 + i * 2500); });
          }
        }catch(e){}
      }, function(){ loaded = false; root.hidden = true; });
    }catch(e){ root.hidden = true; }
    render();
  });

  /* ---- Sàn diễn thời trang + điểm danh hằng ngày (bấm vào bục / bảng ở góc phải phòng nghỉ) ---- */
  var CI_XP = 2, CI_GIFT = 10, sgOv = null, sgTab = 'skin', sgSel = -1, sgTh = {};
  function ciOn(d){ return !!ledger[dkey(d) + '_ci']; }
  function ciStreak(){ var d = new Date(), n = 0; if(!ciOn(d)) d.setDate(d.getDate() - 1); while(n < 400 && ciOn(d)){ n++; d.setDate(d.getDate() - 1); } return n; }
  function ciState(){ if(ownerMode || !me || !loaded) return null; var S = ciStreak(), done = ciOn(), filled = done ? ((S - 1) % 5) + 1 : S % 5; return { streak: S, done: done, filled: filled, day: done ? S : S + 1 }; }
  function ciClaim(){ var st = ciState(); if(!st || st.done) return false; var pos = (st.streak % 5) + 1, gift = pos === 5; award('ci', gift ? CI_GIFT : CI_XP, { streak: st.streak + 1 }, gift ? 'Điểm danh ngày ' + (st.streak + 1) + ' · nhận quà!' : 'Điểm danh ngày ' + (st.streak + 1)); try{ window.I8_ISO && I8_ISO.ready() && I8_ISO.celebrate(); }catch(e){} return true; }
  window.I8_CHECKIN = { state: ciState, claim: ciClaim };
  /* ---- thú cưng: mở khoá bằng XP, đi theo em trong phòng học, bạn khác cũng thấy ---- */
  /* [giá XP, tên, mô tả, số thứ tự, cao, tên tiếng Anh, phiên âm, cụm từ, nghĩa của cụm] — số thứ tự không được đổi vì nằm trong sổ XP của các em */
  var PT = [
    [60, 'Chuột nhắt', 'Bé xíu, nhanh nhẹn, râu run run', 1, '~10 cm', 'mouse', '/maʊs/', 'as quiet as a mouse', 'im như thóc'],
    [80, 'Vịt con', 'Lông tơ vàng, đi lạch bạch theo em', 11, '~15 cm', 'duckling', '/ˈdʌklɪŋ/', 'waddle along', 'đi lạch bạch'],
    [90, 'Ếch xanh', 'Mắt đỏ, chân cam, nhảy tanh tách', 14, '~6 cm', 'tree frog', '/ˈtriː frɒɡ/', 'leap from leaf to leaf', 'nhảy từ lá này sang lá khác'],
    [120, 'Rùa', 'Chậm mà chắc, mai hoa văn đẹp', 13, '~20 cm', 'turtle', '/ˈtɜːtl/', 'slow and steady', 'chậm mà chắc'],
    [150, 'Thỏ trắng', 'Tai dài, đuôi bông', 2, '~40 cm', 'rabbit', '/ˈræbɪt/', 'hop around', 'nhảy tung tăng'],
    [180, 'Nhím', 'Lưng đầy gai, mũi đen bóng', 15, '~20 cm', 'hedgehog', '/ˈhedʒhɒɡ/', 'curl into a ball', 'cuộn mình thành quả bóng'],
    [220, 'Heo con', 'Mũi hồng, đuôi xoắn', 12, '~35 cm', 'piglet', '/ˈpɪɡlət/', 'roll in the mud', 'lăn trong bùn'],
    [300, 'Mèo', 'Mèo vằn, đuôi dựng cao', 3, '~45 cm', 'cat', '/kæt/', 'curl up', 'cuộn tròn'],
    [350, 'Chim cánh cụt', 'Cổ vàng, đi lắc lư', 16, '~90 cm', 'penguin', '/ˈpeŋɡwɪn/', 'huddle together', 'túm tụm lại với nhau'],
    [400, 'Khỉ', 'Tinh nghịch, đuôi dài cuộn tròn', 22, '~50 cm', 'monkey', '/ˈmʌŋki/', 'swing from branch to branch', 'đu từ cành này sang cành khác'],
    [450, 'Cú mèo', 'Mắt cam to tròn, bay cạnh em', 17, '~55 cm', 'owl', '/aʊl/', 'a night owl', 'cú đêm, người hay thức khuya'],
    [500, 'Chó', 'Trung thành, vẫy đuôi theo em', 4, '~60 cm', 'dog', '/dɒɡ/', 'wag its tail', 'vẫy đuôi'],
    [550, 'Vẹt đỏ', 'Lông đỏ vàng xanh, bay cạnh em', 18, '~85 cm', 'macaw', '/məˈkɔː/', 'learn things parrot-fashion', 'học vẹt'],
    [600, 'Koala', 'Tai bông, mũi đen to, hay ngủ', 20, '~70 cm', 'koala', '/kəʊˈɑːlə/', 'sleep like a log', 'ngủ say như chết'],
    [700, 'Capybara', 'Bình tĩnh nhất lớp, đội quả cam', 21, '~60 cm', 'capybara', '/ˌkæpɪˈbɑːrə/', 'get on well with', 'hoà thuận với'],
    [800, 'Cáo lửa', 'Lông cam, đuôi xù đầu trắng', 5, '~70 cm', 'fox', '/fɒks/', 'as sly as a fox', 'ranh như cáo'],
    [900, 'Gấu trúc', 'Quầng mắt đen, mê ăn tre', 19, '~80 cm', 'panda', '/ˈpændə/', 'feed on bamboo', 'ăn tre'],
    [1000, 'Hươu sao', 'Đốm trắng như sao, gạc nhỏ', 24, '~90 cm', 'deer', '/dɪə/', 'graze in the forest', 'gặm cỏ trong rừng'],
    [1100, 'Trâu', 'Bạn của nhà nông Việt Nam, sừng cong', 23, '~1,3 m', 'water buffalo', '/ˈwɔːtə ˌbʌfələʊ/', 'plough the rice fields', 'cày ruộng'],
    [1300, 'Voọc chà vá chân nâu', 'Loài quý ở bán đảo Sơn Trà', 29, '~65 cm', 'red-shanked douc', '/ˌred ʃæŋkt ˈduːk/', 'a rare primate', 'loài linh trưởng quý hiếm'],
    [1500, 'Hổ', 'Vằn đen, to cỡ cả người', 6, '~1 m', 'tiger', '/ˈtaɪɡə/', 'an endangered species', 'loài có nguy cơ tuyệt chủng'],
    [1600, 'Sao la', 'Rất hiếm, sống ở dãy Trường Sơn', 28, '~85 cm', 'saola', '/ˈsaʊlə/', 'on the brink of extinction', 'bên bờ tuyệt chủng'],
    [1800, 'Sư tử', 'Bờm lớn, chúa tể đồng cỏ', 25, '~1,2 m', 'lion', '/ˈlaɪən/', 'the king of the jungle', 'chúa tể rừng xanh'],
    [2200, 'Ngựa', 'Bờm đen, cao hơn cả em', 7, '~1,6 m', 'horse', '/hɔːs/', 'go horse riding', 'đi cưỡi ngựa'],
    [2600, 'Hươu cao cổ', 'Cao nhất lớp, mi dài cong vút', 26, '~5 m', 'giraffe', '/dʒəˈrɑːf/', 'stand out from the crowd', 'nổi bật giữa đám đông'],
    [3000, 'Voi ma mút', 'Ngà cong, lông nâu dày', 8, '~3 m', 'woolly mammoth', '/ˌwʊli ˈmæməθ/', 'die out', 'tuyệt chủng'],
    [3500, 'Khủng long T-rex', 'Hàm răng khổng lồ, tay bé tí', 9, '~4 m', 'T-rex', '/ˌtiː ˈreks/', 'a prehistoric animal', 'động vật thời tiền sử'],
    [4000, 'Rồng lửa', 'Cánh lớn, phun lửa, to nhất lớp', 10, '~6 m', 'dragon', '/ˈdræɡən/', 'breathe fire', 'phun lửa'],
    [5000, 'Kỳ lân', 'Bờm cầu vồng, sừng vàng', 27, '~1,6 m', 'unicorn', '/ˈjuːnɪkɔːn/', 'a mythical creature', 'sinh vật thần thoại']];
  /* bảng giá: mặc định + thầy chỉnh được (lưu ở notice/shop_prices để cả lớp thấy) */
  var DEFP = {}, pdb = null, pdbId = '';
  SP.forEach(function(r){ DEFP['s' + r[3]] = r[0]; }); PT.forEach(function(r){ DEFP['p' + r[3]] = r[0]; });
  function applyPrices(m){ m = m || {}; SP.forEach(function(r){ var v = m['s' + r[3]]; r[0] = (v != null && v >= 0) ? v : DEFP['s' + r[3]]; }); PT.forEach(function(r){ var v = m['p' + r[3]]; r[0] = (v != null && v >= 0) ? v : DEFP['p' + r[3]]; }); wardKey = ''; ownKey = ''; try{ render(); if(sgOv && !sgOv.hidden) sgRender(); }catch(e){} }
  function loadPrices(){
    if(!pdb) return;
    Promise.resolve(pdb.collection('notice').doc('shop_prices').get()).then(function(sn){ var x = sn && sn.data && sn.data(); var m = (x && x.p && typeof x.p === 'object') ? x.p : {}; var o = {}; Object.keys(m).forEach(function(k){ var v = +m[k]; if(/^[sp]\d+$/.test(k) && v >= 0 && v <= 99999) o[k] = Math.round(v); }); applyPrices(o); }, function(){});
  }
  function pricePanel(){
    var box = el('div', 'wd-hood fs-prices'); box.appendChild(el('b', null, '⚙️ Bảng giá (XP) — thầy tự chỉnh'));
    box.appendChild(el('small', null, 'Sửa số rồi bấm "Lưu giá". Các em thấy giá mới sau tối đa 1,5 phút hoặc khi tải lại trang.'));
    var grid = el('div', 'fs-pg'), inputs = {};
    function add(key, name){ var row = el('label', 'fs-pr'); row.appendChild(el('span', null, name)); var i = document.createElement('input'); i.type = 'number'; i.min = 0; i.max = 99999; i.step = 10; i.value = (key[0] === 's' ? (spById(+key.slice(1)) || [0])[0] : (PT.filter(function(r){ return r[3] === +key.slice(1); })[0] || [0])[0]); inputs[key] = i; row.appendChild(i); grid.appendChild(row); }
    spOrder().forEach(function(r){ add('s' + r[3], r[1]); }); PT.forEach(function(r){ add('p' + r[3], '🐾 ' + r[1]); });
    box.appendChild(grid);
    var bs = el('button', 'wd-b', 'Lưu giá'), br = el('button', 'wd-b', 'Đặt lại mặc định'), msg = el('small', null, ''); bs.type = br.type = 'button';
    function save(m){ if(!pdb){ msg.textContent = 'Chưa kết nối được dữ liệu, thử lại sau.'; return; } Promise.resolve(pdb.collection('notice').doc('shop_prices').set({ text: '', kind: 'shop', at: '2000-01-01T00:00:00.000Z', by: pdbId, name: 'Thầy Long', p: m })).then(function(){ msg.textContent = 'Đã lưu ✓'; applyPrices(m); }, function(){ msg.textContent = 'Không lưu được (thiếu quyền ghi).'; }); }
    bs.addEventListener('click', function(){ var m = {}; Object.keys(inputs).forEach(function(k){ var v = Math.round(+inputs[k].value); if(v >= 0 && v <= 99999) m[k] = v; }); save(m); });
    br.addEventListener('click', function(){ Object.keys(inputs).forEach(function(k){ inputs[k].value = DEFP[k]; }); save({}); });
    box.appendChild(bs); box.appendChild(br); box.appendChild(msg); return box;
  }
  var sgPet = 0;
  function petUnlocked(id){ if(ownerMode) return true; return owned('p' + id); }
  function petRow(id){ for(var i = 0; i < PT.length; i++) if(PT[i][3] === id) return PT[i]; return null; }
  function petSaved(){ var v = wear().p; return petRow(v) ? v : 0; }
  window.I8_PET = { list: function(){ return PT.map(function(r){ return { id: r[3], n: r[1], price: r[0], own: petUnlocked(r[3]) }; }); }, cur: function(){ var v = petSaved(); if(!v) return 0; if(!ownerMode && loaded && !petUnlocked(v)) return 0; return v; },
    own: function(id){ return petUnlocked(id | 0); }, price: function(id){ var r = petRow(id | 0); return r ? r[0] : 0; }, bal: bal, isOwner: function(){ return ownerMode; }, ready: function(){ return ownerMode || !!loaded; },
    /* mua từ cửa hàng 3D: cùng một sổ XP với cửa hàng trên web */
    buy: function(id){ var r = petRow(id | 0); return new Promise(function(ok){ if(!r || ownerMode || !loaded || petUnlocked(r[3]) || bal() < r[0]){ ok(false); return; } var t = setTimeout(function(){ ok(owned('p' + r[3])); }, 12000); buy('p' + r[3], r[0], r[1], function(){ clearTimeout(t); window.I8_PET.set(r[3]); ok(true); }); }); },
    set: function(id){ id = id | 0; if(id && (!petRow(id) || !petUnlocked(id))) return; wearSet({ p: id }); } };
  function sgList(){
    var x = xpAll(), um = unlockedMax(), L = [];
    if(ownerMode){ OUT.forEach(function(o, i){ L.push({ id: i, n: o[1], d: o[2], ok: true }); }); L.unshift({ id: 90, n: 'Chí Tôn Ánh Sáng', d: 'Bộ riêng của Thầy: sáu cánh vàng, vương miện tia nắng', ok: true }); L.push({ id: 7, n: 'Cầu vồng vương miện', d: 'Bộ riêng của thầy: cánh và hào quang bảy sắc', ok: true }); spOrder().forEach(function(o){ L.push({ id: o[3], n: o[1], d: o[2], ok: true, grp: o[4] }); }); return L; }
    OUT.forEach(function(o, i){ L.push({ id: i, n: o[1], d: o[2], ok: i <= um, need: o[0], core: true }); });
    spOrder().forEach(function(o){ if(o[3] === 40) return; L.push({ id: o[3], n: o[1], d: o[2], ok: spUnlocked(o[3]), need: o[0], sp: true, grp: o[4] }); });
    return L;
  }
  function sgWorn(){ return ownerMode ? window.I8_OUTFIT.tl() : window.I8_OUTFIT.worn(); }
  function sgThumb(id, k){ if(id === 40 && window.I8_HEARTSKIN){ try{ return window.I8_HEARTSKIN.thumb(k); }catch(e){} } var key = id + '|' + window.I8_OUTFIT.hood() + '|' + k; if(sgTh[key]) return sgTh[key]; try{ return (sgTh[key] = I8_ISO.thumb(id, k, window.I8_OUTFIT.hood())); }catch(e){ return null; } }
  function cpv(cv){ var c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height; c.getContext('2d').drawImage(cv, 0, 0); return c; }
  function sgClose(){ if(sgOv) sgOv.hidden = true; try{ window.I8_ISO && I8_ISO.setPreview(null); }catch(e){} }
  function sgApply(id){
    window.I8_OUTFIT.wear(id);
  }
  function sgRender(){
    if(!sgOv || sgOv.hidden) return;
    var body = sgOv.querySelector('.fs-body'); body.textContent = '';
    sgOv.querySelectorAll('.fs-tab').forEach(function(t){ t.classList.toggle('on', t.dataset.t === sgTab); });
    if(sgTab !== 'ci' && !ownerMode) body.appendChild(el('div', 'fs-bal', '💰 XP dùng được: ' + bal() + '  ·  tổng đã kiếm: ' + xpAll()));
    if(sgTab === 'ci') return sgRenderCi(body);
    if(sgTab === 'pet') return sgRenderPet(body);
    if(sgTab === 'ch') return sgRenderCh(body);
    var ready = !!(window.I8_ISO && I8_ISO.ready()), list = sgList(), worn = sgWorn(), um = unlockedMax();
    if(sgSel < 0) sgSel = worn;
    var cur = list.filter(function(o){ return o.id === sgSel; })[0] || list[0];
    try{ if(ready) I8_ISO.setPreview(cur.id === 40 ? null : cur.id); }catch(e){}
    var top = el('div', 'fs-top'), pv = el('div', 'fs-pv'), info = el('div', 'fs-info');
    if(ready){ var cv = sgThumb(cur.id, 5); if(cv) pv.appendChild(cpv(cv)); }
    info.appendChild(el('h4', null, cur.n)); info.appendChild(el('p', null, cur.d || ''));
    var chip = cur.id === worn ? 'Đang mặc' : (cur.ok ? (cur.sp ? 'Đã sở hữu' : 'Đã mở khoá') : (cur.sp ? '🔒 Giá ' + cur.need + ' XP' : '🔒 Cần ' + cur.need + ' XP'));
    info.appendChild(el('span', 'fs-chip' + (cur.ok ? ' ok' : ''), chip));
    var can = cur.ok && cur.id !== worn;
    if(can){ var bt = el('button', 'fs-btn', 'Mặc bộ này'); bt.type = 'button'; bt.addEventListener('click', function(){ sgApply(cur.id); setTimeout(sgRender, 60); }); info.appendChild(bt); }
    else if(!cur.ok && cur.sp){ info.appendChild(buyBtn('s' + cur.id, cur.need, cur.n, function(){ window.I8_OUTFIT.setSpec(cur.id); setTimeout(sgRender, 80); })); info.appendChild(el('small', 'fs-note', 'Mua bằng XP: mua xong là của em mãi mãi, XP sẽ bị trừ.')); }
    else if(!cur.ok) info.appendChild(el('small', 'fs-note', 'Em đang xem thử trên bục. Tích đủ XP là mặc được nhé!'));
    if(um >= 2 || ownerMode){
      var hr = el('div', 'fs-hood'); hr.appendChild(el('span', null, 'Màu hoodie'));
      HOOD_C.forEach(function(c, i){ var sw = el('button', 'wd-sw' + (i === window.I8_OUTFIT.hood() ? ' on' : '')); sw.type = 'button'; sw.style.background = c; sw.setAttribute('aria-label', 'Màu hoodie ' + (i + 1)); sw.addEventListener('click', function(){ window.I8_OUTFIT.setHood(i); sgTh = {}; setTimeout(sgRender, 60); }); hr.appendChild(sw); });
      info.appendChild(hr);
    }
    top.appendChild(pv); top.appendChild(info); body.appendChild(top);
    var car = el('div', 'fs-car');
    list.forEach(function(o){
      var c = el('button', 'fs-card' + (o.id === cur.id ? ' sel' : '') + (o.ok ? '' : ' lock') + (o.id === worn ? ' worn' : '') + (o.sp ? ' sp' : '')); c.type = 'button';
      var th = el('div', 'fs-th'); if(ready){ var cv2 = sgThumb(o.id, 2); if(cv2) th.appendChild(cpv(cv2)); } if(!o.ok) th.appendChild(el('span', 'wd-l', '🔒'));
      c.appendChild(th); c.appendChild(el('div', 'fs-cn', o.n)); c.addEventListener('click', function(){ sgSel = o.id; sgRender(); }); car.appendChild(c);
    });
    body.appendChild(car);
  }
  function sgRenderPet(body){
    var ready = !!(window.I8_ISO && I8_ISO.ready()), cur = petSaved(), sel = sgPet || cur || 1, row = null;
    try{ I8_ISO.setPreview(null); }catch(e){}
    PT.forEach(function(r){ if(r[3] === sel) row = r; }); row = row || PT[0];
    var top = el('div', 'fs-top'), pv = el('div', 'fs-pv'), info = el('div', 'fs-info'), ok = petUnlocked(row[3]);
    if(ready){ try{ pv.appendChild(I8_ISO.petThumb(row[3], 2)); }catch(e){} }
    info.appendChild(el('h4', null, row[1])); info.appendChild(el('p', null, row[2] + ' · cao ' + row[4]));
    if(row[5]){ var en = el('p', 'fs-en'); en.setAttribute('translate', 'no'); en.style.cssText = 'color:#ffe9bd'; var bw = el('b', null, row[5]); en.appendChild(bw); en.appendChild(document.createTextNode(' ' + row[6])); en.appendChild(document.createElement('br')); en.appendChild(document.createTextNode(row[7] + ' = ' + row[8])); info.appendChild(en); }
    info.appendChild(el('span', 'fs-chip' + (ok ? ' ok' : ''), row[3] === cur ? 'Đang đi theo em' : (ok ? 'Đã sở hữu' : '🔒 Giá ' + row[0] + ' XP')));
    if(ok && row[3] !== cur){ var b1 = el('button', 'fs-btn', 'Cho đi theo em'); b1.type = 'button'; b1.addEventListener('click', function(){ window.I8_PET.set(row[3]); sgRender(); }); info.appendChild(b1); }
    if(cur && row[3] === cur){ var b2 = el('button', 'fs-btn', 'Cất thú cưng'); b2.type = 'button'; b2.addEventListener('click', function(){ window.I8_PET.set(0); sgRender(); }); info.appendChild(b2); }
    if(!ok){ info.appendChild(buyBtn('p' + row[3], row[0], row[1], function(){ window.I8_PET.set(row[3]); setTimeout(sgRender, 80); })); info.appendChild(el('small', 'fs-note', 'Mua bằng XP: mua xong là của em mãi mãi, XP sẽ bị trừ.')); }
    try{ if(ready && !I8_ISO.hasMine()) info.appendChild(el('small', 'fs-note', '⚠️ Em đang đứng ngoài phòng. Bấm "Ngồi vào" (vào phòng học) thì thú cưng mới hiện ra đi theo em nhé!')); }catch(e){}
    top.appendChild(pv); top.appendChild(info); body.appendChild(top);
    var car = el('div', 'fs-car');
    PT.forEach(function(r){
      var o = petUnlocked(r[3]), c = el('button', 'fs-card' + (r[3] === row[3] ? ' sel' : '') + (r[3] === cur ? ' worn' : '')); c.type = 'button';
      var th = el('div', 'fs-th'); if(ready){ try{ th.appendChild(I8_ISO.petThumb(r[3], 1)); }catch(e){} }
      c.appendChild(th); c.appendChild(el('div', 'fs-cn', r[1])); var pz = el('small', null, o ? 'Đã sở hữu' : r[0] + ' XP'); pz.style.cssText = 'display:block;margin-top:2px;font-size:11px;font-weight:700;color:' + (o ? '#8fd6a8' : '#ffd979'); c.appendChild(pz); c.addEventListener('click', function(){ sgPet = r[3]; sgRender(); }); car.appendChild(c);
    });
    body.appendChild(car);
  }
  var sgCh = 0;
  function sgRenderCh(body){
    try{ I8_ISO.setPreview(null); }catch(e){}
    var r = CHL[sgCh] || CHL[0], ok = owned('c' + sgCh), top = el('div', 'fs-top'), pv = el('div', 'fs-pv'), info = el('div', 'fs-info'), ic = el('span', null, r[0]); ic.style.cssText = 'font-size:84px;line-height:1;margin:auto'; pv.appendChild(ic);
    info.appendChild(el('h4', null, r[1])); info.appendChild(el('p', null, r[2])); info.appendChild(el('span', 'fs-chip' + (ok ? ' ok' : ''), ownerMode ? 'Giá cho học sinh: ' + CHG + ' XP' : ok ? 'Đã sở hữu' : '🔒 Giá ' + CHG + ' XP'));
    if(!ok){ info.appendChild(buyBtn('c' + sgCh, CHG, 'chiêu ' + r[1], function(){ setTimeout(sgRender, 80); })); }
    info.appendChild(el('small', 'fs-note', ok ? 'Lại gần một bạn trong lớp 3D, bấm nút tím "Chiêu" rồi chọn.' : 'Mua một lần, dùng mãi mãi. Dùng chiêu thì tốn sức chứ không tốn XP.'));
    top.appendChild(pv); top.appendChild(info); body.appendChild(top);
    var car = el('div', 'fs-car');
    CHL.forEach(function(q, i){
      var o = owned('c' + i), c = el('button', 'fs-card' + (i === sgCh ? ' sel' : '')), th = el('div', 'fs-th'), e = el('span', null, q[0]); c.type = 'button'; e.style.cssText = 'font-size:40px;line-height:1;margin:auto'; th.appendChild(e);
      c.appendChild(th); c.appendChild(el('div', 'fs-cn', q[1])); var pz = el('small', null, o ? 'Đã sở hữu' : CHG + ' XP'); pz.style.cssText = 'display:block;margin-top:2px;font-size:11px;font-weight:700;color:' + (o ? '#8fd6a8' : '#ffd979'); c.appendChild(pz); c.addEventListener('click', function(){ sgCh = i; sgRender(); }); car.appendChild(c);
    });
    body.appendChild(car);
  }
  function sgRenderCi(body){
    var st = ciState();
    if(ownerMode){ body.appendChild(el('p', 'fs-msg', 'Thầy không cần điểm danh. Bảng này dành cho các em nhé 😄')); return; }
    if(!st){ body.appendChild(el('p', 'fs-msg', 'Đang tải dữ liệu điểm danh…')); return; }
    var hd = el('div', 'fs-cih'); hd.appendChild(el('b', null, 'Điểm danh · Ngày ' + st.day)); hd.appendChild(el('span', null, st.streak ? 'Chuỗi hiện tại: ' + st.streak + ' ngày liên tiếp' : 'Bắt đầu chuỗi mới hôm nay!')); body.appendChild(hd);
    var row = el('div', 'fs-days');
    for(var i = 0; i < 5; i++){
      var on = i < st.filled, nxt = i === st.filled && !st.done, c = el('div', 'fs-day' + (on ? ' on' : '') + (nxt ? ' next' : '') + (i === 4 ? ' gift' : ''));
      c.appendChild(el('i', null, i === 4 ? '🎁' : (on ? '✓' : String(i + 1)))); c.appendChild(el('small', null, '+' + (i === 4 ? CI_GIFT : CI_XP) + ' XP')); row.appendChild(c);
    }
    body.appendChild(row);
    var bt = el('button', 'fs-btn big', st.done ? 'Hôm nay em đã điểm danh ✓' : 'Điểm danh hôm nay (+' + ((st.streak % 5) === 4 ? CI_GIFT : CI_XP) + ' XP)'); bt.type = 'button'; bt.disabled = st.done;
    bt.addEventListener('click', function(){ ciClaim(); }); body.appendChild(bt);
    body.appendChild(el('p', 'fs-note', st.done ? 'Mai quay lại để giữ chuỗi nhé. Đủ 5 ngày liên tiếp là có quà lớn ở hộp 🎁.' : 'Mỗi ngày điểm danh được ' + CI_XP + ' XP. Ngày thứ 5 liên tiếp được ' + CI_GIFT + ' XP. Bỏ lỡ một ngày thì chuỗi bắt đầu lại.'));
  }
  function sgOpen(tab, i){ if(tab === 'ch' && i >= 0 && CHL[i]) sgCh = i | 0;
    if(!sgOv){
      sgOv = el('div', 'fs-ov'); sgOv.hidden = true;
      sgOv.innerHTML = '<div class="fs-box" role="dialog" aria-label="Cửa hàng"><div class="fs-bar"><div class="fs-tabs" style="flex-wrap:wrap"><button type="button" class="fs-tab" data-t="skin">👗 Trang phục</button><button type="button" class="fs-tab" data-t="pet">🐾 Thú cưng</button><button type="button" class="fs-tab" data-t="ch">🥊 Chiêu</button><button type="button" class="fs-tab" data-t="ci">📅 Điểm danh</button></div><button type="button" class="fs-x" aria-label="Đóng">✕</button></div><div class="fs-body"></div></div>';
      document.body.appendChild(sgOv);
      sgOv.addEventListener('click', function(e){ if(e.target === sgOv) sgClose(); });
      sgOv.querySelector('.fs-x').onclick = sgClose;
      sgOv.querySelectorAll('.fs-tab').forEach(function(t){ t.addEventListener('click', function(){ sgTab = t.dataset.t; if(sgTab === 'ci' || sgTab === 'pet' || sgTab === 'ch'){ try{ I8_ISO.setPreview(null); }catch(e){} } sgRender(); }); });
      document.addEventListener('keydown', function(e){ if(sgOv && !sgOv.hidden && e.key === 'Escape') sgClose(); });
    }
    sgTab = tab; sgSel = -1; sgTh = {}; sgOv.hidden = false; sgRender();
  }
  window.addEventListener('i8:stage', function(ev){ var z = ev.detail && ev.detail.zone; sgOpen(z === 'board' ? 'ci' : z === 'pet' ? 'pet' : z === 'chieu' ? 'ch' : 'skin'); if(ev.detail && ev.detail.id > 0){ sgSel = ev.detail.id | 0; sgRender(); var on = sgOv.querySelector('.fs-card.sel'); if(on) on.scrollIntoView({ block: 'nearest', inline: 'center' }); } });
  window.addEventListener('i8:outfit', function(){ sgTh = {}; if(sgOv && !sgOv.hidden) setTimeout(sgRender, 80); });
  window.I8_QUEST = { _t: function(){ return { ledger: ledger, quests: function(){ return quests(dkey()); } }; } };
})();
