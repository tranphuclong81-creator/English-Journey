from ph2 import *
def lo(P): return P.js("return {rej:PLOG.rej.slice(-3),nrej:PLOG.rej.length,max:PLOG.max,send:PLOG.send,err:window.PERR||[],net:document.getElementById('c3dHost').shadowRoot.getElementById('on').textContent}")
A=mk(9971,'a','Thầy Long',own=1); B=mk(9972,'b','Nguyễn Minh')
try:
    print('mở',ready(A),ready(B)); time.sleep(2); pop(A); pop(B); see(A,'Thầy thấy (cùng sảnh)'); see(B,'Trò thấy (cùng sảnh)'); print(lo(A),lo(B))
    B.js(D+".goRoom(16);return 1"); ready(B,16); time.sleep(1); see(A,'trò vào Trường học, Thầy ở sảnh')
    B.js(D+".goRoom(5);return 1"); ready(B,5); time.sleep(1); see(A,'trò về sảnh')
    A.js(D+".me.y=3;return 1"); time.sleep(.5); see(B,'Thầy bay cao 3'); A.js(D+".me.y=0;return 1"); time.sleep(1.2); see(B,'Thầy đáp xuống, trò thấy cao')
    # trò che cửa sổ quá 90 giây
    B.js("Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});const st=window.setTimeout;window.__st=st;window.setTimeout=(f,t,...a)=>st(f,t===90000?900:t,...a);document.dispatchEvent(new Event('visibilitychange'));return 1"); time.sleep(2.2); see(A,'trò chuyển cửa sổ quá 90 giây')
    print(lo(A),lo(B),stat(),errs(A)[:3],errs(B)[:3])
finally: done(A,B)
