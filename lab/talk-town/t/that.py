import sys,time; sys.path.insert(0,'/home/claude/town/t'); from nen import *
with sync_playwright() as p:
    b=launch(p); g=b.new_page(viewport={'width':420,'height':260}); enter(g,'Long')
    g.evaluate("()=>{const M=TT.ms,k=TT.marks.flatMap(k=>k.ms).find(m=>m.id==='h3');TT.warp(-41.4,-45,0);M.start(k)}")
    t=time.time(); last=None; w=0
    while time.time()-t<280:
        s=g.evaluate("()=>{const M=TT.ms,S=M.S;if(M.wm)return{w:M.wm.i,t:M.wm.L[M.wm.i].e};if(M.qz)return{q:M.qz.i,l:M.qz.lock,t:M.qz.q.x};if(document.querySelector('#end'))return{e:1};if(!S)return null;return{k:S.k,ph:S.ph,t:M.step.s?M.f(M.step.s[0][0]):'',v:TT.voice.on}}")
        if s and s.get('e'): break
        if s is None: print('mất nhiệm vụ'); break
        key=json.dumps(s)
        if key!=globals().get('pk'): globals()['pk']=key; print(round(time.time()-t),key[:150],flush=True)
        if (key!=last or time.time()-w>2.5) and ('w' in s or s.get('q') is not None and not s['l'] or s.get('ph')=='you'): last=key; w=time.time(); g.wait_for_timeout(500); g.evaluate("t=>HEAR(t)",s['t'].replace('…','').lower())
        if s.get('ph')=='pick': g.evaluate("()=>{const i=TT.ms.items.findIndex(x=>x.val==='304');TT.ms.pick(i)}"); g.wait_for_timeout(1200)
        g.wait_for_timeout(200)
    print('chạy thật có tiếng, có hình:',g.evaluate("!!document.querySelector('#end')"),round(time.time()-t),'giây'); print(g.inner_text('#end p >> nth=0'))
