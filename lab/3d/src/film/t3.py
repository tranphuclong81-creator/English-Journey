import sys,time,json,base64,io; sys.path.insert(0,'/tmp/film'); from shot import *; from PIL import Image,ImageDraw,ImageFont
D={x['id']:x for x in json.load(open('/tmp/film/site/dub.json'))}; ids=sys.argv[1].split(',') if len(sys.argv)>1 else list(D); W,H=480,270
S=Stage(); ft=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',13)
for id in ids:
    t0=time.time(); I=S.pg.evaluate("I=>FM.load(I)",D[id]); print(id,'dài',round(I['end'],1),f'tải {time.time()-t0:.1f}s',S.err[-3:],flush=True); S.err.clear()
    T=[float(x) for x in sys.argv[2].split(',')] if len(sys.argv)>2 else sorted(set([.3,I['L'][0][0]-.5]+[round(a+(b-a)*k,2) for a,b,w,t in I['L'] for k in(.45,)]+[round(I['L'][i][1]+(I['L'][i+1][0]-I['L'][i][1])*.6,2) for i in range(len(I['L'])-1) if I['L'][i+1][0]-I['L'][i][1]>.7]+[I['end']-2.4,I['end']-1.2,I['end']-.2]))
    n=len(T); cols=4; rows=-(-n//cols); o=Image.new('RGB',(cols*W,rows*(H+18)),'#222'); d=ImageDraw.Draw(o); t1=time.time()
    for k,t in enumerate(T):
        u=S.pg.evaluate("([t,w,h])=>FM.frame(t,w,h)",[t,W,H]); im=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))); x,y=k%cols*W,k//cols*(H+18); o.paste(im,(x,y)); l=next((l for l in I['L'] if l[0]<=t<l[1]),None); d.text((x+4,y+H+1),f"{t:.1f}s "+(l[2]+': '+l[3] if l else ''),fill='#fff',font=ft)
    o.save(f'/tmp/film/f_{id}.png'); print('  ',n,'khung',f'{(time.time()-t1)/n:.2f}s/khung',S.err[:4],flush=True); S.err.clear()
S.close()
