N(18, {
t: "Induction Motor II: Starting, Speed Control & Single-phase Motors",
b: "Rajasthan: Rathores of Marwar & Bikaner",
mock: 18,
asked: [
  "2011: star-delta starting, single-phase motor types; 2013: capacitor-start motor",
  "SSC JE: DOL current 5–7×, star-delta ⅓ current and torque, autotransformer starter x², V/f control, cascade speed, double-cage rotor, why 1-phase IM is not self-starting, ceiling fan PSC motor, shaded-pole direction, single phasing",
  "Raj GK: Rao Jodha 1459, Rao Bika 1488, Giri-Sumel 1544, Durgadas, Junagarh fort"
],
likely: [
  "Starting torque with star–delta given DOL torque",
  "Cascade speed of two motors",
  "Which single-phase motor for which appliance",
  "'Forgotten hero' Chandrasen; 'Ruthi Rani'; Ganga Risala camel corps"
],
s: [
["Induction Machines", "Starting of 3-phase induction motors", [
  "★ **DOL** starting current ≈ **5–7 × full-load current** (cage motors). DOL is allowed for small motors (typically up to ≈ 5 HP on LT supply).",
  "★ **Star–delta starter**: phase voltage at start = V/√3 ⇒ starting **line current and torque both = ⅓ of DOL**. Only for motors designed to run in delta. DOL torque 1.8 × FL ⇒ star–delta 0.6 × FL.",
  "★ **Autotransformer starter** at tapping x: motor current = x × DOL, **supply current and torque = x² × DOL** (60 % tap ⇒ 0.36). Better than star–delta (adjustable).",
  "★ **Rotor resistance starter**: only for **slip-ring** motors; raises starting torque (up to T_max when R₂ = X₂) while reducing starting current.",
  "★ **Soft starter**: back-to-back thyristors **gradually raise the stator voltage**; limits current and mechanical shock. VFDs give the best starting.",
  "Stator resistance/reactance starter: simple, wasteful, reduces torque as x²."
]],
["Induction Machines", "Speed control", [
  "Speed `N = N_s(1 − s) = (120f/P)(1 − s)` ⇒ change f, P or s.",
  "★ **V/f control** (VFD): keeping **V/f constant keeps the air-gap flux constant** ⇒ constant maximum torque below base speed; above base speed V is held at rated (field weakening, constant power).",
  "★ **Pole changing**: **discrete speeds only**, for **squirrel-cage** motors (rotor adapts to any pole number). **Dahlander (consequent-pole)** winding gives **2 : 1** speeds from one winding.",
  "★ **Cascade (concatenation)**: cumulative cascade speed `N = 120f/(P₁ + P₂)`: 6-pole + 4-pole on 50 Hz ⇒ 600 rpm. Differential `120f/(P₁ − P₂)` = 3000 rpm. Individually 1000 and 1500 rpm.",
  "★ **Slip-power recovery** (Kramer, Scherbius, static versions) and rotor-resistance control: for **slip-ring** motors. Rotor resistance control wastes slip power as heat.",
  "Stator-voltage control: narrow range (fans, pumps), T ∝ V².",
  "Braking: **plugging** (interchange two supply leads), dynamic (DC injection into the stator), regenerative (above N_s)."
]],
["Induction Machines", "Tests, circle diagram and rotors", [
  "★ **No-load test** ⇒ core loss + friction/windage and magnetising-branch parameters (like transformer OC test). **Blocked-rotor test** ⇒ copper loss and equivalent impedance (like transformer **SC test**).",
  "★ **Circle diagram** is drawn from **no-load and blocked-rotor** test data; gives current, pf, torque, output, efficiency, slip at any load.",
  "★ **Double-cage rotor**: **outer cage high R, low X** (dominates at start ⇒ high starting torque); **inner cage low R, high X** (dominates while running ⇒ good efficiency).",
  "★ **Deep-bar rotor**: skin effect at starting (rotor frequency = f) increases effective rotor resistance ⇒ high starting torque.",
  "★ **Single phasing** (one line opens): a running motor keeps running but draws ≈ √3 × higher current in the healthy lines ⇒ overheats and may burn; it will not start from rest. Protection: single-phase preventer, thermal overload relay with differential trip.",
  "Induction generator: above N_s (negative slip), needs reactive power from supply or capacitors (self-excited IG)."
]],
["Induction Machines", "Single-phase induction motors", [
  "★ **Not self-starting**: one winding gives a **pulsating field** = two equal fields rotating in opposite directions (**double revolving field theory**) ⇒ net starting torque zero. Once rotated, it continues in that direction (cross-field theory explains too).",
  "Starting needs a second (auxiliary) winding displaced 90° in space, carrying current displaced in time.",
  ["Type", "Starting method", "Starting torque", "Uses"],
  ["Resistance split-phase", "auxiliary winding: **high R, low X**; centrifugal switch", "moderate (≈ 1.5 × FL)", "washing machines, blowers, small pumps"],
  ["Capacitor-start", "capacitor in auxiliary winding; switch", "**high** (≈ 3–4.5 × FL)", "**refrigerators, compressors**, pumps"],
  ["Capacitor-start capacitor-run", "two capacitors (start + run)", "high; better running pf and efficiency, quieter", "air-conditioners, large compressors"],
  ["Permanent split capacitor (PSC)", "one capacitor always in circuit, no switch", "low", "**ceiling fans**, coolers, exhaust fans"],
  ["Shaded pole", "copper shading ring on part of each pole", "very low", "table fans, hair dryers, small toys"],
  ["Universal (AC series)", "series motor on AC or DC", "high, high speed", "mixers, drills, vacuum cleaners, sewing machines"],
  "★ For maximum starting torque, main and auxiliary winding currents should be **90° apart** (capacitor-start approaches this).",
  "★ **Centrifugal switch** disconnects the starting winding at **≈ 70–80 % of synchronous speed**.",
  "★ Shaded-pole motor rotates from the **unshaded part towards the shaded part** of the pole; direction not reversible normally.",
  "★ Reverse a split-phase/capacitor motor by **reversing either the main or the auxiliary winding** connections (not both).",
  "Ceiling-fan capacitor ≈ 2–3.5 μF; fan regulator: electronic (TRIAC) or resistive. Fan motors are outer-rotor PSC types; BLDC fans are now more efficient (≈ 28–35 W)."
]],
["Rajasthan GK", "Rathores of Marwar", [
  "★ Founder: **Rao Siha** (13th c., Pali region). **Rao Chunda** made **Mandore** the capital. **Rao Jodha** founded **Jodhpur in 1459** and built **Mehrangarh** on the **Chidiyatunk** hill.",
  "★ **Rao Maldev** (1532–62): most powerful Rathore; **Battle of Giri-Sumel (1544) against Sher Shah Suri**; his generals **Jaita and Kumpa** died fighting. Sher Shah: 'I almost lost the kingdom of Hindustan for a handful of bajra.' Queen **Umade = 'Ruthi Rani'** (lived at Taragarh, Ajmer).",
  "★ **Rao Chandrasen**: the **'forgotten hero of Marwar'** — never accepted Mughal suzerainty (forerunner of Pratap).",
  "★ **Mota Raja Udai Singh**: first Marwar ruler to accept Mughal suzerainty (his daughter Jodhabai/Manmati married Jahangir).",
  "★ **Jaswant Singh I**: wrote **'Bhasha Bhushan'** (poetics); fought **Aurangzeb at Dharmat (1658)**; died at Jamrud (1678).",
  "★ **Veer Durgadas Rathore**: protected and restored **Ajit Singh** to the throne (fought Aurangzeb for ≈ 30 years).",
  "Man Singh (Jodhpur): Nath sect patron; treaty with the British 1818. Umaid Singh: Umaid Bhawan Palace (1929–43, famine relief)."
]],
["Rajasthan GK", "Bikaner and Kishangarh", [
  "★ **Rao Bika** (son of Rao Jodha) founded **Bikaner in 1488** (Jangal Desh).",
  "★ **Rai Singh** built **Junagarh fort** (architect/minister Karmachand); a Mughal mansabdar under Akbar.",
  "★ **Prithviraj Rathore of Bikaner** (Pithal): wrote the Dingal classic **'Veli Krisan Rukmani ri'**; Akbar's court poet.",
  "★ **Karan Singh** was given the title **'Jangaldhar Badshah'**. Anup Singh: Anup Sanskrit Library.",
  "★ **Maharaja Ganga Singh** (1887–1943): **Ganga Risala (camel corps)** served in both World Wars; built the **Gang Canal (1927)**; represented India at the Imperial War Cabinet and signed the Treaty of Versailles; first Chancellor of the Chamber of Princes (1921).",
  "★ **Kishangarh** founded **1609 by Kishan Singh**. Raja Sawant Singh (Nagaridas) and Bani Thani — Kishangarh painting (Day 34)."
]]
]
});
