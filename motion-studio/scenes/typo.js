import {e,ease,prog,clamp,lerp,noise1,hash,TAU,kf,mkCanvas,rng} from '/lib.js';
export const dur=14,fps=60,fonts=['rubik-mono-one','dela-gothic-one','unbounded','pt-mono'];export const sub=t=>(t>1&&t<2.35)||(t>8.5&&t<9.95)?16:8;
const K='#0a0a0a',W='#f1ede4',R='#ff2d0a',M='rubik-mono-one',D='dela-gothic-one',U='unbounded';let G,g;
// маска слова по центру габаритов; рисует глифы, растянутые в прямоугольник
const cache={};function glyph(s,f,wt=400){const k=s+f+wt;if(cache[k])return cache[k];const[c,q]=mkCanvas(10,10);q.font=`${wt} 400px ${f}`;const m=q.measureText(s);const w=Math.ceil(m.actualBoundingBoxLeft+m.actualBoundingBoxRight),h=Math.ceil(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent);return cache[k]={w,h,l:m.actualBoundingBoxLeft,a:m.actualBoundingBoxAscent,s,f}}
function fit(x,s,f,X,Y,w,h,col,wt=400){const m=glyph(s,f,wt);x.save();x.translate(X,Y);x.scale(w/m.w,h/m.h);x.font=`${wt} 400px ${f}`;x.fillStyle=col;x.textAlign='left';x.textBaseline='alphabetic';x.fillText(s,m.l,m.a);x.restore()}
const bg=(x,c)=>{x.fillStyle=c;x.fillRect(-300,-300,1700,2600)};
const slam=(t,a,k=9)=>Math.exp(-(t-a)*k);
export async function setup(){[G,g]=mkCanvas(1080,1920)}
const S=[
[0,1,(x,t,u)=>{bg(x,R);const s=lerp(3.4,1,ease.outExpo(prog(t,0,.28)));x.translate(540,960);x.rotate((s-1)*.12);x.scale(s,s);x.translate(-540,-960);const c=['С','Т','О','П'];const sq=1-.14*slam(t,.24,8);c.forEach((l,i)=>fit(x,l,M,60+(i%2)*490,70+Math.floor(i/2)*900+(i>1?(1-sq)*200:0),470,870*sq,K))}],
[1,3,(x,t)=>{ // лента, которую рывком останавливают
 bg(x,W);const v=t-1;const st=1.18;let y=v<st?6200*(v-.10*Math.sin(v*9)/9):6200*st+0;if(v>=st)y+=150*Math.exp(-(v-st)*7)*Math.sin((v-st)*30);
 for(let i=-1;i<9;i++){const h=330,yy=((i*h-y)%(h*8)+h*16)%(h*8)-h;const n=Math.round((i*h-y-yy)/h);const k=((i%4)+4)%4;const c=[K,R,W,K][k],f=[W,K,K,R][k];x.fillStyle=c;x.fillRect(0,yy,1080,h+1);const sk=clamp((st-v)*3)*.0;fit(x,'ЛИСТАЙ',M,40,yy+45,1000,h-90,f)}
 const n=e(t,2.2,2.36,ease.outExpo);if(t>2.2){x.save();x.translate(540,960);x.rotate(-.09);const s=lerp(2.6,1,n);x.scale(s,s);x.fillStyle=R;x.fillRect(-640,-330,1280,660);x.fillStyle=K;x.fillRect(-640,-330,1280,14);x.fillRect(-640,316,1280,14);fit(x,'НЕ',M,-470,-262,940,524,W);x.restore()}}],
[3,4.5,(x,t)=>{ // отсчёт с пролётом сквозь цифру
 const q=Math.min(2,Math.floor((t-3)/.5)),u=(t-3)/.5-q;const C=[[K,W],[R,K],[W,R]];const d=['3','2','1'];const next=C[(q+1)%3];bg(x,C[q][0]);
 const inn=lerp(.25,1,ease.outExpo(clamp(u/.45)));const go=u>.62?Math.pow((u-.62)/.38,2.6):0;x.save();x.translate(540,960);x.rotate((1-inn)*.5-go*.25);const s=inn*(1+go*9);x.scale(s,s);fit(x,d[q],M,-400,-640,800,1280,C[q][1]);x.restore();
 x.fillStyle=C[q][1];x.fillRect(0,1860,1080*(1-u),60);x.fillRect(1080*u,0,1080,60)}],
[4.5,6,(x,t)=>{ // СЕКУНДЫ — буквы-поршни
 bg(x,K);const L=[...'СЕКУНДЫ'];const u=t-4.5;x.save();const go=e(t,5.72,6,ease.in);x.translate(540,960);x.scale(1+go*.2,1+go*.2);x.translate(-540,-960);
 L.forEach((l,i)=>{const p=e(t,4.5+i*.045,4.8+i*.045,ease.outBack);const ph=u*TAU*1+i*.75;const h=lerp(260,880+560*Math.sin(ph),clamp(p))*(1-go);const X=30+i*147;const top=i%2;const y=top?40:1880-h;x.fillStyle=i%3===1?R:W;fit(x,l,M,X,y,138,Math.max(4,h),i%3===1?R:W);
  x.globalAlpha=1;const rest=1920-h-150;fit(x,l,M,X,top?h+110:40,138,Math.max(4,rest),i%3===1?'#4a1206':'#2b2a28')});x.restore()}],
[6,8.5,(x,t)=>{ // ВНИМАНИЕ — линза
 bg(x,W);const u=t-6;const n=15;const c=960+Math.sin(u*2.5)*420*(1-e(t,7.7,8.2));let ws=[],sum=0;const foc=e(t,7.7,8.2,ease.inOut);for(let i=0;i<n;i++){const y=(i+.5)/n*1920;const d=(y-c)/lerp(230,110,foc);const w=.32+lerp(3.2,11,foc)*Math.exp(-d*d)+(foc>0?0:0);ws.push(w);sum+=w}
 let y=0;ws.forEach((w,i)=>{const h=w/sum*1920;const app=e(t,6+i*.018,6.22+i*.018,ease.outExpo);const big=w>lerp(2.2,3,foc);const inv=i%2;x.fillStyle=big?R:inv?K:W;x.fillRect((inv?-1:1)*(1-app)*1100,y,1081,h+1);const pad=Math.max(5,h*.12);const sh=Math.sin(u*3+i*.6)*0;fit(x,'ВНИМАНИЕ',M,34+(inv?-1:1)*(1-app)*1100+sh,y+pad,1012,Math.max(2,h-pad*2),big?K:inv?W:K);y+=h})}],
[8.5,10.5,(x,t)=>{ // ВАЛЮТА — барабаны
 bg(x,R);const u=t-8.5;fit(x,'ЭТО',M,50,70,500,240,K);const a=[...'ВАЛЮТА'],al='₽$€¥АБВГДЖЗИКЛМНПРСТУФХЦЧШЭЮЯ';x.fillStyle=K;x.fillRect(0,400,1080,1120);
 a.forEach((l,i)=>{const c=i%3,r=Math.floor(i/3),X=30+c*345,Y=430+r*540;x.save();x.beginPath();x.rect(X,Y,330,520);x.clip();x.fillStyle=W;x.fillRect(X,Y,330,520);const stop=.42+i*.17;const k=clamp((stop-u)/stop);let o=k>0?k*(11+i*2):0;if(u>stop)o=-.10*Math.exp(-(u-stop)*10)*Math.cos((u-stop)*34);const f=Math.floor(o),fr=o-f;for(const j of[-1,0,1]){const idx=f+j;const ch=idx===0?l:al[(Math.abs(idx*7+i*5))%al.length];const yy=Y-(j-fr)*520;if(yy>Y-520&&yy<Y+520)fit(x,ch,M,X+35,yy+50,260,420,idx===0&&u>stop?R:K)}
  const g=x.createLinearGradient(0,Y,0,Y+520);g.addColorStop(0,'rgba(0,0,0,.5)');g.addColorStop(.22,'rgba(0,0,0,0)');g.addColorStop(.78,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.5)');x.fillStyle=g;x.fillRect(X,Y,330,520);x.restore()});
 const m=`${u<1.35?'?':'1 СЕК = 1 СЕК ЖИЗНИ'}`;const p=e(t,9.85,10.05,ease.outExpo);fit(x,'СЕКУНДА = КУСОК ЖИЗНИ',U,50,1600+(1-p)*400,980,86,K,900);x.fillStyle=K;x.fillRect(50,1740+(1-p)*400,980*e(t,9.95,10.4),26)}],
[10.5,12.25,(x,t)=>{ // ТРАТЬ / ЕЁ / НА СТОЯЩЕЕ — плиты в перспективе
 bg(x,K);const w=[['ТРАТЬ',10.5,R,K],['ЕЁ',10.75,W,K],['НА ТО,',11,K,W],['ЧТО',11.25,R,W],['СТОИТ',11.5,W,R]];w.forEach((q,i)=>{const p=e(t,q[1],q[1]+.22,ease.outExpo);if(t<q[1])return;const s=lerp(5,1,p);x.save();x.translate(540,192+i*384);x.scale(s,1+(s-1)*.3);x.transform(1,(1-p)*(i%2?-.4:.4),0,1,0,0);x.globalAlpha=1;x.fillStyle=q[2];x.fillRect(-560,-193,1120,387);const b=slam(t,q[1]+.12,11)*30;fit(x,q[0],M,-490,-150+b,980,300-b*2,q[3]);x.restore()})}],
[12.25,14,(x,t)=>{const u=t-12.25;const on=t<12.5;bg(x,W);const p=e(t,12.25,12.5,ease.outExpo);x.save();x.translate(540,900);x.scale(lerp(1.7,1,p),lerp(1.7,1,p));fit(x,'ТЫ',M,-480,-560,620,330,K);fit(x,'ДО',M,-480,-190,620,330,K);x.fillStyle=R;x.fillRect(180,-560,300,700);fit(x,'СМОТРЕЛ',M,-480,180,960,330,K);const c=e(t,12.75,13.05,ease.out);x.strokeStyle=W;x.lineWidth=52;x.lineCap='butt';x.lineJoin='miter';x.beginPath();x.moveTo(228,-215);x.lineTo(228+75*clamp(c*2),-215+85*clamp(c*2));if(c>.5)x.lineTo(303+130*clamp(c*2-1),-130-245*clamp(c*2-1));x.stroke();x.restore();
 x.fillStyle=K;x.fillRect(60,1520,960*e(t,12.6,13.3,ease.outExpo),10);x.font='400 40px pt-mono';x.textAlign='left';const s='14 секунд. Спасибо.';x.fillText(s.slice(0,Math.floor(clamp((t-12.9)/.7)*s.length))+(Math.floor(t*4)%2?'█':''),60,1610)}]];
export function draw(x,t){const s=S.find(q=>t>=q[0]&&t<q[1])||S[S.length-1];x.save();
 // удар камеры на каждую сильную долю
 const b=Math.floor(t/.5)*.5,k=slam(t,b,14)*(t>.3?1:0);x.translate(540,960);x.scale(1+k*.025,1+k*.025);x.translate(-540+noise1(b*7)*k*16,-960+noise1(b*9+3)*k*16);s[2](x,t);x.restore();
 // зерно печати
 x.globalAlpha=.05;x.fillStyle='#000';const f=Math.floor(t*12);for(let i=0;i<260;i++)x.fillRect(hash(i+f*300)*1080,hash(i*3.1+f*77)*1920,2+hash(i)*3,2+hash(i+9)*3);x.globalAlpha=1}
