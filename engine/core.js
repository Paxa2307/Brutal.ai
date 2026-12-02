// Движок сцены: рисует кадр по времени t (сек). Работает в браузере вместе с characters/lib.js.
// Глобально ожидает: TL (timeline.json), CARDS (cards.js серии), функции из lib.js.
/* global TL, C, S, S4, spindelBody, spindelHead, hectorParts */

const W = 1080, H = 1920;
const INK = C.ink;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, k) => a + (b - a) * k;
const easeInOut = k => k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
const easeOutBack = k => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); };
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

// ---------------- ФОН: ЛАБОРАТОРИЯ ----------------
function flask(x, y, kind, color, s = 1) {
  const g = `transform="translate(${x} ${y}) scale(${s})"`;
  if (kind === 'round') return `<g ${g}>
      <rect x="-10" y="-70" width="20" height="34" fill="#CFE7F2" fill-opacity="0.35" ${S4}/>
      <circle cx="0" cy="-18" r="30" fill="#CFE7F2" fill-opacity="0.35" ${S4}/>
      <path d="M -27 -10 A 30 30 0 0 0 27 -10 Z" fill="${color}"/>
      <circle cx="0" cy="-18" r="30" fill="none" ${S4}/>
      <circle cx="-10" cy="-28" r="5" fill="#fff" opacity="0.6"/></g>`;
  if (kind === 'cone') return `<g ${g}>
      <path d="M -9 -70 L 9 -70 L 9 -44 L 30 10 L -30 10 L -9 -44 Z" fill="#CFE7F2" fill-opacity="0.35" ${S4}/>
      <path d="M -20 -16 L 20 -16 L 30 10 L -30 10 Z" fill="${color}" ${S4}/></g>`;
  return `<g ${g}>
      <rect x="-12" y="-80" width="24" height="90" rx="10" fill="#CFE7F2" fill-opacity="0.35" ${S4}/>
      <rect x="-12" y="-30" width="24" height="40" rx="10" fill="${color}" ${S4}/></g>`;
}

const BG = (() => {
  let s = `
  <defs>
    <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E2346"/><stop offset="1" stop-color="#191325"/></linearGradient>
    <radialGradient id="lamp" cx="0.5" cy="0" r="0.8"><stop offset="0" stop-color="#FFE9A8" stop-opacity="0.35"/><stop offset="1" stop-color="#FFE9A8" stop-opacity="0"/></radialGradient>
    <radialGradient id="portal" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#C6FF7A"/><stop offset="0.6" stop-color="#3FBF6A"/><stop offset="1" stop-color="#0E3A2A"/></radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#wall)"/>`;
  // кирпичная кладка
  for (let r = 0; r < 34; r++) for (let c = -1; c < 10; c++) {
    const x = c * 120 + (r % 2) * 60, y = r * 58;
    s += `<rect x="${x + 4}" y="${y + 4}" width="112" height="50" rx="6" fill="#ffffff" opacity="${0.025 + ((r * 7 + c * 13) % 5) * 0.006}"/>`;
  }
  // лампа
  s += `<path d="M 540 0 L 540 70" stroke="${INK}" stroke-width="6"/>
    <path d="M 480 120 Q 540 50 600 120 Z" fill="#4A3F66" ${S}/>
    <ellipse cx="540" cy="124" rx="30" ry="10" fill="#FFE9A8"/>
    <path d="M 540 120 L 120 1300 L 960 1300 Z" fill="url(#lamp)"/>`;
  // меловая доска
  s += `<g transform="translate(70 230) rotate(-2)">
      <rect width="430" height="280" rx="12" fill="#2F4A3A" stroke="#6B4E36" stroke-width="16"/>
      <g fill="none" stroke="#EDEBF2" stroke-width="4" stroke-linecap="round" opacity="0.85" font-family="Rubik, sans-serif">
        <text x="28" y="70" font-size="40" fill="#EDEBF2" stroke="none">Я × 2 = ГЕНИЙ²</text>
        <text x="28" y="130" font-size="34" fill="#EDEBF2" stroke="none">КЛОН ≠ ИПОТЕКА?</text>
        <text x="28" y="190" font-size="30" fill="#EDEBF2" stroke="none">∑ носков = −1 ?!</text>
        <path d="M 300 200 q 40 -40 90 -10 M 30 236 l 360 0"/>
      </g></g>`;
  // полки с колбами
  const shelf = (y, items) => `<rect x="560" y="${y}" width="470" height="18" fill="#6B4E36" ${S4}/>` +
    items.map(([x, k, c, sc]) => flask(x, y - 2, k, c, sc)).join('');
  s += shelf(330, [[610, 'round', '#5CFF9D', 1], [690, 'tube', '#FF5C8A', 1], [760, 'cone', '#5CA8FF', 1], [850, 'round', '#FFD23F', 0.8], [940, 'tube', '#B07CFF', 1], [995, 'cone', '#5CFF9D', 0.8]]);
  s += shelf(560, [[620, 'cone', '#FF8A3D', 1], [700, 'round', '#B07CFF', 1.1], [800, 'tube', '#5CFF9D', 1], [860, 'tube', '#FFD23F', 1], [950, 'round', '#FF5C8A', 0.9]]);
  // знак опасности
  s += `<g transform="translate(140 640) rotate(4)"><path d="M 0 -70 L 70 50 L -70 50 Z" fill="#FFD23F" ${S}/>
    <text x="0" y="36" text-anchor="middle" font-family="Rubik, sans-serif" font-weight="900" font-size="72" fill="${INK}">!</text></g>`;
  // стиральная машина-портал (тизер про брата Гектора)
  s += `<g transform="translate(800 1130)">
      <rect x="0" y="0" width="250" height="300" rx="18" fill="#D9DCE3" ${S}/>
      <rect x="0" y="0" width="250" height="56" rx="18" fill="#BFC4CE" ${S}/>
      <circle cx="44" cy="28" r="10" fill="#FF5C5C" ${S4}/><circle cx="80" cy="28" r="10" fill="#5CFF9D" ${S4}/>
      <circle cx="125" cy="178" r="96" fill="#9AA0AB" ${S}/>
      <circle cx="125" cy="178" r="74" fill="url(#portal)" ${S}/>
    </g>`;
  // пол
  s += `<rect x="0" y="1700" width="${W}" height="220" fill="#140F1D"/>`;
  return s;
})();

// портал в стиралке слегка крутится
function portalSwirl(t) {
  const a = (t * 90) % 360;
  return `<g transform="translate(925 1308) rotate(${a})" opacity="0.8">
    <path d="M 0 0 m -50 0 a 50 50 0 0 1 100 0 a 34 34 0 0 1 -68 0 a 18 18 0 0 1 36 0" fill="none" stroke="#EAFFD0" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

// ---------------- ПЕРСОНАЖИ ДЛЯ ВСТАВОК ----------------
function head(mood, x, y, sc, o = {}) {
  // центр головы Шпинделя в его координатах ~ (200,180)
  return `<g transform="translate(${x} ${y}) scale(${sc}) translate(-200 -180)">${spindelHead(mood, o)}</g>`;
}
function suitTorso(x, y, sc) {
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <path d="M -110 0 Q -110 -60 -40 -70 L 40 -70 Q 110 -60 110 0 L 110 120 L -110 120 Z" fill="#4B5568" ${S}/>
    <path d="M -34 -70 L 0 10 L 34 -70 Z" fill="#fff" ${S4}/>
    <path d="M -8 -62 L 8 -62 L 12 -20 L 0 0 L -12 -20 Z" fill="${C.tie}" ${S4}/>
    <path d="M -40 -70 L -10 20 L -50 -40 Z M 40 -70 L 10 20 L 50 -40 Z" fill="#3A4252" ${S4}/>
  </g>`;
}
function exHead(x, y, sc) {
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    ${[[-70, -40, 50], [70, -40, 50], [-60, 30, 46], [60, 30, 46], [0, -80, 56], [-40, -80, 40], [40, -80, 40], [-78, 80, 36], [78, 80, 36]]
      .map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#7A2238" ${S}/>`).join('')}
    <ellipse cx="0" cy="10" rx="62" ry="78" fill="#F0C3A0" ${S}/>
    <path d="M -62 -10 Q -40 -70 0 -66 Q 40 -70 62 -10 Q 40 -40 0 -36 Q -40 -40 -62 -10 Z" fill="#7A2238" ${S4}/>
    <g ${S4}>
      <ellipse cx="-24" cy="6" rx="14" ry="11" fill="#fff"/><ellipse cx="24" cy="6" rx="14" ry="11" fill="#fff"/>
    </g>
    <circle cx="-20" cy="9" r="5" fill="${INK}"/><circle cx="28" cy="9" r="5" fill="${INK}"/>
    <path d="M -40 -2 L -10 -4 M 10 -4 L 40 -2" ${S4}/>
    <path d="M -40 -6 l -8 -8 M -34 -8 l -4 -10 M 40 -6 l 8 -8 M 34 -8 l 4 -10" ${S4} stroke-width="3"/>
    <path d="M 0 14 q 6 16 -4 22" fill="none" ${S4} stroke-width="3"/>
    <path d="M -20 52 Q 0 46 22 50 Q 4 66 -20 52 Z" fill="#C0392B" ${S4}/>
    <circle cx="-62" cy="40" r="8" fill="#FFD23F" ${S4}/><circle cx="62" cy="40" r="8" fill="#FFD23F" ${S4}/>
  </g>`;
}
function guardFig(x, y, sc) {
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <path d="M -150 300 Q -150 140 -60 120 L 60 120 Q 150 140 150 300 Z" fill="#20242E" ${S}/>
    <rect x="-30" y="96" width="60" height="40" fill="#C88A63" ${S}/>
    <rect x="-70" y="-50" width="140" height="160" rx="50" fill="#C88A63" ${S}/>
    <path d="M -84 -40 Q 0 -110 84 -40 L 90 -26 L -90 -26 Z" fill="#20242E" ${S}/>
    <rect x="-96" y="-30" width="192" height="16" rx="6" fill="#20242E" ${S4}/>
    <circle cx="0" cy="-60" r="12" fill="#FFD23F" ${S4}/>
    <rect x="-60" y="8" width="54" height="30" rx="10" fill="${INK}"/><rect x="6" y="8" width="54" height="30" rx="10" fill="${INK}"/>
    <path d="M -6 20 L 6 20" ${S}/>
    <path d="M -40 70 Q 0 50 40 70 Q 0 84 -40 70 Z" fill="#3A2A22" ${S4}/>
    <rect x="-75" y="186" width="150" height="40" rx="8" fill="#FFD23F" ${S4}/>
    <text x="0" y="216" text-anchor="middle" font-family="Rubik, sans-serif" font-weight="900" font-size="24" fill="${INK}">ОХРАНА</text>
  </g>`;
}
function bubble(x, y, w, h, text, fs = 40) {
  const lines = text.split('\n');
  return `<g transform="translate(${x} ${y})">
    <rect x="0" y="0" width="${w}" height="${h}" rx="30" fill="#fff" ${S}/>
    <path d="M 40 ${h - 3} L 10 ${h + 50} L 100 ${h - 3} Z" fill="#fff" ${S}/>
    <rect x="34" y="${h - 12}" width="72" height="12" fill="#fff"/>
    ${lines.map((l, i) => `<text x="${w / 2}" y="${h / 2 + (i - (lines.length - 1) / 2) * fs * 1.15 + fs * 0.35}" text-anchor="middle" font-family="Rubik, sans-serif" font-weight="800" font-size="${fs}" fill="${INK}">${esc(l)}</text>`).join('')}
  </g>`;
}
function label(text, color = '#FFD23F') {
  return `<g transform="translate(-14 -34) rotate(-4)">
    <rect width="${text.length * 30 + 50}" height="70" rx="12" fill="${color}" ${S}/>
    <text x="${(text.length * 30 + 50) / 2}" y="48" text-anchor="middle" font-family="Rubik, sans-serif" font-weight="900" font-size="40" fill="${INK}">${esc(text)}</text></g>`;
}
function heart(x, y, s, c = '#FF4D6D') {
  return `<path transform="translate(${x} ${y}) scale(${s})" d="M 0 10 C -30 -16 -12 -34 0 -18 C 12 -34 30 -16 0 10 Z" fill="${c}" ${S4}/>`;
}

// ---------------- ВСТАВКИ ----------------
// Каждая серия определяет свой объект CARDS (episodes/epXX/cards.js): имя -> функция(localTime) -> SVG 900x620
const CW = 900, CH = 620;

// ---------------- КАМЕРА ----------------
const CAM_DEFAULT = { fx: 540, fy: 960, z: 1 };
function camTarget(line, lt) {
  if (!line) return CAM_DEFAULT;
  switch (line.cam) {
    case 'hector': return { fx: 790, fy: 1040, z: 1.45 };
    case 'spindel': return { fx: 450, fy: 1180, z: 1.35 };
    case 'drama': { const k = clamp((lt - line.dur * 0.45) / (line.dur * 0.55)); return { fx: lerp(540, 450, k), fy: lerp(960, 1160, k), z: lerp(1, 1.6, easeInOut(k)) }; }
    default: return CAM_DEFAULT;
  }
}

// ---------------- СУБТИТРЫ ----------------
function chunks(text) {
  const words = text.split(/\s+/).filter(Boolean);
  const out = []; let cur = [];
  for (const w of words) {
    cur.push(w);
    const len = cur.join(' ').length;
    if (len >= 16 || /[.!?…]$/.test(w) || cur.length >= 4) { out.push(cur); cur = []; }
  }
  if (cur.length) out.push(cur);
  return out;
}
function captionHTML(line, lt) {
  const words = line.text.split(/\s+/).filter(Boolean);
  // время слова ~ пропорционально длине
  const weights = words.map(w => w.replace(/[^\p{L}\p{N}]/gu, '').length + 2);
  const sum = weights.reduce((a, b) => a + b, 0);
  const k = clamp(lt / (line.dur * 0.97));
  let acc = 0, wi = words.length - 1;
  for (let i = 0; i < words.length; i++) { acc += weights[i] / sum; if (k <= acc) { wi = i; break; } }
  const ch = chunks(line.text);
  let idx = 0, ci = 0, wInChunk = 0;
  for (let c = 0; c < ch.length; c++) { if (wi < idx + ch[c].length) { ci = c; wInChunk = wi - idx; break; } idx += ch[c].length; }
  // старт чанка — для «подпрыгивания»
  let chunkStartW = 0; for (let c = 0; c < ci; c++) chunkStartW += ch[c].length;
  let st = 0; for (let i = 0; i < chunkStartW; i++) st += weights[i] / sum;
  const since = (k - st) * line.dur;
  const pop = 1 + 0.18 * Math.max(0, 1 - since / 0.12);
  const hi = line.who === 's' ? '#FFD23F' : '#8FD3FF';
  const html = ch[ci].map((w, j) => {
    const caps = w.replace(/[^\p{L}]/gu, '');
    const isCaps = caps.length > 2 && caps === caps.toUpperCase();
    const col = isCaps ? '#FF5A5F' : (j === wInChunk ? hi : '#fff');
    return `<span style="color:${col}">${esc(w.toUpperCase())}</span>`;
  }).join(' ');
  return { html, pop };
}

// ---------------- КАДР ----------------
function findLine(t) {
  const L = TL.lines;
  let cur = -1;
  for (let i = 0; i < L.length; i++) if (t >= L[i].start - 0.05) cur = i;
  return cur;
}
function envAt(line, lt) {
  if (!line || lt < 0 || lt > line.dur) return 0;
  const f = lt * TL.fps, i = Math.floor(f), e = line.env;
  const a = e[i] || 0, b = e[i + 1] || 0;
  return clamp((a + (b - a) * (f - i)) * 1.1);
}

function renderFrame(t) {
  const L = TL.lines;
  const ci = Math.max(0, findLine(t));
  const line = L[Math.max(0, ci)];
  const lt = t - line.start;
  const speaking = lt >= 0 && lt <= line.dur;
  let talkS = 0, talkH = 0;
  for (const l of L) {
    const x = t - l.start;
    if (x < 0 || x > l.dur) continue;
    const e = envAt(l, x);
    if (l.who === 's') talkS = Math.max(talkS, e); else talkH = Math.max(talkH, e);
  }

  // моргание (псевдослучайно), Гектор моргает реже
  const blinkS = (t % 3.3) < 0.11 && line.sm !== 'shock';
  const blinkH = ((t + 1.7) % 4.6) < 0.12;

  // движения
  const headTf = `rotate(${Math.sin(t * 7) * 2.2 * talkS + Math.sin(t * 1.3) * 1.2} 200 280) translate(0 ${-talkS * 5})`;
  const hectorTf = `rotate(${Math.sin(t * 6.5) * 5 * talkH + Math.sin(t * 1.7) * 2.5}) translate(0 ${-talkH * 10}) scale(1 ${1 + talkH * 0.06})`;

  // камера: плавный переход от цели прошлой реплики к текущей
  const prev = L[ci - 1];
  const tgt = camTarget(line, lt);
  const from = prev ? camTarget(prev, prev.dur) : CAM_DEFAULT;
  const kk = easeInOut(clamp((lt + 0.2) / 0.45));
  const fx = lerp(from.fx, tgt.fx, kk), fy = lerp(from.fy, tgt.fy, kk), z = lerp(from.z, tgt.z, kk);
  const shake = line.cam === 'drama' && lt > line.dur - 0.15 ? Math.sin(t * 90) * 6 : 0;
  const camTf = `translate(${540 + shake} 960) scale(${z}) translate(${-fx} ${-fy})`;

  // персонажи
  const breathe = Math.sin(t * 2.1) * 4;
  const chars = `<g transform="translate(10 ${852 + breathe}) scale(2.1)">${spindelBody(line.sm, line.hm, { talkS, talkH, blinkS, blinkH, headTf, hectorTf, uid: 'm' })}</g>`;

  // вставка
  let card = '';
  const cardFor = (i, l) => l.card || null;
  const cName = cardFor(ci, line);
  if (cName) {
    // найти начало серии реплик с этой вставкой
    let s0 = ci; while (s0 > 0 && cardFor(s0 - 1, L[s0 - 1]) === cName) s0--;
    let e0 = ci; while (e0 < L.length - 1 && cardFor(e0 + 1, L[e0 + 1]) === cName) e0++;
    const cStart = s0 === 0 ? 0 : L[s0].start - 0.15;
    const cEnd = e0 === L.length - 1 ? TL.total + 1 : L[e0 + 1].start - 0.1;
    const clt = t - cStart;
    const kin = clamp(clt / 0.32), kout = clamp((t - (cEnd - 0.14)) / 0.14);
    const sc = (s0 === 0 ? 1 : easeOutBack(kin)) * (1 - kout);
    const rot = -2.5 + (1 - kin) * -8 + Math.sin(t * 1.4) * 0.6;
    if (sc > 0.01) {
      card = `<g transform="translate(540 500) rotate(${rot}) scale(${sc}) translate(${-CW / 2} ${-CH / 2})">
        <rect x="14" y="16" width="${CW}" height="${CH}" rx="28" fill="#000" opacity="0.35"/>
        ${CARDS[cName](clt, t)}${stampSVG(L, s0, ci, t)}</g>`;
    }
  }

  // если камера близко — вставку прячем, чтобы не загораживала крупный план
  const cardOpacity = clamp(1 - (z - 1.05) * 4);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
    <g transform="${camTf}">
      ${BG}${portalSwirl(t)}
      ${chars}
    </g>
    <g opacity="${cardOpacity}">${card}</g>
  </svg>`;
  document.getElementById('stage').innerHTML = svg;

  // субтитры
  const cap = document.getElementById('cap');
  if (speaking || (lt > line.dur && lt < line.dur + 0.15)) {
    const c = captionHTML(line, Math.min(lt, line.dur));
    cap.innerHTML = c.html; cap.style.transform = `translateX(-50%) scale(${c.pop})`; cap.style.opacity = 1;
  } else cap.style.opacity = 0;

  // бейдж серии в начале
  const badge = document.getElementById('badge');
  badge.textContent = TL.badge || '';
  badge.style.opacity = clamp(1 - (t - 3) / 0.4);
}

// Печать сомнения Гектора: ставится на вставку с первой реплики со "stamp" в пределах текущей вставки
function stampSVG(L, s0, ci, t) {
  let j = -1;
  for (let i = s0; i <= ci; i++) if (L[i].stamp) { j = i; break; }
  if (j < 0) return '';
  const k = clamp((t - (L[j].start + 0.25)) / 0.16);
  if (k <= 0) return '';
  const sc = lerp(2.6, 1, easeInOut(k));
  const text = typeof L[j].stamp === 'string' && L[j].stamp !== 'true' ? L[j].stamp : 'НЕ ДОКАЗАНО';
  const w = text.length * 40 + 80;
  return `<g transform="translate(${CW - w / 2 - 30} ${CH - 90}) rotate(-12) scale(${sc})" opacity="${k}">
    <rect x="${-w / 2}" y="-52" width="${w}" height="104" rx="14" fill="#F4EDE0" fill-opacity="0.5" stroke="#D0202A" stroke-width="11"/>
    <text x="0" y="20" text-anchor="middle" font-family="Rubik, sans-serif" font-weight="900" font-size="58" fill="#D0202A">${esc(text)}</text></g>`;
}
