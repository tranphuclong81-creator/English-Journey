S=19; OX=190; OY=135
def P(x,y,z=0): return (OX+(x-y)*0.866*S, OY+((x+y)*0.5-z)*S)
def poly(pts,fill,extra=''):
    return '<polygon points="%s" fill="%s" %s/>'%(' '.join('%.1f,%.1f'%P(*p) for p in pts),fill,extra)
def line(a,b,col,w=0.8): A=P(*a);B=P(*b); return '<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" stroke="%s" stroke-width="%s"/>'%(A+B+(col,w))
o=[]
H=5
# walls
o.append(poly([(0,0,0),(0,10,0),(0,10,H),(0,0,H)],'#E9D3B4'))
o.append(poly([(0,0,0),(10,0,0),(10,0,H),(0,0,H)],'#F1DEC2'))
o.append(poly([(0,0,0),(0,10,0),(0,10,1.1),(0,0,1.1)],'#8A4E2C'))
o.append(poly([(0,0,0),(10,0,0),(10,0,1.1),(0,0,1.1)],'#9A5A33'))
for y in [x*0.5 for x in range(1,20)]: o.append(line((0,y,0),(0,y,1.1),'#6E3C20',0.5))
for x in [v*0.5 for v in range(1,20)]: o.append(line((x,0,0),(x,0,1.1),'#7C4526',0.5))
# floor
o.append(poly([(0,0),(10,0),(10,10),(0,10)],'#B97A45'))
for i in range(1,20): o.append(line((0,i*0.5),(10,i*0.5),'#9C6234',0.5))
for i in range(10):
    for j in range(20):
        if (i*7+j*3)%5==0: o.append(line((i+(j%2)*0.5,j*0.5),(i+(j%2)*0.5,j*0.5+0.5),'#9C6234',0.5))
# windows left wall
def winL(y0,y1,z0,z1):
    r=[poly([(0,y0-.15,z0-.15),(0,y1+.15,z0-.15),(0,y1+.15,z1+.15),(0,y0-.15,z1+.15)],'#7A2E2A')]
    r.append(poly([(0,y0,z0),(0,y1,z0),(0,y1,z1),(0,y0,z1)],'#1F2B52'))
    r.append(poly([(0,y0,z0),(0,(y0+y1)/2,z0+1.2),(0,y1,z0)],'#DDE6F2'))
    r.append(line((0,(y0+y1)/2,z0),(0,(y0+y1)/2,z1),'#7A2E2A',1.2)); r.append(line((0,y0,(z0+z1)/2),(0,y1,(z0+z1)/2),'#7A2E2A',1.2))
    for k in range(9):
        yy=y0+0.15+((k*37)%13)/13*(y1-y0-.3); zz=z0+1.3+((k*53)%11)/11*(z1-z0-1.4); c=P(0,yy,zz)
        r.append('<rect x="%.1f" y="%.1f" width="1.6" height="1.6" fill="#FFFFFF"/>'%c)
    return r
o+=winL(2.6,4.4,1.9,4.0); o+=winL(5.4,7.2,1.9,4.0)
def winR(x0,x1,z0,z1):
    r=[poly([(x0-.15,0,z0-.15),(x1+.15,0,z0-.15),(x1+.15,0,z1+.15),(x0-.15,0,z1+.15)],'#7A2E2A')]
    r.append(poly([(x0,0,z0),(x1,0,z0),(x1,0,z1),(x0,0,z1)],'#1F2B52'))
    r.append(poly([(x0,0,z0),((x0+x1)/2,0,z0+1.2),(x1,0,z0)],'#DDE6F2'))
    r.append(line(((x0+x1)/2,0,z0),((x0+x1)/2,0,z1),'#7A2E2A',1.2)); r.append(line((x0,0,(z0+z1)/2),(x1,0,(z0+z1)/2),'#7A2E2A',1.2))
    for k in range(9):
        xx=x0+0.15+((k*41)%13)/13*(x1-x0-.3); zz=z0+1.3+((k*29)%11)/11*(z1-z0-1.4); c=P(xx,0,zz)
        r.append('<rect x="%.1f" y="%.1f" width="1.6" height="1.6" fill="#FFFFFF"/>'%c)
    return r
o+=winR(5.6,7.4,1.9,4.0); o+=winR(8.2,9.6,1.9,4.0)
# door + sign left wall
o.append(poly([(0,8.3,0),(0,9.7,0),(0,9.7,2.7),(0,8.3,2.7)],'#6B3A1E'))
o.append(line((0,9.0,0),(0,9.0,2.7),'#4E2914',1))
o.append(poly([(0,8.1,3.1),(0,9.9,3.1),(0,9.9,3.9),(0,8.1,3.9)],'#3A2414'))
o.append(poly([(0,8.2,3.2),(0,8.8,3.2),(0,8.5,3.7)],'#E9B949'))
c=P(0,9.5,3.75); o.append('<text class="t" transform="matrix(0.866 -0.5 0 1 %.1f %.1f)" style="font-size:11px;fill:#F3CF6B;font-weight:500">IELTS</text>'%(c[0]-2,c[1]+8))
# garlands
def garl(a,b,n):
    r=[]
    for i in range(n):
        t0=i/n; t1=(i+.5)/n; t2=(i+1)/n
        p0=[a[k]+(b[k]-a[k])*t0 for k in range(3)]; p1=[a[k]+(b[k]-a[k])*t1 for k in range(3)]; p1[2]-=0.35; p2=[a[k]+(b[k]-a[k])*t2 for k in range(3)]
        A=P(*p0);B=P(*p1);C=P(*p2)
        r.append('<path d="M%.1f %.1fQ%.1f %.1f %.1f %.1f" fill="none" stroke="#2F6B3A" stroke-width="2.4"/>'%(A[0],A[1],B[0],B[1]+3,C[0],C[1]))
        r.append('<rect x="%.1f" y="%.1f" width="4" height="3" fill="#C8352E"/>'%(A[0]-2,A[1]-1))
    return r
o+=garl((0,10,4.9),(0,0,4.9),8); o+=garl((0,0,4.9),(10,0,4.9),8)
# carpet
o.append(poly([(4.2,3.8),(9.2,3.8),(9.2,9.4),(4.2,9.4)],'#A8282A'))
o.append(poly([(4.5,4.1),(8.9,4.1),(8.9,9.1),(4.5,9.1)],'none','stroke="#E8C9A0" stroke-width="0.8"'))
for i in range(4):
    for j in range(5):
        x=5.0+i*1.1; y=4.7+j*1.05; o.append(line((x-.25,y),(x+.25,y),'#E8C9A0',1)); o.append(line((x,y-.25),(x,y+.25),'#E8C9A0',1))
# tree
tb=P(1.3,8.0,0)
o.append('<rect x="%.1f" y="%.1f" width="5" height="8" fill="#5A341C"/>'%(tb[0]-2.5,tb[1]-8))
for k,(w,h) in enumerate([(46,30),(38,28),(28,26),(18,22)]):
    yb=tb[1]-8-k*20; o.append('<polygon points="%.1f,%.1f %.1f,%.1f %.1f,%.1f" fill="%s"/>'%(tb[0]-w/2,yb,tb[0]+w/2,yb,tb[0],yb-h,'#2E6B3C' if k%2==0 else '#357A44'))
o.append('<polygon points="%.1f,%.1f %.1f,%.1f %.1f,%.1f %.1f,%.1f" fill="#F3CF6B"/>'%(tb[0],tb[1]-96,tb[0]+5,tb[1]-90,tb[0],tb[1]-84,tb[0]-5,tb[1]-90))
for k in range(16):
    xx=tb[0]+((k*29)%31-15)*(1-(k%4)*0.18); yy=tb[1]-14-((k*17)%70)
    o.append('<rect x="%.1f" y="%.1f" width="2.2" height="2.2" fill="%s"/>'%(xx,yy,['#F3CF6B','#E85A4F','#8FD0F0','#F6F1E4'][k%4]))
for dx,dy,col in [(-22,-4,'#C8352E'),(16,-2,'#2E6BA8'),(-6,4,'#E9B949'),(24,8,'#3F8F4F')]:
    o.append('<rect x="%.1f" y="%.1f" width="10" height="8" fill="%s"/><rect x="%.1f" y="%.1f" width="2" height="8" fill="#F6F1E4"/>'%(tb[0]+dx,tb[1]+dy-8,col,tb[0]+dx+4,tb[1]+dy-8))
# floor lamp near front-left
lp=P(1.0,9.6,0)
o.append('<rect x="%.1f" y="%.1f" width="2" height="34" fill="#3A2414"/><rect x="%.1f" y="%.1f" width="12" height="12" fill="#F7D774"/>'%(lp[0]-1,lp[1]-34,lp[0]-6,lp[1]-46))
# cabinet x[2.0,2.9] y[0,6.6] z[0,3.8]
x0,x1,y1,zt=2.0,2.9,6.6,3.8
o.append(poly([(x1,0,0),(x1,y1,0),(x1,y1,zt),(x1,0,zt)],'#7A4423'))
o.append(poly([(x0,y1,0),(x1,y1,0),(x1,y1,zt),(x0,y1,zt)],'#5E321A'))
o.append(poly([(x0,0,zt),(x1,0,zt),(x1,y1,zt),(x0,y1,zt)],'#9A5A33'))
o.append(poly([(x1,0,0),(x1,y1,0),(x1,y1,0.7),(x1,0,0.7)],'#643619'))
for yy in [1.6,3.3,5.0]: o.append(line((x1,yy,0.1),(x1,yy,0.6),'#3E200E',1))
for yy in [0.8,2.45,4.15,5.8]: c=P(x1,yy,0.4); o.append('<rect x="%.1f" y="%.1f" width="3" height="1.6" fill="#E9B949"/>'%(c[0]-1.5,c[1]-.8))
# screen frame + screen
o.append(poly([(x1,0.25,0.85),(x1,6.35,0.85),(x1,6.35,3.6),(x1,0.25,3.6)],'#D9A53A'))
o.append(poly([(x1,0.4,1.0),(x1,6.2,1.0),(x1,6.2,3.45),(x1,0.4,3.45)],'#1B2550'))
# screen content in local coords
tl=P(x1,6.2,3.45); U=19
def L(s): return '<g transform="matrix(0.866 -0.5 0 1 %.1f %.1f)">%s</g>'%(tl[0],tl[1],s)
w=5.8*U; h=2.45*U
inner='<rect x="4" y="3" width="%.1f" height="6" fill="#E9B949"/>'%(w-8)
inner+='<rect x="5" y="13" width="26" height="26" fill="#3B5BA8"/><rect x="12" y="17" width="12" height="6" fill="#5A341C"/><rect x="13" y="22" width="10" height="8" fill="#F2C9A0"/><rect x="11" y="30" width="14" height="4" fill="#C8352E"/><rect x="10" y="34" width="16" height="5" fill="#E9E1D2"/>'
inner+='<rect x="5" y="40" width="26" height="4" fill="#E9B949"/>'
inner+='<rect x="38" y="13" width="%.1f" height="13" fill="#26346A" stroke="#E9B949" stroke-width="0.6"/><rect x="42" y="17" width="20" height="5" fill="#F3CF6B"/>'%(w-43)
inner+='<rect x="38" y="29" width="%.1f" height="13" fill="#26346A" stroke="#E9B949" stroke-width="0.6"/><rect x="42" y="33" width="26" height="5" fill="#F3CF6B"/>'%(w-43)
o.append(L(inner))
# top decorations: trophy, books, lamp, plant
def top(y): return P(2.45,y,zt)
t=top(5.7); o.append('<rect x="%.1f" y="%.1f" width="10" height="3" fill="#8A5A1E"/><rect x="%.1f" y="%.1f" width="4" height="5" fill="#E9B949"/><rect x="%.1f" y="%.1f" width="12" height="9" fill="#F3CF6B"/><rect x="%.1f" y="%.1f" width="3" height="5" fill="#E9B949"/><rect x="%.1f" y="%.1f" width="3" height="5" fill="#E9B949"/>'%(t[0]-5,t[1]-3,t[0]-2,t[1]-8,t[0]-6,t[1]-17,t[0]-9,t[1]-15,t[0]+6,t[1]-15))
b=top(4.3)
for k,col in enumerate(['#3F8F4F','#C8352E','#2E6BA8','#7B4BA8']): o.append('<rect x="%.1f" y="%.1f" width="3" height="%d" fill="%s"/>'%(b[0]-6+k*3.2,b[1]-11+(k%2)*2,11-(k%2)*2,col))
l=top(2.6); o.append('<rect x="%.1f" y="%.1f" width="9" height="10" fill="#F7D774"/><rect x="%.1f" y="%.1f" width="11" height="2" fill="#5E321A"/>'%(l[0]-4.5,l[1]-12,l[0]-5.5,l[1]-2))
pl=top(0.9)
for dx in [-6,-2,2,6]: o.append('<polygon points="%.1f,%.1f %.1f,%.1f %.1f,%.1f" fill="#357A44"/>'%(pl[0]+dx,pl[1]-2,pl[0]+dx*1.8,pl[1]-14,pl[0]+dx+2,pl[1]-2))
# medals on end face
for k,zz in enumerate([2.6,1.5]):
    m=P(2.45,y1,zz); o.append('<polygon points="%.1f,%.1f %.1f,%.1f %.1f,%.1f" fill="#C8352E"/><rect x="%.1f" y="%.1f" width="7" height="7" fill="%s"/>'%(m[0]-3,m[1]-8,m[0]+3,m[1]-8,m[0],m[1]-3,m[0]-3.5,m[1]-3,'#F3CF6B' if k==0 else '#C9CED6'))
# a student avatar for scale
av=P(6.4,5.2,0)
o.append('<rect x="%.1f" y="%.1f" width="6" height="2" fill="#000" opacity="0.18"/>'%(av[0]-3,av[1]-1))
o.append('<rect x="%.1f" y="%.1f" width="6" height="7" fill="#2E6BA8"/><rect x="%.1f" y="%.1f" width="6" height="5" fill="#F2C9A0"/><rect x="%.1f" y="%.1f" width="7" height="3" fill="#5A341C"/><rect x="%.1f" y="%.1f" width="6" height="2" fill="#C8352E"/>'%(av[0]-3,av[1]-8,av[0]-3,av[1]-13,av[0]-3.5,av[1]-15,av[0]-3,av[1]-8))
# close-up panel
Y=360
cp='<rect x="30" y="%d" width="320" height="184" rx="4" fill="#5E321A"/>'%Y
cp+='<rect x="38" y="%d" width="304" height="168" fill="#D9A53A"/><rect x="42" y="%d" width="296" height="160" fill="#1B2550"/>'%(Y+8,Y+12)
cp+='<text class="th" x="190" y="%d" text-anchor="middle" style="fill:#F3CF6B;font-size:14px">Weekly achievement</text>'%(Y+34)
cp+='<text class="ts" x="190" y="%d" text-anchor="middle" style="fill:#C9D2F0;font-size:11px">23/11 – 29/11</text>'%(Y+50)
cp+='<rect x="56" y="%d" width="80" height="72" fill="#3B5BA8" stroke="#E9B949" stroke-width="1.5"/>'%(Y+60)
ax,ay=84,Y+68
for (dx,dy,ww,hh,col) in [(0,0,24,10,'#5A341C'),(-2,6,4,14,'#5A341C'),(22,6,4,14,'#5A341C'),(2,8,20,18,'#F2C9A0'),(6,14,3,3,'#1B1B1B'),(15,14,3,3,'#1B1B1B'),(-2,26,28,7,'#C8352E'),(-6,33,36,20,'#E9E1D2'),(10,33,4,20,'#C8352E')]:
    cp+='<rect x="%d" y="%d" width="%d" height="%d" fill="%s"/>'%(ax+dx,ay+dy,ww,hh,col)
cp+='<text class="th" x="96" y="%d" text-anchor="middle" style="fill:#FFFFFF;font-size:14px">Tuấn</text>'%(Y+148)
cp+='<text class="ts" x="96" y="%d" text-anchor="middle" style="fill:#F3CF6B;font-size:11px">Level 7</text>'%(Y+144+18)
cp+='<rect x="152" y="%d" width="176" height="44" fill="#26346A" stroke="#E9B949" stroke-width="1"/>'%(Y+60)
cp+='<text class="ts" x="164" y="%d" style="fill:#C9D2F0;font-size:12px">Study time</text><text class="th" x="316" y="%d" text-anchor="end" style="fill:#F3CF6B;font-size:14px">12.6 h</text>'%(Y+87,Y+87)
cp+='<rect x="152" y="%d" width="176" height="44" fill="#26346A" stroke="#E9B949" stroke-width="1"/>'%(Y+112)
cp+='<text class="ts" x="164" y="%d" style="fill:#C9D2F0;font-size:12px">Total XP</text><text class="th" x="316" y="%d" text-anchor="end" style="fill:#F3CF6B;font-size:14px">3,480 XP</text>'%(Y+139,Y+139)
svg='<svg width="100%" viewBox="0 0 380 570" role="img" shape-rendering="crispEdges"><title>Study room redesign sketch</title><desc>Isometric pixel room with a TV cabinet perpendicular to the right wall showing weekly achievement, plus a close-up of the screen.</desc>'+''.join(o)+cp+'</svg>'
open('s.svg','w').write(svg); print(len(svg))
