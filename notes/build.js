// node build.js
// 1. Writes data/index.js (plan + every section heading) for the board, topic index and search.
// 2. Wraps app.html (the artifact page body) into a standalone index.html for opening locally.
const fs = require('fs'), vm = require('vm');
const days = {}, ctx = { N: (n, d) => { days[n] = d; } };
vm.createContext(ctx);
for (const f of fs.readdirSync(__dirname + '/data').filter((f) => /^n\d\d\.js$/.test(f)).sort())
  vm.runInContext(fs.readFileSync(__dirname + '/data/' + f, 'utf8'), ctx, { filename: f });
// Titles for days not written yet, so the board always shows all 60.
const PLANNED = {
  3: ["AC Fundamentals & Single-phase Circuits", "Rajasthan: Rivers & Drainage"],
  4: ["Resonance & Three-phase Circuits", "Rajasthan: Lakes & Climate"],
  5: ["Transients, Two-port Networks & Filters", "Rajasthan: Soils, Vegetation & Forests"],
  6: ["Electromagnetism & Electromagnetic Fields", "Rajasthan: Wildlife & Protected Areas"],
  7: ["Electrical Materials & Magnetic Circuits", "Rajasthan: Agriculture & Animal Husbandry"],
  8: ["Measurements I: Errors & Indicating Instruments", "Rajasthan: Irrigation & Water Projects"],
  9: ["Measurements II: Power, Energy & Instrument Transformers", "Rajasthan: Minerals, Mining, Oil & Gas"],
  10: ["Revision 1 (Days 1–9) & Reasoning I", "Geography revision · Series, coding, analogy, odd one out"],
  11: ["Measurements III: Bridges, Potentiometer, CRO & Transducers", "Rajasthan: Power Sector (RVUN, RVPN, Discoms, Plants, Renewables)"],
  12: ["Transformer I: Principle, EMF Equation & Equivalent Circuit", "Rajasthan: Industries & Industrial Development"],
  13: ["Transformer II: Tests, Regulation & Efficiency", "Rajasthan: Transport & Tourism"],
  14: ["Transformer III: Three-phase, Parallel, Auto & Special Transformers", "Rajasthan: Population (Census 2011) & Tribes"],
  15: ["DC Machines I: Construction, Windings & DC Generators", "Rajasthan: Ancient Civilisations & Janapadas"],
  16: ["DC Machines II: Motors, Starting, Speed Control, Braking & Testing", "Rajasthan: Gurjara-Pratiharas & Chauhans"],
  17: ["Induction Motor I: Principle, Slip, Power Flow & Torque", "Rajasthan: Guhilas & Sisodias of Mewar"],
  18: ['Induction Motor II: Starting, Speed Control & Single-phase Motors', 'Rajasthan: Rathores of Marwar & Bikaner'],
  19: ['Synchronous Generator', 'Rajasthan: Kachhwahas, Bhatis, Hadas & Other States'],
  20: ['Revision 2 (Days 11–19) & Reasoning II', 'History revision · Blood relations, direction, ranking, clock, calendar'],
  21: ['Synchronous Motor & Special Machines', 'Rajasthan: Mughals, Marathas & the British'],
  22: ['Power Generation: Conventional & Renewable', 'Rajasthan: The 1857 Revolt'],
  23: ['Load Curves, Tariffs & Power-factor Improvement', 'Rajasthan: Peasant & Tribal Movements'],
  24: ['Transmission Lines: Parameters & Performance', 'Rajasthan: Praja Mandals & Freedom Fighters'],
  25: ['Overhead Lines: Sag, Insulators & Corona', 'Rajasthan: Integration of Rajasthan'],
  26: ['Underground Cables & Distribution Systems', 'Rajasthan: Forts & Palaces'],
  27: ['Per-unit System & Fault Analysis', 'Rajasthan: Temples, Havelis & Stepwells'],
  28: ['Stability, Load Flow, HVDC & FACTS', 'Rajasthan: Folk Deities'],
  29: ['Switchgear: Fuses & Circuit Breakers', 'Rajasthan: Saints & Sects'],
  30: ['Revision 3 (Days 21–29) & Reasoning III', 'Culture revision · Puzzles, seating, syllogism, Venn, mirror, dice'],
  31: ['Protection I: Relays', 'Rajasthan: Fairs & Festivals'],
  32: ['Protection II: Apparatus, Surges & Earthing', 'Rajasthan: Folk Dances & Folk Theatre'],
  33: ['Control Systems I: Transfer Function & Time Response', 'Rajasthan: Folk Music & Instruments'],
  34: ['Control Systems II: Stability & Frequency Response', 'Rajasthan: Painting Schools'],
  35: ['Analog Electronics I: Diodes, BJT & FET', 'Rajasthan: Handicrafts, Costumes & Ornaments'],
  36: ['Analog Electronics II: Amplifiers, Op-amps & Oscillators', 'Rajasthan: Language, Dialects & Literature'],
  37: ['Digital Electronics', 'Rajasthan: Governor, Chief Minister & Legislature'],
  38: ['Power Electronics I: Devices & Commutation', 'Rajasthan: Judiciary, RPSC & State Bodies'],
  39: ['Power Electronics II: Converters, Choppers & Inverters', 'Rajasthan: Panchayati Raj & Urban Bodies'],
  40: ['Revision 4 (Days 31–39) & Maths I', 'Polity revision · Arithmetic'],
  41: ['Electric Drives', 'Rajasthan: Economy, Budget & Welfare Schemes'],
  42: ['Utilization I: Illumination, Heating & Welding', 'Rajasthan: Personalities & Awards'],
  43: ['Utilization II: Traction, Electrolysis & Batteries', 'Rajasthan: State Symbols, Firsts & Nicknames'],
  44: ['Safety, Earthing, CEA Regulations & Discom Practice', 'Rajasthan: Recent Developments 2025–26'],
  45: ['Estimation, Costing & Wiring (SSC JE)', 'Maths II: Class XII (P&C, probability, calculus, matrices)'],
  46: ['Signals & Systems I', 'Hindi I: संधि, समास, उपसर्ग-प्रत्यय, कारक'],
  47: ['Signals & Systems II & Communication', 'Hindi II: शब्द ज्ञान, वाक्य शुद्धि, मुहावरे-लोकोक्ति'],
  48: ['Semiconductor Physics & Analog Electronics III', 'English I: Grammar for error spotting'],
  49: ['Instrumentation & Measurements IV', 'English II: Vocabulary, voice, narration, rearrangement'],
  50: ['8085 Microprocessor & Digital Electronics II', 'GK: Physics & Chemistry'],
  51: ['Numerical Drill: Circuits & Measurements', 'GK: Biology & Computer'],
  52: ['Numerical Drill: Machines', 'GK: Indian Polity & Economy'],
  53: ['Numerical Drill: Power Systems', 'GK: India & World Geography, History'],
  54: ['Numerical Drill: Control, Electronics & Power Electronics', 'GK: Sports, Awards & National Current Affairs'],
  55: ['SSC JE One-liners: Machines', 'Rajasthan GK: High-frequency List 1'],
  56: ['One-liners: Power Systems & Protection', 'Rajasthan GK: High-frequency List 2'],
  57: ['One-liners: Circuits, Measurements & Electronics', 'Reasoning & Maths formula sheet'],
  58: ['Final Revision: Technical ★ points', 'Days 1–57, Part A'],
  59: ['Final Revision: Part B ★ points', 'Rajasthan GK and general sections'],
  60: ['Exam-day Strategy & Last-hour Sheet', 'Time plan, guessing rule, final formulas'],
};
const ns = Object.keys(days).map(Number).sort((a, b) => a - b);
const plan = Array.from({ length: 60 }, (_, i) => {
  const n = i + 1, d = days[n];
  if (d) return { n, t: d.t, b: d.b, rev: !!d.rev, ready: true };
  const [t, b] = PLANNED[n] || ['Day ' + n, ''];
  return { n, t, b, rev: /^Revision/.test(t), ready: false };
});
const idx = ns.map((n) => ({
  n,
  stars: days[n].s.reduce((a, s) => a + s[2].filter((it) => typeof it === 'string' && it.startsWith('★')).length, 0),
  h: days[n].s.map((s, i) => [s[0], s[1], i]),
}));
fs.writeFileSync(__dirname + '/data/index.js', 'P(' + JSON.stringify(plan) + ',' + JSON.stringify(idx) + ');\n');
console.log('data/index.js written for', ns.length, 'days');
const app = fs.readFileSync(__dirname + '/app.html', 'utf8');
fs.writeFileSync(__dirname + '/index.html',
  '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n</head>\n<body>\n' + app + '\n</body>\n</html>\n');
console.log('index.html written');
