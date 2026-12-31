// OUTRO — the whole life as a paper accordion; everybody pays; Sal; vote for the next life
(function () {
  const T = S.T, C = () => K.ctx();
  const rel = (a, b) => T(a) - T(b);
  // snapshots of the episode's places, drawn once into small canvases
  const PLACES = [
    ['1915', 'MULBERRY STREET', t => S.mulberry({ x: 60, y: -40, z: 1.15 }, t, { front: () => E.newsboy(t, { shout: [] }) })],
    ['1916', 'THE BAKERY', t => S.bakeryIn({ x: -100, y: 0, z: 1.0 }, t, { behind: () => K.character(CAST.father, 520, 900, { time: t, expr: 'tired', turn: .1, scale: 1.45 }) })],
    ['1921', 'THE SPEAKEASY', t => E.speakeasy({ x: 0, y: 0, z: 1.05 }, t, { furn: 1 })],
    ['1923', 'RUM ROW', t => E.nightRoad({ x: 0, y: 0, z: 1.0 }, t, { front: () => E.truck(800, 1000, t, 1, { night: true, lights: true }) })],
    ['1927', 'THE SAINT', t => E.ritual({ x: 0, y: 0, z: 1.0 }, t, {})],
    ['1931', 'THE COMMISSION', t => E.boardroom({ x: 0, y: 40, z: 1.05 }, t, 9, { seats: [0, 1, 2, 3, 4, 5].map(i => S.person(1900 + i, { age: 50, extra: { outfit: 'suit', coat: '#2a2c34', hat: null } })), cards: -9, head: CAST.nino45 })],
    ['1958', 'THE COURT', t => E.court({ x: 0, y: 0, z: 1.0 }, t, { judge: true })],
    ['1960', 'THE GARDEN', t => E.westHouse({ x: 0, y: 0, z: 1.0 }, t, { season: 'spring', leaves: .45, small: true })],
  ];
  const ARC = [.12, .2, .38, .52, .7, .95, .55, .04];
  const snaps = () => { if (window._outroSnaps) return window._outroSnaps; const main = document.getElementById('c').getContext('2d');
    window._outroSnaps = PLACES.map(([, , fn]) => { const cv = document.createElement('canvas'); cv.width = 960; cv.height = 540; const g = cv.getContext('2d'); S.use(g); g.setTransform(.5, 0, 0, .5, 0, 0); fn(1.5); g.setTransform(1, 0, 0, 1, 0, 0); return cv; });
    S.use(main); return window._outroSnaps; };
  const PW = 560, PH = 315, px = i => 960 + (i - 3.5) * PW;
  const accordion = (cam, t, u, o = {}) => { const sn = snaps(); S.fill('#2a221c');
    S.layer(cam, 1, () => { const c = C();
      sn.forEach((cv, i) => { const x = px(i), sk = i % 2 ? -.1 : .1; c.save(); c.translate(x, 540); c.transform(1, sk, 0, 1, 0, 0); c.scale(.97, 1);
        c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(-PW / 2 + 10, -PH / 2 + 16, PW, PH + 6); K.rect(-PW / 2 - 6, -PH / 2 - 6, PW + 12, PH + 12, '#efe6d0', { lift: 0, shadow: 0, key: 'acc' });
        c.drawImage(cv, -PW / 2 + 8, -PH / 2 + 8, PW - 16, PH - 16); if (i % 2) { c.fillStyle = 'rgba(20,10,0,.22)'; c.fillRect(-PW / 2, -PH / 2, PW, PH); } c.restore();
        S.text(PLACES[i][0], x, 540 + PH / 2 + 70, { font: S.font(54, 'type'), col: '#efe6d0' }); S.text(PLACES[i][1], x, 540 + PH / 2 + 130, { font: S.font(30, 'type'), col: '#c9b89a' }); });
      const k = o.arc || 0; if (k > 0) { const pts = ARC.map((v, i) => [px(i), 540 + PH / 2 - 20 - v * (PH + 260)]); c.save(); c.strokeStyle = '#c0281c'; c.lineWidth = 16; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); const n = (pts.length - 1) * k;
        c.moveTo(pts[0][0], pts[0][1]); for (let j = 1; j <= Math.ceil(n); j++) { const f = Math.min(1, n - (j - 1)); c.lineTo(lerp(pts[j - 1][0], pts[j][0], f), lerp(pts[j - 1][1], pts[j][1], f)); } c.stroke();
        for (let j = 0; j <= Math.floor(n); j++) K.ellipse(pts[j][0], pts[j][1], 20, 20, '#c0281c', { lift: 2 }); c.restore(); } }); };
  const CH = ['THE CORNER', 'THE BLACK HAND', 'THE DRY LAW', 'RUM ROW', 'THE SAINT', 'THE WAR', 'THE COMMISSION', 'THE ENVELOPE', 'THE DOCKS', 'THE BOSS', 'THE DEAL', 'THE GARDEN'];
  const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
  // the three next lives, cut from paper
  const longship = () => { K.poly([[-200, 20], [200, 20], [260, -60], [240, -100], [210, -40], [-190, -40], [-240, -110], [-270, -70]], '#7a4a2a', { lift: 6, key: 'lsh' }); K.ellipse(-262, -110, 16, 14, '#7a4a2a', { lift: 3 }); K.poly([[-270, -118], [-250, -128], [-258, -110]], '#c9a25a', { lift: 2, key: 'lsd' });
    for (let i = 0; i < 7; i++) { K.ellipse(-150 + i * 50, -30, 22, 22, ['#c0281c', '#efe6d0', '#3a5a8a'][i % 3], { lift: 3 }); K.ellipse(-150 + i * 50, -30, 6, 6, '#c9a25a', { lift: 1 }); }
    K.rect(-6, -300, 12, 270, '#5a3a22', { lift: 3, key: 'lsm' }); K.poly([[-120, -280], [120, -280], [130, -80], [-130, -80]], '#efe6d0', { lift: 5, key: 'lss' }); for (let i = 0; i < 4; i++) K.poly([[-120 + i * 64, -280], [-88 + i * 64, -280], [-84 + i * 66, -80], [-116 + i * 66, -80]], '#c0281c', { lift: 1, key: 'lsst' + i });
    const c = C(); c.fillStyle = '#3a6a8a'; c.beginPath(); for (let i = 0; i < 9; i++) { c.ellipse(-260 + i * 65, 40, 40, 16, 0, 0, Math.PI); } c.fill(); };
  const legion = () => { K.poly([[-150, -220], [150, -220], [170, 120], [0, 170], [-170, 120]], '#a8241c', { lift: 6, key: 'scut' }); K.rect(-150, -40, 300, 34, '#c9a25a', { lift: 2, key: 'scb' }); K.rect(-17, -220, 34, 380, '#c9a25a', { lift: 2, key: 'scv' }); K.ellipse(0, -24, 40, 40, '#c9a25a', { lift: 4 });
    K.poly([[-90, -250], [90, -250], [110, -330], [0, -380], [-110, -330]], '#b8b0a0', { lift: 6, key: 'helm' }); K.poly([[-130, -380], [130, -380], [110, -430], [-110, -430]], '#c0281c', { lift: 4, key: 'crest' }); K.rect(-100, -270, 30, 60, '#b8b0a0', { lift: 4, key: 'chk1' }); K.rect(70, -270, 30, 60, '#b8b0a0', { lift: 4, key: 'chk2' }); };
  const pirate = () => { K.poly([[-230, -20], [230, -20], [190, 60], [-200, 60], [-250, -60]], '#3a2a1e', { lift: 6, key: 'psh' }); for (let i = 0; i < 5; i++) K.rect(-150 + i * 70, 0, 26, 20, '#1a120c', { lift: 1, key: 'pgun' });
    for (const [mx, h] of [[-110, 260], [20, 320], [140, 240]]) { K.rect(mx - 6, -20 - h, 12, h, '#5a3a22', { lift: 3, key: 'pm' + mx }); K.poly([[mx - 80, -h + 10], [mx + 80, -h + 10], [mx + 90, -h + 120], [mx - 90, -h + 120]], '#efe6d0', { lift: 4, key: 'ps1' + mx }); K.poly([[mx - 70, -h + 140], [mx + 70, -h + 140], [mx + 80, -60], [mx - 80, -60]], '#e6dcc4', { lift: 4, key: 'ps2' + mx }); }
    K.rect(20, -400, 100, 64, '#141414', { lift: 3, key: 'pflag' }); K.ellipse(70, -374, 16, 15, '#efe6d0', { lift: 1 }); K.line([[50, -346], [90, -360]], '#efe6d0', 5); K.line([[50, -360], [90, -346]], '#efe6d0', 5);
    const c = C(); c.fillStyle = '#2a7a8a'; c.beginPath(); for (let i = 0; i < 9; i++) c.ellipse(-260 + i * 65, 60, 40, 16, 0, 0, Math.PI); c.fill(); };
  window.SB = [
    // the accordion of places; a red line rises and falls across them
    { id: 'accordion', t0: 0, draw(u, D, t) {
        const tr = T('That\'s how one life rose and fell');
        const cam = u < 1.6 ? { x: px(0) - 960, y: 0, z: 3.25 } : u < tr ? S.mv(u - 1.6, tr - 1.6, { x: px(0) - 960, y: 0, z: 3.25 }, { x: 0, y: 40, z: .42 }) : S.mv(u - tr, D - tr, { x: 0, y: 40, z: .42 }, { x: 0, y: 20, z: .43 });
        accordion(cam, t, u, { arc: ease(seg(u, tr + .2, tr + 4.4)) });
        if (u > tr) S.label('ROSE · AND FELL', 960, 1010, seg(u, tr + 3.6, tr + 4.2), { align: 'center' });
      } },
    // your father paid; you swore you never would; you built a city where everybody pays
    { id: 'pay', at: 'You grew up watching your father pay', tr: 'wipe', draw(u, D, t) {
        const ts = rel('You swore you never would', 'You grew up watching your father pay'), tb = rel('You built a whole city', 'You grew up watching your father pay');
        if (u < ts - .1) { S.fill('#3a2a22'); S.layer(S.mv(u, ts, { z: 1.0 }, { z: 1.1 }), 1, () => { const k = ease(seg(u, .3, 1.6));
            K.bigHand(lerp(760, 900, k), 560, 1.6, .15, { skin: CAST.father.skin, pose: 'pinch', sleeve: '#e8e0cf', cuff: '#efe8da' }); E.envelope(lerp(900, 1040, k), 500, -.1, .8);
            K.bigHand(1260, 520, 1.6, -1.45, { skin: '#1e1a18', pose: 'palm', sleeve: '#1e1e24', cuff: '#2a2a30', flip: true }); });
          S.label('YOUR FATHER PAID', 70, 106, seg(u, .2, .8)); return; }
        if (u < tb - .1) { const v = u - ts; S.fill('#2a1e18'); S.layer(S.mv(v, tb - ts, { z: 1.0 }, { z: 1.12 }), 1, () => { C().save(); C().translate(960, 560); C().scale(2.6, 2.6); K.head(CAST.nino9, K.EXPR.angry, { time: t, look: [0, 0] }); C().restore(); });
          S.label('YOU SWORE YOU NEVER WOULD', 70, 106, seg(v, .2, .8)); return; }
        const v = u - tb; E.night({ x: 0, y: 0, z: 1 }); S.skyline({ x: 0, y: -60, z: 1.1 }, .5, '#3a4660');
        S.layer({ x: 0, y: 0, z: 1 }, 1, () => { const r = K.rng(8); for (let i = 0; i < 40; i++) { const sx = r() * 1920, sy = 150 + r() * 600, ph = r(), k = (v * .55 + ph) % 1; C().save(); C().globalAlpha = Math.min(1, k * 6, (1 - k) * 6); E.envelope(lerp(sx, 960, ease(k)), lerp(sy, 860, ease(k)) - Math.sin(k * Math.PI) * 140, k * 4 + ph * 6, lerp(.5, .16, k)); C().restore(); }
          S.glow(960, 860, 300, 'rgba(255,210,120,A)', .6, 'screen'); });
        S.label('A WHOLE CITY WHERE EVERYBODY PAYS', 70, 106, seg(v, .2, .8));
      } },
    // and in the end, so did you
    { id: 'sodid', at: 'And in the end, so did you', tr: 'wipe', draw(u, D, t) {
        const tx = T('so did you') + .3;
        const cards = Object.fromEntries(E.TEN.map(id => [id, { at: -9 }]));
        for (const id of ['mikey9', 'nicky9', 'patsy9', 'dutch9']) { cards[id].mark = 'x'; cards[id].markAt = -9; }
        cards.nino9.mark = 'x'; cards.nino9.markAt = tx;
        const [nx, ny] = E.cardPos(E.TEN.indexOf('nino9'));
        E.board(S.mv(u, D, { x: 0, y: 0, z: 1.0 }, { x: nx - 960, y: ny - 540, z: 1.9 }, K.ease), t, { cards });
        S.label('SO DID YOU', 70, 106, seg(t, tx, tx + .5));
      } },
    // the only man who never paid: Sal, kneading
    { id: 'sal', at: 'The only man who never paid', tr: 'dip', draw(u, D, t) {
        const kn = Math.sin(t * 5);
        S.bakeryIn(S.mv(u, D, { x: -200, y: 40, z: 1.05 }, { x: -80, y: -60, z: 1.55 }), t, { fire: true, year: '1960', yellow: 1, behind: () => K.character(CAST.salOld, 880, 860, { time: t, expr: K.mixExpr('warm', 'tired', .4), turn: .05, scale: 1.15, look: [0, .9], pose: { sh: [.5 + kn * .08, .5 - kn * .08], el: [-1.2, -1.2] } }),
          front: () => { K.blob([[730, 640], [1030, 640], [1010, 600 + kn * 4], [880, 584 - kn * 6], [750, 600 - kn * 4]], '#efe2c4', { lift: 4 }); } });
        S.label('NEVER PAID · NEVER MADE ANYONE PAY', 70, 106, seg(u, .4, 1.1)); S.label('STILL KNEADING BREAD ON MULBERRY STREET', 70, 190, seg(u, rel('still kneading', 'The only man who never paid'), rel('still kneading', 'The only man who never paid') + .6));
      } },
    // …and that was the life you were born into
    { id: 'born', at: '…and that was the life', tr: 'dip', draw(u, D, t) {
        const cam = S.mv(u, D, { x: 40, y: 40, z: 2.1 }, { x: 0, y: -60, z: 1.0 });
        S.mulberry(cam, t, { front: () => E.newsboy(t, { shout: [] }) });
        const k = seg(u, 1.2, 2.2); if (k > 0) { const c = C(); c.save(); c.fillStyle = `rgba(14,10,8,${.55 * k})`; c.fillRect(0, 0, 1920, 1080); c.globalAlpha = k; c.translate(960, 520); const s = lerp(1.1, 1, ease(k)); c.scale(s, s);
          S.text('BORN INTO', 0, 0, { font: S.font(150), col: '#efe6d0' }); c.fillStyle = '#c0281c'; c.fillRect(-300, 80, 600, 10); c.restore(); }
      } },
    // which chapter would you have walked away at?
    { id: 'chapters', at: 'If you made it to the end', tr: 'wipe', draw(u, D, t) {
        const tq = rel('at which chapter', 'If you made it to the end');
        S.fill('#2a221c'); S.layer(S.mv(u, D, { z: 1.0 }, { z: 1.05 }), 1, () => { CH.forEach((nm, i) => { const col = i % 4, row = Math.floor(i / 4), x = 330 + col * 420, y = 250 + row * 270, k = seg(u, .1 + i * .1, .5 + i * .1); if (k <= 0) return;
          const c = C(); c.save(); c.globalAlpha = Math.min(1, k * 2); c.translate(x, y + (1 - ease(k)) * 40); c.rotate(((i * 29) % 7 - 3) * .012); K.rect(-180, -105, 360, 210, '#f2ead6', { lift: 6, key: 'chc' }); S.text('CHAPTER ' + ROMAN[i], 0, -60, { font: S.font(22, 'type'), col: '#5a4a3a' }); S.text(nm, 0, -4, { font: S.font(nm.length > 12 ? 34 : 40), col: '#a8241c' });
            c.fillStyle = 'rgba(60,50,40,.35)'; for (let j = 0; j < 3; j++) c.fillRect(-140, 40 + j * 20, 280 - j * 40, 7); c.restore(); });
          const sel = Math.floor((t * 1.6) % 12), k = seg(u, tq, tq + .5); if (k > 0) { const [x, y] = [330 + (sel % 4) * 420, 250 + Math.floor(sel / 4) * 270]; const c = C(); c.save(); c.globalAlpha = k; c.strokeStyle = '#c0281c'; c.lineWidth = 8; c.strokeRect(x - 192, y - 117, 384, 234); c.restore(); } });
        S.label('WHERE WOULD YOU HAVE WALKED AWAY?', 960, 1010, seg(u, tq, tq + .6), { align: 'center' }); S.label('TELL ME IN THE COMMENTS', 70, 106, seg(u, .3, 1));
      } },
    // choose where you're born next
    { id: 'next', at: 'And choose where you\'re born next', tr: 'wipe', draw(u, D, t) {
        const t0 = T('And choose where you\'re born next'), ta = [T('a Viking longship'), T('a Roman legion'), T('or a pirate ship')].map(x => x - t0);
        S.fill('#2a221c'); S.layer(S.mv(u, D, { z: 1.0 }, { z: 1.04 }), 1, () => { [['A VIKING LONGSHIP', '#c9d8e0', longship], ['A ROMAN LEGION', '#e8d8b0', legion], ['A PIRATE SHIP', '#cfe0d8', pirate]].forEach(([nm, bg, fn], i) => {
          const k = seg(u, ta[i] - .2, ta[i] + .4), x = 380 + i * 580; if (k <= 0) return; const bob = Math.sin(t * 2 + i) * 6; const c = C(); c.save(); c.translate(x, 560 + (1 - ease(k)) * 300 + bob); c.rotate((i - 1) * .03 * ease(k));
          K.rect(-250, -330, 500, 660, '#efe6d0', { lift: 12, key: 'ncard' }); K.rect(-226, -306, 452, 480, bg, { lift: 0, shadow: 0, key: 'ncbg' + i }); c.save(); c.beginPath(); c.rect(-226, -306, 452, 480); c.clip(); c.translate(0, 60); c.scale(.72, .72); fn(); c.restore();
          S.text(nm, 0, 250, { font: S.font(38), col: '#a8241c' }); S.text('SO YOU WERE BORN…', 0, 210, { font: S.font(20, 'type'), col: '#5a4a3a' }); c.restore(); }); });
        S.label('WHERE ARE YOU BORN NEXT?', 70, 106, seg(u, .2, .8)); S.label('VOTE IN THE COMMENTS', 960, 1010, seg(u, ta[2] + 1, ta[2] + 1.6), { align: 'center' });
      } },
  ];
})();
