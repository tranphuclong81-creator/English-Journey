# ghép sáu phim dài vào dữ liệu trò chơi của web (play-data.js, kho-index.js) và chép tiếng
import sys,json,shutil,os; sys.path.insert(0,'/tmp/kho/play'); from d2_export import out,F2
R='/home/claude/english-journey/'; p=R+'js/play-data.js'; s=open(p,encoding='utf8').read(); i=s.index('['); j=s.rindex(']')+1; L=json.loads(s[i:j]); N=out(); ids={n['id'] for n in N}; L=[e for e in L if e['id'] not in ids]; k=max(n for n,e in enumerate(L) if e['id'][0]=='D')+1; L[k:k]=N
open(p,'w',encoding='utf8').write(s[:i]+json.dumps(L,ensure_ascii=False,separators=(',',':'))+s[j:])
p=R+'js/kho-index.js'; s=open(p,encoding='utf8').read(); a='["D06","dub","",3,5,"Shh! Surprise!",5]'; assert a in s
for f in F2:
    if f'["{f["id"]}"' not in s: b=json.dumps([f['id'],'dub','',f['lv'],f['mins'],f['name'],10],ensure_ascii=False,separators=(',',':')); s=s.replace(a,a+','+b); a=b
open(p,'w',encoding='utf8').write(s)
for f in N: shutil.copy(f"/tmp/kho/au/play/{f['id']}.mp3",R+'audio/play/')
print([ (n['id'],len(n['L']),os.path.getsize(R+'audio/play/'+n['id']+'.mp3')//1024) for n in N])
