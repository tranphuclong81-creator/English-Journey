# Quay clip luật chơi Rung Chuông Vàng ngay trong phòng 17 của web (không dựng lại phòng khác).
# Đồng hồ ảo: mỗi khung hình đi đúng 1/30 giây nên máy yếu vẫn ra hình mượt.
import sys,json,time,base64,os; sys.path[:0]=['/tmp/gate']
import h as HH
D=os.path.dirname(os.path.abspath(__file__)); R=os.path.dirname(os.path.dirname(os.path.dirname(D)))
VT=open(D+'/dongho.js',encoding='utf8').read()
def bell_src():
    s=open(R+'/js/class3d-bell.js',encoding='utf8').read()
    def rp(a,b):
        nonlocal s
        assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
    rp("const sfx=(n,...a)=>{if(hear())try{SF[n](...a)}catch(e){}};","const sfx=(n,...a)=>{(window.__S=window.__S||[]).push([performance.now(),n,a])};")
    rp("function music(lv){if(lv===MU.lv)return;","function music(lv){if(lv===MU.lv)return;(window.__S=window.__S||[]).push([performance.now(),'~nhac',[lv]]);")
    rp("if(hear())bellS(.95);","(window.__S=window.__S||[]).push([performance.now(),'~chuong',[.95]]);")
    rp("return{build,step,hold,view,","window.__bell=q=>eval(q);return{build,step,hold,view,")
    rp("function deal(g,i,o){","function deal(g,i,o){if(window.__DEAL&&window.__DEAL[i])return window.__DEAL[i];")
    rp("function net(){for(const p of inRm()){","function net(){if(window.__HOLD)return;for(const p of inRm()){")
    rp("else if(camM==='ring')","else if(camM==='clip')c=window.__CAMF(camT);else if(camM==='ring')")
    open('/tmp/clip/bell.js','w',encoding='utf8').write(s)
TEN=['Mít','Dừa','Na','Bắp','Cam','Sen','Ổi','Mận','Bơ']
# skin, tóc, màu tóc, mặt, mắt, da của từng bạn (tên bịa, không phải học sinh trong lớp)
LK=[[18,0,1,6,0,0,5,5],[45,0,0,7,1,0,3,2],[20,0,0,3,0,0,6,0],[47,0,1,0,0,0,8,0],[48,0,0,2,2,0,11,6],[40,0,0,1,0,0,2,0],[36,0,2,4,1,0,9,1],[46,0,0,5,0,0,0,3],[13,0,0,6,2,0,1,0]]
def peers(h='null',rm=17,n=9):
    return [dict(peer=f'p{i}',by=f'u{i}',kind='user',presence=dict(v=1,t=1,z=0,r=rm,n=TEN[i],o=0,p=[(i-4)*1.2,6,3.14],w=0,s=-1,g=0,d='',a='',l=LK[i],f=0,k='',m=0,e=dict(n=0),q=None,h=json.loads(h) if h!='null' else dict(b=1,j=i+2))) for i in range(n)]
class Quay(HH.H):
    def __init__(self,W=960,Hh=540,dsf=2,**k):
        bell_src(); self.dsf=dsf; super().__init__(W=W,Hh=Hh,owner=False,mock='/tmp/mock/mock3.js',init=VT,**k)
        self.c.route('**/class3d-bell.js*',lambda r:r.fulfill(path='/tmp/clip/bell.js',content_type='text/javascript'))
    def vao(self,rm=17):
        self.world(); self.room(rm); self.ev("p=>__ev('onPeers')({peers:p})",peers(rm=rm)); 
