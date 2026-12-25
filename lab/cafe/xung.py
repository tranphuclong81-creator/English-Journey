# Bếp trưởng máy tên Thầy Dài (Thầy Long đặt ngày 25/12): thầy xưng thầy, gọi học sinh là em; học sinh xưng em.
# Chỉ đổi phần nghĩa tiếng Việt, câu tiếng Anh và tiếng đã thu giữ nguyên. build.py và build_that.py gọi khi dựng.
import re
TEN='Thầy Dài'
T={'Đầu tiên mình làm gì?':'Đầu tiên thầy trò mình làm gì?','Mình nấu bao lâu nữa?':'Nấu bao lâu nữa em?','Được. Mình chờ nhé.':'Được. Thầy trò mình chờ nhé.','Mình cần mấy quả trứng?':'Cần mấy quả trứng em?','Tới phần vui nhất! Mình đặt gì lên bánh?':'Tới phần vui nhất! Đặt gì lên bánh đây em?','Mình viết gì lên bánh đây?':'Viết gì lên bánh đây em?',
 'Cố gắng tốt! Lần sau mình nấu tiếp nhé.':'Cố gắng tốt! Lần sau thầy trò mình nấu tiếp nhé.','Hả? Trong này ồn quá. Nói lại đi!':'Hả? Trong này ồn quá. Em nói lại đi!','Chào! Mình làm món gì đây?':'Chào em! Thầy làm món gì đây?'}
H={'Bạn có sao không? Để mình lấy băng cá nhân.':'Thầy có sao không? Để em lấy băng cá nhân.','Đầu tiên mình rửa rau.':'Đầu tiên là rửa rau.','Đừng lo. Mình cùng lau nhé.':'Thầy đừng lo. Thầy trò mình cùng lau nhé.','Mình cần hai quả trứng.':'Cần hai quả trứng.','Mình viết: Happy birthday!':'Viết: Happy birthday!'}
def _doi(v,i,u): 
    for a,b in (('Mình',i.capitalize()),('mình',i),('Bạn',u.capitalize()),('bạn',u)): v=re.sub(r'\b'+a+r'\b',b,v)
    return v
def thay(v): return T.get(v) or _doi(v,'thầy','em')
def em(v):
    if v in H: return H[v]
    if v.startswith('Mình cần '): return 'Cần '+v[9:]
    return _doi(v,'em','thầy')
def go(v):
    v=v.replace('Bảo Bảo vặn','Nói '+TEN+' vặn').replace('Bảo trộn','Nói trộn').replace('Bảo khách','Nói khách').replace('đầu bếp Bảo',TEN); return re.sub(r'\bBảo\b',TEN,v)
def beats(B):
    for b in B:
        b['go']=go(b['go']); q=b.get('ask'); ck=(q and q[0]=='b') or (not q and any(l[0]=='b' for l in b.get('ok',[])))
        if ck: b['say']=[[s[0],em(s[1])] for s in b['say']]
        for l in ([q] if q else [])+list(b.get('ok',[]))+[h['l'] for h in b.get('half',[])]+[n['l'] for n in b.get('no',[])]:
            if l[0]=='b': l[2]=thay(l[2])
    return B
