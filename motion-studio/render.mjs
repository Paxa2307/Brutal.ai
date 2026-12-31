// node render.mjs <scene> [--at 1,2,3] [--cols 6] [--scale .3] [--range from,to;from,to — пересчитать только эти кадры]
import {createRequire} from 'module';import http from 'http';import fs from 'fs';import path from 'path';import {spawnSync} from 'child_process';
const require=createRequire('/opt/node22/lib/node_modules/');let pw;try{pw=require('playwright')}catch{pw=createRequire(import.meta.url)('playwright')}
const A=process.argv.slice(2),name=A[0],opt=k=>{const i=A.indexOf('--'+k);return i<0?null:A[i+1]};
const root=path.dirname(new URL(import.meta.url).pathname);process.chdir(root);
const mt={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.woff2':'font/woff2','.png':'image/png'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);
 if(u.startsWith('/__s/')){r.setHeader('content-type','text/html');return r.end(`<!doctype html><meta charset=utf8><link rel=stylesheet href=/fonts.css><style>body{margin:0;background:#000}</style><script type=importmap>{"imports":{"three":"/node_modules/three/build/three.module.js","d3-geo":"/node_modules/d3-geo/dist/d3-geo.mjs","d3-array":"/node_modules/d3-array/dist/d3-array.min.mjs","internmap":"/node_modules/internmap/src/index.js","topojson-client":"/node_modules/topojson-client/src/index.js"}}</script><script type=module>
 import * as S from '/scenes/${u.slice(5)}.js';
 try{await fetch('/fonts.css').then(r=>r.text());
 await Promise.all([...document.fonts].filter(f=>(S.fonts||[]).some(n=>f.family.replace(/['"]/g,'')===n)).map(f=>f.load()));
 const W=S.W||1080,H=S.H||1920,c=document.createElement('canvas');c.width=W;c.height=H;document.body.append(c);const x=c.getContext('2d',{willReadFrequently:true});
 const a=document.createElement('canvas');a.width=W;a.height=H;const ax=a.getContext('2d',{willReadFrequently:true});
 if(S.setup)await S.setup(x);
 window.meta={dur:S.dur,fps:S.fps||60};
 window.frame=async(i,q)=>{const f=S.fps||60,sub=typeof S.sub==='function'?S.sub(i/f):(S.sub||1);
  if(sub<=1){x.save();await S.draw(x,i/f,i);x.restore();return c.toDataURL('image/jpeg',q)}
  for(let k=0;k<sub;k++){x.save();await S.draw(x,(i+k/sub*.55)/f,i);x.restore();ax.globalAlpha=1/(k+1);ax.drawImage(c,0,0)}
  return a.toDataURL('image/jpeg',q)};
 window.ready=1}catch(err){window.fail=String(err.stack||err)}</script>`)}
 const p=path.join(root,u);if(!fs.existsSync(p)){r.statusCode=404;return r.end()}r.setHeader('content-type',mt[path.extname(p)]||'application/octet-stream');fs.createReadStream(p).pipe(r)}).listen(0);
await new Promise(r=>srv.on('listening',r));const port=srv.address().port;
async function open(){const b=await pw.chromium.launch({args:['--disable-dev-shm-usage','--enable-unsafe-swiftshader','--use-angle=swiftshader']});const p=await b.newPage();p.on('console',m=>console.log('>',m.text()));p.on('response',r=>r.status()>=400&&console.log('404',r.url()));p.on('pageerror',m=>console.log('ERR',m.message));
 await p.goto(`http://localhost:${port}/__s/${name}`);await p.waitForFunction(()=>window.ready||window.fail,null,{timeout:25000});const f=await p.evaluate(()=>window.fail);if(f){console.log(f);process.exit(1)}return[b,p]}
const N=+(opt('jobs')||4);
const save=(d,f)=>fs.writeFileSync(f,Buffer.from(d.split(',')[1],'base64'));
const [b0,p0]=await open(),meta=await p0.evaluate(()=>window.meta);
if(opt('at')){const ts=opt('at')==='auto'?Array.from({length:+(opt('n')||18)},(_,i)=>meta.dur*(i+.5)/(+(opt('n')||18))):opt('at').split(',').map(Number);
 const d=`prev/${name}`;fs.rmSync(d,{recursive:true,force:true});fs.mkdirSync(d,{recursive:true});const pages=[[b0,p0],...await Promise.all(Array.from({length:Math.min(N,ts.length)-1},open))];
 const t0=Date.now();let nx=0;await Promise.all(pages.map(async([b,p])=>{while(nx<ts.length){const k=nx++;save(await p.evaluate(([i])=>window.frame(i,.92),[Math.round(ts[k]*meta.fps)]),`${d}/${String(k).padStart(3,'0')}.jpg`)}await b.close()}));
 console.log('ms/frame(wall)',(Date.now()-t0)/ts.length);
 const cols=+(opt('cols')||Math.min(6,ts.length)),sc=+(opt('scale')||.3);
 spawnSync('ffmpeg',['-y','-v','error','-i',`${d}/%03d.jpg`,'-vf',`scale=iw*${sc}:-2,tile=${cols}x${Math.ceil(ts.length/cols)}:padding=6`,'-frames:v','1','-update','1',`prev/${name}.jpg`],{stdio:'inherit'});
}else{const n=Math.round(meta.dur*meta.fps),d=`frames/${name}`;const rg=opt('range'),todo=rg?rg.split(';').flatMap(r=>{const[a,b]=r.split(',').map(Number);return Array.from({length:Math.min(b,n)-a},(_,i)=>a+i)}):Array.from({length:n},(_,i)=>i);if(!rg)fs.rmSync(d,{recursive:true,force:true});fs.mkdirSync(d,{recursive:true});
 const pages=[[b0,p0],...await Promise.all(Array.from({length:N-1},open))];let nx=0;const t0=Date.now();
 await Promise.all(pages.map(async([b,p])=>{while(nx<todo.length){const i=todo[nx++];save(await p.evaluate(([i])=>window.frame(i,.95),[i]),`${d}/${String(i).padStart(5,'0')}.jpg`)}await b.close()}));
 console.log(name,todo.length+'/'+n,'frames',((Date.now()-t0)/1000).toFixed(0)+'s');
 spawnSync('bash',['enc.sh',name,String(meta.fps)],{stdio:'inherit'})}
srv.close();process.exit(0)
