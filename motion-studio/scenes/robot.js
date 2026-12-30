import {e,ease,prog,clamp,lerp,noise1,hash,mkCanvas,TAU} from '/lib.js';
export const dur=13,fps=24,fonts=['caveat','nunito'];let B,b,N;
const load=i=>new Promise((r,j)=>{const m=new Image();m.onload=()=>r(m);m.onerror=j;m.src=`/frames/rb/${String(i).padStart(5,'0')}.jpg`});
export function setup(){[B,b]=mkCanvas(270,480);const[c,g]=mkCanvas(540,960);const im=g.createImageData(540,960);for(let i=0;i<540*960;i++){const v=128+(hash(i*1.31)-.5)*90;im.data[i*4]=im.data[i*4+1]=im.data[i*4+2]=v;im.data[i*4+3]=255}g.putImageData(im,0,0);N=c}
export async function draw(x,t,i){const im=await load(Math.min(311,i));x.imageSmoothingQuality='high';x.drawImage(im,0,0,1080,1920);x.globalCompositeOperation='screen';x.globalAlpha=.42;x.drawImage(im,0,0,1080,1920);x.globalAlpha=1;x.globalCompositeOperation='source-over';// осветление теней без выгорания бликов
 // свечение только от ярких источников
 b.globalCompositeOperation='copy';b.filter='brightness(.62) contrast(3.4) saturate(1.5)';b.drawImage(im,0,0,270,480);b.filter='none';x.globalCompositeOperation='screen';for(const[r,a]of[[10,.22],[34,.42],[90,.42]]){x.globalAlpha=a;x.filter=`blur(${r}px)`;x.drawImage(B,-20,-20,1120,1960)}x.filter='none';x.globalAlpha=1;
 // лунная дымка у земли
 const g=x.createLinearGradient(0,900,0,1500);g.addColorStop(0,'rgba(40,90,120,0)');g.addColorStop(.6,'rgba(50,110,130,.13)');g.addColorStop(1,'rgba(20,50,70,0)');x.fillStyle=g;x.fillRect(0,0,1080,1920);x.globalCompositeOperation='source-over';
 const v=x.createRadialGradient(540,900,560,540,960,1230);v.addColorStop(0,'rgba(2,8,20,0)');v.addColorStop(1,'rgba(2,6,18,.42)');x.fillStyle=v;x.fillRect(0,0,1080,1920);
 x.globalCompositeOperation='soft-light';x.globalAlpha=.22;x.drawImage(N,-(i*37%80),-(i*61%80),1240,2080);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 const f=Math.max(1-t/.7,0,(t-12.5)/.5);if(f>0){x.fillStyle=`rgba(2,6,16,${clamp(f)})`;x.fillRect(0,0,1080,1920)}
 const k=e(t,10.7,11.5,ease.out)*(1-e(t,12.45,12.95));if(k>0){x.globalAlpha=k;x.textAlign='center';x.font='700 128px caveat';x.fillStyle='#fff3d6';x.shadowColor='rgba(255,170,60,.85)';x.shadowBlur=46;x.fillText('Ты не один',540,222+(1-k)*24);x.shadowBlur=0;x.globalAlpha=1}}
