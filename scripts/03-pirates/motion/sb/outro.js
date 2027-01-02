// OUTRO — the whole life as a paper accordion; 11 shillings vs a vote, a share, a wife, a son; 27; vote for the next life
(function () {
  const T = S.T, C = () => K.ctx(), clamp = E.clamp;
  const rel = at => ph => T(ph) - T(at) + .15;
  const tomKid = CAST.tom9;
  const PLACES = [
    ['1705', 'THE FORESHORE', t => E.thames({ x: 0, y: 40, z: 1.1 }, t, { pal: 'thames', tide: .1, stairsX: 240, front: () => K.character(tomKid, 900, 1060, { time: t, scale: 1.2, expr: 'grin' }) })],
    ['1708', 'THE HANNAH', t => E.deck({ x: 0, y: 0, z: 1.0 }, t, { pal: 'atlantic', guns: false, mastX: 1700, front: () => K.character(CAST.tom12, 900, 1060, { time: t, scale: 1.1, expr: 'worried' }) })],
    ['1711', 'THE DRAGON', t => E.gunDeck({ x: 0, y: 0, z: 1.0 }, t, { pal: 'dusk', front: () => K.character(CAST.tom15, 960, 1060, { time: t, scale: 1.1, expr: 'grin' }) })],
    ['1713', 'THE PEACE', t => E.tavern({ x: 0, y: 0, z: 1.0 }, t, { front: () => K.character(CAST.tom17, 960, 1060, { time: t, scale: 1.1, expr: 'sad' }) })],
    ['1716', 'THE BLACK FLAG', t => { E.sky({ x: 0, y: 0, z: 1 }, t, 'carib', { seed: 7 }); E.seaBack({ x: 0, y: 0, z: 1 }, t, 'carib', 600); S.layer({ x: 0, y: 0, z: 1 }, .8, () => E.ship(960, 800, .6, t, { masts: 1, flag: 'jolly', col: '#2a2420', name: 'DEFIANCE' })); E.seaFront({ x: 0, y: 0, z: 1 }, t, 'carib', 940, 1); }],
    ['1718', 'NASSAU', t => E.nassau({ x: 0, y: 0, z: 1.0 }, t, { pal: 'dusk', sun: true, front: () => { K.character(CAST.tom22, 860, 1060, { time: t, scale: 1.1, expr: 'warm' }); K.character(CAST.mary22, 1100, 1060, { time: t, scale: 1.05, expr: 'warm', flip: true }); } })],
    ['1720', 'THE FORTUNE', t => E.deck({ x: 0, y: 0, z: 1.0 }, t, { pal: 'carib', guns: true, mastX: 1700, front: () => K.character(CAST.tom24, 960, 1060, { time: t, scale: 1.15, expr: 'smug' }) })],
    ['1722', 'THE OLD BAILEY', t => E.court({ x: 0, y: 0, z: 1.0 }, t, { bench: () => K.character(CAST.judge, 960, 830, { time: t, scale: 1.0, expr: 'cold' }), dock: () => K.character(CAST.tom26, 1760, 1060, { time: t, scale: 1.1, flip: true, expr: 'tired' }) })],
    ['1723', 'EXECUTION DOCK', t => E.thames({ x: 0, y: 40, z: 1.1 }, t, { pal: 'grey', tide: .05, stairsX: 240, front: () => E.gallows(1100, 1040, .9, t, {}) })],
  ];
  const ARC = [.04, .16, .3, .22, .5, .68, .96, .3, .02];
  const snaps = () => { if (window._outroSnaps) return window._outroSnaps; const main = document.getElementById('c').getContext('2d');
    window._outroSnaps = PLACES.map(([, , fn]) => { const cv = document.createElement('canvas'); cv.width = 960; cv.height = 540; const g = cv.getContext('2d'); S.use(g); g.setTransform(.5, 0, 0, .5, 0, 0); fn(1.5); g.setTransform(1, 0, 0, 1, 0, 0); return cv; });
    S.use(main); return window._outroSnaps; };
  const PW = 560, PH = 315, N = PLACES.length, px = i => 960 + (i - (N - 1) / 2) * PW;
  const accordion = (cam, t, u, o = {}) => { const sn = snaps(); S.fill('#2a1c14');
    S.layer(cam, 1, () => { const c = C();
      sn.forEach((cv, i) => { const x = px(i), sk = i % 2 ? -.1 : .1; c.save(); c.translate(x, 540); c.transform(1, sk, 0, 1, 0, 0); c.scale(.97, 1);
        c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(-PW / 2 + 10, -PH / 2 + 16, PW, PH + 6); K.rect(-PW / 2 - 6, -PH / 2 - 6, PW + 12, PH + 12, '#efe6d0', { lift: 0, shadow: 0, key: 'acc' });
        c.drawImage(cv, -PW / 2 + 8, -PH / 2 + 8, PW - 16, PH - 16); if (i % 2) { c.fillStyle = 'rgba(20,10,0,.22)'; c.fillRect(-PW / 2, -PH / 2, PW, PH); } c.restore();
        S.text(PLACES[i][0], x, 540 + PH / 2 + 70, { font: S.font(54, 'type'), col: '#efe6d0' }); S.text(PLACES[i][1], x, 540 + PH / 2 + 130, { font: S.font(30, 'type'), col: '#c9b89a' }); });
      const k = o.arc || 0; if (k > 0) { const pts = ARC.map((v, i) => [px(i), 540 + PH / 2 - 20 - v * (PH + 260)]); c.save(); c.strokeStyle = '#c0281c'; c.lineWidth = 16; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); const n = (pts.length - 1) * k;
        c.moveTo(pts[0][0], pts[0][1]); for (let j = 1; j <= Math.ceil(n); j++) { const f = Math.min(1, n - (j - 1)); c.lineTo(lerp(pts[j - 1][0], pts[j][0], f), lerp(pts[j - 1][1], pts[j][1], f)); } c.stroke();
        for (let j = 0; j <= Math.floor(n); j++) K.ellipse(pts[j][0], pts[j][1], 20, 20, '#c0281c', { lift: 2 }); c.restore(); } }); };
  const CH = ['THE FORESHORE', "THE SHIP'S BOY", 'THE LETTER OF MARQUE', 'THE PEACE', 'THE BLACK FLAG', 'THE ARTICLES', 'NASSAU', 'THE PARDON', 'THE CAPTAIN', 'THE HUNT', 'THE TRIAL', 'EXECUTION DOCK'];
  const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
  // the three next lives, cut from paper
  const longship = () => { K.poly([[-200, 20], [200, 20], [260, -60], [240, -100], [210, -40], [-190, -40], [-240, -110], [-270, -70]], '#7a4a2a', { lift: 6, key: 'lsh' }); K.ellipse(-262, -110, 16, 14, '#7a4a2a', { lift: 3 }); K.poly([[-270, -118], [-250, -128], [-258, -110]], '#c9a25a', { lift: 2, key: 'lsd' });
    for (let i = 0; i < 7; i++) { K.ellipse(-150 + i * 50, -30, 22, 22, ['#c0281c', '#efe6d0', '#3a5a8a'][i % 3], { lift: 3 }); K.ellipse(-150 + i * 50, -30, 6, 6, '#c9a25a', { lift: 1 }); }
    K.rect(-6, -300, 12, 270, '#5a3a22', { lift: 3, key: 'lsm' }); K.poly([[-120, -280], [120, -280], [130, -80], [-130, -80]], '#efe6d0', { lift: 5, key: 'lss' }); for (let i = 0; i < 4; i++) K.poly([[-120 + i * 64, -280], [-88 + i * 64, -280], [-84 + i * 66, -80], [-116 + i * 66, -80]], '#c0281c', { lift: 1, key: 'lsst' + i });
    const c = C(); c.fillStyle = '#3a6a8a'; c.beginPath(); for (let i = 0; i < 9; i++) { c.ellipse(-260 + i * 65, 40, 40, 16, 0, 0, Math.PI); } c.fill(); };
  const legion = () => { K.poly([[-150, -220], [150, -220], [170, 120], [0, 170], [-170, 120]], '#a8241c', { lift: 6, key: 'scut' }); K.rect(-150, -40, 300, 34, '#c9a25a', { lift: 2, key: 'scb' }); K.rect(-17, -220, 34, 380, '#c9a25a', { lift: 2, key: 'scv' }); K.ellipse(0, -24, 40, 40, '#c9a25a', { lift: 4 });
    K.poly([[-90, -250], [90, -250], [110, -330], [0, -380], [-110, -330]], '#b8b0a0', { lift: 6, key: 'helm' }); K.poly([[-130, -380], [130, -380], [110, -430], [-110, -430]], '#c0281c', { lift: 4, key: 'crest' }); K.rect(-100, -270, 30, 60, '#b8b0a0', { lift: 4, key: 'chk1' }); K.rect(70, -270, 30, 60, '#b8b0a0', { lift: 4, key: 'chk2' }); };
  const west = () => { K.ellipse(140, -300, 70, 70, '#f4d890', { lift: 2 }); K.poly([[-300, 80], [-300, -60], [-180, -120], [-60, -70], [60, -140], [200, -90], [300, -120], [300, 80]], '#c8844a', { lift: 4, key: 'mesa' });
    K.rect(-200, -260, 40, 300, '#4a7a3a', { lift: 5, key: 'cac' }); K.rect(-250, -180, 30, 100, '#4a7a3a', { lift: 4, key: 'cacl' }); K.rect(-250, -110, 70, 30, '#4a7a3a', { lift: 4, key: 'cacl2' }); K.rect(-140, -220, 30, 90, '#4a7a3a', { lift: 4, key: 'cacr' }); K.rect(-170, -150, 60, 28, '#4a7a3a', { lift: 4, key: 'cacr2' });
    K.ellipse(90, -20, 170, 34, '#6a4426', { lift: 6 }); K.poly([[20, -30], [160, -30], [150, -130], [90, -150], [30, -130]], '#7a5030', { lift: 6, key: 'hatc' }); K.rect(20, -56, 140, 16, '#3a2414', { lift: 2, key: 'hatb' });
    const c = C(); c.save(); c.translate(-20, 40); c.fillStyle = '#d8b04a'; c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 22 : 50; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); c.fill(); c.restore(); };
  window.SB = [
    // the accordion of places; a red line rises and falls across them
    { id: 'accordion', t0: 0, draw(u, D, t) {
        const tr = T("That's how one life rose and fell"), z0 = 3.25, zW = 1920 / (PW * N + 200);
        const cam = u < 1.6 ? { x: px(0) - 960, y: 0, z: z0 } : u < tr ? S.mv(u - 1.6, tr - 1.6, { x: px(0) - 960, y: 0, z: z0 }, { x: 0, y: 40, z: zW }) : S.mv(u - tr, D - tr, { x: 0, y: 40, z: zW }, { x: 0, y: 20, z: zW * 1.03 });
        accordion(cam, t, u, { arc: ease(seg(u, tr + .2, tr + 4.4)) });
        if (u > tr) S.label('ROSE  ·  AND FELL', 960, 1010, seg(u, tr + 3.6, tr + 4.2), { align: 'center' });
      } },
    // father: 30 years head down, 11 shillings / you kept yours up: a vote, a share, a wife, a son, your name
    { id: 'worth', at: 'Your father kept his head down', tr: 'wipe', draw(u, D, t) {
        const R = rel('Your father kept his head down'), up = R('You kept yours up'), got = R('You got a vote');
        const items = [['A VOTE', R('a vote,')], ['A SHARE', R('a share,')], ['A WIFE', R('a wife,')], ['A SON', R('a son,')], ['YOUR NAME IN LONDON', R('and your name')]];
        const cam = S.mv(u, D, { x: -160, y: 0, z: 1.14 }, { x: 0, y: 0, z: 1.0 }); S.fill('#2a1c14');
        S.layer(cam, 1, () => { const c = C(); K.rect(960, 100, 6, 880, '#5a4a3a', { lift: 0, shadow: 0, key: 'divd' });
          E.ghost(.8, () => K.character(CAST.father, 330, 880, { time: t, scale: 1.0, expr: 'tired', look: [0, .8], headTilt: .28, pose: { sh: [.2, .2], el: [.2, .2] } })); E.jar(640, 880, 1.2, 11);
          S.text('30 YEARS · HEAD DOWN', 480, 180, { font: S.font(40, 'type'), col: '#c9b89a', alpha: seg(u, .3, 1) }); S.text('11 shillings', 480, 980, { font: S.font(56, 'italic'), col: '#e8c8a0', alpha: seg(u, R('eleven shillings'), R('eleven shillings') + .6) });
          if (u > up - .3) { K.character(CAST.tom24, 1180, 880, { time: t, scale: 1.0, turn: .2, expr: 'smug', look: [.3, -.4], headTilt: -.1 }); S.text('HEAD UP', 1440, 180, { font: S.font(40, 'type'), col: '#efe6d0', alpha: seg(u, up, up + .5) }); }
          items.forEach(([nm, at], i) => { const k = seg(u, at, at + .4); if (k <= 0) return; const x = i === 4 ? 1560 : 1430 + (i % 2) * 260, y = 340 + Math.floor(i / 2) * 230; c.save(); c.globalAlpha = k; c.translate(x, y + (1 - ease(k)) * 30); c.scale(1.2, 1.2);
            K.rect(-100, -70, 200, 130, '#efe6d0', { lift: 6, key: 'wc' + i }); c.save(); c.translate(0, -12);
            if (i === 0) { const g = C(); g.save(); g.strokeStyle = '#7a1c14'; g.lineWidth = 12; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-34, 0); g.lineTo(-8, 26); g.lineTo(40, -30); g.stroke(); g.restore(); } else if (i === 1) E.coinPile(0, 30, 8, 12, '#d8b04a'); else if (i === 2) { c.scale(.32, .32); K.head(CAST.mary22, K.EXPR.warm, { time: t }); } else if (i === 3) { c.scale(.32, .32); K.head(CAST.will, K.EXPR.happy, { time: t }); } else S.text('COLE', 0, 10, { font: S.font(40), col: '#2a1a10' });
            c.restore(); S.text(nm, 0, 44, { font: S.font(nm.length > 10 ? 14 : 20, 'type'), col: '#7a1c14' }); c.restore(); }); });
      } },
    // a merry life and a short one — you got both
    { id: 'both', at: 'A merry life and a short one.', tr: 'dip', draw(u, D, t) {
        const R = rel('A merry life and a short one.'), b = R('You got both'), cam = S.mv(u, D, { z: 1.0 }, { z: 1.08 }); S.fill('#1c140e');
        S.layer(cam, 1, () => { S.glow(960, 540, 700, 'rgba(255,200,140,A)', .2, 'screen'); S.text('a merry life', 960, 420, { font: S.font(100, 'italic'), col: '#efe0c0', alpha: seg(u, .2, .8) }); S.text('and a short one', 960, 560, { font: S.font(100, 'italic'), col: '#d8a878', alpha: seg(u, 1.2, 1.8) }); });
        S.stamp('BOTH', 1400, 760, seg(u, b + .2, b + .6), { rot: -.08, size: 90 });
      } },
    // the average pirate: 27. Most never got older. Neither did you.
    { id: 'age', at: 'The average pirate of your time', tr: 'wipe', draw(u, D, t) {
        const R = rel('The average pirate of your time'), most = R('Most of them never got'), nei = R('Neither did you'), cam = S.mv(u, D, { z: 1.0 }, { z: 1.1 }); S.fill('#2a1c14');
        S.layer(cam, 1, () => { const c = C(); for (let i = 0; i < 40; i++) { const k = seg(u, .3 + i * .03, .6 + i * .03); if (k <= 0) continue; const x = 160 + (i % 10) * 180, y = 620 + Math.floor(i / 10) * 110, fade = u > most ? .25 + .75 * (i % 7 === 3 ? 1 : 0) : 1; c.save(); c.globalAlpha = k * fade; c.translate(x, y); c.scale(.32, .32); K.head(E_person(12900 + i, { kind: 'pirate' }), K.EXPR.neutral, { time: t + i }); c.restore(); }
          S.text('27', 960, 330, { font: S.font(260), col: '#efe0c0', alpha: seg(u, .2, .8) }); S.text('THE AVERAGE PIRATE', 960, 480, { font: S.font(34, 'type'), col: '#c9b89a', alpha: seg(u, .4, 1) });
          if (u > nei) { c.save(); c.globalAlpha = seg(u, nei, nei + .6); c.fillStyle = 'rgba(20,14,10,.75)'; c.fillRect(0, 0, 1920, 1080); c.translate(960, 560); c.scale(2.6, 2.6); K.head(CAST.tom26, K.EXPR.tired, { time: t, look: [0, .2] }); c.restore(); S.text('THOMAS COLE  ·  1696 – 1723  ·  27', 960, 940, { font: S.font(40, 'type'), col: '#efe0c0', alpha: seg(u, nei + .6, nei + 1.2) }); } });
      } },
    // …and that was the life you were born into
    { id: 'born', at: '…and that was the life', tr: 'dip', draw(u, D, t) {
        const cam = S.mv(u, D, { x: 40, y: 40, z: 2.0 }, { x: 0, y: -40, z: 1.0 });
        E.thames(cam, t, { pal: 'thames', tide: .1, stairsX: 240, front: () => K.character(tomKid, 900, 1060, { time: t, scale: 1.2, turn: .2, expr: 'grin', look: [.3, -.3] }) });
        const k = seg(u, 1.2, 2.2); if (k > 0) { const c = C(); c.save(); c.fillStyle = `rgba(14,10,8,${.55 * k})`; c.fillRect(0, 0, 1920, 1080); c.globalAlpha = k; c.translate(960, 250); const s = lerp(1.1, 1, ease(k)); c.scale(s, s);
          S.text('BORN INTO', 0, 0, { font: S.font(150), col: '#efe6d0' }); c.fillStyle = '#c0281c'; c.fillRect(-300, 80, 600, 10); c.restore(); }
      } },
    // at which chapter would you have taken the pardon?
    { id: 'chapters', at: 'If you made it to the end', tr: 'wipe', draw(u, D, t) {
        const tq = T('at which chapter') - T('If you made it to the end') + .15;
        S.fill('#2a1c14'); S.layer(S.mv(u, D, { z: 1.0 }, { z: 1.05 }), 1, () => { CH.forEach((nm, i) => { const col = i % 4, row = Math.floor(i / 4), x = 330 + col * 420, y = 250 + row * 270, k = seg(u, .1 + i * .1, .5 + i * .1); if (k <= 0) return;
          const c = C(); c.save(); c.globalAlpha = Math.min(1, k * 2); c.translate(x, y + (1 - ease(k)) * 40); c.rotate(((i * 29) % 7 - 3) * .012); K.rect(-180, -105, 360, 210, '#f2ead6', { lift: 6, key: 'chc' }); S.text('CHAPTER ' + ROMAN[i], 0, -60, { font: S.font(22, 'type'), col: '#5a4a3a' }); S.text(nm, 0, -4, { font: S.font(nm.length > 16 ? 25 : nm.length > 14 ? 28 : nm.length > 11 ? 34 : 40), col: '#a8241c' });
            c.fillStyle = 'rgba(60,50,40,.35)'; for (let j = 0; j < 3; j++) c.fillRect(-140, 40 + j * 20, 280 - j * 40, 7); c.restore(); });
          const order = [7, 3, 6, 9, 4, 8, 10], sel = order[Math.floor((t * 1.4) % order.length)], k = seg(u, tq, tq + .5); if (k > 0) { const [x, y] = [330 + (sel % 4) * 420, 250 + Math.floor(sel / 4) * 270]; const c = C(); c.save(); c.globalAlpha = k; c.strokeStyle = '#c0281c'; c.lineWidth = 8; c.strokeRect(x - 192, y - 117, 384, 234); c.restore(); } });
        S.label('WHERE WOULD YOU HAVE TAKEN THE PARDON?', 960, 1010, seg(u, tq, tq + .6), { align: 'center' }); S.label('TELL ME IN THE COMMENTS', 70, 106, seg(u, .3, 1));
      } },
    // choose where you're born next
    { id: 'next', at: "And choose where you're born next", tr: 'wipe', draw(u, D, t) {
        const t0 = T("And choose where you're born next"), ta = [T('a Viking longship'), T('a Roman legion'), T('or the Wild West?')].map(x => x - t0 + .15);
        S.fill('#2a1c14'); S.layer(S.mv(u, D, { z: 1.0 }, { z: 1.04 }), 1, () => { [['A VIKING LONGSHIP', '#c9d8e0', longship], ['A ROMAN LEGION', '#e8d8b0', legion], ['THE WILD WEST', '#f0d8b0', west]].forEach(([nm, bg, fn], i) => {
          const k = seg(u, ta[i] - .2, ta[i] + .4), x = 380 + i * 580; if (k <= 0) return; const bob = Math.sin(t * 2 + i) * 6; const c = C(); c.save(); c.translate(x, 560 + (1 - ease(k)) * 300 + bob); c.rotate((i - 1) * .03 * ease(k));
          K.rect(-250, -330, 500, 660, '#efe6d0', { lift: 12, key: 'ncard' }); K.rect(-226, -306, 452, 480, bg, { lift: 0, shadow: 0, key: 'ncbg' + i }); c.save(); c.beginPath(); c.rect(-226, -306, 452, 480); c.clip(); c.translate(0, 60); c.scale(.72, .72); fn(); c.restore();
          S.text(nm, 0, 250, { font: S.font(38), col: '#a8241c' }); S.text('SO YOU WERE BORN…', 0, 210, { font: S.font(20, 'type'), col: '#5a4a3a' }); c.restore(); }); });
        S.label('WHERE ARE YOU BORN NEXT?', 70, 106, seg(u, .2, .8)); S.label('VOTE IN THE COMMENTS', 960, 1010, seg(u, ta[2] + 1, ta[2] + 1.6), { align: 'center' });
      } },
  ];
})();
