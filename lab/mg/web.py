# Ghép nội dung thành js/mg-data.js. Chạy: python3 lab/mg/web.py (sau lab/mg/tieng.py nếu có thêm giọng)
import json,re,os,sys,hashlib; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); import noidung as N
G=N.gram(); W=N.words(); W7=N.words('tu7.txt'); R=N.bai('doc.txt')+N.bai('doc7.txt'); # tu7, doc7: tiếng Anh lớp 7 theo unit, luôn nối ở cuối vì bài làm lưu theo số thứ tự
L=N.bai('nghe.txt'); T=json.load(open(N.D+'tieng.json',encoding='utf8')) if os.path.exists(N.D+'tieng.json') else {}
# tên riêng: chữ viết hoa mà không đứng đầu câu ở đâu đó trong kho
P=set()
for t in G:
    for s in t['s']:
        x=N.full(s)
        for m in re.finditer(r"(?<![.?!]) ([A-Z][a-zA-Z']*)",x): P.add(m[1])
P|={'Lan','Mai','Nam','Hoa','Tom','Minh','Nga','Peter','English','Hanoi','Shakespeare','Russia','Mount','Everest','August','Sunday','Tet','Ha','Mr','Mum','Dad'}; P-={'The','She','He','It','We','They','Two','In','On','At','By','For','Is','Are','No','Yes','Because','Can','I\'m'}
out=dict(g=[dict(id=t['id'],lv=t['lv'],t=t['t'],p=t['p'],c=t['c'],w=t['w'],s=t['s']) for t in G],w=[dict(id=t['id'],lv=t['lv'],e=t['e'],t=t['t'],w=t['w']) for t in W]+[dict(id=t['id'],lv=t['lv'],e=t['e'],t=t['t'],u=7,w=t['w']) for t in W7],r=[dict(lv=b['lv'],e=b['e'],t=b['t'],v=b['v'],x=b['x'],q=b['q'],**({'u':b['u'],**({'k':b['k']} if b['k'] else {})} if 'u' in b else {})) for b in R],l=[dict(lv=b['lv'],e=b['e'],t=b['t'],v=b['v'],x=b['x'],q=b['q'],who={k:v[1] for k,v in b['who'].items()}) for b in L],p=sorted(P),a=T)
h={}
for f in('tu','tu7','cau','ht2','ht3','ht4','iel'):
    p=N.D+'../../audio/mg/'+f+'.mp3'
    if os.path.exists(p): h[f]=hashlib.md5(open(p,'rb').read()).hexdigest()[:6]
out['h']=h; out['i']=N.ielts()
s='/* Lớp mất gốc: ngữ pháp, từ vựng, bài đọc, bài nghe (tạo từ lab/mg/web.py, sửa ở lab/mg/*.txt) */\nwindow.I8_MGD='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';\n'
open(N.D+'../../js/mg-data.js','w',encoding='utf8').write(s); print(len(s)//1024,'KB; tên riêng',len(P),sorted(P)[:200])
