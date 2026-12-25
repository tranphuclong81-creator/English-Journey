import sys; sys.path.insert(0,'/tmp/kho'); from srv import start
from playwright.sync_api import sync_playwright
_,U=start('/home/claude/ej-gop'); s=open('/tmp/gate/ch/thu.py').read(); PG=s.split("PG='",1)[1].split("'\n",1)[0]
JS='''window.__s={};const mk=p=>({set:async d=>{__s[p]=d;(sb[p]||[]).forEach(f=>f({exists:true,data:()=>d,metadata:{}}))},get:async()=>({exists:!!__s[p],data:()=>__s[p]}),acquire:async()=>({acquired:true,expiresAt:new Date(Date.now()+1000).toISOString()}),onSnapshot:f=>{(sb[p]=sb[p]||[]).push(f)}}),sb={};
const st=()=>({docs:Array.from({length:15},(_,i)=>({id:'s'+i,data:()=>({g:(__s['c3d/bell']||{}).g,n:'Bạn '+(i+1),t:i,a:[]})}))});window.I8_MYNAME='T';window.CLS_AUTH=Promise.resolve({db:{doc:mk,collection:c=>({doc:k=>mk(c+'/'+k),get:async()=>st(),onSnapshot:f=>{setTimeout(()=>f(st()),50)}})},myId:'tv',isOwner:true});'''
with sync_playwright() as pw:
    b=pw.chromium.launch(); p=b.new_page(viewport={'width':1920,'height':1080}); er=[]; p.on('pageerror',lambda e:er.append(str(e)[:200])); p.on('console',lambda m:m.type=='error' and 'ERR' not in m.text and er.append(m.text[:200])); p.route('**/fonts.g*/**',lambda r:r.abort()); p.route('**/thu.html',lambda r:r.fulfill(body=PG,content_type='text/html')); p.add_init_script(JS); p.goto(U+'/thu.html'); p.wait_for_timeout(300); p.evaluate("()=>{I8_CHUONG.open()}"); p.wait_for_timeout(2500)
    n=0; seen={}; bad=[]
    p.evaluate("()=>document.querySelector('#cnHost').shadowRoot.querySelector('.go').click()"); p.wait_for_timeout(400)
    # chiếu thử nhiều câu khác nhau ở cùng một chỗ, đo chữ có bị tràn hay quá nhỏ
    ids=p.evaluate("()=>{const K=new Set('bs bn bf bt bp bg mean word syx syn cox col gap gpx erx err chx chart tfx'.split(' '));return I8_PK_DATA.q.concat(I8_BELL_DATA.q).filter(q=>K.has(q.k)).map(q=>[q.id,q.k])}"); from collections import defaultdict; G=defaultdict(list); [G[k].append(i) for i,k in ids]
    M="()=>{const r=document.querySelector('#cnHost').shadowRoot,o=[];const tx=r.querySelector('.q .x>div');const f=e=>parseFloat(getComputedStyle(e).fontSize);r.querySelectorAll('.a span>div').forEach(t=>{const s=t.parentNode;if(t.scrollHeight>s.clientHeight+2||t.scrollWidth>s.clientWidth+2)o.push('tràn đáp án '+t.textContent.slice(0,30))});if(tx&&(tx.scrollHeight>tx.parentNode.clientHeight+3))o.push('tràn câu hỏi');return{o,q:tx?f(tx):null,a:f(r.querySelector('.a span>div'))}}"
    lo={}
    for k,L in G.items():
        for j in range(0,len(L),12 if len(L)>60 else 6):
            c=(L[j:j+12]+L)[:12]
            while len(c)<12: c+=L
            for sh in('ask','show'):
                p.evaluate("([Q,sh])=>{const d=I8_CHUONG.dbg,D=d.D;D.Q=Q.slice(0,12);D.g='g'+Math.random();const N=new Map(I8_PK_DATA.q.concat(I8_BELL_DATA.q).map(q=>[q.id,q]));D.N=D.Q.map(i=>N.get(i).o.length);D.L=Array(12).fill(15);D.r=null;D.fz=0;d.plan(D.L);D.K=[[Date.now()+d.CK.off-50,0,0]]}",[c[:12],sh])
                for i in range(0,12,3 if len(L)>60 else 2):
                    p.evaluate("([i,sh])=>{const d=I8_CHUONG.dbg;const s=d.seg(sh,i);d.D.r={i:11,ok:0,R:{}};d.D.K=[[Date.now()+d.CK.off-50,s.a+.3,0]]}",[i,sh]); p.wait_for_timeout(75); m=p.evaluate(M); n+=1
                    if m['o']: bad.append((c[i],sh,m['o']))
                    q=lo.setdefault(k,[999,999]); q[0]=min(q[0],m['q'] or 999); q[1]=min(q[1],m['a'])
                    if k in('chx','chart','tfx','bp') and i==0 and j==0: p.screenshot(path=f'/tmp/gate/ch/h_{k}_{sh}.png')
    print(n,'màn, bị tràn:',len(bad),bad[:6]); print('cỡ chữ nhỏ nhất trên TV 1080 (câu hỏi, đáp án):',{k:[round(x) for x in v] for k,v in lo.items()}); print(er[:4]); b.close()
