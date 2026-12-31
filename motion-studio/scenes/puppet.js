// Кукольный 3D: кадры Blender (15 к/с, как покадровая съёмка) + свечение, зерно, титры
import {clamp,hash,mkCanvas} from '/lib.js';
import {W,H,L1,L2,L3,cap,fade} from '/sty.js';
export {W,H};export const dur=10.6,fps=30,fonts=['oswald'];let B,b,N;const T1=3.8,T2=6.9;
const load=i=>new Promise((r,j)=>{const m=new Image();m.onload=()=>r(m);m.onerror=()=>j(new Error('нет кадра '+i));m.src=`/frames/pup/${String(i).padStart(5,'0')}.jpg`});
export function setup(){[B,b]=mkCanvas(480,270);const[c,g]=mkCanvas(960,540);const im=g.createImageData(960,540);for(let i=0;i<960*540;i++){const v=128+(hash(i*1.31)-.5)*90;im.data[i*4]=im.data[i*4+1]=im.data[i*4+2]=v;im.data[i*4+3]=255}g.putImageData(im,0,0);N=c}
export async function draw(x,t,i){const im=await load(Math.min(158,Math.floor(i/2)));x.imageSmoothingQuality='high';x.filter='contrast(1.05) saturate(1.06)';x.drawImage(im,0,0,W,H);x.filter='none';
 b.globalCompositeOperation='copy';b.filter='brightness(.66) contrast(3.2) saturate(1.4)';b.drawImage(im,0,0,480,270);b.filter='none';x.globalCompositeOperation='screen';for(const[r,a]of[[12,.14],[54,.24]]){x.globalAlpha=a;x.filter=`blur(${r}px)`;x.drawImage(B,-20,-12,W+40,H+24)}x.filter='none';x.globalAlpha=1;x.globalCompositeOperation='source-over';
 const v=x.createRadialGradient(960,500,560,960,540,1180);v.addColorStop(0,'rgba(8,4,16,0)');v.addColorStop(1,'rgba(8,4,16,.5)');x.fillStyle=v;x.fillRect(0,0,W,H);x.globalCompositeOperation='soft-light';x.globalAlpha=.18;x.drawImage(N,-(i*37%60),-(i*53%40),2040,1150);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 cap(x,L1,t,.35,T1-.12);cap(x,L2,t,T1+.3,T2-.12);cap(x,L3,t,T2+.45,dur-.35);fade(x,t,dur)}
