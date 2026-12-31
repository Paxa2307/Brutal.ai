// CHAPTER VII — THE COMMISSION (1931)
(function () {
  const G0 = 900, T = S.T, C = () => K.ctx();
  const rel = (a, b) => T(a) - T(b);
  const N = CAST.nino27, NB = { ...CAST.nino27, hat: null };
  const gun = () => { K.poly([[-10, -16], [90, -16], [90, 4], [10, 4], [0, 30], [-24, 30], [-16, 4], [-10, 4]], '#1e1e22', { lift: 3, key: 'hgun' }); };
  const fed = (seed, coat) => S.person(seed, { female: false, age: 30 + seed % 15, extra: { outfit: 'suit', coat, hat: 'fedora' } });
  window.SB = [
    { id: 'card', t0: 0, draw(u, D, t) { E.chapterCard(u, t, { kicker: 'CHAPTER SEVEN', title: 'THE COMMISSION', titleSize: 104, year: '1931', oldRank: 'SOLDIER', rank: 'CAPOREGIME',
        pic: () => { C().save(); C().translate(0, 160); C().scale(1.3, 1.3); K.head(N, K.EXPR.cold, { time: t }); C().restore(); } }); } },
    // a gun → men with guns
    { id: 'guns', at: 'A soldier has a gun', tr: 'wipe', draw(u, D, t) {
        const tm = rel('A caporegime has men with guns', 'A soldier has a gun');
        const cam = S.mv(u, D, { x: 0, y: 140, z: 1.5 }, { x: 0, y: 40, z: 1.05 });
        S.fill('#1e1a1c'); S.layer(cam, .7, () => S.wallpaper(['#2e2a30', '#29252b'], 100));
        S.layer(cam, 1, () => { for (let i = 0; i < 6; i++) { const k = seg(u, tm + i * .12, tm + i * .12 + .5); if (k <= 0) continue; const x = [560, 1360, 400, 1520, 240, 1680][i]; C().save(); C().globalAlpha = k; K.character(fed(1000 + i, ['#2a2a30', '#3a3030', '#2e3034'][i % 3]), x, 980 - (i < 2 ? 0 : 30), { time: t, expr: 'cold', turn: x < 960 ? .3 : -.3, scale: i < 2 ? 1.05 : .95, pose: { sh: [.2, 1.1], el: [.2, -.4] }, hold: [null, gun] }); C().restore(); }
          K.character(N, 960, 1000, { time: t, expr: 'cold', turn: 0, scale: 1.15, pose: { sh: [.2, 1.2], el: [.2, -.5] }, hold: [null, gun] }); });
        S.label('A GUN', 70, 106, seg(u, .2, .8) * (1 - seg(u, tm - .3, tm))); if (u > tm) S.label('MEN WITH GUNS', 70, 106, seg(u, tm, tm + .8));
      } },
    // the war is over: Maranzano won; the hall in the Bronx
    { id: 'hall', at: 'The war is over', tr: 'wipe', draw(u, D, t) {
        const t0 = T('The war is over'), th = T('He calls five hundred men') - t0, tb = T('declares himself boss') - t0;
        if (u < th - .1) { E.chess(S.mv(u, th, { x: 0, y: 60, z: 1.15 }, { x: 120, y: 60, z: 1.35 }), t, { pieces: () => { E.piece(760, 760, 1.2, '#1e1e22', { face: CAST.masseria, expr: 'worried', t, fs: .75, rot: -1.55 }); E.piece(1160, 760, 1.25, '#f2ece0', { face: CAST.maranzano, expr: 'smug', t, fs: .75, label: 'MARANZANO' }); } });
          S.label('MARANZANO WON', 70, 106, seg(u, 1.2, 2)); return; }
        const v = u - th; E.hall(S.mv(v, D - th, { x: 0, y: 100, z: 1.0 }, { x: 0, y: -80, z: 1.3 }), t, { banner: v > tb - th ? 'BOSS OF ALL BOSSES' : 'THE BRONX · 1931', speaker: () => K.character(CAST.maranzano, 960, 640, { time: t, expr: 'smug', turn: 0, scale: .95, talk: v > .5 ? Math.abs(Math.sin(t * 7)) * .5 : 0, pose: { sh: [.3, 2.6 * seg(v, tb - th, tb - th + .5)], el: [-.4, -.2] } }) });
        S.label('500 MEN', 70, 106, seg(v, .3, 1));
      } },
    // five families
    { id: 'five', at: 'He divides New York into five families', tr: 'wipe', draw(u, D, t) {
        const t0 = T('He divides New York'), te = T('each with its boss') - t0;
        const cols = ['#c94b3a', '#3a6a8a', '#6a8a3a', '#8a5a2a', '#6a3a7a'];
        const zones = [[[740, 300], [1300, 300], [1330, 520], [770, 520]], [[770, 520], [1330, 520], [1320, 700], [790, 700]], [[790, 700], [1320, 700], [1250, 880], [830, 880]], [[1480, 200], [2000, 200], [2000, 700], [1460, 650]], [[1460, 650], [2000, 700], [2000, 1100], [1320, 1100], [1420, 900]]];
        S.map(S.mv(u, D, { x: 200, y: 80, z: 1.0 }, { x: 250, y: 60, z: 1.15 }), t, { extra: () => zones.forEach((z, i) => { const k = seg(u, .4 + i * .35, .9 + i * .35); if (k <= 0) return; C().save(); C().globalAlpha = .65 * k; K.poly(z, cols[i], { lift: 4, key: 'fz' + i }); C().restore(); S.text(String(i + 1), z.reduce((a, p) => a + p[0], 0) / z.length, z.reduce((a, p) => a + p[1], 0) / z.length, { font: S.font(70), col: '#fbf5e6', alpha: k }); }) });
        S.label('FIVE FAMILIES', 70, 106, seg(u, .3, 1));
        if (u > te) ['BOSS', 'UNDERBOSS', 'CAPTAINS', 'SOLDIERS'].forEach((r, i) => S.label(r, 70, 200 + i * 84, seg(u, te + i * .4, te + i * .4 + .5), { size: 28 }));
      } },
    // Park Avenue: four men dressed as federal agents
    { id: 'parkave', at: 'That September, four men', tr: 'dip', draw(u, D, t) {
        const t0 = T('That September'), tn = T('Maranzano doesn\'t walk out') - t0;
        const cam = S.mv(u, D, { x: 0, y: 60, z: 1.05 }, { x: 0, y: 20, z: 1.2 }); const walk = seg(u, .8, tn - 1.0);
        E.office(cam, t, { lit: u < tn + 1.2, front: () => { for (let i = 0; i < 4; i++) { const x = lerp(-300 - i * 170, 1130 - i * 120, walk), a = 1 - seg(u, tn - 1.2 + i * .15, tn - .8 + i * .15); if (a <= 0) continue;
          C().save(); C().globalAlpha = a; K.character(fed(1010 + i, '#3a3a40'), x, 1020, { time: t, expr: 'cold', turn: .5, scale: 1.1, pose: walk < 1 ? { legs: 'walk', phase: t * 5 + i, sh: [.2, .2], el: [.2, .2] } : undefined }); C().restore();
          } } });
        if (u > 1.2 && u < tn) S.label('“FEDERAL AGENTS”', 70, 190, seg(u, 1.2, 2), { size: 28 });
        if (u > tn) { const c = C(); c.save(); c.fillStyle = `rgba(0,0,0,${.5 * seg(u, tn + 1.2, D)})`; c.fillRect(0, 0, 1920, 1080); c.restore(); S.label('SEPTEMBER 1931', 70, 106, 1); }
        else S.label('PARK AVENUE', 70, 106, seg(u, .3, 1));
      } },
    // no boss of all bosses; Luciano's Commission votes
    { id: 'commission', at: 'After that, there\'s no boss of all bosses', tr: 'wipe', draw(u, D, t) {
        const t0 = T('After that, there\'s no boss'), tl = T('Instead, Luciano') - t0, ta = T('A Commission.') - t0, tb = T('The bosses of the five') - t0, tv = T('sit at one table and vote') - t0, tc = T('Like a corporation') - t0;
        if (u < tl - .1) { E.chess(S.mv(u, tl, { x: 0, y: 60, z: 1.2 }, { x: 0, y: 60, z: 1.35 }), t, { pieces: () => E.piece(960, 760, 1.25, '#f2ece0', { face: CAST.maranzano, expr: 'shocked', t, fs: .75, rot: 1.55 * ease(seg(u, .3, 1.2)) }) }); S.label('NO MORE KING', 70, 106, seg(u, .8, 1.6)); return; }
        const v = u - tl; const seats = [fed(1020, '#2a2a30'), fed(1021, '#3a3030'), fed(1022, '#2e3034'), fed(1023, '#4a4038'), fed(1024, '#3a3a46'), fed(1025, '#2a2a30')];
        E.boardroom(u < ta ? S.mv(v, ta - tl, { x: 0, y: -200, z: 1.6 }, { x: 0, y: -160, z: 1.4 }) : S.mv(u - ta, D - ta, { x: 0, y: 60, z: 1.05 }, { x: 0, y: 40, z: 1.15 }), t, u, { seats, cards: tb, vote: tv + .3, head: CAST.luciano });
        if (u < ta) S.label('LUCIANO', 70, 106, seg(v, .2, 1)); else S.label(u > tc ? 'LIKE A CORPORATION' : 'THE COMMISSION', 70, 106, u > tc ? seg(u, tc, tc + .8) : seg(u, ta, ta + .8));
      } },
    // the rules
    { id: 'rules', at: 'No more wars without permission', tr: 'wipe', draw(u, D, t) {
        const t0 = T('No more wars without permission'), lines = [['NO WARS WITHOUT PERMISSION', 0], ['NO KILLING COPS', T('No killing cops') - t0], ['NO KILLING REPORTERS', T('No killing reporters') - t0]], tb = T('It\'s bad for business') - t0;
        E.rules(S.mv(u, D, { z: 1.0 }, { z: 1.08 }), t, u, { lines });
        S.stamp('BAD FOR BUSINESS', 1250, 860, seg(u, tb + .2, tb + .7), { size: 54 });
      } },
    // you are given Carmine's crew; Canal to Houston; capo
    { id: 'crew', at: 'You are given Carmine\'s crew', tr: 'wipe', draw(u, D, t) {
        const t0 = T('You are given Carmine\'s crew'), tw = T('Twelve soldiers') - t0, ts = T('and every street between') - t0, tc = T('You are now a capo') - t0;
        if (u < ts - .1) { const cam = S.mv(u, ts, { x: 0, y: 40, z: 1.25 }, { x: 0, y: 20, z: 1.0 });
          E.corner(cam, t, { front: () => { for (let i = 0; i < 12; i++) { const k = seg(u, tw + i * .1, tw + i * .1 + .4); if (k <= 0) continue; const row = i % 2, x = 280 + Math.floor(i / 2) * 260 + row * 130; C().save(); C().globalAlpha = k; K.character(fed(1030 + i, ['#2a2a30', '#3a3030', '#2e3034', '#4a4038'][i % 4]), x, G0 + 40 - row * 40, { time: t, expr: 'cold', turn: 0, scale: .95 - row * .06 }); C().restore(); }
            K.character(N, 960, G0 + 140, { time: t, expr: 'smug', turn: 0, scale: 1.2 }); } });
          S.label('CARMINE\'S CREW', 70, 106, seg(u, .3, 1.1)); if (u > tw) S.label('12 SOLDIERS', 70, 190, seg(u, tw, tw + .6)); return; }
        const v = u - ts; S.map(S.mv(v, D - ts, { x: 160, y: 200, z: 1.6 }, { x: 160, y: 220, z: 1.9 }), t, { extra: () => { const k = seg(v, .3, 1.2); C().save(); C().globalAlpha = .7 * k; K.poly([[860, 690], [1270, 660], [1285, 760], [880, 800]], '#c94b3a', { lift: 4, key: 'cnh' }); C().restore();
          S.text('HOUSTON ST', 1060, 652, { font: S.font(22, 'type'), col: '#3a2a1a', rot: -.07, alpha: k }); S.text('CANAL ST', 1060, 812, { font: S.font(22, 'type'), col: '#3a2a1a', rot: -.07, alpha: k }); S.text('YOURS', 1070, 730, { font: S.font(40), col: '#fbf5e6', alpha: k, rot: -.07 }); } });
        if (u > tc) S.stamp('CAPO', 1500, 280, seg(u, tc, tc + .5), { size: 90 });
      } },
    // above you, below you
    { id: 'ranks', at: 'Above you, an underboss and a boss', tr: 'wipe', draw(u, D, t) {
        const tb = rel('Below you, men who were waiting', 'Above you, an underboss');
        const cam = u < tb ? S.mv(u, tb, { x: 0, y: -200, z: 1.5 }, { x: 0, y: -160, z: 1.4 }) : S.mv(u - tb, D - tb, { x: 0, y: 200, z: 1.4 }, { x: 0, y: 230, z: 1.6 });
        E.pyramid(cam, t, 9, { you: 0 });
        S.layer(cam, 1, () => { const c = C(); c.save(); c.translate(960 - 860 / 2 + 1.5 * 860 / 4, 580 + 92); K.ellipse(0, -8, 18, 20, '#a8241c', { lift: 4 }); K.poly([[-26, 32], [26, 32], [20, 6], [-20, 6]], '#a8241c', { lift: 4, key: 'rky' }); c.restore(); S.text('YOU', 960 - 860 / 2 + 1.5 * 860 / 4, 580 + 160, { font: S.font(28), col: '#a8241c' }); });
        if (u > tb) S.label('THE MEN FROM HESTER STREET', 960, 1010, seg(u, tb + .4, tb + 1.4), { align: 'center' });
      } },
    // the house in Brooklyn with the fig tree
    { id: 'house', at: 'You buy a house in Brooklyn', tr: 'dip', draw(u, D, t) {
        const t0 = T('You buy a house in Brooklyn'), tg = T('She never goes in the garden') - t0, tq = T('She says the house is too quiet') - t0;
        if (u < tq - .1) { E.house(S.mv(u, tq, { x: -200, y: 40, z: 1.1 }, { x: 100, y: 20, z: 1.2 }), t, { window: (wx, wy) => { if (u > tg - .3) { C().save(); C().beginPath(); C().rect(wx, wy, 120, 140); C().clip(); K.character(CAST.motherOld, wx + 60, wy + 380, { time: t, expr: 'sad', turn: -.2, scale: .8, look: [-1, .3] }); C().restore(); } } });
          S.label('A FIG TREE', 70, 106, seg(u, 1.4, 2.2)); if (u > tg) S.label('SHE NEVER GOES IN THE GARDEN', 960, 1010, seg(u, tg, tg + 1.2), { align: 'center' }); return; }
        const v = u - tq; S.room(S.mv(v, D - tq, { x: 100, y: 0, z: 1.1 }, { x: 140, y: -30, z: 1.3 }), t, { paper: ['#b8ae98', '#b0a690'], steam: false, front: () => K.character(CAST.motherOld, 1000, G0 + 10, { time: t, expr: 'sad', turn: .2, scale: 1.05, look: [.3, .4], pose: { sh: [.3, .3], el: [-1.6, -1.6] } }) });
        const tick = Math.floor(t * 2) % 2; S.label(tick ? 'TICK' : 'TOCK', 1850, 106, 1, { align: 'right', size: 26 }); S.label('TOO QUIET', 70, 106, seg(v, .2, 1));
      } },
    // Rosa marries a cop: Sal
    { id: 'rosa', at: 'Rosa, twenty now', tr: 'wipe', draw(u, D, t) {
        const t0 = T('Rosa, twenty now'), tc = T('She\'s going to marry a cop') - t0, ts = T('She\'s going to marry Sal') - t0;
        const cam = u < ts ? S.mv(u, ts, { x: -250, y: -100, z: 1.6 }, { x: -200, y: -80, z: 1.5 }) : S.mv(u - ts, D - ts, { x: 0, y: 0, z: 1.15 }, { x: 0, y: -10, z: 1.25 });
        E.corner(cam, t, { front: () => { K.character(CAST.rosa20, 720, G0 + 20, { time: t, expr: u < tc ? 'angry' : 'warm', turn: u > ts ? .5 : .2, scale: 1.1, look: [u > ts ? 1 : .2, 0], pose: u > ts ? { sh: [.2, .7], el: [.2, -.6] } : undefined });
          const k = seg(u, ts - .2, ts + 1); if (k > 0) K.character(CAST.sal, lerp(1500, 920, ease(k)), G0 + 20, { time: t, expr: 'warm', turn: -.5, scale: 1.15, look: [-1, 0], pose: k < 1 ? { legs: 'walk', phase: t * 5, sh: [.2, .2], el: [.2, .2] } : { sh: [.7, .2], el: [-.6, .2] } }); } });
        S.label('ROSA, 20', 70, 106, seg(u, .3, 1)); if (u > tc && u < ts) S.label('A COP', 70, 190, seg(u, tc, tc + .6)); if (u > ts) S.label('SAL', 70, 190, seg(u, ts, ts + .6));
      } },
    // the wedding; you leave before the photographs; the envelope comes back
    { id: 'wedding', at: 'You go to the wedding', tr: 'dip', draw(u, D, t) {
        const t0 = T('You go to the wedding'), tl = T('You stand at the back') - t0, tp = T('and leave before the photographs') - t0, te = T('In the envelope you give her') - t0, tr = T('She sends it back unopened') - t0;
        if (u < te - .1) { const cam = S.mv(u, te, { x: 0, y: 40, z: 1.0 }, { x: 0, y: -20, z: 1.12 }); const leave = seg(u, tp + .3, te - .3);
          E.church(cam, t, { altar: () => { K.character({ ...CAST.rosa20, coat: '#f4f0e8', sleeve: '#f4f0e8', collar: '#ffffff' }, 920, 520, { time: t, expr: 'happy', turn: .3, scale: .42 }); K.character(CAST.sal, 1000, 520, { time: t, expr: 'happy', turn: -.3, scale: .44 });
              C().save(); C().globalAlpha = .7; K.poly([[884, 300], [956, 300], [970, 520], [870, 520]], '#ffffff', { lift: 0, shadow: 0, key: 'veil' }); C().restore();
              if (u > tp) { K.rect(1180, 430, 60, 50, '#2a2a2a', { lift: 3, key: 'cam' }); K.rect(1195, 480, 8, 60, '#3a2a1a', { lift: 2, key: 'camt' }); if (Math.floor(t * 1.3) % 3 === 0) S.glow(1210, 440, 200, 'rgba(255,255,255,A)', .7, 'screen'); } },
            front: () => { C().save(); C().globalAlpha = 1 - leave; K.character(N, lerp(1700, 2200, leave), 1080, { time: t, expr: 'sad', turn: -.4, scale: 1.25, look: [-1, -.1], pose: leave > 0 ? { legs: 'walk', phase: t * 4, sh: [.2, .2], el: [.2, .2] } : undefined }); C().restore(); } });
          if (u > tl) S.label('AT THE BACK', 70, 106, seg(u, tl, tl + .8)); return; }
        const v = u - te; S.fill('#2a221c'); S.layer(S.mv(v, D - te, { z: 1.0 }, { z: 1.1 }), 1, () => { K.rect(260, 240, 1400, 760, '#5a3a24', { lift: 8, key: 'wtab' });
          const back = seg(u, tr, tr + 1.2); const ex = lerp(lerp(600, 960, ease(seg(v, 0, .8))), 760, ease(back)), ey = lerp(560, 600, back);
          E.envelope(ex, ey, lerp(.05, -.1, back), 1.4);
          if (u < tr) S.label('ENOUGH FOR A BUILDING', 960, 900, seg(v, .8, 1.8), { align: 'center' });
          if (u > tr) S.stamp('UNOPENED', ex, ey, seg(u, tr + .8, tr + 1.3), { size: 60 }); });
      } },
    // you marry too: Lucia Moretti
    { id: 'lucia', at: 'That same year, you marry too', tr: 'flash', draw(u, D, t) {
        const t0 = T('That same year'), tl = T('Lucia Moretti') - t0, tx = T('with a laugh that fills a room') - t0;
        const cam = u < tl ? S.mv(u, tl, { x: 0, y: 40, z: 1.0 }, { x: 0, y: 40, z: 1.05 }) : S.mv(u - tl, D - tl, { x: -150, y: -110, z: 1.7 }, { x: -150, y: -120, z: 1.85 });
        S.fill('#2a221c'); S.layer(cam, 1, () => { const c = C(); c.save(); c.translate(960, 520); c.rotate(-.02); K.rect(-520, -380, 1040, 760, '#f2ead6', { lift: 12, key: 'wph' }); K.rect(-480, -340, 960, 640, '#b8a888', { lift: 0, shadow: 0, key: 'wphp' });
          c.save(); c.beginPath(); c.rect(-480, -340, 960, 640); c.clip(); K.character({ ...CAST.lucia, coat: '#f4f0e8', sleeve: '#f4f0e8' }, -120, 520, { time: t, expr: u > tx ? 'grin' : 'happy', turn: .25, scale: 1.25, look: [u > tx ? .2 : .6, 0], talk: u > tx ? Math.abs(Math.sin(t * 11)) * .6 : 0, headTilt: u > tx ? .06 * Math.sin(t * 11) : 0 });
          K.character(NB, 170, 520, { time: t, expr: u > tx ? 'warm' : 'neutral', turn: -.25, scale: 1.3, look: [-.6, 0] }); c.restore();
          c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(170,140,100,.35)'; c.fillRect(-480, -340, 960, 640); c.restore(); S.text('1931', 380, 345, { font: S.font(26, 'type'), col: '#5a4a3a' }); c.restore(); });
        S.label('LUCIA MORETTI', 70, 106, seg(u, tl, tl + .8)); if (u > tl + 1.2) S.label('A SEAMSTRESS · ELIZABETH STREET', 70, 190, seg(u, tl + 1.2, tl + 2.2), { size: 26 });
      } },
    // the gun in the drawer
    { id: 'drawer', at: 'On your first night in the new house', tr: 'dip', draw(u, D, t) {
        const t0 = T('On your first night'), tp = T('She puts it in a drawer') - t0, tc = T('closes the drawer') - t0, tm = T('Like your mother') - t0;
        if (u < tp - .1) { const cam = S.mv(u, tp, { x: -60, y: -60, z: 1.4 }, { x: -40, y: -80, z: 1.6 });
          S.room(cam, t, { paper: ['#9a8a74', '#94846e'], steam: false, front: () => { K.rect(1250, 380, 16, 400, '#5a3a24', { lift: 4, key: 'cthook' }); K.poly([[1170, 420], [1350, 420], [1380, 820], [1140, 820]], '#2f3440', { lift: 6, key: 'ctcoat' });
              K.character(CAST.lucia, 1010, G0 + 10, { time: t, expr: K.mixExpr('happy', 'shocked', seg(u, 1.6, 2.2)), turn: .5, scale: 1.1, look: [1, .2], pose: { sh: [.2, lerp(.2, 1.3, seg(u, .6, 1.4))], el: [.2, lerp(.2, -.4, seg(u, .6, 1.4))] }, hold: [null, u > 1.6 ? gun : null] }); } });
          S.label('THE FIRST NIGHT', 70, 106, seg(u, .3, 1)); return; }
        if (u < tm - .1) { const v = u - tp; E.drawer(S.mv(v, tm - tp, { x: 0, y: 0, z: 1.05 }, { x: 0, y: 40, z: 1.3 }), t, seg(u, tc, tc + 1.8)); return; }
        const v = u - tm; const cam = S.mv(v, D - tm, { x: 40, y: -80, z: 2.1 }, { x: 40, y: -90, z: 2.3 });
        S.room(cam, t, { paper: ['#9a8a74', '#94846e'], steam: false, front: () => K.character(CAST.lucia, 1010, G0 + 10, { time: t, expr: K.mixExpr('neutral', 'sad', .3), turn: .1, scale: 1.1, look: [0, .3] }) });
        S.label('SHE NEVER ASKS', 70, 106, seg(v, .4, 1.2));
      } },
  ];
})();
