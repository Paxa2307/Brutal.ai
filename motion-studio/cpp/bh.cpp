// Чёрная дыра Шварцшильда: интегрирование световых геодезических, объёмный аккреционный диск. rs=1
#include <immintrin.h>
#include <cmath>
#include <vector>
#include <cstdio>
#include <cstdlib>
#include <algorithm>
#include <omp.h>
using namespace std;
typedef __m512 V; typedef __m512i I; typedef __mmask16 M;
#define S1(x) _mm512_set1_ps(x)
static inline V operator_add(V a,V b){return a+b;}
static inline V vsqrt(V a){return _mm512_sqrt_ps(a);} static inline V vfloor(V a){return _mm512_floor_ps(a);}
static inline V vmin(V a,V b){return _mm512_min_ps(a,b);} static inline V vmax(V a,V b){return _mm512_max_ps(a,b);}
static inline V vabs_(V a){return _mm512_abs_ps(a);}
static inline V vexp(V x){ x=vmax(x,S1(-60.f)); V t=x*S1(1.44269504f); V f=vfloor(t); V r=t-f; V p=S1(1.f)+r*(S1(.6931472f)+r*(S1(.2402265f)+r*(S1(.0555041f)+r*S1(.0096181f)))); return _mm512_scalef_ps(p,f);}
static inline V vlog2(V x){ V e=_mm512_getexp_ps(x), m=_mm512_getmant_ps(x,_MM_MANT_NORM_1_2,_MM_MANT_SIGN_zero); V p=S1(-2.153620718f)+m*(S1(3.047884161f)+m*(S1(-1.051875031f)+m*S1(.158248767f))); return e+p;}
static inline V vpow(V a,V b){return vexp(vlog2(a)*b*S1(.69314718f));}
static inline V hashv(I x,I y,I z){ I h=_mm512_add_epi32(_mm512_add_epi32(_mm512_mullo_epi32(x,_mm512_set1_epi32(374761393)),_mm512_mullo_epi32(y,_mm512_set1_epi32(668265263))),_mm512_mullo_epi32(z,_mm512_set1_epi32(1274126177)));
 h=_mm512_mullo_epi32(_mm512_xor_si512(h,_mm512_srli_epi32(h,13)),_mm512_set1_epi32(1103515245)); h=_mm512_xor_si512(h,_mm512_srli_epi32(h,16)); return _mm512_cvtepi32_ps(_mm512_and_si512(h,_mm512_set1_epi32(0xffff)))*S1(1.f/65535.f);}
static V noise3(V x,V y,V z){ V fx=vfloor(x),fy=vfloor(y),fz=vfloor(z); I ix=_mm512_cvtps_epi32(fx),iy=_mm512_cvtps_epi32(fy),iz=_mm512_cvtps_epi32(fz),o=_mm512_set1_epi32(1);
 V u=x-fx,v=y-fy,w=z-fz; V k3=S1(3.f),k2=S1(2.f); u=u*u*(k3-k2*u);v=v*v*(k3-k2*v);w=w*w*(k3-k2*w); I jx=_mm512_add_epi32(ix,o),jy=_mm512_add_epi32(iy,o),jz=_mm512_add_epi32(iz,o);
 #define L(a,b,t) ((a)+((b)-(a))*(t))
 V a=L(L(hashv(ix,iy,iz),hashv(jx,iy,iz),u),L(hashv(ix,jy,iz),hashv(jx,jy,iz),u),v), b=L(L(hashv(ix,iy,jz),hashv(jx,iy,jz),u),L(hashv(ix,jy,jz),hashv(jx,jy,jz),u),v); return L(a,b,w);}
static float h1(int x,int y,int z){unsigned h=x*374761393u+y*668265263u+z*1274126177u;h=(h^(h>>13))*1103515245u;h^=h>>16;return (h&0xffff)/65535.f;}
static float ns(float x,float y,float z){float a=floorf(x),b=floorf(y),c=floorf(z);int i=a,j=b,k=c;float u=x-a,v=y-b,w=z-c;u=u*u*(3-2*u);v=v*v*(3-2*v);w=w*w*(3-2*w);auto l=[](float a,float b,float t){return a+(b-a)*t;};
 return l(l(l(h1(i,j,k),h1(i+1,j,k),u),l(h1(i,j+1,k),h1(i+1,j+1,k),u),v),l(l(h1(i,j,k+1),h1(i+1,j,k+1),u),l(h1(i,j+1,k+1),h1(i+1,j+1,k+1),u),v),w);}
struct F3{float x,y,z;}; F3 operator-(F3 a,F3 b){return{a.x-b.x,a.y-b.y,a.z-b.z};} F3 cr(F3 a,F3 b){return{a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};} F3 nm(F3 a){float l=sqrtf(a.x*a.x+a.y*a.y+a.z*a.z);return{a.x/l,a.y/l,a.z/l};}
static void sky(float dx,float dy,float dz,float*o){ // звёзды + туманность
 float l=1/sqrtf(dx*dx+dy*dy+dz*dz);dx*=l;dy*=l;dz*=l; float r=0,g=0,b=0;
 for(int k=0;k<3;k++){float s=k==0?38:k==1?85:170;float x=dx*s,y=dy*s,z=dz*s;int i=floorf(x),j=floorf(y),q=floorf(z);float h=h1(i+k*91,j,q);if(h>(k==2?.965f:.972f)){float cx=i+.25f+.5f*h1(i,j+7,q+k),cy=j+.25f+.5f*h1(i+3,j,q+5),cz=q+.25f+.5f*h1(i,j+1,q+9);float d=((x-cx)*(x-cx)+(y-cy)*(y-cy)+(z-cz)*(z-cz))/(s*s);float rad=k==0?1.5e-3f:k==1?1.05e-3f:.8e-3f;float I=expf(-d/(rad*rad))*(k==0?6.f:k==1?2.2f:.8f)*(.3f+h1(q,i,j)*1.4f);float t=h1(j,q,i);r+=I*(t<.3?1.f:.75f);g+=I*(t<.3?.78f:.86f);b+=I*(t<.3?.55f:1.15f);}}
 float band=dx*.45f+dy*.75f-dz*.35f;float n=0,a=.5f,f=2.6f;for(int k=0;k<5;k++){n+=a*ns(dx*f+9,dy*f+3,dz*f+5);f*=2.1f;a*=.5f;}
 float m=expf(-band*band*9)*powf(max(0.f,n-.18f)*1.5f,2.2f);float n2=ns(dx*2+40,dy*2,dz*2);r+=m*(.34f+.2f*n2);g+=m*.20f;b+=m*(.42f-.18f*n2);
 o[0]+=r;o[1]+=g;o[2]+=b;}
int W=1080,H=1920;
struct Cam{F3 p,t;float roll,fov,exp;};
static float sm(float x){x=min(1.f,max(0.f,x));return x*x*(3-2*x);} static float mix(float a,float b,float t){return a+(b-a)*t;}
static Cam cam(float t){Cam c;c.exp=1;auto pol=[](float r,float th,float inc){return F3{r*cosf(inc)*cosf(th),r*sinf(inc),r*cosf(inc)*sinf(th)};};
 if(t<4.0f){float u=t/4;c.p=pol(mix(31,22,sm(u*.9f+.05f)),mix(.2f,.62f,u),mix(.05f,.13f,u));c.t={0,0,0};c.roll=mix(.34f,.20f,u);c.fov=50;}
 else if(t<8.f){float u=(t-4)/4;c.p=pol(mix(11.5f,8.2f,u),mix(2.6f,3.9f,u),mix(.075f,.16f,sm(u)));c.t={0,mix(.9f,.35f,u),0};c.roll=mix(-.28f,-.1f,u);c.fov=mix(72,66,u);}
 else if(t<11.5f){float u=(t-8)/3.5f;c.p=pol(mix(17,12.5f,sm(u)),mix(5.f,5.9f,u),mix(1.15f,.55f,sm(u)));c.t={0,0,0};c.roll=mix(.5f,-.15f,u);c.fov=58;}
 else{float u=(t-11.5f)/4.5f;float k=u*u*(1.6f-.6f*u);c.p=pol(mix(9.5f,1.12f,powf(k,.62f)),mix(.4f,2.0f,u),mix(.40f,.30f,u));c.t={0,0,0};c.roll=mix(-.3f,.9f,u);c.fov=mix(64,92,sm(u));}
 return c;}
int main(int ac,char**av){ int f0=atoi(av[1]),f1=atoi(av[2]),st=atoi(av[3]);float sc=ac>4?atof(av[4]):1;const char*dir=ac>5?av[5]:"frames/bh_raw";W=int(1080*sc)/16*16;if(sc==1)W=1088;H=1920*sc;float fps=ac>6?atof(av[6]):30;
 vector<float> im(W*H*3);
 for(int fr=f0;fr<f1;fr+=st){float t=fr/fps;Cam c=cam(t);F3 f=nm(c.t-c.p),up={sinf(c.roll),cosf(c.roll),0};
  F3 ri=nm(cr(f,{0,1,0})),u0=cr(ri,f);float cs=cosf(c.roll),sn=sinf(c.roll);F3 R={ri.x*cs+u0.x*sn,ri.y*cs+u0.y*sn,ri.z*cs+u0.z*sn},U={u0.x*cs-ri.x*sn,u0.y*cs-ri.y*sn,u0.z*cs-ri.z*sn};float th=tanf(c.fov*M_PI/360);
  #pragma omp parallel for schedule(dynamic,8)
  for(int y=0;y<H;y++)for(int x0=0;x0<W;x0+=16){
   alignas(64) float a[16];for(int i=0;i<16;i++)a[i]=(2*(x0+i+.5f)/W-1)*th*1080/1920.f;V px=_mm512_load_ps(a);float py=(1-2*(y+.5f)/H)*th;
   V dx=S1(f.x+U.x*py)+px*S1(R.x),dy=S1(f.y+U.y*py)+px*S1(R.y),dz=S1(f.z+U.z*py)+px*S1(R.z);V l=S1(1)/vsqrt(dx*dx+dy*dy+dz*dz);dx*=l;dy*=l;dz*=l;
   V x=S1(c.p.x),Y=S1(c.p.y),z=S1(c.p.z);
   V hx=Y*dz-z*dy,hy=z*dx-x*dz,hz=x*dy-Y*dx,h2=hx*hx+hy*hy+hz*hz;
   V cr_=S1(0),cg=S1(0),cb=S1(0),tr=S1(1);M act=0xffff,cap=0;
   // дизеринг старта
   for(int i=0;i<16;i++)a[i]=h1(x0+i,y,fr);V jit=_mm512_load_ps(a);bool first=true;
   for(int s=0;s<420&&act;s++){
    V r2=x*x+Y*Y+z*z,r=vsqrt(r2);M in=_mm512_cmp_ps_mask(r,S1(1.0f),_CMP_LT_OQ)&act;cap|=in;act&=~in;
    M esc=_mm512_cmp_ps_mask(r,S1(36.f),_CMP_GT_OQ)&_mm512_cmp_ps_mask(x*dx+Y*dy+z*dz,S1(0),_CMP_GT_OQ)&act;act&=~esc;act&=_mm512_cmp_ps_mask(tr,S1(.01f),_CMP_GT_OQ);if(!act)break;
    V ay=vabs_(Y);V rc=vsqrt(x*x+z*z);V dt=vmin(S1(.075f)*r,S1(.13f)*(r-S1(.82f))+S1(.02f));
    V hh=S1(.03f)+S1(.016f)*rc; // толщина диска
    V nd=vmax(ay-hh*S1(1.8f),S1(0))/(vabs_(dy)+S1(.02f))*S1(.8f)+S1(.055f)+S1(.012f)*rc;M nr=_mm512_cmp_ps_mask(rc,S1(15.5f),_CMP_LT_OQ);dt=_mm512_mask_min_ps(dt,nr,dt,nd);
    if(first){dt=dt*jit;first=false;}
    M dm=act&nr&_mm512_cmp_ps_mask(ay,hh*S1(2.2f),_CMP_LT_OQ)&_mm512_cmp_ps_mask(rc,S1(2.4f),_CMP_GT_OQ);
    if(dm){ // излучение диска
     V ir=S1(1)/rc;V cx=x*ir,cz=z*ir;V om=S1(3.4f)*ir*vsqrt(ir);V ang=om*S1(t+6.f)+S1(0);alignas(64) float A[16],C[16],Sn[16];_mm512_store_ps(A,ang);for(int i=0;i<16;i++){C[i]=cosf(A[i]);Sn[i]=sinf(A[i]);}V ca=_mm512_load_ps(C),sa=_mm512_load_ps(Sn);
     V qx=cx*ca+cz*sa,qz=cz*ca-cx*sa;V lr=rc;
     V n=noise3(qx*S1(2.2f)+S1(20),lr*S1(1.7f)+S1(9),qz*S1(2.2f)+S1(20)+Y*S1(2))*S1(.5f)+noise3(qx*S1(5)+S1(30),lr*S1(5.2f),qz*S1(5)+S1(40)+Y*S1(5))*S1(.3f)+noise3(qx*S1(9)+S1(50),lr*S1(14.f),qz*S1(9)+S1(60)+Y*S1(9))*S1(.2f);
     n=vmax(n-S1(.27f),S1(0))*S1(2.1f);n=n*n*S1(1.5f);
     V q=Y/hh;V den=vexp(-q*q*S1(1.4f))*n;V e1=vmin(vmax((rc-S1(2.6f))*S1(1.3f),S1(0)),S1(1)),e2=vmin(vmax((S1(14.5f)-rc)*S1(.16f),S1(0)),S1(1));den*=e1*e1*e2*e2;
     V be=vsqrt(S1(.5f)/vmax(rc-S1(1.f),S1(.6f)));be=vmin(be,S1(.7f));V dl=S1(1)/vsqrt(dx*dx+dy*dy+dz*dz);V mu=(z*dx-x*dz)*ir*dl; // cos между движением газа и лучом
     V g=vsqrt(S1(1)-be*be)/(S1(1)+be*mu*S1(.8f));g*=vsqrt(vmax(S1(1)-S1(1)/rc,S1(.05f)));
     V T=vpow(S1(3.f)*ir,S1(.62f))*g*S1(1.42f);V I=vpow(T,S1(3.2f))*S1(1.9f);
     V R_=I,G_=I*vmin(vpow(T,S1(.98f))*S1(.53f),S1(1.0f)),B_=I*vmin(vpow(T,S1(2.1f))*S1(.27f),S1(1.15f));
     V al=S1(1)-vexp(-den*dt*S1(3.4f)/(S1(.3f)+S1(.06f)*rc));V k=_mm512_maskz_mov_ps(dm,tr*al);cr_+=k*R_;cg+=k*G_;cb+=k*B_;tr=_mm512_mask_mov_ps(tr,dm,tr*(S1(1)-al*S1(.9f)));}
    // лёгкое свечение гало
    V gl=_mm512_maskz_mov_ps(act,vexp(-r*S1(.55f))*dt*S1(.005f)*tr);cr_+=gl;cg+=gl*S1(.5f);cb+=gl*S1(.2f);
    // шаг (leapfrog)
    V i2=S1(1)/r2,ac5=S1(-1.5f)*h2*i2*i2/r;V hd=dt*S1(.5f);V vx=dx+ac5*x*hd,vy=dy+ac5*Y*hd,vz=dz+ac5*z*hd;V nx=x+vx*dt,ny=Y+vy*dt,nz=z+vz*dt;V q2=nx*nx+ny*ny+nz*nz,j2=S1(1)/q2,ad=S1(-1.5f)*h2*j2*j2/vsqrt(q2);
    dx=_mm512_mask_mov_ps(dx,act,vx+ad*nx*hd);dy=_mm512_mask_mov_ps(dy,act,vy+ad*ny*hd);dz=_mm512_mask_mov_ps(dz,act,vz+ad*nz*hd);x=_mm512_mask_mov_ps(x,act,nx);Y=_mm512_mask_mov_ps(Y,act,ny);z=_mm512_mask_mov_ps(z,act,nz);
   }
   alignas(64) float r_[16],g_[16],b_[16],T_[16],X[16],Yy[16],Z[16];_mm512_store_ps(r_,cr_);_mm512_store_ps(g_,cg);_mm512_store_ps(b_,cb);_mm512_store_ps(T_,tr);_mm512_store_ps(X,dx);_mm512_store_ps(Yy,dy);_mm512_store_ps(Z,dz);
   for(int i=0;i<16;i++){float*o=&im[(y*W+x0+i)*3];o[0]=r_[i];o[1]=g_[i];o[2]=b_[i];if(!((cap>>i)&1)&&!((act>>i)&1)&&T_[i]>.02f){float s[3]={0,0,0};sky(X[i],Yy[i],Z[i],s);for(int k=0;k<3;k++)o[k]+=s[k]*T_[i];}}
  }
  // блум: пирамида
  int bw=W/4,bh=H/4;vector<float> b(bw*bh*3),acc(bw*bh*3,0.f);
  #pragma omp parallel for
  for(int y=0;y<bh;y++)for(int x=0;x<bw;x++)for(int k=0;k<3;k++){float s=0;for(int j=0;j<4;j++)for(int i=0;i<4;i++)s+=min(im[((y*4+j)*W+x*4+i)*3+k],14.f);s/=16;b[(y*bw+x)*3+k]=max(0.f,s-.35f);}
  float sg[4]={2.5f*sc,8*sc,24*sc,60*sc},wt[4]={.22f,.12f,.07f,.045f};
  for(int l=0;l<4;l++){vector<float> tmp=b,o2=b;float sig=max(sg[l],.6f);int rd=ceilf(sig*2.6f);vector<float>k(rd+1);float ks=0;for(int i=0;i<=rd;i++){k[i]=expf(-i*i/(2*sig*sig));ks+=i?2*k[i]:k[i];}for(auto&q:k)q/=ks;
   #pragma omp parallel for
   for(int y=0;y<bh;y++)for(int x=0;x<bw;x++)for(int c=0;c<3;c++){float s=0;for(int i=-rd;i<=rd;i++){int xx=min(bw-1,max(0,x+i));s+=b[(y*bw+xx)*3+c]*k[abs(i)];}tmp[(y*bw+x)*3+c]=s;}
   #pragma omp parallel for
   for(int y=0;y<bh;y++){float*o=&o2[y*bw*3];for(int x=0;x<bw*3;x++)o[x]=0;for(int i=-rd;i<=rd;i++){int yy=min(bh-1,max(0,y+i));float w=k[abs(i)];const float*q=&tmp[yy*bw*3];for(int x=0;x<bw*3;x++)o[x]+=q[x]*w;}}
   for(size_t i=0;i<acc.size();i++)acc[i]+=o2[i]*wt[l];}
  char fn[256];sprintf(fn,"%s/%05d.bmp",dir,fr);int row=(W*3+3)/4*4;vector<unsigned char> out(54+row*H,0);
  unsigned char*h=out.data();h[0]='B';h[1]='M';*(int*)(h+2)=out.size();*(int*)(h+10)=54;*(int*)(h+14)=40;*(int*)(h+18)=W;*(int*)(h+22)=H;*(short*)(h+26)=1;*(short*)(h+28)=24;
  #pragma omp parallel for
  for(int y=0;y<H;y++)for(int x=0;x<W;x++){float gx=min(max((x+.5f)/4-.5f,0.f),bw-1.001f),gy=min(max((y+.5f)/4-.5f,0.f),bh-1.001f);int ix=gx,iy=gy;float u=gx-ix,v=gy-iy;float nx=(x/(float)W-.5f)*1.1f,ny=y/(float)H-.5f;float vg=1-.75f*min(1.f,(nx*nx+ny*ny)*1.5f);float gn=(h1(x,y,fr*7+1)+h1(x,y,fr*7+2)-1)*.022f;
   for(int k=0;k<3;k++){float bl=(acc[(iy*bw+ix)*3+k]*(1-u)+acc[(iy*bw+ix+1)*3+k]*u)*(1-v)+(acc[((iy+1)*bw+ix)*3+k]*(1-u)+acc[((iy+1)*bw+ix+1)*3+k]*u)*v;float q=(im[(y*W+x)*3+k]+bl)*.85f*vg*c.exp;q=q*(2.51f*q+.03f)/(q*(2.43f*q+.59f)+.14f);q=powf(min(1.f,max(0.f,q)),1/2.2f)+gn;out[54+(H-1-y)*row+x*3+2-k]=min(255.f,max(0.f,q*255+.5f));}}
  FILE*fp=fopen(fn,"wb");fwrite(out.data(),1,out.size(),fp);fclose(fp);
 }}
