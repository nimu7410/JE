// node build.js
// 1. Writes data/stats.js (technical topic counts per day) for the Topic ranking view.
// 2. Wraps app.html (the artifact page body) into a standalone index.html for opening locally.
const fs = require('fs'), vm = require('vm');
const days = {}, ctx = { D: (n, q) => { days[n] = q; } };
vm.createContext(ctx);
for (const f of fs.readdirSync(__dirname + '/data').filter((f) => /^d\d\d\.js$/.test(f)).sort()) {
  vm.runInContext(fs.readFileSync(__dirname + '/data/' + f, 'utf8'), ctx, { filename: f });
}
const stats = {};
for (const [n, qs] of Object.entries(days)) {
  const t = (stats[n] = {});
  qs.forEach(([s, topic]) => { if (s === 'T') t[topic] = (t[topic] || 0) + 1; });
}
fs.writeFileSync(__dirname + '/data/stats.js', 'S(' + JSON.stringify(stats) + ');\n');
console.log('data/stats.js written for', Object.keys(stats).length, 'days');
const app = fs.readFileSync(__dirname + '/app.html', 'utf8');
fs.writeFileSync(__dirname + '/index.html',
  '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n</head>\n<body>\n' + app + '\n</body>\n</html>\n');
console.log('index.html written');
