N(13, {
 "t": "Transformer II: Tests, Regulation & Efficiency",
 "b": "Rajasthan: Transport & Tourism",
 "mock": 13,
 "asked": [
  "2011 (Rajasthan JEn): OC/SC test, efficiency, all-day efficiency",
  "SSC JE every year: max-efficiency load `√(P_i/P_cu)`, regulation `ε_r cos φ ± ε_x sin φ`, negative regulation at leading pf, SC-test R and X, Sumpner's test",
  "Rajasthan GK 2013: Ghat ki Guni tunnel, Bikaner–Agra highway; UNESCO sites"
 ],
 "likely": [
  "Efficiency at part load and given pf",
  "Load at which efficiency is maximum",
  "Separating hysteresis and eddy loss from two frequencies",
  "Hill Forts list (Mehrangarh not in it), first railway 1874, Delhi–Mumbai Expressway"
 ],
 "s": [
  [
   "Transformers",
   "OC and SC tests",
   [
    [
     "",
     "Open-circuit (no-load) test",
     "Short-circuit test"
    ],
    [
     "Side used",
     "**LV** (HV open)",
     "**HV** (LV shorted)"
    ],
    [
     "Voltage",
     "**rated**",
     "**5–10 % of rated** (to pass rated current)"
    ],
    [
     "Wattmeter reads",
     "**core (iron) loss**",
     "**full-load copper loss**"
    ],
    [
     "Gives",
     "R₀, X₀ (shunt branch)",
     "Z₀₁, R₀₁, X₀₁ (series branch)"
    ],
    [
     "Note",
     "LV side: safer, lower voltage, I₀ big enough to read; needs an **LPF wattmeter**",
     "core loss negligible (low flux)"
    ],
    "★ OC: `cos φ₀ = P₀/(V₁I₀)`, `R₀ = V₁²/P₀` (220 V, 1 A, 50 W ⇒ **968 Ω**), `X₀ = V₁/I_μ`.",
    "★ SC: `Z = V/I`, `R = P/I²`, `X = √(Z² − R²)` (100 V, 10 A, 600 W ⇒ **Z 10, R 6, X 8 Ω**).",
    "★ **Sumpner's (back-to-back) test**: two identical transformers; gives losses and **temperature rise (heat run)** without real loading.",
    "★ **Polarity test**: needed before **parallel operation** or 3-phase banks.",
    "Other tests: ratio, vector group, IR (megger), **impulse** (lightning 1.2/50 μs and switching surges), induced overvoltage (double frequency), oil BDV, **dissolved gas analysis** (early faults).",
    "★ Separating core losses (same B_m): `P = Af + Bf²`. 400 W at 50 Hz and 1000 W at 100 Hz ⇒ hysteresis **300 W**, eddy **100 W** at 50 Hz."
   ]
  ],
  [
   "Transformers",
   "Efficiency",
   [
    {
     "fig": "<svg viewBox=\"0 0 660 210\" width=\"660\"><path class=\"s\" d=\"M60 170 L470 170 M60 20 L60 170\"/><path class=\"sa\" d=\"M90.0,159.9 L93.0,149.6 L96.0,140.9 L99.0,133.5 L102.0,127.2 L105.0,121.6 L108.0,116.8 L111.0,112.5 L114.0,108.8 L117.0,105.4 L120.0,102.4 L123.0,99.6 L126.0,97.2 L129.0,95.0 L132.0,92.9 L135.0,91.1 L138.0,89.4 L141.0,87.9 L144.0,86.4 L147.0,85.1 L150.0,84.0 L153.0,82.9 L156.0,81.8 L159.0,80.9 L162.0,80.0 L165.0,79.2 L168.0,78.5 L171.0,77.8 L174.0,77.2 L177.0,76.6 L180.0,76.0 L183.0,75.5 L186.0,75.1 L189.0,74.6 L192.0,74.2 L195.0,73.9 L198.0,73.5 L201.0,73.2 L204.0,72.9 L207.0,72.7 L210.0,72.4 L213.0,72.2 L216.0,72.0 L219.0,71.8 L222.0,71.7 L225.0,71.5 L228.0,71.4 L231.0,71.3 L234.0,71.2 L237.0,71.1 L240.0,71.0 L243.0,70.9 L246.0,70.9 L249.0,70.8 L252.0,70.8 L255.0,70.8 L258.0,70.8 L261.0,70.8 L264.0,70.8 L267.0,70.8 L270.0,70.8 L273.0,70.9 L276.0,70.9 L279.0,70.9 L282.0,71.0 L285.0,71.1 L288.0,71.1 L291.0,71.2 L294.0,71.3 L297.0,71.3 L300.0,71.4 L303.0,71.5 L306.0,71.6 L309.0,71.7 L312.0,71.8 L315.0,71.9 L318.0,72.1 L321.0,72.2 L324.0,72.3 L327.0,72.4 L330.0,72.6 L333.0,72.7 L336.0,72.8 L339.0,73.0 L342.0,73.1 L345.0,73.3 L348.0,73.4 L351.0,73.6 L354.0,73.7 L357.0,73.9 L360.0,74.1 L363.0,74.2 L366.0,74.4 L369.0,74.6 L372.0,74.7 L375.0,74.9 L378.0,75.1 L381.0,75.3 L384.0,75.5 L387.0,75.6 L390.0,75.8 L393.0,76.0 L396.0,76.2 L399.0,76.4 L402.0,76.6 L405.0,76.8 L408.0,77.0 L411.0,77.2 L414.0,77.4 L417.0,77.6 L420.0,77.8 L423.0,78.0 L426.0,78.2 L429.0,78.4 L432.0,78.6 L435.0,78.8 L438.0,79.0 L441.0,79.2 L444.0,79.4 L447.0,79.7 L450.0,79.9\"/><path class=\"sr\" d=\"M60.0,170.0 L63.0,170.0 L66.0,170.0 L69.0,169.9 L72.0,169.9 L75.0,169.8 L78.0,169.7 L81.0,169.6 L84.0,169.5 L87.0,169.4 L90.0,169.2 L93.0,169.0 L96.0,168.9 L99.0,168.7 L102.0,168.5 L105.0,168.2 L108.0,168.0 L111.0,167.7 L114.0,167.4 L117.0,167.2 L120.0,166.8 L123.0,166.5 L126.0,166.2 L129.0,165.8 L132.0,165.5 L135.0,165.1 L138.0,164.7 L141.0,164.3 L144.0,163.8 L147.0,163.4 L150.0,162.9 L153.0,162.4 L156.0,161.9 L159.0,161.4 L162.0,160.9 L165.0,160.4 L168.0,159.8 L171.0,159.2 L174.0,158.6 L177.0,158.0 L180.0,157.4 L183.0,156.8 L186.0,156.1 L189.0,155.4 L192.0,154.8 L195.0,154.1 L198.0,153.3 L201.0,152.6 L204.0,151.9 L207.0,151.1 L210.0,150.3 L213.0,149.5 L216.0,148.7 L219.0,147.9 L222.0,147.0 L225.0,146.2 L228.0,145.3 L231.0,144.4 L234.0,143.5 L237.0,142.6 L240.0,141.7 L243.0,140.7 L246.0,139.7 L249.0,138.7 L252.0,137.7 L255.0,136.7 L258.0,135.7 L261.0,134.6 L264.0,133.6 L267.0,132.5 L270.0,131.4 L273.0,130.3 L276.0,129.2 L279.0,128.0 L282.0,126.9 L285.0,125.7 L288.0,124.5 L291.0,123.3 L294.0,122.1 L297.0,120.9 L300.0,119.6 L303.0,118.3 L306.0,117.0 L309.0,115.7 L312.0,114.4 L315.0,113.1 L318.0,111.8 L321.0,110.4 L324.0,109.0 L327.0,107.6 L330.0,106.2 L333.0,104.8 L336.0,103.3 L339.0,101.9 L342.0,100.4 L345.0,98.9 L348.0,97.4 L351.0,95.9 L354.0,94.4 L357.0,92.8 L360.0,91.2 L363.0,89.7 L366.0,88.1 L369.0,86.5 L372.0,84.8 L375.0,83.2 L378.0,81.5 L381.0,79.8 L384.0,78.1 L387.0,76.4 L390.0,74.7 L393.0,73.0 L396.0,71.2 L399.0,69.4 L402.0,67.7 L405.0,65.9 L408.0,64.0 L411.0,62.2 L414.0,60.3 L417.0,58.5 L420.0,56.6 L423.0,54.7 L426.0,52.8 L429.0,50.9 L432.0,48.9 L435.0,47.0 L438.0,45.0 L441.0,43.0 L444.0,41.0 L447.0,39.0 L450.0,36.9\"/><path class=\"sg d\" d=\"M60.0,135.0 L450.0,135.0\"/><path class=\"s d\" d=\"M260 30 L260 170\"/><text x=\"260\" y=\"186\" text-anchor=\"middle\" class=\"b\">x = √(P_i/P_cu)</text><text x=\"470\" y=\"186\" text-anchor=\"end\" class=\"m\">load fraction →</text><text x=\"480\" y=\"40\" class=\"ac\">efficiency η</text><text x=\"480\" y=\"62\" class=\"rd\">copper loss ∝ x²</text><text x=\"480\" y=\"84\" class=\"m\">iron loss (constant)</text><text x=\"480\" y=\"120\" class=\"b\">η max where</text><text x=\"480\" y=\"140\" class=\"b\">Cu loss = iron loss</text></svg>",
     "cap": "Efficiency peaks where variable loss equals constant loss."
    },
    "★ `η = xS cos φ / (xS cos φ + P_i + x²P_cu)`; copper loss ∝ x² (1600 W at full load ⇒ **900 W** at 75 %).",
    "★ **Maximum η when copper loss = iron loss**, at `x = √(P_i/P_cu)` (P_cu 1600, P_i 900 ⇒ **75 %** load).",
    "★ 10 kVA, P_i 100 W, P_cu 200 W, full load, pf 1 ⇒ **97.1 %**. Same with P_cu 400 W at half load ⇒ 96.2 %.",
    "★ For a given kVA, η is highest at **unity pf**; the load for max η does not depend on pf.",
    "★ **All-day efficiency** = kWh out ÷ kWh in over 24 h. **Distribution transformers** (always on, varying load) are built with **low iron loss**, max η at ≈ 50–70 % load. Power transformers: max η near full load.",
    "All-day example: 100 kVA, P_i 1 kW, P_cu 2 kW, pf 1; full load 8 h, half load 8 h, no load 8 h ⇒ output 1200 kWh, losses 24 + 16 + 4 = 44 kWh ⇒ **96.5 %**.",
    "★ **BEE star rating** of distribution transformers uses **total losses at 50 % and 100 % load**."
   ]
  ],
  [
   "Transformers",
   "Voltage regulation",
   [
    "★ Regulation = (V_NL − V_FL) ÷ V_NL ('regulation down', most Indian books) or ÷ V_FL ('regulation up'). Use whichever form appears in the options.",
    {
     "fig": "<svg viewBox=\"0 0 660 200\" width=\"660\"><path class=\"s\" d=\"M170 100 L590 100 M380 20 L380 180\"/><path class=\"sa\" d=\"M180.0,160.0 L184.4,158.9 L188.9,157.8 L193.3,156.5 L197.8,155.2 L202.2,153.9 L206.7,152.5 L211.1,151.0 L215.6,149.4 L220.0,147.8 L224.4,146.1 L228.9,144.4 L233.3,142.6 L237.8,140.8 L242.2,138.9 L246.7,137.0 L251.1,135.0 L255.6,133.0 L260.0,130.9 L264.4,128.8 L268.9,126.7 L273.3,124.5 L277.8,122.3 L282.2,120.1 L286.7,117.9 L291.1,115.6 L295.6,113.3 L300.0,111.0 L304.4,108.7 L308.9,106.4 L313.3,104.0 L317.8,101.7 L322.2,99.3 L326.7,97.0 L331.1,94.7 L335.6,92.3 L340.0,90.0 L344.4,87.7 L348.9,85.4 L353.3,83.1 L357.8,80.9 L362.2,78.6 L366.7,76.4 L371.1,74.3 L375.6,72.1 L380.0,70.0 L384.4,67.9 L388.9,65.9 L393.3,63.9 L397.8,61.9 L402.2,60.0 L406.7,58.2 L411.1,56.4 L415.6,54.6 L420.0,52.9 L424.4,51.3 L428.9,49.7 L433.3,48.2 L437.8,46.7 L442.2,45.3 L446.7,44.0 L451.1,42.8 L455.6,41.6 L460.0,40.5 L464.4,39.4 L468.9,38.5 L473.3,37.6 L477.8,36.7 L482.2,36.0 L486.7,35.3 L491.1,34.8 L495.6,34.2 L500.0,33.8 L504.4,33.5 L508.9,33.2 L513.3,33.0 L517.8,32.9 L522.2,32.9 L526.7,33.0 L531.1,33.1 L535.6,33.4 L540.0,33.7 L544.4,34.1 L548.9,34.5 L553.3,35.1 L557.8,35.7 L562.2,36.4 L566.7,37.2 L571.1,38.1 L575.6,39.0 L580.0,40.0\"/><text x=\"175\" y=\"118\" class=\"m\">leading pf</text><text x=\"590\" y=\"118\" text-anchor=\"end\" class=\"m\">lagging pf</text><text x=\"384\" y=\"194\" class=\"m\">unity pf</text><text x=\"384\" y=\"30\" class=\"m\">regulation</text><text x=\"20\" y=\"150\" class=\"rd\">negative</text><text x=\"20\" y=\"166\" class=\"rd\">(leading only)</text><text x=\"520\" y=\"30\" class=\"ac\">max at φ = θ_z</text><text x=\"330\" y=\"194\" text-anchor=\"end\" class=\"m\">ε_r cos φ ± ε_x sin φ</text></svg>",
     "cap": "Regulation against load power factor (2 % R, 4 % X)."
    },
    "★ **`% reg ≈ ε_r cos φ ± ε_x sin φ`** (+ lagging, − leading). 2 % R, 4 % X at 0.8 lag ⇒ **4 %**.",
    "★ **Negative regulation only at leading pf**. **Zero** at leading pf with `cos φ = X/Z`. **Maximum** when load angle = impedance angle, i.e. **pf = R/Z lagging** (value = ε_z). At unity pf ≈ **% resistance**.",
    "★ Short-circuit current with rated voltage = rated current ÷ Z(pu): **5 % impedance ⇒ 20 ×**."
   ]
  ],
  [
   "Transformers",
   "Questions likely in the exam",
   [
    "Q. OC test is done on which side? → **LV side at rated voltage**",
    "Q. SC test gives? → **full-load copper loss and equivalent impedance**",
    "Q. Why is core loss negligible in the SC test? → **applied voltage, hence flux, is very low**",
    "Q. SC test 100 V, 10 A, 600 W. R and X? → **6 Ω and 8 Ω**",
    "Q. 10 kVA, iron 100 W, Cu 200 W. Full-load η at unity pf? → **97.1 %**",
    "Q. Maximum efficiency occurs when? → **copper loss = iron loss**",
    "Q. Cu loss 1600 W, iron loss 900 W. Max η at? → **75 % load**",
    "Q. 2 % R, 4 % X, 0.8 lagging. Regulation? → **4 %**",
    "Q. Regulation can be negative at? → **leading pf**",
    "Q. Zero regulation occurs at? → **leading pf of X/Z**",
    "Q. Regulation is maximum when? → **load angle = impedance angle**",
    "Q. All-day efficiency is? → **energy out ÷ energy in over 24 h**",
    "Q. Why low iron loss in distribution transformers? → **they are energised 24 hours**",
    "Q. Sumpner's test finds? → **temperature rise (and losses)**",
    "Q. Polarity test is needed before? → **parallel operation**",
    "Q. 5 % impedance transformer, bolted fault at rated voltage. Fault current? → **20 × rated**",
    "Q. Core loss 400 W at 50 Hz, 1000 W at 100 Hz (same B). Eddy loss at 50 Hz? → **100 W**",
    "Q. Copper loss 1600 W at full load. At 75 % load? → **900 W**"
   ]
  ],
  [
   "Rajasthan GK",
   "Transport",
   [
    "★ First railway: **Agra Fort–Bandikui (Dausa), 1874**. **North Western Railway HQ: Jaipur** (2002); divisions Jaipur, Ajmer, Jodhpur, Bikaner. **Kota division** is in **West Central Railway** (HQ Jabalpur).",
    "★ **Jaipur Metro**: commercial run from **June 2015**.",
    "★ **Palace on Wheels**: **26 January 1982** (RTDC + Railways). Royal Rajasthan on Wheels: 2009.",
    "★ **NH-48** (Delhi–Mumbai) passes **Jaipur, Ajmer, Udaipur**. **Delhi–Mumbai Expressway**: first stretch **Sohna–Dausa, 12 February 2023**; Rajasthan has its longest share.",
    "Amritsar–Jamnagar Economic Corridor: Hanumangarh, Bikaner, Jodhpur, Barmer, Jalore. Ghat ki Guni tunnel: Jaipur–Agra road.",
    "RSRTC: 1 October 1964. Airports: Jaipur (international), **Udaipur — Maharana Pratap (Dabok)**, Jodhpur, Jaisalmer, Bikaner (Nal), **Kishangarh (Ajmer)**, Uttarlai (Barmer)."
   ]
  ],
  [
   "Rajasthan GK",
   "Tourism",
   [
    "★ Tourism declared an **industry in 1989**. RTDC: 1979. Tourism Policy 2020.",
    "★ **Desert Triangle: Jodhpur–Jaisalmer–Bikaner**. **Golden Triangle: Delhi–Agra–Jaipur**.",
    [
     "UNESCO World Heritage Site",
     "Year"
    ],
    [
     "Keoladeo National Park (natural)",
     "1985"
    ],
    [
     "Jantar Mantar, Jaipur",
     "2010"
    ],
    [
     "**Hill Forts**: Chittorgarh, Kumbhalgarh, Ranthambore, Gagron, Amer, Jaisalmer",
     "2013"
    ],
    [
     "Jaipur walled city",
     "2019"
    ],
    "! **Mehrangarh, Junagarh, Taragarh, Nahargarh are NOT** among the Hill Forts. Hook: **C-K-R-G-A-J** (Chittor, Kumbhalgarh, Ranthambore, Gagron, Amer, Jaisalmer).",
    "★ Festivals: **Desert Festival — Jaisalmer** (Magh Purnima); **Camel Festival — Bikaner** (January); Marwar — Jodhpur; Mewar — Udaipur (Gangaur); Summer and Winter — Mount Abu; Kite — Jaipur (Makar Sankranti); Elephant — Jaipur (Holi); Kajli Teej — Bundi; Brij — Bharatpur; Matsya — Alwar.",
    "★ **Shekhawati** = 'open-air art gallery' (painted havelis with frescoes: Mandawa, Nawalgarh, Fatehpur). Kumbhalgarh wall: second-longest wall in the world."
   ]
  ],
  [
   "Rajasthan GK",
   "Questions likely in the exam",
   [
    "Q. First railway line of Rajasthan (1874)? → **Agra Fort–Bandikui**",
    "Q. HQ of North Western Railway? → **Jaipur**",
    "Q. Jaipur Metro began in? → **2015**",
    "Q. Palace on Wheels started in? → **1982**",
    "Q. Tourism got industry status in? → **1989**",
    "Q. Desert Triangle? → **Jodhpur–Jaisalmer–Bikaner**",
    "Q. Jantar Mantar became UNESCO site in? → **2010**",
    "Q. Which is NOT a 'Hill Fort of Rajasthan' (UNESCO 2013)? → **Mehrangarh**",
    "Q. Jaipur city became UNESCO site in? → **2019**",
    "Q. Desert Festival is held at? → **Jaisalmer**",
    "Q. Camel Festival is held at? → **Bikaner**",
    "Q. Dabok airport serves? → **Udaipur**",
    "Q. First stretch of Delhi–Mumbai Expressway (2023)? → **Sohna–Dausa**",
    "Q. Kota railway division is in which zone? → **West Central Railway**"
   ]
  ]
 ]
});
