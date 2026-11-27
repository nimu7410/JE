N(18, {
 "t": "Induction Motor II: Starting, Speed Control & Single-phase Motors",
 "b": "Rajasthan: Rathores of Marwar & Bikaner",
 "mock": 18,
 "asked": [
  "2011 (Rajasthan JEn): star-delta starting, single-phase motor types; 2013: capacitor-start motor",
  "SSC JE: DOL 5–7×, star-delta ⅓, autotransformer x², V/f control, cascade speed, double-cage rotor, why 1-phase IM is not self-starting, ceiling-fan PSC motor, shaded-pole direction, single phasing",
  "Rajasthan GK: Jodhpur 1459, Bikaner 1488, Giri-Sumel 1544, Durgadas, Junagarh"
 ],
 "likely": [
  "Starting torque with star–delta from DOL torque",
  "Cascade speed of two motors",
  "Which single-phase motor for which appliance",
  "'Forgotten hero' Chandrasen; 'Ruthi Rani'; Ganga Risala"
 ],
 "s": [
  [
   "Induction Machines",
   "Starting 3-phase motors",
   [
    {
     "fig": "<svg viewBox=\"0 0 700 190\" width=\"700\"><rect class=\"fs\" x=\"20\" y=\"30\" width=\"150\" height=\"110\" rx=\"8\"/><text x=\"95\" y=\"54\" text-anchor=\"middle\" class=\"b\">DOL</text><text x=\"95\" y=\"80\" text-anchor=\"middle\">I = 5–7 × FL</text><text x=\"95\" y=\"102\" text-anchor=\"middle\" class=\"m\">full starting torque</text><text x=\"95\" y=\"124\" text-anchor=\"middle\" class=\"m\">small motors</text><rect class=\"fs\" x=\"190\" y=\"30\" width=\"150\" height=\"110\" rx=\"8\"/><text x=\"265\" y=\"54\" text-anchor=\"middle\" class=\"b\">Star–delta</text><text x=\"265\" y=\"80\" text-anchor=\"middle\">I and T = ⅓ DOL</text><text x=\"265\" y=\"102\" text-anchor=\"middle\" class=\"m\">delta-run motors only</text><text x=\"265\" y=\"124\" text-anchor=\"middle\" class=\"m\">2-step</text><rect class=\"fs\" x=\"360\" y=\"30\" width=\"150\" height=\"110\" rx=\"8\"/><text x=\"435\" y=\"54\" text-anchor=\"middle\" class=\"b\">Autotransformer</text><text x=\"435\" y=\"80\" text-anchor=\"middle\">I_line, T = x² DOL</text><text x=\"435\" y=\"102\" text-anchor=\"middle\" class=\"m\">x = tap fraction</text><text x=\"435\" y=\"124\" text-anchor=\"middle\" class=\"m\">adjustable</text><rect class=\"fs\" x=\"530\" y=\"30\" width=\"150\" height=\"110\" rx=\"8\"/><text x=\"605\" y=\"54\" text-anchor=\"middle\" class=\"b\">Rotor resistance</text><text x=\"605\" y=\"80\" text-anchor=\"middle\">high T, low I</text><text x=\"605\" y=\"102\" text-anchor=\"middle\" class=\"m\">slip-ring only</text><text x=\"605\" y=\"124\" text-anchor=\"middle\" class=\"m\">T_st up to T_max</text><text x=\"350\" y=\"170\" text-anchor=\"middle\" class=\"ac\">soft starter: thyristors ramp up voltage · VFD: best (ramps V and f)</text></svg>",
     "cap": "Four starters compared."
    },
    "★ Star–delta: DOL torque 1.8 × FL ⇒ star–delta **0.6 × FL**. Autotransformer at 60 % tap ⇒ line current and torque **0.36 × DOL**.",
    "★ Worked: I_sc = 6 I_fl, full-load slip 4 % ⇒ DOL `T_st = 6² × 0.04 = 1.44 T_fl`; star–delta ⇒ **0.48 T_fl**.",
    "In star at start, each phase gets 1/√3 of the voltage and current it would get in delta.",
    "Stator resistance/reactance starter: resistors waste power, reactors worsen pf; both give `T_st = x² T_DOL`. Autotransformer: **motor current = x·I_DOL, supply current = x²·I_DOL**."
   ]
  ],
  [
   "Induction Machines",
   "Speed control",
   [
    "`N = (120f/P)(1 − s)` ⇒ change f, P or s.",
    "★ `T_max ∝ (V/f)²`: at fixed V a higher f lowers T_max.",
    "★ **V/f constant** (VFD) keeps **air-gap flux constant** ⇒ same max torque below base speed; above base speed V stays at rated (field weakening).",
    "★ **Pole changing**: only **discrete speeds**, **squirrel-cage** motors. **Dahlander** winding: **2 : 1** speeds from one winding.",
    "★ **Cascade**: cumulative `N = 120f/(P₁ + P₂)` — 6-pole + 4-pole on 50 Hz ⇒ **600 rpm** (synchronous speed of the set; actual speed slightly lower); differential `120f/(P₁ − P₂)`.",
    "★ **Slip-power recovery** (Kramer, Scherbius) and rotor resistance: **slip-ring** motors only.",
    "Stator-voltage control: small range (fans, pumps).",
    "Braking: **plugging** (swap two leads), DC injection (dynamic), regenerative (above N_s)."
   ]
  ],
  [
   "Induction Machines",
   "Tests, rotors, faults",
   [
    "★ **No-load test** ⇒ core + friction loss, magnetising branch (like transformer OC). **Blocked-rotor test** ⇒ copper loss, equivalent impedance (like **SC test**).",
    "★ **Circle diagram** = from **no-load and blocked-rotor** test data.",
    "★ **Double cage**: **outer — high R, low X** (start); **inner — low R, high X** (run). **Deep bar**: skin effect at start raises rotor R ⇒ high starting torque.",
    "★ **Single phasing** while running: keeps running but healthy lines carry ≈ √3 × more current ⇒ overheating; won't start from rest. Protection: single-phasing preventer / overload relay.",
    "★ **Induction generator**: driven **above N_s** (negative slip); needs **reactive power** from grid or capacitors (wind, small hydro)."
   ]
  ],
  [
   "Induction Machines",
   "Single-phase motors",
   [
    "★ **Not self-starting**: a single winding makes a **pulsating field** = two equal fields rotating opposite ways (**double revolving field theory**) ⇒ zero starting torque.",
    {
     "fig": "<svg viewBox=\"0 0 760 200\" width=\"760\"><path class=\"s\" d=\"M40 40 L300 40 M40 170 L300 170\"/><text x=\"30\" y=\"44\" text-anchor=\"end\" class=\"b\">L</text><text x=\"30\" y=\"174\" text-anchor=\"end\" class=\"b\">N</text><path class=\"sa\" d=\"M120 40 L120 70 q12 7 0 14 q12 7 0 14 q12 7 0 14 q12 7 0 14 L120 170\"/><text x=\"112\" y=\"110\" text-anchor=\"end\" class=\"ac\">main</text><path class=\"s\" d=\"M230 40 L230 62 M218 62 L242 62 M218 70 L242 70 M230 70 L230 86\"/><text x=\"252\" y=\"70\" class=\"m\">C</text><path class=\"s\" d=\"M230 86 L236 100 M230 106 L230 112\"/><text x=\"246\" y=\"104\" class=\"m\">switch</text><path class=\"sr\" d=\"M230 112 q12 7 0 14 q12 7 0 14 q12 7 0 14 L230 170\"/><text x=\"252\" y=\"140\" class=\"rd\">auxiliary</text><text x=\"420\" y=\"50\" class=\"b\">Capacitor-start motor</text><text x=\"420\" y=\"74\">I_main and I_aux ≈ 90° apart</text><text x=\"420\" y=\"96\">⇒ high starting torque</text><text x=\"420\" y=\"122\" class=\"m\">switch opens at 70–80 % of N_s</text><text x=\"420\" y=\"146\" class=\"m\">reverse: swap either winding</text><text x=\"420\" y=\"170\" class=\"m\">uses: refrigerators, compressors, pumps</text></svg>",
     "cap": "Capacitor-start induction motor."
    },
    [
     "Motor",
     "Starting torque",
     "Uses"
    ],
    [
     "Split-phase (aux winding: high R, low X)",
     "moderate",
     "washing machines, blowers"
    ],
    [
     "**Capacitor-start**",
     "**high**",
     "**refrigerators, compressors**, pumps"
    ],
    [
     "Capacitor-start capacitor-run",
     "high; best running pf and efficiency, quieter",
     "air-conditioners"
    ],
    [
     "**Permanent split capacitor (PSC)**",
     "low",
     "**ceiling fans**, coolers"
    ],
    [
     "Shaded pole",
     "very low",
     "small exhaust fans, hair dryers, toys"
    ],
    [
     "Universal (series, AC/DC)",
     "high, high speed",
     "mixers, drills, vacuum cleaners"
    ],
    "★ Shaded-pole motor turns **from the unshaded part to the shaded part** of the pole.",
    "★ Reverse a split-phase/capacitor motor: swap **either** main **or** auxiliary winding leads.",
    "Capacitors: **start** — AC electrolytic, 70–300 μF, short duty; **run** — paper/polypropylene, continuous duty, a few to tens of μF depending on the motor (ceiling fan ≈ 2–3.5 μF)."
   ]
  ],
  [
   "Induction Machines",
   "Questions likely in the exam",
   [
    "Q. DOL starting current of a cage motor? → **5–7 × full-load**",
    "Q. Star–delta reduces starting current and torque to? → **⅓**",
    "Q. Autotransformer starter at 60 % tap. Supply current and torque? → **0.36 × DOL**",
    "Q. Rotor resistance starters are for? → **slip-ring motors**",
    "Q. DOL torque 1.8 × FL. With star–delta? → **0.6 × FL**",
    "Q. Soft starter works by? → **ramping voltage with back-to-back thyristors**",
    "Q. Pole changing gives? → **discrete speeds; cage motors**",
    "Q. Why keep V/f constant? → **constant air-gap flux**",
    "Q. 6-pole and 4-pole in cumulative cascade, 50 Hz. Speed? → **600 rpm**",
    "Q. Dahlander winding gives? → **two speeds, 2 : 1**",
    "Q. Blocked-rotor test resembles? → **transformer SC test**",
    "Q. Circle diagram is drawn from? → **no-load and blocked-rotor tests**",
    "Q. Outer cage of a double-cage rotor has? → **high R, low X**",
    "Q. Induction generator needs? → **speed above N_s and reactive power**",
    "Q. Why is a 1-phase IM not self-starting? → **pulsating field, zero net starting torque**",
    "Q. Aux winding of a split-phase motor? → **high R, low X**",
    "Q. Motor for refrigerators and compressors? → **capacitor-start**",
    "Q. Ceiling fans use? → **PSC motor**",
    "Q. Shaded-pole rotor turns? → **from unshaded to shaded part**",
    "Q. Centrifugal switch opens at? → **70–80 % of N_s**",
    "Q. One line opens while a loaded 3-phase motor runs? → **keeps running (if load allows) with ≈ √3 × current, overheats**",
    "Q. Plugging an IM is done by? → **swapping two supply leads**"
   ]
  ],
  [
   "Rajasthan GK",
   "Rathores of Marwar",
   [
    "★ Founder **Rao Siha** (13th c.). **Rao Chunda** made **Mandore** the capital. **Rao Jodha** founded **Jodhpur (1459)**; **Mehrangarh** on **Chidiyatunk** hill.",
    "Siha's Bithu inscription (1273). Bikaner's Jaitsi beat Kamran at **Rati Ghati, Bikaner (1534)**; Maldev killed Jaitsi at **Saheba/Pahoba (1542)**.",
    "★ **Rao Maldev**: **Giri-Sumel (1544) against Sher Shah Suri**; generals **Jaita and Kumpa** died. Queen **Umade = 'Ruthi Rani'**.",
    "★ **Rao Chandrasen**: **'forgotten hero of Marwar'** — never accepted Mughal rule.",
    "★ **Mota Raja Udai Singh**: first Marwar ruler to accept Mughal suzerainty. Bikaner's Kalyanmal attended Akbar's Nagaur Darbar (1570).",
    "★ **Jaswant Singh I**: wrote **'Bhasha Bhushan'**; fought **Aurangzeb at Dharmat (1658)**.",
    "★ **Veer Durgadas Rathore** protected and restored **Ajit Singh**; his chhatri is at Ujjain (Kshipra bank). Ajit Singh was born after Jaswant Singh I died at Jamrud (1678).",
    "Akbar's **Nagaur Darbar (1570)**: many Rajput rulers accepted Mughal suzerainty. Jaswant Thada (Jodhpur): built by Sardar Singh in memory of **Jaswant Singh II** (begun 1899).",
    "Umaid Singh: Umaid Bhawan Palace (built as famine relief)."
   ]
  ],
  [
   "Rajasthan GK",
   "Bikaner and Kishangarh",
   [
    "★ **Rao Bika** founded **Bikaner (1488)** with Karni Mata's blessing (Deshnok). Anup Singh: Anup Sanskrit Library. **Rai Singh** built **Junagarh fort** (originally Chintamani, 1589–94).",
    "★ **Prithviraj Rathore (Bikaner)** wrote the Dingal classic **'Veli Krisan Rukmani ri'** (Tessitori called him the 'Horace of Dingal'). Rao Lunkaran: 'Kalyug ka Karna'.",
    "★ **Karan Singh**: title **'Jangaldhar Badshah'**. **Maharaja Ganga Singh**: **Ganga Risala (camel corps)**, Gang Canal (1927), signed the Treaty of Versailles, first Chancellor of the Chamber of Princes.",
    "★ **Kishangarh** founded **1609 by Kishan Singh**."
   ]
  ],
  [
   "Rajasthan GK",
   "Questions likely in the exam",
   [
    "Q. Founder of Rathore rule in Marwar? → **Rao Siha**",
    "Q. Jodhpur was founded in 1459 by? → **Rao Jodha**",
    "Q. Mehrangarh stands on? → **Chidiyatunk hill**",
    "Q. Bikaner was founded in 1488 by? → **Rao Bika**",
    "Q. Battle of Giri-Sumel (1544) was against? → **Sher Shah Suri**",
    "Q. Maldev's generals at Giri-Sumel? → **Jaita and Kumpa**",
    "Q. 'Ruthi Rani'? → **Umade, queen of Maldev**",
    "Q. 'Forgotten hero of Marwar'? → **Rao Chandrasen**",
    "Q. First Marwar ruler to accept Mughal suzerainty? → **Mota Raja Udai Singh**",
    "Q. 'Bhasha Bhushan' was written by? → **Jaswant Singh I**",
    "Q. Durgadas Rathore protected? → **Ajit Singh**",
    "Q. Junagarh fort was built by? → **Rai Singh**",
    "Q. 'Jangaldhar Badshah'? → **Karan Singh of Bikaner**",
    "Q. Ganga Risala was a? → **camel corps**",
    "Q. 'Veli Krisan Rukmani ri' author? → **Prithviraj Rathore**"
   ]
  ]
 ]
});
