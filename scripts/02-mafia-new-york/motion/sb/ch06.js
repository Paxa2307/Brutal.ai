// CHAPTER VI — THE WAR (1930–31)
(function () {
  const G0 = 900, T = S.T, C = () => K.ctx();
  const rel = (a, b) => T(a) - T(b);
  const N = CAST.nino24, NB = { ...CAST.nino24, hat: null };
  const waiter = (seed) => S.person(seed, { female: false, extra: { outfit: 'suit', coat: '#efe8da', tie: '#1a1a1a', shirt: '#ffffff', trousers: '#1a1a1a', hat: null } });
  const cards = () => { K.rect(-36, -30, 50, 70, '#f8f4ea', { lift: 3, key: 'hc1' }); K.rect(-20, -36, 50, 70, '#f8f4ea', { lift: 3, key: 'hc2' }); };
  window.SB = [
    { id: 'card', t0: 0, draw(u, D, t) { E.chapterCard(u, t, { kicker: 'CHAPTER SIX', title: 'THE WAR', titleSize: 160, year: '1930', oldRank: 'MADE MAN', rank: 'SOLDIER',
        pic: () => { C().save(); C().translate(0, 160); C().scale(1.3, 1.3); K.head(NB, K.EXPR.cold, { time: t }); C().restore(); } }); } },
    // orders: take one, push the others away
    { id: 'orders', at: 'A soldier takes orders', tr: 'wipe', draw(u, D, t) {
        const td = rel('A soldier at war decides', 'A soldier takes orders');
        S.fill('#2a1e18'); S.layer(S.mv(u, D, { z: 1.0 }, { z: 1.1 }), 1, () => { K.rect(140, 120, 1640, 860, '#4a3424', { lift: 8, key: 'odesk' });
          const slips = [[620, 420, -.12], [960, 520, .05], [1300, 430, .1]];
          slips.forEach(([x, y, r], i) => { const k = seg(u, .2 + i * .3, .7 + i * .3); if (k <= 0) return; let px = x, py = lerp(-200, y, ease(k)), pr = r;
            if (u > td + .4 && i !== 1) { const f = seg(u, td + .4 + i * .15, td + 1 + i * .15); px += (i ? 1 : -1) * 900 * ease(f); pr += (i ? 1 : -1) * f; }
            if (u > td + .3 && i === 1) { py -= 60 * seg(u, td + .3, td + .9); }
            const c = C(); c.save(); c.translate(px, py); c.rotate(pr); K.rect(-170, -110, 340, 220, '#efe3c8', { lift: 8, key: 'oslip' + i }); S.text('ORDERS', 0, -60, { font: S.font(36, 'type'), col: '#3a2a1a' }); for (let k2 = 0; k2 < 4; k2++) { c.fillStyle = 'rgba(60,40,20,.35)'; c.fillRect(-130, -20 + k2 * 30, 260 - k2 * 30, 8); }
            if (u > td + .3 && i === 1) S.stamp('TAKEN', 0, 30, seg(u, td + .9, td + 1.3), { size: 40 }); c.restore(); });
          if (u > td) K.bigHand(lerp(1500, 1150, seg(u, td, td + .5)) - (u > td + .4 ? 0 : 0), 760, 1.3, -.4, { skin: N.skin, pose: 'flat', sleeve: '#2f3440', cuff: '#efe8da' }); });
        S.label('A SOLDIER AT WAR', 70, 106, seg(u, td, td + 1));
      } },
    // two kings
    { id: 'kings', at: 'By 1930, the Italian underworld', tr: 'wipe', draw(u, D, t) {
        const t0 = T('By 1930'), tm = T('Joe Masseria, the old boss') - t0, tz = T('And Salvatore Maranzano') - t0, te = T('Each wants all of New York') - t0;
        if (u < tm - .1 || u > te - .1) { const cam = u < tm ? S.mv(u, tm, { x: 0, y: 0, z: 1.0 }, { x: 0, y: 60, z: 1.15 }) : S.mv(u - te, D - te, { x: 0, y: 60, z: 1.15 }, { x: 0, y: 80, z: 1.0 });
          const mv = u > te ? ease(seg(u, te, D - .2)) : 0;
          E.chess(cam, t, { pieces: () => { E.piece(lerp(560, 860, mv), 760, 1.2, '#1e1e22', { face: CAST.masseria, expr: 'worried', t, fs: .75, label: 'MASSERIA' }); E.piece(lerp(1380, 1080, mv), 760, 1.2, '#f2ece0', { face: CAST.maranzano, expr: 'cold', t, fs: .75, label: 'MARANZANO' }); } });
          if (u < tm) S.label('TWO KINGS', 70, 106, seg(u, .4, 1.2)); else S.label('ALL OF NEW YORK', 960, 1010, seg(u, te, te + 1), { align: 'center' }); return; }
        if (u < tz - .1) { const v = u - tm; const cam = S.mv(v, tz - tm, { x: -60, y: -40, z: 1.5 }, { x: -40, y: -60, z: 1.7 });
          E.club(cam, t, { boss: 'masseria', bx: 900, expr: 'worried', look: [Math.sin(t * 1.3) * .9, .1], turn: Math.sin(t * .9) * .3, pose: { sh: [.5, .5], el: [-1.6, -1.6] } });
          S.label('JOE MASSERIA · THE OLD BOSS', 70, 106, seg(v, .2, 1.2)); return; }
        const v = u - tz; const cam = S.mv(v, te - tz, { x: 40, y: -60, z: 1.5 }, { x: 60, y: -80, z: 1.7 });
        E.club(cam, t, { boss: 'maranzano', bx: 1000, expr: 'cold', look: [0, .7], turn: 0, pose: { sh: [.9, .9], el: [-1.9, -1.9] },
          front: () => { const c = C(); c.save(); c.translate(1000, 790); c.rotate(-.05); K.rect(-150, -100, 140, 190, '#6a2a2a', { lift: 6, key: 'bkl' }); K.rect(10, -100, 140, 190, '#6a2a2a', { lift: 6, key: 'bkr' }); K.rect(-140, -92, 124, 174, '#f2ead6', { lift: 1, key: 'bkpl' }); K.rect(16, -92, 124, 174, '#f2ead6', { lift: 1, key: 'bkpr' }); S.text('CAESAR', -78, -50, { font: S.font(20), col: '#3a2a1a' }); for (let k = 0; k < 6; k++) { c.fillStyle = 'rgba(60,40,20,.3)'; c.fillRect(-130, -20 + k * 18, 100, 5); c.fillRect(26, -60 + k * 18, 100, 5); } c.restore(); } });
        S.label('SALVATORE MARANZANO · FRESH FROM SICILY', 70, 106, seg(v, .2, 1.4));
      } },
    // the Castellammarese War
    { id: 'headline', at: 'The newspapers will call it', tr: 'flash', draw(u, D, t) {
        S.paper(u, { k: seg(u, .1, 1.2), name: 'THE EVENING WORLD', kicker: 'NEW YORK, 1930', title: 'CASTELLAMMARESE WAR', titleSize: 76, year: '1930', rot: .03, pic: () => { C().save(); C().translate(-70, 150); C().scale(.9, .9); K.head(CAST.masseria, K.EXPR.worried, { time: t, turn: .3 }); C().restore(); C().save(); C().translate(90, 150); C().scale(.9, .9); K.head(CAST.maranzano, K.EXPR.cold, { time: t, turn: -.3 }); C().restore(); } });
      } },
    // Carmine belongs to Masseria. So do you.
    { id: 'sides', at: 'Carmine belongs to Masseria', tr: 'wipe', draw(u, D, t) {
        const ty = rel('So do you', 'Carmine belongs to Masseria');
        E.chess(S.mv(u, D, { x: -300, y: 80, z: 1.5 }, { x: -320, y: 90, z: 1.7 }), t, { pieces: () => {
          E.piece(560, 760, 1.2, '#1e1e22', { face: CAST.masseria, expr: 'worried', t, fs: .75, label: 'MASSERIA' });
          const k1 = seg(u, .2, .9), k2 = seg(u, ty, ty + .7);
          if (k1 > 0) E.piece(lerp(200, 420, ease(k1)), 880, .8, '#1e1e22', { kind: 'pawn', face: CAST.carmine, expr: 'cold', t, fs: .42 });
          if (k2 > 0) E.piece(lerp(900, 700, ease(k2)), 880, .8, '#1e1e22', { kind: 'pawn', face: NB, expr: 'cold', t, fs: .42 });
        } });
        S.label('CARMINE', 70, 106, seg(u, .3, 1)); if (u > ty) S.label('AND YOU', 70, 190, seg(u, ty, ty + .6));
      } },
    // barbershops, garages, kitchens
    { id: 'dying', at: 'Men start dying in barbershops', tr: 'dip', draw(u, D, t) {
        const t0 = T('Men start dying'), at = [T('in barbershops') - t0 + .2, T('in garages') - t0 + .2, T('in their own kitchens') - t0 + .2];
        E.triptych(S.mv(u, D, { z: 1.0 }, { z: 1.06 }), t, u, { at });
      } },
    // Nicky on Mott Street; the shooter is his twin
    { id: 'twins', at: 'Nicky Lombardo is shot', tr: 'wipe', draw(u, D, t) {
        const t0 = T('Nicky Lombardo is shot'), tb = T('by a man who works for Maranzano') - t0, tj = T('The man who works for Maranzano is his twin') - t0, tjo = T('his twin brother, Joe.') - t0 + 1.2;
        if (u < tj - .1) { const cam = S.mv(u, tj, { x: 0, y: 40, z: 1.15 }, { x: -60, y: 60, z: 1.3 });
          const fall = seg(u, tb + .4, tb + 1.1);
          S.mulberry(cam, t, { night: true, snow: false, props: false, front: () => {
            K.rect(1460, G0 - 470, 14, 470, '#2b2523', { lift: 4, key: 'mtp' }); K.rect(1340, G0 - 480, 260, 46, '#1f3a2a', { lift: 4, key: 'mts' }); S.text('MOTT ST', 1470, G0 - 456, { font: S.font(24, 'type'), col: '#efe3c8' });
            const c = C(); c.save(); c.translate(lerp(700, 880, seg(u, 0, tb + .4)), G0 + 40); c.rotate(-1.45 * ease(fall)); K.character(CAST.nicky25, 0, 0, { time: t, expr: fall > 0 ? 'shocked' : 'neutral', turn: .4, scale: 1.1, pose: fall > 0 ? { sh: [.6, 1.2], el: [.2, .3] } : { legs: 'walk', phase: t * 5, sh: [.2, .2], el: [.2, .2] } }); c.restore();
            if (u > tb) { C().save(); C().globalAlpha = .9; K.character({ ...CAST.joe25, skin: '#1a1414', hatCol: '#0a0a0a', coat: '#0a0a0a', trousers: '#0a0a0a', tie: '#0a0a0a', shirt: '#1a1414', hairCol: '#0a0a0a', iris: '#0a0a0a' }, 1620, G0 + 40, { time: t, expr: 'cold', turn: -.5, scale: 1.1, pose: { sh: [1.5, .2], el: [-.1, .2] } }); C().restore();
              E.flash(1460, G0 - 300, seg(u, tb + .25, tb + .3) * (1 - seg(u, tb + .35, tb + .55)), 1.6); }
          } });
          S.label('MOTT STREET', 70, 106, seg(u, .3, 1.1)); return; }
        const v = u - tj; const cam = S.mv(v, D - tj, { x: 0, y: 0, z: 1.0 }, { x: 0, y: 0, z: 1.12 });
        S.fill('#2a221c'); S.layer(cam, 1, () => { [[CAST.nicky25, 660, 'NICKY', -.04], [CAST.joe25, 1260, 'JOE', .04]].forEach(([ch, x, nm, r], i) => { const k = seg(v, i * .5, i * .5 + .5); if (k <= 0) return; const c = C(); c.save(); c.translate(x, lerp(-300, 520, ease(k))); c.rotate(r);
          K.rect(-210, -300, 420, 560, '#f4ecd8', { lift: 12, key: 'tw' + i }); K.rect(-180, -270, 360, 380, '#d9ccb0', { lift: 0, shadow: 0, key: 'twp' + i }); c.save(); c.beginPath(); c.rect(-180, -270, 360, 380); c.clip(); c.translate(0, -60); c.scale(2.1, 2.1); K.head(ch, K.EXPR[i ? 'cold' : 'neutral'], { time: t }); c.restore();
          S.text(nm, 0, 180, { font: S.font(56, 'type'), col: '#2a2018' }); K.ellipse(0, -285, 16, 16, '#b8322a', { lift: 3 });
          if (i === 0) E.mark('x', seg(v, .3, .8)); else S.stamp('MARANZANO', 0, 0, seg(v, tjo - tj, tjo - tj + .5), { size: 50 }); c.restore(); }); });
        S.label('TWIN BROTHERS', 960, 1010, seg(v, 1.2, 2.2), { align: 'center' });
      } },
    // the young men start talking to each other
    { id: 'young', at: 'Then the young men on both sides', tr: 'wipe', draw(u, D, t) {
        const t0 = T('Then the young men'), tb = T('Men your age, born here') - t0, ta = T('who speak English') - t0;
        const cam = S.mv(u, D, { x: 0, y: 60, z: 1.05 }, { x: 0, y: 20, z: 1.2 });
        S.mulberry(cam, t, { night: true, snow: false, props: false, front: () => {
          const k = ease(seg(u, .2, 2.2));
          for (let i = 0; i < 3; i++) { K.character(S.person(960 + i, { female: false, age: 26, extra: { outfit: 'suit', coat: ['#2a2a30', '#3a3030', '#2e3034'][i], hat: 'fedora' } }), lerp(-200 + i * 150, 500 + i * 120, k), G0 + 40 + i * 6, { time: t, expr: i === 2 ? 'smug' : 'neutral', turn: .5, scale: 1.0, look: [1, 0], pose: k < 1 ? { legs: 'walk', phase: t * 5 + i, sh: [.2, .2], el: [.2, .2] } : undefined, talk: k >= 1 && i === 2 ? Math.abs(Math.sin(t * 8)) * .5 : 0 });
            K.character(S.person(970 + i, { female: false, age: 26, extra: { outfit: 'suit', coat: ['#4a4640', '#3a3a46', '#4a3d33'][i], hat: 'fedora' } }), lerp(2100 - i * 150, 1420 - i * 120, k), G0 + 40 + i * 6, { time: t, expr: i === 2 ? 'grin' : 'neutral', turn: -.5, scale: 1.0, look: [-1, 0], pose: k < 1 ? { legs: 'walk', phase: t * 5 + i, sh: [.2, .2], el: [.2, .2] } : undefined, talk: k >= 1 && i === 2 ? Math.abs(Math.sin(t * 7 + 1)) * .5 : 0 }); }
        } });
        S.label('BOTH SIDES', 70, 106, seg(u, .3, 1)); if (u > tb) S.label('BORN HERE', 70, 190, seg(u, tb, tb + .6)); if (u > ta) S.label('NO ACCENT', 70, 274, seg(u, ta, ta + .6));
      } },
    // Charlie Luciano, Benny's friends from Delancey Street
    { id: 'luciano', at: 'Men like Charlie Luciano', tr: 'wipe', draw(u, D, t) {
        const tb = rel('Like Benny\'s friends', 'Men like Charlie Luciano');
        const cam = u < tb ? S.mv(u, tb, { x: -260, y: -60, z: 1.7 }, { x: -240, y: -70, z: 1.85 }) : S.mv(u - tb, D - tb, { x: 160, y: 20, z: 1.2 }, { x: 140, y: 20, z: 1.3 });
        S.fill('#2a2020'); S.layer(cam, .7, () => { S.brick(-600, -400, 3200, 1500, .9); K.rect(-600, 940, 3200, 300, '#3a3632', { lift: 3, key: 'lfl' }); });
        S.layer(cam, 1, () => { K.character(CAST.luciano, 700, 1000, { time: t, expr: 'smug', turn: .3, scale: 1.15, look: [.6, .1] });
          K.character(CAST.benny25, 1060, 1000, { time: t, expr: 'smug', turn: -.2, scale: 1.1, look: [-.4, 0] });
          K.character(S.person(980, { female: false, age: 25, extra: { outfit: 'suit', coat: '#3a3a40', hat: 'fedora' } }), 1300, 1000, { time: t, expr: 'neutral', turn: -.3, scale: 1.08 });
          K.character(S.person(981, { female: false, age: 24, extra: { outfit: 'suit', coat: '#4a4038', hat: 'newsboy' } }), 1520, 1000, { time: t, expr: 'grin', turn: -.4, scale: 1.05 });
          K.rect(1580, 460, 260, 46, '#1f3a2a', { lift: 4, key: 'dls' }); S.text('DELANCEY ST', 1710, 484, { font: S.font(24, 'type'), col: '#efe3c8' }); });
        if (u < tb) S.label('CHARLIE LUCIANO', 70, 106, seg(u, .2, 1)); else S.label('BENNY · AND FRIENDS FROM DELANCEY STREET', 70, 106, seg(u - tb, .1, 1.2));
      } },
    // old feuds don't matter, money does; the old bosses are bad for business
    { id: 'business', at: 'They don\'t care about old feuds', tr: 'wipe', draw(u, D, t) {
        const t0 = T('They don\'t care about old feuds'), tm = T('They care about money') - t0, tb = T('And the old bosses') - t0;
        if (u < tb - .1) { const tear = seg(u, 1.6, 2.6); S.fill('#2a221c');
          S.layer(S.mv(u, tb, { z: 1.0 }, { z: 1.1 }), 1, () => { [-1, 1].forEach(sd => { const c = C(); c.save(); c.translate(sd * 400 * ease(tear), 0); c.rotate(sd * .08 * tear); c.beginPath(); if (sd < 0) { c.moveTo(0, 0); c.lineTo(960, 0); c.lineTo(930, 300); c.lineTo(990, 600); c.lineTo(940, 1080); c.lineTo(0, 1080); } else { c.moveTo(960, 0); c.lineTo(1920, 0); c.lineTo(1920, 1080); c.lineTo(940, 1080); c.lineTo(990, 600); c.lineTo(930, 300); } c.clip();
              K.rect(260, 140, 1400, 800, '#e4d4aa', { lift: 10, key: 'sic' }); K.poly([[460, 380], [900, 300], [1460, 380], [1400, 520], [1180, 760], [880, 720], [600, 600], [420, 480]], '#c8b088', { lift: 4, key: 'sicl' }); S.text('SICILIA', 960, 220, { font: S.font(60), col: '#6a4a2a' });
              [[600, 460, 'CASTELLAMMARE'], [820, 520, 'CORLEONE'], [1100, 470, 'PALERMO'], [1260, 600, 'SCIACCA']].forEach(([x, y, nm]) => { K.ellipse(x, y, 10, 10, '#6a2a1a', { lift: 1 }); S.text(nm, x, y + 30, { font: S.font(18, 'type'), col: '#5a3a2a' }); });
              c.strokeStyle = '#a8241c'; c.lineWidth = 4; c.setLineDash([12, 8]); c.beginPath(); c.moveTo(600, 460); c.lineTo(820, 520); c.moveTo(820, 520); c.lineTo(1100, 470); c.stroke(); c.restore(); });
            if (u > tm) for (let i = 0; i < 9; i++) { const k = seg(u, tm + i * .12, tm + i * .12 + .4); if (k > 0) E.bill(760 + (i % 3) * 200 + Math.sin(i) * 30, lerp(-200, 420 + Math.floor(i / 3) * 120, ease(k)), Math.sin(i * 3) * .3, 1.1); } });
          S.label('OLD FEUDS', 70, 106, seg(u, .3, 1) * (1 - seg(u, tm - .3, tm))); if (u > tm) S.label('MONEY', 70, 106, seg(u, tm, tm + .6)); return; }
        const v = u - tb, tip = ease(seg(v, .6, 1.4));
        E.chess(S.mv(v, D - tb, { x: 0, y: 60, z: 1.15 }, { x: 0, y: 80, z: 1.25 }), t, { pieces: () => { E.piece(760, 760, 1.2, '#1e1e22', { face: CAST.masseria, expr: 'worried', t, fs: .75, rot: -1.5 * tip }); E.piece(1160, 760, 1.2, '#f2ece0', { face: CAST.maranzano, expr: 'cold', t, fs: .75, rot: 1.5 * seg(v, 1.2, 2.0) }); } });
        S.label('BAD FOR BUSINESS', 960, 1010, seg(v, .4, 1.4), { align: 'center' });
      } },
    // Coney Island, April 1931
    { id: 'coney', at: 'In April 1931', tr: 'dip', draw(u, D, t) {
        const t0 = T('In April 1931'), tl = T('His lieutenant excuses himself') - t0, tw = T('While he\'s washing his hands') - t0, tf = T('four men walk in') - t0;
        const lt = S.person(990, { female: false, age: 34, extra: { outfit: 'suit', coat: '#4a4640', hat: null } });
        if (u < tw - .1) { const cam = u < tl ? S.mv(u, tl, { x: 0, y: 0, z: 1.05 }, { x: 0, y: -20, z: 1.15 }) : S.mv(u - tl, tw - tl, { x: -250, y: -40, z: 1.3 }, { x: -300, y: -40, z: 1.35 });
          const walk = seg(u, tl + .5, tw - .3);
          E.coney(cam, t, { behind: () => {
            K.character(CAST.masseria, 1150, 1040, { time: t, expr: u > tl ? 'smug' : 'cold', turn: -.4, scale: 1.25, look: [-.6, .3], pose: { sh: [.6, .9], el: [-1.4, -1.6] }, hold: [null, cards], talk: u < tl ? Math.abs(Math.sin(t * 6)) * .3 : 0 });
            if (walk <= 0) K.character(lt, 780, 1040, { time: t, expr: 'neutral', turn: .4, scale: 1.2, look: [.6, .3], pose: { sh: [.6, .6], el: [-1.4, -1.4] }, hold: [cards, null] });
            else if (walk < 1) K.character(lt, lerp(760, -250, walk), 1060, { time: t, expr: 'neutral', turn: -.6, scale: 1.2, pose: { legs: 'walk', phase: t * 5, sh: [.2, .2], el: [.2, .2] } });
          } });
          S.label('CONEY ISLAND · APRIL 1931', 70, 106, seg(u, .3, 1.3) * (1 - seg(u, tl - .3, tl)));
          if (u > tl) S.label('THE BATHROOM', 70, 106, seg(u, tl + .3, tl + 1)); return; }
        const v = u - tw; const fl = [0, 1, 2, 3].reduce((a, i) => Math.max(a, seg(v, tf - tw + i * .28, tf - tw + i * .28 + .04) * (1 - seg(v, tf - tw + i * .28 + .06, tf - tw + i * .28 + .2))), 0);
        E.washroom(S.mv(v, D - tw, { x: 120, y: 120, z: 1.4 }, { x: 140, y: 130, z: 1.6 }), t, { skin: lt.skin });
        if (fl > 0) { const c = C(); c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = `rgba(255,240,200,${.5 * fl})`; c.fillRect(0, 0, 1920, 1080); c.restore(); }
        if (v > tf - tw + 1.6) { const c = C(); c.save(); c.fillStyle = `rgba(0,0,0,${.85 * seg(v, tf - tw + 1.6, D - tw)})`; c.fillRect(0, 0, 1920, 1080); c.restore(); }
      } },
    // dinner with Carmine on Hester Street
    { id: 'dinner', at: 'The same week, you invite Carmine', tr: 'dip', draw(u, D, t) {
        const t0 = T('The same week'), th = T('His favorite place') - t0, to = T('He orders for both of you') - t0, tm = T('He asks about your mother') - t0, tn = T('By name.') - t0;
        const cam = u < to ? S.mv(u, to, { x: -120, y: 0, z: 1.05 }, { x: -80, y: -20, z: 1.15 }) : u < tm ? S.mv(u - to, tm - to, { x: 160, y: -40, z: 1.4 }, { x: 180, y: -50, z: 1.5 }) : S.mv(u - tm, D - tm, { x: 40, y: -90, z: 2.1 }, { x: 40, y: -95, z: 2.35 });
        E.club(cam, t, { expr: u > tm ? 'warm' : 'happy', look: u > to && u < tm ? [.9, -.1] : [-.7, .1], turn: u > to && u < tm ? .3 : -.3,
          talk: S.talk(t, 'He orders for both of you') * 0 + (u > to + .3 && u < tm - .2 ? Math.abs(Math.sin(t * 8)) * .6 : 0) + (u > tm + .2 ? Math.abs(Math.sin(t * 7)) * .5 : 0),
          behind: () => { if (u > to - .4 && u < tm + .2) K.character(waiter(991), 1500, 1020, { time: t, expr: 'neutral', turn: -.5, scale: 1.25, look: [-1, .2], pose: { sh: [.6, .1], el: [-1.8, .1] }, hold: [() => { K.rect(-40, -60, 80, 100, '#f4ecd8', { lift: 2 }); }, null] }); },
          front: () => K.character(NB, 300, 1300, { time: t, expr: 'cold', turn: .55, scale: 1.4, look: [1, -.1] }) });
        S.label('HESTER STREET', 70, 106, seg(u, th, th + 1) * (1 - seg(u, to - .3, to)));
        if (u > tn) S.label('BY NAME.', 1850, 106, seg(u, tn, tn + .6), { align: 'right' });
      } },
    // you excuse yourself
    { id: 'excuse', at: 'Halfway through the meal', tr: 'wipe', draw(u, D, t) {
        const up = seg(u, .8, 1.6), go = seg(u, 1.8, D);
        E.club(S.mv(u, D, { x: -100, y: 0, z: 1.15 }, { x: -140, y: 0, z: 1.2 }), t, { expr: 'warm', look: [-.8, lerp(.1, -.3, up)], talk: u < .7 ? Math.abs(Math.sin(t * 7)) * .4 : 0,
          front: () => K.character(NB, lerp(300, -300, go), lerp(1300, 1220, up), { time: t, expr: 'cold', turn: go > 0 ? -.6 : .55, scale: 1.4, look: [go > 0 ? -1 : 1, 0], pose: go > 0 ? { legs: 'walk', phase: t * 5, sh: [.2, .2], el: [.2, .2] } : undefined }) });
        S.label('EXCUSE ME', 70, 106, seg(u, .9, 1.6));
      } },
    // washing your hands for a very long time
    { id: 'wash', at: 'You go to the washroom', tr: 'dip', draw(u, D, t) {
        E.washroom(S.mv(u, D, { x: 120, y: 120, z: 1.35 }, { x: 120, y: 150, z: 1.75 }), t, { skin: N.skin, slow: true,
          mirror: () => { const c = C(); c.save(); c.beginPath(); c.rect(640, -140, 640, 380); c.clip(); E.ghost(.55, () => { const g = C(); g.save(); g.translate(960, 220); g.scale(1.3, 1.3); K.head(NB, K.EXPR.cold, { time: t, look: [0, .6] }); g.restore(); }); c.restore(); } });
        const c = C(); c.save(); c.fillStyle = `rgba(0,0,0,${.25 * seg(u, 2, D)})`; c.fillRect(0, 0, 1920, 1080); c.restore();
        S.label('A VERY LONG TIME', 70, 106, seg(u, 2.2, 3.4));
      } },
    // the empty chair
    { id: 'empty', at: 'When you come back, the chair', tr: 'dip', draw(u, D, t) {
        const tw = rel('and the waiters are looking at the floor', 'When you come back, the chair');
        const cam = S.mv(u, D, { x: 0, y: -20, z: 1.05 }, { x: 0, y: -40, z: 1.2 });
        E.club(cam, t, { boss: false, behind: () => { K.rect(890, 560, 220, 300, '#6a4428', { lift: 10, key: 'echair' }); K.rect(915, 585, 170, 230, '#7a5232', { lift: 2, key: 'echair2' }); K.rect(890, 540, 220, 34, '#5a3a20', { lift: 6, key: 'echair3' });
            K.character(waiter(992), 1400, 1020, { time: t, expr: 'worried', turn: -.2, scale: 1.25, look: [-.2, 1], pose: { sh: [.15, .15], el: [-.2, -.2] } });
            K.character(waiter(993), 1620, 1020, { time: t, expr: 'scared', turn: -.4, scale: 1.2, look: [-.4, 1] }); },
          table: () => { K.ellipse(1000, 800, 80, 18, '#f4eee0', { lift: 3 }); K.ellipse(1000, 794, 52, 12, '#c8642a', { lift: 2 }); K.rect(1100, 760, 70, 10, '#b8bcc4', { lift: 2, key: 'fork' }); C().save(); C().translate(840, 800); C().rotate(1.4); K.poly([[-14, -30], [14, -30], [8, 6], [-8, 6]], 'rgba(220,230,240,.55)', { lift: 2, key: 'egl' }); C().restore(); } });
        S.label('EMPTY', 70, 106, seg(u, .6, 1.3)); if (u > tw) S.label('THE WAITERS LOOK AT THE FLOOR', 960, 1010, seg(u, tw, tw + 1.2), { align: 'center' });
      } },
    // home past the dark bakery
    { id: 'home', at: 'You walk home past the bakery', tr: 'dip', draw(u, D, t) {
        const t0 = T('You walk home past the bakery'), tw = T('The window is dark') - t0, ts = T('Your mother sold it') - t0;
        const cam = S.mv(u, D, { x: -200, y: 40, z: 1.25 }, { x: -60, y: 20, z: 1.4 });
        S.mulberry(cam, t, { night: true, snow: false, props: true, front: () => {
          const c = C(); c.save(); c.fillStyle = 'rgba(10,12,20,.82)'; c.fillRect(66, 544, 388, 286); c.restore(); c.save(); c.translate(260, 690); c.rotate(-.05); K.rect(-90, -40, 180, 80, '#e9dcc0', { lift: 3, key: 'sold' }); S.text('SOLD', 0, 4, { font: S.font(40, 'type'), col: '#a8241c' }); c.restore();
          K.character(N, lerp(1500, 600, seg(u, 0, D)), G0 + 40, { time: t, expr: 'cold', turn: -.5, scale: 1.15, look: [u > tw ? -1 : -.4, u > tw ? .3 : 0], pose: { legs: 'walk', phase: t * 4, sh: [.2, .2], el: [.2, .2] } }); } });
        if (u > ts) S.label('YOUR MOTHER SOLD IT YEARS AGO', 960, 1010, seg(u, ts, ts + 1.2), { align: 'center' });
      } },
    // promoted
    { id: 'promoted', at: 'You don\'t feel like you avenged', tr: 'wipe', draw(u, D, t) {
        const tp = rel('You feel like you got promoted', 'You don\'t feel like you avenged');
        const cam = S.mv(u, D, { x: 0, y: 100, z: 1.8 }, { x: 0, y: 110, z: 2.05 });
        S.fill('#1a1416'); S.layer(cam, .7, () => S.wallpaper(['#2e2830', '#28222a'], 100));
        S.layer(cam, 1, () => K.character(N, 960, 1100, { time: t, expr: u > tp ? K.mixExpr('cold', 'smug', .4) : 'cold', turn: 0, scale: 1.2, look: [0, .1] }));
        S.stamp('PROMOTED', 960, 940, seg(u, tp + .3, tp + .8), { size: 90 });
        S.label('NOT AVENGED', 70, 106, seg(u, .3, 1.1));
      } },
  ];
})();
