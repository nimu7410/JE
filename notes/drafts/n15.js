N(15, {
t: "DC Machines I: Construction, Windings & DC Generators",
b: "Rajasthan: Ancient Civilisations & Janapadas",
mock: 15,
asked: [
  "DC machines: 7 questions in 2011, 4 in 2013",
  "SSC JE: EMF equation (lap vs wave), parallel paths, conditions for voltage build-up, critical resistance/speed, armature reaction remedies, interpoles, series generator as booster, max efficiency condition",
  "Raj GK: Kalibangan, Ahar, Ganeshwar, Bairath (Matsya), Bagor"
],
likely: [
  "EMF numerical with lap and wave",
  "Generated EMF of a shunt generator from terminal data",
  "Which generator for welding / booster",
  "Ploughed field at Kalibangan; 'mother of copper cultures' Ganeshwar; Rairh 'Tatanagar'"
],
s: [
["DC Machines", "Construction", [
  "★ **Yoke**: mechanical support + return path for flux (cast iron for small, cast/rolled steel for large). Poles and pole shoes are laminated; pole shoes spread flux and support field coils.",
  "★ **Shunt field**: many turns of **thin wire, high resistance**. **Series field**: few turns of **thick wire, low resistance**.",
  "★ Armature core: thin **silicon-steel laminations** (0.35–0.5 mm) to cut **hysteresis and eddy** losses. The armature conductors themselves carry alternating current.",
  "★ **Commutator**: hard-drawn copper segments insulated by **mica**; acts as a **mechanical rectifier** — converts the AC induced in the armature into unidirectional voltage at the brushes (inverter in a motor).",
  "★ Brushes: **carbon/graphite** — self-lubricating, and their contact resistance aids commutation. Total brush contact drop ≈ **2 V** (1 V per brush).",
  "Number of commutator segments = number of armature coils. More segments ⇒ less ripple in output."
]],
["DC Machines", "Armature windings", [
  "★ Parallel paths: **lap A = P**; **wave A = 2** (any number of poles). Multiplex: lap A = mP, wave A = 2m. (6-pole wave ⇒ 2 paths.)",
  "★ **Lap**: low voltage, **high current** machines; needs **equaliser rings** to carry circulating currents caused by unequal pole fluxes; brushes = poles.",
  "★ **Wave**: **high voltage, low current**; only 2 brushes needed (more can be used); **dummy coils** give mechanical balance when not all coils fit the winding rule.",
  "Lap: `Y_B − Y_F = ±2` (progressive/retrogressive). Wave: average pitch `Y_A = (Z ± 2)/P` (Z = conductors).",
  "Frequency of current in armature conductors `f = PN/120`."
]],
["DC Machines", "EMF equation and generator types", [
  "★ `E = PΦZN/(60A)`. 4-pole, Z = 500, Φ = 0.02 Wb, 1200 rpm: lap ⇒ 200 V; wave ⇒ 400 V.",
  "★ `E ∝ ΦN`: 220 V at 1000 rpm ⇒ 264 V at 1200 rpm (same flux).",
  "Types: separately excited; self-excited — **shunt, series, compound** (long-shunt / short-shunt; cumulative / differential; over-, flat-, under-compounded).",
  "★ Shunt generator: `I_a = I_L + I_sh`, `E_g = V + I_aR_a (+ brush drop)`. 50 A at 230 V, R_sh = 115 Ω (I_sh = 2 A), R_a = 0.1 Ω ⇒ I_a = 52 A, E_g = 235.2 V.",
  "Series generator: `I_a = I_se = I_L`, `E = V + I_a(R_a + R_se)`. Long-shunt compound: series field carries I_a; short-shunt: series field carries I_L."
]],
["DC Machines", "Voltage build-up of self-excited generators", [
  "★ Conditions: (1) **residual magnetism**; (2) field connected so its MMF **aids** residual flux; (3) field circuit resistance **below critical resistance**; (4) speed **above critical speed**; (5) for shunt: light/no load; for series: load connected (closed circuit, low resistance).",
  "★ **Critical field resistance**: slope of the tangent to the OCC (air-gap line); above it the shunt generator will not build up at that speed. **Critical speed**: speed at which the given field resistance becomes the critical resistance.",
  "★ Lost residual magnetism ⇒ **flash the field** with a battery for a moment. Wrong field connection ⇒ reverse field terminals (or direction of rotation).",
  "! A heavy load across a shunt generator prevents build-up; it is NOT a condition for build-up."
]],
["DC Machines", "Characteristics and applications", [
  "★ **OCC (magnetisation curve)**: E₀ vs field current at constant speed (shows saturation and residual voltage). Internal: E vs I_a. External: V vs I_L.",
  "★ Shunt: voltage **droops** with load (armature drop, armature reaction, reduced field current). Series: voltage **rises** with load ⇒ **booster** in DC feeders; also constant-current supply for series arc lamps.",
  "★ Over-compounded: **full-load voltage > no-load** (compensates feeder drop to distant loads). Flat/level-compounded: equal. **Differentially compounded**: rapidly drooping ⇒ **arc welding**.",
  "Uses: separately excited — Ward-Leonard drives, electroplating; shunt — battery charging, excitation, lighting; cumulative compound — general power supply.",
  "Parallel operation: shunt generators share load well (drooping); series and compound generators need an **equaliser bar** for stability."
]],
["DC Machines", "Armature reaction and commutation", [
  "★ **Armature reaction**: armature MMF **distorts and weakens** the main field and **shifts the magnetic neutral axis** — forward (direction of rotation) in a generator, backward in a motor. Components: cross-magnetising and (with brush shift) demagnetising.",
  "★ **Compensating winding**: in **slots in the main pole faces**, **in series with the armature**; neutralises cross-magnetising armature reaction under the poles (large machines with heavy, fluctuating loads, e.g. rolling mills).",
  "★ **Interpoles (commutating poles)**: narrow poles **between main poles**, **in series with the armature**; neutralise reactance voltage in the commutating zone ⇒ sparkless commutation at all loads. Polarity: generator — same as the **next** main pole in the direction of rotation; motor — same as the **previous** main pole.",
  "★ Sparking is caused mainly by the **reactance voltage** (`L di/dt` of the coil under commutation). Remedies: resistance commutation (carbon brushes), EMF commutation (interpoles or brush shift).",
  "★ Without interpoles, shift brushes **forward** (direction of rotation) in a **generator** and **backward** in a **motor**.",
  "Demagnetising AT per pole `= Z·I_c·(θ/360)`, cross-magnetising AT per pole `= Z·I_c·(1/2P − θ/360)` (θ = brush shift in mechanical degrees, I_c = conductor current)."
]],
["DC Machines", "Losses and efficiency", [
  "★ Losses: copper (armature `I_a²R_a`, field, brush contact), iron (hysteresis + eddy in the armature), mechanical (friction, windage). **Constant losses = iron + mechanical + shunt-field copper**.",
  "★ **Maximum efficiency when armature copper (variable) loss = constant losses**. 10 kW output with 1 kW loss ⇒ 90.9 %.",
  "Stray losses = iron + mechanical. Mechanical efficiency = E·I_a/input power; electrical efficiency = output/E·I_a; overall = product."
]],
["Rajasthan GK", "Harappan and Chalcolithic sites", [
  ["Site", "District / river", "Key facts"],
  ["**Kalibangan**", "Hanumangarh / Ghaggar (Saraswati)", "Found 1952 by **Amalanand Ghosh**; dug by B.B. Lal and B.K. Thapar; 'black bangles'; **earliest ploughed field**, fire altars, earthquake evidence"],
  ["**Ahar** (Tambavati)", "Udaipur / Ahar (Ayad)", "Chalcolithic copper culture; Dhulkot mound; R.C. Agrawal, H.D. Sankalia; black-and-red ware"],
  ["**Ganeshwar**", "Sikar (Neem ka Thana) / Kantli", "**'Mother of copper cultures'**; supplied copper to Harappans; R.C. Agrawal (1977)"],
  ["**Bagor**", "Bhilwara / Kothari", "Mesolithic; **earliest animal domestication**; V.N. Misra"],
  ["**Balathal**", "Udaipur (Vallabhnagar)", "Chalcolithic; ≈ 4,000-year-old skeleton with leprosy"],
  ["**Gilund**", "Rajsamand / Banas", "Chalcolithic; B.B. Lal"],
  ["**Rairh**", "Tonk / Dhil", "**'Tatanagar of ancient India'** (iron); hoard of ≈ 3,000 **punch-marked coins**"],
  ["**Rangmahal**", "Hanumangarh / Ghaggar", "Kushan-era; Swedish team led by **Hanna Rydh**"],
  ["**Bairath (Viratnagar)**", "Kotputli-Behror (earlier Jaipur) / Banganga", "Capital of **Matsya**; Ashoka's **Bhabru edict** (Buddha, Dhamma, Sangha); Bijak ki Pahadi Buddhist chaitya"],
  ["**Nagari (Madhyamika)**", "Chittorgarh / Bedach", "**Shivi** janapada; first excavated by D.R. Bhandarkar (1904)"],
  "Other sites: Pilibanga, Karanpura, Tarkhanwala Dera (Harappan, north), Sunari (Jhunjhunu, iron furnaces), Noh (Bharatpur, Painted Grey Ware), Kurada (Nagaur, copper tools), Ojiyana (Bhilwara), Jodhpura (Jaipur)."
]],
["Rajasthan GK", "Janapadas and early dynasties", [
  ["Janapada", "Region", "Capital"],
  ["Matsya", "Jaipur–Alwar–Bharatpur", "Viratnagar (Bairath)"],
  ["Shurasena", "Bharatpur, Dholpur, Karauli", "Mathura"],
  ["Kuru", "north Alwar", "Indraprastha"],
  ["Shivi", "Chittorgarh", "Madhyamika (Nagari)"],
  ["Jangal Desh", "Bikaner–Jodhpur", "Ahichhatrapur (Nagaur)"],
  ["Yaudheya (republic)", "Sri Ganganagar–Hanumangarh", "—"],
  ["Malava", "Jaipur–Tonk", "Malav Nagar (Nagar, Tonk)"],
  ["Arjunayana", "Alwar–Bharatpur", "—"],
  "★ Samudragupta's Prayag (Allahabad) pillar inscription mentions the defeat of Malavas, Yaudheyas and Arjunayanas.",
  "Hun rulers Toramana and Mihirakula held parts of Rajasthan (6th c.). Hiuen Tsang visited Bairath and Bhinmal (Pi-lo-mo-lo).",
  "★ **Bhinmal (Jalore)**: mathematician **Brahmagupta** (*Brahmasphutasiddhanta*) and poet **Magha** (*Shishupalavadha*).",
  "Mauryan link: tradition credits Chitrangada Maurya with building Chittor fort; Kansuva inscription (Kota) of Maurya ruler Dhawal."
]]
]
});
