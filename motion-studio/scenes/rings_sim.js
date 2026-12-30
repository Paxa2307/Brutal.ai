import {rng} from '../lib.js';
export const NR=11,FPS=60; export const RAD=i=>112+i*37;
export function sim(seed,maxT=24){const R=rng(seed);const rings=[...Array(NR)].map((_,i)=>({r:RAD(i),a0:R()*6.283,w:(i%2?-1:1)*(.9+R()*.8)*(1.25-i*.045),gap:.62-.022*i,broke:null}));
 let x=0,y=0,v=640,an=R()*6.28,vx=Math.cos(an)*v,vy=Math.sin(an)*v,k=0,ev=[],fr=[];const N=20,dt=1/(FPS*N),rb=15;let t=0,cool=0;
 for(let f=0;f<maxT*FPS;f++){fr.push([x,y,k]);for(let s=0;s<N;s++){t+=dt;vy+=760*dt;x+=vx*dt;y+=vy*dt;cool-=dt;if(k<NR){const d=Math.hypot(x,y),g=rings[k];if(d+rb>g.r-4){const a=Math.atan2(y,x);let da=(a-(g.a0+g.w*t))%6.28319;if(da>Math.PI)da-=6.28319;if(da<-Math.PI)da+=6.28319;
   if(Math.abs(da)<g.gap-rb/g.r*.6){g.broke=t;ev.push({t,type:'break',k,x,y,a});k++}
   else{const nx=x/d,ny=y/d,vn=vx*nx+vy*ny;if(vn>0){vx-=2*vn*nx;vy-=2*vn*ny;const sp=Math.hypot(vx,vy),tg=640+k*34;const q=(R()-.5)*.35;const c=Math.cos(q),s2=Math.sin(q);const ux=vx/sp*tg,uy=vy/sp*tg;vx=ux*c-uy*s2;vy=ux*s2+uy*c;x=nx*(g.r-4-rb-.5);y=ny*(g.r-4-rb-.5);if(cool<=0){ev.push({t,type:'hit',k,x:nx*g.r,y:ny*g.r,a});cool=.05}}}}}}}
 return{rings,ev,fr,end:k>=NR?rings[NR-1].broke:null}}
