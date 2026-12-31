// CHAPTER V — THE SAINT (1927)
(function () {
  const G0 = 900, T = S.T, C = () => K.ctx();
  const rel = (a, b) => T(a) - T(b);
  const N = CAST.nino21;
  const BR = '#3a4664'; const bridge = (t) => { const c = C(); for (const tx of [300, 1500]) { K.rect(tx - 60, 260, 120, 520, BR, { lift: 2, key: 'brt' + tx }); c.fillStyle = '#1a2236'; c.fillRect(tx - 34, 330, 24, 90); c.fillRect(tx + 10, 330, 24, 90); }
    c.strokeStyle = BR; c.lineWidth = 5; c.beginPath(); c.moveTo(-400, 700); c.quadraticCurveTo(-50, 640, 300, 270); c.quadraticCurveTo(900, 640, 1500, 270); c.quadraticCurveTo(1850, 640, 2300, 700); c.stroke();
    c.lineWidth = 1.5; for (let x = -300; x < 2300; x += 40) { const y = x < 300 ? 700 - (x + 400) / 700 * 430 : x < 1500 ? 270 + Math.sin((x - 300) / 1200 * Math.PI) * 330 : 270 + (x - 1500) / 800 * 430; c.beginPath(); c.moveTo(x, Math.min(y, 690)); c.lineTo(x, 700); c.stroke(); }
    K.rect(-400, 690, 2800, 30, BR, { lift: 2, key: 'brd' }); c.fillStyle = '#f2c97a'; for (let i = 0; i < 30; i++) c.fillRect(-380 + i * 92, 700, 6, 6); };
  window.SB = [
    { id: 'card', t0: 0, draw(u, D, t) { E.chapterCard(u, t, { kicker: 'CHAPTER FIVE', title: 'THE SAINT', titleSize: 150, year: '1927', oldRank: 'RUMRUNNER', rank: 'MADE MAN',
        pic: () => { C().save(); C().translate(0, 160); C().scale(1.3, 1.3); K.head(N, K.EXPR.cold, { time: t }); C().restore(); } }); } },
    // works for the family → belongs to it
    { id: 'belongs', at: 'A rumrunner works for the family', tr: 'wipe', draw(u, D, t) {
        const tb = rel('A made man belongs to it', 'A rumrunner works for the family');
        const cam = S.mv(u, D, { x: 0, y: 120, z: 1.25 }, { x: 0, y: 60, z: 1.45 });
        S.fill('#2a2020'); S.layer(cam, .7, () => S.wallpaper(['#3e3438', '#383034'], 100));
        S.layer(cam, 1, () => { K.character(N, 960, 1160, { time: t, expr: u > tb ? 'cold' : 'neutral', turn: .1, scale: 1.2, look: [0, u > tb ? .4 : 0] });
          const k = seg(u, tb + .2, tb + .9); if (k > 0) { const c = C(); c.save(); c.translate(1010, lerp(300, 860, K.ease(k))); c.rotate(.12 * Math.sin(t * 2) * (1 - k * .6));
            K.line([[-60, -80], [0, 0]], '#8a7a5a', 3); K.poly([[0, -20], [150, -20], [180, 20], [150, 60], [0, 60]], '#e9dcc0', { lift: 5, key: 'tag' }); K.ellipse(20, 20, 8, 8, '#8a7a5a', { lift: 0 });
            S.text('PROPERTY OF', 85, 4, { font: S.font(16, 'type'), col: '#3a2a1a' }); S.text('THE FAMILY', 85, 32, { font: S.font(20), col: '#a8241c' }); c.restore(); } });
        S.label('WORKS FOR', 70, 106, seg(u, .3, 1.1) * (1 - seg(u, tb - .2, tb)));
        S.label('BELONGS TO', 70, 106, seg(u, tb, tb + .8));
      } },
    // put on your good suit
    { id: 'suit', at: 'One night, Carmine tells you', tr: 'wipe', draw(u, D, t) {
        const cam = S.mv(u, D, { x: 60, y: 40, z: 1.3 }, { x: 90, y: 20, z: 1.5 });
        S.room(cam, t, { steam: false, front: () => K.character(N, 1000, G0 + 10, { time: t, expr: K.mixExpr('neutral', 'smug', seg(u, 1, 2.2)), turn: .15, scale: 1.15, look: [-.2, .3], pose: { sh: [.35 + .05 * Math.sin(t * 5), .35 - .05 * Math.sin(t * 5)], el: [-2.5, -2.5] } }) });
        S.label('YOUR GOOD SUIT', 70, 106, seg(u, .4, 1.2));
      } },
    // the drive to Brooklyn in silence
    { id: 'drive', at: 'He drives you to a house in Brooklyn', tr: 'wipe', draw(u, D, t) {
        const cam = S.mv(u, D, { x: -100, y: 60, z: 1.05 }, { x: 100, y: 60, z: 1.15 });
        E.night(cam); S.layer(cam, .35, () => bridge(t));
        S.layer(cam, .6, () => { const c = C(); c.fillStyle = '#0e1220'; c.fillRect(-800, 720, 3600, 600); });
        S.layer(cam, 1, () => { E.sedan(960, 1000, t, { carmine: true, expr: 'cold', sc: 1.05 });
          const c = C(); c.save(); c.beginPath(); c.rect(960 - 190 * 1.05, 1000 - 260 * 1.05, 340 * 1.05, 90 * 1.05); c.clip(); c.globalCompositeOperation = 'screen';
          for (let i = 0; i < 3; i++) { const lx = 1400 - ((t * 500 + i * 380) % 1100); const g = c.createLinearGradient(lx - 60, 0, lx + 60, 0); g.addColorStop(0, 'rgba(255,220,150,0)'); g.addColorStop(.5, 'rgba(255,220,150,.45)'); g.addColorStop(1, 'rgba(255,220,150,0)'); c.fillStyle = g; c.fillRect(lx - 60, 700, 120, 120); } c.restore();
          K.rect(-600, 1040, 3200, 200, '#16161a', { lift: 3, key: 'drr' }); });
        S.label('BROOKLYN', 70, 106, seg(u, .4, 1.2)); S.label('NOT A WORD', 1850, 106, seg(u, 2.2, 3), { align: 'right' });
      } },
    // the long table: a gun, a knife, a saint
    { id: 'table', at: 'In a back room there\'s a long table', tr: 'dip', draw(u, D, t) {
        const t0 = T('In a back room'), tg = T('a gun,') - t0, tk = T('a knife,') - t0, ts = T('a small paper card') - t0;
        const cam = u < tg ? S.mv(u, tg, { x: 0, y: -40, z: 1.0 }, { x: 0, y: 40, z: 1.12 }) : u < tk ? S.mv(u - tg, tk - tg, { x: -340, y: 190, z: 2.2 }, { x: -320, y: 190, z: 2.3 }) : u < ts ? S.mv(u - tk, ts - tk, { x: 360, y: 190, z: 2.2 }, { x: 340, y: 190, z: 2.3 }) : S.mv(u - ts, D - ts, { x: 0, y: 190, z: 2.4 }, { x: 0, y: 195, z: 3.0 });
        E.ritual(cam, t, {});
        if (u > tg && u < tk) S.label('A GUN', 70, 106, seg(u, tg, tg + .6)); if (u > tk && u < ts) S.label('A KNIFE', 70, 106, seg(u, tk, tk + .6)); if (u > ts) S.label('A SAINT', 70, 106, seg(u, ts + .4, ts + 1.2));
      } },
    // the men around the table
    { id: 'men', at: 'Around the table sit men', tr: 'wipe', draw(u, D, t) {
        const cam = S.mv(u, D, { x: -200, y: -80, z: 1.15 }, { x: 200, y: -80, z: 1.15 });
        E.ritual(cam, t, { men: () => { const ids = [CAST.oldman2, S.person(950, { female: false, extra: { hat: 'fedora', outfit: 'suit', coat: '#2a2a30' } }), CAST.oldman1, CAST.carmine, S.person(951, { female: false, extra: { outfit: 'suit', coat: '#3a3030', moustache: 1 } }), S.person(952, { female: false, extra: { outfit: 'suit', coat: '#2e3034' } })];
          ids.forEach((ch, i) => K.character(ch, 120 + i * 340, 960, { time: t, expr: ch === CAST.carmine ? 'neutral' : 'cold', turn: (960 - (120 + i * 340)) / 1400, scale: 1.05, look: [(960 - (120 + i * 340)) / 900, .25], pose: { sh: [.7, .7], el: [-1.3, -1.3] } })); } });
        S.label('MEN YOU HAVE ONLY HEARD ABOUT', 960, 1010, seg(u, .5, 1.6), { align: 'center' });
      } },
    // the needle, the blood, the saint
    { id: 'prick', at: 'They prick your trigger finger', tr: 'wipe', draw(u, D, t) {
        const nk = seg(u, .6, 1.6), drop = seg(u, 2.0, 3.0);
        S.fill('#160e0c'); S.layer(S.mv(u, D, { z: 1.0 }, { z: 1.12 }), 1, () => {
          K.rect(200, 860, 1520, 300, '#e4dcc6', { lift: 6, key: 'prt' });
          E.saintCard(960, 940, 1.0, -.03, t, { blood: seg(u, 2.9, 3.4) });
          K.bigHand(900, 300, 1.6, Math.PI - .15, { skin: N.skin, pose: 'point', sleeve: '#33363e', cuff: '#efe8da' });
          const fx = 900 + 48 * 1.6, fy = 300 + 100 * 1.6; // fingertip (rotated hand: fingers point down)
          const c = C(); c.save(); c.translate(lerp(1500, fx + 40, ease(nk)) - seg(u, 1.6, 2.0) * 40, lerp(200, fy, ease(nk))); c.rotate(-.75); c.fillStyle = '#c9ced6'; c.fillRect(0, -3, 300, 6); c.fillStyle = '#e4e8ee'; c.beginPath(); c.moveTo(0, -3); c.lineTo(-24, 0); c.lineTo(0, 3); c.fill(); c.restore();
          if (u > 1.5) { const r = 6 + 10 * seg(u, 1.5, 2.0); const dy = lerp(0, 940 - fy - 20, drop * drop); if (drop < 1) K.blob([[fx - r * .8, fy + dy], [fx, fy + dy - r * 1.6], [fx + r * .8, fy + dy], [fx, fy + dy + r]], '#a8141a', { shadow: 0 }); }
        });
        S.label('THE TRIGGER FINGER', 70, 106, seg(u, .3, 1.1));
      } },
    // the card burns in your cupped hands
    { id: 'burn', at: 'They set the card on fire', tr: 'wipe', draw(u, D, t) {
        const th = rel('You hold it while it burns', 'They set the card on fire'), tw = rel('And you repeat the words', 'They set the card on fire');
        const burn = seg(u, .8, D + 1.2) * .8, fl = Math.sin(t * 13) * .5 + .5;
        const cam = u < tw ? S.mv(u, tw, { x: 0, y: 0, z: 1.0 }, { x: 0, y: 20, z: 1.2 }) : S.mv(u - tw, D - tw, { x: 0, y: 80, z: 1.15 }, { x: 0, y: 60, z: 1.3 });
        S.fill('#0e0806'); S.layer(cam, 1, () => {
          if (u > tw) K.character({ ...N }, 960, 1180, { time: t, expr: 'cold', turn: 0, scale: 1.6, look: [0, .7], talk: S.talk(t, 'And you repeat the words after them') * .4 });
          const hy = u > tw ? 200 : 0; K.bigHand(880, 820 + hy, 1.5, .35, { skin: N.skin, pose: 'cup', curl: .25, sleeve: '#33363e', cuff: '#efe8da' }); K.bigHand(1040, 820 + hy, 1.5, -.35, { skin: N.skin, pose: 'cup', curl: .25, sleeve: '#33363e', cuff: '#efe8da', flip: true });
          const k = seg(u, .2, 1.2); E.saintCard(960, lerp(380, 660, ease(k)) + hy, .9, lerp(.3, -.05, k), t, { burn, blood: 1 });
        });
        S.glow(960, 600, 900, 'rgba(255,140,50,A)', .55 + .15 * fl, 'screen'); S.grade({ vig: 'rgba(0,0,0,.75)' });
        if (u > th && u < tw) S.label('HOLD IT WHILE IT BURNS', 960, 1010, seg(u, th, th + 1), { align: 'center' });
        if (u > tw) S.label('IN SICILIAN', 70, 106, seg(u, tw + .3, tw + 1));
      } },
    // the oath
    { id: 'oath', at: 'As this saint burns', tr: 'flash', draw(u, D, t) {
        const t0 = T('As this saint burns'), l2 = T('so may my soul burn') - t0, l3 = T('if I betray the family') - t0;
        const fl = Math.sin(t * 13) * .5 + .5; const cam = S.mv(u, D, { x: 0, y: 230, z: 2.0 }, { x: 0, y: 240, z: 2.3 });
        S.fill('#0e0806'); S.layer(cam, 1, () => { K.character(N, 960, 1400, { time: t, expr: K.mixExpr('cold', 'tired', .3), turn: 0, scale: 1.4, look: [0, .6], talk: S.talk(t, 'As this saint burns, so may my soul burn, if I betray the family.') * .5 });
          E.flame(960, 1050, 90, t, 1, 1); E.flame(925, 1050, 60, t, 1, 4); });
        S.glow(960, 820, 800, 'rgba(255,140,50,A)', .7 + .2 * fl, 'screen'); S.grade({ vig: 'rgba(0,0,0,.8)' });
        const lines = [['COME BRUCIA QUESTO SANTO,', 'AS THIS SAINT BURNS,', 0], ['COSÌ BRUCI LA MIA ANIMA,', 'SO MAY MY SOUL BURN,', l2], ['SE TRADISCO LA FAMIGLIA.', 'IF I BETRAY THE FAMILY.', l3]];
        lines.forEach(([it, en, at], i) => { const k = seg(u, at, at + .8); if (k <= 0) return; S.text(it, 960, 150 + i * 90, { font: S.font(46), col: '#f2c97a', alpha: Math.min(1, k * 2) }); S.text(en, 960, 192 + i * 90, { font: S.font(24, 'type'), col: '#efe3c8', alpha: Math.min(1, k * 2) * .8 }); });
      } },
    // made man: the pyramid; untouchable; answer any time
    { id: 'made', at: 'From tonight, you are a made man', tr: 'wipe', draw(u, D, t) {
        const t0 = T('From tonight, you are a made man'), ts = T('A soldier of the family') - t0, tn = T('Nobody can touch you') - t0, ta = T('And you must answer') - t0;
        if (u < ta - .1) { const cam = S.mv(u, ta, { x: 0, y: -60, z: 1.0 }, { x: 160, y: 200, z: 1.5 });
          E.pyramid(cam, t, u + 1.2, { you: seg(u, ts, ts + 1.2), shield: seg(u, tn + .5, tn + 1.2) });
          S.stamp('MADE MAN', 1500, 200, seg(u, .3, .8), { size: 60 }); if (u > tn) S.label('UNTOUCHABLE — WITHOUT PERMISSION FROM THE TOP', 960, 1010, seg(u, tn, tn + 1.6), { align: 'center', size: 28 }); return; }
        const v = u - ta, ring = (Math.floor(t * 2.2) % 2) ? 1 : 0;
        S.fill('#1a1414'); S.layer(S.mv(v, D - ta, { z: 1.0 }, { z: 1.15 }), 1, () => { K.rect(-200, 760, 2400, 400, '#3a2a20', { lift: 6, key: 'pht' }); E.phone(800, 800, 1.3, t, ring);
          const c = C(); c.save(); c.translate(1380, 440); K.ellipse(0, 0, 160, 160, '#2a2420', { lift: 6 }); K.ellipse(0, 0, 140, 140, '#efe8d6', { lift: 1 }); c.save(); c.rotate(3 / 12 * Math.PI * 2 + .1); K.rect(-6, -80, 12, 86, '#1b1410', { lift: 2 }); c.restore(); c.save(); c.rotate(.1); K.rect(-4, -120, 8, 124, '#1b1410', { lift: 2 }); c.restore(); c.restore(); });
        S.label('ANY TIME.', 70, 106, seg(v, .3, 1)); S.label('FOR ANYTHING.', 70, 190, seg(v, T('For anything') - T('And you must answer'), T('For anything') - T('And you must answer') + .8));
      } },
    // family before mother, sister, God
    { id: 'before', at: 'The family comes before your mother', tr: 'wipe', draw(u, D, t) {
        const t0 = T('The family comes before your mother'), cards = [['THE FAMILY', 0, '#a8241c'], ['YOUR MOTHER', T('Before your sister') - t0 - .9, '#3a2a1a'], ['YOUR SISTER', T('Before your sister') - t0 + .1, '#3a2a1a'], ['GOD', T('Before God') - t0 + .1, '#3a2a1a']];
        S.fill('#2a221c'); S.layer(S.mv(u, D, { z: 1.0 }, { z: 1.08 }), 1, () => cards.forEach(([txt, at, col], i) => { const k = seg(u, at, at + .6); if (k <= 0) return; const y = 180 + i * 230, x = 960 + (i % 2 ? 40 : -40) * (i > 0);
          const c = C(); c.save(); c.translate(x, lerp(-200, y, K.ease(k))); c.rotate(((i * 37) % 7 - 3) * .015); K.rect(-380, -90, 760, 180, i ? '#e9dcc0' : '#efe3c8', { lift: 10 + (1 - k) * 20, key: 'bc' + i }); S.text(txt, 0, 4, { font: S.font(i ? 60 : 76), col });
          if (i === 3) { K.rect(-330, -50, 18, 100, '#8a7a5a', { lift: 2, key: 'bcx1' }); K.rect(-356, -24, 70, 18, '#8a7a5a', { lift: 2, key: 'bcx2' }); } c.restore(); }));
        S.label('1.', 360, 180, seg(u, .3, .8), { size: 30 });
      } },
    // the feast until dawn; old men kiss you; Carmine almost drunk, telling stories
    { id: 'feast', at: 'Afterwards, there\'s wine and food', tr: 'dip', draw(u, D, t) {
        const t0 = T('Afterwards, there\'s wine'), tk = T('old men kiss you') - t0, tc = T('Carmine is happy') - t0, ts = T('He tells you stories') - t0;
        const dawn = seg(u, 0, D) * .9;
        const cam = u < tc ? S.mv(u, tc, { x: -120, y: 0, z: 1.05 }, { x: -260, y: -80, z: 1.5 }) : S.mv(u - tc, D - tc, { x: 120, y: -60, z: 1.35 }, { x: 160, y: -80, z: 1.6 });
        E.feast(cam, t, { dawn, people: () => {
          const kiss = seg(u, tk, tk + .5) * (1 - seg(u, tk + 1.6, tk + 2.2)), side = u - tk > 1 ? 1 : -1;
          K.character(CAST.oldman1, lerp(320, 560 + (side > 0 ? 0 : -10), kiss), 1000, { time: t, expr: 'warm', turn: .6, scale: 1.05, look: [1, 0], headTilt: kiss * .25 * -side, pose: { sh: [1.3 * kiss, 1.3 * kiss], el: [-.6, -.6] } });
          K.character(N, 720, 1000, { time: t, expr: u > tk ? K.mixExpr('neutral', 'smug', .5) : 'neutral', turn: -.2, scale: 1.05, look: [-1, 0] });
          K.character(CAST.oldman2, 120, 1000, { time: t, expr: 'happy', turn: .5, scale: 1.0, look: [1, 0] });
          K.character(CAST.carmine, 1240, 1000, { time: t, expr: u > tc ? 'grin' : 'happy', turn: -.4, scale: 1.1, look: [-1, .1], headTilt: u > tc ? .08 * Math.sin(t * 1.7) : 0, blush: .6, talk: u > ts ? Math.abs(Math.sin(t * 8)) * .6 : 0,
            pose: { sh: [.4, .9 + .1 * Math.sin(t * 2)], el: [-.4, -2.3] }, hold: [null, () => { K.poly([[-14, -30], [14, -30], [8, 6], [-8, 6]], 'rgba(220,230,240,.55)', { lift: 2, key: 'cgl' }); K.poly([[-11, -20], [11, -20], [7, 4], [-7, 4]], '#7a1a24', { lift: 0, shadow: 0, key: 'cgw' }); }] });
          K.character(S.person(953, { female: false, extra: { outfit: 'suit', coat: '#3a3030', moustache: 1 } }), 1700, 1000, { time: t, expr: 'happy', turn: -.5, scale: 1.0, look: [-1, 0] });
        } });
        S.label('UNTIL DAWN', 70, 106, seg(u, .5, 1.3) * (1 - seg(u, tc - .3, tc)));
        if (u > tc) S.label('ALMOST DRUNK', 1850, 106, seg(u, tc + .3, tc + 1.1), { align: 'right' });
      } },
    // how he started: envelopes, the Black Hand
    { id: 'started', at: 'How he started', tr: 'dip', draw(u, D, t) {
        const t0 = T('How he started'), tl = T('Letters slid under shop doors') - t0, th = T('with a drawing of a black hand') - t0;
        if (u < tl - .1) { E.door(S.mv(u, tl, { x: 0, y: 260, z: 1.3 }, { x: 0, y: 360, z: 1.55 }), t, seg(u, T('With envelopes') - t0 - .2, tl - .2)); }
        else E.letter(S.mv(u - tl, D - tl, { x: 0, y: 0, z: 1.05 }, { x: -150, y: 0, z: 1.3 }), t, u, { stampT: th + .3 });
        const c = C(); c.save(); c.globalCompositeOperation = 'color'; c.fillStyle = 'rgba(140,100,60,.55)'; c.fillRect(0, 0, 1920, 1080); c.restore();
        S.label('1905 · MULBERRY STREET', 70, 106, seg(u, .4, 1.2));
      } },
    // "Bakers always pay."
    { id: 'bakers', at: '"Bakers were the best,"', tr: 'flash', draw(u, D, t) {
        const t0 = T('"Bakers were the best,"'), tp = T('"Bakers always pay."') - t0;
        const cam = S.mv(u, D, { x: 290, y: -70, z: 2.0 }, { x: 290, y: -80, z: 2.3 });
        E.feast(cam, t, { dawn: .9, people: () => { K.character(CAST.carmine, 1240, 1000, { time: t, expr: u > tp ? 'grin' : 'happy', turn: -.4, scale: 1.1, look: [-1, .1], blush: .6, headTilt: .1 * Math.sin(t * 6) * (u < tp ? 1 : .3),
          talk: S.talk(t, '"Bakers were the best,"') + S.talk(t, '"Bakers always pay."') + (u > 1.2 && u < tp - .4 ? Math.abs(Math.sin(t * 11)) * .7 : 0), pose: { sh: [.4, .9], el: [-.4, -2.3] },
          hold: [null, () => { K.poly([[-14, -30], [14, -30], [8, 6], [-8, 6]], 'rgba(220,230,240,.55)', { lift: 2, key: 'cgl' }); K.poly([[-11, -20], [11, -20], [7, 4], [-7, 4]], '#7a1a24', { lift: 0, shadow: 0, key: 'cgw' }); }] }); } });
        if (u > tp) S.stamp('BAKERS ALWAYS PAY', 960, 1010, seg(u, tp + .2, tp + .7), { size: 60 });
      } },
    // you laugh too
    { id: 'laugh', at: 'You laugh too', tr: 'dip', draw(u, D, t) {
        const tp = rel('You keep laughing until he pours', 'You laugh too');
        const cam = S.mv(u, D, { x: -220, y: -20, z: 1.9 }, { x: -190, y: 0, z: 1.75 });
        E.feast(cam, t, { dawn: .92, people: () => { K.character(N, 720, 1000, { time: t, expr: K.mixExpr('cold', 'grin', .55 + .1 * Math.sin(t * 9)), turn: .25, scale: 1.05, look: [1, 0], talk: Math.abs(Math.sin(t * 9)) * .35, headTilt: .04 * Math.sin(t * 9) });
        }, front: () => { const pk = seg(u, tp + .3, tp + 1.2); if (pk > 0) { const c = C(); c.save(); c.translate(lerp(1200, 930, K.ease(pk)), 600); c.rotate(-lerp(0, 1.9, pk)); K.rect(-22, -150, 44, 150, '#3a1a20', { lift: 6, key: 'pbot' }); K.rect(-10, -200, 20, 52, '#3a1a20', { lift: 5, key: 'pbn' }); c.restore();
            if (pk > .9) K.line([[862, 690], [862, 712]], '#7a1a24', 6); }
          K.poly([[842, 700], [882, 700], [872, 736], [852, 736]], 'rgba(220,230,240,.55)', { lift: 2, key: 'ngl' }); K.poly([[846, 712 + 18 * (1 - seg(u, tp + 1.1, D))], [878, 712 + 18 * (1 - seg(u, tp + 1.1, D))], [871, 734], [853, 734]], '#7a1a24', { lift: 0, shadow: 0 }); K.rect(859, 736, 6, 26, 'rgba(220,230,240,.6)', { lift: 1, key: 'ngs' }); } });
      } },
    // the saint inside your jacket
    { id: 'medal', at: 'Saint Anthony is pinned inside your jacket', tr: 'dip', draw(u, D, t) {
        E.medal(S.mv(u, D, { z: 1.2, x: 180 }, { z: 1.6, x: 340, y: -20 }), t, u, { pin: 1, hand: false });
        const c = C(); const beat = Math.max(0, Math.sin(t * 7.5)) ** 8; c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = `rgba(120,60,50,${.12 * beat})`; c.fillRect(0, 0, 1920, 1080); c.restore();
        S.label('AGAINST YOUR RIBS', 70, 106, seg(u, 1.4, 2.4));
      } },
  ];
})();
