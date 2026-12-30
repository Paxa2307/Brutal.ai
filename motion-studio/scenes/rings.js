import {e,ease,prog,clamp,rng,mkCanvas,TAU,lerp} from '/lib.js';import {sim,NR,RAD} from '/scenes/rings_sim.js';
export const dur=17,fps=60,fonts=['unbounded','rubik'];let S,g1,g2,c1,c2,J,shards=[];const CX=540,CY=990;const hue=k=>(188+k*31)%360;
export async function setup(){J=await(await fetch('/audio/rings.json')).json();S=sim(J.seed,18);[c1,g1]=mkCanvas(1080,1920);[c2,g2]=mkCanvas(270,480);const R=rng(5);
 for(const ev of S.ev)if(ev.type==='break'){const r=S.rings[ev.k];const n=34;for(let i=0;i<n;i++){const a=r.a0+r.w*ev.t+r.gap+(TAU-2*r.gap)*(i+.5)/n;const near=Math.cos(a-ev.a);const v=140+R()*300+near*170;shards.push({t:ev.t,k:ev.k,a,len:(TAU-2*r.gap)/n*r.r,x:Math.cos(a)*r.r,y:Math.sin(a)*r.r,vx:Math.cos(a)*v-Math.sin(a)*r.w*r.r*.8,vy:Math.sin(a)*v+Math.cos(a)*r.w*r.r*.8-120,s:(R()-.5)*14,l:.9+R()*.9})}}
 const R2=rng(9);for(let i=0;i<620;i++){const a=R2()*TAU,v=120+R2()*1250;shards.push({t:S.end,k:Math.floor(R2()*11),a,len:6+R2()*20,x:S.fr[Math.round(S.end*60)][0],y:S.fr[Math.round(S.end*60)][1],vx:Math.cos(a)*v,vy:Math.sin(a)*v,s:(R2()-.5)*20,l:1.4+R2()*1.6})}}
export function draw(x,t,i){const f=Math.min(S.fr.length-1,Math.floor(t*60)),st=S.fr[f],k=st[2];const last=S.ev.filter(q=>q.t<=t);const hits=last.filter(q=>q.type==='hit').length;
 const lb=[...last].reverse().find(q=>q.type==='break');const imp=lb?Math.exp(-(t-lb.t)*7):0;const fin=t>S.end;
 const zoom=1+.05*imp+(fin?.10*Math.exp(-(t-S.end)*2.5):0),sx=imp*14*Math.sin(t*90),sy=imp*14*Math.cos(t*77);
 // фон
 x.fillStyle='#05060c';x.fillRect(0,0,1080,1920);const h=hue(k);let gr=x.createRadialGradient(CX,CY,50,CX,CY,1100);gr.addColorStop(0,`hsla(${h},80%,${16+imp*16}%,1)`);gr.addColorStop(.55,`hsla(${h+30},70%,7%,1)`);gr.addColorStop(1,'#030308');x.fillStyle=gr;x.fillRect(0,0,1080,1920);
 // точки-сетка, реагируют на волну
 x.fillStyle='rgba(255,255,255,.16)';for(let a=0;a<24;a++)for(let b=0;b<42;b++){let px=22+a*45,py=30+b*45;let dx=px-CX,dy=py-CY,d=Math.hypot(dx,dy)||1,o=0;for(let q=last.length-1;q>=0&&t-last[q].t<1.2;q--){const ev=last[q],w=(t-ev.t)*1100,am=ev.type==='break'?26:6;const z=(d-RAD(ev.k)-w)/60;o+=am*Math.exp(-z*z)*(1-(t-ev.t)/1.2)}const s=1.5+Math.abs(o)*.13;x.globalAlpha=clamp(.5+o*.05);x.fillRect(px+dx/d*o-s/2,py+dy/d*o-s/2,s,s)}x.globalAlpha=1;
 // слой свечения
 const G=g1;G.setTransform(1,0,0,1,0,0);G.clearRect(0,0,1080,1920);G.translate(CX+sx,CY+sy);G.scale(zoom,zoom);G.lineCap='round';
 for(let r=k;r<NR;r++){const o=S.rings[r];const app=e(t,-.4+r*.05,.35+r*.05,ease.outBack);const hit=[...last].reverse().find(q=>q.type==='hit'&&q.k===r);const fl=hit?Math.exp(-(t-hit.t)*9):0;const a=o.a0+o.w*t;const R=(o.r+fl*5)*app;G.lineWidth=r===k?9+fl*8:7;G.strokeStyle=`hsl(${hue(r)},95%,${(r===k?62:44)+fl*30}%)`;G.beginPath();G.arc(0,0,R,a+o.gap,a+TAU-o.gap);G.stroke();
  if(hit&&fl>.05){G.strokeStyle=`rgba(255,255,255,${fl})`;G.lineWidth=12;G.beginPath();G.arc(0,0,R,hit.a-.22*(1+(1-fl)*2),hit.a+.22*(1+(1-fl)*2));G.stroke()}}
 for(const s of shards){const u=t-s.t;if(u<0||u>s.l)continue;const px=s.x+s.vx*u*(1-.18*u),py=s.y+s.vy*u*(1-.18*u)+(s.l>1.9?170:420)*u*u,an=s.a+Math.PI/2+s.s*u;G.globalAlpha=1-Math.pow(u/s.l,2);G.strokeStyle=`hsl(${hue(s.k)},95%,${66-20*u/s.l}%)`;G.lineWidth=7*(1-.5*u/s.l);const L=s.len*.42;G.beginPath();G.moveTo(px-Math.cos(an)*L,py-Math.sin(an)*L);G.lineTo(px+Math.cos(an)*L,py+Math.sin(an)*L);G.stroke()}G.globalAlpha=1;
 if(lb){const u=t-lb.t;if(u<.6){G.strokeStyle=`hsla(${hue(lb.k)},100%,75%,${(1-u/.6)*.8})`;G.lineWidth=20*(1-u/.6);G.beginPath();G.arc(0,0,RAD(lb.k)+u*900,0,TAU);G.stroke()}}
 // хвост
 const n=26;for(let j=n;j>=1;j--){const a=S.fr[Math.max(0,f-j)],b=S.fr[Math.max(0,f-j+1)];if(f-j<0)continue;G.strokeStyle=`hsla(${h+j*5},100%,${75-j}%,${.75*(1-j/n)})`;G.lineWidth=30*(1-j/n)+2;G.beginPath();G.moveTo(a[0],a[1]);G.lineTo(b[0],b[1]);G.stroke()}
 G.fillStyle='#fff';G.beginPath();G.arc(st[0],st[1],16,0,TAU);G.fill();
 g2.globalCompositeOperation='copy';g2.filter='blur(5px)';g2.drawImage(c1,0,0,270,480);g2.filter='none';
 x.globalCompositeOperation='lighter';x.imageSmoothingQuality='high';x.globalAlpha=.75+.25*imp;x.drawImage(c2,0,0,1080,1920);x.filter='blur(4px)';x.globalAlpha=.5;x.drawImage(c1,0,0);x.filter='none';x.globalAlpha=1;x.globalCompositeOperation='source-over';x.drawImage(c1,0,0);
 // тексты
 x.textAlign='center';x.fillStyle='#fff';const o1=e(t,.1,.5,ease.out);x.globalAlpha=o1;x.font='800 54px unbounded';x.fillText('КАЖДЫЙ УДАР —',540,238+(1-o1)*30);x.fillStyle=`hsl(${h},100%,72%)`;x.fillText('СЛЕДУЮЩАЯ НОТА',540,308+(1-o1)*30);x.globalAlpha=1;
 const lh=[...last].reverse().find(q=>q.type==='hit');const p=lh?Math.exp(-(t-lh.t)*10):0;x.save();x.translate(540,1712);x.scale(1+p*.12,1+p*.12);x.fillStyle='#fff';x.font='900 118px unbounded';x.fillText(fin?'♪':String(hits),0,30);x.restore();x.font='500 34px rubik';x.fillStyle='rgba(255,255,255,.6)';x.fillText(fin?'Эдвард Григ, «В пещере горного короля»':'ударов',540,1800);
}
