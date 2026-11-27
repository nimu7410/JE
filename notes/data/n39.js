N(39, {
 "t": "Power Electronics II: Rectifiers, Choppers, Inverters & AC Controllers",
 "b": "Rajasthan: Panchayati Raj & Urban Local Bodies",
 "mock": 39,
 "asked": [
  "Power electronics: ≈ 4 (2011) and ≈ 12 (2013) questions (Rajasthan JEn)",
  "SSC JE: average output of controlled rectifiers, inversion for α > 90°, freewheeling diode, chopper duty cycle (buck/boost), inverter types and PWM, cycloconverter, AC voltage controller, ripple frequency of 3-phase converters",
  "Rajasthan GK: Panchayati Raj inaugurated at Nagaur (2 October 1959); 73rd/74th Amendments; three tiers"
 ],
 "likely": [
  "V_dc of a single-phase or 3-phase converter at given α",
  "Boost/buck output for given D",
  "Which converter changes frequency (cycloconverter)",
  "Nagaur 1959; committees (Sadiq Ali, Girdhari Lal Vyas); 50 % reservation for women"
 ],
 "s": [
  [
   "Power Electronics",
   "Converters at a glance",
   [
    [
     "Converter",
     "Converts",
     "Example"
    ],
    [
     "Rectifier (AC–DC)",
     "AC → DC (fixed or controlled)",
     "battery chargers, DC drives, HVDC"
    ],
    [
     "**Chopper (DC–DC)**",
     "fixed DC → variable DC",
     "DC traction, SMPS, solar MPPT"
    ],
    [
     "**Inverter (DC–AC)**",
     "DC → AC",
     "UPS, VFD, solar inverter, HVDC"
    ],
    [
     "**AC voltage controller**",
     "fixed AC → variable AC, same f",
     "fan regulator, light dimmer, soft starter"
    ],
    [
     "**Cycloconverter**",
     "AC f₁ → AC f₂ (usually lower) directly",
     "large slow drives (cement mills, ships)"
    ]
   ]
  ],
  [
   "Power Electronics",
   "Controlled rectifiers",
   [
    {
     "fig": "<svg viewBox=\"0 0 900 180\" width=\"900\"><path class=\"s\" d=\"M60 100 L390 100\"/><path class=\"s d\" d=\"M60.0,100.0 L62.7,96.9 L65.4,93.7 L68.1,90.6 L70.8,87.5 L73.5,84.5 L76.2,81.5 L78.9,78.5 L81.6,75.6 L84.3,72.8 L87.0,70.0 L89.7,67.3 L92.4,64.7 L95.1,62.2 L97.8,59.9 L100.5,57.6 L103.2,55.4 L105.9,53.4 L108.6,51.5 L111.3,49.7 L114.0,48.0 L116.7,46.5 L119.4,45.2 L122.1,44.0 L124.8,42.9 L127.5,42.0 L130.2,41.3 L132.9,40.7 L135.6,40.3 L138.3,40.1 L141.0,40.0 L143.7,40.1 L146.4,40.3 L149.1,40.7 L151.8,41.3 L154.5,42.0 L157.2,42.9 L159.9,44.0 L162.6,45.2 L165.3,46.5 L168.0,48.0 L170.7,49.7 L173.4,51.5 L176.1,53.4 L178.8,55.4 L181.5,57.6 L184.2,59.9 L186.9,62.2 L189.6,64.7 L192.3,67.3 L195.0,70.0 L197.7,72.8 L200.4,75.6 L203.1,78.5 L205.8,81.5 L208.5,84.5 L211.2,87.5 L213.9,90.6 L216.6,93.7 L219.3,96.9 L222.0,100.0 L224.7,103.1 L227.4,106.3 L230.1,109.4 L232.8,112.5 L235.5,115.5 L238.2,118.5 L240.9,121.5 L243.6,124.4 L246.3,127.2 L249.0,130.0 L251.7,132.7 L254.4,135.3 L257.1,137.8 L259.8,140.1 L262.5,142.4 L265.2,144.6 L267.9,146.6 L270.6,148.5 L273.3,150.3 L276.0,152.0 L278.7,153.5 L281.4,154.8 L284.1,156.0 L286.8,157.1 L289.5,158.0 L292.2,158.7 L294.9,159.3 L297.6,159.7 L300.3,159.9 L303.0,160.0 L305.7,159.9 L308.4,159.7 L311.1,159.3 L313.8,158.7 L316.5,158.0 L319.2,157.1 L321.9,156.0 L324.6,154.8 L327.3,153.5 L330.0,152.0 L332.7,150.3 L335.4,148.5 L338.1,146.6 L340.8,144.6 L343.5,142.4 L346.2,140.1 L348.9,137.8 L351.6,135.3 L354.3,132.7 L357.0,130.0 L359.7,127.2 L362.4,124.4 L365.1,121.5 L367.8,118.5 L370.5,115.5 L373.2,112.5 L375.9,109.4 L378.6,106.3 L381.3,103.1 L384.0,100.0\"/><path class=\"sa\" d=\"M60.0,100 L114.0,100 L114.0,48.0 L116.7,46.5 L119.4,45.2 L122.1,44.0 L124.8,42.9 L127.5,42.0 L130.2,41.3 L132.9,40.7 L135.6,40.3 L138.3,40.1 L141.0,40.0 L143.7,40.1 L146.4,40.3 L149.1,40.7 L151.8,41.3 L154.5,42.0 L157.2,42.9 L159.9,44.0 L162.6,45.2 L165.3,46.5 L168.0,48.0 L170.7,49.7 L173.4,51.5 L176.1,53.4 L178.8,55.4 L181.5,57.6 L184.2,59.9 L186.9,62.2 L189.6,64.7 L192.3,67.3 L195.0,70.0 L197.7,72.8 L200.4,75.6 L203.1,78.5 L205.8,81.5 L208.5,84.5 L211.2,87.5 L213.9,90.6 L216.6,93.7 L219.3,96.9 L222.0,100.0 L276.0,100 L276.0,48.0 L278.7,46.5 L281.4,45.2 L284.1,44.0 L286.8,42.9 L289.5,42.0 L292.2,41.3 L294.9,40.7 L297.6,40.3 L300.3,40.1 L303.0,40.0 L305.7,40.1 L308.4,40.3 L311.1,40.7 L313.8,41.3 L316.5,42.0 L319.2,42.9 L321.9,44.0 L324.6,45.2 L327.3,46.5 L330.0,48.0 L332.7,49.7 L335.4,51.5 L338.1,53.4 L340.8,55.4 L343.5,57.6 L346.2,59.9 L348.9,62.2 L351.6,64.7 L354.3,67.3 L357.0,70.0 L359.7,72.8 L362.4,75.6 L365.1,78.5 L367.8,81.5 L370.5,84.5 L373.2,87.5 L375.9,90.6 L378.6,93.7 L381.3,96.9 L384.0,100.0\" stroke-width=\"2.5\"/><path class=\"sr d\" d=\"M114.0 30 L114.0 170\"/><text x=\"114.0\" y=\"176\" text-anchor=\"middle\" class=\"rd\">α</text><text x=\"400\" y=\"40\" class=\"b\">Phase-controlled full converter (R load)</text><text x=\"400\" y=\"64\" class=\"ac\">V_dc = (V_m/π)(1 + cos α)  (R load / semiconverter)</text><text x=\"400\" y=\"86\" class=\"m\">fully-controlled, continuous current: V_dc = (2V_m/π) cos α</text><text x=\"400\" y=\"108\" class=\"m\">α &gt; 90° ⇒ negative V_dc ⇒ inverter mode</text><text x=\"400\" y=\"130\" class=\"m\">3-phase full: V_dc = (3√3 V_m/π) cos α = 1.35 V_L cos α</text><text x=\"400\" y=\"152\" class=\"m\">dashed: supply · blue: output after firing at α</text></svg>",
     "cap": "Firing angle α delays conduction."
    },
    "★ 1-phase half-wave (R load): `V_dc = (V_m/2π)(1 + cos α)`. 1-phase full/semi (R load): `V_dc = (V_m/π)(1 + cos α)`.",
    "★ 1-phase **fully controlled**, continuous current (highly inductive load): `V_dc = (2V_m/π) cos α` ⇒ **negative for α > 90° (inverter mode)**, used for regenerative braking/HVDC.",
    "★ 3-phase full converter: `V_dc = (3√3V_m/π) cos α = 1.35 V_L cos α` (400 V, α = 0 ⇒ 540 V). 3-phase half-wave: `1.17 V_ph cos α`.",
    "★ Output ripple frequency: 1-phase half-wave f, full-wave 2f; 3-phase half-wave 3f; **3-phase full (6-pulse) 6f = 300 Hz**.",
    "★ **Freewheeling diode**: no negative output voltage, provides a path for inductive load current (more continuous), better input pf; semiconverters have it built in.",
    "Worked (230 V, V_m = 325 V): half-wave α = 90° ⇒ **51.8 V**; full converter α = 60° (continuous) ⇒ **103.5 V**; semiconverter α = 60° ⇒ **155.3 V**; 3-phase bridge 400 V, α = 60° ⇒ **270 V**. Semiconverter works in the **first quadrant only**; a **dual converter** (two full converters back to back, α₁ + α₂ = 180°) gives four-quadrant DC drives.",
    "Source inductance causes **overlap (commutation) angle** μ, reducing V_dc. Converters draw lagging, harmonic-rich current (poor input pf at large α)."
   ]
  ],
  [
   "Power Electronics",
   "Choppers",
   [
    {
     "fig": "<svg viewBox=\"0 0 800 160\" width=\"800\"><path class=\"s\" d=\"M60 130 L360 130\"/><path class=\"sa\" d=\"M60 130 L60 50 L100 50 L100 130\"/><path class=\"sa\" d=\"M160 130 L160 50 L200 50 L200 130\"/><path class=\"sa\" d=\"M260 130 L260 50 L300 50 L300 130\"/><text x=\"80\" y=\"44\" text-anchor=\"middle\" class=\"m\">T_on</text><text x=\"130\" y=\"150\" text-anchor=\"middle\" class=\"m\">T_off</text><path class=\"sr d\" d=\"M60 98 L360 98\"/><text x=\"250\" y=\"92\" class=\"rd\">average V_o = D·V_s</text><text x=\"420\" y=\"40\" class=\"b\">DC chopper</text><text x=\"420\" y=\"62\" class=\"ac\">D = T_on/T</text><text x=\"420\" y=\"84\" class=\"m\">step-down (buck): V_o = D·V_s</text><text x=\"420\" y=\"104\" class=\"m\">step-up (boost): V_o = V_s/(1 − D)</text><text x=\"420\" y=\"124\" class=\"m\">buck–boost: V_o = −D·V_s/(1 − D)</text><text x=\"420\" y=\"144\" class=\"m\">control: PWM (fixed T) or FM (vary T)</text></svg>",
     "cap": "DC chopper output."
    },
    "★ Buck: D = 0.4, 100 V ⇒ **40 V**. Boost: D = 0.5, 100 V ⇒ **200 V**. Buck–boost output is reversed in polarity.",
    "Chopper classes A–E by quadrant (A: quadrant I motoring; B: II regeneration; C: I and II; D: I and IV; E: all four). Buck with R load: V_avg = DV_s but **V_rms = V_s√D**. Ripple falls as chopping frequency rises.",
    "Used in battery EVs, DC traction (metro), solar MPPT, SMPS."
   ]
  ],
  [
   "Power Electronics",
   "Inverters, AC controllers, cycloconverters",
   [
    "★ **VSI** (voltage-source inverter, capacitor at DC side) vs **CSI** (current-source, inductor at DC side; inherently short-circuit proof).",
    "★ Square-wave inverter output has odd harmonics; **PWM** (sinusoidal PWM) controls output voltage and pushes harmonics to high frequency (easy filtering). Output fundamental of a single-phase full-bridge square wave = `(4V_dc/π)/√2` RMS = **0.9 V_dc** (200 V DC ⇒ 180 V); half-bridge amplitude V_dc/2. Square-wave harmonics: odd only, nth harmonic = 1/n of fundamental (THD ≈ 48 %).",
    "★ 3-phase inverter: 180° conduction (3 switches on) or 120° conduction (2 on). Used in **VFDs** with V/f control.",
    "★ **AC voltage controller**: integral-cycle (ON-OFF, heaters; `V_o = V_s√k`, k = ON fraction) or phase control (TRIAC — fans, dimmers; R load `V_o = V_s√[(π − α + sin2α/2)/π]` ⇒ 230 V, α = 90° gives **162.6 V**); output frequency = input frequency.",
    "★ **Cycloconverter**: direct AC–AC frequency change (normally step-down, up to ≈ ⅓ of input f); no DC link; large low-speed drives.",
    "UPS: online (double conversion, normally through the inverter; static bypass on fault) vs offline (inverter only on failure). SMPS: high-frequency switching ⇒ small transformer, high efficiency."
   ]
  ],
  [
   "Power Electronics",
   "Questions likely in the exam",
   [
    "Q. 1-phase full converter output, continuous current? → **(2V_m/π) cos α**",
    "Q. Firing angle for inverter operation? → **α > 90°**",
    "Q. 3-phase full converter, 400 V, α = 0. Output? → **≈ 540 V**",
    "Q. Ripple frequency of a 3-phase full converter on 50 Hz? → **300 Hz**",
    "Q. Role of a freewheeling diode? → **no negative voltage, continuous current, better pf**",
    "Q. Buck chopper, D = 0.4, 100 V. Output? → **40 V**",
    "Q. Boost chopper, D = 0.5, 100 V. Output? → **200 V**",
    "Q. Device converting DC to AC? → **inverter**",
    "Q. Direct AC–AC frequency changer? → **cycloconverter**",
    "Q. Fan regulator circuit is an? → **AC voltage controller (TRIAC)**",
    "Q. Why PWM in inverters? → **voltage control and lower harmonics**",
    "Q. Inverter that is short-circuit proof? → **current-source inverter**",
    "Q. Overlap angle is caused by? → **source inductance**",
    "Q. 1-phase half-wave, 230 V, α = 90°, R load. V_dc? → **≈ 51.8 V**",
    "Q. Full-bridge inverter on 200 V DC. Fundamental RMS? → **180 V**",
    "Q. AC voltage controller, 230 V, α = 90°, R load. V_o? → **≈ 162.6 V**"
   ]
  ],
  [
   "Rajasthan GK",
   "Panchayati Raj",
   [
    "★ India's Panchayati Raj was **inaugurated by PM Nehru at Bagdari village, Nagaur on 2 October 1959** (Balwant Rai Mehta committee model). Rajasthan was the first state; Andhra Pradesh followed (11 October 1959).",
    "★ **Three tiers**: Gram Panchayat (village; Sarpanch), Panchayat Samiti (block; Pradhan), Zila Parishad (district; Zila Pramukh).",
    "★ **73rd Amendment (1992, in force 24 April 1993)**: Part IX, Articles 243–243O, **Eleventh Schedule (29 subjects)**; Rajasthan Panchayati Raj Act **1994**.",
    "★ Reservation for **women: 50 %** in Rajasthan (since 2008); SC/ST by population; OBC up to 21 %.",
    "Committees on PRIs in Rajasthan: Sadiq Ali (1964), Girdhari Lal Vyas (1973); national: Ashok Mehta (1977, two-tier), L.M. Singhvi (1986, constitutional status). Heads: Sarpanch directly elected; Pradhan and Zila Pramukh indirectly. Officers: Gram Vikas Adhikari (Gram Panchayat), **BDO/Vikas Adhikari** (Samiti), **CEO** (Zila Parishad). Minimum age to contest 21. Minimum education qualification for candidates (2015) was later withdrawn (2019); the **two-child norm** for PRI and municipal elections was removed in **March 2026**.",
    "Gram Sabha: all registered voters of the panchayat area; legally at least 2 meetings a year (department orders 4 — 26 Jan, 1 May, 15 Aug, 2 Oct); quorum one-tenth. State Election Commission conducts elections (Art. 243K, 243ZA); State Finance Commission **recommends** fund sharing. Term 5 years; election within 6 months of dissolution."
   ]
  ],
  [
   "Rajasthan GK",
   "Urban local bodies",
   [
    "★ **74th Amendment (1992, in force 1 June 1993)**: Part IXA, Articles 243P–243ZG, **Twelfth Schedule (18 subjects)**. Rajasthan Municipalities Act **2009**.",
    "★ First municipality in Rajasthan: **Mount Abu (1864)**.",
    "Types: **Municipal Corporation** (large cities such as Jaipur, Jodhpur, Kota, Ajmer, Bikaner, Udaipur; Mayor), **Municipal Council** (Sabhapati), **Municipal Board** (Adhyaksha).",
    "District Planning Committee (Art. 243ZD) and Metropolitan Planning Committee (243ZE). Smart Cities in Rajasthan: Jaipur, Udaipur, Kota, Ajmer."
   ]
  ],
  [
   "Rajasthan GK",
   "Questions likely in the exam",
   [
    "Q. Panchayati Raj was inaugurated at? → **Bagdari, Nagaur**",
    "Q. Date of inauguration? → **2 October 1959**",
    "Q. Committee whose model was adopted? → **Balwant Rai Mehta**",
    "Q. Head of a Panchayat Samiti? → **Pradhan**",
    "Q. Head of a Zila Parishad? → **Zila Pramukh**",
    "Q. Subjects in the Eleventh Schedule? → **29**",
    "Q. Rajasthan Panchayati Raj Act year? → **1994**",
    "Q. Women's reservation in Rajasthan PRIs? → **50 %**",
    "Q. Subjects in the Twelfth Schedule? → **18**",
    "Q. Rajasthan Municipalities Act year? → **2009**",
    "Q. First municipality in Rajasthan? → **Mount Abu (1864)**",
    "Q. Committee that reviewed Rajasthan PRIs in 1964? → **Sadiq Ali**"
   ]
  ]
 ]
});
