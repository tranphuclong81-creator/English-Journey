# máy chủ tạm chỉ sống trong lúc chạy thử
import http.server,threading,functools,os,re
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
    def handle(s):
        try: super().handle()
        except (ConnectionResetError,BrokenPipeError): pass
def start(d='/home/claude/english-journey'):
    v=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=d)); threading.Thread(target=v.serve_forever,daemon=True).start(); return v,f'http://127.0.0.1:{v.server_port}'
