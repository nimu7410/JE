N(12, {
 "t": "Transformer I: Principle, EMF Equation & Equivalent Circuit",
 "b": "Rajasthan: Industries & Industrial Development",
 "mock": 12,
 "asked": [
  "Transformers: 8 questions in 2011, 2 in 2013, 2 recalled in 2018 — the most-asked machine",
  "SSC JE: EMF equation, turns ratio and currents, referred impedance, no-load current parts, V/f and flux, transformer on DC, Buchholz/conservator/breather",
  "Rajasthan GK: RIICO 1969, Lakheri first cement factory, Bhilwara textile city, Neemrana Japanese zone"
 ],
 "likely": [
  "`E = 4.44 f N B_m A` numerical",
  "Impedance seen at the primary `(N₁/N₂)² Z`",
  "Effect of lower frequency at the same voltage",
  "Rising Rajasthan summit (Dec 2024); RIPS 2024; DMIC nodes"
 ],
 "s": [
  [
   "Transformers",
   "Principle and construction",
   [
    {
     "fig": "<svg viewBox=\"0 0 640 200\" width=\"640\"><path class=\"fs\" d=\"M150 30 L330 30 L330 170 L150 170 Z M180 60 L300 60 L300 140 L180 140 Z\" fill-rule=\"evenodd\"/><path class=\"sa\" d=\"M150 55 q14 7.5 0 15 q14 7.5 0 15 q14 7.5 0 15 q14 7.5 0 15 q14 7.5 0 15 q14 7.5 0 15\"/><path class=\"sr\" d=\"M330 70 q14 7.5 0 15 q14 7.5 0 15 q14 7.5 0 15 q14 7.5 0 15\"/><path class=\"s\" d=\"M60 55 L150 55 M60 145 L150 145 M330 70 L420 70 M330 130 L420 130\"/><text x=\"60\" y=\"48\">V₁, I₁</text><text x=\"140\" y=\"190\" text-anchor=\"middle\" class=\"m\">N₁ turns</text><text x=\"380\" y=\"62\">V₂, I₂</text><text x=\"340\" y=\"190\" text-anchor=\"middle\" class=\"m\">N₂ turns</text><path class=\"s d\" d=\"M190 100 L290 100\"/><text x=\"240\" y=\"95\" text-anchor=\"middle\" class=\"m\">Φ_m</text><text x=\"440\" y=\"60\" class=\"ac\">E = 4.44 f N Φ_m</text><text x=\"440\" y=\"84\">V₁/V₂ = N₁/N₂ = I₂/I₁</text><text x=\"440\" y=\"108\" class=\"m\">frequency unchanged</text><text x=\"440\" y=\"128\" class=\"m\">works on mutual induction</text><text x=\"440\" y=\"148\" class=\"m\">on DC: no back EMF ⇒ burns</text></svg>",
     "cap": "Two windings linked by a common flux in a laminated core."
    },
    "★ Works on **mutual induction**; static; changes V and I but **not frequency**. Ideal: no losses, no leakage, infinite μ.",
    "★ On **DC**: flux does not change ⇒ no back EMF ⇒ current limited only by winding R ⇒ **huge current, burns out**.",
    "★ **Core type**: windings on two limbs. **Shell type**: windings on the **central limb**, core around them (low-voltage, high-current use).",
    "★ **Stepped (cruciform) core**: less mean length of turn and copper for the same core area. CRGO laminations 0.25–0.35 mm.",
    "LV winding is placed next to the core (needs less insulation); HV outside.",
    "1:1 **isolation transformer**: safety isolation, no voltage change."
   ]
  ],
  [
   "Transformers",
   "EMF equation and ratios",
   [
    "★ **`E = 4.44 f N Φ_m = 4.44 f N B_m A`**. 500 turns, 0.01 Wb, 50 Hz ⇒ **1110 V**. Per turn: 0.025 m², 1.2 T ⇒ **6.66 V**.",
    "★ EMF per turn is the same in both windings. `V₁/V₂ = N₁/N₂ = I₂/I₁`. 2200/220 V with 1000 primary turns ⇒ **100** secondary turns.",
    "★ Full-load current `I = VA/V`: 10 kVA, 2200/220 V ⇒ **4.55 A and 45.5 A**.",
    "★ **Flux ∝ V/f**. Same V at 40 Hz instead of 50 Hz ⇒ flux **+25 %** ⇒ saturation, high magnetising current, more core loss. V and f both +10 % ⇒ flux unchanged.",
    "★ Mutual flux stays almost constant from no load to full load (fixed by V/f) ⇒ core loss constant."
   ]
  ],
  [
   "Transformers",
   "No-load current",
   [
    {
     "fig": "<svg viewBox=\"0 0 680 200\" width=\"680\"><path class=\"s\" d=\"M60 160 L300 160 M60 160 L60 20\"/><path class=\"sa\" d=\"M60 160 L60 30\"/><path class=\"fa\" d=\"M55 36 L60 26 L65 36Z\"/><text x=\"70\" y=\"36\" class=\"ac\">V₁</text><path class=\"sr\" d=\"M60 160 L250 160\"/><path class=\"fr\" d=\"M244 155 L254 160 L244 165Z\"/><text x=\"200\" y=\"182\" class=\"rd\">Φ and I_μ (90° behind V)</text><path class=\"s\" d=\"M60 160 L250 135\"/><text x=\"252\" y=\"132\">I₀</text><path class=\"sg d\" d=\"M250 135 L250 160\"/><text x=\"80\" y=\"110\" class=\"m\">φ₀ ≈ 80° (between V₁ and I₀)</text><text x=\"360\" y=\"40\">I_w = I₀ cos φ₀ (core loss)</text><text x=\"360\" y=\"64\">I_μ = I₀ sin φ₀ (magnetising)</text><text x=\"360\" y=\"96\" class=\"m\">I₀ ≈ 2–5 % of full load</text><text x=\"360\" y=\"116\" class=\"m\">pf ≈ 0.1–0.3 lagging</text><text x=\"360\" y=\"136\" class=\"m\">rich in 3rd harmonic</text></svg>",
     "cap": "No-load phasors: I₀ lags V₁ by almost 90°."
    },
    "★ 1 A at 0.2 pf ⇒ **I_μ = 0.98 A**, I_w = 0.2 A.",
    "! Contrast: no-load magnetising current ⇒ **3rd harmonic**; switching inrush ⇒ **2nd harmonic**.",
    "★ **Inrush current** is highest when switched on at **voltage zero** (flux can reach 2Φ_m + residual); 6–10 × rated; rich in **2nd harmonic**.",
    "Hum: magnetostriction at 100 Hz."
   ]
  ],
  [
   "Transformers",
   "Equivalent circuit",
   [
    {
     "fig": "<svg viewBox=\"0 0 720 170\" width=\"720\"><path class=\"s\" d=\"M30 40 L120 40 M178 40 L250 40 M308 40 L400 40 M30 140 L400 140 M80 40 L80 70 M80 110 L80 140 M140 40 L140 70 M140 110 L140 140\"/><rect class=\"fp\" x=\"72\" y=\"70\" width=\"16\" height=\"40\" rx=\"2\"/><text x=\"64\" y=\"94\" text-anchor=\"end\">R₀</text><rect class=\"fs\" x=\"132\" y=\"70\" width=\"16\" height=\"40\" rx=\"2\"/><text x=\"156\" y=\"94\">X₀</text><rect class=\"fp\" x=\"120\" y=\"32\" width=\"58\" height=\"16\" rx=\"2\"/><text x=\"149\" y=\"26\" text-anchor=\"middle\">R₀₁</text><rect class=\"fs\" x=\"250\" y=\"32\" width=\"58\" height=\"16\" rx=\"2\"/><text x=\"279\" y=\"26\" text-anchor=\"middle\">X₀₁</text><rect class=\"fp\" x=\"392\" y=\"60\" width=\"16\" height=\"60\" rx=\"2\"/><text x=\"420\" y=\"94\">load Z′</text><path class=\"s\" d=\"M400 40 L400 60 M400 120 L400 140\"/><text x=\"470\" y=\"40\" class=\"m\">shunt branch moved to input</text><text x=\"470\" y=\"60\" class=\"m\">R₀: core loss · X₀: magnetising</text><text x=\"470\" y=\"88\" class=\"ac\">R₀₁ = R₁ + R₂(N₁/N₂)²</text><text x=\"470\" y=\"108\" class=\"ac\">Z′ = Z(N₁/N₂)²</text></svg>",
     "cap": "Approximate equivalent circuit referred to the primary. The shunt branch is moved to the input because I₀ is small — it simplifies calculation with little error."
    },
    "★ Referred to primary: `R₂′ = R₂(N₁/N₂)²` (10:1 ⇒ 0.02 Ω becomes **2 Ω**). `R₀₁ = 0.5 + 0.005 × 100 = **1.0 Ω**`.",
    "★ Load seen from primary `Z′ = (N₁/N₂)² Z` (8 Ω speaker, 10:1 ⇒ **800 Ω**) — impedance matching.",
    "★ **Leakage reactance**: flux that links only one winding. Reduced by interleaved windings.",
    "Per-unit impedance is the same from either side."
   ]
  ],
  [
   "Transformers",
   "Losses, rating and accessories",
   [
    "Laminations cut eddy loss; silicon steel cuts hysteresis loss (formulas on Day 7).",
    "★ **Core loss** (hysteresis + eddy) ≈ **constant**; **copper loss ∝ I²** (varies with load).",
    "★ Rated in **kVA**: copper loss depends on current, core loss on voltage — **not on load pf**.",
    "★ Efficiency 95–99 %: **no moving parts** (no friction/windage loss).",
    "★ **Conservator**: room for oil expansion, less oil–air contact. **Breather (silica gel)**: dries incoming air (blue = dry, pink = wet).",
    "★ **Buchholz relay**: gas relay between tank and conservator; **internal (incipient) faults** of oil-filled transformers with conservators; upper float alarm, lower float trip.",
    "★ **Explosion vent / pressure relief device**: releases pressure on severe faults. Also OTI/WTI, tap changer, bushings, radiators."
   ]
  ],
  [
   "Transformers",
   "Questions likely in the exam",
   [
    "Q. Transformer works on? → **mutual induction**",
    "Q. Primary connected to DC of rated voltage? → **no EMF induced, huge current, winding burns**",
    "Q. 500 turns, Φ_m = 0.01 Wb, 50 Hz. RMS EMF? → **1110 V**",
    "Q. 2200/220 V, 1000 primary turns. Secondary turns? → **100**",
    "Q. 10 kVA, 2200/220 V. Full-load currents? → **4.55 A and 45.5 A**",
    "Q. A transformer changes? → **voltage and current, not frequency**",
    "Q. In a shell-type transformer the windings are on? → **central limb**",
    "Q. Why rated in kVA? → **losses depend on V and I, not on pf**",
    "Q. No-load current 1 A at 0.2 pf. Magnetising part? → **0.98 A**",
    "Q. 0.02 Ω secondary resistance, N₁/N₂ = 10. Referred to primary? → **2 Ω**",
    "Q. 50 Hz transformer run at 40 Hz, same V. Flux? → **rises ≈ 25 %**",
    "Q. V and f both raised 10 %. Flux? → **unchanged**",
    "Q. Silica gel in the breather? → **absorbs moisture**",
    "Q. Buchholz relay protects against? → **internal faults in oil-filled transformers with conservators**",
    "Q. Inrush current is maximum when switched at? → **voltage zero**",
    "Q. Magnetising current contains mainly? → **3rd harmonic**",
    "Q. 8 Ω speaker on a 10:1 transformer. Impedance at primary? → **800 Ω**"
   ]
  ],
  [
   "Rajasthan GK",
   "Institutions, zones and policies",
   [
    "★ **RIICO** (industrial areas): **1969**. **RFC** (loans to MSMEs): **1955**. RAJSICO (small industries marketing): 1961.",
    "★ **Japanese Investment Zone: Neemrana** (with JETRO); second at Ghiloth. **Mahindra World City SEZ: Jaipur**. **Sitapura** (Jaipur): gems and jewellery SEZ. Boranada (Jodhpur): handicrafts.",
    "Bhiwadi and Neemrana lie in the NCR belt next to **Haryana**.",
    "★ **Rising Rajasthan Global Investment Summit**: Jaipur, **9–11 December 2024** (MoUs ≈ ₹35 lakh crore). Earlier: Resurgent Rajasthan (2015), Invest Rajasthan (2022).",
    "★ Single-window law: **Rajasthan Enterprises Single Window Enabling and Clearance Act, 2011**. MSME Act 2019: no approvals for the first 3 years.",
    "2024 policies: **RIPS 2024** (investment promotion), Integrated Clean Energy, MSME, Export Promotion, One District One Product, Mineral policies.",
    "Delhi–Mumbai Industrial Corridor: ≈ 39 % of its length in Rajasthan; nodes Khushkhera–Bhiwadi–Neemrana and Jodhpur–Pali–Marwar."
   ]
  ],
  [
   "Rajasthan GK",
   "Industries by place",
   [
    [
     "Industry / fact",
     "Place"
    ],
    [
     "First **cement** factory (1915–17)",
     "**Lakheri (Bundi)**"
    ],
    [
     "Cement — Rajasthan **1st** in India",
     "Chittorgarh ('cement city'), Nimbahera, Beawar, Sirohi"
    ],
    [
     "First textile mill (Krishna Mills, 1889)",
     "**Beawar**"
    ],
    [
     "**'Textile City' / Manchester of Rajasthan**",
     "**Bhilwara**"
    ],
    [
     "Textile processing and printing",
     "**Balotra**, Pali"
    ],
    [
     "**Asia's largest marble mandi**",
     "**Kishangarh** (Ajmer)"
    ],
    [
     "Chambal Fertilisers",
     "**Gadepan (Kota)**"
    ],
    [
     "Zinc smelters (Hindustan Zinc)",
     "**Debari** (Udaipur), Chanderiya (Chittorgarh)"
    ],
    [
     "Copper (Hindustan Copper)",
     "Khetri (Jhunjhunu)"
    ],
    [
     "**Kota Doria (Masuria) saris**",
     "**Kaithoon (Kota)**"
    ],
    [
     "Hand-block printing",
     "Sanganer, Bagru (Jaipur)"
    ],
    [
     "Sambhar Salts Ltd",
     "JV of Rajasthan govt and **Hindustan Salts**"
    ],
    [
     "Woollen market",
     "Bikaner"
    ],
    [
     "First sugar mill: Mewar Sugar Mills (1932)",
     "Bhupal Sagar (Chittorgarh)"
    ],
    [
     "HMT (machine tools); Instrumentation Ltd",
     "Ajmer; Kota"
    ],
    [
     "Shriram Fertilisers",
     "Kota"
    ],
    "GI tags: Bikaneri bhujia, Makrana marble, Kota doria, Sanganeri print, Molela clay work, Pokaran pottery, Thewa art, Sojat mehendi."
   ]
  ],
  [
   "Rajasthan GK",
   "Questions likely in the exam",
   [
    "Q. RIICO was set up in? → **1969**",
    "Q. Rajasthan Financial Corporation was set up in? → **1955**",
    "Q. First cement factory of Rajasthan? → **Lakheri (Bundi), 1915–17**",
    "Q. Rajasthan's rank in cement production? → **first**",
    "Q. 'Textile City' of Rajasthan? → **Bhilwara**",
    "Q. First textile mill (1889)? → **Krishna Mills, Beawar**",
    "Q. Asia's largest marble market? → **Kishangarh**",
    "Q. Chambal Fertilisers plant? → **Gadepan (Kota)**",
    "Q. Japanese Investment Zone? → **Neemrana**",
    "Q. Rising Rajasthan summit was held in? → **December 2024, Jaipur**",
    "Q. Kota Doria saris are woven at? → **Kaithoon**",
    "Q. Single-window clearance act year? → **2011**"
   ]
  ]
 ]
});
