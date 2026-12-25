# đi khắp các phòng xem có gói tin nào bị phòng chung thật từ chối. python3 on10.py own port rooms track
from ph2 import *
own,port,rs,tr=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3].split(','),sys.argv[4]
A=mk(port,'a','Thầy Long' if own else 'Trò A',own=own,track=tr)
try:
    ready(A); time.sleep(1); pop(A)
    for r in rs: A.js("await "+D+".goRoom(%s);return 1"%r); time.sleep(1.2); print(r,A.js("return "+D+".rm"),A.js("return [PLOG.send,PLOG.rej.length,PLOG.xau||null]"))
finally: done(A)
