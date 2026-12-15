// Video 12 — «Паразит в мозге отключает страх» (токсоплазма).
// Cuts sit on word onsets of the final (cut) voiceover; long image-only shots get an
// automatic punch-in split so the cut rate stays high.
const END = 82.4;
const SPLITTABLE = new Set(['img', 'rays']);
const I = (src, o = {}) => ({ type: 'img', src, x: 540, y: 820, h: 900, enter: 'pop', ...o });
const ST = (str, o = {}) => ({ type: 'stamp', str, at: 0.15, size: 96, ...o });
const T = (str, o = {}) => ({ type: 'text', str, serif: true, size: 120, y: 760, enter: 'blur', ...o });
const FULL = (src, o = {}) => I(src, { h: 1920, enter: 'none', ...o });
const N = (o) => ({ type: 'num', y: 800, size: 300, dur: 0.7, ...o });
const CY = (o) => ({ type: 'cysts', size: 16, ...o });
const X = v => '×' + v;
// image geometry helpers (prepared PNG sizes)
const BRAIN = { h: 700, y: 800 };                                   // v14_01: cortex ≈ (522, 730) r 330×190
const RAT = { h: 600, y: 820 };                                     // v14_09: cortex ≈ (402, 718)

const RAW = [
  // ---------------- HOOK: frightened statue + title on frame 0
  { s: 0.00, bg: 'black', formulas: false, els: [I('v14_02_statue_fear', { h: 1000, y: 1000, enter: 'none' })], z0: 1.0, z1: 1.06, nosplit: true },
  { s: 0.83, bg: 'black', fx: 'glitch', els: [{ type: 'people', n: 3, size: 300, y: 900, hl: [2], hlAt: 0.37, stag: 0.05 }, T('1 ИЗ 3', { size: 110, y: 1180, at: 0.37, hlLine: 0, enter: 'slam', serif: false })], nosplit: true },
  { s: 2.02, bg: 'black', fx: 'cut', els: [I('v14_01_brain_parasites', { ...BRAIN }), CY({ x: 522, y: 730, rx: 320, ry: 180, n: 14, at: 0.44, stag: 0.04 })], nosplit: true },
  { s: 2.73, bg: 'green', fx: 'gflash', els: [I('v14_03_parasite', { h: 560, y: 800, rot: -8, drot: 6 }), T('TOXOPLASMA GONDII', { size: 58, y: 1150, serif: false, at: 0.1, color: '#ffffff' })], shake: [0.02], nosplit: true },
  { s: 3.50, bg: 'black', fx: 'glitch', els: [I('v14_02_statue_fear', { h: 1000, y: 860, enter: 'focus' })], z0: 1.0, z1: 1.06, nosplit: true },
  { s: 4.14, bg: 'green', fx: 'flash', els: [I('v14_02_statue_fear', { h: 1000, y: 860, enter: 'none' }), ST('TIMOR', { at: 0.05, y: 1200, size: 110 }), { type: 'strike', x0: 330, y0: 1290, x1: 760, y1: 1170, at: 0.45, w: 18 }], shake: [0.05, 0.45], nosplit: true },
  { s: 4.97, bg: 'black', fx: 'cut', els: [I('v14_16_statue_suit', { h: 1050, y: 880 })], z0: 1.0, z1: 1.05, nosplit: true },
  { s: 6.56, bg: 'black', fx: 'flash', els: [I('v14_16_statue_suit', { h: 1050, y: 880, enter: 'none' }), CY({ x: 540, y: 470, rx: 70, ry: 70, n: 6, size: 13, at: 0.05, stag: 0.05 }), { type: 'vf', x: 540, y: 480, w: 330, h: 360, at: 0.0, color: '#3be06a', glow: true }], z0: 1.05, z1: 1.12, nosplit: true },
  // ---------------- the normal mouse
  { s: 7.24, bg: 'green', fx: 'whip', els: [I('v14_06_mouse_calm', { h: 600, y: 820, enter: 'fly' })], nosplit: true },
  { s: 8.88, bg: 'black', fx: 'cut', formulas: false, els: [FULL('v14_07_cat_dark', { x: 396, y: 960 })], z0: 1.0, z1: 1.08, nosplit: true },
  { s: 9.82, bg: 'black', fx: 'whip', els: [I('v14_06_mouse_calm', { h: 1300, x: 1183, y: 960, enter: 'none', mx: -60 }), { type: 'signal', paths: [{ pts: [[-40, 560], [150, 640], [300, 700]], at: 0.3, dur: 0.6 }, { pts: [[-40, 860], [160, 760], [300, 710]], at: 0.75, dur: 0.6 }] }, T('ЗАПАХ КОШКИ', { size: 60, y: 420, serif: false, at: 0.7 })], nosplit: true },
  { s: 11.45, bg: 'black', fx: 'glitch', els: [I('v14_04_mouse_scared', { h: 650, y: 820, enter: 'fly', from: 700 })], shake: [0.12], nosplit: true },
  { s: 12.28, bg: 'black', fx: 'cut', formulas: false, els: [FULL('v14_17_mouse_hole', { x: 972, y: 960, mx: -500 }), ST('INSTINCTUS', { at: 1.09, y: 1200, size: 84 })], shake: [1.09], nosplit: true },
  // ---------------- the infected mouse
  { s: 14.28, bg: 'black', fx: 'flash', els: [I('v14_06_mouse_calm', { h: 600, y: 820 }), CY({ x: 256, y: 700, rx: 70, ry: 50, n: 6, size: 12, at: 0.65, stag: 0.06 })], nosplit: true },
  { s: 15.25, bg: 'green', fx: 'gflash', els: [I('v14_03_parasite', { h: 520, y: 800, rot: 10, drot: -8 })], shake: [0.02], nosplit: true },
  { s: 16.24, bg: 'black', fx: 'cut', els: [I('v14_06_mouse_calm', { h: 560, x: 330, y: 860, flip: true, enter: 'none', mx: 260 }), { type: 'signal', paths: [{ pts: [[1140, 640], [900, 700], [700, 760]], at: 0.1, dur: 0.7, color: '#ffffff' }] }], nosplit: true },
  { s: 17.57, bg: 'black', fx: 'glitch', els: [T('САМА.', { size: 220, enter: 'slam', hlLine: 0 })], nosplit: true },
  { s: 18.21, bg: 'black', fx: 'whip', formulas: false, els: [FULL('v14_07_cat_dark', { x: 396, y: 960 })], z0: 1.15, z1: 1.05, nosplit: true },
  { s: 18.63, bg: 'green', fx: 'flash', els: [I('v14_05_cat_paw', { h: 720, y: 800, enter: 'drop' }), ST('FELIS', { at: 0.1, y: 1200, size: 110 })], shake: [0.1], nosplit: true },
  { s: 19.26, bg: 'black', fx: 'glitch', els: [T('ЗАЧЕМ?', { size: 180, enter: 'slam', bands: true })], nosplit: true },
  // ---------------- the mechanism: it can only breed inside a cat
  { s: 19.91, bg: 'black', fx: 'cut', els: [I('v14_03_parasite', { h: 440, y: 820, rot: -6 }),
      I('v14_03_parasite', { h: 230, x: 250, y: 560, at: 0.69, rot: 30 }), I('v14_03_parasite', { h: 230, x: 830, y: 600, at: 0.80, rot: -40 }),
      I('v14_03_parasite', { h: 200, x: 270, y: 1090, at: 0.92, rot: -20 }), I('v14_03_parasite', { h: 210, x: 820, y: 1080, at: 1.04, rot: 15 })], nosplit: true },
  { s: 21.87, bg: 'black', fx: 'whip', els: [
      I('v14_05_cat_paw', { h: 330, y: 520 }), I('v14_06_mouse_calm', { h: 230, y: 1010, at: 1.37 }),
      CY({ x: 470, y: 990, rx: 40, ry: 30, n: 4, size: 10, at: 1.6, stag: 0.05 }),
      { type: 'cycle', nodes: [{ x: 540, y: 520, label: 'КИШЕЧНИК КОШКИ', ly: -230, size: 60, at: 0.25, hl: 0.25 }, { x: 540, y: 1010, label: 'МЫШЬ', ly: 170, size: 56, at: 1.37 }],
        arrows: [{ from: 1, to: 0, at: 1.83, dur: 0.6, bend: 0.55 }, { from: 0, to: 1, at: 3.08, dur: 0.4, bend: 0.55, color: '#ffffff' }] }], nosplit: true },
  { s: 25.36, bg: 'black', fx: 'flash', els: [I('v14_08_cat_mouse', { h: 900, y: 820 })], shake: [0.05, 0.32], nosplit: true },
  // ---------------- it rewrites the signal in the brain
  { s: 26.24, bg: 'black', fx: 'cut', els: [I('v14_09_rat_brain', { ...RAT }), CY({ x: 402, y: 718, rx: 230, ry: 110, n: 12, at: 0.78, stag: 0.05 })], nosplit: true },
  { s: 28.07, bg: 'black', fx: 'glitch', els: [I('v14_09_rat_brain', { ...RAT, enter: 'none' }), CY({ x: 402, y: 718, rx: 230, ry: 110, n: 12, at: 0, stag: 0, alpha: 0.6 }),
      { type: 'signal', paths: [{ pts: [[100, 800], [260, 760], [420, 840]], at: 0.05, dur: 0.5, color: '#ffffff' }, { pts: [[100, 800], [300, 700], [470, 860]], at: 0.55, dur: 0.5 }] }], nosplit: true },
  { s: 29.26, bg: 'black', fx: 'cut', els: [I('v14_06_mouse_calm', { h: 520, y: 820, flip: true }), CY({ x: 787, y: 716, rx: 60, ry: 45, n: 5, size: 11, at: 0.1, stag: 0.04 })], nosplit: true },
  { s: 30.13, bg: 'black', fx: 'whip', els: [I('v14_05_cat_paw', { h: 640, y: 820, enter: 'fly' })], nosplit: true },
  { s: 30.89, bg: 'black', fx: 'cut', els: [I('v14_09_rat_brain', { ...RAT }), CY({ x: 402, y: 718, rx: 230, ry: 110, n: 12, at: 0, stag: 0, alpha: 0.45, spot: { x: 470, y: 860, r: 170, at: 0.69, ring: true } }), T('ЗАПАХ КОШКИ', { size: 62, y: 430, serif: false })], nosplit: true },
  { s: 32.32, bg: 'black', fx: 'flash', els: [I('v14_09_rat_brain', { ...RAT, enter: 'none' }), CY({ x: 402, y: 718, rx: 230, ry: 110, n: 12, at: 0, stag: 0, alpha: 0.45, spot: { x: 470, y: 860, r: 170, at: 0.23, ring: true } }), T('ЗАПАХ САМКИ', { size: 62, y: 430, serif: false, hlLine: 0 })], nosplit: true },
  { s: 33.43, bg: 'black', fx: 'cut', els: [T('МОЗГ ЗАРАЖЁННОЙ КРЫСЫ', { size: 54, y: 480, serif: false, color: '#ffffff' }), { type: 'bars', y: 700, rows: [{ label: 'СТРАХ', v0: 100, v1: 6, at: 0.3, dur: 0.8, dim: true, nonum: true }, { label: 'ВЛЕЧЕНИЕ', v0: 0, v1: 100, at: 1.0, dur: 0.5, nonum: true }] }], nosplit: true },
  { s: 34.65, bg: 'green', fx: 'flash', els: [I('v14_06_mouse_calm', { h: 400, x: 300, y: 900, flip: true, enter: 'none' }), I('v14_05_cat_paw', { h: 440, x: 790, y: 760, enter: 'drop' }), ST('AMOR', { at: 0.05, y: 1200, size: 120 })], shake: [0.05], nosplit: true },
  // ---------------- other animals
  { s: 35.39, bg: 'black', fx: 'whip', els: [I('v14_10_chimp', { h: 900, y: 840 }), CY({ x: 540, y: 525, rx: 70, ry: 55, n: 5, size: 12, at: 0.62, stag: 0.05 })], nosplit: true },
  { s: 36.56, bg: 'green', fx: 'cut', els: [I('v14_10_chimp', { h: 1500, y: 1150, enter: 'none' })], z0: 1.0, z1: 1.05, nosplit: true },
  { s: 37.39, bg: 'black', fx: 'whip', els: [I('v14_11_leopard', { h: 560, y: 820, enter: 'fly', from: -700 })], shake: [0.44], nosplit: true },
  { s: 38.58, bg: 'black', fx: 'cut', els: [I('v14_12_hyena_cub', { h: 760, y: 840 })], nosplit: true },
  { s: 39.92, bg: 'black', fx: 'flash', els: [I('v14_13_lion', { h: 860, y: 820, enter: 'drop' })], shake: [0.1], nosplit: true },
  { s: 40.47, bg: 'green', fx: 'gflash', els: [I('v14_13_lion', { h: 860, y: 820, enter: 'none' }), ST('MORS', { at: 0.33, y: 1200, size: 110 })], shake: [0.33], nosplit: true },
  { s: 41.51, bg: 'black', fx: 'flash', formulas: false, els: [FULL('v14_14_wolf_leader', { x: 706, y: 960, mx: -120 })], z0: 1.0, z1: 1.06, nosplit: true },
  { s: 42.49, bg: 'green', fx: 'gflash', els: [N({ from: 1, to: 46, dur: 0.6, fmt: v => X(Math.round(v)), sub: 'РАЗ ЧАЩЕ', size: 340, color: '#ffffff' })], shake: [0.6], nosplit: true },
  { s: 43.69, bg: 'black', fx: 'cut', formulas: false, els: [FULL('v14_14_wolf_leader', { x: 760, y: 1150, h: 2300 }), ST('DUX', { at: 0.41, y: 1200, size: 130 })], shake: [0.41], z0: 1.0, z1: 1.06, nosplit: true },
  // ---------------- people
  { s: 45.17, bg: 'black', fx: 'glitch', els: [T('А ЛЮДИ?', { size: 170, enter: 'slam', bands: true })], nosplit: true },
  { s: 45.90, bg: 'black', fx: 'cut', els: [{ type: 'people', n: 9, cols: 3, size: 210, y: 820, hl: [1, 5, 6], hlAt: 0.45, hlStag: 0.12, stag: 0.02 }], nosplit: true },
  { s: 47.59, bg: 'black', fx: 'blur', els: [I('v14_01_brain_parasites', { ...BRAIN, enter: 'focus' }), CY({ x: 522, y: 730, rx: 320, ry: 180, n: 14, at: 0.68, stag: 0.07, alpha: 0.85 })], z0: 1.0, z1: 1.08, nosplit: true },
  { s: 49.75, bg: 'black', fx: 'whip', formulas: false, els: [FULL('v14_15_car_crash', { x: 1250, y: 960, mx: -300 })], z0: 1.0, z1: 1.05, nosplit: true },
  { s: 51.22, bg: 'black', fx: 'cut', formulas: false, els: [FULL('v14_15_car_crash', { x: 770, y: 960, h: 2300 })], shake: [0.48], z0: 1.0, z1: 1.06, nosplit: true },
  { s: 52.09, bg: 'green', fx: 'gflash', els: [N({ from: 1, to: 2.5, dur: 0.6, fmt: v => X(v.toFixed(1).replace('.', ',')), sub: 'РАЗА ЧАЩЕ', size: 340, color: '#ffffff' })], shake: [0.6], nosplit: true },
  { s: 53.62, bg: 'black', fx: 'whip', els: [I('v14_16_statue_suit', { h: 1000, y: 860 }), CY({ x: 540, y: 470, rx: 65, ry: 65, n: 5, size: 12, at: 0.3, stag: 0.05 })], z0: 1.0, z1: 1.06 },
  { s: 55.87, bg: 'black', fx: 'cut', els: [{ type: 'people', n: 15, cols: 5, size: 160, y: 820, hl: [0, 2, 3, 6, 8, 9, 11, 13], hlAt: 0.6, hlStag: 0.06, stag: 0.02 }], nosplit: true },
  { s: 57.57, bg: 'black', fx: 'flash', els: [T('СТРАХ\nПРОВАЛА', { size: 130, y: 760, bands: true, enter: 'slam', serif: false }), { type: 'strike', x0: 170, y0: 880, x1: 910, y1: 700, at: 0.16, w: 18 }], shake: [0.16], nosplit: true },
  { s: 58.45, bg: 'black', fx: 'whip', formulas: false, els: [FULL('v14_18_statue_cliff', { x: 914, y: 960, my: -40 })], z0: 1.0, z1: 1.06, nosplit: true },
  { s: 59.18, bg: 'black', fx: 'glitch', els: [T('ПРИЧИНА?', { size: 150, enter: 'slam', hlLine: 0 })], nosplit: true },
  { s: 59.84, bg: 'green', fx: 'gflash', els: [T('ИЛИ\nСОВПАДЕНИЕ?', { size: 120, enter: 'slam', color: '#ffffff' })], nosplit: true },
  { s: 61.04, bg: 'black', fx: 'cut', els: [I('v14_01_brain_parasites', { ...BRAIN }), { type: 'vf', x: 522, y: 760, w: 820, h: 620, at: 0.2, color: '#3be06a', glow: true }, ST('?', { at: 0.75, y: 1220, size: 130, rot: 8 })], nosplit: true },
  { s: 62.52, bg: 'black', fx: 'blur', els: [I('v14_16_statue_suit', { h: 1050, y: 880, enter: 'focus' })], z0: 1.0, z1: 1.08, nosplit: true },
  { s: 64.31, bg: 'black', fx: 'cut', els: [I('v14_16_statue_suit', { h: 1900, y: 1400, enter: 'none' })], z0: 1.0, z1: 1.04, nosplit: true },
  { s: 64.87, bg: 'green', fx: 'flash', els: [I('v14_03_parasite', { h: 640, y: 800, enter: 'drop', rot: -10 }), ST('QUIS?', { at: 0.15, y: 1200, size: 120 })], shake: [0.05, 0.15], nosplit: true },
  // ---------------- STOP: total silence on «Но…»
  { s: 65.62, bg: 'black', fx: 'cut', formulas: false, quiet: true, els: [I('v14_02_statue_fear', { h: 1100, y: 860, alpha: 0.55, enter: 'none' })], z0: 1.0, z1: 1.1, nosplit: true },
  // ---------------- DROP
  { s: 67.28, bg: 'green', fx: 'flash', els: [{ type: 'rays', y: 820 }, I('v14_02_statue_fear', { h: 1000, y: 860 })], shake: [0.02], nosplit: true },
  { s: 69.46, bg: 'black', fx: 'glitch', els: [T('МИЛЛИОНЫ\nЛЕТ', { size: 125, enter: 'slam', hlLine: 0, bands: true })], nosplit: true },
  { s: 70.10, bg: 'black', fx: 'whip', formulas: false, els: [FULL('v14_18_statue_cliff', { x: 914, y: 960, mx: 120 })], z0: 1.0, z1: 1.06, nosplit: true },
  { s: 71.88, bg: 'black', fx: 'cut', formulas: false, els: [FULL('v14_17_mouse_hole', { x: 972, y: 960, mx: -420 })], z0: 1.0, z1: 1.05, nosplit: true },
  { s: 73.41, bg: 'green', fx: 'flash', els: [{ type: 'rays', y: 820 }, I('v14_04_mouse_scared', { h: 640, y: 820 }), ST('VITA', { at: 0.05, y: 1200, size: 120 })], shake: [0.05], nosplit: true },
  { s: 73.78, bg: 'black', fx: 'cut', els: [I('v14_02_statue_fear', { h: 1000, y: 860 })], z0: 1.0, z1: 1.06, nosplit: true },
  { s: 75.67, bg: 'black', fx: 'flash', els: [{ type: 'rays', y: 800, color: 'rgba(59,224,106,0.35)' }, I('v14_01_brain_parasites', { ...BRAIN, enter: 'focus', pulse: true })], z0: 1.0, z1: 1.06, nosplit: true },
  { s: 77.54, bg: 'green', fx: 'flash', els: [{ type: 'rays', y: 820 }, I('v14_16_statue_suit', { h: 1050, y: 880, enter: 'none' }), ST('MENS TUA', { at: 0.05, y: 1170, size: 92 })], shake: [0.05], nosplit: true },
  // ---------------- send it to a fearless friend
  { s: 78.08, bg: 'black', fx: 'whip', formulas: false, els: [FULL('v14_18_statue_cliff', { x: 914, y: 900, h: 2200, mx: -150 })], z0: 1.0, z1: 1.06, nosplit: true },
  { s: 79.69, bg: 'black', fx: 'glitch', els: [T('ОТПРАВЬТЕ\nДРУГУ', { size: 150, enter: 'slam', hlLine: 1, bands: true })], nosplit: true },
  { s: 80.71, bg: 'black', fx: 'cut', formulas: false, els: [FULL('v14_07_cat_dark', { x: 396, y: 960 })], z0: 1.0, z1: 1.12, nosplit: true },
];

// Re-time shots if the voiceover is ever regenerated (word-anchored map; identity when TIMEMAP is unset).
function RT(t) {
  if (typeof TIMEMAP === 'undefined' || !TIMEMAP) return t;
  const M = TIMEMAP;
  if (t <= M[0][0]) return t - M[0][0] + M[0][1];
  for (let i = 1; i < M.length; i++) if (t <= M[i][0]) { const [a0, b0] = M[i - 1], [a1, b1] = M[i]; return b0 + (t - a0) * (b1 - b0) / (a1 - a0); }
  const L = M[M.length - 1]; return t - L[0] + L[1];
}
function retime(raw) {
  for (const sh of raw) {
    const s0 = sh.s, s1 = RT(s0);
    const rel = v => +(RT(s0 + v) - s1).toFixed(3);
    for (const k of ['shake', 'flashAt', 'glitchAt']) if (sh[k]) sh[k] = sh[k].map(rel);
    sh.els = sh.els.map(e => { const o = { ...e }; for (const k of ['at', 'out', 'until', 'hlAt', 'fadeAt']) if (o[k] !== undefined && o[k] > 0) o[k] = rel(o[k]); return o; });
    sh.s = +s1.toFixed(3);
  }
  return raw;
}
function finalize(raw) {
  raw = retime(raw);
  const out = [];
  raw.forEach((sh, i) => {
    const nx = i + 1 < raw.length ? raw[i + 1].s : END;
    out.push(sh);
    const d = nx - sh.s;
    if (d > 1.6 && !sh.quiet && sh.els.every(e => SPLITTABLE.has(e.type))) {   // image-only shots: punch-in split
      const z1 = sh.z1 ?? 1.06;
      const flip = { black: 'green', green: 'black', paper: 'black' }[sh.bg || 'black'];
      out.push({
        ...sh, s: +(sh.s + d * 0.55).toFixed(3), fx: 'cut', bg: flip, formulas: true, z0: z1 * 1.12, z1: z1 * 1.18,
        shake: [], flashAt: [], glitchAt: [], split: true,
        els: sh.els.map(e => ({ ...e, enter: 'none', at: 0, static: true, tint: undefined, out: undefined, mx: 0, my: 0 })),
      });
    }
  });
  return out;
}
const SHOTS_DEF = finalize(RAW);
// beat-zoom only where the score has drums; phase restarts at each music section start
const PULSE_DEF = [[4.97, 14.28], [14.28, 19.26], [19.91, 26.24], [26.24, 35.39], [35.39, 45.17], [45.17, 59.18], [67.28, 78.08]];
const TITLE_DEF = { until: 2.5, y: 300, lines: [['ПАРАЗИТ В МОЗГЕ', false, 110], ['ОТКЛЮЧАЕТ СТРАХ', true, 118]] };
