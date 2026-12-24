import sys,time; sys.path.insert(0,'/tmp/film'); from shot import *
S=Stage(); J="([n,c,m,w,h,t])=>FM.still(n,c,m,w,h,t)"
P=dict(g='phone',hy=.12)
C={'N01':('cafe',dict(id='amelia',sk='amelia',hair=3,hc=1,face=7,eye=0,hand='phone',s=dict(x=-1.55,z=.9,ry=.25,mood='happy',**P)),dict(p=[-1.25,1.32,3.9],t=[-1.48,1.12,.9],f=34)),
'N02':('station',dict(id='daniel',sk='daniel',hair=0,hc=3,face=3,eye=2,hand='phone',s=dict(x=.55,z=.9,ry=-.2,mood='worry',**P)),dict(p=[.3,1.3,3.9],t=[.55,1.12,.9],f=34)),
'N03':('street',dict(id='hannah',sk='hannah',hair=1,hc=2,face=0,eye=3,hand='phone',s=dict(x=1.0,z=1.1,ry=.2,mood='ok',**P)),dict(p=[1.2,1.32,4.1],t=[1.0,1.12,1.1],f=34)),
'N04':('airport',dict(id='patrick',sk='patrick',tone=1,hair=0,hc=0,face=4,eye=1,hand='phone',s=dict(x=-1.1,z=.9,ry=.2,mood='ok',**P)),dict(p=[-.9,1.32,3.9],t=[-1.1,1.12,.9],f=34)),
'N05':('rain',dict(id='owen',sk='owen',tone=2,hair=0,hc=0,face=9,eye=0,hand='phone',s=dict(x=-1.9,z=.7,ry=.2,mood='worry',**P)),dict(p=[-1.6,1.32,3.7],t=[-1.9,1.12,.7],f=34)),
'N06':('flat',dict(id='megan',sk='megan',tone=3,hair=2,hc=0,face=6,eye=0,wear=['party:#ff6a5a'],hand='phone',s=dict(x=-.95,z=1.1,ry=.2,mood='happy',**P)),dict(p=[-.7,1.36,4.1],t=[-.95,1.18,1.1],f=36))}
if __name__=='__main__':
    for n in (sys.argv[1:] or C):
        st,c,m=C[n]; S.png(J,[st,[c],m,640,720,1.3],f'/tmp/film/{n}.png'); print(n,S.err[-2:],flush=True)
    S.close()
    from PIL import Image
    o=Image.new('RGB',(480*3,540*2))
    for i,n in enumerate(C): o.paste(Image.open(f'/tmp/film/{n}.png').convert('RGB').resize((480,540)),(i%3*480,i//3*540))
    o.save('/tmp/film/sheet2.png')
