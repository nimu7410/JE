N(8, {
 "t": "Measurements I: Errors & Indicating Instruments",
 "b": "Rajasthan: Irrigation & Water Projects",
 "mock": 8,
 "asked": [
  "Measurements is one of the most-asked Part A topics in previous Rajasthan JEn papers (≈ 12 each in 2011 and 2013 as per paper analysis)",
  "SSC JE every year: PMMC vs MI, shunt and multiplier, voltmeter Ω/V, megger, % error at part scale, transfer instrument, damping methods, what each meter reads on DC + AC",
  "Rajasthan GK: Indira Gandhi Canal (source, founder, renaming), Bhakra share, Narmada sprinkler rule"
 ],
 "likely": [
  "Shunt/multiplier numerical",
  "Limiting error at a reading below full scale",
  "PMMC vs MI reading of `10 + 10√2 sin ωt`",
  "IGNP dates and lift canals; Ram Jal Setu (PKC–ERCP); Yamuna water MoU"
 ],
 "s": [
  [
   "Measurements",
   "Accuracy and errors",
   [
    "★ **Accuracy**: closeness to the true value. **Precision**: closeness of repeated readings. **Resolution**: smallest change detected. **Sensitivity**: output per unit input.",
    "★ Static error = measured − true. **Static correction = true − measured** (reads 102, true 100 ⇒ correction −2 V).",
    "★ Limiting error is given **on full scale**: 0–150 V, ±1 % FS reading 75 V ⇒ ±1.5 V ⇒ **±2 %** of reading. Read near full scale for best accuracy.",
    "★ Error in a result: product/quotient ⇒ **add % errors**; power n ⇒ **n × % error**. `P = I²R` with ±1 % I and ±2 % R ⇒ **±4 %**. Sum/difference ⇒ add absolute errors (difference of close values ⇒ big % error).",
    "Probable error = 0.6745σ (σ = standard deviation).",
    "Gross (human), **systematic** (instrumental, environmental, observational — e.g. parallax), random (reduce by averaging).",
    "Absolute instruments (tangent galvanometer, Rayleigh current balance) need no calibration. Standards: international → primary (NPL) → secondary → working."
   ]
  ],
  [
   "Measurements",
   "Torques and damping",
   [
    "Three torques: **deflecting, controlling, damping**.",
    "★ Control: **spring** (most common, `T ∝ θ`, uniform scale for PMMC) or gravity (`T ∝ sin θ`, must be vertical).",
    "★ Damping: **eddy current** (PMMC, Al former), **air friction** (moving iron, dynamometer — their weak field would be upset by a damping magnet), fluid friction (electrostatic). Slightly under-damped is ideal; over-damped is sluggish.",
    "Indicating (ammeter), recording (chart recorder), integrating (energy meter)."
   ]
  ],
  [
   "Measurements",
   "Instrument types",
   [
    {
     "fig": "<svg viewBox=\"0 0 700 200\" width=\"700\"><path class=\"fr\" d=\"M40 40 L120 40 L120 70 Q100 100 120 130 L120 160 L40 160 Z\"/><text x=\"70\" y=\"104\" text-anchor=\"middle\" class=\"b\">N</text><path class=\"fa\" d=\"M300 40 L220 40 L220 70 Q240 100 220 130 L220 160 L300 160 Z\"/><text x=\"270\" y=\"104\" text-anchor=\"middle\" class=\"b\">S</text><circle class=\"fp\" cx=\"170\" cy=\"100\" r=\"28\"/><text x=\"170\" y=\"104\" text-anchor=\"middle\" class=\"m\">iron core</text><rect class=\"sa\" x=\"136\" y=\"62\" width=\"68\" height=\"76\" rx=\"4\"/><text x=\"170\" y=\"182\" text-anchor=\"middle\" class=\"m\">coil on Al former</text><path class=\"s\" d=\"M170 62 L170 20\"/><path class=\"fi\" d=\"M165 26 L170 14 L175 26Z\"/><text x=\"180\" y=\"22\" class=\"m\">pointer</text><text x=\"330\" y=\"44\">deflecting torque T = NBAI ∝ I</text><text x=\"330\" y=\"68\">control: spiral springs (T ∝ θ)</text><text x=\"330\" y=\"92\">damping: eddy currents in Al former</text><text x=\"330\" y=\"116\" class=\"ac\">⇒ uniform scale, DC only, reads average</text><text x=\"330\" y=\"140\" class=\"m\">on AC: reads zero (pointer only vibrates)</text><text x=\"330\" y=\"164\" class=\"m\">most accurate and sensitive, low power</text></svg>",
     "cap": "Permanent-magnet moving-coil (PMMC) instrument."
    },
    [
     "Type",
     "Use",
     "Reads",
     "Scale",
     "Damping"
    ],
    [
     "PMMC",
     "**DC only**",
     "average",
     "**uniform**",
     "eddy current"
    ],
    [
     "Moving iron",
     "AC and DC",
     "**RMS** (T ∝ I²)",
     "non-uniform, cramped at start",
     "air friction"
    ],
    [
     "Electrodynamometer",
     "AC and DC (**transfer**)",
     "RMS",
     "non-uniform (wattmeter uniform)",
     "air friction"
    ],
    [
     "Electrostatic",
     "AC/DC, **high voltage**",
     "RMS (T ∝ V²)",
     "non-uniform",
     "fluid/air"
    ],
    [
     "Induction",
     "**AC only**",
     "—",
     "—",
     "eddy current"
    ],
    [
     "Thermocouple",
     "AC (**RF**) and DC",
     "RMS",
     "square law",
     "—"
    ],
    [
     "Rectifier type",
     "AC",
     "average × 1.11 (full-wave, sine-calibrated)",
     "nearly uniform",
     "eddy current"
    ],
    "★ Remember: PMMC – DC, uniform, eddy damping; MI – AC/DC, RMS, air damping; dynamometer – transfer; electrostatic – high V; induction – AC only; thermocouple – RF.",
    "Moving iron types: attraction and repulsion (radial or co-axial vanes). Hot-wire instruments (old) also read RMS.",
    "★ MI torque `T = ½I² dL/dθ`. Electrostatic `T = ½V² dC/dθ` (negligible power).",
    "★ **Electrodynamometer = transfer instrument** (calibrate on DC, use on AC).",
    "★ On a mixed wave `i = 10 + 10√2 sin ωt`: **PMMC reads 10 A** (average), **MI/dynamometer read √(10² + 10²) = 14.14 A** (RMS).",
    "★ Half-wave rectified sine of peak V_m: PMMC reads **V_m/π** (100 V peak ⇒ 31.8 V); MI reads V_m/2.",
    "! Rectifier voltmeters are scaled for sine (form factor 1.11); they read wrong on square or distorted waves.",
    "Errors: PMMC — magnet/spring ageing, temperature (fixed by a **manganin swamping resistance** in series). MI — hysteresis, stray fields, frequency (corrected by a capacitor across the series resistance).",
    "Figure of merit of an indicating instrument: torque/weight ratio (higher = better). True-RMS meters are needed for distorted waves."
   ]
  ],
  [
   "Measurements",
   "Range extension",
   [
    {
     "fig": "<svg viewBox=\"0 0 640 190\" width=\"640\"><text x=\"150\" y=\"18\" text-anchor=\"middle\" class=\"b\">Ammeter: shunt in parallel</text><path class=\"s\" d=\"M30 80 L90 80 M210 80 L270 80 M90 80 L90 130 L133 130 M167 130 L210 130 L210 80 M90 80 L134 80 M166 80 L210 80\"/><circle class=\"fs\" cx=\"150\" cy=\"80\" r=\"16\"/><text x=\"150\" y=\"85\" text-anchor=\"middle\" class=\"b\">G</text><rect class=\"fp\" x=\"133.0\" y=\"124.0\" width=\"34\" height=\"12\" rx=\"2\"/><text x=\"150\" y=\"152\" text-anchor=\"middle\">R_sh</text><text x=\"150\" y=\"178\" text-anchor=\"middle\" class=\"ac\">R_sh = R_m/(m − 1), m = I/I_m</text><text x=\"470\" y=\"18\" text-anchor=\"middle\" class=\"b\">Voltmeter: multiplier in series</text><path class=\"s\" d=\"M350 80 L390 80 M424 80 L454 80 M486 80 L560 80\"/><rect class=\"fp\" x=\"390.0\" y=\"74.0\" width=\"34\" height=\"12\" rx=\"2\"/><text x=\"407\" y=\"66\" text-anchor=\"middle\">R_se</text><circle class=\"fs\" cx=\"470\" cy=\"80\" r=\"16\"/><text x=\"470\" y=\"85\" text-anchor=\"middle\" class=\"b\">G</text><text x=\"470\" y=\"178\" text-anchor=\"middle\" class=\"ac\">R_se = R_m(m − 1) = V/I_m − R_m</text><text x=\"470\" y=\"130\" text-anchor=\"middle\" class=\"m\">sensitivity (Ω/V) = 1/I_fs</text></svg>",
     "cap": "Shunt for an ammeter; multiplier for a voltmeter."
    },
    "★ 10 Ω, 10 mA meter → 0–1 A: m = 100 ⇒ **R_sh = 0.101 Ω**. 1 mA, 100 Ω → 0–100 V: **R_se = 99.9 kΩ**.",
    "★ **Sensitivity** 50 μA ⇒ **20 kΩ/V**. Input resistance = sensitivity × range (50 μA meter on 10 V range ⇒ 200 kΩ).",
    "★ **Loading effect**: two 100 kΩ in series on 100 V; a 10 kΩ/V meter on its 100 V range (1 MΩ) across one reads **47.6 V**, not 50 V.",
    "★ Ideal ammeter: **zero** resistance (series). Ideal voltmeter: **infinite** resistance (parallel).",
    "Ayrton (universal) shunt: one tapped shunt for many ranges, avoids an open meter while switching. Shunts: manganin, four-terminal.",
    "Ammeter–voltmeter method: voltmeter directly across the load for **low** R; ammeter in series with load (voltmeter across both) for **high** R."
   ]
  ],
  [
   "Measurements",
   "Resistance and insulation testing",
   [
    "★ **Megger**: **insulation resistance**. Hand/motor DC generator (500 V – 5 kV) with a **crossed-coil ratiometer** — no control spring, so the pointer rests anywhere when idle. Guard terminal removes surface leakage. Test voltage: 500 V–1 kV for LT, 2.5–5 kV for HT. Rule of thumb: IR ≥ 1 MΩ per kV. Polarisation index = IR(10 min)/IR(1 min) ≥ 2.",
    "★ **Series ohmmeter**: zero ohm at **full-scale** (right end); needs zero adjustment. Shunt ohmmeter: for low R.",
    {
     "fig": "<svg viewBox=\"0 0 620 170\" width=\"620\"><path class=\"s\" d=\"M20 110 L600 110\"/><text x=\"590\" y=\"130\" text-anchor=\"end\" class=\"m\">ground</text><path class=\"s\" d=\"M60 60 L60 150 M330 90 L330 140 M540 90 L540 140\"/><text x=\"60\" y=\"52\" text-anchor=\"middle\" class=\"b\">E</text><text x=\"30\" y=\"166\" class=\"m\">electrode under test</text><text x=\"330\" y=\"82\" text-anchor=\"middle\" class=\"b\">P</text><text x=\"330\" y=\"160\" text-anchor=\"middle\" class=\"m\">potential spike</text><text x=\"540\" y=\"82\" text-anchor=\"middle\" class=\"b\">C</text><text x=\"540\" y=\"160\" text-anchor=\"middle\" class=\"m\">current spike</text><path class=\"sa d\" d=\"M60 30 L540 30\"/><text x=\"300\" y=\"24\" text-anchor=\"middle\" class=\"ac\">EP ≈ 62 % of EC</text><rect class=\"fs\" x=\"250\" y=\"40\" width=\"130\" height=\"28\" rx=\"4\"/><text x=\"315\" y=\"58\" text-anchor=\"middle\">earth tester</text></svg>",
     "cap": "Fall-of-potential test for earth resistance."
    },
    "★ Earth resistance: **earth tester, fall-of-potential method** (P at ≈ 62 % of E–C). Soil resistivity: **Wenner four-electrode** method, `ρ = 2πaR`.",
    "Ranges: low (< 1 Ω): Kelvin double bridge; medium: Wheatstone; high (> 100 kΩ): megger, loss-of-charge (Day 11)."
   ]
  ],
  [
   "Measurements",
   "Galvanometers, digital and clamp meters",
   [
    "★ **Ballistic galvanometer**: measures **charge**. **Fluxmeter**: ballistic galvanometer with **no control torque and heavy damping** — measures flux. Vibration galvanometer: AC null detector.",
    "★ **3½-digit DMM**: max count **1999** (4½-digit: 19999); resolution on 2 V range = **1 mV**. Dual-slope integrating ADC: good **noise rejection**.",
    "★ **Clamp meter (tong tester)**: AC current **without breaking the circuit** (CT principle); Hall-effect clamps read DC too.",
    "★ DC potentiometer: **null method, draws no current at balance** ⇒ most accurate DC voltage measurement (details Day 11)."
   ]
  ],
  [
   "Measurements",
   "Questions likely in the exam",
   [
    "Q. Closeness of a reading to the true value? → **accuracy**",
    "Q. Reads 102 V, true 100 V. Static correction? → **−2 V**",
    "Q. 0–150 V meter, ±1 % FS, reads 75 V. Limiting error? → **±2 %**",
    "Q. P = I²R with ±1 % in I and ±2 % in R. Error in P? → **±4 %**",
    "Q. PMMC can measure? → **DC only**",
    "Q. Scale of a moving-iron instrument? → **non-uniform, cramped at the lower end**",
    "Q. Damping in PMMC? → **eddy currents in the aluminium former**",
    "Q. Shunt to make a 10 Ω, 10 mA meter read 1 A? → **0.101 Ω**",
    "Q. Multiplier for a 1 mA, 100 Ω meter to read 100 V? → **99.9 kΩ**",
    "Q. Sensitivity of a 50 μA movement? → **20 kΩ/V**",
    "Q. Transfer instrument? → **electrodynamometer**",
    "Q. Instrument for RF current? → **thermocouple ammeter**",
    "Q. Instrument working only on AC? → **induction type**",
    "Q. Megger measures? → **insulation resistance**",
    "Q. Max count of a 3½-digit DMM? → **1999**",
    "Q. Ballistic galvanometer measures? → **charge**",
    "Q. `i = 5 + 5√2 sin ωt`. Moving-iron reading? → **7.07 A**",
    "Q. Earth resistance is measured by? → **fall-of-potential method**"
   ]
  ],
  [
   "Rajasthan GK",
   "Indira Gandhi Canal (IGNP)",
   [
    {
     "fig": "<svg viewBox=\"0 0 640 360\" width=\"640\"><g transform=\"translate(110,14)\"><path class=\"fp\" d=\"M215 40 L330 95 L395 175 L300 290 L235 255 L95 190 L60 140 Z\"/><circle class=\"fa\" cx=\"250\" cy=\"2\" r=\"6\"/><text x=\"262\" y=\"6\" class=\"b\">Harike barrage (Sutlej + Beas)</text><path class=\"sa\" d=\"M250 2 L215 40\" stroke-width=\"3\"/><text x=\"240\" y=\"30\" class=\"m\">feeder</text><circle class=\"fa\" cx=\"215\" cy=\"42\" r=\"5\"/><text x=\"208\" y=\"38\" text-anchor=\"end\" class=\"m\">Masitanwali head (Hanumangarh)</text><path class=\"sa\" d=\"M215 42 Q170 80 150 110 Q120 140 110 170\" stroke-width=\"3\"/><circle class=\"fr\" cx=\"110\" cy=\"170\" r=\"6\"/><text x=\"102\" y=\"190\" text-anchor=\"end\" class=\"b\">Mohangarh (Jaisalmer)</text><text x=\"102\" y=\"206\" text-anchor=\"end\" class=\"m\">tail of main canal</text><path class=\"sg\" d=\"M190 70 L255 95\"/><text x=\"260\" y=\"98\" class=\"m\">Kumbharam Arya lift (longest)</text><path class=\"sg\" d=\"M165 95 L230 125\"/><text x=\"235\" y=\"128\" class=\"m\">Kanwar Sain lift (first)</text></g><text x=\"320\" y=\"330\" text-anchor=\"middle\" class=\"m\">Feeder ≈ 204 km + main canal ≈ 445 km ≈ 649 km · water stored at Pong dam (Beas)</text><text x=\"320\" y=\"350\" text-anchor=\"middle\" class=\"m\">schematic, not to scale</text></svg>",
     "cap": "Route of the Indira Gandhi Canal."
    },
    "★ Water from **Harike barrage** (Sutlej–Beas confluence, Punjab); storage at **Pong dam (Beas)**. Called the 'lifeline of Rajasthan'.",
    "★ Idea: engineer **Kanwar Sain** (1948). Foundation **31 March 1958** by **Govind Ballabh Pant** (Union Home Minister). First water 11 October 1961. Renamed **Indira Gandhi Canal on 2 November 1984**.",
    "★ Feeder ≈ 204 km (mostly in Punjab and Haryana) to Masitanwali (Hanumangarh); main canal ≈ 445 km to its tail at **Mohangarh (Jaisalmer)**.",
    "★ 7 lift canals: **Kanwar Sain (first)** and **Chaudhary Kumbharam Arya (longest)**, plus Pannalal Barupal, Veer Tejaji, Dr Karni Singh, Guru Jambheshwar, Jai Narayan Vyas.",
    "Districts served (old map, 9): Sri Ganganagar, Hanumangarh, Bikaner, Churu, Jhunjhunu, Jaisalmer, Barmer, Jodhpur, Nagaur. Problems: waterlogging, salinity, seepage."
   ]
  ],
  [
   "Rajasthan GK",
   "Other projects and schemes",
   [
    [
     "Project",
     "Partner / place",
     "Key fact"
    ],
    [
     "**Gang Canal**",
     "Sutlej at Hussainiwala",
     "**Maharaja Ganga Singh**, opened **26 Oct 1927** (Lord Irwin); first major canal"
    ],
    [
     "**Bhakra–Nangal**",
     "Punjab, Haryana, Rajasthan",
     "Rajasthan share **15.22 %**; Sutlej (Himachal)"
    ],
    [
     "**Chambal valley**",
     "**Madhya Pradesh** (50:50)",
     "Gandhi Sagar (MP), Rana Pratap Sagar, Jawahar Sagar, Kota barrage"
    ],
    [
     "**Mahi Bajaj Sagar**",
     "**Gujarat** (Raj 45 : Guj 55)",
     "Banswara; 140 MW"
    ],
    [
     "**Narmada canal**",
     "Gujarat (Sardar Sarovar)",
     "enters at Seelu (Jalore); **sprinkler irrigation compulsory**; Rajasthan share 0.5 MAF"
    ],
    [
     "Jakham",
     "Pratapgarh",
     "highest dam of Rajasthan (≈ 81 m)"
    ],
    [
     "Panchana",
     "Karauli",
     "earthen dam built without cement"
    ],
    [
     "Gurgaon canal",
     "Bharatpur–Deeg",
     "Yamuna water"
    ],
    [
     "Bisalpur",
     "Tonk (Banas)",
     "drinking water for Jaipur, Ajmer, Tonk"
    ],
    [
     "Isarda",
     "Sawai Madhopur–Tonk (Banas)",
     "drinking water for Dausa, Sawai Madhopur"
    ],
    [
     "Jawai",
     "Pali",
     "'Amrit Sarovar of Marwar'"
    ],
    [
     "Sidhmukh–Nohar",
     "Hanumangarh",
     "Ravi–Beas surplus water"
    ],
    "★ Remember: Gang canal 1927 (Ganga Singh); Bhakra share 15.22 %; Chambal with MP; Mahi with Gujarat (45:55); Narmada — sprinklers compulsory; Pong dam = Maharana Pratap Sagar (Beas).",
    "★ Main source of irrigation: **wells and tube wells** (about two-thirds). Largest canal-irrigated district: **Sri Ganganagar**; most tanks: **Bhilwara** (largest tank-irrigated area recently: Pali).",
    "★ **Mukhyamantri Jal Swavlamban Abhiyan**: started **27 January 2016**; MJSA 2.0 announced in the 2024 budget. Atal Bhujal Yojana for groundwater.",
    "★ **PKC–ERCP / Ram Jal Setu Link Project**: Parbati–Kalisindh–Chambal link + Eastern Rajasthan Canal, **with MP**; foundation by the PM on **17 December 2024** (Jaipur); drinking and irrigation water for eastern Rajasthan. Navnera barrage (Kalisindh, Kota) is a key part.",
    "★ **Yamuna water**: Rajasthan–Haryana MoU (February 2024); implementation agreement **29 June 2026** — ≈ 580 MCM of monsoon water by three underground pipelines from Hathnikund to **Sikar, Churu, Jhunjhunu**.",
    "Rajasthan's power share from BBMB: Pong 58.5 %, Dehar 20 %, Bhakra 15.22 %. Chambal hydro: Gandhi Sagar 115 + Rana Pratap Sagar 172 + Jawahar Sagar 99 = 386 MW."
   ]
  ],
  [
   "Rajasthan GK",
   "Questions likely in the exam",
   [
    "Q. Indira Gandhi Canal draws water from? → **Harike barrage (Sutlej–Beas)**",
    "Q. Foundation stone of the Rajasthan Canal (31 Mar 1958) by? → **Govind Ballabh Pant**",
    "Q. Who first proposed the canal? → **Kanwar Sain**",
    "Q. Renamed Indira Gandhi Canal on? → **2 November 1984**",
    "Q. Tail of the main canal? → **Mohangarh (Jaisalmer)**",
    "Q. Longest lift canal? → **Chaudhary Kumbharam Arya**",
    "Q. Gang Canal (1927) was built by? → **Maharaja Ganga Singh**",
    "Q. Rajasthan's share in Bhakra–Nangal? → **15.22 %**",
    "Q. Mahi Bajaj Sagar is a joint project with? → **Gujarat**",
    "Q. Irrigation method compulsory under the Narmada canal? → **sprinkler**",
    "Q. Main source of irrigation? → **wells and tube wells**",
    "Q. District with the most tanks (traditional answer)? → **Bhilwara**",
    "Q. PKC–ERCP is joint with? → **Madhya Pradesh**"
   ]
  ]
 ]
});
