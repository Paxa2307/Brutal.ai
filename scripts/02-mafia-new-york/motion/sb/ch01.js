// CHAPTER I — THE CORNER (1915)
(function () {
  const G0 = 900, T = S.T, TE = S.TE;
  const C = () => K.ctx();
  const card = (id, at, extra = {}) => ({ id, at, ...extra });
  window.SB = [
    // newspaper front page
    { id: 'card', t0: 0, draw(u, D, t) {
        S.paper(u, { k: seg(u, .2, 1.6), kicker: 'CHAPTER ONE', title: 'THE CORNER', year: '1915', pic: () => { C().save(); C().translate(0, 160); C().scale(1.3, 1.3); K.head(CAST.nino9, K.EXPR.happy, { time: t }); C().restore(); } });
        S.stamp('NEWSBOY', 1320, 830, seg(u, 2.4, 3.0), { size: 60 });
      } },
    // the map: Mulberry Street, Lower East Side
    { id: 'map', at: 'Congratulations', tr: 'wipe', draw(u, D, t) {
        const cam = S.mv(u, D, { x: 0, y: 0, z: 1 }, { x: 140, y: 280, z: 1.7 });
        S.map(cam, t, { hl: seg(u, 1.6, 3.0), dot: true });
      } },
    // tenement cut-away, sixty families, one toilet per floor; crane up then pull back
    { id: 'cutaway', at: 'in a building with sixty', draw(u, D, t) {
        const tc = T('The most crowded') - T('in a building with sixty');
        const cam = u < tc ? S.mv(u, tc, { x: 0, y: 120, z: 1.25 }, { x: 0, y: -520, z: 1.15 }) : S.mv(u - tc, D - tc, { x: 0, y: -520, z: 1.15 }, { x: 0, y: -380, z: .55 });
        E.cutaway(cam, t);
        S.label('60 FAMILIES', 80, 110, seg(u, .4, 1.4));
        S.label('1 TOILET PER FLOOR', 80, 200, seg(u, 2.4, 3.4));
        S.label('THE MOST CROWDED BLOCKS ON EARTH', 960, 980, seg(u, tc + .2, tc + 1.4), { align: 'center' });
      } },
    // name card
    { id: 'name', at: 'Your name is Antonino', tr: 'wipe', draw(u, D, t) {
        const cam = S.mv(u, D, { z: 1.05, x: -30 }, { z: 1.22, x: 40 });
        S.fill('#6a4636'); S.layer(cam, .6, () => { for (let j = 0; j < 22; j++) for (let i = 0; i < 18; i++) K.rect(-200 + i * 130 + (j % 2) * 65, -100 + j * 66, 124, 60, (i * 7 + j * 3) % 5 ? '#8a5a44' : '#7e503c', { lift: 0, shadow: .15, key: `nb${i}_${j}` }); });
        S.layer(cam, 1, () => K.character(CAST.nino9, 760, 1180, { time: t, expr: u > T('Everybody calls') - T('Your name is') ? 'grin' : 'neutral', turn: .2, scale: 2.0 }));
        S.layer(cam, 1.1, () => {
          const k = seg(u, .3, 1.4); if (k > 0) { S.label('ANTONINO FERRANTE', 1060, 420, k, { size: 54 });
            const ks = seg(u, T('Everybody calls') - T('Your name is'), T('Everybody calls') - T('Your name is') + .5); if (ks > 0) { K.line([[1090, 420], [lerp(1090, 1395, ks), 420]], '#a8241c', 9); }
            const kn = seg(u, T('Nino.', T('Everybody calls')) - T('Your name is'), T('Nino.', T('Everybody calls')) - T('Your name is') + .4); if (kn > 0) S.text('NINO', 1250, 330, { font: S.font(110, 'serif', 900), col: '#a8241c', rot: -.08, alpha: kn }); }
        });
      } },
    // Ellis Island
    { id: 'ellis', at: 'Your parents came from Sicily', tr: 'wipe', draw(u, D, t) {
        const cam = S.mv(u, D, { x: -200, y: 60, z: 1.0 }, { x: 260, y: 140, z: 1.25 });
        E.ellis(cam, t, { walk: u / D });
        S.label('ELLIS ISLAND  ·  1904', 70, 106, seg(u, .4, 1.4));
        S.label('1 SUITCASE  +  1 SACK OF FLOUR', 1850, 980, seg(u, T('one suitcase') - T('Your parents came') , T('one suitcase') - T('Your parents came') + 1), { align: 'right' });
      } },
    // other names later: shadow and blank name tags
    { id: 'names', at: 'There will be other names', draw(u, D, t) {
        const cam = S.mv(u, D, { z: 1.25, x: 30 }, { z: 1.45, x: 120 });
        S.fill('#2e221e'); S.layer(cam, .6, () => { for (let j = 0; j < 22; j++) for (let i = 0; i < 18; i++) K.rect(-200 + i * 130 + (j % 2) * 65, -100 + j * 66, 124, 60, (i * 7 + j * 3) % 5 ? '#5a3a30' : '#4e3228', { lift: 0, shadow: .15, key: `db${i}_${j}` }); });
        S.layer(cam, 1, () => { S.silhouette(() => K.character(CAST.nino9, 1080, 1180, { time: t, scale: 2.2, turn: .2, expr: 'neutral' }), 'rgba(8,4,2,.55)');
          K.character(CAST.nino9, 760, 1180, { time: t, expr: 'worried', turn: .4, scale: 2.0, look: [.8, -.2] }); });
        S.layer(cam, 1.1, () => { ['?', '?', '?'].forEach((q, i) => { const k = seg(u, .3 + i * .5, .8 + i * .5); if (k <= 0) return; C().save(); C().translate(1300 + i * 170, 300 + i * 90); C().rotate(Math.sin(t * 2 + i) * .08); C().globalAlpha = k;
          K.line([[0, -80], [0, -20]], '#d9ccb0', 3); K.poly([[-70, -20], [70, -20], [80, 60], [-80, 60]], '#efe3c8', { lift: 6, key: 'tag' + i }); S.text(q, 0, 22, { font: S.font(48) }); C().restore(); }); });
      } },
    // uptown: silk hats and automobiles
    { id: 'uptown', at: 'New York is the richest', tr: 'wipe', draw(u, D, t) {
        const cam = S.mv(u, D, { x: -120, y: -200, z: 1.0 }, { x: 120, y: 0, z: 1.12 });
        E.uptown(cam, t);
        S.label('FIFTH AVENUE  ·  UPTOWN', 70, 106, seg(u, .4, 1.4));
      } },
    // down here: seven people, two rooms
    { id: 'family', at: 'Down here, a family', tr: 'wipe', draw(u, D, t) {
        const cam = S.mv(u, D, { x: 0, y: 0, z: 1.0 }, { x: 80, y: 40, z: 1.15 });
        S.room(cam, t, { snow: true, front: () => {
          const fam = [[CAST.father, 330, 'tired', 0], [CAST.mother, 520, 'worried', 0], [S.person(71, { age: 70, female: true }), 700, 'tired', 0], [CAST.rosa4, 1020, 'happy', 0], [CAST.nino9, 1180, 'neutral', 0], [S.person(72, { age: 7 }), 1330, 'happy', 0], [S.person(73, { age: 11, female: true }), 1500, 'neutral', 0]];
          fam.forEach(([ch, x, e], i) => K.character(ch, x, 960 + (i > 2 ? 0 : 0), { time: t, expr: e, turn: i < 3 ? .3 : -.3, scale: i < 3 ? 1.0 : 1.05 }));
        } });
        S.label('7 PEOPLE  ·  2 ROOMS', 70, 106, seg(u, .4, 1.4));
        S.label('KITCHEN = BEDROOM', 70, 196, seg(u, T('the kitchen is also') - T('Down here'), T('the kitchen is also') - T('Down here') + 1));
      } },
    // none of that matters: the corner
    { id: 'corner', at: 'None of that matters', tr: 'wipe', draw(u, D, t) {
        const cam = S.mv(u, D, { x: -300, y: -300, z: 1.0 }, { x: 380, y: 40, z: 1.25 });
        const run = seg(u, .2, 3.2);
        E.corner(cam, t, { front: () => K.character(CAST.nino9, lerp(300, 1180, run), G0 + 20, { time: t, expr: 'grin', turn: .5, scale: 1.2, pose: run < 1 ? { legs: 'walk', phase: t * 9, sh: [.5 * Math.sin(t * 9), -.5 * Math.sin(t * 9)], el: [.4, .4] } : { sh: [.12, .12], el: [.3, .3] } }) });
        S.label('THE CORNER  ·  MULBERRY & GRAND', 960, 980, seg(u, T('What matters is the corner') - T('None of that') + .1, T('What matters is the corner') - T('None of that') + 1), { align: 'center' });
      } },
    // economics
    { id: 'econ', at: 'Every afternoon you buy', tr: 'wipe', draw(u, D, t) {
        const lt = T('Unsold papers') - T('Every afternoon you buy');
        E.econ(S.mv(u, D, { z: 1 }, { z: 1.1 }), t, u, { lost: seg(u, lt, lt + .5), lostT: lt });
      } },
    // shout the worst headline
    { id: 'shout', at: 'So you learn to shout', tr: 'wipe', draw(u, D, t) {
        const t0 = T('So you learn to shout'), tw = T('War in Europe') - t0, ts = T('A ship sunk') - t0, tm = T('A murder on') - t0, tn = T('The worse the news') - t0;
        const cam = S.mv(u, D, { x: 40, y: 60, z: 1.6 }, { x: 60, y: 40, z: 1.9 });
        const shouting = [[tw - .1, tw + 1.1], [ts - .1, ts + 1], [tm - .1, tm + 1.6], [.6, 2.2]];
        const sold = Math.floor(lerp(12, 2, seg(u, tn, D - .3)));
        E.corner(cam, t, { front: () => { E.newsboy(t, { left: sold, x: 1000, shout: shouting, cry: 'EXTRA!' });
          if (u > tn) for (let i = 0; i < 4; i++) { const ph = ((u - tn) * .9 + i / 4) % 1; E.coin(1240 + Math.sin(i * 3) * 60, G0 - 80 - ph * 300, 22, '1¢', t * 8 + i); } } });
        E.headline('WAR IN EUROPE', seg(u, tw, tw + 1.2), 500, 150, -.08);
        E.headline('LUSITANIA SUNK', seg(u, ts, ts + 1.2), 1420, 250, .06);
        E.headline('MURDER ON ELIZABETH ST.', seg(u, tm, tm + 1.2), 760, 360, -.04);
        S.label('THE WORSE THE NEWS, THE FASTER IT SELLS', 960, 980, seg(u, tn + .3, tn + 1.4), { align: 'center' });
      } },
    // the ten boys hold the corner
    { id: 'ten', at: 'The corner belongs to ten', tr: 'wipe', draw(u, D, t) {
        const tf = T('You learn their names') - T('The corner belongs');
        const cam = S.mv(u, D, { x: -260, y: 20, z: 1.3 }, { x: 260, y: 40, z: 1.25 });
        const angry = u > tf + 1.2;
        const ex = angry ? Object.fromEntries(E.TEN.map(id => [id, id === 'russoB' ? 'scared' : 'angry'])) : null;
        const ik = seg(u, tf + .4, tf + 1.4), flee = seg(u, tf + 2.6, tf + 4.4);
        E.corner(cam, t, { snow: true, front: () => {
          E.boys(t, { expr: ex, turn: angry ? Object.fromEntries(E.TEN.map(id => [id, .7])) : null, pose: angry ? Object.fromEntries(E.TEN.map((id, i) => [id, { sh: [.9, .9], el: [-1.4, -1.4] }])) : null });
          if (ik > 0) { const big = S.person(901, { age: 13, extra: { hat: 'newsboy', coat: '#6a6a6a' } }); K.character(big, lerp(2300, 1980, ik) + flee * 700, G0 + 20, { time: t, expr: flee > 0 ? 'scared' : 'smug', turn: flee > 0 ? .8 : -.6, scale: 1.25, flip: flee > 0, pose: flee > 0 || ik < 1 ? { legs: 'walk', phase: t * 10, sh: [.3, .3], el: [.3, .3] } : null }); }
        } });
        S.label('10 BOYS  ·  1 CORNER', 70, 106, seg(u, .4, 1.4));
      } },
    // the corkboard: names pinned one by one
    { id: 'board', at: 'Sal Esposito, your best', tr: 'wipe', draw(u, D, t) {
        const at = ph => T(ph) - T('Sal Esposito, your best') + .1;
        const cards = {
          nino9: { at: -.5, expr: 'happy' },
          sal9: { at: at('Sal Esposito'), expr: 'warm', fx: tt => { const k = seg(u, at("who can't lie"), at("who can't lie") + .5); if (k > 0) S.stamp('HONEST', 0, 40, k, { size: 30, col: '#2a5a3a' }); } },
          benny9: { at: at('Benny Kaplan'), expr: 'sly', fx: tt => { if (u > at('who adds up')) ['$', '+', '¢', '='].forEach((s, i) => { const ph = ((u - at('who adds up')) * .7 + i / 4) % 1; S.text(s, -70 + i * 46, -60 - ph * 130, { font: S.font(36), col: '#2a5a3a', alpha: 1 - ph }); }); } },
          nicky9: { at: at('The Lombardo twins'), expr: tt => u > at('who never stop') ? K.EXPR.angry : K.EXPR.neutral, turn: tt => u > at('who never stop') ? .8 : 0, talk: tt => u > at('who never stop') ? Math.abs(Math.sin(tt * 11)) : 0 },
          joe9: { at: at('The Lombardo twins') + .25, expr: tt => u > at('who never stop') ? K.EXPR.angry : K.EXPR.neutral, turn: tt => u > at('who never stop') ? -.8 : 0, talk: tt => u > at('who never stop') ? Math.abs(Math.sin(tt * 11 + 1.6)) : 0 },
          patsy9: { at: at('Patsy, who sings'), expr: 'happy', talk: tt => u > at('who sings') && u < at('Dutch') ? .4 + .4 * Math.sin(tt * 6) : 0, fx: tt => { if (u > at('who sings')) for (let i = 0; i < 3; i++) { const ph = ((u - at('who sings')) * .6 + i / 3) % 1; S.text('♪', 60 + ph * 50, -40 - ph * 160, { font: S.font(44), col: '#a8241c', alpha: 1 - ph }); } } },
          dutch9: { at: at('Dutch, who'), expr: 'cold' },
          mikey9: { at: at('Mikey Shea'), expr: 'grin', fx: tt => { const k = seg(u, at('stupid enough'), at('stupid enough') + .5); if (k > 0) S.label('CANAL ST →', -110, 60, k, { size: 22 }); } },
          russoA: { at: at('And the two little'), expr: 'happy' },
          russoB: { at: at('And the two little') + .3, expr: 'happy', turn: tt => .5 },
        };
        // camera visits each card as it is named
        const order = ['sal9', 'benny9', 'nicky9', 'patsy9', 'dutch9', 'mikey9', 'russoA'];
        let tx = 0, ty = 0, tz = 1.0;
        const ix = id => E.TEN.indexOf(id);
        let cur = null; for (const id of order) if (u >= cards[id].at - .2) cur = id;
        if (cur) { const [x, y] = E.cardPos(ix(cur)); const twin = cur === 'nicky9', rus = cur === 'russoA'; const xx = twin || rus ? x + 157 : x; tx = xx - 960; ty = y - 520; tz = twin || rus ? 1.7 : 2.0; }
        if (u > D - 2.2) { const k = seg(u, D - 2.2, D - .4); tx = lerp(tx, 0, k); ty = lerp(ty, 0, k); tz = lerp(tz, .95, k); }
        window._bc = window._bc || {}; const sm = window._bc; const st = (k, v) => { if (sm.t == null || Math.abs(sm.t - t) > .1) sm[k] = v; else sm[k] = lerp(sm[k], v, .08); return sm[k]; };
        const cam = { x: st('x', tx), y: st('y', ty), z: st('z', tz) }; sm.t = t;
        E.board(cam, t, { cards });
      } },
    // father the baker, 2 a.m.
    { id: 'father', at: 'Your father is a baker', tr: 'wipe', draw(u, D, t) {
        const tn = T('He never hits you') - T('Your father is a baker');
        const cam = u < tn ? S.mv(u, tn, { x: 200, y: -60, z: 1.15 }, { x: 0, y: 0, z: 1.3 }) : S.mv(u - tn, D - tn, { x: 0, y: 0, z: 1.3 }, { x: 160, y: 20, z: 1.4 });
        const knead = Math.sin(t * 5);
        S.bakeryIn(cam, t, { behind: () => K.character(CAST.father, 520, 900, { time: t, expr: u > tn ? 'tired' : 'cold', turn: u > tn ? -.35 : .1, scale: 1.45, look: u > tn ? [-.8, .3] : [0, .6], pose: { sh: [.55 + knead * .06, .55 - knead * .06], el: [-.35, -.35] } }), front: () => {
          K.blob([[380, 650], [620, 640 + knead * 6], [640, 610], [520, 590 - knead * 8], [400, 600]], '#f2e6cc', { lift: 4 });
          if (u > tn) { const k = seg(u, tn + .2, tn + 1.2); K.character(CAST.nino9, lerp(1500, 1180, k), 1130, { time: t, expr: u > tn + 2.6 ? 'sad' : 'happy', turn: -.5, scale: 1.25, look: [-.9, -.2], pose: { sh: [.1, lerp(.1, 1.6, k)], el: [.3, lerp(.3, -.9, k)] }, hold: [null, k > .8 ? () => E.coin(0, -40, 22, '1¢', t * 3) : null] }); }
          S.dust({ z: 1 }, t, 1, 30, 9, 'rgba(255,255,255,.6)');
        } });
        S.label('2:00 A.M.', 70, 106, seg(u, .4, 1.2));
        S.label('ARMS WHITE WITH FLOUR', 70, 196, seg(u, T('his arms are white') - T('Your father is a baker'), T('his arms are white') - T('Your father is a baker') + 1));
      } },
    // the envelope under the door
    { id: 'door', at: 'Once a month, an envelope', tr: 'dip', draw(u, D, t) {
        E.door(S.mv(u, D, { x: 0, y: 260, z: 1.3 }, { x: 0, y: 380, z: 1.6 }), t, seg(u, .8, D - .4));
        S.label('ONCE A MONTH', 70, 106, seg(u, .4, 1.2));
      } },
    // the letter
    { id: 'letter', at: 'Inside, a letter', draw(u, D, t) {
        const t0 = T('Inside, a letter'), st = T('La Mano Nera') - t0, ft = T('Pay, or the bakery') - t0;
        const cam = u < ft ? S.mv(u, ft, { z: 1.4, x: -80, y: 30 }, { z: 1.05, x: 0, y: 0 }) : S.mv(u - ft, D - ft, { z: 1.05 }, { z: 1.25 });
        E.letter(cam, t, u, { stampT: st, fire: seg(u, ft, ft + .8) * (1 - seg(u, D - .8, D)) });
      } },
    // father pays
    { id: 'pays', at: 'Your father reads it', tr: 'wipe', draw(u, D, t) {
        const t0 = T('Your father reads it'), tq = T('"Everybody pays,"') - t0, tf = T('folds it') - t0, tc = T('takes coins') - t0;
        const close = u > tq - .3;
        const cam = close ? S.mv(u - tq, D - tq, { x: -400, y: -230, z: 2.2 }, { x: -390, y: -240, z: 2.45 }) : S.mv(u, tq, { x: -100, y: 0, z: 1.15 }, { x: -250, y: -60, z: 1.35 });
        const fold = seg(u, tf, tf + .6), coins = seg(u, tc, tc + 1);
        S.bakeryIn(cam, t, { behind: () => {
          K.character(CAST.father, 560, 900, { time: t, expr: close ? 'tired' : 'cold', turn: close ? -.1 : .25, scale: 1.45, look: close ? [0, 0] : [.3, .6], talk: close ? S.talk(t, '"Everybody pays,"') : 0, headTilt: close ? -.05 : 0,
            pose: { sh: [lerp(1.2, .5, coins), lerp(1.2, 1.4, coins)], el: [-1.6, lerp(-1.6, -1.0, coins)] },
            hold: [fold < 1 ? () => { C().save(); C().scale(1, lerp(1, .4, fold)); K.rect(-60, -150, 120, 150, '#ece2c8', { lift: 3, key: 'lt' }); C().fillStyle = '#151210'; C().beginPath(); C().arc(0, -90, 20, 0, 7); C().fill(); C().restore(); } : null, coins > .5 ? () => E.coin(0, -30, 20, '', t * 4) : null] });
        } });
      } },
    // the only lesson: Nino watching
    { id: 'lesson', at: "That's the only lesson", draw(u, D, t) {
        const te = T('Everybody pays.', T("That's the only lesson")) - T("That's the only lesson");
        const cam = S.mv(u, D, { x: 0, y: 60, z: 1.3 }, { x: 60, y: 80, z: 1.45 });
        S.bakeryIn(cam, t, { behind: () => K.character(CAST.father, 560, 900, { time: t, expr: 'tired', turn: .2, scale: 1.45 }), front: () => { K.character(CAST.nino9, 1250, 1130, { time: t, expr: u > te ? 'sad' : 'worried', turn: -.6, scale: 1.25, look: [-1, .1] }); } });
        S.stamp('EVERYBODY PAYS', 960, 540, seg(u, te, te + .7), { size: 110 });
      } },
    // Petrosino above the counter
    { id: 'petrosino', at: 'Above the bakery counter', tr: 'wipe', draw(u, D, t) {
        const t0 = T('Above the bakery counter'), tp = T('Joe Petrosino') - t0;
        const cam = S.mv(u, D, { x: -150, y: 300, z: 1.2 }, { x: -270, y: -270, z: 2.4 });
        S.bakeryIn(cam, t, {});
        S.label('JOE PETROSINO  ·  NYPD', 1850, 980, seg(u, tp, tp + 1), { align: 'right' });
      } },
    { id: 'palermo', at: 'An Italian cop who hunted', tr: 'flash', draw(u, D, t) {
        S.paper(u, { k: seg(u, .1, 1.2), name: 'THE EVENING WORLD', kicker: 'PALERMO, MARCH 12, 1909', title: 'PETROSINO SLAIN', titleSize: 120, year: '1909', rot: .03, pic: () => { C().save(); C().translate(0, 150); C().scale(1.25, 1.25); K.head({ ...CAST.nino25, skin: '#c6a888', hat: 'bowler', hatCol: '#3a2e24', hair: null, moustache: 1, jaw: 1.25, age: 45 }, K.EXPR.cold, { blink: 0 }); C().restore(); } });
        S.stamp('NINO IS 3', 1450, 860, seg(u, T('when you were three') - T('An Italian cop'), T('when you were three') - T('An Italian cop') + .6), { size: 54, rot: .1 });
      } },
    { id: 'salstares', at: 'Sal stares at that picture', tr: 'wipe', draw(u, D, t) {
        const cam = S.mv(u, D, { x: -260, y: 120, z: 1.1 }, { x: -200, y: 40, z: 1.3 });
        S.bakeryIn(cam, t, { front: () => { K.character(CAST.sal9, 640, 1100, { time: t, expr: K.mixExpr('neutral', 'happy', .35), turn: -.1, scale: 1.3, look: [0, -1], headTilt: -.12 }); K.character(CAST.nino9, 380, 1100, { time: t, expr: 'neutral', turn: .6, scale: 1.3, look: [1, -.1] }); } });
      } },
    // the stoop and the brick
    { id: 'stoop', at: 'On the stoop of number 117', tr: 'wipe', draw(u, D, t) {
        const t0 = T('On the stoop of number 117'), tn = T('N and S') - t0, ts = T('You and Sal scratch') - t0;
        const macro = u > tn - .4;
        const cam = macro ? S.mv(u - tn, D - tn, { x: -365, y: 91, z: 3.8 }, { x: -365, y: 91, z: 4.2 }) : S.mv(u, tn, { x: 0, y: -400, z: .85 }, { x: -200, y: 150, z: 1.3 });
        E.stoop(cam, t, { letters: seg(u, tn - .3, tn + 1.6), front: () => {
          if (u > ts - .3) { const scr = Math.sin(t * 14) * .15;
            K.character(CAST.nino9, 360, 980, { time: t, expr: 'happy', turn: .6, scale: 1.05, pose: { legs: 'kneel', sh: [.1, 1.6 + scr], el: [.3, -.9] } });
            K.character(CAST.sal9, 880, 980, { time: t, expr: 'grin', turn: -.5, scale: 1.05, pose: { legs: 'kneel', sh: [.2, .2], el: [.3, .3] } }); }
        } });
      } },
    // the dream building and the daily check
    { id: 'dream', at: "One day you'll own", draw(u, D, t) {
        const t0 = T("One day you'll own"), tx = T("It doesn't exist yet") - t0;
        const cam = u < tx ? S.mv(u, tx, { x: -200, y: -120, z: 1.2 }, { x: 40, y: -900, z: .7 }) : S.mv(u - tx, D - tx, { x: 40, y: -900, z: .7 }, { x: -300, y: -80, z: 1.5 });
        const days = u > tx + .8 ? Math.floor((u - tx - .8) / 1.0) : -1, night = days >= 0 && days % 2 === 0;
        E.stoop(cam, t, { night, letters: 1, front: () => {
          if (days >= 0) K.character(CAST.nino9, 360, 980, { time: t, expr: 'warm', turn: .6, scale: 1.05, pose: { legs: 'kneel', sh: [.1, 1.2], el: [.3, -.6] } });
          const dk = seg(u, .5, 2.2) * (1 - seg(u, tx, tx + 1.2)); if (dk > 0) { const c = C(); c.save(); c.globalAlpha = dk; c.setLineDash([22, 16]); c.strokeStyle = '#e8c860'; c.lineWidth = 8;
            c.strokeRect(300, -2400, 1400, 2700); for (let j = 0; j < 14; j++) for (let i = 0; i < 6; i++) c.strokeRect(380 + i * 220, -2320 + j * 180, 120, 110); c.setLineDash([]);
            S.text('FERRANTE & ESPOSITO', 1000, -2500, { font: S.font(110), col: '#e8c860' }); c.restore(); }
        } });
      } },
    // the tin medal
    { id: 'medal', at: 'Your mother pins a tin medal', tr: 'wipe', draw(u, D, t) {
        const t0 = T('Your mother pins'), ts = T('Saint Anthony.') - t0, tq = T('"So you never get lost,"') - t0;
        if (u < ts - .2) {
          const cam = S.mv(u, ts, { x: 0, y: 0, z: 1.1 }, { x: 100, y: 60, z: 1.3 });
          S.room(cam, t, { snow: true, bed: false, front: () => { K.character(CAST.nino9, 900, 960, { time: t, expr: 'neutral', turn: -.3, scale: 1.25, look: [-.6, .4] }); K.character(CAST.mother, 720, 960, { time: t, expr: 'warm', turn: .4, scale: 1.1, look: [.5, .2], pose: { legs: 'kneel', sh: [1.4, 1.5], el: [-.6, -.4] } }); } });
        } else if (u < tq - .2) {
          E.medal(S.mv(u - ts, tq - ts, { z: 1.2, x: 180 }, { z: 1.45, x: 260, y: -20 }), t, u, { pin: seg(u, ts, ts + 1.2) });
          S.label('SAINT ANTHONY  ·  FINDER OF LOST THINGS', 70, 980, seg(u, ts + .6, ts + 1.6));
        } else {
          const cam = S.mv(u - tq, D - tq, { x: -240, y: -310, z: 2.4 }, { x: -240, y: -320, z: 2.6 });
          S.room(cam, t, { snow: true, bed: false, front: () => { K.character(CAST.mother, 720, 960, { time: t, expr: 'warm', turn: .3, scale: 1.1, look: [.4, .1], talk: S.talk(t, '"So you never get lost,"'), pose: { legs: 'kneel', sh: [1.2, 1.3], el: [-.6, -.4] } }); K.character(CAST.nino9, 900, 960, { time: t, expr: 'happy', turn: -.3, scale: 1.25 }); } });
        }
      } },
  ];
})();
