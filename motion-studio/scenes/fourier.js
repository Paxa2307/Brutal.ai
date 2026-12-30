import {e,ease,prog,clamp,lerp,mkCanvas,TAU,kf} from '/lib.js';
export const dur=16.5,fps=60,fonts=['old-standard-tt','rubik'];
// кот одним росчерком (кубические Безье через Catmull-Rom)
const P=[[-20,330],[-150,345],[-250,335],[-262,290],[-215,262],[-190,200],[-205,90],[-190,-30],[-160,-110],[-205,-190],[-215,-290],[-222,-395],[-205,-405],[-120,-338],[-60,-352],[0,-352],[50,-335],[135,-405],[152,-395],[148,-290],[142,-195],[95,-110],[110,-40],[165,60],[190,170],[196,255],[250,250],[330,215],[355,130],[320,40],[325,-60],[390,-110],[440,-70],[420,-20],[385,-35],[375,30],[410,130],[395,250],[310,320],[200,342],[90,338]];
let C=[],PTS=[],mono;const N=1000;
export async function setup(){const n=P.length,raw=[];for(let i=0;i<n;i++){const a=P[(i+n-1)%n],b=P[i],c=P[(i+1)%n],d=P[(i+2)%n];for(let k=0;k<40;k++){const t=k/40;const f=j=>.5*((2*b[j])+(-a[j]+c[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(-a[j]+3*b[j]-3*c[j]+d[j])*t*t*t);raw.push([f(0),f(1)])}}
 let L=[0];for(let i=1;i<=raw.length;i++){const a=raw[i-1],b=raw[i%raw.length];L.push(L[i-1]+Math.hypot(a[0]-b[0],a[1]-b[1]))}const T=L[raw.length];let j=0;for(let i=0;i<N;i++){const s=i/N*T;while(L[j+1]<s)j++;const u=(s-L[j])/(L[j+1]-L[j]),a=raw[j],b=raw[(j+1)%raw.length];PTS.push([lerp(a[0],b[0],u),lerp(a[1],b[1],u)])}
 for(let k=-160;k<=160;k++){let r=0,m=0;for(let i=0;i<N;i++){const a=-TAU*k*i/N,c=Math.cos(a),s=Math.sin(a);r+=PTS[i][0]*c-PTS[i][1]*s;m+=PTS[i][0]*s+PTS[i][1]*c}C.push({k,a:Math.hypot(r,m)/N,p:Math.atan2(m,r)})}
 const z=C.find(c=>c.k===0);C=C.filter(c=>c.k!==0).sort((a,b)=>b.a-a.a);C.z=z}
const ev=(n,s)=>{let x=C.z.a*Math.cos(C.z.p),y=C.z.a*Math.sin(C.z.p);const full=Math.floor(n),fr=n-full;for(let i=0;i<Math.min(C.length,full+1);i++){const c=C[i],m=i<full?1:fr;if(m<=0)break;const a=c.p+TAU*c.k*s;x+=c.a*m*Math.cos(a);y+=c.a*m*Math.sin(a)}return[x,y]};
const BL='#58c4dd',YE='#ffd84d',PK='#ff8fa3',GR='#83c167';
function chain(x,n,s,z,al=1){let px=C.z.a*Math.cos(C.z.p),py=C.z.a*Math.sin(C.z.p);for(let i=0;i<Math.min(n,C.length);i++){const c=C[i],a=c.p+TAU*c.k*s,nx=px+c.a*Math.cos(a),ny=py+c.a*Math.sin(a);if(c.a*z>.6){x.globalAlpha=al*clamp(.28+.5*c.a/120,.2,.7);x.strokeStyle=BL;x.lineWidth=2.2/z;x.beginPath();x.arc(px,py,c.a,0,TAU);x.stroke();x.globalAlpha=al*.95;x.strokeStyle='#fff';x.lineWidth=clamp(c.a*z*.05,1.2,5)/z;x.beginPath();x.moveTo(px,py);x.lineTo(nx,ny);x.stroke();if(c.a*z>14){const h=Math.min(c.a*.22,16/z);x.fillStyle='#fff';x.beginPath();x.moveTo(nx,ny);x.lineTo(nx-h*Math.cos(a-.4),ny-h*Math.sin(a-.4));x.lineTo(nx-h*Math.cos(a+.4),ny-h*Math.sin(a+.4));x.fill()}}px=nx;py=ny}x.globalAlpha=1;return[px,py]}
function curve(x,n,s0,s1,col,w,glow=1){const M=Math.max(2,Math.ceil((s1-s0)*900));x.beginPath();for(let i=0;i<=M;i++){const p=ev(n,s0+(s1-s0)*i/M);i?x.lineTo(...p):x.moveTo(...p)}x.lineJoin=x.lineCap='round';if(glow){x.strokeStyle=col;x.globalAlpha=.16;x.lineWidth=w*4;x.stroke();x.globalAlpha=.3;x.lineWidth=w*2.1;x.stroke()}x.globalAlpha=1;x.strokeStyle=col;x.lineWidth=w;x.stroke()}
function tex(x,s,y,size,t0,t1,t,col='#fff',it=false){const p=e(t,t0,t0+.7,ease.out),q=e(t,t1-.4,t1);if(p*(1-q)<=0)return;x.globalAlpha=1-q;x.fillStyle=col;x.textAlign='center';x.font=`${it?'italic ':''}400 ${size}px old-standard-tt`;const w=x.measureText(s).width;x.save();x.beginPath();x.rect(540-w/2-20,y-size*1.1,(w+40)*p,size*1.6);x.clip();x.fillText(s,540,y);x.restore();x.globalAlpha=1}
function formula(x,y,t,n){// f(t)=Σ c_k e^{2πikt}
 x.textAlign='left';x.fillStyle='#fff';let X=285;const F=(s,sz,dx=0,dy=0,col='#fff',it)=>{x.font=`${it?'italic ':''}400 ${sz}px old-standard-tt`;x.fillStyle=col;x.fillText(s,X+dx,y+dy);X+=x.measureText(s).width+dx};
 F('f',70,0,0,'#fff',1);F('(t) = ',70);const sx=X;F('∑',100,4,14);x.font='400 34px old-standard-tt';x.fillStyle=YE;x.textAlign='center';x.fillText(String(n),sx+48,y-86);x.fillStyle='#fff';x.fillText('k = 1',sx+48,y+58);x.textAlign='left';F('c',74,16,0,GR,1);F('k',36,0,14,GR,1);F('e',74,8,0,BL,1);F('2πi·n',38,2,-32,BL,1);F('k',24,0,-24,BL,1);F('t',38,2,-32,BL,1)}
export function draw(x,t){x.fillStyle='#0d1017';x.fillRect(0,0,1080,1920);
 const cx=540,cy=950;
 // темп: 0-3.4 один круг; 3.4-6.6 добавляем; 6.8-12.6 рисуем с камерой; 12.6-конец
 const n=t<3.3?1:kf(t,[[3.3,1],[3.8,2,ease.outBack],[4.2,2],[4.6,4],[4.95,4],[5.4,9],[5.7,9],[6.4,28],[6.5,28]]);
 const drawing=t>=6.8;const s=drawing?ease.sine(prog(t,6.9,12.4))*1.0:t*.42;
 const NB=300;const tip=drawing?ev(NB,s):[0,0];
 const z=drawing?kf(t,[[6.8,1.05],[7.6,6.5],[9.2,4.2],[10.6,2.0],[12.3,1.12],[14,1.04]]):1.05;const fk=drawing?kf(t,[[6.8,0],[7.6,1],[9.4,1],[12.3,0]]):0;
 const ox=lerp(0,tip[0],fk)+(1-fk)*60,oy=lerp(0,tip[1],fk);
 x.save();x.translate(cx,cy);x.scale(z,z);x.translate(-ox,-oy);
 // сетка
 x.lineWidth=1.1/z;const g=75;for(let i=-16;i<=16;i++){x.globalAlpha=(i%2?.10:.22)*e(t,0,1);x.strokeStyle=BL;x.beginPath();x.moveTo(i*g,-1300);x.lineTo(i*g,1300);x.moveTo(-1300,i*g);x.lineTo(1300,i*g);x.stroke()}x.globalAlpha=1;
 if(!drawing){const a=e(t,.2,1.2);const s1=Math.min(1,Math.max(0,(t-.6)/2.2));const out=1-e(t,6.4,6.8);x.globalAlpha=out;
  if(out>0){if(t<3.3)curve(x,1,0,s1,YE,6);else curve(x,n,0,1,YE,6);x.globalAlpha=1;chain(x,Math.ceil(n),t<3.3?s1:s1+(t-3.3)*.3,z,a*out)}
 }else{const done=e(t,12.4,13.1);
  if(done>0){// заливка
   x.save();x.beginPath();for(let i=0;i<=600;i++){const p=ev(NB,i/600);i?x.lineTo(...p):x.moveTo(...p)}x.closePath();x.clip();const gr=x.createLinearGradient(0,-400,0,350);gr.addColorStop(0,'#ffb347');gr.addColorStop(1,'#ff7a59');x.fillStyle=gr;x.globalAlpha=.95;x.beginPath();x.arc(-30,340,done*1000,0,TAU);x.fill();x.globalAlpha=.22*done;x.fillStyle='#7a2d12';for(const[yy,w]of[[-20,.7],[60,1],[140,1]]){x.beginPath();x.moveTo(-230,yy);x.quadraticCurveTo(-120,yy+30,-90,yy-4);x.quadraticCurveTo(-130,yy+58,-235,yy+36);x.fill();x.beginPath();x.moveTo(210,yy);x.quadraticCurveTo(110,yy+30,70,yy-4);x.quadraticCurveTo(110,yy+58,215,yy+36);x.fill()}x.fillStyle='#fff1dc';x.globalAlpha=.9*done;x.beginPath();x.ellipse(-20,190,95,165,0,0,TAU);x.fill();x.restore()}
  curve(x,NB,0,s,done>.5?'#fff':YE,lerp(6,5,done)/Math.pow(z,.55));
  const f=e(t,13,13.5,ease.outBack);if(t>13){const bl=Math.abs(t-14.6)<.09?.1:1;x.fillStyle='#10131a';for(const q of[-1,1]){x.beginPath();x.ellipse(-32+q*78,-215,24*f,30*f*bl,0,0,TAU);x.fill();if(bl===1){x.fillStyle='#fff';x.beginPath();x.arc(-26+q*78,-226,8*f,0,TAU);x.fill();x.fillStyle='#10131a'}}x.fillStyle='#ff8fa3';x.beginPath();x.moveTo(-46,-176);x.lineTo(-18,-176);x.lineTo(-32,-160);x.fill();x.strokeStyle='#10131a';x.lineWidth=5;x.beginPath();x.arc(-46,-158,14,.1,Math.PI*.9);x.moveTo(-4,-158+4);x.arc(-18,-158,14,.1,Math.PI*.9);x.stroke();x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=4;for(const q of[-1,1])for(const r of[-14,4,22]){x.beginPath();x.moveTo(-32+q*90,-165+r*.5);x.lineTo(-32+q*(90+110*f),-172+r*1.7);x.stroke()}}
  const al=1-e(t,12.3,12.9);if(al>0){chain(x,NB,s,z,al);x.fillStyle='#fff';x.globalAlpha=al;x.beginPath();x.arc(tip[0],tip[1],7/Math.sqrt(z),0,TAU);x.fill();x.globalAlpha=1}}
 x.restore();
 // верх/низ — подложка
 for(const[a,b]of[[0,430],[1920,1490]]){const g=x.createLinearGradient(0,a,0,b);g.addColorStop(0,'rgba(13,16,23,.96)');g.addColorStop(.7,'rgba(13,16,23,.8)');g.addColorStop(1,'rgba(13,16,23,0)');x.fillStyle=g;x.fillRect(0,Math.min(a,b),1080,430)}
 tex(x,'Один круг рисует круг.',290,76,.25,3.2,t);tex(x,'А если поставить круг',250,72,3.4,6.6,t);tex(x,'на круг, на круг, на круг?',335,72,4.1,6.6,t,YE);
 tex(x,'300 кругов.',255,82,7,12.3,t,YE);tex(x,'Каждый крутится со своей скоростью.',335,54,7.7,12.3,t);
 tex(x,'Мяу.',290,110,13.2,99,t,YE);
 if(t>1.2){x.globalAlpha=e(t,1.2,1.9)*(1-e(t,12.4,12.9));formula(x,1690,t,drawing?300:Math.max(1,Math.round(n)));x.globalAlpha=1}
 tex(x,'Любой рисунок — сумма вращений.',1665,62,13.5,99,t);tex(x,'Жозеф Фурье, 1807',1745,46,14.1,99,t,BL,true);
}
