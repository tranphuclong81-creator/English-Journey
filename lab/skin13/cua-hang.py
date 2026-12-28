# Đưa 10 bộ siêu anh hùng 66..75 vào cửa hàng, tủ đồ, bảng xếp hạng.   python3 lab/skin13/cua-hang.py   (chạy lại bao nhiêu lần cũng được)
import os
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/'
def ed(f,L):
    x=open(R+f,encoding='utf8').read()
    for a,c,n in L:
        if c in x: continue
        assert x.count(a)==n,(f,x.count(a),a); x=x.replace(a,c)
    open(R+f,'w',encoding='utf8').write(x)
GIA=3000
B=[(66,'Dơi Đêm','Áo choàng dơi, trăng tím sau lưng. Space: bắn dây móc rồi lượn. R: móc bạn lại gần. Q: rọi đèn gọi cả đàn dơi'),
(67,'Khổng Lồ Nổi Giận','Thân xanh cuồn cuộn, đá bay quanh người, càng giận càng mạnh. Space: nhổ đá ném. R: nhấc bạn lên ném. Q: vỗ tay thành bão'),
(68,'Giáp Phản Lực','Giáp bạc ráp vào người từng mảnh, màn hình ánh sáng sau lưng. Giữ Space: phụt lửa bay lên. R: cho bạn mượn giáp. Q: thắp sáng cả sân'),
(69,'Thần Búa Sấm','Búa thần đồng nặng trịch, mây dông theo sau. Space: búa kéo đi. R: cắm búa xuống đất, đố ai nhấc nổi. Q: gọi sấm vào búa'),
(70,'Pháp Sư Cổng Không Gian','Vòng phép cam rực sau lưng. Space: chớp cổng nhảy tới trước. R: đặt hai cổng, cả lớp đi qua được. Q: gập cả thành phố'),
(71,'Người Hạt Đậu','Thu nhỏ bằng hạt đậu, có đàn kiến theo hầu. Space: cưỡi kiến bay. R: ngồi lên vai bạn. Q: phóng to chậu hoa'),
(72,'Nữ Hoàng Nam Châm','Vương miện nam châm, sắt thép bay quanh. Space: bước lên bậc thang sắt. R: hút bạn vào rồi đẩy ra. Q: sắt thép nghe lệnh'),
(73,'Người Cây','Thân gỗ, đầu có tổ chim, vòm hoa sau lưng. Giữ Space: đi cà kheo rễ. R: bắc cầu cây cho cả lớp đi. Q: hoá nhà cây cho bạn leo lên'),
(74,'Kẻ Đổi Dạng','Da vảy đổi màu, ba mặt nạ bay sau đầu. Space: tan thành nước trườn đi. R: chép y hệt dáng bạn 15 giây. Q: trốn tìm, hoá thành chậu hoa, ghế, bụi cây'),
(75,'Cô Gái Dừng Thời Gian','Bánh xe đồng hồ chạy đúng giờ thật. Space: đánh dấu rồi quay lại chỗ cũ. R: dừng thời gian quanh mình. Q: tua ngược thời gian')]
D=''.join(",\n    [%d, '%s', '%s', %d, 'sa']"%(GIA,n,d,i) for i,n,d in B)
ed('js/daily-tasks.js',[(", 65, 'pd']];",", 65, 'pd']"+D+"];",1),
 ("var GROUPS = [['pd',","var GROUPS = [['sa', '⚡ Siêu Anh Hùng Thế Hệ Mới', 'Mười bộ mới, mỗi bộ ba kỹ năng: tự di chuyển, tác động lên bạn, đổi cả sân', [66, 67, 68, 69, 70, 71, 72, 73, 74, 75]], ['pd',",1),
 ("s <= 65","s <= 75",2),("v > 65 ? 0","v > 75 ? 0",1),("o <= 65 && o !== 7","o <= 75 && o !== 7",1),("8 tới 65 bộ mua","8 tới 75 bộ mua",1)])
ed('js/room-desks.js',[("Math.min(65,","Math.min(75,",3)])
ed('js/room3d-bridge.js',[("id > 65 ? 0","id > 75 ? 0",1),("66 trang phục","76 trang phục",1)])
ed('lab/shop/src/1-mat-bang.js',[("['sh','Siêu Anh Hùng Làng Mình',60,64]","['sa','Siêu Anh Hùng Thế Hệ Mới',66,75],['sh','Siêu Anh Hùng Làng Mình',60,64]",1),("lv:['#c8842a','#ffe2a8'],sh:","lv:['#c8842a','#ffe2a8'],sa:['#d3541a','#ffe0a8'],sh:",1)])
ed('lab/shop/src/3-skin.js',[("62,63,64,65];","62,63,64,65,66,67,68,69,70,71,72,73,74,75];",1),("['sh','as','dn','gl','vn','vip'].includes","['sa','sh','as','dn','gl','vn','vip'].includes",1)])
ed('js/ban-nhe-pk.js',[('65:["Đêm Vĩnh Hằng","#ff2a1f","#ff7a2a"]}','65:["Đêm Vĩnh Hằng","#ff2a1f","#ff7a2a"],66:["Đèn gọi dơi","#8f7bff","#d8ccff"],67:["Vỗ tay thành bão","#8dff4a","#e0ffb0"],68:["Thắp sáng cả sân","#38c8ff","#d8f6ff"],69:["Gọi sấm vào búa","#9fe4ff","#ffd98a"],70:["Gập cả thành phố","#ff8a2a","#ffe0a8"],71:["Phóng to chậu hoa","#8fe05a","#e4ffc0"],72:["Sắt thép nghe lệnh","#c49bff","#ffb8d8"],73:["Hoá nhà cây","#7fc93f","#ffe06a"],74:["Trốn tìm","#7fd8ff","#ffb8ee"],75:["Tua ngược thời gian","#ffd98a","#ff9ac0"]}',1)])
os.system('sh "%slab/shop/ghep.sh"'%R)
print('xong')
