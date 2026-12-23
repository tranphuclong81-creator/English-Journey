import json,html,re
G='file:///tmp/kho/g/'; h=lambda s:html.escape(s,quote=False)
s=open('/home/claude/english-journey/js/kho-index.js',encoding='utf8').read(); i=s.index('window.I8_KHO_IX'); IX=json.JSONDecoder().raw_decode(s[s.index('{',i):])[0]
UR={'latin':'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2074,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD','vietnamese':'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB'}
F=''.join(f"@font-face{{font-family:BV;font-weight:{w};src:url('file:///tmp/kho/f/fontsource-be-vietnam-pro-5.3.1/package/files/be-vietnam-pro-{u}-{w}-normal.woff2') format('woff2');unicode-range:{UR[u]}}}" for u in UR for w in(400,500,600,700,800))
CSS='''@page{size:A4;margin:0}*{box-sizing:border-box}html,body{margin:0;color:#16282b;font:400 11.5pt/1.5 BV,sans-serif;-webkit-print-color-adjust:exact}p,h1,h2,h3,ul,ol{margin:0;padding:0}b{font-weight:700}
.p{width:210mm;height:297mm;padding:15mm 15mm 14mm;position:relative;break-after:page;overflow:hidden}.p:last-child{break-after:auto}.ft{position:absolute;left:15mm;right:15mm;bottom:8mm;display:flex;justify-content:space-between;font-size:9pt;color:#5a6d70}
h1{font-size:25pt;font-weight:800;line-height:1.15;letter-spacing:-.4px}.sub{font-size:12pt;color:#43585b;margin:2mm 0 6mm;max-width:180mm}h2{font-size:14.500pt;font-weight:700;margin:6.500mm 0 2.500mm;line-height:1.25}
.sh{position:relative;border-radius:3.500mm;overflow:hidden;box-shadow:0 0 0 .3mm #c9d6d3}.sh img{display:block;width:100%}.bx{position:absolute;border:.8mm solid #c8302a;border-radius:2.500mm}.m{position:absolute;width:7.600mm;height:7.600mm;margin:-3.800mm 0 0 -3.800mm;border-radius:50%;background:#c8302a;color:#fff;font-weight:800;font-size:11pt;line-height:1;display:grid;place-items:center;box-shadow:0 0 0 .7mm #fff}.m.o{background:#3b5a5e}
.li{list-style:none;display:grid;gap:3mm 9mm}.li.c2{grid-template-columns:1fr 1fr}.li li{display:grid;grid-template-columns:7.600mm 1fr;gap:3mm;align-items:start}.li i{font-style:normal;width:7.600mm;height:7.600mm;border-radius:50%;background:#c8302a;color:#fff;font-weight:800;font-size:11pt;line-height:1;display:grid;place-items:center}.li i.o{background:#3b5a5e}.li b{display:block;line-height:1.35}.li span{display:block;color:#33484b;font-size:10.800pt;line-height:1.45}
.do{background:#eef5f2;border-radius:3.500mm;padding:4mm 5.500mm 4.500mm;margin-top:6mm}.do h2{margin:0 0 1.500mm}.do ol{padding-left:6mm}.do li{margin:.8mm 0;padding-left:1mm}.do li::marker{font-weight:700;color:#0f6b5c}
table{border-collapse:collapse;width:100%}th{text-align:left;font-weight:700;font-size:10pt;color:#43585b;padding:0 3mm 1.800mm 0;border-bottom:.5mm solid #16282b;vertical-align:bottom}td{padding:2.700mm 3mm 2.700mm 0;border-bottom:.25mm solid #cbd8d5;vertical-align:top;font-size:10.800pt;line-height:1.42}td:last-child,th:last-child{padding-right:0}td b{font-size:11.300pt}.pgn{font-weight:800;color:#c8302a;white-space:nowrap}
.two{display:grid;grid-template-columns:1fr 1fr;gap:5mm}.cap{font-size:9.800pt;color:#43585b;margin-top:1.500mm;line-height:1.35}
.ck td{padding:2.300mm 3mm 2.300mm 0;font-size:10.400pt}.ck td:first-child{width:8mm}.sq{display:block;width:5mm;height:5mm;border:.5mm solid #16282b;border-radius:1mm;margin-top:.4mm}.ck td:last-child{width:30mm;border-left:.25mm solid #cbd8d5}
.cd{columns:2;column-gap:9mm;font-size:9.200pt;line-height:1.36}.cd section{break-inside:avoid;margin-bottom:2.800mm}.cd h3{font-size:10.200pt;font-weight:700;line-height:1.3}.cd h3 small{display:block;font-weight:400;font-size:9pt;color:#43585b}.cd div{display:grid;grid-template-columns:11mm 1fr 14mm;padding:.35mm 0}.cd div b{font-weight:800;color:#0f6b5c}.cd .L b{color:#a83a12}.cd .G b{color:#c8302a}.cd div i{font-style:normal;text-align:right;color:#5a6d70}'''
W,H=1280,800; P=[]; pn=[0]
def pct(b,w=W,h_=H): return f'left:{b[0]/w*100:.2f}%;top:{b[1]/h_*100:.2f}%;width:{b[2]/w*100:.2f}%;height:{b[3]/h_*100:.2f}%'
def shot(img,marks,w=W,h_=H,crop=None):
    # crop = (x,y,w,h) phần ảnh giữ lại
    x0,y0,cw,ch=crop or(0,0,w,h_); o=f'<div class="sh" style="aspect-ratio:{cw}/{ch}"><img src="{G}{img}" style="position:absolute;width:{w/cw*100:.3f}%;left:{-x0/cw*100:.3f}%;top:{-y0/ch*100:.3f}%" alt="">'
    for m in marks:
        n,b=m[0],m[1]; at=m[2] if len(m)>2 else None; cls=m[3] if len(m)>3 else ''
        if len(b)==4: o+=f'<span class="bx" style="{pct((b[0]-x0,b[1]-y0,b[2],b[3]),cw,ch)}"></span>'; c=at or(b[0],b[1])
        else: c=b
        o+=f'<span class="m {cls}" style="left:{(c[0]-x0)/cw*100:.2f}%;top:{(c[1]-y0)/ch*100:.2f}%">{n}</span>'
    return o+'</div>'
def li(L,c2=True): return f'<ol class="li{" c2" if c2 else ""}">'+''.join(f'<li><i class="{x[3] if len(x)>3 else ""}">{x[0]}</i><div><b>{x[1]}</b><span>{x[2]}</span></div></li>' for x in L)+'</ol>'
def do(L,t='Thử thế này'): return f'<div class="do"><h2>{t}</h2><ol>'+''.join(f'<li>{x}</li>' for x in L)+'</ol></div>'
def page(t,sub,body):
    pn[0]+=1; P.append(f'<section class="p"><h1>{t}</h1><p class="sub">{sub}</p>{body}<div class="ft"><span>Mountain IELTS, bản cập nhật 23/12/2026</span><span>{pn[0]}</span></div></section>')
page('Phần mới nằm ở đâu','Mở web lớp IELTS rồi đi theo cột giữa. Tài khoản của thầy vào được hết mọi chỗ.',
'<table><tr><th style="width:55mm">Phần mới</th><th>Đường đi</th><th style="width:16mm">Trang</th></tr>'+''.join(f'<tr><td><b>{a}</b><br>{b}</td><td>{c}</td><td class="pgn">{d}</td></tr>' for a,b,c,d in [
('100 bài luyện','50 Reading (R01 đến R50), 50 Listening (L01 đến L50)','<b>Practice</b>, thẻ <b>Climb to 100</b>, bấm <b>See all 100</b>.<br>Trang <b>This week</b> cũng có ô Climb to 100 nhắc bài kế tiếp. Danh sách mã ở trang 10, 11.','2, 3'),
('Điện thoại ồn ào','6 cuộc gọi, N01 đến N06','<b>Practice</b>, ô <b>Noisy Phone</b>.<br>Hoặc <b>Study room</b>, tới buồng điện thoại đỏ.','5'),
('Lồng tiếng phim','6 phim, D01 đến D06','<b>Practice</b>, ô <b>Dub It!</b><br>Hoặc <b>Study room</b>, vào cửa Rạp phim.','6'),
('Nghe rồi xếp phòng','6 căn phòng, B01 đến B06','<b>Practice</b>, ô <b>Room Builder</b>.<br>Hoặc <b>Study room</b>, tới nhà búp bê.','7'),
('Bảng nhiệm vụ','Việc hôm nay, tuần này, trọn bộ, huy hiệu','<b>Study room</b>, tấm bảng ngọn núi cạnh chỗ đứng đầu tiên.<br>Hoặc <b>Practice</b>, bấm <b>Class progress</b> (học sinh thấy chữ Missions).','8')])+'</table>'
+'<h2>Thầy thử ở trang nào?</h2><table><tr><th style="width:55mm">Trang</th><th>Dùng để thử gì</th></tr><tr><td><b>Web lớp IELTS</b></td><td>Thử đúng thứ học sinh đang thấy. Tài khoản thầy làm bài thoải mái nhưng <b>không cộng XP</b>.</td></tr><tr><td><b>Giao tiếp 3D</b> (xem thử)</td><td>Chơi như một học sinh, <b>có cộng XP thử</b>, để xem bảng nhiệm vụ nhảy số. Không dính gì tới web lớp.</td></tr></table>'
+do(['Phiếu test ở trang 9, đánh dấu từng ô.','Thấy chỗ nào sai, thầy nhắn em <b>mã màn</b> (ví dụ L12, N03, B05) và máy thầy đang dùng.'],'Cách báo lỗi cho em'))
page('Trang Practice','Vào từ thanh bên trái. Kéo xuống dưới ba ô Reading, Listening, Writing là thấy phần mới.',
shot('practice.png',[(1,(12,141,221,40),(236,161)),(2,(292,150,562,259)),(3,(309,344,116,54),(309,402)),(4,(427,344,138,54),(565,402)),(5,(284,419,578,229),(862,440))],crop=(0,60,960,600))+'<div style="height:6mm"></div>'
+li([(1,'Practice','Bấm ở thanh bên trái.'),(2,'Thẻ Climb to 100','Nút đỏ mở thẳng bài kế tiếp. Thanh ngang là các trại 5, 10, 25, 50, 75, 100 bài.'),(3,'See all 100','Mở danh sách đủ 100 bài và 18 màn trò chơi.'),(4,'Class progress','Thầy xem từng em đã xong bao nhiêu bài. Học sinh thấy chữ Missions.'),(5,'Ba ô trò chơi','Bấm vào là vào màn kế tiếp. Số 0/6 là số màn đã xong.')])
+do(['Bấm nút đỏ <b>Start: R01</b>, làm vài câu rồi bấm Check answers.','Bấm <b>See all 100</b>, đổi qua lại ba thẻ Reading, Listening, Games.','Bấm lần lượt ba ô trò chơi, xem có vào đúng màn đầu tiên không.']))
page('Danh sách và một bài mẫu','Mỗi bài có một mã riêng. R là Reading, L là Listening, N, D, B là trò chơi.',
shot('listR.png',[(1,(130,178,1020,46),(130,201)),(2,(146,290,196,112),(146,300))],crop=(90,90,1100,440))+'<div style="height:4mm"></div>'+shot('R05.png',[(3,(660,60),None),(4,(1084,744,176,48),(1084,768))],crop=(0,0,1280,800))+'<div style="height:5mm"></div>'
+li([(1,'Ba thẻ','Reading 50 bài, Listening 50 bài, Games 18 màn.'),(2,'Một bài','Mã, dạng bài và số phút. Bấm vào là làm luôn.'),(3,'Câu hỏi','Bài đọc bên trái, câu hỏi bên phải. Điện thoại thì xếp trên dưới.'),(4,'Check answers','Lần đầu: câu sai chỉ hiện gợi ý. Sửa rồi chấm lại mới hiện đáp án.')]))
M=lambda x,z:((x+11)/22*1540,(z-.9+9.6)/19.2*1344)
page('Bản đồ lớp 3D','Bấm <b>Study room</b> ở thanh bên trái là vào lớp. Chấm vàng là chỗ đứng khi vừa vào. Số đỏ là chỗ mới, số xám là chỗ đã có.',
shot('map.png',[('',M(0,5.4),None,'x')]+[(n,M(x,z),None,c) for n,x,z,c in [(1,2.6,4.15,''),(2,-9.05,3.0,''),(3,8.75,-3.2,''),(4,-4.6,8.0,''),(5,-1.6,8.0,'o'),(6,1.4,8.0,'o'),(7,-8.6,-.3,'o'),(8,-.9,-5.9,'o'),(9,-7.7,6.6,'o'),(10,6.5,6.3,'o')]],w=1540,h_=1344,crop=(50,100,1440,1170)).replace('<span class="m x"','<span class="me"')+'<div style="height:5mm"></div>'
+li([(1,'Bảng nhiệm vụ','Tấm bảng ngọn núi.'),(2,'Buồng điện thoại đỏ','Điện thoại ồn ào.'),(3,'Nhà búp bê','Nghe rồi xếp phòng.'),(4,'Cửa Rạp phim','Lồng tiếng, 6 tấm áp phích.'),(5,'Cửa Phòng Food','Từ vựng món ăn, Speaking.','o'),(6,'Cửa hàng','Trang phục, thú cưng.','o'),(7,'Bảng vinh danh','Giờ học và XP tuần.','o'),(8,'Bảng đen','Bài trên bảng.','o'),(9,'Cây thông','Câu đố Giáng sinh.','o'),(10,'Góc tự học','Ngồi xuống là bật đồng hồ.','o')]).replace('class="li c2"','class="li c3"')
+'<p class="cap" style="margin-top:5mm;font-size:11pt;color:#16282b"><b>Đi lại:</b> phím W A S D hoặc mũi tên, giữ Shift để chạy, kéo chuột để xoay nhìn. Tới gần một chỗ thì hiện nút vàng, bấm nút đó hoặc phím E. Trên điện thoại: cần tròn bên trái để đi, chạm nút vàng để vào.</p>')
page('Điện thoại ồn ào','Khách gọi từ quán cà phê, nhà ga, ngoài đường. Nghe rồi ghi vào phiếu. Mã N01 đến N06.',
'<div class="two" style="grid-template-columns:62mm 1fr">'+f'<div>{shot("near_phone.png",[],w=1080,h_=720,crop=(330,0,420,720))}<p class="cap">Trong lớp 3D: buồng điện thoại đỏ, tường bên trái (số 2 trên bản đồ).</p></div><div>'+shot('../ph_d1.png',[(1,(238,368,140,58),(240,370)),(2,(122,450,372,54),(122,477)),(3,(122,548,372,166),(122,631)),(4,(1084,756,176,48),(1084,780))],w=1280,h_=820,crop=(80,60,1200,760))+'<p class="cap">Hoặc Practice, ô Noisy Phone.</p></div></div><div style="height:5mm"></div>'
+li([(1,'Answer','Bấm để nghe máy. Đọc phiếu trước rồi hãy bấm.'),(2,'Ba mức ồn','Đạt ở mức ★★★ được thêm 5 XP.'),(3,'Xin nhắc lại','Mỗi câu dùng một lần. Khách sẽ nói lại câu vừa rồi, rõ hơn.'),(4,'Check answers','Câu sai có nút nghe lại đúng đoạn đó.')])
+do(['Mở <b>N01</b>, bấm Answer, nghe thử 20 giây: giọng khách có nghe được giữa tiếng quán không?','Bấm một câu xin nhắc lại: máy đọc câu của mình, rồi khách nói lại.','Đổi sang <b>★★★</b> và mở <b>N05</b> (trời mưa): đây là màn khó nghe nhất.','Điền sai một câu rồi chấm: có hiện gợi ý và nút nghe lại không?']))
page('Lồng tiếng phim','Phim hoạt hình khoảng 35 giây. Học sinh nhận một vai rồi nói thay nhân vật. Mã D01 đến D06.',
f'<div class="two"><div>{shot("near_cine.png",[],w=1080,h_=720)}<p class="cap">Cửa Rạp phim ở bức tường sau lưng khi vừa vào lớp (số 4 trên bản đồ).</p></div><div>{shot("cine.png",[],w=1080,h_=720)}<p class="cap">Bên trong: lại gần một tấm áp phích, bấm nút vàng.</p></div></div><div style="height:4mm"></div>'
+shot('../du_d5.png',[(1,(18,604,472,96),(18,616)),(2,(788,622,136,54),(790,624)),(3,(934,622,148,54),(936,624))],w=1280,h_=720,crop=(0,170,1280,550))+'<div style="height:4mm"></div>'
+li([(1,'Câu của mình','Chữ chạy vàng theo đúng tốc độ nói.'),(2,'Listen','Nghe giọng mẫu.'),(3,'My turn','Tới lượt mình nói, giọng mẫu tắt.'),('?','Không ghi âm','Trang không xin quyền micro. Học sinh tự chấm từng câu.','o')])
+do(['Mở <b>D01</b>, bấm Watch the film, xem hết phim.','Bấm Choose a role, chọn một vai: nhân vật đổi thành hình của mình.','Tập một hai câu, bấm Ready to film rồi <b>Action!</b>, nói theo chữ vàng.','Cuối phim bấm những câu nói kịp, rồi Done.']))
page('Nghe rồi xếp phòng','Nghe tả một căn phòng, đặt 7 món đồ vào đúng chỗ. Mã B01 đến B06.',
'<div class="two" style="grid-template-columns:62mm 1fr">'+f'<div>{shot("near_house.png",[],w=1080,h_=720,crop=(290,0,470,720))}<p class="cap">Nhà búp bê ở góc phải phía trên, cạnh cửa sổ (số 3 trên bản đồ).</p></div><div>'+shot('../rb_e2.png',[(1,(976,16,56,56),(1034,46)),(2,(906,170,364,374),(906,190)),(3,(222,280),None),(4,(1046,652,218,54),(1046,679)),(5,(910,652,128,54),(910,679))],w=1280,h_=720)+'<p class="cap">Hoặc Practice, ô Room Builder.</p></div></div><div style="height:5mm"></div>'
+li([(1,'Nút nghe','Nghe lại bao nhiêu lần cũng được.'),(2,'Khay đồ','Bấm một món rồi bấm một chấm trong phòng, hoặc kéo thả.'),(3,'Các chấm','Chỗ đặt được đồ. Có vài chỗ là bẫy.'),(4,'Check','Lần đầu: món sai trả về khay, bấm câu hỏi để nghe lại đúng đoạn.'),(5,'Names','Hiện tên tiếng Anh của đồ trong phòng.')])
+do(['Mở <b>B02</b> (Giáng sinh ở nhà bà), bấm nút nghe.','Kéo cây thông vào góc phòng, thử cả cách bấm món rồi bấm chỗ.','Cố tình đặt sai một món, bấm Check: món đó có về lại khay không?','Xong phòng: lời tả hiện ra, cụm chỉ vị trí tô vàng, bấm vào câu nào nghe câu đó.']))
page('Bảng nhiệm vụ','Lý do để các em làm hết bài: mỗi nhóm việc xong đều cộng XP.',
shot('quest.png',[(1,(516,256,584,44),(516,278)),(2,(516,116,584,110),(516,170))],crop=(150,50,980,455))+'<p class="cap">Học sinh thấy: việc cần làm và số XP. Mở từ tấm bảng ngọn núi trong lớp 3D, hoặc Practice, Missions.</p><div style="height:4mm"></div>'
+shot('teacher.png',[(3,(512,156,596,138),(512,224))],crop=(150,50,980,330))+'<p class="cap">Thầy thấy (tên và số ở đây là ví dụ): mỗi em đã xong bao nhiêu bài. Bấm vào tên để xem kỹ.</p><div style="height:4mm"></div>'
+li([(1,'Bốn thẻ','Hôm nay, Tuần này, Trọn bộ, Huy hiệu.'),(2,'Để dành mua','Em chọn món muốn mua, thanh vàng cho biết còn thiếu bao nhiêu XP.'),(3,'Chi tiết một em','Reading, Listening, trò chơi, và các bài lần đầu dưới 60%.'),('+','XP mỗi bài','Đạt từ 70%: +10. Trọn điểm lần đầu: +5. Đủ 6 màn một trò: +60.','o')]))
page('Phiếu test','Làm lần lượt, đúng thì đánh dấu. Ô cuối để ghi mã màn bị lỗi.',
'<table class="ck"><tr><th></th><th style="width:72mm">Việc thử</th><th>Đúng thì thấy</th><th style="padding-left:3mm">Ghi chú</th></tr>'+''.join(f'<tr><td><span class="sq"></span></td><td>{a}</td><td>{b}</td><td></td></tr>' for a,b in [
('Practice, bấm <b>Start: R01</b>, làm hết, bấm Check answers','Điểm hiện ở thanh dưới, mỗi câu có giải thích'),
('Mở <b>R02</b>, cố tình sai 2 câu, bấm Check','Chỉ hiện gợi ý, chưa lộ đáp án. Bấm Try them again để sửa'),
('Mở <b>L07</b>, bấm nghe, tua lùi, đổi tốc độ','Tiếng rõ, tua đúng. Chấm xong có nút đọc lời bài nghe'),
('Mở <b>N01</b>, bấm Answer, bấm một câu xin nhắc lại','Khách nói lại câu vừa rồi, rõ hơn'),
('Mở <b>N05</b> ở mức ★★★','Tiếng mưa lớn nhưng vẫn nghe được ý chính'),
('Mở <b>D01</b>, xem phim, chọn vai, bấm Action!','Vai của mình im tiếng, chữ chạy vàng đúng lúc'),
('Mở <b>B02</b>, kéo thả đủ 7 món, bấm Check','Món đúng có dấu tích, món sai về lại khay'),
('Study room, vào lớp 3D, tới tấm bảng ngọn núi, bấm E','Bảng nhiệm vụ mở ra ngay trên lớp học'),
('Trong lớp 3D: tới buồng điện thoại đỏ, bấm E','Vào thẳng một cuộc gọi. Đóng lại thì về đúng lớp học'),
('Trong lớp 3D: tới nhà búp bê, bấm E','Vào một căn phòng. Thoát ra thì về lại lớp học'),
('Practice, bấm <b>Class progress</b>','Danh sách từng em, bấm tên xem chi tiết'),
('<b>Điện thoại thật</b>: làm lại L07, N01, D01, B02, bật loa','Có tiếng, chữ không bị che, kéo thả được'),
('Trang xem thử <b>Giao tiếp 3D</b>: làm xong R01','Bảng nhiệm vụ nhảy số, có dòng +XP')])+'</table>')
T=IX['t']
def row(e,c): return f'<div class="{c}"><b>{e[0]}</b><span>{h(T[e[1]][1] if e[2] else e[5])}</span><i>{e[4]} phút</i></div>'
def sect(k,c): x=IX['s'][k]; return f'<section><h3>{h(x[0])}<small>{h(x[1])}</small></h3>'+''.join(row(e,c) for e in IX['e'] if e[2]==k)+'</section>'
def misc(L,c,t,s_): return f'<section><h3>{t}<small>{s_}</small></h3>'+''.join(row(e,c) for e in IX['e'] if not e[2] and e[0][0]==L)+'</section>'
gg=lambda k:f'<section><h3>{IX["gm"][k][1]}<small>{IX["gm"][k][0]}</small></h3>'+''.join(f'<div class="G"><b>{e[0]}</b><span>{h(e[5])}</span><i>{e[4]} phút</i></div>' for e in IX['g'] if e[0][0]==k)+'</section>'
page('Danh sách mã: Reading và trò chơi','Mỗi bài đọc lớn có 4 hoặc 5 dạng câu hỏi IELTS khác nhau.','<div class="cd">'+''.join(sect(f'P{k}','R') for k in range(1,9))+misc('R','R','Bài kỹ năng nhỏ','Không cần đọc bài dài')+'</div><div class="cd c3">'+gg('N')+gg('D')+gg('B')+'</div>')
page('Danh sách mã: Listening','Tám bài nghe theo Part 1 đến Part 4, và mười bài rèn tai.','<div class="cd big">'+''.join(sect(f'A{k}','L') for k in range(1,9))+misc('L','L','Bài rèn tai','Tên, số, âm khó')+'</div>')
CSS+='''.cd.c3{columns:auto;display:grid;grid-template-columns:1fr 1fr 1fr;gap:7mm;margin-top:3mm;padding-top:4mm;border-top:.4mm solid #16282b}.cd.c3 section{margin:0}.cd.c3 div{grid-template-columns:9mm 1fr 11.500mm}.cd.big{font-size:10.200pt;line-height:1.45}.cd.big h3{font-size:11.300pt}.li.c3{grid-template-columns:1fr 1fr 1fr;gap:2.600mm 6mm}.li.c3 li{gap:2.400mm}.me{position:absolute;width:5mm;height:5mm;margin:-2.500mm 0 0 -2.500mm;border-radius:50%;background:#ffc53d;box-shadow:0 0 0 .8mm #16282b}'''
open('/tmp/kho/guide.html','w',encoding='utf8').write(f'<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>Phần mới nằm ở đâu: hướng dẫn test web lớp IELTS</title><style>{F}{CSS}</style></head><body>{"".join(P)}</body></html>')
from playwright.sync_api import sync_playwright
OUT='/tmp/kho/send/Phần mới nằm ở đâu - hướng dẫn test 23-12.pdf'
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':794,'height':1123}); pg.goto('file:///tmp/kho/guide.html'); pg.wait_for_timeout(1500)
    print('tràn trang:',pg.evaluate("""()=>[...document.querySelectorAll('.p')].map((p,i)=>{const f=p.querySelector('.ft').getBoundingClientRect().top;let m=0;for(const e of p.querySelectorAll('*:not(.ft):not(.ft *)')){if(e.closest('.sh'))continue;const r=e.getBoundingClientRect();if(r.height)m=Math.max(m,r.bottom)}return[i+1,Math.round(f-m)]}).filter(x=>x[1]<6)"""),'thiếu ảnh:',pg.evaluate("[...document.images].filter(i=>!i.naturalWidth).map(i=>i.src)"))
    pg.pdf(path=OUT,prefer_css_page_size=True,print_background=True); b.close()
import os; print(pn[0],'trang',os.path.getsize(OUT)//1024,'KB')
