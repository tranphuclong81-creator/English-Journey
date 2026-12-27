import sys; sys.path.insert(0,'/home/claude/town/t'); from nen import *
ids=sys.argv[1:] or ['s1','s2','s3','r1','r2','r3','h1','h2','h3','l1','l2','l3','p1','p2','p3']
with sync_playwright() as p:
    b=launch(p); g=b.new_page(viewport={'width':900,'height':520}); enter(g); g.evaluate(FAST)
    for i in ids:
        r=g.evaluate('i=>BOT(i)',i); e=g.evaluate('QUIZ()'); print(i,'ĐƯỢC' if r['ok'] and e else 'HỎNG',r['s'],'' if r['ok'] and e else json.dumps(r,ensure_ascii=False)[-900:],flush=True); 
        if i[0]=='r': print('  ',[x for x in r['rec'] if isinstance(x,str)])
        g.evaluate("()=>{document.querySelectorAll('.pn').forEach(e=>e.remove());if(TT.ms.S)TT.ms.quit();TT.ms.qz=null;document.querySelector('#q').hidden=true}")
    print('thiếu tiếng',set(g.evaluate('NOVOICE')).__len__(),list(set(g.evaluate('NOVOICE')))[:12])
