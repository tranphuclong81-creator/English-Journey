# dựng js/class3d-street.js từ street.js và phần diễn xuất của rạp phim; dựng js/talk-data.js từ talk.py và mốc giọng
import re,json,os,shutil,sys
R='/home/claude/english-journey/'; sys.path.insert(0,R+'lab/street'); from talk import T; from noi import N,PD
a=open(R+'lab/3d/src/film/actkit.js',encoding='utf8').read().split('\n'); pick=lambda k:next(l for l in a if l.startswith(k))
i=next(n for n,l in enumerate(a) if l.startswith('/* đặt nhân vật theo trạng thái s')); j=next(n for n,l in enumerate(a) if l.startswith('/* ---- rãnh khung hình'))
act='\n'.join([pick('const G1='),'const hold=()=>{};']+a[i+1:j])
s=open(R+'lab/street/street.js',encoding='utf8').read(); assert s.count('@@ACT@@')==1; open(R+'js/class3d-street.js','w',encoding='utf8').write(s.replace('@@ACT@@',act))
m=json.load(open('/tmp/talk/marks.json')) if os.path.exists('/tmp/talk/marks.json') else {}; out=[]; os.makedirs(R+'audio/talk',exist_ok=True)
def noi(id,i):
    q=N[id][i]; o={'go':q['go'],'need':q['need'],'key':q['key']}
    if q['soft']: o['soft']=q['soft']
    if q['info']: o['info']=q['info']
    if q['half']: o['half']=[{'p':a,'l':[b,v]} for a,b,v in q['half']]
    if q['no']: o['no']=[{'p':z[0],'k':z[1]} if len(z)==2 else {'p':z[0],'l':[z[1],z[2]],'tip':z[3]} for z in q['no']]
    return o
for c in T:
    out.append({'id':c['id'],'who':c['who'],'job':c['job'],'ti':c['ti'],'t':[{'n':q[0],'v':q[1],'em':q[2],'a':q[3],'av':q[4],'b':q[5],'c':q[6],**noi(c['id'],i)} for i,q in enumerate(c['t'])],'e':c['e'],'m':m.get(c['id'],{})})
    f=f"/tmp/talk/out/{c['id']}.mp3"
    if os.path.exists(f) and c['id'] in m: shutil.copy(f,R+'audio/talk/')
open(R+'js/talk-data.js','w',encoding='utf8').write('/* Tám cuộc nói chuyện ở Phố nói chuyện, mức A2 (dựng từ lab/street/build.py, không sửa tay).\n   t: năm lượt; n lời nhân vật, v nghĩa, a câu mẫu, b câu kỳ, c câu lạc đề (kèm phản ứng, mách nhỏ); go việc cần nói, need ý phải có, half mới nói một phần, no nói trúng câu kỳ hoặc lạc đề (xem lab/street/noi.py và js/speak.js). m: mốc giây trong audio/talk/<id>.mp3. */\nwindow.I8_TALK='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';window.I8_TALK.pd='+json.dumps([list(z) for z in PD],ensure_ascii=False)+';\n')
print('có tiếng',[c['id'] for c in T if c['id'] in m])
