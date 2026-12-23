# xuất dữ liệu 3 trò chơi: phần nhẹ vào danh mục (js/kho-index.js), phần nặng vào js/play-data.js
import json,os,sys
sys.path.insert(0,'/tmp/kho/play'); AU='/tmp/kho/au/play'; R='/home/claude/english-journey'
GM={'N':['Noisy Phone','Điện thoại ồn ào','Nghe điện thoại từ chỗ ồn, ghi vào phiếu'],'D':['Dub It!','Lồng tiếng phim','Chọn một vai, nói thay nhân vật'],'B':['Room Builder','Nghe rồi xếp phòng','Nghe tả căn phòng, đặt đồ đúng chỗ']}
TY={'phone':['Điện thoại ồn ào','Noisy phone call'],'dub':['Lồng tiếng','Dub a film'],'room':['Xếp phòng','Build a room']}
SRC=[]
def js(o): return json.dumps(o,ensure_ascii=False,separators=(',',':'))
def phone():
    from n import N,ASK
    pix=json.load(open('/tmp/film/pix.json')); D={'cafe':30,'station':30,'street':30,'airport':30,'rain':30,'party':32}; out=[]; ix=[]
    for c in N:
        j=json.load(open(f"{AU}/{c['id']}.json")); T=j['T']; who=[t for w,t in c['lines'] if w=='c']
        def rg(a,b): return [min(x[3] for x in T if x[0]==a),max(x[4] for x in T if x[0]==b)]
        I=[dict(q=q,a=a,t=rg(*r),w=w) for q,a,r,w in c['items']]
        for (q,a,r,w) in c['items']: assert c['lines'][r[0]][0]=='c' and c['lines'][r[1]][0]=='c',(c['id'],q)
        nm={'N01':'Amelia','N02':'Daniel','N03':'Hannah','N04':'Patrick','N05':'Owen','N06':'Megan'}[c['id']]
        out.append(dict(id=c['id'],y='phone',nm=c['name'],lv=c['lv'],m=c['mins'],q='Answer the phone and complete the notes. Write ONE WORD OR A NUMBER for each answer.',vi=c['vi'],at=c['at'],noise=c['noise'],nd=D[c['noise']],who=nm,head=c['head'],fx=pix[c['id']],i=I,L=dict(T=[[w,s,a,b,i] for i,w,s,a,b in T],end=j['end'],dur=j['end']),A=j['A'],ask=[list(x) for x in ASK]))
        ix.append([c['id'],'phone','',c['lv'],c['mins'],c['name'],len(I)])
    return out,ix
def build():
    E,ix=phone()
    for m in('d_export','b_export'):
        if os.path.exists(f'/tmp/kho/play/{m}.py'):
            a,b=__import__(m).out(); E+=a; ix+=b
    open(f'{R}/js/play-data.js','w').write('/* Trò chơi luyện nghe nói: lời thoại, câu hỏi, đáp án (tạo từ lab/kho/play, không sửa tay) */\nwindow.I8_PLAY_DATA='+js(E)+';\n')
    return ix
