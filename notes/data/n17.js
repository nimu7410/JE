N(17, {
 "t": "Induction Motor I: Principle, Slip, Power Flow & Torque",
 "b": "Rajasthan: Guhilas & Sisodias of Mewar",
 "mock": 17,
 "asked": [
  "2011 (Rajasthan JEn): slip, rotor frequency, synchronous speed; 2013: torque–slip",
  "SSC JE every year: N_s = 120f/P, slip and rotor frequency, air-gap power split 1 : s : (1 − s), T_max at s = R₂/X₂ independent of R₂, T ∝ V², T_st/T_max, why an IM can't run at N_s",
  "Rajasthan GK: Haldighati, Kumbha's works, Rana Sanga's battles, 'Chetavani ra Chungatya' (2013)"
 ],
 "likely": [
  "Rotor copper loss from input and stator loss",
  "Number of poles from full-load speed",
  "Torque at reduced voltage",
  "Vijay Stambh builder and reason; Dewair 'Marathon of Mewar'; Udaipur founded 1559"
 ],
 "s": [
  [
   "Induction Machines",
   "Principle",
   [
    "★ 3-phase currents in a 3-phase winding ⇒ **rotating field** of constant magnitude **1.5Φ_m** at **`N_s = 120f/P`** (4-pole, 50 Hz ⇒ 1500 rpm).",
    "★ Reverse rotation: **swap any two supply leads**.",
    "★ Rotor can **never reach N_s**: no relative motion ⇒ no EMF ⇒ no current ⇒ no torque ('asynchronous').",
    "★ IM = **transformer with a short-circuited, rotating secondary**. Rotor field turns at N_s relative to the stator (locked with stator field)."
   ]
  ],
  [
   "Induction Machines",
   "Slip and rotor quantities",
   [
    [
     "Poles",
     "2",
     "4",
     "6",
     "8"
    ],
    [
     "N_s at 50 Hz (rpm)",
     "3000",
     "1500",
     "1000",
     "750"
    ],
    "★ **`s = (N_s − N)/N_s`** (1440 on 1500 ⇒ 4 %). Full-load slip **3–5 %**; no-load slip ≈ 0.5 %. 6-pole at 3 % slip ⇒ **970 rpm**.",
    "★ Rotor frequency **`f₂ = sf`** (4 % ⇒ 2 Hz). Rotor EMF `sE₂` (100 V ⇒ 5 V at 5 %). Rotor reactance `sX₂`.",
    "★ Poles from speed: 960 rpm, 50 Hz ⇒ N_s = 1000 ⇒ **6 poles** (N_s just above the running speed).",
    "★ At standstill (s = 1) rotor frequency = supply frequency (50 Hz).",
    "★ Rotor iron loss is negligible in running (**rotor frequency is very low**).",
    "Slip regions: 0 < s < 1 motor; s < 0 generator; **s > 1 braking (plugging)** — just after reversing two phases s ≈ 2 − s_old (between 1 and 2).",
    "Rotor current `I₂ = sE₂/√(R₂² + s²X₂²)`; torque (stator impedance neglected) `T = 3sE₂²R₂/[ω_s(R₂² + s²X₂²)]`. With a constant load torque, **0 < s < s_m is stable**, s_m < s < 1 unstable."
   ]
  ],
  [
   "Induction Machines",
   "Power flow",
   [
    {
     "fig": "<svg viewBox=\"0 0 700 150\" width=\"700\"><rect class=\"fs\" x=\"10\" y=\"40\" width=\"110\" height=\"44\" rx=\"6\"/><text x=\"65.0\" y=\"60\" text-anchor=\"middle\" class=\"b\">Input</text><text x=\"65.0\" y=\"76\" text-anchor=\"middle\" class=\"m\">√3VI cos φ</text><rect class=\"fs\" x=\"170\" y=\"40\" width=\"130\" height=\"44\" rx=\"6\"/><text x=\"235.0\" y=\"60\" text-anchor=\"middle\" class=\"b\">Air-gap power</text><text x=\"235.0\" y=\"76\" text-anchor=\"middle\" class=\"m\">P_g</text><rect class=\"fs\" x=\"360\" y=\"40\" width=\"150\" height=\"44\" rx=\"6\"/><text x=\"435.0\" y=\"60\" text-anchor=\"middle\" class=\"b\">Mechanical</text><text x=\"435.0\" y=\"76\" text-anchor=\"middle\" class=\"m\">(1 − s)P_g</text><rect class=\"fs\" x=\"560\" y=\"40\" width=\"120\" height=\"44\" rx=\"6\"/><text x=\"620.0\" y=\"60\" text-anchor=\"middle\" class=\"b\">Output</text><text x=\"620.0\" y=\"76\" text-anchor=\"middle\" class=\"m\">shaft</text><path class=\"s\" d=\"M120 62 L170 62 M300 62 L360 62 M510 62 L560 62\"/><path class=\"sr\" d=\"M145 62 L145 118\"/><text x=\"145\" y=\"134\" text-anchor=\"middle\" class=\"rd\">stator Cu + iron</text><path class=\"sr\" d=\"M330 62 L330 118\"/><text x=\"330\" y=\"134\" text-anchor=\"middle\" class=\"rd\">rotor Cu = sP_g</text><path class=\"sr\" d=\"M535 62 L535 118\"/><text x=\"535\" y=\"134\" text-anchor=\"middle\" class=\"rd\">friction, windage</text><text x=\"350\" y=\"22\" text-anchor=\"middle\" class=\"ac\">P_g : rotor Cu loss : mechanical power = 1 : s : (1 − s)</text></svg>",
     "cap": "Where the input power goes."
    },
    "★ P_g = 10 kW, s = 4 % ⇒ rotor Cu **400 W**, mechanical **9.6 kW**. Input 20 kW, stator loss 1 kW, s = 5 % ⇒ rotor Cu **950 W**.",
    "★ Torque **`T = P_g/ω_s`** (10 kW at 1500 rpm ⇒ **63.7 N·m**). Rotor efficiency ≈ `1 − s = N/N_s`.",
    "★ Input 50 kW, stator loss 2 kW, s = 3 % ⇒ rotor Cu = 0.03 × 48 = **1.44 kW**. More rotor resistance ⇒ more rotor loss ⇒ lower efficiency.",
    "★ Gross torque `T = P_m/ω` (= P_g/ω_s).",
    "★ Load resistance in the equivalent circuit **`R₂′(1 − s)/s`** (0.2 Ω at s = 0.04 ⇒ 4.8 Ω)."
   ]
  ],
  [
   "Induction Machines",
   "Torque–slip",
   [
    {
     "fig": "<svg viewBox=\"0 0 700 230\" width=\"700\"><path class=\"s\" d=\"M60 110 L460 110 M352 20 L352 200\"/><path class=\"sa\" d=\"M80.0,90.3 L81.7,90.2 L83.4,90.1 L85.1,89.9 L86.8,89.8 L88.5,89.7 L90.2,89.6 L91.9,89.4 L93.6,89.3 L95.3,89.2 L97.0,89.0 L98.7,88.9 L100.4,88.8 L102.1,88.6 L103.8,88.5 L105.5,88.3 L107.2,88.2 L108.9,88.1 L110.6,87.9 L112.3,87.8 L114.0,87.6 L115.7,87.4 L117.4,87.3 L119.1,87.1 L120.8,87.0 L122.5,86.8 L124.2,86.6 L125.9,86.5 L127.6,86.3 L129.3,86.1 L131.0,86.0 L132.7,85.8 L134.4,85.6 L136.1,85.4 L137.8,85.2 L139.5,85.0 L141.2,84.8 L142.9,84.7 L144.6,84.5 L146.3,84.3 L148.0,84.1 L149.7,83.8 L151.4,83.6 L153.1,83.4 L154.8,83.2 L156.5,83.0 L158.2,82.8 L159.9,82.5 L161.6,82.3 L163.3,82.1 L165.0,81.8 L166.7,81.6 L168.4,81.4 L170.1,81.1 L171.8,80.8 L173.5,80.6 L175.2,80.3 L176.9,80.1 L178.6,79.8 L180.3,79.5 L182.0,79.2 L183.7,78.9 L185.4,78.7 L187.1,78.4 L188.8,78.1 L190.5,77.7 L192.2,77.4 L193.9,77.1 L195.6,76.8 L197.3,76.5 L199.0,76.1 L200.7,75.8 L202.4,75.4 L204.1,75.1 L205.8,74.7 L207.5,74.3 L209.2,73.9 L210.9,73.6 L212.6,73.2 L214.3,72.8 L216.0,72.4 L217.7,71.9 L219.4,71.5 L221.1,71.1 L222.8,70.6 L224.5,70.2 L226.2,69.7 L227.9,69.2 L229.6,68.7 L231.3,68.2 L233.0,67.7 L234.7,67.2 L236.4,66.7 L238.1,66.1 L239.8,65.6 L241.5,65.0 L243.2,64.4 L244.9,63.9 L246.6,63.3 L248.3,62.6 L250.0,62.0 L251.7,61.4 L253.4,60.7 L255.1,60.0 L256.8,59.3 L258.5,58.6 L260.2,57.9 L261.9,57.1 L263.6,56.4 L265.3,55.6 L267.0,54.8 L268.7,54.0 L270.4,53.2 L272.1,52.4 L273.8,51.5 L275.5,50.6 L277.2,49.7 L278.9,48.8 L280.6,47.9 L282.3,47.0 L284.0,46.0 L285.7,45.0 L287.4,44.1 L289.1,43.1 L290.8,42.1 L292.5,41.1 L294.2,40.1 L295.9,39.1 L297.6,38.1 L299.3,37.1 L301.0,36.2 L302.7,35.2 L304.4,34.3 L306.1,33.5 L307.8,32.7 L309.5,32.0 L311.2,31.3 L312.9,30.8 L314.6,30.4 L316.3,30.1 L318.0,30.0 L319.7,30.1 L321.4,30.4 L323.1,31.0 L324.8,32.0 L326.5,33.2 L328.2,34.8 L329.9,36.9 L331.6,39.4 L333.3,42.4 L335.0,46.0 L336.7,50.1 L338.4,54.8 L340.1,60.1 L341.8,66.0 L343.5,72.4 L345.2,79.2 L346.9,86.5 L348.6,94.2 L350.3,102.0 L352.0,110.0 L353.7,118.0 L355.4,125.8 L357.1,133.5 L358.8,140.8 L360.5,147.6 L362.2,154.0 L363.9,159.9 L365.6,165.2 L367.3,169.9 L369.0,174.0 L370.7,177.6 L372.4,180.6 L374.1,183.1 L375.8,185.2 L377.5,186.8 L379.2,188.0 L380.9,189.0 L382.6,189.6 L384.3,189.9 L386.0,190.0 L387.7,189.9 L389.4,189.6 L391.1,189.2 L392.8,188.7 L394.5,188.0 L396.2,187.3 L397.9,186.5 L399.6,185.7 L401.3,184.8 L403.0,183.8 L404.7,182.9 L406.4,181.9 L408.1,180.9 L409.8,179.9 L411.5,178.9 L413.2,177.9 L414.9,176.9 L416.6,175.9 L418.3,175.0 L420.0,174.0 L421.7,173.0 L423.4,172.1 L425.1,171.2 L426.8,170.3 L428.5,169.4 L430.2,168.5 L431.9,167.6 L433.6,166.8 L435.3,166.0 L437.0,165.2 L438.7,164.4 L440.4,163.6 L442.1,162.9 L443.8,162.1 L445.5,161.4 L447.2,160.7 L448.9,160.0 L450.6,159.3 L452.3,158.6 L454.0,158.0\"/><path class=\"s d\" d=\"M182 20 L182 200\"/><text x=\"182\" y=\"216\" text-anchor=\"middle\" class=\"m\">s = 1 (standstill)</text><text x=\"352\" y=\"216\" text-anchor=\"middle\" class=\"m\">s = 0 (N_s)</text><circle class=\"fr\" cx=\"318\" cy=\"30\" r=\"4\"/><text x=\"312\" y=\"24\" text-anchor=\"end\" class=\"rd\">T_max at s = R₂/X₂</text><text x=\"267\" y=\"100\" text-anchor=\"middle\" class=\"m\">motoring</text><text x=\"131\" y=\"100\" text-anchor=\"middle\" class=\"m\">braking</text><text x=\"403\" y=\"100\" text-anchor=\"middle\" class=\"m\">generating</text><text x=\"480\" y=\"40\">T ∝ s near N_s (stable)</text><text x=\"480\" y=\"62\">T ∝ 1/s at high slip</text><text x=\"480\" y=\"90\" class=\"ac\">T_max independent of R₂</text><text x=\"480\" y=\"112\" class=\"m\">more R₂ ⇒ T_max at higher slip</text><text x=\"480\" y=\"140\" class=\"m\">T ∝ V² · T_st max when R₂ = X₂</text></svg>",
     "cap": "Torque against slip."
    },
    "★ **`T ∝ V²`**: 10 % lower voltage ⇒ **81 %** torque at the same slip (starting and maximum torque also ≈ 81 %); with a fixed load the slip rises instead.",
    "★ **`s_m = R₂/X₂`**; `T_max = 3E₂²/(2ω_sX₂)` — **independent of R₂**. Adding rotor resistance moves T_max to a higher slip. (Stator impedance neglected; E₂, X₂ = standstill rotor values per phase.)",
    "★ **Starting torque is maximum when R₂ = X₂**.",
    "★ `T_st/T_fl = (I_st/I_fl)² × s_fl` (used on Day 18).",
    "★ `T_st/T_max = 2s_m/(1 + s_m²)` (s_m = 0.2 ⇒ **0.385**). `T/T_max = 2ss_m/(s² + s_m²)` (s = 0.04, s_m = 0.16 ⇒ 0.47).",
    "★ Load above T_max ⇒ motor **stalls**. Breakdown torque ≈ 2–3 × full-load torque.",
    "At constant V/f, T_max stays ≈ constant (basis of VFDs); at low frequency the stator drop needs **voltage boost**."
   ]
  ],
  [
   "Induction Machines",
   "Construction",
   [
    "★ **Squirrel cage**: bars + end rings; robust, cheap. **Skewed bars**: less noise and **cogging**, smoother torque.",
    "★ **Slip-ring rotor**: add external resistance ⇒ **high starting torque, low starting current**, speed control.",
    "★ **Small air gap** ⇒ **less magnetising current, better pf**. Still, no-load current is 25–40 % of full load and **no-load pf ≈ 0.1–0.2**; full-load pf ≈ 0.85.",
    "★ **Cogging**: refuses to start (slot locking). **Crawling**: runs at ≈ **1/7 N_s** (7th harmonic). Cure: skewing, proper slot numbers."
   ]
  ],
  [
   "Induction Machines",
   "Questions likely in the exam",
   [
    "Q. N_s of a 4-pole, 50 Hz motor? → **1500 rpm**",
    "Q. 4-pole, 50 Hz motor at 1440 rpm. Slip? → **4 %**",
    "Q. Rotor frequency at 4 % slip, 50 Hz? → **2 Hz**",
    "Q. Why can't an IM run at N_s? → **no relative motion, no induced EMF, no torque**",
    "Q. Magnitude of the rotating field of a 3-phase winding? → **1.5 Φ_m**",
    "Q. Reverse a 3-phase IM by? → **swapping any two supply leads**",
    "Q. Main advantage of slip-ring over cage rotor? → **external resistance for high starting torque**",
    "Q. Why are rotor bars skewed? → **reduce noise and cogging**",
    "Q. Why a small air gap? → **less magnetising current, better pf**",
    "Q. Air-gap power 10 kW, slip 4 %. Rotor Cu and mechanical power? → **400 W and 9.6 kW**",
    "Q. Input 20 kW, stator loss 1 kW, slip 5 %. Rotor Cu? → **950 W**",
    "Q. Torque at small slip is proportional to? → **slip**",
    "Q. Slip for maximum torque? → **R₂/X₂**",
    "Q. Adding rotor resistance changes T_max? → **no, only the slip at which it occurs**",
    "Q. Starting torque is maximum when? → **R₂ = X₂**",
    "Q. Supply voltage falls 10 %. Torque? → **≈ 81 %**",
    "Q. 4-pole 50 Hz motor, P_g 10 kW. Torque? → **63.7 N·m**",
    "Q. s_m = 0.2. T_st/T_max? → **≈ 0.38**",
    "Q. 50 Hz motor at 960 rpm. Poles? → **6**",
    "Q. Load torque exceeds breakdown torque? → **motor stalls**"
   ]
  ],
  [
   "Rajasthan GK",
   "Mewar timeline",
   [
    {
     "fig": "<svg viewBox=\"0 0 720 330\" width=\"720\"><path class=\"s\" d=\"M60 20 L60 310\"/><circle class=\"fa\" cx=\"60\" cy=\"30\" r=\"5\"/><text x=\"74\" y=\"34\" class=\"b\">734</text><text x=\"130\" y=\"34\">Bappa Rawal takes Chittor</text><circle class=\"fa\" cx=\"60\" cy=\"54\" r=\"5\"/><text x=\"74\" y=\"58\" class=\"b\">1303</text><text x=\"130\" y=\"58\">Alauddin takes Chittor (1st saka)</text><circle class=\"fa\" cx=\"60\" cy=\"78\" r=\"5\"/><text x=\"74\" y=\"82\" class=\"b\">1326</text><text x=\"130\" y=\"82\">Hammir recovers Chittor</text><circle class=\"fa\" cx=\"60\" cy=\"102\" r=\"5\"/><text x=\"74\" y=\"106\" class=\"b\">1440</text><text x=\"130\" y=\"106\">Kumbha: Vijay Stambh</text><circle class=\"fa\" cx=\"60\" cy=\"126\" r=\"5\"/><text x=\"74\" y=\"130\" class=\"b\">1527</text><text x=\"130\" y=\"130\">Khanwa: Sanga vs Babur</text><circle class=\"fa\" cx=\"60\" cy=\"150\" r=\"5\"/><text x=\"74\" y=\"154\" class=\"b\">1535</text><text x=\"130\" y=\"154\">2nd saka (Bahadur Shah)</text><circle class=\"fa\" cx=\"60\" cy=\"174\" r=\"5\"/><text x=\"74\" y=\"178\" class=\"b\">1559</text><text x=\"130\" y=\"178\">Udaipur founded</text><circle class=\"fa\" cx=\"60\" cy=\"198\" r=\"5\"/><text x=\"74\" y=\"202\" class=\"b\">1568</text><text x=\"130\" y=\"202\">3rd saka (Akbar)</text><circle class=\"fa\" cx=\"60\" cy=\"222\" r=\"5\"/><text x=\"74\" y=\"226\" class=\"b\">1576</text><text x=\"130\" y=\"226\">Haldighati</text><circle class=\"fa\" cx=\"60\" cy=\"246\" r=\"5\"/><text x=\"74\" y=\"250\" class=\"b\">1582</text><text x=\"130\" y=\"250\">Dewair</text><circle class=\"fa\" cx=\"60\" cy=\"270\" r=\"5\"/><text x=\"74\" y=\"274\" class=\"b\">1615</text><text x=\"130\" y=\"274\">Mughal–Mewar treaty</text><circle class=\"fa\" cx=\"60\" cy=\"294\" r=\"5\"/><text x=\"74\" y=\"298\" class=\"b\">1818</text><text x=\"130\" y=\"298\">Treaty with British</text></svg>",
     "cap": "Key dates of Mewar."
    },
    "★ Founder (tradition): **Guhaditya**. **Bappa Rawal** took Chittor (734) from **Maan Mori**; built **Eklingji** temple (Eklingji = real ruler, Maharana = his Dewan).",
    "★ **Rawal Ratan Singh**: Alauddin Khalji took Chittor in **1303** — **first saka of Chittor** (Rani **Padmini**'s jauhar, Gora–Badal — traditional account; her historicity is debated). **'Padmavat' (1540) — Malik Muhammad Jayasi**.",
    "★ **Rana Hammir** (Sisodia) recovered Chittor in **1326**."
   ]
  ],
  [
   "Rajasthan GK",
   "Kumbha, Sanga, Pratap",
   [
    "★ **Rana Kumbha**: **Vijay Stambh** (9 storeys, 'museum of Hindu sculpture'; architect Jaita) for victory over **Mahmud Khilji I of Malwa**; **Kumbhalgarh — architect Mandan** (Kumbhalgarh prashasti, 1460); 32 of Mewar's 84 forts; **Ranakpur** temple in his reign; wrote **'Sangeet Raj'**; titles Abhinav Bharatacharya, Hindu Suratan.",
    "! **Kirti Stambh** (Jain, 12th–13th c., by **Jeeja Bagherwal**, dedicated to Adinath) is not the Vijay Stambh. Kumbha was murdered by his son **Uda (1468)**.",
    "★ **Rana Sanga**: beat **Ibrahim Lodi at Khatoli (1517)**; won at **Bayana (Feb 1527)**; lost to **Babur at Khanwa (1527, Bharatpur)**.",
    "★ **2nd saka (1535)**: **Bahadur Shah of Gujarat**; **Rani Karnavati**. **Panna Dhai** saved **Udai Singh** from **Banvir** by sacrificing her son **Chandan**. **Udaipur founded 1559** by Udai Singh II. **3rd saka (1567–68)**: Akbar; Jaimal and Patta.",
    "★ Pratap was born **9 May 1540** at Kumbhalgarh. **Haldighati (18 June 1576**, near Khamnor, Rajsamand): Mughal army under **Raja Man Singh of Amer**; Hakim Khan Sur led Pratap's van; horse Chetak; **Bhamashah** later funded Pratap's army. **Dewair (1582)**: Pratap won — Tod's **'Marathon of Mewar'**. Capital **Chavand**; Pratap died there in 1597.",
    "★ **Amar Singh I**: Mughal–Mewar treaty **1615** with **Jahangir** (Chittor returned but its walls could not be repaired). **Raj Singh**: Rajsamand with the **Raj Prashasti** (world's longest **Sanskrit** stone inscription, Ranchhod Bhatt), Shrinathji at Nathdwara. **Fateh Singh** skipped the 1903 Delhi Durbar after **Kesari Singh Barhath's 'Chetavani ra Chungatya'**."
   ]
  ],
  [
   "Rajasthan GK",
   "Questions likely in the exam",
   [
    "Q. Founder of the Guhil dynasty (tradition)? → **Guhaditya**",
    "Q. Bappa Rawal took Chittor from? → **Maan Mori**",
    "Q. Eklingji temple was built by? → **Bappa Rawal**",
    "Q. Chittor fell to Alauddin (1303) under? → **Rawal Ratan Singh**",
    "Q. 'Padmavat' was written by? → **Malik Muhammad Jayasi**",
    "Q. Sisodia branch founder who recovered Chittor? → **Rana Hammir**",
    "Q. Vijay Stambh commemorates victory over? → **Mahmud Khilji I of Malwa**",
    "Q. Architect of Kumbhalgarh fort? → **Mandan**",
    "Q. Kumbha's music treatise? → **Sangeet Raj**",
    "Q. Battle of Khatoli (1517): Sanga defeated? → **Ibrahim Lodi**",
    "Q. Battle of Khanwa year? → **1527**",
    "Q. Udaipur was founded in 1559 by? → **Udai Singh II**",
    "Q. Mughal commander at Haldighati? → **Raja Man Singh**",
    "Q. 'Marathon of Mewar'? → **Dewair (1582)**",
    "Q. Pratap's later capital where he died? → **Chavand**",
    "Q. 'Chetavani ra Chungatya' was written by? → **Kesari Singh Barhath**"
   ]
  ]
 ]
});
