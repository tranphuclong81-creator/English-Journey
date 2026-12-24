# Bản class3d-film.js dùng trên web lớp: tạm giấu 8 phim 2 phút (D13 đến D20) vì tệp tiếng của chúng chưa đăng.   python3 lab/3d/src/live_film.py js/class3d-film.js <tệp ra>
import sys
s=open(sys.argv[1],encoding='utf8').read()
for a,b in (("const F2=['D13','D14','D15','D16','D17','D18','D19','D20'],","const F2=[],"),
 ("const L=i<7,z=-5.8+(i%7)*1.76;","const L=i<(EZ?7:3),z=EZ?-5.8+(i%7)*1.76:-3.6+(i%3)*4.1;"),
 ("[['Phim 2 phút',F2],['Phim dài',F1],['Phim ngắn',OLD]]","[['Phim dài',F1],['Phim ngắn',OLD]]")):
    assert s.count(a)==1,(s.count(a),a); s=s.replace(a,b)
open(sys.argv[2],'w',encoding='utf8').write(s)
