// Вставки байки №2 «Как меня завербовали КГБ, ЦРУ и Моссад». (lt — время с появления, t — время серии) -> SVG 900x620
/* global CW, CH, S, S4, INK, C, TL, clamp, lerp, easeInOut, easeOutBack, esc, head, label, heart, bubble, hectorParts */

const F = 'font-family="Rubik, sans-serif"';
const lineOf = pred => TL.lines.find(pred);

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

// Тостер-«детектор»: хромированный корпус, вилка-антенна, лампа
function toaster(x, y, sc, o = {}) {
  const lampOn = o.blink !== undefined ? o.blink : true;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <path d="M -10 -110 L -40 -200" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
    <path d="M -54 -230 L -48 -196 M -40 -234 L -38 -198 M -26 -236 L -28 -200" stroke="#BFC6D1" stroke-width="7" stroke-linecap="round"/>
    <path d="M -56 -200 L -20 -196" stroke="#BFC6D1" stroke-width="9" stroke-linecap="round"/>
    <rect x="-130" y="-110" width="260" height="170" rx="40" fill="#C9D0DD" ${S}/>
    <rect x="-112" y="-96" width="60" height="140" rx="26" fill="#E7ECF3" opacity="0.7"/>
    <rect x="-80" y="-116" width="64" height="14" rx="6" fill="${INK}"/>
    <rect x="16" y="-116" width="64" height="14" rx="6" fill="${INK}"/>
    ${o.toast !== undefined ? `<g transform="translate(-48 ${-120 - o.toast})"><rect x="-28" y="-60" width="56" height="70" rx="14" fill="#D9A15A" ${S4}/><rect x="-20" y="-52" width="40" height="54" rx="10" fill="#F0C98A"/></g>` : ''}
    <rect x="130" y="-40" width="26" height="60" rx="8" fill="#9AA3B2" ${S4}/>
    <circle cx="80" cy="20" r="16" fill="${lampOn ? '#FF3B3B' : '#6A2A2A'}" ${S4}/>
    ${lampOn ? '<circle cx="80" cy="20" r="30" fill="#FF3B3B" opacity="0.25"/>' : ''}
    <rect x="-90" y="0" width="120" height="40" rx="8" fill="#FFF4D6" ${S4}/>
    <text x="-30" y="30" text-anchor="middle" ${F} font-weight="900" font-size="28" fill="${INK}">${o.text || 'ДШ-1'}</text>
    <rect x="-110" y="60" width="40" height="14" fill="${INK}"/><rect x="70" y="60" width="40" height="14" fill="${INK}"/>
  </g>`;
}

// Бюст человека: голова + плечи. o: coat, hat(fedora|cap|towel), glasses, face(round), teeth, mustache, skin, tie, capText
function man(x, y, sc, o = {}) {
  const skin = o.skin || '#E8B88E';
  const coat = o.coat || '#6B6E78';
  const hr = o.face === 'round' ? 78 : 64;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    ${o.bare ? `<path d="M -120 260 Q -120 130 -40 116 L 40 116 Q 120 130 120 260 Z" fill="${skin}" ${S}/>
      <path d="M -60 170 q 10 10 20 0 M 40 170 q 10 10 20 0" fill="none" ${S4}/>`
    : `<path d="M -120 260 Q -120 130 -40 116 L 40 116 Q 120 130 120 260 Z" fill="${coat}" ${S}/>
      <path d="M -30 118 L 0 200 L 30 118 Z" fill="#F4F4F4" ${S4}/>
      ${o.tie ? `<path d="M -8 126 L 8 126 L 12 176 L 0 196 L -12 176 Z" fill="${o.tie}" ${S4}/>` : ''}
      <path d="M -40 116 L -8 220 L -70 150 Z M 40 116 L 8 220 L 70 150 Z" fill="${coat}" opacity="0.85" ${S4}/>`}
    <rect x="-18" y="80" width="36" height="44" fill="${skin}" ${S}/>
    <ellipse cx="0" cy="10" rx="${hr}" ry="${o.face === 'round' ? 72 : 80}" fill="${skin}" ${S}/>
    ${o.face === 'round' ? `<path d="M -40 -20 q 10 -12 20 0 M 20 -20 q 10 -12 20 0" fill="none" ${S4}/><circle cx="-38" cy="26" r="10" fill="#E39A8A" opacity="0.6"/><circle cx="38" cy="26" r="10" fill="#E39A8A" opacity="0.6"/>` : ''}
    <circle cx="-24" cy="4" r="7" fill="${INK}"/><circle cx="24" cy="4" r="7" fill="${INK}"/>
    ${o.glasses ? `<g fill="${o.glasses === 'dark' ? INK : 'none'}" ${S4}><circle cx="-26" cy="4" r="20"/><circle cx="26" cy="4" r="20"/></g><path d="M -6 4 L 6 4" ${S4}/>` : ''}
    <path d="M -6 20 q 10 14 2 24" fill="none" ${S4} stroke-width="3"/>
    ${o.mustache ? `<path d="M -36 52 Q -18 36 0 48 Q 18 36 36 52 Q 18 58 0 54 Q -18 58 -36 52 Z" fill="#4A3A30" ${S4}/>` : ''}
    ${o.teeth ? `<path d="M -36 50 Q 0 86 36 50 Z" fill="#fff" ${S4}/><path d="M -12 52 l 0 14 M 12 52 l 0 14" stroke="#ccc" stroke-width="2"/>
      <path d="M 44 34 l 8 -16 l 8 16 l 16 8 l -16 8 l -8 16 l -8 -16 l -16 -8 Z" fill="#FFF7B0" ${S4} stroke-width="2"/>` : (!o.mustache ? `<path d="M -16 56 L 16 56" ${S4}/>` : '')}
    ${o.hat === 'fedora' ? `<ellipse cx="0" cy="-50" rx="96" ry="18" fill="${o.hatColor || '#3A3D46'}" ${S}/><path d="M -58 -50 Q -60 -120 0 -116 Q 60 -120 58 -50 Z" fill="${o.hatColor || '#3A3D46'}" ${S}/><rect x="-58" y="-70" width="116" height="14" fill="#1E1A2E"/>` : ''}
    ${o.hat === 'cap' ? `<path d="M -66 -40 Q -66 -100 0 -100 Q 66 -100 66 -40 Z" fill="${o.hatColor || '#2F6F73'}" ${S}/><path d="M 40 -44 L 120 -36 L 116 -24 L 40 -30 Z" fill="${o.hatColor || '#2F6F73'}" ${S4}/>
      ${o.capText ? `<text x="0" y="-56" text-anchor="middle" ${F} font-weight="900" font-size="24" fill="#fff">${o.capText}</text>` : ''}` : ''}
    ${o.hat === 'towel' ? `<path d="M -70 -30 Q -80 -110 0 -110 Q 80 -110 70 -30 Q 0 -10 -70 -30 Z" fill="#F4F4F4" ${S}/><path d="M -60 -60 L 60 -64 M -56 -84 L 56 -88" stroke="#7FB3D5" stroke-width="8"/>` : ''}
    ${!o.hat && !o.bald ? `<path d="M -64 -10 Q -70 -90 0 -86 Q 70 -90 64 -10 Q 40 -60 0 -56 Q -40 -60 -64 -10 Z" fill="#4A3A30" ${S4}/>` : ''}
  </g>`;
}

function gun(x, y, rot, sc = 1) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${sc})">
    <path d="M -60 0 L 0 0" stroke="${INK}" stroke-width="26" stroke-linecap="round"/>
    <path d="M -60 0 L 0 0" stroke="#E8B88E" stroke-width="16" stroke-linecap="round"/>
    <rect x="0" y="-14" width="70" height="22" rx="4" fill="#2A2A33" ${S4}/>
    <rect x="4" y="4" width="20" height="34" rx="4" fill="#2A2A33" ${S4}/>
  </g>`;
}

const agents = {
  kgb: (x, y, sc) => man(x, y, sc, { coat: '#6B6E78', hat: 'fedora', hatColor: '#4A4D56', face: 'round', tie: '#8B2E2E' }),
  cia: (x, y, sc) => man(x, y, sc, { coat: '#2F6F73', hat: 'cap', capText: 'ЖЭК', teeth: true, skin: '#F0C3A0' }),
  mossad: (x, y, sc) => man(x, y, sc, { coat: '#2B2B35', hat: 'fedora', glasses: 'clear', mustache: true, tie: '#3A5A8C' }),
};

const CARDS = {
  hook: (lt) => `
    <rect width="${CW}" height="${CH}" rx="28" fill="#FFD23F" ${S}/>
    <text x="450" y="90" text-anchor="middle" ${F} font-weight="800" font-size="38" fill="${INK}">БАЙКИ ДОКТОРА ШПИНДЕЛЯ</text>
    <text x="450" y="200" text-anchor="middle" ${F} font-weight="900" font-size="84" fill="${INK}">КАК МЕНЯ</text>
    <text x="450" y="290" text-anchor="middle" ${F} font-weight="900" font-size="84" fill="${INK}">ЗАВЕРБОВАЛИ</text>
    <text x="450" y="400" text-anchor="middle" ${F} font-weight="900" font-size="72" fill="#C0392B" stroke="${INK}" stroke-width="5" paint-order="stroke">КГБ · ЦРУ · МОССАД</text>
    <text x="450" y="480" text-anchor="middle" ${F} font-weight="900" font-size="56" fill="${INK}">ОДНОВРЕМЕННО</text>
    ${toaster(800, 560, 0.42, { blink: Math.floor(lt * 2) % 2 === 0 })}`,

  detector: (lt) => {
    const on = (lt % 1.4) < 0.5;
    const waves = on ? [1, 2, 3].map(i => `<path d="M ${600 + i * 40} ${200 - i * 30} q ${30} ${100 + i * 30} 0 ${200 + i * 60}" fill="none" stroke="#FF3B3B" stroke-width="6" opacity="${1 - i * 0.25}"/>`).join('') : '';
    const inner = `
      <rect width="${CW}" height="${CH}" fill="#36414F"/>
      <rect x="0" y="470" width="${CW}" height="150" fill="#5A4A3A"/>
      ${[80, 220, 360].map(x => `<rect x="${x}" y="70" width="100" height="70" fill="#2A3340" ${S4}/><path d="M ${x + 10} 120 l 20 -20 l 20 20 l 20 -30 l 20 30" fill="none" stroke="#5CFF9D" stroke-width="3"/>`).join('')}
      ${toaster(450, 400, 1.05, { blink: on })}
      ${waves}
      <text x="450" y="560" text-anchor="middle" ${F} font-weight="900" font-size="38" fill="#FFF4D6">ДЕТЕКТОР ШПИОНОВ ДШ-1</text>
      ${on ? `<text x="720" y="140" ${F} font-weight="900" font-size="60" fill="#FF3B3B" stroke="${INK}" stroke-width="4" paint-order="stroke">ПИ-ИП!</text>` : ''}`;
    return retro(lt, inner, 'ЗАКРЫТЫЙ НИИ · 1989');
  },

  kgb: (lt) => {
    let snow = '';
    for (let i = 0; i < 30; i++) snow += `<circle cx="${560 + (i * 73) % 320}" cy="${(i * 47 + lt * 90) % 620}" r="${3 + (i % 3)}" fill="#fff"/>`;
    const inner = `
      <rect width="${CW}" height="${CH}" fill="#4A4038"/>
      <rect x="540" y="0" width="360" height="${CH}" fill="#A9C4D8"/>
      <path d="M 540 520 L 620 430 L 680 480 L 760 380 L 900 500 L 900 620 L 540 620 Z" fill="#fff" ${S4}/>
      ${snow}
      <text x="720" y="90" text-anchor="middle" ${F} font-weight="900" font-size="46" fill="#1E3A5C">СЕВЕР</text>
      <path d="M 540 0 L 540 ${CH}" ${S}/>
      ${agents.kgb(270, 300, 1.25)}
      ${bubble(140, 40, 330, 150, 'Сотрудничай.\nИли — Север.', 36)}`;
    return retro(lt, inner, 'ТОВАРИЩ ИЗ КГБ');
  },

  cia: (lt) => {
    const inner = `
      <rect width="${CW}" height="${CH}" fill="#5B4636"/>
      <rect x="0" y="0" width="${CW}" height="300" fill="#7A6A5A"/>
      <path d="M 640 360 L 860 360 L 840 560 L 660 560 Z" fill="#E7ECF3" ${S}/>
      <rect x="700" y="290" width="16" height="80" fill="#BFC6D1" ${S4}/><path d="M 700 300 L 620 300" stroke="${INK}" stroke-width="18" stroke-linecap="round"/><path d="M 700 300 L 620 300" stroke="#BFC6D1" stroke-width="10" stroke-linecap="round"/>
      <circle cx="${620}" cy="${320 + (lt * 140) % 60}" r="8" fill="#7FB3D5" ${S4}/>
      ${man(330, 300, 1.2, { coat: '#2F6F73', hat: 'cap', capText: 'ЖЭК', teeth: true, skin: '#F0C3A0' })}
      <g transform="translate(160 470) rotate(-10)"><rect x="-40" y="-20" width="80" height="120" rx="6" fill="#B0B6BF" ${S}/><path d="M -20 -20 L -20 -60 L 20 -60 L 20 -20" fill="none" ${S}/></g>
      <text x="450" y="590" text-anchor="middle" ${F} font-weight="900" font-size="34" fill="#FFF4D6">«САНТЕХНИК ДЖОН»</text>`;
    return retro(lt, inner, 'ЧЕРЕЗ НЕДЕЛЮ');
  },

  vhs: (lt) => {
    let tape = 'M 560 300';
    for (let i = 0; i < 14; i++) tape += ` q ${30 + (i % 3) * 10} ${(i % 2 ? -1 : 1) * (50 + (i % 4) * 15)} ${50 + (i % 3) * 8} ${(i % 2 ? 20 : -10)}`;
    const inner = `
      <rect width="${CW}" height="${CH}" fill="#2E2A3A"/>
      <g transform="translate(120 120) rotate(-6)">
        <rect width="200" height="380" rx="10" fill="#3A6EA5" ${S}/>
        <rect x="20" y="30" width="160" height="120" fill="#FFF4D6" ${S4}/>
        <text x="100" y="80" text-anchor="middle" ${F} font-weight="900" font-size="28" fill="${INK}">LEVI'S</text>
        <text x="100" y="120" text-anchor="middle" ${F} font-weight="700" font-size="22" fill="${INK}">501</text>
        <path d="M 100 150 L 100 380" stroke="#2A5480" stroke-width="6"/>
      </g>
      <g transform="translate(400 200)">
        <rect width="300" height="180" rx="12" fill="#1E1E22" ${S}/>
        <rect x="30" y="20" width="240" height="70" fill="#F4EDE0" ${S4}/>
        <text x="150" y="66" text-anchor="middle" ${F} font-weight="900" font-size="30" fill="#C0392B">18+ НЕ СМОТРЕТЬ</text>
        <circle cx="90" cy="130" r="26" fill="#444" ${S4}/><circle cx="210" cy="130" r="26" fill="#444" ${S4}/>
      </g>
      <path d="${tape}" fill="none" stroke="#3A2A1E" stroke-width="10" stroke-linecap="round" opacity="0.95" transform="translate(0 ${Math.sin(lt * 4) * 6})"/>
      <text x="560" y="520" text-anchor="middle" ${F} font-weight="900" font-size="40" fill="#FFF4D6">…ЗАЖЕВАЛО</text>`;
    return retro(lt, inner, 'ГОСТИНЕЦ ИЗ США');
  },

  toasters: (lt) => {
    const inner = `
      <rect width="${CW}" height="${CH}" fill="#36414F"/>
      <rect x="0" y="470" width="${CW}" height="150" fill="#5A4A3A"/>
      ${toaster(250, 400, 0.85, { text: 'ДШ-1', blink: (lt % 1.2) < 0.5 })}
      ${toaster(650, 400, 0.85, { text: 'ДШ-2', blink: ((lt + 0.6) % 1.2) < 0.5 })}
      <text x="250" y="560" text-anchor="middle" ${F} font-weight="900" font-size="32" fill="#FFF4D6">РОДИНЕ</text>
      <text x="650" y="560" text-anchor="middle" ${F} font-weight="900" font-size="32" fill="#FFF4D6">АМЕРИКЕ</text>`;
    return retro(lt, inner, 'ДВА «ПРИБОРА»');
  },

  mossad: (lt) => {
    const inner = `
      <rect width="${CW}" height="${CH}" fill="#3B3A44"/>
      ${agents.mossad(280, 300, 1.2)}
      <g transform="translate(520 120) rotate(4)">
        <rect width="320" height="400" fill="#E9D8B4" ${S}/>
        <rect x="0" y="0" width="320" height="60" fill="#C9B68E" ${S4}/>
        <text x="160" y="42" text-anchor="middle" ${F} font-weight="900" font-size="30" fill="${INK}">ДОСЬЕ: ШПИНДЕЛЬ</text>
        <text x="24" y="110" ${F} font-weight="700" font-size="24" fill="${INK}">Размер обуви: 44</text>
        <text x="24" y="150" ${F} font-weight="700" font-size="24" fill="${INK}">Группа крови: II+</text>
        <text x="24" y="190" ${F} font-weight="700" font-size="21" fill="${INK}">Должен соседу: 3 р. 20 к.</text>
        <text x="24" y="230" ${F} font-weight="700" font-size="24" fill="${INK}">Прибор: тостер</text>
        <text x="24" y="270" ${F} font-weight="700" font-size="24" fill="${INK}">Носки: разные</text>
        <path d="M 24 300 L 290 300 M 24 330 L 250 330" stroke="#B9A57E" stroke-width="8" stroke-linecap="round"/>
      </g>
      <g transform="translate(150 ${470 + Math.sin(lt * 3) * 5})"><rect x="-40" y="-30" width="80" height="60" rx="14" fill="#D9A15A" ${S4}/><rect x="-30" y="-22" width="60" height="44" rx="10" fill="#F0C98A"/></g>`;
    return retro(lt, inner, 'ВЕЖЛИВЫЙ ГОСТЬ');
  },

  radiator: (lt) => {
    const inner = `
      <rect width="${CW}" height="${CH}" fill="#6E5A4A"/>
      <rect x="560" y="60" width="280" height="300" fill="#A9C4D8" ${S}/>
      <path d="M 700 60 L 700 360 M 560 210 L 840 210" ${S}/>
      ${[0, 1, 2, 3, 4].map(i => `<circle cx="${600 + i * 55}" cy="${(lt * 60 + i * 50) % 300 + 60}" r="4" fill="#fff"/>`).join('')}
      <g transform="translate(120 330)">
        ${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${i * 50}" y="0" width="40" height="220" rx="16" fill="#E7ECF3" ${S4}/>`).join('')}
        <rect x="-6" y="16" width="346" height="20" fill="#D5DBE4" ${S4}/>
      </g>
      <g transform="translate(290 ${250 + Math.sin(lt * 2) * 4}) rotate(180) scale(0.8)">${hectorParts('sneer', { uid: 'rad' })}</g>
      <path d="M 300 330 l 0 -${10 + (lt * 30) % 20}" stroke="#7FB3D5" stroke-width="5" stroke-linecap="round"/>
      ${man(lerp(980, 700, clamp(lt / 3)), 470, 0.7, { coat: '#6B5A4A', hat: 'fedora', hatColor: '#5A4A3A', mustache: true })}
      <text x="700" y="600" text-anchor="middle" ${F} font-weight="900" font-size="30" fill="#FFF4D6">ДЯДЯ МИША</text>`;
    return retro(lt, inner, 'БАТАРЕЯ · ВЕРСИЯ ГЕКТОРА');
  },

  misha: (lt) => {
    let steam = '';
    for (let i = 0; i < 8; i++) steam += `<circle cx="${(i * 131) % 900}" cy="${620 - ((lt * 60 + i * 80) % 700)}" r="${40 + (i % 3) * 20}" fill="#fff" opacity="0.18"/>`;
    const inner = `
      <rect width="${CW}" height="${CH}" fill="#8B5E3C"/>
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="0" y="${i * 90}" width="${CW}" height="86" fill="#A0703E" ${S4}/>`).join('')}
      ${steam}
      ${man(450, 290, 1.25, { bare: true, hat: 'towel', glasses: 'dark', mustache: true, skin: '#F2A889' })}
      <g transform="translate(680 ${330 + Math.sin(lt * 5) * 10}) rotate(${-30 + Math.sin(lt * 5) * 10})">
        <path d="M 0 0 L 0 120" stroke="#6B4E36" stroke-width="14" stroke-linecap="round"/>
        ${[-40, -20, 0, 20, 40].map(a => `<path d="M 0 0 L ${a} -110" stroke="#4E7A3A" stroke-width="18" stroke-linecap="round"/>`).join('')}
      </g>
      <text x="200" y="560" text-anchor="middle" ${F} font-weight="900" font-size="34" fill="#FFF4D6">АГЕНТ «ВЕНИК»</text>`;
    return retro(lt, inner, 'БАНЯ №3 · ВЕРСИЯ ШПИНДЕЛЯ');
  },

  kitchen: (lt) => {
    const inner = `
      <rect width="${CW}" height="${CH}" fill="#7A8C6A"/>
      <rect x="0" y="0" width="${CW}" height="300" fill="#9AAE84"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<rect x="${i * 100}" y="300" width="100" height="320" fill="${i % 2 ? '#C9C2B0' : '#E9E2D0'}"/>`).join('')}
      ${agents.kgb(170, 300, 0.85)}${agents.cia(450, 270, 0.85)}${agents.mossad(730, 300, 0.85)}
      <rect x="40" y="440" width="820" height="40" fill="#8B5E3C" ${S}/>
      <g transform="translate(330 430)">${[0, 1, 2, 3].map(r => [0, 1, 2, 3].map(c => `<rect x="${c * 22}" y="${-r * 10 - 10}" width="22" height="10" fill="${(r + c) % 2 ? INK : '#fff'}" transform="skewX(-30)"/>`).join('')).join('')}</g>
      ${[230, 520, 690].map(x => `<g transform="translate(${x} 430)"><path d="M -14 -50 L 14 -50 L 12 0 L -12 0 Z" fill="#E9F6FF" fill-opacity="0.7" ${S4}/><path d="M -13 -30 L 13 -30 L 12 0 L -12 0 Z" fill="#F3E7B0"/></g>`).join('')}
      <g transform="translate(450 610) scale(0.35)">${toaster(0, 0, 1, { blink: (lt % 1.3) < 0.4 })}</g>
      <g transform="translate(80 60) rotate(-3)"><rect width="300" height="60" fill="#fff" ${S4}/><text x="150" y="42" text-anchor="middle" ${F} font-weight="900" font-size="30" fill="${INK}">ШАХМАТНЫЙ КРУЖОК</text></g>`;
    return retro(lt, inner, 'КОММУНАЛКА · КУХНЯ');
  },

  standoff: (lt, t) => {
    const ln = lineOf(l => l.card === 'standoff');
    const dingT = ln.start + ln.dur * 0.55;
    const k = clamp((t - dingT) / 0.35);
    const toastY = k > 0 ? Math.sin(Math.min(1, (t - dingT) / 1.2) * Math.PI) * 220 : 0;
    const guns = clamp((t - dingT - 0.15) / 0.25);
    const shake = k > 0 && k < 1 ? Math.sin(t * 80) * 4 : 0;
    const inner = `
      <rect width="${CW}" height="${CH}" fill="#7A8C6A"/>
      <rect x="0" y="0" width="${CW}" height="300" fill="#9AAE84"/>
      <g transform="translate(${shake} 0)">
        ${agents.kgb(150, 330, 0.8)}${agents.cia(450, 300, 0.8)}${agents.mossad(750, 330, 0.8)}
        <rect x="40" y="460" width="820" height="40" fill="#8B5E3C" ${S}/>
        <g transform="translate(450 470) scale(0.55)">${toaster(0, 0, 1, { blink: true, toast: toastY / 0.55 })}</g>
        ${guns > 0 ? `<g opacity="${guns}">${gun(230, 400, -38, 1)}${gun(450, 380, -90, 1)}${gun(670, 400, -142, 1)}</g>` : ''}
        ${k > 0 ? `<text x="450" y="120" text-anchor="middle" ${F} font-weight="900" font-size="${90 * (0.7 + 0.3 * easeOutBack(k))}" fill="#FFD23F" stroke="${INK}" stroke-width="6" paint-order="stroke" opacity="${1 - clamp((t - dingT - 1.4) / 0.4)}">ДЗЫНЬ!</text>` : ''}
      </g>`;
    return retro(lt, inner, 'МОМЕНТ ИСТИНЫ');
  },

  deal: (lt) => {
    const doc = (x, r, who) => `<g transform="translate(${x} 300) rotate(${r})">
        <rect x="-120" y="-180" width="240" height="320" fill="#FFF8EC" ${S}/>
        <text x="0" y="-130" text-anchor="middle" ${F} font-weight="900" font-size="26" fill="${INK}">ДОНЕСЕНИЕ</text>
        <text x="0" y="-60" text-anchor="middle" ${F} font-weight="700" font-size="22" fill="${INK}">Агент Шпиндель —</text>
        <text x="0" y="-30" text-anchor="middle" ${F} font-weight="700" font-size="22" fill="${INK}">наш человек.</text>
        <path d="M -90 10 L 90 10 M -90 40 L 60 40" stroke="#ccc" stroke-width="8" stroke-linecap="round"/>
        <g transform="translate(30 100) rotate(-12)"><rect x="-80" y="-26" width="160" height="52" rx="8" fill="none" stroke="#D0202A" stroke-width="6"/>
        <text x="0" y="12" text-anchor="middle" ${F} font-weight="900" font-size="30" fill="#D0202A">${who}</text></g>
      </g>`;
    const inner = `<rect width="${CW}" height="${CH}" fill="#4A4038"/>${doc(170, -6, 'КГБ')}${doc(450, 2, 'ЦРУ')}${doc(730, 7, 'МОССАД')}`;
    return retro(lt, inner, 'НИКТО НИЧЕГО НЕ ВИДЕЛ');
  },

  ussr: (lt, t) => {
    const letters = ['С', 'С', 'С', 'Р'];
    const ln = lineOf(l => l.card === 'ussr' && l.who === 's');
    lt = t - ln.start - 0.4;
    const inner = `
      <rect width="${CW}" height="${CH}" fill="#5A2A2A"/>
      ${letters.map((ch, i) => {
        const fall = clamp((lt - i * 0.45) / 1.3);
        return `<text x="${150 + i * 120}" y="${250 + fall * fall * 500}" text-anchor="middle" ${F} font-weight="900" font-size="150" fill="#FFD23F" stroke="${INK}" stroke-width="6" paint-order="stroke" transform="rotate(${fall * (i % 2 ? 40 : -50)} ${150 + i * 120} ${200 + fall * fall * 500})">${ch}</text>`;
      }).join('')}
      <g transform="translate(720 380)">${toaster(0, 0, 0.8, { blink: (Math.abs(lt) % 1.2) < 0.5 })}
        <circle cx="70" cy="-40" r="34" fill="#FFD23F" ${S4}/><text x="70" y="-28" text-anchor="middle" ${F} font-weight="900" font-size="34" fill="${INK}">★</text>
        <path d="M 50 -76 L 60 -110 L 80 -110 L 90 -76" fill="#C0392B" ${S4}/></g>
      <text x="450" y="590" text-anchor="middle" ${F} font-weight="900" font-size="36" fill="#FFF4D6">1989 → 1991. СОВПАДЕНИЕ?</text>`;
    return retro(lt, inner, 'ИСТОРИЧЕСКАЯ СПРАВКА');
  },

  pension: (lt) => {
    const env = (x, r, who, c) => `<g transform="translate(${x} ${300 + Math.sin(lt * 2 + x) * 6}) rotate(${r})">
        <rect x="-120" y="-80" width="240" height="160" fill="#FFF8EC" ${S}/>
        <path d="M -120 -80 L 0 10 L 120 -80" fill="none" ${S4}/>
        <rect x="60" y="-70" width="50" height="60" fill="${c}" ${S4}/>
        <text x="0" y="60" text-anchor="middle" ${F} font-weight="900" font-size="26" fill="${INK}">ПЕНСИЯ · ${who}</text>
      </g>`;
    const inner = `<rect width="${CW}" height="${CH}" fill="#E9D8B4"/>${env(170, -8, 'КГБ', '#C0392B')}${env(450, 3, 'ЦРУ', '#3A6EA5')}${env(730, 9, 'МОССАД', '#5CA8FF')}
      <text x="450" y="560" text-anchor="middle" ${F} font-weight="900" font-size="40" fill="${INK}">ЕЖЕМЕСЯЧНО. ТРИЖДЫ.</text>`;
    return `<rect width="${CW}" height="${CH}" rx="28" fill="#E9D8B4" ${S}/>${inner}<rect width="${CW}" height="${CH}" rx="28" fill="none" ${S}/>${label('ДОКАЗАТЕЛЬСТВО')}`;
  },

  end: (lt) => `
    <rect width="${CW}" height="${CH}" rx="28" fill="#FFD23F" ${S}/>
    <text x="450" y="170" text-anchor="middle" ${F} font-weight="900" font-size="112" fill="${INK}">ПОДПИШИСЬ</text>
    <text x="450" y="260" text-anchor="middle" ${F} font-weight="800" font-size="42" fill="${INK}">Пока тостер не вычислил тебя.</text>
    <g transform="translate(450 500) scale(0.62)">${toaster(0, 0, 1, { blink: (lt % 1) < 0.5 })}</g>
    ${(lt % 1) < 0.5 ? `<text x="700" y="420" ${F} font-weight="900" font-size="54" fill="#FF3B3B" stroke="${INK}" stroke-width="4" paint-order="stroke">ПИ-ИП</text>` : ''}`,
};
