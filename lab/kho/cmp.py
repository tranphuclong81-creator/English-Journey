# so lời giải mới với đáp án: python3 cmp.py R01 "v ii iii ..." (các câu cách nhau bằng dấu |)
import sys,json,re
s=open('/home/claude/english-journey/js/kho-data.js').read(); D=json.loads(s[s.index('=')+1:s.rindex(';')]); BY={e['id']:e for e in D['e']}
n=lambda x:re.sub(r'\s+',' ',str(x).lower().replace('’',"'")).strip(' .')
bad=0; tot=0
for a in sys.argv[1:]:
    i,v=a.split(':',1); e=BY[i]; V=[x.strip() for x in v.split('|')]
    if len(V)!=len(e['i']): print(i,'số câu khác',len(V),len(e['i'])); continue
    for k,(q,x) in enumerate(zip(e['i'],V)):
        tot+=1; key=q['a']
        if isinstance(key,int): ok='ABCDE'.index(x)==key if x in 'ABCDE' and x else False; ks='ABCDE'[key]+' '+q['o'][key]
        elif isinstance(key,list) and e['y']=='order': ks=''.join('ABCDE'[key.index(j)] for j in range(5)); ok=x==ks
        elif isinstance(key,list): ks=''.join('ABCDE'[j] for j in key); ok=''.join(sorted(x))==''.join(sorted(ks))
        else: ks=key; ok=n(x) in [n(z) for z in key.split('|')]
        if not ok: bad+=1; print('LỆCH',i,k+1,q['q'][:110],'| mình:',x,'| đáp án:',ks,'|',q.get('w','')[:120])
print('so',tot,'lệch',bad)
