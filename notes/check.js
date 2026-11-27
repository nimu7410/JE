// Validates data/nNN.js files: node check.js
const fs = require('fs'), vm = require('vm');
const days = {};
let errs = 0;
const err = (m) => { errs++; console.log('ERR', m); };
const ctx = { N: (n, d) => { if (days[n]) err(`day ${n} defined twice`); days[n] = d; } };
vm.createContext(ctx);
for (const f of fs.readdirSync(__dirname + '/data').filter((f) => /^n\d\d\.js$/.test(f)).sort()) {
  try { vm.runInContext(fs.readFileSync(__dirname + '/data/' + f, 'utf8'), ctx, { filename: f }); }
  catch (e) { err(f + ': ' + e.message); }
}
const balanced = (s) => (s.match(/\*\*/g) || []).length % 2 === 0 && (s.match(/`/g) || []).length % 2 === 0;
let totalItems = 0, totalStars = 0;
for (let n = 1; n <= 60; n++) {
  const d = days[n];
  if (!d) { err(`day ${n} missing`); continue; }
  if (!d.t || !d.b) err(`day ${n} needs t and b`);
  if (!Array.isArray(d.s) || !d.s.length) { err(`day ${n} has no sections`); continue; }
  if (d.rev && !(Array.isArray(d.rev) && d.rev[0] >= 1 && d.rev[1] < n)) err(`day ${n} bad rev range`);
  if (!d.rev && n < 58 && (!d.asked || !d.likely)) err(`day ${n} needs asked and likely`);
  let items = 0, stars = 0;
  d.s.forEach((s, i) => {
    const id = `day ${n} sec ${i + 1}`;
    if (!Array.isArray(s) || s.length !== 3 || !s[0] || !s[1] || !Array.isArray(s[2]) || !s[2].length) return err(`${id} malformed`);
    let w = 0; // width of the table run in progress
    s[2].forEach((it, j) => {
      if (Array.isArray(it)) {
        if (!it.length || it.some((c) => typeof c !== 'string')) err(`${id} item ${j + 1}: bad table row`);
        if (w && it.length !== w) err(`${id} item ${j + 1}: ragged table`);
        if (!w && !Array.isArray(s[2][j + 1])) err(`${id} item ${j + 1}: table has no rows`);
        w = it.length;
        it.forEach((c) => { if (!balanced(String(c))) err(`${id} item ${j + 1}: unbalanced markup`); });
        return;
      }
      w = 0;
      if (it && typeof it === 'object') {
        if (typeof it.fig !== 'string' || !/^<svg[\s\S]*<\/svg>$/.test(it.fig.trim())) err(`${id} item ${j + 1}: figure needs an <svg>`);
        if (/style=|fill="#|stroke="#/.test(it.fig)) err(`${id} item ${j + 1}: figure uses literal colours; use classes`);
        if (!/viewBox=/.test(it.fig)) err(`${id} item ${j + 1}: figure needs a viewBox`);
        return;
      }
      if (typeof it !== 'string' || !it.trim()) err(`${id} item ${j + 1}: empty`);
      else { if (!balanced(it)) err(`${id} item ${j + 1}: unbalanced markup: ${it.slice(0, 60)}`); if (it.startsWith('★')) stars++; }
      items++;
    });
  });
  totalItems += items; totalStars += stars;
  console.log(`day ${n}: ${d.s.length} sections, ${items} points, ${stars} ★`);
}
console.log(`${totalItems} points, ${totalStars} ★`);
console.log(errs ? `${errs} error(s)` : 'OK, 60 days');
process.exit(errs ? 1 : 0);
