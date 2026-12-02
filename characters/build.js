// Генератор персонажей: доктор Шпиндель и носок Гектор.
// Запуск: node build.js  -> создаёт SVG-файлы и sheet.html
const fs = require('fs');
const path = require('path');

const C = {
  ink: '#1E1A2E',
  skin: '#F2C29B',
  skinShade: '#D99E78',
  coat: '#E3B23C',
  coatShade: '#C4932A',
  burn: '#5A3E2B',
  shirt: '#2F6F73',
  tie: '#C0392B',
  pants: '#3B3355',
  hair: '#EDEBF2',
  spark: '#FFE14D',
  slipper: '#F28DB2',
  sock: '#A3A9B4',
  sockShade: '#858C99',
  stripe: '#B23A48',
  plume: '#E8412C',
  lensR: '#FF5C5C',
  lensG: '#5CFF9D',
  lensB: '#5CA8FF',
};
const S = `stroke="${C.ink}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`;
const S4 = `stroke="${C.ink}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;

// ---------- ГЕКТОР ----------
// Рисуется в собственной системе координат: низ (манжета) у (0,0), голова вверх.
// mood: smug | rage | tragic | sneer
function hectorParts(mood = 'sneer') {
  const eyes = {
    sneer:  { l: { r: 17, px: 4, py: 3 }, r: { r: 12, px: -3, py: 2 }, lid: true },
    smug:   { l: { r: 17, px: 5, py: -2 }, r: { r: 12, px: 4, py: -2 }, lid: true },
    rage:   { l: { r: 19, px: 0, py: 0 }, r: { r: 14, px: 0, py: 0 }, lid: false, brow: true },
    tragic: { l: { r: 17, px: -4, py: -7 }, r: { r: 12, px: -3, py: -5 }, lid: false, tear: true },
  }[mood];
  const mouth = {
    sneer:  `<path d="M -32 -128 Q -6 -118 26 -136" fill="none" ${S4}/>`,
    smug:   `<path d="M -32 -132 Q 0 -114 30 -134" fill="none" ${S4}/><path d="M 24 -138 l 10 -4" ${S4}/>`,
    rage:   `<path d="M -30 -118 Q 0 -150 30 -118 Z" fill="${C.ink}" ${S4}/><path d="M -18 -128 l 6 6 l 6 -7 l 6 6 l 6 -6 l 6 6" fill="none" stroke="#fff" stroke-width="3"/>`,
    tragic: `<path d="M -26 -116 Q 0 -138 26 -116" fill="none" ${S4}/>`,
  }[mood];

  const eye = (cx, cy, e, flip) => `
    <circle cx="${cx}" cy="${cy}" r="${e.r}" fill="#fff" ${S4}/>
    <circle cx="${cx + e.px}" cy="${cy + e.py}" r="${e.r * 0.42}" fill="${C.ink}"/>
    <circle cx="${cx + e.px - 2}" cy="${cy + e.py - 2}" r="${e.r * 0.12}" fill="#fff"/>`;

  const lid = eyes.lid
    ? `<path d="M -44 -176 A 17 17 0 0 1 -10 -176 Z" fill="${C.sock}" ${S4}/>
       <path d="M 10 -180 A 12 12 0 0 1 34 -180 Z" fill="${C.sock}" ${S4}/>` : '';
  const brow = eyes.brow
    ? `<path d="M -46 -200 L -12 -186" ${S}/><path d="M 8 -190 L 36 -202" ${S}/>` : '';
  const tear = eyes.tear
    ? `<path d="M -30 -158 q -6 14 0 20 q 6 -6 0 -20 Z" fill="${C.lensB}" ${S4} stroke-width="3"/>` : '';

  return `
  <g class="hector">
    <!-- тело носка -->
    <path d="M -46 0 L -50 -150 Q -52 -235 10 -238 Q 66 -236 62 -170 L 58 -110 Q 54 -60 46 0 Z"
      fill="${C.sock}" ${S}/>
    <!-- пятка-тень -->
    <path d="M 58 -110 Q 74 -150 60 -190" fill="none" stroke="${C.sockShade}" stroke-width="8"/>
    <!-- полосы -->
    <path d="M -47 -28 L 47 -28 L 48 -48 L -47 -48 Z" fill="${C.stripe}" ${S4}/>
    <path d="M -48 -66 L 50 -66 L 51 -80 L -48 -80 Z" fill="${C.stripe}" ${S4}/>
    <!-- манжета -->
    <path d="M -50 -6 L 50 -6 L 46 8 L -48 8 Z" fill="${C.sockShade}" ${S4}/>
    <!-- плюмаж-шлем (красная зубная щётка) -->
    <rect x="-34" y="-252" width="72" height="14" rx="6" fill="#DDE3EA" ${S4}/>
    <path d="M -36 -252 C -48 -300 -6 -330 30 -318 C 58 -306 66 -276 44 -252 Z" fill="${C.plume}" ${S}/>
    <path d="M -22 -256 C -26 -290 0 -310 24 -304 M -6 -256 C -8 -282 10 -296 30 -290 M 10 -256 C 12 -274 24 -282 38 -276"
      fill="none" stroke="#9E1E12" stroke-width="3" stroke-linecap="round"/>
    ${eye(-27, -176, eyes.l)}
    ${eye(22, -180, eyes.r)}
    ${lid}${brow}${tear}
    ${mouth}
  </g>`;
}

function hectorSVG(mood) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-110 -340 220 360" width="220" height="360">
  <g>${hectorParts(mood)}</g></svg>`;
}

// ---------- ШПИНДЕЛЬ: голова ----------
// mood: joy | shock | smug | panic
function spindelHead(mood = 'joy') {
  const m = {
    joy:   { lp: [4, 2], rp: [-3, 2], brow: 'up',   mouth: 'grin',  spark: true },
    shock: { lp: [0, 0], rp: [0, 0], brow: 'high', mouth: 'o',     spark: true, small: true },
    smug:  { lp: [6, 0], rp: [6, 0], brow: 'smug', mouth: 'smirk', spark: false, lid: true },
    panic: { lp: [-5, 4], rp: [5, -4], brow: 'sad', mouth: 'wobble', spark: true, sweat: true },
  }[mood];

  const pr = m.small ? 3.5 : 7;
  const mouths = {
    grin: `<path d="M 152 228 Q 200 280 252 222 Q 200 246 152 228 Z" fill="#7A1F2B" ${S}/>
           <path d="M 160 231 Q 200 246 246 226 L 244 236 Q 200 252 162 240 Z" fill="#fff" stroke="${C.ink}" stroke-width="3"/>
           <path d="M 200 240 l 0 10" stroke="${C.ink}" stroke-width="5"/>`,
    o:     `<ellipse cx="200" cy="242" rx="18" ry="26" fill="#7A1F2B" ${S}/>`,
    smirk: `<path d="M 160 236 Q 210 248 250 220" fill="none" ${S}/>`,
    wobble:`<path d="M 158 240 q 12 -12 24 0 q 12 12 24 0 q 12 -12 24 0 q 6 6 12 0" fill="none" ${S}/>`,
  };
  const brows = {
    up:   `<path d="M 140 128 Q 165 110 190 126" fill="none" stroke="${C.hair}" stroke-width="12" stroke-linecap="round"/><path d="M 212 126 Q 236 108 260 124" fill="none" stroke="${C.hair}" stroke-width="12" stroke-linecap="round"/>`,
    high: `<path d="M 140 112 Q 165 92 190 110" fill="none" stroke="${C.hair}" stroke-width="12" stroke-linecap="round"/><path d="M 212 110 Q 236 90 260 108" fill="none" stroke="${C.hair}" stroke-width="12" stroke-linecap="round"/>`,
    smug: `<path d="M 140 134 L 190 132" fill="none" stroke="${C.hair}" stroke-width="12" stroke-linecap="round"/><path d="M 212 128 Q 236 104 262 118" fill="none" stroke="${C.hair}" stroke-width="12" stroke-linecap="round"/>`,
    sad:  `<path d="M 140 118 L 188 132" fill="none" stroke="${C.hair}" stroke-width="12" stroke-linecap="round"/><path d="M 214 132 L 260 116" fill="none" stroke="${C.hair}" stroke-width="12" stroke-linecap="round"/>`,
  };
  const lids = m.lid
    ? `<path d="M 144 160 A 24 24 0 0 1 192 160 Z" fill="${C.skin}" ${S4}/><path d="M 212 158 A 18 18 0 0 1 248 158 Z" fill="${C.skin}" ${S4}/>` : '';
  const sparks = m.spark
    ? `<g fill="${C.spark}" ${S4}>
        <path d="M 226 14 l 18 -8 l -6 14 l 18 -2 l -22 14 l 4 -10 Z"/>
        <path d="M 172 22 l -18 -10 l 4 14 l -16 2 l 22 10 l -2 -8 Z"/>
       </g>` : '';
  const sweat = m.sweat
    ? `<path d="M 270 120 q -10 20 0 28 q 10 -8 0 -28 Z" fill="${C.lensB}" ${S4}/>` : '';

  return `
  <g class="spindel-head">
    <!-- клок волос-антенна -->
    <path d="M 196 88 L 186 62 L 202 58 L 188 30 L 206 26 L 196 2 L 222 34 L 206 38 L 220 62 L 204 66 L 212 88 Z"
      fill="${C.hair}" ${S}/>
    ${sparks}
    <!-- уши -->
    <ellipse cx="128" cy="180" rx="16" ry="26" fill="${C.skin}" ${S}/>
    <ellipse cx="272" cy="180" rx="16" ry="26" fill="${C.skin}" ${S}/>
    <!-- седые клочья по бокам -->
    <path d="M 132 150 l -24 -8 l 10 14 l -22 4 l 22 10 l -14 10 l 28 -2 Z" fill="${C.hair}" ${S4}/>
    <path d="M 268 150 l 24 -8 l -10 14 l 22 4 l -22 10 l 14 10 l -28 -2 Z" fill="${C.hair}" ${S4}/>
    <!-- голова: вытянутое яйцо -->
    <path d="M 200 82 C 262 82 274 140 270 190 C 266 250 236 290 200 292 C 164 290 134 250 130 190 C 126 140 138 82 200 82 Z"
      fill="${C.skin}" ${S}/>
    <!-- щетина -->
    <path d="M 150 250 Q 200 300 250 250 Q 236 286 200 290 Q 164 286 150 250 Z" fill="${C.skinShade}" opacity="0.55"/>
    <!-- гогглы с тремя линзами на лбу -->
    <path d="M 132 110 Q 200 92 268 110" fill="none" stroke="${C.ink}" stroke-width="12"/>
    <g ${S4}>
      <circle cx="166" cy="104" r="17" fill="${C.lensR}"/>
      <circle cx="200" cy="98" r="17" fill="${C.lensG}"/>
      <circle cx="234" cy="104" r="17" fill="${C.lensB}"/>
    </g>
    <circle cx="160" cy="98" r="4" fill="#fff"/><circle cx="194" cy="92" r="4" fill="#fff"/><circle cx="228" cy="98" r="4" fill="#fff"/>
    ${brows[m.brow]}
    <!-- глаза разного размера -->
    <circle cx="168" cy="162" r="24" fill="#fff" ${S4}/>
    <circle cx="${168 + m.lp[0]}" cy="${162 + m.lp[1]}" r="${pr}" fill="${C.ink}"/>
    <circle cx="230" cy="160" r="18" fill="#fff" ${S4}/>
    <circle cx="${230 + m.rp[0]}" cy="${160 + m.rp[1]}" r="${pr * 0.85}" fill="${C.ink}"/>
    ${lids}
    <!-- нос-крючок -->
    <path d="M 200 168 C 214 186 246 200 238 214 C 232 222 214 216 204 210" fill="${C.skin}" ${S}/>
    ${mouths[m.mouth]}
    ${sweat}
  </g>`;
}

// ---------- ШПИНДЕЛЬ: в полный рост ----------
function spindelFull(mood = 'joy', hmood = 'sneer') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="40 -70 460 880" width="460" height="880">
  <!-- ноги -->
  <path d="M 166 560 L 160 748 L 186 748 L 194 560 Z" fill="${C.pants}" ${S}/>
  <path d="M 208 560 L 216 748 L 242 748 L 236 560 Z" fill="${C.pants}" ${S}/>
  <!-- левая ступня: носок + пушистый тапок -->
  <path d="M 114 772 Q 112 742 160 742 L 190 742 Q 198 772 186 780 L 122 782 Q 112 780 114 772 Z" fill="${C.slipper}" ${S}/>
  <path d="M 120 752 q 8 -8 16 0 q 8 -8 16 0 q 8 -8 16 0" fill="none" stroke="#fff" stroke-width="4"/>
  <!-- правая ступня: босая -->
  <path d="M 214 744 L 244 744 Q 290 750 292 772 Q 290 782 270 782 L 218 782 Q 210 770 214 744 Z" fill="${C.skin}" ${S}/>
  ${[0, 1, 2, 3, 4].map(i => `<circle cx="${290 - i * 9}" cy="${758 - (i === 0 ? 0 : 2)}" r="${i === 0 ? 7 : 5}" fill="${C.skin}" ${S4}/>`).join('')}
  <!-- шея -->
  <rect x="188" y="280" width="24" height="30" fill="${C.skin}" ${S}/>
  <!-- рубашка и галстук -->
  <path d="M 160 304 L 240 304 L 236 520 L 164 520 Z" fill="${C.shirt}" ${S}/>
  <path d="M 192 306 L 208 306 L 214 330 L 222 430 L 200 456 L 180 432 L 188 330 Z" fill="${C.tie}" ${S4} transform="rotate(8 200 380)"/>
  <!-- халат -->
  <path d="M 140 300 L 188 300 L 176 420 L 168 580 L 114 584 L 124 420 Z" fill="${C.coat}" ${S}/>
  <path d="M 260 300 L 212 300 L 224 420 L 232 580 L 290 584 L 278 420 Z" fill="${C.coat}" ${S}/>
  <!-- лацканы -->
  <path d="M 188 300 L 168 360 L 156 316 Z" fill="${C.coatShade}" ${S4}/>
  <path d="M 212 300 L 232 360 L 244 316 Z" fill="${C.coatShade}" ${S4}/>
  <!-- прожжённые дыры -->
  <path d="M 134 492 l 10 -8 l 8 6 l 10 -4 l -2 12 l 8 8 l -14 2 l -6 8 l -8 -10 l -10 -2 Z" fill="${C.burn}" ${S4}/>
  <path d="M 252 532 l 8 -6 l 6 8 l 10 0 l -6 10 l 4 10 l -12 -4 l -8 6 l 0 -12 Z" fill="${C.burn}" ${S4}/>
  <!-- карман с пробирками -->
  <rect x="238" y="400" width="34" height="34" fill="${C.coatShade}" ${S4}/>
  <rect x="244" y="380" width="8" height="30" rx="4" fill="${C.lensG}" ${S4}/>
  <rect x="256" y="374" width="8" height="36" rx="4" fill="${C.lensR}" ${S4}/>
  <!-- левая рука (опущена, держит колбу) -->
  <path d="M 142 304 Q 112 330 104 420 L 96 520 L 126 524 L 136 420 L 160 330 Z" fill="${C.coat}" ${S}/>
  <circle cx="110" cy="536" r="16" fill="${C.skin}" ${S}/>
  <path d="M 100 548 L 92 600 Q 110 616 130 600 L 120 548 Z" fill="#B4F5D2" ${S4}/>
  <path d="M 96 584 Q 110 594 126 584 L 128 600 Q 110 614 94 600 Z" fill="${C.lensG}"/>
  <!-- правая рука (поднята, на ней Гектор) -->
  <path d="M 258 304 Q 300 300 330 240 L 352 200 L 326 186 L 304 226 L 244 320 Z" fill="${C.coat}" ${S}/>
  <g transform="translate(346 196) rotate(18) scale(0.9)">${hectorParts(hmood)}</g>
  <!-- голова -->
  ${spindelHead(mood)}
</svg>`;
}

function spindelHeadSVG(mood) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="80 -10 240 310" width="240" height="310">${spindelHead(mood)}</svg>`;
}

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
<div class="sub">Лист персонажей · эскизы v1 · плоская 2D-«вырезная» анимация</div>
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
        <div><b>Силуэт:</b> длинный и тощий, лысина с клоком-антенной (искрит, когда осеняет идея), гогглы с тремя линзами, глаза разного размера, нос-крючок.</div>
        <div><b>Фишки:</b> прожжённый горчичный халат, пробирки в кармане, одна нога в розовом тапке, вторая босая — носок с неё живёт на руке.</div>
      </div>
    </div>
    <div class="card">
      <h2>Гектор <small>эмоции</small></h2>
      <div class="row">
        <div class="em">${inline('hector_sneer.svg')}<b>Презрение</b><i>базовое состояние</i></div>
        <div class="em">${inline('hector_smug.svg')}<b>Подкол</b><i>«Как в браке»</i></div>
        <div class="em">${inline('hector_rage.svg')}<b>Ярость</b><i>«Парис!!!»</i></div>
        <div class="em">${inline('hector_tragic.svg')}<b>Трагедия</b><i>«Я сражался под Троей…»</i></div>
      </div>
      <div class="info">
        <div><b>Образ:</b> серый носок с бордовыми полосами, приклеенные глаза разного размера, полуприкрытые веки — вечное презрение.</div>
        <div><b>Фишка:</b> «шлем героя Трои» — красный плюмаж из зубной щётки, приклеенный на макушку.</div>
      </div>
      <div class="pal">${Object.entries({ Халат: C.coat, Рубашка: C.shirt, Галстук: C.tie, Брюки: C.pants, Кожа: C.skin, Носок: C.sock, Полосы: C.stripe, Плюмаж: C.plume, Контур: C.ink }).map(([k, v]) => `<span class="sw"><i style="background:${v}"></i>${k} ${v}</span>`).join('')}</div>
    </div>
  </div>
</div></div></body></html>`;
fs.writeFileSync(path.join(__dirname, 'sheet.html'), sheet);
console.log('ok', Object.keys(files).length, 'svg');
