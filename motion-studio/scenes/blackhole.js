import {e,ease,prog,clamp,noise1,kf} from '/lib.js';
export const dur=16,fps=30,fonts=['unbounded','oswald'];
let im,last=-1;
const load=i=>new Promise((r,j)=>{const a=new Image();a.onload=()=>r(a);a.onerror=j;a.src=`/frames/bh/${String(i).padStart(5,'0')}.jpg`});
const L=[[.5,3.7,'У КРАЯ ЧЁРНОЙ ДЫРЫ','свет ходит по кругу',1500],[4.5,7.7,'ЭТО НЕ КОЛЬЦО','ты видишь диск, который спрятан за ней',300],[8.4,11.2,'ЧЕМ БЛИЖЕ К НЕЙ','тем медленнее для других идёт твоё время',1560],[11.9,13.7,'И С ЭТОЙ ГРАНИЦЫ','не возвращается даже свет',330]];
function line(x,s,y,size,font,t0,t1,t,gap,al=1){x.font=`${font}`;x.textBaseline='middle';const w=[...s].map(c=>x.measureText(c).width+gap);let X=540-w.reduce((a,b)=>a+b,0)/2;[...s].forEach((c,i)=>{const p=e(t,t0+i*.022,t0+i*.022+.7,ease.out),q=e(t,t1-.45,t1,ease.sine);const a=p*(1-q)*al;if(a>0){x.globalAlpha=a;x.filter=p<1||q>0?`blur(${(1-p)*14+q*8}px)`:'none';x.fillText(c,X,y+(1-p)*26);x.filter='none'}X+=w[i]});x.globalAlpha=1}
export async function draw(x,t,i){im=await load(Math.min(479,i));
 // лёгкая тряска при падении
 const sh=clamp((t-12)/2)*7*(t<14?1:0);x.fillStyle='#000';x.fillRect(0,0,1080,1920);
 const fade=t<.6?t/.6:t>13.95?Math.max(0,1-(t-13.95)/.12):1;x.globalAlpha=fade;x.drawImage(im,-12+noise1(t*17)*sh,-20+noise1(t*19+5)*sh,1104,1962);x.globalAlpha=1;
 for(const c of[4,8,11.5]){const d=t-c;if(d>=0&&d<.25){x.globalAlpha=(1-d/.25)*.35;x.globalCompositeOperation='screen';x.fillStyle='#ffd2a0';x.fillRect(0,0,1080,1920);x.globalCompositeOperation='source-over';x.globalAlpha=1}}
 x.fillStyle='#fff';x.shadowColor='rgba(0,0,0,.85)';x.shadowBlur=34;
 for(const[a,b,h,s,y]of L)if(t>a&&t<b){line(x,h,y,0,'800 58px unbounded',a,b,t,3);line(x,s,y+76,0,'400 43px oswald',a+.25,b,t,1.5,.92)}
 x.shadowBlur=0;
 if(t>14.3){line(x,'ГОРИЗОНТ СОБЫТИЙ',930,0,'800 62px unbounded',14.45,17,t,5);line(x,'дальше кадров нет',1010,0,'400 40px oswald',14.75,17,t,2,.7)}
}
