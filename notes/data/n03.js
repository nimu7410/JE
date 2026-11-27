N(3, {
 "t": "AC Fundamentals & Single-phase Circuits",
 "b": "Rajasthan: Rivers & Drainage",
 "mock": 3,
 "asked": [
  "2011 (Rajasthan JEn, 12 AC questions): RMS/average/form factor, R-L and R-C impedance and pf, power triangle",
  "SSC JE: RMS of half-wave/triangular/DC + AC waves, phasor sum, admittance, reactive power unit, frequency of instantaneous power",
  "Rajasthan GK 2013/2021: rivers and dams (Chambal, Mahi, Luni, Banas)"
 ],
 "likely": [
  "RMS and frequency from `v = 325 sin 314t`",
  "RMS of a DC + AC wave `√(V₀² + V₁²/2)`",
  "Impedance and pf from R and X (6-8-10 or 3-4-5)",
  "P, Q, S and pf from a given load",
  "Mahi crosses the Tropic twice; Luni salty after Balotra; Banas longest within the state; Chambal the only perennial river"
 ],
 "s": [
  [
   "AC Circuits",
   "The sine wave",
   [
    {
     "fig": "<svg viewBox=\"0 0 600 200\" width=\"600\"><path class=\"s\" d=\"M40 100 L370 100 M40 20 L40 180\"/><path class=\"sa\" d=\"M40.0,100.0 L42.0,97.6 L44.0,95.3 L46.0,92.9 L48.0,90.6 L50.0,88.3 L52.0,86.0 L54.0,83.7 L56.0,81.5 L58.0,79.2 L60.0,77.0 L62.0,74.9 L64.0,72.8 L66.0,70.7 L68.0,68.7 L70.0,66.7 L72.0,64.7 L74.0,62.9 L76.0,61.0 L78.0,59.3 L80.0,57.6 L82.0,55.9 L84.0,54.4 L86.0,52.9 L88.0,51.5 L90.0,50.1 L92.0,48.8 L94.0,47.7 L96.0,46.5 L98.0,45.5 L100.0,44.6 L102.0,43.7 L104.0,42.9 L106.0,42.3 L108.0,41.7 L110.0,41.2 L112.0,40.7 L114.0,40.4 L116.0,40.2 L118.0,40.0 L120.0,40.0 L122.0,40.0 L124.0,40.2 L126.0,40.4 L128.0,40.7 L130.0,41.2 L132.0,41.7 L134.0,42.3 L136.0,42.9 L138.0,43.7 L140.0,44.6 L142.0,45.5 L144.0,46.5 L146.0,47.7 L148.0,48.8 L150.0,50.1 L152.0,51.5 L154.0,52.9 L156.0,54.4 L158.0,55.9 L160.0,57.6 L162.0,59.3 L164.0,61.0 L166.0,62.9 L168.0,64.7 L170.0,66.7 L172.0,68.7 L174.0,70.7 L176.0,72.8 L178.0,74.9 L180.0,77.0 L182.0,79.2 L184.0,81.5 L186.0,83.7 L188.0,86.0 L190.0,88.3 L192.0,90.6 L194.0,92.9 L196.0,95.3 L198.0,97.6 L200.0,100.0 L202.0,102.4 L204.0,104.7 L206.0,107.1 L208.0,109.4 L210.0,111.7 L212.0,114.0 L214.0,116.3 L216.0,118.5 L218.0,120.8 L220.0,123.0 L222.0,125.1 L224.0,127.2 L226.0,129.3 L228.0,131.3 L230.0,133.3 L232.0,135.3 L234.0,137.1 L236.0,139.0 L238.0,140.7 L240.0,142.4 L242.0,144.1 L244.0,145.6 L246.0,147.1 L248.0,148.5 L250.0,149.9 L252.0,151.2 L254.0,152.3 L256.0,153.5 L258.0,154.5 L260.0,155.4 L262.0,156.3 L264.0,157.1 L266.0,157.7 L268.0,158.3 L270.0,158.8 L272.0,159.3 L274.0,159.6 L276.0,159.8 L278.0,160.0 L280.0,160.0 L282.0,160.0 L284.0,159.8 L286.0,159.6 L288.0,159.3 L290.0,158.8 L292.0,158.3 L294.0,157.7 L296.0,157.1 L298.0,156.3 L300.0,155.4 L302.0,154.5 L304.0,153.5 L306.0,152.3 L308.0,151.2 L310.0,149.9 L312.0,148.5 L314.0,147.1 L316.0,145.6 L318.0,144.1 L320.0,142.4 L322.0,140.7 L324.0,139.0 L326.0,137.1 L328.0,135.3 L330.0,133.3 L332.0,131.3 L334.0,129.3 L336.0,127.2 L338.0,125.1 L340.0,123.0 L342.0,120.8 L344.0,118.5 L346.0,116.3 L348.0,114.0 L350.0,111.7 L352.0,109.4 L354.0,107.1 L356.0,104.7 L358.0,102.4 L360.0,100.0\"/><path class=\"sr d\" d=\"M40 40 L120 40\"/><text x=\"125\" y=\"44\" class=\"b\">V_m</text><path class=\"sg d\" d=\"M40 57.6 L200 57.6\"/><text x=\"205\" y=\"61\">V_rms = 0.707 V_m</text><text x=\"205\" y=\"80\" class=\"m\">V_avg (half cycle) = 0.637 V_m</text><path class=\"s\" d=\"M40 190 L360 190\"/><path class=\"fi\" d=\"M360 186 L368 190 L360 194Z M40 186 L32 190 L40 194Z\"/><text x=\"200\" y=\"186\" text-anchor=\"middle\" class=\"m\">T = 1/f (20 ms at 50 Hz)</text><text x=\"390\" y=\"40\">v = V_m sin ωt</text><text x=\"390\" y=\"62\" class=\"m\">ω = 2πf = 314 rad/s</text><text x=\"390\" y=\"90\" class=\"m\">Form factor 1.11</text><text x=\"390\" y=\"108\" class=\"m\">Peak factor 1.414</text><text x=\"390\" y=\"136\" class=\"m\">230 V rms ⇒ V_m ≈ 325 V</text></svg>",
     "cap": "One cycle of `v = V_m sin ωt` with its key values."
    },
    "★ `ω = 2πf`, `T = 1/f`. At 50 Hz: ω = 314 rad/s, T = 20 ms. India: 230 V RMS ⇒ **V_m ≈ 325 V**.",
    "Generator frequency `f = PN/120` (4 poles at 1500 rpm ⇒ 50 Hz).",
    "★ Instantaneous value: put t in. `325 sin(314 × 1/600)` = 325 sin 30° = **162.5 V**. Time to first reach v: `t = sin⁻¹(v/V_m)/ω` (angle in radians), or `t = θ°/(360f)`.",
    "Convert cos to sin before comparing: `cos ωt = sin(ωt + 90°)`.",
    "★ Phase: in `i = I_m sin(ωt − 30°)` the current **lags** v by 30° (taking v = V_m sin ωt). Compare only same-frequency waves, both as sine with positive amplitude."
   ]
  ],
  [
   "AC Circuits",
   "RMS, average, form and peak factor",
   [
    [
     "Wave",
     "RMS",
     "Average",
     "Form factor",
     "Peak factor"
    ],
    [
     "Sine",
     "0.707 V_m",
     "0.637 V_m (half cycle)",
     "1.11",
     "1.414"
    ],
    [
     "Full-wave rectified",
     "0.707 V_m",
     "0.637 V_m",
     "1.11",
     "1.414"
    ],
    [
     "Half-wave rectified",
     "V_m/2",
     "V_m/π = 0.318 V_m (full cycle)",
     "1.57",
     "2"
    ],
    [
     "Square",
     "V_m",
     "V_m",
     "1",
     "1"
    ],
    [
     "Triangular / sawtooth",
     "V_m/√3",
     "V_m/2",
     "1.155",
     "1.732"
    ],
    "★ Form factor = RMS ÷ average (average of the rectified wave). Peak (crest) factor = peak ÷ RMS. General RMS: `√[(1/T)∫v²dt]`.",
    "★ RMS = the DC value giving the same heat. Ordinary AC meters are calibrated in RMS for sine waves; only true-RMS meters are right for other shapes.",
    "★ Mixed wave `v = V₀ + V₁ sin ωt + V₂ sin 2ωt` ⇒ `V_rms = √(V₀² + V₁²/2 + V₂²/2)`. E.g. `10 + 10√2 sin ωt` ⇒ **14.14 V**.",
    "Two sines of different frequencies (V₁, V₂ = peaks): `V_rms = √(V₁² + V₂²)/√2`; same frequency ⇒ add as phasors first. Pulse train between 0 and V_m with duty cycle D: `V_rms = V_m√D`.",
    "! Full-cycle average of a symmetrical AC wave is zero, so 'average value' means the half-cycle average."
   ]
  ],
  [
   "AC Circuits",
   "Phasors and the j operator",
   [
    "★ Phasor form: `V_m sin(ωt + φ)` ⇒ **(V_m/√2)∠φ** (RMS magnitude, phase angle).",
    "★ `j = 1∠90°`: multiplying by j turns a phasor **90° anticlockwise**; j² = −1.",
    "Rectangular `a + jb` ⇔ polar `r∠θ`, `r = √(a² + b²)`, `θ = tan⁻¹(b/a)` (check the quadrant). Add in rectangular; multiply/divide in polar.",
    "★ Two equal waves at +θ and −θ add to peak `2V_m cos θ` at 0° (10 sin(ωt + 30°) + 10 sin(ωt − 30°) = **17.32 sin ωt**). General: `|V₁ + V₂| = √(V₁² + V₂² + 2V₁V₂ cos δ)`."
   ]
  ],
  [
   "AC Circuits",
   "Pure R, L and C",
   [
    {
     "fig": "<svg viewBox=\"0 0 520 215\" width=\"520\"><text x=\"80\" y=\"20\" text-anchor=\"middle\" class=\"b\">Pure R</text><path class=\"sa\" d=\"M80 110 L150 110\"/><circle class=\"fa\" cx=\"150\" cy=\"110\" r=\"3\"/><text x=\"154\" y=\"106\" class=\"ac\">V</text><path class=\"sr\" d=\"M80 120 L130 120\"/><circle class=\"fr\" cx=\"130\" cy=\"120\" r=\"3\"/><text x=\"134\" y=\"134\">I</text><text x=\"80\" y=\"200\" text-anchor=\"middle\" class=\"m\">in phase, pf 1</text><text x=\"260\" y=\"20\" text-anchor=\"middle\" class=\"b\">Pure L</text><path class=\"sa\" d=\"M260 110 L330 110\"/><circle class=\"fa\" cx=\"330\" cy=\"110\" r=\"3\"/><text x=\"334\" y=\"106\" class=\"ac\">V</text><path class=\"sr\" d=\"M260 110 L260 160\"/><circle class=\"fr\" cx=\"260\" cy=\"160\" r=\"3\"/><text x=\"264\" y=\"174\">I</text><text x=\"260\" y=\"200\" text-anchor=\"middle\" class=\"m\">I lags V by 90°</text><text x=\"430\" y=\"20\" text-anchor=\"middle\" class=\"b\">Pure C</text><path class=\"sa\" d=\"M430 110 L500 110\"/><circle class=\"fa\" cx=\"500\" cy=\"110\" r=\"3\"/><text x=\"504\" y=\"106\" class=\"ac\">V</text><path class=\"sr\" d=\"M430 110 L430 60\"/><circle class=\"fr\" cx=\"430\" cy=\"60\" r=\"3\"/><text x=\"434\" y=\"74\">I</text><text x=\"430\" y=\"200\" text-anchor=\"middle\" class=\"m\">I leads V by 90°</text></svg>",
     "cap": "Mnemonic CIVIL: in C, I leads V; V leads I in L."
    },
    [
     "Element",
     "Opposition",
     "Average power",
     "pf"
    ],
    [
     "R",
     "R",
     "VI",
     "1"
    ],
    [
     "L",
     "X_L = 2πfL (rises with f)",
     "0",
     "0 lagging"
    ],
    [
     "C",
     "X_C = 1/(2πfC) (falls with f)",
     "0",
     "0 leading"
    ],
    "★ 0.1 H at 50 Hz ⇒ X_L = **31.4 Ω**. 100 μF at 50 Hz ⇒ X_C = **31.8 Ω**.",
    "★ At DC (f = 0): L = short, C = open. At very high f: L = open, C = short.",
    "★ Instantaneous power in single-phase AC pulses at **twice** the supply frequency. Pure L or C only exchanges energy (average power zero)."
   ]
  ],
  [
   "AC Circuits",
   "Series R-L-C circuits",
   [
    {
     "fig": "<svg viewBox=\"0 0 600 200\" width=\"600\"><path class=\"s\" d=\"M40 160 L190 160 L190 40 Z\"/><text x=\"115\" y=\"180\" text-anchor=\"middle\">R = 6 Ω</text><text x=\"198\" y=\"104\">X = 8 Ω</text><text x=\"100\" y=\"92\" text-anchor=\"end\">Z = 10 Ω</text><text x=\"78\" y=\"152\" class=\"m\">φ</text><text x=\"115\" y=\"20\" text-anchor=\"middle\" class=\"b\">Impedance triangle</text><path class=\"sa\" d=\"M300 160 L450 160 L450 40 Z\"/><text x=\"375\" y=\"180\" text-anchor=\"middle\">P = VI cos φ (W)</text><text x=\"458\" y=\"104\">Q = VI sin φ (var)</text><text x=\"362\" y=\"92\" text-anchor=\"end\">S = VI (VA)</text><text x=\"338\" y=\"152\" class=\"m\">φ</text><text x=\"375\" y=\"20\" text-anchor=\"middle\" class=\"b\">Power triangle</text><text x=\"260\" y=\"198\" text-anchor=\"middle\" class=\"ac\">pf = cos φ = R/Z = P/S = 0.6 here</text></svg>",
     "cap": "Divide each side of the impedance triangle by Z and multiply by VI to get the power triangle."
    },
    "★ `Z = √(R² + (X_L − X_C)²)`, `cos φ = R/Z`. X_L > X_C ⇒ lagging (inductive); X_C > X_L ⇒ leading; equal ⇒ resonance, pf 1.",
    "★ R = 6, X_L = 8 on 100 V ⇒ Z = 10 Ω, I = 10 A, pf 0.6 lag, **P = I²R = 600 W**, Q = 800 var, S = 1000 VA.",
    "R = 3, X_C = 4 on 50 V ⇒ I = 10 A leading. R = 10, X_L = 20, X_C = 10 ⇒ pf 0.707 lagging.",
    "In series RLC, the voltage across L or C alone can be **more than the supply voltage** (they cancel each other).",
    "★ Coil Q-factor `Q = X_L/R` (R = 5, X = 50 ⇒ Q = 10); capacitor `Q = 1/(ωCR)`. Coil pf ≈ 1/Q for high Q.",
    "★ Voltage split: `V² = V_R² + V_L²` in series R-L. V = 100 V, V_R = 60 V ⇒ **V_L = 80 V**."
   ]
  ],
  [
   "AC Circuits",
   "Parallel circuits and admittance",
   [
    "★ Admittance `Y = 1/Z = G + jB` (siemens). Capacitor `B_C = +ωC`, inductor `B_L = −1/ωL`.",
    "★ 10 Ω ∥ X_C 5 Ω ⇒ **Y = 0.1 + j0.2 S**. 10 Ω ∥ X_L 10 Ω on 100 V ⇒ I = 14.14 A, pf 0.707 lag.",
    "Two impedances in parallel: `Z₁Z₂/(Z₁ + Z₂)` (complex numbers).",
    "★ Series `R + jX` as a parallel pair: `G = R/Z²`, `B = −X/Z²`.",
    "Non-sine waves: power adds harmonic by harmonic, `P = V₀I₀ + ΣVₙIₙ cos φₙ` (RMS values).",
    "Series circuits: add impedances (voltages). Parallel circuits: add admittances (currents).",
    "! Many Indian books write `Y = G − jB_L` with B_L taken positive for a coil; the meaning is the same (inductive susceptance is negative)."
   ]
  ],
  [
   "AC Circuits",
   "Power in AC",
   [
    "★ Active `P = VI cos φ` (W); reactive `Q = VI sin φ` (**var**); apparent `S = VI` (VA). `S² = P² + Q²`.",
    "★ Complex power **`S = VI*`** = P + jQ. Q positive for inductive loads (absorb vars), negative for capacitive.",
    "★ Active current `I cos φ`; reactive (**wattless**) current `I sin φ`.",
    "★ 800 W + 600 var ⇒ **1000 VA, pf 0.8**.",
    "★ Same power at lower pf ⇒ **more current** ⇒ more I²R loss, bigger cables, worse voltage drop. That is why low pf is penalised.",
    "Instantaneous power `p = VI[cos φ − cos(2ωt − φ)]` (RMS V, I) — average VI cos φ, pulsing at 2ω.",
    "Energy: L stores `½LI²` (2 H, 3 A ⇒ 9 J); C stores `½CV²` (10 μF, 1000 V ⇒ 5 J)."
   ]
  ],
  [
   "AC Circuits",
   "Questions likely in the exam",
   [
    "Q. `v = 325 sin 314t`. RMS value and frequency? → **230 V, 50 Hz**",
    "Q. Average (half-cycle) of a 100 V peak sine? → **63.7 V**",
    "Q. Form factor of a sine wave? → **1.11**",
    "Q. Form and peak factor of a square wave? → **1 and 1**",
    "Q. RMS of a half-wave rectified sine of peak V_m? → **V_m/2**",
    "Q. RMS of a triangular wave of peak V_m? → **V_m/√3**",
    "Q. In a pure capacitor the current? → **leads V by 90°**",
    "Q. R = 6 Ω, X_L = 8 Ω. Z and pf? → **10 Ω, 0.6 lagging**",
    "Q. Average power in a pure inductor? → **zero**",
    "Q. Unit of reactive power? → **var**",
    "Q. Multiplying a phasor by j? → **rotates it 90° anticlockwise**",
    "Q. Instantaneous power in single-phase AC pulses at? → **twice the supply frequency**",
    "Q. RMS of `10 + 10√2 sin ωt`? → **14.14 V**",
    "Q. Wattless component of current? → **I sin φ**"
   ]
  ],
  [
   "Rajasthan GK",
   "Drainage at a glance",
   [
    {
     "fig": "<svg viewBox=\"0 0 640 400\" width=\"640\"><g transform=\"translate(80,15)\"><path class=\"fp\" d=\"M215 40 L330 95 L395 175 L300 290 L235 255 L95 190 L60 140 Z\"/><path class=\"sg d\" d=\"M150 232 L272 66\"/><path class=\"sa\" d=\"M300 285 Q350 230 392 180\"/><path class=\"fa\" d=\"M386 180 L396 174 L393 186Z\"/><path class=\"sa\" d=\"M215 205 Q270 200 330 240\"/><path class=\"sa\" d=\"M205 130 Q160 170 112 214\"/><path class=\"fa\" d=\"M110 206 L108 220 L120 214Z\"/><path class=\"sa\" d=\"M296 290 Q310 262 280 258 Q252 256 256 292\"/><path class=\"sr d\" d=\"M210 272 L370 272\"/><path class=\"sa d\" d=\"M222 44 L205 100\"/><path class=\"s\" d=\"M272 66 L330 40\"/><text x=\"334\" y=\"38\" class=\"m\">Aravalli = water divide</text><path class=\"s\" d=\"M370 210 L420 220\"/><text x=\"424\" y=\"224\" class=\"ac\">Chambal → Yamuna</text><path class=\"s\" d=\"M280 212 L300 182\"/><text x=\"302\" y=\"178\" class=\"ac\">Banas</text><path class=\"s\" d=\"M150 180 L60 250\"/><text x=\"56\" y=\"262\" text-anchor=\"end\" class=\"ac\">Luni →</text><text x=\"56\" y=\"278\" text-anchor=\"end\" class=\"ac\">Rann of Kutch</text><path class=\"s\" d=\"M270 296 L240 320\"/><text x=\"236\" y=\"330\" text-anchor=\"end\" class=\"ac\">Mahi → Gulf of Khambhat</text><text x=\"236\" y=\"346\" text-anchor=\"end\" class=\"m\">crosses Tropic twice</text><text x=\"375\" y=\"276\" class=\"m\">Tropic of Cancer</text><path class=\"s\" d=\"M212 70 L150 20\"/><text x=\"146\" y=\"18\" text-anchor=\"end\" class=\"ac\">Ghaggar (inland)</text><text x=\"140\" y=\"140\" text-anchor=\"middle\" class=\"m\">inland drainage</text><text x=\"140\" y=\"154\" text-anchor=\"middle\" class=\"m\">≈ 60 % of area</text></g><text x=\"320\" y=\"394\" text-anchor=\"middle\" class=\"m\">East of the Aravalli → Bay of Bengal · West → Arabian Sea · schematic</text></svg>",
     "cap": "Where the rivers go."
    },
    "★ About **60 %** of Rajasthan has **inland drainage** (rivers end in sand or salt lakes): Ghaggar, Kantli, Kakni (Kakneya), Sota-Sahibi, Rupangarh, Mendha.",
    "Three systems: Bay of Bengal (Chambal, Banas, Banganga, Kali Sindh, Parvati), Arabian Sea (Luni, Mahi, Sabarmati, West Banas), inland.",
    "★ **Ghaggar** = ancient **Saraswati**, called a 'dead river' (mrit nadi). Rises in the Shivalik hills near Kalka, enters Rajasthan at **Tibbi (Hanumangarh)**, called **Hakra** in Pakistan. Kalibangan is on its bank; its dry bed is called Nali.",
    "Sabi: rises in the Sewar hills (Jaipur region), flows to Najafgarh (Haryana–Delhi). Kakni (Jaisalmer) ends in Bhuj (Mitha Khadeen) jheel.",
    "★ Districts with no river (exam answer): **Churu and Bikaner** (the seasonal Kantli just enters Churu). Kantli (Jhunjhunu–Sikar) has the Ganeshwar site."
   ]
  ],
  [
   "Rajasthan GK",
   "Chambal",
   [
    "★ The **only perennial** river of Rajasthan (standard exam answer; some official documents also call the Mahi perennial). Rises at **Janapav hills near Mhow (MP)**; enters at Chaurasigarh (Chittorgarh); joins the **Yamuna** in UP (Etawah).",
    "★ Dams (in order): Gandhi Sagar (MP) → **Rana Pratap Sagar** (Rawatbhata, Chittorgarh) → **Jawahar Sagar** (Kota–Bundi) → **Kota Barrage**.",
    "★ **Chuliya waterfall** is on the Chambal (near Bhainsrorgarh). Forms the Rajasthan–MP border for a long stretch; National Chambal Sanctuary (gharials); Dang ravines.",
    "Tributaries: Banas, Kali Sindh (rises at Bagli, Dewas, MP), Parvati (rises in Sehore, MP), Bamani, Mej, Kural. (Banganga is NOT a Chambal tributary; it goes to the Yamuna near Fatehabad, Agra.)",
    "Waterfalls: **Chuliya** (Chambal), **Menal** (Menali river), **Bhimlat** (Bundi).",
    "Triveni at **Rameshwar (Sawai Madhopur)**: Chambal + Banas + Seep."
   ]
  ],
  [
   "Rajasthan GK",
   "Banas, Banganga, Mahi",
   [
    "★ **Banas**: longest river **entirely within Rajasthan** (≈ 512 km). Rises at Khamnor hills near Kumbhalgarh (Rajsamand). Called **'Van ki Asha'** (hope of the forest).",
    "★ **Bisalpur dam** (Banas, **Tonk**): drinking water for Jaipur and Ajmer. Triveni at **Bigod (Bhilwara)**: Banas + Berach + Menali.",
    "Banganga ('Arjun ki Ganga'): rises at Bairath (Jaipur region); Jamwa Ramgarh dam; reaches the Yamuna.",
    "★ **Mahi**: rises at Mehad lake (Dhar, MP), enters at Banswara, **crosses the Tropic of Cancer twice**, ends in the **Gulf of Khambhat**. Called **'Kanthal ki Ganga', 'Vagad ki Ganga'**, 'Swarnarekha of the south'.",
    "★ **Mahi Bajaj Sagar dam: Banswara**. **Beneshwar Dham** (Dungarpur): confluence of **Som, Mahi and Jakham**; tribal fair on Magh Purnima."
   ]
  ],
  [
   "Rajasthan GK",
   "Luni and western rivers",
   [
    "★ **Luni**: rises in the **Naga hills near Pushkar (Ajmer)**; flows through Nagaur, Jodhpur, Balotra/Barmer, Jalore into the **Rann of Kutch** (≈ 495 km).",
    "★ Water **sweet up to Balotra, salty after it**. Kalidasa called it **Antahsalila**; also 'Lavanavari'. Only right-bank tributary: **Jojari**; left-bank: Jawai, Sukri, Bandi, Mithri, Khari, Sagi.",
    "Berach rises in the Gogunda hills (Udaipur); Kothari has the Meja dam (Bhilwara); Jakham dam is in Pratapgarh. Largest catchment: Chambal overall, Banas within the state. Jojari and Bandi are badly polluted by textile units (Jodhpur, Pali).",
    "★ **PKC–ERCP / Ram Jal Setu** link (Parbati–Kalisindh–Chambal + Eastern Rajasthan Canal), with MP: foundation by the PM on 17 December 2024 (Day 8).",
    "★ **Jawai dam (Pali)**: 'Amrit Sarovar of Marwar', biggest dam of western Rajasthan.",
    "★ **Sabarmati** rises in the Aravalli of **Udaipur** and flows past Ahmedabad (Gujarat). West Banas rises near Sirohi."
   ]
  ],
  [
   "Rajasthan GK",
   "Questions likely in the exam",
   [
    "Q. Only perennial river of Rajasthan? → **Chambal**",
    "Q. Chambal rises at? → **Janapav hills, Mhow (MP)**",
    "Q. Longest river wholly within Rajasthan? → **Banas**",
    "Q. 'Van ki Asha' is? → **Banas**",
    "Q. Bisalpur dam is on which river and district? → **Banas, Tonk**",
    "Q. River crossing the Tropic of Cancer twice? → **Mahi**",
    "Q. Beneshwar is the confluence of? → **Som, Mahi, Jakham**",
    "Q. Luni ends in? → **Rann of Kutch**; salty after → **Balotra**",
    "Q. 'Amrit Sarovar of Marwar'? → **Jawai dam (Pali)**",
    "Q. Ghaggar is identified with? → **Saraswati**",
    "Q. Chuliya waterfall is on? → **Chambal**",
    "Q. Sabarmati rises in which district? → **Udaipur**"
   ]
  ]
 ]
});
