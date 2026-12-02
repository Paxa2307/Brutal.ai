// Генератор персонажей: доктор Шпиндель и носок Гектор.
// Запуск: node build.js  -> создаёт SVG-файлы и sheet.html
const fs = require('fs');
const path = require('path');

const C = {
  ink: '#1E1A2E',
  skin: '#E8B88E',
  skinShade: '#D99E78',
  coat: '#C9A040',
  coatShade: '#A68230',
  burn: '#5A3E2B',
  shirt: '#2F6F73',
  tie: '#C0392B',
  pants: '#3B3355',
  hair: '#EDEBF2',
  spark: '#FFE14D',
  slipper: '#F28DB2',
  sock: '#9A9EA6',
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
  // взгляд всегда злой и высокомерный: косые тяжёлые веки (внутренний угол ниже),
  // брови «домиком наоборот», зрачки смотрят свысока вниз/вбок
  // ok/ik — высота века у внешнего/внутреннего угла (доля радиуса, + выше центра)
  const eyes = {
    sneer:  { l: { r: 17, px: 5, py: 6 },  r: { r: 12, px: 3, py: 4 },  ok: 0.15, ik: -0.4, bt: 10 },
    smug:   { l: { r: 17, px: 7, py: 5 },  r: { r: 12, px: 5, py: 4 },  ok: 0.05, ik: -0.5, bt: 8 },
    rage:   { l: { r: 19, px: 2, py: 3 },  r: { r: 14, px: -2, py: 3 }, ok: 0.75, ik: 0.0,  bt: 14, tiny: true },
    tragic: { l: { r: 17, px: -3, py: 6 }, r: { r: 12, px: -2, py: 4 }, ok: 0.45, ik: -0.1, bt: 9, tear: true },
  }[mood];
  const mouth = {
    sneer:  `<path d="M -32 -122 Q -6 -118 26 -134" fill="none" ${S4}/><path d="M 22 -136 l 8 -6" ${S4}/>`,
    smug:   `<path d="M -32 -130 Q 0 -114 30 -136" fill="none" ${S4}/><path d="M 24 -140 l 10 -4" ${S4}/>`,
    rage:   `<path d="M -30 -116 Q 0 -150 30 -116 Z" fill="${C.ink}" ${S4}/><path d="M -18 -126 l 6 6 l 6 -7 l 6 6 l 6 -6 l 6 6" fill="none" stroke="#fff" stroke-width="3"/>`,
    tragic: `<path d="M -26 -114 Q 0 -134 26 -114" fill="none" ${S4}/>`,
  }[mood];

  // side: -1 левый глаз (внутренний угол справа), +1 правый (внутренний угол слева)
  const eye = (cx, cy, e, side, id) => {
    const outerX = cx + side * (e.r + 4), innerX = cx - side * (e.r + 4);
    const oy = cy - e.r * eyes.ok, iy = cy - e.r * eyes.ik;
    const pr = e.r * (eyes.tiny ? 0.26 : 0.38);
    const browOff = eyes.bt;
    return `
    <clipPath id="hc-${id}"><circle cx="${cx}" cy="${cy}" r="${e.r}"/></clipPath>
    <circle cx="${cx}" cy="${cy}" r="${e.r}" fill="#fff"/>
    <circle cx="${cx + e.px}" cy="${cy + e.py}" r="${pr}" fill="${C.ink}"/>
    <circle cx="${cx + e.px - 1.5}" cy="${cy + e.py - 1.5}" r="${pr * 0.3}" fill="#fff"/>
    <path d="M ${outerX} ${cy - e.r - 6} L ${innerX} ${cy - e.r - 6} L ${innerX} ${iy} L ${outerX} ${oy} Z"
      fill="${C.sockShade}" clip-path="url(#hc-${id})"/>
    <path d="M ${outerX} ${oy} L ${innerX} ${iy}" stroke="${C.ink}" stroke-width="4" clip-path="url(#hc-${id})"/>
    <circle cx="${cx}" cy="${cy}" r="${e.r}" fill="none" ${S4}/>
    <path d="M ${outerX + side * 4} ${oy - browOff - 4} L ${innerX - side * 2} ${iy - browOff + 2}"
      stroke="${C.ink}" stroke-width="${eyes.tiny ? 9 : 7}" stroke-linecap="round"/>`;
  };
  const tear = eyes.tear
    ? `<path d="M -30 -158 q -6 14 0 20 q 6 -6 0 -20 Z" fill="#8EC5FF" stroke="${C.ink}" stroke-width="3"/>` : '';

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
    <!-- пятна и потёртости -->
    <g fill="#6B5A4A" opacity="0.45">
      <path d="M 20 -104 q 14 -8 24 4 q 2 14 -12 14 q -16 -2 -12 -18 Z"/>
      <circle cx="-30" cy="-212" r="6"/><circle cx="-36" cy="-100" r="4"/>
    </g>
    <!-- дырка с торчащей ниткой -->
    <ellipse cx="34" cy="-218" rx="9" ry="6" fill="${C.ink}"/>
    <path d="M 40 -220 q 14 -10 8 -24 q -4 -8 6 -14" fill="none" stroke="${C.sockShade}" stroke-width="3" stroke-linecap="round"/>
    <!-- штопка -->
    <path d="M -36 -104 l 16 8 M -36 -96 l 16 -8 M -28 -108 l 0 16" stroke="${C.stripe}" stroke-width="3" stroke-linecap="round"/>
    ${eye(-27, -176, eyes.l, -1, mood + 'L')}
    ${eye(22, -180, eyes.r, 1, mood + 'R')}
    ${tear}
    ${mouth}
  </g>`;
}

function hectorSVG(mood) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-110 -270 220 290" width="220" height="290">
  <g>${hectorParts(mood)}</g></svg>`;
}

// ---------- ШПИНДЕЛЬ: голова ----------
// mood: joy | shock | smug | panic
// детерминированный «рандом» для щетины и грязи
function rng(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

function stubble(uid) {
  const r = rng(7); let d = '';
  for (let i = 0; i < 260; i++) {
    const x = 140 + r() * 120, y = 196 + r() * 100;
    // только в зоне челюсти (эллипс), не на носу и не во рту
    const inJaw = ((x - 200) / 66) ** 2 + ((y - 214) / 80) ** 2 < 1 && y > 200;
    const inMouth = ((x - 200) / 56) ** 2 + ((y - 236) / 20) ** 2 < 1;
    const inNose = x > 196 && x < 244 && y < 222;
    if (inJaw && !inMouth && !inNose) d += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(1 + r() * 1.3).toFixed(1)}"/>`;
  }
  return `<g fill="#4A4258" opacity="0.75" clip-path="url(#headclip-${uid})">${d}</g>`;
}

function spindelHead(mood = 'joy') {
  const m = {
    joy:   { lp: [5, 3],  rp: [-4, -3], brow: 'up',   mouth: 'grin',  spark: true },
    shock: { lp: [0, 0],  rp: [0, 0],   brow: 'high', mouth: 'o',     spark: true, tiny: true },
    smug:  { lp: [7, 2],  rp: [7, 2],   brow: 'smug', mouth: 'smirk', spark: false, lid: true },
    panic: { lp: [-7, 5], rp: [6, -6],  brow: 'sad',  mouth: 'wobble', spark: true, sweat: true },
  }[mood];

  const pr = m.tiny ? 2.6 : 4.2; // крошечные зрачки = безумный взгляд
  const teeth = '#E6D58E';
  const mouths = {
    grin: `<path d="M 150 226 Q 200 284 254 218 Q 200 244 150 226 Z" fill="#5E1820" ${S}/>
           <path d="M 158 230 Q 200 246 248 222 L 246 234 Q 200 252 160 240 Z" fill="${teeth}" stroke="${C.ink}" stroke-width="3"/>
           <path d="M 186 240 l 0 10 M 214 238 l 0 10" stroke="${C.ink}" stroke-width="3"/>
           <rect x="198" y="238" width="10" height="12" fill="#5E1820"/>`,
    o:     `<ellipse cx="200" cy="244" rx="18" ry="26" fill="#5E1820" ${S}/>
           <path d="M 188 226 q 12 6 24 0 l -2 7 q -10 4 -20 0 Z" fill="${teeth}"/>`,
    smirk: `<path d="M 158 238 Q 210 250 252 218" fill="none" ${S}/><path d="M 246 222 l 8 6" ${S4}/>`,
    wobble:`<path d="M 156 242 q 12 -12 24 0 q 12 12 24 0 q 12 -12 24 0 q 6 6 12 0" fill="none" ${S}/>`,
  };
  const bw = `fill="none" stroke="#C9C3D1" stroke-width="13" stroke-linecap="round"`;
  const brows = {
    up:   `<path d="M 138 124 Q 158 104 190 122" ${bw}/><path d="M 212 116 Q 238 96 262 120" ${bw}/>`,
    high: `<path d="M 138 110 Q 160 90 190 106" ${bw}/><path d="M 212 106 Q 236 86 262 104" ${bw}/>`,
    smug: `<path d="M 138 132 L 190 130" ${bw}/><path d="M 212 124 Q 238 100 264 114" ${bw}/>`,
    sad:  `<path d="M 138 116 L 188 132" ${bw}/><path d="M 214 132 L 262 112" ${bw}/>`,
  };
  const lids = m.lid
    ? `<path d="M 142 160 A 26 26 0 0 1 194 160 Z" fill="${C.skin}" ${S4}/><path d="M 210 156 A 20 20 0 0 1 250 156 Z" fill="${C.skin}" ${S4}/>` : '';
  const sparks = m.spark
    ? `<g fill="${C.spark}" ${S4}>
        <path d="M 226 14 l 18 -8 l -6 14 l 18 -2 l -22 14 l 4 -10 Z"/>
        <path d="M 172 22 l -18 -10 l 4 14 l -16 2 l 22 10 l -2 -8 Z"/>
       </g>` : '';
  const sweat = m.sweat
    ? `<path d="M 270 120 q -10 20 0 28 q 10 -8 0 -28 Z" fill="#8EC5FF" ${S4}/>` : '';
  // глаз: красные прожилки + мешок
  const eye = (cx, cy, r, p) => `
    <path d="M ${cx - r} ${cy + r * 0.5} Q ${cx} ${cy + r * 1.75} ${cx + r} ${cy + r * 0.5}" fill="#B98A9E" opacity="0.55"/>
    <path d="M ${cx - r + 4} ${cy + r + 4} Q ${cx} ${cy + r * 1.5} ${cx + r - 4} ${cy + r + 4}" fill="none" stroke="${C.ink}" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="#FFF8E7" ${S4}/>
    <path d="M ${cx - r + 3} ${cy + 3} l 7 -2 l 4 3 M ${cx + r - 3} ${cy - 4} l -8 1 l -3 -4 M ${cx + r - 5} ${cy + 8} l -7 -3"
      fill="none" stroke="#D8424A" stroke-width="1.6" stroke-linecap="round"/>
    <circle cx="${cx + p[0]}" cy="${cy + p[1]}" r="${pr * (r / 24) + 1.5}" fill="${C.ink}"/>`;

  return `
  <g class="spindel-head">
    <!-- клок волос-антенна (грязно-седой) -->
    <path d="M 196 88 L 184 60 L 202 56 L 186 28 L 206 24 L 194 0 L 224 34 L 206 38 L 222 62 L 204 66 L 212 88 Z"
      fill="#D7D2DC" ${S}/>
    <path d="M 214 88 L 226 70 L 232 86 Z" fill="#D7D2DC" ${S4}/>
    ${sparks}
    <!-- уши -->
    <ellipse cx="128" cy="180" rx="16" ry="26" fill="${C.skin}" ${S}/>
    <ellipse cx="272" cy="180" rx="16" ry="26" fill="${C.skin}" ${S}/>
    <!-- седые клочья по бокам -->
    <path d="M 134 146 l -30 -12 l 12 16 l -28 2 l 26 12 l -20 12 l 26 2 l -14 14 l 30 -10 Z" fill="#D7D2DC" ${S4}/>
    <path d="M 266 146 l 30 -12 l -12 16 l 28 2 l -26 12 l 20 12 l -26 2 l 14 14 l -30 -10 Z" fill="#D7D2DC" ${S4}/>
    <!-- голова -->
    <path d="M 200 82 C 262 82 274 140 270 190 C 266 250 236 290 200 292 C 164 290 134 250 130 190 C 126 140 138 82 200 82 Z"
      fill="${C.skin}" ${S}/>
    <!-- тень щетины + щетина -->
    <path d="M 136 206 Q 150 270 200 290 Q 250 270 264 206 Q 250 230 236 226 Q 200 262 164 226 Q 150 230 136 206 Z" fill="#9E8A8E" opacity="0.45"/>
    <clipPath id="headclip-${mood}"><path d="M 200 82 C 262 82 274 140 270 190 C 266 250 236 290 200 292 C 164 290 134 250 130 190 C 126 140 138 82 200 82 Z"/></clipPath>
    ${stubble(mood)}
    <!-- морщины на лбу и лысине -->
    <g fill="none" stroke="${C.ink}" stroke-width="2.5" stroke-linecap="round" opacity="0.8">
      <path d="M 162 102 q 10 -4 20 0 q 10 4 20 0"/><path d="M 170 90 q 10 -3 20 0 q 8 3 16 0"/>
      <path d="M 218 100 q 10 -4 22 0"/>
      <path d="M 134 172 l -6 -4 M 136 182 l -8 0"/><path d="M 266 170 l 6 -4 M 264 180 l 8 0"/>
    </g>
    <!-- пластырь на лысине -->
    <g transform="rotate(-28 238 96)">
      <rect x="216" y="88" width="46" height="16" rx="6" fill="#E9C9A1" ${S4}/>
      <rect x="232" y="88" width="14" height="16" fill="#D3AE82"/>
    </g>
    <!-- грязь и сажа -->
    <g fill="#6B4E36" opacity="0.5">
      <path d="M 146 196 q 10 -8 18 2 q 4 10 -8 12 q -12 0 -10 -14 Z"/>
      <path d="M 240 118 q 8 -6 16 0 q 2 8 -6 10 q -10 0 -10 -10 Z"/>
      <circle cx="252" cy="206" r="5"/><circle cx="160" cy="128" r="3"/>
    </g>
    ${brows[m.brow]}
    <!-- глаза разного размера, налитые кровью -->
    ${eye(166, 162, 26, m.lp)}
    ${eye(232, 158, 19, m.rp)}
    ${lids}
    <!-- нос-крючок, покрасневший -->
    <path d="M 200 168 C 214 186 246 200 238 214 C 232 222 214 216 204 210" fill="${C.skin}" ${S}/>
    <ellipse cx="230" cy="208" rx="8" ry="5" fill="#D9776B" opacity="0.6"/>
    <!-- носогубные складки -->
    <path d="M 176 206 q -12 14 -14 30 M 248 214 q 8 10 6 22" fill="none" stroke="${C.ink}" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/>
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
  <path d="M 222 774 Q 254 770 286 776" fill="none" stroke="#6B4E36" stroke-width="8" opacity="0.5" stroke-linecap="round"/>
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
  <!-- пятна на халате и рубашке -->
  <g fill="#6B4E36" opacity="0.45">
    <path d="M 140 360 q 12 -10 22 2 q 4 14 -10 16 q -16 -2 -12 -18 Z"/>
    <path d="M 240 470 q 16 -6 20 8 q -2 14 -16 10 q -10 -6 -4 -18 Z"/>
    <circle cx="150" cy="440" r="7"/><circle cx="268" cy="356" r="5"/><circle cx="210" cy="480" r="9"/>
  </g>
  <path d="M 196 470 q 10 -8 20 0 q 4 10 -10 12 q -12 -2 -10 -12 Z" fill="#8A6A2E" opacity="0.6"/>
  <!-- рваный подол -->
  <path d="M 114 584 l 10 -12 l 8 14 l 10 -12 l 8 12 l 8 -10 l 10 10 Z" fill="${C.coat}" ${S4}/>
  <path d="M 232 580 l 10 12 l 8 -12 l 12 14 l 8 -12 l 10 12 l 10 -10 Z" fill="${C.coat}" ${S4}/>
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
