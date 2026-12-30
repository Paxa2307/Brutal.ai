import {e,ease,prog,clamp,lerp,hash,kf,mkCanvas,TAU} from '/lib.js';
export const dur=19,fps=60,fonts=['press-start-2p'];const W=270,H=480,GY=372;let B,b;
const C={'.':null,k:'#1a1626',w:'#fff6e0',s:'#f2b48c',S:'#c97f62',h:'#5b3223',H:'#7d4a2f',r:'#e43b44',R:'#9e2835',b:'#2f6fde',B:'#1f3f8f',y:'#fee761',Y:'#f7a531',g:'#3e8948',G:'#63c74d',p:'#b55088',P:'#68386c',c:'#8bf0ff',n:'#5a6988',N:'#3a4466',o:'#b86f50',l:'#c0cbdc'};
const head=`....hhhhhh..
...hHHHHHhh.
..hHHHHHHHh.
..hhssssshh.
..hsskssks..
..Sssssssss.
...ssssRss..
....Sssss...`;
const body=[`...bbrrbb...
..bbbrrbbbb.
.sbbbrrbbbss
.s.bbbbbb.s.
...BBBBBB...`,`...bbrrbb...
..bbbrrbbb..
..sbbrrbbs..
...sbbbbs...
...BBBBBB...`];
const legs={idle:`...BB..BB...
...BB..BB...
...kk..kk...`,a:`..BBB..BBB..
.BBB.....BB.
.kk......kk.`,b:`....BBBB....
....BBB.....
.....kkk....`,c:`...BBBBB....
..BB...BB...
.kk....kk...`,jump:`..BBBBBBBB..
.kkB....BBk.
.k.......kk.`};
const sp={cup:`..w..w....
...w..w...
wwwwwwww..
wrrrrrrwww
wrrrrrrw.w
wrrrrrrw.w
wrrrrrrwww
wwwwwwww..
.wwwwww...`,mail:`wwwwwwwwwwwwww
wkwwwwwwwwwwkw
wwkwwwwwwwwkww
wwwkwwwwwwkwww
wwwwkwwwwkwwww
wwwwwkkkkwwwww
wwwwwwwwwwwwww
wwwwwwwwwwwwww
wwwwwwwwwwwwww`,heart:`.rr.rr.
rwrrrrr
rrrrrrr
.rrrrr.
..rrr..
...r...`,clock:`..rr.......rr..
.rrrr.kkk.rrrr.
.rr.kkrrrkk.rr.
...krrwwwrrk...
..krwwwkwwwrk..
..krwwwkwwwrk..
.krwwwwkwwwwrk.
.krwwwwkkkwwrk.
.krwwwwwwwwwrk.
..krwwwwwwwrk..
..krrwwwwwrrk..
...kkrrrrrkk...
..kk.kkkkk.kk..`,bubble:`G`};
function spr(g,s,x,y,k=1,flip=false,mono=null){x=Math.round(x);y=Math.round(y);s.split('\n').forEach((r,j)=>{for(let i=0;i<r.length;i++){const c=C[r[i]];if(!c)continue;g.fillStyle=mono||c;g.fillRect(x+(flip?r.length-1-i:i)*k,y+j*k,k,k)}})}
const R=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
function txt(g,s,x,y,c='#fff6e0',sz=8,al='left',ol='#1a1626'){g.font=`${sz}px press-start-2p`;g.textAlign=al;g.textBaseline='top';x=Math.round(x);y=Math.round(y);if(ol){g.fillStyle=ol;for(const[a,q]of[[-1,0],[1,0],[0,-1],[0,1],[1,1],[2,2]])g.fillText(s,x+a,y+q)}g.fillStyle=c;g.fillText(s,x,y)}
function hero(g,x,y,st,t,k=3){const f=Math.floor(t*12)%4;const L=st==='run'?['a','b','c','b'][f]:st==='jump'?'jump':'idle';const bob=st==='run'?(f%2):st==='idle'?(Math.floor(t*3)%2):0;spr(g,legs[L],x,y-3*k,k);spr(g,body[st==='run'&&f>1?1:0],x,y-8*k-bob+ (st==='idle'?0:0),k);spr(g,head,x,y-16*k-bob*2+(st==='idle'?k:k)-k+1,k)}
export function setup(){[B,b]=mkCanvas(W,H)}
const dith=(g,x,y,w,h,c1,c2,n)=>{const st=h/n;for(let i=0;i<n;i++){}};
function sky(g,cols){const n=cols.length-1;const hh=GY/n;for(let i=0;i<n;i++){R(g,0,i*hh,W,hh+1,cols[i]);g.fillStyle=cols[i+1];for(let k=0;k<4;k++){const y=Math.round(i*hh+hh*(.45+k*.15));for(let x=(k%2)*2;x<W;x+=k<2?4:2)g.fillRect(x+(k===3?0:0),y,k===3?2:1,k===3?2:1)}}}
function city(g,sc,par,base,col,win,seed,wm){const off=sc*par;for(let i=Math.floor(off/wm)-1;i<off/wm+W/wm+1;i++){const h=base+hash(i*3+seed)*base*1.1,x=i*wm-off,w=wm-2-hash(i+seed)*8;R(g,x,GY-h,w,h,col);if(hash(i*7+seed)>.6)R(g,x+w/2,GY-h-12,2,12,col);if(win)for(let a=0;a<Math.floor(w/7)-0;a++)for(let c=0;c<h/10-1;c++)if(hash(i*31+a*7+c*3+seed)>.52)R(g,x+4+a*7,GY-h+6+c*10,3,4,win)}}
function hud(g,t,en,lv,sco){txt(g,'ЭНЕРГИЯ',10,12,'#fff6e0',8);for(let i=0;i<5;i++){spr(g,sp.heart,10+i*17,25,2,false,i<en?null:'#3a4466')}txt(g,lv,W-10,12,'#fee761',8,'right');txt(g,String(sco).padStart(5,'0'),W-10,27,'#fff6e0',8,'right')}
const JUMP=[[6.0,.62,46],[7.1,.62,52],[8.15,.62,48],[9.2,.62,50]];const HX=70,V=118;
const wx=T=>HX+V*T; // мировая координата героя в момент T
const Ob=[['pud',6.31],['cup',6.71],['mail',7.41],['cup',7.75],['pud',8.46],['cup',8.85],['mail',9.51]];
function jumpY(t){for(const[a,d,h]of JUMP)if(t>a&&t<a+d){const u=(t-a)/d;return 4*u*(1-u)*h*1.15}return 0}
function title(g,t){sky(g,['#241a3d','#3a2558','#68386c','#b55088','#f77a5c']);for(let i=0;i<50;i++)if(hash(i)>.3||Math.floor(t*4+i)%3)R(g,hash(i*3)*W,hash(i*5)*200,1,1,'#fff6e0');city(g,t*20,.4,60,'#3a2558','#f77a5c',3,34);city(g,t*20,1,36,'#1a1626','#fee761',9,26);R(g,0,GY,W,H-GY,'#1a1626');
 const p=clamp(t/.45),y=lerp(-90,96,ease.outBounce(p));txt(g,'ПОНЕ-',W/2+2,y,'#fee761',40,'center','#9e2835');txt(g,'ДЕЛЬНИК',W/2+2,y+46,'#fee761',34,'center','#9e2835');if(t>.6)txt(g,'ИГРА ПРО ВЫЖИВАНИЕ',W/2,y+96,'#8bf0ff',10,'center');if(t>.9&&Math.floor(t*4)%2)txt(g,'НАЖМИ START',W/2,400,'#fff6e0',14,'center');txt(g,'© ТВОЯ ЖИЗНЬ',W/2,440,'#8b9bb4',8,'center',null)}
function room(g,t){// 2.1–5.2 будильник-босс
 const u=t-2.1;R(g,0,0,W,H,'#3a4466');for(let i=0;i<9;i++)for(let j=0;j<12;j++)if((i+j)%2)R(g,i*30,j*32,30,32,'#404c74');R(g,20,110,84,96,'#1a1626');R(g,25,115,74,86,'#241a3d');R(g,25,170,74,31,'#68386c');R(g,60,115,3,86,'#1a1626');R(g,25,156,74,3,'#1a1626');R(g,74,126,12,12,'#fff6e0');R(g,71,124,10,10,'#241a3d');R(g,150,120,86,52,'#1a1626');R(g,153,123,80,46,'#b55088');R(g,153,150,80,19,'#68386c');R(g,176,132,20,20,'#fee761');
 R(g,0,GY,W,H-GY,'#5b3223');for(let i=0;i<8;i++)R(g,0,GY+i*15,W,1,'#452217');R(g,0,GY-5,W,5,'#1a1626');
 // кровать
 const up=u>1.55;R(g,14,GY-34,118,28,'#7d4a2f');R(g,14,GY-58,8,58,'#5b3223');R(g,126,GY-44,8,44,'#5b3223');R(g,22,GY-46,104,16,'#fff6e0');R(g,24,GY-54,28,12,'#c0cbdc');
 if(!up){spr(g,head,24,GY-72,2.0*1);const z=Math.floor(u*4)%3;if(u<.7)for(let i=0;i<=z;i++)txt(g,'z',54+i*9,GY-82-i*11,'#fff6e0',8+i*2);const br=Math.round(Math.sin(u*4)*1);R(g,48,GY-50-br,80,20+br,'#2f6fde');R(g,48,GY-50-br,80,4,'#8bf0ff')}else R(g,60,GY-44,66,14,'#2f6fde');
 // будильник
 const mad=u>.7;const sh=mad?Math.round(Math.sin(t*70)*2):0;const big=mad?6:4;const dead=u>2.35;const cy=GY-13*big;if(!dead){R(g,176,GY-6,80,6,'#1a1626');spr(g,sp.clock,170+sh-(big-4)*5,cy-(mad?Math.abs(Math.sin(t*18))*8:0),big);if(mad){R(g,194+sh,cy+20,8,3,'#1a1626');R(g,214+sh,cy+20,8,3,'#1a1626');for(let i=0;i<3;i++){const r=((t*3+i/3)%1);g.fillStyle='#fee761';for(let a=0;a<10;a++)g.fillRect(Math.round(205+Math.cos(a*.63)*(40+r*50)),Math.round(cy+36+Math.sin(a*.63)*(40+r*50)),2,2)}if(!up)txt(g,'ДЗЫНЬ!',W/2+30,cy-34-Math.floor(t*12)%2*3,'#fee761',18,'center','#9e2835')}}
 if(up){const k=clamp((u-1.55)/.7),x=lerp(60,150,k),y=GY-lerp(30,0,k)-Math.sin(k*3.14)*96;if(!dead)hero(g,x,y,'jump',t);else{hero(g,150+Math.min(1,(u-2.35)*2)*0,GY,'idle',t);const q=u-2.35;for(let i=0;i<26;i++){const a=hash(i)*TAU,v=60+hash(i+9)*130;R(g,205+Math.cos(a)*v*q,GY-40+Math.sin(a)*v*q+220*q*q,4,4,['#e43b44','#fff6e0','#1a1626','#fee761'][i%4])}if(q<.12)R(g,150,GY-90,110,90,'#fff6e0');txt(g,'+100',206,GY-70-q*30,'#63c74d',14,'center');txt(g,'РАУНД 1!',W/2,240,'#fee761',22,'center','#9e2835')}}
 hud(g,t,up?3:2,'06:30',dead?100:0)}
function run(g,t){const u=t-5.2;const sc=V*(t);const day=clamp((t-5.2)/6);sky(g,['#2f6fde','#4f9bea','#8bd3f0','#fde3b0','#f7a56a']);R(g,190,70+0,30,30,'#fff6e0');R(g,186,76,38,18,'#fff6e0');for(let i=0;i<5;i++){const x=((hash(i)*400-sc*.12)%340+340)%340-50,y=60+hash(i+4)*110;R(g,x,y,44,8,'#fff6e0');R(g,x+8,y-6,24,8,'#fff6e0');R(g,x+4,y+8,34,3,'#c0cbdc')}
 city(g,sc,.18,96,'#8fb7dc',null,2,40);city(g,sc,.38,72,'#5a83b8','#cfe6f5',5,36);city(g,sc,.62,46,'#3a4c80','#fee761',8,32);
 for(let i=-1;i<8;i++){const x=i*46-(sc*.85)%46;const id=Math.floor(sc*.85/46)+i;if(hash(id)>.45){R(g,x+14,GY-26,4,26,'#5b3223');R(g,x+3,GY-52,26,28,'#3e8948');R(g,x+7,GY-58,18,8,'#63c74d');R(g,x+6,GY-48,8,6,'#63c74d')}else{R(g,x+20,GY-64,3,64,'#1a1626');R(g,x+14,GY-66,15,5,'#1a1626');R(g,x+16,GY-61,11,3,'#fee761')}}
 R(g,0,GY,W,8,'#c0cbdc');R(g,0,GY+8,W,4,'#5a6988');R(g,0,GY+12,W,H-GY,'#3a4466');for(let i=-1;i<8;i++){R(g,i*44-sc%44,GY,1,8,'#8b9bb4');R(g,i*60-(sc*1.15)%60,GY+52,32,5,'#fee761')}
 let sco=100,en=3;const jy=jumpY(t);
 Ob.forEach(([k,T],i)=>{const x=HX+18+(T-t)*V;const got=t>T;if(x<-60||x>W+60)return;if(k==='pud'){R(g,x-22,GY+1,44,5,'#2f6fde');R(g,x-14,GY+2,16,1,'#8bf0ff')}if(k==='cup'&&!got)spr(g,sp.cup,x-15,GY-84-Math.round(Math.sin(t*6+i)*4),3);if(k==='mail'){const y=GY-28+Math.round(Math.sin(t*10)*3);const fl=Math.floor(t*10)%2;R(g,x-34,y-(fl?8:-4),12,5,'#c0cbdc');R(g,x+18,y-(fl?8:-4),12,5,'#c0cbdc');spr(g,sp.mail,x-21,y-6,3);R(g,x-13,y+2,5,3,'#e43b44');R(g,x+3,y+2,5,3,'#e43b44')}});
 Ob.forEach(([k,T])=>{if(t>T&&k==='cup'){sco+=50;en++;const q=t-T;if(q<.7){txt(g,'+КОФЕ',HX+20,GY-100-q*40,'#63c74d',10,'center');for(let i=0;i<8;i++)R(g,HX+18+Math.cos(i*.78)*q*70,GY-74+Math.sin(i*.78)*q*70,3,3,'#fee761')}}if(t>T&&k==='mail'){sco+=25;const q=t-T;if(q<.7)txt(g,'УВЕРНУЛСЯ',HX+30,GY-106-q*30,'#8bf0ff',8,'center')}});
 const land=JUMP.some(([a,d])=>t>a+d&&t<a+d+.12);hero(g,HX,GY-jy,jy>0?'jump':'run',t);if(land)for(let i=0;i<5;i++)R(g,HX+i*8,GY-4-hash(i)*6,4,3,'#fff6e0');if(jy===0&&Math.floor(t*12)%2)R(g,HX-8,GY-4,4,3,'#c0cbdc');
 if(u<1){txt(g,'УРОВЕНЬ 1-1',W/2+(u>.75?(u-.75)*1200:0),180,'#fee761',16,'center','#9e2835');txt(g,'ДОРОГА НА РАБОТУ',W/2-(u>.75?(u-.75)*1200:0),204,'#fff6e0',10,'center')}hud(g,t,Math.min(5,en),'08:47',sco)}
const SH=[12.35,12.75,13.15,13.5,13.8,14.05,14.25,14.45];
function boss(g,t){const u=t-10.6;R(g,0,0,W,H,'#241a3d');for(let i=0;i<12;i++)R(g,0,i*32,W,16,i%2?'#2c2149':'#2a1f45');for(let i=0;i<4;i++){R(g,20+i*64,100,40,120,'#1a1626');R(g,23+i*64,103,34,114,Math.floor(t*6+i)%5?'#68386c':'#b55088')}R(g,0,GY,W,H-GY,'#3a4466');for(let i=0;i<10;i++){R(g,i*30,GY,28,10,'#5a6988');R(g,i*30-14,GY+12,28,10,'#4a567c')}
 const hits=SH.filter(s=>t>s+.22).length;const dead=t>14.7;const inn=ease.outBounce(clamp((u-.3)/.7));const last=SH.filter(s=>t>s+.22&&t<s+.30).length;const bx=150+(dead?0:Math.sin(t*2)*6),by=lerp(-190,GY-168,inn)+(dead?0:Math.abs(Math.sin(t*3))*-8);
 const q=t-14.7;if(!dead||q<.9){const col=last||(dead&&Math.floor(t*20)%2)?'#fff6e0':'#e43b44',dk=last?'#fff6e0':'#9e2835';const o=dead?q*40:0;R(g,bx,by+20+o,104,120,dk);R(g,bx+4,by+16+o,96,116,col);R(g,bx+4,by+16+o,96,26,'#1a1626');txt(g,'ПН',bx+52,by+22+o,'#fee761',14,'center',null);R(g,bx+16,by+6+o,8,20,'#c0cbdc');R(g,bx+80,by+6+o,8,20,'#c0cbdc');const an=dead?0:Math.floor(t*8)%2;
  if(!dead){R(g,bx+18,by+58,26,16,'#fff6e0');R(g,bx+60,by+58,26,16,'#fff6e0');R(g,bx+20+(an?2:0),by+64,9,10,'#1a1626');R(g,bx+62+(an?2:0),by+64,9,10,'#1a1626');for(let i=0;i<6;i++){R(g,bx+16+i*2+0,by+50+i,6,4,'#1a1626');R(g,bx+82-i*2,by+50+i,6,4,'#1a1626')}}else{txt(g,'X',bx+22,by+58+o,'#1a1626',18,'left',null);txt(g,'X',bx+64,by+58+o,'#1a1626',18,'left',null)}
  R(g,bx+20,by+92+o,64,22+(an?4:0),'#1a1626');for(let i=0;i<6;i++){R(g,bx+22+i*11,by+92+o,7,7,'#fff6e0');R(g,bx+26+i*10,by+107+o+(an?4:0),6,7,'#fff6e0')}R(g,bx-18,by+70+o+(an?6:0),20,12,dk);R(g,bx+102,by+70+o+(an?0:6),20,12,dk);R(g,bx+16,by+140,18,20,'#1a1626');R(g,bx+70,by+140,18,20,'#1a1626')}
 if(u>.9&&u<1.55){const s=Math.floor(u*16)%2;txt(g,'БОСС:',W/2,196,'#fff6e0',14,'center');txt(g,'ДЕДЛАЙН',W/2+s,216,'#e43b44',30,'center','#fff6e0')}
 // выстрелы «ГОТОВО»
 SH.forEach((s,i)=>{const k=(t-s)/.22;if(k>0&&k<1){const x=lerp(64,170,k),y=GY-36-(i%3)*18;R(g,x,y,18,10,'#8bf0ff');R(g,x+4,y+3,10,4,'#fff6e0');R(g,x-14,y+3,12,3,'#2f6fde')}if(k>=1&&k<2.6){const x=172,y=GY-34-(i%3)*18;for(let j=0;j<8;j++)R(g,x+Math.cos(j*.8)*(k-1)*26,y+Math.sin(j*.8)*(k-1)*26,4,4,j%2?'#fee761':'#fff6e0');txt(g,['ПИСЬМО','ОТЧЁТ','СОЗВОН','ТАБЛИЦА','ПРАВКИ','ЗВОНОК','ПЛАН','ВСЁ!'][i]+' ✓'.slice(0,0),200,150-(k-1)*8,'#63c74d',10,'center')}});
 const sj=SH.some(s=>t>s&&t<s+.12);const evade=t>11.9&&t<12.3?Math.sin((t-11.9)/.4*3.14)*50:0;hero(g,24-(sj?3:0),GY-evade,evade?'jump':dead?'idle':'idle',t);if(!dead&&t>11.4&&t<12.35){const k=(t-11.4)/.95;spr(g,sp.mail,lerp(150,-60,k),GY-34,3)}
 R(g,30,H-72,210,14,'#1a1626');R(g,33,H-69,204,8,'#3a4466');R(g,33,H-69,204*(u<1?clamp((u-.4)/.5):1-hits/8),8,hits>5?'#f7a531':'#e43b44');txt(g,'ДЕДЛАЙН',W/2,H-52,'#fff6e0',8,'center');
 if(dead){for(let j=0;j<5;j++){const v=q-j*.16;if(v>0&&v<.45)for(let i=0;i<14;i++)R(g,bx+20+hash(j)*70+Math.cos(i*.45)*v*120,by+30+hash(j+5)*90+Math.sin(i*.45)*v*120,6,6,['#fee761','#f7a531','#fff6e0'][i%3])}if(q>1)txt(g,'К.О.',W/2,210,'#fee761',50,'center','#9e2835')}
 hud(g,t,5,'17:59',325+hits*100)}
function end(g,t){const u=t-16.4;R(g,0,0,W,H,'#1a1626');for(let i=0;i<60;i++){const y=(hash(i*3)*H+t*(20+hash(i)*40))%H;R(g,hash(i)*W,y,hash(i)>.7?2:1,hash(i)>.7?2:1,'#fff6e0')}txt(g,'ДЕНЬ ПРОЙДЕН',W/2,120,'#fee761',19,'center','#9e2835');const n=Math.floor(clamp(u/.8)*1125);txt(g,'СЧЁТ '+String(n).padStart(5,'0'),W/2,160,'#fff6e0',14,'center');hero(g,W/2-24,270,Math.floor(t*4)%2?'jump':'idle',t,4);R(g,W/2-50,270,100,6,'#5a6988');if(u>.9)txt(g,'СЛЕДУЮЩИЙ УРОВЕНЬ:',W/2,318,'#8bf0ff',10,'center');if(u>1.3){const s=Math.floor(t*5)%2;txt(g,'ВТОРНИК',W/2,340,s?'#e43b44':'#fff6e0',30,'center')}if(u>1.8)txt(g,'ПРОДОЛЖИТЬ? '+Math.max(0,9-Math.floor((u-1.8)*6)),W/2,404,'#fff6e0',10,'center')}
const SC=[[0,title],[2.1,room],[5.2,run],[10.6,boss],[16.4,end]];
export function draw(x,t0){const t=Math.floor(t0*30)/30;let i=SC.length-1;while(SC[i][0]>t)i--;b.setTransform(1,0,0,1,0,0);b.save();
 const shake=(t>4.45&&t<4.65)||(t>11.5&&t<11.68)||(t>14.7&&t<15.5)?Math.round(Math.sin(t*95)*4):0;b.translate(shake,shake?Math.round(Math.cos(t*80)*3):0);SC[i][1](b,t);b.restore();
 // бинаризация сглаженного текста не нужна: кегль кратен сетке. Шторка-переход
 for(let k=1;k<SC.length;k++){const d=t-SC[k][0];if(Math.abs(d)<.26){const p=1-Math.abs(d)/.26;b.fillStyle='#1a1626';for(let y=0;y<H;y+=30)for(let q=0;q<W;q+=30){const s=clamp(p*2.2-(q+y)/(W+H)*1.1)*30;b.fillRect(q+15-s/2|0,y+15-s/2|0,Math.ceil(s),Math.ceil(s))}}}
 x.imageSmoothingEnabled=false;x.drawImage(B,0,0,1080,1920);x.imageSmoothingEnabled=true;
 // ЭЛТ: строки, свечение, виньетка
 x.globalCompositeOperation='screen';x.globalAlpha=.16;x.filter='blur(14px)';x.drawImage(B,0,0,1080,1920);x.filter='none';x.globalCompositeOperation='multiply';x.globalAlpha=.16;x.fillStyle='#000';for(let y=0;y<1920;y+=4)x.fillRect(0,y,1080,1.5);x.globalAlpha=1;const v=x.createRadialGradient(540,960,600,540,960,1240);v.addColorStop(0,'#fff');v.addColorStop(1,'#8a86a0');x.fillStyle=v;x.fillRect(0,0,1080,1920);x.globalCompositeOperation='source-over'}
