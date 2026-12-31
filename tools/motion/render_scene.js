// Capture a code-drawn scene frame by frame and encode it.
// Usage: node render_scene.js <scene.html> <hash> <out.mp4> [seconds=8] [fps=30] [stills_dir]
const {chromium} = require('playwright');
const {spawn} = require('child_process');
const path = require('path');
const [html, hash, out, secs = '8', fpsArg = '30', stills] = process.argv.slice(2);
const fps = +fpsArg, n = Math.round(+secs * fps);
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({viewport: {width: 1920, height: 1080}});
  await p.goto('file://' + path.resolve(html) + '#' + hash);
  await p.evaluate(() => window.ready);
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', out], {stdio: ['pipe', 'inherit', 'inherit']});
  for (let i = 0; i < n; i++) {
    const t = i / fps;
    const buf = Buffer.from(await p.evaluate(t => { window.render(t); return document.getElementById('c').toDataURL('image/jpeg', .95).split(',')[1]; }, t), 'base64');
    if (stills && [Math.round(n * .1), Math.round(n * .45), n - 1].includes(i)) require('fs').writeFileSync(`${stills}/${hash}_${i}.jpg`, buf);
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close();
  console.log('done', out, n, 'frames');
})();
