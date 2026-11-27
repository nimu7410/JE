N(19, {
 "t": "Synchronous Generator (Alternator)",
 "b": "Rajasthan: Kachhwahas, Bhatis, Hadas & Other States",
 "mock": 19,
 "asked": [
  "Synchronous machines: several questions in every Rajasthan JEn paper (2011, 2013, 2018 recalls)",
  "SSC JE: speed from poles, EMF with winding factor, pitch and distribution factors, armature reaction vs pf, regulation methods (EMF pessimistic), SCR, synchronising conditions, kW vs kVAr sharing, hydrogen cooling",
  "Rajasthan GK 2021: Mota Raja, founder of Jhalawar; often: Jaipur founded 1727, Bharmal–Akbar alliance"
 ],
 "likely": [
  "Pitch factor for a short pitch; span to remove a harmonic",
  "Excitation EMF in pu at a given pf",
  "Effect of changing excitation on an infinite bus",
  "Vidyadhar Bhattacharya; 'Uttar Bhad Kiwad'; Tonk the only Muslim state; Lohagarh 1805"
 ],
 "s": [
  [
   "Synchronous Machines",
   "Construction",
   [
    "★ **Stationary armature, rotating field**: HV armature easy to insulate, no sliding contacts for big current; only low-voltage DC to the field through slip rings.",
    "★ **Salient pole**: many poles, big diameter, short length, **low speed — hydro, diesel**; damper windings. **Cylindrical rotor**: 2 or 4 poles, long and slim, **high speed — steam/gas turbo-alternators**.",
    "★ `N_s = 120f/P`: 40 poles ⇒ **150 rpm**; 2 poles ⇒ **3000 rpm**; 6 poles at 1000 rpm ⇒ 50 Hz.",
    "★ Large turbo-alternators are commonly **hydrogen-cooled** (others: air/water): H₂ conducts heat ≈ 7 × air and is ≈ 1/14 as dense ⇒ less windage, better cooling.",
    "★ **Brushless excitation**: AC exciter + **rotating diodes** on the shaft. Others: DC exciter, static thyristor excitation. AVR controls field current.",
    "★ Rated in **kVA/MVA** (heating depends on V and I, not pf)."
   ]
  ],
  [
   "Synchronous Machines",
   "EMF and winding factors",
   [
    "★ **`E = 4.44 f Φ T K_p K_d`** (T = turns per phase). 100 turns, 0.05 Wb, K_w 0.9, 50 Hz ⇒ **≈ 999 V**.",
    "★ **Pitch factor `K_p = cos(α/2)`** (α = short-pitch angle). Span 150° ⇒ α = 30° ⇒ **0.966**.",
    "★ **Distribution factor `K_d = sin(mβ/2)/(m sin(β/2))`**; m = slots/pole/phase, β = slot angle. m = 3, β = 20° ⇒ **0.96**.",
    "★ To kill the nth harmonic, short-pitch by 1/n of the pole pitch (α = 180°/n): **5th ⇒ 4/5 span**; a 5/6 span **reduces** both 5th and 7th (K_p ≈ 0.26). nth-harmonic pitch factor `cos(nα/2)`. Full-pitch coil K_p = 1; concentrated winding K_d = 1.",
    "★ **Triplen harmonics are absent in the line voltage** of a star-connected alternator."
   ]
  ],
  [
   "Synchronous Machines",
   "Armature reaction and reactance",
   [
    [
     "Load pf",
     "Armature reaction"
    ],
    [
     "Unity",
     "cross-magnetising (distorting)"
    ],
    [
     "Zero lagging",
     "**demagnetising**"
    ],
    [
     "Zero leading",
     "**magnetising**"
    ],
    "★ **Synchronous reactance `X_s = X_l + X_a`** (leakage + armature reaction).",
    {
     "fig": "<svg viewBox=\"0 0 800 210\" width=\"800\"><path class=\"sa\" d=\"M60 130 L300 130\"/><text x=\"180\" y=\"178\" class=\"ac\">V</text><path class=\"sr\" d=\"M60 130 L116 172\"/><text x=\"120\" y=\"184\" class=\"rd\">I (lagging φ)</text><path class=\"sg\" d=\"M300 130 L360 50\"/><text x=\"366\" y=\"90\">jIX_s</text><path class=\"s\" d=\"M60 130 L360 50\" stroke-width=\"3\"/><text x=\"200\" y=\"82\" class=\"b\">E</text><text x=\"120\" y=\"152\" class=\"m\">δ</text><text x=\"470\" y=\"50\">E = V + I(R_a + jX_s)</text><text x=\"470\" y=\"74\" class=\"m\">lagging load ⇒ E &gt; V (positive regulation)</text><text x=\"470\" y=\"98\" class=\"m\">leading load ⇒ E can be &lt; V</text><text x=\"470\" y=\"130\" class=\"ac\">X_s = 1 pu, unity pf ⇒ E = 1.414 pu</text><text x=\"470\" y=\"152\" class=\"ac\">X_s = 0.6 pu, 0.8 lag ⇒ E ≈ 1.44 pu</text></svg>",
     "cap": "Phasor diagram for a lagging load."
    },
    "★ Reactances: **X″_d < X′_d < X_d**. Salient pole: X_d > X_q (slip test). **Two-reaction theory: Blondel**."
   ]
  ],
  [
   "Synchronous Machines",
   "Regulation and SCR",
   [
    "★ Regulation `(E₀ − V)/V` (480 V no-load, 400 V full-load ⇒ **20 %**); **can be negative at leading pf** (E₀ < V).",
    "★ Methods: **EMF (synchronous impedance) — pessimistic**; **MMF (ampere-turn) — optimistic**; **ZPF (Potier) — more accurate than EMF/MMF**; Potier reactance ≈ armature leakage reactance.",
    "★ From OC/SC tests at the same field current: `Z_s = V_oc/I_sc` **per phase** (400 V phase, 100 A ⇒ **4 Ω**; if 400 V is the line voltage of a star winding ⇒ 231/100 = 2.31 Ω).",
    "★ **SCR** = field current for rated OC voltage ÷ field current for rated SC current **≈ 1/X_d(saturated) in pu**. High SCR ⇒ better stability and regulation, bigger machine. Hydro 1–1.5; turbo 0.5–0.7."
   ]
  ],
  [
   "Synchronous Machines",
   "Power angle and parallel operation",
   [
    {
     "fig": "<svg viewBox=\"0 0 680 200\" width=\"680\"><path class=\"s\" d=\"M60 170 L440 170 M60 20 L60 170\"/><path class=\"sa\" d=\"M60.0,170.0 L62.0,167.7 L64.0,165.5 L66.0,163.2 L68.0,160.9 L70.0,158.7 L72.0,156.4 L74.0,154.2 L76.0,151.9 L78.0,149.7 L80.0,147.4 L82.0,145.2 L84.0,143.0 L86.0,140.8 L88.0,138.6 L90.0,136.4 L92.0,134.2 L94.0,132.0 L96.0,129.8 L98.0,127.7 L100.0,125.5 L102.0,123.4 L104.0,121.3 L106.0,119.2 L108.0,117.1 L110.0,115.1 L112.0,113.0 L114.0,111.0 L116.0,109.0 L118.0,107.0 L120.0,105.0 L122.0,103.0 L124.0,101.1 L126.0,99.2 L128.0,97.3 L130.0,95.4 L132.0,93.6 L134.0,91.8 L136.0,90.0 L138.0,88.2 L140.0,86.4 L142.0,84.7 L144.0,83.0 L146.0,81.3 L148.0,79.7 L150.0,78.1 L152.0,76.5 L154.0,74.9 L156.0,73.4 L158.0,71.9 L160.0,70.4 L162.0,69.0 L164.0,67.6 L166.0,66.2 L168.0,64.8 L170.0,63.5 L172.0,62.2 L174.0,61.0 L176.0,59.8 L178.0,58.6 L180.0,57.4 L182.0,56.3 L184.0,55.2 L186.0,54.2 L188.0,53.2 L190.0,52.2 L192.0,51.2 L194.0,50.3 L196.0,49.5 L198.0,48.6 L200.0,47.8 L202.0,47.1 L204.0,46.4 L206.0,45.7 L208.0,45.0 L210.0,44.4 L212.0,43.9 L214.0,43.3 L216.0,42.8 L218.0,42.4 L220.0,42.0 L222.0,41.6 L224.0,41.3 L226.0,41.0 L228.0,40.7 L230.0,40.5 L232.0,40.3 L234.0,40.2 L236.0,40.1 L238.0,40.0 L240.0,40.0 L242.0,40.0 L244.0,40.1 L246.0,40.2 L248.0,40.3 L250.0,40.5 L252.0,40.7 L254.0,41.0 L256.0,41.3 L258.0,41.6 L260.0,42.0 L262.0,42.4 L264.0,42.8 L266.0,43.3 L268.0,43.9 L270.0,44.4 L272.0,45.0 L274.0,45.7 L276.0,46.4 L278.0,47.1 L280.0,47.8 L282.0,48.6 L284.0,49.5 L286.0,50.3 L288.0,51.2 L290.0,52.2 L292.0,53.2 L294.0,54.2 L296.0,55.2 L298.0,56.3 L300.0,57.4 L302.0,58.6 L304.0,59.8 L306.0,61.0 L308.0,62.2 L310.0,63.5 L312.0,64.8 L314.0,66.2 L316.0,67.6 L318.0,69.0 L320.0,70.4 L322.0,71.9 L324.0,73.4 L326.0,74.9 L328.0,76.5 L330.0,78.1 L332.0,79.7 L334.0,81.3 L336.0,83.0 L338.0,84.7 L340.0,86.4 L342.0,88.2 L344.0,90.0 L346.0,91.8 L348.0,93.6 L350.0,95.4 L352.0,97.3 L354.0,99.2 L356.0,101.1 L358.0,103.0 L360.0,105.0 L362.0,107.0 L364.0,109.0 L366.0,111.0 L368.0,113.0 L370.0,115.1 L372.0,117.1 L374.0,119.2 L376.0,121.3 L378.0,123.4 L380.0,125.5 L382.0,127.7 L384.0,129.8 L386.0,132.0 L388.0,134.2 L390.0,136.4 L392.0,138.6 L394.0,140.8 L396.0,143.0 L398.0,145.2 L400.0,147.4 L402.0,149.7 L404.0,151.9 L406.0,154.2 L408.0,156.4 L410.0,158.7 L412.0,160.9 L414.0,163.2 L416.0,165.5 L418.0,167.7 L420.0,170.0\"/><path class=\"sr d\" d=\"M240 40 L240 170\"/><text x=\"240\" y=\"186\" text-anchor=\"middle\" class=\"b\">δ = 90°</text><text x=\"420\" y=\"186\" text-anchor=\"end\" class=\"m\">load angle δ →</text><text x=\"66\" y=\"30\" class=\"m\">P</text><text x=\"250\" y=\"34\" class=\"rd\">P_max = EV/X_s</text><text x=\"120\" y=\"120\" class=\"m\">stable</text><text x=\"320\" y=\"120\" class=\"m\">unstable</text><text x=\"460\" y=\"60\">P = (EV/X_s) sin δ</text><text x=\"460\" y=\"84\" class=\"m\">cylindrical rotor</text><text x=\"460\" y=\"112\" class=\"m\">salient pole adds</text><text x=\"460\" y=\"128\" class=\"m\">reluctance power ∝ sin 2δ</text></svg>",
     "cap": "Power transferred vs load angle."
    },
    "★ `P_max = EV/X_s` at δ = 90° (E 1.2, V 1, X_s 0.8 ⇒ **1.5 pu**).",
    "★ **Synchronising conditions**: equal **voltage**, equal **frequency**, same **phase sequence**, **in phase**. Equal kVA **not** needed.",
    "★ **Dark-lamp method**: close the switch when **all lamps are dark**. Synchroscope is most accurate.",
    "★ **kW share is set by the prime mover (governor/steam/water)**; **kVAr share by excitation**.",
    "★ On an **infinite bus** (fixed V and f), more excitation ⇒ machine supplies **more lagging kVAr**; under-excited ⇒ it absorbs kVAr; kW unchanged.",
    "★ **Damper windings**: stop **hunting**, reduce negative-sequence effects, help start synchronous motors.",
    "Generation voltage: typically 11 kV (small) to 21–27 kV (large units). Armature reaction at intermediate pf: lagging ⇒ demagnetising + cross-magnetising; leading ⇒ magnetising + cross-magnetising. **Slip test** (field open, near synchronous speed): `X_d = V_max/I_min`, `X_q = V_min/I_max`."
   ]
  ],
  [
   "Synchronous Machines",
   "Questions likely in the exam",
   [
    "Q. Why stationary armature and rotating field? → **HV armature easier to insulate, no HV sliding contacts**",
    "Q. Salient-pole rotors are used with? → **low-speed hydro turbines and diesel engines**",
    "Q. 40-pole, 50 Hz hydro alternator speed? → **150 rpm**",
    "Q. 2-pole turbo-alternator speed at 50 Hz? → **3000 rpm**",
    "Q. 100 turns, 0.05 Wb, K_w 0.9, 50 Hz. EMF/phase? → **≈ 999 V**",
    "Q. Coil span 150° electrical. Pitch factor? → **0.966**",
    "Q. m = 3, slot angle 20°. Distribution factor? → **≈ 0.96**",
    "Q. Span to remove the 5th harmonic? → **4/5 of pole pitch**",
    "Q. Armature reaction at zero pf lagging? → **demagnetising**",
    "Q. Synchronous reactance = ? → **leakage + armature-reaction reactance**",
    "Q. Regulation can be negative at? → **leading pf**",
    "Q. EMF method of regulation gives? → **pessimistic (higher) value**",
    "Q. SCR is approximately? → **1/X_d (pu)**",
    "Q. NOT a synchronising condition? → **equal kVA rating**",
    "Q. Dark-lamp method: switch in when? → **all lamps are dark**",
    "Q. kW sharing is changed by? → **prime-mover input**",
    "Q. More excitation on an infinite bus gives? → **more lagging reactive power**",
    "Q. E = 1.2, V = 1, X_s = 0.8 pu. P_max? → **1.5 pu**",
    "Q. Two-reaction theory was given by? → **Blondel**",
    "Q. Damper windings prevent? → **hunting**",
    "Q. Why hydrogen cooling? → **high thermal conductivity, low density**",
    "Q. Brushless excitation uses? → **AC exciter with rotating diodes**",
    "Q. Triplen harmonics in line voltage of a star alternator? → **absent**",
    "Q. Order of reactances? → **X″_d < X′_d < X_d**"
   ]
  ],
  [
   "Rajasthan GK",
   "Kachhwahas of Amer–Jaipur",
   [
    "★ Founder in Dhundhar: **Dulherai** (11th–12th c.; dates vary). **Kakil Dev** took **Amer from the Meenas**.",
    "★ **Raja Bharmal**: first Rajput ruler to accept Mughal suzerainty with a marriage alliance — **Akbar, 1562** (Harkha Bai).",
    "★ **Raja Man Singh I**: Akbar's general (Haldighati); brought **Shila Devi** idol from **Jessore (Bengal)**.",
    "★ **Mirza Raja Jai Singh**: **Treaty of Purandar (1665)** with Shivaji.",
    "★ **Sawai Jai Singh II**: founded **Jaipur, 18 November 1727**; architect **Vidyadhar Bhattacharya**; **five Jantar Mantars** (Delhi, Jaipur, Ujjain, Mathura, Varanasi); Hurda conference (1734); astronomical tables **Zij-i-Muhammadshahi**; last Ashvamedha; Nahargarh (1734); Jaivana cannon at Jaigarh.",
    "★ **Hawa Mahal (1799)**: Sawai Pratap Singh (architect Lalchand Ustad). Ram Singh II: Jaipur painted pink (1876). Man Singh II: Rajpramukh (1949)."
   ]
  ],
  [
   "Rajasthan GK",
   "Other states",
   [
    "★ **Jaisalmer** and **Sonar Qila** (Trikuta hill): **Rawal Jaisal, 1155** (Rajasthan Tourism says 1156). Bhatis = **'Uttar Bhad Kiwad'** (guardians of the northern gate). Jaisalmer's 'two and a half sakas' (the half saka under Lunkaran, 1550).",
    "★ **Bundi**: Rao Deva (1342). **Rao Surjan Hada** handed **Ranthambore** to Akbar (1569). **Kota** separated in **1631** (Rao Madho Singh); regent **Zalim Singh Jhala** later ruled Kota in practice.",
    "★ **Jhalawar**: carved out of Kota in **1838** for Zalim Singh Jhala's grandson **Madan Singh** (first ruler) — last state formed in Rajputana; Jhalrapatan town was founded by Zalim Singh.",
    "★ **Bharatpur** (Jats): Badan Singh, then **Suraj Mal** — 'Plato of the Jats' (sacked Agra, 1761); **Lohagarh fort** defied **Lord Lake (1805)**.",
    "★ **Alwar**: **Pratap Singh Naruka (1775)**. **Tonk**: the **only Muslim princely state**, **Nawab Amir Khan Pindari**.",
    "★ **Karauli**: **Yaduvanshi (Jadon)** Rajputs. Dholpur: Jat Ranas. Sirohi: Deora Chauhans. Dungarpur–Banswara: Guhil branches (Vagad)."
   ]
  ],
  [
   "Rajasthan GK",
   "Questions likely in the exam",
   [
    "Q. Founder of Kachhwaha rule in Dhundhar? → **Dulherai**",
    "Q. Amer was taken from the Meenas by? → **Kakil Dev**",
    "Q. First Rajput ruler in a marriage alliance with Akbar (1562)? → **Raja Bharmal**",
    "Q. Shila Devi idol was brought from? → **Jessore (Bengal)**",
    "Q. Treaty of Purandar (1665) was made by? → **Mirza Raja Jai Singh**",
    "Q. Jaipur was founded in 1727 by? → **Sawai Jai Singh II**",
    "Q. Chief architect of Jaipur? → **Vidyadhar Bhattacharya**",
    "Q. How many Jantar Mantars did Jai Singh II build? → **5**",
    "Q. Jaisalmer was founded in 1155 by? → **Rawal Jaisal**",
    "Q. 'Uttar Bhad Kiwad' refers to? → **Bhati rulers of Jaisalmer**",
    "Q. Kota became separate in 1631 under? → **Rao Madho Singh**",
    "Q. Jhalawar state was formed in? → **1838**",
    "Q. 'Plato of the Jats'? → **Suraj Mal of Bharatpur**",
    "Q. Fort Lord Lake failed to take in 1805? → **Lohagarh (Bharatpur)**",
    "Q. Alwar was founded in 1775 by? → **Pratap Singh Naruka**",
    "Q. Only Muslim princely state of Rajputana? → **Tonk (Amir Khan Pindari)**"
   ]
  ]
 ]
});
