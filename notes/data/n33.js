N(33, {
 "t": "Control Systems I: Transfer Function & Time Response",
 "b": "Rajasthan: Folk Music & Instruments",
 "mock": 33,
 "asked": [
  "**Control: 13 questions in 2013** (Rajasthan JEn) — the GATE-like paper",
  "SSC JE: open vs closed loop, transfer function with zero initial conditions, block-diagram reduction, Mason's gain formula, type and order, second-order ζ/ω_n, peak overshoot, settling time, steady-state errors (K_p, K_v, K_a)",
  "Rajasthan GK: instruments and their families; Maand singing; Langa–Manganiyar"
 ],
 "likely": [
  "Closed-loop TF from G and H",
  "ζ and ω_n from a characteristic equation; % overshoot",
  "Steady-state error for step/ramp with system type",
  "Instrument ↔ class (string, wind, percussion, solid); Ravanhattha; Algoza; Maand singers"
 ],
 "s": [
  [
   "Control Systems",
   "Basics",
   [
    "★ **Open loop**: no feedback — simple, cheap, usually stable (if the plant is), but inaccurate (washing machine timer, traffic light). **Closed loop**: feedback — accurate, less sensitive to parameter changes and disturbances, may oscillate (AC with thermostat, servo).",
    "★ Negative feedback **reduces gain** but improves **bandwidth, stability, accuracy, noise rejection** and lowers sensitivity: `S_G = 1/(1 + GH)`, `S_H = −GH/(1 + GH)`.",
    "★ **Transfer function** = Laplace of output ÷ Laplace of input with **zero initial conditions** = Laplace of the **impulse response**. Applies to **linear time-invariant** systems only.",
    "★ Poles: roots of denominator (decide stability); zeros: roots of numerator. **Order** = highest power of s in the denominator. **Type** = number of poles at the origin of G(s)H(s)."
   ]
  ],
  [
   "Control Systems",
   "Block diagrams and signal-flow graphs",
   [
    {
     "fig": "<svg viewBox=\"0 0 760 170\" width=\"760\"><circle class=\"fp\" cx=\"120\" cy=\"70\" r=\"16\"/><text x=\"120\" y=\"75\" text-anchor=\"middle\" class=\"b\">Σ</text><path class=\"s\" d=\"M40 70 L104 70 M136 70 L200 70 M320 70 L420 70\"/><text x=\"40\" y=\"62\" class=\"m\">R(s)</text><text x=\"396\" y=\"62\" class=\"m\">C(s)</text><rect class=\"fs\" x=\"200\" y=\"50\" width=\"120\" height=\"40\" rx=\"4\"/><text x=\"260\" y=\"75\" text-anchor=\"middle\" class=\"b\">G(s)</text><rect class=\"fs\" x=\"200\" y=\"110\" width=\"120\" height=\"36\" rx=\"4\"/><text x=\"260\" y=\"133\" text-anchor=\"middle\" class=\"b\">H(s)</text><path class=\"s\" d=\"M360 70 L360 128 L320 128 M200 128 L120 128 L120 86\"/><text x=\"130\" y=\"100\" class=\"m\">−</text><text x=\"100\" y=\"62\" class=\"m\">+</text><text x=\"460\" y=\"60\" class=\"ac b\">C/R = G/(1 + GH)</text><text x=\"460\" y=\"84\" class=\"m\">negative feedback (positive: 1 − GH)</text><text x=\"460\" y=\"108\" class=\"m\">characteristic equation 1 + GH = 0</text><text x=\"460\" y=\"132\" class=\"m\">unity feedback: H = 1</text></svg>",
     "cap": "Basic feedback loop."
    },
    "★ Rules: blocks in series multiply; in parallel add; a feedback loop becomes `G/(1 ± GH)`. Moving a take-off/summing point past a block needs a compensating block.",
    "★ **Mason's gain formula**: `T = Σ P_kΔ_k / Δ`, where `Δ = 1 − (sum of loop gains) + (sum of products of non-touching loop pairs) − …`; Δ_k = Δ with loops touching path k removed.",
    "Example: G = 10/(s(s + 1)), H = 1 ⇒ `C/R = 10/(s² + s + 10)`."
   ]
  ],
  [
   "Control Systems",
   "Time response",
   [
    "Test inputs and Laplace: impulse ↔ **1**, step ↔ **1/s**, ramp ↔ **1/s²**, parabolic (t²/2) ↔ **1/s³**; `e^(−at)` ↔ **1/(s + a)**.",
    "RC low-pass network: `V_o/V_i = 1/(1 + sRC)` (first order, T = RC).",
    "★ First-order `1/(Ts + 1)`: `c(t) = 1 − e^(−t/T)`: reaches 63.2 % at t = T; 10–90 % rise time ≈ 2.2T; settling ≈ 4T (2 %), 3T (5 %). For `s² + as + b`: ω_n = √b, ζ = a/(2√b).",
    "★ Second-order `ω_n²/(s² + 2ζω_ns + ω_n²)`. From `s² + 4s + 16`: **ω_n = 4 rad/s, ζ = 0.5**.",
    {
     "fig": "<svg viewBox=\"0 0 800 210\" width=\"800\"><path class=\"s\" d=\"M60 170 L470 170 M60 20 L60 170\"/><path class=\"s d\" d=\"M60 60 L470 60\"/><text x=\"400\" y=\"54\" class=\"m\">final value</text><path class=\"sa\" d=\"M60.0,170.0 L61.4,169.9 L62.8,169.5 L64.2,168.8 L65.6,167.9 L67.0,166.8 L68.4,165.5 L69.8,163.9 L71.2,162.2 L72.6,160.2 L74.0,158.2 L75.4,155.9 L76.8,153.5 L78.2,151.0 L79.6,148.3 L81.0,145.6 L82.4,142.7 L83.8,139.7 L85.2,136.7 L86.6,133.6 L88.0,130.4 L89.4,127.2 L90.8,123.9 L92.2,120.7 L93.6,117.4 L95.0,114.0 L96.4,110.7 L97.8,107.4 L99.2,104.1 L100.6,100.8 L102.0,97.6 L103.4,94.4 L104.8,91.2 L106.2,88.1 L107.6,85.0 L109.0,82.0 L110.4,79.1 L111.8,76.2 L113.2,73.4 L114.6,70.7 L116.0,68.0 L117.4,65.5 L118.8,63.0 L120.2,60.6 L121.6,58.3 L123.0,56.1 L124.4,54.0 L125.8,52.0 L127.2,50.1 L128.6,48.3 L130.0,46.6 L131.4,45.0 L132.8,43.5 L134.2,42.0 L135.6,40.7 L137.0,39.5 L138.4,38.4 L139.8,37.4 L141.2,36.5 L142.6,35.6 L144.0,34.9 L145.4,34.3 L146.8,33.7 L148.2,33.2 L149.6,32.8 L151.0,32.5 L152.4,32.3 L153.8,32.2 L155.2,32.1 L156.6,32.1 L158.0,32.2 L159.4,32.3 L160.8,32.5 L162.2,32.7 L163.6,33.0 L165.0,33.4 L166.4,33.8 L167.8,34.3 L169.2,34.8 L170.6,35.3 L172.0,35.9 L173.4,36.5 L174.8,37.2 L176.2,37.9 L177.6,38.6 L179.0,39.3 L180.4,40.1 L181.8,40.9 L183.2,41.7 L184.6,42.5 L186.0,43.3 L187.4,44.1 L188.8,45.0 L190.2,45.8 L191.6,46.7 L193.0,47.5 L194.4,48.3 L195.8,49.2 L197.2,50.0 L198.6,50.8 L200.0,51.6 L201.4,52.4 L202.8,53.2 L204.2,54.0 L205.6,54.7 L207.0,55.5 L208.4,56.2 L209.8,56.9 L211.2,57.6 L212.6,58.3 L214.0,58.9 L215.4,59.5 L216.8,60.1 L218.2,60.7 L219.6,61.2 L221.0,61.8 L222.4,62.2 L223.8,62.7 L225.2,63.2 L226.6,63.6 L228.0,64.0 L229.4,64.4 L230.8,64.7 L232.2,65.0 L233.6,65.3 L235.0,65.6 L236.4,65.8 L237.8,66.1 L239.2,66.3 L240.6,66.4 L242.0,66.6 L243.4,66.7 L244.8,66.8 L246.2,66.9 L247.6,67.0 L249.0,67.0 L250.4,67.1 L251.8,67.1 L253.2,67.1 L254.6,67.1 L256.0,67.0 L257.4,67.0 L258.8,66.9 L260.2,66.8 L261.6,66.7 L263.0,66.6 L264.4,66.5 L265.8,66.3 L267.2,66.2 L268.6,66.0 L270.0,65.9 L271.4,65.7 L272.8,65.5 L274.2,65.3 L275.6,65.2 L277.0,65.0 L278.4,64.8 L279.8,64.6 L281.2,64.4 L282.6,64.1 L284.0,63.9 L285.4,63.7 L286.8,63.5 L288.2,63.3 L289.6,63.1 L291.0,62.9 L292.4,62.7 L293.8,62.4 L295.2,62.2 L296.6,62.0 L298.0,61.8 L299.4,61.6 L300.8,61.4 L302.2,61.2 L303.6,61.1 L305.0,60.9 L306.4,60.7 L307.8,60.5 L309.2,60.4 L310.6,60.2 L312.0,60.1 L313.4,59.9 L314.8,59.8 L316.2,59.6 L317.6,59.5 L319.0,59.4 L320.4,59.3 L321.8,59.1 L323.2,59.0 L324.6,58.9 L326.0,58.9 L327.4,58.8 L328.8,58.7 L330.2,58.6 L331.6,58.6 L333.0,58.5 L334.4,58.4 L335.8,58.4 L337.2,58.3 L338.6,58.3 L340.0,58.3 L341.4,58.3 L342.8,58.2 L344.2,58.2 L345.6,58.2 L347.0,58.2 L348.4,58.2 L349.8,58.2 L351.2,58.2 L352.6,58.2 L354.0,58.2 L355.4,58.3 L356.8,58.3 L358.2,58.3 L359.6,58.3 L361.0,58.4 L362.4,58.4 L363.8,58.4 L365.2,58.5 L366.6,58.5 L368.0,58.6 L369.4,58.6 L370.8,58.7 L372.2,58.7 L373.6,58.8 L375.0,58.8 L376.4,58.9 L377.8,58.9 L379.2,59.0 L380.6,59.0 L382.0,59.1 L383.4,59.1 L384.8,59.2 L386.2,59.2 L387.6,59.3 L389.0,59.3 L390.4,59.4 L391.8,59.5 L393.2,59.5 L394.6,59.6 L396.0,59.6 L397.4,59.7 L398.8,59.7 L400.2,59.8 L401.6,59.8 L403.0,59.8 L404.4,59.9 L405.8,59.9 L407.2,60.0 L408.6,60.0 L410.0,60.0 L411.4,60.1 L412.8,60.1 L414.2,60.1 L415.6,60.2 L417.0,60.2 L418.4,60.2 L419.8,60.3 L421.2,60.3 L422.6,60.3 L424.0,60.3 L425.4,60.3 L426.8,60.4 L428.2,60.4 L429.6,60.4 L431.0,60.4 L432.4,60.4 L433.8,60.4 L435.2,60.4 L436.6,60.4 L438.0,60.4 L439.4,60.5 L440.8,60.5 L442.2,60.5 L443.6,60.5 L445.0,60.5 L446.4,60.5 L447.8,60.5 L449.2,60.4 L450.6,60.4 L452.0,60.4\"/><path class=\"sr d\" d=\"M156.0 32.1 L156.0 170\"/><text x=\"156.0\" y=\"188\" text-anchor=\"middle\" class=\"rd\">t_p</text><text x=\"162.0\" y=\"28.1\" class=\"rd\">M_p</text><path class=\"sg d\" d=\"M340.0 50 L340.0 170\"/><text x=\"340.0\" y=\"188\" text-anchor=\"middle\" class=\"ac\">t_s</text><text x=\"520\" y=\"40\" class=\"b\">2nd-order step response (ζ = 0.4)</text><text x=\"520\" y=\"64\" class=\"m\">M_p = e^(−ζπ/√(1−ζ²)) ⇒ 25 %</text><text x=\"520\" y=\"84\" class=\"m\">t_p = π/ω_d,  ω_d = ω_n√(1 − ζ²)</text><text x=\"520\" y=\"104\" class=\"m\">t_s = 4/(ζω_n) (2 %), 3/(ζω_n) (5 %)</text><text x=\"520\" y=\"124\" class=\"m\">t_r = (π − θ)/ω_d, θ = cos⁻¹ζ</text><text x=\"520\" y=\"152\" class=\"ac\">ζ = 0: undamped · 0 &lt; ζ &lt; 1: under</text><text x=\"520\" y=\"170\" class=\"ac\">ζ = 1: critical · ζ &gt; 1: over</text></svg>",
     "cap": "Step response of an under-damped second-order system."
    },
    "★ G = 16/(s(s + 4)), unity feedback ⇒ ω_n = 4, ζ = 0.5, M_p = 16.3 %, t_s (2 %) = 4/(0.5 × 4) = **2 s**.",
    "★ Raising gain K lowers ζ (more overshoot); tachometer (rate) feedback raises damping.",
    "★ Peak overshoot depends **only on ζ**: ζ = 0.5 ⇒ **16.3 %**, ζ = 0.4 ⇒ 25 %, ζ = 0.6 ⇒ 9.5 %, ζ = 0.707 ⇒ 4.3 %.",
    "★ Closed-loop poles at `−ζω_n ± jω_d`; moving poles left (bigger ζω_n) ⇒ faster settling. Larger ω_n (same ζ) ⇒ **faster response**.",
    "★ **Dominant poles**: closest to the jω axis — they decay slowest and decide the response; poles ≥ 5× farther left can be ignored."
   ]
  ],
  [
   "Control Systems",
   "Steady-state error",
   [
    "★ Error constants: `K_p = lim_{s→0} GH`, `K_v = lim s·GH`, `K_a = lim s²·GH`.",
    [
     "Input",
     "Type 0",
     "Type 1",
     "Type 2"
    ],
    [
     "Step",
     "**1/(1 + K_p)**",
     "0",
     "0"
    ],
    [
     "Ramp",
     "∞",
     "**1/K_v**",
     "0"
    ],
    [
     "Parabolic",
     "∞",
     "∞",
     "**1/K_a**"
    ],
    "★ G = 10/(s(s + 2)) (type 1), unit ramp ⇒ K_v = 5 ⇒ **e_ss = 0.2**. Higher type ⇒ smaller error but harder to stabilise.",
    "G = 4/(s + 1) (type 0), unit step ⇒ K_p = 4 ⇒ e_ss = **0.2**. Final value of C(s) = 5/(s(s + 2)) = **2.5**.",
    "Final value theorem gives e_ss: `e_ss = lim_{s→0} sR(s)/(1 + GH)`."
   ]
  ],
  [
   "Control Systems",
   "Controllers",
   [
    "★ **P**: reduces rise time and error; cannot remove a type-0 step error (type unchanged). **I**: adds a pole at origin (type +1) ⇒ **removes steady-state step error** of a stable loop; tends to raise overshoot and settling time. PID: `K_P + K_I/s + K_D s`. **D**: adds damping, **reduces overshoot**, anticipates error, amplifies noise. **PID** combines all.",
    "Analogies: force–voltage (M → L, B → R, K → 1/C); force–current (M → C, B → 1/R, K → 1/L).",
    "**Servomechanism**: feedback system whose output is a **mechanical position/velocity**; **regulator**: keeps output constant despite disturbances.",
    "Servomotors: AC two-phase servomotor (high-R rotor), DC servomotor. **Synchro** pair transmits angle; **tachogenerator** gives speed feedback; **potentiometer** as error detector."
   ]
  ],
  [
   "Control Systems",
   "Questions likely in the exam",
   [
    "Q. Transfer function is defined with initial conditions? → **zero**",
    "Q. TF is the Laplace transform of the? → **impulse response**",
    "Q. Closed-loop TF of G with negative feedback H? → **G/(1 + GH)**",
    "Q. Effect of negative feedback on gain? → **reduces it**",
    "Q. Sensitivity of a closed-loop system to G? → **1/(1 + GH)**",
    "Q. 'Type' of a system is? → **number of poles at the origin of GH**",
    "Q. s² + 4s + 16 = 0. ω_n and ζ? → **4 rad/s, 0.5**",
    "Q. Peak overshoot at ζ = 0.5? → **≈ 16.3 %**",
    "Q. Peak overshoot depends on? → **ζ only**",
    "Q. Settling time (2 %)? → **4/(ζω_n)**",
    "Q. Steady-state error of a type-1 system to a step? → **zero**",
    "Q. G = 10/(s(s + 2)), unit ramp. e_ss? → **0.2**",
    "Q. Type-0 system, K_p = 9, unit step. e_ss? → **0.1**",
    "Q. Controller that removes steady-state error? → **integral**",
    "Q. Controller that reduces overshoot? → **derivative**",
    "Q. Mason's gain formula is used with? → **signal-flow graphs**",
    "Q. Example of an open-loop system? → **traffic light with fixed timing / washing machine timer**",
    "Q. Laplace transform of a unit ramp? → **1/s²**",
    "Q. Poles that dominate the transient response? → **those nearest the jω axis**"
   ]
  ],
  [
   "Rajasthan GK",
   "Folk music",
   [
    "★ **Maand** singing: classical-folk style of royal courts; famous singers **Allah Jilai Bai** (Bikaner, 'Kesariya Balam'; Padma Shri 1982), Gavri Devi, Mangi Bai.",
    "★ **Langa** and **Manganiyar**: hereditary Muslim musician communities of western Rajasthan (Jaisalmer–Barmer). Langas play the sarangi (Sindhi sarangi); Manganiyars the **kamaycha**. Bhapang maestro: Zahoor Khan Mewati. Rupayan Sansthan (Komal Kothari) documented folk music; Jaipur-Atrauli gharana (Alladiya Khan).",
    "Other singers: Mirasi, Dholi, Kalavant; Bhopas sing **Pabuji ki Phad** on the Ravanhattha. Panihari, Gorbandh, Kurja, Moomal, Pipli, Hichki are famous folk songs. **Kurja** = demoiselle crane (messenger song of separated wives); **Moomal** = Jaisalmer love song.",
    "Institutions: **Rajasthan Sangeet Natak Akademi — Jodhpur (1957)**; **Jawahar Kala Kendra**, Jaipur (designed by **Charles Correa**); **Rupayan Sansthan — Borunda (Jodhpur), 1960, Komal Kothari and Vijaydan Detha**."
   ]
  ],
  [
   "Rajasthan GK",
   "Folk instruments",
   [
    [
     "Class",
     "Instruments"
    ],
    [
     "String (tat)",
     "**Ravanhattha** (Bhopas of Pabuji), **Kamaycha** (Manganiyars), Sarangi, Ektara, Jantar (Devnarayan Bhopas), **Tandura/Chautara** (Ramdevji bhajans by Kamad), Bhapang (Alwar, Jogis)"
    ],
    [
     "Wind (sushir)",
     "**Algoza** (double flute), **Satara** (Barmer–Jaisalmer shepherds), Murli, **Poongi/Been** (Kalbeliya snake charmers), Shehnai, Nad, Bankiya"
    ],
    [
     "Percussion, skin (avanaddha)",
     "**Dhol**, Nagara, **Chang** (Holi), Mridang, Damru, skin-covered Matka (Pabuji), Daf, Khanjari, Madal (Bhils)"
    ],
    [
     "Solid (ghan)",
     "Manjira (Terah Tali), **Khartal**, **Morchang**, Jhanjh, Ghunghru, Thali, Chimta"
    ],
    "★ Remember: Ravanhattha – Pabuji's phad; Kamaycha – Manganiyars; Jantar – Devnarayan's phad; Bhapang – Alwar; Algoza – double flute; **Morchang – mouth-held iron instrument (solid/ghan class)**."
   ]
  ],
  [
   "Rajasthan GK",
   "Questions likely in the exam",
   [
    "Q. 'Kesariya Balam' singer from Bikaner? → **Allah Jilai Bai**",
    "Q. Maand is a? → **folk-classical singing style**",
    "Q. Kamaycha is played by? → **Manganiyars**",
    "Q. Instrument used to sing Pabuji ki Phad? → **Ravanhattha**",
    "Q. Jantar is played by Bhopas of? → **Devnarayanji**",
    "Q. Algoza is a? → **wind instrument (double flute)**",
    "Q. Bhapang is associated with? → **Alwar (Jogis)**",
    "Q. Khartal belongs to which class? → **solid (ghan)**",
    "Q. Chang is played mainly during? → **Holi**",
    "Q. Instrument of the Kalbeliyas? → **Poongi (Been)**",
    "Q. Rajasthan Sangeet Natak Akademi is at? → **Jodhpur**"
   ]
  ]
 ]
});
