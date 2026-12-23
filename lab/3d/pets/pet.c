// Bộ nặn hình: trường khoảng cách (SDF) + nhiễu + vẽ lông + trải lưới lên ảnh
#include <math.h>
#include <string.h>
#include <stdlib.h>
#include <stdint.h>
#include <omp.h>
typedef struct{int type,op,mir,part,sided,paint;float k,kc,kw;float a[3],b[3],r[3],R[9],col[3];}Prim;
static inline float cl(float x,float a,float b){return x<a?a:x>b?b:x;}
static inline float mn(float a,float b){return a<b?a:b;} static inline float mx(float a,float b){return a>b?a:b;}
static float prim(const Prim*q,const float*p){
  if(q->type==0||q->type==2||q->type==4){
    float x=p[0]-q->a[0],y=p[1]-q->a[1],z=p[2]-q->a[2];const float*R=q->R;
    float u=R[0]*x+R[1]*y+R[2]*z,v=R[3]*x+R[4]*y+R[5]*z,w=R[6]*x+R[7]*y+R[8]*z;
    if(q->type==0){float a=u/q->r[0],b=v/q->r[1],c=w/q->r[2];float k0=sqrtf(a*a+b*b+c*c);a/=q->r[0];b/=q->r[1];c/=q->r[2];float k1=sqrtf(a*a+b*b+c*c);
      if(k1<1e-6f)return -mn(q->r[0],mn(q->r[1],q->r[2]));return k0*(k0-1.f)/k1;}
    if(q->type==2){float rr=q->b[0];float a=fabsf(u)-q->r[0]+rr,b=fabsf(v)-q->r[1]+rr,c=fabsf(w)-q->r[2]+rr;float A=mx(a,0),B=mx(b,0),C=mx(c,0);return sqrtf(A*A+B*B+C*C)+mn(mx(a,mx(b,c)),0)-rr;}
    /* 4: xuyến, trục theo w */ float m=sqrtf(u*u+v*v)-q->r[0];return sqrtf(m*m+w*w)-q->r[1];
  }
  /* 1: thanh tròn hai đầu khác bán kính */
  const float*a=q->a,*b=q->b;float r1=q->r[0],r2=q->r[1];
  float bx=b[0]-a[0],by=b[1]-a[1],bz=b[2]-a[2];float l2=bx*bx+by*by+bz*bz;float rr=r1-r2,a2=l2-rr*rr;
  float px=p[0]-a[0],py=p[1]-a[1],pz=p[2]-a[2];float sc=1;
  if(q->R[3]>1.001f){const float*n=q->R;float s=q->R[3],m=px*n[0]+py*n[1]+pz*n[2];px+=n[0]*m*(s-1);py+=n[1]*m*(s-1);pz+=n[2]*m*(s-1);
    m=(bx*n[0]+by*n[1]+bz*n[2])*(s-1);bx+=n[0]*m;by+=n[1]*m;bz+=n[2]*m;l2=bx*bx+by*by+bz*bz;a2=l2-rr*rr;
    float t=cl((px*bx+py*by+pz*bz)/l2,0,1),qx=px-bx*t,qy=py-by*t,qz=pz-bz*t,l=sqrtf(qx*qx+qy*qy+qz*qz)+1e-7f,c=(qx*n[0]+qy*n[1]+qz*n[2])/l;sc=1.f/sqrtf(1+(s*s-1)*c*c);}
  if(l2<1e-10f||a2<=0){float d1=sqrtf(px*px+py*py+pz*pz)-r1;float qx=px-bx,qy=py-by,qz=pz-bz;float d2=sqrtf(qx*qx+qy*qy+qz*qz)-r2;return mn(d1,d2)*sc;}
  float il=1.f/l2,y=px*bx+py*by+pz*bz,z=y-l2;float cx=px*l2-bx*y,cy=py*l2-by*y,cz=pz*l2-bz*y;float x2=cx*cx+cy*cy+cz*cz,y2=y*y*l2,z2=z*z*l2;
  float k=(rr>0?1.f:rr<0?-1.f:0.f)*rr*rr*x2;float sz=z>0?1.f:z<0?-1.f:0.f,sy=y>0?1.f:y<0?-1.f:0.f;
  if(sz*a2*z2>k)return (sqrtf(x2+z2)*il-r2)*sc;if(sy*a2*y2<k)return (sqrtf(x2+y2)*il-r1)*sc;return ((sqrtf(x2*a2*il)+y*rr)*il-r1)*sc;
}
static float ev(const Prim*P,int n,const float*p0,float*col,float*w,int np){
  float d=1e3f;if(col){col[0]=col[1]=col[2]=.5f;}if(w)memset(w,0,sizeof(float)*np);
  for(int i=0;i<n;i++){const Prim*q=P+i;float p[3]={p0[0],p0[1],p0[2]};if(q->mir)p[0]=fabsf(p[0]);
    float e=prim(q,p);
    if(q->op==0){
      if(col&&q->paint){float h=q->kc>0?cl(.5f+.5f*(d-e)/q->kc,0,1):(e<d);for(int c=0;c<3;c++)col[c]+=(q->col[c]-col[c])*h;}
      if(w){float h=q->kw>0?cl(.5f+.5f*(d-e)/q->kw,0,1):(e<d);h=h*h*(3-2*h);int pt=q->part+(q->sided&&p0[0]<0?1:0);for(int c=0;c<np;c++)w[c]*=1-h;if(pt<np)w[pt]+=h;}
      if(q->k>0&&d<900){float h=mx(q->k-fabsf(d-e),0)/q->k;d=mn(d,e)-h*h*q->k*.25f;}else d=mn(d,e);
    }else if(q->op==1){
      if(col&&q->paint){float h=q->kc>0?cl(.5f-.5f*(d+e)/q->kc,0,1):(-e>d);for(int c=0;c<3;c++)col[c]+=(q->col[c]-col[c])*h;}
      if(q->k>0){float h=mx(q->k-fabsf(d+e),0)/q->k;d=mx(d,-e)+h*h*q->k*.25f;}else d=mx(d,-e);
    }else{if(q->k>0){float h=mx(q->k-fabsf(d-e),0)/q->k;d=mx(d,e)+h*h*q->k*.25f;}else d=mx(d,e);}
  }
  return d;
}
void evalp(const Prim*P,int n,const float*pts,long N,float*d,float*col,float*w,int np){
  #pragma omp parallel for schedule(static,4096)
  for(long i=0;i<N;i++)d[i]=ev(P,n,pts+3*i,col?col+3*i:0,w?w+np*i:0,np);
}
void grid(const Prim*P,int n,const float*o,float h,int nx,int ny,int nz,float*d){
  /* lưới thô trước, chỉ tính kỹ gần bề mặt */
  #pragma omp parallel for schedule(dynamic,2)
  for(int x=0;x<nx;x++)for(int y=0;y<ny;y++){int z=0;while(z<nz){float p[3]={o[0]+x*h,o[1]+y*h,o[2]+z*h};float v=ev(P,n,p,0,0,0);d[((long)x*ny+y)*nz+z]=v;int s=1;if(fabsf(v)>4*h){s=(int)(fabsf(v)*.45f/h);if(s<1)s=1;for(int j=1;j<s&&z+j<nz;j++)d[((long)x*ny+y)*nz+z+j]=v;}z+=s;}}
}
void gradp(const Prim*P,int n,const float*pts,long N,float e,float*g){
  #pragma omp parallel for schedule(static,2048)
  for(long i=0;i<N;i++){const float*p=pts+3*i;static const float K[4][3]={{1,-1,-1},{-1,-1,1},{-1,1,-1},{1,1,1}};float v[3]={0,0,0};
    for(int k=0;k<4;k++){float q[3]={p[0]+K[k][0]*e,p[1]+K[k][1]*e,p[2]+K[k][2]*e};float d=ev(P,n,q,0,0,0);for(int c=0;c<3;c++)v[c]+=K[k][c]*d;}
    float l=sqrtf(v[0]*v[0]+v[1]*v[1]+v[2]*v[2])+1e-9f;for(int c=0;c<3;c++)g[3*i+c]=v[c]/l;}
}
void aop(const Prim*P,int n,const float*pts,const float*nr,long N,float s,float*o){
  #pragma omp parallel for schedule(static,2048)
  for(long i=0;i<N;i++){float a=0,w=1,t=0;for(int k=1;k<=5;k++){float h=s*k*k/25.f;float q[3];for(int c=0;c<3;c++)q[c]=pts[3*i+c]+nr[3*i+c]*h;float d=ev(P,n,q,0,0,0);a+=w*mx(0,(h-d)/h);t+=w;w*=.8f;}o[i]=1-a/t;}
}
static inline float hs(int x,int y,int z,int s){uint32_t h=(uint32_t)x*374761393u+(uint32_t)y*668265263u+(uint32_t)z*2147483647u+(uint32_t)s*1274126177u;h=(h^(h>>13))*1274126177u;h^=h>>16;return (h&0xffffff)/16777215.f;}
static float vn(float x,float y,float z,int s){int X=(int)floorf(x),Y=(int)floorf(y),Z=(int)floorf(z);float u=x-X,v=y-Y,w=z-Z;u=u*u*(3-2*u);v=v*v*(3-2*v);w=w*w*(3-2*w);
  float a=hs(X,Y,Z,s),b=hs(X+1,Y,Z,s),c=hs(X,Y+1,Z,s),d=hs(X+1,Y+1,Z,s),e=hs(X,Y,Z+1,s),f=hs(X+1,Y,Z+1,s),g=hs(X,Y+1,Z+1,s),h=hs(X+1,Y+1,Z+1,s);
  float p=a+(b-a)*u,q=c+(d-c)*u,r=e+(f-e)*u,t=g+(h-g)*u;p+=(q-p)*v;r+=(t-r)*v;return p+(r-p)*w;}
void fbm(const float*pts,long N,const float*f,int oct,int s,float*o){
  #pragma omp parallel for schedule(static,4096)
  for(long i=0;i<N;i++){float a=.5f,m=1,v=0,t=0;for(int k=0;k<oct;k++){v+=a*vn(pts[3*i]*f[0]*m,pts[3*i+1]*f[1]*m,pts[3*i+2]*f[2]*m,s+k*17);t+=a;a*=.5f;m*=2.03f;}o[i]=v/t;}
}
/* vệt lông: trung bình nhiễu dọc theo hướng lông */
void lic(const float*pts,const float*dir,long N,float f,float len,int st,int s,float*o){
  #pragma omp parallel for schedule(static,2048)
  for(long i=0;i<N;i++){float v=0,t=0;for(int k=-st;k<=st;k++){float u=(float)k/st;float w=1-fabsf(u)*.85f;float x=pts[3*i]+dir[3*i]*u*len,y=pts[3*i+1]+dir[3*i+1]*u*len,z=pts[3*i+2]+dir[3*i+2]*u*len;v+=w*vn(x*f,y*f,z*f,s);t+=w;}o[i]=v/t;}
}
void worley(const float*pts,long N,const float*f,int s,float*o1,float*o2,float*id){
  #pragma omp parallel for schedule(static,2048)
  for(long i=0;i<N;i++){float x=pts[3*i]*f[0],y=pts[3*i+1]*f[1],z=pts[3*i+2]*f[2];int X=(int)floorf(x),Y=(int)floorf(y),Z=(int)floorf(z);float a=9,b=9,c=0;
    for(int dx=-1;dx<=1;dx++)for(int dy=-1;dy<=1;dy++)for(int dz=-1;dz<=1;dz++){int u=X+dx,v=Y+dy,w=Z+dz;float px=u+.15f+.7f*hs(u,v,w,s)-x,py=v+.15f+.7f*hs(u,v,w,s+5)-y,pz=w+.15f+.7f*hs(u,v,w,s+9)-z;float d=sqrtf(px*px+py*py+pz*pz);if(d<a){b=a;a=d;c=hs(u,v,w,s+31);}else if(d<b)b=d;}
    o1[i]=a;o2[i]=b;id[i]=c;}
}
/* tô tam giác lên ảnh: mỗi điểm ảnh biết thuộc tam giác nào */
void raster(const float*uv,const uint32_t*idx,int nt,int W,int H,int32_t*tri,float*bc){
  for(long i=0;i<(long)W*H;i++)tri[i]=-1;
  for(int t=0;t<nt;t++){float x0=uv[2*idx[3*t]]*W-.5f,y0=uv[2*idx[3*t]+1]*H-.5f,x1=uv[2*idx[3*t+1]]*W-.5f,y1=uv[2*idx[3*t+1]+1]*H-.5f,x2=uv[2*idx[3*t+2]]*W-.5f,y2=uv[2*idx[3*t+2]+1]*H-.5f;
    float A=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0);if(fabsf(A)<1e-9f)continue;int ax=(int)floorf(mn(x0,mn(x1,x2))-1),bx=(int)ceilf(mx(x0,mx(x1,x2))+1),ay=(int)floorf(mn(y0,mn(y1,y2))-1),by=(int)ceilf(mx(y0,mx(y1,y2))+1);
    if(ax<0)ax=0;if(ay<0)ay=0;if(bx>=W)bx=W-1;if(by>=H)by=H-1;
    for(int y=ay;y<=by;y++)for(int x=ax;x<=bx;x++){float u=((x1-x)*(y2-y)-(x2-x)*(y1-y))/A,v=((x2-x)*(y0-y)-(x0-x)*(y2-y))/A,w=1-u-v;float m=mn(u,mn(v,w));float tol=-.02f;long k=(long)y*W+x;
      if(m>=tol&&(tri[k]<0||m>=0)){tri[k]=t;bc[2*k]=u;bc[2*k+1]=v;}}
  }
}
