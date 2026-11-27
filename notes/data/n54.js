N(54, {
 "t": "Numerical Drill 4: Control, Electronics, Digital & Power Electronics",
 "b": "GK: Sports, Awards & National Current Affairs (to October 2026)",
 "mock": 54,
 "asked": [
  "SSC JE-pattern numericals: ζ and ω_n, overshoot and settling time, steady-state error, Routh range of K; Zener current, β–α, op-amp gains, rectifier averages; number systems, DAC resolution, counters; converter averages and chopper duty",
  "Current affairs in AVVNL GK: Nobel prizes, chess/cricket/Olympic achievements, Padma awards, constitutional office-holders"
 ],
 "likely": [
  "M_p and t_s from a characteristic equation",
  "Op-amp output for given resistors; 555 frequency",
  "DAC resolution / bits; ripple counter f_max; Gray code",
  "Converter average output at a firing angle; chopper output",
  "Nobel 2025/2026; T20 World Cup 2026; Asian/Commonwealth Games 2026"
 ],
 "s": [
  [
   "Numerical Drill",
   "Control systems",
   [
    "★ Formula strip: `ω_n² ` = constant term, `2ζω_n` = s-coefficient; `M_p = e^(−πζ/√(1 − ζ²))`; `t_s(2 %) = 4/(ζω_n)`; `t_p = π/(ω_n√(1 − ζ²))`; e_ss: step 1/(1 + K_p), ramp 1/K_v, parabola 1/K_a.",
    "Q. s² + 4s + 16 = 0. ω_n, ζ, M_p, t_s, t_p? → **4 rad/s, 0.5, 16.3 %, 2 s, 0.91 s**",
    "Q. ω_n = 10 rad/s, ζ = 0.4. 2 % settling time? → **1 s**",
    "Q. G(s) = 5/(2s + 1). Time constant and DC gain? → **2 s; 5**",
    "Q. G = 10/(s(s + 2)), unity feedback, unit ramp. e_ss? → **0.2** (K_v = 5)",
    "Q. Type-0, K_p = 9, unit step. e_ss? → **0.1**",
    "Q. Type-1 system, unit step. e_ss? → **0**",
    "Q. G = (s + 1)/(s³ + 2s²). Type? → **2**",
    "Q. s³ + 2s² + 3s + K = 0 stable for? → **0 < K < 6**",
    "Q. K/(s(s + 2)(s + 4)): asymptotes and centroid? → **3 at ±60°, 180°; −2**",
    "Q. |GH| = 0.25 at phase crossover. Gain margin? → **12 dB**",
    "Q. G = K/(s(s + 1)). Gain margin? → **infinite** (phase never reaches −180°)",
    "Q. Lead compensator α = 1/3. Maximum phase lead? → **30°**",
    "Q. Integrator 1/s with a unit step input. Output? → **unit ramp**",
    "Q. Closed-loop TF of G = 10/(s + 1) with unity feedback? → **10/(s + 11)**",
    "Q. Inverse Laplace of 1/(s(s + 1))? → **(1 − e^(−t))u(t)** (partial fractions 1/s − 1/(s + 1))"
   ]
  ],
  [
   "Numerical Drill",
   "Analog electronics",
   [
    "Q. Zener: V_in 20 V, V_Z 10 V, R_s 100 Ω, R_L 1 kΩ. Zener current? → **90 mA** (100 − 10)",
    "Q. α = 0.98. β? → **49**; β = 99 ⇒ α? → **0.99**",
    "Q. β = 100, I_B = 20 μA. I_C, I_E? → **2 mA; 2.02 mA**",
    "Q. Half-wave and full-wave V_dc for V_m = 100 V? → **31.8 V; 63.7 V**",
    "Q. Inverting op-amp, R₁ 1 kΩ, R_f 10 kΩ, input 0.2 V. Output? → **−2 V**",
    "Q. Non-inverting, R_f 90 kΩ, R₁ 10 kΩ, input 0.5 V. Output? → **5 V**",
    "Q. Summing amplifier, equal resistors, inputs 2 V and 3 V. Output? → **−5 V**",
    "Q. Comparator on ±12 V: V+ = 2 V, V− = 3 V. Output? → **≈ −12 V**",
    "Q. A = 1000, β = 0.01. Closed-loop gain? → **≈ 90.9**",
    "Q. Gain 1000 in dB? → **60 dB**",
    "Q. 555 astable R_A = R_B = 10 kΩ, C = 0.01 μF. f and duty? → **4.8 kHz; 66.7 %**",
    "Q. RC phase-shift, R 10 kΩ, C 0.01 μF. f? → **≈ 650 Hz** (1/(2πRC√6))",
    "Q. Wien bridge, R 10 kΩ, C 0.01 μF. f? → **≈ 1.59 kHz**",
    "Q. Slew rate 0.5 V/μs, 10 V peak. Max frequency? → **≈ 7.96 kHz**"
   ]
  ],
  [
   "Numerical Drill",
   "Digital electronics",
   [
    "Q. (0.101)₂ in decimal? → **0.625**",
    "Q. (3A)₁₆ in decimal? → **58**; 255 in hex? → **FF**",
    "Q. −5 in 8-bit 2's complement? → **11111011**",
    "Q. Gray code of decimal 13? → **1011**",
    "Q. A ⊕ B ⊕ A = ? → **B**",
    "Q. 2:1 MUXes needed for an 8:1 MUX? → **7**",
    "Q. T flip-flop (T = 1) on a 1 kHz clock. Output frequency? → **500 Hz**",
    "Q. Flip-flops for a mod-32 counter? → **5**",
    "Q. States of a 3-flip-flop Johnson counter? → **6**",
    "Q. 4-bit ripple counter, 25 ns per flip-flop. f_max? → **10 MHz**",
    "Q. 12-bit DAC, 10 V full scale. Resolution? → **≈ 2.44 mV**",
    "Q. DAC 3.5 V full scale, ≈ 14 mV step. Bits? → **8** (3.5/0.014 = 250 ⇒ 2ⁿ − 1 ≥ 250 ⇒ n = 8; exact step 13.7 mV)",
    "Q. Comparators in a 3-bit flash ADC? → **7**",
    "Q. Address lines for 4 KB? → **12**",
    "Q. BCD addition gives sum > 9. Correction? → **add 0110**"
   ]
  ],
  [
   "Numerical Drill",
   "Power electronics",
   [
    "★ Formula strip: 1-φ half-wave `(V_m/2π)(1 + cos α)`; full converter (continuous) `(2V_m/π)cos α`; semi/R-load full bridge `(V_m/π)(1 + cos α)`; 3-φ full `1.35 V_L cos α`; 3-φ half-wave diode `1.17 V_ph`; buck DV, boost V/(1 − D), buck–boost −DV/(1 − D).",
    "Q. 1-φ half-wave, 230 V, α = 90°, R load. V_dc? → **≈ 51.8 V**",
    "Q. 1-φ full converter, 230 V, α = 60°, continuous current. V_dc? → **≈ 103.5 V**",
    "Q. 1-φ full bridge, V_m 314 V, α = 90°, R load. V_dc? → **≈ 100 V**",
    "Q. 3-φ full converter, 400 V, α = 60°. V_dc? → **270 V**",
    "Q. 3-φ half-wave diode rectifier, 230 V phase. V_dc? → **≈ 269 V**",
    "Q. Chopper 2 kHz, ON time 200 μs. Duty cycle? → **0.4**",
    "Q. Buck 100 V, D = 0.4 / boost 100 V, D = 0.5? → **40 V / 200 V**",
    "Q. Buck–boost 12 V, D = 0.6? → **18 V (reversed)**",
    "Q. Full-bridge inverter on 200 V DC. Fundamental RMS? → **180 V**",
    "Q. AC voltage controller 230 V, α = 90°, R load. Output RMS? → **≈ 162.6 V**",
    "Q. Ripple frequency of a 3-φ full converter on 50 Hz? → **300 Hz**",
    "Q. Three 1000 V SCRs for 2400 V. String efficiency? → **80 %**",
    "Q. C_j 25 pF, 5 mA trigger. Max dv/dt? → **200 V/μs**"
   ]
  ],
  [
   "GK",
   "Awards",
   [
    [
     "Nobel",
     "2025",
     "2026 (announced so far)"
    ],
    [
     "Physics",
     "John Clarke, Michel Devoret, John Martinis (macroscopic quantum tunnelling in circuits)",
     "**Francis Halzen** (IceCube, astrophysical neutrinos)"
    ],
    [
     "Chemistry",
     "Kitagawa, Robson, Yaghi (metal–organic frameworks)",
     "**Henri Kagan, Kenso Soai** (chemical asymmetry)"
    ],
    [
     "Medicine",
     "Brunkow, Ramsdell, Sakaguchi (peripheral immune tolerance)",
     "**Deisseroth, Hegemann, Nagel** (optogenetics)"
    ],
    [
     "Literature",
     "**László Krasznahorkai** (Hungary)",
     "—"
    ],
    [
     "Peace",
     "**María Corina Machado** (Venezuela)",
     "—"
    ],
    [
     "Economics",
     "**Joel Mokyr, Philippe Aghion, Peter Howitt** (innovation-driven growth)",
     "(due 12 October)"
    ],
    "★ Indian awards: **Bharat Ratna** last given in **2024** (Karpoori Thakur, L.K. Advani, P.V. Narasimha Rao, Charan Singh, M.S. Swaminathan). **Padma 2026**: 131 awards (5 Vibhushan — incl. Dharmendra and V.S. Achuthanandan, posthumous); Rohit Sharma among Padma awardees.",
    "★ Sports awards: **Khel Ratna** — highest (Major Dhyan Chand); **none given for 2025**; Arjuna (17 for 2025); Dronacharya — coaches. Film: **Dadasaheb Phalke 2024 — Anant Nag** (presented September 2026); 2023 — **Mohanlal**. Literature: **Jnanpith 60th — R. Vairamuthu** (Tamil, March 2026); 59th — Vinod Kumar Shukla (Hindi)."
   ]
  ],
  [
   "GK",
   "Sports",
   [
    "★ Cricket: India won the **ICC Champions Trophy (March 2025, beat New Zealand)**, the **Asia Cup 2025** (beat Pakistan, Dubai), the **Women's ODI World Cup (2 November 2025, Navi Mumbai — beat South Africa by 52 runs; first title)** and the **Men's T20 World Cup 2026** (final 8 March 2026, Ahmedabad, beat **New Zealand** by 96 runs; Player of the Match Jasprit Bumrah — **first team to win 3 T20 titles** and to defend it, first host to win).",
    "★ Football: **FIFA World Cup 2026** (USA–Canada–Mexico, 48 teams) — **Spain** beat Argentina 1–0 (a.e.t.) — Spain's 2nd title.",
    "★ Multi-sport 2026: **Commonwealth Games, Glasgow** (July–August) — India **4th, 39 medals (13 gold)**; **Asian Games, Aichi-Nagoya** (Sept–Oct) — India **4th, 85 medals (21 gold, 27 silver, 37 bronze)**. **Ahmedabad** will host the **2030 (centenary) Commonwealth Games**.",
    "★ Chess: **D. Gukesh** — youngest undisputed world champion (December 2024); **Divya Deshmukh** — FIDE Women's World Cup 2025 (became GM). Javelin: **Neeraj Chopra** crossed **90 m** (90.23 m, Doha 2025).",
    "★ First **Kho Kho World Cup** (January 2025, **New Delhi**) — India won both men's and women's titles. **Winter Olympics 2026 — Milan–Cortina (Italy)**; 2032 Summer Olympics — **Brisbane**. First individual Olympic gold — **Abhinav Bindra** (2008, 10 m air rifle).",
    "★ Olympics: Paris 2024 — India 6 medals (1 silver Neeraj, 5 bronze); **Manu Bhaker** — two medals at one Games. First Indian woman Olympic medallist — **Karnam Malleswari** (2000, weightlifting). Next: LA 2028; India bidding for 2036."
   ]
  ],
  [
   "GK",
   "National affairs and science",
   [
    [
     "Office",
     "Holder (October 2026)"
    ],
    [
     "President / Vice-President",
     "**Droupadi Murmu** / **C.P. Radhakrishnan** (since September 2025)"
    ],
    [
     "Prime Minister",
     "Narendra Modi"
    ],
    [
     "Chief Justice of India",
     "**Surya Kant** (53rd, from 24 November 2025)"
    ],
    [
     "Chief Election Commissioner",
     "Gyanesh Kumar (2025)"
    ],
    [
     "RBI Governor",
     "Sanjay Malhotra (December 2024)"
    ],
    [
     "Chief of Defence Staff",
     "**Gen N.S. Raja Subramani** (3rd CDS, from 31 May 2026; after Gen Anil Chauhan)"
    ],
    "★ Space: **Chandrayaan-3** landed near the lunar south pole (23 August 2023 — National Space Day); **Aditya-L1** studies the Sun from L1; **Shubhanshu Shukla** — first Indian on the **ISS** (Axiom-4, 2025), second Indian in space after Rakesh Sharma (1984); **Gaganyaan** first uncrewed flight G1 (with robot Vyommitra) targeted end-2026; crewed flight later.",
    "★ Others: **International Solar Alliance** HQ — **Gurugram** (India–France, 2015); **Saturn** has the most known moons (2025); GST rates rationalised to 5 %/18 % (September 2025); **Operation Sindoor (7 May 2025)** — response to the **Pahalgam** terror attack (22 April 2025). **Gyan Bharatam Mission** (Budget 2025–26) — preserve and digitise manuscripts. Polymer banknotes — **BOPP**. India's non-fossil capacity crossed **300 GW** (≈ 54 % of total; solar ≈ 165 GW; target 500 GW by 2030); PM's **'Sapt Dhara'** framework for Viksit Bharat (15 August 2026). **India chaired BRICS in 2026** — 18th BRICS Summit, **New Delhi (Bharat Mandapam), 12–13 September 2026**. Clouded leopard — state animal of **Meghalaya**. First CJI — **H.J. Kania**.",
    "★ Science: total solar eclipse of **12 August 2026** — Greenland, Iceland, northern Spain; Sun–Moon–Earth alignment = **syzygy**. Earth as a giant magnet — **William Gilbert (1600)**. **Mangalyaan** (Mars Orbiter Mission): launched 5 November 2013, Mars orbit 24 September 2014 — first Asian nation, first attempt. **National Science Day 28 February** (Raman effect, 1928)."
   ]
  ],
  [
   "GK",
   "Questions likely in the exam",
   [
    "Q. Nobel Prize in Literature 2025? → **László Krasznahorkai**",
    "Q. Nobel Peace Prize 2025? → **María Corina Machado**",
    "Q. Nobel Prize in Physics 2026? → **Francis Halzen**",
    "Q. Nobel Prize in Medicine 2026 was for? → **optogenetics**",
    "Q. Winner of the Men's T20 World Cup 2026? → **India (beat New Zealand)**",
    "Q. Winner of the FIFA World Cup 2026? → **Spain**",
    "Q. India's position and medals at the 2026 Asian Games? → **4th, 85 medals**",
    "Q. Host city of the 2030 Commonwealth Games? → **Ahmedabad**",
    "Q. Youngest undisputed world chess champion (2024)? → **D. Gukesh**",
    "Q. First Indian woman to win an Olympic medal? → **Karnam Malleswari**",
    "Q. Current Chief Justice of India? → **Surya Kant**",
    "Q. Vice-President elected in September 2025? → **C.P. Radhakrishnan**",
    "Q. First Indian to visit the ISS? → **Shubhanshu Shukla**",
    "Q. HQ of the International Solar Alliance? → **Gurugram**",
    "Q. Planet with the most confirmed moons (2025)? → **Saturn**",
    "Q. India's T20 World Cup title count after 2026? → **3**",
    "Q. First Kho Kho World Cup (2025) was held at? → **New Delhi**",
    "Q. First Indian individual Olympic gold? → **Abhinav Bindra (2008)**",
    "Q. Operation Sindoor was a response to? → **Pahalgam terror attack (April 2025)**"
   ]
  ]
 ]
});
