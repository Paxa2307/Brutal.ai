// Video 10 — «Предела не существует» (Дэвид Гоггинс).
// finalize() snaps every cut to the 8th-note grid of the 125 BPM score and
// auto-splits long image shots with a punch-in cut on the beat.
const BEAT_S = 0.48, GRID = BEAT_S / 2, END = 84.7;
const I = (src, o = {}) => ({ type: 'img', src, x: 540, y: 820, h: 900, enter: 'pop', ...o });
const ST = (str, o = {}) => ({ type: 'stamp', str, at: 0.15, size: 96, ...o });
const T = (str, o = {}) => ({ type: 'text', str, serif: true, size: 120, y: 760, enter: 'blur', ...o });
const SC = (src, o = {}) => I(src, { h: 680, enter: 'focus', frame: true, ...o });
const PH = (src, o = {}) => I(src, { h: 760, enter: 'focus', frame: true, ...o });      // real photo card
const FULL = (src, o = {}) => I(src, { h: 1920, enter: 'none', ...o });
const N = (o) => ({ type: 'num', y: 800, size: 300, dur: 0.7, ...o });

const RAW = [
  // ---------------- hook: real photo from the first frame
  { s: 0.00, bg: 'black', formulas: false, els: [FULL('g_badwater_run_v', { x: 540, y: 980, h: 1800 })], z0: 1.0, z1: 1.08, nosplit: true },
  { s: 1.16, bg: 'black', fx: 'cut', els: [N({ from: 0, to: 160, dur: 0.9, sub: 'КИЛОМЕТРОВ' })], nosplit: true },
  { s: 2.40, bg: 'black', fx: 'glitch', els: [I('v12_02_broken_feet', { h: 1100 })], nosplit: true },
  { s: 3.02, bg: 'green', fx: 'flash', els: [I('v12_02_broken_feet', { h: 1100, enter: 'none' }), ST('FRACTURA', { at: 0.1, y: 1200 })], shake: [0.1], nosplit: true },
  { s: 3.79, bg: 'black', fx: 'whip', els: [PH('g_badwater_water', { rot: -2 })], nosplit: true },
  { s: 5.19, bg: 'black', fx: 'zoom', formulas: false, els: [FULL('g_badwater_water', { x: 900, y: 900, h: 1500 })], nosplit: true },
  // ---------------- who he was
  { s: 6.17, bg: 'black', fx: 'flash', formulas: false, els: [FULL('g_portrait', { y: 900, h: 1700 }), T('ДЭВИД ГОГГИНС', { size: 70, y: 1180, serif: false, at: 0.3, enter: 'blur', sub: 'NAVY SEAL · УЛЬТРАМАРАФОНЕЦ', subSize: 34 })], z0: 1.0, z1: 1.06, nosplit: true },
  { s: 7.35, bg: 'black', fx: 'cut', els: [PH('g_before', { h: 740, y: 600, rot: -2 }), N({ from: 0, to: 135, dur: 1.0, sub: 'КИЛОГРАММОВ', at: 0.9, y: 1160, size: 190, bands: false })], nosplit: true, shake: [1.9] },
  { s: 10.06, bg: 'black', fx: 'blur', formulas: false, els: [FULL('v12_04_exterminator', { x: 430, y: 960 })], z0: 1.0, z1: 1.08, nosplit: true },
  { s: 10.70, bg: 'black', fx: 'glitch', els: [I('v12_03_cockroach', { h: 950, drot: 12 })], nosplit: true },
  { s: 11.92, bg: 'black', fx: 'cut', els: [I('v12_17_statue_rise', { h: 760, alpha: 0.9 })], nosplit: true },
  { s: 13.81, bg: 'black', fx: 'glitch', els: [I('v12_17_statue_rise', { h: 760, enter: 'none' }), ST('NULLA SPES', { at: 0.7, y: 1150 })], shake: [0.7], nosplit: true },
  // ---------------- the transformation
  { s: 15.41, bg: 'black', fx: 'whip', els: [PH('g_before_after', { h: 600, y: 620, rot: 2 }), N({ from: 0, to: 48, dur: 1.2, fmt: v => '−' + Math.round(v), sub: 'КИЛОГРАММОВ', at: 0.4, y: 1160, size: 200, bands: false })], nosplit: true },
  { s: 17.22, bg: 'green', fx: 'gflash', els: [N({ from: 0, to: 3, dur: 0.4, sub: 'МЕСЯЦА', size: 360 })], nosplit: true },
  { s: 18.03, bg: 'black', fx: 'flash', formulas: false, els: [FULL('g_cargo_net', { x: 120, y: 960 })], z0: 1.0, z1: 1.08, nosplit: true },
  // ---------------- Hell Week
  { s: 19.86, bg: 'black', fx: 'glitch', els: [T('АДСКАЯ\nНЕДЕЛЯ', { size: 150, bands: true, hlLine: 1, enter: 'slam' })], shake: [0.05], nosplit: true },
  { s: 21.49, bg: 'black', fx: 'cut', formulas: false, els: [FULL('v12_06_surf_torture', { x: 540, y: 960 })], z0: 1.0, z1: 1.1, nosplit: true },
  { s: 23.54, bg: 'black', fx: 'cut', els: [I('v5_07_hourglass', { h: 1100, alpha: 0.25, enter: 'none' }), N({ from: 0, to: 4, dur: 0.5, sub: 'ЧАСА СНА ЗА 5 СУТОК', size: 340 })], nosplit: true },
  { s: 25.38, bg: 'paper', fx: 'flash', formulas: false, els: [I('v12_08_bell', { h: 1100 })], nosplit: true },
  { s: 26.48, bg: 'black', fx: 'whip', els: [FULL('v12_07_log_pt', { x: 540, y: 960 })], nosplit: true },
  { s: 27.49, bg: 'green', fx: 'gflash', els: [N({ from: 1, to: 3, dur: 0.4, sub: 'РАЗА', size: 380 })], shake: [0.4], nosplit: true },
  { s: 28.73, bg: 'black', fx: 'cut', formulas: false, els: [FULL('v12_06_surf_torture', { x: 300, y: 900 })], nosplit: true },
  { s: 30.06, bg: 'black', fx: 'glitch', els: [I('v12_09_knee', { h: 1100 })], shake: [0.9], nosplit: true },
  { s: 32.06, bg: 'black', fx: 'cut', formulas: false, els: [FULL('v12_07_log_pt', { x: 1000, y: 960 })], nosplit: true },
  { s: 33.36, bg: 'green', fx: 'flash', els: [{ type: 'rays', y: 820 }, I('v12_17_statue_rise', { h: 760, enter: 'none' }), ST('INVICTUS', { at: 0.1, y: 1180 })], shake: [0.1], nosplit: true },
  // ---------------- 100 miles
  { s: 34.10, bg: 'black', fx: 'glitch', els: [{ type: 'year', val: '2005', roman: 'MMV', roll: 0.5 }], nosplit: true },
  { s: 35.10, bg: 'black', fx: 'cut', formulas: false, els: [FULL('v12_10_night_road', { x: 520, y: 960 }), N({ from: 0, to: 160, dur: 0.8, sub: 'КМ ЗА СУТКИ', y: 560, size: 220, at: 0.3 })], z0: 1.0, z1: 1.08, nosplit: true },
  { s: 37.92, bg: 'black', fx: 'glitch', els: [I('v12_02_broken_feet', { h: 1100 })], shake: [0.5], nosplit: true },
  { s: 40.18, bg: 'black', fx: 'glitch', els: [I('v12_11_kidneys', { h: 620, pulse: true })], shake: [0.2], nosplit: true },
  { s: 41.18, bg: 'black', fx: 'cut', els: [I('v12_11_kidneys', { h: 620, enter: 'none' }), ST('SANGUIS', { at: 0.6, y: 1150 })], shake: [0.6], nosplit: true },
  { s: 42.34, bg: 'black', fx: 'whip', formulas: false, els: [FULL('v12_10_night_road', { x: 820, y: 1000, h: 2100 })], nosplit: true },
  { s: 43.39, bg: 'green', fx: 'gflash', els: [N({ from: 0, to: 19, dur: 0.6, sub: 'ЧАСОВ', size: 360 })], shake: [0.6], nosplit: true },
  // ---------------- Badwater (real photos)
  { s: 45.01, bg: 'black', fx: 'flash', formulas: false, els: [FULL('v12_12_death_valley', { x: 540, y: 960 })], z0: 1.0, z1: 1.08, nosplit: true },
  { s: 46.02, bg: 'black', fx: 'cut', els: [PH('g_badwater_run', { h: 620, y: 620, rot: 2 }), N({ from: 0, to: 217, dur: 0.8, sub: 'КИЛОМЕТРОВ', y: 1160, size: 190, at: 0.4, bands: false })], nosplit: true },
  { s: 48.50, bg: 'black', fx: 'glitch', els: [PH('g_badwater_water', { rot: -2 }), ST('+50°', { at: 0.4, y: 1250, size: 130 })], shake: [0.4], nosplit: true },
  // ---------------- the hole in the heart
  { s: 49.81, bg: 'black', fx: 'blur', formulas: false, els: [I('v12_13_heart_hole', { h: 1000, pulse: true })], nosplit: true },
  { s: 51.52, bg: 'black', fx: 'zoom', formulas: false, els: [I('v12_13_heart_hole', { h: 2200, x: 400, y: 1180, enter: 'none' }), { type: 'circle', x: 540, y: 820, rx: 220, ry: 190, at: 0.2 }], nosplit: true },
  { s: 52.85, bg: 'black', fx: 'flash', formulas: false, els: [PH('g_badwater_finish', { rot: 2 })], nosplit: true },
  // ---------------- 4030 pull-ups
  { s: 54.64, bg: 'black', fx: 'glitch', els: [{ type: 'year', val: '2013', roman: 'MMXIII', roll: 0.5 }], nosplit: true },
  { s: 55.92, bg: 'black', fx: 'whip', els: [I('v12_14_pullup_bar', { h: 700, alpha: 0.35, enter: 'none' }), N({ from: 0, to: 4030, dur: 1.3, sub: 'ПОДТЯГИВАНИЙ', size: 280 })], shake: [1.3], nosplit: true },
  { s: 57.50, bg: 'black', fx: 'cut', els: [I('v12_15_torn_hands', { h: 700 }), ST('17 ЧАСОВ', { at: 0.3, y: 1150, size: 110 })], shake: [0.3], nosplit: true },
  { s: 58.77, bg: 'black', fx: 'flash', formulas: false, els: [PH('g_pullups_tv', { rot: -2 })], nosplit: true },
  { s: 59.10, bg: 'green', fx: 'flash', els: [PH('g_pullups_tv', { rot: -2, enter: 'none' }), ST('RECORD', { at: 0.1, y: 1250 })], shake: [0.1], nosplit: true },
  // ---------------- why it's possible
  { s: 59.72, bg: 'black', fx: 'glitch', els: [T('?', { size: 520, y: 700, enter: 'slam', hlLine: 0 })], z0: 1, z1: 1.15, nosplit: true },
  { s: 60.72, bg: 'black', fx: 'blur', els: [I('11_brain', { h: 600, y: 520, alpha: 0.35, enter: 'none' }), T('ТИМ НОУКС', { size: 110, bands: true, sub: 'ФИЗИОЛОГ · КЕЙПТАУН', subSize: 40, y: 900 })], nosplit: true },
  { s: 62.31, bg: 'black', fx: 'cut', els: [I('v12_16_fuel_gauge', { h: 760 }), ST('НЕТ', { at: 0.6, size: 150, y: 1150 })], shake: [0.6], nosplit: true },
  { s: 63.95, bg: 'green', fx: 'gflash', els: [I('11_brain', { h: 680, pulse: true })], nosplit: true },
  { s: 65.07, bg: 'black', fx: 'cut', els: [{ type: 'bars', y: 700, rows: [{ label: 'МОЗГ ГОВОРИТ «СТОП»', v1: 40, at: 0.2, dur: 0.6, nonum: true, dim: true }, { label: 'НАСТОЯЩИЙ ПРЕДЕЛ', v1: 100, at: 1.0, dur: 0.8, nonum: true }] }], nosplit: true },
  { s: 68.34, bg: 'black', fx: 'flash', formulas: false, els: [FULL('g_portrait', { y: 900, h: 1700 })], z0: 1.05, z1: 1.12, nosplit: true },
  { s: 69.41, bg: 'black', fx: 'glitch', els: [I('v12_16_fuel_gauge', { h: 760, enter: 'none' })], shake: [0.8], nosplit: true },
  { s: 71.05, bg: 'green', fx: 'gflash', els: [N({ from: 0, to: 40, dur: 0.6, suffix: '%', size: 380, at: 0.4 })], shake: [1.0], nosplit: true },
  // ---------------- TENSE
  { s: 72.59, bg: 'black', fx: 'cut', formulas: false, els: [FULL('v12_10_night_road', { x: 520, y: 960 })], z0: 1.0, z1: 1.1, nosplit: true },
  { s: 73.90, bg: 'black', fx: 'glitch', formulas: false, els: [I('v12_17_statue_rise', { h: 760, enter: 'none' }), ST('FINIS?', { at: 0.1, y: 1150 })], shake: [0.1], nosplit: true },
  // ---------------- STOP: total silence
  { s: 74.95, nosnap: true, bg: 'black', fx: 'cut', formulas: false, quiet: true, els: [FULL('g_portrait', { y: 900, h: 1700, alpha: 0.9 })], z0: 1.0, z1: 1.12, nosplit: true },
  // ---------------- DROP
  { s: 76.25, nosnap: true, bg: 'black', fx: 'flash', formulas: false, els: [FULL('v12_18_mountain', { x: 540, y: 960 })], shake: [0.02], z0: 1.0, z1: 1.08, nosplit: true },
  { s: 76.75, bg: 'green', fx: 'flash', els: [{ type: 'rays', y: 820 }, I('v12_01_statue_runner', { h: 1250, y: 860 }), ST('ULTRA', { at: 0.1, y: 1250, size: 130 })], shake: [0.1], nosplit: true },
  { s: 78.55, bg: 'black', fx: 'whip', formulas: false, els: [FULL('g_desert_run', { x: 540, y: 960, h: 1920 })], z0: 1.0, z1: 1.08, nosplit: true },
  { s: 80.81, bg: 'black', fx: 'flash', formulas: false, els: [PH('g_ironman_finish', { h: 1100, rot: -2 })], nosplit: true },
  { s: 81.81, bg: 'black', fx: 'glitch', els: [I('v12_17_statue_rise', { h: 760 }), ST('НЕ КОНЕЦ', { at: 0.3, y: 1150, size: 110 })], shake: [0.3], nosplit: true },
  { s: 83.14, nosnap: true, bg: 'green', fx: 'flash', els: [{ type: 'rays', y: 820 }, PH('g_badwater_finish', { rot: 2, enter: 'none' }), ST('40%', { at: 0.1, y: 1110, size: 160 })], shake: [0.1], nosplit: true, z0: 1.0, z1: 1.04 },
];

// Re-time shots written for the old voiceover onto the new one (word-anchored map).
function RT(t) {
  if (typeof TIMEMAP === 'undefined') return t;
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
  const snap = s => (s === 0 ? 0 : Math.round(s / GRID) * GRID);
  const out = [];
  raw.forEach((sh, i) => {
    const nx = i + 1 < raw.length ? raw[i + 1].s : END;
    out.push(sh);
    const d = nx - sh.s;
    if (d > 1.3 && !sh.nosplit && sh.els.every(e => SPLITTABLE.has(e.type))) {
      const z1 = sh.z1 ?? 1.06;
      const flip = { black: 'green', green: 'black', paper: 'black' }[sh.bg || 'black'];
      out.push({
        ...sh, s: sh.s + d * 0.55, fx: 'cut', bg: flip, formulas: true, z0: z1 * 1.12, z1: z1 * 1.18,
        shake: [], flashAt: [], glitchAt: [], split: true,
        els: sh.els.map(e => ({ ...e, enter: 'none', at: 0, static: true, tint: undefined, out: undefined })),
      });
    }
  });
  let prev = -1;
  for (const sh of out) {
    let s = sh.nosnap ? sh.s : snap(sh.s);
    if (s <= prev) s = prev + GRID;
    sh.s = +s.toFixed(3); prev = sh.s;
  }
  return out;
}
const SHOTS_DEF = finalize(RAW);
const PULSE_DEF = [[0, 49.44], [54.24, 72.48], [76.25, END]];
const TITLE_DEF = { until: 2.2, y: 300, lines: [['ПРЕДЕЛА', false, 110], ['НЕ СУЩЕСТВУЕТ', true, 120]] };
