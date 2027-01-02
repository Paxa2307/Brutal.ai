// CHAPTER XI — THE TRIAL (1722)
(function () {
  const T = S.T, C = () => K.ctx(), clamp = E.clamp;
  const rel = at => ph => T(ph) - T(at) + .15;
  const walkPose = (t, sp = 6, ph = 0) => ({ legs: 'walk', phase: t * sp + ph, sh: [Math.sin(t * sp + ph) * .3, -Math.sin(t * sp + ph) * .3], el: [.2, .2] });
  const cap = CAST.tom24, pris = CAST.tom26, ned = CAST.ned25, judge = CAST.judge, clerk = CAST.clerk, qm = CAST.quamino;
  const crew = E.rows(11100, 2, 9, 1060, { x0: -40, dx: 230, dy: 60, kinds: ['pirate'] });
  const swift = (x, y, sc, t, o = {}) => E.ship(x, y, sc, t, { masts: 3, guns: 20, col: '#1c1e26', stripe: '#c8a040', flag: 'navy', flagAt: 'stern', name: 'SWIFT', roll: .01, seed: 66, ...o });
  const fortune = (x, y, sc, t, o = {}) => E.ship(x, y, sc, t, { masts: 3, guns: 15, col: '#5a3a24', stripe: '#c8a040', flag: 'jolly', name: 'FORTUNE', roll: .015, seed: 30, ...o });
  const gentry = i => ({ ...E.diplomat(11200 + i, ['#2a2a3a', '#3a2a2a', '#2a3a3a'][i % 3]) });
  window.SB = [
    { id: 'card', t0: 0, grade: { vig: 'rgba(20,10,4,.6)' }, draw(u, D, t) {
        E.logCard(u, t, { num: 'XI', title: 'The Trial', year: '1722', place: 'the Old Bailey', rank: 'Prisoner', oldRank: 'Captain', history: [['1705', 'Wapping', 'Mudlark'], ['1708', 'the Hannah', 'Boy'], ['1711', 'the Dragon', 'Privateer'], ['1713', 'merchant ships', 'Able Seaman'], ['1716', 'the Defiance', 'Pirate'], ['1717', 'Nassau', 'Gunner'], ['1718', 'the Defiance', 'Quartermaster'], ['1720', 'the Fortune', 'Captain']], sub: 'Age twenty-six  ·  Prisoner', remark: 'taken' });
      } },
    // a captain on his quarterdeck / a prisoner where the court tells him
    { id: 'stand', at: 'A captain stands on his quarterdeck', tr: 'wipe', draw(u, D, t) {
        const R = rel('A captain stands on his quarterdeck'), p = R('A prisoner stands');
        if (u < p) { const cam = S.mv(u, p, { x: 0, y: 40, z: 1.2 }, { x: 0, y: 20, z: 1.28 }); E.deck(cam, t, { pal: 'carib', guns: false, mastX: 1760, front: () => K.character(cap, 960, 1060, { time: t, scale: 1.25, expr: 'smug', look: [.4, -.2], pose: { sh: [.4, .4], el: [1.7, 1.7] } }) }); S.label('THE QUARTERDECK', 70, 106, seg(u, .2, .8)); }
        else { const cam = S.mv(u - p, D - p, { x: 700, y: 40, z: 1.5 }, { x: 720, y: 40, z: 1.6 }); E.court(cam, t, { dock: () => K.character(pris, 1760, 1060, { time: t, scale: 1.1, turn: -.3, flip: true, expr: 'tired', look: [-1, -.2] }) }); S.label('THE DOCK', 70, 106, seg(u, .2, .8)); }
      } },
    // February 1722: at anchor off Hispaniola; half the crew drunk; wrong wind; stuck cable
    { id: 'bay', at: 'In February 1722', tr: 'wipe', draw(u, D, t) {
        const R = rel('In February 1722'), drunk = R('Half your crew is drunk'), wind = R('The wind is wrong'), cable = R('The anchor cable is stuck');
        if (u < drunk) { const cam = S.mv(u, drunk, { x: -200, y: -40, z: 1.0 }, { x: 60, y: 0, z: 1.1 }); E.sky(cam, t, 'carib', { seed: 111 }); E.seaBack(cam, t, 'carib', 620);
          S.layer(cam, .5, () => { K.blob([[-300, 640], [200, 440], [600, 520], [1000, 600], [1400, 470], [1900, 560], [2400, 640]], '#3a6a3a', { lift: 4 }); E.palm(300, 600, .5, t, 1); E.palm(1500, 580, .45, t, 3); });
          S.layer(cam, .8, () => { fortune(960, 800, .55, t, { furl: 1, roll: .006 }); }); E.seaFront(cam, t, 'carib', 940, 1, { amp: 4 });
          S.label('HISPANIOLA  ·  FEBRUARY 1722', 70, 106, seg(u, .2, .8)); S.label('AT ANCHOR', 70, 190, seg(u, R('at anchor'), R('at anchor') + .5), { size: 30 }); }
        else { const cam = S.mv(u - drunk, D - drunk, { x: 0, y: 40, z: 1.08 }, { x: 80, y: 30, z: 1.2 });
          E.deck(cam, t, { pal: 'carib', guns: false, mastX: 1760, front: () => {
            crew.slice(9).forEach((p, i) => { const sway = Math.sin(t * 1.7 + i) * .12; K.character(E_person(p.seed, p.o), 80 + i * 220, 1080, { time: t + i, scale: 1.0, turn: sway * 3, expr: i % 3 ? 'happy' : 'tired', headTilt: sway * 2, look: [Math.sin(t + i), .2], pose: { sh: [.4, 2.2 + sway * 3], el: [.3, 1.8], lean: sway }, hold: [null, () => K.poly([[-10, 0], [10, 0], [8, -60], [-8, -60]], '#2a4a2a', { lift: 3, key: 'db' + i })] }); });
            if (u > cable) { const c = C(); c.save(); c.translate(1500, 1000); K.ellipse(0, -60, 70, 90, '#5a4026', { lift: 6 }); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.sin(t * 20) * .02; K.line([[0, -60], [Math.cos(a) * 160, -60 + Math.sin(a) * 60]], '#6a4a2c', 14); } c.restore(); K.character(E_person(11301, { kind: 'pirate' }), 1380, 1080, { time: t, scale: 1.0, turn: .4, expr: 'furious', look: [1, 0], pose: { sh: [1.5, 1.5], el: [.3, .3], lean: .3 } }); } } });
          S.label('HALF THE CREW: DRUNK', 70, 106, seg(u, .2, .8) * (1 - seg(u, wind - .3, wind)), { size: 32 }); S.label('THE WIND IS WRONG', 70, 106, seg(u, wind, wind + .5) * (1 - seg(u, cable - .3, cable)), { size: 32 }); S.label('THE CABLE IS STUCK', 70, 106, seg(u, cable, cable + .5), { size: 32 }); }
      } },
    // run! The Swift comes alongside: a full broadside at a few yards; the mainmast goes
    { id: 'broadside', at: 'You give the order to run', tr: 'wipe', draw(u, D, t) {
        const R = rel('You give the order to run'), sw = R('The Swift comes alongside'), fire = T('fires a full broadside') + .2, mm = R('The mainmast goes over'), tw = R('Twelve of your men');
        if (u < tw) { const f = seg(u, sw, fire - T('You give the order to run') + .15), cam = u < sw ? S.mv(u, sw, { x: 0, y: 0, z: 1.0 }, { x: 0, y: 0, z: 1.05 }) : { x: Math.sin(t * 50) * 14 * seg(u, fire - T('You give the order to run') + .15, fire - T('You give the order to run') + .4) * (1 - seg(u, fire - T('You give the order to run') + .6, fire - T('You give the order to run') + 2)), y: 0, z: 1.1 };
          E.sky(cam, t, 'carib', { seed: 112 }); E.seaBack(cam, t, 'carib', 620);
          S.layer(cam, .8, () => { fortune(700, 800, .6, t, { furl: lerp(1, .5, seg(u, 0, sw)), broken: u > mm, flag: 'jolly' }); swift(lerp(2400, 1350, ease(f)), 800, .65, t, { flip: true, fire: [fire, fire + .15] }); });
          E.seaFront(cam, t, 'carib', 950, 1, { amp: 5 });
          S.label('RUN', 70, 106, seg(u, .2, .6) * (1 - seg(u, sw - .3, sw)), { size: 44 }); S.label('20 GUNS  ·  A FEW YARDS', 70, 106, seg(u, R('twenty guns'), R('twenty guns') + .5) * (1 - seg(u, mm - .3, mm)), { size: 32 }); S.label('THE MAINMAST', 70, 106, seg(u, mm, mm + .5), { size: 34 }); }
        else { const cam = S.mv(u - tw, D - tw, { x: 0, y: 0, z: 1.0 }, { x: 0, y: 30, z: 1.08 }); S.fill('#2a241c'); S.layer(cam, 1, () => { for (let i = 0; i < 12; i++) { const k = seg(u, tw + i * .12, tw + .4 + i * .12); if (k <= 0) continue; const x = 260 + (i % 6) * 280, y = 500 + Math.floor(i / 6) * 240; C().save(); C().translate(x, y); C().globalAlpha = k; K.blob([[-110, -30], [110, -34], [124, 0], [110, 32], [-110, 30], [-124, 0]], '#d8ccb0', { lift: 5 }); K.line([[-60, -30], [-60, 30]], '#8a7a5a', 3); K.line([[40, -32], [40, 32]], '#8a7a5a', 3); C().restore(); } });
          S.text('12', 700, 960, { font: S.font(110), col: '#d8ccb0', alpha: seg(u, tw + .3, tw + .8) }); S.label('YOUR CREW', 700, 1030, seg(u, tw + .5, tw + 1), { size: 22, align: 'center' });
          S.text('0', 1240, 960, { font: S.font(110), col: '#8a9aaa', alpha: seg(u, R('Nobody on the Swift'), R('Nobody on the Swift') + .5) }); S.label('THE SWIFT', 1240, 1030, seg(u, R('Nobody on the Swift'), R('Nobody on the Swift') + .5), { size: 22, align: 'center' }); }
      } },
    // you strike the black flag yourself
    { id: 'strike', at: 'You strike the black flag yourself', tr: 'dip', grade: { vig: 'rgba(14,10,8,.6)' }, draw(u, D, t) {
        const cam = S.mv(u, D, { x: 100, y: -60, z: 1.3 }, { x: 60, y: 20, z: 1.15 }), k = ease(seg(u, .6, D - .3));
        E.deck(cam, t, { pal: 'grey', guns: false, props: false, mastX: 1300, deckCol: '#5a4a3a', front: () => {
          const c = C(); c.save(); c.translate(1340, lerp(300, 820, k)); E.flag(0, 0, 200, t, 'jolly'); c.restore(); K.line([[1330, 200], [1330, 1060]], '#c8b890', 3);
          K.character(cap, 1180, 1060, { time: t, scale: 1.2, turn: .4, expr: 'sad', look: [1, lerp(-.8, .4, k)], pose: { sh: [lerp(2.6, 1.6, k), lerp(2.9, 1.9, k)], el: [.2, .2] } }); } });
        const c = C(); c.save(); c.fillStyle = 'rgba(90,80,70,.25)'; c.fillRect(0, 0, 1920, 1080); c.restore();
      } },
    // the first man over the rail is the boatswain; a long look; "Hello, Tom."
    { id: 'hello', at: 'The first man to climb over', tr: 'wipe', grade: { vig: 'rgba(14,10,8,.6)' }, draw(u, D, t) {
        const R = rel('The first man to climb over'), lk = R('He looks at you'), hi = R('"Hello, Tom,"'), talk = S.talk(S.T('The first man to climb over') - .15 + u, '"Hello, Tom,"');
        const cam = u < lk ? S.mv(u, lk, { x: 0, y: 20, z: 1.0 }, { x: 100, y: 20, z: 1.1 }) : u < hi ? S.mv(u - lk, hi - lk, { x: 360, y: -60, z: 1.9 }, { x: 380, y: -70, z: 2.1 }) : S.mv(u - hi, D - hi, { x: 0, y: -20, z: 1.4 }, { x: 0, y: -30, z: 1.5 });
        E.deck(cam, t, { pal: 'grey', guns: false, props: false, mastX: 200, deckCol: '#5a4a3a', front: () => { const cl = ease(seg(u, .3, 2.2));
          K.character(ned, lerp(1500, 1320, cl), lerp(1300, 1060, cl), { time: t, scale: 1.2, turn: -.3, flip: true, expr: u > hi + 1 ? 'sad' : 'neutral', talk, look: [-1, 0], pose: cl < 1 ? { sh: [2.6, 2.4], el: [.3, .3] } : { sh: [.2, .2], el: [.3, .3] } });
          K.character(cap, 600, 1060, { time: t, scale: 1.2, turn: .35, expr: u > hi ? 'sad' : u > lk ? 'shocked' : 'tired', look: [1, 0] }); } });
        S.layer({ x: 0, y: 0, z: 1 }, 1, () => { if (u < lk) { K.rect(-100, 980, 2200, 40, '#3a2a1c', { lift: 8, key: 'hrail' }); } });
        S.label('THE BOATSWAIN', 70, 106, seg(u, .4, 1) * (1 - seg(u, lk - .3, lk)));
      } },
    // the Admiralty court at the Old Bailey: Ned testifies, the truth
    { id: 'court', at: 'The trial is held in London', tr: 'dip', draw(u, D, t) {
        const R = rel('The trial is held in London'), nt = R('Ned testifies'), cam = u < nt ? S.mv(u, nt, { x: 0, y: -60, z: 1.0 }, { x: 0, y: -20, z: 1.08 }) : S.mv(u - nt, D - nt, { x: -480, y: 40, z: 1.5 }, { x: -440, y: 40, z: 1.6 });
        E.court(cam, t, { bench: () => K.character(judge, 960, 830, { time: t, scale: 1.0, expr: 'cold', look: [u > nt ? -.6 : .4, .2] }),
          mid: () => { K.rect(300, 880, 300, 30, '#3a2a1c', { lift: 8, key: 'wbox' }); K.character(ned, 450, 1040, { time: t, scale: 1.1, turn: .35, expr: 'sad', talk: u > nt ? Math.abs(Math.sin(t * 7)) * .35 : 0, look: [.6, .3], headTilt: .12 }); K.rect(300, 910, 300, 200, '#4a3424', { lift: 6, key: 'wbox2' }); },
          dock: () => K.character(pris, 1760, 1060, { time: t, scale: 1.1, turn: -.3, flip: true, expr: 'tired', look: [-1, 0] }),
          front: () => { for (let i = 0; i < 5; i++) K.character(gentry(i), -100 + i * 260, 1260, { time: t + i, scale: 1.2, turn: .3, expr: 'cold', look: [.5, -.3] }); } });
        S.label('THE OLD BAILEY  ·  ADMIRALTY COURT', 70, 106, seg(u, .3, .9) * (1 - seg(u, nt - .3, nt)), { size: 30 }); S.label('NED TELLS THE TRUTH', 70, 106, seg(u, nt + .3, nt + .8), { size: 32 });
      } },
    // the articles: the clerk reads the names — THOMAS COLE — ten letters on a church slate
    { id: 'paper', at: 'But the thing that convicts you', tr: 'wipe', draw(u, D, t) {
        const R = rel('But the thing that convicts you'), clk = R('The clerk holds up'), nm = R('THOMAS COLE.'), ten = R('Ten letters scratched'), bit = R('The only thing you ever signed');
        if (u < nm) { const cam = u < clk ? S.mv(u, clk, { x: 0, y: 0, z: 1.0 }, { x: 0, y: 0, z: 1.06 }) : S.mv(u - clk, nm - clk, { x: -40, y: -20, z: 1.3 }, { x: -40, y: -60, z: 1.6 });
          E.court(cam, t, { bench: () => K.character(judge, 960, 830, { time: t, scale: 1.0, expr: 'cold', look: [0, .3] }), mid: () => K.character(clerk, 1240, 1060, { time: t, scale: 1.2, expr: 'neutral', talk: u > clk + 2 ? Math.abs(Math.sin(t * 8)) * .4 : 0, look: [0, -.2], pose: { sh: [.3, 2.3], el: [.2, .5] }, hold: [null, () => K.rect(-90, -200, 180, 230, '#eee0bc', { lift: 6, key: 'clpap' })] }) });
          S.label('A PIECE OF PAPER', 70, 106, seg(u, .3, .9) * (1 - seg(u, clk - .3, clk)), { size: 34 }); S.label('THE ARTICLES OF THE DEFIANCE', 70, 106, seg(u, clk + .5, clk + 1.1), { size: 30 }); }
        else if (u < ten) { const cam = S.mv(u - nm, ten - nm, { x: 0, y: 0, z: 1.0 }, { x: 0, y: -30, z: 1.5 }); S.fill('#2a1c14'); S.layer(cam, 1, () => { E.parchment(960, 60, 1100, 900, 1, { title: 'ARTICLES OF THE DEFIANCE', titleSize: 40 });
            ['Evan Price', 'Q', 'Saml. Hatch', 'X', 'J. Rowe'].forEach((n, i) => E.inkWrite(n, 620 + (i % 3) * 340, 300 + Math.floor(i / 3) * 110 + (i > 2 ? 260 : 0), 1, 34)); E.inkWrite('Thomas Cole', 960, 470, 1, 64, '#7a1c14');
            const c = C(); c.save(); c.strokeStyle = '#a8241c'; c.lineWidth = 6; c.beginPath(); c.ellipse(960, 470, 250, 70, -.03, -1.5, -1.5 + seg(u, nm + .2, nm + .9) * 6.3); c.stroke(); c.restore(); }); }
        else if (u < bit) { const cam = S.mv(u - ten, bit - ten, { x: 0, y: 40, z: 1.5 }, { x: 0, y: 20, z: 1.3 }); E.church(cam, t, { front: () => { E.slate(860, 700, 1.25, 'THOMAS\nCOLE', 1, t, {}); K.character(CAST.tom9, 1380, 1080, { time: t, scale: 1.1, turn: -.3, flip: true, expr: 'happy', look: [-1, .3] }); } });
          const c = C(); c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(200,170,120,.35)'; c.fillRect(0, 0, 1920, 1080); c.restore(); S.label('1705  ·  TEN LETTERS', 70, 106, seg(u, .3, .9), { size: 32 }); }
        else { const cam = S.mv(u - bit, D - bit, { x: 0, y: 0, z: 1.0 }, { x: 0, y: 0, z: 1.12 }); S.fill('#1a1a1e'); S.layer(cam, 1, () => { S.glow(960, 540, 700, 'rgba(200,210,230,A)', .2, 'screen'); const c = C(); c.save(); c.translate(960, 560); c.scale(3.0, 3.0); K.head(pris, K.EXPR.angry, { time: t, turn: .1, look: [.2, .3] }); c.restore(); });
          S.text('the only thing you ever signed', 960, 150, { font: S.font(54, 'italic'), col: '#c8c8d0', alpha: seg(u, .4, 1) }); }
      } },
    // Quamino isn't in court: Jamaica, taken off, sold at auction in Kingston; not even a trial
    { id: 'quamino', at: "Quamino isn't in court", tr: 'dip', grade: { vig: 'rgba(14,10,8,.65)' }, draw(u, D, t) {
        const R = rel("Quamino isn't in court"), jam = R('When the Swift stopped in Jamaica'), law = R("The law didn't consider"), cargo = R('It considered them cargo'), sold = R('They were sold at auction'), pock = R('and the money went'), tri = R('The man whose vote');
        if (u < jam) { const cam = S.mv(u, jam, { x: 700, y: 40, z: 1.4 }, { x: 600, y: 40, z: 1.5 }); E.court(cam, t, { dock: () => { K.character(pris, 1660, 1060, { time: t, scale: 1.1, turn: -.3, flip: true, expr: 'sad', look: [1, 0] }); E.ghost(.22, () => K.character(qm, 1880, 1060, { time: t, scale: 1.1, turn: -.3, flip: true, expr: 'neutral' })); } });
          S.label("QUAMINO ISN'T HERE", 70, 106, seg(u, .3, .9), { size: 34 }); }
        else if (u < sold) { const cam = S.mv(u - jam, sold - jam, { x: -100, y: 0, z: 1.0 }, { x: 60, y: 30, z: 1.1 }); E.kingston(cam, t, { ship: false, front: () => { swift(1500, 900, .5, t, { furl: 1, roll: .006 }); for (let i = 0; i < 5; i++) S.silhouette(() => K.character(E_person(11400 + i, { kind: 'pirate', extra: { skin: '#5a3a24' } }), 500 + i * 140, 1060, { time: t, scale: .9, turn: -.4, flip: true, pose: { sh: [.5, .5], el: [1.6, 1.6] } }), 'rgba(20,14,10,.9)'); } });
          S.label('JAMAICA', 70, 106, seg(u, .2, .7) * (1 - seg(u, law - .3, law)), { size: 34 }); S.stamp('CARGO', 960, 400, seg(u, cargo, cargo + .4), { rot: -.06, size: 80 }); S.label('NOT MEN WHO COULD COMMIT A CRIME', 70, 106, seg(u, law + .2, law + .8) * (1 - seg(u, cargo - .3, cargo)), { size: 28 }); }
        else if (u < tri) { const cam = S.mv(u - sold, tri - sold, { x: 0, y: 0, z: 1.0 }, { x: 0, y: 20, z: 1.1 }); S.sky('#8a5a3a', '#d8b080');
          S.layer(cam, 1, () => { K.rect(-300, 820, 2500, 500, '#5a4030', { lift: 0, shadow: 0, key: 'aucg' }); S.silhouette(() => { K.rect(1200, 640, 400, 180, '#000', { lift: 0, shadow: 0, key: 'block' }); K.character(E_person(11501, { kind: 'town' }), 1500, 640, { time: t, scale: 1.0, turn: -.3, flip: true, pose: { sh: [.3, 2.2 + Math.abs(Math.sin(t * 3)) * .4], el: [.2, 1.0] } });
              K.character(E_person(11402, { kind: 'pirate' }), 1300, 640, { time: t, scale: 1.0, turn: .1, pose: { sh: [.5, .5], el: [1.6, 1.6] } }); for (let i = 0; i < 8; i++) K.character(E_person(11600 + i, { kind: 'town' }), 100 + i * 140, 1060, { time: t + i, scale: 1.0, turn: .4, pose: i % 3 === 0 ? { sh: [.3, 2.5], el: [.2, .3] } : undefined }); }, 'rgba(20,12,8,.92)');
            if (u > pock) { const k = seg(u, pock, tri); for (let i = 0; i < 8; i++) { const f = clamp(k * 3 - i * .2); if (f > 0 && f < 1) E.coin(lerp(1450, 1820, f), lerp(600, 900, f) - Math.sin(f * Math.PI) * 160, 18, '#d8b04a', t * 4 + i); } S.label("INTO THE OFFICERS' POCKETS", 1250, 960, seg(u, pock, pock + .5), { size: 26, align: 'center' }); } });
          S.label('SOLD AT AUCTION  ·  KINGSTON', 70, 106, seg(u, .2, .8), { size: 32 }); }
        else { const cam = S.mv(u - tri, D - tri, { z: 1.0 }, { z: 1.08 }); S.fill('#1a1a1e'); S.layer(cam, 1, () => { const c = C(); c.save(); c.translate(960, 620); K.rect(-10, -360, 20, 400, '#8a7a5a', { lift: 4, key: 'sc0' }); K.rect(-300, -360, 600, 14, '#8a7a5a', { lift: 4, key: 'sc1' });
            K.line([[-300, -350], [-300, -180]], '#8a7a5a', 3); K.line([[300, -350], [300, -180]], '#8a7a5a', 3); K.ellipse(-300, -170, 120, 24, '#a89a7a', { lift: 4 }); K.ellipse(300, -170, 120, 24, '#a89a7a', { lift: 4 });
            c.save(); c.translate(-300, -230); c.scale(.45, .45); K.head(pris, K.EXPR.sad, { time: t }); c.restore(); S.text('?', 300, -240, { font: S.font(110), col: '#8a8a90' }); c.restore(); });
          S.label('NOT EVEN A TRIAL', 70, 106, seg(u, R("isn't even allowed a trial"), R("isn't even allowed a trial") + .5), { size: 34 }); }
      } },
    // the black cap; Execution Dock, Wapping; two hundred yards from where you were born
    { id: 'sentence', at: 'The judge puts on a square', tr: 'dip', grade: { vig: 'rgba(8,6,6,.7)' }, draw(u, D, t) {
        const R = rel('The judge puts on a square'), sen = R('You and eleven of your men'), dock = R('Execution Dock, Wapping'), yd = R('Two hundred yards');
        if (u < sen) { const cam = S.mv(u, sen, { x: 0, y: 0, z: 1.0 }, { x: 0, y: 20, z: 1.1 }); S.fill('#1c1a1a'); S.layer(cam, 1, () => { const c = C(); c.save(); c.translate(960, 600); c.scale(3.2, 3.2); K.head(judge, K.EXPR.cold, { time: t, look: [0, .2] });
            const k = ease(seg(u, .5, 2.0)); c.save(); c.translate(0, lerp(-260, -62, k)); c.rotate(.08 - k * .06); K.poly([[-58, -8], [58, -12], [60, 8], [-56, 12]], '#0c0c0c', { lift: 3, key: 'bcap' }); c.restore(); c.restore(); });
          S.label('THE BLACK CAP', 70, 106, seg(u, 1.6, 2.2), { size: 36 }); }
        else if (u < yd) { const cam = S.mv(u - sen, yd - sen, { x: 0, y: 0, z: 1.0 }, { x: 0, y: -20, z: 1.08 }); S.fill('#1c1a1a');
          S.layer(cam, 1, () => { for (let i = 0; i < 12; i++) { const k = seg(u, sen + i * .12, sen + .5 + i * .12); if (k <= 0) continue; const c = C(); c.save(); c.globalAlpha = k; c.translate(210 + (i % 6) * 300, 340 + Math.floor(i / 6) * 330); c.scale(1.0, 1.0); K.head(i === 0 ? pris : E_person(11700 + i, { kind: 'pirate' }), K.EXPR.tired, { time: t + i, look: [0, .5] }); c.restore(); } });
          S.stamp('HANGED  ·  EXECUTION DOCK, WAPPING', 960, 980, seg(u, dock, dock + .4), { rot: -.03, size: 46 }); }
        else { const cam = S.mv(u - yd, D - yd, { x: -200, y: -100, z: 1.6 }, { x: 0, y: 0, z: 1.2 }); E.londonMap(cam, t, { hl: 0, dot: [1100, 450], dotLabel: 'BORN', dotK: 1, extra: () => { K.ellipse(1200, 470, 14, 14, '#1c1c1c', { lift: 3 }); S.label('EXECUTION DOCK', 1230, 390, seg(u, yd + .3, yd + .8), { size: 20 }); const c = C(); c.save(); c.setLineDash([8, 6]); c.strokeStyle = '#8a1c14'; c.lineWidth = 4; c.beginPath(); c.moveTo(1100, 450); c.lineTo(lerp(1100, 1200, seg(u, yd, yd + 1.2)), lerp(450, 470, seg(u, yd, yd + 1.2))); c.stroke(); c.restore(); } });
          S.label('200 YARDS', 960, 200, seg(u, yd + 1, yd + 1.6), { size: 44, align: 'center' }); }
      } },
  ];
})();
