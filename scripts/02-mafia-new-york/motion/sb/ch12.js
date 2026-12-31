// CHAPTER XII — THE GARDEN (1958–1960)
(function () {
  const T = S.T, C = () => K.ctx();
  const rel = (a, b) => T(a) - T(b);
  const F = CAST.ferris, FS = CAST.ferrisSuit;
  const desat = (a = .85, tint) => { const c = C(); c.save(); c.globalCompositeOperation = 'saturation'; c.fillStyle = `rgba(128,128,128,${a})`; c.fillRect(0, 0, 1920, 1080); if (tint) { c.globalCompositeOperation = 'multiply'; c.fillStyle = tint; c.fillRect(0, 0, 1920, 1080); } c.restore(); };
  const canHold = (pour, t) => () => { C().save(); C().scale(-1, 1); E.wateringCan(10, 40, .55, -.15 - pour * .5, t, pour); C().restore(); };
  // the paper with the headline, flat; fold 0..1 folds the top half down
  const paper = (x, y, sc, rot, t, fold, kind) => { const c = C(); c.save(); c.translate(x, y); c.rotate(rot); c.scale(sc, sc);
    const face = () => { if (kind === 'letter') { K.rect(-360, -460, 720, 920, '#ece2c8', { lift: 0, shadow: 0, key: 'flet' }); c.save(); c.globalAlpha = .92; K.bigHand(-40, -200, 1.0, -.1, { skin: '#151210', pose: 'flat' }); c.restore(); S.text('PAGATE  O  BRUCIA', 0, 300, { font: S.font(40, 'type'), col: '#3a2a20' }); return; }
      K.rect(-360, -460, 720, 920, '#f2ead6', { lift: 0, shadow: 0, key: 'fnp' }); S.text('THE WORLD', 0, -400, { font: S.font(52), col: '#1b1410' }); c.fillStyle = '#1b1410'; c.fillRect(-320, -360, 640, 4);
      S.text('EX-MOB BOSS', 0, -296, { font: S.font(66), col: '#a8241c' }); S.text('SLAIN IN HIS GARDEN', 0, -226, { font: S.font(48), col: '#a8241c' });
      K.rect(-300, -170, 260, 300, '#d9cfb8', { lift: 0, shadow: 0, key: 'fnph' }); c.save(); c.beginPath(); c.rect(-300, -170, 260, 300); c.clip(); c.translate(-170, 10); c.scale(1.05, 1.05); K.head({ ...CAST.nino51, hat: null }, K.EXPR.neutral, { time: 0 }); c.restore();
      S.text('ANTONINO FERRANTE, 51', -170, 160, { font: S.font(18, 'type'), col: '#3a2a1a' }); c.fillStyle = 'rgba(60,50,40,.45)'; for (let i = 0; i < 11; i++) c.fillRect(0, -160 + i * 30, 300 - (i % 3) * 30, 9); for (let i = 0; i < 7; i++) c.fillRect(-320, 200 + i * 30, 640 - (i % 4) * 40, 9); };
    // bottom half
    c.save(); c.beginPath(); c.rect(-380, 0, 760, 480); c.clip(); face(); c.restore();
    K.rect(-360, 0, 720, 460, 'rgba(0,0,0,0)', { lift: 8, key: 'fsh' + kind });
    // top half, folding about y = 0
    const s = Math.cos(fold * Math.PI); c.save(); c.scale(1, s); if (s > 0) { c.beginPath(); c.rect(-380, -480, 760, 480); c.clip(); face(); } else { K.rect(-360, -460, 720, 460, kind === 'letter' ? '#e2d6b8' : '#e8dfc8', { lift: 4, key: 'fback' + kind }); if (kind !== 'letter') { c.fillStyle = 'rgba(60,50,40,.25)'; for (let i = 0; i < 8; i++) c.fillRect(-320, -420 + i * 50, 640, 8); } } c.restore();
    c.strokeStyle = 'rgba(60,40,20,.3)'; c.lineWidth = 2; c.beginPath(); c.moveTo(-360, 0); c.lineTo(360, 0); c.stroke(); c.restore(); };
  window.SB = [
    { id: 'card', t0: 0, draw(u, D, t) { E.chapterCard(u, t, { kicker: 'CHAPTER TWELVE', title: 'THE GARDEN', titleSize: 120, year: '1960', oldRank: 'INFORMANT', rank: 'NOBODY',
        pic: () => { C().save(); C().translate(0, 160); C().scale(1.3, 1.3); K.head(F, K.EXPR.tired, { time: t }); C().restore(); } }); } },
    // somebody / nobody / the new name on a driver's license
    { id: 'name', at: 'A boss is somebody', tr: 'wipe', draw(u, D, t) {
        const tn = rel('A man with a new name', 'A boss is somebody'), tf = rel('Your new name is Anthony Ferris', 'A boss is somebody');
        S.fill('#2a221c'); S.layer(S.mv(u, D, { z: 1.0 }, { z: 1.1 }), 1, () => { const c = C(); c.save(); c.translate(960, 540); c.rotate(-.03);
          K.rect(-520, -300, 1040, 600, '#e8e0c8', { lift: 12, key: 'lic' }); K.rect(-520, -300, 1040, 90, '#3a5a7a', { lift: 2, key: 'lich', shadow: 0 }); S.text('STATE DRIVER LICENSE', 0, -254, { font: S.font(40, 'type'), col: '#efe8da' });
          K.rect(-470, -170, 300, 380, '#d9cfb8', { lift: 3, key: 'licp' }); const blank = seg(u, tn + .2, tn + 1.4);
          c.save(); c.beginPath(); c.rect(-470, -170, 300, 380); c.clip(); c.translate(-320, 40); c.scale(1.25, 1.25); if (blank < 1) { c.save(); c.globalAlpha = 1 - blank; K.head(u < tf ? CAST.nino51h : F, K.EXPR.cold, { time: t }); c.restore(); } if (blank > 0 && u < tf) { c.save(); c.globalAlpha = blank; K.ellipse(0, -10, 62, 74, '#3a3430', { lift: 0, shadow: 0 }); K.rect(-90, 60, 180, 120, '#3a3430', { lift: 0, shadow: 0, key: 'sil' }); c.restore(); } c.restore();
          if (u > tf) { c.save(); c.beginPath(); c.rect(-470, -170, 300, 380); c.clip(); c.translate(-320, 40); c.scale(1.25, 1.25); c.globalAlpha = seg(u, tf, tf + .6); K.head(F, K.EXPR.neutral, { time: t }); c.restore(); }
          S.text('NAME:', -110, -110, { font: S.font(30, 'type'), col: '#5a4a3a', align: 'left' });
          const old = 'ANTONINO FERRANTE', nw = 'ANTHONY FERRIS'; c.save(); c.font = S.font(50, 'type'); c.textAlign = 'left'; c.fillStyle = '#1b1410'; if (u < tf) c.fillText(old, -110, -40); else { c.globalAlpha = .35; c.fillText(old, -110, -40); c.globalAlpha = 1; K.line([[-114, -54], [lerp(-114, 440, seg(u, tf, tf + .5)), -54]], '#a8241c', 7); c.fillText(nw.slice(0, Math.ceil(nw.length * seg(u, tf + .4, tf + 1.6))), -110, 40); } c.restore();
          S.text('ADDRESS:  14 SYCAMORE LANE', -110, 130, { font: S.font(26, 'type'), col: '#5a4a3a', align: 'left' }); S.text('BORN:  ——', -110, 180, { font: S.font(26, 'type'), col: '#5a4a3a', align: 'left' }); c.restore(); });
        S.label(u < tn ? 'A BOSS: SOMEBODY' : 'A NEW NAME: NOBODY', 70, 106, u < tn ? seg(u, .1, .6) : seg(u, tn, tn + .5));
      } },
    // the house with a white fence
    { id: 'town', at: 'You live in a small town in the West', tr: 'wipe', draw(u, D, t) {
        const cam = S.mv(u, D, { x: 60, y: -60, z: 1.0 }, { x: 160, y: 40, z: 1.15 });
        E.westHouse(cam, t, { season: 'summer', leaves: .5, small: true, front: () => K.character(FS, lerp(1900, 1450, ease(seg(u, .3, D - .5))), 1060, { time: t, expr: 'neutral', turn: -.5, scale: 1.0, look: [-1, -.1], pose: u < D - .5 ? { legs: 'walk', phase: t * 6 } : undefined, hold: [null, () => E.suitcase(0, 60, .45, '#6a4a2a')] }) });
        S.label('A SMALL TOWN · OUT WEST', 70, 106, seg(u, .3, 1)); S.label('A WHITE FENCE · A GARDEN', 70, 190, seg(u, 2, 2.7));
      } },
    // main street: insurance, lumber yard, Mass
    { id: 'main', at: 'You sell insurance, badly', tr: 'wipe', draw(u, D, t) {
        const t0 = T('You sell insurance, badly'), tm = T('Nobody here has ever heard') - t0, tj = T('Joey works at the lumber yard') - t0, tl = T('Lucia goes to Mass') - t0;
        const cam = u < tj ? S.mv(u, tj, { x: -560, y: 60, z: 1.3 }, { x: -620, y: 60, z: 1.35 }) : u < tl ? S.mv(u - tj, tl - tj, { x: -620, y: 60, z: 1.35 }, { x: -1100, y: 60, z: 1.35 }) : S.mv(u - tl, D - tl, { x: -1100, y: 60, z: 1.35 }, { x: 420, y: 40, z: 1.3 });
        E.mainStreet(cam, t, { front: () => {
          K.character(FS, 300, 1070, { time: t, expr: u > tm ? 'tired' : 'happy', turn: .4, scale: .85, look: [1, 0], talk: u < tm ? Math.abs(Math.sin(t * 8)) * .4 : 0, pose: u < tm ? { sh: [.3, 1.5], el: [.2, -.4] } : undefined, hold: [null, () => K.rect(-40, -10, 80, 100, '#efe6d0', { lift: 3, key: 'pol' })] });
          K.character(S.person(1800, { age: 60, extra: { hat: 'fedora', hatCol: '#8a7a5a', coat: '#6a5a4a' } }), 520, 1070, { time: t, expr: u > tm - .5 ? 'neutral' : 'worried', turn: -.4 + Math.sin(t * 6) * (u > tm - 1 && u < tm + .5 ? .15 : 0), scale: .85, look: [-1, 0] });
          const jx = lerp(-480, -60, seg(u, tj - .5, tl + 1)); K.character(CAST.joey25, jx, 1070, { time: t, expr: 'neutral', turn: .5, scale: .85, look: [1, 0], pose: { legs: u > tj - .5 && u < tl + 1 ? 'walk' : undefined, phase: t * 6 }, hold: [() => { K.rect(-170, -14, 340, 24, '#c9a06a', { lift: 3, key: 'plank' }); K.rect(-160, 10, 330, 22, '#b88a50', { lift: 3, key: 'plank2' }); }, null] });
          const lx = lerp(1120, 1380, seg(u, tl + .2, D - 1)); if (u > tl - 1) K.character(CAST.lucia50, lx, 1070, { time: t, expr: 'sad', turn: .4, scale: .82, look: [1, -.3], pose: { legs: u < D - 1 ? 'walk' : undefined, phase: t * 5 } }); } });
        if (u > tm && u < tj) S.label('NOBODY HAS HEARD OF MULBERRY STREET', 70, 106, seg(u, tm, tm + .6));
        if (u > tl) S.label('A DAUGHTER WHO DOESN\'T WRITE', 1850, 106, seg(u, tl + 2, tl + 2.6), { align: 'right' });
      } },
    // the fig tree: planting, two winters, still alive
    { id: 'fig', at: 'You plant a fig tree in the garden', tr: 'wipe', draw(u, D, t) {
        const t0 = T('You plant a fig tree'), tw = T('The winters here are too cold') - t0, tt = T('It almost dies twice') - t0, tk = T('You keep it alive anyway') - t0;
        const w1 = seg(u, tw - .2, tw + .3) * (1 - seg(u, tt + .9, tt + 1.2)), w2 = seg(u, tt + 1.2, tt + 1.5) * (1 - seg(u, tk + .6, tk + 1.2));
        const winter = w1 > .5 || w2 > .5, season = winter ? 'winter' : u < tw ? 'summer' : 'spring';
        const leaves = winter ? 0 : u < tw ? .35 : lerp(.15, .6, seg(u, tk + .6, D));
        const cam = S.mv(u, D, { x: -480, y: 160, z: 1.7 }, { x: -470, y: 150, z: 1.85 });
        E.westHouse(cam, t, { season, leaves, small: true, front: () => {
          if (u < tw) K.character(F, 640, 990, { time: t, expr: 'warm', turn: -.5, scale: 1.0, look: [-1, .5], pose: { sh: [.9, .9], el: [-.9, -.9] } });
          if (winter && u > tk - .3) { K.character({ ...FS, coat: '#5a4a3a', sleeve: '#5a4a3a' }, 640, 990, { time: t, expr: 'worried', turn: -.5, scale: 1.0, look: [-1, .3], pose: { sh: [.9, .9], el: [-.9, -.9] } }); C().save(); C().globalAlpha = seg(u, tk - .2, tk + .5); K.poly([[430, 905], [510, 905], [495, 760], [445, 760]], '#a8864e', { lift: 4, key: 'burl' }); K.line([[438, 840], [502, 840]], '#6a4a2a', 4); C().restore(); } } });
        if (u < tw) S.label('LIKE THE ONE AT YOUR MOTHER\'S HOUSE', 70, 106, seg(u, 1, 1.6));
        if (w1 > 0) S.label('WINTER 1958', 70, 106, w1); if (w2 > 0) S.label('WINTER 1959', 70, 106, w2); if (u > tt && u < tk + .6) S.label('IT ALMOST DIES · TWICE', 70, 190, seg(u, tt, tt + .5));
        if (u > tk + .6) S.label('ALIVE', 70, 106, seg(u, tk + .8, tk + 1.3));
      } },
    // two years, nothing happens: you stop checking the street
    { id: 'calm', at: 'For two years, nothing happens', tr: 'dip', draw(u, D, t) {
        const t0 = T('For two years, nothing happens'), ts = T('You stop checking the street') - t0;
        const cam = S.mv(u, D, { x: 300, y: 0, z: 1.05 }, { x: 520, y: 40, z: 1.2 });
        E.westHouse(cam, t, { season: 'summer', leaves: .45, small: true, front: () => {
          E.sedan(1950, 1090, t, { sc: .85 });
          const k = seg(u, ts - .4, D - .3); K.character(FS, lerp(1260, 1820, k), lerp(880, 1060, seg(k, .25, .55)), { time: t, expr: 'warm', turn: .5, scale: lerp(.85, 1.0, seg(k, .25, .55)), look: [1, 0], pose: k > 0 && k < 1 ? { legs: 'walk', phase: t * 6 } : undefined }); } });
        const yr = u < ts * .4 ? '1958' : u < ts * .8 ? '1959' : '1960'; S.label('NOTHING HAPPENS · ' + yr, 70, 106, seg(u, .2, .8)); if (u > ts) S.label('YOU STOP CHECKING THE STREET', 70, 190, seg(u, ts + .3, ts + .9));
      } },
    // the diner: back to the window
    { id: 'diner', at: 'You stop sitting with your back to the wall', tr: 'wipe', draw(u, D, t) {
        const t0 = T('You stop sitting with your back'), tp = T('You start to believe') - t0, tw = T('that a man can simply stop') - t0;
        const cam = u < tp ? S.mv(u, tp, { x: 0, y: 0, z: 1.05 }, { x: 0, y: 0, z: 1.15 }) : S.mv(u - tp, D - tp, { x: -200, y: 80, z: 1.7 }, { x: -200, y: 70, z: 1.85 });
        E.diner(cam, t, { behind: () => { K.character(FS, 760, 1000, { time: t, expr: u > tw ? 'warm' : 'neutral', turn: .1, scale: 1.1, look: [.5, .2], pose: { sh: [.8, .8], el: [-1.4, -1.4] } }); K.character(CAST.joey25, 1180, 1000, { time: t, expr: 'happy', turn: -.3, scale: 1.05, look: [-1, 0], talk: u < tp ? Math.abs(Math.sin(t * 8)) * .4 : 0, pose: { sh: [.8, .8], el: [-1.4, -1.4] } }); } });
        S.label('BACK TO THE WINDOW', 70, 106, seg(u, .4, 1) * (u < tp ? 1 : 0)); if (u > tp) S.label('THE GOVERNMENT\'S PROMISE', 70, 106, seg(u, tp, tp + .5)); if (u > tw) S.label('STOP BEING WHO YOU WERE', 70, 190, seg(u, tw + .3, tw + .9));
      } },
    // Sunday in April: watering the fig tree; the first leaves
    { id: 'sunday', at: 'One Sunday in April', tr: 'dip', draw(u, D, t) {
        const t0 = T('One Sunday in April'), tg = T('You\'re in the garden in your shirtsleeves') - t0, tl = T('It has its first leaves') - t0;
        if (u < tl - .1) { const cam = u < tg ? S.mv(u, tg, { x: 0, y: -60, z: 1.0 }, { x: -60, y: -40, z: 1.08 }) : S.mv(u - tg, tl - tg, { x: -300, y: 120, z: 1.45 }, { x: -340, y: 140, z: 1.6 });
          E.westHouse(cam, t, { season: 'spring', leaves: .4, small: true, front: () => K.character(F, 640, 990, { time: t, expr: 'warm', turn: -.5, scale: 1.0, look: [-1, .4], pose: { sh: [.9, .35], el: [-.6, -.4] }, hold: [canHold(u > tg ? 1 : 0, t), null] }) });
          S.label('SUNDAY · APRIL 1960', 70, 106, seg(u, .3, 1)); if (u < tg) S.label('LUCIA IS AT MASS', 70, 190, seg(u, 1.2, 1.8)); return; }
        const v = u - tl; S.sky('#9cc4e0', '#f2e8d2'); S.layer(S.mv(v, D - tl, { z: 1.0 }, { z: 1.12 }), 1, () => { K.rect(-200, 820, 2400, 400, '#7aa04a', { lift: 2, key: 'clg' }); K.ellipse(960, 880, 600, 80, '#5a4030', { lift: 2 }); E.figTree(960, 1160, 2.8, t, { leaves: .5, small: true });
          const r = K.rng(4); for (let i = 0; i < 14; i++) { const ph = (t * .8 + r()) % 1; K.ellipse(760 + r() * 400, 200 + ph * 900, 5, 8, `rgba(170,210,235,${.8 * (1 - ph)})`, { shadow: 0, texture: false }); } });
        S.glow(960, 300, 700, 'rgba(255,240,200,A)', .5, 'screen'); S.label('FIRST LEAVES', 70, 106, seg(v, .2, .8));
      } },
    // two young men at the gate: good suits, polished city shoes; boys on a corner, once
    { id: 'gate', at: 'Two young men are standing at your gate', tr: 'dip', draw(u, D, t) {
        const t0 = T('Two young men are standing'), tf = T('Twenty-five, maybe') - t0, ts = T('Good suits') - t0, tsh = T('Polished city shoes') - t0, tb = T('When you were taking your oath') - t0;
        if (u < tsh - .1) { const cam = u < tf ? S.mv(u, tf, { x: 120, y: 60, z: 1.0 }, { x: 140, y: 60, z: 1.04 }) : u < ts ? S.mv(u - tf, ts - tf, { x: 760, y: 120, z: 2.0 }, { x: 760, y: 110, z: 2.1 }) : S.mv(u - ts, tsh - ts, { x: 760, y: 280, z: 1.5 }, { x: 760, y: 300, z: 1.55 });
          E.westHouse(cam, t, { season: 'spring', leaves: .45, small: true, front: () => { K.character(F, 640, 990, { time: t, expr: 'worried', turn: .4, scale: 1.0, look: [1, 0], pose: { sh: [.9, .35], el: [-.6, -.4] }, hold: [canHold(0, t), null] });
            K.character(CAST.hit1, 1660, 1060, { time: t, expr: 'neutral', turn: -.4, scale: 1.02, look: [-1, -.05] }); K.character(CAST.hit2, 1790, 1070, { time: t, expr: 'cold', turn: -.4, scale: 1.0, look: [-1, -.05] }); } });
          if (u > tf && u < ts) S.label('TWENTY-FIVE, MAYBE', 70, 106, seg(u, tf, tf + .4)); if (u > ts) S.label('GOOD SUITS', 70, 106, seg(u, ts, ts + .4)); return; }
        if (u < tb - .1) { const v = u - tsh; S.fill('#7aa04a'); S.layer(S.mv(v, tb - tsh, { x: 0, y: 0, z: 1.0 }, { x: 0, y: 30, z: 1.12 }), 1, () => { K.rect(-200, 640, 2400, 600, '#a89a80', { lift: 2, key: 'gpath' }); const r = K.rng(9); for (let i = 0; i < 80; i++) K.ellipse(-100 + r() * 2100, 660 + r() * 420, 6 + r() * 8, 4 + r() * 4, r() > .5 ? '#8a7c64' : '#bcae94', { lift: 1 });
            for (let i = 0; i < 14; i++) K.poly([[-160 + i * 170, 640], [-60 + i * 170, 640], [-60 + i * 170, 120], [-110 + i * 170, 60], [-160 + i * 170, 120]], '#f8f6f0', { lift: 4, key: 'cpk' }); K.rect(-200, 300, 2400, 44, '#f8f6f0', { lift: 3, key: 'cpkr' });
            E.shoes(560, 880, 1.2, t, '#141418', CAST.hit1.trousers); E.shoes(780, 910, 1.2, t + 1, '#141418', CAST.hit1.trousers); E.shoes(1180, 870, 1.15, t + 2, '#2a1810', CAST.hit2.trousers); E.shoes(1400, 900, 1.15, t + 3, '#2a1810', CAST.hit2.trousers); });
          S.label('POLISHED CITY SHOES', 70, 106, seg(v, .2, .7)); return; }
        const v = u - tb; S.mulberry(S.mv(v, D - tb, { x: 0, y: -60, z: 1.15 }, { x: 40, y: -60, z: 1.25 }), t, { front: () => { E.newsboy(t, { ch: CAST.boy60, head: 'WAR!', sub: 'KOREA', shout: [[T('they were boys on a corner') - .2, T('they were boys on a corner') + 2.2]], cry: 'EXTRA!' }); K.character({ ...CAST.boy60, hairCol: '#2a1a12', skin: '#d9a884', hatCol: '#4a3a2a', coat: '#3a4a5a' }, 760, S.GROUND + 8, { time: t, expr: 'happy', turn: .3, scale: .9 }); } });
        desat(.85, 'rgba(240,215,170,.6)'); S.label('BACK THEN · BOYS ON A CORNER', 70, 106, seg(v, .2, .8));
      } },
    // "Mr. Ferris?" … "Joe Lombardo says hello. From Atlanta."
    { id: 'hello', at: '"Mr.', tr: 'wipe', draw(u, D, t) {
        const t0 = T('"Mr.'), tn = T('You don\'t answer') - t0, tk = T('You know what the shoes mean') - t0, ts = T('The second one smiles') - t0, th = T('"Joe Lombardo says hello,"') - t0, ta = T('"From Atlanta."') - t0;
        const onMen = u < tn || (u > ts && u < ta), lip1 = S.talk(t, '"Mr.') + S.talk(t, 'Ferris?"'), lip2 = S.talk(t, '"Joe Lombardo says hello,"') + S.talk(t, '"From Atlanta."');
        const cam = onMen ? (u < tn ? S.mv(u, tn, { x: 760, y: 110, z: 2.0 }, { x: 760, y: 100, z: 2.15 }) : S.mv(u - ts, ta - ts, { x: 820, y: 110, z: 2.2 }, { x: 820, y: 100, z: 2.35 })) : (u < ts ? S.mv(u - tn, ts - tn, { x: -330, y: 70, z: 2.1 }, { x: -330, y: 60, z: 2.25 }) : S.mv(u - ta, D - ta, { x: -330, y: 60, z: 2.3 }, { x: -330, y: 50, z: 2.6 }));
        const can = !onMen && u > ta ? seg(u, ta + .8, D) : 0;
        E.westHouse(cam, t, { season: 'spring', leaves: .45, small: true, front: () => { K.character(F, 640, 990, { time: t, expr: u > ta ? K.mixExpr('sad', 'shocked', .3) : u > tk ? 'worried' : 'neutral', turn: .4, scale: 1.0, look: u > tk && u < ts ? [.8, .9] : [1, 0], pose: { sh: [lerp(.9, .5, can), .35], el: [lerp(-.6, -.2, can), -.4] }, hold: [canHold(0, t), null] });
            K.character(CAST.hit1, 1660, 1060, { time: t, expr: 'neutral', turn: -.4, scale: 1.02, look: [-1, -.05], talk: lip1 }); K.character(CAST.hit2, 1790, 1070, { time: t, expr: u > ts ? 'smug' : 'cold', turn: -.4, scale: 1.0, look: [-1, -.05], talk: lip2 }); } });
        if (u < tn) S.label('“MR. FERRIS?”', 70, 106, seg(u, .1, .5)); if (u > tk && u < ts) S.label('YOU KNOW WHAT THE SHOES MEAN', 70, 106, seg(u, tk, tk + .5));
        if (u > th && u < ta + .2) S.label('“JOE LOMBARDO SAYS HELLO.”', 70, 106, seg(u, th, th + .4)); if (u > ta) S.label('“FROM ATLANTA.”', 70, 106, seg(u, ta, ta + .4));
      } },
    // the watering can falls onto the grass; fade to black
    { id: 'can', at: 'The watering can falls onto the grass', tr: 'flash', draw(u, D, t) {
        S.sky('#9cc4e0', '#f2e8d2'); const k = seg(u, .1, .9);
        S.layer(S.mv(u, D, { x: 0, y: 0, z: 1.1 }, { x: 0, y: 40, z: 1.2 }), 1, () => { K.rect(-200, 560, 2400, 700, '#7aa04a', { lift: 2, key: 'cgr' }); const r = K.rng(21); for (let i = 0; i < 160; i++) { const x = -100 + r() * 2100, y = 580 + r() * 560; K.line([[x, y], [x + (r() - .5) * 14, y - 20 - r() * 20]], r() > .5 ? '#5a8a3a' : '#8ab85a', 3); }
          const sp = seg(u, 1.1, 3); if (sp > 0) K.ellipse(1180, 870, 60 + sp * 220, 14 + sp * 40, `rgba(90,130,150,${.55 * (1 - seg(u, 3, D) * .3)})`, { shadow: 0, texture: false });
          K.poly([[440, -200], [560, -200], [570, 830], [430, 830]], '#5a5a62', { lift: 5, key: 'nleg1' }); K.poly([[600, -200], [720, -200], [730, 850], [590, 850]], '#5a5a62', { lift: 5, key: 'nleg2' }); K.blob([[400, 860], [580, 820], [600, 870], [390, 880]], '#4a3020', { lift: 4 }); K.blob([[560, 880], [740, 840], [760, 890], [550, 900]], '#4a3020', { lift: 4 });
          C().save(); C().scale(-1, 1); E.wateringCan(-lerp(1000, 1160, k), lerp(-120, 880, k * k), 1.5, lerp(-.2, 1.35, k), t, u > 1.1 ? 1 : 0); C().restore(); });
        const c = C(); c.save(); c.globalAlpha = seg(u, 1.6, D - .3); c.fillStyle = '#000'; c.fillRect(0, 0, 1920, 1080); c.restore();
      } },
    // the next morning: a new boy on the corner, the worst headline
    { id: 'news', at: 'The next morning, on a corner in Manhattan', tr: 'dip', draw(u, D, t) {
        const t0 = T('The next morning, on a corner'), tw = T('The worse the news') - t0, s1 = T('He shouts the worst headline'), s2 = T('The worse the news');
        const cam = S.mv(u, D, { x: -200, y: -260, z: 1.0 }, { x: 100, y: -60, z: 1.35 });
        S.mulberry(cam, t, { night: false, snow: false, front: () => E.newsboy(t, { ch: CAST.boy60, head: 'BOSS SLAIN', sub: 'OUT WEST', cry: 'EX-MOB BOSS SLAIN!', shout: [[s1 + .2, s1 + 2.4], [s2 + .1, s2 + 2.2]], left: Math.max(2, 12 - Math.floor(seg(u, tw, D) * 10)) }) });
        S.label('MULBERRY STREET · APRIL 1960', 70, 106, seg(u, .3, 1)); if (u > tw) S.label('THE WORSE THE NEWS, THE FASTER IT SELLS', 70, 190, seg(u, tw, tw + .6));
      } },
    // the bakery: Sal reads it twice, folds it, goes back to work
    { id: 'sal', at: 'In a bakery on Mulberry Street, an old patrolman', tr: 'wipe', draw(u, D, t) {
        const t0 = T('In a bakery on Mulberry Street, an old'), tt = T('He reads it twice') - t0, tf = T('Then he folds the paper') - t0, tb = T('the way a baker once folded') - t0, tg = T('and goes back to work') - t0;
        if (u < tf - .1 || u > tg - .1) { const back = u > tg - .1, kn = back ? Math.sin(t * 5) : 0;
          const cam = back ? S.mv(u - tg, D - tg, { x: -200, y: 40, z: 1.05 }, { x: -160, y: 20, z: 1.12 }) : u < tt ? S.mv(u, tt, { x: -200, y: 40, z: 1.05 }, { x: -140, y: 0, z: 1.2 }) : S.mv(u - tt, tf - tt, { x: -60, y: -60, z: 1.6 }, { x: -60, y: -70, z: 1.75 });
          const look = back ? [0, .9] : u < tt ? [0, .9] : [Math.sin((u - tt) * 2.4) * .6, .9];
          S.bakeryIn(cam, t, { fire: true, year: '1960', yellow: 1, behind: () => K.character(CAST.salOld, 880, 860, { time: t, expr: back ? 'tired' : u > tt ? K.mixExpr('sad', 'tired', .4) : 'neutral', turn: .05, scale: 1.15, look, pose: back ? { sh: [.5 + kn * .08, .5 - kn * .08], el: [-1.2, -1.2] } : { sh: [.35, .35], el: [-1.4, -1.4] } }),
            front: () => { if (back) { K.blob([[700, 640], [1000, 640], [980, 600], [880, 586], [720, 600]], '#efe2c4', { lift: 4 }); C().save(); C().translate(1060, 636); C().rotate(-.05); K.rect(-70, -10, 140, 14, '#e8e0cc', { lift: 3, key: 'fold4' }); C().restore(); }
              else { C().save(); C().translate(880, 650); C().scale(1, .32); C().rotate(.04); K.rect(-170, -200, 340, 400, '#f2ead6', { lift: 3, key: 'cpap' }); S.text('BOSS SLAIN', 0, -140, { font: S.font(56), col: '#a8241c' }); C().fillStyle = 'rgba(60,50,40,.45)'; for (let i = 0; i < 8; i++) C().fillRect(-140, -60 + i * 34, 280 - (i % 3) * 30, 12); C().restore(); } } });
          if (!back) S.label('SAL · STILL A PATROLMAN', 70, 106, seg(u, .4, 1)); if (u > tt && !back) S.label('HE READS IT TWICE', 70, 190, seg(u, tt, tt + .5)); return; }
        // the fold, and the rhyme with the letters his father-in-law used to fold
        const v = u - tf, letter = seg(u, Math.max(tf + 1.3, tb - .2), Math.max(tf + 1.8, tb + .4));
        S.fill('#5a3e2e'); S.layer(S.mv(v, tg - tf, { z: 1.0 }, { z: 1.08 }), 1, () => {
          if (letter < 1) { C().save(); C().globalAlpha = 1 - letter; paper(960, 560, .95, -.03, t, ease(seg(v, .05, 1.3)), 'news'); C().restore(); }
          if (letter > 0) { C().save(); C().globalAlpha = letter; paper(960, 560, .95, .02, t, ease(seg(u, tb + .4, tb + 1.8)), 'letter'); C().restore(); }
          K.bigHand(1400, lerp(760, 640, Math.sin(seg(v, .2, 1.8) * Math.PI)), 1.4, -.6, { skin: CAST.salOld.skin, pose: 'flat', sleeve: '#efe7d6' }); });
        if (letter > 0) desat(.8 * letter, `rgba(240,215,170,${.5 * letter})`);
        if (letter > 0) S.label('THE WAY A BAKER ONCE FOLDED LETTERS', 70, 106, letter);
      } },
    // Everybody pays.
    { id: 'pays', at: 'Everybody pays.', tr: 'dip', draw(u, D, t) {
        S.fill('#0e0a08'); const k = seg(u, .1, .9);
        const c = C(); c.save(); c.globalAlpha = k; c.translate(960, 540); const s = lerp(1.08, 1, ease(k)); c.scale(s, s); S.text('EVERYBODY PAYS.', 0, 0, { font: S.font(120), col: '#efe6d0' }); c.restore();
        S.grade({ vig: 'rgba(0,0,0,.7)' });
      } },
  ];
})();
