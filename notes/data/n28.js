N(28, {
 "t": "Stability, Load Flow, HVDC & FACTS",
 "b": "Rajasthan: Folk Deities (Lok Devta and Lok Devi)",
 "mock": 28,
 "asked": [
  "Stability: steady-state stability asked in Rajasthan JEn 2013",
  "SSC JE: steady-state vs transient stability, swing equation, equal-area criterion, inertia constant H, bus types in load flow, Newton–Raphson vs Gauss–Seidel, HVDC advantages and types, SVC/STATCOM/TCSC/UPFC",
  "Rajasthan GK: five Pirs, Tejaji, Gogaji, Devnarayan phad, Karni Mata"
 ],
 "likely": [
  "Methods to improve transient stability",
  "Which bus has V and δ specified (slack)",
  "Why HVDC for long distances / asynchronous links",
  "Five Pirs list; Ramdevra fair; Gogamedi; Kaila Devi; Tanot Mata"
 ],
 "s": [
  [
   "Stability & HVDC",
   "Power system stability",
   [
    "★ **Steady-state stability**: small, slow changes; limit `P_max = EV/X` at δ = 90°. **Transient stability**: large sudden disturbances (faults, switching, loss of a line).",
    "★ **Swing equation**: `M d²δ/dt² = P_m − P_e`, `M = GH/(πf)` (δ in electrical radians; per unit on the machine rating ⇒ M = H/(πf)). A **power system stabiliser (PSS)** adds damping through excitation. **Inertia constant H** = stored kinetic energy (MJ) ÷ rating (MVA); typical 2–9 MJ/MVA (500 MJ on 100 MVA ⇒ **H = 5 s**).",
    "`P_e = (EV/X) sin δ`; synchronising power coefficient `(EV/X) cos δ`. E 1.2, V 1, X 0.6 ⇒ P_max **2 pu**; carrying 1 pu ⇒ δ = **30°**.",
    {
     "fig": "<svg viewBox=\"0 0 760 210\" width=\"760\"><path class=\"s\" d=\"M60 170 L430 170 M60 30 L60 170\"/><path class=\"fs\" d=\"M133.7,98.0 L132.0,138.3 L134.0,137.5 L136.0,136.8 L138.0,136.0 L140.0,135.3 L142.0,134.6 L144.0,133.9 L146.0,133.2 L148.0,132.5 L150.0,131.8 L152.0,131.2 L154.0,130.5 L156.0,129.9 L158.0,129.2 L160.0,128.6 L162.0,128.0 L164.0,127.4 L166.0,126.9 L168.0,126.3 L170.0,125.8 L172.0,125.2 L174.0,124.7 L176.0,124.2 L178.0,123.7 L180.0,123.2 L182.0,122.8 L184.0,122.3 L186.0,121.9 L188.0,121.5 L190.0,121.1 L192.0,120.7 L194.0,120.3 L196.0,119.9 L198.0,119.6 L200.0,119.3 L202.0,118.9 L204.0,118.6 L206.0,118.4 L208.0,118.1 L210.0,117.8 L212.0,117.6 L214.0,117.4 L216.0,117.2 L218.0,117.0 L220.0,116.8 L222.0,116.7 L224.0,116.5 L226.0,116.4 L228.0,116.3 L230.0,116.2 L232.0,116.1 L234.0,116.1 L236.0,116.0 L238.0,116.0 L240.0,116.0 L242.0,116.0 L244.0,116.0 L246.0,116.1 L248.0,116.1 L250.0,116.2 L250.0,98.0 Z\"/><path class=\"fs\" d=\"M250.0,98.0 L250.0,50.5 L252.0,50.7 L254.0,50.9 L256.0,51.2 L258.0,51.5 L260.0,51.8 L262.0,52.2 L264.0,52.6 L266.0,53.1 L268.0,53.6 L270.0,54.1 L272.0,54.6 L274.0,55.2 L276.0,55.9 L278.0,56.5 L280.0,57.2 L282.0,58.0 L284.0,58.7 L286.0,59.5 L288.0,60.4 L290.0,61.2 L292.0,62.1 L294.0,63.1 L296.0,64.0 L298.0,65.0 L300.0,66.1 L302.0,67.1 L304.0,68.2 L306.0,69.4 L308.0,70.5 L310.0,71.7 L312.0,72.9 L314.0,74.2 L316.0,75.4 L318.0,76.7 L320.0,78.1 L322.0,79.4 L324.0,80.8 L326.0,82.2 L328.0,83.7 L330.0,85.1 L332.0,86.6 L334.0,88.2 L336.0,89.7 L338.0,91.3 L340.0,92.9 L342.0,94.5 L344.0,96.1 L346.0,97.8 Z\"/><path class=\"sa\" d=\"M60.0,170.0 L62.0,167.9 L64.0,165.8 L66.0,163.7 L68.0,161.6 L70.0,159.5 L72.0,157.5 L74.0,155.4 L76.0,153.3 L78.0,151.2 L80.0,149.2 L82.0,147.1 L84.0,145.1 L86.0,143.0 L88.0,141.0 L90.0,138.9 L92.0,136.9 L94.0,134.9 L96.0,132.9 L98.0,130.9 L100.0,129.0 L102.0,127.0 L104.0,125.0 L106.0,123.1 L108.0,121.2 L110.0,119.3 L112.0,117.4 L114.0,115.5 L116.0,113.7 L118.0,111.8 L120.0,110.0 L122.0,108.2 L124.0,106.4 L126.0,104.6 L128.0,102.9 L130.0,101.2 L132.0,99.5 L134.0,97.8 L136.0,96.1 L138.0,94.5 L140.0,92.9 L142.0,91.3 L144.0,89.7 L146.0,88.2 L148.0,86.6 L150.0,85.1 L152.0,83.7 L154.0,82.2 L156.0,80.8 L158.0,79.4 L160.0,78.1 L162.0,76.7 L164.0,75.4 L166.0,74.2 L168.0,72.9 L170.0,71.7 L172.0,70.5 L174.0,69.4 L176.0,68.2 L178.0,67.1 L180.0,66.1 L182.0,65.0 L184.0,64.0 L186.0,63.1 L188.0,62.1 L190.0,61.2 L192.0,60.4 L194.0,59.5 L196.0,58.7 L198.0,58.0 L200.0,57.2 L202.0,56.5 L204.0,55.9 L206.0,55.2 L208.0,54.6 L210.0,54.1 L212.0,53.6 L214.0,53.1 L216.0,52.6 L218.0,52.2 L220.0,51.8 L222.0,51.5 L224.0,51.2 L226.0,50.9 L228.0,50.7 L230.0,50.5 L232.0,50.3 L234.0,50.2 L236.0,50.1 L238.0,50.0 L240.0,50.0 L242.0,50.0 L244.0,50.1 L246.0,50.2 L248.0,50.3 L250.0,50.5 L252.0,50.7 L254.0,50.9 L256.0,51.2 L258.0,51.5 L260.0,51.8 L262.0,52.2 L264.0,52.6 L266.0,53.1 L268.0,53.6 L270.0,54.1 L272.0,54.6 L274.0,55.2 L276.0,55.9 L278.0,56.5 L280.0,57.2 L282.0,58.0 L284.0,58.7 L286.0,59.5 L288.0,60.4 L290.0,61.2 L292.0,62.1 L294.0,63.1 L296.0,64.0 L298.0,65.0 L300.0,66.1 L302.0,67.1 L304.0,68.2 L306.0,69.4 L308.0,70.5 L310.0,71.7 L312.0,72.9 L314.0,74.2 L316.0,75.4 L318.0,76.7 L320.0,78.1 L322.0,79.4 L324.0,80.8 L326.0,82.2 L328.0,83.7 L330.0,85.1 L332.0,86.6 L334.0,88.2 L336.0,89.7 L338.0,91.3 L340.0,92.9 L342.0,94.5 L344.0,96.1 L346.0,97.8 L348.0,99.5 L350.0,101.2 L352.0,102.9 L354.0,104.6 L356.0,106.4 L358.0,108.2 L360.0,110.0 L362.0,111.8 L364.0,113.7 L366.0,115.5 L368.0,117.4 L370.0,119.3 L372.0,121.2 L374.0,123.1 L376.0,125.0 L378.0,127.0 L380.0,129.0 L382.0,130.9 L384.0,132.9 L386.0,134.9 L388.0,136.9 L390.0,138.9 L392.0,141.0 L394.0,143.0 L396.0,145.1 L398.0,147.1 L400.0,149.2 L402.0,151.2 L404.0,153.3 L406.0,155.4 L408.0,157.5 L410.0,159.5 L412.0,161.6 L414.0,163.7 L416.0,165.8 L418.0,167.9 L420.0,170.0\"/><path class=\"sr d\" d=\"M60.0,170.0 L62.0,169.1 L64.0,168.1 L66.0,167.2 L68.0,166.2 L70.0,165.3 L72.0,164.4 L74.0,163.4 L76.0,162.5 L78.0,161.6 L80.0,160.6 L82.0,159.7 L84.0,158.8 L86.0,157.9 L88.0,156.9 L90.0,156.0 L92.0,155.1 L94.0,154.2 L96.0,153.3 L98.0,152.4 L100.0,151.5 L102.0,150.6 L104.0,149.8 L106.0,148.9 L108.0,148.0 L110.0,147.2 L112.0,146.3 L114.0,145.5 L116.0,144.6 L118.0,143.8 L120.0,143.0 L122.0,142.2 L124.0,141.4 L126.0,140.6 L128.0,139.8 L130.0,139.0 L132.0,138.3 L134.0,137.5 L136.0,136.8 L138.0,136.0 L140.0,135.3 L142.0,134.6 L144.0,133.9 L146.0,133.2 L148.0,132.5 L150.0,131.8 L152.0,131.2 L154.0,130.5 L156.0,129.9 L158.0,129.2 L160.0,128.6 L162.0,128.0 L164.0,127.4 L166.0,126.9 L168.0,126.3 L170.0,125.8 L172.0,125.2 L174.0,124.7 L176.0,124.2 L178.0,123.7 L180.0,123.2 L182.0,122.8 L184.0,122.3 L186.0,121.9 L188.0,121.5 L190.0,121.1 L192.0,120.7 L194.0,120.3 L196.0,119.9 L198.0,119.6 L200.0,119.3 L202.0,118.9 L204.0,118.6 L206.0,118.4 L208.0,118.1 L210.0,117.8 L212.0,117.6 L214.0,117.4 L216.0,117.2 L218.0,117.0 L220.0,116.8 L222.0,116.7 L224.0,116.5 L226.0,116.4 L228.0,116.3 L230.0,116.2 L232.0,116.1 L234.0,116.1 L236.0,116.0 L238.0,116.0 L240.0,116.0 L242.0,116.0 L244.0,116.0 L246.0,116.1 L248.0,116.1 L250.0,116.2 L252.0,116.3 L254.0,116.4 L256.0,116.5 L258.0,116.7 L260.0,116.8 L262.0,117.0 L264.0,117.2 L266.0,117.4 L268.0,117.6 L270.0,117.8 L272.0,118.1 L274.0,118.4 L276.0,118.6 L278.0,118.9 L280.0,119.3 L282.0,119.6 L284.0,119.9 L286.0,120.3 L288.0,120.7 L290.0,121.1 L292.0,121.5 L294.0,121.9 L296.0,122.3 L298.0,122.8 L300.0,123.2 L302.0,123.7 L304.0,124.2 L306.0,124.7 L308.0,125.2 L310.0,125.8 L312.0,126.3 L314.0,126.9 L316.0,127.4 L318.0,128.0 L320.0,128.6 L322.0,129.2 L324.0,129.9 L326.0,130.5 L328.0,131.2 L330.0,131.8 L332.0,132.5 L334.0,133.2 L336.0,133.9 L338.0,134.6 L340.0,135.3 L342.0,136.0 L344.0,136.8 L346.0,137.5 L348.0,138.3 L350.0,139.0 L352.0,139.8 L354.0,140.6 L356.0,141.4 L358.0,142.2 L360.0,143.0 L362.0,143.8 L364.0,144.6 L366.0,145.5 L368.0,146.3 L370.0,147.2 L372.0,148.0 L374.0,148.9 L376.0,149.8 L378.0,150.6 L380.0,151.5 L382.0,152.4 L384.0,153.3 L386.0,154.2 L388.0,155.1 L390.0,156.0 L392.0,156.9 L394.0,157.9 L396.0,158.8 L398.0,159.7 L400.0,160.6 L402.0,161.6 L404.0,162.5 L406.0,163.4 L408.0,164.4 L410.0,165.3 L412.0,166.2 L414.0,167.2 L416.0,168.1 L418.0,169.1 L420.0,170.0\"/><path class=\"sg d\" d=\"M60 98.0 L430 98.0\"/><text x=\"434\" y=\"102.0\" class=\"ac\">P_m</text><text x=\"185\" y=\"114\" class=\"b\">A₁</text><text x=\"250\" y=\"70\" class=\"b\">A₂</text><text x=\"430\" y=\"186\" text-anchor=\"end\" class=\"m\">rotor angle δ →</text><text x=\"480\" y=\"44\" class=\"b\">Equal-area criterion</text><text x=\"480\" y=\"66\" class=\"m\">blue: healthy P–δ curve</text><text x=\"480\" y=\"84\" class=\"rd\">red: during fault (lower)</text><text x=\"480\" y=\"108\" class=\"m\">A₁ = accelerating area</text><text x=\"480\" y=\"126\" class=\"m\">A₂ = decelerating area</text><text x=\"480\" y=\"152\" class=\"ac\">stable if A₂ ≥ A₁</text><text x=\"480\" y=\"174\" class=\"m\">clear fault before critical angle</text></svg>",
     "cap": "Equal-area criterion for a single machine on an infinite bus."
    },
    "★ **Critical clearing angle/time**: the fault must be cleared before it. For complete loss of transfer: `cos δ_c = (π − 2δ₀) sin δ₀ − cos δ₀` (δ₀ = 30° ⇒ **δ_c ≈ 79.6°**).",
    "Lower pre-fault loading ⇒ larger transient-stability margin.",
    "★ Improve stability: **fast circuit breakers and relays, auto-reclosing, single-pole switching**, higher system voltage, **lower X** (series capacitors, parallel lines, bundled conductors), fast excitation, braking resistors, fast valving.",
    "Frequency is tied to active power (P–f), voltage to reactive power (Q–V)."
   ]
  ],
  [
   "Stability & HVDC",
   "Load flow and dispatch",
   [
    [
     "Bus type",
     "Known",
     "Unknown"
    ],
    [
     "**Slack / swing**",
     "**|V| and δ**",
     "P, Q"
    ],
    [
     "**PV (generator)**",
     "P and |V|",
     "Q, δ"
    ],
    [
     "**PQ (load)**",
     "P and Q",
     "|V|, δ"
    ],
    "A PV bus that hits its reactive-power limit is treated as a **PQ bus**.",
    "★ Y-bus: **sparse and (without phase-shifters) symmetric**; Y_ii also includes line-charging (shunt) admittance; diagonal = sum of admittances at the bus; off-diagonal `Y_ij = −y_ij`.",
    "★ **Gauss–Seidel**: simple, little memory, slow (linear) convergence. **Newton–Raphson**: **fast (quadratic) convergence**, uses the Jacobian, more memory — standard for big systems. **Fast decoupled**: separates P–δ and Q–V.",
    "★ **Economic dispatch**: run units at **equal incremental cost (λ)**; with losses, use penalty factors. Unit commitment decides which units run.",
    "Governor droop and AGC keep frequency; AVR keeps voltage."
   ]
  ],
  [
   "Stability & HVDC",
   "HVDC and FACTS",
   [
    {
     "fig": "<svg viewBox=\"0 0 760 170\" width=\"760\"><rect class=\"fp\" x=\"20\" y=\"60\" width=\"90\" height=\"44\" rx=\"6\"/><text x=\"65\" y=\"86\" text-anchor=\"middle\">AC grid 1</text><rect class=\"fs\" x=\"150\" y=\"54\" width=\"110\" height=\"56\" rx=\"6\"/><text x=\"205\" y=\"78\" text-anchor=\"middle\" class=\"b\">Rectifier</text><text x=\"205\" y=\"96\" text-anchor=\"middle\" class=\"m\">thyristor / IGBT</text><path class=\"sa\" d=\"M260 70 L480 70 M260 94 L480 94\" stroke-width=\"3\"/><text x=\"370\" y=\"62\" text-anchor=\"middle\" class=\"ac\">+ pole</text><text x=\"370\" y=\"112\" text-anchor=\"middle\" class=\"ac\">− pole (bipolar)</text><rect class=\"fs\" x=\"480\" y=\"54\" width=\"110\" height=\"56\" rx=\"6\"/><text x=\"535\" y=\"78\" text-anchor=\"middle\" class=\"b\">Inverter</text><text x=\"535\" y=\"96\" text-anchor=\"middle\" class=\"m\">+ filters</text><rect class=\"fp\" x=\"630\" y=\"60\" width=\"100\" height=\"44\" rx=\"6\"/><text x=\"680\" y=\"86\" text-anchor=\"middle\">AC grid 2</text><path class=\"s\" d=\"M110 82 L150 82 M590 82 L630 82\"/><text x=\"380\" y=\"150\" text-anchor=\"middle\" class=\"m\">no charging current, no stability limit, links asynchronous grids · back-to-back = both converters in one station</text></svg>",
     "cap": "A bipolar HVDC link."
    },
    "★ HVDC advantages: **no reactive/charging current**, **no AC power-angle (synchronism) limit on the DC link**, only 2 conductors (bipolar), lower losses, **links grids of different frequencies (asynchronous)**, cheaper beyond ≈ 600–800 km overhead (≈ 50 km for cables).",
    "LCC power reversal: reverse the **DC voltage polarity** (current direction cannot change). The smoothing reactor also limits the rise of DC fault current.",
    "12-pulse converter harmonics: **11th, 13th** on AC side (12k ± 1), 12th on DC side; smoothing reactor on the DC side. LCC (thyristor) vs VSC (IGBT).",
    "★ Drawbacks: costly converters, **harmonics (filters needed)**, line-commutated (LCC) converters absorb reactive power (VSC can supply or absorb it), DC breakers are hard. 12-pulse = two 6-pulse bridges fed 30° apart ⇒ AC 5th/7th cancel.",
    "★ Types: **monopolar** (earth/sea or metallic return), **bipolar** (most common), homopolar, **back-to-back** (asynchronous tie in one station, e.g. Vindhyachal).",
    "Indian links: Sileru–Barsoor (point-to-point, 1989), Vindhyachal back-to-back (1989), **Rihand–Dadri (±500 kV, 1991) — first long-distance bipolar line**, Pugalur–Thrissur (first VSC), Talcher–Kolar, **Biswanath Chariali–Agra (±800 kV)**, Raigarh–Pugalur (±800 kV).",
    [
     "FACTS device",
     "Connection",
     "Main job"
    ],
    [
     "**SVC**",
     "shunt (thyristor reactor + capacitor)",
     "voltage / reactive support"
    ],
    [
     "**STATCOM**",
     "shunt (voltage-source converter)",
     "fast reactive support; keeps rated current even at low voltage"
    ],
    [
     "**TCSC**",
     "series",
     "changes line X ⇒ power flow, damping"
    ],
    [
     "SSSC",
     "series (converter)",
     "series voltage injection"
    ],
    [
     "**UPFC**",
     "series + shunt",
     "most versatile — controls P, Q and V"
    ]
   ]
  ],
  [
   "Stability & HVDC",
   "Questions likely in the exam",
   [
    "Q. Stability under small, slow load changes? → **steady-state stability**",
    "Q. Steady-state power limit occurs at δ = ? → **90°**",
    "Q. Equal-area criterion is used for? → **transient stability (single machine)**",
    "Q. Unit of inertia constant H? → **MJ/MVA (seconds)**",
    "Q. Transient stability is improved by? → **fast breakers, auto-reclosing, series capacitors**",
    "Q. In the slack bus the known quantities are? → **|V| and δ**",
    "Q. PV bus: known quantities? → **P and |V|**",
    "Q. Fastest-converging load-flow method? → **Newton–Raphson**",
    "Q. Y-bus matrix is? → **sparse and symmetric** (no phase-shifters)",
    "Q. Economic dispatch condition? → **equal incremental cost**",
    "Q. HVDC can connect two grids of different frequency? → **yes (asynchronous link)**",
    "Q. Most common HVDC configuration? → **bipolar**",
    "Q. Major problem of HVDC converters? → **harmonics and reactive power demand**",
    "Q. Most versatile FACTS device? → **UPFC**",
    "Q. Series FACTS device that changes line reactance? → **TCSC**",
    "Q. First long-distance bipolar HVDC line in India? → **Rihand–Dadri**",
    "Q. KE 500 MJ, rating 100 MVA. H? → **5 s**",
    "Q. Characteristic AC harmonics of a 12-pulse converter? → **11th and 13th**",
    "Q. FACTS device keeping rated current at low voltage? → **STATCOM**"
   ]
  ],
  [
   "Rajasthan GK",
   "Folk deities (lok devta)",
   [
    "★ **Five Pirs**: **Pabuji, Harbhuji, Ramdevji, Gogaji, Mehaji Mangaliya**.",
    [
     "Deity",
     "Place",
     "Key facts"
    ],
    [
     "**Ramdevji**",
     "born Undu-Kashmir (Barmer); samadhi **Runicha / Ramdevra** (Pokaran, Jaisalmer)",
     "Tomar; 'Ramsa Pir', Hindu–Muslim unity; fair Bhadrapad Shukla 2–11; disciple Dali Bai; Kamad sect, terah tali dance; horse Leela"
    ],
    [
     "**Gogaji**",
     "born **Dadrewa (Churu)**; samadhi **Gogamedi (Hanumangarh)**",
     "**snake deity**, 'Jahar Pir'; Goga Navami Bhadrapad Krishna 9 (fair spans Shravan Purnima–Bhadrapad Purnima); shrine under khejri"
    ],
    [
     "**Pabuji**",
     "**Kolu** (Phalodi)",
     "Rathore; brought camels to Marwar (camel deity); **Pabuji ki Phad** sung by Bhopas on the **Ravanhattha**; mare Kesar Kalmi"
    ],
    [
     "**Tejaji**",
     "**Kharnal (Nagaur)**",
     "snake-bite healer; Jat community; fair at **Parbatsar (Didwana-Kuchaman)** (Teja Dashami — Bhadrapad Shukla 10); mare Leelan"
    ],
    [
     "**Devnarayanji**",
     "**Asind (Bhilwara)**",
     "Gurjar deity; Malaseri (birthplace); **longest phad**; postal stamp issued on his phad"
    ],
    [
     "Mallinathji",
     "Tilwara (Balotra)",
     "cattle fair in Chaitra"
    ],
    [
     "Harbhuji",
     "Bengti (Phalodi)",
     "Sankhla; blessed Rao Jodha; his **bullock cart** is worshipped"
    ],
    [
     "Mehaji Mangaliya",
     "Bapini (Phalodi district)",
     "one of the five Pirs"
    ],
    [
     "Kallaji Rathore",
     "Chittorgarh (1568 saka)",
     "'four-armed' deity"
    ],
    [
     "Veer Bigga ji",
     "Bikaner",
     "died protecting cows"
    ]
   ]
  ],
  [
   "Rajasthan GK",
   "Folk goddesses (lok devi)",
   [
    [
     "Goddess",
     "Place",
     "Fact"
    ],
    [
     "**Karni Mata**",
     "**Deshnok (Bikaner)**",
     "rats (kabas); kuldevi of Bikaner's Rathores"
    ],
    [
     "**Kaila Devi**",
     "**Karauli**",
     "Yaduvanshi kuldevi; Lakkhi fair (Chaitra); 'languriya' songs"
    ],
    [
     "**Shila Devi**",
     "Amer",
     "brought from Jessore by Man Singh I"
    ],
    [
     "**Jeen Mata**",
     "Raiwasa (Sikar)",
     "Chauhan kuldevi"
    ],
    [
     "**Shitla Mata**",
     "Chaksu (Jaipur)",
     "donkey as vehicle; Basoda (stale food) festival"
    ],
    [
     "Naganechi Mata",
     "Nagana (Balotra district)",
     "Rathore kuldevi"
    ],
    [
     "Jamway Mata",
     "Jamwa Ramgarh (Jaipur)",
     "Kachhwaha kuldevi"
    ],
    [
     "**Tanot Mata**",
     "Jaisalmer",
     "'Thar ki Vaishno Devi'; looked after by the BSF"
    ],
    [
     "Sachiya Mata",
     "Osian",
     "Oswal kuldevi"
    ],
    [
     "Aai Mata",
     "Bilara (Jodhpur)",
     "Sirvi community"
    ],
    [
     "Tripura Sundari",
     "Banswara",
     "Turtai Mata"
    ],
    [
     "Rani Sati",
     "Jhunjhunu",
     "—"
    ],
    [
     "Narayani Mata",
     "Alwar (Sariska)",
     "Nai community"
    ]
   ]
  ],
  [
   "Rajasthan GK",
   "Questions likely in the exam",
   [
    "Q. Five Pirs of Rajasthan? → **Pabuji, Harbhuji, Ramdevji, Gogaji, Mehaji**",
    "Q. Ramdevji's samadhi/fair is at? → **Ramdevra (Runicha)**",
    "Q. Snake deity with samadhi at Gogamedi? → **Gogaji**",
    "Q. Gogaji was born at? → **Dadrewa (Churu)**",
    "Q. Phad sung on the Ravanhattha belongs to? → **Pabuji**",
    "Q. Deity credited with bringing camels to Marwar? → **Pabuji**",
    "Q. Tejaji's birthplace? → **Kharnal (Nagaur)**",
    "Q. Longest phad is of? → **Devnarayanji**",
    "Q. Karni Mata temple (rats) is at? → **Deshnok**",
    "Q. Kaila Devi temple is in? → **Karauli**",
    "Q. 'Thar ki Vaishno Devi'? → **Tanot Mata**",
    "Q. Shitla Mata's vehicle? → **donkey**"
   ]
  ]
 ]
});
