// CHAPTER XI — THE DEAL (1957–1958)
(function () {
  const G0 = 900, T = S.T, C = () => K.ctx();
  const rel = (a, b) => T(a) - T(b);
  const N = CAST.nino51, NH = CAST.nino51h;
  const boss = (seed, coat) => S.person(seed, { female: false, age: 50 + seed % 15, extra: { outfit: 'suit', coat, hat: 'fedora', hatCol: '#2a2a30' } });
  const gunFn = () => K.poly([[-10, -16], [90, -16], [90, 4], [10, 4], [0, 30], [-24, 30], [-16, 4], [-10, 4]], '#1e1e22', { lift: 3, key: 'hgun' });
  window.SB = [
    { id: 'card', t0: 0, draw(u, D, t) { E.chapterCard(u, t, { kicker: 'CHAPTER ELEVEN', title: 'THE DEAL', titleSize: 130, year: '1957', oldRank: 'BOSS', rank: 'INFORMANT',
        pic: () => { C().save(); C().translate(0, 160); C().scale(1.3, 1.3); K.head(NH, K.EXPR.worried, { time: t }); C().restore(); } }); } },
    // orders vs names
    { id: 'names', at: 'A boss gives orders', tr: 'wipe', draw(u, D, t) {
        const tn = rel('An informant gives names', 'A boss gives orders');
        S.fill('#2a221c'); S.layer(S.mv(u, D, { z: 1.0 }, { z: 1.1 }), 1, () => {
          if (u < tn) { K.character(N, 960, 1300, { time: t, expr: 'cold', turn: 0, scale: 1.75, look: [0, 0], pose: { sh: [.2, 1.6], el: [.2, 0] } }); return; }
          const c = C(); c.save(); c.translate(960, 540); c.rotate(-.02); K.rect(-420, -440, 840, 900, '#f4ecd8', { lift: 10, key: 'nmp' }); const names = ['GENOVESE, V.', 'LOMBARDO, J.', 'ESPOSITO, A.', 'RUSSO, P.', 'CARUSO, M.', 'BIANCHI, T.', 'GRECO, F.', 'MARINO, S.'];
          names.forEach((nm, i) => { const k = seg(u, tn + .2 + i * .25, tn + .5 + i * .25); if (k <= 0) return; c.save(); c.font = S.font(44, 'type'); c.fillStyle = '#1b1410'; c.textAlign = 'left'; c.fillText(nm.slice(0, Math.ceil(k * nm.length)), -340, -330 + i * 92); c.restore(); }); c.restore(); });
        S.label(u < tn ? 'A BOSS: ORDERS' : 'AN INFORMANT: NAMES', 70, 106, u < tn ? seg(u, .2, .8) : seg(u, tn, tn + .6));
      } },
    // Apalachin
    { id: 'apalachin', at: 'On November 14th, 1957', tr: 'dip', draw(u, D, t) {
        const t0 = T('On November 14th'), th = T('Around a hundred men') - t0;
        if (u < th - .1) { E.farmhouse(S.mv(u, th, { x: 0, y: -40, z: 1.0 }, { x: 0, y: 40, z: 1.12 }), t, { cars: 5 });
          S.label('APALACHIN, N.Y.', 70, 106, seg(u, .3, 1)); S.label('NOVEMBER 14, 1957', 70, 190, seg(u, .8, 1.5)); return; }
        E.usmap(S.mv(u - th, D - th, { z: 1.0 }, { z: 1.06 }), t, u, { at: th + .2 }); S.label('~100 MEN', 70, 106, seg(u, th, th + .6));
      } },
    // the trooper and the roadblock
    { id: 'trooper', at: 'A local state trooper notices', tr: 'wipe', draw(u, D, t) {
        const tr = rel('He sets up a roadblock', 'A local state trooper notices');
        if (u < tr - .1) { E.farmhouse(S.mv(u, tr, { x: -300, y: 200, z: 1.6 }, { x: -100, y: 200, z: 1.6 }), t, { cars: 5, plates: true, front: () => K.character(CAST.trooper, lerp(200, 520, seg(u, 0, tr)), 1150, { time: t, expr: 'worried', turn: .5, scale: 1.05, look: [1, .3], pose: { sh: [.6, .9], el: [-1.4, -1.6] }, hold: [() => K.rect(-30, -40, 60, 80, '#efe6d0', { lift: 3, key: 'tpad' }), null] }) });
          S.label('OUT-OF-STATE PLATES', 70, 106, seg(u, .8, 1.5)); return; }
        const v = u - tr; E.woods(S.mv(v, D - tr, { x: 0, y: 0, z: 1.0 }, { x: 0, y: 0, z: 1.05 }), t, { front: () => { K.poly([[-800, 980], [2800, 980], [2800, 1300], [-800, 1300]], '#5a4a3a', { lift: 2, key: 'road' }); E.roadblock(960, 1000, 1.1); E.sedan(1600, 1010, t, { sc: .75 }); K.character(CAST.trooper, 700, 1030, { time: t, expr: 'cold', turn: .3, scale: 1.05, look: [1, 0], pose: { sh: [.2, 2.4], el: [.2, -.2] } }); } });
        S.label('ROADBLOCK', 70, 106, seg(v, .2, .8));
      } },
    // running through the woods in silk suits
    { id: 'woods', at: 'You will remember it for the rest of your life', tr: 'wipe', draw(u, D, t) {
        const t0 = T('You will remember it'), tf = T('Fifty-eight of them') - t0;
        if (u < tf - .1) { const cam = S.mv(u, tf, { x: -300, y: 0, z: 1.05 }, { x: 600, y: 0, z: 1.05 });
          E.woods(cam, t, { front: () => { const cols = ['#2a2a30', '#3a3030', '#e8e0cc', '#2e3034', '#4a4038', '#3a3a46'];
            for (let i = 0; i < 6; i++) { const x = -300 + i * 330 + u * 95 + Math.sin(i * 3) * 60, th = ((t * .7 + i * .37) % 1); C().save(); C().translate(x - 80 - th * 300, 860 - Math.sin(th * Math.PI) * 120 + th * 160); C().rotate(th * 9); C().globalAlpha = 1 - seg(th, .8, 1); if (i % 2) gunFn(); else E.bill(0, 0, 0, .5); C().restore(); }
            for (let i = 0; i < 6; i++) { const x = -300 + i * 330 + u * 95 + Math.sin(i * 3) * 60; const ch = boss(1500 + i, cols[i]); K.character(ch, x, 1010 + (i % 2) * 40, { time: t, expr: ['scared', 'shocked', 'scared', 'worried', 'shocked', 'scared'][i], turn: .5, scale: .95, look: [-1, 0], pose: { legs: 'walk', phase: t * 9 + i * 2, sh: [.4 + Math.sin(t * 9 + i) * .4, .4 - Math.sin(t * 9 + i) * .4], el: [.2, .2] } });
}
            K.character(NH, 620 + u * 95, 1090, { time: t, expr: 'shocked', turn: .5, scale: 1.1, look: [-1, 0], pose: { legs: 'walk', phase: t * 9, sh: [.4 + Math.sin(t * 9) * .4, .4 - Math.sin(t * 9) * .4], el: [.2, .2] } }); } });
          S.label('SILK SUITS · CITY SHOES', 70, 106, seg(u, 2.5, 3.3)); return; }
        const v = u - tf; S.fill('#2a221c'); S.layer(S.mv(v, D - tf, { z: 1.0 }, { z: 1.08 }), 1, () => { const c = C(); c.save(); c.translate(960, 540); c.rotate(.02); K.rect(-380, -460, 760, 920, '#f4ecd8', { lift: 10, key: 'tnb' }); c.strokeStyle = 'rgba(80,110,160,.35)'; c.lineWidth = 2; for (let i = 0; i < 18; i++) { c.beginPath(); c.moveTo(-360, -380 + i * 46); c.lineTo(360, -380 + i * 46); c.stroke(); }
          const n = Math.floor(lerp(0, 58, seg(v, 0, D - tf - .8))); for (let i = 0; i < Math.min(n, 17); i++) { c.fillStyle = '#2a3a6a'; c.font = 'italic 30px Georgia, serif'; c.textAlign = 'left'; c.fillText((n > 17 ? n - 17 + i + 1 : i + 1) + '. ' + ['V. G.', 'C. G.', 'J. B.', 'P. C.', 'F. S.', 'J. P.', 'S. T.', 'R. B.', 'C. M.'][i % 9] + ' — ' + ['NEW YORK', 'BUFFALO', 'FLORIDA', 'CLEVELAND', 'CALIF.'][i % 5], -330, -346 + i * 46); } c.restore(); S.stamp(n + ' NAMES', 1500, 820, seg(v, .2, .6), { size: 60 }); });
      } },
    // the FBI: the Mafia doesn't exist
    { id: 'fbi', at: 'For decades, the head of the FBI', tr: 'wipe', draw(u, D, t) {
        const ta = rel('After Apalachin', 'For decades, the head of the FBI');
        const cam = S.mv(u, D, { x: 0, y: -60, z: 1.15 }, { x: 0, y: 40, z: 1.35 });
        S.fill('#2a2420'); S.layer(cam, .7, () => { S.wallpaper(['#3e4a44', '#3a443e'], 90); K.rect(1300, 120, 360, 460, '#c9a25a', { lift: 6, key: 'fbif' }); K.ellipse(1480, 350, 140, 140, '#1f3a6a', { lift: 2 }); S.text('F B I', 1480, 365, { font: S.font(60), col: '#c9a25a' }); });
        S.layer(cam, 1, () => { K.character(CAST.fbi, 840, 980, { time: t, expr: u > ta ? 'angry' : 'smug', turn: 0, scale: 1.15, look: u > ta ? [.6, .4] : [0, 0], talk: u < ta - .5 ? Math.abs(Math.sin(t * 8)) * .4 : 0 }); K.rect(200, 760, 1520, 60, '#4a2e1c', { lift: 10, key: 'fbid' }); K.rect(240, 820, 1440, 300, '#3a2214', { lift: 6, key: 'fbid2' });
          E.flipSign(960, 720, seg(u, ta + .2, ta + 1.2), 'THE MAFIA DOES NOT EXIST', 'APALACHIN · 58 NAMES'); });
      } },
    // Joey: the driver; the trunk; his name on the car
    { id: 'joey', at: 'Joey was your driver that day', tr: 'wipe', draw(u, D, t) {
        const t0 = T('Joey was your driver'), tc = T('You told him to stay in college') - t0, tl = T('He didn\'t listen') - t0, tw = T('He was twenty-three') - t0, tt = T('In the trunk of your car') - t0, th = T('two kilos of heroin') - t0, ts = T('Somebody in your family') - t0, tn = T('The car is in your son\'s name') - t0;
        if (u < tt - .1) { const cam = u < tw ? S.mv(u, tw, { x: 250, y: 200, z: 1.8 }, { x: 260, y: 210, z: 1.95 }) : S.mv(u - tw, tt - tw, { x: 0, y: -20, z: 1.15 }, { x: 0, y: -40, z: 1.25 });
          E.farmhouse(cam, t, { cars: 0, front: () => { E.sedan(1150, 1000, t, { sc: 1.1 }); C().save(); C().beginPath(); C().rect(1150 - 10 * 1.1, 1000 - 260 * 1.1, 140 * 1.1, 90 * 1.1); if (u < tw) { C().clip(); C().translate(1216, 800); C().scale(.62, .62); K.head(CAST.joey23, K.EXPR[u > tl ? 'smug' : 'happy'], { time: t, turn: .4 }); } C().restore();
            if (u > tw) { K.character(CAST.joey23, 700, 1060, { time: t, expr: 'smug', turn: .35, scale: 1.05, look: [.4, 0] }); K.character(NH, 420, 1060, { time: t, expr: 'worried', turn: .4, scale: 1.08, look: [1, 0] }); } } });
          if (u < tc) S.label('JOEY, 23 · THE DRIVER', 70, 106, seg(u, .2, .9)); else if (u < tw) S.label(u > tl ? 'HE DIDN\'T LISTEN' : '“STAY IN COLLEGE”', 70, 106, u > tl ? seg(u, tl, tl + .5) : seg(u, tc, tc + .5)); else S.label('HE WANTED TO BE YOU', 70, 106, seg(u, tw, tw + .6)); return; }
        const v = u - tt; S.fill('#1a1614'); const cam = u < tn ? S.mv(v, tn - tt, { x: 0, y: 0, z: 1.0 }, { x: 0, y: 40, z: 1.12 }) : S.mv(u - tn, D - tn, { x: 0, y: 0, z: 1.0 }, { x: 0, y: 0, z: 1.06 });
        S.layer(cam, 1, () => { if (u < tn) { K.rect(260, 200, 1400, 760, '#141418', { lift: 10, key: 'trnk' }); K.rect(300, 260, 1320, 640, '#3a2e26', { lift: 0, shadow: 0, key: 'trnk2' }); K.poly([[260, 200], [1660, 200], [1560, 60], [360, 60]], '#1e1e24', { lift: 8, key: 'trlid' });
            const k1 = seg(u, th, th + .5), k2 = seg(u, th + .4, th + .9); if (k1 > 0) E.brick(800, 600 - (1 - k1) * 40, 1.6, -.05); if (k2 > 0) E.brick(1140, 640 - (1 - k2) * 40, 1.6, .06);
            if (u > ts) S.stamp('BEHIND YOUR BACK', 960, 300, seg(u, ts + .2, ts + .7), { size: 56 }); }
          else { const c = C(); c.save(); c.translate(960, 540); c.rotate(-.03); K.rect(-460, -280, 920, 560, '#efe8d6', { lift: 10, key: 'reg' }); S.text('STATE OF NEW YORK · MOTOR VEHICLE REGISTRATION', 0, -220, { font: S.font(28, 'type'), col: '#3a2a1a' }); S.text('1957 CADILLAC · BLACK', -40, -100, { font: S.font(34, 'type'), col: '#3a2a1a' }); S.text('OWNER:', -260, 40, { font: S.font(40, 'type'), col: '#3a2a1a' }); S.text('JOSEPH FERRANTE', 110, 40, { font: S.font(52, 'type'), col: '#1b1410' }); K.line([[-120, 80], [lerp(-120, 360, seg(u, tn + .3, tn + 1)), 80]], '#a8241c', 8); c.restore(); } });
        if (u > th && u < tn) S.label('2 KILOS OF HEROIN', 70, 106, seg(u, th, th + .6)); if (u > tn) S.label('YOUR SON\'S NAME', 70, 106, seg(u, tn, tn + .6));
      } },
    // the room with no windows
    { id: 'room', at: 'A month later, two federal prosecutors', tr: 'dip', draw(u, D, t) {
        const t0 = T('A month later'), ti = T('They\'re interested in you') - t0, tw = T('Twenty years for your son') - t0, te = T('Or you tell us everything') - t0, tn = T('Every name.') - t0, tv = T('Every envelope.') - t0, tr = T('Every route.') - t0, tre = T('In return:') - t0;
        const cam = u < tw ? S.mv(u, tw, { x: 0, y: -40, z: 1.0 }, { x: 0, y: -60, z: 1.12 }) : u < tre ? S.mv(u - tw, tre - tw, { x: -300, y: -60, z: 1.7 }, { x: -300, y: -70, z: 1.85 }) : S.mv(u - tre, D - tre, { x: 340, y: -60, z: 1.7 }, { x: 340, y: -70, z: 1.85 });
        E.interrogation(cam, t, { behind: () => { K.character(CAST.pros1, 520, 1000, { time: t, expr: 'cold', turn: .5, scale: 1.2, look: [1, 0], talk: u > tw && u < tre ? Math.abs(Math.sin(t * 9)) * .5 : 0, pose: { sh: [.8, .8], el: [-1.5, -1.5] } }); K.character(CAST.pros2, 780, 1000, { time: t, expr: 'smug', turn: .5, scale: 1.2, look: [1, 0], pose: { sh: [.8, .8], el: [-1.5, -1.5] } });
            K.character({ ...N, hat: null }, 1320, 1000, { time: t, expr: u > tw ? 'worried' : 'cold', turn: -.4, scale: 1.25, look: [-1, .1], pose: { sh: [.7, .7], el: [-1.6, -1.6] } }); },
          table: () => { const k = seg(u, tw + .3, tw + 1); if (k > 0) { C().save(); C().globalAlpha = k; K.rect(600, 680, 240, 40, '#efe6d0', { lift: 3, key: 'p20' }); S.text('20 YEARS', 720, 702, { font: S.font(26, 'type'), col: '#a8241c' }); C().restore(); } } });
        S.label('NO WINDOWS', 70, 106, seg(u, .3, 1) * (u < ti ? 1 : 0)); if (u > ti && u < tw) S.label('INTERESTED IN YOU', 70, 106, seg(u, ti, ti + .5));
        if (u > te && u < tre) [['EVERY NAME', tn], ['EVERY ENVELOPE', tv], ['EVERY ROUTE', tr]].forEach(([s, a], i) => S.label(s, 70, 106 + i * 84, seg(u, a, a + .4)));
        if (u > tre) ['NO CHARGES · YOU', 'NO CHARGES · JOEY', 'A NEW LIFE'].forEach((s, i) => S.label(s, 1850, 106 + i * 84, seg(u, tre + .6 + i * 1.2, tre + 1.1 + i * 1.2), { align: 'right' }));
      } },
    // memories: the detective, the burning saint, Joey, yourself
    { id: 'memory', at: 'You think about the detective in 1923', tr: 'wipe', draw(u, D, t) {
        const t0 = T('You think about the detective in 1923'), ts = T('You think about the saint burning') - t0, tw = T('So may my soul burn') - t0, tj = T('Then you think about Joey') - t0, ty = T('And, if you\'re honest') - t0;
        const desat = () => { const c = C(); c.save(); c.globalCompositeOperation = 'saturation'; c.fillStyle = 'rgba(128,128,128,.85)'; c.fillRect(0, 0, 1920, 1080); c.restore(); };
        if (u < ts - .1) { E.interrogation(S.mv(u, ts, { x: 330, y: -40, z: 1.8 }, { x: 330, y: -50, z: 2.0 }), t, { clock: 7, behind: () => K.character({ ...CAST.nino17, hat: null }, 1290, 1000, { time: t, expr: 'cold', turn: -.4, scale: 1.25, look: [-1, .1], pose: { sh: [.7, .7], el: [-1.6, -1.6] } }) }); desat(); S.label('1923 · NOT A WORD', 70, 106, seg(u, .2, .8)); return; }
        if (u < tj - .1) { const v = u - ts; S.fill('#0e0806'); S.layer(S.mv(v, tj - ts, { z: 1.1 }, { z: 1.3 }), 1, () => { E.saintCard(960, 560, 1.2, -.05, t, { burn: seg(v, 0, tj - ts) * .8, blood: 1 }); E.flame(960, 660 - 260 * seg(v, 0, tj - ts) * .8, 160, t, 1); }); S.glow(960, 600, 900, 'rgba(255,140,50,A)', .6, 'screen'); desat();
          if (u > tw) S.label('“SO MAY MY SOUL BURN…”', 960, 1010, seg(u, tw, tw + .6), { align: 'center' }); return; }
        const v = u - tj; S.fill('#1a1614'); S.layer(S.mv(v, D - tj, { z: 1.0 }, { z: 1.12 }), 1, () => { const sp = ease(seg(u, ty - .3, ty + .6));
          C().save(); C().translate(lerp(960, 620, sp), 560); C().scale(2.2, 2.2); K.head({ ...CAST.joey23 }, K.EXPR.worried, { time: t, turn: .2 }); C().restore();
          if (sp > 0) { C().save(); C().globalAlpha = sp; C().translate(1300, 560); C().scale(2.2, 2.2); K.head({ ...N, hat: null }, K.EXPR.tired, { time: t, turn: -.2 }); C().restore(); } });
        S.label(u > ty ? 'AND YOURSELF' : 'JOEY', 70, 106, u > ty ? seg(u, ty, ty + .6) : seg(v, .2, .8));
      } },
    // you talk: eleven days of paper
    { id: 'talk', at: '[pause] [heavy] You talk', tr: 'flash', draw(u, D, t) {
        const t0 = T('[pause] [heavy] You talk'), te = T('For eleven days') - t0, tp = T('The prosecutors have to send out') - t0;
        const day = Math.max(1, Math.min(11, Math.ceil(lerp(0, 11, seg(u, te, D - .4)))));
        E.interrogation(S.mv(u, D, { x: 0, y: -40, z: 1.15 }, { x: 0, y: 20, z: 1.0 }), t, { behind: () => { K.character(CAST.pros1, 520, 1000, { time: t, expr: 'shocked', turn: .5, scale: 1.2, look: [.6, .3], pose: { sh: [.8, .8], el: [-1.5, -1.5] } }); K.character({ ...N, hat: null }, 1320, 1000, { time: t, expr: 'tired', turn: -.4, scale: 1.25, look: [-1, .1], talk: Math.abs(Math.sin(t * 8)) * .45, pose: { sh: [.7, .7], el: [-1.6, -1.6] } }); },
          table: () => { const n = Math.floor(lerp(1, 40, seg(u, te, D))); for (let i = 0; i < n; i++) K.rect(820 + (i % 3) * 6 - 3, 690 - i * 9, 260, 10, i % 2 ? '#efe6d0' : '#e6dcc4', { lift: 2, key: 'pp' + (i % 2) }); } });
        S.label('“YOU TALK.”', 70, 106, seg(u, .1, .5)); S.label('DAY ' + day, 1850, 106, seg(u, te, te + .4), { align: 'right' }); if (u > tp) S.label('MORE PAPER', 70, 190, seg(u, tp, tp + .5));
      } },
    // 22 indictments; Joe; Atlanta; the empty seat
    { id: 'indict', at: 'The next year, twenty-two men are indicted', tr: 'wipe', draw(u, D, t) {
        const t0 = T('The next year, twenty-two'), tj = T('And Joe Lombardo') - t0, ta = T('He gets fifteen years') - t0, ts = T('At the sentencing') - t0, tn = T('You aren\'t there') - t0;
        if (u < ts - .1) { S.fill('#2a221c'); const jx = 960, jy = 560; const cam = u < tj ? S.mv(u, tj, { z: 1.0 }, { z: 1.05 }) : S.mv(u - tj, ts - tj, { x: 0, y: 0, z: 1.05 }, { x: 132, y: 150, z: 2.2 }, K.ease);
          S.layer(cam, 1, () => { for (let i = 0; i < 22; i++) { const col = i % 6, row = Math.floor(i / 6); const x = 300 + col * 264, y = 190 + row * 250 + (i === 22 ? 0 : 0); const isJoe = i === 15; const px = isJoe ? jx : x, py = isJoe ? jy : y; const k = seg(u, .2 + i * .08, .5 + i * .08); if (k <= 0) continue;
            const c = C(); c.save(); c.globalAlpha = Math.min(1, k * 2); c.translate(x, y); c.rotate(((i * 37) % 9 - 4) * .01); K.rect(-100, -110, 200, 210, '#f4ecd8', { lift: 6, key: 'mug' }); c.save(); c.beginPath(); c.rect(-86, -96, 172, 150); c.clip(); c.translate(0, -10); c.scale(.9, .9); K.head(isJoe ? CAST.joe50 : S.person(1600 + i, { female: false, age: 40 + i % 20 }), K.EXPR[isJoe ? 'cold' : 'neutral'], { time: t }); c.restore(); S.text(isJoe ? 'LOMBARDO, J.' : 'No. ' + (2201 + i), 0, 80, { font: S.font(20, 'type'), col: '#2a2018' }); c.restore(); }
            if (u > ta) S.stamp('15 YEARS · ATLANTA', 1092, 760, seg(u, ta + .2, ta + .7), { size: 34 }); });
          S.label('22 INDICTED', 70, 106, seg(u, .3, 1)); return; }
        const v = u - ts; E.court(S.mv(v, D - ts, { x: 200, y: 40, z: 1.25 }, { x: 260, y: 20, z: 1.4 }), t, { judge: true, front: () => {
          for (let i = 0; i < 4; i++) { const x = 300 + i * 260; if (i === 2) { S.glow(x, 1000, 200, 'rgba(255,230,170,A)', .5 * seg(u, tn, tn + .8), 'screen'); continue; } K.character(S.person(1700 + i, { age: 40 + i * 5 }), x, 1200, { time: t, expr: 'neutral', turn: .2, scale: .9, look: [0, -.2] }); } K.rect(100, 1080, 1000, 40, '#5a3a24', { lift: 6, key: 'gbench' });
          K.character(CAST.joe50, 1500, 1080, { time: t, expr: u > tn ? 'cold' : 'worried', turn: -.6 * ease(seg(v, .2, 1)), scale: 1.05, look: [-1, 0] }); } });
        if (u > tn) S.label('YOU AREN\'T THERE', 70, 106, seg(u, tn, tn + .6)); else S.label('HE LOOKS FOR YOU', 70, 106, seg(v, .4, 1));
      } },
    // leaving New York at night; Anna stays
    { id: 'leave', at: 'You and Lucia leave New York at night', tr: 'dip', draw(u, D, t) {
        const t0 = T('You and Lucia leave'), tj = T('Joey comes with you') - t0, ta = T('Anna refuses') - t0, tq = T('She\'s twenty') - t0, tn = T('You never see her again') - t0;
        const cam = u < ta ? S.mv(u, ta, { x: 100, y: 0, z: 1.05 }, { x: 160, y: 0, z: 1.1 }) : u < tn ? S.mv(u - ta, tn - ta, { x: 310, y: 100, z: 1.7 }, { x: 310, y: 90, z: 1.8 }) : S.mv(u - tn, D - tn, { x: 0, y: 0, z: 1.05 }, { x: 0, y: 0, z: 1.0 });
        E.house(cam, t, {});
        const c = C(); c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(40,50,90,.72)'; c.fillRect(0, 0, 1920, 1080); c.restore();
        S.layer(cam, 1, () => { S.glow(1270, 700, 260, 'rgba(255,220,150,A)', .8, 'screen'); K.rect(1200, 640, 140, 240, '#f3d9a0', { lift: 1, key: 'hsdo' });
          K.character(CAST.anna20, 1270, 900, { time: t, expr: u > tq ? 'crying' : 'angry', turn: -.3, scale: .95, look: [-1, .1], talk: u > tq && u < tn ? Math.abs(Math.sin(t * 9)) * .45 : 0 });
          const go = seg(u, tn + .3, D); C().save(); C().translate(lerp(0, 1400, ease(go)), 0); E.sedan(1500 - 760, 1060, t, { sc: .95 }); C().restore();
          if (go <= 0) { K.character(CAST.lucia48, 520, 1060, { time: t, expr: 'sad', turn: .3, scale: 1.0, look: [1, -.2] }); E.suitcase(640, 1070, .7, '#6a4a2a');
            K.character({ ...NH }, 860, 1060, { time: t, expr: 'sad', turn: .4, scale: 1.05, look: [1, -.2] }); E.suitcase(980, 1070, .7, '#4a5a6a'); if (u > tj - .3) K.character(CAST.joey23, 300, 1060, { time: t, expr: 'sad', turn: .3, scale: 1.02, look: [1, -.2] }); } });
        S.label('A GOVERNMENT CAR · TWO SUITCASES', 70, 106, seg(u, .3, 1)); if (u > ta && u < tn) S.label('ANNA REFUSES', 70, 190, seg(u, ta, ta + .5)); if (u > tn) S.label('YOU NEVER SEE HER AGAIN', 960, 1010, seg(u, tn, tn + .8), { align: 'center' });
      } },
    // the rhyme: one suitcase in, two suitcases out
    { id: 'rhyme', at: 'Your father came to America', tr: 'wipe', draw(u, D, t) {
        const tl = rel('You leave it with two suitcases', 'Your father came to America'), tn = rel('There will be no more names', 'Your father came to America');
        const split = ease(seg(u, tl - .4, tl + .6));
        C().save(); C().beginPath(); C().rect(0, 0, lerp(1920, 960, split), 1080); C().clip(); E.ellis({ x: lerp(274, 710, split), y: 0, z: 1.1 }, t, { walk: .85 }); C().save(); C().globalCompositeOperation = 'saturation'; C().fillStyle = 'rgba(128,128,128,.6)'; C().fillRect(0, 0, 1920, 1080); C().restore(); C().restore();
        if (split > 0) { C().save(); C().beginPath(); C().rect(lerp(1920, 960, split), 0, 1920, 1080); C().clip(); E.night({ x: -300, y: 0, z: 1 }); S.layer({ x: 300, y: 0, z: 1 }, 1, () => { K.rect(-400, 900, 3000, 400, '#1a1a22', { lift: 3, key: 'nrd' }); E.sedan(1100, 1000, t, { sc: .95 }); K.character(NH, 1500, 1000, { time: t, expr: 'tired', turn: -.3, scale: 1.05, look: [-1, .2] }); E.suitcase(1360, 1010, .7, '#6a4a2a'); E.suitcase(1660, 1010, .7, '#4a5a6a'); }); C().restore();
          K.line([[960, 0], [960, 1080]], '#1b1410', 8); }
        S.label('1904 · ONE SUITCASE', 70, 106, seg(u, .3, 1)); if (split > .5) S.label('1958 · TWO SUITCASES', 1850, 106, seg(u, tl, tl + .6), { align: 'right' });
        if (u > tn) S.label('NO MORE NAMES AFTER THIS ONE', 960, 1010, seg(u, tn, tn + .8), { align: 'center' });
      } },
  ];
})();
