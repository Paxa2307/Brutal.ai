// Render one narrated section of an episode, in parallel frame ranges, then join and mux its narration.
// Usage: node render_section.js <episode_dir> <section> [fps=60] [workers=3] [from_s] [to_s]
// Output: <episode_dir>/render/sections/<section>.mp4 (or a _preview clip when from/to are given)
const {chromium} = require('playwright'); const {spawn, execFileSync} = require('child_process');
const path = require('path'), fs = require('fs');
const [ep, sec, fpsA = '60', wA = '3', fromA, toA] = process.argv.slice(2);
const fps = +fpsA, workers = +wA, root = path.resolve(__dirname, '../..'), epAbs = path.resolve(root, ep);
const outDir = `${epAbs}/render/sections`; fs.mkdirSync(outDir, {recursive: true});
const url = 'file://' + path.resolve(__dirname, 'episode.html') + '#' + encodeURIComponent(path.relative(root, epAbs) + '/' + sec);
async function part(a, b, file) {
  const br = await chromium.launch(); const p = await br.newPage({viewport: {width: 1920, height: 1080}});
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(url); await p.evaluate(() => window.ready); if (errs.length) throw new Error(errs.join('\n'));
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(fps), file], {stdio: ['pipe', 'inherit', 'inherit']});
  for (let i = a; i < b; i++) {
    const buf = Buffer.from(await p.evaluate(t => { window.render(t); return document.getElementById('c').toDataURL('image/jpeg', .94).split(',')[1]; }, i / fps), 'base64');
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (errs.length) throw new Error(errs.join('\n'));
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await br.close();
}
(async () => {
  const br = await chromium.launch(); const p = await br.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(url); await p.evaluate(() => window.ready); if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
  const dur = await p.evaluate(() => window.DURATION), shots = await p.evaluate(() => window.SHOTLIST); await br.close();
  console.log(sec, 'duration', dur, 'shots', shots.length);
  const f0 = Math.round((fromA ? +fromA : 0) * fps), f1 = Math.round((toA ? +toA : dur) * fps), n = f1 - f0, step = Math.ceil(n / workers);
  const t0 = Date.now(), parts = [];
  await Promise.all(Array.from({length: workers}, (_, k) => { const a = f0 + k * step, b = Math.min(f1, a + step); const f = `${outDir}/${sec}.part${k}.mp4`; parts.push(f); return a < b ? part(a, b, f) : null; }));
  const list = `${outDir}/${sec}.list.txt`; fs.writeFileSync(list, parts.filter(f => fs.existsSync(f)).map(f => `file '${f}'`).join('\n'));
  const out = fromA ? `${outDir}/${sec}_preview.mp4` : `${outDir}/${sec}.mp4`;
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', list, '-ss', '0', '-itsoffset', '0', '-i', `${epAbs}/audio/${sec}.mp3`,
    '-filter_complex', `[1:a]atrim=start=${f0 / fps},asetpts=PTS-STARTPTS,apad[a]`, '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', out]);
  parts.forEach(f => fs.unlinkSync(f)); fs.unlinkSync(list);
  console.log('done', out, n, 'frames in', ((Date.now() - t0) / 1000).toFixed(0), 's');
})().catch(e => { console.error(e); process.exit(1); });
