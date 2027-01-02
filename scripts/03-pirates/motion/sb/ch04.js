// CHAPTER IV — THE PEACE (1713–1715)
(function () {
  const T = S.T, C = () => K.ctx(), clamp = E.clamp;
  const rel = at => ph => T(ph) - T(at) + .15;
  const walkPose = (t, sp = 6, ph = 0) => ({ legs: 'walk', phase: t * sp + ph, sh: [Math.sin(t * sp + ph) * .3, -Math.sin(t * sp + ph) * .3], el: [.2, .2] });
  const dips = [E.diplomat(4101, '#4a2a3a'), E.diplomat(4102, '#2a3a5a'), E.diplomat(4103, '#5a4a2a'), E.diplomat(4104, '#3a4a3a')];
  const idle = E.rows(4200, 3, 9, 1060, { x0: -40, dx: 230, dy: 50, kinds: ['sailor'] });
  const sitP = { legs: 'sit', sh: [.5, .6], el: [1.1, 1.0] };
  window.SB = [
    { id: 'card', t0: 0, grade: { vig: 'rgba(20,10,4,.6)' }, draw(u, D, t) {
        E.logCard(u, t, { num: 'IV', title: 'The Peace', year: '1713', place: 'London', rank: 'Able Seaman', oldRank: 'Privateer', history: [['1705', 'Wapping', 'Mudlark'], ['1708', 'the Hannah', 'Boy'], ['1711', 'the Dragon', 'Privateer']], sub: 'Age seventeen  ·  Able seaman', remark: 'no war, no work' });
      } },
    // privateer fights for the King; the able seaman learns what the King thinks of him
    { id: 'king', at: 'A privateer fights', tr: 'wipe', draw(u, D, t) {
        const R = rel('A privateer fights'), ab = R('An able seaman finds out'), stop = R('when the fighting stops'), cam = S.mv(u, D, { x: 0, y: -40, z: 1.02 }, { x: 0, y: 30, z: 1.14 });
        S.fill('#c8b896'); S.layer(cam, 1, () => { const lift = ease(seg(u, stop, stop + 1.2)); E.crown(960, lerp(260, -200, lift), 1.3);
          K.character(CAST.tom17, 960, 1050, { time: t, scale: 1.35, expr: u > stop ? 'worried' : u > ab ? 'neutral' : 'happy', look: [0, u > stop ? -1 : -.8], turn: .1, pose: u < ab ? { sh: [.2, 2.6], el: [.2, .4] } : undefined,
            hold: u < ab ? [null, () => { K.rect(-4, -120, 10, 130, '#5a4a3a', { lift: 2, key: 'cutl' }); K.poly([[-6, -120], [6, -120], [20, -300], [0, -330]], '#c8ccd0', { lift: 3, key: 'cutb' }); }] : null }); });
        S.label('PRIVATEER', 80, 106, seg(u, .2, .8) * (1 - seg(u, ab - .3, ab))); S.label('ABLE SEAMAN', 80, 106, seg(u, ab, ab + .6));
        S.label('…AND WHEN THE FIGHTING STOPS', 1850, 980, seg(u, stop, stop + .6), { align: 'right', size: 30 });
      } },
    // Utrecht: the diplomats sign; the letters are cancelled
    { id: 'utrecht', at: 'In 1713, in a Dutch town', tr: 'wipe', draw(u, D, t) {
        const R = rel('In 1713, in a Dutch town'), sign = R('the diplomats sign'), over = R('The war is over'), canc = R('The letters of marque are cancelled');
        const cam = u < canc ? S.mv(u, canc, { x: -160, y: -60, z: 1.0 }, { x: 80, y: 40, z: 1.18 }) : S.mv(u - canc, D - canc, { x: 0, y: 40, z: 1.22 }, { x: 0, y: 60, z: 1.3 });
        if (u < canc) E.hall(cam, t, { behind: () => dips.forEach((d, i) => K.character(d, 420 + i * 360, 840, { time: t + i, scale: 1.05, turn: (1.5 - i) * .2, expr: u > over ? 'smug' : 'neutral', look: [(1.5 - i) * .4, .5], pose: { sh: [.5, i === 1 ? .9 : .6], el: [1.2, i === 1 ? 1.6 : 1.1] } })),
          front: () => { K.rect(700, 760, 420, 60, '#eadcb8', { lift: 3, key: 'treaty' }); const kq = seg(u, sign, sign + 1.8); if (kq > 0) { E.inkWrite('Pax', 860, 790, kq, 40); E.quill(lerp(840, 980, kq), 760, .8); } } });
        else { S.fill('#2a1c14'); S.layer(cam, 1, () => { const k = seg(u, canc + .2, canc + 1.2), c = C();
            for (const side of [-1, 1]) { c.save(); c.translate(960 + side * k * 160, 540 + k * k * 200); c.rotate(side * k * .25); c.beginPath(); const pts = [[-300, -380], [300, -380], [300, 380], [-300, 380]].map(([x, y]) => [side < 0 ? Math.min(x, 0 + Math.sin(y * .05) * 14) : Math.max(x, Math.sin(y * .05) * 14), y]); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.clip();
              K.rect(-300, -380, 600, 760, '#eee0bc', { lift: 8, key: 'lmq' }); S.text('LETTER OF MARQUE', 0, -280, { font: S.font(44), col: '#3a2010' }); E.seal(0, 220, .8, 1); c.restore(); }
            S.stamp('CANCELLED', 960, 520, seg(u, canc, canc + .4), { rot: -.12 }); }); }
        S.label('UTRECHT  ·  1713', 70, 106, seg(u, .3, 1.0) * (1 - seg(u, canc - .3, canc)));
        S.label('THE WAR IS OVER', 1850, 980, seg(u, over, over + .5) * (1 - seg(u, canc - .3, canc)), { align: 'right', size: 36 });
      } },
    // overnight, tens of thousands: the Navy 50,000 → 13,000
    { id: 'navy', at: 'And overnight', tr: 'wipe', grade: { vig: 'rgba(20,10,4,.5)' }, draw(u, D, t) {
        const R = rel('And overnight'), nv = R('The Royal Navy goes'), to13 = R('to thirteen thousand'), home = R('The privateers are sent home');
        const cam = S.mv(u, D, { x: 0, y: 0, z: 1.0 }, { x: 0, y: 40, z: 1.08 });
        S.fill('#d8c8a0'); S.layer(cam, 1, () => { const N = 50, gone = Math.floor(37 * seg(u, to13 - .3, to13 + 2.2));
          for (let i = 0; i < N; i++) { const col = i % 10, row = Math.floor(i / 10), x = 380 + col * 120, y = 380 + row * 120, fall = i >= N - gone ? seg(u, to13 - .3 + (N - 1 - i) * .06, to13 + .5 + (N - 1 - i) * .06) : 0;
            const c = C(); c.save(); c.translate(x + fall * 40, y + fall * fall * 700); c.rotate(fall * 1.5); c.globalAlpha = 1 - fall * .6; K.ellipse(0, -30, 16, 16, '#2a3a5a', { lift: 2 }); K.poly([[-18, -12], [18, -12], [14, 40], [-14, 40]], '#2a3a5a', { lift: 2, key: 'navym' }); c.restore(); }
          const num = Math.round(lerp(50000, 13000, seg(u, to13 - .3, to13 + 2.2)) / 1000); S.text(`${num},000`, 960, 220, { font: S.font(110), col: '#2a3a5a', alpha: seg(u, nv, nv + .5) });
          S.text('ROYAL NAVY', 960, 120, { font: S.font(40), col: '#4a3020', alpha: seg(u, nv, nv + .5) }); });
        S.label('TENS OF THOUSANDS · NOTHING TO DO', 960, 1000, seg(u, .3, 1.0) * (1 - seg(u, nv - .3, nv)), { align: 'center', size: 30 });
        S.label('PRIVATEERS: SENT HOME', 960, 1000, seg(u, home, home + .5), { align: 'center', size: 32 });
      } },
    // the docks fill up with idle men; wages halve
    { id: 'docks', at: 'The docks of London', tr: 'wipe', draw(u, D, t) {
        const R = rel('The docks of London'), wg = R('During the war'), w25 = R("you're lucky to get");
        const cam = u < wg ? S.mv(u, wg, { x: -200, y: 0, z: 1.0 }, { x: 160, y: 40, z: 1.12 }) : S.mv(u - wg, D - wg, { x: 160, y: 40, z: 1.12 }, { x: 260, y: 80, z: 1.2 });
        E.wapping(cam, t, { front: () => { idle.forEach((p, i) => K.character(E_person(p.seed, p.o), p.x, p.y, { time: t + i * .3, scale: .95 - (1060 - p.y) / 600, turn: Math.sin(i) * .4, expr: ['tired', 'sad', 'neutral', 'worried'][i % 4], look: [Math.sin(i * 3) * .6, .2], pose: i % 3 === 0 ? sitP : undefined }));
            K.character(CAST.tom17, 1200, 1080, { time: t, scale: 1.1, turn: -.2, expr: u > w25 ? 'worried' : 'tired', look: [-.4, 0] }); } });
        ['LONDON', 'BRISTOL', 'KINGSTON'].forEach((w, i) => S.label(w, 80 + i * 250, 106, seg(u, R(['The docks of London', 'Bristol', 'and Kingston'][i]), R(['The docks of London', 'Bristol', 'and Kingston'][i]) + .5) * (1 - seg(u, wg - .3, wg)), { size: 30 }));
        S.label('ONE TRADE  ·  NOBODY PAYS FOR IT', 1850, 980, seg(u, R('who know one trade'), R('who know one trade') + .6) * (1 - seg(u, wg - .3, wg)), { align: 'right', size: 28 });
        if (u > wg) { const c = C(); const a = seg(u, wg, wg + .5), k = seg(u, w25, w25 + 1); c.save(); c.fillStyle = `rgba(230,220,190,${.92 * a})`; c.fillRect(1240, 160, 600, 300); c.restore();
          S.text('1712  ·  50s. a month', 1540, 250, { font: S.font(44), col: '#3a2010', alpha: a }); const s = lerp(1, .5, k); S.text(`1715  ·  ${Math.round(lerp(50, 25, k))}s.`, 1540, 370, { font: S.font(56 * (0.7 + .3 * s)), col: '#8a1c14', alpha: seg(u, w25, w25 + .4) }); }
      } },
    // Ned joins the Navy; the tavern in Wapping
    { id: 'ned', at: 'Ned Barlow takes the safe road', tr: 'wipe', draw(u, D, t) {
        const R = rel('Ned Barlow takes the safe road'), q = R('"It\'s steady, Tom,"'), dad = R('He sounds exactly like');
        const talk = S.talk(S.T('Ned Barlow takes the safe road') - .15 + u, '"It\'s steady, Tom," he tells you in a tavern in Wapping. "Head down. They feed you. You live."');
        const cam = u < q ? S.mv(u, q, { x: -200, y: 0, z: 1.05 }, { x: 0, y: 20, z: 1.12 }) : u < dad ? S.mv(u - q, dad - q, { x: -220, y: 60, z: 1.45 }, { x: -200, y: 60, z: 1.55 }) : S.mv(u - dad, D - dad, { x: -200, y: 60, z: 1.55 }, { x: -60, y: 40, z: 1.3 });
        E.tavern(cam, t, { behind: () => { const kd = seg(u, dad - .2, dad + 1.2) * (1 - seg(u, D - 1, D)); if (kd > 0) E.ghost(kd * .45, () => K.character(CAST.father, 560, 830, { time: t, scale: 1.2, turn: .3, expr: 'tired', look: [.6, .2] })); },
          front: () => { K.character(CAST.ned17, 700, 1000, { time: t, scale: 1.2, turn: .35, expr: u > q ? 'warm' : 'happy', talk, look: [.9, 0], pose: sitP });
            K.character(CAST.tom17, 1220, 1000, { time: t, scale: 1.2, turn: -.35, flip: true, expr: u > dad ? 'cold' : 'neutral', look: [-.9, 0], pose: sitP }); } });
        S.label('THE ROYAL NAVY  ·  VOLUNTEER', 70, 106, seg(u, R('He joins the Royal Navy'), R('He joins the Royal Navy') + .6) * (1 - seg(u, q - .3, q)));
        S.label('1 SHILLING BONUS  ·  A BLUE JACKET', 70, 190, seg(u, R('with a shilling bonus'), R('with a shilling bonus') + .6) * (1 - seg(u, q - .3, q)), { size: 28 });
      } },
    // back to merchant ships: able seaman, cheaper men waiting on the dock
    { id: 'able', at: 'You go back to merchant ships', tr: 'wipe', draw(u, D, t) {
        const R = rel('You go back to merchant ships'), cap = R('And you sail under captains'), half = R('for half the money');
        const cam = u < cap ? S.mv(u, cap, { x: -100, y: -40, z: 1.0 }, { x: 60, y: 0, z: 1.1 }) : S.mv(u - cap, D - cap, { x: 60, y: 0, z: 1.1 }, { x: 200, y: 40, z: 1.2 });
        E.deck(cam, t, { pal: 'atlantic', mastX: 1100, front: () => {
          K.character(CAST.tom17, 700, 1060, { time: t, scale: 1.15, turn: .3, expr: u > cap ? 'worried' : 'neutral', look: [.6, -.3], pose: { sh: [.5, .5], el: [1.7, 1.7] } });
          if (u > cap) { K.character(CAST.merchCap, 1500, 1060, { time: t, scale: 1.15, turn: -.4, flip: true, expr: 'smug', look: [-1, 0], pose: { sh: [.3, 1.2], el: [.2, 1.6] } });
            const k = seg(u, half - 1.5, half + .5); if (k > 0) E.ghost(k * .6, () => idle.slice(0, 6).forEach((p, i) => K.character(E_person(p.seed, p.o), 100 + i * 60, 1060, { time: t + i, scale: .9, turn: .3, expr: 'happy', look: [.5, 0] }))); } } });
        S.label('ABLE SEAMAN', 70, 106, seg(u, R('An able seaman now'), R('An able seaman now') + .6) * (1 - seg(u, cap - .3, cap)));
        S.label('EVERYTHING  ·  EXCEPT GIVE ORDERS', 70, 190, seg(u, R('except give orders'), R('except give orders') + .6) * (1 - seg(u, cap - .3, cap)), { size: 28 });
        S.label('HALF THE MONEY', 70, 106, seg(u, half, half + .5), { paper: '#e8c8b0' });
      } },
    // worse: rum stopped, biscuit sold, the cat
    { id: 'worse', at: 'The food gets worse', tr: 'wipe', grade: { vig: 'rgba(20,10,4,.55)' }, draw(u, D, t) {
        const R = rel('The food gets worse'), ev = [R('The food gets worse'), R('The voyages get longer'), R('The floggings get easier'), R('One captain stops the rum'), R("Another sells the crew's biscuit"), R('and tells them to fish')];
        const cam = S.mv(u, D, { x: 0, y: 0, z: 1.0 }, { x: 0, y: 30, z: 1.08 });
        S.fill('#d8c8a0'); S.layer(cam, 1, () => { const c = C(); const cards = [['FOOD', '#8a6a4a'], ['VOYAGES', '#4a6a8a'], ['FLOGGINGS', '#8a2a22'], ['RUM', '#6a3a1a'], ['BISCUIT', '#a88a5a'], ['FISH', '#3a6a7a']];
          cards.forEach(([w, col], i) => { const k = seg(u, ev[i] - .1, ev[i] + .4); if (k <= 0) return; const x = 340 + (i % 3) * 620, y = 330 + Math.floor(i / 3) * 420; c.save(); c.translate(x, y - (1 - ease(k)) * 60); c.globalAlpha = k; c.rotate((i % 2 - .5) * .06);
            K.rect(-260, -170, 520, 340, '#efe4c8', { lift: 8, key: 'wc' + i }); S.text(w, 0, -100, { font: S.font(46), col });
            if (i === 0) { K.ellipse(-60, 40, 70, 40, '#6a3a2a', { lift: 4 }); K.ellipse(60, 40, 50, 50, '#b89a60', { lift: 4 }); K.line([[-120, 20], [120, 80]], 'rgba(60,80,40,.6)', 6); }
            if (i === 1) { K.line([[-200, 60], [200, 60]], '#4a6a8a', 6); for (let j = 0; j < 5; j++) K.ellipse(-200 + j * 100, 60, 8, 8, '#4a6a8a', { lift: 0 }); S.text('→ → →', 0, 130, { font: S.font(36), col: '#4a6a8a' }); }
            if (i === 2) { K.rect(-6, -40, 12, 60, '#5a3a22', { lift: 3, key: 'wcat' }); for (let j = 0; j < 9; j++) K.line([[0, 20], [-60 + j * 15, 130 + (j % 3) * 10]], '#3a2a1c', 3); }
            if (i === 3) { K.rect(-50, -30, 100, 130, '#6a4a2a', { lift: 5, key: 'wcask' }); K.line([[-120, -40], [120, 110]], '#9a1c14', 10); }
            if (i === 4) { K.ellipse(0, 40, 80, 70, '#c8a870', { lift: 5 }); S.text('£', 110, 0, { font: S.font(60), col: '#5a3a10' }); S.text('BARBADOS', 0, 140, { font: S.font(24, 'type'), col: '#5a4a3a' }); }
            if (i === 5) { K.line([[-120, -40], [60, 120]], '#5a4a3a', 4); c.save(); c.translate(70, 120 + Math.sin(t * 5) * 6); K.blob([[-40, 0], [0, -16], [40, 0], [0, 16]], '#8aa0a8', { lift: 3 }); K.poly([[36, 0], [60, -16], [60, 16]], '#8aa0a8', { lift: 3, key: 'fishtail' }); c.restore(); }
            c.restore(); }); });
      } },
    // the Prosperity: the water runs short; the captain keeps his wine
    { id: 'water', at: 'In 1715, on the Prosperity', tr: 'wipe', draw(u, D, t) {
        const R = rel('In 1715, on the Prosperity'), wine = R('The captain keeps his wine'), ask = R('A man named Sam Hatch'), hit = R('The captain breaks his jaw');
        const sh = u - hit - 1.1, shake = sh > 0 && sh < .5 ? (1 - sh / .5) * 16 : 0;
        const base = u < wine ? S.mv(u, wine, { x: -100, y: 60, z: 1.2 }, { x: 0, y: 60, z: 1.3 }) : u < ask ? S.mv(u - wine, ask - wine, { x: 360, y: -40, z: 1.4 }, { x: 380, y: -20, z: 1.5 }) : S.mv(u - ask, D - ask, { x: 0, y: 0, z: 1.05 }, { x: 60, y: 20, z: 1.15 });
        const cam = { ...base, x: base.x + Math.sin(t * 61) * shake, y: base.y + Math.cos(t * 47) * shake };
        E.deck(cam, t, { pal: 'atlantic', mastX: 1400, guns: false, props: false, front: () => {
          const c = C(); E.barrel(380, 1000, 1.4, { col: '#6a4a2a' }); S.text('WATER', 380, 860, { font: S.font(30, 'type'), col: '#f0e0c0' });
          const lvl = u < wine ? lerp(.5, .08, seg(u, R('the water runs short') - .5, R('the water runs short') + 1.2)) : .08; S.label(`${Math.round(lvl * 100)}%`, 380, 700, u < ask ? seg(u, R('the water runs short') - .5, R('the water runs short')) : 0, { size: 30, align: 'center' });
          K.rect(1000, 880, 300, 24, '#6a4a30', { lift: 5, key: 'wtab' }); c.save(); c.translate(1090, 830); K.poly([[-14, 0], [14, 0], [10, 50], [-10, 50]], '#2a4a2a', { lift: 3, key: 'wbott' }); K.rect(-6, -40, 12, 44, '#2a4a2a', { lift: 2, key: 'wneck' }); c.restore();
          c.save(); c.translate(1190, 850); K.poly([[-20, -30], [20, -30], [4, 10], [-4, 10]], '#d8d0e0', { lift: 3, key: 'wglass' }); K.poly([[-16, -26], [16, -26], [3, 0], [-3, 0]], '#7a1a2a', { lift: 0, shadow: 0, key: 'wwine' }); c.restore();
          const swing = seg(u, hit + .6, hit + 1.1);
          K.character(CAST.merchCap, 1300, 1060, { time: t, scale: 1.2, turn: -.35, flip: true, expr: u > ask ? 'furious' : 'smug', look: [-1, 0], pose: u > hit ? { sh: [.3, lerp(2.6, .8, swing)], el: [.2, lerp(1.2, .1, swing)] } : { sh: [.3, .9], el: [.2, 1.5] },
            hold: u > hit ? [null, () => K.poly([[-8, 0], [8, 0], [40, 150], [-40, 150]], '#b8a060', { lift: 4, key: 'trumpet' })] : [null, () => K.poly([[-16, -30], [16, -30], [4, 10], [-4, 10]], '#d8d0e0', { lift: 3, key: 'wgl2' })] });
          if (u > ask - .5) { const fall = seg(u, hit + 1.05, hit + 1.6); K.character(CAST.sam, lerp(820, 760, fall), 1060 + fall * 40, { time: t, scale: 1.15, turn: .35, headTilt: -fall * .6, expr: fall > 0 ? 'shocked' : 'worried', look: [1, fall > 0 ? -.5 : 0], pose: fall > 0 ? { sh: [1.6, 1.2], el: [1.4, 1.0], lean: -fall * .3 } : { sh: [.4, 1.3], el: [.3, .6] }, hold: fall > 0 ? null : [null, () => K.poly([[-24, 0], [24, 0], [18, 50], [-18, 50]], '#8a7050', { lift: 3, key: 'cup' })] }); }
          K.character(CAST.tom17, 180, 1080, { time: t, scale: 1.1, turn: .4, expr: u > hit + 1 ? 'shocked' : 'worried', look: [1, 0] }); } });
        const fl = seg(u, hit + 1.05, hit + 1.15) * (1 - seg(u, hit + 1.15, hit + 1.5)); if (fl > 0) S.fill(`rgba(255,250,240,${fl * .8})`);
        S.label('THE PROSPERITY  ·  BRISTOL  ·  1715', 70, 106, seg(u, .3, 1.0) * (1 - seg(u, ask - .3, ask)));
        S.label('SAM HATCH', 70, 106, seg(u, ask + .4, ask + 1.0) * (1 - seg(u, hit - .3, hit))); S.label('"POLITELY"', 70, 190, seg(u, R('asks, politely'), R('asks, politely') + .5) * (1 - seg(u, hit - .3, hit)), { size: 28 });
      } },
    // the forecastle at night: "Account." Nobody answers. Nobody tells the captain.
    { id: 'account', at: 'That night, in the dark', tr: 'dip', grade: { vig: 'rgba(0,0,0,.6)' }, draw(u, D, t) {
        const R = rel('That night, in the dark'), wh = R('"Account."'), none = R('Nobody answers'), cap = R('But nobody tells');
        const cam = u < wh ? S.mv(u, wh, { x: 0, y: 0, z: 1.0 }, { x: 100, y: 40, z: 1.2 }) : S.mv(u - wh, D - wh, { x: 100, y: 40, z: 1.2 }, { x: -100, y: 60, z: 1.3 });
        E.forecastle(cam, t, { front: () => { const ke = seg(u, wh + .2, none + 1.4); [[300, 560], [700, 640], [1050, 520], [1500, 600], [1780, 700], [520, 820], [1250, 800]].forEach(([x, y], i) => E.eyes(x, y, 1.1, t, clamp(ke * 7 - i), (i % 2 ? -1 : 1) * (u > cap ? 0 : .6), i));
          const c = C(); c.save(); c.translate(960, 700); c.scale(1.6, 1.6); K.head(CAST.tom17, u > cap ? K.EXPR.sly : K.EXPR.worried, { time: t, turn: -.1, look: [u > wh ? -.6 : 0, 0] }); c.restore(); S.glow(960, 700, 400, 'rgba(150,170,210,A)', .25, 'screen'); } });
        const kw = seg(u, wh, wh + .4) * (1 - seg(u, wh + 1.6, wh + 2.2)); if (kw > 0) S.text('account', 960, 260, { font: S.font(80, 'italic'), col: '#d8dce8', alpha: kw * .85 });
        S.label('NOBODY ANSWERS', 960, 1000, seg(u, none, none + .5) * (1 - seg(u, cap - .3, cap)), { align: 'center', size: 30 });
        S.label('NOBODY TELLS THE CAPTAIN', 960, 1000, seg(u, cap + .3, cap + .9), { align: 'center', size: 30 });
      } },
  ];
})();
