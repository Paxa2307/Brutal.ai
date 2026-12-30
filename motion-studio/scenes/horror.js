import {e,ease,prog,clamp,lerp,noise1,hash,mkCanvas,TAU} from '/lib.js';
export const dur=14,fps=25,fonts=['press-start-2p'];const w=360,h=640;let A,a,B,b,N=[],T_,q;
const load=i=>new Promise(r=>{const m=new Image();m.onload=()=>r(m);m.onerror=()=>r(null);m.src=`/frames/br/${String(i).padStart(5,'0')}.jpg`});
export function setup(){[A,a]=mkCanvas(w,h);[B,b]=mkCanvas(w,h);[T_,q]=mkCanvas(w,h);for(let k=0;k<6;k++){const[c,g]=mkCanvas(w,h);const im=g.createImageData(w,h);let p=0;for(let i=0;i<w*h;i++){p=p*.62+(hash(i*1.17+k*9311)-.5)*1.1;const v=128+p*150;im.data[i*4]=v;im.data[i*4+1]=v;im.data[i*4+2]=v;im.data[i*4+3]=255}g.putImageData(im,0,0);N.push(c)}}
const SUB=[[.5,2.1,'Запись номер четыре.'],[2.35,4.7,'Я хожу здесь уже|шестой день.'],[5.0,6.9,'Коридор|не заканчивается.'],[7.15,8.58,'Стой.|Там кто-то есть.']];
function txt(s,x,y,sz,al='left',c='#f4f1e4'){q.font=`${sz}px press-start-2p`;q.textAlign=al;q.fillStyle='rgba(0,0,0,.75)';q.fillText(s,x+1.5,y+1.5);q.fillStyle=c;q.fillText(s,x,y)}
export async function draw(x,t,i){const dark=(t>=8.6&&t<9.35)||(t>=9.95&&t<10.6)||t>=11.36;const im=dark?null:await load(i);a.fillStyle='#050402';a.fillRect(0,0,w,h);if(im){a.drawImage(im,0,0,w,h)}
 const dead=t>=11.36,u=t-11.36;
 // в темноте — «ночная» матрица: слабый шум; перед ударом — глаза
 if(!im&&!dead&&t>10.3){const k=(t-10.3)/.3;for(const s of[-1,1]){a.fillStyle=`rgba(255,248,220,${.25+k*.75})`;a.beginPath();a.arc(176+s*lerp(3,12,k),lerp(262,250,k)+s*lerp(1,4,k),lerp(.9,3.2,k),0,TAU);a.fill()}}
 if(dead&&u<.6){a.fillStyle='#1420c8';a.globalAlpha=u<.12?0:.9;a.fillRect(0,0,w,h);a.globalAlpha=1}
 // мягкость объектива + лёгкое свечение ламп
 b.globalCompositeOperation='copy';b.filter='blur(.7px)';b.drawImage(A,0,0);b.filter='none';b.globalCompositeOperation='screen';b.globalAlpha=.34;b.filter='blur(9px) brightness(.9)';b.drawImage(A,0,0);b.filter='none';b.globalAlpha=1;
 // цветовой сдвиг VHS: цветность размыта и сползла вправо
 b.globalCompositeOperation='color';b.filter='blur(3px) saturate(1.35)';b.drawImage(A,5,1);b.filter='none';b.globalCompositeOperation='source-over';
 // титры камеры
 q.clearRect(0,0,w,h);const sec=Math.floor(t);if(!dead){if(Math.floor(t*1.6)%2===0){q.fillStyle='#ff2d2d';q.beginPath();q.arc(28,42,6,0,TAU);q.fill()}txt('REC',42,48,13);txt('SP',w-20,48,13,'right');txt(`00:14:${String(7+sec).padStart(2,'0')}`,20,h-64,11);txt('14.03.1996',20,h-46,11);txt('03:33',w-20,h-46,11,'right')}
 for(const[s0,s1,s]of SUB)if(t>=s0&&t<s1)s.split('|').forEach((r,k,l)=>txt(r,w/2,h-140+k*22-(l.length-1)*11,l.length>1||r.length<18?14:13,'center','#ffef9a'));
 if(u>.6&&u<99){const s=['ТЕПЕРЬ ОН ЗНАЕТ,','ЧТО ТЫ СМОТРИШЬ'];s.forEach((r,k)=>{const n=Math.floor(clamp((t-12.0-k*.75)/.7)*r.length);txt(r.slice(0,n),w/2,h/2-12+k*34,17,'center','#e9e6da')})}
 b.globalAlpha=.95;b.filter='blur(.5px)';b.drawImage(T_,0,0);b.filter='none';b.globalAlpha=1;
 // шум плёнки
 b.globalCompositeOperation='overlay';b.globalAlpha=im?.20:.40;b.drawImage(N[i%6],-(i*37%50),0,w+50,h);b.globalCompositeOperation='screen';b.globalAlpha=dead?.20:im?.05:.11;b.drawImage(N[(i+3)%6],0,-(i*53%60),w,h+60);b.globalAlpha=1;b.globalCompositeOperation='source-over';
 // развёртка со смещением строк
 const gl=Math.max(Math.exp(-Math.abs(t-.12)*14),t>8.4&&t<8.72?.7:0,t>9.33&&t<9.5?1:0,t>9.85&&t<10?.8:0,t>10.6&&t<11.36?.55+.45*Math.sin(t*61):0,dead&&u<.6?1.3:0,Math.abs(t-4.1)<.08?.6:0);
 x.fillStyle='#000';x.fillRect(0,0,1080,1920);x.imageSmoothingEnabled=true;const roll=t>9.33&&t<9.47?(t-9.33)*2400:dead&&u<.35?u*5200:0;const st=2;const band=((t*.23)%1.3-.15)*h;
 for(let y=0;y<h;y+=st){let d=noise1(y*.05+t*30)*.8+(hash(y+i*7)-.5)*.7;const bd=Math.abs(y-band);if(bd<14)d+=(14-bd)*.6*(hash(y*3+i)-.2);if(y>h-13)d+=14+(y-h+13)*2.2*(1+hash(i+y)*.6);if(gl>.02){const k=Math.floor(y/(10+hash(i)*30));d+=(hash(k+i*3)-.5)*70*gl*(hash(k*5+i)>.45?1:0)}const sy=((y+roll/3)%h+h)%h;x.drawImage(B,0,sy,w,st,d*3,y*3,1080,st*3+.6)}
 // выпадения сигнала
 for(let k=0;k<(gl>.3?26:3);k++){const y=hash(k*7+i*13)*1920;x.fillStyle=`rgba(255,255,255,${.25+hash(k+i)*.5})`;if(hash(k*3+i*5)>.55)x.fillRect(hash(k+i*2)*1080,y,60+hash(k*2+i)*320,3)}
 x.globalAlpha=.20;x.fillStyle='#000';for(let y=0;y<1920;y+=6)x.fillRect(0,y,1080,2.4);x.globalAlpha=1;
 const v=x.createRadialGradient(540,930,430,540,960,1180);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.72)');x.fillStyle=v;x.fillRect(0,0,1080,1920)}
