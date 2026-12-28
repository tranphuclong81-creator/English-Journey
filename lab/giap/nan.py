# Nặn thú: python3 nan.py ten1 ten2 ...   (mỗi con một tiến trình jsc) -> ../../lab/giap/hinh/<tên>.js, rồi chạy goi.py để gom gói
import sys,subprocess,os,time
D=os.path.dirname(os.path.abspath(__file__)); J='/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc'
O=os.path.join(D,'hinh'); os.makedirs(O,exist_ok=True)
PRE="if(typeof performance==='undefined')this.performance={now:()=>preciseTime()*1000};if(typeof btoa==='undefined')this.btoa=s=>{const K='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';const r=[];for(let i=0;i<s.length;i+=3){const a=s.charCodeAt(i),b=s.charCodeAt(i+1),c=s.charCodeAt(i+2);r.push(K[a>>2]+K[(a&3)<<4|(b||0)>>4]+(i+1<s.length?K[(b&15)<<2|(c||0)>>6]:'=')+(i+2<s.length?K[c&63]:'='))}return r.join('')};"
def go(n):
    return subprocess.Popen([J,'-e',PRE+"try{(0,eval)(readFile('%s/nan.js').replace('const NAN=','globalThis.NAN='));globalThis.CON={};let ten='%s';const dau=(ten.match(/^(nho|di|dl|vua)_/)||[])[1];if(dau){if(dau!=='dl')globalThis.NHO=dau==='vua'?4600:1500;if(dau!=='nho'&&dau!=='vua')globalThis.KDE=['goc','lua','ca','con1','con2'];const g=ten.replace(/^(nho|di|dl|vua)_/,'');(0,eval)(readFile('%s/con/'+(g.startsWith('khi_')?'_khitet':g.startsWith('de_')?'_detet':g)+'.js'));const r=CON[g](NAN);print('@@'+JSON.stringify(r.out));print(n0(r))}else if('%s'.startsWith('bo_')){(0,eval)(readFile('%s/con/_bo.js'));const r=BO(NAN,'%s'.slice(3));print('@@'+JSON.stringify(r.out));print(n0(r))}else{(0,eval)(readFile('%s/con/'+(ten.startsWith('khi_')?'_khitet':ten.startsWith('de_')?'_detet':ten)+'.js'));const r=CON['%s'](NAN);print('@@'+JSON.stringify(r.out));print(n0(r))}}catch(e){print('LỖI '+e+' dòng '+e.line+' '+(e.stack||'').slice(0,400))}function n0(r){return JSON.stringify(r.info)}"%(D,n,D,n,D,n,D,n)],stdout=subprocess.PIPE,text=True)
t=time.time(); L=sys.argv[1:] or [f[:-3] for f in sorted(os.listdir(D+'/con')) if f.endswith('.js') and f[0]!='_']; P=[]; W=list(L); run=[]
while W or run:
    while W and len(run)<6: n=W.pop(0); run.append((n,go(n)))
    n,p=run.pop(0); s=p.communicate()[0]; ls=[x for x in s.split('\n') if x]
    k=[x for x in ls if x.startswith('@@')]
    if k: open(O+'/'+n+'.js','w').write('(window.GIAP_HINH=window.GIAP_HINH||{}).%s=%s;\n'%(n,k[0][2:]))
    print(n,os.path.getsize(O+'/'+n+'.js')//1024 if k else '',' '.join(x for x in ls if not x.startswith('@@'))[:900])
print('%.1f giây'%(time.time()-t))
