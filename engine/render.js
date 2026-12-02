// Рендер серии: node engine/render.js episodes/epXX preview 5,20,40
//               node engine/render.js episodes/epXX video [потоков]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const EP = path.resolve(process.argv[2] || '.');
const BUILD = path.join(EP, 'build');
const ENGINE = __dirname, ROOT = path.resolve(ENGINE, '..');
const TL = JSON.parse(fs.readFileSync(path.join(BUILD, 'timeline.json'), 'utf8'));
fs.writeFileSync(path.join(BUILD, 'timeline.js'), 'const TL = ' + JSON.stringify(TL) + ';');
const OUTNAME = (JSON.parse(fs.readFileSync(path.join(EP, 'script.json'), 'utf8')).file || path.basename(EP)) + '.mp4';

const html = `<!doctype html><html lang="ru"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Rubik:wght@400;700;800;900&display=swap" rel="stylesheet">
<style>
  html,body{margin:0;width:1080px;height:1920px;overflow:hidden;background:#191325}
  #stage{position:absolute;inset:0}
  #cap{position:absolute;left:50%;top:1430px;width:960px;transform:translateX(-50%);transform-origin:50% 50%;
    text-align:center;font-family:Rubik,sans-serif;font-weight:900;font-size:76px;line-height:1.08;letter-spacing:0.5px;
    -webkit-text-stroke:14px #1E1A2E;paint-order:stroke fill;text-shadow:0 8px 0 rgba(0,0,0,.45)}
  #badge{position:absolute;left:50%;top:150px;transform:translateX(-50%);padding:10px 26px;border-radius:40px;
    background:#1E1A2E;color:#FFD23F;font-family:Rubik,sans-serif;font-weight:800;font-size:34px;white-space:nowrap;border:4px solid #FFD23F}
</style></head><body>
<div id="stage"></div><div id="badge"></div><div id="cap"></div>
<script src="file://${ROOT}/characters/lib.js"></script>
<script src="file://${BUILD}/timeline.js"></script>
<script src="file://${ENGINE}/core.js"></script>
<script src="file://${EP}/cards.js"></script>
</body></html>`;
fs.writeFileSync(path.join(BUILD, 'scene.html'), html);

async function page(browser) {
  const p = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + path.join(BUILD, 'scene.html'));
  await p.evaluate(() => document.fonts.ready);
  if (errs.length) throw new Error(errs.join('\n'));
  await p.evaluate(() => renderFrame(0));
  await p.waitForTimeout(300);
  return p;
}

(async () => {
  const mode = process.argv[3] || 'preview';
  const browser = await chromium.launch();
  if (mode === 'preview') {
    const times = (process.argv[4] || '1,5,10,20').split(',').map(Number);
    const p = await page(browser);
    for (const t of times) {
      await p.evaluate(t => renderFrame(t), t);
      await p.screenshot({ path: path.join(BUILD, `prev_${t}.jpg`), type: 'jpeg', quality: 80 });
    }
  } else {
    const workers = +(process.argv[4] || 4);
    const N = Math.ceil(TL.total * TL.fps);
    const framesDir = path.join(BUILD, 'frames');
    fs.rmSync(framesDir, { recursive: true, force: true }); fs.mkdirSync(framesDir, { recursive: true });
    let done = 0; const t0 = Date.now();
    await Promise.all(Array.from({ length: workers }, async (_, w) => {
      const p = await page(browser);
      for (let f = w; f < N; f += workers) {
        await p.evaluate(t => renderFrame(t), f / TL.fps);
        await p.screenshot({ path: path.join(framesDir, `f${String(f).padStart(5, '0')}.jpg`), type: 'jpeg', quality: 92 });
        if (++done % 300 === 0) console.log(`${done}/${N} кадров, ${((Date.now() - t0) / 1000).toFixed(0)} c`);
      }
    }));
    console.log('кадры готовы, кодирую…');
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(TL.fps), '-i', path.join(framesDir, 'f%05d.jpg'),
      '-i', path.join(BUILD, 'mix.wav'), '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-pix_fmt', 'yuv420p',
      '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-c:a', 'aac', '-b:a', '192k', '-ar', '44100', '-shortest', '-movflags', '+faststart',
      path.join(EP, OUTNAME)], { stdio: 'inherit' });
    fs.rmSync(framesDir, { recursive: true, force: true });
    console.log('готово:', path.join(EP, OUTNAME));
  }
  await browser.close();
})();
