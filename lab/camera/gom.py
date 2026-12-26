# Gom chữ cho trang camera: động từ + câu mẫu, cụm từ, từ vựng Lớp mất gốc + câu mẫu -> w2/tu.js (không còn hình)
import json,re
R=lambda f:[l.rstrip('\n').split('|') for l in open(f,encoding='utf8') if l.strip() and l[0]!='#']
CD={p[0]:p[1:] for p in R('cau_dt.txt')}; CT={p[0]:p[1:] for p in R('cau_t.txt')}
V=[[p[0],p[1],p[2],p[3],[k.strip() for k in p[4].split(',')],CD.pop(p[0])] for p in R('dong_tu.txt')]
C=[p[:3] for p in R('cum.txt')]; vs={v[0] for v in V}; W=[]; seen=set()
for p in R('/home/claude/ej-gop/lab/mg/tu.txt'):
    if len(p)<4 or p[0] in vs or p[1]=='v' or p[0] in seen: continue
    seen.add(p[0]); W.append([p[0],p[2],p[3],CT.pop(p[0],None)])
print(len(V),len(C),len(W),'có câu',sum(w[3] is not None for w in W),'thừa',list(CD),list(CT)[:9])
o='/* V: [nguyên mẫu, quá khứ, cột 3, nghĩa, cách nói tiếng Việt, câu [chủ ngữ, phần sau, chủ ngữ Việt, vị ngữ Việt, *]]; C: [cụm, động từ, nghĩa]; W: [từ, phiên âm, nghĩa, [câu, nghĩa câu]] */\nwindow.CAM={"V":['+',\n'.join(json.dumps(v,ensure_ascii=False) for v in V)+'],\n"C":['+',\n'.join(json.dumps(v,ensure_ascii=False) for v in C)+'],\n"W":['+',\n'.join(json.dumps(v,ensure_ascii=False) for v in W)+']};\n'
open('w2/tu.js','w',encoding='utf8').write(o)
