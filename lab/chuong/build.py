# Dựng js/class3d-bell.js (Đấu trường Chuông Vàng) từ các tệp trong lab/chuong/src.   Chạy từ thư mục gốc: python3 lab/chuong/build.py
import os
H=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(os.path.dirname(H));rd=lambda f:open(f,encoding='utf8').read()
pk=rd(R+'/lab/pk/src/pics.js');i=pk.index('function chartPic(');chart=pk[i:pk.index('\nfunction mapPic(',i)]
src='\n'.join(rd(f'{H}/src/{n}.js').rstrip() for n in('luat','tieng','canh','man','choi')).replace('//CHART',chart)
head='''/* ---------- Đấu trường Chuông Vàng: cả lớp thi trắc nghiệm IELTS cùng lúc, bục cao dần theo điểm, hạng nhất lên rung chuông ----------
   Dựng từ lab/chuong (đừng sửa tay tệp này: sửa trong lab/chuong/src rồi chạy lab/chuong/build.py). Câu hỏi: js/pk-data.js và js/bell-data.js */
window.C3D_BELL=K=>{const{T,S,Build,Cut,rb,box,cyl,sph,tor,cone,matS,matG,matP,M0,canvasTex,el,$,A,PI,TAU,CO,SI,clamp,sun}=K,RM=17,G0=new T.Group();S.add(G0);
'''
out=head+src+'};\n';open(R+'/js/class3d-bell.js','w',encoding='utf8').write(out);print('class3d-bell.js',len(out.encode()),'byte')
