// CHAPTER IV — RUM ROW (1923)
(function () {
  const G0 = 900, T = S.T, C = () => K.ctx();
  const rel = (a, b) => T(a) - T(b);
  const cabFace = (ch, expr, o = {}) => c => { c.save(); c.translate(o.x ?? 95, o.y ?? -215); c.scale(o.s ?? .55, o.s ?? .55); K.head(ch, typeof expr === 'string' ? K.EXPR[expr] : expr, { turn: o.turn ?? .6, time: o.t || 0, look: o.look || [1, 0], talk: o.talk || 0 }); c.restore(); };
  window.SB = [
    { id: 'card', t0: 0, draw(u, D, t) { E.chapterCard(u, t, { kicker: 'CHAPTER FOUR', title: 'RUM ROW', titleSize: 150, year: '1923', oldRank: 'LOOKOUT', rank: 'RUMRUNNER',
        pic: () => { C().save(); C().translate(0, 160); C().scale(1.3, 1.3); K.head(CAST.nino17, K.EXPR.cold, { time: t }); C().restore(); } }); } },
    // a lookout watches the street → a rumrunner owns the night
    { id: 'owns', at: 'A lookout watches the street', tr: 'wipe', draw(u, D, t) {
        const tn = rel('A rumrunner owns the night', 'A lookout watches the street');
        if (u < tn - .1) { E.stairs(S.mv(u, tn, { x: 0, y: 40, z: 1.35 }, { x: 60, y: 40, z: 1.45 }), t, { front: () => K.character(CAST.nino14, 1000, G0 - 120, { time: t, expr: 'sly', turn: .5, scale: 1.15, look: [1, .1], pose: { legs: 'sit', sh: [.9, .9], el: [-1.3, -1.3] } }) }); return; }
        const v = u - tn; E.nightRoad(S.mv(v, D - tn, { x: -200, y: 0, z: 1.0 }, { x: 0, y: 0, z: 1.1 }), t, { scroll: 900, front: () => E.truck(lerp(600, 1000, ease(Math.min(1, v / (D - tn)))), 1000, t, 1, { night: true, lights: true, speed: 14, cab: cabFace(CAST.nino17, 'sly', { t }) }) });
        S.label('LOOKOUT → RUMRUNNER', 70, 106, seg(v, .2, 1.2));
      } },
    // the sea: a map of Rum Row
    { id: 'map', at: 'Most of the whiskey in New York', tr: 'wipe', draw(u, D, t) {
        const t0 = T('Most of the whiskey'), tl = T('Off the coast') - t0, tr = T('Rum Row.', 30) - t0;
        if (u < tl - .1) { S.room(S.mv(u, tl, { x: -200, z: 1.2 }, { x: -260, z: 1.35 }), t, { steam: false, front: () => { E.still(420, 900, 1.2, t); } }); S.label('KITCHEN STILLS: A TRICKLE', 70, 106, seg(u, .6, 1.6));
          if (u > T('It comes from the sea') - t0) S.label('IT COMES FROM THE SEA', 960, 980, seg(u, T('It comes from the sea') - t0, T('It comes from the sea') - t0 + 1), { align: 'center' }); return; }
        const v = u - tl; E.coastMap(S.mv(v, D - tl, { x: 0, y: -40, z: 1.0 }, { x: 150, y: 120, z: 1.25 }), t, v, { lineAt: 1.4, shipsAt: 3.2, stamp: tr - tl });
      } },
    // the ships: Scotch from Canada, rum from the Caribbean; the law stops at the line
    { id: 'ships', at: 'They\'re full of Scotch', tr: 'wipe', draw(u, D, t) {
        const t0 = T('They\'re full of Scotch'), tc = T('rum from the Caribbean') - t0, tl = T('the law can\'t touch them') - t0;
        const cam = S.mv(u, D, { x: -150, y: 90, z: 1.05 }, { x: 150, y: 110, z: 1.12 });
        E.night(cam); E.waves(cam, t, 640);
        S.layer(cam, .7, () => { E.ship(500, 640, .9, t, { crates: true, label: 'SCOTCH · CANADA', k: seg(u, .3, 1.2) }); E.ship(1300, 650, .8, t, { crates: true, label: 'RUM · CARIBBEAN', k: seg(u, tc, tc + 1) }); E.ship(2000, 630, .6, t); });
        S.layer(cam, 1.1, () => { const c = C(); for (let i = 0; i < 12; i++) { const bx = -400 + i * 260; c.save(); c.translate(bx, 920 + Math.sin(t * 2 + i) * 6); K.ellipse(0, 0, 18, 22, i % 2 ? '#c8342c' : '#efe6d0', { lift: 3 }); c.restore(); }
          K.curveLine([-400, 925], [1200, 940], [2800, 925], '#efe6d0', 3, .6);
          const pk = seg(u, tl - 1.6, tl + .2); const px = lerp(1900, 1250, ease(pk)); E.motorboat(px, 1010, t, .7, { wake: pk < 1, flip: true }); S.label('POLICE', px - 70, 925, pk, { size: 24, paper: '#1f2c4a', col: '#efe6d0' }); });
        S.label('3 MILES OUT · THE LAW STOPS HERE', 960, 120, seg(u, tl, tl + 1.2), { align: 'center' });
      } },
    // motorboats without lights, crates by hand, the beach and the trucks
    { id: 'boats', at: 'At night, fast motorboats', tr: 'wipe', draw(u, D, t) {
        const t0 = T('At night, fast motorboats'), tl = T('They load crates') - t0, tb = T('then race back to a beach') - t0;
        if (u < tb - .2) {
          const cam = S.mv(u, tb, { x: -300, y: 0, z: 1.1 }, { x: 200, y: 20, z: 1.3 }); E.night(cam, { moon: false }); E.waves(cam, t, 660);
          S.layer(cam, .75, () => E.ship(1500, 660, 1.1, t, { crates: true }));
          S.layer(cam, 1, () => { const bx = u < tl ? lerp(-300, 1100, ease(seg(u, 0, tl))) : 1100; E.motorboat(bx, 900, t, 1.1, { wake: u < tl });
            if (u > tl) for (let i = 0; i < 3; i++) { const ph = ((u - tl) * .9 + i / 3) % 1; const cx = lerp(1420, 1000, ph), cy = lerp(620, 800, ph) - Math.sin(ph * Math.PI) * 80; K.rect(cx - 24, cy - 20, 48, 40, '#7a5a34', { lift: 4, key: 'flyc' }); } });
          S.label('NO LIGHTS', 70, 106, seg(u, .4, 1.2));
        } else {
          const v = u - tb, cam = S.mv(v, D - tb, { x: 0, y: 0, z: 1.0 }, { x: 150, y: 20, z: 1.15 }); E.night(cam); E.waves(cam, t, 600, ['#1c2a40', '#16233a']);
          S.layer(cam, 1, () => { K.poly([[-800, 820], [2800, 760], [2800, 1400], [-800, 1400]], '#c9b88e', { lift: 4, key: 'beach' }); const c = C(); c.fillStyle = 'rgba(8,12,24,.55)'; c.fillRect(-800, 740, 3600, 700);
            E.motorboat(lerp(200, 380, ease(Math.min(1, v))), 760, t, .8, { wake: v < 1 });
            E.truck(1000, 980, t, .8, { night: true, exhaust: true, speed: 0 }); E.truck(1650, 960, t, .7, { night: true, exhaust: true, speed: 0, col: '#3a3a4a' });
            for (let i = 0; i < 2; i++) { const ph = (v * .3 + i / 2) % 1; const g = S.person(940 + i, { female: false, extra: { hat: i % 2 ? 'newsboy' : 'fedora', coat: '#2a2a30' } }); C().save(); C().globalAlpha = Math.min(1, ph * 8, (1 - ph) * 8); K.character(g, lerp(330, 700, ph), 900, { time: t, expr: 'cold', turn: .5, scale: .62, pose: { legs: 'walk', phase: t * 6 + i, sh: [1.1, 1.1], el: [-1.1, -1.1] }, hold: [null, () => K.rect(-60, -40, 90, 64, '#7a5a34', { lift: 3, key: 'bcr' })] }); C().restore(); } });
          S.label('ENGINES RUNNING', 70, 106, seg(v, .4, 1.2));
        }
      } },
    // you drive one of those trucks
    { id: 'drive', at: 'You drive one of those trucks', tr: 'wipe', draw(u, D, t) {
        const cam = S.mv(u, D, { x: -120, y: 240, z: 2.2 }, { x: -150, y: 245, z: 2.6 });
        E.nightRoad(cam, t, { scroll: 1400, front: () => E.truck(700, 1000, t, 1, { night: true, lights: true, speed: 16, cab: cabFace(CAST.nino17, K.mixExpr('cold', 'grin', seg(u, D - 1.6, D - .8)), { t, x: 92, y: -212, s: .6 }) }) });
      } },
    // the money: $30 at sea → $90 in Manhattan; a wad of cash at seventeen
    { id: 'money', at: 'The money is unbelievable', tr: 'wipe', draw(u, D, t) {
        const t0 = T('The money is unbelievable'), tc = T('A case of whiskey') - t0, t9 = T('sells in Manhattan for ninety') - t0, ty = T('You\'re seventeen') - t0;
        if (u < ty - .1) { S.fill('#d9c9a6');
          S.layer(S.mv(u, ty, { z: 1.0 }, { z: 1.08 }), 1, () => {
            const k1 = seg(u, tc, tc + .6), k2 = seg(u, t9, t9 + .6); const c = C();
            if (k1 > 0) { c.save(); c.globalAlpha = k1; c.translate(520, 560); K.rect(-170, -120, 340, 240, '#9a7a4a', { lift: 8, key: 'case1' }); c.strokeStyle = '#6a4a2a'; c.lineWidth = 8; c.strokeRect(-160, -110, 320, 220); S.text('SCOTCH', 0, -10, { font: S.font(50, 'type'), col: '#3a2a1a' }); c.restore();
              S.text('AT SEA', 520, 380, { font: S.font(44), alpha: k1 }); S.stamp('$30', 520, 790, k1, { size: 90 }); }
            if (k2 > 0) { c.save(); c.globalAlpha = k2; c.translate(1400, 560); K.rect(-170, -120, 340, 240, '#9a7a4a', { lift: 8, key: 'case1' }); c.strokeStyle = '#6a4a2a'; c.lineWidth = 8; c.strokeRect(-160, -110, 320, 220); S.text('SCOTCH', 0, -10, { font: S.font(50, 'type'), col: '#3a2a1a' }); c.restore();
              S.text('MANHATTAN', 1400, 380, { font: S.font(44), alpha: k2 }); S.stamp('$90', 1400, 790, k2, { size: 90, col: '#2e6a2a' });
              K.line([[760, 560], [lerp(760, 1160, seg(u, t9, t9 + .6)), 560]], '#a8241c', 10); }
            if (u < tc) { S.stamp('UNBELIEVABLE', 960, 540, seg(u, .3, .8), { size: 90 }); }
          }); return; }
        const v = u - ty; const cam = S.mv(v, D - ty, { x: 0, y: 230, z: 1.45 }, { x: 0, y: 240, z: 1.6 });
        S.fill('#2a2020'); S.layer(cam, .7, () => S.wallpaper(['#4a3a44', '#45353f'], 100));
        S.layer(cam, 1, () => K.character(CAST.nino17, 960, 1180, { time: t, expr: K.mixExpr('neutral', 'grin', seg(v, .5, 1.5)), turn: .1, scale: 1.3, look: [.3, .6], pose: { sh: [.9, .9], el: [-1.6, -1.6] },
          hold: [() => { for (let i = 0; i < 5; i++) E.bill(10 + i * 3, 30 - i * 5, .2 + i * .1 + Math.sin(t * 3 + i) * .05 * (i === 4), .45); }, null] }));
        S.label('MORE THAN YOUR FATHER EARNED IN A YEAR', 960, 1000, seg(v, 1.0, 2.2), { align: 'center' });
        S.label('AGE 17', 70, 106, seg(v, .2, .8));
      } },
    // the danger isn't the police — it's other gangs
    { id: 'danger', at: 'The danger isn\'t the police', tr: 'wipe', draw(u, D, t) {
        const t0 = T('The danger isn\'t the police'), tp = T('The police have already been paid') - t0, tg = T('The danger is other gangs') - t0, tw = T('Why buy whiskey') - t0;
        if (u < tg - .1) { const cam = S.mv(u, tg, { x: -60, y: 40, z: 1.3 }, { x: 40, y: 20, z: 1.45 });
          E.corner(cam, t, { front: () => { K.character(S.person(910, { female: false, extra: { hat: 'police', outfit: 'uniform', coat: '#1f2c4a', moustache: 1 } }), 980, G0 + 20, { time: t, expr: u > tp ? 'smug' : 'neutral', turn: .3, scale: 1.2, look: [.4, .2], pose: { sh: [.2, lerp(.1, 1.0, seg(u, tp - .4, tp + .2))], el: [.2, lerp(.2, -1.4, seg(u, tp - .4, tp + .2))] },
            hold: [null, u > tp ? () => E.envelope(0, 20, .3, .3) : null] }); } });
          S.stamp('PAID', 1290, 860, seg(u, tp + .3, tp + .8), { size: 90 }); return; }
        const v = u - tg; const cam = S.mv(v, D - tg, { x: 200, y: 0, z: 1.05 }, { x: -100, y: 0, z: 1.15 });
        E.nightRoad(cam, t, { front: () => {
          const tv = tw - tg; E.truck(lerp(300, 700, seg(v, 0, 1.5)), 1000, t, .9, { night: true, lights: true, speed: v < 1.5 ? 10 : 0 });
          for (let i = 0; i < 3; i++) { const g = S.person(920 + i, { female: false, extra: { hat: 'fedora', coat: '#1a1a1e', outfit: 'coat' } }); C().save(); C().globalAlpha = seg(v, tv + i * .3, tv + i * .3 + .5);
            K.character(g, 1260 + i * 140, 1010, { time: t, expr: 'cold', turn: -.5, scale: 1.0, pose: { sh: [1.4, .3], el: [-.3, .3] }, hold: [() => { K.rect(-6, -10, 80, 14, '#1a1a1a', { lift: 2 }); K.rect(-16, -4, 20, 30, '#3a2a1a', { lift: 2 }); }, null] }); C().restore(); }
        } });
        S.label('OTHER GANGS', 70, 106, seg(v, .2, 1));
      } },
    // the ambush
    { id: 'ambush', at: 'One night in March', tr: 'wipe', draw(u, D, t) {
        const t0 = T('One night in March'), tm = T('Mikey Shea is in the passenger') - t0, ts = T('You hear the shots') - t0, td = T('You drive straight through') - t0;
        if (u < tm - .1) { // POV through the windscreen: headlights find a car across the road
          const cam = S.mv(u, tm, { z: 1.0 }, { z: 1.25 }); E.night(cam, { moon: false });
          S.layer(cam, .6, () => { K.poly([[-600, 700], [2600, 700], [2600, 1400], [-600, 1400]], '#10161c', { lift: 2, key: 'pvg' }); K.poly([[700, 700], [1220, 700], [2300, 1400], [-400, 1400]], '#2a2a2e', { lift: 3, key: 'pvr' });
            const c = C(); c.save(); c.globalCompositeOperation = 'screen'; const g = c.createRadialGradient(960, 900, 40, 960, 820, 700); g.addColorStop(0, 'rgba(255,240,190,.55)'); g.addColorStop(1, 'rgba(255,240,190,0)'); c.fillStyle = g; c.fillRect(0, 300, 1920, 1100); c.restore();
            const k = seg(u, 1.2, 2.2); c.save(); c.globalAlpha = k; E.sedan(960, 760, t, { sc: .6 }); c.restore(); });
          S.layer(cam, 1.4, () => { K.rect(-500, -400, 2920, 420, '#1a1612', { lift: 6, key: 'dash1' }); K.rect(-500, 960, 2920, 600, '#1a1612', { lift: 6, key: 'dash2' }); K.ellipse(960, 1140, 260, 260, '#2a2420', { lift: 6 }); K.ellipse(960, 1140, 210, 210, '#1a1612', { lift: 1 }); });
          S.label('MARCH 1924', 70, 106, seg(u, .3, 1.1)); return; }
        const v = u - tm; // in the cab: Nino and Mikey; shots; Nino drives through
        const shake = v > ts - tm && v < td - tm + 1 ? 8 : 0; const cam = { x: Math.sin(t * 40) * shake, y: Math.cos(t * 37) * shake, z: 1.15 };
        S.fill('#0e0c0c');
        S.layer(cam, .6, () => { E.night({ x: 0, y: 0, z: 1 }, { moon: false }); });
        S.layer(cam, 1, () => { K.rect(-300, -200, 2520, 260, '#1e1a16', { lift: 6, key: 'cabtop' }); K.rect(-300, 760, 2520, 600, '#2a241e', { lift: 6, key: 'cabdash' }); K.rect(880, 60, 40, 700, '#1e1a16', { lift: 6, key: 'cabpost' });
          const scared = v > ts - tm; K.character(CAST.nino17, 560, 1240, { time: t, expr: v > td - tm ? 'furious' : scared ? 'shocked' : 'cold', turn: .3, scale: 1.5, look: [1, 0], pose: { sh: [1.2, 1.3], el: [-.8, -.8] } });
          K.character(CAST.mikey17, 1320, 1240, { time: t, expr: scared ? 'scared' : 'happy', turn: -.3, scale: 1.5, look: [scared ? .4 : -.8, 0], talk: !scared && v < 2 ? Math.abs(Math.sin(t * 9)) * .5 : 0 });
          E.wheel(560, 960);
          if (scared) for (let i = 0; i < 4; i++) { const ft = ts - tm + i * .35 + (i > 1 ? .4 : 0), fx = 1080 + i * 170, fy = 260 + (i % 2) * 90; E.flash(fx, fy, seg(v, ft, ft + .06) * (1 - seg(v, ft + .14, ft + .34)), 2.4);
            if (v > ft + .05) { const c = C(); c.save(); c.strokeStyle = 'rgba(235,240,250,.8)'; c.lineWidth = 3; c.beginPath(); for (let k = 0; k < 7; k++) { const a = k / 7 * 6.28 + i; c.moveTo(fx + 40 * Math.cos(a) * .2, fy + 40 * Math.sin(a) * .2); c.lineTo(fx + (40 + (k * 13) % 30) * Math.cos(a), fy + (40 + (k * 13) % 30) * Math.sin(a)); } c.stroke(); K.ellipse(fx, fy, 7, 7, '#0a0a10', { shadow: 0, texture: false }); c.restore(); } }
          if (v > td - tm) { const c = C(); c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = `rgba(255,240,200,${.15 * Math.abs(Math.sin(t * 20))})`; c.fillRect(-300, 60, 2520, 700); c.restore(); } });
        S.label('MIKEY SHEA, 17', 1850, 980, seg(v, .3, 1.1), { align: 'right' });
      } },
    // silence
    { id: 'silence', at: 'When you stop, Mikey', tr: 'dip', draw(u, D, t) {
        const cam = S.mv(u, D, { x: -20, y: 110, z: 1.3 }, { x: 20, y: 120, z: 1.4 });
        S.fill('#0e0c0c'); S.layer(cam, 1, () => { K.rect(-300, -200, 2520, 260, '#1e1a16', { lift: 6, key: 'cabtop' }); K.rect(-300, 760, 2520, 600, '#2a241e', { lift: 6, key: 'cabdash' }); K.rect(880, 60, 40, 700, '#1e1a16', { lift: 6, key: 'cabpost' });
          K.character(CAST.nino17, 560, 1240, { time: t, expr: 'shocked', turn: .4, scale: 1.5, look: [1, .2], pose: { sh: [.4, .4], el: [-.3, -.3] } });
          K.character(CAST.mikey17, 1300, 1270, { time: t, expr: 'sad', turn: -.2, scale: 1.5, blink: 1, headTilt: .45, pose: { sh: [.05, .05], el: [.1, .1] } });
          E.wheel(560, 960); });
        S.glow(960, 300, 900, 'rgba(120,150,200,A)', .35);
      } },
    // interrogation: nine hours, omertà
    { id: 'arrest', at: 'The police arrest you', tr: 'dip', draw(u, D, t) {
        const t0 = T('The police arrest you'), tn = T('A detective sits') - t0, tq = T('Who hired you?') - t0, ts = T('You say nothing.') - t0, to = T('In the neighborhood they call it') - t0, tom = T('omertà') - t0;
        const cam = u < tq ? S.mv(u, tq, { x: 0, y: -40, z: 1.0 }, { x: 0, y: -60, z: 1.15 }) : u < to ? S.mv(u - tq, to - tq, { x: -340, y: -40, z: 1.8 }, { x: -340, y: -50, z: 2.0 }) : S.mv(u - to, D - to, { x: 330, y: -40, z: 1.8 }, { x: 330, y: -50, z: 2.0 });
        const hrs = lerp(0, 9, seg(u, tn, ts + .5));
        E.interrogation(cam, t, { clock: 10 + hrs, behind: () => {
          K.character(CAST.detective, 620, 1000, { time: t, expr: u > ts ? 'tired' : 'angry', turn: .5, scale: 1.25, look: [1, 0], talk: u > tq && u < ts ? Math.abs(Math.sin(t * 9)) * .7 : 0, pose: u > tq && u < ts ? { sh: [.3, 1.6], el: [.2, -.6] } : { sh: [.8, .8], el: [-1.5, -1.5] } });
          K.character({ ...CAST.nino17, hat: null }, 1290, 1000, { time: t, expr: 'cold', turn: -.4, scale: 1.25, look: [-1, .1], pose: { sh: [.7, .7], el: [-1.6, -1.6] } }); },
          table: () => { K.rect(820, 690, 160, 30, '#efe6d0', { lift: 3, key: 'irpad' }); K.ellipse(1150, 700, 40, 14, '#d9d4c8', { lift: 3 }); } });
        if (u > tq && u < ts) ['WHO HIRED YOU?', 'WHOSE TRUCK?', 'WHOSE WHISKEY?'].forEach((q, i) => { const tt = T(['Who hired you', 'Whose truck', 'Whose whiskey'][i]) - t0; S.label(q, 400 + i * 80, 200 + i * 90, seg(u, tt, tt + .6) * (1 - seg(u, ts - .3, ts)), { size: 34 }); });
        S.label(Math.floor(hrs) + ' HOURS', 1850, 106, u > tn ? 1 : 0, { align: 'right' });
        if (u > tom - .2) S.stamp('OMERTÀ', 960, 900, seg(u, tom - .2, tom + .3), { size: 110 });
        if (u > tom + .6) S.label('THE SILENCE', 960, 1010, seg(u, tom + .6, tom + 1.4), { align: 'center' });
      } },
    // the case falls apart
    { id: 'falls', at: 'The case falls apart', tr: 'wipe', draw(u, D, t) {
        const tw = rel('Witnesses forget', 'The case falls apart');
        S.fill('#2a2220'); S.layer(S.mv(u, D, { z: 1.0 }, { z: 1.12 }), 1, () => {
          const c = C(); c.save(); c.translate(560, 540); c.rotate(-.05); K.rect(-300, -360, 600, 720, '#d9c48a', { lift: 10, key: 'file' }); K.rect(-300, -400, 220, 60, '#d9c48a', { lift: 8, key: 'filetab' });
          S.text('PEOPLE v. FERRANTE', 0, -280, { font: S.font(36, 'type'), col: '#3a2a1a' }); for (let k = 0; k < 9; k++) { c.fillStyle = 'rgba(60,40,20,.35)'; c.fillRect(-240, -200 + k * 50, 480 - (k % 3) * 60, 10); }
          S.stamp('DISMISSED', 0, 120, seg(u, .4, .9), { size: 80, rot: -.15 }); c.restore();
          for (let i = 0; i < 3; i++) { const g = S.person(930 + i); const k = seg(u, tw + i * .3, tw + i * .3 + .8); K.character(g, 1180 + i * 230, 1000, { time: t, expr: 'worried', turn: lerp(-.4, .9, k), scale: 1.0, look: [lerp(-1, 1, k), .2] });
            if (k > .5) S.label('?', 1180 + i * 230, 420, 1, { size: 40 }); }
        });
        S.label('WITNESSES FORGET', 1400, 1010, seg(u, tw + .4, tw + 1.4), { align: 'center' });
      } },
    // Carmine's car outside the station: "Now they know you"
    { id: 'car', at: 'When you walk out of the station', tr: 'wipe', draw(u, D, t) {
        const t0 = T('When you walk out of the station'), tq = T('He says,') - t0;
        const cam = u < tq ? S.mv(u, tq, { x: 0, y: 40, z: 1.0 }, { x: 100, y: 60, z: 1.15 }) : S.mv(u - tq, D - tq, { x: 170, y: 110, z: 1.6 }, { x: 190, y: 120, z: 1.75 });
        E.station(cam, t, { front: () => { K.character(CAST.nino17, lerp(960, 1080, seg(u, 0, 1.6)), G0 - 10, { time: t, expr: 'cold', turn: .5, scale: 1.1, look: [1, .3], pose: u < 1.6 ? { legs: 'walk', phase: t * 5, sh: [.2, .2], el: [.2, .2] } : undefined });
          E.sedan(1300, G0 + 120, t, { carmine: true, expr: u > tq + .2 ? 'cold' : 'neutral', talk: S.talk(t, '"Now they know you."') }); } });
        if (u > T('He doesn\'t say well done') - t0 && u < tq) S.label('NOT “WELL DONE.”', 70, 106, 1);
      } },
    // Sal in uniform on the steps
    { id: 'sal', at: 'On the steps of the station', tr: 'wipe', draw(u, D, t) {
        const t0 = T('On the steps of the station'), ts = T('Sal. In a dark blue') - t0, tj = T('He\'s joined the police') - t0, tl = T('He looks at you') - t0, tm = T('"Mikey\'s mother') - t0, tw = T('"What did you tell her?"') - t0, tf = T('"That I\'d find out."') - t0;
        const two = { x: 0, y: -40, z: 1.25 };
        const cam = u < ts ? S.mv(u, ts, { x: -300, y: 0, z: 1.05 }, two) : u < tl ? S.mv(u - ts, tl - ts, two, { x: -200, y: -150, z: 1.6 }) : u < tw ? S.mv(u - tl, tw - tl, { x: -240, y: -190, z: 1.9 }, { x: -230, y: -200, z: 2.0 }) : u < tf ? S.mv(u - tw, tf - tw, { x: 240, y: -190, z: 1.9 }, { x: 230, y: -200, z: 2.0 }) : S.mv(u - tf, D - tf, { x: -240, y: -190, z: 2.0 }, { x: -240, y: -200, z: 2.2 });
        E.station(cam, t, { front: () => {
          K.character(CAST.sal, 720, G0 - 40, { time: t, expr: u > tf - .2 ? K.mixExpr('cold', 'sad', .3) : u > tm ? 'sad' : 'neutral', turn: .5, scale: 1.15, look: [1, 0], talk: S.talk(t, '"Mikey\'s mother asked me who did it,"') + S.talk(t, '"That I\'d find out."') });
          K.character(CAST.nino17, 1180, G0 - 10, { time: t, expr: u > tw ? 'worried' : 'cold', turn: -.5, scale: 1.1, look: [-1, 0], talk: S.talk(t, '"What did you tell her?"') }); } });
        S.label('SAL ESPOSITO · PATROLMAN', 70, 106, seg(u, ts + .3, ts + 1.2) * (1 - seg(u, tl, tl + .4)));
      } },
    // the board: Mikey is the first one gone
    { id: 'board', at: 'Of the ten newsboys', tr: 'wipe', draw(u, D, t) {
        const t0 = T('Of the ten newsboys'), tg = T('the first one gone') - t0;
        const cards = Object.fromEntries(E.TEN.map(id => [id, { at: -9 }])); cards.mikey9.mark = 'x'; cards.mikey9.markAt = T('the first one gone') - .1;
        cards.nicky9.fx = cards.joe9.fx = () => S.stamp('TRUCKS', 0, 50, 1, { size: 30 }); cards.benny9.fx = () => S.stamp('BOOKS', 0, 50, 1, { size: 30 }); cards.dutch9.fx = () => S.stamp('GONE', 0, 50, 1, { size: 30, col: '#3a3a3a' });
        cards.sal9.fx = () => S.stamp('POLICE', 0, 50, seg(u, .6, 1.1), { size: 30, col: '#1f2c4a' });
        const [mx, my] = E.cardPos(7); const cam = S.mv(u, D, { x: 0, y: 0, z: 1.0 }, { x: mx - 960, y: my - 540, z: 2.0 }, K.ease);
        E.board(cam, t, { cards });
        S.label('1 OF 10', 1850, 106, seg(u, tg + .6, tg + 1.4), { align: 'right' });
      } },
  ];
})();
