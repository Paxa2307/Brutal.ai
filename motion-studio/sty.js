// общие мелочи для проб стиля
import {e,ease,clamp,TAU} from '/lib.js';
export const W=1920,H=1080,L1='Тебе девять лет. Ты продаёшь газеты.',L2='Плати, или пекарня сгорит.',L3='Через 36 лет платить будут тебе.';
export const el=(x,a,b,r,q,c,rot=0)=>{x.fillStyle=c;x.beginPath();x.ellipse(a,b,r,q,rot,0,TAU);x.fill()};
export const G=(x,x0,y0,x1,y1,...s)=>{const g=x.createLinearGradient(x0,y0,x1,y1);s.forEach((c,i)=>g.addColorStop(i/(s.length-1),c));return g};
export const glow=(x,a,b,r,c,al=1)=>{const g=x.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,c);g.addColorStop(1,c.replace(/[\d.]+\)$/,'0)'));x.globalAlpha=al;x.fillStyle=g;x.fillRect(a-r,b-r,2*r,2*r);x.globalAlpha=1};
export function cap(x,s,t,a,b,o={}){if(t<a||t>b)return;const k=e(t,a,a+.22,ease.out)*(1-e(t,b-.18,b));x.save();x.globalAlpha=k;x.font=o.font||'600 54px oswald';x.textAlign='center';x.lineJoin='round';if(o.stroke!==0){x.strokeStyle=o.stroke||'rgba(12,8,18,.92)';x.lineWidth=13;x.strokeText(s,W/2,(o.y||1010)+(1-k)*14)}x.fillStyle=o.c||'#fff8e8';x.fillText(s,W/2,(o.y||1010)+(1-k)*14);x.restore()}
export const P=d=>new Path2D(d);
export const fade=(x,t,dur,c='8,6,12')=>{const f=Math.max(1-t/.35,(t-dur+.45)/.45);if(f>0){x.fillStyle=`rgba(${c},${clamp(f)})`;x.fillRect(0,0,W,H)}};
