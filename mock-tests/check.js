// Validates data/dNN.js files: node check.js
const fs = require('fs'), vm = require('vm');
const want = { T: 30, L: 4, R: 18, G: 6, H: 4, E: 4, M: 4 };
const days = {}, seen = new Map();
let errs = 0;
const err = (m) => { errs++; console.log('ERR', m); };
const ctx = { D: (n, q) => { days[n] = q; } };
vm.createContext(ctx);
for (const f of fs.readdirSync(__dirname + '/data').filter((f) => /^d\d\d\.js$/.test(f)).sort()) {
  try { vm.runInContext(fs.readFileSync(__dirname + '/data/' + f, 'utf8'), ctx, { filename: f }); }
  catch (e) { err(f + ': ' + e.message); }
}
for (const [n, qs] of Object.entries(days)) {
  const cnt = {}, pos = [0, 0, 0, 0];
  qs.forEach((q, i) => {
    const id = `d${n}#${i + 1}`;
    const [s, topic, text, opts, ans, expl] = q;
    cnt[s] = (cnt[s] || 0) + 1;
    if (!want[s]) err(`${id} bad section ${s}`);
    if (!topic || !text || !expl) err(`${id} missing field`);
    if (!Array.isArray(opts) || opts.length !== 4) err(`${id} needs 4 options`);
    else if (new Set(opts.map((o) => String(o).trim().toLowerCase())).size !== 4) err(`${id} duplicate options`);
    if (!(ans >= 0 && ans <= 3 && Number.isInteger(ans))) err(`${id} bad answer index`);
    else pos[ans]++;
    if (q.length > 7) err(`${id} too many fields`);
    const key = (text + '|' + [...(opts || [])].sort().join('|')).toLowerCase().replace(/[^a-z0-9ऀ-ॿ|]/g, '');
    if (seen.has(key)) err(`${id} duplicate question of ${seen.get(key)}`);
    else seen.set(key, id);
  });
  const k = qs.length > 70 ? 2 : 1; // full-length papers (Days 59-60) are twice a day paper
  for (const s in want) if ((cnt[s] || 0) !== want[s] * k) err(`day ${n}: section ${s} has ${cnt[s] || 0}, want ${want[s] * k}`);
  console.log(`day ${n}: ${qs.length} q, answer positions ${pos.join('/')}`);
}
console.log(errs ? `${errs} error(s)` : `OK, ${Object.keys(days).length} day(s)`);
process.exit(errs ? 1 : 0);
