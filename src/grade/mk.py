import json, re, sys
sys.path.insert(0,'/home/claude/grade')
NAMES={'TR':'Task Response · Trả lời đề','TA':'Task Achievement · Hoàn thành yêu cầu','CC':'Coherence & Cohesion · Mạch lạc và liên kết','LR':'Lexical Resource · Từ vựng, chính tả','GRA':'Grammatical Range & Accuracy · Ngữ pháp'}
def wc(s): return len(re.sub(r'\*\*|\[[a-z]\]|\[/[a-z]\]|\[n\].*?\[/n\]','',s).split())
def mk(fn, student, task, title, prompt, intro_note, crit, overall, original, fixed, links, ex1, ex2, ans1, ans2, filename):
    d={'task':task,'student':student,'title':title,'prompt':prompt,'intro_note':intro_note,'crit':{},'overall':overall,
       'legend':'Xanh = ngữ pháp · Tím = dùng từ · Cam = nội dung (lạc ý / lặp ý / thiếu ý)','original':original,'fixed':fixed,
       'links':links,'ex1':ex1,'ex2':ex2,'ans1':ans1,'ans2':ans2,'filename':filename}
    n=wc(fixed); d['fixed_note']='Bài sửa (%d từ · giữ ý và cách chia đoạn của con, in đậm = chỗ đã sửa/thêm)'%n
    for k,(near,mine,good,bad,say) in crit.items():
        d['crit'][k]={'name':NAMES[k],'near':near,'mine':mine,'good':good,'bad':bad,'say':say}
    json.dump(d,open('/home/claude/grade/data/%s.json'%fn,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
    print(fn,'fixed words',n, 'orig words', wc(original))
