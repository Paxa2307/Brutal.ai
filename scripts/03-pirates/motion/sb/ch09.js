// CHAPTER IX — THE CAPTAIN (1720)
(function () {
  const T = S.T, C = () => K.ctx(), clamp = E.clamp;
  const rel = at => ph => T(ph) - T(at) + .15;
  const walkPose = (t, sp = 6, ph = 0) => ({ legs: 'walk', phase: t * sp + ph, sh: [Math.sin(t * sp + ph) * .3, -Math.sin(t * sp + ph) * .3], el: [.2, .2] });
  const tom = CAST.tom24, qm = CAST.quamino, oldTom = CAST.tom22, sitP = { legs: 'sit', sh: [.5, .6], el: [1.1, 1.0] };
  const crew = E.rows(9100, 3, 10, 1060, { x0: -80, dx: 215, dy: 56, kinds: ['pirate'] });
  const oldCap = { ...E_person(9301, { kind: 'pirate' }), hat: 'tricorne', hatCol: '#1a1a1a', coat: '#3a3a4a', outfit: 'frock', sleeve: '#3a3a4a', age: 44 };
  const kids = [CAST.tom9, CAST.ned9, E_person(31, { extra: { age: 9, headR: 60, scale: .7, bodyH: 146, legH: 98, hat: null, outfit: 'rags', shirt: '#a89a80', shoes: '#d8ac8a' } }), E_person(44, { female: true, extra: { age: 8, headR: 60, scale: .66, bodyH: 140, legH: 90, hat: null, shoes: '#d8ac8a' } })];
  const reader = { ...E_person(9402, { kind: 'sailor' }), age: 60, hat: 'knit', hatCol: '#5a4a3a' };
  // a simple national flag: stripes or a cross, drawn on a pole
  const NAT = [['ENGLISH', '#efe8dc', '#b82820', 'cross'], ['IRISH', '#3a7a3a', '#e8d8a0', 'harp'], ['DUTCH', '#c8402a', '#2a4a8a', 'h3', '#efe8dc'], ['FRENCH', '#efe8dc', '#c8a040', 'fleur'], ['SWEDES', '#2a5a9a', '#e8c840', 'nordic'], ['AFRICANS', '#8a5a2a', '#e8c890', 'bar'], ['MISKITO', '#2a6a5a', '#e8d8a0', 'bar']];
  const natFlag = (x, y, w, t, n) => { const [nm, a, b, kind, c3] = n, h = w * .66, c = C(); c.save(); c.translate(x, y); K.line([[0, 0], [0, h * 2.2]], '#4a3424', 5);
    const wv = i => Math.sin(t * 4 + i * .8) * 5; c.beginPath(); for (let i = 0; i <= 8; i++) c.lineTo(i * w / 8, wv(i)); for (let i = 8; i >= 0; i--) c.lineTo(i * w / 8, h + wv(i)); c.closePath(); c.save(); c.clip(); c.fillStyle = a; c.fillRect(0, -10, w, h + 20);
    c.fillStyle = b; if (kind === 'cross') { c.fillRect(w * .42, -10, w * .16, h + 20); c.fillRect(0, h * .4, w, h * .2); } else if (kind === 'nordic') { c.fillRect(w * .3, -10, w * .14, h + 20); c.fillRect(0, h * .42, w, h * .16); } else if (kind === 'h3') { c.fillRect(0, h * .33, w, h * .34); c.fillStyle = c3; c.fillRect(0, h * .33, w, h * .17); c.fillStyle = b; c.fillRect(0, h * .66, w, h * .4); c.fillStyle = a; c.fillRect(0, -10, w, h * .34 + 10); c.fillStyle = c3; c.fillRect(0, h * .33, w, h * .34); }
    else if (kind === 'harp') { c.beginPath(); c.arc(w * .5, h * .5, h * .25, 0, 7); c.fill(); } else if (kind === 'fleur') { for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(w * (.3 + i * .2), h * .5, h * .09, 0, 7); c.fill(); } } else { c.fillRect(0, h * .4, w, h * .2); }
    c.restore(); c.restore(); };
  const paper = (x, y, sc, k, o = {}) => { const c = C(); c.save(); c.translate(x, y); c.scale(sc, sc); c.rotate(o.rot ?? .02); const ink = '#1e1610';
    K.rect(-360, -470, 720, 940, '#ece4cc', { lift: 14, key: 'npap' }); S.text('THE WEEKLY JOURNAL', 0, -410, { font: S.font(48), col: ink }); S.text('London  ·  Saturday  ·  Price Three-pence', 0, -360, { font: S.font(20, 'italic'), col: ink });
    c.fillStyle = ink; c.fillRect(-320, -336, 640, 4); c.fillRect(-320, -326, 640, 1.5);
    c.save(); c.globalAlpha = clamp(k * 1.5); S.text('Of the PIRATES', 0, -280, { font: S.font(30, 'italic'), col: ink }); c.restore();
    const k2 = seg(k, .2, .6); if (k2 > 0) { c.save(); c.globalAlpha = k2; const s2 = lerp(1.5, 1, ease(k2)); c.translate(0, -190); c.scale(s2, s2); S.text('CAPTAIN COLE', 0, 0, { font: S.font(70), col: ink }); S.text('of the FORTUNE', 0, 64, { font: S.font(40, 'italic'), col: ink }); c.restore(); }
    for (let i = 0; i < 18; i++) { const yy = -40 + i * 24; c.fillStyle = 'rgba(30,22,16,.45)'; c.fillRect(-320, yy, i % 6 === 5 ? 380 : 300, 6); c.fillRect(20, yy, i % 7 === 6 ? 200 : 300, 6); }
    if (o.nick > 0) { c.save(); c.globalAlpha = o.nick; c.translate(0, 390); c.rotate(-.04); K.rect(-280, -40, 560, 80, '#f4ecd4', { lift: 6, key: 'nick' }); S.text('"THE WAPPING PIRATE"', 0, 0, { font: S.font(38), col: '#7a1c14' }); c.restore(); }
    c.restore(); };
  window.SB = [
    { id: 'card', t0: 0, grade: { vig: 'rgba(20,10,4,.6)' }, draw(u, D, t) {
        E.logCard(u, t, { num: 'IX', title: 'The Captain', year: '1720', place: 'the Fortune', rank: 'Captain', oldRank: 'Quartermaster', history: [['1705', 'Wapping', 'Mudlark'], ['1708', 'the Hannah', 'Boy'], ['1711', 'the Dragon', 'Privateer'], ['1713', 'merchant ships', 'Able Seaman'], ['1716', 'the Defiance', 'Pirate'], ['1717', 'Nassau', 'Gunner'], ['1718', 'the Defiance', 'Quartermaster']], sub: 'Age twenty-four  ·  Captain', remark: 'voted in' });
      } },
    // a quartermaster speaks for the crew; a captain is the man they'll follow into fire
    { id: 'fire', at: 'A quartermaster speaks for the crew', tr: 'wipe', draw(u, D, t) {
        const R = rel('A quartermaster speaks for the crew'), f = R('A captain is the man'), cam = u < f ? S.mv(u, f, { x: 0, y: 0, z: 1.1 }, { x: 0, y: 0, z: 1.15 }) : S.mv(u - f, D - f, { x: 0, y: 40, z: 1.0 }, { x: 0, y: 0, z: 1.08 });
        if (u < f) { E.tavern(cam, t, { drift: true, table: false, front: () => { crew.slice(0, 10).forEach((p, i) => K.character(E_person(p.seed, p.o), 80 + i * 200 + (i > 4 ? 180 : 0), 1120, { time: t + i, scale: 1.0, turn: i < 5 ? .3 : -.3, flip: i >= 5, expr: 'neutral', look: [i < 5 ? .5 : -.5, -.6] }));
            K.character(oldTom, 1000, 1000, { time: t, scale: 1.15, expr: 'cold', talk: Math.abs(Math.sin(t * 8)) * .4, look: [.6, 0], pose: { sh: [.3, 1.8], el: [.2, .4] } }); } }); }
        else { S.sky('#2a1410', '#c8542a'); S.layer(cam, .5, () => { for (let L = 0; L < 3; L++) for (let i = 0; i < 10; i++) { const x = i * 220 - 100 + L * 70, h = (260 - L * 70) * (1 + .25 * Math.sin(t * (4 + L) + i * 1.7)), w = 120 - L * 25, sw = Math.sin(t * 5 + i + L) * 30; K.blob([[x - w, 820], [x - w * .6, 820 - h * .45], [x - w * .2 + sw * .5, 820 - h * .8], [x + sw, 820 - h], [x + w * .3 + sw * .4, 820 - h * .6], [x + w * .7, 820 - h * .3], [x + w, 820]], ['#c8381c', '#ee7a26', '#f8c45a'][L], { lift: 0, shadow: 0 }); } S.glow(960, 760, 900, 'rgba(255,140,60,A)', .5, 'screen'); });
          S.layer(cam, 1, () => { K.rect(-300, 820, 2500, 400, '#1a0c08', { lift: 0, shadow: 0, key: 'ffl' }); S.silhouette(() => { const w = seg(u, f, D); K.character(tom, lerp(700, 980, w), 1060, { time: t, scale: 1.25, turn: .3, pose: walkPose(t, 4) }); crew.slice(0, 8).forEach((p, i) => K.character(E_person(p.seed, p.o), lerp(700, 980, w) - 240 - i * 170, 1060 + (i % 2) * 20, { time: t + i, scale: 1.1 - i * .03, turn: .3, pose: walkPose(t, 4, i) })); }, 'rgba(14,6,4,.96)'); }); }
        S.label('THE QUARTERMASTER SPEAKS', 70, 106, seg(u, .2, .8) * (1 - seg(u, f - .3, f))); S.label('THE CAPTAIN LEADS INTO FIRE', 70, 106, seg(u, f + .2, f + .8), { paper: '#f0d8b8' });
      } },
    // the captain is voted out for cowardice; the crew votes for you; the gold-trimmed hat
    { id: 'vote', at: 'The captain of the Defiance is voted out', tr: 'wipe', draw(u, D, t) {
        const R = rel('The captain of the Defiance is voted out'), you = R('The crew votes for you'), age = R("You're twenty-four");
        const cam = u < you ? S.mv(u, you, { x: 300, y: 40, z: 1.3 }, { x: 240, y: 40, z: 1.35 }) : u < age ? S.mv(u - you, age - you, { x: 0, y: 40, z: 1.05 }, { x: 0, y: 20, z: 1.1 }) : S.mv(u - age, D - age, { x: 0, y: -40, z: 1.5 }, { x: 0, y: -60, z: 1.65 });
        E.deck(cam, t, { pal: 'carib', guns: false, mastX: 1760, front: () => {
          K.rect(700, 880, 520, 40, '#6a4a2c', { lift: 8, key: 'qdeck' }); K.rect(720, 920, 480, 200, '#5a3c22', { lift: 4, key: 'qdeck2' });
          const hk = seg(u, you + 1, age - .2), c = C(); K.character(u > age - .2 ? tom : { ...oldTom, hat: undefined, feather: undefined }, 960, 880, { time: t, scale: 1.2, expr: u > age ? 'smug' : 'shocked', look: [0, -.3] });
          const gone = seg(u, R('for cowardice') + .4, you); K.character(oldCap, lerp(1400, 2300, ease(gone)), 880, { time: t, scale: 1.1, turn: -.4, flip: true, expr: 'scared', look: [-.4, 0], pose: gone > 0 ? walkPose(t, 7) : { sh: [.6, .6], el: [1.2, 1.2] } });
          crew.forEach((p, i) => { const sc = .9 - (1060 - p.y) / 500, v = seg(u, you + (i % 10) * .04, you + .5 + (i % 10) * .04); K.character(E_person(p.seed, p.o), p.x + 40, p.y + 60, { time: t + i * .4, scale: sc, turn: Math.sin(i) * .3, expr: u > you ? 'grin' : 'cold', look: [u > you ? 0 : .6, -.2], pose: { sh: [lerp(.2, 2.85 + Math.sin(i) * .08, v), .2], el: [lerp(.2, .15, v), .2] } }); });
          if (u > you + .6 && u < age - .2) { c.save(); c.translate(960, lerp(200, 460, ease(hk))); c.scale(1.2, 1.2); c.rotate(Math.sin(t * 4) * .1 * (1 - hk)); K.poly([[-110, 20], [110, 20], [80, -30], [0, -50], [-80, -30]], '#2a1c14', { lift: 6, key: 'hat1' }); K.line([[-110, 18], [110, 18]], '#c9a44a', 8); c.restore(); } } });
        S.stamp('VOTED OUT  ·  COWARDICE', 1400, 260, seg(u, R('for cowardice'), R('for cowardice') + .4) * (1 - seg(u, you - .3, you)), { rot: -.06, size: 40 });
        S.label('CAPTAIN', 70, 106, seg(u, age - .3, age + .2), { size: 44 }); S.label('AGE 24  ·  A SHIP OF WAR', 70, 200, seg(u, R('and you command'), R('and you command') + .5), { size: 30 });
      } },
    // your father spent thirty years afraid of captains; ten minutes in, you understand why
    { id: 'afraid', at: 'Your father spent thirty years', tr: 'dip', draw(u, D, t) {
        const R = rel('Your father spent thirty years'), ten = R("You've been one for ten minutes");
        if (u < ten) { const cam = S.mv(u, ten, { x: 0, y: 0, z: 1.0 }, { x: 0, y: 20, z: 1.06 }); S.fill('#2a2018'); S.layer(cam, 1, () => { S.glow(960, 540, 700, 'rgba(240,200,150,A)', .2, 'screen');
            E.ghost(.7, () => K.character(CAST.father, 700, 1060, { time: t, scale: 1.4, turn: .3, expr: 'scared', look: [1, .6], headTilt: .25, pose: { sh: [.2, .2], el: [.3, .3] } }));
            S.silhouette(() => K.character(CAST.pike, 1380, 1080, { time: t, scale: 1.6, turn: -.3, flip: true, pose: { sh: [.4, 1.6], el: [.2, .3] } }), 'rgba(10,6,4,.92)'); });
          S.label('30 YEARS OF "YES, SIR"', 70, 106, seg(u, .4, 1)); }
        else { const cam = S.mv(u - ten, D - ten, { x: 0, y: 60, z: 1.25 }, { x: 0, y: 40, z: 1.4 });
          E.deck(cam, t, { pal: 'carib', guns: false, mastX: 300, front: () => { K.character(tom, 960, 1060, { time: t, scale: 1.2, expr: 'worried', look: [Math.sin(t * 1.3) * .8, 0], pose: { sh: [.3, .3], el: [.4, .4] } });
            const c = C(); for (let i = 0; i < 3; i++) { c.save(); c.fillStyle = 'rgba(160,200,230,.8)'; c.beginPath(); c.ellipse(1010 + i * 14, 560 + ((t * 80 + i * 40) % 90), 6, 10, 0, 0, 7); c.fill(); c.restore(); }
            crew.slice(0, 14).forEach((p, i) => { const x = i < 7 ? 80 + i * 110 : 1400 + (i - 7) * 110; K.character(E_person(p.seed, p.o), x, 1120 + (i % 2) * 20, { time: t + i, scale: 1.0, turn: i < 7 ? .35 : -.35, flip: i >= 7, expr: 'cold', look: [i < 7 ? 1 : -1, -.2] }); }); } });
          S.label('CAPTAIN FOR 10 MINUTES', 70, 106, seg(u, .2, .8), { size: 34 }); S.label('140 PAIRS OF EYES', 1850, 980, seg(u, 1.5, 2.1), { size: 28, align: 'right' }); }
      } },
    // a bigger ship: the French merchantman, 30 guns — renamed the Fortune; 140 men, sixteen nations
    { id: 'fortune', at: 'You take a bigger ship', tr: 'wipe', draw(u, D, t) {
        const R = rel('You take a bigger ship'), ren = R('and rename her the Fortune'), men = R('A hundred and forty men'), nat = R('English, Irish'), all = R('Everybody votes');
        if (u < men) { const cam = S.mv(u, men, { x: 200, y: -40, z: 1.0 }, { x: -40, y: 0, z: 1.15 });
          E.sky(cam, t, 'carib', { seed: 91 }); E.seaBack(cam, t, 'carib', 600);
          S.layer(cam, .85, () => { E.ship(900, 780, .85, t, { masts: 3, guns: 15, col: '#5a3a24', stripe: '#c8a040', flag: u > ren + .8 ? 'jolly' : 'france', flagAt: 'stern', name: u > ren + .8 ? 'FORTUNE' : 'LA DAUPHINE', roll: .015, seed: 30 }); });
          E.seaFront(cam, t, 'carib', 940, 1, { amp: 5 });
          S.label('A FRENCH MERCHANTMAN', 70, 106, seg(u, R('a French merchantman'), R('a French merchantman') + .5) * (1 - seg(u, ren - .3, ren))); S.label('30 GUNS', 70, 190, seg(u, R('with thirty guns'), R('with thirty guns') + .5), { size: 34 });
          S.stamp('THE FORTUNE', 1400, 300, seg(u, ren + .6, ren + 1.1), { rot: -.05, size: 56 }); }
        else if (u < all) { const cam = S.mv(u - men, all - men, { x: 0, y: 40, z: 1.08 }, { x: 0, y: 0, z: 1.0 });
          E.deck(cam, t, { pal: 'carib', guns: true, mastX: 1760, front: () => { crew.forEach((p, i) => { const sc = .9 - (1060 - p.y) / 500; K.character(E_person(p.seed + 17, p.o), p.x + 60, p.y + 60, { time: t + i * .4, scale: sc, turn: Math.sin(i) * .4, expr: ['grin', 'happy', 'sly', 'neutral'][i % 4], look: [Math.sin(i * 3) * .5, -.2] }); }); } });
          S.layer({ x: 0, y: 0, z: 1 }, 1, () => NAT.forEach((n, i) => { const k = seg(u, nat + i * .8, nat + i * .8 + .4); if (k <= 0) return; const c = C(); c.save(); c.globalAlpha = k; natFlag(150 + i * 250, 250 - 30 * (1 - k), 130, t + i, n); c.restore(); S.label(n[0], 215 + i * 250, 460, k, { size: 20, align: 'center' }); }));
          S.label('140 MEN', 70, 106, seg(u, .2, .6), { size: 36 }); S.label('16 NATIONS', 380, 106, seg(u, R('Sixteen nationalities'), R('Sixteen nationalities') + .4), { size: 36 }); }
        else { const cam = S.mv(u - all, D - all, { z: 1.0 }, { z: 1.08 }); S.fill('#d8c8a0'); S.layer(cam, 1, () => { const sl = []; for (let i = 0; i < 16; i++) sl.push([1 / 16, i % 2 ? '#c8a870' : '#a88a5a', '', 1, 0]); E.pie(960, 560, 300, seg(u, R('Everybody gets a share'), R('Everybody gets a share') + 1.5), sl); });
          S.label('EVERYBODY VOTES', 70, 106, seg(u, .1, .5), { size: 36 }); S.label('EVERYBODY GETS A SHARE', 70, 190, seg(u, R('Everybody gets a share'), R('Everybody gets a share') + .5), { size: 36 }); }
      } },
    // Quamino, quartermaster: the only one who can shout louder than you
    { id: 'quamino', at: 'Quamino is your quartermaster now', tr: 'wipe', draw(u, D, t) {
        const R = rel('Quamino is your quartermaster now'), sh = R("He's the only one who can shout"), cam = S.mv(u, D, { x: 0, y: 60, z: 1.35 }, { x: 0, y: 40, z: 1.2 });
        E.deck(cam, t, { pal: 'carib', guns: false, mastX: 1760, front: () => { const tb = u > sh && u < sh + 1.2, qb = u > sh + 1.0;
          K.character(tom, 700, 1060, { time: t, scale: 1.2, turn: .25, expr: tb ? 'shout' : qb ? 'shocked' : 'grin', talk: tb ? Math.abs(Math.sin(t * 9)) * .7 : 0, look: [.8, 0], pose: tb ? { sh: [.3, 1.5], el: [.2, 1.6] } : undefined });
          K.character(qm, 1200, 1060, { time: t, scale: 1.25 * (qb ? 1.04 : 1), turn: -.25, flip: true, expr: qb ? 'shout' : 'grin', talk: qb ? Math.abs(Math.sin(t * 10)) * .9 : 0, look: [qb ? 0 : -.8, 0], pose: qb ? { sh: [1.4, 1.4], el: [.4, .4] } : undefined });
          if (qb) { const c = C(); c.save(); c.strokeStyle = 'rgba(60,40,20,.6)'; c.lineWidth = 6; for (let i = 0; i < 4; i++) { const r = 80 + ((t * 300 + i * 60) % 240); c.beginPath(); c.arc(1180, 560, r, -.9, .9); c.stroke(); c.beginPath(); c.arc(1180, 560, r, Math.PI - .9, Math.PI + .9); c.stroke(); } c.restore(); } } });
        S.label('QUARTERMASTER QUAMINO', 70, 106, seg(u, .2, .8), { size: 34 }); S.label('LOUDER', 1850, 980, seg(u, sh + 1.2, sh + 1.6), { size: 40, align: 'right' });
      } },
    // 1720: the Guinea coast — a Royal African Company ship; gold dust and ivory, without a shot
    { id: 'guinea', at: 'In 1720, you have the year', tr: 'wipe', draw(u, D, t) {
        const R = rel('In 1720, you have the year'), off = R('Off the Guinea coast'), gold = R('carrying gold dust'), shot = R('without firing'), st = R('Your share alone');
        if (u < off) { const cam = S.mv(u, off, { x: -200, y: -100, z: 1.0 }, { x: 0, y: 0, z: 1.2 }); E.atlas(cam, t, { routes: [{ pts: [[330, 560], [700, 700], [1000, 820], [1120, 880]], k: seg(u, .5, off + .5), ship: true, flag: 'jolly' }] }); S.label('1720', 70, 106, seg(u, .2, .6), { size: 44 }); }
        else if (u < st) { const cam = S.mv(u - off, st - off, { x: 100, y: 0, z: 1.0 }, { x: -80, y: 20, z: 1.12 });
          E.sky(cam, t, 'carib', { seed: 93 }); E.seaBack(cam, t, 'carib', 600);
          S.layer(cam, .8, () => { E.ship(1300, 780, .6, t, { masts: 3, col: '#5a4a3a', flag: u > shot ? 'white' : 'union', flagAt: 'stern', name: 'R.A.C.', flip: true, roll: .012, seed: 44 }); E.ship(500, 790, .62, t, { masts: 3, guns: 15, col: '#5a3a24', stripe: '#c8a040', flag: 'jolly', name: 'FORTUNE', roll: .015, seed: 30 }); });
          E.seaFront(cam, t, 'carib', 930, 1, { amp: 5 });
          S.layer({ x: 0, y: 0, z: 1 }, 1, () => { const kg = seg(u, gold, gold + .8); if (kg > 0) { const c = C(); c.save(); c.globalAlpha = kg; E.sack(1500, 1000, .9, '#a88a5a', 'GOLD DUST'); for (let i = 0; i < 3; i++) { c.save(); c.translate(1660 + i * 40, 1000); c.rotate(-.5 + i * .1); K.poly([[0, 0], [20, -20], [50, -120], [60, -220], [40, -230], [30, -120], [0, -30]], '#f0e6cc', { lift: 5, key: 'ivory' + i, smooth: true }); c.restore(); } c.restore(); S.label('IVORY', 1720, 780, kg, { size: 24, align: 'center' }); } });
          S.label('THE GUINEA COAST', 70, 106, seg(u, .2, .7) * (1 - seg(u, R('a Royal African'), R('a Royal African') + .1)));
          S.label('ROYAL AFRICAN COMPANY', 70, 106, seg(u, R('a Royal African'), R('a Royal African') + .5) * (1 - seg(u, shot - .3, shot)), { size: 30 }); S.label('NOT A SINGLE SHOT', 70, 106, seg(u, shot + .3, shot + .8), { size: 34 }); }
        else { const cam = S.mv(u - st, D - st, { x: 0, y: 0, z: 1.05 }, { x: 0, y: 0, z: 1.0 }); E.wapping(cam, t, { front: () => {} });
          S.layer({ x: 0, y: 0, z: 1 }, 1, () => { for (let i = 0; i < 5; i++) { const k = seg(u, st + .5 + i * .3, st + .8 + i * .3); if (k > 0) S.stamp('YOURS', 250 + i * 360, 640, k, { rot: -.1 + i * .05, size: 46 }); } });
          S.label('A WHOLE STREET IN WAPPING', 70, 106, seg(u, st, st + .6), { size: 32 }); }
      } },
    // twenty ships that summer, fifty in the winter; burn the ones that fight, let go the ones that surrender
    { id: 'tally', at: 'You take twenty ships', tr: 'wipe', draw(u, D, t) {
        const R = rel('You take twenty ships'), win = R('and fifty more in the winter'), burn = R('You burn the ones'), let_ = R('You let the ones');
        if (u < burn) { const cam = S.mv(u, burn, { x: -60, y: 40, z: 1.15 }, { x: 0, y: 0, z: 1.0 }); const n = Math.round(lerp(0, 20, seg(u, .3, win - .2)) + lerp(0, 50, seg(u, win, burn - .2))), pts = [];
          const r = K.rng(99); for (let i = 0; i < 70; i++) pts.push([i < 20 ? 250 + r() * 500 : 900 + r() * 400, i < 20 ? 500 + r() * 350 : 650 + r() * 400]);
          E.atlas(cam, t, { extra: () => { pts.forEach(([x, y], i) => { if (i < n) { K.ellipse(x, y, 8, 8, '#a8241c', { lift: 2 }); } }); } });
          S.text(String(n), 1700, 250, { font: S.font(140), col: '#8a1c14' }); S.label('SHIPS TAKEN', 1700, 340, 1, { size: 26, align: 'center' });
          S.label('SUMMER', 70, 106, seg(u, .2, .6) * (1 - seg(u, win - .3, win)), { size: 34 }); S.label('WINTER', 70, 106, seg(u, win, win + .5), { size: 34 }); }
        else { const cam = S.mv(u - burn, D - burn, { z: 1.0 }, { z: 1.05 }); E.sky(cam, t, 'carib', { seed: 95 }); E.seaBack(cam, t, 'carib', 600);
          S.layer(cam, .8, () => { E.ship(520, 780, .5, t, { masts: 3, col: '#4a3424', flag: 'union', broken: true, roll: .01, seed: 50 }); const c = C(); for (let i = 0; i < 6; i++) { const h = 120 + 50 * Math.sin(t * 5 + i); K.poly([[430 + i * 30, 700], [445 + i * 30, 700 - h], [470 + i * 30, 700]], i % 2 ? '#f0a040' : '#e8642a', { lift: 0, shadow: 0, key: 'bf' + i, smooth: true }); } S.glow(500, 650, 300, 'rgba(255,140,60,A)', .5, 'screen');
            const k = seg(u, let_, D); if (u > let_ - .5) E.ship(lerp(1400, 2100, k), 780, .5, t, { masts: 3, col: '#6a4a2a', flag: 'white', flagAt: 'stern', roll: .012, seed: 51 }); });
          E.seaFront(cam, t, 'carib', 930, 1, { amp: 5 });
          S.label('FIGHT: BURN', 300, 300, seg(u, burn, burn + .5), { size: 34, align: 'center', paper: '#f0c8a8' }); S.label('SURRENDER: GO FREE', 1600, 300, seg(u, let_, let_ + .5), { size: 34, align: 'center' }); }
      } },
    // London newspapers: Captain Cole of the Fortune, "The Wapping Pirate"; children on the Thames hear it
    { id: 'paper', at: 'Your name starts to appear', tr: 'wipe', draw(u, D, t) {
        const R = rel('Your name starts to appear'), cc = R('Captain Cole of the Fortune'), nick = R('"The Wapping Pirate."'), th = R('Somewhere on the Thames');
        if (u < th) { const cam = S.mv(u, th, { x: 0, y: -160, z: 1.15 }, { x: 0, y: 60, z: 1.3 }); S.fill('#3a2a1c'); S.layer(cam, 1, () => { paper(960, 540, 1.0, seg(u, cc - 1.2, cc + .8), { nick: seg(u, nick, nick + .5) }); }); }
        else { const cam = S.mv(u - th, D - th, { x: -60, y: 20, z: 1.1 }, { x: 60, y: 20, z: 1.2 });
          E.thames(cam, t, { pal: 'thames', tide: .2, stairsX: 240, front: () => {
            K.character(reader, 620, 1010, { time: t, scale: 1.1, turn: .3, expr: 'happy', talk: Math.abs(Math.sin(t * 8)) * .4, look: [.3, .4], pose: { sh: [1.2, 1.2], el: [1.4, 1.4] }, hold: [() => K.rect(-60, -80, 120, 160, '#ece4cc', { lift: 4, key: 'rpap' }), null] });
            kids.forEach((ch, i) => K.character(ch, 900 + i * 170, 1000 + (i % 2) * 14, { time: t + i, scale: ch.scale || .75, turn: -.3, flip: true, expr: i === 0 ? 'shocked' : 'happy', look: [-1, -.3] })); } });
          S.label('THE THAMES  ·  WAPPING', 70, 106, seg(u, .2, .8)); S.label("CHILDREN WHO CAN'T READ", 70, 190, seg(u, R("children who can't read"), R("children who can't read") + .5), { size: 28 }); }
      } },
    // a night off Africa: "A merry life and a short one." Quamino doesn't laugh.
    { id: 'night', at: 'One night, far off the African coast', tr: 'dip', grade: { vig: 'rgba(4,6,14,.6)' }, draw(u, D, t) {
        const R = rel('One night, far off the African coast'), merry = R('"A merry life and a short one."'), dl = R("Quamino doesn't laugh."), q1 = R('"For you, the short one is a choice,"'), q2 = R('"For me, it was decided'), no = R("You don't have an answer"), pour = R('You pour him another drink');
        const tt = S.T('One night, far off the African coast') - .15 + u, qtalk = Math.max(S.talk(tt, '"For you, the short one is a choice,"'), S.talk(tt, '"For me, it was decided when I was born."')), ttalk = S.talk(tt, '"A merry life and a short one."');
        const cam = u < merry ? S.mv(u, merry, { x: 0, y: -60, z: 1.0 }, { x: 0, y: 40, z: 1.15 }) : u < q1 ? S.mv(u - merry, q1 - merry, { x: -160, y: 60, z: 1.35 }, { x: -140, y: 60, z: 1.4 }) : u < no ? S.mv(u - q1, no - q1, { x: 160, y: 40, z: 1.45 }, { x: 180, y: 40, z: 1.55 }) : S.mv(u - no, D - no, { x: 0, y: 60, z: 1.3 }, { x: 0, y: 30, z: 1.15 });
        E.deck(cam, t, { pal: 'night', guns: false, props: false, mastX: 1700, roll: .006, front: () => {
          K.rect(840, 960, 240, 100, '#4a3424', { lift: 6, key: 'nbar' }); E.barrel(960, 960, .7);
          K.character(tom, 720, 1080, { time: t, scale: 1.15, turn: .35, expr: u > no ? 'sad' : u > dl ? 'worried' : u > merry - 1 ? 'grin' : 'warm', talk: ttalk, look: [u > no && u < pour ? .3 : 1, u > no && u < pour ? .5 : 0], pose: u > pour ? { legs: 'sit', sh: [.3, 1.2], el: [-1.2, -.2] } : { legs: 'sit', sh: [.3, .5], el: [-1.2, -1.3] }, hold: [null, () => K.poly([[-10, 0], [10, 0], [8, -60], [-8, -60]], '#2a4a2a', { lift: 3, key: 'nbot' })] });
          K.character(qm, 1200, 1080, { time: t, scale: 1.15, turn: -.35, flip: true, expr: u > q2 + 1 ? 'sad' : u > dl ? 'cold' : 'warm', talk: qtalk, look: [-1, 0], pose: { legs: 'sit', sh: [.5, .3], el: [-1.3, -1.2] }, hold: [() => K.rect(-14, -34, 28, 34, '#8a8a7a', { lift: 3, key: 'qcup' }), null] });
          if (false) { const k = seg(u, pour + .3, pour + 2); const c = C(); c.save(); c.strokeStyle = 'rgba(150,90,40,.8)'; c.lineWidth = 5; c.beginPath(); c.moveTo(1000, 860); c.quadraticCurveTo(1060, 880 + k * 10, 1100, 940); c.stroke(); c.restore(); } } });
        S.layer({ x: 0, y: 0, z: 1 }, 1, () => { S.text('a merry life', 960, 200, { font: S.font(72, 'italic'), col: '#f0e0c0', alpha: seg(u, merry + .2, merry + .8) * (1 - seg(u, dl - .3, dl)) }); S.text('and a short one', 960, 290, { font: S.font(72, 'italic'), col: '#e0b090', alpha: seg(u, merry + 1, merry + 1.6) * (1 - seg(u, dl - .3, dl)) });
          S.text('for you, a choice', 960, 200, { font: S.font(60, 'italic'), col: '#f0e0c0', alpha: seg(u, q1 + 1, q1 + 1.6) * (1 - seg(u, no - .5, no)) }); S.text('for me, decided when I was born', 960, 290, { font: S.font(56, 'italic'), col: '#e0b090', alpha: seg(u, q2 + 1.2, q2 + 1.8) * (1 - seg(u, no - .5, no)) }); });
        S.label('OFF THE AFRICAN COAST', 70, 106, seg(u, .3, .9) * (1 - seg(u, merry - .5, merry)));
      } },
  ];
})();
