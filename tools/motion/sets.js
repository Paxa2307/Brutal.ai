// sets.js: shared stage for "Born Into" paper episodes: timing, camera, crowd, sets, graphics, typography.
(function (G) {
  'use strict';
  const S = {}, W = 1920, H = 1080; S.W = W; S.H = H;
  let ctx; S.use = c => { ctx = c; K.use(c); };
  const { seg, ease, lerp } = K; S.seg = seg; S.ease = ease; S.lerp = lerp;
  S.GROUND = 900;

  // ---------- narration timing ----------
  const idx = (ph, from = 0) => { const i = AL.text.indexOf(ph, from); if (i < 0) throw new Error('phrase not in narration: ' + ph); return i; };
  S.T = (ph, from) => AL.s[idx(ph, from)];                         // start of phrase (seconds into section)
  S.TE = (ph, from) => { const i = idx(ph, from); return AL.e[i + ph.length - 1]; };
  const talkCache = new Map();
  S.talk = (t, ph) => {     // mouth opening for a spoken quote, driven by vowel timings
    let v = talkCache.get(ph);
    if (!v) { v = []; const i = idx(ph); for (let k = i; k < i + ph.length; k++) if ('aeiouyAEIOUY'.includes(AL.text[k])) v.push([AL.s[k], AL.e[k]]); talkCache.set(ph, v); }
    for (const [a, b] of v) if (t >= a - .02 && t <= b + .04) return Math.sin(Math.PI * (t - a + .02) / (b - a + .06));
    return 0;
  };
  S.on = (t, a, b) => t >= a && t < b;

  // ---------- camera ----------
  // cam {x, y, z, r}: x/y offsets at subject depth, z zoom, r roll (rad)
  S.mv = (u, D, a, b, e = ease) => { const k = e(Math.min(1, Math.max(0, u / D))); const o = {}; for (const f of ['x', 'y', 'z', 'r']) o[f] = lerp(a[f] ?? (f === 'z' ? 1 : 0), b[f] ?? (f === 'z' ? 1 : 0), k); return o; };
  S.layer = (cam, p, fn) => {
    const s = 1 + ((cam.z ?? 1) - 1) * p;
    ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate((cam.r || 0) * p); ctx.scale(s, s); ctx.translate(-W / 2 - (cam.x || 0) * p, -H / 2 - (cam.y || 0) * p);
    fn(); ctx.restore();
  };
  S.sky = (a, b) => { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); };
  S.fill = c => { ctx.fillStyle = c; ctx.fillRect(0, 0, W, H); };
  S.haze = (a, col = '#9a8e98') => { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.restore(); };
  S.glow = (x, y, r, col, a = .8, mode = 'soft-light') => { ctx.save(); ctx.globalCompositeOperation = mode; const g = ctx.createRadialGradient(x, y, 5, x, y, r); g.addColorStop(0, col.replace('A', a)); g.addColorStop(1, col.replace('A', 0)); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore(); };
  S.snow = (cam, t, p, n, seed, size, col = '#f8f3e8') => {
    const r = K.rng(seed);
    S.layer(cam, p, () => { ctx.fillStyle = col; for (let i = 0; i < n; i++) { const x0 = r() * 2800 - 440, sp = 40 + r() * 50, ph = r() * 10, sz = size * (.6 + r() * .6), y0 = r() * 1500;
      const y = ((y0 + t * sp * (1 + p)) % 1500) - 250, x = x0 + Math.sin(t * .8 + ph) * 22; ctx.globalAlpha = .9; ctx.beginPath(); ctx.arc(x, y, sz, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; });
  };
  S.dust = (cam, t, p, n, seed, col = 'rgba(255,240,210,.5)') => { // floating motes in lamp light
    const r = K.rng(seed); S.layer(cam, p, () => { ctx.fillStyle = col; for (let i = 0; i < n; i++) { const x = r() * W + Math.sin(t * .3 + i) * 30, y = (r() * H - t * (6 + r() * 10)) % H; ctx.beginPath(); ctx.arc(x, y < 0 ? y + H : y, 1.5 + r() * 2, 0, 7); ctx.fill(); } });
  };

  // ---------- typography ----------
  S.font = (sz, kind = 'serif', w = 900) => kind === 'type' ? `${sz}px "Special Elite"` : `${w} ${sz}px "Playfair Display"`;
  S.text = (txt, x, y, o = {}) => { ctx.save(); ctx.font = o.font || S.font(o.size || 48); ctx.fillStyle = o.col || '#2a2018'; ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle';
    if (o.alpha != null) ctx.globalAlpha = o.alpha; if (o.rot) { ctx.translate(x, y); ctx.rotate(o.rot); x = y = 0; } ctx.fillText(txt, x, y); ctx.restore(); };
  S.label = (txt, x, y, k, o = {}) => {     // typed caption on a torn paper strip; k: 0..1 typed fraction
    if (k <= 0) return; ctx.save(); ctx.globalAlpha = Math.min(1, k * 4) * (o.alpha ?? 1); ctx.font = S.font(o.size || 34, 'type'); const w = ctx.measureText(txt).width;
    const al = o.align || 'left', x0 = al === 'center' ? x - w / 2 - 30 : al === 'right' ? x - w - 60 : x;
    ctx.translate(x0, y); ctx.rotate(o.rot || 0); K.rect(0, -36, w + 60, 72, o.paper || '#efe3c8', { lift: 6, key: 'lbl' + txt });
    ctx.fillStyle = o.col || '#2a2018'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(txt.slice(0, Math.ceil(Math.min(1, k * 1.6) * txt.length)), 30, 2); ctx.restore();
  };
  S.stamp = (txt, x, y, k, o = {}) => {  // rubber stamp that slams down
    if (k <= 0) return; const s = k < .25 ? lerp(2.2, 1, ease(k / .25)) : 1; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -.08); ctx.scale(s, s); ctx.globalAlpha = Math.min(1, k * 5) * .92;
    ctx.font = S.font(o.size || 54, 'serif', 900); const w = ctx.measureText(txt).width; ctx.strokeStyle = o.col || '#a8241c'; ctx.lineWidth = 6; ctx.strokeRect(-w / 2 - 24, -o.size * .75 || -40, w + 48, (o.size || 54) * 1.5);
    ctx.fillStyle = o.col || '#a8241c'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 4); ctx.restore(); };

  // ---------- generic people ----------
  const SKINS = ['#e2b48c', '#f0c9a4', '#eebc9c', '#f3d3b5', '#d9a77f', '#c99572'];
  const HAIRC = ['#2b1d15', '#3a281c', '#1f1510', '#5a3a22', '#8a5a2a', '#6f6a66', '#b88a4a'];
  const COATS = ['#4a5a6a', '#5a4636', '#3d4a3a', '#6a4a4a', '#3a3a4a', '#7a6a55', '#4a3d33', '#55606e'];
  const pcache = new Map();
  S.person = (seed, o = {}) => {   // a random period passer-by, stable per seed
    const key = seed + JSON.stringify(o); if (pcache.has(key)) return pcache.get(key);
    const r = K.rng(seed * 7919 + 13), pick = a => a[Math.floor(r() * a.length)];
    const female = o.female ?? r() < .4, age = o.age ?? Math.floor(20 + r() * 45), kid = age < 14;
    const p = { name: 'x' + seed, age, skin: pick(SKINS), headR: kid ? 58 : 52 + r() * 8, scale: kid ? .72 : .9 + r() * .15, bodyW: 58 + r() * 18, bodyH: kid ? 150 : 160 + r() * 26, legH: kid ? 100 : 112 + r() * 20,
      hairCol: age > 55 ? '#8c8480' : pick(HAIRC), coat: pick(COATS), trousers: pick(['#2c2a33', '#3a332b', '#2a2e38', '#4a4038']), iris: pick(['#4a2f1c', '#3c5a74', '#3f6a4a', '#2e2620']),
      blinkOff: r() * 4, jaw: .9 + r() * .25, long: .95 + r() * .15, nose: pick(['', '', 'long', 'hook']), eyeSize: .9 + r() * .2 };
    if (female) Object.assign(p, { hair: pick([K.HAIR.bun, K.HAIR.wavy]), outfit: 'dress', coat: pick(['#6b3a4a', '#3b3a4a', '#4a5a6a', '#7a5a3a', '#5a6a4a']), blush: .3, headR: 50 + r() * 6 });
    else Object.assign(p, { hair: pick([K.HAIR.messy, K.HAIR.slick, K.HAIR.slick]), outfit: kid ? 'coat' : pick(['coat', 'suit', 'suit']), hat: kid ? 'newsboy' : pick(['fedora', 'bowler', 'newsboy', 'fedora', null]),
      hatCol: pick(['#34363d', '#4a3b30', '#1d1b1b', '#5b4a3a']), moustache: !kid && r() < .35, stubble: !kid && r() < .3, tie: pick(['#8c1c1c', '#262626', '#3a4a6a', '#5a4a2a']) });
    if (o.extra) Object.assign(p, o.extra);
    p.sleeve = p.coat; p.shirt = '#efe8da';
    pcache.set(key, p); return p;
  };
  S.crowd = (t, list) => { for (const c of list) K.character(c.ch, c.x + (c.walk ? ((t * c.walk) % 2600) - 300 : 0), c.y, { time: t, expr: c.expr || 'neutral', turn: c.turn || 0, scale: c.s || 1, flip: c.flip, pose: c.walk ? { legs: 'walk', phase: t * 6 + c.x, sh: [Math.sin(t * 6 + c.x) * .3, -Math.sin(t * 6 + c.x) * .3], el: [.2, .2] } : c.pose }); };

  // ---------- buildings & streets ----------
  S.tenement = (x, w, h, col, seed, t, o = {}) => {
    const r = K.rng(seed), top = S.GROUND - h, lit = o.lit ?? .4;
    K.rect(x, top, w, h, col, { lift: 7, key: 'ten' + seed + w });
    K.rect(x - 8, top - 18, w + 16, 22, K.shade(col, -.25), { lift: 4, key: 'cor' + seed + w });
    const cols = Math.floor(w / 70), rows = Math.floor((h - (o.shop ? 200 : 140)) / 92);
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      const wx = x + 22 + i * 70, wy = top + 40 + j * 92, on = r() < lit;
      K.rect(wx, wy, 38, 56, on ? (o.win || '#f2c97a') : (o.off || '#3d3a48'), { lift: 2, key: `w${seed}_${i}_${j}`, shadow: .25 });
      K.rect(wx - 4, wy - 8, 46, 8, K.shade(col, .18), { lift: 2, key: `l${seed}_${i}_${j}`, shadow: .2 });
      if (on && r() < .5) K.rect(wx + 2, wy + 2, 16, 52, '#d8b89a', { lift: 1, key: `c${seed}_${i}_${j}`, shadow: 0 });
    }
    if (o.escape !== false) { ctx.save(); ctx.strokeStyle = '#2a2220'; ctx.lineWidth = 4; for (let j = 0; j < rows; j++) { const fy = top + 100 + j * 92; ctx.strokeRect(x + w * .55, fy, w * .35, 6); K.line([[x + w * .55, fy], [x + w * .9, fy - 92 * .9]], '#2a2220', 3); } ctx.restore(); }
    if (o.laundry !== false) { const ly = top + 160; K.curveLine([x + 10, ly], [x + w / 2, ly + 40], [x + w - 10, ly], '#3a302a', 2);
      ['#c94b3a', '#e8dcc2', '#5b7a99', '#e3c35a'].forEach((c, k) => { const lx = x + 40 + k * (w - 80) / 4, sw = Math.sin(t * 2 + k + seed); ctx.save(); ctx.translate(lx, ly + 18 + k % 2 * 6); ctx.rotate(sw * .05); K.poly([[0, 0], [34, 0], [32, 42], [2, 42]], c, { lift: 3, key: `cl${seed}${k}` }); ctx.restore(); }); }
  };
  S.skyline = (cam, p, col, o = {}) => S.layer(cam, p, () => {  // lower Manhattan, 1910s–50s, Woolworth tower in the middle
    const G0 = S.GROUND;
    K.poly([[-500, G0 - 260], [200, G0 - 330], [200, G0 - 420], [380, G0 - 420], [380, G0 - 300], [700, G0 - 360], [700, G0 - 470], [800, G0 - 470], [800, G0 - 360], [880, G0 - 380], [880, G0 - 600], [905, G0 - 640], [905, G0 - 720], [920, G0 - 790], [935, G0 - 720], [935, G0 - 640], [960, G0 - 600], [960, G0 - 380],
      [1150, G0 - 350], [1150, G0 - 450], [1260, G0 - 450], [1260, G0 - 340], [1500, G0 - 380], [1500, G0 - 300], [2500, G0 - 280], [2500, 1500], [-500, 1500]], col, { lift: 5, key: 'sky' + col });
    if (o.lights) { const r = K.rng(4); ctx.fillStyle = '#f2c97a'; for (let i = 0; i < 90; i++) { const x = r() * 2400 - 300, y = G0 - 100 - r() * 250; ctx.globalAlpha = .55; ctx.fillRect(x, y, 6, 8); } ctx.globalAlpha = 1; }
  });
  S.lamp = (x, t, o = {}) => {
    const G0 = S.GROUND; K.rect(x - 9, G0 - 540, 18, 540, '#2b2523', { lift: 5, key: 'lp' });
    K.poly([[x - 40, G0 - 600], [x + 40, G0 - 600], [x + 30, G0 - 540], [x - 30, G0 - 540]], o.off ? '#8a8270' : '#f6d98c', { lift: 4, key: 'lpg' + !!o.off });
    K.poly([[x - 50, G0 - 600], [x + 50, G0 - 600], [x, G0 - 640]], '#2b2523', { lift: 4, key: 'lpt' });
    if (!o.off) { ctx.save(); ctx.globalCompositeOperation = 'soft-light'; const fl = .85 + .15 * Math.sin(t * 9) * Math.sin(t * 3.3);
      const g = ctx.createRadialGradient(x, G0 - 570, 10, x, G0 - 420, 520); g.addColorStop(0, `rgba(255,220,140,${.9 * fl})`); g.addColorStop(1, 'rgba(255,220,140,0)'); ctx.fillStyle = g; ctx.fillRect(x - 600, G0 - 1100, 1200, 1300); ctx.restore(); }
  };
  // the Ferrante bakery front; o.sign text, o.dark for a closed shop
  S.bakery = (x, t, o = {}) => {
    const G0 = S.GROUND; K.rect(x, G0 - 440, 820, 440, o.wall || '#7a4e3c', { lift: 8, key: 'bk' + (o.wall || '') });
    K.rect(x + 40, G0 - 340, 360, 250, o.dark ? '#2e2a30' : '#f3d9a0', { lift: 3, key: 'bkw' + !!o.dark });
    if (!o.dark) { for (let k = 0; k < 6; k++) K.ellipse(x + 90 + k * 52, G0 - 130, 24, 13, '#c98a4b', { lift: 2 }); for (let k = 0; k < 4; k++) K.ellipse(x + 120 + k * 70, G0 - 175, 30, 18, '#b5763c', { lift: 2 }); }
    K.rect(x + 460, G0 - 340, 130, 340, o.door || '#3f5a4a', { lift: 3, key: 'bkd' + (o.door || '') }); K.ellipse(x + 570, G0 - 170, 6, 6, '#d9b45a', { lift: 1 });
    for (let k = 0; k < 9; k++) K.poly([[x + 20 + k * 70, G0 - 410], [x + 90 + k * 70, G0 - 410], [x + 100 + k * 70, G0 - 350], [x + 30 + k * 70, G0 - 350]], k % 2 ? '#e9dfc9' : (o.awning || '#a8322a'), { lift: 4, key: 'aw' + k + (o.awning || '') });
    K.rect(x + 60, G0 - 520, 540, 76, '#efe3c8', { lift: 5, key: 'sign' }); S.text(o.sign || 'PANETTERIA FERRANTE', x + 330, G0 - 481, { font: S.font(o.signSize || 44, 'type'), col: '#3b2e25' });
    if (o.snow !== false) K.blob([[x + 30, G0 - 92], [x + 200, G0 - 104], [x + 410, G0 - 92], [x + 410, G0 - 84], [x + 30, G0 - 84]], '#f8f3e8', { lift: 2 });
  };
  // a ground plane: sidewalk + street
  S.ground = (o = {}) => { K.rect(-900, S.GROUND, 3800, 400, o.walk || '#bdb0a2', { lift: 0, key: 'walk' + (o.walk || '') }); K.rect(-900, S.GROUND + 120, 3800, 400, o.street || '#cfc6bd', { lift: 6, key: 'street' + (o.street || '') }); };
  // Mulberry Street 1915, the full exterior (shot 1 of the demo, generalised)
  S.mulberry = (cam, t, o = {}) => {
    const night = o.night ?? true;
    S.sky(night ? '#2f3e5c' : '#b9c3c9', night ? '#8c7f86' : '#e6dcc8');
    S.layer(cam, .05, () => K.ellipse(1520, 160, 62, 62, night ? '#f6ecd2' : '#fff6dc', { lift: 4 }));
    S.skyline(cam, .15, night ? '#53607a' : '#9aa6b4');
    S.haze(.18, night ? '#9a8e98' : '#e8e0d0');
    S.layer(cam, .45, () => { S.tenement(-220, 520, 760, '#7d5e52', 3, t, { lit: night ? .45 : .1 }); S.tenement(330, 440, 820, '#6d5a5e', 5, t, { lit: night ? .4 : .1 }); S.tenement(1290, 520, 780, '#86604a', 7, t, { lit: night ? .5 : .1 }); S.tenement(1840, 480, 700, '#6f5550', 9, t, { lit: night ? .4 : .1 }); });
    S.haze(.1, night ? '#9a8e98' : '#e8e0d0');
    if (o.snow !== false) S.snow(cam, t, .3, 70, 11, 3);
    S.layer(cam, 1, () => { S.ground(); S.bakery(o.bakeryX ?? 40, t, o.bakery || {}); if (o.lamp !== false) S.lamp(o.lampX ?? 1330, t, { off: !night }); if (o.front) o.front(); });
    if (o.snow !== false) S.snow(cam, t, 1.35, 40, 23, 6);
  };

  // ---------- interiors ----------
  S.wallpaper = (cols = ['#7d4c3f', '#86564a'], w = 120) => { for (let k = 0; k < 30; k++) K.rect(-700 + k * w, -400, w / 2, 1900, cols[k % 2], { lift: 0, shadow: 0, key: 'wp' + k + cols[0] }); };
  S.floor = (y, col = '#5a3e2e') => K.rect(-900, y, 3800, 900, col, { lift: 6, key: 'fl' + col + y });
  S.window = (x, y, w, h, o = {}) => {   // window with night/day outside, falling snow, optional curtains
    K.rect(x, y, w, h, o.out || '#2f3e5c', { lift: 3, key: 'win' + x + y });
    if (o.snowT != null) { const r = K.rng(x); ctx.fillStyle = '#f8f3e8'; for (let i = 0; i < 30; i++) { const yy = (r() * h + o.snowT * 60) % h; ctx.beginPath(); ctx.arc(x + 10 + r() * (w - 20), y + yy, 3, 0, 7); ctx.fill(); } }
    if (o.cross !== false) { K.rect(x + w / 2 - 6, y, 12, h, o.frame || '#5a3e2e', { lift: 2, key: 'wx' + x }); K.rect(x, y + h / 2 - 6, w, 12, o.frame || '#5a3e2e', { lift: 2, key: 'wy' + x }); }
    K.rect(x - 14, y + h - 4, w + 28, 22, o.frame || '#5a3e2e', { lift: 4, key: 'sill' + x });
  };
  // bakery interior: oven, counter, flour tin, Petrosino photo above the counter, street door
  S.bakeryIn = (cam, t, o = {}) => {
    S.fill('#3a2a22');
    S.layer(cam, .7, () => {
      S.wallpaper(['#c9b28c', '#bfa780'], 90);
      // oven: brick arch with fire
      K.rect(1180, 180, 620, 720, '#8a5a44', { lift: 8, key: 'ovb' });
      for (let j = 0; j < 9; j++) for (let i = 0; i < 6; i++) K.rect(1190 + i * 100 + (j % 2) * 50, 190 + j * 78, 94, 72, j % 2 ? '#93604a' : '#86573f', { lift: 0, shadow: 0, key: `br${i}_${j}` });
      ctx.save(); ctx.beginPath(); ctx.arc(1490, 640, 200, Math.PI, 0); ctx.lineTo(1690, 820); ctx.lineTo(1290, 820); ctx.closePath(); ctx.fillStyle = '#1a0f0a'; ctx.fill(); ctx.restore();
      if (o.fire !== false) { const fl = t * 8; for (let k = 0; k < 7; k++) { const fx = 1340 + k * 50, fh = 90 + 50 * Math.sin(fl + k * 1.7) * Math.sin(fl * .7 + k); K.poly([[fx - 30, 820], [fx + 30, 820], [fx + 6, 820 - fh], [fx, 820 - fh - 20], [fx - 10, 820 - fh * .8]], k % 2 ? '#f2a03a' : '#e8642a', { lift: 0, shadow: 0, smooth: true }); }
        S.glow(1490, 720, 700, 'rgba(255,150,60,A)', .7); }
      // shelves with loaves
      K.rect(80, 300, 900, 22, '#5a3e2e', { lift: 4, key: 'sh1' }); K.rect(80, 470, 900, 22, '#5a3e2e', { lift: 4, key: 'sh2' });
      for (let k = 0; k < 9; k++) { K.ellipse(140 + k * 95, 272, 40, 26, k % 3 ? '#c98a4b' : '#b5763c', { lift: 3 }); K.ellipse(140 + k * 95, 442, 42, 24, k % 2 ? '#d49a58' : '#b5763c', { lift: 3 }); }
      // Petrosino: a newspaper photo pinned above the counter
      if (o.photo !== false) S.petrosino(560, 120, .9, o.yellow || 0);
    });
    S.layer(cam, 1, () => {
      if (o.behind) o.behind();
      // counter
      K.rect(-200, 640, 1300, 80, '#6a4a34', { lift: 8, key: 'ctop' }); K.rect(-180, 700, 1260, 500, '#7a573e', { lift: 6, key: 'cfront' });
      for (let k = 0; k < 5; k++) K.rect(-150 + k * 250, 740, 200, 300, '#6a4a34', { lift: 2, key: 'cp' + k });
      if (o.tin !== false) { K.rect(880, 560, 120, 100, '#b8b8b0', { lift: 5, key: 'tin' }); K.rect(870, 548, 140, 24, '#9a9a92', { lift: 4, key: 'tinl' }); S.text('FARINA', 940, 615, { font: S.font(22, 'type'), col: '#3a3a3a' }); }
      if (o.front) o.front();
    });
    S.dust(cam, t, .9, 40, 3, 'rgba(255,250,240,.55)');
  };
  S.petrosino = (x, y, sc, yellow = 0) => {   // newspaper clipping portrait of Joe Petrosino (sepia, paper)
    ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.rotate(.03);
    const paper = yellow ? '#e6d29a' : '#f0e8d4';
    K.rect(0, 0, 260, 320, paper, { lift: 5, key: 'pet' + yellow });
    K.rect(20, 20, 220, 220, yellow ? '#c9b278' : '#d9ccb0', { lift: 0, shadow: 0, key: 'petp' + yellow });
    ctx.save(); ctx.translate(130, 160); ctx.scale(1.2, 1.2);
    K.head({ skin: yellow ? '#b39060' : '#c6a888', headR: 52, hairCol: '#3a2e24', hat: 'bowler', hatCol: '#3a2e24', moustache: 1, moustacheCol: '#3a2e24', jaw: 1.25, iris: '#2a2018', eyeSize: .85, age: 45 }, K.EXPR.cold, { blink: 0 });
    ctx.restore();
    S.text('JOE PETROSINO', 130, 268, { font: S.font(22), col: '#2a2018' }); S.text('1860 – 1909', 130, 296, { font: S.font(18, 'type'), col: '#4a3a2a' });
    ctx.restore();
  };
  // tenement room: two rooms, kitchen is the bedroom
  S.room = (cam, t, o = {}) => {
    S.fill('#2e2422');
    S.layer(cam, .7, () => {
      S.wallpaper(o.paper || ['#8c7a5e', '#857256'], 80);
      S.window(1300, 160, 360, 420, { out: o.out || '#2f3e5c', snowT: o.snow ? t : null });
      // stove with pot
      K.rect(200, 520, 300, 380, '#2a2a2e', { lift: 8, key: 'stove' }); K.rect(180, 500, 340, 40, '#3a3a40', { lift: 4, key: 'stovet' }); K.rect(300, 120, 60, 400, '#2a2a2e', { lift: 4, key: 'pipe' });
      K.blob([[260, 500], [420, 500], [410, 420], [270, 420]], '#5a5a62', { lift: 4 });
      if (o.steam !== false) for (let k = 0; k < 3; k++) { const ph = (t * .5 + k / 3) % 1; ctx.save(); ctx.globalAlpha = .25 * (1 - ph); K.curveLine([330 + k * 20, 410 - ph * 150], [350 + Math.sin(t * 2 + k) * 30, 360 - ph * 150], [335 + k * 12, 310 - ph * 150], '#ffffff', 16); ctx.restore(); }
      // crucifix + saint card
      K.rect(760, 180, 14, 80, '#4a3020', { lift: 3, key: 'cr1' }); K.rect(740, 200, 54, 14, '#4a3020', { lift: 3, key: 'cr2' });
    });
    S.layer(cam, 1, () => { S.floor(900, '#6a4e3a'); if (o.bed !== false) { K.rect(900, 720, 520, 120, '#d9cdb2', { lift: 6, key: 'bed' }); K.rect(900, 680, 520, 60, '#b8a888', { lift: 4, key: 'bedq' }); K.rect(890, 840, 30, 70, '#4a3020', { lift: 3, key: 'bl1' }); K.rect(1400, 840, 30, 70, '#4a3020', { lift: 3, key: 'bl2' }); }
      if (o.table !== false) { K.rect(-100, 760, 700, 40, '#7a573e', { lift: 6, key: 'tt' }); K.rect(-60, 800, 30, 140, '#6a4a34', { lift: 3, key: 'tl1' }); K.rect(540, 800, 30, 140, '#6a4a34', { lift: 3, key: 'tl2' }); }
      if (o.front) o.front(); });
    S.glow(o.lampX ?? 600, o.lampY ?? 300, 900, 'rgba(255,200,120,A)', .65);
  };

  // ---------- graphics ----------
  // paper map of lower Manhattan; hl: 0..1 highlight of the Lower East Side
  S.map = (cam, t, o = {}) => {
    S.fill('#d9c9a6');
    S.layer(cam, .6, () => { // water texture
      ctx.save(); ctx.strokeStyle = 'rgba(80,110,140,.25)'; ctx.lineWidth = 3; for (let i = 0; i < 40; i++) { ctx.beginPath(); for (let x = -400; x < 2400; x += 40) ctx.lineTo(x, i * 40 - 200 + Math.sin(x * .02 + i + t) * 6); ctx.stroke(); } ctx.restore(); });
    S.layer(cam, 1, () => {
      // Manhattan as a tapering paper island
      K.poly([[700, -300], [1250, -300], [1300, 200], [1360, 480], [1300, 760], [1180, 980], [1000, 1080], [860, 990], [800, 760], [760, 420], [720, 100]], '#efe3c8', { lift: 10, key: 'manh' });
      K.poly([[-400, -300], [560, -300], [620, 400], [560, 1400], [-400, 1400]], '#e6d8b8', { lift: 8, key: 'nj' });
      K.poly([[1480, -300], [2400, -300], [2400, 1400], [1300, 1400], [1420, 1100], [1500, 700], [1440, 300]], '#e6d8b8', { lift: 8, key: 'bk' });
      S.text('MANHATTAN', 1030, 220, { font: S.font(40), col: '#5a4a3a', rot: -.2 }); S.text('BROOKLYN', 1800, 760, { font: S.font(36), col: '#6a5a4a' }); S.text('NEW JERSEY', 200, 560, { font: S.font(36), col: '#6a5a4a' }); S.text('HUDSON', 650, 700, { font: S.font(24, 'type'), col: '#4a6a8a', rot: -1.5 });
      // street grid lines
      ctx.save(); ctx.strokeStyle = 'rgba(120,100,80,.35)'; ctx.lineWidth = 2; for (let i = 0; i < 20; i++) { ctx.beginPath(); ctx.moveTo(760 + i * 28, 300); ctx.lineTo(820 + i * 22, 1000); ctx.stroke(); } for (let j = 0; j < 22; j++) { ctx.beginPath(); ctx.moveTo(740, 300 + j * 32); ctx.lineTo(1330, 280 + j * 32); ctx.stroke(); } ctx.restore();
      const hl = o.hl || 0; if (hl > 0) { ctx.save(); ctx.globalAlpha = hl; K.poly([[1040, 700], [1240, 690], [1260, 860], [1150, 960], [1030, 900]], '#c94b3a', { lift: 4, key: 'les' }); ctx.restore();
        S.text('LOWER EAST SIDE', 1150, 820, { font: S.font(26), col: '#fbf5e6', alpha: hl });
        if (o.dot) { const p = .5 + .5 * Math.sin(t * 5); K.ellipse(1080, 790, 14 + p * 4, 14 + p * 4, '#2a2018', { lift: 3 }); S.label('MULBERRY ST.', 1100, 740, hl, { size: 22 }); } }
      if (o.extra) o.extra();
    });
  };
  // newspaper front page: chapter card. k: unfold progress 0..1
  S.paper = (t, o) => {
    const k = o.k ?? 1; S.fill(o.bg || '#2a2220');
    S.layer({ z: 1 + .04 * t }, 1, () => {
      ctx.save(); ctx.translate(W / 2, H / 2); const spin = (1 - ease(k)) * 4 * Math.PI; ctx.rotate(spin + (o.rot ?? -.04)); const sc = lerp(.05, 1, ease(k)); ctx.scale(sc, sc);
      K.rect(-560, -470, 1120, 940, '#f2ead6', { lift: 18, key: 'np' });
      S.text(o.name || 'THE WORLD', 0, -395, { font: S.font(84, 'serif', 900), col: '#1b1410' });
      ctx.fillStyle = '#1b1410'; ctx.fillRect(-520, -340, 1040, 5); ctx.fillRect(-520, -300, 1040, 2);
      S.text(o.dateline || 'NEW YORK', -500, -320, { font: S.font(20, 'type'), col: '#3a2e25', align: 'left' }); S.text(o.price || 'ONE CENT', 500, -320, { font: S.font(20, 'type'), col: '#3a2e25', align: 'right' });
      S.text(o.kicker || 'CHAPTER ONE', 0, -235, { font: S.font(40, 'type'), col: '#3a2e25' });
      S.text(o.title, 0, -120, { font: S.font(o.titleSize || 150, 'serif', 900), col: '#a8241c' });
      ctx.fillStyle = '#1b1410'; ctx.fillRect(-520, -20, 1040, 3);
      // fake columns with a picture box
      ctx.fillStyle = 'rgba(40,30,20,.28)'; for (let c = 0; c < 3; c++) for (let l = 0; l < 14; l++) { if (c === 1 && l < 9) continue; ctx.fillRect(-500 + c * 350, 20 + l * 30, 300 - (l * 37 % 60), 10); }
      K.rect(-140, 20, 280, 250, '#d9ccb0', { lift: 0, shadow: 0, key: 'npic' }); if (o.pic) { ctx.save(); ctx.beginPath(); ctx.rect(-140, 20, 280, 250); ctx.clip(); o.pic(); ctx.restore(); }
      S.text(o.year, 380, -230, { font: S.font(46, 'type'), col: '#3a2e25' });
      ctx.restore();
    });
  };

  // a flat shadow silhouette of whatever fn draws (offscreen, then filled)
  let silC = null;
  S.silhouette = (fn, col = 'rgba(10,6,4,.6)') => {
    silC = silC || document.createElement('canvas'); silC.width = W; silC.height = H; const g = silC.getContext('2d'); const m = ctx.getTransform();
    const main = ctx; S.use(g); g.setTransform(m); fn(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over';
    S.use(main); main.save(); main.setTransform(1, 0, 0, 1, 0, 0); main.drawImage(silC, 0, 0); main.restore();
  };
  // ---------- final grade ----------
  S.grade = (o = {}) => {
    const v = ctx.createRadialGradient(W / 2, H / 2, H * .35, W / 2, H / 2, H * .95); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, o.vig || 'rgba(50,28,10,.42)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  };
  S.wipe = (w) => {  // torn paper sheet sweeping across; fully covers at w = .5
    if (w <= 0 || w >= 1) return; const x = lerp(-120, 2 * W + 720, w);
    const sheet = [[-W - 600, -50], [0, -50], [60, 200], [-30, 420], [50, 640], [-20, 860], [40, 1130], [-W - 600, 1130], [-W - 650, 900], [-W - 560, 640], [-W - 640, 380], [-W - 570, 150]];
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(x, 0); K.poly(sheet, '#e9dcc0', { lift: 14, key: 'wipe', wob: 10 }); ctx.restore();
  };
  G.S = S; G.seg = seg; G.ease = ease; G.lerp = lerp; G.W = W; G.H = H;
})(window);
