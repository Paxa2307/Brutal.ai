// Вставки байки №1 «Как меня похитили инопланетяне». Каждая: (lt — время с появления, t — время серии) -> SVG 900x620
/* global CW, CH, S, S4, INK, C, TL, clamp, lerp, easeInOut, esc, head, label, heart, bubble, spindelHead, hectorParts */

const F = 'font-family="Rubik, sans-serif"';
const lineStart = pred => { const l = TL.lines.find(pred); return l ? l.start : 1e9; };

// «плёнка воспоминаний»: сепия, виньетка, царапины
function retro(lt, inner, tag) {
  const flick = 0.04 * Math.sin(lt * 37) + 0.03 * Math.sin(lt * 53);
  let scratches = '';
  for (let i = 0; i < 3; i++) {
    const x = (Math.floor(lt * 12) * 97 + i * 311) % CW;
    scratches += `<path d="M ${x} 0 L ${x + 6} ${CH}" stroke="#fff" stroke-width="2" opacity="0.18"/>`;
  }
  return `
    <defs>
      <clipPath id="cardclip"><rect width="${CW}" height="${CH}" rx="28"/></clipPath>
      <radialGradient id="vig" cx="0.5" cy="0.5" r="0.75"><stop offset="0.6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#2B1B0E" stop-opacity="0.55"/></radialGradient>
    </defs>
    <g clip-path="url(#cardclip)">
      ${inner}
      <rect width="${CW}" height="${CH}" fill="#C8A16A" opacity="${0.16 + flick}" style="mix-blend-mode:multiply"/>
      <rect width="${CW}" height="${CH}" fill="url(#vig)"/>
      ${scratches}
    </g>
    <rect width="${CW}" height="${CH}" rx="28" fill="none" ${S}/>
    ${label(tag, '#F2D9A0')}`;
}

function stars(n, seed = 1) {
  let s = '', r = seed;
  const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < n; i++) s += `<circle cx="${rnd() * CW}" cy="${rnd() * CH * 0.7}" r="${1 + rnd() * 2.5}" fill="#fff" opacity="${0.4 + rnd() * 0.6}"/>`;
  return s;
}

function alien(x, y, sc, o = {}) {
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <path d="M -70 260 Q -70 150 0 140 Q 70 150 70 260 Z" fill="#8FD18B" ${S}/>
    <rect x="-14" y="110" width="28" height="40" fill="#8FD18B" ${S}/>
    <path d="M -6 -110 Q -20 -150 -40 -160 M 6 -110 Q 20 -150 40 -160" fill="none" ${S}/>
    <circle cx="-40" cy="-162" r="10" fill="#FFD23F" ${S4}/><circle cx="40" cy="-162" r="10" fill="#FFD23F" ${S4}/>
    <path d="M 0 -120 C 90 -120 110 -20 70 50 C 50 100 20 124 0 124 C -20 124 -50 100 -70 50 C -110 -20 -90 -120 0 -120 Z" fill="#8FD18B" ${S}/>
    <ellipse cx="-38" cy="10" rx="30" ry="44" fill="${INK}" transform="rotate(-25 -38 10)"/>
    <ellipse cx="38" cy="10" rx="30" ry="44" fill="${INK}" transform="rotate(25 38 10)"/>
    <circle cx="-46" cy="-6" r="8" fill="#fff"/><circle cx="30" cy="-6" r="8" fill="#fff"/>
    ${o.smile ? `<path d="M -20 86 Q 0 100 20 86" fill="none" ${S4}/>` : `<path d="M -12 90 L 12 90" ${S4}/>`}
  </g>`;
}

function captainFig(x, y, sc, lt) {
  const sway = Math.sin(lt * 2.4) * 6;
  const arm = (ax, ay, rot, glass) => `<g transform="translate(${ax} ${ay}) rotate(${rot})">
      <path d="M 0 0 Q 50 -10 90 -40" fill="none" stroke="${INK}" stroke-width="30" stroke-linecap="round"/>
      <path d="M 0 0 Q 50 -10 90 -40" fill="none" stroke="#6FD3A0" stroke-width="20" stroke-linecap="round"/>
      ${glass ? `<g transform="translate(96 -50)"><path d="M -18 -40 L 18 -40 L 10 0 L -10 0 Z" fill="#E9F6FF" fill-opacity="0.8" ${S4}/><path d="M -14 -24 L 14 -24 L 10 0 L -10 0 Z" fill="#E8D27A"/><path d="M 0 0 L 0 22 M -12 22 L 12 22" ${S4}/></g>` : ''}
    </g>`;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    ${arm(-50, 190, 180 + 20 + sway, true)}${arm(-50, 240, 180 - 15 - sway, false)}
    ${arm(50, 190, -20 - sway, true)}${arm(50, 240, 15 + sway, false)}
    <path d="M -80 420 Q -90 230 -55 160 L 55 160 Q 90 230 80 420 Z" fill="#7B2FBE" ${S}/>
    <path d="M -55 160 L 0 240 L 55 160" fill="#5A1F8F" ${S4}/>
    <rect x="-16" y="120" width="32" height="44" fill="#6FD3A0" ${S}/>
    ${[-70, -40, 40, 70].map((hx, i) => `<path d="M ${hx} -40 Q ${hx * 1.8} ${40 + i * 10} ${hx * 1.3 + Math.sin(lt * 3 + i) * 10} 150" fill="none" stroke="${INK}" stroke-width="26" stroke-linecap="round"/><path d="M ${hx} -40 Q ${hx * 1.8} ${40 + i * 10} ${hx * 1.3 + Math.sin(lt * 3 + i) * 10} 150" fill="none" stroke="#3FA37A" stroke-width="16" stroke-linecap="round"/>`).join('')}
    <ellipse cx="0" cy="20" rx="78" ry="104" fill="#6FD3A0" ${S}/>
    <ellipse cx="-30" cy="6" rx="22" ry="30" fill="${INK}"/><ellipse cx="30" cy="6" rx="22" ry="30" fill="${INK}"/>
    <circle cx="-36" cy="-4" r="6" fill="#fff"/><circle cx="24" cy="-4" r="6" fill="#fff"/>
    <path d="M -54 -22 l -14 -14 M -46 -28 l -6 -16 M 54 -22 l 14 -14 M 46 -28 l 6 -16" ${S4}/>
    <path d="M -24 70 Q 0 58 24 70 Q 0 92 -24 70 Z" fill="#E0245E" ${S4}/>
    <path d="M 0 -84 Q -10 -130 -40 -140 M 0 -84 Q 14 -134 44 -136" fill="none" ${S}/>
    ${heart(-40, -142, 0.7)}${heart(44, -138, 0.7)}
  </g>`;
}

function cow(x, y, sc) {
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <rect x="-90" y="-50" width="180" height="100" rx="40" fill="#fff" ${S}/>
    <path d="M -40 -50 q 20 30 0 60 q -30 -10 -20 -60 Z M 30 -10 q 30 0 30 30 q -30 10 -40 -10 Z" fill="${INK}"/>
    ${[-70, -30, 30, 70].map(lx => `<rect x="${lx - 8}" y="40" width="16" height="50" fill="#fff" ${S4}/>`).join('')}
    <g transform="translate(-100 -40)">
      <rect x="-50" y="-30" width="80" height="70" rx="26" fill="#fff" ${S}/>
      <rect x="-56" y="10" width="60" height="34" rx="16" fill="#F4A7B9" ${S4}/>
      <circle cx="-38" cy="27" r="4" fill="${INK}"/><circle cx="-18" cy="27" r="4" fill="${INK}"/>
      <circle cx="-30" cy="-6" r="7" fill="${INK}"/><circle cx="6" cy="-6" r="7" fill="${INK}"/>
      <path d="M -44 -30 l -10 -20 M 20 -30 l 10 -20" ${S}/>
    </g>
  </g>`;
}

function saucer(x, y, sc, tilt = 0, t = 0) {
  return `<g transform="translate(${x} ${y}) rotate(${tilt}) scale(${sc})">
    <ellipse cx="0" cy="-30" rx="70" ry="60" fill="#BEE6FF" fill-opacity="0.85" ${S}/>
    ${alien(0, -40, 0.28, { smile: true })}
    <ellipse cx="0" cy="0" rx="190" ry="48" fill="#A9B2C3" ${S}/>
    <ellipse cx="0" cy="-8" rx="150" ry="22" fill="#C9D0DD"/>
    ${[-140, -90, -40, 10, 60, 110, 150].map((lx, i) => `<circle cx="${lx}" cy="${10 + Math.abs(lx) * -0.05}" r="10" fill="${(Math.floor(t * 6) + i) % 3 === 0 ? '#FFD23F' : '#5CFF9D'}" ${S4}/>`).join('')}
  </g>`;
}

const CARDS = {
  hook: (lt, t) => `
    <rect width="${CW}" height="${CH}" rx="28" fill="#FFD23F" ${S}/>
    <text x="450" y="96" text-anchor="middle" ${F} font-weight="800" font-size="40" fill="${INK}">БАЙКИ ДОКТОРА ШПИНДЕЛЯ</text>
    <text x="450" y="230" text-anchor="middle" ${F} font-weight="900" font-size="104" fill="${INK}">КАК МЕНЯ</text>
    <text x="450" y="350" text-anchor="middle" ${F} font-weight="900" font-size="104" fill="${INK}">ПОХИТИЛИ</text>
    <text x="450" y="478" text-anchor="middle" ${F} font-weight="900" font-size="92" fill="#2E8B57" stroke="${INK}" stroke-width="6" paint-order="stroke">ИНОПЛАНЕТЯНЕ</text>
    <g transform="translate(450 ${560 + Math.sin(lt * 3) * 8})">${saucer(0, 0, 0.42, Math.sin(lt * 2) * 6, lt)}</g>`,

  young: (lt, t) => {
    // гэг: когда Гектор говорит «ты родился с лысиной», парик слетает
    const fall = clamp((t - lineStart(l => l.stamp === 'ЛОЖЬ') - 0.3) / 0.6);
    const hairY = fall * 700, hairR = fall * 50;
    const inner = `
      <rect width="${CW}" height="${CH}" fill="#2C3E5C"/>${stars(40, 3)}
      <rect x="0" y="470" width="${CW}" height="150" fill="#3D5A3A"/>
      <path d="M 560 470 L 560 340 L 660 270 L 760 340 L 760 470 Z" fill="#7A4E2D" ${S}/>
      <rect x="490" y="360" width="380" height="60" fill="#E9D8B4" ${S4} transform="rotate(-3 680 390)"/>
      <text x="680" y="400" text-anchor="middle" ${F} font-weight="900" font-size="30" fill="${INK}" transform="rotate(-3 680 390)">КОЛХОЗ «СВЕТЛЫЙ ПУТЬ»</text>
      <g transform="translate(260 340) scale(0.95) translate(-200 -180)">
        ${spindelHead('joy', { clean: true, uid: 'yg' })}
        <g transform="translate(${hairR * 3} ${hairY}) rotate(${hairR * 5} 200 100)">
          <path d="M 124 176 C 100 60 170 20 236 40 C 312 30 316 100 278 176 C 272 128 246 104 204 104 C 160 104 134 128 124 176 Z" fill="#3A2416" ${S}/>
          <path d="M 168 60 C 200 30 260 34 280 70" fill="none" stroke="#5A3A22" stroke-width="8" stroke-linecap="round"/>
        </g>
      </g>`;
    return retro(lt, inner, 'ВОСПОМИНАНИЕ · 1987');
  },

  still: (lt, t) => {
    let bubbles = '';
    for (let i = 0; i < 7; i++) {
      const y = 300 - ((lt * 80 + i * 40) % 160);
      bubbles += `<circle cx="${250 + Math.sin(lt * 4 + i) * 20}" cy="${y}" r="${6 + (i % 3) * 3}" fill="#fff" opacity="0.6"/>`;
    }
    const inner = `
      <rect width="${CW}" height="${CH}" fill="#3B2A1E"/>
      <rect x="0" y="500" width="${CW}" height="120" fill="#5A4030"/>
      <path d="M 170 500 l 20 -60 l 20 50 l 16 -70 l 20 80 l 18 -40 l 16 40 Z" fill="#FF8A3D" ${S4} opacity="${0.8 + 0.2 * Math.sin(lt * 20)}"/>
      <ellipse cx="250" cy="380" rx="120" ry="110" fill="#C87533" ${S}/>
      <rect x="230" y="230" width="40" height="60" fill="#C87533" ${S}/>
      ${bubbles}
      <path d="M 260 240 Q 420 160 470 300" fill="none" stroke="${INK}" stroke-width="22"/>
      <path d="M 260 240 Q 420 160 470 300" fill="none" stroke="#D99550" stroke-width="12"/>
      ${[0, 1, 2, 3].map(i => `<ellipse cx="490" cy="${300 + i * 30}" rx="40" ry="12" fill="none" stroke="${INK}" stroke-width="12"/><ellipse cx="490" cy="${300 + i * 30}" rx="40" ry="12" fill="none" stroke="#D99550" stroke-width="6"/>`).join('')}
      <g transform="translate(680 330)">
        <rect x="-80" y="-40" width="160" height="210" rx="20" fill="#DFF3FF" fill-opacity="0.5" ${S}/>
        <rect x="-74" y="40" width="148" height="124" rx="14" fill="#F3E7B0" fill-opacity="0.9"/>
        <rect x="-60" y="60" width="120" height="70" fill="#fff" ${S4}/>
        <text x="0" y="110" text-anchor="middle" ${F} font-weight="900" font-size="46" fill="#C0392B">96°</text>
      </g>
      <path d="M 520 400 Q 600 410 610 330" fill="none" stroke="${INK}" stroke-width="8"/>
      <circle cx="${612}" cy="${336 + (lt * 120) % 30}" r="7" fill="#F3E7B0" ${S4}/>`;
    return retro(lt, inner, 'АППАРАТ · 1987');
  },

  boot: (lt, t) => {
    const blink = (lt % 2.6) < 0.12;
    const inner = `
      <rect width="${CW}" height="${CH}" fill="#0E0B10"/>
      <path d="M 0 0 L ${CW} 0 L ${CW} 140 Q 450 260 0 140 Z" fill="#E2B48A" ${S}/>
      <path d="M 300 150 q 40 -20 80 4 M 500 160 q 30 -16 70 0" fill="none" stroke="#B9835A" stroke-width="6"/>
      <g transform="translate(270 400)">
        ${blink ? `<path d="M -50 0 L -10 0 M 30 -4 L 60 -4" ${S}/>` : `
        <ellipse cx="-30" cy="0" rx="26" ry="18" fill="#fff"/><ellipse cx="44" cy="-4" rx="18" ry="14" fill="#fff"/>
        <circle cx="-26" cy="4" r="8" fill="${INK}"/><circle cx="46" cy="0" r="6" fill="${INK}"/>
        <path d="M -60 -26 L -6 -14 M 26 -20 L 66 -30" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`}
      </g>
      <g transform="translate(640 470)">
        <path d="M -90 60 Q -100 -40 -40 -60 Q 0 -100 50 -60 Q 110 -40 90 60 Z" fill="#9BCB3C" ${S}/>
        ${[[-50, -20, 14], [10, -40, 10], [50, 0, 16], [-10, 20, 9]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#7FAE2A"/>`).join('')}
        <circle cx="-24" cy="10" r="8" fill="${INK}"/><circle cx="24" cy="10" r="8" fill="${INK}"/>
        <path d="M -20 34 Q 0 48 20 34" fill="none" ${S4}/>
        <path d="M 70 -10 l 40 -30" ${S}/><path d="M 98 -52 l 24 -10 l -6 22" fill="none" ${S4}/>
      </g>
      <text x="640" y="380" text-anchor="middle" ${F} font-weight="800" font-size="30" fill="#9BCB3C">ГРИБОК</text>`;
    return retro(lt, inner, 'ВНУТРИ САПОГА · 1987–1990');
  },

  ufo: (lt, t) => {
    const rise = clamp(lt / 4);
    const inner = `
      <rect width="${CW}" height="${CH}" fill="#16203A"/>${stars(70, 7)}
      <rect x="0" y="500" width="${CW}" height="120" fill="#2D3D2A"/>
      <path d="M 640 500 L 640 400 L 720 350 L 800 400 L 800 500 Z" fill="#4A3424" ${S}/>
      <path d="M 450 150 L 300 520 L 600 520 Z" fill="#FFF3A8" opacity="${0.35 + 0.1 * Math.sin(lt * 10)}"/>
      ${saucer(450, 140 + Math.sin(lt * 2) * 6, 0.8, Math.sin(lt * 1.5) * 3, lt)}
      <g transform="translate(450 ${lerp(470, 230, easeInOut(rise))}) rotate(${Math.sin(lt * 3) * 15})">
        <rect x="-26" y="10" width="52" height="70" rx="10" fill="${C.coat}" ${S4}/>
        <rect x="-22" y="76" width="14" height="40" fill="${C.pants}" ${S4}/><rect x="8" y="76" width="14" height="40" fill="${C.pants}" ${S4}/>
        <path d="M -26 20 l -30 -30 M 26 20 l 30 -30" ${S}/>
        ${head('shock', 0, -20, 0.34, { uid: 'uf' })}
      </g>`;
    return retro(lt, inner, 'ТОЙ ЖЕ НОЧЬЮ');
  },

  probe: (lt, t) => {
    const inner = `
      <rect width="${CW}" height="${CH}" fill="#2A3346"/>
      <path d="M 0 520 L ${CW} 520" stroke="#556" stroke-width="6"/>
      ${[100, 260, 640, 800].map(x => `<circle cx="${x}" cy="120" r="24" fill="#5CFF9D" opacity="0.5"/>`).join('')}
      ${alien(250, 290, 0.95)}
      <g transform="translate(400 ${330 + Math.sin(lt * 5) * 6}) rotate(-20)">
        <rect x="0" y="-12" width="200" height="24" rx="12" fill="#C9D0DD" ${S}/>
        <circle cx="206" cy="0" r="18" fill="#5CFF9D" ${S}/>
        <path d="M 240 -10 l 20 -14 M 244 6 l 26 0 M 240 20 l 20 14" stroke="#5CFF9D" stroke-width="5"/>
      </g>
      <rect x="380" y="210" width="440" height="120" fill="${INK}" transform="rotate(-4 600 270)"/>
      <text x="600" y="292" text-anchor="middle" ${F} font-weight="900" font-size="70" fill="#fff" transform="rotate(-4 600 270)">ЦЕНЗУРА</text>`;
    return retro(lt, inner, 'МЕДОСМОТР');
  },

  captain: (lt, t) => {
    let hearts = '';
    for (let i = 0; i < 5; i++) hearts += heart(120 + i * 170, 560 - ((lt * 70 + i * 120) % 520), 1 + (i % 2) * 0.4);
    const inner = `
      <rect width="${CW}" height="${CH}" fill="#3A1F4E"/>${stars(40, 11)}
      ${hearts}
      ${captainFig(450, 170, 0.92, lt)}`;
    return retro(lt, inner, 'КАПИТАН КОРАБЛЯ');
  },

  number: (lt, t) => {
    const inner = `
      <rect width="${CW}" height="${CH}" fill="#4A3A5E"/>
      <g transform="translate(120 70) rotate(-4)">
        <rect width="420" height="440" fill="#FFF8EC" ${S}/>
        <text x="40" y="90" ${F} font-weight="700" font-size="44" fill="#7B2FBE">Позвони мне ;)</text>
        <text x="40" y="190" ${F} font-weight="800" font-size="34" fill="${INK}">α 17ч 45м 40с</text>
        <text x="40" y="250" ${F} font-weight="800" font-size="34" fill="${INK}">δ −29° 00′ 28″</text>
        <path d="M 120 340 q 30 -40 60 0 q 30 -40 60 0" fill="none" stroke="#E0245E" stroke-width="8"/>
        <path d="M 150 360 q 40 30 80 0 q -40 50 -80 0 Z" fill="#E0245E" opacity="0.8"/>
      </g>
      <g transform="translate(700 300) rotate(${lt * 60})">
        <circle r="120" fill="${INK}"/>
        ${[0, 1, 2, 3].map(i => `<path d="M 0 0 m -${110 - i * 20} 0 a ${110 - i * 20} ${110 - i * 20} 0 0 1 ${220 - i * 40} 0" fill="none" stroke="#FF8A3D" stroke-width="${8 - i}" opacity="${0.9 - i * 0.2}" transform="rotate(${i * 50})"/>`).join('')}
        <circle r="44" fill="#000"/>
      </g>`;
    return retro(lt, inner, 'УТРОМ');
  },

  crash: (lt, t) => {
    let smoke = '';
    for (let i = 0; i < 5; i++) {
      const y = 260 - ((lt * 50 + i * 40) % 200);
      smoke += `<circle cx="${540 + Math.sin(lt * 2 + i) * 30}" cy="${y}" r="${30 + i * 6}" fill="#777" opacity="${0.5 - i * 0.07}"/>`;
    }
    const inner = `
      <rect width="${CW}" height="${CH}" fill="#E8C98A"/>
      <rect x="0" y="480" width="${CW}" height="140" fill="#8BAA5A"/>
      <path d="M 330 480 L 330 320 L 520 220 L 720 320 L 720 480 Z" fill="#8B4A2B" ${S}/>
      <rect x="470" y="380" width="100" height="100" fill="#5A2E1A" ${S4}/>
      ${smoke}
      ${saucer(560, 260, 0.6, 28, lt)}
      ${cow(220, 470, 0.8)}
      ${bubble(40, 170, 220, 120, 'МУУ?!', 52)}`;
    return retro(lt, inner, 'НА СЛЕДУЮЩЕЕ УТРО');
  },

  sock: (lt, t) => {
    const inner = `
      <rect width="${CW}" height="${CH}" fill="#0F1630"/>${stars(90, 21)}
      <circle cx="760" cy="120" r="60" fill="#E8C98A" opacity="0.8"/>
      <g transform="translate(450 ${470 + Math.sin(lt * 1.6) * 16}) rotate(${Math.sin(lt * 1.2) * 12}) scale(1.05)">
        ${hectorParts('smug', { uid: 'bro' })}
        <circle cx="5" cy="-150" r="150" fill="#BEE6FF" fill-opacity="0.25" stroke="#fff" stroke-width="6"/>
        <path d="M -80 -240 q 30 -30 70 -30" fill="none" stroke="#fff" stroke-width="8" opacity="0.7" stroke-linecap="round"/>
      </g>
      <text x="450" y="600" text-anchor="middle" ${F} font-weight="900" font-size="40" fill="#fff">ПРАВЫЙ НОСОК · ОРБИТА</text>`;
    return retro(lt, inner, 'ТВОЙ БРАТ');
  },

  end: (lt, t) => `
    <rect width="${CW}" height="${CH}" rx="28" fill="#FFD23F" ${S}/>
    <text x="450" y="200" text-anchor="middle" ${F} font-weight="900" font-size="118" fill="${INK}">ПОДПИШИСЬ</text>
    <text x="450" y="300" text-anchor="middle" ${F} font-weight="800" font-size="44" fill="${INK}">Следующая байка — скоро.</text>
    <text x="450" y="360" text-anchor="middle" ${F} font-weight="800" font-size="44" fill="${INK}">Если Шпиндель выживет.</text>
    <g transform="translate(450 590) scale(0.55)">${hectorParts('rage', { uid: 'end2' })}</g>`,
};
