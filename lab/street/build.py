# dựng js/class3d-street.js từ street.js và phần diễn xuất của rạp phim; dựng js/talk-data.js từ talk.py và mốc giọng
import re,json,os,shutil,sys
R='/home/claude/english-journey/'; sys.path.insert(0,R+'lab/street'); from talk import T
a=open(R+'lab/3d/src/film/actkit.js',encoding='utf8').read().split('\n'); pick=lambda k:next(l for l in a if l.startswith(k))
i=next(n for n,l in enumerate(a) if l.startswith('/* đặt nhân vật theo trạng thái s')); j=next(n for n,l in enumerate(a) if l.startswith('/* ---- rãnh khung hình'))
act='\n'.join([pick('const MOOD='),pick('function faceOf('),pick('const G1='),'const hold=()=>{};']+a[i+1:j])
s=open(R+'lab/street/street.js',encoding='utf8').read(); assert s.count('@@ACT@@')==1; open(R+'js/class3d-street.js','w',encoding='utf8').write(s.replace('@@ACT@@',act))
m=json.load(open('/tmp/talk/marks.json')) if os.path.exists('/tmp/talk/marks.json') else {}; out=[]; os.makedirs(R+'audio/talk',exist_ok=True)
for c in T:
    out.append({'id':c['id'],'who':c['who'],'job':c['job'],'ti':c['ti'],'t':[{'n':q[0],'v':q[1],'em':q[2],'a':q[3],'av':q[4],'b':q[5],'c':q[6]} for q in c['t']],'e':c['e'],'m':m.get(c['id'],{})})
    f=f"/tmp/talk/out/{c['id']}.mp3"
    if os.path.exists(f) and c['id'] in m: shutil.copy(f,R+'audio/talk/')
open(R+'js/talk-data.js','w',encoding='utf8').write('/* Tám cuộc nói chuyện ở Phố nói chuyện, mức A2 (dựng từ lab/street/build.py, không sửa tay).\n   t: năm lượt; n lời nhân vật, v nghĩa, a câu đáp hay nhất, b và c hai câu chưa ổn kèm phản ứng và mách nhỏ. m: mốc giây trong audio/talk/<id>.mp3. */\nwindow.I8_TALK='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';\n')
print('có tiếng',[c['id'] for c in T if c['id'] in m])
