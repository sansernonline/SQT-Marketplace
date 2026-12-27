// Furry 3D cat that walks: skeleton + leg IK + spring physics, drawn as one smooth body with real fur.
// gcc -Ofast -march=native -fopenmp cat3d.c -o cat3d -lm
// ./cat3d W H first last step > frames.rgb      (raw rgb24 frames; pipe into ffmpeg)
#include <math.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#ifdef _WIN32
#include <fcntl.h>
#include <io.h>
#endif
typedef struct{float x,y,z;}v3;
static inline v3 V(float x,float y,float z){return(v3){x,y,z};}
static inline v3 add(v3 a,v3 b){return V(a.x+b.x,a.y+b.y,a.z+b.z);}
static inline v3 sub(v3 a,v3 b){return V(a.x-b.x,a.y-b.y,a.z-b.z);}
static inline v3 mul(v3 a,float s){return V(a.x*s,a.y*s,a.z*s);}
static inline float dot(v3 a,v3 b){return a.x*b.x+a.y*b.y+a.z*b.z;}
static inline v3 cross(v3 a,v3 b){return V(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);}
static inline float len(v3 a){return sqrtf(dot(a,a));}
static inline v3 nrm(v3 a){return mul(a,1.f/(len(a)+1e-9f));}
static inline v3 mix3(v3 a,v3 b,float t){return add(mul(a,1-t),mul(b,t));}
static inline float clampf(float x,float a,float b){return x<a?a:x>b?b:x;}
static inline float mixf(float a,float b,float t){return a+(b-a)*t;}
static inline float sst(float a,float b,float x){x=clampf((x-a)/(b-a),0,1);return x*x*(3-2*x);}
static inline float smin(float a,float b,float k){float h=fmaxf(k-fabsf(a-b),0)/k;return fminf(a,b)-h*h*k*.25f;}
#define PI 3.14159265f

// ---------- timing: edit these to change the walk ----------
#ifndef FPS
#define FPS 60
#endif
#ifndef CYCLE
#define CYCLE .96f          // seconds per full step cycle
#endif
#ifndef CYCLES
#define CYCLES 6            // cycles in the loop
#endif
#ifndef STRIDE
#define STRIDE 8.8f         // distance per cycle
#endif
#ifndef DUTY
#define DUTY .60f           // part of the cycle a paw is on the ground
#endif
#ifndef COAT_BASE
#define COAT_BASE 0xf7ede1
#define COAT_LEFT 0xe09a55  // left side of the head, back and tail
#define COAT_RIGHT 0x7d706c // right side of the head, shoulder
#endif
static const float PHASE[4]={0,.25f,.5f,.75f}; // right hind, right fore, left hind, left fore

// ---------- skeleton ----------
typedef struct{v3 o,x,y,z;}Fr;
static inline v3 toL(const Fr*f,v3 p){v3 d=sub(p,f->o);return V(dot(d,f->x),dot(d,f->y),dot(d,f->z));}
static inline v3 toW(const Fr*f,v3 l){return add(f->o,add(mul(f->x,l.x),add(mul(f->y,l.y),mul(f->z,l.z))));}
static inline v3 rotL(const Fr*f,v3 d){return V(dot(d,f->x),dot(d,f->y),dot(d,f->z));}
static inline v3 rotW(const Fr*f,v3 l){return add(mul(f->x,l.x),add(mul(f->y,l.y),mul(f->z,l.z)));}
static Fr euler(v3 o,float yaw,float pitch,float roll){ // yaw + turns toward +z, pitch + looks up
  float cy=cosf(yaw),sy=sinf(yaw),cp=cosf(pitch),sp=sinf(pitch);Fr f;f.o=o;
  f.x=V(cy*cp,sp,sy*cp);v3 z=V(-sy,0,cy),y=cross(z,f.x);
  f.y=add(mul(y,cosf(roll)),mul(z,sinf(roll)));f.z=sub(mul(z,cosf(roll)),mul(y,sinf(roll)));return f;}
static Fr along(v3 a,v3 b,v3 ref){Fr f;f.o=a;f.y=nrm(sub(b,a));f.x=nrm(sub(ref,mul(f.y,dot(ref,f.y))));f.z=cross(f.x,f.y);return f;}
enum{CORE,LEG0,LEG1,LEG2,LEG3,HEAD,TAIL,EARR,EARL,NG};
typedef struct{int type,g;Fr f;v3 a,b,r;float ra,rb,fur;}Prim; // 0 round cone a-b, 1 ellipsoid r in f, 2 ear
#define MAXP 80
#define NT 10
typedef struct{Prim p[MAXP];int n;v3 bc[NG];float br[NG];Fr head;v3 eye[2];float blink;}Cat;
typedef struct{v3 chest,pelvis;float cyaw,pyaw,croll,proll,cpitch,ppitch;v3 head;float hyaw,hpitch,hroll;float ear[2];v3 tail[NT];v3 toe[4];float paw[4];float belly,blink;}Pose;

static void cone(Cat*c,int g,v3 a,v3 b,float ra,float rb,v3 ref,float fur){Prim*p=&c->p[c->n++];p->type=0;p->g=g;p->a=a;p->b=b;p->ra=ra;p->rb=rb;p->fur=fur;p->f=along(a,b,ref);}
static void ell(Cat*c,int g,Fr f,v3 l,v3 r,float fur){Prim*p=&c->p[c->n++];p->type=1;p->g=g;p->f=f;p->f.o=toW(&f,l);p->r=r;p->ra=fmaxf(r.x,fmaxf(r.y,r.z));p->fur=fur;}
static v3 ik(v3 a,v3 c,float l1,float l2,v3 pole){v3 d=sub(c,a);float L=len(d);float M=l1+l2,e=.88f*M,m=L>e?e+(M*.995f-e)*(1-expf(-(L-e)/(M*.995f-e))):L;m=fmaxf(m,fabsf(l1-l2)+.05f);
  float x=(l1*l1-l2*l2+m*m)/(2*m),h=sqrtf(fmaxf(l1*l1-x*x,0));v3 u=nrm(d),q=nrm(sub(pole,mul(u,dot(pole,u))));return add(a,add(mul(u,x*L/m),mul(q,h)));}
#define UPF 3.0f
#define LOF 3.4f
#define UPH 3.5f
#define LOH 3.6f
static void build(Cat*c,const Pose*s){
  c->n=0;c->blink=s->blink;
  Fr ch=euler(s->chest,s->cyaw,s->cpitch,s->croll),pe=euler(s->pelvis,s->pyaw,s->ppitch,s->proll);
  v3 cu=ch.y,pu=pe.y,mid=add(mul(add(s->chest,s->pelvis),.5f),mul(cu,-.12f));
  v3 rump=toW(&pe,V(-1.4f,.1f,0)),breast=toW(&ch,V(1.5f,-.1f,0));
  cone(c,CORE,rump,mid,2.75f,2.75f+s->belly,pu,.75f);cone(c,CORE,mid,breast,2.75f+s->belly,2.7f,cu,.75f);
  ell(c,CORE,pe,V(-.6f,-.1f,0),V(2.8f,2.9f,3.0f),.75f);ell(c,CORE,ch,V(.5f,.1f,0),V(2.6f,2.95f,2.8f),.8f);
  // head and neck: the neck joins the skull inside the head, so nothing can float
  Fr h=euler(s->head,s->hyaw,s->hpitch,s->hroll);c->head=h;
  v3 nk=toW(&ch,V(1.2f,1.0f,0)),sk=toW(&h,V(-1.5f,-1.3f,0)),nm=add(mix3(nk,sk,.5f),mul(ch.x,.25f));
  cone(c,CORE,nk,nm,2.45f,2.1f,ch.x,.8f);cone(c,CORE,nm,sk,2.1f,2.3f,ch.x,.8f);
  ell(c,HEAD,h,V(0,.35f,0),V(4.25f,4.15f,4.75f),.45f);
  ell(c,HEAD,h,V(.8f,-1.25f,1.9f),V(2.75f,2.1f,2.45f),.7f);ell(c,HEAD,h,V(.8f,-1.25f,-1.9f),V(2.75f,2.1f,2.45f),.7f);
  ell(c,HEAD,h,V(3.45f,-1.5f,.6f),V(1.0f,.74f,.92f),.2f);ell(c,HEAD,h,V(3.45f,-1.5f,-.6f),V(1.0f,.74f,.92f),.2f);
  ell(c,HEAD,h,V(3.05f,-2.2f,0),V(.95f,.6f,.85f),.22f);
  ell(c,HEAD,h,V(3.45f,-.75f,0),V(.9f,.62f,.7f),.15f);
  c->eye[0]=toW(&h,V(2.84f,.30f,1.84f));c->eye[1]=toW(&h,V(2.84f,.30f,-1.84f));
  for(int i=0;i<2;i++){float sg=i?-1:1;Fr e=h;e.o=toW(&h,V(-.2f,3.15f,2.55f*sg));float a=.42f*sg+s->ear[i]*sg*.6f,b=.10f-s->ear[i];
    v3 up=nrm(rotW(&h,V(sinf(b),cosf(a)*cosf(b),sinf(a))));v3 fw=nrm(rotW(&h,V(.92f,0,.38f*sg)));
    e.y=up;e.x=nrm(sub(fw,mul(up,dot(fw,up))));e.z=cross(e.x,e.y);Prim*p=&c->p[c->n++];p->type=2;p->g=EARR+i;p->f=e;p->ra=3.6f;p->fur=.13f;}
  // legs
  for(int i=0;i<4;i++){int fore=i&1;float sg=i<2?1:-1;v3 t=s->toe[i];float a=s->paw[i];Fr*b=fore?&ch:&pe;
    v3 fd=nrm(V(cosf(.06f*sg),0,sinf(.06f*sg)));
    v3 dir=add(mul(fd,cosf(a)),V(0,-sinf(a),0)),upv=add(mul(fd,sinf(a)),V(0,cosf(a),0)); // paw axes; a>0 heel up
    v3 ball=add(t,mul(upv,.62f));int g=LEG0+i;v3 back=mul(b->x,-1);
    if(fore){v3 S=toW(b,V(.9f,-.9f,1.55f*sg)),W=add(ball,add(mul(dir,-1.05f),mul(upv,1.05f)));v3 E=ik(S,W,UPF,LOF,back);
      cone(c,g,S,E,1.65f,1.22f,b->x,.5f);cone(c,g,E,W,1.2f,.92f,b->x,.38f);cone(c,g,W,ball,.92f,.86f,upv,.2f);
    }else{v3 H=toW(b,V(-.6f,-.5f,1.5f*sg));float m=1.05f+a*.75f;v3 md=add(mul(fd,-cosf(m)),V(0,sinf(m),0));v3 Q=add(add(ball,mul(dir,-.5f)),mul(md,2.5f));v3 K=ik(H,Q,UPH,LOH,b->x);
      cone(c,g,H,K,2.15f,1.45f,b->x,.55f);cone(c,g,K,Q,1.4f,.82f,b->x,.4f);cone(c,g,Q,add(ball,mul(dir,-.3f)),.8f,.84f,upv,.22f);}
    Fr pf;pf.o=ball;pf.x=dir;pf.y=upv;pf.z=cross(dir,upv);
    ell(c,g,pf,V(.05f,.14f,0),V(1.12f,.74f,1.04f),.14f);
    for(int k=0;k<4;k++){float z=(k-1.5f)*.56f;ell(c,g,pf,V(1.02f-.27f*fabsf(k-1.5f),-.13f,z),V(.60f,.48f,.33f),.05f);}}
  for(int i=0;i<NT-1;i++){float u=i/(float)(NT-1);cone(c,TAIL,s->tail[i],s->tail[i+1],mixf(.92f,.5f,u),mixf(.92f,.5f,u+1.f/(NT-1)),i?c->p[c->n-1].f.x:pe.z,.62f);}
  for(int g=0;g<NG;g++){v3 lo=V(1e9,1e9,1e9),hi=V(-1e9,-1e9,-1e9);
    for(int i=0;i<c->n;i++)if(c->p[i].g==g){Prim*p=&c->p[i];v3 q[2]={p->type?p->f.o:p->a,p->type?p->f.o:p->b};float r=p->type?p->ra:fmaxf(p->ra,p->rb);
      for(int j=0;j<2;j++){lo.x=fminf(lo.x,q[j].x-r);lo.y=fminf(lo.y,q[j].y-r);lo.z=fminf(lo.z,q[j].z-r);hi.x=fmaxf(hi.x,q[j].x+r);hi.y=fmaxf(hi.y,q[j].y+r);hi.z=fmaxf(hi.z,q[j].z+r);}}
    c->bc[g]=mul(add(lo,hi),.5f);c->br[g]=len(sub(hi,lo))*.5f;}
}
// ---------- distance field ----------
static inline float sdP(const Prim*p,v3 q){
  if(p->type==0){v3 ba=sub(p->b,p->a),pa=sub(q,p->a);float h=clampf(dot(pa,ba)/dot(ba,ba),0,1);return len(sub(pa,mul(ba,h)))-mixf(p->ra,p->rb,h);}
  v3 l=toL(&p->f,q);
  if(p->type==1){float k0=len(V(l.x/p->r.x,l.y/p->r.y,l.z/p->r.z)),k1=len(V(l.x/(p->r.x*p->r.x),l.y/(p->r.y*p->r.y),l.z/(p->r.z*p->r.z)));return k0<1e-4f?-p->r.y:k0*(k0-1)/k1;}
  float t=clampf(l.y/3.0f,-.25f,1),w=1.95f*powf(1.0001f-clampf(t,0,1)*clampf(t,0,1),.72f); // ear: a curved leaf, cupped to the front
  float cup=.32f*(l.z*l.z)/(w*w+.2f)*(1-t*.5f)-.25f*t*t;float dx=l.x-cup+.25f;float dz=(fabsf(l.z)-w)*.86f,dy=fmaxf(l.y-2.74f,-1.2f-l.y);
  float e=fmaxf(dz,dy);float a=fmaxf(e,0),b=fmaxf(fabsf(dx)-.12f,0);return (sqrtf(a*a+b*b)+fminf(fmaxf(e,fabsf(dx)-.12f),0)-.16f)*.8f;}
static __thread int AL[MAXP],AN,FL[MAXP],FN;static __thread int*LST;static __thread int LN;
#define EACH(i) for(int _q=0;_q<LN;_q++){int i=LST[_q];
static float map(const Cat*c,v3 q){
  float g[NG];for(int i=0;i<NG;i++){float b=len(sub(q,c->bc[i]))-c->br[i];g[i]=b>1.6f?b:1e9f;}
  int near[NG];for(int i=0;i<NG;i++)near[i]=g[i]>1e8f;
  static const float K[NG]={1.1f,.55f,.55f,.55f,.55f,.7f,.3f,.1f,.1f};
  EACH(i)const Prim*p=&c->p[i];if(!near[p->g])continue;float d=sdP(p,q),k=K[p->g];
    if(p->g>=LEG0&&p->g<=LEG3&&p->type==1&&p->ra<.65f)k=.07f; if(p->g==HEAD&&p->ra<1.1f)k=.4f;
    g[p->g]=g[p->g]>1e8f?d:smin(g[p->g],d,k);}
  float hd=smin(smin(g[HEAD],g[EARR],.7f),g[EARL],.7f),core=smin(g[CORE],hd,1.1f),d=smin(core,g[TAIL],.7f);
  for(int i=LEG0;i<=LEG3;i++)d=fminf(d,smin(core,g[i],1.5f));
  return d;}
static v3 grad(const Cat*c,v3 p,float e){float a=map(c,add(p,V(e,-e,-e))),b=map(c,add(p,V(-e,-e,e))),d=map(c,add(p,V(-e,e,-e))),f=map(c,add(p,V(e,e,e)));
  return nrm(V(a-b-d+f,-a-b+d+f,-a+b-d+f));}
// where the point sits on the standing cat: fur and markings stick to the skin while it bends
typedef struct{v3 q;float fur,gw[NG];int best;}Rest;
static Rest restOf(const Cat*c,const Cat*r,v3 p){float d[MAXP],m=1e9;EACH(i)d[i]=len(sub(p,c->bc[c->p[i].g]))-c->br[c->p[i].g]>1.5f?1e9f:sdP(&c->p[i],p);if(d[i]<m)m=d[i];}
  Rest o;memset(&o,0,sizeof o);float W=0,bw=0;EACH(i)if(d[i]>m+1.4f)continue;float w=expf(-(d[i]-m)*4.5f);v3 l=toL(&c->p[i].f,p);
    o.q=add(o.q,mul(toW(&r->p[i].f,l),w));o.fur+=w*c->p[i].fur;o.gw[c->p[i].g]+=w;W+=w;if(w>bw){bw=w;o.best=i;}}
  o.q=mul(o.q,1/W);o.fur/=W;for(int i=0;i<NG;i++)o.gw[i]/=W;return o;}
typedef struct{v3 x,y,z,p;}Jac;
static Jac restJac(const Cat*c,const Cat*r,v3 p){float d[MAXP],m=1e9;EACH(i)d[i]=len(sub(p,c->bc[c->p[i].g]))-c->br[c->p[i].g]>1.5f?1e9f:sdP(&c->p[i],p);if(d[i]<m)m=d[i];}
  Jac j;memset(&j,0,sizeof j);float W=0;EACH(i)if(d[i]<=m+1.4f){float w=expf(-(d[i]-m)*4.5f);const Fr*a=&c->p[i].f,*b=&r->p[i].f;W+=w;j.x=add(j.x,mul(rotW(b,V(a->x.x,a->y.x,a->z.x)),w));j.y=add(j.y,mul(rotW(b,V(a->x.y,a->y.y,a->z.y)),w));j.z=add(j.z,mul(rotW(b,V(a->x.z,a->y.z,a->z.z)),w));}}
  j.x=mul(j.x,1/W);j.y=mul(j.y,1/W);j.z=mul(j.z,1/W);j.p=p;return j;}
static inline v3 jm(const Jac*j,v3 v){return add(mul(j->x,v.x),add(mul(j->y,v.y),mul(j->z,v.z)));}
// ---------- noise ----------
static inline float hsh(int x,int y,int z){unsigned h=x*374761393u+y*668265263u+z*2147483647u;h=(h^(h>>13))*1274126177u;return((h^(h>>16))&0xffffff)/16777215.f;}
static float vn(v3 p){int x=floorf(p.x),y=floorf(p.y),z=floorf(p.z);float fx=p.x-x,fy=p.y-y,fz=p.z-z;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);fz=fz*fz*(3-2*fz);
  #define L(a,b,t) ((a)+((b)-(a))*(t))
  return L(L(L(hsh(x,y,z),hsh(x+1,y,z),fx),L(hsh(x,y+1,z),hsh(x+1,y+1,z),fx),fy),L(L(hsh(x,y,z+1),hsh(x+1,y,z+1),fx),L(hsh(x,y+1,z+1),hsh(x+1,y+1,z+1),fx),fy),fz);}
// ---------- coat ----------
static v3 rgb(int h){return V(powf((h>>16)/255.f,2.2f),powf(((h>>8)&255)/255.f,2.2f),powf((h&255)/255.f,2.2f));}
static v3 CR,OR,GR,PK;
static Cat REST;
static v3 coat(const Rest*r,v3 hl){v3 q=r->q;float wob=(vn(mul(q,.9f))-.5f)*1.1f+(vn(mul(q,3.f))-.5f)*.35f;v3 c=CR;
  float H=r->gw[HEAD]+r->gw[EARR]+r->gw[EARL];
  // body: orange over the rump and back, grey over the shoulder and on the flank
  float o=sst(-.25f,.25f,q.y-8.6f-.55f*(q.x+1.2f)+wob*.8f)*sst(.6f,-.4f,q.x+wob*.6f);c=mix3(c,OR,o*(1-H));
  float gx=(q.x-2.6f)/1.9f,gy=(q.y-10.6f)/2.0f;float gg=sst(1.15f,.85f,sqrtf(gx*gx+gy*gy)+wob*.25f);c=mix3(c,GR,gg*(1-H)*(q.z>-1.2f));
  float hx=(q.x+5.4f)/1.7f,hy=(q.y-6.4f)/1.5f;float hg=sst(1.15f,.85f,sqrtf(hx*hx+hy*hy)+wob*.25f)*(q.z>0);c=mix3(c,GR,hg*(1-r->gw[TAIL]));
  if(r->gw[TAIL]>.01f){int n0=REST.n-(NT-1);float u=(r->best>=n0?r->best-n0+.5f:0)/(NT-1);v3 t=mix3(OR,CR,sst(.74f,.86f,u+wob*.05f));c=mix3(c,t,r->gw[TAIL]);}
  if(H>.01f){float z=fabsf(hl.z),bz=.55f+.60f*fmaxf(0,2.5f-hl.y)+wob*.18f; // white blaze widens down to the muzzle
    float m=sst(-.12f,.12f,z-bz)*sst(-1.0f,-.5f,hl.y+.25f*(hl.x<0?-hl.x:0)*.2f+wob*.25f);
    m=fmaxf(m,sst(.3f,-1.2f,hl.x)*sst(-1.8f,-1.0f,hl.y));m=fmaxf(m,r->gw[EARR]+r->gw[EARL]);
    v3 pc=hl.z>0?GR:OR;v3 hc=mix3(CR,pc,clampf(m,0,1));c=mix3(c,hc,H);}
  return c;}
// ---------- physics ----------
static Pose POSE[4000];static int NF;
static float easef(float x){x=clampf(x,0,1);return x*x*x*(x*(6*x-15)+10);}
static float hump(float t,float a,float b,float r){return easef((t-a)/r)*(1-easef((t-b)/r));}
static v3 footAt(int i,float t,float*paw,float*load){ // world position of the toes: planted paws never move
  int fore=i&1;float sg=i<2?1:-1;float c=t/CYCLE-PHASE[i];float n=floorf(c),ph=c-n;float base=fore?4.4f:-3.9f;
  float reach=STRIDE*DUTY*.5f+(fore?.2f:-.3f);float x0=(n+PHASE[i])*STRIDE+base+reach;float z=(fore?.95f:1.15f)*sg;
  if(ph<DUTY){float k=ph/DUTY;*load=easef(k/.30f)*easef((1-k)/.30f);*paw=(1-easef(k/.2f))*-.12f+easef((k-.55f)/.45f)*(fore?.85f:.75f);return V(x0,0,z);}
  float q=(ph-DUTY)/(1-DUTY),h=easef(q);*load=0;float a0=fore?.85f:.75f,pk=fore?1.40f:1.05f;
  *paw=mixf(a0+(pk-a0)*easef(q/.42f),-.12f,easef((q-.30f)/.70f));
  float up=(fore?1.35f:1.0f)*powf(sinf(PI*(q+.10f*sinf(PI*q)*(1-q))),2);return V(x0+STRIDE*h,up,z+sg*.35f*sinf(PI*q));}
typedef struct{v3 p,v;}Spr;
static void spring(Spr*s,v3 tgt,v3 tv,float w,float z,float dt){v3 a=add(mul(sub(tgt,s->p),w*w),mul(sub(tv,s->v),2*z*w));s->v=add(s->v,mul(a,dt));s->p=add(s->p,mul(s->v,dt));}
static void standPose(Pose*s){memset(s,0,sizeof*s);s->chest=V(3.4f,8.5f,0);s->pelvis=V(-3.6f,8.5f,0);s->head=V(7.6f,12.4f,0);
  for(int i=0;i<4;i++)s->toe[i]=V((i&1)?5.2f:-3.2f,0,(i<2?1:-1)*1.3f);for(int i=0;i<NT;i++)s->tail[i]=V(-6.0f-.35f*i,9.4f+1.0f*i,0);}
static void simulate(void){
  float T=CYCLE*CYCLES;NF=lroundf(T*FPS);int sub_=40;float dt=T/NF/sub_;
  float y[2]={8.4f,8.4f},vy[2]={0,0};Spr lat[2]={{V(0,0,0),V(0,0,0)},{V(0,0,0),V(0,0,0)}},hd={V(7.6f,12.4f,0),V(STRIDE/CYCLE,0,0)},rot={V(0,0,0),V(0,0,0)},er={V(0,0,0),V(0,0,0)};
  v3 tp[NT],tv[NT];Pose s;standPose(&s);for(int i=0;i<NT;i++){tp[i]=s.tail[i];tv[i]=V(STRIDE/CYCLE,0,0);}
  float vx=STRIDE/CYCLE,G=70;v3 hv0=hd.v;
  for(int f=-NF;f<NF;f++)for(int k=0;k<sub_;k++){float t=(f*sub_+k)*dt,tl=t+T;while(tl>=T)tl-=T;
    float X=t*vx,w=t/CYCLE*2*PI;float ld[4];
    for(int i=0;i<4;i++)s.toe[i]=footAt(i,t,&s.paw[i],&ld[i]);
    // weight: hips and shoulders are masses that fall and are caught by the legs on the ground
    float cx=X+3.4f+.12f*sinf(2*w+.4f),px=X-3.6f+.12f*sinf(2*w+1.2f);
    for(int b=0;b<2;b++){float a=-G,side=0,sum=0;for(int i=b?1:0;i<4;i+=2){float jx=(b?cx+.9f:px-.6f),jy=y[b]-(b?.9f:.5f);float dx=jx-s.toe[i].x,L=sqrtf(dx*dx+jy*jy),L0=b?8.35f:8.75f;
        a+=ld[i]*fmaxf(0,L0-L)*95*(jy/L);side+=ld[i]*(i<2?1:-1);sum+=ld[i];}
      a-=14.f*vy[b];vy[b]+=a*dt;y[b]+=vy[b]*dt;y[b]=clampf(y[b],7.2f,9.2f);
      spring(&lat[b],V(side/(sum+.3f)*.34f,side*(b?.05f:.075f),(s.toe[b?1:0].x-s.toe[b?3:2].x)*(b?.011f:.016f)),V(0,0,0),11,.8f,dt);}
    s.chest=V(cx,y[1],lat[1].p.x);s.pelvis=V(px,y[0],lat[0].p.x);s.croll=-lat[1].p.y;s.proll=-lat[0].p.y;s.cyaw=-lat[1].p.z;s.pyaw=-lat[0].p.z;
    float sl=(y[1]-y[0])/7;s.cpitch=sl*.8f+.03f;s.ppitch=sl*.8f-.03f;
    // head: carried by the neck through a spring, so it steadies itself and trails the body a little
    float look=hump(tl,1.3f,3.5f,.6f);
    Fr cf=euler(s.chest,s.cyaw,s.cpitch*.4f,0);v3 ht=toW(&cf,V(4.1f,3.85f,.25f*look));ht.y=.45f*ht.y+.55f*12.3f;
    spring(&hd,ht,V(vx,0,0),15,.75f,dt);s.head=hd.p;
    spring(&rot,V(.50f+.36f*look,-.05f+(hd.p.y-12.3f)*-.12f-.035f*sinf(2*w+.6f),.10f*look+lat[1].p.x*.06f),V(0,0,0),9,.85f,dt);
    s.hyaw=rot.p.x;s.hpitch=rot.p.y;s.hroll=rot.p.z;
    // ears lag behind the head
    v3 ha=mul(sub(hd.v,hv0),1/dt);hv0=hd.v;float tw=.28f*(expf(-powf((tl-.6f)/.06f,2))+expf(-powf((tl-.82f)/.06f,2)));
    spring(&er,V(ha.y*.0022f+ha.x*.0012f,ha.y*.0022f+ha.x*.0012f+tw,0),V(0,0,0),34,.32f,dt);s.ear[0]=er.p.y;s.ear[1]=er.p.x;
    // tail: a chain with weight, stiffness and air drag, held up by its base
    Fr pf=euler(s.pelvis,s.pyaw,s.ppitch,s.proll);v3 root=toW(&pf,V(-3.0f,1.35f,0));float seg=1.18f;
    tp[0]=root;tv[0]=V(vx,vy[0],lat[0].v.x);v3 dprev=nrm(rotW(&pf,V(-.8f,.6f,0)));
    for(int i=1;i<NT;i++){float u=i/(float)(NT-1);float th=mixf(.55f,1.55f,sst(0,.55f,u))+.16f*sst(.6f,1,u),sw=.15f*sinf(w*.5f-u*1.5f)*u;
      v3 want=nrm(rotW(&pf,V(-cosf(th),sinf(th),sw)));v3 d=nrm(add(mul(want,.55f),mul(dprev,.45f)));
      v3 tgt=add(tp[i-1],mul(d,seg));float ks=mixf(700,420,u);
      v3 a=add(mul(sub(tgt,tp[i]),ks),add(mul(sub(V(vx,0,0),tv[i]),mixf(44,34,u)),V(0,-G*.16f,0)));tv[i]=add(tv[i],mul(a,dt));tp[i]=add(tp[i],mul(tv[i],dt));
      v3 e=sub(tp[i],tp[i-1]);v3 np=add(tp[i-1],mul(nrm(e),seg));tv[i]=add(tv[i],mul(sub(np,tp[i]),.5f/dt*.02f));tp[i]=np;dprev=nrm(e);}
    memcpy(s.tail,tp,sizeof tp);s.belly=.10f+.05f*sinf(w*.9999f)-.02f*(vy[0]+vy[1])*.2f;
    float bl=0,bt[3]={1.25f,3.45f,4.4f};for(int i=0;i<3;i++){float d=tl-bt[i];if(d>0&&d<.24f)bl=fmaxf(bl,d<.08f?sst(0,.08f,d):1-sst(.12f,.24f,d));}s.blink=bl;
    if(f>=0&&k==0)POSE[f]=s;}}
// ---------- picture ----------
typedef struct{v3 o,r,u,f;float z;}Cam;
static v3 LDIR;
static float shadow(const Cat*c,v3 p,float k,int n){int*o1=LST,o2=LN;LST=FL;LN=FN;float t=.35f,r=1;for(int i=0;i<n;i++){float d=map(c,add(p,mul(LDIR,t)));r=fminf(r,.5f+.5f*k*d/t);if(r<0)break;t+=clampf(d,.3f,2.2f);if(t>22)break;}LST=o1;LN=o2;r=clampf(r,0,1);return r*r*(3-2*r);}
static v3 room(v3 o,v3 d,const Cat*c,float loop){
  if(d.y<-1e-4f){float t=-o.y/d.y;v3 p=add(o,mul(d,t));if(p.z>-30){ // wooden floor
      float row=floorf(p.z/4.6f),fz=p.z/4.6f-row,per=loop/6;float off=hsh((int)row,7,1)*per,u=(p.x+off)/per;float id=floorf(u),fx=(u-id)*per;int wrap=(((int)id)%6+6)%6;
      float tone=.88f+.2f*hsh((int)row,wrap,3);float gx=vn(V(((u-id)*per)*.5f+wrap*31,p.z*7,row));v3 col=mul(rgb(0x9a7050),tone*(.86f+.24f*gx));float blur=.03f+t*.0011f;
      float gap=fminf(fminf(fz,1-fz)*4.6f,fminf(fx,per-fx));col=mul(col,.62f+.38f*sst(0,blur+.07f,gap));
      col=mul(col,.72f+.28f*sst(-30,4,p.z));float s=1,a=1;float R=len(sub(p,V(c->bc[0].x,0,0)));
      if(R<20){s=shadow(c,add(p,V(0,.02f,0)),7,18);a=0;LST=FL;LN=FN;float w=1,ws=0;for(int i=1;i<=4;i++){float h=.35f*i*i*.6f;a+=w*clampf(map(c,add(p,V(0,h,0)))/h,0,1);ws+=w;w*=.7f;}a/=ws;LST=AL;LN=AN;}
      return mul(col,(.42f*a+.70f*s*(.55f+.45f*a)));}}
  float t=(-30-o.z)/d.z;v3 p=add(o,mul(d,t));float per=loop/3,x=p.x/per;x-=floorf(x); // soft, out-of-focus wall
  v3 c0=mix3(rgb(0x5f8a86),rgb(0xa9c6c0),sst(-4,46,p.y));float b=expf(-powf((x-.25f+.004f*(p.y-20))/.085f,2));c0=mix3(c0,rgb(0xdcebe5),b*.5f);
  float dx=(x-.68f)*per,dy=p.y-15;c0=mix3(c0,rgb(0x3f7364),.55f*sst(1.35f,.55f,sqrtf(dx*dx/20+dy*dy/60)));c0=mul(c0,mixf(.72f,1,sst(0,3.5f,p.y)));return c0;}
static v3 eyeCol(const Cat*c,int i,v3 n,v3 v,v3 toCam,float sh){const Fr*h=&c->head;float sg=i?-1:1;v3 ax=nrm(add(rotW(h,V(1,-.03f,.16f*sg)),mul(toCam,.45f)));
  v3 l=rotL(h,n);float lid=1-c->blink,topc=mixf(-.35f,.80f,lid),lowc=mixf(-.40f,-.84f,lid);float e=l.y+.10f*l.z*sg*-1;
  float cov=fmaxf(sst(topc-.03f,topc+.03f,e),sst(lowc+.03f,lowc-.03f,e));float s=sqrtf(fmaxf(0,1-powf(dot(n,ax),2)));if(dot(n,ax)<0)s=1;
  v3 iris=mix3(rgb(0x3d2410),rgb(0x8f5f2c),sst(.62f,.84f,s));float an=atan2f(dot(n,h->y),dot(n,h->z));iris=mul(iris,.8f+.45f*vn(V(an*9,s*2.5f,3)));iris=mul(iris,.6f+.8f*sst(.6f,-.7f,l.y));
  v3 col=mix3(rgb(0x0b0706),iris,sst(.66f,.72f,s));col=mix3(col,rgb(0x1c100a),sst(.83f,.92f,s));col=mul(col,.55f+.5f*sh);col=mul(col,1-.55f*sst(topc-.55f,topc,e));
  v3 H=nrm(add(LDIR,mul(v,-1)));float hl=sst(.962f,.972f,dot(n,nrm(add(H,mul(h->y,.02f)))));v3 H2=nrm(add(mul(ax,1),add(mul(h->y,-.42f),mul(h->z,.34f))));float h2=sst(.988f,.994f,dot(n,H2));
  col=add(col,V(hl*.95f,hl*.95f,hl*.92f));col=add(col,mul(V(1,.95f,.85f),h2*.35f));float fr=powf(1-fmaxf(0,-dot(n,v)),4);col=add(col,mul(rgb(0xa9c6c0),fr*.25f));
  v3 fur=mul(l.y>-.2f?(i?OR:GR):CR,.62f*(.5f+.6f*sh));fur=mul(fur,.8f+.35f*vn(mul(l,24)));float line=fmaxf(expf(-powf((e-topc)/.075f,2)),.8f*expf(-powf((e-lowc)/.06f,2)));
  col=mix3(col,fur,cov);return mix3(col,rgb(0x2a1a14),line*.7f);}
static float hitBall(v3 o,v3 d,v3 c,float r){v3 q=sub(o,c);float b=dot(q,d),k=dot(q,q)-r*r,h=b*b-k;return h<0?1e9f:-b-sqrtf(h);}
#define EYE 1.36f
static v3 shade(const Cat*c,v3 o,v3 d,float loop,float jit){
  v3 bg=V(0,0,0);v3 mid=c->bc[0];mid.y+=1.5f;mid.x+=1;float R=15,q=dot(sub(mid,o),d),m2=dot(sub(mid,o),sub(mid,o))-q*q;
  if(m2>R*R)return room(o,d,c,loop);
  float t=fmaxf(q-sqrtf(R*R-m2),.1f),tE=q+sqrtf(R*R-m2);float te=1e9;int ei=0;for(int i=0;i<2;i++){float h=hitBall(o,d,c->eye[i],EYE);if(h<te){te=h;ei=i;}}
  float A=0;v3 C=V(0,0,0);const float FM=.95f;int in=0;v3 n=V(0,1,0),cd=n,rd=n,rnn=n;float sh=1,ao=1;Rest rs;Jac J;float st=.07f,lastn=-1;
  for(int i=0;i<140&&t<tE;i++){
    if(t>te&&A<.98f){v3 p=add(o,mul(d,te)),en=nrm(sub(p,c->eye[ei]));float s=shadow(c,add(p,mul(en,.25f)),5,10);v3 e=eyeCol(c,ei,en,d,mul(d,-1),s);C=add(C,mul(e,1-A));A=1;break;}
    v3 p=add(o,mul(d,t));float s=map(c,p);
    if(s>FM+.02f){t+=fmaxf(s-FM,.03f);in=0;continue;}
    if(!in||t-lastn>.35f){n=grad(c,p,.12f);rs=restOf(c,&REST,p);lastn=t;
      const Prim*bp=&c->p[rs.best];
      // comb: back along the body, down the legs, outward from the nose, to the tail tip
      v3 cw=V(0,0,0);v3 hl=toL(&c->head,p);float H=rs.gw[HEAD]+rs.gw[EARR]+rs.gw[EARL];
      v3 hc=rotW(&c->head,H>0?nrm(add(sub(hl,V(3.9f,-.7f,0)),V(-.2f,0,0))):V(-1,0,0));if(rs.gw[EARR]+rs.gw[EARL]>.5f)hc=c->head.y;cw=add(cw,mul(hc,H));
      cw=add(cw,mul(V(-.9f,-.38f,0),rs.gw[CORE]));for(int g=LEG0;g<=LEG3;g++)cw=add(cw,mul(V(-.25f,-1,0),rs.gw[g]));if(rs.gw[TAIL]>0)cw=add(cw,mul(bp->g==TAIL?bp->f.y:V(-.8f,.6f,0),rs.gw[TAIL]));
      cw=sub(cw,mul(n,dot(cw,n)));cd=nrm(cw);J=restJac(c,&REST,p);rd=nrm(jm(&J,cd));rnn=nrm(jm(&J,n));
      if(!in){v3 sp=add(p,mul(n,.35f));sh=shadow(c,sp,3.2f,16);float a1=map(c,add(p,mul(n,.6f))),a2=map(c,add(p,mul(n,1.8f)));ao=clampf(.25f+.42f*(a1-s)/.6f+.36f*(a2-s)/1.8f,0,1);ao*=.62f+.38f*sst(0,4,p.y);t+=jit*st;}in=1;}
    v3 hl=toL(&c->head,p);float H=rs.gw[HEAD]+rs.gw[EARR]+rs.gw[EARL];float fl=rs.fur;
    if(H>.3f){float de=1e9;for(int k=0;k<2;k++)de=fminf(de,len(sub(p,c->eye[k])));fl*=sst(EYE-.02f,EYE+.75f,de);float nn=len(V((hl.x-4.25f)/.6f,(hl.y+.72f)/.42f,hl.z/.55f));fl*=sst(.9f,1.7f,nn);}
    fl=fmaxf(fl,.03f);float h=s/fl;
    if(h>=1){t+=fmaxf((s-fl)*.8f,.025f);continue;}
    Rest r2=rs;r2.q=add(rs.q,jm(&J,sub(p,J.p)));float hh=clampf(h,0,1);
    v3 rn=rnn;
    v3 rq=sub(r2.q,add(mul(rn,fl*hh),mul(rd,fl*1.55f*powf(hh,1.4f))));       // walk back down the hair to its root
    float strand=vn(mul(rq,11.5f)),clump=vn(mul(rq,2.6f));float lim=hh*(.80f+.35f*(1-clump));
    float den=s<=.02f?1:sst(lim-.10f,lim+.16f,strand*.85f+.12f)*(hh<.85f?1:(1-hh)/.15f);
    float al=s<=.02f?1:1-expf(-den*st*mixf(26,9,hh)*(.75f/fmaxf(fl,.2f))*1.1f);
    if(al>.003f){v3 k=coat(&r2,hl);
      if(H>.3f){float nn=len(V((hl.x-4.25f)/.62f,(hl.y+.70f)/.36f,hl.z/.50f));k=mix3(k,rgb(0xe09a90),sst(1.12f,.92f,nn));
        if(hl.x>3.2f){float yy=hl.y,az=fabsf(hl.z);float ln=sst(.075f,.03f,az)*(yy<-1.0f&&yy>-1.55f);float cv=yy+1.55f+.34f*sinf(clampf(az/.95f,0,1)*PI);ln=fmaxf(ln,sst(.075f,.02f,fabsf(cv))*(az<.95f));k=mix3(k,rgb(0x5a3a30),ln*.85f);
          float nl=fmaxf(sst(.16f,.08f,len(V(0,yy+.78f,az-.24f))),0)*(hl.x>4.2f);k=mix3(k,rgb(0x6d342e),nl);}
        for(int e=0;e<2;e++)if(rs.gw[EARR+e]>.35f){int ix=-1;for(int z=0;z<c->n;z++)if(c->p[z].type==2&&c->p[z].g==EARR+e)ix=z;v3 el=toL(&c->p[ix].f,p);float ins=sst(1.25f,.75f,fabsf(el.z)/(1.95f*powf(1-powf(clampf(el.y/3.0f,0,.97f),2),.72f)))*sst(0,.5f,dot(n,c->p[ix].f.x))*sst(2.55f,1.8f,el.y);k=mix3(k,PK,ins*.85f);}}
      float dif=dot(n,LDIR),wr=clampf(.38f+.62f*dif,0,1);wr*=wr;float sky=.5f+.5f*n.y;float vr=.82f+.36f*vn(mul(rq,8));
      float dep=mixf(.50f,1.06f,hh);dep=mixf(1,dep,clampf(fl*2.2f,0,1));float rim=powf(1-fabsf(dot(n,d)),3);
      v3 L_=add(mul(V(1.0f,.95f,.86f),1.62f*wr*mixf(.30f,1,sh)),add(mul(V(.62f,.68f,.68f),.80f*sky*ao),add(mul(V(.78f,.60f,.46f),.55f*(1-sky)*ao),mul(V(.8f,.95f,1),.30f*rim*ao))));
      v3 cc=mul(k,vr*dep);cc=V(cc.x*L_.x,cc.y*L_.y,cc.z*L_.z);C=add(C,mul(cc,al*(1-A)));A+=al*(1-A);}
    if(A>.985f)break;t+=st*(fl<.3f?.5f:1);}
  if(A<.985f){bg=room(o,d,c,loop);C=add(C,mul(bg,1-A));}
  return C;}
static void whisk(float*im,int W,int H,const Cat*c,const Cam*k){for(int sg=-1;sg<=1;sg+=2)for(int i=0;i<4;i++){v3 a=V(3.9f,-1.25f-.17f*i,1.25f*sg),b=V(4.2f-.5f*i*.3f,-.75f-.75f*i,(6.4f-.25f*i)*sg);v3 m=V(4.4f,-.55f-.45f*i,3.9f*sg);
    for(int s=0;s<700;s++){float t=s/700.f;v3 l=add(add(mul(a,(1-t)*(1-t)),mul(m,2*t*(1-t))),mul(b,t*t));v3 p=toW(&c->head,l),r=sub(p,k->o);float z=dot(r,k->f);float x=W*.5f+dot(r,k->r)/z*k->z*H,y=H*.5f-(dot(r,k->u)/z+.055f)*k->z*H;
      v3 dir=nrm(r);float tt=len(r);int hid=0;if(s%20==0||1){float q=tt-3;if(s%25==0){for(int j=0;j<14;j++){if(map(c,add(k->o,mul(dir,q)))<.0f){hid=1;break;}q+=.2f;}}static __thread int last;if(s%25==0)last=hid;hid=last;}
      if(hid)continue;int X=floorf(x),Y=floorf(y);float fx=x-X,fy=y-Y,op=.55f*(1-t*.85f)*(H/1920.f)*1.0f;
      for(int q=0;q<4;q++){int xx=X+(q&1),yy=Y+(q>>1);if(xx<0||yy<0||xx>=W||yy>=H)continue;float w=((q&1)?fx:1-fx)*((q>>1)?fy:1-fy)*op;float*pp=im+(yy*W+xx)*3;for(int e=0;e<3;e++)pp[e]+=(1.0f-pp[e])*w;}}}}
int main(int n,char**a){
#ifdef _WIN32
  _setmode(_fileno(stdout),_O_BINARY);
#endif
  int W=n>1?atoi(a[1]):540,H=n>2?atoi(a[2]):960,f0=n>3?atoi(a[3]):0,f1=n>4?atoi(a[4]):1,st=n>5?atoi(a[5]):1;int S=n>6?atoi(a[6]):1;
  CR=rgb(COAT_BASE);OR=rgb(COAT_LEFT);GR=rgb(COAT_RIGHT);PK=rgb(0xe3a99c);simulate();if(f1<=0)f1=NF;
  Pose sp;standPose(&sp);build(&REST,&sp);float loop=STRIDE*CYCLES;float*im=malloc(sizeof(float)*W*H*3);unsigned char*o=malloc(W*H*3);
  fprintf(stderr,"frames in loop %d\n",NF);
  if(n>7){float slip=0,gap=0,lo=9,hi=0,th=0,tb=0,ph=0,pb=0,jump=0,step=0;for(int f=0;f<NF;f++){Pose*A=&POSE[f],*B=&POSE[(f+1)%NF];v3 w=V(f+1==NF?loop:0,0,0);
      for(int i=0;i<4;i++){float l0,l1,p;float dt=CYCLE*CYCLES/NF;footAt(i,f*dt,&p,&l0);footAt(i,(f+1)*dt,&p,&l1);if(l0>0&&l1>0)slip=fmaxf(slip,len(sub(add(B->toe[i],w),A->toe[i])));}
      float d=len(sub(add(B->head,w),A->head));if(f+1==NF)jump=d;else step=fmaxf(step,d);lo=fminf(lo,A->chest.y);hi=fmaxf(hi,A->chest.y);
      v3 nk=sub(A->head,A->chest);gap=fmaxf(gap,fabsf(len(nk)-5.6f));if(f){th+=powf((A->head.y-POSE[f-1].head.y)-ph,2);tb+=powf((A->chest.y-POSE[f-1].chest.y)-pb,2);}ph=f?A->head.y-POSE[f-1].head.y:0;pb=f?A->chest.y-POSE[f-1].chest.y:0;}
    static Cat a,b,c;const char*nm[NG]={"body","leg RH","leg RF","leg LH","leg LF","head","tail","ear R","ear L"};float worst[NG]={0},sum[NG]={0};int cnt[NG]={0};
    for(int f=0;f<NF;f++){int g=(f+1)%NF,h=(f+2)%NF;build(&a,&POSE[f]);build(&b,&POSE[g]);build(&c,&POSE[h]);
      for(int i=0;i<a.n;i++){v3 A=a.p[i].type?toW(&a.p[i].f,V(1,1,1)):a.p[i].b,B=b.p[i].type?toW(&b.p[i].f,V(1,1,1)):b.p[i].b,C=c.p[i].type?toW(&c.p[i].f,V(1,1,1)):c.p[i].b;if(g<f)B.x+=loop;if(h<f)C.x+=loop;
        float q=len(add(sub(C,mul(B,2)),A))*FPS*FPS;int G=a.p[i].g;worst[G]=fmaxf(worst[G],q);sum[G]+=q;cnt[G]++;}}
    fprintf(stderr,"jolt (average / worst):");for(int g=0;g<NG;g++)fprintf(stderr," %s %.0f/%.0f",nm[g],sum[g]/cnt[g],worst[g]);fprintf(stderr,"\n");
    fprintf(stderr,"planted paw slip %.4f | chest height %.2f to %.2f | neck length varies %.2f | head shake / chest shake %.2f | loop seam step %.2f, usual step up to %.2f\n",slip,lo,hi,gap,sqrtf(th/tb),jump,step);return 0;}
  for(int f=f0;f<f1;f+=st){static Cat c;build(&c,&POSE[f%NF]);float X=(f%NF)*CYCLE*CYCLES/NF*STRIDE/CYCLE;
    Cam k;float az=.86f;v3 tg=V(X+1.9f,9.6f,0);k.o=add(tg,V(sinf(az)*46*.62f+2,7.5f,cosf(az)*62));k.f=nrm(sub(tg,k.o));k.r=nrm(cross(k.f,V(0,1,0)));k.u=cross(k.r,k.f);k.z=1.02f;
    LDIR=nrm(add(mul(k.r,-.55f),add(V(0,1.0f,0),mul(k.f,-.62f))));
    #define TILE 24
    int TX=(W+TILE-1)/TILE,TY=(H+TILE-1)/TILE;
    #pragma omp parallel for schedule(dynamic,2)
    for(int T=0;T<TX*TY;T++){int x0=T%TX*TILE,y0=T/TX*TILE;FN=c.n;for(int i=0;i<c.n;i++)FL[i]=i;
     #define RAY(X_,Y_) nrm(add(k.f,add(mul(k.r,((X_)-W*.5f)/H/k.z),mul(k.u,(H*.5f-(Y_))/H/k.z-.055f))))
     v3 ax=RAY(x0+TILE*.5f,y0+TILE*.5f),co=RAY(x0-1.f,y0-1.f);float spread=len(sub(ax,co))*1.05f;AN=0;
     for(int i=0;i<c.n;i++){Prim*p=&c.p[i];v3 m=p->type?p->f.o:mul(add(p->a,p->b),.5f);float R=p->type?p->ra:len(sub(p->a,p->b))*.5f+fmaxf(p->ra,p->rb);v3 e=sub(m,k.o);float z=dot(e,ax),off=len(sub(e,mul(ax,z)));if(off<R+2.7f+z*spread)AL[AN++]=i;}
     int body=AN>0;if(!AN)AL[AN++]=0;LST=AL;LN=AN;
     for(int y=y0;y<y0+TILE&&y<H;y++)for(int x=x0;x<x0+TILE&&x<W;x++){v3 s=V(0,0,0);v3 d0=nrm(add(k.f,add(mul(k.r,(x+.5f-W*.5f)/H/k.z),mul(k.u,(H*.5f-y-.5f)/H/k.z-.055f))));int N=body?S:1;for(int e=0;e<2;e++)if(hitBall(k.o,d0,c.eye[e],EYE+.12f)<1e8f)N=4;
      for(int j=0;j<N;j++){static const float SX[4]={.375f,.875f,.125f,.625f},SY[4]={.125f,.375f,.625f,.875f};float ox=N==1?.5f:N==2?.25f+.5f*j:SX[j],oy=N==1?.5f:N==2?.75f-.5f*j:SY[j];
        float px=(x+ox-W*.5f)/H/k.z,py=(H*.5f-y-oy)/H/k.z-.055f;v3 d=nrm(add(k.f,add(mul(k.r,px),mul(k.u,py))));s=add(s,shade(&c,k.o,d,loop,hsh(x*2+j,y,5)));}
      s=mul(s,1.f/N);float*p=im+(y*W+x)*3;p[0]=s.x;p[1]=s.y;p[2]=s.z;}}
    LST=FL;LN=FN=c.n;for(int i=0;i<c.n;i++)FL[i]=i;
    {Cam kk=k;(void)kk;} // whiskers use the same shifted view
    for(int i=0;i<W*H*3;i++){float v=im[i];v=v/(1+.18f*v);im[i]=powf(clampf(v*1.08f,0,1),1/2.2f);}
    {Cam kk=k;kk.f=k.f;float sh=.055f*H*k.z;float*sv=im;(void)sv;/* view is shifted down by sh pixels */whisk(im-0,W,H,&c,&kk);(void)sh;}
    for(int i=0;i<W*H*3;i++)o[i]=(unsigned char)(clampf(im[i],0,1)*255+.5f);fwrite(o,1,W*H*3,stdout);}
  return 0;}
