# phòng chung giả lập đúng luật của nền tảng: mỗi trang mở một đường nghe (SSE); đóng trang là rời phòng
import http.server,json,threading,queue,sys,time
S={};C={};KH={};KC={};KN=[0];L=threading.Lock();N={'in':0,'out':0,'max':0}
def cast(m,skip=None):
    b=('data: '+json.dumps(m,ensure_ascii=False)+'\n\n').encode()
    for k,q in list(C.items()):
        if k!=skip: q.put(b); N['out']+=1
class H(http.server.BaseHTTPRequestHandler):
    protocol_version='HTTP/1.1'
    def log_message(*a): pass
    def hd(s,ct='application/json',n=None):
        s.send_response(200); s.send_header('Access-Control-Allow-Origin','*'); s.send_header('Access-Control-Allow-Headers','*'); s.send_header('Content-Type',ct)
        if n is not None: s.send_header('Content-Length',str(n))
        else: s.send_header('Connection','close')
        s.end_headers()
    def do_OPTIONS(s): s.hd(n=0)
    def do_POST(s):
        d=s.rfile.read(int(s.headers['Content-Length'])); k=s.path[1:]; m=json.loads(d)
        if k.startswith('kho/'):
            i=k[4:]
            with L:
                KH[i]=m; KN[0]+=1; N['kmax']=max(N.get('kmax',0),len(d))
                for q in KC.values(): q.put(('data: '+json.dumps({i:m},ensure_ascii=False)+'\n\n').encode())
            s.hd(n=2); s.wfile.write(b'ok'); return
        with L:
            N['in']+=1; N['max']=max(N['max'],len(d))
            if k in S or m.get('bot'): S[k]=m; cast({'k':k,'m':m},k)
        s.hd(n=2); s.wfile.write(b'ok')
    def do_DELETE(s):
        k=s.path[1:]
        with L: S.pop(k,None); cast({'k':k,'m':None})
        s.hd(n=2); s.wfile.write(b'ok')
    def do_GET(s):
        if s.path=='/stat':
            b=json.dumps({**N,'kho':KN[0],'n':len(S),'k':list(S)}).encode(); s.hd(n=len(b)); s.wfile.write(b); return
        if s.path=='/all': b=json.dumps(S).encode(); s.hd(n=len(b)); s.wfile.write(b); return
        if s.path.startswith('/kev/'):
            k=s.path[5:]; q=queue.Queue(); s.hd('text/event-stream')
            with L: KC[k]=q; q.put(('data: '+json.dumps(KH,ensure_ascii=False)+'\n\n').encode())
            try:
                while True:
                    try: b=q.get(timeout=1)
                    except queue.Empty: b=b': \n\n'
                    s.wfile.write(b); s.wfile.flush()
            except Exception: pass
            with L: KC.pop(k,None)
            return
        k=s.path[4:]; q=queue.Queue(); s.hd('text/event-stream')
        with L:
            C[k]=q; S.setdefault(k,{'by':None,'p':{}}); q.put(('data: '+json.dumps({'all':S},ensure_ascii=False)+'\n\n').encode()); cast({'k':k,'m':S[k]},k)
        try:
            while True:
                try: b=q.get(timeout=1)
                except queue.Empty: b=b': \n\n'
                s.wfile.write(b); s.wfile.flush()
        except Exception: pass
        with L:
            if C.get(k) is q: C.pop(k,None); S.pop(k,None); cast({'k':k,'m':None})
class Z(http.server.ThreadingHTTPServer): daemon_threads=True; request_queue_size=128
Z(('127.0.0.1',int(sys.argv[1]) if len(sys.argv)>1 else 8771),H).serve_forever()
