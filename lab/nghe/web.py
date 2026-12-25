# js/nghe-data.js: đề của các trò nghe mới. Mốc giờ băng lưu ở moc-so.json, moc-nghe.json
import json,os,shutil,sys
H=os.path.dirname(os.path.abspath(__file__)); ROOT='/home/claude/english-journey'; sys.path.insert(0,H)
for a,b in (('/tmp/lis/so.json','moc-so.json'),('/tmp/lis/nghe.json','moc-nghe.json')):
    if os.path.exists(a): shutil.copy(a,f'{H}/{b}')
SO=json.load(open(H+'/moc-so.json')); NG=json.load(open(H+'/moc-nghe.json')) if os.path.exists(H+'/moc-nghe.json') else {}
rd=lambda t:[round(x,2) for x in t]
O=dict(so={},dap={},doiy={},dai={},bd={},src={k:v for k,v in NG.get('src',{}).items() if '-' in k})
BO=('three five three seven, V.',)
for lv,L in SO.items(): O['so'][lv]=[dict(q=x['q'],a=x['a'],w=x['w'],f=x['f'],src=x['src'],t=rd(x['t']),v=x['v']) for x in L if not any(b in x['f'] for b in BO)]
def rows(f): return [l.rstrip('\n').split('|') for l in open(H+'/'+f,encoding='utf8') if l.strip() and l[0]!='#']
if 'doiy' in NG:
    for lv,L in NG['doiy'].items(): O['doiy'][lv]=[dict(q=x['q'],o=x['o'],w=x['w'],src=x['src'],T=[[a,b,*rd([c,d])] for a,b,c,d in x['T']]) for x in L]
if 'dap' in NG:
    for lv,L in NG['dap'].items(): O['dap'][lv]=[dict(s=x['s'],o=x['o'],w=x['w'],src=x['src'],t=rd(x['t']),t2=rd(x['t2']),v=x['v']) for x in L]
if 'dai' in NG:
    EX={}
    for r in rows('dai2.txt'): EX.setdefault(int(r[0]),[]).append(dict(q=r[1],o=r[2:5],w=r[5]))
    k=0
    for lv,L in NG['dai'].items():
        O['dai'][lv]=[]
        for x in L:
            k+=1; O['dai'][lv].append(dict(st=x['st'],h=x['h'],src=x['src'],T=[[a,*rd([b,c])] for a,b,c in x['T']],Q=[dict(q=x['q'],o=x['o'],w=x['w'])]+EX.get(k,[])))
if 'bando' in NG:
    from bando import M,lines
    LN=lines()
    for k,m in M.items(): O['bd'][k]=dict(n=m['n'],vi=m['vi'],d=m['d'],s={c:[x,y] for c,(x,y,_) in m['s'].items()},p=m['p'],t={c:rd(t) for c,t in NG['bando'][k].items()},f={c+str(j+1):t for c,(x,y,L) in m['s'].items() for j,t in enumerate(L)})
if 'goi' in NG:
    from goi import load
    O['goi']=[]
    for g in load():
        q=NG['goi'][g['id']]; cv=lambda T:[[s,*rd([a,b])] for s,a,b in T]
        O['goi'].append(dict(id=g['id'],lv=g['lv'],pic=g['pic'],noise=g['noise'],who=g['who'],at=g['at'],nm=g['nm'],vi=g['vi'],head=g['head'],open=[[w,cv(T)] for w,T in q['open']],close=[[w,cv(T)] for w,T in q['close']],ask=[[cv([a])[0],[' '.join(x[0] for x in b),*rd([b[0][1],b[-1][2]])]] for a,b in q['ask']],s=[dict(q=s['q'],ask=cv(z['ask']),V=[dict(T=cv(T),a=a,w=w) for T,(t,a,w) in zip(z['V'],s['V'])]) for s,z in zip(g['slots'],q['s'])]))
if 'phong' in NG:
    from phong import R,IT,VI,FILL
    O['ph']={r:dict(items=q['items'],spots={s:list(x) for s,x in q['spots'].items()},t={c:rd(t) for c,t in NG['phong'][r].items()}) for r,q in R.items()}; O['it']={k:[a,b,VI[k]] for k,(a,b) in IT.items()}; O['fill']=FILL
# câu nhấn, câu hỏi, đường lên xuống giọng (nhan_web.py)
if os.path.exists(H+'/moc-nhan.json'):
    J=json.load(open(H+'/moc-nhan.json')); O['nh']={k:{l:[dict(x,**({'t':rd(x['t'])} if 't' in x else {}),**({'V':[[h,rd(t),p,m] for h,t,p,m in x['V']]} if 'V' in x else {})) for x in v] for l,v in d.items()} for k,d in J.items()}
s='/* Đề của các trò nghe mới (tạo từ lab/nghe/web.py, không sửa tay) */\nwindow.I8_NGHE='+json.dumps(O,ensure_ascii=False,separators=(',',':'))+';\n'
open(ROOT+'/js/nghe-data.js','w',encoding='utf8').write(s); print({k:len(v) for k,v in O.items()},len(s)//1024,'KB')
