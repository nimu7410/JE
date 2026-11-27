N(14, {
 "t": "Transformer III: Three-phase, Parallel, Auto & Special Transformers",
 "b": "Rajasthan: Population (Census 2011) & Tribes",
 "mock": 14,
 "asked": [
  "2025 (Rajasthan JEn): **auto-transformer**; 2018: auto-transformer recalled",
  "SSC JE: copper saving in an autotransformer, open-delta 57.7 %, parallel-operation conditions, load sharing by % impedance, vector groups (Dyn11), Scott-T, ONAN, tertiary winding",
  "Rajasthan GK: population 6.85 crore, sex ratio 928, literacy 66.1 %, Sahariya PVTG, Banswara highest ST share"
 ],
 "likely": [
  "Autotransformer: copper saved and power conducted",
  "Load sharing of two transformers with unequal % impedance",
  "Line currents of an 11 kV/433 V distribution transformer",
  "Census 2011 district extremes; Census 2027 timeline"
 ],
 "s": [
  [
   "Transformers",
   "Parallel operation",
   [
    "★ **Must match**: polarity; for 3-phase also phase sequence and **vector group (phase shift)**. **Should match**: voltage ratio, **% impedance**, X/R ratio. **Equal kVA is NOT needed.**",
    "★ Unequal voltage ratios ⇒ **circulating current even at no load**. Wrong polarity ⇒ dead short.",
    "★ Load sharing `S₁ = S·Z₂/(Z₁ + Z₂)` (same base). Two 500 kVA at 4 % and 5 % sharing 900 kVA ⇒ **500 and 400 kVA** (lower impedance takes more)."
   ]
  ],
  [
   "Transformers",
   "3-phase connections and vector groups",
   [
    {
     "fig": "<svg viewBox=\"0 0 660 230\" width=\"660\"><circle class=\"sa\" cx=\"110\" cy=\"100\" r=\"60\"/><text x=\"110\" y=\"32\" text-anchor=\"middle\" class=\"m\">12</text><text x=\"146\" y=\"42\" text-anchor=\"middle\" class=\"m\">1</text><text x=\"172\" y=\"68\" text-anchor=\"middle\" class=\"m\">2</text><text x=\"182\" y=\"104\" text-anchor=\"middle\" class=\"m\">3</text><text x=\"172\" y=\"140\" text-anchor=\"middle\" class=\"m\">4</text><text x=\"146\" y=\"166\" text-anchor=\"middle\" class=\"m\">5</text><text x=\"110\" y=\"176\" text-anchor=\"middle\" class=\"m\">6</text><text x=\"74\" y=\"166\" text-anchor=\"middle\" class=\"m\">7</text><text x=\"48\" y=\"140\" text-anchor=\"middle\" class=\"m\">8</text><text x=\"38\" y=\"104\" text-anchor=\"middle\" class=\"m\">9</text><text x=\"48\" y=\"68\" text-anchor=\"middle\" class=\"m\">10</text><text x=\"74\" y=\"42\" text-anchor=\"middle\" class=\"m\">11</text><path class=\"s\" d=\"M110 100 L110 49\" stroke-width=\"3\"/><path class=\"sr\" d=\"M110 100 L110 64\" stroke-width=\"3\"/><text x=\"110\" y=\"194\" text-anchor=\"middle\" class=\"b\">Yy0 / Dd0: 0°</text><circle class=\"sa\" cx=\"330\" cy=\"100\" r=\"60\"/><text x=\"330\" y=\"32\" text-anchor=\"middle\" class=\"m\">12</text><text x=\"366\" y=\"42\" text-anchor=\"middle\" class=\"m\">1</text><text x=\"392\" y=\"68\" text-anchor=\"middle\" class=\"m\">2</text><text x=\"402\" y=\"104\" text-anchor=\"middle\" class=\"m\">3</text><text x=\"392\" y=\"140\" text-anchor=\"middle\" class=\"m\">4</text><text x=\"366\" y=\"166\" text-anchor=\"middle\" class=\"m\">5</text><text x=\"330\" y=\"176\" text-anchor=\"middle\" class=\"m\">6</text><text x=\"294\" y=\"166\" text-anchor=\"middle\" class=\"m\">7</text><text x=\"268\" y=\"140\" text-anchor=\"middle\" class=\"m\">8</text><text x=\"258\" y=\"104\" text-anchor=\"middle\" class=\"m\">9</text><text x=\"268\" y=\"68\" text-anchor=\"middle\" class=\"m\">10</text><text x=\"294\" y=\"42\" text-anchor=\"middle\" class=\"m\">11</text><path class=\"s\" d=\"M330 100 L330 49\" stroke-width=\"3\"/><path class=\"sr\" d=\"M330 100 L348 69\" stroke-width=\"3\"/><text x=\"330\" y=\"194\" text-anchor=\"middle\" class=\"b\">Yd1 / Dy1: LV lags 30°</text><circle class=\"sa\" cx=\"550\" cy=\"100\" r=\"60\"/><text x=\"550\" y=\"32\" text-anchor=\"middle\" class=\"m\">12</text><text x=\"586\" y=\"42\" text-anchor=\"middle\" class=\"m\">1</text><text x=\"612\" y=\"68\" text-anchor=\"middle\" class=\"m\">2</text><text x=\"622\" y=\"104\" text-anchor=\"middle\" class=\"m\">3</text><text x=\"612\" y=\"140\" text-anchor=\"middle\" class=\"m\">4</text><text x=\"586\" y=\"166\" text-anchor=\"middle\" class=\"m\">5</text><text x=\"550\" y=\"176\" text-anchor=\"middle\" class=\"m\">6</text><text x=\"514\" y=\"166\" text-anchor=\"middle\" class=\"m\">7</text><text x=\"488\" y=\"140\" text-anchor=\"middle\" class=\"m\">8</text><text x=\"478\" y=\"104\" text-anchor=\"middle\" class=\"m\">9</text><text x=\"488\" y=\"68\" text-anchor=\"middle\" class=\"m\">10</text><text x=\"514\" y=\"42\" text-anchor=\"middle\" class=\"m\">11</text><path class=\"s\" d=\"M550 100 L550 49\" stroke-width=\"3\"/><path class=\"sr\" d=\"M550 100 L532 69\" stroke-width=\"3\"/><text x=\"550\" y=\"194\" text-anchor=\"middle\" class=\"b\">Dyn11: LV leads 30°</text><text x=\"330\" y=\"225\" text-anchor=\"middle\" class=\"m\">black = HV at 12 o'clock · red = LV · each hour = 30° lag</text></svg>",
     "cap": "Clock notation for vector groups."
    },
    [
     "Group",
     "Shift (LV vs HV)",
     "Examples"
    ],
    [
     "1",
     "0°",
     "Yy0, Dd0, Dz0"
    ],
    [
     "2",
     "180°",
     "Yy6, Dd6"
    ],
    [
     "3",
     "−30° (LV lags)",
     "Yd1, Dy1"
    ],
    [
     "4",
     "+30° (LV leads)",
     "Yd11, **Dyn11**"
    ],
    "Remember: Dy1/Yd1 ⇒ LV lags 30°; Dy11/Yd11 ⇒ LV leads 30°.",
    "★ Only transformers of the same group can be paralleled (Yd1 and Yd11 are 60° apart).",
    "★ **Delta–star (Dyn11) for 11 kV/433 V distribution**: star LV gives a **neutral for 3-phase 4-wire** supply; delta HV traps third harmonics and handles unbalance.",
    "★ Generator step-up: **delta–star** (HV star, neutral earthed). Receiving-end step-down: **star–delta**.",
    "★ Star–star: cheap for HV but third-harmonic and unbalance trouble ⇒ add a **tertiary delta** winding (also feeds auxiliaries/capacitors; ≈ ⅓ rating).",
    "★ Δ–Δ advantage: if one unit fails the bank keeps running in **open delta**.",
    "★ **Open delta (V–V)**: two units supply **57.7 %** of the three-unit bank (3 × 100 kVA ⇒ **173.2 kVA**); each unit used at 86.6 %.",
    "★ **Scott-T**: **3-phase to 2-phase** (teaser tap 86.6 %).",
    "★ 11 kV/433 V Δ–Y: phase turns ratio ≈ **44**. 100 kVA ⇒ HV line current ≈ **5.25 A**, LV ≈ 133 A. Standard LV no-load voltage **433 V**.",
    "★ One 3-phase unit vs three 1-phase units: unit is **cheaper, lighter, more efficient**; bank needs only one spare."
   ]
  ],
  [
   "Transformers",
   "Autotransformer",
   [
    {
     "fig": "<svg viewBox=\"0 0 660 220\" width=\"660\"><path class=\"sa\" d=\"M150 30 q14 8 0 16 q14 8 0 16 q14 8 0 16 q14 8 0 16 q14 8 0 16 q14 8 0 16 q14 8 0 16 q14 8 0 16 q14 8 0 16 q14 8 0 16\"/><path class=\"s\" d=\"M60 30 L150 30 M60 190 L150 190 L150 190 M150 190 L300 190 M150 110 L300 110\"/><circle class=\"fi\" cx=\"150\" cy=\"110\" r=\"4\"/><text x=\"40\" y=\"22\">V₁ (HV)</text><text x=\"310\" y=\"114\">V₂ (LV)</text><text x=\"165\" y=\"70\" class=\"m\">series part (N₁ − N₂)</text><text x=\"165\" y=\"154\" class=\"m\">common part (N₂) carries I₂ − I₁</text><text x=\"400\" y=\"40\" class=\"b\">Step-down auto-transformer</text><text x=\"400\" y=\"64\">K = V₂/V₁ (&lt; 1)</text><text x=\"400\" y=\"88\" class=\"ac\">copper saved = K × (two-winding)</text><text x=\"400\" y=\"110\">copper used = (1 − K)</text><text x=\"400\" y=\"134\">conducted power = K × S</text><text x=\"400\" y=\"156\">transformed power = (1 − K) × S</text><text x=\"400\" y=\"182\" class=\"rd\">no electrical isolation</text></svg>",
     "cap": "One winding shared by both sides."
    },
    "★ K = 0.5 (230/115 V) ⇒ **50 % copper saved**. 10 kVA, 400/300 V (K = 0.75) ⇒ **7.5 kVA conducted**, 2.5 kVA transformed.",
    "★ Most economical when K is close to 1. Advantages: less copper, smaller, higher efficiency, better regulation.",
    "★ Disadvantage: **no isolation**; if the common part opens, full HV reaches the load; lower impedance ⇒ bigger fault current.",
    "★ Uses: **motor starting**, **variac/dimmerstat**, feeder boosters, **400/220 kV interconnecting transformers**, traction."
   ]
  ],
  [
   "Transformers",
   "Tap changers and cooling",
   [
    "★ Taps on the **HV winding** (lower current, more turns ⇒ finer steps).",
    "★ Distribution transformers: **off-circuit tap changer**, ±5 % in 2.5 % steps. Power transformers: **on-load tap changer (OLTC)** with transition resistors, AVR controlled.",
    [
     "Code",
     "Meaning",
     "Use"
    ],
    [
     "**ONAN**",
     "Oil Natural, Air Natural",
     "distribution, small power"
    ],
    [
     "ONAF",
     "Oil Natural, Air Forced (fans)",
     "medium"
    ],
    [
     "OFAF / ODAF",
     "Oil Forced (Directed), Air Forced",
     "large"
    ],
    [
     "OFWF",
     "Oil Forced, Water Forced",
     "very large, hydro stations"
    ],
    [
     "AN",
     "dry type, air",
     "indoor, fire-risk areas"
    ]
   ]
  ],
  [
   "Transformers",
   "Special transformers",
   [
    [
     "Type",
     "Key feature / use"
    ],
    [
     "**Welding**",
     "**high leakage reactance**, drooping characteristic"
    ],
    [
     "**Pulse**",
     "isolation and **triggering of thyristor gates**"
    ],
    [
     "**Zig-zag (grounding)**",
     "**artificial neutral** for an ungrounded (delta) system"
    ],
    [
     "**Phase-shifting**",
     "controls **active power flow** between networks"
    ],
    [
     "**CSP**",
     "built-in HV fuse, LV breaker, lightning arrester"
    ],
    [
     "Isolation 1:1",
     "safety, no voltage change"
    ],
    [
     "Amorphous-core DT",
     "very low no-load loss"
    ],
    "★ Inrush current: **2nd harmonic** (used to block differential relays). Over-excitation: 5th harmonic.",
    "Standard DT ratings (IS 1180): 25, 63, 100, 160, 200, 250, 315, 400, 500, 630 kVA."
   ]
  ],
  [
   "Transformers",
   "Questions likely in the exam",
   [
    "Q. NOT essential for parallel operation? → **equal kVA rating**",
    "Q. 500 kVA at 4 % and 500 kVA at 5 % share 900 kVA. Loads? → **500 and 400 kVA**",
    "Q. Slightly different voltage ratios in parallel cause? → **circulating current at no load**",
    "Q. In Dyn11 the LV voltage? → **leads HV by 30°**",
    "Q. Why Δ–Y for 11 kV/433 V DTs? → **star LV gives a neutral for 4-wire supply**",
    "Q. Yd1 and Yd11 cannot be paralleled because? → **60° phase difference**",
    "Q. Tertiary delta in star–star transformers is for? → **third-harmonic path and stability**",
    "Q. Three 100 kVA in Δ–Δ, one removed. Capacity? → **≈ 173 kVA (57.7 %)**",
    "Q. Scott-T connection converts? → **3-phase to 2-phase**",
    "Q. Autotransformer with K = 0.5 saves? → **50 % copper**",
    "Q. 10 kVA, 400/300 V auto. Power conducted? → **7.5 kVA**",
    "Q. Main drawback of an autotransformer? → **no electrical isolation**",
    "Q. Tap changers are on the HV side because? → **lower current, finer steps**",
    "Q. ONAN means? → **oil natural, air natural**",
    "Q. Welding transformers have? → **high leakage reactance**",
    "Q. Zig-zag transformer provides? → **artificial neutral for earthing**",
    "Q. 100 kVA, 11 kV/433 V. HV line current? → **≈ 5.25 A**",
    "Q. Standard LV no-load voltage of an Indian DT? → **433 V**"
   ]
  ],
  [
   "Rajasthan GK",
   "Census 2011",
   [
    "Area: largest state, 3.42 lakh km² (10.41 % of India).",
    "★ Population **6.85 crore** = **5.66 %** of India; rank **8th** (7th after Telangana was formed). Decadal growth **21.3 %**.",
    "★ Density **200/km²**. Sex ratio **928**. Child sex ratio **888**. Literacy **66.1 %** (male 79.2, female 52.1). Urban ≈ 24.9 %. SC ≈ 17.8 %, ST ≈ 13.5 %.",
    [
     "Indicator",
     "Highest",
     "Lowest"
    ],
    [
     "Population",
     "Jaipur",
     "Jaisalmer"
    ],
    [
     "Density",
     "Jaipur (≈ 595)",
     "Jaisalmer (17)"
    ],
    [
     "Sex ratio",
     "**Dungarpur (994)**",
     "**Dholpur (846)**"
    ],
    [
     "Child sex ratio",
     "Banswara",
     "Jhunjhunu"
    ],
    [
     "Literacy",
     "**Kota (76.6 %)**",
     "**Jalore (54.9 %)**"
    ],
    [
     "Decadal growth",
     "**Barmer**",
     "Sri Ganganagar"
    ],
    [
     "Urban share",
     "Kota",
     "Dungarpur"
    ],
    [
     "SC share",
     "Sri Ganganagar",
     "Dungarpur"
    ],
    [
     "ST share",
     "**Banswara (≈ 76 %)**",
     "Bikaner/Nagaur"
    ],
    "Census 2027: house-listing in 2026; population count with reference date **1 March 2027** (1 October 2026 for snow-bound areas); first digital census, with caste enumeration."
   ]
  ],
  [
   "Rajasthan GK",
   "Tribes",
   [
    "★ Largest tribe: **Meena**; second: **Bhil** (Banswara, Dungarpur, Udaipur).",
    "★ **Sahariya**: the **only PVTG** of Rajasthan — **Baran** (Shahabad, Kishanganj); Sitabari fair = 'Kumbh of the Sahariyas'.",
    "★ **Garasia**: **Sirohi** (Abu Road, Pindwara). **Kathodi**: Udaipur, made **katha** from khair. **Damor**: Dungarpur (Simalwara).",
    "Bhil terms: pal (village), gameti (head), ku/tapra (huts); Gavri dance-drama. Mangarh (Banswara) massacre 1913 — Govind Guru (Day 23).",
    "Others: Kalbeliya (snake charmers; dance on UNESCO list 2010), Gadia Lohar, Banjara, Raika/Rebari (camel herders), Sansi, Kanjar.",
    "★ Scheduled (TSP) area: Banswara, Dungarpur, Pratapgarh fully; parts of Udaipur, Salumbar, Sirohi, Rajsamand, Chittorgarh, Pali, and Baran (Shahabad, Kishanganj — Sahariya area).",
    "★ **Beneshwar fair** (Dungarpur; Som–Mahi–Jakham confluence; Magh Purnima) = 'Kumbh of the tribals'."
   ]
  ],
  [
   "Rajasthan GK",
   "Questions likely in the exam",
   [
    "Q. Population of Rajasthan (2011)? → **≈ 6.85 crore**",
    "Q. Sex ratio (2011)? → **928**",
    "Q. Literacy rate (2011)? → **66.1 %**",
    "Q. Population density (2011)? → **200/km²**",
    "Q. Child sex ratio (2011)? → **888**",
    "Q. Highest sex ratio district? → **Dungarpur**; lowest → **Dholpur**",
    "Q. Highest literacy district? → **Kota**; lowest → **Jalore**",
    "Q. Highest decadal growth (2001–11)? → **Barmer**",
    "Q. District with highest ST share? → **Banswara**",
    "Q. Largest tribe? → **Meena**",
    "Q. Only PVTG of Rajasthan and its district? → **Sahariya, Baran**",
    "Q. Garasia tribe lives mainly in? → **Sirohi**"
   ]
  ]
 ]
});
