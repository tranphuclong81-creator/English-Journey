# Dựng js/cafe-talk.js từ talk.py và mốc giọng; chép tiếng vào audio/cafe/. Chạy sau gen.py.
import json,os,shutil,sys
R='/home/claude/english-journey/'; sys.path.insert(0,R+'lab/cafe'); from talk import *; import xung
MK='/tmp/cafe/marks.json'; m=json.load(open(MK)) if os.path.exists(MK) else {}; os.makedirs(R+'audio/cafe',exist_ok=True)
L=lambda l:[l[0],l[1],l[2],l[3],l[4]]; G=[]
for q in D:
    B=[]
    for x in q['beats']:
        o={k:x[k] for k in ('k','at','go','need','key') }; o['say']=[list(s) for s in x['say']]
        if x['ok']: o['ok']=[L(l) for l in x['ok']]
        if x['ask']: o['ask']=L(x['ask'])
        if x['soft']: o['soft']=x['soft']
        if x['half']: o['half']=[{'p':a,'l':L(l)} for a,l in x['half']]
        if x['no']: o['no']=[{'p':n[0],'l':L(n[1]),'tip':n[2] if len(n)>2 else ''} for n in x['no']]
        for k in ('act','info','pre','take','free','fly','two'):
            if x.get(k): o[k]=x[k]
        B.append(o)
    G.append({'id':q['id'],'name':q['name'],'p':q['p'],'tb':q['tb'],'day':q['day'],'intro':q['intro'],'order':q['order'],'beats':B,'gen':{k:list(t) for k,t in {**GEN,**extra(q['id'])}.items()},'m':m.get(q['id'],{})})
    f='/tmp/cafe/out/'+q['id']+'.mp3'
    if os.path.exists(f) and q['id'] in m: shutil.copy(f,R+'audio/cafe/')
if os.path.exists('/tmp/cafe/out/base.mp3'): shutil.copy('/tmp/cafe/out/base.mp3',R+'audio/cafe/')
for g in G: xung.beats(g['beats'])
CHEF={k:[t[0],xung.thay(t[1]),*t[2:]] for k,t in CHEF.items()}
O={'G':G,'MIA':{k:list(t) for k,t in MIA.items()},'CHEF':{k:list(t) for k,t in CHEF.items()},'BAR':BAR,'BAROK':BAROK,'ITEM':ITEM,'FOOD':FOOD,'NUM':NUM,'VIN':VIN,'m':m.get('base',{})}
open(R+'js/cafe-talk.js','w',encoding='utf8').write('/* Lời thoại Nhà hàng (dựng từ lab/cafe/talk.py bằng build.py, không sửa tay). Mỗi khách một chuyện; m là mốc giờ từng câu trong audio/cafe/<khách>.mp3. */\nwindow.C3D_CAFET='+json.dumps(O,ensure_ascii=False,separators=(',',':'))+';\n')
print('khách',len(G),'có tiếng',[q['id'] for q in D if q['id'] in m],os.path.getsize(R+'js/cafe-talk.js')//1024,'KB')
# ---- bếp ----
from cook import C as CK,W as CW,END as CE
Z=[]
for q in CK:
    B=[]
    for x in q['beats']:
        o={k:x[k] for k in ('k','go','need','key','do')}; o['say']=[list(s) for s in x['say']]; o['ok']=[L(l) for l in x['ok']]
        if x['ask']: o['ask']=L(x['ask'])
        if x['soft']: o['soft']=x['soft']
        if x['half']: o['half']=[{'p':a,'l':L(l)} for a,l in x['half']]
        if x['no']: o['no']=[{'p':n[0],'l':L(n[1]),'tip':n[2] if len(n)>2 else ''} for n in x['no']]
        if x['info']: o['info']=x['info']
        B.append(o)
    a='ck_'+q['id']; Z.append({'id':q['id'],'name':q['name'],'vi':q['vi'],'tb':q['tb'],'intro':q['intro'],'beats':B,'words':q['words'],'m':m.get(a,{})})
    if os.path.exists(f'/tmp/cafe/out/{a}.mp3') and a in m: shutil.copy(f'/tmp/cafe/out/{a}.mp3',R+'audio/cafe/')
if os.path.exists('/tmp/cafe/out/ckw.mp3'): shutil.copy('/tmp/cafe/out/ckw.mp3',R+'audio/cafe/')
for g in Z: xung.beats(g['beats'])
CE={k:[v[0],xung.thay(v[1]),*v[2:]] for k,v in CE.items()}
open(R+'js/cook-talk.js','w',encoding='utf8').write('/* Lời thoại trong bếp (dựng từ lab/cafe/cook.py bằng build.py, không sửa tay). do: việc tay làm sau khi nói xong. */\nwindow.C3D_COOKT='+json.dumps({'C':Z,'W':CW,'END':{k:list(v) for k,v in CE.items()},'m':m.get('ckw',{})},ensure_ascii=False,separators=(',',':'))+';\n')
print('món',len(Z),'có tiếng',[q['id'] for q in CK if 'ck_'+q['id'] in m],os.path.getsize(R+'js/cook-talk.js')//1024,'KB')
# ---- khách ----
from khach import V,TOT,MENU
Z=[]
for q in V:
    B=[]
    for x in q['beats']:
        o={k:x[k] for k in ('k','at','go','need','key')}; o['say']=[list(z) for z in x['say']]
        if x['ok']: o['ok']=[L(l) for l in x['ok']]
        if x['ask']: o['ask']=L(x['ask'])
        if x['soft']: o['soft']=x['soft']
        if x['half']: o['half']=[{'p':a,'l':L(l)} for a,l in x['half']]
        if x['no']: o['no']=[{'p':n[0],'l':L(n[1]),'tip':n[2] if len(n)>2 else ''} for n in x['no']]
        if x.get('br'): o['br']=[[a,[L(l) for l in z]] for a,z in x['br']]
        if x.get('per'): o['per']={k:list(t) for k,t in x['per'].items()}
        for k in ('act','info','pre','take','total'):
            if x.get(k): o[k]=x[k]
        B.append(o)
    Z.append({'id':q['id'],'name':q['name'],'vi':q['vi'],'intro':q['intro'],'beats':B,'words':q['words'],'m':m.get(q['id'],{})})
    if os.path.exists(f"/tmp/cafe/out/{q['id']}.mp3") and q['id'] in m: shutil.copy(f"/tmp/cafe/out/{q['id']}.mp3",R+'audio/cafe/')
open(R+'js/guest-talk.js','w',encoding='utf8').write('/* Lời thoại vai khách ở Nhà hàng (dựng từ lab/cafe/khach.py bằng build.py, không sửa tay). */\nwindow.C3D_GUESTT='+json.dumps({'V':Z,'TOT':{k:list(v) for k,v in TOT.items()},'MENU':MENU},ensure_ascii=False,separators=(',',':'))+';\n')
print('lần làm khách',len(Z),'có tiếng',[q['id'] for q in V if q['id'] in m],os.path.getsize(R+'js/guest-talk.js')//1024,'KB')
