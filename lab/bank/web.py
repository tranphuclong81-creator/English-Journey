# js/word-bank.js: kho từ cho các màn chơi mãi. Mốc giờ của băng nằm ở moc.json
import json,re,os,shutil
from bank import load,H
ROOT='/home/claude/english-journey'
if os.path.exists('/tmp/lis/bank.json'): shutil.copy('/tmp/lis/bank.json',H+'/moc.json')
MK=json.load(open(H+'/moc.json')); IPA=json.load(open(H+'/ipa.json')); B=load(); WS={b['w'] for b in B}
IR=dict(choose='chose chosen',throw='threw thrown',overcome='overcame',undergo='undergoing underwent',withdraw='withdrew',forget='forgot',weigh='weighs',tidy='tidied',dwindle='dwindling')
GR={}
for i,l in enumerate(l for l in open(H+'/gan.txt',encoding='utf8') if l.strip() and l[0]!='#'):
    for w in l.split():
        if w not in WS: print('gan: lạ',w)
        if w in GR: print('gan: hai nhóm',w)
        GR[w]=i+1
def surf(w,s):
    for m in re.finditer(r"[A-Za-z'’-]+",s):
        x=m.group().lower()
        if x==w or x in IR.get(w,'').split(): return m.group()
    st=re.sub(r'(e|y)$','',w)
    for m in re.finditer(r"[A-Za-z'’-]+",s):
        x=m.group().lower()
        if x.startswith(st) and len(x)<=len(w)+4: return m.group()
    print('không thấy',w,'trong',s); return ''
ALT={'commute':[0,2,1,3],'tradition':[0,2,1,3],'abundant':[0,2,1,3]}
R=[]
for b in B:
    m=MK['S'].get(b['w']); h=MK['W'].get(b['w'])
    if not m or not h: print('thiếu băng',b['w'])
    r=[b['w'],b['p'],b['vi'],b['d'],b['sy'],b['co'],b['c'],b['sv'],b['er'],b['fk'],b['tp'],b['tn'],IPA[b['w']],b['lv'],surf(b['w'],b['s']),GR.get(b['w'],0),m[0] if m else '',[round(x,2) for x in m[1:3]] if m else [],[round(x,2) for x in h] if h else [],m[3] if m else '']
    if b['w'] in ALT: r.append([b['c'][i] for i in ALT[b['w']]])
    # chữ đúng và chữ thật phải có trong câu
    if not re.search(r'(?<![\w-])'+re.escape(b['er'][1])+r'(?![\w-])',b['s']): print('er không có trong câu:',b['w'],b['er'][1],'|',b['s'])
    if not re.search(r'(?<![\w-])'+re.escape(b['fk'][1])+r'(?![\w-])',b['s']): print('fk không có trong câu:',b['w'],b['fk'],'|',b['s'])
    R.append(r)
RO={};k=None
for l in open(H+'/ro.txt',encoding='utf8'):
    l=l.rstrip('\n')
    if not l or l[0]=='#': continue
    if l[0]=='=': k=l[1:]; RO[k]={}; continue
    lv,n,c=l.split('|'); RO[k].setdefault(lv,[]).append([n,[t.split('>') for t in c.split(';')]])
CH=[];cur=None
for l in open(H+'/chop.txt',encoding='utf8'):
    l=l.rstrip('\n')
    if not l or l[0]=='#': continue
    if l[0]=='=': a=l[1:].split('|'); cur=[int(a[0]),a[1],a[2],'',[]]; CH.append(cur)
    elif l[0]=='?': cur[4].append(l[1:].split('|'))
    else: cur[3]=l
# nội dung nói, viết, kể chuyện: noi_u (burger), noi_k (khinh khí cầu), noi_d (tranh luận), ke_a (tả cho người ngoài hành tinh), tr_c (truyện tranh)
def tx(f,n): return [l.rstrip('\n').split('|') for l in open(H+'/'+f,encoding='utf8') if l.strip() and l[0]!='#' and (len(l.split('|'))==n or print('sai số cột',f,l[:50]))]
LV={b['w']:b['lv'] for b in B}; SP=dict(u={},k={},d={},c={},a={})
for r in tx('noi_u.txt',6): SP['u'].setdefault(r[0],[]).append(r[1:])
for r in tx('noi_k.txt',10): SP['k'].setdefault(r[0],[]).append([r[1],r[2],r[3].split(';'),r[4],r[5:9],[x.split('=') for x in r[9].split(';')]])
for r in tx('noi_d.txt',10): SP['d'].setdefault(r[0],[]).append([r[1],r[2:5],r[5:8],r[8].split(';'),r[9].split(';')])
for r in tx('tr_c.txt',13): SP['c'].setdefault(r[0],[]).append([r[1:9],r[9],r[10:13]])
for r in tx('ke_a.txt',5): SP['a'].setdefault(str(LV[r[0]]),[]).append([r[0],r[4],[[x.split(':',1)[0],x.split(':',1)[1].replace('/','|')] for x in r[1:4]]])
D=dict(w=R,ro=RO,ch=CH,sp=SP)
s='/* Kho từ của các màn chơi mãi (tạo từ lab/bank/web.py, không sửa tay): '+str(len(R))+' từ, 4 mức */\nwindow.I8_BANK='+json.dumps(D,ensure_ascii=False,separators=(',',':'))+';\n'
open(ROOT+'/js/word-bank.js','w',encoding='utf8').write(s); print(len(R),'từ',len(s)//1024,'KB')
