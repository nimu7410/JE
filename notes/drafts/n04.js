N(4, {
t: "Resonance & Three-phase Circuits",
b: "Rajasthan: Lakes & Climate",
mock: 4,
asked: [
  "2011: series resonance (Q, bandwidth), star/delta relations, three-phase power",
  "SSC JE: two-wattmeter readings and pf, one wattmeter reads zero ⇒ pf 0.5, star→delta power ×3, dynamic impedance L/CR, f₀ = √(f₁f₂)",
  "Raj GK 2013/2021: saline lake, Pichola, Foy Sagar; 2018: rainfall in Jhalawar"
],
likely: [
  "f₀, Q, BW numerical in one question",
  "Two-wattmeter: pf from readings; negative reading below pf 0.5",
  "Line/phase current of a delta load",
  "Phalodi 51 °C record, Mavath, Jhalawar highest rainfall, Ramsar sites of Rajasthan (now four)"
],
s: [
["AC Circuits", "Series resonance (acceptor circuit)", [
  "★ `f₀ = 1/(2π√LC)`. At f₀: X_L = X_C, Z = R (minimum), current maximum, pf = 1. (L = 10 mH, C = 10 μF ⇒ 503 Hz.)",
  "★ `Q = ω₀L/R = 1/(ω₀CR) = (1/R)√(L/C)`. (R = 10, L = 0.1 H, C = 10 μF ⇒ Q = 10.)",
  "★ Bandwidth `BW = f₂ − f₁ = f₀/Q = R/2πL`. (f₀ = 1 kHz, Q = 50 ⇒ 20 Hz.) `f₀ = √(f₁f₂)` (geometric mean).",
  "★ Voltage magnification: `V_L = V_C = Q·V` at resonance (10 V, Q = 20 ⇒ 200 V across C).",
  "★ Below f₀: capacitive (X_C > X_L). Above f₀: inductive.",
  "Half-power points: I = I_max/√2, power = half, −3 dB.",
  "★ `f₀ ∝ 1/√(LC)`: C × 4 ⇒ f₀ halves. Higher Q ⇒ narrower BW ⇒ better selectivity.",
  "Q = 2π × (peak energy stored)/(energy dissipated per cycle). Max V_C occurs slightly below f₀; max V_L slightly above f₀ (for finite Q)."
]],
["AC Circuits", "Parallel resonance (rejector / tank circuit)", [
  "★ Ideal LC tank at resonance: impedance infinite (maximum), line current minimum (zero for ideal), circulating current Q times the line current (current magnification).",
  "★ Coil (R, L) in parallel with C: `f₀ = (1/2π)√(1/LC − R²/L²)`; dynamic impedance `Z_D = L/(CR)`. (R = 10, L = 0.1, C = 10 μF ⇒ 1000 Ω.)",
  "Below f₀ the parallel circuit is inductive, above it capacitive (opposite of series).",
  "Uses: series resonance in radio tuning (acceptor); parallel in oscillators/IF filters (rejector). Series resonance on power lines is dangerous (overvoltage)."
]],
["AC Circuits", "Star and delta relations", [
  ["Connection", "Line voltage", "Line current", "Phase relation"],
  ["Star (Y)", "V_L = √3 V_ph", "I_L = I_ph", "V_L leads V_ph by 30°"],
  ["Delta (Δ)", "V_L = V_ph", "I_L = √3 I_ph", "I_L lags I_ph by 30°"],
  "★ Power `P = √3 V_L I_L cos φ = 3 V_ph I_ph cos φ` (φ is the angle between phase voltage and phase current). Q = √3 V_L I_L sin φ, S = √3 V_L I_L.",
  "★ 400 V, 10 A, 0.8 pf ⇒ P = 5.54 kW. 415 V, 20 A ⇒ 14.4 kVA. 11 kV line ⇒ 6.35 kV phase.",
  "★ Three 10 Ω in star on 400 V: V_ph = 231 V, I = 23.1 A, P = 16 kW. Same resistors in delta: P = 48 kW (**three times**).",
  "Delta 30 Ω/phase on 400 V: I_ph = 13.33 A, I_L = 23.09 A.",
  "★ One resistor of a delta open: power = 2/3 of original. One resistor of a 3-wire star open: power = 1/2.",
  "★ Balanced 3-phase instantaneous power is **constant** (unlike single phase), so 3-phase motors give smooth torque.",
  "★ Phase sequence RYB: Y lags R by 120°, B lags R by 240°. Reversing any two lines reverses sequence and an induction motor's rotation.",
  "★ Balanced 4-wire star: neutral current zero. Unbalanced: phasor sum (R and Y at 10 A unity pf, B open ⇒ I_N = 10 A).",
  "★ For the same power, distance, losses and maximum voltage, 3-phase 3-wire needs **75 %** of the conductor of single-phase 2-wire."
]],
["AC Circuits", "Power measurement in 3-phase circuits", [
  "★ Two-wattmeter method (any 3-wire load): `W₁ + W₂ = P`. Balanced load: `W₁ = V_L I_L cos(30° − φ)`, `W₂ = V_L I_L cos(30° + φ)`.",
  "★ `tan φ = √3(W₁ − W₂)/(W₁ + W₂)`; reactive power `Q = √3(W₁ − W₂)`.",
  ["pf", "φ", "Readings"],
  ["1", "0°", "W₁ = W₂"],
  ["0.5", "60°", "one wattmeter reads zero"],
  ["< 0.5", "> 60°", "one reads negative (reverse its pressure or current coil)"],
  ["0", "90°", "equal and opposite"],
  "★ 5 kW and 1 kW ⇒ tan φ = √3 × 4/6 = 1.155 ⇒ pf ≈ 0.655.",
  "Three-wattmeter method for 4-wire systems. One-wattmeter method only for balanced loads (P = 3W).",
  "★ Single wattmeter with current coil in line R and pressure coil across Y–B reads `V_L I_L sin φ`; total reactive power `Q = √3 × reading`."
]],
["Rajasthan GK", "Saline lakes", [
  "★ **Sambhar**: largest inland saline lake of India (≈ 230 km²), on the Jaipur–Nagaur (Didwana-Kuchaman)–Ajmer border. Rivers: Mendha, Rupangarh, Khari, Khandela. Ramsar site **1990**. Salt by Sambhar Salts Ltd (Hindustan Salts subsidiary); flamingo habitat.",
  "★ **Pachpadra** (Balotra): best-quality salt, ≈ **98 % NaCl**; Kharwal community make salt crystals with morali jhadi twigs.",
  "**Didwana** (Didwana-Kuchaman): sodium sulphate (Rajasthan State Chemical Works); salt not edible quality.",
  "Others: Lunkaransar (Bikaner), Phalodi, Kuchaman, Kavod (Jaisalmer), Tal Chhapar (Churu), Rewasa (Sikar), Kanod."
]],
["Rajasthan GK", "Freshwater lakes", [
  "★ **Jaisamand (Dhebar)**, Salumbar (earlier Udaipur): built by **Maharana Jai Singh** (1685–1691) on the Gomti; among Asia's largest artificial freshwater lakes; islands Baba ka Magra and Pyari; Jaisamand sanctuary.",
  "★ **Rajsamand**: Maharana **Raj Singh** (1662–76) on the Gomti; **Nauchowki pal** carries the **Raj Prashasti**, the longest Sanskrit inscription (25 slabs, by Ranchhod Bhatt Telang).",
  "★ **Pichola** (Udaipur): built by a Banjara in Maharana Lakha's reign (14th c.); islands **Jag Mandir** (Shah Jahan sheltered here as prince Khurram) and **Jag Niwas (Lake Palace)** by Jagat Singh II.",
  "★ **Fateh Sagar** (Udaipur): first built by Jai Singh, rebuilt by **Maharana Fateh Singh**; foundation by the Duke of Connaught; **Udaipur Solar Observatory** on an island; Nehru Park island.",
  "Udai Sagar (Udai Singh), Swaroop Sagar, Doodh Talai (Udaipur, 'city of lakes').",
  "★ **Anasagar** (Ajmer): **Arnoraj (Anaji) Chauhan** (12th c.); Jahangir laid Daulat Bagh, Shah Jahan built the marble baradari. **Foy Sagar** (Ajmer): built 1891–92 by engineer Foy as famine relief.",
  "★ **Pushkar** (Ajmer): sacred lake; the only famous **Brahma temple**; Kartik Purnima camel fair.",
  "★ **Nakki lake** (Mount Abu, Sirohi): highest-altitude lake of Rajasthan (≈ 1,200 m); Toad Rock nearby.",
  "**Gadisar** (Jaisalmer): Rawal Gadsi Singh, Tilon ki Pol gate. **Siliserh** (Alwar): Vinay Singh for queen Sheela (1845). **Kaylana** (Jodhpur): Pratap Singh (1872). **Balsamand** (Jodhpur): Balak Rao Pratihara (1159). **Kolayat** (Bikaner): Kapil Muni fair. **Gaib Sagar** (Dungarpur). **Navlakha** (Bundi).",
  "★ Ramsar sites in Rajasthan: **Keoladeo (1981), Sambhar (1990), Khichan (Phalodi) and Menar (Udaipur) (both 2025)**."
]],
["Rajasthan GK", "Climate", [
  "★ Highest temperature ever recorded in India: **51.0 °C at Phalodi** on **19 May 2016**. Churu records both extreme heat and cold (largest annual range); Mount Abu is the coolest place.",
  "★ Average annual rainfall ≈ **57–58 cm**. Most rain: **Jhalawar** district (≈ 100 cm); place with most rain: **Mount Abu** (≈ 150 cm). Least: **Jaisalmer** district (≈ 10–15 cm); Sam (Jaisalmer) the driest place.",
  "★ Most of the rain comes from the **Bay of Bengal branch** of the SW monsoon. The **Arabian Sea branch** blows **parallel to the Aravalli**, so it is not obstructed and gives little rain to the west.",
  "★ **Mavath**: light winter rain from **western disturbances** (good for rabi). **Loo**: hot dry winds of May–June. Andhi: dust storms, most in Sri Ganganagar.",
  "Köppen types: BWhw (hot desert, west), BShw (semi-arid steppe), Cwg (sub-humid east), Aw (tropical savanna, south: Banswara–Dungarpur–Jhalawar).",
  "Seasons: summer (Mar–mid-June), monsoon (mid-June–Sept; enters from the south-west around Banswara), post-monsoon (Oct–Nov), winter (Dec–Feb). Rainfall decreases from south-east to north-west.",
  "Rainfall variability is highest in the west (over 50 %), making droughts frequent there."
]]
]
});
