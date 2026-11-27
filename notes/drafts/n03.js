N(3, {
t: "AC Fundamentals & Single-phase Circuits",
b: "Rajasthan: Rivers & Drainage",
mock: 3,
asked: [
  "2011 (12 AC questions): RMS/average/form factor, R-L and R-C impedance and power factor, power triangle",
  "SSC JE: RMS of half-wave/triangular/DC + AC waves, phasor addition, admittance, reactive power units, instantaneous power frequency",
  "Raj GK 2013/2021: rivers and dams (Chambal, Mahi, Luni, Banas)"
],
likely: [
  "`v = V_m sin ωt` ⇒ RMS, frequency, time period",
  "RMS of a composite wave `√(V₀² + V₁²/2 + …)`",
  "Impedance triangle numericals (6–8–10, 3–4–5)",
  "Mahi crosses the Tropic twice; Luni saline after Balotra; Banas longest within the state"
],
s: [
["AC Circuits", "Sinusoid basics", [
  "★ `v = V_m sin(ωt + φ)`, `ω = 2πf`, `T = 1/f`. 50 Hz ⇒ ω = 314 rad/s, T = 20 ms. India: 230 V, 50 Hz ⇒ V_m = 325 V.",
  "Generator frequency `f = PN/120` (P poles, N rpm). 4-pole at 1500 rpm ⇒ 50 Hz.",
  "Electrical degrees = (P/2) × mechanical degrees.",
  "★ Phase difference: in `v = V_m sin ωt`, `i = I_m sin(ωt − 30°)`, current lags by 30°. Compare only waves of the same frequency, both written as sine (or cosine) with positive amplitude."
]],
["AC Circuits", "RMS, average, form and peak factor", [
  ["Waveform", "RMS", "Average (half cycle)", "Form factor", "Peak factor"],
  ["Sine", "V_m/√2 = 0.707V_m", "2V_m/π = 0.637V_m", "1.11", "1.414"],
  ["Half-wave rectified sine", "V_m/2", "V_m/π (full cycle)", "1.57", "2"],
  ["Full-wave rectified sine", "V_m/√2", "2V_m/π", "1.11", "1.414"],
  ["Square (symmetrical)", "V_m", "V_m", "1", "1"],
  ["Triangular / sawtooth", "V_m/√3", "V_m/2", "1.155", "1.732"],
  "★ Form factor = RMS/average; peak (crest) factor = peak/RMS. Full-cycle average of a symmetrical AC wave is zero, so 'average' means half-cycle average.",
  "★ RMS of a composite wave `v = V₀ + V₁ sin ωt + V₂ sin 2ωt`: `V_rms = √(V₀² + V₁²/2 + V₂²/2)`. E.g. `10 + 10√2 sin ωt` ⇒ √(100 + 100) = 14.14 V.",
  "★ Ammeters/voltmeters on AC read RMS. RMS value of AC = the DC value giving the same heating effect.",
  "Half-wave rectified average over full cycle `V_m/π = 0.318V_m`.",
  "Peak-to-peak = 2V_m. A 230 V RMS sine has V_pp ≈ 650 V."
]],
["AC Circuits", "Phasors and complex numbers", [
  "★ Operator j = 1∠90°: multiplying by j rotates a phasor 90° anticlockwise; j² = −1 (180°), −j rotates 90° clockwise.",
  "Rectangular `a + jb` ↔ polar `r∠θ` with `r = √(a² + b²)`, `θ = tan⁻¹(b/a)`. Multiply/divide easiest in polar; add/subtract in rectangular.",
  "★ Sum of two equal sinusoids with phases ±θ: `2V_m cos θ ∠0`. 10∠30° + 10∠−30° = 17.32∠0°.",
  "Phasor diagrams are drawn with RMS values and rotate anticlockwise at ω."
]],
["AC Circuits", "Pure R, L and C", [
  ["Element", "Opposition", "Phase of I w.r.t. V", "Average power", "pf"],
  ["R", "R", "In phase", "VI", "1"],
  ["L", "X_L = 2πfL (∝ f)", "Lags 90°", "0", "0 lagging"],
  ["C", "X_C = 1/2πfC (∝ 1/f)", "Leads 90°", "0", "0 leading"],
  "★ Mnemonic **CIVIL**: in C, I leads V; V leads I in L.",
  "★ 0.1 H at 50 Hz: X_L = 31.4 Ω. 100 μF at 50 Hz: X_C = 31.83 Ω.",
  "★ Inductor: short at DC (f = 0), open at very high f. Capacitor: open at DC, short at very high f.",
  "★ Instantaneous power in a single-phase circuit pulsates at **twice** the supply frequency. A pure L or C exchanges energy with the source; average power zero."
]],
["AC Circuits", "Series R-L, R-C and R-L-C", [
  "★ `Z = √(R² + (X_L − X_C)²)`, `φ = tan⁻¹[(X_L − X_C)/R]`, `pf = cos φ = R/Z`.",
  "★ X_L > X_C: inductive, lagging pf. X_C > X_L: capacitive, leading pf. X_L = X_C: resonance, unity pf.",
  "★ R = 6, X_L = 8 ⇒ Z = 10 Ω, pf 0.6 lag; on 100 V: I = 10 A, P = I²R = 600 W, Q = 800 var, S = 1000 VA.",
  "R = 3, X_C = 4 on 50 V ⇒ Z = 5 Ω, I = 10 A leading. R = 10, X_L = 20, X_C = 10 ⇒ Z = 10√2, pf 0.707 lag.",
  "Voltage triangle: `V² = V_R² + (V_L − V_C)²`. In series RLC, V_L or V_C individually can exceed the supply voltage.",
  "Coil quality factor `Q = X_L/R = ωL/R` (5 Ω, 50 Ω ⇒ Q = 10). Dissipation factor D = 1/Q. Power factor of a coil `= R/Z ≈ 1/Q` for high Q."
]],
["AC Circuits", "Parallel circuits and admittance", [
  "★ Admittance `Y = 1/Z = G + jB` (siemens). Capacitive susceptance `B_C = ωC` positive, inductive `B_L = −1/ωL`.",
  "★ R = 10 ∥ X_C = 5: Y = 0.1 + j0.2 S. R = 10 ∥ X_L = 10 on 100 V: I_R = 10, I_L = 10 ⇒ I = 14.14 A, pf 0.707 lag.",
  "For parallel circuits add currents (or admittances) as phasors; for series add voltages (or impedances).",
  "Conductance `G = R/(R² + X²)` and susceptance `B = −X/(R² + X²)` for a series R-X branch converted to admittance."
]],
["AC Circuits", "Power in AC circuits", [
  "★ Active `P = VI cos φ` (W), reactive `Q = VI sin φ` (var), apparent `S = VI` (VA). `S² = P² + Q²`.",
  "★ Complex power `S = VI* = P + jQ`. Q positive for an inductive load (absorbs vars), negative for capacitive.",
  "★ Active component of current `I cos φ`; reactive (wattless) component `I sin φ`.",
  "★ pf = cos φ = R/Z = P/S. 800 W + 600 var ⇒ 1000 VA, pf 0.8.",
  "For the same P and V, a lower pf draws more current ⇒ more I²R loss, larger conductors, poorer regulation. Hence penalty for low pf in tariffs.",
  "Energy in L: `½LI²` (2 H, 3 A ⇒ 9 J). Energy in C: `½CV²` (10 μF, 1000 V ⇒ 5 J).",
  "! Power is never computed as V_rms × I_rms alone for reactive loads; that is VA."
]],
["Rajasthan GK", "Drainage systems", [
  "★ About **60 %** of Rajasthan has **inland (internal) drainage**; rivers lose themselves in sand or salt lakes (Kantli, Ghaggar, Kakni/Kakneya, Sota, Sabi, Rupangarh, Mendha).",
  "Three systems: Bay of Bengal (east of Aravalli: Chambal, Banas, Banganga, Kali Sindh, Parvati, Gambhiri), Arabian Sea (Luni, Mahi, Sabarmati, West Banas, Jawai), inland.",
  "★ District without any river: **Bikaner** (also commonly listed: Churu). Kantli in Jhunjhunu–Sikar is a major inland river (Ganeshwar civilisation on its bank).",
  "★ Ghaggar: inland river of north Rajasthan, identified with the ancient **Saraswati**; called a 'dead river' (mrit nadi). Its dry bed is called Nali in Hanumangarh. Kalibangan stands on its bank."
]],
["Rajasthan GK", "Chambal and its tributaries", [
  "★ Chambal: the only **perennial** river of Rajasthan. Rises at **Janapav hills near Mhow (MP)**, enters Rajasthan at Chaurasigarh (Chittorgarh), joins the Yamuna near Etawah (UP).",
  "★ Dams in sequence: Gandhi Sagar (MP), **Rana Pratap Sagar** (Rawatbhata, Chittorgarh), **Jawahar Sagar** (Kota–Bundi), **Kota Barrage** (Kota). Chuliya waterfall on the Chambal near Bhainsrorgarh.",
  "★ Forms the boundary between Rajasthan and MP (≈ 241 km); longest river flowing in Rajasthan but not wholly within it. Famous for gharials (National Chambal Sanctuary) and badland ravines (Dang).",
  "Tributaries: Banas, Kali Sindh, Parvati, Banganga (ultimately Yamuna), Bamani, Mej, Kural, Alnia. Kali Sindh + Ahu; Parvati enters from MP and forms boundary.",
  "Triveni of Chambal at **Rameshwar (Sawai Madhopur)**: Chambal, Banas, Seep."
]],
["Rajasthan GK", "Banas, Banganga and Mahi", [
  "★ **Banas**: longest river flowing **entirely within Rajasthan** (≈ 512 km). Rises at Khamnor hills near Kumbhalgarh (Rajsamand). Called **'Van ki Asha'** (hope of the forest) and 'Varnasha'.",
  "★ **Bisalpur dam** on the Banas in **Tonk**: drinking water to Jaipur and Ajmer. Triveni at **Bigod (Bhilwara)**: Banas, Berach, Menali. Berach rises near Udaipur (Udai Sagar outflow).",
  "Banganga: rises at Bairath (Jaipur), called 'Arjun ki Ganga'; Jamwa Ramgarh dam; reaches Yamuna (via Gambhir in UP). Viratnagar (Bairath) civilisation on it.",
  "★ **Mahi**: rises at Mehad lake in Dhar (MP), enters Rajasthan in Banswara, crosses the **Tropic of Cancer twice**, flows into the **Gulf of Khambhat**. Called **'Kanthal ki Ganga', 'Vagad ki Ganga'** and 'Dakshin Rajasthan ki Swarnarekha'.",
  "★ **Mahi Bajaj Sagar dam: Banswara**. **Beneshwar Dham** (Dungarpur): confluence of **Som, Mahi and Jakham**; tribal fair on Magh Purnima.",
  "Kadana dam on the Mahi is in Gujarat. Som-Kamla-Amba dam (Dungarpur); Jakham dam (Pratapgarh)."
]],
["Rajasthan GK", "Luni and western rivers", [
  "★ **Luni**: rises at **Naga hills near Ajmer** (Anasagar region) as Sagarmati, joined by Saraswati at Govindgarh; flows ≈ 495 km through Ajmer, Nagaur, Jodhpur, Balotra/Barmer, Jalore into the **Rann of Kutch**.",
  "★ Luni water is sweet up to **Balotra**, then saline. Called 'Lavanavari' and the 'half sweet, half saline' river; Kalidasa called it Antahsalila.",
  "Luni tributaries: Jawai, Sukri, Mithri, Bandi, Khari, Jojari (the only right-bank tributary), Sagi, Guhiya.",
  "★ **Jawai dam (Pali)**: 'Amrit Sarovar of Marwar', largest dam of western Rajasthan; leopard area.",
  "★ **Sabarmati** rises in the Aravalli of **Udaipur** (Kotra tehsil), flows to Gujarat (Ahmedabad) and the Gulf of Khambhat. West Banas rises near Sirohi and goes to the Little Rann of Kutch."
]]
]
});
