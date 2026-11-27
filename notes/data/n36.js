N(36, {
 "t": "Analog Electronics II: Amplifiers, Op-amps & Oscillators",
 "b": "Rajasthan: Language, Dialects & Literature",
 "mock": 36,
 "asked": [
  "Analog electronics: 7 (2011) + 8 (2013) questions (Rajasthan JEn); amplifiers and op-amps are regular",
  "SSC JE: inverting/non-inverting gain, virtual ground, CMRR, slew rate, integrator/differentiator, Barkhausen criterion, oscillator types and frequencies, multistage gain in dB, power-amplifier classes and efficiency, negative feedback effects",
  "Rajasthan GK: 'Chetavani ra Chungatya' (2013), Dingal–Pingal, Prithviraj Raso, dialects"
 ],
 "likely": [
  "Op-amp gain numerical (inverting / non-inverting / summing)",
  "Frequency of RC phase-shift or Wien-bridge oscillator",
  "Class B efficiency 78.5 %; class C for tuned RF",
  "Dialect ↔ region (Marwari, Dhundhari, Mewati, Wagdi, Hadoti, Mewari); famous works and authors"
 ],
 "s": [
  [
   "Analog Electronics",
   "Amplifiers and feedback",
   [
    "★ Gain in dB: voltage `20 log(A)`; multistage gain = product of gains = sum of dB values (10 × 100 = 1000 = 60 dB).",
    "★ Coupling: RC (audio, most common), transformer (impedance matching), direct (DC/very low frequency — op-amps). Darlington pair: β ≈ β₁β₂, very high input impedance.",
    "★ **Negative feedback**: gain falls (`A_f = A/(1 + Aβ)`) but **bandwidth, stability, linearity rise; distortion and noise fall**. Gain × bandwidth stays ≈ constant. A = 1000, β = 0.01 ⇒ `A_f = 1000/11` = **90.9**.",
    [
     "Topology",
     "Input impedance",
     "Output impedance"
    ],
    [
     "Voltage series",
     "increases",
     "decreases"
    ],
    [
     "Voltage shunt",
     "decreases",
     "decreases"
    ],
    [
     "Current series",
     "increases",
     "increases"
    ],
    [
     "Current shunt",
     "decreases",
     "increases"
    ],
    "★ Half-power (−3 dB) frequencies f_L and f_H; **BW = f_H − f_L**.",
    [
     "Power amplifier class",
     "Conduction angle",
     "Max efficiency",
     "Note"
    ],
    [
     "A",
     "360°",
     "25 % (50 % transformer-coupled)",
     "least distortion"
    ],
    [
     "**B** (push–pull)",
     "180°",
     "**78.5 %**",
     "crossover distortion"
    ],
    [
     "AB",
     "180–360°",
     "between",
     "greatly reduces crossover distortion"
    ],
    [
     "**C**",
     "< 180°",
     "highest (→ 100 % ideally)",
     "**tuned RF amplifiers**"
    ]
   ]
  ],
  [
   "Analog Electronics",
   "Operational amplifier",
   [
    {
     "fig": "<svg viewBox=\"0 0 820 240\" width=\"820\"><text x=\"160\" y=\"18\" text-anchor=\"middle\" class=\"b\">Inverting</text><path class=\"fs\" d=\"M150 80 L150 160 L220 120 Z\"/><text x=\"158\" y=\"104\" class=\"b\">−</text><text x=\"158\" y=\"144\" class=\"b\">+</text><path class=\"s\" d=\"M30 96 L70 96 M110 96 L150 96 M130 96 L130 54 L170 54 M210 54 L240 54 L240 120 M220 120 L270 120 M150 144 L130 144 L130 168\"/><rect class=\"fp\" x=\"70.0\" y=\"90.0\" width=\"40\" height=\"12\" rx=\"2\"/><text x=\"90\" y=\"84\" text-anchor=\"middle\">R₁</text><rect class=\"fp\" x=\"170.0\" y=\"48.0\" width=\"40\" height=\"12\" rx=\"2\"/><text x=\"190\" y=\"42\" text-anchor=\"middle\">R_f</text><text x=\"26\" y=\"100\" text-anchor=\"end\" class=\"m\">V_in</text><text x=\"274\" y=\"124\" class=\"m\">V_out</text><text x=\"130\" y=\"182\" text-anchor=\"middle\" class=\"m\">ground</text><text x=\"160\" y=\"214\" text-anchor=\"middle\" class=\"ac b\">A = −R_f/R₁</text><text x=\"470\" y=\"18\" text-anchor=\"middle\" class=\"b\">Non-inverting</text><path class=\"fs\" d=\"M450 80 L450 160 L520 120 Z\"/><text x=\"458\" y=\"104\" class=\"b\">−</text><text x=\"458\" y=\"144\" class=\"b\">+</text><path class=\"s\" d=\"M340 144 L450 144 M410 96 L450 96 M410 96 L410 54 L450 54 M490 54 L540 54 L540 120 M520 120 L570 120 M410 96 L390 96 M350 96 L340 96 L340 116\"/><rect class=\"fp\" x=\"450.0\" y=\"48.0\" width=\"40\" height=\"12\" rx=\"2\"/><text x=\"470\" y=\"42\" text-anchor=\"middle\">R_f</text><rect class=\"fp\" x=\"352.0\" y=\"90.0\" width=\"36\" height=\"12\" rx=\"2\"/><text x=\"370\" y=\"84\" text-anchor=\"middle\">R₁</text><text x=\"340\" y=\"128\" text-anchor=\"middle\" class=\"m\">ground</text><text x=\"336\" y=\"160\" text-anchor=\"end\" class=\"m\">V_in</text><text x=\"574\" y=\"124\" class=\"m\">V_out</text><text x=\"470\" y=\"214\" text-anchor=\"middle\" class=\"ac b\">A = 1 + R_f/R₁</text><text x=\"640\" y=\"60\" class=\"b\">Ideal op-amp</text><text x=\"640\" y=\"82\" class=\"m\">A_OL = ∞, R_in = ∞</text><text x=\"640\" y=\"100\" class=\"m\">R_out = 0, BW = ∞</text><text x=\"640\" y=\"118\" class=\"m\">virtual short: V₊ = V₋</text><text x=\"640\" y=\"136\" class=\"m\">no input current</text><text x=\"640\" y=\"160\" class=\"m\">voltage follower:</text><text x=\"640\" y=\"176\" class=\"m\">A = 1 (buffer)</text></svg>",
     "cap": "Basic op-amp amplifiers."
    },
    "★ Inverting: R₁ = 1 kΩ, R_f = 10 kΩ ⇒ A = **−10**. Non-inverting same resistors ⇒ **11**. **Virtual ground** at the inverting input of an inverting amplifier.",
    "★ Summing (inverting): `V_o = −R_f(V₁/R₁ + V₂/R₂ + …)`. Difference amplifier: `V_o = (R_f/R₁)(V₂ − V₁)` with matched resistors.",
    "★ Input resistance: inverting amplifier ≈ **R₁**, non-inverting ≈ **∞**. **741 pins**: 2 (−), 3 (+), 6 output, 7 +V, 4 −V, 1 and 5 offset null. 555 thresholds **V_CC/3 and 2V_CC/3**; astable duty = (R_A + R_B)/(R_A + 2R_B) > 50 %.",
    "★ **Integrator**: capacitor in feedback, `V_o = −(1/RC)∫V_in dt` (zero-mean square wave in ⇒ triangular out). **Differentiator**: capacitor at input, `V_o = −RC dV_in/dt`.",
    "★ **CMRR = A_d/A_cm** (ideal ∞; in dB 20 log). **Slew rate** = max dV_o/dt (741: 0.5 V/μs); full-power bandwidth `f_max = SR/(2πV_m)` (0.5 V/μs, 10 V peak ⇒ **7.96 kHz**). CMRR 10⁵ = **100 dB**.",
    "★ 741 data: open-loop gain ≈ 2 × 10⁵, input R ≈ 2 MΩ, output R ≈ 75 Ω, unity-gain bandwidth ≈ 1 MHz ⇒ **GBW constant**: closed-loop gain 100 ⇒ BW = **10 kHz**. Summing: −(2 V + 3 V) with equal resistors ⇒ **−5 V**.",
    "Comparator (open loop, output saturates); Schmitt trigger (positive feedback, hysteresis); precision rectifier; log/antilog amplifiers; 555 timer (astable `f = 1.44/((R_A + 2R_B)C)`, monostable `T = 1.1RC`). R_A = 1 k, R_B = 10 k, C = 10 nF ⇒ **6.9 kHz**; monostable 10 k, 10 μF ⇒ **0.11 s**.",
    "Emitter follower: **0° phase shift**. **Differential amplifier** amplifies the difference of two inputs and rejects the common signal (op-amp input stage)."
   ]
  ],
  [
   "Analog Electronics",
   "Oscillators",
   [
    "★ **Barkhausen criterion**: loop gain `|Aβ| = 1` and total phase shift **0° (360°)**. Oscillators use **positive feedback**; start-up needs |Aβ| slightly > 1.",
    [
     "Oscillator",
     "Frequency",
     "Range / note"
    ],
    [
     "**RC phase-shift**",
     "`f = 1/(2πRC√6)`",
     "3 RC sections give 180°; transistor/op-amp gives 180°; needs gain ≥ 29"
    ],
    [
     "**Wien bridge**",
     "`f = 1/(2πRC)`",
     "audio range; non-inverting gain 3"
    ],
    [
     "Hartley",
     "`f = 1/(2π√((L₁ + L₂ + 2M)C))`",
     "tapped inductor; RF"
    ],
    [
     "Colpitts",
     "`f = 1/(2π√(L C_eq))`, C_eq = C₁C₂/(C₁ + C₂)",
     "tapped capacitor; RF"
    ],
    [
     "**Crystal**",
     "series/parallel resonance of quartz",
     "**most stable** (high Q)"
    ],
    "Relaxation oscillators (UJT, 555, multivibrators) give non-sinusoidal (square/sawtooth) outputs. Astable: free-running; monostable: one shot; bistable: flip-flop."
   ]
  ],
  [
   "Analog Electronics",
   "Questions likely in the exam",
   [
    "Q. Gain of 10 followed by 100. Total in dB? → **60 dB**",
    "Q. Negative feedback increases? → **bandwidth (and stability)**",
    "Q. Voltage-series feedback makes input impedance? → **higher**",
    "Q. Maximum efficiency of class B? → **78.5 %**",
    "Q. Class used in tuned RF amplifiers? → **class C**",
    "Q. Crossover distortion occurs in? → **class B**",
    "Q. Inverting amplifier R₁ 1 kΩ, R_f 10 kΩ. Gain? → **−10**",
    "Q. Non-inverting with the same resistors? → **11**",
    "Q. Voltage follower gain? → **1**",
    "Q. Square wave into an integrator gives? → **triangular wave**",
    "Q. CMRR = ? → **differential gain ÷ common-mode gain**",
    "Q. Slew rate of a 741? → **≈ 0.5 V/μs**",
    "Q. Barkhausen phase condition? → **0° (or 360°) loop phase**",
    "Q. Minimum gain for an RC phase-shift oscillator? → **29**",
    "Q. Wien-bridge frequency with R = 10 kΩ, C = 0.01 μF? → **≈ 1.59 kHz**",
    "Q. Most frequency-stable oscillator? → **crystal**",
    "Q. Oscillator with a tapped capacitor? → **Colpitts**",
    "Q. Darlington pair current gain? → **≈ β₁β₂**",
    "Q. GBW 1 MHz, closed-loop gain 100. Bandwidth? → **10 kHz**",
    "Q. A = 1000, β = 0.01. Closed-loop gain? → **≈ 90.9**",
    "Q. Slew rate 0.5 V/μs, 10 V peak output. Max frequency? → **≈ 7.96 kHz**",
    "Q. 555 monostable R = 10 kΩ, C = 10 μF. Pulse width? → **0.11 s**"
   ]
  ],
  [
   "Rajasthan GK",
   "Language and dialects",
   [
    "★ Rajasthani grew from **Gurjar Apabhramsha**. Script: Devanagari (old **Mudiya / Mahajani** script for accounts). Rajasthani is not in the Eighth Schedule (demand pending); **Rajasthani Bhasha, Sahitya evam Sanskriti Akademi — Bikaner** (Rajasthani language); ! **Rajasthan Sahitya Akademi — Udaipur** (Hindi).",
    "★ First use of the name 'Rajasthani' for the language: **George Grierson** (Linguistic Survey of India). Udyotan Suri's *Kuvalayamala* (778) names 'Maru bhasha'.",
    [
     "Dialect",
     "Region"
    ],
    [
     "**Marwari**",
     "Jodhpur, Bikaner, Jaisalmer, Barmer (most widely spoken; literary form **Dingal**)"
    ],
    [
     "**Dhundhari** (Jaipuri)",
     "Jaipur, Dausa, Tonk"
    ],
    [
     "**Mewati**",
     "Alwar, Bharatpur"
    ],
    [
     "**Mewari**",
     "Udaipur, Chittorgarh, Rajsamand"
    ],
    [
     "**Wagdi**",
     "Dungarpur, Banswara (Bhil influence)"
    ],
    [
     "**Hadoti**",
     "Kota, Bundi, Baran, Jhalawar"
    ],
    [
     "Shekhawati",
     "Jhunjhunu, Sikar, Churu"
    ],
    [
     "**Bagri**",
     "**Sri Ganganagar, Hanumangarh** (north)"
    ],
    [
     "Malvi",
     "Jhalawar, Pratapgarh borders"
    ],
    [
     "Ahirwati (Rathi)",
     "Kotputli–Behror–Alwar north"
    ],
    "★ **Dingal**: western Rajasthani literary style of Charans (heroic poetry). **Pingal**: Brajbhasha-influenced style of Bhats (eastern)."
   ]
  ],
  [
   "Rajasthan GK",
   "Literature",
   [
    [
     "Work",
     "Author"
    ],
    [
     "*Prithviraj Raso*",
     "Chand Bardai"
    ],
    [
     "*Prithviraj Vijay* (Sanskrit)",
     "Jayanak"
    ],
    [
     "*Hammir Mahakavya*",
     "Nayachandra Suri"
    ],
    [
     "*Kanhadade Prabandh*",
     "Padmanabh"
    ],
    [
     "*Veli Krisan Rukmani ri*",
     "Prithviraj Rathore (Bikaner)"
    ],
    [
     "*Bhasha Bhushan*",
     "Jaswant Singh I"
    ],
    [
     "*Vansh Bhaskar*",
     "Suryamal Mishran (Bundi)"
    ],
    [
     "*Muhnot Nainsi ri Khyat*, *Marwar ra Pargana ri Vigat*",
     "Muhnot Nainsi"
    ],
    [
     "**'Chetavani ra Chungatya'**",
     "**Kesari Singh Barhath**"
    ],
    [
     "*Bisaldev Raso*",
     "Narpati Nalha"
    ],
    [
     "*Dhola Maru ra Duha*",
     "Kallol (folk romance)"
    ],
    [
     "*Achaldas Khinchi ri Vachanika*",
     "Shivdas Gadan"
    ],
    [
     "*Rao Jaitsi ro Chhand*",
     "Bithu Suja"
    ],
    [
     "*Raj Prashasti* (Rajsamand inscription)",
     "Ranchhod Bhatt"
    ],
    [
     "*Padavali*",
     "Mirabai"
    ],
    [
     "*Padmavat* (1540)",
     "Malik Muhammad Jayasi"
    ],
    [
     "*Annals and Antiquities of Rajasthan*",
     "Col. James Tod"
    ],
    "★ Literary genres: **khyat** (chronicles, e.g. Nainsi — 'Abul Fazl of Rajputana' per Munshi Devi Prasad), **vat** (stories), **vachanika**, **raso**, **veli**, **vigat**.",
    "★ 'Chetavani ra Chungatya' (1903): 13 sorthas to **Maharana Fateh Singh** to stop him attending Curzon's **Delhi Darbar**. Research bodies: **Rajasthan Oriental Research Institute — Jodhpur** (Muni Jinvijay); **Arabic & Persian Research Institute — Tonk**.",
    "Modern: Vijaydan Detha ('Bijji', *Baton ri Phulwari*), Kanhaiyalal Sethia (*Pathal ar Peethal*, 'Dharti Dhoran ri')."
   ]
  ],
  [
   "Rajasthan GK",
   "Questions likely in the exam",
   [
    "Q. 'Chetavani ra Chungatya' was written by? → **Kesari Singh Barhath**",
    "Q. 'Vansh Bhaskar' author? → **Suryamal Mishran**",
    "Q. Who is called the 'Abul Fazl of Rajputana'? → **Muhnot Nainsi**",
    "Q. Dingal is associated with? → **Charans (western, heroic)**",
    "Q. Dialect of Dungarpur–Banswara? → **Wagdi**",
    "Q. Dialect of Alwar–Bharatpur? → **Mewati**",
    "Q. Most widely spoken Rajasthani dialect? → **Marwari**",
    "Q. 'Bisaldev Raso' was written by? → **Narpati Nalha**",
    "Q. Rajasthani Bhasha, Sahitya evam Sanskriti Akademi is at? → **Bikaner** (magazine **Jagti Jot**; Rajasthan Sahitya Akademi, Udaipur — **Madhumati**)",
    "Q. Rajasthani–Hindi Brihat Shabdakosh compiler? → **Sitaram Lalas**",
    "Q. First Sahitya Akademi Award for Rajasthani (1974)? → **Vijaydan Detha, 'Baton ri Phulwari'**",
    "Q. Dialect of Sri Ganganagar–Hanumangarh? → **Bagri**",
    "Q. Arabic & Persian Research Institute is at? → **Tonk**",
    "Q. 'Baton ri Phulwari' author? → **Vijaydan Detha**"
   ]
  ]
 ]
});
