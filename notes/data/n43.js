N(43, {
 "t": "Utilization II: Traction, Electrolysis & Batteries (+ Signals primer)",
 "b": "Rajasthan: State Symbols, Nicknames, Firsts & 'Famous for'",
 "mock": 43,
 "asked": [
  "Rajasthan JEn 2013/2018 and SSC JE: 25 kV AC traction, speed–time curve (coasting), schedule vs average speed, tractive effort, adhesion, Faraday's laws (m = ZIt), electroplating (article = cathode), lead–acid plates and specific gravity, Ah capacity",
  "AVVNL mocks also test basic signals: power vs energy signal, impulse = du/dt, LTI ↔ impulse response, Nyquist rate, aliasing",
  "Rajasthan GK: state symbols, city nicknames (Pink/Blue/Golden City), first university, AIIMS/IIT Jodhpur"
 ],
 "likely": [
  "Schedule and average speed from distance, running time and stop time",
  "Mass deposited for given Z, I, t; backup time from Ah rating",
  "Sampling rate for a band-limited signal",
  "Nickname ↔ city matches; state game Basketball"
 ],
 "s": [
  [
   "Utilization",
   "Electric traction",
   [
    [
     "System",
     "Where",
     "Note"
    ],
    [
     "**25 kV, 50 Hz, 1-φ AC overhead**",
     "**Indian Railways main line** (adopted 1957; first section 1960)",
     "substations every ≈ 40–60 km; light OHE; causes unbalance and telecom interference"
    ],
    [
     "600–750 V DC (third rail/OHE)",
     "trams, many metros",
     "substations every few km"
    ],
    [
     "1500 V DC",
     "old Mumbai suburban (converted to 25 kV AC by 2016)",
     "—"
    ],
    [
     "3-φ AC",
     "obsolete",
     "two overhead wires"
    ],
    "★ Unbalance of single-phase traction load on the 3-φ grid is reduced by feeding successive sections from different phase pairs (and **Scott/V-connected** transformers); **neutral sections** separate them. **Booster transformers/return conductors** reduce telecom interference.",
    "★ Traction motor: classic **DC series** (high starting torque); modern locos (**WAG-9, WAP-7**, Vande Bharat) use **3-phase induction motors with IGBT VVVF converters** and **regenerative braking**.",
    {
     "fig": "<svg viewBox=\"0 0 800 270\" width=\"800\"><path class=\"s\" d=\"M50 230 L470 230 M50 230 L50 30\"/><text x=\"440\" y=\"250\" class=\"m\">time →</text><text x=\"56\" y=\"30\" class=\"m\">speed</text><path class=\"sa\" d=\"M50 230 L130 80\" stroke-width=\"3\"/><path class=\"sg\" d=\"M130 80 Q190 60 240 66\" stroke-width=\"3\"/><path class=\"s d\" d=\"M240 66 L330 92\"/><path class=\"sr\" d=\"M330 92 L400 230\" stroke-width=\"3\"/><path class=\"s d\" d=\"M50 66 L240 66\"/><text x=\"56\" y=\"60\" class=\"m\">crest speed V_m</text><text x=\"62\" y=\"170\" class=\"ac\">acceleration α</text><text x=\"150\" y=\"104\" class=\"m\">free run</text><text x=\"250\" y=\"110\" class=\"m\">coasting</text><text x=\"370\" y=\"160\" class=\"rd\">braking β</text><text x=\"500\" y=\"50\" class=\"b\">Speed–time curve</text><text x=\"500\" y=\"76\" class=\"m\">acceleration → free run (power on)</text><text x=\"500\" y=\"98\" class=\"m\">→ coasting (power off, own momentum)</text><text x=\"500\" y=\"120\" class=\"m\">→ braking to stop</text><text x=\"500\" y=\"146\" class=\"ac\">main line: trapezoidal (long free run)</text><text x=\"500\" y=\"168\" class=\"ac\">suburban: quadrilateral (no free run)</text><text x=\"500\" y=\"194\" class=\"m\">average = distance/running time</text><text x=\"500\" y=\"216\" class=\"rd\">schedule = distance/(running + stop)</text></svg>",
     "cap": "Speed–time curve of a train."
    },
    "★ **Coasting**: power switched off, train runs on momentum (saves energy). Crest speed / acceleration ⇒ acceleration time (60 km/h at 2 km/h/s ⇒ 30 s).",
    "★ **Average speed = distance ÷ running time**; **schedule speed = distance ÷ (running + stop time)**. 2 km, 3 min running, 1 min stop ⇒ average **40 km/h**, schedule **30 km/h**.",
    "★ **Tractive effort** `F_t = 277.8 W_e α + 98.1 W G + W r` (N; W tonnes, W_e ≈ 1.1W, α km/h/s, G gradient %, r N/tonne). Gradient force ∝ **weight × gradient** (500 t, 1 % ⇒ ≈ 49 kN); W = 400 t (W_e = 440 t), α = 1 km/h/s ⇒ 277.8 × 440 ≈ **122 kN**. Typical suburban α 1.5–4, β 3–4 km/h/s.",
    "★ Trapezoidal run distance `D = V_mT/3600 − (V_m²/7200)(1/α + 1/β)` km (V_m km/h, T s): 60 km/h, α 2, β 3, T 120 s ⇒ **1.583 km**.",
    "★ **Maximum tractive effort without slipping = μ × adhesive weight** (μ ≈ 0.25 dry rail, ≈ 0.08 wet, ≈ 0.35 sanded): 120 t ⇒ 0.25 × 120 × 9.81 ≈ **294 kN**.",
    "★ Traction power `P(kW) = F_t(N) × V(km/h)/3600`.",
    "★ **Specific energy consumption** (Wh/tonne-km) **rises with frequent stops**, high speed and steep gradients; falls with coasting and regenerative braking."
   ]
  ],
  [
   "Utilization",
   "Electrolysis",
   [
    {
     "fig": "<svg viewBox=\"0 0 800 250\" width=\"800\"><rect class=\"fs\" x=\"120\" y=\"90\" width=\"240\" height=\"130\"/><text x=\"200\" y=\"210\" class=\"m\">electrolyte</text><text x=\"190\" y=\"226\" class=\"m\">(salt of metal)</text><rect class=\"fr\" x=\"160\" y=\"90\" width=\"18\" height=\"120\"/><rect class=\"fa\" x=\"310\" y=\"70\" width=\"18\" height=\"120\"/><path class=\"s\" d=\"M169 90 L169 40 L220 40 M260 40 L319 40 L319 70 M220 26 L220 54 M232 34 L232 46 M244 26 L244 54 M256 34 L256 46\"/><text x=\"205\" y=\"22\" class=\"m\">+  DC  −</text><text x=\"40\" y=\"66\" class=\"rd\">anode (+)</text><text x=\"40\" y=\"82\" class=\"m\">plating metal</text><text x=\"336\" y=\"66\" class=\"ac\">cathode (−)</text><text x=\"336\" y=\"82\" class=\"m\">article to be plated</text><path class=\"sa\" d=\"M180 140 L300 140\"/><path class=\"sa\" d=\"M290 134 L300 140 L290 146\"/><text x=\"200\" y=\"132\" class=\"ac\">metal ions</text><text x=\"500\" y=\"60\" class=\"b\">Electroplating (Faraday)</text><text x=\"500\" y=\"86\" class=\"m\">1st law: m = Z I t</text><text x=\"500\" y=\"110\" class=\"m\">2nd law: m ∝ chemical equivalent</text><text x=\"500\" y=\"134\" class=\"m\">Z = E/F, F ≈ 96 485 C</text><text x=\"500\" y=\"158\" class=\"ac\">Cu: 0.329 mg/C × 10 A × 3600 s</text><text x=\"500\" y=\"180\" class=\"ac\">   = 11.8 g</text><text x=\"500\" y=\"206\" class=\"rd\">anodizing: article is the ANODE</text></svg>",
     "cap": "Electroplating cell."
    },
    "★ **Faraday's 1st law**: `m = ZIt` (Z = electrochemical equivalent). Cu: 0.329 mg/C, 10 A, 1 h ⇒ **11.8 g**. Ag: 1.118 mg/C, 2 A, 30 min ⇒ **4.02 g**.",
    "★ **2nd law**: same charge ⇒ masses ∝ **chemical equivalents** (atomic weight/valency). Cu and Ag cells in series, 1 g Ag ⇒ Cu = 31.75/107.9 = **0.294 g**. **Faraday constant ≈ 96 485 C/mol** (of electrons) — 96 485 C liberates one gram-equivalent. With current efficiency η: `m = ηMIt/(nF)`.",
    "★ Electroplating: article = **cathode**, plating metal = anode, electrolyte = salt of plating metal. **Anodizing** (Al oxide film): article = **anode**.",
    "Uses: electro-refining (pure Cu), electro-extraction (**aluminium** — Hall–Héroult, Na, Mg), electroforming, electrotyping. Current efficiency = actual mass ÷ theoretical mass."
   ]
  ],
  [
   "Utilization",
   "Batteries (beyond Day 1)",
   [
    "★ **Capacity in Ah**: backup time = Ah ÷ load current (100 Ah at 5 A ⇒ **20 h**; real time falls at high rates). **C-rate**: 1C discharges in 1 h.",
    "★ **Ah efficiency** (≈ 85–90 %) > **Wh efficiency** (≈ 70–80 %). Charge 10 A × 12 h, discharge 8 A × 13 h ⇒ Ah efficiency 104/120 = **86.7 %**.",
    "★ Lead–acid: + **PbO₂**, − spongy Pb, both → **PbSO₄** on discharge; **specific gravity ≈ 1.25–1.28 charged, ≈ 1.1–1.15 discharged** — checked with a **hydrometer** (state of charge). Cell 2 V ⇒ 12 V battery = **6 cells**. Sulphation from long undercharge; gassing starts at ≈ 2.4 V/cell. **Ni–Fe (Edison)**: + NiOOH (charged) → Ni(OH)₂, − iron, **KOH** electrolyte (rugged).",
    [
     "Cell",
     "Nominal voltage"
    ],
    [
     "Lead–acid",
     "2.0 V"
    ],
    [
     "Ni–Cd, Ni–Fe (Edison), Ni–MH",
     "1.2 V"
    ],
    [
     "**Li-ion** (NMC)",
     "**3.6–3.7 V**"
    ],
    [
     "LiFePO₄ (LFP)",
     "3.2 V"
    ],
    [
     "Leclanché / alkaline (primary)",
     "1.5 V"
    ],
    "Charging: constant current, constant voltage (**CC–CV then cut-off for Li-ion**), **trickle/float** for lead–acid. Identical cells in **series add voltage** (same Ah); in **parallel add Ah** (same voltage). Substations use 110 V/220 V DC battery banks (VRLA/SMF) for protection and tripping."
   ]
  ],
  [
   "Signals & Systems",
   "Primer (full topic Day 46)",
   [
    "★ **Energy signal**: finite energy, zero average power (a single pulse). **Power signal**: finite average power, infinite energy (**periodic signals, e.g. sinusoids**).",
    "★ Even `x(−t) = x(t)` (cos); odd `x(−t) = −x(t)` (sin). Period of `sin ωt` = 2π/ω (sin 100πt ⇒ **0.02 s**).",
    {
     "fig": "<svg viewBox=\"0 0 800 200\" width=\"800\"><path class=\"s\" d=\"M20 150 L200 150 M100 150 L100 40\"/><path class=\"sa\" d=\"M20 150 L100 150 L100 80 L190 80\" stroke-width=\"2.5\"/><text x=\"60\" y=\"180\" class=\"m\">step u(t) ↔ 1/s</text><path class=\"s\" d=\"M230 150 L410 150 M310 150 L310 40\"/><path class=\"sr\" d=\"M310 150 L310 50\" stroke-width=\"3\"/><path class=\"sr\" d=\"M303 60 L310 48 L317 60\"/><text x=\"270\" y=\"180\" class=\"m\">impulse δ(t) ↔ 1</text><path class=\"s\" d=\"M440 150 L620 150 M520 150 L520 40\"/><path class=\"sg\" d=\"M440 150 L520 150 L610 60\" stroke-width=\"2.5\"/><text x=\"480\" y=\"180\" class=\"m\">ramp r(t) ↔ 1/s²</text><text x=\"640\" y=\"70\" class=\"b\">Relations</text><text x=\"640\" y=\"96\" class=\"m\">δ = du/dt</text><text x=\"640\" y=\"120\" class=\"m\">u = dr/dt</text><text x=\"640\" y=\"144\" class=\"ac\">integrate ⇒ next</text></svg>",
     "cap": "Standard test signals."
    },
    "★ **LTI system is completely described by its impulse response h(t)**; output = input ∗ h(t). **Convolution in time ⇔ multiplication in frequency.**",
    "★ **Causal**: output depends only on present and past inputs. **BIBO stable**: ∫|h(t)|dt finite ⇔ all poles of a causal rational system in the **left half-plane**.",
    "★ **Fourier series**: periodic signal = sum of harmonics. **Fourier transform** of a rectangular pulse = **sinc**. Time shift: `x(t − t₀) ↔ e^(−jωt₀)X(ω)`. z-transform of u[n] = **z/(z − 1)**.",
    "★ **Sampling theorem**: Nyquist rate = **2 f_max**; use f_s > 2f_max for safe recovery. Speech 4 kHz ⇒ **8 kHz**. Sampling below it causes **aliasing**. cos 200πt + cos 600πt (100 and 300 Hz) ⇒ Nyquist rate **600 Hz**."
   ]
  ],
  [
   "Utilization",
   "Questions likely in the exam",
   [
    "Q. Main-line traction in India? → **25 kV, 50 Hz, 1-φ AC overhead**",
    "Q. 'Coasting' means? → **power off, train runs on momentum**",
    "Q. 2 km, running 3 min, stop 1 min. Schedule speed? → **30 km/h**",
    "Q. Same run, average speed? → **40 km/h**",
    "Q. 3 km, running 4 min, stop 1 min. Schedule and average? → **36 and 45 km/h**",
    "Q. Maximum tractive effort without slipping? → **μ × adhesive weight**",
    "Q. Specific energy consumption rises when? → **stops are more frequent**",
    "Q. Modern Indian electric locos use? → **3-φ induction motors with IGBT converters**",
    "Q. Cu (Z = 0.329 mg/C), 10 A for 1 h. Mass? → **≈ 11.8 g**",
    "Q. Faraday's second law relates mass to? → **chemical equivalent**",
    "Q. Faraday constant? → **≈ 96 485 C/mol** (charge for one gram-equivalent)",
    "Q. Article in electroplating is the? → **cathode**",
    "Q. Positive plate of a charged lead–acid cell? → **PbO₂**",
    "Q. 100 Ah battery at 5 A lasts? → **20 h**",
    "Q. Li-ion (NMC) cell voltage? → **3.6–3.7 V** (LFP 3.2 V)",
    "Q. State of charge of lead–acid checked by? → **specific gravity (hydrometer)**",
    "Q. A sinusoid is an? → **power signal**",
    "Q. du(t)/dt = ? → **δ(t)**",
    "Q. LTI system is fully described by? → **impulse response**",
    "Q. FT of a rectangular pulse? → **sinc**",
    "Q. z-transform of u[n]? → **z/(z − 1)**",
    "Q. 4 kHz speech minimum sampling rate? → **8 kHz**",
    "Q. Sampling below Nyquist rate causes? → **aliasing**",
    "Q. Period of sin(100πt)? → **0.02 s**"
   ]
  ],
  [
   "Rajasthan GK",
   "State symbols",
   [
    [
     "Symbol",
     "Rajasthan"
    ],
    [
     "Tree",
     "**Khejri** (1983, *Prosopis cineraria*) — 'Kalpavriksha of the desert'"
    ],
    [
     "Flower",
     "**Rohida** (1983, *Tecomella undulata*) — 'Marwar teak'"
    ],
    [
     "Bird",
     "**Godawan / Great Indian Bustard** (1981)"
    ],
    [
     "Animals",
     "**Chinkara** (wild, **1981** in exam books; notified 1983) and **camel** (domestic, **2014**)"
    ],
    [
     "Game",
     "**Basketball** (1948)"
    ],
    [
     "Dance (regarded)",
     "**Ghoomar**"
    ],
    [
     "Song (regarded)",
     "**'Kesariya Balam Padharo Mhare Des'**"
    ],
    [
     "Instrument (regarded)",
     "**Algoza**"
    ],
    "! Animal/bird/tree details and conservation: Days 5–6."
   ]
  ],
  [
   "Rajasthan GK",
   "Nicknames",
   [
    [
     "Place",
     "Nickname"
    ],
    [
     "**Jaipur**",
     "**Pink City** (painted **1876** under **Sawai Ram Singh II** for the Prince of Wales); Paris of India"
    ],
    [
     "**Jodhpur**",
     "**Blue City, Sun City**; gateway of the Thar"
    ],
    [
     "**Jaisalmer**",
     "**Golden City**"
    ],
    [
     "**Udaipur**",
     "**City of Lakes**; Venice of the East"
    ],
    [
     "**Sri Ganganagar**",
     "**food basket / granary** of Rajasthan"
    ],
    [
     "**Bharatpur**",
     "**eastern gateway** of Rajasthan; Lohagarh (iron fort)"
    ],
    [
     "Alwar",
     "Simhadwar (lion gate) of Rajasthan"
    ],
    [
     "**Mount Abu**",
     "**Shimla of Rajasthan**; Guru Shikhar named after **Guru Dattatreya**"
    ],
    [
     "**Ajmer**",
     "**Heart of Rajasthan**"
    ],
    [
     "**Pushkar**",
     "**Teerthraj**"
    ],
    [
     "Machkund (Dholpur)",
     "Teerthon ka Bhanja"
    ],
    [
     "**Kota**",
     "**coaching capital**; industrial city"
    ],
    [
     "**Banswara**",
     "**city of a hundred islands**"
    ],
    [
     "Bundi",
     "city of stepwells (baoris); Chhoti Kashi"
    ],
    [
     "Jhalawar",
     "Nagpur of Rajasthan (oranges); Jhalrapatan — city of bells"
    ],
    [
     "Kishangarh",
     "marble city"
    ],
    [
     "Bhilwara",
     "textile city / Manchester of Rajasthan"
    ],
    "Famous for: **Mathania** (Jodhpur) — **red chillies**; **Nagaur — kasuri methi**; **Sojat — mehendi**; Bikaner — bhujia; Makrana — marble; Ramganj Mandi — coriander. **Keoladeo** was a **duck-shooting reserve** of the Bharatpur rulers before becoming a park."
   ]
  ],
  [
   "Rajasthan GK",
   "Firsts and institutions",
   [
    [
     "Institution",
     "Place / year"
    ],
    [
     "**University of Rajasthan** (Rajputana University) — first",
     "Jaipur, **8 January 1947** (renamed 1956)"
    ],
    [
     "**AIIMS**",
     "**Jodhpur** (2012)"
    ],
    [
     "**IIT**",
     "**Jodhpur** (2008)"
    ],
    [
     "**Central University of Rajasthan**",
     "**Bandarsindri, Kishangarh (Ajmer)**, 2009"
    ],
    [
     "**Vardhman Mahaveer Open University**",
     "**Kota** (1987)"
    ],
    [
     "IIM",
     "Udaipur (2011)"
    ],
    [
     "National Law University",
     "Jodhpur (1999)"
    ],
    [
     "CEERI / BITS",
     "Pilani (Jhunjhunu)"
    ],
    [
     "CAZRI, AFRI",
     "Jodhpur (desert research)"
    ],
    "★ Firsts: first Vande Bharat in Rajasthan — **Ajmer–Delhi Cantt (12 April 2023)**; Jaipur Metro (2015); RAPP Rawatbhata (1973); Panchayati Raj Nagaur (1959); first national park Ranthambore (1980)."
   ]
  ],
  [
   "Rajasthan GK",
   "Questions likely in the exam",
   [
    "Q. State game of Rajasthan? → **Basketball**",
    "Q. Song regarded as the state song? → **'Kesariya Balam Padharo Mhare Des'**",
    "Q. Instrument regarded as the state instrument? → **Algoza**",
    "Q. 'Blue City' and 'Sun City'? → **Jodhpur**",
    "Q. 'Golden City'? → **Jaisalmer**",
    "Q. 'Food basket' of Rajasthan? → **Sri Ganganagar**",
    "Q. 'Eastern gateway' of Rajasthan? → **Bharatpur**",
    "Q. 'Shimla of Rajasthan'? → **Mount Abu**",
    "Q. 'Heart of Rajasthan'? → **Ajmer**",
    "Q. 'Teerthraj'? → **Pushkar**",
    "Q. 'City of a hundred islands'? → **Banswara**",
    "Q. Jaipur was painted pink under? → **Sawai Ram Singh II (1876)**",
    "Q. Mathania is famous for? → **red chillies**",
    "Q. First university of Rajasthan (year)? → **Rajputana University, 1947**",
    "Q. Central University of Rajasthan is at? → **Bandarsindri (Kishangarh)**",
    "Q. VMOU is at? → **Kota**"
   ]
  ]
 ]
});
