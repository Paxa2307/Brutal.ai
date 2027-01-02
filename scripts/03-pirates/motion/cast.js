// Cast of "So You Were Born Poor in 1700s London (and Became a Pirate)": 18th-century hair, hats, clothes and characters.
// Period type: IM Fell English for captions and print, IM Fell English SC for titles, Pinyon Script for quill handwriting.
window.EP_FONTS = ['40px "IM Fell English"', '40px "IM Fell English SC"', '40px "Pinyon Script"', 'italic 40px "IM Fell English"'];
S.font = (sz, kind = 'serif') => kind === 'type' ? `${sz}px "IM Fell English"` : kind === 'script' ? `${sz}px "Pinyon Script"` : kind === 'italic' ? `italic ${sz}px "IM Fell English"` : `${sz}px "IM Fell English SC"`;

(function () {
  const C = () => K.ctx();
  // ---------- hair ----------
  // queue: natural hair pulled back and tied with a ribbon (most men of the period)
  K.HAIR.queue = { back: (ch) => { const R = ch.headR || 58, c = ch.hairCol;
      K.blob([[-R * 1.02, -R * .1], [-R * .95, -R * .95], [0, -R * 1.22], [R * .95, -R * .95], [R * 1.02, -R * .1], [R * .9, R * .25], [-R * .9, R * .25]], c, { lift: 2 });
      K.blob([[R * .78, R * .1], [R * 1.02, R * .05], [R * 1.1, R * .75], [R * .95, R * 1.15], [R * .82, R * .7]], K.shade(c, -.1), { lift: 2 });
      K.rect(R * .8, R * .12, R * .32, R * .12, ch.ribbon || '#1c1a1a', { lift: 2, shadow: .2, key: 'rib' + R }); },
    front: (ch, turn) => { const R = ch.headR || 58, c = ch.hairCol;
      K.blob([[-R * 1.03, -R * .12], [-R * .98, -R * .9], [-R * .35, -R * 1.22], [R * .45, -R * 1.2], [R * 1.0, -R * .88], [R * 1.03, -R * .12], [R * .88, -R * .55], [R * .2 + turn * 8, -R * .78], [-R * .4, -R * .72], [-R * .88, -R * .5]], c, { lift: 4 });
      K.curveLine([-R * .7, -R * .82], [0, -R * 1.08], [R * .7, -R * .86], K.shade(c, .3), 2, .4); } },
  // loose long hair (women, or a sailor gone native)
  K.HAIR.long = { back: (ch) => { const R = ch.headR || 58, c = ch.hairCol;
      K.blob([[-R * 1.1, -R * .6], [0, -R * 1.3], [R * 1.1, -R * .6], [R * 1.14, R * .5], [R * 1.02, R * (ch.hairLen || 1.35)], [R * .55, R * ((ch.hairLen || 1.35) + .1)], [-R * .55, R * ((ch.hairLen || 1.35) + .1)], [-R * 1.02, R * (ch.hairLen || 1.35)], [-R * 1.14, R * .5]], c, { lift: 3 }); },
    front: (ch, turn) => { const R = ch.headR || 58, c = ch.hairCol;
      K.blob([[-R * 1.08, R * .2], [-R * 1.02, -R * .92], [-R * .2, -R * 1.3], [R * .7, -R * 1.18], [R * 1.08, -R * .6], [R * 1.05, R * .2], [R * .82, -R * .5], [R * .1 + turn * 8, -R * .9], [-R * .55, -R * .62], [-R * .86, -R * .2]], c, { lift: 4 });
      K.curveLine([R * .1 + turn * 8, -R * .9], [-R * .5, -R * 1.1], [-R * .95, -R * .5], K.shade(c, .3), 2, .5); } },
  // short periwig: powdered, rolled curls over the ears (gentlemen, officers, clerks)
  K.HAIR.periwig = { back: (ch) => { const R = ch.headR || 58, c = ch.hairCol || '#e6e0d4';
      K.blob([[-R * 1.1, -R * .5], [0, -R * 1.3], [R * 1.1, -R * .5], [R * 1.15, R * .4], [-R * 1.15, R * .4]], c, { lift: 2 }); },
    front: (ch) => { const R = ch.headR || 58, c = ch.hairCol || '#e6e0d4', d = K.shade(c, -.12);
      K.blob([[-R * 1.02, -R * .35], [-R * .95, -R * 1.0], [-R * .2, -R * 1.3], [R * .55, -R * 1.25], [R * 1.0, -R * .95], [R * 1.02, -R * .35], [R * .8, -R * .72], [0, -R * .86], [-R * .8, -R * .72]], c, { lift: 4 });
      for (const sd of [-1, 1]) for (let k = 0; k < 2; k++) K.ellipse(sd * R * 1.02, -R * .18 + k * R * .34, R * .24, R * .17, k ? d : c, { lift: 3 }); } },
  // full-bottomed wig: judges (long curls to the shoulders)
  K.HAIR.fullwig = { back: (ch) => { const R = ch.headR || 58, c = ch.hairCol || '#ece6da';
      K.blob([[-R * 1.25, -R * .6], [0, -R * 1.45], [R * 1.25, -R * .6], [R * 1.55, R * 1.0], [R * 1.4, R * 2.1], [R * .8, R * 2.2], [R * .7, R * .9], [-R * .7, R * .9], [-R * .8, R * 2.2], [-R * 1.4, R * 2.1], [-R * 1.55, R * 1.0]], c, { lift: 3 });
      const d = K.shade(c, -.1); for (const sd of [-1, 1]) for (let k = 0; k < 4; k++) K.ellipse(sd * R * (1.1 + (k % 2) * .18), R * (.1 + k * .5), R * .28, R * .2, d, { lift: 2 }); },
    front: (ch) => { const R = ch.headR || 58, c = ch.hairCol || '#ece6da';
      K.blob([[-R * 1.1, -R * .3], [-R * 1.0, -R * 1.1], [0, -R * 1.5], [R * 1.0, -R * 1.1], [R * 1.1, -R * .3], [R * .78, -R * .7], [0, -R * .86], [-R * .78, -R * .7]], c, { lift: 4 });
      K.line([[0, -R * 1.45], [0, -R * .88]], K.shade(c, -.2), 2, { alpha: .6 }); } },
  // add a beard to any hair style; kind 'full' (long, Teach) or 'short' (rough sailor)
  K.withBeard = (base, kind = 'short', col) => ({ back: base.back, front: (ch, turn) => { if (base.front) base.front(ch, turn); const R = ch.headR || 58, c = col || ch.beardCol || ch.hairCol;
      const L = kind === 'full' ? 2.15 : 1.25, fx = turn * R * .35, my = R * .55 + (ch.mouthY || 0);
      K.blob([[-R * .98, -R * .05], [-R * .86, R * .62], [-R * .45 + fx * .3, my + R * .12], [fx, my + R * .2], [R * .45 + fx * .3, my + R * .12], [R * .86, R * .62], [R * .98, -R * .05], [R * 1.0, R * .5], [R * .6 + fx * .2, R * L * .9], [fx * .2, R * L], [-R * .6 + fx * .2, R * L * .9], [-R * 1.0, R * .5]], c, { lift: 4 });
      if (kind === 'full') for (let k = -1; k <= 1; k++) K.line([[fx * .2 + k * R * .22, R * 1.1], [fx * .2 + k * R * .26, R * 1.9]], K.shade(c, .25), 2.5, { alpha: .5 });
      // moustache over the beard
      const mw = R * .36; K.blob([[fx - mw * 1.3, my - R * .02], [fx - mw * .3, my - R * .2], [fx, my - R * .14], [fx + mw * .3, my - R * .2], [fx + mw * 1.3, my - R * .02], [fx + mw * .4, my - R * .07], [fx - mw * .4, my - R * .07]], c, { lift: 3 });
      if (ch.braids) for (const sd of [-1, 1]) { K.rect(fx * .2 + sd * R * .3 - 5, R * 1.6, 10, R * .5, c, { lift: 3, key: 'brd' + sd }); K.rect(fx * .2 + sd * R * .3 - 8, R * 1.98, 16, 8, '#a8241c', { lift: 2, key: 'brr' + sd }); } } });

  // ---------- hats ----------
  // tricorne (cocked hat): three corners; trim 'gold' for captains and officers; feather for the show-off
  K.HATS.tricorne = (ch, turn) => { const R = ch.headR || 58, c = ch.hatCol || '#221c18', sx = turn * R * .12;
    K.ellipse(sx, -R * 1.02, R * .86, R * .5, K.shade(c, -.15), { lift: 4 });
    K.blob([[sx - R * 1.62, -R * 1.32], [sx - R * 1.2, -R * .8], [sx - R * .5, -R * .66], [sx, -R * .5], [sx + R * .5, -R * .66], [sx + R * 1.2, -R * .8], [sx + R * 1.62, -R * 1.32], [sx + R * 1.1, -R * 1.08], [sx + R * .45, -R * 1.02], [sx, -R * 1.12], [sx - R * .45, -R * 1.02], [sx - R * 1.1, -R * 1.08]], c, { lift: 6 });
    if (ch.hatTrim) { const tc = ch.hatTrim === 'gold' ? '#d2aa4a' : ch.hatTrim; K.curveLine([sx - R * 1.58, -R * 1.28], [sx - R * .8, -R * .62], [sx, -R * .56], tc, 5, .95); K.curveLine([sx, -R * .56], [sx + R * .8, -R * .62], [sx + R * 1.58, -R * 1.28], tc, 5, .95); }
    if (ch.feather) { const f = ch.feather; K.blob([[sx + R * .5, -R * 1.02], [sx + R * .2, -R * 1.5], [sx - R * .35, -R * 1.9], [sx - R * .9, -R * 2.0], [sx - R * .5, -R * 1.78], [sx - R * .05, -R * 1.4], [sx + R * .35, -R * .98]], f, { lift: 5 });
      K.curveLine([sx + R * .45, -R * 1.0], [sx, -R * 1.55], [sx - R * .8, -R * 1.95], K.shade(f, -.3), 2, .7); }
    if (ch.cockade) K.ellipse(sx - R * .9, -R * .92, R * .16, R * .16, ch.cockade, { lift: 3 }); };
  // knitted Monmouth cap (sailors)
  K.HATS.knit = (ch, turn) => { const R = ch.headR || 58, c = ch.hatCol || '#8a2a22';
    K.blob([[-R * 1.06, -R * .5], [-R * .98, -R * 1.1], [-R * .3, -R * 1.5], [R * .45, -R * 1.52], [R * 1.0, -R * 1.12], [R * 1.08, -R * .5]], c, { lift: 5 });
    K.rect(-R * 1.1, -R * .72, R * 2.2, R * .28, K.shade(c, -.15), { lift: 3, key: 'knb' + R });
    for (let k = -3; k <= 3; k++) K.line([[k * R * .28, -R * .7], [k * R * .24, -R * 1.25 + Math.abs(k) * R * .08]], K.shade(c, -.25), 1.5, { alpha: .45 }); };
  // head scarf knotted at the side (pirates)
  K.HATS.bandana = (ch, turn) => { const R = ch.headR || 58, c = ch.hatCol || '#a8241c';
    K.blob([[-R * 1.06, -R * .38], [-R * .98, -R * 1.02], [-R * .2, -R * 1.28], [R * .6, -R * 1.2], [R * 1.05, -R * .9], [R * 1.08, -R * .38], [R * .7, -R * .62], [0, -R * .68], [-R * .7, -R * .62]], c, { lift: 5 });
    K.blob([[R * .95, -R * .55], [R * 1.35, -R * .4], [R * 1.42, R * .2], [R * 1.2, R * .05], [R * 1.05, -R * .2]], K.shade(c, -.15), { lift: 4 });
    if (ch.dots !== false) { C().save(); C().fillStyle = 'rgba(255,240,220,.7)'; for (let i = 0; i < 9; i++) { C().beginPath(); C().arc(-R * .7 + (i % 5) * R * .35, -R * .85 - Math.floor(i / 5) * R * .22, 3.2, 0, 7); C().fill(); } C().restore(); } };
  // mob cap: white linen cap (women)
  K.HATS.mobcap = (ch) => { const R = ch.headR || 58, c = ch.hatCol || '#f4efe4';
    const pts = []; for (let i = 0; i <= 16; i++) { const a = Math.PI * (1.05 + i / 16 * .9), rr = R * (1.22 + (i % 2) * .08); pts.push([Math.cos(a) * rr, -R * .35 + Math.sin(a) * rr * .92]); }
    K.blob(pts, c, { lift: 5 }); K.curveLine([-R * 1.05, -R * .55], [0, -R * .78], [R * 1.05, -R * .55], K.shade(c, -.2), 3, .7);
    if (ch.capRibbon) K.rect(-R * .95, -R * .62, R * 1.9, R * .12, ch.capRibbon, { lift: 2, key: 'cr' + R }); };
  // chaplain / clerk: plain black hat with a round brim
  K.HATS.round = (ch) => { const R = ch.headR || 58, c = ch.hatCol || '#1c1a1a';
    K.ellipse(0, -R * .7, R * 1.5, R * .24, c, { lift: 6 }); K.ellipse(0, -R * 1.02, R * .86, R * .48, c, { lift: 5 }); };

  // ---------- clothes ----------
  // sailor: loose linen shirt open at the neck, neckerchief, optional short waistcoat or jacket
  K.OUTFITS.slops = (ch, w, h) => { const sh = ch.shirt || '#e9e2cf', d = K.shade(sh, -.18);
    K.blob([[-w * .64, -h], [w * .64, -h], [w * .76, -h * .35], [w * .72, 0], [-w * .72, 0], [-w * .76, -h * .35]], sh, { lift: 6 });
    K.poly([[-w * .14, -h * 1.0], [w * .14, -h * 1.0], [0, -h * .72]], K.shade(ch.skin, -.08), { lift: 2 });
    for (let k = -2; k <= 2; k++) K.line([[k * w * .25, -h * .6], [k * w * .3, -h * .04]], d, 1.6, { alpha: .45 });
    if (ch.stripes) { C().save(); C().globalAlpha = .55; for (let k = 0; k < 6; k++) K.rect(-w * .7, -h * .88 + k * h * .15, w * 1.4, h * .05, ch.stripes, { lift: 0, shadow: 0, key: 'str' + k }); C().restore(); }
    if (ch.vest) { const v = ch.vest; K.poly([[-w * .64, -h], [-w * .12, -h * .96], [-w * .08, -h * .1], [-w * .7, 0]], v, { lift: 3 }); K.poly([[w * .64, -h], [w * .12, -h * .96], [w * .08, -h * .1], [w * .7, 0]], v, { lift: 3 });
      for (let k = 0; k < 4; k++) K.ellipse(-w * .16, -h * .82 + k * h * .2, 3.5, 3.5, '#c9a45a', { lift: 1, texture: false }); }
    if (ch.kerchief) { K.blob([[-w * .42, -h * 1.02], [w * .42, -h * 1.02], [w * .2, -h * .9], [-w * .2, -h * .9]], ch.kerchief, { lift: 3 }); K.poly([[-w * .06, -h * .92], [w * .1, -h * .92], [w * .06, -h * .66], [-w * .02, -h * .7]], K.shade(ch.kerchief, -.1), { lift: 3 }); }
    K.rect(-w * .72, -h * .08, w * 1.44, h * .08, ch.belt || '#3a2a1c', { lift: 2, key: 'blt' });
    K.rect(-w * .12, -h * .1, w * .24, h * .12, '#b8a070', { lift: 2, key: 'bkl' });
    if (ch.sash) { K.blob([[-w * .74, -h * .2], [w * .74, -h * .22], [w * .76, -h * .06], [-w * .76, -h * .04]], ch.sash, { lift: 3 }); K.blob([[w * .5, -h * .14], [w * .72, -h * .1], [w * .8, h * .25], [w * .62, h * .28]], ch.sash, { lift: 3 }); }
    if (ch.pistol) { K.rect(-w * .5, -h * .26, w * .12, h * .3, '#5a3a22', { lift: 4, key: 'pst' }); K.rect(-w * .52, -h * .3, w * .52, h * .06, '#3a3a3e', { lift: 4, key: 'pstb' }); } };
  // rags: a child's torn shirt and rolled trousers (the foreshore)
  K.OUTFITS.rags = (ch, w, h) => { const c = ch.shirt || '#b8ab8e';
    K.blob([[-w * .62, -h], [w * .6, -h], [w * .72, -h * .4], [w * .7, -h * .02], [w * .45, h * .05], [w * .3, -h * .04], [w * .05, h * .06], [-w * .25, -h * .04], [-w * .5, h * .05], [-w * .72, -h * .02], [-w * .74, -h * .4]], c, { lift: 6 });
    K.poly([[-w * .14, -h], [w * .14, -h], [0, -h * .78]], K.shade(ch.skin, -.08), { lift: 2 });
    K.rect(w * .15, -h * .62, w * .3, w * .3, ch.patch || '#7a6a4a', { lift: 2, key: 'pch1' }); K.rect(-w * .5, -h * .3, w * .24, w * .22, ch.patch2 || '#6a7a6a', { lift: 2, key: 'pch2' });
    K.line([[-w * .3, -h * .9], [-w * .22, -h * .7]], K.shade(c, -.3), 2, { alpha: .5 });
    if (ch.braces) { K.line([[-w * .34, -h], [-w * .3, 0]], ch.braces, 6); K.line([[w * .34, -h], [w * .3, 0]], ch.braces, 6); } };
  // frock coat to the knees, waistcoat, cravat: captains, officers, gentlemen
  K.OUTFITS.frock = (ch, w, h) => { const c = ch.coat || '#7a1f1f', v = ch.vest || '#d9c28a', cuff = ch.cuff || K.shade(c, -.2);
    K.blob([[-w * .66, -h], [w * .66, -h], [w * .82, -h * .3], [w * 1.02, h * .62], [w * .2, h * .66], [0, h * .1], [-w * .2, h * .66], [-w * 1.02, h * .62], [-w * .82, -h * .3]], c, { lift: 6 });
    K.blob([[-w * .3, -h * .98], [w * .3, -h * .98], [w * .34, h * .05], [-w * .34, h * .05]], v, { lift: 3 });
    for (let k = 0; k < 6; k++) K.ellipse(0, -h * .82 + k * h * .17, 3.5, 3.5, K.shade(v, -.35), { lift: 1, texture: false });
    const lp = ch.lapel || K.shade(c, -.12); K.poly([[-w * .32, -h], [-w * .5, -h * .2], [-w * .32, -h * .2]], lp, { lift: 4 }); K.poly([[w * .32, -h], [w * .5, -h * .2], [w * .32, -h * .2]], lp, { lift: 4 });
    const bt = ch.buttons || '#d2aa4a'; for (let k = 0; k < 5; k++) { K.ellipse(-w * .43, -h * .82 + k * h * .14, 4.5, 4.5, bt, { lift: 1, texture: false }); K.ellipse(w * .43, -h * .82 + k * h * .14, 4.5, 4.5, bt, { lift: 1, texture: false }); }
    K.blob([[-w * .16, -h * 1.03], [w * .16, -h * 1.03], [w * .12, -h * .72], [0, -h * .64], [-w * .12, -h * .72]], ch.cravat || '#f4efe4', { lift: 4 });
    K.rect(-w * .98, h * .02, w * .5, h * .08, cuff, { lift: 2, key: 'pk1' }); K.rect(w * .48, h * .02, w * .5, h * .08, cuff, { lift: 2, key: 'pk2' });
    if (ch.sash) K.blob([[-w * .7, -h * .62], [-w * .4, -h * .8], [w * .72, -h * .08], [w * .6, h * .06]], ch.sash, { lift: 5 });
    if (ch.pistol) { K.rect(w * .2, -h * .5, w * .14, h * .32, '#5a3a22', { lift: 6, key: 'fpst' }); K.rect(w * .18, -h * .54, w * .5, h * .06, '#3a3a3e', { lift: 6, key: 'fpstb' }); }
    if (ch.whistle) { K.line([[-w * .14, -h * .96], [-w * .3, -h * .6]], '#c8ccd0', 2); K.rect(-w * .36, -h * .62, w * .16, h * .04, '#c8ccd0', { lift: 3, key: 'whs' }); } };
  // short sailor's jacket over the slops (Navy men, winter)
  K.OUTFITS.jacket = (ch, w, h) => { K.OUTFITS.slops({ ...ch, vest: null, sash: null, pistol: null }, w, h); const c = ch.coat || '#2c3a5a';
    K.poly([[-w * .66, -h], [-w * .14, -h * .98], [-w * .16, -h * .12], [-w * .76, -h * .1], [-w * .78, -h * .5]], c, { lift: 5 }); K.poly([[w * .66, -h], [w * .14, -h * .98], [w * .16, -h * .12], [w * .76, -h * .1], [w * .78, -h * .5]], c, { lift: 5 });
    for (let k = 0; k < 5; k++) { K.ellipse(-w * .2, -h * .84 + k * h * .16, 4, 4, '#c8ccd0', { lift: 1, texture: false }); K.ellipse(w * .2, -h * .84 + k * h * .16, 4, 4, '#c8ccd0', { lift: 1, texture: false }); }
    if (ch.whistle) { K.line([[w * .0, -h * .98], [w * .3, -h * .55]], '#c8ccd0', 2.2); K.rect(w * .26, -h * .58, w * .2, h * .05, '#d8dce0', { lift: 3, key: 'wsj' }); } };
  // bodice, fichu, apron and a long skirt to the ground (women)
  K.OUTFITS.gown = (ch, w, h) => { const c = ch.coat || '#5a3a4a', L = ch.legH || 110;
    K.blob([[-w * .62, -h * .45], [w * .62, -h * .45], [w * .95, L * .4], [w * 1.15, L * .98], [-w * 1.15, L * .98], [-w * .95, L * .4]], ch.skirt || c, { lift: 6 });
    for (let k = -2; k <= 2; k++) K.line([[k * w * .2, -h * .3], [k * w * .42, L * .95]], K.shade(ch.skirt || c, -.25), 2, { alpha: .4 });
    K.blob([[-w * .58, -h], [w * .58, -h], [w * .5, -h * .42], [0, -h * .3], [-w * .5, -h * .42]], c, { lift: 5 });
    for (let k = 0; k < 4; k++) K.line([[-w * .1, -h * .9 + k * h * .14], [w * .1, -h * .84 + k * h * .14]], K.shade(c, .35), 2, { alpha: .8 });
    K.blob([[-w * .6, -h * 1.02], [w * .6, -h * 1.02], [w * .3, -h * .72], [0, -h * .62], [-w * .3, -h * .72]], ch.fichu || '#f2ecdc', { lift: 4 });
    if (ch.apron !== false) K.blob([[-w * .45, -h * .38], [w * .45, -h * .38], [w * .6, L * .8], [-w * .6, L * .8]], ch.apron || '#ece4d0', { lift: 5 });
    if (ch.shawl) { K.blob([[-w * .75, -h * 1.0], [w * .75, -h * 1.0], [w * .8, -h * .55], [0, -h * .2], [-w * .8, -h * .55]], ch.shawl, { lift: 6 }); } };
  // long robe to the ground: judge (red), chaplain (black, white bands)
  K.OUTFITS.robe = (ch, w, h) => { const c = ch.coat || '#1c1a1a', L = ch.legH || 110;
    K.blob([[-w * .68, -h], [w * .68, -h], [w * .9, -h * .2], [w * 1.0, L * .98], [-w * 1.0, L * .98], [-w * .9, -h * .2]], c, { lift: 6 });
    for (let k = -2; k <= 2; k++) K.line([[k * w * .2, -h * .6], [k * w * .34, L * .95]], K.shade(c, -.25), 2, { alpha: .4 });
    if (ch.ermine) { K.blob([[-w * .7, -h], [w * .7, -h], [w * .8, -h * .7], [-w * .8, -h * .7]], '#f4f0e6', { lift: 5 }); C().save(); C().fillStyle = '#1c1a1a'; for (let i = 0; i < 7; i++) { C().fillRect(-w * .6 + i * w * .2, -h * .9 + (i % 2) * 8, 4, 8); } C().restore(); }
    if (ch.bands) { K.rect(-w * .12, -h * 1.0, w * .1, h * .22, '#f8f4ea', { lift: 3, key: 'bd1' }); K.rect(w * .02, -h * 1.0, w * .1, h * .22, '#f8f4ea', { lift: 3, key: 'bd2' }); } };
  // the condemned man's white shirt, no neckerchief
  K.OUTFITS.shirt = (ch, w, h) => { const c = ch.shirt || '#efe9da'; K.blob([[-w * .64, -h], [w * .64, -h], [w * .74, -h * .3], [w * .7, 0], [-w * .7, 0], [-w * .74, -h * .3]], c, { lift: 6 });
    K.poly([[-w * .14, -h], [w * .14, -h], [0, -h * .76]], K.shade(ch.skin, -.08), { lift: 2 }); for (let k = -2; k <= 2; k++) K.line([[k * w * .22, -h * .7], [k * w * .28, -h * .04]], K.shade(c, -.2), 1.6, { alpha: .45 }); };

  // ---------- cast ----------
  const SK = { fair: '#f1cfae', ruddy: '#ecb999', tan: '#d9a27a', weather: '#c98c66', dark: '#6b4430', deep: '#5a3626', pale: '#f4dcc4' };
  const HQ = K.HAIR.queue;
  window.CAST = {
    tom9:   { name: 'Tom, 9', age: 9, skin: SK.fair, headR: 60, scale: .72, bodyW: 58, bodyH: 148, legH: 100, armL: 70, hair: K.HAIR.messy, hairCol: '#6a4222', outfit: 'rags', shirt: '#b8ab8e', sleeve: '#b8ab8e', trousers: '#5a5040', shoes: '#c79a78', braces: '#4a3a2a', blush: .35, eyeSize: 1.15, iris: '#5a7a8a', freckles: 1, blinkOff: .3 },
    ned9:   { name: 'Ned, 9', age: 9, skin: SK.pale, headR: 58, scale: .74, bodyW: 60, bodyH: 150, legH: 102, armL: 70, hair: K.HAIR.slick, hairCol: '#c9a45a', browCol: '#8a6a3a', hat: 'knit', hatCol: '#5a6a4a', outfit: 'rags', shirt: '#a8a08a', sleeve: '#a8a08a', patch: '#5a4a3a', trousers: '#4a4a40', shoes: '#d8ac8a', blush: .4, eyeSize: 1.05, iris: '#4a6a8a', blinkOff: 1.7 },
    father: { name: 'Father (sailor)', age: 50, skin: SK.weather, headR: 58, bodyW: 72, bodyH: 178, legH: 122, hair: K.withBeard(HQ, 'short', '#6a6258'), hairCol: '#7a7268', hat: 'knit', hatCol: '#6a2a22', outfit: 'jacket', coat: '#2c3040', shirt: '#d8d0bc', sleeve: '#2c3040', kerchief: '#3a4a6a', trousers: '#8a8270', nose: 'long', iris: '#4a3a2a', eyeSize: .9, jaw: 1.1, blinkOff: .9 },
    mother: { name: 'Mother', age: 40, skin: SK.fair, headR: 54, bodyW: 60, bodyH: 158, legH: 110, hair: K.HAIR.bun, hairCol: '#5a3a22', hat: 'mobcap', outfit: 'gown', coat: '#4a4a5a', skirt: '#5a5040', sleeve: '#4a4a5a', apron: '#d8d0bc', shawl: '#6a4a3a', trousers: '#3a3430', iris: '#5a7a8a', blinkOff: 2.5 },
    parson: { name: "Parson's wife", age: 45, skin: SK.pale, headR: 54, bodyW: 60, bodyH: 160, legH: 112, hair: K.HAIR.bun, hairCol: '#8a7a6a', hat: 'mobcap', capRibbon: '#3a3a4a', outfit: 'gown', coat: '#2a2a32', skirt: '#2a2a32', sleeve: '#2a2a32', apron: false, fichu: '#f8f4ea', trousers: '#2a2a2a', iris: '#4a5a6a', eyeSize: .95, blinkOff: 1.2 },
    tom12:  { name: 'Tom, 12 (ship\'s boy)', age: 12, skin: SK.fair, headR: 58, scale: .8, bodyW: 60, bodyH: 158, legH: 108, armL: 74, hair: K.HAIR.messy, hairCol: '#6a4222', hat: 'knit', hatCol: '#8a2a22', outfit: 'slops', shirt: '#e2d9c2', sleeve: '#e2d9c2', trousers: '#c8bea4', shoes: '#c79a78', blush: .25, eyeSize: 1.1, iris: '#5a7a8a', freckles: 1, blinkOff: .3 },
    pike:   { name: 'Captain Pike', age: 50, skin: SK.ruddy, headR: 58, bodyW: 76, bodyH: 178, legH: 118, hair: K.HAIR.periwig, hairCol: '#e0d8c8', hat: 'tricorne', hatCol: '#1c1816', outfit: 'frock', coat: '#2a2a3a', vest: '#8a7040', sleeve: '#2a2a3a', buttons: '#c8ccd0', trousers: '#2a2a3a', nose: 'hook', jaw: 1.18, long: 1.05, iris: '#3a2a1c', eyeSize: .85, blinkOff: 2.9 },
    harris: { name: 'Harris', age: 58, skin: SK.weather, headR: 56, bodyW: 66, bodyH: 170, legH: 118, hair: K.withBeard(HQ, 'short', '#d8d2c8'), hairCol: '#c8c2b8', outfit: 'slops', shirt: '#cfc6ae', sleeve: '#cfc6ae', trousers: '#7a7260', kerchief: '#5a2a22', iris: '#4a5a6a', eyeSize: .9, blinkOff: 2.2 },
    clerk:  { name: 'Clerk', age: 40, skin: SK.pale, headR: 54, bodyW: 62, bodyH: 170, legH: 118, hair: K.HAIR.periwig, hairCol: '#d8d0c0', outfit: 'frock', coat: '#3a3430', vest: '#5a4a3a', sleeve: '#3a3430', buttons: '#5a4a3a', trousers: '#2a2a2a', glasses: 1, nose: 'long', iris: '#3a3a3a', eyeSize: .85, blinkOff: 1.4 },
    tom15:  { name: 'Tom, 15 (privateer)', age: 15, skin: SK.tan, headR: 56, scale: .9, bodyW: 62, bodyH: 170, legH: 120, armL: 80, hair: HQ, hairCol: '#6a4222', hat: 'tricorne', hatCol: '#3a2a1c', feather: '#e8d8b0', outfit: 'slops', shirt: '#ece4d0', sleeve: '#ece4d0', vest: '#5a6a3a', kerchief: '#a8241c', trousers: '#c8bea4', iris: '#5a7a8a', freckles: 1, blush: .15, blinkOff: .3 },
    tom17:  { name: 'Tom, 17', age: 17, skin: SK.tan, headR: 56, scale: .95, bodyW: 64, bodyH: 174, legH: 124, hair: HQ, hairCol: '#6a4222', hat: 'knit', hatCol: '#3a4a5a', outfit: 'slops', shirt: '#ddd4bc', sleeve: '#ddd4bc', kerchief: '#3a4a6a', trousers: '#b8ae94', iris: '#5a7a8a', freckles: 1, blinkOff: .3 },
    ned17:  { name: 'Ned, 17 (Navy)', age: 17, skin: SK.pale, headR: 56, scale: .95, bodyW: 64, bodyH: 174, legH: 124, hair: HQ, hairCol: '#c9a45a', browCol: '#8a6a3a', hat: 'knit', hatCol: '#2c3a5a', outfit: 'jacket', coat: '#2c3a5a', sleeve: '#2c3a5a', shirt: '#ece4d0', kerchief: '#1c1c22', trousers: '#d8d0bc', iris: '#4a6a8a', blush: .25, blinkOff: 1.7 },
    sam:    { name: 'Sam Hatch', age: 30, skin: SK.ruddy, headR: 57, bodyW: 70, bodyH: 176, legH: 122, hair: K.withBeard(HQ, 'short', '#8a4a22'), hairCol: '#9a5a2a', hat: 'knit', hatCol: '#4a5a3a', outfit: 'slops', shirt: '#d8ceb4', sleeve: '#d8ceb4', trousers: '#8a806a', jaw: 1.2, iris: '#4a6a4a', eyeSize: .9, scar: 1, blinkOff: 2.6 },
    merchCap: { name: 'Merchant captain', age: 45, skin: SK.ruddy, headR: 56, bodyW: 74, bodyH: 176, legH: 120, hair: K.HAIR.periwig, hairCol: '#c8c0b0', hat: 'tricorne', hatCol: '#2a2420', outfit: 'frock', coat: '#3a4a3a', vest: '#c8b080', sleeve: '#3a4a3a', trousers: '#3a4a3a', jaw: 1.15, nose: 'long', iris: '#3a2a1c', blinkOff: 1.0 },
    price:  { name: 'Evan Price', age: 38, skin: SK.weather, headR: 60, bodyW: 82, bodyH: 184, legH: 124, hair: K.withBeard(K.HAIR.long, 'short', '#3a2a1c'), hairCol: '#3a2a1c', hat: 'bandana', hatCol: '#1c2a4a', outfit: 'slops', shirt: '#e2d8c0', sleeve: '#e2d8c0', vest: '#6a2a1c', sash: '#a8241c', pistol: 1, trousers: '#5a4a3a', jaw: 1.25, iris: '#2a2a2a', eyeSize: .85, blinkOff: 1.9 },
    tom19:  { name: 'Tom, 19 (pirate)', age: 19, skin: SK.tan, headR: 56, bodyW: 66, bodyH: 178, legH: 126, hair: HQ, hairCol: '#6a4222', hat: 'bandana', hatCol: '#a8241c', outfit: 'slops', shirt: '#ece4d0', sleeve: '#ece4d0', kerchief: '#2a3a5a', trousers: '#b8ae94', iris: '#5a7a8a', freckles: 1, blinkOff: .3 },
    quamino: { name: 'Quamino', age: 19, skin: SK.deep, headR: 56, bodyW: 66, bodyH: 178, legH: 128, hair: K.HAIR.bald, hairCol: '#1a1410', browCol: '#1a1410', outfit: 'slops', shirt: '#e8dcc0', sleeve: '#e8dcc0', trousers: '#6a5a44', iris: '#2a1a10', eyeSize: 1.0, jaw: 1.05, blinkOff: 1.1 },
    tom21:  { name: 'Tom, 21 (gunner)', age: 21, skin: SK.tan, headR: 56, bodyW: 68, bodyH: 180, legH: 126, hair: HQ, hairCol: '#5a3a1c', hat: 'tricorne', hatCol: '#3a2a1c', feather: '#e8d8b0', outfit: 'slops', shirt: '#ece4d0', sleeve: '#ece4d0', vest: '#2a4a5a', kerchief: '#a8241c', belt: '#2a1c12', trousers: '#b8ae94', iris: '#5a7a8a', freckles: 1, stubble: 1, blinkOff: .3 },
    mary:   { name: 'Mary Hale', age: 20, skin: SK.fair, headR: 54, bodyW: 58, bodyH: 160, legH: 114, hair: K.HAIR.long, hairCol: '#a8582a', outfit: 'gown', coat: '#3a6a6a', skirt: '#8a5a3a', sleeve: '#ece4d0', fichu: '#f4eedc', apron: '#efe6d0', trousers: '#3a3430', iris: '#3f6a4a', blush: .45, eyeSize: 1.08, freckles: 1, blinkOff: 3.3 },
    hornigold: { name: 'Benjamin Hornigold', age: 38, skin: SK.ruddy, headR: 58, bodyW: 76, bodyH: 178, legH: 120, hair: K.withBeard(K.HAIR.queue, 'short', '#8a8276'), hairCol: '#9a9286', hat: 'tricorne', hatCol: '#2a2420', outfit: 'frock', coat: '#4a3a2a', vest: '#8a7a5a', sleeve: '#4a3a2a', trousers: '#4a3a2a', jaw: 1.15, iris: '#3a4a5a', eyeSize: .9, blinkOff: 2.0 },
    teach:  { name: 'Edward Teach', age: 38, skin: SK.ruddy, headR: 58, bodyW: 80, bodyH: 190, legH: 130, hair: K.withBeard(K.HAIR.long, 'full', '#141010'), hairCol: '#141010', braids: 1, hat: 'tricorne', hatCol: '#141010', outfit: 'frock', coat: '#1c1c22', vest: '#5a1a1a', sleeve: '#1c1c22', sash: '#5a1a1a', pistol: 1, trousers: '#1c1c22', iris: '#2a1a10', eyeSize: .9, browW: 1.4, blinkOff: 1.3 },
    bellamy: { name: 'Sam Bellamy', age: 28, skin: SK.fair, headR: 56, bodyW: 68, bodyH: 178, legH: 126, hair: K.HAIR.long, hairCol: '#1c1410', hat: 'tricorne', hatCol: '#1c1816', outfit: 'frock', coat: '#1c1c22', vest: '#d2c08a', sleeve: '#1c1c22', trousers: '#2a2420', iris: '#3a2a1c', blinkOff: 2.6 },
    tom22:  { name: 'Tom, 22 (quartermaster)', age: 22, skin: SK.tan, headR: 56, bodyW: 68, bodyH: 180, legH: 126, hair: HQ, hairCol: '#5a3a1c', hat: 'tricorne', hatCol: '#3a2a1c', feather: '#e8d8b0', outfit: 'slops', shirt: '#ece4d0', sleeve: '#ece4d0', vest: '#6a3a1c', sash: '#a8241c', pistol: 1, kerchief: '#2a3a5a', trousers: '#b8ae94', iris: '#5a7a8a', freckles: 1, stubble: 1, blinkOff: .3 },
    rogers: { name: 'Woodes Rogers', age: 39, skin: SK.pale, headR: 56, bodyW: 72, bodyH: 178, legH: 120, hair: K.HAIR.periwig, hairCol: '#e8e2d6', hat: 'tricorne', hatCol: '#1c1816', hatTrim: 'gold', outfit: 'frock', coat: '#1c2a4a', vest: '#e8d8a8', sleeve: '#1c2a4a', trousers: '#e8e2d6', scar: 1, jaw: 1.1, iris: '#3a4a5a', blinkOff: 1.6 },
    will:   { name: 'Will (baby)', age: 1, skin: SK.fair, headR: 62, scale: .34, bodyW: 60, bodyH: 100, legH: 50, armL: 44, hair: K.HAIR.messy, hairCol: '#a8582a', outfit: 'rags', shirt: '#f2ecdc', sleeve: '#f2ecdc', trousers: '#f2ecdc', shoes: '#f1cfae', blush: .6, eyeSize: 1.3, iris: '#3f6a4a', blinkOff: .6 },
    tom24:  { name: 'Captain Cole', age: 24, skin: SK.tan, headR: 56, bodyW: 70, bodyH: 182, legH: 126, hair: HQ, hairCol: '#5a3a1c', ribbon: '#a8241c', hat: 'tricorne', hatCol: '#2a1c14', hatTrim: 'gold', feather: '#f2e8d0', outfit: 'frock', coat: '#7a1f1f', vest: '#d9c28a', sleeve: '#7a1f1f', cuff: '#5a1414', sash: '#1c2a4a', pistol: 1, trousers: '#d8ceb4', iris: '#5a7a8a', freckles: 1, stubble: 1, jaw: 1.05, blinkOff: .3 },
    quaminoQM: { name: 'Quamino, quartermaster', age: 23, skin: SK.deep, headR: 56, bodyW: 70, bodyH: 180, legH: 128, hair: K.HAIR.bald, hairCol: '#1a1410', browCol: '#1a1410', hat: 'bandana', hatCol: '#d2aa4a', dots: false, outfit: 'slops', shirt: '#ece4d0', sleeve: '#ece4d0', vest: '#1c4a3a', sash: '#d2aa4a', pistol: 1, trousers: '#5a4a3a', iris: '#2a1a10', jaw: 1.08, blinkOff: 1.1 },
    ned25:  { name: 'Ned Barlow, boatswain', age: 25, skin: SK.ruddy, headR: 56, bodyW: 68, bodyH: 178, legH: 124, hair: HQ, hairCol: '#b8944a', browCol: '#8a6a3a', hat: 'knit', hatCol: '#2c3a5a', outfit: 'jacket', coat: '#24304a', sleeve: '#24304a', shirt: '#ece4d0', kerchief: '#1c1c22', whistle: 1, trousers: '#d8d0bc', iris: '#4a6a8a', jaw: 1.08, blinkOff: 1.7 },
    navyCap: { name: 'Navy captain', age: 45, skin: SK.pale, headR: 56, bodyW: 74, bodyH: 178, legH: 120, hair: K.HAIR.periwig, hairCol: '#e8e2d6', hat: 'tricorne', hatCol: '#141414', hatTrim: 'gold', outfit: 'frock', coat: '#1c2a4a', vest: '#e8d8a8', sleeve: '#1c2a4a', trousers: '#e8e2d6', jaw: 1.12, nose: 'long', iris: '#3a4a5a', eyeSize: .88, blinkOff: 2.2 },
    tom26:  { name: 'Tom, 26 (prisoner)', age: 26, skin: SK.tan, headR: 56, bodyW: 66, bodyH: 180, legH: 126, hair: K.withBeard(K.HAIR.long, 'short', '#5a3a1c'), hairCol: '#5a3a1c', outfit: 'shirt', shirt: '#cfc6b0', sleeve: '#cfc6b0', trousers: '#8a806a', iris: '#5a7a8a', freckles: 1, blinkOff: .3 },
    tom27:  { name: 'Tom, 27 (the gallows)', age: 27, skin: SK.tan, headR: 56, bodyW: 66, bodyH: 180, legH: 126, hair: K.withBeard(K.HAIR.queue, 'short', '#5a3a1c'), hairCol: '#5a3a1c', outfit: 'shirt', shirt: '#f2ecde', sleeve: '#f2ecde', trousers: '#6a6250', iris: '#5a7a8a', freckles: 1, blinkOff: .3 },
    judge:  { name: 'Admiralty judge', age: 62, skin: SK.pale, headR: 56, bodyW: 76, bodyH: 176, legH: 118, hair: K.HAIR.fullwig, hairCol: '#ece6da', outfit: 'robe', coat: '#8a1c1c', ermine: 1, sleeve: '#8a1c1c', trousers: '#2a2a2a', nose: 'hook', jaw: 1.15, long: 1.08, iris: '#3a3a3a', eyeSize: .82, blinkOff: 2.9 },
    chaplain: { name: 'Chaplain', age: 55, skin: SK.pale, headR: 55, bodyW: 66, bodyH: 174, legH: 118, hair: K.HAIR.periwig, hairCol: '#d8d0c0', hat: 'round', outfit: 'robe', coat: '#1c1a1a', bands: 1, sleeve: '#1c1a1a', trousers: '#1c1a1a', iris: '#4a4a4a', eyeSize: .9, blinkOff: 1.2 },
    marshal: { name: 'Admiralty marshal', age: 48, skin: SK.ruddy, headR: 56, bodyW: 72, bodyH: 178, legH: 120, hair: K.HAIR.periwig, hairCol: '#e0d8c8', hat: 'tricorne', hatCol: '#141414', hatTrim: 'gold', outfit: 'frock', coat: '#1a1a22', vest: '#8a1c1c', sleeve: '#1a1a22', trousers: '#1a1a22', jaw: 1.1, iris: '#3a2a1c', blinkOff: 2.4 },
    motherOld: { name: 'Mother, 58', age: 58, skin: SK.fair, headR: 54, bodyW: 60, bodyH: 156, legH: 108, hair: K.HAIR.bun, hairCol: '#a8a098', hat: 'mobcap', outfit: 'gown', coat: '#3a3a44', skirt: '#4a4438', sleeve: '#3a3a44', apron: '#cfc6b0', shawl: '#2a2a30', trousers: '#2a2830', iris: '#5a7a8a', blinkOff: 2.5 },
    boy12:  { name: 'New ship\'s boy', age: 12, skin: SK.ruddy, headR: 58, scale: .8, bodyW: 60, bodyH: 158, legH: 108, armL: 74, hair: K.HAIR.messy, hairCol: '#2a1c14', hat: 'knit', hatCol: '#5a6a3a', outfit: 'slops', shirt: '#e2d9c2', sleeve: '#e2d9c2', trousers: '#c8bea4', shoes: '#c08a68', blush: .3, eyeSize: 1.12, iris: '#4a3a2a', blinkOff: 1.0 },
  };
  CAST.ned40 = CAST.ned25;
  CAST.quaminoChain = { ...CAST.quamino, name: 'Quamino (in chains)', shirt: '#9a8a70', sleeve: '#6b4430', outfit: 'rags', trousers: '#7a6a54', shoes: SK.deep };
  CAST.tom20 = { ...CAST.tom19, name: 'Tom, 20', stubble: 1 };
  CAST.mary22 = { ...CAST.mary, name: 'Mary, 22', coat: '#2a4a5a', skirt: '#6a4a3a' };
  // 18th-century passers-by and crews, stable per seed
  const pick = (r, a) => a[Math.floor(r() * a.length) % a.length];
  const makePerson0 = (seed, o = {}) => { const r = K.rng(seed * 7919 + 13);
    const female = o.female ?? ((o.kind === 'sailor' || o.kind === 'pirate') ? (r(), false) : r() < .35), skin = pick(r, ['#f1cfae', '#ecb999', '#d9a27a', '#c98c66', '#8a5a3a', '#6b4430', '#f4dcc4']), hairCol = pick(r, ['#2a1c14', '#5a3a1c', '#8a5a2a', '#c9a45a', '#7a7268', '#1a1410', '#a8582a']);
    const base = { name: 'extra', age: 18 + Math.floor(r() * 40), skin, headR: 52 + r() * 8, bodyW: 60 + r() * 16, bodyH: 160 + r() * 24, legH: 110 + r() * 18, hairCol, iris: pick(r, ['#4a3a2a', '#3a2a1c', '#4a6a8a', '#3f6a4a']), blinkOff: r() * 3.7, jaw: .95 + r() * .25, eyeSize: .85 + r() * .25, nose: pick(r, [null, null, 'long', 'hook']) };
    if (female) return { ...base, hair: K.HAIR.bun, hat: r() < .7 ? 'mobcap' : null, outfit: 'gown', coat: pick(r, ['#5a3a4a', '#3a4a5a', '#5a5040', '#6a4a3a', '#4a5a4a']), skirt: pick(r, ['#5a5040', '#4a3a3a', '#3a3a4a', '#6a5a44']), sleeve: '#d8d0bc', apron: pick(r, ['#ece4d0', '#d8d0bc', false]), shawl: r() < .4 ? pick(r, ['#6a4a3a', '#3a3a4a', '#7a2a22']) : null, trousers: '#2a2830', ...(o.extra || {}) };
    const kind = o.kind || pick(r, ['sailor', 'sailor', 'sailor', 'town']);
    if (kind === 'sailor' || kind === 'pirate') { const p = kind === 'pirate';
      const hair = r() < .4 ? K.withBeard(K.HAIR.queue, 'short') : K.HAIR.queue;
      return { ...base, hair, hat: pick(r, p ? ['bandana', 'bandana', 'tricorne', 'knit', null] : ['knit', 'knit', 'tricorne', null]), hatCol: pick(r, ['#8a2a22', '#3a4a5a', '#4a5a3a', '#2a2420', '#a8241c', '#1c2a4a', '#6a5a2a']), hatDark: pick(r, ['#1c1816', '#2a2420', '#3a2a1c', '#2a2a30']), outfit: 'slops', shirt: pick(r, ['#e9e2cf', '#d8ceb4', '#cfc6ae', '#e2d8c0']), sleeve: null, vest: r() < .4 ? pick(r, ['#6a2a1c', '#2a4a5a', '#5a6a3a', '#3a3430']) : null, kerchief: r() < .6 ? pick(r, ['#a8241c', '#2a3a5a', '#1c1c22', '#d2aa4a']) : null, sash: p && r() < .5 ? pick(r, ['#a8241c', '#1c4a3a', '#d2aa4a']) : null, pistol: p && r() < .4, stripes: !p && r() < .2 ? '#3a4a6a' : null, trousers: pick(r, ['#c8bea4', '#b8ae94', '#8a806a', '#5a4a3a']), stubble: r() < .5 ? 1 : 0, ...(o.extra || {}) }; }
    return { ...base, hair: r() < .5 ? K.HAIR.periwig : K.HAIR.queue, hairCol: r() < .5 ? '#d8d0c0' : hairCol, hat: pick(r, ['tricorne', 'tricorne', 'round', null]), hatCol: '#1c1816', outfit: 'frock', coat: pick(r, ['#3a3430', '#4a3a2a', '#2a3a4a', '#5a4a3a', '#3a4a3a']), vest: pick(r, ['#8a7a5a', '#5a4a3a', '#c8b080']), sleeve: null, buttons: '#c9a45a', trousers: '#2a2a2a', ...(o.extra || {}) };
  };
  const makePerson = (seed, o) => { const p = makePerson0(seed, o); if (p.hat === 'tricorne' && p.hatDark) p.hatCol = p.hatDark; return p; };
  window.E_person = (seed, o) => { const p = makePerson(seed, o); if (!p.sleeve) p.sleeve = p.outfit === 'slops' ? p.shirt : p.coat; return p; };
})();
