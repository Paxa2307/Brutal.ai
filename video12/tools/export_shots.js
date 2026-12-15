// Dump engine/shots.js to build/shots.json for the audio mix (SFX on cuts, stamps, shakes).
const fs = require('fs'), vm = require('vm');
const ctx = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync('engine/timemap.js', 'utf8') + '\n' + fs.readFileSync('engine/shots.js', 'utf8') + '\nthis.S = SHOTS_DEF;', ctx);
const out = ctx.S.map(sh => ({
  s: sh.s, fx: sh.fx || 'cut', types: sh.els.map(e => e.type), split: !!sh.split, quiet: !!sh.quiet,
  stamps: sh.els.filter(e => e.type === 'stamp').map(e => e.at || 0), shake: sh.shake || [],
}));
fs.writeFileSync('build/shots.json', JSON.stringify(out));
console.log('shots', out.length);
