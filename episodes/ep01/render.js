// Рендер серии: node render.js [preview t1,t2,...] | node render.js video [workers]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { spawn, execFileSync } = require('child_process');
const HERE = __dirname, BUILD = path.join(HERE, 'build');
const TL = JSON.parse(fs.readFileSync(path.join(BUILD, 'timeline.json'), 'utf8'));
fs.writeFileSync(path.join(BUILD, 'timeline.js'), 'const TL = ' + JSON.stringify(TL) + ';');

async function page(browser) {
  const p = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + path.join(HERE, 'scene.html'));
  await p.evaluate(() => document.fonts.ready);
  await p.evaluate(() => renderFrame(0));
  await p.waitForTimeout(300);
  return p;
}

(async () => {
  const mode = process.argv[2] || 'preview';
  const browser = await chromium.launch();
  if (mode === 'preview') {
    const times = (process.argv[3] || '1,5,10,20').split(',').map(Number);
    const p = await page(browser);
    for (const t of times) {
      await p.evaluate(t => renderFrame(t), t);
      await p.screenshot({ path: path.join(BUILD, `prev_${t}.jpg`), type: 'jpeg', quality: 80 });
    }
  } else {
    const workers = +(process.argv[3] || 4);
    const N = Math.ceil(TL.total * TL.fps);
    const framesDir = path.join(BUILD, 'frames'); fs.mkdirSync(framesDir, { recursive: true });
    let done = 0; const t0 = Date.now();
    await Promise.all(Array.from({ length: workers }, async (_, w) => {
      const p = await page(browser);
      for (let f = w; f < N; f += workers) {
        await p.evaluate(t => renderFrame(t), f / TL.fps);
        await p.screenshot({ path: path.join(framesDir, `f${String(f).padStart(5, '0')}.jpg`), type: 'jpeg', quality: 92 });
        if (++done % 150 === 0) console.log(`${done}/${N} кадров, ${((Date.now() - t0) / 1000).toFixed(0)} c`);
      }
    }));
    console.log('кадры готовы, кодирую…');
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(TL.fps), '-i', path.join(framesDir, 'f%05d.jpg'),
      '-i', path.join(BUILD, 'mix.wav'), '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-pix_fmt', 'yuv420p',
      '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-c:a', 'aac', '-b:a', '192k', '-ar', '44100', '-shortest', '-movflags', '+faststart',
      path.join(HERE, 'ep01_klon.mp4')], { stdio: 'inherit' });
    console.log('готово');
  }
  await browser.close();
})();
