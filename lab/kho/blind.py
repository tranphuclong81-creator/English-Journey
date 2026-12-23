# in đề không kèm đáp án để giải lại từ đầu
import sys,json,re
s=open('/home/claude/english-journey/js/kho-data.js').read(); D=json.loads(s[s.index('=')+1:s.rindex(';')]); BY={e['id']:e for e in D['e']}
def show(ids,text=True):
    done=set()
    for i in ids:
        e=BY[i]; on=e.get('on')
        if text and on and on not in done:
            done.add(on)
            if on[0]=='P':
                p=D['P'][on]; print('#####',on,p['t']); [print(k,t) for k,t in p['p']]
            else:
                L=D['L'][on]; print('#####',on,L['t'],'Part',L['part']); li=None; b=''
                for w,x,a,z,n in L['T']:
                    if n!=li: 
                        if b: print(b)
                        b=(w or 'INTRO')+': '; li=n
                    b+=x+' '
                print(b)
        print('\n==',i,e['y'],'|',e['q'],('| ngân hàng: '+'; '.join(a+'='+b for a,b in e['bank'])) if e.get('bank') else '',('| '+e['letters']) if e.get('letters') else '', ('| đầu: '+e['head']) if e.get('head') else '')
        if e.get('grid'): print(e['grid']['title'],e['grid']['head'],e['grid']['rows'],e['grid']['foot'])
        if e.get('groups'): print('nhóm',e['groups'])
        for k,q in enumerate(e['i']):
            o=q.get('o'); 
            if e['y']=='order': o=[q['o'][j] for j in q['a']]
            print(k+1,('['+q['s']+'] ' if q.get('s') else '')+q['q'],('{'+' / '.join(f'{"ABCDE"[j]}:{x}' for j,x in enumerate(o))+'}') if o else '')
if __name__=='__main__': show(sys.argv[1].split(','),len(sys.argv)<3)
