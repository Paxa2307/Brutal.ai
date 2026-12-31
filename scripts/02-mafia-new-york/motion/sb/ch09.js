// CHAPTER IX — THE DOCKS (1936–1942)
(function () {
  const G0 = 900, T = S.T, C = () => K.ctx();
  const rel = (a, b) => T(a) - T(b);
  const N = CAST.nino33, NB = CAST.nino33b;
  const man = (seed, coat, hat = 'fedora') => S.person(seed, { female: false, age: 25 + seed % 20, extra: { outfit: hat === 'newsboy' ? 'coat' : 'suit', coat, hat } });
  const capHold = () => { C().save(); C().translate(30, 0); E.navyCap(.85); C().restore(); };
  const OFF = { sh: [.35, .35], el: [-2.5, -2.5] };
  window.SB = [
    { id: 'card', t0: 0, draw(u, D, t) { E.chapterCard(u, t, { kicker: 'CHAPTER NINE', title: 'THE DOCKS', titleSize: 120, year: '1942', oldRank: 'CAPOREGIME', rank: 'UNDERBOSS',
        pic: () => { C().save(); C().translate(0, 160); C().scale(1.3, 1.3); K.head(N, K.EXPR.cold, { time: t }); C().restore(); } }); } },
    // street envelope vs government envelope
    { id: 'collects', at: 'A captain collects from the street', tr: 'wipe', draw(u, D, t) {
        const tg = rel('An underboss collects from the government', 'A captain collects from the street');
        S.fill('#2a221c'); S.layer(S.mv(u, D, { x: -300, y: 0, z: 1.2 }, { x: 300, y: 0, z: 1.2 }, K.ease), 1, () => {
          E.envelope(560, 520, -.06, 1.5); S.label('THE STREET', 560, 760, seg(u, .2, .8), { align: 'center' });
          const k = seg(u, tg - .2, tg + .5); if (k > 0) { C().save(); C().globalAlpha = k; E.envelope(1360, 520, .05, 1.5, { col: '#dfe4ea', seal: false }); C().translate(1360, 540); K.ellipse(0, 0, 46, 46, '#1f3a6a', { lift: 3 }); S.text('★', 0, 4, { font: S.font(48), col: '#efeadc' }); C().restore(); S.label('THE GOVERNMENT', 1360, 760, k, { align: 'center' }); } });
      } },
    // Luciano convicted by Dewey
    { id: 'dewey', at: 'In 1936, Charlie Luciano is convicted', tr: 'wipe', draw(u, D, t) {
        const td = rel('Thomas Dewey', 'In 1936, Charlie Luciano'), ts = rel('and sent to prison', 'In 1936, Charlie Luciano');
        const g = seg(u, ts + .4, ts + .7) - seg(u, ts + .7, ts + .9);
        const cam = u < td ? S.mv(u, td, { x: -380, y: -10, z: 1.5 }, { x: -340, y: -20, z: 1.6 }) : u < ts ? S.mv(u - td, ts - td, { x: 340, y: -40, z: 1.5 }, { x: 300, y: -60, z: 1.6 }) : S.mv(u - ts, D - ts, { x: 0, y: 0, z: 1.1 }, { x: 0, y: -20, z: 1.18 });
        E.court(cam, t, { judge: true, gavel: u > ts ? g : null, front: () => {
          K.character(CAST.luciano, 420, 1100, { time: t, expr: u > ts ? 'cold' : 'smug', turn: .3, scale: 1.05, look: [1, -.2] });
          K.character(CAST.dewey, 1520, 1080, { time: t, expr: 'angry', turn: -.4, scale: 1.05, look: [-1, 0], talk: u > td && u < ts ? Math.abs(Math.sin(t * 9)) * .5 : 0, pose: { sh: [.2, u > td ? 1.6 : .3], el: [.2, u > td ? -.1 : -.6] } }); } });
        if (u < td) S.label('LUCIANO', 70, 106, seg(u, .3, 1)); else if (u < ts) S.label('THOMAS DEWEY, PROSECUTOR', 70, 106, seg(u, td, td + .6)); else S.stamp('30–50 YEARS', 1460, 900, seg(u, ts + .7, ts + 1.2), { size: 64 });
      } },
    // everybody moves up; you are underboss
    { id: 'moveup', at: 'The families keep running', tr: 'wipe', draw(u, D, t) {
        const tb = rel('Your boss moves up', 'The families keep running'), ty = rel('And so do you', 'The families keep running'), tu = rel('You are now underboss', 'The families keep running');
        const cam = S.mv(u, D, { x: 0, y: -40, z: 1.15 }, { x: -100, y: -120, z: 1.45 });
        E.pyramid(cam, t, 9, {});
        S.layer(cam, 1, () => { const kb = ease(seg(u, tb, tb + 1)), ky = ease(seg(u, ty, ty + 1.2));
          const fig = (x, y, col) => { const c = C(); c.save(); c.translate(x, y); K.ellipse(0, -8, 18, 20, col, { lift: 6 }); K.poly([[-26, 32], [26, 32], [20, 6], [-20, 6]], col, { lift: 6, key: 'mvf' + col }); c.restore(); };
          if (kb > 0) fig(lerp(1100, 960, kb), lerp(472, 272, kb), '#2a5a3a');
          fig(lerp(852.5, 820, ky), lerp(672, 472, ky), '#a8241c'); S.text('YOU', lerp(852.5, 820, ky), lerp(672, 472, ky) + 66, { font: S.font(28), col: '#a8241c' }); });
        if (u > tu) S.stamp('UNDERBOSS', 470, 470, seg(u, tu, tu + .5), { size: 64 }); S.label('SOMEBODY ALWAYS MOVES UP', 70, 106, seg(u, 1.5, 2.3));
      } },
    // war; the Normandie burns and rolls over
    { id: 'normandie', at: 'In December 1941, America enters the war', tr: 'wipe', draw(u, D, t) {
        const t0 = T('In December 1941'), tn = T('Two months later') - t0, tr = T('and rolls over') - t0, ta = T('It was almost certainly an accident') - t0, tw = T('Nobody in Washington') - t0;
        if (u < tn - .1) { S.fill('#2a2220'); S.layer(S.mv(u, tn, { z: 1.0 }, { z: 1.1 }), 1, () => { E.headline('WAR!', seg(u, .1, .8), 960, 440, -.03); E.headline('PEARL HARBOR · DEC. 7, 1941', seg(u, 1.2, 2), 960, 640, .02); }); return; }
        const v = u - tn; const cam = S.mv(v, D - tn, { x: 0, y: -40, z: 1.0 }, { x: 80, y: -20, z: 1.15 });
        E.night(cam); S.skyline(cam, .15, '#2a3048');
        S.layer(cam, .5, () => { K.rect(-1000, 640, 1500, 60, '#3a3430', { lift: 6, key: 'npier' }); for (let i = 0; i < 14; i++) K.rect(-980 + i * 105, 700, 16, 120, '#2a2420', { lift: 3, key: 'nps' + i }); });
        S.layer(cam, .7, () => E.liner(1060, 700, .95, t, { fire: seg(v, 0, 1.5) * (1 - .7 * seg(u, tr + 2, tr + 4)), roll: seg(u, tr - .5, tr + 3.5) }));
        E.waves(cam, t, 690);
        S.label('NORMANDIE · FEBRUARY 1942', 70, 106, seg(v, .3, 1)); if (u > ta && u < tw) S.label('AN ACCIDENT', 70, 190, seg(u, ta, ta + .6)); if (u > tw) S.stamp('WASHINGTON: SABOTAGE?', 1300, 260, seg(u, tw + .2, tw + .7), { size: 50 });
      } },
    // U-boats off the coast; the Navy fears the docks; nothing moves without you
    { id: 'subs', at: 'German submarines are sinking ships', tr: 'wipe', draw(u, D, t) {
        const t0 = T('German submarines'), tn = T('The Navy is terrified') - t0, te = T('And the Navy discovers') - t0, tp = T('nothing moves without the permission') - t0;
        if (u < tn - .1) { E.coastMap(S.mv(u, tn, { x: -200, y: 150, z: 1.3 }, { x: -160, y: 130, z: 1.4 }), t, u, { lineAt: 99, shipsAt: 99, extra: 0 });
          S.layer(S.mv(u, tn, { x: -200, y: 150, z: 1.3 }, { x: -160, y: 130, z: 1.4 }), 1, () => { for (let i = 0; i < 4; i++) { const k = seg(u, .3 + i * .5, .8 + i * .5); if (k <= 0) continue; const x = 320 + i * 240, y = 820 - i * 30; C().save(); C().globalAlpha = k; C().translate(x, y); K.poly([[-60, 0], [60, 0], [50, -10], [-50, -10]], '#2a2e34', { lift: 4, key: 'ub' }); K.rect(-10, -30, 24, 22, '#2a2e34', { lift: 4, key: 'ubt' }); C().restore();
              const s = seg(u, 1.4 + i * .5, 2.4 + i * .5); if (s > 0) { C().save(); C().translate(x + 40, y - 120); C().rotate(s * .9); C().globalAlpha = 1 - s * .6; K.poly([[-40, 0], [40, 0], [30, 16], [-30, 16]], '#4a3a2a', { lift: 3, key: 'sk' }); K.rect(-6, -40, 10, 40, '#4a3a2a', { lift: 2, key: 'skm' }); C().restore(); S.glow(x + 40, y - 120, 120, 'rgba(255,140,60,A)', .6 * (1 - s)); } } });
          S.label('U-BOATS · JERSEY SHORE', 70, 106, seg(u, .3, 1)); return; }
        const v = u - tn; const cam = u < tp ? S.mv(v, tp - tn, { x: -200, y: -20, z: 1.0 }, { x: 0, y: -20, z: 1.05 }) : S.mv(u - tp, D - tp, { x: 0, y: 0, z: 1.05 }, { x: 60, y: 60, z: 1.25 });
        E.docks(cam, t, { night: false, front: () => { for (let i = 0; i < 4; i++) { const ph = ((t * .08 + i * .25) % 1); const x = lerp(-200, 2100, ph); K.character(man(1300 + i, ['#5a4a3a', '#4a4a52', '#6a5a48', '#3a3e48'][i], 'newsboy'), x, 1000, { time: t, expr: 'neutral', turn: .5, scale: .95, pose: { legs: 'walk', phase: t * 5 + i, sh: [1.1, 1.1], el: [-1.1, -1.1] }, hold: [() => K.rect(-50, -60, 100, 70, '#9a7a4a', { lift: 4, key: 'dkcarry' }), null] }); }
          if (u > tp) { K.character(N, 1640, 1120, { time: t, expr: 'smug', turn: -.3, scale: 1.25, look: [-1, 0] }); } } });
        if (u < te) S.label('SABOTAGE?', 70, 106, seg(v, .3, 1)); else if (u > tp) S.label('NOTHING MOVES WITHOUT YOU', 70, 106, seg(u, tp, tp + .8));
      } },
    // a man from Naval Intelligence, hat in hand
    { id: 'officer', at: 'So one night, a man from Naval Intelligence', tr: 'dip', draw(u, D, t) {
        const t0 = T('So one night, a man'), ts = T('He doesn\'t sit down') - t0, tw = T('He wants the docks watched') - t0, te = T('Every pier, every longshoreman') - t0, tg = T('In return, the government will be') - t0, tgr = T('grateful') - t0;
        if (u > te - .1 && u < tg - .1) { const v = u - te; const cam = S.mv(v, tg - te, { x: 0, y: 0, z: 1.0 }, { x: 0, y: -20, z: 1.08 });
          E.docks(cam, t, { night: true, front: () => { for (let i = 0; i < 4; i++) { const x = 180 + i * 460; K.character(man(1310 + i, ['#2a2a30', '#3a3030', '#2e3034', '#4a4038'][i]), x, 1020, { time: t, expr: 'cold', turn: i % 2 ? -.3 : .3, scale: .95, look: [i % 2 ? -1 : 1, 0] }); E.eye(x, 460, ease(seg(v, .3 + i * .25, .8 + i * .25)), t); } } });
          S.label('EVERY PIER · EVERY MAN · EVERY STRANGER', 70, 106, seg(v, .2, 1)); return; }
        const cam = u < ts ? S.mv(u, ts, { x: 0, y: 40, z: 1.0 }, { x: 0, y: 20, z: 1.06 }) : u < te ? S.mv(u - ts, te - ts, { x: -380, y: 20, z: 1.6 }, { x: -380, y: 30, z: 1.7 }) : S.mv(u - tg, D - tg, { x: 0, y: -60, z: 1.15 }, { x: 0, y: -60, z: 1.22 });
        E.club(cam, t, { boss: 'nino33b', bx: 1150, expr: u > tgr ? 'sly' : 'cold', look: [-.8, .1], turn: -.3, front: () => K.character(CAST.officer, 520, 1080, { time: t, expr: u > tg ? 'worried' : 'neutral', turn: .4, scale: 1.3, look: [1, -.05], talk: S.talk(t, 'He wants the docks watched') * 0, pose: OFF, hold: [capHold, null] }) });
        if (u < ts) S.label('NAVAL INTELLIGENCE', 70, 106, seg(u, .4, 1.2)); else if (u < te) S.label('HE DOESN\'T SIT DOWN', 70, 106, seg(u, ts, ts + .6)); else S.label(u > tgr ? '…GRATEFUL' : 'IN RETURN…', 70, 106, u > tgr ? seg(u, tgr, tgr + .5) : seg(u, tg, tg + .5));
      } },
    // you think of the detective; of every cop; now the Navy holds its hat
    { id: 'think', at: 'You think about the detective', tr: 'wipe', draw(u, D, t) {
        const tc = rel('You think about every cop', 'You think about the detective'), tn = rel('And now the United States Navy', 'You think about the detective');
        if (u < tc - .1) { E.interrogation(S.mv(u, tc, { x: 0, y: -80, z: 1.2 }, { x: 0, y: -100, z: 1.3 }), t, { clock: 9 + u * .05, behind: () => K.character(CAST.detective, 960, 900, { time: t, expr: 'cold', turn: 0, scale: 1.1, look: [0, .2] }) });
          const c = C(); c.save(); c.globalCompositeOperation = 'saturation'; c.fillStyle = 'rgba(128,128,128,.85)'; c.fillRect(0, 0, 1920, 1080); c.restore(); S.label('1923 · NINE HOURS', 70, 106, seg(u, .2, .9)); return; }
        if (u < tn - .1) { const v = u - tc; S.fill('#1e1816'); S.layer(S.mv(v, tn - tc, { z: 1.0 }, { z: 1.1 }), 1, () => { for (let i = 0; i < 5; i++) { const k = seg(v, i * .4, i * .4 + .6); if (k <= 0) continue; const x = 300 + i * 330, y = 540 + (i % 2 ? 60 : -40); C().save(); C().globalAlpha = k; K.bigHand(x, y + 140, .55, .1, { pose: 'cup', sleeve: '#1f2c4a', cuff: '#c9a25a', curl: .3 }); E.envelope(x, y - lerp(80, 0, ease(k)), (i % 2 ? .1 : -.1), .5); C().restore(); } });
          S.label('EVERY COP WHO TOOK YOUR ENVELOPE', 70, 106, seg(v, .2, .9)); return; }
        const v = u - tn; E.club(S.mv(v, D - tn, { x: -380, y: 40, z: 1.75 }, { x: -380, y: 60, z: 1.6 }), t, { boss: 'nino33b', bx: 1150, expr: 'sly', look: [-.8, .1], turn: -.3, front: () => K.character(CAST.officer, 520, 1080, { time: t, expr: 'worried', turn: .4, scale: 1.3, look: [1, -.05], pose: OFF, hold: [capHold, null] }) });
        S.label('HOLDING ITS HAT', 70, 106, seg(u, tn + 2.6, tn + 3.4));
      } },
    // yes; the docks are watched; zero sabotage; forgotten
    { id: 'yes', at: 'You say yes', tr: 'wipe', draw(u, D, t) {
        const t0 = T('You say yes'), tr = T('For the rest of the war') - t0, tz = T('Not a single act of sabotage') - t0, tf = T('Later, the government will try') - t0;
        if (u < tr - .1) { E.club(S.mv(u, tr, { x: 100, y: -170, z: 1.8 }, { x: 100, y: -180, z: 1.9 }), t, { boss: 'nino33b', bx: 1150, expr: 'smug', look: [-.8, .1 + .15 * Math.max(0, Math.sin(u * 7)) * (u < 1.2)], turn: -.3 }); S.label('YES', 70, 106, seg(u, .3, .8)); return; }
        if (u < tf - .1) { const v = u - tr; E.docks(S.mv(v, tf - tr, { x: -100, y: 0, z: 1.05 }, { x: 100, y: 0, z: 1.05 }), t, { night: true, front: () => { for (let i = 0; i < 4; i++) { const x = 180 + i * 460; K.character(man(1310 + i, ['#2a2a30', '#3a3030', '#2e3034', '#4a4038'][i]), x, 1020, { time: t, expr: 'cold', turn: i % 2 ? -.3 : .3, scale: .95, look: [Math.sin(t * .7 + i), 0] }); E.eye(x, 460, 1, t); } } });
          S.label('1942 – 1945', 70, 106, seg(v, .2, .8)); if (u > tz) S.stamp('SABOTAGE: 0', 1380, 300, seg(u, tz + .3, tz + .8), { size: 70 }); return; }
        const v = u - tf; S.fill('#1e1816'); S.layer(S.mv(v, D - tf, { z: 1.0 }, { z: 1.12 }), 1, () => { const shut = ease(seg(v, 1.2, 2.4)); const c = C(); c.save(); c.translate(960, 560); K.rect(-420, -280, 840, 560, '#c9a86a', { lift: 10, key: 'fold' }); K.rect(-400, -260, 800, 520, '#efe6d0', { lift: 1, key: 'foldp' });
          for (let i = 0; i < 8; i++) K.rect(-340, -200 + i * 56, 520 + (i % 3) * 60, 14, '#3a3a3a', { lift: 0, shadow: 0, key: 'redact' + i }); S.text('OPERATION UNDERWORLD', 0, -230, { font: S.font(30, 'type'), col: '#3a2a1a' });
          if (shut > 0) { c.save(); c.scale(1, 1 - shut * .0); K.rect(-420, -280, 840 * shut, 560, '#b8965a', { lift: 12, key: 'foldc' + Math.round(shut * 20) }); c.restore(); } c.restore(); S.stamp('CLASSIFIED', 960, 560, seg(v, 2.4, 2.9), { size: 80 }); });
      } },
    // Joey on the stairs: are you the boss of the Navy?
    { id: 'stairs', at: 'Joey is eight', tr: 'dip', draw(u, D, t) {
        const t0 = T('Joey is eight'), ta = T('Anna is five') - t0, tn = T('That night, Joey watches') - t0, tp = T('"Papa,"') - t0, tl = T('You laugh.') - t0, ts = T('You don\'t say no') - t0;
        const whisper = S.talk(t, '"Papa,"') + S.talk(t, '"are you the boss of the Navy?"');
        if (u < tn - .1) { S.room(S.mv(u, tn, { x: 0, y: -60, z: 1.25 }, { x: 0, y: -80, z: 1.35 }), t, { paper: ['#b8ae98', '#b0a690'], steam: false, front: () => { K.character(CAST.joey8, 820, G0 + 20, { time: t, expr: 'grin', turn: .2, scale: 1.0, look: [.3, 0] }); if (u > ta - .3) K.character(CAST.anna5, 1080, G0 + 20, { time: t, expr: 'happy', turn: -.2, scale: 1.0, look: [-.4, 0] }); } });
          S.label('JOEY, 8', 70, 106, seg(u, .2, .8)); if (u > ta) S.label('ANNA, 5', 70, 190, seg(u, ta, ta + .6)); return; }
        const v = u - tn; const cam = u < tp ? S.mv(v, tp - tn, { x: 0, y: -40, z: 1.05 }, { x: -60, y: -60, z: 1.12 }) : u < tl ? S.mv(u - tp, tl - tp, { x: -480, y: -200, z: 1.9 }, { x: -480, y: -210, z: 2.05 }) : S.mv(u - tl, D - tl, { x: 120, y: -120, z: 1.5 }, { x: 120, y: -140, z: 1.65 });
        S.room(cam, t, { paper: ['#7a6e5c', '#746850'], steam: false, front: () => {
          E.staircase(560, G0 + 10, 1.0, () => { C().save(); C().translate(-180, -240); K.character(CAST.joey8, 0, 0, { time: t, expr: u > tl ? 'grin' : u > tp ? 'shocked' : 'worried', turn: .4, scale: .9, look: [1, .2], talk: whisper * .6, pose: { legs: 'sit', sh: [.5, .5], el: [-1.4, -1.4] } }); C().restore(); });
          const lv = seg(v, .2, tp - tn - .4); if (lv < 1) { C().save(); C().globalAlpha = 1 - seg(v, tp - tn - 1.2, tp - tn - .4); K.character(CAST.officer, lerp(1100, 1700, lv), G0 + 30, { time: t, expr: 'neutral', turn: .5, scale: 1.08, pose: { legs: 'walk', phase: t * 4, ...OFF }, hold: [capHold, null] }); C().restore(); }
          K.character(NB, 1180, G0 + 30, { time: t, expr: u > tl ? 'grin' : 'warm', turn: -.4, scale: 1.12, look: [-1, -.3], talk: u > tl && u < ts ? Math.abs(Math.sin(t * 10)) * .6 : 0, headTilt: u > tl && u < ts ? .05 * Math.sin(t * 10) : 0 }); } });
        if (u > tp && u < tl) S.label('“ARE YOU THE BOSS OF THE NAVY?”', 960, 1010, seg(u, tp, tp + .6), { align: 'center' }); if (u > ts) S.label('YOU DON\'T SAY NO', 70, 106, seg(u, ts, ts + .6));
      } },
    // the board: Patsy, Dutch, the younger Russo
    { id: 'board', at: 'That year, Patsy', tr: 'wipe', draw(u, D, t) {
        const t0 = T('That year, Patsy'), tp = T('is found in the East River'), td = T('Dutch dies in Sing Sing'), tr = T('The younger Russo cousin');
        const cards = Object.fromEntries(E.TEN.map(id => [id, { at: -9 }])); cards.mikey9.mark = 'x'; cards.mikey9.markAt = -9; cards.nicky9.mark = 'x'; cards.nicky9.markAt = -9;
        cards.nicky9.fx = cards.joe9.fx = () => S.stamp('TRUCKS', 0, 50, 1, { size: 30 }); cards.benny9.fx = () => S.stamp('BOOKS', 0, 50, 1, { size: 30 }); cards.sal9.fx = () => S.stamp('POLICE', 0, 50, 1, { size: 30, col: '#1f2c4a' });
        cards.patsy9.mark = 'x'; cards.patsy9.markAt = tp; cards.patsy9.fx = () => S.stamp('RIVER', 0, 50, seg(t, tp + .3, tp + .7), { size: 30, col: '#1f3a5a' });
        cards.dutch9.mark = 'x'; cards.dutch9.markAt = td; cards.dutch9.fx = () => S.stamp('SING SING', 0, 50, seg(t, td + .3, td + .7), { size: 26, col: '#3a3a3a' });
        cards.russoB.fx = () => S.stamp('ITALY', 0, 50, seg(t, tr + 1.2, tr + 1.7), { size: 34, col: '#2e6a2a' });
        const P = i => E.cardPos(i).map((v, k) => v - (k ? 540 : 960)); const iP = E.TEN.indexOf('patsy9'), iD = E.TEN.indexOf('dutch9'), iR = E.TEN.indexOf('russoB');
        const cam = u < td - t0 ? S.mv(u, td - t0, { x: P(iP)[0], y: P(iP)[1], z: 1.7 }, { x: P(iP)[0], y: P(iP)[1], z: 1.9 }) : u < tr - t0 ? S.mv(u - (td - t0), tr - td, { x: P(iD)[0], y: P(iD)[1], z: 1.7 }, { x: P(iD)[0], y: P(iD)[1], z: 1.9 }) : S.mv(u - (tr - t0), D - (tr - t0), { x: P(iR)[0], y: P(iR)[1], z: 1.8 }, { x: 0, y: 0, z: 1.0 }, K.ease);
        E.board(cam, t, { cards });
        S.label('THE TEN', 70, 106, seg(u, .3, 1));
      } },
  ];
})();
