N(32, {
 "t": "Protection II: Apparatus, Surges & Earthing",
 "b": "Rajasthan: Folk Dances & Folk Theatre",
 "mock": 32,
 "asked": [
  "Protection/earthing: regular in SSC JE; safety/earthing in Rajasthan JEn papers",
  "SSC JE: protection of transformers/generators/motors, lightning arrester types (ZnO gapless), surge wave 1.2/50 μs, reflection at open end, earth wire, plate/pipe earthing sizes, earth resistance values, step and touch voltage",
  "Rajasthan GK: who performs a folk dance (2013), Ghoomar, Kalbeliya (UNESCO), Gavri, Khyal forms"
 ],
 "likely": [
  "Modern lightning arrester type; where to place it",
  "Voltage at an open end of a line for a travelling wave",
  "Methods to reduce earth resistance",
  "Dance ↔ community/region; Kuchamani Khyal; Tamasha of Jaipur; Rammat of Bikaner"
 ],
 "s": [
  [
   "Protection",
   "Protection of equipment",
   [
    [
     "Equipment",
     "Main protections"
    ],
    [
     "Generator",
     "stator differential, stator earth-fault relay (high-impedance earthing via grounding transformer + resistor limits the current), rotor earth fault (a second fault is dangerous), loss of excitation (machine then draws vars as an induction generator), negative sequence, reverse power, over-speed"
    ],
    [
     "Power transformer",
     "**differential** (CEA: ≥ 10 MVA; 2nd-harmonic restraint for inrush, 5th for over-excitation), **Buchholz** (CEA: ≥ 1000 kVA, conservator type), REF, over-fluxing (V/f), overcurrent/earth fault, OTI/WTI, pressure relief"
    ],
    [
     "**Distribution transformer**",
     "**HV drop-out fuses + lightning arresters**; LT fuses/MCCB; earthed neutral and body"
    ],
    [
     "Induction motor",
     "thermal overload, single phasing, under-voltage, short-circuit (fuse/MCCB)"
    ],
    [
     "Bus-bar",
     "high-impedance bus differential"
    ],
    [
     "Feeder / line",
     "overcurrent + earth fault (distribution); distance relays (transmission)"
    ]
   ]
  ],
  [
   "Protection",
   "Over-voltages and surges",
   [
    "Causes: **lightning** (direct and induced strokes — most severe), **switching surges** (opening/closing, current chopping, capacitor switching), arcing grounds, resonance.",
    {
     "fig": "<svg viewBox=\"0 0 820 200\" width=\"820\"><path class=\"s\" d=\"M60 170 L460 170 M60 20 L60 170\"/><path class=\"sr\" d=\"M60.0,170.0 L61.6,68.1 L63.2,39.2 L64.8,31.5 L66.4,30.0 L68.0,30.3 L69.6,31.1 L71.2,32.0 L72.8,33.0 L74.4,34.0 L76.0,34.9 L77.6,35.9 L79.2,36.9 L80.8,37.8 L82.4,38.8 L84.0,39.7 L85.6,40.7 L87.2,41.6 L88.8,42.5 L90.4,43.4 L92.0,44.3 L93.6,45.2 L95.2,46.1 L96.8,47.0 L98.4,47.9 L100.0,48.8 L101.6,49.6 L103.2,50.5 L104.8,51.4 L106.4,52.2 L108.0,53.1 L109.6,53.9 L111.2,54.7 L112.8,55.6 L114.4,56.4 L116.0,57.2 L117.6,58.0 L119.2,58.8 L120.8,59.6 L122.4,60.4 L124.0,61.2 L125.6,62.0 L127.2,62.7 L128.8,63.5 L130.4,64.3 L132.0,65.0 L133.6,65.8 L135.2,66.5 L136.8,67.3 L138.4,68.0 L140.0,68.7 L141.6,69.5 L143.2,70.2 L144.8,70.9 L146.4,71.6 L148.0,72.3 L149.6,73.0 L151.2,73.7 L152.8,74.4 L154.4,75.1 L156.0,75.8 L157.6,76.5 L159.2,77.1 L160.8,77.8 L162.4,78.5 L164.0,79.1 L165.6,79.8 L167.2,80.4 L168.8,81.1 L170.4,81.7 L172.0,82.3 L173.6,83.0 L175.2,83.6 L176.8,84.2 L178.4,84.8 L180.0,85.4 L181.6,86.0 L183.2,86.6 L184.8,87.2 L186.4,87.8 L188.0,88.4 L189.6,89.0 L191.2,89.6 L192.8,90.2 L194.4,90.7 L196.0,91.3 L197.6,91.9 L199.2,92.4 L200.8,93.0 L202.4,93.5 L204.0,94.1 L205.6,94.6 L207.2,95.2 L208.8,95.7 L210.4,96.2 L212.0,96.8 L213.6,97.3 L215.2,97.8 L216.8,98.3 L218.4,98.8 L220.0,99.4 L221.6,99.9 L223.2,100.4 L224.8,100.9 L226.4,101.4 L228.0,101.9 L229.6,102.3 L231.2,102.8 L232.8,103.3 L234.4,103.8 L236.0,104.3 L237.6,104.7 L239.2,105.2 L240.8,105.7 L242.4,106.1 L244.0,106.6 L245.6,107.0 L247.2,107.5 L248.8,107.9 L250.4,108.4 L252.0,108.8 L253.6,109.3 L255.2,109.7 L256.8,110.1 L258.4,110.6 L260.0,111.0 L261.6,111.4 L263.2,111.8 L264.8,112.3 L266.4,112.7 L268.0,113.1 L269.6,113.5 L271.2,113.9 L272.8,114.3 L274.4,114.7 L276.0,115.1 L277.6,115.5 L279.2,115.9 L280.8,116.3 L282.4,116.7 L284.0,117.0 L285.6,117.4 L287.2,117.8 L288.8,118.2 L290.4,118.5 L292.0,118.9 L293.6,119.3 L295.2,119.6 L296.8,120.0 L298.4,120.4 L300.0,120.7 L301.6,121.1 L303.2,121.4 L304.8,121.8 L306.4,122.1 L308.0,122.5 L309.6,122.8 L311.2,123.1 L312.8,123.5 L314.4,123.8 L316.0,124.1 L317.6,124.5 L319.2,124.8 L320.8,125.1 L322.4,125.4 L324.0,125.8 L325.6,126.1 L327.2,126.4 L328.8,126.7 L330.4,127.0 L332.0,127.3 L333.6,127.6 L335.2,127.9 L336.8,128.2 L338.4,128.5 L340.0,128.8 L341.6,129.1 L343.2,129.4 L344.8,129.7 L346.4,130.0 L348.0,130.3 L349.6,130.6 L351.2,130.9 L352.8,131.1 L354.4,131.4 L356.0,131.7 L357.6,132.0 L359.2,132.2 L360.8,132.5 L362.4,132.8 L364.0,133.0 L365.6,133.3 L367.2,133.6 L368.8,133.8 L370.4,134.1 L372.0,134.4 L373.6,134.6 L375.2,134.9 L376.8,135.1 L378.4,135.4 L380.0,135.6 L381.6,135.9 L383.2,136.1 L384.8,136.3 L386.4,136.6 L388.0,136.8 L389.6,137.1 L391.2,137.3 L392.8,137.5 L394.4,137.8 L396.0,138.0 L397.6,138.2 L399.2,138.5 L400.8,138.7 L402.4,138.9 L404.0,139.1 L405.6,139.4 L407.2,139.6 L408.8,139.8 L410.4,140.0 L412.0,140.2 L413.6,140.4 L415.2,140.7 L416.8,140.9 L418.4,141.1 L420.0,141.3 L421.6,141.5 L423.2,141.7 L424.8,141.9 L426.4,142.1 L428.0,142.3 L429.6,142.5 L431.2,142.7 L432.8,142.9 L434.4,143.1 L436.0,143.3 L437.6,143.5 L439.2,143.7 L440.8,143.8 L442.4,144.0\"/><path class=\"s d\" d=\"M64 30 L64 170\"/><text x=\"70\" y=\"190\" class=\"m\">1.2 μs virtual front</text><path class=\"sa d\" d=\"M60 100 L220 100\"/><text x=\"226\" y=\"104\" class=\"ac\">50 % at 50 μs</text><text x=\"490\" y=\"40\" class=\"b\">Standard lightning impulse 1.2/50 μs</text><text x=\"490\" y=\"62\" class=\"m\">switching impulse: 250/2500 μs (IEC 2025: 170/2500)</text><text x=\"490\" y=\"92\" class=\"b\">Travelling waves</text><text x=\"490\" y=\"114\" class=\"m\">reflection Γ = (Z₂ − Z₁)/(Z₂ + Z₁)</text><text x=\"490\" y=\"134\" class=\"m\">open end: voltage doubles (Γ = +1)</text><text x=\"490\" y=\"154\" class=\"m\">short end: voltage zero (Γ = −1)</text><text x=\"490\" y=\"174\" class=\"m\">line → cable: surge voltage falls</text></svg>",
     "cap": "Standard impulse wave and travelling-wave rules."
    },
    "★ Transmitted voltage factor `T = 2Z₂/(Z₁ + Z₂)`: 100 kV from a 400 Ω line into a 50 Ω cable ⇒ **22.2 kV**. Switching surges dominate at 400 kV and above. At an **open end the voltage doubles**; at a short-circuited end it becomes zero.",
    "★ Protection: **earth (shield) wire** on top of towers (shielding angle ≈ 30°), low tower-footing resistance (counterpoise), **lightning/surge arresters**.",
    "★ Arrester types: rod gap, horn gap, expulsion, valve type (SiC + series gaps), **metal-oxide (ZnO) gapless — the modern standard** (very non-linear: high R at normal voltage, low R during surges).",
    "★ Place the arrester **as close as possible to the equipment** (transformer). Typical ratings: **9 kV, 5 kA** (distribution class) arrester for 11 kV systems; station class 10 kA; ≈ 30 kV for 33 kV.",
    "★ Typical BIL: 11 kV — 75 kVp, 33 kV — 170 kVp, 132 kV — 550–650 kVp, 220 kV — 1050 kVp, 400 kV — 1425 kVp.",
    "★ **BIL** (basic insulation level) and **insulation coordination**: equipment BIL kept ≈ 20 % above the arrester protective level.",
    "Surge absorber (Ferranti): reduces the steepness of the wave front."
   ]
  ],
  [
   "Protection",
   "Earthing",
   [
    "★ Purpose: **safety** (keep body voltage low), let protection operate on earth faults, fix the system voltage to earth.",
    "System (neutral) earthing vs **equipment (body) earthing**. CEA Safety Regulations 2023: generator/transformer neutrals, and frames of apparatus above 250 V (up to 650 V), earthed by **two separate and distinct connections**. A distribution transformer's neutral, body and arrester are earthed through separate electrodes (pits).",
    {
     "fig": "<svg viewBox=\"0 0 760 220\" width=\"760\"><path class=\"s\" d=\"M20 40 L360 40\"/><text x=\"24\" y=\"32\" class=\"m\">ground level</text><path class=\"fp\" d=\"M30 40 L350 40 L350 210 L30 210 Z\"/><rect class=\"fa\" x=\"95\" y=\"150\" width=\"70\" height=\"8\"/><text x=\"130\" y=\"176\" text-anchor=\"middle\" class=\"m\">plate (Cu/GI)</text><path class=\"s\" d=\"M130 150 L130 60 L230 60\"/><text x=\"160\" y=\"56\" class=\"m\">earth lead</text><path class=\"sa d\" d=\"M80 120 L180 120 M80 135 L180 135\"/><text x=\"186\" y=\"130\" class=\"ac\">charcoal + salt</text><rect class=\"fs\" x=\"320\" y=\"40\" width=\"14\" height=\"160\"/><text x=\"327\" y=\"214\" text-anchor=\"middle\" class=\"m\">pipe earth</text><text x=\"400\" y=\"50\" class=\"b\">Earthing</text><text x=\"400\" y=\"74\" class=\"m\">plate: Cu 60×60×0.315 cm or GI 60×60×0.63 cm,</text><text x=\"400\" y=\"90\" class=\"m\">top ≥ 1.5 m deep</text><text x=\"400\" y=\"112\" class=\"m\">pipe: GI ≈ 40 mm dia, 2.5 m long</text><text x=\"400\" y=\"138\" class=\"ac\">lower resistance: water, salt + charcoal,</text><text x=\"400\" y=\"154\" class=\"ac\">electrodes in parallel, go deeper</text><text x=\"400\" y=\"180\" class=\"m\">substations: earth mat (step and touch voltage)</text></svg>",
     "cap": "Plate and pipe earth electrodes."
    },
    "★ Typical maximum earth resistance: large power station **0.5 Ω**, major substation **1 Ω**, small substation **2 Ω**, others up to ≈ 5–8 Ω (values differ by source; aim as low as possible).",
    "Pipe electrode resistance `R = (ρ/2πl) ln(4l/d)`. Wenner: `ρ = 2πaR` (a = 2 m, R = 5 Ω ⇒ **62.8 Ω·m**).",
    "★ **Step voltage**: between two feet 1 m apart; **touch voltage**: between hand and feet. **Earth mats** control step/touch voltages; a **gravel layer** raises foot-contact resistance and so reduces the shock current.",
    "★ Code of practice for earthing: **IS 3043**. Safety rules: **CEA (Measures relating to Safety and Electric Supply) Regulations, 2023** (Day 44).",
    "★ **RCCB (RCD)** of **30 mA** gives additional shock protection (100/300 mA for fire); old voltage-operated ELCBs sensed earth voltage. Surge arresters are connected in **shunt** (line to earth).",
    [
     "Neutral earthing",
     "Feature"
    ],
    [
     "Ungrounded (isolated)",
     "during an earth fault, healthy phase-to-earth voltages rise to √3 × normal; **arcing grounds** (repeated restriking) ⇒ over-voltages"
    ],
    [
     "**Solid**",
     "lowest over-voltage, highest fault current; used ≤ 33 kV distribution and EHV"
    ],
    [
     "Resistance / reactance",
     "limits earth-fault current; **large generators: high-impedance earthing** (distribution transformer + resistor)"
    ],
    [
     "**Petersen coil** (arc-suppression)",
     "tuned so `L = 1/(3ω²C)` (C = capacitance to earth per phase); fault current ≈ 0, arc self-extinguishes"
    ],
    "★ **Horn gap** arrester: the arc rises up the diverging horns, lengthens and breaks; used on small lines. The **rod gap** is the simplest arrester."
   ]
  ],
  [
   "Protection",
   "Questions likely in the exam",
   [
    "Q. Most severe cause of over-voltage? → **direct lightning stroke**",
    "Q. Standard lightning impulse wave? → **1.2/50 μs**",
    "Q. Voltage wave reaching an open end becomes? → **double**",
    "Q. Surge entering a cable from an overhead line: voltage? → **reduced**",
    "Q. Modern lightning arrester? → **metal-oxide (ZnO) gapless**",
    "Q. Where should a lightning arrester be placed? → **as close as possible to the transformer**",
    "Q. Arrester rating for an 11 kV system? → **≈ 9 kV**",
    "Q. Earth wire on towers protects against? → **direct lightning strokes**",
    "Q. Protection of a distribution transformer on the HV side? → **DO fuses and lightning arresters**",
    "Q. Typical earth resistance limit for large power stations? → **0.5 Ω**",
    "Q. Earth resistance is lowered by? → **water, salt and charcoal, parallel electrodes**",
    "Q. Indian code of practice for earthing? → **IS 3043**",
    "Q. Voltage between hand and feet when touching a faulty structure? → **touch voltage**",
    "Q. Generator protection against loss of field? → **field failure relay**",
    "Q. 100 kV surge from a 400 Ω line into a 50 Ω cable. Transmitted voltage? → **≈ 22.2 kV**",
    "Q. Wenner test a = 2 m, R = 5 Ω. Soil resistivity? → **62.8 Ω·m**",
    "Q. Insulation coordination means? → **matching equipment BIL with arrester protection level**",
    "Q. Arcing grounds occur in? → **ungrounded (isolated-neutral) systems**",
    "Q. Petersen coil inductance? → **L = 1/(3ω²C)**"
   ]
  ],
  [
   "Rajasthan GK",
   "Folk dances",
   [
    [
     "Dance",
     "Community / region",
     "Fact"
    ],
    [
     "**Ghoomar**",
     "women, Marwar and Jaipur",
     "**state dance**, 'queen of Rajasthani dances'"
    ],
    [
     "**Kalbeliya**",
     "Kalbeliya (snake charmers)",
     "**UNESCO list (2010)**; Gulabo Sapera"
    ],
    [
     "**Chari**",
     "Gujar women, **Kishangarh**",
     "brass pot with burning cotton seeds on the head"
    ],
    [
     "**Bhawai**",
     "Bhawai community, Udaipur region",
     "balancing many pots on the head; dancing on glass/sword edge"
    ],
    [
     "**Terah Tali**",
     "**Kamad** community (Ramdevji)",
     "13 manjiras tied to the body"
    ],
    [
     "**Gair**",
     "**Bhils**, Mewar; Kanana (Balotra) famous",
     "men with sticks, at Holi"
    ],
    [
     "**Geendad (Gindad)**",
     "**Shekhawati**",
     "men with sticks at Holi"
    ],
    [
     "**Dandiya Gair**",
     "**Marwar (Jodhpur)**",
     "men with sticks"
    ],
    [
     "Shankariya, Panihari, Indoni",
     "**Kalbeliya**",
     "Kalbeliya dances (women)"
    ],
    [
     "**Ghudla**",
     "**Marwar**",
     "girls carry a perforated pot with a lamp"
    ],
    [
     "**Kachchhi Ghodi**",
     "Shekhawati",
     "dummy-horse dance"
    ],
    [
     "**Agni (fire) dance**",
     "**Jasnathi** sect, Katariyasar (Bikaner)",
     "dancing on burning coal"
    ],
    [
     "Chakri",
     "Kanjar women, Hadoti",
     "fast spinning"
    ],
    [
     "Walar",
     "Garasia",
     "—"
    ],
    [
     "Bam",
     "Alwar–Bharatpur",
     "Holi, big drum (bam)"
    ],
    [
     "Dhol",
     "Jalore",
     "Sargada community"
    ],
    [
     "Chang",
     "Shekhawati",
     "Holi with the chang (daf)"
    ]
   ]
  ],
  [
   "Rajasthan GK",
   "Folk theatre",
   [
    [
     "Form",
     "Region / fact"
    ],
    [
     "**Gavri**",
     "**Bhil** dance-drama, ≈ 40–45 days from Bhadrapad Krishna 1 (after Raksha Bandhan); only male performers; Shiva–Bhasmasur story"
    ],
    [
     "**Khyal**",
     "Kuchamani (**Lachhiram**), Shekhawati (Nanuram), Turra-Kalangi (Chittorgarh), Jaipuri, Ali Bux (Alwar)"
    ],
    [
     "**Tamasha**",
     "**Jaipur**, Bhatt family (Bansidhar Bhatt); came from Maharashtra under Sawai Pratap Singh"
    ],
    [
     "**Rammat**",
     "**Bikaner and Jaisalmer**, at Holi"
    ],
    [
     "Nautanki",
     "Bharatpur–Dholpur"
    ],
    [
     "Swang / Bahrupiya",
     "impersonation; Janaki Lal Bhand"
    ],
    [
     "**Phad**",
     "scroll painting read by Bhopas (Pabuji, Devnarayanji)"
    ],
    [
     "**Kathputli**",
     "puppetry by the Bhat community"
    ],
    [
     "Ramleela",
     "Bisau (silent/mook Ramleela), Patunda (Baran)"
    ],
    "Bharatiya Lok Kala Mandal, Udaipur (1952, founded by **Devilal Samar**) preserves folk arts and puppetry."
   ]
  ],
  [
   "Rajasthan GK",
   "Questions likely in the exam",
   [
    "Q. State dance of Rajasthan? → **Ghoomar**",
    "Q. Rajasthani dance on the UNESCO list (2010)? → **Kalbeliya**",
    "Q. Chari dance belongs to? → **Gujar women of Kishangarh**",
    "Q. Terah Tali is performed by? → **Kamad community**",
    "Q. Gair is danced by? → **Bhils (at Holi)**",
    "Q. Fire dance belongs to? → **Jasnathi sect**",
    "Q. Gavri is the dance-drama of? → **Bhils**",
    "Q. Kuchamani Khyal was started by? → **Lachhiram**",
    "Q. Tamasha theatre is associated with? → **Jaipur (Bhatt family)**",
    "Q. Rammat is staged in? → **Bikaner and Jaisalmer**",
    "Q. Kachchhi Ghodi dance is from? → **Shekhawati**"
   ]
  ]
 ]
});
