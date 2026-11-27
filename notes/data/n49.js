N(49, {
 "t": "Measurements IV: Digital Instruments, Transducers in Practice & Testing",
 "b": "English II: Vocabulary, one-word substitution, idioms, voice, narration, rearrangement",
 "mock": 49,
 "asked": [
  "SSC JE: digital frequency meter (gate time, ±1 count), DVM types, thermocouple types, RTD calculation, LVDT, flow meters, pyrometers, 4–20 mA, insulation PI, transformer-oil BDV, earth tester",
  "English: synonyms/antonyms, one-word substitution, idioms, prepositions every mock; voice and narration in SSC-pattern papers"
 ],
 "likely": [
  "Resistance of Pt100 at given temperature; 4–20 mA signal for a value",
  "Frequency-counter resolution and ±1 count error",
  "Thermocouple type for high/low temperature; pyrometer for > 1400 °C",
  "Passive voice / indirect speech of a given sentence"
 ],
 "s": [
  [
   "Measurements",
   "Digital instruments",
   [
    "★ **Digital frequency meter**: counts input cycles during a precise **gate time** (crystal time base); f = count/gate time. Gate 1 s ⇒ resolution 1 Hz; **±1 count error** (1 kHz, 1 s ⇒ ±0.1 %). Low frequencies: measure the **period** instead (better resolution).",
    [
     "DVM / ADC type",
     "Feature"
    ],
    [
     "Ramp (single-slope)",
     "simple; accuracy limited by ramp linearity"
    ],
    [
     "**Dual-slope (integrating)**",
     "**best noise/mains-hum rejection**, accurate, slow — bench DMMs"
    ],
    [
     "**Successive approximation**",
     "fast (n clock cycles), common in data acquisition"
    ],
    [
     "**Flash**",
     "fastest, 2ⁿ − 1 comparators (DSOs)"
    ],
    "★ Digits: 3½-digit ⇒ 1999 counts; on 20 V range resolution **10 mV**. Accuracy stated as ±(% of reading + counts).",
    "★ **Instrumentation amplifier** (3 op-amps): very high input impedance and **CMRR**; gain `= 1 + 2R/R_G` (R = 10 kΩ, R_G = 1 kΩ ⇒ 21) — amplifies small bridge/thermocouple signals.",
    "★ **Data acquisition system**: transducer → signal conditioning → multiplexer → sample-and-hold → ADC → processor/recorder. Telemetry sends measurements to a distant point (SCADA, Day 47).",
    {
     "fig": "<svg viewBox=\"0 0 800 200\" width=\"800\"><path class=\"s\" d=\"M60 120 L560 120\"/><path class=\"s\" d=\"M60 112 L60 128\"/><text x=\"44\" y=\"150\" class=\"m\">4 mA</text><text x=\"50\" y=\"100\" class=\"ac\">0 %</text><path class=\"s\" d=\"M185 112 L185 128\"/><text x=\"169\" y=\"150\" class=\"m\">8 mA</text><text x=\"175\" y=\"100\" class=\"ac\">25 %</text><path class=\"s\" d=\"M310 112 L310 128\"/><text x=\"294\" y=\"150\" class=\"m\">12 mA</text><text x=\"300\" y=\"100\" class=\"ac\">50 %</text><path class=\"s\" d=\"M435 112 L435 128\"/><text x=\"419\" y=\"150\" class=\"m\">16 mA</text><text x=\"425\" y=\"100\" class=\"ac\">75 %</text><path class=\"s\" d=\"M560 112 L560 128\"/><text x=\"544\" y=\"150\" class=\"m\">20 mA</text><text x=\"550\" y=\"100\" class=\"ac\">100 %</text><text x=\"60\" y=\"40\" class=\"b\">4–20 mA current loop</text><text x=\"60\" y=\"66\" class=\"m\">I = 4 + 16 × (fraction of span)</text><text x=\"600\" y=\"80\" class=\"m\">live zero 4 mA:</text><text x=\"600\" y=\"100\" class=\"rd\">0 mA ⇒ broken wire</text><text x=\"600\" y=\"130\" class=\"m\">current loop: immune to</text><text x=\"600\" y=\"150\" class=\"m\">line resistance and noise</text><text x=\"60\" y=\"185\" class=\"ac\">0–100 °C ⇒ 12 mA = 50 °C, 8 mA = 25 °C</text></svg>",
     "cap": "4–20 mA current loop."
    },
    "★ **4–20 mA loop**: 4 mA = 0 %, 20 mA = 100 % (`I = 4 + 16 × fraction`); **live zero** shows a broken wire as 0 mA; current signals are unaffected by line resistance and noise."
   ]
  ],
  [
   "Measurements",
   "Non-electrical quantities",
   [
    [
     "Thermocouple",
     "Metals",
     "Range / use"
    ],
    [
     "**J**",
     "iron–constantan",
     "up to ≈ 750 °C"
    ],
    [
     "**K**",
     "chromel–alumel",
     "**most common**, up to ≈ 1250 °C (≈ 41 μV/°C)"
    ],
    [
     "**T**",
     "copper–constantan",
     "**low temperatures** (−200 to 350 °C)"
    ],
    [
     "R / S / B",
     "platinum–rhodium",
     "**high temperatures** (≈ 1600–1800 °C)"
    ],
    "★ **RTD**: `R = R₀(1 + αt)`, platinum α ≈ 0.00385 /°C ⇒ **Pt100 at 100 °C = 138.5 Ω**; most accurate and linear; 3/4-wire connection cancels lead resistance. **Pyrometers** (radiation, optical): **non-contact**, above ≈ 1400 °C (furnaces).",
    [
     "Quantity",
     "Common sensors"
    ],
    [
     "Pressure",
     "Bourdon tube, diaphragm, bellows (+ strain gauge/LVDT); vacuum — McLeod, **Pirani** (thermal conductivity), ionisation gauges"
    ],
    [
     "Flow",
     "**orifice/venturi** (Δp ∝ Q² ⇒ Q ∝ √Δp), **rotameter** (variable area), **electromagnetic** (conductive liquids only, Faraday), ultrasonic, turbine"
    ],
    [
     "Level",
     "float, capacitive, ultrasonic, differential pressure"
    ],
    [
     "Displacement",
     "**LVDT**, RVDT (angle), potentiometer, capacitive"
    ],
    [
     "Speed",
     "**tachogenerator** (DC/AC), photoelectric/magnetic pickup with toothed wheel, **stroboscope** (non-contact)"
    ],
    [
     "Force / weight",
     "**load cell** (strain gauges), piezoelectric (dynamic)"
    ],
    [
     "Analytical",
     "pH — glass + reference electrode; CO₂ in breath — **IR gas analyser**; gas chromatography carrier — helium; flame photometer — Na, K"
    ],
    {
     "fig": "<svg viewBox=\"0 0 800 260\" width=\"800\"><path class=\"s\" d=\"M60 200 L420 200 M240 200 L240 30\"/><path class=\"sa\" d=\"M80 60 L240 200 L400 60\" stroke-width=\"2.5\"/><path class=\"sr d\" d=\"M60 40 L80 60 M400 60 L420 40\"/><text x=\"250\" y=\"220\" class=\"m\">null (core centred)</text><text x=\"380\" y=\"220\" class=\"m\">+x →</text><text x=\"70\" y=\"220\" class=\"m\">← −x</text><text x=\"80\" y=\"48\" class=\"rd\">non-linear</text><text x=\"246\" y=\"40\" class=\"m\">|V_o|</text><text x=\"110\" y=\"130\" class=\"m\">phase 180°</text><text x=\"300\" y=\"130\" class=\"m\">phase 0°</text><text x=\"460\" y=\"50\" class=\"b\">LVDT</text><text x=\"460\" y=\"76\" class=\"m\">one primary, two secondaries</text><text x=\"460\" y=\"96\" class=\"m\">in series opposition</text><text x=\"460\" y=\"120\" class=\"ac\">V_o = V_s1 − V_s2 ∝ displacement</text><text x=\"460\" y=\"144\" class=\"ac\">phase shows direction</text><text x=\"460\" y=\"168\" class=\"m\">small residual voltage at null</text><text x=\"460\" y=\"192\" class=\"m\">passive, inductive, frictionless</text></svg>",
     "cap": "LVDT output vs core displacement."
    },
    "★ LVDT: primary + **two secondaries in series opposition**; output magnitude ∝ displacement, **phase gives direction**; small residual voltage at null."
   ]
  ],
  [
   "Measurements",
   "Power-system testing and meters",
   [
    "★ **Insulation resistance** (megger 500 V–5 kV): **Polarisation index PI = IR(10 min)/IR(1 min)** — > 2 good, < 1 dangerous; DAR = IR(60 s)/IR(30 s). Test in dry weather, discharge after testing.",
    "★ **Transformer oil BDV** (2.5 mm gap, IS 6792): new oil ≈ 60 kV; in-service minimum ≈ 30–50 kV depending on voltage class. Also check moisture (ppm), acidity, DGA (dissolved gas analysis) for incipient faults. **tan δ** (Schering bridge) shows insulation ageing.",
    "★ HV testing: AC peak by **sphere gap**; electrostatic voltmeter (HV RMS); **DSO** captures single-shot transients.",
    "★ **Earth resistance**: 3-point **fall-of-potential** method — potential spike at **≈ 62 %** of the current-spike distance; earth tester gives R directly.",
    "★ Other meters: **power-factor meter** (electrodynamometer, crossed coils), **phase-sequence indicator** (rotating disc/lamps), **synchroscope**, frequency meter (vibrating reed/Weston), **trivector meter** (kWh, kVArh, kVAh), **maximum-demand indicator**.",
    "★ Static/smart energy meters: accuracy class **1.0** (whole-current domestic), **0.5S** (CT-operated HT), **0.2S** (grid/boundary); 'S' = special accuracy at low current. Meter constant in imp/kWh (LED pulses).",
    "Calibration chain: working standards → secondary → primary (**NPL, New Delhi**). Accreditation of test labs: **NABL**."
   ]
  ],
  [
   "Measurements",
   "Questions likely in the exam",
   [
    "Q. Digital frequency meter measures frequency by? → **counting cycles in a known gate time**",
    "Q. Gate time 1 s. Resolution? → **1 Hz**",
    "Q. ±1 count error at 1 kHz with a 1 s gate? → **±0.1 %**",
    "Q. DVM with best noise rejection? → **dual-slope integrating**",
    "Q. Resolution of a 3½-digit meter on 20 V range? → **10 mV**",
    "Q. Thermocouple for low temperatures? → **T (copper–constantan)**",
    "Q. Most common general-purpose thermocouple? → **K (chromel–alumel)**",
    "Q. Pt100 at 100 °C (α = 0.00385)? → **138.5 Ω**",
    "Q. Temperature above 1400 °C, non-contact? → **pyrometer**",
    "Q. Flow meter only for conducting liquids? → **electromagnetic flowmeter**",
    "Q. Differential pressure across an orifice is made 4 times. Flow? → **doubles**",
    "Q. Vacuum gauge based on thermal conductivity? → **Pirani gauge**",
    "Q. LVDT output phase indicates? → **direction of displacement**",
    "Q. 0–100 °C on 4–20 mA. Signal at 50 °C? → **12 mA**",
    "Q. Polarisation index of good insulation? → **> 2**",
    "Q. Earth tester potential spike is placed at? → **≈ 62 % of the current-spike distance**",
    "Q. Instrumentation amplifier, R = 10 kΩ, R_G = 1 kΩ. Gain? → **21**",
    "Q. Accuracy class of CT-operated HT consumer meters? → **0.5S**"
   ]
  ],
  [
   "Revision",
   "Mixed technical box",
   [
    "★ Shunt generator voltage falls with load: **I_aR_a drop, armature reaction, and the resulting fall in field current**. Hydro **head = reservoir level − tail-race level**. Short-circuit current is limited mainly by **reactance** (X ≫ R). Bode/Nyquist are drawn for the **open-loop G(jω)H(jω)**.",
    "★ Porcelain insulators are **glazed** to shed water and resist dirt. Electric-iron thermostat: **bimetallic strip**. Lamp at half voltage ⇒ **¼ power** (60 W ⇒ 15 W).",
    "★ Supply +10 % at same f ⇒ core loss up ≈ **16–21 %** (hysteresis ∝ B^1.6 ⇒ 1.165; eddy ∝ B² ⇒ 1.21). Induction-meter disc speed ∝ **power**. Squirrel-cage bars shorted by **end rings**."
   ]
  ],
  [
   "English",
   "Vocabulary",
   [
    [
     "Word",
     "Synonym",
     "Word",
     "Antonym"
    ],
    [
     "AUDACIOUS",
     "bold",
     "ROBUST",
     "weak"
    ],
    [
     "PROMINENT",
     "eminent",
     "COMPULSORY",
     "optional"
    ],
    [
     "TIMID",
     "shy",
     "GUILTY",
     "innocent"
    ],
    [
     "ANXIOUS",
     "worried",
     "ANCESTOR",
     "descendant"
    ],
    [
     "ELEGANT",
     "graceful",
     "EXTERNAL",
     "internal"
    ],
    [
     "FAMOUS",
     "renowned",
     "LOYAL",
     "disloyal"
    ],
    [
     "ABUNDANT",
     "plentiful",
     "TRANSPARENT",
     "opaque"
    ],
    [
     "CANDID",
     "frank",
     "GENEROUS",
     "stingy"
    ],
    [
     "DILIGENT",
     "hard-working",
     "ARTIFICIAL",
     "natural"
    ],
    [
     "OBSOLETE",
     "outdated",
     "SCARCE",
     "abundant"
    ],
    [
     "METICULOUS",
     "careful",
     "HUMBLE",
     "proud/arrogant"
    ],
    [
     "BENEVOLENT",
     "kind",
     "PERMANENT",
     "temporary"
    ],
    [
     "AMBIGUOUS",
     "unclear",
     "OPTIMIST",
     "pessimist"
    ],
    [
     "LETHARGIC",
     "sluggish",
     "ASCEND",
     "descend"
    ],
    "★ One-word substitutions (asked in every mock):",
    [
     "One-word substitution",
     "Word"
    ],
    [
     "one who knows everything / is all-powerful / is everywhere",
     "**omniscient / omnipotent / omnipresent**"
    ],
    [
     "cannot be corrected",
     "**incorrigible**"
    ],
    [
     "works without payment",
     "**volunteer**"
    ],
    [
     "speaks for a group",
     "**spokesperson**"
    ],
    [
     "place for dead bodies",
     "**mortuary (morgue)**"
    ],
    [
     "life story written by oneself / by another",
     "autobiography / biography"
    ],
    [
     "knows many languages",
     "polyglot"
    ],
    [
     "disease spread over a region / the whole world",
     "epidemic / pandemic"
    ],
    [
     "one who loves mankind",
     "philanthropist"
    ],
    [
     "one who does not believe in God",
     "atheist"
    ],
    [
     "uses both hands equally",
     "ambidextrous"
    ],
    [
     "born after the father's death / published after death",
     "posthumous"
    ],
    [
     "unable to pay debts",
     "insolvent / bankrupt"
    ],
    [
     "never makes mistakes",
     "infallible"
    ],
    [
     "one who abstains from alcohol",
     "teetotaller"
    ],
    [
     "beginner in a job / rule by a few",
     "**novice** / **oligarchy**"
    ],
    "★ Commonly misspelt: **accommodate, committee, occurrence, separate, necessary, embarrass, maintenance, millennium, privilege, recommend, guarantee, definitely, conscience, receive**."
   ]
  ],
  [
   "English",
   "Idioms",
   [
    [
     "Idiom",
     "Meaning"
    ],
    [
     "**a white elephant**",
     "costly possession that is useless/troublesome"
    ],
    [
     "**keep one's fingers crossed**",
     "hope for a good outcome"
    ],
    [
     "**kill two birds with one stone**",
     "achieve two aims with one action"
    ],
    [
     "break the ice",
     "start a conversation, remove shyness"
    ],
    [
     "burn the midnight oil",
     "work/study late at night"
    ],
    [
     "cry over spilt milk",
     "regret what cannot be undone"
    ],
    [
     "hit the nail on the head",
     "say exactly the right thing"
    ],
    [
     "once in a blue moon",
     "very rarely"
    ],
    [
     "a bolt from the blue",
     "sudden unexpected event"
    ],
    [
     "beat about the bush",
     "avoid the main point"
    ],
    [
     "at the eleventh hour",
     "at the last moment"
    ],
    [
     "turn a deaf ear",
     "ignore"
    ],
    [
     "apple of one's eye",
     "very dear"
    ],
    [
     "red-letter day",
     "memorable day"
    ],
    [
     "give the cold shoulder",
     "treat with indifference"
    ],
    [
     "let the cat out of the bag",
     "reveal a secret"
    ],
    [
     "in hot water",
     "in trouble"
    ],
    [
     "call it a day",
     "stop working"
    ]
   ]
  ],
  [
   "English",
   "Voice and narration",
   [
    [
     "Tense",
     "Active",
     "Passive"
    ],
    [
     "Simple present",
     "He writes a letter.",
     "A letter **is written** by him."
    ],
    [
     "Present continuous",
     "He is writing a letter.",
     "A letter **is being written** by him."
    ],
    [
     "Present perfect",
     "He has written a letter.",
     "A letter **has been written** by him."
    ],
    [
     "Simple past",
     "He wrote a letter.",
     "A letter **was written** by him."
    ],
    [
     "Past continuous",
     "He was writing a letter.",
     "A letter **was being written** by him."
    ],
    [
     "Future / modal",
     "He will (can) write a letter.",
     "A letter **will (can) be written** by him."
    ],
    [
     "Imperative",
     "Shut the door. / Please help me.",
     "**Let the door be shut.** / **You are requested to help me.**"
    ],
    [
     "Question",
     "Who wrote this? / Did he write it?",
     "**By whom was this written?** / **Was it written by him?**"
    ],
    "★ Perfect-continuous and future-continuous tenses have **no passive**. Some verbs take other prepositions: known **to**, pleased **with**, surprised **at**, filled **with**, interested **in**. Pronoun changes: I → me, we → us, he → him, they → them.",
    "★ **Narration** (reporting verb in past): present → past, past → past perfect, will → would, can → could; **universal truths do not change** (*The earth is round*). Pronouns follow the speaker/listener; now → then, today → that day, tomorrow → the next day, yesterday → the previous day, here → there, this → that, ago → before.",
    [
     "Direct",
     "Indirect"
    ],
    [
     "He said, \"I am ill.\"",
     "He said that he **was** ill."
    ],
    [
     "She said to me, \"Where do you live?\"",
     "She **asked** me where I **lived**."
    ],
    [
     "He said to me, \"Are you ready?\"",
     "He asked me **if/whether** I was ready."
    ],
    [
     "He said to me, \"Please help me.\"",
     "He **requested** me **to help** him."
    ],
    [
     "He said, \"I will go tomorrow.\"",
     "He said that he **would** go **the next day**."
    ],
    [
     "The teacher said, \"The sun rises in the east.\"",
     "The teacher said that the sun **rises** in the east."
    ],
    [
     "He said, \"Let's play.\"",
     "He **suggested that they should** play."
    ],
    "★ **Rearrangement (PQRS)**: opening sentence introduces the subject (no 'he/it/this' or 'however' at the start); follow pronoun references, connectors (however, therefore, but, then) and time order; general → specific; the conclusion often starts with 'thus/so'."
   ]
  ],
  [
   "English",
   "Questions likely in the exam",
   [
    "Q. Synonym of 'TIMID'? → **shy**",
    "Q. Antonym of 'EXTERNAL'? → **internal**",
    "Q. Antonym of 'ANCESTOR'? → **descendant**",
    "Q. One who cannot be corrected? → **incorrigible**",
    "Q. One who knows everything? → **omniscient**",
    "Q. Person who speaks on behalf of a group? → **spokesperson**",
    "Q. 'A white elephant' means? → **costly but useless possession**",
    "Q. 'Once in a blue moon' means? → **very rarely**",
    "Q. Correct spelling: accomodate / accommodate? → **accommodate**",
    "Q. Passive of 'She will sing a song'? → **A song will be sung by her.**",
    "Q. Passive of 'Shut the door'? → **Let the door be shut.**",
    "Q. Passive of 'Who wrote this?' → **By whom was this written?**",
    "Q. Indirect: He said, \"I am busy.\" → **He said that he was busy.**",
    "Q. Indirect: She said to me, \"Where are you going?\" → **She asked me where I was going.**",
    "Q. Indirect: He said, \"The earth moves round the sun.\" → **He said that the earth moves round the sun.**",
    "Q. 'She has lived here ___ 2010.' → **since**"
   ]
  ],
  [
   "Rajasthan GK",
   "High-frequency quick check",
   [
    "★ NOT a state symbol: **peacock** (national bird). Largest Aravalli extent — **Udaipur**; highest rainfall — **Mount Abu**; Chambal enters at **Chaurasigarh (Chittorgarh)**; Didwana lake — **Didwana-Kuchaman**; Sariska — **Alwar**; Jaisamand (Dhebar) — on the **Gomti**.",
    "★ Haldighati **1576**; Padmini's jauhar **1303, Chittorgarh**; integration completed **1 November 1956**; Gangaur — worship of **Gauri (Parvati)**; Bandhej — **tie-and-dye**; High Court judges appointed by the **President**.",
    "★ **AVVNL formed 19 July 2000**; tariffs by **RERC**; wind power mainly **Jaisalmer and Barmer**; RAPS Rawatbhata on the **Chambal**; zinc–lead mines of **Hindustan Zinc** (Zawar, Rampura Agucha, Sindesar Khurd)."
   ]
  ]
 ]
});
