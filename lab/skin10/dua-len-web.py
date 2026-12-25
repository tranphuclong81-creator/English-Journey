# đưa 10 skin vào một bản kho: python3 ghep_web.py <thư mục kho>
import sys,os,shutil,re
R=sys.argv[1]; SRC='/home/claude/english-journey'
if R!=SRC:
    shutil.rmtree(R+'/lab/skin10',ignore_errors=True); shutil.copytree(SRC+'/lab/skin10',R+'/lab/skin10'); shutil.copy2(SRC+'/lab/3d/src/skin10.js',R+'/lab/3d/src/skin10.js')
def ed(f,L):
    s=open(R+'/'+f,encoding='utf8').read()
    for a,b,n in L:
        assert s.count(a)==n,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(R+'/'+f,'w',encoding='utf8').write(s)
g=open(R+'/lab/3d/src/gen.py',encoding='utf8').read()
if 'skin10.js' not in g: ed('lab/3d/src/gen.py',[("open('/tmp/p3d/skin5.js',encoding='utf8').read()","open('/tmp/p3d/skin5.js',encoding='utf8').read()+open('/tmp/p3d/skin10.js',encoding='utf8').read()",1)])
s=open(R+'/js/class3d.js',encoding='utf8').read(); b=open(SRC+'/lab/3d/src/skin10.js',encoding='utf8').read(); m='return{NEWG,BOOM5,SKE}})();\n'; assert s.count(m)==1
if 'Bộ sưu tập Ánh Sáng Việt' in s: i=s.index('/* ================= Bộ sưu tập Ánh Sáng Việt'); j=s.index('w=0}};\n})();\n',i)+len('w=0}};\n})();\n'); s=s[:i]+s[j:]
c='#aQ{min-height:48px;padding:6px 18px}'; c2='@media(max-width:1100px) and (min-width:701px){#aQ{font-size:14px;padding:5px 12px;max-width:152px;line-height:1.12}#aQ kbd{display:none}}'
if c2 not in s: assert s.count(c)==1; s=s.replace(c,c+c2)
s=s.replace(m,m+b); open(R+'/js/class3d.js','w',encoding='utf8').write(s)
d=open(R+'/js/daily-tasks.js',encoding='utf8').read()
if "50, 'as'" not in d:
    T=[('Thần Trống Đồng','Mặt trống đồng khổng lồ sau lưng, sáu vành hoa văn quay ngược chiều, chim Lạc bay vòng. Bấm Q: nhảy lên đánh trống, sáng cả sân'),('Sao Khuê Văn Miếu','Khuê Văn Các sau lưng, bia tiến sĩ trên lưng rùa, ao sen dưới chân. Bấm Q: sao Khuê rời cửa lầu, rọi sáng cả sân'),('Thuận Thiên Kiếm','Gươm thần Hồ Hoàn Kiếm, Rùa Vàng ngẩng đầu, mười thanh gươm nhỏ xoè quạt. Bấm Q: gươm hợp lại, chém một vòng sáng'),('Sơn Tinh Thủy Tinh','Nửa bên là núi ngọc, nửa bên là sóng lớn, voi chín ngà, gà chín cựa, ngựa chín hồng mao bay vòng. Bấm Q: dâng núi gọi sóng'),('Trăm Trứng Tiên Rồng','Quả trứng thần màu ngọc trai, rồng vàng quấn quanh, đôi cánh tiên. Bấm Q: trăm trứng nở thành trăm ngôi sao'),('Phượng Hoàng Cung Huế','Áo Nhật Bình, phượng hoàng xoè đuôi ghép từ hơn nghìn mảnh sành. Bấm Q: đuôi khép lại rồi bung ra'),('Thủy Đình Rối Nước','Chú Tễu trước thủy đình, hai con rồng phun nước, pháo hoa trên mái. Bấm Q: hai rồng phóng chéo qua đầu'),('Thư Viện Vô Tận','Kệ sách vòng cung chồng tầng lên mãi, chữ cái vàng bay lên, trang sách khổng lồ dưới chân. Bấm Q: bão sách'),('Cây Tri Thức','Cây cổ thụ có quả là từ tiếng Anh phát sáng, đom đóm bay quanh. Bấm Q: tán lá đổi đủ bốn mùa'),('Địa Cầu Ngôn Ngữ','Quả địa cầu bằng ánh sáng, đường bay từ Việt Nam toả đi khắp nơi, lời chào nhiều thứ tiếng. Bấm Q: nối vòng thế giới')]
    a=", 49, 'dn']];"; row=",\n".join("    [2000, '%s', '%s', %d, 'as']"%(n,t,50+i) for i,(n,t) in enumerate(T))
    ed('js/daily-tasks.js',[(a,", 49, 'dn'],\n"+row+"];",1),("var GROUPS = [['dn',","var GROUPS = [['as', '🥁 Bộ sưu tập Ánh Sáng Việt', 'Mười bộ mới, mỗi bộ một công trình Việt Nam hoặc một góc học tập khổng lồ sau lưng', [50, 51, 52, 53, 54, 55, 56, 57, 58, 59]], ['dn',",1),("'Năm bộ mới: mỗi bộ một hiệu ứng và một chiêu không bộ nào có'","'Năm bộ, mỗi bộ một hiệu ứng và một chiêu không bộ nào có'",1),("v >= 8 && v <= 49 ? v : 0","v >= 8 && v <= 59 ? v : 0",1),("v < 0 || v > 49 ? 0 : v","v < 0 || v > 59 ? 0 : v",1),("v < 0 || v > 49 ? 7 : v","v < 0 || v > 59 ? 7 : v",1),("if(!ownerMode || i < 0 || i > 49) return;","if(!ownerMode || i < 0 || i > 59) return;",1)])
    ed('js/room-desks.js',[("Math.min(49,","Math.min(59,",3)]); ed('js/room3d-bridge.js',[("id > 49 ? 0","id > 59 ? 0",1),("c3d-thumbs.webp: 50 trang phục","c3d-thumbs.webp: 60 trang phục",1)])
print('đã ghép vào',R)
