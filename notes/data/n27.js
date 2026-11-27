N(27, {
 "t": "Per-unit System & Fault Analysis",
 "b": "Rajasthan: Temples, Havelis, Stepwells & Chhatris",
 "mock": 27,
 "asked": [
  "Faults: asked in Rajasthan JEn 2011 and 2013",
  "SSC JE: change of base, fault MVA, most common/most severe fault, symmetrical components and sequence connections, zero-sequence in delta, Petersen coil, current-limiting reactors",
  "Rajasthan GK: Dilwara, Ranakpur, Chand Baori, Patwon ki Haveli, Kiradu"
 ],
 "likely": [
  "Fault MVA from pu impedance",
  "Change of base numerical",
  "Sequence networks for LG fault",
  "'Khajuraho of Rajasthan'; Ranakpur pillars; Raniji ki Baori; Jaswant Thada"
 ],
 "s": [
  [
   "Fault Analysis",
   "Per-unit system",
   [
    "★ pu = actual ÷ base. `Z_base = (kV_base)²/MVA_base` (33 kV, 100 MVA ⇒ **10.89 Ω**); `I_base = MVA_base/(√3 kV_base)`.",
    "★ **Change of base**: `Z_new = Z_old × (MVA_new/MVA_old) × (kV_old/kV_new)²`. 10 % on 20 MVA ⇒ on 100 MVA: **0.5 pu**; 0.15 pu on 25 MVA ⇒ **0.6 pu** on 100 MVA.",
    "★ Advantages: a transformer's pu impedance is the **same on both sides** (common MVA base, voltage bases in the turns ratio); machine pu values lie in a narrow band; fewer √3 factors.",
    "★ Transformer short-circuit MVA = MVA rating ÷ Z_pu: 10 MVA, 5 % ⇒ **200 MVA**."
   ]
  ],
  [
   "Fault Analysis",
   "Symmetrical (3-phase) faults",
   [
    "★ **Fault MVA = base MVA ÷ Z_pu(total)** (3-φ bolted fault, 1 pu prefault, source impedance included): 100 MVA base, 0.1 pu ⇒ **1000 MVA**. Fault current = I_base ÷ Z_pu; I_base (kA) = MVA/(√3 kV) — 100 MVA, 33 kV ⇒ 1.75 kA.",
    "★ LL fault: I₀ = 0, I₂ = −I₁; with Z₁ = Z₂, **I_LL = 0.866 I_3φ**. Sequence components: `I₁ = (I_a + aI_b + a²I_c)/3`, `I₂ = (I_a + a²I_b + aI_c)/3`, `I₀ = (I_a + I_b + I_c)/3`.",
    "★ 3-phase fault is the **most severe** but **rarest** (≈ 5 %). **LG fault is the most common (≈ 70–80 %)**, then LL (≈ 10–15 %), LLG (≈ 10 %).",
    "Generator fault current: subtransient (first cycles) > transient > steady state (X″_d < X′_d < X_d). DC offset is largest for a fault at voltage zero and makes the first peak up to ≈ 2 × the symmetrical peak; breaker **making current ≈ 2.55 × symmetrical breaking current (RMS)**.",
    "Use **X″ (sub-transient)** for initial/making current. Z-bus diagonal element = Thevenin impedance at that bus. Reactor sizing: bus at 0.1 pu gives 1000 MVA; to cut to 500 MVA add **0.1 pu**.",
    "★ **Current-limiting reactors** (series) limit fault current: generator, feeder and bus-bar reactors."
   ]
  ],
  [
   "Fault Analysis",
   "Unsymmetrical faults",
   [
    {
     "fig": "<svg viewBox=\"0 0 800 200\" width=\"800\"><path class=\"sa\" d=\"M110 90 L110 35\"/><text x=\"116\" y=\"39\" class=\"m\">a</text><path class=\"sa\" d=\"M110 90 L158 118\"/><text x=\"164\" y=\"130\" class=\"m\">b</text><path class=\"sa\" d=\"M110 90 L62 118\"/><text x=\"50\" y=\"130\" class=\"m\">c</text><text x=\"110\" y=\"170\" text-anchor=\"middle\" class=\"b\">Positive (a-b-c)</text><path class=\"sr\" d=\"M330 90 L330 35\"/><text x=\"336\" y=\"39\" class=\"m\">a</text><path class=\"sr\" d=\"M330 90 L282 118\"/><text x=\"270\" y=\"130\" class=\"m\">b</text><path class=\"sr\" d=\"M330 90 L378 118\"/><text x=\"384\" y=\"130\" class=\"m\">c</text><text x=\"330\" y=\"170\" text-anchor=\"middle\" class=\"b\">Negative (a-c-b)</text><path class=\"sg\" d=\"M540 90 L540 35\"/><path class=\"sg\" d=\"M548 90 L548 35\"/><path class=\"sg\" d=\"M556 90 L556 35\"/><text x=\"548\" y=\"170\" text-anchor=\"middle\" class=\"b\">Zero (all in phase)</text><text x=\"610\" y=\"50\" class=\"ac\">a = 1∠120°</text><text x=\"610\" y=\"72\" class=\"m\">I₀ = (I_a + I_b + I_c)/3</text><text x=\"610\" y=\"94\" class=\"m\">Fortescue (1918)</text></svg>",
     "cap": "The three sets of symmetrical components."
    },
    "`1 + a + a² = 0`. Positive sequence is present in every fault. Negative-sequence current induces double-frequency rotor currents ⇒ rotor heating.",
    "★ `I₀ = (I_a + I_b + I_c)/3`: I_a = 10 A, I_b = I_c = 0 ⇒ I₀ = 3.33 A. Source EMFs appear only in the **positive-sequence** network.",
    "★ Zero-sequence **line** current needs a **neutral/earth return path**; ideally none flows in a 3-wire ungrounded system; a **delta winding** lets it circulate inside but **blocks it from the line**.",
    {
     "fig": "<svg viewBox=\"0 0 880 170\" width=\"880\"><rect class=\"fs\" x=\"60\" y=\"40\" width=\"130\" height=\"50\" rx=\"6\"/><text x=\"125\" y=\"62\" text-anchor=\"middle\" class=\"b\">Positive</text><text x=\"125\" y=\"80\" text-anchor=\"middle\" class=\"m\">Z₁ (with E)</text><rect class=\"fs\" x=\"230\" y=\"40\" width=\"130\" height=\"50\" rx=\"6\"/><text x=\"295\" y=\"62\" text-anchor=\"middle\" class=\"b\">Negative</text><text x=\"295\" y=\"80\" text-anchor=\"middle\" class=\"m\">Z₂</text><rect class=\"fs\" x=\"400\" y=\"40\" width=\"130\" height=\"50\" rx=\"6\"/><text x=\"465\" y=\"62\" text-anchor=\"middle\" class=\"b\">Zero</text><text x=\"465\" y=\"80\" text-anchor=\"middle\" class=\"m\">Z₀ + 3Z_n</text><path class=\"s\" d=\"M190 65 L230 65 M360 65 L400 65\"/><path class=\"s\" d=\"M60 90 L60 120 L530 120 L530 90\"/><text x=\"600\" y=\"40\" class=\"ac b\">LG fault: networks in series</text><text x=\"600\" y=\"62\" class=\"ac\">I₁ = I₂ = I₀ = E/(Z₁+Z₂+Z₀+3Z_n)</text><text x=\"600\" y=\"84\" class=\"ac\">I_f = 3I₀</text><text x=\"600\" y=\"110\" class=\"m\">LL: Z₁ ∥ Z₂ (no zero sequence)</text><text x=\"600\" y=\"128\" class=\"m\">LLG: Z₁ + (Z₂ ∥ Z₀)</text><text x=\"600\" y=\"146\" class=\"m\">LLL: Z₁ only</text></svg>",
     "cap": "How sequence networks connect for each fault."
    },
    "★ LG example: Z₁ = Z₂ = 0.2, Z₀ = 0.05, Z_n = 0.05 pu, E = 1 ⇒ I_f = 3/(0.2 + 0.2 + 0.05 + 0.15) = **5 pu**.",
    "★ LL fault: `I_f = √3 E/(Z₁ + Z₂)`; 3-phase: `E/Z₁`.",
    "★ Sequence impedances: transformers and lines `Z₁ = Z₂` (lines Z₀ ≈ 2–3.5 Z₁); generators **Z₀ smallest** ⇒ an LG fault at a solidly earthed generator can exceed the 3-phase fault current.",
    "★ Neutral earthing: solid, resistance, reactance, **Petersen coil** (arc-suppression; `L = 1/(3ω²C)`, C = capacitance to earth per phase, cancels the capacitive earth-fault current). Ungrounded system: healthy-phase voltage rises **√3 ×** on an earth fault; arcing grounds."
   ]
  ],
  [
   "Fault Analysis",
   "Questions likely in the exam",
   [
    "Q. Most common fault? → **single line-to-ground**",
    "Q. Most severe fault? → **symmetrical 3-phase**",
    "Q. 100 MVA base, total Z 0.1 pu. Fault MVA? → **1000 MVA**",
    "Q. 10 MVA, 5 % transformer. SC MVA? → **200 MVA**",
    "Q. 10 % on 20 MVA expressed on 100 MVA? → **50 % (0.5 pu)**",
    "Q. Sequence networks for an LG fault are connected? → **in series**",
    "Q. Zero-sequence current in a 3-phase 3-wire ungrounded system? → **zero**",
    "Q. Zero-sequence current from the line through a delta winding? → **blocked**",
    "Q. Petersen coil is used for? → **arc suppression (resonant earthing)**",
    "Q. Healthy-phase voltage on an earth fault in an ungrounded system? → **√3 × phase voltage**",
    "Q. Making current ≈ ? → **2.55 × symmetrical breaking current**",
    "Q. Current-limiting reactors are connected? → **in series**",
    "Q. Symmetrical components were introduced by? → **Fortescue**",
    "Q. For a transformer, Z₁ and Z₂ are? → **equal**",
    "Q. Base impedance at 33 kV, 100 MVA? → **10.89 Ω**",
    "Q. Z₁ = Z₂ = 0.2, Z₀ = 0.05, Z_n = 0.05 pu. LG fault current? → **5 pu**"
   ]
  ],
  [
   "Rajasthan GK",
   "Temples",
   [
    [
     "Temple",
     "Place",
     "Fact"
    ],
    [
     "**Dilwara** (Vimal Vasahi 1031 — Adinath; Luna Vasahi 1230 — Neminath)",
     "Mount Abu",
     "white-marble Jain temples; Vimal Shah; Vastupal–Tejpal"
    ],
    [
     "**Harshnath**",
     "Sikar",
     "10th-century Shiva temple (Chauhan era)"
    ],
    [
     "**Ranakpur** (Chaumukha Adinath)",
     "Pali",
     "**1439**, Dharna Shah under **Rana Kumbha**, architect **Depa**; **1444 pillars**"
    ],
    [
     "**Osian**",
     "Jodhpur",
     "Sachiya Mata, Mahavira; Pratihara style; 'Bhubaneswar of Rajasthan'"
    ],
    [
     "**Kiradu**",
     "Barmer",
     "**'Khajuraho of Rajasthan'**"
    ],
    [
     "Jagat Ambika",
     "Udaipur",
     "'Khajuraho of Mewar'"
    ],
    [
     "Bhand Devra",
     "Ramgarh (Baran)",
     "'mini Khajuraho'"
    ],
    [
     "Brahma temple",
     "Pushkar",
     "the famous Brahma temple"
    ],
    [
     "Karni Mata",
     "Deshnok (Bikaner)",
     "rats (kabas); Bika's patron goddess"
    ],
    [
     "Shrinathji",
     "Nathdwara (Rajsamand)",
     "Vallabha sect; idol from Mathura under Raj Singh (1672)"
    ],
    [
     "Eklingji",
     "Kailashpuri (Udaipur)",
     "Bappa Rawal"
    ],
    [
     "Jagdish",
     "Udaipur",
     "Jagat Singh I (1651)"
    ],
    [
     "Salasar Balaji / Khatu Shyam / Mehandipur Balaji",
     "Churu / Sikar / Dausa (Dausa–Karauli border)",
     "Salasar Hanuman has beard and moustache"
    ],
    [
     "Sas-Bahu",
     "Nagda (Udaipur)",
     "twin Vaishnava temples"
    ],
    [
     "Baroli",
     "Rawatbhata (Chittorgarh)",
     "Ghateshwar temple group"
    ],
    [
     "Dargah of Khwaja Moinuddin Chishti",
     "Ajmer",
     "Urs in Rajab"
    ]
   ]
  ],
  [
   "Rajasthan GK",
   "Havelis, stepwells, chhatris",
   [
    "★ Havelis: **Patwon ki Haveli** (Jaisalmer, five havelis, Guman Chand Patwa), **Salim Singh ki Haveli** ('Jahaz Mahal', peacock-shaped roof), **Nathmal ki Haveli** (carved by brothers Hathi and Lulu) — all Jaisalmer; Shekhawati havelis (Mandawa, Nawalgarh, Fatehpur); Surana haveli (Churu); Sunehri Kothi (Tonk).",
    "★ Stepwells: **Chand Baori, Abhaneri (Dausa)** — 9th c., Raja Chand, ≈ 3,500 steps, 13 storeys; **Raniji ki Baori, Bundi** (1699, Rani Nathavati) — Bundi = 'city of stepwells'; Panna Meena ka Kund (Amer); Toorji ka Jhalra (Jodhpur); Trimukhi Baori (Udaipur).",
    "★ Chhatris: **Gaitore** (Jaipur, Kachhwahas), **Jaswant Thada** (Jodhpur, white marble, 1899; 'Taj Mahal of Marwar'), **Bada Bagh** (Jaisalmer), Devi Kund (Bikaner), Mandore devals (Jodhpur), Mahasatiyan (Ahar, Udaipur), **84-pillared chhatri** (Bundi), Moosi Maharani (Alwar), Pratap's chhatri at Bandoli (8 pillars).",
    "Water structures of the desert: **tanka/kund** (covered rainwater pit), nadi (village pond), khadin, beri."
   ]
  ],
  [
   "Rajasthan GK",
   "Questions likely in the exam",
   [
    "Q. Dilwara temples are at? → **Mount Abu**",
    "Q. Temple with 1444 pillars? → **Ranakpur**",
    "Q. Ranakpur temple architect? → **Depa**",
    "Q. 'Khajuraho of Rajasthan'? → **Kiradu (Barmer)** (Jagat's Ambika temple is also called so — 'Khajuraho of Mewar')",
    "Q. Chand Baori is at? → **Abhaneri (Dausa)**",
    "Q. 'City of stepwells'? → **Bundi**",
    "Q. Patwon ki Haveli is in? → **Jaisalmer**",
    "Q. Jaswant Thada is in? → **Jodhpur**",
    "Q. Gaitore chhatris belong to? → **Kachhwahas of Jaipur**",
    "Q. Karni Mata temple (rats) is at? → **Deshnok**",
    "Q. Osian temples are near? → **Jodhpur**"
   ]
  ]
 ]
});
