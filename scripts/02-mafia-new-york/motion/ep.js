// Episode-specific sets for "Born Poor in 1920s New York"
(function () {
  const W = 1920, H = 1080, { seg, ease, lerp } = K;
  const C = () => K.ctx();
  const off = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const MAIN = () => document.getElementById('c').getContext('2d');
  window.E = {};

  // Senate hearing on a 1951 TV: grey table, microphones, the witness's hands only
  E.hearingHands = (t, o = {}) => {
    const ctx = C(); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#5a5a58'); g.addColorStop(1, '#262624'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    K.rect(-100, 0, 700, 560, '#6a6a66', { lift: 0, shadow: 0, key: 'hpan' }); K.rect(1300, 0, 800, 560, '#6a6a66', { lift: 0, shadow: 0, key: 'hpan2' });
    K.rect(-200, 560, 2400, 700, '#9a9a92', { lift: 10, key: 'htab' });
    K.rect(260, 640, 380, 260, '#e8e8e0', { lift: 3, key: 'hpaper', shadow: .2 }); for (let l = 0; l < 7; l++) { ctx.fillStyle = 'rgba(40,40,40,.35)'; ctx.fillRect(290, 680 + l * 30, 300 - l * 13 % 70, 8); }
    for (const mx of [820, 1110]) { K.rect(mx - 8, 380, 16, 200, '#2e2e2e', { lift: 3, key: 'mst' + mx }); K.ellipse(mx, 360, 46, 62, '#3a3a3a', { lift: 5 }); K.ellipse(mx, 590, 70, 18, '#2a2a2a', { lift: 3 }); }
    K.rect(1380, 640, 160, 60, '#d8d8d0', { lift: 3, key: 'hplate' }); S.text('WITNESS', 1460, 670, { font: S.font(24, 'type'), col: '#2a2a2a' });
    const skin = '#d6cdc0', sleeve = '#1e1e22', cuff = '#f0f0ea';
    const pen = o.pen ?? 1;
    // left hand turns a pen, right hand drums
    K.bigHand(760, 930, 1.35, .32 + .05 * Math.sin(t * 1.3), { skin, sleeve, cuff, pose: 'pinch', thumbSide: 'r', hold: pen ? () => { const ctx2 = C(); ctx2.save(); ctx2.translate(-20, -70); ctx2.rotate(t * 1.6); K.rect(-8, -110, 16, 220, '#1d1d1d', { lift: 3, key: 'pen' }); K.rect(-9, -116, 18, 30, '#c9b27a', { lift: 2, key: 'penc' }); ctx2.restore(); } : null });
    K.bigHand(1180, 950, 1.35, -.3, { skin, sleeve, cuff, pose: 'flat', drum: o.drum ?? 1, time: t, flip: true, ring: 1 });
  };
  // a 1951 television cabinet; content() draws into a 640x480 offscreen canvas
  const tvOff = off(640, 480);
  E.tvFrame = (t, content) => { // render content once per frame into the tv canvas
    const g = tvOff.getContext('2d'); S.use(g); g.setTransform(640 / W, 0, 0, 480 / H, 0, 0); content(t); g.setTransform(1, 0, 0, 1, 0, 0);
    g.fillStyle = 'rgba(0,0,0,.18)'; for (let y = 0; y < 480; y += 4) g.fillRect(0, y, 640, 2);
    g.fillStyle = `rgba(255,255,255,${.015 + .015 * Math.sin(t * 40)})`; g.fillRect(0, 0, 640, 480);
    S.use(MAIN()); return tvOff;
  };
  E.tv = (x, y, sc, img) => { // draw a cabinet with the current tv image; screen 400x300 at scale 1
    const ctx = C(); ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
    K.rect(-300, -240, 600, 470, '#6a4a30', { lift: 10, key: 'tvc' }); K.rect(-280, -222, 600 - 40, 430, '#5a3e28', { lift: 0, shadow: .2, key: 'tvc2' });
    ctx.save(); const r = 40; ctx.beginPath(); ctx.moveTo(-200 + r, -200); ctx.arcTo(200, -200, 200, 100, r); ctx.arcTo(200, 100, -200, 100, r); ctx.arcTo(-200, 100, -200, -200, r); ctx.arcTo(-200, -200, 200, -200, r); ctx.closePath();
    ctx.fillStyle = '#111'; ctx.fill(); ctx.clip(); ctx.drawImage(img, -200, -200, 400, 300);
    const gl = ctx.createRadialGradient(0, -50, 20, 0, -50, 260); gl.addColorStop(0, 'rgba(255,255,255,.12)'); gl.addColorStop(1, 'rgba(0,0,0,.45)'); ctx.fillStyle = gl; ctx.fillRect(-200, -200, 400, 300); ctx.restore();
    for (const kx of [-120, 0, 120]) K.ellipse(kx, 165, 22, 22, '#c9a25a', { lift: 3 });
    K.rect(-240, 230, 30, 60, '#4a3020', { lift: 3, key: 'tvl1' }); K.rect(210, 230, 30, 60, '#4a3020', { lift: 3, key: 'tvl2' });
    ctx.restore();
  };
  // a 1951 bar: shelves of bottles, counter, patrons seen from behind (hat + shoulders silhouettes)
  E.bar = (t, img) => {
    const ctx = C(); S.fill('#2a1e1a'); S.wallpaper(['#4a3028', '#523530'], 100);
    for (const sy of [330, 520]) { K.rect(-100, sy, 2200, 20, '#3a2618', { lift: 4, key: 'bsh' + sy }); const r = K.rng(sy); for (let i = 0; i < 26; i++) { const bx = -60 + i * 80 + r() * 20, bh = 70 + r() * 60; K.rect(bx, sy - bh, 34, bh, ['#3a6a4a', '#7a4a2a', '#c9a25a', '#5a3a5a', '#2a4a3a'][i % 5], { lift: 3, key: `bt${sy}_${i}` }); } }
    S.glow(960, 330, 750, 'rgba(190,210,255,A)', .45, 'screen');
    E.tv(960, 330, 1, img);
    K.rect(-100, 760, 2200, 70, '#5a3a24', { lift: 10, key: 'bctr' }); K.rect(-100, 820, 2200, 400, '#4a2e1c', { lift: 6, key: 'bctr2' });
    const r = K.rng(9); for (let i = 0; i < 6; i++) { const px = 140 + i * 330 + r() * 60, s = .9 + r() * .3; ctx.save(); ctx.translate(px, 1000); ctx.scale(s, s);
      K.blob([[-150, 120], [-130, -60], [-60, -120], [60, -120], [130, -60], [150, 120]], '#14100e', { lift: 6 }); K.ellipse(0, -190, 70, 80, '#1a1512', { lift: 5 });
      if (i % 3 !== 1) { K.ellipse(0, -240, 120, 22, '#100c0a', { lift: 4 }); K.ellipse(0, -270, 70, 46, '#100c0a', { lift: 4 }); } ctx.restore(); }
  };
  // tv static that turns into snow; k: 0..1
  E.static = (t, k, seed = 1) => { const ctx = C(); const r = K.rng(Math.floor(t * 60) + seed); ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = '#3a3a3a'; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 2500; i++) { const v = Math.floor(r() * 255); ctx.fillStyle = `rgb(${v},${v},${v})`; ctx.fillRect(r() * W, r() * H, 4 + r() * 6, 3); } ctx.restore(); };

  // Nino at the corner with papers (cold open / chapter I). o.left: papers left; o.shout
  E.newsboy = (t, o = {}) => {
    const G0 = S.GROUND, sh = o.shout ? o.shout.find(([a, b]) => t >= a && t <= b) : null, k = sh ? (t - sh[0]) / (sh[1] - sh[0]) : 0;
    K.rect(1180, G0 - 46, 120, 46, '#efe6d0', { lift: 4, key: 'stack' }); K.line([[1182, G0 - 30], [1298, G0 - 30]], '#b7ab92', 2);
    S.text((o.left ?? 12) + ' left', 1240, G0 - 14, { font: S.font(30) });
    const wave = Math.sin(t * 5) * .12;
    K.character(o.ch || CAST.nino9, o.x ?? 1000, G0 + 8, { time: t, expr: sh ? 'shout' : (o.expr || 'happy'), turn: .25, scale: 1.25, pose: { sh: [.15, 2.25 + wave], el: [.35, .45 - wave] }, hold: [null, K.newspaper(o.head || 'WAR!', o.sub || 'EUROPE', '900 16px "Playfair Display"', '900 21px "Playfair Display"')] });
    if (sh) E.bubble(760, G0 - 560, o.cry || 'EXTRA!', k);
    const bp = (t % 2.2) / 2.2; const ctx = C(); ctx.save(); ctx.globalAlpha = .5 * (1 - bp); K.ellipse((o.x ?? 1000) + 75 + bp * 70, G0 - 255 - bp * 50, 16 + bp * 26, 10 + bp * 16, '#f4f1ea', { shadow: 0 }); ctx.restore();
  };
  E.bubble = (x, y, txt, k, o = {}) => { if (k <= 0) return; const ctx = C(); ctx.save(); ctx.translate(x, y); const s = ease(Math.min(1, k * 3)) * (1 + .06 * Math.sin(k * 20)) * (o.scale || 1); ctx.scale(s, s); ctx.rotate(o.rot ?? -.06);
    ctx.font = S.font(o.size || 64); const w = Math.max(240, ctx.measureText(txt).width + 70);
    K.poly([[-w / 2, -60], [w / 2 + 10, -70], [w / 2 + 20, 50], [-10, 46], [-60, 100], [-40, 48], [-w / 2 - 10, 55]], '#fbf5e6', { lift: 6, key: 'bub' + w.toFixed(0) });
    S.text(txt, 4, -6, { font: S.font(o.size || 64), col: o.col || '#a8241c' }); ctx.restore(); };
})();

// ================= chapter I sets =================
(function () {
  const W = 1920, H = 1080, { seg, ease, lerp } = K, C = () => K.ctx(), G0 = 900;
  // tenement cut-away: a doll's-house section of 6 floors, families in every room, a queue at each floor's toilet
  E.cutaway = (cam, t, o = {}) => {
    S.sky('#2f3e5c', '#6c6a80');
    S.layer(cam, .3, () => { S.tenement(-700, 600, 1500, '#5a4a4e', 31, t, { lit: .5, laundry: false }); S.tenement(1900, 700, 1500, '#5e4a44', 33, t, { lit: .5, laundry: false }); });
    S.layer(cam, 1, () => {
      const x0 = 160, fw = 1600, fh = 190, floors = 6;
      K.rect(x0 - 30, G0 - floors * fh - 40, fw + 60, floors * fh + 60, '#6d4a3c', { lift: 10, key: 'cutw' });
      const walls = ['#c9b28c', '#a8b8a0', '#c9a0a0', '#b0a8c0', '#d0c090', '#a0b8c0'];
      for (let f = 0; f < floors; f++) {
        const fy = G0 - (f + 1) * fh;
        for (let r = 0; r < 4; r++) {
          const rx = x0 + r * 330 + 10, seed = f * 10 + r;
          K.rect(rx, fy + 10, 320, fh - 20, walls[(f + r) % 6], { lift: 2, shadow: .2, key: `rm${f}_${r}` });
          K.rect(rx + 120, fy + 30, 70, 80, '#2f3e5c', { lift: 1, shadow: .2, key: `rw${f}_${r}` });
          const n = 2 + (seed % 3);
          for (let p = 0; p < n; p++) { const ch = S.person(seed * 5 + p, { age: p === n - 1 && seed % 2 ? 8 : undefined }); K.character(ch, rx + 50 + p * 95, fy + fh - 12, { time: t + p, expr: ['tired', 'neutral', 'worried', 'happy'][(seed + p) % 4], scale: .36, turn: (p % 2 ? -.3 : .3) }); }
          if (r === 1) { K.rect(rx + 230, fy + 120, 70, 50, '#7a573e', { lift: 2, key: `tb${f}` }); }
        }
        // the hallway toilet with a queue
        const hx = x0 + 4 * 330 + 10; K.rect(hx, fy + 10, 250, fh - 20, '#8a7a62', { lift: 2, shadow: .2, key: `hl${f}` });
        K.rect(hx + 170, fy + 30, 66, fh - 40, '#5a3e2e', { lift: 3, key: `wc${f}` }); S.text('WC', hx + 203, fy + 60, { font: S.font(20, 'type'), col: '#efe3c8' });
        for (let q = 0; q < 3; q++) K.character(S.person(900 + f * 7 + q), hx + 30 + q * 50, fy + fh - 12, { time: t + q, expr: q === 0 ? 'worried' : 'tired', scale: .32, turn: .6 });
        K.rect(x0 - 30, fy - 8, fw + 60, 18, '#4a3428', { lift: 4, key: `fl${f}` });
      }
      S.ground({ walk: '#8a8078', street: '#9a9088' });
    });
  };
  // Ellis Island: ship hull, gangway, the parents coming down with one suitcase and a sack of flour
  E.ellis = (cam, t, o = {}) => {
    S.sky('#a9b8c4', '#e8dcc4');
    S.layer(cam, .1, () => { // the Statue of Liberty far away, green paper
      const x = 1550, y = 640; K.rect(x - 40, y - 40, 80, 200, '#7fa596', { lift: 3, key: 'lib1' }); K.poly([[x - 30, y - 40], [x + 30, y - 40], [x + 20, y - 160], [x - 20, y - 160]], '#8fb5a6', { lift: 3, key: 'lib2' });
      K.ellipse(x, y - 180, 18, 22, '#8fb5a6', { lift: 2 }); K.rect(x + 14, y - 260, 10, 90, '#8fb5a6', { lift: 2, key: 'lib3' }); K.poly([[x + 8, y - 270], [x + 30, y - 270], [x + 19, y - 300]], '#e8c860', { lift: 2, key: 'lib4' });
      K.rect(x - 120, y + 150, 240, 60, '#9a9a8a', { lift: 3, key: 'lib5' });
    });
    S.layer(cam, .35, () => { for (let i = 0; i < 5; i++) { const yy = 760 + i * 40; ctx2().save(); ctx2().translate(((t * (20 + i * 8)) % 200) - 200, 0); K.rect(-300, yy, 2600, 30, i % 2 ? '#6e8ea4' : '#7e9eb2', { lift: 2, key: 'wv' + i, wob: 6 }); ctx2().restore(); } });
    S.layer(cam, 1, () => {
      // ship
      K.poly([[-600, 360], [1050, 360], [1000, 820], [-600, 820]], '#1f1c1e', { lift: 10, key: 'hull' }); K.rect(-600, 360, 1650, 40, '#8a2a22', { lift: 2, key: 'hullr' });
      for (let i = 0; i < 12; i++) K.ellipse(-520 + i * 120, 460, 16, 16, '#d9cfa8', { lift: 1 });
      K.rect(-500, 140, 1200, 220, '#ece4d0', { lift: 8, key: 'sup' }); for (let i = 0; i < 9; i++) K.rect(-460 + i * 130, 200, 70, 60, '#3a4a5a', { lift: 1, key: 'sw' + i });
      K.rect(80, -160, 140, 300, '#b8322a', { lift: 6, key: 'fun' }); K.rect(80, -160, 140, 50, '#1f1c1e', { lift: 2, key: 'funt' });
      for (let k = 0; k < 4; k++) { const ph = (t * .25 + k / 4) % 1; const c = C(); c.save(); c.globalAlpha = .5 * (1 - ph); K.ellipse(150 + ph * 300, -200 - ph * 300, 60 + ph * 120, 40 + ph * 80, '#d9d4cc', { shadow: 0 }); c.restore(); }
      // dock and gangway
      { const c = C(); c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 2; c.beginPath(); for (let i = 0; i < 14; i++) { c.moveTo(-600 + i * 120, 400); c.lineTo(-600 + i * 118, 820); } for (const yy of [560, 680]) { c.moveTo(-600, yy); c.lineTo(1020, yy); } c.stroke();
        c.fillStyle = 'rgba(255,255,255,.18)'; for (let i = 0; i < 14; i++) for (const yy of [555, 675]) { c.beginPath(); c.arc(-600 + i * 120 + 60, yy, 3, 0, 7); c.fill(); } }
      K.rect(-600, 820, 3200, 400, '#8a7a62', { lift: 6, key: 'dock' });
      { const c = C(); c.strokeStyle = 'rgba(40,28,18,.3)'; c.lineWidth = 3; c.beginPath(); for (let yy = 860; yy < 1300; yy += 46) { c.moveTo(-600, yy); c.lineTo(2600, yy); } c.stroke();
        c.lineWidth = 2; c.beginPath(); for (let yy = 860, r = 0; yy < 1300; yy += 46, r++) for (let xx = -600 + (r % 3) * 90; xx < 2600; xx += 270) { c.moveTo(xx, yy); c.lineTo(xx, yy + 46); } c.stroke(); }
      // bollard with rope, trunks and crates waiting on the dock
      K.rect(1080, 840, 60, 70, '#2a2626', { lift: 5, key: 'boll' }); K.ellipse(1110, 840, 42, 14, '#2a2626', { lift: 4 }); K.curveLine([1110, 860], [1000, 760], [940, 700], '#c9b27a', 7);
      K.rect(380, 900, 170, 110, '#6a4a2a', { lift: 6, key: 'trk1' }); { const c = C(); c.fillStyle = '#3a2a1a'; c.fillRect(380, 930, 170, 8); c.fillRect(420, 900, 8, 110); c.fillRect(500, 900, 8, 110); }
      K.rect(560, 940, 120, 80, '#5a6a7a', { lift: 6, key: 'trk2' }); K.rect(200, 880, 150, 140, '#9a7a4a', { lift: 6, key: 'crate' }); { const c = C(); c.strokeStyle = '#6a4a2a'; c.lineWidth = 6; c.strokeRect(206, 886, 138, 128); c.beginPath(); c.moveTo(206, 886); c.lineTo(344, 1014); c.stroke(); }
      S.text('NAPOLI', 275, 960, { font: S.font(24, 'type'), col: '#3a2a1a' });
      K.poly([[700, 420], [760, 420], [1500, 830], [1420, 830]], '#6a5040', { lift: 6, key: 'gang' });
      { const c = C(); c.strokeStyle = '#3a2a20'; c.lineWidth = 3; c.beginPath(); c.moveTo(740, 330); c.lineTo(1480, 740); c.stroke(); c.lineWidth = 2; c.beginPath(); for (let k = 0; k <= 8; k++) { const f = k / 8; c.moveTo(lerp(740, 1480, f), lerp(330, 740, f)); c.lineTo(lerp(730, 1460, f), lerp(420, 830, f)); } c.stroke(); }
      // crowd of immigrants on the dock
      for (let i = 0; i < 6; i++) K.character(S.person(300 + i), 1500 + i * 110, 900, { time: t, expr: ['tired', 'worried', 'neutral'][i % 3], scale: .7, turn: -.4 });
      // the parents walking down the gangway
      const k = Math.min(1, (o.walk ?? 0)); const px = lerp(860, 1300, k);
      const ramp = x => 420 + (Math.min(1460, Math.max(730, x)) - 730) * (410 / 730) + 6;
      const pose = { legs: 'walk', phase: t * 5, sh: [.2, .15], el: [.2, .2] };
      K.character(CAST.motherY, px - 110, ramp(px - 110), { time: t, expr: o.momExpr || 'worried', turn: .35, scale: .95, pose: { ...pose, sh: [.9, .2], el: [-.9, .2] }, hold: [() => { K.blob([[-40, -10], [40, -10], [50, 80], [-50, 80]], '#efe6d0', { lift: 4 }); S.text('FARINA', 0, 40, { font: S.font(16, 'type'), col: '#6a5a4a' }); }, null] });
      K.character(CAST.fatherY, px + 40, ramp(px + 40), { time: t, expr: o.dadExpr || 'cold', turn: .35, scale: 1, pose, hold: [null, () => { K.rect(-50, 20, 100, 70, '#7a4a2a', { lift: 4, key: 'suit' }); K.rect(-14, 6, 28, 18, '#3a2a1a', { lift: 2, key: 'suith' }); }] });
    });
  };
  const ctx2 = C;
  // uptown: Fifth Avenue, silk hats and an automobile
  E.uptown = (cam, t, o = {}) => {
    S.sky('#c8d8e6', '#f4ead6');
    S.layer(cam, .3, () => { for (let i = 0; i < 6; i++) { const x = -300 + i * 420, h = 600 + (i * 137 % 260); K.rect(x, G0 - h, 360, h, ['#e8e0cc', '#d9d0bc', '#ece6d8'][i % 3], { lift: 7, key: 'up' + i });
      S.stone(x, G0 - h, 360, h, .7); const cc = C();
      for (let j = 0; j < Math.floor(h / 90) - 1; j++) for (let c = 0; c < 4; c++) { const wx = x + 30 + c * 82, wy = G0 - h + 40 + j * 90;
        cc.fillStyle = '#cfc5b0'; cc.fillRect(wx - 6, wy - 6, 52, 68); K.rect(wx, wy, 40, 56, '#8a9aaa', { lift: 1, shadow: .15, key: `uw${i}_${j}_${c}` });
        cc.fillStyle = 'rgba(255,255,255,.35)'; cc.fillRect(wx + 3, wy + 3, 10, 24); cc.fillStyle = '#6a7a88'; cc.fillRect(wx + 19, wy, 2, 56); cc.fillRect(wx, wy + 26, 40, 2);
        cc.fillStyle = '#bfb5a0'; cc.beginPath(); cc.moveTo(wx - 8, wy - 6); cc.lineTo(wx + 20, wy - 18); cc.lineTo(wx + 48, wy - 6); cc.fill(); cc.fillRect(wx - 6, wy + 56, 52, 6); }
      K.rect(x - 10, G0 - h - 20, 380, 26, '#bfb5a0', { lift: 3, key: 'upc' + i }); cc.fillStyle = '#a89e88'; for (let k = 0; k < 17; k++) cc.fillRect(x - 4 + k * 22, G0 - h + 6, 10, 10);
      K.rect(x + 130, G0 - 130, 100, 130, '#3a3026', { lift: 3, key: 'upd' + i }); K.poly([[x + 110, G0 - 130], [x + 250, G0 - 130], [x + 180, G0 - 170]], '#cfc5b0', { lift: 3, key: 'upp' + i });
      for (const cx of [x + 104, x + 240]) K.rect(cx, G0 - 130, 16, 130, '#ddd4c0', { lift: 3, key: 'upcol' + i + cx }); } });
    S.layer(cam, 1, () => {
      S.ground({ walk: '#d9d0c0', street: '#a8a090' });
      for (let i = 0; i < 4; i++) { const ch = S.person(400 + i, { female: i === 2, age: 40, extra: i === 2 ? { coat: '#7a3a5a' } : { hat: 'tophat', outfit: 'suit', coat: '#1d1b22', moustache: 1 } });
        K.character(ch, ((200 + i * 480 + t * 70 * (i % 2 ? 1 : -.8)) % 2400 + 2400) % 2400 - 200, G0 + 20, { time: t, expr: i === 1 ? 'smug' : 'neutral', turn: i % 2 ? .5 : -.5, scale: .95, pose: { legs: 'walk', phase: t * 5 + i, sh: [.15, .15], el: [.2, .2] } }); }
      // automobile
      const ax = lerp(-700, 2300, ((t * .12) % 1)); const c = C(); c.save(); c.translate(ax, G0 + 150);
      const body = '#1d1d24';
      K.rect(-300, -300, 290, 230, body, { lift: 8, key: 'lim1' }); K.rect(-310, -312, 310, 20, '#26262e', { lift: 4, key: 'lim1r' });
      K.rect(-280, -280, 110, 90, '#a8b8c8', { lift: 1, key: 'lim1w' }); K.rect(-150, -280, 120, 90, '#a8b8c8', { lift: 1, key: 'lim1w2' });
      c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(-272, -274, 20, 60); c.fillRect(-142, -274, 20, 60); c.fillStyle = '#c9a25a'; c.fillRect(-60, -180, 22, 6);
      const drv = S.person(450, { extra: { hat: 'bowler', outfit: 'suit', coat: '#2a2a34', moustache: 1 } });
      K.rect(20, -200, 70, 110, '#2a2a34', { lift: 3, key: 'drvb' }); c.save(); c.translate(56, -236); c.scale(.5, .5); K.head(drv, K.EXPR.neutral, { turn: .5, time: t }); c.restore();
      K.line([[96, -250], [118, -150]], '#2a2a2a', 6); c.save(); c.globalAlpha = .35; K.rect(98, -250, 16, 100, '#c8d8e6', { shadow: 0, texture: false }); c.restore();
      K.rect(-10, -150, 150, 80, body, { lift: 7, key: 'lim2' });
      K.poly([[140, -150], [330, -140], [330, -72], [140, -72]], '#26262e', { lift: 6, key: 'lim3' }); for (let k = 0; k < 6; k++) { c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(170 + k * 24, -132, 8, 50); }
      K.rect(320, -150, 18, 82, '#c9a25a', { lift: 3, key: 'limrad' }); K.ellipse(338, -124, 20, 20, '#c9a25a', { lift: 3 }); K.ellipse(340, -124, 14, 14, '#f6e0a0', { lift: 1 });
      K.rect(-300, -72, 640, 14, '#2a2a30', { lift: 4, key: 'limrb' });
      for (const fx of [-170, 200]) K.blob([[fx - 85, -40], [fx - 60, -108], [fx + 60, -108], [fx + 85, -40], [fx + 60, -70], [fx - 60, -70]], body, { lift: 6 });
      for (const wx of [-170, 200]) { c.save(); c.translate(wx, -40); c.rotate(t * 8); K.ellipse(0, 0, 58, 58, '#1a1614', { lift: 4 }); K.ellipse(0, 0, 30, 30, '#c9b27a', { lift: 1 }); for (let k = 0; k < 6; k++) { c.rotate(Math.PI / 3); c.fillStyle = '#3a3028'; c.fillRect(-3, 0, 6, 28); } c.restore(); }
      c.restore();
    });
  };
  // the corner by day; o.boys: draw the ten boys
  E.corner = (cam, t, o = {}) => {
    S.mulberry(cam, t, { night: false, snow: o.snow ?? false, lamp: true, front: () => {
      // street sign at the corner
      K.rect(1590, G0 - 470, 14, 470, '#2b2523', { lift: 4, key: 'sgp' }); K.rect(1470, G0 - 480, 260, 46, '#1f3a2a', { lift: 4, key: 'sg1' }); S.text('MULBERRY ST', 1600, G0 - 456, { font: S.font(24, 'type'), col: '#efe3c8' });
      K.rect(1540, G0 - 430, 200, 40, '#1f3a2a', { lift: 4, key: 'sg2' }); S.text('GRAND ST', 1640, G0 - 409, { font: S.font(22, 'type'), col: '#efe3c8' });
      if (o.front) o.front();
    } });
  };
  // the ten boys standing on the corner; e: expression override per id; o.dx shift
  E.TEN = ['nino9', 'sal9', 'benny9', 'nicky9', 'joe9', 'patsy9', 'dutch9', 'mikey9', 'russoA', 'russoB'];
  E.boys = (t, o = {}) => { const order = o.order || E.TEN; order.forEach((id, i) => { const x = (o.x0 ?? 140) + i * (o.gap ?? 168), ch = CAST[id];
    K.character(ch, x, G0 + 20, { time: t, expr: (o.expr && o.expr[id]) || (id === 'dutch9' ? 'cold' : 'happy'), turn: (o.turn && o.turn[id]) ?? (i < 5 ? .25 : -.25), scale: o.scale || 1.1, pose: o.pose && o.pose[id], hold: o.hold && o.hold[id] }); }); };

  // paper economics: ½¢ in, 1¢ out
  E.coin = (x, y, r, label, spin = 0) => { const c = C(); c.save(); c.translate(x, y); c.scale(Math.cos(spin) || .05, 1); K.ellipse(0, 0, r, r, '#c97a3a', { lift: 6 }); K.ellipse(0, 0, r * .78, r * .78, '#d98a4a', { lift: 0, shadow: 0 }); if (Math.cos(spin) > .2) S.text(label, 0, 4, { font: S.font(r * .7), col: '#5a2e14' }); c.restore(); };
  E.econ = (cam, t, u, o = {}) => {
    S.fill('#d9c9a6');
    S.layer(cam, 1, () => {
      K.rect(200, 300, 520, 440, '#efe3c8', { lift: 10, key: 'ec1' }); K.rect(1200, 300, 520, 440, '#efe3c8', { lift: 10, key: 'ec2' });
      S.text('BUY', 460, 360, { font: S.font(60) }); S.text('SELL', 1460, 360, { font: S.font(60) });
      for (let i = 0; i < 5; i++) K.rect(340 + i * 8, 520 - i * 18, 240, 60, '#f4ecd8', { lift: 3, key: 'stk' + i });
      E.coin(460, 650, 60, '½¢', u * 3); E.coin(1460, 650, 60, '1¢', u * 3 + 1);
      const k = seg(u, .6, 1.6); K.line([[760, 520], [lerp(760, 1160, k), 520]], '#a8241c', 10);
      if (k > .95) K.poly([[1150, 490], [1190, 520], [1150, 550]], '#a8241c', { lift: 2, key: 'arr' });
      S.text('+ ½¢', 960, 460, { font: S.font(54), col: '#a8241c', alpha: seg(u, 1.4, 2) });
      const lk = o.lost || 0; if (lk > 0) { const c = C(); c.save(); c.globalAlpha = lk; c.fillStyle = 'rgba(40,30,20,.55)'; c.fillRect(0, 0, W, H); c.restore();
        // unsold papers turn grey and coins fall away
        for (let i = 0; i < 4; i++) { const fy = 500 + i * 70 + Math.pow(Math.max(0, u - o.lostT - i * .2), 2) * 400; c.save(); c.globalAlpha = lk; E.coin(700 + i * 170, fy, 40, '1¢', u * 6 + i); c.restore(); }
        S.stamp('UNSOLD = LOST', 960, 300, seg(u, o.lostT + .3, o.lostT + .9), { size: 80 }); }
    });
  };
  // kinetic headlines flying out of the boy's shout
  E.headline = (txt, k, x, y, rot) => { if (k <= 0) return; const c = C(); c.save(); c.translate(lerp(960, x, ease(Math.min(1, k * 1.5))), lerp(620, y, ease(Math.min(1, k * 1.5)))); c.rotate(rot * Math.min(1, k * 2)); const s = lerp(.2, 1, ease(Math.min(1, k * 2))); c.scale(s, s);
    c.font = S.font(70); const w = c.measureText(txt).width + 90; K.rect(-w / 2, -60, w, 120, '#f4ecd8', { lift: 12, key: 'hl' + txt }); S.text(txt, 0, 4, { font: S.font(70), col: '#1b1410' }); c.fillStyle = '#a8241c'; c.fillRect(-w / 2 + 30, 42, w - 60, 6); c.restore(); };

  // corkboard with the ten newsboys; cards: {id, at (s), mark}
  E.BOARD = { nino9: 'NINO', sal9: 'SAL', benny9: 'BENNY', nicky9: 'NICKY', joe9: 'JOE', patsy9: 'PATSY', dutch9: 'DUTCH', mikey9: 'MIKEY', russoA: 'RUSSO', russoB: 'RUSSO' };
  E.cardPos = i => [330 + (i % 5) * 315, 300 + Math.floor(i / 5) * 430];
  E.board = (cam, t, o = {}) => {
    S.fill('#3a2a20');
    S.layer(cam, 1, () => {
      K.rect(80, 40, 1760, 1000, '#b07a4a', { lift: 12, key: 'cork' }); const r = K.rng(77); const c = C(); c.fillStyle = 'rgba(90,50,20,.35)'; for (let i = 0; i < 900; i++) { c.beginPath(); c.arc(90 + r() * 1740, 50 + r() * 980, 1 + r() * 2.5, 0, 7); c.fill(); }
      K.rect(60, 20, 1800, 30, '#6a4a2a', { lift: 6, key: 'bf1' }); K.rect(60, 1030, 1800, 30, '#6a4a2a', { lift: 6, key: 'bf2' });
      E.TEN.forEach((id, i) => { const cd = (o.cards || {})[id]; if (!cd) return; const k = seg(t, cd.at, cd.at + .45); if (k <= 0) return; const [x, y] = E.cardPos(i);
        c.save(); c.translate(x, y - (1 - k) * 160); c.rotate(((i * 37) % 9 - 4) * .012); c.globalAlpha = Math.min(1, k * 3);
        K.rect(-120, -170, 240, 320, '#f4ecd8', { lift: 8 + (1 - k) * 20, key: 'card' + id }); K.rect(-100, -150, 200, 210, cd.bg || '#d9ccb0', { lift: 0, shadow: 0, key: 'cardp' + id });
        c.save(); c.beginPath(); c.rect(-100, -150, 200, 210); c.clip(); c.translate(0, -20); c.scale(1.25, 1.25); K.head(CAST[id], typeof cd.expr === 'function' ? cd.expr(t) : K.EXPR[cd.expr || (id === 'dutch9' ? 'cold' : 'neutral')], { turn: cd.turn ? cd.turn(t) : 0, time: t, talk: cd.talk ? cd.talk(t) : 0 }); c.restore();
        S.text(E.BOARD[id] + (id === 'nino9' ? ' (YOU)' : ''), 0, 105, { font: S.font(30, 'type'), col: '#2a2018' });
        K.ellipse(0, -160, 12, 12, '#b8322a', { lift: 3 });
        if (cd.fx) cd.fx(t);
        if (cd.mark) E.mark(cd.mark, seg(t, cd.markAt ?? 0, (cd.markAt ?? 0) + .4));
        c.restore(); });
      if (o.extra) o.extra();
    });
  };
  E.mark = (kind, k) => { if (k <= 0) return; const c = C(); c.save(); c.globalAlpha = Math.min(1, k * 2);
    if (kind === 'x') { const l = 150 * ease(k); K.line([[-l, -l * 1.1], [l, l * 1.1]], '#b8221a', 16); if (k > .5) K.line([[l, -l * 1.1], [-l, l * 1.1]], '#b8221a', 16); }
    else S.stamp(kind, 0, 0, k, { size: 34, rot: -.2 }); c.restore(); };

  // bakery door from the inside: an envelope slides under it
  E.door = (cam, t, k) => {
    S.fill('#1a1418');
    S.layer(cam, 1, () => {
      K.rect(400, -300, 1100, 1180, '#4a3a2c', { lift: 8, key: 'dr' }); for (let i = 0; i < 5; i++) K.rect(420 + i * 215, -280, 200, 1140, i % 2 ? '#523f30' : '#4a3a2c', { lift: 1, shadow: .1, key: 'drp' + i });
      K.ellipse(1400, 300, 26, 26, '#c9a25a', { lift: 4 });
      const c = C(); const g = c.createLinearGradient(0, 880, 0, 900); g.addColorStop(0, 'rgba(255,220,150,.9)'); g.addColorStop(1, 'rgba(255,220,150,0)'); c.fillStyle = g; c.fillRect(400, 880, 1100, 30);
      // two shoe shadows in the light gap
      c.fillStyle = 'rgba(20,10,5,.85)'; c.fillRect(780, 880, 90, 8); c.fillRect(920, 880, 90, 8);
      K.rect(-200, 900, 2400, 400, '#2e2622', { lift: 4, key: 'dfl' });
      const ex = lerp(950, 1000, k), ey = lerp(880, 1000, ease(k)); c.save(); c.translate(ex, ey); c.rotate(lerp(0, .25, k)); c.scale(lerp(.9, 1.4, k), lerp(.25, 1.1, ease(k)));
      K.rect(-160, -90, 320, 180, '#e9dcc0', { lift: 5, key: 'env' }); K.poly([[-160, -90], [0, 10], [160, -90]], '#d9ccb0', { lift: 1, key: 'envf' }); c.restore();
      S.glow(950, 890, 500, 'rgba(255,210,140,A)', .5, 'screen');
    });
  };
  // the Black Hand letter
  E.letter = (cam, t, u, o = {}) => {
    S.fill('#231a16');
    S.layer(cam, 1, () => {
      const c = C(); c.save(); c.translate(960, 540); c.rotate(-.03);
      K.rect(-460, -400, 920, 800, '#ece2c8', { lift: 14, key: 'let' });
      ctx2().save(); ctx2().globalAlpha = .92; K.bigHand(-150, -40, 1.25, -.1, { skin: '#151210', pose: 'flat' }); ctx2().restore();
      c.save(); c.translate(230, -20); c.rotate(.55); K.poly([[-26, -40], [26, -40], [22, 200], [0, 270], [-10, 200]], '#9aa0a8', { lift: 3, key: 'knife' }); K.line([[-4, -30], [-4, 210]], '#c9ced6', 4);
      K.rect(-60, -60, 120, 26, '#3a2a1a', { lift: 3, key: 'kg' }); K.rect(-22, -190, 44, 136, '#5a3a22', { lift: 3, key: 'kh' }); c.restore();
      S.text('$ 10', 230, 230, { font: S.font(86), col: '#1b1410', rot: -.05 }); S.text('PAGATE  O  BRUCIA', 0, 330, { font: S.font(40, 'type'), col: '#3a2a20' });
      S.stamp('LA MANO NERA', 0, -310, seg(u, o.stampT ?? 99, (o.stampT ?? 99) + .6), { size: 64 });
      c.restore();
      const fk = o.fire || 0; if (fk > 0) { for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2, rr = 520 + 60 * Math.sin(t * 7 + i * 2), fx = 960 + Math.cos(a) * rr * 1.05, fy = 540 + Math.sin(a) * rr * .85, fh = (60 + 50 * Math.sin(t * 9 + i * 1.3)) * fk;
        c.save(); c.translate(fx, fy); c.rotate(a + Math.PI / 2); K.poly([[-30, 0], [30, 0], [4, -fh], [0, -fh - 24], [-8, -fh * .8]], i % 2 ? '#f2a03a' : '#e8642a', { shadow: 0, smooth: true }); c.restore(); }
        S.glow(960, 540, 900, 'rgba(255,120,40,A)', .6 * fk); }
    });
  };
  // the stoop of number 117 with the loose brick
  E.stoop = (cam, t, o = {}) => {
    S.sky(o.night ? '#2f3e5c' : '#b9c3c9', o.night ? '#7a7086' : '#e6dcc8');
    S.layer(cam, .35, () => S.tenement(-400, 900, 800, '#6d5a5e', 41, t, { lit: .3 }));
    S.layer(cam, 1, () => {
      K.rect(300, -900, 1400, 1800, '#8a5a44', { lift: 10, key: 'st' }); for (let j = 0; j < 30; j++) for (let i = 0; i < 12; i++) K.rect(310 + i * 116 + (j % 2) * 58, -880 + j * 58, 110, 52, (i * 7 + j * 3) % 5 ? '#93604a' : '#7e503c', { lift: 0, shadow: 0, key: `sb${i}_${j}` });
      K.rect(780, -40, 420, 700, '#3a2a20', { lift: 6, key: 'sd' }); K.rect(800, -20, 380, 660, '#4a3428', { lift: 2, key: 'sd2' }); K.rect(760, -140, 460, 90, '#efe3c8', { lift: 4, key: 'trans' }); S.text('117', 990, -95, { font: S.font(60) });
      for (let s = 0; s < 3; s++) K.rect(640 - s * 50, 660 + s * 80, 700 + s * 100, 80, '#9a9088', { lift: 6, key: 'step' + s });
      // the loose brick on the stoop side, sticking out a little
      const bx = 520, by = 600; K.rect(bx, by, 150, 62, '#a0644c', { lift: 8, key: 'loose' });
      const nk = o.letters || 0; if (nk > 0) { const c = C(); c.save(); c.strokeStyle = '#3a2018'; c.lineWidth = 5; c.lineCap = 'round';
        const strokes = [[[bx + 30, by + 48], [bx + 30, by + 14]], [[bx + 30, by + 14], [bx + 62, by + 48]], [[bx + 62, by + 48], [bx + 62, by + 14]], [[bx + 122, by + 18], [bx + 96, by + 18], [bx + 96, by + 31], [bx + 122, by + 31], [bx + 122, by + 46], [bx + 94, by + 46]]];
        const tot = strokes.length * nk; strokes.forEach((st, i) => { const f = Math.min(1, Math.max(0, tot - i)); if (f <= 0) return; c.beginPath(); c.moveTo(st[0][0], st[0][1]); const n = st.length - 1, m = f * n; for (let j = 1; j <= Math.ceil(m); j++) { const q = Math.min(1, m - (j - 1)); c.lineTo(lerp(st[j - 1][0], st[j][0], q), lerp(st[j - 1][1], st[j][1], q)); } c.stroke(); }); c.restore(); }
      if (o.front) o.front();
    });
  };
  // tin medal of Saint Anthony pinned inside a jacket (macro)
  E.medal = (cam, t, u, o = {}) => {
    S.fill('#2a2622');
    S.layer(cam, 1, () => {
      K.rect(-200, -200, 2400, 1500, '#3e4e5e', { lift: 0, key: 'jk' }); const c = C(); c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 2; for (let i = 0; i < 60; i++) { c.beginPath(); c.moveTo(-200 + i * 40, -200); c.lineTo(-200 + i * 40 + 600, 1300); c.stroke(); }
      K.rect(1100, -200, 1000, 1500, '#8a6a5a', { lift: 8, key: 'lining' });
      const k = o.pin ?? 1, mx = lerp(1500, 1300, k), my = lerp(700, 520, ease(k));
      K.line([[mx - 60, my - 130], [mx + 60, my - 130]], '#b8b8b0', 5); K.ellipse(mx, my - 130, 10, 10, '#b8b8b0', { lift: 2 });
      c.save(); c.translate(mx, my); c.rotate(.08 * Math.sin(t * 1.5));
      K.ellipse(0, 0, 110, 140, '#a8a8a0', { lift: 10 }); K.ellipse(0, 0, 92, 120, '#c4c4bc', { lift: 0, shadow: 0 });
      K.ellipse(0, -40, 26, 30, '#a8a8a0', { lift: 2 }); K.poly([[-40, -10], [40, -10], [55, 80], [-55, 80]], '#a8a8a0', { lift: 2, key: 'mfig' }); K.ellipse(0, -48, 44, 10, '#d8d8d0', { lift: 1, texture: false });
      S.text('S. ANTONIO', 0, 104, { font: S.font(20, 'type'), col: '#5a5a54' });
      c.globalCompositeOperation = 'screen'; const sh = (t * .4) % 1; const g = c.createLinearGradient(-120 + sh * 400, -140, 40 + sh * 400, 140); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, 110, 140, 0, 0, 7); c.fill();
      c.restore();
      if (o.hand !== false) K.bigHand(mx + 170 + (1 - k) * 200, my + 80, 1.3, -.9, { skin: CAST.mother.skin, pose: 'pinch', sleeve: '#3b3a4a' });
    });
  };
})();

// ================= chapter II sets =================
(function () {
  const W = 1920, H = 1080, { seg, ease, lerp } = K, C = () => K.ctx(), G0 = 900;
  // rank stamp: old rank struck out, new one slammed on
  E.rank = (u, oldR, newR, x = 1320, y = 830) => {
    if (oldR) { S.stamp(oldR, x, y, seg(u, 1.5, 1.8), { size: 56 }); const k = seg(u, 2.0, 2.4); if (k > 0) K.line([[x - 200, y + 5], [lerp(x - 200, x + 200, k), y - 15]], '#1b1410', 10); }
    S.stamp(newR, x + 20, y + 110, seg(u, 2.6, 3.1), { size: 60, rot: -.12 });
  };
  E.chapterCard = (u, t, o) => { S.paper(u, { k: seg(u, .2, 1.6), ...o }); E.rank(u, o.oldRank, o.rank); };
  // tenement hallway with doors; ribbons: list of [doorIndex, time]
  E.hallway = (cam, t, o = {}) => {
    S.fill('#1e1816');
    S.layer(cam, 1, () => {
      S.wallpaper(['#6a5a44', '#62533e'], 90, -900, 5400); S.floor(820, '#4a3a2c');
      for (let i = 0; i < 10; i++) { const dx = 100 + i * 420; K.rect(dx, 260, 220, 560, '#4a3020', { lift: 8, key: 'hd' + i }); K.rect(dx + 20, 280, 180, 520, '#5a3a28', { lift: 1, shadow: .15, key: 'hd2' + i }); K.ellipse(dx + 180, 560, 10, 10, '#c9a25a', { lift: 2 });
        K.rect(dx + 60, 200, 100, 40, '#d9ccb0', { lift: 3, key: 'np' + i }); S.text(i === o.ours ? 'FERRANTE' : String(10 + i), dx + 110, 220, { font: S.font(i === o.ours ? 16 : 22, 'type'), col: '#2a2018' });
        const rb = (o.ribbons || []).find(r => r[0] === i); if (rb) { const k = seg(t, rb[1], rb[1] + .5); if (k > 0) { const c = C(); c.save(); c.translate(dx + 110, 330); c.scale(k, k); K.poly([[-14, 10], [-40, 170], [-22, 160], [-8, 176], [0, 20]], '#141012', { lift: 5 }); K.poly([[14, 10], [40, 170], [22, 160], [8, 176], [0, 20]], '#1c1618', { lift: 5 });
            K.ellipse(-34, 0, 36, 20, '#141012', { lift: 5, rot: -.35 }); K.ellipse(34, 0, 36, 20, '#141012', { lift: 5, rot: .35 }); K.ellipse(0, 4, 14, 14, '#2a2224', { lift: 6 }); c.restore(); } } }
      for (let i = 0; i < 6; i++) { K.rect(330 + i * 700, 120, 30, 60, '#5a4a38', { lift: 2, key: 'gl' + i }); S.glow(345 + i * 700, 170, 260, 'rgba(255,200,120,A)', .55); }
    });
  };
  // the father in bed with a candle; o.candle: 0 out .. 1 lit
  E.deathbed = (cam, t, o = {}) => {
    S.fill('#14100e');
    S.layer(cam, .7, () => { S.wallpaper(['#3e3428', '#3a3024'], 80); S.window(1300, 170, 300, 340, { out: '#1a2236' }); });
    S.layer(cam, 1, () => {
      S.floor(900, '#3a2a20');
      K.rect(300, 640, 1100, 200, '#5a4030', { lift: 8, key: 'bedf' }); K.rect(320, 560, 1060, 120, '#d9cdb2', { lift: 6, key: 'sheet' }); K.rect(260, 420, 60, 480, '#4a3020', { lift: 6, key: 'hb' });
      K.ellipse(430, 560, 120, 60, '#efe8da', { lift: 4 });
      const c = C(); c.save(); c.translate(440, 500); c.rotate(-1.45); K.head({ ...CAST.father, skin: '#d9b496' }, o.expr || K.EXPR.tired, { turn: .1, talk: o.talk || 0, blink: o.eyesClosed ? 1 : 0, time: t }); c.restore();
      K.blob([[520, 520], [1380, 520], [1390, 690], [500, 700]], '#8a6a5a', { lift: 6 }); // blanket
      if (o.boy !== false) K.character(CAST.nino12, 1530, 960, { time: t, expr: o.boyExpr || 'sad', turn: -.6, scale: 1.2, look: [-1, .3], pose: { sh: [.5, .3], el: [-1.0, -.6] } });
      // candle on a chair
      K.rect(160, 700, 120, 20, '#4a3020', { lift: 4, key: 'chs' }); K.rect(200, 610, 40, 90, '#efe6d0', { lift: 3, key: 'cnd' });
      const lit = o.candle ?? 1; if (lit > 0) { const fl = 1 + .15 * Math.sin(t * 13) * Math.sin(t * 5.7); c.save(); c.globalAlpha = lit; K.poly([[208, 610], [232, 610], [226, 580 - 10 * fl], [220, 560 - 14 * fl], [212, 585]], '#f6c64a', { shadow: 0, smooth: true }); c.restore();
        S.glow(220, 580, 900 * fl, 'rgba(255,190,100,A)', .8 * lit); } else { for (let k = 0; k < 3; k++) { const ph = ((t * .4) + k / 3) % 1; c.save(); c.globalAlpha = .3 * (1 - ph); K.curveLine([220, 600 - ph * 160], [240 + Math.sin(t + k) * 20, 560 - ph * 160], [222, 520 - ph * 160], '#9a9a9a', 8, 1, 3); c.restore(); } }
    });
    if ((o.candle ?? 1) < 1) { const c = C(); c.fillStyle = `rgba(0,0,0,${.6 * (1 - (o.candle ?? 1))})`; c.fillRect(0, 0, W, H); }
  };
  // two hands: the father's turns the boy's over
  E.handTurn = (cam, t, k, r = 1) => {
    S.fill('#1a1412'); S.layer(cam, 1, () => { K.rect(-300, 500, 2600, 800, '#d9cdb2', { lift: 6, key: 'hsheet' });
      const c = C(); c.save(); c.translate(760, 560); c.rotate(1.75); c.scale(1, Math.abs(Math.cos(Math.PI * k)) + .03);
      K.bigHand(0, 0, .95, 0, { skin: k > .5 ? K.shade(CAST.nino12.skin, .08) : CAST.nino12.skin, pose: k > .5 ? 'palm' : 'flat', sleeve: CAST.nino12.coat }); c.restore();
      K.bigHand(lerp(1500, 1060, ease(r)), lerp(1200, 760, ease(r)), 1.5, -1.0 + .25 * k, { skin: '#d9b496', pose: 'cup', sleeve: '#efe8da' });
      S.glow(300, 300, 1300, 'rgba(255,190,100,A)', .6); });
  };
  // social club exterior with lace curtains
  E.clubFront = (cam, t, o = {}) => {
    S.sky('#4a4a66', '#c98a6a');
    S.layer(cam, .35, () => { S.tenement(-300, 800, 820, '#6d5a5e', 51, t, { lit: .3 }); S.tenement(1500, 800, 760, '#7d5e52', 53, t, { lit: .3 }); });
    S.layer(cam, 1, () => { S.ground();
      K.rect(400, G0 - 520, 1100, 520, '#3e3a3a', { lift: 8, key: 'cf' }); S.brick(400, G0 - 520, 1100, 520, .45); K.rect(390, G0 - 540, 1120, 26, '#2a2626', { lift: 4, key: 'cfc' }); K.rect(1060, G0 - 420, 200, 420, '#2a2020', { lift: 3, key: 'cfdf' }); K.rect(1100, G0 - 390, 120, 120, '#e9c98a', { lift: 1, key: 'cfdg' }); S.lamp(1340, t); K.rect(470, G0 - 400, 500, 300, '#f2c97a', { lift: 3, key: 'cfw' });
      const c = C(); c.save(); c.globalAlpha = .85; for (let i = 0; i < 3; i++) K.poly([[470 + i * 170, G0 - 400], [640 + i * 170, G0 - 400], [620 + i * 170, G0 - 100], [490 + i * 170, G0 - 100]], '#f4eee0', { lift: 2, key: 'lc' + i }); c.restore();
      c.save(); c.globalAlpha = .3; for (let i = 0; i < 14; i++) for (let j = 0; j < 8; j++) K.ellipse(490 + i * 34, G0 - 380 + j * 36, 7, 7, '#a89a80', { shadow: 0, texture: false }); c.restore();
      K.rect(1080, G0 - 400, 160, 400, '#2a2020', { lift: 4, key: 'cfd' }); K.rect(500, G0 - 500, 700, 70, '#1f3a2a', { lift: 5, key: 'cfs' }); S.text('SOCIAL CLUB', 850, G0 - 465, { font: S.font(44, 'type'), col: '#e8d9a8' });
      if (o.front) o.front();
    });
  };
  // the back room of the club (the demo shot, generalised)
  E.club = (cam, t, o = {}) => {
    S.fill('#3a2a26');
    S.layer(cam, .7, () => {
      S.wallpaper(); K.rect(-500, 620, 3200, 600, '#4a3028', { lift: 6, key: 'wain' });
      K.rect(1150, 120, 560, 520, '#2f3e5c', { lift: 3, key: 'win' });
      const r = K.rng(5); for (let i = 0; i < 40; i++) { const y = (r() * 520 + t * 60) % 520; C().fillStyle = '#f8f3e8'; C().beginPath(); C().arc(1160 + r() * 540, 120 + y, 3, 0, 7); C().fill(); }
      for (const sx of [1140, 1500]) { K.poly([[sx, 100], [sx + 220, 100], [sx + 200 + (sx > 1300 ? 0 : -40), 660], [sx + 20 + (sx > 1300 ? 40 : 0), 660]], '#f4eee0', { lift: 5, key: 'lace' + sx });
        C().save(); C().globalAlpha = .35; for (let i = 0; i < 6; i++) for (let j = 0; j < 14; j++) K.ellipse(sx + 40 + i * 30, 140 + j * 36, 8, 8, '#c9bfa8', { shadow: 0, texture: false }); C().restore(); }
      K.rect(1130, 90, 600, 26, '#5a3e2e', { lift: 5, key: 'rod' });
      K.rect(380, 150, 200, 260, '#c9a25a', { lift: 6, key: 'frame' }); K.rect(400, 170, 160, 220, '#e9d9b0', { lift: 1, key: 'pic' });
      K.ellipse(480, 230, 26, 30, '#d2a882', { lift: 1 }); K.poly([[440, 260], [520, 260], [540, 380], [420, 380]], '#6b4a7a', { lift: 1, key: 'saint' }); K.ellipse(480, 196, 40, 12, '#e8c860', { lift: 1, texture: false });
    });
    S.layer(cam, 1, () => {
      if (o.behind) o.behind();
      if (o.boss !== false) K.character(CAST[o.boss || 'carmine'], o.bx ?? 1000, 1020, { time: t, expr: o.expr || 'cold', turn: o.turn ?? -.3, scale: 1.35, talk: o.talk || 0, look: o.look || [-.6, .15], pose: o.pose || { sh: [.35, .6], el: [-1.3, -.9] }, hold: o.hold });
      K.blob([[480, 760], [1560, 760], [1640, 1200], [400, 1200]], '#efe7d6', { lift: 10 });
      for (let k = 1; k < 7; k++) K.line([[520 + k * 140, 830], [470 + k * 150, 1200]], '#d9cdb2', 3, { alpha: .6 });
      K.ellipse(1250, 770, 70, 16, '#e6dccb', { lift: 3 }); K.blob([[1210, 700], [1290, 700], [1280, 770], [1220, 770]], '#f8f4ea', { lift: 4 }); K.curveLine([1290, 715], [1325, 730], [1285, 755], '#f8f4ea', 8);
      for (let k = 0; k < 3; k++) { const ph = (t * .6 + k / 3) % 1; C().save(); C().globalAlpha = .22 * (1 - ph); K.curveLine([1240 + k * 12, 690 - ph * 120], [1260 + Math.sin(t * 2 + k) * 24, 650 - ph * 120], [1245 + k * 10, 610 - ph * 120], '#ffffff', 16, 1, 5); C().restore(); }
      if (o.table) o.table();
    });
    if (o.front) S.layer(cam, 1.2, o.front);
    C().save(); C().globalCompositeOperation = 'soft-light'; const g = C().createRadialGradient(1000, 500, 50, 1000, 500, 900); g.addColorStop(0, 'rgba(255,210,140,.8)'); g.addColorStop(1, 'rgba(30,10,0,.6)'); C().fillStyle = g; C().fillRect(0, 0, W, H); C().restore();
  };
  E.bill = (x, y, rot, sc = 1) => { const c = C(); c.save(); c.translate(x, y); c.rotate(rot); c.scale(sc, sc); K.rect(-90, -40, 180, 80, '#a9c49a', { lift: 4, key: 'bill' }); K.rect(-78, -30, 156, 60, '#8fae82', { lift: 0, shadow: 0, key: 'bill2' }); K.ellipse(0, 0, 22, 26, '#c9dcc0', { lift: 0 });
    S.text('1', -60, -14, { font: S.font(26), col: '#2e4a2a' }); S.text('1', 60, 14, { font: S.font(26), col: '#2e4a2a' }); c.restore(); };
  E.envelope = (x, y, rot, sc = 1, o = {}) => { const c = C(); c.save(); c.translate(x, y); c.rotate(rot); c.scale(sc, sc); K.rect(-150, -85, 300, 170, o.col || '#e9dcc0', { lift: 6, key: 'envl' + (o.col || '') }); K.poly([[-150, -85], [0, 15], [150, -85]], K.shade(o.col || '#e9dcc0', -.08), { lift: 1, key: 'envlf' + (o.col || '') });
    if (o.seal !== false) K.ellipse(0, 15, 22, 22, '#9a2a22', { lift: 2 }); if (o.mark) S.text(o.mark, 0, 50, { font: S.font(30, 'type'), col: '#3a2a20' }); c.restore(); };
  // 1918 police car
  E.policeCar = (x, y, t, sc = 1, flip = false) => { const c = C(); c.save(); c.translate(x, y); c.scale(sc * (flip ? -1 : 1), sc);
    K.rect(-260, -170, 420, 120, '#1f2c4a', { lift: 8, key: 'pc1' }); K.rect(-60, -290, 240, 130, '#1f2c4a', { lift: 6, key: 'pc2' }); K.rect(-40, -270, 190, 90, '#a8b8c8', { lift: 1, key: 'pc3' });
    K.rect(-220, -130, 200, 40, '#e8e0cc', { lift: 2, key: 'pc4' }); c.save(); c.translate(-120, -110); c.scale(flip ? -1 : 1, 1); S.text('POLICE', 0, 0, { font: S.font(26), col: '#1f2c4a' }); c.restore(); K.ellipse(170, -120, 18, 18, '#f6d98c', { lift: 2 });
    for (const wx of [-170, 110]) { c.save(); c.translate(wx, -40); c.rotate(t * 8); K.ellipse(0, 0, 58, 58, '#1a1614', { lift: 4 }); K.ellipse(0, 0, 28, 28, '#8a8a8a', { lift: 1 }); c.restore(); } c.restore(); };
})();

// ================= chapter III sets =================
(function () {
  const W = 1920, H = 1080, { seg, ease, lerp } = K, C = () => K.ctx(), G0 = 900;
  // big paper clock; h, m in hours/minutes (float)
  E.clock = (cam, t, h, m, o = {}) => {
    S.fill(o.bg || '#2a2026'); S.layer(cam, 1, () => {
      K.ellipse(960, 540, 400, 400, '#5a3e2e', { lift: 14 }); K.ellipse(960, 540, 360, 360, '#f2ead6', { lift: 2 });
      for (let i = 1; i <= 12; i++) { const a = i / 12 * Math.PI * 2; S.text(['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'][i - 1], 960 + Math.sin(a) * 300, 540 - Math.cos(a) * 300, { font: S.font(46) }); }
      const c = C(); const hand = (a, l, w, col) => { c.save(); c.translate(960, 540); c.rotate(a); K.poly([[-w, 30], [w, 30], [w * .4, -l], [0, -l - 20], [-w * .4, -l]], col, { lift: 6, smooth: true }); c.restore(); };
      hand((h % 12 + m / 60) / 12 * Math.PI * 2, 190, 16, '#1b1410'); hand(m / 60 * Math.PI * 2, 290, 11, '#1b1410'); K.ellipse(960, 540, 22, 22, '#a8241c', { lift: 4 });
      if (o.ring) { const k = o.ring; for (let i = 0; i < 3; i++) { const r = 420 + ((k * 3 + i / 3) % 1) * 300; c.save(); c.globalAlpha = 1 - ((k * 3 + i / 3) % 1); c.strokeStyle = '#e8c860'; c.lineWidth = 8; c.beginPath(); c.arc(960, 540, r, 0, 7); c.stroke(); c.restore(); } }
    });
  };
  // bottles on a shelf; tags: 0..1 per bottle for the ILLEGAL label
  E.shelf = (cam, t, tags = [0, 0, 0]) => {
    S.fill('#2a1e1a'); S.layer(cam, 1, () => { S.wallpaper(['#4a3028', '#523530'], 100); K.rect(200, 780, 1520, 40, '#3a2618', { lift: 8, key: 'shf' });
      const B = [['BEER', '#8a5a1a', 200, 90], ['WINE', '#5a1a2a', 280, 70], ['WHISKEY', '#a8641a', 240, 100]];
      B.forEach(([n, col, h, w], i) => { const x = 560 + i * 400; K.rect(x - w / 2, 780 - h, w, h, col, { lift: 6, key: 'bo' + i }); K.rect(x - 18, 780 - h - 90, 36, 100, col, { lift: 5, key: 'bn' + i }); K.rect(x - w / 2 + 8, 780 - h * .65, w - 16, h * .35, '#efe3c8', { lift: 1, key: 'bl' + i }); S.text(n, x, 780 - h * .48, { font: S.font(20, 'type') });
        const k = tags[i] || 0; if (k > 0) { const c = C(); c.save(); c.translate(x, 780 - h * .3); c.rotate(-.2); c.scale(lerp(2, 1, ease(Math.min(1, k * 2))), lerp(2, 1, ease(Math.min(1, k * 2)))); c.globalAlpha = Math.min(1, k * 3); K.rect(-90, -26, 180, 52, '#a8241c', { lift: 5, key: 'ill' }); S.text('ILLEGAL', 0, 2, { font: S.font(30), col: '#f4ecd8' }); c.restore(); } });
      S.glow(960, 300, 900, 'rgba(255,200,130,A)', .5); });
  };
  // copper still prop
  E.still = (x, y, sc, t) => { const c = C(); c.save(); c.translate(x, y); c.scale(sc, sc);
    K.ellipse(0, -90, 90, 100, '#c87a3a', { lift: 6 }); K.ellipse(0, -90, 70, 80, '#d98a4a', { lift: 0, shadow: 0 }); K.rect(-20, -230, 40, 60, '#b86a2a', { lift: 4, key: 'stn' });
    K.curveLine([0, -230], [140, -280], [160, -120], '#b86a2a', 14); for (let i = 0; i < 4; i++) K.ellipse(170, -120 + i * 30, 30, 10, '#a85a1a', { lift: 2, texture: false });
    K.rect(140, 0, 60, 70, '#6a8aa0', { lift: 3, key: 'jug' }); const d = (t * 2) % 1; K.ellipse(170, -10 + d * 30, 5, 7, '#d9b46a', { lift: 0, shadow: 0 });
    for (let k = 0; k < 2; k++) { const ph = (t * .5 + k / 2) % 1; c.save(); c.globalAlpha = .3 * (1 - ph); K.curveLine([0, -240 - ph * 120], [30 + Math.sin(t + k) * 20, -280 - ph * 120], [5, -320 - ph * 120], '#ffffff', 14, 1, 5); c.restore(); }
    c.restore(); };
  // speakeasy: dim jazz bar; furn: 0..1 converts it into a furniture store
  E.speakeasy = (cam, t, o = {}) => {
    const f = o.furn || 0;
    S.fill('#1a1214');
    S.layer(cam, .7, () => { S.wallpaper(['#3a2430', '#42283a'], 100);
      for (const sy of [330, 520]) { K.rect(-100, sy, 2200, 20, '#3a2618', { lift: 4, key: 'ssh' + sy }); const r = K.rng(sy + 1); for (let i = 0; i < 26; i++) { const bx = -60 + i * 80 + r() * 20, bh = 70 + r() * 60;
        const c = C(); c.save(); c.translate(bx + 17, sy); c.scale(1, Math.max(.02, 1 - f * 1.2)); K.rect(-17, -bh, 34, bh, ['#3a6a4a', '#7a4a2a', '#c9a25a', '#5a3a5a'][i % 4], { lift: 3, key: `sbt${sy}_${i}` }); c.restore();
        if (f > .7) { c.save(); c.globalAlpha = (f - .7) / .3; K.rect(bx, sy - 60, 50, 60, ['#8a6a4a', '#6a5a7a', '#9a8a6a'][i % 3], { lift: 3, key: `lampb${sy}_${i}` }); K.poly([[bx - 10, sy - 60], [bx + 60, sy - 60], [bx + 45, sy - 100], [bx + 5, sy - 100]], '#e8d9a8', { lift: 2, key: `lamps${sy}_${i}` }); c.restore(); } } }
      if (f > .6) { const c = C(); c.save(); c.globalAlpha = Math.min(1, (f - .6) / .3); K.rect(560, 80, 800, 90, '#efe3c8', { lift: 6, key: 'fsign' }); S.text('FINE FURNITURE', 960, 125, { font: S.font(56) }); c.restore(); }
    });
    S.layer(cam, 1, () => {
      // bar counter turns into a sofa
      const c = C(); c.save(); c.globalAlpha = 1 - f; K.rect(-100, 700, 1100, 70, '#5a3a24', { lift: 10, key: 'sbar' }); K.rect(-100, 760, 1100, 400, '#4a2e1c', { lift: 6, key: 'sbar2' }); c.restore();
      if (f > .3) { c.save(); c.globalAlpha = Math.min(1, (f - .3) / .4); K.rect(100, 720, 700, 160, '#7a3a3a', { lift: 8, key: 'sofa' }); K.rect(80, 640, 740, 110, '#8a4a4a', { lift: 6, key: 'sofab' }); K.rect(60, 700, 70, 200, '#6a2a2a', { lift: 6, key: 'sofa1' }); K.rect(790, 700, 70, 200, '#6a2a2a', { lift: 6, key: 'sofa2' });
        K.rect(1200, 640, 300, 30, '#7a573e', { lift: 6, key: 'ftab' }); K.rect(1220, 670, 26, 220, '#6a4a34', { lift: 3, key: 'ft1' }); K.rect(1454, 670, 26, 220, '#6a4a34', { lift: 3, key: 'ft2' }); c.restore(); }
      // patrons with glasses (they scatter as the raid comes)
      if (f < .5) for (let i = 0; i < 5; i++) { const ch = S.person(700 + i, { female: i === 1 || i === 3, extra: i === 1 ? { coat: '#8a2a4a' } : i === 3 ? { coat: '#2a6a6a' } : {} }); const lift = o.toast ? Math.max(0, Math.sin((t - i * .2) * 3)) : 0;
        c.save(); c.globalAlpha = 1 - f * 2; K.character(ch, 1050 + i * 170 + f * (i % 2 ? 800 : -900), 1060, { time: t, expr: o.panic ? 'scared' : 'happy', turn: i % 2 ? -.3 : .3, scale: 1.0, talk: o.panic ? .6 : 0, pose: o.panic ? { sh: [.6, 2.6], el: [.3, .4] } : { sh: [.1, 2.5 + lift * .3], el: [.2, .2] }, hold: [null, () => { K.rect(-14, -70, 28, 50, '#e8d9a8', { lift: 2, key: 'glass' }); K.rect(-10, -56, 20, 30, '#c9902a', { lift: 0, shadow: 0, key: 'drink' }); }] }); c.restore(); }
      if (o.front) o.front();
    });
    S.glow(700, 250, 1000, 'rgba(255,170,110,A)', .55);
  };
  // door with a sliding peephole slot
  E.slotDoor = (cam, t, o = {}) => {
    S.sky('#2a2a40', '#4a3a4a'); S.layer(cam, 1, () => { K.rect(-200, -200, 2400, 1500, '#5a4a44', { lift: 0, key: 'sdw' }); for (let j = 0; j < 24; j++) for (let i = 0; i < 18; i++) K.rect(-200 + i * 130 + (j % 2) * 65, -200 + j * 66, 124, 60, (i * 7 + j * 3) % 5 ? '#6a4a3e' : '#5e4236', { lift: 0, shadow: .1, key: `sdb${i}_${j}` });
      K.rect(620, 100, 680, 1000, '#2a1e18', { lift: 10, key: 'sdd' }); K.rect(650, 130, 620, 960, '#3a2a20', { lift: 2, key: 'sdd2' });
      const open = o.open || 0; K.rect(840, 360, 240, 70, '#0a0806', { lift: 1, key: 'slot' });
      if (open > 0) { const c = C(); c.save(); c.beginPath(); c.rect(840, 360, 240, 70); c.clip(); c.fillStyle = '#e2b48c'; c.fillRect(840, 360, 240, 70); for (const sd of [-1, 1]) { K.ellipse(960 + sd * 45, 395, 22, 16, '#fbf6ea', { shadow: 0 }); K.ellipse(960 + sd * 45 + Math.sin(t) * 6, 397, 10, 10, '#2a1a10', { shadow: 0 }); }
        K.line([[915, 372], [1000, 380]], '#2a1d14', 6); c.restore(); }
      c2: { const c = C(); c.save(); c.translate(960 + (1 - open) * 0, 0); K.rect(840 + open * 230, 360, 240, 70, '#3a2a20', { lift: 3, key: 'slotc' }); c.restore(); }
      S.glow(960, 200, 600, 'rgba(255,200,120,A)', .4);
      if (o.front) o.front(); });
  };
  // the stairs outside the speakeasy on Grand Street
  E.stairs = (cam, t, o = {}) => {
    E.corner(cam, t, { front: () => { for (let s = 0; s < 4; s++) K.rect(780 - s * 40, G0 - 200 + s * 50, 440 + s * 80, 50, '#9a9088', { lift: 6, key: 'gst' + s }); K.rect(800, G0 - 620, 400, 420, '#3a2a20', { lift: 6, key: 'gsd' });
      K.rect(780, G0 - 700, 440, 70, '#efe3c8', { lift: 4, key: 'gss' }); S.text('GRAND ST. — No. 22', 1000, G0 - 665, { font: S.font(30, 'type') }); if (o.front) o.front(); } });
  };
  // pocket watch macro
  E.watch = (cam, t, sec) => { S.fill('#2a2020'); S.layer(cam, 1, () => { K.bigHand(1060, 760, 1.6, -.4, { skin: CAST.carmine.skin, pose: 'cup', sleeve: '#7d7f84', cuff: '#f2eee4', ring: 1 });
    K.ellipse(960, 520, 230, 230, '#c9a25a', { lift: 14 }); K.ellipse(960, 520, 200, 200, '#f4ecd8', { lift: 1 }); K.rect(935, 250, 50, 60, '#c9a25a', { lift: 4, key: 'crown' });
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; K.line([[960 + Math.sin(a) * 170, 520 - Math.cos(a) * 170], [960 + Math.sin(a) * 190, 520 - Math.cos(a) * 190]], '#2a2018', 5); }
    const c = C(); c.save(); c.translate(960, 520); c.rotate(sec / 60 * Math.PI * 2); K.poly([[-4, 20], [4, 20], [2, -175], [-2, -175]], '#a8241c', { lift: 3, smooth: true }); c.restore();
    S.text(Math.floor(sec) + ' s', 960, 650, { font: S.font(46), col: '#a8241c' }); }); };
})();

// ================= chapter IV sets =================
(function () {
  const W = 1920, H = 1080, { seg, ease, lerp } = K, C = () => K.ctx(), G0 = 900;
  // night sky with stars and a thin moon
  E.night = (cam, o = {}) => { S.sky(o.top || '#0f1628', o.bottom || '#2a3248'); S.layer(cam, .03, () => { const r = K.rng(5); const c = C(); c.fillStyle = '#f4efe0';
    for (let i = 0; i < 140; i++) { c.globalAlpha = .3 + r() * .6; c.beginPath(); c.arc(r() * 2400 - 240, r() * 640, .8 + r() * 1.8, 0, 7); c.fill(); } c.globalAlpha = 1;
    if (o.moon !== false) { K.ellipse(1560, 170, 46, 46, '#efe6c8', { lift: 4 }); K.ellipse(1582, 158, 44, 44, o.top || '#0f1628', { lift: 0, shadow: 0, texture: false }); } }); };
  // layered night sea; y0: horizon
  E.waves = (cam, t, y0 = 620, cols = ['#1c2a40', '#16233a', '#111c30', '#0c1526']) => { cols.forEach((col, i) => S.layer(cam, .3 + i * .25, () => { const c = C(); const yy = y0 + i * 70, amp = 8 + i * 5, sp = 20 + i * 25;
    c.fillStyle = col; c.beginPath(); c.moveTo(-1200, 1600); for (let x = -1200; x <= 3200; x += 40) c.lineTo(x, yy + Math.sin(x * .012 + t * (1 + i * .3) + i) * amp + Math.sin(x * .031 - t * 1.7) * amp * .4); c.lineTo(3200, 1600); c.fill();
    c.strokeStyle = 'rgba(200,215,235,.10)'; c.lineWidth = 2; c.beginPath(); for (let x = -1200; x <= 3200; x += 40) c.lineTo(x, yy + Math.sin(x * .012 + t * (1 + i * .3) + i) * amp + Math.sin(x * .031 - t * 1.7) * amp * .4); c.stroke(); })); };
  // a freighter silhouette with a lit porthole row
  E.ship = (x, y, sc, t, o = {}) => { const c = C(); c.save(); c.translate(x, y + Math.sin(t * .8 + x) * 4); c.scale(sc, sc); const col = o.col || '#0a0e18';
    K.poly([[-300, 0], [320, 0], [280, 90], [-270, 90]], col, { lift: 4, key: 'shp' + col }); K.rect(-160, -80, 220, 82, col, { lift: 3, key: 'shp2' + col }); K.rect(-110, -170, 50, 92, col, { lift: 3, key: 'shp3' + col });
    K.line([[150, 0], [150, -200]], col, 6); K.line([[-250, 0], [-250, -150]], col, 5); K.line([[-250, -150], [150, -200]], col, 2);
    c.fillStyle = '#f2c97a'; for (let i = 0; i < 6; i++) if ((i * 7 + Math.floor(x)) % 3) c.fillRect(-140 + i * 34, -50, 12, 10);
    if (o.crates) for (let i = 0; i < 5; i++) K.rect(-240 + i * 46, -40, 40, 40, '#5a4a34', { lift: 2, key: 'shc' + i });
    if (o.label) S.label(o.label, -120, -260, o.k ?? 1, { size: 26 }); c.restore(); };
  // a low motorboat with no lights
  E.motorboat = (x, y, t, sc = 1, o = {}) => { const c = C(); c.save(); c.translate(x, y + Math.sin(t * 6) * 5); c.rotate(Math.sin(t * 5) * .03 - .03); c.scale(sc * (o.flip ? -1 : 1), sc);
    K.poly([[-220, -40], [200, -40], [260, -70], [230, 20], [-200, 20]], '#2a2420', { lift: 5, key: 'mb1' }); K.rect(-60, -90, 90, 50, '#3a3028', { lift: 3, key: 'mb2' }); K.rect(-40, -82, 60, 26, '#4a5a6a', { lift: 1, key: 'mb3' });
    for (let i = 0; i < 4; i++) K.rect(-200 + i * 36, -76, 32, 34, '#7a5a34', { lift: 3, key: 'mbc' + i });
    if (o.wake !== false) { c.fillStyle = 'rgba(220,230,240,.5)'; for (let i = 0; i < 9; i++) { const ph = (t * 3 + i / 9) % 1; c.globalAlpha = .5 * (1 - ph); c.beginPath(); c.ellipse(-230 - ph * 300, 14 + Math.sin(i) * 6, 30 + ph * 50, 8, 0, 0, 7); c.fill(); } c.globalAlpha = 1; }
    c.restore(); };
  // a 1920s truck, side view; o.cab(ctx) draws whoever sits inside the cab window
  E.truck = (x, y, t, sc = 1, o = {}) => { const c = C(); c.save(); c.translate(x, y); c.scale(sc * (o.flip ? -1 : 1), sc); const col = o.col || '#3a4a3a';
    K.rect(-420, -330, 420, 260, '#5a4a34', { lift: 7, key: 'trb' }); c.strokeStyle = 'rgba(0,0,0,.3)'; c.lineWidth = 3; for (let k = 1; k < 6; k++) { c.beginPath(); c.moveTo(-420 + k * 70, -330); c.lineTo(-420 + k * 70, -70); c.stroke(); }
    K.rect(-440, -340, 460, 20, '#3a2e24', { lift: 3, key: 'trbt' });
    K.rect(10, -300, 190, 230, col, { lift: 7, key: 'trc' + col }); K.rect(30, -280, 130, 100, o.night ? '#1a2234' : '#a8b8c8', { lift: 1, key: 'trw' + !!o.night });
    if (o.cab) { c.save(); c.beginPath(); c.rect(30, -280, 130, 100); c.clip(); o.cab(c); c.restore(); }
    K.poly([[200, -200], [330, -190], [340, -70], [200, -70]], col, { lift: 6, key: 'trh' + col }); K.rect(330, -190, 18, 120, '#8a8a80', { lift: 3, key: 'trg' });
    K.blob([[-380, -60], [-350, -120], [-230, -120], [-200, -60]], '#1a1a1a', { lift: 4 }); K.blob([[120, -60], [150, -125], [270, -125], [300, -60]], col, { lift: 4 });
    for (const wx of [-290, 210]) { c.save(); c.translate(wx, -40); c.rotate(t * (o.speed ?? 8)); K.ellipse(0, 0, 62, 62, '#161412', { lift: 4 }); K.ellipse(0, 0, 30, 30, '#5a5a52', { lift: 1 }); for (let k = 0; k < 6; k++) { c.rotate(Math.PI / 3); c.fillStyle = '#2a2826'; c.fillRect(-3, 0, 6, 28); } c.restore(); }
    K.ellipse(345, -150, 20, 20, '#c9b27a', { lift: 3 });
    if (o.lights) { c.save(); c.globalCompositeOperation = 'screen'; const g = c.createLinearGradient(345, -150, 1300, -60); g.addColorStop(0, 'rgba(255,240,190,.75)'); g.addColorStop(1, 'rgba(255,240,190,0)'); c.fillStyle = g;
      c.beginPath(); c.moveTo(345, -165); c.lineTo(1400, -260); c.lineTo(1400, 120); c.lineTo(345, -135); c.fill(); c.restore(); }
    if (o.exhaust) for (let k = 0; k < 4; k++) { const ph = (t * 1.5 + k / 4) % 1; c.save(); c.globalAlpha = .35 * (1 - ph); c.filter = 'blur(4px)'; K.ellipse(-440 - ph * 160, -40 - ph * 60, 20 + ph * 40, 14 + ph * 26, '#9a9a9a', { shadow: 0, texture: false }); c.restore(); }
    c.restore(); };
  // a dark road through scrub; o.front
  E.nightRoad = (cam, t, o = {}) => { E.night(cam); S.layer(cam, .2, () => { K.poly([[-600, 640], [300, 600], [900, 630], [1500, 590], [2600, 640], [2600, 1400], [-600, 1400]], '#141a22', { lift: 3, key: 'nrh' }); });
    S.layer(cam, .5, () => { const r = K.rng(3); for (let i = 0; i < 18; i++) { const x = -400 + i * 170 + r() * 60, h = 80 + r() * 120; K.poly([[x - 40, 760], [x, 760 - h], [x + 40, 760]], '#0e141a', { lift: 2, key: 'nrt' + i }); } K.rect(-800, 740, 3800, 600, '#10161c', { lift: 3, key: 'nrg' }); });
    S.layer(cam, 1, () => { K.rect(-1200, 860, 4400, 160, '#2a2a2e', { lift: 4, key: 'nrr' }); const c = C(); c.fillStyle = 'rgba(230,220,180,.5)'; for (let k = -1200; k < 3200; k += 200) c.fillRect(k - ((t * (o.scroll ?? 0)) % 200), 935, 90, 8);
      K.rect(-1200, 1020, 4400, 300, '#141a20', { lift: 3, key: 'nrg2' }); if (o.front) o.front(); }); };
  // shoreline map of Long Island with the three-mile line and Rum Row
  E.coastMap = (cam, t, u, o = {}) => { S.fill('#2a221c'); S.layer(cam, 1, () => {
    K.rect(60, 40, 1800, 1000, '#cfe0e4', { lift: 10, key: 'cm' }); const c = C(); c.strokeStyle = 'rgba(60,90,110,.15)'; c.lineWidth = 2; c.beginPath(); for (let k = 0; k < 18; k++) { c.moveTo(60 + k * 100, 40); c.lineTo(60 + k * 100, 1040); } for (let k = 0; k < 10; k++) { c.moveTo(60, 40 + k * 100); c.lineTo(1860, 40 + k * 100); } c.stroke();
    K.poly([[60, 40], [1860, 40], [1860, 320], [1500, 330], [1100, 380], [700, 420], [420, 470], [300, 520], [200, 600], [60, 640]], '#e8dcb8', { lift: 6, key: 'cml' });
    K.poly([[300, 520], [420, 470], [700, 420], [1100, 380], [1500, 330], [1860, 320], [1860, 360], [1500, 372], [1100, 420], [700, 470], [430, 540], [340, 590]], '#e0d2aa', { lift: 4, key: 'cmli' });
    S.text('LONG ISLAND', 1100, 250, { font: S.font(54), col: '#6a5a3a' }); S.text('NEW YORK', 230, 200, { font: S.font(40), col: '#6a5a3a' }); K.ellipse(250, 300, 12, 12, '#a8241c', { lift: 2 });
    S.text('ATLANTIC OCEAN', 500, 990, { font: S.font(40, 'type'), col: '#4a6a7a' });
    const k3 = seg(u, o.lineAt ?? 1, (o.lineAt ?? 1) + 1.2); if (k3 > 0) { c.save(); c.setLineDash([18, 14]); c.strokeStyle = '#1f3a5a'; c.lineWidth = 5; c.beginPath(); c.moveTo(60, 760); for (let x = 60; x <= lerp(60, 1860, k3); x += 30) c.lineTo(x, 760 - (x - 60) * .16 + Math.sin(x * .01) * 10); c.stroke(); c.restore(); S.label('U.S. WATERS END', 1500, 530, k3, { size: 24 }); }
    const ks = seg(u, o.shipsAt ?? 3, (o.shipsAt ?? 3) + 2); for (let i = 0; i < 9; i++) { const kk = seg(ks, i / 12, i / 12 + .3); if (kk <= 0) continue; const x = 260 + i * 180, y = 840 - (x - 60) * .16 + 40; c.save(); c.globalAlpha = kk; c.translate(x, y + (1 - kk) * 30); K.poly([[-34, 0], [34, 0], [26, 14], [-26, 14]], '#2a2a2e', { lift: 3, key: 'cms' }); K.rect(-10, -16, 18, 16, '#2a2a2e', { lift: 2, key: 'cms2' }); c.restore(); }
    if (o.stamp) S.stamp('RUM ROW', 1300, 950, seg(u, o.stamp, o.stamp + .5), { size: 64, rot: -.06 }); }); };
  // interrogation room: lamp, table, detective, wall clock
  E.interrogation = (cam, t, o = {}) => { S.fill('#141210');
    S.layer(cam, .7, () => { K.rect(-600, -400, 3200, 1500, '#3a4038', { lift: 0, shadow: 0, key: 'irw' }); S.stone(-600, -400, 3200, 1500, .35);
      if (o.clock) { const c = C(); c.save(); c.translate(1500, 230); K.ellipse(0, 0, 110, 110, '#2a2a26', { lift: 6 }); K.ellipse(0, 0, 94, 94, '#efe8d6', { lift: 1 }); for (let i = 0; i < 12; i++) { const a = i / 12 * 7; c.fillStyle = '#2a2018'; c.fillRect(Math.sin(a) * 80 - 3, -Math.cos(a) * 80 - 3, 6, 6); }
        const hr = o.clock; c.save(); c.rotate(hr / 12 * Math.PI * 2); K.rect(-5, -55, 10, 60, '#1b1410', { lift: 2 }); c.restore(); c.save(); c.rotate(hr * Math.PI * 2); K.rect(-3, -80, 6, 84, '#1b1410', { lift: 2 }); c.restore(); c.restore(); } });
    S.layer(cam, 1, () => {
      if (o.behind) o.behind();
      K.rect(200, 720, 1500, 60, '#4a3a2a', { lift: 8, key: 'irt' }); K.rect(240, 780, 1420, 400, '#3a2e22', { lift: 5, key: 'irt2' });
      if (o.table) o.table();
      const c = C(); c.strokeStyle = '#1a1816'; c.lineWidth = 4; c.beginPath(); c.moveTo(950, -400); c.lineTo(950, 160); c.stroke();
      K.poly([[860, 220], [1040, 220], [990, 150], [910, 150]], '#2a3a2a', { lift: 5, key: 'irl' }); K.ellipse(950, 224, 60, 12, '#fff2c0', { lift: 1 });
      if (o.front) o.front(); });
    const c = C(); c.save(); c.globalCompositeOperation = 'soft-light'; const g = c.createRadialGradient(960, 600, 40, 960, 560, 900); g.addColorStop(0, 'rgba(255,235,170,.95)'); g.addColorStop(1, 'rgba(0,0,0,.95)'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore();
    c.save(); c.globalCompositeOperation = 'screen'; const g2 = c.createLinearGradient(960, 230, 960, 760); g2.addColorStop(0, 'rgba(255,240,190,.25)'); g2.addColorStop(1, 'rgba(255,240,190,0)'); c.fillStyle = g2; c.beginPath(); c.moveTo(900, 230); c.lineTo(1000, 230); c.lineTo(1350, 760); c.lineTo(550, 760); c.fill(); c.restore(); };
  // police station steps
  E.station = (cam, t, o = {}) => { S.sky('#9aa6b4', '#dcd6c8');
    S.layer(cam, .4, () => { S.tenement(-300, 600, 760, '#7d5e52', 61, t, { lit: .1 }); S.tenement(1500, 600, 780, '#6d5a5e', 63, t, { lit: .1 }); });
    S.layer(cam, 1, () => { S.ground({ snow: false });
      K.rect(300, G0 - 760, 1320, 760, '#a89c8a', { lift: 8, key: 'stw' }); S.stone(300, G0 - 760, 1320, 760, .7); K.rect(280, G0 - 790, 1360, 40, '#8a7e6c', { lift: 5, key: 'stc' });
      K.rect(560, G0 - 720, 800, 80, '#2a3a5a', { lift: 4, key: 'sts' }); S.text('POLICE  ·  6TH PRECINCT', 960, G0 - 680, { font: S.font(44, 'type'), col: '#efe3c8' });
      for (const lx of [560, 1360]) { K.rect(lx - 8, G0 - 560, 16, 200, '#2a2523', { lift: 3, key: 'stlp' + lx }); K.ellipse(lx, G0 - 570, 30, 30, '#7fb27a', { lift: 3 }); }
      K.rect(800, G0 - 560, 320, 400, '#3a2a20', { lift: 4, key: 'std' }); K.rect(820, G0 - 540, 130, 380, '#4a3424', { lift: 2, key: 'std1' }); K.rect(970, G0 - 540, 130, 380, '#4a3424', { lift: 2, key: 'std2' });
      for (let k = 0; k < 4; k++) K.rect(700 - k * 40, G0 - 160 + k * 40, 520 + k * 80, 40, '#b8ae9e', { lift: 5, key: 'sts' + k });
      for (let i = 0; i < 6; i++) if (i !== 2 && i !== 3) { const wx = 380 + i * 200; K.rect(wx, G0 - 520, 100, 140, '#2f3a48', { lift: 2, key: 'stwn' + i }); K.rect(wx - 8, G0 - 380, 116, 12, '#c9bfae', { lift: 2, key: 'stws' + i }); }
      if (o.front) o.front(); }); };
  // Carmine's black sedan, side view, with Carmine in the rear window; o.talk
  E.sedan = (x, y, t, o = {}) => { const c = C(); c.save(); c.translate(x, y); c.scale(o.sc || 1, o.sc || 1); const body = '#141418';
    K.poly([[-380, -80], [-360, -170], [-200, -280], [140, -280], [240, -170], [420, -150], [440, -60], [-380, -60]], body, { lift: 8, key: 'sed1' });
    K.rect(-180, -260, 150, 90, '#5a6a7a', { lift: 1, key: 'sed2' }); K.rect(-10, -260, 140, 90, '#5a6a7a', { lift: 1, key: 'sed3' });
    if (o.carmine) { c.save(); c.beginPath(); c.rect(-180, -260, 150, 90); c.clip(); c.translate(-105, -200); c.scale(.55, .55); K.head({ ...CAST.carmine, hat: 'fedora', hatCol: '#2a2a2e' }, typeof o.expr === 'string' ? K.EXPR[o.expr] : (o.expr || K.EXPR.cold), { turn: .55, time: t, talk: o.talk || 0, look: [.8, .1] }); c.restore(); }
    c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(-170, -255, 18, 80); c.fillRect(0, -255, 18, 80);
    K.rect(-380, -70, 820, 16, '#2a2a30', { lift: 3, key: 'sed4' }); K.ellipse(430, -120, 18, 18, '#d9c99a', { lift: 2 }); K.rect(420, -170, 14, 90, '#b8b0a0', { lift: 2, key: 'sed5' });
    for (const wx of [-250, 280]) { c.save(); c.translate(wx, -40); K.ellipse(0, 0, 60, 60, '#0c0c0e', { lift: 4 }); K.ellipse(0, 0, 32, 32, '#d8d4c8', { lift: 1 }); K.ellipse(0, 0, 12, 12, '#8a8a80', { lift: 1 }); c.restore(); }
    c.restore(); };
  // steering wheel seen from the front
  E.wheel = (x, y) => { const c = C(); c.save(); c.translate(x, y); c.lineWidth = 26; c.strokeStyle = '#2a2420'; c.beginPath(); c.ellipse(0, 0, 200, 120, 0, 0, 7); c.stroke(); c.lineWidth = 18; c.beginPath(); c.moveTo(-190, 10); c.lineTo(190, 10); c.moveTo(0, 10); c.lineTo(0, 120); c.stroke(); K.ellipse(0, 10, 34, 26, '#3a3028', { lift: 3 }); c.restore(); };
  // muzzle flash star
  E.flash = (x, y, k, sc = 1) => { if (k <= 0) return; const c = C(); c.save(); c.translate(x, y); c.scale(sc * k, sc * k); c.globalAlpha = Math.min(1, k * 1.5); const pts = []; for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, r = i % 2 ? 26 : 70; pts.push([Math.cos(a) * r, Math.sin(a) * r]); }
    K.poly(pts, '#ffe08a', { lift: 0, shadow: 0 }); K.ellipse(0, 0, 22, 22, '#fffbe8', { shadow: 0 }); c.restore(); S.glow(x, y, 400 * k, 'rgba(255,220,140,A)', .8 * k); };
})();

// ================= chapter V sets =================
(function () {
  const W = 1920, H = 1080, { seg, ease, lerp } = K, C = () => K.ctx();
  // paper flame; h: height, k: 0..1 strength
  E.flame = (x, y, h, t, k = 1, seed = 0) => { if (k <= 0) return; const c = C(); c.save(); c.translate(x, y); c.globalAlpha = Math.min(1, k * 2);
    [['#e8642a', 1], ['#f2a03a', .72], ['#ffe08a', .42]].forEach(([col, s], j) => { const hh = h * s * k * (1 + .12 * Math.sin(t * 11 + seed + j)), ww = h * .34 * s;
      K.poly([[-ww, 0], [-ww * .8, -hh * .4], [-ww * .2 + Math.sin(t * 9 + seed) * ww * .3, -hh], [ww * .5, -hh * .55], [ww, 0]], col, { shadow: 0, smooth: true, lift: 0, texture: false }); });
    c.restore(); };
  // the little saint card; burn: 0..1 burned away from the top
  E.saintCard = (x, y, sc, rot, t, o = {}) => { const c = C(); c.save(); c.translate(x, y); c.rotate(rot); c.scale(sc, sc); const b = o.burn || 0;
    c.save(); c.beginPath(); c.rect(-90, -130 + b * 260, 180, 260); c.clip();
    K.rect(-90, -130, 180, 260, '#efe3c0', { lift: 5, key: 'sc' }); K.rect(-74, -114, 148, 196, '#d9c9a0', { lift: 0, shadow: 0, key: 'scp' });
    K.ellipse(0, -60, 50, 12, '#e8c860', { shadow: 0, texture: false }); K.ellipse(0, -40, 26, 30, '#e0b890', { lift: 1 }); K.ellipse(0, -52, 27, 14, '#5a3a22', { lift: 0, shadow: 0 });
    K.poly([[-36, -12], [36, -12], [52, 78], [-52, 78]], '#6a4a30', { lift: 1, key: 'scr' }); K.rect(-6, 0, 12, 60, '#efe3c0', { lift: 0, shadow: 0, key: 'scl' });
    S.text('S. ANTONIO', 0, 104, { font: S.font(18, 'type'), col: '#5a4a30' });
    if (o.blood) { c.save(); c.globalAlpha = Math.min(1, o.blood * 1.5); K.blob([[-14, 20], [10, 12], [22, 34], [4, 50], [-18, 40]], '#8a1010', { shadow: 0 }); c.restore(); }
    c.restore();
    if (b > 0 && b < 1) { const ey = -130 + b * 260; c.fillStyle = '#2a1a10'; c.fillRect(-90, ey - 4, 180, 8); for (let i = 0; i < 5; i++) E.flame(-70 + i * 35, ey, 70 + 30 * Math.sin(t * 5 + i), t, 1, i * 2); }
    c.restore(); };
  // the back room in Brooklyn: long table, candles, the three objects; o.men: draw seated men behind
  E.ritual = (cam, t, o = {}) => { S.fill('#120c0a');
    S.layer(cam, .7, () => { S.wallpaper(['#3a2622', '#33211d'], 90, -900, 4200); K.rect(-900, 640, 4200, 500, '#24170f', { lift: 4, key: 'rwain' });
      K.rect(860, 120, 200, 260, '#7a5a2a', { lift: 6, key: 'rmad' }); K.rect(880, 140, 160, 220, '#c9a25a', { lift: 1, key: 'rmad2' }); K.ellipse(960, 200, 26, 30, '#d2a882', { lift: 1 }); K.poly([[920, 230], [1000, 230], [1020, 350], [900, 350]], '#2f4a7a', { lift: 1, key: 'rmad3' }); K.ellipse(960, 166, 40, 12, '#e8c860', { lift: 0, texture: false });
      E.flame(960, 410, 30, t, .8, 3); K.rect(950, 410, 20, 40, '#d9c9a0', { lift: 2, key: 'vot' }); });
    S.layer(cam, 1, () => {
      if (o.men) o.men();
      K.rect(-300, 700, 2520, 70, '#efe8d6', { lift: 10, key: 'rtab' }); K.poly([[-300, 770], [2220, 770], [2260, 1160], [-340, 1160]], '#e4dcc6', { lift: 6, key: 'rtab2' });
      const c = C(); c.strokeStyle = 'rgba(120,100,80,.25)'; c.lineWidth = 3; for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(-200 + i * 210, 772); c.lineTo(-210 + i * 214, 1160); c.stroke(); }
      for (const cx of [200, 1720]) { K.rect(cx - 14, 560, 28, 140, '#efe8d6', { lift: 4, key: 'cnd' + cx }); K.rect(cx - 40, 690, 80, 16, '#c9a25a', { lift: 3, key: 'cndb' + cx }); E.flame(cx, 560, 60, t, 1, cx); }
      if (o.objects !== false) { // gun, knife, saint card
        c.save(); c.translate(620, 735); c.rotate(-.06); K.poly([[-120, -20], [70, -20], [70, 6], [-40, 6], [-60, 50], [-100, 50], [-90, 6], [-120, 6]], '#1e1e22', { lift: 5, key: 'rgun' }); K.ellipse(-20, 2, 22, 14, '#1e1e22', { lift: 3 }); K.rect(-118, -26, 10, 8, '#1e1e22', { lift: 1, key: 'rgs' }); c.restore();
        c.save(); c.translate(1300, 735); c.rotate(.05); K.poly([[-20, -10], [170, -2], [190, 4], [-20, 14]], '#b8bcc4', { lift: 4, key: 'rkn' }); K.line([[0, 2], [170, 2]], '#e4e8ee', 3); K.rect(-120, -12, 100, 28, '#4a2e1c', { lift: 4, key: 'rkh' }); c.restore();
        if (o.card !== false) E.saintCard(960, 735, .42, -.02, t, { blood: o.blood || 0 }); }
      if (o.front) o.front(); });
    S.glow(960, 640, 1100, 'rgba(255,170,90,A)', .7); S.grade({ vig: 'rgba(0,0,0,.7)' }); };
  // the made-man pyramid
  E.pyramid = (cam, t, u, o = {}) => { S.fill('#2a221c'); S.layer(cam, 1, () => { K.rect(160, 60, 1600, 960, '#e9dcc0', { lift: 10, key: 'pyb' });
    const rows = [['THE BOSS', 1], ['UNDERBOSS · CONSIGLIERE', 2], ['CAPOREGIMES', 4], ['SOLDIERS', 8]];
    rows.forEach(([name, n], j) => { const k = seg(u, j * .35, j * .35 + .5); if (k <= 0) return; const y = 180 + j * 200, w = 260 + j * 300; const c = C(); c.save(); c.globalAlpha = k; c.translate(0, (1 - k) * -40);
      K.rect(960 - w / 2, y, w, 130, j === 3 ? '#cfc2a2' : '#ddd0b0', { lift: 6, key: 'pyr' + j }); S.text(name, 960, y + 30, { font: S.font(28, 'type'), col: '#3a2a1a' });
      for (let i = 0; i < n; i++) { const px = 960 - w / 2 + (i + .5) * w / n; if (j === 3 && i === 5 && o.you) continue; c.save(); c.translate(px, y + 92); K.ellipse(0, -8, 16, 18, '#4a3a2a', { lift: 1 }); K.poly([[-24, 30], [24, 30], [18, 6], [-18, 6]], '#4a3a2a', { lift: 1, key: 'pyp' }); c.restore(); }
      c.restore(); });
    if (o.you) { const k = o.you; const tx = 960 - 1160 / 2 + 5.5 * 1160 / 8, ty = 780 + 92; const x = lerp(1600, tx, ease(k)), y = lerp(1000, ty, ease(k)); const c = C(); c.save(); c.translate(x, y); c.scale(lerp(1.8, 1, k), lerp(1.8, 1, k)); K.ellipse(0, -8, 16, 18, '#a8241c', { lift: 4 }); K.poly([[-24, 30], [24, 30], [18, 6], [-18, 6]], '#a8241c', { lift: 4, key: 'pyy' }); c.restore(); if (k >= 1) S.text('YOU', tx, ty + 64, { font: S.font(26), col: '#a8241c' }); }
    if (o.shield) { const k = o.shield; const c = C(); c.save(); c.globalAlpha = k; const tx = 960 - 1160 / 2 + 5.5 * 1160 / 8, ty = 860; c.strokeStyle = '#a8241c'; c.lineWidth = 6; c.setLineDash([16, 10]); c.beginPath(); c.ellipse(tx, ty, 70 + 10 * Math.sin(t * 3), 70 + 10 * Math.sin(t * 3), 0, 0, 7); c.stroke(); c.restore(); } }); };
  // a candlestick telephone, ringing
  E.phone = (x, y, sc, t, ring) => { const c = C(); c.save(); c.translate(x, y); c.scale(sc, sc); const sh = ring ? Math.sin(t * 60) * 4 * ring : 0; c.translate(sh, 0);
    K.ellipse(0, 0, 90, 26, '#1a1a1a', { lift: 5 }); K.rect(-14, -300, 28, 300, '#1a1a1a', { lift: 4, key: 'phs' }); K.ellipse(0, -310, 50, 30, '#1a1a1a', { lift: 4 }); K.ellipse(0, -318, 34, 16, '#3a3a3a', { lift: 1 });
    K.rect(60, -240, 40, 110, '#1a1a1a', { lift: 4, key: 'phr' }); K.ellipse(80, -240, 32, 22, '#1a1a1a', { lift: 4 }); K.curveLine([80, -130], [200, 40], [60, 20], '#1a1a1a', 6);
    if (ring) for (let i = 0; i < 3; i++) { const r = 90 + i * 50 + (t * 120) % 50; c.save(); c.globalAlpha = ring * .6 * (1 - i / 3); c.strokeStyle = '#a8241c'; c.lineWidth = 6; c.beginPath(); c.arc(0, -300, r, -2.4, -.7); c.stroke(); c.restore(); }
    c.restore(); };
  // the feast until dawn: same back room, food on the table, a window going from night to dawn
  E.feast = (cam, t, o = {}) => { S.fill('#120c0a'); const dawn = o.dawn || 0;
    S.layer(cam, .7, () => { S.wallpaper(['#4a2e26', '#42281f'], 90, -900, 4200); K.rect(-900, 640, 4200, 500, '#2a1a12', { lift: 4, key: 'fwain' });
      K.rect(1300, 120, 420, 440, '#4a3a2a', { lift: 6, key: 'fwin' }); const c = C(); const g = c.createLinearGradient(0, 140, 0, 540); g.addColorStop(0, `rgb(${lerp(20, 120, dawn)},${lerp(28, 110, dawn)},${lerp(56, 150, dawn)})`); g.addColorStop(1, `rgb(${lerp(40, 240, dawn)},${lerp(48, 170, dawn)},${lerp(80, 120, dawn)})`); c.fillStyle = g; c.fillRect(1320, 140, 380, 400);
      c.fillStyle = '#1a1414'; for (let i = 0; i < 6; i++) c.fillRect(1330 + i * 62, 420 - (i * 37) % 90, 50, 130 + (i * 37) % 90); K.rect(1500, 140, 14, 400, '#4a3a2a', { lift: 2, key: 'fwm' }); K.rect(1320, 330, 380, 14, '#4a3a2a', { lift: 2, key: 'fwm2' }); });
    S.layer(cam, 1, () => { if (o.people) o.people();
      K.rect(-300, 760, 2520, 60, '#efe8d6', { lift: 10, key: 'ftab' }); K.poly([[-300, 820], [2220, 820], [2260, 1160], [-340, 1160]], '#e4dcc6', { lift: 6, key: 'ftab2' });
      const r = K.rng(9); for (let i = 0; i < 9; i++) { const x = -200 + i * 270 + r() * 60; if (i % 3 === 0) { K.rect(x, 650, 36, 110, '#3a1a20', { lift: 4, key: 'fb' + i }); K.rect(x + 8, 610, 20, 44, '#3a1a20', { lift: 3, key: 'fbn' + i }); }
        else if (i % 3 === 1) { K.ellipse(x, 780, 90, 22, '#f4eee0', { lift: 4 }); K.ellipse(x, 770, 60, 18, i % 2 ? '#c8642a' : '#e8c86a', { lift: 3 }); }
        else { K.ellipse(x, 760, 70, 30, '#d9a85a', { lift: 4 }); K.curveLine([x - 50, 754], [x, 740], [x + 50, 754], '#a8783a', 4); } }
      for (const gx of [420, 1180, 1660]) { K.poly([[gx - 18, 700], [gx + 18, 700], [gx + 8, 740], [gx - 8, 740]], 'rgba(220,230,240,.5)', { lift: 2, key: 'fgl' }); K.poly([[gx - 14, 712], [gx + 14, 712], [gx + 7, 738], [gx - 7, 738]], '#7a1a24', { lift: 0, shadow: 0, key: 'fwine' }); K.rect(gx - 3, 740, 6, 30, 'rgba(220,230,240,.6)', { lift: 1, key: 'fst' }); }
      if (o.front) o.front(); });
    S.glow(960, 600, 1100, 'rgba(255,170,90,A)', .6 * (1 - dawn * .5)); S.grade({ vig: 'rgba(0,0,0,.55)' }); };
})();

// ================= chapter VI sets =================
(function () {
  const W = 1920, H = 1080, { seg, ease, lerp } = K, C = () => K.ctx();
  // paper chess king / pawn
  E.piece = (x, y, sc, col, o = {}) => { const c = C(); c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(sc, sc); const k = o.kind || 'king';
    K.ellipse(0, 0, 70, 20, K.shade(col, -.25), { lift: 6 }); K.poly([[-60, 0], [60, 0], [44, -40], [-44, -40]], col, { lift: 6, key: 'pcb' + col });
    if (k === 'king') { K.poly([[-34, -40], [34, -40], [22, -190], [-22, -190]], col, { lift: 6, key: 'pck' + col }); K.ellipse(0, -200, 46, 22, col, { lift: 5 }); K.rect(-8, -270, 16, 64, col, { lift: 4, key: 'pcc1' + col }); K.rect(-26, -252, 52, 16, col, { lift: 4, key: 'pcc2' + col }); }
    else { K.poly([[-26, -40], [26, -40], [16, -100], [-16, -100]], col, { lift: 6, key: 'pcp' + col }); K.ellipse(0, -120, 32, 32, col, { lift: 5 }); }
    if (o.face) { c.save(); c.translate(0, k === 'king' ? -130 : -120); c.scale(o.fs || .55, o.fs || .55); K.head(o.face, K.EXPR[o.expr || 'cold'], { time: o.t || 0, turn: o.turn || 0 }); c.restore(); }
    if (o.label) { S.text(o.label, 0, 56, { font: S.font(28, 'type'), col: '#3a2a1a' }); }
    c.restore(); };
  // New York map as a chessboard
  E.chess = (cam, t, o = {}) => { S.fill('#1e1814'); S.layer(cam, 1, () => { K.rect(160, 80, 1600, 920, '#d8c9a4', { lift: 12, key: 'chb' }); const c = C();
    for (let i = 0; i < 16; i++) for (let j = 0; j < 9; j++) if ((i + j) % 2) { c.fillStyle = 'rgba(60,40,20,.16)'; c.fillRect(160 + i * 100, 80 + j * 102, 100, 102); }
    c.save(); c.globalAlpha = .55; K.poly([[820, 120], [960, 110], [1010, 300], [1000, 560], [940, 900], [880, 960], [840, 700], [800, 400]], '#c2ae84', { lift: 3, key: 'chm' }); K.poly([[1060, 500], [1700, 420], [1720, 980], [1100, 980], [1020, 760]], '#c2ae84', { lift: 3, key: 'chbk' }); c.restore();
    S.text('MANHATTAN', 905, 520, { font: S.font(26, 'type'), col: '#6a5a3a', rot: -1.45 }); S.text('BROOKLYN', 1400, 760, { font: S.font(28, 'type'), col: '#6a5a3a' }); S.text('THE BRONX', 1250, 170, { font: S.font(24, 'type'), col: '#6a5a3a' });
    if (o.pieces) o.pieces(); }); S.grade(); };
  // three death panels with shutters coming down
  E.triptych = (cam, t, u, o = {}) => { S.fill('#16100e'); const at = o.at || [0, 1, 2]; S.layer(cam, 1, () => {
    const names = ['BARBERSHOP', 'GARAGE', 'KITCHEN'];
    names.forEach((nm, i) => { const x = 100 + i * 590, k = seg(u, at[i] - .9, at[i] - .3); if (k <= 0) return; const c = C(); c.save(); c.globalAlpha = Math.min(1, k * 2); c.translate(x, 140);
      K.rect(0, 0, 540, 700, '#2a2220', { lift: 10, key: 'tp' + i }); c.save(); c.beginPath(); c.rect(10, 10, 520, 680); c.clip();
      if (i === 0) { K.rect(10, 10, 520, 680, '#cfd8d0', { lift: 0, shadow: 0, key: 'tbw' }); for (let k2 = 0; k2 < 8; k2++) K.rect(10, 420 + k2 * 40, 520, 20, k2 % 2 ? '#e8e8e0' : '#2a2a2a', { lift: 0, shadow: 0, key: 'tbf' + k2 }); K.rect(120, 60, 300, 200, '#9ab0b8', { lift: 3, key: 'tbm' }); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(140, 70, 30, 180);
        K.rect(200, 380, 140, 160, '#8a1a1a', { lift: 5, key: 'tbc' }); K.rect(190, 330, 160, 60, '#8a1a1a', { lift: 5, key: 'tbc2' }); K.rect(260, 540, 20, 120, '#b8b8b0', { lift: 3, key: 'tbp' }); K.blob([[190, 300], [350, 300], [370, 460], [170, 460]], '#f4f0e8', { lift: 4 });
        for (let k2 = 0; k2 < 5; k2++) { K.rect(440, 40 + k2 * 30, 60, 22, ['#b8322a', '#f4f0e8', '#2f4a7a'][k2 % 3], { lift: 1, key: 'tbpole' + k2 }); } }
      if (i === 1) { K.rect(10, 10, 520, 680, '#5a5248', { lift: 0, shadow: 0, key: 'tgw' }); S.brick(10, 10, 520, 680, .4); K.rect(10, 520, 520, 170, '#3a3632', { lift: 0, shadow: 0, key: 'tgf' }); c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(300, 600, 140, 26, 0, 0, 7); c.fill();
        K.poly([[60, 520], [100, 420], [200, 380], [380, 380], [460, 440], [500, 520]], '#1e2a24', { lift: 5, key: 'tgc' }); K.ellipse(140, 530, 46, 46, '#111', { lift: 4 }); K.ellipse(420, 530, 46, 46, '#111', { lift: 4 }); K.rect(220, 400, 120, 50, '#6a7a7a', { lift: 1, key: 'tgcw' }); K.line([[80, 150], [80, 300]], '#8a8a80', 4); K.ellipse(80, 140, 40, 14, '#f2c97a', { lift: 2 }); }
      if (i === 2) { K.rect(10, 10, 520, 680, '#c9b88a', { lift: 0, shadow: 0, key: 'tkw' }); for (let k2 = 0; k2 < 13; k2++) K.rect(10 + k2 * 40, 10, 20, 680, '#bba97a', { lift: 0, shadow: 0, key: 'tks' + k2 }); K.rect(10, 560, 520, 130, '#6a4a30', { lift: 0, shadow: 0, key: 'tkf' });
        K.rect(80, 420, 380, 30, '#efe8d6', { lift: 5, key: 'tkt' }); K.rect(100, 450, 20, 140, '#5a3a22', { lift: 3, key: 'tkl1' }); K.rect(420, 450, 20, 140, '#5a3a22', { lift: 3, key: 'tkl2' }); K.ellipse(200, 412, 50, 12, '#f4eee0', { lift: 3 }); K.ellipse(330, 412, 50, 12, '#f4eee0', { lift: 3 }); K.rect(260, 360, 20, 50, '#3a1a20', { lift: 3, key: 'tkb' });
        K.rect(340, 80, 140, 180, '#2f3e5c', { lift: 3, key: 'tkwin' }); K.ellipse(200, 120, 30, 30, '#f2c97a', { lift: 2 }); K.line([[200, 10], [200, 90]], '#3a3028', 3); }
      // shutter
      const sh = seg(u, at[i] + .9, at[i] + 1.4); if (sh > 0) { const hh = 690 * ease(sh); K.rect(10, 10, 520, hh, '#141010', { lift: 4, key: 'tsh' + i }); c.strokeStyle = 'rgba(255,255,255,.07)'; c.lineWidth = 3; for (let y = 30; y < hh; y += 30) { c.beginPath(); c.moveTo(14, y); c.lineTo(526, y); c.stroke(); } }
      c.restore(); S.text(nm, 270, 760, { font: S.font(36, 'type'), col: '#efe3c8' }); c.restore(); }); }); };
  // washroom: tiles, sink, faucet, hands under running water
  E.washroom = (cam, t, o = {}) => { S.fill('#1a1a1a'); S.layer(cam, 1, () => { K.rect(-200, -200, 2400, 1500, '#d8dcd4', { lift: 0, shadow: 0, key: 'wrw' }); const c = C(); c.strokeStyle = 'rgba(90,100,100,.35)'; c.lineWidth = 3;
      for (let x = -200; x < 2200; x += 90) { c.beginPath(); c.moveTo(x, -200); c.lineTo(x, 1300); c.stroke(); } for (let y = -200; y < 1300; y += 90) { c.beginPath(); c.moveTo(-200, y); c.lineTo(2200, y); c.stroke(); }
      K.rect(620, -160, 680, 420, '#8a9aa0', { lift: 8, key: 'wrm' }); K.rect(640, -140, 640, 380, '#aebcc2', { lift: 1, key: 'wrm2' }); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(680, -130, 40, 360); c.fillRect(740, -130, 14, 360);
      if (o.mirror) o.mirror();
      K.blob([[480, 600], [1440, 600], [1380, 760], [540, 760]], '#f4f2ec', { lift: 10 }); K.ellipse(960, 640, 380, 50, '#cfd4d0', { lift: 1 });
      K.rect(930, 400, 60, 140, '#b8bcc0', { lift: 6, key: 'wrf' }); K.rect(930, 400, 160, 40, '#b8bcc0', { lift: 6, key: 'wrf2' }); K.ellipse(880, 430, 40, 20, '#d0d4d8', { lift: 4 }); K.ellipse(1080, 430, 40, 20, '#d0d4d8', { lift: 4 });
      c.save(); c.globalAlpha = .55; c.fillStyle = '#d8eef8'; c.fillRect(1060, 440, 22 + Math.sin(t * 30) * 2, 220); c.restore();
      if (o.hands !== false) { const rub = Math.sin(t * (o.slow ? 2.2 : 5)); K.bigHand(1000 + rub * 30, 640, 1.15, -1.9 + rub * .1, { skin: o.skin || '#dcb08c', pose: 'flat', sleeve: '#2f3440', cuff: '#efe8da' }); K.bigHand(1140 - rub * 30, 640, 1.15, 1.9 - rub * .1, { skin: o.skin || '#dcb08c', pose: 'flat', sleeve: '#2f3440', cuff: '#efe8da', flip: true });
        c.save(); c.globalAlpha = .35; c.fillStyle = '#e8f6ff'; for (let i = 0; i < 14; i++) { const ph = (t * 1.3 + i / 14) % 1; c.beginPath(); c.arc(1000 + Math.sin(i * 7) * 120, 600 + ph * 160, 6 + (i % 3) * 3, 0, 7); c.fill(); } c.restore(); }
      if (o.front) o.front(); }); };
  // Coney Island restaurant: window with the Wonder Wheel, checked tablecloth, cards
  E.coney = (cam, t, o = {}) => { S.fill('#2a1e18'); S.layer(cam, .7, () => { S.wallpaper(['#5a4a3a', '#544434'], 80, -900, 4200);
      K.rect(1150, 100, 600, 460, '#4a3424', { lift: 6, key: 'cyw' }); const c = C(); const g = c.createLinearGradient(0, 120, 0, 540); g.addColorStop(0, '#9ab6cc'); g.addColorStop(1, '#e8dcc0'); c.fillStyle = g; c.fillRect(1170, 120, 560, 420);
      c.save(); c.beginPath(); c.rect(1170, 120, 560, 420); c.clip(); c.fillStyle = '#5a7a9a'; c.fillRect(1170, 440, 560, 100); c.strokeStyle = '#6a5a5a'; c.lineWidth = 5; const wx = 1480, wy = 330, R = 150; c.beginPath(); c.arc(wx, wy, R, 0, 7); c.stroke(); c.lineWidth = 2;
      for (let i = 0; i < 16; i++) { const a = i / 16 * 6.28 + t * .15; c.beginPath(); c.moveTo(wx, wy); c.lineTo(wx + Math.cos(a) * R, wy + Math.sin(a) * R); c.stroke(); K.rect(wx + Math.cos(a) * R - 10, wy + Math.sin(a) * R, 20, 18, ['#b8322a', '#2f6a8a', '#e8c860'][i % 3], { lift: 1, key: 'cyg' + (i % 3) }); }
      c.lineWidth = 6; c.beginPath(); c.moveTo(wx - 80, 540); c.lineTo(wx, wy); c.lineTo(wx + 80, 540); c.stroke(); c.restore();
      K.rect(1150, 320, 600, 16, '#4a3424', { lift: 2, key: 'cywm' }); K.rect(1442, 100, 16, 460, '#4a3424', { lift: 2, key: 'cywm2' });
      K.rect(300, 160, 120, 300, '#3a2a20', { lift: 4, key: 'cydoor' }); K.rect(310, 170, 100, 280, '#4a3428', { lift: 1, key: 'cydoor2' }); S.text('WC', 360, 220, { font: S.font(28, 'type'), col: '#efe3c8' }); });
    S.layer(cam, 1, () => { if (o.behind) o.behind();
      K.blob([[480, 760], [1560, 760], [1640, 1200], [400, 1200]], '#efe7d6', { lift: 10 }); const c = C(); c.save(); c.beginPath(); c.moveTo(480, 760); c.lineTo(1560, 760); c.lineTo(1640, 1200); c.lineTo(400, 1200); c.clip(); c.fillStyle = 'rgba(168,36,28,.55)';
      for (let i = 0; i < 24; i++) for (let j = 0; j < 10; j++) if ((i + j) % 2) c.fillRect(380 + i * 55, 760 + j * 48, 55, 48); c.restore();
      const r = K.rng(4); for (let i = 0; i < 8; i++) { c.save(); c.translate(700 + i * 90 + r() * 40, 800 + r() * 40); c.rotate(r() - .5); K.rect(-24, -34, 48, 68, '#f8f4ea', { lift: 3, key: 'cyc' }); c.fillStyle = i % 2 ? '#a8241c' : '#1a1a1a'; c.font = S.font(20); c.fillText(['A', 'K', '7', 'Q', '3', 'J', '9', '5'][i], -14, -8); c.restore(); }
      if (o.table) o.table(); });
    if (o.front) S.layer(cam, 1.2, o.front);
    C().save(); C().globalCompositeOperation = 'soft-light'; const g = C().createRadialGradient(960, 500, 50, 960, 500, 900); g.addColorStop(0, 'rgba(255,220,160,.7)'); g.addColorStop(1, 'rgba(30,10,0,.6)'); C().fillStyle = g; C().fillRect(0, 0, W, H); C().restore(); };
})();

// ================= chapter VII sets =================
(function () {
  const W = 1920, H = 1080, { seg, ease, lerp } = K, C = () => K.ctx();
  const sil = (x, y, s, col, hat) => { K.ellipse(x, y, 22 * s, 26 * s, col, { shadow: 0, texture: false }); K.poly([[x - 40 * s, y + 90 * s], [x + 40 * s, y + 90 * s], [x + 30 * s, y + 24 * s], [x - 30 * s, y + 24 * s]], col, { shadow: 0, texture: false, smooth: true });
    if (hat) { K.ellipse(x, y - 14 * s, 34 * s, 7 * s, col, { shadow: 0, texture: false }); K.rect(x - 20 * s, y - 34 * s, 40 * s, 20 * s, col, { shadow: 0, texture: false }); } };
  // the hall in the Bronx: 500 men, a podium, a banner
  E.hall = (cam, t, o = {}) => { S.fill('#1a1412');
    S.layer(cam, .6, () => { K.rect(-800, -400, 3600, 1300, '#4a3a2e', { lift: 0, shadow: 0, key: 'hlw' }); for (let i = 0; i < 9; i++) K.rect(-700 + i * 420, -400, 60, 1300, '#3e3026', { lift: 2, key: 'hlc' + i });
      K.rect(560, 60, 800, 140, '#7a1a1a', { lift: 6, key: 'hlb' }); S.text(o.banner || 'BOSS OF ALL BOSSES', 960, 132, { font: S.font(56), col: '#efe3c8' });
      if (o.speaker) o.speaker();
      K.rect(800, 380, 320, 260, '#3a2a1e', { lift: 8, key: 'hlp' }); K.rect(780, 360, 360, 30, '#5a4030', { lift: 6, key: 'hlpt' }); });
    for (let row = 0; row < 6; row++) S.layer(cam, .75 + row * .07, () => { const r = K.rng(row + 3), n = 26 + row * 2, s = .8 + row * .22, y = 640 + row * 80, col = `rgb(${18 + row * 4},${14 + row * 3},${12 + row * 3})`;
      for (let i = 0; i < n; i++) sil(-600 + i * (3200 / n) + r() * 40 + Math.sin(t * 1.5 + i + row) * 3, y + r() * 16, s, col, r() < .7); });
    S.glow(960, 300, 900, 'rgba(255,200,140,A)', .6); S.grade({ vig: 'rgba(0,0,0,.6)' }); };
  // Park Avenue office door
  E.office = (cam, t, o = {}) => { S.fill('#1e1a16'); S.layer(cam, 1, () => { K.rect(-600, -300, 3200, 1500, '#c9bfa8', { lift: 0, shadow: 0, key: 'ofw' }); K.rect(-600, 860, 3200, 400, '#5a4030', { lift: 3, key: 'off' }); S.overlay && S.floor && 0;
      K.rect(-600, 820, 3200, 40, '#3a2a20', { lift: 4, key: 'ofb' }); K.rect(720, 80, 480, 780, '#4a3424', { lift: 10, key: 'ofd' }); K.rect(760, 120, 400, 330, o.lit === false ? '#3a3630' : '#e8dcb0', { lift: 2, key: 'ofg' + (o.lit === false) });
      S.text('S. MARANZANO', 960, 230, { font: S.font(40, 'serif', 900), col: '#6a5022' }); S.text('REAL ESTATE', 960, 290, { font: S.font(26, 'type'), col: '#6a5022' }); S.text('230 PARK AVE', 960, 400, { font: S.font(22, 'type'), col: '#6a5022' });
      K.rect(760, 480, 400, 340, '#55402c', { lift: 2, key: 'ofp' }); K.ellipse(1140, 520, 18, 18, '#c9a25a', { lift: 3 }); for (const lx of [500, 1420]) { K.rect(lx - 6, 200, 12, 140, '#8a7a5a', { lift: 2, key: 'ofl' + lx }); K.ellipse(lx, 190, 40, 30, '#f2e0b0', { lift: 3 }); S.glow(lx, 200, 300, 'rgba(255,220,150,A)', .5, 'screen'); }
      if (o.front) o.front(); }); };
  // boardroom: long table seen from the end, placards, raised hands
  E.boardroom = (cam, t, u, o = {}) => { S.fill('#1a1614'); S.layer(cam, .7, () => { S.wallpaper(['#3a3430', '#35302c'], 110, -900, 4200); K.rect(-900, 640, 4200, 500, '#2a201a', { lift: 3, key: 'brw' }); });
    S.layer(cam, 1, () => { const seats = o.seats || []; const tl = 'NY · NY · NY · NY · NY · CHICAGO · BUFFALO'.split(' · ');
      if (o.head) K.character(o.head, 960, 700, { time: t, expr: 'smug', turn: 0, scale: .6, look: [0, .2] });
      if (o.headFn) o.headFn();
      seats.forEach((ch, i) => { const sd = i % 2 ? 1 : -1, row = Math.floor(i / 2), x = 960 + sd * (260 + row * 120), y = 700 + row * 110, s = .8 + row * .15; const vote = o.vote ? seg(u, o.vote + i * .12, o.vote + i * .12 + .35) : 0;
        K.character(ch, x, y + 300 * s, { time: t, expr: 'cold', turn: -sd * .55, scale: s, look: [-sd, 0], pose: { sh: [.5, .5], el: [-1.2, -1.2] } }); });
      K.poly([[700, 600], [1220, 600], [1520, 1100], [400, 1100]], '#4a2e1c', { lift: 10, key: 'brt' }); K.poly([[720, 604], [1200, 604], [1490, 1090], [430, 1090]], '#5a3a24', { lift: 0, shadow: 0, key: 'brt2' });
      tl.forEach((nm, i) => { const sd = i % 2 ? 1 : -1, row = Math.floor(i / 2), f = (row + .5) / 4, x = lerp(960 + sd * 220, 960 + sd * 470, f), y = lerp(620, 1060, f), s = lerp(.7, 1.2, f); const k = o.cards ? seg(u, o.cards + i * .15, o.cards + i * .15 + .4) : 1; if (k <= 0) return;
        const vt = o.vote ? seg(u, o.vote + i * .15, o.vote + i * .15 + .35) : 0; const c = C(); c.save(); c.translate(x, y - 46 * ease(vt)); c.scale(s, s); c.globalAlpha = k; K.poly([[-60, 0], [60, 0], [50, -40], [-50, -40]], '#efe3c8', { lift: 4 + 10 * vt, key: 'plc' }); S.text(nm, 0, -18, { font: S.font(nm.length > 3 ? 18 : 24, 'type'), col: '#2a2018' });
        if (vt > 0) { c.globalAlpha = Math.min(1, vt * 2); K.rect(-34, -86, 68, 38, '#2e6a2a', { lift: 4, key: 'aye' }); S.text('YES', 0, -66, { font: S.font(22, 'type'), col: '#efeadc' }); } c.restore(); });
 });
    S.glow(960, 400, 900, 'rgba(255,220,170,A)', .5); S.grade({ vig: 'rgba(0,0,0,.5)' }); };
  // rules on a blackboard
  E.rules = (cam, t, u, o = {}) => { S.fill('#2a221c'); S.layer(cam, 1, () => { K.rect(220, 120, 1480, 840, '#5a3a22', { lift: 10, key: 'bbf' }); K.rect(250, 150, 1420, 780, '#2a3a30', { lift: 1, key: 'bbs' }); S.text('THE RULES', 960, 230, { font: S.font(60, 'serif', 900), col: '#efeadc' });
    (o.lines || []).forEach(([txt, at], i) => { const k = seg(u, at, at + .8); if (k <= 0) return; const c = C(); c.save(); c.font = S.font(52, 'type'); c.fillStyle = '#efeadc'; c.globalAlpha = .92; c.textAlign = 'left'; c.fillText(txt.slice(0, Math.ceil(k * txt.length)), 360, 380 + i * 130); c.restore(); }); }); };
  // Brooklyn house with a fig tree
  E.house = (cam, t, o = {}) => { S.sky('#a8c0d0', '#efe6d0'); S.layer(cam, .3, () => { const c = C(); c.fillStyle = '#b8c8b0'; c.fillRect(-800, 600, 3600, 600); });
    S.layer(cam, 1, () => { K.rect(-800, 860, 3600, 400, '#7a9a5a', { lift: 3, key: 'hsg' }); S.overlay && 0;
      K.rect(700, 360, 720, 520, '#c9a888', { lift: 10, key: 'hsw' }); S.brick(700, 360, 720, 520, .3); K.poly([[660, 380], [1060, 140], [1460, 380]], '#6a3a2a', { lift: 8, key: 'hsr' });
      for (const [wx, wy] of [[780, 450], [1220, 450], [780, 650]]) { K.rect(wx, wy, 120, 140, '#3a4a5a', { lift: 3, key: 'hsn' + wx + wy }); K.rect(wx - 8, wy + 136, 136, 12, '#efe8d6', { lift: 2, key: 'hss' + wx + wy }); K.line([[wx + 60, wy], [wx + 60, wy + 140]], '#efe8d6', 4); K.line([[wx, wy + 70], [wx + 120, wy + 70]], '#efe8d6', 4); }
      K.rect(1200, 640, 140, 240, '#5a3020', { lift: 4, key: 'hsd' }); K.ellipse(1320, 760, 8, 8, '#c9a25a', { lift: 2 });
      if (o.window) o.window(1220, 450);
      // fence and fig tree
      for (let i = 0; i < 26; i++) K.rect(-200 + i * 90, 820, 22, 120, '#efe8d6', { lift: 3, key: 'hsf' + i }); K.rect(-200, 850, 2400, 14, '#efe8d6', { lift: 2, key: 'hsfr' });
      K.rect(330, 560, 40, 330, '#5a4030', { lift: 5, key: 'fig' }); K.line([[350, 640], [250, 560]], '#5a4030', 18); K.line([[350, 620], [450, 540]], '#5a4030', 16);
      const r = K.rng(12); for (let i = 0; i < 26; i++) { const a = r() * 6.28, d = r() * 170; const lx = 350 + Math.cos(a) * d * 1.3, ly = 470 + Math.sin(a) * d * .7; C().save(); C().translate(lx, ly); C().rotate(a + Math.sin(t + i) * .05); K.poly([[0, -34], [20, -18], [34, -24], [26, 0], [34, 22], [10, 16], [0, 34], [-10, 16], [-34, 22], [-26, 0], [-34, -24], [-20, -18]], i % 3 ? '#4a7a3a' : '#3e6a30', { lift: 3, key: 'figl' }); C().restore(); }
      for (let i = 0; i < 6; i++) K.ellipse(300 + i * 25, 520 + (i % 2) * 40, 12, 14, '#5a2a4a', { lift: 2 });
      K.ellipse(560, 930, 140, 30, '#6a8a4a', { lift: 2 }); K.rect(530, 880, 60, 40, '#9a6a4a', { lift: 3, key: 'pot' });
      if (o.front) o.front(); }); };
  // church interior, aisle in perspective
  E.church = (cam, t, o = {}) => { S.fill('#1a1614'); S.layer(cam, .6, () => { K.rect(-600, -400, 3100, 1500, '#cdbfa4', { lift: 0, shadow: 0, key: 'chw' }); S.stone(-600, -400, 3100, 1500, .5);
      K.poly([[860, 100], [1060, 100], [1060, 420], [960, 340], [860, 420]], '#7a5a3a', { lift: 4, key: 'chal' }); K.poly([[880, 120], [1040, 120], [1040, 300], [880, 300]], '#c94b3a', { lift: 1, key: 'chgl' }); K.rect(950, 140, 20, 140, '#efd07a', { lift: 1, key: 'chx1' }); K.rect(910, 180, 100, 20, '#efd07a', { lift: 1, key: 'chx2' });
      for (const wx of [300, 1500]) { K.poly([[wx, 380], [wx + 120, 380], [wx + 120, 120], [wx + 60, 60], [wx, 120]], '#6a8ab0', { lift: 3, key: 'chw' + wx }); const c = C(); c.save(); c.globalAlpha = .4; c.fillStyle = '#e8c86a'; c.fillRect(wx + 50, 60, 20, 320); c.fillRect(wx, 200, 120, 16); c.restore(); }
      K.rect(780, 420, 360, 80, '#efe8d6', { lift: 6, key: 'chalt' }); for (const cx of [820, 1100]) { K.rect(cx - 6, 340, 12, 80, '#efe8d6', { lift: 2, key: 'chc' + cx }); }
      if (o.altar) o.altar(); });
    S.layer(cam, 1, () => { K.poly([[-800, 500], [2700, 500], [2700, 1500], [-800, 1500]], '#5a4030', { lift: 3, key: 'chfloor' }); K.poly([[860, 520], [1060, 520], [1500, 1100], [420, 1100]], '#8a2a2a', { lift: 2, key: 'chaisle' });
      for (let row = 0; row < 5; row++) { const f = row / 5, y = lerp(560, 1000, f), w = lerp(260, 600, f), h = lerp(30, 80, f); K.rect(lerp(840, 380, f) - w, y, w, h, '#5a3a22', { lift: 5, key: 'pewL' + row }); K.rect(lerp(1080, 1540, f), y, w, h, '#5a3a22', { lift: 5, key: 'pewR' + row }); }
      if (o.front) o.front(); });
    S.glow(960, 300, 900, 'rgba(255,230,170,A)', .5); };
  // a dresser drawer with a gun, closing; k: 0 open .. 1 closed
  E.drawer = (cam, t, k, o = {}) => { S.fill('#1a1412'); S.layer(cam, 1, () => { K.rect(-400, -300, 2800, 1700, '#6a5a4e', { lift: 0, shadow: 0, key: 'drw' }); S.wallpaper && 0;
      K.rect(360, 300, 1200, 800, '#5a3a24', { lift: 10, key: 'drs' }); K.rect(340, 280, 1240, 40, '#4a2e1c', { lift: 8, key: 'drst' });
      if (o.top) o.top();
      const dy = lerp(160, 0, ease(k)); K.rect(420, 520 - dy * .2, 1080, 70 + dy, '#2a1a10', { lift: 0, shadow: 0, key: 'drh' + Math.round(dy) });
      if (dy > 20) { const c = C(); c.save(); c.beginPath(); c.rect(420, 520 - dy * .2, 1080, 70 + dy); c.clip(); c.translate(960, 560 + dy * .3); c.rotate(-.1); K.poly([[-120, -20], [70, -20], [70, 6], [-40, 6], [-60, 50], [-100, 50], [-90, 6], [-120, 6]], '#1e1e22', { lift: 5, key: 'dgun' }); K.ellipse(-20, 2, 22, 14, '#1e1e22', { lift: 3 }); c.restore(); }
      K.rect(400, 590 + dy * .8, 1120, 180, '#6a4428', { lift: 8, key: 'drf' }); K.rect(860, 660 + dy * .8, 200, 30, '#c9a25a', { lift: 4, key: 'drk' });
      K.rect(400, 800, 1120, 260, '#6a4428', { lift: 6, key: 'drf2' }); K.rect(860, 900, 200, 30, '#c9a25a', { lift: 4, key: 'drk2' });
      if (o.front) o.front(); }); S.grade({ vig: 'rgba(0,0,0,.55)' }); };
})();

// ================= chapter VIII sets =================
(function () {
  const { seg, ease, lerp } = K, C = () => K.ctx();
  // a swaddled baby; sc scale; o.cry
  E.baby = (x, y, sc, t, o = {}) => { const c = C(); c.save(); c.translate(x, y); c.scale(sc, sc); c.rotate(o.rot || 0);
    K.blob([[-110, -20], [60, -44], [110, 0], [70, 46], [-100, 40]], o.wrap || '#e8dcc8', { lift: 6 }); K.line([[-60, -40], [40, 40]], 'rgba(160,140,110,.5)', 4); K.line([[0, -52], [90, 30]], 'rgba(160,140,110,.5)', 4);
    c.save(); c.translate(-100, -26); c.scale(1.05, 1.05); c.rotate(-.25); K.head(CAST.baby, K.EXPR[o.expr || 'happy'], { time: t, blink: o.sleep ? 1 : 0, turn: .1 }); c.restore(); c.restore(); };
  // a wicker crib
  E.crib = (x, y, sc = 1) => { const c = C(); c.save(); c.translate(x, y); c.scale(sc, sc); K.poly([[-200, -80], [200, -80], [170, 80], [-170, 80]], '#b8905a', { lift: 8, key: 'crib' }); for (let i = 0; i < 9; i++) K.line([[-180 + i * 45, -70], [-160 + i * 40, 70]], '#9a7444', 4); K.rect(-150, 80, 20, 70, '#8a6a3a', { lift: 4, key: 'cribl1' }); K.rect(130, 80, 20, 70, '#8a6a3a', { lift: 4, key: 'cribl2' }); c.restore(); };
  // the three rackets: fish market, dress factory, restaurant; envelopes into a briefcase
  E.rackets = (cam, t, u, o = {}) => { S.fill('#16100e'); const at = o.at || [0, 1, 2], names = ['FULTON FISH MARKET', 'GARMENT DISTRICT', 'MULBERRY STREET'];
    S.layer(cam, 1, () => { names.forEach((nm, i) => { const x = 100 + i * 590, k = seg(u, at[i] - .9, at[i] - .3); if (k <= 0) return; const c = C(); c.save(); c.globalAlpha = Math.min(1, k * 2); c.translate(x, 120 + (1 - ease(k)) * 60);
        K.rect(-14, -14, 558, 578, '#efe6d0', { lift: 10, key: 'rkf' }); c.save(); c.beginPath(); c.rect(0, 0, 530, 550); c.clip();
        if (i === 0) { K.rect(0, 0, 530, 550, '#6a7a86', { lift: 0, shadow: 0, key: 'rk0' }); K.rect(0, 330, 530, 220, '#4a4a48', { lift: 0, shadow: 0, key: 'rk0f' }); K.rect(30, 80, 300, 200, '#8a3a2a', { lift: 6, key: 'rktr' }); K.rect(330, 150, 150, 130, '#6a2a20', { lift: 6, key: 'rktc' }); K.rect(360, 170, 90, 60, '#a8c0d0', { lift: 1, key: 'rktw' }); for (const wx of [90, 400]) { K.ellipse(wx, 290, 42, 42, '#1e1e22', { lift: 4 }); K.ellipse(wx, 290, 16, 16, '#7a7a7a', { lift: 1 }); }
            for (let j = 0; j < 3; j++) { K.rect(40 + j * 160, 380, 140, 90, '#9a7a4a', { lift: 5, key: 'rkcr' + j }); for (let f = 0; f < 3; f++) { c.save(); c.translate(70 + j * 160 + f * 40, 400 + (f % 2) * 30); c.rotate(.3 * (f - 1)); K.poly([[-30, 0], [20, -12], [30, 0], [20, 12]], f % 2 ? '#9ab0b8' : '#b8c8cc', { lift: 2, key: 'fish' }); K.poly([[30, 0], [44, -12], [44, 12]], '#8aa0a8', { lift: 1, key: 'fisht' }); c.restore(); } }
            S.text('FULTON MKT', 180, 140, { font: S.font(30), col: '#efe3c8' }); }
        if (i === 1) { K.rect(0, 0, 530, 550, '#b8ae98', { lift: 0, shadow: 0, key: 'rk1' }); for (let r = 0; r < 3; r++) for (let q = 0; q < 3; q++) { const mx = 90 + q * 170, my = 170 + r * 140; K.rect(mx - 60, my, 120, 18, '#5a4030', { lift: 3, key: 'rkt' }); K.poly([[mx - 30, my], [mx + 30, my], [mx + 30, my - 50], [mx - 10, my - 50], [mx - 30, my - 30]], '#1e1e22', { lift: 3, key: 'sewm' }); K.ellipse(mx - 50, my - 30, 22, 26, ['#c9a088', '#a87a5a', '#e0bc9c'][(r + q) % 3], { lift: 2 }); K.ellipse(mx - 50, my - 48, 22, 12, '#3a2a20', { lift: 2 }); K.rect(mx - 76, my - 8, 52, 50, ['#7a5a7a', '#5a6a8a', '#8a5a4a'][(q + r * 2) % 3], { lift: 2, key: 'rkw' }); }
            K.rect(30, 30, 230, 70, '#efe6d0', { lift: 3, key: 'rkdr' }); S.text('DRESSES', 145, 68, { font: S.font(30), col: '#3a2a1a' }); }
        if (i === 2) { K.rect(0, 0, 530, 550, '#8a4e3c', { lift: 0, shadow: 0, key: 'rk2' }); S.brick(0, 0, 530, 550, .45); K.rect(40, 150, 450, 300, '#3a2a20', { lift: 4, key: 'rkwf' }); K.rect(56, 166, 418, 268, '#f3d9a0', { lift: 1, key: 'rkwg' }); for (let q = 0; q < 8; q++) { c.fillStyle = q % 2 ? '#c94b3a' : '#efe6d0'; c.fillRect(56 + q * 52, 166, 52, 40); }
            for (const tx of [150, 380]) { K.rect(tx - 34, 330, 68, 104, '#4a3020', { lift: 2, key: 'rktl' }); K.poly([[tx - 80, 330], [tx + 80, 330], [tx + 96, 370], [tx - 96, 370]], '#efe6d0', { lift: 3, key: 'rktc' }); for (let q = 0; q < 4; q++) { c.fillStyle = 'rgba(201,75,58,.7)'; c.fillRect(tx - 80 + q * 44, 336, 20, 30); } K.rect(tx - 7, 284, 14, 46, '#2e5a2e', { lift: 2, key: 'rkb' }); K.ellipse(tx, 280, 6, 10, '#f6c64a', { lift: 1 }); S.glow(tx, 280, 120, 'rgba(255,200,100,A)', .6); } S.text('RISTORANTE', 265, 110, { font: S.font(40, 'serif', 900), col: '#efd07a' });
            if (o.crack) { c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 3; c.beginPath(); c.moveTo(380, 220); c.lineTo(330, 280); c.moveTo(380, 220); c.lineTo(440, 260); c.moveTo(380, 220); c.lineTo(400, 170); c.stroke(); } }
        c.restore(); S.label(nm, 265, 516, 1, { align: 'center', size: 26 }); c.restore(); });
      // envelopes fly to the briefcase
      const bk = seg(u, o.bag || 99, (o.bag || 99) + .6); if (bk > 0) { const c = C(); c.save(); c.globalAlpha = bk; c.translate(960, 930); K.rect(-200, -90, 400, 180, '#4a2e1c', { lift: 10, key: 'bcase' }); K.rect(-60, -130, 120, 50, 'rgba(0,0,0,0)', { lift: 0, shadow: 0, key: 'bch0' }); c.strokeStyle = '#3a2214'; c.lineWidth = 14; c.beginPath(); c.moveTo(-50, -90); c.lineTo(-50, -125); c.lineTo(50, -125); c.lineTo(50, -90); c.stroke(); K.rect(-20, -20, 40, 24, '#c9a25a', { lift: 3, key: 'bclk' }); c.restore(); }
      for (let i = 0; i < 12; i++) { const s0 = (o.bag || 99) + .4 + i * .32, k = seg(u, s0, s0 + .9); if (k <= 0 || k >= 1) continue; const src = 100 + (i % 3) * 590 + 265; E.envelope(lerp(src, 960, ease(k)), lerp(560, 900, ease(k)) - Math.sin(k * Math.PI) * 120, (1 - k) * (i % 2 ? .4 : -.4), lerp(.45, .25, k)); } }); };
  // a struck-through word with handwriting above
  E.strike = (u, t, word, hand, at, o = {}) => { S.fill('#efe6d0'); const c = C(); c.save(); c.globalAlpha = .4; for (let i = 0; i < 26; i++) { c.fillStyle = 'rgba(120,100,70,.15)'; c.fillRect(0, 40 + i * 40, 1920, 2); } c.restore();
    S.text(word, 960, 560, { font: S.font(150, 'type'), col: '#1b1410', alpha: seg(u, .1, .5) });
    const k = seg(u, at, at + .5); if (k > 0) { K.line([[460, 570], [lerp(460, 1460, k), 540]], '#a8241c', 16); }
    const h = seg(u, at + .5, at + 2.2); if (h > 0) { c.save(); c.font = 'italic 700 120px "Playfair Display", Georgia, serif'; c.fillStyle = '#a8241c'; c.textAlign = 'center'; c.translate(980, 360); c.rotate(-.06); const txt = hand.slice(0, Math.ceil(h * hand.length)); c.fillText(txt, 0, 0); c.restore(); } };
})();

// ================= chapter IX sets =================
(function () {
  const { seg, ease, lerp } = K, C = () => K.ctx(), G0 = 900;
  E.navyCap = (sc = 1) => { const c = C(); c.save(); c.scale(sc, sc); K.poly([[-70, -30], [70, -30], [52, 4], [-52, 4]], '#f4f2ec', { lift: 4, key: 'nct' }); K.rect(-52, 2, 104, 22, '#151418', { lift: 3, key: 'ncr' }); K.poly([[-46, 24], [46, 24], [34, 46], [-34, 46]], '#151418', { lift: 3, key: 'ncv' }); K.rect(-48, 18, 96, 5, '#c9a25a', { lift: 1, key: 'ncg' }); K.ellipse(0, 12, 12, 12, '#c9a25a', { lift: 2 }); c.restore(); };
  // a 1936 courtroom
  E.court = (cam, t, o = {}) => { S.fill('#1e1612');
    S.layer(cam, .7, () => { K.rect(-700, -400, 3300, 1500, '#5a3a24', { lift: 0, shadow: 0, key: 'ctw' }); for (let i = 0; i < 12; i++) K.rect(-640 + i * 300, -300, 240, 820, '#6a4630', { lift: 3, key: 'ctp' + i });
      K.rect(760, -200, 400, 340, '#e9dcc0', { lift: 4, key: 'ctseal' }); K.ellipse(960, -30, 130, 130, '#c9a25a', { lift: 3 }); K.ellipse(960, -30, 100, 100, '#e9dcc0', { lift: 1 }); S.text('IN GOD', 960, -50, { font: S.font(26, 'type'), col: '#5a4022' }); S.text('WE TRUST', 960, -12, { font: S.font(26, 'type'), col: '#5a4022' });
      K.rect(1400, -100, 10, 620, '#c9a25a', { lift: 3, key: 'flp' }); for (let s = 0; s < 7; s++) K.rect(1410, -80 + s * 34, 220, 34, s % 2 ? '#efeadc' : '#a8241c', { lift: 2, key: 'fls' + s }); K.rect(1410, -80, 100, 136, '#1f3a6a', { lift: 2, key: 'flc' });
      if (o.judge) K.character(CAST.judge, 960, 560, { time: t, expr: 'cold', turn: 0, scale: .9, look: [0, .2], pose: o.gavel != null ? { sh: [.3, .3 + 1.6 * o.gavel], el: [-.6, -1.0 - .6 * o.gavel] } : undefined });
      K.rect(620, 360, 680, 300, '#4a2e1c', { lift: 10, key: 'bench' }); K.rect(600, 340, 720, 40, '#3a2214', { lift: 8, key: 'bencht' });
      if (o.gavel != null) { const c = C(); c.save(); c.translate(1080, 330 - 60 * o.gavel); c.rotate(-.5 + o.gavel * .5); K.rect(-6, 0, 12, 70, '#5a3a20', { lift: 4, key: 'gvh' }); K.rect(-36, -24, 72, 30, '#4a2e1c', { lift: 4, key: 'gvt' }); c.restore(); } });
    S.layer(cam, 1, () => { if (o.behind) o.behind(); K.rect(-400, 860, 2800, 400, '#3a2a1e', { lift: 3, key: 'ctf' }); K.rect(-200, 760, 900, 50, '#5a3a24', { lift: 8, key: 'ctt1' }); K.rect(-180, 810, 860, 260, '#4a2e1c', { lift: 6, key: 'ctt1b' }); K.rect(1220, 760, 900, 50, '#5a3a24', { lift: 8, key: 'ctt2' }); K.rect(1240, 810, 860, 260, '#4a2e1c', { lift: 6, key: 'ctt2b' });
      for (let i = 0; i < 3; i++) K.rect(-100 + i * 140, 742, 100, 20, '#efe6d0', { lift: 2, key: 'ctpap' + i }); if (o.front) o.front(); });
    S.glow(960, 200, 900, 'rgba(255,220,160,A)', .45); S.grade({ vig: 'rgba(0,0,0,.5)' }); };
  // the Normandie: a long liner at a Hudson pier. roll 0..1 (lays on its side), fire 0..1
  E.liner = (x, y, sc, t, o = {}) => { const c = C(); c.save(); c.translate(x, y); c.scale(sc, sc); const roll = ease(o.roll || 0); c.transform(1, 0, -.6 * roll, 1 - .58 * roll, 0, roll * 40); c.rotate(.04 * roll);
    K.poly([[-760, 0], [760, 0], [820, -160], [-700, -160]], '#121418', { lift: 8, key: 'lnh' }); K.poly([[-740, 0], [760, 0], [740, 40], [-700, 40]], '#8a2a22', { lift: 2, key: 'lnr' });
    K.rect(-560, -230, 1080, 72, '#efeadc', { lift: 6, key: 'ln1' }); K.rect(-460, -290, 860, 62, '#e6e0d0', { lift: 6, key: 'ln2' }); K.rect(-300, -340, 520, 52, '#ddd6c4', { lift: 5, key: 'ln3' });
    for (let i = 0; i < 26; i++) K.ellipse(-520 + i * 40, -194, 7, 7, '#2a2e3a', { lift: 0, shadow: 0 });
    for (let f = 0; f < 3; f++) { const fx = -220 + f * 200; K.poly([[fx - 46, -330], [fx + 46, -330], [fx + 40, -520], [fx - 40, -520]], '#c9402a', { lift: 6, key: 'lnf' }); K.rect(fx - 42, -540, 84, 40, '#121418', { lift: 4, key: 'lnft' }); }
    S.text('NORMANDIE', 560, -110, { font: S.font(34, 'serif', 900), col: '#efeadc' });
    const fire = o.fire || 0; if (fire > 0) { for (let k = 0; k < 9; k++) { const fx = -460 + k * 110, fh = (70 + 50 * Math.sin(t * 8 + k * 1.7) * Math.sin(t * 5.3 + k)) * fire; K.poly([[fx - 40, -290], [fx + 40, -290], [fx + 8, -290 - fh], [fx, -310 - fh], [fx - 12, -290 - fh * .8]], k % 2 ? '#f2a03a' : '#e8642a', { lift: 0, shadow: 0, smooth: true }); }
      for (let k = 0; k < 7; k++) { const ph = (t * .25 + k / 7) % 1; c.save(); c.globalAlpha = .55 * fire * (1 - ph); c.filter = 'blur(14px)'; c.fillStyle = '#2a2a2e'; c.beginPath(); c.arc(-300 + k * 90 + ph * 200, -380 - ph * 520, 60 + ph * 140, 0, 7); c.fill(); c.restore(); } }
    c.restore(); if (fire > 0) S.glow(x, y - 300 * sc, 900 * sc, 'rgba(255,140,60,A)', .7 * fire, 'screen'); };
  // the waterfront: pier shed, a freighter, a crane, crates, longshoremen
  E.docks = (cam, t, o = {}) => { const night = o.night; S.sky(night ? '#18203a' : '#9ab0c0', night ? '#3a4058' : '#e0dccc'); S.skyline(cam, .15, night ? '#2e3650' : '#8a96a6');
    S.layer(cam, .35, () => { E.ship && E.ship(1500, 720, 1.6, t, { col: night ? '#1a1e28' : '#3a3e48' }); });
    S.layer(cam, .6, () => { const c = C(); c.fillStyle = night ? '#141a2c' : '#4a6070'; c.fillRect(-1200, 700, 4400, 500);
      K.rect(-400, 300, 1200, 420, night ? '#3a3430' : '#7a6a58', { lift: 6, key: 'dkshed' }); K.poly([[-430, 310], [830, 310], [760, 220], [-360, 220]], night ? '#2a2420' : '#5a4a3a', { lift: 6, key: 'dkroof' }); K.rect(-20, 250, 440, 70, '#efe6d0', { lift: 4, key: 'dksign' }); S.text('PIER 88', 200, 288, { font: S.font(44), col: '#3a2a1a' });
      for (let d = 0; d < 3; d++) K.rect(-300 + d * 380, 470, 220, 250, night ? '#1a1612' : '#3a2e24', { lift: 2, key: 'dkdoor' + d });
      // crane
      K.rect(1000, 120, 40, 600, '#6a2a22', { lift: 5, key: 'crn' }); c.save(); c.translate(1020, 140); c.rotate(-.35 + Math.sin(t * .3) * .05); K.rect(0, -16, 560, 32, '#7a3228', { lift: 5, key: 'crnb' }); K.line([[540, 0], [540, 300]], '#2a2a2a', 4); K.rect(500, 300, 80, 60, '#8a6a3a', { lift: 4, key: 'crnc' }); c.restore(); });
    S.layer(cam, 1, () => { K.rect(-800, 780, 3600, 400, night ? '#2a241e' : '#6a5a48', { lift: 4, key: 'dkpier' }); const c = C(); c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 3; for (let i = 0; i < 40; i++) { c.beginPath(); c.moveTo(-800 + i * 100, 780); c.lineTo(-820 + i * 100, 1180); c.stroke(); }
      for (const [bx, by, n] of [[160, 780, 3], [1500, 780, 2]]) for (let k = 0; k < n; k++) K.rect(bx + k * 110, by - 100 - (k === 1 ? 90 : 0), 100, 90, '#9a7a4a', { lift: 6, key: 'dkcr' + bx + k });
      if (o.front) o.front(); });
    if (night) { S.glow(960, 400, 1100, 'rgba(255,210,140,A)', .25); S.grade({ vig: 'rgba(0,0,10,.55)' }); } };
  // a paper eye on a stick
  E.eye = (x, y, k, t) => { if (k <= 0) return; const c = C(); c.save(); c.translate(x, y); c.scale(k, k); K.ellipse(0, 0, 46, 28, '#f4efe2', { lift: 6 }); const lx = Math.sin(t * .9 + x) * 14; K.ellipse(lx, 0, 18, 18, '#2a3a4a', { lift: 1 }); K.ellipse(lx, 0, 8, 8, '#0a0a0a', { lift: 0, shadow: 0 }); c.restore(); };
  // stairs with banister inside the Brooklyn house
  E.staircase = (x, y, sc = 1, kid) => { const c = C(); c.save(); c.translate(x, y); c.scale(sc, sc);
    for (let s = 0; s < 8; s++) K.rect(-s * 70, -s * 60, 300, 60, '#6a4630', { lift: 4, key: 'stc' + s });
    if (kid) kid();
    K.line([[200, -20], [-300, -470]], '#4a2e1c', 18); for (let s = 0; s < 8; s++) K.rect(170 - s * 70, -60 - s * 60, 12, 120, '#4a2e1c', { lift: 3, key: 'stb' + s }); c.restore(); };
})();

// ================= chapter X sets =================
(function () {
  const { seg, ease, lerp } = K, C = () => K.ctx(), G0 = 900;
  // a framed snapshot with a label; draw(): content in a 520x380 box
  E.snap = (x, y, k, rot, label, draw) => { if (k <= 0) return; const c = C(); c.save(); c.globalAlpha = Math.min(1, k * 2); c.translate(x, y + (1 - ease(k)) * 80); c.rotate(rot);
    K.rect(-290, -230, 580, 500, '#f4ecd8', { lift: 12, key: 'snapf' }); c.save(); c.beginPath(); c.rect(-260, -200, 520, 380); c.clip(); c.translate(-260, -200); draw(); c.restore(); S.text(label, 0, 222, { font: S.font(30, 'type'), col: '#2a2018' }); c.restore(); };
  // a bouquet of flowers with a card
  E.bouquet = (x, y, sc, card) => { const c = C(); c.save(); c.translate(x, y); c.scale(sc, sc); for (let i = 0; i < 7; i++) K.line([[0, 120], [-90 + i * 30, -40]], '#3a6a2a', 6);
    const r = K.rng(31); for (let i = 0; i < 11; i++) { const fx = -110 + r() * 220, fy = -110 + r() * 100; const col = ['#c94b3a', '#e8a8b8', '#f2e0a0', '#efeadc'][i % 4]; for (let p = 0; p < 5; p++) K.ellipse(fx + Math.cos(p * 1.26) * 16, fy + Math.sin(p * 1.26) * 16, 14, 14, col, { lift: 3 }); K.ellipse(fx, fy, 9, 9, '#c9a25a', { lift: 2 }); }
    K.poly([[-80, 40], [80, 40], [30, 160], [-30, 160]], '#efe6d0', { lift: 5, key: 'bqw' }); if (card) { c.save(); c.translate(110, 60); c.rotate(.2); K.rect(-70, -40, 140, 80, '#ffffff', { lift: 4, key: 'bqc' }); S.text(card, 0, 2, { font: S.font(20, 'type'), col: '#3a2a1a' }); c.restore(); } c.restore(); };
  // a roulette wheel
  E.roulette = (x, y, sc, t) => { const c = C(); c.save(); c.translate(x, y); c.scale(sc, 1 * sc * .45); K.ellipse(0, 0, 200, 200, '#4a2e1c', { lift: 8 }); c.rotate(t * 1.5); for (let i = 0; i < 18; i++) { c.save(); c.rotate(i / 18 * 6.283); c.fillStyle = i === 0 ? '#2e6a2a' : i % 2 ? '#a8241c' : '#1a1a1a'; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 170, 0, 6.283 / 18); c.closePath(); c.fill(); c.restore(); } K.ellipse(0, 0, 60, 60, '#c9a25a', { lift: 4 }); c.restore(); };
  // a mortarboard cap
  E.mortar = (x, y, sc, rot = 0) => { const c = C(); c.save(); c.translate(x, y); c.rotate(rot); c.scale(sc, sc); K.rect(-50, -10, 100, 40, '#151418', { lift: 3, key: 'mtb' }); K.poly([[-110, -14], [0, -54], [110, -14], [0, 26]], '#1d1c20', { lift: 5, key: 'mtt' }); K.line([[0, -14], [70, 20], [72, 60]], '#c9a25a', 4); c.restore(); };
  // a family dinner table (front layer), with plates and bread
  E.dinner = (y = 860) => { K.rect(360, y, 1200, 46, '#7a4a2a', { lift: 10, key: 'dnt' }); K.rect(380, y + 46, 1160, 300, '#efe6d0', { lift: 6, key: 'dntc' }); for (let q = 0; q < 12; q++) { const c = C(); c.fillStyle = 'rgba(201,75,58,.35)'; c.fillRect(390 + q * 96, y + 50, 40, 290); }
    for (const px of [560, 960, 1360]) { K.ellipse(px, y + 6, 80, 18, '#f8f4ea', { lift: 3 }); K.ellipse(px, y + 2, 50, 10, '#c94b3a', { lift: 1 }); } K.ellipse(760, y - 6, 60, 26, '#c98a4b', { lift: 4 }); K.rect(1150, y - 90, 30, 90, '#3a5a3a', { lift: 4, key: 'dnb' }); };
})();
(function () {
  const { seg, ease, lerp } = K, C = () => K.ctx();
  // empty high-backed chair (boardroom head)
  E.chair = (x, y, sc, glow) => { const c = C(); c.save(); c.translate(x, y); c.scale(sc, sc); if (glow) S.glow(0, -120, 300, 'rgba(255,220,140,A)', glow, 'screen'); K.poly([[-80, -40], [80, -40], [70, -300], [40, -330], [-40, -330], [-70, -300]], '#5a2a22', { lift: 6, key: 'hcb' }); K.poly([[-60, -60], [60, -60], [52, -290], [-52, -290]], '#8a3a2e', { lift: 1, key: 'hcb2' }); for (let i = 0; i < 6; i++) K.ellipse(-50 + i * 20, -296, 5, 5, '#c9a25a', { lift: 1 }); K.rect(-96, -50, 192, 44, '#4a2218', { lift: 6, key: 'hcs' }); K.rect(-90, -6, 16, 60, '#3a1a10', { lift: 4, key: 'hcl1' }); K.rect(74, -6, 16, 60, '#3a1a10', { lift: 4, key: 'hcl2' }); c.restore(); };
  // the Senate committee room
  E.senate = (cam, t, o = {}) => { S.fill('#2a2420'); S.layer(cam, .7, () => { K.rect(-600, -400, 3100, 1500, '#5a4a3a', { lift: 0, shadow: 0, key: 'snw' }); for (let i = 0; i < 10; i++) K.rect(-560 + i * 320, -200, 40, 900, '#4a3a2c', { lift: 3, key: 'snc' + i });
      K.rect(460, 60, 1000, 110, '#efe6d0', { lift: 6, key: 'snb' }); S.text('SENATE CRIME COMMITTEE', 960, 118, { font: S.font(52, 'serif', 900), col: '#3a2a1a' });
      for (let i = 0; i < 4; i++) K.character(CAST.senator.hair && { ...CAST.senator, hair: [K.HAIR.bald, K.HAIR.grey, K.HAIR.slick, K.HAIR.grey][i], hairCol: ['#c9c4bc', '#c9c4bc', '#3a2a1c', '#a8a29a'][i], moustache: i === 2 ? 1 : 0 }, 520 + i * 300, 660, { time: t, expr: i === 1 ? 'angry' : 'cold', turn: 0, scale: .7, look: [0, .3], talk: o.talk === i ? Math.abs(Math.sin(t * 9)) * .5 : 0 });
      K.rect(300, 520, 1320, 60, '#4a2e1c', { lift: 8, key: 'snt' }); K.rect(320, 580, 1280, 200, '#3a2214', { lift: 6, key: 'snt2' }); for (let i = 0; i < 4; i++) { K.rect(514 + i * 300, 460, 12, 60, '#2a2a2a', { lift: 3, key: 'snm' }); K.ellipse(520 + i * 300, 452, 16, 22, '#3a3a3a', { lift: 3 }); } });
    S.layer(cam, 1, () => { for (const [x, r] of [[180, .25], [1740, -.25]]) { const c = C(); c.save(); c.translate(x, 860); K.line([[0, 0], [-70, 220]], '#2a2a2a', 8); K.line([[0, 0], [70, 220]], '#2a2a2a', 8); K.line([[0, 0], [0, 220]], '#2a2a2a', 8); c.rotate(r); K.rect(-90, -110, 180, 120, '#2a2a2e', { lift: 6, key: 'tvcam' }); K.ellipse(r > 0 ? 100 : -100, -50, 34, 34, '#111', { lift: 4 }); K.ellipse(r > 0 ? 100 : -100, -50, 18, 18, '#3a4a6a', { lift: 1 }); S.text('TV', 0, -46, { font: S.font(26, 'type'), col: '#efe6d0' }); c.restore(); }
      if (o.front) o.front(); }); S.glow(960, 300, 900, 'rgba(255,240,210,A)', .5); };
  // a crowd of the backs of heads, watching (silhouettes)
  E.watchers = (n = 7, y = 1060, seed = 4) => { const r = K.rng(seed); for (let i = 0; i < n; i++) { const px = 120 + i * (1680 / (n - 1)) + r() * 50, s = .85 + r() * .35; const c = C(); c.save(); c.translate(px, y); c.scale(s, s); K.blob([[-150, 120], [-130, -60], [-60, -120], [60, -120], [130, -60], [150, 120]], '#14100e', { lift: 6 }); K.ellipse(0, -190, 70, 80, '#1a1512', { lift: 5 }); if (i % 3 !== 1) { K.ellipse(0, -240, 120, 22, '#100c0a', { lift: 4 }); K.ellipse(0, -270, 70, 46, '#100c0a', { lift: 4 }); } c.restore(); } };
})();

// ================= chapter XI sets =================
(function () {
  const { seg, ease, lerp } = K, C = () => K.ctx(), G0 = 900;
  const tree = (x, y, s, col = '#3a2a1e', leaf = '#8a5a2a') => { K.rect(x - 14 * s, y - 380 * s, 28 * s, 380 * s, col, { lift: 4, key: 'trk' }); K.line([[x, y - 260 * s], [x - 90 * s, y - 360 * s]], col, 10 * s); K.line([[x, y - 300 * s], [x + 80 * s, y - 400 * s]], col, 9 * s); const r = K.rng(x | 0); for (let i = 0; i < 9; i++) K.ellipse(x + (r() - .5) * 220 * s, y - 380 * s - r() * 140 * s, 60 * s, 46 * s, [leaf, '#a8642a', '#6a4a22'][i % 3], { lift: 3 }); };
  // the farmhouse at Apalachin with expensive cars
  E.farmhouse = (cam, t, o = {}) => { S.sky('#9aa8b4', '#e0d4bc'); S.layer(cam, .25, () => { const c = C(); c.fillStyle = '#8a9a7a'; c.beginPath(); c.moveTo(-800, 700); c.quadraticCurveTo(400, 480, 1200, 640); c.quadraticCurveTo(2000, 520, 2800, 700); c.lineTo(2800, 1200); c.lineTo(-800, 1200); c.fill(); for (let i = 0; i < 14; i++) tree(-600 + i * 260, 700, .5, '#4a3a2a', '#9a6a3a'); });
    S.layer(cam, 1, () => { K.rect(-800, 820, 3600, 400, '#7a8a5a', { lift: 3, key: 'fmg' }); K.poly([[700, 900], [1200, 900], [1900, 1200], [300, 1200]], '#9a8a6a', { lift: 2, key: 'fmd' });
      K.rect(560, 360, 820, 480, '#e8e0cc', { lift: 8, key: 'fmh' }); K.poly([[520, 380], [970, 160], [1420, 380]], '#5a3a2a', { lift: 8, key: 'fmr' }); K.rect(1180, 120, 60, 150, '#7a4a3a', { lift: 5, key: 'fmc' });
      for (const [wx, wy] of [[640, 460], [800, 460], [1120, 460], [1260, 460], [640, 640], [1260, 640]]) { K.rect(wx, wy, 90, 120, '#3a4a5a', { lift: 2, key: 'fmw' + wx + wy }); K.rect(wx - 14, wy, 12, 120, '#5a6a4a', { lift: 2, key: 'fms1' }); K.rect(wx + 92, wy, 12, 120, '#5a6a4a', { lift: 2, key: 'fms2' }); }
      K.rect(900, 620, 140, 220, '#5a3020', { lift: 4, key: 'fmdr' }); K.rect(860, 600, 220, 24, '#efe8d6', { lift: 4, key: 'fmpo' });
      if (o.cars) for (let i = 0; i < o.cars; i++) { const x = 200 + i * 420 + (i % 2) * 60, y = 1000 + (i % 2) * 60; E.sedan(x, y, t, { sc: .6 }); if (o.plates) { C().save(); C().translate(x + 250 * .6, y - 50 * .6); K.rect(-36, -14, 72, 28, '#f2d04a', { lift: 2, key: 'plate' }); S.text(['ILL', 'FLA', 'CAL', 'OHIO', 'PA'][i % 5], 0, 2, { font: S.font(16, 'type'), col: '#1a1a1a' }); C().restore(); } }
      if (o.front) o.front(); }); };
  // a rough US map with arrows converging on upstate New York
  E.usmap = (cam, t, u, o = {}) => { S.fill('#2a221c'); S.layer(cam, 1, () => { K.rect(100, 80, 1720, 920, '#cfe0e4', { lift: 10, key: 'usb' });
    K.poly([[260, 300], [600, 220], [1000, 240], [1300, 230], [1460, 260], [1560, 200], [1660, 260], [1600, 420], [1520, 560], [1460, 700], [1520, 840], [1460, 860], [1380, 720], [1200, 720], [1000, 800], [820, 860], [700, 760], [520, 740], [360, 620], [280, 460]], '#e8dcb8', { lift: 6, key: 'usl' });
    const ny = [1540, 330]; K.ellipse(ny[0], ny[1], 16, 16, '#a8241c', { lift: 3 }); S.text('APALACHIN', ny[0] - 20, ny[1] - 40, { font: S.font(28, 'type'), col: '#3a2a1a' });
    [['CHICAGO', 1180, 380], ['FLORIDA', 1460, 800], ['CALIFORNIA', 330, 520], ['NEW YORK CITY', 1620, 420], ['CLEVELAND', 1340, 380], ['TEXAS', 900, 760]].forEach(([nm, x, y], i) => { const k = seg(u, (o.at || 0) + i * .3, (o.at || 0) + i * .3 + .9); if (k <= 0) return; K.ellipse(x, y, 10, 10, '#3a2a1a', { lift: 2 }); S.text(nm, x, y + 30, { font: S.font(20, 'type'), col: '#3a2a1a', alpha: Math.min(1, k * 2) }); const c = C(); c.save(); c.strokeStyle = '#a8241c'; c.lineWidth = 5; c.setLineDash([14, 10]); c.beginPath(); c.moveTo(x, y); c.lineTo(lerp(x, ny[0], ease(k)), lerp(y, ny[1], ease(k))); c.stroke(); c.restore(); }); }); };
  // a roadblock: sawhorse and a trooper's car
  E.roadblock = (x, y, sc = 1) => { const c = C(); c.save(); c.translate(x, y); c.scale(sc, sc); for (const lx of [-160, 160]) { K.line([[lx - 40, 0], [lx, -110]], '#5a4030', 10); K.line([[lx + 40, 0], [lx, -110]], '#5a4030', 10); } K.rect(-220, -130, 440, 40, '#efe8d6', { lift: 5, key: 'rbb' }); for (let i = 0; i < 6; i++) K.poly([[-210 + i * 74, -130], [-170 + i * 74, -130], [-200 + i * 74, -90], [-240 + i * 74, -90]], '#c94b3a', { lift: 1, key: 'rbs' }); K.rect(-60, -200, 120, 50, '#efe8d6', { lift: 5, key: 'rbst' }); S.text('STOP', 0, -174, { font: S.font(30), col: '#a8241c' }); c.restore(); };
  // muddy woods
  E.woods = (cam, t, o = {}) => { S.sky('#8a96a0', '#c9c0aa'); S.layer(cam, .3, () => { for (let i = 0; i < 16; i++) tree(-700 + i * 200, 820, .7, '#3a3028', '#7a5a3a'); }); S.haze(.25, '#c9c0aa');
    S.layer(cam, .6, () => { for (let i = 0; i < 10; i++) tree(-500 + i * 320, 900, 1, '#2a2220', '#6a4a2a'); });
    S.layer(cam, 1, () => { K.rect(-800, 860, 3600, 400, '#4a3a28', { lift: 3, key: 'mud' }); const r = K.rng(5); for (let i = 0; i < 30; i++) K.ellipse(-700 + r() * 3200, 900 + r() * 200, 40 + r() * 60, 10 + r() * 8, '#3a2c1e', { lift: 1 }); for (let i = 0; i < 40; i++) { const lx = -700 + r() * 3200, ly = 880 + r() * 220; K.ellipse(lx, ly, 14, 8, ['#a8642a', '#c98a3a', '#8a4a22'][i % 3], { lift: 1 }); } if (o.front) o.front(); }); };
  // a desk nameplate that flips; k 0..1
  E.flipSign = (x, y, k, a, b) => { const c = C(); c.save(); c.translate(x, y); const s = Math.cos(k * Math.PI); c.scale(1, Math.max(.02, Math.abs(s))); K.poly([[-300, 50], [300, 50], [280, -50], [-280, -50]], s > 0 ? '#2a2018' : '#efe6d0', { lift: 6, key: 'flp' + (s > 0) }); S.text(s > 0 ? a : b, 0, 4, { font: S.font(40, 'type'), col: s > 0 ? '#c9a25a' : '#a8241c' }); c.restore(); };
  // a package of heroin
  E.brick = (x, y, sc = 1, rot = 0) => { const c = C(); c.save(); c.translate(x, y); c.rotate(rot); c.scale(sc, sc); K.rect(-110, -60, 220, 120, '#e8e4dc', { lift: 6, key: 'hbr' }); K.line([[-110, 0], [110, 0]], '#c9b89a', 8); K.line([[0, -60], [0, 60]], '#c9b89a', 8); S.text('1 KG', 50, 34, { font: S.font(24, 'type'), col: '#3a2a1a' }); c.restore(); };
  // a suitcase
  E.suitcase = (x, y, sc = 1, col = '#6a4a2a') => { const c = C(); c.save(); c.translate(x, y); c.scale(sc, sc); K.rect(-100, -150, 200, 150, col, { lift: 6, key: 'sc' + col }); K.rect(-100, -82, 200, 10, K.shade(col, -.25), { lift: 1, key: 'scb' + col }); c.strokeStyle = K.shade(col, -.35); c.lineWidth = 10; c.beginPath(); c.moveTo(-30, -150); c.lineTo(-30, -180); c.lineTo(30, -180); c.lineTo(30, -150); c.stroke(); K.rect(-90, -146, 20, 20, '#c9a25a', { lift: 2, key: 'scl1' }); K.rect(70, -146, 20, 20, '#c9a25a', { lift: 2, key: 'scl2' }); c.restore(); };
})();

// ================= chapter XII sets =================
(function () {
  const { seg, ease, lerp } = K, C = () => K.ctx();
  const mountains = (cam, snow) => S.layer(cam, .12, () => { K.poly([[-800, 720], [-300, 380], [100, 560], [520, 300], [900, 520], [1300, 340], [1800, 560], [2300, 360], [2800, 720]], '#8a96a8', { lift: 4, key: 'mtn' });
    K.poly([[420, 380], [520, 300], [620, 380], [560, 370], [520, 400], [470, 372]], '#f2f0ea', { lift: 1, key: 'mtns1' }); K.poly([[1200, 410], [1300, 340], [1400, 410], [1340, 400], [1300, 425], [1250, 402]], '#f2f0ea', { lift: 1, key: 'mtns2' }); });
  const pine = (x, y, s, col = '#2e4a3a') => { K.rect(x - 8 * s, y - 40 * s, 16 * s, 40 * s, '#4a3020', { lift: 2, key: 'pnt' }); for (let k = 0; k < 3; k++) K.poly([[x - (70 - k * 16) * s, y - (30 + k * 60) * s], [x + (70 - k * 16) * s, y - (30 + k * 60) * s], [x, y - (130 + k * 60) * s]], col, { lift: 3, key: 'pn' + k }); };
  // the young fig tree; leaves 0..1, snow on branches
  E.figTree = (x, y, sc, t, o = {}) => { const c = C(); c.save(); c.translate(x, y); c.scale(sc, sc); const br = o.bare ? '#6a5446' : '#5a4030';
    K.poly([[-14, 0], [14, 0], [8, -200], [-8, -200]], br, { lift: 5, key: 'yfig' }); K.line([[0, -150], [-80, -250]], br, 10); K.line([[0, -170], [70, -270]], br, 9); K.line([[0, -200], [-10, -300]], br, 8); K.line([[-50, -212], [-100, -230]], br, 5); K.line([[40, -228], [100, -246]], br, 5);
    if (o.snow) { for (const [a, b, w, r] of [[-56, -222, 26, .9], [46, -240, 24, -.95], [-6, -268, 14, 1.5], [-86, -238, 12, .35], [86, -244, 12, -.3]]) { C().save(); C().translate(a, b - 5); C().rotate(r); K.blob([[-w, 3], [-w * .6, -4], [0, -6], [w * .6, -4], [w, 3]], '#f8f4ec', { lift: 1 }); C().restore(); } }
    const n = Math.round((o.leaves || 0) * 22), r = K.rng(77); for (let i = 0; i < 22; i++) { const a = r() * 6.28, d = 30 + r() * 90, lx = Math.cos(a) * d * 1.2, ly = -250 + Math.sin(a) * d * .7, gs = r(); if (i >= n) continue; const ss = Math.min(1, (o.leaves * 22 - i)) * (o.small ? .45 : 1);
      c.save(); c.translate(lx, ly); c.rotate(a + Math.sin(t * 1.3 + i) * .06); c.scale(ss, ss); K.poly([[0, -34], [20, -18], [34, -24], [26, 0], [34, 22], [10, 16], [0, 34], [-10, 16], [-34, 22], [-26, 0], [-34, -24], [-20, -18]], gs > .5 ? '#5a9a42' : '#4a8a3a', { lift: 3, key: 'yfl' }); c.restore(); }
    c.restore(); };
  // the white house in a small western town. o.season: 'summer' | 'winter' | 'spring'; o.leaves; o.gate (x of the gate opening)
  E.westHouse = (cam, t, o = {}) => { const win = o.season === 'winter';
    S.sky(win ? '#b8c0c8' : '#9cc4e0', win ? '#e8e8e4' : '#f2e8d2'); mountains(cam, win);
    S.layer(cam, .3, () => { K.rect(-800, 640, 3600, 600, win ? '#e8eae6' : '#c9c28a', { lift: 2, key: 'wfar' + win }); for (let i = 0; i < 18; i++) pine(-700 + i * 210 + (i % 3) * 40, 680 + (i % 2) * 20, .9, win ? '#3e5a4a' : '#2e4a3a'); });
    if (win) S.snow(cam, t, .4, 60, 31, 3);
    S.layer(cam, 1, () => { K.rect(-800, 860, 3600, 400, win ? '#f2f2ee' : (o.season === 'spring' ? '#7aa04a' : '#8aa850'), { lift: 3, key: 'wg' + o.season });
      // clapboard house
      K.rect(760, 380, 820, 500, '#f2eee4', { lift: 10, key: 'wh' }); { const c = C(); c.strokeStyle = 'rgba(120,110,90,.25)'; c.lineWidth = 2; c.beginPath(); for (let yy = 400; yy < 880; yy += 26) { c.moveTo(762, yy); c.lineTo(1578, yy); } c.stroke(); }
      K.poly([[720, 400], [1170, 170], [1620, 400]], win ? '#e8ecee' : '#4a5a6a', { lift: 8, key: 'whr' + win }); if (win) K.poly([[720, 400], [1170, 170], [1620, 400], [1600, 420], [740, 420]], '#f8f8f4', { lift: 2, key: 'whrs' });
      K.rect(760, 380, 820, 26, '#d8d0c0', { lift: 2, key: 'wheave' });
      for (const [wx, wy] of [[830, 470], [1420, 470], [830, 680]]) { K.rect(wx, wy, 110, 140, o.night ? '#f3d9a0' : '#5a7a9a', { lift: 3, key: 'whn' + wx + wy }); K.rect(wx - 22, wy, 18, 140, '#3a5a7a', { lift: 2, key: 'whs1' }); K.rect(wx + 114, wy, 18, 140, '#3a5a7a', { lift: 2, key: 'whs2' }); K.line([[wx + 55, wy], [wx + 55, wy + 140]], '#f2eee4', 4); K.line([[wx, wy + 70], [wx + 110, wy + 70]], '#f2eee4', 4); }
      K.rect(1140, 620, 130, 260, '#7a3a2a', { lift: 4, key: 'whd' }); K.ellipse(1250, 760, 7, 7, '#c9a25a', { lift: 2 }); K.rect(1080, 600, 250, 22, '#e8e0d0', { lift: 4, key: 'whp' }); K.rect(1090, 620, 14, 260, '#e8e0d0', { lift: 3, key: 'whp1' }); K.rect(1306, 620, 14, 260, '#e8e0d0', { lift: 3, key: 'whp2' });
      K.rect(1360, 790, 90, 60, '#3a4a5a', { lift: 4, key: 'mailb' }); S.text('FERRIS', 1405, 822, { font: S.font(16, 'type'), col: '#efe8da' }); K.rect(1400, 850, 10, 40, '#5a4030', { lift: 2, key: 'mailp' });
      // garden bed and the fig tree
      K.ellipse(470, 900, 220, 34, win ? '#e0e0da' : '#5a4030', { lift: 2 }); E.figTree(470, 905, o.figScale || .95, t, { leaves: o.leaves || 0, snow: win, bare: win, small: o.small });
      if (o.mid) o.mid();
      // picket fence with a gate
      const gx = o.gate ?? 1700; for (let i = 0; i < 34; i++) { const x = -600 + i * 80; if (x > gx - 70 && x < gx + 90) continue; K.poly([[x, 1000], [x + 26, 1000], [x + 26, 900], [x + 13, 880], [x, 900]], '#f8f6f0', { lift: 3, key: 'pk' }); }
      K.rect(-600, 920, gx - 70 + 600, 14, '#f8f6f0', { lift: 2, key: 'pkr1' }); K.rect(-600, 966, gx - 70 + 600, 14, '#f8f6f0', { lift: 2, key: 'pkr2' }); K.rect(gx + 100, 920, 2200, 14, '#f8f6f0', { lift: 2, key: 'pkr3' }); K.rect(gx + 100, 966, 2200, 14, '#f8f6f0', { lift: 2, key: 'pkr4' });
      K.rect(gx - 76, 870, 22, 140, '#efece4', { lift: 4, key: 'gp1' }); K.rect(gx + 82, 870, 22, 140, '#efece4', { lift: 4, key: 'gp2' });
      if (win) K.rect(-800, 996, 3600, 30, '#f8f8f4', { lift: 2, key: 'wsn' });
      if (o.front) o.front(); });
    if (win) S.snow(cam, t, 1.2, 40, 47, 5); };
  // main street of the small town
  E.mainStreet = (cam, t, o = {}) => { S.sky('#9cc4e0', '#f2e8d2'); mountains(cam, false);
    S.layer(cam, .5, () => { pine(-300, 700, 1.2); pine(2200, 700, 1.3); });
    S.layer(cam, 1, () => { K.rect(-900, 880, 3800, 400, '#b8a888', { lift: 3, key: 'msr' }); K.rect(-900, 860, 3800, 30, '#d8d0c0', { lift: 3, key: 'mscurb' });
      const shop = (x, w, h, col, sign, sc = '#efe8da', tc = '#3a2a1a') => { K.rect(x, 860 - h, w, h, col, { lift: 8, key: 'ms' + x }); K.rect(x - 10, 860 - h - 40, w + 20, 50, K.shade(col, -.2), { lift: 6, key: 'msf' + x });
        K.rect(x + 30, 860 - h + 20, w - 60, 64, sc, { lift: 3, key: 'mss' + x }); S.text(sign, x + w / 2, 860 - h + 53, { font: S.font(Math.min(34, (w - 80) / sign.length * 1.7), 'type'), col: tc });
        K.rect(x + 40, 860 - h + 160, w * .45, 180, '#3a5a7a', { lift: 2, key: 'msw' + x }); K.rect(x + w * .62, 860 - h + 160, w * .26, h - 160, '#5a3a2a', { lift: 3, key: 'msd' + x }); };
      shop(-500, 520, 420, '#c9a888', 'LUMBER CO.'); shop(60, 560, 380, '#e8e0cc', 'FERRIS INSURANCE'); shop(660, 460, 400, '#a8b8a0', 'DINER'); 
      // church with a steeple
      K.rect(1200, 420, 420, 440, '#f2eee4', { lift: 8, key: 'msch' }); K.poly([[1170, 440], [1410, 300], [1650, 440]], '#7a5a4a', { lift: 6, key: 'mschr' }); K.rect(1360, 140, 100, 180, '#f2eee4', { lift: 6, key: 'mscht' }); K.poly([[1350, 150], [1410, 40], [1470, 150]], '#7a5a4a', { lift: 5, key: 'mschs' }); K.line([[1410, 40], [1410, -10]], '#3a2a1a', 5); K.line([[1392, 4], [1428, 4]], '#3a2a1a', 5);
      K.rect(1360, 660, 100, 200, '#6a3a2a', { lift: 3, key: 'mschd' }); K.ellipse(1410, 540, 40, 40, '#c9a25a', { lift: 2 }); S.text("ST. MARY'S", 1410, 610, { font: S.font(22, 'type'), col: '#3a2a1a' });
      shop(1700, 520, 360, '#b8a0a0', 'GENERAL STORE');
      // planks stacked at the lumber yard
      for (let k = 0; k < 6; k++) K.rect(-460 + (k % 2) * 10, 830 - k * 18, 300, 16, k % 2 ? '#c9a06a' : '#b88a50', { lift: 3, key: 'pl' + (k % 2) });
      if (o.front) o.front(); }); };
  // inside the diner: a booth, the big window behind
  E.diner = (cam, t, o = {}) => { S.fill('#3a2a22'); S.layer(cam, .7, () => { K.rect(-700, -400, 3400, 1100, '#e8dcc0', { lift: 0, shadow: 0, key: 'dnwall' }); K.rect(-700, 620, 3400, 700, '#7a4a32', { lift: 2, key: 'dnwain' }); for (let i = 0; i < 26; i++) K.line([[-700 + i * 140, 640], [-700 + i * 140, 1300]], '#5a3424', 3); K.rect(160, 160, 1600, 460, '#9cc4e0', { lift: 4, key: 'dnw' }); K.rect(160, 520, 1600, 100, '#c9c28a', { lift: 0, shadow: 0, key: 'dnwg' }); K.rect(160, 40, 1600, 80, '#c94b3a', { lift: 3, key: 'dnsign' }); S.text('DINER · PIE · COFFEE', 960, 82, { font: S.font(40, 'type'), col: '#efe8da' });
      for (let i = 0; i < 4; i++) K.rect(160 + i * 400, 160, 16, 460, '#efe8da', { lift: 3, key: 'dnm' + i }); K.rect(140, 600, 1640, 30, '#efe8da', { lift: 4, key: 'dnsill' }); E.sedan(700 + ((t * 40) % 1400) - 400, 600, t, { sc: .4 }); });
    S.layer(cam, 1, () => { K.rect(480, 590, 960, 440, '#a8342a', { lift: 8, key: 'dnbk' }); for (let i = 0; i < 6; i++) K.line([[520 + i * 160, 610], [520 + i * 160, 1010]], '#8a2a22', 4); K.rect(470, 580, 980, 30, '#c9cdd2', { lift: 3, key: 'dnbkc' });
      if (o.behind) o.behind(); K.rect(440, 770, 1040, 34, '#efe8da', { lift: 8, key: 'dnt' }); K.rect(440, 800, 1040, 12, '#c9cdd2', { lift: 3, key: 'dntc' }); K.rect(900, 812, 120, 400, '#9a9a9a', { lift: 4, key: 'dntl' });
      K.ellipse(760, 768, 70, 14, '#f8f6f0', { lift: 3 }); K.poly([[730, 762], [800, 762], [770, 744]], '#c98a4b', { lift: 2, key: 'pie' }); K.rect(1180, 726, 44, 46, '#f8f6f0', { lift: 3, key: 'dncup' }); K.rect(1060, 720, 30, 52, '#c9cdd2', { lift: 3, key: 'dnnap' });
      if (o.front) o.front(); }); };
  // a watering can; pour 0..1 tilts it and shows water
  E.wateringCan = (x, y, sc, rot, t, pour = 0) => { const c = C(); c.save(); c.translate(x, y); c.rotate(rot); c.scale(sc, sc);
    K.poly([[60, -40], [190, -120], [200, -104], [80, -10]], '#8a9aa0', { lift: 4, key: 'wcs' }); K.ellipse(196, -114, 16, 10, '#7a8a90', { lift: 3 });
    K.rect(-90, -110, 160, 120, '#9aaab0', { lift: 6, key: 'wcb' }); K.ellipse(-10, -110, 80, 14, '#7a8a90', { lift: 3 }); c.strokeStyle = '#6a7a80'; c.lineWidth = 12; c.beginPath(); c.arc(-10, -120, 60, Math.PI * 1.05, Math.PI * 1.95); c.stroke();
    if (pour > 0) { c.strokeStyle = 'rgba(150,200,230,.75)'; c.lineWidth = 3; for (let k = 0; k < 6; k++) { const ph = (t * 3 + k / 6) % 1; c.beginPath(); c.moveTo(200 + k * 3 - 8, -108); c.quadraticCurveTo(230 + k * 6, -60, 220 + k * 9, 40 + ph * 40); c.stroke(); } }
    c.restore(); };
  // polished city shoes and trouser cuffs, close
  E.shoes = (x, y, sc, t, col = '#16161a', trouser = '#33363f', flip = false) => { const c = C(); c.save(); c.translate(x, y); c.scale(flip ? -sc : sc, sc);
    // trouser leg with a crease and a break over the shoe; the shoe in profile, toe to the left
    K.poly([[-40, -700], [70, -700], [80, -70], [60, -52], [-50, -58], [-58, -70]], trouser, { lift: 5, key: 'sht' + trouser }); K.line([[14, -690], [10, -80]], K.shade(trouser, -.25), 3, { alpha: .7 });
    K.poly([[-150, -8], [-140, -40], [-96, -62], [-20, -70], [40, -76], [84, -66], [96, -30], [94, 0], [-140, 4]], col, { lift: 6, key: 'sho' + col });
    K.rect(-156, -2, 254, 14, '#0c0c0e', { lift: 2, key: 'sole' }); K.rect(56, -2, 42, 20, '#0c0c0e', { lift: 2, key: 'heel' });
    K.line([[-92, -60], [-80, -36]], K.shade(col, .25), 3, { alpha: .8 }); for (let k = 0; k < 3; k++) K.line([[-60 + k * 14, -66], [-50 + k * 14, -54]], '#3a3a40', 2);
    c.save(); c.globalCompositeOperation = 'screen'; const sh = .5 + .5 * Math.sin(t * 1.6); c.strokeStyle = `rgba(255,255,255,${.45 + .25 * sh})`; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(-136, -26); c.quadraticCurveTo(-120, -50, -86, -58); c.stroke(); c.lineWidth = 3; c.beginPath(); c.moveTo(20, -66); c.lineTo(70, -64); c.stroke(); c.restore();
    c.restore(); };
})();

// draw fn as one flat layer and fade the whole layer, so overlapping parts never show through each other
E.ghost = (a, fn) => { if (a <= 0) return; if (a >= .999) return fn(); const main = K.ctx();
  const cv = window._ghostCv || (window._ghostCv = document.createElement('canvas')); cv.width = main.canvas.width; cv.height = main.canvas.height;
  const g = cv.getContext('2d'); g.setTransform(main.getTransform()); S.use(g); try { fn(); } finally { S.use(main); }
  main.save(); main.setTransform(1, 0, 0, 1, 0, 0); main.globalAlpha = a; main.drawImage(cv, 0, 0); main.restore(); };
