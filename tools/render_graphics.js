// Render chapter title cards and infographics to PNG (1920x1080).
// Usage: node render_graphics.js <episode_dir>
const {chromium} = require('playwright');
const fs = require('fs');
const ep = process.argv[2];
const shots = JSON.parse(fs.readFileSync(`${ep}/shots.json`));
const prompts = {};
for (const f of fs.readdirSync(`${ep}/visuals`).filter(f => f.startsWith('prompts-')))
  Object.assign(prompts, JSON.parse(fs.readFileSync(`${ep}/visuals/${f}`)));
const chapters = JSON.parse(fs.readFileSync(`${ep}/visuals/chapters.json`));
const css = `
@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&family=EB+Garamond:ital@0;1&family=Inter:wght@500;700&display=swap');
body{margin:0;width:1920px;height:1080px;overflow:hidden;background:#0d0a07}
.c{width:1920px;height:1080px;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#efe3cc;font-family:'EB Garamond',serif;background:radial-gradient(ellipse at center,#2a2118 0%,#0d0a07 75%)}
.c:before{content:"";position:absolute;inset:42px;border:1.5px solid rgba(201,162,92,.35)}
.num{font-family:Cinzel;font-size:42px;letter-spacing:18px;color:#c9a25c}
.title{font-family:Cinzel;font-weight:700;font-size:138px;letter-spacing:9px;margin:20px 0 34px;text-align:center}
.rule{width:520px;height:1.5px;background:linear-gradient(90deg,transparent,#c9a25c,transparent)}
.meta{font-style:italic;font-size:48px;margin-top:34px;color:#d8c8a8}.meta b{color:#b3352b;font-style:normal;font-weight:400}
h2{font-family:Cinzel;font-size:66px;letter-spacing:6px;margin:0 0 70px;text-align:center;max-width:1600px}
.row{display:flex;gap:40px;align-items:flex-end}
.cap{margin-top:70px;font-family:Inter;font-size:36px;color:#8f877b;letter-spacing:5px}.cap b{color:#c9a25c}
.bag{width:92px;height:128px;border-radius:30px 30px 18px 18px;background:#cbbfa8;position:relative}
.bag:before{content:"";position:absolute;left:30px;top:-14px;width:32px;height:22px;border-radius:6px;background:#a89c86}
.bag.taken{background:#6e1e18}.bag.taken:before{background:#4e1612}
.p{width:84px;height:180px;position:relative}
.p:before{content:"";position:absolute;left:21px;top:0;width:42px;height:42px;border-radius:50%;background:#cbbfa8}
.p:after{content:"";position:absolute;left:6px;top:51px;width:72px;height:126px;border-radius:30px 30px 9px 9px;background:#cbbfa8}
.p.dead:before,.p.dead:after{background:#3a3633}
.p.dead span{position:absolute;inset:30px -9px 15px;color:#b3352b;font-size:138px;line-height:1;text-align:center;z-index:2;font-family:Inter;font-weight:700}
.p.you:before,.p.you:after{background:#c9a25c}
.pyr{display:flex;flex-direction:column;align-items:center;gap:14px;font-family:Cinzel;font-size:40px;letter-spacing:5px}
.pyr div{padding:16px 0;text-align:center;background:#1e1a16;border:1.5px solid #3a3229;color:#8f877b}
.pyr div.on{background:#3a2a14;border-color:#c9a25c;color:#efe3cc}
.big{font-family:Cinzel;font-size:190px;color:#c9a25c;letter-spacing:8px}
.opts{display:flex;gap:60px}.opt{width:460px;padding:50px 0;border:1.5px solid #c9a25c;text-align:center;font-family:Cinzel;font-size:46px;letter-spacing:3px}
`;
function card(ch){return `<div class="c"><div class="num">CHAPTER ${ch.roman}</div><div class="title">${ch.title}</div><div class="rule"></div><div class="meta">${ch.meta.replace(/(\d{4})$/,'<b>$1</b>')}</div></div>`}
function info(spec){
  const [_, type, a, b, label] = spec.split(':');
  if (type==='bags'){const n=+a,t=+b;let h='';for(let i=0;i<t;i++)h+=`<div class="bag ${i<n?'taken':''}"></div>`;
    return `<div class="c"><h2>${label}</h2><div class="row">${h}</div><div class="cap">THE LORD TAKES <b>${n}</b> · YOUR FAMILY KEEPS <b>${t-n}</b></div></div>`}
  if (type==='squad'){const d=+a;const dead=new Set(d===1?[5]:[1,5,7,8]);let h='';for(let i=0;i<10;i++)h+=`<div class="p ${dead.has(i)?'dead':''} ${i===3?'you':''}">${dead.has(i)?'<span>✕</span>':''}</div>`;
    return `<div class="c"><h2>THE TEN WHO MARCHED WITH YOU</h2><div class="row">${h}</div><div class="cap">${b}</div></div>`}
  if (type==='pyramid'){const ranks=['THE LORD','GENERALS','SAMURAI','SQUAD LEADERS','ASHIGARU'];const on=+a-1;
    return `<div class="c"><h2>WHERE YOU STAND</h2><div class="pyr">${ranks.map((r,i)=>`<div class="${i===on?'on':''}" style="width:${420+i*260}px">${r}${i===on?'  ·  YOU':''}</div>`).join('')}</div></div>`}
  if (type==='koku') return `<div class="c"><div class="big">10,000 KOKU</div><div class="rule" style="margin:40px 0"></div><div class="cap" style="margin:0">BELOW THE LINE: <b>A SAMURAI</b> &nbsp;·&nbsp; ABOVE IT: <b>A LORD</b></div></div>`;
  if (type==='next') return `<div class="c"><h2>WHERE ARE YOU BORN NEXT?</h2><div class="opts"><div class="opt">A VIKING LONGSHIP</div><div class="opt">A ROMAN LEGION</div><div class="opt">1920s NEW YORK</div></div><div class="cap">TELL ME IN THE COMMENTS</div></div>`;
  throw new Error('unknown info '+spec);
}
(async()=>{
  fs.mkdirSync(`${ep}/graphics`,{recursive:true});
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1920,height:1080}});
  const jobs=[];
  for(const s of shots){
    if(s.kind==='card') jobs.push([s.id, card(chapters[s.section])]);
    else if((prompts[s.id]||'').startsWith('INFO:')) jobs.push([s.id, info(prompts[s.id])]);
  }
  for(const [id,html] of jobs){
    await p.setContent(`<!DOCTYPE html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${html}</body></html>`);
    await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(300);
    await p.screenshot({path:`${ep}/graphics/${id}.png`});
  }
  await b.close(); console.log('rendered', jobs.length);
})();
