// CHAPTER X — THE BOSS (1951–1952)
(function () {
  const G0 = 900, T = S.T, C = () => K.ctx();
  const rel = (a, b) => T(a) - T(b);
  const N = CAST.nino45, NH = CAST.nino45h;
  const man = (seed, coat) => S.person(seed, { female: false, age: 40 + seed % 20, extra: { outfit: 'suit', coat, hat: 'fedora' } });
  const seats = () => [man(1020, '#2a2a30'), man(1021, '#3a3030'), man(1022, '#2e3034'), man(1023, '#4a4038'), man(1024, '#3a3a46'), man(1025, '#2a2a30')];
  const loaf = (wrap) => { if (wrap) { K.poly([[-60, -30], [60, -30], [70, 26], [-70, 26]], '#e9dcc0', { lift: 4, key: 'lfw' }); K.line([[0, -30], [0, 26]], '#a8241c', 4); } else K.ellipse(0, 0, 50, 26, '#c98a4b', { lift: 3 }); };
  const sil = (x, y, s) => { K.ellipse(x, y, 22 * s, 26 * s, '#2a2018', { shadow: 0, texture: false }); K.poly([[x - 40 * s, y + 90 * s], [x + 40 * s, y + 90 * s], [x + 30 * s, y + 24 * s], [x - 30 * s, y + 24 * s]], '#2a2018', { shadow: 0, texture: false }); K.ellipse(x, y - 14 * s, 34 * s, 7 * s, '#2a2018', { shadow: 0, texture: false }); K.rect(x - 20 * s, y - 34 * s, 40 * s, 20 * s, '#2a2018', { shadow: 0, texture: false }); };
  window.SB = [
    { id: 'card', t0: 0, draw(u, D, t) { E.chapterCard(u, t, { kicker: 'CHAPTER TEN', title: 'THE BOSS', titleSize: 130, year: '1951', oldRank: 'UNDERBOSS', rank: 'BOSS',
        pic: () => { C().save(); C().translate(0, 160); C().scale(1.3, 1.3); K.head(NH, K.EXPR.cold, { time: t }); C().restore(); } }); } },
    // a seat at the Commission
    { id: 'power', at: 'An underboss has power', tr: 'wipe', draw(u, D, t) {
        const ts = rel('A boss has a seat at the Commission', 'An underboss has power');
        E.boardroom(S.mv(u, D, { x: 0, y: 40, z: 1.0 }, { x: 0, y: -40, z: 1.4 }), t, u, { seats: seats(), headFn: () => E.chair(960, 640, .9, .7 * seg(u, ts, ts + 1)) });
        S.label(u < ts ? 'AN UNDERBOSS: POWER' : 'A BOSS: A SEAT', 70, 106, u < ts ? seg(u, .2, .9) : seg(u, ts, ts + .7));
      } },
    // the old boss dies in his garden
    { id: 'garden', at: 'Your boss dies of a heart attack', tr: 'dip', draw(u, D, t) {
        const tn = rel('Nobody shot him', 'Your boss dies of a heart attack'), tm = rel('In your world, that almost counts', 'Your boss dies of a heart attack');
        E.house(S.mv(u, D, { x: -700, y: 120, z: 1.6 }, { x: -650, y: 140, z: 1.75 }), t, { front: () => {
          const c = C(); c.save(); c.translate(560, 900); c.rotate(-1.3); K.rect(-60, -10, 120, 16, '#efe8d6', { lift: 4, key: 'gch1' }); K.rect(-60, -100, 16, 100, '#efe8d6', { lift: 4, key: 'gch2' }); K.rect(44, -10, 16, 70, '#efe8d6', { lift: 4, key: 'gch3' }); c.restore();
          c.save(); c.translate(430, 930); c.rotate(.2); K.ellipse(0, 0, 60, 14, '#2a2a30', { lift: 4 }); K.rect(-36, -36, 72, 36, '#2a2a30', { lift: 4, key: 'ghat' }); c.restore();
          c.save(); c.translate(700, 920); c.rotate(1.4); K.rect(-30, -40, 60, 70, '#6a8a9a', { lift: 4, key: 'gcan' }); K.line([[30, -20], [90, -60]], '#6a8a9a', 10); c.restore();
          for (let i = 0; i < 5; i++) K.ellipse(380 + i * 70, 860 - (i % 2) * 30, 16, 16, '#c94b3a', { lift: 3 }); } });
        S.label('A HEART ATTACK', 70, 106, seg(u, .4, 1.1)); if (u > tn) S.label('NOBODY SHOT HIM', 70, 190, seg(u, tn, tn + .6)); if (u > tm) S.label('A MIRACLE', 70, 274, seg(u, tm, tm + .6));
      } },
    // the Commission votes; you take his seat
    { id: 'seat', at: 'The Commission votes', tr: 'wipe', draw(u, D, t) {
        const ty = rel('You take his seat', 'The Commission votes'), tb = rel('You are now the boss', 'The Commission votes');
        const cam = u < ty ? S.mv(u, ty, { x: 0, y: 40, z: 1.0 }, { x: 0, y: 40, z: 1.05 }) : S.mv(u - ty, D - ty, { x: 0, y: -40, z: 1.4 }, { x: 0, y: -60, z: 1.6 });
        E.boardroom(cam, t, u, { seats: seats(), vote: .1, headFn: () => { if (u < ty) E.chair(960, 640, .9, .3); else { E.chair(960, 640, .9, .2); C().save(); C().globalAlpha = seg(u, ty, ty + .5); K.character(N, 960, 700, { time: t, expr: 'cold', turn: 0, scale: .6, look: [0, .25] }); C().restore(); } } });
        S.label('THE COMMISSION VOTES', 70, 106, seg(u, .2, .9)); if (u > tb) S.stamp('BOSS', 1500, 300, seg(u, tb, tb + .5), { size: 110 });
        if (u > tb + .8) S.label('ONE OF THE FIVE FAMILIES', 70, 190, seg(u, tb + .8, tb + 1.4));
      } },
    // the empire: men, judges, flowers, Havana, Mulberry
    { id: 'empire', at: 'Three hundred men answer to you', tr: 'wipe', draw(u, D, t) {
        const t0 = T('Three hundred men'), at = [0, T('Judges take your calls') - t0, T('Congressmen send flowers') - t0, T('Benny Kaplan is running') - t0, T('Joe Lombardo runs your old streets') - t0], tbro = T('He never mentions his brother') - t0;
        const xs = [500, 1180, 1860, 2540, 3220]; let cx = xs[0];
        for (let i = 1; i < 5; i++) cx = lerp(cx, xs[i], ease(seg(u, at[i] - .6, at[i] + .3)));
        const cam = { x: cx - 960 + 300, y: 0, z: 1.15 };
        S.fill('#2a221c'); S.layer({ x: cam.x * .3, y: 0, z: 1 }, .5, () => { const c = C(); c.fillStyle = 'rgba(255,255,255,.03)'; for (let i = 0; i < 40; i++) c.fillRect(-1000 + i * 120, 0, 50, 1080); });
        S.layer(cam, 1, () => {
          E.snap(xs[0], 500, seg(u, at[0], at[0] + .6), -.03, '300 MEN', () => { const c = C(); c.fillStyle = '#5a4a3a'; c.fillRect(0, 0, 520, 380); for (let r = 0; r < 5; r++) for (let i = 0; i < 13; i++) sil(20 + i * 40 + (r % 2) * 20, 80 + r * 64, .6 + r * .1); });
          E.snap(xs[1], 520, seg(u, at[1] - .4, at[1] + .2), .025, 'JUDGES TAKE YOUR CALLS', () => { const c = C(); c.fillStyle = '#6a5040'; c.fillRect(0, 0, 520, 380); c.save(); c.translate(150, 330); c.scale(.8, .8); E.phone(0, 0, 1, t, seg(u, at[1], at[1] + .3) * (u < at[2] ? 1 : 0)); c.restore(); c.save(); c.translate(370, 300); c.scale(.5, .5); K.character(CAST.judge, 0, 300, { time: t, expr: 'worried', turn: -.3, scale: 1, look: [-1, 0] }); c.restore(); });
          E.snap(xs[2], 500, seg(u, at[2] - .4, at[2] + .2), -.02, 'FLOWERS FOR LUCIA', () => { const c = C(); c.fillStyle = '#c9b89a'; c.fillRect(0, 0, 520, 380); E.bouquet(240, 200, .95, 'from Congress'); });
          E.snap(xs[3], 520, seg(u, at[3] - .4, at[3] + .2), .03, 'BENNY · HAVANA', () => { const c = C(); const g = c.createLinearGradient(0, 0, 0, 380); g.addColorStop(0, '#e8904a'); g.addColorStop(1, '#f2d08a'); c.fillStyle = g; c.fillRect(0, 0, 520, 380); K.rect(60, 120, 20, 260, '#5a4030', { lift: 3, key: 'palm' }); for (let i = 0; i < 6; i++) { c.save(); c.translate(70, 120); c.rotate(i * 1.05); K.poly([[0, 0], [110, -16], [120, 0], [110, 16]], '#3a6a2a', { lift: 3, key: 'pleaf' }); c.restore(); } E.roulette(200, 330, .7, t); c.save(); c.translate(380, 250); c.scale(.62, .62); K.character(CAST.benny50, 0, 330, { time: t, expr: 'smug', turn: -.2, scale: 1, look: [-.5, 0] }); c.restore(); });
          E.snap(xs[4], 500, seg(u, at[4] - .4, at[4] + .2), -.025, 'JOE · MULBERRY STREET', () => { const c = C(); c.fillStyle = '#7a4e3c'; c.fillRect(0, 0, 520, 380); S.brick(0, 0, 520, 380, .5); K.rect(30, 30, 220, 44, '#1f3a2a', { lift: 3, key: 'jsg' }); S.text('MULBERRY ST', 140, 54, { font: S.font(24, 'type'), col: '#efe3c8' }); c.save(); c.translate(300, 140); c.scale(.7, .7); K.character(CAST.joe50, 0, 420, { time: t, expr: u > tbro ? 'sad' : 'cold', turn: 0, scale: 1, look: [u > tbro ? -.6 : 0, .2] }); c.restore(); });
          const kb = seg(u, tbro, tbro + .6); if (kb > 0) { C().save(); C().globalAlpha = kb; C().translate(xs[4] + 330, 280); C().rotate(.12); K.rect(-90, -110, 180, 220, '#efe6d0', { lift: 8, key: 'nkp' }); C().save(); C().beginPath(); C().rect(-74, -94, 148, 160); C().clip(); C().translate(0, -10); C().scale(.95, .95); K.head(CAST.nicky25, K.EXPR.neutral, { time: t }); C().restore(); S.text('NICKY', 0, 92, { font: S.font(22, 'type'), col: '#3a2a1a' }); K.line([[-90, -110], [-40, -110]], '#1b1410', 10); C().restore(); } });
      } },
    // Joey wants to drive; Fordham instead
    { id: 'joey', at: 'Joey is seventeen', tr: 'wipe', draw(u, D, t) {
        const tc = rel('You send him to college instead', 'Joey is seventeen'), tf = rel('Fordham, in the Bronx', 'Joey is seventeen'), td = rel('The first Ferrante', 'Joey is seventeen');
        if (u < tc - .1) { E.corner(S.mv(u, tc, { x: 0, y: -40, z: 1.25 }, { x: 0, y: -60, z: 1.35 }), t, { front: () => { E.sedan(1300, G0 + 60, t, { sc: 1.1 }); K.character(CAST.joey17, 760, G0 + 40, { time: t, expr: 'grin', turn: .3, scale: 1.08, look: [.6, 0], pose: { sh: [.2, 2.0], el: [.2, -.4] }, hold: [null, () => { K.ellipse(0, -6, 10, 10, '#c9a25a', { lift: 3 }); K.rect(-3, -30, 6, 24, '#c9a25a', { lift: 2, key: 'key' }); }] }); } });
          S.label('JOEY, 17', 70, 106, seg(u, .2, .8)); S.label('“LET ME DRIVE FOR YOU”', 70, 190, seg(u, 1.6, 2.2)); return; }
        const v = u - tc; S.sky('#a8c0d8', '#efe6d0'); const cam = S.mv(v, D - tc, { x: 0, y: -60, z: 1.05 }, { x: 0, y: -160, z: 1.35 });
        S.layer(cam, .7, () => { K.rect(200, 120, 1520, 820, '#a89a86', { lift: 6, key: 'fdw' }); S.stone(200, 120, 1520, 820, .5); for (let i = 0; i < 5; i++) { const ax = 340 + i * 280; K.poly([[ax, 820], [ax + 160, 820], [ax + 160, 420], [ax + 80, 320], [ax, 420]], '#4a5a6a', { lift: 3, key: 'fda' + i }); } K.poly([[860, 120], [1060, 120], [960, -80]], '#8a7a66', { lift: 6, key: 'fdt' }); K.rect(660, 150, 600, 90, '#efe6d0', { lift: 4, key: 'fds' }); S.text('FORDHAM UNIVERSITY', 960, 196, { font: S.font(44, 'serif', 900), col: '#5a1a22' }); });
        S.layer(cam, 1, () => { K.rect(-400, 940, 2800, 300, '#7a9a5a', { lift: 3, key: 'fdg' }); const g = { ...CAST.joey17, coat: '#1d1c20', sleeve: '#1d1c20', outfit: 'coat' }; K.character(g, 960, 1000, { time: t, expr: 'happy', turn: 0, scale: 1.12, look: [0, 0], pose: { sh: [.2, .9], el: [.2, -1.6] }, hold: [null, () => { K.rect(-60, -14, 120, 28, '#f4ecd8', { lift: 4, key: 'dipl' }); K.rect(-6, -16, 12, 32, '#a8241c', { lift: 2, key: 'dipr' }); }] }); E.mortar(960, 1000 - 1.12 * 452, 1.12, -.05); });
        S.label('FORDHAM · THE BRONX', 70, 106, seg(u, tf, tf + .6)); if (u > td) S.label('THE FIRST DIPLOMA', 70, 190, seg(u, td, td + .6));
      } },
    // Anna at dinner: "Your father is in business."
    { id: 'anna', at: 'Anna is fourteen', tr: 'wipe', draw(u, D, t) {
        const tq = rel('One night at dinner', 'Anna is fourteen'), tl = rel('Lucia answers before you can', 'Anna is fourteen'), tb = rel('"Your father is in business."', 'Anna is fourteen');
        const lip = S.talk(t, '"Your father is in business."');
        const cam = u < tl ? S.mv(u, tl, { x: 300, y: -100, z: 1.5 }, { x: 0, y: -40, z: 1.1 }) : u < tb ? S.mv(u - tl, tb - tl, { x: 0, y: -40, z: 1.1 }, { x: 0, y: -40, z: 1.12 }) : S.mv(u - tb, D - tb, { x: -380, y: 100, z: 1.8 }, { x: -380, y: 90, z: 1.9 });
        S.room(cam, t, { paper: ['#b8ae98', '#b0a690'], steam: false, front: () => {
          K.character(CAST.lucia42, 580, 1000, { time: t, expr: u > tb ? 'warm' : 'neutral', turn: .3, scale: 1.0, look: u > tl ? [1, 0] : [.4, 0], talk: lip });
          K.character({ ...N, hat: null }, 960, 1000, { time: t, expr: u > tb ? K.mixExpr('neutral', 'sad', .3) : 'neutral', turn: 0, scale: 1.05, look: u > tl ? [-.7, 0] : [.6, 0] });
          K.character(CAST.anna14, 1340, 1000, { time: t, expr: u > tb ? 'neutral' : 'worried', turn: -.3, scale: 1.0, look: [u > tl ? -1 : -.6, 0], talk: u > tq && u < tl ? Math.abs(Math.sin(t * 10)) * .5 : 0 });
          E.dinner(860); } });
        S.label('ANNA, 14', 70, 106, seg(u, .2, .8)); if (u > tq && u < tb) S.label('“PAPA, WHAT DO YOU DO?”', 70, 190, seg(u, tq + .5, tq + 1.1));
        if (u > tb) S.label('“YOUR FATHER IS IN BUSINESS.”', 960, 1010, seg(u, tb, tb + .6), { align: 'center' });
      } },
    // the Senate hearings on TV
    { id: 'senate', at: 'In March 1951, a Senate committee', tr: 'wipe', draw(u, D, t) {
        const t0 = T('In March 1951'), tv = T('For the first time, the hearings') - t0, tm = T('Thirty million Americans') - t0, tb = T('Bars put the hearings on') - t0;
        const scam = { x: 0, y: 40, z: 1.0 };
        if (u < tv - .1) { E.senate(S.mv(u, tv, { x: 0, y: 60, z: 1.0 }, { x: 0, y: 0, z: 1.12 }), t, { talk: 1 }); S.label('MARCH 1951', 70, 106, seg(u, .3, 1)); return; }
        const img = E.tvFrame(t, tt => E.senate(scam, tt, { talk: 1 }));
        if (u < tb - .1) { const v = u - tv; S.fill('#2a1e1a'); S.layer(S.mv(v, tb - tv, { x: 0, y: -40, z: 1.25 }, { x: 0, y: 60, z: .95 }), 1, () => { S.wallpaper(['#6a5a4a', '#625242'], 100); E.tv(960, 430, 1.25, img); if (u > tm) E.watchers(7, 1100, 4); });
          S.label('LIVE ON TELEVISION', 70, 106, seg(v, .2, .9)); if (u > tm) S.label('30,000,000 WATCHING', 70, 190, seg(u, tm, tm + .6)); return; }
        const v = u - tb; S.layer(S.mv(v, D - tb, { z: 1.0 }, { z: 1.08 }), 1, () => E.bar(t, img)); S.label('INSTEAD OF THE BASEBALL', 70, 106, seg(v, .2, .9));
      } },
    // one condition: no face
    { id: 'condition', at: 'Your lawyer makes one condition', tr: 'wipe', draw(u, D, t) {
        const tc = rel('The cameras will not show your face', 'Your lawyer makes one condition');
        const cam = S.mv(u, D, { x: 640, y: 160, z: 1.6 }, { x: 680, y: 160, z: 1.75 });
        E.senate(cam, t, {});
        if (u > tc) S.stamp('NO FACE', 1350, 400, seg(u, tc + .2, tc + .7), { size: 80 }); S.label('ONE CONDITION', 70, 106, seg(u, .2, .9));
      } },
    // eight days of hands
    { id: 'hands', at: 'So for eight days, America watches only your hands', tr: 'dip', draw(u, D, t) {
        const t0 = T('So for eight days'), tp = T('Turning a pen') - t0, th = T('Folding a handkerchief') - t0, td = T('Drumming on the table') - t0, tq = T('"I refuse to answer') - t0;
        const cam = u < th ? S.mv(u, th, { x: -100, y: 60, z: 1.1 }, { x: -200, y: 80, z: 1.35 }) : u < td ? S.mv(u - th, td - th, { x: -380, y: 120, z: 1.5 }, { x: -380, y: 120, z: 1.6 }) : u < tq ? S.mv(u - td, tq - td, { x: 200, y: 120, z: 1.6 }, { x: 200, y: 120, z: 1.7 }) : S.mv(u - tq, D - tq, { x: 0, y: 40, z: 1.0 }, { x: 0, y: 40, z: 1.08 });
        S.layer(cam, 1, () => { E.hearingHands(t, { pen: u < th ? 1 : 0, drum: u > td ? 1 : 0 });
          if (u > th) { const f = ease(seg(u, th, th + 1.2)); const c = C(); c.save(); c.translate(720, 860); c.rotate(-.2); K.poly([[-90 * (1 - f * .5), -50], [90, -50], [90, 50], [-90 * (1 - f * .5), 50]], '#f4f2ec', { lift: 4, key: 'hkf' + Math.round(f * 10) }); K.line([[-90 * (1 - f * .5), 0], [90, 0]], 'rgba(0,0,0,.15)', 3); c.restore(); } });
        const day = Math.min(8, 1 + Math.floor(u / (D / 8))); S.label('DAY ' + day + ' OF 8', 1850, 106, seg(u, .3, 1), { align: 'right' });
        if (u > tp && u < th) S.label('TURNING A PEN', 70, 106, seg(u, tp, tp + .5)); else if (u > th && u < td) S.label('FOLDING A HANDKERCHIEF', 70, 106, seg(u, th, th + .5)); else if (u > td && u < tq) S.label('DRUMMING', 70, 106, seg(u, td, td + .5));
        if (u > tq) S.label('“I REFUSE TO ANSWER, ON THE GROUNDS THAT IT MIGHT INCRIMINATE ME.”', 960, 1010, seg(u, tq, tq + .6), { align: 'center', size: 26 });
      } },
    // the walk, spring 1952
    { id: 'walk', at: 'The next spring, you have your driver', tr: 'dip', draw(u, D, t) {
        const t0 = T('The next spring'), ts = T('Mulberry Street is smaller') - t0, tc = T('The corner where ten boys') - t0;
        if (u < ts - .1) { E.corner(S.mv(u, ts, { x: 200, y: 0, z: 1.05 }, { x: 100, y: 0, z: 1.1 }), t, { front: () => { const go = seg(u, 2.2, ts); E.sedan(lerp(1400, 2600, ease(go)), G0 + 60, t, { sc: 1.1 }); K.character(NH, lerp(1000, 700, seg(u, 1.2, ts)), G0 + 40, { time: t, expr: 'neutral', turn: -.5, scale: 1.08, pose: u > 1.2 ? { legs: 'walk', phase: t * 3.5, sh: [.2, .2], el: [.2, .2] } : undefined }); } });
          S.label('SPRING 1952', 70, 106, seg(u, .3, 1)); return; }
        const v = u - ts; const cam = u < tc ? S.mv(v, tc - ts, { x: -300, y: 0, z: 1.0 }, { x: 0, y: 0, z: 1.0 }) : S.mv(u - tc, D - tc, { x: 500, y: 100, z: 1.3 }, { x: 560, y: 120, z: 1.45 });
        E.corner(cam, t, { front: () => { if (u < tc) K.character(NH, lerp(400, 1100, seg(v, 0, tc - ts)), G0 + 40, { time: t, expr: 'sad', turn: .5, scale: 1.0, pose: { legs: 'walk', phase: t * 3.5, sh: [.2, .2], el: [.2, .2] } });
          else { const ph = (t * .15) % 1; const c = C(); c.save(); c.translate(lerp(1200, 1900, ph), G0 + 20 - Math.abs(Math.sin(ph * 12)) * 40); c.rotate(ph * 8); K.rect(-50, -34, 100, 68, '#efe6d0', { lift: 4, key: 'npw' }); c.restore();
            for (let i = 0; i < 4; i++) { const gk = .14 * Math.max(0, Math.sin((u - tc) * .9 - i * .6)); if (gk <= 0) continue; C().save(); C().globalAlpha = gk; K.character(CAST[['nino9', 'sal9', 'patsy9', 'mikey9'][i]], 1360 + i * 150, G0 + 40, { time: t, expr: 'happy', turn: 0, scale: 1 }); C().restore(); } } } });
        S.label(u < tc ? 'SMALLER THAN YOU REMEMBER' : 'THE CORNER IS EMPTY', 70, 106, u < tc ? seg(v, .2, .9) : seg(u, tc, tc + .6));
      } },
    // the board: the final tally
    { id: 'board', at: 'Of the ten, four are dead', tr: 'wipe', draw(u, D, t) {
        const t0 = T('Of the ten, four are dead'), tP = T('One is in prison'), tD = T('One was deported'), tB = T('Benny is in Havana'), tJ = T('Joe Lombardo works for you'), tY = T('The other two are you');
        const cards = Object.fromEntries(E.TEN.map(id => [id, { at: -9 }]));
        for (const id of ['mikey9', 'nicky9', 'patsy9', 'dutch9']) { cards[id].mark = 'x'; cards[id].markAt = -9; }
        const st = (txt, at, col, size = 30) => () => S.stamp(txt, 0, 50, seg(t, at, at + .4), { size, col });
        cards.russoA.fx = st('PRISON', tP + .2, '#3a3a3a'); cards.russoB.fx = st('ITALY', -9, '#2e6a2a', 34); cards.russoB.fx = () => S.stamp('ITALY', 0, 50, 1, { size: 34, col: '#2e6a2a' });
        cards.benny9.fx = st('HAVANA', tB + .2, '#c96a2a'); cards.joe9.fx = st('WORKS FOR YOU', tJ + .2, '#2a2a2a', 22);
        cards.sal9.fx = st('THE BAKERY', tY + 1.6, '#a8241c', 24); cards.nino9.fx = () => { const k = seg(t, tY + .3, tY + .9); if (k > 0) { const c = C(); c.save(); c.globalAlpha = k; c.strokeStyle = '#a8241c'; c.lineWidth = 8; c.beginPath(); c.ellipse(0, -10, 150, 190, 0, 0, 6.283 * k); c.stroke(); c.restore(); } };
        const hl = (ids, at) => () => { const k = seg(t, at, at + .4) * (1 - seg(t, at + 2.2, at + 2.6)); if (k <= 0) return; ids.forEach(id => { const [x, y] = E.cardPos(E.TEN.indexOf(id)); S.glow(x, y, 300, 'rgba(255,230,160,A)', .5 * k, 'screen'); }); };
        E.board(S.mv(u, D, { x: 0, y: 0, z: 1.0 }, { x: 0, y: 0, z: 1.06 }), t, { cards, extra: () => { hl(['mikey9', 'nicky9', 'patsy9', 'dutch9'], t0 + .1)(); } });
        S.label('FOUR DEAD', 70, 106, seg(u, .2, .8));
      } },
    // the bakery: Sal grey; nobody pays
    { id: 'bakery', at: 'Sal\'s hair is grey now', tr: 'dip', draw(u, D, t) {
        const t0 = T('Sal\'s hair is grey now'), tre = T('He retired last year') - t0, tst = T('Still a patrolman') - t0, t28 = T('Twenty-eight years') - t0, tro = T('Rosa is at the register') - t0, tso = T('Their son is sweeping') - t0, tne = T('He\'ll never carry an envelope') - t0, tsm = T('Sal made sure of that') - t0,
          tlk = T('Sal looks at your coat') - t0, twr = T('Then he wraps a loaf') - t0, twa = T('You reach for your wallet') - t0, tsh = T('Sal shakes his head') - t0, tnh = T('"Not here,"') - t0, tnb = T('"Here, nobody pays."') - t0;
        const lip = S.talk(t, '"Not here,"') + S.talk(t, '"Here, nobody pays."');
        const look = u < tlk ? [-.4, .1] : u < twr ? [[-.6, .1], [-.5, .7], [-.2, 1], [1, -.1], [-.6, .1]][Math.min(4, Math.floor((u - tlk) / ((twr - tlk) / 5)))] : [-.6, .1];
        const shake = u > tsh && u < tnh ? Math.sin((u - tsh) * 9) * .25 : 0;
        const cam = u < tro ? S.mv(u, tro, { x: -60, y: -120, z: 1.9 }, { x: -60, y: -140, z: 2.05 }) : u < tlk ? S.mv(u - tro, tlk - tro, { x: -200, y: 40, z: 1.05 }, { x: -120, y: 40, z: 1.12 }) : u < tnh ? S.mv(u - tlk, tnh - tlk, { x: 0, y: 40, z: 1.35 }, { x: 40, y: 50, z: 1.45 }) : S.mv(u - tnh, D - tnh, { x: -60, y: -140, z: 1.9 }, { x: -60, y: -150, z: 2.05 });
        const hand = seg(u, twr + .4, twr + 1.8);
        S.bakeryIn(cam, t, { fire: true, year: '1952', yellow: 1, behind: () => {
            if (u > tro - .3) K.character(CAST.rosa40, 120, 860, { time: t, expr: 'neutral', turn: .3, scale: 1.0, look: [1, .2] });
            K.character(CAST.salOld, 880, 860, { time: t, expr: u > tnh ? 'warm' : u > tlk ? 'neutral' : 'tired', turn: .05 + shake, scale: 1.15, look, talk: lip, pose: hand > 0 && hand < 1 ? { sh: [.35, lerp(.35, 1.3, Math.sin(hand * Math.PI))], el: [-1.4, lerp(-1.4, -.3, Math.sin(hand * Math.PI))] } : { sh: [.35, .35], el: [-1.4, -1.4] } }); },
          front: () => {
            if (u > tro - .3) { const sw = Math.sin(t * 3); K.character(CAST.salSon, 230, 1100, { time: t, expr: 'neutral', turn: .2, scale: 1.0, look: [0, .8], pose: { sh: [.9 + sw * .15, .9 + sw * .15], el: [-.6, -.6] }, hold: [() => { C().save(); C().rotate(.3 + sw * .2); K.rect(-5, -20, 10, 200, '#8a6a3a', { lift: 3, key: 'broom' }); K.poly([[-40, 180], [40, 180], [50, 230], [-50, 230]], '#c9a85a', { lift: 3, key: 'broomh' }); C().restore(); }, null] }); }
            if (u > tlk - .2) K.character(NH, 560, 1150, { time: t, expr: u > tnb ? K.mixExpr('warm', 'sad', .3) : 'neutral', turn: .55, scale: 1.3, look: [1, -.1], pose: u > twa && u < tsh + .6 ? { sh: [.3, .3], el: [-.4, -2.4] } : hand >= 1 ? { sh: [.6, .6], el: [-1.4, -1.4] } : undefined, hold: hand >= 1 ? [() => { C().save(); C().translate(20, -20); loaf(true); C().restore(); }, null] : undefined });
            if (hand > 0 && hand < 1) { C().save(); C().translate(lerp(880, 600, ease(hand)), lerp(620, 760, ease(hand)) + Math.sin(hand * Math.PI) * -40); loaf(true); C().restore(); }
            if (u < twr + .4) { C().save(); C().translate(760, 615); loaf(u > twr - .2); C().restore(); } } });
        let lab = null; if (u < tre) lab = 'SAL, GREY NOW'; else if (u < tst) lab = 'RETIRED'; else if (u < t28) lab = 'STILL A PATROLMAN'; else if (u < tro) lab = '28 YEARS · NEVER PROMOTED'; else if (u < tne) lab = 'ROSA · THEIR SON'; else if (u < tsm) lab = 'NEVER AN ENVELOPE'; else if (u < tlk) lab = 'SAL MADE SURE'; else if (u > tnh) lab = '“HERE, NOBODY PAYS.”';
        if (lab) S.label(lab, 70, 106, 1);
      } },
    // the brick: N S
    { id: 'brick', at: 'On the stoop of number 117', tr: 'dip', draw(u, D, t) {
        const tn = rel('N and S.', 'On the stoop of number 117'), th = rel('That building never happened', 'On the stoop of number 117');
        E.stoop(S.mv(u, D, { x: -200, y: 60, z: 1.8 }, { x: -365, y: 91, z: 3.0 }, K.ease), t, { letters: 1, front: () => {} });
        if (u > tn) S.label('N · S', 70, 106, seg(u, tn, tn + .5)); if (u > th) S.label('THAT BUILDING NEVER HAPPENED', 960, 1010, seg(u, th, th + .8), { align: 'center' });
      } },
  ];
})();
