// Генератор персонажей: доктор Шпиндель и носок Гектор.
// Запуск: node build.js  -> создаёт SVG-файлы и sheet.html
const fs = require('fs');
const { C, hectorSVG, spindelHeadSVG, spindelFull } = require('./lib.js');
const path = require('path');

// ---------- запись файлов ----------
const out = path.join(__dirname, 'svg');
fs.mkdirSync(out, { recursive: true });
const files = {};
files['spindel_full.svg'] = spindelFull('joy', 'sneer');
for (const m of ['joy', 'shock', 'smug', 'panic']) files[`spindel_head_${m}.svg`] = spindelHeadSVG(m);
for (const m of ['sneer', 'smug', 'rage', 'tragic']) files[`hector_${m}.svg`] = hectorSVG(m);
for (const [n, s] of Object.entries(files)) fs.writeFileSync(path.join(out, n), s);

// ---------- лист персонажей ----------
const inline = n => files[n].replace('<svg ', '<svg class="art" ');
const sheet = `<!doctype html><html lang="ru"><head><meta charset="utf-8">
<title>Шпиндель и Гектор</title>
<link href="https://fonts.googleapis.com/css2?family=Rubik:wght@400;700;900&display=swap" rel="stylesheet">
<style>
  :root{--bg:#1B1726;--card:#262036;--txt:#F4EFE6;--mut:#B9B0C9;--acc:${C.coat};}
  *{box-sizing:border-box} body{margin:0;background:var(--bg);color:var(--txt);font-family:Rubik,system-ui,sans-serif}
  .wrap{width:1600px;padding:48px 56px}
  h1{font-size:64px;font-weight:900;margin:0;letter-spacing:-1px} h1 span{color:var(--acc)}
  .sub{color:var(--mut);font-size:22px;margin:6px 0 32px}
  .grid{display:grid;grid-template-columns:420px 1fr;gap:32px}
  .card{background:var(--card);border-radius:24px;padding:24px}
  .hero{display:flex;flex-direction:column;align-items:center}
  .hero .art{width:380px;height:auto}
  h2{margin:0 0 12px;font-size:30px} h2 small{color:var(--mut);font-weight:400;font-size:18px;margin-left:8px}
  .row{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:24px}
  .em{background:#30294A;border-radius:18px;padding:12px;text-align:center}
  .em .art{width:100%;height:190px}
  .em b{display:block;font-size:17px;margin-top:4px} .em i{color:var(--mut);font-size:14px;font-style:normal}
  .info{display:grid;grid-template-columns:1fr 1fr;gap:16px;font-size:16px;line-height:1.45;color:var(--mut)}
  .info b{color:var(--txt)}
  .pal{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}
  .sw{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--mut)}
  .sw i{width:26px;height:26px;border-radius:8px;border:2px solid #0004;display:inline-block}
</style></head><body><div class="wrap">
<h1>Доктор <span>Шпиндель</span> и носок Гектор</h1>
<div class="sub">Лист персонажей · эскизы v3 · плоская 2D-«вырезная» анимация</div>
<div class="grid">
  <div class="card hero">${inline('spindel_full.svg')}</div>
  <div>
    <div class="card" style="margin-bottom:24px">
      <h2>Доктор Шпиндель <small>эмоции</small></h2>
      <div class="row">
        <div class="em">${inline('spindel_head_joy.svg')}<b>Восторг</b><i>«Я гений!»</i></div>
        <div class="em">${inline('spindel_head_shock.svg')}<b>Шок</b><i>«Она взяла трубку…»</i></div>
        <div class="em">${inline('spindel_head_smug.svg')}<b>Самодовольство</b><i>«Всё по плану»</i></div>
        <div class="em">${inline('spindel_head_panic.svg')}<b>Паника</b><i>«Это не по плану»</i></div>
      </div>
      <div class="info">
        <div><b>Силуэт:</b> длинный и тощий, лысина с грязно-седым клоком-антенной, пластырь на макушке, недельная щетина, морщины, налитые кровью глаза с крошечными зрачками и мешками, красный нос.</div>
        <div><b>Фишки:</b> заляпанный прожжённый халат с рваным подолом, пятна, пробирки в кармане, одна нога в розовом тапке, вторая босая — носок с неё живёт на руке.</div>
      </div>
    </div>
    <div class="card">
      <h2>Гектор <small>эмоции</small></h2>
      <div class="row">
        <div class="em">${inline('hector_sneer.svg')}<b>Презрение</b><i>базовое состояние</i></div>
        <div class="em">${inline('hector_smug.svg')}<b>Подкол</b><i>«Как в браке»</i></div>
        <div class="em">${inline('hector_rage.svg')}<b>Ярость</b><i>«Где мой брат?!»</i></div>
        <div class="em">${inline('hector_tragic.svg')}<b>Злая обида</b><i>«Меня даже не стирали…»</i></div>
      </div>
      <div class="info">
        <div><b>Образ:</b> поношенный серый носок с бордовыми полосами, приклеенные глаза разного размера под тяжёлыми косыми веками, сведённые брови, взгляд свысока — злой и высокомерный всегда, даже когда ему грустно.</div>
        <div><b>Фишки:</b> пятна, штопка и дырка с торчащей ниткой. Ищет пропавшего брата-близнеца, сбежавшего через стиральную машину.</div>
      </div>
      <div class="pal">${Object.entries({ Халат: C.coat, Рубашка: C.shirt, Галстук: C.tie, Брюки: C.pants, Кожа: C.skin, Носок: C.sock, Полосы: C.stripe, Контур: C.ink }).map(([k, v]) => `<span class="sw"><i style="background:${v}"></i>${k} ${v}</span>`).join('')}</div>
    </div>
  </div>
</div></div></body></html>`;
fs.writeFileSync(path.join(__dirname, 'sheet.html'), sheet);
console.log('ok', Object.keys(files).length, 'svg');
