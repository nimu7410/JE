N(1, {
 "t": "Basic Electrical & DC Circuits",
 "b": "Rajasthan: Location, Extent & Administration",
 "mock": 1,
 "asked": [
  "2011 (Rajasthan JEn): lead-acid battery facts, Ohm's law, lamps",
  "2025 (Rajasthan JEn): energy stored in an inductor `½LI²`",
  "SSC JE (most years): stretched wire, temperature coefficient, lamps in series, units (kWh), cube/ladder/ring resistance, KCL basis, ideal source resistance",
  "Rajasthan GK: area and % share, Tropic of Cancer district, longest/shortest borders, Rajasthan Day"
 ],
 "likely": [
  "Resistance after stretching or drawing a wire (n², n⁴)",
  "Resistance at a new temperature using α",
  "Lamp brightness in series/parallel; electricity bill in units",
  "Energy in L or C; L and C behaviour on steady DC",
  "Battery: terminal voltage, max power `E²/4r`, lead-acid facts",
  "Districts and divisions count (41 and 7), extreme villages, border lengths"
 ],
 "s": [
  [
   "Basic Electrical",
   "Units you must know",
   [
    "★ Elementary charge `e = 1.6 × 10⁻¹⁹ C` (electron carries −e). 1 A = 1 C/s = **6.25 × 10¹⁸ electrons per second**.",
    "★ 1 V = 1 J/C. 1 W = 1 J/s. Conductance `G = 1/R`, unit **siemens (S)** = mho (℧).",
    "★ **1 unit = 1 kWh = 3.6 × 10⁶ J**. 1 HP = 746 W.",
    "Current density `J = I/A = σE` (A/m²); `I = neAv_d` (drift velocity is only mm/s). Conventional current flows from + to − outside the source; electrons flow the opposite way.",
    "Linear elements obey superposition (R, L, C with constant values). Diode is **non-linear and unilateral** (conducts one way)."
   ]
  ],
  [
   "Basic Electrical",
   "Resistance",
   [
    "★ `R = ρL/A`. Resistivity ρ (Ω·m) depends only on the **material and temperature**, not on size or shape.",
    {
     "fig": "<svg viewBox=\"0 0 580 150\" width=\"580\"><text x=\"65\" y=\"18\" text-anchor=\"middle\" class=\"b\">Stretch ×n</text><rect class=\"fs\" x=\"20\" y=\"30\" width=\"60\" height=\"22\"/><rect class=\"fs\" x=\"20\" y=\"66\" width=\"90\" height=\"12\"/><text x=\"65\" y=\"105\" text-anchor=\"middle\">R → n²R</text><text x=\"65\" y=\"124\" text-anchor=\"middle\" class=\"m\">n = 2 ⇒ 4R</text><text x=\"195\" y=\"18\" text-anchor=\"middle\" class=\"b\">Diameter ÷n</text><circle class=\"fs\" cx=\"175\" cy=\"45\" r=\"14\"/><circle class=\"fs\" cx=\"215\" cy=\"45\" r=\"7\"/><path class=\"sa\" d=\"M192 45 L203 45\"/><text x=\"195\" y=\"105\" text-anchor=\"middle\">R → n⁴R</text><text x=\"195\" y=\"124\" text-anchor=\"middle\" class=\"m\">d ÷ 2 ⇒ 16R</text><text x=\"355\" y=\"18\" text-anchor=\"middle\" class=\"b\">Cut, join ∥</text><path class=\"s\" d=\"M315 40 L395 40 M315 55 L395 55 M315 70 L395 70 M315 34 L315 76 M395 34 L395 76\"/><text x=\"355\" y=\"105\" text-anchor=\"middle\">R → R/n²</text><text x=\"355\" y=\"124\" text-anchor=\"middle\" class=\"m\">n = 3 ⇒ R/9</text><text x=\"505\" y=\"18\" text-anchor=\"middle\" class=\"b\">Ring</text><circle class=\"s\" cx=\"505\" cy=\"55\" r=\"26\"/><circle class=\"fa\" cx=\"479\" cy=\"55\" r=\"4\"/><circle class=\"fa\" cx=\"531\" cy=\"55\" r=\"4\"/><text x=\"505\" y=\"105\" text-anchor=\"middle\">R_diameter = R/4</text><text x=\"505\" y=\"124\" text-anchor=\"middle\" class=\"m\">arc x: x(1−x)R</text><text x=\"290\" y=\"146\" text-anchor=\"middle\" class=\"m\">Volume (L × A) stays constant when a wire is stretched or drawn</text></svg>",
     "cap": "Four classic wire questions. In stretching and drawing, the volume stays the same, so area falls as length rises."
    },
    "★ Conductivity order: **Silver > Copper > Gold > Aluminium** > Tungsten > Iron > Nichrome. Copper ρ ≈ 1.72 × 10⁻⁸ Ω·m.",
    "Aluminium: 61 % of copper's conductivity but much lighter ⇒ used in overhead lines.",
    "Uses: **Nichrome** – heater coils. **Tungsten** – lamp filaments (highest melting point of metals, ≈ 3410–3422 °C). **Manganin / constantan** – standard resistors and shunts (resistance hardly changes with temperature).",
    "Colour code: Black 0, Brown 1, Red 2, Orange 3, Yellow 4, Green 5, Blue 6, Violet 7, Grey 8, White 9 (**BB ROY of Great Britain has a Very Good Wife**). Tolerance: Gold ±5 %, Silver ±10 %, none ±20 %.",
    "Example: Yellow–Violet–Orange–Gold = 47 × 10³ = **47 kΩ ± 5 %**."
   ]
  ],
  [
   "Basic Electrical",
   "Effect of temperature",
   [
    "★ `R_t = R₀(1 + α₀t)`. Between two temperatures: `R₂/R₁ = (1 + α₀t₂)/(1 + α₀t₁)`. Quick form: `R₂ ≈ R₁[1 + α₁(t₂ − t₁)]`.",
    "Example: 10 Ω at 20 °C, α₂₀ = 0.004 ⇒ at 70 °C: 10 × (1 + 0.004 × 50) = **12 Ω**.",
    "★ Copper: `α₀ = 0.00427/°C ≈ 1/234.5`. α falls as the reference temperature rises: `α_t = α₀/(1 + α₀t)`.",
    "★ **Positive α**: pure metals. **Negative α**: carbon, semiconductors, electrolytes, insulators, **NTC** thermistors (PTC thermistors have positive α). **Near zero**: manganin, constantan, eureka.",
    "! A lamp's hot resistance is about **10 ×** its cold resistance. Use `R = V²/P` for the hot value (230 V, 60 W ⇒ 882 Ω).",
    "★ **Superconductor**: below critical temperature it has **zero resistance** and expels magnetic field (**Meissner effect**, perfect diamagnetism). First seen in mercury at 4.2 K (Onnes, 1911). A strong field or current destroys it. Used in MRI magnets."
   ]
  ],
  [
   "Basic Electrical",
   "Ohm's law, power and energy",
   [
    "★ `V = IR`, valid only when temperature stays constant.",
    "★ Ohm's law **fails** for diodes, transistors, arc lamps, electrolytes, vacuum tubes, SiC/thyrite. (KCL and KVL still hold for them.)",
    "★ `P = VI = I²R = V²/R`. For fixed R, `P ∝ V²`: 1000 W heater at half voltage ⇒ **250 W**.",
    "★ Heat `H = I²Rt` joule. Current doubled ⇒ heat × 4.",
    "★ Lamps in **series**: the **lower-wattage** lamp (higher R) glows brighter. In **parallel**: the higher-wattage lamp glows brighter.",
    "Two lamps P₁, P₂ (same rated V) in series on rated V: total power `P₁P₂/(P₁ + P₂)` (100 W + 100 W ⇒ 50 W).",
    "Bill: 100 W × 5 h × 30 days = 15,000 Wh = **15 units**.",
    "! Fuse wire: **low melting point**. Exam keys often add 'high resistance' (NCERT); engineering texts say good conductivity. Read the options carefully. Fuse metal: tin–lead alloy; HRC fuse: silver.",
    "Incandescent lamp: tungsten filament in argon/nitrogen. Efficacy: incandescent ≈ 10–17 lm/W, CFL ≈ 50–60, LED ≈ 80–150 lm/W."
   ]
  ],
  [
   "Basic Electrical",
   "Series, parallel and tricky networks",
   [
    [
     "",
     "Series",
     "Parallel"
    ],
    [
     "Same quantity",
     "current",
     "voltage"
    ],
    [
     "Total R",
     "R₁ + R₂ + …",
     "1/R = 1/R₁ + 1/R₂ + …"
    ],
    [
     "Divider rule",
     "V₁ = V·R₁/(R₁ + R₂)",
     "I₁ = I·R₂/(R₁ + R₂) (uses the other R)"
    ],
    [
     "n equal R",
     "nR",
     "R/n"
    ],
    "★ Series/parallel ratio for n equal resistors = **n²** (10 resistors ⇒ 100).",
    "★ Parallel total is **less than the smallest** branch. Two resistors: `R₁R₂/(R₁ + R₂)`.",
    "If series = S and parallel = P for two resistors: `R₁R₂ = SP`, `R₁ + R₂ = S` (S = 9, P = 2 ⇒ 3 Ω and 6 Ω).",
    "★ **Cube** of 12 resistors R: body diagonal `5R/6`, face diagonal `3R/4`, one edge `7R/12`.",
    "★ **Infinite ladder** (R series, R shunt): `R_in = 1.618R`, from `R_in = R + (R ∥ R_in)`."
   ]
  ],
  [
   "Basic Electrical",
   "Kirchhoff's laws and sources",
   [
    "Node: junction of elements. Branch: path between two nodes. Loop: any closed path. Mesh: loop with nothing inside it.",
    "★ **KCL** – currents into a node = currents out (conservation of **charge**). **KVL** – sum of voltages round a loop = 0 (conservation of **energy**).",
    "★ Mesh equations = `b − n + 1`; node equations = `n − 1` (b branches, n nodes).",
    "★ **Ideal voltage source: zero internal resistance. Ideal current source: infinite internal resistance.**",
    "Source conversion: E with series r ⇔ current `E/r` with parallel r.",
    {
     "fig": "<svg viewBox=\"0 0 520 190\" width=\"520\"><rect class=\"s d\" x=\"20\" y=\"40\" width=\"80\" height=\"110\" rx=\"6\"/><text x=\"60\" y=\"34\" text-anchor=\"middle\" class=\"m\">battery</text><path class=\"s\" d=\"M60 55 L60 75 M45 75 L75 75 M52 82 L68 82 M60 82 L60 95\"/><text x=\"82\" y=\"82\">E</text><rect class=\"fp\" x=\"53.0\" y=\"102.0\" width=\"14\" height=\"26\" rx=\"2\"/><text x=\"80\" y=\"120\">r</text><path class=\"s\" d=\"M60 55 L60 45 L150 45 L150 80 M150 116 L150 155 L60 155 L60 128\"/><rect class=\"fp\" x=\"142.0\" y=\"80.0\" width=\"16\" height=\"36\" rx=\"2\"/><text x=\"164\" y=\"102\">R_L</text><text x=\"40\" y=\"180\" class=\"m\">V = E − Ir, I = E/(R_L + r)</text><path class=\"s\" d=\"M240 160 L240 30 M240 160 L450 160\"/><path class=\"sa\" transform=\"translate(200,10)\" d=\"M40.0,150.0 L42.5,130.0 L45.0,113.6 L47.5,100.1 L50.0,88.9 L52.5,79.6 L55.0,71.9 L57.5,65.5 L60.0,60.2 L62.5,55.8 L65.0,52.2 L67.5,49.3 L70.0,46.9 L72.5,44.9 L75.0,43.4 L77.5,42.2 L80.0,41.4 L82.5,40.7 L85.0,40.3 L87.5,40.1 L90.0,40.0 L92.5,40.1 L95.0,40.2 L97.5,40.5 L100.0,40.9 L102.5,41.4 L105.0,41.9 L107.5,42.4 L110.0,43.1 L112.5,43.7 L115.0,44.4 L117.5,45.1 L120.0,45.9 L122.5,46.6 L125.0,47.4 L127.5,48.2 L130.0,49.0 L132.5,49.8 L135.0,50.6 L137.5,51.4 L140.0,52.2 L142.5,53.0 L145.0,53.9 L147.5,54.7 L150.0,55.5 L152.5,56.3 L155.0,57.1 L157.5,57.9 L160.0,58.7 L162.5,59.4 L165.0,60.2 L167.5,61.0 L170.0,61.7 L172.5,62.5 L175.0,63.2 L177.5,64.0 L180.0,64.7 L182.5,65.4 L185.0,66.1 L187.5,66.8 L190.0,67.5 L192.5,68.2 L195.0,68.9 L197.5,69.5 L200.0,70.2 L202.5,70.8 L205.0,71.5 L207.5,72.1 L210.0,72.7 L212.5,73.3 L215.0,74.0 L217.5,74.6 L220.0,75.1 L222.5,75.7 L225.0,76.3 L227.5,76.9 L230.0,77.4 L232.5,78.0 L235.0,78.5 L237.5,79.1 L240.0,79.6\"/><path class=\"sr d\" d=\"M290 50 L290 160\"/><text x=\"290\" y=\"176\" text-anchor=\"middle\">R_L = r</text><text x=\"330\" y=\"30\">P_max = E²/4r at R_L = r</text><text x=\"330\" y=\"48\" class=\"m\">η = R_L/(R_L + r) = 50 % there</text><text x=\"446\" y=\"176\" text-anchor=\"end\" class=\"m\">R_L →</text><text x=\"234\" y=\"40\" text-anchor=\"end\" class=\"m\">P</text></svg>",
     "cap": "Real battery = ideal EMF E with internal resistance r. Power to the load is highest when R_L = r."
    },
    "★ Terminal voltage `V = E − Ir`. Example: 12 V, r = 0.5 Ω, load 5.5 Ω ⇒ I = 2 A, V = **11 V**.",
    "★ Max power: `R_L = r`, `P_max = E²/4r`, efficiency **50 %**.",
    "! Unequal ideal voltage sources cannot be put in parallel; unequal ideal current sources cannot be put in series."
   ]
  ],
  [
   "Basic Electrical",
   "Star–delta and Wheatstone bridge",
   [
    {
     "fig": "<svg viewBox=\"0 0 440 280\" width=\"440\"><path class=\"s\" d=\"M40 170 L180 170 L110 40 Z\"/><circle class=\"fi\" cx=\"40\" cy=\"170\" r=\"4\"/><circle class=\"fi\" cx=\"180\" cy=\"170\" r=\"4\"/><circle class=\"fi\" cx=\"110\" cy=\"40\" r=\"4\"/><text x=\"110\" y=\"30\" text-anchor=\"middle\" class=\"b\">A</text><text x=\"28\" y=\"188\" class=\"b\">B</text><text x=\"184\" y=\"188\" class=\"b\">C</text><text x=\"58\" y=\"100\" text-anchor=\"end\">R_AB</text><text x=\"162\" y=\"100\">R_CA</text><text x=\"110\" y=\"192\" text-anchor=\"middle\">R_BC</text><text x=\"110\" y=\"128\" text-anchor=\"middle\" class=\"m\">Delta (Δ)</text><path class=\"sa\" d=\"M200 110 L240 110\"/><path class=\"fa\" d=\"M240 105 L250 110 L240 115Z\"/><path class=\"s\" d=\"M340 120 L340 40 M340 120 L270 170 M340 120 L410 170\"/><circle class=\"fi\" cx=\"340\" cy=\"40\" r=\"4\"/><circle class=\"fi\" cx=\"270\" cy=\"170\" r=\"4\"/><circle class=\"fi\" cx=\"410\" cy=\"170\" r=\"4\"/><circle class=\"fi\" cx=\"340\" cy=\"120\" r=\"3\"/><text x=\"340\" y=\"30\" text-anchor=\"middle\" class=\"b\">A</text><text x=\"258\" y=\"188\" class=\"b\">B</text><text x=\"414\" y=\"188\" class=\"b\">C</text><text x=\"348\" y=\"82\">R_A</text><text x=\"290\" y=\"138\" text-anchor=\"end\">R_B</text><text x=\"392\" y=\"138\">R_C</text><text x=\"340\" y=\"200\" text-anchor=\"middle\" class=\"m\">Star (Y)</text><text x=\"220\" y=\"228\" text-anchor=\"middle\">Δ→Y: R_A = R_AB·R_CA / (R_AB + R_BC + R_CA)</text><text x=\"220\" y=\"248\" text-anchor=\"middle\">Y→Δ: R_AB = R_A + R_B + R_A·R_B / R_C</text><text x=\"220\" y=\"270\" text-anchor=\"middle\" class=\"ac b\">Equal arms: R_Δ = 3 R_Y</text></svg>",
     "cap": "Δ→Y: product of the two sides touching the corner ÷ sum of all three. Y→Δ: sum of the two arms + their product ÷ the third arm."
    },
    "★ Equal resistors: `R_Δ = 3R_Y` (three 3 Ω in star ⇒ 9 Ω in delta). For capacitors it is the opposite: `C_Y = 3C_Δ`.",
    {
     "fig": "<svg viewBox=\"0 0 300 240\" width=\"300\"><path class=\"s\" d=\"M40 110 L150 30 L260 110 L150 190 Z\"/><text x=\"30\" y=\"104\" text-anchor=\"end\" class=\"b\">A</text><text x=\"270\" y=\"104\" class=\"b\">C</text><rect class=\"fp\" x=\"78.0\" y=\"63.0\" width=\"34\" height=\"14\" rx=\"2\"/><text x=\"85\" y=\"58\" text-anchor=\"end\">P</text><rect class=\"fp\" x=\"188.0\" y=\"63.0\" width=\"34\" height=\"14\" rx=\"2\"/><text x=\"218\" y=\"58\" text-anchor=\"start\">Q</text><rect class=\"fp\" x=\"78.0\" y=\"143.0\" width=\"34\" height=\"14\" rx=\"2\"/><text x=\"85\" y=\"172\" text-anchor=\"end\">R</text><rect class=\"fp\" x=\"188.0\" y=\"143.0\" width=\"34\" height=\"14\" rx=\"2\"/><text x=\"218\" y=\"172\" text-anchor=\"start\">S</text><path class=\"sa d\" d=\"M150 30 L150 190\"/><circle class=\"fp\" cx=\"150\" cy=\"110\" r=\"14\"/><text x=\"150\" y=\"115\" text-anchor=\"middle\" class=\"b\">G</text><circle class=\"fi\" cx=\"40\" cy=\"110\" r=\"4\"/><circle class=\"fi\" cx=\"260\" cy=\"110\" r=\"4\"/><path class=\"s\" d=\"M40 110 L40 215 L135 215 M165 215 L260 215 L260 110\"/><path class=\"s\" d=\"M135 203 L135 227 M143 208 L143 222\"/><path class=\"s\" d=\"M157 203 L157 227 M165 208 L165 222\"/><text x=\"88\" y=\"232\" text-anchor=\"middle\" class=\"m\">DC supply</text><text x=\"150\" y=\"16\" text-anchor=\"middle\" class=\"ac b\">Balance: P/Q = R/S, I_G = 0</text></svg>",
     "cap": "At balance no current flows through G, so that branch can be removed."
    },
    "★ Balance: `P/Q = R/S` or `P·S = Q·R` (P = 10, Q = 20, R = 15 ⇒ S = 30 Ω)."
   ]
  ],
  [
   "Basic Electrical",
   "Inductor and capacitor on DC",
   [
    "★ Capacitor: `Q = CV`, energy `½CV²` (electric field). Inductor: energy **`½LI²`** (magnetic field) — asked 2025. (2 H, 3 A ⇒ 9 J.)",
    "★ Steady DC: **capacitor = open circuit, inductor = short circuit**.",
    "★ At the switching instant: capacitor **voltage** and inductor **current** cannot jump.",
    "Capacitors: series like resistors in parallel; parallel add directly. Inductors (no coupling) combine like resistors.",
    "Time constant: RC or L/R. After one τ the charge reaches **63.2 %**; after 5τ it is practically complete (full detail on Day 5)."
   ]
  ],
  [
   "Basic Electrical",
   "Cells and batteries",
   [
    {
     "fig": "<svg viewBox=\"0 0 460 170\" width=\"460\"><rect class=\"fs\" x=\"15\" y=\"20\" width=\"170\" height=\"120\" rx=\"6\"/><text x=\"100\" y=\"40\" text-anchor=\"middle\" class=\"b\">Charged</text><text x=\"25\" y=\"68\">+ PbO₂ (brown)</text><text x=\"25\" y=\"90\">− spongy Pb (grey)</text><text x=\"25\" y=\"112\">H₂SO₄, sp. gr ≈ 1.28</text><text x=\"25\" y=\"132\">≈ 2.1 V per cell</text><path class=\"sa\" d=\"M195 60 L255 60\"/><path class=\"fa\" d=\"M255 55 L265 60 L255 65Z\"/><text x=\"230\" y=\"52\" text-anchor=\"middle\" class=\"m\">discharge</text><path class=\"sg\" d=\"M265 100 L205 100\"/><path class=\"fg\" d=\"M205 95 L195 100 L205 105Z\"/><text x=\"230\" y=\"118\" text-anchor=\"middle\" class=\"m\">charge</text><rect class=\"fp\" x=\"275\" y=\"20\" width=\"170\" height=\"120\" rx=\"6\"/><text x=\"360\" y=\"40\" text-anchor=\"middle\" class=\"b\">Discharged</text><text x=\"285\" y=\"68\">both plates PbSO₄</text><text x=\"285\" y=\"90\">acid weaker (water)</text><text x=\"285\" y=\"112\">sp. gr ≈ 1.18</text><text x=\"285\" y=\"132\">stop at 1.8 V</text><text x=\"230\" y=\"162\" text-anchor=\"middle\" class=\"m\">PbO₂ + Pb + 2H₂SO₄ ⇌ 2PbSO₄ + 2H₂O</text></svg>",
     "cap": "Lead-acid cell. Read specific gravity with a hydrometer to know the state of charge."
    },
    "★ Lead-acid: **+ PbO₂ (chocolate brown), − spongy Pb (grey)**, electrolyte **dilute H₂SO₄**. Nominal **2 V per cell**, about 2.1–2.2 V fully charged; **stop discharge at 1.8 V** (cut-off).",
    "★ Specific gravity: **≈ 1.28 charged, ≈ 1.18 discharged**. On discharge both plates turn to PbSO₄.",
    "Sulphation: hard white PbSO₄ when left discharged; mild cases recover with slow charging, severe sulphation is permanent. Trickle charging makes up self-discharge. Efficiency: Ah ≈ 90 %, Wh ≈ 75 %.",
    "★ Capacity in **ampere-hours**: Ah = I × t (1 Ah = 3600 C). 100 Ah at the 10-hour rate ⇒ 10 A for 10 h. Energy (Wh) = V × Ah.",
    "★ While **charging**, terminal voltage `V = E + Ir` (discharging: `E − Ir`).",
    [
     "Cell",
     "Voltage",
     "Electrolyte / note"
    ],
    [
     "Dry (Leclanché)",
     "1.5 V",
     "NH₄Cl paste, MnO₂ depolariser, primary"
    ],
    [
     "Mercury",
     "1.35 V",
     "steady voltage, watches"
    ],
    [
     "Nickel–iron (Edison)",
     "1.2 V",
     "KOH, rugged, long life"
    ],
    [
     "Nickel–cadmium",
     "1.2 V",
     "KOH"
    ],
    [
     "Lithium-ion",
     "3.6–3.7 V",
     "high energy density, practically no memory effect"
    ],
    "★ n cells in series: EMF nE, resistance nr. m cells in parallel: EMF E, resistance r/m. Mixed (n in series × m rows): `I = nE/(R + nr/m)`.",
    "Primary cells cannot be recharged (dry, mercury); secondary cells can (lead-acid, Ni-Fe, Ni-Cd, Li-ion).",
    "Faraday's law of electrolysis: mass deposited `m = ZIt` (Z = electrochemical equivalent). 1 faraday = 96,485 C."
   ]
  ],
  [
   "Rajasthan GK",
   "Location and extent",
   [
    {
     "fig": "<svg viewBox=\"0 0 600 380\" width=\"600\"><g transform=\"translate(70,0)\"><path class=\"fs\" d=\"M215 40 L330 95 L395 175 L300 290 L235 255 L95 190 L60 140 Z\"/><text x=\"215\" y=\"30\" text-anchor=\"middle\" class=\"b\">Kona (Sri Ganganagar) · N</text><text x=\"300\" y=\"310\" text-anchor=\"middle\" class=\"b\">Borkund (Banswara) · S</text><text x=\"402\" y=\"172\" class=\"b\">Silana</text><text x=\"402\" y=\"188\" class=\"b\">(Dholpur) · E</text><text x=\"52\" y=\"136\" text-anchor=\"end\" class=\"b\">Katra</text><text x=\"52\" y=\"152\" text-anchor=\"end\" class=\"b\">(Jaisalmer) · W</text><text x=\"290\" y=\"62\" class=\"m\">Punjab 89 km (shortest)</text><text x=\"352\" y=\"118\" class=\"m\">Haryana 1,262 km</text><text x=\"400\" y=\"148\" class=\"m\">UP 877 km</text><text x=\"352\" y=\"240\" class=\"m\">MP ≈ 1,600 km (longest)</text><text x=\"150\" y=\"232\" text-anchor=\"end\" class=\"m\">Gujarat 1,022 km</text><text x=\"80\" y=\"92\" text-anchor=\"middle\" class=\"m\">Pakistan 1,070 km</text><path class=\"sr d\" d=\"M200 268 L380 268\"/><text x=\"195\" y=\"272\" text-anchor=\"end\" class=\"m\">Tropic of Cancer (Banswara)</text><path class=\"sa d\" d=\"M215 52 L300 278\"/><text x=\"268\" y=\"160\" class=\"ac\">826 km N–S</text><path class=\"sa d\" d=\"M70 140 L390 175\"/><text x=\"130\" y=\"170\" class=\"ac\">869 km E–W</text><text x=\"240\" y=\"208\" text-anchor=\"middle\" class=\"m\">3,42,239 km² · 10.41 % of India</text></g><text x=\"300\" y=\"345\" text-anchor=\"middle\" class=\"m\">Pakistan-border districts: Sri Ganganagar, Bikaner (shortest), Jaisalmer (longest), Barmer</text><text x=\"300\" y=\"368\" text-anchor=\"middle\" class=\"m\">23°3′–30°12′ N · 69°30′–78°17′ E · schematic, not to scale</text></svg>",
     "cap": "Key numbers on one picture. Shape: rhomboid / kite (विषमकोणीय चतुर्भुज)."
    },
    "★ Area **3,42,239 km²** = **10.41 %** of India. Largest state since **1 November 2000** (when Chhattisgarh was separated from MP).",
    "★ Latitude **23°3′ N – 30°12′ N**; longitude **69°30′ E – 78°17′ E**.",
    "★ Tropic of Cancer passes through **Banswara** (and southern tip of Dungarpur). Banswara city is closest to it.",
    "★ Length N–S **826 km**; width E–W **869 km**.",
    "★ Extreme villages: N **Kona** (Sri Ganganagar), S **Borkund** (Banswara), E **Silana** (Dholpur), W **Katra** (Jaisalmer)."
   ]
  ],
  [
   "Rajasthan GK",
   "Borders",
   [
    "★ Total boundary ≈ **5,920 km** = international **1,070 km** (Pakistan, Radcliffe Line; MHA figure 1,037 km — exams use 1,070) + inter-state **4,850 km**.",
    "★ Pakistan border districts (4): **Sri Ganganagar, Bikaner, Jaisalmer, Barmer**. Longest: **Jaisalmer (≈ 464 km)**; shortest: **Bikaner (≈ 168 km)**; Sri Ganganagar ≈ 210, Barmer ≈ 228 km. (Anupgarh district, created in 2023, was cancelled in December 2024.)",
    [
     "Neighbour",
     "Border (approx.)",
     "Note"
    ],
    [
     "Madhya Pradesh",
     "1,600 km",
     "longest"
    ],
    [
     "Haryana",
     "1,262 km",
     ""
    ],
    [
     "Gujarat",
     "1,022 km",
     ""
    ],
    [
     "Uttar Pradesh",
     "877 km",
     ""
    ],
    [
     "Punjab",
     "89 km",
     "shortest"
    ],
    "Districts touching two states (4): **Hanumangarh** (Punjab + Haryana), **Dholpur** (UP + MP), **Banswara** (MP + Gujarat), **Deeg** (Haryana + UP). Sri Ganganagar touches Punjab and Pakistan; Barmer touches Gujarat and Pakistan."
   ]
  ],
  [
   "Rajasthan GK",
   "Administration and firsts",
   [
    "★ **Rajasthan Day**: formed **30 March 1949** (Greater Rajasthan, Jaipur capital). Since 2025 the state celebrates it on **Chaitra Shukla Pratipada** (19 March in 2026); exam answer for the date of formation is still 30 March.",
    "1 November 1956: Sunel Tappa came to Rajasthan; Sironj went to MP.",
    "★ Present shape: **1 November 1956** (Ajmer-Merwara and Abu–Delwara added). Integration took 7 stages (1948–1956; full story on Day 25).",
    "★ Now **41 districts and 7 divisions** (Jaipur, Jodhpur, Ajmer, Udaipur, Kota, Bikaner, Bharatpur). On **28 December 2024** the state cancelled 9 of the 2023 districts and 3 divisions (Banswara, Pali, Sikar).",
    "New districts that remain (8): Balotra, Beawar, Deeg, Didwana-Kuchaman, Khairthal-Tijara, Kotputli-Behror, Phalodi, Salumbar.",
    "★ Largest district: **Jaisalmer**. Smallest: **Khairthal-Tijara** (≈ 2,007 km²) on the current map; old 33-district answer **Dholpur**.",
    "★ **'Rajputana'** first used by **George Thomas (1800)**. **Col. James Tod** wrote 'Annals and Antiquities of Rajasthan' (1829).",
    "Capital Jaipur. High Court: Jodhpur (bench at Jaipur). RPSC and Board of Revenue: Ajmer.",
    "Seats: Vidhan Sabha **200**, Lok Sabha **25**, Rajya Sabha **10**.",
    "Firsts: CM **Heera Lal Shastri** (1949, first); first elected CM **Tika Ram Paliwal** (1952); Rajpramukh **Sawai Man Singh II**; first Governor **Gurumukh Nihal Singh** (1956).",
    "Now (October 2026): Governor **Haribhau Bagde**, CM **Bhajan Lal Sharma**, Speaker **Vasudev Devnani**."
   ]
  ],
  [
   "Basic Electrical",
   "Questions likely in the exam",
   [
    "Q. A wire is stretched to 3 times its length. New resistance? → **9R**",
    "Q. Wire diameter halved by drawing. New resistance? → **16R**",
    "Q. Copper coil 10 Ω at 20 °C, α₂₀ = 0.004. Resistance at 70 °C? → **12 Ω**",
    "Q. Which has negative temperature coefficient: copper, tungsten, carbon, aluminium? → **carbon**",
    "Q. 100 W and 60 W (220 V) lamps in series on 220 V. Which glows brighter? → **60 W**",
    "Q. 1000 W, 230 V heater on 115 V. Power? → **250 W**",
    "Q. KCL is based on conservation of? → **charge** (KVL: energy)",
    "Q. Resistance between opposite corners of a cube of 12 equal resistors R? → **5R/6**",
    "Q. Internal resistance of an ideal current source? → **infinite**",
    "Q. Energy stored in a 2 H inductor carrying 3 A? → **9 J**",
    "Q. Specific gravity of a fully charged lead-acid cell? → **≈ 1.28**",
    "Q. 12 V battery, r = 0.5 Ω, load 5.5 Ω. Terminal voltage? → **11 V**",
    "Q. Below critical temperature a superconductor shows zero resistance and? → **Meissner effect (perfect diamagnetism)**"
   ]
  ],
  [
   "Rajasthan GK",
   "Questions likely in the exam",
   [
    "Q. Rajasthan's share of India's area? → **10.41 %**",
    "Q. Tropic of Cancer passes through which district? → **Banswara**",
    "Q. Longest inter-state border with? → **Madhya Pradesh**; shortest → **Punjab**",
    "Q. District with the longest Pakistan border? → **Jaisalmer**",
    "Q. Westernmost village? → **Katra (Jaisalmer)**",
    "Q. Number of districts and divisions now? → **41 and 7**",
    "Q. Who first used the name 'Rajputana'? → **George Thomas (1800)**",
    "Q. Rajasthan was formed (Rajasthan Day) on? → **30 March 1949**"
   ]
  ]
 ]
});
