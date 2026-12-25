import warnings; warnings.simplefilter('ignore')
import asyncio,json,random,time,sys,datetime
from playwright.async_api import async_playwright
sys.path.insert(0,'/tmp/kho'); from srv import start
A=dict(a.split('=',1) for a in sys.argv[1:] if '=' in a); N=int(A.get('n',15)); TX=int(A.get('tx',0)); TAG=A.get('tag','a'); QMAX=int(A.get('q',12)); LAG=float(A.get('lag',1)); random.seed(int(A.get('seed',3)))
_,U=start('/home/claude/ej-gop'); PG='<!doctype html><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1"><body style="background:#ccc"><script src="/js/chuong.js"></script>'
store={}; subs=[]; ops={}; NAMES=['Minh Anh','Bảo Ngọc','Gia Huy','Khánh Linh','Đức Phúc','Thanh Trúc','Quang Huy','Mai Phương','Tuấn Kiệt','Hà My','Nhật Nam','Phương Thảo','Hải Đăng','Yến Nhi','Anh Khoa','Bích Trâm']
STUB='''(()=>{const SK=%d,n0=Date.now.bind(Date);Date.now=()=>n0()+SK;window.__true=()=>n0();const cb={};let id=0;window.__push=(i,s)=>cb[i]&&cb[i](s);const sn=s=>Array.isArray(s)?{docs:s.map(d=>({id:d[0],exists:true,data:()=>d[1]})),metadata:{fromCache:false}}:{exists:s!=null,data:()=>s||undefined,metadata:{fromCache:false}};
const call=async(op,p,d)=>{const r=await __db(op,p,d===undefined?null:JSON.stringify(d));const x=JSON.parse(r);if(x&&x.__err)throw{code:x.__err};return x};
const doc=p=>({set:d=>call('set',p,d),get:async()=>sn(await call('get',p)),acquire:o=>call('acq',p,o),onSnapshot:f=>{const i=++id;cb[i]=s=>f(sn(s));call('sub',p,i)}}),col=p=>({doc:k=>doc(p+'/'+k),get:async()=>sn(await call('get',p)),onSnapshot:f=>{const i=++id;cb[i]=s=>f(sn(s));call('sub',p,i)}});
window.I8_MYNAME=%s;window.CLS_AUTH=Promise.resolve({db:{doc,collection:col},myId:%s,isOwner:%s});window.__win=[];window.I8_BELLX={ready:()=>true,skins:()=>[{id:9,n:'Rồng lửa',price:2000},{id:12,n:'Sao băng',price:1500}],left:()=>__win.some(w=>w[0]===1)&&!window.__pk?1:0,win:(r,g)=>{if(!__win.some(w=>w[1]===g))__win.push([r,g]);return r},pick:async i=>{window.__pk=i;return true}};})();'''
class P: pass
async def main():
    async with async_playwright() as pw:
        b=await pw.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']); L=[]
        def val(p):
            if p.count('/')%2: return store.get(p)
            return [[k.split('/')[-1],v] for k,v in store.items() if k.startswith(p+'/') and k.count('/')==p.count('/')+1]
        async def push(x,i,p,dl):
            await asyncio.sleep(dl)
            if x.off: return
            try: await x.pg.evaluate('([i,s])=>__push(i,s)',[i,val(p)])
            except Exception: pass
        def handler(x):
            async def h(src,op,p,d):
                ops[(x.k,op)]=ops.get((x.k,op),0)+1; up=random.uniform(.03,.16)*LAG*x.slow; dn=random.uniform(.03,.16)*LAG*x.slow
                await asyncio.sleep(up)
                if x.off: await asyncio.sleep(1.5); return json.dumps({'__err':'unavailable'})
                r=None; d=json.loads(d) if d else None
                if op=='set':
                    store[p]=d
                    for y,i,q in subs:
                        if (q==p or p.rsplit('/',1)[0]==q) and not (y.poll and y.k!='tv'): asyncio.ensure_future(push(y,i,q,random.uniform(.05,.3)*LAG*y.slow))
                elif op=='get': r=val(p)
                elif op=='sub': subs.append((x,d,p)); asyncio.ensure_future(push(x,d,p,.1))
                elif op=='acq' and A.get('noacq'): return json.dumps({'__err':'capability_removed'})
                elif op=='acq': r={'acquired':True,'expiresAt':datetime.datetime.utcfromtimestamp(time.time()+1).isoformat()+'Z'}
                await asyncio.sleep(dn); return json.dumps(r)
            return h
        async def mk(k,name,own,skew,vp,slow=1,poll=False):
            x=P(); x.k=k; x.off=False; x.slow=slow; x.poll=poll; x.skew=skew; x.er=[]; x.c=await b.new_context(viewport={'width':vp[0],'height':vp[1]},has_touch=not own); x.pg=await x.c.new_page(); x.pg.on('pageerror',lambda e:x.er.append(str(e)[:300])); x.pg.on('console',lambda m:m.type=='error' and 'fonts' not in m.text and 'ERR_' not in m.text and x.er.append(m.text[:300]))
            await x.c.expose_binding('__db',handler(x)); await x.c.route('**/fonts.g*/**',lambda r:r.abort()); await x.c.route('**/thu.html',lambda r:r.fulfill(body=PG,content_type='text/html')); await x.pg.add_init_script(STUB%(skew,json.dumps(name),json.dumps(k),'true' if own else 'false')); await x.pg.goto(U+'/thu.html'); L.append(x); return x
        tv=await mk('tv','Thầy',True,-7300,(1920,1080)); VP=[(390,780),(360,640),(820,1180),(1366,768),(740,360)]
        S=[]
        for i in range(N): S.append(await mk('s%d'%i,NAMES[i],False,random.choice([0,-45000,30000,1200,-900,86000]),VP[i%5],slow=[1,1,2.5,1,4][i%5],poll=i in(4,7)))
        t0=time.time(); await tv.pg.evaluate('()=>I8_CHUONG.open()'); await asyncio.sleep(2.5); print('lời mời hiện ở',sum([await s.pg.evaluate("()=>[...document.querySelectorAll('[role=status]')].some(e=>/Thầy mở/.test(e.textContent))") for s in S]),'/',N)
        await S[0].pg.screenshot(path=f'/tmp/gate/ch/{TAG}_moi.png')
        late=S[-1]
        async def go(s):
            for _ in range(20):
                try:
                    if s.poll: await s.pg.evaluate('()=>{I8_CHUONG.open()}')
                    else: await s.pg.click('text=Vào chơi',timeout=4000)
                    return
                except Exception: await asyncio.sleep(.5)
            print('không vào được',s.k)
        await asyncio.gather(*[go(s) for s in S[:-1]]); await asyncio.sleep(4)
        sh=lambda x,n:x.pg.screenshot(path=f'/tmp/gate/ch/{TAG}_{n}.png'); await sh(tv,'cho'); await sh(S[0],'cho_hs')
        if TX: await tv.pg.evaluate("()=>document.querySelector('#cnHost').shadowRoot.querySelectorAll('.o button')[1].click()"); await asyncio.sleep(.8)
        print('độ lệch giờ (mili giây) sau khi so:',await asyncio.gather(*[s.pg.evaluate('()=>Math.round(Date.now()+I8_CHUONG.dbg.CK.off-__true())') for s in [tv]+S[:-1]]))
        await tv.pg.evaluate("()=>document.querySelector('#cnHost').shadowRoot.querySelector('.o .go').click()"); await asyncio.sleep(2)
        PR="()=>{const d=I8_CHUONG.dbg,D=d.D,r=document.querySelector('#cnHost')&&document.querySelector('#cnHost').shadowRoot;if(!D||!D.K||!r)return null;const v=d.vNow(),c=d.segAt(v),t=r.querySelector('.h .t');return{v,T:__true(),p:c.p,i:c.i,n:t&&t.textContent,K:D.K}}"
        def vat(K,s):
            r=K[0]
            for k in K:
                if k[0]<=s: r=k
            return r[1]+((s-r[0])/1000 if r[2] else 0)
        done=set(); shot=set(); er=[]; num=[0,0]; lags=[]; t1=time.time(); fin=None; WANT={'intro':1,'hold':1,'ask':1,'show':1,'rank':1,'box':1,'ev':1}; joined=False; offs=0; paused=0
        async def ans(s,i,d):
            await asyncio.sleep(d)
            try:
                q=await s.pg.query_selector_all('.a button:not([disabled])')
                if q: await random.choice(q).tap() if s.k!='tv' else None
            except Exception as e: pass
        while time.time()-t1<600:
            R=await asyncio.gather(*[x.pg.evaluate(PR) for x in L]); h=R[0]
            if not h: await asyncio.sleep(.2); continue
            for x,r in zip(L,R):
                if not r or x.off: continue
                e=r['v']-vat(h['K'],r['T']); 
                if abs(e)<1.5: er.append(abs(e))
                else: lags.append((x.k,r['p'],r['i'],round(e,1)))
                if r['n'] and h['p']=='ask' and r['p']=='ask':
                    num[1]+=1; s0=[None]; 
            if h['i']==3 and not joined: joined=True; asyncio.ensure_future(go(late)); print('em vào trễ ở câu 4')
            if h['i']==5 and h['p']=='ask' and not offs: offs=1; S[1].off=True; print('S1 rớt mạng ở câu 6')
            if h['i']==7 and h['p']=='ask' and offs==1: offs=2; S[1].off=False; print('S1 có mạng lại')
            if h['i']==2 and h['p']=='show' and not paused:
                paused=1; await tv.pg.evaluate('()=>I8_CHUONG.dbg.pause()'); await asyncio.sleep(3); a=[await x.pg.evaluate('()=>I8_CHUONG.dbg.vNow()') for x in (tv,S[0],S[2],S[4])]; print('đang dừng, giây trên lịch:',[round(y,2) for y in a],flush=True); await tv.pg.evaluate('()=>I8_CHUONG.dbg.pause()')
            if h['i']==6 and h['p']=='ask' and not A.get('rl'): A['rl']='1'; await tv.pg.reload(); await asyncio.sleep(1); await tv.pg.evaluate('()=>{I8_CHUONG.open()}'); await asyncio.sleep(1.5); print('TV tải lại trang giữa câu 7:',await tv.pg.evaluate('()=>[I8_CHUONG.dbg.D.st,I8_CHUONG.dbg.segAt(I8_CHUONG.dbg.vNow()),I8_CHUONG.dbg.D.hid===sessionStorage.getItem("cn-tab"),Object.keys(I8_CHUONG.dbg.G.A).length]'),flush=True); continue
            kk=(h['p'],h['i'])
            if h['p']=='ask' and h['i'] not in done:
                done.add(h['i'])
                for j,s in enumerate(S): 
                    if h['i']==4 or random.random()<.93: asyncio.ensure_future(ans(s,h['i'],random.uniform(1,6 if h['i']%2 else 9)))
            if kk not in shot:
                shot.add(kk); 
                if h['i'] in(0,1,2,3,5,8,9,11) or h['p']=='intro': await asyncio.sleep(1.0 if h['p']!='ask' else .5); await asyncio.gather(sh(tv,f"tv_{h['i']}_{h['p']}"),*[sh(S[z],f"hs{z}_{h['i']}_{h['p']}") for z in ((0,3,4,2) if h['i'] in(0,3,11) else (0,))])
            if h['p']=='fin' and fin is None: fin=time.time(); print('hết 12 câu sau %.0f giây'%(fin-t1))
            if fin:
                q=time.time()-fin
                if int(q)%4==1: await sh(tv,'fin_%02d'%int(q))
                for s in S:
                    try: await s.pg.click('text=Rung chuông!',timeout=30); print('em',s.k,'rung chuông'); await sh(s,'rung')
                    except Exception: pass
                if q>40: break
            await asyncio.sleep(.25)
        er.sort(); print('lệch đồng hồ so với TV: trung bình %.0f ms, 95%%: %.0f ms, lớn nhất %.0f ms, %d lần đo'%(1000*sum(er)/len(er),1000*er[int(len(er)*.95)],1000*er[-1],len(er)))
        from collections import Counter; print('đi sau hoặc trước hơn 1,5 giây:',len(lags),Counter(l[0] for l in lags).most_common(6),lags[:6])
        await sh(tv,'cuoi'); [await sh(S[z],'cuoi_hs%d'%z) for z in range(5)]
        D=store['c3d/bell']; print('trạng thái',D['st'],'kết quả',[[q[0],q[2],q[3],q[4]] for q in D['f']]); W=await asyncio.gather(*[s.pg.evaluate('()=>__win.map(w=>w[0])') for s in S]); print('đã nhận thưởng',{s.k:w for s,w in zip(S,W) if w})
        ac=await tv.pg.evaluate("()=>Object.fromEntries(Object.entries(I8_CHUONG.dbg.G.A).map(([k,a])=>[k,a.filter(Boolean).length]))"); mc=[await s.pg.evaluate('()=>(I8_CHUONG.dbg.me||{a:[]}).a.filter(Boolean).length') for s in S]; print('đáp án TV nhận / máy em bấm',[(s.k,ac.get(s.k),m) for s,m in zip(S,mc)])
        print('lần ghi: TV',ops.get(('tv','set')),'mỗi em',[ops.get((s.k,'set'),0) for s in S],'hỏi lại',[ops.get((s.k,'get'),0) for s in S],'gói chung',len(json.dumps(D)),'byte'); print('lỗi',{x.k:x.er[:2] for x in L if x.er}); await b.close()
asyncio.run(main())
