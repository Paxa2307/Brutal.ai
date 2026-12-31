// node shotlist.js <ep_dir> <section>  -> prints JSON [[id, t0, dur, tr], ...]
const { chromium } = require('playwright');
(async () => { const [ep, sec] = process.argv.slice(2); const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 640, height: 360 } });
  await p.goto('file://' + __dirname + '/episode.html#' + encodeURIComponent(ep + '/' + sec)); await p.evaluate(() => window.ready);
  console.log(JSON.stringify(await p.evaluate(() => window.SHOTLIST))); await b.close(); })();
