N(35, {
 "t": "Analog Electronics I: Diodes, Rectifiers, BJT & FET",
 "b": "Rajasthan: Handicrafts, Costumes & Ornaments",
 "mock": 35,
 "asked": [
  "Analog electronics: several questions in Rajasthan JEn 2011 and 2013; PN junction in 2018 recalls",
  "SSC JE: barrier potential, Zener vs avalanche, rectifier efficiency and ripple factor, PIV, Zener regulator, BJT regions and configurations, α–β relation, biasing stability, FET/MOSFET basics",
  "Rajasthan GK: blue pottery, Thewa, Kota Doria, bandhej; costumes and ornaments"
 ],
 "likely": [
  "Rectifier ripple factor / efficiency / PIV",
  "Zener regulator current",
  "β from α (or reverse); I_C from I_B",
  "Craft ↔ place: Thewa – Pratapgarh; blue pottery – Jaipur; Molela – Rajsamand; Sanganer printing"
 ],
 "s": [
  [
   "Analog Electronics",
   "Semiconductors and the PN junction",
   [
    "Band gap: Si 1.1 eV, Ge 0.67–0.72 eV, GaAs 1.43 eV. Conductivity `σ = q(nμₙ + pμₚ)`; electron mobility > hole mobility. Hall effect gives carrier type and density (`R_H = −1/nq` for electrons, `+1/pq` for holes).",
    "★ Intrinsic: n = p. n-type (donor, pentavalent) — electrons majority; p-type (acceptor, trivalent) — holes majority. Mass-action law `np = nᵢ²`.",
    "★ **Barrier potential**: Si ≈ **0.7 V**, Ge ≈ 0.3 V; it falls ≈ 2–2.5 mV/°C. Dynamic resistance `r_d = ηV_T/I` (2 mA ⇒ ≈ 13 Ω for η = 1, 26 Ω for η = 2). Depletion layer widens under reverse bias.",
    {
     "fig": "<svg viewBox=\"0 0 760 200\" width=\"760\"><path class=\"s\" d=\"M40 110 L380 110 M220 20 L220 190\"/><path class=\"sa\" d=\"M220 110 L290 108 Q304 100 312 28\"/><path class=\"sa\" d=\"M220 110 L80 114 L72 190\"/><text x=\"384\" y=\"114\" class=\"m\">V</text><text x=\"226\" y=\"28\" class=\"m\">I</text><path class=\"s d\" d=\"M300 110 L300 40\"/><text x=\"300\" y=\"128\" text-anchor=\"middle\" class=\"m\">0.7 V Si (0.3 V Ge)</text><text x=\"64\" y=\"130\" class=\"rd\">breakdown</text><text x=\"110\" y=\"100\" class=\"m\">tiny reverse current</text><text x=\"420\" y=\"40\" class=\"b\">PN junction diode</text><text x=\"420\" y=\"62\" class=\"m\">forward: conducts after cut-in voltage</text><text x=\"420\" y=\"82\" class=\"m\">reverse: small saturation current I₀</text><text x=\"420\" y=\"102\" class=\"m\">I₀ doubles every 10 °C rise</text><text x=\"420\" y=\"122\" class=\"m\">I = I₀(e^(V/ηV_T) − 1), V_T ≈ 26 mV</text><text x=\"420\" y=\"146\" class=\"ac\">Zener: designed to work in breakdown</text><text x=\"420\" y=\"166\" class=\"m\">below ≈ 5 V Zener effect, above ≈ 6 V avalanche</text></svg>",
     "cap": "Diode V–I characteristic."
    },
    "★ **Zener breakdown**: heavy doping, thin junction, **< 5 V**, negative temperature coefficient. **Avalanche**: lightly doped, **> 6 V**, positive temperature coefficient.",
    "Diode capacitances: transition (depletion, reverse bias — used in **varactor**) and diffusion (forward bias).",
    "Special diodes: **LED** (forward biased; GaAs, GaP), **photodiode** (reverse biased), **varactor** (voltage-variable C, tuning), **tunnel diode** (negative resistance, very heavy doping), **Schottky** (metal–semiconductor, fast, ≈ 0.3 V drop), solar cell."
   ]
  ],
  [
   "Analog Electronics",
   "Rectifiers and filters",
   [
    {
     "fig": "<svg viewBox=\"0 0 760 170\" width=\"760\"><path class=\"s\" d=\"M40 120 L360 120\"/><path class=\"sa\" d=\"M40 120 Q80 30 120 120 L200 120 Q240 30 280 120 L360 120\"/><text x=\"200\" y=\"150\" text-anchor=\"middle\" class=\"b\">Half-wave</text><path class=\"s\" d=\"M400 120 L720 120\"/><path class=\"sr\" d=\"M400 120 Q440 30 480 120 Q520 30 560 120 Q600 30 640 120 Q680 30 720 120\"/><text x=\"560\" y=\"150\" text-anchor=\"middle\" class=\"b\">Full-wave</text><text x=\"70\" y=\"24\" class=\"m\">V_dc = V_m/π, ripple 1.21, η 40.6 %</text><text x=\"430\" y=\"24\" class=\"m\">V_dc = 2V_m/π, ripple 0.482, η 81.2 %</text></svg>",
     "cap": "Rectifier outputs."
    },
    [
     "Rectifier",
     "V_dc",
     "Ripple factor",
     "Efficiency",
     "PIV",
     "Ripple frequency"
    ],
    [
     "Half-wave",
     "V_m/π",
     "**1.21**",
     "**40.6 %**",
     "V_m",
     "f"
    ],
    [
     "Full-wave centre-tap",
     "2V_m/π",
     "**0.482**",
     "**81.2 %**",
     "**2V_m**",
     "2f"
    ],
    [
     "Bridge",
     "2V_m/π",
     "0.482",
     "81.2 %",
     "**V_m**",
     "2f"
    ],
    "★ Transformer utilisation factor: half-wave 0.287, centre-tap 0.693, bridge 0.812 (best).",
    "★ Capacitor filter: ripple `r = 1/(2√3 f R C)` (half-wave), `1/(4√3 f R C)` (full-wave). Inductor filter suits heavy loads. Ripple **falls as C or R_L rises** (and as f rises).",
    "Clippers cut off part of a wave; clampers shift its DC level; voltage doubler gives ≈ 2V_m."
   ]
  ],
  [
   "Analog Electronics",
   "Zener regulator",
   [
    "★ Zener in **reverse bias** across the load, with a series resistor R_s: `I_s = (V_in − V_Z)/R_s`, `I_Z = I_s − I_L`.",
    "Example: V_in 20 V, V_Z 10 V, R_s 100 Ω, R_L 1 kΩ ⇒ I_s = 100 mA, I_L = 10 mA, **I_Z = 90 mA**. (15 V, 100 Ω, 10 V, 500 Ω ⇒ I_Z = 30 mA.)",
    "Zener power `P_Z = V_Z I_Z`; must stay below the rating at no load (I_L = 0) and maximum input."
   ]
  ],
  [
   "Analog Electronics",
   "BJT",
   [
    "★ `I_E = I_B + I_C`; `α = I_C/I_E` (< 1, ≈ 0.98–0.99); `β = I_C/I_B`; **`β = α/(1 − α)`**, `α = β/(1 + β)`. α = 0.98 ⇒ **β = 49**.",
    [
     "Region",
     "B–E junction",
     "B–C junction",
     "Use"
    ],
    [
     "Active",
     "forward",
     "reverse",
     "amplifier"
    ],
    [
     "Saturation",
     "forward",
     "forward",
     "switch ON"
    ],
    [
     "Cut-off",
     "reverse",
     "reverse",
     "switch OFF"
    ],
    "★ The three configurations compared:",
    [
     "Configuration",
     "Input R",
     "Output R",
     "Current gain",
     "Voltage gain",
     "Use"
    ],
    [
     "**Common emitter**",
     "medium",
     "medium",
     "high (β)",
     "high",
     "most used amplifier; **180° phase shift**"
    ],
    [
     "Common base",
     "**lowest**",
     "**highest**",
     "< 1 (α)",
     "high",
     "high-frequency"
    ],
    [
     "**Common collector** (emitter follower)",
     "**highest**",
     "**lowest**",
     "high (1 + β)",
     "**≈ 1**",
     "**buffer / impedance matching**"
    ],
    "★ Biasing stability: **voltage-divider bias is the most stable** (least dependent on β); fixed bias is the least stable. Stability factor `S = ∂I_C/∂I_CO` (ideal 1). Thermal runaway is a BJT risk.",
    "★ `I_CEO = (1 + β) I_CBO`. Early effect: base-width modulation. β = 50, I_B = 40 μA ⇒ I_C = 2 mA, I_E = 2.04 mA. β = 100, I_B = 20 μA ⇒ I_C = 2 mA, **I_E = 2.02 mA**. Load line: I_C(sat) = V_CC/R_C. Fixed-bias stability factor S = 1 + β."
   ]
  ],
  [
   "Analog Electronics",
   "FET and MOSFET",
   [
    "★ FET is **voltage-controlled** (BJT is current-controlled), **unipolar**, very **high input impedance**, less noise, good thermal stability (no BJT-type thermal runaway in normal switching).",
    "★ JFET drain current (Shockley): `I_D = I_DSS(1 − V_GS/V_P)²`; at V_GS = V_P (= V_GS(off)) the JFET is **cut off** (I_D ≈ 0); drain-end pinch-off gives current saturation. I_DSS 12 mA, V_P −6 V, V_GS −3 V ⇒ **I_D = 3 mA**. Transconductance `g_m = g_m0(1 − V_GS/V_P)`, `g_m0 = 2I_DSS/|V_P|`.",
    "★ **Depletion MOSFET** works with V_GS positive or negative; **enhancement MOSFET** conducts only beyond threshold V_T (no channel at V_GS = 0). CMOS: complementary MOSFETs — very low static power.",
    "MOSFET gate is insulated by SiO₂ ⇒ input resistance ≈ 10¹⁰–10¹⁵ Ω; static charges can damage it."
   ]
  ],
  [
   "Analog Electronics",
   "Questions likely in the exam",
   [
    "Q. Barrier potential of a silicon diode? → **≈ 0.7 V**",
    "Q. Breakdown in heavily doped diodes below 5 V? → **Zener**",
    "Q. Reverse saturation current doubles for every? → **10 °C rise**",
    "Q. Diode used as a voltage-variable capacitor? → **varactor**",
    "Q. Diode with negative resistance region? → **tunnel diode**",
    "Q. Ripple factor of a half-wave rectifier? → **1.21**",
    "Q. Efficiency of a full-wave rectifier? → **81.2 %**",
    "Q. PIV of each diode in a centre-tap rectifier? → **2V_m**",
    "Q. Ripple frequency of a full-wave rectifier on 50 Hz? → **100 Hz**",
    "Q. V_in 20 V, V_Z 10 V, R_s 100 Ω, R_L 1 kΩ. Zener current? → **90 mA**",
    "Q. α = 0.98. β? → **49**",
    "Q. BJT as a closed switch works in? → **saturation**",
    "Q. Configuration with 180° phase shift? → **common emitter**",
    "Q. Emitter follower voltage gain? → **≈ 1**",
    "Q. Most stable BJT biasing? → **voltage-divider bias**",
    "Q. FET is a? → **voltage-controlled, unipolar device**",
    "Q. MOSFET with no channel at V_GS = 0? → **enhancement type**",
    "Q. Schottky diode forward drop? → **≈ 0.3 V (fast switching)**",
    "Q. β = 100, I_B = 20 μA. I_E? → **2.02 mA**"
   ]
  ],
  [
   "Rajasthan GK",
   "Handicrafts",
   [
    [
     "Craft",
     "Place",
     "Fact"
    ],
    [
     "**Blue pottery**",
     "**Jaipur**",
     "quartz paste, Persian origin; blue from **cobalt oxide**; revived by **Kripal Singh Shekhawat**"
    ],
    [
     "Namda (felt rugs)",
     "Tonk",
     "—"
    ],
    [
     "Kagzi (paper-thin) pottery",
     "Alwar",
     "—"
    ],
    [
     "**Thewa** (gold on glass)",
     "**Pratapgarh**",
     "Raj Soni family; GI tag"
    ],
    [
     "**Molela** (terracotta plaques)",
     "Molela (Rajsamand)",
     "deity plaques; GI tag"
    ],
    [
     "Black pottery",
     "Kotputli, Sawai Madhopur",
     "—"
    ],
    [
     "**Bandhej / Leheriya**",
     "Jaipur, Jodhpur",
     "tie-and-dye; leheriya = wavy lines (Teej)"
    ],
    [
     "**Sanganeri, Bagru** prints",
     "Jaipur",
     "hand-block printing; Sanganeri GI"
    ],
    [
     "**Ajrakh**",
     "Barmer, Balotra",
     "dark blue/red resist print"
    ],
    [
     "Dabu",
     "Akola (Chittorgarh), **Bagru**, Sanganer",
     "mud-resist printing"
    ],
    [
     "Lac bangles (lakh ki chudi)",
     "Jaipur",
     "—"
    ],
    [
     "**Kota Doria**",
     "Kaithoon (Kota)",
     "square-check sari; GI"
    ],
    [
     "Meenakari",
     "Jaipur, Nathdwara",
     "enamel on metal; brought from Lahore under Man Singh I"
    ],
    [
     "Koftgari (gold on steel)",
     "Jaipur, Alwar",
     "weapons"
    ],
    [
     "Pichhwai, Phad",
     "Nathdwara; Shahpura",
     "painted cloths"
    ],
    [
     "Usta art (gold on camel hide)",
     "Bikaner",
     "—"
    ],
    [
     "Mojari (jootis)",
     "Jodhpur, Jaipur",
     "embroidered leather shoes"
    ],
    [
     "Pokaran pottery",
     "Jaisalmer",
     "GI"
    ],
    [
     "Kavad",
     "Bassi (Chittorgarh)",
     "portable wooden shrine (storytelling)"
    ]
   ]
  ],
  [
   "Rajasthan GK",
   "Costumes and ornaments",
   [
    "Men: **pagdi/safa** (turban: **pagdi — Mewar, safa — Marwar**; leheriya in Shravan), angarkha, dhoti, achkan. Women: **ghaghra**, **odhni** (poomcha, leheriya, chunari), kanchli/kurti; **Pomcha** odhni — **yellow** for the mother of a newborn son, **pink** for a daughter (from her parents' family).",
    [
     "Ornament",
     "Worn on"
    ],
    [
     "Borla / rakhdi, shishphool, mathapatti",
     "forehead/head"
    ],
    [
     "Nath, bulaq, laung",
     "nose"
    ],
    [
     "Hansli, timaniya, aad, thussi",
     "neck"
    ],
    [
     "Bajuband, tadda",
     "upper arm"
    ],
    [
     "Chooda, kangan, gajra",
     "wrist"
    ],
    [
     "Payal, kadi, nevari, bichhiya (toe)",
     "feet"
    ],
    "Bhil women wear heavy silver; ivory/lac bangles (chooda) are a married woman's sign; lac work (lakh) of Jaipur."
   ]
  ],
  [
   "Rajasthan GK",
   "Questions likely in the exam",
   [
    "Q. Blue pottery is famous at? → **Jaipur**",
    "Q. Thewa art belongs to? → **Pratapgarh**",
    "Q. Molela terracotta is in? → **Rajsamand**",
    "Q. Dabu (mud-resist) printing centre? → **Akola (Chittorgarh) / Bagru**",
    "Q. Blue pottery gets its colour from? → **cobalt oxide**",
    "Q. Ajrakh print is from? → **Barmer / Balotra** (Balotra a separate district since 2023)",
    "Q. Kavad (portable shrine) is made at? → **Bassi**",
    "Q. Usta art is from? → **Bikaner**",
    "Q. Borla is worn on the? → **forehead**",
    "Q. Leheriya is a type of? → **tie-and-dye (wavy pattern)**"
   ]
  ]
 ]
});
