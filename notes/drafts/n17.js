N(17, {
t: "Induction Motor I: Principle, Slip, Power Flow & Torque",
b: "Rajasthan: Guhilas & Sisodias of Mewar",
mock: 17,
asked: [
  "2011: slip, rotor frequency, synchronous speed; 2013: torque–slip",
  "SSC JE every year: Ns = 120f/P, slip and rotor frequency, air-gap power split 1 : s : (1 − s), max torque at s = R₂/X₂ independent of R₂, T ∝ V², Tst/Tmax ratio, why IM can't run at Ns",
  "Raj GK 2013: 'Chetavani ra Chungatya' (Mewar context); Haldighati, Kumbha's works, Rana Sanga battles"
],
likely: [
  "Rotor copper loss from input and stator loss",
  "Number of poles from full-load speed",
  "Torque at reduced voltage",
  "Vijay Stambh builder and reason; Dewair 'Marathon of Mewar'; Udaipur founded 1559"
],
s: [
["Induction Machines", "Rotating field and principle", [
  "★ Balanced 3-phase winding with 3-phase currents ⇒ **rotating magnetic field** of **constant magnitude 1.5Φ_m** at synchronous speed `N_s = 120f/P` (4-pole, 50 Hz ⇒ 1500 rpm).",
  "★ Reverse rotation by **interchanging any two supply leads** (reverses phase sequence).",
  "★ The rotor can **never run at N_s**: no relative motion ⇒ no induced EMF ⇒ no rotor current ⇒ no torque. Hence 'asynchronous motor'.",
  "★ IM = **transformer with a short-circuited, rotating secondary**. Rotor field rotates at sN_s relative to the rotor and at **N_s relative to the stator** (locked with the stator field ⇒ steady torque).",
  "Torque is produced only by induction; rotor gets no supply (singly excited)."
]],
["Induction Machines", "Slip and rotor quantities", [
  "★ Slip `s = (N_s − N)/N_s`. 1440 rpm on 1500 ⇒ 4 %. Full-load slip of cage motors ≈ **3–5 %** (large motors 1–2 %).",
  "★ Rotor frequency `f₂ = sf` (4 % of 50 Hz = 2 Hz). Rotor EMF `E₂s = sE₂` (100 V standstill ⇒ 5 V at 5 % slip). Rotor reactance `X₂s = sX₂`.",
  "★ Rotor current `I₂ = sE₂/√(R₂² + (sX₂)²)`; rotor pf `= R₂/√(R₂² + (sX₂)²)`.",
  "★ Poles from speed: 960 rpm at 50 Hz ⇒ N_s = 1000 ⇒ **6 poles** (choose the N_s just above the running speed).",
  "★ Rotor iron loss is negligible in normal running because **rotor frequency is very low**; core loss is mainly in the stator.",
  "Slip regions: 0 < s < 1 motoring; s < 0 generating (above N_s); 1 < s < 2 braking (plugging)."
]],
["Induction Machines", "Power flow", [
  "★ Input − stator copper − stator iron = **air-gap power P_g**. Then **rotor copper loss = sP_g**, **gross mechanical power = (1 − s)P_g**. Ratio `P_g : P_cu2 : P_m = 1 : s : (1 − s)`.",
  "★ P_g = 10 kW, s = 4 % ⇒ rotor Cu 400 W, mechanical 9.6 kW. Input 20 kW, stator loss 1 kW, s = 5 % ⇒ P_g = 19 kW, rotor Cu = 950 W.",
  "★ Electromagnetic torque `T = P_g/ω_s` (10 kW, 1500 rpm ⇒ 63.7 N·m). Rotor efficiency ≈ `1 − s = N/N_s`.",
  "★ Equivalent load resistance `R_L = R₂'(1 − s)/s` (0.2 Ω, s = 0.04 ⇒ 4.8 Ω).",
  "Shaft output = gross mechanical − friction & windage. Typical full-load efficiency 85–95 %."
]],
["Induction Machines", "Torque–slip relations", [
  "★ `T = (3/ω_s)·sE₂²R₂/(R₂² + (sX₂)²)` ⇒ `T ∝ V²` (10 % voltage dip ⇒ 81 % torque).",
  "★ Low slip (normal running): `T ∝ s` (linear). High slip: `T ∝ 1/s`.",
  "★ **Maximum (breakdown) torque at `s_m = R₂/X₂`**; `T_max = 3E₂²/(2ω_sX₂)` — **independent of R₂**. Adding rotor resistance shifts T_max to a higher slip (lower speed) without changing its value.",
  "★ **Starting torque is maximum when R₂ = X₂** (s_m = 1). Increasing R₂ up to X₂ raises starting torque.",
  "★ `T_st/T_max = 2s_m/(1 + s_m²)` (s_m = 0.2 ⇒ 0.385). `T/T_max = 2ss_m/(s² + s_m²)` (s = 0.04, s_m = 0.16 ⇒ 0.47).",
  "★ Load torque above T_max ⇒ motor **stalls** (pull-out). Breakdown torque ≈ 2–3 × full-load torque.",
  "`T_max ∝ (V/f)²` approximately; at constant V/f the maximum torque stays constant (basis of VFD control)."
]],
["Induction Machines", "Construction details", [
  "★ **Squirrel cage**: Al/Cu bars short-circuited by end rings; robust, cheap, no brushes. **Bars skewed** to reduce magnetic noise and **cogging**, give smoother torque (and reduce crawling).",
  "★ **Slip-ring (wound) rotor**: external resistance through slip rings ⇒ **high starting torque, lower starting current**, speed control; costlier, needs maintenance.",
  "★ **Air gap kept very small** (≈ 0.3–1 mm) to **reduce magnetising current and improve power factor**. Hence IM no-load current is 25–40 % of full-load and **no-load pf ≈ 0.1–0.2 lagging**; full-load pf ≈ 0.8–0.9.",
  "Double-cage and deep-bar rotors: high rotor resistance at start (skin effect) ⇒ high starting torque, low resistance when running ⇒ good efficiency.",
  "★ **Cogging** (magnetic locking): motor refuses to start when stator and rotor slot numbers are equal or have a simple ratio. **Crawling**: runs stably at ≈ 1/7 of N_s because of the 7th space harmonic (5th harmonic rotates backwards). Remedies: skewing, proper slot combinations.",
  "Induction generator: driven above N_s (negative slip); needs reactive power from the grid or capacitors; used in wind turbines and small hydro."
]],
["Rajasthan GK", "Guhilas of Mewar", [
  "★ Founder (tradition): **Guhaditya** (6th c.). **Bappa Rawal (Kalbhoj)** captured **Chittor in 734 from Maan Mori**; built the **Eklingji temple** (Kailashpuri, Udaipur) — Eklingji is regarded as the real ruler and the Maharana as his Dewan.",
  "Allat (Alu Rawal): capital at Ahar. Jaitra Singh fought Iltutmish (Bhutala).",
  "★ **Rawal Ratan Singh**: **Alauddin Khalji captured Chittor in 1303** — first saka, jauhar of **Rani Padmini**, Gora and Badal fell. Amir Khusrau accompanied Alauddin. Chittor renamed Khizrabad. **'Padmavat' (1540) by Malik Muhammad Jayasi**."
]],
["Rajasthan GK", "Sisodias: Hammir to Sanga", [
  "★ **Rana Hammir** (Sisodia branch) recovered Chittor in **1326**; title 'Vishamghati Panchanan'.",
  "Rana Lakha: Pichola built by a Banjara; Zawar silver/lead mines found.",
  "★ **Rana Kumbha** (1433–68): **Vijay Stambh** (architect Jaita) at Chittor to commemorate victory over **Mahmud Khilji I of Malwa** (Sarangpur, 1437); **Kumbhalgarh fort — architect Mandan** (author of *Rajvallabh*); built 32 of Mewar's 84 forts; **Ranakpur Jain temple** (Dharna Shah, architect Depa) in his reign. Works: **'Sangeet Raj'**, Sudha Prabandh, Rasik Priya (commentary on Gita Govind). Titles: Abhinav Bharatacharya, Hal Guru, Hindu Suratan. Killed by his son Uda (1468).",
  "! **Kirti Stambh** (Jain, 12th c., by Jeeja Shah Bagherwal) is different from the Vijay Stambh.",
  "★ **Rana Sanga** (1509–28): defeated **Ibrahim Lodi at Khatoli (1517)** and Bari (1518), Mahmud Khilji II at Gagron (1519), won at Bayana (Feb 1527) but **lost to Babur at Khanwa (17 March 1527)**; Babur took the title Ghazi. Sanga bore about 80 wounds; died 1528 (Kalpi)."
]],
["Rajasthan GK", "Udai Singh to Pratap and after", [
  "★ **Second saka (1535)**: **Bahadur Shah of Gujarat** attacked Chittor; **Rani Karnavati** led the jauhar (she had sent a rakhi to Humayun).",
  "★ **Panna Dhai** saved **Udai Singh** by sacrificing her son Chandan (from Banbir).",
  "★ **Udai Singh II** founded **Udaipur in 1559**. **Third saka (1567–68)**: Akbar's siege of Chittor; **Jaimal and Patta** defended (Akbar later placed their statues at Agra fort).",
  "★ **Maharana Pratap** (1572–97): crowned at Gogunda; four Mughal envoys (Jalal Khan Korchi, Man Singh, Bhagwant Das, Todar Mal). **Haldighati, 18 June 1576**: Mughal army led by **Raja Man Singh of Amer** (with Asaf Khan); Hakim Khan Sur led Pratap's vanguard; horse Chetak; Badayuni was present. Tod called it the 'Thermopylae of Mewar'.",
  "★ **Battle of Dewair (1582)**: Pratap victorious — Tod's **'Marathon of Mewar'**. Bhamashah financed the struggle. Capital **Chavand**, where Pratap died on 19 January 1597 (chhatri at Bandoli).",
  "★ **Amar Singh I: Mughal–Mewar treaty 1615** with Jahangir (through prince Khurram).",
  "Later rulers: Jagat Singh I — Jagdish temple (1651); **Raj Singh** — Rajsamand, Shrinathji installed at Nathdwara, opposed Aurangzeb's jizya; Jai Singh — Jaisamand; Bhim Singh — Krishna Kumari episode (1810), **treaty with the British 1818**; Sajjan Singh — Sajjangarh; **Fateh Singh** — skipped the 1903 Delhi Durbar after **Kesari Singh Barhath's 'Chetavani ra Chungatya'**; Bhupal Singh — Maharajpramukh of United Rajasthan (1948)."
]]
]
});
