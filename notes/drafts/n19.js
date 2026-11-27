N(19, {
t: "Synchronous Generator (Alternator)",
b: "Rajasthan: Kachhwahas, Bhatis, Hadas & Other States",
mock: 19,
asked: [
  "Synchronous machines: 7 questions in 2011, 4 in 2013, 2 recalled in 2018",
  "SSC JE: speed from poles, EMF equation with winding factor, pitch and distribution factors, armature reaction at different pf, regulation methods (EMF pessimistic), SCR, synchronising conditions, kW vs kVAr sharing, hydrogen cooling",
  "Raj GK 2021: Mota Raja, founder of Jhalawar; repeatedly: Jaipur founded 1727, Bharmal–Akbar alliance"
],
likely: [
  "Pitch factor for a given short pitch; coil span to remove a harmonic",
  "Excitation EMF in pu at given pf",
  "Effect of changing excitation on an infinite bus",
  "Vidyadhar Bhattacharya; Jaisalmer 'Uttar Bhad Kiwad'; Tonk only Muslim state; Lohagarh 1805"
],
s: [
["Synchronous Machines", "Construction", [
  "★ **Stationary armature, rotating field**: high-voltage armature is easier to insulate and needs no sliding contacts; only low-voltage DC field via slip rings; lighter rotor; better cooling.",
  "★ **Salient-pole** rotor: many poles, large diameter, short length, **low speed** — **hydro turbines, diesel engines**; damper windings in pole faces.",
  "★ **Cylindrical (non-salient)** rotor: 2 or 4 poles, small diameter, long length, **high speed** (3000/1500 rpm) — **steam/gas turbo-alternators**; uniform air gap.",
  "★ `N_s = 120f/P`: 40 poles at 50 Hz ⇒ 150 rpm; 2-pole ⇒ 3000 rpm.",
  "★ Large turbo-alternators are **hydrogen-cooled**: high thermal conductivity (≈ 7 × air), low density (≈ 1/14) ⇒ low windage, better heat removal, no oxidation of insulation; must be kept pure (explosive mixture with air). Stator conductors may be water-cooled.",
  "★ Excitation: DC exciter, static (thyristor via slip rings), **brushless** (AC exciter + **rotating diode rectifier** on the main shaft). AVR controls the field.",
  "★ Rated in **kVA** (MVA): heating depends on current and voltage, regardless of load pf."
]],
["Synchronous Machines", "EMF equation and winding factors", [
  "★ `E_ph = 4.44 f Φ T K_p K_d` (T = turns per phase). 100 turns, 0.05 Wb, K_w 0.9, 50 Hz ⇒ ≈ 999 V.",
  "★ **Pitch factor** `K_p = cos(α/2)`, α = angle by which the coil is short of full pitch. Coil span 150° (α = 30°) ⇒ 0.966.",
  "★ **Distribution factor** `K_d = sin(mβ/2)/[m sin(β/2)]`, m = slots per pole per phase, β = slot angle `180°P/S`. m = 3, β = 20° ⇒ ≈ 0.96.",
  "★ nth harmonic: `K_pn = cos(nα/2)`. To **eliminate the nth harmonic**, short-pitch by 1/n of a pole pitch: **5th ⇒ span 4/5**; 5/6 span reduces both 5th and 7th.",
  "★ **Triplen harmonics (3rd, 9th…) are absent in the line voltages** of a star-connected alternator.",
  "Short pitching saves copper (shorter end connections) and improves waveform; distribution spreads the winding to reduce harmonics."
]],
["Synchronous Machines", "Armature reaction and synchronous reactance", [
  ["Load pf", "Armature reaction effect"],
  ["Unity", "cross-magnetising (distorting)"],
  ["Zero lagging", "**demagnetising** (weakens field ⇒ needs more excitation)"],
  ["Zero leading", "**magnetising** (strengthens field ⇒ voltage rise)"],
  "★ **Synchronous reactance** `X_s = X_l + X_a` (armature leakage + armature-reaction reactance). `Z_s = R_a + jX_s`.",
  "★ Phasor: `E = V + I(R_a + jX_s)`; lagging: `E = √[(V cos φ + IR_a)² + (V sin φ + IX_s)²]`.",
  "★ X_s = 1 pu, rated current at unity pf ⇒ E = √2 = 1.414 pu. X_s = 0.6 pu at 0.8 lag ⇒ E = √(0.8² + 1.2²) ≈ 1.44 pu.",
  "★ Reactance order: **X″_d < X′_d < X_d** (subtransient < transient < synchronous). Salient pole: X_d > X_q; slip test gives X_d and X_q.",
  "★ **Two-reaction theory** (salient-pole machines): **Blondel**. Power `P = (EV/X_d) sin δ + (V²/2)(1/X_q − 1/X_d) sin 2δ` (second term = reluctance power)."
]],
["Synchronous Machines", "Voltage regulation and SCR", [
  "★ Regulation `= (E₀ − V)/V × 100`: 480 V no-load, 400 V full-load ⇒ 20 %. **Negative at leading pf**.",
  "★ Methods: **EMF (synchronous impedance) — pessimistic** (gives higher value, ignores saturation); **MMF (ampere-turn) — optimistic**; **ZPF (Potier triangle) — most accurate**; ASA method (modified MMF).",
  "★ From OC and SC tests: `Z_s = V_oc(phase)/I_sc` at the same field current (400 V, 100 A ⇒ 4 Ω).",
  "★ **Short-circuit ratio (SCR)** = field current for rated OC voltage ÷ field current for rated SC current ≈ **1/X_d (pu)**. High SCR ⇒ better stability and regulation but bigger, costlier machine. Hydro ≈ 1–1.5; turbo ≈ 0.5–0.7."
]],
["Synchronous Machines", "Power–angle and parallel operation", [
  "★ Cylindrical rotor: `P = (EV/X_s) sin δ`; **P_max = EV/X_s** at δ = 90° (E = 1.2, V = 1, X_s = 0.8 ⇒ 1.5 pu). Steady-state stability limit.",
  "★ **Synchronising conditions**: equal terminal **voltage**, equal **frequency**, same **phase sequence**, voltages **in phase**. **Equal kVA rating is NOT required.**",
  "★ **Dark-lamp method**: switch in when **all lamps are dark** (and flicker slowly). Two-bright-one-dark method also shows sequence. Synchroscope is most accurate.",
  "★ **Active power (kW) sharing is changed by the prime-mover input** (governor: steam/water). **Reactive power (kVAr) sharing is changed by excitation**.",
  "★ On an **infinite bus** (constant V and f), increasing excitation makes the machine supply **more lagging reactive power** (over-excited); real power stays the same unless the prime mover changes.",
  "★ **Damper windings**: damp **hunting** (rotor oscillations), reduce effect of negative-sequence currents, help start synchronous motors.",
  "Generation voltage: 11 kV for small units, 15.75–21 kV (sometimes 24 kV) for large units; stepped up by GSU transformers."
]],
["Rajasthan GK", "Kachhwahas of Dhundhar (Amer–Jaipur)", [
  "★ Founder in Dhundhar: **Dulherai** (12th c.; Dausa, then Ramgarh — Jamway Mata). **Kakil Dev** took **Amer from the Meenas** and made it the capital.",
  "★ **Raja Bharmal**: first Rajput ruler to accept Mughal suzerainty and form a matrimonial alliance with **Akbar (1562)** — daughter Harkha Bai (Mariam-uz-Zamani), mother of Jahangir.",
  "★ **Raja Man Singh I**: Akbar's general (Haldighati 1576), governor of Kabul, Bihar, Bengal; brought the **Shila Devi** idol from **Jessore (Bengal)**; built Amer palace, Jagat Shiromani temple (Amer).",
  "★ **Mirza Raja Jai Singh**: **Treaty of Purandar (1665)** with Shivaji.",
  "★ **Sawai Jai Singh II** (1700–43): founded **Jaipur on 18 November 1727**; chief architect **Vidyadhar Bhattacharya**; built **five Jantar Mantars** (Delhi, Jaipur, Ujjain, Mathura, Varanasi); *Zij-i-Muhammadshahi*; last Ashvamedha; called the Hurda conference (1734) against the Marathas.",
  "Ishwari Singh: Isarlat (Sargasuli). **Pratap Singh: Hawa Mahal (1799)**, architect Lalchand Ustad. Ram Singh II: city painted pink (1876), Albert Hall (opened 1887). Man Singh II: Rajpramukh of Rajasthan (1949)."
]],
["Rajasthan GK", "Other states", [
  "★ **Jaisalmer** and **Sonar Qila** (Trikuta hill) founded **1155 by Rawal Jaisal** (Bhati). Bhatis called **'Uttar Bhad Kiwad'** — guardians of India's northern gate. Jaisalmer's 'two and a half sakas'.",
  "★ **Bundi**: Rao Deva (1342). **Rao Surjan Hada surrendered Ranthambore to Akbar in 1569**. **Kota** separated in **1631 under Rao Madho Singh**. Zalim Singh Jhala was the powerful regent of Kota.",
  "★ **Jhalawar**: carved out of Kota for Zalim Singh's descendant Madan Singh in **1838** — the last state created in Rajputana.",
  "★ **Bharatpur** (Jats): Badan Singh founded the state; **Maharaja Suraj Mal** — 'Plato of the Jats'; **Lohagarh** fort, which **Lord Lake failed to capture in 1805** (taken in 1826). Deeg palaces (water palaces).",
  "★ **Alwar**: founded **1775 by Pratap Singh Naruka** (Kachhwaha branch). **Tonk**: the **only Muslim princely state** of Rajputana, founded by **Nawab Amir Khan Pindari** (treaty with the British 1817).",
  "★ **Karauli**: **Yaduvanshi (Jadon)** Rajputs (Arjunpal, 1348); Kaila Devi temple. Dholpur: Jat Ranas. Dungarpur and Banswara: Guhil branches (Vagad); Pratapgarh: Sisodia branch; Sirohi: Deora Chauhans; Kishangarh: Rathores (1609). Shahpura: Sisodia branch (Phulia).",
  "Mota Raja Udai Singh (Marwar) and the last Nawab of Jhunjhunu (Kayamkhani) were asked in 2021."
]]
]
});
