N(48, {
 "t": "Semiconductor Physics, Special Diodes & Analog III",
 "b": "English I: Grammar for error spotting (+ mixed Rajasthan GK)",
 "mock": 48,
 "asked": [
  "SSC JE: energy gap of Si/Ge, intrinsic vs extrinsic, donor/acceptor impurities, mass-action law, mobility and conductivity, Hall effect, LED/photodiode/solar cell bias, tunnel/varactor/Schottky, Zener vs avalanche temperature coefficient, IC regulators",
  "English (8 Q in AVVNL): error spotting every mock — 'Mathematics are', 'senior than', 'each boy and each girl', 'ten kilometres is', prepositions 'abide by', 'insist on'"
 ],
 "likely": [
  "Minority-carrier concentration from n·p = n_i²",
  "Conductivity of doped Si; LED wavelength from E_g",
  "Which diode is used reverse-biased (photodiode, varactor, Zener)",
  "Subject–verb agreement, comparatives with 'to', redundant words, article before vowel sounds"
 ],
 "s": [
  [
   "Analog Electronics",
   "Semiconductor physics",
   [
    {
     "fig": "<svg viewBox=\"0 0 820 250\" width=\"820\"><text x=\"40\" y=\"30\" class=\"b\">Conductor</text><rect class=\"fs\" x=\"30\" y=\"60\" width=\"140\" height=\"40\"/><text x=\"38\" y=\"85\" class=\"m\">conduction band</text><rect class=\"fr\" x=\"30\" y=\"90\" width=\"140\" height=\"40\" opacity=\"0.75\"/><text x=\"38\" y=\"115\" class=\"m\">valence band</text><text x=\"40\" y=\"160\" class=\"m\">bands overlap</text><text x=\"260\" y=\"30\" class=\"b\">Semiconductor</text><rect class=\"fs\" x=\"250\" y=\"60\" width=\"140\" height=\"40\"/><text x=\"258\" y=\"85\" class=\"m\">conduction band</text><rect class=\"fr\" x=\"250\" y=\"140\" width=\"140\" height=\"40\" opacity=\"0.75\"/><text x=\"258\" y=\"165\" class=\"m\">valence band</text><path class=\"sa\" d=\"M320 100 L320 140\"/><text x=\"326\" y=\"125\" class=\"ac\">E_g ≈ 1.1 eV (Si)</text><text x=\"480\" y=\"30\" class=\"b\">Insulator</text><rect class=\"fs\" x=\"470\" y=\"50\" width=\"140\" height=\"40\"/><text x=\"478\" y=\"75\" class=\"m\">conduction band</text><rect class=\"fr\" x=\"470\" y=\"180\" width=\"140\" height=\"40\" opacity=\"0.75\"/><text x=\"478\" y=\"205\" class=\"m\">valence band</text><path class=\"sa\" d=\"M540 90 L540 180\"/><text x=\"546\" y=\"140\" class=\"rd\">E_g large (&gt; 3–5 eV)</text><text x=\"250\" y=\"215\" class=\"m\">Ge 0.67, GaAs 1.43 eV</text><text x=\"250\" y=\"235\" class=\"m\">E_g falls as T rises</text><text x=\"660\" y=\"80\" class=\"m\">diamond</text><text x=\"660\" y=\"100\" class=\"m\">≈ 5.5 eV</text><text x=\"660\" y=\"200\" class=\"ac\">LED colour:</text><text x=\"660\" y=\"220\" class=\"ac\">λ(μm) = 1.24/E_g</text></svg>",
     "cap": "Energy bands of conductor, semiconductor and insulator."
    },
    "★ Band gap at 300 K: **Si 1.1 eV**, **Ge 0.67 eV (≈ 0.7)**, **GaAs 1.43 eV** (at 0 K: Si 1.21 eV, Ge 0.785 eV) (direct gap ⇒ LEDs/lasers). Semiconductors have a **negative temperature coefficient of resistance**; E_g falls slightly as T rises.",
    "★ Intrinsic carriers n = p = n_i (Si ≈ 1.5 × 10¹⁰ /cm³, Ge ≈ 2.4 × 10¹³ /cm³). **Mass-action law `n·p = n_i²`**: Si with N_D = 10¹⁶ ⇒ n = 10¹⁶, **p = 2.25 × 10⁴ /cm³**.",
    "★ **Donor** (pentavalent: P, As, Sb) ⇒ **n-type**, Fermi level near conduction band. **Acceptor** (trivalent: B, Al, Ga, In) ⇒ **p-type**, Fermi level near valence band. Intrinsic Fermi level ≈ mid-gap. The doped crystal stays **electrically neutral**.",
    "★ Conductivity `σ = q(nμ_n + pμ_p)`; Si μ_n ≈ 1350, μ_p ≈ 480 cm²/V·s (**electrons more mobile**, so npn/n-channel devices are faster). N_D = 10¹⁶ ⇒ σ = 1.6 × 10⁻¹⁹ × 10¹⁶ × 1350 ≈ **2.16 S/cm**.",
    "★ Currents: **drift** (due to field) and **diffusion** (due to concentration gradient). Einstein relation `D/μ = V_T = kT/q ≈ 26 mV` at 300 K.",
    "★ **Hall effect**: B ⊥ current ⇒ transverse voltage `V_H = BI/(nqt)`; sign gives **carrier type**, magnitude gives concentration and (with σ) mobility. Hall voltage is larger in semiconductors (small n) than in metals."
   ]
  ],
  [
   "Analog Electronics",
   "PN junction and special diodes",
   [
    "★ Diode equation `I = I₀(e^{V/ηV_T} − 1)`; dynamic resistance `r_d = ηV_T/I` (26 mV/2 mA = **13 Ω**, η = 1). Depletion width ∝ √(V₀ + V_R); reverse bias widens it.",
    "★ Capacitances: **transition (depletion) C_T** — reverse bias, falls as V_R rises (∝ 1/√V) ⇒ **varactor**; **diffusion C_D** — forward bias, large.",
    "★ Breakdown: **Zener** (heavy doping, < 5 V, field emission, **negative temperature coefficient**); **avalanche** (> 6–7 V, impact ionisation, **positive tempco**); ≈ 5–6 V Zeners have near-zero tempco.",
    [
     "Device",
     "Bias / principle",
     "Use"
    ],
    [
     "**LED**",
     "**forward**; direct-gap (GaAs, GaAsP, GaN); `λ(μm) = 1.24/E_g(eV)`",
     "indicators, lighting (GaAs 1.43 eV ⇒ 0.87 μm, infrared)"
    ],
    [
     "**Photodiode**",
     "**reverse**; current ∝ light",
     "light sensing, fibre receivers"
    ],
    [
     "**Solar cell**",
     "**no bias** (works in 4th quadrant), photovoltaic",
     "power"
    ],
    [
     "**Varactor**",
     "**reverse**; C_T varies with V",
     "tuning, FM, VCO"
    ],
    [
     "**Zener**",
     "**reverse breakdown**",
     "voltage reference/regulator"
    ],
    [
     "**Tunnel diode**",
     "very heavy doping; **negative resistance** region",
     "microwave oscillators, fast switching"
    ],
    [
     "**Schottky**",
     "metal–semiconductor, majority carriers, ≈ 0.3 V, no storage time",
     "fast switching, SMPS"
    ],
    [
     "PIN diode",
     "intrinsic layer",
     "RF switch, attenuator, photodetector"
    ],
    [
     "Gunn diode",
     "GaAs bulk, transferred-electron effect",
     "microwave oscillator"
    ],
    [
     "LDR / thermistor",
     "photoconductive (CdS) / NTC",
     "light / temperature sensing"
    ],
    "★ **Optocoupler** = LED + phototransistor: **electrical isolation** (SCR firing, PLC inputs). LASER diode: stimulated emission, coherent light."
   ]
  ],
  [
   "Analog Electronics",
   "Small-signal amplifiers and regulators",
   [
    "★ BJT small signal: `r_e = V_T/I_E` (1 mA ⇒ **26 Ω**); `g_m = I_C/V_T` (1 mA ⇒ ≈ 38.5 mA/V); `r_π = β/g_m`. CE voltage gain ≈ `−R_C/r_e` (2.6 kΩ ⇒ **−100**).",
    "★ h-parameters (CE): h_ie input resistance, **h_fe current gain (β)**, h_re reverse voltage ratio, h_oe output admittance. h_fe is an AC gain, h_FE the DC gain.",
    "★ **Miller effect**: feedback capacitance appears at the input as `C(1 + |A|)` (5 pF, A = −99 ⇒ **500 pF**) ⇒ lowers the upper cut-off of CE stages. Cascading n identical stages narrows bandwidth (2 stages: f_H × 0.64).",
    "★ **Current mirror**: copies a reference current (biasing in ICs). **Differential amplifier**: input stage of op-amps; high CMRR needs a constant-current tail.",
    {
     "fig": "<svg viewBox=\"0 0 800 230\" width=\"800\"><text x=\"20\" y=\"64\" class=\"m\">V_in</text><path class=\"s\" d=\"M60 60 L140 60\"/><rect class=\"fp\" x=\"140\" y=\"40\" width=\"110\" height=\"50\"/><text x=\"160\" y=\"70\" class=\"b\">LM317</text><path class=\"s\" d=\"M250 60 L380 60\"/><text x=\"388\" y=\"64\" class=\"m\">V_out</text><path class=\"s\" d=\"M320 60 L320 80\"/><rect class=\"fs\" x=\"310\" y=\"80\" width=\"20\" height=\"40\"/><text x=\"336\" y=\"104\" class=\"m\">R₁ (240 Ω)</text><path class=\"s\" d=\"M320 120 L320 140 L195 140 L195 90\"/><text x=\"200\" y=\"134\" class=\"m\">ADJ</text><path class=\"s\" d=\"M320 140 L320 150\"/><rect class=\"fs\" x=\"310\" y=\"150\" width=\"20\" height=\"40\"/><text x=\"336\" y=\"174\" class=\"m\">R₂</text><path class=\"s\" d=\"M320 190 L320 210 L60 210\"/><text x=\"20\" y=\"214\" class=\"m\">GND</text><text x=\"470\" y=\"60\" class=\"b\">Adjustable regulator</text><text x=\"470\" y=\"86\" class=\"ac\">V_o = 1.25 (1 + R₂/R₁)</text><text x=\"470\" y=\"110\" class=\"m\">R₂ = 720 Ω ⇒ 5 V</text><text x=\"470\" y=\"134\" class=\"m\">78xx: fixed + (7805 = +5 V)</text><text x=\"470\" y=\"158\" class=\"m\">79xx: fixed − (7912 = −12 V)</text><text x=\"470\" y=\"182\" class=\"m\">dropout ≈ 2 V: V_in ≥ V_o + 2</text></svg>",
     "cap": "IC voltage regulators."
    },
    "★ Regulators: **series** (pass transistor in series — efficient, common) vs **shunt** (Zener type — wastes power). **78xx positive, 79xx negative** fixed; **LM317**: `V_o = 1.25(1 + R₂/R₁)`. **Load regulation** = (V_NL − V_FL)/V_FL × 100; **line regulation** = ΔV_o/ΔV_in. Switching (SMPS) regulators are most efficient (≈ 80–95 %)."
   ]
  ],
  [
   "Analog Electronics",
   "Questions likely in the exam",
   [
    "Q. Band gap of silicon at room temperature? → **≈ 1.1 eV**",
    "Q. Band gap of germanium? → **≈ 0.67 eV**",
    "Q. Temperature coefficient of resistance of a semiconductor? → **negative**",
    "Q. Impurity that makes n-type silicon? → **pentavalent (P, As, Sb)**",
    "Q. Si with N_D = 10¹⁶ /cm³, n_i = 1.5 × 10¹⁰. Hole concentration? → **2.25 × 10⁴ /cm³**",
    "Q. Which carriers have higher mobility in Si? → **electrons**",
    "Q. Hall effect is used to find? → **type, concentration and mobility of carriers**",
    "Q. Thermal voltage at 300 K? → **≈ 26 mV**",
    "Q. Diode dynamic resistance at 2 mA (η = 1)? → **13 Ω**",
    "Q. Varactor works on? → **transition capacitance in reverse bias**",
    "Q. Photodiode is operated in? → **reverse bias**",
    "Q. LED material for visible light? → **GaAsP / GaP** (GaAsP direct-gap; GaP indirect, emits via nitrogen doping)",
    "Q. Diode with negative resistance? → **tunnel diode**",
    "Q. Temperature coefficient of a 12 V (avalanche) Zener? → **positive**",
    "Q. Device that gives electrical isolation? → **optocoupler**",
    "Q. r_e at I_E = 1 mA? → **26 Ω**",
    "Q. Miller capacitance for C = 5 pF and A = −99? → **500 pF**",
    "Q. LM317 with R₁ = 240 Ω, R₂ = 720 Ω. Output? → **5 V**",
    "Q. 7912 gives? → **−12 V**"
   ]
  ],
  [
   "English",
   "Error spotting: agreement and nouns",
   [
    "★ **Each / every / either / neither / one of** ⇒ singular verb: Each boy and each girl **was** given a prize; One of the boys **is** absent.",
    "★ **The number of** + plural noun ⇒ singular verb; **a number of** ⇒ plural verb. Many a student **has** failed.",
    "★ Subjects joined by **and** ⇒ plural, but one idea ⇒ singular (Bread and butter **is** my breakfast; The secretary and treasurer **has** come — one person).",
    "★ **as well as / along with / together with / besides** ⇒ verb agrees with the **first** subject. **Either…or / neither…nor / not only…but also** ⇒ verb agrees with the **nearer** subject.",
    "★ Amount/distance/time as one unit ⇒ singular: **Ten kilometres is** a long distance. Subjects/diseases ending in -s ⇒ singular: **Mathematics is**, the news is, measles is.",
    "★ Always plural: scissors, trousers, spectacles, **cattle, people, police** (The police **are** coming). Uncountable (no plural, no 'a'): **information, advice, furniture, luggage, equipment, scenery, machinery, poetry**.",
    "★ Hyphenated adjective stays singular: a **ten-rupee** note, a **five-year** plan."
   ]
  ],
  [
   "English",
   "Error spotting: pronouns, adjectives, articles",
   [
    "★ 'One of the boys **who are** …' (verb after 'who' agrees with the plural). Collective nouns (committee, jury, team): singular as a unit, plural as individuals. Inversion: **Hardly had** he …, **Not only did** he …, **Seldom do** we ….",
    "★ Others: She **doesn't** (not don't) like tea; **Despite** the rain (no 'of'); I look forward to **meeting** you; She sings **well** (adverb after verb); I **saw** him yesterday (no present perfect with past time); **fewer** people, **less** water.",
    "★ Pronouns: between you and **me**; It is **I**; **One** should do **one's** duty; Each of the students must bring **his or her** book; Let **us** (not 'Let we'); taller than **I** (am). 'Myself Ram' is wrong — I am Ram.",
    "★ **senior, junior, superior, inferior, prior, prefer, preferable** take **'to'**, not 'than': He is senior **to** me.",
    "★ No double comparatives/superlatives: 'more better' ✗ → better; 'most strongest' ✗ → strongest. **Elder/eldest** for family members, never with 'than' (older than).",
    "★ **Fewer** (countable) vs **less** (uncountable); **many** vs **much**; **each other** (two) vs **one another** (more than two).",
    "★ Articles go by **sound**: an hour, an honest man, an MBA, an FIR; a university, a European, a one-rupee coin, a useful book. **The** with superlatives, rivers, oceans, mountain ranges, unique things (the Ganga, the Himalayas, the sun); **no article** before languages, meals, and go to bed/school/church used for their purpose."
   ]
  ],
  [
   "English",
   "Error spotting: verbs, prepositions, conjunctions",
   [
    "★ **Since** (point of time) / **for** (period) with the **perfect** tense: I **have been** living here **since** 2010. After 'did' use the base form (did not **go**). If I **were** you. It is time we **left**.",
    "★ Fixed pairs: **No sooner … than**; **Hardly/Scarcely … when**; **Although … (no 'but')**; **Not only … but also**; **Both … and**; **Unless** (no 'not'); **Lest … should**.",
    [
     "Correct preposition",
     "Example"
    ],
    [
     "**insist on**",
     "He insisted **on** paying"
    ],
    [
     "**abide by**, comply with",
     "abide **by** the rules"
    ],
    [
     "**prefer … to**",
     "I prefer tea **to** coffee"
    ],
    [
     "consist **of**, accused **of**, charged **with**",
     "accused **of** theft"
    ],
    [
     "married **to**, congratulate **on**",
     "congratulate him **on** his success"
    ],
    [
     "angry **with** (person) / **at** (thing)",
     "angry with Ravi, at the delay"
    ],
    [
     "**between** (two) / **among** (more)",
     "divide among four"
    ],
    [
     "**discuss / enter / reach / order** (no preposition)",
     "discuss the matter; enter the room"
    ],
    [
     "die **of** (disease) / **from** (cause)",
     "died of cholera"
    ],
    [
     "deal **in** (trade) / **with** (handle)",
     "deals in cloth"
    ],
    "★ **Redundancy** errors: 'return back' ✗, 'repeat again' ✗, 'revert back' ✗, 'cousin brother' ✗, 'each and every' ✗, the reason … is 'because' ✗ → **that**.",
    "★ Question tags: He is coming, **isn't he**? / Let's go, **shall we**? / I am right, **aren't I**?"
   ]
  ],
  [
   "English",
   "Questions likely in the exam",
   [
    "Q. 'Mathematics are my favourite subject.' Error? → **are → is**",
    "Q. 'He is senior than me by two years.' Error? → **than → to**",
    "Q. 'Each boy and each girl ___ given a prize.' → **was**",
    "Q. 'Ten kilometres ___ a long distance.' → **is**",
    "Q. 'One of my friends are a doctor.' Error? → **are → is**",
    "Q. 'The number of students are increasing.' Error? → **are → is**",
    "Q. 'Neither the teacher nor the students was present.' Error? → **was → were**",
    "Q. 'He gave me many informations.' Error? → **much information / a lot of information**",
    "Q. 'This is more better than that.' Error? → **remove 'more'**",
    "Q. 'He is an university professor.' Error? → **an → a**",
    "Q. 'I am living here since 2015.' Error? → **have been living**",
    "Q. 'No sooner did he arrive when it rained.' Error? → **when → than**",
    "Q. 'Although he is poor, but he is honest.' Error? → **remove 'but'**",
    "Q. 'We should abide ___ the rules.' → **by**",
    "Q. 'He insisted ___ paying the bill.' → **on**",
    "Q. 'Please return back my book.' Error? → **remove 'back'**",
    "Q. 'Let we go.' Error? → **Let us go**",
    "Q. 'He bought a five-years plan book.' Error? → **five-year**"
   ]
  ],
  [
   "Revision",
   "Mixed technical box",
   [
    "★ Solar PV output **falls as cell temperature rises**. CB **rated normal current** = RMS current it carries continuously within temperature limits. 3-φ fully controlled bridge = **6 SCRs**.",
    "★ Parallel feeders: **directional O/C relays at the receiving end**. Installed capacity = maximum demand ⇒ **load factor = plant capacity factor**. 10 MVA, 8 % on 100 MVA base ⇒ **0.8 pu**.",
    "★ Line **charging current leads V by ≈ 90°**. Raising excitation raises a synchronous motor's **pull-out torque** (P_max = EV/X_s). **Booster transformer** raises voltage at the far end of long feeders. Inverter output frequency is set by the **switching rate** (control circuit).",
    "★ Electrodynamometer wattmeter on lagging pf reads **high** (pressure-coil inductance). Leading-pf load on an alternator ⇒ terminal voltage **rises** (magnetising armature reaction)."
   ]
  ],
  [
   "Rajasthan GK",
   "Mixed revision box",
   [
    "★ Rajasthan borders **5 states**: Punjab, Haryana, Uttar Pradesh, Madhya Pradesh, **Gujarat (south-west)**. **Mahi** enters from **Madhya Pradesh** (Banswara) and leaves into Gujarat.",
    "★ **Sawai Jai Singh II** — last ruler to perform the **Ashwamedha** yagya. **Ganga Singh (Bikaner)** signed the **Treaty of Versailles (1919)**. **Dr Karni Singh** (Bikaner) — shooting, five Olympics.",
    "★ **Ramgarh crater (Baran)** — meteorite impact structure. **Savitri temple** (Ratnagiri hill) — **Pushkar**. **Shilpgram** (rural crafts museum) — near **Udaipur**. **Sawai Madhopur** founded **1763** by **Sawai Madho Singh I**.",
    "★ Integration capitals: United Rajasthan (April 1948) — **Udaipur**; Greater Rajasthan (30 March 1949) — **Jaipur**. **Bhopas** — folk priest-singers who narrate phads.",
    "★ **Taramira** — oilseed of dry areas; most rain from the **south-west monsoon** (June–September). **Rani Sati temple** and **Nawalgarh** havelis — **Jhunjhunu**; Deeg water palaces — **Jat rulers of Bharatpur**."
   ]
  ]
 ]
});
