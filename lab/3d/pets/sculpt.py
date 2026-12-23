# Bộ nặn động vật: khai báo khối -> lưới mịn -> trải ảnh -> vẽ lông, mắt -> xuất .bin + .webp
import ctypes as C, numpy as np, json, struct, sys, os, time
from skimage.measure import marching_cubes
import xatlas, fast_simplification
from PIL import Image
import cv2
lib=C.CDLL('/tmp/pet/pet.so'); f3=C.c_float*3; f9=C.c_float*9
class Prim(C.Structure):
    _fields_=[('type',C.c_int),('op',C.c_int),('mir',C.c_int),('part',C.c_int),('sided',C.c_int),('paint',C.c_int),('k',C.c_float),('kc',C.c_float),('kw',C.c_float),('a',f3),('b',f3),('r',f3),('R',f9),('col',f3)]
fp=C.POINTER(C.c_float); ip=C.POINTER(C.c_int32); up=C.POINTER(C.c_uint32)
def F(a): return np.ascontiguousarray(a,dtype=np.float32)
def ptr(a,t=fp): return a.ctypes.data_as(t)
def hexc(s):
    if not isinstance(s,str): return np.array(s,dtype=np.float32)
    s=s.lstrip('#'); return np.array([int(s[i:i+2],16)/255 for i in (0,2,4)],dtype=np.float32)
def rotm(rx,ry,rz):
    cx,sx,cy,sy,cz,sz=np.cos(rx),np.sin(rx),np.cos(ry),np.sin(ry),np.cos(rz),np.sin(rz)
    X=np.array([[1,0,0],[0,cx,-sx],[0,sx,cx]]);Y=np.array([[cy,0,sy],[0,1,0],[-sy,0,cy]]);Z=np.array([[cz,-sz,0],[sz,cz,0],[0,0,1]]); return Z@Y@X
def nrm(v): v=np.asarray(v,dtype=np.float64); return v/(np.linalg.norm(v,axis=-1,keepdims=True)+1e-12)
def basis(look,tilt=0,up=(0,1,0)):
    L=nrm(look); U=nrm(np.cross(up,L)); V=np.cross(L,U); c,s=np.cos(tilt),np.sin(tilt); return np.array([U*c+V*s,-U*s+V*c,L])  # hàng: u,v,l (world->local)
def spline(pts,n):
    P=np.array(pts,dtype=np.float64); m=len(P); 
    if m==2: t=np.linspace(0,1,n)[:,None]; return P[0]*(1-t)+P[1]*t
    Q=np.vstack([2*P[0]-P[1],P,2*P[-1]-P[-2]]); out=[]
    for x in np.linspace(0,m-1,n):
        i=min(int(x),m-2); t=x-i; a,b,c,d=Q[i],Q[i+1],Q[i+2],Q[i+3]; out.append(.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t**3))
    return np.array(out)
class Field:
    def __init__(s): s.L=[]; s.arr=None
    def add(s,**q):
        p=Prim(); col=q.pop('col',None); p.paint=0 if col is None else 1
        d=dict(type=0,op=0,mir=0,part=0,sided=0,k=.04,kc=None,kw=.1,a=(0,0,0),b=(0,0,0),r=(0,0,0),R=np.eye(3)); d.update(q)
        if d['kc'] is None: d['kc']=max(d['k'],.004)
        for k in ('type','op','mir','part','sided'): setattr(p,k,int(d[k]))
        for k in ('k','kc','kw'): setattr(p,k,float(d[k]))
        p.a=f3(*map(float,d['a'])); p.b=f3(*map(float,d['b'])); p.r=f3(*map(float,d['r'])); p.R=f9(*np.asarray(d['R'],dtype=np.float32).ravel()); p.col=f3(*(hexc(col) if col is not None else (0,0,0))); s.L.append(p); s.arr=None; return s
    def ell(s,c,r,rot=(0,0,0),B=None,**q): return s.add(type=0,a=c,r=r if hasattr(r,'__len__') else (r,r,r),R=(B if B is not None else rotm(*rot).T),**q)
    def cone(s,a,b,ra,rb=None,flat=None,**q):
        """flat=(hướng dẹt, tỉ lệ dẹt) để làm tai, cánh, vây"""
        if flat is not None: n=nrm(flat[0]); q['R']=[n[0],n[1],n[2],1/flat[1],0,0,0,0,0]
        else: q['R']=np.zeros(9)
        return s.add(type=1,a=a,b=b,r=(ra,ra if rb is None else rb,0),**q)
    def box(s,c,r,rr=.02,rot=(0,0,0),**q): return s.add(type=2,a=c,r=r,b=(rr,0,0),R=rotm(*rot).T,**q)
    def tor(s,c,r,t,rot=(0,0,0),**q): return s.add(type=4,a=c,r=(r,t,0),R=rotm(*rot).T,**q)
    def tube(s,pts,rad,n=8,k=.03,**q):
        P=spline(pts,n); r=np.interp(np.linspace(0,1,n),np.linspace(0,1,len(rad)),rad)
        for i in range(n-1): s.cone(P[i],P[i+1],r[i],r[i+1],k=(k if i==0 else min(k,r[i]*.35)),**q)
        return s
    def A(s):
        if s.arr is None: s.arr=(Prim*len(s.L))(*s.L)
        return s.arr
    def d(s,p): p=F(p); o=np.empty(len(p),np.float32); lib.evalp(s.A(),len(s.L),ptr(p),C.c_long(len(p)),ptr(o),None,None,0); return o
    def full(s,p,np_): p=F(p); o=np.empty(len(p),np.float32); c=np.empty((len(p),3),np.float32); w=np.empty((len(p),np_),np.float32); lib.evalp(s.A(),len(s.L),ptr(p),C.c_long(len(p)),ptr(o),ptr(c),ptr(w),np_); return o,c,w
    def grad(s,p,e=.0025): p=F(p); g=np.empty_like(p); lib.gradp(s.A(),len(s.L),ptr(p),C.c_long(len(p)),C.c_float(e),ptr(g)); return g
    def snap(s,p,n=4,e=.0025):
        p=F(np.atleast_2d(p)).copy()
        for _ in range(n): p-=np.clip(s.d(p),-.03,.03)[:,None]*s.grad(p,e)*.9
        return F(p)
    def ao(s,p,n,sc): p=F(p); n=F(n); o=np.empty(len(p),np.float32); lib.aop(s.A(),len(s.L),ptr(p),ptr(n),C.c_long(len(p)),C.c_float(sc),ptr(o)); return o
    def bbox(s,m=.05):
        lo,hi=np.full(3,9.),np.full(3,-9.)
        for q in s.L:
            if q.op: continue
            if q.type==1: a,b=np.array(q.a),np.array(q.b); l=np.minimum(a-q.r[0],b-q.r[1]); h=np.maximum(a+q.r[0],b+q.r[1])
            else: rr=max(q.r[0]+(q.r[1] if q.type==4 else 0),q.r[1],q.r[2]) if q.type!=0 else None; R=np.array(q.R).reshape(3,3); e=np.sqrt(((R.T*np.array(q.r))**2).sum(1)) if q.type==0 else np.full(3,rr*1.75 if q.type==2 else rr); l=np.array(q.a)-e; h=np.array(q.a)+e
            if q.mir: x=max(abs(l[0]),abs(h[0])); l[0]=-x; h[0]=x
            lo=np.minimum(lo,l); hi=np.maximum(hi,h)
        return lo-m,hi+m
    def mesh(s,h,tris,comp=1):
        lo,hi=s.bbox(h*4); n=np.ceil((hi-lo)/h).astype(int)+1; g=np.empty(tuple(n),np.float32); lib.grid(s.A(),len(s.L),ptr(F(lo)),C.c_float(h),int(n[0]),int(n[1]),int(n[2]),ptr(g))
        v,f,_,_=marching_cubes(g,0,spacing=(h,)*3); v=v+lo; f=f[:,::-1].astype(np.int64)
        if comp:
            from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components as cc
            m=coo_matrix((np.ones(len(f)*2),(np.r_[f[:,0],f[:,1]],np.r_[f[:,1],f[:,2]])),shape=(len(v),)*2); k,l=cc(m,directed=False); cnt=np.bincount(l); keep=np.where(cnt>=max(60,cnt.max()*comp*.02 if comp<1 else cnt.max()))[0]; ok=np.isin(l,keep); mp=np.cumsum(ok)-1; f=mp[f[ok[f].all(1)]]; v=v[ok]
        v=s.snap(v,2)
        if len(f)>tris:
            v,f=fast_simplification.simplify(F(v),f.astype(np.int32),target_count=tris,agg=3); v=s.snap(v,3)
        # chiều mặt đúng theo gradient
        nn=s.grad(v); a=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]); 
        if (a*nn[f[:,0]]).sum(1).mean()<0: f=f[:,::-1]
        return F(v),np.ascontiguousarray(f,dtype=np.uint32),nn
def sm(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def mix(c,col,m): m=np.asarray(m)[...,None]; return c*(1-m)+hexc(col)*m
def fb(p,f=8,o=3,s=1): p=F(p); f=F(f if hasattr(f,'__len__') else (f,)*3); r=np.empty(len(p),np.float32); lib.fbm(ptr(p),C.c_long(len(p)),ptr(f),o,s,ptr(r)); return r
def lic(p,d,f=70,L=.05,st=8,s=3): p=F(p); d=F(d); r=np.empty(len(p),np.float32); lib.lic(ptr(p),ptr(d),C.c_long(len(p)),C.c_float(f),C.c_float(L),st,s,ptr(r)); return r
def wor(p,f=10,s=1): p=F(p); f=F(f if hasattr(f,'__len__') else (f,)*3); a=np.empty(len(p),np.float32); b=a.copy(); c=a.copy(); lib.worley(ptr(p),C.c_long(len(p)),ptr(f),s,ptr(a),ptr(b),ptr(c)); return a,b,c
def segd(p,a,b): a=np.asarray(a,np.float32); b=np.asarray(b,np.float32); ab=b-a; t=np.clip(((p-a)@ab)/(ab@ab+1e-12),0,1); return np.linalg.norm(p-a-t[:,None]*ab,axis=1),t
def polyd(p,P,mir=False):
    if mir: p=p*1; p[:,0]=np.abs(p[:,0])
    P=np.asarray(P,np.float32); d=np.full(len(p),9.,np.float32); u=np.zeros(len(p),np.float32); n=len(P)-1
    for i in range(n): e,t=segd(p,P[i],P[i+1]); m=e<d; d[m]=e[m]; u[m]=(i+t[m])/n
    return d,u
def ax(p): q=p.copy(); q[:,0]=np.abs(q[:,0]); return q
def tang(d,n): d=np.asarray(d,np.float32)*np.ones_like(n); t=d-(d*n).sum(1)[:,None]*n; return t/(np.linalg.norm(t,axis=1)[:,None]+1e-6)
class Animal:
    def __init__(s,id,name): s.id=id; s.name=name; s.b=Field(); s.bits=[]; s.bones=[dict(n='root',p=-1,at=[0,0,0])]; s.tiles=[]; s.eyes=[]; s.meta={}; s.h=.0068; s.tris=7000; s.headscale=(None,1.7,.25); s.flow=None; s.paint=None; s.fur=dict(f=75,L=.05,amp=.16); s.aoS=.12; s.aoK=.75; s.tex=1024
    def bone(s,n,at,p='root'): s.bones.append(dict(n=n,p=s.bi(p),at=[float(x) for x in at])); return len(s.bones)-1
    def bi(s,n): return next(i for i,b in enumerate(s.bones) if b['n']==n)
    def leg(s,n,at,at2=None,x=None):
        """hai bên trái/phải: xương n+'L' (x>0) và n+'R' đứng liền nhau"""
        i=s.bone(n+'L',at); s.bone(n+'R',(-at[0],at[1],at[2])); j=None
        if at2 is not None: j=s.bone(n+'2L',at2,n+'L'); s.bone(n+'2R',(-at2[0],at2[1],at2[2]),n+'R')
        return i,j
    # ---- phần cứng dựng sẵn ----
    def tile(s,w,h,fn):
        """ảnh nhỏ riêng; fn(u,v) với u,v trong 0..1 trả về màu"""
        s.tiles.append([w,h,fn,None]); return len(s.tiles)-1
    def solid(s,col): 
        c=hexc(col); return s.tile(8,8,lambda u,v:np.broadcast_to(c,u.shape+(3,)))
    def param(s,V,Fc,UV,part,tile,g=1,N=None,dbl=False):
        V=F(V); Fc=np.asarray(Fc,np.uint32)
        if N is None:
            N=np.zeros_like(V); a=np.cross(V[Fc[:,1]]-V[Fc[:,0]],V[Fc[:,2]]-V[Fc[:,0]])
            for k in range(3): np.add.at(N,Fc[:,k],a)
            N=nrm(N)
        s.bits.append(dict(v=V,f=Fc,uv=F(UV),n=F(N),part=part,tile=tile,g=g,dbl=dbl))
    def sweep(s,pts,rad,part,tile,g=1,seg=8,n=None,flat=1,mir=False,roll=0):
        """ống cong: ngà, sừng, vuốt, râu"""
        n=n or max(4,len(pts)*4); P=spline(pts,n); r=np.interp(np.linspace(0,1,n),np.linspace(0,1,len(rad)),rad); T=np.gradient(P,axis=0); T=nrm(T); up0=np.array([0,1,0]) if abs(T[0][1])<.9 else np.array([1,0,0]); V=[];UV=[];U=nrm(np.cross(up0,T[0]))
        for i in range(n):
            U=nrm(U-(U@T[i])*T[i]); W=np.cross(T[i],U)
            for k in range(seg+1): a=k/seg*2*np.pi+roll; V.append(P[i]+(U*np.cos(a)+W*np.sin(a)*flat)*r[i]); UV.append((k/seg,i/(n-1)))
        fc=[]
        for i in range(n-1):
            for k in range(seg): a=i*(seg+1)+k; b=a+seg+1; fc+=[(a,a+1,b+1),(a,b+1,b)]
        V=np.array(V); 
        for sx in ((1,-1) if mir else (1,)):
            W=V*np.array([sx,1,1]); f=np.array(fc) if sx>0 else np.array(fc)[:,::-1]; pt=part if sx>0 or not isinstance(part,tuple) else part[1]; s.param(W,f,UV,(part[0] if isinstance(part,tuple) and sx>0 else pt),tile,g)
    def sdfbit(s,fld,h,tris,part,g=1,paint=None,comp=.5):
        """khối cứng nặn riêng (mũi, mỏ, mai rùa...), có ảnh trải riêng trong ảnh chung"""
        s.bits.append(dict(fld=fld,h=h,tris=tris,part=part,g=g,paint=paint,comp=comp))
    def eye(s,c,r,look,w=1.,hh=.8,tilt=0,iris='#8a5a20',iris2=None,pr=.45,ir=.8,shape='round',sclera='#1a1210',lid=1.16,lidcol=None,rim='#120c0a',rimw=.35,part='head',k=.012,sink=None,glint=1,socket=0,lidk=.02):
        """mắt thật: hốc mắt, mí mắt có khe, nhãn cầu riêng. c là tâm bên phải (x>0), look là hướng nhìn"""
        pt=s.bi(part); B=basis(look,tilt); c=np.array(c,float); b=s.b
        if socket: b.ell(c+nrm(look)*r*.7,r*socket,mir=1,part=pt,op=1,k=r*1.2)
        b.ell(c,r*lid,mir=1,part=pt,k=lidk,**({'col':lidcol} if lidcol else {}))
        b.ell(c+nrm(look)*r*.9,(r*w,r*hh,r*1.1),B=B,mir=1,part=pt,op=1,k=k*.5)
        s.eyes.append(dict(c=c,r=r,B=B,w=w,h=hh,rim=rim,rw=rimw))
        I=hexc(iris); I2=hexc(iris2) if iris2 else I*.55; sc=hexc(sclera); TH=np.radians(105)
        def tex(u,v):
            x=(u-.5)/.48; y=(v-.5)/.48; q=np.hypot(x,y); th=q*TH; ph=np.arctan2(y,x); R=np.radians(70)*ir
            m=th/R; nz=np.sin(ph*23+np.sin(ph*7)*2)*.5+.5; nz2=np.sin(ph*51+1.3)*.5+.5
            col=I2*(1-sm(.25,.95,m))[...,None]+I*sm(.25,.95,m)[...,None]; col=col*(1+.22*(nz*.6+nz2*.4-.5)*sm(.3,.6,m))[...,None]; col=col*(1-.65*sm(.8,1.,m))[...,None]
            col=col*(1-sm(.97,1.05,m))[...,None]+sc*sm(.97,1.05,m)[...,None]
            xx=x*TH/R; yy=y*TH/R
            if shape=='slit': e=np.hypot(xx/(pr*.42*(1.02-np.clip(np.abs(yy)/(pr*2.0),0,1)**2)+1e-3),np.maximum(np.abs(yy)-pr*1.5,0)/.12)
            elif shape=='bar': e=np.hypot(xx/(pr*1.45),yy/(pr*.62))
            else: e=np.hypot(xx,yy)/pr
            col=col*sm(.92,1.08,e)[...,None]+np.array([.02,.015,.02])*(1-sm(.92,1.08,e))[...,None]
            col=col*(1-.45*sm(.15,.9,yy)*(1-sm(1.,1.3,m)))[...,None]
            if glint:
                g1=np.hypot(xx+.38,yy-.46)/.23; g2=np.hypot(xx-.36,yy+.42)/.12
                a=(1-sm(.75,1.05,g1))*glint; col=col*(1-a[...,None])+a[...,None]; a=(1-sm(.6,1.1,g2))*.55*glint; col=col*(1-a[...,None])+a[...,None]
            return col
        t=s.tile(112,112,tex); s.eyeball(c,r,look,t,pt)
    def eyeball(s,c,r,look,t,pt,TH=np.radians(105),nr=9,ns=20):
        for sx in (1,-1):
            cc=np.array(c)*[sx,1,1]; L=nrm(np.array(look)*[sx,1,1]); U=nrm(np.cross([0,1,0],L)); V_=np.cross(L,U); V=[cc+L*r];UV=[(.5,.5)];fc=[]
            for i in range(1,nr+1):
                th=TH*i/nr
                for k in range(ns): ph=k/ns*2*np.pi; V.append(cc+(L*np.cos(th)+(U*np.cos(ph)+V_*np.sin(ph))*np.sin(th))*r); UV.append((.5+.48*i/nr*np.cos(ph),.5+.48*i/nr*np.sin(ph)))
            for k in range(ns): fc.append((0,1+k,1+(k+1)%ns))
            for i in range(nr-1):
                for k in range(ns): a=1+i*ns+k; b=1+i*ns+(k+1)%ns; fc+=[(a,a+ns,b+ns),(a,b+ns,b)]
            V=np.array(V); s.param(V,fc,UV,pt,t,1,N=(V-cc)/r)
    def eyerim(s,p,c):
        q=ax(p)
        for e in s.eyes:
            d=(q-e['c'])@e['B'].T.astype(np.float32); m=np.hypot(d[:,0]/(e['r']*e['w']),d[:,1]/(e['r']*e['h'])); near=(np.linalg.norm(q-e['c'],axis=1)<e['r']*2.2)&(d[:,2]>-e['r']*.2)
            a=(1-sm(1+e['rw']*.55,1+e['rw'],m))*near; c=mix(c,e['rim'],a)
        return c
    # ---- xuất ----
    def build(s,out,quality=84,quiet=False):
        t0=time.time(); npart=len(s.bones); W=s.tex
        # ô ảnh nhỏ xếp ở đáy
        x=y=0; rowh=0; boxes=[]
        for w,h,_,_ in s.tiles:
            if x+w+4>W: x=0; y+=rowh+4; rowh=0
            boxes.append((x+2,y+2,w,h)); x+=w+4; rowh=max(rowh,h)
        strip=y+rowh+6 if s.tiles else 0; H0=W-strip
        meshes=[]; v,f,n=s.b.mesh(s.h,s.tris); meshes.append(dict(v=v,f=f,n=n,fld=s.b,g=0,main=1))
        for q in s.bits:
            if 'fld' in q: vv,ff,nn=q['fld'].mesh(q['h'],q['tris'],q['comp']); meshes.append(dict(v=vv,f=ff,n=nn,fld=q['fld'],g=q['g'],part=q['part'],paint=q['paint']))
        at=xatlas.Atlas()
        for m in meshes:
            v=m['v'].astype(np.float64)
            if m.get('main') and s.headscale[0] is not None:
                c0,k,rr=np.array(s.headscale[0]),s.headscale[1],s.headscale[2]; d=np.linalg.norm(v-c0,axis=1); g=np.where(d<rr,d*k,rr*k+(d-rr)); v=c0+(v-c0)*(g/(d+1e-9))[:,None]
            elif not m.get('main'): v=v*1.5
            at.add_mesh(F(v),m['f'])
        co=xatlas.ChartOptions(); co.max_iterations=4; co.max_cost=3.; po=xatlas.PackOptions(); po.padding=3; po.bilinear=True; po.resolution=0; po.bruteForce=False
        # tìm mật độ vừa khít khung
        area=sum(np.linalg.norm(np.cross(m['v'][m['f'][:,1]]-m['v'][m['f'][:,0]],m['v'][m['f'][:,2]]-m['v'][m['f'][:,0]]),axis=1).sum()/2 for m in meshes)
        po.texels_per_unit=float(np.sqrt(W*H0*.62/area)); at.generate(co,po)
        for _ in range(6):
            r=max(at.width/W,at.height/H0)
            if .96<r<=1: break
            po.texels_per_unit=float(po.texels_per_unit*(.985/r if r>1 else min(.985/r,1.06))); at.generate(co,po)
        while max(at.width/W,at.height/H0)>1: po.texels_per_unit=float(po.texels_per_unit*.97); at.generate(co,po)
        img=np.zeros((W,W,3),np.float32)+.5; mask=np.zeros((W,W),np.uint8); OV,OU,ON,OI,OW,groups=[],[],[],[],[],{0:[],1:[],2:[]}; base=0
        for mi,m in enumerate(meshes):
            vm,idx,uv=at.get_mesh(mi); uv=np.stack([uv[:,0]*at.width/W,uv[:,1]*at.height/W],1).astype(np.float32); idx=np.ascontiguousarray(idx,dtype=np.uint32); V=m['v'][vm]; N=m['n'][vm]
            tri=np.empty((W,W),np.int32); bc=np.empty((W,W,2),np.float32); lib.raster(ptr(F(uv)),ptr(idx,up),len(idx),W,W,ptr(tri,ip),ptr(bc)); ys,xs=np.nonzero(tri>=0); t=tri[ys,xs]; b=np.clip(bc[ys,xs],0,1); w3=np.clip(1-b.sum(1),0,1); bb=np.stack([b[:,0],b[:,1],w3],1); bb/=bb.sum(1)[:,None]; P=(V[idx[t]]*bb[:,:,None]).sum(1).astype(np.float32); fl=m['fld']; P=fl.snap(P,2,.0015)
            NN=fl.grad(P,.0015); _,c,w=fl.full(P,npart)
            if m.get('main'):
                fd=s.flow(s,P,NN,w) if s.flow else np.array([0,-.25,-1.],np.float32)*np.ones_like(P); T=tang(fd,NN); u=s.fur
                if s.paint: c=s.paint(s,P,NN,c,w,T)
                if u: 
                    l=lic(P,T,u['f'],u['L']); l2=lic(P,T,u['f']*.45,u['L']*1.6,8,9); h=(l-.5)*1.5+(l2-.5)*1.1; c=c*(1+u['amp']*2*h)[:,None]
                c=s.eyerim(P,c)
            elif m.get('paint'): c=m['paint'](s,P,NN,c)
            if s.aoK: a=s.b.ao(P+NN*.001,NN,s.aoS); a=1-(1-a)*s.aoK; tint=np.array([.55,.42,.40],np.float32); c=c*(a[:,None]+(1-a[:,None])*tint*.35)
            img[ys,xs]=np.clip(c,0,1); mask[ys,xs]=1
            OV.append(V); OU.append(uv); ON.append(N)
            if m.get('main'): _,_,wv=s.b.full(V,npart); OW.append(wv)
            else: wv=np.zeros((len(V),npart),np.float32); wv[:,m['part']]=1; OW.append(wv)
            groups[m['g']].append(idx.astype(np.int64)+base); base+=len(V)
        for (bx,by,w,h),(_,_,fn,_) in zip(boxes,s.tiles):
            u,v=np.meshgrid((np.arange(-2,w+2)+.5)/w,(np.arange(-2,h+2)+.5)/h); c=np.clip(fn(np.clip(u,0,1).astype(np.float32),np.clip(v,0,1).astype(np.float32)),0,1); Y0=H0+by-2; X0=bx-2; img[Y0:Y0+h+4,X0:X0+w+4]=c; mask[Y0:Y0+h+4,X0:X0+w+4]=1
        for q in s.bits:
            if 'fld' in q: continue
            bx,by,w,h=boxes[q['tile']]; uv=np.stack([(bx+q['uv'][:,0]*w)/W,(H0+by+q['uv'][:,1]*h)/W],1); OV.append(q['v']); OU.append(F(uv)); ON.append(q['n']); wv=np.zeros((len(q['v']),npart),np.float32); wv[:,q['part']]=1; OW.append(wv); groups[2 if q['dbl'] else q['g']].append(q['f'].astype(np.int64)+base); base+=len(q['v'])
        # loang màu ra ngoài mép để không lộ đường nối
        m8=(1-mask).astype(np.uint8); _,lab=cv2.distanceTransformWithLabels(m8,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL); yy,xx=np.nonzero(mask); lut=np.zeros(lab.max()+1,np.int64); lut[lab[yy,xx]]=yy*W+xx; img=img.reshape(-1,3)[lut[lab]].reshape(W,W,3)
        V=np.vstack(OV);U=np.vstack(OU);N=nrm(np.vstack(ON));WW=np.vstack(OW); top=np.argsort(-WW,1)[:,:4]; ww=np.take_along_axis(WW,top,1); ww[ww<.02]=0; ww/=ww.sum(1)[:,None]+1e-9; q8=np.round(ww*255).astype(int); q8[:,0]+=255-q8.sum(1); 
        lo,hi=V.min(0),V.max(0); sc=(hi-lo).max()/65535; pos=np.round((V-lo)/sc).astype(np.uint16); I=[np.vstack(groups[g]) if groups[g] else np.zeros((0,3),np.int64) for g in (0,1,2)]; I_=np.vstack(I).astype(np.uint16); assert len(V)<65536
        hd=dict(id=s.id,n=s.name,nv=len(V),ni=int(I_.size),lo=[round(float(x),5) for x in lo],sc=float(sc),g=[int(x.size) for x in I],bones=[dict(n=b['n'],p=b['p'],at=[round(x,4) for x in b['at']]) for b in s.bones],**s.meta)
        j=json.dumps(hd,separators=(',',':')).encode(); j+=b' '*((4-(len(j)+4)%4)%4); n8=np.zeros((len(V),4),np.int8); n8[:,:3]=np.round(N*127)
        p4=np.zeros((len(V),4),np.uint16); p4[:,:3]=pos
        blob=struct.pack('<I',len(j))+j+p4[:,:3].tobytes()+(b'\0\0' if len(V)%2 else b'')+np.round(np.clip(U,0,1)*65535).astype(np.uint16).tobytes()+n8.tobytes()+top.astype(np.uint8).tobytes()+q8.astype(np.uint8).tobytes()+I_.tobytes()
        os.makedirs(out,exist_ok=True); open(f'{out}/{s.id}.bin','wb').write(blob); im=Image.fromarray((np.clip(img,0,1)*255+.5).astype(np.uint8)); im.save(f'{out}/{s.id}.webp',quality=quality,method=6)
        if not quiet: print(f"{s.id} {s.name}: {len(V)} đỉnh, {I_.size//3} tam giác, bin {len(blob)//1024} KB, ảnh {os.path.getsize(f'{out}/{s.id}.webp')//1024} KB, {time.time()-t0:.1f}s, dày {po.texels_per_unit:.0f} px/đv")
        return s
